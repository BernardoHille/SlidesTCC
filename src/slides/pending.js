/**
 * Modelo para slides ainda não produzidos (Etapas 2–7).
 * Mostra somente o planejamento real do slide (título, parte, propósito, evidências
 * previstas com origem no PDF e tempo estimado), com marcação explícita "pendente".
 * Não contém texto definitivo nem conteúdo genérico.
 */
import { h } from '../core/dom.js';
import { figure, table, frame, rd, figureCaption, sentenceCase } from '../core/data.js';

function describeSource(id) {
  try {
    if (id.startsWith('fig-')) {
      const f = figure(Number(id.slice(4)));
      return { kind: 'Figura', text: figureCaption(f), thumb: f.optimized || f.file };
    }
    if (id.startsWith('tabela-')) {
      const t = table(id);
      return { kind: 'Tabela', text: `Tabela ${t.number} — ${cap(t.title)} (TCC, p. ${t.printedPage})` };
    }
    if (id.startsWith('quadro-')) {
      const q = frame(id);
      return { kind: 'Quadro', text: `Quadro ${q.number} — ${cap(q.title)} (TCC, p. ${q.printedPage})` };
    }
    if (id.startsWith('rd:')) {
      const it = rd(id.slice(3));
      return { kind: 'Dado', text: `${it.label}${it.src.printedPage ? ` (TCC, p. ${it.src.printedPage})` : ''}` };
    }
    if (id === 'references') return { kind: 'Dados', text: 'Lista de referências (data/references.json)' };
    if (id === 'logos') return { kind: 'Marca', text: 'UFPR e Programa Solo na Escola' };
  } catch (e) {
    return { kind: '?', text: `${id} — não encontrado` };
  }
  return { kind: '', text: id };
}

const cap = sentenceCase;

export function pendingSlide(slide) {
  const stage = slide.track === 'appendix' ? 'Apêndice — etapa posterior' : 'Produção nas Etapas 2–7';
  return {
    status: 'pending',
    steps: 0,
    notes: `[PENDENTE] ${slide.purpose}`,
    render() {
      const sources = slide.sources.map(describeSource);
      const thumbs = sources.filter((s) => s.thumb).slice(0, 3);
      return h(
        'div',
        { class: 'pending' },
        h('div', { class: 'pending__flag' }, h('span', { class: 'pending__badge' }, 'Pendente'), h('span', {}, stage)),
        h(
          'div',
          { class: 'pending__head' },
          h('p', { class: 't-label' }, slide.track === 'main' ? `${slide.part} · ${slide.partTitle} · slide ${slide.key}` : `Apêndice ${slide.label}`),
          h('h2', { class: 't-h1 pending__title' }, slide.title),
          h('p', { class: 'pending__purpose' }, slide.purpose),
        ),
        h(
          'div',
          { class: 'pending__cols' },
          h(
            'div',
            {},
            h('p', { class: 't-label' }, 'Evidências previstas'),
            h('ul', { class: 'pending__sources' }, sources.map((s) => h('li', {}, h('span', { class: 'pending__kind' }, s.kind), h('span', {}, s.text)))),
          ),
          thumbs.length
            ? h('div', { class: 'pending__thumbs' }, thumbs.map((t) => h('img', { src: t.thumb, alt: '', loading: 'lazy' })))
            : null,
        ),
        slide.duration ? h('p', { class: 'pending__time' }, `Tempo estimado: ${fmt(slide.duration)}${slide.lab ? ` · prévia de design em ${slide.lab.toUpperCase()}` : ''}`) : null,
      );
    },
  };
}

function fmt(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return m ? `${m} min${s ? ` ${s} s` : ''}` : `${s} s`;
}
