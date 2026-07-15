(() => {
  const out=[];
  document.querySelectorAll('.sqsrte-scaled-text').forEach(w=>{
    const wc=getComputedStyle(w), wr=w.getBoundingClientRect();
    const h=w.querySelector('h1,h2,h3,h4');
    const hc=h&&getComputedStyle(h); const hr=h&&h.getBoundingClientRect();
    out.push({
      wrapperRect:`${Math.round(wr.width)}x${Math.round(wr.height)}`,
      wrapperTransform:wc.transform, wrapperZoom:wc.zoom, wrapperFontSize:wc.fontSize,
      scaleFactorVar:wc.getPropertyValue('--scale-factor')||wc.getPropertyValue('--sqsrte-scaled-text-scale')||'(none)',
      allVars: (()=>{const o={};for(const p of ['--scale-factor','--sqsrte-scale','--scaled-text-scale']) {const v=wc.getPropertyValue(p); if(v)o[p]=v;} return o;})(),
      headingTag:h?.tagName, headingFontSize:hc?.fontSize, headingRect:hr?`${Math.round(hr.width)}x${Math.round(hr.height)}`:null,
      headingTransform:hc?.transform, headingZoom:hc?.zoom,
      text:h?.textContent.trim().slice(0,24),
      inlineStyle:w.getAttribute('style'),
      parentInline:w.parentElement?.getAttribute('style'),
    });
  });
  return out;
})()
