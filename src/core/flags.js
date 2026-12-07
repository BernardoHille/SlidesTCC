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
 *   (padrão)             apresentação definitiva de defesa: 14 slides, um arquivo por slide em
 *                        src/definitive/ (gNN), um estado por slide, 12 min 45 s planejados; material
 *                        suplementar A01–A50. Também em ?version=definitiva.
 *   ?version=consolidada versão consolidada (seleção dos melhores slides das três versões): 18 slides,
 *                        um arquivo por slide em src/final/ (kNN), um estado por slide; material
 *                        suplementar A01–A28 e conteúdos a definir P1–P6.
 *   ?version=15min       defesa de 15 minutos: 18 slides, um estado por slide (src/short/), material
 *                        suplementar próprio A01–A28 (biblioteca de evidências para a arguição)
 *   ?version=20min       defesa de 20 minutos (Etapa 6.1): 19 slides (src/defense/), apêndice A1–A11
 *   ?version=complete    versão completa da Etapa 6: 24 slides e 37 telas (src/slides/), apêndice A1–A11
 * O percurso em imagens é o mesmo nas cinco versões.
 */
const V = params.get('version');
export const VERSION = V === 'complete' ? 'complete' : V === '20min' ? 'defense' : V === '15min' ? 'short' : V === 'consolidada' ? 'final' : 'definitive';

/** Versões com o material suplementar A01–A28 (SUPPLEMENT) em vez do apêndice A1–A11. */
export const USES_SUPPLEMENT = VERSION === 'short' || VERSION === 'final' || VERSION === 'definitive';

/** Parâmetro de endereço de cada versão (a definitiva é o padrão, sem parâmetro). */
const VERSION_PARAM = { complete: 'complete', defense: '20min', short: '15min', final: 'consolidada', definitive: null };

/** Endereço de outra versão, preservando os demais parâmetros (p. ex., ?lab). */
export function versionHref(target, hash = '#slide-01') {
  const url = new URL(location.href);
  url.searchParams.delete('mode');
  const v = VERSION_PARAM[target];
  if (v) url.searchParams.set('version', v);
  else url.searchParams.delete('version');
  url.hash = hash;
  return url.toString();
}
