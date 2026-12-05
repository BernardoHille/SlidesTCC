/**
 * Utilitários de texto sem dependências (usados no navegador e nos scripts Node).
 * sentenceCase: converte títulos em CAIXA ALTA do PDF para caixa de sentença,
 * preservando siglas e nomes próprios.
 */
const KEEP = ['3D', 'UFPR', 'SOG', 'LOD', 'MNBA', 'SAM', 'GS', 'NASA', 'BSL', 'PLY', 'GLB', 'X5', 'S25', 'DSR', 'DSRM', 'UFPR.'];
const PROPER = {
  'gaussian splatting': 'Gaussian Splatting',
  'insta360': 'Insta360',
  'spirula studio': 'Spirula Studio',
  'supersplat': 'SuperSplat',
  'streamed sog': 'Streamed SOG',
  'museu nacional de belas artes': 'Museu Nacional de Belas Artes',
  'museu do amanhã': 'Museu do Amanhã',
  'ciclo do nitrogênio': 'Ciclo do Nitrogênio',
  'solo ampliado': 'Solo Ampliado',
  'solo na paisagem': 'Solo na Paisagem',
  'formação do solo': 'Formação do Solo',
  'exposição didática de solos': 'Exposição Didática de Solos',
  'caixa 1': 'Caixa 1',
  'horizonte a': 'Horizonte A',
  // grafias conforme o corpo do texto do TCC (p. 42/172 e p. 46)
  'roc spreading its wings': 'Roc Spreading Its Wings',
  'fruturos tempos amazônicos': 'Fruturos Tempos Amazônicos',
  'topsham museum virtual tour': 'Topsham Museum Virtual Tour',
  'national museum of natural history': 'National Museum of Natural History',
};
export function sentenceCase(s) {
  if (!s) return '';
  if (s !== s.toUpperCase()) return s;
  let t = s.toLowerCase();
  t = t.charAt(0).toUpperCase() + t.slice(1);
  for (const [k, v] of Object.entries(PROPER)) t = t.replace(new RegExp(k, 'gi'), v);
  for (const k of KEEP) t = t.replace(new RegExp(`\\b${k}\\b`, 'gi'), k);
  return t.replace(/\.$/, '');
}
