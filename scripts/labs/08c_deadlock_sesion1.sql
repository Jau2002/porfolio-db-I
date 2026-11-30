-- SESION 1 (deadlock) · bloquea 110505 y luego 110510
\set QUIET on
\pset footer off
\echo '[S1] BEGIN'
BEGIN;

\echo '[S1] UPDATE plan_cuenta 110505 (toma el bloqueo de fila)'
UPDATE plan_cuenta SET nombre = nombre WHERE codigo = '110505';

SELECT pg_sleep(2);

\echo '[S1] UPDATE plan_cuenta 110510 (la sesion 2 ya la tiene bloqueada)'
UPDATE plan_cuenta SET nombre = nombre WHERE codigo = '110510';

COMMIT;
\echo '[S1] COMMIT'
