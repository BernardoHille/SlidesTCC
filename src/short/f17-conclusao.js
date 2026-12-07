/**
 * Versão de 15 min · slide 17: Conclusão e trabalhos futuros (revisão de síntese; antigo slide 18).
 * Parte VI: Considerações finais (Cap. 6, p. 158–161). Estado único, 30 s.
 *
 * Três linhas editoriais (rótulo à esquerda, conteúdo à direita) e o fecho:
 *   · Resposta à pesquisa: síntese próxima ao texto das Considerações finais (p. 158). O trecho destacado é literal
 *     ("aplicável à documentação da aparência e da organização espacial visível da montagem", conferido contra
 *     research-data.json); "com limitações que exigiram recursos complementares" sintetiza "alcance foi parcial" e
 *     "ampliou a consulta" (p. 158). Delimitação em forma curta (p. 160).
 *   · Contribuição: ambiente 3D interativo navegável (título e pergunta do TCC) e as oito diretrizes do Quadro 17
 *     (p. 156), decisões a testar em outras montagens (p. 156–157) cuja aplicação permanece a investigar (p. 160).
 *   · Trabalhos futuros em três frentes (p. 160–161): comparação entre tecnologias; outras exposições e estudos com
 *     visitantes; precisão (p. 160), desempenho em dispositivos e redes (p. 161) e preservação digital (p. 161).
 *     Nenhuma apresentada como realizada.
 *   · Fecho: frase final do TCC sobre a memória institucional (p. 161), literal.
 * Movidos para o suplementar A27 (x28, antigo slide 18): objetivos a–d com evidências, resposta integral (alcance
 * parcial e ampliação da consulta), conhecimento de projeto detalhado e os seis trabalhos futuros.
 */
import { apxLabel } from '../core/apx.js';
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';

const C = (k) => rd(`conclusao.${k}`);
const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
/** Confere que um termo exibido (literal ou em síntese) existe no trecho do TCC. */
const has = (it, ...terms) => {
  for (const t of terms) if (!it.value.includes(t)) throw new Error(`f17: "${t}" ausente de ${it.id}`);
  return pg(it);
};
const span = (a, b) => (a === b ? `${a}` : `${a}–${b}`);

const Q17 = frame('quadro-17');
if (Q17.rows.length !== 8) throw new Error('f17: Quadro 17 deveria ter oito diretrizes');

// resposta (p. 158)
const LITERAL = 'aplicável à documentação da aparência e da organização espacial visível da montagem';
const P_RESP = has(C('aplicavel'), LITERAL, 'mostrou-se');
has(C('alcance-parcial'), 'alcance foi parcial');
has(C('associacao-ampliou'), 'ampliou a consulta');
has(C('investigou'), 'Gaussian Splatting');
// delimitação (p. 160)
const P_LIM = has(C('restringem'), 'As conclusões se restringem à exposição estudada', 'às condições de inspeção');
// contribuição (p. 156–157, 160)
const P_TESTAR = has(D('diretrizes-testar'), 'decisões a testar em outras montagens');
const P_NOVAS = has(D('novas-exposicoes'), 'avaliação em novas exposições');
const P_INVESTIGAR = has(C('diretrizes-investigar'), 'em outras exposições permanece como possibilidade a investigar');
// trabalhos futuros (p. 160–161). "Aferições dimensionais e colorimétricas [...] exigem procedimentos próprios" e a
// precisão na comparação entre técnicas (p. 160) não estão separadas em research-data.json: página conferida no PDF.
const P_COMPARAR = has(C('futuro-comparar'), 'fotogrametria', 'NeRF e Gaussian Splatting');
const P_PRECISAO = has(C('futuro-relacionar'), 'precisão');
const P_OUTRAS = has(C('futuro-testar'), 'testar as diretrizes');
const P_VISIT = has(C('futuro-visitantes'), 'Estudos com visitantes');
const P_DESEMP = has(C('futuro-dispositivos'), 'dispositivos físicos', 'fluidez');
const P_PRESERV = has(C('futuro-conservacao'), 'conservação dos originais, versões e migração de formatos');
has(rd('pesquisa.delimitacao'), 'preservação digital');
const FUTURE = [
  { t: 'Comparação entre tecnologias de reconstrução', p: `${P_COMPARAR}` },
  { t: 'Aplicação em outras exposições e avaliação com visitantes', p: span(P_OUTRAS, P_VISIT) },
  { t: 'Estudos de precisão, desempenho e preservação digital', p: span(P_PRECISAO, Math.max(P_DESEMP, P_PRESERV)) },
];
// fecho (p. 161)
const FECHO = C('fecho-memoria');

/** Destaca o trecho literal sem alterar o texto. */
const mark = (text, term) => {
  const i = text.indexOf(term);
  if (i < 0) throw new Error(`f17: "${term}" ausente do texto`);
  return [text.slice(0, i), h('mark', { class: 'f17__mark' }, term), text.slice(i + term.length)];
};

export default {
  status: 'final',
  steps: 0,
  preload: [],
  render() {
    const head = h('header', { class: 'f17__head' }, h('h2', { class: 'f17__title' }, 'Conclusão e trabalhos futuros'));
    const row = (label, cls, ...content) => h('section', { class: `f17__row ${cls}` }, h('p', { class: 'f17__k' }, label), h('div', { class: 'f17__c' }, ...content));

    const resposta = row(
      'Resposta à pesquisa',
      'f17__row--ans',
      h('p', { class: 'f17__at' }, mark(`O Gaussian Splatting mostrou-se ${LITERAL} estudada, com limitações que exigiram recursos complementares.`, LITERAL), h('span', { class: 'f17__src' }, `Considerações finais, p. ${P_RESP}`)),
      h('p', { class: 'f17__lim' }, 'Conclusões restritas à exposição estudada e às condições de inspeção', h('span', { class: 'f17__pg' }, ` (p. ${P_LIM})`)),
    );

    const contrib = row(
      'Contribuição',
      'f17__row--con',
      h(
        'p',
        { class: 'f17__con' },
        h('span', {}, 'Ambiente 3D interativo navegável'),
        h('span', { class: 'f17__and' }, ' e '),
        h('span', {}, 'oito diretrizes de projeto'),
        h('span', { class: 'f17__pg' }, ` Quadro 17, p. ${Q17.printedPage}`),
      ),
      h('p', { class: 'f17__sub' }, 'a adaptar e avaliar em outras exposições', h('span', { class: 'f17__pg' }, ` (p. ${span(P_TESTAR, P_NOVAS)}, ${P_INVESTIGAR})`)),
    );

    const futuro = row(
      'Trabalhos futuros',
      'f17__row--fut',
      h(
        'ol',
        { class: 'f17__fl' },
        FUTURE.map((f, i) => h('li', {}, h('span', { class: 'f17__n t-num' }, String(i + 1)), h('span', { class: 'f17__ft' }, f.t, h('span', { class: 'f17__pg' }, ` (p. ${f.p})`)))),
      ),
      h('p', { class: 'f17__pg f17__apx' }, `Evidências por objetivo e trabalhos futuros detalhados: ${apxLabel('x28')}`),
    );

    const fecho = h(
      'figure',
      { class: 'f17__close' },
      h('span', { class: 'f17__qm', 'aria-hidden': 'true' }, '“'),
      h('blockquote', { class: 'f17__cq' }, `${FECHO.value}”`, h('span', { class: 'f17__csrc' }, `TCC, p. ${pg(FECHO)}`)),
    );

    return h('div', { class: 'f17' }, head, h('div', { class: 'f17__stage' }, resposta, contrib, futuro, fecho));
  },
};
