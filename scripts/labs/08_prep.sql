-- =====================================================================
-- HUECO #8 · Preparación de los datos usados por las dos sesiones psql
-- Crea dos asientos aislados (9903 y 9904) en marzo de 2026 para no
-- alterar los laboratorios 4, 5 y 6 (enero de 2026).
-- =====================================================================
\pset footer off

DELETE FROM asiento
WHERE numero IN (9903, 9904, 9911, 9912)
  AND fecha BETWEEN DATE '2026-03-01' AND DATE '2026-03-31';

BEGIN;
-- Asiento 9903 · fila observada por la lectura no repetible
INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 9903, DATE '2026-03-02',
       'Lab aislamiento - lectura no repetible', 'CONTABILIZADO'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-03-01' AND ta.nombre = 'DIARIO';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 100000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '111010';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 0.00, 100000.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9903 AND a.fecha = DATE '2026-03-02' AND c.codigo = '4135';

COMMIT;

BEGIN;
-- Asiento 9904 · saldo inicial de CAJA MENOR (110510) para el write skew
INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 9904, DATE '2026-03-03',
       'Lab aislamiento - saldo inicial caja menor', 'CONTABILIZADO'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-03-01' AND ta.nombre = 'DIARIO';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 5000000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9904 AND a.fecha = DATE '2026-03-03' AND c.codigo = '110510';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 0.00, 5000000.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 9904 AND a.fecha = DATE '2026-03-03' AND c.codigo = '4135';

COMMIT;

SELECT 'saldo inicial CAJA MENOR (110510)' AS concepto,
       sum(m.debe - m.haber) AS saldo
FROM movimiento m JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta
WHERE c.codigo = '110510';
