import type { Chapter } from '../types';

export const cap1: Chapter = {
  n: 1,
  slug: 'cap-1',
  blockId: 1,
  title: 'Modelado Conceptual Libre de Ambigüedades (MER / EER)',
  short: 'MER / EER',

  questions: [
    {
      id: 'q1-1',
      anchor: '#sec-1-1',
      question:
        '¿Cómo puede un diagrama ER que parece bien dibujado producir resultados duplicados o perder datos al consultarlo?',
      answer:
        'Por dos fallos estructurales llamados *Fan Trap* (dos relaciones `1:N` salen de una misma entidad central impidiendo saber qué instancia de un lado corresponde a cuál del otro) y *Chasm Trap* (una cadena de relaciones tiene un eslabón opcional `0..1` que rompe el camino y deja filas invisibles).',
    },
    {
      id: 'q1-2',
      anchor: '#sec-1-2',
      question:
        '¿Qué diferencia práctica hay entre una entidad débil por existencia (`EX`) y una débil por identificación (`ID`)?',
      answer:
        'En la débil por existencia (`EX`), el registro no puede vivir sin su entidad padre, pero tiene un identificador único propio global. En la débil por identificación (`ID`), ni siquiera puede identificarse por sí sola: su clave requiere concatenar la clave del padre con un discriminador local.',
    },
    {
      id: 'q1-3',
      anchor: '#sec-1-2',
      question: '¿Por qué existe la "agregación" en el MER si ya existen las relaciones ternarias?',
      answer:
        'En el MER clásico no puedes trazar una línea desde un rombo (relación) hacia otro rombo. La agregación encapsula una relación completa como si fuera una entidad superior para vincularla con otro proceso sin forzar una relación ternaria simétrica que distorsionaría las cardinalidades.',
    },
    {
      id: 'q1-4',
      anchor: '#sec-1-3',
      question: '¿Cuándo vale la pena crear una jerarquía de especialización (`ISA`) y cuándo es mejor evitarla?',
      answer:
        'Solo se justifica cuando los subtipos tienen atributos propios significativos o participan en relaciones exclusivas. Si los subtipos solo cambian de etiqueta pero comparten exactamente los mismos atributos y relaciones, usar herencia complica el modelo sin necesidad; basta una tabla catálogo.',
    },
    {
      id: 'q1-5',
      anchor: '#sec-1-4',
      question: "¿Por qué se confunden tanto las cardinalidades `(min, max)` en Peter Chen frente a Crow's Foot?",
      answer:
        "Porque existen dos convenciones opuestas de lectura en Chen (*look-across* vs. *look-here*, donde el `(1,N)` se escribe en lados invertidos según el libro). Crow's Foot elimina esa ambigüedad dibujando los símbolos de cardinalidad y opcionalidad siempre pegados al extremo de la entidad correspondiente.",
    },
    {
      id: 'q1-6',
      anchor: '#sec-1-5',
      question:
        '¿Qué problema genera guardar un dato de un dueño dentro de la entidad mascota o un conteo dentro de un partido?',
      answer:
        'Poner atributos de una entidad en otra crea duplicación (si el dueño tiene 3 mascotas y cambia de teléfono, hay que editar 3 registros). Guardar un conteo en lugar de un evento impide responder preguntas más finas (como qué jugador exacto recibió una tarjeta).',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-1-1', text: '1.1 Trampas de Conexión Estructurales (*Connection Traps*)' },
    {
      t: 'p',
      text: 'Un modelo conceptual puede cumplir todas las reglas sintácticas del diagrama y, aun así, ser incapaz de responder preguntas reales del negocio. Estas fallas ocurren cuando la topología de las relaciones no captura la dependencia exacta entre entidades.',
    },

    { t: 'h', lvl: 3, text: 'A. Trampa de Abanico (*Fan Trap*)' },
    {
      t: 'p',
      text: 'Se produce cuando una entidad central actúa como el extremo `1` de **dos o más relaciones `1:N` que divergen en abanico**, omitiendo el vínculo directo que existe en la realidad entre las entidades de los extremos.',
    },
    {
      t: 'evidence',
      title: 'Fan Trap · Modelo Original (Diagrama Propio)',
      assets: ['AST-22'],
      intro:
        '`DIVISION` queda como el extremo `1` de dos relaciones `1:N` que divergen en abanico hacia `DEPARTAMENTO` y `EMPLEADO`, sin vínculo directo entre esos dos extremos.',
    },
    {
      t: 'p',
      text: '**Por qué falla con datos concretos:** Supón que la `División Tecnología` tiene 2 departamentos (`Infraestructura`, `Datos`) y 2 empleados (`Ana`, `Luis`). El modelo sabe que ambos departamentos y ambos empleados pertenecen a `División Tecnología`, pero **no guarda a qué departamento pertenece Ana**. Al intentar unir las tres entidades a través de `DIVISION`, el resultado cruza todos contra todos:',
    },
    {
      t: 'table',
      head: ['División', 'Departamento', 'Empleado', '¿Realidad?'],
      align: ['left', 'left', 'left', 'left'],
      rows: [
        ['Tecnología', 'Infraestructura', 'Ana', 'Ambiguo'],
        ['Tecnología', 'Infraestructura', 'Luis', 'Ambiguo'],
        ['Tecnología', 'Datos', 'Ana', 'Ambiguo'],
        ['Tecnología', 'Datos', 'Luis', 'Ambiguo'],
      ],
    },
    { t: 'p', text: '**Resolución estructural:** Reconstruir la cadena de pertenencia real eliminando el abanico:' },
    {
      t: 'evidence',
      title: 'Fan Trap · Modelo Corregido (Diagrama Propio)',
      assets: ['AST-23'],
      intro:
        'La cadena de pertenencia real se reconstruye en serie: `DIVISION 1—N DEPARTAMENTO 1—N EMPLEADO`. Cada empleado queda anclado a un departamento concreto y el cruce ambiguo desaparece.',
    },

    { t: 'h', lvl: 3, text: 'B. Trampa de Abismo (*Chasm Trap*)' },
    {
      t: 'p',
      text: 'Se produce cuando existe una ruta aparente entre dos entidades pasando por una entidad intermedia, pero **al menos una de las relaciones en el camino tiene {{participación parcial|g-participacion-parcial}} (opcionalidad `0`)**.',
    },
    {
      t: 'evidence',
      title: 'Chasm Trap · Modelo Original (Diagrama Propio)',
      assets: ['AST-24'],
      intro:
        'La ruta `SUCURSAL → EMPLEADO → PROPIEDAD` existe en el papel, pero la participación opcional en el eslabón intermedio abre el abismo.',
    },
    {
      t: 'p',
      text: '**Por qué falla con datos concretos:** Si `Sucursal Norte` administra 3 propiedades (`P1`, `P2`, `P3`) y `P3` todavía no tiene empleado asignado, cualquier consulta que recorra `SUCURSAL → EMPLEADO → PROPIEDAD` **pierde silenciosamente `P3`** en el eslabón vacío.',
    },
    {
      t: 'p',
      text: '**Resolución estructural:** Agregar la relación directa faltante entre `SUCURSAL` y `PROPIEDAD` con participación obligatoria (`1..1` desde `PROPIEDAD`), manteniendo la relación opcional con `EMPLEADO` solo para la asignación operativa:',
    },
    {
      t: 'evidence',
      title: 'Chasm Trap · Modelo Corregido (Diagrama Propio)',
      assets: ['AST-25'],
      intro:
        'Se añade la relación directa `SUCURSAL —administra directamente— PROPIEDAD` con participación obligatoria desde `PROPIEDAD`, y la asignación a `EMPLEADO` permanece opcional. Ninguna propiedad vuelve a perderse en la consulta.',
    },

    { t: 'h', lvl: 2, id: 'sec-1-2', text: '1.2 Constructores Fundamentales y Avanzados del MER' },

    { t: 'h', lvl: 3, text: 'A. Clasificación Semántica de Atributos' },
    {
      t: 'ul',
      items: [
        {
          text: '**Simples vs. Compuestos:** Un atributo simple es indivisible (`placa`, `nit`). Un atributo compuesto agrupa subpartes con significado propio (`nombre_completo` → `nombres`, `apellidos`).',
        },
        {
          text: '**Monovaluados vs. Multivaluados:** Un atributo monovaluado toma un único valor por instancia (`fecha_nacimiento`). Uno multivaluado admite múltiples valores simultáneos (`teléfonos`, `correos`, `especialidades`, `proveedores`).',
        },
        {
          text: '**Almacenados vs. Derivados:** Un atributo derivado resulta de calcular otros atributos o la fecha actual (`edad`, `antiguedad`, `costo_total`, `mora`). Identificarlo en el MER evita persistir copias que quedan obsoletas.',
        },
      ],
    },

    { t: 'h', lvl: 3, text: 'B. Entidades Débiles: Existencia (`EX`) vs. Identificación (`ID`)' },
    {
      t: 'ol',
      items: [
        {
          text: '**Débil por Existencia (`EX`):** Su ciclo de vida depende del padre, pero posee una clave propia que la identifica globalmente.',
        },
        {
          text: '**Débil por Identificación (`ID`):** Además de depender en existencia, su identidad única requiere combinar la clave de la entidad propietaria con un **{{discriminador parcial|g-discriminador-parcial}}**.',
        },
      ],
    },

    { t: 'h', lvl: 3, text: 'C. Relaciones Recursivas (Unarias) y Roles' },
    {
      t: 'p',
      text: 'Una entidad se asocia consigo misma. Exigen etiquetar explícitamente los **roles** en ambos extremos para desambiguar la dirección de la relación (`1:1`, `1:N` o `M:N`).',
    },

    { t: 'h', lvl: 3, text: 'D. Agregación' },
    {
      t: 'p',
      text: 'Encapsula una relación (junto con sus entidades participantes) como una entidad de orden superior para poder relacionarla con otro proceso sin forzar una relación ternaria simétrica artificial.',
    },

    {
      t: 'evidence',
      title: 'Entidad Débil por Existencia (`EX`) y Recursiva `1:1` — Consultoría por Contratos',
      assets: ['AST-08'],
      body: [
        {
          t: 'p',
          text: '`CLIENTE` (*nit*, *nombre_empresa*, *dirección*, multivaluado *teléfonos*) suscribe `CONTRATO` asociado a `SERVICIO` (*id_servicio*, *nombre_servicio*, *costo_interno*). `EQUIPO_PROYECTO` es débil por existencia (`EX`) respecto a `SERVICIO`. `GERENTE_PROYECTO` participa en equipos (`M:N`), tiene derivado `sueldo_recomendado_rango` y relación recursiva `1:1` `requiere` con roles *supervisa* y *es_superior_de*.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Entidad Débil por Identificación (`ID`), Agregación y Reemplazo `1:1` — Préstamo Institucional',
      assets: ['AST-11'],
      body: [
        {
          t: 'p',
          text: '`EQUIPO` (*referencia*, *nombre*, *año_lanzamiento*, multivaluado *proveedores*) se identifica mediante `poseer (ID)` con `ALMACEN` (*consecutivo*, *estado*), mantiene la recursiva `1:1` `remplazar` (*es_remplazada* / *se_remplaza*) y se conecta por agregación en `prestar` con `USUARIO` (*codigo_institucional*, *dependencia*, compuesto *nombre_completo*), registrando `fecha_salida`, `fecha_devolucion` y el derivado `mora`.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Integración Múltiple (Agregación `deposita`, Débiles y Recursividad) — Logística Marítima',
      assets: ['AST-12'],
      body: [
        {
          t: 'p',
          text: '**Detalle documentado del modelo:** Tráfico marítimo (`SERVICIO`, `BUQUE` con derivado `antiguedad`, `CERTIFICADO`, entidad débil `RECALADA`), agregación operativa `deposita` (`IMPORTADOR`, entidad débil `CORREO`, turnos `IMP_REC`, `BODEGA`) y `OPERARIO` con recursiva `supervisar` y jerarquía ISA.',
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-1-3',
      text: '1.3 Modelado Entidad-Relación Extendido (EER): Especialización y Generalización (ISA)',
    },
    {
      t: 'p',
      text: 'Una jerarquía `ISA` factoriza lo común en un **supertipo** y delega atributos propios o relaciones exclusivas a los **subtipos**. Toda jerarquía `ISA` debe declarar dos restricciones independientes:',
    },
    {
      t: 'table',
      head: ['Restricción', 'Opciones', 'Definición Formal', 'Cuándo aplica'],
      rows: [
        [
          '**Disjunción**',
          '**Disjunta (`d`)**',
          'Una instancia del supertipo pertenece **como máximo a un** subtipo.',
          'Categorías excluyentes (`ACEITE` vs. `BATERIA`).',
        ],
        [
          '',
          '**Solapada (`o`)**',
          'Una instancia puede pertenecer **simultáneamente a dos o más** subtipos.',
          'Roles acumulables (`GRUERO` y `ESTIBADOR`).',
        ],
        [
          '**Completitud**',
          '**Total (doble línea)**',
          'Toda instancia del supertipo **debe** pertenecer al menos a un subtipo.',
          'Supertipo abstracto sin instancias genéricas.',
        ],
        [
          '',
          '**Parcial (línea simple)**',
          'Pueden existir instancias que **no pertenecen** a ningún subtipo.',
          'Existen instancias base sin especialización.',
        ],
      ],
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Criterio de pertenencia:** Puede ser **definido por atributo/predicado** (un discriminador determina el subtipo) o **definido por el usuario** (asignación manual).',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Cuándo SÍ usar ISA · Atributos físicos incompatibles — Taller Automotriz y Terminal Portuaria',
      assets: ['AST-07'],
      body: [
        {
          t: 'p',
          text: '**Taller Automotriz (`AST-07`) — detalle documentado:** `COMPONENTE` se especializa en `ACEITE` (*densidad*), `FILTRO` (*tipo*), `BATERIA` (*amperaje, voltaje*) y `NEUMATICO` (*ancho, perfil, diámetro*); incluye además `CLIENTE`, `AUTOMOVIL`, `DIAGNOSTICO` (derivado `costo_total`), `ORDEN_TRABAJO`, `FACTURA`, `ADMINISTRACION`, atributo compuesto `nombre_completo` y recursiva `M:N` `Asistir` sobre `TECNICO` (*Mecánico* / *Especialista*).',
        },
        {
          t: 'p',
          text: '**Terminal Portuaria (`AST-12`):** `OPERARIO` se especializa en `GRUERO` (*horas_operacion*, *tipo_certificacion*) y `ESTIBADOR` (*examen_medico_vigente*), junto a `CONTRATISTA`, `SEDE` y `SUMINISTRO`.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Cuándo NO usar ISA · Descarte formal de herencia — Proyecto Contable',
      assets: ['AST-15'],
      body: [
        {
          t: 'p',
          text: '**Criterio:** Se evaluó especializar `PLAN_CUENTA` en las 6 clases PUC y `ASIENTO` en sus 4 tipos. Al comprobar que ningún candidato aportaba atributos ni relaciones exclusivas, se descartó la herencia a favor de catálogos (`tipo_cuenta`, `tipo_asiento`).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-1-4', text: "1.4 Notaciones Conceptuales: Peter Chen vs. Crow's Foot (Barker / IE)" },
    {
      t: 'table',
      head: ['Criterio de Comparación', 'Notación Peter Chen', "Notación Crow's Foot / Barker (IE)"],
      rows: [
        [
          '**Foco principal**',
          'Captura semántica pura, independiente del esquema físico.',
          'Puente directo al esquema lógico de tablas y opcionalidades.',
        ],
        [
          '**Atributos especiales**',
          'Simbología explícita para compuestos, multivaluados y derivados.',
          'No los distingue gráficamente; exige resolverlos tempranamente.',
        ],
        ['**Relaciones `M:N` con atributos**', 'Rombos con atributos colgantes.', 'Exige entidades asociativas tempranas.'],
        [
          '**Convención de cardinalidad**',
          'Propensa a ambigüedad entre escuelas ({{look-across vs. look-here|g-look-across}}).',
          'Símbolos inequívocos pegados a la entidad que describen.',
        ],
        [
          '**Escalabilidad visual**',
          'Se satura por encima de ~15–20 entidades por el volumen de elipses.',
          'Compacta; estándar en herramientas {{CASE|g-case}} para esquemas grandes.',
        ],
      ],
    },

    {
      t: 'comparator',
      title: 'Mismo Dominio en Dos Notaciones (Proyecto Contable)',
      note: 'Panel izquierdo: **Peter Chen Fiel (`AST-14`)** · Panel derecho: **Crow’s Foot (`AST-16`)** sobre las mismas **12 entidades y 17 relaciones**.',
      panes: [
        {
          label: 'Vista 1 · Notación Peter Chen Fiel (AST-14)',
          assetId: 'AST-14',
          body: [
            {
              t: 'p',
              text: '**Detalle del diagrama:** Representa las 12 entidades en rectángulos, todos sus atributos en elipses con claves primarias subrayadas, las 17 relaciones en rombos (`Contener`, `Agrupar`, `Clasificar`, `Cerrar`, `Tener`, `Administrar`, `Usar`, `Registrar`, `Definir`, `Involucrar`, `Se Aplica en`, `Se Asigna a`, `Es un Tipo de`), las dos relaciones recursivas etiquetadas con roles explícitos `Padre` y `Hijo` (`Contener` en `RUBRO_ESTADO` y `Agrupar` en `PLAN_CUENTA`), y la doble relación `1:1` de `CIERRE_PERIODO` (`Utilidad_Neta`, `Fecha_Cierre`) hacia `PERIODO_CONTABLE` y `ASIENTO`.',
            },
          ],
        },
        {
          label: "Vista 2 · Notación Barker / Crow's Foot (AST-16)",
          assetId: 'AST-16',
          body: [
            {
              t: 'p',
              text: 'Generada en *Oracle SQL Developer Data Modeler* fijando cardinalidades y opcionalidades estrictas sobre las mismas 12 entidades y 17 relaciones.',
            },
          ],
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-1-5', text: '1.5 Auditoría Conceptual: Ubicación de Atributos y Granularidad' },
    {
      t: 'p',
      text: 'Dos decisiones silenciosas condicionan el ciclo de vida del esquema: **dónde vive cada atributo** y **a qué nivel de {{granularidad|g-granularidad}} se registran los eventos**.',
    },

    {
      t: 'evidence',
      title: 'Ubicación de atributos y derivados implícitos — Clínica Veterinaria',
      assets: ['AST-09'],
      body: [
        {
          t: 'p',
          text: '**Auditoría:** `DUEÑO` (derivado `edad`), `MASCOTA` (multivaluado `telefono`, dirección), `VETERINARIO` (*tarjeta_profesional*, multivaluado *especialidad*) y `atender` (`fecha`, `motivo`, `fecha_ultima_consulta`). Colocar `telefono` y `dirección` en `MASCOTA` en vez de en `DUEÑO` duplica contacto por cada mascota [→ Cap. 6: Dependencias Transitivas], y `fecha_ultima_consulta` es derivable como el máximo de `fecha`.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Decisiones de granularidad — Campeonato Universitario de Fútbol',
      assets: ['AST-13'],
      body: [
        {
          t: 'p',
          text: '**Auditoría documentada:** `EQUIPO`, `JUGADOR` (*semestre*, *carrera*), `PARTIDO` (*tarjeta_roja*, *tarjeta_amarilla*) y `CLASIFICATORIA` (*puntos*) con `DISPUTAR`, `COMPETIR` y `TITULAR`. Guardar `tarjeta_roja`/`tarjeta_amarilla` en `PARTIDO` fija una granularidad agregada por encuentro; si el reglamento exige suspensiones por jugador, debe promoverse a un evento atómico vinculado a `(PARTIDO, JUGADOR)`.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Continuidad hacia SQL — Vehículos y Reparaciones',
      assets: ['AST-10'],
      body: [
        {
          t: 'p',
          text: '**Detalle:** `CLIENTE` (*cédula*, *nombre*, *dirección*, multivaluado *correo*) `poseer` `0..*` `VEHICULO` (*placa*, *marca*, *linea*, *modelo*, derivado *antiguedad*); `reparar` con `MECANICO` (*id*, *nombre*, multivaluado *especialidad*) registrando `descripcion_falla` y `fecha_ultimo_ingreso`. Su reducción a SQL se desarrolla en el [→ Cap. 2: Reducción a Tablas].',
        },
      ],
    },
  ],

  glossary: [
    {
      id: 'g-participacion-parcial',
      term: 'Participación parcial (opcional)',
      definition:
        'Indica que una instancia de una entidad puede existir sin estar vinculada a ninguna instancia de la otra entidad (cardinalidad mínima `0`). Su opuesto es la participación total u obligatoria (mínimo `1`).',
    },
    {
      id: 'g-discriminador-parcial',
      term: 'Discriminador parcial (clave parcial)',
      definition:
        'Conjunto de atributos de una entidad débil que permite distinguir entre sí a las instancias que pertenecen a un mismo padre, pero que puede repetirse bajo padres distintos (ej. `fecha_arribo` + `hora_arribo` en `RECALADA`).',
    },
    {
      id: 'g-look-across',
      term: '*Look-across* vs. *Look-here*',
      definition:
        'Dos convenciones opuestas para leer `(min, max)` en Peter Chen. En *look-across* (Chen/UML), cuántas B corresponden a cada A se escribe junto a B; en *look-here* (Elmasri/Merise), se escribe junto a A.',
    },
    {
      id: 'g-case',
      term: 'Herramienta CASE',
      definition:
        '*Computer-Aided Software Engineering*. Software de modelado (como Oracle SQL Developer Data Modeler) que mantiene sincronizados el modelo conceptual, el lógico y la generación de DDL SQL.',
    },
    {
      id: 'g-granularidad',
      term: 'Granularidad',
      definition:
        'Nivel de detalle atómico que representa una fila (ej. un partido completo vs. una falta individual de un jugador en un minuto). Siempre se puede agregar de fino a grueso, nunca reconstruir detalle fino desde un agregado.',
    },
  ],

  adr: {
    id: 'ADR-01',
    text: "Captura la semántica inicial en **Peter Chen** para hacer explícitos atributos compuestos, multivaluados y derivados, y valida siempre las opcionalidades mínimas en **Crow's Foot** para erradicar *Fan Traps* y *Chasm Traps* antes de pasar a tablas. Introduce jerarquías `ISA` únicamente cuando los subtipos tengan atributos propios o relaciones exclusivas; de lo contrario, reemplázalas por tablas catálogo.",
  },
};
