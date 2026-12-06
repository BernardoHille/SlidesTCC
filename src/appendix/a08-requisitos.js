/**
 * A8 — Matriz completa de requisitos (material suplementar). Quadro 14, seção 4.7 (p. 136–137).
 *
 * Os 12 requisitos do Quadro 14 com o texto integral de "Resultado e evidência", em dois estados de seis
 * linhas (corpo de 18 px). Uma faixa fixa com os 12 requisitos mostra a classificação de cada um, por
 * marcador e por texto (não só por cor); os dois parcialmente atendidos (2 e 8) ficam destacados.
 * Contagem como no TCC (10 atendidos, 2 parcialmente atendidos, nenhum não atendido), sem nota global
 * nem porcentagem.
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q14 = frame('quadro-14');
const STATES = ['Requisitos 1 a 6', 'Requisitos 7 a 12'];

const REQS = Q14.rows.map(([req, ev, cls]) => {
  const m = req.match(/^(\d+)\. (.+)$/);
  return { n: Number(m[1]), name: m[2], ev, cls, partial: /^Parcialmente/.test(cls) };
});
const OK = REQS.filter((r) => r.cls === 'Atendido').length;
const PART = REQS.filter((r) => r.partial).map((r) => r.n);
if (REQS.length !== 12 || OK !== 10 || PART.join() !== '2,8' || REQS.some((r) => r.cls !== 'Atendido' && !r.partial)) throw new Error('a8: Quadro 14 divergente (esperado 10 atendidos; 2 e 8 parciais)');

const status = (r) => h('span', { class: `a8__st ${r.partial ? 'is-part' : 'is-ok'}` }, r.partial ? 'Parcialmente atendido' : 'Atendido');

function strip() {
  return h(
    'div',
    { class: 'a8__strip' },
    h('ol', { class: 'a8__chips', 'aria-label': 'Os 12 requisitos e sua classificação' }, REQS.map((r) => h('li', { class: `a8__chip ${r.partial ? 'is-part' : ''}`, 'data-n': String(r.n) }, h('span', { class: 'a8__cn t-num' }, String(r.n)), h('span', { class: 'a8__cname' }, r.name), h('span', { class: `a8__mk ${r.partial ? 'is-part' : 'is-ok'}`, 'aria-label': r.cls, title: r.cls })))),
    h('p', { class: 'a8__count' }, h('span', { class: 'a8__mk is-ok', 'aria-hidden': 'true' }), ` ${OK} atendidos`, h('span', { class: 'a8__gap' }), h('span', { class: 'a8__mk is-part', 'aria-hidden': 'true' }), ` ${PART.length} parcialmente atendidos (requisitos ${PART.join(' e ')})`, h('span', { class: 'a8__gap' }), 'nenhum não atendido', h('span', { class: 'a8__pg' }, ` · TCC, p. ${Q14.printedPage}`)),
  );
}

function rows(from, to) {
  return h(
    'table',
    { class: 'apx-table a8__t' },
    h('thead', {}, h('tr', {}, Q14.columns.map((c) => h('th', { scope: 'col' }, c)))),
    h(
      'tbody',
      {},
      REQS.slice(from, to).map((r) => h('tr', { class: r.partial ? 'is-part' : '' }, h('th', { scope: 'row' }, h('span', { class: 'a8__rh' }, h('span', { class: 'a8__rn t-num' }, String(r.n)), h('span', {}, r.name))), h('td', {}, r.ev), h('td', {}, status(r)))),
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
      { class: 'a8__foot' },
      h('p', { class: 'apx__note' }, h('b', {}, 'Parciais. '), `Os resultados parciais dizem respeito às limitações da reconstrução em regiões específicas e ao alcance amostral da conferência semântica das narrações (p. ${pg(R('parciais-motivo'))}).`),
      apxSource(`Quadro ${Q14.number} (TCC, p. ${Q14.printedPage}), elaborado com base no Quadro 4, nos registros da inspeção e no painel de diagnóstico`, 'inspeção pelo próprio pesquisador, sem participantes (p. 89–90)'),
    );
    return h(
      'div',
      { class: 'apx a8', 'data-state': '0' },
      head,
      h('div', { class: 'apx__body a8__body' }, strip(), h('div', { class: 'a8__stage' }, apxState(0, rows(0, 6)), apxState(1, rows(6, 12))), foot),
    );
  },
  onStep(step, section) {
    syncStates(section, '.a8', step);
  },
};
