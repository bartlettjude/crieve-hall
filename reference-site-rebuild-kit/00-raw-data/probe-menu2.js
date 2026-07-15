(async () => {
  document.querySelectorAll('.sqs-popup-overlay, .sqs-popup-overlay-container').forEach(e=>e.remove());
  document.querySelector('.header-burger-btn').click();
  await new Promise(r=>setTimeout(r,1600));
  const rect = e => { if(!e) return null; const r=e.getBoundingClientRect();
    return {t:Math.round(r.top),l:Math.round(r.left),w:Math.round(r.width),h:Math.round(r.height)}; };
  const info = sel => { const e=document.querySelector(sel); if(!e) return 'MISSING';
    const c=getComputedStyle(e); return {rect:rect(e), pos:c.position, op:c.opacity, vis:c.visibility, disp:c.display,
      bg:c.backgroundColor, z:c.zIndex, tr:c.transform, clip:c.clipPath, h:c.height, overflow:c.overflow}; };
  const item = document.querySelector('.header-menu-nav-item a');
  return {
    vp:[innerWidth,innerHeight],
    headerMenu: info('.header-menu'),
    menuBg: info('.header-menu-bg'),
    navWrap: info('.header-menu-nav'),
    navFolder: info('.header-menu-nav-folder'),
    firstItemRect: rect(item),
    firstItemColor: item && getComputedStyle(item).color,
    burger: info('.header-burger'),
    announce: info('.sqs-announcement-bar'),
    announceText: document.querySelector('.sqs-announcement-bar-text')?.textContent.trim().slice(0,30),
  };
})()
