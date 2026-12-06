/**
 * Modo apresentador (janela separada, ?mode=presenter).
 * Mostra slide atual e próximo, notas, cronômetro manual, tempo planejado acumulado,
 * seção e controles. Sincroniza com a apresentação via sync.js.
 * Limites: 25 min (meta) e 30 min (máximo).
 */
import { h, formatClock, blurOnPointer } from './dom.js';
import { TRACKS, TRACK_LABEL, plannedElapsed, PLANNED_TOTAL } from './registry.js';
import { renderSlide, applyStep } from './render.js';
import { createSync } from './sync.js';
import { TARGET_MIN, MAX_MIN } from '../slides/plan.js';

const TIMER_KEY = 'tcc-defesa-deck:timer';

export function createPresenter(root) {
  document.documentElement.classList.add('presenter-mode');
  document.title = 'Apresentador · Defesa TCC';
  const state = { track: 'main', index: 0, step: 0, total: 0, connected: false };

  // cronômetro manual persistido (sobrevive a recarregar a janela)
  const timer = loadTimer();
  function loadTimer() {
    try {
      const t = JSON.parse(localStorage.getItem(TIMER_KEY) || 'null');
      if (t && typeof t.acc === 'number') return t;
    } catch {
      /* ignora */
    }
    return { acc: 0, startedAt: null };
  }
  function saveTimer() {
    try {
      localStorage.setItem(TIMER_KEY, JSON.stringify(timer));
    } catch {
      /* ignora */
    }
  }
  const elapsed = () => timer.acc + (timer.startedAt ? Date.now() - timer.startedAt : 0);

  // ---------- layout ----------
  const curBox = h('div', { class: 'pv__screen pv__screen--current' });
  const nextBox = h('div', { class: 'pv__screen pv__screen--next' });
  const curMeta = h('div', { class: 'pv__meta' });
  const nextMeta = h('div', { class: 'pv__meta pv__meta--next' });
  const notes = h('div', { class: 'pv__notes', tabindex: '0' });
  const clock = h('div', { class: 'pv__clock t-num' }, '00:00');
  const planned = h('div', { class: 'pv__planned' });
  const bar = h('div', { class: 'pv__bar' }, h('div', { class: 'pv__bar-fill' }), h('i', { class: 'pv__bar-mark pv__bar-mark--target' }), h('i', { class: 'pv__bar-mark pv__bar-mark--max' }));
  const status = h('div', { class: 'pv__status' });
  const section = h('div', { class: 'pv__section' });

  const btn = (label, fn, cls = '') => {
    const b = h('button', { type: 'button', class: cls }, label);
    b.addEventListener('click', fn);
    blurOnPointer(b);
    return b;
  };
  const startBtn = btn('Iniciar', toggleTimer, 'is-primary');
  const controls = h(
    'div',
    { class: 'pv__controls' },
    btn('◀ Anterior', () => send('prev')),
    btn('Próximo ▶', () => send('next'), 'is-primary'),
    btn('Tela preta', () => sync.send({ type: 'command', action: 'black' })),
  );
  const timerControls = h('div', { class: 'pv__timer-controls' }, startBtn, btn('Zerar', resetTimer));

  root.append(
    h(
      'div',
      { class: 'pv' },
      h('header', { class: 'pv__head' }, section, status),
      h('div', { class: 'pv__current' }, curBox, curMeta),
      h('aside', { class: 'pv__aside' }, h('div', { class: 'pv__timer' }, clock, timerControls, bar, planned), h('div', { class: 'pv__next' }, h('p', { class: 'pv__label' }, 'Próximo'), nextBox, nextMeta)),
      h('section', { class: 'pv__notes-wrap' }, h('p', { class: 'pv__label' }, 'Notas'), notes),
      h('footer', { class: 'pv__foot' }, controls, h('p', { class: 'pv__hint' }, '→ / ← navegam · Espaço avança · T inicia/pausa · R zera · B tela preta')),
    ),
  );
  bar.style.setProperty('--target', `${(TARGET_MIN / MAX_MIN) * 100}%`);

  // ---------- sincronização ----------
  const sync = createSync((msg) => {
    if (msg.type === 'state') {
      state.connected = true;
      Object.assign(state, { track: msg.track, index: msg.index, step: msg.step, total: msg.total });
      render();
    } else if (msg.type === 'black') {
      root.classList.toggle('is-black', !!msg.value);
    }
  });
  const send = (action, extra = {}) => sync.send({ type: 'command', action, ...extra });
  sync.send({ type: 'hello' });
  setInterval(() => !state.connected && sync.send({ type: 'hello' }), 1500);

  // ---------- renderização ----------
  let lastKey = '';
  let curSlideEl = null;
  function render() {
    const list = TRACKS[state.track];
    const slide = list[state.index];
    const key = `${state.track}:${state.index}`;
    if (key !== lastKey) {
      lastKey = key;
      curSlideEl = mountThumb(curBox, slide);
      const nxt = list[state.index + 1];
      if (nxt) {
        const n = mountThumb(nextBox, nxt);
        applyStep(n, nxt, 0, { instant: true });
        nextMeta.textContent = `${nxt.label} · ${nxt.title}`;
      } else {
        nextBox.replaceChildren(h('p', { class: 'pv__end' }, state.track === 'main' ? 'Fim da apresentação principal' : 'Fim da trilha'));
        nextMeta.textContent = '';
      }
      if (slide.notes === null) notes.replaceChildren(h('p', { class: 'pv__nonotes' }, 'As notas do apresentador não fazem parte desta versão: são mantidas apenas na cópia local de defesa.'));
      else notes.replaceChildren(...String(slide.notes || 'Sem notas para este slide.').split('\n').map((l) => h('p', {}, l)));
      section.replaceChildren(
        h('span', { class: 'pv__track' }, TRACK_LABEL[state.track]),
        state.track === 'main' ? h('span', {}, `${slide.part} · ${slide.partTitle}`) : null,
      );
    }
    if (curSlideEl) applyStep(curSlideEl, slide, state.step, { instant: true });
    curMeta.replaceChildren(
      h('b', {}, `${slide.label} · ${slide.title}`),
      h('span', {}, state.total ? `passo ${state.step}/${state.total}` : 'sem passos'),
      h('span', { class: 'status-dot', 'data-status': slide.status }),
      h('span', {}, { final: 'final', prototype: 'prévia', pending: 'pendente' }[slide.status] || slide.status),
    );
    status.textContent = state.connected ? 'Sincronizado' : 'Aguardando a janela da apresentação…';
    status.classList.toggle('is-ok', state.connected);
    tick();
  }

  function mountThumb(box, slide) {
    box.replaceChildren();
    const el = renderSlide(slide, { mode: 'presenter' });
    box.append(el);
    const fit = () => {
      const s = box.clientWidth / 1920;
      el.style.transform = `scale(${s})`;
    };
    fit();
    new ResizeObserver(fit).observe(box);
    return el;
  }

  // ---------- cronômetro ----------
  function toggleTimer() {
    if (timer.startedAt) {
      timer.acc += Date.now() - timer.startedAt;
      timer.startedAt = null;
    } else timer.startedAt = Date.now();
    saveTimer();
    tick();
  }
  function resetTimer() {
    timer.acc = 0;
    timer.startedAt = null;
    saveTimer();
    tick();
  }
  function tick() {
    const ms = elapsed();
    const min = ms / 60000;
    clock.textContent = formatClock(ms);
    startBtn.textContent = timer.startedAt ? 'Pausar' : ms ? 'Retomar' : 'Iniciar';
    root.classList.toggle('is-over-target', min >= TARGET_MIN && min < MAX_MIN);
    root.classList.toggle('is-over-max', min >= MAX_MIN);
    bar.querySelector('.pv__bar-fill').style.width = `${Math.min(100, (min / MAX_MIN) * 100)}%`;
    if (state.track === 'main') {
      const plan = plannedElapsed(state.index);
      const diff = ms / 1000 - plan;
      planned.replaceChildren(
        h('span', {}, `Planejado até aqui: ${formatClock(plan * 1000)} de ${formatClock(PLANNED_TOTAL * 1000)}`),
        ms ? h('span', { class: diff > 30 ? 'is-late' : diff < -30 ? 'is-early' : '' }, diff >= 0 ? `+${formatClock(diff * 1000)}` : `−${formatClock(-diff * 1000)}`) : null,
        h('span', {}, `Meta ${TARGET_MIN} min · máximo ${MAX_MIN} min`),
      );
    } else planned.replaceChildren(h('span', {}, `Fora da trilha principal · meta ${TARGET_MIN} min · máximo ${MAX_MIN} min`));
  }
  setInterval(tick, 500);

  // ---------- teclado ----------
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' '].includes(k)) {
      e.preventDefault();
      send('next', { shift: e.shiftKey });
    } else if (['ArrowLeft', 'PageUp'].includes(k)) {
      e.preventDefault();
      send('prev', { shift: e.shiftKey });
    } else if (k === 't' || k === 'T') toggleTimer();
    else if (k === 'r' || k === 'R') resetTimer();
    else if (k === 'b' || k === 'B' || k === '.') sync.send({ type: 'command', action: 'black' });
    else if (k === 'Home') send('go', { track: state.track, index: 0 });
    else if (k === 'End') send('go', { track: state.track, index: TRACKS[state.track].length - 1 });
  });

  render();
}
