/**
 * Apresentação definitiva · slide 07: Aquisição das imagens (estado único, 25 s). Tema escuro.
 * Metade "aquisição" do antigo slide combinado (exposição + aquisição), dividido a pedido do autor
 * ("muito apertado"); a exposição-caso ficou no slide 06 (src/definitive/g06-exposicao.js).
 *
 * Elemento dominante: 270 → 540 (270 tomadas, Tabela 6, p. 138; 540 imagens fisheye, duas por tomada, não 540
 * posições, p. 53), ilustrado pela Figura 52 (as duas imagens fisheye de uma mesma tomada, p. 95), mostrada em duas
 * janelas, uma por lente, sem alterar pixels.
 * À esquerda, a Figura 22 (Insta360 X5 no tripé, p. 54). À direita, o esquema das duas alturas (≈ 1,70 m e
 * ≈ 1,00 m; ≈ 1,50 m entre pontos, p. 53; desenhado para a apresentação), a configuração manual
 * 1/160 s · ISO 100 · 5200 K (p. 53) e as 211 fotografias complementares (p. 94), que serviram à modelagem e à
 * avaliação documental (p. 53) e ficaram fora da entrada da reconstrução adotada (p. 54).
 * Ficam no material suplementar: cobertura obtida (Figura 53), formato INSP/DNG, modelo do aparelho das
 * fotografias complementares e o ensaio com exposição automática.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { figCrop } from '../components/figcrop.js';
import { s } from '../components/gs-diagrams.js';

const F22 = figure(22);
const F52 = figure(52);
const A = Object.fromEntries(['camera', 'exposicao-manual', 'altura-1', 'altura-2', 'tomadas', 'fisheye', 'complementares'].map((k) => [k, rd(`aquisicao.${k}`)]));
const M = Object.fromEntries(['camera-desc', 'complementares-uso', 'entrada-reconstrucao'].map((k) => [k, rd(`metodo.${k}`)]));

const num = (item, re) => {
  const m = item.value.match(re);
  if (!m) throw new Error(`Valor não encontrado em ${item.id}: ${re}`);
  return m[1];
};
const H1 = num(A['altura-1'], /cerca de ([\d,]+ m)/);
const STEP1 = num(A['altura-1'], /intervalo aproximado de ([\d,]+ m)/);
const H2 = num(A['altura-2'], /aproximadamente ([\d,]+ m)/);
const N_TOMADAS = num(A.tomadas, /^(\d+) tomadas/);
const N_FISHEYE = num(A.fisheye, /^(\d+) imagens/);
const N_S25 = num(A.complementares, /^(\d+) fotografias/);
const [EXP_T, EXP_ISO, EXP_WB] = A['exposicao-manual'].value.split(' · ');
if (!EXP_T || !EXP_ISO || !/^balanço de branco /.test(EXP_WB || '')) throw new Error('aquisicao.exposicao-manual: redação inesperada');
const WB = EXP_WB.replace(/^balanço de branco /, '');
const CAM_DESC = num(M['camera-desc'], /^(câmera panorâmica de consumo)\b/);
if (!/^(\d+) imagens fisheye \(duas por tomada\)/.test(A.fisheye.value)) throw new Error('aquisicao.fisheye: redação inesperada');
if (Number(N_FISHEYE) !== 2 * Number(N_TOMADAS)) throw new Error('aquisicao: imagens fisheye ≠ 2 × tomadas');
if (!/serviram à modelagem e à avaliação documental/.test(M['complementares-uso'].value)) throw new Error('metodo.complementares-uso');
if (!/^As fotografias panorâmicas constituíram o conjunto de entrada/.test(M['entrada-reconstrucao'].value)) throw new Error('metodo.entrada-reconstrucao');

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
    class: 'g07__passes',
    viewBox: `0 0 ${W} ${Hh}`,
    width: W,
    height: Hh,
    role: 'img',
    'aria-label': `Esquema: primeira passagem com a câmera a cerca de ${H1} do piso e intervalo de cerca de ${STEP1} entre pontos; segunda passagem a cerca de ${H2}`,
  });
  const tripod = (x, y, cls) => {
    const g = s('g', { class: `g07__tripod ${cls}` });
    g.append(s('line', { x1: x, y1: y + 14, x2: x, y2: floor - 30 }));
    g.append(s('path', { d: `M${x - 20} ${floor} L${x} ${floor - 30} L${x + 20} ${floor}` }));
    g.append(s('rect', { x: x - 7, y: y - 14, width: 14, height: 28, rx: 3, class: 'g07__cam-body' }));
    g.append(s('circle', { cx: x, cy: y - 5, r: 3.2, class: 'g07__lens' }));
    return g;
  };
  svg.append(s('line', { x1: 8, y1: floor, x2: W - 8, y2: floor, class: 'g07__floor' }));
  const vdim = (x, y, label, anchor = 'end') => {
    const g = s('g', { class: 'g07__dim' });
    g.append(s('line', { x1: x, y1: floor, x2: x, y2: y }));
    g.append(s('line', { x1: x - 6, y1: y, x2: x + 6, y2: y }));
    g.append(s('text', { x: anchor === 'end' ? x - 12 : x + 12, y: (floor + y) / 2 + 7, 'text-anchor': anchor }, `≈ ${label}`));
    return g;
  };
  svg.append(vdim(86, y1, H1));
  svg.append(vdim(410, y2, H2, 'start'));
  const hy = y1 - 30;
  const hd = s('g', { class: 'g07__dim' });
  hd.append(s('line', { x1: xA, y1: hy, x2: xB, y2: hy }));
  hd.append(s('line', { x1: xA, y1: hy - 6, x2: xA, y2: hy + 6 }));
  hd.append(s('line', { x1: xB, y1: hy - 6, x2: xB, y2: hy + 6 }));
  hd.append(s('text', { x: (xA + xB) / 2, y: hy - 12, 'text-anchor': 'middle' }, `≈ ${STEP1} entre pontos`));
  svg.append(hd);
  svg.append(tripod(xA, y1, 'g07__tripod--1'));
  svg.append(tripod(xB, y1, 'g07__tripod--1'));
  svg.append(tripod(xC, y2, 'g07__tripod--2'));
  svg.append(s('text', { x: (xA + xB) / 2, y: floor + 28, 'text-anchor': 'middle', class: 'g07__pass' }, '1ª passagem'));
  svg.append(s('text', { x: xC, y: floor + 28, 'text-anchor': 'middle', class: 'g07__pass' }, '2ª passagem'));
  return svg;
}

/* Figura 22 (413 × 734 px) a 0,87×; a altura dela define a faixa de conteúdo */
const H_BODY = 640;
const W22 = Math.round((F22.width / F22.height) * H_BODY); // 360 px
/* Figura 52 (1238 × 582 px): uma janela por lente (as imagens ocupam x 40–569 e 668–1197, y 0–529; a janela de
   526 × 526 px deixa de fora a borda clara de transição e os rótulos "(a) Lente cam0" e "(b) Lente cam1"),
   lado a lado, a 0,59× */
const LENS = 526;
const LENS_RECTS = [
  [42, 2, LENS, LENS],
  [670, 2, LENS, LENS],
];
const LENS_GAP = 20;
const W_MAIN = 640;
const K52 = (W_MAIN - LENS_GAP) / 2 / LENS; // 310 px por lente
if (H_BODY > F22.height || K52 > 1) throw new Error('g07: fotografia ampliada');
if (F52.width !== 1238 || F52.height !== 582) throw new Error('Figura 52: dimensões mudaram; refazer as janelas por lente');

export default {
  status: 'final',
  steps: 0,
  preload: [F22.file, F52.file],
  render() {
    const head = h(
      'header',
      { class: 'g07__head' },
      h('p', { class: 't-label g07__kicker' }, 'Captura da exposição'),
      h('h2', { class: 'g07__title' }, 'Aquisição das imagens'),
      h('p', { class: 'g07__program' }, A.camera.value, h('span', { class: 'g07__sep', 'aria-hidden': 'true' }, '·'), CAM_DESC),
    );

    const fig22 = academicFigure({ n: 22, showCaption: false, className: 'g07__fig22', alt: 'Câmera Insta360 X5 em tripé entre recipientes expositivos, em um ponto do levantamento' });
    const fr22 = fig22.querySelector('.afig__frame');
    fr22.style.width = `${W22}px`;
    fr22.style.height = `${H_BODY}px`;
    const camera = h(
      'section',
      { class: 'g07__camera', style: { width: `${W22}px` } },
      fig22,
      h('p', { class: 'g07__src' }, `Figura 22 (TCC, p. ${F22.printedPage}): ${A.camera.value} em um ponto de captura.`),
    );

    const main = h(
      'section',
      { class: 'g07__main', style: { width: `${W_MAIN}px` } },
      h(
        'div',
        { class: 'g07__takes' },
        h(
          'p',
          { class: 'g07__hero t-num', 'aria-label': `${N_TOMADAS} tomadas panorâmicas, ${N_FISHEYE} imagens fisheye` },
          N_TOMADAS,
          h('span', { class: 'g07__arrow', 'aria-hidden': 'true' }, '→'),
          N_FISHEYE,
        ),
        h('p', { class: 'g07__lbl g07__lbl--hero' }, 'Tomadas panorâmicas convertidas em imagens fisheye'),
        h('p', { class: 'g07__note g07__note--hero' }, 'duas imagens por tomada'),
      ),
      h(
        'div',
        { class: 'g07__pair', style: { gap: `${LENS_GAP}px` } },
        figCrop({ n: 52, rect: LENS_RECTS[0], scale: K52, className: 'g07__lens-img', alt: 'Imagem circular fisheye de uma tomada: lente voltada para a entrada da sala' }),
        figCrop({ n: 52, rect: LENS_RECTS[1], scale: K52, className: 'g07__lens-img', alt: 'Imagem circular fisheye da mesma tomada: lente voltada para o interior da sala' }),
      ),
      h('p', { class: 'g07__src' }, `Figura 52 (TCC, p. ${F52.printedPage}): as duas imagens fisheye de uma mesma tomada.`),
    );

    const side = h(
      'section',
      { class: 'g07__side', style: { height: `${H_BODY}px` } },
      h('div', { class: 'g07__passes-box' }, h('p', { class: 'g07__k' }, 'Duas alturas de captura'), passesSvg()),
      h(
        'div',
        { class: 'g07__set' },
        h('p', { class: 'g07__k' }, 'Configuração manual'),
        h('p', { class: 'g07__vals t-num', 'aria-label': `exposição ${EXP_T}, sensibilidade ${EXP_ISO}, balanço de branco ${WB}` }, `${EXP_T} · ${EXP_ISO} · ${WB}`),
      ),
      h(
        'div',
        { class: 'g07__s25' },
        h('p', { class: 'g07__big t-num' }, N_S25),
        h('p', { class: 'g07__lbl' }, 'Fotografias complementares'),
        h('p', { class: 'g07__note' }, 'modelagem e avaliação; fora do treinamento selecionado'),
      ),
    );

    return h('div', { class: 'g07' }, head, h('div', { class: 'g07__body' }, camera, main, side), refsLine(['insta360sd', 'barberoalvarez2023'], { className: 'g07__refs' }));
  },
};
