/**
 * Defesa · slide 04: Exposições museológicas e documentação (estado único, 30 s).
 * Protagonista: Figura 91a (Silva et al., 2026, p. 36; TCC p. 130) em tamanho nativo (898 × 673),
 * com as marcações numeradas da versão completa (feitas para esta apresentação; não alteram a imagem).
 * Mensagem (TCC, p. 16: "Documentar a montagem envolve, portanto, registrar as relações visuais e
 * espaciais estabelecidas entre seus elementos"; p. 29). Legenda reduzida aos cinco termos.
 * Tipologia (Quadro 1, p. 27) em uma linha, com a frase da p. 28; detalhes nas notas e na versão completa.
 */
import { h } from '../core/dom.js';
import { crop, frame, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const IMG = crop(91, 'a');
const Q1 = frame('quadro-01');
const TYPES = ['Longa duração', 'Temporária', 'Itinerante'].map((t) => {
  const row = Q1.rows.find((r) => r[0] === t);
  if (!row) throw new Error(`Quadro 1 sem a linha ${t}`);
  return row[0];
});
const Qm = quote('documentar-montagem'); // p. 16
const Qf = quote('registrar-forma'); // p. 29
const Qo = quote('organizacao-comunica'); // p. 24
const Qt = quote('tipologia-orienta'); // p. 28

// marcações em coordenadas da imagem nativa (898 × 673), idênticas às da versão completa
const MARKS = [
  { n: 1, term: 'Objeto', at: [527, 430] },
  { n: 2, term: 'Suporte', at: [463, 556] },
  { n: 3, term: 'Painel informativo', at: [128, 318] },
  { n: 4, term: 'Organização espacial', at: [186, 418], line: 'M200 418 L772 196' },
  { n: 5, term: 'Percurso', at: [610, 618], line: 'M440 662 L868 512', arrow: true },
];

export default {
  status: 'final',
  steps: 0,
  preload: [IMG.file],
  render() {
    const W = IMG.width;
    const H = IMG.height;
    const overlay = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'd04__marks', 'aria-hidden': 'true' });
    for (const m of MARKS) {
      const g = s('g', {});
      if (m.line) g.append(s('path', { d: m.line, class: `d04__line ${m.arrow ? 'd04__line--arrow' : ''}` }));
      if (m.arrow) {
        // ponta de seta no fim da linha (direção calculada do próprio traço)
        const [x1, y1, x2, y2] = m.line.match(/-?\d+(\.\d+)?/g).map(Number);
        const a = Math.atan2(y2 - y1, x2 - x1);
        const p = (d, da) => `${(x2 - Math.cos(a + da) * d).toFixed(1)} ${(y2 - Math.sin(a + da) * d).toFixed(1)}`;
        g.append(s('path', { d: `M${p(22, 0.45)} L${x2} ${y2} L${p(22, -0.45)}`, class: 'd04__line d04__line--head' }));
      }
      g.append(s('circle', { cx: m.at[0], cy: m.at[1], r: 21, class: 'd04__dot' }));
      g.append(s('text', { x: m.at[0], y: m.at[1] + 7.5, 'text-anchor': 'middle', class: 'd04__num' }, String(m.n)));
      overlay.append(g);
    }
    const photo = h(
      'figure',
      { class: 'd04__photo', style: { width: `${W}px`, height: `${H}px` } },
      h('img', { src: IMG.file, alt: 'Coleção de perfis de solo da Exposição Didática de Solos: perfis apoiados em uma base ao longo da parede, painéis com mapa e imagem, área de circulação à frente', width: W, height: H }),
      overlay,
    );
    const caption = h(
      'p',
      { class: 'd04__caption' },
      `Exposição Didática de Solos: coleção de perfis de solo (Figura 91a, TCC, p. ${IMG.figure.printedPage}). Fonte: ${IMG.provenance}. Numeração: elaborada para esta apresentação.`,
    );

    const head = h(
      'header',
      { class: 'd04__head' },
      h('h2', { class: 'd04__title' }, 'Documentar uma exposição também significa registrar as relações entre os elementos que constituem sua montagem.'),
      refsLine([...Qm.cites, ...Qf.cites], { label: `TCC, p. ${Qm.src.printedPage}; ${Qf.src.printedPage}` }),
    );

    const legend = h(
      'section',
      { class: 'd04__legend' },
      h('p', { class: 't-label' }, 'Elementos da montagem'),
      h('ol', {}, MARKS.map((m) => h('li', {}, h('span', { class: 'd04__ln t-num' }, String(m.n)), h('span', { class: 'd04__term' }, m.term)))),
      refsLine(Qo.cites, { label: 'A organização comunica relações' }),
    );

    const types = h(
      'section',
      { class: 'd04__types' },
      h('p', { class: 'd04__tnames' }, TYPES.join(' · ')),
      h('p', { class: 'd04__tline' }, `A tipologia orienta o que documentar e em que momento registrar a montagem (Quadro 1, TCC, p. ${Q1.printedPage}–${Qt.src.printedPage}).`),
      refsLine(Qt.cites),
    );

    return h('div', { class: 'd04' }, head, photo, caption, legend, types);
  },
};
