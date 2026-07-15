(async () => {
  await new Promise(r=>setTimeout(r,1500));
  const nav=performance.getEntriesByType('navigation')[0];
  const res=performance.getEntriesByType('resource');
  const byType={};
  let total=0;
  for(const r of res){
    const t=r.initiatorType||'other';
    const s=r.transferSize||r.encodedBodySize||0;
    byType[t]=byType[t]||{n:0,bytes:0};
    byType[t].n++; byType[t].bytes+=s; total+=s;
  }
  const heavy=res.filter(r=>(r.transferSize||0)>60000)
    .sort((a,b)=>b.transferSize-a.transferSize).slice(0,8)
    .map(r=>({kb:Math.round(r.transferSize/1024), file:r.name.split('?')[0].split('/').pop().slice(0,48)}));
  const paints=performance.getEntriesByType('paint').map(p=>({name:p.name, ms:Math.round(p.startTime)}));
  const thirdParty=[...new Set(res.map(r=>{try{return new URL(r.name).host}catch{return null}}).filter(Boolean))];
  return {
    requests: res.length,
    totalTransferKB: Math.round(total/1024),
    byType: Object.fromEntries(Object.entries(byType).map(([k,v])=>[k,`${v.n} req / ${Math.round(v.bytes/1024)} KB`])),
    heaviest: heavy,
    paints,
    domContentLoadedMs: Math.round(nav.domContentLoadedEventEnd),
    loadMs: Math.round(nav.loadEventEnd),
    hosts: thirdParty,
  };
})()
