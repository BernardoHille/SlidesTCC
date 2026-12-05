/**
 * Slide 14 — Desenvolvimento da experiência web (definitivo, Etapa 3). Parte IV — Resultados (§4.5.2–4.5.4, com §3.3.6).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Visita e orientação — Figura 71 (captura da aplicação publicada) com marcadores numerados sobre
 *       elementos visíveis: vista em primeira pessoa, minimapa, indicação da visita guiada e menu de
 *       configurações; recursos não visíveis na captura ficam no texto (colisão, planta e catálogo da
 *       Figura 72, adaptação à tela da Figura 74c — emulação no Chromium).
 *   1 · Seleção e inspeção — Figura 75a (contorno amarelo e comando "Inspecionar") e Figura 76b (granito
 *       retirado da caixa e aproximado).
 * Faixa comum: papéis da arquitetura (Figura 39) — interface (Next.js/React), PlayCanvas (motor gráfico
 * que desenha a cena no navegador), SuperSplat Viewer (exibe as gaussianas usando o PlayCanvas; o editor
 * SuperSplat serviu ao tratamento, slide 11) e Vercel (hospedagem; não renderiza).
 * Pode ecoar as categorias do slide 06 sem alterá-lo.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { addMarks, figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q10 = frame('quadro-10');
const STATES = ['Visita e orientação', 'Seleção e inspeção'];

const K71 = 0.88;
// marcadores sobre a Figura 71 (pixels da figura extraída, 1138 × 640)
const MARK71 = [
  { n: 1, x: 300, y: 560, t: 'Vista em primeira pessoa', d: `caminhada pela reconstrução; ${R('colisao-menu').value.charAt(0).toLowerCase()}${R('colisao-menu').value.slice(1)}` },
  { n: 2, x: 1006, y: 62, t: 'Minimapa', d: 'posição e direção; expande para a planta e o catálogo dos 27 módulos (Figura 72)' },
  { n: 3, x: 446, y: 588, t: 'Visita guiada · etapa 01 de 27', d: `${R('visita-guiada').value} ${R('controle-visitante').value}` },
  { n: 4, x: 56, y: 22, t: 'Configurações', d: `qualidade gráfica: ${Q10.rows.map((r) => r[0]).join(', ')} e Automático; instruções` },
];
const K75 = 0.72;
const K76 = 0.57;
const MARK75 = [
  { n: 5, x: 614, y: 430, t: 'Destaque amarelo', d: R('contorno-amarelo').value },
  { n: 6, x: 746, y: 523, t: 'Seleção', d: `${R('clique-catalogo').value.replace(', como mostra a Figura 75', '')} ${R('teclado-toque').value}` },
];
const MARK76 = [{ n: 7, x: 828, y: 703, t: 'Inspeção do GLB', d: `${R('glb-girar').value} Na Figura 76, ${R('granito-aproximado').value}.` }];

function marked(n, rect, k, marks, alt) {
  return addMarks(figCrop({ n, rect, scale: k, alt }), { rect, scale: k, marks });
}

function legend(marks) {
  return h(
    'ol',
    { class: 's14__legend' },
    marks.map((m) => h('li', {}, h('span', { class: 'fmark-key t-num' }, String(m.n)), h('div', {}, h('p', { class: 's14__lt' }, m.t), h('p', { class: 's14__ld' }, m.d)))),
  );
}

function architecture() {
  const roles = [
    { k: 'Interface', t: 'Next.js · React', d: 'com TypeScript e Tailwind CSS: painéis, mapa, textos e controles' },
    { k: 'Motor gráfico', t: 'PlayCanvas', d: 'desenha a cena no navegador, via WebGL 2 ou WebGPU' },
    { k: 'Exibição das gaussianas', t: 'SuperSplat Viewer', d: 'usa o PlayCanvas para exibir a sala e atualizar a vista; o editor SuperSplat serviu ao tratamento (slide 11)' },
    { k: 'Hospedagem', t: 'Vercel', d: 'publica a aplicação e os arquivos; não renderiza — a cena é desenhada no navegador de quem visita' },
  ];
  return h(
    'section',
    { class: 's14__arch', 'aria-label': 'Papéis da arquitetura (Figura 39)' },
    h('p', { class: 's14__k' }, `Papéis na arquitetura · síntese da Figura 39 e do texto (TCC, p. ${pg(R('nextjs-react'))}–${pg(R('webgl-webgpu'))})`),
    h('ol', {}, roles.map((r) => h('li', {}, h('p', { class: 's14__ak' }, r.k), h('p', { class: 's14__at' }, r.t), h('p', { class: 's14__ad' }, r.d)))),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [71, 74, 75, 76].map((n) => figure(n).file),
  render() {
    const head = h('header', { class: 's14__head srail-head' }, h('h2', { class: 's14__title' }, 'Visitar, orientar-se e inspecionar no navegador'), stateRail(STATES));
    const f71 = figure(71);
    const st0 = h(
      'div',
      { class: 's14__state s14__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h(
        'figure',
        { class: 's14__main' },
        marked(71, [0, 0, f71.width, f71.height], K71, MARK71, 'Vista da entrada com minimapa e indicação da primeira etapa guiada (Figura 71)'),
        h('figcaption', { class: 's14__src' }, `${figureCaption(f71)}. ${sourceLine(f71)} Marcadores numerados adicionados para esta apresentação.`),
      ),
      h(
        'aside',
        { class: 's14__side' },
        legend(MARK71),
        h(
          'figure',
          { class: 's14__f74' },
          figCrop({ n: 74, rect: [98, 614, 734, 340], scale: 0.54, alt: 'Figura 74 (c) — vista em smartphone deitado, com joystick virtual, minimapa e orientação' }),
          h('figcaption', {}, h('b', {}, 'Controles adaptados à tela'), h('span', {}, ` · Figura 74 (c), smartphone deitado em emulação no Chromium (p. ${figure(74).printedPage})`)),
        ),
      ),
    );
    const st1 = h(
      'div',
      { class: 's14__state s14__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's14__pair' },
        h('figure', {}, marked(75, [0, 35, 1138, 640], K75, MARK75, 'Estante com contorno amarelo nas rochas ígneas e comando Inspecionar (Figura 75a)'), h('figcaption', { class: 's14__src' }, `${figureCaption(figure(75))} — (a) destaque na exposição`)),
        h('figure', {}, marked(76, [670, 32, 661, 804], K76, MARK76, 'Granito retirado da caixa e aproximado na inspeção (Figura 76b)'), h('figcaption', { class: 's14__src' }, `${figureCaption(figure(76))} — (b) após a manipulação`)),
      ),
      h('aside', { class: 's14__side s14__side--1' }, legend([...MARK75, ...MARK76]), h('p', { class: 's14__ret' }, `${R('selecao-suspende').value} ${R('retoma-visita').value}`), h('p', { class: 's14__src' }, `${sourceLine(figure(75))} Marcadores adicionados para esta apresentação.`)),
    );
    return h('div', { class: 's14', 'data-state': '0' }, head, h('div', { class: 's14__stage' }, h('div', { class: 's14__states' }, st0, st1), architecture(), refsLine(['playcanvassd', 'vercelsd', 'silva2026'], { className: 's14__refs' })));
  },
  onStep(step, section) {
    syncStates(section, '.s14', step);
  },
};
