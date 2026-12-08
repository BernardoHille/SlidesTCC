/**
 * Apresentação definitiva · slide 08 · Preparação dos dados no Spirula Studio: fluxo e modelos
 * (estado único, tema claro, 35 s). Par do slide 09 (resultados intermediários), com a mesma faixa de etapas.
 *
 * Origem: versão completa, slide 10, estado 0 (s10) e versão consolidada, slide 10 (k10), recompostos com menos
 * texto e imagens maiores.
 *   · Faixa das nove etapas da Figura 23 (p. 56), na ordem da interface, agrupadas em quatro fases, com o modelo
 *     usado em cada etapa (Quadro 5, p. 57): SAM 3 · ensaios, SIFT, RoMa v2 e MoGe-2.
 *   · Quatro blocos, um por modelo, na ordem do fluxo: nome, uma frase e a imagem real correspondente.
 *       SAM 3 (etapa 2): Figura 26 (p. 59), recortes equivalentes dos painéis a e b; demonstração posterior;
 *         geração automática de máscaras desativada no alinhamento de referência (p. 59, 97).
 *       SIFT (etapas 3 e 4): uma das vistas fisheye da captura original da Figura 27 (p. 60), com as feições.
 *       RoMa v2 (etapa 7): esquema explicativo feições locais × correspondências densas (não é registro).
 *       MoGe-2 (etapa 8): painéis b e c da Figura 28 (p. 61): profundidade relativa e normais.
 * Saíram (sem perda: slides arquivados s10/k10 e material suplementar): nomes da interface em itálico, versão do
 * programa e frase sobre os parâmetros treinados, painel de configuração, segunda vista fisheye, painel a da
 * Figura 28, pesos de normais e profundidade, vidros e reflexos, páginas do TCC ao lado de cada frase.
 * Recortes sem ampliação (escala ≤ 1) e sem alterar pixels.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { s } from '../components/gs-diagrams.js';
import { SCR, shot, scrSrc, q5 } from '../short/f08-preparacao.js';

const P = Object.fromEntries(['modelos-integrados', 'etapas', 'sam3', 'sam3-cobertura'].map((k) => [k, rd(`preparacao.${k}`)]));
const M = Object.fromEntries(['sam3-desc', 'fig26-posterior', 'sift-desc', 'roma-desc', 'profundidade-desc', 'normais-desc'].map((k) => [k, rd(`metodo.${k}`)]));
const F = Object.fromEntries([23, 26, 27, 28].map((n) => [n, figure(n)]));

// conferências: o texto do slide resume estes itens do TCC
if (!/SAM 3, MoGe-2, RoMa v2/.test(P['modelos-integrados'].value)) throw new Error('g08: preparacao.modelos-integrados');
if (P['sam3-cobertura'].value !== 'indeterminada' || !/Ensaiado/.test(P.sam3.value)) throw new Error('g08: SAM 3');
if (!/No alinhamento de referência, a geração automática de máscaras estava desativada/.test(P.sam3.value)) throw new Error('g08: preparacao.sam3 · máscaras automáticas');
if (!/demonstração posterior/.test(M['fig26-posterior'].value)) throw new Error('g08: metodo.fig26-posterior');
if (!/localiza objetos e delimita os pixels/.test(M['sam3-desc'].value)) throw new Error('g08: metodo.sam3-desc');
if (!/detalhes/.test(M['sift-desc'].value)) throw new Error('g08: metodo.sift-desc');
if (!/estimou pares de posições equivalentes em muitas regiões das vistas/.test(M['roma-desc'].value)) throw new Error('g08: metodo.roma-desc');
if (!/profundidade relativa/.test(M['profundidade-desc'].value) || !/direção perpendicular a cada superfície/.test(M['normais-desc'].value)) throw new Error('g08: mapas geométricos');
q5('Máscaras', 'Geração automática', 'desativadas na execução de referência');
q5('Feições e pares', 'SIFT');
q5('Reconstrução densa', 'RoMa v2');
q5('Mapas geométricos', 'MoGe-2', 'Profundidade relativa e normais');
if (F[26].printedPage !== 59 || F[27].printedPage !== 60 || F[28].printedPage !== 61) throw new Error('g08: páginas das Figuras 26 a 28');
if (!/\(a\) fotografia; \(b\) máscara/.test(F[26].panels) || !/\(b\) profundidade relativa; \(c\) normais/.test(F[28].panels)) throw new Error('g08: painéis das Figuras 26 e 28');
if (!SCR.corresp.when.startsWith('29 out. 2026')) throw new Error('g08: data da captura das correspondências');

/* ---------- faixa das nove etapas (compartilhada com o slide 09) ---------- */
// nomes originais da interface (research-data, na ordem da Figura 23)
const ORIG = P.etapas.value.replace(' e ', ', ').split(', ');
/** Nomes em português da Figura 23 (caixas do fluxograma), na ordem da interface. */
export const PT = ['Importação das imagens', 'Máscaras', 'Extração de feições', 'Correspondência', 'Mapeamento', 'Nivelamento', 'Reconstrução da nuvem densa', 'Estimativas geométricas', 'Finalização'];
if (ORIG.length !== PT.length) throw new Error(`g08: Figura 23 com ${ORIG.length} nomes originais × ${PT.length}`);
if (ORIG[4] !== 'Mapping' || ORIG[6] !== 'Dense point cloud') throw new Error('g08: ordem das etapas da Figura 23');
const TOOLS = { 1: 'SAM 3 · ensaios', 2: 'SIFT', 3: 'SIFT', 6: 'RoMa v2', 7: 'MoGe-2' };
/** Fases da faixa: índice da primeira e da última etapa de cada uma. */
export const GROUPS = [
  { t: 'Imagens', from: 0, to: 1 },
  { t: 'Poses das câmeras e nuvem esparsa', from: 2, to: 5 },
  { t: 'Amostragem densa e mapas', from: 6, to: 7 },
  { t: 'Saída', from: 8, to: 8 },
];

function pipeline() {
  const ol = h('ol', { class: 'g08__steps' });
  PT.forEach((t, i) => {
    const first = GROUPS.some((g) => g.from === i && i > 0);
    ol.append(
      h(
        'li',
        { class: `g08__step ${TOOLS[i] ? 'g08__step--tool' : ''} ${first ? 'g08__step--first' : ''}`, title: ORIG[i] },
        h('span', { class: 'g08__n t-num' }, String(i + 1)),
        h('span', { class: 'g08__pt' }, t),
        TOOLS[i] ? h('span', { class: 'g08__tool' }, TOOLS[i]) : null,
      ),
    );
  });
  const groups = h(
    'div',
    { class: 'g08__groups', 'aria-hidden': 'true' },
    GROUPS.map((g) => h('span', { class: g.from > 0 ? 'g08__group--first' : '', style: { gridColumn: `${g.from + 1} / ${g.to + 2}` } }, g.t)),
  );
  return h('section', { class: 'g08__pipe', 'aria-label': 'Etapas da preparação no Spirula Studio (Figura 23)' }, groups, ol);
}

/* ---------- recortes (pixels das imagens) e escalas, todas ≤ 1; altura comum de 291 px ---------- */
const SAM_RECT = [52, 118, 180, 300]; // extintor no painel (a) da Figura 26; o painel (b) começa em x = 400
const K_SAM = 0.97; // 175 × 291
const R_VIEW = [1234, 273, 613, 613]; // uma vista fisheye com as feições SIFT (captura original da Figura 27)
const K_VIEW = 291 / 613; // 0,475
const MAPS = [
  ['profundidade relativa', [414, 33, 404, 404], 'Figura 28, painel b: mapa de profundidade relativa de uma fotografia fisheye, em tons de cinza'],
  ['normais', [829, 33, 404, 404], 'Figura 28, painel c: mapa de normais da mesma fotografia, em cores'],
];
const K28 = 0.72; // 291 × 291

/**
 * Esquema explicativo: poucas feições locais (SIFT) × correspondências em muitas regiões das vistas (RoMa v2).
 * Cada par de quadros representa duas vistas; a segunda fica deslocada para que cada ligação apareça separada.
 */
function matchSchema() {
  const W = 320;
  const H = 291;
  const FW = 132; // largura de cada vista
  const FH = 80;
  const ST = 20; // deslocamento vertical da segunda vista
  const X2 = W - FW - 1; // início da segunda vista
  const PAD = 12;
  const svg = s('svg', { class: 'g08__schema', viewBox: `0 0 ${W} ${H}`, width: W, height: H, role: 'img', 'aria-label': 'Esquema explicativo: poucas correspondências entre feições locais (SIFT) e correspondências em muitas regiões das vistas (RoMa v2)' });
  const pair = (y, name, label, pts, cls) => {
    const g = s('g', { class: cls });
    g.append(s('text', { x: 0, y: y - 12, class: 'g08__schema-k' }, s('tspan', { class: 'g08__schema-name' }, name), ` · ${label}`));
    const links = s('g', {});
    const dots = s('g', {});
    for (const [a, b] of pts) {
      const x1 = 1 + PAD + a * (FW - 2 * PAD);
      const y1 = y + PAD + b * (FH - 2 * PAD);
      const x2 = X2 + PAD + a * (FW - 2 * PAD);
      const y2 = y1 + ST;
      links.append(s('line', { x1, y1, x2, y2, class: 'g08__schema-link' }));
      dots.append(s('circle', { cx: x1, cy: y1, class: 'g08__schema-pt' }), s('circle', { cx: x2, cy: y2, class: 'g08__schema-pt' }));
    }
    g.append(s('rect', { x: 1, y, width: FW, height: FH, class: 'g08__schema-frame' }), s('rect', { x: X2, y: y + ST, width: FW, height: FH, class: 'g08__schema-frame' }), links, dots);
    return g;
  };
  svg.append(pair(30, 'SIFT', 'feições locais', [[0.08, 0.1], [0.7, 0.0], [0.4, 0.5], [0.95, 0.85], [0.15, 1]], 'g08__schema--sift'));
  const dense = [];
  for (let i = 0; i < 7; i++) for (let j = 0; j < 5; j++) dense.push([i / 6, j / 4]);
  svg.append(pair(H - FH - ST - 1, 'RoMa v2', 'correspondências densas', dense, 'g08__schema--roma'));
  return svg;
}

/** Imagem com rótulo curto embaixo. */
const labeled = (el, label) => h('figure', { class: 'g08__lab' }, el, h('figcaption', {}, label));

/** Bloco de um modelo integrado: etapa, nome, uma frase, imagem, ressalva (se houver) e crédito. */
function model({ name, step, desc, media, caveat, src, cls = '' }) {
  return h(
    'article',
    { class: `g08__model ${cls}` },
    h('h3', { class: 'g08__mhead' }, h('span', { class: 'g08__mn t-num', title: 'etapa' }, step), h('span', { class: 'g08__mname' }, name)),
    h('p', { class: 'g08__mdesc' }, desc),
    h('div', { class: 'g08__media' }, media),
    // com ressalva, o crédito segue na mesma linha; sem ressalva, fica sozinho abaixo da imagem
    caveat ? h('p', { class: 'g08__caveat' }, caveat, h('span', { class: 'g08__src' }, src)) : h('p', { class: 'g08__src' }, src),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [F[26].file, F[28].file, scrSrc('corresp')],
  render() {
    const head = h('header', { class: 'g08__head' }, h('h2', { class: 'g08__title' }, 'Preparação dos dados no Spirula Studio'));

    const sam = model({
      name: 'SAM 3',
      step: '2',
      desc: 'localiza objetos e delimita seus pixels',
      media: h(
        'div',
        { class: 'g08__row' },
        labeled(figCrop({ n: 26, rect: SAM_RECT, scale: K_SAM, alt: 'Recorte da fotografia com extintor (Figura 26a)' }), 'fotografia'),
        labeled(figCrop({ n: 26, rect: [SAM_RECT[0] + 400, SAM_RECT[1], SAM_RECT[2], SAM_RECT[3]], scale: K_SAM, alt: 'Recorte equivalente da máscara do extintor (Figura 26b)' }), 'máscara'),
      ),
      caveat: 'Demonstração posterior; máscaras automáticas desativadas no alinhamento de referência.',
      src: `Figura 26 (TCC, p. ${F[26].printedPage}).`,
      cls: 'g08__model--sam',
    });

    const sift = model({
      name: 'SIFT',
      step: '3–4',
      desc: 'descreve detalhes locais para reencontrá-los em outra vista',
      media: labeled(
        shot('corresp', {
          rect: R_VIEW,
          scale: K_VIEW,
          className: 'g08__shot',
          alt: 'Imagem fisheye da sala com as feições SIFT marcadas por círculos verdes',
          cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. ${F[27].printedPage}).`,
        }),
        'feições detectadas',
      ),
      src: `Original da Figura 27 (TCC, p. ${F[27].printedPage}).`,
      cls: 'g08__model--sift',
    });

    const roma = model({
      name: 'RoMa v2',
      step: '7',
      desc: 'estima pares de posições equivalentes em muitas regiões das vistas',
      media: matchSchema(),
      src: 'Esquema explicativo; não é registro do processamento.',
      cls: 'g08__model--roma',
    });

    const moge = model({
      name: 'MoGe-2',
      step: '8',
      desc: 'estima profundidade relativa e a direção de cada superfície',
      media: h(
        'div',
        { class: 'g08__row' },
        MAPS.map(([lbl, rect, alt]) => labeled(figCrop({ n: 28, rect, scale: K28, alt }), lbl)),
      ),
      src: `Figura 28 (TCC, p. ${F[28].printedPage}).`,
      cls: 'g08__model--moge',
    });

    return h(
      'div',
      { class: 'g08' },
      head,
      h(
        'div',
        { class: 'g08__stage' },
        pipeline(),
        h('div', { class: 'g08__models' }, sam, sift, roma, moge),
        refsLine(['spirula2026a', 'carion2026', 'lowe2004', 'edstedt2025', 'wangmoge2025'], { className: 'g08__refs' }),
      ),
    );
  },
};
