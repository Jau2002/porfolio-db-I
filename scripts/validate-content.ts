/**
 * Validación de integridad del contenido (ejecutar con `bun run validate`).
 *
 * Comprueba, sin tocar la red ni el build:
 *   1. Todo `{{texto|id}}` tiene entrada en el Diccionario de Pop-ups de su capítulo.
 *   2. Toda entrada del diccionario se usa realmente (no hay definiciones huérfanas).
 *   3. Toda `ancla` de pregunta Cornell apunta a un `id` de subsección existente.
 *   4. Toda referencia `[→ Cap. N]` apunta a un capítulo que existe.
 *   5. Todo activo citado en un bloque de evidencia existe en el inventario.
 *   6. Todo archivo de un activo marcado `available` existe en `public/`.
 */

import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { CHAPTERS } from '../src/data/chapters';
import { ASSETS, UI_ASSETS } from '../src/data/assets';
import type { Block, Chapter } from '../src/data/types';

const PUBLIC = join(import.meta.dir, '..', 'public');
const errors: string[] = [];
const warnings: string[] = [];

/** Aplana todo el texto de un árbol de bloques. */
function collectText(blocks: Block[], out: string[] = []): string[] {
  for (const b of blocks) {
    switch (b.t) {
      case 'h':
      case 'p':
      case 'quote':
      case 'warn':
        out.push(b.text);
        break;
      case 'ul':
      case 'ol':
        for (const it of b.items) {
          out.push(it.text);
          for (const s of it.sub ?? []) out.push(s.text);
        }
        break;
      case 'table':
      case 'filterTable':
        out.push(...b.head, ...b.rows.flat());
        if (b.t === 'table' && b.caption) out.push(b.caption);
        break;
      case 'code':
      case 'ascii':
        if (b.caption) out.push(b.caption);
        break;
      case 'formula':
        if (b.note) out.push(b.note);
        break;
      case 'evidence':
        out.push(b.title);
        if (b.intro) out.push(b.intro);
        if (b.body) collectText(b.body, out);
        break;
      case 'pending':
        out.push(b.label, b.text);
        break;
      case 'comparator':
        out.push(b.title);
        if (b.note) out.push(b.note);
        for (const p of b.panes) {
          out.push(p.label);
          collectText(p.body, out);
        }
        break;
    }
  }
  return out;
}

/** Recoge los ids de activos citados en bloques de evidencia y comparadores. */
function collectAssets(blocks: Block[], out: string[] = []): string[] {
  for (const b of blocks) {
    if (b.t === 'evidence') {
      out.push(...b.assets);
      if (b.body) collectAssets(b.body, out);
    } else if (b.t === 'comparator') {
      for (const p of b.panes) {
        if (p.assetId) out.push(p.assetId);
        collectAssets(p.body, out);
      }
    }
  }
  return out;
}

/** Recoge los `id` de encabezado disponibles como ancla. */
function collectAnchors(blocks: Block[], out: string[] = []): string[] {
  for (const b of blocks) {
    if (b.t === 'h' && b.id) out.push(b.id);
    else if (b.t === 'evidence' && b.body) collectAnchors(b.body, out);
    else if (b.t === 'comparator') for (const p of b.panes) collectAnchors(p.body, out);
  }
  return out;
}

const chapterNumbers = new Set(CHAPTERS.map((c) => c.n));

for (const ch of CHAPTERS as Chapter[]) {
  const tag = `Cap. ${ch.n}`;
  const texts = [
    ...collectText(ch.content),
    ...ch.questions.flatMap((q) => [q.question, q.answer]),
    ch.adr.text,
    ch.scopeNote ?? '',
    ...ch.glossary.flatMap((g) => [g.term, g.definition]),
  ];
  const blob = texts.join('\n');

  // 1 + 2. Microconceptos vs. diccionario.
  const used = new Set([...blob.matchAll(/\{\{[^|]+?\|([A-Za-z0-9_-]+)\}\}/g)].map((m) => m[1]!));
  const defined = new Set(ch.glossary.map((g) => g.id));

  for (const id of used) {
    if (!defined.has(id)) errors.push(`${tag}: microconcepto {{…|${id}}} sin entrada en el diccionario.`);
  }
  for (const id of defined) {
    if (!used.has(id)) warnings.push(`${tag}: la definición "${id}" está en el diccionario pero nunca se usa.`);
  }

  // 3. Anclas de preguntas Cornell.
  const anchors = new Set(collectAnchors(ch.content));
  for (const q of ch.questions) {
    const target = q.anchor.replace(/^#/, '');
    if (!anchors.has(target)) errors.push(`${tag}: la pregunta ${q.id} apunta a #${target}, que no existe.`);
  }

  // 4. Referencias cruzadas entre capítulos.
  for (const m of blob.matchAll(/\[\s*→\s*Cap\.\s*(\d+)/g)) {
    const n = Number(m[1]);
    if (!chapterNumbers.has(n)) errors.push(`${tag}: referencia cruzada a Cap. ${n}, que no existe.`);
  }

  // 5. Activos citados.
  for (const id of new Set(collectAssets(ch.content))) {
    if (!ASSETS[id]) errors.push(`${tag}: cita el activo ${id}, ausente del inventario.`);
  }
}

// 6. Archivos reales de los activos disponibles.
for (const a of Object.values(ASSETS)) {
  if (!a.available) continue;
  const files = [a.image, a.embed, a.source, ...(a.docs ?? [])].filter(Boolean);
  if (files.length === 0) {
    errors.push(`${a.id}: marcado como disponible pero no declara ningún archivo.`);
    continue;
  }
  for (const f of files) {
    if (!existsSync(join(PUBLIC, f!.path))) {
      errors.push(`${a.id}: el archivo "${f!.path}" no existe en public/.`);
    }
  }
}

// Activos de interfaz.
const uiPaths = [UI_ASSETS.avatar, UI_ASSETS.bob, ...Object.values(UI_ASSETS.toallin)];
for (const p of uiPaths) {
  if (!existsSync(join(PUBLIC, p))) errors.push(`Activo de interfaz ausente en public/: "${p}".`);
}
if (UI_ASSETS.videoFinal.available && !existsSync(join(PUBLIC, UI_ASSETS.videoFinal.path))) {
  errors.push(`El video final está marcado como disponible pero "${UI_ASSETS.videoFinal.path}" no existe.`);
}

// ── Informe ──────────────────────────────────────────────────────
const pending = Object.values(ASSETS).filter((a) => !a.available);

console.log(`Capítulos: ${CHAPTERS.length}`);
console.log(`Preguntas Cornell: ${CHAPTERS.reduce((n, c) => n + c.questions.length, 0)}`);
console.log(`Microconceptos definidos: ${CHAPTERS.reduce((n, c) => n + c.glossary.length, 0)}`);
console.log(`Activos del inventario: ${Object.keys(ASSETS).length} (${pending.length} pendientes de evidencia)`);

if (warnings.length) {
  console.log(`\n⚠ Avisos (${warnings.length}):`);
  for (const w of warnings) console.log(`  · ${w}`);
}

if (errors.length) {
  console.log(`\n❌ Errores (${errors.length}):`);
  for (const e of errors) console.log(`  · ${e}`);
  process.exit(1);
}

console.log('\n✅ Integridad de contenido verificada: 0 errores.');
