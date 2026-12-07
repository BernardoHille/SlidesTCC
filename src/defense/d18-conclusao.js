/**
 * Defesa · slide 18: Objetivos, conclusão e trabalhos futuros (condensa os slides 22 e 23 da versão completa).
 * Parte VI: Considerações finais (Cap. 6, p. 158–161). Estado único.
 *
 *   · Objetivos: a sequência a–d do slide 03 (src/components/objectives.js, modo 'review'; mesmos títulos), cada um
 *     com a evidência registrada nas Considerações finais (Quadro 4; 270 tomadas → 540 fisheye; 60.000 iterações,
 *     SOG e 4 níveis de detalhe; 27 módulos). Sem selos de atendimento: o manuscrito usa "atendido" só para (c) e
 *     "alcançado" para o objetivo geral (p. 158). Os requisitos do artefato (Quadro 14) não aparecem aqui.
 *   · Resposta à pergunta de pesquisa nos termos das Considerações finais (p. 158): aplicável à aparência e à
 *     organização espacial visível; alcance parcial em textos pequenos, superfícies encobertas e fenômenos temporais;
 *     a associação a fotografias de detalhe, modelos e conteúdos do roteiro ampliou a consulta.
 *   · Trabalhos futuros (p. 160–161), em quatro frentes; nenhum apresentado como realizado.
 *   · Frase final do TCC (p. 161) como fecho discreto; a demonstração vem a seguir (slide 19).
 * As figuras por objetivo, as três contribuições e o eco da capa permanecem na versão completa (slides 22 e 23).
 */
import { h } from '../core/dom.js';
import { rd } from '../core/data.js';
import { objectivesTrack } from '../components/objectives.js';

const C = (k) => rd(`conclusao.${k}`);
const pg = (it) => it.src.printedPage;

/** Destaca um trecho sem alterar o texto do TCC. */
const mark = (text, term) => {
  const i = text.indexOf(term);
  if (i < 0) throw new Error(`d18: "${term}" ausente do texto do TCC`);
  return [text.slice(0, i), h('mark', { class: 'd18__mark' }, term), text.slice(i + term.length)];
};

// evidência de cada objetivo específico nas Considerações finais (mesmos dados do slide 22 da versão completa)
const EVIDENCE = {
  a: { num: 'Quadro 4', unit: 'necessidades → estratégias → verificação', it: C('obj-a') },
  b: { num: '270', unit: 'tomadas panorâmicas → 540 imagens fisheye', it: C('obj-b') },
  c: { num: '60.000', unit: 'iterações · SOG · 4 níveis de detalhe', it: C('obj-c') },
  d: { num: '27', unit: 'módulos com inspeção e conteúdos', it: C('obj-d') },
};

// trabalhos futuros (Considerações finais, p. 160–161)
const FUTURE = [
  { t: 'Comparar técnicas de reconstrução', s: 'fotogrametria, laser, LiDAR, luz estruturada, NeRF e Gaussian Splatting sob requisitos documentais comuns', p: pg(C('futuro-comparar')) },
  { t: 'Testar as diretrizes em outras exposições', s: 'temporárias, itinerantes e sujeitas a reorganizações', p: pg(C('futuro-testar')) },
  { t: 'Estudos com visitantes', s: 'orientação, acessibilidade e compreensão', p: pg(C('futuro-visitantes')) },
  { t: 'Precisão, desempenho e conservação', s: 'aferições com procedimentos próprios; dispositivos e redes; originais, versões e formatos', p: `${pg(C('restringem'))}–${pg(C('futuro-conservacao'))}` },
];

export default {
  status: 'final',
  steps: 0,
  preload: [],
  render() {
    const head = h('header', { class: 'd18__head' }, h('h2', { class: 'd18__title' }, 'Objetivos, conclusão e trabalhos futuros'));

    const annotate = (obj) => {
      const e = EVIDENCE[obj.id];
      return h('p', { class: 'd18__ev' }, h('span', { class: 'd18__num t-num' }, e.num), h('small', {}, `${e.unit} (p. ${pg(e.it)})`));
    };
    const track = objectivesTrack({ mode: 'review', annotate });
    // compacto: título e evidência; as sínteses permanecem no slide 03
    track.querySelectorAll('.objtrack__desc').forEach((n) => n.remove());

    const objetivos = h(
      'section',
      { class: 'd18__obj' },
      h(
        'div',
        { class: 'd18__objh' },
        h('p', { class: 'd18__k' }, 'Objetivos específicos e evidências'),
        h('p', { class: 'd18__geral' }, `Objetivo geral alcançado pela articulação entre levantamento, reconstrução, protótipo, demonstração e avaliação (p. ${pg(C('geral-alcancado'))})`),
      ),
      track,
    );

    const resposta = h(
      'section',
      { class: 'd18__ans' },
      h('p', { class: 'd18__k' }, 'Resposta à pergunta de pesquisa'),
      h(
        'p',
        { class: 'd18__at' },
        mark(C('aplicavel').value, 'aplicável à documentação da aparência e da organização espacial visível da montagem'),
        ' ',
        mark(C('alcance-parcial').value, 'alcance foi parcial'),
        ' ',
        mark(C('associacao-ampliou').value, 'ampliou a consulta'),
      ),
      h('p', { class: 'd18__src' }, `Considerações finais, p. ${pg(C('aplicavel'))}`),
    );

    const futuro = h(
      'section',
      { class: 'd18__fut' },
      h('p', { class: 'd18__k' }, 'Trabalhos futuros'),
      h(
        'ol',
        { class: 'd18__fl' },
        FUTURE.map((f) => h('li', {}, h('b', {}, f.t), h('span', {}, f.s, h('small', {}, ` (p. ${f.p})`)))),
      ),
    );

    const fecho = h(
      'p',
      { class: 'd18__close' },
      `“${C('fecho-memoria').value}” `,
      h('span', { class: 'd18__csrc' }, `TCC, p. ${pg(C('fecho-memoria'))}`),
    );

    return h('div', { class: 'd18' }, head, h('div', { class: 'd18__stage' }, objetivos, resposta, futuro, fecho));
  },
};
