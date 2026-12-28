import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const srcDir = path.join(rootDir, 'src');
const schemesDir = path.join(srcDir, 'schemes');

const header = fs.readFileSync(path.join(srcDir, 'settings-header.css'), 'utf8').trim();
const base = fs.readFileSync(path.join(srcDir, 'base.css'), 'utf8').trim();

const schemeFiles = fs.readdirSync(schemesDir).filter((f) => f.endsWith('.css')).sort();
const schemes = schemeFiles.map((fn) => fs.readFileSync(path.join(schemesDir, fn), 'utf8').trim());

const out = [header, ...schemes, base].join('\n\n') + '\n';
const outPath = path.join(rootDir, 'theme.css');
fs.writeFileSync(outPath, out, 'utf8');
console.log(`Built ${outPath} (${out.length} bytes, schemes: ${schemeFiles.join(', ')})`);
