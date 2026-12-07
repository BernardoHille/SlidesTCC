/**
 * Versão consolidada · slide 05: Digitalização 3D e Gaussian Splatting (estado único).
 * Origem: B p. 5 (src/short/f05-gaussian.js), copiado com o prefixo k05__. Ficam como no f05: título, faixa das
 * técnicas citadas no §2.3.1 (TCC p. 36–37) com o Gaussian Splatting marcado, as quatro etapas da Figura 12
 * (nomes exatos, p. 38–39; redesenho de components/gs-diagrams.js) e o esquema de UMA gaussiana com os cinco
 * atributos (p. 37–38).
 * Única alteração pedida pelo autor: o bloco "Aparência fotorrealista ≠ precisão dimensional" sai do slide (a
 * ressalva fica nas notas do apresentador e nos slides de discussão) e, no espaço liberado da faixa inferior,
 * entra a Figura 13 do TCC (p. 40; atribuição a Innoarea [s. d.]), a mesma da versão completa (A p. 7, s05
 * estado 2): arquivo original inteiro, sem recorte, com a cena renderizada e a nuvem de pontos e gaussianas
 * lado a lado, 640 × 360 px (0,5×). Legenda e fonte da Figura 13 no padrão do s05; crédito da Figura 12
 * (CoVince [s. d.]; título completo na ampliação da miniatura) e referências mantidos, rearranjados na faixa
 * inferior: crédito sob a gaussiana, referências sob a legenda da Figura 13.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { academicFigure } from '../components/figure.js';
import { refsLine } from '../components/refs.js';
import { GS_STEPS, gsStepsSvg, s } from '../components/gs-diagrams.js';

const F12 = figure(12);
const F13 = figure(13);
const Qatr = quote('atributos'); // p. 38 (frase iniciada na p. 37)

// técnicas na ordem da faixa de contexto (§2.3.1, p. 36–37); a última é a adotada
const TECHS = ['Fotogrametria', 'Escaneamento a laser e LiDAR', 'Luz estruturada', 'NeRF'];

// Figura 13 inteira (1280 × 720 px), sem ampliação: 640 × 360 px
const H13 = 360;
const W13 = Math.round((F13.width / F13.height) * H13);
if (W13 > F13.width) throw new Error('k05: Figura 13 ampliada');

/** Mantém "[s. d.]" na mesma linha (o texto não muda; só a quebra). */
const noBreak = (txt) => txt.split(/(\(?\[s\. d\.\]\)?[,.]?)/).map((part, i) => (i % 2 ? h('span', { class: 'k05__nw' }, part) : part));

let gid = 0;
/** Esquema compacto de UMA gaussiana com os cinco atributos (sem dados da pesquisa). Igual ao f05. */
function gaussianMini() {
  const W = 600;
  const H = 226;
  const id = `k05-g-${++gid}`;
  const svg = s('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'k05__gauss',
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
  const lab = (x, y, text, anchor = 'start') => s('text', { x, y, 'text-anchor': anchor, class: 'k05__glabel' }, text);
  const lead = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, class: 'k05__glead' });
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, fill: `url(#${id})`, transform: `rotate(${rot} ${cx} ${cy})` }));
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, transform: `rotate(${rot} ${cx} ${cy})`, class: 'k05__gextent' }));
  // eixos (escala) e referência horizontal + arco (orientação)
  const e1 = [cx + Math.cos(t) * RX, cy + Math.sin(t) * RX];
  const e2 = [cx - Math.sin(t) * RY, cy + Math.cos(t) * RY];
  svg.append(s('line', { x1: cx, y1: cy, x2: e1[0].toFixed(1), y2: e1[1].toFixed(1), class: 'k05__gaxis' }));
  svg.append(s('line', { x1: cx, y1: cy, x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: 'k05__gaxis' }));
  const arcR = 96;
  svg.append(s('line', { x1: cx, y1: cy, x2: cx + 176, y2: cy, class: 'k05__gref' }));
  const ae = [cx + Math.cos(t) * arcR, cy + Math.sin(t) * arcR];
  svg.append(s('path', { d: `M${cx + arcR} ${cy} A${arcR} ${arcR} 0 0 0 ${ae[0].toFixed(1)} ${ae[1].toFixed(1)}`, class: 'k05__garc' }));
  svg.append(s('circle', { cx, cy, r: 6.5, class: 'k05__gcenter' }));
  // rótulos (TCC, p. 37–38)
  svg.append(lab(e1[0] + 14, e1[1] - 4, 'escala'));
  svg.append(lab(cx + 188, cy + 8, 'orientação'));
  svg.append(lead(cx - 3, cy + 9, cx - 30, y0 + 236), lab(cx - 30, y0 + 260, 'posição', 'middle'));
  svg.append(lead(cx - 118, cy + 22, 52, y0 + 214), lab(4, y0 + 236, 'opacidade'));
  // aparência: os atributos de cor variam com a direção de observação (dois tons)
  svg.append(lead(cx + 44, cy + 18, cx + 120, y0 + 214), lab(cx + 120, y0 + 238, 'aparência'));
  svg.append(s('rect', { x: cx + 236, y: y0 + 220, width: 20, height: 20, class: 'k05__gswatch', fill: 'var(--gs-c1)' }));
  svg.append(s('rect', { x: cx + 262, y: y0 + 220, width: 20, height: 20, class: 'k05__gswatch', fill: 'var(--gs-c1b)' }));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  preload: [F13.file, F12.file],
  render() {
    const head = h('header', { class: 'k05__head' }, h('h2', { class: 'k05__title' }, 'Digitalização 3D e Gaussian Splatting'));

    // linha leve de contexto: técnicas citadas; a adotada recebe só um marcador visual
    const strip = h(
      'div',
      { class: 'k05__strip', 'aria-label': 'Técnicas de digitalização 3D citadas no TCC; Gaussian Splatting é a técnica desta pesquisa' },
      h('p', { class: 't-label k05__strip-k' }, 'Técnicas'),
      h(
        'ul',
        { class: 'k05__techs' },
        TECHS.map((t) => h('li', { class: 'k05__tech' }, t)),
        h('li', { class: 'k05__tech is-focus' }, h('span', { class: 'k05__focus' }, 'Gaussian Splatting')),
      ),
    );

    const steps = h(
      'section',
      { class: 'k05__steps', 'aria-label': 'Etapas da reconstrução (Figura 12)' },
      gsStepsSvg({ width: 1500, height: 244 }),
      h('ol', { class: 'k05__names' }, GS_STEPS.map((st) => h('li', {}, h('span', { class: 'k05__snum t-num' }, String(st.n)), h('span', { class: 'k05__sname' }, st.title)))),
    );

    // faixa inferior: uma gaussiana | Figura 13 (exemplo concreto da representação) | legendas e créditos
    // crédito da Figura 12 sob a gaussiana: cobre os dois redesenhos (etapas e atributos)
    const fig12 = academicFigure({ n: 12, showCaption: false, className: 'k05__f12', alt: `${figureCaption(F12)}, figura original` });
    const gauss = h(
      'section',
      { class: 'k05__one' },
      h('p', { class: 't-label' }, 'Uma gaussiana'),
      gaussianMini(),
      h(
        'div',
        { class: 'k05__credit' },
        fig12,
        h('p', {}, ...noBreak(`Etapas e nomes conforme a Figura 12 (TCC, p. ${F12.printedPage}). ${sourceLine(F12)} Redesenho esquemático; atributos da gaussiana conforme o TCC (p. 37–${Qatr.src.printedPage}). Ilustrações sem dados da pesquisa.`)),
      ),
    );

    const CAP13 = `Figura 13 (TCC, p. ${F13.printedPage}): cena renderizada, à esquerda, e nuvem de pontos e gaussianas, à direita`;
    const fig13 = academicFigure({ n: 13, caption: CAP13, showCaption: false, className: 'k05__f13', alt: figureCaption(F13) });
    const fr13 = fig13.querySelector('.afig__frame');
    fr13.style.width = `${W13}px`;
    fr13.style.height = `${H13}px`;

    const side = h(
      'section',
      { class: 'k05__side' },
      h('div', { class: 'k05__cap13' }, h('p', { class: 'k05__caption' }, CAP13), h('p', { class: 'k05__source' }, sourceLine(F13))),
      refsLine(['alencastro2019', 'pavlidis2007', 'bernardini2002', 'mildenhall2020', 'kerbl2023', 'schonberger2016'], { className: 'k05__refs' }),
    );

    return h('div', { class: 'k05' }, head, strip, steps, h('div', { class: 'k05__foot' }, gauss, fig13, side));
  },
};
