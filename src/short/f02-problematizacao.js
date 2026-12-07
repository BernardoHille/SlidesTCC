/**
 * Versão de 15 min · slide 02: Problematização (estado único, 30 s).
 * Composição: Figura 2 (MNBA, Ibram [s. d.]; TCC p. 23) em tamanho nativo (905 × 599), a pergunta
 * e o contraste objeto × configuração expositiva em dois itens curtos.
 *   "O objeto · pode permanecer preservado no acervo": TCC p. 16 ("mesmo quando as peças permanecem no
 *   acervo") e p. 29 ("Uma peça pode continuar conservada e identificada após a desmontagem").
 *   "A configuração expositiva · pode desaparecer com a desmontagem": p. 16 ("A desmontagem [...] pode
 *   desfazer esse arranjo") e p. 29 ("se perde a informação sobre sua posição, os textos próximos, as
 *   condições de iluminação e a sequência em que era observada").
 * Referências do trecho: Cury (2005) e Ibram (2017), como no TCC (p. 16; 29).
 * Saíram da tela (ditos oralmente ou nas notas): o parágrafo sobre fotografias, catálogos e plantas
 * (p. 17–18; 29) e a enumeração posição/textos/iluminação/sequência (p. 29). Nada foi para o suplementar.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const F2 = figure(2);
const Qm = quote('desmontagem'); // p. 16
const Qp = quote('peca-conservada'); // p. 29

// conferência mínima dos trechos que sustentam os dois itens
if (!/permanecem no acervo/.test(Qm.value)) throw new Error('f02: trecho "desmontagem" inesperado');
if (!/continuar conservada e identificada após a desmontagem/.test(Qp.value)) throw new Error('f02: trecho "peca-conservada" inesperado');

const ITEMS = [
  { term: 'O objeto', text: 'pode permanecer preservado no acervo' },
  { term: 'A configuração expositiva', text: 'pode desaparecer com a desmontagem', lost: true },
];

export default {
  status: 'final',
  steps: 0,
  preload: [F2.file],
  render() {
    // tamanho nativo: nunca acima da resolução do arquivo
    const photo = h(
      'figure',
      { class: 'f02__photo', style: { width: `${F2.width}px`, height: `${F2.height}px` } },
      h('img', { src: F2.file, alt: 'Galeria do Museu Nacional de Belas Artes: esculturas sobre pedestais, em nichos, dispostas em sequência ao longo de um corredor central', width: F2.width, height: F2.height }),
    );
    const caption = h('p', { class: 'f02__caption' }, `${figureCaption(F2)}. ${sourceLine(F2)}`);

    const head = h(
      'div',
      { class: 'f02__head' },
      h('p', { class: 't-label f02__kicker' }, 'Problematização'),
      h('h2', { class: 'f02__question' }, 'O que permanece de uma exposição depois que ela é desmontada?'),
    );

    const refs = refsLine([...new Set([...Qm.cites, ...Qp.cites])], {
      label: `TCC, p. ${Qm.src.printedPage}; ${Qp.src.printedPage}`,
      className: 'f02__refs',
    });

    const contrast = h(
      'dl',
      { class: 'f02__contrast' },
      ITEMS.map((it) => h('div', { class: `f02__col ${it.lost ? 'f02__col--lost' : ''}` }, h('dt', {}, it.term), h('dd', {}, it.text))),
    );

    return h('div', { class: 'f02' }, photo, caption, head, refs, contrast);
  },
};
