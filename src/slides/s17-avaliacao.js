/**
 * Slide 17 — Avaliação do artefato (definitivo, Etapa 3). Parte IV — Resultados (§3.5, §4.7; Quadros 11, 13 e 14).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Como se avaliou — quatro dimensões (Quadro 11), oito unidades intencionais (Quadro 13) e um exemplo
 *       completo, U8 Erosão eólica (Figura 95), com o que a cena permite e o que depende de outros recursos.
 *   1 · O que se verificou — 12 requisitos do Quadro 14 em 12 segmentos ROTULADOS (número, nome e situação
 *       em texto; padrão hachurado nos parciais — nunca só cor): 10 atendidos, 2 parcialmente atendidos
 *       (2 · Consistência das imagens; 8 · Conteúdo educativo), 0 não atendidos. Sem porcentagem global.
 *       Verificação funcional (27 módulos; 79 testes automatizados — não é avaliação com visitantes) e o
 *       que NÃO foi demonstrado. Transição para a Discussão.
 * Contagens lidas de data/frames.json e conferidas ao carregar.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const A = (k) => rd(`avaliacao.${k}`);
const pg = (it) => it.src.printedPage;
const Q11 = frame('quadro-11');
const Q13 = frame('quadro-13');
const Q14 = frame('quadro-14');
const STATES = ['Como se avaliou', 'O que se verificou'];

// --- Quadro 14: 12 requisitos, situação conferida
const REQS = Q14.rows.map((r) => {
  const m = r[0].match(/^(\d+)\.\s*(.+)$/);
  const partial = /^Parcialmente atendido$/.test(r[2]);
  if (!partial && r[2] !== 'Atendido') throw new Error(`s17: classificação inesperada "${r[2]}"`);
  return { n: Number(m[1]), name: m[2], evidence: r[1], partial };
});
const N_OK = REQS.filter((r) => !r.partial).length;
const N_PART = REQS.filter((r) => r.partial).length;
if (REQS.length !== 12 || N_OK !== 10 || N_PART !== 2) throw new Error(`s17: Quadro 14 = ${N_OK}/${N_PART} de ${REQS.length}`);
const PARTIALS = REQS.filter((r) => r.partial);
if (PARTIALS.map((r) => r.n).join(',') !== '2,8') throw new Error('s17: parciais esperados 2 e 8');
if (Q13.rows.length !== 8) throw new Error('s17: Quadro 13 deveria ter 8 unidades');

// --- Figura 95 (U8): recortes dos painéis, rótulos transcritos da figura
const K95AB = 0.42;
const K95C = 0.86;
const P95 = [
  { label: '(a) Aquário com cobertura no roteiro', rect: [11, 38, 647, 431], k: K95AB },
  { label: '(b) Aquário sem cobertura no roteiro', rect: [688, 38, 659, 431], k: K95AB },
  { label: '(c) Os dois aquários na reconstrução', rect: [341, 517, 670, 311], k: K95C },
];
const panel95 = (p) => h('figure', { class: 's17__panel' }, h('figcaption', {}, p.label), figCrop({ n: 95, rect: p.rect, scale: p.k, alt: `Figura 95 ${p.label}` }));

const NOT_SHOWN = [
  'estudos com visitantes (entrevistas, questionários, aprendizagem ou satisfação)',
  'aferições dimensionais e colorimétricas',
  'comparação experimental controlada com outras técnicas',
  'comparação padronizada entre dispositivos físicos',
  'reprodução independente integral',
  'auditoria de conformidade com as WCAG 2.2',
];

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [figure(95).file],
  render() {
    const head = h('header', { class: 's17__head srail-head' }, h('h2', { class: 's17__title' }, 'O que a avaliação verificou e o que não verificou'), stateRail(STATES));
    const f95 = figure(95);
    const st0 = h(
      'div',
      { class: 's17__state s17__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h(
        'section',
        { class: 's17__dims' },
        h('p', { class: 's17__k' }, `Quatro dimensões · Quadro 11 (TCC, p. ${Q11.printedPage})`),
        h('ol', { class: 's17__dl' }, Q11.rows.map((r, i) => h('li', {}, h('span', { class: 's17__dn t-num' }, String(i + 1)), h('div', {}, h('p', { class: 's17__dt' }, r[0]), h('p', { class: 's17__dd' }, r[1]))))),
        h(
          'aside',
          { class: 's17__scope' },
          h('p', { class: 's17__k' }, 'Quem avaliou e com que alcance'),
          h('p', {}, `Inspeção documental e funcional pelo próprio pesquisador, sem recrutamento de participantes (p. ${pg(R('sem-participantes'))}).`),
          h('p', {}, `Uma exposição, oito unidades intencionais, consulta em navegador de computador (p. ${pg(R('alcance-avaliacao'))}, ${pg(R('sem-visitantes'))}).`),
        ),
      ),
      h(
        'section',
        { class: 's17__units' },
        h('p', { class: 's17__k' }, `Oito unidades · Quadro 13 (TCC, p. ${Q13.printedPage})`),
        h('ol', {}, Q13.rows.map((r) => h('li', { class: r[0] === 'U8' ? 'is-ex' : '' }, h('b', { class: 't-num' }, r[0]), h('span', {}, r[1]), r[0] === 'U8' ? h('em', {}, 'exemplo →') : null))),
        h('p', { class: 's17__src' }, 'Evidências: roteiro (Silva et al., 2026), fotografias do Galaxy S25 e amostras INSP; Figuras 86–96.'),
      ),
      h(
        'section',
        { class: 's17__ex' },
        h('p', { class: 's17__k' }, 'Exemplo · U8 Erosão eólica do solo'),
        h('div', { class: 's17__ab' }, panel95(P95[0]), panel95(P95[1])),
        panel95(P95[2]),
        h('p', { class: 's17__src' }, `${figureCaption(f95)}. ${sourceLine(f95)} Recortes dos painéis; rótulos transcritos da figura.`),
        h(
          'dl',
          { class: 's17__read' },
          h('div', {}, h('dt', {}, 'A cena permite'), h('dd', {}, 'reconhecer os dois estados e os componentes do arranjo: recipientes lado a lado, diferença entre as superfícies e relação com a bancada.')),
          h('div', { class: 'is-limit' }, h('dt', {}, 'Depende de outros recursos'), h('dd', {}, `a descrição do procedimento (texto, narração e animação); a posição nas fotos individuais não serve de referência ao arranjo (p. ${pg(R('u8-reconhecer'))}).`)),
        ),
      ),
    );
    const bar = h(
      'ol',
      { class: 's17__reqs', 'aria-label': `Quadro 14: ${N_OK} requisitos atendidos e ${N_PART} parcialmente atendidos, de ${REQS.length}` },
      REQS.map((r) =>
        h(
          'li',
          { class: r.partial ? 'is-partial' : 'is-ok', title: r.evidence },
          h('span', { class: 's17__rn t-num' }, String(r.n)),
          h('span', { class: 's17__rname' }, r.name.replace('Complementação', 'Comple­mentação')),
          h('span', { class: 's17__rst' }, h('span', { class: 's17__ico', 'aria-hidden': 'true' }, r.partial ? '◐' : '✓'), r.partial ? 'Parcial' : 'Atendido'),
        ),
      ),
    );
    const st1 = h(
      'div',
      { class: 's17__state s17__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      h('p', { class: 's17__k' }, `Doze requisitos · Quadro 14 (TCC, p. ${Q14.printedPage})`),
      bar,
      h(
        'div',
        { class: 's17__counts' },
        h('p', {}, h('b', { class: 't-num' }, String(N_OK)), h('span', {}, 'atendidos')),
        h('p', {}, h('b', { class: 't-num' }, String(N_PART)), h('span', {}, 'parcialmente atendidos')),
        h('p', {}, h('b', { class: 't-num' }, '0'), h('span', {}, 'não atendidos')),
        h('p', { class: 's17__cond' }, 'nas condições da inspeção; cada requisito tem evidência própria; a contagem não é uma nota global'),
      ),
      h(
        'div',
        { class: 's17__cols' },
        h(
          'section',
          {},
          h('p', { class: 's17__k' }, 'Os dois parciais'),
          PARTIALS.map((r) => h('div', { class: 's17__part' }, h('p', { class: 's17__pt' }, `${r.n} · ${r.name}`), h('p', {}, r.evidence))),
        ),
        h(
          'section',
          {},
          h('p', { class: 's17__k' }, 'Verificação funcional'),
          h(
            'dl',
            { class: 's17__fun' },
            h('div', {}, h('dt', { class: 't-num' }, '27'), h('dd', {}, 'módulos: destino, chegada e abertura da inspeção conferidos em todos')),
            h('div', {}, h('dt', { class: 't-num' }, '79'), h('dd', {}, 'testes automatizados aprovados: comparam o resultado de comandos do código com o comportamento esperado; não são avaliação com visitantes')),
          ),
          h('p', { class: 's17__src' }, `Estado navegável em ${A('navegavel-1-2').value} (Quadro 14, req. 4). Testes: p. ${pg(R('testes-def'))} e ${pg(R('testes-79'))}.`),
        ),
        h(
          'section',
          { class: 's17__not' },
          h('p', { class: 's17__k' }, 'O que não foi demonstrado'),
          h('ul', {}, NOT_SHOWN.map((t) => h('li', {}, t))),
          h('p', { class: 's17__src' }, `TCC, p. ${pg(R('fora-avaliacao'))}–${pg(R('sem-aprendizagem'))}, ${pg(R('sem-visitantes'))}; WCAG: p. ${pg(A('wcag'))}.`),
        ),
      ),
      h('p', { class: 's17__next' }, h('span', {}, 'A seguir'), 'Discussão: o que esses resultados significam para a documentação de exposições'),
    );
    return h('div', { class: 's17', 'data-state': '0' }, head, h('div', { class: 's17__stage' }, h('div', { class: 's17__states' }, st0, st1), refsLine(['silva2026', 'peffers2007', 'yang2024'], { className: 's17__refs' })));
  },
  onStep(step, section) {
    syncStates(section, '.s17', step);
  },
};
