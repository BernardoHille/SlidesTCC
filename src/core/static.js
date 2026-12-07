/**
 * Slide de passos convertido em slide estático (versão consolidada): mostra só o estado `step`, o mesmo
 * da página de origem no PDF, sem etapas na apresentação nem na exportação. Os elementos visíveis nesse
 * estado perdem os atributos de passo (ficam sempre visíveis); os demais saem do DOM. O onStep do módulo
 * de origem recebe sempre o estado escolhido. O módulo de origem não é alterado.
 */
export function staticAt(mod, step) {
  return {
    ...mod,
    steps: 0,
    printSteps: undefined,
    render(ctx) {
      const el = mod.render(ctx);
      if (!el || !el.querySelectorAll) return el;
      const nodes = [...(el.matches && el.matches('[data-step]') ? [el] : []), ...el.querySelectorAll('[data-step]')];
      for (const n of nodes) {
        const until = n.dataset.stepUntil != null ? Number(n.dataset.stepUntil) : Infinity;
        const from = Number(n.dataset.step) || 0;
        if (from <= step && step <= until) {
          delete n.dataset.step;
          delete n.dataset.stepUntil;
          delete n.dataset.stepFx;
        } else n.remove();
      }
      return el;
    },
    onStep: mod.onStep ? (s, section, ctx) => mod.onStep(step, section, ctx) : undefined,
  };
}
