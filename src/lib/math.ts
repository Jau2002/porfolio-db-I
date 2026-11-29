/**
 * Renderizador determinista de un subconjunto reducido de LaTeX a HTML.
 *
 * Cubre exactamente la notación usada en `docs/CONTENT_SPEC.md`
 * (álgebra relacional, cálculo de tuplas, dependencias funcionales y
 * complejidad algorítmica). Se ejecuta en tiempo de compilación: el sitio
 * estático no envía ninguna librería de matemáticas al navegador.
 */

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Marcadores internos que sobreviven al escapado de HTML. */
const UP_OPEN = '\u0001';
const UP_CLOSE = '\u0002';
const UL_OPEN = '\u0003';
const UL_CLOSE = '\u0004';
/** Guión bajo literal dentro de `\text{}` (no debe volverse subíndice). */
const LIT_US = '\u0005';
/** Llaves escapadas `\{` y `\}` (no son agrupación). */
const LIT_LB = '\u0006';
const LIT_RB = '\u0007';

/** Orden relevante: los comandos más largos se sustituyen primero. */
const SYMBOLS: Array<[string, string]> = [
  ['\\twoheadrightarrow', '↠'],
  ['\\leftrightarrow', '↔'],
  ['\\Leftrightarrow', '⇔'],
  ['\\rightarrow', '→'],
  ['\\leftarrow', '←'],
  ['\\Rightarrow', '⇒'],
  ['\\implies', '⟹'],
  ['\\iff', '⟺'],
  ['\\downarrow', '↓'],
  ['\\uparrow', '↑'],
  ['\\emptyset', '∅'],
  ['\\varnothing', '∅'],
  ['\\setminus', '∖'],
  ['\\subseteq', '⊆'],
  ['\\supseteq', '⊇'],
  ['\\subset', '⊂'],
  ['\\supset', '⊃'],
  ['\\notin', '∉'],
  ['\\bigcup', '⋃'],
  ['\\bigcap', '⋂'],
  ['\\bowtie', '⋈'],
  ['\\approx', '≈'],
  ['\\equiv', '≡'],
  ['\\forall', '∀'],
  ['\\exists', '∃'],
  ['\\infty', '∞'],
  ['\\lnot', '¬'],
  ['\\land', '∧'],
  ['\\wedge', '∧'],
  ['\\lor', '∨'],
  ['\\vee', '∨'],
  ['\\neg', '¬'],
  ['\\neq', '≠'],
  ['\\cdot', '·'],
  ['\\cdots', '⋯'],
  ['\\ldots', '…'],
  ['\\dots', '…'],
  ['\\times', '×'],
  ['\\cup', '∪'],
  ['\\cap', '∩'],
  ['\\div', '÷'],
  ['\\sum', '∑'],
  ['\\prod', '∏'],
  ['\\mid', '∣'],
  ['\\circ', '∘'],
  ['\\pm', '±'],
  ['\\geq', '≥'],
  ['\\leq', '≤'],
  ['\\ge', '≥'],
  ['\\le', '≤'],
  ['\\in', '∈'],
  ['\\to', '→'],
  // Griegas minúsculas
  ['\\alpha', 'α'],
  ['\\beta', 'β'],
  ['\\gamma', 'γ'],
  ['\\delta', 'δ'],
  ['\\epsilon', 'ε'],
  ['\\theta', 'θ'],
  ['\\lambda', 'λ'],
  ['\\mu', 'μ'],
  ['\\nu', 'ν'],
  ['\\pi', 'π'],
  ['\\rho', 'ρ'],
  ['\\sigma', 'σ'],
  ['\\tau', 'τ'],
  ['\\phi', 'φ'],
  ['\\chi', 'χ'],
  ['\\psi', 'ψ'],
  ['\\omega', 'ω'],
  // Griegas mayúsculas
  ['\\Gamma', 'Γ'],
  ['\\Delta', 'Δ'],
  ['\\Theta', 'Θ'],
  ['\\Lambda', 'Λ'],
  ['\\Pi', 'Π'],
  ['\\Sigma', 'Σ'],
  ['\\Phi', 'Φ'],
  ['\\Psi', 'Ψ'],
  ['\\Omega', 'Ω'],
];

/** Comandos que se renderizan en redonda (no cursiva). */
const UPRIGHT_CMDS = ['text', 'mathrm', 'operatorname', 'textrm', 'mathsf'];
const UNWRAP_CMDS = ['mathbin', 'mathrel', 'mathop', 'mathit'];

/** Sustituye `\cmd{...}` resolviendo correctamente llaves anidadas. */
function replaceCmdArg(src: string, cmds: string[], wrap: (inner: string) => string): string {
  let out = '';
  let i = 0;

  outer: while (i < src.length) {
    if (src[i] === '\\') {
      for (const cmd of cmds) {
        const head = '\\' + cmd + '{';
        if (src.startsWith(head, i)) {
          let depth = 1;
          let j = i + head.length;
          while (j < src.length && depth > 0) {
            if (src[j] === '{') depth++;
            else if (src[j] === '}') depth--;
            if (depth === 0) break;
            j++;
          }
          const inner = src.slice(i + head.length, j);
          out += wrap(replaceCmdArg(inner, cmds, wrap));
          i = j + 1;
          continue outer;
        }
      }
    }
    out += src[i];
    i++;
  }

  return out;
}

/** Convierte una expresión LaTeX reducida en HTML seguro. */
export function renderMath(tex: string): string {
  let s = tex.trim();

  // 0. Llaves escapadas: son literales, no agrupación.
  s = s.replace(/\\\{/g, LIT_LB).replace(/\\\}/g, LIT_RB);

  // 1. Delimitadores de tamaño sin efecto semántico.
  s = s.replace(/\\(?:left|right|bigl|bigr|Bigl|Bigr|biggl|biggr|big|Big|bigg|Bigg)(?![a-zA-Z])/g, '');

  // 2. Texto en redonda y subrayado de claves primarias. Los `_` dentro de
  //    `\text{}` son parte del identificador, nunca un subíndice.
  s = replaceCmdArg(
    s,
    UPRIGHT_CMDS,
    (inner) => UP_OPEN + inner.replace(/\\_/g, '_').replace(/\\ /g, ' ').replace(/_/g, LIT_US) + UP_CLOSE,
  );
  s = replaceCmdArg(s, UNWRAP_CMDS, (inner) => inner);
  s = replaceCmdArg(s, ['underline'], (inner) => UL_OPEN + inner + UL_CLOSE);

  // 3. Símbolos.
  for (const [cmd, glyph] of SYMBOLS) {
    s = s.split(cmd).join(glyph);
  }

  // 4. Espaciado fino y escapes restantes.
  s = s.replace(/\\[;,:!]/g, ' ');
  s = s.replace(/\\_/g, '_');
  s = s.replace(/\\%/g, '%');
  s = s.replace(/\\\\/g, ' ');

  // 4b. Nombres de operador (\min, \max, \log, \lim…) y cualquier comando
  //     restante: se dibujan en redonda, nunca con la barra invertida visible.
  s = s.replace(/\\([a-zA-Z]+)/g, (_, name: string) => UP_OPEN + name + UP_CLOSE);

  // 5. Escapar HTML ANTES de inyectar etiquetas propias.
  s = escapeHtml(s);

  // 6. Subíndices y superíndices.
  s = s.replace(/_\{([^{}]*)\}/g, '<sub>$1</sub>');
  s = s.replace(/_([A-Za-z0-9\u0001\u0002]|\u0001[^\u0002]*\u0002)/g, '<sub>$1</sub>');
  s = s.replace(/\^\{([^{}]*)\}/g, '<sup>$1</sup>');
  s = s.replace(/\^([A-Za-z0-9+\-])/g, '<sup>$1</sup>');

  // 7. Fracciones simples y llaves residuales de agrupación.
  s = s.replace(/[{}]/g, '');

  // 8. Marcadores -> caracteres y etiquetas reales.
  s = s
    .split(LIT_US)
    .join('_')
    .split(LIT_LB)
    .join('{')
    .split(LIT_RB)
    .join('}')
    .split(UP_OPEN)
    .join('<span class="mathrm">')
    .split(UP_CLOSE)
    .join('</span>')
    .split(UL_OPEN)
    .join('<u>')
    .split(UL_CLOSE)
    .join('</u>');

  return s;
}

/** Fórmula en bloque (centrada, con scroll horizontal si desborda). */
export function renderMathBlock(tex: string): string {
  return `<span class="math math-block">${renderMath(tex)}</span>`;
}

/** Fórmula en línea. */
export function renderMathInline(tex: string): string {
  return `<span class="math">${renderMath(tex)}</span>`;
}
