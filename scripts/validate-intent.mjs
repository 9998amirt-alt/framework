/*
 * The intent validator.
 *
 * The vocabulary is closed. This walks every page and component in the repo and
 * fails on any value that is not in the list, so a typo in an attribute is a
 * build error instead of a rule that silently never applies.
 *
 *   node scripts/validate-intent.mjs
 */

import { readdir, readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

const VOCABULARY = {
  'data-intent': ['primary', 'danger', 'quiet'],
  'data-tone': ['ok', 'warn', 'bad', 'info', 'accent', 'quiet'],
  'data-density': ['compact', 'comfortable', 'spacious'],
  'data-state': ['empty', 'error', 'partial'],
};

const ROOTS = ['demo', 'app', 'packages/react'];
const EXTENSIONS = new Set(['.html', '.tsx', '.jsx', '.md']);

async function* walk(dir) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name.startsWith('.')) continue;
      yield* walk(path);
    } else if (EXTENSIONS.has(extname(entry.name))) {
      yield path;
    }
  }
}

const problems = [];
let checked = 0;

for (const root of ROOTS) {
  for await (const file of walk(root)) {
    const source = await readFile(file, 'utf8');
    const lines = source.split('\n');
    lines.forEach((line, index) => {
      for (const [attribute, allowed] of Object.entries(VOCABULARY)) {
        const pattern = new RegExp(`${attribute}\\s*=\\s*["'\`]([^"'\`]*)["'\`]`, 'g');
        for (const match of line.matchAll(pattern)) {
          const value = match[1].trim();
          checked += 1;
          // a templated value cannot be checked statically; the components that
          // pass one take a typed prop, so the type is the guard there
          if (value === '' || value.includes('${') || value.includes('{')) continue;
          if (!allowed.includes(value)) {
            problems.push(
              `${file}:${index + 1}  ${attribute}="${value}" is not in the vocabulary ` +
                `(${allowed.join(' | ')})`,
            );
          }
        }
      }
    });
  }
}

if (problems.length > 0) {
  console.error('\nIntent vocabulary: %d problem(s)\n', problems.length);
  for (const problem of problems) console.error('  ' + problem);
  console.error('');
  process.exit(1);
}

console.log(`Intent vocabulary: ${checked} attribute(s) checked, all known.`);
