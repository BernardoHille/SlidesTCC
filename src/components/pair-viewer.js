/**
 * Visualizador de pares em TAMANHO NATIVO: referência fixa (esquerda) × variante selecionada (direita).
 * Criado para o slide 11 (fotografia × 30k/60k/120k) e reutilizado no slide 12 (LOD 0 × LOD n);
 * pode servir à Discussão (slide 18).
 *
 * Regras de integridade:
 *  - cada painel é exibido na resolução extraída do PDF × scale, com scale ≤ 1 (nunca amplia);
 *  - a cortina só é oferecida quando alignment === 'matched' (mesmo enquadramento, conforme
 *    data/figures.json); ela ocupa o lugar do painel da variante e mantém a referência à esquerda;
 *  - nenhum filtro, desfoque ou reamostragem além do redimensionamento do navegador para baixo.
 *
 * Interação:
 *  - os botões (choiceGroup) NÃO capturam setas: ← → continuam navegando a apresentação;
 *    o clique do mouse não retém o foco (blurOnPointer);
 *  - no modo lado a lado, clicar em um painel abre a figura inteira na ampliação (deck-zoom);
 *  - no modo cortina, arrastar com mouse/toque; com o puxador focado via Tab, ← → / Home / End.
 */
import { h, blurOnPointer } from '../core/dom.js';
import { icons } from '../core/icons.js';

/**
 * Grupo de botões de escolha única (aria-pressed), sem captura de teclas.
 * @param {{label:string, items:Array<{id:string, content:any, className?:string}>, className?:string, onSelect:(id:string)=>void}} o
 */
export function choiceGroup(o) {
  const root = h('div', { class: `choice ${o.className || ''}`, role: 'group', 'aria-label': o.label });
  const buttons = o.items.map((it) => {
    const b = h('button', { type: 'button', class: it.className || '', 'data-id': it.id, 'aria-pressed': 'false' }, it.content);
    b.addEventListener('click', () => o.onSelect(it.id));
    blurOnPointer(b);
    root.append(b);
    return b;
  });
  return {
    el: root,
    set(id) {
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    },
    disable(id, off) {
      const b = buttons.find((x) => x.dataset.id === id);
      if (b) b.disabled = !!off;
    },
  };
}

/**
 * @param {object} [o]
 * @param {number} [o.scale=1]  escala de exibição (≤ 1)
 * @param {string} [o.label]    rótulo acessível do conjunto
 */
export function createPairViewer(o = {}) {
  const scale = o.scale ?? 1;
  if (scale > 1) throw new Error(`createPairViewer: escala ${scale} > 1`);
  let mode = 'side';
  let alignment = 'different';
  let pos = 0.5;
  let cur = null;

  const root = h('div', { class: 'pair', 'data-mode': mode, role: 'group', 'aria-label': o.label || 'Comparação em tamanho nativo' });

  // painel A — referência
  const imgA = h('img', { alt: '', draggable: 'false', decoding: 'async' });
  const frameA = h('div', { class: 'pair__frame' }, imgA);
  const capA = h('figcaption', { class: 'pair__cap' });
  const paneA = h('figure', { class: 'pair__pane pair__pane--a' }, frameA, capA);

  // painel B — variante (ou cortina A|B no mesmo lugar)
  const imgBase = h('img', { class: 'pair__base', alt: '', draggable: 'false', decoding: 'async', 'aria-hidden': 'true' });
  const imgB = h('img', { alt: '', draggable: 'false', decoding: 'async' });
  const top = h('div', { class: 'pair__top' }, imgB);
  const tagA = h('span', { class: 'pair__tag pair__tag--a' });
  const tagB = h('span', { class: 'pair__tag pair__tag--b' });
  const handle = h(
    'div',
    {
      class: 'pair__handle',
      role: 'slider',
      tabindex: '-1',
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'data-captures-keys': 'ArrowLeft ArrowRight Home End',
    },
    h('span', { class: 'pair__grip', 'aria-hidden': 'true' }),
  );
  const frameB = h('div', { class: 'pair__frame pair__frame--b', 'data-captures-pointer': '' }, imgBase, top, handle, tagA, tagB);
  const capB = h('figcaption', { class: 'pair__cap' });
  const paneB = h('figure', { class: 'pair__pane pair__pane--b' }, frameB, capB);
  root.append(paneA, paneB);

  function setPos(p) {
    pos = Math.max(0, Math.min(1, p));
    const pct = (pos * 100).toFixed(2);
    top.style.clipPath = mode === 'slider' ? `inset(0 0 0 ${pct}%)` : '';
    handle.style.left = `${pct}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(pos * 100)));
    if (cur) handle.setAttribute('aria-valuetext', `${Math.round(pos * 100)}% — à esquerda ${cur.a.label}, à direita ${cur.b.label}`);
  }

  // ponteiro: cortina (arrastar) ou ampliação (clique) conforme o modo
  let dragging = false;
  const fromEvent = (e) => {
    const r = frameB.getBoundingClientRect();
    return (e.clientX - r.left) / r.width;
  };
  frameB.addEventListener('pointerdown', (e) => {
    if (mode !== 'slider') return;
    e.preventDefault();
    dragging = true;
    frameB.setPointerCapture(e.pointerId);
    setPos(fromEvent(e));
  });
  frameB.addEventListener('pointermove', (e) => dragging && setPos(fromEvent(e)));
  const end = () => (dragging = false);
  frameB.addEventListener('pointerup', end);
  frameB.addEventListener('pointercancel', end);
  handle.addEventListener('keydown', (e) => {
    const stepSize = e.shiftKey ? 0.1 : 0.02;
    const map = { ArrowLeft: pos - stepSize, ArrowRight: pos + stepSize, Home: 0, End: 1 };
    if (e.key in map) {
      e.preventDefault();
      e.stopPropagation();
      setPos(map[e.key]);
    }
  });
  const zoom = (which) => () => {
    if (mode === 'slider' && which === 'b') return;
    const z = cur && cur[which].zoom;
    if (z) root.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: z }));
  };
  frameA.addEventListener('click', zoom('a'));
  frameB.addEventListener('click', zoom('b'));

  const modeToggle = choiceGroup({
    label: 'Modo de comparação',
    className: 'pair__modes',
    items: [
      { id: 'side', content: h('span', { class: 'pair__mi', html: `${icons.split}<span>Lado a lado</span>` }) },
      { id: 'slider', content: h('span', { class: 'pair__mi', html: `${icons.slider}<span>Cortina</span>` }) },
    ],
    onSelect: (m) => setMode(m),
  });

  function setMode(m) {
    mode = m === 'slider' && alignment === 'matched' ? 'slider' : 'side';
    root.dataset.mode = mode;
    handle.tabIndex = mode === 'slider' ? 0 : -1;
    frameB.style.cursor = mode === 'slider' ? 'ew-resize' : '';
    modeToggle.set(mode);
    setPos(pos);
  }

  function caption(el, it) {
    el.replaceChildren(...[h('b', {}, it.label), it.badge ? h('span', { class: 'pair__badge' }, it.badge) : null, it.sub ? h('span', { class: 'pair__sub' }, it.sub) : null].filter(Boolean));
  }

  /**
   * @param {{a:{src,label,width,height,sub?,zoom?}, b:{src,label,width,height,sub?,badge?,zoom?}, alignment:string, scale?:number}} next
   */
  function show(next) {
    const { a, b } = next;
    alignment = next.alignment || 'different';
    if (alignment === 'matched' && (a.width !== b.width || a.height !== b.height)) throw new Error(`createPairViewer: painéis "matched" com dimensões diferentes (${a.width}×${a.height} × ${b.width}×${b.height})`);
    const k = next.scale ?? scale;
    if (k > 1) throw new Error(`createPairViewer: escala ${k} > 1`);
    cur = next;
    const size = (it) => ({ width: `${Math.round(it.width * k)}px`, height: `${Math.round(it.height * k)}px` });
    Object.assign(frameA.style, size(a));
    Object.assign(frameB.style, size(b));
    for (const [img, it] of [[imgA, a], [imgBase, a], [imgB, b]]) {
      img.src = it.src;
      img.width = it.width;
      img.height = it.height;
    }
    imgA.alt = a.label;
    imgB.alt = b.label;
    tagA.textContent = a.short || a.label;
    tagB.textContent = b.short || b.label;
    handle.setAttribute('aria-label', `Cortina entre ${a.label} e ${b.label}`);
    caption(capA, a);
    caption(capB, b);
    modeToggle.disable('slider', alignment !== 'matched');
    paneB.classList.toggle('is-badged', !!b.badge);
    setMode(mode);
  }

  return { el: root, modeToggle: modeToggle.el, show, setMode, get mode() { return mode; } };
}
