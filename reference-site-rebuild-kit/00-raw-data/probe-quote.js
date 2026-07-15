(() => {
  const h2=[...document.querySelectorAll('h2')].find(e=>e.textContent.includes('INCREDIBLE'));
  const chain=[]; let n=h2;
  while(n && n!==document.documentElement){
    const c=getComputedStyle(n);
    const v2=c.getPropertyValue('--heading-2-size-value').trim();
    const s2=c.getPropertyValue('--heading-2-size').trim();
    chain.push({el:`${n.tagName}.${(n.className||'').toString().slice(0,40)}`,
      hv2:v2||'-', h2size:s2||'-', fs:c.fontSize});
    n=n.parentElement;
  }
  // what does the element's own style attr / matched inline css say
  return {chain: chain.slice(0,8),
    inlineStyle: h2.getAttribute('style'),
    parentBlockClass: h2.closest('[class*=sqs-block]')?.className,
    sectionInline: h2.closest('section')?.getAttribute('style')?.slice(0,200),
    sectionId: h2.closest('section')?.getAttribute('data-section-id')};
})()
