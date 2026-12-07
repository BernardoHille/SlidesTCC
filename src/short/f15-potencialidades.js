/**
 * Versão de 15 min · slide 15: Potencialidades e limitações (adapta src/defense/d15-potencialidades.js).
 * Parte V: Discussão (§5.1–5.3, §5.6; evidências §4.7; Considerações finais, p. 158–159). Estado único, 45 s.
 *
 * Coluna de texto:
 *   · Resposta central: "aplicável à documentação da aparência e da organização espacial visível da montagem"
 *     (Considerações finais, p. 158) e "complementa registros fotográficos, plantas e textos, sem substituí-los"
 *     (§2.3.3, p. 40). O trecho de p. 158 é conferido contra research-data.json.
 *   · Duas listas curtas com termos do TCC (mapeamento item → página nas notas privadas). A última limitação
 *     (aferição dimensional e colorimétrica) é de escopo da avaliação, não um defeito observado: marcador distinto.
 *   · Crédito ao roteiro institucional (decisivo para a documentação integrada, p. 146).
 * Coluna de evidências (documentação institucional × cena reconstruída × recurso complementar):
 *   · Figura 91 lado a lado (pontos de vista diferentes; crops.json alignment "different" → sem cortina), menor que
 *     na versão de 20 min para manter o corpo das listas.
 *   · Exemplo integrado da Maquete da Voçoroca: roteiro p. 60 (página inteira, sem marcação) → Figura 94b → 94c.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import cropsJson from '../../data/crops.json';

const D = (k) => rd(`interpretacao.${k}`);
const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;

/** Confere que o trecho exibido existe no texto do TCC (research-data.json). */
const verbatim = (it, term) => {
  if (!it.value.includes(term)) throw new Error(`f15: "${term}" ausente de ${it.id}`);
  return term;
};

/** Retângulo [x, y, w, h] (pixels da figura) de um painel recortado, a partir de crops.json. */
function panelRect(n, p) {
  const c = crop(n, p);
  const box = cropsJson.find((x) => x.figure === n && x.panel === p);
  if (!box) throw new Error(`f15: recorte ${n}${p} ausente de crops.json`);
  const [x0, y0, x1, y1] = box.bboxPx;
  return { rect: [x0, y0, x1 - x0, y1 - y0], c };
}

// Figura 91: escala comum para os dois painéis (alturas 673 e 676 px), sem ampliação
const F91 = figure(91);
const K91 = 0.385;
// Figura 94 (1348 × 908): painéis b e c medidos na figura extraída (como na versão de 20 min)
const F94 = figure(94);
const K94 = 0.555;
const P94B = [720, 39, 588, 410];
const P94C = [462, 498, 424, 410];
const PAGE60 = { src: 'assets/roteiro/roteiro-p60.jpg', w: 894, h: 1264, k: 0.18 };

// listas: termos do TCC (Resumo; p. 142–146, 153, 158–161). Mapeamento item → página nas notas privadas.
const POT = [
  'Reconhecimento da configuração expositiva',
  'Preservação das relações espaciais visíveis',
  'Aparência fotorrealista',
  'Reconhecimento de materiais, texturas e cores aparentes',
  'Exploração a partir de diferentes pontos de vista',
  'Associação da cena aos demais registros documentais',
];
const LIM = [
  'Legibilidade de textos pequenos',
  'Detalhes de peças difíceis de ver no percurso',
  'Superfícies encobertas',
  'Reflexos e transparências',
  'Regiões de alto contraste de iluminação',
  'Registro de fenômenos temporais',
];

function pane91(p, kind, sub) {
  const { rect, c } = panelRect(91, p);
  if (c.alignment === 'matched') throw new Error('f15: Figura 91 tem enquadramento compatível; rever a escolha lado a lado');
  return h(
    'figure',
    { class: 'f15__pane', style: { width: `${Math.round(rect[2] * K91)}px` } },
    figCrop({ n: 91, rect, scale: K91, alt: `Figura 91 ${c.label}` }),
    h('figcaption', {}, h('b', {}, kind), h('span', {}, sub)),
  );
}

function node94(rect, kind, sub) {
  return h(
    'figure',
    { class: 'f15__node', style: { width: `${Math.round(rect[2] * K94)}px` } },
    figCrop({ n: 94, rect, scale: K94, alt: `Figura 94, ${kind}` }),
    h('figcaption', {}, h('b', {}, kind), h('span', {}, sub)),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [F91.file, F94.file, PAGE60.src],
  render() {
    const head = h('header', { class: 'f15__head' }, h('h2', { class: 'f15__title' }, 'Potencialidades e limitações do Gaussian Splatting'));

    // --- resposta central (p. 158; p. 40)
    const aplicavel = verbatim(C('aplicavel'), 'aplicável à documentação da aparência e da organização espacial visível da montagem');
    verbatim(rd('fundamentacao.complementa'), 'sem substituí-los');
    const resposta = h(
      'section',
      { class: 'f15__ans' },
      h('p', { class: 'f15__k' }, 'Síntese da discussão'),
      h(
        'p',
        { class: 'f15__at' },
        'O Gaussian Splatting mostrou-se ',
        h('mark', { class: 'f15__mark' }, aplicavel),
        ', mas ',
        h('mark', { class: 'f15__mark f15__mark--soft' }, 'não substitui todas as demais formas de documentação'),
        '.',
      ),
      h('p', { class: 'f15__asrc' }, `Considerações finais, p. ${pg(C('aplicavel'))} · complementa registros fotográficos, plantas e textos, sem substituí-los (p. ${pg(rd('fundamentacao.complementa'))})`),
    );

    // --- listas
    const listas = h(
      'section',
      { class: 'f15__lists' },
      h(
        'div',
        { class: 'f15__col f15__col--pot' },
        h('p', { class: 'f15__lk' }, 'Potencialidades'),
        h('ul', { class: 'f15__list' }, POT.map((t) => h('li', {}, t))),
      ),
      h(
        'div',
        { class: 'f15__col f15__col--lim' },
        h('p', { class: 'f15__lk' }, 'Limitações'),
        h(
          'ul',
          { class: 'f15__list f15__list--lim' },
          LIM.map((t) => h('li', {}, t)),
          h('li', { class: 'f15__scope' }, 'Aferições dimensionais e colorimétricas fora do escopo'),
        ),
      ),
    );

    const credit = h(
      'aside',
      { class: 'f15__credit' },
      h('p', { class: 'f15__k' }, `Roteiro institucional · decisivo para a documentação integrada (p. ${pg(D('roteiro-decisivo'))})`),
      h('p', { class: 'f15__auth' }, 'Ligia Dias Calsavara Silva, Maria Alice Leprevost de Brito, Marcelo Ricardo de Lima e Daniel Treml de Lima (Silva et al., 2026)'),
      h('p', { class: 'f15__cnote' }, 'fotografias e descrições orientaram a cobertura, a modelagem, as animações e a conferência'),
    );

    // --- evidências
    const page = h(
      'figure',
      { class: 'f15__node f15__page', style: { width: `${Math.round(PAGE60.w * PAGE60.k)}px` } },
      h('img', {
        src: PAGE60.src,
        width: PAGE60.w,
        height: PAGE60.h,
        alt: 'Página 60 do roteiro da visita autoguiada: Maquete da voçoroca, com texto, descrição da maquete e duas fotografias',
        style: { width: `${Math.round(PAGE60.w * PAGE60.k)}px`, height: `${Math.round(PAGE60.h * PAGE60.k)}px` },
      }),
      h('figcaption', {}, h('b', {}, 'Documentação institucional'), h('span', {}, 'roteiro, p. 60')),
    );
    page.addEventListener('click', () =>
      page.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: PAGE60.src, caption: 'Roteiro da visita autoguiada, p. 60: Maquete da voçoroca (Silva et al., 2026). CC BY-NC-ND 4.0.' } })),
    );
    const arrow = () => h('span', { class: 'f15__arrow', 'aria-hidden': 'true' }, '→');

    const evid = h(
      'div',
      { class: 'f15__ev' },
      h(
        'section',
        { class: 'f15__grp' },
        h('p', { class: 'f15__k f15__k--ev' }, 'Coleção de perfis · Figura 91'),
        h(
          'div',
          { class: 'f15__pair' },
          pane91('a', 'Documentação institucional', 'Silva et al. (2026, p. 36)'),
          pane91('b', 'Cena reconstruída', 'captura do autor, 16 nov. 2026 · outro ponto de vista'),
        ),
      ),
      h(
        'section',
        { class: 'f15__grp' },
        h('p', { class: 'f15__k f15__k--ev' }, 'Exemplo integrado · Maquete da Voçoroca'),
        h(
          'div',
          { class: 'f15__chain' },
          page,
          arrow(),
          node94(P94B, 'Cena reconstruída', `localiza a maquete (p. ${pg(D('vocoroca-localiza'))})`),
          arrow(),
          node94(P94C, 'Recurso complementar', `marcadores; faces menos visíveis interpretadas (p. ${pg(D('vocoroca-marcadores'))})`),
        ),
      ),
    );

    const sources = h(
      'p',
      { class: 'f15__src' },
      `${figureCaption(F91)}. ${sourceLine(F91)} ${figureCaption(F94)}. Fonte (b–c): capturas do autor, 16 nov. 2026. Recortes dos painéis b e c. Listas: Resumo; TCC, p. 142–146, 153, 158–161.`,
    );

    return h(
      'div',
      { class: 'f15' },
      head,
      h(
        'div',
        { class: 'f15__stage' },
        h('div', { class: 'f15__main' }, h('div', { class: 'f15__text' }, resposta, listas, credit), evid),
        sources,
        refsLine(['mendes2010', 'cavalcanti2019', 'silva2026'], { className: 'f15__refs' }),
      ),
    );
  },
};
