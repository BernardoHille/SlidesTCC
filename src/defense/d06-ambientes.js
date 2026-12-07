/**
 * Defesa · slide 06: Ambientes digitais interativos (estado único, 30 s).
 * Mensagem: uma reconstrução ainda não é um ambiente de consulta. Três exemplos EXTERNOS do TCC
 * (Figuras 15, 18 e 16), com créditos e a identificação de que não são o artefato desta pesquisa;
 * cada um reduzido a um rótulo (navegar, consultar, inspecionar). Fecho: o modelo como base visual e
 * espacial e a interface como camada de consulta (TCC, p. 44).
 * O par "observar × interagir" (p. 42) e as descrições de cada exemplo ficam nas notas e na versão completa.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';

const Qbase = quote('base-visual'); // p. 44

const EXAMPLES = [
  { n: 15, verb: 'Navegar e orientar-se', kind: 'tour virtual em 360°' },
  { n: 18, verb: 'Consultar conteúdos', kind: 'tour virtual', detail: 1.8 },
  { n: 16, verb: 'Inspecionar e contextualizar', kind: 'Gaussian Splatting na web' },
].map((e) => ({ ...e, f: figure(e.n) }));

/** Figura com ampliação (lightbox) e etiqueta do tipo de ambiente. */
function shot(e) {
  const fig = academicFigure({ n: e.n, showCaption: false, className: `d06__shot ${e.detail ? 'd06__shot--detail' : ''}`, alt: figureCaption(e.f) });
  const frameEl = fig.querySelector('.afig__frame');
  // detalhe: recorte central ampliado dentro do mesmo quadro, como na versão completa
  // (continua abaixo da resolução nativa); a ampliação (lightbox) mostra a figura inteira
  if (e.detail) frameEl.style.setProperty('--detail', String(e.detail));
  frameEl.append(h('span', { class: 'd06__kind' }, e.kind));
  return fig;
}

export default {
  status: 'final',
  steps: 0,
  preload: EXAMPLES.map((e) => e.f.file),
  render() {
    const head = h('header', { class: 'd06__head' }, h('h2', { class: 'd06__title' }, 'Uma reconstrução ainda não é um ambiente de consulta.'));

    const items = EXAMPLES.map((e) =>
      h(
        'li',
        { class: 'd06__ex' },
        h('p', { class: 'd06__verb' }, e.verb),
        shot(e),
        h('p', { class: 'd06__credit' }, `Figura ${e.f.number} (TCC, p. ${e.f.printedPage})${e.detail ? `, detalhe central ampliado ${String(e.detail).replace('.', ',')}×` : ''}. ${sourceLine(e.f)}`),
      ),
    );
    const examples = h(
      'section',
      { class: 'd06__examples', 'aria-label': 'Exemplos externos' },
      h('p', { class: 'd06__flag' }, 'Exemplos externos citados no TCC: não são o artefato desta pesquisa'),
      h('ol', { class: 'd06__grid' }, items),
    );

    const synthesis = h(
      'section',
      { class: 'd06__synthesis' },
      h(
        'p',
        { class: 'd06__thesis' },
        'O modelo reconstruído funciona como ',
        h('em', {}, 'base visual e espacial'),
        '; hotspots, mapas, janelas informativas e feedback operam como ',
        h('em', {}, 'componentes de interface'),
        '.',
      ),
      refsLine(Qbase.cites, { label: `TCC, p. ${Qbase.src.printedPage}` }),
    );

    return h('div', { class: 'd06' }, head, examples, synthesis);
  },
};
