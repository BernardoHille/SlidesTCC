/**
 * A21 (versão de 15 min) · Inspeção documental: as oito unidades do Quadro 13 (TCC, p. 124) com um exemplo de
 * cada comparação das Figuras 86 a 96 (seção 4.7, p. 124–135). Material suplementar, fora do tempo.
 *
 * Dois estados de quatro linhas (U1–U4: sala, elementos e coleção · U5–U8: legibilidade, superfícies e recursos
 * complementares). Cada linha: unidade, região e referência (texto do Quadro 13) → referência (roteiro ou
 * levantamento) → reconstrução publicada → inspeção individual (quando houver) → o que a comparação mostrou e o
 * limite, com a redação da seção 4.7 e a página.
 *
 * Imagens: painéis das figuras extraídas do TCC por figCrop (escala ≤ 1, sem alterar pixels; o clique abre a
 * figura inteira). Painéis inteiros quando o objeto se lê no tamanho da linha; recortes identificados ("recorte")
 * nas Figuras 90, 92 e 96, onde a comparação trata de rótulos, chamadas ou da pluma da animação. Os pontos de vista
 * diferem entre referência e reconstrução (crops.json: "different"/"approximate"), por isso lado a lado.
 */
import { h } from '../core/dom.js';
import { figure, frame, rd } from '../core/data.js';
import { figCrop } from '../components/figcrop.js';
import { apxHead, apxState } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const D = (k) => rd(`interpretacao.${k}`);
const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q13 = frame('quadro-13');
if (Q13.rows.length !== 8) throw new Error('x19: Quadro 13 deveria ter oito unidades');

const H = 150; // altura máxima das imagens na linha
const W = { ref: 290, rec: 330, insp: 230 };

/** Confere que o trecho exibido está no texto do TCC (research-data.json) e devolve a página. */
const has = (it, term) => {
  if (!it.value.includes(term)) throw new Error(`x19: "${term}" ausente de ${it.id}`);
  return pg(it);
};

// painéis medidos nas figuras extraídas (data/crops.json quando existe; demais por varredura das margens brancas)
const P = {
  '86a': [165, 40, 795, 594],
  '86b': [117, 688, 892, 597],
  '88a': [39, 40, 590, 393],
  '88b': [683, 38, 668, 267],
  '88c': [391, 482, 569, 396],
  '89c': [363, 469, 623, 392],
  '90a': [130, 300, 390, 200], // recorte: etiquetas Sienito, Granito, Basalto
  '90b': [150, 800, 400, 200], // recorte: mesmas etiquetas na reconstrução
  '91a': [186, 47, 898, 673],
  '91b': [38, 778, 1193, 676],
  '92a': [330, 300, 260, 190], // recorte: diagrama e chamadas
  '92b': [960, 300, 220, 160], // recorte: mesmas chamadas na reconstrução
  '93a': [0, 35, 669, 377],
  '93b': [682, 35, 669, 295],
  '94a': [47, 40, 572, 409],
  '94b': [720, 39, 588, 410],
  '94c': [462, 498, 424, 410],
  '95b': [688, 38, 659, 431],
  '95c': [341, 517, 670, 311],
  '96b': [262, 684, 480, 300], // recorte: aquário e pluma durante a reprodução
};
const RECORTE = new Set(['90a', '90b', '92a', '92b', '96b']);

/** Imagem de um painel (ou recorte) com etiqueta de identificação. */
function pic(id, col, alt) {
  const n = Number(id.slice(0, 2));
  const rect = P[id];
  const k = Math.min(1, W[col] / rect[2], H / rect[3]);
  const box = figCrop({ n, rect, scale: k, alt });
  box.append(h('span', { class: 'x19__tag' }, `${n}${id.slice(2)}${RECORTE.has(id) ? ' · recorte' : ''}`));
  return h('div', { class: `x19__img x19__img--${col}` }, box);
}

// unidades (Quadro 13) e o que cada comparação mostrou (seção 4.7)
const UNITS = [
  {
    ref: ['86a', 'Figura 86a: vista frontal no roteiro'],
    rec: ['86b', 'Figura 86b: vista da entrada na aplicação'],
    mostra: 'A fotografia frontal do roteiro e a vista inicial da aplicação permitem reconhecer a sequência de painéis, os expositores baixos orientados para a passagem e a relação desses elementos com a cobertura e as aberturas laterais (p. 124). No corredor (Figura 87), a ordem dos elementos coincide, embora a aplicação mostre uma extensão diferente de piso e teto (p. ' + has(D('ordem-coincide'), 'extensão diferente de piso e teto') + ').',
    limite: ['Ressalva', 'A quantidade de bases visíveis e a posição aparente de certos motivos dos painéis diferem: vistas de posições distintas, sem data na fotografia institucional; divergência de origem indeterminada (p. 125).'],
  },
  {
    ref: ['88a', 'Figura 88a: rocha não alterada no roteiro'],
    rec: ['88b', 'Figura 88b: caixa na estante reconstruída'],
    insp: ['88c', 'Figura 88c: caixa no modelo de inspeção'],
    mostra: 'Na estante reconstruída, a frente marrom e a posição da caixa em relação às demais são reconhecíveis (p. 126); na inspeção, o modelo torna visível a rocha parcialmente encoberta pela frente da caixa (p. 132).',
    limite: ['Limite', 'A visualização do interior foi restrita pelo ângulo de observação à altura da visita (p. 126).'],
  },
  {
    ref: ['90a', 'Figura 90a, recorte: etiquetas na fotografia do levantamento'],
    rec: ['90b', 'Figura 90b, recorte: as mesmas etiquetas na reconstrução'],
    insp: ['89c', 'Figura 89c: granito apresentado na inspeção'],
    mostra: `Em modo Alto, as placas Rochas Ígneas e etiquetas como Granito, Sienito, Basalto e Diabásio puderam ser lidas (p. 128); a visualização individual do granito expõe a aparência granulada e o nome da amostra (p. 127).`,
    limite: ['Limite', 'Etiquetas parcialmente ocultas ou inclinadas permaneceram menos nítidas (p. 128). A fotografia do roteiro (p. 13) foi composta fora da prateleira (p. 127).'],
  },
  {
    ref: ['91a', 'Figura 91a: coleção de perfis no roteiro'],
    rec: ['91b', 'Figura 91b: vista oblíqua da reconstrução'],
    mostra: `${D('perfis-reconhecidos').value.replace(/ \(Figura 91\)\.?$/, '').replace(/\.$/, '')} (p. ${pg(D('perfis-reconhecidos'))}). O mapa e o painel permanecem associados à coleção.`,
    limite: ['Limite', `${D('obliqua-limite').value.replace(/\.$/, '')} (p. ${pg(D('obliqua-limite'))}); pontos de vista distintos.`],
  },
  {
    ref: ['92a', 'Figura 92a, recorte: diagrama e chamadas na fotografia do levantamento'],
    rec: ['92b', 'Figura 92b, recorte: as mesmas chamadas na reconstrução'],
    mostra: `O título, o diagrama circular e as três imagens inferiores permanecem identificáveis; termos maiores, como areia, silte e argila, podem ser reconhecidos nas vistas próximas. ${D('painel-textura').value.replace(/^O painel pode, portanto, ser/, 'O painel pode ser').replace(/\.$/, '')} (p. ${pg(D('painel-textura'))}).`,
    limite: ['Limite', 'Nas linhas menores e nas chamadas do diagrama, a nitidez é menos uniforme e limita a leitura integral (p. 130).'],
  },
  {
    ref: ['93a', 'Figura 93a: caixilhos e exterior no levantamento'],
    rec: ['93b', 'Figura 93b: caixilhos e exterior na reconstrução'],
    mostra: 'Na reconstrução, os caixilhos e volumes externos são reconhecíveis, enquanto os segmentos da malha aparecem de forma descontínua no vão; as áreas claras e a vegetação externa apresentam regiões difusas (p. 131).',
    limite: ['Ressalva', 'Como os enquadramentos e as condições fotográficas diferem, a comparação não individualiza os efeitos da iluminação, da transparência e da simplificação (p. 131).'],
  },
  {
    ref: ['94a', 'Figura 94a: maquete no roteiro'],
    rec: ['94b', 'Figura 94b: maquete na reconstrução'],
    insp: ['94c', 'Figura 94c: modelo apresentado na inspeção'],
    mostra: `As três vistas conservam a abertura central, a superfície verde e a faixa azul. ${D('vocoroca-localiza').value.replace(/\.$/, '')}; a representação complementar acrescenta marcadores para pastagem, área urbana, rio e voçoroca (p. ${has(D('vocoroca-marcadores'), 'pastagem, área urbana, rio e voçoroca')}).`,
    limite: ['Limite', `As fotografias privilegiam a parte superior e a frente: ${D('vocoroca-interpretativa').value} (p. ${pg(D('vocoroca-interpretativa'))}).`],
  },
  {
    ref: ['95b', 'Figura 95b: aquário sem cobertura no roteiro'],
    rec: ['95c', 'Figura 95c: os dois aquários na reconstrução'],
    insp: ['96b', 'Figura 96b, recorte: aquário sem cobertura durante a reprodução'],
    mostra: 'A reconstrução mantém os recipientes lado a lado, a diferença de aparência entre as superfícies e a relação com a bancada (p. 133); na inspeção, a animação apresentou uma pluma sobre a superfície do solo durante a explicação (p. 134).',
    limite: ['Limite', `A descrição do procedimento depende dos demais recursos (p. 133); animação explicativa, sem calibração da dinâmica em relação ao experimento físico (p. ${has(R('sem-calibracao'), 'sem calibração da dinâmica')}).`],
  },
].map((u, i) => ({ ...u, row: Q13.rows[i] }));

function unitRow(u) {
  const [code, name, refTxt] = u.row;
  return h(
    'div',
    { class: `x19__row ${u.insp ? '' : 'is-wide'}` },
    h('div', { class: 'x19__unit' }, h('span', { class: 'x19__code t-num' }, code), h('b', {}, name.replace('Caixa 1', 'Caixa 1')), h('small', {}, refTxt)),
    pic(u.ref[0], 'ref', u.ref[1]),
    pic(u.rec[0], 'rec', u.rec[1]),
    u.insp ? pic(u.insp[0], 'insp', u.insp[1]) : null,
    h(
      'div',
      { class: 'x19__txt' },
      h('p', {}, u.mostra),
      h('p', { class: 'x19__lim' }, h('span', { class: 'x19__lk' }, u.limite[0]), ' ', u.limite[1]),
    ),
  );
}

const COLS = ['Unidade · Quadro 13', 'Referência: roteiro ou levantamento', 'Reconstrução publicada', 'Inspeção individual', 'O que a comparação mostrou (seção 4.7)'];

function sources(nums) {
  return nums.map((n) => `Fig. ${n}: ${figure(n).source.replace(/\.$/, '')}`).join('; ');
}

function table(from, to, nums) {
  return h(
    'div',
    { class: 'x19__table' },
    h('div', { class: 'x19__row x19__row--head' }, COLS.map((c) => h('span', {}, c))),
    UNITS.slice(from, to).map(unitRow),
    h('p', { class: 'apx__src x19__src' }, `Quadro 13 (TCC, p. ${Q13.printedPage}); seleção qualitativa e intencional (p. 85). Figuras ${nums[0]}–${nums[nums.length - 1]} (TCC, p. ${figure(nums[0]).printedPage}–${figure(nums[nums.length - 1]).printedPage}). ${sources(nums)}.`),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [86, 88, 89, 90, 91, 92, 93, 94, 95, 96].map((n) => figure(n).file),
  render(ctx) {
    // rótulo do material suplementar na versão ativa (A21), não a chave interna x19
    const head = apxHead({ ...ctx.slide, key: ctx.slide.label || ctx.slide.key }, { states: ['U1–U4 · sala, elementos e coleção', 'U5–U8 · legibilidade, superfícies e recursos'] });
    return h(
      'div',
      { class: 'apx x19', 'data-state': '0' },
      head,
      h('div', { class: 'apx__body x19__body' }, apxState(0, table(0, 4, [86, 88, 89, 90, 91])), apxState(1, table(4, 8, [92, 93, 94, 95, 96]))),
    );
  },
  onStep(step, section) {
    syncStates(section, '.x19', step);
  },
};
