/**
 * Versão de 15 min · slide 12: Modelagem complementar. Parte IV · Resultados (§3.3.5, §4.5.1, §4.7.2).
 * Estado único, tema claro, 40 s. Revisão de síntese (dez. 2026).
 *
 * Composição: a Caixa 1 de Formação do Solo da fotografia à inspeção, em cinco etapas grandes com legendas
 * curtas (duas linhas, leitura em Z): 1 fotografia e silhueta (Figura 35a) → 2 geometria (35c) → 3 projeção
 * fotográfica (36a–b) → 4 modelo texturizado (35d) → 5 inspeção (88c). À direita da segunda linha, a frase
 * "o Gaussian Splatting localiza o objeto; a modelagem complementar permite examiná-lo" (p. 108 e 126), a caixa
 * na estante reconstruída (88b) e uma linha de fatos: Blender e Python com assistência de agentes de
 * programação (p. 67) · geometria parcialmente estimada (regiões ocultas interpretadas, p. 67; o que foi estimado na
 * modelagem, p. 73) · precisão dimensional não aferida (p. 73).
 *
 * Imagens: Figuras 35 e 36 a partir dos arquivos originais em resolução maior (cópias byte a byte em
 * public/assets/figures/screens/: fig-035-alta-resolucao.jpg ← documentacao-tcc/modelagem-complementar/figuras/
 * geometria-caixa.jpg, 1872 × 1118; fig-036-alta-resolucao.jpg ← mapas-caixa.jpg, 1872 × 495; mesmo conteúdo das
 * figuras do PDF, 1180 × 704 e 1216 × 321), exibidas por janela com overflow oculto, escala ≤ 1; Figura 88 pelo
 * arquivo extraído do PDF (figCrop, escala ≤ 1). O clique abre a figura do TCC inteira.
 * Saíram desta versão: as etiquetas por etapa (sustentado pela fotografia / estimado na modelagem / aproximação de
 * aparência), resumidas na linha de fatos; o texto longo sobre a estante e o interior restrito (p. 126). Granito,
 * Horizonte A, Voçoroca, RMSE/IoU, Figura 32 e a hipótese em laje: slide suplementar A18 (x17) e notas.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;

const H = 318; // altura de exibição das imagens das duas linhas (px do palco)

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
const SCENE = { n: 88, p: 'b', rect: [683, 39, 668, 265] };

// conferências mínimas do texto verificado que sustenta a frase e a linha de fatos
if (!/frente marrom e a posição da caixa/.test(R('caixa1-estante').value)) throw new Error('f12: caixa1-estante inesperado');
if (!/acesso aos objetos em separado/.test(R('modelos-acesso').value)) throw new Error('f12: modelos-acesso inesperado');
if (!/agentes de programação auxiliaram/.test(R('agentes-scripts').value)) throw new Error('f12: agentes-scripts inesperado');
if (!/precisão dimensional exigiria referências de campo/.test(R('iou-coerencia').value)) throw new Error('f12: iou-coerencia inesperado');

// créditos compactos, recortados da fonte de cada figura no manifesto (somente os painéis exibidos)
const SRC35_FULL = figure(35).source;
const SRC35 = '(a) fotografia de Daniel Treml de Lima em Silva et al. (2026, p. 10), com contorno elaborado pelo autor; (c–d) elaborado pelo autor (2026).';
if (SRC35_FULL !== SRC35.replace('(c–d)', '(b–d)')) throw new Error('f12: fonte da Figura 35 divergente');
const SRC88 = 'capturas do autor, 16 nov. 2026.';
if (!figure(88).source.endsWith(`(b–c) ${SRC88}`)) throw new Error('f12: fonte da Figura 88 divergente');
if (!/^elaborado pelo autor \(2026\), com cor derivada de fotografia de Daniel Treml de Lima/.test(figure(36).source)) throw new Error('f12: fonte da Figura 36 divergente');

const kOf = (rect, maxH, maxW) => Math.floor(Math.min(1, maxH / rect[3], maxW ? maxW / rect[2] : 1) * 1000) / 1000;

/** Janela sobre o arquivo original em resolução maior (escala ≤ 1, sem alterar pixels). */
function hdCrop(n, rect, k, alt) {
  const s = HD[n];
  const [x, y, w, hh] = rect;
  if (k > 1) throw new Error(`f12: escala ${k} > 1 na Figura ${n}`);
  if (x < 0 || y < 0 || x + w > s.w || y + hh > s.h) throw new Error(`f12: retângulo fora do arquivo da Figura ${n}`);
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
    { class: 'f12__cell' },
    h('figure', {}, crop(s, H), h('figcaption', { class: 'f12__ct' }, h('span', { class: 'f12__num t-num' }, String(i + 1)), s.t)),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [HD[35].src, HD[36].src, figure(88).file],
  render() {
    const head = h(
      'header',
      { class: 'f12__head srail-head' },
      h('h2', { class: 's13__title' }, 'Modelagem complementar'),
      h('p', { class: 's13__k f12__obj' }, 'Caixa 1 de Formação do Solo'),
    );
    const row1 = h('ol', { class: 'f12__row' }, STAGES.slice(0, 3).map((s, i) => cell(s, i)));

    // segunda linha: etapas 4–5 e, à direita, a frase, a caixa na estante e a linha de fatos
    const panel = h(
      'section',
      { class: 'f12__panel' },
      h(
        'p',
        { class: 'f12__msg' },
        'O Gaussian Splatting localiza o objeto; a modelagem complementar permite examiná-lo.',
      ),
      h('figure', { class: 'f12__scene' }, crop(SCENE, 150, 400), h('figcaption', { class: 'f12__scap' }, h('b', {}, 'Na estante reconstruída'), h('br'), 'frente e posição da caixa')),
      h(
        'p',
        { class: 'f12__facts' },
        h('span', { class: 'f12__tools' }, 'Blender e Python, com assistência de agentes de programação'),
        h('span', {}, 'geometria parcialmente estimada'),
        h('span', { class: 'f12__sep' }, 'precisão dimensional não aferida'),
      ),
    );
    const row2 = h('div', { class: 'f12__line' }, h('ol', { class: 'f12__row', start: '4' }, STAGES.slice(3).map((s, i) => cell(s, i + 3))), panel);

    const [f35, f36, f88] = [35, 36, 88].map((n) => figure(n));
    const src = h(
      'p',
      { class: 's13__src f12__source' },
      `Figura 35 (TCC, p. ${f35.printedPage}), painéis a, c e d: ${SRC35} `,
      `Figura 36 (TCC, p. ${f36.printedPage}), painéis a–b: ${f36.source} `,
      `Figura 88 (TCC, p. ${f88.printedPage}), painéis c e b: ${SRC88} `,
      `Frase: TCC, p. ${pg(R('modelos-acesso'))} e ${pg(R('caixa1-estante'))}; ferramentas e ressalvas: p. ${pg(R('agentes-scripts'))} e ${pg(R('iou-coerencia'))}.`,
    );
    return h(
      'div',
      { class: 'f12' },
      head,
      h('div', { class: 'f12__stage' }, row1, row2, h('div', { class: 'f12__foot' }, src, refsLine(['silva2026', 'blendersd', 'yang2024'], { className: 'f12__refs' }))),
    );
  },
};
