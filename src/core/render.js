/**
 * Renderização de um slide em um elemento <section> independente.
 * Usada pela apresentação, pela visão geral, pelo apresentador e pela impressão.
 */
import { h, pad2 } from './dom.js';
import { TRACKS, TRACK_LABEL } from './registry.js';

export function countSteps(el, slide) {
  if (typeof slide.steps === 'number') return slide.steps;
  let max = 0;
  el.querySelectorAll('[data-step]').forEach((n) => {
    max = Math.max(max, Number(n.dataset.step) || 0, Number(n.dataset.stepUntil) || 0);
  });
  return max;
}

/**
 * @param slide  descritor do registro
 * @param opts   { mode: 'live' | 'thumb' | 'print' | 'presenter' }
 */
export function renderSlide(slide, opts = {}) {
  const mode = opts.mode || 'live';
  const ctx = { mode, print: mode === 'print', live: mode === 'live', slide };
  const section = h('section', {
    class: `slide slide--${slide.track} ${mode === 'print' ? 'is-print' : ''}`,
    'data-theme': slide.theme || 'light',
    'data-slide': slide.id,
    'data-status': slide.status,
    'aria-roledescription': 'slide',
    'aria-label': `${slide.label} · ${slide.title}`,
  });
  const body = h('div', { class: 'slide__body' });
  const content = slide.render(ctx);
  if (content) body.append(content);
  section.append(body);
  if (slide.chrome !== false) section.append(renderChrome(slide));
  section.__ctx = ctx;
  section.__steps = countSteps(section, slide);
  return section;
}

function renderChrome(slide) {
  const list = TRACKS[slide.track];
  let num;
  if (slide.track === 'main') num = h('span', { class: 'chrome__number' }, h('b', {}, pad2(slide.index + 1)), ` / ${pad2(list.length)}`);
  else if (slide.track === 'appendix') num = h('span', { class: 'chrome__number' }, h('b', {}, slide.label), ` · ${TRACK_LABEL.appendix}`);
  else if (slide.track === 'contingency') num = h('span', { class: 'chrome__number' }, h('b', {}, pad2(slide.index + 1)), ` / ${pad2(list.length)}`);
  else num = h('span', { class: 'chrome__number' }, h('b', {}, `Prévia ${slide.label}`), ` · não final`);

  const chrome = h(
    'footer',
    { class: 'chrome' },
    h(
      'span',
      { class: 'chrome__section' },
      slide.track === 'main' ? h('span', { class: 'chrome__part' }, slide.part) : h('span', { class: 'chrome__track' }, { lab: 'Laboratório visual', contingency: 'Percurso em imagens' }[slide.track] || TRACK_LABEL.appendix),
      h('span', {}, slide.track === 'main' ? slide.partTitle : slide.track === 'contingency' ? 'Registros da experiência documentados no TCC' : slide.title),
    ),
    num,
  );
  const wrap = h('div', { class: 'slide__chrome' }, chrome);
  if (slide.track === 'main') wrap.append(renderProgress(slide));
  return wrap;
}

/** Faixa de progresso em camadas (uma por parte), lembrando horizontes do solo. */
function renderProgress(slide) {
  const list = TRACKS.main;
  const parts = [];
  for (const s of list) {
    const last = parts[parts.length - 1];
    if (!last || last.part !== s.part) parts.push({ part: s.part, items: [s] });
    else last.items.push(s);
  }
  const bar = h('div', { class: 'progress', 'aria-hidden': 'true' });
  for (const p of parts) {
    const done = p.items.filter((s) => s.index <= slide.index).length;
    const el = h('div', {
      class: `progress__part ${p.part === slide.part ? 'is-current' : ''}`,
      style: { flex: String(p.items.length) },
    });
    el.append(h('div', { class: 'progress__fill', style: { width: `${(done / p.items.length) * 100}%` } }));
    bar.append(el);
  }
  return bar;
}

/** Aplica o estado de passos a um slide renderizado. */
export function applyStep(section, slide, step, { instant = false } = {}) {
  const total = section.__steps || 0;
  const s = Math.max(0, Math.min(step, total));
  section.classList.toggle('is-instant', instant);
  section.querySelectorAll('[data-step]').forEach((n) => {
    // data-step-until (opcional): o elemento sai de cena depois desse passo → estados exclusivos
    const until = n.dataset.stepUntil != null ? Number(n.dataset.stepUntil) : Infinity;
    const from = Number(n.dataset.step) || 0;
    n.classList.toggle('is-shown', from <= s && s <= until);
  });
  if (slide.onStep) slide.onStep(s, section, section.__ctx);
  if (instant) requestAnimationFrame(() => requestAnimationFrame(() => section.classList.remove('is-instant')));
  section.dataset.step = String(s);
  return s;
}
