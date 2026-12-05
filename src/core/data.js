/**
 * Acesso aos manifestos de dados (incorporados ao bundle).
 * Componentes devem ler valores daqui, nunca reescrevê-los à mão.
 */
import { sentenceCase } from './text.js';
import figuresJson from '../../data/figures.json';
import tablesJson from '../../data/tables.json';
import framesJson from '../../data/frames.json';
import researchJson from '../../data/research-data.json';
import referencesJson from '../../data/references.json';

const figByNum = new Map(figuresJson.figures.map((f) => [f.number, f]));
const tableById = new Map(tablesJson.tables.map((t) => [t.id, t]));
const frameById = new Map((framesJson.frames || framesJson).map((t) => [t.id, t]));
const refByKey = new Map(referencesJson.references.map((r) => [r.key, r]));

export function figure(n) {
  const f = figByNum.get(Number(n));
  if (!f) throw new Error(`Figura ${n} inexistente no manifesto`);
  return f;
}

export function crop(n, panel) {
  const f = figure(n);
  const c = f.crops.find((x) => x.panel === panel);
  if (!c) throw new Error(`Recorte ${n}${panel} inexistente`);
  return { ...c, figure: f };
}

export function table(id) {
  const t = tableById.get(id);
  if (!t) throw new Error(`Tabela ${id} inexistente`);
  return t;
}

export function frame(id) {
  const t = frameById.get(id);
  if (!t) throw new Error(`Quadro ${id} inexistente`);
  return t;
}

/** rd('aquisicao.tomadas') → item do banco de dados da pesquisa */
export function rd(path) {
  const [sec, id] = path.split('.');
  const s = researchJson.sections[sec];
  const it = s && s.items.find((i) => i.id === id);
  if (!it) throw new Error(`Dado ${path} inexistente em research-data.json`);
  return it;
}

export function ref(key) {
  const r = refByKey.get(key);
  if (!r) throw new Error(`Referência ${key} inexistente`);
  return r;
}

/** Legenda acadêmica curta: "Figura 58 — Título (TCC, p. 100)". */
export function figureCaption(f, { page = true } = {}) {
  const title = sentenceCase(f.title);
  return `Figura ${f.number} — ${title}${page ? ` (TCC, p. ${f.printedPage})` : ''}`;
}

export function sourceLine(f) {
  const s = (f.source || '').replace(/\.$/, '');
  return `Fonte: ${s.charAt(0).toUpperCase()}${s.slice(1)}.`;
}

/** "PALAVRAS EM CAIXA ALTA" → "Palavras em caixa alta", preservando siglas conhecidas. */
export { sentenceCase };

export const manifests = { figuresJson, tablesJson, framesJson, researchJson, referencesJson };

/** Trecho da Introdução/Fundamentação (data/research-data.json → seção "fundamentacao"). */
export function quote(id) {
  return rd(`fundamentacao.${id}`);
}

/**
 * Chamada autor-data no formato do TCC a partir das chaves de data/references.json:
 * cite(['cury2005', 'ibram2017']) → "Cury, 2005; Ibram, 2017". Com { parens: true } → "(Cury, 2005; Ibram, 2017)".
 * A ordem é a recebida (o TCC ordena alfabeticamente; os slides seguem a ordem do trecho citado).
 */
export function cite(keys, { parens = false } = {}) {
  const s = [...new Set(keys)].map((k) => ref(k).cite).join('; ');
  return parens ? `(${s})` : s;
}

/** Página impressa de um trecho de research-data (p. ex. para "TCC, p. 29"). */
export const printedPage = (item) => item.src.printedPage;
