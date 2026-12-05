/** Marcação comum dos protótipos do laboratório visual (não finais). */
import { h } from '../core/dom.js';

export function labFlag(target, note) {
  return h(
    'div',
    { class: 'labflag' },
    h('span', { class: 'labflag__badge' }, 'Prévia de design'),
    h('span', {}, `Laboratório visual · futuro slide ${target} · conteúdo não final`),
    note ? h('span', { class: 'labflag__note' }, note) : null,
  );
}
