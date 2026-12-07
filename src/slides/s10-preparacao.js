/**
 * Slide 10 — Preparação dos dados (definitivo, Etapa 3). Parte IV — Resultados (4.2) com §3.3.3.
 *
 * Faixa comum: as nove etapas da Figura 23 na ordem da interface (nomes em português da própria
 * Figura 23; nomes originais da interface em segundo plano), agrupadas sem alterar a ordem.
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Fluxo e modelos integrados — SAM 3 (Fig. 26, demonstração posterior; recortes equivalentes
 *       dos painéis a e b), SIFT (Fig. 27b, recorte da vista superior), RoMa v2 (esquema explicativo
 *       identificado como tal: feições locais × correspondências densas), MoGe-2 (Fig. 28: fotografia,
 *       profundidade relativa e normais da MESMA vista). Recortes sem ampliação (figcrop, escala ≤ 1).
 *   1 · Resultados intermediários — Figura 54 (nuvem esparsa e câmeras) e Figura 55 (nuvem densa
 *       intermediária) com os indicadores da Tabela 1 e suas ressalvas (erro no plano das imagens;
 *       pontos ≠ gaussianas; inicialização pela nuvem esparsa; execuções distintas).
 */
import { h } from '../core/dom.js';
import { figure, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';
import { s } from '../components/gs-diagrams.js';

const P = Object.fromEntries(['versao', 'modelos-integrados', 'etapas', 'sam3', 'sift', 'roma', 'moge', 'uso-mapas', 'inicializacao', 'mapas', 'tempo-alinhamento', 'tempo-densa', 'tempo-mapas', 'tempo-preparacao', 'execucoes-distintas'].map((k) => [k, rd(`preparacao.${k}`)]));
const M = Object.fromEntries(['sam3-desc', 'fig26-posterior', 'sift-desc', 'erro-plano-imagem', 'roma-desc', 'densas-amostragem', 'esparsa-entrada', 'profundidade-desc', 'normais-desc', 'sem-escala', 'mapas-limites', 'mapas-preparacao', 'erro-concordancia', 'densa-reconhece', 'contribuicao-isolada'].map((k) => [k, rd(`metodo.${k}`)]));
const T1 = table('tabela-01');
const tv = (label) => {
  const r = T1.rows.find((x) => x[0] === label);
  if (!r) throw new Error(`Tabela 1 sem a linha "${label}"`);
  return r[1];
};
const F = Object.fromEntries([23, 26, 27, 28, 54, 55].map((n) => [n, figure(n)]));

// nomes originais da interface (research-data, na ordem da Figura 23)
const ORIG = P.etapas.value.replace(' e ', ', ').split(', ');
// nomes em português da Figura 23 (caixas do fluxograma)
const PT = ['Importação das imagens', 'Máscaras', 'Extração de feições', 'Correspondência', 'Mapeamento', 'Nivelamento', 'Reconstrução da nuvem densa', 'Estimativas geométricas', 'Finalização'];
if (ORIG.length !== PT.length) throw new Error(`Etapas da Figura 23: ${ORIG.length} nomes originais × ${PT.length}`);
const TOOLS = { 1: 'SAM 3 · ensaios', 2: 'SIFT', 6: 'RoMa v2', 7: 'MoGe-2' };
const GROUPS = [
  { t: 'Imagens', from: 0, to: 1 },
  { t: 'Poses das câmeras e nuvem esparsa', from: 2, to: 5 },
  { t: 'Amostragem densa e mapas', from: 6, to: 7 },
  { t: 'Saída', from: 8, to: 8 },
];
const STATES = ['Fluxo e modelos integrados', 'Resultados intermediários'];
const [ERR_MEAN, ERR_MED] = tv('Erro de reprojeção médio e mediano').split(' e ');

function pipeline() {
  const ol = h('ol', { class: 's10__steps' });
  PT.forEach((t, i) => {
    ol.append(
      h(
        'li',
        { class: `s10__step ${TOOLS[i] ? 's10__step--tool' : ''}`, 'data-i': String(i) },
        h('span', { class: 's10__n t-num' }, String(i + 1)),
        h('span', { class: 's10__pt' }, t),
        h('span', { class: 's10__orig' }, ORIG[i]),
        TOOLS[i] ? h('span', { class: 's10__tool' }, TOOLS[i]) : null,
      ),
    );
  });
  const groups = h(
    'div',
    { class: 's10__groups', 'aria-hidden': 'true' },
    GROUPS.map((g) => h('span', { style: { gridColumn: `${g.from + 1} / ${g.to + 2}` } }, g.t)),
  );
  return h('section', { class: 's10__pipe', 'aria-label': 'Etapas da preparação no Spirula Studio (Figura 23)' }, groups, ol);
}

/** Esquema explicativo: poucas feições locais (SIFT) × correspondências em muitas regiões (RoMa v2). */
function matchSchema() {
  const W = 280;
  const H = 214;
  const svg = s('svg', { class: 's10__schema', viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': 'Esquema explicativo: poucas correspondências entre feições locais (SIFT) e correspondências em muitas regiões das vistas (RoMa v2)' });
  const pair = (y, label, pts, cls) => {
    const g = s('g', { class: cls });
    g.append(s('text', { x: 0, y: y - 8, class: 's10__schema-k' }, label));
    g.append(s('rect', { x: 0, y, width: 112, height: 70, class: 's10__schema-frame' }));
    g.append(s('rect', { x: 168, y, width: 112, height: 70, class: 's10__schema-frame' }));
    for (const [a, b] of pts) {
      g.append(s('line', { x1: 8 + a * 96, y1: y + 8 + b * 54, x2: 176 + a * 96 - 6, y2: y + 8 + b * 54 + 3, class: 's10__schema-link' }));
      g.append(s('circle', { cx: 8 + a * 96, cy: y + 8 + b * 54, r: 2.6, class: 's10__schema-pt' }));
      g.append(s('circle', { cx: 176 + a * 96 - 6, cy: y + 8 + b * 54 + 3, r: 2.6, class: 's10__schema-pt' }));
    }
    return g;
  };
  svg.append(pair(22, 'SIFT · feições locais', [[0.12, 0.2], [0.78, 0.15], [0.45, 0.62], [0.9, 0.85]], 's10__schema--sift'));
  const dense = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) dense.push([0.06 + i * 0.17, 0.08 + j * 0.28]);
  svg.append(pair(132, 'RoMa v2 · correspondências densas', dense, 's10__schema--roma'));
  return svg;
}

/** Bloco de um modelo integrado (estado 0). */
function model({ name, step, desc, media, note, src, cls = '' }) {
  return h(
    'article',
    { class: `s10__model ${cls}` },
    h('p', { class: 's10__mstep' }, `etapa ${step + 1}`),
    h('h3', { class: 's10__mname' }, name),
    h('p', { class: 's10__mdesc' }, desc),
    h('div', { class: 's10__media' }, media),
    note ? h('p', { class: 's10__mnote' }, note) : null,
    h('p', { class: 's10__msrc' }, src),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [26, 27, 28, 54, 55].map((n) => F[n].file),
  render() {
    const head = h('header', { class: 's10__head srail-head' }, h('h2', { class: 's10__title' }, 'Preparação dos dados no Spirula Studio'), stateRail(STATES));

    const spirula = h(
      'p',
      { class: 's10__spirula' },
      h('b', {}, 'Spirula Studio v2026.10.16'),
      ' · código aberto · integra modelos de IA de outras equipes; os parâmetros treinados são baixados separadamente e carregados pelo programa',
      h('span', { class: 's10__pg' }, `TCC, p. ${P['modelos-integrados'].src.printedPage}`),
    );

    // estado 0 — modelos integrados
    const f26 = F[26];
    const SAM_RECT = [60, 130, 220, 290]; // região do extintor no painel (a); o painel (b) começa em x = 400
    const sam = model({
      name: 'SAM 3',
      step: 1,
      desc: 'localiza objetos e delimita seus pixels (segmentação)',
      media: h(
        'div',
        { class: 's10__pairimg' },
        figCrop({ n: 26, rect: SAM_RECT, scale: 0.62, alt: 'Recorte da fotografia com extintor (Figura 26a)' }),
        figCrop({ n: 26, rect: [SAM_RECT[0] + 400, SAM_RECT[1], SAM_RECT[2], SAM_RECT[3]], scale: 0.62, alt: 'Recorte equivalente da máscara do extintor (Figura 26b)' }),
      ),
      note: 'Demonstração posterior. No alinhamento de referência, a geração automática de máscaras ficou desativada; cobertura no conjunto definitivo indeterminada.',
      src: `Figura 26 (p. ${f26.printedPage}), recortes equivalentes dos painéis a e b`,
      cls: 's10__model--sam',
    });
    const sift = model({
      name: 'SIFT',
      step: 2,
      desc: 'descreve detalhes locais para reencontrá-los em outra vista',
      media: figCrop({ n: 27, rect: [794, 39, 384, 383], scale: 0.7, alt: 'Imagem fisheye com feições detectadas marcadas por círculos verdes (Figura 27b)' }),
      note: 'Correspondências aceitas → poses das câmeras e nuvem esparsa.',
      src: `Figura 27 (p. ${F[27].printedPage}), recorte do painel b`,
    });
    const roma = model({
      name: 'RoMa v2',
      step: 6,
      desc: 'estima pares de posições equivalentes em muitas regiões das vistas',
      media: matchSchema(),
      note: 'Amplia a amostragem das superfícies → nuvem densa intermediária.',
      src: 'Esquema explicativo elaborado para esta apresentação; não é registro do processamento',
      cls: 's10__model--roma',
    });
    const mogeMedia = h(
      'div',
      { class: 's10__triple' },
      [
        ['fotografia', [0, 33, 403, 404]],
        ['profundidade relativa', [414, 33, 404, 404]],
        ['normais', [829, 33, 404, 404]],
      ].map(([lbl, rect]) => h('figure', {}, figCrop({ n: 28, rect, scale: 0.56, alt: `Figura 28, ${lbl}` }), h('figcaption', {}, lbl))),
    );
    const moge = model({
      name: 'MoGe-2',
      step: 7,
      desc: 'estima, de uma imagem, quais partes estão mais próximas ou distantes (cinza, sem escala física) e a direção de cada superfície (cores)',
      media: mogeMedia,
      note: `Mapas gerados para as 540 imagens. No treinamento adotado: normais com peso 0,01; profundidade com peso zero. Vidros, reflexos e oclusões podem comprometer a estimativa.`,
      src: `Figura 28 (p. ${F[28].printedPage}): fotografia e mapas da mesma vista; TCC, p. ${P['uso-mapas'].src.printedPage}`,
      cls: 's10__model--moge',
    });
    const st0 = h(
      'div',
      { class: 's10__state s10__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      spirula,
      h('div', { class: 's10__models' }, sam, sift, roma, moge),
      refsLine(['carion2026', 'lowe2004', 'edstedt2025', 'wangmoge2025', 'spirula2026a'], { className: 's10__refs' }),
    );

    // estado 1 — resultados intermediários + indicadores (Tabela 1)
    const imgH = 330;
    const fig = (n, alt) => {
      const el = academicFigure({ n, showCaption: false, className: `s10__fig s10__fig${n}`, alt });
      const fr = el.querySelector('.afig__frame');
      fr.style.height = `${imgH}px`;
      fr.style.width = `${Math.round((F[n].width / F[n].height) * imgH)}px`;
      return el;
    };
    const sparse = h(
      'article',
      { class: 's10__res' },
      h('p', { class: 's10__rk' }, h('span', { class: 's10__rn t-num' }, '5'), 'Mapeamento → nuvem esparsa e câmeras'),
      fig(54, 'Nuvem esparsa da sala com as posições estimadas das câmeras marcadas em laranja'),
      h(
        'dl',
        { class: 's10__ind' },
        h('div', {}, h('dt', {}, 'imagens registradas'), h('dd', { class: 't-num' }, tv('Imagens fisheye registradas'))),
        h('div', {}, h('dt', {}, 'pontos esparsos'), h('dd', { class: 't-num' }, tv('Pontos da reconstrução esparsa'))),
        h('div', {}, h('dt', {}, 'erro de reprojeção médio · mediano'), h('dd', { class: 't-num' }, `${ERR_MEAN} · ${ERR_MED}`)),
      ),
      h('p', { class: 's10__caveat' }, 'Erro: concordância entre projeções e observações, em pixels, no plano das imagens; não é precisão dimensional da sala.'),
      h('p', { class: 's10__use' }, 'Indicadores do ensaio preliminar de 29 out. (p. 98). No treinamento adotado, as posições iniciais das gaussianas também vieram da nuvem esparsa (p. 151).'),
      h('p', { class: 's10__msrc' }, `Figura 54 (TCC, p. ${F[54].printedPage}). Captura de tela no Spirula Studio, 29 out. 2026.`),
    );
    const dense = h(
      'article',
      { class: 's10__res' },
      h('p', { class: 's10__rk' }, h('span', { class: 's10__rn t-num' }, '7'), 'Reconstrução da nuvem densa → nuvem intermediária'),
      fig(55, 'Nuvem densa intermediária: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens'),
      h(
        'dl',
        { class: 's10__ind' },
        h('div', {}, h('dt', {}, 'pontos da nuvem densa'), h('dd', { class: 't-num' }, tv('Pontos da nuvem densa ao término da etapa'))),
      ),
      h('p', { class: 's10__caveat' }, 'Pontos não são gaussianas; a nuvem densa não inicializou o treinamento adotado.'),
      h('p', { class: 's10__use' }, `${M['densa-reconhece'].value}`),
      h('p', { class: 's10__msrc' }, `Figura 55 (TCC, p. ${F[55].printedPage}). Captura do autor no Spirula Studio, 29 out. 2026.`),
    );
    const st1 = h(
      'div',
      { class: 's10__state s10__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      h('div', { class: 's10__results' }, sparse, dense),
      h('p', { class: 's10__foot' }, `Indicadores da execução de referência de 29 out. 2026: Tabela 1 (TCC, p. ${T1.printedPage}). ${P['execucoes-distintas'].value} (p. ${P['execucoes-distintas'].src.printedPage}).`),
    );

    return h('div', { class: 's10', 'data-state': '0' }, head, h('div', { class: 's10__stage' }, pipeline(), st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.s10', step);
  },
};
