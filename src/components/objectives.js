/**
 * Objetivos específicos como sequência de quatro etapas relacionadas (a–d).
 * Usado no slide 03 (apresentação) e reutilizável no slide 22 (retomada dos objetivos),
 * para que os dois momentos tenham a mesma forma e o mesmo texto.
 *
 * Títulos e descrições são SÍNTESES visuais; o texto integral de cada objetivo vem de
 * data/research-data.json (pesquisa.objetivo-a…d) e acompanha as notas do apresentador.
 * Os títulos usam os verbos do próprio TCC, na ordem do TCC. Não há quinto objetivo.
 */
import { h } from '../core/dom.js';
import { rd } from '../core/data.js';

export const OBJECTIVES = [
  { id: 'a', title: 'Caracterizar e identificar requisitos', desc: 'a exposição e o que sua documentação digital exige' },
  { id: 'b', title: 'Planejar e realizar a captura', desc: 'imagens 360° e registros complementares' },
  { id: 'c', title: 'Produzir e otimizar a reconstrução', desc: 'por Gaussian Splatting: qualidade visual e uso na web' },
  { id: 'd', title: 'Desenvolver o protótipo web', desc: 'navegação, orientação espacial e acesso a conteúdos' },
].map((o) => ({ ...o, full: rd(`pesquisa.objetivo-${o.id}`) }));

/**
 * @param {object} [o]
 * @param {'intro'|'review'} [o.mode='intro']  review = versão compacta para o slide 22
 * @param {(obj) => Node|null} [o.annotate]   conteúdo adicional por objetivo (ex.: atendimento, no slide 22)
 * @param {string|number} [o.step]             passo de revelação (data-step) da sequência inteira
 */
export function objectivesTrack(o = {}) {
  const mode = o.mode || 'intro';
  const list = h(
    'ol',
    { class: `objtrack objtrack--${mode}`, ...(o.step != null ? { 'data-step': String(o.step) } : {}) },
    OBJECTIVES.map((obj) =>
      h(
        'li',
        { class: 'objtrack__item', 'data-objective': obj.id },
        h('span', { class: 'objtrack__mark', 'aria-hidden': 'true' }, h('span', { class: 'objtrack__letter' }, obj.id)),
        h('span', { class: 'visually-hidden' }, `Objetivo específico ${obj.id}: `),
        h('span', { class: 'objtrack__title' }, obj.title),
        h('span', { class: 'objtrack__desc' }, obj.desc),
        o.annotate ? o.annotate(obj) : null,
      ),
    ),
  );
  return list;
}

/** Texto integral dos objetivos para as notas: "(a) caracterizar …". */
export function objectivesFullText() {
  return OBJECTIVES.map((obj) => `(${obj.id}) ${obj.full.value} (TCC, p. ${obj.full.src.printedPage}).`);
}
