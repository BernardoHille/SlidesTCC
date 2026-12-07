/**
 * Slide 23 — Conclusão e trabalhos futuros (definitivo, Etapa 4). Parte VI — Considerações finais (Cap. 6, p. 158–161).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Resposta — pergunta de pesquisa (texto integral, p. 18) → resposta das Considerações finais (p. 158: aplicável à
 *       aparência e à organização espacial visível; alcance parcial em textos pequenos, superfícies encobertas e fenômenos
 *       temporais) → três contribuições
 *       (representação · integração · aplicabilidade) → Expressão Gráfica em uma linha → trabalhos futuros, com a
 *       comparação entre técnicas em destaque (p. 160) e as demais possibilidades descritas no manuscrito.
 *   1 · Memória da exposição — eco discreto da capa (Figura 91b no mesmo tamanho e posição, campo de gaussianas à
 *       esquerda) e a frase final do manuscrito (p. 161), com a passagem para a demonstração (slide 24).
 * Nenhum trabalho futuro é apresentado como realizado; nenhum compromisso institucional é anunciado.
 */
import { h } from '../core/dom.js';
import { crop, figure, rd } from '../core/data.js';
import { stateRail, syncStates } from '../components/states.js';
import { splatField } from '../components/splats.js';
import splatData from '../data/splats-cover.json';

const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;
const PERGUNTA = rd('pesquisa.pergunta');
const IMG = crop(91, 'b');
const F91 = figure(91);
const STATES = ['Resposta', 'Memória da exposição'];

const mark = (text, term) => {
  const i = text.indexOf(term);
  if (i < 0) throw new Error(`s23: "${term}" ausente do texto do TCC`);
  return [text.slice(0, i), h('mark', {}, term), text.slice(i + term.length)];
};

const CONTRIB = [
  {
    t: 'Representação',
    s: 'cena navegável para consultar a disposição dos expositores e reconhecer elementos durante o percurso',
    p: `p. ${pg(C('navegavel-permitiu'))}`,
  },
  {
    t: 'Integração',
    s: 'cena associada a fotografias de detalhe, modelos e conteúdos do roteiro, que ampliou a consulta a esses elementos',
    p: `p. ${pg(C('associacao-ampliou'))}`,
  },
  {
    t: 'Aplicabilidade',
    s: 'procedimento e diretrizes que podem orientar a captura, a integração das fontes e a avaliação em exposições temporárias, itinerantes ou sujeitas a reorganizações',
    p: `Resumo; p. ${pg(C('procedimento-referencias'))}`,
  },
];

const FUTURE = [
  'testar as diretrizes em mostras temporárias, itinerantes e reorganizadas',
  'ensaios com dispositivos físicos, percursos e redes comparáveis',
  'estudos com visitantes',
  'conservação dos originais, versões e migração de formatos',
  'influência da segmentação, das estimativas geométricas e da assistência de agentes',
];

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [IMG.file],
  render() {
    const head = h('header', { class: 's23__head srail-head' }, h('h2', { class: 's23__title' }, 'Conclusão e trabalhos futuros'), stateRail(STATES));

    const st0 = h(
      'div',
      { class: 's23__state s23__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      h('section', { class: 's23__q' }, h('p', { class: 's23__k' }, 'Pergunta de pesquisa'), h('p', { class: 's23__qt' }, PERGUNTA.value)),
      h(
        'section',
        { class: 's23__ans' },
        // resposta à pergunta (potencialidades e limitações) nos termos das Considerações finais (p. 158)
        h('p', { class: 's23__at' }, mark(C('aplicavel').value, 'aplicável à documentação da aparência e da organização espacial visível da montagem'), ' ', mark(C('alcance-parcial').value, 'alcance foi parcial')),
        h('p', { class: 's23__src' }, `Considerações finais, p. ${pg(C('aplicavel'))}`),
      ),
      h(
        'ol',
        { class: 's23__contrib' },
        CONTRIB.map((c, i) =>
          h(
            'li',
            {},
            h('span', { class: 's23__cn t-num' }, String(i + 1)),
            h('h3', {}, c.t),
            h('p', {}, c.s),
            c.l ? h('p', { class: 's23__lim' }, c.l) : null,
            h('p', { class: 's23__src' }, c.p),
          ),
        ),
      ),
      h(
        'section',
        { class: 's23__fut' },
        h('p', { class: 's23__rk' }, 'Trabalhos futuros'),
        h(
          'div',
          { class: 's23__fmain' },
          h('p', { class: 's23__ft' }, 'Comparar fotogrametria, escaneamento a laser, LiDAR, luz estruturada, NeRF e Gaussian Splatting sob requisitos documentais comuns'),
          h('p', { class: 's23__fs' }, `relacionando aparência, precisão e legibilidade a tempo, custos e publicação (p. ${pg(C('futuro-comparar'))})`),
        ),
        h('ul', { class: 's23__fl' }, FUTURE.map((f) => h('li', {}, f))),
      ),
      h('p', { class: 's23__eg' }, h('b', {}, 'Expressão Gráfica · '), `integração de meios de representar e consultar a exposição (p. ${pg(C('eg-integracao'))})`),
    );

    // estado 1: eco da capa (mesma imagem, tamanho e posição; gaussianas fora da imagem)
    const imgW = 1130;
    const imgH = Math.round((IMG.height / IMG.width) * imgW);
    const field = splatData.field;
    const splats = splatField({ splats: splatData.splats, width: field[0], height: field[1], className: 's23__splats' });
    splats.style.height = `${imgH}px`;
    const st1 = h(
      'div',
      { class: 's23__state s23__state--1 s23__close', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' },
      splats,
      h('figure', { class: 's23__image', style: { width: `${imgW}px`, height: `${imgH}px` } }, h('img', { src: IMG.file, alt: 'Vista oblíqua da reconstrução por Gaussian Splatting da coleção de perfis de solo, a mesma imagem da capa', width: IMG.width, height: IMG.height })),
      h('p', { class: 's23__credit' }, `Reconstrução por Gaussian Splatting · coleção de perfis de solo · Figura ${F91.number}b (TCC, p. ${F91.printedPage})`),
      h(
        'div',
        { class: 's23__memory' },
        h('p', { class: 's23__pre' }, C('fecho-complementar').value),
        h('p', { class: 's23__final' }, mark(C('fecho-memoria').value, 'voltar a situar objetos, informações e processos no espaço em que foram apresentados')),
        h('p', { class: 's23__next' }, h('span', { class: 's23__src' }, `TCC, p. ${pg(C('fecho-memoria'))}`), h('span', {}, 'A seguir · a exposição no ambiente web →')),
      ),
    );

    return h('div', { class: 's23', 'data-state': '0' }, head, h('div', { class: 's23__stage' }, st0), st1);
  },
  onStep(step, section) {
    syncStates(section, '.s23', step);
  },
};
