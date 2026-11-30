-- =====================================================================
-- OPCIONAL (Cap. 3) · Lógica trivaluada en la práctica
--   A) CHECK acepta UNKNOWN
--   B) MATCH SIMPLE vs. MATCH FULL en claves foráneas compuestas
--   C) UNIQUE ... NULLS NOT DISTINCT (PostgreSQL 15+)
-- =====================================================================
\pset footer off

DROP SCHEMA IF EXISTS lab_nulos CASCADE;
CREATE SCHEMA lab_nulos;
SET search_path = lab_nulos, public;

-- ── A · El CHECK solo rechaza FALSE, nunca UNKNOWN ───────────────────
CREATE TABLE empleado (
    id     int PRIMARY KEY,
    edad   int,
    CONSTRAINT ck_mayor_edad CHECK (edad >= 18)
);

\echo '=== A1 · edad = 15 -> FALSE -> rechazado ==========================='
INSERT INTO empleado (id, edad) VALUES (1, 15);

\echo '=== A2 · edad = NULL -> UNKNOWN -> ACEPTADO ========================'
INSERT INTO empleado (id, edad) VALUES (2, NULL);

SELECT id, edad, (edad >= 18) AS evaluacion_del_check FROM empleado;

-- ── B · MATCH SIMPLE (por defecto) vs. MATCH FULL ────────────────────
CREATE TABLE sede (
    id_empresa int,
    id_sede    int,
    nombre     text NOT NULL,
    PRIMARY KEY (id_empresa, id_sede)
);
INSERT INTO sede VALUES (1, 1, 'Sede Bogota');

CREATE TABLE contrato_simple (
    id         int PRIMARY KEY,
    id_empresa int,
    id_sede    int,
    FOREIGN KEY (id_empresa, id_sede) REFERENCES sede (id_empresa, id_sede)
);

CREATE TABLE contrato_full (
    id         int PRIMARY KEY,
    id_empresa int,
    id_sede    int,
    FOREIGN KEY (id_empresa, id_sede) REFERENCES sede (id_empresa, id_sede) MATCH FULL
);

\echo '=== B1 · MATCH SIMPLE con (1, NULL) -> ACEPTADO (huerfano parcial) ='
INSERT INTO contrato_simple (id, id_empresa, id_sede) VALUES (10, 1, NULL);
SELECT * FROM contrato_simple;

\echo '=== B2 · MATCH FULL con la MISMA fila -> rechazado ================='
INSERT INTO contrato_full (id, id_empresa, id_sede) VALUES (10, 1, NULL);

\echo '=== B3 · MATCH FULL con ambas columnas NULL -> ACEPTADO ============'
INSERT INTO contrato_full (id, id_empresa, id_sede) VALUES (11, NULL, NULL);
SELECT * FROM contrato_full;

-- ── C · UNIQUE y la distinguibilidad de los NULL ─────────────────────
CREATE TABLE doc_default (
    id  int PRIMARY KEY,
    nit text UNIQUE
);

CREATE TABLE doc_estricto (
    id  int PRIMARY KEY,
    nit text UNIQUE NULLS NOT DISTINCT
);

\echo '=== C1 · UNIQUE clasico: dos NULL conviven ========================='
INSERT INTO doc_default VALUES (1, NULL), (2, NULL);
SELECT count(*) AS filas_con_nit_null FROM doc_default WHERE nit IS NULL;

\echo '=== C2 · UNIQUE NULLS NOT DISTINCT: el segundo NULL es duplicado ==='
INSERT INTO doc_estricto VALUES (1, NULL);
INSERT INTO doc_estricto VALUES (2, NULL);

RESET search_path;
