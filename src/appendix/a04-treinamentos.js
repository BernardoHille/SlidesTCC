/**
 * A4 — Parâmetros dos treinamentos (material suplementar). Seções 3.3.4 e 4.3 (p. 62–64, 98).
 *
 * Estados exclusivos:
 *   0 · Treinamento adotado — Quadro 6 integral (60.000 iterações) e Tabela 2 (duração e gaussianas dos
 *       quatro treinamentos; "não determinada" permanece como no TCC, sem estimativa).
 *   1 · O que mudou entre os ensaios — Quadro 7 como matriz; as células que diferem do 60.000/120.000
 *       aparecem marcadas. Por isso as diferenças entre resultados não podem ser atribuídas apenas à
 *       quantidade de iterações (p. 64).
 * Somente parâmetros registrados nos Quadros 6 e 7; nenhum valor padrão do programa é acrescentado.
 */
import { h } from '../core/dom.js';
import { frame, rd, table } from '../core/data.js';
import { apxHead, apxState, apxSource, apxTable } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const RC = (k) => rd(`reconstrucao.${k}`);
const pg = (it) => it.src.printedPage;
const Q6 = frame('quadro-06');
const Q7 = frame('quadro-07');
const T2 = table('tabela-02');
const STATES = ['Treinamento adotado', 'O que mudou entre os ensaios'];

// colunas do Quadro 7: parâmetro | 30k preliminar | 30k comparativo | 60k e 120k
const REF_COL = 3;
if (Q7.columns.length !== 4 || !/60\.000 e 120\.000/.test(Q7.columns[REF_COL])) throw new Error('a4: colunas do Quadro 7 inesperadas');
const differs = (row, j) => j > 0 && j < REF_COL && row[j] !== row[REF_COL];
const diffCount = (j) => Q7.rows.filter((r) => differs(r, j)).length;

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });

    const st0 = apxState(
      0,
      h(
        'div',
        { class: 'a4__s0' },
        h('section', {}, apxTable({ caption: `Quadro ${Q6.number} · treinamento selecionado de 60.000 iterações (p. ${Q6.printedPage})`, columns: Q6.columns, rows: Q6.rows, className: 'a4__q6' })),
        h(
          'section',
          { class: 'a4__right' },
          apxTable({
            caption: `Tabela ${T2.number} · duração e contagem das reconstruções (p. ${T2.printedPage})`,
            columns: T2.columns,
            rows: T2.rows,
            cols: ['', '', 'num'],
            cell: (v, r, j) => (j === 1 && /Não determinada/i.test(v) ? h('span', { class: 'a4__nd' }, v) : v),
            rowClass: (r) => (/^60\.000/.test(r[0]) ? 'is-adopted' : ''),
          }),
          h(
            'p',
            { class: 'apx__note' },
            h('b', {}, 'Duração registrada só para o preliminar. '),
            `Ensaio de 29 out. 2026: ${RC('preliminar-duracao').value}; a nuvem esparsa de 501.670 pontos iniciou a representação e ${RC('preliminar-vistas').value} (p. ${pg(RC('preliminar-duracao'))}). As durações dos treinamentos comparativo de 30.000, de 60.000 e de 120.000 não puderam ser determinadas e não são estimadas aqui.`,
          ),
          h('p', { class: 'a4__small' }, `O ensaio de 60.000 iterações foi concluído em 2 nov. 2026 (p. 98). A diferença de ${RC('diferenca-3376').num.toLocaleString('pt-BR')} gaussianas entre os PLY de 60.000 e de 120.000 não explica isoladamente o comportamento da visualização (p. ${pg(RC('diferenca-3376'))}).`),
          apxSource('Quadro 6 (TCC, p. 62) e Tabela 2 (p. 98)'),
        ),
      ),
    );

    const matrix = h(
      'table',
      { class: 'apx-table a4__q7' },
      h('caption', {}, `Quadro ${Q7.number} · configurações que diferiram entre os ensaios (p. ${Q7.printedPage})`),
      h('thead', {}, h('tr', {}, Q7.columns.map((c, j) => h('th', { scope: 'col', class: j === REF_COL ? 'is-ref' : '' }, c)))),
      h(
        'tbody',
        {},
        Q7.rows.map((r) => h('tr', {}, r.map((v, j) => (j === 0 ? h('th', { scope: 'row' }, v) : h('td', { class: `${differs(r, j) ? 'is-diff' : ''} ${j === REF_COL ? 'is-ref' : ''}` }, v))))),
      ),
    );
    // contagem derivada do Quadro 7 (não faz parte do quadro): fica em nota, sob a tabela
    const countNote = h('p', { class: 'a4__small' }, `Contagem desta apresentação, a partir do Quadro ${Q7.number}: o 30.000 preliminar difere do 60.000 e do 120.000 em ${diffCount(1)} dos ${Q7.rows.length} parâmetros; o 30.000 comparativo, em ${diffCount(2)}.`);

    const st1 = apxState(
      1,
      h(
        'div',
        { class: 'a4__s1' },
        h('div', { class: 'a4__right' }, matrix, countNote),
        h(
          'div',
          { class: 'a4__why' },
          h('p', { class: 'a4__claim' }, 'As diferenças entre os resultados não podem ser atribuídas apenas à quantidade de iterações.', h('span', {}, ` (TCC, p. ${Q7.printedPage})`)),
          h(
            'ul',
            { class: 'a4__list' },
            h('li', {}, h('b', {}, '30.000 preliminar: '), `executado em RTX 3060 para o desenvolvimento; difere do 60.000 e do 120.000 em ${diffCount(1)} dos ${Q7.rows.length} parâmetros do quadro e não integra a série comparativa.`),
            h('li', {}, h('b', {}, '30.000 comparativo: '), 'preparado separadamente, com a mesma referência nominal de entrada dos ensaios mais longos; difere na supervisão por profundidade (0,05 contra 0). Iterações e configuração variaram juntas.'),
            h('li', {}, h('b', {}, '60.000 e 120.000: '), 'mesmos valores no quadro. A interface do ensaio de 120.000 indicava uma RTX 4060; o dispositivo efetivo e a duração do treinamento selecionado permaneceram indeterminados.'),
          ),
          apxSource('Quadro 7 e seção 3.3.4 (TCC, p. 64); Tabela 2 e seção 4.3 (p. 98–99)'),
        ),
      ),
    );

    return h('div', { class: 'apx a4', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.a4', step);
  },
};
