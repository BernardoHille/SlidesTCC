/**
 * Rótulo de um slide suplementar na versão ativa. Módulos reaproveitados entre versões citam o
 * material suplementar pela chave do apêndice A1–A11 (p. ex., 'a10'); na versão de 15 minutos a mesma
 * evidência está em outro número (A26), conforme SUPPLEMENT (plan.js).
 *   apxLabel('a10') → 'A10' (versões de 20 min e completa) · 'A26' (versões de 15 min e consolidada)
 */
import { USES_SUPPLEMENT } from './flags.js';
import { SUPPLEMENT } from '../slides/plan.js';

export function apxLabel(key) {
  if (!USES_SUPPLEMENT) return key.toUpperCase();
  const s = SUPPLEMENT.find((x) => x.alias === key || x.key === key || x.num === key);
  return (s ? s.num : key).toUpperCase();
}
