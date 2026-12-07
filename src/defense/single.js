/**
 * Versão de defesa: um estado por slide. `singleState` reaproveita um módulo da versão completa
 * exibindo diretamente o estado final (sem passos internos obrigatórios).
 * Elementos com data-step passam a ficar sempre visíveis; os que saem de cena (data-step-until)
 * são removidos, como no estado final do original.
 */
export function singleState(mod, extra = {}) {
  return {
    ...mod,
    steps: 0,
    printSteps: undefined,
    onStep: undefined,
    ...extra,
    render(ctx) {
      const el = mod.render(ctx);
      el.querySelectorAll('[data-step-until]').forEach((n) => n.remove());
      el.querySelectorAll('[data-step]').forEach((n) => n.removeAttribute('data-step'));
      return el;
    },
  };
}
