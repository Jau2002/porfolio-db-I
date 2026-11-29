### Actualización · Tipografía Colorida (No solo negro)
El cuerpo de lectura larga mantiene `#1E293B` (pizarra oscuro) para no cansar la vista, pero la jerarquía visual usa activamente la paleta South Park:
* **Títulos de Capítulo (`h1`):** Azul Toallín profundo (`#0284C7`) con subrayado o sombra suave estilo marcador.
* **Subtítulos de Sección (`h2`, `h3`):** Naranja Kenny (`#EA580C`) para títulos de bloque/trampas y Verde Kyle (`#15803D`) para secciones de evidencia verificada y ADRs.
* **Preguntas Cornell (Columna Izquierda):** Texto en `#0369A1` con ícono `?` en `#FF6F00`.
* **Términos interactivos `{{microconcepto|id}}`:** Texto en `#0284C7` con subrayado punteado `#4FC3F7`.
* **Etiquetas de advertencia / errores SQL:** Rojo Cartman (`#DC2626`) sobre fondo `#FEF2F2`.

### Actualización · Botón Flotante de Ayuda (FAB) y Navegación del Tour de Toallín
* **Botón Flotante (FAB) siempre disponible:** Fijo en la esquina inferior derecha (`position: fixed; bottom: 24px; right: 24px; z-index: 50`) con el ícono circular de Toallín (`/assets/toallin/saludo.png`), borde `2px solid #1E293B`, sombra dura y tooltip `"¿Necesitas ayuda? Repetir guía"`. Permite relanzar el tutorial en cualquier momento si el usuario presionó **Saltar**.
* **Controles obligatorios dentro del globo de Toallín:**
  * Botón **`← Previo`** (deshabilitado en el paso 1).
  * Indicador de progreso (`Paso X / 6`).
  * Botón **`Siguiente →`** (cambia a **`¡Entendido!`** en el paso 6).
  * Botón **`Saltar tour`** y checkbox **`No volver a mostrar`**.
* **Mapeo de imágenes disponibles en `public/assets/toallin/`:**
  * Pasos 1 y 6 (Bienvenida / Cierre): `saludo.png`
  * Pasos 2 y 3 (Índice superior / Flechas izq-der): `arriba.png`
  * Pasos 4 y 5 (Columna Cornell / Pop-ups y diagramas): `duda.png`

### Actualización · Rutas Exactas en `public/`
* **Activos de interfaz:** `public/assets/` (`avatar.png`, `bob-construccion.png`, `video-final.mp4`, `toallin/saludo.png`, `toallin/arriba.png`, `toallin/duda.png`).
* **Evidencias académicas:** `public/evidencias/` (todos los `.pdf`, `.drawio`, `.drawio.html`, `.png`, `.svg`, `arquitectura.jpg` y `mer_contable_peter_chen.jpg`). Todas las URLs absolutas del antiguo portafolio en `CONTENT_SPEC.md` deben resolverse localmente hacia `${import.meta.env.BASE_URL}evidencias/<archivo>`.