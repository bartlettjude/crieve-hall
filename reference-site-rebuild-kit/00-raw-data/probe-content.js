(() => {
  const clean=s=>(s||'').replace(/\s+/g,' ').trim();
  const main=document.querySelector('#page, main') || document.body;
  const nodes=[...main.querySelectorAll('h1,h2,h3,h4,p,li,.sqs-block-button-element,figcaption,label,.form-item .title,blockquote,.list-item-content__title,.list-item-content__description')];
  const seen=new Set(); const out=[];
  for(const n of nodes){
    if(!n.getBoundingClientRect().width) continue;
    const t=clean(n.innerText||n.textContent);
    if(!t||seen.has(n.tagName+t)) continue; seen.add(n.tagName+t);
    let role=n.tagName.toLowerCase();
    if(n.classList.contains('sqs-block-button-element')) role='BUTTON';
    if(n.classList.contains('list-item-content__title')) role='SLIDE-TITLE';
    if(n.classList.contains('list-item-content__description')) role='SLIDE-DESC';
    out.push(`[${role}] ${t}`);
  }
  return {
    path: location.pathname,
    title: document.title,
    metaDesc: document.querySelector('meta[name=description]')?.content || null,
    ogTitle: document.querySelector('meta[property="og:title"]')?.content || null,
    ogImage: document.querySelector('meta[property="og:image"]')?.content || null,
    h1Count: document.querySelectorAll('h1').length,
    content: out,
    links: [...new Set([...main.querySelectorAll('a[href]')].map(a=>`${clean(a.textContent)||'(icon)'} -> ${a.getAttribute('href')}`))].slice(0,40),
  };
})()
