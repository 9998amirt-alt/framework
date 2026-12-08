/*
 * The contrast gate.
 *
 * Every colour pair the framework actually paints is measured here, in both
 * colour schemes, and the build fails if one drops under its floor: 4.5:1 for
 * text, 3:1 for a control edge or a focus ring.
 *
 * It reads the values out of theme.css. A token written as
 * light-dark(light, dark) is measured twice, once per side, so a colour cannot
 * be added to one mode and forgotten in the other.
 *
 *   node scripts/check-contrast.mjs
 */

import { readFile } from 'node:fs/promises';

/* the skin may repaint any token; when it does, its value is the one that
   ships, so it is the one measured */
const SOURCES = ['../src/theme.css', '../src/skin.css'];
const css = (
  await Promise.all(
    SOURCES.map((p) =>
      readFile(new URL(p, import.meta.url), 'utf8').catch(() => ''),
    ),
  )
).join('\n');

const HEX = /#[0-9a-fA-F]{3,8}/;

/** name -> { light, dark }; a token with one value has the same in both modes */
const tokens = new Map();

for (const match of css.matchAll(/(--c-[a-z0-9-]+)\s*:\s*([^;]+);/g)) {
  const [, name, raw] = match;
  const value = raw.trim();
  const pair = value.match(/^light-dark\(\s*(#[0-9a-fA-F]{3,8})\s*,\s*(#[0-9a-fA-F]{3,8})\s*\)$/);
  if (pair) {
    tokens.set(name, { light: pair[1], dark: pair[2] });
    continue;
  }
  const single = value.match(/^(#[0-9a-fA-F]{3,8})$/);
  if (single) tokens.set(name, { light: single[1], dark: single[1] });
}

function toRgb(hex) {
  let h = hex.replace('#', '');
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
}

function luminance(hex) {
  const [r, g, b] = toRgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function ratio(a, b) {
  const [l1, l2] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
}

const TEXT = 4.5;
const UI = 3;

/** [foreground, background, floor, what it is] */
const PAIRS = [
  ['--c-ink', '--c-surface', TEXT, 'body text on a card'],
  ['--c-ink', '--c-surface-2', TEXT, 'body text on a field'],
  ['--c-ink', '--c-surface-3', TEXT, 'body text on a sunken surface'],
  ['--c-ink', '--c-canvas', TEXT, 'body text on the page floor'],

  ['--c-ink-2', '--c-surface', TEXT, 'secondary text on a card'],
  ['--c-ink-2', '--c-surface-2', TEXT, 'secondary text on a field'],
  ['--c-ink-2', '--c-canvas', TEXT, 'secondary text on the page floor'],
  ['--c-ink-2', '--c-accent-soft', TEXT, 'secondary text on an accent sheet'],
  ['--c-ink-2', '--c-ok-soft', TEXT, 'secondary text on an ok sheet'],
  ['--c-ink-2', '--c-warn-soft', TEXT, 'secondary text on a warn sheet'],
  ['--c-ink-2', '--c-bad-soft', TEXT, 'secondary text on a bad sheet'],

  ['--c-ink-3', '--c-surface-2', TEXT, 'placeholder text'],
  ['--c-ink-3', '--c-surface', TEXT, 'a quiet mark on a card'],

  ['--c-accent-ink', '--c-accent', TEXT, 'the label on an accent button'],
  ['--c-accent-ink', '--c-accent-2', TEXT, 'the label on a hovered accent button'],
  ['--c-accent-2', '--c-surface', TEXT, 'a link on a card'],
  ['--c-accent-2', '--c-accent-soft', TEXT, 'a link on an accent sheet'],

  ['--c-ok', '--c-ok-soft', TEXT, 'an ok label on its sheet'],
  ['--c-warn', '--c-warn-soft', TEXT, 'a warn label on its sheet'],
  ['--c-bad', '--c-bad-soft', TEXT, 'a bad label on its sheet'],

  ['--c-line-2', '--c-surface', UI, 'a control edge on a card'],
  ['--c-line-2', '--c-surface-2', UI, 'a control edge on a field'],
  ['--c-focus', '--c-surface', UI, 'the focus ring on a card'],
  ['--c-focus', '--c-surface-2', UI, 'the focus ring on a field'],
  ['--c-accent', '--c-surface-3', UI, 'a progress fill on its track'],
];

const results = [];
let failed = 0;

for (const mode of ['light', 'dark']) {
  for (const [fg, bg, floor, label] of PAIRS) {
    const foreground = tokens.get(fg)?.[mode];
    const background = tokens.get(bg)?.[mode];
    if (foreground === undefined || background === undefined) {
      console.error(`missing token (${mode}): ${foreground === undefined ? fg : bg}`);
      failed += 1;
      continue;
    }
    const value = ratio(foreground, background);
    const pass = value >= floor;
    if (!pass) failed += 1;
    results.push({ mode, label, fg: foreground, bg: background, value, floor, pass });
  }
}

const width = Math.max(...results.map((r) => r.label.length + r.mode.length + 1));
for (const r of results) {
  const name = `${r.mode} ${r.label}`;
  console.log(
    `${r.pass ? 'ok  ' : 'FAIL'}  ${name.padEnd(width)}  ${r.fg} on ${r.bg}  ${r.value.toFixed(2)}:1  (floor ${r.floor})`,
  );
}

if (failed > 0) {
  console.error(`\nContrast: ${failed} pair(s) under the floor. The build stops here.\n`);
  process.exit(1);
}

console.log(`\nContrast: ${results.length} pairs in both schemes, all at or above their floor.`);
