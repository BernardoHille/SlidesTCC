/**
 * Controlador da apresentação: estado (trilha, slide, passo), teclado, hash,
 * cromo auto-oculto, sobreposições e sincronização com o apresentador.
 */
import { h, pad2 } from './dom.js';
import { TRACKS, findByHash } from './registry.js';
import { renderSlide, applyStep } from './render.js';
import { mountStage } from './stage.js';
import { createSync } from './sync.js';
import { createOverview } from './overview.js';
import { icons } from './icons.js';
import { createAppendixIndex } from './appendix-index.js';
import { LAB_ENABLED, VERSION, versionHref } from './flags.js';

export function createDeck(root) {
  const viewport = h('div', { class: 'viewport' });
  const stage = h('div', { class: 'stage', role: 'region', 'aria-live': 'polite' });
  viewport.append(stage);
  root.append(viewport);
  mountStage(viewport, stage);

  const state = { track: 'main', index: 0, step: 0, total: 0 };
  const memory = { main: 0, appendix: 0, lab: 0, contingency: 0 };
  let current = null; // { slide, el, cleanup }
  let apxReturn = null; // de onde se entrou no material suplementar (slide da trilha principal)
  let routeReturn = null; // de onde se entrou no percurso em imagens (tecla C)

  // ---------- sobreposições ----------
  const blackout = h('div', { class: 'overlay blackout', hidden: true, 'aria-hidden': 'true' });
  const helpEl = buildHelp();
  const gotoEl = h('div', { class: 'goto', hidden: true });
  const toastEl = h('div', { class: 'toast', hidden: true, role: 'status' });
  const lightbox = h('div', { class: 'overlay lightbox', hidden: true, role: 'dialog', 'aria-label': 'Figura ampliada' });
  const controls = buildControls();
  const overview = createOverview({
    onPick: (track, index) => {
      overview.close();
      go(track, index, 0);
    },
  });
  const apxIndex = createAppendixIndex({ onSelect: indexSelect });
  stage.append(controls, overview.el, apxIndex.el, helpEl, gotoEl, toastEl, lightbox, blackout);

  lightbox.addEventListener('click', () => closeLightbox());

  // ---------- sincronização ----------
  const sync = createSync((msg) => {
    if (msg.type === 'hello') broadcast();
    else if (msg.type === 'command') command(msg);
  });

  function broadcast() {
    sync.send({ type: 'state', track: state.track, index: state.index, step: state.step, total: state.total, version: VERSION });
  }

  function command(msg) {
    switch (msg.action) {
      case 'next':
        next(msg.shift);
        break;
      case 'prev':
        prev(msg.shift);
        break;
      case 'go':
        go(msg.track, msg.index, msg.step ?? 0);
        break;
      case 'black':
        toggleBlack(msg.value);
        break;
      default:
    }
  }

  // ---------- navegação ----------
  function go(track, index, step = 0, { final = false, push = true } = {}) {
    const list = TRACKS[track];
    if (!list || !list.length) return;
    index = Math.max(0, Math.min(index, list.length - 1));
    const slide = list[index];
    if (current) {
      current.cleanup && current.cleanup();
      current.el.remove();
    }
    const el = renderSlide(slide, { mode: 'live' });
    stage.prepend(el);
    const cleanup = slide.mount ? slide.mount(el, el.__ctx, api) : null;
    current = { slide, el, cleanup };
    state.track = track;
    state.index = index;
    memory[track] = index;
    state.total = el.__steps;
    state.step = applyStep(el, slide, final ? state.total : step, { instant: true });
    if (push) {
      const target = slide.hash;
      if (location.hash !== target) history.replaceState(null, '', target);
    }
    document.title = `${slide.label} · ${slide.title} · Defesa TCC`;
    preloadNext();
    broadcast();
  }

  function setStep(step, instant = false) {
    if (!current) return;
    state.step = applyStep(current.el, current.slide, step, { instant });
    broadcast();
  }

  function next(shift = false) {
    if (shift) {
      if (state.step < state.total) return setStep(state.total, true);
    } else if (state.step < state.total) return setStep(state.step + 1);
    const list = TRACKS[state.track];
    // no último slide de cada trilha, → não faz nada (a trilha principal não entra no apêndice)
    if (state.index < list.length - 1) go(state.track, state.index + 1, 0);
  }

  function prev(shift = false) {
    if (shift) {
      if (state.step > 0) return setStep(0, true);
    } else if (state.step > 0) return setStep(state.step - 1);
    if (state.index > 0) go(state.track, state.index - 1, 0, { final: true });
  }

  // ---------- material suplementar (índice, tecla A) e percurso em imagens (tecla C) ----------
  const lastMain = () => ({ track: 'main', index: TRACKS.main.length - 1 });
  /** Slide de retorno do material suplementar: o slide de saída ou, sem ele, o último slide (demonstração). */
  function apxOrigin() {
    if (state.track === 'main' || state.track === 'lab') return { track: state.track, index: state.index };
    return apxReturn || (state.track === 'contingency' && routeReturn && routeReturn.track !== 'appendix' ? routeReturn : null) || lastMain();
  }
  function openIndex() {
    cancelGoto();
    apxIndex.open({ track: state.track, index: state.index, origin: apxOrigin(), last: memory.appendix });
  }
  function indexSelect(action) {
    const origin = apxOrigin();
    apxIndex.close();
    if (action.type === 'appendix') {
      if (state.track !== 'appendix') apxReturn = origin;
      go('appendix', action.index, 0);
    } else if (action.type === 'back') {
      apxReturn = null;
      routeReturn = null;
      go(origin.track, origin.index, 0, { final: true });
    } else if (action.type === 'version') {
      // troca de versão (defesa ↔ completa): recarrega a página no início da outra versão
      location.href = versionHref(action.target);
    } else if (action.type === 'route') {
      if (state.track !== 'appendix') apxReturn = state.track === 'contingency' ? apxReturn : null;
      enterRoute();
    }
  }
  function enterRoute() {
    if (state.track === 'contingency') return;
    routeReturn = { track: state.track, index: state.index };
    go('contingency', 0, 0);
  }
  function exitRoute() {
    const back = routeReturn || lastMain();
    routeReturn = null;
    go(back.track, back.index, 0, { final: true });
  }

  function preloadNext() {
    const list = TRACKS[state.track];
    const n = list[state.index + 1];
    if (n && n.preload) n.preload.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }

  // ---------- fullscreen, blackout, ajuda, toast ----------
  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen?.().catch(() => toast('Tela cheia indisponível'));
    else document.exitFullscreen?.();
  }
  function toggleBlack(force) {
    const on = typeof force === 'boolean' ? force : blackout.hidden;
    blackout.hidden = !on;
    sync.send({ type: 'black', value: on });
  }
  let toastTimer = 0;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => (toastEl.hidden = true), 2200);
  }
  function openPresenter() {
    const url = new URL(location.href);
    url.searchParams.set('mode', 'presenter');
    url.hash = '';
    const w = window.open(url.toString(), 'tcc-presenter', 'width=1400,height=860');
    if (!w) toast('O navegador bloqueou a janela do apresentador');
    else setTimeout(broadcast, 600);
  }

  // ---------- lightbox (zoom de figura) ----------
  function openLightbox({ src, caption }) {
    lightbox.replaceChildren(h('img', { src, alt: caption || '' }), h('p', { class: 'lightbox__caption' }, caption || ''));
    lightbox.hidden = false;
  }
  function closeLightbox() {
    lightbox.hidden = true;
    lightbox.replaceChildren();
  }

  // ---------- salto por número ----------
  let gotoBuf = '';
  let gotoTimer = 0;
  function gotoDigit(d) {
    gotoBuf = (gotoBuf + d).slice(-2);
    gotoEl.textContent = `Ir para ${{ appendix: 'A', contingency: 'C' }[state.track] || ''}${gotoBuf}  ↵`;
    gotoEl.hidden = false;
    clearTimeout(gotoTimer);
    gotoTimer = setTimeout(cancelGoto, 2500);
  }
  function commitGoto() {
    const n = parseInt(gotoBuf, 10);
    cancelGoto();
    if (!n) return;
    const track = state.track === 'lab' ? 'main' : state.track;
    if (n >= 1 && n <= TRACKS[track].length) go(track, n - 1, 0);
  }
  function cancelGoto() {
    gotoBuf = '';
    gotoEl.hidden = true;
  }

  // ---------- teclado ----------
  function isTyping(t) {
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }
  /** Componente focado que consome setas (comparador, alternador). */
  function captures(t, key) {
    const host = t && t.closest && t.closest('[data-captures-keys]');
    if (!host) return false;
    const keys = (host.dataset.capturesKeys || 'ArrowLeft ArrowRight ArrowUp ArrowDown Home End').split(' ');
    return keys.includes(key);
  }

  function onKey(e) {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target;
    if (isTyping(t)) return;
    const k = e.key;

    // sobreposições abertas
    if (!lightbox.hidden) {
      if (k === 'Escape' || k === 'Enter' || k === ' ') {
        e.preventDefault();
        closeLightbox();
      }
      return;
    }
    if (apxIndex.isOpen()) {
      if (apxIndex.handleKey(e)) return;
      if (k === 'Escape' || k === 'a' || k === 'A') {
        e.preventDefault();
        apxIndex.close();
      }
      return;
    }
    if (overview.isOpen()) {
      if (overview.handleKey(e)) return;
      if (k === 'Escape' || k === 'g' || k === 'G') {
        e.preventDefault();
        overview.close();
      }
      return;
    }
    if (!helpEl.hidden) {
      if (k === 'Escape' || k === '?' || k === 'h' || k === 'H') {
        e.preventDefault();
        helpEl.hidden = true;
      }
      return;
    }
    if (!blackout.hidden && !['b', 'B', '.', 'Escape', 'PageDown', 'PageUp', 'ArrowRight', 'ArrowLeft', ' '].includes(k)) return;

    // componente focado com teclas próprias (apenas setas/Home/End; PgUp/PgDn sempre navegam)
    if (captures(t, k)) return;

    if (/^[0-9]$/.test(k)) {
      e.preventDefault();
      return gotoDigit(k);
    }
    if (k === 'Enter' && gotoBuf) {
      e.preventDefault();
      return commitGoto();
    }

    switch (k) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        if (k === ' ' && t && t.tagName === 'BUTTON') return; // Espaço aciona botão focado via teclado
        e.preventDefault();
        if (!blackout.hidden) toggleBlack(false);
        next(e.shiftKey);
        break;
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault();
        if (!blackout.hidden) toggleBlack(false);
        prev(e.shiftKey);
        break;
      case 'Home':
        e.preventDefault();
        go(state.track, 0, 0);
        break;
      case 'End':
        e.preventDefault();
        go(state.track, TRACKS[state.track].length - 1, 0);
        break;
      case 'f':
      case 'F':
        e.preventDefault();
        toggleFullscreen();
        break;
      case 'g':
      case 'G':
        e.preventDefault();
        overview.open(state.track, state.index);
        break;
      case 'b':
      case 'B':
      case '.':
        e.preventDefault();
        toggleBlack();
        break;
      case 'n':
      case 'N':
        e.preventDefault();
        openPresenter();
        break;
      case 'a':
      case 'A':
        e.preventDefault();
        openIndex();
        break;
      case 'c':
      case 'C':
        e.preventDefault();
        if (state.track === 'contingency') exitRoute();
        else enterRoute();
        break;
      case 'l':
      case 'L':
        if (!LAB_ENABLED) break; // laboratório visual fora da versão de defesa (flags.js)
        e.preventDefault();
        go(state.track === 'lab' ? 'main' : 'lab', state.track === 'lab' ? memory.main : memory.lab, 0);
        break;
      case '?':
      case 'h':
      case 'H':
        e.preventDefault();
        helpEl.hidden = false;
        break;
      case 'Escape':
        if (gotoBuf) cancelGoto();
        else if (!blackout.hidden) toggleBlack(false);
        else if (state.track === 'contingency') exitRoute();
        break;
      default: {
        // teclas próprias do slide atual (ex.: E no slide 24 abre a experiência)
        const fn = current && current.slide.keys && current.slide.keys[k.toLowerCase()];
        if (fn && blackout.hidden) {
          e.preventDefault();
          fn(api);
        }
      }
    }
  }
  window.addEventListener('keydown', onKey);

  window.addEventListener('hashchange', () => {
    const pos = findByHash(location.hash);
    // endereço desconhecido (ou laboratório sem ?lab): permanece no slide atual e restaura o endereço dele
    if (!pos) history.replaceState(null, '', TRACKS[state.track][state.index].hash);
    else if (pos.track !== state.track || pos.index !== state.index) go(pos.track, pos.index, 0, { push: false });
  });

  // ---------- ponteiro: controles e cursor auto-ocultos, gesto de deslizar ----------
  let idleTimer = 0;
  function wake() {
    root.classList.add('is-pointer-active');
    root.classList.remove('is-cursor-hidden');
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      root.classList.remove('is-pointer-active');
      root.classList.add('is-cursor-hidden');
    }, 2600);
  }
  window.addEventListener('pointermove', wake, { passive: true });
  window.addEventListener('pointerdown', wake, { passive: true });

  let swipe = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'touch' || (e.target.closest && e.target.closest('[data-captures-pointer]'))) return;
    swipe = { x: e.clientX, y: e.clientY };
  });
  stage.addEventListener('pointerup', (e) => {
    if (!swipe) return;
    const dx = e.clientX - swipe.x;
    const dy = e.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) (dx < 0 ? next : prev)();
  });

  function buildControls() {
    const btn = (label, icon, fn) => {
      const b = h('button', { type: 'button', title: label, 'aria-label': label, html: icon });
      b.addEventListener('click', (e) => {
        fn();
        e.currentTarget.blur();
      });
      return b;
    };
    return h(
      'nav',
      { class: 'controls', 'aria-label': 'Controles da apresentação' },
      btn('Anterior (←)', icons.prev, () => prev()),
      btn('Próximo (→)', icons.next, () => next()),
      btn('Visão geral (G)', icons.grid, () => overview.open(state.track, state.index)),
      btn('Apresentador (N)', icons.notes, openPresenter),
      btn('Tela cheia (F)', icons.full, toggleFullscreen),
      btn('Atalhos (?)', icons.help, () => (helpEl.hidden = false)),
    );
  }

  function buildHelp() {
    const rows = [
      ['→  PgDn  Espaço', 'Avançar (passo ou slide)'],
      ['←  PgUp', 'Voltar'],
      ['Shift + →', 'Estado final do slide / próximo'],
      ['Shift + ←', 'Reiniciar passos do slide'],
      ['Home  End', 'Primeiro / último slide da trilha'],
      ['nº + Enter', 'Ir para o slide'],
      ['G', 'Visão geral'],
      ['F', 'Tela cheia'],
      ['B  .', 'Tela preta'],
      ['N', 'Janela do apresentador'],
      ['A', 'Material suplementar (índice e retorno)'],
      ['C', 'Percurso em imagens (C ou Esc volta)'],
      ...(LAB_ENABLED ? [['L', 'Laboratório visual (prévias)']] : []),
      ['Esc', 'Fechar sobreposição'],
      ['Tab', 'Focar componentes interativos'],
    ];
    const el = h('div', { class: 'overlay help', hidden: true, role: 'dialog', 'aria-label': 'Atalhos de teclado' });
    el.append(
      h(
        'div',
        { class: 'help__card' },
        h('p', { class: 't-label', style: { color: 'var(--c-yellow)' } }, 'Atalhos'),
        h('div', { class: 'help__grid' }, rows.map(([k, d]) => h('div', {}, h('kbd', {}, k), h('span', {}, d)))),
      ),
    );
    el.addEventListener('click', () => (el.hidden = true));
    return el;
  }

  const api = { go, next, prev, setStep, toast, openLightbox, get state() { return { ...state }; } };

  // estado inicial
  const pos = findByHash(location.hash) || { track: 'main', index: 0 };
  go(pos.track, pos.index, 0);
  wake();
  window.__deck = api; // diagnóstico e testes automatizados
  return api;
}

export { pad2 };
