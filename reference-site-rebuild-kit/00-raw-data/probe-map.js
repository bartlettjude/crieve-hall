(() => {
  const maps=[...document.querySelectorAll('.sqs-block-map, iframe[src*=google], .map-block')];
  return maps.map(m=>{const r=m.getBoundingClientRect();
    const inner=m.querySelector('iframe,div');
    return {cls:m.className.slice(0,40), size:`${Math.round(r.width)}x${Math.round(r.height)}`,
      left:Math.round(r.left), top:Math.round(r.top+scrollY),
      innerSize: inner?`${Math.round(inner.getBoundingClientRect().width)}x${Math.round(inner.getBoundingClientRect().height)}`:null};});
})()
