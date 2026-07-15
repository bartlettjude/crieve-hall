(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b]=m.map(Number);
    return '#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();};
  return [...document.querySelectorAll('section.page-section')].map((s,i)=>{
    const themeCls=[...s.classList].filter(c=>/(white|black|light|dark|bright)/.test(c));
    const cs=getComputedStyle(s);
    const btn=s.querySelector('.sqs-block-button-element');
    return {i, themeCls,
      primaryBtnBg: cs.getPropertyValue('--primaryButtonBackgroundColor').trim() || '(unset)',
      solidBtnBg: cs.getPropertyValue('--solidButtonBackgroundColor').trim() || '(unset)',
      lightAccent: cs.getPropertyValue('--lightAccent').trim() || '(unset)',
      btnActual: btn?hex(getComputedStyle(btn).backgroundColor):null,
      btnText: btn?btn.textContent.trim().slice(0,22):null};
  });
})()
