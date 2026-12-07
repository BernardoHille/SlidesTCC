/**
 * A11 — Uso da IA e contribuição autoral (material suplementar). Seções 3.3.3, 3.4 e 5.5 (p. 55, 81, 91,
 * 116, 136, 151–152).
 *
 * Estados exclusivos:
 *   0 · Ferramentas no fluxo — SAM 3, MoGe-2 e RoMa v2 com o papel e o limite de cada um (p. 151) e as
 *       atividades documentadas dos agentes de programação (p. 91 e 151).
 *   1 · Narrações — cadeia em cinco etapas: conteúdo da equipe da exposição → adaptação → modo de voz do
 *       ChatGPT → integração e sincronização → conferência por amostragem (requisito 8 parcial).
 *   2 · Assistência e responsabilidade — o que as ferramentas auxiliaram e o que coube ao pesquisador
 *       (p. 91 e 152), com o crédito à equipe da exposição e a mensagem-síntese.
 * Sem percentuais de contribuição humana ou de IA: o TCC descreve a contribuição pelas atividades apoiadas
 * e pelas verificações realizadas (p. 152).
 */
import { h } from '../core/dom.js';
import { rd, ref } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const I = (k) => rd(`interpretacao.${k}`);
const AR = (k) => rd(`artefato.${k}`);
const RS = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const cut = (s) => s.replace(/\.$/, '');
const STATES = ['Ferramentas no fluxo', 'Narrações', 'Assistência e responsabilidade'];
const MESSAGE = 'As ferramentas de IA auxiliaram scripts, desenvolvimento web, testes e preparação editorial e geraram a voz das narrações; as decisões e a responsabilidade técnica e acadêmica couberam ao pesquisador (p. 91, 152).';

/* ---------- estado 0 ---------- */
function tools() {
  const model = (name, cite, role, limit) => h('article', { class: 'a11__model' }, h('p', { class: 'a11__mn' }, h('b', {}, name), h('span', {}, cite)), h('p', { class: 'a11__mr' }, role), h('p', { class: 'a11__ml' }, h('span', {}, 'Limite '), limit));
  return h(
    'div',
    { class: 'a11__s0' },
    h(
      'section',
      { class: 'a11__models' },
      h('p', { class: 'apx__k' }, 'Modelos auxiliares na preparação (p. 151)'),
      model('SAM 3', ref('carion2026').cite, `${cut(I('sam3-experimentar').value.replace(/^Na preparação de imagens, o SAM 3 serviu para /, 'Serviu para '))}.`, `o alinhamento de referência foi executado sem máscaras; ${I('mascaras-indeterminada').value}.`),
      model('MoGe-2', ref('wangmoge2025').cite, `${cut(I('moge2-estimou').value.replace(/^O MoGe-2 estimou/, 'Estimou'))}.`, `${cut(I('normais-peso').value.replace(/^O treinamento adotado atribuiu/, 'o treinamento adotado atribuiu'))}.`),
      model('RoMa v2', ref('edstedt2025').cite, `${cut(I('roma2-relacionou').value.replace(/^O RoMa v2, por sua vez, relacionou/, 'Relacionou'))}.`, 'as posições iniciais das gaussianas vieram da nuvem esparsa (p. 151).'),
      h('p', { class: 'apx__note is-muted' }, h('b', {}, 'Núcleo do 3DGS. '), `${cut(I('nucleo-3dgs').value)} (p. ${pg(I('nucleo-3dgs'))}).`),
    ),
    h(
      'section',
      { class: 'a11__agents' },
      h('p', { class: 'apx__k' }, 'Agentes de programação: atividades documentadas'),
      h('p', { class: 'a11__lead' }, `${cut(I('ferramentas-ia').value)} (p. ${pg(I('ferramentas-ia'))}).`),
      h(
        'ul',
        { class: 'a11__ul' },
        h('li', {}, h('b', {}, 'Modelagem. '), `${cut(I('agentes-modelagem').value.replace(/^Na modelagem, auxiliaram/, 'Auxiliaram'))}.`),
        h('li', {}, h('b', {}, 'Ambiente web. '), `${cut(I('agentes-web').value.replace(/^No ambiente web, apoiaram/, 'Apoiaram'))}.`),
        h('li', {}, h('b', {}, 'Encadeamento. '), `${cut(I('agentes-glb').value)}; ${cut(I('agentes-encadeamento').value).charAt(0).toLowerCase()}${cut(I('agentes-encadeamento').value).slice(1)}.`),
        h('li', {}, h('b', {}, 'Revisão. '), `${cut(I('agentes-experimentar').value)} (p. ${pg(I('agentes-experimentar'))}).`),
      ),
      h('p', { class: 'apx__note' }, h('b', {}, 'Sem medida de economia de tempo. '), `${cut(I('produtividade-contexto').value)} (Cui et al., 2026; Becker et al., 2025). ${cut(I('sem-economia-tempo').value)} (p. ${pg(I('sem-economia-tempo'))}).`),
    ),
  );
}

/* ---------- estado 1 ---------- */
function narration() {
  const steps = [
    { who: 'Equipe da exposição', t: 'Conteúdo científico e educativo', d: `${cut(RS('conteudo-equipe').value)}; o roteiro orientou a associação entre objetos e explicações (Silva et al., 2026; p. 139 e ${pg(RS('conteudo-equipe'))}).`, cls: 'is-team' },
    { who: 'Pesquisador', t: 'Adaptação dos textos', d: 'Os textos foram adaptados para a consulta digital (p. 81 e 152).', cls: 'is-author' },
    { who: 'Ferramenta de IA', t: 'Geração das faixas', d: 'O modo de voz do ChatGPT, referido no desenvolvimento como GPT Live, foi usado para gerar as faixas (p. 81 e 152).', cls: 'is-ai' },
    { who: 'Pesquisador', t: 'Integração e sincronização', d: 'A edição e a integração associaram trechos da fala, textos, marcadores e clipes nos casos previstos; a animação avança entre instantes da fala definidos na preparação (p. 82 e 152).', cls: 'is-author' },
    { who: 'Pesquisador', t: 'Conferência', d: `${cut(RS('sincronia-amostrada').value)} (p. ${pg(RS('sincronia-amostrada'))}). O conteúdo dos trechos narrados foi comparado por amostragem: requisito 8 parcialmente atendido (Quadro 14, p. 136).`, cls: 'is-author' },
  ];
  return h(
    'div',
    { class: 'a11__s1' },
    h('ol', { class: 'a11__chain' }, steps.map((s, i) => h('li', { class: s.cls }, h('span', { class: 'a11__sn t-num' }, String(i + 1)), h('p', { class: 'a11__who' }, s.who), h('p', { class: 'a11__st' }, s.t), h('p', { class: 'a11__sd' }, s.d)))),
    h(
      'div',
      { class: 'a11__facts' },
      h('p', {}, h('b', { class: 't-num' }, '125'), ' faixas em 24 módulos'),
      h('p', {}, h('b', { class: 't-num' }, '1 h 15 min 39 s'), ' de reprodução'),
      h('p', {}, h('b', { class: 't-num' }, '110 + 15'), ' faixas de itens e de introduções'),
      h('p', {}, h('b', { class: 't-num' }, '11'), ' clipes sincronizados em 8 módulos'),
    ),
    h(
      'div',
      { class: 'a11__band' },
      h('p', { class: 'apx__note' }, h('b', {}, 'Crédito. '), 'O conteúdo científico e educativo das narrações é da equipe da Exposição Didática de Solos (Silva et al., 2026). A ferramenta de IA produziu a voz das faixas a partir dos textos adaptados.'),
      h('p', { class: 'apx__note is-muted' }, h('b', {}, 'Tempo de produção. '), 'A duração caracteriza a quantidade de conteúdo disponível; o tempo empregado para produzi-lo permanece indeterminado. A narração, já gravada, é reproduzida pela aplicação (p. 152).'),
    ),
    apxSource(`Seções 3.3.6 e 5.5 (TCC, p. 81–82 e 152); Tabela 6 (p. 138); ${AR('narracoes').value} (p. ${pg(AR('narracoes'))})`, `${ref('openaisd').cite}; ${ref('silva2026').cite}`),
  );
}

/* ---------- estado 2 ---------- */
function responsibility() {
  const assist = [
    ['scripts de modelagem, desenvolvimento web, otimização, testes e preparação editorial do TCC', 'p. 91'],
    ['experimentar mudanças, revisar a implementação e corrigir problemas', 'p. 151'],
    ['geração das faixas de narração a partir dos textos adaptados', 'p. 152'],
    ['tarefas específicas da preparação: máscaras (ensaio), profundidades e normais, correspondências', 'p. 151'],
  ];
  const author = cut(I('pesquisador-definiu').value.split('. Os agentes')[0])
    .replace(/^O pesquisador /, '')
    .split(/, (?=selecionou|decidiu|aprovou)| e (?=interpretou)/)
    .map((t) => t.trim());
  if (author.length !== 5) throw new Error('a11: decisões do pesquisador divergentes do TCC');
  return h(
    'div',
    { class: 'a11__s2' },
    h(
      'div',
      { class: 'a11__split' },
      h('section', { class: 'a11__side is-ai' }, h('p', { class: 'a11__sh' }, 'Assistência das ferramentas'), h('ul', { class: 'a11__ul' }, assist.map(([t, p]) => h('li', {}, t, h('span', { class: 'a11__pg' }, ` (${p})`))))),
      h('div', { class: 'a11__mid', 'aria-hidden': 'true' }, h('span', { class: 'a11__arrow' }, '→'), h('span', { class: 'a11__ml2' }, 'aprovação e verificação pelo pesquisador')),
      h(
        'section',
        { class: 'a11__side is-author' },
        h('p', { class: 'a11__sh' }, 'Decisões e responsabilidade do pesquisador'),
        h('ul', { class: 'a11__ul' }, author.map((t) => h('li', {}, `${t.charAt(0).toUpperCase()}${t.slice(1)}`))),
        h('p', { class: 'a11__small' }, `${cut(I('responsabilidade').value)} (p. ${pg(I('responsabilidade'))}). Os agentes prestaram assistência a esse trabalho (p. ${pg(I('pesquisador-definiu'))}).`),
      ),
    ),
    h('p', { class: 'a11__team' }, h('b', {}, 'Conteúdo científico e educativo: '), 'equipe da Exposição Didática de Solos (Silva et al., 2026).'),
    h('p', { class: 'a11__msg' }, MESSAGE),
    h('p', { class: 'a11__small' }, 'Sem percentuais de contribuição: o TCC descreve a contribuição pelas atividades apoiadas e pelas verificações realizadas (p. 152).'),
  );
}

export default {
  status: 'final',
  steps: STATES.length - 1,
  printSteps: STATES.map((_, i) => i),
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });
    return h('div', { class: 'apx a11', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, apxState(0, tools()), apxState(1, narration()), apxState(2, responsibility())));
  },
  onStep(step, section) {
    syncStates(section, '.a11', step);
  },
};
