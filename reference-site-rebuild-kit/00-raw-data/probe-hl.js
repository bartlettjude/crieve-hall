(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const s=document.querySelector('.sqsrte-text-highlight');
  if(!s) return 'NONE';
  const c=getComputedStyle(s), before=getComputedStyle(s,'::before'), after=getComputedStyle(s,'::after');
  const r=s.getBoundingClientRect();
  return {
    text:s.textContent.trim().slice(0,20),
    tag:s.tagName, rect:`${Math.round(r.width)}x${Math.round(r.height)}`,
    bg:hex(c.backgroundColor), bgImage:c.backgroundImage.slice(0,90), bgSize:c.backgroundSize,
    bgPosition:c.backgroundPosition, bgRepeat:c.backgroundRepeat, padding:c.padding, display:c.display,
    boxDecoration:c.boxDecorationBreak,
    beforeContent:before.content, beforeBg:hex(before.backgroundColor), beforeH:before.height, beforeW:before.width,
    beforeBottom:before.bottom, beforeZ:before.zIndex, beforePos:before.position,
    afterContent:after.content, afterBg:hex(after.backgroundColor),
    attrs:[...s.attributes].map(a=>`${a.name}=${a.value.slice(0,40)}`),
    parentFS:getComputedStyle(s.parentElement).fontSize,
  };
})()
