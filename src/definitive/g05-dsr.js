/**
 * Apresentação definitiva · slide 05 · Design Science Research (estado único, 35 s).
 * Origem: slide 07 da versão consolidada (src/short/f06-dsr.js), com a mesma composição: caracterização
 * da pesquisa, as seis atividades da DSRM, o arco de iteração, o destaque do desenvolvimento e a frase
 * "Construção e avaliação do artefato como meio de investigação.". O módulo de origem não é alterado.
 * Mudanças da revisão de 7 dez. 2026: a legenda extensa do Quadro 3 fica reduzida à identificação do
 * quadro e à fonte (atribuição a Peffers et al., 2007) e saem as duas citações de página repetidas junto
 * ao subtítulo e à frase (a página já consta da legenda).
 */
import f06 from '../short/f06-dsr.js';
import { frame } from '../core/data.js';

const Q3 = frame('quadro-03');
if (!/Peffers et al\. \(2007\)/.test(Q3.source)) throw new Error('g05: fonte do Quadro 3 sem Peffers et al. (2007)');

export default {
  ...f06,
  render(ctx) {
    const el = f06.render(ctx);
    const src = el.querySelector('.f06__src');
    if (!src) throw new Error('g05: legenda do Quadro 3 não encontrada no módulo de origem');
    src.textContent = `Quadro 3 (TCC, p. ${Q3.printedPage}), com os nomes das atividades abreviados. Fonte: ${Q3.source.replace(/^e/, 'E')}`;
    el.querySelectorAll('.f06__pg, .f06__qsrc').forEach((n) => n.remove());
    return el;
  },
};
