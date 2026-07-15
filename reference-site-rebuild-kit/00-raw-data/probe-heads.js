(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  return [...document.querySelectorAll('h1,h2,h3,h4')].filter(e=>e.getBoundingClientRect().width).map(e=>{
    const c=getComputedStyle(e); const r=e.getBoundingClientRect();
    const block=e.closest('.sqs-block')?.className.match(/sqs-block-(\w+)/)?.[1] || 'n/a';
    return {tag:e.tagName, block, text:e.textContent.trim().slice(0,34),
      size:c.fontSize, lh:c.lineHeight, ratio:(parseFloat(c.lineHeight)/parseFloat(c.fontSize)).toFixed(3),
      weight:c.fontWeight, family:c.fontFamily.replace(/"/g,'').split(',')[0], color:hex(c.color),
      align:c.textAlign, w:Math.round(r.width), mt:c.marginTop, mb:c.marginBottom};
  });
})()
