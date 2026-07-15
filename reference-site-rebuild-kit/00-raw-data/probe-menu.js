(async () => {
  document.querySelectorAll('.sqs-popup-overlay, .sqs-popup-overlay-container').forEach(e=>e.remove());
  const btn = document.querySelector('.header-burger-btn');
  btn.click();
  await new Promise(r=>setTimeout(r,1500));
  const menu = document.querySelector('.header-menu');
  const cs = menu ? getComputedStyle(menu) : null;
  const items = [...document.querySelectorAll('.header-menu-nav-item a')];
  const first = items[0] ? getComputedStyle(items[0]) : null;
  return {
    bodyCls: document.body.className,
    headerCls: document.querySelector('#header, .header')?.className,
    menuOpacity: cs?.opacity, menuVis: cs?.visibility, menuDisplay: cs?.display,
    menuBg: cs?.backgroundColor, menuTransform: cs?.transform, menuZ: cs?.zIndex,
    itemCount: items.length,
    itemTexts: items.map(a=>a.textContent.trim()),
    firstItem: first && { opacity: first.opacity, font: first.fontFamily, size: first.fontSize, weight: first.fontWeight, color: first.color, transform: first.transform, tt: first.textTransform, ls: first.letterSpacing },
  };
})()
