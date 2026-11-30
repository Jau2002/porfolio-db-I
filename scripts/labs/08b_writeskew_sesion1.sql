-- SESION 1 (write skew) · retira 3.000.000 de CAJA MENOR si el saldo alcanza
-- Invariante de negocio: saldo(110510) >= 0  (no declarable como CHECK:
-- depende de la suma de OTRAS filas de la misma tabla).
\set QUIET on
\pset footer off
\echo '[S1] BEGIN TRANSACTION ISOLATION LEVEL' :iso
BEGIN TRANSACTION ISOLATION LEVEL :iso;

\echo '[S1] lee el saldo disponible:'
SELECT sum(m.debe - m.haber) AS saldo_visto
FROM movimiento m JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta
WHERE c.codigo = '110510';

SELECT pg_sleep(3);

\echo '[S1] decide retirar 3.000.000 e inserta su asiento 9911:'
INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 9911, DATE '2026-03-10',
       'Retiro caja menor - sesion 1', 'CONTABILIZADO'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-03-01' AND ta.nombre = 'DIARIO';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 0.00, 3000000.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9911 AND a.fecha = DATE '2026-03-10' AND c.codigo = '110510';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 3000000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9911 AND a.fecha = DATE '2026-03-10' AND c.codigo = '5195';

COMMIT;
\echo '[S1] COMMIT'
