/**
 * Slide 05 — Digitalização 3D e Gaussian Splatting (definitivo, Etapa 2).
 * Três estados manuais e exclusivos no mesmo slide (data-step + data-step-until):
 *   0  Tecnologias   — grupos de técnicas conforme §2.2.1 e §2.3.1 (sem ranking, sem tabela extensa)
 *   1  Etapas        — as quatro etapas da Figura 12 (nomes exatos), redesenho esquemático
 *                      refinado do Protótipo A (lab-a, preservado no laboratório)
 *   2  Representação — atributos de uma gaussiana (esquema) + Figura 13 + fotorrealismo × precisão
 * Impressão/PDF: uma página por estado (printSteps).
 * Textos de data/research-data.json (seção fundamentacao); chamadas de data/references.json.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine, quote, cite } from '../core/data.js';
import { academicFigure } from '../components/figure.js';
import { refsLine } from '../components/refs.js';
import { GS_STEPS, gsStepsSvg, gaussianSvg, s } from '../components/gs-diagrams.js';

const F12 = figure(12);
const F13 = figure(13);
const Q = Object.fromEntries(
  ['digitalizacao-def', 'ativos-passivos', 'laser', 'luz-estruturada', 'fotogrametria', 'sintese-vistas', 'nerf', '3dgs-primitivas', 'criterios-proprios', 'atributos', 'sfm', 'treinamento', 'renderizacao', 'fig13-ressalva', 'definicao-imagens'].map((k) => [k, quote(k)]),
);
const STATES = ['Tecnologias', 'Etapas', 'Representação'];

// legendas curtas das etapas (paráfrase do §2.3.2, p. 38); os TÍTULOS são os da Figura 12
const STEP_NOTES = [
  'fotografias sobrepostas, de diferentes posições',
  'o SfM (Structure from Motion) estima as poses das câmeras e pontos iniciais',
  'vistas renderizadas são comparadas às fotografias; as primitivas são ajustadas',
  'gaussianas projetadas e combinadas por profundidade, visibilidade e opacidade',
];

// pictogramas esquemáticos dos grupos de técnicas
function picto(kind) {
  const svg = s('svg', { viewBox: '0 0 120 64', width: 120, height: 64, class: 's05__picto', 'aria-hidden': 'true' });
  svg.append(s('path', { d: 'M78 8 L112 8 L112 56 L78 56', class: 'p-surface' }));
  if (kind === 'active') {
    svg.append(s('rect', { x: 6, y: 24, width: 18, height: 16, rx: 2, class: 'p-device' }));
    for (const y of [14, 32, 50]) svg.append(s('path', { d: `M26 32 L76 ${y}`, class: 'p-ray' }));
  } else if (kind === 'photo') {
    for (const [x, y] of [[6, 10], [16, 22], [26, 34]]) svg.append(s('rect', { x, y, width: 30, height: 22, class: 'p-frame' }));
  } else {
    svg.append(s('rect', { x: 8, y: 22, width: 22, height: 18, rx: 2, class: 'p-device' }));
    svg.append(s('rect', { x: 38, y: 4, width: 22, height: 18, rx: 2, class: 'p-device p-device--new' }));
    svg.append(s('path', { d: 'M32 31 C 44 31 54 26 60 22', class: 'p-ray p-ray--dash' }));
  }
  return svg;
}

const tech = (name, desc, extra = {}) =>
  h('li', { class: `s05__tech ${extra.focus ? 'is-focus' : ''}` }, h('span', { class: 's05__tname' }, name), h('span', { class: 's05__tdesc' }, desc), extra.tag ? h('span', { class: 's05__tag' }, extra.tag) : null);

export default {
  status: 'final',
  steps: 2,
  printSteps: [0, 1, 2],
  preload: [F13.file, F12.file],
  render(ctx) {
    const rail = h('ol', { class: 's05__rail', 'aria-label': 'Estados do slide' }, STATES.map((t, i) => h('li', { 'data-i': String(i) }, h('span', { class: 't-num' }, String(i + 1)), t)));
    const head = h('header', { class: 's05__head' }, h('h2', { class: 's05__title' }, 'Digitalização 3D e Gaussian Splatting'), rail);

    // ---------- estado 0: tecnologias ----------
    const st0 = h(
      'section',
      { class: 's05__state s05__state--tech', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h('blockquote', { class: 's05__def' }, h('span', { class: 's05__def-k' }, 'Digitalização 3D'), h('span', {}, `“${Q['digitalizacao-def'].value}”`), h('cite', {}, '(Alencastro et al., 2019, p. 436)')),
      h(
        'div',
        { class: 's05__groups' },
        h('div', { class: 's05__group' }, picto('active'), h('h3', {}, 'Métodos ativos'), h('p', { class: 's05__gsub' }, 'emitem um sinal controlado sobre a superfície'),
          h('ul', {}, tech('Escaneamento a laser e LiDAR', 'distâncias estimadas pelo retorno da luz emitida'), tech('Luz estruturada', 'padrão projetado; sua deformação, vista pela câmera, estima a geometria'))),
        h('div', { class: 's05__group' }, picto('photo'), h('h3', {}, 'Fotogrametria'), h('p', { class: 's05__gsub' }, 'estima a geometria a partir de fotografias sobrepostas'),
          h('ul', {}, tech('Correspondência de feições', 'estima onde cada câmera estava; resulta em nuvem de pontos ou malha texturizada'))),
        h('div', { class: 's05__group' }, picto('view'), h('h3', {}, 'Síntese de vistas'), h('p', { class: 's05__gsub' }, 'parte de imagens, com ênfase na aparência sob novos pontos de observação'),
          h('ul', {}, tech('NeRF', 'rede neural estima densidade e cor'), tech('3D Gaussian Splatting', 'primitivas explícitas projetadas no plano da imagem', { focus: true, tag: 'técnica desta pesquisa' }))),
      ),
      h(
        'footer',
        { class: 's05__foot' },
        h('p', { class: 's05__criteria' }, 'Descrição métrica de superfícies e consulta visual da montagem demandam critérios de escolha próprios.', h('span', { class: 's05__pg' }, ` (TCC, p. ${Q['criterios-proprios'].src.printedPage})`)),
        refsLine(['alencastro2019', 'pavlidis2007', 'bernardini2002', 'mildenhall2020', 'kerbl2023']),
      ),
    );

    // ---------- estado 1: quatro etapas (Figura 12) ----------
    const fig12 = academicFigure({ n: 12, showCaption: false, className: 's05__f12', alt: `${figureCaption(F12)}, figura original` });
    const st1 = h(
      'section',
      { class: 's05__state s05__state--steps', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      gsStepsSvg({ width: 1680, height: 330 }),
      h('ol', { class: 's05__steps' }, GS_STEPS.map((st, i) => h('li', { style: { '--i': i } }, h('span', { class: 's05__snum t-num' }, String(st.n)), h('span', { class: 's05__sname' }, st.title), h('span', { class: 's05__snote' }, STEP_NOTES[i])))),
      h(
        'footer',
        { class: 's05__foot s05__foot--steps' },
        h('div', { class: 's05__credit' }, fig12, h('p', {}, `Etapas e nomes conforme a ${figureCaption(F12)}. ${sourceLine(F12)} Redesenho esquemático para esta apresentação; ilustrações sem dados da pesquisa.`)),
        refsLine(['kerbl2023', 'schonberger2016']),
      ),
    );

    // ---------- estado 2: representação ----------
    const st2 = h(
      'section',
      { class: 's05__state s05__state--repr', 'data-step': '2', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's05__schema' },
        h('p', { class: 's05__kicker' }, 'Cada gaussiana é uma primitiva tridimensional'),
        gaussianSvg({ width: 700, height: 400 }),
        h('p', { class: 's05__schema-note' }, h('b', {}, 'Esquema ilustrativo'), ': atributos conforme o TCC (p. 37–38); sem dados da pesquisa. Não é pixel nem malha de vértices e faces.'),
      ),
      h(
        'div',
        { class: 's05__f13' },
        academicFigure({ n: 13, caption: `Figura 13 (TCC, p. ${F13.printedPage}): cena renderizada, à esquerda, e nuvem de pontos e gaussianas, à direita`, alt: figureCaption(F13) }),
        h('p', { class: 's05__caveat' }, 'Ilustra a representação; não constitui comparação controlada nem comprova precisão geométrica ', h('span', { class: 's05__nw' }, `(TCC, p. ${Q['fig13-ressalva'].src.printedPage}).`)),
      ),
      h(
        'div',
        { class: 's05__photoreal' },
        h('p', { class: 's05__pr-word' }, 'Fotorrealismo'),
        h('p', { class: 's05__pr-text' }, 'Renderização interativa e vistas de aparência fotorrealista', h('span', { class: 's05__pg' }, ' (Kerbl et al., 2023)'), '.'),
        h('p', { class: 's05__pr-not' }, h('span', { class: 's05__neq' }, 'Aparência convincente ≠'), ' precisão geométrica ou fidelidade dimensional', h('span', { class: 's05__pg' }, ` (TCC, p. ${Q['criterios-proprios'].src.printedPage}; ${Q['fig13-ressalva'].src.printedPage})`)),
      ),
    );

    const root = h('div', { class: 's05', 'data-state': '0' }, head, h('div', { class: 's05__stage' }, st0, st1, st2));
    return root;
  },
  onStep(step, section) {
    const root = section.querySelector('.s05');
    if (!root) return;
    root.dataset.state = String(step);
    root.querySelectorAll('.s05__rail li').forEach((li) => {
      const on = Number(li.dataset.i) === step;
      li.classList.toggle('is-current', on);
      if (on) li.setAttribute('aria-current', 'step');
      else li.removeAttribute('aria-current');
    });
    // animação curta de entrada das etapas só em avanço normal (não em saltos instantâneos, impressão ou miniaturas)
    root.classList.toggle('s05--animate', step === 1 && !section.classList.contains('is-instant'));
  },
};
