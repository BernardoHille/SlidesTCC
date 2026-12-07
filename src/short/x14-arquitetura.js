/**
 * Material suplementar da versão de 15 min · A14: Arquitetura da aplicação web. Estado único, tema claro.
 * Seção 3.3.6 (p. 73–83): Figura 39 (p. 74), texto da arquitetura (p. 73–74), carregamento (p. 74–75),
 * caminhada e colisão (p. 75–77, Quadro 8), inspeção (p. 80–81), narração e sincronização (p. 81–82).
 *
 * Composição: a Figura 39 com seis marcadores desta apresentação (arquivos publicados, interface, visualizador,
 * caminhada e colisão, inspeção, retorno de texto, áudio e animações); ao lado, o módulo como unidade que
 * integra as partes (p. 74) e a sequência de entrada (p. 74); abaixo, a legenda dos marcadores com a redação
 * do TCC para visualização da cena, PlayCanvas, navegação, colisão, modelos complementares, conteúdos e interface.
 * Os trechos vêm de research-data quando existem; os demais foram conferidos no texto das páginas citadas.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { apxHead } from '../components/appendix.js';
import { refsLine } from '../components/refs.js';
import { figCrop, addMarks } from '../components/figcrop.js';
import { apxLabel } from '../core/apx.js';

const RS = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const F39 = figure(39);

const K = 0.85; // Figura 39 (1202 × 467) → 1022 × 397, sem ampliação
// marcadores fora dos textos da figura: acima do canto direito das caixas, sob a linha "Cena, caminhada e
// colisão" e no fim do rótulo do retorno
const MARKS = [
  { n: 1, x: 1118, y: 72 },
  { n: 2, x: 378, y: 198 },
  { n: 3, x: 740, y: 198 },
  { n: 4, x: 600, y: 336 },
  { n: 5, x: 1102, y: 198 },
  { n: 6, x: 768, y: 395 },
];

// redação condensada do TCC (p. 73–82), conferida no texto das páginas citadas
const PARTS = [
  { n: 1, t: 'Arquivos publicados', d: 'Na Vercel, que dá acesso público à experiência pelo navegador: Streamed SOG ou SOG único, colisão, módulos, GLB, imagens e áudios (p. 73; Figura 39).' },
  { n: 2, t: 'Interface', d: 'O Next.js organiza a aplicação; o React estrutura painéis e controles; o TypeScript define os tipos; o Tailwind CSS, a apresentação visual (p. 73).' },
  { n: 3, t: 'Visualização da cena', d: `O PlayCanvas desenha a cena no navegador; o SuperSplat Viewer exibe a sala em gaussianas e seleciona níveis de detalhe conforme posição, direção e orçamento (p. 73, ${pg(RS('streamed-seleciona'))}).` },
  { n: 4, t: 'Navegação e colisão', d: `Caminhada por teclado e mouse ou toque; a câmera acompanha o piso da colisão voxelizada, gerada com o SplatTransform 3.10.3 (p. 75–76; ${apxLabel('x15')}).` },
  { n: 5, t: 'Modelos complementares', d: `A seleção suspende a caminhada; em câmera própria, gira-se ou aproxima-se o GLB; ao fechar, a visita retoma no mesmo ponto (p. ${pg(RS('selecao-suspende'))}).` },
  { n: 6, t: 'Conteúdos', d: `O navegador reproduz as faixas; o tempo do áudio aciona o texto e, quando previsto, os marcadores no modelo e o clipe (p. ${pg(RS('navegador-reproduz'))}–82).` },
];

export default {
  status: 'final',
  steps: 0,
  preload: [F39.file],
  render(ctx) {
    const head = apxHead({ ...ctx.slide, key: ctx.slide.num || ctx.slide.key });
    const fig = h(
      'figure',
      { class: 'x14__fig' },
      addMarks(figCrop({ n: 39, rect: [0, 0, F39.width, F39.height], scale: K, alt: 'Arquitetura do ambiente web interativo: arquivos publicados na Vercel; no navegador, interface em React, visualizador da exposição (PlayCanvas e SuperSplat) e inspeção de objetos (Figura 39)' }), { rect: [0, 0], scale: K, marks: MARKS }),
      h('figcaption', { class: 'apx__src' }, `${figureCaption(F39)}. ${sourceLine(F39)} Marcadores adicionados para esta apresentação.`),
    );
    const side = h(
      'aside',
      { class: 'x14__side' },
      h('p', { class: 'apx__k' }, 'O módulo integra as partes (p. 74)'),
      h('p', { class: 'x14__lead' }, 'Os 27 tópicos do roteiro orientaram a identificação dos módulos e sua sequência. Cada módulo reúne um conteúdo de inspeção, um ou mais volumes de interação e uma parada em área caminhável.'),
      h('p', { class: 'x14__p' }, 'Essa associação situa o módulo no minimapa e vincula a seleção espacial aos modelos, às imagens e às explicações.'),
      h('p', { class: 'apx__k x14__k2' }, 'Entrada na visita (p. 74)'),
      h(
        'ol',
        { class: 'x14__seq' },
        h('li', {}, 'Verifica o suporte a WebGL 2 ou WebGPU'),
        h('li', {}, 'Solicita os primeiros blocos do Streamed SOG'),
        h('li', {}, 'Libera a entrada com a vista inicial pronta e a colisão ativa'),
      ),
      h('p', { class: 'apx__k x14__k2' }, 'Conferência (p. 83)'),
      h('p', { class: 'x14__p' }, 'Calibração visual de volumes e colisão e testes de seleção, percurso, streaming e controle de qualidade; o Git registra as versões do código. Agentes de programação apoiaram a implementação; as decisões e a conferência do comportamento couberam ao pesquisador.'),
    );
    const legend = h(
      'ol',
      { class: 'x14__legend' },
      PARTS.map((p) => h('li', {}, h('span', { class: 'fmark-key t-num' }, String(p.n)), h('div', {}, h('p', { class: 'x14__lt' }, p.t), h('p', { class: 'x14__ld' }, p.d)))),
    );
    return h(
      'div',
      { class: 'apx x14' },
      head,
      h('div', { class: 'apx__body x14__body' }, h('div', { class: 'x14__top' }, fig, side), legend),
      refsLine(['nextsd', 'playcanvassd', 'vercelsd', 'mdn2025', 'w3c2026', 'khronosgroupsd', 'splattransformsd', 'chacon2014', 'yang2024', 'silva2026'], { className: 'x14__refs' }),
    );
  },
};
