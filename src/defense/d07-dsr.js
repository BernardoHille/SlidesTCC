/**
 * Defesa · slide 07: Design Science Research (estado único; condensa o slide 07 da versão completa).
 * Parte III: Método. Tema terra.
 *
 * Mantém: caracterização (TCC, p. 48), as seis atividades da DSRM com os nomes do Quadro 3
 * (data/frames.json, coluna 1), o arco de iteração (Peffers et al., 2007) e o destaque de
 * Design e desenvolvimento, desdobrado nas frentes da coluna 2 do Quadro 3.
 * O texto curto sob as demais atividades é síntese da coluna "Aplicação nesta pesquisa" (adaptação,
 * indicada na linha de fonte). Mensagem: frase do TCC (metodo.artefato-meio, p. 48; Santos, 2018).
 * Saem da tela (continuam na versão completa, slide 07, e nas notas): sínteses longas de cada
 * atividade, indicações de slide e a linha de Gregor e Hevner (2013) sobre a apresentação separada.
 */
import { h } from '../core/dom.js';
import { frame, rd, sentenceCase } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const Q3 = frame('quadro-03');
const MEIO = rd('metodo.artefato-meio');
const CAR = rd('pesquisa.caracterizacao');

// síntese curta da coluna "Aplicação nesta pesquisa" (adaptação; o texto integral fica nas notas)
const SHORT = [
  'Documentação de exposições; seleção da exposição-caso',
  'Requisitos do artefato',
  null, // Design e desenvolvimento: frentes abaixo
  'Protótipo no navegador, em um cenário de uso',
  'Inspeção técnica com base nos requisitos',
  'Artefato e procedimento sistematizado',
];
// frentes de Design e desenvolvimento (Quadro 3, coluna 2, na ordem do quadro)
const FRONTS = ['Captura', 'Preparação dos dados', 'Reconstrução por Gaussian Splatting', 'Modelagem complementar', 'Ambiente web'];

const ACTS = Q3.rows.map((r, i) => {
  if (!r[0]) throw new Error('Quadro 3 sem nome de atividade');
  return { n: i + 1, name: r[0], short: SHORT[i] };
});
if (ACTS.length !== 6) throw new Error(`Quadro 3 com ${ACTS.length} atividades (esperadas 6)`);
const DESIGN = 2;
if (!/^Design e desenvolvimento$/.test(ACTS[DESIGN].name)) throw new Error('Quadro 3: terceira atividade inesperada');
// as frentes precisam constar da coluna 2 do Quadro 3
const APP3 = Q3.rows[DESIGN][1].toLowerCase();
for (const f of ['captura', 'preparação dos dados', 'reconstrução por gaussian splatting', 'modelagem complementar', 'ambiente web']) {
  if (!APP3.includes(f)) throw new Error(`Quadro 3: frente "${f}" ausente da coluna 2`);
}
const CAR_HEAD = CAR.value.replace(/,\s*adotando Design Science Research \(DSR\)$/, '');
if (CAR_HEAD === CAR.value) throw new Error('pesquisa.caracterizacao: redação inesperada');

// geometria do fluxograma (px no palco): coluna de Design e desenvolvimento mais larga
const COLS = [236, 236, 360, 236, 236, 236];
const GAP = 28;
const W = COLS.reduce((a, b) => a + b, 0) + GAP * (COLS.length - 1); // 1680
const cx = (i) => COLS.slice(0, i).reduce((a, b) => a + b + GAP, 0) + COLS[i] / 2;

function iterationArc() {
  const svg = s('svg', { class: 'd07__arc', viewBox: `0 0 ${W} 64`, width: W, height: 64, 'aria-hidden': 'true' });
  const y = 18;
  const [x2, x3, x5, x6] = [cx(1), cx(2), cx(4), cx(5)];
  // linha de retorno: avaliação e comunicação → objetivos e design (modelo de Peffers et al., 2007)
  svg.append(s('path', { class: 'd07__arc-line', d: `M${x6} 60 V${y + 8} Q${x6} ${y} ${x6 - 8} ${y} H${x2 + 8} Q${x2} ${y} ${x2} ${y + 8} V54` }));
  svg.append(s('path', { class: 'd07__arc-line', d: `M${x5} 60 V${y}` }));
  svg.append(s('path', { class: 'd07__arc-line', d: `M${x3} ${y} V54` }));
  for (const x of [x2, x3]) svg.append(s('path', { class: 'd07__arc-line', d: `M${x - 7} 46 L${x} 56 L${x + 7} 46` }));
  const lx = (x3 + x5) / 2;
  svg.append(s('rect', { class: 'd07__arc-bg', x: lx - 215, y: y - 15, width: 430, height: 30 }));
  svg.append(s('text', { class: 'd07__arc-label', x: lx, y: y + 6, 'text-anchor': 'middle' }, 'iteração do processo (Peffers et al., 2007)'));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  render() {
    const head = h(
      'header',
      { class: 'd07__head' },
      h('h2', { class: 'd07__title' }, 'Design Science Research'),
      h(
        'p',
        { class: 'd07__char' },
        h('span', {}, CAR_HEAD),
        h('span', { class: 'd07__sep', 'aria-hidden': 'true' }, '·'),
        h('strong', {}, 'DSRM: seis atividades iterativas'),
        h('span', { class: 'd07__pg' }, `TCC, p. ${CAR.src.printedPage}`),
      ),
    );

    const flow = h(
      'section',
      { class: 'd07__flow', 'aria-label': 'Atividades da DSRM nesta pesquisa' },
      iterationArc(),
      h(
        'ol',
        { class: 'd07__acts', style: { gridTemplateColumns: COLS.map((c) => `${c}px`).join(' '), columnGap: `${GAP}px` } },
        ACTS.map((a, i) =>
          h(
            'li',
            { class: `d07__act ${i === DESIGN ? 'd07__act--on' : ''}` },
            h('p', { class: 'd07__num t-num' }, String(a.n)),
            h('h3', { class: 'd07__name' }, a.name),
            i === DESIGN
              ? h('ul', { class: 'd07__fronts' }, FRONTS.map((f) => h('li', {}, f)))
              : h('p', { class: 'd07__short' }, a.short),
          ),
        ),
      ),
      h('p', { class: 'd07__src' }, `Atividades: Quadro 3 – ${sentenceCase(Q3.title)} (TCC, p. ${Q3.printedPage}); texto sob cada atividade: síntese da coluna "${Q3.columns[1]}". Fonte: ${Q3.source.replace(/^e/, 'E')}`),
    );

    const msg = h(
      'section',
      { class: 'd07__msg' },
      h('p', { class: 'd07__quote' }, `${MEIO.value}.`, h('span', { class: 'd07__qsrc' }, `TCC, p. ${MEIO.src.printedPage}`)),
    );

    return h('div', { class: 'd07' }, head, flow, msg, refsLine(['santos2018', 'peffers2007', 'gregor2013'], { className: 'd07__refs' }));
  },
};
