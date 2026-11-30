import type { Chapter } from '../types';

export const cap9: Chapter = {
  n: 9,
  slug: 'cap-9',
  blockId: 3,
  title: 'Invariantes del Motor (Plus BD2) y Frontera Analítica (OLTP vs. OLAP)',
  short: 'Invariantes y OLAP',

  scopeNote:
    '**Nota de alcance:** Los temas de este capítulo constituyen el puente hacia **Bases de Datos II** y **Arquitectura Analítica**. Se abordan con foco quirúrgico sobre los dos límites naturales de BD1: (1) invariantes complejas que el DDL declarativo no alcanza a expresar y seguridad directa del acceso SQL, y (2) cuándo abandonar el esquema normalizado 3FN hacia un modelo dimensional.',

  questions: [
    {
      id: 'q9-1',
      anchor: '#sec-9-1',
      question:
        'Si ya tengo `CHECK (debe > 0 XOR haber > 0)` en `movimiento`, ¿por qué no puedo usar un `CHECK` o un trigger normal por fila para validar la partida doble (`SUM(debe) = SUM(haber)`)?',
      answer:
        'Porque un `CHECK` solo ve una fila a la vez, y un trigger normal que dispara al insertar la línea 1 del asiento (ej. `$500` al Debe) siempre fallaría antes de que la transacción alcance a insertar la línea 2 (`$500` al Haber). Esta invariante solo es verdadera al final de la transacción y exige un `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`.',
    },
    {
      id: 'q9-2',
      anchor: '#sec-9-2',
      question: '¿Cuál es la diferencia práctica entre un `PROCEDURE` y una `FUNCTION` en PostgreSQL?',
      answer:
        'Una función se invoca dentro de una consulta (`SELECT mi_funcion()`), siempre devuelve un valor o conjunto y no puede ejecutar `COMMIT` ni `ROLLBACK` propios. Un procedimiento se invoca con `CALL mi_procedimiento()`, no está obligado a retornar valor y **sí puede controlar transacciones internas** (ej. confirmar lotes de procesamiento).',
    },
    {
      id: 'q9-3',
      anchor: '#sec-9-2',
      question: '¿Por qué los cursores en SQL suelen considerarse un antipatrón?',
      answer:
        'Porque procesan fila por fila (bucle iterativo) en lugar de aprovechar los algoritmos masivos basados en conjuntos del optimizador (*Hash Join*, *Merge Join*, operaciones vectorizadas), volviéndose órdenes de magnitud más lentos. Solo se justifican para recorrer volúmenes enormes en bloques acotados (*streaming*) sin agotar la RAM del cliente.',
    },
    {
      id: 'q9-4',
      anchor: '#sec-9-3',
      question:
        '¿Por qué las consultas parametrizadas (*Prepared Statements*) neutralizan la inyección SQL de raíz, mientras que sanitizar cadenas con expresiones regulares suele fallar?',
      answer:
        'Porque una consulta parametrizada compila primero el árbol sintáctico (AST) de la sentencia SQL separadamente y luego vincula los parámetros estrictamente como **datos literales**, haciendo estructuralmente imposible que una entrada del usuario altere la sintaxis SQL.',
    },
    {
      id: 'q9-5',
      anchor: '#sec-9-4',
      question:
        'Si el Capítulo 6 demostró que 3FN elimina anomalías, ¿por qué los sistemas de analítica y BI usan esquemas estrella desnormalizados?',
      answer:
        'Porque OLTP (transacciones) y OLAP (analítica) optimizan objetivos opuestos: OLTP busca escrituras rápidas y consistencia estricta sobre pocas filas (donde 3FN brilla), mientras OLAP busca leer y agregar millones de filas históricas con la mínima cantidad posible de `JOIN`s (donde el esquema estrella brilla).',
    },
  ],

  content: [
    {
      t: 'h',
      lvl: 2,
      id: 'sec-9-1',
      text: '9.1 Restricciones Diferibles y Triggers de Invariante (Validación de Partida Doble)',
    },
    {
      t: 'p',
      text: 'Existen reglas de negocio **multi-fila** que ningún `CHECK` ni `UNIQUE` puede expresar: la más emblemática en el dominio del proyecto es el principio de **partida doble** ($\\sum \\text{debe} = \\sum \\text{haber}$ para cada asiento contabilizado).',
    },
    {
      t: 'h',
      lvl: 3,
      text: 'Por qué falla una validación inmediata y cómo lo resuelve `DEFERRABLE INITIALLY DEFERRED`',
    },
    {
      t: 'p',
      text: 'Al registrar un asiento contable, la aplicación inserta la línea 1 (`debe = 1000, haber = 0`) y luego la línea 2 (`debe = 0, haber = 1000`). Entre la sentencia 1 y la sentencia 2, el asiento está **transitoriamente descuadrado**.',
    },
    {
      t: 'ul',
      items: [
        { text: 'Un trigger inmediato (`AFTER INSERT`) rechazaría la línea 1 instantáneamente.' },
        {
          text: 'Un **`CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`** en PostgreSQL pospone la ejecución de la función de validación hasta el instante exacto del **`COMMIT`** de la transacción. Si al llegar al `COMMIT` la suma de débitos y créditos del asiento no coincide exactamente (en `NUMERIC(20,2)`), el motor aborta la transacción completa con `ROLLBACK`.',
        },
      ],
    },
    {
      t: 'code',
      lang: 'plpgsql',
      caption: 'Patrón estructural en PL/pgSQL sobre `contabilidad_db`',
      code: `CREATE OR REPLACE FUNCTION fn_validar_partida_doble()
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
FOR EACH ROW EXECUTE FUNCTION fn_validar_partida_doble();`,
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Caso complementario (Triggers de Auditoría):** Un trigger `AFTER INSERT OR UPDATE OR DELETE` registrando el usuario, timestamp UTC, tabla y payload `OLD`/`NEW` en JSONB hacia una tabla inmutable de auditoría asegura trazabilidad incluso ante accesos administrativos directos fuera de la API.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Justificación en la Arquitectura del Proyecto',
      assets: ['AST-05', 'AST-03'],
      body: [
        {
          t: 'p',
          text: 'El soporte nativo de PostgreSQL para **triggers diferibles al `COMMIT`** (documentado en `03_Analisis_Seleccion_RDBMS-2.pdf` y los supuestos de partida doble en `02_Documento_de_Supuestos-2.pdf`) permite garantizar el cuadre contable a nivel de motor sin abrir ventanas de inconsistencia.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Laboratorio Ejecutado · `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`',
      assets: [],
      intro:
        'Ejecutado en **PostgreSQL 18.6** sobre `contabilidad_db` (script `scripts/labs/09_trigger_diferible.sql`). La partida doble no puede verificarse fila a fila: durante la carga de un asiento el débito existe antes que el crédito. La verificación se difiere hasta el `COMMIT`, cuando el asiento ya está completo.',
      body: [
        {
          t: 'code',
          lang: 'plpgsql',
          caption: 'Trigger instalado sobre `movimiento`',
          code: `CREATE OR REPLACE FUNCTION fn_verificar_partida_doble() RETURNS trigger
LANGUAGE plpgsql AS $$
DECLARE
    v_id_asiento bigint := coalesce(NEW.id_asiento, OLD.id_asiento);
    v_debe  numeric(20,2);
    v_haber numeric(20,2);
BEGIN
    SELECT coalesce(sum(debe), 0), coalesce(sum(haber), 0)
      INTO v_debe, v_haber
      FROM movimiento
     WHERE id_asiento = v_id_asiento;

    IF v_debe <> v_haber THEN
        RAISE EXCEPTION
            'Asiento % descuadrado al COMMIT: debe=% haber=% (diferencia %)',
            v_id_asiento, v_debe, v_haber, v_debe - v_haber
            USING ERRCODE = 'check_violation';
    END IF;
    RETURN NULL;
END;
$$;

CREATE CONSTRAINT TRIGGER trg_partida_doble
    AFTER INSERT OR UPDATE OR DELETE ON movimiento
    DEFERRABLE INITIALLY DEFERRED
    FOR EACH ROW
    EXECUTE FUNCTION fn_verificar_partida_doble();`,
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'A · Transacción descuadrada: las filas entran, el COMMIT las revierte',
          code: `-- las filas ya estan insertadas y el trigger aun no se dispara:
 movimientos_del_asiento_901
-----------------------------
                           1

COMMIT;
ERROR:  Asiento 60009 descuadrado al COMMIT: debe=500000.00 haber=0.00 (diferencia 500000.00)
CONTEXT:  PL/pgSQL function fn_verificar_partida_doble() line 13 at RAISE

-- la transaccion quedo revertida por completo:
 asientos_901_persistidos
--------------------------
                        0`,
        },
        {
          t: 'p',
          text: 'La secuencia es la prueba de que el aplazamiento funciona: **dentro** de la transacción el asiento existe con una sola partida y nadie se queja; el error aparece exactamente en el `COMMIT`, y el `ROLLBACK` implícito borra también el encabezado del asiento.',
        },
        {
          t: 'code',
          lang: 'text',
          caption: 'B · Transacción cuadrada: confirma sin intervención',
          code: ` numero |        descripcion         | total_debe | total_haber
--------+----------------------------+------------+-------------
    902 | Asiento cuadrado de prueba |  500000.00 |   500000.00
(1 row)`,
        },
        {
          t: 'quote',
          text: 'Con un trigger `FOR EACH ROW` no diferido, la transacción (A) habría fallado en el **primer** `INSERT`, haciendo imposible registrar cualquier asiento: el cuadre solo existe cuando ambas partidas están escritas. Diferir la verificación al `COMMIT` es lo que permite que la regla contable y el flujo de carga coexistan.',
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-9-2',
      text: '9.2 Programación en el Motor: Funciones, Procedimientos y el Criterio sobre Cursores',
    },
    {
      t: 'table',
      head: [
        'Constructor PL/pgSQL',
        'Invocación',
        'Retorno',
        'Control de Transacciones (`COMMIT`/`ROLLBACK`)',
        'Uso Recomendado',
      ],
      align: ['left', 'left', 'left', 'center', 'left'],
      rows: [
        [
          '**`FUNCTION`**',
          'Dentro de SQL (`SELECT fn(...)`, `WHERE`, triggers)',
          'Obligatorio (escalar, tabla o `VOID`)',
          'No permitido',
          'Cálculos reutilizables del dominio, funciones de trigger, consultas encapsuladas que retornan tablas (`RETURNS TABLE`).',
        ],
        [
          '**`PROCEDURE`**',
          'Sentencia independiente (`CALL proc(...)`)',
          'Opcional (`OUT`/`INOUT`)',
          '**Permitido**',
          'Procesos orquestados complejos (ej. cierre masivo de periodo contable, purgas por lotes con `COMMIT` intermedio).',
        ],
        [
          '**{{Cursor|g-cursor}}**',
          '`DECLARE`, `OPEN`, `FETCH`, `CLOSE`',
          'Fila por fila o por bloques',
          'Depende del contexto',
          '**Evitar por defecto** (procesamiento iterativo lento). Reservar exclusivamente para lectura en *streaming* por bloques acotados (*batches*) cuando el resultado excede la RAM disponible del cliente.',
        ],
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-9-3', text: '9.3 Seguridad Quirúrgica en la Capa de Datos' },
    {
      t: 'p',
      text: 'Más allá del diseño del esquema, tres controles mínimos protegen la integridad del motor frente a compromisos externos:',
    },
    {
      t: 'ol',
      items: [
        {
          text: '**Principio de Mínimo Privilegio (`ROLE` y `GRANT`):** La aplicación (`vm-api`) jamás debe conectarse como superusuario (`postgres`). Debe usar un rol dedicado con permisos granulares (`SELECT`, `INSERT`, `UPDATE` solo sobre las tablas necesarias, sin permisos `DDL` ni `DELETE` en tablas contables inmutables).',
        },
        {
          text: "**Defensa estructural contra {{Inyección SQL|g-sqli}}:** Concatenar entradas de usuario dentro de cadenas SQL permite inyectar sintaxis maliciosa (`' OR 1=1 --`). El uso obligatorio de **{{consultas parametrizadas|g-prepared-stmt}}** (como en `psycopg 3` con marcadores `%s` enviados por protocolo binario separado) separa la compilación del árbol sintáctico ({{AST|g-ast}}) de la vinculación de datos, neutralizando la inyección independientemente de los caracteres enviados.",
        },
        { text: '**Aislamiento de red y cifrado en tránsito (`TLS`).**' },
      ],
    },

    {
      t: 'evidence',
      title: 'Aislamiento de Red Verificado en la Topología Desplegada',
      assets: ['AST-06'],
      body: [
        {
          t: 'p',
          text: 'En la topología desplegada en Microsoft Azure, `vm-db` reside en `snet-data` sin IP pública, con reglas NSG que solo permiten el puerto de PostgreSQL desde `snet-app` (`vm-api`), tráfico cifrado mediante **TLS**, administración SSH aislada exclusivamente vía **Azure Bastion** y salida controlada de parches mediante **NAT Gateway**.',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-9-4', text: '9.4 Frontera Analítica: OLTP vs. OLAP y Esquema Estrella' },
    {
      t: 'p',
      text: 'Cuando una organización necesita analizar tendencias de 5 años de contabilidad, ventas e inventarios cruzando millones de filas, ejecutar consultas analíticas pesadas directamente sobre el esquema transaccional normalizado degrada la operación diaria y exige cadenas largas de `JOIN`s. Aquí aparece la separación entre **OLTP** y **{{OLAP|g-olap}}**:',
    },
    {
      t: 'table',
      head: ['Dimensión', 'OLTP (*Online Transaction Processing*)', 'OLAP (*Online Analytical Processing*)'],
      rows: [
        [
          '**Objetivo principal**',
          'Operación diaria, consistencia estricta, integridad de escritura.',
          'Inteligencia de negocio, tendencias históricas, agregaciones masivas.',
        ],
        [
          '**Modelo de datos óptimo**',
          'Relacional normalizado (**3FN / 4FN**).',
          'Modelado Dimensional (**{{Esquema Estrella|g-star-schema}}** o Copo de Nieve).',
        ],
        [
          '**Patrón de acceso**',
          'Muchas transacciones cortas tocando 1–10 filas (lectura y escritura).',
          'Pocas consultas complejas escaneando millones de filas (solo lectura / carga por lotes {{ETL/ELT|g-etl}}).',
        ],
        [
          '**Almacenamiento típico**',
          'Orientado a filas (PostgreSQL, Oracle).',
          'Orientado a columnas (ClickHouse, DuckDB, BigQuery, Snowflake, Parquet).',
        ],
        [
          '**Unidad de verdad**',
          'Estado actual + registro transaccional exacto.',
          'Series históricas inmutables (*snapshots* y hechos acumulados).',
        ],
      ],
    },

    { t: 'h', lvl: 3, text: 'Proyección Dimensional del Proyecto Contable (De 12 Tablas 3FN a Esquema Estrella)' },
    {
      t: 'p',
      text: 'Para analítica gerencial (ej. evolución mensual de gastos por centro de costo, clase PUC y tercero durante 5 años), el esquema 3FN de `contabilidad_db` (`AST-17`) se proyecta de forma natural a un **Esquema Estrella**:',
    },
    {
      t: 'ascii',
      caption: 'Proyección a esquema estrella: una tabla de hechos rodeada de dimensiones desnormalizadas',
      code: `                       [ dim_tiempo ]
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
                   nombre_area)`,
    },
    {
      t: 'ul',
      items: [
        {
          text: '**{{Tabla de Hechos|g-fact-table}} (`fact_movimientos`):** Granularidad atómica = 1 línea de movimiento contable contabilizado. Contiene únicamente claves sustitutas hacia las dimensiones y métricas numéricas aditivas (`debe`, `haber`, `monto_neto`).',
        },
        {
          text: '**{{Tablas de Dimensión|g-dim-table}}:** Desnormalizan deliberadamente las jerarquías recursivas (`plan_cuenta` + `tipo_cuenta` + `rubro_estado` se aplanan en `dim_cuenta` con columnas `rubro_nivel_1`, `rubro_nivel_2`, `clase_puc`), permitiendo que una consulta gerencial agregue 50 millones de filas con un único `JOIN` simple sin CTEs recursivos en tiempo de reporte.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Documentos Consolidados del Proyecto Final',
      assets: ['AST-01', 'AST-17'],
      intro:
        'El paper IEEE consolidado y el esquema relacional 3FN cierran la trazabilidad completa desde el modelo conceptual hasta el motor físico.',
    },
  ],

  glossary: [
    {
      id: 'g-cursor',
      term: 'Cursor SQL',
      definition:
        'Mecanismo procedural que apunta a una fila a la vez dentro del resultado de una consulta para iterar sobre ella. Evita cargar millones de filas en RAM simultáneamente, pero sacrifica las optimizaciones basadas en conjuntos del motor.',
    },
    {
      id: 'g-sqli',
      term: 'Inyección SQL (*SQL Injection*)',
      definition:
        'Vulnerabilidad crítica donde una entrada de usuario concatenada sin parametrizar altera la estructura sintáctica de la consulta SQL, permitiendo leer, modificar o destruir datos no autorizados.',
    },
    {
      id: 'g-prepared-stmt',
      term: 'Consulta parametrizada (*Prepared Statement*)',
      definition:
        'Sentencia SQL donde la estructura de la consulta y los valores de los parámetros viajan separados al motor; los parámetros nunca se interpretan como código ejecutable SQL.',
    },
    {
      id: 'g-ast',
      term: 'AST (*Abstract Syntax Tree*)',
      definition:
        'Árbol de sintaxis abstracta generado por el parser del motor al analizar una consulta SQL antes de optimizarla y ejecutarla.',
    },
    {
      id: 'g-olap',
      term: 'OLAP',
      definition:
        '*Online Analytical Processing*. Sistemas diseñados para responder consultas analíticas complejas, agregaciones históricas y análisis multidimensional sobre grandes volúmenes de datos.',
    },
    {
      id: 'g-star-schema',
      term: 'Esquema Estrella (*Star Schema*)',
      definition:
        'Modelo dimensional compuesto por una tabla central de hechos rodeada de tablas de dimensión desnormalizadas conectadas en un solo salto (`1:N`), optimizado para velocidad y simplicidad de consultas analíticas.',
    },
    {
      id: 'g-etl',
      term: 'ETL / ELT',
      definition:
        '*Extract, Transform, Load* (o *Extract, Load, Transform*). Tuberías periódicas que extraen datos de bases operativas OLTP, los limpian/reestructuran y los cargan en un almacén analítico OLAP.',
    },
    {
      id: 'g-fact-table',
      term: 'Tabla de Hechos (*Fact Table*)',
      definition:
        'Tabla central del modelo dimensional que almacena los eventos cuantificables del negocio (métricas numéricas aditivas) junto con las claves foráneas hacia sus dimensiones de contexto.',
    },
    {
      id: 'g-dim-table',
      term: 'Tabla de Dimensión',
      definition:
        'Tabla que almacena los atributos descriptivos y jerarquías por los cuales se filtran y agrupan los hechos (quién, qué, cuándo, dónde, por qué).',
    },
  ],

  adr: {
    id: 'ADR-09',
    text: 'Mantén la lógica de negocio principal fuera de triggers salvo para invariantes críticas multi-fila imposibles en DDL declarativo (usando `CONSTRAINT TRIGGER ... DEFERRABLE INITIALLY DEFERRED`), blinda todo acceso con mínimo privilegio, consultas parametrizadas y TLS en subredes aisladas, y separa las cargas analíticas masivas hacia un esquema estrella OLAP en lugar de degradar el esquema operativo 3FN.',
  },
};
