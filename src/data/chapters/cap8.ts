import type { Chapter } from '../types';

export const cap8: Chapter = {
  n: 8,
  slug: 'cap-8',
  blockId: 3,
  title: 'Transacciones, ACID, Concurrencia (MVCC), Deadlocks y WAL',
  short: 'Transacciones y ACID',

  questions: [
    {
      id: 'q8-1',
      anchor: '#sec-8-1',
      question: 'En ACID, ¿qué significa realmente la "C" (Consistencia) y por qué depende tanto del desarrollador como del motor?',
      answer:
        'Significa llevar la base de datos de un estado válido a otro estado válido respetando todas las invariantes del dominio. El motor garantiza las reglas que declaraste (`PK`, `FK`, `CHECK`, `EXCLUDE`), pero si el programador olvida declarar una regla o escribe un `UPDATE` erróneo que descuadra la lógica de negocio, el motor no puede adivinarla.',
    },
    {
      id: 'q8-2',
      anchor: '#sec-8-2',
      question: '¿Qué es el *Write Skew* (sesgo de escritura) y por qué ni siquiera `REPEATABLE READ` en PostgreSQL lo detiene?',
      answer:
        'Ocurre cuando dos transacciones simultáneas leen la misma instantánea (*snapshot*), verifican que una regla sobre varias filas se cumple y luego cada una modifica **una fila distinta** rompiendo la regla global al confirmar. Como nunca tocaron la misma fila, el aislamiento por instantánea no detecta conflicto; solo `SERIALIZABLE` o un bloqueo explícito lo impide.',
    },
    {
      id: 'q8-3',
      anchor: '#sec-8-3',
      question: 'En PostgreSQL, si selecciono el nivel `READ UNCOMMITTED`, ¿puedo sufrir lecturas sucias (*Dirty Reads*)?',
      answer:
        'No. El estándar SQL permite que un motor ofrezca un nivel más estricto que el solicitado; por su arquitectura MVCC, PostgreSQL trata `READ UNCOMMITTED` exactamente igual que `READ COMMITTED`, por lo que las lecturas sucias nunca ocurren en PostgreSQL.',
    },
    {
      id: 'q8-4',
      anchor: '#sec-8-4',
      question:
        '¿Cómo logra MVCC que un reporte largo leyendo millones de filas no bloquee a los usuarios que están insertando y actualizando?',
      answer:
        'Manteniendo múltiples versiones físicas de cada fila marcadas con los IDs de transacción que la crearon (`xmin`) y la reemplazaron (`xmax`). Cada consulta lee únicamente las versiones válidas para su instantánea temporal sin pedir bloqueos de lectura que frenen escrituras.',
    },
    {
      id: 'q8-5',
      anchor: '#sec-8-4',
      question: 'Si MVCC no bloquea lecturas, ¿cuál es el precio oculto que cobra en producción?',
      answer:
        'Cada `UPDATE` y `DELETE` deja versiones antiguas ("tuplas muertas") ocupando disco (*bloat*). Si `AUTOVACUUM` no las limpia a tiempo (o una transacción abierta durante horas retiene una instantánea vieja), la tabla y los índices crecen descontroladamente y las consultas se degradan.',
    },
    {
      id: 'q8-6',
      anchor: '#sec-8-6',
      question:
        'Si una transacción hace `COMMIT` y un milisegundo después se va la luz, ¿cómo sabe el motor qué cambios sobrevivieron si los datos aún estaban en memoria RAM?',
      answer:
        'Gracias al **WAL (*Write-Ahead Logging*)**: antes de devolver `COMMIT` exitoso al cliente, el motor escribe y sincroniza en disco (`fsync`) el registro secuencial de los cambios en el archivo WAL. Al reiniciar, reproduce (*REDO*) el WAL sobre las páginas de disco recuperando el estado exacto.',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-8-1', text: '8.1 Transacciones y Propiedades ACID' },
    {
      t: 'p',
      text: 'Una **transacción** (`BEGIN ... COMMIT / ROLLBACK`) agrupa una o más operaciones SQL en una unidad indivisible de trabajo. Sus cuatro propiedades forman el contrato fundamental de un RDBMS transaccional:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Atomicidad (A — Todo o nada):** Si una transacción que inserta la cabecera de `asiento` y 4 líneas en `movimiento` falla en la línea 3 (por error de red, restricción `CHECK` o caída del servidor), el motor revierte completamente la cabecera y las líneas 1 y 2. Nunca quedan asientos a medias.',
        },
        {
          text: '**Consistencia (C — Preservación de invariantes):** Toda transacción confirmada transita la base de datos de un estado que cumple todas las restricciones (`PK`, `FK`, `UNIQUE`, `CHECK`, `EXCLUDE`, triggers de negocio) a otro estado igualmente válido.',
        },
        {
          text: '**Aislamiento (I — Control de interferencia concurrente):** Define en qué medida los cambios intermedios de una transacción en curso son visibles para otras transacciones simultáneas. Mayor aislamiento reduce anomalías a cambio de mayor contención o reintentos.',
        },
        {
          text: '**Durabilidad (D — Persistencia ante fallos):** Una vez que el motor confirma `COMMIT`, los cambios sobreviven a caídas de proceso, reinicios del sistema operativo o cortes eléctricos.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-8-2', text: '8.2 Anomalías de Concurrencia (De Lectura Sucia a *Write Skew*)' },
    {
      t: 'p',
      text: 'Cuando dos sesiones (`S1` y `S2`) ejecutan en paralelo sobre el mismo esquema, pueden producirse cinco anomalías progresivamente más sutiles:',
    },
    {
      t: 'table',
      head: ['Anomalía', 'Mecánica de 2 Sesiones', 'Consecuencia Real'],
      rows: [
        [
          '**Lectura Sucia (*Dirty Read*)**',
          '`S1` actualiza un saldo sin hacer `COMMIT`; `S2` lee ese valor provisional; luego `S1` hace `ROLLBACK`.',
          '`S2` tomó decisiones financieras basadas en un dato que nunca existió oficialmente.',
        ],
        [
          '**Lectura No Repetible (*Non-Repeatable Read*)**',
          '`S1` lee `estado` de un periodo (`ABIERTO`); `S2` actualiza a `CERRADO` y hace `COMMIT`; `S1` vuelve a leer la misma fila y obtiene `CERRADO`.',
          'Dos consultas dentro de la misma transacción ven estados contradictorios de la misma fila.',
        ],
        [
          '**Lectura Fantasma (*Phantom Read*)**',
          '`S1` cuenta movimientos del asiento 10 (`COUNT = 2`); `S2` inserta un tercer movimiento y hace `COMMIT`; `S1` repite el conteo y obtiene `3`.',
          'Aparecen o desaparecen filas nuevas que cumplen el mismo predicado `WHERE` a mitad de una transacción.',
        ],
        [
          '**Actualización Perdida (*Lost Update*)**',
          '`S1` y `S2` leen `stock = 10`; `S1` calcula `10 - 2 = 8` y escribe `8`; `S2` calcula `10 - 3 = 7` y sobrescribe con `7`.',
          'El descuento de `S1` desaparece silenciosamente (el stock real debía ser `5`).',
        ],
        [
          '**Sesgo de Escritura (*Write Skew*)**',
          'Regla: *"al menos 1 médico debe quedar de guardia"* (hay 2: Ana y Luis). `S1` y `S2` leen que hay 2 de guardia; `S1` marca libre a Ana y `S2` marca libre a Luis; ambas confirman sin chocar en la misma fila.',
          'Al final quedan **0 médicos de guardia** rompiendo la invariante global (mismo riesgo al validar saldos distribuidos entre varias cuentas).',
        ],
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-8-3', text: '8.3 Niveles de Aislamiento: Estándar ANSI SQL vs. Realidad en PostgreSQL' },
    {
      t: 'table',
      head: [
        'Nivel de Aislamiento',
        'Dirty Read',
        'Non-Repeatable Read',
        'Phantom Read',
        'Write Skew',
        'Comportamiento Real en PostgreSQL',
      ],
      align: ['left', 'center', 'center', 'center', 'center', 'left'],
      rows: [
        [
          '**`READ UNCOMMITTED`**',
          'Posible (ANSI) / **Imposible (PG)**',
          'Posible',
          'Posible',
          'Posible',
          'PostgreSQL lo mapea internamente a `READ COMMITTED`.',
        ],
        [
          '**`READ COMMITTED`** *(defecto en PG)*',
          'Imposible',
          '**Posible**',
          '**Posible**',
          '**Posible**',
          'Cada sentencia SQL individual ve una instantánea nueva con todo lo confirmado antes de que esa sentencia inicie.',
        ],
        [
          '**`REPEATABLE READ`**',
          'Imposible',
          'Imposible',
          'Posible (ANSI) / **Imposible (PG)**',
          '**Posible**',
          'Implementa **{{Snapshot Isolation|g-snapshot-isolation}}**: toda la transacción ve la instantánea del inicio de la primera consulta. Si dos transacciones actualizan la **misma fila**, la segunda falla con error de serialización (`40001`).',
        ],
        [
          '**`SERIALIZABLE`**',
          'Imposible',
          'Imposible',
          'Imposible',
          '**Imposible**',
          'Implementa **{{SSI|g-ssi}}** (*Serializable Snapshot Isolation*): rastrea dependencias lectura-escritura sin bloquear lecturas y aborta con `SQLSTATE 40001` cualquier ciclo que equivaldría a un orden no serial. Exige lógica de **reintento** en la aplicación cliente.',
        ],
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-8-4', text: '8.4 MVCC (*Multi-Version Concurrency Control*) y su Costo Operativo' },
    {
      t: 'p',
      text: 'En lugar de bloquear filas cada vez que alguien lee un registro (lo que paralizaría reportes sobre tablas activas), PostgreSQL implementa **MVCC**: **los lectores nunca bloquean a los escritores, y los escritores nunca bloquean a los lectores**.',
    },
    { t: 'h', lvl: 3, text: 'Cómo Funciona a Nivel de Tupla' },
    {
      t: 'p',
      text: 'Cada transacción que escribe recibe un identificador incremental **{{`XID`|g-xid}}**. Cada versión física de una fila en el *heap* guarda dos campos invisibles en su encabezado:',
    },
    {
      t: 'ul',
      items: [
        { text: '**`xmin`:** `XID` de la transacción que insertó esta versión de la fila.' },
        {
          text: '**`xmax`:** `0` si la fila sigue vigente, o el `XID` de la transacción que la eliminó o la reemplazó mediante un `UPDATE`.',
        },
        {
          text: '**Qué hace realmente un `UPDATE` en PostgreSQL:** No sobrescribe los bytes en su sitio; marca la tupla vieja con `xmax = XID_actual` e inserta una **nueva versión física** de la fila con `xmin = XID_actual`.',
        },
        {
          text: '**Regla de visibilidad:** Una consulta solo ve una tupla si `xmin` ya hizo `COMMIT` antes de su instantánea y `xmax` es `0` o pertenece a una transacción no confirmada (o posterior a la instantánea).',
        },
      ],
    },
    { t: 'h', lvl: 3, text: 'El Costo Oculto de MVCC: Tuplas Muertas, *Bloat* y `VACUUM`' },
    {
      t: 'ul',
      items: [
        {
          text: '**Tuplas muertas y {{*Bloat*|g-bloat}}:** Cuando ya ninguna transacción activa puede ver una versión vieja, esa tupla se convierte en basura ocupando espacio en las páginas del *heap* y en los índices.',
        },
        {
          text: '**{{`VACUUM` / `AUTOVACUUM`|g-vacuum}}:** Proceso de mantenimiento en segundo plano que marca el espacio de las tuplas muertas como reutilizable para nuevas inserciones (sin devolver archivos al SO salvo `VACUUM FULL`, que bloquea la tabla), actualiza el *Visibility Map* y congela `XID`s antiguos para prevenir el **{{desbordamiento de XID|g-xid-wraparound}}** (límite de 32 bits ≈ 2 mil millones de transacciones).',
        },
      ],
    },
    {
      t: 'warn',
      text: '**Antipatrón crítico:** Dejar transacciones abiertas en estado `idle in transaction` durante horas impide que `AUTOVACUUM` limpie cualquier tupla muerta creada después de que esa transacción inició, disparando el *bloat* en toda la base de datos.',
    },

    {
      t: 'evidence',
      title: 'Evaluación de MVCC en el Proyecto Contable',
      assets: ['AST-05'],
      body: [
        {
          t: 'p',
          text: 'En `03_Analisis_Seleccion_RDBMS-2.pdf` se comparó la arquitectura MVCC de PostgreSQL frente a Oracle, MySQL y MariaDB como criterio decisivo para permitir la generación en tiempo real de reportes contables (*Balance General* y *Estado de Resultados*) sobre `movimiento` sin bloquear la captura concurrente de nuevos asientos.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-8-5', text: '8.5 Bloqueos (*Locks*) y *Deadlocks*' },
    {
      t: 'p',
      text: 'Aunque MVCC elimina conflictos lectura–escritura, **dos escrituras concurrentes sobre la misma fila sí se bloquean entre sí** para evitar sobrescrituras:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Bloqueo pesimista explícito (`SELECT ... FOR UPDATE`):** Adquiere un candado exclusivo sobre las filas seleccionadas hasta el `COMMIT`/`ROLLBACK`. Útil para prevenir *Lost Updates* o *Write Skew* en puntos calientes (ej. al cerrar un `periodo_contable` bloqueando la fila del periodo antes de generar `cierre_periodo`).',
        },
        {
          text: '**Anatomía de un *Deadlock* (Abrazo Mortal):**',
          sub: [
            { text: '`S1` bloquea la fila `cuenta 100` y pide bloqueo sobre `cuenta 200`.' },
            { text: '`S2` bloquea la fila `cuenta 200` y pide bloqueo sobre `cuenta 100`.' },
            {
              text: 'Ninguna puede avanzar. El motor detecta el ciclo en el **{{Grafo de Espera|g-wait-for-graph}}** tras `deadlock_timeout` (1 segundo por defecto en PostgreSQL) y **aborta una de las dos transacciones** (`SQLSTATE 40P01`) para liberar a la otra.',
            },
          ],
        },
        {
          text: '**Regla de prevención determinista:** Ordenar siempre la adquisición de bloqueos bajo un criterio global consistente (ej. bloquear cuentas siempre en orden ascendente de `id_cuenta`: primero `100`, luego `200`). Si todas las transacciones adquieren recursos en el mismo orden estricto, es matemáticamente imposible formar un ciclo.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-8-6', text: '8.6 Durabilidad y WAL (*Write-Ahead Logging*)' },
    {
      t: 'p',
      text: 'Modificar páginas de 8 KB repartidas aleatoriamente por un archivo de datos de 50 GB en cada `COMMIT` sería demasiado lento (E/S aleatoria en disco) y peligroso ante apagones (*torn writes*).',
    },
    {
      t: 'quote',
      text: '**Principio del WAL:** *Ninguna página de datos modificada puede escribirse al disco principal antes de que el registro de su cambio haya sido escrito y sincronizado en el archivo secuencial de bitácora (WAL).*',
    },
    {
      t: 'ascii',
      caption: 'Flujo de una escritura confirmada: el WAL se sincroniza antes de responder al cliente',
      code: `[ Transacción UPDATE / INSERT ]
       │
       ├──► 1. Modifica página en RAM (Shared Buffers) — instantáneo
       ├──► 2. Escribe registro secuencial en WAL Buffer
       └──► 3. Al COMMIT: fuerza escritura física del WAL a disco (fsync) ──► OK al cliente
                                                                                │
       (En segundo plano, asíncrono)                                            ▼
       └──► 4. Checkpoint vuelca páginas sucias de RAM al archivo Heap`,
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Por qué es rápido y seguro a la vez:** Al `COMMIT`, el motor solo hace una **escritura secuencial** pequeña al final del archivo WAL (con {{`fsync`|g-fsync}}) en lugar de escribir múltiples páginas aleatorias del *heap* e índices.',
        },
        {
          text: '**Recuperación ante fallos (*Crash Recovery*):** Si el servidor pierde energía antes de que un {{*checkpoint*|g-checkpoint}} baje las páginas modificadas de RAM al *heap*, al arrancar nuevamente PostgreSQL lee el WAL desde el último *checkpoint* confirmado y reaplica (*REDO*) cada transacción confirmada, reconstruyendo sin pérdida el estado exacto. (El mismo flujo WAL es la base técnica de la replicación física y de la recuperación a un punto exacto en el tiempo — *PITR*).',
        },
      ],
    },
    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · Dos Sesiones `psql` Simultáneas',
      assets: [],
      intro:
        'Tres anomalías provocadas y verificadas en **PostgreSQL 18.6** sobre `contabilidad_db` con dos clientes `psql` concurrentes (`scripts/labs/08_run.sh`; el orden entre sesiones lo marca `pg_sleep`). Las transcripciones son la salida literal de cada terminal.',
      body: [
        { t: 'h', lvl: 3, text: '(a) Lectura no repetible · `READ COMMITTED` vs. `REPEATABLE READ`' },
        {
          t: 'comparator',
          title: 'La misma secuencia, dos niveles de aislamiento',
          note: 'La sesión 1 lee la misma fila dos veces; entre ambas lecturas la sesión 2 confirma un `UPDATE` de 100.000,00 a 250.000,00.',
          panes: [
            {
              label: 'READ COMMITTED · anomalía',
              body: [
                {
                  t: 'code',
                  lang: 'text',
                  caption: 'Sesión 1 · salida real',
                  code: `[S1] BEGIN TRANSACTION ISOLATION LEVEL READ COMMITTED
[S1] lectura #1 del movimiento del asiento 9903:
 debe_lectura_1
----------------
      100000.00

[S1] lectura #2 de la MISMA fila, ya con la sesion 2 confirmada:
 debe_lectura_2
----------------
      250000.00

[S1] COMMIT`,
                },
                {
                  t: 'p',
                  text: 'Dentro de **una sola transacción**, la misma fila devolvió dos valores distintos. Cualquier cálculo hecho con la primera lectura quedó obsoleto sin aviso.',
                },
              ],
            },
            {
              label: 'REPEATABLE READ · inmune',
              body: [
                {
                  t: 'code',
                  lang: 'text',
                  caption: 'Sesión 1 · salida real',
                  code: `[S1] BEGIN TRANSACTION ISOLATION LEVEL REPEATABLE READ
[S1] lectura #1 del movimiento del asiento 9903:
 debe_lectura_1
----------------
      100000.00

[S1] lectura #2 de la MISMA fila, ya con la sesion 2 confirmada:
 debe_lectura_2
----------------
      100000.00

[S1] COMMIT`,
                },
                {
                  t: 'p',
                  text: 'La sesión 2 confirmó igualmente su `UPDATE` (`[S2] COMMIT confirmado (debe = 250000.00)`), pero la sesión 1 siguió leyendo su **{{snapshot|g-snapshot-isolation}}** del inicio.',
                },
              ],
            },
          ],
        },
        { t: 'h', lvl: 3, text: '(b) *Write Skew* · `REPEATABLE READ` vs. `SERIALIZABLE`' },
        {
          t: 'p',
          text: 'Invariante de negocio: el saldo de `110510` (CAJA MENOR) no puede quedar negativo. No es declarable como `CHECK` porque depende de la **suma de otras filas** de la misma tabla. Saldo inicial: `5.000.000,00`. Las dos sesiones leen el saldo, cada una decide que alcanza para retirar `3.000.000,00` y cada una escribe **filas distintas**.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'REPEATABLE READ · las dos transacciones confirman',
          code: `[S1] lee el saldo disponible:        [S2] lee el saldo disponible:
 saldo_visto                          saldo_visto
-------------                        -------------
  5000000.00                           5000000.00

[S1] COMMIT                          [S2] COMMIT

 saldo_final_110510
--------------------
        -1000000.00`,
        },
        {
          t: 'warn',
          text: 'Ninguna de las dos transacciones tocó la fila que la otra modificó, así que el control de versiones no vio conflicto alguno: **ambas confirmaron y el invariante quedó roto en −1.000.000,00**. Esto es precisamente lo que `REPEATABLE READ` (*Snapshot Isolation*) no promete evitar.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'SERIALIZABLE · la misma secuencia, rechazo real con SQLSTATE 40001',
          code: `[S2] decide retirar 3.000.000 e inserta su asiento 9912:
psql:08b_writeskew_sesion2.sql:21: ERROR:  40001: could not serialize access due to
        read/write dependencies among transactions
DETAIL:  Reason code: Canceled on identification as a pivot, during write.
HINT:  The transaction might succeed if retried.
LOCATION:  OnConflict_CheckForSerializationFailure, predicate.c:4668

 saldo_final_110510
--------------------
         2000000.00`,
        },
        {
          t: 'p',
          text: 'El detector de **{{dependencias de lectura/escritura|g-ssi}}** identificó a la sesión 2 como *pivote* del ciclo y la canceló. Sobrevive un único retiro y el saldo queda en `2.000.000,00`, el valor que habría producido cualquier ejecución secuencial. El precio es que la aplicación **debe reintentar** ante `40001`.',
        },
        { t: 'h', lvl: 3, text: '(c) *Deadlock* en orden cruzado · SQLSTATE `40P01`' },
        {
          t: 'code',
          lang: 'text',
          caption: 'Sesión 1 toma 110505 → 110510; sesión 2 toma 110510 → 110505',
          code: `[S1] UPDATE plan_cuenta 110505 (toma el bloqueo de fila)
[S2] UPDATE plan_cuenta 110510 (toma el bloqueo de fila)
[S1] UPDATE plan_cuenta 110510 (la sesion 2 ya la tiene bloqueada)
[S2] UPDATE plan_cuenta 110505 (la sesion 1 ya la tiene bloqueada)

psql:08c_deadlock_sesion1.sql:13: ERROR:  40P01: deadlock detected
DETAIL:  Process 2972 waits for ShareLock on transaction 1168; blocked by process 29116.
Process 29116 waits for ShareLock on transaction 1167; blocked by process 2972.
HINT:  See server log for query details.
CONTEXT:  while updating tuple (0,32) in relation "plan_cuenta"
LOCATION:  DeadLockReport, deadlock.c:1138

[S2] COMMIT`,
        },
        {
          t: 'p',
          text: 'El detector de interbloqueos encontró el ciclo en el grafo de espera y **abortó una de las dos transacciones** (la víctima la elige el motor; aquí fue la sesión 1). La sesión 2 confirmó con normalidad. La defensa de diseño es siempre la misma: **ordenar los bloqueos de forma canónica** —por ejemplo, siempre por `id_cuenta` ascendente— para que el ciclo no pueda formarse.',
        },
      ],
    },
  ],

  glossary: [
    {
      id: 'g-snapshot-isolation',
      term: '*Snapshot Isolation*',
      definition:
        'Técnica de aislamiento donde toda la transacción lee desde una fotografía congelada del estado confirmado al inicio de la transacción, rechazando escrituras concurrentes solo si tocan la misma fila.',
    },
    {
      id: 'g-ssi',
      term: 'SSI (*Serializable Snapshot Isolation*)',
      definition:
        'Algoritmo usado por PostgreSQL para implementar `SERIALIZABLE` sin bloqueos de lectura tradicionales: monitoriza patrones peligrosos de lectura-escritura entre transacciones concurrentes y aborta una si amenaza la serializabilidad.',
    },
    {
      id: 'g-xid',
      term: '`XID` (*Transaction ID*)',
      definition:
        'Número entero incremental asignado por PostgreSQL a cada transacción que modifica datos, utilizado en los campos `xmin`/`xmax` de cada tupla para decidir su visibilidad.',
    },
    {
      id: 'g-bloat',
      term: '*Bloat* (Inflado de tablas/índices)',
      definition:
        'Espacio físico desperdiciado dentro de archivos de tablas e índices ocupado por tuplas muertas que aún no han sido recicladas o compactadas, degradando caché y velocidad de escaneo.',
    },
    {
      id: 'g-vacuum',
      term: '`VACUUM` / `AUTOVACUUM`',
      definition:
        'Proceso de mantenimiento de PostgreSQL que recupera espacio de tuplas muertas dejadas por MVCC, actualiza estadísticas y congela transacciones antiguas.',
    },
    {
      id: 'g-xid-wraparound',
      term: 'Desbordamiento de `XID` (*Wraparound*)',
      definition:
        'Fallo crítico prevenido por `AUTOVACUUM`: como `XID` usa 32 bits, tras ~2.000 millones de transacciones el contador daría la vuelta y las filas viejas parecerían "del futuro" si no fueron congeladas (*frozen*) previamente.',
    },
    {
      id: 'g-wait-for-graph',
      term: 'Grafo de Espera (*Wait-For Graph*)',
      definition:
        'Grafo dirigido interno donde una arista $T_1 \\to T_2$ indica que $T_1$ espera un bloqueo retenido por $T_2$. La aparición de un ciclo en el grafo prueba la existencia de un *deadlock*.',
    },
    {
      id: 'g-checkpoint',
      term: '*Checkpoint*',
      definition:
        'Punto de sincronización periódico en el cual PostgreSQL escribe en los archivos de datos (*heap*/índices) todas las páginas modificadas que estaban solo en RAM, acotando cuánto WAL habría que reprocesar tras una caída.',
    },
    {
      id: 'g-fsync',
      term: '`fsync`',
      definition:
        'Llamada al sistema operativo que obliga a vaciar las cachés de escritura del SO hasta el medio de almacenamiento no volátil (SSD/NVMe), garantizando que los bytes sobrevivan a un corte eléctrico.',
    },
  ],

  adr: {
    id: 'ADR-08',
    text: 'Mantén `READ COMMITTED` como base operativa y escala a `REPEATABLE READ` para reportes multi-consulta consistentes o a `SERIALIZABLE` (con política obligatoria de reintento ante `SQLSTATE 40001`) cuando existan invariantes entre varias filas vulnerables a *Write Skew*; previene *deadlocks* imponiendo un orden global determinista de bloqueo y nunca mantengas transacciones abiertas esperando interacción humana o llamadas HTTP externas.',
  },
};
