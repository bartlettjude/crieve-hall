(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const h2=[...document.querySelectorAll('.list-item-content__title')][0];
  const c=getComputedStyle(h2);
  const sec=h2.closest('section');
  const sc=getComputedStyle(sec);
  const vars={};
  for(const v of ['--list-item-content-title-font-font-size-value','--list-item-content-title-font-font-size',
    '--list-item-content-description-font-font-size','--heading-2-size-value']) {
    const x=sc.getPropertyValue(v).trim(); if(x) vars[v]=x;
  }
  const slides=[...document.querySelectorAll('.slides .slide')];
  const arrows=[...document.querySelectorAll('.slideshow-control-btn, [class*=arrow], .user-items-list-banner-slideshow__arrow-button')];
  const arrow=arrows[0]&&getComputedStyle(arrows[0]);
  const desc=document.querySelector('.list-item-content__description');
  return {
    titleSize:c.fontSize, titleLh:c.lineHeight,
    vars,
    slideCount:slides.length,
    slideTexts:slides.map(s=>s.querySelector('.list-item-content__title')?.textContent.trim().slice(0,40)),
    authors:[...document.querySelectorAll('.list-item-content__description')].map(d=>d.textContent.trim().slice(0,24)),
    descStyle: desc && {size:getComputedStyle(desc).fontSize, family:getComputedStyle(desc).fontFamily.split(',')[0], color:hex(getComputedStyle(desc).color)},
    arrowCount:arrows.length,
    arrowClass:arrows[0]?.className,
    arrowStyle: arrow && {w:arrows[0].getBoundingClientRect().width, h:arrows[0].getBoundingClientRect().height,
      bg:hex(arrow.backgroundColor), radius:arrow.borderRadius, color:hex(arrow.color), opacity:arrow.opacity},
    autoplay: !!document.querySelector('[data-autoplay="true"], [data-slideshow-autoplay]'),
  };
})()
