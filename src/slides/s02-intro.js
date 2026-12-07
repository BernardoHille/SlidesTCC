/**
 * Slide 02 — Introdução e problematização (definitivo, Etapa 2).
 * Problema documental: os objetos permanecem; o arranjo da montagem pode deixar de estar disponível.
 * Imagem: Figura 2 (MNBA, Ibram [s. d.]; TCC p. 23), sem filtros nem sobreposições.
 * Textos: Introdução (p. 16–18) e §2.1.3 (p. 29), via data/research-data.json.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const F2 = figure(2);
const REFS = ['cury2005', 'ibram2017'];

export default {
  status: 'final',
  steps: 2,
  preload: [F2.file],
  render() {
    const imgW = 1040;
    const imgH = Math.round((F2.height / F2.width) * imgW);
    const photo = h(
      'figure',
      { class: 's02__photo', style: { width: `${imgW}px`, height: `${imgH}px` } },
      h('img', { src: F2.file, alt: 'Galeria do Museu Nacional de Belas Artes: esculturas sobre pedestais, em nichos, dispostas em sequência ao longo de um corredor central', width: F2.width, height: F2.height }),
    );
    const caption = h('p', { class: 's02__caption' }, `${figureCaption(F2)}. ${sourceLine(F2)}`);

    const question = h(
      'div',
      { class: 's02__head' },
      h('p', { class: 't-label s02__kicker' }, 'Problematização'),
      h('h2', { class: 's02__question' }, 'O que permanece de uma exposição depois que ela é desmontada?'),
    );

    // passo 1 — o que permanece × o que pode se perder (§2.1.3, p. 29)
    const contrast = h(
      'dl',
      { class: 's02__contrast', 'data-step': '1' },
      h('div', { class: 's02__row' }, h('dt', {}, 'Permanece'), h('dd', {}, 'a peça, conservada e identificada no acervo')),
      h('div', { class: 's02__row s02__row--lost' }, h('dt', {}, 'Pode se perder'), h('dd', {}, 'a informação sobre sua posição, os textos próximos, a iluminação e a sequência de observação')),
    );

    // passo 2 — síntese + insuficiência dos registros dispersos (p. 17–18)
    const synthesis = h(
      'div',
      { class: 's02__synthesis', 'data-step': '2' },
      h('p', { class: 's02__thesis' }, 'Os objetos podem permanecer preservados, enquanto a forma como foram organizados e apresentados ao público deixa de estar disponível.'),
      h(
        'div',
        { class: 's02__aside' },
        h('p', {}, 'Fotografias, catálogos e plantas dispersos não bastam para restituir a organização espacial da mostra (TCC, p. 17–18).'),
        refsLine(REFS),
      ),
    );

    return h('div', { class: 's02' }, photo, caption, question, contrast, synthesis);
  },
};
