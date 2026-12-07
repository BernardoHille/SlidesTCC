/**
 * Versão de 15 min · slide 05: Digitalização 3D e Gaussian Splatting (estado único, 40 s).
 * Composição: linha leve das técnicas citadas no §2.3.1 (TCC p. 36–37; sem tabela nem ranking), com a
 * técnica adotada marcada; protagonista: as quatro etapas da Figura 12 (nomes exatos, TCC p. 38–39),
 * redesenho de components/gs-diagrams.js; apoio: esquema de UMA gaussiana com os cinco atributos
 * (posição, escala, orientação, opacidade, aparência; p. 37–38) e a ressalva em destaque
 * "Aparência fotorrealista ≠ precisão dimensional" (p. 37: levantamento métrico e consulta visual
 * "demandam critérios de escolha próprios"; p. 39: a visualização "não [...] comprova precisão geométrica").
 * Texto secundário reduzido nesta revisão: a etiqueta "técnica desta pesquisa" virou um marcador
 * visual na própria técnica, e o rótulo da gaussiana ficou em duas palavras. Créditos mantidos
 * (Figura 12, adaptada de CoVince [s. d.]; redesenho esquemático; ilustrações sem dados da pesquisa).
 * A Figura 13 e as descrições por técnica ficam na versão completa (slide 05).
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

// técnicas na ordem da faixa de contexto (§2.3.1, p. 36–37); a última é a adotada
const TECHS = ['Fotogrametria', 'Escaneamento a laser e LiDAR', 'Luz estruturada', 'NeRF'];

let gid = 0;
/** Esquema compacto de UMA gaussiana com os cinco atributos (sem dados da pesquisa). */
function gaussianMini() {
  const W = 600;
  const H = 226;
  const id = `f05-g-${++gid}`;
  const svg = s('svg', {
    viewBox: `0 0 ${W} ${H}`,
    class: 'f05__gauss',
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
  const lab = (x, y, text, anchor = 'start') => s('text', { x, y, 'text-anchor': anchor, class: 'f05__glabel' }, text);
  const lead = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, class: 'f05__glead' });
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, fill: `url(#${id})`, transform: `rotate(${rot} ${cx} ${cy})` }));
  svg.append(s('ellipse', { cx, cy, rx: RX, ry: RY, transform: `rotate(${rot} ${cx} ${cy})`, class: 'f05__gextent' }));
  // eixos (escala) e referência horizontal + arco (orientação)
  const e1 = [cx + Math.cos(t) * RX, cy + Math.sin(t) * RX];
  const e2 = [cx - Math.sin(t) * RY, cy + Math.cos(t) * RY];
  svg.append(s('line', { x1: cx, y1: cy, x2: e1[0].toFixed(1), y2: e1[1].toFixed(1), class: 'f05__gaxis' }));
  svg.append(s('line', { x1: cx, y1: cy, x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: 'f05__gaxis' }));
  const arcR = 96;
  svg.append(s('line', { x1: cx, y1: cy, x2: cx + 176, y2: cy, class: 'f05__gref' }));
  const ae = [cx + Math.cos(t) * arcR, cy + Math.sin(t) * arcR];
  svg.append(s('path', { d: `M${cx + arcR} ${cy} A${arcR} ${arcR} 0 0 0 ${ae[0].toFixed(1)} ${ae[1].toFixed(1)}`, class: 'f05__garc' }));
  svg.append(s('circle', { cx, cy, r: 6.5, class: 'f05__gcenter' }));
  // rótulos (TCC, p. 37–38)
  svg.append(lab(e1[0] + 14, e1[1] - 4, 'escala'));
  svg.append(lab(cx + 188, cy + 8, 'orientação'));
  svg.append(lead(cx - 3, cy + 9, cx - 30, y0 + 236), lab(cx - 30, y0 + 260, 'posição', 'middle'));
  svg.append(lead(cx - 118, cy + 22, 52, y0 + 214), lab(4, y0 + 236, 'opacidade'));
  // aparência: os atributos de cor variam com a direção de observação (dois tons)
  svg.append(lead(cx + 44, cy + 18, cx + 120, y0 + 214), lab(cx + 120, y0 + 238, 'aparência'));
  svg.append(s('rect', { x: cx + 236, y: y0 + 220, width: 20, height: 20, class: 'f05__gswatch', fill: 'var(--gs-c1)' }));
  svg.append(s('rect', { x: cx + 262, y: y0 + 220, width: 20, height: 20, class: 'f05__gswatch', fill: 'var(--gs-c1b)' }));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  preload: [F12.file],
  render() {
    const head = h('header', { class: 'f05__head' }, h('h2', { class: 'f05__title' }, 'Digitalização 3D e Gaussian Splatting'));

    // linha leve de contexto: técnicas citadas; a adotada recebe só um marcador visual
    const strip = h(
      'div',
      { class: 'f05__strip', 'aria-label': 'Técnicas de digitalização 3D citadas no TCC; Gaussian Splatting é a técnica desta pesquisa' },
      h('p', { class: 't-label f05__strip-k' }, 'Técnicas'),
      h(
        'ul',
        { class: 'f05__techs' },
        TECHS.map((t) => h('li', { class: 'f05__tech' }, t)),
        h('li', { class: 'f05__tech is-focus' }, h('span', { class: 'f05__focus' }, 'Gaussian Splatting')),
      ),
    );

    const steps = h(
      'section',
      { class: 'f05__steps', 'aria-label': 'Etapas da reconstrução (Figura 12)' },
      gsStepsSvg({ width: 1500, height: 244 }),
      h('ol', { class: 'f05__names' }, GS_STEPS.map((st) => h('li', {}, h('span', { class: 'f05__snum t-num' }, String(st.n)), h('span', { class: 'f05__sname' }, st.title)))),
    );

    const gauss = h('section', { class: 'f05__one' }, h('p', { class: 't-label' }, 'Uma gaussiana'), gaussianMini());

    const fig12 = academicFigure({ n: 12, showCaption: false, className: 'f05__f12', alt: `${figureCaption(F12)}, figura original` });
    const side = h(
      'section',
      { class: 'f05__side' },
      h(
        'p',
        { class: 'f05__caveat' },
        // quebra deliberada antes do "≠": a ressalva lida como uma equação negada
        h('span', { class: 'f05__neq' }, 'Aparência fotorrealista'),
        h('br'),
        h('span', { class: 'f05__neq' }, '≠ precisão dimensional'),
        h('span', { class: 'f05__pg' }, ` TCC, p. ${Qcrit.src.printedPage}; ${Qf13.src.printedPage}`),
      ),
      h(
        'div',
        { class: 'f05__credit' },
        fig12,
        h('p', {}, `Etapas e nomes conforme a ${figureCaption(F12)}. ${sourceLine(F12)} Redesenho esquemático para esta apresentação; atributos da gaussiana conforme o TCC (p. 37–${Qatr.src.printedPage}). Ilustrações sem dados da pesquisa.`),
      ),
      refsLine(['alencastro2019', 'pavlidis2007', 'bernardini2002', 'mildenhall2020', 'kerbl2023', 'schonberger2016']),
    );

    return h('div', { class: 'f05' }, head, strip, steps, h('div', { class: 'f05__foot' }, gauss, side));
  },
};
