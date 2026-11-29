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
      t: 'pending',
      state: 'PENDIENTE_DE_EVIDENCIA',
      label: 'HUECO #5 · CTE recursivo ejecutado',
      text: 'Pendiente ejecutar sobre `contabilidad_db` y adjuntar salida real verificada.',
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
      t: 'pending',
      state: 'PENDIENTE_DE_EVIDENCIA',
      label: 'HUECO #6 · Window functions ejecutadas',
      text: 'Pendiente ejecutar sobre `contabilidad_db` un libro mayor auxiliar con saldo acumulado y adjuntar tabla de salida real.',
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
