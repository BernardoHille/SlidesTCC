/**
 * Protótipo C — impacto (futuro slide 18).
 * Par padrão: Figura 91 — documentação institucional (Silva et al., 2026, p. 36) × vista
 * oblíqua da reconstrução. Pontos de vista diferentes → somente lado a lado (sem cortina).
 * Alternativas para decisão: Figuras 86 e 87 (também enquadramentos diferentes).
 * Texto mínimo: frase literal das considerações finais, com página.
 */
import { h, blurOnPointer } from '../core/dom.js';
import { crop, figure, rd, figureCaption } from '../core/data.js';
import { labFlag } from './lab-frame.js';

const PAIRS = [
  { n: 91, a: 'Documentação institucional', b: 'Reconstrução navegável' },
  { n: 86, a: 'Documentação institucional', b: 'Reconstrução navegável' },
  { n: 87, a: 'Documentação institucional', b: 'Reconstrução navegável' },
];
const QUOTE = rd('consideracoes.fotorrealismo-valor');

function cap(s) {
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export default {
  status: 'prototype',
  steps: 2,
  preload: PAIRS.flatMap((p) => [crop(p.n, 'a').file, crop(p.n, 'b').file]),
  render(ctx) {
    const root = h('div', { class: 'labC' });
    const pairEl = h('div', { class: 'labC__pair' });
    const credit = h('p', { class: 'labC__credit' });
    let idx = 0;

    const build = () => {
      const p = PAIRS[idx];
      const A = crop(p.n, 'a');
      const B = crop(p.n, 'b');
      const f = figure(p.n);
      const pane = (c, label, step, which) =>
        h(
          'figure',
          { class: `labC__pane labC__pane--${which}`, 'data-step': step },
          h('div', { class: 'labC__img' }, h('img', { src: c.file, alt: `${label} — ${c.label}`, width: c.width, height: c.height })),
          h('figcaption', {}, h('b', {}, label), h('span', {}, cap(c.provenance))),
        );
      pairEl.replaceChildren(pane(A, p.a, '0', 'a'), pane(B, p.b, '1', 'b'));
      credit.textContent = `${figureCaption(f)} · pontos de vista diferentes — comparação lado a lado, sem sobreposição.`;
      root.dataset.pair = String(p.n);
      // reaplica o passo atual às novas imagens
      const st = Number(root.closest('.slide')?.dataset.step || 0);
      pairEl.querySelectorAll('[data-step]').forEach((n) => n.classList.toggle('is-shown', Number(n.dataset.step) <= st || ctx.print));
    };

    const picker = h(
      'div',
      { class: 'labC__picker', role: 'group', 'aria-label': 'Par de imagens' },
      h('span', {}, 'Par'),
      PAIRS.map((p, i) => {
        const b = h('button', { type: 'button', 'aria-pressed': String(i === 0) }, `Fig. ${p.n}`);
        b.addEventListener('click', () => {
          idx = i;
          picker.querySelectorAll('button').forEach((x, j) => x.setAttribute('aria-pressed', String(j === i)));
          build();
        });
        blurOnPointer(b);
        return b;
      }),
    );

    root.append(
      labFlag('18'),
      ...(ctx.print ? [] : [picker]),
      h('p', { class: 't-label labC__kicker' }, 'V · Discussão · Fotorrealismo como valor documental'),
      pairEl,
      h('blockquote', { class: 'labC__quote', 'data-step': '2' }, `“${cap(QUOTE.value)}.”`, h('cite', {}, `TCC, p. ${QUOTE.src.printedPage}`)),
      credit,
    );
    build();
    return root;
  },
};
