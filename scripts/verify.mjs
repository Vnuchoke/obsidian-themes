import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const errors = [];

function check(cond, msg) {
  if (cond) console.log(`  PASS  ${msg}`);
  else {
    console.error(`  FAIL  ${msg}`);
    errors.push(msg);
  }
}

console.log('\n[1/2] manifest.json & package.json validation');
const manifest = JSON.parse(fs.readFileSync(path.join(rootDir, 'manifest.json'), 'utf8'));
const pkg = JSON.parse(fs.readFileSync(path.join(rootDir, 'package.json'), 'utf8'));
check(Boolean(manifest.name && manifest.version && manifest.minAppVersion), `manifest.json valid ("${manifest.name}" v${manifest.version})`);
check(manifest.version === pkg.version, `manifest.json version (${manifest.version}) == package.json (${pkg.version})`);
check(fs.existsSync(path.join(rootDir, 'screenshot.png')), 'screenshot.png exists');

console.log('\n[2/2] theme.css validation');
const css = fs.readFileSync(path.join(rootDir, 'theme.css'), 'utf8');
let depth = 0;
for (const ch of css) {
  if (ch === '{') depth++;
  else if (ch === '}') depth--;
}
check(depth === 0, `theme.css braces balanced (depth=${depth})`);
check(css.includes('/* @settings'), 'theme.css includes Style Settings metadata');
check(css.includes('vnuchoke-scheme-primer-dark'), 'theme.css includes Primer Dark scheme selector');
check(css.includes('.theme-dark'), 'theme.css defines .theme-dark');
check(css.includes('kbd {'), 'theme.css includes <kbd> styling');
check(css.includes('--table-text-size: var(--font-text-size)'), 'theme.css includes popout table font-size fix');
check(css.includes('.markdown-rendered h1') && css.includes('.HyperMD-header-1'), 'theme.css enables H1/H2 underline by default');
check(css.includes('image-dark-invert-disable'), 'theme.css includes dark-mode image inversion toggle');
check(css.includes('filter: invert(0.94) hue-rotate(180deg)'), 'theme.css includes dark-mode B&W image inversion rule');

console.log('\n================================');
if (errors.length === 0) {
  console.log('ALL CHECKS PASSED');
  process.exit(0);
} else {
  console.error(`FAILED: ${errors.length} error(s)`);
  process.exit(1);
}
