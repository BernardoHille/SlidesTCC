/**
 * Versão de 15 min · slide 06: Design Science Research (estado único, 35 s). Parte III: Método. Tema terra.
 * Composição: caracterização (pesquisa aplicada, exploratória e qualitativa; TCC p. 48); as seis
 * atividades da DSRM (Quadro 3, p. 48; Peffers et al., 2007) com nomes abreviados e um rótulo curto sob
 * cada uma, síntese da coluna "Aplicação nesta pesquisa"; destaque de Design e desenvolvimento (abreviado
 * "Desenvolvimento", como no pedido do autor; o nome integral consta da linha de fonte) com três
 * palavras (captura, reconstrução, integração em navegador: Quadro 3 e p. 52, "O desenvolvimento articulou
 * a captura, a preparação dos dados e a reconstrução espacial com a modelagem complementar e a integração
 * em navegador"); arco de iteração; mensagem: "Construção e avaliação do artefato como meio de
 * investigação" (síntese de p. 48: "A construção e a inspeção do artefato foram meios de investigar...";
 * Santos, 2018).
 * Rótulo da atividade 6: "sistematização do procedimento" segue o Quadro 3 ("Apresentação do artefato e
 * sistematização do procedimento realizado").
 * Saíram da tela (versão completa, slide 07, e notas): nomes integrais das atividades (ficam na linha de
 * fonte como referência ao Quadro 3), as cinco frentes do desenvolvimento e "DSRM: seis atividades
 * iterativas" (dito pelo arco de iteração).
 */
import { h } from '../core/dom.js';
import { frame, rd, sentenceCase } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const Q3 = frame('quadro-03');
const MEIO = rd('metodo.artefato-meio');
const CAR = rd('pesquisa.caracterizacao');

// nome abreviado + rótulo curto; `full` e `check` conferem o Quadro 3 (colunas 1 e 2)
const SPEC = [
  { name: 'Problema', full: /^Identificação do problema e motivação$/, label: 'documentação da exposição', check: /problema de documentação de exposições/ },
  { name: 'Objetivos', full: /^Definição dos objetivos da solução$/, label: 'requisitos do artefato', check: /em requisitos museológicos/ },
  { name: 'Desenvolvimento', full: /^Design e desenvolvimento$/, items: ['Captura', 'Reconstrução', 'Integração em navegador'], check: /captura.*reconstrução por Gaussian Splatting.*ambiente web/ },
  { name: 'Demonstração', full: /^Demonstração$/, label: 'cenário de uso', check: /cenário de uso/ },
  { name: 'Avaliação', full: /^Avaliação$/, label: 'inspeção técnica', check: /^Inspeção técnica/ },
  { name: 'Comunicação', full: /^Comunicação$/, label: 'sistematização do procedimento', check: /sistematização do procedimento/ },
];
if (Q3.rows.length !== SPEC.length) throw new Error(`Quadro 3 com ${Q3.rows.length} atividades (esperadas 6)`);
const ACTS = SPEC.map((a, i) => {
  const [full, app] = Q3.rows[i];
  if (!a.full.test(full)) throw new Error(`f06: atividade ${i + 1} do Quadro 3 inesperada ("${full}")`);
  if (!a.check.test(app)) throw new Error(`f06: aplicação da atividade ${i + 1} sem a base do rótulo`);
  return { ...a, n: i + 1 };
});
const DESIGN = 2;
const CAR_HEAD = CAR.value.replace(/,\s*adotando Design Science Research \(DSR\)$/, '');
if (CAR_HEAD === CAR.value) throw new Error('pesquisa.caracterizacao: redação inesperada');
if (ACTS[DESIGN].full.source !== '^Design e desenvolvimento$') throw new Error('f06: destaque fora de Design e desenvolvimento');
if (!/^A construção e a inspeção do artefato foram meios de investigar/.test(MEIO.value)) throw new Error('f06: metodo.artefato-meio inesperado');

// geometria do fluxograma (px no palco): coluna de Design e desenvolvimento mais larga
const COLS = [240, 240, 340, 240, 240, 240];
const GAP = 28;
const W = COLS.reduce((a, b) => a + b, 0) + GAP * (COLS.length - 1); // 1680
const cx = (i) => COLS.slice(0, i).reduce((a, b) => a + b + GAP, 0) + COLS[i] / 2;

function iterationArc() {
  const svg = s('svg', { class: 'f06__arc', viewBox: `0 0 ${W} 64`, width: W, height: 64, 'aria-hidden': 'true' });
  const y = 18;
  const [x2, x3, x5, x6] = [cx(1), cx(2), cx(4), cx(5)];
  // linha de retorno: avaliação e comunicação → objetivos e design (modelo de Peffers et al., 2007)
  svg.append(s('path', { class: 'f06__arc-line', d: `M${x6} 60 V${y + 8} Q${x6} ${y} ${x6 - 8} ${y} H${x2 + 8} Q${x2} ${y} ${x2} ${y + 8} V54` }));
  svg.append(s('path', { class: 'f06__arc-line', d: `M${x5} 60 V${y}` }));
  svg.append(s('path', { class: 'f06__arc-line', d: `M${x3} ${y} V54` }));
  for (const x of [x2, x3]) svg.append(s('path', { class: 'f06__arc-line', d: `M${x - 7} 46 L${x} 56 L${x + 7} 46` }));
  const lx = (x3 + x5) / 2;
  svg.append(s('rect', { class: 'f06__arc-bg', x: lx - 215, y: y - 15, width: 430, height: 30 }));
  svg.append(s('text', { class: 'f06__arc-label', x: lx, y: y + 6, 'text-anchor': 'middle' }, 'iteração da DSRM (Peffers et al., 2007)'));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  render() {
    const head = h(
      'header',
      { class: 'f06__head' },
      h('h2', { class: 'f06__title' }, 'Design Science Research'),
      h('p', { class: 'f06__char' }, h('span', {}, CAR_HEAD), h('span', { class: 'f06__pg' }, `TCC, p. ${CAR.src.printedPage}`)),
    );

    const flow = h(
      'section',
      { class: 'f06__flow', 'aria-label': 'Atividades da DSRM nesta pesquisa' },
      iterationArc(),
      h(
        'ol',
        { class: 'f06__acts', style: { gridTemplateColumns: COLS.map((c) => `${c}px`).join(' '), columnGap: `${GAP}px` } },
        ACTS.map((a, i) =>
          h(
            'li',
            { class: `f06__act ${i === DESIGN ? 'f06__act--on' : ''}` },
            h('p', { class: 'f06__num t-num' }, String(a.n)),
            h('h3', { class: 'f06__name' }, a.name),
            a.items ? h('ul', { class: 'f06__fronts' }, a.items.map((f) => h('li', {}, f))) : h('p', { class: 'f06__short' }, a.label),
          ),
        ),
      ),
      h(
        'p',
        { class: 'f06__src' },
        `Atividades: Quadro 3 – ${sentenceCase(Q3.title)} (TCC, p. ${Q3.printedPage}), com nomes abreviados (${Q3.rows.map((r) => r[0]).join('; ')}); rótulos: síntese da coluna "${Q3.columns[1]}" e da p. 52. Fonte: ${Q3.source.replace(/^e/, 'E')}`,
      ),
    );

    const msg = h(
      'section',
      { class: 'f06__msg' },
      h('p', { class: 'f06__quote' }, 'Construção e avaliação do artefato como meio de investigação.', h('span', { class: 'f06__qsrc' }, `TCC, p. ${MEIO.src.printedPage}`)),
    );

    return h('div', { class: 'f06' }, head, flow, msg, refsLine(['santos2018', 'peffers2007', 'gregor2013'], { className: 'f06__refs' }));
  },
};
