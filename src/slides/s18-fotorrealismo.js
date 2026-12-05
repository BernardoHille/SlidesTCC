/**
 * Slide 18 — Fotorrealismo como valor documental (definitivo, Etapa 4). Parte V — Discussão (§5.1; evidências §4.7.1–4.7.2).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Aparência — Figura 91 (coleção de perfis): fotografia do roteiro × vista oblíqua da reconstrução,
 *       LADO A LADO (pontos de vista diferentes, crops.json: alignment "different" → sem cortina), com um
 *       detalhe da reconstrução na resolução da figura (escala 1, região contornada no painel b).
 *       Interpretação literal do TCC: cores, texturas, iluminação registrada e disposição do mobiliário
 *       ajudam a reconhecer a montagem → "valor documental" (p. 142).
 *   1 · Organização — Figura 87 (corredor): mesma ordem de elementos nos dois registros, com marcadores
 *       de correspondência (anotação desta apresentação) e a síntese "cada registro responde a uma
 *       pergunta" (fotografia, panorama, planta, inventário/roteiro, cena navegável — p. 142–143), sem
 *       apresentar o Gaussian Splatting como substituto das demais formas.
 * Distinção preservada: aparência / reconhecimento ≠ precisão geométrica, dimensional ou colorimétrica.
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { addMarks, figCrop } from '../components/figcrop.js';
import { stateRail, syncStates } from '../components/states.js';
import cropsJson from '../../data/crops.json';

const D = (k) => rd(`interpretacao.${k}`);
const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const STATES = ['Aparência', 'Organização'];

/** Retângulo [x, y, w, h] (pixels da figura) de um painel recortado, a partir de crops.json. */
function panelRect(n, p) {
  const c = crop(n, p);
  const box = cropsJson.find((x) => x.figure === n && x.panel === p);
  if (!box) throw new Error(`s18: recorte ${n}${p} ausente de crops.json`);
  const [x0, y0, x1, y1] = box.bboxPx;
  return { rect: [x0, y0, x1 - x0, y1 - y0], c };
}
function pane(n, p, k, title, { marks, roi } = {}) {
  const { rect, c } = panelRect(n, p);
  if (c.alignment === 'matched') throw new Error(`s18: Figura ${n}${p} tem enquadramento compatível — rever a escolha lado a lado`);
  const box = figCrop({ n, rect, scale: k, alt: `Figura ${n} ${c.label}` });
  if (marks) addMarks(box, { rect, scale: k, marks });
  if (roi) {
    const [x, y, w, hh] = roi;
    box.append(h('span', { class: 's18__roi', 'aria-hidden': 'true', style: { left: `${(x - rect[0]) * k}px`, top: `${(y - rect[1]) * k}px`, width: `${w * k}px`, height: `${hh * k}px` } }));
  }
  const prov = c.provenance.charAt(0).toUpperCase() + c.provenance.slice(1);
  return h('figure', { class: 's18__pane' }, box, h('figcaption', {}, h('b', {}, title), h('span', {}, prov)));
}

// --- estado 0: Figura 91 — escala comum para alturas próximas (673 e 676 px)
const K91 = 0.62;
// detalhe da reconstrução (painel b): monólitos centrais, exibido em escala 1 (resolução da figura)
const ROI91 = [560, 1040, 330, 300];
const F91 = figure(91);
const F87 = figure(87);

// --- estado 1: Figura 87 — painéis em escala 0,9 (sem ampliação); marcadores de correspondência (pixels da figura 1352 × 525)
const K87 = 0.9;
const MARK87 = [
  { n: 1, x: 120, y: 300 },
  { n: 2, x: 590, y: 330 },
  { n: 3, x: 372, y: 262 },
  { n: 1, x: 752, y: 318 },
  { n: 2, x: 1262, y: 300 },
  { n: 3, x: 1015, y: 298 },
];
const KEY87 = [
  { n: 1, t: 'mesas brancas e painéis à esquerda' },
  { n: 2, t: 'monólitos à direita' },
  { n: 3, t: 'móvel de fundo no eixo de circulação' },
];

// cada registro responde a uma pergunta (p. 142–143) — o Gaussian Splatting complementa, não substitui
const FORMS = [
  { t: 'Fotografia', d: 'o que estava visível em um enquadramento' },
  { t: 'Panorama 360°', d: 'diferentes direções a partir de um ponto fixo' },
  { t: 'Planta', d: 'a distribuição da sala, vista de cima' },
  { t: 'Inventário e roteiro', d: 'identificam as peças e explicam cada setor' },
  { t: 'Cena navegável', d: 'aparência e posições relativas, de diferentes pontos de vista', gs: true },
];

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [F91.file, F87.file],
  render() {
    const head = h('header', { class: 's18__head srail-head' }, h('h2', { class: 's18__title' }, 'Documentar a aparência e a organização da montagem'), stateRail(STATES));

    const roiK = 1; // detalhe em escala 1
    const detail = h(
      'figure',
      { class: 's18__detail' },
      figCrop({ n: 91, rect: ROI91, scale: roiK, alt: 'Detalhe da reconstrução: monólitos da coleção de perfis, na resolução da figura' }),
      h('figcaption', {}, h('b', {}, 'Detalhe de (b)'), h('span', {}, 'região contornada, na resolução da figura')),
    );

    const st0 = h(
      'div',
      { class: 's18__state s18__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's18__pair' },
        pane(91, 'a', K91, '(a) Documentação institucional'),
        pane(91, 'b', K91, '(b) Reconstrução por Gaussian Splatting', { roi: ROI91 }),
        detail,
      ),
      h(
        'div',
        { class: 's18__row' },
        h(
          'blockquote',
          { class: 's18__quote' },
          h('p', {}, `“${D('reconhecer-montagem').value} `, h('mark', {}, D('valor-documental').value), '”'),
          h('cite', {}, `TCC, p. ${pg(D('valor-documental'))}`),
        ),
        h(
          'div',
          { class: 's18__seen' },
          h('p', { class: 's18__k' }, 'Na coleção de perfis, reconhece-se'),
          h('ul', {}, ['a sequência dos monólitos junto à parede', 'as diferenças de altura entre as amostras', 'a alternância de materiais claros e escuros', 'o mapa e o painel associados à coleção'].map((t) => h('li', {}, t))),
          h('p', { class: 's18__src' }, `p. ${pg(D('perfis-reconhecidos'))}; etiquetas pequenas com menor definição na vista oblíqua.`),
        ),
      ),
      h(
        'p',
        { class: 's18__rigor' },
        h('span', { class: 's18__rk' }, 'Aparência ≠ aferição'),
        `reconhecer materiais, texturas e cores aparentes não é medir: ${D('aferir-cor').value.charAt(0).toLowerCase()}${D('aferir-cor').value.slice(1)} (p. ${pg(D('aferir-cor'))})`,
      ),
      h('p', { class: 's18__src s18__fsrc' }, `${figureCaption(F91)}. ${sourceLine(F91)}`),
    );

    const st1 = h(
      'div',
      { class: 's18__state s18__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      h(
        'div',
        { class: 's18__org' },
        h(
          'div',
          { class: 's18__orgl' },
          h(
            'div',
            { class: 's18__pair s18__pair--87' },
            pane(87, 'a', K87, '(a) Corredor no roteiro', { marks: MARK87.slice(0, 3) }),
            pane(87, 'b', K87, '(b) Corredor na reconstrução', { marks: MARK87.slice(3) }),
          ),
          h(
            'div',
            { class: 's18__match' },
            h('ol', { class: 's18__key' }, KEY87.map((m) => h('li', {}, h('span', { class: 'fmark-key t-num' }, String(m.n)), m.t))),
            h('p', {}, `A ordem coincide nos dois registros; a aplicação mostra outra extensão de piso e teto (p. ${pg(D('ordem-coincide'))}).`),
          ),
          h('p', { class: 's18__src' }, `${figureCaption(F87)}. ${sourceLine(F87)} Marcadores desta apresentação.`),
        ),
        h(
          'aside',
          { class: 's18__forms' },
          h('p', { class: 's18__k' }, 'Cada registro responde a uma pergunta'),
          h('dl', {}, FORMS.map((f) => h('div', { class: f.gs ? 'is-gs' : '' }, h('dt', {}, f.t), h('dd', {}, f.d)))),
          h('p', { class: 's18__fnote' }, `A cena navegável complementa esses registros: permite encontrar as peças no espaço e consultar representações específicas (p. ${pg(D('perguntas-diferentes'))}).`),
        ),
      ),
      h(
        'p',
        { class: 's18__claim' },
        h('span', { class: 's18__rk' }, 'Valor documental'),
        'Voltar a observar como as peças estavam distribuídas e quais caminhos ligavam os setores, ',
        h('em', {}, 'inclusive após uma reorganização da sala'),
        `, desde que os registros permaneçam acessíveis (p. ${pg(D('apos-reorganizacao'))}).`,
      ),
    );

    return h(
      'div',
      { class: 's18', 'data-state': '0' },
      head,
      h('div', { class: 's18__stage' }, h('div', { class: 's18__states' }, st0, st1), refsLine(['cury2005', 'ibram2017', 'kwon2025', 'silva2026'], { className: 's18__refs' })),
    );
  },
  onStep(step, section) {
    syncStates(section, '.s18', step);
  },
};
