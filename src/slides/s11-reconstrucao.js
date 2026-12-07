/**
 * Slide 11 — Reconstrução por Gaussian Splatting (definitivo, Etapa 3). Parte IV — Resultados (§4.3, com §3.3.4).
 *
 * Série comparativa de 30.000, 60.000 e 120.000 iterações diante da MESMA fotografia de referência
 * (Figuras 58–60, recortes "matched" de 745 × 383 pixels). Exibição em tamanho nativo × 0,9 (sem
 * ampliação), lado a lado por padrão; cortina opcional, porque os enquadramentos são idênticos.
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Série comparativa — passos 0–3: vista geral 30k → 60k → 120k → textos de painel (60k).
 *       Botões de enquadramento e de treinamento permitem desviar do roteiro sem capturar as setas.
 *       Observações: texto do TCC (p. 99–100) para cada enquadramento; leitura de cada treinamento
 *       (p. 99 e 103). Ressalvas: Quadro 7 e 30k comparativo ≠ ensaio preliminar (Tabela 2).
 *   1 · Irregularidades e critério — passo 4: Figura 61 (recortes correspondentes; ampliação 1,5×
 *       declarada, como no protótipo B) e critério de adoção do 60k (p. 103).
 * Sem benchmark de FPS: as observações pontuais ficam nas notas.
 * Impressão: estado 0 vira grade fotografia + três treinamentos (Figura 58); estado 1 igual ao vivo.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { choiceGroup, createPairViewer } from '../components/pair-viewer.js';
import { stateRail, syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const RC = (k) => rd(`reconstrucao.${k}`);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const pg = (it) => it.src.printedPage;

const Q6 = frame('quadro-06');
const Q7 = frame('quadro-07');
const T2 = table('tabela-02');
const T3 = table('tabela-03');
const SCALE = 0.9;
const F61_SCALE = 1.5; // ampliação declarada no slide (recortes de 250 px de largura)

// teto de gaussianas: lido do Quadro 6 (linha "Representação")
const TETO = (Q6.rows.find((r) => r[0] === 'Representação') || [])[1]?.match(/teto de ([\d.]+) de gaussianas/)?.[1];
if (TETO !== '3.000.000') throw new Error(`Quadro 6: teto inesperado (${TETO})`);
// Quadro 7: única linha em que o 30k comparativo difere do 60k/120k
const Q7_DEPTH = Q7.rows.find((r) => /profundidade/.test(r[0]));
if (!Q7_DEPTH || Q7_DEPTH[2] !== '0,05' || Q7_DEPTH[3] !== '0') throw new Error('Quadro 7: linha de supervisão por profundidade inesperada');
const T2_PRELIM = T2.rows.find((r) => /preliminar/.test(r[0]));
const T3_TRAT = T3.rows.find((r) => /SuperSplat/.test(r[0]));
if (!T2_PRELIM || !T3_TRAT) throw new Error('Tabelas 2/3 sem as linhas esperadas');

export const SETS = [
  {
    n: 58,
    id: 'geral',
    label: 'Vista geral',
    obs: [R('obs-percurso').value, R('obs-30-60').value, `${R('obs-60-120').value} ${R('obs-montantes').value}`],
    pages: '99',
  },
  {
    n: 59,
    id: 'detalhe',
    label: 'Detalhe expositivo',
    obs: [R('obs-forma-cor').value, `${R('obs-caracteres').value} ${R('obs-texto-curvo').value}`],
    pages: '100',
  },
  {
    n: 60,
    id: 'textos',
    label: 'Textos de painel',
    obs: [R('obs-painel-foto').value, `No painel, ${R('obs-painel-texto').value}.`, `${R('obs-escala').value} (Kwon; Yu, 2025).`],
    pages: '100',
  },
];
export const VARS = [
  {
    id: '30k',
    panel: 'b',
    label: '30.000 iterações',
    count: RC('gaussianas-30k').value,
    read: 'Contornos e texturas menos definidos que no 60.000.',
    readSrc: `TCC, p. ${pg(R('obs-30-60'))}`,
    note: 'Série comparativa: não é o ensaio preliminar de 30.000.',
  },
  {
    id: '60k',
    panel: 'c',
    label: '60.000 iterações',
    badge: 'adotada',
    count: RC('gaussianas-60k').value,
    read: `${cap(RC('criterio-60k').value)}.`,
    readSrc: `critério de adoção, TCC, p. ${pg(RC('criterio-60k'))}`,
  },
  {
    id: '120k',
    panel: 'd',
    label: '120.000 iterações',
    count: RC('gaussianas-120k').value,
    read: `${cap(RC('120k-observacao').value)}.`,
    readSrc: `TCC, p. ${pg(RC('120k-observacao'))}`,
  },
];
// roteiro dos passos 0–3 (estado 0)
const SCRIPT = [
  ['geral', '30k'],
  ['geral', '60k'],
  ['geral', '120k'],
  ['textos', '60k'],
];
const STATES = ['Série comparativa', 'Irregularidades e critério'];

const panelOf = (setId, v) => {
  const set = SETS.find((s) => s.id === setId);
  const c = crop(set.n, v === 'ref' ? 'a' : VARS.find((x) => x.id === v).panel);
  return { set, c };
};
const zoomOf = (n) => {
  const f = figure(n);
  return { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
};

function facts() {
  return h(
    'ul',
    { class: 's11__facts' },
    h('li', {}, h('b', {}, 'Spirula Studio'), ' · 3D Gaussian Splatting'),
    h('li', {}, 'teto no treinamento selecionado: ', h('b', { class: 't-num' }, TETO), ' gaussianas (Quadro 6)'),
    h('li', {}, h('b', {}, '60.000 adotada'), ' → ', h('b', { class: 't-num' }, T3_TRAT[1]), ' após remover 41 no SuperSplat (Tabela 3)'),
  );
}

function caveat() {
  return h(
    'div',
    { class: 's11__caveat' },
    h('p', { class: 's11__k' }, 'Ressalvas'),
    h(
      'p',
      {},
      'As configurações não diferem só nas iterações: o 30.000 comparativo usou peso ',
      h('span', { class: 't-num' }, Q7_DEPTH[2]),
      ' na supervisão por profundidade; o 60.000 e o 120.000, peso ',
      h('span', { class: 't-num' }, Q7_DEPTH[3]),
      ` (Quadro 7, p. ${Q7.printedPage}).`,
    ),
    h('p', {}, `O 30.000 desta série não é o ensaio preliminar (${T2_PRELIM[1]}, RTX 3060); as durações da série comparativa não foram determinadas (Tabela 2).`),
  );
}

/** Estado 1 — Figura 61 + critério. */
function irregularities() {
  const f61 = figure(61);
  const region = (title, pa, pb) =>
    h(
      'figure',
      { class: 's11__region' },
      h('figcaption', { class: 's11__rk' }, title),
      h(
        'div',
        { class: 's11__rpair' },
        [pa, pb].map((p) => {
          const c = crop(61, p);
          const is120 = /^120/.test(c.label);
          return h(
            'div',
            { class: `s11__rcell ${is120 ? 's11__rcell--120' : ''}` },
            h('img', { src: c.file, alt: `Figura 61, ${c.label}`, width: Math.round(c.width * F61_SCALE), height: Math.round(c.height * F61_SCALE), decoding: 'async' }),
            h('span', { class: 't-num' }, `${c.label.split(' | ')[0]} iterações`),
          );
        }),
      ),
    );
  return h(
    'div',
    { class: 's11__state s11__state--1', 'data-step': '4', 'data-step-fx': 'fade' },
    h(
      'div',
      { class: 's11__regions' },
      region('Região 1 · manchas na renderização de 120.000', 'a', 'b'),
      region('Região 2 · feições alongadas na renderização de 120.000', 'c', 'd'),
    ),
    h('p', { class: 's11__src' }, `${figureCaption(f61)}. Recortes correspondentes de 250 pixels de largura, exibidos com ampliação de 1,5× para projeção, sem outro tratamento. ${sourceLine(f61)}`),
    h(
      'div',
      { class: 's11__judge' },
      h(
        'article',
        {},
        h('p', { class: 's11__k' }, '120.000 iterações'),
        h('p', { class: 's11__q' }, R('ganhos-120k').value),
        h('p', { class: 's11__qnote' }, `${R('irreg-causa').value} (p. ${pg(R('irreg-causa'))})`),
      ),
      h(
        'article',
        { class: 's11__crit' },
        h('p', { class: 's11__k' }, 'Por que o 60.000 foi adotado'),
        h('p', { class: 's11__q' }, `“${cap(RC('criterio-60k').value)}.”`),
        h('p', { class: 's11__qnote' }, `TCC, p. ${pg(RC('criterio-60k'))}. ${R('selecao-uso').value}`),
      ),
      h(
        'article',
        {},
        h('p', { class: 's11__k' }, 'O que não se conclui'),
        h(
          'ul',
          { class: 's11__obs s11__not' },
          h('li', {}, 'que 60.000 iterações seja um valor ideal para outras cenas ou configurações;'),
          h('li', {}, `que a diferença de ${RC('diferenca-3376').value.replace(/^([\d.]+ gaussianas).*/, '$1')} entre os PLY explique o comportamento da visualização (p. ${pg(RC('diferenca-3376'))});`),
          h('li', {}, 'que todas as diferenças decorram apenas do número de iterações (Quadro 7).'),
        ),
      ),
    ),
    h('div', { class: 's11__foot' }, facts(), refsLine(['kerbl2023', 'spirula2026a'], { className: 's11__refs' })),
  );
}

export default {
  status: 'final',
  steps: 4,
  printSteps: [0, 4],
  preload: [...SETS.flatMap((s) => ['a', 'b', 'c', 'd'].map((p) => crop(s.n, p).file)), ...['a', 'b', 'c', 'd'].map((p) => crop(61, p).file)],
  render(ctx) {
    const root = h('div', { class: 's11', 'data-state': '0' });
    const head = h('header', { class: 's11__head srail-head' }, h('h2', { class: 's11__title' }, 'Três treinamentos, a mesma fotografia'), stateRail(STATES));

    // ---------- estado 0 · impressão: grade da Figura 58
    if (ctx.print) {
      const n = 58;
      const cell = (p, v) => {
        const c = crop(n, p);
        return h(
          'figure',
          { class: `s11__pcell ${v && v.badge ? 'is-badged' : ''}` },
          h('img', { src: c.file, alt: c.label, width: Math.round(c.width * 0.75), height: Math.round(c.height * 0.75) }),
          h('figcaption', {}, h('b', {}, v ? v.label : 'Fotografia de referência'), v && v.badge ? h('span', { class: 'pair__badge' }, v.badge) : null, v ? h('span', { class: 't-num' }, `${v.count} gaussianas`) : null),
        );
      };
      const st0 = h(
        'div',
        { class: 's11__state s11__state--0 s11__state--print', 'data-step': '0', 'data-step-until': '3' },
        h(
          'div',
          { class: 's11__pmain' },
          h('div', { class: 's11__pgrid' }, cell('a'), ...VARS.map((v) => cell(v.panel, v))),
          h('p', { class: 's11__src' }, `${figureCaption(figure(n))}. Painéis exibidos a 0,75× do tamanho extraído. ${sourceLine(figure(n))} Figuras 59 e 60 (detalhe e textos): TCC, p. 100.`),
          facts(),
        ),
        h(
          'aside',
          { class: 's11__pside' },
          h('p', { class: 's11__k' }, `Observado no TCC (p. ${SETS[0].pages}–100)`),
          h('ul', { class: 's11__obs' }, [...SETS[0].obs, SETS[2].obs[1]].map((t) => h('li', {}, t))),
          h('p', { class: 's11__k' }, 'Leitura de cada treinamento'),
          h('dl', { class: 's11__reads' }, VARS.flatMap((v) => [h('dt', {}, v.label), h('dd', {}, v.read)])),
          caveat(),
        ),
      );
      root.append(head, h('div', { class: 's11__stage' }, st0, irregularities()));
      return root;
    }

    // ---------- estado 0 · ao vivo
    let setId = 'geral';
    let varId = '30k';
    const pv = createPairViewer({ scale: SCALE, label: 'Fotografia de referência e treinamento selecionado' });
    const obsK = h('p', { class: 's11__k' });
    const obsList = h('ul', { class: 's11__obs' });
    const readEl = h('div', { class: 's11__read' });
    const srcEl = h('p', { class: 's11__src' });

    const sets = choiceGroup({
      label: 'Enquadramento comparado',
      className: 's11__sets',
      items: SETS.map((s) => ({ id: s.id, content: [h('span', {}, s.label), h('span', { class: 's11__fig t-num' }, `Fig. ${s.n}`)] })),
      onSelect: (id) => update(id, varId),
    });
    const vars = choiceGroup({
      label: 'Treinamento',
      className: 's11__vars',
      items: VARS.map((v) => ({
        id: v.id,
        className: v.badge ? 'is-badged' : '',
        content: [
          h('span', { class: 's11__vl' }, v.label),
          h('span', { class: 's11__vc' }, h('span', { class: 't-num' }, `${v.count} gaussianas`), v.badge ? h('span', { class: 'pair__badge' }, v.badge) : null),
        ],
      })),
      onSelect: (id) => update(setId, id),
    });

    function update(s, v) {
      setId = s;
      varId = v;
      const { set, c: ref } = panelOf(s, 'ref');
      const { c } = panelOf(s, v);
      const vv = VARS.find((x) => x.id === v);
      pv.show({
        alignment: ref.alignment === 'matched' && c.alignment === 'matched' ? 'matched' : 'different',
        a: { src: ref.file, label: 'Fotografia de referência', short: 'fotografia', width: ref.width, height: ref.height, zoom: zoomOf(set.n) },
        b: { src: c.file, label: vv.label, short: vv.label, badge: vv.badge, width: c.width, height: c.height, zoom: zoomOf(set.n) },
      });
      sets.set(s);
      vars.set(v);
      obsK.textContent = `${set.label} · observado no TCC (p. ${set.pages})`;
      obsList.replaceChildren(...set.obs.map((t) => h('li', {}, t)));
      readEl.replaceChildren(...[h('p', { class: 's11__k' }, `Leitura · ${vv.label}`), h('p', { class: 's11__rt' }, vv.read), h('p', { class: 's11__rs' }, vv.readSrc), vv.note ? h('p', { class: 's11__rn' }, vv.note) : null].filter(Boolean));
      srcEl.textContent = `${figureCaption(figure(set.n))}. Painéis de ${ref.width} × ${ref.height} pixels exibidos a 0,9×. ${sourceLine(figure(set.n))}`;
      root.dataset.set = s;
      root.dataset.variant = v;
    }
    root.__go = (step) => {
      const [s, v] = SCRIPT[Math.min(step, SCRIPT.length - 1)];
      update(s, v);
    };

    const st0 = h(
      'div',
      { class: 's11__state s11__state--0', 'data-step': '0', 'data-step-until': '3', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's11__main' },
        h('div', { class: 's11__bar' }, sets.el, pv.modeToggle),
        pv.el,
        srcEl,
        h('div', { class: 's11__band' }, h('section', { class: 's11__obsbox' }, obsK, obsList), caveat()),
      ),
      h('aside', { class: 's11__side' }, h('p', { class: 's11__k' }, 'Treinamento'), vars.el, readEl, facts(), refsLine(['kerbl2023', 'spirula2026a', 'kwon2025'], { className: 's11__refs' })),
    );
    update(setId, varId);
    root.append(head, h('div', { class: 's11__stage' }, st0, irregularities()));
    return root;
  },
  onStep(step, section, ctx) {
    const root = syncStates(section, '.s11', step >= 4 ? 1 : 0);
    if (!root || ctx.print) return;
    if (step <= 3 && root.__go) root.__go(step);
  },
};
