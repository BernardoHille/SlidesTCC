/**
 * Defesa · slide 12 · Modelagem complementar (condensa o slide 13 da versão completa).
 * Parte IV · Resultados (§4.5.1, com §3.3.5 e §4.7.2).
 *
 * Composição única: a Caixa 1 de Formação do Solo, da fotografia à inspeção, em sequência grande
 * (duas linhas, leitura em Z): fotografia e silhueta (Figura 35a) → geometria (35c) → projeção da cor
 * (36a–b) → modelo texturizado (35d) → inspeção na aplicação (88c). Cada etapa indica o tipo de
 * informação (sustentada pela fotografia, estimada na modelagem ou aproximação de aparência; TCC,
 * p. 70–73). Fecho: a caixa na estante reconstruída (88b) e a mensagem localizar × examinar
 * (p. 108 e 126), ferramentas (p. 67) e a ressalva de geometria estimada sem precisão dimensional.
 * Recortes sem ampliação (figCrop, escala ≤ 1); clique abre a figura inteira.
 * Granito, Horizonte A, Voçoroca, RMSE/IoU, procedência dos 109 GLB, Figura 32 e hipótese em laje:
 * versão completa (slide 13) e notas.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;

const ROW_H = 244; // altura de exibição das imagens da sequência (px do palco)

const KIND = {
  foto: 'sustentado pela fotografia',
  est: 'estimado na modelagem',
  apar: 'aproximação de aparência',
};

// recortes em pixels das figuras extraídas, como no slide 13, ajustados de 1 a 2 px às bordas de cada
// painel para não incluir restos dos títulos impressos
const STAGES = [
  { n: 35, p: 'a', rect: [107, 29, 369, 295], t: 'Fotografia e silhueta', kinds: ['foto'] },
  { n: 35, p: 'c', rect: [36, 365, 510, 339], t: 'Geometria', d: 'bloco arredondado', kinds: ['est'] },
  { n: 36, p: 'a–b', rect: [0, 30, 600, 291], t: 'Projeção da cor', d: 'cobertura e atlas', kinds: ['foto', 'apar'] },
  { n: 35, p: 'd', rect: [692, 365, 393, 339], t: 'Modelo texturizado', kinds: ['foto', 'est'] },
  { n: 88, p: 'c', rect: [391, 483, 569, 395], t: 'Inspeção na aplicação', sub: 'rotação e aproximação' },
];
const SCENE = { n: 88, p: 'b', rect: [683, 39, 668, 265] };

// conferências mínimas do texto verificado usado na mensagem e na ressalva
if (!/frente marrom e a posição da caixa/.test(R('caixa1-estante').value)) throw new Error('caixa1-estante inesperado');
if (!/interior foi restrita/.test(R('caixa1-interior').value)) throw new Error('caixa1-interior inesperado');
if (!/acesso aos objetos em separado/.test(R('modelos-acesso').value)) throw new Error('modelos-acesso inesperado');
if (!/agentes de programação auxiliaram/.test(R('agentes-scripts').value)) throw new Error('agentes-scripts inesperado');
if (!/precisão dimensional exigiria referências de campo/.test(R('iou-coerencia').value)) throw new Error('iou-coerencia inesperado');

function crop(n, rect, maxH, maxW, alt) {
  const k = Math.min(1, maxH / rect[3], maxW ? maxW / rect[2] : 1);
  return figCrop({ n, rect, scale: Math.floor(k * 1000) / 1000, alt });
}

const shown = (rect, maxH, maxW) => Math.round(rect[2] * (Math.floor(Math.min(1, maxH / rect[3], maxW ? maxW / rect[2] : 1) * 1000) / 1000));

function cell(s, i) {
  return h(
    'li',
    { class: 'd12__cell', style: { width: `${shown(s.rect, ROW_H)}px` } },
    h('figure', {}, h('div', { class: 'd12__img' }, crop(s.n, s.rect, ROW_H, null, `Figura ${s.n} (${s.p}), ${s.t}`)),
      h(
        'figcaption',
        { class: 'd12__cap' },
        h('p', { class: 'd12__ct' }, h('span', { class: 'd12__num t-num' }, String(i + 1)), h('b', {}, s.t), s.d ? h('span', { class: 'd12__cd' }, ` · ${s.d}`) : null),
        s.kinds
          ? h('p', { class: 'd12__tags' }, s.kinds.map((k) => h('span', { class: `d12__tag d12__tag--${k}` }, KIND[k])))
          : h('p', { class: 'd12__sub' }, s.sub),
      ),
    ),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [35, 36, 88].map((n) => figure(n).file),
  render() {
    // linha 1: etapas 1–3 e, ao lado do procedimento, ferramentas e ressalva
    const proc = h(
      'aside',
      { class: 'd12__proc' },
      h('p', { class: 's13__k' }, 'Ferramentas'),
      h('p', { class: 'd12__tools' }, 'Blender e scripts em Python; agentes de programação na elaboração e revisão dos scripts'),
      h('p', { class: 'd12__caveat' }, 'Regiões ocultas estimadas na modelagem; precisão dimensional não aferida.'),
    );
    const row1 = h('div', { class: 'd12__line' }, h('ol', { class: 'd12__row' }, STAGES.slice(0, 3).map((s, i) => cell(s, i))), proc);
    // linha 2: etapas 4–5 e fecho (a caixa na cena reconstruída × no modelo de inspeção)
    const SCENE_H = 168;
    const sceneW = shown(SCENE.rect, SCENE_H, 440);
    const panel = h(
      'section',
      { class: 'd12__panel' },
      h('p', { class: 'd12__msg' }, 'A reconstrução espacial permitiu localizar e reconhecer a caixa; a modelagem complementar possibilitou examinar individualmente seu conteúdo.'),
      h(
        'figure',
        { class: 'd12__scene' },
        h('div', { style: { width: `${sceneW}px` } }, crop(SCENE.n, SCENE.rect, SCENE_H, 440, 'Figura 88 (b), Caixa 1 na estante reconstruída')),
        h('figcaption', { class: 'd12__scap' }, h('b', {}, 'Na estante reconstruída'), h('span', {}, 'frente e posição da caixa reconhecíveis; interior restrito pelo ângulo de observação à altura da visita')),
      ),
    );
    const row2 = h('div', { class: 'd12__line d12__line--2' }, h('ol', { class: 'd12__row', start: '4' }, STAGES.slice(3).map((s, i) => cell(s, i + 3))), panel);
    const figs = [35, 36, 88].map((n) => figure(n));
    // correspondência etapa → painel, para rastrear cada imagem na figura do TCC
    const panels = ['etapas 1, 2 e 4: painéis (a), (c) e (d)', 'etapa 3: painéis (a–b)', 'etapa 5 e estante: painéis (c) e (b)'];
    const src = h(
      'p',
      { class: 's13__src d12__source' },
      figs.map((f, i) => `${figureCaption(f)}; ${panels[i]}. ${sourceLine(f)} `).join(''),
      `Mensagem: TCC, p. ${pg(R('modelos-acesso'))} e ${pg(R('caixa1-estante'))}.`,
    );
    return h(
      'div',
      { class: 'd12' },
      h('header', { class: 'd12__head srail-head' }, h('h2', { class: 's13__title' }, 'Modelar o que a cena não deixa examinar')),
      h('div', { class: 'd12__stage' }, h('p', { class: 's13__k d12__seqk' }, 'Caixa 1 de Formação do Solo: da fotografia à inspeção'), row1, row2, h('div', { class: 'd12__foot' }, src, refsLine(['silva2026', 'blendersd', 'yang2024'], { className: 'd12__refs' }))),
    );
  },
};
