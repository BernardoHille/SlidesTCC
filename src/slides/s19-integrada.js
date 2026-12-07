/**
 * Slide 19 — Limitações e documentação integrada (definitivo, Etapa 4). Parte V — Discussão (§5.2, §5.3, §5.6; Quadro 16).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Limites e recursos — a configuração espacial como BASE (Quadro 16, linha 1) e quatro finalidades em que a
 *       cena tem limite observado, cada uma com uma evidência real NA CENA e o REGISTRO COMPLEMENTAR correspondente
 *       (recortes das Figuras 92, 89, 95–96 e 93; mesma região ou mesmo objeto em cada par, sem ampliação):
 *       informação escrita → fotografia próxima/transcrição; detalhe de objetos → modelo individual (faces ocultas
 *       podem ser inferidas); processo temporal → animação identificada como explicativa; aparência junto a janelas
 *       → fotografias dirigidas. Textos do Quadro 16 e das seções 5.2–5.3.
 *   1 · Um exemplo integrado — Maquete da Voçoroca: página 60 do roteiro (inteira, sem marcação) → a maquete na
 *       cena (Figura 94b) → o modelo da inspeção com marcadores (Figura 94c). Distingue registro institucional,
 *       registro espacial e representação complementar (faces menos visíveis interpretadas; água e pluma
 *       explicativas). Coluna de destaque: o roteiro institucional e o que ele orientou (p. 146), com créditos.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';

const D = (k) => rd(`interpretacao.${k}`);
const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const Q16 = frame('quadro-16');
const STATES = ['Limites e recursos', 'Exemplo integrado'];

// linhas do Quadro 16 conferidas pelo nome da finalidade
const q16 = (name) => {
  const r = Q16.rows.find((x) => x[0] === name);
  if (!r) throw new Error(`s19: finalidade "${name}" ausente do Quadro 16`);
  return { finalidade: r[0], contribuicao: r[1], limite: r[2], recurso: r[3] };
};
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);
const BASE = q16('Configuração espacial');

// pares: evidência na cena × registro complementar (retângulos em pixels da figura; recortes ≈ 180 × 100 px)
const ROWS = [
  {
    q: q16('Informação escrita'),
    scene: { n: 92, rect: [800, 300, 360, 200], k: 0.5, cap: 'Fig. 92b · painel na cena' },
    res: { n: 92, rect: [30, 420, 300, 167], k: 0.6, cap: 'Fig. 92a · fotografia próxima' },
    note: `o painel é localizado e reconhecido, com perda de parte da informação impressa (p. ${pg(D('painel-textura'))})`,
  },
  {
    q: q16('Detalhe de objetos'),
    limit: 'Detalhe difícil de ver durante o percurso pela sala.',
    scene: { n: 89, rect: [700, 35, 400, 207], k: 0.45, cap: 'Fig. 89b · estante na cena' },
    res: { n: 89, rect: [400, 470, 560, 310], k: 0.321, cap: 'Fig. 89c · granito na inspeção' },
    resText: 'Modelo individual para girar e aproximar a peça.',
    note: `faces ocultas podem incluir geometria inferida: fotografias de faces ausentes e registro das decisões de modelagem (Quadro 16)`,
  },
  {
    q: q16('Processo temporal'),
    scene: { n: 95, rect: [345, 520, 380, 211], k: 0.474, cap: 'Fig. 95c · aquário na cena' },
    res: { n: 96, rect: [262, 684, 480, 266], k: 0.375, cap: 'Fig. 96b · clipe na inspeção' },
    note: `representação educativa, sem calibração física: ${lc(D('dinamica-propria').value).replace(/\.$/, '')} (p. ${pg(D('dinamica-propria'))})`,
  },
  {
    q: q16('Aparência'),
    scene: { n: 93, rect: [860, 40, 420, 233], k: 0.429, cap: 'Fig. 93b · janela na cena' },
    res: { n: 93, rect: [220, 40, 449, 249], k: 0.401, cap: 'Fig. 93a · fotografia dirigida' },
    note: `${lc(D('aferir-cor').value).replace(/\.$/, '')} (p. ${pg(D('aferir-cor'))})`,
  },
];

function crop(c) {
  return h('figure', { class: 's19__crop' }, figCrop({ n: c.n, rect: c.rect, scale: c.k, alt: c.cap }), h('figcaption', {}, c.cap));
}

// --- estado 1: Maquete da Voçoroca (Figura 94: painéis medidos na figura extraída, 1348 × 908)
const F94 = figure(94);
const K94 = 0.84;
const P94B = [720, 39, 588, 410];
const P94C = [462, 498, 424, 410];
const PAGE60 = { src: 'assets/roteiro/roteiro-p60.jpg', w: 894, h: 1264, k: 0.42 };
// trecho transcrito da página 60 do roteiro (Silva et al., 2026, p. 60), conferido no PDF institucional
const ROTEIRO_P60 = 'Mostrando áreas de pastagem afetadas; avanço da erosão em direção à área urbana; e impactos sobre o rio.';
const ORIENTOU = [
  'cobertura fotográfica e escolha dos detalhes',
  'identificação dos módulos e das peças',
  'modelagem e projeção de texturas',
  'animações',
  'adaptação dos textos e das falas',
  'conferência na avaliação',
];

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [figure(92).file, figure(89).file, figure(95).file, figure(96).file, figure(93).file, F94.file, PAGE60.src],
  render() {
    const head = h('header', { class: 's19__head srail-head' }, h('h2', { class: 's19__title' }, 'A cena como base da documentação integrada'), stateRail(STATES));

    const rows = ROWS.map((r) =>
      h(
        'li',
        { class: 's19__r' },
        h('p', { class: 's19__fin' }, r.q.finalidade),
        crop(r.scene),
        h('p', { class: 's19__lim' }, r.limit || r.q.limite),
        h('span', { class: 's19__arrow', 'aria-hidden': 'true' }, '→'),
        crop(r.res),
        h('div', { class: 's19__res' }, h('p', { class: 's19__rt' }, r.resText || `${r.q.recurso}`), h('p', { class: 's19__rn' }, r.note)),
      ),
    );

    const st0 = h(
      'div',
      { class: 's19__state s19__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's19__base' },
        h('span', { class: 's19__rk' }, 'Base'),
        h('p', {}, h('b', {}, 'Configuração espacial na cena: '), `${lc(BASE.contribuicao).replace(/\.$/, '')}. Limite: ${lc(BASE.limite).replace(/\.$/, '')} → ${lc(BASE.recurso)}`),
      ),
      h(
        'div',
        { class: 's19__cols', 'aria-hidden': 'true' },
        h('span', {}, 'Finalidade'),
        h('span', {}, 'Na cena · limite observado'),
        h('span', {}, 'Registro complementar'),
      ),
      h('ol', { class: 's19__rows' }, rows),
      h(
        'p',
        { class: 's19__claim' },
        `“Uma cena visualmente convincente, ${D('etapa-propria').value.replace(/^uma cena visualmente convincente, /, '')}”`,
        h('span', { class: 's19__cite' }, `TCC, p. ${pg(D('etapa-propria'))} · Quadro 16, p. ${Q16.printedPage}`),
      ),
    );

    const page = h(
      'figure',
      { class: 's19__page' },
      h('img', { src: PAGE60.src, width: PAGE60.w, height: PAGE60.h, alt: 'Página 60 do roteiro da visita autoguiada: Maquete da voçoroca, com texto, descrição da maquete e duas fotografias', style: { width: `${Math.round(PAGE60.w * PAGE60.k)}px`, height: `${Math.round(PAGE60.h * PAGE60.k)}px` } }),
      h('figcaption', {}, h('b', {}, 'Roteiro, p. 60'), h('span', {}, 'registro institucional: fotografia e descrição (Silva et al., 2026)')),
    );
    page.addEventListener('click', () =>
      page.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: PAGE60.src, caption: 'Roteiro da visita autoguiada, p. 60: Maquete da voçoroca (Silva et al., 2026). CC BY-NC-ND 4.0.' } })),
    );

    const node = (rect, kind, title, body) =>
      h(
        'figure',
        { class: 's19__node' },
        figCrop({ n: 94, rect, scale: K94, alt: `Figura 94, ${title}` }),
        h('figcaption', {}, h('span', { class: `s19__kind s19__kind--${kind}` }, title), body.map((t) => h('p', {}, t))),
      );

    const st1 = h(
      'div',
      { class: 's19__state s19__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      page,
      h(
        'div',
        { class: 's19__chain' },
        h(
          'div',
          { class: 's19__nodes' },
          node(P94B, 'gs', 'Na cena · registro espacial', [`localiza a maquete em relação ao painel e ao mobiliário (Fig. 94b, p. ${pg(D('vocoroca-localiza'))})`]),
          h('span', { class: 's19__arrow s19__arrow--lg', 'aria-hidden': 'true' }, '→'),
          node(P94C, 'mod', 'Na inspeção · representação', [
            `destaca a maquete e acrescenta marcadores para pastagem, área urbana, rio e voçoroca (Fig. 94c)`,
            `faces menos visíveis interpretadas; água e pluma representadas para explicar a erosão (p. ${pg(D('vocoroca-pluma'))}, ${pg(D('vocoroca-marcadores'))})`,
          ]),
        ),
        h(
          'blockquote',
          { class: 's19__rq' },
          h('span', { class: 's19__rk' }, 'Do roteiro aos marcadores'),
          h('p', {}, `“${ROTEIRO_P60}”`),
          h('cite', {}, 'roteiro, p. 60 · a fotografia da mesma página orientou o ajuste de perspectiva do modelo (Figura 38)'),
        ),
        h('p', { class: 's19__src' }, `${figureCaption(F94)}. Fonte (b–c): capturas do autor, 16 nov. 2026. Recortes dos painéis b e c.`),
      ),
      h(
        'aside',
        { class: 's19__rot' },
        h('p', { class: 's19__k' }, 'Roteiro institucional'),
        h('p', { class: 's19__rbig' }, 'Decisivo para a documentação integrada'),
        h('p', { class: 's19__auth' }, 'Ligia Dias Calsavara Silva, Maria Alice Leprevost de Brito, Marcelo Ricardo de Lima e Daniel Treml de Lima'),
        h('p', { class: 's19__k s19__k--sm' }, 'Orientou'),
        h('ul', {}, ORIENTOU.map((t) => h('li', {}, t))),
        h('p', { class: 's19__src' }, `TCC, p. ${pg(D('roteiro-decisivo'))}. Em outro museu, registros equivalentes são uma condição a examinar no planejamento.`),
      ),
    );

    return h(
      'div',
      { class: 's19', 'data-state': '0' },
      head,
      h('div', { class: 's19__stage' }, h('div', { class: 's19__states' }, st0, st1), refsLine(['silva2026', 'cury2005', 'londoncharter2009'], { className: 's19__refs' })),
    );
  },
  onStep(step, section) {
    syncStates(section, '.s19', step);
  },
};
