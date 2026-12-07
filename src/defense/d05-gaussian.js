/**
 * Defesa · slide 05: Digitalização 3D e Gaussian Splatting (estado único, 1 min).
 * Recompõe os três estados da versão completa numa só composição:
 *   faixa de contexto  técnicas citadas no §2.3.1 (sem tabela nem ranking), com a técnica adotada em destaque;
 *   protagonista       as quatro etapas da Figura 12 (nomes exatos), redesenho de components/gs-diagrams.js;
 *   apoio              esquema de uma gaussiana (posição, escala, orientação, opacidade, aparência; TCC p. 37–38)
 *                      e uma ressalva curta: aparência fotorrealista ≠ precisão dimensional (p. 37; 39).
 * A Figura 13 (automóvel) e as descrições por técnica ficam na versão completa (slide 05, estados 1 e 3).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { academicFigure } from '../components/figure.js';
import { refsLine } from '../components/refs.js';
import { GS_STEPS, gsStepsSvg, s } from '../components/gs-diagrams.js';

const F12 = figure(12);
const Qatr = quote('atributos'); // p. 38 (frase iniciada na p. 37)
const Qcrit = quote('criterios-proprios'); // p. 37
const Qf13 = quote('fig13-ressalva'); // p. 39

// técnicas na ordem pedida para a faixa de contexto (§2.3.1, p. 36–37)
const TECHS = ['Fotogrametria', 'Escaneamento a laser e LiDAR', 'Luz estruturada', 'NeRF'];

let gid = 0;
/** Esquema compacto de UMA gaussiana com os cinco atributos (sem dados da pesquisa). */
function gaussianMini() {
  const W = 600;
  const H = 226;
  const id = `d05-g-${++gid}`;
  const svg = s('svg', {
    viewBox: `0 0 ${W} ${H}`,
    width: W,
    height: H,
    class: 'd05__gauss',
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
  const lab = (x, y, text, anchor = 'start') => s('text', { x, y, 'text-anchor': anchor, class: 'd05__glabel' }, text);
  const lead = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, class: 'd05__glead' });
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, fill: `url(#${id})`, transform: `rotate(${rot} ${cx} ${cy})` }));
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, transform: `rotate(${rot} ${cx} ${cy})`, class: 'd05__gextent' }));
  // eixos (escala) e referência horizontal + arco (orientação)
  const e1 = [cx + Math.cos(t) * RX, cy + Math.sin(t) * RX];
  const e2 = [cx - Math.sin(t) * RY, cy + Math.cos(t) * RY];
  svg.append(s('line', { x1: cx, y1: cy, x2: e1[0].toFixed(1), y2: e1[1].toFixed(1), class: 'd05__gaxis' }));
  svg.append(s('line', { x1: cx, y1: cy, x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: 'd05__gaxis' }));
  const arcR = 96;
  svg.append(s('line', { x1: cx, y1: cy, x2: cx + 176, y2: cy, class: 'd05__gref' }));
  const ae = [cx + Math.cos(t) * arcR, cy + Math.sin(t) * arcR];
  svg.append(s('path', { d: `M${cx + arcR} ${cy} A${arcR} ${arcR} 0 0 0 ${ae[0].toFixed(1)} ${ae[1].toFixed(1)}`, class: 'd05__garc' }));
  svg.append(s('circle', { cx, cy, r: 6.5, class: 'd05__gcenter' }));
  // rótulos (TCC, p. 37–38)
  svg.append(lab(e1[0] + 14, e1[1] - 4, 'escala'));
  svg.append(lab(cx + 188, cy + 8, 'orientação'));
  svg.append(lead(cx - 3, cy + 9, cx - 30, y0 + 236), lab(cx - 30, y0 + 260, 'posição', 'middle'));
  svg.append(lead(cx - 118, cy + 22, 52, y0 + 214), lab(4, y0 + 236, 'opacidade'));
  // aparência: os atributos de cor variam com a direção de observação (dois tons)
  svg.append(lead(cx + 44, cy + 18, cx + 120, y0 + 214), lab(cx + 120, y0 + 238, 'aparência'));
  svg.append(s('rect', { x: cx + 236, y: y0 + 220, width: 20, height: 20, class: 'd05__gswatch', fill: 'var(--gs-c1)' }));
  svg.append(s('rect', { x: cx + 262, y: y0 + 220, width: 20, height: 20, class: 'd05__gswatch', fill: 'var(--gs-c1b)' }));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  preload: [F12.file],
  render() {
    const head = h('header', { class: 'd05__head' }, h('h2', { class: 'd05__title' }, 'Digitalização 3D e Gaussian Splatting'));

    const strip = h(
      'div',
      { class: 'd05__strip', 'aria-label': 'Técnicas de digitalização 3D citadas no TCC' },
      h('p', { class: 't-label d05__strip-k' }, 'Técnicas'),
      h(
        'ul',
        { class: 'd05__techs' },
        TECHS.map((t) => h('li', { class: 'd05__tech' }, t)),
        h('li', { class: 'd05__tech is-focus' }, 'Gaussian Splatting', h('span', { class: 'd05__tag' }, 'técnica desta pesquisa')),
      ),
    );

    const steps = h(
      'section',
      { class: 'd05__steps', 'aria-label': 'Etapas da reconstrução (Figura 12)' },
      // viewBox menor exibido na largura total: ilustrações ~12% maiores que na versão completa
      gsStepsSvg({ width: 1500, height: 244 }),
      h('ol', { class: 'd05__names' }, GS_STEPS.map((st) => h('li', {}, h('span', { class: 'd05__snum t-num' }, String(st.n)), h('span', { class: 'd05__sname' }, st.title)))),
    );

    const gauss = h(
      'section',
      { class: 'd05__one' },
      h('p', { class: 'd05__kicker' }, 'Cada gaussiana é uma primitiva tridimensional'),
      gaussianMini(),
    );

    const fig12 = academicFigure({ n: 12, showCaption: false, className: 'd05__f12', alt: `${figureCaption(F12)}, figura original` });
    const side = h(
      'section',
      { class: 'd05__side' },
      h(
        'p',
        { class: 'd05__caveat' },
        h('span', { class: 'd05__neq' }, 'Aparência fotorrealista ≠ precisão dimensional'),
        h('span', { class: 'd05__pg' }, ` (TCC, p. ${Qcrit.src.printedPage}; ${Qf13.src.printedPage})`),
      ),
      h(
        'div',
        { class: 'd05__credit' },
        fig12,
        h('p', {}, `Etapas e nomes conforme a ${figureCaption(F12)}. ${sourceLine(F12)} Redesenho esquemático para esta apresentação; atributos da gaussiana conforme o TCC (p. 37–${Qatr.src.printedPage}). Ilustrações sem dados da pesquisa.`),
      ),
      refsLine(['alencastro2019', 'pavlidis2007', 'bernardini2002', 'mildenhall2020', 'kerbl2023', 'schonberger2016']),
    );

    return h('div', { class: 'd05' }, head, strip, steps, h('div', { class: 'd05__foot' }, gauss, side));
  },
};
