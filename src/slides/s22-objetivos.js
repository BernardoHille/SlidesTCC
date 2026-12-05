/**
 * Slide 22 — Retomada dos objetivos (definitivo, Etapa 4). Parte VI — Considerações finais (Cap. 6, p. 158–159).
 *
 * Estado único (sem interação). Reutiliza o componente do slide 03 (src/components/objectives.js): mesma ordem,
 * letras a–d, títulos e sínteses aprovados. Abaixo de cada objetivo, a evidência correspondente nas Considerações
 * finais: um recorte de figura, um dado de síntese e a frase do manuscrito (sem atividades fora da formulação).
 * O manuscrito usa "atendido" só para o objetivo (c) e "alcançado" para o objetivo geral; o slide não acrescenta
 * selos de atendimento aos demais. Os 12 requisitos do artefato (Quadro 14) aparecem como avaliação distinta.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { objectivesTrack } from '../components/objectives.js';
import { figCrop } from '../components/figcrop.js';

const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const markWord = (text, term) => {
  const i = text.indexOf(term);
  if (i < 0) throw new Error(`s22: "${term}" ausente do texto do TCC`);
  return [text.slice(0, i), h('mark', {}, term), text.slice(i + term.length)];
};

// por objetivo: recorte (≈ 376 × 141 px), dado de síntese, frase da conclusão (texto do TCC, sem alteração de sentido)
const EVIDENCE = {
  a: {
    crop: { n: 50, rect: [685, 70, 667, 250], k: 0.564, cap: 'Fig. 50b · perfis de solo e circulação' },
    num: 'Quadro 4',
    unit: 'necessidades → estratégias → verificação',
    text: `identificou as condições da sala e as relações entre as peças e os conteúdos`,
    it: C('obj-a'),
  },
  b: {
    crop: { n: 52, rect: [672, 170, 528, 200], k: 0.712, cap: 'Fig. 52b · imagem fisheye de uma tomada' },
    num: '270',
    unit: 'tomadas panorâmicas → 540 imagens fisheye',
    text: 'cobertura das passagens e dos expositores sob diferentes ângulos, com referências de detalhe do Galaxy S25 e dos registros institucionais',
    it: C('obj-b'),
  },
  c: {
    crop: { n: 58, rect: [0, 600, 745, 280], k: 0.5047, cap: 'Fig. 58c · reconstrução de 60.000 iterações' },
    num: '60.000',
    unit: 'iterações · SOG · 4 níveis de detalhe',
    text: 'atendido pela seleção do modelo de 60.000 iterações e por seu tratamento no SuperSplat',
    it: C('obj-c'),
  },
  d: {
    crop: { n: 71, rect: [0, 0, 1138, 427], k: 0.3304, cap: 'Fig. 71 · entrada com minimapa' },
    num: '27',
    unit: 'módulos com inspeção e conteúdos',
    text: 'levou a reconstrução ao navegador e integrou os recursos de consulta: percurso livre ou sequência institucional, com minimapa',
    it: C('obj-d'),
  },
};

export default {
  status: 'final',
  steps: 0,
  printSteps: [0],
  preload: [figure(50).file, figure(52).file, figure(58).file, figure(71).file],
  render() {
    const head = h('header', { class: 's22__head' }, h('h2', { class: 's22__title' }, 'Retomada dos objetivos'), h('p', { class: 's22__k' }, 'Objetivos específicos · slide 3'));

    const annotate = (obj) => {
      const e = EVIDENCE[obj.id];
      return h(
        'div',
        { class: 's22__ev' },
        h('figure', { class: 's22__fig' }, figCrop({ n: e.crop.n, rect: e.crop.rect, scale: e.crop.k, alt: e.crop.cap }), h('figcaption', {}, e.crop.cap)),
        h('p', { class: 's22__num' }, h('span', { class: 't-num' }, e.num), h('small', {}, e.unit)),
        h('p', { class: 's22__txt' }, e.text, h('span', { class: 's22__pg' }, ` (p. ${pg(e.it)})`)),
      );
    };

    const geral = h(
      'section',
      { class: 's22__geral' },
      h('div', { class: 's22__gmain' }, h('p', { class: 's22__rk' }, 'Objetivo geral'), h('p', { class: 's22__gt' }, markWord(C('geral-alcancado').value, 'foi alcançado')), h('p', { class: 's22__pg' }, `TCC, p. ${pg(C('geral-alcancado'))}`)),
      h(
        'div',
        { class: 's22__req' },
        h('p', { class: 's22__rk s22__rk--muted' }, 'Avaliação distinta · requisitos do artefato'),
        h('p', {}, `Quadro 14: 12 requisitos, 10 atendidos e 2 parcialmente atendidos (consistência visual da reconstrução; conferência das narrações por amostragem) (p. ${pg(C('quadro14'))})`),
      ),
    );

    return h('div', { class: 's22' }, head, h('div', { class: 's22__stage' }, objectivesTrack({ mode: 'review', annotate }), geral));
  },
};
