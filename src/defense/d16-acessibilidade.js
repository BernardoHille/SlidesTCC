/**
 * Defesa · slide 16: Acessibilidade tecnológica e IA (condensa o slide 20 da versão completa).
 * Parte V · Discussão (§5.4, §5.5; Quadro 15). Estado único, tema claro.
 *
 * Quatro dimensões em expressões-chave, cada uma com a mesma imagem do slide 20 (recortes maiores, escala ≤ 1):
 *   1 · Equipamentos de consumo: Figura 22; Insta360 X5, Galaxy S25 e RTX 3060 (Quadro 15: preparação registrada e
 *       ensaios); dispensou laser terrestre e luz estruturada para a finalidade estudada (p. 147).
 *   2 · Ferramentas abertas: Figura 62; Spirula Studio, Blender, SuperSplat e PlayCanvas (GPL e MIT no Quadro 15);
 *       hospedagem e assistência seguem condições próprias de acesso (p. 148). Nada é apresentado como integralmente
 *       gratuito ou aberto.
 *   3 · Modelos de IA no Spirula Studio: Figura 55; SAM 3 em ensaios, RoMa v2, MoGe-2 (p. 55, 151).
 *   4 · Agentes de programação: Figura 75a; modelagem, desenvolvimento, integração e otimização (p. 91, 151).
 * Faixa de convergência: a cena fotorrealista navegável publicada como aplicação (p. 147, 150–151) e as decisões do
 * pesquisador (p. 152). Sem afirmação de redução comprovada de custo ou tempo e sem reprodução independente
 * apresentada como realizada (versão completa, slide 20; apêndice A11; notas).
 * Funções e condições conferidas pelo nome do recurso no Quadro 15.
 */
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const Q15 = frame('quadro-15');
const q15 = (name, expect) => {
  const r = Q15.rows.find((x) => x[0] === name);
  if (!r) throw new Error(`d16: recurso "${name}" ausente do Quadro 15`);
  if (expect && !r[2].includes(expect)) throw new Error(`d16: condição de "${name}" = "${r[2]}", esperado "${expect}"`);
  return r;
};
// conferências: equipamentos e ferramentas exibidos, com a condição de acesso do Quadro 15
q15('Insta360 X5 e tripé', 'consumo');
q15('Samsung Galaxy S25', 'consumo');
if (!/Preparação registrada e ensaios/.test(q15('Computador com RTX 3060')[1])) throw new Error('d16: função da RTX 3060 divergente');
q15('Spirula Studio', 'GPL v3');
q15('Blender', 'GNU GPL');
q15('SuperSplat e SplatTransform', 'MIT');
q15('PlayCanvas Engine e SuperSplat Viewer', 'MIT');
q15('Vercel', 'Serviço comercial');
const INTEGRADOS = rd('preparacao.modelos-integrados');
if (!/desenvolvidos por outras equipes \(SAM 3, MoGe-2, RoMa v2\)/.test(INTEGRADOS.value) || !/baixados separadamente/.test(INTEGRADOS.value)) throw new Error('d16: modelos integrados divergentes');
if (!/Os agentes prestaram assistência/.test(D('pesquisador-definiu').value)) throw new Error('d16: decisões do pesquisador divergentes');

// recortes (pixels da figura extraída; escala ≤ 1; 396 × 250 px no palco)
const W = 396;
const CROPS = {
  22: [0, 225, 413, 261],
  62: [0, 0, 830, 524],
  55: [0, 0, 968, 611],
  75: [60, 195, 760, 480],
};

const DIMS = [
  {
    n: 1,
    title: 'Equipamentos de consumo',
    fig: 22,
    cap: 'Fig. 22 · Insta360 X5 no tripé, em um ponto de captura',
    items: [['Insta360 X5', 'captura 360°'], ['Galaxy S25', 'fotografias de detalhe'], ['RTX 3060', 'preparação registrada e ensaios']],
    fine: `sem laser terrestre nem luz estruturada, para a finalidade estudada (p. ${pg(D('consumo-dispensou'))})`,
  },
  {
    n: 2,
    title: 'Ferramentas abertas',
    fig: 62,
    cap: 'Fig. 62 · tratamento do modelo de 60.000 iterações no SuperSplat',
    items: [['Spirula Studio', 'preparação e treinamento'], ['Blender', 'modelagem dos objetos'], ['SuperSplat', 'tratamento da cena'], ['PlayCanvas', 'visualização e navegação']],
    fine: `GPL e MIT (Quadro 15); hospedagem e assistência seguem condições próprias de acesso (p. ${pg(D('pilha-condicoes'))})`,
  },
  {
    n: 3,
    title: 'Modelos de IA no Spirula Studio',
    fig: 55,
    cap: 'Fig. 55 · nuvem densa intermediária (RoMa v2) e posições das imagens',
    items: [['SAM 3', 'máscaras, em ensaios'], ['RoMa v2', 'correspondências densas'], ['MoGe-2', 'profundidade e normais']],
    fine: `desenvolvidos por outras equipes; parâmetros treinados baixados à parte (p. ${pg(INTEGRADOS)})`,
  },
  {
    n: 4,
    title: 'Agentes de programação',
    fig: 75,
    cap: 'Fig. 75a · destaque da estante antes da inspeção',
    items: [['Modelagem'], ['Desenvolvimento'], ['Integração'], ['Otimização']],
    fine: `ferramentas da OpenAI e da Anthropic (p. ${pg(D('ferramentas-ia'))}, ${pg(D('agentes-apoio'))})`,
  },
];

function dim(d) {
  const rect = CROPS[d.fig];
  return h(
    'section',
    { class: `d16__dim d16__dim--${d.n}` },
    h('header', { class: 'd16__dh' }, h('span', { class: 'd16__dn t-num' }, String(d.n)), h('h3', {}, d.title)),
    h('figure', { class: 'd16__fig' }, figCrop({ n: d.fig, rect, scale: W / rect[2], alt: d.cap }), h('figcaption', {}, d.cap)),
    h('ul', { class: 'd16__items' }, d.items.map(([name, role]) => h('li', {}, h('b', {}, name), role ? h('span', {}, role) : null))),
    h('p', { class: 'd16__fine' }, d.fine),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [22, 62, 55, 75].map((n) => figure(n).file),
  render() {
    const head = h('header', { class: 'd16__head' }, h('h2', { class: 'd16__title' }, 'Condições tecnológicas que viabilizaram o artefato'));
    const conv = h(
      'svg',
      { class: 'd16__conv', viewBox: '0 0 1680 34', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
      [198, 626, 1054, 1482].map((x) => h('path', { __svg: true, d: `M${x} 0 C ${x} 22, 840 12, 840 34` })),
    );
    const art = h(
      'section',
      { class: 'd16__art' },
      h(
        'div',
        { class: 'd16__art-main' },
        h('p', { class: 'd16__rk' }, 'Convergência no artefato'),
        h('p', { class: 'd16__big' }, 'Uma cena fotorrealista navegável, reconstruída e publicada com equipamentos de consumo e ferramentas abertas, integrada à inspeção em uma aplicação web'),
        h('p', { class: 'd16__cite' }, `síntese de TCC, p. ${pg(D('consumo-dispensou'))}, ${pg(D('opcao-concreta'))}–${pg(D('agentes-apoio'))}`),
      ),
      h(
        'div',
        { class: 'd16__art-cell' },
        h('p', { class: 'd16__rk' }, 'Decisões do pesquisador'),
        h('p', {}, `estratégia de captura · referências e reconstrução · partes encobertas · mudanças aprovadas · interpretação das evidências (p. ${pg(D('pesquisador-definiu'))})`),
      ),
    );
    return h(
      'div',
      { class: 'd16' },
      head,
      h(
        'div',
        { class: 'd16__stage' },
        h('div', { class: 'd16__dims' }, DIMS.map(dim)),
        conv,
        art,
        refsLine(['herban2022', 'spirula2026a', 'carion2026', 'edstedt2025', 'wangmoge2025', 'yang2024'], { className: 'd16__refs' }),
      ),
    );
  },
};
