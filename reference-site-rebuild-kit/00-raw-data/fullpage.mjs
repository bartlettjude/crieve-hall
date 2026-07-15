// Full-page capture by TILED SCROLLING with the emulated viewport held constant.
//
// Why not the obvious approaches:
//   * captureBeyondViewport:true  -> rasterises Squarespace's JS-sized `.sqsrte-scaled-text`
//                                    at the wrong font-size and drops lazy <img>s.
//   * resize viewport to doc height -> changes `vmax`/`vh`, so `6.6vmax` section padding and
//                                    the <768px `min(100vh,900px)` heading scale both inflate.
// Holding the viewport at its true device size and scrolling keeps layout, JS and paint honest.
//
// usage: node fullpage.mjs --url U --w 1440 --h 900 --out f.png [--mobile] [--tiles /tmp/x]
import { spawn, execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, rmSync } from 'node:fs';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); const n = process.argv[i + 1];
    if (!n || n.startsWith('--')) args[k] = true; else { args[k] = n; i++; } }
}
const PORT = 9800 + (Number(args.port) || 0);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const TILEDIR = args.tiles || `/tmp/tiles-${PORT}`;
rmSync(TILEDIR, { recursive: true, force: true });
mkdirSync(TILEDIR, { recursive: true });

const chrome = spawn(CHROME, ['--headless=new', '--hide-scrollbars', '--mute-audio',
  '--use-gl=swiftshader', '--enable-unsafe-swiftshader',
  '--run-all-compositor-stages-before-draw', '--disable-threaded-animation',
  '--disable-threaded-scrolling', '--disable-checker-imaging', '--force-color-profile=srgb',
  '--no-first-run', `--remote-debugging-port=${PORT}`,
  `--user-data-dir=/tmp/cdp-fp-${PORT}`, 'about:blank'], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));
async function targetWs() { for (let i = 0; i < 60; i++) { try {
  const l = await fetch(`http://127.0.0.1:${PORT}/json/list`).then(r => r.json());
  const p = l.find(t => t.type === 'page'); if (p) return p.webSocketDebuggerUrl; } catch {} await sleep(250); }
  throw new Error('no chrome'); }

const ws = new WebSocket(await targetWs());
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id = 0; const pending = new Map(); const events = [];
ws.addEventListener('message', e => { const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) { const { resolve, reject } = pending.get(m.id); pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result); } else if (m.method) events.push(m.method); });
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; pending.set(i, { resolve: res, reject: rej }); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = expr => send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }).then(r => r.result?.value);

await send('Page.enable'); await send('Runtime.enable');
const W = Number(args.w) || 1440;
const H = Number(args.h) || 900;
const mobile = !!args.mobile;
await send('Emulation.setDeviceMetricsOverride', { width: W, height: H, deviceScaleFactor: 1, mobile, screenWidth: W, screenHeight: H });
if (mobile) {
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await send('Emulation.setUserAgentOverride', { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1' });
}

await send('Page.navigate', { url: args.url });
for (let i = 0; i < 80 && !events.includes('Page.loadEventFired'); i++) await sleep(150);
await sleep(1400);

// Warm every lazy image, then return to the top.
await evaluate(`(async () => {
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  const h = document.documentElement.scrollHeight;
  for (let y = 0; y < h; y += 350) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 800));
  await (document.fonts ? document.fonts.ready : Promise.resolve());
})()`);

if (!args['keep-popup']) {
  await evaluate(`(() => {
    document.querySelectorAll('.sqs-popup-overlay, .sqs-popup-overlay-container').forEach(e => e.remove());
    document.documentElement.style.overflow = ''; document.body.style.overflow = '';
  })()`);
  await sleep(400);
}

const total = await evaluate('document.documentElement.scrollHeight');

// Fixed/sticky elements would repeat in every tile. Hide them for tiles after the first.
const hideFixed = `(() => {
  window.__hidden = [...document.querySelectorAll('body *')].filter(e => {
    const p = getComputedStyle(e).position;
    return (p === 'fixed' || p === 'sticky') && e.getBoundingClientRect().height > 0;
  });
  window.__hidden.forEach(e => { e.dataset.__vis = e.style.visibility || ''; e.style.visibility = 'hidden'; });
  return window.__hidden.length;
})()`;
const showFixed = `(() => { (window.__hidden||[]).forEach(e => { e.style.visibility = e.dataset.__vis || ''; }); return true; })()`;

const tiles = [];
let idx = 0;
for (let y = 0; y < total; y += H) {
  const top = Math.min(y, Math.max(0, total - H));
  await evaluate(`window.scrollTo(0, ${top})`);
  await sleep(260);
  if (idx > 0) { await evaluate(hideFixed); await sleep(120); }
  const shot = await send('Page.captureScreenshot', { format: 'png' });
  if (idx > 0) { await evaluate(showFixed); }
  const file = `${TILEDIR}/tile_${String(idx).padStart(3, '0')}.png`;
  writeFileSync(file, Buffer.from(shot.data, 'base64'));
  tiles.push({ file, y: top, h: H });
  idx++;
  if (top + H >= total) break;
}

const manifest = `${TILEDIR}/manifest.json`;
writeFileSync(manifest, JSON.stringify({ width: W, total, tiles }));
ws.close(); chrome.kill();

const here = new URL('.', import.meta.url).pathname;
const out = execFileSync('python3', [`${here}stitch.py`, args.out, manifest]).toString().trim();
console.log(out);
process.exit(0);
