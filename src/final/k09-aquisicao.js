/**
 * Versão consolidada · slide 09: 270 tomadas 360° em duas passagens (estado único). Parte IV: Resultados.
 * Composição da versão completa, estado 0 do slide 09 (A p. 11, src/slides/s09-aquisicao.js, copiado com o
 * prefixo k09__): Figura 22 (Insta360 X5 no tripé, p. 54), esquema das duas passagens (≈ 1,70 m, ≈ 1,00 m e
 * ≈ 1,50 m entre pontos, p. 53; desenhado para a apresentação), cobertura obtida (recorte da Figura 53, p. 96),
 * Figura 52 (duas imagens fisheye de uma tomada, p. 95), 270 tomadas → 540 imagens fisheye (não são 540
 * posições, p. 53) e 211 fotografias do Galaxy S25 (p. 94), que não integraram a entrada da reconstrução (p. 54).
 * Sai o trilho de estados (slide de estado único) e o estado 1 (texto sobre exposição automática e manual e o
 * ensaio preliminar, Figura 51), que fica no material suplementar.
 * Única adição, pedida pelo autor: os ajustes manuais 1/160 s · ISO 100 · 5200 K (aquisicao.exposicao-manual,
 * p. 53; A p. 12 e B p. 7), em área de destaque com os números em fonte de exibição, como os demais indicadores.
 * Referências da linha de fonte (Insta360, Samsung, Barbero-Álvarez et al.) vêm do B p. 7, onde a aquisição
 * ficava junto da exposição-caso; o TCC as cita nos mesmos trechos (p. 53).
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { figCrop } from '../components/figcrop.js';
import { s } from '../components/gs-diagrams.js';

const A = Object.fromEntries(['camera', 'insp', 'exposicao-manual', 'altura-1', 'altura-2', 'tomadas', 'fisheye', 'complementares', 'complementares-dim'].map((k) => [k, rd(`aquisicao.${k}`)]));
const M = Object.fromEntries(['camera-desc', 'tomadas-proximas', 'complementares-uso', 'entrada-reconstrucao'].map((k) => [k, rd(`metodo.${k}`)]));
const F = Object.fromEntries([22, 52, 53].map((n) => [n, figure(n)]));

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
const INSP = num(A.insp, /^INSP de ([\d.]+ × [\d.]+ pixels)/);
const [EXP_T, EXP_ISO, EXP_WB] = A['exposicao-manual'].value.split(' · ');
const WB = EXP_WB.replace(/^balanço de branco /, '');
if (!/^As fotografias panorâmicas constituíram o conjunto de entrada/.test(M['entrada-reconstrucao'].value)) throw new Error('metodo.entrada-reconstrucao');

/** Esquema das duas passagens (alturas proporcionais aos valores aproximados do TCC). Igual ao s09. */
function passesSvg() {
  const W = 560;
  const Hh = 270;
  const floor = 236;
  const k = 92; // px por metro
  const m = (v) => Number(String(v).replace(',', '.').replace(' m', ''));
  const y1 = floor - m(H1) * k;
  const y2 = floor - m(H2) * k;
  const xA = 120;
  const xB = xA + m(STEP1) * k;
  const xC = 420;
  const svg = s('svg', { class: 'k09__passes', viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, role: 'img', 'aria-label': `Esquema: primeira passagem com a câmera a cerca de ${H1} do piso e intervalo de cerca de ${STEP1} entre pontos; segunda passagem a cerca de ${H2}` });
  const tripod = (x, y, cls) => {
    const g = s('g', { class: `k09__tripod ${cls}` });
    g.append(s('line', { x1: x, y1: y + 16, x2: x, y2: floor - 34 }));
    g.append(s('path', { d: `M${x - 22} ${floor} L${x} ${floor - 34} L${x + 22} ${floor}` }));
    g.append(s('rect', { x: x - 7, y: y - 16, width: 14, height: 32, rx: 3, class: 'k09__cam' }));
    g.append(s('circle', { cx: x, cy: y - 6, r: 3.2, class: 'k09__lens' }));
    return g;
  };
  svg.append(s('line', { x1: 16, y1: floor, x2: W - 16, y2: floor, class: 'k09__floor' }));
  // cotas verticais
  const vdim = (x, y, label, anchor = 'end') => {
    const g = s('g', { class: 'k09__dim' });
    g.append(s('line', { x1: x, y1: floor, x2: x, y2: y }));
    g.append(s('line', { x1: x - 6, y1: y, x2: x + 6, y2: y }));
    g.append(s('text', { x: anchor === 'end' ? x - 12 : x + 12, y: (floor + y) / 2 + 7, 'text-anchor': anchor }, `≈ ${label}`));
    return g;
  };
  svg.append(vdim(64, y1, H1));
  svg.append(vdim(500, y2, H2, 'start'));
  // cota horizontal entre pontos da primeira passagem
  const hy = y1 - 40;
  const hd = s('g', { class: 'k09__dim' });
  hd.append(s('line', { x1: xA, y1: hy, x2: xB, y2: hy }));
  hd.append(s('line', { x1: xA, y1: hy - 6, x2: xA, y2: hy + 6 }));
  hd.append(s('line', { x1: xB, y1: hy - 6, x2: xB, y2: hy + 6 }));
  hd.append(s('text', { x: (xA + xB) / 2, y: hy - 12, 'text-anchor': 'middle' }, `≈ ${STEP1} entre pontos`));
  svg.append(hd);
  svg.append(tripod(xA, y1, 'k09__tripod--1'));
  svg.append(tripod(xB, y1, 'k09__tripod--1'));
  svg.append(tripod(xC, y2, 'k09__tripod--2'));
  svg.append(s('text', { x: (xA + xB) / 2, y: floor + 28, 'text-anchor': 'middle', class: 'k09__pass' }, '1ª passagem'));
  svg.append(s('text', { x: xC, y: floor + 28, 'text-anchor': 'middle', class: 'k09__pass' }, '2ª passagem'));
  return svg;
}

export default {
  status: 'final',
  steps: 0,
  preload: Object.values(F).map((f) => f.file),
  render() {
    const head = h('header', { class: 'k09__head' }, h('h2', { class: 'k09__title' }, `${N_TOMADAS} tomadas 360° em duas passagens`));

    // câmera no ponto
    const camH = 600;
    const cam = h(
      'section',
      { class: 'k09__camera' },
      h('p', { class: 'k09__k' }, A.camera.value),
      academicFigure({ n: 22, showCaption: false, className: 'k09__fig22', alt: 'Câmera Insta360 X5 em tripé entre recipientes expositivos, em um ponto do levantamento' }),
      h('p', { class: 'k09__cap' }, `${M['camera-desc'].value.charAt(0).toUpperCase()}${M['camera-desc'].value.slice(1)}, em tripé. Figura 22 (TCC, p. ${F[22].printedPage}). Registro de campo da pesquisa (2026).`),
    );
    const f22 = cam.querySelector('.afig__frame');
    f22.style.height = `${camH}px`;
    f22.style.width = `${Math.round((F[22].width / F[22].height) * camH)}px`;

    // passagens e cobertura
    const passes = h(
      'section',
      { class: 'k09__plan' },
      h('p', { class: 'k09__k' }, 'Duas passagens'),
      passesSvg(),
      h('p', { class: 'k09__note' }, `2ª passagem: mesas, prateleiras e objetos baixos. ${M['tomadas-proximas'].value}`),
      h('p', { class: 'k09__src' }, `Esquema elaborado para esta apresentação com as medidas aproximadas do TCC (p. ${A['altura-1'].src.printedPage}).`),
      h('p', { class: 'k09__k k09__k--gap' }, 'Cobertura obtida'),
      h(
        'div',
        { class: 'k09__cover' },
        // recorte da área da sala na Figura 53 (sem a legenda, reproduzida ao lado), escala 0,7
        figCrop({ n: 53, rect: [200, 16, 500, 428], scale: 0.7, alt: 'Vista superior com os pontos da nuvem esparsa e as posições estimadas das imagens registradas, distribuídas pelos corredores da sala' }),
        h(
          'div',
          { class: 'k09__cover-txt' },
          h('p', {}, h('span', { class: 'k09__dot', style: { background: '#1163b5' } }), 'posições estimadas das imagens registradas'),
          h('p', {}, h('span', { class: 'k09__dot', style: { background: '#adb1b4' } }), 'pontos da nuvem esparsa'),
          h('p', { class: 'k09__src' }, `Vista superior do alinhamento: recorte da Figura 53 (TCC, p. ${F[53].printedPage}). Centros sobrepostos: lentes próximas e passagens em alturas distintas no mesmo plano.`),
        ),
      ),
    );

    const counts = h(
      'section',
      { class: 'k09__counts' },
      h('p', { class: 'k09__k' }, 'Uma tomada, duas imagens fisheye'),
      academicFigure({ n: 52, showCaption: false, className: 'k09__fig52', alt: 'Duas imagens circulares fisheye da mesma tomada: lente cam0 voltada para a entrada e lente cam1 voltada para o interior da sala' }),
      h('p', { class: 'k09__src' }, `Figura 52 (TCC, p. ${F[52].printedPage}). Imagens do levantamento de 28 out. 2026, separadas por lente no Spirula Studio.`),
      h(
        'div',
        { class: 'k09__eq' },
        h('p', {}, h('span', { class: 'k09__big t-num' }, N_TOMADAS), h('span', { class: 'k09__lbl' }, 'tomadas', h('small', {}, `INSP ${INSP.replace(' pixels', ' px')} + DNG`))),
        h('span', { class: 'k09__x', 'aria-hidden': 'true' }, '× 2 lentes →'),
        h('p', {}, h('span', { class: 'k09__big t-num' }, N_FISHEYE), h('span', { class: 'k09__lbl' }, 'imagens fisheye', h('small', {}, 'não são 540 posições'))),
      ),
      // adição da versão consolidada: só os parâmetros (sem a explicação do estado 1 do s09)
      h(
        'div',
        { class: 'k09__set' },
        h('p', { class: 'k09__k' }, 'Ajustes manuais fixos'),
        h(
          'dl',
          { class: 'k09__vals' },
          h('div', {}, h('dt', {}, 'tempo de exposição'), h('dd', { class: 't-num' }, EXP_T)),
          h('div', {}, h('dt', {}, 'sensibilidade'), h('dd', { class: 't-num' }, EXP_ISO)),
          h('div', {}, h('dt', {}, 'balanço de branco'), h('dd', { class: 't-num' }, WB)),
        ),
      ),
      h(
        'div',
        { class: 'k09__s25' },
        h('p', { class: 'k09__s25-h' }, h('span', { class: 't-num' }, N_S25), ` fotografias de detalhe · Galaxy S25 (${A['complementares-dim'].value})`),
        h('p', {}, `${M['complementares-uso'].value.replace(/^Esses registros complementares serviram/, 'Serviram')}. Não integraram a entrada da reconstrução: as panorâmicas constituíram esse conjunto.`),
      ),
      h('p', { class: 'k09__src' }, `TCC, p. ${A['altura-1'].src.printedPage}–${M['entrada-reconstrucao'].src.printedPage}, ${A['complementares-dim'].src.printedPage} e ${A.complementares.src.printedPage}.`),
    );

    return h(
      'div',
      { class: 'k09' },
      head,
      h('div', { class: 'k09__stage' }, cam, h('div', { class: 'k09__main' }, passes, counts)),
      refsLine(['insta360sd', 'barberoalvarez2023', 'samsungsd'], { className: 'k09__refs' }),
    );
  },
};
