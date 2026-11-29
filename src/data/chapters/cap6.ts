import type { Chapter } from '../types';

export const cap6: Chapter = {
  n: 6,
  slug: 'cap-6',
  blockId: 2,
  title: 'Normalización Formal y Desnormalización Justificada',
  short: 'Normalización',

  questions: [
    {
      id: 'q6-1',
      anchor: '#sec-6-1',
      question: '¿Puedo deducir dependencias funcionales mirando solo una muestra de 10 filas?',
      answer:
        'Nunca para confirmarlas. Una muestra solo sirve para **refutar** una DF (dos filas con igual $X$ y distinto $Y$). Confirmar $X \\to Y$ exige conocer las reglas de negocio.',
    },
    {
      id: 'q6-2',
      anchor: '#sec-6-2',
      question: '¿Para qué sirven los Axiomas de Armstrong y el cierre de atributos ($X^+$)?',
      answer:
        'Son el algoritmo exacto para descubrir qué atributos determina $X$, eliminar dependencias redundantes y hallar **todas** las claves candidatas sin adivinar.',
    },
    {
      id: 'q6-3',
      anchor: '#sec-6-3',
      question: '¿Qué significa "pérdida de información" si no borré ninguna columna al dividir la tabla?',
      answer:
        'Que al reunir las tablas con `NATURAL JOIN` aparecen **tuplas espurias** (filas falsas que jamás existieron), haciendo imposible distinguir los hechos reales de los inventados.',
    },
    {
      id: 'q6-4',
      anchor: '#sec-6-4',
      question: 'Si FNBC es más estricta que 3FN, ¿por qué muchos esquemas se detienen en 3FN?',
      answer:
        'Porque 3FN siempre garantiza reunión sin pérdida **y** preservación de dependencias. Existen esquemas donde subir a FNBC obliga a perder una dependencia funcional, impidiendo validarla en una sola tabla sin triggers o `JOIN`s.',
    },
    {
      id: 'q6-5',
      anchor: '#sec-6-5',
      question: '¿Qué atrapan 4FN y 5FN que ni siquiera FNBC detecta?',
      answer:
        'Una tabla toda-clave cumple FNBC, pero si mezcla dos conjuntos multivaluados independientes sobre el mismo determinante (`Empleado × Competencia × Idioma`) explota en producto cartesiano (**4FN**). La **5FN** resuelve dependencias de reunión cíclicas entre 3 o más atributos.',
    },
    {
      id: 'q6-6',
      anchor: '#sec-6-6',
      question: 'Guardar `precio_unitario` en `DETALLE_PEDIDO` además de en `PRODUCTO`, ¿viola 3FN?',
      answer:
        'No. `PRODUCTO.precio_actual` es el precio vigente hoy; `DETALLE_PEDIDO.precio_facturado` es un hecho histórico inmutable del momento de la venta. Sin él, actualizar el catálogo corrompería facturas pasadas.',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-6-1', text: '6.1 Dependencias Funcionales (DF) y Anomalías' },
    {
      t: 'p',
      text: '$X \\to Y$ se cumple en $R$ si para todo estado válido, $t_1[X] = t_2[X] \\implies t_1[Y] = t_2[Y]$. Es trivial si $Y \\subseteq X$.',
    },

    {
      t: 'evidence',
      title: 'Las 3 Anomalías en 2FN (Taller Hospitalización)',
      assets: ['AST-20'],
      intro:
        'Esquema original en 2FN con dos cadenas transitivas (`ID_Paciente → Médico_Tratante → {Teléfono, Email, Especialidad}` y `ID_Paciente → Cama_Asignada → Ala_Hospital`).',
      body: [
        {
          t: 'ul',
          items: [
            {
              text: '**Inserción:** Imposible registrar un médico nuevo hasta que tenga un paciente hospitalizado.',
            },
            {
              text: '**Actualización:** Cambiar el teléfono de un médico con 8 pacientes exige editar 8 filas; un fallo parcial deja teléfonos contradictorios.',
            },
            {
              text: '**Eliminación:** Borrar el único paciente de la `Cama 305` borra la existencia de la cama y su `Ala Norte`.',
            },
          ],
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-6-2',
      text: '6.2 Axiomas de Armstrong, Cierre ($X^+$) y Cobertura Mínima ($F_{\\min}$)',
    },
    {
      t: 'p',
      text: '**Axiomas (sólidos y completos).** Tres reglas base de las que se derivan Unión, Descomposición y Pseudotransitividad:',
    },
    {
      t: 'table',
      head: ['Axioma', 'Formulación'],
      rows: [
        ['Reflexividad', '$Y \\subseteq X \\implies X \\to Y$'],
        ['Aumentación', '$X \\to Y \\implies XZ \\to YZ$'],
        ['Transitividad', '$X \\to Y,\\ Y \\to Z \\implies X \\to Z$'],
      ],
    },

    { t: 'p', text: '**Cierre $X^+$:** inicializa $\\text{res} := X$ y aplica esta regla hasta que `res` deje de cambiar:' },
    {
      t: 'code',
      lang: 'text',
      code: 'mientras exista  α → β ∈ F   con   α ⊆ res:\n    res := res ∪ β',
    },
    {
      t: 'p',
      text: 'Permite probar $X \\to Y \\in F^+$ (equivalente a $Y \\subseteq X^+$), superclaves ($X^+ = R$) y claves candidatas (superclaves minimales).',
    },

    {
      t: 'p',
      text: '**Cobertura Mínima ($F_{\\min}$):** (1) Descomponer lados derechos a un solo atributo; (2) Eliminar {{atributos extraños|g-atributo-extrano}} en lados izquierdos; (3) Eliminar DFs redundantes que siguen deduciéndose de las restantes.',
    },

    { t: 'h', lvl: 2, id: 'sec-6-3', text: '6.3 Propiedades de Toda Descomposición' },
    {
      t: 'ol',
      items: [
        {
          text: '**Reunión sin Pérdida (obligatoria — cero {{tuplas espurias|g-tupla-espuria}}):** En descomposición binaria $(R_1, R_2)$, se cumple si y solo si $(R_1 \\cap R_2) \\to R_1 \\in F^+$ o $(R_1 \\cap R_2) \\to R_2 \\in F^+$. Para $k > 2$ tablas se verifica mediante el {{Algoritmo Chase|g-chase}}.',
        },
        {
          text: '**Preservación de Dependencias:** $(\\bigcup F_i)^+ = F^+$. Garantiza que cada regla se valida localmente dentro de su propia tabla con `PK`/`UNIQUE`.',
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-6-4',
      text: '6.4 Jerarquía 1FN → 2FN → 3FN → FNBC (y el Dilema 3FN vs. FNBC)',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**1FN (Atomicidad):** Evidencia **Taller Empleados (`AST-20`)**: aplanar `Competencias {Python, Java, SQL}` × `Idiomas {Español, Inglés, Francés}` genera `3 × 3 = 9 filas` repitiendo `Nombre_Empleado`, frente al antipatrón de texto separado por comas (`LIKE \'%Python%\'` no indexable y con falsos positivos).',
        },
        {
          text: '**2FN (Sin dependencias parciales sobre PK compuesta):** Evidencia **Taller Pedidos (`AST-20`)**: de 1 tabla en 1FN con PK `(ID_Pedido, ID_Producto)` se descomponen dependencias parciales (`ID_Pedido`, `ID_Producto`) y luego transitivas (`ID_Cliente`, `ID_Vendedor`) llegando a **5 tablas en 3FN/BCNF**: `CLIENTE`, `VENDEDOR`, `PRODUCTO`, `PEDIDO` y `DETALLE_PEDIDO`.',
        },
        {
          text: '**3FN (Para toda DF no trivial $X \\to A$, $X$ es superclave o $A$ es {{atributo primo|g-atributo-primo}}):**',
          sub: [
            {
              text: '**Taller Hospitalización (`AST-20`):** 3 tablas en 3FN/BCNF (`CAMA`, `MEDICO`, `HOSPITALIZACION_FINAL`).',
            },
            {
              text: '**Taller Envíos (`AST-21` — 43 atributos, 11 DFs):** Aplanamiento 1FN `(num_guia, cod_paquete, cod_evento)` → auditoría de muestra descubre la dependencia parcial `cod_evento → estado_evento` (`TIPO_EVENTO`) → eliminación de 7 transitivas (incluyendo `dest_id → dest_cod_ciudad → cod_zona`) llegando a **11 relaciones en 3FN** sin pérdida y con 11/11 DFs preservadas.',
            },
            {
              text: '**Taller Alquileres (`AST-21` — 14 DFs):** PK 1FN de 4 columnas `(cod_alquiler, cod_cassette, cod_actor, cod_categoria)` → separación entre copia física (`CASSETTE`) y obra (`PELICULA`, migrando `PELICULA_ACTOR` y `PELICULA_CATEGORIA`) + exclusión de derivados `dias_retraso` y `recargo_mora` → **13 relaciones en 3FN**.',
            },
          ],
        },
      ],
    },

    { t: 'h', lvl: 3, text: 'FNBC y el caso donde FNBC pierde dependencias' },
    {
      t: 'p',
      text: '**FNBC:** Para toda DF no trivial $X \\to A$, $X$ debe ser superclave.',
    },
    {
      t: 'ul',
      items: [
        {
          text: 'En `ASIGNACION(Estudiante, Materia, Profesor)` con `DF1: (Estudiante, Materia) → Profesor` y `DF2: Profesor → Materia`, el esquema cumple **3FN** (porque `Materia` es primo), pero viola **FNBC** (`Profesor` no es superclave).',
        },
        {
          text: 'Descomponer en `R1(Profesor, Materia)` y `R2(Estudiante, Profesor)` es sin pérdida, pero **pierde la preservación de `DF1`**: ahora un estudiante puede quedar inscrito en la misma materia con dos profesores distintos sin violar ninguna PK/UNIQUE individual. Si validar `DF1` sin triggers es prioritario, el diseño se queda en 3FN.',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'Talleres de Normalización Verificados',
      assets: ['AST-20', 'AST-21'],
      intro:
        'Los dos talleres consolidan las descomposiciones descritas arriba: Hospitalización, Pedidos y Empleados en el taller DataBikers; Envíos (43 atributos) y Alquileres (14 DFs) en el taller avanzado.',
    },

    { t: 'h', lvl: 2, id: 'sec-6-5', text: '6.5 Más allá de FNBC: 4FN (MVD) y 5FN' },
    {
      t: 'ul',
      items: [
        {
          text: '**4FN (Dependencia Multivaluada $X \\twoheadrightarrow Y$):** Para toda MVD no trivial, $X$ debe ser superclave.',
          sub: [
            {
              text: '**Re-lectura formal de evidencias (`AST-20`, `AST-21`):** `(ID_Empleado, Competencia, Idioma)` ya cumple FNBC tras extraer `Nombre_Empleado`, pero viola 4FN por las MVDs independientes `ID_Empleado ↠ Competencia` e `ID_Empleado ↠ Idioma`; separarlas en `EMPLEADO_COMPETENCIA` y `EMPLEADO_IDIOMA` reduce $m \\times n$ filas a $m + n$. De igual modo, `PELICULA_ACTOR` y `PELICULA_CATEGORIA` en `AST-21` resuelven `cod_pelicula ↠ cod_actor` y `cod_pelicula ↠ cod_categoria` alcanzando 4FN.',
            },
          ],
        },
        {
          text: '**5FN / PJNF:** Resuelve {{Dependencias de Reunión|g-join-dep}} cíclicas entre 3 o más atributos (como `(Proveedor, Pieza, Proyecto)` descomponible únicamente en 3 proyecciones binarias).',
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-6-6', text: '6.6 Desnormalización Justificada' },
    {
      t: 'p',
      text: 'Normalizar siempre primero; desnormalizar solo tras medir cuellos de botella de lectura y documentando el mecanismo de sincronización:',
    },
    {
      t: 'ul',
      items: [
        {
          text: '**Snapshot histórico (NO es desnormalización):** `precio_unitario_venta` en `DETALLE_PEDIDO` (`AST-20`) es un hecho inmutable.',
        },
        {
          text: '**Resumen inmutable tras cierre (Controlada):** `cierre_periodo.utilidad_neta` en `contabilidad_db` solo se persiste cuando el periodo pasa a `CERRADO`.',
        },
        { text: '**Contadores mutables:** Alto riesgo de contención [→ Cap. 8] y desincronización.' },
        {
          text: '**Capas analíticas desacopladas:** Mantener OLTP en 3FN y proyectar a vistas materializadas o esquemas dimensionales [→ Cap. 9].',
        },
      ],
    },
  ],

  glossary: [
    {
      id: 'g-atributo-extrano',
      term: 'Atributo extraño',
      definition: 'Atributo dentro de una DF que puede retirarse sin alterar el cierre lógico $F^+$.',
    },
    {
      id: 'g-tupla-espuria',
      term: 'Tupla espuria',
      definition:
        'Fila falsa generada al hacer `NATURAL JOIN` tras una descomposición con pérdida de información.',
    },
    {
      id: 'g-chase',
      term: 'Algoritmo Chase',
      definition:
        'Procedimiento matricial determinista para probar reunión sin pérdida en descomposiciones de $k \\ge 2$ tablas.',
    },
    {
      id: 'g-atributo-primo',
      term: 'Atributo primo',
      definition: 'Atributo que pertenece a al menos una clave candidata de la relación.',
    },
    {
      id: 'g-join-dep',
      term: 'Dependencia de Reunión',
      definition:
        'Generalización de MVD a $k$ subconjuntos: $*(R_1, \\dots, R_k)$ implica que toda instancia legal equivale a la reunión natural de sus $k$ proyecciones.',
    },
  ],

  adr: {
    id: 'ADR-06',
    text: 'Diseña todo esquema transaccional en **3FN/4FN** (subiendo a **FNBC** salvo cuando preservar una DF crítica obligue a permanecer en 3FN), verifica reunión sin pérdida, distingue snapshots históricos inmutables de redundancia mutable, y desnormaliza únicamente sobre cuellos de botella medidos con una estrategia explícita de consistencia.',
  },
};
