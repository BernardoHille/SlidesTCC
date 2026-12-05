/**
 * Figura acadêmica: imagem real da pesquisa + legenda (número, título, página) + fonte.
 * Clique (ou Enter, se focada) abre a ampliação com o arquivo original extraído do PDF.
 * As imagens não recebem filtros, recortes de conteúdo ou ajustes de cor.
 */
import { h } from '../core/dom.js';
import { figure, crop, figureCaption, sourceLine } from '../core/data.js';
import { icons } from '../core/icons.js';

/**
 * @param {object} o
 * @param {number} o.n          número da figura
 * @param {string} [o.panel]    letra do recorte (data/crops.json)
 * @param {string} [o.caption]  legenda alternativa curta (o número/fonte são mantidos)
 * @param {'contain'|'cover'} [o.fit]
 * @param {boolean} [o.showCaption=true]
 * @param {boolean} [o.zoom=true]
 * @param {string} [o.className]
 */
export function academicFigure(o) {
  const f = figure(o.n);
  const c = o.panel ? crop(o.n, o.panel) : null;
  const src = c ? c.file : f.file;
  const caption = o.caption || (c ? `${figureCaption(f)} — ${c.label}` : figureCaption(f));
  const source = o.source || (c && c.provenance ? `Fonte: ${capitalize(c.provenance)}.` : sourceLine(f));
  const img = h('img', {
    src,
    alt: o.alt || caption,
    width: c ? c.width : f.width,
    height: c ? c.height : f.height,
    decoding: 'async',
    draggable: 'false',
    style: { objectFit: o.fit || 'contain' },
  });
  const frame = h('div', { class: 'afig__frame' }, img);
  const fig = h('figure', { class: `afig ${o.className || ''}`, 'data-figure': f.number }, frame);
  if (o.zoom !== false) {
    const btn = h('button', { type: 'button', class: 'afig__zoom', 'aria-label': `Ampliar ${caption}`, html: icons.zoom });
    const open = () =>
      fig.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src, caption: `${caption}. ${source}` } }));
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      open();
      btn.blur();
    });
    frame.addEventListener('click', open);
    frame.style.cursor = 'zoom-in';
    frame.append(btn);
  }
  if (o.showCaption !== false) {
    fig.append(h('figcaption', { class: 'afig__caption' }, h('span', { class: 'afig__title' }, caption), h('span', { class: 'afig__source' }, source)));
  }
  return fig;
}

/** Linha de crédito compacta (para composições em que a legenda fica em outro lugar). */
export function creditLine(n, panel) {
  const f = figure(n);
  const c = panel ? crop(n, panel) : null;
  return `${figureCaption(f)}${c ? ` (${c.panel})` : ''}. ${c && c.provenance ? `Fonte: ${capitalize(c.provenance)}.` : sourceLine(f)}`;
}

function capitalize(s) {
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : s;
}
