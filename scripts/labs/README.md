# Laboratorios SQL del portafolio

Scripts reproducibles que generan **toda** la evidencia SQL publicada en el sitio.
Ninguna salida del portafolio está escrita a mano: cada bloque proviene de una
ejecución real de estos archivos sobre PostgreSQL 18.6 y la base `contabilidad_db`.

## Requisitos

* PostgreSQL 16+ (probado en 18.6) con la extensión `btree_gist`.
* La base `contabilidad_db` con el esquema de `AST-17` / `AST-18` ya creado.
* `psql` en el `PATH` y las credenciales en `PGPASSWORD` (o `~/.pgpass`).

## Orden de ejecución

```bash
cd scripts/labs
export PGPASSWORD=...

psql -h localhost -U postgres -d contabilidad_db -f 00_seed.sql   # datos de trabajo
psql ... -f 02_isa_estrategias.sql        # Hueco #2 · ISA Estrategia 1 vs. 4
psql ... -f 03_nulos_check_match.sql      # Opcional Cap. 3 · logica trivaluada
psql ... -f 04_outer_join_trc.sql         # Hueco #4 · Outer Join + TRC
psql ... -f 05_cte_recursivo.sql          # Hueco #5 · WITH RECURSIVE
psql ... -f 06_window_functions.sql       # Hueco #6 · window functions
psql ... -f 07_benchmark_indices.sql      # Hueco #7 · benchmark sobre 1M filas
psql ... -f 09_trigger_diferible.sql      # Hueco #9 · instala el trigger diferible
bash 08_run.sh                            # Hueco #8 · dos sesiones simultaneas
bash 01_archivo_vs_dbms.sh                # Opcional Cap. 0 · archivo plano vs. DBMS
```

`09_trigger_diferible.sql` **instala** `trg_partida_doble`; ejecútalo antes de
`08_run.sh` para que las sesiones de concurrencia trabajen con la misma regla de
partida doble que el resto del modelo.

## Notas

* `00_seed.sql` es idempotente: empieza con `TRUNCATE ... RESTART IDENTITY CASCADE`
  y vuelve a construir catálogos, el PUC de 4 niveles, 8 asientos didácticos de
  enero 2026 y 60.000 asientos de 2025 con **1.000.016 movimientos** generados
  como pares cuadrados (débito + crédito del mismo valor).
* Las cuentas `110505` y `110510` quedan fuera de la carga sintética: su saldo lo
  controlan los laboratorios de concurrencia.
* Los esquemas `lab_isa`, `lab_nulos` y `lab_archivo` se crean y destruyen dentro
  de sus propios scripts; el modelo contable no se toca.
* `labs-out/` guarda la transcripción literal de cada corrida.
* Los tiempos del benchmark dependen de la máquina; los publicados en el sitio
  corresponden a PostgreSQL 18.6 sobre Windows 11 con la tabla ya en caché.
