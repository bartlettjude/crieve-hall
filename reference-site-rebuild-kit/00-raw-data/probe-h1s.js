(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  return [...document.querySelectorAll('h1,h2,h3,h4')].map(e=>{
    const r=e.getBoundingClientRect(); const c=getComputedStyle(e);
    return {tag:e.tagName, text:e.textContent.trim().slice(0,40),
      box:`${Math.round(r.width)}x${Math.round(r.height)}`, top:Math.round(r.top+scrollY),
      fs:c.fontSize, visible:r.width>0&&r.height>0, display:c.display, vis:c.visibility,
      color:hex(c.color), cls:e.className.slice(0,40), parentCls:e.parentElement?.className.slice(0,40)};
  });
})()
