import type { Chapter } from '../types';

export const cap2: Chapter = {
  n: 2,
  slug: 'cap-2',
  blockId: 1,
  title: 'Reducción del Modelo Conceptual al Modelo Relacional',
  short: 'Reducción a Tablas',

  questions: [
    {
      id: 'q2-1',
      anchor: '#sec-2-1',
      question: '¿Dónde se coloca la clave foránea en una relación `1:1` sin llenar la tabla de valores vacíos (`NULL`)?',
      answer:
        'Si un lado tiene participación total y el otro parcial, la clave foránea + `UNIQUE` se coloca en el lado obligatorio para evitar nulos. Si ambos lados son opcionales y dispersos, conviene una tabla puente con ambas FKs marcadas `UNIQUE`.',
    },
    {
      id: 'q2-2',
      anchor: '#sec-2-1',
      question: '¿Por qué una tabla nacida de una relación `M:N` a veces no puede usar `(fk_a, fk_b)` como llave primaria?',
      answer:
        'Porque `(fk_a, fk_b)` como PK impide que el mismo par se relacione más de una vez. Si un asiento puede imputar la misma cuenta en varias líneas (con distinto tercero o centro de costo) o un mecánico repara el mismo auto en varias fechas, se necesita una clave sustituta o un discriminador temporal en la PK.',
    },
    {
      id: 'q2-3',
      anchor: '#sec-2-1',
      question: 'En una relación recursiva `1:N` (árbol), ¿basta `CHECK (id <> id_padre)` para evitar ciclos infinitos?',
      answer:
        'No. Solo impide ciclos de longitud 1 (auto-referencia directa). No impide ciclos de longitud $\\ge 2$ ($A \\to B \\to A$), que requieren validación recursiva o estructuras auxiliares.',
    },
    {
      id: 'q2-4',
      anchor: '#sec-2-2',
      question:
        '¿Por qué la estrategia clásica de "tabla padre + tablas hijas" (Estrategia 3) para jerarquías `ISA` no garantiza disjunción?',
      answer:
        'Porque cada tabla hija solo verifica que su clave exista en el padre, sin revisar a sus tablas hermanas. Para impedir insertar el mismo ID en dos subtipos sin triggers se usa la Estrategia 4 (FK compuesta con discriminador).',
    },
    {
      id: 'q2-5',
      anchor: '#sec-2-2',
      question: '¿Qué se rompe al elegir la estrategia de "solo tablas hijas" (Estrategia 2) para una jerarquía `ISA`?',
      answer:
        'Se pierde la integridad referencial polimórfica: ninguna tabla externa puede declarar una única `FOREIGN KEY` hacia cualquiera de los subtipos, y listar todo el supertipo exige unir todas las tablas con `UNION ALL`.',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-2-1', text: '2.1 Reglas Completas de Traducción (MER → Tablas Físicas)' },
    {
      t: 'table',
      head: ['Constructor MER', 'Regla de Reducción a Tablas', 'Detalles y Decisiones de Implementación'],
      rows: [
        [
          '**Entidad Fuerte**',
          'Una tabla $R$ con atributos simples y sub-atributos atómicos de atributos compuestos.',
          'Excluir derivados dependientes del tiempo o de otras filas; solo los inmutables dentro de la misma fila admiten {{columnas generadas|g-col-generada}}.',
        ],
        [
          '**Atributo Multivaluado**',
          'Nueva tabla hija $R_m(\\underline{\\text{pk\\_padre}, \\text{valor}})$ con FK al padre (`ON DELETE CASCADE`).',
          'Evita listas en texto que impiden validar valores individuales y frenan búsquedas [→ Cap. 6: 1FN] [→ Cap. 7: Índices].',
        ],
        [
          '**Entidad Débil (`EX`)**',
          'Tabla $R_d$ con su PK global + FK `NOT NULL` hacia el padre.',
          'Mantiene una PK simple sin propagar claves compuestas hacia descendientes.',
        ],
        [
          '**Entidad Débil (`ID`)**',
          'Tabla $R_d$ con PK $(\\text{pk\\_padre}, \\text{discriminador\\_parcial})$ y FK al padre.',
          'Si $R_d$ tiene múltiples niveles de hijas, usar {{clave sustituta|g-clave-sustituta}} + `UNIQUE (pk_padre, discriminador_parcial)` [→ Cap. 3: Claves].',
        ],
        [
          '**Relación `1:1`**',
          'Total–Total: fusionar; Total–Parcial: FK + `UNIQUE` + `NOT NULL` en lado total; Parcial–Parcial: tabla puente con ambas FKs `UNIQUE` (si es dispersa) o FK + `UNIQUE` anulable.',
          '`FOREIGN KEY` + `UNIQUE` hace cumplir `1:1` atómicamente en el motor.',
        ],
        [
          '**Relación `1:N`**',
          'Propagar la PK del lado `1` como FK en el lado `N` + atributos de la relación.',
          'Declarar siempre la {{política referencial|g-politica-ref}} (`ON DELETE RESTRICT` por defecto en dominios auditables).',
        ],
        [
          '**Relación `M:N`**',
          'Tabla asociativa con ambas FKs y atributos propios.',
          'PK compuesta `(fk_a, fk_b)` solo si el par es único; si puede repetirse, usar PK sustituta o añadir discriminador temporal.',
        ],
        [
          '**Relación Recursiva**',
          '`1:1`: FK reflexiva + `UNIQUE` + `CHECK (id <> id_ref)`; `1:N`: FK `id_padre` anulable + `CHECK (id <> id_padre)`; `M:N`: tabla puente `(id_origen, id_destino)` + `CHECK (id_origen <> id_destino)`.',
          'Ciclos de longitud $\\ge 2$ requieren validación recursiva [→ Cap. 5: CTE Recursivo].',
        ],
        [
          '**Relación N-aria ($n \\ge 3$)**',
          'Tabla asociativa con las $n$ FKs. La PK incluye todas las FKs con cardinalidad `N` (una entidad con cardinalidad `1` queda fuera de la PK).',
          'Verificar siempre que no sea descomponible en relaciones binarias independientes.',
        ],
        [
          '**Agregación**',
          'Traducir primero la relación agregada a su tabla con PK; conectar la entidad externa con una FK hacia esa PK (o tabla puente si es `M:N`).',
          'Impide que el proceso externo referencie pares inexistentes en la agregación.',
        ],
      ],
    },

    {
      t: 'evidence',
      title: 'Reducción Directa MER → DDL SQL (Vehículos y Reparaciones)',
      assets: ['AST-10'],
      body: [
        {
          t: 'code',
          lang: 'sql',
          code: `CREATE TABLE cliente (
    cedula VARCHAR(15) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150)
);

CREATE TABLE vehiculo (
    placa VARCHAR(10) PRIMARY KEY,
    marca VARCHAR(50) NOT NULL,
    linea VARCHAR(50) NOT NULL,
    modelo INT NOT NULL CHECK (modelo >= 1950),
    cedula_cliente VARCHAR(15) NOT NULL,
    CONSTRAINT fk_vehiculo_cliente
        FOREIGN KEY (cedula_cliente) REFERENCES cliente(cedula)
        ON UPDATE CASCADE ON DELETE RESTRICT
);`,
        },
        {
          t: 'ul',
          items: [
            {
              text: '**Nota de completitud:** Para la reducción integral de `AST-10`, los multivaluados `correo` y `especialidad` pasan a tablas hijas (`cliente_correo`, `mecanico_especialidad`) y `reparar` pasa a tabla asociativa con PK sustituta o discriminador temporal; el derivado `antiguedad` queda correctamente omitido.',
            },
          ],
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Reducción Completa de 12 Entidades y 17 Relaciones (Proyecto Contable)',
      assets: ['AST-17', 'AST-18', 'AST-03'],
      intro:
        '**Balance verificado:** 12 tablas físicas, 12 PK (`BIGINT IDENTITY`), 17 FK (`ON DELETE RESTRICT`), 12 `UNIQUE`, 15 `CHECK`, 1 `EXCLUDE USING gist` y 5 índices, con `NUMERIC(20,2)` para importes exactos [→ Cap. 3].',
      body: [
        {
          t: 'table',
          head: ['Tabla Física', 'Regla de Reducción Aplicada', 'Llaves y Restricciones Verificadas', 'Propósito en el Dominio'],
          rows: [
            [
              '`moneda`',
              'Entidad fuerte (catálogo)',
              'PK `id_moneda`, `UK(codigo)`, `CHECK(longitud = 3)`',
              'Catálogo ISO 4217 (`COP`, `USD`).',
            ],
            [
              '`empresa`',
              'Entidad fuerte + `1:N`',
              'PK `id_empresa`, `FK(id_moneda)`, `UK(nit)`',
              'Organización propietaria de la contabilidad.',
            ],
            [
              '`periodo_contable`',
              'Entidad fuerte + `1:N`',
              'PK `id_periodo`, `FK(id_empresa)`, {{`EXCLUDE USING gist`|g-exclude-gist}}',
              'Rangos de fechas (`ABIERTO`/`CERRADO`) sin traslape por empresa.',
            ],
            [
              '`tipo_cuenta`',
              'Catálogo (descarte EER)',
              'PK `id_tipo_cuenta`, `UK(clase, naturaleza)`',
              '6 clases PUC y naturaleza (`DEBITO`/`CREDITO`).',
            ],
            [
              '`rubro_estado`',
              'Entidad fuerte + **Recursiva `1:N`**',
              'PK `id_rubro`, `FK(id_rubro_padre?)`, `UK(codigo)`',
              'Jerarquía del Balance y Estado de Resultados.',
            ],
            [
              '`plan_cuenta`',
              'Entidad fuerte + **Recursiva `1:N`**',
              'PK `id_cuenta`, `FK(id_empresa, id_cuenta_padre?, id_tipo_cuenta, id_rubro)`',
              'Árbol PUC por empresa; `acepta_movimiento` marca hojas imputables.',
            ],
            [
              '`tipo_asiento`',
              'Catálogo (descarte EER)',
              'PK `id_tipo_asiento`, `UK(nombre)`',
              'Clasifica `APERTURA`, `DIARIO`, `AJUSTE`, `CIERRE`.',
            ],
            [
              '`asiento`',
              'Entidad fuerte + `1:N`',
              'PK `id_asiento`, `FK(id_periodo, id_tipo_asiento)`, `UK(id_periodo, numero)`',
              'Cabecera (`BORRADOR`/`CONTABILIZADO`) con consecutivo por periodo.',
            ],
            [
              '`movimiento`',
              '**Resolución `M:N` con PK sustituta**',
              'PK `id_movimiento`, `FK(id_asiento, id_cuenta, id_tercero?, id_centro_costo?)`, `CHECK(debe XOR haber)`',
              'PK sustituta para permitir varias líneas sobre la misma cuenta en un asiento.',
            ],
            [
              '`tercero`',
              'Entidad fuerte + `1:N`',
              'PK `id_tercero`, `FK(id_empresa)`, `UK(id_empresa, documento)`',
              'Clientes y proveedores por empresa.',
            ],
            [
              '`centro_costo`',
              'Entidad fuerte + `1:N`',
              'PK `id_centro_costo`, `FK(id_empresa)`, `UK(id_empresa, codigo)`',
              'Imputación analítica opcional.',
            ],
            [
              '`cierre_periodo`',
              '**Relación `1:1` (parcial)**',
              'PK `id_cierre`, `FK+UK(id_periodo)`, `FK+UK(id_asiento_cierre?)`',
              'Formaliza cierre único por periodo y utilidad neta trasladada al patrimonio.',
            ],
          ],
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-2-2', text: '2.2 Las 4 Estrategias de Reducción para Jerarquías ISA y sus Costos' },
    {
      t: 'p',
      text: 'Dado un supertipo $S(\\underline{k}, a_1, \\dots, a_m)$ y $p$ subtipos $T_1, \\dots, T_p$:',
    },
    {
      t: 'ol',
      items: [
        {
          text: '**Estrategia 1 · Tabla Única (*Single Table Inheritance*):** Una sola tabla `S` con discriminador `tipo` y todas las columnas de todos los subtipos anulables. Lectura polimórfica sin `JOIN` y 1 solo `INSERT`; penaliza con `NULL`s dispersos, pérdida de `NOT NULL` nativo en subtipos (exige `CHECK` complejos) e imposibilidad de FKs simples hacia un subtipo específico.',
        },
        {
          text: '**Estrategia 2 · Solo Subtipos (*Concrete Table Inheritance*):** Se elimina `S`; cada subtipo $T_i$ copia los atributos de `S` más los propios. Solo viable en **disjunta + total**. Cero `NULL`s y lectura rápida por subtipo; **destruye la FK polimórfica hacia el supertipo**, carece de unicidad global nativa y obliga a `UNION ALL` para listar el supertipo.',
        },
        {
          text: '**Estrategia 3 · Padre + Hijas (*Class Table Inheritance*):** Tabla `S(k, ...)` + una tabla `Ti(k, ...)` donde `k` es PK y FK hacia `S`. **Universal** (soporta disjunta, solapada, total y parcial). Cero `NULL`s artificiales, `NOT NULL` nativo y soporta FKs tanto hacia el supertipo como hacia subtipos; penaliza con `JOIN`s en lecturas, 2 `INSERT` en transacción y **no impide por sí sola que un mismo `k` exista en dos subtipos**.',
        },
        {
          text: '**Estrategia 4 · Padre + Hijas con Discriminador en FK Compuesta (Disjunción Declarativa):** Sobre la Estrategia 3, `S` añade `UNIQUE (k, tipo)` y cada subtipo `Ti` incluye `tipo NOT NULL CHECK (tipo = \'SUBTIPO_I\')` con `FOREIGN KEY (k, tipo) REFERENCES S(k, tipo)`. Bloquea de forma 100% declarativa (sin triggers [→ Cap. 9]) que un mismo `k` exista en dos subtipos, pagando únicamente una columna pequeña discriminadora por subtipo y un índice único compuesto en `S`.',
        },
      ],
    },
    {
      t: 'table',
      head: [
        'Criterio Técnico',
        'Est. 1 · Tabla Única',
        'Est. 2 · Solo Hijas',
        'Est. 3 · Padre + Hijas',
        'Est. 4 · Padre + Hijas + FK Compuesta',
      ],
      align: ['left', 'center', 'center', 'center', 'center'],
      rows: [
        ['**Disjunta + Total / Parcial**', 'Sí / Sí', 'Sí / No', 'Sí (sin validar)', '**Sí (disjunción nativa)**'],
        ['**Solapada (`o`)**', 'Deficiente ($p$ flags)', 'No (duplica datos)', '**Óptima**', 'No aplica'],
        ['**Columnas `NULL` innecesarias**', 'Alto', 'Cero', 'Cero', 'Cero'],
        ['**`NOT NULL` nativo en subtipos**', 'No (exige `CHECK`)', 'Sí', 'Sí', 'Sí'],
        ['**FK hacia el supertipo / subtipo**', 'Nativa / Artificial', '**Imposible** / Nativa', 'Nativa / Nativa', 'Nativa / Nativa'],
        ['**Garantía declarativa de disjunción**', 'Nativa (`tipo`)', 'Ninguna', 'Ninguna', '**Nativa (FK compuesta)**'],
        ['**Costo de lectura polimórfica**', 'Mínimo (1 tabla)', 'Alto (`UNION ALL`)', 'Medio ($p$ `LEFT JOIN`)', 'Medio ($p$ `LEFT JOIN`)'],
      ],
    },
    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · Reducción de la Jerarquía ISA de `COMPONENTE`',
      assets: ['AST-07'],
      intro:
        'La jerarquía `COMPONENTE {disjunta, total}` del Taller Automotriz se redujo a tablas reales en **PostgreSQL 18.6** bajo las dos estrategias extremas (script `scripts/labs/02_isa_estrategias.sql`, esquema aislado `lab_isa`). Se contrastan con los mismos tres componentes: un aceite, un filtro y una batería.',
      body: [
        { t: 'h', lvl: 3, text: 'Estrategia 1 · Supertipo + una tabla por subtipo' },
        {
          t: 'p',
          text: 'La disjunción **no** se declara con un `CHECK`: se arrastra el discriminante hasta el subtipo mediante una **clave candidata compuesta** `(id_componente, tipo)` y una FK compuesta. Así el motor impide estructuralmente que un componente pertenezca a dos subtipos.',
        },
        {
          t: 'code',
          lang: 'sql',
          caption: 'DDL ejecutado (extracto)',
          code: `CREATE TABLE componente (
    id_componente bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo        varchar(20) NOT NULL UNIQUE,
    nombre        varchar(100) NOT NULL,
    tipo          varchar(10) NOT NULL
                  CHECK (tipo IN ('ACEITE', 'FILTRO', 'BATERIA')),
    UNIQUE (id_componente, tipo)          -- clave candidata que viaja al subtipo
);

CREATE TABLE aceite (
    id_componente bigint PRIMARY KEY,
    tipo          varchar(10) NOT NULL DEFAULT 'ACEITE' CHECK (tipo = 'ACEITE'),
    densidad      numeric(6,3) NOT NULL,            -- obligatoriedad NATIVA
    FOREIGN KEY (id_componente, tipo) REFERENCES componente (id_componente, tipo)
);`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Vista polimórfica reconstruida con LEFT JOIN · salida real',
          code: ` codigo  |         nombre         |  tipo   | densidad | tipo_filtro | amperaje | voltaje
---------+------------------------+---------+----------+-------------+----------+---------
 CMP-001 | Aceite sintetico 10W40 | ACEITE  |    0.865 |             |          |
 CMP-002 | Filtro de aire motor   | FILTRO  |          | AIRE        |          |
 CMP-003 | Bateria 12V 60Ah       | BATERIA |          |             |    60.00 |   12.00
(3 rows)`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Prueba de disjunción · insertar el ACEITE también como BATERÍA',
          code: `INSERT INTO bateria (id_componente, amperaje, voltaje)
SELECT id_componente, 55.00, 12.00 FROM componente WHERE codigo = 'CMP-001';

ERROR:  insert or update on table "bateria" violates foreign key constraint
        "bateria_id_componente_tipo_fkey"
DETAIL:  Key (id_componente, tipo)=(1, BATERIA) is not present in table "componente".`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Prueba de obligatoriedad · subtipo sin su atributo propio',
          code: `INSERT INTO aceite (id_componente, densidad)
SELECT id_componente, NULL FROM componente WHERE codigo = 'CMP-002';

ERROR:  null value in column "densidad" of relation "aceite" violates not-null constraint
DETAIL:  Failing row contains (2, ACEITE, null).`,
        },
        { t: 'h', lvl: 3, text: 'Estrategia 4 · Tabla única con discriminante' },
        {
          t: 'p',
          text: 'Todos los atributos de todos los subtipos conviven como columnas **opcionales**. La disjunción y la obligatoriedad dejan de ser estructurales y hay que escribirlas a mano en un `CHECK` compuesto:',
        },
        {
          t: 'code',
          lang: 'sql',
          caption: 'El CHECK que sustituye a la estructura',
          code: `CONSTRAINT ck_disjuncion_total CHECK (
    (tipo = 'ACEITE'  AND densidad IS NOT NULL
                      AND tipo_filtro IS NULL AND amperaje IS NULL AND voltaje IS NULL)
 OR (tipo = 'FILTRO'  AND tipo_filtro IS NOT NULL
                      AND densidad IS NULL AND amperaje IS NULL AND voltaje IS NULL)
 OR (tipo = 'BATERIA' AND amperaje IS NOT NULL AND voltaje IS NOT NULL
                      AND densidad IS NULL AND tipo_filtro IS NULL)
)`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Las dos mismas pruebas · rechazos reales del CHECK',
          code: `INSERT INTO componente_unica (codigo, nombre, tipo, densidad, amperaje, voltaje)
VALUES ('CMP-004', 'Hibrido imposible', 'ACEITE', 0.870, 55.00, 12.00);

ERROR:  new row for relation "componente_unica" violates check constraint "ck_disjuncion_total"
DETAIL:  Failing row contains (4, CMP-004, Hibrido imposible, ACEITE, 0.870, null, 55.00, 12.00).

INSERT INTO componente_unica (codigo, nombre, tipo, voltaje)
VALUES ('CMP-005', 'Bateria incompleta', 'BATERIA', 12.00);

ERROR:  new row for relation "componente_unica" violates check constraint "ck_disjuncion_total"
DETAIL:  Failing row contains (5, CMP-005, Bateria incompleta, BATERIA, null, null, null, 12.00).`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Sin ese CHECK, la fila imposible entra sin resistencia',
          code: `ALTER TABLE componente_unica DROP CONSTRAINT ck_disjuncion_total;
INSERT INTO componente_unica (codigo, nombre, tipo, densidad, amperaje, voltaje)
VALUES ('CMP-004', 'Hibrido imposible', 'ACEITE', 0.870, 55.00, 12.00);

 codigo  |  tipo  | densidad | amperaje | voltaje
---------+--------+----------+----------+---------
 CMP-004 | ACEITE |    0.870 |    55.00 |   12.00
(1 row)`,
        },
        {
          t: 'quote',
          text: 'Las dos estrategias rechazan los mismos datos imposibles, pero por razones distintas: en la Estrategia 1 el rechazo lo produce el **esquema** (una FK compuesta y un `NOT NULL`); en la Estrategia 4 lo produce un **predicado escrito a mano** que alguien puede borrar con un `ALTER TABLE`, y la fila contradictoria entra de inmediato.',
        },
      ],
    },
    {
      t: 'pending',
      state: 'PENDIENTE_DE_EVIDENCIA_OPCIONAL',
      label: 'HUECO #3 · Relación N-aria ($n \\ge 3$)',
      text: 'Sin modelo propio ternario indivisible; cubierto en las reglas de §2.1.',
    },
  ],

  glossary: [
    {
      id: 'g-col-generada',
      term: 'Columna generada (`GENERATED ALWAYS AS`)',
      definition:
        'Columna cuyo valor calcula automáticamente el motor a partir de otras columnas inmutables de la misma fila (ej. `subtotal = cantidad * precio`). No sirve para cálculos dependientes de `CURRENT_DATE` ni de otras tablas.',
    },
    {
      id: 'g-clave-sustituta',
      term: 'Clave sustituta (*Surrogate Key*)',
      definition:
        'Identificador artificial sin significado de negocio (como `BIGINT IDENTITY`) creado para identificar filas de forma compacta y estable, independiente de cambios en códigos del negocio.',
    },
    {
      id: 'g-politica-ref',
      term: 'Política referencial (`ON DELETE` / `ON UPDATE`)',
      definition:
        'Acción automática al borrar o modificar una PK referenciada: `RESTRICT` bloquea, `CASCADE` propaga el cambio a las filas hijas y `SET NULL` desvincula dejando la FK vacía.',
    },
    {
      id: 'g-exclude-gist',
      term: '`EXCLUDE USING gist`',
      definition:
        'Restricción de PostgreSQL que generaliza `UNIQUE` a cualquier operador (no solo `=`). Aplicada con solapamiento `&&` sobre rangos de fechas, garantiza a nivel de motor que dos periodos de una misma empresa jamás se traslapen [→ Cap. 7: Índices GiST].',
    },
  ],

  adr: {
    id: 'ADR-02',
    text: 'Aplica `ON DELETE RESTRICT` por defecto en dominios con valor histórico o contable, reserva las PK compuestas en tablas `M:N` solo cuando el par no pueda repetirse en el tiempo, y ante jerarquías `ISA` elige **Estrategia 1** únicamente si hay pocos atributos exclusivos y la lectura sin `JOIN` es crítica, **Estrategia 3** para herencias solapadas, o **Estrategia 4 (FK compuesta con discriminador)** cuando necesites garantizar disjunción estricta sin triggers.',
  },
};
