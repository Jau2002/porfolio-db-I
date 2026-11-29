/** Modelo de datos estructurado de los 10 capítulos (Bloques I, II y III). */

/** Pregunta Cornell de la columna izquierda ([PREGUNTA-POPUP id=".." ancla=".."]). */
export interface CornellQuestion {
  id: string;
  /** Ancla hacia la subsección del desarrollo, ej. `#sec-0-1`. */
  anchor: string;
  question: string;
  /** Respuesta literal tomada de `Respuesta Pop-up` en CONTENT_SPEC.md. */
  answer: string;
}

/** Entrada del Diccionario de Pop-ups de microconceptos `{{texto|id}}`. */
export interface GlossaryEntry {
  id: string;
  term: string;
  /** Explicación literal, sin resumir. */
  definition: string;
}

export type Align = 'left' | 'center' | 'right';

/** Bloques de contenido de la columna principal. */
export type Block =
  /** Subsección `####` / `#####` / `######`. */
  | { t: 'h'; lvl: 2 | 3 | 4; text: string; id?: string; tone?: 'kenny' | 'kyle' | 'toallin' }
  | { t: 'p'; text: string }
  | { t: 'ul'; items: ListItem[] }
  | { t: 'ol'; items: ListItem[] }
  | { t: 'table'; head: string[]; rows: string[][]; align?: Align[]; caption?: string }
  | { t: 'code'; lang: 'sql' | 'text' | 'plpgsql'; code: string; caption?: string }
  /** Diagrama ASCII a ancho completo con fondo de pizarra. */
  | { t: 'ascii'; code: string; caption?: string }
  /** Fórmula centrada en bloque (sintaxis LaTeX reducida). */
  | { t: 'formula'; tex: string; note?: string }
  /** Cita / nota destacada. */
  | { t: 'quote'; text: string }
  /** Advertencia o error SQL (rojo Cartman). */
  | { t: 'warn'; text: string }
  /** Bloque de evidencia verificada integrada bajo el concepto que ilustra. */
  | { t: 'evidence'; title: string; assets: string[]; intro?: string; body?: Block[] }
  /** `ESTADO: PENDIENTE_DE_EVIDENCIA` -> tarjeta de Bob el Constructor. */
  | { t: 'pending'; state: 'PENDIENTE_DE_EVIDENCIA' | 'PENDIENTE_DE_EVIDENCIA_OPCIONAL'; label: string; text: string }
  /** `MODO: COMPARADOR_LADO_A_LADO`. */
  | { t: 'comparator'; title: string; note?: string; panes: ComparatorPane[] }
  /** Tabla de sentencias con filtro por operador (Cap. 4 · §4.5). */
  | { t: 'filterTable'; head: string[]; rows: string[][]; filterCol: number; label: string };

export interface ListItem {
  text: string;
  sub?: ListItem[];
}

export interface ComparatorPane {
  label: string;
  assetId?: string;
  body: Block[];
}

export interface Chapter {
  /** Número de capítulo 0–9. */
  n: number;
  slug: string;
  title: string;
  /** Subtítulo corto para la barra de índice. */
  short: string;
  blockId: 1 | 2 | 3;
  /** Nota de alcance opcional al inicio del capítulo. */
  scopeNote?: string;
  questions: CornellQuestion[];
  content: Block[];
  glossary: GlossaryEntry[];
  /** Regla de decisión de la franja inferior (ADR-NN). */
  adr: { id: string; text: string };
}

/**
 * Subsección paginable de un capítulo (ej. "0.1"). Se deriva en build time
 * dividiendo `Chapter.content` en cada encabezado de nivel 2 — ver
 * `src/lib/sections.ts`. Cada una es su propia página.
 */
export interface ChapterSection {
  /** Número de sección tal como aparece en el contenido, ej. "0.1". */
  num: string;
  /** Slug de ruta, ej. "0-1". */
  slug: string;
  /** El `id` del encabezado original, ej. "sec-0-1" (sin `#`). */
  anchorId: string;
  /** Título sin el prefijo numérico. */
  heading: string;
  /** Bloques de esta subsección (sin el encabezado, que se muestra como H1 de la página). */
  blocks: Block[];
}

export interface BlockGroup {
  id: 1 | 2 | 3;
  roman: string;
  title: string;
  chapters: number[];
}

export const BLOCKS: BlockGroup[] = [
  { id: 1, roman: 'I', title: 'Fundamentos y Modelado', chapters: [0, 1, 2] },
  { id: 2, roman: 'II', title: 'Teoría Relacional y Diseño Formal', chapters: [3, 4, 5, 6] },
  { id: 3, roman: 'III', title: 'Motor Físico y Frontera Avanzada', chapters: [7, 8, 9] },
];

export const AUTHOR = {
  name: 'Jaume Suárez',
  subtitle: 'Ingeniería de Sistemas · Universidad El Bosque',
  course: 'Bases de Datos I',
} as const;
