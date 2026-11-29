import type { Chapter } from '../types';

export const cap7: Chapter = {
  n: 7,
  slug: 'cap-7',
  blockId: 3,
  title: 'Almacenamiento en Disco, Anatomía del B-Tree, GiST/GIN y `EXPLAIN ANALYZE`',
  short: 'Almacenamiento e Índices',

  questions: [
    {
      id: 'q7-1',
      anchor: '#sec-7-1',
      question:
        'Si hago `SELECT id_cuenta FROM plan_cuenta WHERE id_cuenta = 42`, ¿por qué el motor lee 8 KB del disco aunque mi fila solo pesa 80 bytes?',
      answer:
        'Porque el motor nunca lee filas sueltas del disco; la unidad mínima de entrada/salida es la **página** (*block*, de 8 KB por defecto en PostgreSQL). Toda lectura carga páginas completas en la memoria compartida (*shared buffers*).',
    },
    {
      id: 'q7-2',
      anchor: '#sec-7-2',
      question:
        '¿Por qué usar `UUIDv4` (aleatorio) como clave primaria degrada el rendimiento de escritura en tablas grandes frente a `BIGINT IDENTITY` o `UUIDv7`?',
      answer:
        'Porque un B-Tree mantiene las claves ordenadas. `BIGINT IDENTITY` y `UUIDv7` insertan siempre al final (extremo derecho del árbol), llenando páginas limpiamente en memoria caché. `UUIDv4` inserta en posiciones aleatorias por todo el árbol, provocando constantes *page splits* (fragmentación al ~50%), más escrituras en disco y mayor desgaste de caché.',
    },
    {
      id: 'q7-3',
      anchor: '#sec-7-3',
      question:
        "Si tengo un índice compuesto en `(id_empresa, fecha)`, ¿sirve para acelerar `WHERE fecha = '2026-05-01'`?",
      answer:
        'En un B-Tree estándar, generalmente no (o lo hace de forma muy ineficiente). Un índice compuesto ordena primero por `id_empresa` y solo dentro de cada empresa por `fecha` (regla del prefijo izquierdo). Filtrar solo por la segunda columna equivale a buscar en una guía telefónica ordenada por apellido conociendo únicamente el nombre.',
    },
    {
      id: 'q7-4',
      anchor: '#sec-7-3',
      question: '¿En qué escenario crear un índice B-Tree vuelve más lenta una consulta o el sistema en general?',
      answer:
        'En dos escenarios: (1) Cuando la consulta devuelve un porcentaje alto de la tabla (baja selectividad, ej. >15–20% de filas), leer el índice y saltar aleatoriamente al *heap* es más lento que un barrido secuencial continuo; (2) En tablas con escrituras masivas, cada índice extra multiplica el costo de `INSERT`/`UPDATE`/`DELETE` y el tráfico WAL.',
    },
    {
      id: 'q7-5',
      anchor: '#sec-7-4',
      question: '¿Cómo puede un índice cubriente (`INCLUDE`) responder una consulta sin tocar la tabla principal?',
      answer:
        'Guardando las columnas extra directamente en las hojas del índice, el motor ejecuta un *Index-Only Scan*. En PostgreSQL, además consulta el *Visibility Map* para confirmar que todos los registros de esa página son visibles para la transacción actual antes de evitar el salto al *heap*.',
    },
    {
      id: 'q7-6',
      anchor: '#sec-7-5',
      question:
        '¿Por qué un índice B-Tree no sirve para impedir traslapes de rangos de fechas en `periodo_contable` y se necesita `GiST`?',
      answer:
        'Porque un B-Tree exige un orden total lineal unidimensional (`<`, `=`, `>`). Los intervalos de fechas `[inicio, fin]` son bidimensionales y la operación de traslape (`&&`) no define un orden lineal; `GiST` agrupa rangos en cajas envolventes jerárquicas que sí permiten buscar intersecciones eficientemente.',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-7-1', text: '7.1 Organización Física en Disco: Páginas Heap, Tuplas y TOAST' },
    {
      t: 'p',
      text: 'Un RDBMS no guarda las tablas como listas en memoria, sino como archivos de datos divididos en bloques fijos llamados **páginas** (*pages* o *blocks*, de **8 KB** por defecto en PostgreSQL) dentro del área de datos principal llamada **{{Heap|g-heap}}**.',
    },
    {
      t: 'ascii',
      caption: 'Anatomía interna de una página heap (8 KB en PostgreSQL)',
      code: `+-------------------------------------------------------------------------+
| Page Header (24 bytes): LSN del WAL, punteros a espacio libre, flags    |
+-------------------------------------------------------------------------+
| ItemIdData (Array de punteros de 4 bytes -> crece hacia abajo ↓)        |
| [ptr 1][ptr 2][ptr 3] ...                                               |
+-------------------------------------------------------------------------+
|                        ESPACIO LIBRE DE LA PÁGINA                       |
+-------------------------------------------------------------------------+
|                      ... [Tupla 3][Tupla 2][Tupla 1]                    |
| (Tuplas físicas con encabezado de 23 bytes + datos -> crecen arriba ↑)  |
+-------------------------------------------------------------------------+`,
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Dirección física ({{CTID|g-ctid}}):** Cada tupla se localiza por su par `(número_de_página, índice_en_el_array_de_punteros)`, por ejemplo `(42, 7)`. Los índices no guardan filas completas; guardan la clave ordenada y el `ctid` que apunta a la página del *heap*.',
        },
        {
          text: '**Encabezado de tupla (*Tuple Header*):** En PostgreSQL cada fila paga ~23 bytes fijos de metadatos (incluyendo información de visibilidad transaccional [→ Cap. 8: MVCC] y el *null bitmap*) más alineamiento de memoria (*padding*). Por eso ordenar columnas de mayor a menor alineamiento (`BIGINT`/`TIMESTAMPTZ` antes de `INT`/`SMALLINT`/`BOOLEAN`) reduce bytes desperdiciados en tablas de cientos de millones de filas.',
        },
        {
          text: '**{{TOAST|g-toast}} (*The Oversized-Attribute Storage Technique*):** Como PostgreSQL no permite que una fila cruce el límite de una página de 8 KB, cuando un valor variable (`TEXT`, `JSONB`, `BYTEA`) supera ~2 KB, el motor lo comprime automáticamente y, si sigue siendo grande, lo trocea fuera de línea en una tabla auxiliar TOAST, dejando en la página principal solo un puntero de 18 bytes.',
        },
        {
          text: '**Factor de llenado ({{`FILLFACTOR`|g-fillfactor}}):** Por defecto las tablas se llenan al 100%. Bajarlo (ej. a 80%) en tablas con muchos `UPDATE` deja espacio libre en la misma página para actualizaciones locales sin reescribir índices ({{HOT Update|g-hot-update}}).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-7-2', text: '7.2 Anatomía Real del Árbol B+ (*B-Tree* en PostgreSQL)' },
    {
      t: 'p',
      text: 'El índice estándar de los RDBMS (denominado `B-Tree`, implementado técnicamente como un **B+ Tree** con concurrencia optimizada *Lehman-Yao*) es un árbol **balanceado** de alto grado de ramificación (*fan-out*):',
    },
    {
      t: 'ascii',
      caption: 'Un árbol de 3 niveles indexa decenas de millones de filas',
      code: `                       [ Nodo Raíz (Página 8 KB) ]
                         (claves guía: 500 | 1200)
                        /            |            \\
                       ▼             ▼             ▼
           [ Nodo Interno ]   [ Nodo Interno ]   [ Nodo Interno ]
            (100 | 300)        (700 | 950)        (1500 | 2000)
              /    |   \\
             ▼     ▼    ▼
       [Hoja 1] ↔ [Hoja 2] ↔ [Hoja 3] ↔ ... (lista doblemente enlazada)
       (clave + ctid hacia Heap)`,
    },
    { t: 'h', lvl: 3, text: 'Propiedades que Explican su Velocidad' },
    {
      t: 'ol',
      items: [
        {
          text: '**Altura logarítmica mínima ($O(\\log_B N)$):** Como cada página de 8 KB almacena entre 250 y 400 claves `BIGINT`, un árbol de apenas **3 niveles** (raíz → interno → hoja) indexa más de **20–40 millones de filas**, y uno de **4 niveles** supera los miles de millones. Localizar cualquier fila requiere solo 3 o 4 lecturas de página (casi siempre con raíz e internos residentes en RAM).',
        },
        {
          text: '**Hojas enlazadas bidireccionalmente:** Todas las claves y sus `ctid` residen en el nivel hoja, enlazadas de izquierda a derecha y viceversa. Esto permite resolver consultas de rango (`WHERE fecha BETWEEN ...`, `ORDER BY ... DESC`) bajando una sola vez hasta el inicio del rango y recorriendo secuencialmente las hojas.',
        },
        {
          text: '**Inserciones y {{*Page Splits*|g-page-split}}:** Cuando una página hoja está llena y llega una nueva clave en su rango, el motor divide la página en dos páginas medio llenas (~50%) y promueve una clave separadora al nodo padre.',
        },
        {
          text: '**Impacto del tipo de clave primaria en el B-Tree:**',
          sub: [
            {
              text: '**`BIGINT GENERATED ALWAYS AS IDENTITY` (monótono creciente):** Todas las inserciones entran en la última página derecha (se mantiene caliente en caché) con una densidad de llenado cercana al ~90%.',
            },
            {
              text: '**`UUIDv4` (aleatorio):** Cada inserción golpea una página hoja al azar a lo largo de todo el árbol, maximizando fallos de caché (*cache misses*), *page splits* frecuentes, fragmentación del índice y tráfico WAL.',
            },
            {
              text: '**`UUIDv7` (ordenable por timestamp):** Combina generación descentralizada de 128 bits con prefijo temporal monótono, restaurando localidad de inserción similar a `BIGINT` (a cambio del doble de ancho en bytes: 16 vs. 8).',
            },
          ],
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-7-3',
      text: '7.3 Índices Compuestos, Selectividad e Índices Cubrientes (`INCLUDE`)',
    },
    { t: 'h', lvl: 3, text: 'Orden de Columnas en Índices Compuestos (Regla del Prefijo Izquierdo)' },
    {
      t: 'p',
      text: 'Un índice sobre `(A, B, C)` ordena físicamente las entradas primero por `A`, ante empate por `B`, y ante empate por `C`.',
    },
    {
      t: 'ul',
      items: [
        { text: '**Consultas aceleradas:** `WHERE A = ?`, `WHERE A = ? AND B = ?`, `WHERE A = ? AND B = ? AND C > ?`.' },
        { text: '**Consultas NO aceleradas eficientemente:** `WHERE B = ?` o `WHERE C = ?` (rompen el prefijo izquierdo).' },
        {
          text: '**Regla de oro *Equality-First, Range-Last*:** Coloca primero las columnas filtradas por **igualdad (`=`)** (especialmente las de alta {{selectividad|g-selectividad}} o particionamiento lógico como `id_empresa`) y al final la columna filtrada por **rango (`BETWEEN`, `>`, `<`)** o usada en `ORDER BY`. Apenas aparece un operador de rango en una columna del índice, el árbol deja de aprovechar las columnas situadas a su derecha para búsquedas puntuales.',
        },
      ],
    },

    { t: 'h', lvl: 3, text: 'Índices Parciales (`WHERE`) e Índices Funcionales' },
    {
      t: 'ul',
      items: [
        {
          text: "**Índice parcial:** Indexa solo un subconjunto de filas (`CREATE INDEX idx_asientos_borrador ON asiento(id_periodo) WHERE estado = 'BORRADOR'`). Si el 98% de los asientos están `CONTABILIZADO`, el índice ocupa una fracción mínima de disco y RAM.",
        },
        {
          text: "**Trampa de expresiones no {{SARGables|g-sargable}}:** Aplicar una función sobre la columna indexada (`WHERE EXTRACT(YEAR FROM fecha) = 2026` o `WHERE LOWER(codigo) = 'cop'`) impide usar un B-Tree normal sobre `fecha` o `codigo`. Solución: reescribir el predicado como rango (`fecha >= '2026-01-01' AND fecha < '2027-01-01'`) o crear un índice funcional sobre la expresión exacta (`ON tabla (LOWER(codigo))`).",
        },
      ],
    },

    { t: 'h', lvl: 3, text: 'Índice Cubriente (`INCLUDE`) e *Index-Only Scan*' },
    {
      t: 'p',
      text: 'Un **índice cubriente** incluye en sus páginas hoja columnas adicionales no clave que la consulta solo necesita proyectar (`SELECT`), evitando saltar al *heap* para recuperarlas:',
    },
    {
      t: 'code',
      lang: 'sql',
      code: `CREATE INDEX idx_mov_cuenta_cubriente
ON movimiento (id_cuenta, id_asiento)
INCLUDE (debe, haber);`,
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Ventaja:** `debe` y `haber` no engordan los nodos internos del B-Tree (mantiene el *fan-out* alto), pero permiten que `SELECT SUM(debe) - SUM(haber) FROM movimiento WHERE id_cuenta = 15` se resuelva mediante un **Index-Only Scan**.',
        },
        {
          text: '**Requisito oculto en PostgreSQL:** Para omitir el acceso al *heap*, el motor consulta el **{{Visibility Map|g-visibility-map}}** y verifica que todas las filas de la página referenciada sean visibles para todas las transacciones activas (si la página fue modificada recientemente y `VACUUM` aún no la marcó como *all-visible*, hará un *Heap Fetch* parcial).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-7-4', text: '7.4 Más allá del B-Tree: GiST, GIN y BRIN' },
    {
      t: 'table',
      head: ['Tipo de Índice', 'Estructura Interna', 'Operadores y Tipos Óptimos', 'Compromiso Principal'],
      rows: [
        [
          '**B-Tree**',
          'Árbol balanceado de orden lineal.',
          "`=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, `IS NULL`, `LIKE 'prefijo%'`, `ORDER BY`.",
          'No sirve para búsquedas por contenido interno (`%texto%`), arreglos ni solapamiento de rangos.',
        ],
        [
          '**GiST** (*Generalized Search Tree*)',
          'Árbol balanceado de regiones envolventes (*bounding boxes*).',
          'Rangos temporales (`&&`, `@>`), geometrías (PostGIS), búsqueda por similitud/vecino más cercano (`<->`) y restricciones **`EXCLUDE`**.',
          'Búsquedas con posible solapamiento de ramas (a veces inspecciona más de un camino).',
        ],
        [
          '**GIN** (*Generalized Inverted Index*)',
          'Índice invertido (mapea cada elemento interno a la lista de tuplas que lo contienen).',
          "`JSONB` (`@>`, `?`), arreglos (`ANY`, `&&`), búsqueda de texto completo (`tsvector @@ tsquery`) y trigramas (`LIKE '%subcadena%'`).",
          'Lecturas muy rápidas sobre valores compuestos, pero **escrituras costosas** (un solo `INSERT` con 50 claves JSON actualiza 50 entradas del índice).',
        ],
        [
          '**BRIN** (*Block Range Index*)',
          'Guarda solo `(min, max)` por cada bloque de $N$ páginas consecutivas (ej. 128 páginas).',
          'Tablas inmensas (decenas de millones de filas) **físicamente correlacionadas en disco** (ej. logs o transacciones cronológicas por `created_at`).',
          'Ocupa kilobytes en lugar de gigabytes; inútil si los datos no están físicamente ordenados por esa columna.',
        ],
      ],
    },

    {
      t: 'evidence',
      title: 'Uso Real de B-Tree y GiST en `contabilidad_db`',
      assets: ['AST-18', 'AST-05'],
      body: [
        {
          t: 'ul',
          items: [
            {
              text: '**Índices y restricciones verificadas (`07_Diccionario_de_Datos.pdf`):** Además de los índices B-Tree automáticos de las 12 PK (`BIGINT IDENTITY`, óptimas para inserción secuencial al extremo derecho) y las 12 `UNIQUE`, el esquema incorpora **5 índices explícitos** y **1 índice `GiST`** respaldando la restricción `EXCLUDE USING gist` sobre `periodo_contable` para bloquear traslapes de fechas por empresa.',
            },
            {
              text: '**Justificación en selección de motor (`03_Analisis_Seleccion_RDBMS-2.pdf`):** La disponibilidad nativa de `EXCLUDE USING gist` e índices cubrientes con `INCLUDE` fue uno de los argumentos técnicos que inclinó la selección hacia PostgreSQL sobre MySQL/MariaDB.',
            },
          ],
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-7-5', text: '7.5 Lectura Crítica de `EXPLAIN (ANALYZE, BUFFERS)`' },
    {
      t: 'p',
      text: 'El comando `EXPLAIN` muestra el plan **estimado** por el optimizador; `EXPLAIN (ANALYZE, BUFFERS)` **ejecuta realmente la consulta** y compara las estimaciones contra la realidad física:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Nodos de acceso más frecuentes:**',
          sub: [
            {
              text: '`Seq Scan`: Lee la tabla completa página por página (eficiente en tablas pequeñas o cuando se recupera un alto porcentaje de filas).',
            },
            { text: '`Index Scan`: Recorre el B-Tree y salta a las páginas del *heap* para recuperar cada fila.' },
            {
              text: '`Bitmap Index Scan` + `Bitmap Heap Scan`: Cuando el índice devuelve muchas filas dispersas, primero construye un mapa de bits de páginas en memoria y luego lee el *heap* en orden físico secuencial para evitar saltos aleatorios repetidos a la misma página.',
            },
            {
              text: '`Index-Only Scan`: Satisface toda la consulta desde el índice (verificar `Heap Fetches: 0` para confirmar que no tocó el *heap*).',
            },
          ],
        },
      ],
    },
    { t: 'h', lvl: 3, text: 'Las 4 métricas que delatan un problema real' },
    {
      t: 'ol',
      items: [
        {
          text: '**Desviación de cardinalidad (`rows=10` estimado vs. `actual rows=150000`):** Señal directa de estadísticas desactualizadas (`ANALYZE`) o columnas fuertemente correlacionadas que llevan al optimizador a elegir el algoritmo de `JOIN` equivocado (*Nested Loop* en lugar de *Hash Join*).',
        },
        {
          text: '**`Buffers: shared hit` vs. `shared read`:** `hit` significa página servida desde caché RAM; `read` significa lectura física desde disco/SO (mucho más lenta).',
        },
        {
          text: '**`Rows Removed by Filter` alto:** Indica que el motor leyó demasiadas filas para descartar casi todas; suele señalar un índice faltante o mal ordenado.',
        },
        {
          text: '**`Sort Method: external merge Disk`:** El ordenamiento excedió `work_mem` y se derramó a archivos temporales en disco.',
        },
      ],
    },
    {
      t: 'pending',
      state: 'PENDIENTE_DE_EVIDENCIA',
      label: 'HUECO #7 · Benchmark `EXPLAIN (ANALYZE, BUFFERS)` sobre 1M de filas',
      text: 'No existe todavía en el portafolio una prueba empírica ejecutada generando 1.000.000 de movimientos sintéticos en PostgreSQL y comparando la salida real de `EXPLAIN (ANALYZE, BUFFERS)` con `Seq Scan`, con índice B-Tree compuesto y con índice cubriente `INCLUDE`. Pendiente para el autor ejecutar y pegar las salidas reales aquí.',
    },
  ],

  glossary: [
    {
      id: 'g-heap',
      term: '*Heap* (Archivo de datos)',
      definition:
        'Estructura de almacenamiento principal donde residen las tuplas completas de una tabla, organizadas en páginas de 8 KB sin un orden lógico garantizado.',
    },
    {
      id: 'g-ctid',
      term: '`ctid`',
      definition:
        'Identificador físico interno de una versión de tupla en PostgreSQL, con formato `(página, desplazamiento)`. Cambia cada vez que una fila se actualiza o se compacta.',
    },
    {
      id: 'g-toast',
      term: 'TOAST',
      definition:
        '*The Oversized-Attribute Storage Technique*. Mecanismo automático de PostgreSQL que comprime y almacena fuera de línea valores grandes (>2 KB) en una tabla auxiliar para respetar el límite de página de 8 KB.',
    },
    {
      id: 'g-fillfactor',
      term: '`FILLFACTOR`',
      definition:
        'Porcentaje de llenado máximo (10–100%) al que el motor carga las páginas durante `INSERT`, reservando el resto del espacio para futuras actualizaciones locales.',
    },
    {
      id: 'g-hot-update',
      term: '*HOT Update*',
      definition:
        '*Heap-Only Tuple Update*. Optimización de PostgreSQL que permite actualizar una fila dentro de la misma página sin modificar ningún índice, siempre que ninguna columna indexada cambie y haya espacio libre en la página.',
    },
    {
      id: 'g-page-split',
      term: '*Page Split* (División de página)',
      definition:
        'Operación costosa en un B-Tree cuando se intenta insertar una clave en una página llena: el motor asigna una página nueva, reparte las entradas mitad y mitad, y actualiza el nodo padre.',
    },
    {
      id: 'g-selectividad',
      term: 'Selectividad',
      definition:
        "Proporción de filas de una tabla que satisface un filtro. Alta selectividad = muy pocas filas coinciden (ej. buscar por `nit` o `id_asiento` → ideal para índice); baja selectividad = muchas filas coinciden (ej. `estado = 'CONTABILIZADO'` → suele preferir `Seq Scan`).",
    },
    {
      id: 'g-sargable',
      term: 'Predicado *SARGable*',
      definition:
        '*Search ARGument ABLE*. Condición en `WHERE` escrita de forma que el motor puede aprovechar un índice (columna limpia a un lado del operador, sin envolverla en funciones o operaciones aritméticas).',
    },
    {
      id: 'g-visibility-map',
      term: '*Visibility Map*',
      definition:
        'Mapa de bits auxiliar por tabla en PostgreSQL (2 bits por página) que indica si todas las tuplas de una página son visibles para todas las transacciones activas, permitiendo *Index-Only Scans* sin consultar el *heap*.',
    },
  ],

  adr: {
    id: 'ADR-07',
    text: 'Elige claves primarias monótonas y compactas (`BIGINT IDENTITY` o `UUIDv7`), diseña índices compuestos siguiendo la regla *igualdad primero, rango al final*, añade `INCLUDE` para convertir consultas calientes en *Index-Only Scans*, reserva `GiST` para rangos/geometrías y `GIN` para JSONB/texto, y valida siempre el impacto con `EXPLAIN (ANALYZE, BUFFERS)` midiendo `shared hit/read` y estimaciones de cardinalidad.',
  },
};
