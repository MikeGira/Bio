// Regression guard for the nav dropdown bug fixed 2026-11-28: the Work menu was anchored at its
// button's midpoint (left:50% with no translateX), leaving no hover zone under the button's left half,
// and it opened on :hover only. Fails if either the centring or the click/keyboard open state is lost.
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const failures = [];

const base = html.match(/\.nav-dropdown\{[^}]*\}/);
if (!base) failures.push('No base .nav-dropdown rule found.');
else if (!/left:50%/.test(base[0]) || !/transform:translateX\(-50%\)/.test(base[0]))
  failures.push('Base .nav-dropdown must be centred (left:50% + transform:translateX(-50%)).');

for (const state of ['.nav-item.open .nav-dropdown', '.nav-item:focus-within .nav-dropdown']) {
  if (!html.includes(state)) failures.push(`Missing open-state selector: ${state}`);
}
if (!/aria-expanded/.test(html)) failures.push('Dropdown buttons must set aria-expanded (click/tap open handler missing).');

if (failures.length) {
  for (const f of failures) console.error(`::error::${f}`);
  process.exit(1);
}
console.log('Nav dropdown check passed.');
