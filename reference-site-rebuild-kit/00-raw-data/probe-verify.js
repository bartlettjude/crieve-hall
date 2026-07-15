(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  const h3=document.querySelector('h3');
  const out={path:location.pathname};
  if(h3) out.h3={text:h3.textContent.trim().slice(0,40), color:hex(getComputedStyle(h3).color), fs:getComputedStyle(h3).fontSize};
  // overlap check: does any <p> box intersect an <img> box?
  const ps=[...document.querySelectorAll('p')].filter(e=>e.getBoundingClientRect().height);
  const imgs=[...document.images].filter(i=>i.getBoundingClientRect().width>300);
  const hits=[];
  for(const p of ps){ const a=p.getBoundingClientRect();
    for(const im of imgs){ const b=im.getBoundingClientRect();
      const ox=Math.min(a.right,b.right)-Math.max(a.left,b.left);
      const oy=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
      if(ox>20&&oy>4) hits.push({text:p.textContent.trim().slice(-40), overlapPx:Math.round(oy),
        img:decodeURIComponent(im.src.split('?')[0].split('/').pop()).slice(0,40)});
    }}
  out.textOverImage=hits;
  return out;
})()
