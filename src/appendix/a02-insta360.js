/**
 * A2 — Configurações da Insta360 X5 (material suplementar). Seções 3.3.1, 3.3.2 e 4.2 (p. 53–55, 94–95).
 *
 * Estados exclusivos:
 *   0 · Configuração e cobertura — Figura 22 (câmera num ponto de captura), parâmetros documentados e
 *       esquema das duas passagens (ilustrativo, sem escala; alturas e intervalo do TCC).
 *   1 · Por que padronizar — justificativa do TCC para fixar exposição, ISO e balanço de branco e o
 *       ensaio preliminar em modo automático (Figura 51), apresentado como observação de
 *       desenvolvimento, não como experimento controlado.
 * Nenhum valor de configuração além dos documentados no TCC.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const A = (k) => rd(`aquisicao.${k}`);
const pg = (it) => it.src.printedPage;
const F22 = figure(22);
const F51 = figure(51);
const STATES = ['Configuração e cobertura', 'Por que padronizar'];

const ROWS = [
  ['Câmera', 'Insta360 X5 · duas lentes fisheye opostas, abertura nominal fixa f/2,0', 'p. 53'],
  ['Arquivo 360°', 'INSP de 11.904 × 5.952 pixels (modo nominal de 72 MP), com DNG de cada tomada', `p. ${pg(A('insp'))}`],
  ['Exposição', 'manual: 1/160 s · ISO 100', `p. ${pg(A('exposicao-manual'))}`],
  ['Balanço de branco', 'fixo em 5200 K', `p. ${pg(A('exposicao-manual'))}`],
  ['Passagens', '≈ 1,70 m do piso, pontos a ≈ 1,50 m; segunda a ≈ 1,00 m (mesas, prateleiras e objetos baixos)', `p. ${pg(A('altura-1'))}`],
  ['Tomadas', '270 (270 INSP + 270 DNG) → 540 imagens fisheye, duas por tomada; não são 540 posições', `p. ${pg(A('fisheye'))}`],
  ['Captura', '28 out. 2026 · INSP de 14 h 09 min 52 s a 16 h 30 min 04 s', `p. ${pg(A('horarios'))}`],
  ['Detalhe', '211 JPEG do Samsung Galaxy S25, 4.000 × 2.252 pixels (modelagem e avaliação)', `p. ${pg(A('complementares-dim'))} e ${pg(A('complementares'))}`],
];

if (A('exposicao-manual').value !== '1/160 s · ISO 100 · balanço de branco 5200 K') throw new Error('a2: exposição divergente do TCC');

/** Esquema das duas passagens: ilustrativo, sem escala; só as cotas vêm do TCC. */
function heightScheme() {
  const W = 520;
  const H = 360;
  const floor = 300;
  const px = (m) => floor - m * 140; // escala vertical do desenho (ilustrativa)
  const s = (tag, attrs, ...kids) => h(tag, { __svg: true, ...attrs }, ...kids);
  const cam = (x, m, cls) => [
    s('line', { x1: x, y1: floor, x2: x, y2: px(m), class: `a2__pole ${cls}` }),
    s('circle', { cx: x, cy: px(m), r: 9, class: `a2__cam ${cls}` }),
  ];
  const xs = [100, 240, 380];
  return s(
    'svg',
    { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'a2__scheme', role: 'img', 'aria-label': 'Esquema das duas passagens de captura: câmera a cerca de 1,70 m com pontos a cerca de 1,50 m e segunda passagem a cerca de 1,00 m' },
    s('line', { x1: 20, y1: floor, x2: W - 20, y2: floor, class: 'a2__floor' }),
    ...xs.flatMap((x) => cam(x, 1.7, 'is-high')),
    ...[170, 310].flatMap((x) => cam(x, 1.0, 'is-low')),
    // cotas
    s('line', { x1: 40, y1: floor, x2: 40, y2: px(1.7), class: 'a2__dim' }),
    s('text', { x: 50, y: px(1.7) - 14, class: 'a2__lbl' }, '≈ 1,70 m'),
    s('line', { x1: W - 30, y1: floor, x2: W - 30, y2: px(1.0), class: 'a2__dim is-low' }),
    s('text', { x: W - 50, y: px(1.0) - 14, class: 'a2__lbl is-low', 'text-anchor': 'end' }, '≈ 1,00 m'),
    s('line', { x1: xs[0], y1: floor + 26, x2: xs[1], y2: floor + 26, class: 'a2__dim' }),
    s('text', { x: (xs[0] + xs[1]) / 2, y: floor + 50, class: 'a2__lbl', 'text-anchor': 'middle' }, '≈ 1,50 m entre pontos'),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [F22.file, F51.file],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });

    const st0 = apxState(
      0,
      h(
        'div',
        { class: 'a2__grid' },
        h(
          'figure',
          { class: 'a2__fig' },
          h('img', { src: F22.file, alt: figureCaption(F22), width: F22.width, height: F22.height, style: { width: '330px', height: `${Math.round((F22.height / F22.width) * 330)}px` } }),
          h('figcaption', {}, `Figura ${F22.number}: a câmera num ponto de captura (TCC, p. ${F22.printedPage})`),
        ),
        h(
          'section',
          { class: 'a2__params' },
          h('p', { class: 'apx__k' }, 'Parâmetros documentados'),
          h(
            'dl',
            { class: 'a2__dl' },
            ROWS.map(([k, v, p]) => h('div', {}, h('dt', {}, k), h('dd', {}, v, h('span', { class: 'a2__pg' }, p)))),
          ),
        ),
        h(
          'section',
          { class: 'a2__cover' },
          h('p', { class: 'apx__k' }, 'Duas passagens'),
          heightScheme(),
          h('p', { class: 'a2__cap' }, 'Esquema ilustrativo, sem escala. Tomadas vizinhas registram as mesmas partes da sala: a sobreposição permite estimar as poses das câmeras (TCC, p. 53).'),
        ),
      ),
    );

    const st1 = apxState(
      1,
      h(
        'div',
        { class: 'a2__why' },
        h(
          'figure',
          { class: 'a2__fig' },
          h('img', { src: F51.file, alt: figureCaption(F51), width: F51.width, height: F51.height, style: { width: '380px', height: `${Math.round((F51.height / F51.width) * 380)}px` } }),
          h('figcaption', {}, `Figura ${F51.number}: ensaio preliminar com captura automática (TCC, p. ${F51.printedPage}); acervo do autor`),
        ),
        h(
          'div',
          { class: 'a2__reasons' },
          h('p', { class: 'apx__k' }, 'Por que fixar exposição, ISO e balanço de branco'),
          h(
            'ol',
            { class: 'a2__list' },
            h('li', {}, h('b', {}, 'Brilho entre tomadas. '), 'Fixar o tempo do obturador e o ISO reduz mudanças de brilho introduzidas pela câmera entre tomadas (p. 54–55).'),
            h('li', {}, h('b', {}, 'Cor entre tomadas. '), 'Fixar o balanço de branco reduz variações da resposta cromática automática; diferenças reais de iluminação continuam visíveis (p. 55).'),
            h('li', {}, h('b', {}, 'Correspondências. '), 'Mudanças de brilho e contraste em vistas sobrepostas podem dificultar o reconhecimento de feições pelo SIFT, que sustenta a estimativa de poses e pontos no SfM (p. 55).'),
          ),
          h(
            'p',
            { class: 'apx__note' },
            h('b', {}, 'Ensaio preliminar, não experimento controlado. '),
            'Em modo automático, observaram-se perda de definição e irregularidades de contorno (Figura 51). O registro motivou a revisão da aquisição, mas a comparação entre os modos exigiria pares equivalentes de aquisição e processamento: a contribuição de cada fator permaneceu indeterminada (p. 94).',
          ),
          apxSource('Seções 3.3.1, 3.3.2 e 4.2 (TCC, p. 53–55 e 94)', 'Insta360 ([s. d.]); Barbero-Álvarez et al. (2023); Lowe (2004); Schönberger e Frahm (2016)'),
        ),
      ),
    );

    return h('div', { class: 'apx a2', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.a2', step);
  },
};
