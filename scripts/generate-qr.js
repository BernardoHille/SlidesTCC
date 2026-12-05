/**
 * Gera localmente o QR Code do slide 24 (sem serviço externo nem encurtador de URL).
 *
 *   node scripts/generate-qr.js
 *
 * Saída: public/assets/qr/solosnaescola.svg (módulos escuros sobre fundo branco, zona de silêncio
 * de 4 módulos) e public/assets/qr/solosnaescola.json (parâmetros usados). A decodificação é
 * conferida por `npm test` (jsQR sobre a captura do slide) e pode ser repetida com OpenCV.
 */
import QRCode from 'qrcode';
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DEMO_URL = 'https://solosnaescola.vercel.app/';
const OUT = resolve(ROOT, 'public/assets/qr');
const OPTS = { errorCorrectionLevel: 'M', margin: 4, color: { dark: '#111111', light: '#ffffff' } };

const qr = QRCode.create(DEMO_URL, { errorCorrectionLevel: OPTS.errorCorrectionLevel });
const svg = await QRCode.toString(DEMO_URL, { ...OPTS, type: 'svg' });
mkdirSync(OUT, { recursive: true });
writeFileSync(resolve(OUT, 'solosnaescola.svg'), svg);
const pkg = JSON.parse(readFileSync(resolve(ROOT, 'node_modules/qrcode/package.json'), 'utf8'));
const meta = {
  url: DEMO_URL,
  generator: `qrcode ${pkg.version} (npm), executado localmente`,
  errorCorrectionLevel: OPTS.errorCorrectionLevel,
  version: qr.version,
  modules: qr.modules.size,
  quietZoneModules: OPTS.margin,
  colors: OPTS.color,
};
writeFileSync(resolve(OUT, 'solosnaescola.json'), `${JSON.stringify(meta, null, 2)}\n`);
console.log(`QR Code: versão ${meta.version}, ${meta.modules} × ${meta.modules} módulos + ${meta.quietZoneModules} de margem, correção ${meta.errorCorrectionLevel} → public/assets/qr/solosnaescola.svg`);
