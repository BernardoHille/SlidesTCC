/**
 * Gráfico de barras horizontais em SVG (uma ou duas séries), para valores das tabelas do TCC.
 * Regras (skill dataviz): marcas finas, extremidade de dado arredondada ancorada na base,
 * rótulos de valor sempre visíveis (a série 2 tem contraste < 3:1), grade recessiva,
 * legenda quando houver 2 séries, tabela acessível equivalente, cores por token de tema.
 * Os valores são passados prontos (strings do PDF) junto do número para a escala.
 */
import { h } from '../core/dom.js';

const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}, ...kids) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const k of kids.flat()) if (k != null) el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return el;
};

/**
 * @param {object} o
 * @param {Array<{label:string, values:Array<{n:number, text:string}>, highlight?:boolean}>} o.rows
 * @param {string[]} [o.series]   nomes das séries (2 séries → legenda)
 * @param {number} [o.width=900]
 * @param {number} [o.max]        máximo da escala (padrão: maior valor)
 * @param {number} [o.min=0]      início da escala (0 para magnitudes; outro valor deve ser declarado no título)
 * @param {string} o.title        título acessível
 * @param {string} [o.source]
 * @param {number} [o.step]       passo de revelação (data-step) por linha, opcional
 */
export function barChart(o) {
  const W = o.width || 900;
  const labelW = o.labelWidth || 220;
  const valueW = 150;
  const nSeries = o.rows[0].values.length;
  const barH = nSeries === 1 ? 22 : 16;
  const gap = 4;
  const rowH = nSeries * barH + (nSeries - 1) * gap + 34;
  const H = o.rows.length * rowH + 8;
  const plotW = W - labelW - valueW;
  const min = o.min ?? 0;
  const max = o.max ?? Math.max(...o.rows.flatMap((r) => r.values.map((v) => v.n)));
  const x = (v) => ((v - min) / (max - min)) * plotW;

  const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': o.title, class: 'bars' });
  // base
  svg.append(s('line', { x1: labelW, x2: labelW, y1: 0, y2: H, class: 'bars__axis' }));
  o.rows.forEach((r, i) => {
    const g = s('g', { transform: `translate(0 ${i * rowH + 14})`, class: `bars__row ${r.highlight ? 'is-highlight' : ''}` });
    if (o.step != null) g.setAttribute('data-step', String(o.step + i));
    g.append(s('text', { x: labelW - 18, y: (nSeries * barH + (nSeries - 1) * gap) / 2, class: 'bars__label', 'dominant-baseline': 'middle', 'text-anchor': 'end' }, r.label));
    r.values.forEach((v, j) => {
      const y = j * (barH + gap);
      const w = Math.max(2, x(v.n));
      const r4 = Math.min(4, barH / 2, w / 2);
      // retângulo com cantos arredondados apenas na extremidade do dado
      const d = `M${labelW},${y} h${w - r4} a${r4},${r4} 0 0 1 ${r4},${r4} v${barH - 2 * r4} a${r4},${r4} 0 0 1 -${r4},${r4} h-${w - r4} z`;
      const bar = s('path', { d, class: `bars__bar bars__bar--${j + 1}` });
      bar.append(s('title', {}, `${r.label}${o.series ? ` · ${o.series[j]}` : ''}: ${v.text}`));
      g.append(bar);
      g.append(s('text', { x: labelW + w + 12, y: y + barH / 2, class: 'bars__value t-num', 'dominant-baseline': 'middle' }, v.text));
    });
    svg.append(g);
  });

  const wrap = h('figure', { class: 'chart' });
  if (o.series && o.series.length > 1) {
    wrap.append(
      h('div', { class: 'chart__legend' }, o.series.map((name, j) => h('span', { class: 'chart__key' }, h('i', { class: `chart__swatch chart__swatch--${j + 1}` }), name))),
    );
  }
  wrap.append(svg);
  // tabela equivalente (leitores de tela)
  const table = h(
    'table',
    { class: 'visually-hidden' },
    h('caption', {}, o.title),
    h('tr', {}, h('th', {}, ''), (o.series || ['Valor']).map((n) => h('th', {}, n))),
    o.rows.map((r) => h('tr', {}, h('th', {}, r.label), r.values.map((v) => h('td', {}, v.text)))),
  );
  wrap.append(table);
  if (o.source) wrap.append(h('figcaption', { class: 'chart__source' }, o.source));
  return wrap;
}
