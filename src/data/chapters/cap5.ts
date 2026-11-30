import type { Chapter } from '../types';

export const cap5: Chapter = {
  n: 5,
  slug: 'cap-5',
  blockId: 2,
  title: 'SQL Declarativo Basado en Conjuntos',
  short: 'SQL Declarativo',

  questions: [
    {
      id: 'q5-1',
      anchor: '#sec-5-1',
      question: '¿Por qué no puedo usar en `WHERE` ni en `HAVING` un alias creado en el `SELECT`, pero sí en `ORDER BY`?',
      answer:
        'Porque el orden lógico de evaluación es `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `WINDOW` → `SELECT` (aquí nacen los alias) → `DISTINCT` → `ORDER BY` → `LIMIT`.',
    },
    {
      id: 'q5-2',
      anchor: '#sec-5-2',
      question:
        '¿Por qué `WHERE id_cuenta NOT IN (SELECT id_cuenta_padre FROM plan_cuenta)` devuelve 0 filas cuando hay un solo `NULL` en la subconsulta?',
      answer:
        'Porque `x NOT IN (1, 2, NULL)` se expande a `x <> 1 AND x <> 2 AND x <> NULL`. Como `x <> NULL` es `UNKNOWN`, toda la conjunción se vuelve `UNKNOWN`/`FALSE` y `WHERE` descarta todas las filas. `NOT EXISTS` y `EXCEPT` son inmunes.',
    },
    {
      id: 'q5-3',
      anchor: '#sec-5-3',
      question: '¿Qué resuelve `WITH RECURSIVE` que un `JOIN` fijo no puede?',
      answer:
        'Recorrer árboles o grafos de profundidad arbitraria y desconocida de antemano (como `plan_cuenta` con $N$ niveles) sin escribir un `LEFT JOIN` manual por cada nivel.',
    },
    {
      id: 'q5-4',
      anchor: '#sec-5-4',
      question: '¿Qué diferencia a una función de ventana (`OVER (...)`) de `GROUP BY`?',
      answer:
        '`GROUP BY` colapsa filas en un resumen perdiendo el detalle; una función de ventana calcula agregados, acumulados o rankings sobre un marco de filas relacionadas **sin colapsar la granularidad original**.',
    },
    {
      id: 'q5-5',
      anchor: '#sec-5-4',
      question:
        '¿Por qué `SUM(monto) OVER (ORDER BY fecha)` puede producir saltos inesperados cuando hay dos movimientos el mismo día?',
      answer:
        'Porque el marco por defecto con `ORDER BY` es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, que suma todos los empates de fecha simultáneamente. Para un acumulado fila por fila se especifica `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` con un criterio de desempate determinista (`ORDER BY fecha, id_movimiento`).',
    },
    {
      id: 'q5-6',
      anchor: '#sec-5-5',
      question: '¿Crear una `VIEW` acelera una consulta compleja?',
      answer:
        'No. Una vista estándar no persiste datos; solo guarda la consulta y la reejecuta en cada llamada. La que persiste resultados en disco a cambio de desactualización temporal es `MATERIALIZED VIEW`.',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-5-1', text: '5.1 Orden Lógico de Evaluación en SQL' },
    {
      t: 'ascii',
      caption: 'El orden de escritura no es el orden de evaluación',
      code: `1. FROM / JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. WINDOW (OVER)
→ 6. SELECT → 7. DISTINCT → 8. UNION/EXCEPT → 9. ORDER BY → 10. LIMIT/OFFSET`,
    },
    {
      t: 'p',
      text: 'Todo filtro sobre columnas base debe ir en `WHERE` (nunca en `HAVING`); para filtrar por resultados de funciones de ventana se envuelve la consulta en un CTE o subconsulta porque `WINDOW` se evalúa después de `WHERE` y `HAVING`.',
    },

    {
      t: 'evidence',
      title: '`GROUP BY` y `HAVING` Verificados',
      assets: ['AST-10', 'AST-19'],
      body: [
        {
          t: 'code',
          lang: 'sql',
          code: `SELECT
    m.id AS id_mecanico, m.nombre AS mecanico,
    v.placa, v.marca, COUNT(r.fecha_ultimo_ingreso) AS total_reparaciones
FROM mecanico m
INNER JOIN reparar r ON m.id = r.id_mecanico
INNER JOIN vehiculo v ON v.placa = r.placa_vehiculo
GROUP BY m.id, m.nombre, v.placa, v.marca
ORDER BY total_reparaciones DESC;`,
        },
        {
          t: 'table',
          head: ['`id_mecanico`', '`mecanico`', '`placa`', '`marca`', '`total_reparaciones`'],
          align: ['left', 'left', 'left', 'left', 'center'],
          rows: [
            ['MEC-01', 'Carlos Ramírez', 'ABC-123', 'Toyota', '3'],
            ['MEC-02', 'Laura Gómez', 'XYZ-789', 'Mazda', '2'],
            ['MEC-01', 'Carlos Ramírez', 'KLM-456', 'Renault', '1'],
          ],
        },
        {
          t: 'p',
          text: 'Complementado en `contabilidad_db` (`AST-19`) con `HAVING COUNT(id_movimiento) > 10` (`1 fila`) y auditoría `HAVING SUM(debe) <> SUM(haber)` (`0 filas`).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-5-2', text: '5.2 Subconsultas Correlacionadas y Trampas con `NULL`' },
    {
      t: 'p',
      text: 'Una subconsulta **correlacionada** referencia columnas de la consulta externa (como las divisiones del [→ Cap. 4: División Relacional]); los optimizadores buscan reescribirlas como {{Semi-Join o Anti-Join|g-semijoin}}.',
    },
    {
      t: 'warn',
      text: '**Trampa `NOT IN` con `NULL`:** `WHERE id_cuenta NOT IN (SELECT id_cuenta_padre FROM plan_cuenta)` devuelve **0 filas** porque los 20 nodos raíz tienen `id_cuenta_padre = NULL`. Soluciones seguras: **`NOT EXISTS`** o **`EXCEPT`** (`52 filas` verificadas en `AST-19`).',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Trampa `NULL` en agregaciones:** `COUNT(*)` cuenta todas las filas; `COUNT(col)` ignora nulos; `AVG(col)` divide solo por filas no nulas (`AVG(COALESCE(col, 0))` si nulo significa cero); `SUM(col)` sobre conjunto vacío devuelve `NULL` (usar `COALESCE(SUM(debe), 0)`).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-5-3', text: '5.3 CTEs y `WITH RECURSIVE`' },
    {
      t: 'p',
      text: 'Todo CTE recursivo consta de **4 partes:** miembro ancla (caso base), `UNION ALL` (o `UNION` para deduplicar grafos), miembro recursivo (hace `JOIN` con el propio CTE) y condición de terminación (más `CYCLE ...` en PostgreSQL 14+ contra datos corruptos):',
    },
    {
      t: 'code',
      lang: 'sql',
      caption: 'Patrón estructural sobre `plan_cuenta` (árbol PUC de profundidad variable)',
      code: `-- Patrón estructural sobre plan_cuenta (árbol PUC de profundidad variable)
WITH RECURSIVE arbol_cuentas AS (
    SELECT id_cuenta, id_cuenta_padre, codigo, nombre,
           1 AS profundidad, codigo::TEXT AS ruta_jerarquica
    FROM plan_cuenta
    WHERE id_empresa = 1 AND id_cuenta_padre IS NULL
    UNION ALL
    SELECT hijo.id_cuenta, hijo.id_cuenta_padre, hijo.codigo, hijo.nombre,
           padre.profundidad + 1, padre.ruta_jerarquica || ' > ' || hijo.codigo
    FROM plan_cuenta hijo
    INNER JOIN arbol_cuentas padre ON hijo.id_cuenta_padre = padre.id_cuenta
)
SELECT id_cuenta, codigo, nombre, profundidad, ruta_jerarquica
FROM arbol_cuentas ORDER BY ruta_jerarquica;`,
    },
    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · `WITH RECURSIVE` sobre `plan_cuenta`',
      assets: [],
      intro:
        'Ejecutado en **PostgreSQL 18.6** sobre `contabilidad_db` (script `scripts/labs/05_cte_recursivo.sql`). La jerarquía real del PUC tiene 4 niveles (clase → grupo → cuenta → subcuenta auxiliar) y el CTE la recorre sin conocer esa profundidad de antemano.',
      body: [
        {
          t: 'code',
          lang: 'sql',
          caption: 'Explosión jerárquica desde la clase 1 (ACTIVO)',
          code: `WITH RECURSIVE arbol_cuentas AS (
    SELECT c.id_cuenta, c.id_cuenta_padre, c.codigo, c.nombre, c.nivel,
           1 AS profundidad, c.codigo::text AS ruta
    FROM plan_cuenta c
    WHERE c.codigo = '1'
  UNION ALL
    SELECT h.id_cuenta, h.id_cuenta_padre, h.codigo, h.nombre, h.nivel,
           a.profundidad + 1, a.ruta || ' > ' || h.codigo
    FROM plan_cuenta h
    JOIN arbol_cuentas a ON h.id_cuenta_padre = a.id_cuenta
)
SELECT profundidad,
       repeat('  ', profundidad - 1) || codigo AS codigo_indentado,
       nombre, ruta
FROM arbol_cuentas
ORDER BY ruta;`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Salida real verificada',
          code: ` profundidad | codigo_indentado |           nombre           |          ruta
-------------+------------------+----------------------------+------------------------
           1 | 1                | ACTIVO                     | 1
           2 |   11             | DISPONIBLE                 | 1 > 11
           3 |     1105         | CAJA                       | 1 > 11 > 1105
           4 |       110505     | CAJA GENERAL               | 1 > 11 > 1105 > 110505
           4 |       110510     | CAJA MENOR                 | 1 > 11 > 1105 > 110510
           3 |     1110         | BANCOS                     | 1 > 11 > 1110
           4 |       111005     | BANCO BOGOTA CTA CORRIENTE | 1 > 11 > 1110 > 111005
           4 |       111010     | BANCO DAVIVIENDA AHORROS   | 1 > 11 > 1110 > 111010
           2 |   13             | DEUDORES                   | 1 > 13
           3 |     1305         | CLIENTES NACIONALES        | 1 > 13 > 1305
(10 rows)`,
        },
        {
          t: 'p',
          text: 'La segunda consulta del laboratorio invierte el sentido: en lugar de bajar por el árbol, **consolida hacia arriba** los movimientos de todos los descendientes de cada clase y grupo, de nuevo sin fijar la profundidad.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Saldos consolidados de enero 2026 que suben por el árbol',
          code: ` codigo |          nombre          | nivel | debe_consolidado | haber_consolidado
--------+--------------------------+-------+------------------+-------------------
 1      | ACTIVO                   |     1 |      10855000.00 |        3520000.00
 11     | DISPONIBLE               |     2 |       8255000.00 |        2570000.00
 13     | DEUDORES                 |     2 |       2600000.00 |         950000.00
 2      | PASIVO                   |     1 |        450000.00 |         450000.00
 22     | PROVEEDORES              |     2 |        450000.00 |         450000.00
 3      | PATRIMONIO               |     1 |             0.00 |        3105000.00
 31     | CAPITAL SOCIAL           |     2 |             0.00 |        3105000.00
 4      | INGRESOS                 |     1 |             0.00 |        6800000.00
 41     | INGRESOS OPERACIONALES   |     2 |             0.00 |        6800000.00
 5      | GASTOS                   |     1 |       2570000.00 |              0.00
 51     | GASTOS DE ADMINISTRACION |     2 |       2570000.00 |              0.00
(11 rows)`,
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-5-4', text: '5.4 Funciones de Ventana (*Window Functions*)' },
    {
      t: 'table',
      head: ['Familia', 'Funciones', 'Uso Típico'],
      rows: [
        [
          '**Ranking**',
          '`ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE(n)`',
          'Top-$N$ por grupo (`1,2,3` vs. `1,1,3` vs. `1,1,2`).',
        ],
        [
          '**Desplazamiento**',
          '`LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()`',
          'Comparar contra periodo anterior sin auto-`JOIN`.',
        ],
        [
          '**Agregación analítica**',
          '`SUM()`, `AVG()`, `COUNT()` con `OVER(...)`',
          'Saldos acumulados cronológicos, promedios móviles y porcentajes sobre el grupo.',
        ],
      ],
    },
    {
      t: 'warn',
      text: '**Trampa `ROWS` vs. `RANGE`:** Por defecto `ORDER BY` en una ventana usa `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` (agrupa empates de fecha en el mismo acumulado). Para un libro mayor auxiliar línea por línea se declara explícitamente `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` con desempate (`ORDER BY fecha, id_movimiento`).',
    },
    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · Libro Mayor Auxiliar con Saldo Acumulado',
      assets: [],
      intro:
        'Ejecutado en **PostgreSQL 18.6** sobre `contabilidad_db` (script `scripts/labs/06_window_functions.sql`). Libro auxiliar de la cuenta `111005` (BANCO BOGOTA CTA CORRIENTE) durante enero de 2026, con el marco `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` declarado explícitamente.',
      body: [
        {
          t: 'code',
          lang: 'sql',
          caption: 'Saldo acumulado línea por línea, sin subconsulta correlacionada',
          code: `SELECT a.fecha, a.numero AS asiento, a.descripcion, m.debe, m.haber,
       sum(m.debe - m.haber) OVER (
           ORDER BY a.fecha, a.numero
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       ) AS saldo_acumulado,
       row_number() OVER (ORDER BY a.fecha, a.numero) AS linea
FROM movimiento m
JOIN asiento a     ON a.id_asiento = m.id_asiento
JOIN plan_cuenta c ON c.id_cuenta  = m.id_cuenta
WHERE c.codigo = '111005'
  AND a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
ORDER BY a.fecha, a.numero;`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Salida real verificada',
          code: `   fecha    | asiento |             descripcion              |    debe    |   haber    | saldo_acumulado | linea
------------+---------+--------------------------------------+------------+------------+-----------------+-------
 2026-01-02 |       1 | Aporte inicial de capital en banco   | 3105000.00 |       0.00 |      3105000.00 |     1
 2026-01-05 |       2 | Venta de mercancia de contado        | 4200000.00 |       0.00 |      7305000.00 |     2
 2026-01-09 |       3 | Pago de nomina administrativa        |       0.00 | 1800000.00 |      5505000.00 |     3
 2026-01-18 |       5 | Recaudo de cartera cliente El Dorado |  950000.00 |       0.00 |      6455000.00 |     4
 2026-01-22 |       6 | Pago a proveedor Papeleria Nacional  |       0.00 |  450000.00 |      6005000.00 |     5
 2026-01-30 |       8 | Gastos diversos del mes              |       0.00 |  320000.00 |      5685000.00 |     6
(6 rows)`,
        },
        {
          t: 'p',
          text: 'El mismo script ejecuta dos ventanas más sobre los datos reales: **`RANK()` con participación porcentual** por centro de costo (agregado anidado `sum(sum(...)) OVER ()`) y **`LAG()`** para la variación contra el movimiento anterior.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'RANK + porcentaje del total y LAG · salida real',
          code: ` centro | total_debe | puesto | pct_del_total
--------+------------+--------+---------------
 VEN    | 7750000.00 |      1 |         55.86
 ADM    | 6125000.00 |      2 |         44.14
(2 rows)

   fecha    | asiento |    neto     | neto_anterior |  variacion
------------+---------+-------------+---------------+-------------
 2026-01-02 |       1 |  3105000.00 |               |
 2026-01-05 |       2 |  4200000.00 |    3105000.00 |  1095000.00
 2026-01-09 |       3 | -1800000.00 |    4200000.00 | -6000000.00
 2026-01-18 |       5 |   950000.00 |   -1800000.00 |  2750000.00
 2026-01-22 |       6 |  -450000.00 |     950000.00 | -1400000.00
 2026-01-30 |       8 |  -320000.00 |    -450000.00 |   130000.00
(6 rows)`,
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-5-5', text: '5.5 Vistas (`VIEW`) vs. Vistas Materializadas (`MATERIALIZED VIEW`)' },
    {
      t: 'table',
      head: ['Aspecto', '`CREATE VIEW`', '`CREATE MATERIALIZED VIEW`'],
      rows: [
        ['**Almacenamiento**', 'Ninguno (solo SQL en catálogo).', 'Persiste el resultado en disco como tabla.'],
        [
          '**Frescura**',
          'Siempre en tiempo real.',
          'Instantánea estática hasta el próximo `REFRESH` (`CONCURRENTLY` exige índice único).',
        ],
        [
          '**Rendimiento**',
          'No acelera; apilar vistas puede ocultar `JOIN`s costosos.',
          'Acelera agregaciones masivas y admite sus propios índices [→ Cap. 7].',
        ],
      ],
    },
  ],

  glossary: [
    {
      id: 'g-semijoin',
      term: '*Semi-Join* y *Anti-Join*',
      definition:
        'Algoritmos internos para `EXISTS` (*Semi-Join*: emite la fila izquierda apenas halla una coincidencia derecha) y `NOT EXISTS` (*Anti-Join*: emite la fila izquierda solo si no existe ninguna coincidencia derecha).',
    },
  ],

  adr: {
    id: 'ADR-05',
    text: 'Nunca uses `NOT IN` contra columnas anulables (usa `NOT EXISTS` o `EXCEPT`), emplea `WITH RECURSIVE` con protección contra ciclos para jerarquías de profundidad variable, especifica siempre `ROWS` y desempate determinista en acumulados de funciones de ventana, y reserva `MATERIALIZED VIEW` solo cuando el costo de recalcular en tiempo real supere la tolerancia de frescura del negocio.',
  },
};
