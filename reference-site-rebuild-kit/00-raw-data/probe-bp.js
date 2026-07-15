(() => {
  const fe=document.querySelector('.fluid-engine');
  const cols=fe?getComputedStyle(fe).gridTemplateColumns.split(' ').length:null;
  const vis=e=>e&&e.getBoundingClientRect().width>0;
  return { w:innerWidth, gridTracks:cols,
    desktopNavVisible: vis(document.querySelector('.header-display-desktop')),
    burgerVisible: vis(document.querySelector('.header-burger-btn')),
    logoH: Math.round(document.querySelector('.header-title-logo img')?.getBoundingClientRect().height||0),
    headerH: Math.round(document.querySelector('.header')?.getBoundingClientRect().height||0) };
})()
