/**
 * Registro dos slides: combina o plano (plan.js) com os módulos implementados.
 * Trilha principal conforme a versão (flags.js): apresentação definitiva (padrão, 16 slides em
 * src/definitive/), versão consolidada (?version=consolidada, 18 slides em src/final/),
 * defesa de 15 minutos (?version=15min, 18 slides em src/short/), defesa de 20 minutos (?version=20min,
 * src/defense/) ou versão completa de 24 slides (?version=complete, src/slides/). O material suplementar
 * também depende da versão: A01–A50 (SUPPLEMENT + ARCHIVE) na definitiva; A01–A28 (SUPPLEMENT) na
 * consolidada (com P1–P6) e na de 15 minutos; A1–A11 (APPENDIX) nas outras duas.
 * Slides sem módulo próprio usam o modelo "pendente", que exibe apenas o planejamento.
 * As notas do apresentador não ficam nos módulos públicos: vêm de `virtual:private-notes` (vite.config.js).
 */

import { MAIN, DEFENSE, SHORT, FINAL, DEFINITIVE, PENDING, ARCHIVE, APPENDIX, SUPPLEMENT, LAB, PARTS, TARGET_MIN as COMPLETE_TARGET_MIN, DEFENSE_TARGET_MIN, SHORT_TARGET_MIN, FINAL_TARGET_MIN, DEFINITIVE_TARGET_MIN, MAX_MIN as PLAN_MAX_MIN } from '../slides/plan.js';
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
import a01 from '../appendix/a01-referencias.js';
import a02 from '../appendix/a02-insta360.js';
import a03 from '../appendix/a03-preparacao.js';
import a04 from '../appendix/a04-treinamentos.js';
import a05 from '../appendix/a05-comparacoes.js';
import a06 from '../appendix/a06-lod.js';
import a07 from '../appendix/a07-psnr.js';
import a08 from '../appendix/a08-requisitos.js';
import a09 from '../appendix/a09-tempos.js';
import a10 from '../appendix/a10-diretrizes.js';
import a11 from '../appendix/a11-ia.js';
import labA from '../lab/lab-a.js';
import labB from '../lab/lab-b.js';
import labC from '../lab/lab-c.js';
import { CONTINGENCY } from '../contingency/route.js';
import { LAB_ENABLED, VERSION, USES_SUPPLEMENT } from './flags.js';
import d02 from '../defense/d02-intro.js';
import d03 from '../defense/d03-objetivos.js';
import d04 from '../defense/d04-exposicoes.js';
import d05 from '../defense/d05-gaussian.js';
import d06 from '../defense/d06-ambientes.js';
import d07 from '../defense/d07-dsr.js';
import d08 from '../defense/d08-exposicao-aquisicao.js';
import d09 from '../defense/d09-preparacao.js';
import d10 from '../defense/d10-reconstrucao.js';
import d11 from '../defense/d11-otimizacao.js';
import d12 from '../defense/d12-modelagem.js';
import d13 from '../defense/d13-artefato.js';
import d14 from '../defense/d14-avaliacao.js';
import d15 from '../defense/d15-potencialidades.js';
import d16 from '../defense/d16-acessibilidade.js';
import d17 from '../defense/d17-generalizacao.js';
import d18 from '../defense/d18-conclusao.js';
import f02 from '../short/f02-problematizacao.js';
import f03 from '../short/f03-objetivos.js';
import f04 from '../short/f04-documentacao.js';
import f05 from '../short/f05-gaussian.js';
import f06 from '../short/f06-dsr.js';
import f07 from '../short/f07-aquisicao.js';
import f08 from '../short/f08-preparacao.js';
import f09 from '../short/f09-treinamento.js';
import f10 from '../short/f10-comparacao.js';
import f11 from '../short/f11-otimizacao.js';
import f12 from '../short/f12-modelagem.js';
import f13 from '../short/f13-artefato.js';
import f14 from '../short/f14-avaliacao.js';
import f15 from '../short/f15-potencialidades.js';
import f16 from '../short/f16-generalizacao.js';
import f17 from '../short/f17-conclusao.js';
import x03 from '../short/x03-preparacao-completa.js';
import x04 from '../short/x04-mascaras.js';
import x05 from '../short/x05-alinhamento.js';
import x06 from '../short/x06-densa-mapas.js';
import x07 from '../short/x07-treinamento-completo.js';
import x09 from '../short/x09-evolucao.js';
import x11 from '../short/x11-supersplat.js';
import x14 from '../short/x14-arquitetura.js';
import x15 from '../short/x15-colisao-navegacao.js';
import x16 from '../short/x16-qualidade-grafica.js';
import x17 from '../short/x17-modelagem-exemplos.js';
import x19 from '../short/x19-inspecao.js';
import x24 from '../short/x24-treinamento-anotado.js';
import x25 from '../short/x25-artefato-detalhado.js';
import x26 from '../short/x26-potencialidades-detalhadas.js';
import x28 from '../short/x28-objetivos-evidencias.js';

// versão consolidada (?version=consolidada): um arquivo por slide em src/final/
import k01 from '../final/k01-capa.js';
import k02 from '../final/k02-problematizacao.js';
import k03 from '../final/k03-objetivos.js';
import k04 from '../final/k04-documentar.js';
import k05 from '../final/k05-gaussian.js';
import k06 from '../final/k06-ambientes.js';
import k07 from '../final/k07-dsr.js';
import k08 from '../final/k08-exposicao.js';
import k09 from '../final/k09-aquisicao.js';
import k10 from '../final/k10-preparacao.js';
import k11 from '../final/k11-resultados.js';
import k12 from '../final/k12-treinamentos.js';
import k13 from '../final/k13-otimizacao.js';
import k14 from '../final/k14-modelagem.js';
import k15 from '../final/k15-condicoes.js';
import k16 from '../final/k16-artefato.js';
import k17 from '../final/k17-potencialidades.js';
import k18 from '../final/k18-avaliacao.js';
// apresentação definitiva de defesa (padrão; também ?version=definitiva): um arquivo por slide em src/definitive/
import g01 from '../definitive/g01-capa.js';
import g02 from '../definitive/g02-problematizacao.js';
import g03 from '../definitive/g03-objetivos.js';
import g04 from '../definitive/g04-gaussian.js';
import g05 from '../definitive/g05-dsr.js';
import g06 from '../definitive/g06-exposicao.js';
import g07 from '../definitive/g07-aquisicao.js';
import g08 from '../definitive/g08-preparacao-fluxo.js';
import g09 from '../definitive/g09-preparacao-resultados.js';
import g10 from '../definitive/g10-reconstrucao.js';
import g11 from '../definitive/g11-otimizacao.js';
import g12 from '../definitive/g12-modelagem.js';
import g13 from '../definitive/g13-artefato.js';
import g14 from '../definitive/g14-avaliacao.js';
import g15 from '../definitive/g15-conclusao.js';
import g16 from '../definitive/g16-demonstracao.js';

export { VERSION };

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
  a1: a01,
  a2: a02,
  a3: a03,
  a4: a04,
  a5: a05,
  a6: a06,
  a7: a07,
  a8: a08,
  a9: a09,
  a10: a10,
  a11: a11,
  // versão de defesa: capa e demonstração idênticas às da versão completa
  d01: cover,
  d02,
  d03,
  d04,
  d05,
  d06,
  d07,
  d08,
  d09,
  d10,
  d11,
  d12,
  d13,
  d14,
  d15,
  d16,
  d17,
  d18,
  d19: s24,
  // versão de 15 minutos (12 min 30 s planejados): módulos próprios em src/short/ (f02–f17); capa e
  // demonstração idênticas às das demais versões
  f01: cover,
  f02,
  f03,
  f04,
  f05,
  f06,
  f07,
  f08,
  f09,
  f10,
  f11,
  f12,
  f13,
  f14,
  f15,
  f16,
  f17,
  f18: s24,
  // material suplementar da versão de 15 minutos (A01–A28). A chave xNN é estável; o número exibido
  // (A01–A28) vem da posição em SUPPLEMENT (plan.js). x24–x28: slides detalhados da revisão anterior
  // (19 slides) e o antigo slide de condições tecnológicas, preservados para a arguição.
  x01: d06,
  x02: a02,
  x03,
  x04,
  x05,
  x06,
  x07,
  x08: a04,
  x09,
  x10: a05,
  x11,
  x12: a06,
  x13: a07,
  x14,
  x15,
  x16,
  x17,
  x18: a08,
  x19,
  x20: a09,
  x21: a10,
  x22: a11,
  x23: a01,
  x24,
  x25,
  x26,
  x27: d16,
  x28,
  // versão consolidada: k01–k18, um módulo por slide (src/final/); P1–P6 são os conteúdos ainda não
  // definidos, preservados no material suplementar desta versão. Na apresentação definitiva, k02–k18 e
  // P1–P5 formam o complemento A29–A50 do material suplementar (ARCHIVE, plan.js)
  k01,
  k02,
  k03,
  k04,
  k05,
  k06,
  k07,
  k08,
  k09,
  k10,
  k11,
  k12,
  k13,
  k14,
  k15,
  k16,
  k17,
  k18,
  p1: f09,
  p2: s16,
  p3: f16,
  p4: s22,
  p5: f17,
  p6: s24,
  // apresentação definitiva de defesa (padrão): g01–g16, um módulo por slide (src/definitive/)
  g01,
  g02,
  g03,
  g04,
  g05,
  g06,
  g07,
  g08,
  g09,
  g10,
  g11,
  g12,
  g13,
  g14,
  g15,
  g16,
  'lab-a': labA,
  'lab-b': labB,
  'lab-c': labC,
};

function build(plan, track, i, list) {
  const impl = IMPLEMENTED[plan.key];
  const num = plan.num || plan.key; // defesa: chave d08 → número exibido e endereço 08; suplementar: número pela posição (x24 → a08)
  const base = {
    ...plan,
    track,
    index: i,
    count: list.length,
    partTitle: plan.partTitle || PARTS[plan.part],
    id: track === 'lab' ? plan.key : `slide-${num}`,
    hash: track === 'lab' ? `#${plan.key}` : `#slide-${num}`,
    label: track === 'main' ? num : track === 'appendix' ? num.toUpperCase() : plan.key.replace('lab-', '').toUpperCase(),
    chrome: true,
    // notas próprias da chave ou, em módulo reaproveitado, as do original (alias)
    notes: PRIVATE_NOTES ? PRIVATE_NOTES[plan.key] || (plan.alias && PRIVATE_NOTES[plan.alias]) || '' : null,
  };
  return impl ? { ...base, ...impl, status: impl.status || plan.status } : { ...base, ...pendingSlide(base) };
}

const MAIN_PLAN = VERSION === 'complete' ? MAIN : VERSION === 'defense' ? DEFENSE : VERSION === 'final' ? FINAL : VERSION === 'definitive' ? DEFINITIVE : SHORT;
const APPENDIX_PLAN = VERSION === 'definitive' ? [...SUPPLEMENT, ...ARCHIVE] : VERSION === 'final' ? [...SUPPLEMENT, ...PENDING] : USES_SUPPLEMENT ? SUPPLEMENT : APPENDIX;

export const TRACKS = {
  main: MAIN_PLAN.map((p, i) => build(p, 'main', i, MAIN_PLAN)),
  appendix: APPENDIX_PLAN.map((p, i) => build(p, 'appendix', i, APPENDIX_PLAN)),
  lab: LAB.map((p, i) => build(p, 'lab', i, LAB)),
  // percurso em imagens (contingência da demonstração): fora da navegação principal, tecla C
  contingency: CONTINGENCY.map((m, i, list) => ({
    part: 'C',
    theme: 'light',
    duration: 0,
    purpose: 'Contingência da demonstração: registros do TCC na ordem do roteiro.',
    sources: [],
    ...m,
    track: 'contingency',
    index: i,
    count: list.length,
    partTitle: 'Percurso em imagens',
    id: `slide-${m.key}`,
    hash: `#slide-${m.key}`,
    label: m.key.toUpperCase(),
    chrome: true,
    notes: PRIVATE_NOTES ? PRIVATE_NOTES[m.key] || '' : null,
  })),
};

export const HAS_PRIVATE_NOTES = !!PRIVATE_NOTES;

export const TRACK_LABEL = {
  main: VERSION === 'complete' ? 'Apresentação completa' : VERSION === 'defense' ? 'Apresentação de 20 min' : VERSION === 'final' ? 'Apresentação consolidada' : VERSION === 'definitive' ? 'Apresentação definitiva' : 'Apresentação',
  appendix: USES_SUPPLEMENT ? 'Material suplementar' : 'Apêndice',
  lab: 'Laboratório visual',
  contingency: 'Percurso em imagens',
};

export function findByHash(hash) {
  const h = (hash || '').toLowerCase();
  for (const [track, list] of Object.entries(TRACKS)) {
    if (track === 'lab' && !LAB_ENABLED) continue; // laboratório fora da versão de defesa (flags.js)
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

/** Meta de duração da versão ativa (15 min; 20 min; completa: 25 min) e limite máximo. */
export const TARGET_MIN = VERSION === 'complete' ? COMPLETE_TARGET_MIN : VERSION === 'defense' ? DEFENSE_TARGET_MIN : VERSION === 'final' ? FINAL_TARGET_MIN : VERSION === 'definitive' ? DEFINITIVE_TARGET_MIN : SHORT_TARGET_MIN;
export const MAX_MIN = PLAN_MAX_MIN;
