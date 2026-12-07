/**
 * Material suplementar da versão de 15 min · A17: Controle automático da qualidade gráfica. Tema claro.
 * Seção 3.3.6 (p. 82–83): Quadro 10 (p. 82) e Figura 48 (p. 83); seção 4.5.4: Figuras 82 e 83 (p. 120–121);
 * condições do ensaio (p. 87–88); resposta registrada na seção 4.7.4 (p. 137); seção 5.5 (p. 152).
 *
 * Estados exclusivos (um por página no PDF):
 *   0 · Perfis e mecanismo automático: Figura 82 (configurações na visita), Quadro 10 (gerado do manifesto) e
 *       Figura 48 (critérios do controlador), com a descrição do controlador (p. 83).
 *   1 · Mesmo enquadramento e resposta ensaiada: Figura 83 (quatro perfis e diagnóstico do perfil Alto), recorte
 *       em tamanho da figura das linhas "qualidade" e "orçamento · resolução" (transcritas e ligadas ao Quadro 10)
 *       e a resposta da seção 4.7.4. Limite explícito: resposta no ambiente ensaiado, sem generalizar a outros
 *       equipamentos; recuperação automática e dispositivos físicos distintos ainda exigem avaliação (p. 152).
 * A leitura de FPS do painel de diagnóstico da Figura 83 não é usada como resultado (o TCC não a interpreta).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, rd, sourceLine } from '../core/data.js';
import { apxHead, apxState, apxTable } from '../components/appendix.js';
import { syncStates } from '../components/states.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { apxLabel } from '../core/apx.js';

const RS = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const nd = (t) => t.replace(/\.$/, '');
const Q10 = frame('quadro-10');
const CTRL = rd('otimizacao.controlador-ensaio');
const STATES = ['Perfis e mecanismo automático', 'Mesmo enquadramento e resposta ensaiada'];

const alto = Q10.rows.find((r) => r[0] === 'Alto');
if (!alto || alto[1] !== '100%' || alto[2] !== '3.000.000 gaussianas' || Q10.rows.length !== 4) throw new Error('x16: Quadro 10 divergente');
if (!/22 FPS/.test(CTRL.value) || !/2,2 para 1,6 e 1,2 milhão/.test(CTRL.value) || !/60%/.test(CTRL.value)) throw new Error('x16: ensaio do controlador divergente');
if (!/RTX 3060/.test(RS('condicoes-acesso').value) || !/dispositivos físicos distintos/.test(RS('dispositivos-avaliacao').value)) throw new Error('x16: limites divergentes');

function fig(n, k, alt, cls = '', extra = '') {
  const f = figure(n);
  return h(
    'figure',
    { class: `x16__fig ${cls}` },
    figCrop({ n, rect: [0, 0, f.width, f.height], scale: k, alt }),
    h('figcaption', { class: 'apx__src' }, `${figureCaption(f)}. ${sourceLine(f)}${extra}`),
  );
}

/* ---------- estado 0 ---------- */
function mechanism() {
  return h(
    'div',
    { class: 'x16__s0' },
    h(
      'div',
      { class: 'x16__left' },
      fig(48, 0.84, 'Critérios do controle automático: medir em janela de 4 s, aguardar se o carregamento domina, comparar com a meta; queda persistente reduz orçamento ou resolução, margem estável testa um degrau superior, aumento malsucedido é revertido (Figura 48)'),
      h('p', { class: 'x16__p' }, `${nd(RS('controlador-acompanha').value)}. ${nd(RS('controlador-reduz').value)}; pode testar a recuperação quando há estabilidade suficiente e adia mudanças durante a inicialização e a transferência intensa de blocos (p. ${pg(RS('controlador-reduz'))}).`),
    ),
    h(
      'div',
      { class: 'x16__right' },
      h('p', { class: 'apx__k' }, 'Na visita: perfis manuais e Automático'),
      fig(82, 1, 'Configurações de qualidade gráfica da visita: Automático (recomendado), Alto, Médio, Baixo e Muito baixo (Figura 82)', 'x16__f82'),
      apxTable({
        className: 'x16__q10',
        caption: `Quadro ${Q10.number} · modos manuais (TCC, p. ${Q10.printedPage})`,
        columns: Q10.columns,
        cols: ['', 'num', 'num'],
        rows: Q10.rows,
      }),
      h('p', { class: 'x16__p x16__p--sm' }, 'A resolução determina o número de pixels renderizados; o orçamento limita quantas gaussianas podem ser usadas no conjunto da vista. No SOG de arquivo único, o ajuste atua na resolução (p. 82).'),
    ),
  );
}

/* ---------- estado 1 ---------- */
// linhas "qualidade" e "orçamento · resolução" do painel (e) da Figura 83, em pixels da figura
const ROWS = [392, 816, 400, 42];
const K83 = 0.64;

function response() {
  const f83 = figure(83);
  const main = figCrop({ n: 83, rect: [0, 0, f83.width, f83.height], scale: K83, alt: 'Mesmo enquadramento nos perfis Alto, Médio, Baixo e Muito baixo e painel de diagnóstico do perfil Alto (Figura 83)' });
  main.append(h('span', { class: 'x16__hl', style: { left: `${ROWS[0] * K83 - 3}px`, top: `${ROWS[1] * K83 - 3}px`, width: `${ROWS[2] * K83 + 6}px`, height: `${ROWS[3] * K83 + 6}px` }, 'aria-hidden': 'true' }));
  const zoom = figCrop({ n: 83, rect: ROWS, scale: 1, alt: 'Recorte do diagnóstico do perfil Alto: qualidade alto; orçamento e resolução 3.00 M e 100% (Figura 83e)', className: 'x16__zoom' });
  const chip = (t, cls = '') => h('span', { class: `x16__chip t-num ${cls}` }, t);
  return h(
    'div',
    { class: 'x16__s1' },
    h('figure', { class: 'x16__fig' }, main, h('figcaption', { class: 'apx__src' }, `${figureCaption(f83)}. ${sourceLine(f83)} Contorno adicionado para esta apresentação.`)),
    h(
      'div',
      { class: 'x16__right' },
      h('p', { class: 'apx__k' }, 'Diagnóstico do perfil Alto (Figura 83e)'),
      h('div', { class: 'x16__zrow' }, zoom, h('p', { class: 'x16__tr' }, 'Transcrição: qualidade ', h('b', {}, 'alto'), ' · orçamento · resolução ', h('b', { class: 't-num' }, '3.00 M · 100%'), ` = linha Alto do Quadro ${Q10.number} (${alto[2]}, ${alto[1]})`)),
      h('p', { class: 'apx__src' }, 'Recorte do painel (e) sem ampliação, na resolução da figura do TCC.'),
      h('p', { class: 'apx__k x16__k2' }, `Resposta registrada na inspeção (p. ${pg(CTRL)})`),
      h(
        'ul',
        { class: 'x16__ul' },
        h('li', {}, h('b', {}, 'Perfis manuais. '), `Aplicaram 3 milhões, 1,5 milhão, 750 mil e 350 mil gaussianas de orçamento, com escalas de 100%, 75%, 50% e 25%.`),
        h(
          'li',
          {},
          h('b', {}, 'Automático sob carga artificial. '),
          'Taxa em torno de 22 quadros por segundo, abaixo da meta de aproximadamente 59; o orçamento foi reduzido:',
          h('span', { class: 'x16__chips' }, chip('2,2 mi'), '→', chip('1,6 mi'), '→', chip('1,2 mi'), h('span', { class: 'x16__unit' }, 'gaussianas')),
          'Sem a carga, a taxa permaneceu abaixo da meta e a escala de resolução foi reduzida até 60%.',
        ),
        h('li', {}, h('b', {}, 'Recuperação. '), `Coberta pelos testes de lógica; na sessão em navegador, a taxa ficou abaixo da faixa de recuperação. ${nd(RS('testes-79').value)}.`),
      ),
      h('p', { class: 'x16__cond' }, `Condições: ${nd(RS('condicoes-acesso').value.replace('Para examinar condições de acesso, usou-se ', ''))}; limitação artificial da CPU e carga temporária, depois retirada (p. ${pg(RS('condicoes-acesso'))}–88).`),
      h('p', { class: 'apx__note' }, h('b', {}, 'Sem generalização. '), `Os resultados caracterizam a resposta no ambiente ensaiado (p. 88). ${nd(RS('dispositivos-avaliacao').value)} (p. ${pg(RS('dispositivos-avaliacao'))}). Transferência por perfil: ${apxLabel('a6')}.`),
    ),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [48, 82, 83].map((n) => figure(n).file),
  render(ctx) {
    const head = apxHead({ ...ctx.slide, key: ctx.slide.num || ctx.slide.key }, { states: STATES });
    return h(
      'div',
      { class: 'apx x16', 'data-state': '0' },
      head,
      h('div', { class: 'apx__body x16__body' }, apxState(0, mechanism()), apxState(1, response())),
      refsLine(['kerbl2023', 'playcanvas2026', 'papantonakis2024'], { className: 'x16__refs' }),
    );
  },
  onStep(step, section) {
    syncStates(section, '.x16', step);
  },
};
