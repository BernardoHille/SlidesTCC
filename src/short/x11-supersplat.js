/**
 * Material suplementar da versão de 15 min · A11: Tratamento no SuperSplat. Estado único, tema claro.
 * Seções 3.3.4 (p. 65) e 4.3 (p. 103–104); Figura 62 (p. 103); Tabela 3 (p. 104); Tabela 7 (p. 140).
 *
 * Composição:
 *  - Figura 62 inteira (captura do autor no SuperSplat, 3 nov. 2026; a faixa de contagem já vem ampliada na
 *    própria figura do TCC), escala ≤ 1, com três marcadores desta apresentação: arquivo, giro em Z e contagem;
 *  - recorte em tamanho original do painel lateral da mesma captura (arquivo original da Figura 62,
 *    assets/figures/screens/supersplat-painel-transformar.png), exibido a 1,0×, com contornos finos;
 *  - o que foi feito, conforme o TCC: inspeção sob diferentes ângulos, remoção de gaussianas isoladas (41),
 *    rotação de 180° em Z; exportação em PLY tratado e SOG v2 de arquivo único (Tabela 3), com a conferência
 *    de 300.000 gaussianas; a rotação de −90° em X e os LOD pertencem à etapa seguinte (A12).
 * Nenhum número é escrito à mão quando há acessor: Tabela 3 e itens de research-data são conferidos ao carregar.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { apxHead, apxSource } from '../components/appendix.js';
import { refsLine } from '../components/refs.js';
import { figCrop, addMarks } from '../components/figcrop.js';
import { apxLabel } from '../core/apx.js';

const RC = (k) => rd(`reconstrucao.${k}`);
const RS = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const nd = (t) => t.replace(/\.$/, '');
const RED = rd('otimizacao.sog-reducao');
const T3 = table('tabela-03');
const F62 = figure(62);

const row = (start) => {
  const r = T3.rows.find((x) => x[0].startsWith(start));
  if (!r) throw new Error(`x11: linha ausente na Tabela 3: ${start}`);
  return r;
};
const R60 = row('Reconstrução selecionada, 60.000');
const RTR = row('Modelo tratado no SuperSplat');
const RSOG = row('Exportação para visualização web');
if (R60[1] !== '2.995.006' || RTR[1] !== '2.994.965' || RSOG[1] !== '2.994.965' || RSOG[2] !== '45,7' || RTR[2] !== '742,8') throw new Error('x11: Tabela 3 divergente');
if (!/41 gaussianas/.test(RC('supersplat').value) || !/180° em Z/.test(RC('rotacoes').value) || !/−90° em X/.test(RC('rotacoes').value)) throw new Error('x11: tratamento divergente');
if (!/3 de novembro/.test(RS('tratado-publicado').value)) throw new Error('x11: data do tratamento divergente');

// Figura 62 (1352 × 767) a 0,64: a faixa ampliada fica legível sem ampliar a figura
const K = 0.64;
const MARKS = [
  { n: 1, x: 150, y: 99 },
  { n: 2, x: 252, y: 207 },
  { n: 3, x: 1246, y: 720 },
];
// recorte do arquivo original (1896 × 934), caixa [0, 88, 324, 374]: 324 × 286, exibido a 1,0×
const PANEL = { src: 'assets/figures/screens/supersplat-painel-transformar.png', w: 324, h: 286 };
const PANEL_BOXES = [
  { x: 2, y: 38, w: 320, h: 27 },
  { x: 244, y: 189, w: 68, h: 27 },
];

function panelZoom() {
  const img = h('img', { src: PANEL.src, width: PANEL.w, height: PANEL.h, alt: 'Recorte do painel lateral do SuperSplat: arquivo Output60k.ply e transformação com giro de 180 em Z', decoding: 'async', draggable: 'false' });
  const box = h('div', { class: 'x11__zoom', style: { width: `${PANEL.w}px`, height: `${PANEL.h}px` } }, img, PANEL_BOXES.map((b) => h('span', { class: 'x11__box', style: { left: `${b.x}px`, top: `${b.y}px`, width: `${b.w}px`, height: `${b.h}px` } })));
  return h(
    'figure',
    { class: 'x11__zfig' },
    box,
    h('figcaption', { class: 'apx__src' }, 'Recorte em tamanho original do painel lateral, do arquivo original da Figura 62 (captura de tela do autor no SuperSplat, 3 nov. 2026, 20:23). Contornos adicionados para esta apresentação.'),
  );
}

function step(n, title, text) {
  return h('li', {}, h('span', { class: 'fmark-key t-num' }, String(n)), h('div', {}, h('p', { class: 'x11__st' }, title), h('p', { class: 'x11__sd' }, text)));
}

function flow() {
  const cell = (label, r, cls = '') => h('div', { class: `x11__cell ${cls}` }, h('p', { class: 'x11__cl' }, label), h('p', { class: 'x11__cn t-num' }, r[1]), h('p', { class: 'x11__cs t-num' }, `gaussianas · ${r[2]} MB`));
  return h(
    'section',
    { class: 'x11__flow', 'aria-label': `Tabela ${T3.number} (TCC, p. ${T3.printedPage})` },
    h(
      'div',
      { class: 'x11__cells' },
      cell('PLY de 60.000 iterações', R60),
      h('span', { class: 'x11__arrow', 'aria-hidden': 'true' }, '→'),
      cell('PLY tratado no SuperSplat', RTR, 'is-key'),
      h('span', { class: 'x11__arrow', 'aria-hidden': 'true' }, '→'),
      cell('SOG v2 de arquivo único', RSOG),
    ),
    apxSource(`Tabela ${T3.number} (TCC, p. ${T3.printedPage}). ${nd(RS('sog-conservou').value)} (p. ${pg(RS('sog-conservou'))}); a compactação em SOG v2 reduziu o armazenamento em ${RED.value} (p. ${pg(RED)}).`),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [F62.file, PANEL.src],
  render(ctx) {
    const head = apxHead({ ...ctx.slide, key: ctx.slide.num || ctx.slide.key });
    const fig = h(
      'figure',
      { class: 'x11__fig' },
      addMarks(figCrop({ n: 62, rect: [0, 0, F62.width, F62.height], scale: K, alt: 'Modelo de 60.000 iterações no SuperSplat, com o painel de transformação e a faixa de contagem ampliada: Splats 2.994.965, Excluídos 41 (Figura 62)' }), { rect: [0, 0], scale: K, marks: MARKS }),
      h('figcaption', { class: 'apx__src' }, `${figureCaption(F62)}. ${sourceLine(F62)} Nota do TCC: Splats indica a contagem de gaussianas da cena no SuperSplat. Marcadores adicionados para esta apresentação.`),
    );
    const steps = h(
      'ol',
      { class: 'x11__steps' },
      step(1, 'PLY da reconstrução selecionada', `Exportou-se a reconstrução de 60.000 iterações em PLY; o tratamento foi feito no SuperSplat, editor que permite selecionar e ajustar as gaussianas (p. ${pg(RS('supersplat-editor'))}).`),
      step(2, 'Rotação de 180° em Z', `A inspeção sob diferentes ângulos orientou a remoção de gaussianas isoladas e a rotação de 180° em Z (p. ${pg(RC('rotacoes'))}).`),
      step(3, '41 gaussianas excluídas', `A remoção resultou em um modelo com ${RTR[1]} primitivas (p. ${pg(RC('supersplat'))}). Na vista da cena orientada, ainda se reconhecem as posições relativas das mesas, dos painéis, das aberturas e dos objetos sobre as bancadas (p. 103).`),
    );
    const side = h(
      'div',
      { class: 'x11__side' },
      h('p', { class: 'apx__k' }, `Tratamento em ${RS('tratado-publicado').value.match(/\d+ de novembro/)[0]} de 2026 (p. ${pg(RS('tratado-publicado'))})`),
      steps,
      h(
        'div',
        { class: 'x11__zrow' },
        panelZoom(),
        h(
          'div',
          { class: 'x11__znotes' },
          h('p', { class: 'apx__note' }, h('b', {}, 'Conferência da exportação. '), 'Compararam-se as posições de 300.000 gaussianas sorteadas sem reposição no SOG decodificado às de seus vizinhos mais próximos no PLY tratado, no mesmo referencial (p. 65).'),
          h('p', { class: 'x11__next' }, `Etapa seguinte: rotação de −90° em X e quatro níveis de detalhe com o SplatTransform 3.11.2 para o Streamed SOG (p. 65; ${apxLabel('a6')}).`),
        ),
      ),
    );
    return h(
      'div',
      { class: 'apx x11' },
      head,
      h('div', { class: 'apx__body x11__body' }, h('div', { class: 'x11__left' }, fig, flow()), side),
      refsLine(['playcanvassd', 'turk1994', 'playcanvas2025', 'papantonakis2024'], { className: 'x11__refs' }),
    );
  },
};
