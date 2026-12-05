/**
 * Slide 03 — Pergunta de pesquisa e objetivos (definitivo, Etapa 2).
 * Pergunta e objetivo geral em redação INTEGRAL (data/research-data.json, conferidos no PDF, p. 18–19).
 * Objetivos específicos: componente reutilizável (src/components/objectives.js), também previsto para o slide 22.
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
  steps: 1,
  render() {
    const question = h(
      'section',
      { class: 's03__question' },
      h('p', { class: 't-label' }, 'Pergunta de pesquisa'),
      h('h2', { class: 's03__q' }, highlight(PERGUNTA.value, ['potencialidades e limitações', 'Gaussian Splatting', 'documentação digital de exposições museológicas'], 's03__mark')),
    );
    const general = h(
      'section',
      { class: 's03__general', 'data-step': '1' },
      h('p', { class: 't-label' }, 'Objetivo geral'),
      h('p', { class: 's03__g' }, highlight(GERAL.value, ['Investigar a aplicabilidade', 'inspeção técnica'], 's03__strong')),
    );
    const specifics = h(
      'section',
      { class: 's03__specifics', 'data-step': '1' },
      h('p', { class: 't-label' }, 'Objetivos específicos'),
      objectivesTrack({ mode: 'intro' }),
    );
    return h('div', { class: 's03' }, question, general, specifics);
  },
};
