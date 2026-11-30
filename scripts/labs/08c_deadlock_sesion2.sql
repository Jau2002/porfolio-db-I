-- SESION 2 (deadlock) · bloquea 110510 y luego 110505 (orden cruzado)
\set QUIET on
\pset footer off
\echo '[S2] BEGIN'
BEGIN;

\echo '[S2] UPDATE plan_cuenta 110510 (toma el bloqueo de fila)'
UPDATE plan_cuenta SET nombre = nombre WHERE codigo = '110510';

SELECT pg_sleep(2);

\echo '[S2] UPDATE plan_cuenta 110505 (la sesion 1 ya la tiene bloqueada)'
UPDATE plan_cuenta SET nombre = nombre WHERE codigo = '110505';

COMMIT;
\echo '[S2] COMMIT'
