/**
 * Defesa · slide 08: Exposição e aquisição (estado único; une os slides 08 e 09 da versão completa).
 * Parte IV: Resultados. Tema escuro.
 *
 * Exposição: Figura 19 (TCC, p. 49; fotografias de Ligia Dias Calsavara Silva, Silva et al., 2026, p. 9),
 * exibida sem ampliação; nome, programa, UFPR e cerca de 100 m² (exposicao.*, p. 92).
 * Aquisição definitiva: Figura 22 (Insta360 X5 no tripé, p. 54); 270 tomadas → 540 imagens fisheye
 * (duas por tomada; não são 540 posições, p. 53); esquema das duas passagens (≈ 1,70 m e ≈ 1,00 m;
 * intervalo ≈ 1,50 m na primeira, p. 53), desenhado para a apresentação; 1/160 s · ISO 100 · 5200 K
 * (p. 53); 211 fotografias de detalhe com o Galaxy S25, complementares (modelagem e avaliação
 * documental), fora do conjunto de entrada da reconstrução (p. 53–54).
 * Roteiro institucional: menção breve com a capa (CC BY-NC-ND 4.0) e o uso no planejamento (p. 49).
 *
 * Saem da tela (versão completa, slides 08–09; apêndice A2; notas): implantação e modalidades,
 * 27 módulos, as duas necessidades (registro espacial × inspeção individual), Figuras 52 e 53,
 * especificações INSP/DNG e de resolução, justificativa dos ajustes e o ensaio preliminar (Figura 51).
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { s } from '../components/gs-diagrams.js';

const F19 = figure(19);
const F22 = figure(22);
const E = Object.fromEntries(['nome', 'area', 'roteiro-licenca'].map((k) => [k, rd(`exposicao.${k}`)]));
const A = Object.fromEntries(['camera', 'exposicao-manual', 'altura-1', 'altura-2', 'tomadas', 'fisheye', 'complementares'].map((k) => [k, rd(`aquisicao.${k}`)]));
const M = Object.fromEntries(['roteiro-planejar', 'entrada-reconstrucao'].map((k) => [k, rd(`metodo.${k}`)]));

const num = (item, re) => {
  const m = item.value.match(re);
  if (!m) throw new Error(`Valor não encontrado em ${item.id}: ${re}`);
  return m[1];
};
const [NAME, PROGRAM] = E.nome.value.split(' \u2014 '); // separador do research-data (travessão)
const AREA = E.area.value; // "cerca de 100 m²"
const H1 = num(A['altura-1'], /cerca de ([\d,]+ m)/);
const STEP1 = num(A['altura-1'], /intervalo aproximado de ([\d,]+ m)/);
const H2 = num(A['altura-2'], /aproximadamente ([\d,]+ m)/);
const N_TOMADAS = num(A.tomadas, /^(\d+) tomadas/);
const N_FISHEYE = num(A.fisheye, /^(\d+) imagens/);
const N_S25 = num(A.complementares, /^(\d+) fotografias/);
const [EXP_T, EXP_ISO, EXP_WB] = A['exposicao-manual'].value.split(' · ');
const WB = EXP_WB.replace(/^balanço de branco /, '');
if (!/^(\d+) imagens fisheye \(duas por tomada\)/.test(A.fisheye.value)) throw new Error('aquisicao.fisheye: redação inesperada');
const COVER = { src: 'assets/roteiro/roteiro-capa.jpg', w: 745, h: 1053 };

/** Esquema das duas passagens (alturas proporcionais aos valores aproximados do TCC; sem escala de planta). */
function passesSvg() {
  const W = 600;
  const Hh = 206;
  const floor = 170;
  const k = 70; // px por metro
  const m = (v) => Number(String(v).replace(',', '.').replace(' m', ''));
  const y1 = floor - m(H1) * k;
  const y2 = floor - m(H2) * k;
  const xA = 168;
  const xB = xA + m(STEP1) * k;
  const xC = 436;
  const svg = s('svg', {
    class: 'd08__passes',
    viewBox: `0 0 ${W} ${Hh}`,
    width: W,
    height: Hh,
    role: 'img',
    'aria-label': `Esquema: primeira passagem com a câmera a cerca de ${H1} do piso e intervalo de cerca de ${STEP1} entre pontos; segunda passagem a cerca de ${H2}`,
  });
  const tripod = (x, y, cls) => {
    const g = s('g', { class: `d08__tripod ${cls}` });
    g.append(s('line', { x1: x, y1: y + 14, x2: x, y2: floor - 30 }));
    g.append(s('path', { d: `M${x - 20} ${floor} L${x} ${floor - 30} L${x + 20} ${floor}` }));
    g.append(s('rect', { x: x - 7, y: y - 14, width: 14, height: 28, rx: 3, class: 'd08__cam' }));
    g.append(s('circle', { cx: x, cy: y - 5, r: 3.2, class: 'd08__lens' }));
    return g;
  };
  svg.append(s('line', { x1: 8, y1: floor, x2: W - 8, y2: floor, class: 'd08__floor' }));
  const vdim = (x, y, label, anchor = 'end') => {
    const g = s('g', { class: 'd08__dim' });
    g.append(s('line', { x1: x, y1: floor, x2: x, y2: y }));
    g.append(s('line', { x1: x - 6, y1: y, x2: x + 6, y2: y }));
    g.append(s('text', { x: anchor === 'end' ? x - 12 : x + 12, y: (floor + y) / 2 + 7, 'text-anchor': anchor }, `≈ ${label}`));
    return g;
  };
  svg.append(vdim(112, y1, H1));
  svg.append(vdim(500, y2, H2, 'start'));
  const hy = y1 - 30;
  const hd = s('g', { class: 'd08__dim' });
  hd.append(s('line', { x1: xA, y1: hy, x2: xB, y2: hy }));
  hd.append(s('line', { x1: xA, y1: hy - 6, x2: xA, y2: hy + 6 }));
  hd.append(s('line', { x1: xB, y1: hy - 6, x2: xB, y2: hy + 6 }));
  hd.append(s('text', { x: (xA + xB) / 2, y: hy - 12, 'text-anchor': 'middle' }, `≈ ${STEP1} entre pontos`));
  svg.append(hd);
  svg.append(tripod(xA, y1, 'd08__tripod--1'));
  svg.append(tripod(xB, y1, 'd08__tripod--1'));
  svg.append(tripod(xC, y2, 'd08__tripod--2'));
  svg.append(s('text', { x: (xA + xB) / 2, y: floor + 28, 'text-anchor': 'middle', class: 'd08__pass' }, '1ª passagem'));
  svg.append(s('text', { x: xC, y: floor + 28, 'text-anchor': 'middle', class: 'd08__pass' }, '2ª passagem'));
  return svg;
}

const sized = (fig, w, hgt) => {
  const fr = fig.querySelector('.afig__frame');
  fr.style.width = `${w}px`;
  fr.style.height = `${hgt}px`;
  return fig;
};

export default {
  status: 'final',
  steps: 0,
  preload: [F19.file, F22.file, COVER.src],
  render() {
    const head = h(
      'header',
      { class: 'd08__head' },
      h('p', { class: 't-label d08__kicker' }, 'Exposição-caso e aquisição'),
      h('h2', { class: 'd08__title' }, NAME),
      h(
        'p',
        { class: 'd08__program' },
        PROGRAM.replace(/\s*\(UFPR\)$/, ''),
        h('span', { class: 'd08__sep', 'aria-hidden': 'true' }, '·'),
        'UFPR',
        h('span', { class: 'd08__sep', 'aria-hidden': 'true' }, '·'),
        h('strong', {}, AREA),
      ),
    );

    // Figura 19: 1230 px nativos → 1040 px (sem ampliação)
    const W19 = 1040;
    const H19 = Math.round((F19.height / F19.width) * W19);
    const photo = h(
      'div',
      { class: 'd08__photo' },
      sized(
        academicFigure({ n: 19, showCaption: false, className: 'd08__fig19', alt: 'Duas vistas da Exposição Didática de Solos: à esquerda, passagens entre suportes sob a luz das janelas; à direita, bancadas com recipientes, amostras e maquetes diante de painéis' }),
        W19,
        H19,
      ),
      h('p', { class: 'd08__cap' }, `Figura 19 (TCC, p. ${F19.printedPage}). Fotografias de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9).`),
    );

    // Figura 22: 413 × 734 px nativos → mesma altura da Figura 19 (sem ampliação)
    const W22 = Math.round((F22.width / F22.height) * H19);
    const camera = h(
      'div',
      { class: 'd08__camera', style: { width: `${W22}px` } },
      sized(academicFigure({ n: 22, showCaption: false, className: 'd08__fig22', alt: 'Câmera Insta360 X5 em tripé entre recipientes expositivos, em um ponto do levantamento' }), W22, H19),
      h('p', { class: 'd08__cap' }, `Figura 22 (TCC, p. ${F22.printedPage}). Registro de campo da pesquisa (2026).`),
    );

    const counts = h(
      'section',
      { class: 'd08__counts', 'aria-label': 'Aquisição definitiva' },
      h('p', { class: 'd08__k d08__k--on' }, `${A.camera.value} · aquisição definitiva`),
      h('p', { class: 'd08__row' }, h('span', { class: 'd08__big t-num' }, N_TOMADAS), h('span', { class: 'd08__lbl' }, 'tomadas panorâmicas')),
      h('p', { class: 'd08__x' }, '× 2 lentes'),
      h('p', { class: 'd08__row' }, h('span', { class: 'd08__big t-num' }, N_FISHEYE), h('span', { class: 'd08__lbl' }, 'imagens fisheye')),
      h('p', { class: 'd08__note' }, 'Cada tomada origina duas imagens: não são 540 posições de captura.'),
      h('p', { class: 'd08__src' }, `TCC, p. ${A.fisheye.src.printedPage}.`),
    );

    const passes = h(
      'section',
      { class: 'd08__passes-box' },
      h('p', { class: 'd08__k' }, 'Duas alturas'),
      passesSvg(),
      h('p', { class: 'd08__src' }, `Esquema elaborado para esta apresentação; medidas aproximadas do TCC (p. ${A['altura-1'].src.printedPage}).`),
    );

    const settings = h(
      'section',
      { class: 'd08__mid-col' },
      h('p', { class: 'd08__k' }, 'Ajustes manuais fixos'),
      h('p', { class: 'd08__vals t-num', 'aria-label': `exposição ${EXP_T}, sensibilidade ${EXP_ISO}, balanço de branco ${WB}` }, `${EXP_T} · ${EXP_ISO} · ${WB}`),
      h(
        'div',
        { class: 'd08__s25' },
        h('p', { class: 'd08__row' }, h('span', { class: 'd08__mid t-num' }, N_S25), h('span', { class: 'd08__lbl' }, 'fotografias de detalhe · Galaxy S25')),
        h('p', { class: 'd08__note' }, 'Complementares (modelagem e avaliação documental); fora do treinamento da reconstrução.'),
      ),
      h('p', { class: 'd08__src' }, `TCC, p. ${A['exposicao-manual'].src.printedPage}–${M['entrada-reconstrucao'].src.printedPage} e ${A.complementares.src.printedPage}.`),
    );

    const roteiro = h(
      'section',
      { class: 'd08__roteiro' },
      h('figure', { class: 'd08__cover' }, h('img', { src: COVER.src, width: COVER.w, height: COVER.h, alt: 'Capa do roteiro institucional Exposição Didática de Solos: roteiro da visita autoguiada, 2ª edição' })),
      h(
        'div',
        { class: 'd08__rt' },
        h('p', { class: 'd08__k' }, 'Roteiro institucional'),
        h('p', { class: 'd08__rt-txt' }, 'Roteiro e fotografias da equipe da exposição orientaram o planejamento do levantamento.'),
        h('p', { class: 'd08__src' }, `Silva et al. (2026); TCC, p. ${M['roteiro-planejar'].src.printedPage}. `, h('span', { class: 'd08__nw' }, `Capa: ${E['roteiro-licenca'].value}.`)),
      ),
    );

    return h(
      'div',
      { class: 'd08' },
      head,
      h('div', { class: 'd08__top' }, photo, camera, counts),
      h('div', { class: 'd08__bottom' }, passes, settings, roteiro),
      refsLine(['silva2026', 'insta360sd', 'samsungsd', 'barberoalvarez2023'], { className: 'd08__refs' }),
    );
  },
};
