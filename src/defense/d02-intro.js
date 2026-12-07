/**
 * Defesa · slide 02: Introdução e problematização (estado único, 40 s).
 * Condensa o slide 02 da versão completa: a pergunta, a Figura 2 e o contraste objeto × configuração
 * expositiva, dito uma única vez. A frase-síntese em itálico da versão completa saiu (repetia o contraste).
 * Imagem: Figura 2 (MNBA, Ibram [s. d.]; TCC p. 23) em tamanho nativo (905 × 599), sem filtros.
 * Textos: Introdução (p. 16–18) e §2.1.3 (p. 29). A afirmação sobre registros dispersos foi atenuada
 * conforme o próprio TCC: "documentam aspectos complementares" (p. 29) e, dispersos, podem não
 * restituir a organização espacial (p. 17–18).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const F2 = figure(2);
const REFS = ['cury2005', 'ibram2017'];
const Qpeca = quote('peca-conservada'); // p. 29
const Qdisp = quote('registros-dispersos'); // p. 18 (frase iniciada na p. 17)

export default {
  status: 'final',
  steps: 0,
  preload: [F2.file],
  render() {
    // tamanho nativo: nunca acima da resolução do arquivo
    const photo = h(
      'figure',
      { class: 'd02__photo', style: { width: `${F2.width}px`, height: `${F2.height}px` } },
      h('img', { src: F2.file, alt: 'Galeria do Museu Nacional de Belas Artes: esculturas sobre pedestais, em nichos, dispostas em sequência ao longo de um corredor central', width: F2.width, height: F2.height }),
    );
    const caption = h('p', { class: 'd02__caption' }, `${figureCaption(F2)}. ${sourceLine(F2)}`);

    const head = h(
      'div',
      { class: 'd02__head' },
      h('p', { class: 't-label d02__kicker' }, 'Problematização'),
      h('h2', { class: 'd02__question' }, 'O que permanece de uma exposição depois que ela é desmontada?'),
    );

    const note = h(
      'div',
      { class: 'd02__note' },
      h(
        'p',
        {},
        'Fotografias, catálogos e plantas documentam aspectos complementares; dispersos, podem não restituir a organização espacial da mostra ',
        h('span', { class: 'd02__pg' }, `(TCC, p. 17–${Qdisp.src.printedPage}; ${Qpeca.src.printedPage}).`),
      ),
      refsLine(REFS),
    );

    // o contraste, uma única vez (p. 16 e 29)
    const contrast = h(
      'dl',
      { class: 'd02__contrast' },
      h('div', { class: 'd02__col' }, h('dt', {}, 'O objeto'), h('dd', {}, 'pode permanecer conservado e identificado no acervo')),
      h(
        'div',
        { class: 'd02__col d02__col--lost' },
        h('dt', {}, 'A configuração expositiva'),
        h('dd', {}, 'pode deixar de estar disponível: posição, textos próximos, iluminação e sequência de observação'),
      ),
    );

    return h('div', { class: 'd02' }, photo, caption, head, note, contrast);
  },
};
