/**
 * Recorte de uma região de uma figura original do TCC, exibido SEM ampliação (escala ≤ 1)
 * e sem alterar pixels: a imagem inteira é posicionada dentro de uma janela com overflow oculto.
 * O clique abre a figura inteira na ampliação (lightbox), com legenda e fonte.
 *
 * Regras de integridade:
 *  - escala > 1 é recusada (não se amplia além da resolução extraída do PDF);
 *  - o retângulo é dado em pixels da imagem extraída (data/figures.json) e é conferido contra suas dimensões;
 *  - o rótulo do recorte (ex.: "painel c") deve ser mostrado na legenda do slide.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine } from '../core/data.js';

/**
 * @param {object} o
 * @param {number} o.n                 número da figura
 * @param {number[]} o.rect            [x, y, w, h] em pixels da imagem extraída
 * @param {number} [o.scale=1]         escala de exibição (≤ 1)
 * @param {string} [o.alt]
 * @param {string} [o.className]
 */
export function figCrop(o) {
  const f = figure(o.n);
  const [x, y, w, hh] = o.rect;
  const k = o.scale ?? 1;
  if (k > 1) throw new Error(`figCrop: escala ${k} > 1 na Figura ${o.n}`);
  if (x < 0 || y < 0 || x + w > f.width || y + hh > f.height) throw new Error(`figCrop: retângulo fora da Figura ${o.n} (${f.width}×${f.height})`);
  const img = h('img', {
    src: f.file,
    alt: o.alt || figureCaption(f),
    width: f.width,
    height: f.height,
    decoding: 'async',
    draggable: 'false',
    style: { left: `${-x * k}px`, top: `${-y * k}px`, width: `${f.width * k}px`, height: `${f.height * k}px` },
  });
  const box = h('div', {
    class: `fcrop ${o.className || ''}`,
    'data-figure': f.number,
    style: { width: `${Math.round(w * k)}px`, height: `${Math.round(hh * k)}px` },
  }, img);
  box.addEventListener('click', () =>
    box.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` } })),
  );
  return box;
}

/**
 * Marcadores numerados sobre um recorte (anotação desta apresentação; a figura não é alterada).
 * As coordenadas são dadas em pixels da imagem extraída, como o retângulo do recorte.
 * Criado para os slides 14 e 15.
 * @param {HTMLElement} box   elemento devolvido por figCrop
 * @param {{rect:number[], scale?:number, marks:Array<{n:number|string, x:number, y:number}>}} o
 */
export function addMarks(box, o) {
  const [x0, y0] = o.rect;
  const k = o.scale ?? 1;
  for (const m of o.marks) {
    box.append(h('span', { class: 'fmark t-num', style: { left: `${(m.x - x0) * k}px`, top: `${(m.y - y0) * k}px` }, 'aria-hidden': 'true' }, String(m.n)));
  }
  return box;
}
