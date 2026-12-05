import { readFileSync, writeFileSync, renameSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { version } = require('../package.json');

const __dirname = dirname(fileURLToPath(import.meta.url));
const dist = resolve(__dirname, '../dist');
const base = `obsidian-css-v${version}`;

const banner = `/*! obsidian-css v${version} | MIT License */\n`;

['obsidian-css.css', 'obsidian-css.min.css'].forEach(file => {
  const css = readFileSync(resolve(dist, file), 'utf8');
  writeFileSync(resolve(dist, file), banner + css);
});

renameSync(resolve(dist, 'obsidian-css.css'), resolve(dist, `${base}.css`));
renameSync(resolve(dist, 'obsidian-css.min.css'), resolve(dist, `${base}.min.css`));