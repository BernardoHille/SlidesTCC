/**
 * Versão consolidada · slide 18 · O que a avaliação verificou e o que não verificou (tema claro, estado único).
 * Parte IV · Resultados (§3.5, §3.7, §4.7; Quadros 11, 13 e 14). Origem: A p. 26–27 (s17, estados 0 e 1)
 * reunidas na composição de B p. 14 (f14), copiada com prefixo k18__.
 *
 * Composição (a de f14, com duas mudanças):
 *  - procedimento: 8 unidades de inspeção documental (Quadro 13, p. 124), 27 módulos verificados funcionalmente
 *    (p. 136) e 79 testes automatizados aprovados (p. 137), com a delimitação: avaliação técnica, documental e
 *    funcional conduzida pelo próprio pesquisador, sem estudo com visitantes (p. 90 e 153);
 *  - NOVO (A p. 26): as quatro dimensões da avaliação em uma linha, nomes do Quadro 11 (p. 85);
 *  - os 12 requisitos do Quadro 14 (p. 136) em 12 segmentos rotulados (número, nome e símbolo; padrão hachurado e
 *    a palavra "parcial" nos dois parciais, nunca só cor): 10 atendidos, 2 parcialmente atendidos, 0 não atendidos,
 *    nas condições da inspeção, sem porcentagem;
 *  - as duas limitações identificadas, sob os segmentos 2 e 8, com os nomes pedidos pelo autor: consistência
 *    visual das imagens (regiões de alto contraste; Quadro 14, p. 137 e 153) e conferência semântica do conteúdo
 *    educativo por amostragem (Quadro 14; p. 137).
 * Ficam no material suplementar: matriz completa (x18) e as oito unidades com os exemplos, entre eles a erosão
 * eólica da Figura 95 (x19), citados por apxLabel(). Contagens lidas de data/frames.json e conferidas ao carregar.
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q11 = frame('quadro-11');
const Q13 = frame('quadro-13');
const Q14 = frame('quadro-14');

// --- Quadro 14: 12 requisitos, situação conferida
const REQS = Q14.rows.map((r) => {
  const m = r[0].match(/^(\d+)\.\s*(.+)$/);
  const partial = /^Parcialmente atendido$/.test(r[2]);
  if (!partial && r[2] !== 'Atendido') throw new Error(`k18: classificação inesperada "${r[2]}"`);
  return { n: Number(m[1]), name: m[2], evidence: r[1], partial };
});
const N_OK = REQS.filter((r) => !r.partial).length;
const N_PART = REQS.filter((r) => r.partial).length;
if (REQS.length !== 12 || N_OK !== 10 || N_PART !== 2) throw new Error(`k18: Quadro 14 = ${N_OK}/${N_PART} de ${REQS.length}`);
if (REQS.filter((r) => r.partial).map((r) => r.n).join(',') !== '2,8') throw new Error('k18: parciais esperados 2 e 8');
if (Q13.rows.length !== 8) throw new Error('k18: Quadro 13 deveria ter 8 unidades');
if (!/79 testes automatizados foram aprovados/.test(R('testes-79').value)) throw new Error('k18: 79 testes divergente');
if (!/todos os módulos/.test(R('todos-modulos').value)) throw new Error('k18: verificação dos módulos divergente');
if (!/pelo próprio pesquisador, sem recrutamento de participantes/.test(R('sem-participantes').value) || !/não envolveu visitantes/.test(R('sem-visitantes').value)) throw new Error('k18: delimitação divergente');
if (!/conferência semântica das narrações/.test(R('parciais-motivo').value)) throw new Error('k18: motivo dos parciais divergente');
if (!/alto contraste/.test(REQS[1].evidence) || !/amostragem/.test(REQS[7].evidence) || !/113 itens/.test(REQS[7].evidence)) throw new Error('k18: evidência dos parciais divergente');

// --- Quadro 11: quatro dimensões da avaliação (nomes conferidos)
const DIMS = Q11.rows.map((r) => r[0]);
if (DIMS.join(' | ') !== 'Correspondência visual e espacial | Elementos expositivos e legibilidade | Recursos complementares | Funcionamento e viabilidade técnica') throw new Error(`k18: Quadro 11 inesperado (${DIMS.join(' | ')})`);

// limitações dos dois parciais (nomes do autor; detalhe curto do Quadro 14, p. 136)
const LIMITS = {
  2: ['Consistência visual das imagens', 'irregularidades em regiões de alto contraste'],
  8: ['Conferência semântica do conteúdo educativo por amostragem', '113 itens carregados; áudio, clipes e imagens verificados na aplicação'],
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
    const head = h('header', { class: 'k18__head' }, h('h2', { class: 'k18__title' }, 'O que a avaliação verificou e o que não verificou'));

    const proc = h(
      'section',
      { class: 'k18__proc', 'aria-label': 'Procedimento da avaliação' },
      PROC.map((x) => h('div', { class: 'k18__pn' }, h('b', { class: 't-num' }, x.n), h('p', {}, h('span', {}, x.t), h('small', { class: 'k18__pg' }, x.p)))),
      h(
        'p',
        { class: 'k18__scope' },
        h('b', {}, 'Avaliação técnica, documental e funcional'),
        ' conduzida pelo próprio pesquisador, sem estudo com visitantes',
        h('span', { class: 'k18__pg' }, ` (p. ${pg(R('sem-participantes'))} e ${pg(R('sem-visitantes'))})`),
      ),
    );

    const dims = h(
      'section',
      { class: 'k18__dims', 'aria-label': `Quatro dimensões da avaliação (Quadro ${Q11.number}, TCC, p. ${Q11.printedPage})` },
      h('p', { class: 'k18__k' }, 'Quatro dimensões', h('span', { class: 'k18__pg' }, ` · Quadro ${Q11.number} (TCC, p. ${Q11.printedPage})`)),
      h('ol', { class: 'k18__dlist' }, DIMS.map((d, i) => h('li', {}, h('span', { class: 'k18__dn t-num' }, String(i + 1)), h('span', { class: 'k18__dt' }, d)))),
    );

    const counts = h(
      'div',
      { class: 'k18__counts' },
      h('p', { class: 'k18__k' }, 'Doze requisitos', h('span', { class: 'k18__pg' }, ` · Quadro 14 (TCC, p. ${Q14.printedPage})`)),
      h('p', {}, h('b', { class: 't-num' }, String(N_OK)), h('span', {}, h('i', { class: 'k18__ico', 'aria-hidden': 'true' }, '✓'), 'atendidos')),
      h('p', {}, h('b', { class: 't-num' }, String(N_PART)), h('span', {}, h('i', { class: 'k18__ico k18__ico--part', 'aria-hidden': 'true' }, '◐'), 'parcialmente atendidos')),
      h('p', {}, h('b', { class: 't-num' }, '0'), h('span', {}, 'não atendidos')),
      h('p', { class: 'k18__cond' }, 'nas condições da inspeção'),
    );

    const bar = h(
      'ol',
      { class: 'k18__reqs', 'aria-label': `Quadro 14: ${N_OK} requisitos atendidos e ${N_PART} parcialmente atendidos, de ${REQS.length}` },
      REQS.map((r) =>
        h(
          'li',
          { class: r.partial ? 'is-partial' : 'is-ok', title: r.evidence, 'aria-label': `${r.n}. ${r.name}: ${r.partial ? 'parcialmente atendido' : 'atendido'}` },
          h('span', { class: 'k18__rn t-num' }, String(r.n)),
          h('span', { class: 'k18__rname' }, r.name.replace('Complementação', 'Comple­mentação')),
          h('span', { class: 'k18__rst' }, h('span', { class: 'k18__ico', 'aria-hidden': 'true' }, r.partial ? '◐' : '✓'), r.partial ? 'parcial' : null),
        ),
      ),
    );

    const limits = h(
      'div',
      { class: 'k18__limits', 'aria-label': 'Limitações identificadas nos requisitos parcialmente atendidos' },
      h('p', { class: 'k18__k k18__lk' }, 'Limitações'),
      REQS.filter((r) => r.partial).map((r) =>
        h('p', { class: `k18__lim k18__lim--${r.n}` }, h('b', {}, LIMITS[r.n][0]), LIMITS[r.n][1]),
      ),
      h(
        'p',
        { class: 'k18__src k18__lsrc' },
        `Limitações: Resumo; Quadro 14 (p. ${Q14.printedPage}); p. ${pg(R('parciais-motivo'))} e ${pg(R('sem-visitantes'))}. Matriz completa: ${apxLabel('x18')}. Oito unidades da inspeção documental e exemplos: ${apxLabel('x19')}.`,
      ),
    );

    return h(
      'div',
      { class: 'k18' },
      head,
      h('div', { class: 'k18__stage' }, proc, dims, h('section', { class: 'k18__res' }, counts, bar, limits), refsLine(['silva2026', 'peffers2007', 'yang2024'], { className: 'k18__refs' })),
    );
  },
};
