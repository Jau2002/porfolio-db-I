-- SESION 2 (escritora) · modifica la fila mientras la sesion 1 sigue abierta
\set QUIET on
\pset footer off
SELECT pg_sleep(2);

\echo '[S2] BEGIN; UPDATE de las dos partidas del asiento 9903 (sigue cuadrado)'
BEGIN;

UPDATE movimiento m
SET debe = 250000.00
FROM asiento a, plan_cuenta c
WHERE m.id_asiento = a.id_asiento AND c.id_cuenta = m.id_cuenta
  AND a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '111010';

UPDATE movimiento m
SET haber = 250000.00
FROM asiento a, plan_cuenta c
WHERE m.id_asiento = a.id_asiento AND c.id_cuenta = m.id_cuenta
  AND a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '4135';

COMMIT;
\echo '[S2] COMMIT confirmado (debe = 250000.00)'
