/**
 * Versão de 15 min · slide 16: Do caso estudado a uma classe de problemas (revisão de síntese; antigo slide 17).
 * Parte V: Discussão (§5.7, p. 154–157; Quadro 17, p. 156). Estado único, 30 s.
 *
 * Diagrama: caso investigado (Exposição Didática de Solos, Figura 50a) → conhecimento de projeto → contextos
 * propostos. As oito diretrizes do Quadro 17 (lidas de data/frames.json e conferidas contra a lista esperada)
 * aparecem em quatro grupos, com os números das diretrizes de cada grupo. O agrupamento foi feito para esta
 * apresentação (o TCC não agrupa as diretrizes) e segue a ordem do quadro:
 *   Planejamento (1–2) · Documentação complementar (3–4) · Representação e publicação (5–6) · Avaliação e registro (7–8).
 * Contextos: temporárias, itinerantes (p. 155) e sujeitas a reorganizações (longa duração, p. 155; expressão da
 * p. 160), como decisões a testar (p. 156) e aplicação ainda a investigar (p. 160), não como aplicações validadas.
 * A lista integral com evidência e aplicação de cada diretriz está no suplementar A26 (x21, apxLabel). Os demais
 * contextos (menor porte, científicas, galerias) e as condições de adaptação ficam em A26 e nas notas.
 */
import { apxLabel } from '../core/apx.js';
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const D = (k) => rd(`interpretacao.${k}`);
const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const has = (it, ...terms) => {
  for (const t of terms) if (!it.value.includes(t)) throw new Error(`f16: "${t}" ausente de ${it.id}`);
  return pg(it);
};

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
if (DIR.length !== 8 || DIR.some((d, i) => d !== EXPECTED[i])) throw new Error('f16: Quadro 17 difere das oito diretrizes esperadas');

// quatro grupos (agrupamento desta apresentação), cada um com duas diretrizes consecutivas do Quadro 17
const GROUPS = [
  { t: 'Planejamento', s: 'finalidade documental e relações espaciais', d: [1, 2] },
  { t: 'Documentação complementar', s: 'detalhes ausentes e fontes institucionais', d: [3, 4] },
  { t: 'Representação e publicação', s: 'origem das representações e condições de consulta', d: [5, 6] },
  { t: 'Avaliação e registro', s: 'correspondência com as fontes, decisões, versões e limites', d: [7, 8] },
];
if (GROUPS.flatMap((g) => g.d).join() !== '1,2,3,4,5,6,7,8') throw new Error('f16: os grupos devem cobrir as oito diretrizes');

// contextos propostos (p. 155, 160) e o estatuto de proposta (p. 156, 160)
const P_CTX = [has(D('ctx-temporarias'), 'Em exposições temporárias'), has(D('ctx-itinerantes'), 'exposição itinerante'), has(D('ctx-longa-duracao'), 'diferentes configurações')];
const P_REORG = has(C('procedimento-referencias'), 'temporárias, itinerantes ou sujeitas a reorganizações');
const P_TESTAR = has(D('diretrizes-testar'), 'decisões a testar em outras montagens');
const P_INVESTIGAR = has(C('diretrizes-investigar'), 'permanece como possibilidade a investigar');
const CONTEXTS = ['Exposições temporárias', 'Exposições itinerantes', 'Exposições sujeitas a reorganizações'];
has(D('santos-classe'), 'classe de problemas');
has(D('gregor-conhecimento'), 'conhecimento de projeto');

// Figura 50a (painéis e maquetes), sem ampliação
const C50 = { n: 50, rect: [0, 0, 667, 372], k: 0.54 };
const pages = (arr) => [...new Set(arr)].join(', ');

export default {
  status: 'final',
  steps: 0,
  preload: [figure(50).file],
  render() {
    const head = h(
      'header',
      { class: 'f16__head' },
      h('h2', { class: 'f16__title' }, 'Do caso estudado a uma classe de problemas'),
      h('p', { class: 'f16__hk' }, 'Generalização conforme a DSR'),
    );

    const caso = h(
      'section',
      { class: 'f16__node f16__node--case' },
      h('p', { class: 'f16__k' }, 'Caso investigado'),
      h(
        'figure',
        { class: 'f16__fig' },
        figCrop({ n: C50.n, rect: C50.rect, scale: C50.k, alt: 'Figura 50a: painéis e maquetes da Exposição Didática de Solos' }),
        h('figcaption', { class: 'f16__caption' }, `Figura 50a (TCC, p. ${figure(50).printedPage})`),
      ),
      h('p', { class: 'f16__name' }, 'Exposição Didática de Solos da UFPR'),
    );

    const know = h(
      'section',
      { class: 'f16__node f16__node--know' },
      h(
        'header',
        { class: 'f16__kh' },
        h('p', { class: 'f16__k' }, 'Conhecimento de projeto'),
        h('h3', {}, 'Oito diretrizes do Quadro 17 em quatro grupos'),
      ),
      h(
        'ol',
        { class: 'f16__groups' },
        GROUPS.map((g) =>
          h(
            'li',
            { class: 'f16__g' },
            h('span', { class: 'f16__ds', 'aria-label': `diretrizes ${g.d.join(' e ')}` }, g.d.map((n) => h('span', { class: 'f16__d t-num' }, String(n)))),
            h('b', {}, g.t),
            h('span', { class: 'f16__gs' }, g.s),
          ),
        ),
      ),
      h('p', { class: 'f16__src' }, `Quadro 17 (TCC, p. ${Q17.printedPage}) · agrupamento feito para esta apresentação · lista completa: ${apxLabel('x21')}`),
    );

    const ctx = h(
      'section',
      { class: 'f16__node f16__node--ctx' },
      h('p', { class: 'f16__k' }, 'Contextos propostos'),
      h('ul', { class: 'f16__ctx' }, CONTEXTS.map((c) => h('li', {}, c))),
      h('p', { class: 'f16__note' }, 'Ainda não avaliados', h('span', { class: 'f16__pg' }, `p. ${pages([...P_CTX, P_TESTAR, P_REORG, P_INVESTIGAR])}`)),
    );

    const arrow = () => h('span', { class: 'f16__arrow', 'aria-hidden': 'true' }, '→');

    return h(
      'div',
      { class: 'f16' },
      head,
      h(
        'div',
        { class: 'f16__stage' },
        h('div', { class: 'f16__flow' }, caso, arrow(), know, arrow(), ctx),
        refsLine(['peffers2007', 'gregor2013', 'santos2018'], { className: 'f16__refs' }),
      ),
    );
  },
};
