/**
 * Versão de 15 min · slide 10 · Três treinamentos, a mesma fotografia (tema claro, 50 s).
 * Parte IV · Resultados (§4.3, p. 98–103; Quadro 7, p. 64). Revisão de síntese: menos texto, recortes maiores.
 *
 * Estado único, organizado por COLUNA (fotografia · 30.000 · 60.000 · 120.000), lido na horizontal:
 *  - cabeçalho de cada coluna com uma leitura curta (TCC): 30.000 "menor definição" (p. 99); 60.000
 *    "melhor adequação documental" (p. 103), emoldurado e com o selo "selecionada"; 120.000 "ganhos pontuais
 *    e irregularidades" (p. 101 e 103); na fotografia, o que o tracejado marca (montantes das janelas e
 *    bordas do armário, p. 99);
 *  - linha 1: vista geral da Figura 58 (painéis "matched" de 745 × 383 a 0,55×), com contornos tracejados;
 *  - linhas 2 e 3: recortes em tamanho original (1:1, janela com overflow oculto, mais altos que na revisão
 *    anterior) da MESMA região nas quatro vistas: texto impresso sobre a superfície curva (Figura 59) e linhas
 *    de texto do painel inclinado (Figura 60), conforme p. 100;
 *  - linha 4: Figura 61 (60.000 × 120.000, regiões 1 e 2, a 0,78×) nas colunas correspondentes; nas colunas
 *    da fotografia e do 30.000: "≈ 3 milhões de gaussianas" (Tabela 2, p. 98, conferido no módulo), a
 *    ressalva "Os ensaios também diferiram em parâmetros de treinamento" (Quadro 7, p. 64), fontes e
 *    referências.
 * Movido para o material suplementar: contagens exatas (Tabela 2 e Tabela 3) e Quadro 7 como matriz em A09
 * (x08); comparações detalhadas em A11 (x10). Nenhuma duração, FPS ou PSNR.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const R = (k) => rd(`resultados.${k}`);
const RC = (k) => rd(`reconstrucao.${k}`);
const pg = (it) => it.src.printedPage;
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));

const T2 = table('tabela-02');
const Q7 = frame('quadro-07');
// "≈ 3 milhões de gaussianas": as três reconstruções comparadas ficam a menos de 1% de 3.000.000 (Tabela 2)
for (const re of [/comparativo/, /^60\.000/, /^120\.000/]) {
  const r = T2.rows.find((x) => re.test(x[0]));
  if (!r || Math.abs(num(r[2]) - 3e6) / 3e6 > 0.01) throw new Error(`f10: Tabela 2 sem contagem ≈ 3 milhões em ${re}`);
}
// ressalva: os ensaios diferiram em outros parâmetros (Quadro 7)
const Q7_DIFF = Q7.rows.filter((r) => r[2] !== r[3]);
if (!Q7_DIFF.length) throw new Error('f10: Quadro 7 sem diferenças entre o 30.000 comparativo e o 60.000/120.000');
// leituras curtas: conferência contra o texto verificado do TCC
if (!/favoráveis à segunda na definição de contornos e texturas/.test(R('obs-30-60').value)) throw new Error('f10: obs-30-60 inesperado');
if (!/atenderam melhor à finalidade documental/.test(RC('criterio-60k').value)) throw new Error('f10: criterio-60k inesperado');
if (!/ganhos locais de definição e também regiões com manchas e feições alongadas/.test(R('ganhos-120k').value)) throw new Error('f10: ganhos-120k inesperado');
if (!/montantes das janelas e as bordas do armário/.test(R('obs-montantes').value)) throw new Error('f10: obs-montantes inesperado');
if (!/texto impresso sobre a superfície curva/.test(R('obs-texto-curvo').value) || !/linhas de texto no painel inclinado/.test(R('obs-painel-foto').value)) throw new Error('f10: leituras das Figuras 59 e 60 inesperadas');
if (!/manchas na primeira região e feições alongadas na segunda/.test(R('fig61-regioes').value)) throw new Error('f10: leitura da Figura 61 inesperada');

const COL = 408; // largura de cada coluna no palco
const NAT = { w: 745, h: 383 }; // painéis "matched" das Figuras 58–60
const GV = COL / NAT.w; // vista geral a ≈ 0,55×
const DH = 116; // altura dos recortes 1:1 das Figuras 59 e 60
const K61 = 0.78; // Figura 61 (recortes de 250 px de largura → 195 px)
for (const n of [58, 59, 60]) {
  for (const p of ['a', 'b', 'c', 'd']) {
    const c = crop(n, p);
    if (c.width !== NAT.w || c.height !== NAT.h || c.alignment !== 'matched') throw new Error(`f10: painel ${n}${p} fora do padrão matched 745 × 383`);
  }
}

const COLS = [
  { panel: 'a', label: 'Fotografia de referência', read: `tracejado: janelas e armário`, key: true },
  { panel: 'b', label: '30.000 iterações', read: 'menor definição' },
  { panel: 'c', label: '60.000 iterações', read: 'melhor adequação documental', selected: true },
  { panel: 'd', label: '120.000 iterações', read: 'ganhos pontuais e irregularidades' },
];
// regiões destacadas na vista geral (pixels do painel de 745 × 383): montantes das janelas; bordas do armário
const MARKS = [
  [92, 52, 164, 210],
  [260, 160, 126, 223],
];
// recortes 1:1 (pixels do painel): texto sobre a superfície curva (59); linhas de texto do painel (60)
const DETAIL = {
  59: { rect: [250, 22, COL, DH], label: 'Figura 59 · texto impresso sobre a superfície curva' },
  60: { rect: [230, 98, COL, DH], label: 'Figura 60 · linhas de texto do painel inclinado' },
};

const zoomOf = (n) => {
  const f = figure(n);
  return { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
};
const clickZoom = (el, n) => {
  el.addEventListener('click', () => el.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoomOf(n) })));
  return el;
};

/** Painel inteiro da Figura 58 a GV×, com contornos tracejados (anotação desta apresentação). */
function general(c) {
  const k = crop(58, c.panel);
  const box = h(
    'div',
    { class: 'f10__gv', title: 'Ampliar a Figura 58', style: { width: `${COL}px`, height: `${Math.round(NAT.h * GV)}px` } },
    h('img', { src: k.file, alt: `Figura 58, ${k.label}`, width: COL, height: Math.round(NAT.h * GV), decoding: 'async', draggable: 'false' }),
    MARKS.map(([x, y, w, hh]) => h('span', { class: 'f10__hl', 'aria-hidden': 'true', style: { left: `${x * GV}px`, top: `${y * GV}px`, width: `${w * GV}px`, height: `${hh * GV}px` } })),
  );
  return clickZoom(box, 58);
}

/** Recorte 1:1 de uma região do painel (mesma posição nas quatro vistas). */
function detail(n, c) {
  const k = crop(n, c.panel);
  const [x, y, w, hh] = DETAIL[n].rect;
  if (x + w > NAT.w || y + hh > NAT.h) throw new Error(`f10: recorte da Figura ${n} fora do painel`);
  const box = h(
    'div',
    { class: 'f10__det', title: `Ampliar a Figura ${n}`, style: { width: `${w}px`, height: `${hh}px` } },
    h('img', { src: k.file, alt: `Figura ${n}, ${k.label}: recorte em tamanho original`, width: NAT.w, height: NAT.h, decoding: 'async', draggable: 'false', style: { left: `${-x}px`, top: `${-y}px`, width: `${NAT.w}px`, height: `${NAT.h}px` } }),
  );
  return clickZoom(box, n);
}

/** Par de recortes da Figura 61 (regiões 1 e 2) de um treinamento. */
function irregular(p1, p2) {
  return h(
    'div',
    { class: 'f10__f61' },
    [p1, p2].map((p) => {
      const k = crop(61, p);
      return clickZoom(h('div', { class: 'f10__r61', title: 'Ampliar a Figura 61' }, h('img', { src: k.file, alt: `Figura 61, ${k.label} iterações`, width: Math.round(k.width * K61), height: Math.round(k.height * K61), decoding: 'async', draggable: 'false' })), 61);
    }),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [...[58, 59, 60].flatMap((n) => ['a', 'b', 'c', 'd'].map((p) => crop(n, p).file)), ...['a', 'b', 'c', 'd'].map((p) => crop(61, p).file)],
  render() {
    const cells = [];
    COLS.forEach((c, i) => {
      const col = i + 1;
      const at = (row, el) => {
        el.style.gridColumn = String(col);
        el.style.gridRow = String(row);
        return el;
      };
      cells.push(
        at(
          1,
          h(
            'div',
            { class: `f10__ch ${c.selected ? 'is-selected' : ''}` },
            h('p', { class: 'f10__label' }, h('b', {}, c.label), c.selected ? h('span', { class: 'pair__badge' }, 'selecionada') : null),
            h('p', { class: `f10__read ${c.key ? 'is-key' : ''}` }, c.read, c.key ? h('span', { class: 'f10__pg' }, ` (p. ${pg(R('obs-montantes'))})`) : null),
          ),
        ),
        at(2, general(c)),
        at(4, detail(59, c)),
        at(6, detail(60, c)),
      );
    });
    // Figura 61: só 60.000 e 120.000 (colunas 3 e 4)
    const f61a = irregular('a', 'c');
    const f61b = irregular('b', 'd');
    Object.assign(f61a.style, { gridColumn: '3', gridRow: '8' });
    Object.assign(f61b.style, { gridColumn: '4', gridRow: '8' });

    const rowLabel = (row, content, colSpan = '1 / -1', cls = '') => h('p', { class: `f10__rl ${cls}`, style: { gridRow: String(row), gridColumn: colSpan } }, content);
    const pgSpan = (t) => h('span', { class: 'f10__pg' }, t);

    const side = h(
      'div',
      { class: 'f10__side', style: { gridRow: '7 / 9', gridColumn: '1 / 3' } },
      h('p', { class: 'f10__caveat' }, 'Os ensaios também diferiram em parâmetros de treinamento ', pgSpan(`(Quadro ${Q7.number}, p. ${Q7.printedPage})`)),
      h(
        'p',
        { class: 'f10__source' },
        `Figuras 58 a 61 (TCC, p. ${figure(58).printedPage}–${figure(61).printedPage}). Fonte: fotografia e renderizações comparativas da pesquisa (2026). Figura 58 a ${GV.toFixed(2).replace('.', ',')}×; 59 e 60: recortes em tamanho original, na mesma posição nas quatro vistas; 61 a ${String(K61).replace('.', ',')}×. Contornos: anotação desta apresentação. Leituras: TCC, p. ${pg(R('obs-30-60'))}, ${pg(R('ganhos-120k'))} e ${pg(RC('criterio-60k'))}.`,
      ),
      refsLine(['kerbl2023', 'spirula2026a'], { className: 'f10__refs' }),
      h('p', { class: 'f10__apx', 'data-credit': '' }, `Contagens (Tabela ${T2.number}) e Quadro ${Q7.number}: ${apxLabel('x08')} · comparações detalhadas: ${apxLabel('x10')}`),
    );

    const grid = h(
      'div',
      { class: 'f10__grid' },
      h('span', { class: 'f10__frame', 'aria-hidden': 'true' }),
      cells,
      rowLabel(3, [DETAIL[59].label, pgSpan(` (p. ${pg(R('obs-texto-curvo'))})`), ' · recortes em tamanho original']),
      rowLabel(5, [DETAIL[60].label, pgSpan(` (p. ${pg(R('obs-painel-foto'))})`)]),
      rowLabel(7, 'Figura 61 · regiões 1 e 2', '3', 'f10__rl--61'),
      rowLabel(7, ['manchas (1) e feições alongadas (2)', pgSpan(` (p. ${pg(R('fig61-regioes'))}–102)`)], '4', 'f10__rl--61'),
      f61a,
      f61b,
      side,
    );

    return h(
      'div',
      { class: 'f10' },
      h(
        'header',
        { class: 'f10__head' },
        h('h2', { class: 'f10__title' }, 'Três treinamentos, a mesma fotografia'),
        h('p', { class: 'f10__count' }, 'Três modelos com ', h('b', { class: 't-num' }, '≈ 3 milhões'), ' de gaussianas'),
      ),
      h('div', { class: 'f10__stage' }, grid),
    );
  },
};
