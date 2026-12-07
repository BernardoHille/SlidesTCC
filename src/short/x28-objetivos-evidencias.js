/**
 * Versão de 15 min · slide 18: Conclusão e trabalhos futuros (adapta src/defense/d18-conclusao.js).
 * Parte VI: Considerações finais (Cap. 6, p. 158–161). Estado único, 30 s.
 *
 *   · Objetivos a–d (src/components/objectives.js, modo 'review'; mesmos títulos do slide 03), cada um com a
 *     evidência registrada nas Considerações finais (Quadro 4; 270 → 540; 60.000 · SOG · 4 níveis; 27 módulos).
 *     Sem selos de atendimento: o manuscrito usa "atendido" só para (c) e "alcançado" para o objetivo geral (p. 158).
 *   · Resposta à pergunta de pesquisa com o texto das Considerações finais (p. 158): aplicabilidade, limites
 *     ("alcance foi parcial") e a necessidade de recursos complementares ("ampliou a consulta"); limites de escopo
 *     da conclusão (p. 160).
 *   · Conhecimento de projeto (DSR): diretrizes do Quadro 17, contribuição transferível (p. 154) e decisões a
 *     testar em outras montagens (p. 156).
 *   · Seis trabalhos futuros (p. 160–161; preservação digital também na delimitação, p. 18); nenhum como realizado.
 *   · Frase final do TCC (p. 161): a contribuição à memória institucional.
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { objectivesTrack } from '../components/objectives.js';

const C = (k) => rd(`conclusao.${k}`);
const D = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const Q17 = frame('quadro-17');

/** Destaca um trecho sem alterar o texto do TCC. */
const mark = (text, term) => {
  const i = text.indexOf(term);
  if (i < 0) throw new Error(`x28: "${term}" ausente do texto do TCC`);
  return [text.slice(0, i), h('mark', { class: 'x28__mark' }, term), text.slice(i + term.length)];
};
/** Confere que um termo exibido em síntese existe no trecho do TCC. */
const has = (it, ...terms) => {
  for (const t of terms) if (!it.value.includes(t)) throw new Error(`x28: "${t}" ausente de ${it.id}`);
  return pg(it);
};

// evidência de cada objetivo específico nas Considerações finais (mesmos dados da versão de 20 min)
const EVIDENCE = {
  a: { num: 'Quadro 4', unit: 'necessidades → estratégias → verificação', it: C('obj-a') },
  b: { num: '270', unit: 'tomadas panorâmicas → 540 imagens fisheye', it: C('obj-b') },
  c: { num: '60.000', unit: 'iterações · SOG · 4 níveis de detalhe', it: C('obj-c') },
  d: { num: '27', unit: 'módulos com inspeção e conteúdos', it: C('obj-d') },
};

// trabalhos futuros (Considerações finais, p. 160–161). "Aferições dimensionais e colorimétricas e estudos com
// visitantes exigem procedimentos próprios" (p. 160) não está em research-data.json: página conferida no PDF.
const FUTURE = [
  { t: 'Comparação entre tecnologias de reconstrução', s: 'fotogrametria, laser, LiDAR, luz estruturada, NeRF e Gaussian Splatting', p: has(C('futuro-comparar'), 'LiDAR', 'NeRF', 'requisitos documentais comuns') },
  { t: 'Aplicação das diretrizes em outras exposições', s: 'temporárias, itinerantes e sujeitas a reorganizações', p: has(C('futuro-testar'), 'testar as diretrizes') },
  { t: 'Estudos com visitantes', s: 'orientação, acessibilidade e compreensão', p: has(C('futuro-visitantes'), 'orientação, acessibilidade, compreensão') },
  { t: 'Aferições de precisão', s: 'dimensionais e colorimétricas, com procedimentos próprios', p: 160 },
  { t: 'Avaliação de desempenho', s: 'transferência, fluidez e qualidade em dispositivos físicos e redes comparáveis', p: has(C('futuro-dispositivos'), 'dispositivos físicos', 'redes comparáveis', 'transferência, fluidez e recuperação da qualidade') },
  { t: 'Conservação e preservação digital', s: 'originais, versões e migração de formatos', p: `18, ${has(C('futuro-conservacao'), 'conservação dos originais, versões e migração de formatos')}` },
];
has(rd('pesquisa.delimitacao'), 'preservação digital');
has(D('contribuicao-transferivel'), 'o que registrar', 'como vincular representações de detalhe à montagem');
has(D('diretrizes-testar'), 'decisões a testar em outras montagens');
if (Q17.rows.length !== 8) throw new Error('x28: Quadro 17 deveria ter oito diretrizes');

export default {
  status: 'final',
  steps: 0,
  preload: [],
  render() {
    const head = h('header', { class: 'x28__head' }, h('h2', { class: 'x28__title' }, 'Conclusão e trabalhos futuros'));

    const annotate = (obj) => {
      const e = EVIDENCE[obj.id];
      return h('p', { class: 'x28__ev' }, h('span', { class: 'x28__num t-num' }, e.num), h('small', {}, `${e.unit} `, h('span', { class: 'x28__pg' }, `(p. ${pg(e.it)})`)));
    };
    const track = objectivesTrack({ mode: 'review', annotate });
    // compacto: título e evidência; as sínteses permanecem no slide 03
    track.querySelectorAll('.objtrack__desc').forEach((n) => n.remove());

    const objetivos = h(
      'section',
      { class: 'x28__obj' },
      h(
        'div',
        { class: 'x28__objh' },
        h('p', { class: 'x28__k' }, 'Objetivos específicos e evidências'),
        h('p', { class: 'x28__geral' }, `Objetivo geral alcançado pela articulação entre levantamento, reconstrução, protótipo, demonstração e avaliação (p. ${pg(C('geral-alcancado'))})`),
      ),
      track,
    );

    const resposta = h(
      'section',
      { class: 'x28__ans' },
      h('p', { class: 'x28__k' }, 'Resposta à pergunta de pesquisa'),
      h(
        'p',
        { class: 'x28__at' },
        mark(C('aplicavel').value, 'aplicável à documentação da aparência e da organização espacial visível da montagem'),
        ' ',
        mark(C('alcance-parcial').value, 'alcance foi parcial'),
        ' ',
        mark(C('associacao-ampliou').value, 'ampliou a consulta'),
      ),
      h(
        'p',
        { class: 'x28__lim' },
        h('span', { class: 'x28__src' }, `Considerações finais, p. ${pg(C('aplicavel'))}`),
        h('span', { class: 'x28__limk' }, 'Limites'),
        h('span', {}, `conclusões restritas à exposição estudada, às oito unidades selecionadas e às condições de inspeção (p. ${has(C('restringem'), 'oito unidades selecionadas')})`),
      ),
    );

    const dsr = h(
      'section',
      { class: 'x28__dsr' },
      h('p', { class: 'x28__k' }, 'Conhecimento de projeto (DSR)'),
      h('p', { class: 'x28__dnum' }, h('span', { class: 't-num' }, String(Q17.rows.length)), ' diretrizes', h('small', {}, ` Quadro 17, p. ${Q17.printedPage}`)),
      h('p', { class: 'x28__dtxt' }, `o que registrar, como vincular o detalhe à montagem e como verificar a consulta (p. ${pg(D('contribuicao-transferivel'))}); decisões a testar em outras montagens (p. ${pg(D('diretrizes-testar'))})`),
    );

    const futuro = h(
      'section',
      { class: 'x28__fut' },
      h('p', { class: 'x28__k' }, 'Trabalhos futuros'),
      h(
        'ol',
        { class: 'x28__fl' },
        FUTURE.map((f) => h('li', {}, h('b', {}, f.t), h('span', {}, f.s, h('small', {}, ` (p. ${f.p})`)))),
      ),
    );

    const fecho = h(
      'p',
      { class: 'x28__close' },
      h('span', { class: 'x28__ck' }, 'Memória institucional', h('span', { class: 'x28__csrc' }, ` · TCC, p. ${pg(C('fecho-memoria'))}`)),
      h('span', { class: 'x28__cq' }, `“${C('fecho-memoria').value}”`),
    );

    return h('div', { class: 'x28' }, head, h('div', { class: 'x28__stage' }, objetivos, resposta, h('div', { class: 'x28__row' }, dsr, futuro), fecho));
  },
};
