(() => [...document.images].filter(i=>i.getBoundingClientRect().width).map(i=>({
  file: decodeURIComponent((i.currentSrc||i.src).split('?')[0].split('/').pop()),
  url: (i.currentSrc||i.src).split('?')[0],
  srcset: (i.getAttribute('srcset')||'').split(',').map(s=>s.trim().split(' ').pop()).filter(Boolean).join('|') || null,
})))()
