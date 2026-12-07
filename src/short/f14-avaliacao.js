/**
 * Versão de 15 min · slide 14: Avaliação do artefato. Parte IV · Resultados (§3.5, §3.7, §4.7; Quadros 13 e 14).
 * Estado único, tema claro, 50 s. Revisão de síntese (dez. 2026).
 *
 * Composição:
 *  - procedimento: 8 unidades de inspeção documental (Quadro 13, p. 124), 27 módulos verificados funcionalmente
 *    (p. 136) e 79 testes automatizados aprovados (p. 137), com a delimitação: avaliação técnica, documental e
 *    funcional conduzida pelo pesquisador, sem estudo com visitantes (p. 90 e 153);
 *  - os 12 requisitos do Quadro 14 (p. 136) em 12 segmentos rotulados (número, nome e símbolo; padrão hachurado e
 *    a palavra "parcial" nos dois parciais, nunca só cor): 10 atendidos, 2 parcialmente atendidos, 0 não atendidos,
 *    nas condições da inspeção, sem porcentagem;
 *  - as duas ressalvas em forma curta, sob os segmentos 2 e 8: consistência visual (irregularidades em regiões de
 *    alto contraste; Resumo, Quadro 14, p. 137 e 153) e conteúdo educativo (conferência semântica por amostragem).
 * Saíram desta versão: a palavra "Atendido" repetida nos dez segmentos (o símbolo ✓ e a contagem bastam) e a nota
 * "sem nota global". Matriz completa com resultado e evidência por requisito: slide suplementar A20 (x18);
 * as oito unidades e seus exemplos: A21 (x19). Contagens lidas de data/frames.json e conferidas ao carregar.
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q13 = frame('quadro-13');
const Q14 = frame('quadro-14');

// --- Quadro 14: 12 requisitos, situação conferida
const REQS = Q14.rows.map((r) => {
  const m = r[0].match(/^(\d+)\.\s*(.+)$/);
  const partial = /^Parcialmente atendido$/.test(r[2]);
  if (!partial && r[2] !== 'Atendido') throw new Error(`f14: classificação inesperada "${r[2]}"`);
  return { n: Number(m[1]), name: m[2], evidence: r[1], partial };
});
const N_OK = REQS.filter((r) => !r.partial).length;
const N_PART = REQS.filter((r) => r.partial).length;
if (REQS.length !== 12 || N_OK !== 10 || N_PART !== 2) throw new Error(`f14: Quadro 14 = ${N_OK}/${N_PART} de ${REQS.length}`);
if (REQS.filter((r) => r.partial).map((r) => r.n).join(',') !== '2,8') throw new Error('f14: parciais esperados 2 e 8');
if (Q13.rows.length !== 8) throw new Error('f14: Quadro 13 deveria ter 8 unidades');
if (!/79 testes automatizados foram aprovados/.test(R('testes-79').value)) throw new Error('f14: 79 testes divergente');
if (!/todos os módulos/.test(R('todos-modulos').value)) throw new Error('f14: verificação dos módulos divergente');
if (!/pelo próprio pesquisador, sem recrutamento de participantes/.test(R('sem-participantes').value) || !/não envolveu visitantes/.test(R('sem-visitantes').value)) throw new Error('f14: delimitação divergente');
if (!/conferência semântica das narrações/.test(R('parciais-motivo').value)) throw new Error('f14: motivo dos parciais divergente');
if (!/alto contraste/.test(REQS[1].evidence) || !/amostragem/.test(REQS[7].evidence)) throw new Error('f14: evidência dos parciais divergente');

// ressalvas dos dois parciais, em forma curta (Resumo; Quadro 14, p. 136; p. 137 e 153)
const LIMITS = {
  2: ['Consistência visual', 'irregularidades em regiões de alto contraste'],
  8: ['Conteúdo educativo', 'conferência semântica por amostragem'],
};

const PROC = [
  { n: String(Q13.rows.length), t: 'unidades de inspeção documental', p: `Quadro 13 (p. ${Q13.printedPage})` },
  { n: '27', t: 'módulos verificados funcionalmente', p: `p. ${pg(R('todos-modulos'))}` },
  { n: '79', t: 'testes automatizados aprovados', p: `p. ${pg(R('testes-79'))}` },
];

export default {
  status: 'final',
  steps: 0,
  render() {
    const head = h('header', { class: 'f14__head' }, h('h2', { class: 'f14__title' }, 'O que a avaliação verificou e o que não verificou'));

    const proc = h(
      'section',
      { class: 'f14__proc', 'aria-label': 'Procedimento da avaliação' },
      PROC.map((x) => h('div', { class: 'f14__pn' }, h('b', { class: 't-num' }, x.n), h('p', {}, h('span', {}, x.t), h('small', { class: 'f14__pg' }, x.p)))),
      h(
        'p',
        { class: 'f14__scope' },
        h('b', {}, 'Avaliação técnica, documental e funcional'),
        ' conduzida pelo pesquisador, sem estudo com visitantes',
        h('span', { class: 'f14__pg' }, ` (p. ${pg(R('sem-participantes'))} e ${pg(R('sem-visitantes'))})`),
      ),
    );

    const counts = h(
      'div',
      { class: 'f14__counts' },
      h('p', { class: 'f14__k' }, 'Doze requisitos', h('span', { class: 'f14__pg' }, ` · Quadro 14 (TCC, p. ${Q14.printedPage})`)),
      h('p', {}, h('b', { class: 't-num' }, String(N_OK)), h('span', {}, h('i', { class: 'f14__ico', 'aria-hidden': 'true' }, '✓'), 'atendidos')),
      h('p', {}, h('b', { class: 't-num' }, String(N_PART)), h('span', {}, h('i', { class: 'f14__ico f14__ico--part', 'aria-hidden': 'true' }, '◐'), 'parcialmente atendidos')),
      h('p', {}, h('b', { class: 't-num' }, '0'), h('span', {}, 'não atendidos')),
      h('p', { class: 'f14__cond' }, 'nas condições da inspeção'),
    );

    const bar = h(
      'ol',
      { class: 'f14__reqs', 'aria-label': `Quadro 14: ${N_OK} requisitos atendidos e ${N_PART} parcialmente atendidos, de ${REQS.length}` },
      REQS.map((r) =>
        h(
          'li',
          { class: r.partial ? 'is-partial' : 'is-ok', title: r.evidence, 'aria-label': `${r.n}. ${r.name}: ${r.partial ? 'parcialmente atendido' : 'atendido'}` },
          h('span', { class: 'f14__rn t-num' }, String(r.n)),
          h('span', { class: 'f14__rname' }, r.name.replace('Complementação', 'Comple­mentação')),
          h('span', { class: 'f14__rst' }, h('span', { class: 'f14__ico', 'aria-hidden': 'true' }, r.partial ? '◐' : '✓'), r.partial ? 'parcial' : null),
        ),
      ),
    );

    const limits = h(
      'div',
      { class: 'f14__limits', 'aria-label': 'Ressalvas dos requisitos parcialmente atendidos' },
      REQS.filter((r) => r.partial).map((r) =>
        h('p', { class: `f14__lim f14__lim--${r.n}` }, h('b', {}, `${LIMITS[r.n][0]}:`), ` ${LIMITS[r.n][1]}`),
      ),
      h('p', { class: 'f14__src f14__lsrc' }, `Ressalvas: Resumo; Quadro 14 (p. ${Q14.printedPage}); p. ${pg(R('parciais-motivo'))} e ${pg(R('sem-visitantes'))}. Matriz completa: ${apxLabel('x18')}.`),
    );

    return h(
      'div',
      { class: 'f14' },
      head,
      h('div', { class: 'f14__stage' }, proc, h('section', { class: 'f14__res' }, counts, bar, limits), refsLine(['silva2026', 'peffers2007', 'yang2024'], { className: 'f14__refs' })),
    );
  },
};
