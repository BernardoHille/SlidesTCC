/**
 * Apresentação definitiva · slide 10 · Três treinamentos, a mesma fotografia (estado único, 60 s).
 * Origem: slide 12 da versão consolidada (src/short/f10-comparacao.js), com a mesma composição, a pedido do
 * autor: fotografia de referência e os ensaios de 30.000, 60.000 e 120.000 iterações nas Figuras 58 a 61,
 * a seleção de 60.000 e a ressalva sobre os parâmetros de treinamento (Quadro 7).
 * Sai apenas a linha de chamada para o material suplementar; o módulo de origem não é alterado.
 */
import f10 from '../short/f10-comparacao.js';

export default {
  ...f10,
  render(ctx) {
    const el = f10.render(ctx);
    const apx = el.querySelector('.f10__apx');
    if (!apx) throw new Error('g10: chamada para o suplementar não encontrada no módulo de origem');
    apx.remove();
    return el;
  },
};
