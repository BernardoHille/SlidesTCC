/**
 * Versão de 15 min · slide 04: Documentação museológica (estado único, 25 s).
 * Adapta o slide 04 da versão de 20 min (src/defense/d04-exposicoes.js) e incorpora a ideia central do
 * antigo slide 06 (src/defense/d06-ambientes.js, agora material suplementar A01).
 *
 * Protagonista: Figura 91a (Silva et al., 2026, p. 36; TCC p. 130) em tamanho nativo (898 × 673), com as
 * marcações numeradas da versão completa (feitas para esta apresentação; não alteram a imagem).
 * Título: TCC, p. 16 ("Documentar a montagem envolve, portanto, registrar as relações visuais e espaciais
 * estabelecidas entre seus elementos") e p. 29.
 * Bloco novo (no lugar da tipologia do Quadro 1, que fica nas notas e na versão completa):
 *   "Uma reconstrução espacial ainda não constitui, por si só, um ambiente completo de consulta." Base:
 *   p. 18 ("O registro visual do espaço, isoladamente, não assegura, portanto, o acesso às informações que
 *   compõem a exposição") e p. 42 ("o acesso a conteúdos que a representação espacial isolada não conserva";
 *   "A interface [...] dá acesso à cena e mantém as relações entre deslocamento, objetos e informação";
 *   exploração livre e visita guiada, §2.4.1).
 */
import { h } from '../core/dom.js';
import { crop, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const IMG = crop(91, 'a');
const Qm = quote('documentar-montagem'); // p. 16
const Qf = quote('registrar-forma'); // p. 29
const Qo = quote('organizacao-comunica'); // p. 24
const Qr = quote('registro-visual-isolado'); // p. 18
const Qi = quote('interface'); // p. 42

// conferência mínima do texto verificado que sustenta o bloco novo
if (!/isoladamente, não assegura/.test(Qr.value)) throw new Error('f04: registro-visual-isolado inesperado');
if (!/relações entre deslocamento, objetos e informação/.test(Qi.value)) throw new Error('f04: interface inesperado');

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
    const overlay = s('svg', { viewBox: `0 0 ${W} ${H}`, class: 'f04__marks', 'aria-hidden': 'true' });
    for (const m of MARKS) {
      const g = s('g', {});
      if (m.line) g.append(s('path', { d: m.line, class: `f04__line ${m.arrow ? 'f04__line--arrow' : ''}` }));
      if (m.arrow) {
        // ponta de seta no fim da linha (direção calculada do próprio traço)
        const [x1, y1, x2, y2] = m.line.match(/-?\d+(\.\d+)?/g).map(Number);
        const a = Math.atan2(y2 - y1, x2 - x1);
        const p = (d, da) => `${(x2 - Math.cos(a + da) * d).toFixed(1)} ${(y2 - Math.sin(a + da) * d).toFixed(1)}`;
        g.append(s('path', { d: `M${p(22, 0.45)} L${x2} ${y2} L${p(22, -0.45)}`, class: 'f04__line f04__line--head' }));
      }
      g.append(s('circle', { cx: m.at[0], cy: m.at[1], r: 21, class: 'f04__dot' }));
      g.append(s('text', { x: m.at[0], y: m.at[1] + 7.5, 'text-anchor': 'middle', class: 'f04__num' }, String(m.n)));
      overlay.append(g);
    }
    const photo = h(
      'figure',
      { class: 'f04__photo', style: { width: `${W}px`, height: `${H}px` } },
      h('img', { src: IMG.file, alt: 'Coleção de perfis de solo da Exposição Didática de Solos: perfis apoiados em uma base ao longo da parede, painéis com mapa e imagem, área de circulação à frente', width: W, height: H }),
      overlay,
    );
    const caption = h(
      'p',
      { class: 'f04__caption' },
      `Exposição Didática de Solos: coleção de perfis de solo (Figura 91a, TCC, p. ${IMG.figure.printedPage}). Fonte: ${IMG.provenance}. Numeração: elaborada para esta apresentação.`,
    );

    const head = h(
      'header',
      { class: 'f04__head' },
      h('h2', { class: 'f04__title' }, 'Documentar uma exposição também significa registrar as relações entre os elementos que constituem sua montagem.'),
      refsLine([...Qm.cites, ...Qf.cites], { label: `TCC, p. ${Qm.src.printedPage}; ${Qf.src.printedPage}` }),
    );

    const legend = h(
      'section',
      { class: 'f04__legend' },
      h('p', { class: 't-label' }, 'Elementos da montagem'),
      h('ol', {}, MARKS.map((m) => h('li', {}, h('span', { class: 'f04__ln t-num' }, String(m.n)), h('span', { class: 'f04__term' }, m.term)))),
      refsLine(Qo.cites, { label: 'A organização comunica relações' }),
    );

    // ideia central do antigo slide 06 (A01): a reconstrução é base espacial, não o ambiente de consulta inteiro
    const consult = h(
      'section',
      { class: 'f04__consult' },
      h('p', { class: 'f04__claim' }, 'Uma reconstrução espacial ainda não constitui, por si só, um ambiente completo de consulta.'),
      h(
        'p',
        { class: 'f04__assoc' },
        'A documentação também depende da associação entre ',
        h('b', {}, 'espaço'),
        ', ',
        h('b', {}, 'objetos'),
        ', ',
        h('b', {}, 'informações'),
        ' e ',
        h('b', {}, 'formas de exploração'),
        '.',
      ),
      refsLine(Qi.cites, { label: `TCC, p. ${Qr.src.printedPage}; ${Qi.src.printedPage}` }),
    );

    return h('div', { class: 'f04' }, head, photo, caption, legend, consult);
  },
};
