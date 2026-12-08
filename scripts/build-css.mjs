/*
 * The delivery build.
 *
 * Concatenates the layers in the order index.css imports them and writes the
 * two files a page actually links:
 *
 *   dist/framework.min.css   the framework
 *   dist/utilities.min.css   the optional class layer, separate on purpose
 *
 * The minifier is deliberately conservative: it removes comments and collapses
 * whitespace, and it never touches the space around + and - inside calc(),
 * because removing that space is what breaks a calc.
 *
 *   node scripts/build-css.mjs
 */

import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';

const LAYERS = [
  'fonts',
  'theme',
  'language',
  'baseline',
  'foundations',
  'intent',
  'inputs',
  'selection',
  'display',
  'states',
  'feedback',
  'content',
  'files',
  'relationship',
  'regions',
  'navigation',
  'skin',
  'print',
];

function minify(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};,>])\s*/g, '$1')
    .replace(/:\s+/g, ':')
    .replace(/;}/g, '}')
    .trim();
}

const read = (name) => readFile(new URL(`../src/${name}.css`, import.meta.url), 'utf8');

const framework = minify((await Promise.all(LAYERS.map(read))).join('\n'));
const utilities = minify(await read('utilities'));

const dist = new URL('../dist/', import.meta.url);
await mkdir(dist, { recursive: true });
await writeFile(new URL('framework.min.css', dist), framework);
await writeFile(new URL('utilities.min.css', dist), utilities);
await cp(new URL('../src/fonts/', import.meta.url), new URL('fonts/', dist), { recursive: true });

const kb = (s) => (Buffer.byteLength(s) / 1024).toFixed(1);
console.log(`dist/framework.min.css  ${kb(framework)} KB`);
console.log(`dist/utilities.min.css  ${kb(utilities)} KB`);
