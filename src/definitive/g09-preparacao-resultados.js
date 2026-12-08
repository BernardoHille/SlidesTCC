/**
 * Apresentação definitiva · slide 09 · Preparação dos dados: resultados intermediários
 * (estado único, tema claro, 25 s). Par do slide 08 (fluxo e modelos).
 *
 * Origem: versão completa, slide 10, estado 1 (s10) e versão consolidada, slide 11 (k11), recompostos.
 *   · Faixa compacta das nove etapas (a mesma grade do slide 08, só com os números), com as etapas 5
 *     (Mapeamento) e 7 (Reconstrução da nuvem densa) nomeadas e em destaque: são as que produzem os dois
 *     resultados mostrados.
 *   · Duas capturas reais, sem ampliação (escala ≤ 1) e sem alterar pixels:
 *       5 · nuvem esparsa e câmeras: recorte do visualizador (captura original da Figura 54, p. 96);
 *       7 · nuvem densa intermediária, com o cabeçalho Placed cameras: 540 of 540 · Points: 15430252
 *           (captura original da Figura 55, p. 97).
 *   · Indicadores da execução de referência (Tabela 1, p. 95): 540 de 540 imagens registradas, 501.670 pontos
 *     esparsos, erro de reprojeção de 1,162 px (médio) e 0,894 px (mediano), 15.430.252 pontos da nuvem densa
 *     (exibidos como 15,43 milhões, com o valor integral no rótulo).
 * Ressalvas, uma frase cada, junto do resultado: o erro de reprojeção não é precisão dimensional (p. 60, 95);
 * pontos não são gaussianas e o treinamento selecionado partiu da nuvem esparsa, não da densa (p. 61, 151).
 *
 * Saíram (sem perda: slides arquivados s10/k11 e material suplementar): versão do programa e GPU, tempo da
 * preparação completa (Tabela 7), frase sobre execuções distintas, descrição do que a nuvem densa permite
 * reconhecer, páginas do TCC ao lado de cada frase, registros de SIFT e MoGe-2 (estão no slide 08).
 *
 * Capturas e conferências do Quadro 5 vêm de ../short/f08-preparacao.js (SCR, shot, q5), que permanece intacto.
 */
import { h } from '../core/dom.js';
import { figure, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { SCR, scrSrc, shot, q5 } from '../short/f08-preparacao.js';
import { PT, GROUPS } from './g08-preparacao-fluxo.js';

/* ---------- dados verificados ---------- */
const F54 = figure(54);
const F55 = figure(55);
const T1 = table('tabela-01');
const row = (label) => {
  const r = T1.rows.find((x) => x[0] === label);
  if (!r) throw new Error(`g09: Tabela 1 sem a linha "${label}"`);
  return r[1];
};
const REG = row('Imagens fisheye registradas').match(/^(\d+ de \d+)/)[1]; // 540 de 540
const ESPARSA = row('Pontos da reconstrução esparsa'); // 501.670
const [ERR_MEAN, ERR_MED] = row('Erro de reprojeção médio e mediano').split(' e '); // 1,162 px · 0,894 px
const DENSA = row('Pontos da nuvem densa ao término da etapa'); // 15.430.252
if (REG !== '540 de 540' || ESPARSA !== '501.670' || ERR_MEAN !== '1,162 px' || ERR_MED !== '0,894 px' || DENSA !== '15.430.252') {
  throw new Error('g09: indicadores divergentes da Tabela 1');
}
if (T1.printedPage !== 95 || F54.printedPage !== 96 || F55.printedPage !== 97) throw new Error('g09: páginas da Tabela 1 e das Figuras 54 e 55');
/** 15.430.252 → "15,43" (milhões), sem arredondar para mais do que o registrado. */
const DENSA_MI = (Number(DENSA.replace(/\./g, '')) / 1e6).toFixed(2).replace('.', ',');
if (DENSA_MI !== '15,43') throw new Error('g09: nuvem densa em milhões');

// ressalvas (p. 60, 61, 95, 151, 158)
if (!/nuvem esparsa/.test(rd('preparacao.inicializacao').value)) throw new Error('g09: preparacao.inicializacao');
if (!/nuvem esparsa manteve a função de entrada/.test(rd('metodo.esparsa-entrada').value)) throw new Error('g09: metodo.esparsa-entrada');
if (!/execuções distintas/.test(rd('preparacao.execucoes-distintas').value)) throw new Error('g09: preparacao.execucoes-distintas');
if (!/plano das imagens/.test(rd('metodo.erro-plano-imagem').value)) throw new Error('g09: metodo.erro-plano-imagem');
if (!/em pixels, a concordância entre as projeções e as observações/.test(rd('metodo.erro-concordancia').value)) throw new Error('g09: metodo.erro-concordancia');
q5('Reconstrução densa', 'RoMa v2');

// faixa de etapas: nomes da interface na ordem do TCC (p. 56); 5 = Mapping, 7 = Dense point cloud
const STAGES = ['Frames', 'Masks', 'Features', 'Matching', 'Mapping', 'Align', 'Dense point cloud', 'Depth', 'Finishing'];
if (rd('preparacao.etapas').value !== `${STAGES.slice(0, -1).join(', ')} e Finishing`) throw new Error('g09: etapas divergentes do TCC');
const HOT = [4, 6]; // índices das etapas em destaque
if (PT.length !== STAGES.length || PT[HOT[0]] !== 'Mapeamento' || PT[HOT[1]] !== 'Reconstrução da nuvem densa') throw new Error('g09: etapas 5 e 7 da Figura 23');
for (const k of ['esparsa', 'densa']) if (!SCR[k].when.startsWith('29 out. 2026')) throw new Error(`g09: data da captura ${k}`);

/* ---------- recortes (pixels das capturas), escala ≤ 1, altura comum ---------- */
const H = 424;
const R_ESPARSA = [120, 190, 2690, 1273]; // visualizador, sem a barra de opções nem os ícones laterais
const R_DENSA = [0, 150, 1045, 612]; // Placed cameras / Points + visualizador
const K_ESPARSA = H / R_ESPARSA[3]; // 0,333 → 896 × 424
const K_DENSA = H / R_DENSA[3]; // 0,693 → 724 × 424

/**
 * Faixa compacta das nove etapas, na mesma grade do slide 08: só os números; as etapas dos dois resultados
 * ficam em destaque, com o nome.
 */
function strip() {
  return h(
    'ol',
    { class: 'g09__steps', 'aria-label': 'Etapas da preparação; em destaque, as etapas 5 e 7' },
    PT.map((t, i) => {
      const hot = HOT.includes(i);
      return h(
        'li',
        { class: `g09__step ${hot ? 'g09__step--hot' : ''} ${GROUPS.some((g) => g.from === i && i > 0) ? 'g09__step--first' : ''}`, title: t, 'aria-label': hot ? null : `${i + 1}: ${t}` },
        h('span', { class: 'g09__n t-num' }, String(i + 1)),
        hot ? h('span', { class: 'g09__pt' }, t) : null,
      );
    }),
  );
}

/** Indicador: valor em destaque e rótulo. */
const metric = (value, label) => h('div', { class: 'g09__m' }, h('dt', { class: 'g09__ml' }, label), h('dd', { class: 'g09__mv t-num' }, value));
/** Resultado de uma etapa: número da etapa, nome, captura, indicadores e ressalva. */
const result = ({ n, name, media, metrics, caveat, cls }) =>
  h(
    'article',
    { class: `g09__res ${cls}` },
    h('h3', { class: 'g09__rhead' }, h('span', { class: 'g09__rn t-num', title: 'etapa' }, String(n)), h('span', { class: 'g09__rname' }, name)),
    media,
    h('dl', { class: 'g09__ind' }, metrics),
    h('p', { class: 'g09__caveat' }, caveat),
  );

export default {
  status: 'final',
  steps: 0,
  preload: [scrSrc('esparsa'), scrSrc('densa')],
  render() {
    const head = h(
      'header',
      { class: 'g09__head' },
      h('h2', { class: 'g09__title' }, 'Preparação dos dados: resultados intermediários'),
      h('p', { class: 'g09__meta' }, h('b', {}, 'Indicadores da execução de referência'), h('span', { class: 'g09__pg' }, `Tabela ${T1.number} (TCC, p. ${T1.printedPage})`)),
    );

    const sparse = result({
      n: HOT[0] + 1,
      name: 'Nuvem esparsa e câmeras',
      media: shot('esparsa', {
        rect: R_ESPARSA,
        scale: K_ESPARSA,
        className: 'g09__shot',
        alt: 'Nuvem esparsa da sala no visualizador do Spirula Studio, com as posições estimadas das câmeras marcadas em laranja',
        cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: nuvem esparsa e posições estimadas das câmeras (original da Figura 54, TCC, p. ${F54.printedPage}).`,
      }),
      metrics: [metric(REG, 'imagens registradas'), metric(ESPARSA, 'pontos esparsos'), metric(`${ERR_MEAN} · ${ERR_MED}`, 'erro de reprojeção médio · mediano')],
      caveat: 'O erro de reprojeção não é precisão dimensional da sala.',
      cls: 'g09__res--sparse',
    });

    const dense = result({
      n: HOT[1] + 1,
      name: 'Nuvem densa intermediária',
      media: shot('densa', {
        rect: R_DENSA,
        scale: K_DENSA,
        className: 'g09__shot',
        alt: 'Nuvem densa intermediária: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens em laranja; cabeçalho Placed cameras: 540 of 540, Points: 15430252',
        cap: `Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. ${F55.printedPage}).`,
      }),
      metrics: [metric(h('span', {}, DENSA_MI, h('span', { class: 'g09__unit' }, ' milhões')), `pontos da nuvem densa (${DENSA})`)],
      caveat: 'Pontos não são gaussianas; o treinamento selecionado partiu da nuvem esparsa, não da densa.',
      cls: 'g09__res--dense',
    });

    return h(
      'div',
      { class: 'g09' },
      head,
      h(
        'div',
        { class: 'g09__stage' },
        strip(),
        h('div', { class: 'g09__results' }, sparse, dense),
        h(
          'div',
          { class: 'g09__foot' },
          h('p', { class: 'g09__src' }, `Capturas de tela do autor no Spirula Studio, 29 out. 2026 (Figuras 54 e 55, TCC, p. ${F54.printedPage} e ${F55.printedPage}).`),
          refsLine(['spirula2026a', 'schonberger2016', 'edstedt2025'], { className: 'g09__refs' }),
        ),
      ),
    );
  },
};
