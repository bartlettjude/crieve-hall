import { chromium } from 'playwright';
import { mkdirSync } from 'fs';

const BASE = process.env.BASE || 'http://localhost:4322';
const OUT = 'shots';
mkdirSync(OUT, { recursive: true });

const PAGES = ['', 'our-story', 'menu', 'catering', 'gift-cards', 'careers', 'gallery', 'contact', 'store'];
const VPS = {
  desktop: { width: 1440, height: 900 },
  mobile: { width: 390, height: 844, isMobile: true, hasTouch: true, deviceScaleFactor: 2 },
};

const browser = await chromium.launch();
const only = process.argv[2];

for (const [vpName, vp] of Object.entries(VPS)) {
  if (only && only !== vpName) continue;
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, ...vp });
  for (const p of PAGES) {
    const page = await ctx.newPage();
    await page.goto(`${BASE}/${p}`, { waitUntil: 'networkidle' });
    // Force lazy images in before capturing full page.
    await page.evaluate(async () => {
      document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager'));
      await new Promise((r) => setTimeout(r, 300));
      window.scrollTo(0, document.body.scrollHeight);
      await new Promise((r) => setTimeout(r, 500));
      window.scrollTo(0, 0);
      await new Promise((r) => setTimeout(r, 300));
    });
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    await page.screenshot({ path: `${OUT}/${p || 'home'}-${vpName}.png`, fullPage: true });
    console.log(`${(p || 'home').padEnd(12)} ${vpName.padEnd(8)} ${h}px`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
