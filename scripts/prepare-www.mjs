import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const outDir = path.join(rootDir, 'www');
const itemsToCopy = [
  'index.html',
  'offline.html',
  'manifest.json',
  'sw.js',
  'assets'
];

if (fs.existsSync(outDir)) {
  fs.rmSync(outDir, { recursive: true, force: true });
}
fs.mkdirSync(outDir, { recursive: true });

for (const item of itemsToCopy) {
  const src = path.join(rootDir, item);
  const dest = path.join(outDir, item);
  if (!fs.existsSync(src)) {
    console.warn(`[AVISO] No se encontró: ${item}`);
    continue;
  }
  fs.cpSync(src, dest, { recursive: true });
}

console.log('[OK] Carpeta www/ lista para Capacitor (sin node_modules ni archivos basura).');