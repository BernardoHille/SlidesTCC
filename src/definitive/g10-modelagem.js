/**
 * Apresentação definitiva · slide 10 · Modelagem complementar (tema claro, estado único, 50 s).
 * Parte IV · Resultados (§3.3.5, §4.5.1, §4.7.2).
 * Origem: ../short/f12-modelagem.js (slide 14 da versão consolidada), copiado com prefixo g10__ e simplificado.
 *
 * Composição mantida: a Caixa 1 de Formação do Solo da fotografia à inspeção, em cinco etapas (duas linhas,
 * leitura em Z): 1 fotografia e silhueta (Figura 35a) → 2 geometria (35c) → 3 projeção fotográfica (36a–b) →
 * 4 modelo texturizado (35d) → 5 inspeção (88c). À direita da segunda linha, a frase "O Gaussian Splatting
 * localiza o objeto; a modelagem complementar permite examiná-lo." (p. 108 e 126), a caixa na estante
 * reconstruída (88b) e duas linhas discretas: Blender · Python · Agentes de programação (p. 67) e as ressalvas
 * "Geometria parcialmente estimada. Precisão dimensional não aferida." (p. 67 e 73).
 * Saem: a legenda longa das Figuras 35, 36 e 88 (vira um crédito curto, com a autoria da fotografia de terceiros
 * e "elaborado pelo autor"/"capturas do autor" como no TCC), a segunda linha da legenda da estante e a redação
 * por extenso das ferramentas.
 * Espaço liberado: etapas de 318 para 322 px de altura (a largura das três primeiras é o limite) e a caixa na
 * estante de 150 para 180 px de altura, sempre com escala ≤ 1.
 *
 * Imagens: Figuras 35 e 36 a partir dos arquivos originais em resolução maior (cópias byte a byte em
 * public/assets/figures/screens/: fig-035-alta-resolucao.jpg, 1872 × 1118; fig-036-alta-resolucao.jpg,
 * 1872 × 495; mesmo conteúdo das figuras do PDF), exibidas por janela com overflow oculto; Figura 88 pelo
 * arquivo extraído do PDF (figCrop). O clique abre a figura do TCC inteira, com legenda e fonte completas.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;

const H = 322; // altura de exibição das imagens das duas linhas (px do palco)
const SCENE_H = 180; // altura máxima da caixa na estante reconstruída
const SCENE_W = 470;

// arquivos originais das Figuras 35 e 36 (mesmo conteúdo da figura do PDF, em resolução maior)
const HD = {
  35: { src: 'assets/figures/screens/fig-035-alta-resolucao.jpg', w: 1872, h: 1118 },
  36: { src: 'assets/figures/screens/fig-036-alta-resolucao.jpg', w: 1872, h: 495 },
};

// retângulos em pixels do arquivo usado (HD para 35 e 36; extraído do PDF para 88), 1 px para dentro das bordas
const STAGES = [
  { n: 35, p: 'a', rect: [170, 46, 584, 468], t: 'Fotografia e silhueta' },
  { n: 35, p: 'c', rect: [58, 579, 808, 538], t: 'Geometria' },
  { n: 36, p: 'a–b', rect: [0, 46, 924, 448], t: 'Projeção fotográfica' },
  { n: 35, p: 'd', rect: [1098, 579, 623, 538], t: 'Modelo texturizado' },
  { n: 88, p: 'c', rect: [391, 483, 569, 395], t: 'Inspeção' },
];
const SCENE = { n: 88, p: 'b', rect: [683, 39, 668, 265], t: 'Caixa na estante reconstruída' };

// conferências mínimas do texto verificado que sustenta a frase e as duas linhas discretas
if (!/frente marrom e a posição da caixa/.test(R('caixa1-estante').value)) throw new Error('g10: caixa1-estante inesperado');
if (!/acesso aos objetos em separado/.test(R('modelos-acesso').value)) throw new Error('g10: modelos-acesso inesperado');
if (!/agentes de programação auxiliaram/.test(R('agentes-scripts').value)) throw new Error('g10: agentes-scripts inesperado');
if (!/precisão dimensional exigiria referências de campo/.test(R('iou-coerencia').value)) throw new Error('g10: iou-coerencia inesperado');

// crédito curto, montado a partir da fonte de cada figura no manifesto (somente os painéis exibidos)
const [F35, F36, F88] = [35, 36, 88].map((n) => figure(n));
const PHOTO = 'fotografia de Daniel Treml de Lima em Silva et al. (2026, p. 10)';
const AUTHOR = 'elaborado pelo autor (2026)';
if (F35.source !== `(a) ${PHOTO}, com contorno elaborado pelo autor; (b–d) ${AUTHOR}.`) throw new Error('g10: fonte da Figura 35 divergente');
if (F36.source !== `${AUTHOR}, com cor derivada de ${PHOTO}.`) throw new Error('g10: fonte da Figura 36 divergente');
const SRC88 = 'capturas do autor, 16 nov. 2026.';
if (!F88.source.endsWith(`(b–c) ${SRC88}`)) throw new Error('g10: fonte da Figura 88 divergente');
if (F35.printedPage !== F36.printedPage) throw new Error('g10: Figuras 35 e 36 deveriam estar na mesma página');
const TEXT_PAGES = ['agentes-scripts', 'iou-coerencia', 'modelos-acesso', 'caixa1-estante'].map((k) => pg(R(k)));
if (TEXT_PAGES.join() !== [...TEXT_PAGES].sort((a, b) => a - b).join()) throw new Error('g10: páginas do texto fora de ordem');

const kOf = (rect, maxH, maxW) => Math.floor(Math.min(1, maxH / rect[3], maxW ? maxW / rect[2] : 1) * 1000) / 1000;

/** Janela sobre o arquivo original em resolução maior (escala ≤ 1, sem alterar pixels). */
function hdCrop(n, rect, k, alt) {
  const s = HD[n];
  const [x, y, w, hh] = rect;
  if (k > 1) throw new Error(`g10: escala ${k} > 1 na Figura ${n}`);
  if (x < 0 || y < 0 || x + w > s.w || y + hh > s.h) throw new Error(`g10: retângulo fora do arquivo da Figura ${n}`);
  const img = h('img', {
    src: s.src,
    alt,
    width: s.w,
    height: s.h,
    decoding: 'async',
    draggable: 'false',
    style: { left: `${-x * k}px`, top: `${-y * k}px`, width: `${s.w * k}px`, height: `${s.h * k}px` },
  });
  const box = h('div', { class: 'fcrop', 'data-figure': n, style: { width: `${Math.round(w * k)}px`, height: `${Math.round(hh * k)}px` } }, img);
  const f = figure(n);
  box.addEventListener('click', () =>
    box.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` } })),
  );
  return box;
}

function crop(s, maxH, maxW) {
  const k = kOf(s.rect, maxH, maxW);
  const alt = `Figura ${s.n} (${s.p})${s.t ? `, ${s.t.toLowerCase()}` : ''}`;
  return HD[s.n] ? hdCrop(s.n, s.rect, k, alt) : figCrop({ n: s.n, rect: s.rect, scale: k, alt });
}

function cell(s, i) {
  return h(
    'li',
    { class: 'g10__cell' },
    h('figure', {}, crop(s, H), h('figcaption', { class: 'g10__ct' }, h('span', { class: 'g10__num t-num' }, String(i + 1)), s.t)),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [HD[35].src, HD[36].src, F88.file],
  render() {
    const head = h(
      'header',
      { class: 'g10__head srail-head' },
      h('h2', { class: 'g10__title' }, 'Modelagem complementar'),
      h('p', { class: 'g10__k g10__obj' }, 'Caixa 1 de Formação do Solo'),
    );
    const row1 = h('ol', { class: 'g10__row' }, STAGES.slice(0, 3).map((s, i) => cell(s, i)));

    // segunda linha: etapas 4–5 e, à direita, a frase, a caixa na estante e as duas linhas discretas
    const panel = h(
      'section',
      { class: 'g10__panel' },
      h('p', { class: 'g10__msg' }, 'O Gaussian Splatting localiza o objeto; a modelagem complementar permite examiná-lo.'),
      h('figure', { class: 'g10__scene' }, crop(SCENE, SCENE_H, SCENE_W), h('figcaption', { class: 'g10__scap' }, 'Na estante reconstruída')),
      h(
        'p',
        { class: 'g10__facts' },
        h('span', { class: 'g10__tools' }, 'Blender · Python · Agentes de programação'),
        h('span', { class: 'g10__caveat' }, 'Geometria parcialmente estimada. Precisão dimensional não aferida.'),
      ),
    );
    const row2 = h('div', { class: 'g10__line' }, h('ol', { class: 'g10__row', start: '4' }, STAGES.slice(3).map((s, i) => cell(s, i + 3))), panel);

    const src = h(
      'p',
      { class: 'g10__src g10__source' },
      `Figuras ${F35.number} e ${F36.number} (TCC, p. ${F35.printedPage}): ${AUTHOR}, com ${PHOTO}. `,
      `Figura ${F88.number} (p. ${F88.printedPage}): ${SRC88} `,
      `Texto: p. ${TEXT_PAGES.slice(0, -1).join(', ')} e ${TEXT_PAGES.at(-1)}.`,
    );
    return h(
      'div',
      { class: 'g10' },
      head,
      h('div', { class: 'g10__stage' }, row1, row2, h('div', { class: 'g10__foot' }, src, refsLine(['silva2026', 'blendersd', 'yang2024'], { className: 'g10__refs' }))),
    );
  },
};
