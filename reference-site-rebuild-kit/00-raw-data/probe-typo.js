(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const pick=(sel,label)=>{const e=[...document.querySelectorAll(sel)].find(x=>x.getBoundingClientRect().width);
    if(!e)return null; const c=getComputedStyle(e);
    return {label, text:(e.textContent||'').trim().slice(0,28), family:c.fontFamily.replace(/"/g,''),
      size:c.fontSize, weight:c.fontWeight, ls:c.letterSpacing, lh:c.lineHeight, tt:c.textTransform, color:hex(c.color)};};
  const root=getComputedStyle(document.documentElement);
  const sizes={};
  ['--heading-1-size','--heading-2-size','--heading-3-size','--heading-4-size','--normal-text-size','--small-text-size','--large-text-size']
    .forEach(v=>{const x=root.getPropertyValue(v).trim(); if(x)sizes[v]=x;});
  return {w:innerWidth, sizes, roles:[
    pick('h1','h1'), pick('h2','h2'), pick('h3','h3'), pick('h4','h4'),
    pick('.sqs-html-content p','body p'),
    pick('.sqs-block-button-element','button'),
    pick('.header-nav-item a','nav link'),
    pick('.header-menu-nav-item a','mobile nav link'),
    pick('.sqs-announcement-bar-text p','announcement'),
    pick('.newsletter-form-header-title','newsletter title'),
    pick('.newsletter-form-field-element','newsletter input'),
  ].filter(Boolean)};
})()
