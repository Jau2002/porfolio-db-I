-- SESION 1 (lectora) · nivel de aislamiento recibido en :iso
\set QUIET on
\pset footer off
\echo '[S1] BEGIN TRANSACTION ISOLATION LEVEL' :iso
BEGIN TRANSACTION ISOLATION LEVEL :iso;

\echo '[S1] lectura #1 del movimiento del asiento 9903:'
SELECT m.debe AS debe_lectura_1
FROM movimiento m
JOIN asiento a ON a.id_asiento = m.id_asiento
JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta
WHERE a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '111010';

SELECT pg_sleep(4);

\echo '[S1] lectura #2 de la MISMA fila, ya con la sesion 2 confirmada:'
SELECT m.debe AS debe_lectura_2
FROM movimiento m
JOIN asiento a ON a.id_asiento = m.id_asiento
JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta
WHERE a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '111010';

COMMIT;
\echo '[S1] COMMIT'
