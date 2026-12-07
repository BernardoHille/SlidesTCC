/**
 * Slide 20 — Acessibilidade tecnológica e evolução da IA (definitivo, Etapa 4). Parte V — Discussão (§5.4, §5.5; Quadro 15).
 *
 * Um único estado (sem interação): quatro dimensões que convergem para o artefato.
 *   1 · Equipamentos de consumo — Figura 22 (recorte: câmera no tripé); Quadro 15, linhas 1–3; ≈ 100 m² sem laser
 *       terrestre nem luz estruturada, para a finalidade visual e espacial estudada (p. 147).
 *   2 · Ferramentas abertas — Figura 62 (SuperSplat, captura real); Quadro 15, linhas 4–9 com a condição de acesso
 *       de cada recurso (Vercel como serviço comercial).
 *   3 · Modelos de IA integrados ao Spirula Studio — Figura 55 (nuvem densa intermediária produzida com o RoMa v2);
 *       SAM 3 em ensaios (cobertura no conjunto definitivo indeterminada), MoGe-2 (pesos 0,01 e zero), RoMa v2.
 *   4 · Agentes de programação — Figura 75a (destaque da estante antes da inspeção, p. 114; exemplo do GLB na p. 151); atividades da p. 151.
 * Faixa de convergência: o artefato, as decisões do pesquisador (p. 152) e a reprodução como investigação futura (p. 149).
 * Todas as funções e condições são lidas do Quadro 15 e conferidas pelo nome do recurso.
 */
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const nodot = (s) => s.replace(/\.$/, '');
const Q15 = frame('quadro-15');
const q15 = (name) => {
  const r = Q15.rows.find((x) => x[0] === name);
  if (!r) throw new Error(`s20: recurso "${name}" ausente do Quadro 15`);
  return { recurso: r[0], funcao: r[1], condicao: r[2] };
};

const AREA = rd('exposicao.area');
const S25 = rd('aquisicao.complementares');
const S25DIM = rd('aquisicao.complementares-dim');
const INTEGRADOS = rd('preparacao.modelos-integrados');

// recortes (pixels da figura extraída; escala ≤ 1; altura ≈ 160 px)
const C22 = { n: 22, rect: [0, 215, 413, 194], k: 0.823 };
const C62 = { n: 62, rect: [0, 60, 1352, 494], k: 0.324 };
const C55 = { n: 55, rect: [0, 100, 1041, 380], k: 0.4207 };
const C75 = { n: 75, rect: [40, 300, 700, 295], k: 0.543 };

// ferramentas: nome curto exibido · papel abreviado do Quadro 15 (texto integral nas notas) · condição de acesso
const TOOLS = [
  ['Spirula Studio', 'Spirula Studio', 'preparação, alinhamento e treinamento', 'GPL v3'],
  ['Blender', 'Blender', 'modelagem dos objetos em GLB', 'GPL'],
  ['SuperSplat · SplatTransform', 'SuperSplat e SplatTransform', 'tratamento, LOD e streaming', 'MIT'],
  ['PlayCanvas · SuperSplat Viewer', 'PlayCanvas Engine e SuperSplat Viewer', 'visualização e navegação', 'MIT'],
  ['Next.js · React · Tailwind · TypeScript', 'Next.js, React, Tailwind CSS e TypeScript', 'interface', 'MIT · Apache-2.0'],
  ['Vercel', 'Vercel', 'hospedagem', 'serviço comercial'],
].map(([label, name, role, lic]) => ({ label, role, lic, ...q15(name) }));

const ACTIVITIES = ['scripts de modelagem', 'interface', 'colisão', 'percursos', 'inspeção', 'conteúdos por módulo', 'carregamento progressivo', 'testes e correções'];

function dim(n, title, crop, cap, contrib, body, fine) {
  return h(
    'section',
    { class: `s20__dim s20__dim--${n}` },
    h('header', { class: 's20__dh' }, h('span', { class: 's20__dn t-num' }, String(n)), h('h3', {}, title)),
    h('figure', { class: 's20__fig' }, figCrop({ n: crop.n, rect: crop.rect, scale: crop.k, alt: cap }), h('figcaption', {}, cap)),
    h('p', { class: 's20__contrib' }, contrib),
    body,
    h('p', { class: 's20__fine' }, fine),
  );
}

export default {
  status: 'final',
  steps: 0,
  printSteps: [0],
  preload: [figure(22).file, figure(62).file, figure(55).file, figure(75).file],
  render() {
    const head = h('header', { class: 's20__head' }, h('h2', { class: 's20__title' }, 'Condições tecnológicas que viabilizaram o artefato'));

    const d1 = dim(
      1,
      'Equipamentos de consumo',
      C22,
      'Fig. 22 · Insta360 X5 no tripé, em um ponto de captura',
      `Cerca de ${AREA.value.replace(/^cerca de /, '')} registrados sem laser terrestre nem luz estruturada`,
      h(
        'dl',
        { class: 's20__eq' },
        h('dt', {}, 'Insta360 X5 e tripé'),
        h('dd', {}, 'imagens 360° com duas lentes fisheye'),
        h('dt', {}, 'Samsung Galaxy S25'),
        h('dd', {}, `${S25.value.match(/^\d+/)[0]} fotografias de detalhe, ${S25DIM.value}`),
        h('dt', {}, 'Computador com RTX 3060'),
        h('dd', {}, lc(nodot(q15('Computador com RTX 3060').funcao))),
      ),
      `para a finalidade visual e espacial estudada; a fotografia de consumo também pode alimentar a fotogrametria (p. ${pg(D('consumo-dispensou'))})`,
    );

    const d2 = dim(
      2,
      'Ferramentas abertas',
      C62,
      'Fig. 62 · tratamento do modelo de 60.000 iterações no SuperSplat',
      'Consultar o código para examinar, adaptar e integrar etapas do fluxo',
      h(
        'ul',
        { class: 's20__tools' },
        TOOLS.map((t) => h('li', { class: t.lic === 'serviço comercial' ? 'is-svc' : '', title: `${t.recurso}: ${t.funcao} ${t.condicao}` }, h('p', {}, h('b', {}, t.label), ' ', h('span', {}, t.role)), h('em', {}, t.lic))),
      ),
      `hospedagem e serviços de assistência seguem condições próprias de acesso (p. ${pg(D('pilha-condicoes'))} · Quadro 15)`,
    );

    const d3 = dim(
      3,
      'Modelos de IA no Spirula Studio',
      C55,
      'Fig. 55 · nuvem densa intermediária (RoMa v2) e posições das imagens',
      'Tarefas específicas do fluxo, reunidas em um mesmo programa',
      h(
        'dl',
        { class: 's20__ai' },
        h('dt', {}, 'SAM 3'),
        h('dd', {}, 'máscaras de regiões a excluir, ', h('i', {}, 'em ensaios; cobertura no conjunto definitivo indeterminada')),
        h('dt', {}, 'MoGe-2'),
        h('dd', {}, 'profundidade relativa e normais, ', h('i', {}, 'normais com peso 0,01; profundidade, peso zero')),
        h('dt', {}, 'RoMa v2'),
        h('dd', {}, 'correspondências densas entre vistas → nuvem densa intermediária'),
      ),
      `parâmetros treinados baixados à parte e carregados pelo programa (p. ${pg(INTEGRADOS)}); o núcleo do 3DGS é a otimização por comparação com as imagens (p. ${pg(D('nucleo-3dgs'))})`,
    );

    const d4 = dim(
      4,
      'Agentes de programação',
      C75,
      'Fig. 75a · destaque da estante antes da inspeção',
      'Experimentar, implementar e integrar reconstrução, navegação e inspeção',
      h('ul', { class: 's20__acts' }, ACTIVITIES.map((a) => h('li', {}, a))),
      `abrir o GLB certo exigiu coordenar seleção, modelo e estado da visita (p. ${pg(D('agentes-glb'))}); ferramentas da OpenAI e da Anthropic (p. ${pg(D('ferramentas-ia'))}); os 29 dias não medem economia de tempo (p. ${pg(D('sem-economia-tempo'))})`,
    );

    const conv = h(
      'svg',
      { class: 's20__conv', viewBox: '0 0 1680 34', preserveAspectRatio: 'none', 'aria-hidden': 'true' },
      [170, 587, 1053, 1490].map((x) => h('path', { __svg: true, d: `M${x} 0 C ${x} 22, 840 12, 840 34` })),
    );

    const art = h(
      'section',
      { class: 's20__art' },
      h(
        'div',
        { class: 's20__art-main' },
        h('p', { class: 's20__rk' }, 'Convergência no artefato'),
        h('p', { class: 's20__big' }, 'Câmera de consumo e ferramentas abertas: uma opção concreta para equipes com acesso limitado a equipamentos especializados, ao registrar a aparência e a disposição das peças'),
        h('p', { class: 's20__cite' }, `síntese de TCC, p. ${pg(D('opcao-concreta'))} (museus universitários e equipes com acesso limitado)`),
      ),
      h(
        'div',
        { class: 's20__art-cell' },
        h('p', { class: 's20__rk' }, 'Decisões do pesquisador'),
        h('p', {}, `estratégia de captura · referências e reconstrução · partes encobertas · mudanças aprovadas · interpretação das evidências (p. ${pg(D('pesquisador-definiu'))})`),
      ),
      h(
        'div',
        { class: 's20__art-cell' },
        h('p', { class: 's20__rk' }, 'Reprodução'),
        h('p', {}, `procedimento documentado, com código e testes, para estudar e adaptar o fluxo; reprodução independente e replicação são investigações futuras (p. ${pg(D('reproducao-futura'))})`),
      ),
    );

    return h(
      'div',
      { class: 's20' },
      head,
      h(
        'div',
        { class: 's20__stage' },
        h('div', { class: 's20__body' }, h('div', { class: 's20__dims' }, d1, d2, d3, d4), conv, art),
        refsLine(['herban2022', 'kerbl2023', 'carion2026', 'wangmoge2025', 'edstedt2025', 'spirula2026a', 'yang2024', 'cui2026', 'becker2025', 'nasem2019'], { className: 's20__refs' }),
      ),
    );
  },
};
