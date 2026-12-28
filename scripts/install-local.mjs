import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));

const args = process.argv.slice(2);
const vaultIdx = args.indexOf('--vault');
let vaultPath = vaultIdx !== -1 && args[vaultIdx + 1] ? args[vaultIdx + 1] : null;
if (!vaultPath) {
  const cfgPath = path.join(process.env.APPDATA || path.join(os.homedir(), 'AppData', 'Roaming'), 'obsidian', 'obsidian.json');
  if (fs.existsSync(cfgPath)) {
    const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
    const vaults = Object.values(cfg.vaults || {});
    vaultPath = (vaults.find((v) => v.open && fs.existsSync(v.path)) || vaults.find((v) => fs.existsSync(v.path)))?.path || null;
  }
}
if (!vaultPath) {
  console.error('Could not detect Obsidian vault. Pass --vault <path>.');
  process.exit(1);
}
const targetDir = path.join(vaultPath, '.obsidian', 'themes', manifest.name);
fs.mkdirSync(targetDir, { recursive: true });
for (const fn of ['manifest.json', 'theme.css']) {
  fs.copyFileSync(path.join(rootDir, fn), path.join(targetDir, fn));
}
console.log(`Installed "${manifest.name}" to ${targetDir}`);
