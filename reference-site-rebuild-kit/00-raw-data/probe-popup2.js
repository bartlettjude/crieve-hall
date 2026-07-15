(async () => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  await new Promise(r=>setTimeout(r,8000));
  const ov=document.querySelector('.sqs-popup-overlay');
  if(!ov) return 'NO POPUP';
  // walk down from overlay, report every element with a non-transparent bg or a size
  const rows=[];
  const walk=(e,d)=>{ if(d>6) return; const c=getComputedStyle(e); const r=e.getBoundingClientRect();
    if(r.width>0&&r.height>0) rows.push({d, el:`${e.tagName}.${e.className.toString().replace(/\s+/g,'.').slice(0,42)}`,
      size:`${Math.round(r.width)}x${Math.round(r.height)}`, bg:hex(c.backgroundColor), pos:c.position,
      radius:c.borderRadius, pad:c.padding, shadow:c.boxShadow.slice(0,40), z:c.zIndex});
    [...e.children].forEach(k=>walk(k,d+1)); };
  walk(ov,0);
  const closeBtn=ov.querySelector('.sqs-popup-overlay-close');
  const cb=closeBtn&&getComputedStyle(closeBtn);
  const cr=closeBtn&&closeBtn.getBoundingClientRect();
  return {rows: rows.slice(0,16), close: closeBtn?{size:`${Math.round(cr.width)}x${Math.round(cr.height)}`,
    top:Math.round(cr.top), right:Math.round(1440-cr.right), color:hex(cb.color), bg:hex(cb.backgroundColor)}:null};
})()
