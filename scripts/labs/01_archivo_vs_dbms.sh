#!/usr/bin/env bash
# =====================================================================
# OPCIONAL (Cap. 0) · Archivo plano vs. DBMS, medido
#
#   (1) Actualización concurrente: lectura-modificación-escritura sobre
#       un CSV frente al mismo movimiento dentro de PostgreSQL.
#   (2) Búsqueda selectiva sobre 1.000.000 de filas: recorrido del
#       archivo exportado frente a índice del motor.
#
#   PGPASSWORD=... ./01_archivo_vs_dbms.sh
# =====================================================================
set -u
cd "$(dirname "$0")"

PSQL=${PSQL:-psql}
CONN=(-h "${PGHOST:-localhost}" -p "${PGPORT:-5432}" -U "${PGUSER:-postgres}" -d "${PGDATABASE:-contabilidad_db}")
WORK=${WORK:-$(mktemp -d)}
CSV="$WORK/saldos.csv"
WINWORK=$(cygpath -w "$WORK" 2>/dev/null || echo "$WORK")

pausa () { local f="$WORK/fifo.$$"; rm -f "$f"; [ -p "$f" ] || mkfifo "$f"; exec 9<>"$f"; read -t "$1" -u 9 _ || true; exec 9>&-; }

echo "##### (1) ACTUALIZACION CONCURRENTE ############################"
printf 'cuenta,saldo\n110505,1000000\n' > "$CSV"
echo "-- estado inicial del archivo:"; cat "$CSV"

# Dos procesos hacen lo mismo: leer el saldo, restar 100.000 y reescribir.
retiro_csv () {
  local monto=$1 espera=$2
  local saldo
  saldo=$(awk -F, '$1=="110505"{print $2}' "$CSV")   # 1. LEER
  pausa "$espera"                                    #    (ventana de carrera)
  printf 'cuenta,saldo\n110505,%s\n' "$((saldo - monto))" > "$CSV"  # 2. ESCRIBIR
}

retiro_csv 100000 2 &
p1=$!
retiro_csv 100000 2 &
p2=$!
wait $p1 $p2

echo "-- estado final del archivo tras DOS retiros de 100.000:"
cat "$CSV"
echo "   (esperado por el negocio: 800000)"

echo
echo "-- el mismo par de retiros, ahora dentro de PostgreSQL:"
"$PSQL" "${CONN[@]}" -q --pset=footer=off <<'SQL'
DROP SCHEMA IF EXISTS lab_archivo CASCADE;
CREATE SCHEMA lab_archivo;
CREATE TABLE lab_archivo.cuenta_saldo (cuenta text PRIMARY KEY, saldo numeric(20,2) NOT NULL);
INSERT INTO lab_archivo.cuenta_saldo VALUES ('110505', 1000000.00);
SQL

retiro_db () {
  "$PSQL" "${CONN[@]}" -q --pset=footer=off <<SQL
BEGIN;
SELECT pg_sleep($2);
UPDATE lab_archivo.cuenta_saldo SET saldo = saldo - $1 WHERE cuenta = '110505';
COMMIT;
SQL
}

retiro_db 100000 1 > /dev/null 2>&1 &
q1=$!
retiro_db 100000 1 > /dev/null 2>&1 &
q2=$!
wait $q1 $q2

"$PSQL" "${CONN[@]}" -q --pset=footer=off \
  -c "SELECT cuenta, saldo FROM lab_archivo.cuenta_saldo;"

echo
echo "##### (2) BUSQUEDA SELECTIVA SOBRE 1.000.000 DE FILAS ##########"
"$PSQL" "${CONN[@]}" -q -c \
  "\copy (SELECT id_movimiento, id_asiento, id_cuenta, id_tercero, id_centro_costo, debe, haber FROM movimiento) TO '$WINWORK\movimiento.csv' WITH (FORMAT csv)"
ls -lh "$WORK/movimiento.csv" | awk '{print "-- archivo exportado: " $5}'

echo "-- recorrido completo del archivo (awk):"
t0=$(date +%s%N)
awk -F, '$5==8 && $4==11 {n++; s+=$6} END {printf "   filas=%d  suma_debe=%.2f\n", n, s}' "$WORK/movimiento.csv"
t1=$(date +%s%N)
echo "   tiempo archivo: $(( (t1 - t0) / 1000000 )) ms"

echo "-- misma pregunta al motor con indice cubriente:"
"$PSQL" "${CONN[@]}" -q --pset=footer=off <<'SQL'
CREATE INDEX IF NOT EXISTS ix_bm_cubriente
    ON movimiento (id_centro_costo, id_tercero) INCLUDE (debe);
\timing on
SELECT count(*) AS filas, sum(debe) AS suma_debe
FROM movimiento
WHERE id_centro_costo = 8 AND id_tercero = 11;
\timing off
DROP INDEX ix_bm_cubriente;
SQL

echo
echo "(directorio de trabajo: $WORK)"
