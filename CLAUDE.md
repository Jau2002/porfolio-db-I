# CLAUDE.md · Portafolio Bases de Datos I (Jaume Suárez)

## 1. Resumen del Proyecto
Portafolio técnico interactivo de **Bases de Datos I** construido con **Astro** (sitio estático para GitHub Pages), con estética de pizarra blanca + paleta South Park, layout **Cornell**, navegación horizontal animada por capítulos, pop-ups interactivos de microconceptos/dudas y un mini-tutorial guiado por **Toallín**.

## 2. Documentos Fuente de Verdad (LEER ANTES DE PROGRAMAR)
1. **`docs/DESIGN_SPEC.md`**: Identidad visual, paleta de colores, tipografía colorida, navegación horizontal, tour de Toallín (con `Previo`/`Siguiente` y FAB flotante), tarjetas de Bob el Constructor y reproductor `.mp4`.
2. **`docs/CONTENT_SPEC.md`**: Contenido técnico íntegro de los **Bloques I, II y III (Capítulos 0 a 9)**, preguntas Cornell con sus respuestas pop-up, diccionarios de microconceptos (`{{texto|id}}`), ADRs y lista de evidencias reales.

## 3. Stack y Comandos
* **Framework:** Astro (`output: 'static'`) + Tailwind CSS + TypeScript.
* **Gestor de paquetes:** `bun`
* **Despliegue:** GitHub Pages (`site: 'https://jau2002.github.io'`, `base: '/porfolio-db-I'`).

```bash
bun install      # Instalar dependencias
bun dev          # Servidor local
bun build        # Compilar sitio estático (validar antes de terminar)
bun preview      # Previsualizar build de producción
```

## 4. Estructura de Archivos en `public/`
Todas las rutas deben construirse usando `import.meta.env.BASE_URL` para funcionar bajo `/porfolio-db/`.
* `public/assets/` → `avatar.png`, `bob-construccion.png`, `video-final.mp4`, y `toallin/` (`saludo.png`, `arriba.png`, `duda.png`).
* `public/evidencias/` → Todos los PDFs, `.drawio`, `.drawio.html`, `.png`, `.svg`, `arquitectura.jpg` y `mer_contable_peter_chen.jpg`.

## 5. Reglas Inquebrantables
1. **Cero invención de datos:** Nunca inventar salidas SQL, métricas de benchmarks ni diagramas. Todo bloque marcado como `ESTADO: PENDIENTE_DE_EVIDENCIA` en `docs/CONTENT_SPEC.md` debe renderizarse con la tarjeta de **Bob el Constructor** (`/assets/bob-construccion.png`).
2. **Pop-ups literales:** Parsear `{{texto|id}}` y `[PREGUNTA-POPUP]` usando textualmente las definiciones y respuestas de `docs/CONTENT_SPEC.md`.
3. **Eventos en Astro:** Inicializar todos los scripts interactivos (tour de Toallín, botón flotante FAB, pop-ups, lightbox, teclas `←`/`→` y botón de mute del video) dentro de `document.addEventListener('astro:page-load', ...)`. Aplicar `pointer-events: none` a los `<svg>` internos de botones interactivos.
4. **Accesibilidad y rendimiento:** `loading="lazy"` en imágenes de evidencias e `<iframe>` de `.drawio.html`, cierre de modales/pop-ups con `Esc` y soporte de `prefers-reduced-motion`.

## 6. Plan de Ejecución Sugerido
1. Configurar `astro.config.mjs` (`site`, `base`), Tailwind y fuentes de Google (`Architects Daughter`, `Plus Jakarta Sans`, `JetBrains Mono`).
2. Modelar los datos estructurados de los 10 capítulos en `src/data/` a partir de `docs/CONTENT_SPEC.md`.
3. Construir el layout base (`CornellLayout.astro`), la barra de índice superior, la navegación horizontal animada y el sistema global de pop-ups + lightbox.
4. Construir la Portada estilo South Park, el componente del tour interactivo de **Toallín** (`Previo` / `Siguiente` / `Saltar` + botón flotante FAB) y las tarjetas de **Bob el Constructor**.
5. Construir la página final con el reproductor `/assets/video-final.mp4` y botón de mute sincronizado con `volumechange`.
6. Ejecutar `pnpm build` y verificar que no haya errores de TypeScript, rutas rotas ni warnings críticos.