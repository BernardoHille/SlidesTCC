/**
 * Modo de impressão (?print=...): todos os slides da seleção em sequência, um por página
 * de 1920 × 1080, no estado final, sem cromo de navegação nem notas.
 * Comparadores aparecem lado a lado.
 *
 *   main      slides principais prontos (exclui pendentes)
 *   full      principais seguidos do material suplementar (PDF completo da versão)
 *   plan      todos os principais, inclusive pendentes (PDF de planejamento)
 *   appendix  apêndice (exclui pendentes, salvo &all=1)
 *   lab       protótipos do laboratório visual
 *   preview   capa + três protótipos (prévia da Etapa 1)
 */
import { h } from './dom.js';
import { TRACKS } from './registry.js';
import { renderSlide, applyStep } from './render.js';

export function selection(kind, all = false) {
  const ready = (s) => all || s.status !== 'pending';
  switch (kind) {
    case 'plan':
      return TRACKS.main;
    case 'appendix':
      return TRACKS.appendix.filter(ready);
    case 'full':
      return [...TRACKS.main.filter(ready), ...TRACKS.appendix.filter(ready)];
    case 'lab':
      return TRACKS.lab;
    case 'preview':
      return [TRACKS.main[0], ...TRACKS.lab];
    case 'main':
    default:
      return TRACKS.main.filter(ready);
  }
}

export function createPrint(root, kind, all) {
  document.documentElement.classList.add('print-mode');
  const list = selection(kind, all);
  const wrap = h('div', { class: 'print' });
  for (const slide of list) {
    // slides com estados mutuamente exclusivos declaram printSteps → uma página por estado
    const steps = slide.printSteps || [null];
    for (const st of steps) {
      const el = renderSlide(slide, { mode: 'print' });
      if (st == null) applyStep(el, slide, el.__steps, { instant: true });
      else {
        el.classList.add('is-print-staged');
        applyStep(el, slide, st, { instant: true });
      }
      wrap.append(h('div', { class: 'print__page' }, el));
    }
  }
  if (!list.length) wrap.append(h('div', { class: 'print__page print__empty' }, h('p', {}, 'Nenhum slide pronto nesta seleção.')));
  root.append(wrap);
  document.title = `PDF ${kind} · Defesa TCC`;
  // sinaliza prontidão (imagens e fontes carregadas) para o script de exportação
  const imgs = [...wrap.querySelectorAll('img')];
  // imagens "lazy" fora da área visível nunca carregariam na página longa de impressão
  for (const i of imgs) i.loading = 'eager';
  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    ...imgs.map((i) => (i.complete ? Promise.resolve() : new Promise((r) => i.addEventListener('load', r, { once: true }) || i.addEventListener('error', r, { once: true })))),
  ]).then(() => {
    document.documentElement.dataset.printReady = String(list.length);
  });
}
