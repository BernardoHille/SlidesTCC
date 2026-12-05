/**
 * Slide 04 — Exposições museológicas e documentação (definitivo, Etapa 2).
 * Base museológica: a exposição como organização espacial e comunicacional.
 *
 * Imagem: Figura 91a — fotografia institucional da coleção de perfis de solo
 * (Silva et al., 2026, p. 36; TCC p. 130). Exibida sem ampliação (898 px nativos → 880 px).
 * As marcações numeradas foram feitas para esta apresentação e apontam elementos visíveis
 * na fotografia (perfil, base, painel, sequência, circulação); não alteram a imagem.
 *
 * Tipologia: três linhas do Quadro 1 (TCC, p. 27), coluna "Implicações para o projeto expográfico",
 * lidas de data/frames.json sem reescrita.
 */
import { h } from '../core/dom.js';
import { crop, frame, quote, sentenceCase } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const IMG = crop(91, 'a');
const Q1 = frame('quadro-01');
const TYPES = ['Longa duração', 'Temporária', 'Itinerante'].map((t) => {
  const row = Q1.rows.find((r) => r[0] === t);
  if (!row) throw new Error(`Quadro 1 sem a linha ${t}`);
  return { type: row[0], implication: row[2] };
});
const Qf = quote('registrar-forma');
const Qo = quote('organizacao-comunica');

// marcações em coordenadas da imagem nativa (898 × 673)
const MARKS = [
  { n: 1, term: 'Objeto', desc: 'perfil de solo', at: [527, 430] },
  { n: 2, term: 'Suporte', desc: 'base que sustenta os perfis', at: [463, 556] },
  { n: 3, term: 'Painel informativo', desc: 'mapa e imagem na parede', at: [128, 318] },
  { n: 4, term: 'Organização espacial', desc: 'perfis em sequência', at: [186, 418], line: 'M200 418 L772 196' },
  { n: 5, term: 'Percurso', desc: 'circulação ao longo da sequência', at: [610, 618], line: 'M440 662 L868 512', arrow: true },
];

export default {
  status: 'final',
  steps: 2,
  preload: [IMG.file],
  render() {
    const W = 880;
    const H = Math.round((IMG.height / IMG.width) * W);
    const overlay = s('svg', { viewBox: `0 0 ${IMG.width} ${IMG.height}`, class: 's04__marks', 'aria-hidden': 'true', 'data-step': '1', 'data-step-fx': 'fade' });
    for (const m of MARKS) {
      const g = s('g', { class: 's04__mark' });
      if (m.line) g.append(s('path', { d: m.line, class: `s04__line ${m.arrow ? 's04__line--arrow' : ''}` }));
      if (m.arrow) {
        // ponta de seta no fim da linha (direção calculada do próprio traço)
        const [x1, y1, x2, y2] = m.line.match(/-?\d+(\.\d+)?/g).map(Number);
        const a = Math.atan2(y2 - y1, x2 - x1);
        const p = (d, da) => `${(x2 - Math.cos(a + da) * d).toFixed(1)} ${(y2 - Math.sin(a + da) * d).toFixed(1)}`;
        g.append(s('path', { d: `M${p(22, 0.45)} L${x2} ${y2} L${p(22, -0.45)}`, class: 's04__line s04__line--head' }));
      }
      g.append(s('circle', { cx: m.at[0], cy: m.at[1], r: 21, class: 's04__dot' }));
      g.append(s('text', { x: m.at[0], y: m.at[1] + 7.5, 'text-anchor': 'middle', class: 's04__num' }, String(m.n)));
      overlay.append(g);
    }
    const photo = h(
      'figure',
      { class: 's04__photo', style: { width: `${W}px`, height: `${H}px` } },
      h('img', { src: IMG.file, alt: 'Coleção de perfis de solo da Exposição Didática de Solos: perfis apoiados em uma base ao longo da parede, painéis com mapa e imagem, área de circulação à frente', width: IMG.width, height: IMG.height }),
      overlay,
    );
    const caption = h(
      'p',
      { class: 's04__caption' },
      `Exposição Didática de Solos — coleção de perfis de solo (Figura 91a, TCC, p. ${IMG.figure.printedPage}). Fonte: ${IMG.provenance}. Numeração: elaborada para esta apresentação.`,
    );

    const head = h(
      'header',
      { class: 's04__head' },
      h('h2', { class: 's04__title' }, 'Documentar uma exposição é registrar o que foi exposto e a forma pela qual os elementos foram articulados.'),
      refsLine(Qf.cites, { label: `TCC, p. ${Qf.src.printedPage}` }),
    );

    const legend = h(
      'section',
      { class: 's04__legend', 'data-step': '1' },
      h('p', { class: 't-label' }, 'Elementos da montagem'),
      h('ol', {}, MARKS.map((m) => h('li', {}, h('span', { class: 's04__ln t-num' }, String(m.n)), h('span', { class: 's04__term' }, m.term), h('span', { class: 's04__desc' }, m.desc)))),
      refsLine(Qo.cites, { label: 'A organização comunica relações' }),
    );

    const types = h(
      'section',
      { class: 's04__types', 'data-step': '2' },
      h('p', { class: 't-label' }, 'Cada tipo, uma necessidade de registro'),
      h('dl', {}, TYPES.map((t) => h('div', { class: 's04__type' }, h('dt', {}, t.type), h('dd', {}, t.implication)))),
      h('p', { class: 's04__src' }, `Quadro 1 — ${sentenceCase(Q1.title)} (TCC, p. ${Q1.printedPage}), coluna "${Q1.columns[2]}"; 3 de ${Q1.rows.length} tipos. Fonte: ${Q1.source.replace(/^e/, 'E')}`),
    );

    return h('div', { class: 's04' }, head, photo, caption, legend, types);
  },
};
