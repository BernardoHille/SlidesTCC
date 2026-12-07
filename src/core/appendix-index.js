/**
 * Índice do material suplementar (tecla A). Sobreposição com o material suplementar da versão ativa
 * (A01–A50 na definitiva, em quatro colunas; A01–A28 na consolidada e na de 15 minutos, em três colunas;
 * A1–A11 nas de 20 minutos e completa), seleção direta e retorno.
 *
 *   ↑ ↓ (← → trocam de coluna) · número + Enter · Enter abre · Esc ou A fecha sem navegar
 *
 * Aberto a partir da apresentação principal, lista A1–A11 e o percurso em imagens; o foco começa no
 * último item suplementar visitado e Esc mantém o slide atual. Aberto dentro do material suplementar
 * (ou do percurso), inclui "Voltar ao slide NN" (slide de onde se saiu; o último slide, a demonstração,
 * quando a página foi aberta direto num endereço do apêndice) e o foco começa nele: A, Enter volta.
 * O rodapé dá acesso às outras versões da apresentação (definitiva, consolidada, 15 min, 20 min e completa).
 */
import { h } from './dom.js';
import { TRACKS } from './registry.js';
import { VERSION } from './flags.js';

// itens por coluna: A1–A6 | A7–A11 (duas colunas) ou A01–A10 | A11–A20 | A21–A28 (três colunas); na versão
// consolidada, os conteúdos a definir (P1–P6) ficam numa faixa própria abaixo das colunas; na definitiva
// (quatro colunas), a faixa reúne A29–A50: slides completos da versão consolidada e demais conteúdos
const isPending = (s) => /^P/.test(s.label) || !!s.strip;
const NSUP = () => TRACKS.appendix.filter((s) => !isPending(s)).length;
const NNUM = () => TRACKS.appendix.filter((s) => /^A/.test(s.label)).length; // alcance de número + Enter
const NCOLS = () => (TRACKS.appendix.length > 40 ? 4 : NSUP() > 12 ? 3 : 2);
const COL = () => Math.ceil(NSUP() / NCOLS());
const STRIP_TITLE = VERSION === 'definitive' ? 'Slides completos da versão consolidada · demais conteúdos' : 'Conteúdos a definir · fora da sequência principal';
const VERSIONS = [
  { target: 'definitive', text: 'Definitiva', sub: '14 slides' },
  { target: 'final', text: 'Consolidada', sub: '18 slides' },
  { target: 'short', text: '15 min', sub: '18 slides' },
  { target: 'defense', text: '20 min', sub: '19 slides' },
  { target: 'complete', text: 'Completa', sub: '24 slides' },
];

export function createAppendixIndex({ onSelect }) {
  const el = h('div', { class: 'overlay apxi', hidden: true, role: 'dialog', 'aria-label': 'Material suplementar' });
  let items = []; // [{ btn, action }]
  let digits = '';
  let digitTimer = 0;

  function item(action, cls, ...kids) {
    const btn = h('button', { type: 'button', class: `apxi__item ${cls}` }, ...kids);
    btn.addEventListener('click', () => onSelect(action));
    items.push({ btn, action });
    return btn;
  }

  /**
   * @param {{ track:string, index:number, origin:{track:string,index:number}, last:number }} o
   */
  function open(o) {
    items = [];
    const inside = o.track !== 'main';
    const list = TRACKS.appendix.map((s, i) => {
      const open = o.track === 'appendix' && o.index === i;
      const b = item({ type: 'appendix', index: i }, open ? 'is-current' : '', h('span', { class: 'apxi__n t-num' }, s.label), h('span', { class: 'apxi__t' }, s.title));
      if (open) b.setAttribute('aria-current', 'true');
      return b;
    });
    const originSlide = TRACKS[o.origin.track][o.origin.index];
    const foot = h('div', { class: 'apxi__foot' });
    let back = null;
    if (inside) {
      back = item({ type: 'back' }, 'apxi__back', h('span', { class: 'apxi__arrow', 'aria-hidden': 'true' }, '←'), h('span', {}, `Voltar ao slide ${originSlide.label}`), h('span', { class: 'apxi__sub' }, originSlide.title));
      foot.append(back);
    } else foot.append(h('p', { class: 'apxi__stay' }, `Esc fecha e mantém o slide ${originSlide.label}`));
    const route = item({ type: 'route' }, `apxi__route ${o.track === 'contingency' ? 'is-current' : ''}`, h('span', {}, 'Percurso em imagens'));
    foot.append(route);
    // acesso às outras versões da apresentação (recarrega a página no slide 01 da versão escolhida)
    foot.append(h('p', { class: 'apxi__vlabel' }, 'Outras versões'));
    for (const other of VERSIONS.filter((v) => v.target !== VERSION)) {
      foot.append(item({ type: 'version', target: other.target }, 'apxi__route apxi__version', h('span', {}, other.text), h('span', { class: 'apxi__sub' }, other.sub)));
    }
    const col = COL();
    const nSup = NSUP();
    const cols = Array.from({ length: NCOLS() }, (_, c) => h('div', { class: 'apxi__col' }, list.slice(c * col, Math.min(nSup, (c + 1) * col))));
    const pending = list.slice(nSup);
    // faixa longa (definitiva): em colunas, na mesma ordem de leitura da lista de cima
    const pcol = Math.ceil(pending.length / NCOLS());
    const pkids = pending.length > 8 ? Array.from({ length: NCOLS() }, (_, c) => h('div', { class: 'apxi__col' }, pending.slice(c * pcol, (c + 1) * pcol))) : pending;
    const pend = pending.length
      ? h('div', { class: 'apxi__pend' }, h('p', { class: 'apxi__pk' }, STRIP_TITLE), h('div', { class: `apxi__cols apxi__cols--${NCOLS()}` }, ...pkids))
      : null;

    el.replaceChildren(
      h(
        'div',
        { class: 'apxi__card' },
        h('div', { class: 'apxi__head' }, h('p', { class: 'apxi__k' }, 'Material suplementar'), h('p', { class: 'apxi__hint' }, '↑ ↓ · número + Enter · Esc fecha')),
        h('div', { class: `apxi__cols apxi__cols--${NCOLS()}` }, ...cols),
        pend,
        foot,
        h('p', { class: 'apxi__digits t-num', hidden: true }),
      ),
    );
    el.classList.toggle('apxi--wide', NCOLS() > 2);
    el.classList.toggle('apxi--dense', NCOLS() > 3);
    el.hidden = false;
    const start = inside ? back : list[Math.max(0, Math.min(o.last || 0, list.length - 1))];
    start.focus({ preventScroll: true });
  }

  function close() {
    el.hidden = true;
    el.replaceChildren();
    items = [];
    digits = '';
  }

  function focusAt(i) {
    const n = Math.max(0, Math.min(items.length - 1, i));
    items[n].btn.focus({ preventScroll: true });
  }

  function showDigits() {
    const d = el.querySelector('.apxi__digits');
    if (!d) return;
    d.textContent = digits ? `A${NCOLS() > 2 ? digits.padStart(2, '0') : digits}  ↵` : '';
    d.hidden = !digits;
  }

  /** Teclas tratadas enquanto o índice está aberto. Devolve true se a tecla foi consumida. */
  function handleKey(e) {
    const k = e.key;
    const cur = items.findIndex((x) => x.btn === document.activeElement);
    const nApx = TRACKS.appendix.length;
    const nSup = NNUM(); // número + Enter escolhe entre os itens A (P1–P6 pelas setas ou clique)
    if (k === 'ArrowDown' || k === 'ArrowUp') {
      e.preventDefault();
      focusAt((cur < 0 ? 0 : cur) + (k === 'ArrowDown' ? 1 : -1));
      return true;
    }
    if (k === 'ArrowRight' || k === 'ArrowLeft') {
      e.preventDefault();
      if (cur >= 0 && cur < nApx) focusAt(Math.min(nApx - 1, Math.max(0, cur + (k === 'ArrowRight' ? COL() : -COL()))));
      return true;
    }
    if (/^[0-9]$/.test(k)) {
      e.preventDefault();
      digits = (digits + k).slice(-2);
      const n = parseInt(digits, 10);
      if (n >= 1 && n <= nSup) focusAt(n - 1);
      showDigits();
      clearTimeout(digitTimer);
      digitTimer = setTimeout(() => {
        digits = '';
        showDigits();
      }, 2500);
      return true;
    }
    if (k === 'Enter' || k === ' ') {
      e.preventDefault();
      const n = parseInt(digits, 10);
      digits = '';
      if (n >= 1 && n <= nSup) onSelect({ type: 'appendix', index: n - 1 });
      else if (cur >= 0) onSelect(items[cur].action);
      return true;
    }
    if (k === 'Home' || k === 'End') {
      e.preventDefault();
      focusAt(k === 'Home' ? 0 : items.length - 1);
      return true;
    }
    if (k === 'c' || k === 'C') {
      e.preventDefault();
      onSelect({ type: 'route' });
      return true;
    }
    return false;
  }

  return { el, open, close, handleKey, isOpen: () => !el.hidden };
}
