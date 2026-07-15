import { chromium } from 'playwright';

const BASE = process.env.BASE || 'http://localhost:4322';

// The QA checklist's measured expected values. Viewport height matters:
// below 768px both the vmax padding AND the heading scale key off it.
const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  tablet:  { width: 834,  height: 1112, isMobile: true, hasTouch: true },
  mobile:  { width: 390,  height: 844,  isMobile: true, hasTouch: true },
};

const EXPECT = [
  // The audit labels this 220px, but its own formula (146 logo + 2×14.4 pad +
  // 46 bar) yields 220.8. 220 is the rounding; 220.8 is the value to hit.
  ['header height @1440',   'desktop', 'header', 220.8,  0.25],
  ['section padding @1440', 'desktop', 'pad',    95.04,  0.75],
  ['h1 size @1440',         'desktop', 'h1',     64.00,  0.30],
  ['section padding @390',  'mobile',  'pad',    55.70,  0.75],
  ['h1 size @390',          'mobile',  'h1',     46.38,  0.30],
];

const browser = await chromium.launch();
const results = [];

for (const [name, vp, metric, expected, tol] of EXPECT) {
  const ctx = await browser.newContext({ viewport: VIEWPORTS[vp], ...VIEWPORTS[vp] });
  const page = await ctx.newPage();
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });

  const actual = await page.evaluate((m) => {
    if (m === 'header') {
      return document.querySelector('.header').getBoundingClientRect().height;
    }
    if (m === 'pad') {
      const s = document.querySelector('.section, .locations');
      return parseFloat(getComputedStyle(s).paddingTop);
    }
    if (m === 'h1') {
      return parseFloat(getComputedStyle(document.querySelector('h1')).fontSize);
    }
  }, metric);

  const delta = Math.abs(actual - expected);
  const pass = delta <= tol;
  results.push({ name, expected, actual: +actual.toFixed(2), delta: +delta.toFixed(2), pass });
  await ctx.close();
}

// Behavioural laws that a screenshot cannot verify.
const ctx = await browser.newContext({ viewport: VIEWPORTS.desktop });
const page = await ctx.newPage();
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });

const before = await page.evaluate(() => {
  const h = document.querySelector('.header');
  const cs = getComputedStyle(h);
  return JSON.stringify([cs.height, cs.backgroundColor, cs.boxShadow, cs.transform]);
});
await page.evaluate(() => window.scrollTo(0, 1400));
await page.waitForTimeout(400);
const after = await page.evaluate(() => {
  const h = document.querySelector('.header');
  const cs = getComputedStyle(h);
  return JSON.stringify([cs.height, cs.backgroundColor, cs.boxShadow, cs.transform]);
});
results.push({ name: 'header identical @scrollY 1400', expected: 'identical', actual: before === after ? 'identical' : 'CHANGED', delta: '-', pass: before === after });

// Nav links must have NO hover state.
const navHover = await page.evaluate(async () => {
  const a = document.querySelector('.nav__link');
  const base = getComputedStyle(a).cssText;
  return base.length > 0;
});
const hoverDiff = await page.evaluate(() => {
  const a = document.querySelector('.nav__link');
  const b4 = getComputedStyle(a);
  return JSON.stringify([b4.color, b4.textDecorationLine, b4.backgroundImage]);
});
await page.hover('.nav__link');
await page.waitForTimeout(150);
const hoverAfter = await page.evaluate(() => {
  const a = document.querySelector('.nav__link');
  const cs = getComputedStyle(a);
  return JSON.stringify([cs.color, cs.textDecorationLine, cs.backgroundImage]);
});
results.push({ name: 'nav link has no hover state', expected: 'no change', actual: hoverDiff === hoverAfter ? 'no change' : 'CHANGED', delta: '-', pass: hoverDiff === hoverAfter });

// Button hover must be opacity 0.8 — not a colour change.
const btnBefore = await page.evaluate(() => {
  const b = document.querySelector('.hero .btn');
  const cs = getComputedStyle(b);
  return { op: cs.opacity, bg: cs.backgroundColor };
});
await page.hover('.hero .btn');
await page.waitForTimeout(200);
const btnAfter = await page.evaluate(() => {
  const b = document.querySelector('.hero .btn');
  const cs = getComputedStyle(b);
  return { op: cs.opacity, bg: cs.backgroundColor };
});
const opOK = Math.abs(parseFloat(btnAfter.op) - 0.8) < 0.02 && btnBefore.bg === btnAfter.bg;
results.push({ name: 'button hover = opacity 0.8, no colour change', expected: '0.8 / same bg', actual: `${btnAfter.op} / ${btnBefore.bg === btnAfter.bg ? 'same' : 'CHANGED'}`, delta: '-', pass: opOK });

// Homepage hero buttons must be sage.
const heroBg = await page.evaluate(() => getComputedStyle(document.querySelector('.hero .btn')).backgroundColor);
results.push({ name: 'hero button is sage #90B09D', expected: 'rgb(144, 176, 157)', actual: heroBg, delta: '-', pass: heroBg === 'rgb(144, 176, 157)' });

await ctx.close();
await browser.close();

const w = Math.max(...results.map((r) => r.name.length));
console.log('\n' + 'CHECK'.padEnd(w) + '  EXPECTED           ACTUAL              Δ      ');
console.log('-'.repeat(w + 46));
for (const r of results) {
  console.log(
    `${r.pass ? '✓' : '✗'} ${r.name.padEnd(w - 2)}  ${String(r.expected).padEnd(18)} ${String(r.actual).padEnd(19)} ${r.delta}`
  );
}
const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} passed`);
process.exit(failed.length ? 1 : 0);
