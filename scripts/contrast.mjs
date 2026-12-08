// WCAG contrast of every colour pairing the site uses, in both themes.
import { readFileSync } from 'node:fs';

const { color } = JSON.parse(readFileSync(new URL('../brand/tokens.json', import.meta.url), 'utf8'));
const tokens = Object.fromEntries(color.tokens.map((token) => [token.name, token.value]));

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high + 0.05) / (low + 0.05);
};

const grounds = ['paper', 'paper-raised', 'paper-sunken'];
const text = [
  ...['ink', 'ink-muted', 'evidence', 'inferred', 'broken'].flatMap((fg) => grounds.map((bg) => [fg, bg])),
  ...['evidence', 'inferred', 'broken'].flatMap((name) => [[name, `${name}-soft`], ['ink', `${name}-soft`]]),
  ['on-trace', 'trace'],
  ['on-ink', 'ink'],
];
const borders = [['line-strong', 'paper'], ['line-strong', 'paper-raised']];

let failed = 0;
for (const theme of ['light', 'dark']) {
  for (const [pairs, minimum] of [[text, 4.5], [borders, 3]]) {
    for (const [fg, bg] of pairs) {
      const value = ratio(tokens[fg][theme], tokens[bg][theme]);
      const ok = value >= minimum;
      if (!ok) failed += 1;
      if (!ok || process.argv.includes('--all')) {
        console.log(`${ok ? 'pass' : 'FAIL'}  ${theme.padEnd(5)} ${fg} on ${bg}: ${value.toFixed(2)}:1 (min ${minimum})`);
      }
    }
  }
}

const total = (text.length + borders.length) * 2;
console.log(`contrast: ${total - failed} of ${total} pairings pass`);
process.exit(failed ? 1 : 0);
