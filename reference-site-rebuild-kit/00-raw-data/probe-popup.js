(async () => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  await new Promise(r=>setTimeout(r,8000));
  const ov=document.querySelector('.sqs-popup-overlay');
  if(!ov) return 'NO POPUP';
  const g=(sel)=>{const e=ov.querySelector(sel); if(!e)return null; const c=getComputedStyle(e); const r=e.getBoundingClientRect();
    return {size:`${Math.round(r.width)}x${Math.round(r.height)}`, bg:hex(c.backgroundColor), color:hex(c.color),
      font:c.fontFamily.replace(/"/g,'').split(',')[0], fs:c.fontSize, fw:c.fontWeight, lh:c.lineHeight,
      radius:c.borderRadius, pad:c.padding, ls:c.letterSpacing, tt:c.textTransform, shadow:c.boxShadow.slice(0,50)};};
  const oc=getComputedStyle(ov);
  return {
    overlay:{bg:hex(oc.backgroundColor), z:oc.zIndex, backdrop:oc.backdropFilter},
    scrim: (()=>{const s=ov.querySelector('.sqs-popup-overlay-bg, [class*=overlay-bg]'); return s?{bg:hex(getComputedStyle(s).backgroundColor), opacity:getComputedStyle(s).opacity}:null;})(),
    modal: g('.sqs-popup-overlay-content, .popup-overlay-content, [class*=overlay-content]'),
    title: g('h1,h2,.sqs-popup-overlay-text h1'),
    body: g('p'),
    input: g('input[type=email], input'),
    button: g('button, .sqs-system-button, input[type=submit]'),
    close: g('.sqs-popup-overlay-close, [class*=close]'),
    buttonText: ov.querySelector('button, input[type=submit]')?.textContent?.trim(),
    titleText: ov.querySelector('h1,h2')?.textContent?.trim(),
    bodyText: ov.querySelector('p')?.textContent?.trim(),
  };
})()
