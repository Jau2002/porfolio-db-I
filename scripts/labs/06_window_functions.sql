-- =====================================================================
-- HUECO #6 (Cap. 5) · Window Functions · Libro mayor auxiliar
-- =====================================================================
\pset footer off

-- ── 6.A · Saldo acumulado (marco ROWS UNBOUNDED PRECEDING) ───────────
-- Libro auxiliar de la cuenta 111005 (BANCO BOGOTA CTA CORRIENTE)
-- durante enero de 2026. El saldo de cada fila arrastra todas las
-- anteriores del mismo marco, sin subconsulta correlacionada.
SELECT a.fecha,
       a.numero                                  AS asiento,
       a.descripcion,
       m.debe,
       m.haber,
       sum(m.debe - m.haber) OVER (
           ORDER BY a.fecha, a.numero
           ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
       )                                          AS saldo_acumulado,
       row_number() OVER (ORDER BY a.fecha, a.numero) AS linea
FROM movimiento m
JOIN asiento a      ON a.id_asiento = m.id_asiento
JOIN plan_cuenta c  ON c.id_cuenta  = m.id_cuenta
WHERE c.codigo = '111005'
  AND a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
ORDER BY a.fecha, a.numero;

-- ── 6.B · Ranking y participación por centro de costo ────────────────
-- RANK + marco de partición completa para el porcentaje del total.
SELECT cc.codigo                      AS centro,
       sum(m.debe)                    AS total_debe,
       rank() OVER (ORDER BY sum(m.debe) DESC) AS puesto,
       round(100 * sum(m.debe) / sum(sum(m.debe)) OVER (), 2) AS pct_del_total
FROM movimiento m
JOIN asiento a       ON a.id_asiento = m.id_asiento
JOIN centro_costo cc ON cc.id_centro_costo = m.id_centro_costo
WHERE a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
GROUP BY cc.codigo
ORDER BY puesto;

-- ── 6.C · LAG: variación contra el movimiento anterior ───────────────
SELECT a.fecha,
       a.numero AS asiento,
       m.debe - m.haber                                   AS neto,
       lag(m.debe - m.haber) OVER (ORDER BY a.fecha, a.numero) AS neto_anterior,
       (m.debe - m.haber)
         - lag(m.debe - m.haber) OVER (ORDER BY a.fecha, a.numero) AS variacion
FROM movimiento m
JOIN asiento a     ON a.id_asiento = m.id_asiento
JOIN plan_cuenta c ON c.id_cuenta  = m.id_cuenta
WHERE c.codigo = '111005'
  AND a.fecha BETWEEN DATE '2026-01-01' AND DATE '2026-01-31'
ORDER BY a.fecha, a.numero;
