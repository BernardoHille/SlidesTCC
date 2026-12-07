/**
 * Slide 09 — Aquisição fotográfica (definitivo, Etapa 3). Parte IV — Resultados (4.2) com §3.3.1–3.3.2.
 *
 * Estados exclusivos (data-step / data-step-until), uma página por estado no PDF:
 *   0 · Equipamento e cobertura — Figura 22 (câmera no ponto), esquema das duas passagens
 *       (alturas ≈ 1,70 m e ≈ 1,00 m; intervalo ≈ 1,50 m na primeira — TCC, p. 53),
 *       Figura 53 (posições estimadas no alinhamento), Figura 52 (duas imagens fisheye de uma tomada),
 *       270 tomadas → 540 imagens fisheye (≠ 540 posições); 211 fotos do Galaxy S25 fora da entrada da reconstrução.
 *   1 · Ajustes e ensaio preliminar — 1/160 s · ISO 100 · 5200 K e o que a fixação reduz (não elimina);
 *       Figura 51 (renderização de um ensaio preliminar com captura automática), sem par controlado.
 *
 * Divergência registrada: o TCC documenta DUAS passagens (duas alturas) e tomadas mais próximas para
 * cartazes e legendas (p. 53); não há terceira altura.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';
import { s } from '../components/gs-diagrams.js';

const A = Object.fromEntries(['camera', 'insp', 'exposicao-manual', 'altura-1', 'altura-2', 'tomadas', 'fisheye', 'complementares', 'complementares-dim', 'tempo-campo'].map((k) => [k, rd(`aquisicao.${k}`)]));
const M = Object.fromEntries(['camera-desc', 'tomadas-proximas', 'sobreposicao', 'nao-posicoes', 'complementares-uso', 'entrada-reconstrucao', 'motivou-manual', 'obturador-iso', 'balanco-branco', 'iluminacao-permanece', 'sem-isolar-causas', 'ensaio-registro', 'fatores-indeterminados', 'centros-sobrepostos', 'posicoes-acompanham'].map((k) => [k, rd(`metodo.${k}`)]));
const F = Object.fromEntries([22, 51, 52, 53].map((n) => [n, figure(n)]));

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
const STATES = ['Equipamento e cobertura', 'Ajustes e ensaio preliminar'];

/** Esquema das duas passagens (alturas proporcionais aos valores aproximados do TCC). */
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
  const svg = s('svg', { class: 's09__passes', viewBox: `0 0 ${W} ${Hh}`, width: W, height: Hh, role: 'img', 'aria-label': `Esquema: primeira passagem com a câmera a cerca de ${H1} do piso e intervalo de cerca de ${STEP1} entre pontos; segunda passagem a cerca de ${H2}` });
  const tripod = (x, y, cls) => {
    const g = s('g', { class: `s09__tripod ${cls}` });
    g.append(s('line', { x1: x, y1: y + 16, x2: x, y2: floor - 34 }));
    g.append(s('path', { d: `M${x - 22} ${floor} L${x} ${floor - 34} L${x + 22} ${floor}` }));
    g.append(s('rect', { x: x - 7, y: y - 16, width: 14, height: 32, rx: 3, class: 's09__cam' }));
    g.append(s('circle', { cx: x, cy: y - 6, r: 3.2, class: 's09__lens' }));
    return g;
  };
  svg.append(s('line', { x1: 16, y1: floor, x2: W - 16, y2: floor, class: 's09__floor' }));
  // cotas verticais
  const vdim = (x, y, label, anchor = 'end') => {
    const g = s('g', { class: 's09__dim' });
    g.append(s('line', { x1: x, y1: floor, x2: x, y2: y }));
    g.append(s('line', { x1: x - 6, y1: y, x2: x + 6, y2: y }));
    g.append(s('text', { x: anchor === 'end' ? x - 12 : x + 12, y: (floor + y) / 2 + 7, 'text-anchor': anchor }, `≈ ${label}`));
    return g;
  };
  svg.append(vdim(64, y1, H1));
  svg.append(vdim(500, y2, H2, 'start'));
  // cota horizontal entre pontos da primeira passagem
  const hy = y1 - 40;
  const hd = s('g', { class: 's09__dim' });
  hd.append(s('line', { x1: xA, y1: hy, x2: xB, y2: hy }));
  hd.append(s('line', { x1: xA, y1: hy - 6, x2: xA, y2: hy + 6 }));
  hd.append(s('line', { x1: xB, y1: hy - 6, x2: xB, y2: hy + 6 }));
  hd.append(s('text', { x: (xA + xB) / 2, y: hy - 12, 'text-anchor': 'middle' }, `≈ ${STEP1} entre pontos`));
  svg.append(hd);
  svg.append(tripod(xA, y1, 's09__tripod--1'));
  svg.append(tripod(xB, y1, 's09__tripod--1'));
  svg.append(tripod(xC, y2, 's09__tripod--2'));
  svg.append(s('text', { x: (xA + xB) / 2, y: floor + 28, 'text-anchor': 'middle', class: 's09__pass' }, '1ª passagem'));
  svg.append(s('text', { x: xC, y: floor + 28, 'text-anchor': 'middle', class: 's09__pass' }, '2ª passagem'));
  return svg;
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: Object.values(F).map((f) => f.file),
  render() {
    const head = h('header', { class: 's09__head srail-head' }, h('h2', { class: 's09__title' }, `${N_TOMADAS} tomadas 360° em duas passagens`), stateRail(STATES));

    // câmera no ponto (comum aos dois estados)
    const camH = 600;
    const cam = h(
      'section',
      { class: 's09__camera' },
      h('p', { class: 's09__k' }, A.camera.value),
      academicFigure({ n: 22, showCaption: false, className: 's09__fig22', alt: 'Câmera Insta360 X5 em tripé entre recipientes expositivos, em um ponto do levantamento' }),
      h('p', { class: 's09__cap' }, `${M['camera-desc'].value.charAt(0).toUpperCase()}${M['camera-desc'].value.slice(1)}, em tripé. Figura 22 (TCC, p. ${F[22].printedPage}). Registro de campo da pesquisa (2026).`),
    );
    const f22 = cam.querySelector('.afig__frame');
    f22.style.height = `${camH}px`;
    f22.style.width = `${Math.round((F[22].width / F[22].height) * camH)}px`;

    // estado 0 — passagens e cobertura
    const passes = h(
      'section',
      { class: 's09__plan' },
      h('p', { class: 's09__k' }, 'Duas passagens'),
      passesSvg(),
      h('p', { class: 's09__note' }, `2ª passagem: mesas, prateleiras e objetos baixos. ${M['tomadas-proximas'].value}`),
      h('p', { class: 's09__src' }, `Esquema elaborado para esta apresentação com as medidas aproximadas do TCC (p. ${A['altura-1'].src.printedPage}).`),
      h('p', { class: 's09__k s09__k--gap' }, 'Cobertura obtida'),
      h(
        'div',
        { class: 's09__cover' },
        // recorte da área da sala na Figura 53 (sem a legenda, reproduzida ao lado), escala 0,7
        figCrop({ n: 53, rect: [200, 16, 500, 428], scale: 0.7, alt: 'Vista superior com os pontos da nuvem esparsa e as posições estimadas das imagens registradas, distribuídas pelos corredores da sala' }),
        h(
          'div',
          { class: 's09__cover-txt' },
          h('p', {}, h('span', { class: 's09__dot', style: { background: '#1163b5' } }), 'posições estimadas das imagens registradas'),
          h('p', {}, h('span', { class: 's09__dot', style: { background: '#adb1b4' } }), 'pontos da nuvem esparsa'),
          h('p', { class: 's09__src' }, `Vista superior do alinhamento: recorte da Figura 53 (TCC, p. ${F[53].printedPage}). Centros sobrepostos: lentes próximas e passagens em alturas distintas no mesmo plano.`),
        ),
      ),
    );
    const counts = h(
      'section',
      { class: 's09__counts' },
      h('p', { class: 's09__k' }, 'Uma tomada, duas imagens fisheye'),
      academicFigure({ n: 52, showCaption: false, className: 's09__fig52', alt: 'Duas imagens circulares fisheye da mesma tomada: lente cam0 voltada para a entrada e lente cam1 voltada para o interior da sala' }),
      h('p', { class: 's09__src' }, `Figura 52 (TCC, p. ${F[52].printedPage}). Imagens do levantamento de 28 out. 2026, separadas por lente no Spirula Studio.`),
      h(
        'div',
        { class: 's09__eq' },
        h('p', {}, h('span', { class: 's09__big t-num' }, N_TOMADAS), h('span', { class: 's09__lbl' }, 'tomadas', h('small', {}, `INSP ${INSP.replace(' pixels', ' px')} + DNG`))),
        h('span', { class: 's09__x', 'aria-hidden': 'true' }, '× 2 lentes →'),
        h('p', {}, h('span', { class: 's09__big t-num' }, N_FISHEYE), h('span', { class: 's09__lbl' }, 'imagens fisheye', h('small', {}, 'não são 540 posições'))),
      ),
      h(
        'div',
        { class: 's09__s25' },
        h('p', { class: 's09__s25-h' }, h('span', { class: 't-num' }, N_S25), ` fotografias de detalhe · Galaxy S25 (${A['complementares-dim'].value})`),
        h('p', {}, `${M['complementares-uso'].value.replace(/^Esses registros complementares serviram/, 'Serviram')}. Não integraram a entrada da reconstrução: as panorâmicas constituíram esse conjunto.`),
      ),
      h('p', { class: 's09__src' }, `TCC, p. ${A['altura-1'].src.printedPage}–${M['entrada-reconstrucao'].src.printedPage}, ${A['complementares-dim'].src.printedPage} e ${A.complementares.src.printedPage}.`),
    );
    const st0 = h('div', { class: 's09__state s09__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' }, passes, counts);

    // estado 1 — ajustes manuais e ensaio preliminar
    const settings = h(
      'section',
      { class: 's09__settings' },
      h('p', { class: 's09__k' }, 'Ajustes manuais fixos em todas as tomadas'),
      h(
        'dl',
        { class: 's09__vals' },
        h('div', {}, h('dt', {}, 'tempo de exposição'), h('dd', { class: 't-num' }, EXP_T)),
        h('div', {}, h('dt', {}, 'sensibilidade'), h('dd', { class: 't-num' }, EXP_ISO)),
        h('div', {}, h('dt', {}, 'balanço de branco'), h('dd', { class: 't-num' }, WB)),
      ),
      h(
        'ul',
        { class: 's09__why' },
        h('li', {}, h('b', {}, 'Obturador e ISO fixos'), ' reduzem mudanças de brilho introduzidas pela câmera entre tomadas.'),
        h('li', {}, h('b', {}, 'Balanço de branco fixo'), ' reduz variações da resposta cromática automática.'),
        h('li', {}, h('b', {}, 'Por quê:'), ' em vistas sobrepostas, mudanças de brilho e contraste podem dificultar o reconhecimento das mesmas feições entre imagens (SIFT).'),
      ),
      h('p', { class: 's09__caveat' }, `${M['iluminacao-permanece'].value}.`),
      refsLine(['insta360sd', 'barberoalvarez2023', 'lowe2004', 'schonberger2016'], { label: `TCC, p. ${A['exposicao-manual'].src.printedPage}–${M['iluminacao-permanece'].src.printedPage}` }),
    );
    const trialH = 560;
    const trial = h(
      'section',
      { class: 's09__trial' },
      h('p', { class: 's09__k' }, 'Ensaio preliminar · captura automática'),
      h(
        'div',
        { class: 's09__trial-row' },
        academicFigure({ n: 51, showCaption: false, className: 's09__fig51', alt: 'Renderização de um ensaio preliminar: moldura de quadro com contornos irregulares e perda de definição nas superfícies próximas' }),
        h(
          'div',
          { class: 's09__trial-txt' },
          h('p', {}, 'Renderização de uma reconstrução de ensaio: perda de definição e irregularidades de contorno na moldura e nas superfícies próximas.'),
          h('p', {}, 'O registro motivou a revisão da aquisição.'),
          h('p', { class: 's09__caveat' }, 'Não é um par controlado com o levantamento definitivo: a contribuição de cada fator permaneceu indeterminada.'),
          h('p', { class: 's09__src' }, `Figura 51 (TCC, p. ${F[51].printedPage}). Fonte: acervo do autor.`),
        ),
      ),
    );
    const f51 = trial.querySelector('.afig__frame');
    f51.style.height = `${trialH}px`;
    f51.style.width = `${Math.round((F[51].width / F[51].height) * trialH)}px`;
    const st1 = h('div', { class: 's09__state s09__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' }, settings, trial);

    return h('div', { class: 's09', 'data-state': '0' }, head, h('div', { class: 's09__stage' }, cam, st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.s09', step);
  },
};
