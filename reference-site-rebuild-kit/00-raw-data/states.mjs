// Force :hover / :focus / :active via CDP and diff computed styles against the base state.
// This is ground truth for interaction states — far more reliable than eyeballing screenshots.
import { spawn } from 'node:child_process';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); const n = process.argv[i + 1];
    if (!n || n.startsWith('--')) args[k] = true; else { args[k] = n; i++; } }
}
const PORT = 9700 + (Number(args.port) || 0);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const chrome = spawn(CHROME, ['--headless=new','--hide-scrollbars','--mute-audio','--use-gl=swiftshader',
  '--enable-unsafe-swiftshader','--no-first-run',`--remote-debugging-port=${PORT}`,
  `--user-data-dir=/tmp/cdp-st-${PORT}`,'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function targetWs(){ for(let i=0;i<60;i++){ try{ const l=await fetch(`http://127.0.0.1:${PORT}/json/list`).then(r=>r.json());
  const p=l.find(t=>t.type==='page'); if(p) return p.webSocketDebuggerUrl;}catch{} await sleep(250);} throw new Error('no chrome'); }
const ws = new WebSocket(await targetWs());
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id=0; const pending=new Map(); const events=[];
ws.addEventListener('message', e=>{ const m=JSON.parse(e.data);
  if(m.id&&pending.has(m.id)){ const{resolve,reject}=pending.get(m.id); pending.delete(m.id);
    m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result);} else if(m.method) events.push(m.method); });
const send=(method,params={})=>new Promise((res,rej)=>{const i=++id;pending.set(i,{resolve:res,reject:rej});ws.send(JSON.stringify({id:i,method,params}));});

await send('Page.enable'); await send('DOM.enable'); await send('CSS.enable');
const W = Number(args.w)||1440;
await send('Emulation.setDeviceMetricsOverride',{width:W,height:900,deviceScaleFactor:1,mobile:false,screenWidth:W,screenHeight:900});
await send('Page.navigate',{url:args.url});
for(let i=0;i<80&&!events.includes('Page.loadEventFired');i++) await sleep(150);
await sleep(2500);

const PROPS = ['background-color','color','border-color','border-width','border-style','border-radius',
  'opacity','transform','box-shadow','text-decoration-line','text-decoration-color','outline-color',
  'outline-width','outline-style','transition-property','transition-duration','transition-timing-function','filter'];

const { root } = await send('DOM.getDocument', { depth: -1 });
async function styleOf(nodeId) {
  const { computedStyle } = await send('CSS.getComputedStyleForNode', { nodeId });
  const map = {};
  for (const p of computedStyle) if (PROPS.includes(p.name)) map[p.name] = p.value;
  return map;
}
const diff = (a, b) => Object.fromEntries(Object.keys(b).filter(k => a[k] !== b[k]).map(k => [k, `${a[k]}  →  ${b[k]}`]));

const selectors = JSON.parse(args.selectors);
const out = {};
for (const [label, sel] of Object.entries(selectors)) {
  let nodeId;
  try { ({ nodeId } = await send('DOM.querySelector', { nodeId: root.nodeId, selector: sel })); } catch { nodeId = 0; }
  if (!nodeId) { out[label] = { selector: sel, MISSING: true }; continue; }
  const base = await styleOf(nodeId);
  const res = { selector: sel, base };
  for (const pseudo of ['hover', 'focus', 'active', 'focus-visible']) {
    await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [pseudo] });
    await sleep(120);
    const d = diff(base, await styleOf(nodeId));
    if (Object.keys(d).length) res[pseudo] = d;
    await send('CSS.forcePseudoState', { nodeId, forcedPseudoClasses: [] });
  }
  if (!res.hover && !res.focus && !res.active && !res['focus-visible']) res.NOTE = 'no state change on any pseudo-class';
  out[label] = res;
}
console.log(JSON.stringify(out, null, 2));
ws.close(); chrome.kill(); process.exit(0);
