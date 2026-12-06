/**
 * A7 — Resultados de PSNR (material suplementar). Seções 3.3.4, 4.3, 4.4 e 5.2 (p. 65, 102, 106–107, 144).
 *
 * Estados exclusivos:
 *   0 · Definição e limites — definição do TCC (p. 65), o que o indicador informa e o que não informa
 *       (não é precisão dimensional, não é porcentagem, não compara séries com referências diferentes).
 *   1 · Série dos treinamentos — as duas séries da seção 4.3 em tabelas separadas, cada uma com sua
 *       referência, quantidade de quadros e condições (p. 65 e 102).
 *   2 · Níveis de detalhe — Tabela 5 integral com a diferença uniforme − adaptativa calculada linha a linha
 *       a partir dos valores da tabela, condições (quadro completo, LOD 0, 60°, 960 × 540) e Figura 66.
 * Nenhum valor além dos publicados no TCC; a diferença por linha é apenas a subtração dos valores da Tabela 5.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, ref, sourceLine, table } from '../core/data.js';
import { apxHead, apxState, apxSource, colLabel } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const RC = (k) => rd(`reconstrucao.${k}`);
const R = (k) => rd(`resultados.${k}`);
const O = (k) => rd(`otimizacao.${k}`);
const pg = (it) => it.src.printedPage;
const cut = (s) => s.replace(/\.$/, '');
const T5 = table('tabela-05');
const F66 = figure(66);
const WANG = ref('wangzhou2004');
const STATES = ['Definição e limites', 'Série dos treinamentos', 'Níveis de detalhe'];

const num = (s) => Number(String(s).replace(',', '.'));
const dB = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

// séries da seção 4.3 (p. 102), lidas dos itens documentados
const series = (k) => {
  const m = RC(k).value.match(/([\d,]+) · ([\d,]+) · ([\d,]+) dB/);
  if (!m) throw new Error(`a7: série ${k} inesperada`);
  return m.slice(1, 4);
};
const TRAIN = series('psnr-treino');
const DETAIL = series('psnr-detalhe');
if (TRAIN.join() !== '25,13,25,47,25,52' || DETAIL.join() !== '15,08,15,09,15,03') throw new Error('a7: valores de PSNR divergentes do TCC');

// diferenças da Tabela 5 (uniforme − adaptativa) e conferência com a faixa declarada no TCC (0,91 a 2,38 dB)
const DIFFS = T5.rows.map((r) => Math.round((num(r[2]) - num(r[3])) * 100) / 100);
if (Math.min(...DIFFS) !== 0.91 || Math.max(...DIFFS) !== 2.38 || DIFFS.some((d) => d <= 0)) throw new Error('a7: diferenças da Tabela 5 fora da faixa declarada');

/* ---------- estado 0 ---------- */
function definition() {
  const col = (k, cls, items) => h('section', { class: `a7__col ${cls}` }, h('p', { class: 'apx__k' }, k), h('ul', { class: 'a7__ul' }, items.map(([t, p]) => h('li', {}, t, h('span', { class: 'a7__pg' }, ` (${p})`)))));
  return h(
    'div',
    { class: 'a7__s0' },
    h(
      'section',
      { class: 'a7__def' },
      h('p', { class: 'a7__term' }, 'PSNR', h('span', {}, 'Peak Signal-to-Noise Ratio · em decibéis (dB)')),
      h('p', { class: 'a7__dq' }, '“O indicador compara os valores dos pixels nas duas imagens. Valores mais altos indicam diferenças menores nas condições de comparação.”'),
      h('p', { class: 'a7__dc' }, 'TCC, p. 65'),
      h('p', { class: 'apx__note' }, h('b', {}, 'Referência e enquadramento. '), `A interpretação do indicador depende da referência e do enquadramento (${WANG.cite}; TCC, p. 65). ${cut(R('psnr-leitura').value)} (p. ${pg(R('psnr-leitura'))}).`),
    ),
    h(
      'div',
      { class: 'a7__cols' },
      col('O que o PSNR informa', 'is-yes', [
        ['proximidade entre os pixels de uma imagem e os de sua referência, no mesmo enquadramento', 'p. 65'],
        ['na série dos treinamentos: concordância com as fotografias usadas como referência, sem correção de cor', 'p. 65 e 102'],
        [cut(R('psnr-lod-ref').value), `p. ${pg(R('psnr-lod-ref'))}`],
      ]),
      col('O que o PSNR não informa', 'is-no', [
        ['precisão dimensional: uma avaliação dimensional exigiria pontos físicos medidos e correspondentes na cena digital', 'p. 144'],
        ['porcentagem de semelhança: o valor é expresso em decibéis', 'p. 65'],
        ['comparação entre séries com referências ou enquadramentos diferentes', 'p. 102'],
        ['ganhos e irregularidades localizados: as médias resumem diferenças em todo o enquadramento, e as Figuras 58 a 61 ajudam a interpretá-los', 'p. 144'],
        ['fluidez: a taxa de quadros caracteriza a fluidez da renderização', 'p. 106'],
      ]),
    ),
  );
}

/* ---------- estado 1 ---------- */
function trainingSeries() {
  const tbl = (cap, cond, vals) =>
    h(
      'section',
      { class: 'a7__series' },
      h(
        'table',
        { class: 'apx-table a7__st' },
        h('caption', {}, cap),
        h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Treinamento'), h('th', { scope: 'col', class: 'num' }, colLabel('Média (dB)')))),
        h('tbody', {}, ['30.000 iterações (comparativo)', '60.000 iterações', '120.000 iterações'].map((t, i) => h('tr', { class: i === 1 ? 'is-adopted' : '' }, h('th', { scope: 'row' }, t), h('td', { class: 'num' }, vals[i])))),
      ),
      h('dl', { class: 'a7__cond' }, cond.map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
    );
  return h(
    'div',
    { class: 'a7__s1' },
    h(
      'div',
      { class: 'a7__pair' },
      tbl('Série 1 · recortes amplos do treinamento', [
        ['Referência', 'fotografias 360° usadas no treinamento'],
        ['Quadros', '68 recortes amplos'],
        ['Condição', 'sem correção de cor'],
      ], TRAIN),
      tbl('Série 2 · detalhes externos ao treinamento', [
        ['Referência', 'fotografias de detalhe do Galaxy S25, externas à entrada'],
        ['Quadros', '165 quadros completos'],
        ['Condição', 'outra câmera, sem ajuste de cor'],
      ], DETAIL),
    ),
    h(
      'div',
      { class: 'a7__band' },
      h('p', { class: 'apx__note' }, h('b', {}, 'Não comparar as séries entre si. '), 'Os cerca de 25 dB e 15 dB vêm de referências, câmeras e enquadramentos diferentes. Dentro de cada série, as médias variaram pouco, mesmo com diferenças locais visíveis nas figuras (p. 102).'),
      h('p', { class: 'apx__note is-muted' }, h('b', {}, 'Câmeras virtuais. '), 'Os parâmetros completos das câmeras virtuais dessas composições permaneceram indeterminados (p. 65). O 30.000 desta série é o comparativo, não o ensaio preliminar (Quadro 7).'),
    ),
    apxSource('Seções 3.3.4 e 4.3 (TCC, p. 65 e 102); seção 5.2 (p. 144)', `${WANG.cite}`),
  );
}

/* ---------- estado 2 ---------- */
function lodTable() {
  const t = h(
    'table',
    { class: 'apx-table a7__t5' },
    h('caption', {}, `Tabela ${T5.number} · PSNR em relação ao LOD 0 por vista e estratégia (p. ${T5.printedPage})`),
    h('thead', {}, h('tr', {}, [...T5.columns.map((c, j) => h('th', { scope: 'col', class: j >= 2 ? 'num' : '' }, colLabel(c))), h('th', { scope: 'col', class: 'num a7__dh' }, colLabel('Diferença (dB)'))])),
    h(
      'tbody',
      {},
      T5.rows.map((r, i) =>
        h(
          'tr',
          { class: i === 3 ? 'a7__sep' : '' },
          h('th', { scope: 'row' }, i % 3 === 0 ? r[0] : ''),
          h('td', {}, r[1]),
          h('td', { class: 'num a7__u' }, r[2]),
          h('td', { class: 'num' }, r[3]),
          h('td', { class: 'num a7__d' }, `+${dB(DIFFS[i])}`),
        ),
      ),
    ),
  );
  return h(
    'div',
    { class: 'a7__s2' },
    h(
      'div',
      { class: 'a7__top' },
      h('section', {}, t, h('p', { class: 'a7__small' }, 'Diferença: uniforme menos adaptativa, calculada a partir dos valores da tabela. Maior PSNR indica maior proximidade com o LOD 0.')),
      h(
        'section',
        { class: 'a7__side' },
        h('p', { class: 'apx__k' }, 'Condições (p. 65 e 106)'),
        h('dl', { class: 'a7__cond' }, [
          ['Referência', 'LOD 0 (2.994.965 gaussianas)'],
          ['Medição', 'quadro completo'],
          ['Vistas', 'duas vistas fixas: visão geral e fundo dos painéis'],
          ['Câmera', 'mesma câmera em cada vista, campo de visão de 60°'],
          ['Resolução', '960 × 540 pixels'],
        ].map(([k, v]) => h('div', {}, h('dt', {}, k), h('dd', {}, v)))),
        h('p', { class: 'apx__note' }, h('b', {}, 'Resultado. '), `${cut(O('estrategias').value.charAt(0).toUpperCase() + O('estrategias').value.slice(1))} (p. ${pg(O('estrategias'))}). ${cut(R('uniforme-justificou').value)} (p. ${pg(R('uniforme-justificou'))}).`),
      ),
    ),
    h(
      'figure',
      { class: 'a7__f66' },
      h('img', { src: F66.file, alt: figureCaption(F66), width: F66.width, height: F66.height, decoding: 'async', style: { width: `${Math.round(F66.width * 0.9)}px`, height: `${Math.round(F66.height * 0.9)}px` } }),
      h('figcaption', { class: 'apx__src' }, `${figureCaption(F66)}. Exibida a 0,9×. ${sourceLine(F66)}`),
    ),
  );
}

export default {
  status: 'final',
  steps: STATES.length - 1,
  printSteps: STATES.map((_, i) => i),
  preload: [F66.file],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });
    return h('div', { class: 'apx a7', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, apxState(0, definition()), apxState(1, trainingSeries()), apxState(2, lodTable())));
  },
  onStep(step, section) {
    syncStates(section, '.a7', step);
  },
};
