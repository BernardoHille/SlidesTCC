/** Visão geral (tecla G): miniaturas da trilha atual, navegáveis por teclado e mouse. */
import { h } from './dom.js';
import { TRACKS, TRACK_LABEL } from './registry.js';
import { renderSlide, applyStep } from './render.js';
import { LAB_ENABLED } from './flags.js';

const COLS = 6;

export function createOverview({ onPick }) {
  const el = h('div', { class: 'overlay overview', hidden: true, role: 'dialog', 'aria-label': 'Visão geral' });
  let track = 'main';
  let sel = 0;
  let items = [];

  const tabs = h('div', { class: 'overview__tabs' });
  // abas: apresentação e apêndice (laboratório só com flags.js); o percurso em imagens aparece só quando aberto nele
  for (const t of Object.keys(TRACKS).filter((x) => x === 'main' || x === 'appendix' || (x === 'lab' && LAB_ENABLED))) {
    const b = h('button', { type: 'button', 'data-track': t }, TRACK_LABEL[t]);
    b.addEventListener('click', () => {
      build(t, 0);
      b.blur();
    });
    tabs.append(b);
  }
  const grid = h('div', { class: 'overview__grid' });
  el.append(
    h('div', { class: 'overview__head' }, h('p', { class: 't-label', style: { color: '#c9cfc4' } }, 'Visão geral · Enter abre · Esc fecha'), tabs),
    grid,
  );

  function build(t, current) {
    track = t;
    sel = current;
    tabs.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.track === t)));
    grid.replaceChildren();
    items = TRACKS[t].map((slide, i) => {
      const thumb = h('div', { class: 'overview__thumb' });
      const s = renderSlide(slide, { mode: 'thumb' });
      applyStep(s, slide, s.__steps, { instant: true });
      thumb.append(s);
      const item = h(
        'button',
        { type: 'button', class: `overview__item ${i === current ? 'is-current' : ''}`, 'aria-label': `${slide.label} ${slide.title}` },
        thumb,
        h('div', { class: 'overview__meta' }, h('span', { class: 'status-dot', 'data-status': slide.status, title: slide.status }), h('b', {}, slide.label), h('span', {}, slide.title)),
      );
      item.addEventListener('click', () => onPick(t, i));
      grid.append(item);
      return { item, thumb, s };
    });
    requestAnimationFrame(scaleThumbs);
  }

  function scaleThumbs() {
    for (const { thumb, s } of items) {
      const w = thumb.clientWidth;
      if (w) s.style.transform = `scale(${w / 1920})`;
    }
    items[sel] && items[sel].item.focus({ preventScroll: true });
  }

  function move(d) {
    sel = Math.max(0, Math.min(items.length - 1, sel + d));
    items[sel].item.focus({ preventScroll: true });
  }

  return {
    el,
    isOpen: () => !el.hidden,
    open(t, i) {
      el.hidden = false;
      build(t, i);
    },
    close() {
      el.hidden = true;
      grid.replaceChildren();
      items = [];
    },
    handleKey(e) {
      const map = { ArrowRight: 1, ArrowLeft: -1, ArrowDown: COLS, ArrowUp: -COLS };
      if (map[e.key] != null) {
        e.preventDefault();
        sel = items.findIndex((x) => x.item === document.activeElement);
        if (sel < 0) sel = 0;
        move(map[e.key]);
        return true;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const i = items.findIndex((x) => x.item === document.activeElement);
        onPick(track, i >= 0 ? i : sel);
        return true;
      }
      return false;
    },
  };
}
