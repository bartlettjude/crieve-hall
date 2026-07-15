(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const sec=[...document.querySelectorAll('section')].find(s=>s.querySelector('.list-item-content__title'));
  const btns=[...sec.querySelectorAll('button, [role=button], .slideshow-control')];
  return btns.map(b=>{const c=getComputedStyle(b); const r=b.getBoundingClientRect();
    return {cls:b.className.toString().slice(0,60), aria:b.getAttribute('aria-label'),
      size:`${Math.round(r.width)}x${Math.round(r.height)}`, bg:hex(c.backgroundColor), radius:c.borderRadius,
      color:hex(c.color), border:c.border, opacity:c.opacity, transition:c.transition.slice(0,60),
      left:Math.round(r.left), top:Math.round(r.top)};});
})()
