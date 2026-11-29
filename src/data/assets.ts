/**
 * Inventario Maestro de Activos (PARTE 0 · §4 de docs/CONTENT_SPEC.md)
 * reconciliado contra los archivos que REALMENTE existen en `public/`.
 *
 * REGLA INQUEBRANTABLE: `available: false` => el sitio NO simula el artefacto;
 * renderiza la tarjeta de Bob el Constructor con el motivo exacto.
 */

export type AssetFormat = 'pdf' | 'png' | 'jpg' | 'svg' | 'drawio' | 'drawio-html' | 'mp4';

export interface AssetFile {
  /** Ruta relativa dentro de `public/` (sin BASE_URL). */
  path: string;
  format: AssetFormat;
  /** Nombre con el que se descarga / se muestra al usuario. */
  label: string;
}

export interface Asset {
  id: string;
  title: string;
  /** Archivo visual principal (imagen / svg) si existe. */
  image?: AssetFile;
  /** Diagrama interactivo `.drawio.html` si existe. */
  embed?: AssetFile;
  /** Documento(s) PDF asociado(s). */
  docs?: AssetFile[];
  /** Fuente `.drawio` descargable si existe. */
  source?: AssetFile;
  /** `false` cuando el artefacto declarado en el inventario no está en `public/`. */
  available: boolean;
  /** Motivo textual exacto cuando `available: false`. */
  missingReason?: string;
  /** Nota de reconciliación cuando la ruta real difiere del inventario. */
  note?: string;
}

const EV = 'evidencias/';

export const ASSETS: Record<string, Asset> = {
  'AST-00': {
    id: 'AST-00',
    title: 'Avatar Jaume Suárez',
    image: { path: 'assets/avatar.png', format: 'png', label: 'avatar.png' },
    available: true,
  },

  'AST-01': {
    id: 'AST-01',
    title: 'Documento Final Consolidado (Paper IEEE)',
    docs: [
      {
        path: EV + 'Proyecto_Final_BD1_Documento_Final.pdf',
        format: 'pdf',
        label: 'Proyecto_Final_BD1_Documento_Final.pdf',
      },
    ],
    available: true,
  },

  'AST-02': {
    id: 'AST-02',
    title: 'Propuesta del Proyecto Contable',
    docs: [
      { path: EV + '01_Propuesta_del_Proyecto-2.pdf', format: 'pdf', label: '01_Propuesta_del_Proyecto-2.pdf' },
    ],
    available: true,
  },

  'AST-03': {
    id: 'AST-03',
    title: 'Supuestos y Restricciones (S-01 a S-37)',
    docs: [
      { path: EV + '02_Documento_de_Supuestos-2.pdf', format: 'pdf', label: '02_Documento_de_Supuestos-2.pdf' },
    ],
    available: true,
  },

  'AST-04': {
    id: 'AST-04',
    title: 'Análisis de Selección de SO (Ubuntu Server 26.04 LTS)',
    docs: [
      {
        path: EV + '01_Analisis_Seleccion_Sistema_Operativo.pdf',
        format: 'pdf',
        label: '01_Analisis_Seleccion_Sistema_Operativo.pdf',
      },
    ],
    available: true,
  },

  'AST-05': {
    id: 'AST-05',
    title: 'Análisis de Selección de RDBMS (PostgreSQL)',
    docs: [
      { path: EV + '03_Analisis_Seleccion_RDBMS-2.pdf', format: 'pdf', label: '03_Analisis_Seleccion_RDBMS-2.pdf' },
    ],
    available: true,
  },

  'AST-06': {
    id: 'AST-06',
    title: 'Topología 3 Capas en Azure (Bastion + NAT Gateway)',
    image: { path: EV + 'arquitectura.png', format: 'png', label: 'arquitectura.png' },
    available: true,
    note: 'El inventario declara `arquitectura.jpg`; el archivo real entregado es `evidencias/arquitectura.png`.',
  },

  'AST-07': {
    id: 'AST-07',
    title: 'Taller Automotriz (MER + ISA + Recursiva M:N)',
    available: false,
    missingReason:
      'El archivo `ejercicio_1.drawio.html` declarado en el inventario no está en `public/evidencias/`, y su exportación `.png` sigue pendiente. No se renderiza ningún diagrama sustituto.',
  },

  'AST-08': {
    id: 'AST-08',
    title: 'Consultoría y Contratos (Débil EX + Recursiva 1:1)',
    image: { path: EV + 'ejecicio_4.drawio.png', format: 'png', label: 'ejecicio_4.drawio.png' },
    embed: { path: EV + 'ejecicio_4.drawio.html', format: 'drawio-html', label: 'ejecicio_4.drawio.html' },
    available: true,
  },

  'AST-09': {
    id: 'AST-09',
    title: 'Clínica Veterinaria (Ubicación de atributos)',
    image: { path: EV + 'quiz.drawio.png', format: 'png', label: 'quiz.drawio.png' },
    available: true,
  },

  'AST-10': {
    id: 'AST-10',
    title: 'Vehículos y Reparaciones (1:N + M:N + SQL)',
    image: { path: EV + 'quiz-uno.drawio.png', format: 'png', label: 'quiz-uno.drawio.png' },
    available: true,
  },

  'AST-11': {
    id: 'AST-11',
    title: 'Préstamo Institucional (Agregación + Débil ID)',
    image: { path: EV + 'quiz_dos.drawio.png', format: 'png', label: 'quiz_dos.drawio.png' },
    available: true,
  },

  'AST-12': {
    id: 'AST-12',
    title: 'Logística Marítima (Agregación + Débil + ISA)',
    available: false,
    missingReason:
      'El archivo fuente `taller.drawio` declarado en el inventario no está en `public/evidencias/` y su exportación `.png` sigue pendiente.',
  },

  'AST-13': {
    id: 'AST-13',
    title: 'Campeonato Universitario de Fútbol (Granularidad)',
    available: false,
    missingReason:
      'El archivo fuente `Furvo.drawio` declarado en el inventario no está en `public/evidencias/` y su exportación `.png` sigue pendiente.',
  },

  'AST-14': {
    id: 'AST-14',
    title: 'Proyecto Contable · MER Peter Chen Fiel',
    image: { path: EV + 'proyecto-contable-mer.jpeg', format: 'jpg', label: 'proyecto-contable-mer.jpeg' },
    docs: [{ path: EV + '03_Modelo_ER_Peter_Chen.pdf', format: 'pdf', label: '03_Modelo_ER_Peter_Chen.pdf' }],
    available: true,
    note: 'El inventario declara `mer_contable_peter_chen.jpg`; el archivo real entregado es `evidencias/proyecto-contable-mer.jpeg`.',
  },

  'AST-15': {
    id: 'AST-15',
    title: 'Proyecto Contable · Análisis EER (Descarte de herencia)',
    docs: [{ path: EV + '04_Modelo_ER_Extendido.pdf', format: 'pdf', label: '04_Modelo_ER_Extendido.pdf' }],
    available: true,
  },

  'AST-16': {
    id: 'AST-16',
    title: 'Proyecto Contable · Conceptual Crow’s Foot',
    docs: [{ path: EV + '05_Modelo_ER_Crows_Foot.pdf', format: 'pdf', label: '05_Modelo_ER_Crows_Foot.pdf' }],
    available: true,
  },

  'AST-17': {
    id: 'AST-17',
    title: 'Proyecto Contable · Esquema Relacional 3FN',
    docs: [
      {
        path: EV + '06_Modelo_Relacional_Crows_Foot.pdf',
        format: 'pdf',
        label: '06_Modelo_Relacional_Crows_Foot.pdf',
      },
    ],
    available: true,
    note: 'El inventario declara además la imagen `proy_relacional_3fn.svg`, que no está en `public/evidencias/`. Se ofrece únicamente el PDF verificado; no se sustituye el SVG por ninguna imagen generada.',
  },

  'AST-18': {
    id: 'AST-18',
    title: 'Proyecto Contable · Diccionario de Datos PostgreSQL',
    docs: [{ path: EV + '07_Diccionario_de_Datos.pdf', format: 'pdf', label: '07_Diccionario_de_Datos.pdf' }],
    available: true,
  },

  'AST-19': {
    id: 'AST-19',
    title: '51 Sentencias de Álgebra Relacional y SQL',
    docs: [{ path: EV + '08_Algebra_Relacional.pdf', format: 'pdf', label: '08_Algebra_Relacional.pdf' }],
    available: true,
  },

  'AST-20': {
    id: 'AST-20',
    title: 'Taller Normalización Grupo DataBikers',
    docs: [
      {
        path: EV + 'Taller Normalización_BD1 Grupo DataBikers.pdf',
        format: 'pdf',
        label: 'Taller Normalización_BD1 Grupo DataBikers.pdf',
      },
    ],
    available: true,
  },

  'AST-21': {
    id: 'AST-21',
    title: 'Taller Normalización Avanzado (Envíos y Alquileres)',
    docs: [
      {
        path: EV + 'taller_normalizacion_avanzado_JaumeSuarez.pdf',
        format: 'pdf',
        label: 'taller_normalizacion_avanzado_JaumeSuarez.pdf',
      },
    ],
    available: true,
  },
};

/** Activos de interfaz. `videoFinal.available` controla el reproductor del cierre. */
export const UI_ASSETS = {
  avatar: 'assets/avatar.png',
  bob: 'assets/bob-constructor.jpg',
  toallin: {
    saludo: 'assets/toallin/saludo.png',
    tip: 'assets/toallin/tip.png',
    derecha: 'assets/toallin/derecha.png',
    izquierda: 'assets/toallin/izquierda.png',
    duda: 'assets/toallin/duda.png',
    listo: 'assets/toallin/listo.png',
  },
  videoFinal: {
    path: 'assets/video-final.mp4',
    available: false,
    missingReason:
      'El archivo `public/assets/video-final.mp4` declarado en la especificación de diseño no está presente en el repositorio. El reproductor permanece sin activarse para no simular contenido inexistente.',
  },
} as const;

export function getAsset(id: string): Asset | undefined {
  return ASSETS[id];
}
