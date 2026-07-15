import { chromium } from 'playwright';

const BASE = process.env.BASE || 'http://localhost:4400';
const PAGES = ['', 'our-story', 'menu', 'catering', 'gift-cards', 'careers', 'gallery', 'contact', 'store', 'bagel-cam'];

const lum = (hex) => {
  const [r, g, b] = hex.match(/\d+/g).map(Number).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const rows = [];
const problems = [];

for (const p of PAGES) {
  const page = await ctx.newPage();
  const reqs = [];
  page.on('request', (r) => reqs.push(r));
  const resp = await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle' });

  const audit = await page.evaluate(() => {
    const q = (s) => [...document.querySelectorAll(s)];
    return {
      status: 'ok',
      title: document.title,
      desc: document.querySelector('meta[name=description]')?.content ?? null,
      og: !!document.querySelector('meta[property="og:image"]'),
      jsonld: q('script[type="application/ld+json"]').length,
      h1: q('h1').map((h) => h.textContent.trim()),
      imgsNoAlt: q('img').filter((i) => !i.hasAttribute('alt')).length,
      imgsFilenameAlt: q('img').filter((i) => /\.(jpe?g|png)$/i.test(i.alt || '')).length,
      imgsNoDims: q('img').filter((i) => !i.width || !i.height).length,
      inputsNoLabel: q('input,textarea').filter((el) => {
        if (el.type === 'hidden') return false;
        return !el.closest('label') && !document.querySelector(`label[for="${el.id}"]`);
      }).length,
      btnColors: q('.btn').map((b) => {
        const cs = getComputedStyle(b);
        return { bg: cs.backgroundColor, fg: cs.color, label: b.textContent.trim().slice(0, 28) };
      }),
      links: q('a[href^="http"]').map((a) => a.href),
    };
  });

  // Contrast on every button label.
  for (const b of audit.btnColors) {
    const r = ratio(b.fg, b.bg);
    if (r < 4.5) problems.push(`${p || 'home'}: CTA "${b.label}" is ${r.toFixed(2)}:1 (needs 4.5)`);
  }
  if (audit.h1.length !== 1) problems.push(`${p || 'home'}: ${audit.h1.length} <h1> (needs exactly 1)`);
  if (!audit.desc) problems.push(`${p || 'home'}: no meta description`);
  if (!audit.og) problems.push(`${p || 'home'}: no og:image`);
  if (audit.imgsNoAlt) problems.push(`${p || 'home'}: ${audit.imgsNoAlt} img without alt`);
  if (audit.imgsFilenameAlt) problems.push(`${p || 'home'}: ${audit.imgsFilenameAlt} img with filename as alt`);
  if (audit.imgsNoDims) problems.push(`${p || 'home'}: ${audit.imgsNoDims} img without width/height (CLS risk)`);
  if (audit.inputsNoLabel) problems.push(`${p || 'home'}: ${audit.inputsNoLabel} field without a <label>`);

  const bytes = (await Promise.all(reqs.map(async (r) => {
    try { const rs = await r.response(); return Number((await rs?.headerValue('content-length')) ?? 0); } catch { return 0; }
  }))).reduce((a, b) => a + b, 0);

  rows.push({
    page: p || 'home',
    status: resp.status(),
    h1: audit.h1.length,
    desc: audit.desc ? 'y' : 'N',
    og: audit.og ? 'y' : 'N',
    ld: audit.jsonld,
    reqs: reqs.length,
    kb: Math.round(bytes / 1024),
  });
  await page.close();
}

console.log('\nPAGE          STATUS  H1  DESC  OG  JSON-LD  REQS   KB');
console.log('-'.repeat(58));
for (const r of rows) {
  console.log(
    `${r.page.padEnd(13)} ${String(r.status).padEnd(6)}  ${String(r.h1).padEnd(2)}  ${r.desc.padEnd(4)}  ${r.og.padEnd(2)}  ${String(r.ld).padEnd(7)}  ${String(r.reqs).padEnd(4)} ${String(r.kb).padStart(4)}`
  );
}

console.log(problems.length ? `\n✗ ${problems.length} problems:` : '\n✓ no accessibility / SEO problems');
problems.forEach((p) => console.log('  - ' + p));

await browser.close();
process.exit(problems.length ? 1 : 0);
