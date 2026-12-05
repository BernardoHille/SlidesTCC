/**
 * Alternador de variantes (ex.: 30k / 60k / 120k ou LOD 0–3) sobre uma referência fixa.
 * Usa o comparador internamente: cortina apenas se o enquadramento for idêntico.
 * Pode ser controlado pelos passos do slide (setVariant) ou pelos botões.
 * Impressão: grade com referência + todas as variantes.
 */
import { h } from '../core/dom.js';
import { createComparison } from './comparison.js';

/**
 * @param {object} o
 * @param {{src,label,width,height}} o.reference
 * @param {Array<{id,label,src,width,height,badge?}>} o.variants
 * @param {string} [o.initial]
 * @param {'matched'|'approximate'|'different'} o.alignment
 * @param {boolean} [o.print]
 * @param {number} [o.printColumns]  colunas da grade de impressão (padrão: todas numa linha)
 * @param {(id:string)=>void} [o.onChange]
 */
export function createVariantSwitcher(o) {
  const root = h('div', { class: 'vsw' });
  if (o.print) {
    const grid = h('div', { class: 'vsw__grid', style: { gridTemplateColumns: `repeat(${o.printColumns || o.variants.length + 1}, 1fr)` } });
    for (const it of [o.reference, ...o.variants]) {
      grid.append(
        h(
          'figure',
          { class: `vsw__cell ${it.badge ? 'is-badged' : ''}` },
          h('img', { src: it.src, alt: it.label, width: it.width, height: it.height }),
          h('figcaption', {}, h('b', {}, it.label), it.badge ? h('span', { class: 'vsw__badge' }, it.badge) : null),
        ),
      );
    }
    root.append(grid);
    return { el: root, setVariant() {}, get current() { return null; } };
  }

  let current = o.initial || o.variants[0].id;
  const cmp = createComparison({ a: o.reference, b: o.variants.find((v) => v.id === current), alignment: o.alignment, mode: 'slider', toggle: o.toggle });
  const tabs = h('div', { class: 'vsw__tabs', role: 'tablist', 'aria-label': 'Variantes', 'data-captures-keys': 'ArrowLeft ArrowRight' });
  const buttons = o.variants.map((v) => {
    const b = h(
      'button',
      { type: 'button', role: 'tab', 'data-id': v.id, class: v.badge ? 'is-badged' : '' },
      h('span', { class: 'vsw__tab-label' }, v.label),
      v.badge ? h('span', { class: 'vsw__badge' }, v.badge) : null,
    );
    b.addEventListener('click', () => setVariant(v.id));
    b.addEventListener('pointerup', () => requestAnimationFrame(() => b.blur()));
    b.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      e.preventDefault();
      e.stopPropagation();
      const i = o.variants.findIndex((x) => x.id === current);
      const n = o.variants[(i + (e.key === 'ArrowRight' ? 1 : -1) + o.variants.length) % o.variants.length];
      setVariant(n.id);
      buttons.find((x) => x.dataset.id === n.id).focus();
    });
    tabs.append(b);
    return b;
  });
  root.append(tabs, cmp.el);

  function setVariant(id) {
    const v = o.variants.find((x) => x.id === id);
    if (!v) return;
    current = id;
    cmp.setB(v);
    buttons.forEach((b) => {
      const on = b.dataset.id === id;
      b.setAttribute('aria-selected', String(on));
      b.tabIndex = on ? 0 : -1;
    });
    root.dataset.current = id;
    o.onChange && o.onChange(id);
  }
  setVariant(current);
  return { el: root, setVariant, cmp, get current() { return current; } };
}
