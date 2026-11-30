# ESPECIFICACIÓN MAESTRA Y CONTENIDO COMPLETO · PORTAFOLIO BASES DE DATOS I
**Autor:** Jaume Suárez · Ingeniería de Sistemas · Universidad El Bosque  
**Alcance Completo:** Bloque I (Capítulos 0–2) · Bloque II (Capítulos 3–6) · Bloque III (Capítulos 7–9)  
**Propósito:** Fuente única de verdad (reglas de interfaz, contenido íntegro, glosario de pop-ups e inventario real de activos) lista para entregarse a un agente de diseño y desarrollo web.

---

## PARTE 0 · CONTRATO PARA EL AGENTE DE DISEÑO WEB

El agente encargado de construir el sitio web debe implementar exactamente estas reglas de diseño, interacción e integridad de datos:

### 1. Estructura Global y Patrón Cuaderno Cornell
* **Perfil del autor (cabecera / barra lateral global):**
  * Nombre: `Jaume Suárez`
  * Subtítulo: `Ingeniería de Sistemas · Universidad El Bosque`
  * Avatar: `https://jau2002.github.io/porfolio-db-I/avatar.png`
* **Navegación por Bloques y Capítulos:**
  * **Bloque I · Fundamentos y Modelado:** Cap. 0 (Fundamentos), Cap. 1 (MER/EER), Cap. 2 (Reducción a Tablas).
  * **Bloque II · Teoría Relacional y Diseño Formal:** Cap. 3 (Modelo Relacional), Cap. 4 (Álgebra y Cálculo), Cap. 5 (SQL Declarativo), Cap. 6 (Normalización).
  * **Bloque III · Motor Físico y Frontera Avanzada:** Cap. 7 (Almacenamiento e Índices), Cap. 8 (Transacciones, ACID, MVCC y WAL), Cap. 9 (Invariantes de Motor y Frontera OLTP/OLAP).
* **Anatomía obligatoria de cada Capítulo (3 zonas Cornell):**
  1. **Columna Izquierda (`aside` — 25–30% en desktop, colapsable superior en móvil):** Contiene las **Preguntas y Dudas Clave** del capítulo. Cada pregunta es interactiva: al hacer clic abre un **Pop-up / Popover** con su respuesta directa y un enlace `Ir al desarrollo ↓` hacia la subsección correspondiente.
  2. **Columna Principal (`main` — 70–75% en desktop):** Contiene el desarrollo teórico profundo, ejemplos concretos, matrices comparativas y **bloques de evidencia integrados** justo debajo del concepto que ilustran.
  3. **Franja Inferior (`footer` del capítulo — 100% ancho):** Contiene la **Regla de Decisión (ADR)** que sintetiza el criterio práctico del capítulo en 2–4 líneas.

### 2. Sistema de Interacción (3 Elementos Clave)
1. **Pop-ups de Microconceptos (`{{texto visible|id-glosario}}`):**
   * Todo término envuelto en `{{...|id}}` se renderiza como texto interactivo (subrayado punteado discreto).
   * Al hacer clic (o *hover* en desktop), muestra un **pop-up** con la definición exacta registrada bajo ese `id` en la tabla **Diccionario de Pop-ups** al final de su capítulo.
   * **Regla:** No resumir ni alterar las definiciones; consumirlas literalmente desde la tabla.
2. **Pop-ups de Preguntas y Dudas Cornell (`[PREGUNTA-POPUP id="..."]`):**
   * En la columna izquierda se muestra la pregunta visible con un indicador discreto (`?`). Al pulsarla, despliega el pop-up con el contenido de `Respuesta Pop-up`.
3. **Referencias Cruzadas (`[→ Cap. X: Tema]`):**
   * Renderizar como insignia/enlace interno de navegación entre capítulos.

### 3. Reglas de Manejo de Evidencias y Activos
* **Cero invención:** El agente web **NO debe fabricar ejercicios, diagramas, métricas ni salidas SQL**. Si un apartado aparece marcado como `ESTADO: PENDIENTE_DE_EVIDENCIA`, debe renderizar únicamente la explicación teórica y dejar un contenedor reservado (o comentario de despliegue) sin simular resultados ejecutados por el autor.
* **Renderizado por formato:**
  * `.png` / `.jpg` / `.svg`: Visor con zoom (*lightbox*), pie de figura técnico y botón de apertura/descarga del archivo o PDF asociado.
  * `.drawio.html`: Embebido en `<iframe>` con `loading="lazy"` o botón "Abrir diagrama interactivo"; indicar si falta miniatura `.png`.
  * `.drawio` (sin imagen exportada): Tarjeta técnica con los detalles estructurales + botón de descarga del `.drawio`.
  * `.pdf`: Botones `Ver` (pestaña nueva) y `Descargar PDF`.
  * `MODO: COMPARADOR_LADO_A_LADO`: Componente interactivo de pestañas o vista dividida (*split-view*) para contrastar dos artefactos del mismo dominio.

### 4. Inventario Maestro Unificado de Activos (Bloques I, II y III)

| ID | Artefacto | Ruta / URL Exacta | Formato | Estado | Integrado en |
| :--- | :--- | :--- | :---: | :---: | :--- |
| `AST-00` | Avatar Jaume Suárez | `https://jau2002.github.io/porfolio-db-I/avatar.png` | PNG | LISTO | Global |
| `AST-01` | Documento Final Consolidado (Paper IEEE) | `https://jau2002.github.io/porfolio-db-I/Proyecto_Final_BD1_Documento_Final.pdf` | PDF | LISTO | Cap. 0, 1, 2, 9 |
| `AST-02` | Propuesta del Proyecto Contable | `https://jau2002.github.io/porfolio-db-I/01_Propuesta_del_Proyecto-2.pdf` | PDF | LISTO | Cap. 0 |
| `AST-03` | Supuestos y Restricciones (S-01 a S-37) | `https://jau2002.github.io/porfolio-db-I/02_Documento_de_Supuestos-2.pdf` | PDF | LISTO | Cap. 0, 2, 9 |
| `AST-04` | Análisis de Selección de SO (Ubuntu 26.04 LTS) | `https://jau2002.github.io/porfolio-db-I/01_Analisis_Seleccion_Sistema_Operativo.pdf` | PDF | LISTO | Cap. 0 |
| `AST-05` | Análisis de Selección de RDBMS (PostgreSQL) | `https://jau2002.github.io/porfolio-db-I/03_Analisis_Seleccion_RDBMS-2.pdf` | PDF | LISTO | Cap. 0, 7, 8, 9 |
| `AST-06` | Topología 3 Capas en Azure (Versión Actualizada) | `/arquitectura.jpg` *(subir archivo `arquitectura.jpg` a `public/`)* | JPG | LISTO (LOCAL) | Cap. 0, 9 |
| `AST-07` | Taller Automotriz (MER + ISA + Recursiva M:N) | `https://jau2002.github.io/porfolio-db-I/ejercicio_1.drawio.html` | HTML | FALTA PNG | Cap. 1, 2 |
| `AST-08` | Consultoría y Contratos (Débil EX + Rec. 1:1) | `https://jau2002.github.io/porfolio-db-I/ejecicio_4.drawio.png` · HTML (`https://jau2002.github.io/porfolio-db-I/ejecicio_4.drawio.html`) | PNG + HTML | LISTO | Cap. 1 |
| `AST-09` | Clínica Veterinaria (Atributos y revisión) | `https://jau2002.github.io/porfolio-db-I/quiz.drawio.png` | PNG | LISTO | Cap. 1 |
| `AST-10` | Vehículos y Reparaciones (1:N + M:N + SQL) | `https://jau2002.github.io/porfolio-db-I/quiz-uno.drawio.png` + código SQL módulo 04 | PNG + SQL | LISTO | Cap. 1, 2, 3, 5 |
| `AST-11` | Préstamo Institucional (Agregación + Débil ID) | `https://jau2002.github.io/porfolio-db-I/quiz_dos.drawio.png` | PNG | LISTO | Cap. 1 |
| `AST-12` | Logística Marítima (Agregación + Débil + ISA) | `https://jau2002.github.io/porfolio-db-I/taller.drawio` | DRAWIO | FALTA PNG | Cap. 1, 2 |
| `AST-13` | Campeonato Universitario de Fútbol (Granularidad) | `https://jau2002.github.io/porfolio-db-I/Furvo.drawio` | DRAWIO | FALTA PNG | Cap. 1 |
| `AST-14` | Proyecto Contable · MER Peter Chen Fiel (Versión Actualizada) | `/mer_contable_peter_chen.jpg` *(renombrar `WhatsApp Image 2026-11-10 at 17.56.29.jpeg` en `public/`)* · PDF (`https://jau2002.github.io/porfolio-db-I/03_Modelo_ER_Peter_Chen.pdf`) | JPG + PDF | LISTO (LOCAL) | Cap. 1 |
| `AST-15` | Proyecto Contable · Análisis EER (Descarte) | `https://jau2002.github.io/porfolio-db-I/04_Modelo_ER_Extendido.pdf` | PDF | LISTO | Cap. 1 |
| `AST-16` | Proyecto Contable · Conceptual Crow's Foot | `https://jau2002.github.io/porfolio-db-I/05_Modelo_ER_Crows_Foot.pdf` | PDF | LISTO | Cap. 1 |
| `AST-17` | Proyecto Contable · Relacional 3FN | `https://jau2002.github.io/porfolio-db-I/proy_relacional_3fn.svg` · PDF (`https://jau2002.github.io/porfolio-db-I/06_Modelo_Relacional_Crows_Foot.pdf`) | SVG + PDF | LISTO | Cap. 2, 3, 7, 9 |
| `AST-18` | Proyecto Contable · Diccionario de Datos PG | `https://jau2002.github.io/porfolio-db-I/07_Diccionario_de_Datos.pdf` | PDF | LISTO | Cap. 2, 3, 7 |
| `AST-19` | 51 Sentencias Álgebra Relacional y SQL | `https://jau2002.github.io/porfolio-db-I/08_Algebra_Relacional.pdf` | PDF + SQL | LISTO | Cap. 3, 4, 5 |
| `AST-20` | Taller Normalización Grupo DataBikers (Hospitalización, Pedidos, Empleados) | `https://jau2002.github.io/porfolio-db-I/Taller%20Normalizaci%C3%B3n_BD1%20Grupo%20DataBikers.pdf` | PDF | LISTO | Cap. 6 |
| `AST-21` | Taller Normalización Avanzado (Envíos 43 atr. y Alquileres 14 DF) | `https://jau2002.github.io/porfolio-db-I/taller_normalizacion_avanzado_JaumeSuarez.pdf` | PDF | LISTO | Cap. 6 |

---
---

# BLOQUE I · FUNDAMENTOS, MODELADO CONCEPTUAL Y TRADUCCIÓN ESTRUCTURAL

---

## CAPÍTULO 0 · Fundamentos del Paradigma Relacional y Arquitectura de Capas

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q0-1" ancla="#sec-0-1"]** ¿Qué problema concreto tenían los modelos de datos anteriores al paper de Codd (1970)?
  * **Respuesta Pop-up:** Los sistemas previos (jerárquicos y en red) obligaban a programar rutas físicas de navegación usando punteros en disco. Si cambiaba el orden físico de un archivo o se eliminaba un índice, los programas dejaban de funcionar. Codd desacopló la consulta lógica del almacenamiento físico usando conjuntos y valores de claves.
* **[PREGUNTA-POPUP id="q0-2" ancla="#sec-0-2"]** Si ya existen archivos CSV, JSON o binarios rápidos, ¿por qué pagar el costo de un DBMS?
  * **Respuesta Pop-up:** El sistema operativo no garantiza validación de estructura al escribir, ni integridad entre archivos relacionados, ni escrituras seguras cuando varios usuarios modifican el mismo dato al tiempo, ni recuperación completa tras un corte eléctrico. Un DBMS provee esas cuatro garantías de forma centralizada.
* **[PREGUNTA-POPUP id="q0-3" ancla="#sec-0-2"]** ¿Cuándo sí conviene guardar datos en archivos en lugar de un RDBMS?
  * **Respuesta Pop-up:** Cuando los datos son inmutables y pesados (videos, PDFs, imágenes) o volúmenes analíticos históricos masivos que solo se leen en lote (como archivos columnares Parquet en un Data Lake). En esos casos se guarda el archivo en almacenamiento de objetos y sus metadatos transaccionales en la base de datos.
* **[PREGUNTA-POPUP id="q0-4" ancla="#sec-0-3"]** ¿Por qué la independencia física casi siempre funciona bien, pero la independencia lógica suele romperse en proyectos reales?
  * **Respuesta Pop-up:** Cambiar un índice o mover un disco no altera el resultado lógico de una consulta. En cambio, refactorizar tablas (dividir una tabla en dos) exige vistas complejas que muchas veces no admiten `INSERT`/`UPDATE` automáticos, y los ORMs suelen acoplar el código directamente a las tablas base saltándose la capa de vistas.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 0.1 El Paper de Codd (1970): Del Acceso Navegacional a la Teoría de Conjuntos {#sec-0-1}

En junio de 1970, Edgar F. Codd publicó *A Relational Model of Data for Large Shared Data Banks*. Hasta ese momento, las bases de datos empresariales operaban bajo dos paradigmas que ataban el código de la aplicación a la distribución física de los bytes en el disco:

* **Modelo jerárquico (ej. {{IBM IMS|g-ims}}):** Organizaba los registros en árboles estrictos padre-hijo. Un registro hijo solo podía tener un padre físico; representar relaciones de muchos a muchos obligaba a duplicar datos o crear punteros lógicos manuales.
* **Modelo en red (estándar {{CODASYL|g-codasyl}}):** Permitía que un registro tuviera múltiples padres formando grafos, pero para leer un dato el programador debía recorrer explícitamente cadenas de punteros registro por registro mediante instrucciones procedurales (`FIND FIRST`, `FIND NEXT WITHIN SET`).

Ambos enfoques producían **tres formas de fragilidad** que paralizaban el mantenimiento:
1. **Dependencia de ordenamiento:** Los programas asumían en qué orden físico estaban grabados los registros en disco o cinta para recorrerlos.
2. **Dependencia de indexación:** El código invocaba por nombre el índice físico que quería usar; si el administrador eliminaba o cambiaba ese índice, el programa fallaba.
3. **Dependencia de rutas de acceso:** Una estructura pensada para navegar `PROVEEDOR → PIEZA` hacía extremadamente costosa la consulta inversa `PIEZA → PROVEEDOR`.

Codd resolvió estas tres dependencias formulando un modelo basado en **teoría matemática de conjuntos**:

* **Dominio ($D$):** Conjunto de valores atómicos permitidos para un atributo (ej. números enteros positivos, códigos de moneda ISO de 3 letras).
* **Producto cartesiano y Relación ($R$):** Dados $n$ dominios $D_1, D_2, \dots, D_n$ (que pueden repetirse), una relación es un subconjunto finito de su producto cartesiano: $R \subseteq D_1 \times D_2 \times \dots \times D_n$. Cada fila es una **$n$-tupla** y el número de columnas $n$ es el **grado** de la relación.
* **Conexión por valor, nunca por puntero:** No existen direcciones de memoria ni punteros visibles para el usuario. Dos entidades se vinculan exclusivamente porque comparten un valor igual en sus columnas clave.
* **Acceso declarativo:** El programa indica *qué* subconjunto de datos cumple una condición lógica; el {{optimizador de consultas|g-optimizador}} del motor decide en tiempo de ejecución qué ruta física tomar.
* **{{Clausura relacional|g-clausura}}:** Toda operación entre relaciones produce otra relación. Esto permite encadenar filtros, uniones y vistas indefinidamente sin salir del modelo.

---

#### 0.2 Sistemas de Archivos vs. DBMS: Qué Garantiza el Motor {#sec-0-2}

Antes de elegir almacenamiento conviene entender qué problemas reales resuelve un **Sistema Gestor de Bases de Datos (DBMS)** que el sistema de archivos del sistema operativo deja sin resolver:

| Dimensión Técnica | Sistema de Archivos (OS Filesystem) | DBMS Relacional (ej. PostgreSQL) |
| :--- | :--- | :--- |
| **Control de estructura** | Opera bajo {{Schema-on-read|g-schema-on-read}}: el archivo acepta cualquier secuencia de bytes; si un programa escribe texto donde otro espera un número, el fallo aparece al leer. | Opera bajo {{Schema-on-write|g-schema-on-write}}: el {{catálogo del sistema|g-catalogo}} valida tipos de datos, obligatoriedad y reglas antes de confirmar cualquier escritura. |
| **Integridad entre datos** | Si dos archivos representan `clientes.csv` y `pedidos.csv`, nada impide borrar un cliente dejando pedidos huérfanos salvo que cada aplicación lo programe por separado. | Centralizada y atómica en el motor: si una regla declarada no se cumple, la escritura es rechazada sin importar qué aplicación la envió. |
| **Acceso concurrente** | Solo ofrece bloqueos gruesos como {{flock|g-flock}} (bloquea el archivo entero, frenando a los demás) o se expone a que dos escrituras simultáneas se sobrescriban entre sí. | Permite que múltiples sesiones lean y modifiquen filas distintas simultáneamente con aislamiento formal `[→ Cap. 8: Concurrencia y Aislamiento]`. |
| **Resistencia a fallos** | Un corte eléctrico a mitad de una escritura puede producir un {{torn write|g-torn-write}}, dejando el archivo truncado o corrupto. | Registra cada cambio primero en una bitácora secuencial antes de alterar los archivos de datos (`WAL`), asegurando atomicidad y recuperación tras un reinicio `[→ Cap. 8: Durabilidad y WAL]`. |
| **Búsqueda selectiva** | Leer un registro específico exige recorrer el archivo secuencialmente ($O(N)$), salvo que el programador construya y mantenga sus propios archivos índice. | Mantiene estructuras de acceso en disco de forma automática para localizar registros en tiempo logarítmico `[→ Cap. 7: Almacenamiento e Índices]`. |
| **Escenario óptimo** | Archivos binarios grandes e inmutables (imágenes, PDFs, videos) o volúmenes analíticos históricos en formatos columnares como {{Apache Parquet|g-parquet}}. | Sistemas de registro mutables ({{OLTP|g-oltp}}): contabilidad, inventarios, reservas, identidad y cualquier dominio con reglas estrictas entre entidades. |

##### Evidencia Integrada · Selección Técnica del Motor y del Sistema Operativo (Proyecto Contable)
La elección entre alternativas de almacenamiento y motores se fundamenta en qué garantías del nivel físico necesita el dominio. En el proyecto contable se realizó una evaluación formal bajo restricción de {{TCO|g-tco}} igual a `$0 COP`:

* **Documentos verificados:**
  * Análisis de Selección de RDBMS (`AST-05`): [Ver / Descargar PDF](https://jau2002.github.io/porfolio-db-I/03_Analisis_Seleccion_RDBMS-2.pdf)
  * Análisis de Selección de Sistema Operativo (`AST-04`): [Ver / Descargar PDF](https://jau2002.github.io/porfolio-db-I/01_Analisis_Seleccion_Sistema_Operativo.pdf)

| Capa Evaluada | Alternativa Seleccionada | Alternativas Descartadas | Justificación Técnica Directa |
| :--- | :--- | :--- | :--- |
| **Motor RDBMS (`vm-db`)** | **PostgreSQL 16 / 17** | Oracle DB 23ai Free (tope físico: 2 CPU, 2 GB RAM, 12 GB datos), MySQL Community, MariaDB Community | Sin límites artificiales de hardware; soporta {{DDL transaccional|g-ddl-tx}}, aritmética decimal exacta `NUMERIC(20,2)`, restricciones de exclusión temporal para impedir traslape de periodos `[→ Cap. 7]` y validaciones diferibles al cierre de transacción `[→ Cap. 9]`. |
| **Sistema Operativo (3 VMs)** | **Ubuntu Server 26.04 LTS** | RHEL y SLES (licenciamiento pago por hora), Oracle Linux, Rocky/AlmaLinux, Debian | Imagen oficial en Azure sin costo de licencia de SO, 5 años de actualizaciones de seguridad LTS y repositorios nativos actualizados para PostgreSQL y Python. |

---

#### 0.3 Arquitectura de Tres Esquemas (ANSI/SPARC) e Independencia de Datos {#sec-0-3}

En 1975, el comité ANSI/X3/SPARC propuso dividir un sistema de bases de datos en **tres niveles de abstracción** para permitir que la base de datos evolucione en disco y en estructura lógica sin obligar a reescribir todas las aplicaciones que la consumen.

```text
+-----------------------------------------------------------------------------+
|  NIVEL EXTERNO (Vistas / Subesquemas por consumidor)                        |
|  Lo que cada usuario o aplicación ve (ej. reportes financieros, consultas   |
|  específicas de una API). Oculta tablas internas irrelevantes o sensibles.  |
+-----------------------------------------------------------------------------+
                    ▲                                   │
                    │  Mapeo Externo ↔ Conceptual       │
                    │  (INDEPENDENCIA LÓGICA DE DATOS)  │
                    ▼                                   │
+-----------------------------------------------------------------------------+
|  NIVEL CONCEPTUAL (Esquema Lógico Global)                                   |
|  Describe TODAS las entidades, tipos de datos, relaciones y restricciones   |
|  del dominio completo, sin detallar cómo se guardan los bytes en disco.     |
+-----------------------------------------------------------------------------+
                    ▲                                   │
                    │  Mapeo Conceptual ↔ Interno       │
                    │  (INDEPENDENCIA FÍSICA DE DATOS)  │
                    ▼                                   │
+-----------------------------------------------------------------------------+
|  NIVEL INTERNO (Almacenamiento Físico)                                      |
|  Organización real en disco: páginas de almacenamiento, estructuras de      |
|  índices, compresión, particiones físicas y ubicación en volúmenes.         |
+-----------------------------------------------------------------------------+
```

##### Independencia Física de Datos
Es la capacidad de modificar el **nivel interno** (agregar o quitar un índice, reorganizar el almacenamiento físico en otro disco, particionar una tabla grande) sin alterar el esquema conceptual ni modificar las consultas SQL de las aplicaciones. Los RDBMS cumplen esta propiedad con alta solidez: el resultado lógico no cambia, únicamente varía la latencia y el consumo de recursos.

##### Independencia Lógica de Datos
Es la capacidad de modificar el **nivel conceptual** (dividir una tabla en dos, renombrar columnas, agregar atributos nuevos) sin que los programas conectados al **nivel externo** (vistas) dejen de funcionar. En producción es más frágil por dos motivos:
1. **{{Vistas no actualizables|g-vista-no-act}}:** Si se divide una tabla en dos y se crea una vista con `JOIN` para compatibilidad, las lecturas (`SELECT`) siguen funcionando, pero las escrituras (`INSERT`/`UPDATE`/`DELETE`) fallan salvo que se programen reglas explícitas para redirigir cada modificación.
2. **Acoplamiento vía {{ORM|g-orm}}:** Muchos sistemas mapean clases directamente contra las tablas del nivel conceptual, omitiendo el nivel externo y rompiéndose ante refactorizaciones estructurales.

##### Evidencia Integrada · Separación de Capas y Diseño Transaccional en el Proyecto Contable
En el proyecto contable (12 entidades, 15 requerimientos funcionales y 37 supuestos formales), los principios de niveles de abstracción y aislamiento se aplican en dos frentes concretos:

1. **Nivel Conceptual vs. Nivel Externo (Supuesto S-07 y Cierre Transaccional):**
   * El esquema conceptual almacena los hechos contables atómicos en `asiento` (cabecera en estado `BORRADOR` o `CONTABILIZADO`, tipificado en `APERTURA`, `DIARIO`, `AJUSTE`, `CIERRE`) y `movimiento` (`debe` y `haber` exactos).
   * Por el **Supuesto S-07**, no se almacenan saldos acumulados mutables en `plan_cuenta`; el *Balance General* y el *Estado de Resultados* se derivan dinámicamente como proyecciones de consulta sobre `movimiento` (nivel externo).
   * Cuando un periodo finaliza, el resumen contable formal sí está contemplado de manera transaccional mediante la tabla `cierre_periodo` (relación `1:1` con `periodo_contable`), que registra la utilidad neta trasladada al patrimonio vinculada a su asiento contable de `CIERRE` (`id_asiento_cierre`), preservando trazabilidad completa sin romper la partida doble.
   * **Documentos:** [Propuesta del Proyecto (`AST-02`)](https://jau2002.github.io/porfolio-db-I/01_Propuesta_del_Proyecto-2.pdf) · [Supuestos S-01 a S-37 (`AST-03`)](https://jau2002.github.io/porfolio-db-I/02_Documento_de_Supuestos-2.pdf) · [Paper Consolidado IEEE (`AST-01`)](https://jau2002.github.io/porfolio-db-I/Proyecto_Final_BD1_Documento_Final.pdf)

2. **Frontera Física de Despliegue (Topología 3 Capas en Microsoft Azure — `AST-06`):**
   * **Diagrama (`AST-06`):** ![Topología de Tres Capas, Azure Bastion y NAT Gateway en Microsoft Azure](/arquitectura.jpg)
   * **Detalle de aislamiento verificado:** La red virtual segmenta completamente el tráfico de aplicación respecto al tráfico administrativo SSH. El acceso administrativo a las tres máquinas virtuales (`vm-web`, `vm-api`, `vm-db`) se canaliza exclusivamente a través de **Azure Bastion** (en su propia subred con {{NSG|g-nsg}}). Las capas operativas se dividen en tres subredes con NSG independientes (`snet-web` con Angular + Nginx, `snet-app` con FastAPI y `snet-data` con PostgreSQL aislado sin IP pública, aceptando solo conexiones cifradas por {{TLS|g-tls}} desde la subred de aplicación), apoyadas por resolución de **DNS privado** interno y un **NAT Gateway** con IP pública dedicada para que `vm-api` y `vm-db` descarguen actualizaciones salientes sin exponerse a tráfico entrante.

> **`ESTADO: RESUELTO` (Cap. 0):** Laboratorio ejecutado en `scripts/labs/01_archivo_vs_dbms.sh` sobre PostgreSQL 18.6: actualización perdida real en un CSV (900.000 en lugar de 800.000) frente a los mismos dos retiros concurrentes resueltos por el motor, y búsqueda selectiva de 2.010 filas entre 1.000.000 (215 ms recorriendo el CSV de 35 MB contra 2,383 ms con índice cubriente).

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 0]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-ims` | IBM IMS | *Information Management System*, lanzado en 1968 para el programa Apolo. Referente histórico del modelo jerárquico: organiza los datos en árboles rígidos donde cada segmento depende de un único padre físico. |
| `g-codasyl` | CODASYL | *Conference on Data Systems Languages*, comité que estandarizó el modelo de bases de datos en red en 1969–1971. Permitía relaciones complejas mediante grafos de punteros que el programador debía recorrer manualmente. |
| `g-optimizador` | Optimizador de consultas | Componente interno del DBMS que toma una consulta declarativa (SQL), evalúa múltiples planes físicos equivalentes usando estadísticas de tamaño de las tablas y elige la estrategia de ejecución de menor costo estimado. |
| `g-clausura` | Clausura relacional | Propiedad matemática por la cual cualquier operación aplicada a una o más relaciones (filtrar, unir, proyectar) produce siempre otra relación como resultado, permitiendo componer consultas anidadas. |
| `g-schema-on-read` | Schema-on-read | Enfoque donde los datos se escriben en bruto sin validar su estructura; es el programa que lee el archivo quien interpreta los tipos y columnas al momento de procesarlo. |
| `g-schema-on-write` | Schema-on-write | Enfoque de los RDBMS donde la estructura, tipos y restricciones se definen antes de guardar datos, y el motor rechaza automáticamente cualquier escritura que no cumpla el contrato. |
| `g-catalogo` | Catálogo del sistema | Conjunto de tablas internas del DBMS (en PostgreSQL, el esquema `pg_catalog`) donde el motor guarda los metadatos de todas las tablas, columnas, tipos, restricciones y permisos. |
| `g-flock` | `flock` | Llamada del sistema operativo (Linux/Unix) que coloca un candado cooperativo sobre un archivo completo. Impide que varios procesos editen distintas líneas del mismo archivo en paralelo de forma eficiente. |
| `g-torn-write` | *Torn write* (escritura rasgada) | Corrupción física que ocurre cuando un bloque de datos solo alcanza a escribirse parcialmente en disco antes de un apagón o fallo del sistema operativo, dejando bytes viejos mezclados con bytes nuevos. |
| `g-parquet` | Apache Parquet | Formato de archivo binario orientado a columnas y comprimido, optimizado para leer millones de filas analíticas sin modificar registros individuales (no sirve para transacciones fila por fila). |
| `g-oltp` | OLTP | *Online Transaction Processing*. Cargas de trabajo caracterizadas por muchas transacciones cortas, concurrentes y precisas que leen, insertan o actualizan pocas filas a la vez (ej. bancos, contabilidad, pedidos). |
| `g-tco` | TCO | *Total Cost of Ownership* (Costo Total de Propiedad). Suma de licencias de software, costos de infraestructura, soporte, mantenimiento y operación durante la vida útil del sistema. |
| `g-ddl-tx` | DDL transaccional | Capacidad de ejecutar cambios de estructura (`CREATE TABLE`, `ALTER TABLE`, `DROP`) dentro de una transacción y revertirlos limpiamente con `ROLLBACK` si algo falla. PostgreSQL la soporta; MySQL/MariaDB hacen commit implícito. |
| `g-vista-no-act` | Vista no actualizable | Consulta guardada (`CREATE VIEW`) que involucra operaciones como `JOIN`, `GROUP BY` o `DISTINCT`, impidiendo que el motor deduzca de forma inequívoca qué fila de qué tabla base debe modificarse ante un `UPDATE` o `INSERT`. |
| `g-orm` | ORM | *Object-Relational Mapping*. Librería (como Hibernate, SQLAlchemy o Prisma) que traduce tablas relacionales a objetos en memoria del lenguaje de programación. Facilita el desarrollo inicial, pero suele acoplar el código directamente al esquema de tablas. |
| `g-nsg` | NSG | *Network Security Group* en Azure. Cortafuegos de capa de red que filtra tráfico entrante y saliente por subred o interfaz, definiendo exactamente qué puertos e IPs pueden comunicarse. |
| `g-tls` | TLS | *Transport Layer Security*. Protocolo criptográfico que cifra los datos en tránsito entre el cliente (`vm-api`) y el servidor de base de datos (`vm-db`) para evitar intercepción o manipulación en red. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-00)]
> **ADR-00:** Adopta un RDBMS siempre que existan reglas de integridad entre entidades y escrituras concurrentes sobre un sistema de registro; selecciona el motor verificando qué restricciones del nivel conceptual puede garantizar de forma nativa en su nivel interno, y protege a los clientes exponiendo vistas o contratos estables en lugar de acoplarlos directamente a la física de las tablas.

---
---

## CAPÍTULO 1 · Modelado Conceptual Libre de Ambigüedades (MER / EER)

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q1-1" ancla="#sec-1-1"]** ¿Cómo puede un diagrama ER que parece bien dibujado producir resultados duplicados o perder datos al consultarlo?
  * **Respuesta Pop-up:** Por dos fallos estructurales llamados *Fan Trap* (dos relaciones `1:N` salen de una misma entidad central impidiendo saber qué instancia de un lado corresponde a cuál del otro) y *Chasm Trap* (una cadena de relaciones tiene un eslabón opcional `0..1` que rompe el camino y deja filas invisibles).
* **[PREGUNTA-POPUP id="q1-2" ancla="#sec-1-2"]** ¿Qué diferencia práctica hay entre una entidad débil por existencia (`EX`) y una débil por identificación (`ID`)?
  * **Respuesta Pop-up:** En la débil por existencia (`EX`), el registro no puede vivir sin su entidad padre, pero tiene un identificador único propio global. En la débil por identificación (`ID`), ni siquiera puede identificarse por sí sola: su clave requiere concatenar la clave del padre con un discriminador local.
* **[PREGUNTA-POPUP id="q1-3" ancla="#sec-1-2"]** ¿Por qué existe la "agregación" en el MER si ya existen las relaciones ternarias?
  * **Respuesta Pop-up:** En el MER clásico no puedes trazar una línea desde un rombo (relación) hacia otro rombo. La agregación encapsula una relación completa como si fuera una entidad superior para vincularla con otro proceso sin forzar una relación ternaria simétrica que distorsionaría las cardinalidades.
* **[PREGUNTA-POPUP id="q1-4" ancla="#sec-1-3"]** ¿Cuándo vale la pena crear una jerarquía de especialización (`ISA`) y cuándo es mejor evitarla?
  * **Respuesta Pop-up:** Solo se justifica cuando los subtipos tienen atributos propios significativos o participan en relaciones exclusivas. Si los subtipos solo cambian de etiqueta pero comparten exactamente los mismos atributos y relaciones, usar herencia complica el modelo sin necesidad; basta una tabla catálogo.
* **[PREGUNTA-POPUP id="q1-5" ancla="#sec-1-4"]** ¿Por qué se confunden tanto las cardinalidades `(min, max)` en Peter Chen frente a Crow's Foot?
  * **Respuesta Pop-up:** Porque existen dos convenciones opuestas de lectura en Chen (*look-across* vs. *look-here*, donde el `(1,N)` se escribe en lados invertidos según el libro). Crow's Foot elimina esa ambigüedad dibujando los símbolos de cardinalidad y opcionalidad siempre pegados al extremo de la entidad correspondiente.
* **[PREGUNTA-POPUP id="q1-6" ancla="#sec-1-5"]** ¿Qué problema genera guardar un dato de un dueño dentro de la entidad mascota o un conteo dentro de un partido?
  * **Respuesta Pop-up:** Poner atributos de una entidad en otra crea duplicación (si el dueño tiene 3 mascotas y cambia de teléfono, hay que editar 3 registros). Guardar un conteo en lugar de un evento impide responder preguntas más finas (como qué jugador exacto recibió una tarjeta).

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 1.1 Trampas de Conexión Estructurales (*Connection Traps*) {#sec-1-1}

Un modelo conceptual puede cumplir todas las reglas sintácticas del diagrama y, aun así, ser incapaz de responder preguntas reales del negocio. Estas fallas ocurren cuando la topología de las relaciones no captura la dependencia exacta entre entidades.

##### A. Trampa de Abanico (*Fan Trap*)
Se produce cuando una entidad central actúa como el extremo `1` de **dos o más relaciones `1:N` que divergen en abanico**, omitiendo el vínculo directo que existe en la realidad entre las entidades de los extremos.

```text
MODELO CON FAN TRAP:
[ DEPARTAMENTO ] N >──── 1 [ DIVISION ] 1 ────< N [ EMPLEADO ]
```

**Por qué falla con datos concretos:** Supón que la `División Tecnología` tiene 2 departamentos (`Infraestructura`, `Datos`) y 2 empleados (`Ana`, `Luis`). El modelo sabe que ambos departamentos y ambos empleados pertenecen a `División Tecnología`, pero **no guarda a qué departamento pertenece Ana**. Al intentar unir las tres entidades a través de `DIVISION`, el resultado cruza todos contra todos:

| División | Departamento | Empleado | ¿Realidad? |
| :--- | :--- | :--- | :--- |
| Tecnología | Infraestructura | Ana | Ambiguo |
| Tecnología | Infraestructura | Luis | Ambiguo |
| Tecnología | Datos | Ana | Ambiguo |
| Tecnología | Datos | Luis | Ambiguo |

**Resolución estructural:** Reconstruir la cadena de pertenencia real eliminando el abanico:
```text
MODELO CORREGIDO:
[ DIVISION ] 1 ────< N [ DEPARTAMENTO ] 1 ────< N [ EMPLEADO ]
```

##### B. Trampa de Abismo (*Chasm Trap*)
Se produce cuando existe una ruta aparente entre dos entidades pasando por una entidad intermedia, pero **al menos una de las relaciones en el camino tiene {{participación parcial|g-participacion-parcial}} (opcionalidad `0`)**.

```text
MODELO CON CHASM TRAP:
[ SUCURSAL ] 1 ────< 0..N [ EMPLEADO ] 0..1 ────< 0..N [ PROPIEDAD ]
```

**Por qué falla con datos concretos:** Si `Sucursal Norte` administra 3 propiedades (`P1`, `P2`, `P3`) y `P3` todavía no tiene empleado asignado, cualquier consulta que recorra `SUCURSAL → EMPLEADO → PROPIEDAD` **pierde silenciosamente `P3`** en el eslabón vacío.

**Resolución estructural:** Agregar la relación directa faltante entre `SUCURSAL` y `PROPIEDAD` con participación obligatoria (`1..1` desde `PROPIEDAD`), manteniendo la relación opcional con `EMPLEADO` solo para la asignación operativa:

```text
MODELO CORREGIDO:
[ SUCURSAL ] 1 ────< 0..N [ EMPLEADO ] 0..1 ────< 0..N [ PROPIEDAD ]
     1                                                       ▲
     └────────────────────────── 1..1 ───────────────────────┘
                       (administra directamente)
```

> **`ESTADO: RESUELTO` (HUECO #1 — DIAGRAMACIÓN):** Integrados los diagramas propios `fan_trap.png` / `fan-trap_corregido.png` (`AST-22`, `AST-23`) y `chasm-trap.png` / `chasm-trap-corregido.png` (`AST-24`, `AST-25`) como caso *Antes / Después* en §1.1.

---

#### 1.2 Constructores Fundamentales y Avanzados del MER {#sec-1-2}

##### A. Clasificación Semántica de Atributos
* **Simples vs. Compuestos:** Un atributo simple es indivisible (`placa`, `nit`). Un atributo compuesto agrupa subpartes con significado propio (`nombre_completo` → `nombres`, `apellidos`).
* **Monovaluados vs. Multivaluados:** Un atributo monovaluado toma un único valor por instancia (`fecha_nacimiento`). Uno multivaluado admite múltiples valores simultáneos (`teléfonos`, `correos`, `especialidades`, `proveedores`).
* **Almacenados vs. Derivados:** Un atributo derivado resulta de calcular otros atributos o la fecha actual (`edad`, `antiguedad`, `costo_total`, `mora`). Identificarlo en el MER evita persistir copias que quedan obsoletas.

##### B. Entidades Débiles: Existencia (`EX`) vs. Identificación (`ID`)
1. **Débil por Existencia (`EX`):** Su ciclo de vida depende del padre, pero posee una clave propia que la identifica globalmente.
2. **Débil por Identificación (`ID`):** Además de depender en existencia, su identidad única requiere combinar la clave de la entidad propietaria con un **{{discriminador parcial|g-discriminador-parcial}}**.

##### C. Relaciones Recursivas (Unarias) y Roles
Una entidad se asocia consigo misma. Exigen etiquetar explícitamente los **roles** en ambos extremos para desambiguar la dirección de la relación (`1:1`, `1:N` o `M:N`).

##### D. Agregación
Encapsula una relación (junto con sus entidades participantes) como una entidad de orden superior para poder relacionarla con otro proceso sin forzar una relación ternaria simétrica artificial.

##### Evidencias Integradas · Patrones MER Aplicados en el Semestre

1. **Entidad Débil por Existencia (`EX`) y Recursiva `1:1` — Consultoría por Contratos (`AST-08`):**
   * **Visual:** ![Modelo Consultoría, Contratos y Equipos de Proyecto](https://jau2002.github.io/porfolio-db-I/ejecicio_4.drawio.png) · [Abrir modelo interactivo](https://jau2002.github.io/porfolio-db-I/ejecicio_4.drawio.html)
   * **Detalle:** `CLIENTE` (*nit*, *nombre_empresa*, *dirección*, multivaluado *teléfonos*) suscribe `CONTRATO` asociado a `SERVICIO` (*id_servicio*, *nombre_servicio*, *costo_interno*). `EQUIPO_PROYECTO` es débil por existencia (`EX`) respecto a `SERVICIO`. `GERENTE_PROYECTO` participa en equipos (`M:N`), tiene derivado `sueldo_recomendado_rango` y relación recursiva `1:1` `requiere` con roles *supervisa* y *es_superior_de*.

2. **Entidad Débil por Identificación (`ID`), Agregación y Reemplazo `1:1` — Préstamo Institucional (`AST-11`):**
   * **Visual:** ![Modelo Préstamo Institucional de Equipos y Almacén](https://jau2002.github.io/porfolio-db-I/quiz_dos.drawio.png)
   * **Detalle:** `EQUIPO` (*referencia*, *nombre*, *año_lanzamiento*, multivaluado *proveedores*) se identifica mediante `poseer (ID)` con `ALMACEN` (*consecutivo*, *estado*), mantiene la recursiva `1:1` `remplazar` (*es_remplazada* / *se_remplaza*) y se conecta por agregación en `prestar` con `USUARIO` (*codigo_institucional*, *dependencia*, compuesto *nombre_completo*), registrando `fecha_salida`, `fecha_devolucion` y el derivado `mora`.

3. **Integración Múltiple (Agregación `deposita`, Débiles y Recursividad) — Logística Marítima (`AST-12`):**
   * **Fuente:** [Descargar modelo Draw.io (`taller.drawio`)](https://jau2002.github.io/porfolio-db-I/taller.drawio) *(exportación `.png` pendiente).*
   * **Detalle:** Tráfico marítimo (`SERVICIO`, `BUQUE` con derivado `antiguedad`, `CERTIFICADO`, entidad débil `RECALADA`), agregación operativa `deposita` (`IMPORTADOR`, entidad débil `CORREO`, turnos `IMP_REC`, `BODEGA`) y `OPERARIO` con recursiva `supervisar` y jerarquía ISA.

---

#### 1.3 Modelado Entidad-Relación Extendido (EER): Especialización y Generalización (ISA) {#sec-1-3}

Una jerarquía `ISA` factoriza lo común en un **supertipo** y delega atributos propios o relaciones exclusivas a los **subtipos**. Toda jerarquía `ISA` debe declarar dos restricciones independientes:

| Restricción | Opciones | Definición Formal | Cuándo aplica |
| :--- | :--- | :--- | :--- |
| **Disjunción** | **Disjunta (`d`)** | Una instancia del supertipo pertenece **como máximo a un** subtipo. | Categorías excluyentes (`ACEITE` vs. `BATERIA`). |
| | **Solapada (`o`)** | Una instancia puede pertenecer **simultáneamente a dos o más** subtipos. | Roles acumulables (`GRUERO` y `ESTIBADOR`). |
| **Completitud** | **Total (doble línea)** | Toda instancia del supertipo **debe** pertenecer al menos a un subtipo. | Supertipo abstracto sin instancias genéricas. |
| | **Parcial (línea simple)** | Pueden existir instancias que **no pertenecen** a ningún subtipo. | Existen instancias base sin especialización. |

* **Criterio de pertenencia:** Puede ser **definido por atributo/predicado** (un discriminador determina el subtipo) o **definido por el usuario** (asignación manual).

##### Evidencias Integradas · Cuándo SÍ usar ISA y Cuándo Descartarlo

1. **Cuándo SÍ usar ISA · Atributos físicos incompatibles — Taller Automotriz (`AST-07`) y Terminal Portuaria (`AST-12`):**
   * **Taller Automotriz (`AST-07`):** [Abrir modelo interactivo (`ejercicio_1.drawio.html`)](https://jau2002.github.io/porfolio-db-I/ejercicio_1.drawio.html) *(exportación `.png` pendiente).* `COMPONENTE` se especializa en `ACEITE` (*densidad*), `FILTRO` (*tipo*), `BATERIA` (*amperaje, voltaje*) y `NEUMATICO` (*ancho, perfil, diámetro*); incluye además `CLIENTE`, `AUTOMOVIL`, `DIAGNOSTICO` (derivado `costo_total`), `ORDEN_TRABAJO`, `FACTURA`, `ADMINISTRACION`, atributo compuesto `nombre_completo` y recursiva `M:N` `Asistir` sobre `TECNICO` (*Mecánico* / *Especialista*).
   * **Terminal Portuaria (`AST-12`):** `OPERARIO` se especializa en `GRUERO` (*horas_operacion*, *tipo_certificacion*) y `ESTIBADOR` (*examen_medico_vigente*), junto a `CONTRATISTA`, `SEDE` y `SUMINISTRO`.

2. **Cuándo NO usar ISA · Descarte formal de herencia — Proyecto Contable (`AST-15`):**
   * **Documento verificado:** [Análisis de Aplicabilidad EER (`04_Modelo_ER_Extendido.pdf`)](https://jau2002.github.io/porfolio-db-I/04_Modelo_ER_Extendido.pdf)
   * **Criterio:** Se evaluó especializar `PLAN_CUENTA` en las 6 clases PUC y `ASIENTO` en sus 4 tipos. Al comprobar que ningún candidato aportaba atributos ni relaciones exclusivas, se descartó la herencia a favor de catálogos (`tipo_cuenta`, `tipo_asiento`).

---

#### 1.4 Notaciones Conceptuales: Peter Chen vs. Crow's Foot (Barker / IE) {#sec-1-4}

| Criterio de Comparación | Notación Peter Chen | Notación Crow's Foot / Barker (IE) |
| :--- | :--- | :--- |
| **Foco principal** | Captura semántica pura, independiente del esquema físico. | Puente directo al esquema lógico de tablas y opcionalidades. |
| **Atributos especiales** | Simbología explícita para compuestos, multivaluados y derivados. | No los distingue gráficamente; exige resolverlos tempranamente. |
| **Relaciones `M:N` con atributos** | Rombos con atributos colgantes. | Exige entidades asociativas tempranas. |
| **Convención de cardinalidad** | Propensa a ambigüedad entre escuelas ({{look-across vs. look-here|g-look-across}}). | Símbolos inequívocos pegados a la entidad que describen. |
| **Escalabilidad visual** | Se satura por encima de ~15–20 entidades por el volumen de elipses. | Compacta; estándar en herramientas {{CASE|g-case}} para esquemas grandes. |

##### Evidencia Integrada · Mismo Dominio en Dos Notaciones (Proyecto Contable)
> **COMPONENTE WEB:** `MODO: COMPARADOR_LADO_A_LADO` — Panel izquierdo: **Peter Chen Fiel (`AST-14`)** · Panel derecho: **Crow's Foot (`AST-16`)** sobre las mismas **12 entidades y 17 relaciones**.

* **Vista 1 · Notación Peter Chen Fiel (`AST-14`):**
  * ![Modelo Conceptual Peter Chen Fiel — Proyecto Contable](/mer_contable_peter_chen.jpg)
  * **Detalle del diagrama:** Representa las 12 entidades en rectángulos, todos sus atributos en elipses con claves primarias subrayadas, las 17 relaciones en rombos (`Contener`, `Agrupar`, `Clasificar`, `Cerrar`, `Tener`, `Administrar`, `Usar`, `Registrar`, `Definir`, `Involucrar`, `Se Aplica en`, `Se Asigna a`, `Es un Tipo de`), las dos relaciones recursivas etiquetadas con roles explícitos `Padre` y `Hijo` (`Contener` en `RUBRO_ESTADO` y `Agrupar` en `PLAN_CUENTA`), y la doble relación `1:1` de `CIERRE_PERIODO` (`Utilidad_Neta`, `Fecha_Cierre`) hacia `PERIODO_CONTABLE` y `ASIENTO`.
  * [Abrir / Descargar PDF (`03_Modelo_ER_Peter_Chen.pdf`)](https://jau2002.github.io/porfolio-db-I/03_Modelo_ER_Peter_Chen.pdf)
* **Vista 2 · Notación Barker / Crow's Foot (`AST-16`):**
  * Generada en *Oracle SQL Developer Data Modeler* fijando cardinalidades y opcionalidades estrictas sobre las mismas 12 entidades y 17 relaciones.
  * [Abrir / Descargar PDF (`05_Modelo_ER_Crows_Foot.pdf`)](https://jau2002.github.io/porfolio-db-I/05_Modelo_ER_Crows_Foot.pdf)

---

#### 1.5 Auditoría Conceptual: Ubicación de Atributos y Granularidad {#sec-1-5}

Dos decisiones silenciosas condicionan el ciclo de vida del esquema: **dónde vive cada atributo** y **a qué nivel de {{granularidad|g-granularidad}} se registran los eventos**.

##### Evidencias Integradas · Revisión Crítica de Modelos del Semestre

1. **Ubicación de atributos y derivados implícitos — Clínica Veterinaria (`AST-09`):**
   * **Visual:** ![Modelo Clínica Veterinaria](https://jau2002.github.io/porfolio-db-I/quiz.drawio.png)
   * **Auditoría:** `DUEÑO` (derivado `edad`), `MASCOTA` (multivaluado `telefono`, dirección), `VETERINARIO` (*tarjeta_profesional*, multivaluado *especialidad*) y `atender` (`fecha`, `motivo`, `fecha_ultima_consulta`). Colocar `telefono` y `dirección` en `MASCOTA` en vez de en `DUEÑO` duplica contacto por cada mascota `[→ Cap. 6: Dependencias Transitivas]`, y `fecha_ultima_consulta` es derivable como el máximo de `fecha`.

2. **Decisiones de granularidad — Campeonato Universitario de Fútbol (`AST-13`):**
   * **Fuente:** [Descargar modelo Draw.io (`Furvo.drawio`)](https://jau2002.github.io/porfolio-db-I/Furvo.drawio) *(exportación `.png` pendiente).*
   * **Auditoría:** `EQUIPO`, `JUGADOR` (*semestre*, *carrera*), `PARTIDO` (*tarjeta_roja*, *tarjeta_amarilla*) y `CLASIFICATORIA` (*puntos*) con `DISPUTAR`, `COMPETIR` y `TITULAR`. Guardar `tarjeta_roja`/`tarjeta_amarilla` en `PARTIDO` fija una granularidad agregada por encuentro; si el reglamento exige suspensiones por jugador, debe promoverse a un evento atómico vinculado a `(PARTIDO, JUGADOR)`.

3. **Continuidad hacia SQL — Vehículos y Reparaciones (`AST-10`):**
   * **Visual:** ![Modelo Propietarios, Vehículos y Reparaciones](https://jau2002.github.io/porfolio-db-I/quiz-uno.drawio.png)
   * **Detalle:** `CLIENTE` (*cédula*, *nombre*, *dirección*, multivaluado *correo*) `poseer` `0..*` `VEHICULO` (*placa*, *marca*, *linea*, *modelo*, derivado *antiguedad*); `reparar` con `MECANICO` (*id*, *nombre*, multivaluado *especialidad*) registrando `descripcion_falla` y `fecha_ultimo_ingreso`. Su reducción a SQL se desarrolla en el Capítulo 2.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 1]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-participacion-parcial` | Participación parcial (opcional) | Indica que una instancia de una entidad puede existir sin estar vinculada a ninguna instancia de la otra entidad (cardinalidad mínima `0`). Su opuesto es la participación total u obligatoria (mínimo `1`). |
| `g-discriminador-parcial` | Discriminador parcial (clave parcial) | Conjunto de atributos de una entidad débil que permite distinguir entre sí a las instancias que pertenecen a un mismo padre, pero que puede repetirse bajo padres distintos (ej. `fecha_arribo` + `hora_arribo` en `RECALADA`). |
| `g-look-across` | *Look-across* vs. *Look-here* | Dos convenciones opuestas para leer `(min, max)` en Peter Chen. En *look-across* (Chen/UML), cuántas B corresponden a cada A se escribe junto a B; en *look-here* (Elmasri/Merise), se escribe junto a A. |
| `g-case` | Herramienta CASE | *Computer-Aided Software Engineering*. Software de modelado (como Oracle SQL Developer Data Modeler) que mantiene sincronizados el modelo conceptual, el lógico y la generación de DDL SQL. |
| `g-granularidad` | Granularidad | Nivel de detalle atómico que representa una fila (ej. un partido completo vs. una falta individual de un jugador en un minuto). Siempre se puede agregar de fino a grueso, nunca reconstruir detalle fino desde un agregado. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-01)]
> **ADR-01:** Captura la semántica inicial en **Peter Chen** para hacer explícitos atributos compuestos, multivaluados y derivados, y valida siempre las opcionalidades mínimas en **Crow's Foot** para erradicar *Fan Traps* y *Chasm Traps* antes de pasar a tablas. Introduce jerarquías `ISA` únicamente cuando los subtipos tengan atributos propios o relaciones exclusivas; de lo contrario, reemplázalas por tablas catálogo.

---
---

## CAPÍTULO 2 · Reducción del Modelo Conceptual al Modelo Relacional

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q2-1" ancla="#sec-2-1"]** ¿Dónde se coloca la clave foránea en una relación `1:1` sin llenar la tabla de valores vacíos (`NULL`)?
  * **Respuesta Pop-up:** Si un lado tiene participación total y el otro parcial, la clave foránea + `UNIQUE` se coloca en el lado obligatorio para evitar nulos. Si ambos lados son opcionales y dispersos, conviene una tabla puente con ambas FKs marcadas `UNIQUE`.
* **[PREGUNTA-POPUP id="q2-2" ancla="#sec-2-1"]** ¿Por qué una tabla nacida de una relación `M:N` a veces no puede usar `(fk_a, fk_b)` como llave primaria?
  * **Respuesta Pop-up:** Porque `(fk_a, fk_b)` como PK impide que el mismo par se relacione más de una vez. Si un asiento puede imputar la misma cuenta en varias líneas (con distinto tercero o centro de costo) o un mecánico repara el mismo auto en varias fechas, se necesita una clave sustituta o un discriminador temporal en la PK.
* **[PREGUNTA-POPUP id="q2-3" ancla="#sec-2-1"]** En una relación recursiva `1:N` (árbol), ¿basta `CHECK (id <> id_padre)` para evitar ciclos infinitos?
  * **Respuesta Pop-up:** No. Solo impide ciclos de longitud 1 (auto-referencia directa). No impide ciclos de longitud $\ge 2$ ($A \to B \to A$), que requieren validación recursiva o estructuras auxiliares.
* **[PREGUNTA-POPUP id="q2-4" ancla="#sec-2-2"]** ¿Por qué la estrategia clásica de "tabla padre + tablas hijas" (Estrategia 3) para jerarquías `ISA` no garantiza disjunción?
  * **Respuesta Pop-up:** Porque cada tabla hija solo verifica que su clave exista en el padre, sin revisar a sus tablas hermanas. Para impedir insertar el mismo ID en dos subtipos sin triggers se usa la Estrategia 4 (FK compuesta con discriminador).
* **[PREGUNTA-POPUP id="q2-5" ancla="#sec-2-2"]** ¿Qué se rompe al elegir la estrategia de "solo tablas hijas" (Estrategia 2) para una jerarquía `ISA`?
  * **Respuesta Pop-up:** Se pierde la integridad referencial polimórfica: ninguna tabla externa puede declarar una única `FOREIGN KEY` hacia cualquiera de los subtipos, y listar todo el supertipo exige unir todas las tablas con `UNION ALL`.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 2.1 Reglas Completas de Traducción (MER → Tablas Físicas) {#sec-2-1}

| Constructor MER | Regla de Reducción a Tablas | Detalles y Decisiones de Implementación |
| :--- | :--- | :--- |
| **Entidad Fuerte** | Una tabla $R$ con atributos simples y sub-atributos atómicos de atributos compuestos. | Excluir derivados dependientes del tiempo o de otras filas; solo los inmutables dentro de la misma fila admiten {{columnas generadas|g-col-generada}}. |
| **Atributo Multivaluado** | Nueva tabla hija $R_m(\underline{\text{pk\_padre}, \text{valor}})$ con FK al padre (`ON DELETE CASCADE`). | Evita listas en texto que impiden validar valores individuales y frenan búsquedas `[→ Cap. 6: 1FN]` `[→ Cap. 7: Índices]`. |
| **Entidad Débil (`EX`)** | Tabla $R_d$ con su PK global + FK `NOT NULL` hacia el padre. | Mantiene una PK simple sin propagar claves compuestas hacia descendientes. |
| **Entidad Débil (`ID`)** | Tabla $R_d$ con PK $(\text{pk\_padre}, \text{discriminador\_parcial})$ y FK al padre. | Si $R_d$ tiene múltiples niveles de hijas, usar {{clave sustituta|g-clave-sustituta}} + `UNIQUE (pk_padre, discriminador_parcial)` `[→ Cap. 3: Claves]`. |
| **Relación `1:1`** | Total–Total: fusionar; Total–Parcial: FK + `UNIQUE` + `NOT NULL` en lado total; Parcial–Parcial: tabla puente con ambas FKs `UNIQUE` (si es dispersa) o FK + `UNIQUE` anulable. | `FOREIGN KEY` + `UNIQUE` hace cumplir `1:1` atómicamente en el motor. |
| **Relación `1:N`** | Propagar la PK del lado `1` como FK en el lado `N` + atributos de la relación. | Declarar siempre la {{política referencial|g-politica-ref}} (`ON DELETE RESTRICT` por defecto en dominios auditables). |
| **Relación `M:N`** | Tabla asociativa con ambas FKs y atributos propios. | PK compuesta `(fk_a, fk_b)` solo si el par es único; si puede repetirse, usar PK sustituta o añadir discriminador temporal. |
| **Relación Recursiva** | `1:1`: FK reflexiva + `UNIQUE` + `CHECK (id <> id_ref)`; `1:N`: FK `id_padre` anulable + `CHECK (id <> id_padre)`; `M:N`: tabla puente `(id_origen, id_destino)` + `CHECK (id_origen <> id_destino)`. | Ciclos de longitud $\ge 2$ requieren validación recursiva `[→ Cap. 5: CTE Recursivo]`. |
| **Relación N-aria ($n \ge 3$)** | Tabla asociativa con las $n$ FKs. La PK incluye todas las FKs con cardinalidad `N` (una entidad con cardinalidad `1` queda fuera de la PK). | Verificar siempre que no sea descomponible en relaciones binarias independientes. |
| **Agregación** | Traducir primero la relación agregada a su tabla con PK; conectar la entidad externa con una FK hacia esa PK (o tabla puente si es `M:N`). | Impide que el proceso externo referencie pares inexistentes en la agregación. |

##### Evidencia Integrada 1 · Reducción Directa MER → DDL SQL (Vehículos y Reparaciones, `AST-10`)
```sql
CREATE TABLE cliente (
    cedula VARCHAR(15) PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    direccion VARCHAR(150)
);

CREATE TABLE vehiculo (
    placa VARCHAR(10) PRIMARY KEY,
    marca VARCHAR(50) NOT NULL,
    linea VARCHAR(50) NOT NULL,
    modelo INT NOT NULL CHECK (modelo >= 1950),
    cedula_cliente VARCHAR(15) NOT NULL,
    CONSTRAINT fk_vehiculo_cliente
        FOREIGN KEY (cedula_cliente) REFERENCES cliente(cedula)
        ON UPDATE CASCADE ON DELETE RESTRICT
);
```
* **Nota de completitud:** Para la reducción integral de `AST-10`, los multivaluados `correo` y `especialidad` pasan a tablas hijas (`cliente_correo`, `mecanico_especialidad`) y `reparar` pasa a tabla asociativa con PK sustituta o discriminador temporal; el derivado `antiguedad` queda correctamente omitido.

##### Evidencia Integrada 2 · Reducción Completa de 12 Entidades y 17 Relaciones (Proyecto Contable, `AST-17`, `AST-18`, `AST-03`)
* **Visual:** ![Esquema Relacional en 3FN — Proyecto Contable](https://jau2002.github.io/porfolio-db-I/proy_relacional_3fn.svg)
* **Documentos:** [Diagrama Relacional PDF (`06_Modelo_Relacional_Crows_Foot.pdf`)](https://jau2002.github.io/porfolio-db-I/06_Modelo_Relacional_Crows_Foot.pdf) · [Diccionario de Datos PostgreSQL (`07_Diccionario_de_Datos.pdf`)](https://jau2002.github.io/porfolio-db-I/07_Diccionario_de_Datos.pdf)
* **Balance verificado:** 12 tablas físicas, 12 PK (`BIGINT IDENTITY`), 17 FK (`ON DELETE RESTRICT`), 12 `UNIQUE`, 15 `CHECK`, 1 `EXCLUDE USING gist` y 5 índices, con `NUMERIC(20,2)` para importes exactos `[→ Cap. 3]`.

| Tabla Física | Regla de Reducción Aplicada | Llaves y Restricciones Verificadas | Propósito en el Dominio |
| :--- | :--- | :--- | :--- |
| `moneda` | Entidad fuerte (catálogo) | PK `id_moneda`, `UK(codigo)`, `CHECK(longitud = 3)` | Catálogo ISO 4217 (`COP`, `USD`). |
| `empresa` | Entidad fuerte + `1:N` | PK `id_empresa`, `FK(id_moneda)`, `UK(nit)` | Organización propietaria de la contabilidad. |
| `periodo_contable` | Entidad fuerte + `1:N` | PK `id_periodo`, `FK(id_empresa)`, {{`EXCLUDE USING gist`|g-exclude-gist}} | Rangos de fechas (`ABIERTO`/`CERRADO`) sin traslape por empresa. |
| `tipo_cuenta` | Catálogo (descarte EER) | PK `id_tipo_cuenta`, `UK(clase, naturaleza)` | 6 clases PUC y naturaleza (`DEBITO`/`CREDITO`). |
| `rubro_estado` | Entidad fuerte + **Recursiva `1:N`** | PK `id_rubro`, `FK(id_rubro_padre?)`, `UK(codigo)` | Jerarquía del Balance y Estado de Resultados. |
| `plan_cuenta` | Entidad fuerte + **Recursiva `1:N`** | PK `id_cuenta`, `FK(id_empresa, id_cuenta_padre?, id_tipo_cuenta, id_rubro)` | Árbol PUC por empresa; `acepta_movimiento` marca hojas imputables. |
| `tipo_asiento` | Catálogo (descarte EER) | PK `id_tipo_asiento`, `UK(nombre)` | Clasifica `APERTURA`, `DIARIO`, `AJUSTE`, `CIERRE`. |
| `asiento` | Entidad fuerte + `1:N` | PK `id_asiento`, `FK(id_periodo, id_tipo_asiento)`, `UK(id_periodo, numero)` | Cabecera (`BORRADOR`/`CONTABILIZADO`) con consecutivo por periodo. |
| `movimiento` | **Resolución `M:N` con PK sustituta** | PK `id_movimiento`, `FK(id_asiento, id_cuenta, id_tercero?, id_centro_costo?)`, `CHECK(debe XOR haber)` | PK sustituta para permitir varias líneas sobre la misma cuenta en un asiento. |
| `tercero` | Entidad fuerte + `1:N` | PK `id_tercero`, `FK(id_empresa)`, `UK(id_empresa, documento)` | Clientes y proveedores por empresa. |
| `centro_costo` | Entidad fuerte + `1:N` | PK `id_centro_costo`, `FK(id_empresa)`, `UK(id_empresa, codigo)` | Imputación analítica opcional. |
| `cierre_periodo` | **Relación `1:1` (parcial)** | PK `id_cierre`, `FK+UK(id_periodo)`, `FK+UK(id_asiento_cierre?)` | Formaliza cierre único por periodo y utilidad neta trasladada al patrimonio. |

---

#### 2.2 Las 4 Estrategias de Reducción para Jerarquías ISA y sus Costos {#sec-2-2}

Dado un supertipo $S(\underline{k}, a_1, \dots, a_m)$ y $p$ subtipos $T_1, \dots, T_p$:

1. **Estrategia 1 · Tabla Única (*Single Table Inheritance*):** Una sola tabla `S` con discriminador `tipo` y todas las columnas de todos los subtipos anulables. Lectura polimórfica sin `JOIN` y 1 solo `INSERT`; penaliza con `NULL`s dispersos, pérdida de `NOT NULL` nativo en subtipos (exige `CHECK` complejos) e imposibilidad de FKs simples hacia un subtipo específico.
2. **Estrategia 2 · Solo Subtipos (*Concrete Table Inheritance*):** Se elimina `S`; cada subtipo $T_i$ copia los atributos de `S` más los propios. Solo viable en **disjunta + total**. Cero `NULL`s y lectura rápida por subtipo; **destruye la FK polimórfica hacia el supertipo**, carece de unicidad global nativa y obliga a `UNION ALL` para listar el supertipo.
3. **Estrategia 3 · Padre + Hijas (*Class Table Inheritance*):** Tabla `S(k, ...)` + una tabla `Ti(k, ...)` donde `k` es PK y FK hacia `S`. **Universal** (soporta disjunta, solapada, total y parcial). Cero `NULL`s artificiales, `NOT NULL` nativo y soporta FKs tanto hacia el supertipo como hacia subtipos; penaliza con `JOIN`s en lecturas, 2 `INSERT` en transacción y **no impide por sí sola que un mismo `k` exista en dos subtipos**.
4. **Estrategia 4 · Padre + Hijas con Discriminador en FK Compuesta (Disjunción Declarativa):** Sobre la Estrategia 3, `S` añade `UNIQUE (k, tipo)` y cada subtipo `Ti` incluye `tipo NOT NULL CHECK (tipo = 'SUBTIPO_I')` con `FOREIGN KEY (k, tipo) REFERENCES S(k, tipo)`. Bloquea de forma 100% declarativa (sin triggers `[→ Cap. 9]`) que un mismo `k` exista en dos subtipos, pagando únicamente una columna pequeña discriminadora por subtipo y un índice único compuesto en `S`.

| Criterio Técnico | Est. 1 · Tabla Única | Est. 2 · Solo Hijas | Est. 3 · Padre + Hijas | Est. 4 · Padre + Hijas + FK Compuesta |
| :--- | :---: | :---: | :---: | :---: |
| **Disjunta + Total / Parcial** | Sí / Sí | Sí / No | Sí (sin validar) | **Sí (disjunción nativa)** |
| **Solapada (`o`)** | Deficiente ($p$ flags) | No (duplica datos) | **Óptima** | No aplica |
| **Columnas `NULL` innecesarias** | Alto | Cero | Cero | Cero |
| **`NOT NULL` nativo en subtipos** | No (exige `CHECK`) | Sí | Sí | Sí |
| **FK hacia el supertipo / subtipo** | Nativa / Artificial | **Imposible** / Nativa | Nativa / Nativa | Nativa / Nativa |
| **Garantía declarativa de disjunción** | Nativa (`tipo`) | Ninguna | Ninguna | **Nativa (FK compuesta)** |
| **Costo de lectura polimórfica** | Mínimo (1 tabla) | Alto (`UNION ALL`) | Medio ($p$ `LEFT JOIN`) | Medio ($p$ `LEFT JOIN`) |

> **`ESTADO: RESUELTO` (HUECO #2 — LABORATORIO SQL ISA):** Ejecutado en `scripts/labs/02_isa_estrategias.sql` sobre PostgreSQL 18.6: reducción de `COMPONENTE` (`AST-07`) bajo Estrategia 1 y Estrategia 4, con rechazo real de disjunción (FK compuesta en E1, `CHECK` compuesto en E4) y prueba de que al eliminar ese `CHECK` la fila contradictoria entra sin resistencia.
> **`ESTADO: PENDIENTE_DE_EVIDENCIA_OPCIONAL` (HUECO #3 — RELACIÓN N-ARIA $n \ge 3$):** Sin modelo propio ternario indivisible; cubierto en las reglas de `2.1`.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 2]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-col-generada` | Columna generada (`GENERATED ALWAYS AS`) | Columna cuyo valor calcula automáticamente el motor a partir de otras columnas inmutables de la misma fila (ej. `subtotal = cantidad * precio`). No sirve para cálculos dependientes de `CURRENT_DATE` ni de otras tablas. |
| `g-clave-sustituta` | Clave sustituta (*Surrogate Key*) | Identificador artificial sin significado de negocio (como `BIGINT IDENTITY`) creado para identificar filas de forma compacta y estable, independiente de cambios en códigos del negocio. |
| `g-politica-ref` | Política referencial (`ON DELETE` / `ON UPDATE`) | Acción automática al borrar o modificar una PK referenciada: `RESTRICT` bloquea, `CASCADE` propaga el cambio a las filas hijas y `SET NULL` desvincula dejando la FK vacía. |
| `g-exclude-gist` | `EXCLUDE USING gist` | Restricción de PostgreSQL que generaliza `UNIQUE` a cualquier operador (no solo `=`). Aplicada con solapamiento `&&` sobre rangos de fechas, garantiza a nivel de motor que dos periodos de una misma empresa jamás se traslapen `[→ Cap. 7: Índices GiST]`. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-02)]
> **ADR-02:** Aplica `ON DELETE RESTRICT` por defecto en dominios con valor histórico o contable, reserva las PK compuestas en tablas `M:N` solo cuando el par no pueda repetirse en el tiempo, y ante jerarquías `ISA` elige **Estrategia 1** únicamente si hay pocos atributos exclusivos y la lectura sin `JOIN` es crítica, **Estrategia 3** para herencias solapadas, o **Estrategia 4 (FK compuesta con discriminador)** cuando necesites garantizar disjunción estricta sin triggers.

---
---

# BLOQUE II · MODELO RELACIONAL, ÁLGEBRA, SQL DECLARATIVO Y NORMALIZACIÓN

---

## CAPÍTULO 3 · El Modelo Relacional: Claves, Integridad, Dominios y Lógica Trivaluada

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q3-1" ancla="#sec-3-1"]** Si ya tengo una clave primaria artificial (`id_empresa`), ¿por qué sigue siendo obligatorio declarar `UNIQUE` sobre el `nit`?
  * **Respuesta Pop-up:** Porque la clave sustituta solo evita filas repetidas a nivel técnico, pero no impide registrar dos veces la misma empresa con el mismo NIT y distinto ID. Sin `UNIQUE` sobre la clave natural, el modelo pierde unicidad de negocio.
* **[PREGUNTA-POPUP id="q3-2" ancla="#sec-3-1"]** ¿Cuándo una clave natural es peor opción que una clave sustituta (`BIGINT IDENTITY`)?
  * **Respuesta Pop-up:** Cuando el código del negocio puede cambiar en el tiempo, cuando es ancho o compuesto (inflando todas las claves foráneas) o cuando contiene datos personales sensibles (como una cédula) que no deberían exponerse en URLs o logs.
* **[PREGUNTA-POPUP id="q3-3" ancla="#sec-3-2"]** ¿Por qué nunca se debe usar `FLOAT` o `DOUBLE PRECISION` para guardar dinero o saldos contables?
  * **Respuesta Pop-up:** Porque el punto flotante binario (IEEE 754) aproxima decimales en base 2 (`0.1 + 0.2 = 0.30000000000000004`). En contabilidad esos residuos rompen la igualdad exacta de la partida doble (`SUM(debe) = SUM(haber)`). Para dinero se usa siempre `NUMERIC`.
* **[PREGUNTA-POPUP id="q3-4" ancla="#sec-3-2"]** ¿Qué diferencia hay entre `MATCH SIMPLE` y `MATCH FULL` en una clave foránea compuesta?
  * **Respuesta Pop-up:** En `MATCH SIMPLE` (defecto en SQL), si una FK compuesta `(a, b)` tiene `a = 999` (inexistente) y `b = NULL`, el motor la acepta sin validar `a`. Con `MATCH FULL`, o ambas son `NULL` o ambas deben existir juntas en el padre.
* **[PREGUNTA-POPUP id="q3-5" ancla="#sec-3-3"]** ¿Por qué `WHERE id_cuenta_padre = NULL` y `WHERE id_cuenta_padre <> NULL` devuelven siempre cero filas?
  * **Respuesta Pop-up:** Porque `NULL` representa ausencia de valor; cualquier comparación con `NULL` evalúa a `UNKNOWN`, no a `TRUE` ni `FALSE`. `WHERE` descarta todo lo que no sea estrictamente `TRUE`. Se usa `IS NULL`, `IS NOT NULL` o `IS DISTINCT FROM`.
* **[PREGUNTA-POPUP id="q3-6" ancla="#sec-3-3"]** ¿Puedo insertar dos filas con `NULL` en una columna marcada como `UNIQUE`?
  * **Respuesta Pop-up:** Sí, por estándar SQL cada `NULL` se trata como distinto en `UNIQUE`. Si necesitas permitir como máximo un `NULL`, PostgreSQL 15+ ofrece `UNIQUE NULLS NOT DISTINCT`.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 3.1 Anatomía Formal de Claves: Superclave, Candidata, Natural vs. Sustituta {#sec-3-1}

1. **Superclave ($SK$):** Subconjunto de atributos que garantiza unicidad de tuplas.
2. **Clave Candidata ($CK$):** Superclave **minimal** (retirar cualquier atributo rompe la unicidad). Ej. en `empresa`: `{id_empresa}` y `{nit}`.
3. **Clave Primaria ($PK$):** Única clave candidata elegida como identificador principal.
4. **Clave Alterna ($AK$):** Clave candidata no elegida como PK, declarada mediante `UNIQUE`.
5. **Clave Foránea ($FK$):** Atributos en $R_1$ cuyos valores deben coincidir con una clave candidata de $R_2$ (o ser `NULL` si es opcional).

| Dimensión | Clave Natural (`placa`, `cedula`, `codigo`) | Clave Sustituta (`BIGINT IDENTITY`) |
| :--- | :--- | :--- |
| **Estabilidad** | Frágil ante cambios legales o correcciones de digitación (exige `ON UPDATE CASCADE`). | Inmutable independientemente de cambios en códigos de negocio. |
| **Tamaño y propagación** | Si es texto ancho o compuesta, engorda todas las FKs y estructuras de acceso `[→ Cap. 7]`. | Fija y compacta (`8 bytes` en `BIGINT`), frente a `16 bytes` de {{UUID|g-uuid}}. |
| **Privacidad ({{PII|g-pii}})** | Riesgo si expone datos personales en APIs o registros. | Neutra: no filtra información personal. |
| **Error clásico** | Asumir unicidad permanente sobre atributos que cambian. | **Olvidar declarar `UNIQUE` sobre la clave natural**, permitiendo duplicados lógicos. |

##### Evidencias Integradas · Uso Combinado en el Portafolio
* **Sustituta + Clave Alterna `UNIQUE` (`AST-17`, `AST-18`):** Las 12 tablas de `contabilidad_db` usan `BIGINT GENERATED ALWAYS AS IDENTITY` y preservan todas sus claves de negocio mediante 12 `UNIQUE` (`moneda(codigo)`, `empresa(nit)`, `asiento(id_periodo, numero)`, `tercero(id_empresa, documento)`, `centro_costo(id_empresa, codigo)`, `cierre_periodo(id_periodo)`, etc.).
* **Clave Natural con Propagación (`AST-10`):** En `cliente` y `vehiculo` se emplearon `cedula` y `placa` con `ON UPDATE CASCADE` explícito.

---

#### 3.2 Integridad Relacional, Ingeniería de Dominios y Restricciones Avanzadas {#sec-3-2}

1. **Integridad de Entidad:** Ningún atributo de la PK puede ser `NULL`.
2. **Integridad Referencial:** Todo valor no nulo en una FK debe existir en la tabla referenciada. En FKs compuestas anulables, declarar **`MATCH FULL`** evita el hueco de `MATCH SIMPLE` (que acepta valores parciales inválidos junto a un `NULL`).
3. **Integridad de Dominio:** Tipos exactos, `NOT NULL` y `CHECK`.
   * **Aritmética financiera (`NUMERIC` vs. {{IEEE 754|g-ieee754}}):** `FLOAT`/`DOUBLE` acumulan residuos binarios (`0.1 + 0.2 ≠ 0.3`). Los montos financieros exigen {{punto fijo|g-punto-fijo}} decimal como `NUMERIC(20,2)`.
   * **Temporales:** `TIMESTAMPTZ` almacena instantes absolutos en {{UTC|g-utc}}, evitando ambigüedad por cambios horarios frente a `TIMESTAMP`.
4. **Integridad entre Filas (`EXCLUDE`):** Para reglas entre rangos (impedir traslape de fechas en `periodo_contable`), PostgreSQL extiende `UNIQUE` al operador de {{solapamiento de rangos|g-solapamiento}} (`&&`) mediante `EXCLUDE USING gist` `[→ Cap. 7: Índices GiST]`.

##### Evidencia Integrada · Integridad Declarativa en `contabilidad_db` (`AST-17`, `AST-18`)
12 PK `BIGINT IDENTITY`, 17 FK `ON DELETE RESTRICT`, `NUMERIC(20,2)`, **15 `CHECK`** (incluyendo `CHECK (longitud = 3)` en `moneda` y partida exclusiva `debe > 0 XOR haber > 0` en `movimiento`) y **1 `EXCLUDE USING gist`** sobre `periodo_contable`.

---

#### 3.3 `NULL` y Lógica de Tres Valores (3VL) {#sec-3-3}

`NULL` indica ausencia de valor; comparar con `NULL` produce **`UNKNOWN`**:

| `A` | `B` | `A AND B` | `A OR B` | `NOT A` |
| :---: | :---: | :---: | :---: | :---: |
| `TRUE` | `TRUE` | `TRUE` | `TRUE` | `FALSE` |
| `TRUE` | `FALSE` | `FALSE` | `TRUE` | `FALSE` |
| `TRUE` | `UNKNOWN` | **`UNKNOWN`** | **`TRUE`** | `FALSE` |
| `FALSE` | `FALSE` | `FALSE` | `FALSE` | `TRUE` |
| `FALSE` | `UNKNOWN` | **`FALSE`** | **`UNKNOWN`** | `TRUE` |
| `UNKNOWN` | `UNKNOWN` | **`UNKNOWN`** | **`UNKNOWN`** | **`UNKNOWN`** |

* **Asimetría `WHERE` vs. `CHECK`:** `WHERE` acepta solo `TRUE` (descarta `FALSE` y `UNKNOWN`); `CHECK` rechaza solo `FALSE` (**acepta `UNKNOWN`**). Por eso toda columna con `CHECK` que deba existir requiere además `NOT NULL`.
* **Ley del Tercero Excluido rota:** `col = 10 OR col <> 10` descarta las filas donde `col IS NULL`. Usar `IS DISTINCT FROM` / `IS NOT DISTINCT FROM` para comparaciones seguras contra nulos.
* **`UNIQUE` vs. `GROUP BY`:** `GROUP BY`, `DISTINCT` y operadores de conjunto agrupan todos los `NULL` juntos; `UNIQUE` los trata como distintos salvo que se declare `UNIQUE NULLS NOT DISTINCT` (PostgreSQL 15+).

##### Evidencia Integrada · Manejo Explícito de `NULL` (`AST-19`)
* Cuentas raíz (`σ id_cuenta_padre IS NULL (PC)`): `SELECT * FROM plan_cuenta WHERE id_cuenta_padre IS NULL;` → **`20 filas` verificadas**.
* Cuentas hoja filtrando nulos: `SELECT id_cuenta FROM plan_cuenta EXCEPT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta WHERE id_cuenta_padre IS NOT NULL;` → **`52 filas` verificadas**.

> **`ESTADO: RESUELTO` (Cap. 3):** Ejecutado en `scripts/labs/03_nulos_check_match.sql`: `CHECK` aceptando `UNKNOWN`, `MATCH SIMPLE` vs. `MATCH FULL` sobre FK compuesta y `UNIQUE NULLS NOT DISTINCT`, con las salidas reales en §3.3.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 3]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-uuid` | UUID | *Universally Unique Identifier* de 128 bits (16 bytes) generable sin coordinar con la BD. Ocupa el doble que `BIGINT` (8 bytes) y su variante aleatoria (`UUIDv4`) fragmenta índices `[→ Cap. 7: Claves y Páginas]`. |
| `g-pii` | PII | *Personally Identifiable Information*. Datos que identifican a una persona física (cédula, correo, teléfono). Usarlos como PK filtra información sensible en URLs y logs. |
| `g-ieee754` | Punto flotante IEEE 754 | Estándar binario de procesadores para `FLOAT`/`DOUBLE`. Permite rangos enormes pero aproxima decimales en base 2, introduciendo errores de redondeo inaceptables en finanzas. |
| `g-punto-fijo` | Aritmética de punto fijo (`NUMERIC`) | Representación decimal exacta en base 10 con escala fija (ej. 2 decimales). Elimina errores de redondeo binario con ligero costo extra de CPU. |
| `g-utc` | UTC | *Coordinated Universal Time*. Referencia horaria mundial sin cambios por horario de verano; evita saltos o duplicación de instantes cronológicos. |
| `g-solapamiento` | Operador de solapamiento (`&&`) | Operador de tipos de rango en PostgreSQL (`daterange`, `tstzrange`) que devuelve `TRUE` si dos intervalos comparten al menos un instante. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-03)]
> **ADR-03:** Prefiere claves primarias sustitutas compactas (`BIGINT IDENTITY`) combinadas obligatoriamente con `UNIQUE` sobre las claves naturales del negocio; usa `NUMERIC` para todo monto financiero, declara `NOT NULL` junto a cada `CHECK` para neutralizar `UNKNOWN` en 3VL, y emplea `EXCLUDE` cuando la unicidad involucre rangos temporales.

---
---

## CAPÍTULO 4 · Álgebra Relacional y Cálculo Relacional: El Plano del Optimizador

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q4-1" ancla="#sec-4-1"]** ¿Por qué la proyección $\pi$ del álgebra relacional se traduce como `SELECT DISTINCT` y no simplemente `SELECT`?
  * **Respuesta Pop-up:** Porque el álgebra opera sobre conjuntos matemáticos sin duplicados, mientras SQL opera por defecto sobre multiconjuntos (*bags*) para evitar el costo de deduplicar en cada consulta; exige `DISTINCT` para igualar exactamente $\pi$.
* **[PREGUNTA-POPUP id="q4-2" ancla="#sec-4-2"]** ¿Para qué estudiar álgebra relacional si en producción se escribe SQL?
  * **Respuesta Pop-up:** Porque el optimizador convierte tu SQL en un árbol algebraico y aplica equivalencias matemáticas (como empujar filtros $\sigma$ antes de los `JOIN`) para reducir filas intermedias. Entender el álgebra es entender cómo reescribe el motor tus consultas.
* **[PREGUNTA-POPUP id="q4-3" ancla="#sec-4-3"]** ¿Qué pregunta de negocio resuelve la división relacional ($\div$) y cómo se escribe en SQL?
  * **Respuesta Pop-up:** Resuelve cuantificación universal: *"dame los X asociados a TODOS los Y"*. Como SQL no tiene operador `DIVIDE`, se expresa por doble negación: `NOT EXISTS (SELECT Y FROM S EXCEPT SELECT Y FROM R WHERE ...)`.
* **[PREGUNTA-POPUP id="q4-4" ancla="#sec-4-4"]** ¿Cuál es la diferencia fundamental entre Álgebra Relacional y Cálculo Relacional de Tuplas?
  * **Respuesta Pop-up:** Tienen igual poder expresivo, pero el álgebra es **procedural** (paso a paso cómo construir el resultado) y el cálculo es **declarativo** (propiedad lógica que cumplen las tuplas deseadas, base directa de SQL).
* **[PREGUNTA-POPUP id="q4-5" ancla="#sec-4-5"]** ¿Por qué `SELECT * FROM movimiento WHERE id_cuenta = 10` devuelve `0 filas`, pero `SELECT COUNT(id_movimiento) FROM movimiento WHERE id_cuenta = 10` devuelve `1 fila`?
  * **Respuesta Pop-up:** Porque una agregación global sin `GROUP BY` ($\gamma_{\text{COUNT}}$) siempre devuelve exactamente 1 tupla resumen incluso si la entrada está vacía (con valor `0`).

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 4.1 Operadores del Álgebra Relacional: Conjuntos vs. Multiconjuntos {#sec-4-1}

| Categoría | Operador | Símbolo | Semántica Formal | Equivalente SQL exacto |
| :--- | :--- | :---: | :--- | :--- |
| **Fundamental** | Selección | $\sigma_{p}(R)$ | Filtra tuplas que satisfacen el predicado $p$. | `SELECT * FROM R WHERE p` |
| **Fundamental** | Proyección | $\pi_{A_1, \dots, A_k}(R)$ | Conserva columnas y elimina duplicados. | `SELECT DISTINCT A1, ..., Ak FROM R` |
| **Fundamental** | Producto Cartesiano | $R \times S$ | Combina cada tupla de $R$ con cada tupla de $S$. | `R CROSS JOIN S` |
| **Fundamental** | Unión | $R \cup S$ | Tuplas en $R$ o en $S$ (exige {{compatibilidad de unión|g-compatibilidad-union}}). | `R UNION S` |
| **Fundamental** | Diferencia | $R - S$ | Tuplas en $R$ que no están en $S$. | `R EXCEPT S` |
| **Fundamental** | Renombre | $\rho_{X(A_1,\dots)}(R)$ | Cambia nombre de relación/atributos. | `R AS X` |
| **Derivado** | Intersección | $R \cap S$ | $R - (R - S)$. | `R INTERSECT S` |
| **Derivado** | Reunión Theta / Natural | $R \bowtie_{\theta} S$ / $R \bowtie S$ | $\sigma_{\theta}(R \times S)$ / igualdad en atributos comunes. | `JOIN ... ON` / `USING` |
| **Derivado** | División | $R \div S$ | Cuantificación universal ("todos los Y de $S$"). | `NOT EXISTS (S EXCEPT ...)` |
| **Extensión** | Outer Joins | $\mathbin{\text{⟕}}, \mathbin{\text{⟖}}, \mathbin{\text{⟗}}$ | Conserva tuplas sin pareja rellenando con `NULL`. | `LEFT / RIGHT / FULL OUTER JOIN` |
| **Extensión** | Agrupación | $\gamma_{G; f(A) \to B}(R)$ | Agrupa por $G$ y calcula agregaciones. | `SELECT G, f(A) AS B FROM R GROUP BY G` |

SQL trabaja sobre {{multiconjuntos (*bags*)|g-multiconjunto}}: `SELECT` no deduplica salvo que se escriba `DISTINCT`, mientras `UNION`/`INTERSECT`/`EXCEPT` sí deduplican salvo que se añada `ALL`.

---

#### 4.2 Equivalencias Algebraicas y Optimización Lógica (Empujar $\sigma$ y $\pi$) {#sec-4-2}

* **Cascada y conmutatividad de selecciones:** $\sigma_{p_1 \land p_2}(R) \equiv \sigma_{p_1}(\sigma_{p_2}(R)) \equiv \sigma_{p_2}(\sigma_{p_1}(R))$.
* **Conmutatividad y asociatividad de reuniones:** $R \bowtie S \equiv S \bowtie R$, y $(R \bowtie S) \bowtie T \equiv R \bowtie (S \bowtie T)$.
* **Empujar $\sigma$ hacia las hojas:** Si $p$ solo usa atributos de $R$, $\sigma_{p}(R \bowtie S) \equiv \sigma_{p}(R) \bowtie S$.
* **Empujar $\pi$:** $\pi_{L}(R \bowtie S) \equiv \pi_{L}\big(\pi_{L_1}(R) \bowtie \pi_{L_2}(S)\big)$ conservando atributos proyectados y llaves de unión.

```text
PLAN INGENUO (filtrar al final):                 PLAN OPTIMIZADO (empujar σ hacia las hojas):

        σ_{clase='INGRESO'}                                       ⋈
                 │                                              /   \
                 ⋈                                           MOV     ⋈
               /   \                                               /   \
             ⋈      TC (6 filas)                                 PC     σ_{clase='INGRESO'}
           /   \                                              (500 f)          │
         MOV    PC (500 filas)                                                TC (6 → 1 fila)
      (1M filas)
```
Empujar $\sigma$ reduce la **cantidad de filas** intermedias; empujar $\pi$ reduce el **ancho en bytes** de cada tupla en memoria.

---

#### 4.3 División Relacional ($\div$): Derivación y Evidencias Verificadas (`AST-19`) {#sec-4-3}

$$R(A, B) \div S(B) = \pi_{A}(R) \;-\; \pi_{A}\Big( \big(\pi_{A}(R) \times S\big) - R \Big)$$

1. $\pi_A(R) \times S$ construye todos los pares ideales; 2. restar $R$ deja únicamente los pares faltantes; 3. restar esos descalificados de $\pi_A(R)$ deja los que cumplen con todos los elementos de $S$. *(Caso borde: si $S = \emptyset$, añadir `AND EXISTS (SELECT 1 FROM S)` si el negocio rechaza verdad vacua).*

* **Evidencia 1 (`AST-19` — `1 fila` verificada):** Empresas con TODOS los tipos de cuenta (`π id_empresa, id_tipo_cuenta (PC) ÷ π id_tipo_cuenta (TC)`):
  ```sql
  SELECT e.id_empresa
  FROM empresa e
  WHERE NOT EXISTS (
      SELECT id_tipo_cuenta FROM tipo_cuenta
      EXCEPT
      SELECT id_tipo_cuenta FROM plan_cuenta pc WHERE pc.id_empresa = e.id_empresa
  );
  ```
* **Evidencia 2 (`AST-19` — `0 filas` verificadas):** Periodos en los que TODAS las cuentas de `'ACTIVO'` tuvieron movimiento (`π id_periodo, id_cuenta (MOV ⋈ AS) ÷ π id_cuenta (PC ⋈ σ clase='ACTIVO' (TC))`):
  ```sql
  SELECT p.id_periodo
  FROM periodo_contable p
  WHERE NOT EXISTS (
      SELECT pc.id_cuenta FROM plan_cuenta pc
      JOIN tipo_cuenta tc USING (id_tipo_cuenta) WHERE tc.clase = 'ACTIVO'
      EXCEPT
      SELECT m.id_cuenta FROM movimiento m
      JOIN asiento a ON m.id_asiento = a.id_asiento WHERE a.id_periodo = p.id_periodo
  );
  ```

---

#### 4.4 Cálculo Relacional de Tuplas (TRC) {#sec-4-4}

Define el resultado declarativamente como $\{ t \mid P(t) \}$ usando variables de tupla, cuantificadores ($\exists$, $\forall$) y exigiendo siempre una {{expresión segura|g-expresion-segura}} (resultado finito acotado al dominio activo).

* **Equivalencia Triple (Cuentas activas de naturaleza `'CREDITO'` en empresa 1 — `AST-19`, `12 filas`):**
  * **Álgebra:** $\pi_{\text{codigo, nombre}}\big(\sigma_{\text{id\_empresa}=1 \land \text{acepta\_movimiento}=\text{TRUE}}(\text{PC} \bowtie \sigma_{\text{naturaleza}='\text{CREDITO}'}(\text{TC}))\big)$
  * **TRC:** $\{ t[\text{codigo, nombre}] \mid t \in \text{PC} \land t.\text{id\_empresa} = 1 \land t.\text{acepta\_movimiento} = \text{TRUE} \land \exists c \in \text{TC}\;(c.\text{id\_tipo\_cuenta} = t.\text{id\_tipo\_cuenta} \land c.\text{naturaleza} = '\text{CREDITO}') \}$
  * **SQL:** `SELECT DISTINCT pc.codigo, pc.nombre FROM plan_cuenta pc JOIN tipo_cuenta tc USING (id_tipo_cuenta) WHERE tc.naturaleza = 'CREDITO' AND pc.id_empresa = 1 AND pc.acepta_movimiento = TRUE;`

---

#### 4.5 Evidencia Consolidada · Selección Curada de las 51 Sentencias Verificadas (`AST-19`) {#sec-4-5}

> **COMPONENTE WEB:** Botón de descarga del PDF completo (`08_Algebra_Relacional.pdf`, 51 sentencias verificadas sobre `sql/02_seed_datos_realistas.sql`) + tabla filtrable por operador (`PC`=`plan_cuenta`, `TC`=`tipo_cuenta`, `RE`=`rubro_estado`, `PER`=`periodo_contable`, `AS`=`asiento`, `MOV`=`movimiento`).

| Operador | Expresión en Álgebra Relacional | Equivalente SQL (PostgreSQL) | Filas | Qué valida |
| :--- | :--- | :--- | :---: | :--- |
| **$\sigma, \pi$** | $\pi_{\text{codigo, nombre}}(\sigma_{\text{acepta\_movimiento}=\text{TRUE}}(\text{PC}))$ | `SELECT DISTINCT codigo, nombre FROM plan_cuenta WHERE acepta_movimiento = TRUE;` | `52` | Cuentas hoja imputables del PUC. |
| **$\rho$** | $\pi_{\text{nombre}}(\rho_{\text{CUENTA}}(\text{PC}))$ | `SELECT DISTINCT cuenta.nombre FROM plan_cuenta AS cuenta;` | `107` | Proyección deduplicada con renombre. |
| **$\bowtie$ (3 tablas)** | $\text{MOV} \bowtie \text{PC} \bowtie \sigma_{\text{clase}='\text{INGRESO}'}(\text{TC})$ | `SELECT m.* FROM movimiento m JOIN plan_cuenta pc ON m.id_cuenta = pc.id_cuenta JOIN tipo_cuenta tc ON pc.id_tipo_cuenta = tc.id_tipo_cuenta WHERE tc.clase = 'INGRESO';` | `21` | Selección empujada a `TC` antes de la reunión. |
| **$\cup$** | $\pi_{\text{id\_cuenta}}(\text{PC} \bowtie \sigma_{\text{clase}='\text{ACTIVO}'}(\text{TC})) \cup \pi_{\text{id\_cuenta}}(\text{PC} \bowtie \sigma_{\text{clase}='\text{PASIVO}'}(\text{TC}))$ | `... WHERE tc.clase = 'ACTIVO' UNION ... WHERE tc.clase = 'PASIVO';` | `49` | Cuentas de Activo y Pasivo sin duplicados. |
| **$\cap$** | $\pi_{\text{id\_cuenta}}(\text{PC}) \cap \rho_{X(\text{id\_cuenta})}(\pi_{\text{id\_cuenta\_padre}}(\text{PC}))$ | `SELECT id_cuenta FROM plan_cuenta INTERSECT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta;` | `61` | Cuentas padre (nodos internos del árbol PUC). |
| **$-$** | $\pi_{\text{id\_periodo}}(\text{PER}) - \pi_{\text{id\_periodo}}(\text{AS})$ | `SELECT id_periodo FROM periodo_contable EXCEPT SELECT id_periodo FROM asiento;` | `3` | Periodos sin asientos registrados. |
| **$-$ (con `NULL`)** | $\pi_{\text{id\_cuenta}}(\text{PC}) - \rho_{X(\text{id\_cuenta})}(\pi_{\text{id\_cuenta\_padre}}(\sigma_{\text{id\_cuenta\_padre IS NOT NULL}}(\text{PC})))$ | `SELECT id_cuenta FROM plan_cuenta EXCEPT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta WHERE id_cuenta_padre IS NOT NULL;` | `52` | Cuentas hoja filtrando nulos. |
| **$\gamma$ (Invariante)** | $\sigma_{\text{debe\_total} \neq \text{haber\_total}}(\gamma_{\text{id\_asiento}; \text{SUM}(\text{debe}), \text{SUM}(\text{haber})}(\text{MOV}))$ | `SELECT id_asiento, SUM(debe) AS debe_total, SUM(haber) AS haber_total FROM movimiento GROUP BY id_asiento HAVING SUM(debe) <> SUM(haber);` | `0` | Auditoría de partida doble (0 asientos descuadrados). |
| **$\gamma$ (Balance)** | $\gamma_{\text{clase}; \text{SUM}(\text{debe}) - \text{SUM}(\text{haber}) \to \text{saldo}}(\text{MOV} \bowtie \text{PC} \bowtie \text{TC})$ | `SELECT tc.clase, SUM(m.debe) - SUM(m.haber) AS saldo FROM movimiento m JOIN plan_cuenta pc ON m.id_cuenta = pc.id_cuenta JOIN tipo_cuenta tc ON pc.id_tipo_cuenta = tc.id_tipo_cuenta GROUP BY tc.clase;` | `6` | Saldos netos por clase PUC sin columnas acumuladas. |
| **$\gamma$ (Vacío)** | $\sigma_{\text{id\_cuenta}=10}(\text{MOV})$ vs. $\gamma_{\text{COUNT}(\text{id\_movimiento})}(\sigma_{\text{id\_cuenta}=10}(\text{MOV}))$ | `SELECT * FROM movimiento WHERE id_cuenta = 10;` (`0`) vs. `SELECT COUNT(id_movimiento) FROM movimiento WHERE id_cuenta = 10;` (`1`) | `0` vs `1` | `COUNT` sin `GROUP BY` sobre vacío devuelve 1 fila con `0`. |

* **Descarga (`AST-19`):** [PDF — 51 Sentencias de Álgebra Relacional](https://jau2002.github.io/porfolio-db-I/08_Algebra_Relacional.pdf)

> **`ESTADO: RESUELTO` (HUECO #4 — CAPÍTULO 4):** Ejecutado en `scripts/labs/04_outer_join_trc.sql`: informe de terceros con `LEFT OUTER JOIN` donde `O001` (DIAN) sobrevive con contadores en cero y desaparece con `INNER JOIN`, más tres expresiones propias de TRC (existencial, negación y universal por doble negación) traducidas a SQL y verificadas.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 4]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-compatibilidad-union` | Compatibilidad de unión | Requisito para $\cup$, $\cap$ o $-$: ambas relaciones deben tener el mismo grado (número de columnas) y dominios compatibles columna por columna. |
| `g-multiconjunto` | Multiconjunto (*Bag*) | Colección no ordenada donde un elemento puede repetirse. SQL usa multiconjuntos por defecto para evitar costos innecesarios de deduplicación. |
| `g-expresion-segura` | Expresión segura (TRC) | Fórmula del Cálculo Relacional garantizada a producir un resultado finito acotado al dominio activo de la base de datos. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-04)]
> **ADR-04:** Usa el álgebra relacional para razonar sobre el costo de las consultas (empujando $\sigma$ y $\pi$ antes de reunir tablas grandes), reserva `SELECT DISTINCT` y `UNION` solo cuando la deduplicación sea semánticamente necesaria (prefiriendo `UNION ALL` en conjuntos disjuntos), y traduce cuantificaciones universales con `NOT EXISTS (... EXCEPT ...)` controlando el caso de divisor vacío.

---
---

## CAPÍTULO 5 · SQL Declarativo Basado en Conjuntos

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q5-1" ancla="#sec-5-1"]** ¿Por qué no puedo usar en `WHERE` ni en `HAVING` un alias creado en el `SELECT`, pero sí en `ORDER BY`?
  * **Respuesta Pop-up:** Porque el orden lógico de evaluación es `FROM` → `WHERE` → `GROUP BY` → `HAVING` → `WINDOW` → `SELECT` (aquí nacen los alias) → `DISTINCT` → `ORDER BY` → `LIMIT`.
* **[PREGUNTA-POPUP id="q5-2" ancla="#sec-5-2"]** ¿Por qué `WHERE id_cuenta NOT IN (SELECT id_cuenta_padre FROM plan_cuenta)` devuelve 0 filas cuando hay un solo `NULL` en la subconsulta?
  * **Respuesta Pop-up:** Porque `x NOT IN (1, 2, NULL)` se expande a `x <> 1 AND x <> 2 AND x <> NULL`. Como `x <> NULL` es `UNKNOWN`, toda la conjunción se vuelve `UNKNOWN`/`FALSE` y `WHERE` descarta todas las filas. `NOT EXISTS` y `EXCEPT` son inmunes.
* **[PREGUNTA-POPUP id="q5-3" ancla="#sec-5-3"]** ¿Qué resuelve `WITH RECURSIVE` que un `JOIN` fijo no puede?
  * **Respuesta Pop-up:** Recorrer árboles o grafos de profundidad arbitraria y desconocida de antemano (como `plan_cuenta` con $N$ niveles) sin escribir un `LEFT JOIN` manual por cada nivel.
* **[PREGUNTA-POPUP id="q5-4" ancla="#sec-5-4"]** ¿Qué diferencia a una función de ventana (`OVER (...)`) de `GROUP BY`?
  * **Respuesta Pop-up:** `GROUP BY` colapsa filas en un resumen perdiendo el detalle; una función de ventana calcula agregados, acumulados o rankings sobre un marco de filas relacionadas **sin colapsar la granularidad original**.
* **[PREGUNTA-POPUP id="q5-5" ancla="#sec-5-4"]** ¿Por qué `SUM(monto) OVER (ORDER BY fecha)` puede producir saltos inesperados cuando hay dos movimientos el mismo día?
  * **Respuesta Pop-up:** Porque el marco por defecto con `ORDER BY` es `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, que suma todos los empates de fecha simultáneamente. Para un acumulado fila por fila se especifica `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` con un criterio de desempate determinista (`ORDER BY fecha, id_movimiento`).
* **[PREGUNTA-POPUP id="q5-6" ancla="#sec-5-5"]** ¿Crear una `VIEW` acelera una consulta compleja?
  * **Respuesta Pop-up:** No. Una vista estándar no persiste datos; solo guarda la consulta y la reejecuta en cada llamada. La que persiste resultados en disco a cambio de desactualización temporal es `MATERIALIZED VIEW`.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 5.1 Orden Lógico de Evaluación en SQL {#sec-5-1}

```text
1. FROM / JOIN → 2. WHERE → 3. GROUP BY → 4. HAVING → 5. WINDOW (OVER)
→ 6. SELECT → 7. DISTINCT → 8. UNION/EXCEPT → 9. ORDER BY → 10. LIMIT/OFFSET
```
Todo filtro sobre columnas base debe ir en `WHERE` (nunca en `HAVING`); para filtrar por resultados de funciones de ventana se envuelve la consulta en un CTE o subconsulta porque `WINDOW` se evalúa después de `WHERE` y `HAVING`.

##### Evidencias Integradas · `GROUP BY` y `HAVING` Verificados (`AST-10`, `AST-19`)
```sql
SELECT
    m.id AS id_mecanico, m.nombre AS mecanico,
    v.placa, v.marca, COUNT(r.fecha_ultimo_ingreso) AS total_reparaciones
FROM mecanico m
INNER JOIN reparar r ON m.id = r.id_mecanico
INNER JOIN vehiculo v ON v.placa = r.placa_vehiculo
GROUP BY m.id, m.nombre, v.placa, v.marca
ORDER BY total_reparaciones DESC;
```
| `id_mecanico` | `mecanico` | `placa` | `marca` | `total_reparaciones` |
| :--- | :--- | :--- | :--- | :---: |
| MEC-01 | Carlos Ramírez | ABC-123 | Toyota | 3 |
| MEC-02 | Laura Gómez | XYZ-789 | Mazda | 2 |
| MEC-01 | Carlos Ramírez | KLM-456 | Renault | 1 |

Complementado en `contabilidad_db` (`AST-19`) con `HAVING COUNT(id_movimiento) > 10` (`1 fila`) y auditoría `HAVING SUM(debe) <> SUM(haber)` (`0 filas`).

---

#### 5.2 Subconsultas Correlacionadas y Trampas con `NULL` {#sec-5-2}

Una subconsulta **correlacionada** referencia columnas de la consulta externa (como las divisiones del Cap. 4); los optimizadores buscan reescribirlas como {{Semi-Join o Anti-Join|g-semijoin}}.

* **Trampa `NOT IN` con `NULL`:** `WHERE id_cuenta NOT IN (SELECT id_cuenta_padre FROM plan_cuenta)` devuelve **0 filas** porque los 20 nodos raíz tienen `id_cuenta_padre = NULL`. Soluciones seguras: **`NOT EXISTS`** o **`EXCEPT`** (`52 filas` verificadas en `AST-19`).
* **Trampa `NULL` en agregaciones:** `COUNT(*)` cuenta todas las filas; `COUNT(col)` ignora nulos; `AVG(col)` divide solo por filas no nulas (`AVG(COALESCE(col, 0))` si nulo significa cero); `SUM(col)` sobre conjunto vacío devuelve `NULL` (usar `COALESCE(SUM(debe), 0)`).

---

#### 5.3 CTEs y `WITH RECURSIVE` {#sec-5-3}

Todo CTE recursivo consta de **4 partes:** miembro ancla (caso base), `UNION ALL` (o `UNION` para deduplicar grafos), miembro recursivo (hace `JOIN` con el propio CTE) y condición de terminación (más `CYCLE ...` en PostgreSQL 14+ contra datos corruptos):

```sql
-- Patrón estructural sobre plan_cuenta (árbol PUC de profundidad variable)
WITH RECURSIVE arbol_cuentas AS (
    SELECT id_cuenta, id_cuenta_padre, codigo, nombre,
           1 AS profundidad, codigo::TEXT AS ruta_jerarquica
    FROM plan_cuenta
    WHERE id_empresa = 1 AND id_cuenta_padre IS NULL
    UNION ALL
    SELECT hijo.id_cuenta, hijo.id_cuenta_padre, hijo.codigo, hijo.nombre,
           padre.profundidad + 1, padre.ruta_jerarquica || ' > ' || hijo.codigo
    FROM plan_cuenta hijo
    INNER JOIN arbol_cuentas padre ON hijo.id_cuenta_padre = padre.id_cuenta
)
SELECT id_cuenta, codigo, nombre, profundidad, ruta_jerarquica
FROM arbol_cuentas ORDER BY ruta_jerarquica;
```

> **`ESTADO: RESUELTO` (HUECO #5 — CTE RECURSIVO EJECUTADO):** Ejecutado en `scripts/labs/05_cte_recursivo.sql`: explosión jerárquica de 4 niveles del PUC desde la clase 1 y consolidación de saldos que sube por el árbol, con salidas reales en §5.3.

---

#### 5.4 Funciones de Ventana (*Window Functions*) {#sec-5-4}

| Familia | Funciones | Uso Típico |
| :--- | :--- | :--- |
| **Ranking** | `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `NTILE(n)` | Top-$N$ por grupo (`1,2,3` vs. `1,1,3` vs. `1,1,2`). |
| **Desplazamiento** | `LAG()`, `LEAD()`, `FIRST_VALUE()`, `LAST_VALUE()` | Comparar contra periodo anterior sin auto-`JOIN`. |
| **Agregación analítica** | `SUM()`, `AVG()`, `COUNT()` con `OVER(...)` | Saldos acumulados cronológicos, promedios móviles y porcentajes sobre el grupo. |

**Trampa `ROWS` vs. `RANGE`:** Por defecto `ORDER BY` en una ventana usa `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` (agrupa empates de fecha en el mismo acumulado). Para un libro mayor auxiliar línea por línea se declara explícitamente `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` con desempate (`ORDER BY fecha, id_movimiento`).

> **`ESTADO: RESUELTO` (HUECO #6 — WINDOW FUNCTIONS EJECUTADAS):** Ejecutado en `scripts/labs/06_window_functions.sql`: libro mayor auxiliar de la cuenta `111005` con `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`, más `RANK()` con participación porcentual y `LAG()`, con salidas reales en §5.4.

---

#### 5.5 Vistas (`VIEW`) vs. Vistas Materializadas (`MATERIALIZED VIEW`) {#sec-5-5}

| Aspecto | `CREATE VIEW` | `CREATE MATERIALIZED VIEW` |
| :--- | :--- | :--- |
| **Almacenamiento** | Ninguno (solo SQL en catálogo). | Persiste el resultado en disco como tabla. |
| **Frescura** | Siempre en tiempo real. | Instantánea estática hasta el próximo `REFRESH` (`CONCURRENTLY` exige índice único). |
| **Rendimiento** | No acelera; apilar vistas puede ocultar `JOIN`s costosos. | Acelera agregaciones masivas y admite sus propios índices `[→ Cap. 7]`. |

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 5]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-semijoin` | *Semi-Join* y *Anti-Join* | Algoritmos internos para `EXISTS` (*Semi-Join*: emite la fila izquierda apenas halla una coincidencia derecha) y `NOT EXISTS` (*Anti-Join*: emite la fila izquierda solo si no existe ninguna coincidencia derecha). |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-05)]
> **ADR-05:** Nunca uses `NOT IN` contra columnas anulables (usa `NOT EXISTS` o `EXCEPT`), emplea `WITH RECURSIVE` con protección contra ciclos para jerarquías de profundidad variable, especifica siempre `ROWS` y desempate determinista en acumulados de funciones de ventana, y reserva `MATERIALIZED VIEW` solo cuando el costo de recalcular en tiempo real supere la tolerancia de frescura del negocio.

---
---

## CAPÍTULO 6 · Normalización Formal y Desnormalización Justificada

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q6-1" ancla="#sec-6-1"]** ¿Puedo deducir dependencias funcionales mirando solo una muestra de 10 filas?
  * **Respuesta Pop-up:** Nunca para confirmarlas. Una muestra solo sirve para **refutar** una DF (dos filas con igual $X$ y distinto $Y$). Confirmar $X \to Y$ exige conocer las reglas de negocio.
* **[PREGUNTA-POPUP id="q6-2" ancla="#sec-6-2"]** ¿Para qué sirven los Axiomas de Armstrong y el cierre de atributos ($X^+$)?
  * **Respuesta Pop-up:** Son el algoritmo exacto para descubrir qué atributos determina $X$, eliminar dependencias redundantes y hallar **todas** las claves candidatas sin adivinar.
* **[PREGUNTA-POPUP id="q6-3" ancla="#sec-6-3"]** ¿Qué significa "pérdida de información" si no borré ninguna columna al dividir la tabla?
  * **Respuesta Pop-up:** Que al reunir las tablas con `NATURAL JOIN` aparecen **tuplas espurias** (filas falsas que jamás existieron), haciendo imposible distinguir los hechos reales de los inventados.
* **[PREGUNTA-POPUP id="q6-4" ancla="#sec-6-4"]** Si FNBC es más estricta que 3FN, ¿por qué muchos esquemas se detienen en 3FN?
  * **Respuesta Pop-up:** Porque 3FN siempre garantiza reunión sin pérdida **y** preservación de dependencias. Existen esquemas donde subir a FNBC obliga a perder una dependencia funcional, impidiendo validarla en una sola tabla sin triggers o `JOIN`s.
* **[PREGUNTA-POPUP id="q6-5" ancla="#sec-6-5"]** ¿Qué atrapan 4FN y 5FN que ni siquiera FNBC detecta?
  * **Respuesta Pop-up:** Una tabla toda-clave cumple FNBC, pero si mezcla dos conjuntos multivaluados independientes sobre el mismo determinante (`Empleado × Competencia × Idioma`) explota en producto cartesiano (**4FN**). La **5FN** resuelve dependencias de reunión cíclicas entre 3 o más atributos.
* **[PREGUNTA-POPUP id="q6-6" ancla="#sec-6-6"]** Guardar `precio_unitario` en `DETALLE_PEDIDO` además de en `PRODUCTO`, ¿viola 3FN?
  * **Respuesta Pop-up:** No. `PRODUCTO.precio_actual` es el precio vigente hoy; `DETALLE_PEDIDO.precio_facturado` es un hecho histórico inmutable del momento de la venta. Sin él, actualizar el catálogo corrompería facturas pasadas.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 6.1 Dependencias Funcionales (DF) y Anomalías {#sec-6-1}

$X \to Y$ se cumple en $R$ si para todo estado válido, $t_1[X] = t_2[X] \implies t_1[Y] = t_2[Y]$. Es trivial si $Y \subseteq X$.

##### Evidencia Integrada · Las 3 Anomalías en 2FN (Taller Hospitalización, `AST-20`)
Esquema original en 2FN con dos cadenas transitivas (`ID_Paciente → Médico_Tratante → {Teléfono, Email, Especialidad}` y `ID_Paciente → Cama_Asignada → Ala_Hospital`):
* **Inserción:** Imposible registrar un médico nuevo hasta que tenga un paciente hospitalizado.
* **Actualización:** Cambiar el teléfono de un médico con 8 pacientes exige editar 8 filas; un fallo parcial deja teléfonos contradictorios.
* **Eliminación:** Borrar el único paciente de la `Cama 305` borra la existencia de la cama y su `Ala Norte`.

---

#### 6.2 Axiomas de Armstrong, Cierre ($X^+$) y Cobertura Mínima ($F_{\min}$) {#sec-6-2}

* **Axiomas (sólidos y completos):** Reflexividad ($Y \subseteq X \implies X \to Y$), Aumentación ($X \to Y \implies XZ \to YZ$) y Transitividad ($X \to Y, Y \to Z \implies X \to Z$). Derivadas: Unión, Descomposición y Pseudotransitividad.
* **Cierre $X^+$:** Inicializar $\text{res} := X$; mientras exista $\alpha \to \beta \in F$ con $\alpha \subseteq \text{res}$, añadir $\beta$ a $\text{res}$. Permite probar $X \to Y \in F^+$ ($Y \subseteq X^+$), superclaves ($X^+ = R$) y claves candidatas (superclaves minimales).
* **Cobertura Mínima ($F_{\min}$):** (1) Descomponer lados derechos a un solo atributo; (2) Eliminar {{atributos extraños|g-atributo-extrano}} en lados izquierdos; (3) Eliminar DFs redundantes que siguen deduciéndose de las restantes.

---

#### 6.3 Propiedades de Toda Descomposición {#sec-6-3}

1. **Reunión sin Pérdida (obligatoria — cero {{tuplas espurias|g-tupla-espuria}}):** En descomposición binaria $(R_1, R_2)$, se cumple si y solo si $(R_1 \cap R_2) \to R_1 \in F^+$ o $(R_1 \cap R_2) \to R_2 \in F^+$. Para $k > 2$ tablas se verifica mediante el {{Algoritmo Chase|g-chase}}.
2. **Preservación de Dependencias:** $(\bigcup F_i)^+ = F^+$. Garantiza que cada regla se valida localmente dentro de su propia tabla con `PK`/`UNIQUE`.

---

#### 6.4 Jerarquía 1FN → 2FN → 3FN → FNBC (y el Dilema 3FN vs. FNBC) {#sec-6-4}

* **1FN (Atomicidad):** Evidencia **Taller Empleados (`AST-20`)**: aplanar `Competencias {Python, Java, SQL}` × `Idiomas {Español, Inglés, Francés}` genera `3 × 3 = 9 filas` repitiendo `Nombre_Empleado`, frente al antipatrón de texto separado por comas (`LIKE '%Python%'` no indexable y con falsos positivos).
* **2FN (Sin dependencias parciales sobre PK compuesta):** Evidencia **Taller Pedidos (`AST-20`)**: de 1 tabla en 1FN con PK `(ID_Pedido, ID_Producto)` se descomponen dependencias parciales (`ID_Pedido`, `ID_Producto`) y luego transitivas (`ID_Cliente`, `ID_Vendedor`) llegando a **5 tablas en 3FN/BCNF**: `CLIENTE`, `VENDEDOR`, `PRODUCTO`, `PEDIDO` y `DETALLE_PEDIDO`.
* **3FN (Para toda DF no trivial $X \to A$, $X$ es superclave o $A$ es {{atributo primo|g-atributo-primo}}):**
  * **Taller Hospitalización (`AST-20`):** 3 tablas en 3FN/BCNF (`CAMA`, `MEDICO`, `HOSPITALIZACION_FINAL`). [Descargar PDF DataBikers](https://jau2002.github.io/porfolio-db-I/Taller%20Normalizaci%C3%B3n_BD1%20Grupo%20DataBikers.pdf)
  * **Taller Envíos (`AST-21` — 43 atributos, 11 DFs):** Aplanamiento 1FN `(num_guia, cod_paquete, cod_evento)` → auditoría de muestra descubre la dependencia parcial `cod_evento → estado_evento` (`TIPO_EVENTO`) → eliminación de 7 transitivas (incluyendo `dest_id → dest_cod_ciudad → cod_zona`) llegando a **11 relaciones en 3FN** sin pérdida y con 11/11 DFs preservadas.
  * **Taller Alquileres (`AST-21` — 14 DFs):** PK 1FN de 4 columnas `(cod_alquiler, cod_cassette, cod_actor, cod_categoria)` → separación entre copia física (`CASSETTE`) y obra (`PELICULA`, migrando `PELICULA_ACTOR` y `PELICULA_CATEGORIA`) + exclusión de derivados `dias_retraso` y `recargo_mora` → **13 relaciones en 3FN**. [Descargar PDF Avanzado](https://jau2002.github.io/porfolio-db-I/taller_normalizacion_avanzado_JaumeSuarez.pdf)
* **FNBC (Para toda DF no trivial $X \to A$, $X$ debe ser superclave) — Caso donde FNBC pierde dependencias:**
  * En `ASIGNACION(Estudiante, Materia, Profesor)` con `DF1: (Estudiante, Materia) → Profesor` y `DF2: Profesor → Materia`, el esquema cumple **3FN** (porque `Materia` es primo), pero viola **FNBC** (`Profesor` no es superclave).
  * Descomponer en `R1(Profesor, Materia)` y `R2(Estudiante, Profesor)` es sin pérdida, pero **pierde la preservación de `DF1`**: ahora un estudiante puede quedar inscrito en la misma materia con dos profesores distintos sin violar ninguna PK/UNIQUE individual. Si validar `DF1` sin triggers es prioritario, el diseño se queda en 3FN.

---

#### 6.5 Más allá de FNBC: 4FN (MVD) y 5FN {#sec-6-5}

* **4FN (Dependencia Multivaluada $X \twoheadrightarrow Y$):** Para toda MVD no trivial, $X$ debe ser superclave.
  * **Re-lectura formal de evidencias (`AST-20`, `AST-21`):** `(ID_Empleado, Competencia, Idioma)` ya cumple FNBC tras extraer `Nombre_Empleado`, pero viola 4FN por las MVDs independientes `ID_Empleado ↠ Competencia` e `ID_Empleado ↠ Idioma`; separarlas en `EMPLEADO_COMPETENCIA` y `EMPLEADO_IDIOMA` reduce $m \times n$ filas a $m + n$. De igual modo, `PELICULA_ACTOR` y `PELICULA_CATEGORIA` en `AST-21` resuelven `cod_pelicula ↠ cod_actor` y `cod_pelicula ↠ cod_categoria` alcanzando 4FN.
* **5FN / PJNF:** Resuelve {{Dependencias de Reunión|g-join-dep}} cíclicas entre 3 o más atributos (como `(Proveedor, Pieza, Proyecto)` descomponible únicamente en 3 proyecciones binarias).

---

#### 6.6 Desnormalización Justificada {#sec-6-6}

Normalizar siempre primero; desnormalizar solo tras medir cuellos de botella de lectura y documentando el mecanismo de sincronización:
* **Snapshot histórico (NO es desnormalización):** `precio_unitario_venta` en `DETALLE_PEDIDO` (`AST-20`) es un hecho inmutable.
* **Resumen inmutable tras cierre (Controlada):** `cierre_periodo.utilidad_neta` en `contabilidad_db` solo se persiste cuando el periodo pasa a `CERRADO`.
* **Contadores mutables:** Alto riesgo de contención `[→ Cap. 8]` y desincronización.
* **Capas analíticas desacopladas:** Mantener OLTP en 3FN y proyectar a vistas materializadas o esquemas dimensionales `[→ Cap. 9]`.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 6]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-atributo-extrano` | Atributo extraño | Atributo dentro de una DF que puede retirarse sin alterar el cierre lógico $F^+$. |
| `g-tupla-espuria` | Tupla espuria | Fila falsa generada al hacer `NATURAL JOIN` tras una descomposición con pérdida de información. |
| `g-chase` | Algoritmo Chase | Procedimiento matricial determinista para probar reunión sin pérdida en descomposiciones de $k \ge 2$ tablas. |
| `g-atributo-primo` | Atributo primo | Atributo que pertenece a al menos una clave candidata de la relación. |
| `g-join-dep` | Dependencia de Reunión | Generalización de MVD a $k$ subconjuntos: $*(R_1, \dots, R_k)$ implica que toda instancia legal equivale a la reunión natural de sus $k$ proyecciones. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-06)]
> **ADR-06:** Diseña todo esquema transaccional en **3FN/4FN** (subiendo a **FNBC** salvo cuando preservar una DF crítica obligue a permanecer en 3FN), verifica reunión sin pérdida, distingue snapshots históricos inmutables de redundancia mutable, y desnormaliza únicamente sobre cuellos de botella medidos con una estrategia explícita de consistencia.

---
---

# BLOQUE III · EL PUENTE AL MOTOR FÍSICO, CONCURRENCIA Y FRONTERA AVANZADA

---

## CAPÍTULO 7 · Almacenamiento en Disco, Anatomía del B-Tree, GiST/GIN y `EXPLAIN ANALYZE`

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q7-1" ancla="#sec-7-1"]** Si hago `SELECT id_cuenta FROM plan_cuenta WHERE id_cuenta = 42`, ¿por qué el motor lee 8 KB del disco aunque mi fila solo pesa 80 bytes?
  * **Respuesta Pop-up:** Porque el motor nunca lee filas sueltas del disco; la unidad mínima de entrada/salida es la **página** (*block*, de 8 KB por defecto en PostgreSQL). Toda lectura carga páginas completas en la memoria compartida (*shared buffers*).
* **[PREGUNTA-POPUP id="q7-2" ancla="#sec-7-2"]** ¿Por qué usar `UUIDv4` (aleatorio) como clave primaria degrada el rendimiento de escritura en tablas grandes frente a `BIGINT IDENTITY` o `UUIDv7`?
  * **Respuesta Pop-up:** Porque un B-Tree mantiene las claves ordenadas. `BIGINT IDENTITY` y `UUIDv7` insertan siempre al final (extremo derecho del árbol), llenando páginas limpiamente en memoria caché. `UUIDv4` inserta en posiciones aleatorias por todo el árbol, provocando constantes *page splits* (fragmentación al ~50%), más escrituras en disco y mayor desgaste de caché.
* **[PREGUNTA-POPUP id="q7-3" ancla="#sec-7-3"]** Si tengo un índice compuesto en `(id_empresa, fecha)`, ¿sirve para acelerar `WHERE fecha = '2026-05-01'`?
  * **Respuesta Pop-up:** En un B-Tree estándar, generalmente no (o lo hace de forma muy ineficiente). Un índice compuesto ordena primero por `id_empresa` y solo dentro de cada empresa por `fecha` (regla del prefijo izquierdo). Filtrar solo por la segunda columna equivale a buscar en una guía telefónica ordenada por apellido conociendo únicamente el nombre.
* **[PREGUNTA-POPUP id="q7-4" ancla="#sec-7-3"]** ¿En qué escenario crear un índice B-Tree vuelve más lenta una consulta o el sistema en general?
  * **Respuesta Pop-up:** En dos escenarios: (1) Cuando la consulta devuelve un porcentaje alto de la tabla (baja selectividad, ej. >15–20% de filas), leer el índice y saltar aleatoriamente al *heap* es más lento que un barrido secuencial continuo; (2) En tablas con escrituras masivas, cada índice extra multiplica el costo de `INSERT`/`UPDATE`/`DELETE` y el tráfico WAL.
* **[PREGUNTA-POPUP id="q7-5" ancla="#sec-7-4"]** ¿Cómo puede un índice cubriente (`INCLUDE`) responder una consulta sin tocar la tabla principal?
  * **Respuesta Pop-up:** Guardando las columnas extra directamente en las hojas del índice, el motor ejecuta un *Index-Only Scan*. En PostgreSQL, además consulta el *Visibility Map* para confirmar que todos los registros de esa página son visibles para la transacción actual antes de evitar el salto al *heap*.
* **[PREGUNTA-POPUP id="q7-6" ancla="#sec-7-5"]** ¿Por qué un índice B-Tree no sirve para impedir traslapes de rangos de fechas en `periodo_contable` y se necesita `GiST`?
  * **Respuesta Pop-up:** Porque un B-Tree exige un orden total lineal unidimensional (`<`, `=`, `>`). Los intervalos de fechas `[inicio, fin]` son bidimensionales y la operación de traslape (`&&`) no define un orden lineal; `GiST` agrupa rangos en cajas envolventes jerárquicas que sí permiten buscar intersecciones eficientemente.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 7.1 Organización Física en Disco: Páginas Heap, Tuplas y TOAST {#sec-7-1}

Un RDBMS no guarda las tablas como listas en memoria, sino como archivos de datos divididos en bloques fijos llamados **páginas** (*pages* o *blocks*, de **8 KB** por defecto en PostgreSQL) dentro del área de datos principal llamada **{{Heap|g-heap}}**.

##### Anatomía Interna de una Página Heap (8 KB en PostgreSQL)
```text
+-------------------------------------------------------------------------+
| Page Header (24 bytes): LSN del WAL, punteros a espacio libre, flags    |
+-------------------------------------------------------------------------+
| ItemIdData (Array de punteros de 4 bytes -> crece hacia abajo ↓)        |
| [ptr 1][ptr 2][ptr 3] ...                                               |
+-------------------------------------------------------------------------+
|                        ESPACIO LIBRE DE LA PÁGINA                       |
+-------------------------------------------------------------------------+
|                      ... [Tupla 3][Tupla 2][Tupla 1]                    |
| (Tuplas físicas con encabezado de 23 bytes + datos -> crecen arriba ↑)  |
+-------------------------------------------------------------------------+
```

* **Dirección física ({{CTID|g-ctid}}):** Cada tupla se localiza por su par `(número_de_página, índice_en_el_array_de_punteros)`, por ejemplo `(42, 7)`. Los índices no guardan filas completas; guardan la clave ordenada y el `ctid` que apunta a la página del *heap*.
* **Encabezado de tupla (*Tuple Header*):** En PostgreSQL cada fila paga ~23 bytes fijos de metadatos (incluyendo información de visibilidad transaccional `[→ Cap. 8: MVCC]` y el *null bitmap*) más alineamiento de memoria (*padding*). Por eso ordenar columnas de mayor a menor alineamiento (`BIGINT`/`TIMESTAMPTZ` antes de `INT`/`SMALLINT`/`BOOLEAN`) reduce bytes desperdiciados en tablas de cientos de millones de filas.
* **{{TOAST|g-toast}} (*The Oversized-Attribute Storage Technique*):** Como PostgreSQL no permite que una fila cruce el límite de una página de 8 KB, cuando un valor variable (`TEXT`, `JSONB`, `BYTEA`) supera ~2 KB, el motor lo comprime automáticamente y, si sigue siendo grande, lo trocea fuera de línea en una tabla auxiliar TOAST, dejando en la página principal solo un puntero de 18 bytes.
* **Factor de llenado ({{`FILLFACTOR`|g-fillfactor}}):** Por defecto las tablas se llenan al 100%. Bajarlo (ej. a 80%) en tablas con muchos `UPDATE` deja espacio libre en la misma página para actualizaciones locales sin reescribir índices ({{HOT Update|g-hot-update}}).

---

#### 7.2 Anatomía Real del Árbol B+ (*B-Tree* en PostgreSQL) {#sec-7-2}

El índice estándar de los RDBMS (denominado `B-Tree`, implementado técnicamente como un **B+ Tree** con concurrencia optimizada *Lehman-Yao*) es un árbol **balanceado** de alto grado de ramificación (*fan-out*):

```text
                       [ Nodo Raíz (Página 8 KB) ]
                         (claves guía: 500 | 1200)
                        /            |            \
                       ▼             ▼             ▼
           [ Nodo Interno ]   [ Nodo Interno ]   [ Nodo Interno ]
            (100 | 300)        (700 | 950)        (1500 | 2000)
              /    |   \
             ▼     ▼    ▼
       [Hoja 1] ↔ [Hoja 2] ↔ [Hoja 3] ↔ ... (lista doblemente enlazada)
       (clave + ctid hacia Heap)
```

##### Propiedades que Explican su Velocidad
1. **Altura logarítmica mínima ($O(\log_B N)$):** Como cada página de 8 KB almacena entre 250 y 400 claves `BIGINT`, un árbol de apenas **3 niveles** (raíz → interno → hoja) indexa más de **20–40 millones de filas**, y uno de **4 niveles** supera los miles de millones. Localizar cualquier fila requiere solo 3 o 4 lecturas de página (casi siempre con raíz e internos residentes en RAM).
2. **Hojas enlazadas bidireccionalmente:** Todas las claves y sus `ctid` residen en el nivel hoja, enlazadas de izquierda a derecha y viceversa. Esto permite resolver consultas de rango (`WHERE fecha BETWEEN ...`, `ORDER BY ... DESC`) bajando una sola vez hasta el inicio del rango y recorriendo secuencialmente las hojas.
3. **Inserciones y {{*Page Splits*|g-page-split}}:** Cuando una página hoja está llena y llega una nueva clave en su rango, el motor divide la página en dos páginas medio llenas (~50%) y promueve una clave separadora al nodo padre.
4. **Impacto del tipo de clave primaria en el B-Tree:**
   * **`BIGINT GENERATED ALWAYS AS IDENTITY` (monótono creciente):** Todas las inserciones entran en la última página derecha (se mantiene caliente en caché) con una densidad de llenado cercana al ~90%.
   * **`UUIDv4` (aleatorio):** Cada inserción golpea una página hoja al azar a lo largo de todo el árbol, maximizando fallos de caché (*cache misses*), *page splits* frecuentes, fragmentación del índice y tráfico WAL.
   * **`UUIDv7` (ordenable por timestamp):** Combina generación descentralizada de 128 bits con prefijo temporal monótono, restaurando localidad de inserción similar a `BIGINT` (a cambio del doble de ancho en bytes: 16 vs. 8).

---

#### 7.3 Índices Compuestos, Selectividad e Índices Cubrientes (`INCLUDE`) {#sec-7-3}

##### Orden de Columnas en Índices Compuestos (Regla del Prefijo Izquierdo)
Un índice sobre `(A, B, C)` ordena físicamente las entradas primero por `A`, ante empate por `B`, y ante empate por `C`.
* **Consultas aceleradas:** `WHERE A = ?`, `WHERE A = ? AND B = ?`, `WHERE A = ? AND B = ? AND C > ?`.
* **Consultas NO aceleradas eficientemente:** `WHERE B = ?` o `WHERE C = ?` (rompen el prefijo izquierdo).
* **Regla de oro *Equality-First, Range-Last*:** Coloca primero las columnas filtradas por **igualdad (`=`)** (especialmente las de alta {{selectividad|g-selectividad}} o particionamiento lógico como `id_empresa`) y al final la columna filtrada por **rango (`BETWEEN`, `>`, `<`)** o usada en `ORDER BY`. Apenas aparece un operador de rango en una columna del índice, el árbol deja de aprovechar las columnas situadas a su derecha para búsquedas puntuales.

##### Índices Parciales (`WHERE`) e Índices Funcionales
* **Índice parcial:** Indexa solo un subconjunto de filas (`CREATE INDEX idx_asientos_borrador ON asiento(id_periodo) WHERE estado = 'BORRADOR'`). Si el 98% de los asientos están `CONTABILIZADO`, el índice ocupa una fracción mínima de disco y RAM.
* **Trampa de expresiones no {{SARGables|g-sargable}}:** Aplicar una función sobre la columna indexada (`WHERE EXTRACT(YEAR FROM fecha) = 2026` o `WHERE LOWER(codigo) = 'cop'`) impide usar un B-Tree normal sobre `fecha` o `codigo`. Solución: reescribir el predicado como rango (`fecha >= '2026-01-01' AND fecha < '2027-01-01'`) o crear un índice funcional sobre la expresión exacta (`ON tabla (LOWER(codigo))`).

##### Índice Cubriente (`INCLUDE`) e *Index-Only Scan*
Un **índice cubriente** incluye en sus páginas hoja columnas adicionales no clave que la consulta solo necesita proyectar (`SELECT`), evitando saltar al *heap* para recuperarlas:
```sql
CREATE INDEX idx_mov_cuenta_cubriente
ON movimiento (id_cuenta, id_asiento)
INCLUDE (debe, haber);
```
* **Ventaja:** `debe` y `haber` no engordan los nodos internos del B-Tree (mantiene el *fan-out* alto), pero permiten que `SELECT SUM(debe) - SUM(haber) FROM movimiento WHERE id_cuenta = 15` se resuelva mediante un **Index-Only Scan**.
* **Requisito oculto en PostgreSQL:** Para omitir el acceso al *heap*, el motor consulta el **{{Visibility Map|g-visibility-map}}** y verifica que todas las filas de la página referenciada sean visibles para todas las transacciones activas (si la página fue modificada recientemente y `VACUUM` aún no la marcó como *all-visible*, hará un *Heap Fetch* parcial).

---

#### 7.4 Más allá del B-Tree: GiST, GIN y BRIN {#sec-7-4}

| Tipo de Índice | Estructura Interna | Operadores y Tipos Óptimos | Compromiso Principal |
| :--- | :--- | :--- | :--- |
| **B-Tree** | Árbol balanceado de orden lineal. | `=`, `<`, `<=`, `>`, `>=`, `BETWEEN`, `IS NULL`, `LIKE 'prefijo%'`, `ORDER BY`. | No sirve para búsquedas por contenido interno (`%texto%`), arreglos ni solapamiento de rangos. |
| **GiST** (*Generalized Search Tree*) | Árbol balanceado de regiones envolventes (*bounding boxes*). | Rangos temporales (`&&`, `@>`), geometrías (PostGIS), búsqueda por similitud/vecino más cercano (`<->`) y restricciones **`EXCLUDE`**. | Búsquedas con posible solapamiento de ramas (a veces inspecciona más de un camino). |
| **GIN** (*Generalized Inverted Index*) | Índice invertido (mapea cada elemento interno a la lista de tuplas que lo contienen). | `JSONB` (`@>`, `?`), arreglos (`ANY`, `&&`), búsqueda de texto completo (`tsvector @@ tsquery`) y trigramas (`LIKE '%subcadena%'`). | Lecturas muy rápidas sobre valores compuestos, pero **escrituras costosas** (un solo `INSERT` con 50 claves JSON actualiza 50 entradas del índice). |
| **BRIN** (*Block Range Index*) | Guarda solo `(min, max)` por cada bloque de $N$ páginas consecutivas (ej. 128 páginas). | Tablas inmensas (decenas de millones de filas) **físicamente correlacionadas en disco** (ej. logs o transacciones cronológicas por `created_at`). | Ocupa kilobytes en lugar de gigabytes; inútil si los datos no están físicamente ordenados por esa columna. |

##### Evidencia Integrada · Uso Real de B-Tree y GiST en `contabilidad_db` (`AST-05`, `AST-17`, `AST-18`)
* **Índices y restricciones verificadas (`07_Diccionario_de_Datos.pdf`):** Además de los índices B-Tree automáticos de las 12 PK (`BIGINT IDENTITY`, óptimas para inserción secuencial al extremo derecho) y las 12 `UNIQUE`, el esquema incorpora **5 índices explícitos** y **1 índice `GiST`** respaldando la restricción `EXCLUDE USING gist` sobre `periodo_contable` para bloquear traslapes de fechas por empresa.
* **Justificación en selección de motor (`03_Analisis_Seleccion_RDBMS-2.pdf`):** La disponibilidad nativa de `EXCLUDE USING gist` e índices cubrientes con `INCLUDE` fue uno de los argumentos técnicos que inclinó la selección hacia PostgreSQL sobre MySQL/MariaDB.

---

#### 7.5 Lectura Crítica de `EXPLAIN (ANALYZE, BUFFERS)` {#sec-7-5}

El comando `EXPLAIN` muestra el plan **estimado** por el optimizador; `EXPLAIN (ANALYZE, BUFFERS)` **ejecuta realmente la consulta** y compara las estimaciones contra la realidad física:

* **Nodos de acceso más frecuentes:**
  * `Seq Scan`: Lee la tabla completa página por página (eficiente en tablas pequeñas o cuando se recupera un alto porcentaje de filas).
  * `Index Scan`: Recorre el B-Tree y salta a las páginas del *heap* para recuperar cada fila.
  * `Bitmap Index Scan` + `Bitmap Heap Scan`: Cuando el índice devuelve muchas filas dispersas, primero construye un mapa de bits de páginas en memoria y luego lee el *heap* en orden físico secuencial para evitar saltos aleatorios repetidos a la misma página.
  * `Index-Only Scan`: Satisface toda la consulta desde el índice (verificar `Heap Fetches: 0` para confirmar que no tocó el *heap*).
* **Las 4 métricas que delatan un problema real:**
  1. **Desviación de cardinalidad (`rows=10` estimado vs. `actual rows=150000`):** Señal directa de estadísticas desactualizadas (`ANALYZE`) o columnas fuertemente correlacionadas que llevan al optimizador a elegir el algoritmo de `JOIN` equivocado (*Nested Loop* en lugar de *Hash Join*).
  2. **`Buffers: shared hit` vs. `shared read`:** `hit` significa página servida desde caché RAM; `read` significa lectura física desde disco/SO (mucho más lenta).
  3. **`Rows Removed by Filter` alto:** Indica que el motor leyó demasiadas filas para descartar casi todas; suele señalar un índice faltante o mal ordenado.
  4. **`Sort Method: external merge Disk`:** El ordenamiento excedió `work_mem` y se derramó a archivos temporales en disco.

> **`ESTADO: RESUELTO` (HUECO #7 — BENCHMARK `EXPLAIN (ANALYZE, BUFFERS)` SOBRE 1M DE FILAS):** Ejecutado en `scripts/labs/00_seed.sql` + `07_benchmark_indices.sql` sobre 1.000.016 movimientos (81 MB): `Parallel Seq Scan` 32,238 ms / 10.310 páginas, B-Tree compuesto 1,063 ms / 977 páginas y cubriente `INCLUDE` 0,312 ms / 15 páginas con `Heap Fetches: 0`.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 7]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-heap` | *Heap* (Archivo de datos) | Estructura de almacenamiento principal donde residen las tuplas completas de una tabla, organizadas en páginas de 8 KB sin un orden lógico garantizado. |
| `g-ctid` | `ctid` | Identificador físico interno de una versión de tupla en PostgreSQL, con formato `(página, desplazamiento)`. Cambia cada vez que una fila se actualiza o se compacta. |
| `g-toast` | TOAST | *The Oversized-Attribute Storage Technique*. Mecanismo automático de PostgreSQL que comprime y almacena fuera de línea valores grandes (>2 KB) en una tabla auxiliar para respetar el límite de página de 8 KB. |
| `g-fillfactor` | `FILLFACTOR` | Porcentaje de llenado máximo (10–100%) al que el motor carga las páginas durante `INSERT`, reservando el resto del espacio para futuras actualizaciones locales. |
| `g-hot-update` | *HOT Update* | *Heap-Only Tuple Update*. Optimización de PostgreSQL que permite actualizar una fila dentro de la misma página sin modificar ningún índice, siempre que ninguna columna indexada cambie y haya espacio libre en la página. |
| `g-page-split` | *Page Split* (División de página) | Operación costosa en un B-Tree cuando se intenta insertar una clave en una página llena: el motor asigna una página nueva, reparte las entradas mitad y mitad, y actualiza el nodo padre. |
| `g-selectividad` | Selectividad | Proporción de filas de una tabla que satisface un filtro. Alta selectividad = muy pocas filas coinciden (ej. buscar por `nit` o `id_asiento` → ideal para índice); baja selectividad = muchas filas coinciden (ej. `estado = 'CONTABILIZADO'` → suele preferir `Seq Scan`). |
| `g-sargable` | Predicado *SARGable* | *Search ARGument ABLE*. Condición en `WHERE` escrita de forma que el motor puede aprovechar un índice (columna limpia a un lado del operador, sin envolverla en funciones o operaciones aritméticas). |
| `g-visibility-map` | *Visibility Map* | Mapa de bits auxiliar por tabla en PostgreSQL (2 bits por página) que indica si todas las tuplas de una página son visibles para todas las transacciones activas, permitiendo *Index-Only Scans* sin consultar el *heap*. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-07)]
> **ADR-07:** Elige claves primarias monótonas y compactas (`BIGINT IDENTITY` o `UUIDv7`), diseña índices compuestos siguiendo la regla *igualdad primero, rango al final*, añade `INCLUDE` para convertir consultas calientes en *Index-Only Scans*, reserva `GiST` para rangos/geometrías y `GIN` para JSONB/texto, y valida siempre el impacto con `EXPLAIN (ANALYZE, BUFFERS)` midiendo `shared hit/read` y estimaciones de cardinalidad.

---
---

## CAPÍTULO 8 · Transacciones, ACID, Concurrencia (MVCC), Deadlocks y WAL

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q8-1" ancla="#sec-8-1"]** En ACID, ¿qué significa realmente la "C" (Consistencia) y por qué depende tanto del desarrollador como del motor?
  * **Respuesta Pop-up:** Significa llevar la base de datos de un estado válido a otro estado válido respetando todas las invariantes del dominio. El motor garantiza las reglas que declaraste (`PK`, `FK`, `CHECK`, `EXCLUDE`), pero si el programador olvida declarar una regla o escribe un `UPDATE` erróneo que descuadra la lógica de negocio, el motor no puede adivinarla.
* **[PREGUNTA-POPUP id="q8-2" ancla="#sec-8-2"]** ¿Qué es el *Write Skew* (sesgo de escritura) y por qué ni siquiera `REPEATABLE READ` en PostgreSQL lo detiene?
  * **Respuesta Pop-up:** Ocurre cuando dos transacciones simultáneas leen la misma instantánea (*snapshot*), verifican que una regla sobre varias filas se cumple y luego cada una modifica **una fila distinta** rompiendo la regla global al confirmar. Como nunca tocaron la misma fila, el aislamiento por instantánea no detecta conflicto; solo `SERIALIZABLE` o un bloqueo explícito lo impide.
* **[PREGUNTA-POPUP id="q8-3" ancla="#sec-8-3"]** En PostgreSQL, si selecciono el nivel `READ UNCOMMITTED`, ¿puedo sufrir lecturas sucias (*Dirty Reads*)?
  * **Respuesta Pop-up:** No. El estándar SQL permite que un motor ofrezca un nivel más estricto que el solicitado; por su arquitectura MVCC, PostgreSQL trata `READ UNCOMMITTED` exactamente igual que `READ COMMITTED`, por lo que las lecturas sucias nunca ocurren en PostgreSQL.
* **[PREGUNTA-POPUP id="q8-4" ancla="#sec-8-4"]** ¿Cómo logra MVCC que un reporte largo leyendo millones de filas no bloquee a los usuarios que están insertando y actualizando?
  * **Respuesta Pop-up:** Manteniendo múltiples versiones físicas de cada fila marcadas con los IDs de transacción que la crearon (`xmin`) y la reemplazaron (`xmax`). Cada consulta lee únicamente las versiones válidas para su instantánea temporal sin pedir bloqueos de lectura que frenen escrituras.
* **[PREGUNTA-POPUP id="q8-5" ancla="#sec-8-4"]** Si MVCC no bloquea lecturas, ¿cuál es el precio oculto que cobra en producción?
  * **Respuesta Pop-up:** Cada `UPDATE` y `DELETE` deja versiones antiguas ("tuplas muertas") ocupando disco (*bloat*). Si `AUTOVACUUM` no las limpia a tiempo (o una transacción abierta durante horas retiene una instantánea vieja), la tabla y los índices crecen descontroladamente y las consultas se degradan.
* **[PREGUNTA-POPUP id="q8-6" ancla="#sec-8-6"]** Si una transacción hace `COMMIT` y un milisegundo después se va la luz, ¿cómo sabe el motor qué cambios sobrevivieron si los datos aún estaban en memoria RAM?
  * **Respuesta Pop-up:** Gracias al **WAL (*Write-Ahead Logging*)**: antes de devolver `COMMIT` exitoso al cliente, el motor escribe y sincroniza en disco (`fsync`) el registro secuencial de los cambios en el archivo WAL. Al reiniciar, reproduce (*REDO*) el WAL sobre las páginas de disco recuperando el estado exacto.

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 8.1 Transacciones y Propiedades ACID {#sec-8-1}

Una **transacción** (`BEGIN ... COMMIT / ROLLBACK`) agrupa una o más operaciones SQL en una unidad indivisible de trabajo. Sus cuatro propiedades forman el contrato fundamental de un RDBMS transaccional:

* **Atomicidad (A — Todo o nada):** Si una transacción que inserta la cabecera de `asiento` y 4 líneas en `movimiento` falla en la línea 3 (por error de red, restricción `CHECK` o caída del servidor), el motor revierte completamente la cabecera y las líneas 1 y 2. Nunca quedan asientos a medias.
* **Consistencia (C — Preservación de invariantes):** Toda transacción confirmada transita la base de datos de un estado que cumple todas las restricciones (`PK`, `FK`, `UNIQUE`, `CHECK`, `EXCLUDE`, triggers de negocio) a otro estado igualmente válido.
* **Aislamiento (I — Control de interferencia concurrente):** Define en qué medida los cambios intermedios de una transacción en curso son visibles para otras transacciones simultáneas. Mayor aislamiento reduce anomalías a cambio de mayor contención o reintentos.
* **Durabilidad (D — Persistencia ante fallos):** Una vez que el motor confirma `COMMIT`, los cambios sobreviven a caídas de proceso, reinicios del sistema operativo o cortes eléctricos.

---

#### 8.2 Anomalías de Concurrencia (De Lectura Sucia a *Write Skew*) {#sec-8-2}

Cuando dos sesiones (`S1` y `S2`) ejecutan en paralelo sobre el mismo esquema, pueden producirse cinco anomalías progresivamente más sutiles:

| Anomalía | Mecánica de 2 Sesiones | Consecuencia Real |
| :--- | :--- | :--- |
| **Lectura Sucia (*Dirty Read*)** | `S1` actualiza un saldo sin hacer `COMMIT`; `S2` lee ese valor provisional; luego `S1` hace `ROLLBACK`. | `S2` tomó decisiones financieras basadas en un dato que nunca existió oficialmente. |
| **Lectura No Repetible (*Non-Repeatable Read*)** | `S1` lee `estado` de un periodo (`ABIERTO`); `S2` actualiza a `CERRADO` y hace `COMMIT`; `S1` vuelve a leer la misma fila y obtiene `CERRADO`. | Dos consultas dentro de la misma transacción ven estados contradictorios de la misma fila. |
| **Lectura Fantasma (*Phantom Read*)** | `S1` cuenta movimientos del asiento 10 (`COUNT = 2`); `S2` inserta un tercer movimiento y hace `COMMIT`; `S1` repite el conteo y obtiene `3`. | Aparecen o desaparecen filas nuevas que cumplen el mismo predicado `WHERE` a mitad de una transacción. |
| **Actualización Perdida (*Lost Update*)** | `S1` y `S2` leen `stock = 10`; `S1` calcula `10 - 2 = 8` y escribe `8`; `S2` calcula `10 - 3 = 7` y sobrescribe con `7`. | El descuento de `S1` desaparece silenciosamente (el stock real debía ser `5`). |
| **Sesgo de Escritura (*Write Skew*)** | Regla: *"al menos 1 médico debe quedar de guardia"* (hay 2: Ana y Luis). `S1` y `S2` leen que hay 2 de guardia; `S1` marca libre a Ana y `S2` marca libre a Luis; ambas confirman sin chocar en la misma fila. | Al final quedan **0 médicos de guardia** rompiendo la invariante global (mismo riesgo al validar saldos distribuidos entre varias cuentas). |

---

#### 8.3 Niveles de Aislamiento: Estándar ANSI SQL vs. Realidad en PostgreSQL {#sec-8-3}

| Nivel de Aislamiento | Dirty Read | Non-Repeatable Read | Phantom Read | Write Skew | Comportamiento Real en PostgreSQL |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **`READ UNCOMMITTED`** | Posible (ANSI) / **Imposible (PG)** | Posible | Posible | Posible | PostgreSQL lo mapea internamente a `READ COMMITTED`. |
| **`READ COMMITTED`** *(defecto en PG)* | Imposible | **Posible** | **Posible** | **Posible** | Cada sentencia SQL individual ve una instantánea nueva con todo lo confirmado antes de que esa sentencia inicie. |
| **`REPEATABLE READ`** | Imposible | Imposible | Posible (ANSI) / **Imposible (PG)** | **Posible** | Implementa **{{Snapshot Isolation|g-snapshot-isolation}}**: toda la transacción ve la instantánea del inicio de la primera consulta. Si dos transacciones actualizan la **misma fila**, la segunda falla con error de serialización (`40001`). |
| **`SERIALIZABLE`** | Imposible | Imposible | Imposible | **Imposible** | Implementa **{{SSI|g-ssi}}** (*Serializable Snapshot Isolation*): rastrea dependencias lectura-escritura sin bloquear lecturas y aborta con `SQLSTATE 40001` cualquier ciclo que equivaldría a un orden no serial. Exige lógica de **reintento** en la aplicación cliente. |

---

#### 8.4 MVCC (*Multi-Version Concurrency Control*) y su Costo Operativo {#sec-8-4}

En lugar de bloquear filas cada vez que alguien lee un registro (lo que paralizaría reportes sobre tablas activas), PostgreSQL implementa **MVCC**: **los lectores nunca bloquean a los escritores, y los escritores nunca bloquean a los lectores**.

##### Cómo Funciona a Nivel de Tupla
Cada transacción que escribe recibe un identificador incremental **{{`XID`|g-xid}}**. Cada versión física de una fila en el *heap* guarda dos campos invisibles en su encabezado:
* **`xmin`:** `XID` de la transacción que insertó esta versión de la fila.
* **`xmax`:** `0` si la fila sigue vigente, o el `XID` de la transacción que la eliminó o la reemplazó mediante un `UPDATE`.

* **Qué hace realmente un `UPDATE` en PostgreSQL:** No sobrescribe los bytes en su sitio; marca la tupla vieja con `xmax = XID_actual` e inserta una **nueva versión física** de la fila con `xmin = XID_actual`.
* **Regla de visibilidad:** Una consulta solo ve una tupla si `xmin` ya hizo `COMMIT` antes de su instantánea y `xmax` es `0` o pertenece a una transacción no confirmada (o posterior a la instantánea).

##### El Costo Oculto de MVCC: Tuplas Muertas, *Bloat* y `VACUUM`
* **Tuplas muertas y {{*Bloat*|g-bloat}}:** Cuando ya ninguna transacción activa puede ver una versión vieja, esa tupla se convierte en basura ocupando espacio en las páginas del *heap* y en los índices.
* **{{`VACUUM` / `AUTOVACUUM`|g-vacuum}}:** Proceso de mantenimiento en segundo plano que marca el espacio de las tuplas muertas como reutilizable para nuevas inserciones (sin devolver archivos al SO salvo `VACUUM FULL`, que bloquea la tabla), actualiza el *Visibility Map* y congela `XID`s antiguos para prevenir el **{{desbordamiento de XID|g-xid-wraparound}}** (límite de 32 bits ≈ 2 mil millones de transacciones).
* **Antipatrón crítico:** Dejar transacciones abiertas en estado `idle in transaction` durante horas impide que `AUTOVACUUM` limpie cualquier tupla muerta creada después de que esa transacción inició, disparando el *bloat* en toda la base de datos.

##### Evidencia Integrada · Evaluación de MVCC en el Proyecto Contable (`AST-05`)
En `03_Analisis_Seleccion_RDBMS-2.pdf` se comparó la arquitectura MVCC de PostgreSQL frente a Oracle, MySQL y MariaDB como criterio decisivo para permitir la generación en tiempo real de reportes contables (*Balance General* y *Estado de Resultados*) sobre `movimiento` sin bloquear la captura concurrente de nuevos asientos.

---

#### 8.5 Bloqueos (*Locks*) y *Deadlocks* {#sec-8-5}

Aunque MVCC elimina conflictos lectura–escritura, **dos escrituras concurrentes sobre la misma fila sí se bloquean entre sí** para evitar sobrescrituras:
* **Bloqueo pesimista explícito (`SELECT ... FOR UPDATE`):** Adquiere un candado exclusivo sobre las filas seleccionadas hasta el `COMMIT`/`ROLLBACK`. Útil para prevenir *Lost Updates* o *Write Skew* en puntos calientes (ej. al cerrar un `periodo_contable` bloqueando la fila del periodo antes de generar `cierre_periodo`).
* **Anatomía de un *Deadlock* (Abrazo Mortal):**
  * `S1` bloquea la fila `cuenta 100` y pide bloqueo sobre `cuenta 200`.
  * `S2` bloquea la fila `cuenta 200` y pide bloqueo sobre `cuenta 100`.
  * Ninguna puede avanzar. El motor detecta el ciclo en el **{{Grafo de Espera|g-wait-for-graph}}** tras `deadlock_timeout` (1 segundo por defecto en PostgreSQL) y **aborta una de las dos transacciones** (`SQLSTATE 40P01`) para liberar a la otra.
* **Regla de prevención determinista:** Ordenar siempre la adquisición de bloqueos bajo un criterio global consistente (ej. bloquear cuentas siempre en orden ascendente de `id_cuenta`: primero `100`, luego `200`). Si todas las transacciones adquieren recursos en el mismo orden estricto, es matemáticamente imposible formar un ciclo.

---

#### 8.6 Durabilidad y WAL (*Write-Ahead Logging*) {#sec-8-6}

Modificar páginas de 8 KB repartidas aleatoriamente por un archivo de datos de 50 GB en cada `COMMIT` sería demasiado lento (E/S aleatoria en disco) y peligroso ante apagones (*torn writes*).

**Principio del WAL:** *Ninguna página de datos modificada puede escribirse al disco principal antes de que el registro de su cambio haya sido escrito y sincronizado en el archivo secuencial de bitácora (WAL).*

```text
[ Transacción UPDATE / INSERT ]
       │
       ├──► 1. Modifica página en RAM (Shared Buffers) — instantáneo
       ├──► 2. Escribe registro secuencial en WAL Buffer
       └──► 3. Al COMMIT: fuerza escritura física del WAL a disco (fsync) ──► OK al cliente
                                                                                │
       (En segundo plano, asíncrono)                                            ▼
       └──► 4. {{Checkpoint|g-checkpoint}} vuelca páginas sucias de RAM al archivo Heap
```

* **Por qué es rápido y seguro a la vez:** Al `COMMIT`, el motor solo hace una **escritura secuencial** pequeña al final del archivo WAL (con {{`fsync`|g-fsync}}) en lugar de escribir múltiples páginas aleatorias del *heap* e índices.
* **Recuperación ante fallos (*Crash Recovery*):** Si el servidor pierde energía antes de que un *checkpoint* baje las páginas modificadas de RAM al *heap*, al arrancar nuevamente PostgreSQL lee el WAL desde el último *checkpoint* confirmado y reaplica (*REDO*) cada transacción confirmada, reconstruyendo sin pérdida el estado exacto. (El mismo flujo WAL es la base técnica de la replicación física y de la recuperación a un punto exacto en el tiempo — *PITR*).

> **`ESTADO: RESUELTO` (HUECO #8 — DEMOS DE 2 SESIONES EN POSTGRESQL):** Ejecutado en `scripts/labs/08_run.sh` con dos clientes `psql` simultáneos: lectura no repetible bajo `READ COMMITTED` (100.000 → 250.000) e inmunidad bajo `REPEATABLE READ`, *write skew* confirmado bajo `REPEATABLE READ` (saldo final −1.000.000) y rechazado bajo `SERIALIZABLE` con `40001`, y *deadlock* real con `40P01`.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 8]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-snapshot-isolation` | *Snapshot Isolation* | Técnica de aislamiento donde toda la transacción lee desde una fotografía congelada del estado confirmado al inicio de la transacción, rechazando escrituras concurrentes solo si tocan la misma fila. |
| `g-ssi` | SSI (*Serializable Snapshot Isolation*) | Algoritmo usado por PostgreSQL para implementar `SERIALIZABLE` sin bloqueos de lectura tradicionales: monitoriza patrones peligrosos de lectura-escritura entre transacciones concurrentes y aborta una si amenaza la serializabilidad. |
| `g-xid` | `XID` (*Transaction ID*) | Número entero incremental asignado por PostgreSQL a cada transacción que modifica datos, utilizado en los campos `xmin`/`xmax` de cada tupla para decidir su visibilidad. |
| `g-bloat` | *Bloat* (Inflado de tablas/índices) | Espacio físico desperdiciado dentro de archivos de tablas e índices ocupado por tuplas muertas que aún no han sido recicladas o compactadas, degradando caché y velocidad de escaneo. |
| `g-vacuum` | `VACUUM` / `AUTOVACUUM` | Proceso de mantenimiento de PostgreSQL que recupera espacio de tuplas muertas dejadas por MVCC, actualiza estadísticas y congela transacciones antiguas. |
| `g-xid-wraparound` | Desbordamiento de `XID` (*Wraparound*) | Fallo crítico prevenido por `AUTOVACUUM`: como `XID` usa 32 bits, tras ~2,000 millones de transacciones el contador daría la vuelta y las filas viejas parecerían "del futuro" si no fueron congeladas (*frozen*) previamente. |
| `g-wait-for-graph` | Grafo de Espera (*Wait-For Graph*) | Grafo dirigido interno donde una arista $T_1 \to T_2$ indica que $T_1$ espera un bloqueo retenido por $T_2$. La aparición de un ciclo en el grafo prueba la existencia de un *deadlock*. |
| `g-checkpoint` | *Checkpoint* | Punto de sincronización periódico en el cual PostgreSQL escribe en los archivos de datos (*heap*/índices) todas las páginas modificadas que estaban solo en RAM, acotando cuánto WAL habría que reprocesar tras una caída. |
| `g-fsync` | `fsync` | Llamada al sistema operativo que obliga a vaciar las cachés de escritura del SO hasta el medio de almacenamiento no volátil (SSD/NVMe), garantizando que los bytes sobrevivan a un corte eléctrico. |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-08)]
> **ADR-08:** Mantén `READ COMMITTED` como base operativa y escala a `REPEATABLE READ` para reportes multi-consulta consistentes o a `SERIALIZABLE` (con política obligatoria de reintento ante `SQLSTATE 40001`) cuando existan invariantes entre varias filas vulnerables a *Write Skew*; previene *deadlocks* imponiendo un orden global determinista de bloqueo y nunca mantengas transacciones abiertas esperando interacción humana o llamadas HTTP externas.

---
---

## CAPÍTULO 9 · Invariantes del Motor (Plus BD2) y Frontera Analítica (OLTP vs. OLAP)

> **Nota de alcance:** Los temas de este capítulo constituyen el puente hacia **Bases de Datos II** y **Arquitectura Analítica**. Se abordan con foco quirúrgico sobre los dos límites naturales de BD1: (1) invariantes complejas que el DDL declarativo no alcanza a expresar y seguridad directa del acceso SQL, y (2) cuándo abandonar el esquema normalizado 3FN hacia un modelo dimensional.

### [ZONA CORNELL IZQUIERDA · PREGUNTAS Y DUDAS CON POP-UP]

* **[PREGUNTA-POPUP id="q9-1" ancla="#sec-9-1"]** Si ya tengo `CHECK (debe > 0 XOR haber > 0)` en `movimiento`, ¿por qué no puedo usar un `CHECK` o un trigger normal por fila para validar la partida doble (`SUM(debe) = SUM(haber)`)?
  * **Respuesta Pop-up:** Porque un `CHECK` solo ve una fila a la vez, y un trigger normal que dispara al insertar la línea 1 del asiento (ej. `$500` al Debe) siempre fallaría antes de que la transacción alcance a insertar la línea 2 (`$500` al Haber). Esta invariante solo es verdadera al final de la transacción y exige un `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`.
* **[PREGUNTA-POPUP id="q9-2" ancla="#sec-9-2"]** ¿Cuál es la diferencia práctica entre un `PROCEDURE` y una `FUNCTION` en PostgreSQL?
  * **Respuesta Pop-up:** Una función se invoca dentro de una consulta (`SELECT mi_funcion()`), siempre devuelve un valor o conjunto y no puede ejecutar `COMMIT` ni `ROLLBACK` propios. Un procedimiento se invoca con `CALL mi_procedimiento()`, no está obligado a retornar valor y **sí puede controlar transacciones internas** (ej. confirmar lotes de procesamiento).
* **[PREGUNTA-POPUP id="q9-3" ancla="#sec-9-2"]** ¿Por qué los cursores en SQL suelen considerarse un antipatrón?
  * **Respuesta Pop-up:** Porque procesan fila por fila (bucle iterativo) en lugar de aprovechar los algoritmos masivos basados en conjuntos del optimizador (*Hash Join*, *Merge Join*, operaciones vectorizadas), volviéndose órdenes de magnitud más lentos. Solo se justifican para recorrer volúmenes enormes en bloques acotados (*streaming*) sin agotar la RAM del cliente.
* **[PREGUNTA-POPUP id="q9-4" ancla="#sec-9-3"]** ¿Por qué las consultas parametrizadas (*Prepared Statements*) neutralizan la inyección SQL de raíz, mientras que sanitizar cadenas con expresiones regulares suele fallar?
  * **Respuesta Pop-up:** Porque una consulta parametrizada compila primero el árbol sintáctico (AST) de la sentencia SQL separadamente y luego vincula los parámetros estrictamente como **datos literales**, haciendo estructuralmente imposible que una entrada del usuario altere la sintaxis SQL.
* **[PREGUNTA-POPUP id="q9-5" ancla="#sec-9-4"]** Si el Capítulo 6 demostró que 3FN elimina anomalías, ¿por qué los sistemas de analítica y BI usan esquemas estrella desnormalizados?
  * **Respuesta Pop-up:** Porque OLTP (transacciones) y OLAP (analítica) optimizan objetivos opuestos: OLTP busca escrituras rápidas y consistencia estricta sobre pocas filas (donde 3FN brilla), mientras OLAP busca leer y agregar millones de filas históricas con la mínima cantidad posible de `JOIN`s (donde el esquema estrella brilla).

---

### [ZONA CORNELL CENTRAL · DESARROLLO TÉCNICO COMPLETO]

#### 9.1 Restricciones Diferibles y Triggers de Invariante (Validación de Partida Doble) {#sec-9-1}

Existen reglas de negocio **multi-fila** que ningún `CHECK` ni `UNIQUE` puede expresar: la más emblemática en el dominio del proyecto es el principio de **partida doble** ($\sum \text{debe} = \sum \text{haber}$ para cada asiento contabilizado).

##### Por qué falla una validación inmediata y cómo lo resuelve `DEFERRABLE INITIALLY DEFERRED`
Al registrar un asiento contable, la aplicación inserta la línea 1 (`debe = 1000, haber = 0`) y luego la línea 2 (`debe = 0, haber = 1000`). Entre la sentencia 1 y la sentencia 2, el asiento está **transitoriamente descuadrado**.
* Un trigger inmediato (`AFTER INSERT`) rechazaría la línea 1 instantáneamente.
* Un **`CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`** en PostgreSQL pospone la ejecución de la función de validación hasta el instante exacto del **`COMMIT`** de la transacción. Si al llegar al `COMMIT` la suma de débitos y créditos del asiento no coincide exactamente (en `NUMERIC(20,2)`), el motor aborta la transacción completa con `ROLLBACK`.

##### Patrón Estructural en PL/pgSQL sobre `contabilidad_db`
```sql
CREATE OR REPLACE FUNCTION fn_validar_partida_doble()
RETURNS TRIGGER LANGUAGE plpgsql AS $$
DECLARE
    v_diferencia NUMERIC(20,2);
    v_estado     TEXT;
BEGIN
    SELECT estado INTO v_estado
    FROM asiento WHERE id_asiento = COALESCE(NEW.id_asiento, OLD.id_asiento);

    IF v_estado = 'CONTABILIZADO' THEN
        SELECT COALESCE(SUM(debe), 0) - COALESCE(SUM(haber), 0)
        INTO v_diferencia
        FROM movimiento
        WHERE id_asiento = COALESCE(NEW.id_asiento, OLD.id_asiento);

        IF v_diferencia <> 0 THEN
            RAISE EXCEPTION 'Partida doble violada en asiento %, diferencia: %',
                COALESCE(NEW.id_asiento, OLD.id_asiento), v_diferencia;
        END IF;
    END IF;
    RETURN NULL;
END;
$$;

CREATE CONSTRAINT TRIGGER trg_partida_doble
AFTER INSERT OR UPDATE OR DELETE ON movimiento
DEFERRABLE INITIALLY DEFERRED
FOR EACH ROW EXECUTE FUNCTION fn_validar_partida_doble();
```
* **Caso complementario (Triggers de Auditoría):** Un trigger `AFTER INSERT OR UPDATE OR DELETE` registrando el usuario, timestamp UTC, tabla y payload `OLD`/`NEW` en JSONB hacia una tabla inmutable de auditoría asegura trazabilidad incluso ante accesos administrativos directos fuera de la API.

##### Evidencia Integrada · Justificación en la Arquitectura del Proyecto (`AST-03`, `AST-05`)
El soporte nativo de PostgreSQL para **triggers diferibles al `COMMIT`** (documentado en `03_Analisis_Seleccion_RDBMS-2.pdf` y los supuestos de partida doble en `02_Documento_de_Supuestos-2.pdf`) permite garantizar el cuadre contable a nivel de motor sin abrir ventanas de inconsistencia.

> **`ESTADO: RESUELTO` (HUECO #9 — EJECUCIÓN REAL DE TRIGGER DIFERIBLE):** Ejecutado en `scripts/labs/09_trigger_diferible.sql`: `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED` que acepta las filas dentro de la transacción y lanza la excepción exactamente en el `COMMIT` con el asiento descuadrado, revirtiéndolo por completo; el asiento cuadrado confirma sin intervención.

---

#### 9.2 Programación en el Motor: Funciones, Procedimientos y el Criterio sobre Cursores {#sec-9-2}

| Constructor PL/pgSQL | Invocación | Retorno | Control de Transacciones (`COMMIT`/`ROLLBACK`) | Uso Recomendado |
| :--- | :--- | :--- | :---: | :--- |
| **`FUNCTION`** | Dentro de SQL (`SELECT fn(...)`, `WHERE`, triggers) | Obligatorio (escalar, tabla o `VOID`) | No permitido | Cálculos reutilizables del dominio, funciones de trigger, consultas encapsuladas que retornan tablas (`RETURNS TABLE`). |
| **`PROCEDURE`** | Sentencia independiente (`CALL proc(...)`) | Opcional (`OUT`/`INOUT`) | **Permitido** | Procesos orquestados complejos (ej. cierre masivo de periodo contable, purgas por lotes con `COMMIT` intermedio). |
| **{{Cursor|g-cursor}}** | `DECLARE`, `OPEN`, `FETCH`, `CLOSE` | Fila por fila o por bloques | Depende del contexto | **Evitar por defecto** (procesamiento iterativo lento). Reservar exclusivamente para lectura en *streaming* por bloques acotados (*batches*) cuando el resultado excede la RAM disponible del cliente. |

---

#### 9.3 Seguridad Quirúrgica en la Capa de Datos {#sec-9-3}

Más allá del diseño del esquema, tres controles mínimos protegen la integridad del motor frente a compromisos externos:

1. **Principio de Mínimo Privilegio (`ROLE` y `GRANT`):** La aplicación (`vm-api`) jamás debe conectarse como superusuario (`postgres`). Debe usar un rol dedicado con permisos granulares (`SELECT`, `INSERT`, `UPDATE` solo sobre las tablas necesarias, sin permisos `DDL` ni `DELETE` en tablas contables inmutables).
2. **Defensa estructural contra {{Inyección SQL|g-sqli}}:** Concatenar entradas de usuario dentro de cadenas SQL permite inyectar sintaxis maliciosa (`' OR 1=1 --`). El uso obligatorio de **{{consultas parametrizadas|g-prepared-stmt}}** (como en `psycopg 3` con marcadores `%s` enviados por protocolo binario separado) separa la compilación del árbol sintáctico ({{AST|g-ast}}) de la vinculación de datos, neutralizando la inyección independientemente de los caracteres enviados.
3. **Aislamiento de red y cifrado en tránsito (`TLS`):**
   * **Evidencia Integrada (`AST-06` — `arquitectura.jpg`):** En la topología desplegada en Microsoft Azure, `vm-db` reside en `snet-data` sin IP pública, con reglas NSG que solo permiten el puerto de PostgreSQL desde `snet-app` (`vm-api`), tráfico cifrado mediante **TLS**, administración SSH aislada exclusivamente vía **Azure Bastion** y salida controlada de parches mediante **NAT Gateway**.

---

#### 9.4 Frontera Analítica: OLTP vs. OLAP y Esquema Estrella {#sec-9-4}

Cuando una organización necesita analizar tendencias de 5 años de contabilidad, ventas e inventarios cruzando millones de filas, ejecutar consultas analíticas pesadas directamente sobre el esquema transaccional normalizado degrada la operación diaria y exige cadenas largas de `JOIN`s. Aquí aparece la separación entre **OLTP** y **{{OLAP|g-olap}}**:

| Dimensión | OLTP (*Online Transaction Processing*) | OLAP (*Online Analytical Processing*) |
| :--- | :--- | :--- |
| **Objetivo principal** | Operación diaria, consistencia estricta, integridad de escritura. | Inteligencia de negocio, tendencias históricas, agregaciones masivas. |
| **Modelo de datos óptimo** | Relacional normalizado (**3FN / 4FN**). | Modelado Dimensional (**{{Esquema Estrella|g-star-schema}}** o Copo de Nieve). |
| **Patrón de acceso** | Muchas transacciones cortas tocando 1–10 filas (lectura y escritura). | Pocas consultas complejas escaneando millones de filas (solo lectura / carga por lotes {{ETL/ELT|g-etl}}). |
| **Almacenamiento típico** | Orientado a filas (PostgreSQL, Oracle). | Orientado a columnas (ClickHouse, DuckDB, BigQuery, Snowflake, Parquet). |
| **Unidad de verdad** | Estado actual + registro transaccional exacto. | Series históricas inmutables (*snapshots* y hechos acumulados). |

##### Proyección Dimensional del Proyecto Contable (De 12 Tablas 3FN a Esquema Estrella)
Para analítica gerencial (ej. evolución mensual de gastos por centro de costo, clase PUC y tercero durante 5 años), el esquema 3FN de `contabilidad_db` (`AST-17`) se proyecta de forma natural a un **Esquema Estrella**:

```text
                       [ dim_tiempo ]
                     (sk_tiempo, fecha,
                      mes, trimestre, anio,
                      periodo_contable)
                              │
                              ▼
[ dim_cuenta ] ──► [ fact_movimientos ] ◄── [ dim_tercero ]
(sk_cuenta,         (sk_tiempo,              (sk_tercero,
 codigo_puc,         sk_cuenta,               documento,
 nombre_cuenta,      sk_tercero,              nombre,
 clase_puc,          sk_centro_costo,         tipo_tercero)
 naturaleza,         sk_empresa,
 rubro_nivel_1..N)   debe, haber,
                     monto_neto)
                              ▲
                              │
                    [ dim_centro_costo ]
                  (sk_centro_costo, codigo,
                   nombre_area)
```

* **{{Tabla de Hechos|g-fact-table}} (`fact_movimientos`):** Granularidad atómica = 1 línea de movimiento contable contabilizado. Contiene únicamente claves sustitutas hacia las dimensiones y métricas numéricas aditivas (`debe`, `haber`, `monto_neto`).
* **{{Tablas de Dimensión|g-dim-table}}:** Desnormalizan deliberadamente las jerarquías recursivas (`plan_cuenta` + `tipo_cuenta` + `rubro_estado` se aplanan en `dim_cuenta` con columnas `rubro_nivel_1`, `rubro_nivel_2`, `clase_puc`), permitiendo que una consulta gerencial agregue 50 millones de filas con un único `JOIN` simple sin CTEs recursivos en tiempo de reporte.

---

### [DICCIONARIO DE POP-UPS · CAPÍTULO 9]

| ID Pop-up | Término | Explicación exacta para mostrar en Pop-up |
| :--- | :--- | :--- |
| `g-cursor` | Cursor SQL | Mecanismo procedural que apunta a una fila a la vez dentro del resultado de una consulta para iterar sobre ella. Evita cargar millones de filas en RAM simultáneamente, pero sacrifica las optimizaciones basadas en conjuntos del motor. |
| `g-sqli` | Inyección SQL (*SQL Injection*) | Vulnerabilidad crítica donde una entrada de usuario concatenada sin parametrizar altera la estructura sintáctica de la consulta SQL, permitiendo leer, modificar o destruir datos no autorizados. |
| `g-prepared-stmt` | Consulta parametrizada (*Prepared Statement*) | Sentencia SQL donde la estructura de la consulta y los valores de los parámetros viajan separados al motor; los parámetros nunca se interpretan como código ejecutable SQL. |
| `g-ast` | AST (*Abstract Syntax Tree*) | Árbol de sintaxis abstracta generado por el parser del motor al analizar una consulta SQL antes de optimizarla y ejecutarla. |
| `g-olap` | OLAP | *Online Analytical Processing*. Sistemas diseñados para responder consultas analíticas complejas, agregaciones históricas y análisis multidimensional sobre grandes volúmenes de datos. |
| `g-star-schema` | Esquema Estrella (*Star Schema*) | Modelo dimensional compuesto por una tabla central de hechos rodeada de tablas de dimensión desnormalizadas conectadas en un solo salto (`1:N`), optimizado para velocidad y simplicidad de consultas analíticas. |
| `g-etl` | ETL / ELT | *Extract, Transform, Load* (o *Extract, Load, Transform*). Tuberías periódicas que extraen datos de bases operativas OLTP, los limpian/reestructuran y los cargan en un almacén analítico OLAP. |
| `g-fact-table` | Tabla de Hechos (*Fact Table*) | Tabla central del modelo dimensional que almacena los eventos cuantificables del negocio (métricas numéricas aditivas) junto con las claves foráneas hacia sus dimensiones de contexto. |
| `g-dim-table` | Tabla de Dimensión | Tabla que almacena los atributos descriptivos y jerarquías por los cuales se filtran y agrupan los hechos (quién, qué, cuándo, dónde, por qué). |

---

### [ZONA CORNELL INFERIOR · REGLA DE DECISIÓN (ADR-09)]
> **ADR-09:** Mantén la lógica de negocio principal fuera de triggers salvo para invariantes críticas multi-fila imposibles en DDL declarativo (usando `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`), blinda todo acceso con mínimo privilegio, consultas parametrizadas y TLS en subredes aisladas, y separa las cargas analíticas masivas hacia un esquema estrella OLAP en lugar de degradar el esquema operativo 3FN.

---

## ANEXO MAESTRO DE CONTROL PARA EL AUTOR · ESTADO DE CIERRE (BLOQUES I, II Y III)

Cobertura empírica alcanzada el **2026-11-29**: de los nueve huecos declarados queda abierto uno solo, y es opcional. Ningún resultado fue inventado: cada salida publicada proviene de una ejecución real sobre PostgreSQL 18.6 en `contabilidad_db`.

### 1. Archivos declarados en el inventario · RESUELTO
* `AST-06` → `evidencias/arquitectura.png` (el inventario lo declaraba como `.jpg`).
* `AST-14` → `evidencias/proyecto-contable-mer.jpeg` (renombrado desde la captura original).
* `AST-07`, `AST-12`, `AST-13` → exportados a `ejercicio_1.drawio.png`, `taller.drawio.png` y `furvo.drawio.png`.
* `AST-17` → se añadió la imagen `esquema-relacion-FN3.jpeg` junto al PDF.
* `AST-27`–`AST-29` → publicados los PDFs de implementación de VM, RDBMS y conexión web, antes sin referenciar.
* Video de cierre → `assets/cierre.mp4` (la especificación lo declaraba como `video-final.mp4`).

### 2. Laboratorios y diagramas · 8 de 9 RESUELTOS
Los scripts reproducibles viven en `scripts/labs/`; `00_seed.sql` reconstruye desde cero los datos de trabajo (catálogos, PUC de 4 niveles, 8 asientos didácticos de enero 2026 y 60.000 asientos con 1.000.016 movimientos cuadrados de 2025).

| Hueco | Cap. | Script | Estado |
|---|---|---|---|
| #1 · Fan Trap / Chasm Trap | 1 | diagramas `AST-22`–`AST-25` | **RESUELTO** |
| #2 · Reducción ISA E1 vs. E4 | 2 | `02_isa_estrategias.sql` | **RESUELTO** |
| #3 · Relación N-aria ($n \ge 3$) | 2 | — | **PENDIENTE (opcional)**: falta un modelo propio ternario indivisible |
| #4 · Outer Join + TRC | 4 | `04_outer_join_trc.sql` | **RESUELTO** |
| #5 · `WITH RECURSIVE` | 5 | `05_cte_recursivo.sql` | **RESUELTO** |
| #6 · Window Functions | 5 | `06_window_functions.sql` | **RESUELTO** |
| #7 · Benchmark sobre 1M de filas | 7 | `00_seed.sql` + `07_benchmark_indices.sql` | **RESUELTO** |
| #8 · Dos sesiones `psql` | 8 | `08_run.sh` + `08*_sesion*.sql` | **RESUELTO** |
| #9 · Trigger diferible | 9 | `09_trigger_diferible.sql` | **RESUELTO** |
| Opcional Cap. 0 · archivo vs. DBMS | 0 | `01_archivo_vs_dbms.sh` | **RESUELTO** |
| Opcional Cap. 3 · lógica trivaluada | 3 | `03_nulos_check_match.sql` | **RESUELTO** |

### 3. Cómo reproducir todo

```bash
cd scripts/labs
export PGPASSWORD=...                     # credenciales locales
psql -h localhost -U postgres -d contabilidad_db -f 00_seed.sql
psql -h localhost -U postgres -d contabilidad_db -f 02_isa_estrategias.sql
psql -h localhost -U postgres -d contabilidad_db -f 03_nulos_check_match.sql
psql -h localhost -U postgres -d contabilidad_db -f 04_outer_join_trc.sql
psql -h localhost -U postgres -d contabilidad_db -f 05_cte_recursivo.sql
psql -h localhost -U postgres -d contabilidad_db -f 06_window_functions.sql
psql -h localhost -U postgres -d contabilidad_db -f 07_benchmark_indices.sql
psql -h localhost -U postgres -d contabilidad_db -f 09_trigger_diferible.sql   # instala el trigger
bash 08_run.sh                                                                 # dos sesiones simultaneas
bash 01_archivo_vs_dbms.sh
```

> Los tiempos del Hueco #7 y del laboratorio opcional del Cap. 0 dependen de la máquina; los publicados corresponden a PostgreSQL 18.6 sobre Windows 11 con la tabla ya en caché.
