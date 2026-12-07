/**
 * Defesa · slide 15: Potencialidades e limitações do Gaussian Splatting (condensa os slides 18 e 19 da versão
 * completa). Parte V: Discussão (§5.1–5.3, §5.6; evidências §4.7). Estado único.
 *
 * Duas regiões:
 *   · O que o Gaussian Splatting documenta: Figura 91 (coleção de perfis), fotografia do roteiro × vista oblíqua
 *     da reconstrução, LADO A LADO com os enquadramentos originais (pontos de vista diferentes, crops.json:
 *     alignment "different" → sem cortina), na mesma escala e sem ampliação. Aparência ≠ aferição (p. 142).
 *   · O que precisa ser complementado: textos pequenos, objetos de detalhe, superfícies encobertas, fenômenos
 *     temporais e informações científicas (síntese do Quadro 16 e das seções 5.2–5.3), com UM exemplo integrado:
 *     Maquete da Voçoroca, página 60 do roteiro (inteira, sem marcação) → a maquete na cena (Figura 94b) → o modelo
 *     da inspeção (Figura 94c). Crédito explícito à equipe do roteiro (p. 146). Animações: representações
 *     educativas, sem calibração da dinâmica física (p. 134, 146).
 * O detalhe dos quatro pares cena × registro complementar, a Figura 87 e "cada registro responde a uma pergunta"
 * permanecem na versão completa (slides 18 e 19).
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import cropsJson from '../../data/crops.json';

const D = (k) => rd(`interpretacao.${k}`);
const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const lc = (s) => s.charAt(0).toLowerCase() + s.slice(1);

/** Retângulo [x, y, w, h] (pixels da figura) de um painel recortado, a partir de crops.json (como no slide 18). */
function panelRect(n, p) {
  const c = crop(n, p);
  const box = cropsJson.find((x) => x.figure === n && x.panel === p);
  if (!box) throw new Error(`d15: recorte ${n}${p} ausente de crops.json`);
  const [x0, y0, x1, y1] = box.bboxPx;
  return { rect: [x0, y0, x1 - x0, y1 - y0], c };
}

// Figura 91: escala comum para os dois painéis (alturas 673 e 676 px), sem ampliação
const F91 = figure(91);
const K91 = 0.44;
// Figura 94 (1348 × 908): painéis b e c medidos na figura extraída, como no slide 19
const F94 = figure(94);
const K94 = 0.56;
const P94B = [720, 39, 588, 410];
const P94C = [462, 498, 424, 410];
const PAGE60 = { src: 'assets/roteiro/roteiro-p60.jpg', w: 894, h: 1264, k: 0.182 };

// o que precisa ser complementado (Quadro 16; seções 5.2–5.3; Considerações finais, p. 158)
const COMPLEMENT = ['Textos pequenos', 'Objetos de detalhe', 'Superfícies encobertas', 'Fenômenos temporais', 'Informações científicas'];

function pane91(p, title, sub) {
  const { rect, c } = panelRect(91, p);
  if (c.alignment === 'matched') throw new Error('d15: Figura 91 tem enquadramento compatível; rever a escolha lado a lado');
  return h(
    'figure',
    { class: 'd15__pane', style: { width: `${Math.round(rect[2] * K91)}px` } },
    figCrop({ n: 91, rect, scale: K91, alt: `Figura 91 ${c.label}` }),
    h('figcaption', {}, h('b', {}, title), h('span', {}, sub)),
  );
}

function node94(rect, title, sub) {
  return h(
    'figure',
    { class: 'd15__node', style: { width: `${Math.round(rect[2] * K94)}px` } },
    figCrop({ n: 94, rect, scale: K94, alt: `Figura 94, ${title}` }),
    h('figcaption', {}, h('b', {}, title), h('span', {}, sub)),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [F91.file, F94.file, PAGE60.src],
  render() {
    const head = h('header', { class: 'd15__head' }, h('h2', { class: 'd15__title' }, 'Potencialidades e limitações do Gaussian Splatting'));

    const prov = (p) => {
      const c = crop(91, p);
      return c.provenance.charAt(0).toUpperCase() + c.provenance.slice(1);
    };

    // --- região 1: o que o Gaussian Splatting documenta
    const documenta = h(
      'section',
      { class: 'd15__row d15__row--doc' },
      h(
        'div',
        { class: 'd15__lead' },
        h('p', { class: 'd15__k' }, 'O que o Gaussian Splatting documenta'),
        h('h3', { class: 'd15__big' }, 'Aparência e organização espacial da montagem'),
        h('p', { class: 'd15__txt' }, `Cores, texturas, iluminação registrada e disposição do mobiliário ajudam a reconhecer a montagem: um valor documental do fotorrealismo (p. ${pg(D('valor-documental'))}).`),
        h('p', { class: 'd15__rigor' }, h('span', { class: 'd15__rk' }, 'Reconhecer ≠ medir'), h('span', {}, `${lc(D('aferir-cor').value).replace(/\.$/, '')} (p. ${pg(D('aferir-cor'))})`)),
      ),
      h(
        'div',
        { class: 'd15__pair' },
        pane91('a', '(a) Documentação institucional', 'Silva et al. (2026, p. 36)'),
        pane91('b', '(b) Reconstrução por Gaussian Splatting', `${prov('b')} · vista oblíqua, de outro ponto de vista`),
      ),
    );

    // --- região 2: o que precisa ser complementado + exemplo integrado
    const page = h(
      'figure',
      { class: 'd15__node d15__page', style: { width: `${Math.round(PAGE60.w * PAGE60.k)}px` } },
      h('img', {
        src: PAGE60.src,
        width: PAGE60.w,
        height: PAGE60.h,
        alt: 'Página 60 do roteiro da visita autoguiada: Maquete da voçoroca, com texto, descrição da maquete e duas fotografias',
        style: { width: `${Math.round(PAGE60.w * PAGE60.k)}px`, height: `${Math.round(PAGE60.h * PAGE60.k)}px` },
      }),
      h('figcaption', {}, h('b', {}, 'Roteiro, p. 60'), h('span', {}, 'registro institucional')),
    );
    page.addEventListener('click', () =>
      page.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: PAGE60.src, caption: 'Roteiro da visita autoguiada, p. 60: Maquete da voçoroca (Silva et al., 2026). CC BY-NC-ND 4.0.' } })),
    );
    const arrow = () => h('span', { class: 'd15__arrow', 'aria-hidden': 'true' }, '→');

    const complementa = h(
      'section',
      { class: 'd15__row d15__row--comp' },
      h(
        'div',
        { class: 'd15__lead' },
        h('p', { class: 'd15__k' }, 'O que precisa ser complementado'),
        h('ul', { class: 'd15__list' }, COMPLEMENT.map((t) => h('li', {}, t))),
        h('p', { class: 'd15__rigor' }, h('span', { class: 'd15__rk' }, 'Animações'), h('span', {}, `representações educativas, sem calibração da dinâmica física (p. ${pg(R('sem-calibracao'))}, ${pg(D('animacoes-educativas'))})`)),
      ),
      h(
        'div',
        { class: 'd15__ex' },
        h('p', { class: 'd15__k d15__k--ex' }, 'Exemplo integrado · Maquete da Voçoroca'),
        h(
          'div',
          { class: 'd15__chain' },
          page,
          arrow(),
          node94(P94B, 'Na cena', `registro espacial: localiza a maquete (p. ${pg(D('vocoroca-localiza'))})`),
          arrow(),
          node94(P94C, 'Na inspeção', `marcadores; faces menos visíveis interpretadas (p. ${pg(D('vocoroca-marcadores'))})`),
        ),
      ),
      h(
        'aside',
        { class: 'd15__credit' },
        h('p', { class: 'd15__k' }, 'Roteiro institucional'),
        h('p', { class: 'd15__cbig' }, 'Decisivo para a documentação integrada'),
        h('p', { class: 'd15__auth' }, 'Ligia Dias Calsavara Silva, Maria Alice Leprevost de Brito, Marcelo Ricardo de Lima e Daniel Treml de Lima'),
        h('p', { class: 'd15__cnote' }, 'fotografias e descrições orientaram a cobertura, a modelagem, as animações e a conferência'),
        h('p', { class: 'd15__csrc' }, `TCC, p. ${pg(D('roteiro-decisivo'))} · Silva et al. (2026)`),
      ),
    );

    const sources = h(
      'p',
      { class: 'd15__src' },
      `${figureCaption(F91)}. ${sourceLine(F91)} ${figureCaption(F94)}. Fonte (b–c): capturas do autor, 16 nov. 2026. Recortes dos painéis b e c.`,
    );

    return h(
      'div',
      { class: 'd15' },
      head,
      h('div', { class: 'd15__stage' }, documenta, complementa, sources, refsLine(['cury2005', 'silva2026', 'londoncharter2009'], { className: 'd15__refs' })),
    );
  },
};
