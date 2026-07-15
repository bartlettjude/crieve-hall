(() => {
  const hex=c=>{const m=c.match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const ab=document.querySelector('.sqs-announcement-bar');
  const abt=document.querySelector('.sqs-announcement-bar-text p')||document.querySelector('.sqs-announcement-bar-text');
  const hdr=document.querySelector('.header');
  const before={ abBg:hex(getComputedStyle(ab).backgroundColor), abText:hex(getComputedStyle(abt).color),
    headerBg:hex(getComputedStyle(document.querySelector('.header-announcement-bar-wrapper')||hdr).backgroundColor),
    headerCls:hdr.className };
  document.querySelector('.header-burger-btn').click();
  const after={ abBg:hex(getComputedStyle(ab).backgroundColor), abText:hex(getComputedStyle(abt).color),
    headerCls:document.querySelector('.header').className, bodyOpen:document.body.classList.contains('header--menu-open') };
  return {before, after};
})()
