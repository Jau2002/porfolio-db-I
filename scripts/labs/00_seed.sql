-- =====================================================================
-- 00_seed.sql · Datos de trabajo para los laboratorios del portafolio
-- Base: contabilidad_db (esquema real de AST-17 / AST-18)
--
--   Ejecutar:  psql -h localhost -U postgres -d contabilidad_db -f 00_seed.sql
--
-- Carga: catálogos, plan de cuentas jerárquico de 4 niveles, 6 periodos
-- de 2026 con asientos didácticos balanceados y 12 periodos de 2025 con
-- 60.000 asientos y 1.000.000 de movimientos sintéticos para el
-- laboratorio de índices (Hueco #7).
-- =====================================================================

BEGIN;

TRUNCATE movimiento, asiento, cierre_periodo, periodo_contable, plan_cuenta,
         rubro_estado, tipo_cuenta, centro_costo, tercero, empresa, moneda,
         tipo_asiento RESTART IDENTITY CASCADE;

-- ── Catálogos base ───────────────────────────────────────────────────
INSERT INTO moneda (codigo, nombre, simbolo)
VALUES ('COP', 'Peso colombiano', '$'), ('USD', 'Dolar estadounidense', 'US$');

INSERT INTO empresa (nit, razon_social, id_moneda)
SELECT '900123456-7', 'Distribuidora Andina S.A.S.', id_moneda FROM moneda WHERE codigo = 'COP';

INSERT INTO tipo_asiento (nombre) VALUES ('APERTURA'), ('DIARIO'), ('AJUSTE'), ('CIERRE');

INSERT INTO tipo_cuenta (clase, naturaleza) VALUES
  ('ACTIVO', 'DEBITO'), ('PASIVO', 'CREDITO'), ('PATRIMONIO', 'CREDITO'),
  ('INGRESO', 'CREDITO'), ('COSTO', 'DEBITO'), ('GASTO', 'DEBITO');

-- ── Rubros de estados financieros (jerarquía de 2 niveles) ───────────
INSERT INTO rubro_estado (codigo, nombre, estado_financiero, orden) VALUES
  ('BG', 'Balance General', 'BALANCE', 1),
  ('ER', 'Estado de Resultados', 'RESULTADOS', 2);

INSERT INTO rubro_estado (id_rubro_padre, codigo, nombre, estado_financiero, orden)
SELECT p.id_rubro, v.codigo, v.nombre, v.ef, v.orden
FROM (VALUES
        ('BG', 'BG-AC', 'Activo corriente',        'BALANCE',    1),
        ('BG', 'BG-PC', 'Pasivo corriente',        'BALANCE',    2),
        ('BG', 'BG-PT', 'Patrimonio',              'BALANCE',    3),
        ('ER', 'ER-IN', 'Ingresos operacionales',  'RESULTADOS', 4),
        ('ER', 'ER-GA', 'Gastos operacionales',    'RESULTADOS', 5),
        ('ER', 'ER-CO', 'Costo de ventas',         'RESULTADOS', 6)
     ) AS v(padre, codigo, nombre, ef, orden)
JOIN rubro_estado p ON p.codigo = v.padre;

-- ── Plan único de cuentas (PUC) · 4 niveles ──────────────────────────
-- Nivel 1 (clase)
INSERT INTO plan_cuenta (id_empresa, id_cuenta_padre, id_tipo_cuenta, id_rubro, codigo, nombre, nivel, acepta_movimiento)
SELECT e.id_empresa, NULL, tc.id_tipo_cuenta, r.id_rubro, v.codigo, v.nombre, 1, false
FROM (VALUES
        ('1', 'ACTIVO',     'ACTIVO',     'BG-AC'),
        ('2', 'PASIVO',     'PASIVO',     'BG-PC'),
        ('3', 'PATRIMONIO', 'PATRIMONIO', 'BG-PT'),
        ('4', 'INGRESOS',   'INGRESO',    'ER-IN'),
        ('5', 'GASTOS',     'GASTO',      'ER-GA'),
        ('6', 'COSTOS',     'COSTO',      'ER-CO')
     ) AS v(codigo, nombre, clase, rubro)
CROSS JOIN empresa e
JOIN tipo_cuenta tc ON tc.clase = v.clase
JOIN rubro_estado r ON r.codigo = v.rubro;

-- Nivel 2 (grupo)
INSERT INTO plan_cuenta (id_empresa, id_cuenta_padre, id_tipo_cuenta, id_rubro, codigo, nombre, nivel, acepta_movimiento)
SELECT p.id_empresa, p.id_cuenta, p.id_tipo_cuenta, p.id_rubro, v.codigo, v.nombre, 2, false
FROM (VALUES
        ('1', '11', 'DISPONIBLE'),
        ('1', '13', 'DEUDORES'),
        ('2', '22', 'PROVEEDORES'),
        ('3', '31', 'CAPITAL SOCIAL'),
        ('4', '41', 'INGRESOS OPERACIONALES'),
        ('5', '51', 'GASTOS DE ADMINISTRACION'),
        ('6', '61', 'COSTO DE VENTAS')
     ) AS v(padre, codigo, nombre)
JOIN plan_cuenta p ON p.codigo = v.padre;

-- Nivel 4 (cuenta)
INSERT INTO plan_cuenta (id_empresa, id_cuenta_padre, id_tipo_cuenta, id_rubro, codigo, nombre, nivel, acepta_movimiento)
SELECT p.id_empresa, p.id_cuenta, p.id_tipo_cuenta, p.id_rubro, v.codigo, v.nombre, 4, v.mov
FROM (VALUES
        ('11', '1105', 'CAJA',                     false),
        ('11', '1110', 'BANCOS',                   false),
        ('13', '1305', 'CLIENTES NACIONALES',      true),
        ('22', '2205', 'PROVEEDORES NACIONALES',   true),
        ('31', '3105', 'CAPITAL SUSCRITO',         true),
        ('41', '4135', 'COMERCIO AL POR MAYOR',    true),
        ('51', '5105', 'GASTOS DE PERSONAL',       true),
        ('51', '5195', 'GASTOS DIVERSOS',          true),
        ('61', '6135', 'COSTO MERCANCIA VENDIDA',  true)
     ) AS v(padre, codigo, nombre, mov)
JOIN plan_cuenta p ON p.codigo = v.padre;

-- Nivel 6 (subcuenta auxiliar)
INSERT INTO plan_cuenta (id_empresa, id_cuenta_padre, id_tipo_cuenta, id_rubro, codigo, nombre, nivel, acepta_movimiento)
SELECT p.id_empresa, p.id_cuenta, p.id_tipo_cuenta, p.id_rubro, v.codigo, v.nombre, 6, true
FROM (VALUES
        ('1105', '110505', 'CAJA GENERAL'),
        ('1105', '110510', 'CAJA MENOR'),
        ('1110', '111005', 'BANCO BOGOTA CTA CORRIENTE'),
        ('1110', '111010', 'BANCO DAVIVIENDA AHORROS')
     ) AS v(padre, codigo, nombre)
JOIN plan_cuenta p ON p.codigo = v.padre;

-- ── Terceros (4 nominales + 56 sintéticos) ───────────────────────────
INSERT INTO tercero (id_empresa, documento, nombre, tipo)
SELECT e.id_empresa, v.doc, v.nombre, v.tipo
FROM (VALUES
        ('C001', 'Comercial El Dorado S.A.S.', 'CLIENTE'),
        ('C002', 'Almacenes Guadalupe Ltda.',  'CLIENTE'),
        ('P001', 'Papeleria Nacional S.A.',    'PROVEEDOR'),
        ('O001', 'DIAN',                       'OTRO')
     ) AS v(doc, nombre, tipo)
CROSS JOIN empresa e;

INSERT INTO tercero (id_empresa, documento, nombre, tipo)
SELECT e.id_empresa,
       'T' || lpad(g::text, 4, '0'),
       'Tercero sintetico ' || g,
       (ARRAY['CLIENTE', 'PROVEEDOR', 'OTRO'])[1 + (g % 3)]
FROM generate_series(1, 56) AS g
CROSS JOIN empresa e;

-- ── Centros de costo (3 nominales + 9 sintéticos) ────────────────────
INSERT INTO centro_costo (id_empresa, codigo, nombre)
SELECT e.id_empresa, v.codigo, v.nombre
FROM (VALUES
        ('ADM', 'Administracion'),
        ('VEN', 'Ventas'),
        ('LOG', 'Logistica')
     ) AS v(codigo, nombre)
CROSS JOIN empresa e;

INSERT INTO centro_costo (id_empresa, codigo, nombre)
SELECT e.id_empresa, 'CC' || lpad(g::text, 2, '0'), 'Centro de costo ' || g
FROM generate_series(1, 9) AS g
CROSS JOIN empresa e;

-- ── Periodos contables (2025 masivo + 2026 didáctico) ────────────────
INSERT INTO periodo_contable (id_empresa, fecha_inicio, fecha_fin, estado)
SELECT e.id_empresa,
       (DATE '2025-01-01' + (g || ' month')::interval)::date,
       ((DATE '2025-01-01' + (g || ' month')::interval) + INTERVAL '1 month - 1 day')::date,
       'CERRADO'
FROM generate_series(0, 11) AS g
CROSS JOIN empresa e;

INSERT INTO periodo_contable (id_empresa, fecha_inicio, fecha_fin, estado)
SELECT e.id_empresa,
       (DATE '2026-01-01' + (g || ' month')::interval)::date,
       ((DATE '2026-01-01' + (g || ' month')::interval) + INTERVAL '1 month - 1 day')::date,
       'ABIERTO'
FROM generate_series(0, 5) AS g
CROSS JOIN empresa e;

-- ── Asientos didácticos de enero 2026 (libro auxiliar de bancos) ─────
-- Cada asiento queda cuadrado: un débito y un crédito del mismo valor.
INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo, ta.id_tipo_asiento, v.numero, v.fecha::date, v.descripcion, 'CONTABILIZADO'
FROM (VALUES
        (1, '2026-01-02', 'Aporte inicial de capital en banco'),
        (2, '2026-01-05', 'Venta de mercancia de contado'),
        (3, '2026-01-09', 'Pago de nomina administrativa'),
        (4, '2026-01-14', 'Compra de papeleria a credito'),
        (5, '2026-01-18', 'Recaudo de cartera cliente El Dorado'),
        (6, '2026-01-22', 'Pago a proveedor Papeleria Nacional'),
        (7, '2026-01-26', 'Venta de mercancia a credito'),
        (8, '2026-01-30', 'Gastos diversos del mes')
     ) AS v(numero, fecha, descripcion)
JOIN periodo_contable p ON p.fecha_inicio = DATE '2026-01-01'
JOIN tipo_asiento ta ON ta.nombre = 'DIARIO';

-- Movimientos de esos 8 asientos: pares (débito, crédito) por valor igual.
INSERT INTO movimiento (id_asiento, id_cuenta, id_tercero, id_centro_costo, debe, haber)
SELECT a.id_asiento, cd.id_cuenta, t.id_tercero, cc.id_centro_costo, v.valor, 0.00
FROM (VALUES
        (1, '111005', 3105000.00, NULL,   'ADM'),
        (2, '111005', 4200000.00, 'C001', 'VEN'),
        (3, '5105',   1800000.00, NULL,   'ADM'),
        (4, '5195',    450000.00, 'P001', 'ADM'),
        (5, '111005',  950000.00, 'C001', 'VEN'),
        (6, '2205',    450000.00, 'P001', 'ADM'),
        (7, '1305',   2600000.00, 'C002', 'VEN'),
        (8, '5195',    320000.00, NULL,   'ADM')
     ) AS v(numero, cuenta_debito, valor, doc_tercero, cc_codigo)
JOIN asiento a ON a.numero = v.numero
JOIN periodo_contable p ON p.id_periodo = a.id_periodo AND p.fecha_inicio = DATE '2026-01-01'
JOIN plan_cuenta cd ON cd.codigo = v.cuenta_debito
LEFT JOIN tercero t ON t.documento = v.doc_tercero
JOIN centro_costo cc ON cc.codigo = v.cc_codigo;

INSERT INTO movimiento (id_asiento, id_cuenta, id_tercero, id_centro_costo, debe, haber)
SELECT a.id_asiento, ch.id_cuenta, t.id_tercero, cc.id_centro_costo, 0.00, v.valor
FROM (VALUES
        (1, '3105',   3105000.00, NULL,   'ADM'),
        (2, '4135',   4200000.00, 'C001', 'VEN'),
        (3, '111005', 1800000.00, NULL,   'ADM'),
        (4, '2205',    450000.00, 'P001', 'ADM'),
        (5, '1305',    950000.00, 'C001', 'VEN'),
        (6, '111005',  450000.00, 'P001', 'ADM'),
        (7, '4135',   2600000.00, 'C002', 'VEN'),
        (8, '111005',  320000.00, NULL,   'ADM')
     ) AS v(numero, cuenta_credito, valor, doc_tercero, cc_codigo)
JOIN asiento a ON a.numero = v.numero
JOIN periodo_contable p ON p.id_periodo = a.id_periodo AND p.fecha_inicio = DATE '2026-01-01'
JOIN plan_cuenta ch ON ch.codigo = v.cuenta_credito
LEFT JOIN tercero t ON t.documento = v.doc_tercero
JOIN centro_costo cc ON cc.codigo = v.cc_codigo;

COMMIT;

-- =====================================================================
-- Carga masiva 2025: 60.000 asientos y 1.000.000 de movimientos
-- =====================================================================
BEGIN;

INSERT INTO asiento (id_periodo, id_tipo_asiento, numero, fecha, descripcion, estado)
SELECT p.id_periodo,
       ta.id_tipo_asiento,
       g.n,
       p.fecha_inicio + ((g.n % 28) || ' day')::interval,
       'Asiento sintetico ' || g.n,
       'CONTABILIZADO'
FROM periodo_contable p
CROSS JOIN generate_series(1, 5000) AS g(n)
JOIN tipo_asiento ta ON ta.nombre = 'DIARIO'
WHERE p.fecha_inicio < DATE '2026-01-01';

SELECT setseed(0.42);

-- Se generan 500.000 PARES (debito + credito del mismo valor): asi cada
-- asiento sintetico queda cuadrado y respeta la partida doble que el
-- trigger diferible del Cap. 9 verificara mas adelante.
WITH catalogos AS (
    SELECT -- 110505 y 110510 quedan reservadas para los laboratorios de
           -- concurrencia: su saldo debe ser controlado, no sintetico.
           (SELECT array_agg(id_cuenta ORDER BY id_cuenta)
              FROM plan_cuenta
             WHERE acepta_movimiento AND codigo NOT IN ('110505', '110510')) AS cuentas,
           (SELECT array_agg(id_tercero ORDER BY id_tercero)
              FROM tercero WHERE documento LIKE 'T%') AS terceros,
           (SELECT array_agg(id_centro_costo ORDER BY id_centro_costo)
              FROM centro_costo WHERE codigo LIKE 'CC%') AS centros,
           (SELECT min(id_asiento) FROM asiento WHERE descripcion LIKE 'Asiento sintetico%') AS lo,
           (SELECT count(*)::bigint FROM asiento WHERE descripcion LIKE 'Asiento sintetico%') AS n
),
pares AS (
    SELECT c.lo + (i % c.n)                                                   AS id_asiento,
           c.cuentas[1 + floor(random() * array_length(c.cuentas, 1))::int]   AS cuenta_debito,
           c.cuentas[1 + floor(random() * array_length(c.cuentas, 1))::int]   AS cuenta_credito,
           c.terceros[1 + floor(random() * array_length(c.terceros, 1))::int] AS id_tercero,
           c.centros[1 + floor(random() * array_length(c.centros, 1))::int]   AS id_centro_costo,
           round((random() * 900000 + 1000)::numeric, 2)                      AS monto
    FROM generate_series(1, 500000) AS i, catalogos c
)
INSERT INTO movimiento (id_asiento, id_cuenta, id_tercero, id_centro_costo, debe, haber)
SELECT p.id_asiento, v.cuenta, p.id_tercero, p.id_centro_costo, v.debe, v.haber
FROM pares p
CROSS JOIN LATERAL (VALUES (p.cuenta_debito,  p.monto, 0.00),
                           (p.cuenta_credito, 0.00,    p.monto)) AS v(cuenta, debe, haber);

COMMIT;

VACUUM ANALYZE;

SELECT 'movimiento' AS tabla, count(*) FROM movimiento
UNION ALL SELECT 'asiento', count(*) FROM asiento
UNION ALL SELECT 'plan_cuenta', count(*) FROM plan_cuenta
UNION ALL SELECT 'periodo_contable', count(*) FROM periodo_contable
UNION ALL SELECT 'tercero', count(*) FROM tercero
UNION ALL SELECT 'centro_costo', count(*) FROM centro_costo
ORDER BY 1;
