-- =====================================================================
-- HUECO #5 (Cap. 5) · WITH RECURSIVE sobre el plan de cuentas
-- =====================================================================
\pset footer off

-- ── 5.A · Explosión jerárquica completa desde la clase 1 (ACTIVO) ────
WITH RECURSIVE arbol_cuentas AS (
    -- Término ancla: la raíz de la jerarquía
    SELECT c.id_cuenta,
           c.id_cuenta_padre,
           c.codigo,
           c.nombre,
           c.nivel,
           1                               AS profundidad,
           c.codigo::text                  AS ruta
    FROM plan_cuenta c
    WHERE c.codigo = '1'

    UNION ALL

    -- Término recursivo: los hijos de lo ya alcanzado
    SELECT h.id_cuenta,
           h.id_cuenta_padre,
           h.codigo,
           h.nombre,
           h.nivel,
           a.profundidad + 1,
           a.ruta || ' > ' || h.codigo
    FROM plan_cuenta h
    JOIN arbol_cuentas a ON h.id_cuenta_padre = a.id_cuenta
)
SELECT profundidad,
       repeat('  ', profundidad - 1) || codigo AS codigo_indentado,
       nombre,
       ruta
FROM arbol_cuentas
ORDER BY ruta;

-- ── 5.B · Saldo consolidado que sube por el árbol ────────────────────
-- Cada cuenta de nivel superior acumula los movimientos de TODAS sus
-- descendientes, sin conocer de antemano la profundidad del PUC.
WITH RECURSIVE descendientes AS (
    SELECT c.id_cuenta AS raiz, c.id_cuenta AS id_cuenta
    FROM plan_cuenta c
    WHERE c.nivel <= 2

    UNION ALL

    SELECT d.raiz, h.id_cuenta
    FROM plan_cuenta h
    JOIN descendientes d ON h.id_cuenta_padre = d.id_cuenta
)
SELECT r.codigo,
       r.nombre,
       r.nivel,
       coalesce(sum(m.debe), 0)  AS debe_consolidado,
       coalesce(sum(m.haber), 0) AS haber_consolidado
FROM descendientes d
JOIN plan_cuenta r ON r.id_cuenta = d.raiz
LEFT JOIN movimiento m ON m.id_cuenta = d.id_cuenta
JOIN asiento a ON a.id_asiento = m.id_asiento
   AND a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
GROUP BY r.codigo, r.nombre, r.nivel
ORDER BY r.codigo;
