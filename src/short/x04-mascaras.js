/**
 * Material suplementar da versão de 15 min · A04: Segmentação e máscaras (estado único, tema claro).
 * Responde a "as fotografias foram mascaradas?". Três blocos:
 *   1 · o que o SAM 3 faz (p. 58–59) e a Figura 26 inteira, como demonstração complementar POSTERIOR (p. 59);
 *   2 · o que a execução de referência registrou: recortes da interface de 29 out. 2026, 13:31 (leitura de
 *       máscaras preexistentes marcada; remoção de objetos e de áreas fixas desmarcadas) e a linha
 *       "Máscaras" do Quadro 5 (p. 57);
 *   3 · limites dos registros: feições e correspondências sem máscaras (p. 59, 97), cobertura no conjunto
 *       original indeterminada (p. 59), aplicação por tomada nas demais etapas indeterminada (p. 97),
 *       treinamento selecionado com leitura de máscaras habilitada e perda alfa desativada (Quadro 6, p. 62)
 *       e cobertura real no conjunto definitivo indeterminada (p. 151).
 * Nunca apresentar a segmentação como aplicada ao conjunto definitivo inteiro.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine } from '../core/data.js';
import { apxHead, apxSource } from '../components/appendix.js';
import { figCrop } from '../components/figcrop.js';
import { shot, scrSrc, q5 } from './f08-preparacao.js';

const F26 = figure(26);
const SAM = rd('metodo.sam3-desc'); // o modelo localiza objetos e delimita os pixels correspondentes, operação chamada de segmentação (p. 58)
const POST = rd('metodo.fig26-posterior'); // A Figura 26 mostra uma demonstração posterior (p. 59)
const COB = rd('preparacao.sam3-cobertura'); // indeterminada (p. 151)
const IND = rd('interpretacao.mascaras-indeterminada'); // a cobertura real de máscaras no conjunto definitivo permaneceu indeterminada (p. 151)
const MASK_ROW = q5('Máscaras', 'Leitura de máscaras preexistentes habilitada', 'Geração automática e máscara para extração de feições desativadas');
const Q6 = frame('quadro-06');
const Q6_MAPS = Q6.rows.find((r) => r[0] === 'Mapas e máscaras');
if (!Q6_MAPS || !/máscaras habilitada/.test(Q6_MAPS[1]) || !/Perda alfa desativada/.test(Q6_MAPS[1])) throw new Error('A04: Quadro 6 divergente');
if (COB.value !== 'indeterminada') throw new Error('A04: preparacao.sam3-cobertura');

const K26 = 0.82;

export default {
  status: 'final',
  steps: 0,
  preload: [F26.file, scrSrc('mascaras'), scrSrc('remocao')],
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A04', title: ctx.slide.title });

    const what = h(
      'section',
      { class: 'x04__what' },
      h('p', { class: 'apx__k' }, 'O que o SAM 3 faz'),
      h(
        'p',
        { class: 'x04__lead' },
        `A partir de uma descrição ou de um exemplo visual, ${SAM.value} (p. ${SAM.src.printedPage}). Uma máscara indica os pixels que podem ser ignorados em uma operação: o mascaramento preserva os pixels da fotografia original; o preenchimento generativo, por sua vez, sintetiza conteúdo (p. 58–59). Tripés, pessoas e objetos temporários são candidatos a exclusão quando interferem no registro da montagem.`,
      ),
    );

    const fig = h(
      'figure',
      { class: 'x04__fig' },
      figCrop({ n: 26, rect: [0, 0, F26.width, F26.height], scale: K26, alt: 'Figura 26: fotografia com extintor, máscara binária do extintor e sobreposição dos limites da região segmentada' }),
      h(
        'figcaption',
        {},
        h('span', { class: 'x04__tag' }, 'Demonstração posterior'),
        h('span', { class: 'x04__cap' }, `${figureCaption(F26)}: (a) fotografia, (b) máscara, (c) sobreposição. ${POST.value}: uma instrução textual identificou o extintor (p. ${POST.src.printedPage}). Não representa o processamento final.`),
        h('span', { class: 'apx__src' }, sourceLine(F26)),
      ),
    );

    const ui = h(
      'section',
      { class: 'x04__run' },
      h('p', { class: 'apx__k' }, 'Na execução de referência'),
      h(
        'div',
        { class: 'x04__crow' },
        shot('mascaras', { scale: 0.86, alt: 'Use the masks found next to the photos: marcado' }),
        h('p', {}, h('b', {}, 'Marcado: '), 'leitura de máscaras preexistentes, junto às fotografias.'),
      ),
      h(
        'div',
        { class: 'x04__crow' },
        shot('remocao', { scale: 0.86, alt: 'Remove moving or unwanted objects e Remove fixed areas of the frame: desmarcados' }),
        h('p', {}, h('b', {}, 'Desmarcados: '), 'remover objetos em movimento ou indesejados; remover áreas fixas da imagem (tradução da nota da Figura 24, p. 57).'),
      ),
      h('p', { class: 'apx__src' }, 'Recortes da captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31 (mesma série da Figura 24), escala 0,86.'),
      h('p', { class: 'x04__q5' }, h('b', {}, `Quadro 5, linha Máscaras (p. ${frame('quadro-05').printedPage}): `), MASK_ROW),
    );

    const limits = h(
      'section',
      { class: 'x04__lim' },
      h('p', { class: 'apx__k' }, 'Limites dos registros'),
      h(
        'ul',
        {},
        h('li', {}, 'Alinhamento de referência: extração de feições e correspondência executadas ', h('b', {}, 'sem máscaras'), ' (p. 59, 97).'),
        h('li', {}, 'Cobertura de máscaras no conjunto original: ', h('b', {}, 'indeterminada'), ' (p. 59).'),
        h('li', {}, 'Aplicação por tomada nas demais etapas: ', h('b', {}, 'indeterminada'), ' (p. 97).'),
        h('li', {}, `Treinamento selecionado (Quadro 6, p. ${Q6.printedPage}): leitura de máscaras habilitada e perda alfa desativada; ${IND.value} (p. ${IND.src.printedPage}).`),
        h('li', {}, 'SAM 3 em ensaios de preparação: não se afirma segmentação aplicada a todo o conjunto definitivo.'),
      ),
    );

    return h(
      'div',
      { class: 'apx x04' },
      head,
      h(
        'div',
        { class: 'apx__body x04__body' },
        h('div', { class: 'x04__left' }, what, fig),
        h('div', { class: 'x04__right' }, ui, limits, apxSource('Seção 3.3.3 (TCC, p. 57–59), seção 4.2 (p. 97) e seção 5.5 (p. 151)', 'Carion et al. (2026); Meta ([s. d.]); Spirula Studio (2026a)')),
      ),
    );
  },
};
