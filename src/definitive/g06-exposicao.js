/**
 * Apresentação definitiva · slide 06: Exposição Didática de Solos (estado único, 20 s). Tema escuro.
 * Metade "exposição-caso" do antigo slide combinado (exposição + aquisição), dividido a pedido do autor
 * ("muito apertado"); a aquisição ficou no slide 07 (src/definitive/g07-aquisicao.js).
 *
 * Elemento dominante: Figura 19 (TCC, p. 49; fotografias de Ligia Dias Calsavara Silva, Silva et al., 2026, p. 9)
 * no tamanho do arquivo (1230 × 458 px, 1,0×). Abaixo dela, dois indicadores da montagem (§4.1, p. 92): cerca de
 * 100 m² (exposicao.area) e 27 módulos (exposicao.modulos, como no slide 08 da versão consolidada). À direita, a
 * capa do roteiro institucional (Silva et al., 2026; CC BY-NC-ND 4.0, p. 90).
 * Ficam no material suplementar: implantação, modalidades do roteiro e o papel do roteiro na pesquisa.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';

const F19 = figure(19);
const E = Object.fromEntries(['nome', 'area', 'modulos', 'roteiro-licenca'].map((k) => [k, rd(`exposicao.${k}`)]));

const num = (item, re) => {
  const m = item.value.match(re);
  if (!m) throw new Error(`Valor não encontrado em ${item.id}: ${re}`);
  return m[1];
};
const [NAME, PROGRAM] = E.nome.value.split(' — '); // separador do research-data (travessão)
if (!NAME || !PROGRAM) throw new Error('exposicao.nome: redação inesperada');
const AREA_N = num(E.area, /^cerca de (\d+)\s*m²$/); // "cerca de 100 m²": o rótulo diz "aproximada"
const MOD_N = num(E.modulos, /^(\d+) módulos/);
if (!/^fotografias de Ligia Dias Calsavara Silva \(Silva et al\., 2026, p\. 9\)\.$/.test(F19.source)) throw new Error('Figura 19: crédito das fotografias mudou');
if (E['roteiro-licenca'].value !== 'CC BY-NC-ND 4.0') throw new Error('exposicao.roteiro-licenca mudou');
const COVER = { src: 'assets/roteiro/roteiro-capa.jpg', w: 745, h: 1053 };

/* Figura 19 no tamanho do arquivo (1230 × 458 px): a maior possível sem ampliação */
const W19 = F19.width;
const H19 = F19.height;
const W_COVER = 390; // capa do roteiro: 390 × 551 px · 0,52×
if (W_COVER > COVER.w) throw new Error('g06: capa ampliada');

export default {
  status: 'final',
  steps: 0,
  preload: [F19.file, COVER.src],
  render() {
    const head = h(
      'header',
      { class: 'g06__head' },
      h('p', { class: 't-label g06__kicker' }, 'Exposição-caso'),
      h('h2', { class: 'g06__title' }, NAME),
      h('p', { class: 'g06__program' }, PROGRAM.replace(/\s*\(UFPR\)$/, ''), h('span', { class: 'g06__sep', 'aria-hidden': 'true' }, '·'), 'UFPR'),
    );

    const fig19 = academicFigure({ n: 19, showCaption: false, className: 'g06__fig19', alt: 'Duas vistas da Exposição Didática de Solos: à esquerda, passagens entre suportes sob a luz das janelas; à direita, bancadas com recipientes, amostras e maquetes diante de painéis' });
    const fr19 = fig19.querySelector('.afig__frame');
    fr19.style.width = `${W19}px`;
    fr19.style.height = `${H19}px`;

    const indicators = h(
      'section',
      { class: 'g06__inds', 'aria-label': 'Indicadores da exposição' },
      h(
        'div',
        { class: 'g06__ind' },
        h('p', { class: 'g06__big t-num' }, AREA_N, h('span', { class: 'g06__unit' }, 'm²')),
        h('p', { class: 'g06__lbl' }, 'Área aproximada da exposição'),
      ),
      h('div', { class: 'g06__ind g06__ind--mod' }, h('p', { class: 'g06__big t-num' }, MOD_N), h('p', { class: 'g06__lbl' }, 'Módulos reunidos na montagem')),
    );

    const photos = h(
      'div',
      { class: 'g06__photos', style: { width: `${W19}px` } },
      fig19,
      h('p', { class: 'g06__src' }, `Figura 19 (TCC, p. ${F19.printedPage}): fotografias de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9).`),
      indicators,
    );

    const roteiro = h(
      'section',
      { class: 'g06__roteiro', style: { width: `${W_COVER}px` } },
      h(
        'figure',
        { class: 'g06__cover' },
        h('img', { src: COVER.src, width: COVER.w, height: COVER.h, alt: 'Capa do roteiro institucional Exposição Didática de Solos: roteiro da visita autoguiada, 2ª edição' }),
      ),
      h('p', { class: 'g06__k' }, 'Roteiro institucional'),
      h('p', { class: 'g06__src' }, `Silva et al. (2026). Capa: ${E['roteiro-licenca'].value}.`),
    );

    return h('div', { class: 'g06' }, head, h('div', { class: 'g06__body' }, photos, roteiro), refsLine(['silva2026'], { className: 'g06__refs' }));
  },
};
