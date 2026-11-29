# Portafolio · Bases de Datos I

Portafolio técnico interactivo de **Bases de Datos I** (Jaume Suárez · Ingeniería de Sistemas ·
Universidad El Bosque). Sitio estático en **Astro + Tailwind CSS v4**, con estética de pizarra
blanca y paleta South Park, layout **Cornell** de 3 zonas y navegación horizontal por capítulos.

El contenido se construye a partir de `docs/CONTENT_SPEC.md` y `docs/DESIGN_SPEC.md`.

## Comandos

```bash
bun install      # Instalar dependencias
bun dev          # Servidor local (http://localhost:4321/porfolio-db-I/)
bun run build    # Compilar sitio estático a dist/
bun run preview  # Previsualizar el build de producción
bun run check    # Diagnóstico de TypeScript / Astro (0 errores)
bun run validate # Integridad del contenido (ver abajo)
```

## Estructura

```
src/
  data/
    types.ts            Modelo de bloques, capítulos, preguntas y glosario
    assets.ts           Inventario maestro de activos reconciliado con public/
    chapters/cap0..9.ts Contenido íntegro de los 10 capítulos
  lib/
    inline.ts           Parser de {{micro|id}}, [→ Cap. N], enlaces y fórmulas
    math.ts             Renderizador LaTeX → HTML (en build, sin JS de cliente)
  layouts/
    BaseLayout.astro    Head, fuentes, índice superior, pop-ups, lightbox, tour
    CornellLayout.astro Las 3 zonas Cornell + ADR + navegación entre capítulos
  components/           Blocks, EvidenceBlock, BobCard, Comparator, FilterTable…
  scripts/ui.ts         Toda la interactividad (dentro de `astro:page-load`)
scripts/
  validate-content.ts   Validación de integridad del contenido
```

## Regla inquebrantable: cero invención de datos

Ningún resultado SQL, métrica o diagrama se simula. Cuando un apartado está marcado como
`ESTADO: PENDIENTE_DE_EVIDENCIA`, o cuando un activo declarado en el inventario no existe en
`public/`, se renderiza la **tarjeta de Bob el Constructor** con el motivo exacto.

`bun run validate` comprueba, sin red ni build:

1. Todo `{{texto|id}}` tiene definición en el diccionario de su capítulo.
2. No hay definiciones huérfanas en los diccionarios.
3. Toda ancla de pregunta Cornell apunta a una subsección existente.
4. Toda referencia `[→ Cap. N]` apunta a un capítulo existente.
5. Todo activo citado existe en el inventario.
6. Todo archivo de un activo marcado como disponible existe en `public/`.

## Reconciliación del inventario con los archivos reales

El Inventario Maestro de `docs/CONTENT_SPEC.md` declara rutas que no coinciden exactamente con lo
que hay en `public/`. `src/data/assets.ts` es la fuente de verdad reconciliada:

**Rutas que difieren del inventario** (se usan los archivos reales, con nota visible en la página):

| ID | Inventario | Archivo real |
| :-- | :-- | :-- |
| `AST-06` | `/arquitectura.jpg` | `evidencias/arquitectura.png` |
| `AST-14` | `/mer_contable_peter_chen.jpg` | `evidencias/proyecto-contable-mer.jpeg` |

**Activos declarados que NO están en el repositorio** (se muestran con Bob el Constructor, nunca
con un sustituto generado):

| ID | Archivo ausente |
| :-- | :-- |
| `AST-07` | `ejercicio_1.drawio.html` (+ exportación `.png`) |
| `AST-12` | `taller.drawio` (+ exportación `.png`) |
| `AST-13` | `Furvo.drawio` (+ exportación `.png`) |
| `AST-17` | `proy_relacional_3fn.svg` (el PDF sí está y se ofrece) |

**Otros activos de interfaz ausentes:**

- `assets/video-final.mp4` — el reproductor del cierre está implementado (con botón de mute
  sincronizado por `volumechange`) pero permanece inactivo mientras el archivo no exista. En su
  lugar se muestra la tarjeta de Bob.
- `assets/toallin/arriba.png` — no existe en el repositorio. Los pasos 2 y 3 del tour usan
  `tip.png` y `derecha.png`, que sí están presentes.

**Nota sobre `.drawio.html`:** la exportación `ejecicio_4.drawio.html` (`AST-08`) es solo un
`<meta http-equiv="refresh">` hacia `app.diagrams.net`, que prohíbe ser embebido
(`frame-ancestors`). El sitio lo detecta en tiempo de compilación y, en lugar de dejar un
`<iframe>` en blanco, muestra la imagen ampliable más el botón «Abrir diagrama interactivo».

## Despliegue

Configurado para GitHub Pages en `https://jau2002.github.io/porfolio-db-I`
(`site` + `base` en `astro.config.mjs`). Todas las rutas se construyen contra
`import.meta.env.BASE_URL`; `bun run build` deja el sitio listo en `dist/`.
