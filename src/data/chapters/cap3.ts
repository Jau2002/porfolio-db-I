import type { Chapter } from '../types';

export const cap3: Chapter = {
  n: 3,
  slug: 'cap-3',
  blockId: 2,
  title: 'El Modelo Relacional: Claves, Integridad, Dominios y Lógica Trivaluada',
  short: 'Modelo Relacional',

  questions: [
    {
      id: 'q3-1',
      anchor: '#sec-3-1',
      question:
        'Si ya tengo una clave primaria artificial (`id_empresa`), ¿por qué sigue siendo obligatorio declarar `UNIQUE` sobre el `nit`?',
      answer:
        'Porque la clave sustituta solo evita filas repetidas a nivel técnico, pero no impide registrar dos veces la misma empresa con el mismo NIT y distinto ID. Sin `UNIQUE` sobre la clave natural, el modelo pierde unicidad de negocio.',
    },
    {
      id: 'q3-2',
      anchor: '#sec-3-1',
      question: '¿Cuándo una clave natural es peor opción que una clave sustituta (`BIGINT IDENTITY`)?',
      answer:
        'Cuando el código del negocio puede cambiar en el tiempo, cuando es ancho o compuesto (inflando todas las claves foráneas) o cuando contiene datos personales sensibles (como una cédula) que no deberían exponerse en URLs o logs.',
    },
    {
      id: 'q3-3',
      anchor: '#sec-3-2',
      question: '¿Por qué nunca se debe usar `FLOAT` o `DOUBLE PRECISION` para guardar dinero o saldos contables?',
      answer:
        'Porque el punto flotante binario (IEEE 754) aproxima decimales en base 2 (`0.1 + 0.2 = 0.30000000000000004`). En contabilidad esos residuos rompen la igualdad exacta de la partida doble (`SUM(debe) = SUM(haber)`). Para dinero se usa siempre `NUMERIC`.',
    },
    {
      id: 'q3-4',
      anchor: '#sec-3-2',
      question: '¿Qué diferencia hay entre `MATCH SIMPLE` y `MATCH FULL` en una clave foránea compuesta?',
      answer:
        'En `MATCH SIMPLE` (defecto en SQL), si una FK compuesta `(a, b)` tiene `a = 999` (inexistente) y `b = NULL`, el motor la acepta sin validar `a`. Con `MATCH FULL`, o ambas son `NULL` o ambas deben existir juntas en el padre.',
    },
    {
      id: 'q3-5',
      anchor: '#sec-3-3',
      question: '¿Por qué `WHERE id_cuenta_padre = NULL` y `WHERE id_cuenta_padre <> NULL` devuelven siempre cero filas?',
      answer:
        'Porque `NULL` representa ausencia de valor; cualquier comparación con `NULL` evalúa a `UNKNOWN`, no a `TRUE` ni `FALSE`. `WHERE` descarta todo lo que no sea estrictamente `TRUE`. Se usa `IS NULL`, `IS NOT NULL` o `IS DISTINCT FROM`.',
    },
    {
      id: 'q3-6',
      anchor: '#sec-3-3',
      question: '¿Puedo insertar dos filas con `NULL` en una columna marcada como `UNIQUE`?',
      answer:
        'Sí, por estándar SQL cada `NULL` se trata como distinto en `UNIQUE`. Si necesitas permitir como máximo un `NULL`, PostgreSQL 15+ ofrece `UNIQUE NULLS NOT DISTINCT`.',
    },
  ],

  content: [
    {
      t: 'h',
      lvl: 2,
      id: 'sec-3-1',
      text: '3.1 Anatomía Formal de Claves: Superclave, Candidata, Natural vs. Sustituta',
    },
    {
      t: 'ol',
      items: [
        { text: '**Superclave ($SK$):** Subconjunto de atributos que garantiza unicidad de tuplas.' },
        {
          text: '**Clave Candidata ($CK$):** Superclave **minimal** (retirar cualquier atributo rompe la unicidad). Ej. en `empresa`: `{id_empresa}` y `{nit}`.',
        },
        { text: '**Clave Primaria ($PK$):** Única clave candidata elegida como identificador principal.' },
        { text: '**Clave Alterna ($AK$):** Clave candidata no elegida como PK, declarada mediante `UNIQUE`.' },
        {
          text: '**Clave Foránea ($FK$):** Atributos en $R_1$ cuyos valores deben coincidir con una clave candidata de $R_2$ (o ser `NULL` si es opcional).',
        },
      ],
    },
    {
      t: 'table',
      head: ['Dimensión', 'Clave Natural (`placa`, `cedula`, `codigo`)', 'Clave Sustituta (`BIGINT IDENTITY`)'],
      rows: [
        [
          '**Estabilidad**',
          'Frágil ante cambios legales o correcciones de digitación (exige `ON UPDATE CASCADE`).',
          'Inmutable independientemente de cambios en códigos de negocio.',
        ],
        [
          '**Tamaño y propagación**',
          'Si es texto ancho o compuesta, engorda todas las FKs y estructuras de acceso [→ Cap. 7].',
          'Fija y compacta (`8 bytes` en `BIGINT`), frente a `16 bytes` de {{UUID|g-uuid}}.',
        ],
        [
          '**Privacidad ({{PII|g-pii}})**',
          'Riesgo si expone datos personales en APIs o registros.',
          'Neutra: no filtra información personal.',
        ],
        [
          '**Error clásico**',
          'Asumir unicidad permanente sobre atributos que cambian.',
          '**Olvidar declarar `UNIQUE` sobre la clave natural**, permitiendo duplicados lógicos.',
        ],
      ],
    },

    {
      t: 'evidence',
      title: 'Uso Combinado de Claves en el Portafolio',
      assets: ['AST-17', 'AST-18'],
      body: [
        {
          t: 'ul',
          items: [
            {
              text: '**Sustituta + Clave Alterna `UNIQUE` (`AST-17`, `AST-18`):** Las 12 tablas de `contabilidad_db` usan `BIGINT GENERATED ALWAYS AS IDENTITY` y preservan todas sus claves de negocio mediante 12 `UNIQUE` (`moneda(codigo)`, `empresa(nit)`, `asiento(id_periodo, numero)`, `tercero(id_empresa, documento)`, `centro_costo(id_empresa, codigo)`, `cierre_periodo(id_periodo)`, etc.).',
            },
            {
              text: '**Clave Natural con Propagación (`AST-10`):** En `cliente` y `vehiculo` se emplearon `cedula` y `placa` con `ON UPDATE CASCADE` explícito.',
            },
          ],
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-3-2',
      text: '3.2 Integridad Relacional, Ingeniería de Dominios y Restricciones Avanzadas',
    },
    {
      t: 'ol',
      items: [
        { text: '**Integridad de Entidad:** Ningún atributo de la PK puede ser `NULL`.' },
        {
          text: '**Integridad Referencial:** Todo valor no nulo en una FK debe existir en la tabla referenciada. En FKs compuestas anulables, declarar **`MATCH FULL`** evita el hueco de `MATCH SIMPLE` (que acepta valores parciales inválidos junto a un `NULL`).',
        },
        {
          text: '**Integridad de Dominio:** Tipos exactos, `NOT NULL` y `CHECK`.',
          sub: [
            {
              text: '**Aritmética financiera (`NUMERIC` vs. {{IEEE 754|g-ieee754}}):** `FLOAT`/`DOUBLE` acumulan residuos binarios (`0.1 + 0.2 ≠ 0.3`). Los montos financieros exigen {{punto fijo|g-punto-fijo}} decimal como `NUMERIC(20,2)`.',
            },
            {
              text: '**Temporales:** `TIMESTAMPTZ` almacena instantes absolutos en {{UTC|g-utc}}, evitando ambigüedad por cambios horarios frente a `TIMESTAMP`.',
            },
          ],
        },
        {
          text: '**Integridad entre Filas (`EXCLUDE`):** Para reglas entre rangos (impedir traslape de fechas en `periodo_contable`), PostgreSQL extiende `UNIQUE` al operador de {{solapamiento de rangos|g-solapamiento}} (`&&`) mediante `EXCLUDE USING gist` [→ Cap. 7: Índices GiST].',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Integridad Declarativa en `contabilidad_db`',
      assets: ['AST-17', 'AST-18'],
      body: [
        {
          t: 'p',
          text: '12 PK `BIGINT IDENTITY`, 17 FK `ON DELETE RESTRICT`, `NUMERIC(20,2)`, **15 `CHECK`** (incluyendo `CHECK (longitud = 3)` en `moneda` y partida exclusiva `debe > 0 XOR haber > 0` en `movimiento`) y **1 `EXCLUDE USING gist`** sobre `periodo_contable`.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-3-3', text: '3.3 `NULL` y Lógica de Tres Valores (3VL)' },
    { t: 'p', text: '`NULL` indica ausencia de valor; comparar con `NULL` produce **`UNKNOWN`**:' },
    {
      t: 'table',
      head: ['`A`', '`B`', '`A AND B`', '`A OR B`', '`NOT A`'],
      align: ['center', 'center', 'center', 'center', 'center'],
      rows: [
        ['`TRUE`', '`TRUE`', '`TRUE`', '`TRUE`', '`FALSE`'],
        ['`TRUE`', '`FALSE`', '`FALSE`', '`TRUE`', '`FALSE`'],
        ['`TRUE`', '`UNKNOWN`', '**`UNKNOWN`**', '**`TRUE`**', '`FALSE`'],
        ['`FALSE`', '`FALSE`', '`FALSE`', '`FALSE`', '`TRUE`'],
        ['`FALSE`', '`UNKNOWN`', '**`FALSE`**', '**`UNKNOWN`**', '`TRUE`'],
        ['`UNKNOWN`', '`UNKNOWN`', '**`UNKNOWN`**', '**`UNKNOWN`**', '**`UNKNOWN`**'],
      ],
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Asimetría `WHERE` vs. `CHECK`:** `WHERE` acepta solo `TRUE` (descarta `FALSE` y `UNKNOWN`); `CHECK` rechaza solo `FALSE` (**acepta `UNKNOWN`**). Por eso toda columna con `CHECK` que deba existir requiere además `NOT NULL`.',
        },
        {
          text: '**Ley del Tercero Excluido rota:** `col = 10 OR col <> 10` descarta las filas donde `col IS NULL`. Usar `IS DISTINCT FROM` / `IS NOT DISTINCT FROM` para comparaciones seguras contra nulos.',
        },
        {
          text: '**`UNIQUE` vs. `GROUP BY`:** `GROUP BY`, `DISTINCT` y operadores de conjunto agrupan todos los `NULL` juntos; `UNIQUE` los trata como distintos salvo que se declare `UNIQUE NULLS NOT DISTINCT` (PostgreSQL 15+).',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Manejo Explícito de `NULL`',
      assets: ['AST-19'],
      body: [
        {
          t: 'ul',
          items: [
            {
              text: 'Cuentas raíz ($\\sigma_{\\text{id\\_cuenta\\_padre IS NULL}}(\\text{PC})$): `SELECT * FROM plan_cuenta WHERE id_cuenta_padre IS NULL;` → **`20 filas` verificadas**.',
            },
            {
              text: 'Cuentas hoja filtrando nulos: `SELECT id_cuenta FROM plan_cuenta EXCEPT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta WHERE id_cuenta_padre IS NOT NULL;` → **`52 filas` verificadas**.',
            },
          ],
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · Lógica Trivaluada en la Práctica',
      assets: [],
      intro:
        'Tres pruebas cortas ejecutadas en **PostgreSQL 18.6** (script `scripts/labs/03_nulos_check_match.sql`, esquema aislado `lab_nulos`). Cada una muestra una consecuencia distinta de que `NULL` no sea un valor sino una ausencia.',
      body: [
        { t: 'h', lvl: 3, text: 'A · El `CHECK` solo rechaza `FALSE`, nunca `UNKNOWN`' },
        {
          t: 'code',
          lang: 'text',
          caption: 'CONSTRAINT ck_mayor_edad CHECK (edad >= 18) · salida real',
          code: `INSERT INTO empleado (id, edad) VALUES (1, 15);     -- 15 >= 18  -> FALSE
ERROR:  new row for relation "empleado" violates check constraint "ck_mayor_edad"
DETAIL:  Failing row contains (1, 15).

INSERT INTO empleado (id, edad) VALUES (2, NULL);  -- NULL >= 18 -> UNKNOWN
INSERT 0 1

 id | edad | evaluacion_del_check
----+------+----------------------
  2 |      |
(1 row)`,
        },
        {
          t: 'warn',
          text: 'La fila con `edad` ausente **entró**: un `CHECK` acepta todo lo que no evalúe explícitamente a `FALSE`. Para que la regla sea real hace falta además `NOT NULL`, o escribir `CHECK (edad IS NOT NULL AND edad >= 18)`.',
        },
        { t: 'h', lvl: 3, text: 'B · `MATCH SIMPLE` (por defecto) vs. `MATCH FULL`' },
        {
          t: 'code',
          lang: 'text',
          caption: 'FK compuesta (id_empresa, id_sede) · misma fila, dos semánticas',
          code: `-- MATCH SIMPLE: basta UN NULL para que la FK ni siquiera se verifique
INSERT INTO contrato_simple (id, id_empresa, id_sede) VALUES (10, 1, NULL);
 id | id_empresa | id_sede
----+------------+---------
 10 |          1 |
(1 row)

-- MATCH FULL: la misma fila es rechazada
INSERT INTO contrato_full (id, id_empresa, id_sede) VALUES (10, 1, NULL);
ERROR:  insert or update on table "contrato_full" violates foreign key constraint
        "contrato_full_id_empresa_id_sede_fkey"
DETAIL:  MATCH FULL does not allow mixing of null and nonnull key values.

-- MATCH FULL sí admite la ausencia TOTAL de la referencia
INSERT INTO contrato_full (id, id_empresa, id_sede) VALUES (11, NULL, NULL);
 id | id_empresa | id_sede
----+------------+---------
 11 |            |
(1 row)`,
        },
        {
          t: 'p',
          text: 'Con `MATCH SIMPLE`, la fila `(1, NULL)` afirma pertenecer a la empresa 1 y a ninguna sede, y el motor **no comprueba nada**: es un huérfano parcial legal. `MATCH FULL` exige la regla del todo o nada.',
        },
        { t: 'h', lvl: 3, text: 'C · `UNIQUE` y la distinguibilidad de los `NULL`' },
        {
          t: 'code',
          lang: 'text',
          caption: 'UNIQUE clásico vs. UNIQUE NULLS NOT DISTINCT (PostgreSQL 15+)',
          code: `INSERT INTO doc_default VALUES (1, NULL), (2, NULL);   -- UNIQUE clasico
 filas_con_nit_null
--------------------
                  2
(1 row)

INSERT INTO doc_estricto VALUES (1, NULL);             -- UNIQUE NULLS NOT DISTINCT
INSERT INTO doc_estricto VALUES (2, NULL);
ERROR:  duplicate key value violates unique constraint "doc_estricto_nit_key"
DETAIL:  Key (nit)=(null) already exists.`,
        },
        {
          t: 'p',
          text: 'Un `UNIQUE` clásico admite tantos `NULL` como se quiera, porque dos ausencias no son comparables entre sí. `NULLS NOT DISTINCT` invierte el criterio y trata todos los `NULL` como un mismo valor: útil cuando «sin documento» debe poder existir **una sola vez**.',
        },
      ],
    },
  ],

  glossary: [
    {
      id: 'g-uuid',
      term: 'UUID',
      definition:
        '*Universally Unique Identifier* de 128 bits (16 bytes) generable sin coordinar con la BD. Ocupa el doble que `BIGINT` (8 bytes) y su variante aleatoria (`UUIDv4`) fragmenta índices [→ Cap. 7: Claves y Páginas].',
    },
    {
      id: 'g-pii',
      term: 'PII',
      definition:
        '*Personally Identifiable Information*. Datos que identifican a una persona física (cédula, correo, teléfono). Usarlos como PK filtra información sensible en URLs y logs.',
    },
    {
      id: 'g-ieee754',
      term: 'Punto flotante IEEE 754',
      definition:
        'Estándar binario de procesadores para `FLOAT`/`DOUBLE`. Permite rangos enormes pero aproxima decimales en base 2, introduciendo errores de redondeo inaceptables en finanzas.',
    },
    {
      id: 'g-punto-fijo',
      term: 'Aritmética de punto fijo (`NUMERIC`)',
      definition:
        'Representación decimal exacta en base 10 con escala fija (ej. 2 decimales). Elimina errores de redondeo binario con ligero costo extra de CPU.',
    },
    {
      id: 'g-utc',
      term: 'UTC',
      definition:
        '*Coordinated Universal Time*. Referencia horaria mundial sin cambios por horario de verano; evita saltos o duplicación de instantes cronológicos.',
    },
    {
      id: 'g-solapamiento',
      term: 'Operador de solapamiento (`&&`)',
      definition:
        'Operador de tipos de rango en PostgreSQL (`daterange`, `tstzrange`) que devuelve `TRUE` si dos intervalos comparten al menos un instante.',
    },
  ],

  adr: {
    id: 'ADR-03',
    text: 'Prefiere claves primarias sustitutas compactas (`BIGINT IDENTITY`) combinadas obligatoriamente con `UNIQUE` sobre las claves naturales del negocio; usa `NUMERIC` para todo monto financiero, declara `NOT NULL` junto a cada `CHECK` para neutralizar `UNKNOWN` en 3VL, y emplea `EXCLUDE` cuando la unicidad involucre rangos temporales.',
  },
};
