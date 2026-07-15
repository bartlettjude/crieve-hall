(() => {
  const hex=c=>{const m=(c||'').match(/[\d.]+/g);if(!m)return c;const[r,g,b,a]=m.map(Number);
    const h='#'+[r,g,b].map(v=>Math.round(v).toString(16).padStart(2,'0')).join('').toUpperCase();
    return a!==undefined&&a<1?`${h} @${a}`:h;};
  const g=(sel,label)=>{const e=document.querySelector(sel); if(!e) return {label,MISSING:true};
    const c=getComputedStyle(e); const r=e.getBoundingClientRect();
    return {label, size:`${Math.round(r.width)}x${Math.round(r.height)}`,
      bg:hex(c.backgroundColor), color:hex(c.color),
      border:`${c.borderTopWidth} ${c.borderTopStyle} ${hex(c.borderTopColor)}`,
      boxShadow:c.boxShadow, radius:c.borderRadius, pad:c.padding,
      fs:c.fontSize, family:c.fontFamily.split(',')[0].replace(/"/g,'')};};
  const labels=[...document.querySelectorAll('.form-item .title, .field-list .title, label')].map(l=>{
    const c=getComputedStyle(l);
    return {text:l.textContent.trim().slice(0,26), fs:c.fontSize, fw:c.fontWeight, color:hex(c.color), family:c.fontFamily.split(',')[0].replace(/"/g,'')};});
  const req=document.querySelector('.required, .description');
  return {
    input:g('.form-item input[type=text]','text input'),
    email:g('.form-item input[type=email], .form-item input','email input'),
    textarea:g('.form-item textarea','textarea'),
    submit:g('.form-button-wrapper .button, .sqs-system-button, button[type=submit]','submit'),
    labels: labels.slice(0,6),
    submitText: document.querySelector('.form-button-wrapper .button, button[type=submit]')?.textContent?.trim(),
    requiredMarker: req?getComputedStyle(req).color:null,
    bodyClasses: [...document.body.classList].filter(c=>c.startsWith('form-')).join(' '),
  };
})()
