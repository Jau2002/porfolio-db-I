-- SESION 2 (write skew) · hace exactamente lo mismo, en paralelo
\set QUIET on
\pset footer off
SELECT pg_sleep(1);

\echo '[S2] BEGIN TRANSACTION ISOLATION LEVEL' :iso
BEGIN TRANSACTION ISOLATION LEVEL :iso;

\echo '[S2] lee el saldo disponible (todavia sin ver a la sesion 1):'
SELECT sum(m.debe - m.haber) AS saldo_visto
FROM movimiento m JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta
WHERE c.codigo = '110510';

SELECT pg_sleep(4);

\echo '[S2] decide retirar 3.000.000 e inserta su asiento 9912:'
INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 9912, DATE '2026-03-10',
       'Retiro caja menor - sesion 2', 'CONTABILIZADO'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-03-01' AND ta.nombre = 'DIARIO';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 0.00, 3000000.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9912 AND a.fecha = DATE '2026-03-10' AND c.codigo = '110510';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 3000000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9912 AND a.fecha = DATE '2026-03-10' AND c.codigo = '5195';

COMMIT;
\echo '[S2] COMMIT'
