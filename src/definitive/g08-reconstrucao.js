/**
 * Apresentação definitiva · slide 08 · Reconstrução por Gaussian Splatting (tema claro, 65 s).
 * Parte IV · Resultados (§4.3, p. 98–103; Quadro 6, p. 62; Quadro 7, p. 64).
 * Origem: ../short/f10-comparacao.js (slide 12 da consolidada), com a faixa de parâmetros de
 * ../short/f09-treinamento.js. Módulo próprio (classes .g08__); os módulos de origem não mudam.
 *
 * Estado único, organizado por COLUNA (fotografia · 30.000 · 60.000 · 120.000):
 *  - cabeçalho de cada coluna com a leitura curta pedida pelo autor: 30.000 "Menor definição" (p. 99);
 *    60.000 "Melhor adequação documental" (p. 103), coluna emoldurada em amarelo e com o selo "selecionada";
 *    120.000 "Ganhos pontuais e irregularidades" (p. 101 e 103);
 *  - linha 1: vista geral da Figura 58 (painéis "matched" de 745 × 383 a 0,55×), sem contornos;
 *  - linha 2: recorte em tamanho original (1:1, janela com overflow oculto, mais alto que na origem) da
 *    MESMA região nas quatro vistas: texto impresso sobre a superfície curva (Figura 59, p. 100);
 *  - linha 3: Figura 61 (60.000 × 120.000, regiões 1 e 2, a 0,8×) nas colunas correspondentes; nas colunas
 *    da fotografia e do 30.000, a faixa de parâmetros do treinamento selecionado (Quadro 6, conferido no
 *    módulo): dois recortes REAIS, em tamanho original, do registro de configuração do Spirula Studio
 *    (assets/figures/screens/spirula-treino-120k-b.png, nenhum pixel alterado), "3dgs Primitive" e
 *    "3,000,000 Max splats", e "60.000 iterações selecionadas" em texto. O registro é do ensaio de 120.000
 *    iterações (não existe captura da configuração do ensaio de 60.000), por isso a linha "120,000 Training
 *    steps" não é exibida; a procedência e a relação documentada (Quadro 7: 60.000 e 120.000 na mesma
 *    coluna) ficam no crédito. Abaixo, a ressalva "Os ensaios também diferiram em parâmetros de
 *    treinamento." (Quadro 7, p. 64);
 *  - rodapé: crédito curto das figuras e dos recortes, e uma linha de referências.
 * Saíram em relação à origem: Figura 60 (painel inclinado), contornos tracejados e sua legenda, rótulos de
 * linha, contagem "≈ 3 milhões" do cabeçalho, páginas ao lado de cada leitura, legenda longa das Figuras 58
 * a 61 e chamadas para o material suplementar. Nenhuma duração, FPS ou PSNR.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const R = (k) => rd(`resultados.${k}`);
const RC = (k) => rd(`reconstrucao.${k}`);
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));

const T2 = table('tabela-02');
const Q6 = frame('quadro-06');
const Q7 = frame('quadro-07');
// as três reconstruções comparadas ficam a menos de 1% de 3.000.000 de gaussianas (Tabela 2)
for (const re of [/comparativo/, /^60\.000/, /^120\.000/]) {
  const r = T2.rows.find((x) => re.test(x[0]));
  if (!r || Math.abs(num(r[2]) - 3e6) / 3e6 > 0.01) throw new Error(`g08: Tabela 2 sem contagem ≈ 3 milhões em ${re}`);
}
// faixa de parâmetros: o que o slide afirma sobre o treinamento selecionado está no Quadro 6
const q6 = Q6.rows.map((r) => r[1]).join(' ');
for (const s of ['3DGS', '60.000 iterações', 'teto de 3.000.000']) {
  if (!q6.includes(s)) throw new Error(`g08: Quadro 6 sem "${s}"`);
}
// procedência dos recortes: 60.000 e 120.000 compartilham a mesma coluna do Quadro 7
if (!/^60\.000 e 120\.000$/.test(Q7.columns[3])) throw new Error('g08: Quadro 7 sem a coluna "60.000 e 120.000"');
// ressalva: os ensaios diferiram em outros parâmetros (Quadro 7)
const Q7_DIFF = Q7.rows.filter((r) => r[2] !== r[3]);
if (!Q7_DIFF.length) throw new Error('g08: Quadro 7 sem diferenças entre o 30.000 comparativo e o 60.000/120.000');
// leituras curtas: conferência contra o texto verificado do TCC
if (!/favoráveis à segunda na definição de contornos e texturas/.test(R('obs-30-60').value)) throw new Error('g08: obs-30-60 inesperado');
if (!/atenderam melhor à finalidade documental/.test(RC('criterio-60k').value)) throw new Error('g08: criterio-60k inesperado');
if (!/ganhos locais de definição e também regiões com manchas e feições alongadas/.test(R('ganhos-120k').value)) throw new Error('g08: ganhos-120k inesperado');
if (!/texto impresso sobre a superfície curva/.test(R('obs-texto-curvo').value)) throw new Error('g08: leitura da Figura 59 inesperada');
if (!/manchas na primeira região e feições alongadas na segunda/.test(R('fig61-regioes').value)) throw new Error('g08: leitura da Figura 61 inesperada');

const COL = 408; // largura de cada coluna no palco
const NAT = { w: 745, h: 383 }; // painéis "matched" das Figuras 58 e 59
const GV = COL / NAT.w; // vista geral a ≈ 0,55×
const DH = 216; // altura do recorte 1:1 da Figura 59
const K61 = 0.8; // Figura 61 (recortes de 250 px de largura → 200 px)
for (const n of [58, 59]) {
  for (const p of ['a', 'b', 'c', 'd']) {
    const c = crop(n, p);
    if (c.width !== NAT.w || c.height !== NAT.h || c.alignment !== 'matched') throw new Error(`g08: painel ${n}${p} fora do padrão matched 745 × 383`);
  }
}

const COLS = [
  { panel: 'a', label: 'Fotografia de referência' },
  { panel: 'b', label: '30.000 iterações', read: 'Menor definição' },
  { panel: 'c', label: '60.000 iterações', read: 'Melhor adequação documental', selected: true },
  { panel: 'd', label: '120.000 iterações', read: 'Ganhos pontuais e irregularidades' },
];
// recorte 1:1 (pixels do painel): texto impresso sobre a superfície curva (Figura 59)
const DETAIL = { 59: { rect: [215, 6, COL, DH] } };

// registro de configuração do Spirula Studio (captura de 31 out. 2026, ensaio de 120.000 iterações)
const SHOT = { file: 'assets/figures/screens/spirula-treino-120k-b.png', w: 817, h: 705 };
// recortes [x, y, w, h] em pixels do arquivo, exibidos em tamanho original (1:1)
const PARAMS = [
  { cap: 'Representação 3DGS', rect: [12, 116, 456, 51], alt: '3dgs Primitive' },
  { cap: 'Limite de 3 milhões de gaussianas', rect: [12, 59, 456, 52], alt: '3,000,000 Max splats' },
  { cap: '60.000 iterações selecionadas' },
];
for (const r of PARAMS) {
  if (!r.rect) continue;
  const [x, y, w, hh] = r.rect;
  if (x < 0 || y < 0 || x + w > SHOT.w || y + hh > SHOT.h) throw new Error(`g08: recorte fora da captura (${r.alt})`);
}

const zoomOf = (n) => {
  const f = figure(n);
  return { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
};
const clickZoom = (el, n) => {
  el.addEventListener('click', () => el.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoomOf(n) })));
  return el;
};

/** Painel inteiro da Figura 58 a GV×. */
function general(c) {
  const k = crop(58, c.panel);
  const box = h(
    'div',
    { class: 'g08__gv', title: 'Ampliar a Figura 58', style: { width: `${COL}px`, height: `${Math.round(NAT.h * GV)}px` } },
    h('img', { src: k.file, alt: `Figura 58, ${k.label}`, width: COL, height: Math.round(NAT.h * GV), decoding: 'async', draggable: 'false' }),
  );
  return clickZoom(box, 58);
}

/** Recorte 1:1 de uma região do painel (mesma posição nas quatro vistas). */
function detail(n, c) {
  const k = crop(n, c.panel);
  const [x, y, w, hh] = DETAIL[n].rect;
  if (x + w > NAT.w || y + hh > NAT.h) throw new Error(`g08: recorte da Figura ${n} fora do painel`);
  const box = h(
    'div',
    { class: 'g08__det', title: `Ampliar a Figura ${n}`, style: { width: `${w}px`, height: `${hh}px` } },
    h('img', { src: k.file, alt: `Figura ${n}, ${k.label}: recorte em tamanho original`, width: NAT.w, height: NAT.h, decoding: 'async', draggable: 'false', style: { left: `${-x}px`, top: `${-y}px`, width: `${NAT.w}px`, height: `${NAT.h}px` } }),
  );
  return clickZoom(box, n);
}

/** Par de recortes da Figura 61 (regiões 1 e 2) de um treinamento. */
function irregular(p1, p2) {
  return h(
    'div',
    { class: 'g08__f61' },
    [p1, p2].map((p) => {
      const k = crop(61, p);
      return clickZoom(h('div', { class: 'g08__r61', title: 'Ampliar a Figura 61' }, h('img', { src: k.file, alt: `Figura 61, ${k.label} iterações`, width: Math.round(k.width * K61), height: Math.round(k.height * K61), decoding: 'async', draggable: 'false' })), 61);
    }),
  );
}

/** Recorte de uma faixa do registro, em tamanho original (janela com overflow oculto; imagem inalterada). */
function paramCrop(r) {
  const [x, y, w, hh] = r.rect;
  return h(
    'div',
    { class: 'g08__crop', style: { width: `${w}px`, height: `${hh}px` } },
    h('img', {
      src: SHOT.file,
      alt: `Recorte do registro do Spirula Studio: ${r.alt}`,
      width: SHOT.w,
      height: SHOT.h,
      decoding: 'async',
      draggable: 'false',
      style: { left: `${-x}px`, top: `${-y}px`, width: `${SHOT.w}px`, height: `${SHOT.h}px` },
    }),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [...[58, 59].flatMap((n) => ['a', 'b', 'c', 'd'].map((p) => crop(n, p).file)), ...['a', 'b', 'c', 'd'].map((p) => crop(61, p).file), SHOT.file],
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
            { class: `g08__ch ${c.selected ? 'is-selected' : ''}` },
            h('p', { class: 'g08__label' }, h('b', {}, c.label), c.selected ? h('span', { class: 'pair__badge' }, 'selecionada') : null),
            c.read ? h('p', { class: 'g08__read' }, c.read) : null,
          ),
        ),
        at(2, general(c)),
        at(3, detail(59, c)),
      );
    });
    // Figura 61: só 60.000 e 120.000 (colunas 3 e 4)
    const f61a = irregular('a', 'c');
    const f61b = irregular('b', 'd');
    Object.assign(f61a.style, { gridColumn: '3', gridRow: '4' });
    Object.assign(f61b.style, { gridColumn: '4', gridRow: '4' });

    // faixa de parâmetros do treinamento selecionado e ressalva (colunas da fotografia e do 30.000)
    const side = h(
      'div',
      { class: 'g08__side', style: { gridRow: '4', gridColumn: '1 / 3' } },
      h(
        'div',
        { class: 'g08__params' },
        PARAMS.map((r) => h('div', { class: 'g08__prow' }, h('p', { class: 'g08__pv' }, r.cap), r.rect ? paramCrop(r) : null)),
      ),
      h('p', { class: 'g08__caveat' }, 'Os ensaios também diferiram em parâmetros de treinamento.'),
    );

    const grid = h('div', { class: 'g08__grid' }, h('span', { class: 'g08__frame', 'aria-hidden': 'true' }), cells, f61a, f61b, side);

    const foot = h(
      'footer',
      { class: 'g08__foot' },
      h(
        'p',
        { class: 'g08__source' },
        `Figuras 58, 59 e 61 (TCC, p. ${figure(58).printedPage}–${figure(61).printedPage}). Fonte: fotografia e renderizações da pesquisa (2026). Figura 59 em tamanho original; demais reduzidas. Parâmetros: registro do ensaio de 120.000 iterações (captura do autor no Spirula Studio, 31 out. 2026), mesma configuração do treinamento selecionado, exceto o número de iterações (Quadro ${Q7.number}, TCC, p. ${Q7.printedPage}).`,
      ),
      refsLine(['kerbl2023', 'spirula2026a'], { className: 'g08__refs' }),
    );

    return h(
      'div',
      { class: 'g08' },
      h('header', { class: 'g08__head' }, h('h2', { class: 'g08__title' }, 'Reconstrução por Gaussian Splatting')),
      h('div', { class: 'g08__stage' }, grid, foot),
    );
  },
};
