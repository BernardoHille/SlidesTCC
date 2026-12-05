/**
 * Protótipo A — conceitual (futuro slide 05).
 * Redesenho em SVG da Figura 12 do TCC (adaptada de CoVince, [s. d.]): as QUATRO etapas e
 * seus nomes seguem exatamente a figura original. Nenhuma etapa foi acrescentada.
 * Ilustrações são esquemáticas (não representam dados da pesquisa).
 */
import { h } from '../core/dom.js';
import { figure } from '../core/data.js';
import { labFlag } from './lab-frame.js';

const F12 = figure(12);
const STEPS = [
  { n: 1, title: 'Captura de imagens de múltiplos pontos de vista' },
  { n: 2, title: 'Geração da nuvem esparsa de pontos' },
  { n: 3, title: 'Otimização das gaussianas' },
  { n: 4, title: 'Cena 3D final e renderização' },
];

// ---- geometria esquemática determinística ----
function rng(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
// contorno do "objeto": monólito com topo arredondado (genérico)
function outlinePoints(n, r) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = i / n;
    let x;
    let y;
    if (t < 0.25) { x = -60 + t * 4 * 120; y = 70; } // base
    else if (t < 0.5) { x = 60; y = 70 - (t - 0.25) * 4 * 120; } // lado direito
    else if (t < 0.75) { const a = (t - 0.5) * 4 * Math.PI; x = 60 * Math.cos(a); y = -50 - 34 * Math.sin(a); } // topo
    else { x = -60; y = -50 + (t - 0.75) * 4 * 120; } // lado esquerdo
    pts.push([x + (r() - 0.5) * 7, y + (r() - 0.5) * 7]);
  }
  return pts;
}

const NS = 'http://www.w3.org/2000/svg';
const s = (tag, attrs = {}, ...kids) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const k of kids.flat()) if (k) el.append(k);
  return el;
};

function objectShape(cls) {
  return s('path', { d: 'M-60 70 L60 70 L60 -50 A60 34 0 0 0 -60 -50 Z', class: cls });
}

function illoCapture() {
  const g = s('g', {});
  g.append(s('ellipse', { cx: 0, cy: 78, rx: 120, ry: 16, class: 'illo-ground' }));
  g.append(objectShape('illo-object'));
  const cams = [-150, -110, -70, -30, 10];
  cams.forEach((deg, i) => {
    const a = (deg * Math.PI) / 180;
    const R = 150;
    const x = Math.cos(a) * R;
    const y = Math.sin(a) * R * 0.62 + 6;
    g.append(s('line', { x1: x, y1: y, x2: 0, y2: 4, class: 'illo-ray' }));
    const rot = (Math.atan2(4 - y, -x) * 180) / Math.PI;
    g.append(
      s('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`, class: 'illo-cam' },
        s('rect', { x: -15, y: -11, width: 22, height: 22, rx: 2 }),
        s('path', { d: 'M7 -7 L19 -12 L19 12 L7 7 Z' }),
      ),
    );
  });
  return g;
}

function illoSparse() {
  const r = rng(7);
  const g = s('g', {});
  for (const [x, y] of outlinePoints(70, r)) g.append(s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.6, class: 'illo-pt' }));
  for (let i = 0; i < 26; i++) g.append(s('circle', { cx: ((r() - 0.5) * 230).toFixed(1), cy: ((r() - 0.5) * 190).toFixed(1), r: 1.8, class: 'illo-pt illo-pt--stray' }));
  return g;
}

function illoGaussians() {
  const r = rng(12);
  const g = s('g', {});
  const fills = ['var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g3)'];
  for (let i = 0; i < 38; i++) {
    const [x, y] = outlinePoints(38, r)[i];
    const rx = 10 + r() * 26;
    const ry = 5 + r() * 11;
    g.append(s('ellipse', { cx: (x * 0.92).toFixed(1), cy: (y * 0.92).toFixed(1), rx: rx.toFixed(1), ry: ry.toFixed(1), transform: `rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`, fill: fills[i % 5], class: 'illo-gauss' }));
  }
  for (const [x, y] of outlinePoints(50, rng(7))) g.append(s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 1.8, class: 'illo-pt' }));
  // controle de otimização (esquemático)
  g.append(s('line', { x1: -90, y1: 118, x2: 90, y2: 118, class: 'illo-track' }));
  g.append(s('circle', { cx: 34, cy: 118, r: 8, class: 'illo-knob' }));
  return g;
}

function illoRender() {
  const r = rng(31);
  const g = s('g', {});
  g.append(s('ellipse', { cx: 0, cy: 78, rx: 120, ry: 16, class: 'illo-ground' }));
  const clip = s('clipPath', { id: 'labA-obj' }, objectShape(''));
  g.append(clip);
  const inner = s('g', { 'clip-path': 'url(#labA-obj)' });
  inner.append(objectShape('illo-object-fill'));
  const fills = ['var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g3)'];
  for (let i = 0; i < 70; i++) {
    inner.append(s('ellipse', { cx: ((r() - 0.5) * 130).toFixed(1), cy: ((r() - 0.5) * 150 - 5).toFixed(1), rx: (12 + r() * 22).toFixed(1), ry: (6 + r() * 10).toFixed(1), transform: `rotate(${(r() * 180).toFixed(0)})`, fill: fills[i % 3], class: 'illo-gauss illo-gauss--dense' }));
  }
  g.append(inner);
  g.append(objectShape('illo-object-line'));
  // câmera virtual (renderização)
  g.append(
    s('g', { transform: 'translate(132 -64) rotate(150)', class: 'illo-cam illo-cam--virtual' },
      s('rect', { x: -15, y: -11, width: 22, height: 22, rx: 2 }),
      s('path', { d: 'M7 -7 L19 -12 L19 12 L7 7 Z' }),
    ),
  );
  return g;
}

const ILLOS = [illoCapture, illoSparse, illoGaussians, illoRender];

export default {
  status: 'prototype',
  steps: 4,
  render(ctx) {
    const W = 1680;
    const colW = W / 4;
    const svg = s('svg', { viewBox: `0 0 ${W} 420`, width: W, height: 420, class: 'labA__svg', role: 'img', 'aria-label': 'Quatro etapas da reconstrução por Gaussian Splatting' });
    STEPS.forEach((st, i) => {
      const g = s('g', { transform: `translate(${colW * i + colW / 2} 220)`, 'data-step': String(i + 1), 'data-step-fx': 'dim' });
      g.append(ILLOS[i]());
      svg.append(g);
      if (i < 3) {
        const ax = colW * (i + 1);
        svg.append(s('g', { 'data-step': String(i + 2), 'data-step-fx': 'fade', class: 'illo-arrow' }, s('path', { d: `M${ax - 26} 220 h44 m-12 -10 l12 10 l-12 10` })));
      }
    });

    const labels = h(
      'ol',
      { class: 'labA__steps' },
      STEPS.map((st) =>
        h('li', { 'data-step': String(st.n), 'data-step-fx': 'dim' }, h('span', { class: 'labA__num t-num' }, String(st.n)), h('span', { class: 'labA__name' }, st.title)),
      ),
    );

    return h(
      'div',
      { class: 'labA' },
      labFlag('05'),
      h(
        'header',
        { class: 'labA__head' },
        h('p', { class: 't-label' }, 'II · Fundamentação teórica'),
        h('h2', { class: 't-h1' }, 'Gaussian Splatting em quatro etapas'),
      ),
      h('div', { class: 'labA__diagram' }, svg, labels),
      h(
        'p',
        { class: 'labA__source' },
        `Redesenho esquemático da Figura ${F12.number} do TCC (p. ${F12.printedPage}) — ${F12.source.replace(/\.$/, '')}. As etapas e seus nomes seguem a figura original; as ilustrações são esquemáticas e não representam dados da pesquisa.`,
      ),
    );
  },
};
