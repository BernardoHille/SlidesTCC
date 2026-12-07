/**
 * Apresentação definitiva · slide 02 · Problematização (estado único, 30 s).
 * Origem: slide 02 da versão consolidada (src/slides/s02-intro.js, estado final), com a ideia central do
 * slide 04 (documentar uma exposição). Mesma composição: Figura 2 (MNBA, Ibram [s. d.]; TCC p. 23), a
 * pergunta, o contraste entre o que permanece e o que pode se perder e a síntese inferior.
 * Textos definidos pelo autor na revisão de 7 dez. 2026:
 *   "Os objetos preservados no acervo" · TCC p. 16 ("mesmo quando as peças permanecem no acervo") e p. 29.
 *   "A forma como os objetos foram organizados e apresentados" · p. 16 e p. 29.
 *   "Documentar uma exposição é registrar os objetos e as relações entre eles." · p. 29 ("interessa
 *   registrar tanto o que foi exposto quanto a forma pela qual os elementos foram articulados") e p. 24.
 * Saíram da tela: a enumeração posição/textos/iluminação/sequência e o parágrafo sobre fotografias,
 * catálogos e plantas dispersos (ficam no suplementar: slides 02 e 04 completos da versão consolidada).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const F2 = figure(2);
const Qm = quote('desmontagem'); // p. 16
const Qp = quote('peca-conservada'); // p. 29
const Qr = rd('fundamentacao.registrar-forma'); // p. 29

// conferência mínima dos trechos que sustentam os três textos
if (!/permanecem no acervo/.test(Qm.value)) throw new Error('g02: trecho "desmontagem" inesperado');
if (!/continuar conservada e identificada após a desmontagem/.test(Qp.value)) throw new Error('g02: trecho "peca-conservada" inesperado');
if (!/registrar tanto o que foi exposto quanto a forma pela qual os elementos foram articulados/.test(Qr.value)) throw new Error('g02: trecho "registrar-forma" inesperado');

export default {
  status: 'final',
  steps: 0,
  preload: [F2.file],
  render() {
    const imgW = 1040;
    const imgH = Math.round((F2.height / F2.width) * imgW);
    const photo = h(
      'figure',
      { class: 'g02__photo', style: { width: `${imgW}px`, height: `${imgH}px` } },
      h('img', { src: F2.file, alt: 'Galeria do Museu Nacional de Belas Artes: esculturas sobre pedestais, em nichos, dispostas em sequência ao longo de um corredor central', width: F2.width, height: F2.height }),
    );
    const caption = h('p', { class: 'g02__caption' }, `${figureCaption(F2)}. ${sourceLine(F2)}`);

    const question = h(
      'div',
      { class: 'g02__head' },
      h('p', { class: 't-label g02__kicker' }, 'Problematização'),
      h('h2', { class: 'g02__question' }, 'O que permanece de uma exposição depois que ela é desmontada?'),
    );

    const contrast = h(
      'dl',
      { class: 'g02__contrast' },
      h('div', { class: 'g02__row' }, h('dt', {}, 'O que permanece'), h('dd', {}, 'Os objetos preservados no acervo.')),
      h('div', { class: 'g02__row g02__row--lost' }, h('dt', {}, 'O que pode se perder'), h('dd', {}, 'A forma como os objetos foram organizados e apresentados.')),
    );

    const synthesis = h(
      'div',
      { class: 'g02__synthesis' },
      h('p', { class: 'g02__thesis' }, 'Documentar uma exposição é registrar os objetos e as relações entre eles.'),
      refsLine([...new Set([...Qm.cites, ...Qp.cites, ...Qr.cites])], { className: 'g02__refs' }),
    );

    return h('div', { class: 'g02' }, photo, caption, question, contrast, synthesis);
  },
};
