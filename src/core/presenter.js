/**
 * Modo apresentador (janela separada, ?mode=presenter).
 * Mostra slide atual e próximo, notas, cronômetro manual, tempo planejado acumulado,
 * seção e controles. Sincroniza com a apresentação via sync.js.
 * Meta da versão de defesa: 20 min (versão completa: 25 min); máximo 30 min. Sem avanço automático
 * e sem interrupção ao atingir a meta: os tempos servem só de referência.
 */
import { h, formatClock, blurOnPointer } from './dom.js';
import { TRACKS, TRACK_LABEL, plannedElapsed, PLANNED_TOTAL, TARGET_MIN, MAX_MIN, VERSION } from './registry.js';
import { renderSlide, applyStep } from './render.js';
import { createSync } from './sync.js';
import { versionHref } from './flags.js';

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
      h('footer', { class: 'pv__foot' }, controls, h('p', { class: 'pv__hint' }, '→ / ← navegam · Espaço avança · T inicia/pausa · R zera · B tela preta · diferença: 0 enquanto o tempo real estiver dentro da janela prevista do slide')),
    ),
  );
  bar.style.setProperty('--target', `${(TARGET_MIN / MAX_MIN) * 100}%`);

  // ---------- sincronização ----------
  const sync = createSync((msg) => {
    if (msg.type === 'state') {
      // a apresentação mudou de versão (defesa ↔ completa): o apresentador acompanha
      if (msg.version && msg.version !== VERSION) {
        const url = new URL(versionHref(msg.version, ''));
        url.searchParams.set('mode', 'presenter');
        location.replace(url.toString());
        return;
      }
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
  // tempo neste slide: conta a partir da entrada no slide atual da trilha principal
  let slideKey = '';
  let slideStart = 0;
  function tick() {
    const ms = elapsed();
    const min = ms / 60000;
    clock.textContent = formatClock(ms);
    startBtn.textContent = timer.startedAt ? 'Pausar' : ms ? 'Retomar' : 'Iniciar';
    root.classList.toggle('is-over-target', min >= TARGET_MIN && min < MAX_MIN);
    root.classList.toggle('is-over-max', min >= MAX_MIN);
    bar.querySelector('.pv__bar-fill').style.width = `${Math.min(100, (min / MAX_MIN) * 100)}%`;
    const key = `${state.track}:${state.index}`;
    if (key !== slideKey) {
      slideKey = key;
      slideStart = ms;
    }
    const sec = ms / 1000;
    const remaining = TARGET_MIN * 60 - sec;
    const left = h('div', { class: 'pv__row' }, h('dt', {}, remaining >= 0 ? `Restante até ${TARGET_MIN} min` : `Além de ${TARGET_MIN} min`), h('dd', { class: remaining < 0 ? 'is-late' : '' }, formatClock(Math.abs(remaining) * 1000)));
    if (state.track === 'main') {
      const slide = TRACKS.main[state.index];
      const dur = slide.duration || 0;
      const start = plannedElapsed(state.index);
      const end = start + dur;
      const onSlide = (ms - slideStart) / 1000;
      const over = !!ms && onSlide > dur;
      // diferença real − previsto: 0 dentro da janela prevista do slide; antes dela, adiantado; depois, atrasado
      const diff = sec < start ? sec - start : sec > end ? sec - end : 0;
      const sign = (d) => (d > 0 ? '+' : d < 0 ? '−' : '') + formatClock(Math.abs(d) * 1000);
      curBox.classList.toggle('is-over', over);
      planned.replaceChildren(
        h('dl', { class: 'pv__rows' },
          h('div', { class: `pv__row${over ? ' is-over' : ''}` }, h('dt', {}, 'Neste slide'), h('dd', {}, `${formatClock(onSlide * 1000)} de ${formatClock(dur * 1000)}`, over ? h('span', { class: 'pv__over' }, ' acima do previsto') : null)),
          h('div', { class: 'pv__row' }, h('dt', {}, 'Previsto acumulado'), h('dd', {}, `${formatClock(start * 1000)} → ${formatClock(end * 1000)} de ${formatClock(PLANNED_TOTAL * 1000)}`)),
          h('div', { class: 'pv__row' }, h('dt', {}, 'Diferença'), h('dd', { class: !ms ? '' : diff > 30 ? 'is-late' : diff < -30 ? 'is-early' : '' }, ms ? (diff === 0 ? 'no previsto' : `${sign(diff)} ${diff > 0 ? 'atrasado' : 'adiantado'}`) : '·')),
          left,
        ),
        h('p', { class: 'pv__goal' }, `Meta ${TARGET_MIN} min · máximo ${MAX_MIN} min${VERSION === 'complete' ? ' · versão completa' : VERSION === 'defense' ? ' · versão de 20 min' : VERSION === 'final' ? ' · versão consolidada' : VERSION === 'definitive' ? ' · apresentação definitiva' : ''}`),
      );
    } else {
      curBox.classList.remove('is-over');
      planned.replaceChildren(h('dl', { class: 'pv__rows' }, left), h('p', { class: 'pv__goal' }, `Fora da trilha principal · meta ${TARGET_MIN} min · máximo ${MAX_MIN} min`));
    }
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
