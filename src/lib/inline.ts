/**
 * Renderizador de texto en línea para el contenido del portafolio.
 *
 * Sintaxis soportada (la misma de `docs/CONTENT_SPEC.md`):
 *   `código`                      -> término en negrilla, sin recuadro
 *   $expr$  /  $$expr$$           -> fórmula (ver lib/math.ts)
 *   {{texto visible|id-glosario}} -> pop-up de microconcepto
 *   [→ Cap. 7: Tema]              -> insignia de referencia cruzada
 *   [etiqueta](ev:archivo.pdf)    -> enlace a `public/evidencias/archivo.pdf`
 *   [etiqueta](as:archivo.png)    -> enlace a `public/assets/archivo.png`
 *   [etiqueta](#ancla | https://) -> enlace interno / externo
 *   **negrita** · *cursiva*
 *
 * Todo el texto plano se escapa; nunca se interpola HTML crudo del contenido.
 */

import { escapeHtml, renderMath, renderMathBlock, renderMathInline } from './math';

export interface InlineCtx {
  /** `import.meta.env.BASE_URL`, siempre con barra final. */
  base: string;
}

/** Normaliza el BASE_URL a la forma `/porfolio-db-I/`. */
export function normBase(base: string): string {
  if (!base) return '/';
  return base.endsWith('/') ? base : base + '/';
}

/** Resuelve una ruta de `public/` contra el BASE_URL del sitio. */
export function publicUrl(base: string, path: string): string {
  const clean = path.replace(/^\/+/, '');
  return normBase(base) + clean.split('/').map(encodeURIComponent).join('/');
}

/** Resuelve la URL canónica de un capítulo. */
export function chapterUrl(base: string, n: number): string {
  return `${normBase(base)}capitulos/cap-${n}`;
}

function resolveHref(ctx: InlineCtx, raw: string): { href: string; external: boolean; download?: string } {
  if (raw.startsWith('ev:')) {
    const file = raw.slice(3);
    return { href: publicUrl(ctx.base, 'evidencias/' + file), external: true, download: file };
  }
  if (raw.startsWith('as:')) {
    const file = raw.slice(3);
    return { href: publicUrl(ctx.base, 'assets/' + file), external: true, download: file };
  }
  if (raw.startsWith('cap:')) {
    return { href: chapterUrl(ctx.base, Number(raw.slice(4))), external: false };
  }
  if (/^https?:\/\//.test(raw)) {
    return { href: raw, external: true };
  }
  return { href: raw, external: false };
}

const TOKEN_RE = new RegExp(
  [
    '(`[^`]+`)', // 1 código
    '(\\$\\$[\\s\\S]+?\\$\\$)', // 2 fórmula en bloque
    '(\\$[^$]+?\\$)', // 3 fórmula en línea
    '(\\{\\{[^|]+?\\|[A-Za-z0-9_-]+\\}\\})', // 4 microconcepto
    '(!\\[[^\\]]*\\]\\([^)]+\\))', // 5 imagen
    '(\\[\\s*→[^\\]]+\\])', // 6 referencia cruzada
    '(\\[[^\\]]*\\]\\([^)]+\\))', // 7 enlace
    '(\\*\\*[^*]+?\\*\\*)', // 8 negrita
    '(\\*[^*\\s][^*]*?\\*)', // 9 cursiva
  ].join('|'),
  'g',
);

const XREF_RE = /^\[\s*→\s*Cap\.\s*(\d+)\s*(?::\s*(.+?))?\s*\]$/;

/** Renderiza texto en línea a HTML. `noPop` evita microconceptos anidados. */
export function inline(text: string, ctx: InlineCtx, noPop = false): string {
  let out = '';
  let last = 0;

  for (const m of text.matchAll(TOKEN_RE)) {
    const idx = m.index ?? 0;
    out += escapeHtml(text.slice(last, idx));
    last = idx + m[0].length;

    if (m[1]) {
      out += `<code class="inline-code">${escapeHtml(m[1].slice(1, -1))}</code>`;
      continue;
    }
    if (m[2]) {
      out += renderMathBlock(m[2].slice(2, -2));
      continue;
    }
    if (m[3]) {
      out += renderMathInline(m[3].slice(1, -1));
      continue;
    }
    if (m[4]) {
      const body = m[4].slice(2, -2);
      const pipe = body.lastIndexOf('|');
      const label = body.slice(0, pipe);
      const id = body.slice(pipe + 1);
      const inner = inline(label, ctx, true);
      out += noPop
        ? inner
        : `<button type="button" class="microconcept" data-pop="${escapeHtml(id)}" aria-haspopup="dialog">${inner}</button>`;
      continue;
    }
    if (m[5]) {
      const im = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(m[5]);
      if (im) {
        const { href } = resolveHref(ctx, im[2]!);
        out +=
          `<img src="${escapeHtml(href)}" alt="${escapeHtml(im[1] ?? '')}" loading="lazy" decoding="async" ` +
          `class="my-2 w-full rounded-xl" />`;
      }
      continue;
    }
    if (m[6]) {
      const x = XREF_RE.exec(m[6]);
      if (x) {
        const n = Number(x[1]);
        const topic = x[2] ? `: ${x[2]}` : '';
        out +=
          `<a class="xref" href="${escapeHtml(chapterUrl(ctx.base, n))}" ` +
          `title="Ir al Capítulo ${n}">→ Cap. ${n}${escapeHtml(topic)}</a>`;
      } else {
        out += escapeHtml(m[6]);
      }
      continue;
    }
    if (m[7]) {
      const lm = /^\[([^\]]*)\]\(([^)]+)\)$/.exec(m[7]);
      if (lm) {
        const { href, external } = resolveHref(ctx, lm[2]!);
        const attrs = external ? ' target="_blank" rel="noopener noreferrer"' : '';
        out += `<a href="${escapeHtml(href)}"${attrs}>${inline(lm[1] ?? '', ctx, noPop)}</a>`;
      }
      continue;
    }
    if (m[8]) {
      out += `<strong>${inline(m[8].slice(2, -2), ctx, noPop)}</strong>`;
      continue;
    }
    if (m[9]) {
      out += `<em>${inline(m[9].slice(1, -1), ctx, noPop)}</em>`;
      continue;
    }
  }

  out += escapeHtml(text.slice(last));
  return out;
}

/** Quita etiquetas HTML y deshace el escapado, dejando texto legible. */
function stripTags(html: string): string {
  return html
    .replace(/<[^>]+>/g, '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&');
}

/**
 * Variante sin elementos interactivos (para `title`, `alt`, etiquetas de filtro).
 * Las fórmulas se resuelven a sus símbolos Unicode reales (σ, π, ⋈…) en lugar
 * de dejar el nombre del comando LaTeX.
 */
export function plain(text: string): string {
  return text
    .replace(/\{\{([^|]+?)\|[A-Za-z0-9_-]+\}\}/g, '$1')
    .replace(/\[\s*→[^\]]+\]/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
    .replace(/\$\$([\s\S]+?)\$\$/g, (_, tex: string) => stripTags(renderMath(tex)))
    .replace(/\$([^$]+?)\$/g, (_, tex: string) => stripTags(renderMath(tex)))
    .replace(/[`*]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}
