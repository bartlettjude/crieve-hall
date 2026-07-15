(() => {
  const s=[...document.querySelectorAll('section.page-section')];
  const pt=i=>getComputedStyle(s[i].querySelector(':scope > .content-wrapper')).paddingTop;
  const vmax=Math.max(innerWidth,innerHeight), vmin=Math.min(innerWidth,innerHeight);
  const med=parseFloat(pt(4)), small=parseFloat(pt(6));
  return {vp:`${innerWidth}x${innerHeight}`, vmax, vmin,
    medium:pt(4), small:pt(6),
    medium_as_vmax:(med/vmax*100).toFixed(3)+'vmax',
    medium_as_vw:(med/innerWidth*100).toFixed(3)+'vw',
    small_as_vmax:(small/vmax*100).toFixed(3)+'vmax'};
})()
