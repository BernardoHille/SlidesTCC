/**
 * Versão de 15 min · slide 15: Potencialidades e limitações (revisão de síntese; antigos slides 15 e 16).
 * Parte V: Discussão (§5.1–5.6, Quadro 16; Considerações finais, p. 158–159). Estado único, 45 s.
 *
 * Duas faixas, texto à esquerda e evidência ampliada à direita:
 *   1. Potencialidades (3 agrupamentos) + escopo (precisão dimensional e colorimétrica não aferida) + condições da
 *      pesquisa em uma linha ↔ Figura 91 lado a lado (documentação institucional × cena reconstruída, outro ponto
 *      de vista; crops.json alignment "different" → sem cortina).
 *   2. Limitações (3 agrupamentos) + roteiro institucional (decisivo para a documentação integrada, com o crédito
 *      integral aos autores) ↔ Maquete da Voçoroca: roteiro p. 60 (página inteira, sem marcação) → Figura 94b → 94c.
 *
 * Agrupamentos (conferidos no TCC; mapeamento das seis potencialidades e sete limitações da revisão anterior):
 *   · Fotorrealismo e reconhecimento visual ← aparência fotorrealista; materiais, texturas e cores aparentes
 *     (p. 142, 159; Quadro 16 "Aparência", p. 153).
 *   · Registro das relações espaciais ← configuração expositiva; relações espaciais visíveis (p. 142; Quadro 16
 *     "Configuração espacial").
 *   · Exploração e contextualização da montagem ← diferentes pontos de vista; associação aos demais registros
 *     (p. 142–143).
 *   · Legibilidade e detalhes de pequena escala ← textos pequenos; peças difíceis de ver (p. 143, 145; Quadro 16
 *     "Informação escrita").
 *   · Oclusões, reflexos e condições de iluminação ← superfícies encobertas; reflexos e transparências; alto
 *     contraste (p. 143–144, 152, 159; Quadro 16 "Configuração espacial" e "Aparência").
 *   · Representação de fenômenos temporais (p. 146, 158; Quadro 16 "Processo temporal").
 *   · Escopo: aferições dimensionais e colorimétricas fora do escopo (p. 142, 153, 159): marcador distinto, não é
 *     um defeito observado.
 *   · Condições da pesquisa (antigo slide 16, agora suplementar A24 = x27): equipamentos de consumo (p. 147),
 *     ferramentas abertas (p. 148, 150; Quadro 15), assistência de IA e decisões do pesquisador (p. 151–152).
 *     Não se afirma que tudo foi aberto ou gratuito: hospedagem e assistência têm condições próprias (p. 148, A24).
 * A resposta à pergunta de pesquisa fica na conclusão (slide 17). Removidos daqui e preservados no suplementar
 * A23 (x26): a síntese introdutória, as listas de seis e sete itens e a nota sobre o uso do roteiro (cobertura,
 * modelagem, animações e conferência, p. 146).
 */
import { apxLabel } from '../core/apx.js';
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import cropsJson from '../../data/crops.json';

const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;

/** Confere que o termo exibido em síntese existe no trecho do TCC (research-data.json). */
const has = (it, ...terms) => {
  for (const t of terms) if (!it.value.includes(t)) throw new Error(`f15: "${t}" ausente de ${it.id}`);
  return pg(it);
};

/** Retângulo [x, y, w, h] (pixels da figura) de um painel recortado, a partir de crops.json. */
function panelRect(n, p) {
  const c = crop(n, p);
  const box = cropsJson.find((x) => x.figure === n && x.panel === p);
  if (!box) throw new Error(`f15: recorte ${n}${p} ausente de crops.json`);
  const [x0, y0, x1, y1] = box.bboxPx;
  return { rect: [x0, y0, x1 - x0, y1 - y0], c };
}

// alturas de exibição das duas faixas (px do palco); escalas ≤ 1 em todos os painéis
const H1 = 312;
const H2 = 292;
// Figura 91 (1269 × 1454): painéis a e b de crops.json (alturas 673 e 676 px)
const F91 = figure(91);
// Figura 94 (1348 × 908): painéis b e c medidos na figura extraída (como na versão de 20 min)
const F94 = figure(94);
const P94B = [720, 39, 588, 410];
const P94C = [462, 498, 424, 410];
const PAGE60 = { src: 'assets/roteiro/roteiro-p60.jpg', w: 894, h: 1264 };

const POT = ['Fotorrealismo e reconhecimento visual', 'Registro das relações espaciais', 'Exploração e contextualização da montagem'];
const LIM = ['Legibilidade e detalhes de pequena escala', 'Oclusões, reflexos e condições de iluminação', 'Representação de fenômenos temporais'];

// rastreabilidade dos termos exibidos
const P_ESCOPO = has(D('aparencia-escopo'), 'aferições dimensionais e colorimétricas fora de seu escopo');
has(D('aferir-cor'), 'Aferir a cor ou as dimensões');
const AUTORES = 'Ligia Dias Calsavara Silva, Maria Alice Leprevost de Brito, Marcelo Ricardo de Lima e Daniel Treml de Lima';
const P_ROTEIRO = has(D('roteiro-decisivo'), AUTORES, 'decisivo para a documentação integrada');
has(D('consumo-dispensou'), 'equipamentos de consumo');
has(D('opcao-concreta'), 'ferramentas abertas');
has(D('pesquisador-definiu'), 'O pesquisador definiu', 'Os agentes prestaram assistência');
has(D('pilha-condicoes'), 'hospedagem e serviços de assistência seguem condições próprias');

function pane91(p, kind, note) {
  const { rect, c } = panelRect(91, p);
  if (c.alignment === 'matched') throw new Error('f15: Figura 91 tem enquadramento compatível; rever a escolha lado a lado');
  const k = H1 / rect[3];
  return h(
    'figure',
    { class: 'f15__pane', style: { width: `${Math.round(rect[2] * k)}px` } },
    figCrop({ n: 91, rect, scale: k, alt: `Figura 91 ${c.label}` }),
    h('figcaption', {}, h('b', {}, kind), note ? h('span', {}, note) : null),
  );
}

function node94(rect, kind, note, alt) {
  const k = H2 / rect[3];
  return h(
    'figure',
    { class: 'f15__node', style: { width: `${Math.round(rect[2] * k)}px` } },
    figCrop({ n: 94, rect, scale: k, alt }),
    h('figcaption', {}, h('b', {}, kind), note ? h('span', {}, note) : null),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [F91.file, F94.file, PAGE60.src],
  render() {
    const head = h('header', { class: 'f15__head' }, h('h2', { class: 'f15__title' }, 'Potencialidades e limitações'));
    const list = (items, cls) => h('ul', { class: `f15__list ${cls}` }, items.map((t) => h('li', {}, t)));

    // --- faixa 1: potencialidades
    const pot = h(
      'section',
      { class: 'f15__txt' },
      h('p', { class: 'f15__lk' }, 'Potencialidades', h('span', { class: 'f15__pg' }, 'p. 142–143')),
      list(POT, 'f15__list--pot'),
      h('p', { class: 'f15__scope' }, 'Precisão dimensional e colorimétrica não aferida', h('span', { class: 'f15__pg' }, ` (p. ${P_ESCOPO})`)),
      h(
        'div',
        { class: 'f15__aside' },
        h('p', { class: 'f15__k' }, 'Condições da pesquisa'),
        h('p', { class: 'f15__at' }, 'Equipamentos de consumo, ferramentas abertas e assistência de IA, sob responsabilidade do pesquisador'),
        h('p', { class: 'f15__pg' }, `TCC, p. 147–152 · detalhes: ${apxLabel('x27')}`),
      ),
    );

    // --- faixa 2: limitações + roteiro institucional
    const lim = h(
      'section',
      { class: 'f15__txt' },
      h('p', { class: 'f15__lk f15__lk--lim' }, 'Limitações', h('span', { class: 'f15__pg' }, 'p. 143–146 · Quadro 16')),
      list(LIM, 'f15__list--lim'),
      h(
        'div',
        { class: 'f15__aside' },
        h('p', { class: 'f15__k' }, 'Roteiro institucional'),
        h('p', { class: 'f15__at' }, 'Decisivo para a documentação integrada', h('span', { class: 'f15__pg' }, ` (p. ${P_ROTEIRO})`)),
        h('p', { class: 'f15__credit' }, `${AUTORES} (Silva et al., 2026)`),
      ),
    );

    // --- evidências
    const ev1 = h(
      'div',
      { class: 'f15__pair' },
      pane91('a', 'Documentação institucional'),
      pane91('b', 'Cena reconstruída', 'outro ponto de vista'),
    );

    const k60 = H2 / PAGE60.h;
    const page = h(
      'figure',
      { class: 'f15__node f15__page', style: { width: `${Math.round(PAGE60.w * k60)}px` } },
      h('img', {
        src: PAGE60.src,
        width: PAGE60.w,
        height: PAGE60.h,
        alt: 'Página 60 do roteiro da visita autoguiada: Maquete da voçoroca, com texto, descrição da maquete e duas fotografias',
        style: { width: `${Math.round(PAGE60.w * k60)}px`, height: `${H2}px` },
      }),
      h('figcaption', {}, h('b', {}, 'Roteiro'), h('span', { class: 'f15__cite' }, 'p. 60')),
    );
    page.addEventListener('click', () =>
      page.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: PAGE60.src, caption: 'Roteiro da visita autoguiada, p. 60: Maquete da voçoroca (Silva et al., 2026). CC BY-NC-ND 4.0.' } })),
    );
    const arrow = () => h('span', { class: 'f15__arrow', 'aria-hidden': 'true' }, '→');
    const ev2 = h(
      'div',
      { class: 'f15__chain' },
      page,
      arrow(),
      node94(P94B, 'Cena reconstruída', 'localiza a maquete', 'Figura 94b: a maquete da voçoroca no ambiente reconstruído'),
      arrow(),
      node94(P94C, 'Recurso complementar', 'faces menos visíveis interpretadas', 'Figura 94c: modelo complementar da maquete com marcadores na inspeção'),
    );
    // páginas das legendas (Figura 94b–c: p. 132)
    has(D('vocoroca-localiza'), 'localizar a maquete');
    has(D('vocoroca-interpretativa'), 'faces menos visíveis é interpretativa');

    const sources = h(
      'p',
      { class: 'f15__src' },
      `${figureCaption(F91)}. ${sourceLine(F91)} ${figureCaption(F94)}, painéis b–c: capturas do autor, 16 nov. 2026 (p. ${pg(D('vocoroca-localiza'))}). Roteiro da visita autoguiada, p. 60 (Silva et al., 2026), página integral, CC BY-NC-ND 4.0. Detalhamento das listas: ${apxLabel('x26')}.`,
    );

    return h(
      'div',
      { class: 'f15' },
      head,
      h(
        'div',
        { class: 'f15__stage' },
        h('div', { class: 'f15__main' }, pot, ev1, lim, ev2),
        sources,
        refsLine(['mendes2010', 'cavalcanti2019', 'silva2026'], { className: 'f15__refs' }),
      ),
    );
  },
};
