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
    image: { path: EV + 'ejercicio_1.drawio.png', format: 'png', label: 'ejercicio_1.drawio.png' },
    available: true,
    note: 'El inventario declara la fuente `ejercicio_1.drawio.html`; lo entregado es la exportación `evidencias/ejercicio_1.drawio.png`.',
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
    image: { path: EV + 'taller.drawio.png', format: 'png', label: 'taller.drawio.png' },
    available: true,
    note: 'El inventario declara la fuente `taller.drawio`; lo entregado es la exportación `evidencias/taller.drawio.png`.',
  },

  'AST-13': {
    id: 'AST-13',
    title: 'Campeonato Universitario de Fútbol (Granularidad)',
    image: { path: EV + 'furvo.drawio.png', format: 'png', label: 'furvo.drawio.png' },
    available: true,
    note: 'El inventario declara la fuente `Furvo.drawio`; lo entregado es la exportación `evidencias/furvo.drawio.png`.',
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
    image: { path: EV + 'esquema-relacion-FN3.jpeg', format: 'jpg', label: 'esquema-relacion-FN3.jpeg' },
    docs: [
      {
        path: EV + '06_Modelo_Relacional_Crows_Foot.pdf',
        format: 'pdf',
        label: '06_Modelo_Relacional_Crows_Foot.pdf',
      },
    ],
    available: true,
    note: 'El inventario declara la imagen como `proy_relacional_3fn.svg`; lo entregado es `evidencias/esquema-relacion-FN3.jpeg`, exportado del mismo modelo relacional del PDF.',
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

  'AST-22': {
    id: 'AST-22',
    title: 'Fan Trap · Modelo Original',
    image: { path: EV + 'fan_trap.png', format: 'png', label: 'fan_trap.png' },
    available: true,
  },

  'AST-23': {
    id: 'AST-23',
    title: 'Fan Trap · Modelo Corregido',
    image: { path: EV + 'fan-trap_corregido.png', format: 'png', label: 'fan-trap_corregido.png' },
    available: true,
  },

  'AST-24': {
    id: 'AST-24',
    title: 'Chasm Trap · Modelo Original',
    image: { path: EV + 'chasm-trap.png', format: 'png', label: 'chasm-trap.png' },
    available: true,
  },

  'AST-25': {
    id: 'AST-25',
    title: 'Chasm Trap · Modelo Corregido',
    image: { path: EV + 'chasm-trap-corregido.png', format: 'png', label: 'chasm-trap-corregido.png' },
    available: true,
  },

  'AST-26': {
    id: 'AST-26',
    title: 'Arquitectura de Tres Esquemas ANSI/SPARC',
    image: { path: EV + 'tres_esquemas.png', format: 'png', label: 'tres_esquemas.png' },
    available: true,
  },

  'AST-27': {
    id: 'AST-27',
    title: 'Implementación de las Máquinas Virtuales (Ubuntu Server en Azure)',
    docs: [{ path: EV + '02_Implementacion_VM.pdf', format: 'pdf', label: '02_Implementacion_VM.pdf' }],
    available: true,
  },

  'AST-28': {
    id: 'AST-28',
    title: 'Implementación del RDBMS PostgreSQL',
    docs: [{ path: EV + '04_Implementacion_RDBMS.pdf', format: 'pdf', label: '04_Implementacion_RDBMS.pdf' }],
    available: true,
  },

  'AST-29': {
    id: 'AST-29',
    title: 'Conexión de la Aplicación Web a `contabilidad_db`',
    docs: [{ path: EV + '06_Conexion_Aplicacion_Web.pdf', format: 'pdf', label: '06_Conexion_Aplicacion_Web.pdf' }],
    available: true,
  },

  'AST-30': {
    id: 'AST-30',
    title: 'Plan Ingenuo · Filtrar al Final',
    image: { path: EV + 'plan-ingenuo.png', format: 'png', label: 'plan-ingenuo.png' },
    available: true,
  },

  'AST-31': {
    id: 'AST-31',
    title: 'Plan Optimizado · Empujar la Selección hacia las Hojas',
    image: { path: EV + 'plan-optimizado.png', format: 'png', label: 'plan-optimizado.png' },
    available: true,
  },

  'AST-32': {
    id: 'AST-32',
    title: 'Anatomía Interna de una Página Heap de 8 KB',
    image: { path: EV + 'estructura-fisica.png', format: 'png', label: 'estructura-fisica.png' },
    available: true,
  },

  'AST-33': {
    id: 'AST-33',
    title: 'Estructura de un Índice B+Tree de Tres Niveles',
    image: { path: EV + 'tree-b-plus.png', format: 'png', label: 'tree-b-plus.png' },
    available: true,
  },

  'AST-34': {
    id: 'AST-34',
    title: 'Flujo del Write-Ahead Log en una Escritura Confirmada',
    image: { path: EV + 'wal.png', format: 'png', label: 'wal.png' },
    available: true,
  },

  'AST-35': {
    id: 'AST-35',
    title: 'Proyección Dimensional · Esquema Estrella de `contabilidad_db`',
    image: { path: EV + 'esquema-estrella.png', format: 'png', label: 'esquema-estrella.png' },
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
    path: 'assets/cierre.mp4',
    available: true,
    note: 'La especificación de diseño declara `assets/video-final.mp4`; el archivo real entregado es `assets/cierre.mp4`.',
  },
} as const;

export function getAsset(id: string): Asset | undefined {
  return ASSETS[id];
}
