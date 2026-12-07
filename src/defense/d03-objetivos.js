/**
 * Defesa · slide 03: Pergunta de pesquisa e objetivos (estado único, 45 s).
 * Mesmo conteúdo do slide 03 da versão completa, sem passo de revelação:
 * pergunta e objetivo geral em redação INTEGRAL (data/research-data.json, PDF p. 18–19) e os quatro
 * objetivos específicos pelo componente compartilhado (src/components/objectives.js), com a
 * nomenclatura do projeto. Ajustes apenas de hierarquia: títulos dos objetivos um pouco maiores.
 */
import { h } from '../core/dom.js';
import { rd } from '../core/data.js';
import { objectivesTrack } from '../components/objectives.js';

const PERGUNTA = rd('pesquisa.pergunta');
const GERAL = rd('pesquisa.objetivo-geral');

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
      { class: 'd03__question' },
      h('p', { class: 't-label' }, 'Pergunta de pesquisa'),
      h('h2', { class: 'd03__q' }, highlight(PERGUNTA.value, ['potencialidades e limitações', 'Gaussian Splatting', 'documentação digital de exposições museológicas'], 'd03__mark')),
    );
    const general = h(
      'section',
      { class: 'd03__general' },
      h('p', { class: 't-label' }, 'Objetivo geral'),
      h('p', { class: 'd03__g' }, highlight(GERAL.value, ['Investigar a aplicabilidade', 'inspeção técnica'], 'd03__strong')),
    );
    const specifics = h(
      'section',
      { class: 'd03__specifics' },
      h('p', { class: 't-label' }, 'Objetivos específicos'),
      objectivesTrack({ mode: 'intro' }),
    );
    return h('div', { class: 'd03' }, question, general, specifics);
  },
};
