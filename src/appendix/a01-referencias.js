/**
 * A1 — Referências principais (material suplementar).
 *
 * As referências citadas nos slides (versão de defesa e versão completa) e no material suplementar, com o texto ABNT integral da lista
 * do TCC (data/references.json, p. 162–173), agrupadas por eixo temático em seis estados (o último reúne as fontes das figuras de terceiros).
 * Kerbl et al. (2023) e Peffers et al. (2007) aparecem em destaque: fundamentam a técnica e o método.
 * O teste automático confere que toda chave citada na apresentação está em um dos eixos.
 */
import { VERSION } from '../core/flags.js';
import { h } from '../core/dom.js';
import { ref } from '../core/data.js';
import { apxHead, apxState } from '../components/appendix.js';
import { syncStates } from '../components/states.js';
import refsJson from '../../data/references.json';

export const AXES = [
  {
    id: 'exposicoes-metodo',
    label: 'Exposições e método',
    groups: [
      ['Exposições, museus e documentação', ['cury2005', 'ibram2017', 'silva2026', 'londoncharter2009']],
      ['Método: Design Science Research', ['peffers2007', 'gregor2013', 'santos2018', 'nasem2019']],
    ],
  },
  {
    id: 'expografia',
    label: 'Expografia',
    groups: [
      ['Discurso museográfico e produção de exposições', ['rocha1999', 'dubrull2021', 'silva2019', 'lemos2020']],
      ['Exposição virtual e participação', ['jahn2016', 'simon2010']],
    ],
  },
  {
    id: 'gaussian',
    label: 'Gaussian Splatting',
    groups: [
      ['Gaussian Splatting e campos de radiância', ['kerbl2023', 'mildenhall2020', 'papantonakis2024', 'kwon2025', 'lee2025', 'liu2026']],
      ['Digitalização 3D do patrimônio', ['bernardini2002', 'pavlidis2007', 'alencastro2019', 'herban2022']],
    ],
  },
  {
    id: 'captura',
    label: 'Captura e avaliação',
    groups: [
      ['Alinhamento e correspondência', ['schonberger2016', 'lowe2004', 'edstedt2025']],
      // Samsung (Galaxy S25): citada no slide 08 da versão de defesa
      ['Modelos auxiliares e equipamento', ['carion2026', 'wangmoge2025', 'insta360sd', ...(VERSION === 'complete' ? [] : ['samsungsd'])]],
      ['Cor e qualidade de imagem', ['barberoalvarez2023', 'wangzhou2004']],
    ],
  },
  {
    id: 'plataformas',
    label: 'Plataformas e IA',
    groups: [
      ['Publicação web', ['mdn2025', 'playcanvassd', 'playcanvas2025', 'playcanvas2026', 'vercelsd']],
      ['Processamento e modelagem', ['spirula2026a', 'blendersd', 'opencvsd']],
      ['Inteligência artificial no desenvolvimento', ['openaisd', 'yang2024', 'becker2025', 'cui2026']],
    ],
  },
  {
    id: 'figuras',
    label: 'Fontes de figuras',
    groups: [
      ['Slide 02 · introdução e problematização', ['ibramsd']],
      // versão de defesa: a Figura 13 (Innoarea) fica só no slide 05 da versão completa
      ...(VERSION === 'complete' || VERSION === 'final' || VERSION === 'definitive'
        ? [[`Slide ${VERSION === 'definitive' ? '04' : '05'} · digitalização 3D e Gaussian Splatting`, ['covincesd', 'innoareasd']]]
        : [['Slide 05 · digitalização 3D e Gaussian Splatting', ['covincesd']], ['Slide 05 da versão completa · Figura 13', ['innoareasd']]]),
      // versão de 15 minutos: os exemplos externos (antigo slide 06) passam ao suplementar A01
      [VERSION === 'short' ? 'Suplementar A01 · exemplos de ambientes interativos' : VERSION === 'definitive' ? 'Suplementares A01 e A33 · ambientes digitais interativos' : 'Slide 06 · ambientes digitais interativos', ['playcanvas2024', 'nmnhsd', 'topshammuseumsd']],
    ],
  },
];
// versão de 15 min: acrescenta as referências citadas nos slides novos (principais e suplementares) e retira
// as que essa versão não cita, para que o slide liste exatamente as referências desta apresentação
// referências da lista da versão de 15 min que a versão consolidada não cita (conferido pelo teste automático);
// a apresentação definitiva mantém os slides da consolidada no material suplementar e usa a mesma lista
const FINAL_DROP = ['lee2025', 'liu2026'];
if (VERSION === 'short' || VERSION === 'final' || VERSION === 'definitive') {
  const ADD = {
    'Gaussian Splatting e campos de radiância': ['deutsch2026', 'wangyuehao2024'],
    'Digitalização 3D do patrimônio': ['mendes2010', 'cavalcanti2019'],
    'Alinhamento e correspondência': ['hartley2004'],
    'Modelos auxiliares e equipamento': ['metasd'],
    'Publicação web': ['nextsd', 'w3c2026', 'khronosgroupsd', 'splattransformsd', 'turk1994'],
    'Processamento e modelagem': ['spirula2026b', 'rother2004', 'chacon2014'],
  };
  // versão consolidada: os slides da versão completa (02, 04, 06, 15) e a Figura 13 no slide 05 voltam a citar parte delas
  const DROP = new Set(VERSION === 'final' || VERSION === 'definitive' ? FINAL_DROP : ['londoncharter2009', 'nasem2019', 'dubrull2021', 'silva2019', 'lemos2020', 'jahn2016', 'simon2010', 'lee2025', 'liu2026', 'innoareasd']);
  for (const a of AXES) {
    a.groups = a.groups.map(([label, keys]) => [label, [...keys, ...(ADD[label] || [])].filter((k) => !DROP.has(k))]).filter(([, keys]) => keys.length);
  }
  const expo = AXES.find((a) => a.id === 'expografia');
  // sete estados: rótulos curtos para a barra de estados caber na largura do cabeçalho
  AXES.find((a) => a.id === 'captura').label = 'Captura';
  AXES.find((a) => a.id === 'figuras').label = 'Figuras';
  expo.groups.push(['Navegação e orientação no ambiente virtual', ['hart1968', 'yesiltepe2021', 'zhang2024', 'norman2008', 'pharr2023']]);
  // com as novas referências, "Plataformas e IA" não cabe em um estado: publicação web em um, processamento e IA em outro
  const plat = AXES.find((a) => a.id === 'plataformas');
  const rest = plat.groups.filter(([label]) => label !== 'Publicação web');
  plat.label = 'Publicação web';
  plat.groups = plat.groups.filter(([label]) => label === 'Publicação web');
  AXES.splice(AXES.indexOf(plat) + 1, 0, { id: 'processamento-ia', label: 'Processamento e IA', groups: rest });
}
const HIGHLIGHT = new Set(['kerbl2023', 'peffers2007']);
export const AXIS_KEYS = AXES.flatMap((a) => a.groups.flatMap((g) => g[1]));
const TOTAL = refsJson.references.length;

function entry(key) {
  const r = ref(key);
  const star = HIGHLIGHT.has(key);
  return h(
    'li',
    { class: `a1__ref ${star ? 'is-key' : ''}`, 'data-ref': key },
    h('p', { class: 'a1__cite' }, r.cite, star ? h('span', { class: 'a1__tag' }, key === 'kerbl2023' ? 'técnica' : 'método') : null),
    h('p', { class: 'a1__abnt' }, r.abnt),
  );
}

export default {
  status: 'final',
  steps: AXES.length - 1,
  printSteps: AXES.map((_, i) => i),
  render(ctx) {
    const head = apxHead(ctx.slide, { states: AXES.map((a) => a.label) });
    const intro = h(
      'p',
      { class: 'a1__intro' },
      `${AXIS_KEYS.length} das ${TOTAL} referências do TCC: as citadas nesta apresentação, com o texto da lista de referências (TCC, p. 162–173). Em destaque, as bases da técnica e do método.`,
    );
    const states = AXES.map((a, i) =>
      apxState(
        i,
        h(
          'div',
          { class: 'a1__cols' },
          a.groups.map(([label, keys]) => h('section', { class: 'a1__group' }, h('p', { class: 'apx__k' }, label), h('ol', { class: 'a1__list' }, keys.map(entry)))),
        ),
      ),
    );
    return h('div', { class: 'apx a1', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, intro, h('div', { class: 'a1__stage' }, states)));
  },
  onStep(step, section) {
    syncStates(section, '.a1', step);
  },
};
