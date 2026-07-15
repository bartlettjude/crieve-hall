(() => {
  // Inject bare headings into a real content container so they pick up the GLOBAL heading rules,
  // free of any per-component overrides (newsletter title, testimonial slide title, etc.).
  const host = document.querySelector('.sqs-html-content') || document.querySelector('.content-wrapper') || document.body;
  const probe = document.createElement('div');
  probe.id = '__typo_probe__';
  probe.innerHTML = '<h1>Hg</h1><h2>Hg</h2><h3>Hg</h3><h4>Hg</h4><p>Hg</p>';
  host.appendChild(probe);
  const out = {};
  for (const tag of ['h1','h2','h3','h4','p']) {
    const e = probe.querySelector(tag);
    const c = getComputedStyle(e);
    const fs = parseFloat(c.fontSize), lh = parseFloat(c.lineHeight);
    out[tag] = { size: +fs.toFixed(2), lineHeight: +lh.toFixed(2), ratio: +(lh/fs).toFixed(3),
      weight: c.fontWeight, family: c.fontFamily.replace(/"/g,'').split(',')[0], ls: c.letterSpacing };
  }
  probe.remove();
  return { vp: `${innerWidth}x${innerHeight}`, ...out };
})()
