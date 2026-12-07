/**
 * Apresentação definitiva · slide 04: Digitalização 3D e Gaussian Splatting (estado único).
 * Origem: slide 05 da versão consolidada (src/final/k05-gaussian.js), copiado com o prefixo g04__ e simplificado.
 * Ficam: título, linha das técnicas citadas no §2.3.1 (TCC, p. 36–37) com o Gaussian Splatting marcado, o
 * redesenho das quatro etapas da Figura 12 (components/gs-diagrams.js), o esquema de UMA gaussiana com os cinco
 * atributos (TCC, p. 37–38) e a Figura 13 inteira (TCC, p. 40; atribuição a Innoarea [s. d.]).
 * Mudam, a pedido do autor: as etapas recebem rótulos curtos (duas linhas fixas); a nota da Figura 12 e a
 * legenda da Figura 13 viram créditos curtos (sai a miniatura da Figura 12); as referências ficam em um único
 * bloco na base da coluna esquerda. O espaço liberado amplia a Figura 13 (640 × 360 → 672 × 378 px, 0,525× do
 * arquivo, inteira e sem recorte); as ilustrações das etapas mantêm a escala do k05.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine } from '../core/data.js';
import { academicFigure } from '../components/figure.js';
import { refsLine } from '../components/refs.js';
import { GS_STEPS, gsStepsSvg, s } from '../components/gs-diagrams.js';

const F12 = figure(12);
const F13 = figure(13);

// técnicas na ordem da faixa de contexto (§2.3.1, p. 36–37); a última é a adotada
const TECHS = ['Fotogrametria', 'Escaneamento a laser e LiDAR', 'Luz estruturada', 'NeRF'];

// rótulos curtos pedidos pelo autor para as quatro etapas da Figura 12 (os nomes completos seguem em GS_STEPS)
// (duas linhas fixas por rótulo, para as quatro colunas terem a mesma altura)
const STEP_LABELS = [['Captura', 'de imagens'], ['Nuvem', 'esparsa'], ['Otimização', 'das gaussianas'], ['Renderização', 'da cena']];
if (GS_STEPS.length !== STEP_LABELS.length) throw new Error('g04: o número de etapas da Figura 12 mudou');

// Figura 13 inteira (1280 × 720 px), sem ampliação nem recorte
const H13 = 378;
const W13 = Math.round((F13.width / F13.height) * H13);
if (W13 > F13.width || H13 > F13.height) throw new Error('g04: Figura 13 ampliada');

/** Mantém o nome e "([s. d.])" na mesma linha (o texto não muda; só a quebra). */
const noBreak = (txt) => txt.split(/(\S+ \(?\[s\. d\.\]\)?[,.]?)/).map((part, i) => (i % 2 ? h('span', { class: 'g04__nw' }, part) : part));

let gid = 0;
/** Esquema compacto de UMA gaussiana com os cinco atributos (sem dados da pesquisa). Igual ao k05. */
function gaussianMini() {
  const W = 600;
  const H = 226;
  const id = `g04-g-${++gid}`;
  const svg = s('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'g04__gauss',
    role: 'img',
    'aria-label': 'Esquema de uma gaussiana tridimensional com seus atributos: posição, escala, orientação, opacidade e aparência',
  });
  svg.append(
    s('defs', {},
      s('radialGradient', { id },
        ...[[0, 0.92], [0.25, 0.8], [0.45, 0.56], [0.62, 0.32], [0.78, 0.13], [0.9, 0.04], [1, 0]].map(([o, a]) => s('stop', { offset: o, 'stop-color': 'var(--gs-c1)', 'stop-opacity': a })),
      ),
    ),
  );
  const cx = 214;
  const cy = 96;
  const y0 = cy - 138; // rótulos inferiores posicionados em relação ao centro
  const RX = 150;
  const RY = 60;
  const rot = -22;
  const t = (rot * Math.PI) / 180;
  const lab = (x, y, text, anchor = 'start') => s('text', { x, y, 'text-anchor': anchor, class: 'g04__glabel' }, text);
  const lead = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, class: 'g04__glead' });
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, fill: `url(#${id})`, transform: `rotate(${rot} ${cx} ${cy})` }));
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, transform: `rotate(${rot} ${cx} ${cy})`, class: 'g04__gextent' }));
  // eixos (escala) e referência horizontal + arco (orientação)
  const e1 = [cx + Math.cos(t) * RX, cy + Math.sin(t) * RX];
  const e2 = [cx - Math.sin(t) * RY, cy + Math.cos(t) * RY];
  svg.append(s('line', { x1: cx, y1: cy, x2: e1[0].toFixed(1), y2: e1[1].toFixed(1), class: 'g04__gaxis' }));
  svg.append(s('line', { x1: cx, y1: cy, x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: 'g04__gaxis' }));
  const arcR = 96;
  svg.append(s('line', { x1: cx, y1: cy, x2: cx + 176, y2: cy, class: 'g04__gref' }));
  const ae = [cx + Math.cos(t) * arcR, cy + Math.sin(t) * arcR];
  svg.append(s('path', { d: `M${cx + arcR} ${cy} A${arcR} ${arcR} 0 0 0 ${ae[0].toFixed(1)} ${ae[1].toFixed(1)}`, class: 'g04__garc' }));
  svg.append(s('circle', { cx, cy, r: 6.5, class: 'g04__gcenter' }));
  // rótulos (TCC, p. 37–38)
  svg.append(lab(e1[0] + 14, e1[1] - 4, 'escala'));
  svg.append(lab(cx + 188, cy + 8, 'orientação'));
  svg.append(lead(cx - 3, cy + 9, cx - 30, y0 + 236), lab(cx - 30, y0 + 260, 'posição', 'middle'));
  svg.append(lead(cx - 118, cy + 22, 52, y0 + 214), lab(4, y0 + 236, 'opacidade'));
  // aparência: os atributos de cor variam com a direção de observação (dois tons)
  svg.append(lead(cx + 44, cy + 18, cx + 120, y0 + 214), lab(cx + 120, y0 + 238, 'aparência'));
  svg.append(s('rect', { x: cx + 236, y: y0 + 220, width: 20, height: 20, class: 'g04__gswatch', fill: 'var(--gs-c1)' }));
  svg.append(s('rect', { x: cx + 262, y: y0 + 220, width: 20, height: 20, class: 'g04__gswatch', fill: 'var(--gs-c1b)' }));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  preload: [F13.file],
  render() {
    const head = h('header', { class: 'g04__head' }, h('h2', { class: 'g04__title' }, 'Digitalização 3D e Gaussian Splatting'));

    // linha leve de contexto: técnicas citadas; a adotada recebe só um marcador visual
    const strip = h(
      'div',
      { class: 'g04__strip', 'aria-label': 'Técnicas de digitalização 3D citadas no TCC; Gaussian Splatting é a técnica desta pesquisa' },
      h('p', { class: 't-label g04__strip-k' }, 'Técnicas'),
      h(
        'ul',
        { class: 'g04__techs' },
        TECHS.map((t) => h('li', { class: 'g04__tech' }, t)),
        h('li', { class: 'g04__tech is-focus' }, h('span', { class: 'g04__focus' }, 'Gaussian Splatting')),
      ),
    );

    const steps = h(
      'section',
      { class: 'g04__steps', 'aria-label': 'Etapas da reconstrução (Figura 12)' },
      // mesma escala do k05 (1500 unidades na largura); só a margem vertical vazia do quadro diminui
      gsStepsSvg({ width: 1500, height: 232 }),
      h(
        'ol',
        { class: 'g04__names' },
        GS_STEPS.map((st, i) => h('li', {}, h('span', { class: 'g04__snum t-num' }, String(st.n)), h('span', { class: 'g04__sname' }, STEP_LABELS[i][0], h('br'), STEP_LABELS[i][1]))),
      ),
    );

    // faixa inferior: uma gaussiana (com o crédito do esquema e as referências) | Figura 13 | crédito da Figura 13
    const gauss = h(
      'section',
      { class: 'g04__one' },
      h('p', { class: 't-label' }, 'Uma gaussiana'),
      gaussianMini(),
      h(
        'div',
        { class: 'g04__notes' },
        h('p', { class: 'g04__credit' }, ...noBreak(`Etapas conforme a Figura 12 (TCC, p. ${F12.printedPage}). ${sourceLine(F12)}`)),
        refsLine(['alencastro2019', 'pavlidis2007', 'bernardini2002', 'mildenhall2020', 'kerbl2023', 'schonberger2016'], { className: 'g04__refs' }),
      ),
    );

    const CAP13 = `Figura 13 (TCC, p. ${F13.printedPage})`;
    const fig13 = academicFigure({ n: 13, caption: CAP13, showCaption: false, className: 'g04__f13', alt: figureCaption(F13) });
    const fr13 = fig13.querySelector('.afig__frame');
    fr13.style.width = `${W13}px`;
    fr13.style.height = `${H13}px`;

    const side = h('div', { class: 'g04__cap13' }, h('p', { class: 'g04__caption' }, CAP13), h('p', { class: 'g04__source' }, ...noBreak(sourceLine(F13))));

    return h('div', { class: 'g04' }, head, strip, steps, h('div', { class: 'g04__foot' }, gauss, fig13, side));
  },
};
