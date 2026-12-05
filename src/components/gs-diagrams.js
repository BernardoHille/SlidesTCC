/**
 * Diagramas esquemáticos do Gaussian Splatting (slide 05).
 *
 * gsStepsSvg     — redesenho esquemático da Figura 12 do TCC (adaptada de CoVince, [s. d.]):
 *                  as QUATRO etapas e seus nomes seguem exatamente a figura original.
 *                  Refinamento das ilustrações do Protótipo A (src/lab/lab-a.js, preservado sem alteração).
 * gaussianSvg    — esquema de uma gaussiana e seus atributos (posição, escala, orientação,
 *                  opacidade, cor) e da composição de várias gaussianas sobrepostas, conforme §2.3.2 do TCC.
 *
 * Nenhum dos desenhos representa dados da pesquisa; são identificados como esquemas no slide.
 */

export const GS_STEPS = [
  { n: 1, title: 'Captura de imagens de múltiplos pontos de vista' },
  { n: 2, title: 'Geração da nuvem esparsa de pontos' },
  { n: 3, title: 'Otimização das gaussianas' },
  { n: 4, title: 'Cena 3D final e renderização' },
];

const NS = 'http://www.w3.org/2000/svg';
export const s = (tag, attrs = {}, ...kids) => {
  const el = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) if (v != null) el.setAttribute(k, v);
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k instanceof Node ? k : document.createTextNode(String(k)));
  return el;
};

let uid = 0;
const nextId = (p) => `${p}-${++uid}`;

// ---- geometria esquemática determinística ----
function rng(seed) {
  let x = seed >>> 0;
  return () => ((x = (x * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function outlinePoints(n, r) {
  const pts = [];
  for (let i = 0; i < n; i++) {
    const t = i / n;
    let x;
    let y;
    if (t < 0.25) { x = -60 + t * 4 * 120; y = 70; }
    else if (t < 0.5) { x = 60; y = 70 - (t - 0.25) * 4 * 120; }
    else if (t < 0.75) { const a = (t - 0.5) * 4 * Math.PI; x = 60 * Math.cos(a); y = -50 - 34 * Math.sin(a); }
    else { x = -60; y = -50 + (t - 0.75) * 4 * 120; }
    pts.push([x + (r() - 0.5) * 7, y + (r() - 0.5) * 7]);
  }
  return pts;
}
const objectShape = (cls) => s('path', { d: 'M-60 70 L60 70 L60 -50 A60 34 0 0 0 -60 -50 Z', class: cls });
const camera = (x, y, rot, cls = 'illo-cam') =>
  s('g', { transform: `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)})`, class: cls },
    s('rect', { x: -15, y: -11, width: 22, height: 22, rx: 2 }),
    s('path', { d: 'M7 -7 L19 -12 L19 12 L7 7 Z' }),
  );

function illoCapture() {
  const g = s('g', {});
  g.append(s('ellipse', { cx: 0, cy: 78, rx: 120, ry: 16, class: 'illo-ground' }));
  g.append(objectShape('illo-object'));
  [-150, -110, -70, -30, 10].forEach((deg) => {
    const a = (deg * Math.PI) / 180;
    const x = Math.cos(a) * 150;
    const y = Math.sin(a) * 150 * 0.62 + 6;
    g.append(s('line', { x1: x.toFixed(1), y1: y.toFixed(1), x2: 0, y2: 4, class: 'illo-ray' }));
    g.append(camera(x, y, (Math.atan2(4 - y, -x) * 180) / Math.PI));
  });
  return g;
}

function illoSparse() {
  const r = rng(7);
  const g = s('g', {});
  for (const [x, y] of outlinePoints(70, r)) g.append(s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 2.6, class: 'illo-pt' }));
  for (let i = 0; i < 26; i++) g.append(s('circle', { cx: ((r() - 0.5) * 230).toFixed(1), cy: ((r() - 0.5) * 190).toFixed(1), r: 1.8, class: 'illo-pt illo-pt--stray' }));
  // câmeras estimadas (poses) — pequenas, discretas
  [-150, -90, -30].forEach((deg) => {
    const a = (deg * Math.PI) / 180;
    const x = Math.cos(a) * 150;
    const y = Math.sin(a) * 150 * 0.62 + 6;
    g.append(camera(x, y, (Math.atan2(4 - y, -x) * 180) / Math.PI, 'illo-cam illo-cam--pose'));
  });
  return g;
}

function illoGaussians() {
  const r = rng(12);
  const g = s('g', {});
  const fills = ['var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g3)'];
  const pts = outlinePoints(38, r);
  for (let i = 0; i < 38; i++) {
    const [x, y] = pts[i];
    g.append(s('ellipse', { cx: (x * 0.92).toFixed(1), cy: (y * 0.92).toFixed(1), rx: (10 + r() * 26).toFixed(1), ry: (5 + r() * 11).toFixed(1), transform: `rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`, fill: fills[i % 5], class: 'illo-gauss' }));
  }
  for (const [x, y] of outlinePoints(50, rng(7))) g.append(s('circle', { cx: x.toFixed(1), cy: y.toFixed(1), r: 1.8, class: 'illo-pt' }));
  // comparação vista renderizada × fotografia (setas de ajuste), esquemática
  g.append(s('path', { d: 'M-104 -96 q-22 40 -6 84', class: 'illo-adjust' }));
  g.append(s('path', { d: 'M104 -96 q22 40 6 84', class: 'illo-adjust' }));
  return g;
}

function illoRender() {
  const r = rng(31);
  const g = s('g', {});
  const clipId = nextId('gs-obj');
  g.append(s('ellipse', { cx: 0, cy: 78, rx: 120, ry: 16, class: 'illo-ground' }));
  g.append(s('clipPath', { id: clipId }, objectShape('')));
  const inner = s('g', { 'clip-path': `url(#${clipId})` });
  inner.append(objectShape('illo-object-fill'));
  const fills = ['var(--illo-g1)', 'var(--illo-g2)', 'var(--illo-g3)'];
  for (let i = 0; i < 70; i++) {
    inner.append(s('ellipse', { cx: ((r() - 0.5) * 130).toFixed(1), cy: ((r() - 0.5) * 150 - 5).toFixed(1), rx: (12 + r() * 22).toFixed(1), ry: (6 + r() * 10).toFixed(1), transform: `rotate(${(r() * 180).toFixed(0)})`, fill: fills[i % 3], class: 'illo-gauss illo-gauss--dense' }));
  }
  g.append(inner);
  g.append(objectShape('illo-object-line'));
  g.append(camera(132, -64, 150, 'illo-cam illo-cam--virtual'));
  return g;
}

const ILLOS = [illoCapture, illoSparse, illoGaussians, illoRender];

/** SVG das quatro etapas, lado a lado. Cada coluna recebe a classe gs-col (animação de entrada). */
export function gsStepsSvg({ width = 1680, height = 360 } = {}) {
  const colW = width / 4;
  const cy = height / 2 + 10;
  const svg = s('svg', { viewBox: `0 0 ${width} ${height}`, width, height, class: 'gs-steps', role: 'img', 'aria-label': 'Esquema das quatro etapas da reconstrução por Gaussian Splatting, conforme a Figura 12 do TCC' });
  GS_STEPS.forEach((st, i) => {
    const col = s('g', { class: 'gs-col', style: `--i:${i}` });
    const g = s('g', { transform: `translate(${colW * i + colW / 2} ${cy})` });
    g.append(ILLOS[i]());
    col.append(g);
    if (i < 3) {
      const ax = colW * (i + 1);
      col.append(s('path', { d: `M${ax - 22} ${cy} h40 m-11 -9 l11 9 l-11 9`, class: 'illo-arrow-line' }));
    }
    svg.append(col);
  });
  return svg;
}

/**
 * Esquema de uma gaussiana (atributos) e de sua sobreposição.
 * Rótulos dos atributos conforme §2.3.2 do TCC (p. 37–38).
 */
export function gaussianSvg({ width = 700, height = 420 } = {}) {
  const gid = nextId('gs-grad');
  const gid2 = nextId('gs-grad-b');
  const gid3 = nextId('gs-grad-c');
  const svg = s('svg', { viewBox: `0 0 ${width} ${height}`, width, height, class: 'gs-attr', role: 'img', 'aria-label': 'Esquema de uma gaussiana com posição, escala, orientação, opacidade e cor, e de várias gaussianas sobrepostas compondo uma forma' });
  const grad = (id, color) =>
    s('radialGradient', { id },
      ...[[0, 0.92], [0.25, 0.8], [0.45, 0.56], [0.62, 0.32], [0.78, 0.13], [0.9, 0.04], [1, 0]].map(([o, a]) => s('stop', { offset: o, 'stop-color': color, 'stop-opacity': a })),
    );
  svg.append(s('defs', {}, grad(gid, 'var(--gs-c1)'), grad(gid2, 'var(--gs-c2)'), grad(gid3, 'var(--gs-c3)')));
  const label = (x, y, text, anchor = 'start', cls = '') => s('text', { x, y, 'text-anchor': anchor, class: `gs-attr__label ${cls}` }, text);
  const lead = (x1, y1, x2, y2) => s('line', { x1, y1, x2, y2, class: 'gs-attr__lead' });

  // ---- (A) uma gaussiana e seus atributos ----
  const cx = 210;
  const cy = 232;
  const RX = 150;
  const RY = 62;
  const rot = -24;
  const t = (rot * Math.PI) / 180;
  const A = s('g', { class: 'gs-attr__one' });
  A.append(s('ellipse', { cx, cy, rx: RX, ry: RY, fill: `url(#${gid})`, transform: `rotate(${rot} ${cx} ${cy})` }));
  A.append(s('ellipse', { cx, cy, rx: RX, ry: RY, transform: `rotate(${rot} ${cx} ${cy})`, class: 'gs-attr__extent' }));
  const e1 = [cx + Math.cos(t) * RX, cy + Math.sin(t) * RX];
  const e2 = [cx - Math.sin(t) * RY, cy + Math.cos(t) * RY];
  A.append(s('line', { x1: cx, y1: cy, x2: e1[0].toFixed(1), y2: e1[1].toFixed(1), class: 'gs-attr__axis' }));
  A.append(s('line', { x1: cx, y1: cy, x2: e2[0].toFixed(1), y2: e2[1].toFixed(1), class: 'gs-attr__axis' }));
  // orientação: referência horizontal + arco
  const arcR = 96;
  A.append(s('line', { x1: cx, y1: cy, x2: cx + 124, y2: cy, class: 'gs-attr__ref' }));
  const ae = [cx + Math.cos(t) * arcR, cy + Math.sin(t) * arcR];
  A.append(s('path', { d: `M${cx + arcR} ${cy} A${arcR} ${arcR} 0 0 0 ${ae[0].toFixed(1)} ${ae[1].toFixed(1)}`, class: 'gs-attr__arc' }));
  A.append(s('circle', { cx, cy, r: 6, class: 'gs-attr__center' }));
  // rótulos
  A.append(label(e1[0] + 12, e1[1] - 6, 'escala'));
  A.append(lead(cx + arcR + 2, cy - 18, cx + 150, cy - 24), label(cx + 156, cy - 18, 'orientação'));
  A.append(lead(cx - 4, cy + 8, 176, 352), label(176, 376, 'posição', 'middle'));
  A.append(lead(cx - 112, cy + 30, 64, 318), label(14, 342, 'opacidade'));
  // cor: muda com a direção de observação (duas direções, dois tons)
  const eye = (x, y) => s('g', { transform: `translate(${x} ${y})`, class: 'gs-attr__eye' }, s('path', { d: 'M-15 0 Q0 -11 15 0 Q0 11 -15 0 Z' }), s('circle', { cx: 0, cy: 0, r: 3.8 }));
  A.append(label(14, 26, 'cor: varia com a direção de observação', 'start', 'gs-attr__label--small'));
  A.append(eye(64, 80), s('line', { x1: 74, y1: 92, x2: 150, y2: 196, class: 'gs-attr__view' }), s('rect', { x: 88, y: 64, width: 18, height: 18, class: 'gs-attr__swatch', fill: 'var(--gs-c1)' }));
  A.append(eye(280, 70), s('line', { x1: 276, y1: 84, x2: 238, y2: 190, class: 'gs-attr__view' }), s('rect', { x: 304, y: 54, width: 18, height: 18, class: 'gs-attr__swatch', fill: 'var(--gs-c1b)' }));
  svg.append(A);

  // ---- (B) sobreposição: várias gaussianas compõem uma forma (a mesma silhueta das etapas) ----
  const bx = width - 112;
  const B = s('g', { class: 'gs-attr__many', transform: `translate(${bx} ${cy})` });
  const r = rng(5);
  const ids = [gid, gid2, gid3];
  const inside = (x, y) => (y >= -50 && y <= 70 && Math.abs(x) <= 60) || (y < -50 && (x * x) / 3600 + ((y + 50) * (y + 50)) / 1156 <= 1);
  let placed = 0;
  while (placed < 64) {
    const x = (r() - 0.5) * 124;
    const y = -86 + r() * 158;
    if (!inside(x, y)) continue;
    B.append(s('ellipse', { cx: x.toFixed(1), cy: y.toFixed(1), rx: (12 + r() * 16).toFixed(1), ry: (6 + r() * 9).toFixed(1), transform: `rotate(${(r() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})`, fill: `url(#${ids[placed % 3]})` }));
    placed++;
  }
  svg.append(B);
  svg.append(label(bx, 352, 'sobreposição', 'middle'));
  svg.append(label(bx, 378, 'composição na imagem', 'middle', 'gs-attr__label--small'));
  svg.append(s('path', { d: `M${bx - 142} ${cy + 16} h36 m-10 -9 l10 9 l-10 9`, class: 'illo-arrow-line' }));
  return svg;
}
