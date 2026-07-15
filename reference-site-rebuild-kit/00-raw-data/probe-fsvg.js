(() => {
  const f=document.querySelector('#footer-sections');
  const w=f.querySelector('.sqs-svg-icon--wrapper');
  const svg=w.querySelector('svg');
  const uses=[...svg.querySelectorAll('use,path,circle')];
  const cs=getComputedStyle(svg);
  const block=f.querySelector('.sqs-block-socialaccountlinks-v2, [class*=social]');
  const bc=block&&getComputedStyle(block);
  return {
    wrapperClass:w.className,
    svgFillAttr: svg.getAttribute('fill'),
    svgComputedFill: cs.fill, svgColor: cs.color,
    svgSize:`${svg.getBoundingClientRect().width}x${svg.getBoundingClientRect().height}`,
    children: uses.map(u=>({tag:u.tagName, fill:u.getAttribute('fill'), computedFill:getComputedStyle(u).fill, href:u.getAttribute('href')||u.getAttribute('xlink:href')})),
    blockClass: block?.className?.slice(0,80),
    blockVars: bc?['--si-fill-icon','--si-primary','--si-bg','--si-stroke-icon'].map(v=>`${v}=${bc.getPropertyValue(v)}`):null,
    headerIconWrapperClass: document.querySelector('.header-actions .icon')?.className?.slice(0,70),
  };
})()
