#!/usr/bin/env bash
# =====================================================================
# HUECO #8 (Cap. 8) · Orquestador de las dos sesiones psql simultáneas
#
#   PGPASSWORD=... ./08_run.sh
#
# Lanza los dos clientes en paralelo y guarda la transcripción de cada
# uno en labs-out/. Los tiempos los marca pg_sleep dentro de cada script.
# =====================================================================
set -u
cd "$(dirname "$0")"

PSQL=${PSQL:-psql}
CONN=(-h "${PGHOST:-localhost}" -p "${PGPORT:-5432}" -U "${PGUSER:-postgres}" -d "${PGDATABASE:-contabilidad_db}")
OUT=labs-out
mkdir -p "$OUT"

run_pair () {          # $1 = etiqueta   $2 = script S1   $3 = script S2   $4 = nivel
  "$PSQL" "${CONN[@]}" -q -v VERBOSITY=verbose -v iso="$4" -f "$2" > "$OUT/$1_s1.log" 2>&1 &
  local p1=$!
  "$PSQL" "${CONN[@]}" -q -v VERBOSITY=verbose -v iso="$4" -f "$3" > "$OUT/$1_s2.log" 2>&1 &
  local p2=$!
  wait $p1 $p2
  echo "----- $1 · SESION 1 -------------------------------------------"
  cat "$OUT/$1_s1.log"
  echo "----- $1 · SESION 2 -------------------------------------------"
  cat "$OUT/$1_s2.log"
  echo
}

prep () { "$PSQL" "${CONN[@]}" -q -f 08_prep.sql > "$OUT/prep.log" 2>&1; }

echo "##### (a1) LECTURA NO REPETIBLE bajo READ COMMITTED #############"
prep
run_pair a1_read_committed 08a_lectura_sesion1.sql 08a_lectura_sesion2.sql "READ COMMITTED"

echo "##### (a2) LA MISMA SECUENCIA bajo REPEATABLE READ ##############"
prep
run_pair a2_repeatable_read 08a_lectura_sesion1.sql 08a_lectura_sesion2.sql "REPEATABLE READ"

echo "##### (b1) WRITE SKEW bajo REPEATABLE READ #####################"
prep
run_pair b1_write_skew_rr 08b_writeskew_sesion1.sql 08b_writeskew_sesion2.sql "REPEATABLE READ"
"$PSQL" "${CONN[@]}" -q --pset=footer=off -c \
  "SELECT sum(m.debe - m.haber) AS saldo_final_110510 FROM movimiento m JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta WHERE c.codigo = '110510';"

echo "##### (b2) EL MISMO WRITE SKEW bajo SERIALIZABLE ################"
prep
run_pair b2_write_skew_ser 08b_writeskew_sesion1.sql 08b_writeskew_sesion2.sql "SERIALIZABLE"
"$PSQL" "${CONN[@]}" -q --pset=footer=off -c \
  "SELECT sum(m.debe - m.haber) AS saldo_final_110510 FROM movimiento m JOIN plan_cuenta c ON c.id_cuenta = m.id_cuenta WHERE c.codigo = '110510';"

echo "##### (c) DEADLOCK en orden cruzado ############################"
run_pair c_deadlock 08c_deadlock_sesion1.sql 08c_deadlock_sesion2.sql "READ COMMITTED"
