(async () => {
  document.querySelectorAll('.sqs-popup-overlay, .sqs-popup-overlay-container').forEach(e=>e.remove());
  document.querySelector('.header-burger-btn').click();
  await new Promise(r=>setTimeout(r,1600));
  const at = (x,y) => { const e=document.elementFromPoint(x,y); return e ? `${e.tagName}.${e.className.toString().slice(0,45)}` : 'null'; };
  const a = document.querySelector('.header-menu-nav-item a');
  const chain = [];
  let n = a;
  while (n && n !== document.body) {
    const c = getComputedStyle(n);
    chain.push({ el:`${n.tagName}.${n.className.toString().slice(0,38)}`, op:c.opacity, z:c.zIndex, pos:c.position, vis:c.visibility, color:c.color, fs:c.fontSize });
    n = n.parentElement;
  }
  return { atFirstLink: at(195,250), atMenuMid: at(195,400), chain,
    headerZ: getComputedStyle(document.querySelector('.header')).zIndex,
    headerPos: getComputedStyle(document.querySelector('.header')).position };
})()
