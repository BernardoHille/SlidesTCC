/**
 * Slide 24 — Demonstração (definitivo, Etapa 5). Parte VII — encerramento e passagem à experiência.
 *
 * Estado único. Ecoa a composição da capa (imagem à direita, campo de gaussianas à esquerda), agora com a
 * Figura 71: a entrada real da visita no ambiente web publicado, com minimapa e primeira etapa guiada.
 * "Explorar a exposição" abre https://solosnaescola.vercel.app/ em janela separada (src/components/demo.js),
 * sem recarregar a apresentação; a tecla E faz o mesmo. QR Code gerado localmente (scripts/generate-qr.js),
 * com a URL escrita ao lado. Identificação discreta do trabalho e da UFPR; "Obrigado!" discreto.
 * O roteiro da demonstração e a contingência ficam nas notas privadas do apresentador.
 */
import { h } from '../core/dom.js';
import { figure } from '../core/data.js';
import { splatField } from '../components/splats.js';
import { DEMO_URL, DEMO_LABEL, openDemo } from '../components/demo.js';
import splatData from '../data/splats-cover.json';

const F71 = figure(71);
const QR = 'assets/qr/solosnaescola.svg';
const IMG_W = 1130; // mesma largura da imagem da capa (escala 0,993: sem ampliação)

const ARROW = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>';

export default {
  status: 'final',
  steps: 0,
  printSteps: [0],
  preload: [F71.file, QR],
  keys: { e: () => openDemo() },
  render(ctx) {
    const imgH = Math.round((F71.height / F71.width) * IMG_W);
    const field = splatData.field;
    const splats = splatField({ splats: splatData.splats, width: field[0], height: field[1], className: 's24__splats' });
    splats.style.height = `${imgH}px`;

    const photo = h(
      'figure',
      { class: 's24__image', style: { width: `${IMG_W}px`, height: `${imgH}px` } },
      h('img', {
        src: F71.file,
        alt: 'Entrada da Exposição Didática de Solos reconstruída por Gaussian Splatting no ambiente web: bancadas diante de quatro painéis fotográficos, minimapa no canto superior direito e o cartão da visita guiada indicando a etapa 01, Formação do Solo',
        width: F71.width,
        height: F71.height,
      }),
    );
    const credit = h('p', { class: 's24__credit' }, `Entrada da visita, com minimapa e primeira etapa guiada · Figura ${F71.number} (TCC, p. ${F71.printedPage}) · captura da aplicação publicada, 26 nov. 2026`);

    const head = h(
      'header',
      { class: 's24__head' },
      h('p', { class: 's24__k' }, 'Demonstração'),
      h('h2', { class: 's24__title' }, 'Exposição Didática de Solos'),
      h('p', { class: 's24__sub' }, 'Ambiente 3D interativo navegável'),
    );

    // live: abre a janela da experiência; impressão: link clicável no PDF; miniaturas: inerte
    const label = [h('span', {}, 'Explorar a exposição'), h('span', { class: 's24__go-icon', html: ARROW })];
    let go;
    if (ctx.mode === 'live' || ctx.mode === 'print') {
      go = h('a', { class: 's24__go', href: DEMO_URL, target: '_blank', rel: 'noopener', 'data-demo': '' }, label);
      if (ctx.mode === 'live') {
        go.addEventListener('click', (e) => {
          if (e.button !== 0 || e.shiftKey || e.ctrlKey || e.metaKey) return; // comportamento padrão do link
          e.preventDefault();
          openDemo();
          go.blur();
        });
      }
    } else go = h('span', { class: 's24__go' }, label);

    const qr = h(
      'div',
      { class: 's24__qr' },
      h('div', { class: 's24__qr-tile' }, h('img', { src: QR, alt: `QR Code que abre ${DEMO_URL}`, width: 280, height: 280 })),
      h('div', { class: 's24__qr-text' }, h('p', { class: 's24__url' }, DEMO_LABEL), h('p', {}, 'Acesso pelo navegador')),
    );

    const ident = h(
      'footer',
      { class: 's24__ident' },
      h('p', { class: 's24__thanks' }, 'Obrigado!'),
      h(
        'div',
        { class: 's24__id-row' },
        h(
          'div',
          { class: 's24__marks' },
          h('img', { class: 's24__ufpr', src: 'assets/logos/ufpr.png', alt: 'Marca da Universidade Federal do Paraná', width: 300, height: 195 }),
          h('img', { class: 's24__sne', src: 'assets/logos/solo-na-escola.png', alt: 'Marca do Programa Solo na Escola, UFPR', width: 950, height: 504 }),
        ),
        h(
          'div',
          { class: 's24__id-text' },
          h('p', { class: 's24__author' }, 'Bernardo de Camargo Lenz Cesar Hille'),
          h('p', {}, 'Orientadora: Profª Dra. Isabella de Souza Sierra'),
          h('p', {}, 'TCC · Bacharelado em Expressão Gráfica · UFPR · 2026'),
        ),
      ),
    );

    return h('div', { class: 's24' }, splats, photo, credit, head, go, qr, ident);
  },
  mount(el) {
    const c = el.querySelector('.s24__splats');
    if (c && c.fadeIn) c.fadeIn(1100);
    return null;
  },
};
