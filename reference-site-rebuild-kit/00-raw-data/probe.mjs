// One-off CDP probe: navigate, run JS, print JSON result. Same plumbing as shot.mjs.
import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';

const args = {};
for (let i = 2; i < process.argv.length; i++) {
  const a = process.argv[i];
  if (a.startsWith('--')) { const k = a.slice(2); const n = process.argv[i + 1];
    if (!n || n.startsWith('--')) args[k] = true; else { args[k] = n; i++; } }
}
const PORT = 9500 + (Number(args.port) || 0);
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const chrome = spawn(CHROME, ['--headless=new','--disable-gpu','--hide-scrollbars','--mute-audio',
  '--no-first-run', `--remote-debugging-port=${PORT}`, `--user-data-dir=/tmp/cdp-probe-${PORT}`, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function targetWs(){ for(let i=0;i<60;i++){ try{ const l=await fetch(`http://127.0.0.1:${PORT}/json/list`).then(r=>r.json());
  const p=l.find(t=>t.type==='page'); if(p) return p.webSocketDebuggerUrl; }catch{} await sleep(250);} throw new Error('no chrome'); }
const ws = new WebSocket(await targetWs());
await new Promise(r => ws.addEventListener('open', r, { once: true }));
let id=0; const pending=new Map(); const events=[];
ws.addEventListener('message', e=>{ const m=JSON.parse(e.data);
  if(m.id&&pending.has(m.id)){ const{resolve,reject}=pending.get(m.id); pending.delete(m.id);
    m.error?reject(new Error(JSON.stringify(m.error))):resolve(m.result); } else if(m.method) events.push(m.method); });
const send=(method,params={})=>new Promise((resolve,reject)=>{ const i=++id; pending.set(i,{resolve,reject}); ws.send(JSON.stringify({id:i,method,params})); });
const evaluate=expr=>send('Runtime.evaluate',{expression:expr,awaitPromise:true,returnByValue:true}).then(r=>{
  if(r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description||'eval error');
  return r.result?.value; });

await send('Page.enable'); await send('Runtime.enable');
const W=Number(args.w)||1440, H=Number(args.h)||900;
await send('Emulation.setDeviceMetricsOverride',{width:W,height:H,deviceScaleFactor:1,mobile:!!args.mobile,screenWidth:W,screenHeight:H});
if(args.mobile){ await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
  await send('Emulation.setUserAgentOverride',{userAgent:'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'}); }
await send('Page.navigate',{url:args.url});
for(let i=0;i<80&&!events.includes('Page.loadEventFired');i++) await sleep(150);
await sleep(Number(args.settle)||1800);
const code = args.file ? readFileSync(args.file,'utf8') : args.js;
const out = await evaluate(code);
console.log(JSON.stringify(out,null,2));
ws.close(); chrome.kill(); process.exit(0);
