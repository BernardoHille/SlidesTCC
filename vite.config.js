import { defineConfig } from 'vite';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { resolve, sep } from 'node:path';

/**
 * Build único, compatível com abertura direta (file://) e com servidor local.
 *
 * - JS em formato IIFE e CSS são incorporados ao index.html (sem <script type="module">,
 *   que o Chrome bloqueia em file://).
 * - Fontes são incorporadas em base64 no CSS (evita restrições de origem em file://).
 * - Imagens e demais arquivos de public/ são copiados para dist/assets e referenciados
 *   por caminho relativo.
 *
 * Modo `standalone` (npm run build:standalone): além disso, toda imagem citada pelo código
 * ou pelos manifestos é incorporada como data: URI, gerando um único arquivo
 * dist-standalone/defesa-tcc.html (grande; alternativa de transporte, não a versão principal).
 * Os painéis embutidos (figures/panels) são apenas metadados de extração e não são incorporados.
 */
const MIME = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml' };
const ASSET_RE = /assets\/(?:figures\/(?:crops|optimized|original|screens)|logos|generated|roteiro|qr)\/[A-Za-z0-9_\-./]+?\.(png|jpe?g|webp|svg)/g;

/** Registra (uma vez) cada imagem citada; o código mantém os caminhos originais. */
function collectAssets(code, stats) {
  for (const [m, ext] of code.matchAll(ASSET_RE)) {
    if (stats.cache.has(m) || stats.missing.has(m)) continue;
    const file = resolve(__dirname, 'public', m);
    if (!existsSync(file)) {
      stats.missing.add(m);
      continue;
    }
    const buf = readFileSync(file);
    stats.bytes += buf.length;
    stats.cache.set(m, `data:${MIME[ext.toLowerCase()]};base64,${buf.toString('base64')}`);
  }
  // capturas de tela (figures/screens): os slides montam o caminho a partir do diretório, então o
  // diretório inteiro entra quando o código o cita
  const SCREENS = 'assets/figures/screens/';
  if (code.includes(SCREENS)) {
    for (const name of readdirSync(resolve(__dirname, 'public', SCREENS))) {
      const m = SCREENS + name;
      const ext = (/\.(png|jpe?g|webp|svg)$/i.exec(name) || [])[1];
      if (!ext || stats.cache.has(m)) continue;
      const buf = readFileSync(resolve(__dirname, 'public', m));
      stats.bytes += buf.length;
      stats.cache.set(m, `data:${MIME[ext.toLowerCase()]};base64,${buf.toString('base64')}`);
    }
  }
}

/**
 * Tabela caminho → data: URI e resolução em tempo de execução: atribuições de `src`
 * (propriedade ou atributo) a caminhos conhecidos recebem o data: URI correspondente.
 * Cada imagem aparece uma única vez no arquivo, mesmo citada em vários manifestos.
 */
function assetTableScript(stats) {
  const table = JSON.stringify(Object.fromEntries(stats.cache));
  return `<script>
window.__ASSETS=${table};
(function(){var A=window.__ASSETS;
var d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:d.enumerable,get:d.get,set:function(v){d.set.call(this,A[v]||v);}});
var sa=Element.prototype.setAttribute;
Element.prototype.setAttribute=function(n,v){if((n==='src'||n==='poster'||n==='href')&&typeof v==='string'&&A[v])v=A[v];return sa.call(this,n,v);};
})();
</script>`;
}

/**
 * Notas do apresentador: ficam em private/notes/ (fora do Git; ver README). O módulo virtual
 * `virtual:private-notes` exporta o índice dessas notas quando a pasta existe e o build não é público;
 * caso contrário exporta `null`, e a janela do apresentador informa que as notas não estão incluídas.
 * PUBLIC_BUILD=1 (npm run build:public) força a exclusão mesmo com a pasta presente.
 */
function privateNotes() {
  const ID = 'virtual:private-notes';
  const RID = '\0' + ID;
  const entry = resolve(__dirname, 'private/notes/index.js');
  return {
    name: 'private-notes',
    resolveId(id) {
      return id === ID ? RID : null;
    },
    load(id) {
      if (id !== RID) return null;
      const include = process.env.PUBLIC_BUILD !== '1' && existsSync(entry);
      if (include) {
        this.addWatchFile(entry);
        return `export { default } from ${JSON.stringify(entry.split(sep).join('/'))};`;
      }
      return 'export default null;';
    },
  };
}

/**
 * Gravação local da demonstração (contingência, opcional): public/assets/videos/demonstracao.mp4,
 * fora do Git (*.mp4 no .gitignore). `virtual:contingency-video` exporta o caminho relativo quando o
 * arquivo existe no build local; exporta `null` sem o arquivo, no build público e no arquivo único.
 */
function contingencyVideo(standalone) {
  const ID = 'virtual:contingency-video';
  const RID = '\0' + ID;
  const REL = 'assets/videos/demonstracao.mp4';
  const file = resolve(__dirname, 'public', REL);
  return {
    name: 'contingency-video',
    resolveId(id) {
      return id === ID ? RID : null;
    },
    load(id) {
      if (id !== RID) return null;
      const include = !standalone && process.env.PUBLIC_BUILD !== '1' && existsSync(file);
      return `export default ${include ? JSON.stringify(REL) : 'null'};`;
    },
  };
}

function inlineBundle(standalone) {
  return {
    name: 'inline-bundle',
    apply: 'build',
    enforce: 'post',
    generateBundle(_, bundle) {
      const html = Object.values(bundle).find((f) => f.fileName === 'index.html');
      if (!html) return;
      let src = html.source.toString();
      const chunks = Object.values(bundle).filter((f) => f.type === 'chunk');
      const styles = Object.values(bundle).filter((f) => f.type === 'asset' && f.fileName.endsWith('.css'));
      // remove tags injetadas pelo Vite
      src = src.replace(/<script type="module"[^>]*><\/script>\s*/g, '');
      src = src.replace(/<link rel="modulepreload"[^>]*>\s*/g, '');
      src = src.replace(/<link rel="stylesheet"[^>]*>\s*/g, '');
      let css = styles.map((s) => s.source.toString()).join('\n');
      let js = chunks.map((c) => c.code).join('\n');
      const stats = { cache: new Map(), missing: new Set(), bytes: 0 };
      if (standalone) {
        collectAssets(js, stats);
        collectAssets(src, stats);
        // CSS não passa pela resolução em tempo de execução: substitui diretamente
        collectAssets(css, stats);
        css = css.replace(ASSET_RE, (m) => stats.cache.get(m) || m);
      }
      // replacer em função: o texto inserido não pode ter "$`", "$'" ou "$&" interpretados como padrões
      src = src.replace('</head>', () => `<style>\n${css}\n</style>\n</head>`);
      // script clássico no fim do body: o DOM já existe quando executa
      const table = standalone ? assetTableScript(stats) : '';
      src = src.replace('</body>', () => `${table}<script>\n${js.replace(/<\/script/gi, '<\\/script')}\n</script>\n</body>`);
      for (const f of [...chunks, ...styles]) delete bundle[f.fileName];
      if (standalone) {
        delete bundle['index.html'];
        this.emitFile({ type: 'asset', fileName: 'defesa-tcc.html', source: src });
        console.log(`\nstandalone: ${stats.cache.size} imagens incorporadas (${(stats.bytes / 1048576).toFixed(1)} MB antes da codificação base64)`);
        if (stats.missing.size) this.warn(`standalone: caminhos sem arquivo: ${[...stats.missing].join(', ')}`);
      } else html.source = src;
    },
  };
}

export default defineConfig(({ mode }) => ({
  base: './',
  publicDir: mode === 'standalone' ? false : 'public',
  server: { port: 5173, strictPort: false, open: false },
  build: {
    outDir: mode === 'standalone' ? 'dist-standalone' : 'dist',
    emptyOutDir: true,
    assetsInlineLimit: 1024 * 1024, // fontes (woff2) viram data: URI
    cssCodeSplit: false,
    modulePreload: false,
    target: 'es2020',
    rollupOptions: {
      input: resolve(__dirname, 'index.html'),
      output: { format: 'iife', inlineDynamicImports: true, name: 'Deck' },
    },
  },
  plugins: [privateNotes(), contingencyVideo(mode === 'standalone'), inlineBundle(mode === 'standalone')],
  define: {
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    __PKG_VERSION__: JSON.stringify(JSON.parse(readFileSync('./package.json', 'utf8')).version),
    __PUBLIC_BUILD__: JSON.stringify(process.env.PUBLIC_BUILD === '1'),
  },
}));
