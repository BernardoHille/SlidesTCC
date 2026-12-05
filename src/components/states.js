/**
 * Trilho de estados para slides com estados mutuamente exclusivos (data-step / data-step-until).
 * Mesmo comportamento visual do trilho do slide 05 (que permanece com sua implementação própria):
 * o estado atual recebe sublinhado amarelo e aria-current; não é clicável (a navegação é pelo deck).
 *
 *   const rail = stateRail(['Equipamento e cobertura', 'Ajustes e ensaio preliminar']);
 *   onStep(step, section) { syncStates(section, '.s09', step); }
 */
import { h } from '../core/dom.js';

export function stateRail(labels, { className = '' } = {}) {
  return h(
    'ol',
    { class: `srail ${className}`, 'aria-label': 'Estados do slide' },
    labels.map((t, i) => h('li', { 'data-i': String(i) }, h('span', { class: 't-num' }, String(i + 1)), t)),
  );
}

/** Atualiza data-state no elemento raiz e o item atual do trilho. Devolve a raiz (ou null). */
export function syncStates(section, rootSelector, step) {
  const root = section.querySelector(rootSelector);
  if (!root) return null;
  root.dataset.state = String(step);
  root.querySelectorAll('.srail li').forEach((li) => {
    const on = Number(li.dataset.i) === step;
    li.classList.toggle('is-current', on);
    if (on) li.setAttribute('aria-current', 'step');
    else li.removeAttribute('aria-current');
  });
  return root;
}
