/**
 * A3 — Configurações de preparação dos dados (material suplementar). Seção 3.3.3 e 4.2 (p. 55–57, 95–98, 151).
 *
 * Estados exclusivos:
 *   0 · Etapas e modelos — as nove etapas do Spirula Studio v2026.10.16 com a função descrita no TCC
 *       (p. 55) e o papel de SIFT, RoMa v2, MoGe-2 e SAM 3, distinguindo o que foi USADO na execução de
 *       referência, o que foi ENSAIADO e o que estava apenas DISPONÍVEL no programa.
 *   1 · Parâmetros e indicadores — Quadro 5 integral e Tabela 1 (alinhamento, nuvem esparsa, erro de
 *       reprojeção, nuvem densa). Pontos de nuvem não são gaussianas: as contagens das reconstruções
 *       ficam em A4.
 */
import { h } from '../core/dom.js';
import { frame, rd, table } from '../core/data.js';
import { apxHead, apxState, apxSource, apxTable } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const P = (k) => rd(`preparacao.${k}`);
const I = (k) => rd(`interpretacao.${k}`);
const pg = (it) => it.src.printedPage;
const Q5 = frame('quadro-05');
const T1 = table('tabela-01');
const STATES = ['Etapas e modelos', 'Parâmetros e indicadores'];

// funções das etapas conforme o texto do TCC (p. 55)
const STEPS = [
  ['Frames', 'importação: organiza as vistas'],
  ['Masks', 'máscaras: regiões que podem ser desconsideradas'],
  ['Features', 'extração de feições em cada imagem'],
  ['Matching', 'correspondência das feições entre vistas'],
  ['Mapping', 'posição e orientação das câmeras e nuvem esparsa'],
  ['Align', 'nivelamento da nuvem em relação ao piso'],
  ['Dense point cloud', 'amplia a amostragem da cena'],
  ['Depth', 'mapas de profundidade e de orientação das superfícies'],
  ['Finishing', 'reúne imagens e dados para as etapas seguintes'],
];
if (P('etapas').value !== 'Frames, Masks, Features, Matching, Mapping, Align, Dense point cloud, Depth e Finishing') throw new Error('a3: etapas divergentes do TCC');

const MODELS = [
  {
    name: 'SIFT',
    ref: 'Lowe, 2004',
    role: 'feições e pares entre as vistas',
    status: 'usado',
    detail: `lado máximo de 2.400 pixels na extração, busca por força bruta e verificação geométrica (Quadro 5, p. ${Q5.printedPage})`,
  },
  {
    name: 'RoMa v2',
    ref: 'Edstedt et al., 2025',
    role: `${I('roma2-relacionou').value.replace(/^O RoMa v2, por sua vez, /, '').replace(/\.$/, '')}`,
    status: 'usado',
    detail: `checkpoint 2.0.1, qualidade Balanced (Quadro 5; p. ${pg(I('roma2-relacionou'))})`,
  },
  {
    name: 'MoGe-2',
    ref: 'Wang et al., 2025',
    role: 'estimou profundidades relativas e orientações de superfície a partir das imagens',
    status: 'usado',
    detail: `mapas para as 540 imagens (p. ${pg(P('mapas'))}); no treinamento adotado, normais com peso 0,01 e profundidade com peso zero (p. ${pg(P('uso-mapas'))})`,
  },
  {
    name: 'SAM 3',
    ref: 'Carion et al., 2026',
    role: 'experimentar a identificação e a delimitação de regiões que poderiam ser excluídas',
    status: 'ensaiado',
    detail: `geração automática de máscaras desativada no alinhamento de referência (p. ${pg(P('sam3'))}); cobertura real de máscaras no conjunto definitivo indeterminada (p. ${pg(I('mascaras-indeterminada'))})`,
  },
];
const STATUS = { usado: 'Usado na execução de referência', ensaiado: 'Ensaiado', disponivel: 'Disponível no programa' };

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });

    const pipeline = h(
      'ol',
      { class: 'a3__pipe', 'aria-label': 'Etapas de preparação no Spirula Studio' },
      STEPS.map(([n, f], i) => h('li', {}, h('span', { class: 'a3__n t-num' }, String(i + 1)), h('b', {}, n), h('span', {}, f))),
    );

    const models = h(
      'table',
      { class: 'apx-table a3__models' },
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Recurso'), h('th', { scope: 'col' }, 'Papel no fluxo'), h('th', { scope: 'col' }, 'Situação'), h('th', { scope: 'col' }, 'Registro no TCC'))),
      h(
        'tbody',
        {},
        MODELS.map((m) =>
          h(
            'tr',
            { class: `is-${m.status}` },
            h('th', { scope: 'row' }, h('span', {}, m.name), h('small', {}, m.ref)),
            h('td', {}, m.role),
            h('td', {}, h('span', { class: `a3__badge is-${m.status}` }, STATUS[m.status])),
            h('td', { class: 'a3__det' }, m.detail),
          ),
        ),
      ),
    );

    const st0 = apxState(
      0,
      h(
        'div',
        { class: 'a3__s0' },
        h(
          'p',
          { class: 'a3__lead' },
          h('b', {}, 'Spirula Studio v2026.10.16'),
          ` · programa de código aberto que integra preparação, alinhamento e treinamento · conjunto de referência preparado em 29 out. 2026, GPU NVIDIA GeForce RTX 3060 (p. ${pg(P('versao'))}–${Q5.printedPage})`,
        ),
        pipeline,
        models,
        h(
          'div',
          { class: 'a3__foot' },
          h('p', { class: 'apx__note' }, h('b', {}, 'Pesos obtidos separadamente. '), `Os arquivos com os parâmetros previamente treinados de SAM 3, MoGe-2 e RoMa v2 são baixados à parte e carregados pelo próprio programa (p. ${pg(P('modelos-integrados'))}).`),
          h('p', { class: 'apx__note is-muted' }, h('b', {}, `${STATUS.disponivel}. `), 'As versões de 30 out. e 12 nov. acrescentaram suporte a MoGe 3 e um mapeador global para SfM; seu uso no treinamento adotado não foi estabelecido (p. 150–151).'),
        ),
        apxSource('Seção 3.3.3 (TCC, p. 55–57) e seção 5.5 (p. 150–151)', 'Spirula Studio (2026a); Lowe (2004); Edstedt et al. (2025); Wang et al. (2025); Carion et al. (2026)'),
      ),
    );

    const st1 = apxState(
      1,
      h(
        'div',
        { class: 'a3__s1' },
        h(
          'section',
          {},
          apxTable({ caption: `Quadro ${Q5.number} · parâmetros da execução de referência (p. ${Q5.printedPage})`, columns: Q5.columns, rows: Q5.rows, className: 'a3__q5' }),
        ),
        h(
          'section',
          { class: 'a3__ind' },
          apxTable({ caption: `Tabela ${T1.number} · indicadores de aquisição e processamento das imagens panorâmicas (p. ${T1.printedPage})`, columns: T1.columns, rows: T1.rows, cols: ['', 'num'], className: 'a3__t1' }),
          h('p', { class: 'apx__note' }, h('b', {}, 'Pontos não são gaussianas. '), 'As nuvens esparsa e densa são etapas da preparação; as reconstruções treinadas têm cerca de 3 milhões de gaussianas (Tabela 2, em A4).'),
          h('p', { class: 'a3__small' }, `A representação gravada posteriormente continha 15.385.700 pontos; a causa da diferença permaneceu indeterminada (p. 97). ${P('execucoes-distintas').value} (p. ${pg(P('execucoes-distintas'))}).`),
          apxSource('Quadro 5 (TCC, p. 57) e Tabela 1 (p. 95)'),
        ),
      ),
    );

    return h('div', { class: 'apx a3', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.a3', step);
  },
};
