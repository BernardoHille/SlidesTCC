/**
 * Métrica tipográfica: número em destaque + unidade + rótulo + origem no PDF.
 * O valor vem de research-data.json (rd) — não é digitado no slide.
 */
import { h } from '../core/dom.js';
import { rd } from '../core/data.js';

/**
 * @param {object} o
 * @param {string} [o.rd]      caminho em research-data.json (ex.: 'aquisicao.tomadas')
 * @param {string} [o.value]   valor exibido (se omitido, usa o valor do item rd)
 * @param {string} [o.unit]
 * @param {string} [o.label]
 * @param {boolean} [o.cite=true]  mostra "TCC, p. N"
 * @param {'xl'|'lg'|'md'} [o.size='lg']
 */
export function metric(o) {
  const item = o.rd ? rd(o.rd) : null;
  const value = o.value ?? (item && item.value);
  const label = o.label ?? (item && item.label);
  const page = item && item.src && item.src.printedPage;
  return h(
    'div',
    { class: `metric metric--${o.size || 'lg'}`, 'data-rd': o.rd || null },
    h('div', { class: 'metric__value t-num' }, value, o.unit ? h('span', { class: 'metric__unit' }, o.unit) : null),
    label ? h('div', { class: 'metric__label' }, label) : null,
    o.cite !== false && page ? h('div', { class: 'metric__src' }, `TCC, p. ${page}${item.src.element ? ` · ${item.src.element}` : ''}`) : null,
  );
}
