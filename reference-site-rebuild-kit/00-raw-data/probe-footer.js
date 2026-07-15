(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const f=document.querySelector('#footer-sections');
  const border=f.querySelector('.section-border');
  const wrap=f.querySelector('.content-wrapper');
  const logo=f.querySelector('img');
  const icons=[...f.querySelectorAll('.sqs-svg-icon--wrapper')];
  const ic=icons[0]&&getComputedStyle(icons[0]);
  const ir=icons[0]&&icons[0].getBoundingClientRect();
  const svg=icons[0]?.querySelector('svg');
  const iconRow=icons[0]?.parentElement;
  const fe=f.querySelector('.fluid-engine');
  return {
    height: Math.round(f.getBoundingClientRect().height),
    bg: hex(getComputedStyle(border||f).backgroundColor),
    wrapperPadding: wrap?getComputedStyle(wrap).padding:null,
    logo: logo?{file:decodeURIComponent(logo.src.split('?')[0].split('/').pop()),
      size:`${Math.round(logo.getBoundingClientRect().width)}x${Math.round(logo.getBoundingClientRect().height)}`,
      left:Math.round(logo.getBoundingClientRect().left), natural:`${logo.naturalWidth}x${logo.naturalHeight}`}:null,
    iconCount: icons.length,
    icon: ic?{size:`${Math.round(ir.width)}x${Math.round(ir.height)}`, fill:hex(getComputedStyle(svg).fill||''),
      color:hex(ic.color), bg:hex(ic.backgroundColor), radius:ic.borderRadius, margin:ic.margin, opacity:ic.opacity}:null,
    iconRowDisplay: iconRow?getComputedStyle(iconRow).display:null,
    iconGap: iconRow?getComputedStyle(iconRow).gap:null,
    links:[...f.querySelectorAll('a')].map(a=>a.getAttribute('href')),
    hasText: f.innerText.trim().length,
    gridCols: fe?getComputedStyle(fe).gridTemplateColumns.split(' ').length:null,
  };
})()
