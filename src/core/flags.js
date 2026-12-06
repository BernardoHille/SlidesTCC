/**
 * Recursos que não fazem parte da apresentação de defesa.
 *
 * Laboratório visual (prévias de design das etapas anteriores): disponível só no servidor de
 * desenvolvimento ou com `?lab` na URL. Na versão de defesa, a tecla L, o endereço #lab-* e a aba da
 * visão geral ficam desativados. A impressão `?print=lab` continua disponível para conferência.
 */
const params = typeof location !== 'undefined' ? new URLSearchParams(location.search) : new URLSearchParams();

export const LAB_ENABLED = import.meta.env.DEV || params.has('lab');
