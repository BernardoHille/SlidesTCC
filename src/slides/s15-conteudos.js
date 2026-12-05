/**
 * Slide 15 — Conteúdos e animações (definitivo, Etapa 3). Parte IV — Resultados (§4.5.3, com §3.3.5–3.3.6).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Texto e narração — Figura 80 inteira (três instantes do clipe com o texto correspondente) ligada ao
 *       Quadro 9 (do roteiro ao texto da aplicação): a linha 2 do quadro é a frase do painel (b).
 *       Cadeia de autoria: conteúdo da equipe → texto adaptado → voz gravada com o modo de voz do ChatGPT →
 *       sincronização no navegador. Os conteúdos NÃO são apresentados como produzidos integralmente por IA.
 *   1 · Animações explicativas — Figura 68 (quadros de Deslizamento e Inundação) e Figura 81 (clipes em
 *       ciclo), com a ressalva de que são demonstrações visuais, sem calibração em relação ao experimento
 *       físico — não simulações validadas.
 * Não há vídeo local no projeto: usam-se os quadros documentados no TCC; nada é reproduzido automaticamente.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q9 = frame('quadro-09');
const STATES = ['Texto e narração', 'Animações explicativas'];

const K80 = 0.8;
const K68 = 0.84;
const K81 = 0.48;
const LINKED_ROW = 1; // linha 2 do Quadro 9 ↔ painel (b) da Figura 80

// Recortes dos painéis (pixels da figura extraída, medidos sem as faixas brancas dos rótulos);
// os rótulos são transcritos literalmente de cada figura.
const P80 = [
  { label: '(a) 14,95 s · Quadro inicial', model: [0, 0, 287, 238], panel: [306, 68, 624, 150] },
  { label: '(b) 16,45 s · Início da ação do vento', model: [0, 265, 287, 238], panel: [306, 297, 624, 224] },
  { label: '(c) 36,28 s · Fim do clipe', model: [0, 530, 287, 238], panel: [306, 586, 624, 175] },
];
const X68 = [0, 409, 817];
const P68 = ['Encosta', 'Plano'].flatMap((cena, r) =>
  ['0 s', '10 s', '24 s'].map((t, c) => ({ label: `(${'abcdef'[r * 3 + c]}) ${cena} · ${t}`, rect: [X68[c], r ? 364 : 29, 393, 294] })),
);
const P81 = [
  { label: '(a) Solo como Filtro', rect: [0, 30, 414, 230] },
  { label: '(b) Impacto da Gota da Chuva', rect: [422, 30, 413, 230] },
  { label: '(c) Compactação e Infiltração', rect: [843, 30, 414, 230] },
];
const CROPNOTE = 'Recortes dos painéis; rótulos transcritos da figura.';

function panels(n, items, k, className) {
  return h(
    'div',
    { class: `s15__panels ${className}` },
    items.map((it) => h('figure', { class: 's15__panel' }, h('figcaption', {}, it.label), figCrop({ n, rect: it.rect, scale: k, alt: `Figura ${n} ${it.label}` }))),
  );
}

function fig80rows() {
  return h(
    'div',
    { class: 's15__f80' },
    P80.map((r, i) =>
      h(
        'figure',
        { class: `s15__row${i === LINKED_ROW ? ' is-linked' : ''}` },
        h('figcaption', {}, i === LINKED_ROW ? h('span', { class: 'fmark-key t-num' }, String(LINKED_ROW + 1)) : null, h('span', {}, r.label)),
        h('div', { class: 's15__rowimg' }, figCrop({ n: 80, rect: r.model, scale: K80, alt: `Figura 80 ${r.label}: modelo do aquário` }), figCrop({ n: 80, rect: r.panel, scale: K80, alt: `Figura 80 ${r.label}: painel de texto` })),
      ),
    ),
  );
}

// a frase da linha 2 do Quadro 9 deve ser a mesma do painel (b) da Figura 80 (conferida no TCC, p. 119)
if (!Q9.rows[LINKED_ROW][1].includes('Quando o vento começa a soprar')) throw new Error('s15: linha 2 do Quadro 9 não corresponde ao painel (b) da Figura 80');

function quadro9() {
  return h(
    'table',
    { class: 's15__q9' },
    h('thead', {}, h('tr', {}, h('th', { scope: 'col', 'aria-label': 'Linha' }), Q9.columns.map((c) => h('th', { scope: 'col' }, c)))),
    h(
      'tbody',
      {},
      Q9.rows.map((r, i) =>
        h(
          'tr',
          { class: i === LINKED_ROW ? 'is-linked' : '' },
          h('td', {}, h('span', { class: i === LINKED_ROW ? 'fmark-key t-num' : 's15__rn t-num' }, String(i + 1))),
          r.map((c) => h('td', {}, c)),
        ),
      ),
    ),
  );
}

function authorship() {
  const steps = [
    { k: 'Conteúdo', t: 'roteiro elaborado pela equipe da exposição', p: `p. ${pg(R('narracao-roteiro'))}, ${pg(R('conteudo-equipe'))}` },
    { k: 'Texto', t: 'adaptado do roteiro à consulta no navegador', p: `p. ${pg(R('textos-adaptados'))}` },
    { k: 'Voz', t: 'faixas gravadas com o modo de voz do ChatGPT (GPT Live)', p: `p. ${pg(R('narracao-gpt'))}` },
    { k: 'Sincronia', t: 'a animação avança entre instantes da fala; a sincronização foi conferida em pontos amostrados do áudio', p: `p. ${pg(R('sincronia-gradual'))}; Quadro 12` },
  ];
  return h(
    'section',
    { class: 's15__auth', 'aria-label': 'Do roteiro à narração' },
    h('p', { class: 's15__k' }, 'Quem fez cada parte'),
    h('ol', {}, steps.map((s) => h('li', {}, h('p', { class: 's15__ak' }, s.k), h('p', { class: 's15__at' }, s.t), h('p', { class: 's15__ap' }, s.p)))),
    h('p', { class: 's15__note' }, `As vozes foram gravadas com o modo de voz do ChatGPT; o conteúdo científico e educativo foi elaborado pela equipe da exposição (p. ${pg(R('conteudo-equipe'))}).`),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [80, 68, 81].map((n) => figure(n).file),
  render() {
    const head = h('header', { class: 's15__head srail-head' }, h('h2', { class: 's15__title' }, 'O roteiro em texto, voz e movimento'), stateRail(STATES));
    const f80 = figure(80);
    const st0 = h(
      'div',
      { class: 's15__state s15__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h(
        'figure',
        { class: 's15__fig' },
        fig80rows(),
        h('figcaption', { class: 's15__src' }, `${figureCaption(f80)}. ${sourceLine(f80)} ${CROPNOTE}`),
      ),
      h(
        'div',
        { class: 's15__side' },
        h('p', { class: 's15__k' }, `Do roteiro à aplicação · Quadro 9, módulo Erosão eólica do solo (TCC, p. ${Q9.printedPage})`),
        quadro9(),
        h('p', { class: 's15__link' }, h('span', { class: 'fmark-key t-num' }, String(LINKED_ROW + 1)), h('span', {}, 'A frase da linha 2 é a fala do painel (b): o texto acompanha o início da ação do vento.')),
        authorship(),
      ),
    );
    const f68 = figure(68);
    const f81 = figure(81);
    const st1 = h(
      'div',
      { class: 's15__state s15__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      h(
        'figure',
        { class: 's15__fig' },
        panels(68, P68, K68, 's15__panels--68'),
        h('figcaption', { class: 's15__src' }, `${figureCaption(f68)}. ${sourceLine(f68)} ${CROPNOTE}`),
        h('p', { class: 's15__seq' }, `${R('fig68-sequencia').value} Os quadros são estáticos; na inspeção web, os dois clipes são reproduzidos separadamente.`),
      ),
      h(
        'div',
        { class: 's15__side s15__side--1' },
        h(
          'figure',
          { class: 's15__f81' },
          panels(81, P81, K81, 's15__panels--81'),
          h('figcaption', { class: 's15__src' }, `${figureCaption(f81)}. ${R('fig81-ciclo').value}`),
        ),
        h(
          'dl',
          { class: 's15__facts' },
          h('div', {}, h('dt', { class: 't-num' }, '11'), h('dd', {}, 'clipes em oito módulos, sincronizados com a narração')),
          h('div', {}, h('dt', { class: 't-num' }, '3'), h('dd', {}, 'experimentos em ciclo, com texto associado')),
        ),
        h(
          'aside',
          { class: 's15__caveat' },
          h('p', { class: 's15__k' }, 'Demonstrações visuais, não simulações validadas'),
          h('p', {}, `${R('demonstracoes-completo').value} ${R('tempos-explicacao').value} (p. ${pg(R('tempos-explicacao'))})`),
          h('p', {}, `Não houve calibração da dinâmica em relação ao experimento físico (p. ${pg(R('sem-calibracao'))}).`),
        ),
        h('p', { class: 's15__src' }, `Figura 81 — ${sourceLine(f81)} ${CROPNOTE} Sem vídeo local nesta apresentação: os clipes aparecem pelos quadros documentados no TCC.`),
      ),
    );
    return h('div', { class: 's15', 'data-state': '0' }, head, h('div', { class: 's15__stage' }, h('div', { class: 's15__states' }, st0, st1), refsLine(['silva2026', 'openaisd'], { className: 's15__refs' })));
  },
  onStep(step, section) {
    syncStates(section, '.s15', step);
  },
};
