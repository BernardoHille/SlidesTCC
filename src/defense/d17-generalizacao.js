/**
 * Defesa · slide 17: Generalização conforme a DSR (condensa o slide 21 da versão completa). Parte V: Discussão
 * (§5.7; Quadro 17). Estado único.
 *
 * Diagrama: caso investigado (Exposição Didática de Solos, Figura 50a) → conhecimento produzido (as oito diretrizes
 * do Quadro 17, com a formulação exata, lidas de data/frames.json e conferidas contra a lista esperada) → contextos
 * propostos no TCC (p. 155), não realizados. Ressalva breve: diretrizes derivadas do caso, a adaptar e avaliar em
 * outras montagens (p. 156). Evidência no caso e aplicação em outra exposição: apêndice A10.
 * O problema geral (p. 154), os níveis de rigor, as condições de adaptação e os sete contextos detalhados permanecem
 * na versão completa (slide 21) e nas notas.
 */
import { apxLabel } from '../core/apx.js';
import { VERSION } from '../core/flags.js';
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const Q17 = frame('quadro-17');
const EXPECTED = [
  'Definir a finalidade antes de fotografar',
  'Capturar as relações entre os elementos',
  'Complementar as informações com baixa definição ou ausentes da cena',
  'Trabalhar com a documentação da instituição',
  'Explicitar a origem de cada representação',
  'Ajustar a cena às condições de consulta',
  'Avaliar a correspondência com as fontes de referência',
  'Registrar decisões, versões e limites',
];
const DIR = Q17.rows.map((r) => r[0]);
if (DIR.length !== 8 || DIR.some((d, i) => d !== EXPECTED[i])) throw new Error('d17: Quadro 17 difere das oito diretrizes esperadas');

// contextos propostos no TCC (p. 155): os três principais e os demais agrupados
const CONTEXTS = [
  { t: 'Exposições temporárias', s: 'registrar a configuração antes da desmontagem', it: D('ctx-temporarias') },
  { t: 'Exposições itinerantes', s: 'registrar a montagem em cada local', it: D('ctx-itinerantes') },
  { t: 'Exposições de longa duração', s: 'registros datados de diferentes configurações', it: D('ctx-longa-duracao') },
  { t: 'Outros contextos museológicos', s: 'museus universitários e de menor porte, exposições científicas e educativas, galerias e exposições de arte', it: D('ctx-menor-porte') },
];

// Figura 50a (painéis e maquetes), sem ampliação
const C50 = { n: 50, rect: [0, 0, 667, 372], k: 0.54 };

export default {
  status: 'final',
  steps: 0,
  preload: [figure(50).file],
  render() {
    const head = h('header', { class: 'd17__head' }, h('h2', { class: 'd17__title' }, 'Do caso estudado a uma classe de problemas'), h('p', { class: 'd17__hk' }, 'Generalização conforme a DSR'));

    const caso = h(
      'section',
      { class: 'd17__node d17__node--case' },
      h('p', { class: 'd17__k' }, 'Caso investigado'),
      h(
        'figure',
        { class: 'd17__fig' },
        figCrop({ n: C50.n, rect: C50.rect, scale: C50.k, alt: 'Figura 50a: painéis e maquetes da Exposição Didática de Solos' }),
        h('figcaption', {}, 'Fig. 50a · painéis e maquetes'),
      ),
      h('p', { class: 'd17__name' }, 'Exposição Didática de Solos da UFPR'),
      h('p', { class: 'd17__sub' }, 'com o ambiente web construído e avaliado como artefato (DSRM)'),
    );

    const know = h(
      'section',
      { class: 'd17__node d17__node--know' },
      h(
        'header',
        { class: 'd17__kh' },
        h('p', { class: 'd17__k' }, 'Conhecimento produzido'),
        h('h3', {}, 'Oito diretrizes de projeto'),
        h('p', { class: 'd17__sub' }, `Quadro 17 (TCC, p. ${Q17.printedPage}) · conhecimento de projeto formulado a partir da implementação`),
      ),
      h('ol', { class: 'd17__dir' }, DIR.map((d, i) => h('li', {}, h('span', { class: 'd17__n t-num' }, String(i + 1)), h('span', {}, d)))),
    );

    const ctx = h(
      'section',
      { class: 'd17__node d17__node--ctx' },
      h('p', { class: 'd17__k' }, 'Outros contextos'),
      h('ul', { class: 'd17__ctx' }, CONTEXTS.map((c) => h('li', {}, h('b', {}, c.t), h('span', {}, c.s)))),
      h('p', { class: 'd17__note' }, `aplicações propostas no TCC (p. ${pg(CONTEXTS[0].it)}), não realizadas nesta pesquisa`),
    );

    const arrow = () => h('span', { class: 'd17__arrow', 'aria-hidden': 'true' }, '→');

    const caveat = h(
      'p',
      { class: 'd17__caveat' },
      h('span', { class: 'd17__rk' }, 'Derivadas do caso'),
      h('span', {}, `${D('diretrizes-testar').value.replace(/\.$/, '')}: adaptar e avaliar em cada contexto (p. ${pg(D('diretrizes-testar'))}).`),
      h('span', { class: 'd17__a10' }, `Evidência e aplicação de cada diretriz: ${VERSION === 'short' ? 'material suplementar' : 'apêndice'} ${apxLabel('a10')}`),
    );

    return h(
      'div',
      { class: 'd17' },
      head,
      h('div', { class: 'd17__stage' }, h('div', { class: 'd17__flow' }, caso, arrow(), know, arrow(), ctx), caveat, refsLine(['peffers2007', 'gregor2013', 'santos2018'], { className: 'd17__refs' })),
    );
  },
};
