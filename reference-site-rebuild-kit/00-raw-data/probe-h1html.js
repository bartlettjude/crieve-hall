(() => {
  const h=document.querySelector('h1');
  const r=h.getBoundingClientRect();
  // measure the actual text node width with a Range
  const range=document.createRange(); range.selectNodeContents(h);
  const rr=range.getBoundingClientRect();
  const spans=[...h.querySelectorAll('*')].map(s=>({tag:s.tagName, style:s.getAttribute('style'),
     fs:getComputedStyle(s).fontSize, cls:s.className}));
  return {
    outerHTML: h.outerHTML.slice(0,400),
    hRect:{x:Math.round(r.left),y:Math.round(r.top),w:Math.round(r.width),h:Math.round(r.height)},
    textRangeRect:{x:Math.round(rr.left),y:Math.round(rr.top),w:Math.round(rr.width),h:Math.round(rr.height)},
    hFontSize:getComputedStyle(h).fontSize,
    hFontFamily:getComputedStyle(h).fontFamily,
    children: spans,
    wrapperOuter: h.parentElement.outerHTML.slice(0,300),
  };
})()
