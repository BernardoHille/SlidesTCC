/**
 * Slide 07 — Design Science Research (definitivo, Etapa 3). Parte III — Método.
 *
 * Caracterização (TCC, p. 48): pesquisa aplicada, exploratória e qualitativa; DSR (Santos, 2018);
 * DSRM em seis atividades iterativas (Peffers et al., 2007); apresentação separada de método,
 * resultados, avaliação e interpretação (Gregor; Hevner, 2013).
 *
 * Fluxograma: nomes das seis atividades lidos do Quadro 3 (data/frames.json, coluna 1) e produtos
 * sem reescrita; o texto sob cada atividade é síntese da coluna 2, indicada como adaptação; os produtos
 * (coluna 3) ficam nas notas, para não reproduzir o quadro inteiro.
 * O arco de iteração segue o modelo de Peffers et al. (2007): o processo não é estritamente linear.
 *
 * Passo 1: desdobra "Design e desenvolvimento" nas frentes do Quadro 3 e indica onde cada atividade
 * aparece nos Resultados (slides 08–17).
 */
import { h } from '../core/dom.js';
import { frame, rd, sentenceCase } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const Q3 = frame('quadro-03');
const M = Object.fromEntries(['artefato-meio', 'dsrm-iterativa', 'gregor-separacao', 'requisitos-refinados'].map((k) => [k, rd(`metodo.${k}`)]));
const CAR = rd('pesquisa.caracterizacao');

// síntese curta da coluna "Aplicação nesta pesquisa" (adaptação; o texto integral fica nas notas)
const SYN = [
  'Problema de documentação de exposições; seleção e reconhecimento da exposição-caso',
  'Fundamentação e caracterização convertidas em requisitos museológicos, técnicos, de reconstrução e de interação',
  'Captura, preparação dos dados, reconstrução por Gaussian Splatting, modelagem complementar e ambiente web',
  'Execução do protótipo em navegador em um cenário de uso integrado',
  'Inspeção técnica do artefato com base na matriz de requisitos',
  'Apresentação do artefato e sistematização do procedimento',
];
// onde cada atividade aparece nesta apresentação (passo 1)
const WHERE = ['slide 08', 'Quadro 4 · verificado no slide 17', null, null, 'slide 17', null];

const ACTS = Q3.rows.map((r, i) => {
  if (!r[0]) throw new Error('Quadro 3 sem nome de atividade');
  return { n: i + 1, name: r[0], app: r[1], product: r[2], syn: SYN[i], where: WHERE[i] };
});
if (ACTS.length !== 6) throw new Error(`Quadro 3 com ${ACTS.length} atividades (esperadas 6)`);
const DESIGN = 2; // índice de "Design e desenvolvimento"
if (!/^Design e desenvolvimento$/.test(ACTS[DESIGN].name)) throw new Error('Quadro 3: terceira atividade inesperada');

// frentes de "Design e desenvolvimento" (Quadro 3, coluna 2) → slides de Resultados
const FRONTS = [
  { t: 'Captura', sl: '09' },
  { t: 'Preparação dos dados', sl: '10' },
  { t: 'Reconstrução por Gaussian Splatting', sl: '11–12' },
  { t: 'Modelagem complementar', sl: '13' },
  { t: 'Ambiente web', sl: '14–15' },
];

// geometria do fluxograma (px no palco)
const COL_W = 252;
const GAP = 33.6;
const cx = (i) => i * (COL_W + GAP) + COL_W / 2;

function iterationArc() {
  const W = 6 * COL_W + 5 * GAP;
  const svg = s('svg', { class: 's07__arc', viewBox: `0 0 ${W} 64`, width: W, height: 64, 'aria-hidden': 'true' });
  const y = 18;
  const x5 = cx(4);
  const x6 = cx(5);
  const x2 = cx(1);
  const x3 = cx(2);
  // linha de retorno: avaliação e comunicação → objetivos e design
  svg.append(s('path', { class: 's07__arc-line', d: `M${x6} 60 V${y + 8} Q${x6} ${y} ${x6 - 8} ${y} H${x2 + 8} Q${x2} ${y} ${x2} ${y + 8} V54` }));
  svg.append(s('path', { class: 's07__arc-line', d: `M${x5} 60 V${y}` }));
  svg.append(s('path', { class: 's07__arc-line', d: `M${x3} ${y} V54` }));
  for (const x of [x2, x3]) svg.append(s('path', { class: 's07__arc-head', d: `M${x - 7} 46 L${x} 56 L${x + 7} 46` }));
  const lx = (x3 + x5) / 2;
  svg.append(s('rect', { class: 's07__arc-bg', x: lx - 205, y: y - 14, width: 410, height: 28 }));
  svg.append(s('text', { class: 's07__arc-label', x: lx, y: y + 6, 'text-anchor': 'middle' }, 'iteração do processo (Peffers et al., 2007)'));
  return svg;
}

export default {
  status: 'final',
  steps: 1,
  render() {
    const head = h(
      'header',
      { class: 's07__head' },
      h('h2', { class: 's07__title' }, 'Construir e inspecionar um artefato como meio de investigação'),
      h(
        'p',
        { class: 's07__char' },
        h('span', {}, 'Pesquisa aplicada, exploratória e qualitativa'),
        h('span', { class: 's07__sep', 'aria-hidden': 'true' }, '·'),
        h('strong', {}, 'Design Science Research (DSR)'),
        h('span', { class: 's07__sep', 'aria-hidden': 'true' }, '·'),
        h('span', {}, 'operacionalizada pela DSRM (Design Science Research Methodology), em seis atividades'),
        h('span', { class: 's07__pg' }, `TCC, p. ${CAR.src.printedPage}`),
      ),
      refsLine(['santos2018', 'peffers2007', 'gregor2013']),
    );

    const flow = h(
      'section',
      { class: 's07__flow', 'aria-label': 'Atividades da DSRM nesta pesquisa' },
      iterationArc(),
      h(
        'ol',
        { class: 's07__acts' },
        ACTS.map((a, i) =>
          h(
            'li',
            { class: `s07__act ${i === DESIGN ? 's07__act--on' : ''}` },
            h('p', { class: 's07__num t-num' }, String(a.n)),
            h('h3', { class: 's07__name' }, a.name),
            h('p', { class: 's07__syn' }, a.syn),
            h('p', { class: 's07__where', 'data-step': '1', 'data-step-fx': 'fade' }, a.where ? `→ ${a.where}` : ''),
          ),
        ),
      ),
      h('p', { class: 's07__src' }, `Atividades: Quadro 3 – ${sentenceCase(Q3.title)} (TCC, p. ${Q3.printedPage}); texto sob cada atividade: síntese da coluna "${Q3.columns[1]}". Fonte: ${Q3.source.replace(/^e/, 'E')}`),
    );

    // passo 1 — desdobramento de Design e desenvolvimento
    const fronts = h(
      'section',
      { class: 's07__fronts', 'data-step': '1' },
      h('p', { class: 's07__fronts-k' }, 'Design e desenvolvimento, nos Resultados'),
      h(
        'ol',
        {},
        FRONTS.map((f) => h('li', {}, h('span', { class: 's07__ft' }, f.t), h('span', { class: 's07__fs t-num' }, `slide ${f.sl}`))),
      ),
      h('p', { class: 's07__gh' }, 'Método, resultados, avaliação e interpretação apresentados separadamente', h('span', { class: 's07__pg' }, 'Gregor; Hevner, 2013, p. 349–351')),
    );

    return h('div', { class: 's07' }, head, flow, fronts);
  },
};
