-- =====================================================================
-- HUECO #4 (Cap. 4) · LEFT OUTER JOIN y Cálculo Relacional de Tuplas
-- =====================================================================
\pset footer off

-- ── 4.A · LEFT OUTER JOIN (⟕) ────────────────────────────────────────
-- Todos los terceros de la empresa con su movimiento acumulado.
-- El OUTER JOIN preserva a quienes NO tienen ningún movimiento: el
-- INNER JOIN los borraría silenciosamente del informe.
SELECT t.documento,
       t.nombre,
       t.tipo,
       count(m.id_movimiento) AS num_movimientos,
       coalesce(sum(m.debe), 0)  AS total_debe,
       coalesce(sum(m.haber), 0) AS total_haber
FROM tercero t
LEFT JOIN movimiento m ON m.id_tercero = t.id_tercero
WHERE t.documento IN ('C001', 'C002', 'P001', 'O001')
GROUP BY t.documento, t.nombre, t.tipo
ORDER BY t.documento;

-- Contraste: el mismo informe con INNER JOIN pierde la fila de 'O001'.
SELECT t.documento, count(m.id_movimiento) AS num_movimientos
FROM tercero t
JOIN movimiento m ON m.id_tercero = t.id_tercero
WHERE t.documento IN ('C001', 'C002', 'P001', 'O001')
GROUP BY t.documento
ORDER BY t.documento;

-- ── 4.B · TRC #1 ─────────────────────────────────────────────────────
-- { t | TERCERO(t) ∧ ¬(∃m)(MOVIMIENTO(m) ∧ m.id_tercero = t.id_tercero) }
-- (se listan solo los terceros nominales; los sintéticos de la carga
--  masiva comparten la misma condición)
SELECT t.documento, t.nombre, t.tipo
FROM tercero t
WHERE NOT EXISTS (SELECT 1 FROM movimiento m WHERE m.id_tercero = t.id_tercero)
  AND t.documento NOT LIKE 'T%'
ORDER BY t.documento;

-- ── 4.C · TRC #2 ─────────────────────────────────────────────────────
-- { c.codigo, c.nombre | PLAN_CUENTA(c) ∧ c.acepta_movimiento = TRUE ∧
--      (∃m)(MOVIMIENTO(m) ∧ m.id_cuenta = c.id_cuenta ∧ m.debe > 3000000) }
SELECT c.codigo, c.nombre
FROM plan_cuenta c
WHERE c.acepta_movimiento
  AND EXISTS (SELECT 1 FROM movimiento m
               WHERE m.id_cuenta = c.id_cuenta AND m.debe > 3000000)
ORDER BY c.codigo;

-- ── 4.D · TRC #3 (cuantificador universal) ───────────────────────────
-- { a.numero, a.descripcion | ASIENTO(a) ∧ a.fecha ∈ enero-2026 ∧
--      (∀m)(MOVIMIENTO(m) ∧ m.id_asiento = a.id_asiento → m.debe = 0 ∨ m.debe <= 1000000) }
SELECT a.numero, a.descripcion
FROM asiento a
WHERE a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
  AND NOT EXISTS (SELECT 1 FROM movimiento m
                   WHERE m.id_asiento = a.id_asiento AND m.debe > 1000000)
ORDER BY a.numero;
