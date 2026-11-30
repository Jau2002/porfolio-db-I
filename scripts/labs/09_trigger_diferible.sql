-- =====================================================================
-- HUECO #9 (Cap. 9) · CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED
--
-- La partida doble no puede validarse fila a fila: durante la carga de
-- un asiento el débito existe antes que el crédito. La verificación se
-- difiere hasta el COMMIT, cuando el asiento ya está completo.
-- =====================================================================
\pset footer off

CREATE OR REPLACE FUNCTION fn_verificar_partida_doble() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
    v_id_asiento bigint := coalesce(NEW.id_asiento, OLD.id_asiento);
    v_debe   numeric(20,2);
    v_haber  numeric(20,2);
BEGIN
    SELECT coalesce(sum(debe), 0), coalesce(sum(haber), 0)
      INTO v_debe, v_haber
      FROM movimiento
     WHERE id_asiento = v_id_asiento;

    IF v_debe <> v_haber THEN
        RAISE EXCEPTION
            'Asiento % descuadrado al COMMIT: debe=% haber=% (diferencia %)',
            v_id_asiento, v_debe, v_haber, v_debe - v_haber
            USING ERRCODE = 'check_violation';
    END IF;

    RETURN NULL;
END;
$$;

DROP TRIGGER IF EXISTS trg_partida_doble ON movimiento;

CREATE CONSTRAINT TRIGGER trg_partida_doble
    AFTER INSERT OR UPDATE OR DELETE ON movimiento
    DEFERRABLE INITIALLY DEFERRED
    FOR EACH ROW
    EXECUTE FUNCTION fn_verificar_partida_doble();

\echo '=== (A) TRANSACCION DESCUADRADA · debe fallar en el COMMIT ========='
BEGIN;

INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 901, DATE '2026-02-10',
       'Asiento descuadrado de prueba', 'BORRADOR'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-02-01' AND ta.nombre = 'DIARIO';

-- Solo el débito: el crédito "se olvida".
INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 500000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 901 AND a.fecha = DATE '2026-02-10' AND c.codigo = '111005';

\echo '-- las filas ya estan insertadas y el trigger aun no se dispara:'
SELECT count(*) AS movimientos_del_asiento_901
FROM movimiento m JOIN asiento a ON a.id_asiento = m.id_asiento
WHERE a.numero = 901 AND a.fecha = DATE '2026-02-10';

COMMIT;

\echo '-- la transaccion quedo revertida por completo:'
SELECT count(*) AS asientos_901_persistidos
FROM asiento WHERE numero = 901 AND fecha = DATE '2026-02-10';

\echo '=== (B) TRANSACCION CUADRADA · debe confirmar ======================'
BEGIN;

INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, 902, DATE '2026-02-11',
       'Asiento cuadrado de prueba', 'CONTABILIZADO'
FROM periodo_contable p, tipo_asiento ta
WHERE p.fecha_inicio = DATE '2026-02-01' AND ta.nombre = 'DIARIO';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 500000.00, 0.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 902 AND a.fecha = DATE '2026-02-11' AND c.codigo = '111005';

INSERT INTO movimiento (id_asiento, id_cuenta, debe, haber)
SELECT a.id_asiento, c.id_cuenta, 0.00, 500000.00
FROM asiento a, plan_cuenta c
WHERE a.numero = 902 AND a.fecha = DATE '2026-02-11' AND c.codigo = '4135';

COMMIT;

SELECT a.numero,
       a.descripcion,
       sum(m.debe)  AS total_debe,
       sum(m.haber) AS total_haber
FROM asiento a JOIN movimiento m ON m.id_asiento = a.id_asiento
WHERE a.numero = 902 AND a.fecha = DATE '2026-02-11'
GROUP BY a.numero, a.descripcion;
