/**
 * Material suplementar da versão de 15 min · A09 · Evolução das reconstruções (tema claro, estado único).
 * §3.3.4 (p. 64) e §4.3 (p. 98–99).
 *
 *  - Figura 56 em tamanho original (1216 × 255): mesma câmera, estados preservados de EXECUÇÕES DISTINTAS
 *    (6.000 e 12.000 iterações partiram da nuvem densa; 30.000, da esparsa). Não é apresentada como uma
 *    sequência contínua de um único treinamento.
 *  - Figura 57 a 0,6×: contagem esparsa inicial e leituras ARREDONDADAS da interface no ensaio preliminar;
 *    o treinamento comparativo de 30.000 foi realizado separadamente (Quadro 7).
 * Textos com a redação do TCC; números lidos de data/ (Tabela 2, research-data).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { apxHead, apxSource } from '../components/appendix.js';
import { refsLine } from '../components/refs.js';

const RC = (k) => rd(`reconstrucao.${k}`);
const pg = (it) => it.src.printedPage;
const F56 = figure(56);
const F57 = figure(57);
const T2 = table('tabela-02');
const Q7 = frame('quadro-07');
const PRELIM = T2.rows.find((r) => /preliminar/.test(r[0]));
if (!PRELIM || PRELIM[1] !== '6 h 19 min') throw new Error('x09: Tabela 2 sem o ensaio preliminar esperado');
if (!/RTX 3060/.test(RC('preliminar-duracao').value)) throw new Error('x09: preliminar-duracao inesperado');
const K57 = 0.6; // Figura 57 (1330 × 610) abaixo do tamanho original

function fig(f, k, note) {
  const w = Math.round(f.width * k);
  const hh = Math.round(f.height * k);
  const img = h('img', { src: f.file, alt: figureCaption(f), width: w, height: hh, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${hh}px` } });
  const box = h('div', { class: 'x09__img', title: `Ampliar a Figura ${f.number}` }, img);
  box.addEventListener('click', () => box.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` } })));
  return h('figure', { class: `x09__fig x09__fig--${f.number}` }, box, h('figcaption', { class: 'apx__src' }, `${figureCaption(f)}. ${note} ${sourceLine(f)}`));
}

export default {
  status: 'final',
  steps: 0,
  preload: [F56.file, F57.file],
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A09', title: ctx.slide.title }, { aside: refsLine(['kerbl2023', 'spirula2026a'], { className: 'x09__refs' }) });

    const row56 = h(
      'section',
      { class: 'x09__row x09__row--56' },
      fig(F56, 1, 'Tamanho original.'),
      h(
        'div',
        { class: 'x09__side' },
        h('p', { class: 'apx__k' }, `Mesma câmera, execuções distintas`),
        h('p', {}, `Os estados de 6.000 e 12.000 iterações partiram da nuvem densa, e o de 30.000, da esparsa (p. 64 e ${F56.printedPage}).`),
        h('p', {}, `No mesmo enquadramento, o piso do corredor, as luminárias e os painéis laterais tornam-se reconhecíveis à medida que a representação da sala ganha definição (p. ${F56.printedPage}).`),
        h('p', { class: 'apx__note' }, h('b', {}, 'Não é uma sequência contínua: '), 'são checkpoints preservados de execuções diferentes, renderizados com posição, orientação, campo de visão e resolução fixos.'),
      ),
    );

    const row57 = h(
      'section',
      { class: 'x09__row x09__row--57' },
      fig(F57, K57, `Exibida a ${String(K57).replace('.', ',')}×.`),
      h(
        'div',
        { class: 'x09__side' },
        h('p', { class: 'apx__k' }, 'Leituras do ensaio preliminar'),
        h('p', {}, `A Figura ${F57.number} reúne a contagem esparsa inicial e as leituras arredondadas do ensaio preliminar (p. ${F57.printedPage}).`),
        h('p', {}, `Nesse ensaio, de 29 out. 2026, a nuvem esparsa de 501.670 pontos iniciou a representação e a execução, em RTX 3060, durou cerca de ${PRELIM[1]}; o PLY final teve ${PRELIM[2]} gaussianas (p. ${pg(RC('preliminar-duracao'))}; Tabela ${T2.number}).`),
        h(
          'p',
          { class: 'apx__note' },
          h('b', {}, 'Valores arredondados, de outro ensaio: '),
          `o gráfico não descreve o treinamento selecionado de 60.000 iterações. O treinamento comparativo de 30.000 foi realizado separadamente, conforme o Quadro ${Q7.number} (p. ${Q7.printedPage} e ${F57.printedPage}).`,
        ),
        apxSource(`Figuras ${F56.number} e ${F57.number} e seção 4.3 (TCC, p. ${F56.printedPage}–${F57.printedPage}); seção 3.3.4 (p. ${Q7.printedPage})`),
      ),
    );

    return h('div', { class: 'apx x09' }, head, h('div', { class: 'apx__body' }, h('div', { class: 'x09__grid' }, row56, row57)));
  },
};
