/**
 * A9 — Tempos de desenvolvimento (material suplementar). Tabela 7 e seção 4.8 (p. 139–140); p. 152.
 *
 * Estados exclusivos:
 *   0 · Linha do tempo — eixo de 28 out. a 26 nov. de 2026 (29 dias). Três naturezas distintas:
 *       período entre marcos (barra), marco (losango) e duração ou intervalo registrado (ponto, fora de
 *       escala). As operações da preparação de 29 out. ficam num quadro à parte, porque o intervalo
 *       total já as abrange (não se somam).
 *   1 · Tabela 7 integral, com a natureza de cada informação.
 * Regras: 6 h 19 min pertence só ao treinamento preliminar; os 29 dias não representam dedicação
 * exclusiva nem permitem medir economia de tempo (p. 152); horas efetivas não são estimadas (p. 140).
 */
import { h } from '../core/dom.js';
import { rd, table } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const I = (k) => rd(`interpretacao.${k}`);
const RS = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T7 = table('tabela-07');
const STATES = ['Linha do tempo', 'Tabela 7'];

const row = (activity) => {
  const r = T7.rows.find((x) => x[0] === activity);
  if (!r) throw new Error(`a9: linha ausente na Tabela 7: ${activity}`);
  return r;
};
// conferências com a Tabela 7 (valores usados no desenho)
const R_PAN = row('Captura panorâmica');
const R_DET = row('Captura complementar de detalhe');
const R_PREP = row('Preparação completa de referência');
const R_PRE30 = row('Treinamento preliminar de 30.000 iterações');
const R_REC = row('Reconstrução escolhida e disponibilização da cena');
const R_WEB = row('Ambiente web e integração dos módulos');
const R_MOD = row('Integração de modelos e narrações');
const R_DEMO = row('Demonstrações e inspeções documentadas');
const R_SESS = row('Sessão de demonstração e inspeção de 16 nov.');
const R_ALL = row('Da captura à auditoria final');
if (R_PRE30[1] !== '6 h 19 min' || !/29 dias/.test(R_ALL[1]) || R_REC[1] !== '2 a 15 nov.' || R_WEB[1] !== '3 a 16 nov.' || R_MOD[1] !== '4 a 16 nov.' || R_DEMO[1] !== '16 a 26 nov.') throw new Error('a9: Tabela 7 divergente');

// eixo: 28 out. = dia 0; n nov. = dia n + 3; 26 nov. = dia 29
const DAYS = 29;
const day = (d, m) => (m === 'out' ? d - 28 : d + 3);
const x = (d) => `${(d / DAYS) * 100}%`;
const TICKS = [[0, '28 out.'], [day(1, 'nov'), '1 nov.'], [day(5, 'nov'), '5 nov.'], [day(10, 'nov'), '10 nov.'], [day(15, 'nov'), '15 nov.'], [day(20, 'nov'), '20 nov.'], [day(26, 'nov'), '26 nov.']];

const KIND = {
  period: 'Período entre marcos',
  milestone: 'Marco',
  duration: 'Duração ou intervalo registrado (fora de escala)',
};
const natureOf = (n) => (/^Marcos|^Período/.test(n) ? 'period' : /^Duraç/.test(n) ? 'duration' : 'interval');
const NATURE_LABEL = { period: 'período entre marcos', duration: 'duração', interval: 'intervalo' };

function bar(from, to, cls = '') {
  return h('span', { class: `a9__bar ${cls}`, style: { left: x(from), width: `calc(${x(to)} - ${x(from)})` } });
}
const diamond = (d, label) => h('span', { class: 'a9__dia', style: { left: x(d) }, title: label, 'aria-label': label });
const dot = (d) => h('span', { class: 'a9__dot', style: { left: x(d) } });
const note = (d, text, cls = '') => h('span', { class: `a9__txt ${cls}`, style: { left: x(d) } }, text);

function lane(label, sub, ...kids) {
  return h('div', { class: 'a9__lane' }, h('div', { class: 'a9__ll' }, h('b', {}, label), sub ? h('span', {}, sub) : null), h('div', { class: 'a9__track' }, ...kids));
}

function timeline() {
  const grid = h('div', { class: 'a9__grid', 'aria-hidden': 'true' }, TICKS.map(([d]) => h('span', { style: { left: x(d) } })));
  const axis = h('div', { class: 'a9__axis' }, h('div', { class: 'a9__ll' }), h('div', { class: 'a9__ticks' }, TICKS.map(([d, t]) => h('span', { style: { left: x(d) } }, t))));
  const span = h(
    'div',
    { class: 'a9__lane a9__lane--span' },
    h('div', { class: 'a9__ll' }, h('b', {}, 'Da captura à auditoria final'), h('span', {}, R_ALL[2].toLowerCase())),
    h('div', { class: 'a9__track' }, h('span', { class: 'a9__brace', style: { left: x(0), width: '100%' } }), note(DAYS / 2, '28 out. a 26 nov. de 2026 · 29 dias', 'is-center')),
  );
  const field = lane(
    'Campo e preparação',
    'durações e intervalos registrados',
    dot(0),
    dot(1),
    h('span', { class: 'a9__txt is-top', style: { left: `calc(${x(0)} + 16px)` } }, `28 out. · captura panorâmica (${R_PAN[1].replace('28 out. · ', '')}) e de detalhe (${R_DET[1].replace('28 out. · ', '')})`),
    h('span', { class: 'a9__txt is-bottom', style: { left: `calc(${x(1)} + 16px)` } }, `29 out. · preparação de referência (${R_PREP[1].replace('29 out. · ', '')}) e treinamento preliminar de 30.000 iterações (${R_PRE30[1]})`),
  );
  field.classList.add('a9__lane--field');
  const rec = lane(
    'Reconstrução escolhida e disponibilização da cena',
    R_REC[1],
    bar(day(2, 'nov'), day(15, 'nov')),
    diamond(day(2, 'nov'), '2 nov.: ensaio de 60.000 concluído'),
    diamond(day(3, 'nov'), '3 nov.: tratamento no SuperSplat'),
    diamond(day(15, 'nov'), '15 nov.: publicação em Streamed SOG'),
    note(day(15, 'nov'), '2 nov. conclusão do 60.000 · 3 nov. tratamento no SuperSplat · 15 nov. publicação em Streamed SOG', 'is-after is-wrap'),
  );
  const web = lane('Ambiente web e integração dos módulos', R_WEB[1], bar(day(3, 'nov'), day(16, 'nov')), note(day(16, 'nov'), R_WEB[2].toLowerCase(), 'is-after'));
  const mod = lane('Integração de modelos e narrações', R_MOD[1], bar(day(4, 'nov'), day(16, 'nov')), note(day(16, 'nov'), R_MOD[2].toLowerCase(), 'is-after'));
  const demo = lane('Demonstrações e inspeções documentadas', R_DEMO[1], bar(day(16, 'nov'), day(26, 'nov')), dot(day(16, 'nov')), note(day(16, 'nov'), `${R_DEMO[2].toLowerCase()}; sessão de 16 nov.: ${R_SESS[1]}`, 'is-before'));

  const legend = h(
    'p',
    { class: 'a9__legend' },
    h('span', {}, h('span', { class: 'a9__lk a9__lk--bar' }), KIND.period),
    h('span', {}, h('span', { class: 'a9__lk a9__lk--dia' }), KIND.milestone),
    h('span', {}, h('span', { class: 'a9__lk a9__lk--dot' }), KIND.duration),
  );

  const prep = h(
    'section',
    { class: 'a9__box' },
    h('p', { class: 'apx__k' }, 'Dentro da preparação de 29 out. (não somar)'),
    h('ul', { class: 'a9__ul' }, ['Importação e separação por lente', 'Alinhamento de referência', 'Reconstrução densa intermediária', 'Geração de mapas geométricos'].map((a) => h('li', {}, h('span', {}, a), h('b', { class: 't-num' }, row(a)[1])))),
    h('p', { class: 'a9__small' }, `O intervalo total da execução (${R_PREP[1].replace('29 out. · ', '')}) já abrange as operações listadas (p. 140).`),
  );
  const undated = h(
    'section',
    { class: 'a9__box' },
    h('p', { class: 'apx__k' }, 'Sem posição no eixo'),
    h('ul', { class: 'a9__ul' }, h('li', {}, h('span', {}, 'Estados intermediários (7.008 e 12.682 iterações)'), h('b', { class: 't-num' }, row('Ensaios dos estados intermediários')[1]))),
    h('p', { class: 'a9__small' }, 'Durações registradas dos ensaios; a data não é indicada na Tabela 7.'),
  );
  const rules = h(
    'section',
    { class: 'a9__rules' },
    h('p', { class: 'apx__note' }, h('b', {}, '6 h 19 min é só do preliminar. '), 'As durações dos treinamentos comparativo de 30.000, selecionado de 60.000 e de 120.000 iterações permaneceram indeterminadas (p. 140).'),
    h('p', { class: 'apx__note is-muted' }, h('b', {}, '29 dias não são dedicação exclusiva. '), `${I('sem-economia-tempo').value.replace(/[.]$/, '')} (p. ${pg(I('sem-economia-tempo'))}). As horas dedicadas à modelagem, às narrações e à programação permanecem indeterminadas (p. 140).`),
  );

  return h(
    'div',
    { class: 'a9__s0' },
    h('div', { class: 'a9__tl' }, h('div', { class: 'a9__plotwrap' }, grid), span, field, rec, web, mod, demo, axis),
    legend,
    h('div', { class: 'a9__below' }, prep, undated, rules),
  );
}

function fullTable() {
  return h(
    'div',
    { class: 'a9__s1' },
    h(
      'table',
      { class: 'apx-table a9__t' },
      h('caption', {}, `Tabela ${T7.number} · tempos de aquisição, processamento e desenvolvimento do artefato (p. ${T7.printedPage})`),
      h('thead', {}, h('tr', {}, [...T7.columns.map((c) => h('th', { scope: 'col' }, c)), h('th', { scope: 'col' }, 'Tipo')])),
      h(
        'tbody',
        {},
        T7.rows.map((r) => {
          const k = natureOf(r[2]);
          return h('tr', { class: r === R_PRE30 ? 'is-key' : '' }, h('th', { scope: 'row' }, r[0]), h('td', { class: 't-num' }, r[1]), h('td', {}, r[2]), h('td', {}, h('span', { class: `a9__tag is-${k}` }, NATURE_LABEL[k])));
        }),
      ),
    ),
    apxSource(`Tabela ${T7.number} (TCC, p. ${T7.printedPage}); seção 4.8 (p. 139–140); seção 5.5 (p. 152)`, `${RS('tratado-publicado').value.replace(/\.$/, '')} (p. ${pg(RS('tratado-publicado'))})`),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });
    return h('div', { class: 'apx a9', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, apxState(0, timeline()), apxState(1, fullTable())));
  },
  onStep(step, section) {
    syncStates(section, '.a9', step);
  },
};
