/**
 * Versão de 15 min · slide 11 · Otimização, SOG, LOD e publicação (tema claro, 45 s).
 * Parte IV · Resultados (§4.4, p. 104–106, com §3.3.4, p. 65–66). Revisão de síntese.
 *
 * Composição única (a mesma da revisão anterior, com menos texto e imagens maiores):
 *  - barras em escala da Tabela 3 (p. 104), com linha de base comum em zero: PLY tratado 742,8 MB →
 *    SOG v2 de arquivo único 45,7 MB; "93,84% de redução de armazenamento, com a mesma contagem de
 *    gaussianas" (p. 104: a conversão conservou as 2.994.965 gaussianas, conferido no módulo);
 *  - quatro recursos em glosas de uma linha (p. 65–66): SOG · compactação; LOD · níveis de detalhe;
 *    streaming · carregamento progressivo; controle gráfico · ajuste da renderização; e a distinção
 *    "armazenamento ≠ carga gráfica" (p. 66);
 *  - os quatro níveis da Tabela 4 (p. 105) com as renderizações reais da Figura 65 (p. 106; recortes de
 *    445 × 324 pixels a 0,9×, sem simulação por desfoque), 100% e ≈ 50, 25 e 10% da contagem (p. 104–105),
 *    com barras proporcionais às gaussianas.
 * Movido para o material suplementar: contagens, blocos e tamanhos por nível (Tabela 4), Figura 64,
 * transferência e controle gráfico em A13 (x12); PSNR das reduções em A14 (x13). Clicar em um nível abre
 * a Figura 65 inteira.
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

// Tabela 3: PLY tratado → SOG v2 de arquivo único
const PLY = T3.rows.find((r) => /SuperSplat/.test(r[0]));
const SOG = T3.rows.find((r) => /SOG v2/.test(r[0]));
if (!PLY || !SOG) throw new Error('Tabela 3 sem as linhas esperadas');
if (PLY[1] !== SOG[1]) throw new Error('Tabela 3: o SOG deveria conservar a contagem do PLY tratado');
const RED = O('sog-reducao').value; // 93,84%
const redCalc = (1 - num(SOG[2]) / num(PLY[2])) * 100;
if (Math.abs(redCalc - num(RED.replace('%', ''))) > 0.1) throw new Error(`Redução calculada ${redCalc.toFixed(2)}% ≠ ${RED}`);
// glosas: conferência contra o texto verificado do TCC (p. 65–66)
if (!/compacta os atributos da cena/.test(R('sog-compacta').value)) throw new Error('f11: sog-compacta inesperado');
if (!/compactação reduz o armazenamento, o carregamento progressivo organiza a transferência durante a visita e o controle gráfico ajusta a carga de renderização/.test(R('quatro-funcoes').value)) throw new Error('f11: quatro-funcoes inesperado');

// Tabela 4: quatro níveis; proporção da contagem do LOD 0 (≈ 100, 50, 25 e 10%, p. 104–105)
const LODS = T4.rows.map((r, i) => ({ name: r[0], g: r[1], panel: 'abcd'[i] }));
if (LODS.length !== 4) throw new Error('Tabela 4: esperados 4 níveis');
const G0 = num(LODS[0].g);
LODS.forEach((l) => (l.pct = Math.round((num(l.g) / G0) * 100)));
if (LODS.map((l) => l.pct).join() !== '100,50,25,10') throw new Error(`Tabela 4: proporções inesperadas (${LODS.map((l) => l.pct)})`);
if (LODS[0].g !== PLY[1]) throw new Error('Tabela 4: LOD 0 deveria manter a contagem do modelo tratado');

const BAR_W = 640; // largura da barra de 742,8 MB; a do SOG é proporcional
const LOD_SCALE = 0.9; // recortes de 445 × 324 → 401 × 292 (sem ampliação)

const CONCEPTS = [
  { k: 'SOG', d: 'compactação' },
  { k: 'LOD', d: 'níveis de detalhe' },
  { k: 'Streaming', d: 'carregamento progressivo' },
  { k: 'Controle gráfico', d: 'ajuste da renderização' },
];

function size() {
  const bar = (row, name, cls) =>
    h(
      'li',
      { class: `f11__brow ${cls || ''}` },
      h('p', { class: 'f11__bn' }, name),
      h(
        'div',
        { class: 'f11__bline' },
        h('span', { class: 'f11__bar', style: { width: `${Math.round((num(row[2]) / num(PLY[2])) * BAR_W)}px` } }),
        h('span', { class: 'f11__bv t-num' }, `${row[2]} MB`),
      ),
    );
  return h(
    'section',
    { class: 'f11__size', 'aria-label': `Tamanho do arquivo (Tabela ${T3.number})` },
    h('p', { class: 's12__k' }, 'Armazenamento ', h('span', { class: 'f11__pg' }, `(Tabela ${T3.number}, TCC, p. ${T3.printedPage})`)),
    h('ol', { class: 'f11__bars' }, bar(PLY, 'PLY tratado'), bar(SOG, 'SOG v2 de arquivo único', 'is-sog')),
    h(
      'div',
      { class: 'f11__red' },
      h('p', { class: 'f11__redv t-num' }, RED.replace('.', ',')),
      h('div', {}, h('p', { class: 'f11__redt' }, 'de redução de armazenamento'), h('p', { class: 'f11__redn' }, 'com a mesma contagem de gaussianas')),
    ),
  );
}

function concepts() {
  return h(
    'section',
    { class: 'f11__concepts', 'aria-label': 'Quatro recursos' },
    h('p', { class: 's12__k' }, 'Quatro recursos ', h('span', { class: 'f11__pg' }, `(TCC, p. ${pg(R('sog-compacta'))}–${pg(R('quatro-funcoes'))})`)),
    h(
      'dl',
      { class: 'f11__clist' },
      CONCEPTS.map((c) => h('div', {}, h('dt', {}, c.k), h('dd', {}, c.d))),
    ),
    h('p', { class: 'f11__caveat' }, 'Armazenamento ≠ carga gráfica'),
  );
}

function lods() {
  const f = figure(65);
  const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
  return h(
    'section',
    { class: 'f11__lods', 'aria-label': `Níveis de detalhe (Tabela ${T4.number} e Figura 65)` },
    h('p', { class: 's12__k' }, 'Níveis de detalhe · mesma câmera e resolução ', h('span', { class: 'f11__pg' }, `(Tabela ${T4.number} e Figura 65, p. ${T4.printedPage}–${f.printedPage})`)),
    h(
      'ol',
      { class: 'f11__lrow' },
      LODS.map((l) => {
        const c = crop(65, l.panel);
        const w = Math.round(c.width * LOD_SCALE);
        const ht = Math.round(c.height * LOD_SCALE);
        const frameEl = h(
          'div',
          { class: 'f11__limg', title: 'Ampliar a Figura 65', style: { width: `${w}px`, height: `${ht}px` } },
          h('img', { src: c.file, alt: `Figura 65, ${l.name}, ${l.g} gaussianas`, width: w, height: ht, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${ht}px` } }),
        );
        frameEl.addEventListener('click', () => frameEl.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoom })));
        return h(
          'li',
          { class: 'f11__lod', style: { width: `${w}px` } },
          frameEl,
          h(
            'div',
            { class: 'f11__lcap' },
            h('p', { class: 'f11__lname' }, h('b', {}, l.name), h('span', { class: 'f11__lpct t-num' }, l.pct === 100 ? '100%' : `≈ ${l.pct}%`)),
            h('span', { class: 'f11__lbar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(num(l.g) / G0) * 100}%` } })),
          ),
        );
      }),
    ),
    h('p', { class: 's12__src f11__source' }, `${figureCaption(f)}. Recortes de 445 × 324 pixels exibidos a ${String(LOD_SCALE).replace('.', ',')}×, sem simulação de desfoque. ${sourceLine(f)}`),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: ['a', 'b', 'c', 'd'].map((p) => crop(65, p).file),
  render() {
    return h(
      'div',
      { class: 'f11' },
      h('header', { class: 'f11__head srail-head' }, h('h2', { class: 's12__title' }, 'Do arquivo ao navegador')),
      h(
        'div',
        { class: 'f11__stage' },
        h('div', { class: 'f11__top' }, size(), concepts()),
        lods(),
        h(
          'div',
          { class: 'f11__foot' },
          refsLine(['papantonakis2024', 'playcanvas2025', 'playcanvas2026'], { className: 'f11__refs' }),
          h('p', { class: 'f11__apx', 'data-credit': '' }, `Contagens, blocos e tamanhos por nível (Tabela ${T4.number}): ${apxLabel('x12')}`),
        ),
      ),
    );
  },
};
