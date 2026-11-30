-- =====================================================================
-- HUECO #7 (Cap. 7) · Benchmark EXPLAIN (ANALYZE, BUFFERS) · 1M filas
--
-- Misma consulta, tres estructuras de acceso:
--   (A) sin índice               -> Seq Scan
--   (B) B-Tree compuesto         -> Index Scan + accesos al heap
--   (C) índice cubriente INCLUDE -> Index Only Scan
--
-- id_centro_costo = 8 (CC05) · id_tercero = 11 (T0007) ~ 0,2% de la tabla
-- =====================================================================
\timing off
\pset footer off

DROP INDEX IF EXISTS ix_bm_btree;
DROP INDEX IF EXISTS ix_bm_cubriente;
VACUUM ANALYZE movimiento;

SELECT count(*) AS filas_en_movimiento,
       pg_size_pretty(pg_relation_size('movimiento')) AS tamano_heap
FROM movimiento;

\echo '=== (A) SIN INDICE · Seq Scan ======================================'
EXPLAIN (ANALYZE, BUFFERS)
SELECT count(*), sum(debe)
FROM movimiento
WHERE id_centro_costo = 8 AND id_tercero = 11;

\echo '=== (B) B-TREE COMPUESTO · Index Scan =============================='
CREATE INDEX ix_bm_btree ON movimiento (id_centro_costo, id_tercero);
VACUUM ANALYZE movimiento;

SELECT pg_size_pretty(pg_relation_size('ix_bm_btree')) AS tamano_indice_btree;

EXPLAIN (ANALYZE, BUFFERS)
SELECT count(*), sum(debe)
FROM movimiento
WHERE id_centro_costo = 8 AND id_tercero = 11;

\echo '=== (C) INDICE CUBRIENTE INCLUDE · Index Only Scan ================='
DROP INDEX ix_bm_btree;
CREATE INDEX ix_bm_cubriente ON movimiento (id_centro_costo, id_tercero) INCLUDE (debe);
VACUUM ANALYZE movimiento;

SELECT pg_size_pretty(pg_relation_size('ix_bm_cubriente')) AS tamano_indice_cubriente;

EXPLAIN (ANALYZE, BUFFERS)
SELECT count(*), sum(debe)
FROM movimiento
WHERE id_centro_costo = 8 AND id_tercero = 11;

DROP INDEX ix_bm_cubriente;
