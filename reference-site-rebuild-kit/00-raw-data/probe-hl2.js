(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const s=document.querySelector('.sqsrte-text-highlight');
  const block=s.closest('.sqs-block');
  const svgs=[...block.querySelectorAll('svg')].map(v=>{
    const r=v.getBoundingClientRect(); const cs=getComputedStyle(v);
    const paths=[...v.querySelectorAll('path,rect,polygon')].map(p=>({tag:p.tagName,
      fill:p.getAttribute('fill')||getComputedStyle(p).fill, d:(p.getAttribute('d')||'').slice(0,80)}));
    return {cls:v.getAttribute('class'), rect:`${Math.round(r.width)}x${Math.round(r.height)}`,
      left:Math.round(r.left), top:Math.round(r.top+scrollY), pos:cs.position, z:cs.zIndex,
      viewBox:v.getAttribute('viewBox'), preserve:v.getAttribute('preserveAspectRatio'), paths};
  });
  return {blockHTML: block.innerHTML.replace(/\s+/g,' ').slice(0,700), svgs};
})()
