/**
 * Apresentação definitiva · slide 09 · Otimização para o navegador (tema claro, estado único, 50 s).
 * Parte IV · Resultados (§4.4, p. 104–106, com §3.3.4, p. 65–66).
 * Origem: ../final/k13-otimizacao.js (slide 13 da versão consolidada), copiado com prefixo g09__ e simplificado.
 *
 * Ficam: as barras da Tabela 3 (742,8 MB → 45,7 MB), 93,84% de redução de armazenamento do SOG v2 de arquivo
 * único com a mesma contagem de gaussianas, as quatro glosas (SOG, LOD, Streaming, Controle gráfico),
 * "Armazenamento ≠ carga gráfica" e os quatro níveis da Figura 65 (100% e ≈ 50, 25 e 10%; o "≈" vem do TCC,
 * p. 105: "aproximadamente 50%, 25% e 10% dessa contagem").
 * Saem (seguem no material suplementar, com o slide completo da consolidada): o fluxo índice → LOD 3 → blocos
 * conforme a vista, os rótulos dos blocos com citações de página, a legenda longa da Figura 65 (vira crédito
 * curto), a chamada para o suplementar, contagens por nível, transferência e PSNR.
 * Espaço liberado: números e glosas maiores; recortes da Figura 65 de 0,9× para 0,92× (quatro em linha não
 * cabem a mais do que 0,93× nas margens de 120 px).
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
if (!PLY || !SOG) throw new Error('g09: Tabela 3 sem as linhas esperadas');
if (!/arquivo único/.test(SOG[0])) throw new Error('g09: a linha do SOG deveria ser a de arquivo único');
if (PLY[1] !== SOG[1]) throw new Error('g09: o SOG deveria conservar a contagem do PLY tratado');
const RED = O('sog-reducao').value; // 93,84%
const redCalc = (1 - num(SOG[2]) / num(PLY[2])) * 100;
if (Math.abs(redCalc - num(RED.replace('%', ''))) > 0.1) throw new Error(`g09: redução calculada ${redCalc.toFixed(2)}% ≠ ${RED}`);
// glosas: conferência contra o texto verificado do TCC (p. 65–66)
if (!/compacta os atributos da cena/.test(R('sog-compacta').value)) throw new Error('g09: sog-compacta inesperado');
if (!/compactação reduz o armazenamento, o carregamento progressivo organiza a transferência durante a visita e o controle gráfico ajusta a carga de renderização/.test(R('quatro-funcoes').value)) throw new Error('g09: quatro-funcoes inesperado');

// Tabela 4: quatro níveis; proporção da contagem do LOD 0 (100% e ≈ 50, 25 e 10%, p. 104–105)
const LODS = T4.rows.map((r, i) => ({ name: r[0], g: r[1], panel: 'abcd'[i] }));
if (LODS.length !== 4) throw new Error('g09: Tabela 4 com número inesperado de níveis');
const G0 = num(LODS[0].g);
LODS.forEach((l) => (l.pct = Math.round((num(l.g) / G0) * 100)));
if (LODS.map((l) => l.pct).join() !== '100,50,25,10') throw new Error(`g09: proporções inesperadas (${LODS.map((l) => l.pct)})`);
if (LODS[0].g !== PLY[1]) throw new Error('g09: LOD 0 deveria manter a contagem do modelo tratado');
if (LODS.map((l) => l.name).join() !== 'LOD 0,LOD 1,LOD 2,LOD 3') throw new Error('g09: nomes dos níveis inesperados');

const BAR_W = 640; // largura da barra de 742,8 MB; a do SOG é proporcional
const LOD_SCALE = 0.92; // recortes de 445 × 324 → 409 × 298 (sem ampliação)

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
      { class: `g09__brow ${cls || ''}` },
      h('p', { class: 'g09__bn' }, name),
      h(
        'div',
        { class: 'g09__bline' },
        h('span', { class: 'g09__bar', style: { width: `${Math.round((num(row[2]) / num(PLY[2])) * BAR_W)}px` } }),
        h('span', { class: 'g09__bv t-num' }, `${row[2]} MB`),
      ),
    );
  return h(
    'section',
    { class: 'g09__size', 'aria-label': `Armazenamento (Tabela ${T3.number})` },
    h('ol', { class: 'g09__bars' }, bar(PLY, 'PLY tratado'), bar(SOG, 'SOG v2 de arquivo único', 'is-sog')),
    h(
      'div',
      { class: 'g09__red' },
      h('p', { class: 'g09__redv t-num' }, RED.replace('.', ',')),
      h('div', {}, h('p', { class: 'g09__redt' }, 'de redução de armazenamento'), h('p', { class: 'g09__redn' }, 'com a mesma contagem de gaussianas')),
    ),
  );
}

function concepts() {
  return h(
    'section',
    { class: 'g09__concepts', 'aria-label': 'Quatro recursos' },
    h(
      'dl',
      { class: 'g09__clist' },
      CONCEPTS.map((c) => h('div', {}, h('dt', {}, c.k), h('dd', {}, c.d))),
    ),
    h('p', { class: 'g09__caveat' }, 'Armazenamento ≠ carga gráfica'),
  );
}

function lods() {
  const f = figure(65);
  const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
  return h(
    'section',
    { class: 'g09__lods', 'aria-label': `Níveis de detalhe (Tabela ${T4.number} e Figura ${f.number})` },
    h(
      'ol',
      { class: 'g09__lrow' },
      LODS.map((l) => {
        const c = crop(65, l.panel);
        const w = Math.round(c.width * LOD_SCALE);
        const ht = Math.round(c.height * LOD_SCALE);
        if (w > c.width || ht > c.height) throw new Error('g09: recorte da Figura 65 ampliado');
        const frameEl = h(
          'div',
          { class: 'g09__limg', title: 'Ampliar a Figura 65', style: { width: `${w}px`, height: `${ht}px` } },
          h('img', { src: c.file, alt: `Figura 65, ${l.name}, ${l.g} gaussianas`, width: w, height: ht, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${ht}px` } }),
        );
        frameEl.addEventListener('click', () => frameEl.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoom })));
        return h(
          'li',
          { class: 'g09__lod', style: { width: `${w}px` } },
          frameEl,
          h(
            'div',
            { class: 'g09__lcap' },
            h('p', { class: 'g09__lname' }, h('b', {}, l.name), h('span', { class: 'g09__lpct t-num' }, l.pct === 100 ? '100%' : `≈ ${l.pct}%`)),
            h('span', { class: 'g09__lbar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(num(l.g) / G0) * 100}%` } })),
          ),
        );
      }),
    ),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: ['a', 'b', 'c', 'd'].map((p) => crop(65, p).file),
  render() {
    const f = figure(65);
    // crédito curto: figura, fonte do TCC e páginas das tabelas e das glosas
    const src = h(
      'p',
      { class: 'g09__src g09__source' },
      `Figura ${f.number} (TCC, p. ${f.printedPage}). ${sourceLine(f)} Tabelas ${T3.number} e ${T4.number} (TCC, p. ${T3.printedPage}–${T4.printedPage}); recursos (p. ${pg(R('sog-compacta'))}–${pg(R('quatro-funcoes'))}).`,
    );
    return h(
      'div',
      { class: 'g09' },
      h('header', { class: 'g09__head srail-head' }, h('h2', { class: 'g09__title' }, 'Otimização para o navegador')),
      h(
        'div',
        { class: 'g09__stage' },
        h('div', { class: 'g09__top' }, size(), concepts()),
        lods(),
        h('div', { class: 'g09__foot' }, src, refsLine(['papantonakis2024', 'playcanvas2025', 'playcanvas2026'], { className: 'g09__refs' })),
      ),
    );
  },
};
