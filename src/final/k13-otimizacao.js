/**
 * Versão consolidada · slide 13 · Do arquivo de 742,8 MB ao navegador (tema claro, estado único).
 * Parte IV · Resultados (§4.4, p. 104–108, com §3.3.4, p. 65–66, e §3.3.6, p. 75).
 * Origem: A p. 17–18 (s12, estados 0 e 1) reunidas na composição de B p. 11 (f11), copiada com prefixo k13__.
 *
 * Mudanças em relação a f11 (o resto é idêntico):
 *  - título de A: "Do arquivo de 742,8 MB ao navegador";
 *  - representação simplificada do carregamento progressivo de A p. 18 (Figura 40): sob "Streaming", o fluxo
 *    índice → LOD 3 → blocos conforme a vista (p. 75 e 108), no espaço livre da coluna dos recursos, sem
 *    alterar as demais medidas;
 *  - a linha do material suplementar cita também a organização do Streamed SOG e a transferência após 8 s (A13).
 * Mantidos de f11: barras da Tabela 3 (742,8 MB → 45,7 MB, 93,84%, mesma contagem de gaussianas), os quatro
 * recursos (SOG, LOD, Streaming, Controle gráfico), "Armazenamento ≠ carga gráfica" (p. 66) e os quatro níveis
 * da Figura 65 (100% e ≈ 50, 25 e 10%, recortes reais a 0,9×). Ficam no suplementar (A13): Tabela 4 integral,
 * Figura 40, transferência por modo e controle gráfico; PSNR em A14.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const R = (k) => rd(`resultados.${k}`);
const O = (k) => rd(`otimizacao.${k}`);
const pg = (it) => it.src.printedPage;
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));

const T3 = table('tabela-03');
const T4 = table('tabela-04');
const F40 = figure(40);

// Tabela 3: PLY tratado → SOG v2 de arquivo único
const PLY = T3.rows.find((r) => /SuperSplat/.test(r[0]));
const SOG = T3.rows.find((r) => /SOG v2/.test(r[0]));
if (!PLY || !SOG) throw new Error('k13: Tabela 3 sem as linhas esperadas');
if (PLY[1] !== SOG[1]) throw new Error('k13: o SOG deveria conservar a contagem do PLY tratado');
const RED = O('sog-reducao').value; // 93,84%
const redCalc = (1 - num(SOG[2]) / num(PLY[2])) * 100;
if (Math.abs(redCalc - num(RED.replace('%', ''))) > 0.1) throw new Error(`k13: redução calculada ${redCalc.toFixed(2)}% ≠ ${RED}`);
// glosas: conferência contra o texto verificado do TCC (p. 65–66)
if (!/compacta os atributos da cena/.test(R('sog-compacta').value)) throw new Error('k13: sog-compacta inesperado');
if (!/compactação reduz o armazenamento, o carregamento progressivo organiza a transferência durante a visita e o controle gráfico ajusta a carga de renderização/.test(R('quatro-funcoes').value)) throw new Error('k13: quatro-funcoes inesperado');
// carregamento progressivo (Figura 40, p. 75; visita pública, p. 108)
if (!/solicitou o índice e o LOD 3 antes dos blocos mais detalhados/.test(R('visita-publica').value)) throw new Error('k13: visita-publica inesperado');
if (!/seleciona níveis de detalhe conforme a posição, a direção da vista/.test(R('streamed-seleciona').value)) throw new Error('k13: streamed-seleciona inesperado');

// Tabela 4: quatro níveis; proporção da contagem do LOD 0 (≈ 100, 50, 25 e 10%, p. 104–105)
const LODS = T4.rows.map((r, i) => ({ name: r[0], g: r[1], panel: 'abcd'[i] }));
if (LODS.length !== 4) throw new Error('k13: Tabela 4 com número inesperado de níveis');
const G0 = num(LODS[0].g);
LODS.forEach((l) => (l.pct = Math.round((num(l.g) / G0) * 100)));
if (LODS.map((l) => l.pct).join() !== '100,50,25,10') throw new Error(`k13: proporções inesperadas (${LODS.map((l) => l.pct)})`);
if (LODS[0].g !== PLY[1]) throw new Error('k13: LOD 0 deveria manter a contagem do modelo tratado');
if (LODS[3].name !== 'LOD 3') throw new Error('k13: último nível deveria ser o LOD 3');

const BAR_W = 640; // largura da barra de 742,8 MB; a do SOG é proporcional
const LOD_SCALE = 0.9; // recortes de 445 × 324 → 401 × 292 (sem ampliação)

const CONCEPTS = [
  { k: 'SOG', d: 'compactação' },
  { k: 'LOD', d: 'níveis de detalhe' },
  { k: 'Streaming', d: 'carregamento progressivo', flow: true },
  { k: 'Controle gráfico', d: 'ajuste da renderização' },
];

function size() {
  const bar = (row, name, cls) =>
    h(
      'li',
      { class: `k13__brow ${cls || ''}` },
      h('p', { class: 'k13__bn' }, name),
      h(
        'div',
        { class: 'k13__bline' },
        h('span', { class: 'k13__bar', style: { width: `${Math.round((num(row[2]) / num(PLY[2])) * BAR_W)}px` } }),
        h('span', { class: 'k13__bv t-num' }, `${row[2]} MB`),
      ),
    );
  return h(
    'section',
    { class: 'k13__size', 'aria-label': `Tamanho do arquivo (Tabela ${T3.number})` },
    h('p', { class: 'k13__k' }, 'Armazenamento ', h('span', { class: 'k13__pg' }, `(Tabela ${T3.number}, TCC, p. ${T3.printedPage})`)),
    h('ol', { class: 'k13__bars' }, bar(PLY, 'PLY tratado'), bar(SOG, 'SOG v2 de arquivo único', 'is-sog')),
    h(
      'div',
      { class: 'k13__red' },
      h('p', { class: 'k13__redv t-num' }, RED.replace('.', ',')),
      h('div', {}, h('p', { class: 'k13__redt' }, 'de redução de armazenamento'), h('p', { class: 'k13__redn' }, 'com a mesma contagem de gaussianas')),
    ),
  );
}

/** Carregamento progressivo simplificado (Figura 40): índice → LOD 3 → blocos conforme a vista. */
function flow() {
  const node = (t, cls) => h('span', { class: `k13__fnode ${cls || ''}` }, t);
  const arrow = () => h('span', { class: 'k13__farrow', 'aria-hidden': 'true' }, '→');
  return h(
    'span',
    {
      class: 'k13__flow',
      role: 'img',
      'aria-label': `Carregamento progressivo: o navegador solicita o índice e o LOD 3 antes dos blocos mais detalhados, que chegam conforme a vista (Figura ${F40.number}, TCC, p. ${F40.printedPage}; p. ${pg(R('visita-publica'))})`,
    },
    node('índice'),
    arrow(),
    node(LODS[3].name, 'is-first'),
    arrow(),
    node('blocos conforme a vista'),
  );
}

function concepts() {
  return h(
    'section',
    { class: 'k13__concepts', 'aria-label': 'Quatro recursos' },
    h(
      'p',
      { class: 'k13__k' },
      'Quatro recursos ',
      h('span', { class: 'k13__pg' }, `(TCC, p. ${pg(R('sog-compacta'))}–${pg(R('quatro-funcoes'))}; Figura ${F40.number}, p. ${F40.printedPage}; p. ${pg(R('visita-publica'))})`),
    ),
    h(
      'dl',
      { class: 'k13__clist' },
      CONCEPTS.map((c) => h('div', {}, h('dt', {}, c.k), h('dd', {}, c.d, c.flow ? flow() : null))),
    ),
    h('p', { class: 'k13__caveat' }, 'Armazenamento ≠ carga gráfica'),
  );
}

function lods() {
  const f = figure(65);
  const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
  return h(
    'section',
    { class: 'k13__lods', 'aria-label': `Níveis de detalhe (Tabela ${T4.number} e Figura 65)` },
    h('p', { class: 'k13__k' }, 'Níveis de detalhe · mesma câmera e resolução ', h('span', { class: 'k13__pg' }, `(Tabela ${T4.number} e Figura 65, p. ${T4.printedPage}–${f.printedPage})`)),
    h(
      'ol',
      { class: 'k13__lrow' },
      LODS.map((l) => {
        const c = crop(65, l.panel);
        const w = Math.round(c.width * LOD_SCALE);
        const ht = Math.round(c.height * LOD_SCALE);
        const frameEl = h(
          'div',
          { class: 'k13__limg', title: 'Ampliar a Figura 65', style: { width: `${w}px`, height: `${ht}px` } },
          h('img', { src: c.file, alt: `Figura 65, ${l.name}, ${l.g} gaussianas`, width: w, height: ht, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${ht}px` } }),
        );
        frameEl.addEventListener('click', () => frameEl.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoom })));
        return h(
          'li',
          { class: 'k13__lod', style: { width: `${w}px` } },
          frameEl,
          h(
            'div',
            { class: 'k13__lcap' },
            h('p', { class: 'k13__lname' }, h('b', {}, l.name), h('span', { class: 'k13__lpct t-num' }, l.pct === 100 ? '100%' : `≈ ${l.pct}%`)),
            h('span', { class: 'k13__lbar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(num(l.g) / G0) * 100}%` } })),
          ),
        );
      }),
    ),
    h('p', { class: 'k13__src k13__source' }, `${figureCaption(f)}. Recortes de 445 × 324 pixels exibidos a ${String(LOD_SCALE).replace('.', ',')}×, sem simulação de desfoque. ${sourceLine(f)}`),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: ['a', 'b', 'c', 'd'].map((p) => crop(65, p).file),
  render() {
    return h(
      'div',
      { class: 'k13' },
      h('header', { class: 'k13__head srail-head' }, h('h2', { class: 'k13__title' }, 'Do arquivo de 742,8 MB ao navegador')),
      h(
        'div',
        { class: 'k13__stage' },
        h('div', { class: 'k13__top' }, size(), concepts()),
        lods(),
        h(
          'div',
          { class: 'k13__foot' },
          refsLine(['papantonakis2024', 'playcanvas2025', 'playcanvas2026'], { className: 'k13__refs' }),
          h('p', { class: 'k13__apx', 'data-credit': '' }, `Contagens, blocos e tamanhos por nível (Tabela ${T4.number}), organização do Streamed SOG e transferência após 8 s: ${apxLabel('x12')}`),
        ),
      ),
    );
  },
};
