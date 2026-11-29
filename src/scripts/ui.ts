/**
 * Toda la interactividad del portafolio.
 *
 * Se inicializa SIEMPRE dentro de `astro:page-load` (regla 3 de CLAUDE.md),
 * de modo que sobreviva a las transiciones de vista del enrutador de Astro.
 */

const STORE_THEME = 'bd1-theme';

type Cleanup = () => void;
let cleanups: Cleanup[] = [];

function on<K extends keyof DocumentEventMap>(
  target: Document | Window | HTMLElement,
  type: K | string,
  handler: (ev: any) => void,
  opts?: AddEventListenerOptions,
): void {
  target.addEventListener(type, handler as EventListener, opts);
  cleanups.push(() => target.removeEventListener(type, handler as EventListener, opts));
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** `true` si algún overlay modal (pop-up, lightbox, tour, índice) está abierto. */
function overlayOpen(): boolean {
  const open = (id: string) => document.getElementById(id)?.hidden === false;
  return open('pop-root') || open('lightbox') || open('toallin-tour') || open('index-sheet');
}

/* ────────────────────────────────────────────────────────────────
   1. Pop-ups: microconceptos `{{texto|id}}` y preguntas Cornell
   ──────────────────────────────────────────────────────────────── */

interface PopData {
  glossary: Record<string, { term: string; definition: string }>;
  questions: Record<string, { question: string; answer: string }>;
}

function initPopups(): void {
  const root = document.getElementById('pop-root');
  const dataEl = document.getElementById('pop-data');
  if (!root || !dataEl) return;

  let data: PopData;
  try {
    data = JSON.parse(dataEl.textContent || '{}') as PopData;
  } catch {
    return;
  }

  const titleEl = root.querySelector<HTMLElement>('[data-pop-title]');
  const bodyEl = root.querySelector<HTMLElement>('[data-pop-body]');
  const kindEl = root.querySelector<HTMLElement>('[data-pop-kind]');
  if (!titleEl || !bodyEl || !kindEl) return;

  let openTrigger: HTMLElement | null = null;
  let hoverTimer: number | undefined;

  const close = (restoreFocus = false): void => {
    if (root.hidden) return;
    root.hidden = true;
    root.classList.remove('pop-in');
    openTrigger?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) openTrigger?.focus();
    openTrigger = null;
  };

  const place = (trigger: HTMLElement): void => {
    const r = trigger.getBoundingClientRect();
    const pw = root.offsetWidth;
    const ph = root.offsetHeight;
    const margin = 10;

    let left = r.left + r.width / 2 - pw / 2;
    left = Math.max(margin, Math.min(left, window.innerWidth - pw - margin));

    // Debajo del disparador; si no cabe, encima.
    let top = r.bottom + 10;
    if (top + ph > window.innerHeight - margin) {
      const above = r.top - ph - 10;
      top = above >= margin ? above : Math.max(margin, window.innerHeight - ph - margin);
    }

    root.style.left = `${Math.round(left + window.scrollX)}px`;
    root.style.top = `${Math.round(top + window.scrollY)}px`;
  };

  const open = (trigger: HTMLElement): void => {
    const gid = trigger.dataset.pop;
    const qid = trigger.dataset.popQuestion;

    if (gid) {
      const entry = data.glossary?.[gid];
      if (!entry) return;
      kindEl.textContent = 'Microconcepto';
      kindEl.className = 'rounded-full bg-toallin-fill px-2.5 py-0.5 text-[0.62rem] font-semibold tracking-wide text-white uppercase';
      titleEl.innerHTML = entry.term;
      bodyEl.innerHTML = entry.definition;
    } else if (qid) {
      const entry = data.questions?.[qid];
      if (!entry) return;
      kindEl.textContent = 'Pregunta clave';
      kindEl.className = 'rounded-full bg-kenny-fill px-2.5 py-0.5 text-[0.62rem] font-semibold tracking-wide text-white uppercase';
      titleEl.innerHTML = entry.question;
      bodyEl.innerHTML = entry.answer;
    } else {
      return;
    }

    openTrigger?.setAttribute('aria-expanded', 'false');
    openTrigger = trigger;
    trigger.setAttribute('aria-expanded', 'true');

    root.hidden = false;
    if (!prefersReducedMotion()) {
      root.classList.remove('pop-in');
      void root.offsetWidth;
      root.classList.add('pop-in');
    }
    place(trigger);
  };

  const triggerSel = '.microconcept, [data-pop-question]';

  on(document, 'click', (ev: MouseEvent) => {
    const t = (ev.target as HTMLElement | null)?.closest<HTMLElement>(triggerSel);
    if (t) {
      ev.preventDefault();
      if (openTrigger === t) close(true);
      else open(t);
      return;
    }
    if (!(ev.target as HTMLElement | null)?.closest('#pop-root')) close();
  });

  // Hover en escritorio solo para microconceptos.
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (canHover) {
    on(document, 'mouseover', (ev: MouseEvent) => {
      const t = (ev.target as HTMLElement | null)?.closest<HTMLElement>('.microconcept');
      if (!t) return;
      window.clearTimeout(hoverTimer);
      hoverTimer = window.setTimeout(() => open(t), 140);
    });
    on(document, 'mouseout', (ev: MouseEvent) => {
      const from = (ev.target as HTMLElement | null)?.closest('.microconcept');
      const to = (ev.relatedTarget as HTMLElement | null)?.closest('.microconcept, #pop-root');
      if (from && !to) {
        window.clearTimeout(hoverTimer);
        hoverTimer = window.setTimeout(() => close(), 200);
      }
    });
    on(root, 'mouseleave', () => {
      hoverTimer = window.setTimeout(() => close(), 200);
    });
    on(root, 'mouseenter', () => window.clearTimeout(hoverTimer));
  }

  on(document, 'keydown', (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && !root.hidden) {
      ev.stopPropagation();
      close(true);
    }
  });

  on(window, 'scroll', () => close(), { passive: true } as AddEventListenerOptions);
  on(window, 'resize', () => close());
  on(root, 'click', (ev: MouseEvent) => {
    if ((ev.target as HTMLElement).closest('[data-pop-close]')) close();
  });
}

/* ────────────────────────────────────────────────────────────────
   2. Lightbox de evidencias (imágenes con zoom)
   ──────────────────────────────────────────────────────────────── */

function initLightbox(): void {
  const lb = document.getElementById('lightbox');
  if (!lb) return;

  const img = lb.querySelector<HTMLImageElement>('[data-lb-img]');
  const cap = lb.querySelector<HTMLElement>('[data-lb-cap]');
  const dl = lb.querySelector<HTMLAnchorElement>('[data-lb-download]');
  if (!img || !cap || !dl) return;

  let lastTrigger: HTMLElement | null = null;
  let zoomed = false;

  const setZoom = (v: boolean): void => {
    zoomed = v;
    img.classList.toggle('scale-[1.85]', v);
    img.classList.toggle('cursor-zoom-out', v);
    img.classList.toggle('cursor-zoom-in', !v);
  };

  const close = (): void => {
    lb.hidden = true;
    document.documentElement.style.overflow = '';
    setZoom(false);
    img.src = '';
    lastTrigger?.focus();
    lastTrigger = null;
  };

  const open = (src: string, caption: string, trigger: HTMLElement): void => {
    lastTrigger = trigger;
    img.src = src;
    img.alt = caption;
    cap.textContent = caption;
    dl.href = src;
    dl.setAttribute('download', src.split('/').pop() || 'evidencia');
    setZoom(false);
    lb.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    lb.querySelector<HTMLButtonElement>('[data-lb-close]')?.focus();
  };

  on(document, 'click', (ev: MouseEvent) => {
    const t = (ev.target as HTMLElement | null)?.closest<HTMLElement>('[data-lightbox]');
    if (!t) return;
    ev.preventDefault();
    open(t.dataset.lightbox!, t.dataset.lightboxCaption || 'Evidencia', t);
  });

  on(lb, 'click', (ev: MouseEvent) => {
    const target = ev.target as HTMLElement;
    if (target.closest('[data-lb-download]')) return;
    if (target.closest('[data-lb-img]')) {
      setZoom(!zoomed);
      return;
    }
    if (target.closest('[data-lb-close]') || target === lb || target.dataset.lbBackdrop !== undefined) close();
  });

  on(document, 'keydown', (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && !lb.hidden) {
      ev.stopPropagation();
      close();
    }
  });
}

/* ────────────────────────────────────────────────────────────────
   3. Hoja de Índice (bloques · capítulos · subsecciones)
   ──────────────────────────────────────────────────────────────── */

function initIndexSheet(): void {
  const sheet = document.getElementById('index-sheet');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-index-open]');
  if (!sheet || !openBtn) return;

  const close = (): void => {
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.documentElement.style.overflow = '';
    openBtn.focus();
  };

  const open = (): void => {
    sheet.hidden = false;
    document.documentElement.style.overflow = 'hidden';
  };

  on(openBtn, 'click', () => (sheet.hidden ? open() : close()));
  on(sheet, 'click', (ev: MouseEvent) => {
    const t = ev.target as HTMLElement;
    if (t.closest('[data-index-close]') || t.dataset.indexBackdrop !== undefined) close();
  });
  on(document, 'keydown', (ev: KeyboardEvent) => {
    if (ev.key === 'Escape' && !sheet.hidden) {
      ev.stopPropagation();
      close();
    }
  });
}

/* ────────────────────────────────────────────────────────────────
   4. Navegación secuencial entre subsecciones (teclas ← / →)
   ──────────────────────────────────────────────────────────────── */

function isTypingTarget(el: EventTarget | null): boolean {
  const n = el as HTMLElement | null;
  if (!n) return false;
  const tag = n.tagName;
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || n.isContentEditable;
}

function initSectionKeys(): void {
  const prev = document.querySelector<HTMLAnchorElement>('[data-nav-prev]');
  const next = document.querySelector<HTMLAnchorElement>('[data-nav-next]');
  if (!prev && !next) return;

  on(document, 'keydown', (ev: KeyboardEvent) => {
    if (ev.metaKey || ev.ctrlKey || ev.altKey || ev.shiftKey) return;
    if (isTypingTarget(ev.target)) return;
    if (overlayOpen()) return;

    if (ev.key === 'ArrowLeft' && prev) prev.click();
    else if (ev.key === 'ArrowRight' && next) next.click();
  });
}

/* ────────────────────────────────────────────────────────────────
   5. Tour guiado de Toallín + botón flotante (FAB)
   ──────────────────────────────────────────────────────────────── */

function initTour(): void {
  const tour = document.getElementById('toallin-tour');
  const fab = document.getElementById('toallin-fab');
  if (!tour) return;

  const steps = Array.from(tour.querySelectorAll<HTMLElement>('[data-step]'));
  const total = steps.length;
  if (!total) return;

  const bubble = tour.querySelector<HTMLElement>('[data-tour-bubble]');
  const btnPrev = tour.querySelector<HTMLButtonElement>('[data-tour-prev]');
  const btnNext = tour.querySelector<HTMLButtonElement>('[data-tour-next]');
  const btnSkip = tour.querySelector<HTMLButtonElement>('[data-tour-skip]');
  const progress = tour.querySelector<HTMLElement>('[data-tour-progress]');
  const spot = tour.querySelector<HTMLElement>('[data-tour-spotlight]');
  if (!bubble || !btnPrev || !btnNext || !progress) return;

  let i = 0;

  /** Restaura la posición por defecto del globo (abajo, centrado). */
  const resetBubblePosition = (): void => {
    bubble.style.top = '';
    bubble.style.left = '';
    bubble.style.right = '';
    bubble.style.bottom = '';
    bubble.style.transform = '';
    // La clase `-translate-x-1/2` de Tailwind v4 usa la propiedad CSS
    // `translate` (no `transform`); hay que limpiarla aparte o el globo
    // queda desplazado medio ancho hacia la izquierda sin que se note en
    // `transform`.
    bubble.style.translate = '';
  };

  /**
   * Coloca el globo cerca del elemento señalado sin que se salga nunca de
   * la pantalla. En vez de centrarlo sobre el objetivo (lo que lo empuja
   * fuera del borde izquierdo cuando el objetivo ya está a la izquierda,
   * como la columna de preguntas clave), lo ancla al lado derecho de la
   * ventana y solo ajusta su altura para quedar a la par del objetivo.
   */
  const positionBubble = (el: HTMLElement | null): void => {
    if (!el) {
      resetBubblePosition();
      return;
    }

    const margin = 16;
    const bw = bubble.offsetWidth;
    const bh = bubble.offsetHeight;

    // En pantallas angostas no hay espacio para anclar a la derecha:
    // se mantiene la posición por defecto (hoja inferior a todo el ancho).
    if (window.innerWidth < 640 || bw > window.innerWidth - margin * 2) {
      resetBubblePosition();
      return;
    }

    const r = el.getBoundingClientRect();
    let top = r.top + r.height / 2 - bh / 2;
    top = Math.max(margin, Math.min(top, window.innerHeight - bh - margin));

    // Se calcula el `left` en píxeles directamente (en vez de usar `right`)
    // para no depender de cómo cada motor resuelve `left:auto` + `right` +
    // un ancho ya fijado por una clase Tailwind — ese cálculo puede quedar
    // sobre-restringido y el navegador termina ignorando `right`.
    const left = Math.max(margin, window.innerWidth - margin - bw);

    bubble.style.right = 'auto';
    bubble.style.left = `${Math.round(left)}px`;
    bubble.style.top = `${Math.round(top)}px`;
    bubble.style.bottom = 'auto';
    bubble.style.transform = 'none';
    bubble.style.translate = '0';
  };

  const highlight = (sel: string | undefined): void => {
    document.querySelectorAll('[data-tour-active]').forEach((n) => n.removeAttribute('data-tour-active'));
    const el = sel ? document.querySelector<HTMLElement>(sel) : null;
    if (!el) {
      if (spot) spot.hidden = true;
      positionBubble(null);
      return;
    }
    el.setAttribute('data-tour-active', '');
    if (spot) {
      const r = el.getBoundingClientRect();
      const pad = 8;
      spot.hidden = false;
      spot.style.left = `${r.left - pad}px`;
      spot.style.top = `${r.top - pad}px`;
      spot.style.width = `${r.width + pad * 2}px`;
      spot.style.height = `${r.height + pad * 2}px`;
    }
    positionBubble(el);
  };

  const render = (): void => {
    steps.forEach((s, idx) => {
      s.hidden = idx !== i;
    });
    progress.textContent = `Paso ${i + 1} / ${total}`;
    btnPrev.disabled = i === 0;
    btnNext.textContent = i === total - 1 ? '¡Entendido!' : 'Siguiente';
    highlight(steps[i]?.dataset.target);
    bubble.focus();
  };

  const open = (): void => {
    i = 0;
    tour.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    render();
  };

  const close = (): void => {
    tour.hidden = true;
    document.documentElement.style.overflow = '';
    document.querySelectorAll('[data-tour-active]').forEach((n) => n.removeAttribute('data-tour-active'));
    fab?.focus();
  };

  on(btnNext, 'click', () => {
    if (i === total - 1) close();
    else {
      i++;
      render();
    }
  });
  on(btnPrev, 'click', () => {
    if (i > 0) {
      i--;
      render();
    }
  });
  if (btnSkip) on(btnSkip, 'click', () => close());
  if (fab) on(fab, 'click', () => open());

  on(tour, 'click', (ev: MouseEvent) => {
    if ((ev.target as HTMLElement).dataset.tourBackdrop !== undefined) close();
  });

  on(document, 'keydown', (ev: KeyboardEvent) => {
    if (tour.hidden) return;
    if (ev.key === 'Escape') {
      ev.stopPropagation();
      close();
    } else if (ev.key === 'ArrowRight') {
      ev.preventDefault();
      btnNext.click();
    } else if (ev.key === 'ArrowLeft') {
      ev.preventDefault();
      if (!btnPrev.disabled) btnPrev.click();
    }
  });

  on(window, 'resize', () => {
    if (!tour.hidden) highlight(steps[i]?.dataset.target);
  });
}

/* ────────────────────────────────────────────────────────────────
   6. Comparador lado a lado (pestañas en móvil)
   ──────────────────────────────────────────────────────────────── */

function initComparators(): void {
  for (const cmp of document.querySelectorAll<HTMLElement>('[data-comparator]')) {
    const tabs = Array.from(cmp.querySelectorAll<HTMLButtonElement>('[data-cmp-tab]'));
    const panels = Array.from(cmp.querySelectorAll<HTMLElement>('[data-cmp-panel]'));

    const select = (n: number): void => {
      tabs.forEach((t, idx) => t.setAttribute('aria-selected', String(idx === n)));
      panels.forEach((p, idx) => p.classList.toggle('max-lg:hidden', idx !== n));
    };

    tabs.forEach((t, idx) => on(t, 'click', () => select(idx)));
  }
}

/* ────────────────────────────────────────────────────────────────
   7. Tabla filtrable por operador
   ──────────────────────────────────────────────────────────────── */

function initFilterTables(): void {
  for (const ft of document.querySelectorAll<HTMLElement>('[data-filtertable]')) {
    const buttons = Array.from(ft.querySelectorAll<HTMLButtonElement>('[data-ft-filter]'));
    const rows = Array.from(ft.querySelectorAll<HTMLTableRowElement>('tbody tr[data-ft-key]'));
    const count = ft.querySelector<HTMLElement>('[data-ft-count]');

    const apply = (key: string): void => {
      let shown = 0;
      for (const r of rows) {
        const match = key === '*' || r.dataset.ftKey === key;
        r.hidden = !match;
        if (match) shown++;
      }
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.ftFilter === key)));
      if (count) count.textContent = `Mostrando ${shown} de ${rows.length} sentencias.`;
    };

    buttons.forEach((b) => on(b, 'click', () => apply(b.dataset.ftFilter!)));
  }
}

/* ────────────────────────────────────────────────────────────────
   8. Reproductor de video con mute sincronizado por `volumechange`
   ──────────────────────────────────────────────────────────────── */

function initVideo(): void {
  const video = document.querySelector<HTMLVideoElement>('[data-final-video]');
  const btn = document.querySelector<HTMLButtonElement>('[data-mute-toggle]');
  if (!video || !btn) return;

  const label = btn.querySelector<HTMLElement>('[data-mute-label]');
  const icon = btn.querySelector<HTMLElement>('[data-mute-icon]');

  const sync = (): void => {
    const muted = video.muted || video.volume === 0;
    btn.setAttribute('aria-pressed', String(muted));
    if (label) label.textContent = muted ? 'Activar sonido' : 'Silenciar';
    if (icon) icon.textContent = muted ? '🔇' : '🔊';
  };

  on(btn, 'click', () => {
    video.muted = !video.muted;
    if (!video.muted && video.volume === 0) video.volume = 1;
  });

  // Fuente de verdad: el propio elemento <video>.
  on(video, 'volumechange', sync);
  sync();
}

/* ────────────────────────────────────────────────────────────────
   9. Modo claro / oscuro (persistido en localStorage)
   ──────────────────────────────────────────────────────────────── */

function initTheme(): void {
  const btn = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!btn) return;

  const sun = btn.querySelector<HTMLElement>('[data-icon-sun]');
  const moon = btn.querySelector<HTMLElement>('[data-icon-moon]');

  const apply = (theme: 'light' | 'dark'): void => {
    document.documentElement.setAttribute('data-theme', theme);
    if (sun) sun.style.display = theme === 'dark' ? 'none' : '';
    if (moon) moon.style.display = theme === 'dark' ? '' : 'none';
    btn.setAttribute('aria-pressed', String(theme === 'dark'));
    btn.setAttribute('aria-label', theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  };

  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  apply(current);

  on(btn, 'click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try {
      localStorage.setItem(STORE_THEME, next);
    } catch {
      /* almacenamiento no disponible (modo privado); el cambio sigue aplicando para esta vista */
    }
    apply(next);
  });
}

/* ────────────────────────────────────────────────────────────────
   Arranque
   ──────────────────────────────────────────────────────────────── */

function boot(): void {
  for (const c of cleanups) c();
  cleanups = [];

  initTheme();
  initPopups();
  initLightbox();
  initIndexSheet();
  initSectionKeys();
  initTour();
  initComparators();
  initFilterTables();
  initVideo();
}

document.addEventListener('astro:page-load', boot);

// Respaldo si el enrutador de vistas no está activo en esta página.
if (document.readyState !== 'loading') {
  if (!(window as any).__bd1Booted) {
    (window as any).__bd1Booted = true;
    queueMicrotask(() => {
      if (!cleanups.length) boot();
    });
  }
}
