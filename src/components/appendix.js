/**
 * Peças compartilhadas pelos slides suplementares (src/appendix/, A1–A11).
 *
 * Os slides suplementares ficam fora da sequência 01–24: abrem pelo índice (tecla A) e trazem o
 * rótulo discreto "Material suplementar / An". O conteúdo é mais denso que o da trilha principal,
 * mas mantém corpo mínimo de 17 px no palco de 1920 × 1080; tabelas e diagramas são HTML/SVG,
 * gerados dos manifestos (data/*.json), nunca imagens de tabela.
 */
import { h } from '../core/dom.js';
import { stateRail } from './states.js';

/**
 * Cabeçalho: rótulo "Material suplementar / A4", título (o do plano, src/slides/plan.js) e, opcionalmente,
 * o trilho de estados.
 * @param {{key:string, title:string}} slide  descritor do slide (ctx.slide)
 */
export function apxHead(slide, { states, aside } = {}) {
  return h(
    'header',
    { class: `apx__head ${states ? 'srail-head' : ''}` },
    h('div', { class: 'apx__titles' }, h('p', { class: 'apx__label' }, `Material suplementar / ${slide.label || slide.key.toUpperCase()}`), h('h2', { class: 'apx__title' }, slide.title)),
    states ? stateRail(states) : aside || null,
  );
}

/** Rótulo de coluna: preserva a grafia de "dB" sob o caixa-alta dos cabeçalhos. */
export function colLabel(c) {
  const parts = String(c).split(/(dB)/);
  return parts.length === 1 ? c : parts.map((t) => (t === 'dB' ? h('span', { class: 'apx__nc' }, t) : t));
}

/**
 * Tabela HTML a partir de linhas de um manifesto.
 * @param {{columns:string[], rows:string[][], className?:string, cols?:string[], rowClass?:(row:string[], i:number)=>string, cell?:(value:string, row:string[], j:number)=>any, caption?:any}} o
 */
export function apxTable(o) {
  const head = h('thead', {}, h('tr', {}, o.columns.map((c, j) => h('th', { class: o.cols?.[j] || '', scope: 'col' }, colLabel(c)))));
  const body = h(
    'tbody',
    {},
    o.rows.map((r, i) =>
      h(
        'tr',
        { class: o.rowClass ? o.rowClass(r, i) : '' },
        r.map((v, j) => h(j === 0 ? 'th' : 'td', { class: o.cols?.[j] || '', scope: j === 0 ? 'row' : null }, o.cell ? o.cell(v, r, j) : v)),
      ),
    ),
  );
  return h('table', { class: `apx-table ${o.className || ''}` }, o.caption ? h('caption', {}, o.caption) : null, head, body);
}

/** Linha de fonte (quadro, tabela ou página do TCC). */
export function apxSource(...parts) {
  return h('p', { class: 'apx__src' }, parts.filter(Boolean).join(' · '));
}

/** Estado exclusivo (um por página no PDF). */
export function apxState(i, ...children) {
  return h('div', { class: `apx__state apx__state--${i}`, 'data-step': String(i), 'data-step-until': String(i), 'data-step-fx': 'fade' }, ...children);
}
