(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const btns=[...document.querySelectorAll('.sqs-block-button-element')].map(b=>{
    const c=getComputedStyle(b);
    const sec=b.closest('section.page-section');
    const theme=sec?[...sec.classList].filter(x=>/^(white|black|light|dark|bright)/.test(x)).join(' '):'-';
    return {text:b.textContent.trim().slice(0,34), bg:hex(c.backgroundColor), color:hex(c.color), theme};
  });
  const h1=document.querySelector('h1');
  return {path:location.pathname, buttons:btns,
    h1: h1?{text:h1.textContent.trim().slice(0,24), size:getComputedStyle(h1).fontSize, color:hex(getComputedStyle(h1).color)}:null};
})()
