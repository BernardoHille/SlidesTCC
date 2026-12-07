/**
 * Versão de 15 min · slide 03: Pergunta de pesquisa e objetivos (estado único, 35 s).
 * Pergunta (TCC p. 18) e objetivo geral (p. 19) em redação INTEGRAL (data/research-data.json), com
 * destaques que não alteram o texto; a avaliação fica visível no objetivo geral ("inspeção técnica").
 * Objetivos específicos (p. 19): o verbo como âncora visual e uma linha curta de síntese, sem reproduzir
 * as definições (o texto integral vem de pesquisa.objetivo-a…d e acompanha as notas):
 *   (a) caracterizar a exposição e identificar requisitos   → Caracterizar · a exposição e os requisitos de documentação
 *   (b) planejar e realizar a captura (imagens 360°…)       → Capturar · imagens 360° e registros complementares
 *   (c) produzir e otimizar a reconstrução (qualidade, web) → Reconstruir e otimizar · qualidade visual e uso na web
 *   (d) desenvolver um protótipo web interativo (…)          → Desenvolver · protótipo web: navegação, orientação e conteúdos
 * Marcação própria (não usa components/objectives.js, que traz os títulos longos), com a mesma
 * linguagem visual: letras a–d em círculo ligadas por uma linha.
 * Atendimento detalhado dos objetivos: suplementar A27 (x28).
 */
import { h } from '../core/dom.js';
import { rd } from '../core/data.js';

const PERGUNTA = rd('pesquisa.pergunta');
const GERAL = rd('pesquisa.objetivo-geral');

// verbo (âncora) + síntese curta; `check` confere a base no texto integral do objetivo
const SPEC = [
  { id: 'a', verb: 'Caracterizar', line: 'a exposição e os requisitos de documentação', check: /^caracterizar a exposição.*identificar os requisitos.*documentação digital$/ },
  { id: 'b', verb: 'Capturar', line: 'imagens 360° e registros complementares', check: /^planejar e realizar a captura.*imagens 360° e registros complementares/ },
  { id: 'c', verb: 'Reconstruir e otimizar', line: 'qualidade visual e uso na web', check: /^produzir e otimizar a reconstrução.*qualidade visual.*utilização em ambiente web$/ },
  { id: 'd', verb: 'Desenvolver', line: 'protótipo web: navegação, orientação e conteúdos', check: /^desenvolver um protótipo web.*navegação, orientação espacial e acesso a conteúdos/ },
].map((o) => {
  const full = rd(`pesquisa.objetivo-${o.id}`);
  if (!o.check.test(full.value)) throw new Error(`f03: objetivo (${o.id}) com redação inesperada`);
  return { ...o, full };
});

/** Destaca expressões sem alterar o texto: devolve nós com <mark> nos trechos indicados. */
function highlight(text, terms, cls) {
  const out = [];
  let rest = text;
  for (const term of terms) {
    const i = rest.indexOf(term);
    if (i < 0) throw new Error(`Trecho "${term}" ausente do texto oficial`);
    out.push(rest.slice(0, i), h('mark', { class: cls }, term));
    rest = rest.slice(i + term.length);
  }
  out.push(rest);
  // garantia: o texto exibido é idêntico ao oficial
  if (out.map((n) => (typeof n === 'string' ? n : n.textContent)).join('') !== text) throw new Error('Destaque alterou o texto oficial');
  return out;
}

export default {
  status: 'final',
  steps: 0,
  render() {
    const question = h(
      'section',
      { class: 'f03__question' },
      h('p', { class: 't-label' }, 'Pergunta de pesquisa'),
      h('h2', { class: 'f03__q' }, highlight(PERGUNTA.value, ['potencialidades e limitações', 'Gaussian Splatting', 'documentação digital de exposições museológicas'], 'f03__mark')),
    );
    const general = h(
      'section',
      { class: 'f03__general' },
      h('p', { class: 't-label' }, 'Objetivo geral'),
      h('p', { class: 'f03__g' }, highlight(GERAL.value, ['Investigar a aplicabilidade', 'inspeção técnica'], 'f03__strong')),
    );
    const specifics = h(
      'section',
      { class: 'f03__specifics' },
      h('p', { class: 't-label' }, 'Objetivos específicos'),
      h(
        'ol',
        { class: 'f03__objs' },
        SPEC.map((o) =>
          h(
            'li',
            { class: 'f03__obj', 'data-objective': o.id },
            h('span', { class: 'f03__node', 'aria-hidden': 'true' }, h('span', { class: 'f03__letter' }, o.id)),
            h('span', { class: 'visually-hidden' }, `Objetivo específico ${o.id}: `),
            h('span', { class: 'f03__verb' }, o.verb),
            h('span', { class: 'f03__line' }, o.line),
          ),
        ),
      ),
    );
    return h('div', { class: 'f03' }, question, general, specifics);
  },
};
