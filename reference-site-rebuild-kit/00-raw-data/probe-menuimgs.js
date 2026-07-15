(() => [...document.images].filter(i=>i.getBoundingClientRect().width>300)
  .map(i=>({file:decodeURIComponent(i.src.split('?')[0].split('/').pop()), url:i.src.split('?')[0]})))()
