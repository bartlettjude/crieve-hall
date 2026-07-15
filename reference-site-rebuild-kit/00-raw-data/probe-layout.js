(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  // who actually has max-width ~1115?
  const maxW = [...document.querySelectorAll('*')].filter(e=>{
    const m=getComputedStyle(e).maxWidth; return m!=='none' && parseFloat(m)>500;
  }).slice(0,10).map(e=>({el:`${e.tagName}.${e.className.toString().slice(0,45)}`, maxW:getComputedStyle(e).maxWidth,
      w:Math.round(e.getBoundingClientRect().width)}));

  // header vertical structure
  const chain=[];
  let n=document.querySelector('.header-title-logo');
  while(n && n!==document.body){ const c=getComputedStyle(n);
    chain.push({el:`${n.tagName}.${n.className.toString().slice(0,42)}`, h:Math.round(n.getBoundingClientRect().height),
      pad:`${c.paddingTop}/${c.paddingBottom}`, bg:hex(c.backgroundColor)}); n=n.parentElement; }

  // first section internals
  const s0=document.querySelectorAll('section.page-section')[0];
  const kids=[...s0.children].map(k=>{const c=getComputedStyle(k);
    return {el:`${k.tagName}.${k.className.toString().slice(0,45)}`, h:Math.round(k.getBoundingClientRect().height), bg:hex(c.backgroundColor), pos:c.position};});
  const s2=document.querySelectorAll('section.page-section')[2];
  const s2kids=[...s2.children].map(k=>{const c=getComputedStyle(k);
    return {el:`${k.tagName}.${k.className.toString().slice(0,45)}`, h:Math.round(k.getBoundingClientRect().height), bg:hex(c.backgroundColor)};});
  const s4=document.querySelectorAll('section.page-section')[4];
  const s4kids=[...s4.children].map(k=>{const c=getComputedStyle(k);
    return {el:`${k.tagName}.${k.className.toString().slice(0,45)}`, h:Math.round(k.getBoundingClientRect().height), bg:hex(c.backgroundColor)};});
  const fe=document.querySelector('.fluid-engine');
  const feC = fe && getComputedStyle(fe);
  return {maxW, headerChain:chain, section0Kids:kids, section2Kids:s2kids, section4Kids:s4kids,
    fluidEngine: fe && {cols:feC.gridTemplateColumns.split(' ').length, gap:feC.gap, rowGap:feC.rowGap, w:Math.round(fe.getBoundingClientRect().width),
      padding:`${feC.paddingTop} ${feC.paddingRight} ${feC.paddingBottom} ${feC.paddingLeft}`}};
})()
