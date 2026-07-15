(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const h3=document.querySelector('h3');
  return {outerHTML:h3.outerHTML.replace(/\s+/g,' ').slice(0,320),
    h3Color:hex(getComputedStyle(h3).color),
    children:[...h3.querySelectorAll('*')].map(e=>({tag:e.tagName, cls:e.className,
      color:hex(getComputedStyle(e).color), style:e.getAttribute('style')}))};
})()
