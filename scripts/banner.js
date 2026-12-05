import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, resolve } from 'path';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { version } = require('../package.json');

const __dirname = dirname(fileURLToPath(import.meta.url));
const distPath = resolve(__dirname, '../dist/obsidian-css.css');

const css = readFileSync(distPath, 'utf8');
const banner = `/*! obsidian-css v${version} | MIT License */\n`;

writeFileSync(distPath, banner + css);