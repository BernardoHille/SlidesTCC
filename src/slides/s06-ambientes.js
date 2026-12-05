/**
 * Slide 06 — Ambientes digitais interativos (definitivo, Etapa 2).
 * Distinção: observar uma representação × explorar um ambiente interativo (§2.4, p. 42).
 * Três exemplos EXTERNOS do TCC (Figuras 15, 18 e 16), com créditos; não são o artefato da pesquisa.
 * Síntese (passo 1): o modelo como base visual e espacial; a interface organiza a consulta (§2.4.2, p. 44).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';

const Q = Object.fromEntries(['interagir', 'livre-guiada', 'recursos-graficos', 'base-visual', 'orientacao', 'registro-visual-isolado', 'interface', 'fig15-desc', 'fig16-desc', 'fig18-desc', 'kwon-deslocamento'].map((k) => [k, quote(k)]));

const EXAMPLES = [
  { n: 15, verb: 'Navegar e orientar-se', kind: 'tour virtual em 360°', desc: 'deslocamento entre pontos, mapa e menus de conteúdo', q: 'fig15-desc' },
  { n: 18, verb: 'Acionar conteúdos', kind: 'tour virtual', desc: 'camada informativa com texto, imagem e áudio', q: 'fig18-desc', detail: 1.8 },
  { n: 16, verb: 'Inspecionar e contextualizar', kind: 'Gaussian Splatting na web', desc: 'escultura reconstruída com painel informativo', q: 'fig16-desc' },
].map((e) => ({ ...e, f: figure(e.n) }));

/** Figura com ampliação (lightbox) e etiqueta do tipo de ambiente. */
function shot(e) {
  const fig = academicFigure({ n: e.n, showCaption: false, className: `s06__shot ${e.detail ? 's06__shot--detail' : ''}`, alt: figureCaption(e.f) });
  const frameEl = fig.querySelector('.afig__frame');
  // detalhe: recorte central ampliado dentro do mesmo quadro (sem reamostrar acima da resolução nativa);
  // a ampliação (lightbox) continua mostrando a figura inteira
  if (e.detail) frameEl.style.setProperty('--detail', String(e.detail));
  frameEl.append(h('span', { class: 's06__kind' }, e.kind));
  return fig;
}

export default {
  status: 'final',
  steps: 1,
  preload: EXAMPLES.map((e) => e.f.file),
  render() {
    const head = h(
      'header',
      { class: 's06__head' },
      h('h2', { class: 's06__title' }, 'Uma reconstrução ainda não é um ambiente de consulta.'),
      h(
        'div',
        { class: 's06__pair' },
        h('p', { class: 's06__term' }, h('span', { class: 's06__k' }, 'Observar'), h('span', {}, 'uma vista da representação')),
        h('span', { class: 's06__vs', 'aria-hidden': 'true' }, '×'),
        h('p', { class: 's06__term s06__term--on' }, h('span', { class: 's06__k' }, 'Explorar'), h('span', {}, 'deslocar-se, acionar conteúdos e reconhecer a resposta do sistema'), h('span', { class: 's06__pg' }, ` (TCC, p. ${Q.interagir.src.printedPage})`)),
      ),
    );

    const examples = h(
      'section',
      { class: 's06__examples', 'aria-label': 'Exemplos externos' },
      h('p', { class: 's06__flag' }, 'Exemplos externos citados no TCC — não são o artefato desta pesquisa'),
      h(
        'ol',
        { class: 's06__grid' },
        EXAMPLES.map((e) =>
          h(
            'li',
            { class: 's06__ex' },
            h('p', { class: 's06__verb' }, e.verb),
            shot(e),
            h('p', { class: 's06__desc' }, e.desc),
            h('p', { class: 's06__credit' }, `Figura ${e.f.number} (TCC, p. ${e.f.printedPage})${e.detail ? `, detalhe central ampliado ${String(e.detail).replace('.', ',')}×` : ''}. ${sourceLine(e.f)}`),
          ),
        ),
      ),
    );

    const synthesis = h(
      'section',
      { class: 's06__synthesis', 'data-step': '1' },
      h(
        'p',
        { class: 's06__thesis' },
        'O modelo reconstruído funciona como ',
        h('em', {}, 'base visual e espacial'),
        '; hotspots, mapas, janelas informativas e feedback operam como ',
        h('em', {}, 'componentes de interface'),
        '.',
      ),
      refsLine(Q['base-visual'].cites, { label: `TCC, p. ${Q['base-visual'].src.printedPage}` }),
    );

    return h('div', { class: 's06' }, head, examples, synthesis);
  },
};
