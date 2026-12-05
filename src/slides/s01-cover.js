/**
 * Slide 01 — Capa (definitiva).
 * Imagem protagonista: Figura 91b — vista oblíqua da reconstrução por Gaussian Splatting
 * da coleção de perfis de solo (captura do autor, 16 nov. 2026; TCC p. 130).
 * Marcas oficiais sem modificação, sobre faixa clara. Título oficial integral.
 */
import { h } from '../core/dom.js';
import { crop, figure } from '../core/data.js';
import { splatField } from '../components/splats.js';
import splatData from '../data/splats-cover.json';

const IMG = crop(91, 'b');
const FIG = figure(91);

export default {
  status: 'final',
  chrome: false,
  steps: 0,
  preload: [IMG.file],
  render(ctx) {
    const field = splatData.field;
    const root = h('div', { class: 'cover' });

    // imagem protagonista (sem ampliação além do tamanho nativo)
    const imgW = 1130;
    const imgH = Math.round((IMG.height / IMG.width) * imgW);
    const photo = h(
      'figure',
      { class: 'cover__image', style: { width: `${imgW}px`, height: `${imgH}px` } },
      h('img', { src: IMG.file, alt: 'Vista oblíqua da reconstrução por Gaussian Splatting da coleção de perfis de solo da Exposição Didática de Solos', width: IMG.width, height: IMG.height }),
    );
    const credit = h(
      'p',
      { class: 'cover__credit' },
      h('span', { class: 'cover__credit-kicker' }, 'Reconstrução por Gaussian Splatting'),
      h('span', {}, `Coleção de perfis de solo · Exposição Didática de Solos · Figura ${FIG.number}b (TCC, p. ${FIG.printedPage}) · captura do autor, 16 nov. 2026`),
    );
    const splats = splatField({ splats: splatData.splats, width: field[0], height: field[1], className: 'cover__splats' });
    splats.style.height = `${imgH}px`;

    const inst = h(
      'header',
      { class: 'cover__inst' },
      h('div', { class: 'cover__marks' }, h('img', { class: 'cover__ufpr', src: 'assets/logos/ufpr.png', alt: 'Marca da Universidade Federal do Paraná', width: 300, height: 195 })),
      h(
        'div',
        { class: 'cover__inst-text' },
        h('p', { class: 'cover__univ' }, 'Universidade Federal do Paraná'),
        h('p', {}, 'Bacharelado em Expressão Gráfica'),
        h('p', { class: 'cover__kind' }, 'Trabalho de Conclusão de Curso'),
      ),
    );

    const title = h(
      'h1',
      { class: 'cover__title' },
      h('span', { class: 'cover__title-main' }, 'Aplicabilidade do Gaussian Splatting na documentação digital de exposições museológicas:'),
      ' ',
      h('span', { class: 'cover__title-sub' }, 'desenvolvimento de um ambiente 3D interativo navegável'),
    );

    const meta = h(
      'div',
      { class: 'cover__meta' },
      h('p', { class: 'cover__author' }, 'Bernardo de Camargo Lenz Cesar Hille'),
      h('p', { class: 'cover__advisor' }, 'Orientadora: Profª Dra. Isabella de Souza Sierra'),
      h('p', { class: 'cover__date' }, 'Curitiba, 8 de dezembro de 2026.'),
    );

    const partner = h(
      'div',
      { class: 'cover__partner' },
      h('span', {}, 'Exposição documentada'),
      h('img', { src: 'assets/logos/solo-na-escola.png', alt: 'Marca do Programa Solo na Escola — UFPR', width: 950, height: 504 }),
    );

    root.append(splats, photo, credit, inst, title, meta, partner);
    return root;
  },
  mount(el) {
    const c = el.querySelector('.cover__splats');
    if (c && c.fadeIn) c.fadeIn(1100);
    return null;
  },
};
