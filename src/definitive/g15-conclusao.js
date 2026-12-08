/**
 * Apresentação definitiva · slide 15: Discussão, contribuição e conclusão (une o slide 17 da versão consolidada,
 * d15, aos slides 15 e 17 da versão de 15 min, f15 e f17). Partes V e VI: Discussão (§5.1–5.3, §5.7) e
 * Considerações finais (p. 158–161). Estado único, 1 min.
 *
 * Página dupla, com um fio vertical entre as colunas e três faixas alinhadas:
 *   · Discussão (esquerda): Figura 91 (documentação institucional × cena reconstruída, de outro ponto de vista;
 *     crops.json alignment "different" → lado a lado, sem cortina), na mesma altura e sem ampliação; potencialidades
 *     e limitações em duas colunas de três itens (texto do autor); ressalva de escopo.
 *   · Conclusão (direita): resposta à pesquisa (maior corpo depois do título, com a oração das limitações em tom
 *     secundário), contribuição científica em duas partes e trabalhos futuros em quatro itens.
 *
 * Conferências contra o TCC (research-data.json; o que não está separado ali foi conferido no PDF):
 *   · Potencialidades: fotorrealismo com valor documental (p. 142); organização espacial visível da montagem
 *     (p. 158); percorrer a sala e rever a montagem de posições diferentes (p. 142; explorar a sala, p. 159).
 *   · Limitações: "alcance foi parcial na leitura de textos pequenos, no exame de superfícies encobertas e no
 *     registro de fenômenos temporais" (p. 158); peças cujo detalhe é difícil de ver no percurso (p. 145).
 *   · Ressalva: "aferições dimensionais e colorimétricas fora de seu escopo" (p. 159); "Aferir a cor ou as
 *     dimensões exigiria referências e procedimentos próprios" (p. 142).
 *   · Resposta (texto do autor): "mostrou-se aplicável à documentação da aparência e da organização espacial
 *     visível da montagem" (p. 158), resumido em "documentação visual e espacial" (o TCC usa "aquisição visual e
 *     espacial", p. 159); "da exposição estudada" (as conclusões se restringem a ela, p. 160); "limitações que
 *     exigiram recursos complementares" sintetiza "alcance foi parcial", "ampliou a consulta" e "quais conteúdos
 *     exigiram outras formas de registro" (p. 158, este último conferido no PDF).
 *   · Contribuição: ambiente 3D interativo navegável (título do TCC) e as oito diretrizes do Quadro 17 (p. 156).
 *     Relação com a Design Science Research: implementação em um caso específico × conhecimento de projeto
 *     (Gregor; Hevner, 2013, citados na p. 154 e na fonte do Quadro 17). Diretrizes: decisões a testar em outras
 *     montagens (p. 156), avaliação em novas exposições (p. 157), aplicação a investigar e adaptações que cada
 *     contexto exige (p. 160).
 *   · Trabalhos futuros (p. 160–161): comparação entre tecnologias; outras mostras; estudos com visitantes;
 *     precisão (p. 160) e desempenho em dispositivos e redes (p. 161). Nenhum apresentado como realizado.
 * Ficam fora (preservados nas outras versões e no material suplementar): Maquete da Voçoroca (Figura 94), bloco do
 * roteiro institucional, condições da pesquisa, matriz de objetivos, resultados quantitativos e a citação final.
 */
import { h } from '../core/dom.js';
import { crop, figure, frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import cropsJson from '../../data/crops.json';

const C = (k) => rd(`conclusao.${k}`);
const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
/** Confere que um termo exibido (literal ou em síntese) existe no trecho do TCC. */
const has = (it, ...terms) => {
  for (const t of terms) if (!it.value.includes(t)) throw new Error(`g15: "${t}" ausente de ${it.id}`);
  return pg(it);
};

// --- potencialidades e limitações (texto do autor)
const POT = ['Fotorrealismo', 'Organização espacial', 'Exploração da montagem'];
const LIM = ['Legibilidade e detalhes', 'Superfícies encobertas', 'Fenômenos temporais'];
has(D('valor-documental'), 'fotorrealismo');
has(D('caminhar-sala'), 'a partir de posições diferentes');
has(C('obj-d-nav'), 'explorar a sala');
has(C('alcance-parcial'), 'leitura de textos pequenos', 'superfícies encobertas', 'fenômenos temporais');
has(D('inspecao-girar'), 'detalhe é difícil de ver');
// ressalva de escopo
has(D('aparencia-escopo'), 'aferições dimensionais e colorimétricas fora de seu escopo');
has(D('aferir-cor'), 'Aferir a cor ou as dimensões');

// --- resposta à pesquisa (p. 158)
has(C('investigou'), 'Gaussian Splatting');
has(C('aplicavel'), 'mostrou-se', 'aplicável à documentação da aparência e da organização espacial visível da montagem');
has(C('alcance-parcial'), 'alcance foi parcial');
has(C('associacao-ampliou'), 'ampliou a consulta');
has(C('levantamento-consumo'), 'visual e espacial');
has(C('restringem'), 'As conclusões se restringem à exposição estudada');
// a frase é uma só; a segunda oração (as limitações) aparece em tom secundário
const RESPOSTA_SIM = 'O Gaussian Splatting mostrou-se aplicável à documentação visual e espacial da exposição estudada,';
const RESPOSTA_LIM = 'com limitações que exigiram recursos complementares.';

// --- contribuição (p. 154, 156–157, 160)
const Q17 = frame('quadro-17');
if (Q17.rows.length !== 8) throw new Error('g15: Quadro 17 deveria ter oito diretrizes');
has(rd('pesquisa.titulo'), 'ambiente 3D interativo navegável');
has(C('dsr-vinculou'), 'Design Science Research');
has(D('gregor-conhecimento'), 'implementação em um caso específico', 'conhecimento de projeto');
has(D('diretrizes-testar'), 'decisões a testar em outras montagens');
has(D('novas-exposicoes'), 'avaliação em novas exposições');
has(C('diretrizes-investigar'), 'em outras exposições permanece como possibilidade a investigar');

// --- trabalhos futuros (p. 160–161)
has(C('futuro-comparar'), 'fotogrametria', 'NeRF e Gaussian Splatting');
has(C('futuro-relacionar'), 'precisão');
has(C('futuro-testar'), 'testar as diretrizes', 'adaptações');
has(C('futuro-visitantes'), 'Estudos com visitantes');
has(C('futuro-dispositivos'), 'dispositivos físicos', 'fluidez');
const FUTUROS = ['Outras tecnologias', 'Outras exposições', 'Avaliação com visitantes', 'Precisão e desempenho'];

// --- Figura 91 (1269 × 1454): painéis a e b de crops.json (alturas 673 e 676 px), mesma altura no palco
const F91 = figure(91);
const H91 = 282;

/** Retângulo [x, y, w, h] (pixels da figura) de um painel recortado, a partir de crops.json. */
function panelRect(n, p) {
  const c = crop(n, p);
  const box = cropsJson.find((x) => x.figure === n && x.panel === p);
  if (!box) throw new Error(`g15: recorte ${n}${p} ausente de crops.json`);
  const [x0, y0, x1, y1] = box.bboxPx;
  return { rect: [x0, y0, x1 - x0, y1 - y0], c };
}

function pane91(p, kind, note) {
  const { rect, c } = panelRect(91, p);
  if (c.alignment === 'matched') throw new Error('g15: Figura 91 tem enquadramento compatível; rever a escolha lado a lado');
  const k = H91 / rect[3];
  return h(
    'figure',
    { class: 'g15__pane', style: { width: `${Math.round(rect[2] * k)}px` } },
    figCrop({ n: 91, rect, scale: k, alt: `Figura 91 ${c.label}` }),
    h('figcaption', {}, h('b', {}, kind), note ? h('span', {}, note) : null),
  );
}

/** Fonte curta da Figura 91, a partir das procedências registradas em crops.json. */
function credit91() {
  const a = crop(91, 'a').provenance;
  const b = crop(91, 'b').provenance;
  const m = a.match(/^Silva et al\. \(2026, p\. \d+\)/);
  if (!m) throw new Error('g15: procedência da Figura 91a mudou; rever o crédito');
  if (!/^captura do autor, /.test(b)) throw new Error('g15: procedência da Figura 91b mudou; rever o crédito');
  return `Figura 91 (TCC, p. ${F91.printedPage}). Fonte: (a) ${m[0]}; (b) ${b}.`;
}

export default {
  status: 'final',
  steps: 0,
  preload: [F91.file],
  render() {
    const head = h('header', { class: 'g15__head' }, h('h2', { class: 'g15__title' }, 'Discussão e conclusão'));
    const kick = (t, cls = '') => h('p', { class: `g15__k ${cls}` }, t);
    const list = (items, cls) => h('ul', { class: `g15__list ${cls}` }, items.map((t) => h('li', {}, t)));

    // --- coluna da discussão: Figura 91, potencialidades | limitações, ressalva de escopo
    const evidence = h(
      'div',
      { class: 'g15__ev' },
      h('div', { class: 'g15__pair' }, pane91('a', 'Documentação institucional'), pane91('b', 'Cena reconstruída', 'outro ponto de vista')),
      h('p', { class: 'g15__credit' }, credit91()),
    );
    const balance = h(
      'div',
      { class: 'g15__bal' },
      h('div', { class: 'g15__grp' }, kick('Potencialidades', 'g15__k--pot'), list(POT, 'g15__list--pot')),
      h('div', { class: 'g15__grp' }, kick('Limitações', 'g15__k--lim'), list(LIM, 'g15__list--lim')),
    );
    const scope = h(
      'section',
      { class: 'g15__scope' },
      kick('Escopo da avaliação'),
      h('p', { class: 'g15__st' }, 'Aparência visual não equivale a precisão dimensional ou colorimétrica (não aferida).'),
    );

    // --- coluna da conclusão: resposta, contribuição, trabalhos futuros
    const answer = h(
      'section',
      { class: 'g15__ans' },
      kick('Resposta à pesquisa', 'g15__k--ans'),
      h('p', { class: 'g15__at' }, RESPOSTA_SIM, ' ', h('span', { class: 'g15__at-lim' }, RESPOSTA_LIM)),
    );
    const part = (big, sub) => h('div', { class: 'g15__part' }, h('p', { class: 'g15__cb' }, big), h('p', { class: 'g15__sub' }, sub));
    const contrib = h(
      'section',
      { class: 'g15__con' },
      kick('Contribuição científica'),
      h(
        'div',
        { class: 'g15__parts' },
        part('Um ambiente 3D interativo navegável', 'artefato da Design Science Research'),
        part('Oito diretrizes de projeto', 'conhecimento de projeto, a adaptar e avaliar em outras exposições'),
      ),
    );
    const futuro = h('section', { class: 'g15__fut' }, kick('Trabalhos futuros'), h('ul', { class: 'g15__next' }, FUTUROS.map((t) => h('li', {}, t))));

    return h(
      'div',
      { class: 'g15' },
      head,
      h(
        'div',
        { class: 'g15__stage' },
        h('div', { class: 'g15__grid' }, evidence, balance, scope, answer, contrib, futuro),
        refsLine(['silva2026', 'peffers2007', 'gregor2013'], { className: 'g15__refs' }),
      ),
    );
  },
};
