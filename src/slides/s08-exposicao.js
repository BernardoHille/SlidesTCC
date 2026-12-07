/**
 * Slide 08 — A exposição selecionada (definitivo, Etapa 3). Parte IV — Resultados (4.1) com
 * os critérios do Método (3.1).
 *
 * Fotografia: Figura 19 (TCC, p. 49) — duas vistas reais da instalação, fotografias de Ligia Dias
 * Calsavara Silva (Silva et al., 2026, p. 9). Exibida sem ampliação (1230 px nativos → 1160 px).
 * As faixas sob cada metade descrevem o que o TCC aponta em cada vista (p. 49); não alteram a imagem.
 * Dados: exposicao.* (p. 92). Critérios e necessidades: metodo.* (p. 49).
 * Roteiro: capa renderizada do PDF institucional (public/assets/roteiro/PROVENANCE.md), CC BY-NC-ND 4.0.
 * A exposição NÃO é caracterizada como temporária (é uma montagem implantada em 2002).
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';

const F19 = figure(19);
const E = Object.fromEntries(['nome', 'implantacao', 'local', 'area', 'modulos', 'modalidades', 'roteiro-autores', 'roteiro-licenca', 'fotos-creditos'].map((k) => [k, rd(`exposicao.${k}`)]));
const M = Object.fromEntries(['criterios', 'textos-paineis', 'registro-espacial', 'inspecao-individual', 'roteiro-planejar', 'roteiro-relacionar', 'roteiro-apoio', 'roteiro-conteudos'].map((k) => [k, rd(`metodo.${k}`)]));
const [NAME, PROGRAM] = E.nome.value.split(' — ');
const AUTHORS = E['roteiro-autores'].value.replace(/\s*\(Silva et al\., 2026\)\s*$/, '');
const MOD_N = E.modulos.value.match(/^(\d+) módulos/)[1];
const MOD_THEMES = E.modulos.value.replace(/^\d+ módulos sobre /, '');
const AREA_N = E.area.value.match(/(\d+)\s*m²/)[1];
const COVER = { src: 'assets/roteiro/roteiro-capa.jpg', w: 745, h: 1053 };

export default {
  status: 'final',
  steps: 1,
  preload: [F19.file, COVER.src],
  render() {
    const W = 1160;
    const H = Math.round((F19.height / F19.width) * W);
    const head = h(
      'header',
      { class: 's08__head' },
      h('p', { class: 't-label s08__kicker' }, 'Exposição-caso'),
      h('h2', { class: 's08__title' }, NAME),
      h('p', { class: 's08__program' }, PROGRAM.replace(/\s*\(UFPR\)$/, ''), h('span', { class: 's08__sep' }, '·'), 'UFPR'),
    );

    const photo = h(
      'div',
      { class: 's08__photo', style: { width: `${W}px` } },
      academicFigure({ n: 19, showCaption: false, className: 's08__fig', alt: 'Duas vistas da Exposição Didática de Solos: à esquerda, passagens entre suportes sob a luz das janelas; à direita, bancadas com recipientes, amostras e maquetes diante de painéis' }),
      h(
        'div',
        { class: 's08__halves' },
        h('p', {}, 'passagens entre suportes · luz das janelas e zonas de sombra'),
        h('p', {}, 'bancadas com recipientes, amostras e maquetes diante de painéis'),
      ),
      h('p', { class: 's08__caption' }, `Figura 19 (TCC, p. ${F19.printedPage}). Fotografias de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9).`),
    );
    photo.querySelector('.afig__frame').style.height = `${H}px`;

    const facts = h(
      'dl',
      { class: 's08__facts' },
      h('div', { class: 's08__fact s08__fact--big' }, h('dt', {}, 'Área'), h('dd', {}, h('span', { class: 's08__pre' }, 'cerca de'), h('span', { class: 's08__n t-num' }, AREA_N), h('span', { class: 's08__u' }, 'm²'))),
      h('div', { class: 's08__fact s08__fact--big' }, h('dt', {}, 'Módulos'), h('dd', {}, h('span', { class: 's08__n t-num' }, MOD_N), h('span', { class: 's08__d' }, MOD_THEMES))),
      h('div', { class: 's08__fact' }, h('dt', {}, 'Implantação'), h('dd', {}, `${E.implantacao.value} · ${E.local.value}`)),
      h('div', { class: 's08__fact' }, h('dt', {}, 'Modalidades do roteiro'), h('dd', {}, E.modalidades.value)),
      h('p', { class: 's08__src' }, `TCC, p. ${E.nome.src.printedPage}`),
    );

    const needs = h(
      'section',
      { class: 's08__needs' },
      h('p', { class: 't-label' }, 'Um caso com duas necessidades'),
      h(
        'div',
        { class: 's08__pair' },
        h('div', {}, h('h3', {}, 'Registro espacial'), h('p', {}, M['registro-espacial'].value)),
        h('div', {}, h('h3', {}, 'Inspeção individual'), h('p', {}, `${M['inspecao-individual'].value}.`)),
      ),
      refsLine(M['inspecao-individual'].cites, { label: `TCC, p. ${M['registro-espacial'].src.printedPage}` }),
    );

    const roteiro = h(
      'section',
      { class: 's08__roteiro', 'data-step': '1' },
      h(
        'figure',
        { class: 's08__cover' },
        h('img', { src: COVER.src, width: COVER.w, height: COVER.h, alt: 'Capa do roteiro institucional Exposição Didática de Solos: roteiro da visita autoguiada, 2ª edição' }),
      ),
      h(
        'div',
        { class: 's08__rt' },
        h('p', { class: 't-label' }, 'Roteiro institucional'),
        h('h3', { class: 's08__rt-title' }, 'Roteiro da visita autoguiada, 2ª ed.'),
        h('p', { class: 's08__rt-authors' }, `${AUTHORS} (Silva et al., 2026)`),
        h(
          'ul',
          { class: 's08__rt-uses' },
          h('li', {}, 'planejamento do levantamento: módulos, objetos e experimentos'),
          h('li', {}, 'relação entre objetos, módulos e etapas dos experimentos'),
          h('li', {}, 'fotografias de referência para a modelagem complementar'),
          h('li', {}, 'base dos conteúdos da interface e da avaliação documental'),
        ),
        h('p', { class: 's08__rt-src' }, `TCC, p. ${M['roteiro-planejar'].src.printedPage} e ${M['roteiro-apoio'].src.printedPage}. Capa: Silva et al. (2026), ${E['roteiro-licenca'].value}.`),
      ),
    );

    return h('div', { class: 's08' }, head, photo, facts, needs, roteiro);
  },
};
