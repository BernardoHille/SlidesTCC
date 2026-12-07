/**
 * Apresentação definitiva · slide 06: Exposição Didática de Solos e aquisição (estado único, 45 s). Tema escuro.
 * Une os slides 08 e 09 da versão consolidada sobre a composição do slide 07 da versão de 15 min
 * (src/short/f07-aquisicao.js, copiado com o prefixo g06__ e simplificado).
 *
 * Faixa superior, só imagens: Figura 19 (TCC, p. 49; fotografias de Ligia Dias Calsavara Silva, Silva et al., 2026,
 * p. 9) e Figura 22 (Insta360 X5 no tripé, p. 54), na mesma altura e sem ampliação, e a capa do roteiro
 * institucional (Silva et al., 2026; CC BY-NC-ND 4.0, p. 90).
 * Faixa inferior: esquema das duas alturas (≈ 1,70 m e ≈ 1,00 m; ≈ 1,50 m entre pontos, p. 53; desenhado para a
 * apresentação) e os três indicadores pedidos pelo autor, com as legendas dele: 100 m² (exposicao.area, p. 92),
 * 270 → 540 (270 tomadas, Tabela 6, p. 138; 540 imagens fisheye, duas por tomada, não 540 posições, p. 53) e
 * 211 fotografias complementares (p. 94), que serviram à modelagem e à avaliação documental (p. 53) e ficaram fora
 * da entrada da reconstrução adotada (p. 54). Configuração manual: 1/160 s · ISO 100 · 5200 K (p. 53).
 * Saíram (ficam no material suplementar): frase sobre o papel do roteiro no planejamento, modelo do aparelho das
 * fotografias complementares, linhas "TCC, p. NN" dentro dos blocos, nota do esquema e a chamada para o A02.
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
const M = Object.fromEntries(['complementares-uso', 'entrada-reconstrucao'].map((k) => [k, rd(`metodo.${k}`)]));

const num = (item, re) => {
  const m = item.value.match(re);
  if (!m) throw new Error(`Valor não encontrado em ${item.id}: ${re}`);
  return m[1];
};
const [NAME, PROGRAM] = E.nome.value.split(' — '); // separador do research-data (travessão)
const AREA_N = num(E.area, /^cerca de (\d+)\s*m²$/); // "cerca de 100 m²": o rótulo diz "aproximada"
const H1 = num(A['altura-1'], /cerca de ([\d,]+ m)/);
const STEP1 = num(A['altura-1'], /intervalo aproximado de ([\d,]+ m)/);
const H2 = num(A['altura-2'], /aproximadamente ([\d,]+ m)/);
const N_TOMADAS = num(A.tomadas, /^(\d+) tomadas/);
const N_FISHEYE = num(A.fisheye, /^(\d+) imagens/);
const N_S25 = num(A.complementares, /^(\d+) fotografias/);
const [EXP_T, EXP_ISO, EXP_WB] = A['exposicao-manual'].value.split(' · ');
const WB = EXP_WB.replace(/^balanço de branco /, '');
if (!/^(\d+) imagens fisheye \(duas por tomada\)/.test(A.fisheye.value)) throw new Error('aquisicao.fisheye: redação inesperada');
if (Number(N_FISHEYE) !== 2 * Number(N_TOMADAS)) throw new Error('aquisicao: imagens fisheye ≠ 2 × tomadas');
if (!/serviram à modelagem e à avaliação documental/.test(M['complementares-uso'].value)) throw new Error('metodo.complementares-uso');
if (!/^As fotografias panorâmicas constituíram o conjunto de entrada/.test(M['entrada-reconstrucao'].value)) throw new Error('metodo.entrada-reconstrucao');
const COVER = { src: 'assets/roteiro/roteiro-capa.jpg', w: 745, h: 1053 };

/** Esquema das duas passagens (alturas proporcionais aos valores aproximados do TCC; sem escala de planta). */
function passesSvg() {
  const W = 506;
  const Hh = 210;
  const floor = 176;
  const k = 70; // px por metro
  const m = (v) => Number(String(v).replace(',', '.').replace(' m', ''));
  const y1 = floor - m(H1) * k;
  const y2 = floor - m(H2) * k;
  const xA = 136;
  const xB = xA + m(STEP1) * k;
  const xC = 358;
  const svg = s('svg', {
    class: 'g06__passes',
    viewBox: `0 0 ${W} ${Hh}`,
    width: W,
    height: Hh,
    role: 'img',
    'aria-label': `Esquema: primeira passagem com a câmera a cerca de ${H1} do piso e intervalo de cerca de ${STEP1} entre pontos; segunda passagem a cerca de ${H2}`,
  });
  const tripod = (x, y, cls) => {
    const g = s('g', { class: `g06__tripod ${cls}` });
    g.append(s('line', { x1: x, y1: y + 14, x2: x, y2: floor - 30 }));
    g.append(s('path', { d: `M${x - 20} ${floor} L${x} ${floor - 30} L${x + 20} ${floor}` }));
    g.append(s('rect', { x: x - 7, y: y - 14, width: 14, height: 28, rx: 3, class: 'g06__cam' }));
    g.append(s('circle', { cx: x, cy: y - 5, r: 3.2, class: 'g06__lens' }));
    return g;
  };
  svg.append(s('line', { x1: 8, y1: floor, x2: W - 8, y2: floor, class: 'g06__floor' }));
  const vdim = (x, y, label, anchor = 'end') => {
    const g = s('g', { class: 'g06__dim' });
    g.append(s('line', { x1: x, y1: floor, x2: x, y2: y }));
    g.append(s('line', { x1: x - 6, y1: y, x2: x + 6, y2: y }));
    g.append(s('text', { x: anchor === 'end' ? x - 12 : x + 12, y: (floor + y) / 2 + 7, 'text-anchor': anchor }, `≈ ${label}`));
    return g;
  };
  svg.append(vdim(86, y1, H1));
  svg.append(vdim(410, y2, H2, 'start'));
  const hy = y1 - 30;
  const hd = s('g', { class: 'g06__dim' });
  hd.append(s('line', { x1: xA, y1: hy, x2: xB, y2: hy }));
  hd.append(s('line', { x1: xA, y1: hy - 6, x2: xA, y2: hy + 6 }));
  hd.append(s('line', { x1: xB, y1: hy - 6, x2: xB, y2: hy + 6 }));
  hd.append(s('text', { x: (xA + xB) / 2, y: hy - 12, 'text-anchor': 'middle' }, `≈ ${STEP1} entre pontos`));
  svg.append(hd);
  svg.append(tripod(xA, y1, 'g06__tripod--1'));
  svg.append(tripod(xB, y1, 'g06__tripod--1'));
  svg.append(tripod(xC, y2, 'g06__tripod--2'));
  svg.append(s('text', { x: (xA + xB) / 2, y: floor + 28, 'text-anchor': 'middle', class: 'g06__pass' }, '1ª passagem'));
  svg.append(s('text', { x: xC, y: floor + 28, 'text-anchor': 'middle', class: 'g06__pass' }, '2ª passagem'));
  return svg;
}

const sized = (fig, w, hgt) => {
  const fr = fig.querySelector('.afig__frame');
  fr.style.width = `${w}px`;
  fr.style.height = `${hgt}px`;
  return fig;
};

/* fotografias do topo: mesma altura, sem ampliação (Figura 19: 1230 × 458 px; Figura 22: 413 × 734 px) */
const H_TOP = 428;
const W19 = Math.round((F19.width / F19.height) * H_TOP); // 1149 px · 0,93× (na versão de 15 min: 1128 px)
const W22 = Math.round((F22.width / F22.height) * H_TOP); // 241 px · 0,58×
const W_COVER = 230; // capa do roteiro: 230 × 325 px · 0,31×
if (W19 > F19.width || H_TOP > F22.height || W_COVER > COVER.w) throw new Error('g06: fotografia ampliada');

export default {
  status: 'final',
  steps: 0,
  preload: [F19.file, F22.file, COVER.src],
  render() {
    const head = h(
      'header',
      { class: 'g06__head' },
      h('p', { class: 't-label g06__kicker' }, 'Exposição-caso e aquisição'),
      h('h2', { class: 'g06__title' }, NAME),
      h('p', { class: 'g06__program' }, PROGRAM.replace(/\s*\(UFPR\)$/, ''), h('span', { class: 'g06__sep', 'aria-hidden': 'true' }, '·'), 'UFPR'),
    );

    const photos = h(
      'div',
      { class: 'g06__photos' },
      h(
        'div',
        { class: 'g06__row-ph' },
        sized(
          academicFigure({ n: 19, showCaption: false, className: 'g06__fig19', alt: 'Duas vistas da Exposição Didática de Solos: à esquerda, passagens entre suportes sob a luz das janelas; à direita, bancadas com recipientes, amostras e maquetes diante de painéis' }),
          W19,
          H_TOP,
        ),
        sized(academicFigure({ n: 22, showCaption: false, className: 'g06__fig22', alt: 'Câmera Insta360 X5 em tripé entre recipientes expositivos, em um ponto do levantamento' }), W22, H_TOP),
      ),
      h(
        'p',
        { class: 'g06__src' },
        `Figura 19 (TCC, p. ${F19.printedPage}): fotografias de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9). `,
        `Figura 22 (TCC, p. ${F22.printedPage}): ${A.camera.value} em um ponto de captura.`,
      ),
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
      h('p', { class: 'g06__src' }, 'Silva et al. (2026). ', h('span', { class: 'g06__nw' }, `Capa: ${E['roteiro-licenca'].value}.`)),
    );

    const passes = h('section', { class: 'g06__passes-box' }, h('p', { class: 'g06__k' }, `${A.camera.value} · duas alturas de captura`), passesSvg());

    const indicators = h(
      'section',
      { class: 'g06__inds', 'aria-label': 'Indicadores da exposição e da aquisição' },
      h(
        'div',
        { class: 'g06__ind g06__ind--area' },
        h('p', { class: 'g06__big t-num' }, AREA_N, h('span', { class: 'g06__unit' }, 'm²')),
        h('p', { class: 'g06__lbl' }, 'Área aproximada da exposição'),
      ),
      h(
        'div',
        { class: 'g06__ind g06__ind--takes' },
        h(
          'p',
          { class: 'g06__big t-num', 'aria-label': `${N_TOMADAS} tomadas panorâmicas, ${N_FISHEYE} imagens fisheye` },
          N_TOMADAS,
          h('span', { class: 'g06__arrow', 'aria-hidden': 'true' }, '→'),
          N_FISHEYE,
        ),
        h('p', { class: 'g06__lbl' }, 'Tomadas panorâmicas convertidas em imagens fisheye'),
        h('p', { class: 'g06__note' }, 'duas imagens por tomada'),
      ),
      h(
        'div',
        { class: 'g06__ind g06__ind--s25' },
        h('p', { class: 'g06__big t-num' }, N_S25),
        h('p', { class: 'g06__lbl' }, 'Fotografias complementares'),
        h('p', { class: 'g06__note' }, 'modelagem e avaliação; fora do treinamento selecionado'),
      ),
      h(
        'div',
        { class: 'g06__set' },
        h('p', { class: 'g06__k' }, 'Configuração manual'),
        h('p', { class: 'g06__vals t-num', 'aria-label': `exposição ${EXP_T}, sensibilidade ${EXP_ISO}, balanço de branco ${WB}` }, `${EXP_T} · ${EXP_ISO} · ${WB}`),
      ),
    );

    return h(
      'div',
      { class: 'g06' },
      head,
      h('div', { class: 'g06__top' }, photos, roteiro),
      h('div', { class: 'g06__bottom' }, passes, indicators),
      refsLine(['silva2026', 'insta360sd', 'barberoalvarez2023'], { className: 'g06__refs' }),
    );
  },
};
