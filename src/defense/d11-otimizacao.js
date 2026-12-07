/**
 * Defesa · slide 11 · Compactação, LOD e streaming (condensa o slide 12 da versão completa).
 * Parte IV · Resultados (§4.4, com §3.3.4).
 *
 * Composição única:
 *  - barras em escala da Tabela 3 (linha de base comum em zero): PLY tratado 742,8 MB × SOG v2 de
 *    arquivo único 45,7 MB, ambos com 2.994.965 gaussianas; −93,84% no armazenamento (p. 104);
 *  - quatro recursos em forma curta (SOG, LOD, streaming, controle gráfico; p. 65–66) e a ressalva
 *    compactação ≠ carga de renderização;
 *  - os quatro níveis da Tabela 4 (p. 105) com as renderizações reais da Figura 65 (recortes de
 *    445 × 324 pixels a 0,8×; nenhuma simulação por desfoque) e barras proporcionais às gaussianas.
 * Transferência após 8 s, blocos, tamanhos por nível, Figura 40, Quadro 10, escalas de resolução e
 * PSNR: versão completa (slide 12) e apêndices A6 e A7. Clicar em um nível abre a Figura 65 inteira.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const R = (k) => rd(`resultados.${k}`);
const O = (k) => rd(`otimizacao.${k}`);
const pg = (it) => it.src.printedPage;
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));

const T3 = table('tabela-03');
const T4 = table('tabela-04');

// Tabela 3: PLY tratado → SOG v2 de arquivo único
const PLY = T3.rows.find((r) => /SuperSplat/.test(r[0]));
const SOG = T3.rows.find((r) => /SOG v2/.test(r[0]));
if (!PLY || !SOG) throw new Error('Tabela 3 sem as linhas esperadas');
if (PLY[1] !== SOG[1]) throw new Error('Tabela 3: o SOG deveria conservar a contagem do PLY tratado');
const RED = O('sog-reducao').value; // 93,84%
const redCalc = (1 - num(SOG[2]) / num(PLY[2])) * 100;
if (Math.abs(redCalc - num(RED.replace('%', ''))) > 0.1) throw new Error(`Redução calculada ${redCalc.toFixed(2)}% ≠ ${RED}`);

// Tabela 4: quatro níveis; proporção da contagem do LOD 0 (≈ 100, 50, 25 e 10%, p. 104–105)
const LODS = T4.rows.map((r, i) => ({ name: r[0], g: r[1], panel: 'abcd'[i] }));
if (LODS.length !== 4) throw new Error('Tabela 4: esperados 4 níveis');
const G0 = num(LODS[0].g);
LODS.forEach((l) => (l.pct = Math.round((num(l.g) / G0) * 100)));
if (LODS.map((l) => l.pct).join() !== '100,50,25,10') throw new Error(`Tabela 4: proporções inesperadas (${LODS.map((l) => l.pct)})`);
if (LODS[0].g !== PLY[1]) throw new Error('Tabela 4: LOD 0 deveria manter a contagem do modelo tratado');

const BAR_W = 640; // largura da barra de 742,8 MB; a do SOG é proporcional
const LOD_SCALE = 0.84; // recortes de 445 × 324 → 374 × 272 (sem ampliação)

const CONCEPTS = [
  { k: 'SOG', d: 'compacta o arquivo' },
  { k: 'LOD', d: 'a mesma cena em quantidades diferentes de gaussianas' },
  { k: 'Streaming', d: 'carregamento progressivo em blocos' },
  { k: 'Controle gráfico', d: 'ajusta a carga de renderização' },
];

function size() {
  const bar = (row, name, cls) =>
    h(
      'li',
      { class: `d11__brow ${cls || ''}` },
      h('p', { class: 'd11__bn' }, h('b', {}, name), h('span', { class: 't-num' }, ` · ${row[1]} gaussianas`)),
      h(
        'div',
        { class: 'd11__bline' },
        h('span', { class: 'd11__bar', style: { width: `${Math.round((num(row[2]) / num(PLY[2])) * BAR_W)}px` } }),
        h('span', { class: 'd11__bv t-num' }, `${row[2]} MB`),
      ),
    );
  return h(
    'section',
    { class: 'd11__size', 'aria-label': 'Tamanho do arquivo (Tabela 3)' },
    h('p', { class: 's12__k' }, `Armazenamento · Tabela 3 (TCC, p. ${T3.printedPage})`),
    h('ol', { class: 'd11__bars' }, bar(PLY, 'PLY tratado'), bar(SOG, 'SOG v2 de arquivo único', 'is-sog')),
    h(
      'div',
      { class: 'd11__red' },
      h('p', { class: 'd11__redv t-num' }, `−${RED.replace('.', ',')}`),
      h('p', { class: 'd11__redt' }, 'no armazenamento, com a mesma contagem de gaussianas'),
    ),
  );
}

function concepts() {
  return h(
    'section',
    { class: 'd11__concepts', 'aria-label': 'Quatro recursos, quatro funções' },
    h('p', { class: 's12__k' }, `Quatro recursos, quatro funções (TCC, p. ${pg(R('sog-compacta'))}–${pg(R('quatro-funcoes'))})`),
    h(
      'dl',
      { class: 'd11__clist' },
      CONCEPTS.map((c) => h('div', {}, h('dt', {}, c.k), h('dd', {}, c.d))),
    ),
    h(
      'p',
      { class: 'd11__caveat' },
      h('b', {}, 'Compactação ≠ carga de renderização: '),
      'arquivo menor não significa cena mais leve; a carga depende dos níveis de detalhe e do controle gráfico.',
    ),
  );
}

function lods() {
  const f = figure(65);
  const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
  return h(
    'section',
    { class: 'd11__lods', 'aria-label': 'Níveis de detalhe (Tabela 4 e Figura 65)' },
    h('p', { class: 's12__k' }, `Níveis de detalhe · Tabela 4 (TCC, p. ${T4.printedPage}) · mesma câmera e resolução`),
    h(
      'ol',
      { class: 'd11__lrow' },
      LODS.map((l) => {
        const c = crop(65, l.panel);
        const w = Math.round(c.width * LOD_SCALE);
        const ht = Math.round(c.height * LOD_SCALE);
        const frameEl = h(
          'div',
          { class: 'd11__limg', title: 'Ampliar a Figura 65', style: { width: `${w}px`, height: `${ht}px` } },
          h('img', { src: c.file, alt: `Figura 65, ${l.name}, ${l.g} gaussianas`, width: w, height: ht, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${ht}px` } }),
        );
        frameEl.addEventListener('click', () => frameEl.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoom })));
        return h(
          'li',
          { class: 'd11__lod', style: { width: `${w}px` } },
          frameEl,
          h(
            'div',
            { class: 'd11__lcap' },
            h('p', { class: 'd11__lname' }, h('b', {}, l.name), h('span', { class: 'd11__lpct t-num' }, l.pct === 100 ? '100%' : `≈ ${l.pct}%`)),
            h('span', { class: 'd11__lbar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(num(l.g) / G0) * 100}%` } })),
            h('p', { class: 'd11__lg t-num' }, `${l.g} gaussianas`),
          ),
        );
      }),
    ),
    h('p', { class: 's12__src d11__source' }, `${figureCaption(f)}. Recortes de 445 × 324 pixels exibidos a ${String(LOD_SCALE).replace('.', ',')}×, sem simulação de desfoque. ${sourceLine(f)}`),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: ['a', 'b', 'c', 'd'].map((p) => crop(65, p).file),
  render() {
    return h(
      'div',
      { class: 'd11' },
      h('header', { class: 'd11__head srail-head' }, h('h2', { class: 's12__title' }, 'Do arquivo de 742,8 MB ao navegador')),
      h(
        'div',
        { class: 'd11__stage' },
        h('div', { class: 'd11__top' }, size(), concepts()),
        lods(),
        refsLine(['papantonakis2024', 'playcanvas2025', 'playcanvas2026'], { className: 'd11__refs' }),
      ),
    );
  },
};
