/**
 * Protótipo B — técnico (futuro slide 11).
 * Figuras 58–60: fotografia de referência × renderizações de 30.000, 60.000 e 120.000
 * iterações no MESMO enquadramento (cortina permitida). Figura 61: irregularidades locais.
 * Os passos alternam as variantes; o 60k é marcado como a reconstrução adotada (fato
 * documentado). Não se atribuem as diferenças apenas às iterações (Quadro 7).
 */
import { h, blurOnPointer } from '../core/dom.js';
import { crop, figure, rd, figureCaption } from '../core/data.js';
import { createVariantSwitcher } from '../components/variant-switcher.js';
import { labFlag } from './lab-frame.js';

const SETS = [
  { n: 58, label: 'Vista geral' },
  { n: 59, label: 'Detalhe expositivo' },
  { n: 60, label: 'Textos de painel' },
];
const COUNTS = {
  '30k': rd('reconstrucao.gaussianas-30k'),
  '60k': rd('reconstrucao.gaussianas-60k'),
  '120k': rd('reconstrucao.gaussianas-120k'),
};
const CRITERIO = rd('reconstrucao.criterio-60k');
const IRREG = rd('reconstrucao.irregularidades');

function img(c) {
  return { src: c.file, label: c.label.replace(/^\(\w\)\s*/, ''), width: c.width, height: c.height };
}

function variantsFor(n) {
  return [
    { id: '30k', ...img(crop(n, 'b')), label: '30.000 iterações' },
    { id: '60k', ...img(crop(n, 'c')), label: '60.000 iterações', badge: 'adotada' },
    { id: '120k', ...img(crop(n, 'd')), label: '120.000 iterações' },
  ];
}

export default {
  status: 'prototype',
  steps: 3,
  printSteps: [0, 3],
  preload: SETS.flatMap((s) => ['a', 'b', 'c', 'd'].map((p) => crop(s.n, p).file)),
  render(ctx) {
    const root = h('div', { class: 'labB' });
    let setIdx = 0;
    const holder = h('div', { class: 'labB__compare' });
    const caption = h('p', { class: 'labB__caption' });

    const build = () => {
      const n = SETS[setIdx].n;
      const ref = crop(n, 'a');
      const sw = createVariantSwitcher({
        reference: { ...img(ref), label: 'Fotografia de referência' },
        variants: variantsFor(n),
        initial: root.__variant || '30k',
        alignment: ref.alignment,
        print: ctx.print,
        printColumns: 2,
        onChange: (id) => {
          root.__variant = id;
          countEl.replaceChildren(h('b', { class: 't-num' }, COUNTS[id].value), ' gaussianas no PLY final (Tabela 2)');
        },
      });
      holder.replaceChildren(sw.el);
      root.__sw = sw;
      if (ctx.print) {
        // impressão: as três variantes aparecem juntas → as três contagens (Tabela 2)
        countEl.classList.add('labB__count--all');
        countEl.replaceChildren(
          h('span', {}, 'Gaussianas no PLY final (Tabela 2)'),
          h('dl', {}, ['30k', '60k', '120k'].flatMap((id) => [h('dt', {}, `${id.replace('k', '.000')} iterações`), h('dd', { class: 't-num' }, COUNTS[id].value)])),
        );
      }
      const f = figure(n);
      caption.textContent = `${figureCaption(f)}. Fonte: fotografia e renderizações comparativas da pesquisa (2026). Recortes do PDF, ${ref.width} px de largura por painel.`;
    };

    const countEl = h('p', { class: 'labB__count' });
    const setTabs = h(
      'div',
      { class: 'labB__sets', role: 'group', 'aria-label': 'Figura comparada' },
      SETS.map((s, i) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(i === 0) }, `Fig. ${s.n} · ${s.label}`);
        b.addEventListener('click', () => {
          setIdx = i;
          setTabs.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
          build();
        });
        blurOnPointer(b);
        return b;
      }),
    );

    // Fig. 61 — irregularidades localizadas (60k × 120k, duas regiões)
    const f61 = figure(61);
    const irregular = h(
      'figure',
      { class: 'labB__irreg', 'data-step': '3', 'data-step-fx': 'fade' },
      h('p', { class: 't-label' }, 'Irregularidades localizadas · recortes correspondentes (ampliados 1,5×)'),
      h(
        'div',
        { class: 'labB__irreg-grid' },
        ['a', 'b', 'c', 'd'].map((p) => {
          const c = crop(61, p);
          return h('div', {}, h('img', { src: c.file, alt: c.label, width: c.width, height: c.height }), h('span', {}, c.label));
        }),
      ),
      h('figcaption', {}, `${figureCaption(f61)}. ${IRREG.value.charAt(0).toUpperCase() + IRREG.value.slice(1)}.`),
    );

    root.append(
      labFlag('11'),
      h(
        'div',
        { class: 'labB__side' },
        h('p', { class: 't-label' }, 'IV · Resultados'),
        h('h2', { class: 't-h1 labB__title' }, 'Reconstrução: três treinamentos diante da mesma fotografia'),
        countEl,
        h('p', { class: 'labB__warn' }, h('b', {}, 'Configurações distintas. '), 'Além das iterações, os ensaios diferiram em escala inicial, acumulação no refinamento, supervisão de profundidade e grau das harmônicas esféricas (Quadro 7, TCC p. 64).'),
        h('blockquote', { class: 'labB__quote', 'data-step': '3' }, `“${CRITERIO.value.charAt(0).toUpperCase() + CRITERIO.value.slice(1)}.”`, h('cite', {}, `Critério de escolha do 60k (TCC, p. ${CRITERIO.src.printedPage})`)),
      ),
      h('div', { class: 'labB__main' }, setTabs, holder, caption),
      irregular,
    );
    build();
    return root;
  },
  onStep(step, el, ctx) {
    const root = el.querySelector('.labB');
    const sw = root && root.__sw;
    if (!sw || ctx.print) return;
    sw.setVariant(['30k', '60k', '120k', '60k'][step] || '60k');
    root.classList.toggle('is-irregular', step >= 3);
  },
};
