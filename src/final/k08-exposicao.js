/**
 * Versão consolidada · slide 08: Exposição Didática de Solos (estado único). Parte IV: Resultados. Tema escuro.
 * Identidade e composição da versão de 18 slides (B p. 7, src/short/f07-aquisicao.js, copiado com o prefixo
 * k08__): cabeçalho com kicker, título e programa; faixa superior com a fotografia e a coluna de indicadores;
 * faixa inferior separada por um fio; nada de nova identidade visual.
 * Pedido do autor: a aquisição ganhou slide próprio (slide 09), então saem daqui a Figura 22 (câmera no tripé),
 * 270 → 540, as duas alturas, os ajustes manuais e as 211 fotografias do Galaxy S25. O slide apresenta a
 * exposição-caso: nome, Programa de Extensão Universitária Solo na Escola, UFPR (exposicao.nome, TCC p. 92),
 * Figura 19 (p. 49; fotografias de Ligia Dias Calsavara Silva, Silva et al., 2026, p. 9) no tamanho do arquivo
 * (1230 × 458 px, 1,0×; no B p. 7 estava a 0,92×), cerca de 100 m² e 27 módulos (§4.1, p. 92, como no s08).
 * Complemento da versão completa (A p. 10, src/slides/s08-exposicao.js): implantação (2002 · Campus Agrárias) e
 * modalidades do roteiro (p. 92) e o bloco do roteiro institucional, que mostra o que ele orientou na pesquisa
 * (planejamento do levantamento e relação entre objetos, módulos e etapas, p. 49; modelagem, conteúdos da
 * interface e avaliação documental, p. 52). Capa do roteiro: CC BY-NC-ND 4.0 (p. 90).
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { academicFigure } from '../components/figure.js';

const F19 = figure(19);
const E = Object.fromEntries(['nome', 'implantacao', 'local', 'area', 'modulos', 'modalidades', 'roteiro-autores', 'roteiro-licenca'].map((k) => [k, rd(`exposicao.${k}`)]));
const M = Object.fromEntries(['roteiro-planejar', 'roteiro-relacionar', 'roteiro-apoio'].map((k) => [k, rd(`metodo.${k}`)]));

const [NAME, PROGRAM] = E.nome.value.split(' — '); // separador do research-data (travessão)
const AUTHORS = E['roteiro-autores'].value.replace(/\s*\(Silva et al\., 2026\)\s*$/, '');
const AREA_N = E.area.value.match(/^cerca de (\d+)\s*m²$/)[1];
const MOD_N = E.modulos.value.match(/^(\d+) módulos/)[1];
const MOD_THEMES = E.modulos.value.replace(/^\d+ módulos sobre /, '');
if (!/planejar o levantamento e identificar módulos, objetos e experimentos/.test(M['roteiro-planejar'].value)) throw new Error('metodo.roteiro-planejar');
if (!/relacionar objetos, módulos e etapas dos experimentos/.test(M['roteiro-relacionar'].value)) throw new Error('metodo.roteiro-relacionar');
if (!/apoiaram a modelagem, a preparação dos conteúdos e a avaliação documental/.test(M['roteiro-apoio'].value)) throw new Error('metodo.roteiro-apoio');
const COVER = { src: 'assets/roteiro/roteiro-capa.jpg', w: 745, h: 1053 };

/* Figura 19 no tamanho do arquivo (1230 × 458 px): a maior possível sem ampliação */
const W19 = F19.width;
const H19 = F19.height;

export default {
  status: 'final',
  steps: 0,
  preload: [F19.file, COVER.src],
  render() {
    const head = h(
      'header',
      { class: 'k08__head' },
      h('p', { class: 't-label k08__kicker' }, 'Exposição-caso'),
      h('h2', { class: 'k08__title' }, NAME),
      h('p', { class: 'k08__program' }, PROGRAM.replace(/\s*\(UFPR\)$/, ''), h('span', { class: 'k08__sep', 'aria-hidden': 'true' }, '·'), 'UFPR'),
    );

    const fig19 = academicFigure({ n: 19, showCaption: false, className: 'k08__fig19', alt: 'Duas vistas da Exposição Didática de Solos: à esquerda, passagens entre suportes sob a luz das janelas; à direita, bancadas com recipientes, amostras e maquetes diante de painéis' });
    const fr19 = fig19.querySelector('.afig__frame');
    fr19.style.width = `${W19}px`;
    fr19.style.height = `${H19}px`;
    const photos = h(
      'div',
      { class: 'k08__photos' },
      fig19,
      h('p', { class: 'k08__src' }, `Figura 19 (TCC, p. ${F19.printedPage}): fotografias de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9).`),
    );

    // indicadores da montagem (§4.1, p. 92), na linguagem dos números grandes do B p. 7
    const counts = h(
      'section',
      { class: 'k08__counts', 'aria-label': 'A montagem documentada' },
      h('p', { class: 'k08__k k08__k--on' }, 'Área'),
      h('p', { class: 'k08__row' }, h('span', { class: 'k08__pre' }, 'cerca de'), h('span', { class: 'k08__big t-num' }, AREA_N), h('span', { class: 'k08__unit' }, 'm²')),
      h('p', { class: 'k08__k k08__k--on k08__k--gap' }, 'Módulos'),
      h('p', { class: 'k08__big t-num' }, MOD_N),
      h('p', { class: 'k08__note' }, MOD_THEMES),
      h('p', { class: 'k08__src' }, `TCC, p. ${E.modulos.src.printedPage}.`),
    );

    // roteiro institucional: o que ele orientou na pesquisa (A p. 10)
    const roteiro = h(
      'section',
      { class: 'k08__roteiro' },
      h('figure', { class: 'k08__cover' }, h('img', { src: COVER.src, width: COVER.w, height: COVER.h, alt: 'Capa do roteiro institucional Exposição Didática de Solos: roteiro da visita autoguiada, 2ª edição' })),
      h(
        'div',
        { class: 'k08__rt' },
        h('p', { class: 'k08__k' }, 'Roteiro institucional'),
        h('h3', { class: 'k08__rt-title' }, 'Roteiro da visita autoguiada, 2ª ed.'),
        h('p', { class: 'k08__rt-authors' }, `${AUTHORS} (Silva et al., 2026)`),
        h(
          'ul',
          { class: 'k08__rt-uses' },
          h('li', {}, 'planejamento do levantamento: módulos, objetos e experimentos'),
          h('li', {}, 'relação entre objetos, módulos e etapas dos experimentos'),
          h('li', {}, 'fotografias de referência para a modelagem complementar'),
          h('li', {}, 'base dos conteúdos da interface e da avaliação documental'),
        ),
        h('p', { class: 'k08__src' }, `TCC, p. ${M['roteiro-planejar'].src.printedPage} e ${M['roteiro-apoio'].src.printedPage}. Capa: Silva et al. (2026), ${E['roteiro-licenca'].value}.`),
      ),
    );

    const facts = h(
      'dl',
      { class: 'k08__facts' },
      h('div', { class: 'k08__fact' }, h('dt', { class: 'k08__k' }, 'Implantação'), h('dd', {}, `${E.implantacao.value} · ${E.local.value}`)),
      h('div', { class: 'k08__fact' }, h('dt', { class: 'k08__k' }, 'Modalidades do roteiro'), h('dd', {}, E.modalidades.value)),
      h('p', { class: 'k08__src' }, `TCC, p. ${E.modalidades.src.printedPage}.`),
    );

    return h('div', { class: 'k08' }, head, h('div', { class: 'k08__top' }, photos, counts), h('div', { class: 'k08__bottom' }, roteiro, facts));
  },
};
