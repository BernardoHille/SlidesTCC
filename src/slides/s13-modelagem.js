/**
 * Slide 13 — Modelagem complementar dos objetos (definitivo, Etapa 3). Parte IV — Resultados (§4.5.1, com §3.3.5).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Por que complementar — Figura 88 (Caixa 1 no roteiro, na estante reconstruída e no modelo de
 *       inspeção): localizar o elemento na cena × observá-lo isoladamente. Fontes (roteiro, Galaxy S25,
 *       equipe), síntese do fluxo da Figura 32 (não universal) e procedência dos 109 GLB (32 + 4 + 73;
 *       os 29 são subconjunto dos 32 — não se somam).
 *   1 · Caixa 1, da fotografia à inspeção — sequência completa com recortes das Figuras 35, 36 e 88
 *       (fotografia e silhueta → hipótese em laje descartada → bloco arredondado → projeção e mapas →
 *       modelo texturizado → inspeção). Os passos 1–4 destacam as etapas. Outros casos: granito
 *       (Figura 33, GrabCut), Horizonte A (Figura 37) e Voçoroca (Figura 67). Indicadores RMSE/IoU com a
 *       ressalva do TCC: correspondência na imagem, não precisão dimensional.
 * Cada etapa traz o tipo de informação: sustentada pela fotografia, estimada na modelagem ou aproximação
 * de aparência — conforme o TCC (p. 72–73). Recortes sem ampliação (figCrop, escala ≤ 1).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';

const R = (k) => rd(`resultados.${k}`);
const A = (k) => rd(`artefato.${k}`);
const pg = (it) => it.src.printedPage;
const low = (s) => s.charAt(0).toLowerCase() + s.slice(1);

const STATES = ['Por que complementar', 'Caixa 1: da fotografia à inspeção'];
const KIND = {
  foto: 'sustentado pela fotografia',
  est: 'estimado na modelagem',
  apar: 'aproximação de aparência',
  app: 'inspeção na aplicação',
};

// Caixa 1 — etapas (recortes em pixels das figuras extraídas; títulos impressos dos painéis excluídos)
const STAGES = [
  { n: 35, rect: [106, 28, 370, 297], t: 'Fotografia e silhueta', d: 'contorno da rocha sobre a fotografia do roteiro, de Daniel Treml de Lima (Silva et al., 2026, p. 10)', kinds: ['foto'], step: 1, p: 'a' },
  { n: 35, rect: [764, 28, 249, 297], t: 'Hipótese em laje', d: 'descartada: extremidade fina nas vistas livres', kinds: ['est'], step: 2, p: 'b', off: true },
  { n: 35, rect: [36, 364, 511, 340], t: 'Bloco arredondado', d: 'forma adotada; regiões ocultas interpretadas', kinds: ['est'], step: 2, p: 'c' },
  { n: 36, rect: [0, 29, 601, 292], t: 'Projeção e atlas de cor', d: 'cor da fotografia nas superfícies visíveis; áreas sem cobertura com amostras compatíveis', kinds: ['foto', 'apar'], step: 3, p: 'a–b' },
  { n: 35, rect: [691, 364, 395, 340], t: 'Modelo texturizado', d: 'recipiente e rocha como peças separadas', kinds: ['foto', 'est'], step: 3, p: 'd' },
  { n: 88, rect: [391, 482, 569, 396], t: 'Na inspeção', d: 'exportado em GLB e aberto na aplicação', kinds: ['app'], step: 4, p: 'c' },
];
const STRIP_H = 188;

const EXAMPLES = [
  {
    t: 'Bandeja de granito',
    imgs: [[33, [61, 28, 453, 258], '(a) marcação inicial'], [33, [604, 28, 549, 258], '(b) contornos refinados']],
    d: `GrabCut (OpenCV) separou o fragmento do fundo; a silhueta orientou a projeção da malha. IoU de ${R('iou-granito').value.match(/0,\d+/)[0]} entre silhueta renderizada e máscara.`,
    f: 33,
    cr: 'Fotografia de Daniel Treml de Lima (Silva et al., 2026, p. 13).',
  },
  {
    t: 'Horizonte A',
    imgs: [[37, [715, 28, 326, 312], '(b) fotografia retificada'], [37, [660, 378, 436, 312], '(d) renderização']],
    d: 'Recortes retificados de fotografias superiores deram cor às partes pouco visíveis na vista frontal; relevo gerado por campo de altura.',
    f: 37,
  },
  {
    t: 'Maquete da Voçoroca',
    imgs: [[67, [0, 3, 442, 249], '(a) fotografia'], [67, [910, 3, 442, 249], '(c) renderização']],
    d: `Câmeras ajustadas a quatro vistas. ${R('vocoroca-inferida').value} Água e pluma de sedimentos: representação explicativa.`,
    f: 67,
  },
];

// procedência dos 109 GLB (Tabela 6 e p. 139) — categorias sem sobreposição: 32 + 4 + 73 = 109
const GLB = {
  total: Number(A('glb').value.match(/^(\d+)/)[1]),
  foto: 32,
  inferidas: 29,
  scripts: 4,
  indet: 73,
};
if (!/^32 por referência fotográfica/.test(A('glb-producao').value) || !/29 com texturas/.test(A('glb-producao').value) || !/4 gerados por scripts/.test(A('glb-producao').value) || !/73 com técnica indeterminada/.test(A('glb-producao').value)) throw new Error('glb-producao: valores inesperados');
if (GLB.foto + GLB.scripts + GLB.indet !== GLB.total) throw new Error(`GLB: ${GLB.foto}+${GLB.scripts}+${GLB.indet} ≠ ${GLB.total}`);

function crop(n, rect, maxH, maxW, alt) {
  const k = Math.min(1, maxH / rect[3], maxW ? maxW / rect[2] : 1);
  return figCrop({ n, rect, scale: Math.floor(k * 1000) / 1000, alt });
}

function provenance() {
  const W = 680;
  const seg = (v, cls, label) => h('span', { class: `s13__seg ${cls}`, style: { width: `${(v / GLB.total) * W}px` } }, h('b', { class: 't-num' }, String(v)), label ? h('span', {}, label) : null);
  return h(
    'section',
    { class: 's13__prov' },
    h('p', { class: 's13__k' }, `Procedência dos ${GLB.total} modelos GLB (p. ${pg(A('glb-producao'))})`),
    h('div', { class: 's13__glb', role: 'img', 'aria-label': `${GLB.total} modelos: ${GLB.foto} por referência fotográfica com scripts, ${GLB.scripts} gerados por scripts, ${GLB.indet} com técnica indeterminada` }, seg(GLB.foto, 's13__seg--foto'), seg(GLB.scripts, 's13__seg--scr'), seg(GLB.indet, 's13__seg--ind')),
    h('div', { class: 's13__brace', style: { width: `${(GLB.inferidas / GLB.total) * W}px` } }, h('span', { class: 't-num' }, `${GLB.inferidas} dos ${GLB.foto}`)),
    h(
      'dl',
      { class: 's13__glbl' },
      h('div', {}, h('dt', {}, h('i', { class: 's13__sw s13__seg--foto' }), h('b', { class: 't-num' }, String(GLB.foto))), h('dd', {}, 'referência fotográfica com auxílio de scripts')),
      h('div', {}, h('dt', {}, h('i', { class: 's13__sw s13__sw--brace' }), h('b', { class: 't-num' }, String(GLB.inferidas))), h('dd', {}, 'destes, com texturas das fotografias e superfícies parcialmente inferidas')),
      h('div', {}, h('dt', {}, h('i', { class: 's13__sw s13__seg--scr' }), h('b', { class: 't-num' }, String(GLB.scripts))), h('dd', {}, 'três painéis e um mapa gerados diretamente por scripts')),
      h('div', {}, h('dt', {}, h('i', { class: 's13__sw s13__seg--ind' }), h('b', { class: 't-num' }, String(GLB.indet))), h('dd', {}, 'técnica não determinada individualmente')),
    ),
    h('p', { class: 's13__neg' }, R('sem-fotogrametria').value),
  );
}

function state0(refs) {
  const f88 = figure(88);
  const panels = [
    { rect: [39, 38, 590, 395], c: '(a) Roteiro', d: 'fotografia institucional: interior do recipiente e rocha não alterada' },
    { rect: [683, 38, 668, 266], c: '(b) Estante reconstruída', d: `${low(R('caixa1-estante').value)} ${R('caixa1-interior').value}` },
    { rect: [391, 482, 569, 396], c: '(c) Modelo de inspeção', d: 'recipiente e rocha observados isoladamente, com rotação e aproximação' },
  ];
  const row = h(
    'div',
    { class: 's13__f88' },
    panels.map((p) => h('figure', {}, crop(88, p.rect, 290, 470, `Figura 88 ${p.c}`), h('figcaption', {}, h('b', {}, p.c), h('span', {}, p.d)))),
  );
  const why = h(
    'aside',
    { class: 's13__why' },
    h('p', { class: 's13__k' }, 'Por que complementar'),
    h('p', { class: 's13__wq' }, R('consulta-recursos').value),
    h('p', { class: 's13__wa' }, R('modelos-acesso').value),
    refs,
  );
  const sources = h(
    'section',
    { class: 's13__src3' },
    h('p', { class: 's13__k' }, 'Fontes da modelagem'),
    h(
      'ul',
      { class: 's13__list' },
      h('li', {}, h('b', {}, 'Roteiro institucional'), ': identificação das peças, sequência dos módulos e interpretação dos experimentos (Silva et al., 2026)'),
      h('li', {}, h('b', {}, 'Fotografias do Galaxy S25'), ' (4.000 × 2.252 pixels): vistas superiores e laterais para reconhecimento, proporções ou cor'),
      h('li', {}, h('b', {}, 'Explicações da equipe'), ': etapas dos experimentos'),
    ),
    h('p', { class: 's13__note' }, 'A Insta360 X5 foi a entrada da reconstrução espacial; fotografias de detalhe e roteiro orientaram os modelos (p. 67, 108).'),
  );
  const FLOW = ['roteiro e fotografias complementares', 'segmentação e contornos', 'ajuste de câmera e malha', 'projeção de textura e materiais', 'comparação e refinamento', 'animação, se aplicável, e exportação em GLB', 'inspeção na aplicação'];
  const flow = h(
    'section',
    { class: 's13__flow' },
    h('p', { class: 's13__k' }, 'Procedimento · síntese da Figura 32'),
    h('ol', { class: 's13__fl' }, FLOW.map((t, i) => h('li', {}, h('span', { class: 't-num' }, String(i + 1)), t))),
    h('p', { class: 's13__note' }, `Blender 5.1 e scripts em Python; ${low(R('agentes-scripts').value)} Etapas aplicadas conforme o objeto, não um procedimento único para todos os modelos.`),
  );
  return h(
    'div',
    { class: 's13__state s13__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
    h('div', { class: 's13__top' }, row, why),
    h('p', { class: 's13__src' }, `${figureCaption(f88)}. Fonte: (a) fotografia de Daniel Treml de Lima (Silva et al., 2026, p. 10); (b–c) capturas do autor, 16 nov. 2026.`),
    h('div', { class: 's13__bottom' }, sources, flow, provenance()),
  );
}

function state1(ctx, refs) {
  const strip = h(
    'ol',
    { class: 's13__strip' },
    STAGES.map((s, i) =>
      h(
        'li',
        { class: `s13__cell ${s.off ? 's13__cell--off' : ''}`, 'data-stage-step': String(s.step) },
        h('div', { class: 's13__cimg' }, crop(s.n, s.rect, STRIP_H, null, `Figura ${s.n} (${s.p}), ${s.t}`)),
        h('p', { class: 's13__ct' }, h('span', { class: 't-num' }, String(i + 1)), s.t),
        h('p', { class: 's13__cd' }, s.d),
        h('p', { class: 's13__ck' }, s.kinds.map((k) => h('span', { class: `s13__kind s13__kind--${k}` }, KIND[k]))),
        h('p', { class: 's13__cf' }, `Fig. ${s.n}${s.p ? ` (${s.p})` : ''}`),
      ),
    ),
  );
  const examples = h(
    'section',
    { class: 's13__ex' },
    EXAMPLES.map((e) =>
      h(
        'article',
        {},
        h('p', { class: 's13__et' }, e.t),
        h('div', { class: 's13__eimgs' }, e.imgs.map(([n, rect, lbl]) => h('figure', {}, crop(n, rect, 130, 250, `Figura ${n} ${lbl}`), h('figcaption', {}, lbl)))),
        h('p', { class: 's13__ed' }, e.d),
        h('p', { class: 's13__cf' }, `${figureCaption(figure(e.f))}${e.cr ? `. ${e.cr}` : ''}`),
      ),
    ),
  );
  const ind = h(
    'section',
    { class: 's13__ind' },
    h(
      'div',
      { class: 's13__indv' },
      h('p', { class: 's13__k' }, 'Indicadores do ajuste'),
      h('p', {}, 'RMSE de reprojeção dos cantos: ', h('b', { class: 't-num' }, '2,40 px'), ' (sedimentares) e ', h('b', { class: 't-num' }, '2,61 px'), ' (ígneas) · IoU do granito: ', h('b', { class: 't-num' }, '0,968')),
      h('p', { class: 's13__note' }, `${R('indicadores-imagem').value} ${R('iou-coerencia').value.replace('A medida descreve a coerência da projeção e a', 'A')}`),
    ),
    h(
      'div',
      { class: 's13__isnt' },
      h('p', { class: 's13__k' }, 'Leitura dos modelos'),
      h('p', {}, `${R('inspecao-distingue').value} (p. ${pg(R('inspecao-distingue'))}).`),
      h('p', { class: 's13__note' }, 'Nenhum modelo pôde ser atribuído com segurança à fotogrametria convencional, e a precisão dimensional não foi aferida.'),
    ),
    refs,
  );
  return h(
    'div',
    { class: `s13__state s13__state--1 ${ctx.print ? 'is-all' : ''}`, 'data-step': '1', 'data-step-fx': 'fade' },
    h('p', { class: 's13__k s13__seqk' }, 'Caixa 1 de Formação do Solo: exemplo completo'),
    strip,
    examples,
    ind,
  );
}

export default {
  status: 'final',
  steps: 4,
  printSteps: [0, 4],
  preload: [33, 35, 36, 37, 67, 88].map((n) => figure(n).file),
  render(ctx) {
    const head = h('header', { class: 's13__head srail-head' }, h('h2', { class: 's13__title' }, 'Modelar o que a cena não deixa examinar'), stateRail(STATES));
    const refs = refsLine(['silva2026', 'blendersd', 'opencvsd', 'yang2024'], { className: 's13__refs' });
    return h('div', { class: 's13', 'data-state': '0' }, head, h('div', { class: 's13__stage' }, state0(refs), state1(ctx, refs.cloneNode(true))));
  },
  onStep(step, section) {
    const root = syncStates(section, '.s13', step >= 1 ? 1 : 0);
    if (!root) return;
    root.dataset.seq = String(step);
    root.querySelectorAll('.s13__cell').forEach((c) => c.classList.toggle('is-on', Number(c.dataset.stageStep) === step));
  },
};
