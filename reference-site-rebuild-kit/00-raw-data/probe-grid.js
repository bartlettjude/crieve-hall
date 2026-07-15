(() => {
  const out={};
  const fes=[...document.querySelectorAll('.fluid-engine')];
  out.count=fes.length;
  out.engines=fes.map((fe,i)=>{
    const c=getComputedStyle(fe);
    const cols=c.gridTemplateColumns.split(' ');
    const r=fe.getBoundingClientRect();
    return {i, colCount:cols.length, first3:cols.slice(0,3), mid:cols.slice(12,14), last3:cols.slice(-3),
      gap:c.columnGap, rowGap:c.rowGap, width:Math.round(r.width), left:Math.round(r.left),
      vars:{ gutter:c.getPropertyValue('--grid-gutter'), cellMax:c.getPropertyValue('--cell-max-width'), rowHeight:c.getPropertyValue('--row-height-scaling-factor') }};
  });
  out.siteMaxWidth = getComputedStyle(document.documentElement).getPropertyValue('--sqs-site-max-width');
  out.siteGutter = getComputedStyle(document.documentElement).getPropertyValue('--sqs-site-gutter');
  // measure content block edges inside hero + come-see-us
  const h1=document.querySelector('h1');
  const r=h1.getBoundingClientRect();
  out.h1Box={left:Math.round(r.left), width:Math.round(r.width), right:Math.round(1440-r.right)};
  const heroH2 = document.querySelector('.page-section .sqs-block-html h2, .page-section h2');
  // sage highlight behind "BAGELS"
  const marks=[...document.querySelectorAll('[style*="background"], mark, span[style]')].slice(0,6)
    .map(e=>({tag:e.tagName, text:e.textContent.trim().slice(0,20), style:e.getAttribute('style')?.slice(0,120)}));
  out.inlineStyled=marks;
  return out;
})()
