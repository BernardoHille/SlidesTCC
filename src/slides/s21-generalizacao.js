/**
 * Slide 21 — Generalização conforme a DSR (definitivo, Etapa 4). Parte V — Discussão (§5.7; Quadro 17).
 *
 * Diagrama progressivo (os elementos permanecem; no PDF, só o estado completo):
 *   0 · Problema geral (faixa, p. 154) → caso investigado (Exposição Didática de Solos, Figura 50a) e artefato
 *       (ambiente web, Figura 69), com a DSRM (Peffers et al., 2007).
 *   1 · Conhecimento produzido: as oito diretrizes do Quadro 17, com a formulação exata, em quatro agrupamentos
 *       GRÁFICOS desta apresentação (não são classificação do TCC); conhecimento de projeto (Gregor; Hevner, 2013).
 *   2 · Classe de problemas: contextos de aplicação propostos na p. 155 (Santos, 2018), sem imagens de outros museus;
 *       três níveis de rigor (derivado do caso · transferência proposta · validação futura) e condições de adaptação.
 * As oito formulações são lidas do Quadro 17 e conferidas contra a lista esperada.
 */
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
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
const DIR = Q17.rows.map((r) => ({ nome: r[0], evidencia: r[1], aplicacao: r[2] }));
if (DIR.length !== 8 || DIR.some((d, i) => d.nome !== EXPECTED[i])) throw new Error('s21: Quadro 17 difere das oito diretrizes esperadas');

// agrupamento gráfico desta apresentação (índices 1-based das diretrizes)
const GROUPS = [
  { t: 'Planejamento', ids: [1, 2] },
  { t: 'Documentação', ids: [3, 4, 5] },
  { t: 'Disponibilização', ids: [6] },
  { t: 'Avaliação e continuidade', ids: [7, 8] },
];

// contextos propostos no TCC (p. 155): rótulo · síntese do que a cena registraria
const CONTEXTS = [
  ['Exposições temporárias', 'registrar a configuração antes da desmontagem', 'ctx-temporarias'],
  ['Exposições itinerantes', 'registrar a montagem em cada local', 'ctx-itinerantes'],
  ['Longa duração', 'registros datados de diferentes configurações', 'ctx-longa-duracao'],
  ['Museus universitários e de menor porte', 'cobertura ajustada à infraestrutura e ao tempo', 'ctx-menor-porte'],
  ['Científicas e educativas', 'etapas de experimentos e fontes da explicação', 'ctx-cientificas'],
  ['Galerias e exposições de arte', 'disposição, percursos e textos curatoriais; autorizações antes de publicar', 'ctx-galerias'],
  ['Sem roteiro ou inventário', 'a documentação de detalhe passa a compor o levantamento', 'ctx-sem-roteiro'],
].map(([t, s, id]) => ({ t, s, it: D(id) }));

const ADAPT = ['escala e espaço', 'materiais (vidro, reflexos)', 'luz e circulação', 'conteúdos a documentar', 'documentação disponível', 'equipamentos e tempo', 'publicação e consulta'];

const C50 = { n: 50, rect: [0, 80, 667, 240], k: 0.54 };
const C69 = { n: 69, rect: [0, 80, 1113, 350], k: 0.3235 };

export default {
  status: 'final',
  steps: 2,
  printSteps: [2],
  preload: [figure(50).file, figure(69).file],
  render() {
    const head = h('header', { class: 's21__head' }, h('h2', { class: 's21__title' }, 'Do caso estudado a uma classe de problemas'));

    const problem = h(
      'section',
      { class: 's21__problem' },
      h('p', { class: 's21__rk' }, 'Problema geral'),
      h('p', { class: 's21__pt' }, D('problema-geral').value),
      h('p', { class: 's21__cite' }, `TCC, p. ${pg(D('problema-geral'))}`),
    );

    const caso = h(
      'section',
      { class: 's21__col s21__col--case' },
      h('header', { class: 's21__ch' }, h('h3', {}, 'Caso e artefato'), h('p', {}, 'DSRM: problema → concepção, demonstração, avaliação e comunicação (Peffers et al., 2007)')),
      h(
        'figure',
        { class: 's21__fig' },
        figCrop({ n: C50.n, rect: C50.rect, scale: C50.k, alt: 'Figura 50a: painéis e maquetes da Exposição Didática de Solos' }),
        h('figcaption', {}, h('b', {}, 'Caso investigado'), ' Exposição Didática de Solos (UFPR) · Fig. 50a'),
      ),
      h(
        'figure',
        { class: 's21__fig' },
        figCrop({ n: C69.n, rect: C69.rect, scale: C69.k, alt: 'Figura 69: tela inicial da exposição no ambiente web' }),
        h('figcaption', {}, h('b', {}, 'Artefato'), ' ambiente 3D navegável com inspeção e conteúdos · Fig. 69'),
      ),
      h('p', { class: 's21__note' }, `${D('caso-problema').value} (p. ${pg(D('caso-problema'))})`),
    );

    const group = (g) =>
      h(
        'div',
        { class: 's21__g' },
        h('p', { class: 's21__gt' }, g.t),
        h('ol', {}, g.ids.map((i) => h('li', {}, h('span', { class: 's21__gn t-num' }, String(i)), DIR[i - 1].nome))),
      );

    const know = h(
      'section',
      { class: 's21__col s21__col--know', 'data-step': '1', 'data-step-fx': 'fade' },
      h('header', { class: 's21__ch' }, h('h3', {}, 'Conhecimento produzido · 8 diretrizes'), h('p', {}, 'conhecimento de projeto formulado a partir da implementação (Gregor; Hevner, 2013)')),
      h('div', { class: 's21__groups' }, GROUPS.map(group)),
      h('p', { class: 's21__gnote' }, `Formulações do Quadro 17 (TCC, p. ${Q17.printedPage}); os quatro agrupamentos são uma organização gráfica desta apresentação.`),
      h('p', { class: 's21__contrib' }, h('span', { class: 's21__rk' }, 'Contribuição transferível'), ' decisões sobre o que registrar, como vincular representações de detalhe à montagem e como verificar se a representação permite consultar o que a instituição precisa documentar', h('span', { class: 's21__cite' }, ` (p. ${pg(D('contribuicao-transferivel'))})`)),
    );

    const ctx = h(
      'section',
      { class: 's21__col s21__col--ctx', 'data-step': '2', 'data-step-fx': 'fade' },
      h('header', { class: 's21__ch' }, h('h3', {}, 'Outros contextos'), h('p', {}, 'relacionar o caso a uma classe de problemas semelhantes (Santos, 2018)')),
      h('ul', { class: 's21__ctx' }, CONTEXTS.map((c) => h('li', {}, h('b', {}, c.t), h('span', {}, c.s)))),
      h('p', { class: 's21__note' }, `aplicações propostas no TCC (p. ${pg(CONTEXTS[0].it)}), não realizadas nesta pesquisa`),
    );

    const arrow = (step) => h('span', { class: 's21__arrow', 'aria-hidden': 'true', ...(step ? { 'data-step': String(step), 'data-step-fx': 'fade' } : {}) }, '→');

    const tiers = h(
      'section',
      { class: 's21__base', 'data-step': '2', 'data-step-fx': 'fade' },
      h(
        'ol',
        { class: 's21__tiers' },
        h('li', { class: 'is-case' }, h('b', {}, 'Derivado do caso'), h('span', {}, 'cada diretriz tem evidência no caso estudado (Quadro 17)')),
        h('li', { class: 'is-transfer' }, h('b', {}, 'Transferência proposta'), h('span', {}, 'aplicação em outra exposição, conforme a finalidade (Quadro 17; p. 155)')),
        h('li', { class: 'is-future' }, h('b', {}, 'Validação futura'), h('span', {}, `${lc(D('diretrizes-testar').value).replace(/\.$/, '')} (p. ${pg(D('diretrizes-testar'))})`)),
      ),
      h(
        'div',
        { class: 's21__adapt' },
        h('p', { class: 's21__rk' }, 'Adaptar a cada montagem'),
        h('ul', {}, ADAPT.map((a) => h('li', {}, a))),
        h('p', { class: 's21__cite' }, 'p. 152–153, 155–156, 160'),
      ),
    );

    return h(
      'div',
      { class: 's21' },
      head,
      h(
        'div',
        { class: 's21__stage' },
        h('div', { class: 's21__body' }, problem, h('div', { class: 's21__flow' }, caso, arrow(1), know, arrow(2), ctx), tiers),
        refsLine(['peffers2007', 'santos2018', 'gregor2013'], { className: 's21__refs' }),
      ),
    );
  },
};
