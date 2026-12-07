/**
 * Versão de 15 min · slide 04: Documentação museológica (estado único, 25 s).
 * Composição: título curto; Figura 91a (Silva et al., 2026, p. 36; TCC p. 130) em tamanho nativo
 * (898 × 673) com as cinco marcações numeradas da versão completa (feitas para esta apresentação; não
 * alteram a imagem); à direita, os cinco elementos da montagem e UMA mensagem como conclusão:
 *   "Documentar a exposição é registrar as relações entre espaço, objetos e informações."
 *   Base: p. 16 ("Documentar a montagem envolve, portanto, registrar as relações visuais e espaciais
 *   estabelecidas entre seus elementos"; Cury, 2005; Ibram, 2017), p. 24 (a organização de objetos,
 *   suportes e dispositivos interpretativos comunica relações; Rocha, 1999; Ibram, 2017), p. 29
 *   (registrar a forma pela qual os elementos foram articulados; Cury, 2005; Ibram, 2017) e p. 42
 *   (relações entre deslocamento, objetos e informação; Cury, 2005; Kwon; Yu, 2025; Mendes, 2010).
 * O título deixou de repetir a mensagem (antes: "Documentar uma exposição também significa registrar
 * as relações..."). Saíram da tela: o bloco "Uma reconstrução espacial ainda não constitui, por si só,
 * um ambiente completo de consulta" (p. 18; 42; ideia retomada no suplementar A01, x01) e o rótulo
 * "A organização comunica relações" (as referências foram reunidas numa só linha).
 */
import { h } from '../core/dom.js';
import { crop, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { s } from '../components/gs-diagrams.js';

const IMG = crop(91, 'a');
const Qm = quote('documentar-montagem'); // p. 16
const Qo = quote('organizacao-comunica'); // p. 24
const Qf = quote('registrar-forma'); // p. 29
const Qi = quote('interface'); // p. 42

// conferência mínima dos trechos que sustentam a mensagem
if (!/registrar as relações visuais e espaciais/.test(Qm.value)) throw new Error('f04: documentar-montagem inesperado');
if (!/comunica relações entre conteúdos/.test(Qo.value)) throw new Error('f04: organizacao-comunica inesperado');
if (!/relações entre deslocamento, objetos e informação/.test(Qi.value)) throw new Error('f04: interface inesperado');

const SRC = [Qm, Qo, Qf, Qi];
const PAGES = [...new Set(SRC.map((q) => q.src.printedPage))].sort((a, b) => a - b);
const KEYS = [...new Set(SRC.flatMap((q) => q.cites))];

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

    const head = h('header', { class: 'f04__head' }, h('h2', { class: 'f04__title' }, 'Documentação museológica'));

    const legend = h(
      'section',
      { class: 'f04__legend' },
      h('p', { class: 't-label' }, 'Elementos da montagem'),
      h('ol', {}, MARKS.map((m) => h('li', {}, h('span', { class: 'f04__ln t-num' }, String(m.n)), h('span', { class: 'f04__term' }, m.term)))),
    );

    // a mensagem única do slide, como conclusão da leitura da fotografia
    const msg = h(
      'section',
      { class: 'f04__msg' },
      h('p', { class: 'f04__claim' }, 'Documentar a exposição é registrar as relações entre espaço, objetos e informações.'),
      refsLine(KEYS, { label: `TCC, p. ${PAGES.join('; ')}` }),
    );

    return h('div', { class: 'f04' }, head, photo, caption, legend, msg);
  },
};
