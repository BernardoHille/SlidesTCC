/**
 * Material suplementar da versão de 15 min · A18: Modelagem complementar, outros exemplos (estado único).
 * Seção 3.3.5 (TCC, p. 66–73), com resultados em 4.5.1 (p. 108–109) e 4.7.3 (p. 132).
 *
 * Complementa o slide 12 (Caixa 1) com quatro outros casos, cada um com uma faixa de recortes do TCC
 * (sem ampliação; clique abre a figura inteira) e linhas que separam o tipo de informação:
 *   amostras de rocha · bandeja de granito: Figura 33 (b) → Figura 89 (c) (p. 68–71, 128, 132)
 *   horizonte de solo · Horizonte A: Figura 37 (b), (c), (d) (p. 71)
 *   maquete · Voçoroca: Figura 38, relevo (a), (b), (c) (p. 71–72, 132)
 *   animação · aquário de deslizamento: Figura 68 (a–c) (p. 73, 109)
 * Rótulos dos tipos: os três do slide 12 (src/defense/d12-modelagem.js, p. 70–73) e mais "superfície não
 * observada" (p. 67, 69–70, 132) e "explicação do processo" (p. 73).
 * Ferramentas (p. 67): Blender 5.1, scripts em Python e agentes de programação na elaboração e revisão dos
 * scripts. Ressalva: não são digitalizações geometricamente precisas (p. 73, 108, 139).
 * Os recortes excluem os títulos impressos dos painéis; a sequência aparece no subtítulo de cada caso.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { apxHead } from '../components/appendix.js';

const R = (k) => rd(`resultados.${k}`);
const I = (k) => rd(`interpretacao.${k}`);

const KIND = {
  foto: 'sustentado pela fotografia',
  est: 'estimado na modelagem',
  oculto: 'superfície não observada',
  apar: 'aproximação de aparência',
  expl: 'explicação do processo',
};

// conferências mínimas do texto verificado (research-data) em que as linhas se apoiam
const CHECK = [
  [R('grabcut'), /refinou, a partir das marcações e das cores da fotografia/],
  [R('aproximacao-aparencia'), /aproximação de aparência/],
  [R('vocoroca-campo'), /quatro vistas com cantos, postes e feições/],
  [R('vocoroca-inferida'), /geometria entre os perfis foi inferida/],
  [R('vocoroca-agua'), /água e a pluma de sedimentos/],
  [I('vocoroca-interpretativa'), /faces menos visíveis é interpretativa/],
  [R('partes-animaveis'), /partes animáveis/],
  [R('sequencias-roteiro'), /condições iniciais e as transformações descritas no roteiro/],
  [R('iou-coerencia'), /precisão dimensional exigiria referências de campo/],
  [R('clipe-por-animado'), /^Cada um dos 14 modelos animados contém um clipe\.?$/],
  [R('blender'), /Blender 5\.1/],
  [R('agentes-scripts'), /agentes de programação auxiliaram a elaboração e a revisão dos scripts/],
];
for (const [it, re] of CHECK) if (!re.test(it.value)) throw new Error(`x17: ${it.id} inesperado`);

const CELL_W = 810; // (1680 − 60) / 2
const ARROW = 30; // largura da seta entre recortes
const MAX_H = [180, 168]; // por linha da grade

// recortes em pixels das figuras extraídas (data/figures.json), sem os títulos impressos dos painéis
const EXAMPLES = [
  {
    title: 'Amostras de rocha',
    seq: 'bandeja de granito: contorno na fotografia → modelo na inspeção',
    crops: [
      { n: 33, rect: [605, 28, 444, 258], alt: 'Figura 33 (b): contornos refinados da amostra de granito sobre a fotografia da bandeja' },
      { n: 89, rect: [363, 470, 623, 391], alt: 'Figura 89 (c): granito apresentado na inspeção da aplicação' },
    ],
    lines: [
      ['foto', 'silhueta visível: GrabCut sobre marcações e cores da fotografia (p. 68)'],
      ['oculto', 'partes encobertas: estimativa; dorso e apoio aproximados (p. 69–70)'],
      ['apar', 'parte das bandejas: texturas externas e variações procedurais (p. 71)'],
    ],
  },
  {
    title: 'Horizonte de solo',
    seq: 'Horizonte A: fotografia retificada → campo de altura → renderização',
    crops: [
      { n: 37, rect: [715, 28, 326, 312], alt: 'Figura 37 (b): fotografia retificada do Horizonte A' },
      { n: 37, rect: [124, 380, 327, 310], alt: 'Figura 37 (c): campo de altura gerado para o relevo' },
      { n: 37, rect: [660, 380, 437, 310], alt: 'Figura 37 (d): renderização da caixa do Horizonte A' },
    ],
    lines: [
      ['foto', 'cor e textura: recortes retificados de fotografias superiores (p. 71)'],
      ['est', 'relevo orientado pelas bordas e pelo contato com as paredes (p. 71)'],
      ['est', 'escala pela largura de referência de 30 cm das caixas (p. 71)'],
    ],
  },
  {
    title: 'Maquete da Voçoroca',
    seq: 'borda do sulco → campo de altura → terreno e componentes',
    crops: [
      { n: 38, rect: [5, 587, 375, 205], alt: 'Figura 38, relevo (a): borda do sulco delimitada sobre fotografia do levantamento' },
      { n: 38, rect: [474, 557, 212, 267], alt: 'Figura 38, relevo (b): campo de altura com o contorno do sulco' },
      { n: 38, rect: [781, 572, 375, 235], alt: 'Figura 38, relevo (c): terreno e componentes renderizados' },
    ],
    lines: [
      ['foto', 'câmeras ajustadas a quatro vistas; borda do sulco e perfis visíveis (p. 71)'],
      ['est', 'geometria inferida entre os perfis; largura de referência: 60 cm (p. 71–72)'],
      ['oculto', 'faces menos visíveis: representação interpretativa (p. 132)'],
      ['expl', 'água e pluma de sedimentos: erosão e assoreamento (p. 72)'],
    ],
  },
  {
    title: 'Animações',
    seq: 'aquário de deslizamento, encosta: 0 s → 10 s → 24 s',
    crops: [
      { n: 68, rect: [0, 29, 393, 295], alt: 'Figura 68 (a): encosta no instante 0 s' },
      { n: 68, rect: [408, 29, 394, 295], alt: 'Figura 68 (b): encosta aos 10 s, com chuva' },
      { n: 68, rect: [817, 29, 394, 295], alt: 'Figura 68 (c): encosta aos 24 s, terreno deformado e casas deslocadas' },
    ],
    lines: [
      ['expl', 'sequências: condições iniciais e transformações do roteiro (p. 73)'],
      ['expl', 'tempos e intensidades definidos para a explicação (p. 73)'],
      [null, `visualizador de teste; ${R('clipe-por-animado').value.replace(/^Cada um dos (\d+) modelos animados contém um clipe\.?$/, '$1 modelos animados, um clipe cada')} (p. 109, ${R('clipe-por-animado').src.printedPage})`],
    ],
  },
];

// créditos por figura (trechos conferidos contra a fonte registrada em data/figures.json)
const CREDITS = [
  { n: 33, panels: '(b)', text: 'fotografia de Daniel Treml de Lima em Silva et al. (2026, p. 13), com marcações elaboradas pelo autor' },
  { n: 89, panels: '(c)', text: 'capturas do autor, 16 nov. 2026', label: 'captura do autor, 16 nov. 2026' },
  { n: 37, panels: '(b–d)', text: '(b) fotografia do levantamento retificada; (c–d) elaborado pelo autor (2026)' },
  { n: 38, panels: ', relevo (a–c)', text: 'Relevo em (a) fotografia do levantamento e (b–d) elaboração própria', label: '(a) fotografia do levantamento e (b–c) elaboração própria; marcações e sobreposições elaboradas para a pesquisa (2026)' },
  { n: 68, panels: '(a–c)', text: 'capturas dos modelos animados em visualizador de teste, elaboradas pelo autor (2026)' },
];
for (const c of CREDITS) if (!figure(c.n).source.includes(c.text)) throw new Error(`x17: fonte da Figura ${c.n} divergente`);
if (!figure(38).source.includes('Marcações e sobreposições elaboradas para a pesquisa (2026)')) throw new Error('x17: fonte da Figura 38 divergente');

/** Altura comum da faixa de um caso: a maior que cabe na largura da célula, sem ampliar nenhum recorte. */
function stripHeight(ex) {
  const ratio = ex.crops.reduce((a, c) => a + c.rect[2] / c.rect[3], 0);
  const fit = (CELL_W - ARROW * (ex.crops.length - 1)) / ratio;
  const native = Math.min(...ex.crops.map((c) => c.rect[3]));
  return Math.floor(Math.min(fit, native));
}
// mesma altura nas duas células de cada linha
const ROW_H = [0, 1].map((r) => Math.min(MAX_H[r], stripHeight(EXAMPLES[2 * r]), stripHeight(EXAMPLES[2 * r + 1])));

function strip(ex, H) {
  const items = [];
  ex.crops.forEach((c, i) => {
    if (i) items.push(h('span', { class: 'x17__arrow', 'aria-hidden': 'true' }, '→'));
    const k = Math.floor((H / c.rect[3]) * 1000) / 1000;
    items.push(figCrop({ n: c.n, rect: c.rect, scale: k, alt: c.alt, className: 'x17__crop' }));
  });
  return h('div', { class: 'x17__strip', style: { height: `${Math.round(H)}px` } }, items);
}

function cell(ex, H) {
  return h(
    'section',
    { class: 'x17__ex' },
    h('h3', { class: 'x17__h' }, h('b', {}, ex.title), h('span', { class: 'x17__seq' }, ex.seq)),
    strip(ex, H),
    h(
      'ul',
      { class: 'x17__lines' },
      ex.lines.map(([k, t]) => h('li', {}, k ? h('span', { class: `x17__tag x17__tag--${k}` }, KIND[k]) : h('span', { class: 'x17__tag x17__tag--none', 'aria-hidden': 'true' }), h('span', { class: 'x17__t' }, t))),
    ),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [33, 89, 37, 38, 68].map((n) => figure(n).file),
  render(ctx) {
    // rótulo do material suplementar da versão ativa (A18), não a chave interna x17
    const slide = { ...ctx.slide, key: ctx.slide.label || ctx.slide.num || ctx.slide.key };
    const aside = h(
      'p',
      { class: 'x17__caveat' },
      h('b', {}, 'Representações complementares, não digitalizações geometricamente precisas. '),
      `A precisão dimensional exigiria referências de campo (TCC, p. ${R('iou-coerencia').src.printedPage}).`,
    );
    const head = apxHead(slide, { aside });

    const grid = h('div', { class: 'x17__grid' }, EXAMPLES.map((ex, i) => cell(ex, ROW_H[Math.floor(i / 2)])));

    const tools = h(
      'p',
      { class: 'x17__tools' },
      h('b', {}, 'Ferramentas: '),
      'Blender 5.1 e scripts em Python (marcação, projeção, montagem e conferência); agentes de programação auxiliaram a elaboração e a revisão dos scripts (TCC, p. 67).',
    );
    const credits = h(
      'p',
      { class: 'x17__src' },
      CREDITS.map((c) => `Figura ${c.n}${c.panels.startsWith(',') ? '' : ' '}${c.panels} (TCC, p. ${figure(c.n).printedPage}): ${c.label || c.text}.`).join(' '),
    );
    const foot = h(
      'div',
      { class: 'x17__foot' },
      tools,
      credits,
      refsLine(['silva2026', 'blendersd', 'opencvsd', 'rother2004', 'hartley2004', 'khronosgroupsd', 'yang2024'], { className: 'x17__refs' }),
    );

    return h('div', { class: 'apx x17' }, head, h('div', { class: 'x17__body' }, grid, foot));
  },
};
