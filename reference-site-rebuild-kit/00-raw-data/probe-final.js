(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const icons=[...document.querySelectorAll('.header-actions .icon')].filter(e=>e.getBoundingClientRect().width);
  const i0=icons[0], c0=i0&&getComputedStyle(i0), r0=i0&&i0.getBoundingClientRect();
  const cart=document.querySelector('.header-actions-action--cart a');
  const cc=cart&&getComputedStyle(cart), cr=cart&&cart.getBoundingClientRect();
  const btns=[...document.querySelectorAll('.sqs-block-button-element')].map(b=>{
    const c=getComputedStyle(b), r=b.getBoundingClientRect();
    return {text:b.textContent.trim().slice(0,32), cls:[...b.classList].join(' '),
      size:`${Math.round(r.width)}x${Math.round(r.height)}`, bg:hex(c.backgroundColor), color:hex(c.color),
      pad:c.padding, radius:c.borderRadius, fs:c.fontSize, fw:c.fontWeight, ls:c.letterSpacing, lh:c.lineHeight,
      border:c.borderWidth+' '+c.borderStyle};
  });
  const fonts=[...document.fonts].map(f=>`${f.family}/${f.weight}/${f.style}/${f.status}`);
  return {
    headerIcon: i0&&{size:`${Math.round(r0.width)}x${Math.round(r0.height)}`, radius:c0.borderRadius,
      shadow:c0.boxShadow, color:hex(c0.color), pad:c0.padding, marginLeft:c0.marginLeft},
    headerIconCount: icons.length,
    cart: cart&&{size:`${Math.round(cr.width)}x${Math.round(cr.height)}`, radius:cc.borderRadius,
      shadow:cc.boxShadow, pad:cc.padding, color:hex(cc.color), fs:cc.fontSize},
    buttons: btns,
    favicon: document.querySelector('link[rel*=icon]')?.href,
    fonts: [...new Set(fonts)],
    lang: document.documentElement.lang,
    gtag: !!window.gtag || !!window.dataLayer,
  };
})()
