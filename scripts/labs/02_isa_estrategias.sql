-- =====================================================================
-- HUECO #2 (Cap. 2) · Reducción de la jerarquía ISA de COMPONENTE
-- (Taller Automotriz · AST-07) a tablas: Estrategia 1 vs. Estrategia 4
--
--   Estrategia 1 -> supertipo + una tabla por subtipo
--   Estrategia 4 -> tabla única con discriminante y atributos opcionales
--
-- Jerarquía: COMPONENTE {disjunta, total} -> ACEITE | FILTRO | BATERIA
-- Todo corre en el esquema lab_isa para no tocar el modelo contable.
-- =====================================================================
\pset footer off

DROP SCHEMA IF EXISTS lab_isa CASCADE;
CREATE SCHEMA lab_isa;
SET search_path = lab_isa, public;

-- ─────────────────────────────────────────────────────────────────────
-- ESTRATEGIA 1 · Supertipo + una tabla por subtipo
-- ─────────────────────────────────────────────────────────────────────
CREATE TABLE componente (
    id_componente bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo        varchar(20) NOT NULL UNIQUE,
    nombre        varchar(100) NOT NULL,
    tipo          varchar(10) NOT NULL
                  CHECK (tipo IN ('ACEITE', 'FILTRO', 'BATERIA')),
    -- clave candidata que arrastra el discriminante hacia los subtipos:
    UNIQUE (id_componente, tipo)
);

CREATE TABLE aceite (
    id_componente bigint PRIMARY KEY,
    tipo          varchar(10) NOT NULL DEFAULT 'ACEITE' CHECK (tipo = 'ACEITE'),
    densidad      numeric(6,3) NOT NULL,
    FOREIGN KEY (id_componente, tipo) REFERENCES componente (id_componente, tipo)
);

CREATE TABLE filtro (
    id_componente bigint PRIMARY KEY,
    tipo          varchar(10) NOT NULL DEFAULT 'FILTRO' CHECK (tipo = 'FILTRO'),
    tipo_filtro   varchar(30) NOT NULL,
    FOREIGN KEY (id_componente, tipo) REFERENCES componente (id_componente, tipo)
);

CREATE TABLE bateria (
    id_componente bigint PRIMARY KEY,
    tipo          varchar(10) NOT NULL DEFAULT 'BATERIA' CHECK (tipo = 'BATERIA'),
    amperaje      numeric(6,2) NOT NULL,
    voltaje       numeric(5,2) NOT NULL,
    FOREIGN KEY (id_componente, tipo) REFERENCES componente (id_componente, tipo)
);

INSERT INTO componente (codigo, nombre, tipo) VALUES
    ('CMP-001', 'Aceite sintetico 10W40', 'ACEITE'),
    ('CMP-002', 'Filtro de aire motor',   'FILTRO'),
    ('CMP-003', 'Bateria 12V 60Ah',       'BATERIA');

INSERT INTO aceite  (id_componente, densidad)         SELECT id_componente, 0.865 FROM componente WHERE codigo = 'CMP-001';
INSERT INTO filtro  (id_componente, tipo_filtro)      SELECT id_componente, 'AIRE' FROM componente WHERE codigo = 'CMP-002';
INSERT INTO bateria (id_componente, amperaje, voltaje) SELECT id_componente, 60.00, 12.00 FROM componente WHERE codigo = 'CMP-003';

\echo '=== E1 · Vista completa reconstruida con OUTER JOIN ================'
SELECT c.codigo, c.nombre, c.tipo, a.densidad, f.tipo_filtro, b.amperaje, b.voltaje
FROM componente c
LEFT JOIN aceite  a ON a.id_componente = c.id_componente
LEFT JOIN filtro  f ON f.id_componente = c.id_componente
LEFT JOIN bateria b ON b.id_componente = c.id_componente
ORDER BY c.codigo;

\echo '=== E1 · PRUEBA DE DISJUNCION: el ACEITE CMP-001 tambien como BATERIA'
INSERT INTO bateria (id_componente, amperaje, voltaje)
SELECT id_componente, 55.00, 12.00 FROM componente WHERE codigo = 'CMP-001';

\echo '=== E1 · PRUEBA DE OBLIGATORIEDAD: subtipo sin su atributo propio ='
INSERT INTO aceite (id_componente, densidad)
SELECT id_componente, NULL FROM componente WHERE codigo = 'CMP-002';

-- ─────────────────────────────────────────────────────────────────────
-- ESTRATEGIA 4 · Tabla única con discriminante
-- ─────────────────────────────────────────────────────────────────────
CREATE TABLE componente_unica (
    id_componente bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    codigo        varchar(20) NOT NULL UNIQUE,
    nombre        varchar(100) NOT NULL,
    tipo          varchar(10) NOT NULL CHECK (tipo IN ('ACEITE', 'FILTRO', 'BATERIA')),
    densidad      numeric(6,3),
    tipo_filtro   varchar(30),
    amperaje      numeric(6,2),
    voltaje       numeric(5,2),
    -- La disjuncion y la obligatoriedad YA NO las da la estructura:
    -- hay que escribirlas a mano como CHECK sobre columnas opcionales.
    CONSTRAINT ck_disjuncion_total CHECK (
        (tipo = 'ACEITE'  AND densidad IS NOT NULL
                          AND tipo_filtro IS NULL AND amperaje IS NULL AND voltaje IS NULL)
     OR (tipo = 'FILTRO'  AND tipo_filtro IS NOT NULL
                          AND densidad IS NULL AND amperaje IS NULL AND voltaje IS NULL)
     OR (tipo = 'BATERIA' AND amperaje IS NOT NULL AND voltaje IS NOT NULL
                          AND densidad IS NULL AND tipo_filtro IS NULL)
    )
);

INSERT INTO componente_unica (codigo, nombre, tipo, densidad) VALUES
    ('CMP-001', 'Aceite sintetico 10W40', 'ACEITE', 0.865);
INSERT INTO componente_unica (codigo, nombre, tipo, tipo_filtro) VALUES
    ('CMP-002', 'Filtro de aire motor', 'FILTRO', 'AIRE');
INSERT INTO componente_unica (codigo, nombre, tipo, amperaje, voltaje) VALUES
    ('CMP-003', 'Bateria 12V 60Ah', 'BATERIA', 60.00, 12.00);

\echo '=== E4 · Tabla unica: las columnas ajenas quedan NULL =============='
SELECT codigo, tipo, densidad, tipo_filtro, amperaje, voltaje FROM componente_unica ORDER BY codigo;

\echo '=== E4 · PRUEBA DE DISJUNCION: un ACEITE con amperaje de BATERIA ==='
INSERT INTO componente_unica (codigo, nombre, tipo, densidad, amperaje, voltaje)
VALUES ('CMP-004', 'Hibrido imposible', 'ACEITE', 0.870, 55.00, 12.00);

\echo '=== E4 · PRUEBA DE OBLIGATORIEDAD: BATERIA sin amperaje ============'
INSERT INTO componente_unica (codigo, nombre, tipo, voltaje)
VALUES ('CMP-005', 'Bateria incompleta', 'BATERIA', 12.00);

\echo '=== E4 · SIN el CHECK la misma fila imposible entraria ============='
ALTER TABLE componente_unica DROP CONSTRAINT ck_disjuncion_total;
INSERT INTO componente_unica (codigo, nombre, tipo, densidad, amperaje, voltaje)
VALUES ('CMP-004', 'Hibrido imposible', 'ACEITE', 0.870, 55.00, 12.00);

SELECT codigo, tipo, densidad, amperaje, voltaje FROM componente_unica WHERE codigo = 'CMP-004';

RESET search_path;
