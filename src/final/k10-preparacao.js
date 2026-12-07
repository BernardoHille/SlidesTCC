/**
 * Versão consolidada · slide 10 · Preparação dos dados no Spirula Studio (estado único, tema claro).
 * Função: COMO os dados foram preparados (os resultados intermediários e seus indicadores ficam no slide 11).
 *
 * Origem estrutural: versão completa, p. 13 (s10, estado 0): faixa das nove etapas da Figura 23 na ordem
 * da interface (Frames → Masks → Features → Matching → Mapping → Align → Dense point cloud → Depth →
 * Finishing; nomes em português da Figura 23, nomes da interface em itálico) e quatro blocos de modelos.
 * Referência visual complementar: versão de 15 min, p. 8 (f08): capturas reais do Spirula Studio.
 *   · SAM 3 (etapa 2): Figura 26, demonstração posterior (p. 59), recortes equivalentes dos painéis a e b;
 *     ressalva: uso em ensaios, cobertura no conjunto definitivo indeterminada (p. 58–59, 97, 151).
 *   · SIFT (etapas 3–4): captura original da Figura 27 (feições em duas vistas fisheye, p. 60) e recorte do
 *     painel de configuração (Fisheye (thin prism), Camera / lens; mesma configuração da Figura 24, p. 57–58),
 *     como na versão de 15 min.
 *   · RoMa v2 (etapa 7): esquema explicativo da versão completa (identificado como tal; não é registro).
 *   · MoGe-2 (etapa 8): Figura 28 (fotografia, profundidade relativa e normais da mesma vista, p. 61) e
 *     recorte do painel de configuração (MoGe-2 base · Geometry model; Quadro 5, p. 57).
 * Nenhum indicador do slide 11 (imagens registradas, pontos, erros, tempos) aparece aqui.
 * Recortes sem ampliação (escala ≤ 1), sem alterar pixels.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { s } from '../components/gs-diagrams.js';
import { shot, scrSrc, q5 } from '../short/f08-preparacao.js';

const P = Object.fromEntries(['versao', 'modelos-integrados', 'etapas', 'sam3', 'sam3-cobertura', 'uso-mapas'].map((k) => [k, rd(`preparacao.${k}`)]));
const M = Object.fromEntries(['sam3-desc', 'fig26-posterior', 'sift-desc', 'roma-desc', 'densas-amostragem', 'esparsa-entrada', 'profundidade-desc', 'normais-desc', 'sem-escala', 'mapas-limites'].map((k) => [k, rd(`metodo.${k}`)]));
const F = Object.fromEntries([23, 26, 27, 28].map((n) => [n, figure(n)]));

// conferências: o texto do slide resume estes itens do TCC
if (!/v2026\.10\.16/.test(P.versao.value) || !/código aberto/.test(P.versao.value)) throw new Error('k10: preparacao.versao');
if (!/SAM 3, MoGe-2, RoMa v2/.test(P['modelos-integrados'].value) || !/baixados separadamente e carregados pelo próprio Spirula Studio/.test(P['modelos-integrados'].value)) throw new Error('k10: preparacao.modelos-integrados');
if (P['sam3-cobertura'].value !== 'indeterminada' || !/Ensaiado/.test(P.sam3.value)) throw new Error('k10: SAM 3');
if (!/demonstração posterior/.test(M['fig26-posterior'].value)) throw new Error('k10: metodo.fig26-posterior');
if (P['uso-mapas'].value !== 'normais com peso 0,01; supervisão direta por profundidade com peso zero') throw new Error('k10: preparacao.uso-mapas');
if (!/sem escala física/.test(M['sem-escala'].value)) throw new Error('k10: metodo.sem-escala');
q5('Câmeras', 'Fisheye (thin prism)');
q5('Feições e pares', 'SIFT');
q5('Reconstrução densa', 'RoMa v2');
q5('Mapas geométricos', 'MoGe-2 base');

// nomes originais da interface (research-data, na ordem da Figura 23)
const ORIG = P.etapas.value.replace(' e ', ', ').split(', ');
// nomes em português da Figura 23 (caixas do fluxograma)
const PT = ['Importação das imagens', 'Máscaras', 'Extração de feições', 'Correspondência', 'Mapeamento', 'Nivelamento', 'Reconstrução da nuvem densa', 'Estimativas geométricas', 'Finalização'];
if (ORIG.length !== PT.length) throw new Error(`k10: Figura 23 com ${ORIG.length} nomes originais × ${PT.length}`);
const TOOLS = { 1: 'SAM 3 · ensaios', 2: 'SIFT', 3: 'SIFT', 6: 'RoMa v2', 7: 'MoGe-2' };
const GROUPS = [
  { t: 'Imagens', from: 0, to: 1 },
  { t: 'Poses das câmeras e nuvem esparsa', from: 2, to: 5 },
  { t: 'Amostragem densa e mapas', from: 6, to: 7 },
  { t: 'Saída', from: 8, to: 8 },
];

/* ---------- recortes (pixels das imagens) e escalas, todas ≤ 1 ---------- */
const SAM_RECT = [62, 132, 156, 284]; // extintor no painel (a) da Figura 26; o painel (b) começa em x = 400
const K_SAM = 0.76;
const R_FISH = [1234, 273, 1240, 613]; // feições SIFT sobre duas vistas fisheye (captura original da Figura 27)
const K_FISH = 0.35;
const R_LENS = [4, 389, 556, 50]; // painel de configuração: Fisheye (thin prism) · Camera / lens
const K_LENS = 0.72;
const R_MOGE = [40, 740, 664, 50]; // painel de configuração: MoGe-2 base · Geometry model
const K_MOGE = 0.7;
const MOGE_RECTS = [
  ['fotografia', [0, 33, 403, 404]],
  ['profundidade relativa', [414, 33, 404, 404]],
  ['normais', [829, 33, 404, 404]],
];
const K28 = 0.495;

function pipeline() {
  const ol = h('ol', { class: 'k10__steps' });
  PT.forEach((t, i) => {
    ol.append(
      h(
        'li',
        { class: `k10__step ${TOOLS[i] ? 'k10__step--tool' : ''}`, 'data-i': String(i) },
        h('span', { class: 'k10__n t-num' }, String(i + 1)),
        h('span', { class: 'k10__pt' }, t),
        h('span', { class: 'k10__orig' }, ORIG[i]),
        TOOLS[i] ? h('span', { class: 'k10__tool' }, TOOLS[i]) : null,
      ),
    );
  });
  const groups = h(
    'div',
    { class: 'k10__groups', 'aria-hidden': 'true' },
    GROUPS.map((g) => h('span', { style: { gridColumn: `${g.from + 1} / ${g.to + 2}` } }, g.t)),
  );
  return h('section', { class: 'k10__pipe', 'aria-label': 'Etapas da preparação no Spirula Studio (Figura 23)' }, groups, ol);
}

/** Esquema explicativo (versão completa): poucas feições locais (SIFT) × correspondências em muitas regiões (RoMa v2). */
function matchSchema() {
  const W = 280;
  const H = 214;
  const svg = s('svg', { class: 'k10__schema', viewBox: `0 0 ${W} ${H}`, width: 290, height: Math.round((H * 290) / W), role: 'img', 'aria-label': 'Esquema explicativo: poucas correspondências entre feições locais (SIFT) e correspondências em muitas regiões das vistas (RoMa v2)' });
  const pair = (y, label, pts, cls) => {
    const g = s('g', { class: cls });
    g.append(s('text', { x: 0, y: y - 8, class: 'k10__schema-k' }, label));
    g.append(s('rect', { x: 0, y, width: 112, height: 70, class: 'k10__schema-frame' }));
    g.append(s('rect', { x: 168, y, width: 112, height: 70, class: 'k10__schema-frame' }));
    for (const [a, b] of pts) {
      g.append(s('line', { x1: 8 + a * 96, y1: y + 8 + b * 54, x2: 176 + a * 96 - 6, y2: y + 8 + b * 54 + 3, class: 'k10__schema-link' }));
      g.append(s('circle', { cx: 8 + a * 96, cy: y + 8 + b * 54, r: 2.6, class: 'k10__schema-pt' }));
      g.append(s('circle', { cx: 176 + a * 96 - 6, cy: y + 8 + b * 54 + 3, r: 2.6, class: 'k10__schema-pt' }));
    }
    return g;
  };
  svg.append(pair(22, 'SIFT · feições locais', [[0.12, 0.2], [0.78, 0.15], [0.45, 0.62], [0.9, 0.85]], 'k10__schema--sift'));
  const dense = [];
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) dense.push([0.06 + i * 0.17, 0.08 + j * 0.28]);
  svg.append(pair(132, 'RoMa v2 · correspondências densas', dense, 'k10__schema--roma'));
  return svg;
}

/** Bloco de um modelo integrado. */
function model({ name, step, desc, media, note, caveat, src, cls = '' }) {
  return h(
    'article',
    { class: `k10__model ${cls}` },
    h('p', { class: 'k10__mstep' }, step),
    h('h3', { class: 'k10__mname' }, name),
    h('p', { class: 'k10__mdesc' }, desc),
    h('div', { class: 'k10__media' }, media),
    caveat ? h('p', { class: 'k10__caveat' }, caveat) : null,
    note ? h('p', { class: 'k10__mnote' }, note) : null,
    h('p', { class: 'k10__src' }, src),
  );
}

/** Imagem com rótulo curto embaixo. */
const labeled = (el, label) => h('figure', { class: 'k10__lab' }, el, h('figcaption', {}, label));

export default {
  status: 'final',
  steps: 0,
  preload: [F[26].file, F[28].file, scrSrc('corresp'), scrSrc('config')],
  render() {
    const head = h(
      'header',
      { class: 'k10__head' },
      h('h2', { class: 'k10__title' }, 'Preparação dos dados no Spirula Studio'),
      h('p', { class: 'k10__meta' }, h('b', {}, 'Spirula Studio v2026.10.16'), ' · código aberto'),
    );

    const lead = h(
      'p',
      { class: 'k10__lead' },
      'Modelos de IA de outras equipes, integrados ao programa: os parâmetros treinados são baixados à parte e carregados pelo próprio Spirula Studio',
      h('span', { class: 'k10__pg' }, `TCC, p. ${P['modelos-integrados'].src.printedPage}`),
    );

    const sam = model({
      name: 'SAM 3',
      step: 'etapa 2 · Masks',
      desc: 'localiza objetos e delimita seus pixels (segmentação)',
      media: h(
        'div',
        { class: 'k10__row' },
        labeled(figCrop({ n: 26, rect: SAM_RECT, scale: K_SAM, alt: 'Recorte da fotografia com extintor (Figura 26a)' }), 'fotografia'),
        labeled(figCrop({ n: 26, rect: [SAM_RECT[0] + 400, SAM_RECT[1], SAM_RECT[2], SAM_RECT[3]], scale: K_SAM, alt: 'Recorte equivalente da máscara do extintor (Figura 26b)' }), 'máscara'),
      ),
      caveat: 'Usado em ensaios; aplicação ao conjunto definitivo não comprovada integralmente (cobertura indeterminada).',
      src: `Figura 26 (p. ${F[26].printedPage}): demonstração posterior; recortes dos painéis a e b. TCC, p. 97, 151.`,
      cls: 'k10__model--sam',
    });

    const sift = model({
      name: 'SIFT',
      step: 'etapas 3–4 · Features e Matching',
      desc: 'descreve detalhes locais para reencontrá-los em outra vista',
      media: h(
        'div',
        { class: 'k10__stack' },
        shot('corresp', {
          rect: R_FISH,
          scale: K_FISH,
          className: 'k10__shot',
          alt: 'Duas imagens fisheye da sala com as feições SIFT marcadas por círculos verdes',
          cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. ${F[27].printedPage}).`,
        }),
        h(
          'div',
          { class: 'k10__param' },
          shot('config', {
            rect: R_LENS,
            scale: K_LENS,
            className: 'k10__shot',
            alt: 'Configuração Camera / lens: Fisheye (thin prism)',
            cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31: painel de configuração da preparação (mesma configuração da Figura 24, TCC, p. 57).',
          }),
        ),
      ),
      note: 'Correspondências aceitas e projeção Fisheye (thin prism) → poses das câmeras e nuvem esparsa (etapa 5).',
      src: `Capturas de tela do autor no Spirula Studio, 29 out. 2026 (original da Fig. 27, p. ${F[27].printedPage}; configuração da Fig. 24, p. 57).`,
      cls: 'k10__model--sift',
    });

    const roma = model({
      name: 'RoMa v2',
      step: 'etapa 7 · Dense point cloud',
      desc: 'estima pares de posições equivalentes em muitas regiões das vistas',
      media: matchSchema(),
      note: 'Amplia a amostragem das superfícies → nuvem densa intermediária.',
      src: 'Esquema explicativo elaborado para esta apresentação; não é registro do processamento. TCC, p. 60–61.',
      cls: 'k10__model--roma',
    });

    const moge = model({
      name: 'MoGe-2',
      step: 'etapa 8 · Depth',
      desc: 'estima, de uma imagem, quais partes estão mais próximas ou distantes (cinza, sem escala física) e a direção de cada superfície (cores)',
      media: h(
        'div',
        { class: 'k10__stack' },
        h(
          'div',
          { class: 'k10__row' },
          MOGE_RECTS.map(([lbl, rect]) => labeled(figCrop({ n: 28, rect, scale: K28, alt: `Figura 28, ${lbl}` }), lbl)),
        ),
        h(
          'div',
          { class: 'k10__param' },
          shot('config', {
            rect: R_MOGE,
            scale: K_MOGE,
            className: 'k10__shot',
            alt: 'Configuração Geometry model: MoGe-2 base',
            cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31: painel de configuração da preparação (mesma configuração da Figura 24, TCC, p. 57).',
          }),
        ),
      ),
      note: 'No treinamento adotado: normais com peso 0,01; profundidade com peso zero. Vidros, reflexos e oclusões podem comprometer a estimativa.',
      src: `Figura 28 (p. ${F[28].printedPage}): fotografia e mapas da mesma vista; painel de configuração, 29 out. 2026 (Quadro 5, p. 57). TCC, p. ${P['uso-mapas'].src.printedPage}.`,
      cls: 'k10__model--moge',
    });

    return h(
      'div',
      { class: 'k10' },
      head,
      h(
        'div',
        { class: 'k10__stage' },
        pipeline(),
        h('div', { class: 'k10__body' }, lead, h('div', { class: 'k10__models' }, sam, sift, roma, moge)),
        refsLine(['carion2026', 'lowe2004', 'edstedt2025', 'wangmoge2025', 'spirula2026a'], { className: 'k10__refs' }),
      ),
    );
  },
};
