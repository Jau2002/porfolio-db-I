import type { Chapter } from '../types';

export const cap0: Chapter = {
  n: 0,
  slug: 'cap-0',
  blockId: 1,
  title: 'Fundamentos del Paradigma Relacional y Arquitectura de Capas',
  short: 'Fundamentos',

  questions: [
    {
      id: 'q0-1',
      anchor: '#sec-0-1',
      question: '¿Qué problema concreto tenían los modelos de datos anteriores al paper de Codd (1970)?',
      answer:
        'Los sistemas previos (jerárquicos y en red) obligaban a programar rutas físicas de navegación usando punteros en disco. Si cambiaba el orden físico de un archivo o se eliminaba un índice, los programas dejaban de funcionar. Codd desacopló la consulta lógica del almacenamiento físico usando conjuntos y valores de claves.',
    },
    {
      id: 'q0-2',
      anchor: '#sec-0-2',
      question: 'Si ya existen archivos CSV, JSON o binarios rápidos, ¿por qué pagar el costo de un DBMS?',
      answer:
        'El sistema operativo no garantiza validación de estructura al escribir, ni integridad entre archivos relacionados, ni escrituras seguras cuando varios usuarios modifican el mismo dato al tiempo, ni recuperación completa tras un corte eléctrico. Un DBMS provee esas cuatro garantías de forma centralizada.',
    },
    {
      id: 'q0-3',
      anchor: '#sec-0-2',
      question: '¿Cuándo sí conviene guardar datos en archivos en lugar de un RDBMS?',
      answer:
        'Cuando los datos son inmutables y pesados (videos, PDFs, imágenes) o volúmenes analíticos históricos masivos que solo se leen en lote (como archivos columnares Parquet en un Data Lake). En esos casos se guarda el archivo en almacenamiento de objetos y sus metadatos transaccionales en la base de datos.',
    },
    {
      id: 'q0-4',
      anchor: '#sec-0-3',
      question:
        '¿Por qué la independencia física casi siempre funciona bien, pero la independencia lógica suele romperse en proyectos reales?',
      answer:
        'Cambiar un índice o mover un disco no altera el resultado lógico de una consulta. En cambio, refactorizar tablas (dividir una tabla en dos) exige vistas complejas que muchas veces no admiten `INSERT`/`UPDATE` automáticos, y los ORMs suelen acoplar el código directamente a las tablas base saltándose la capa de vistas.',
    },
  ],

  content: [
    {
      t: 'h',
      lvl: 2,
      id: 'sec-0-1',
      text: '0.1 El Paper de Codd (1970): Del Acceso Navegacional a la Teoría de Conjuntos',
    },
    {
      t: 'p',
      text: 'En junio de 1970, Edgar F. Codd publicó *A Relational Model of Data for Large Shared Data Banks*. Hasta ese momento, las bases de datos empresariales operaban bajo dos paradigmas que ataban el código de la aplicación a la distribución física de los bytes en el disco:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Modelo jerárquico (ej. {{IBM IMS|g-ims}}):** Organizaba los registros en árboles estrictos padre-hijo. Un registro hijo solo podía tener un padre físico; representar relaciones de muchos a muchos obligaba a duplicar datos o crear punteros lógicos manuales.',
        },
        {
          text: '**Modelo en red (estándar {{CODASYL|g-codasyl}}):** Permitía que un registro tuviera múltiples padres formando grafos, pero para leer un dato el programador debía recorrer explícitamente cadenas de punteros registro por registro mediante instrucciones procedurales (`FIND FIRST`, `FIND NEXT WITHIN SET`).',
        },
      ],
    },
    { t: 'p', text: 'Ambos enfoques producían **tres formas de fragilidad** que paralizaban el mantenimiento:' },
    {
      t: 'ol',
      items: [
        {
          text: '**Dependencia de ordenamiento:** Los programas asumían en qué orden físico estaban grabados los registros en disco o cinta para recorrerlos.',
        },
        {
          text: '**Dependencia de indexación:** El código invocaba por nombre el índice físico que quería usar; si el administrador eliminaba o cambiaba ese índice, el programa fallaba.',
        },
        {
          text: '**Dependencia de rutas de acceso:** Una estructura pensada para navegar `PROVEEDOR → PIEZA` hacía extremadamente costosa la consulta inversa `PIEZA → PROVEEDOR`.',
        },
      ],
    },
    {
      t: 'p',
      text: 'Codd resolvió estas tres dependencias formulando un modelo basado en **teoría matemática de conjuntos**:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Dominio ($D$):** Conjunto de valores atómicos permitidos para un atributo (ej. números enteros positivos, códigos de moneda ISO de 3 letras).',
        },
        {
          text: '**Producto cartesiano y Relación ($R$):** Dados $n$ dominios $D_1, D_2, \\dots, D_n$ (que pueden repetirse), una relación es un subconjunto finito de su producto cartesiano: $R \\subseteq D_1 \\times D_2 \\times \\dots \\times D_n$. Cada fila es una **$n$-tupla** y el número de columnas $n$ es el **grado** de la relación.',
        },
        {
          text: '**Conexión por valor, nunca por puntero:** No existen direcciones de memoria ni punteros visibles para el usuario. Dos entidades se vinculan exclusivamente porque comparten un valor igual en sus columnas clave.',
        },
        {
          text: '**Acceso declarativo:** El programa indica *qué* subconjunto de datos cumple una condición lógica; el {{optimizador de consultas|g-optimizador}} del motor decide en tiempo de ejecución qué ruta física tomar.',
        },
        {
          text: '**{{Clausura relacional|g-clausura}}:** Toda operación entre relaciones produce otra relación. Esto permite encadenar filtros, uniones y vistas indefinidamente sin salir del modelo.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-0-2', text: '0.2 Sistemas de Archivos vs. DBMS: Qué Garantiza el Motor' },
    {
      t: 'p',
      text: 'Antes de elegir almacenamiento conviene entender qué problemas reales resuelve un **Sistema Gestor de Bases de Datos (DBMS)** que el sistema de archivos del sistema operativo deja sin resolver:',
    },
    {
      t: 'table',
      head: ['Dimensión Técnica', 'Sistema de Archivos (OS Filesystem)', 'DBMS Relacional (ej. PostgreSQL)'],
      rows: [
        [
          '**Control de estructura**',
          'Opera bajo {{Schema-on-read|g-schema-on-read}}: el archivo acepta cualquier secuencia de bytes; si un programa escribe texto donde otro espera un número, el fallo aparece al leer.',
          'Opera bajo {{Schema-on-write|g-schema-on-write}}: el {{catálogo del sistema|g-catalogo}} valida tipos de datos, obligatoriedad y reglas antes de confirmar cualquier escritura.',
        ],
        [
          '**Integridad entre datos**',
          'Si dos archivos representan `clientes.csv` y `pedidos.csv`, nada impide borrar un cliente dejando pedidos huérfanos salvo que cada aplicación lo programe por separado.',
          'Centralizada y atómica en el motor: si una regla declarada no se cumple, la escritura es rechazada sin importar qué aplicación la envió.',
        ],
        [
          '**Acceso concurrente**',
          'Solo ofrece bloqueos gruesos como {{flock|g-flock}} (bloquea el archivo entero, frenando a los demás) o se expone a que dos escrituras simultáneas se sobrescriban entre sí.',
          'Permite que múltiples sesiones lean y modifiquen filas distintas simultáneamente con aislamiento formal [→ Cap. 8: Concurrencia y Aislamiento].',
        ],
        [
          '**Resistencia a fallos**',
          'Un corte eléctrico a mitad de una escritura puede producir un {{torn write|g-torn-write}}, dejando el archivo truncado o corrupto.',
          'Registra cada cambio primero en una bitácora secuencial antes de alterar los archivos de datos (`WAL`), asegurando atomicidad y recuperación tras un reinicio [→ Cap. 8: Durabilidad y WAL].',
        ],
        [
          '**Búsqueda selectiva**',
          'Leer un registro específico exige recorrer el archivo secuencialmente ($O(N)$), salvo que el programador construya y mantenga sus propios archivos índice.',
          'Mantiene estructuras de acceso en disco de forma automática para localizar registros en tiempo logarítmico [→ Cap. 7: Almacenamiento e Índices].',
        ],
        [
          '**Escenario óptimo**',
          'Archivos binarios grandes e inmutables (imágenes, PDFs, videos) o volúmenes analíticos históricos en formatos columnares como {{Apache Parquet|g-parquet}}.',
          'Sistemas de registro mutables ({{OLTP|g-oltp}}): contabilidad, inventarios, reservas, identidad y cualquier dominio con reglas estrictas entre entidades.',
        ],
      ],
    },

    {
      t: 'evidence',
      title: 'Selección Técnica del Motor y del Sistema Operativo (Proyecto Contable)',
      assets: ['AST-05', 'AST-04'],
      intro:
        'La elección entre alternativas de almacenamiento y motores se fundamenta en qué garantías del nivel físico necesita el dominio. En el proyecto contable se realizó una evaluación formal bajo restricción de {{TCO|g-tco}} igual a `$0 COP`.',
      body: [
        {
          t: 'table',
          head: ['Capa Evaluada', 'Alternativa Seleccionada', 'Alternativas Descartadas', 'Justificación Técnica Directa'],
          rows: [
            [
              '**Motor RDBMS (`vm-db`)**',
              '**PostgreSQL 16 / 17**',
              'Oracle DB 23ai Free (tope físico: 2 CPU, 2 GB RAM, 12 GB datos), MySQL Community, MariaDB Community',
              'Sin límites artificiales de hardware; soporta {{DDL transaccional|g-ddl-tx}}, aritmética decimal exacta `NUMERIC(20,2)`, restricciones de exclusión temporal para impedir traslape de periodos [→ Cap. 7] y validaciones diferibles al cierre de transacción [→ Cap. 9].',
            ],
            [
              '**Sistema Operativo (3 VMs)**',
              '**Ubuntu Server 26.04 LTS**',
              'RHEL y SLES (licenciamiento pago por hora), Oracle Linux, Rocky/AlmaLinux, Debian',
              'Imagen oficial en Azure sin costo de licencia de SO, 5 años de actualizaciones de seguridad LTS y repositorios nativos actualizados para PostgreSQL y Python.',
            ],
          ],
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-0-3',
      text: '0.3 Arquitectura de Tres Esquemas (ANSI/SPARC) e Independencia de Datos',
    },
    {
      t: 'p',
      text: 'En 1975, el comité ANSI/X3/SPARC propuso dividir un sistema de bases de datos en **tres niveles de abstracción** para permitir que la base de datos evolucione en disco y en estructura lógica sin obligar a reescribir todas las aplicaciones que la consumen.',
    },
    {
      t: 'evidence',
      title: 'Arquitectura de Tres Esquemas ANSI/SPARC y sus Dos Mapeos de Independencia',
      assets: ['AST-26'],
      intro:
        'Diagrama propio de los tres niveles de abstracción y de los dos mapeos que los conectan: **Externo ↔ Conceptual** (independencia lógica) y **Conceptual ↔ Interno** (independencia física).',
    },
    { t: 'h', lvl: 3, text: 'Independencia Física de Datos' },
    {
      t: 'p',
      text: 'Es la capacidad de modificar el **nivel interno** (agregar o quitar un índice, reorganizar el almacenamiento físico en otro disco, particionar una tabla grande) sin alterar el esquema conceptual ni modificar las consultas SQL de las aplicaciones. Los RDBMS cumplen esta propiedad con alta solidez: el resultado lógico no cambia, únicamente varía la latencia y el consumo de recursos.',
    },
    { t: 'h', lvl: 3, text: 'Independencia Lógica de Datos' },
    {
      t: 'p',
      text: 'Es la capacidad de modificar el **nivel conceptual** (dividir una tabla en dos, renombrar columnas, agregar atributos nuevos) sin que los programas conectados al **nivel externo** (vistas) dejen de funcionar. En producción es más frágil por dos motivos:',
    },
    {
      t: 'ol',
      items: [
        {
          text: '**{{Vistas no actualizables|g-vista-no-act}}:** Si se divide una tabla en dos y se crea una vista con `JOIN` para compatibilidad, las lecturas (`SELECT`) siguen funcionando, pero las escrituras (`INSERT`/`UPDATE`/`DELETE`) fallan salvo que se programen reglas explícitas para redirigir cada modificación.',
        },
        {
          text: '**Acoplamiento vía {{ORM|g-orm}}:** Muchos sistemas mapean clases directamente contra las tablas del nivel conceptual, omitiendo el nivel externo y rompiéndose ante refactorizaciones estructurales.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Separación de Capas y Diseño Transaccional en el Proyecto Contable',
      assets: ['AST-02', 'AST-03', 'AST-01'],
      intro:
        'En el proyecto contable (12 entidades, 15 requerimientos funcionales y 37 supuestos formales), los principios de niveles de abstracción y aislamiento se aplican en dos frentes concretos.',
      body: [
        { t: 'h', lvl: 3, text: '1. Nivel Conceptual vs. Nivel Externo (Supuesto S-07 y Cierre Transaccional)' },
        {
          t: 'ul',
          items: [
            {
              text: 'El esquema conceptual almacena los hechos contables atómicos en `asiento` (cabecera en estado `BORRADOR` o `CONTABILIZADO`, tipificado en `APERTURA`, `DIARIO`, `AJUSTE`, `CIERRE`) y `movimiento` (`debe` y `haber` exactos).',
            },
            {
              text: 'Por el **Supuesto S-07**, no se almacenan saldos acumulados mutables en `plan_cuenta`; el *Balance General* y el *Estado de Resultados* se derivan dinámicamente como proyecciones de consulta sobre `movimiento` (nivel externo).',
            },
            {
              text: 'Cuando un periodo finaliza, el resumen contable formal sí está contemplado de manera transaccional mediante la tabla `cierre_periodo` (relación `1:1` con `periodo_contable`), que registra la utilidad neta trasladada al patrimonio vinculada a su asiento contable de `CIERRE` (`id_asiento_cierre`), preservando trazabilidad completa sin romper la partida doble.',
            },
          ],
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Frontera Física de Despliegue (Topología 3 Capas en Microsoft Azure)',
      assets: ['AST-06'],
      intro:
        'La red virtual segmenta completamente el tráfico de aplicación respecto al tráfico administrativo SSH.',
      body: [
        {
          t: 'p',
          text: 'El acceso administrativo a las tres máquinas virtuales (`vm-web`, `vm-api`, `vm-db`) se canaliza exclusivamente a través de **Azure Bastion** (en su propia subred con {{NSG|g-nsg}}). Las capas operativas se dividen en tres subredes con NSG independientes (`snet-web` con Angular + Nginx, `snet-app` con FastAPI y `snet-data` con PostgreSQL aislado sin IP pública, aceptando solo conexiones cifradas por {{TLS|g-tls}} desde la subred de aplicación), apoyadas por resolución de **DNS privado** interno y un **NAT Gateway** con IP pública dedicada para que `vm-api` y `vm-db` descarguen actualizaciones salientes sin exponerse a tráfico entrante.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Puesta en Marcha Verificada de las Tres Capas',
      assets: ['AST-27', 'AST-28', 'AST-29'],
      intro:
        'Documentación de la implementación real de cada capa de la topología: aprovisionamiento de las máquinas virtuales sobre Ubuntu Server, instalación y aseguramiento del motor PostgreSQL, y conexión de la aplicación web contra `contabilidad_db`.',
    },

    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · Archivo Plano vs. DBMS, Medido',
      assets: [],
      intro:
        'Las dos diferencias de la tabla anterior, comprobadas sobre la misma máquina (**PostgreSQL 18.6**, script `scripts/labs/01_archivo_vs_dbms.sh`): primero la actualización concurrente, después la búsqueda selectiva sobre 1.000.000 de filas.',
      body: [
        { t: 'h', lvl: 3, text: '1 · Dos retiros simultáneos sobre el mismo saldo' },
        {
          t: 'p',
          text: 'Dos procesos hacen exactamente lo mismo —leer el saldo, restar 100.000 y escribir el resultado— sobre un CSV de una sola fila con saldo inicial `1.000.000`:',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'Salida real del archivo plano',
          code: `-- estado inicial del archivo:
cuenta,saldo
110505,1000000

-- estado final del archivo tras DOS retiros de 100.000:
cuenta,saldo
110505,900000
   (esperado por el negocio: 800000)`,
        },
        {
          t: 'warn',
          text: '**Actualización perdida (*lost update*).** Los dos procesos leyeron `1.000.000`, los dos restaron y el segundo sobrescribió al primero: un retiro se evaporó sin error, sin log y sin forma de detectarlo después. El archivo quedó en un estado que el negocio nunca autorizó.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'El mismo par de retiros concurrentes dentro de PostgreSQL',
          code: `BEGIN;
UPDATE lab_archivo.cuenta_saldo SET saldo = saldo - 100000 WHERE cuenta = '110505';
COMMIT;        -- ejecutado por dos sesiones simultaneas

 cuenta |   saldo
--------+-----------
 110505 | 800000.00
(1 row)`,
        },
        {
          t: 'p',
          text: 'El motor serializó las dos escrituras sobre la misma fila: la segunda transacción esperó el bloqueo, releyó el valor confirmado y aplicó su resta sobre él. **Ningún retiro se perdió** y no hizo falta escribir una sola línea de lógica de bloqueo en la aplicación.',
        },
        { t: 'h', lvl: 3, text: '2 · Buscar 2.010 filas entre 1.000.000' },
        {
          t: 'p',
          text: 'La misma tabla `movimiento` exportada a CSV (35 MB) y consultada con la misma pregunta: cuántos movimientos y qué suma de débitos tiene un centro de costo para un tercero concreto.',
        },
        {
          t: 'table',
          caption: 'Resultados medidos · misma pregunta, mismos datos',
          head: ['Almacenamiento', 'Mecanismo de acceso', 'Resultado', 'Tiempo'],
          align: ['left', 'left', 'left', 'right'],
          rows: [
            [
              '**Archivo CSV (35 MB)**',
              'Recorrido secuencial completo (`awk`)',
              '`filas=2010 suma_debe=471088545.95`',
              '**215 ms**',
            ],
            [
              '**PostgreSQL**',
              '`Index Only Scan` sobre índice cubriente',
              '`filas=2010 suma_debe=471088545.95`',
              '**2,383 ms**',
            ],
          ],
        },
        {
          t: 'p',
          text: 'Las dos rutas devuelven exactamente la misma cifra, así que la comparación es limpia: el motor respondió **90 veces más rápido** sin leer el 99,8 % de los datos. La diferencia no está en el lenguaje ni en el hardware, sino en que el archivo plano no tiene ninguna estructura de acceso y el motor la mantiene por su cuenta [→ Cap. 7].',
        },
      ],
    },
  ],

  glossary: [
    {
      id: 'g-ims',
      term: 'IBM IMS',
      definition:
        '*Information Management System*, lanzado en 1968 para el programa Apolo. Referente histórico del modelo jerárquico: organiza los datos en árboles rígidos donde cada segmento depende de un único padre físico.',
    },
    {
      id: 'g-codasyl',
      term: 'CODASYL',
      definition:
        '*Conference on Data Systems Languages*, comité que estandarizó el modelo de bases de datos en red en 1969–1971. Permitía relaciones complejas mediante grafos de punteros que el programador debía recorrer manualmente.',
    },
    {
      id: 'g-optimizador',
      term: 'Optimizador de consultas',
      definition:
        'Componente interno del DBMS que toma una consulta declarativa (SQL), evalúa múltiples planes físicos equivalentes usando estadísticas de tamaño de las tablas y elige la estrategia de ejecución de menor costo estimado.',
    },
    {
      id: 'g-clausura',
      term: 'Clausura relacional',
      definition:
        'Propiedad matemática por la cual cualquier operación aplicada a una o más relaciones (filtrar, unir, proyectar) produce siempre otra relación como resultado, permitiendo componer consultas anidadas.',
    },
    {
      id: 'g-schema-on-read',
      term: 'Schema-on-read',
      definition:
        'Enfoque donde los datos se escriben en bruto sin validar su estructura; es el programa que lee el archivo quien interpreta los tipos y columnas al momento de procesarlo.',
    },
    {
      id: 'g-schema-on-write',
      term: 'Schema-on-write',
      definition:
        'Enfoque de los RDBMS donde la estructura, tipos y restricciones se definen antes de guardar datos, y el motor rechaza automáticamente cualquier escritura que no cumpla el contrato.',
    },
    {
      id: 'g-catalogo',
      term: 'Catálogo del sistema',
      definition:
        'Conjunto de tablas internas del DBMS (en PostgreSQL, el esquema `pg_catalog`) donde el motor guarda los metadatos de todas las tablas, columnas, tipos, restricciones y permisos.',
    },
    {
      id: 'g-flock',
      term: '`flock`',
      definition:
        'Llamada del sistema operativo (Linux/Unix) que coloca un candado cooperativo sobre un archivo completo. Impide que varios procesos editen distintas líneas del mismo archivo en paralelo de forma eficiente.',
    },
    {
      id: 'g-torn-write',
      term: '*Torn write* (escritura rasgada)',
      definition:
        'Corrupción física que ocurre cuando un bloque de datos solo alcanza a escribirse parcialmente en disco antes de un apagón o fallo del sistema operativo, dejando bytes viejos mezclados con bytes nuevos.',
    },
    {
      id: 'g-parquet',
      term: 'Apache Parquet',
      definition:
        'Formato de archivo binario orientado a columnas y comprimido, optimizado para leer millones de filas analíticas sin modificar registros individuales (no sirve para transacciones fila por fila).',
    },
    {
      id: 'g-oltp',
      term: 'OLTP',
      definition:
        '*Online Transaction Processing*. Cargas de trabajo caracterizadas por muchas transacciones cortas, concurrentes y precisas que leen, insertan o actualizan pocas filas a la vez (ej. bancos, contabilidad, pedidos).',
    },
    {
      id: 'g-tco',
      term: 'TCO',
      definition:
        '*Total Cost of Ownership* (Costo Total de Propiedad). Suma de licencias de software, costos de infraestructura, soporte, mantenimiento y operación durante la vida útil del sistema.',
    },
    {
      id: 'g-ddl-tx',
      term: 'DDL transaccional',
      definition:
        'Capacidad de ejecutar cambios de estructura (`CREATE TABLE`, `ALTER TABLE`, `DROP`) dentro de una transacción y revertirlos limpiamente con `ROLLBACK` si algo falla. PostgreSQL la soporta; MySQL/MariaDB hacen commit implícito.',
    },
    {
      id: 'g-vista-no-act',
      term: 'Vista no actualizable',
      definition:
        'Consulta guardada (`CREATE VIEW`) que involucra operaciones como `JOIN`, `GROUP BY` o `DISTINCT`, impidiendo que el motor deduzca de forma inequívoca qué fila de qué tabla base debe modificarse ante un `UPDATE` o `INSERT`.',
    },
    {
      id: 'g-orm',
      term: 'ORM',
      definition:
        '*Object-Relational Mapping*. Librería (como Hibernate, SQLAlchemy o Prisma) que traduce tablas relacionales a objetos en memoria del lenguaje de programación. Facilita el desarrollo inicial, pero suele acoplar el código directamente al esquema de tablas.',
    },
    {
      id: 'g-nsg',
      term: 'NSG',
      definition:
        '*Network Security Group* en Azure. Cortafuegos de capa de red que filtra tráfico entrante y saliente por subred o interfaz, definiendo exactamente qué puertos e IPs pueden comunicarse.',
    },
    {
      id: 'g-tls',
      term: 'TLS',
      definition:
        '*Transport Layer Security*. Protocolo criptográfico que cifra los datos en tránsito entre el cliente (`vm-api`) y el servidor de base de datos (`vm-db`) para evitar intercepción o manipulación en red.',
    },
  ],

  adr: {
    id: 'ADR-00',
    text: 'Adopta un RDBMS siempre que existan reglas de integridad entre entidades y escrituras concurrentes sobre un sistema de registro; selecciona el motor verificando qué restricciones del nivel conceptual puede garantizar de forma nativa en su nivel interno, y protege a los clientes exponiendo vistas o contratos estables en lugar de acoplarlos directamente a la física de las tablas.',
  },
};
