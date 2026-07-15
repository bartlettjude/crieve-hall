(() => {
  const a = document.querySelector('.header-nav-item--active a');
  const n = document.querySelector('.header-nav-item--collection:not(.header-nav-item--active) a');
  const g = e => e ? (c=>({text:e.textContent.trim(), td:c.textDecorationLine, tdColor:c.textDecorationColor,
    tut:c.textUnderlineOffset, thick:c.textDecorationThickness, color:c.color, fw:c.fontWeight}))(getComputedStyle(e)) : 'MISSING';
  return { active: g(a), inactive: g(n) };
})()
