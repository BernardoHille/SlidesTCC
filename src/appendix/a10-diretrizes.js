/**
 * A10 — Diretrizes da DSR (material suplementar). Quadro 17, seção 5.7 (p. 154–157) e conclusão (p. 160).
 *
 * As oito diretrizes do Quadro 17 com as três colunas integrais (diretriz, evidência no caso estudado,
 * aplicação em outra exposição), em dois estados de quatro linhas. Uma faixa com as oito diretrizes serve
 * de consulta rápida. A distinção do TCC fica explícita nos cabeçalhos e no rodapé:
 *   evidência  = o que a pesquisa produziu e verificou neste caso;
 *   diretriz   = conhecimento de projeto transferível (p. 154);
 *   aplicação  = decisão a testar em outras montagens, ainda não validada (p. 156–157 e 160).
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const I = (k) => rd(`interpretacao.${k}`);
const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const cut = (s) => s.replace(/\.$/, '');
const Q17 = frame('quadro-17');
const STATES = ['Diretrizes 1 a 4', 'Diretrizes 5 a 8'];
if (Q17.rows.length !== 8 || Q17.columns.length !== 3) throw new Error('a10: Quadro 17 inesperado');

const COLS = [
  { label: Q17.columns[0], tag: 'transferível', cls: 'is-transfer' },
  { label: Q17.columns[1], tag: 'produzido no caso', cls: 'is-case' },
  { label: Q17.columns[2], tag: 'a validar', cls: 'is-future' },
];

function strip() {
  return h('ol', { class: 'a10__chips', 'aria-label': 'As oito diretrizes' }, Q17.rows.map((r, i) => h('li', { class: 'a10__chip' }, h('span', { class: 'a10__cn t-num' }, String(i + 1)), h('span', {}, r[0]))));
}

function rows(from, to) {
  return h(
    'table',
    { class: 'apx-table a10__t' },
    h('thead', {}, h('tr', {}, COLS.map((c) => h('th', { scope: 'col', class: c.cls }, h('span', { class: 'a10__tag' }, c.tag), h('span', { class: 'a10__cl' }, c.label))))),
    h(
      'tbody',
      {},
      Q17.rows.slice(from, to).map((r, k) => h('tr', {}, h('th', { scope: 'row' }, h('span', { class: 'a10__rh' }, h('span', { class: 'a10__rn t-num' }, String(from + k + 1)), h('span', {}, r[0]))), h('td', {}, r[1]), h('td', {}, r[2]))),
    ),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });
    const foot = h(
      'div',
      { class: 'a10__foot' },
      h('p', { class: 'a10__fn is-case' }, h('b', {}, 'Produzido no caso. '), 'As evidências vêm do Capítulo 4: uma exposição, nas condições de observação registradas (p. 89).'),
      h('p', { class: 'a10__fn is-transfer' }, h('b', {}, 'Transferível. '), `${cut(I('contribuicao-transferivel').value.replace(/^Nesta pesquisa, a/, 'A'))} (p. ${pg(I('contribuicao-transferivel'))}).`),
      h('p', { class: 'a10__fn is-future' }, h('b', {}, 'A validar. '), `${cut(I('diretrizes-testar').value)} (p. ${pg(I('diretrizes-testar'))}). ${cut(C('diretrizes-investigar').value)} (p. ${pg(C('diretrizes-investigar'))}).`),
    );
    return h(
      'div',
      { class: 'apx a10', 'data-state': '0' },
      head,
      h(
        'div',
        { class: 'apx__body a10__body' },
        strip(),
        h('div', { class: 'a10__stage' }, apxState(0, rows(0, 4)), apxState(1, rows(4, 8))),
        foot,
        apxSource(`Quadro ${Q17.number} (TCC, p. ${Q17.printedPage}), elaborado com base nas evidências do Capítulo 4 e em Gregor e Hevner (2013)`, `${cut(I('utilidade-depende').value)} (p. ${pg(I('utilidade-depende'))})`),
      ),
    );
  },
  onStep(step, section) {
    syncStates(section, '.a10', step);
  },
};
