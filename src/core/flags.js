/**
 * Recursos que não fazem parte da apresentação de defesa.
 *
 * Laboratório visual (prévias de design das etapas anteriores): disponível só no servidor de
 * desenvolvimento ou com `?lab` na URL. Na versão de defesa, a tecla L, o endereço #lab-* e a aba da
 * visão geral ficam desativados. A impressão `?print=lab` continua disponível para conferência.
 */
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();

export const LAB_ENABLED = import.meta.env.DEV || params.has('lab');

/**
 * Versão da apresentação principal.
 *   (padrão)             defesa de 20 minutos: 19 slides, um estado por slide (src/defense/)
 *   ?version=complete    versão completa da Etapa 6: 24 slides e 37 telas (src/slides/)
 * O apêndice (A1–A11) e o percurso em imagens são os mesmos nas duas versões.
 */
export const VERSION = params.get('version') === 'complete' ? 'complete' : 'defense';

/** Endereço da outra versão, preservando os demais parâmetros (p. ex., ?lab). */
export function versionHref(target, hash = '#slide-01') {
  const url = new URL(location.href);
  url.searchParams.delete('mode');
  if (target === 'complete') url.searchParams.set('version', 'complete');
  else url.searchParams.delete('version');
  url.hash = hash;
  return url.toString();
}
