// Split a minified stylesheet into {selector, body} rules and grep selectors by regex.
import { readFileSync } from 'node:fs';
const css = readFileSync(process.argv[2], 'utf8');
const pattern = new RegExp(process.argv[3], 'i');
const limit = Number(process.argv[4]) || 40;

const rules = [];
let depth = 0, buf = '', selStart = 0, sel = '';
for (let i = 0; i < css.length; i++) {
  const ch = css[i];
  if (ch === '{') {
    if (depth === 0) { sel = css.slice(selStart, i).trim(); buf = ''; }
    else buf += ch;
    depth++;
  } else if (ch === '}') {
    depth--;
    if (depth === 0) { rules.push({ sel, body: buf.trim() }); selStart = i + 1; }
    else buf += ch;
  } else if (depth >= 1) buf += ch;
}

let n = 0;
for (const r of rules) {
  if (!pattern.test(r.sel)) continue;
  // split grouped selectors so we only print the matching ones
  const parts = r.sel.split(',').map(s => s.trim()).filter(s => pattern.test(s));
  const shown = parts.length ? parts.join(',\n') : r.sel;
  console.log(`${shown} {\n  ${r.body.replace(/;/g, ';\n  ')}\n}\n`);
  if (++n >= limit) break;
}
if (!n) console.log('(no matching rules)');
