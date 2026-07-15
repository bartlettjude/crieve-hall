(() => {
  const g=document.querySelector('.gallery-masonry, .gallery-grid, [data-controller*=Gallery], .sqs-gallery');
  const items=[...document.querySelectorAll('.gallery-masonry-item, .gallery-grid-item, figure')];
  const gc=g&&getComputedStyle(g);
  return {containerClass:g?.className.slice(0,60), display:gc?.display, cols:gc?.gridTemplateColumns,
    gap:gc?.gap, itemCount:items.length,
    itemSizes:items.slice(0,6).map(i=>`${Math.round(i.getBoundingClientRect().width)}x${Math.round(i.getBoundingClientRect().height)}`),
    itemRadius: items[0]?getComputedStyle(items[0]).borderRadius:null,
    wrapperVars: g?['--gallery-gutter','--masonry-columns'].map(v=>`${v}=${gc.getPropertyValue(v)}`):null,
  };
})()
