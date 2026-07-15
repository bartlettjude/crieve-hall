// Minimal CDP screenshot driver: full-page capture + device emulation + pre-capture JS hook.
// usage: node shot.mjs --url U --w 1440 --out f.png [--mobile] [--dsf 2] [--pre 'js'] [--wait ms] [--keep-popup] [--clipH N]
import { spawn } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) {
    const k = a.slice(2);
    const nxt = process.argv[i + 1];
    if (!nxt || nxt.startsWith('--')) args[k] = true;
    else { args[k] = nxt; i++; }
  }
}
const PORT = 9333 + (Number(args.port) || 0);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

const chrome = spawn(CHROME, [
  '--headless=new', '--hide-scrollbars', '--mute-audio',
  '--use-gl=swiftshader', '--enable-unsafe-swiftshader',
  '--run-all-compositor-stages-before-draw', '--disable-threaded-animation',
  '--disable-threaded-scrolling', '--disable-checker-imaging',
  '--force-color-profile=srgb',
  '--no-first-run', '--no-default-browser-check',
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=/tmp/cdp-prof-${PORT}`,
  'about:blank',
], { stdio: 'ignore' });

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function targetWs() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await fetch(`http://127.0.0.1:${PORT}/json/list`).then(r => r.json());
      const page = list.find(t => t.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error('chrome did not come up');
}

const ws = new WebSocket(await targetWs());
await new Promise(r => ws.addEventListener('open', r, { once: true }));

let id = 0;
const pending = new Map();
const events = [];
ws.addEventListener('message', e => {
  const m = JSON.parse(e.data);
  if (m.id && pending.has(m.id)) {
    const { resolve, reject } = pending.get(m.id);
    pending.delete(m.id);
    m.error ? reject(new Error(JSON.stringify(m.error))) : resolve(m.result);
  } else if (m.method) events.push(m.method);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const i = ++id;
  pending.set(i, { resolve, reject });
  ws.send(JSON.stringify({ id: i, method, params }));
});
const evaluate = expr => send('Runtime.evaluate', {
  expression: expr, awaitPromise: true, returnByValue: true,
}).then(r => r.result?.value);

await send('Page.enable');
await send('Runtime.enable');

const W = Number(args.w) || 1440;
const H = Number(args.h) || 900;
const dsf = Number(args.dsf) || 2;
const mobile = !!args.mobile;

await send('Emulation.setDeviceMetricsOverride', {
  width: W, height: H, deviceScaleFactor: dsf, mobile,
  screenWidth: W, screenHeight: H,
});
if (mobile) {
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  await send('Emulation.setUserAgentOverride', {
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
  });
}

await send('Page.navigate', { url: args.url });
for (let i = 0; i < 80 && !events.includes('Page.loadEventFired'); i++) await sleep(150);
await sleep(1200);

// Scroll the whole document to force Squarespace lazy-loaders, then return to top.
await evaluate(`(async () => {
  document.querySelectorAll('img').forEach(i => { i.loading = 'eager'; });
  const h = document.documentElement.scrollHeight;
  for (let y = 0; y < h; y += 400) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 90)); }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 700));
  await (document.fonts ? document.fonts.ready : Promise.resolve());
  return document.documentElement.scrollHeight;
})()`);

if (!args['keep-popup']) {
  await evaluate(`(() => {
    const kill = ['.sqs-popup-overlay','.sqs-popup-overlay-container','#sqs-popup-overlay',
                  '.sqs-announcement-bar-close','.pdp-popup','[data-test="popup-overlay"]'];
    let n = 0;
    document.querySelectorAll('.sqs-popup-overlay, .sqs-popup-overlay-container').forEach(e => { e.remove(); n++; });
    document.documentElement.style.overflow = ''; document.body.style.overflow = '';
    document.body.classList.remove('sqs-popup-overlay-visible','popup-overlay-visible');
    return n;
  })()`);
  await sleep(400);
}

if (args.pre) { await evaluate(args.pre); await sleep(Number(args.wait) || 600); }
else if (args.wait) await sleep(Number(args.wait));

// Real mouse hover: move the pointer to the element's centre so :hover / transitions fire.
if (args.hover) {
  const box = await evaluate(`(() => {
    const e = document.querySelector(${JSON.stringify(args.hover)});
    if (!e) return null;
    e.scrollIntoView({ block: 'center' });
    const r = e.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
  })()`);
  if (!box) { console.error(`hover target not found: ${args.hover}`); }
  else {
    await sleep(300);
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: box.x, y: box.y, buttons: 0 });
    await sleep(Number(args.hoverWait) || 900); // let transitions settle
  }
}

const metrics = await send('Page.getLayoutMetrics');
const cs = metrics.cssContentSize || metrics.contentSize;
const fullH = args.clipH ? Number(args.clipH) : Math.min(Math.ceil(cs.height), 30000);

// --clipTo <selector> crops to that element's page box (padded), for tight state shots.
let clipY = Number(args.clipY) || 0;
let clipH = fullH;
if (args.clipTo) {
  const b = await evaluate(`(() => {
    const e = document.querySelector(${JSON.stringify(args.clipTo)});
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { top: r.top + scrollY, height: r.height };
  })()`);
  if (b) {
    const pad = Number(args.pad) || 24;
    clipY = Math.max(0, Math.round(b.top - pad));
    clipH = Math.min(Math.round(b.height + pad * 2), Math.ceil(cs.height) - clipY);
  }
} else if (args.clipH) clipH = Number(args.clipH);

// Full-page capture: grow the *emulated viewport* to the document height, let the page settle,
// then take a plain viewport grab.
//
// We do NOT use captureBeyondViewport. It rasterises Squarespace's JS-sized `.sqsrte-scaled-text`
// blocks at the wrong font-size and silently drops lazy <img> content (verified against a real
// browser on /menu). Resizing the viewport keeps layout, JS and paint in agreement.
let shot;
if (args.viewport) {
  shot = await send('Page.captureScreenshot', { format: 'png' });
} else {
  await send('Emulation.setDeviceMetricsOverride', {
    width: W, height: clipH, deviceScaleFactor: dsf, mobile,
    screenWidth: W, screenHeight: clipH,
  });
  await sleep(900);                       // let resize handlers + lazy loaders re-run
  await evaluate('window.scrollTo(0, 0)');
  await sleep(400);
  shot = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { x: 0, y: clipY, width: W, height: clipH, scale: 1 },
  });
}
writeFileSync(args.out, Buffer.from(shot.data, 'base64'));
console.log(`${args.out}  ${W}x${args.viewport ? H : clipH}  (dsf=${dsf}${mobile ? ', mobile' : ''})`);

ws.close();
chrome.kill();
process.exit(0);
