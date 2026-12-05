/**
 * Registro dos slides: combina o plano (plan.js) com os módulos implementados.
 * Slides sem módulo próprio usam o modelo "pendente", que exibe apenas o planejamento.
 * As notas do apresentador não ficam nos módulos públicos: vêm de `virtual:private-notes` (vite.config.js).
 */

import { MAIN, APPENDIX, LAB, PARTS } from '../slides/plan.js';
import { pendingSlide } from '../slides/pending.js';
// notas privadas do apresentador (private/notes, fora do repositório público); null quando ausentes
import PRIVATE_NOTES from 'virtual:private-notes';
import cover from '../slides/s01-cover.js';
import s02 from '../slides/s02-intro.js';
import s03 from '../slides/s03-objetivos.js';
import s04 from '../slides/s04-exposicoes.js';
import s05 from '../slides/s05-gaussian.js';
import s06 from '../slides/s06-ambientes.js';
import s07 from '../slides/s07-dsr.js';
import s08 from '../slides/s08-exposicao.js';
import s09 from '../slides/s09-aquisicao.js';
import s10 from '../slides/s10-preparacao.js';
import s11 from '../slides/s11-reconstrucao.js';
import s12 from '../slides/s12-otimizacao.js';
import s13 from '../slides/s13-modelagem.js';
import s14 from '../slides/s14-experiencia.js';
import s15 from '../slides/s15-conteudos.js';
import s16 from '../slides/s16-producao.js';
import s17 from '../slides/s17-avaliacao.js';
import s18 from '../slides/s18-fotorrealismo.js';
import s19 from '../slides/s19-integrada.js';
import s20 from '../slides/s20-acessibilidade.js';
import s21 from '../slides/s21-generalizacao.js';
import s22 from '../slides/s22-objetivos.js';
import s23 from '../slides/s23-conclusao.js';
import s24 from '../slides/s24-demonstracao.js';
import labA from '../lab/lab-a.js';
import labB from '../lab/lab-b.js';
import labC from '../lab/lab-c.js';

const IMPLEMENTED = {
  '01': cover,
  '02': s02,
  '03': s03,
  '04': s04,
  '05': s05,
  '06': s06,
  '07': s07,
  '08': s08,
  '09': s09,
  '10': s10,
  '11': s11,
  '12': s12,
  '13': s13,
  '14': s14,
  '15': s15,
  '16': s16,
  '17': s17,
  '18': s18,
  '19': s19,
  '20': s20,
  '21': s21,
  '22': s22,
  '23': s23,
  '24': s24,
  'lab-a': labA,
  'lab-b': labB,
  'lab-c': labC,
};

function build(plan, track, i, list) {
  const impl = IMPLEMENTED[plan.key];
  const base = {
    ...plan,
    track,
    index: i,
    count: list.length,
    partTitle: PARTS[plan.part],
    id: track === 'lab' ? plan.key : `slide-${plan.key}`,
    hash: track === 'lab' ? `#${plan.key}` : `#slide-${plan.key}`,
    label: track === 'main' ? plan.key : track === 'appendix' ? plan.key.toUpperCase() : plan.key.replace('lab-', '').toUpperCase(),
    chrome: true,
    notes: PRIVATE_NOTES ? PRIVATE_NOTES[plan.key] || '' : null,
  };
  return impl ? { ...base, ...impl, status: impl.status || plan.status } : { ...base, ...pendingSlide(base) };
}

export const TRACKS = {
  main: MAIN.map((p, i) => build(p, 'main', i, MAIN)),
  appendix: APPENDIX.map((p, i) => build(p, 'appendix', i, APPENDIX)),
  lab: LAB.map((p, i) => build(p, 'lab', i, LAB)),
};

export const HAS_PRIVATE_NOTES = !!PRIVATE_NOTES;

export const TRACK_LABEL = { main: 'Apresentação', appendix: 'Apêndice', lab: 'Laboratório visual' };

export function findByHash(hash) {
  const h = (hash || '').toLowerCase();
  for (const [track, list] of Object.entries(TRACKS)) {
    const i = list.findIndex((s) => s.hash === h);
    if (i >= 0) return { track, index: i };
  }
  return null;
}

/** Tempo planejado acumulado até o início do slide (s), na trilha principal. */
export function plannedElapsed(index) {
  return TRACKS.main.slice(0, index).reduce((a, s) => a + (s.duration || 0), 0);
}
export const PLANNED_TOTAL = TRACKS.main.reduce((a, s) => a + (s.duration || 0), 0);
