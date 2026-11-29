/**
 * Divide cada capítulo en subsecciones paginables (0.1, 0.2, …) para que
 * ninguna página quede demasiado larga, y expone la navegación secuencial
 * (anterior/siguiente) a través de todo el libro, cruzando capítulos.
 */

import type { Block, Chapter, ChapterSection, GlossaryEntry } from '../data/types';
import { CHAPTERS } from '../data/chapters';
import { normBase } from './inline';

const NUM_RE = /^(\d+(?:\.\d+)?)\s+(.*)$/;

/** Divide `chapter.content` en una subsección por cada encabezado `h` de nivel 2. */
export function splitSections(chapter: Chapter): ChapterSection[] {
  const sections: ChapterSection[] = [];
  let current: { num: string; anchorId: string; heading: string; blocks: Block[] } | null = null;

  for (const block of chapter.content) {
    if (block.t === 'h' && block.lvl === 2) {
      if (current) sections.push(finalize(current));
      const m = NUM_RE.exec(block.text);
      current = {
        num: m ? m[1]! : String(sections.length + 1),
        anchorId: block.id ?? `sec-${chapter.n}-${sections.length + 1}`,
        heading: m ? m[2]! : block.text,
        blocks: [],
      };
      continue;
    }
    if (current) current.blocks.push(block);
    else {
      // Bloque antes del primer encabezado de nivel 2 (no debería ocurrir en
      // el contenido actual, pero se conserva para no perder información).
      current = { num: '0', anchorId: `sec-${chapter.n}-0`, heading: chapter.title, blocks: [block] };
    }
  }
  if (current) sections.push(finalize(current));
  return sections;

  function finalize(s: { num: string; anchorId: string; heading: string; blocks: Block[] }): ChapterSection {
    return { num: s.num, slug: s.num.replace(/\./g, '-'), anchorId: s.anchorId, heading: s.heading, blocks: s.blocks };
  }
}

/** Recoge recursivamente los `id` de microconceptos `{{texto|id}}` usados en un árbol de bloques. */
function collectGlossaryIds(blocks: Block[], out: Set<string> = new Set()): Set<string> {
  const push = (text: string) => {
    for (const m of text.matchAll(/\{\{[^|]+?\|([A-Za-z0-9_-]+)\}\}/g)) out.add(m[1]!);
  };
  for (const b of blocks) {
    switch (b.t) {
      case 'h':
      case 'p':
      case 'quote':
      case 'warn':
        push(b.text);
        break;
      case 'ul':
      case 'ol':
        for (const it of b.items) {
          push(it.text);
          for (const s of it.sub ?? []) push(s.text);
        }
        break;
      case 'table':
      case 'filterTable':
        for (const h of b.head) push(h);
        for (const row of b.rows) for (const c of row) push(c);
        if (b.t === 'table' && b.caption) push(b.caption);
        break;
      case 'formula':
        if (b.note) push(b.note);
        break;
      case 'evidence':
        push(b.title);
        if (b.intro) push(b.intro);
        if (b.body) collectGlossaryIds(b.body, out);
        break;
      case 'pending':
        push(b.label);
        push(b.text);
        break;
      case 'comparator':
        push(b.title);
        if (b.note) push(b.note);
        for (const p of b.panes) {
          push(p.label);
          collectGlossaryIds(p.body, out);
        }
        break;
    }
  }
  return out;
}

/** Filtra el diccionario del capítulo a solo los términos usados en esta subsección. */
export function glossaryForSection(chapter: Chapter, section: ChapterSection): GlossaryEntry[] {
  const used = collectGlossaryIds(section.blocks);
  return chapter.glossary.filter((g) => used.has(g.id));
}

export interface FlatSection {
  chapter: Chapter;
  section: ChapterSection;
  /** Índice 1-based de la sección dentro de su capítulo. */
  indexInChapter: number;
  totalInChapter: number;
  /** Índice 0-based dentro de todo el libro. */
  globalIndex: number;
}

let _flat: FlatSection[] | null = null;

/** Todas las subsecciones de todos los capítulos, en orden de lectura. */
export function flattenAll(): FlatSection[] {
  if (_flat) return _flat;
  const out: FlatSection[] = [];
  for (const chapter of CHAPTERS) {
    const secs = splitSections(chapter);
    secs.forEach((section, i) => {
      out.push({ chapter, section, indexInChapter: i + 1, totalInChapter: secs.length, globalIndex: out.length });
    });
  }
  _flat = out;
  return out;
}

/** Busca la entrada plana de una subsección concreta. */
export function findFlat(chapterN: number, sectionSlug: string): FlatSection | undefined {
  return flattenAll().find((f) => f.chapter.n === chapterN && f.section.slug === sectionSlug);
}

/** Vecinas (anterior/siguiente) de una subsección, cruzando capítulos sin pasar por la portada del capítulo. */
export function sectionNeighbours(chapterN: number, sectionSlug: string): { prev?: FlatSection; next?: FlatSection } {
  const all = flattenAll();
  const i = all.findIndex((f) => f.chapter.n === chapterN && f.section.slug === sectionSlug);
  if (i < 0) return {};
  return { prev: all[i - 1], next: all[i + 1] };
}

export function chapterCoverUrl(base: string, n: number): string {
  return `${normBase(base)}capitulos/cap-${n}`;
}

export function sectionUrl(base: string, chapterN: number, sectionSlug: string): string {
  return `${chapterCoverUrl(base, chapterN)}/${sectionSlug}`;
}
