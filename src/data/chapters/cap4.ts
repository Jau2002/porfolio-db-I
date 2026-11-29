import type { Chapter } from '../types';

export const cap4: Chapter = {
  n: 4,
  slug: 'cap-4',
  blockId: 2,
  title: 'Álgebra Relacional y Cálculo Relacional: El Plano del Optimizador',
  short: 'Álgebra y Cálculo',

  questions: [
    {
      id: 'q4-1',
      anchor: '#sec-4-1',
      question:
        '¿Por qué la proyección $\\pi$ del álgebra relacional se traduce como `SELECT DISTINCT` y no simplemente `SELECT`?',
      answer:
        'Porque el álgebra opera sobre conjuntos matemáticos sin duplicados, mientras SQL opera por defecto sobre multiconjuntos (*bags*) para evitar el costo de deduplicar en cada consulta; exige `DISTINCT` para igualar exactamente $\\pi$.',
    },
    {
      id: 'q4-2',
      anchor: '#sec-4-2',
      question: '¿Para qué estudiar álgebra relacional si en producción se escribe SQL?',
      answer:
        'Porque el optimizador convierte tu SQL en un árbol algebraico y aplica equivalencias matemáticas (como empujar filtros $\\sigma$ antes de los `JOIN`) para reducir filas intermedias. Entender el álgebra es entender cómo reescribe el motor tus consultas.',
    },
    {
      id: 'q4-3',
      anchor: '#sec-4-3',
      question: '¿Qué pregunta de negocio resuelve la división relacional ($\\div$) y cómo se escribe en SQL?',
      answer:
        'Resuelve cuantificación universal: *"dame los X asociados a TODOS los Y"*. Como SQL no tiene operador `DIVIDE`, se expresa por doble negación: `NOT EXISTS (SELECT Y FROM S EXCEPT SELECT Y FROM R WHERE ...)`.',
    },
    {
      id: 'q4-4',
      anchor: '#sec-4-4',
      question: '¿Cuál es la diferencia fundamental entre Álgebra Relacional y Cálculo Relacional de Tuplas?',
      answer:
        'Tienen igual poder expresivo, pero el álgebra es **procedural** (paso a paso cómo construir el resultado) y el cálculo es **declarativo** (propiedad lógica que cumplen las tuplas deseadas, base directa de SQL).',
    },
    {
      id: 'q4-5',
      anchor: '#sec-4-5',
      question:
        '¿Por qué `SELECT * FROM movimiento WHERE id_cuenta = 10` devuelve `0 filas`, pero `SELECT COUNT(id_movimiento) FROM movimiento WHERE id_cuenta = 10` devuelve `1 fila`?',
      answer:
        'Porque una agregación global sin `GROUP BY` ($\\gamma_{\\text{COUNT}}$) siempre devuelve exactamente 1 tupla resumen incluso si la entrada está vacía (con valor `0`).',
    },
  ],

  content: [
    { t: 'h', lvl: 2, id: 'sec-4-1', text: '4.1 Operadores del Álgebra Relacional: Conjuntos vs. Multiconjuntos' },
    {
      t: 'table',
      head: ['Categoría', 'Operador', 'Símbolo', 'Semántica Formal', 'Equivalente SQL exacto'],
      align: ['left', 'left', 'center', 'left', 'left'],
      rows: [
        [
          '**Fundamental**',
          'Selección',
          '$\\sigma_{p}(R)$',
          'Filtra tuplas que satisfacen el predicado $p$.',
          '`SELECT * FROM R WHERE p`',
        ],
        [
          '**Fundamental**',
          'Proyección',
          '$\\pi_{A_1, \\dots, A_k}(R)$',
          'Conserva columnas y elimina duplicados.',
          '`SELECT DISTINCT A1, ..., Ak FROM R`',
        ],
        [
          '**Fundamental**',
          'Producto Cartesiano',
          '$R \\times S$',
          'Combina cada tupla de $R$ con cada tupla de $S$.',
          '`R CROSS JOIN S`',
        ],
        [
          '**Fundamental**',
          'Unión',
          '$R \\cup S$',
          'Tuplas en $R$ o en $S$ (exige {{compatibilidad de unión|g-compatibilidad-union}}).',
          '`R UNION S`',
        ],
        ['**Fundamental**', 'Diferencia', '$R - S$', 'Tuplas en $R$ que no están en $S$.', '`R EXCEPT S`'],
        [
          '**Fundamental**',
          'Renombre',
          '$\\rho_{X(A_1,\\dots)}(R)$',
          'Cambia nombre de relación/atributos.',
          '`R AS X`',
        ],
        ['**Derivado**', 'Intersección', '$R \\cap S$', '$R - (R - S)$.', '`R INTERSECT S`'],
        [
          '**Derivado**',
          'Reunión Theta / Natural',
          '$R \\bowtie_{\\theta} S$ / $R \\bowtie S$',
          '$\\sigma_{\\theta}(R \\times S)$ / igualdad en atributos comunes.',
          '`JOIN ... ON` / `USING`',
        ],
        [
          '**Derivado**',
          'División',
          '$R \\div S$',
          'Cuantificación universal ("todos los Y de $S$").',
          '`NOT EXISTS (S EXCEPT ...)`',
        ],
        [
          '**Extensión**',
          'Outer Joins',
          '⟕, ⟖, ⟗',
          'Conserva tuplas sin pareja rellenando con `NULL`.',
          '`LEFT / RIGHT / FULL OUTER JOIN`',
        ],
        [
          '**Extensión**',
          'Agrupación',
          '$\\gamma_{G; f(A) \\to B}(R)$',
          'Agrupa por $G$ y calcula agregaciones.',
          '`SELECT G, f(A) AS B FROM R GROUP BY G`',
        ],
      ],
    },
    {
      t: 'p',
      text: 'SQL trabaja sobre {{multiconjuntos (*bags*)|g-multiconjunto}}: `SELECT` no deduplica salvo que se escriba `DISTINCT`, mientras `UNION`/`INTERSECT`/`EXCEPT` sí deduplican salvo que se añada `ALL`.',
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-4-2',
      text: '4.2 Equivalencias Algebraicas y Optimización Lógica (Empujar $\\sigma$ y $\\pi$)',
    },
    { t: 'p', text: '**Cascada y conmutatividad de selecciones.**' },
    { t: 'formula', tex: '\\sigma_{p_1 \\land p_2}(R) \\equiv \\sigma_{p_1}(\\sigma_{p_2}(R)) \\equiv \\sigma_{p_2}(\\sigma_{p_1}(R))' },

    { t: 'p', text: '**Conmutatividad y asociatividad de reuniones.**' },
    { t: 'formula', tex: 'R \\bowtie S \\equiv S \\bowtie R' },
    { t: 'formula', tex: '(R \\bowtie S) \\bowtie T \\equiv R \\bowtie (S \\bowtie T)' },

    {
      t: 'p',
      text: '**Empujar $\\sigma$ hacia las hojas.** Si $p$ solo usa atributos de $R$:',
    },
    { t: 'formula', tex: '\\sigma_{p}(R \\bowtie S) \\equiv \\sigma_{p}(R) \\bowtie S' },

    { t: 'p', text: '**Empujar $\\pi$**, conservando atributos proyectados y llaves de unión:' },
    { t: 'formula', tex: '\\pi_{L}(R \\bowtie S) \\equiv \\pi_{L}\\big(\\pi_{L_1}(R) \\bowtie \\pi_{L_2}(S)\\big)' },
    {
      t: 'ascii',
      caption: 'El mismo resultado lógico con dos planes físicos de costo muy distinto',
      code: `PLAN INGENUO (filtrar al final):                 PLAN OPTIMIZADO (empujar σ hacia las hojas):

        σ_{clase='INGRESO'}                                       ⋈
                 │                                              /   \\
                 ⋈                                           MOV     ⋈
               /   \\                                               /   \\
             ⋈      TC (6 filas)                                 PC     σ_{clase='INGRESO'}
           /   \\                                              (500 f)          │
         MOV    PC (500 filas)                                                TC (6 → 1 fila)
      (1M filas)`,
    },
    {
      t: 'p',
      text: 'Empujar $\\sigma$ reduce la **cantidad de filas** intermedias; empujar $\\pi$ reduce el **ancho en bytes** de cada tupla en memoria.',
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-4-3',
      text: '4.3 División Relacional ($\\div$): Derivación y Evidencias Verificadas',
    },
    {
      t: 'formula',
      tex: 'R(A, B) \\div S(B) = \\pi_{A}(R) \\;-\\; \\pi_{A}\\Big( \\big(\\pi_{A}(R) \\times S\\big) - R \\Big)',
    },
    {
      t: 'ol',
      items: [
        { text: '$\\pi_A(R) \\times S$ construye todos los pares ideales;' },
        { text: 'restar $R$ deja únicamente los pares faltantes;' },
        {
          text: 'restar esos descalificados de $\\pi_A(R)$ deja los que cumplen con todos los elementos de $S$. *(Caso borde: si $S = \\emptyset$, añadir `AND EXISTS (SELECT 1 FROM S)` si el negocio rechaza verdad vacua).*',
        },
      ],
    },

    {
      t: 'evidence',
      title: 'División Relacional Verificada en `contabilidad_db`',
      assets: ['AST-19'],
      body: [
        {
          t: 'h',
          lvl: 3,
          text: 'Evidencia 1 (`1 fila` verificada) · Empresas con TODOS los tipos de cuenta',
        },
        {
          t: 'p',
          text: 'Expresión: $\\pi_{\\text{id\\_empresa}, \\text{id\\_tipo\\_cuenta}}(\\text{PC}) \\div \\pi_{\\text{id\\_tipo\\_cuenta}}(\\text{TC})$',
        },
        {
          t: 'code',
          lang: 'sql',
          code: `SELECT e.id_empresa
FROM empresa e
WHERE NOT EXISTS (
    SELECT id_tipo_cuenta FROM tipo_cuenta
    EXCEPT
    SELECT id_tipo_cuenta FROM plan_cuenta pc WHERE pc.id_empresa = e.id_empresa
);`,
        },
        {
          t: 'h',
          lvl: 3,
          text: "Evidencia 2 (`0 filas` verificadas) · Periodos en los que TODAS las cuentas de 'ACTIVO' tuvieron movimiento",
        },
        {
          t: 'p',
          text: "Expresión: $\\pi_{\\text{id\\_periodo}, \\text{id\\_cuenta}}(\\text{MOV} \\bowtie \\text{AS}) \\div \\pi_{\\text{id\\_cuenta}}(\\text{PC} \\bowtie \\sigma_{\\text{clase}='\\text{ACTIVO}'}(\\text{TC}))$",
        },
        {
          t: 'code',
          lang: 'sql',
          code: `SELECT p.id_periodo
FROM periodo_contable p
WHERE NOT EXISTS (
    SELECT pc.id_cuenta FROM plan_cuenta pc
    JOIN tipo_cuenta tc USING (id_tipo_cuenta) WHERE tc.clase = 'ACTIVO'
    EXCEPT
    SELECT m.id_cuenta FROM movimiento m
    JOIN asiento a ON m.id_asiento = a.id_asiento WHERE a.id_periodo = p.id_periodo
);`,
        },
      ],
    },

    { t: 'h', lvl: 2, id: 'sec-4-4', text: '4.4 Cálculo Relacional de Tuplas (TRC)' },
    {
      t: 'p',
      text: 'Define el resultado declarativamente como $\\{ t \\mid P(t) \\}$ usando variables de tupla, cuantificadores ($\\exists$, $\\forall$) y exigiendo siempre una {{expresión segura|g-expresion-segura}} (resultado finito acotado al dominio activo).',
    },

    {
      t: 'evidence',
      title: "Equivalencia Triple · Cuentas activas de naturaleza 'CREDITO' en empresa 1 (`12 filas`)",
      assets: ['AST-19'],
      body: [
        {
          t: 'h',
          lvl: 3,
          text: 'Álgebra Relacional',
        },
        {
          t: 'formula',
          tex: "\\pi_{\\text{codigo, nombre}}\\big(\\sigma_{\\text{id\\_empresa}=1 \\land \\text{acepta\\_movimiento}=\\text{TRUE}}(\\text{PC} \\bowtie \\sigma_{\\text{naturaleza}='\\text{CREDITO}'}(\\text{TC}))\\big)",
        },
        { t: 'h', lvl: 3, text: 'Cálculo Relacional de Tuplas (TRC)' },
        {
          t: 'formula',
          tex: "\\{ t[\\text{codigo, nombre}] \\mid t \\in \\text{PC} \\land t.\\text{id\\_empresa} = 1 \\land t.\\text{acepta\\_movimiento} = \\text{TRUE} \\land \\exists c \\in \\text{TC}\\;(c.\\text{id\\_tipo\\_cuenta} = t.\\text{id\\_tipo\\_cuenta} \\land c.\\text{naturaleza} = '\\text{CREDITO}') \\}",
        },
        { t: 'h', lvl: 3, text: 'SQL' },
        {
          t: 'code',
          lang: 'sql',
          code: `SELECT DISTINCT pc.codigo, pc.nombre
FROM plan_cuenta pc
JOIN tipo_cuenta tc USING (id_tipo_cuenta)
WHERE tc.naturaleza = 'CREDITO'
  AND pc.id_empresa = 1
  AND pc.acepta_movimiento = TRUE;`,
        },
      ],
    },

    {
      t: 'h',
      lvl: 2,
      id: 'sec-4-5',
      text: '4.5 Evidencia Consolidada · Selección Curada de las 51 Sentencias Verificadas',
    },
    {
      t: 'quote',
      text: 'Las 51 sentencias fueron verificadas sobre `sql/02_seed_datos_realistas.sql`. La tabla inferior es filtrable por operador. Abreviaturas: `PC`=`plan_cuenta`, `TC`=`tipo_cuenta`, `RE`=`rubro_estado`, `PER`=`periodo_contable`, `AS`=`asiento`, `MOV`=`movimiento`.',
    },
    {
      t: 'filterTable',
      label: '51 sentencias verificadas · selección curada',
      filterCol: 0,
      head: ['Operador', 'Expresión en Álgebra Relacional', 'Equivalente SQL (PostgreSQL)', 'Filas', 'Qué valida'],
      rows: [
        [
          '$\\sigma, \\pi$',
          '$\\pi_{\\text{codigo, nombre}}(\\sigma_{\\text{acepta\\_movimiento}=\\text{TRUE}}(\\text{PC}))$',
          '`SELECT DISTINCT codigo, nombre FROM plan_cuenta WHERE acepta_movimiento = TRUE;`',
          '`52`',
          'Cuentas hoja imputables del PUC.',
        ],
        [
          '$\\rho$',
          '$\\pi_{\\text{nombre}}(\\rho_{\\text{CUENTA}}(\\text{PC}))$',
          '`SELECT DISTINCT cuenta.nombre FROM plan_cuenta AS cuenta;`',
          '`107`',
          'Proyección deduplicada con renombre.',
        ],
        [
          '$\\bowtie$ (3 tablas)',
          "$\\text{MOV} \\bowtie \\text{PC} \\bowtie \\sigma_{\\text{clase}='\\text{INGRESO}'}(\\text{TC})$",
          "`SELECT m.* FROM movimiento m JOIN plan_cuenta pc ON m.id_cuenta = pc.id_cuenta JOIN tipo_cuenta tc ON pc.id_tipo_cuenta = tc.id_tipo_cuenta WHERE tc.clase = 'INGRESO';`",
          '`21`',
          'Selección empujada a `TC` antes de la reunión.',
        ],
        [
          '$\\cup$',
          "$\\pi_{\\text{id\\_cuenta}}(\\text{PC} \\bowtie \\sigma_{\\text{clase}='\\text{ACTIVO}'}(\\text{TC})) \\cup \\pi_{\\text{id\\_cuenta}}(\\text{PC} \\bowtie \\sigma_{\\text{clase}='\\text{PASIVO}'}(\\text{TC}))$",
          "`... WHERE tc.clase = 'ACTIVO' UNION ... WHERE tc.clase = 'PASIVO';`",
          '`49`',
          'Cuentas de Activo y Pasivo sin duplicados.',
        ],
        [
          '$\\cap$',
          '$\\pi_{\\text{id\\_cuenta}}(\\text{PC}) \\cap \\rho_{X(\\text{id\\_cuenta})}(\\pi_{\\text{id\\_cuenta\\_padre}}(\\text{PC}))$',
          '`SELECT id_cuenta FROM plan_cuenta INTERSECT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta;`',
          '`61`',
          'Cuentas padre (nodos internos del árbol PUC).',
        ],
        [
          '$-$',
          '$\\pi_{\\text{id\\_periodo}}(\\text{PER}) - \\pi_{\\text{id\\_periodo}}(\\text{AS})$',
          '`SELECT id_periodo FROM periodo_contable EXCEPT SELECT id_periodo FROM asiento;`',
          '`3`',
          'Periodos sin asientos registrados.',
        ],
        [
          '$-$ (con `NULL`)',
          '$\\pi_{\\text{id\\_cuenta}}(\\text{PC}) - \\rho_{X(\\text{id\\_cuenta})}(\\pi_{\\text{id\\_cuenta\\_padre}}(\\sigma_{\\text{id\\_cuenta\\_padre IS NOT NULL}}(\\text{PC})))$',
          '`SELECT id_cuenta FROM plan_cuenta EXCEPT SELECT id_cuenta_padre AS id_cuenta FROM plan_cuenta WHERE id_cuenta_padre IS NOT NULL;`',
          '`52`',
          'Cuentas hoja filtrando nulos.',
        ],
        [
          '$\\gamma$ (Invariante)',
          '$\\sigma_{\\text{debe\\_total} \\neq \\text{haber\\_total}}(\\gamma_{\\text{id\\_asiento}; \\text{SUM}(\\text{debe}), \\text{SUM}(\\text{haber})}(\\text{MOV}))$',
          '`SELECT id_asiento, SUM(debe) AS debe_total, SUM(haber) AS haber_total FROM movimiento GROUP BY id_asiento HAVING SUM(debe) <> SUM(haber);`',
          '`0`',
          'Auditoría de partida doble (0 asientos descuadrados).',
        ],
        [
          '$\\gamma$ (Balance)',
          '$\\gamma_{\\text{clase}; \\text{SUM}(\\text{debe}) - \\text{SUM}(\\text{haber}) \\to \\text{saldo}}(\\text{MOV} \\bowtie \\text{PC} \\bowtie \\text{TC})$',
          '`SELECT tc.clase, SUM(m.debe) - SUM(m.haber) AS saldo FROM movimiento m JOIN plan_cuenta pc ON m.id_cuenta = pc.id_cuenta JOIN tipo_cuenta tc ON pc.id_tipo_cuenta = tc.id_tipo_cuenta GROUP BY tc.clase;`',
          '`6`',
          'Saldos netos por clase PUC sin columnas acumuladas.',
        ],
        [
          '$\\gamma$ (Vacío)',
          '$\\sigma_{\\text{id\\_cuenta}=10}(\\text{MOV})$ vs. $\\gamma_{\\text{COUNT}(\\text{id\\_movimiento})}(\\sigma_{\\text{id\\_cuenta}=10}(\\text{MOV}))$',
          '`SELECT * FROM movimiento WHERE id_cuenta = 10;` (`0`) vs. `SELECT COUNT(id_movimiento) FROM movimiento WHERE id_cuenta = 10;` (`1`)',
          '`0` vs `1`',
          '`COUNT` sin `GROUP BY` sobre vacío devuelve 1 fila con `0`.',
        ],
      ],
    },

    {
      t: 'pending',
      state: 'PENDIENTE_DE_EVIDENCIA',
      label: 'HUECO #4 · Capítulo 4',
      text: 'Pendiente añadir consulta verificada de **Outer Join (⟕)** y taller propio de **TRC** sobre `contabilidad_db`.',
    },
  ],

  glossary: [
    {
      id: 'g-compatibilidad-union',
      term: 'Compatibilidad de unión',
      definition:
        'Requisito para $\\cup$, $\\cap$ o $-$: ambas relaciones deben tener el mismo grado (número de columnas) y dominios compatibles columna por columna.',
    },
    {
      id: 'g-multiconjunto',
      term: 'Multiconjunto (*Bag*)',
      definition:
        'Colección no ordenada donde un elemento puede repetirse. SQL usa multiconjuntos por defecto para evitar costos innecesarios de deduplicación.',
    },
    {
      id: 'g-expresion-segura',
      term: 'Expresión segura (TRC)',
      definition:
        'Fórmula del Cálculo Relacional garantizada a producir un resultado finito acotado al dominio activo de la base de datos.',
    },
  ],

  adr: {
    id: 'ADR-04',
    text: 'Usa el álgebra relacional para razonar sobre el costo de las consultas (empujando $\\sigma$ y $\\pi$ antes de reunir tablas grandes), reserva `SELECT DISTINCT` y `UNION` solo cuando la deduplicación sea semánticamente necesaria (prefiriendo `UNION ALL` en conjuntos disjuntos), y traduce cuantificaciones universales con `NOT EXISTS (... EXCEPT ...)` controlando el caso de divisor vacío.',
  },
};
