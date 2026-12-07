/**
 * Linha de referências de um slide (discreta, legível): "Referências  Cury, 2005; Ibram, 2017".
 * As chaves vêm de data/references.json; nenhuma referência é escrita à mão.
 */
import { h } from '../core/dom.js';
import { cite } from '../core/data.js';

export function refsLine(keys, { label = 'Referências', className = '', extra } = {}) {
  return h(
    'p',
    { class: `refs ${className}` },
    // rótulos de página ("TCC, p. 29") não vão em caixa alta
    h('span', { class: `refs__label ${/^TCC/.test(label) ? 'refs__label--page' : ''}` }, label),
    h('span', { class: 'refs__list' }, cite(keys)),
    extra ? h('span', { class: 'refs__extra' }, extra) : null,
  );
}

/**
 * Notas do apresentador em blocos fixos (mensagem, operação, pontos, cuidados, referências, transição, tempo).
 * `operacao` (Etapa 3): sequência de estados a acionar, p. ex. "→ estado 2 → detalhe".
 * `cuidados` (Etapa 3): ressalvas científicas que não devem ser omitidas na fala.
 * Roteiro oral (versão de 15 minutos): `fala` (texto sugerido), `indicar` (o que apontar na tela) e
 * `omitir` (o que pode sair se houver atraso) vêm primeiro, com o tempo; os demais blocos ficam como apoio
 * para a arguição.
 */
export function speakerNotes({ fala, indicar, omitir, mensagem, operacao, pontos = [], cuidados = [], referencias, transicao, tempo, fontes }) {
  const support = [
    mensagem ? `MENSAGEM: ${mensagem}` : null,
    operacao ? `OPERAÇÃO: ${operacao}` : null,
    pontos.length ? 'PONTOS' : null,
    ...pontos.map((p) => `• ${p}`),
    cuidados.length ? 'CUIDADOS' : null,
    ...cuidados.map((p) => `• ${p}`),
    referencias ? `REFERÊNCIAS: ${referencias}` : null,
    fontes ? `FONTES DO SLIDE: ${fontes}` : null,
  ];
  const lines = fala
    ? [
        tempo ? `TEMPO: ${tempo}` : null,
        'FALA SUGERIDA',
        fala,
        indicar ? `INDICAR: ${indicar}` : null,
        transicao ? `TRANSIÇÃO: ${transicao}` : null,
        omitir ? `SE ESTIVER ATRASADO: ${omitir}` : null,
        '',
        'APOIO PARA A ARGUIÇÃO',
        ...support,
      ]
    : [...support, transicao ? `TRANSIÇÃO: ${transicao}` : null, tempo ? `TEMPO: ${tempo}` : null];
  return lines
    .filter((x) => x != null && x !== false)
    .join('\n');
}
