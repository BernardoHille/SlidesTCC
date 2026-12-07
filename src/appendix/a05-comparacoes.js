/**
 * A5 — Comparações detalhadas das reconstruções (material suplementar). Seção 4.3 (p. 98–104).
 *
 * Estados exclusivos:
 *   0 · Comparador — o mesmo comparador do slide 11 (fotografia × 30k/60k/120k, Figuras 58–60), agora em
 *       tamanho nativo (1:1). Cortina disponível porque os enquadramentos são idênticos ("matched").
 *   1 · Detalhe sincronizado — as quatro vistas do enquadramento escolhido lado a lado; uma janela de
 *       400 × 230 pixels nativos ocupa a MESMA posição nas quatro (clique ou arraste numa miniatura).
 *       Só existe para as Figuras 58–60, cujos painéis têm enquadramento idêntico.
 *   2 · Irregularidades — Figura 61 em tamanho nativo (sem a ampliação de 1,5× do slide 11), leitura do
 *       TCC, fluidez e critério; o 60.000 não é apresentado como valor universal.
 *   3 · Outras vistas — Figura 56 (checkpoints de execuções distintas, mesma câmera) e Figura 63
 *       (comparação aproximada: enquadramentos distintos, cortina e detalhe sincronizado indisponíveis).
 * Nenhuma imagem é ampliada, desfocada ou filtrada; textos de leitura citados do TCC com página.
 */
import { VERSION } from '../core/flags.js';
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { apxHead, apxState } from '../components/appendix.js';
import { choiceGroup, createPairViewer } from '../components/pair-viewer.js';
import { syncStates } from '../components/states.js';
import { SETS, VARS } from '../slides/s11-reconstrucao.js';

const R = (k) => rd(`resultados.${k}`);
const RC = (k) => rd(`reconstrucao.${k}`);
const pg = (it) => it.src.printedPage;
const STATES = ['Comparador', 'Detalhe sincronizado', 'Irregularidades', 'Outras vistas'];

// painéis das Figuras 58–60: todos com 745 × 383 pixels e enquadramento idêntico
const NAT = { w: 745, h: 383 };
const PANELS = [{ id: 'ref', panel: 'a', label: 'Fotografia de referência' }, ...VARS.map((v) => ({ id: v.id, panel: v.panel, label: v.label, badge: v.badge, count: v.count }))];
for (const s of SETS) {
  for (const p of PANELS) {
    const c = crop(s.n, p.panel);
    if (c.width !== NAT.w || c.height !== NAT.h || c.alignment !== 'matched') throw new Error(`a5: painel ${s.n}${p.panel} fora do padrão matched 745 × 383`);
  }
}
// janela de detalhe (pixels nativos) e coluna das miniaturas
const WIN = { w: 400, h: 240 };
const COL = 400;
const OS = COL / NAT.w; // escala das miniaturas (< 1)
// posição inicial da janela em cada enquadramento: elementos citados na leitura do TCC
const START = {
  geral: { x: 40, y: 120, why: 'montantes das janelas e borda do armário (p. 99)' },
  detalhe: { x: 230, y: 20, why: 'texto impresso sobre a superfície curva (p. 100)' },
  textos: { x: 200, y: 90, why: 'linhas de texto do painel inclinado (p. 100)' },
};

const fig61 = figure(61);
const fig56 = figure(56);
const fig63 = figure(63);

/* ---------- estado 0 · comparador em tamanho nativo ---------- */
function comparator(root) {
  let setId = 'geral';
  let varId = '60k';
  const pv = createPairViewer({ scale: 1, label: 'Fotografia de referência e treinamento selecionado, em tamanho nativo' });
  const obsK = h('p', { class: 'apx__k' });
  const obsList = h('ul', { class: 'a5__obs' });
  const readEl = h('div', { class: 'a5__read' });
  const srcEl = h('p', { class: 'apx__src' });
  const sets = choiceGroup({
    label: 'Enquadramento comparado',
    className: 'a5__choice',
    items: SETS.map((s) => ({ id: s.id, content: [h('span', {}, s.label), h('span', { class: 'a5__fig t-num' }, `Fig. ${s.n}`)] })),
    onSelect: (id) => update(id, varId),
  });
  const vars = choiceGroup({
    label: 'Treinamento',
    className: 'a5__choice',
    items: VARS.map((v) => ({ id: v.id, content: [h('span', {}, v.label.replace(' iterações', '')), v.badge ? h('span', { class: 'pair__badge' }, v.badge) : null] })),
    onSelect: (id) => update(setId, id),
  });
  function update(s, v) {
    setId = s;
    varId = v;
    const set = SETS.find((x) => x.id === s);
    const vv = VARS.find((x) => x.id === v);
    const a = crop(set.n, 'a');
    const b = crop(set.n, vv.panel);
    const f = figure(set.n);
    const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
    pv.show({
      alignment: 'matched',
      a: { src: a.file, label: 'Fotografia de referência', short: 'fotografia', width: a.width, height: a.height, zoom },
      b: { src: b.file, label: vv.label, short: vv.label, sub: `${vv.count} gaussianas`, badge: vv.badge, width: b.width, height: b.height, zoom },
    });
    sets.set(s);
    vars.set(v);
    obsK.textContent = `${set.label} · observado no TCC (p. ${set.pages})`;
    obsList.replaceChildren(...set.obs.map((t) => h('li', {}, t)));
    readEl.replaceChildren(...[h('p', { class: 'apx__k' }, `Leitura · ${vv.label}`), h('p', { class: 'a5__rt' }, vv.read), h('p', { class: 'a5__rs' }, vv.readSrc), vv.note ? h('p', { class: 'a5__rs' }, vv.note) : null].filter(Boolean));
    srcEl.textContent = `${figureCaption(f)}. Painéis de ${a.width} × ${a.height} pixels em tamanho nativo (1:1 no palco de 1920 × 1080), sem ampliação nem filtro. ${sourceLine(f)}`;
    root.dataset.set = s;
    root.dataset.variant = v;
  }
  update(setId, varId);
  return h(
    'div',
    { class: 'a5__s0' },
    h('div', { class: 'a5__bar' }, h('div', { class: 'a5__ctl' }, h('span', { class: 'a5__cl' }, 'Enquadramento'), sets.el), h('div', { class: 'a5__ctl' }, h('span', { class: 'a5__cl' }, 'Treinamento'), vars.el), pv.modeToggle),
    pv.el,
    h('div', { class: 'a5__band' }, h('section', {}, obsK, obsList), readEl),
    srcEl,
  );
}

/* ---------- estado 1 · detalhe sincronizado (somente enquadramentos idênticos) ---------- */
function syncDetail(root) {
  let setId = 'geral';
  let pos = { x: 0, y: 0 };
  const ovH = Math.round(NAT.h * OS);
  const cols = PANELS.map((p) => {
    const ov = h('img', { alt: '', width: NAT.w, height: NAT.h, draggable: 'false', decoding: 'async' });
    const win = h('span', { class: 'a5__win', 'aria-hidden': 'true' });
    const frame = h('div', { class: 'a5__ov', 'data-captures-pointer': '', style: { width: `${COL}px`, height: `${ovH}px` } }, ov, win);
    const dimg = h('img', { alt: '', width: NAT.w, height: NAT.h, draggable: 'false', decoding: 'async', style: { width: `${NAT.w}px`, height: `${NAT.h}px` } });
    const det = h('div', { class: 'a5__det', style: { width: `${WIN.w}px`, height: `${WIN.h}px` } }, dimg);
    let dragging = false;
    const move = (e) => {
      const r = frame.getBoundingClientRect();
      place(((e.clientX - r.left) / r.width) * NAT.w - WIN.w / 2, ((e.clientY - r.top) / r.height) * NAT.h - WIN.h / 2);
    };
    frame.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      dragging = true;
      frame.setPointerCapture(e.pointerId);
      move(e);
    });
    frame.addEventListener('pointermove', (e) => dragging && move(e));
    const end = () => (dragging = false);
    frame.addEventListener('pointerup', end);
    frame.addEventListener('pointercancel', end);
    const head = h('figcaption', { class: 'a5__ch' }, h('span', {}, h('b', {}, p.label), p.badge ? h('span', { class: 'pair__badge' }, p.badge) : null), h('span', { class: 'a5__cc t-num' }, p.count ? `${p.count} gaussianas` : ' '));
    return { p, ov, win, dimg, el: h('figure', { class: `a5__col ${p.badge ? 'is-badged' : ''}` }, head, frame, det) };
  });
  const whyEl = h('span', { class: 'a5__why' });
  const obsK = h('span');
  const obsList = h('ul', { class: 'a5__obs a5__obs--row' });
  const srcEl = h('p', { class: 'apx__src' });

  function place(x, y) {
    pos = { x: Math.round(Math.max(0, Math.min(NAT.w - WIN.w, x))), y: Math.round(Math.max(0, Math.min(NAT.h - WIN.h, y))) };
    for (const c of cols) {
      Object.assign(c.win.style, { left: `${(pos.x / NAT.w) * 100}%`, top: `${(pos.y / NAT.h) * 100}%`, width: `${(WIN.w / NAT.w) * 100}%`, height: `${(WIN.h / NAT.h) * 100}%` });
      c.dimg.style.transform = `translate(${-pos.x}px, ${-pos.y}px)`;
    }
    root.dataset.win = `${pos.x},${pos.y}`;
  }
  const sets = choiceGroup({
    label: 'Enquadramento do detalhe',
    className: 'a5__choice',
    items: SETS.map((s) => ({ id: s.id, content: [h('span', {}, s.label), h('span', { class: 'a5__fig t-num' }, `Fig. ${s.n}`)] })),
    onSelect: (id) => setSet(id),
  });
  const reset = choiceGroup({ label: 'Janela', className: 'a5__choice', items: [{ id: 'start', content: 'Região inicial' }], onSelect: () => place(START[setId].x, START[setId].y) });
  function setSet(id) {
    setId = id;
    const set = SETS.find((s) => s.id === id);
    for (const c of cols) {
      const k = crop(set.n, c.p.panel);
      c.ov.src = k.file;
      c.dimg.src = k.file;
      c.ov.alt = `${c.p.label}, miniatura da Figura ${set.n}`;
      c.dimg.alt = `${c.p.label}, detalhe em tamanho nativo`;
    }
    sets.set(id);
    whyEl.textContent = `Região inicial: ${START[id].why}`;
    obsK.textContent = `${set.label} · observado no TCC (p. ${set.pages})`;
    obsList.replaceChildren(...set.obs.map((t) => h('li', {}, t)));
    srcEl.textContent = `${figureCaption(figure(set.n))}. Miniaturas a ${OS.toFixed(2).replace('.', ',')}×; janela de ${WIN.w} × ${WIN.h} pixels em tamanho nativo (1:1 no palco de 1920 × 1080), na mesma posição nas quatro vistas, sem ampliação nem filtro. ${sourceLine(figure(set.n))}`;
    root.dataset.syncSet = id;
    place(START[id].x, START[id].y);
  }
  setSet(setId);
  return h(
    'div',
    { class: 'a5__s1' },
    h('div', { class: 'a5__bar' }, h('div', { class: 'a5__ctl' }, h('span', { class: 'a5__cl' }, 'Enquadramento'), sets.el), h('p', { class: 'a5__hint' }, 'Clique ou arraste numa miniatura: a janela se move nas quatro vistas. ', whyEl), reset.el),
    h('div', { class: 'a5__cols' }, cols.map((c) => c.el)),
    h('section', {}, h('p', { class: 'apx__k a5__ok' }, obsK), obsList),
    srcEl,
  );
}

/* ---------- estado 2 · irregularidades (Figura 61 em tamanho nativo) ---------- */
function irregularities() {
  const region = (title, pa, pb) =>
    h(
      'figure',
      { class: 'a5__region' },
      h('figcaption', { class: 'apx__k' }, title),
      h(
        'div',
        { class: 'a5__rpair' },
        [pa, pb].map((p) => {
          const c = crop(61, p);
          return h('div', { class: `a5__rcell ${/^120/.test(c.label) ? 'is-120' : ''}` }, h('img', { src: c.file, alt: `Figura 61, ${c.label}`, width: c.width, height: c.height, decoding: 'async' }), h('span', { class: 't-num' }, `${c.label.split(' | ')[0]} iterações`));
        }),
      ),
    );
  return h(
    'div',
    { class: 'a5__s2' },
    h(
      'div',
      { class: 'a5__regions' },
      region('Região 1 · manchas', 'a', 'b'),
      region('Região 2 · feições alongadas', 'c', 'd'),
      h('p', { class: 'apx__src' }, `${figureCaption(fig61)}. Recortes correspondentes de 250 pixels de largura em tamanho nativo (no slide 11${VERSION === 'complete' ? '' : ' da versão completa'}, ampliados 1,5× para projeção). ${sourceLine(fig61)}`),
    ),
    h(
      'div',
      { class: 'a5__judge' },
      h('section', {}, h('p', { class: 'apx__k' }, `Observado no TCC (p. ${pg(R('ganhos-120k'))}–${pg(R('irreg-causa'))})`), h('ul', { class: 'a5__obs' }, h('li', {}, R('ganhos-120k').value), h('li', {}, `Na Figura 61: ${R('fig61-regioes').value}.`), h('li', {}, R('irreg-causa').value))),
      h(
        'section',
        {},
        h('p', { class: 'apx__k' }, 'Fluidez'),
        h(
          'ul',
          { class: 'a5__obs' },
          h('li', {}, `Ocorrência pontual com o 120.000: ${RC('8fps').value} (p. ${pg(RC('8fps'))}).`),
          h('li', {}, `Medições comparativas arquivadas em 1.920 × 1.080 pixels: medianas de renderização de ${RC('medianas-render').value} (p. ${pg(RC('medianas-render'))}).`),
        ),
      ),
      h('section', { class: 'a5__crit' }, h('p', { class: 'apx__k' }, `Critério de adoção (p. ${pg(RC('criterio-60k'))})`), h('p', { class: 'a5__q' }, `“Adotou-se a reconstrução de 60.000 iterações porque ${RC('criterio-60k').value}.”`)),
      h(
        'p',
        { class: 'apx__note' },
        h('b', {}, 'O 60.000 não é um valor universal. '),
        `${R('selecao-uso').value.replace(/\.$/, '')} (p. ${pg(R('selecao-uso'))}). ${R('quadro7-limita').value.replace(/\.$/, '')} (p. ${pg(R('quadro7-limita'))}). O TCC não estabelece 60.000 iterações como valor ideal para outras cenas ou configurações.`,
      ),
    ),
  );
}

/* ---------- estado 3 · outras vistas (Figuras 56 e 63) ---------- */
function others() {
  const pv = createPairViewer({ scale: 0.8, label: 'Comparação aproximada da Figura 63' });
  const a = crop(63, 'a');
  const b = crop(63, 'b');
  if (a.alignment !== 'different') throw new Error('a5: Figura 63 deveria ter enquadramentos distintos');
  const zoom = { src: fig63.file, caption: `${figureCaption(fig63)}. ${sourceLine(fig63)}` };
  pv.show({ alignment: a.alignment, a: { src: a.file, label: 'Fotografia de referência', width: a.width, height: a.height, zoom }, b: { src: b.file, label: 'Vista do modelo tratado', width: b.width, height: b.height, zoom } });
  return h(
    'div',
    { class: 'a5__s3' },
    h(
      'section',
      { class: 'a5__row' },
      h(
        'figure',
        { class: 'a5__f56' },
        h('img', { src: fig56.file, alt: figureCaption(fig56), width: fig56.width, height: fig56.height, decoding: 'async', style: { width: `${fig56.width}px`, height: `${fig56.height}px` } }),
        h('figcaption', { class: 'apx__src' }, `${figureCaption(fig56)}. Tamanho nativo. ${sourceLine(fig56)}`),
      ),
      h(
        'div',
        { class: 'a5__side' },
        h('p', { class: 'apx__k' }, `Mesma câmera, execuções distintas (p.\u00a0${fig56.printedPage})`),
        h('p', {}, 'As reconstruções de 6.000 e 12.000 iterações partiram da nuvem densa, e a de 30.000, da esparsa. No mesmo enquadramento, o piso do corredor, as luminárias e os painéis laterais tornam-se reconhecíveis à medida que a representação ganha definição.'),
      ),
    ),
    h(
      'section',
      { class: 'a5__row a5__row--63' },
      h('div', { class: 'a5__f63' }, pv.el, h('p', { class: 'apx__src' }, `${figureCaption(fig63)}. Painéis de ${a.width} × ${a.height} pixels a 0,8×. ${sourceLine(fig63)}`)),
      h(
        'div',
        { class: 'a5__side' },
        h('p', { class: 'apx__k' }, 'Comparação aproximada (p. 103)'),
        h('p', {}, 'Reconhecem-se o mapa, o painel e a sequência de perfis junto à parede. A textura e as divisões entre amostras permanecem visíveis na vista renderizada; as etiquetas menores ficam menos legíveis e a porção inferior apresenta regiões difusas.'),
        h('p', { class: 'apx__note is-muted' }, h('b', {}, 'Enquadramentos distintos. '), 'A comparação descreve o que se observa em dois enquadramentos da mesma região (p. 103): por isso não há cortina nem detalhe sincronizado nesta figura.'),
        pv.modeToggle,
      ),
    ),
  );
}

export default {
  status: 'final',
  steps: 3,
  printSteps: [0, 1, 2, 3],
  preload: [...SETS.flatMap((s) => PANELS.map((p) => crop(s.n, p.panel).file)), ...['a', 'b', 'c', 'd'].map((p) => crop(61, p).file), crop(63, 'a').file, crop(63, 'b').file, fig56.file],
  render(ctx) {
    const root = h('div', { class: 'apx a5', 'data-state': '0' });
    const head = apxHead(ctx.slide, { states: STATES });
    const body = h('div', { class: 'apx__body' }, apxState(0, comparator(root)), apxState(1, syncDetail(root)), apxState(2, irregularities()), apxState(3, others()));
    root.append(head, body);
    return root;
  },
  onStep(step, section) {
    syncStates(section, '.a5', step);
  },
};
