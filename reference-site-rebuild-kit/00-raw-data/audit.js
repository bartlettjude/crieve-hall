(async () => {
  const hex = c => {
    const m = (c || '').match(/[\d.]+/g);
    if (!m) return c;
    const [r, g, b, a] = m.map(Number);
    const h = '#' + [r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('').toUpperCase();
    return a !== undefined && a < 1 ? `${h} @${a}` : h;
  };
  const st = (e, props) => {
    const c = getComputedStyle(e);
    const o = {};
    for (const p of props) o[p] = c[p];
    return o;
  };
  const TYPO = ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'textTransform', 'fontStyle'];

  // --- typography sample: every distinct text role actually on the page
  const typo = {};
  const seen = new Set();
  for (const sel of ['h1', 'h2', 'h3', 'h4', 'p', '.sqs-block-button-element', '.header-nav-item a',
                     '.sqs-announcement-bar-text p', 'blockquote', '.form-item .title', 'input', 'textarea',
                     'label', 'figcaption', '.list-item-content__title', '.list-item-content__description']) {
    document.querySelectorAll(sel).forEach(e => {
      const r = e.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const c = getComputedStyle(e);
      const key = `${sel}|${c.fontFamily}|${c.fontSize}|${c.fontWeight}|${c.letterSpacing}|${c.lineHeight}|${c.textTransform}|${hex(c.color)}`;
      if (seen.has(key)) return;
      seen.add(key);
      (typo[sel] ||= []).push({
        text: (e.textContent || '').trim().slice(0, 55),
        ...st(e, TYPO), color: hex(c.color),
        marginTop: c.marginTop, marginBottom: c.marginBottom,
      });
    });
  }

  // --- colour census: count every computed colour across all painted elements
  const census = {};
  const bump = (k, role) => {
    if (!k || k.includes('@0') || k === 'rgba(0, 0, 0, 0)') return;
    census[k] ||= { count: 0, roles: {} };
    census[k].count++;
    census[k].roles[role] = (census[k].roles[role] || 0) + 1;
  };
  document.querySelectorAll('*').forEach(e => {
    const r = e.getBoundingClientRect();
    if (!r.width || !r.height) return;
    const c = getComputedStyle(e);
    if (c.backgroundColor && c.backgroundColor !== 'rgba(0, 0, 0, 0)') bump(hex(c.backgroundColor), 'background');
    if (e.textContent && e.children.length === 0 && e.textContent.trim()) bump(hex(c.color), 'text');
    if (c.borderTopWidth !== '0px' && c.borderTopStyle !== 'none') bump(hex(c.borderTopColor), 'border');
  });
  const colors = Object.entries(census).sort((a, b) => b[1].count - a[1].count).slice(0, 24)
    .map(([k, v]) => ({ hex: k, count: v.count, roles: v.roles }));

  // --- sections. The painted background lives on .section-background, not the <section>.
  const sections = [...document.querySelectorAll('section.page-section')].map((s, i) => {
    const c = getComputedStyle(s);
    const sbg = s.querySelector(':scope > .section-background');
    const sbgInner = sbg && (sbg.querySelector('img, video') || sbg);
    const wrapper = s.querySelector(':scope > .content-wrapper');
    const content = s.querySelector('.content');
    const heading = s.querySelector('h1,h2,h3,h4');
    const wc = wrapper && getComputedStyle(wrapper);
    const cc = content && getComputedStyle(content);
    return {
      i, height: Math.round(s.getBoundingClientRect().height),
      themeClasses: [...s.classList].filter(x => /^(white|black|light|dark|bright)/.test(x)),
      sectionBg: sbg ? hex(getComputedStyle(sbg).backgroundColor) : null,
      sectionBgMedia: sbgInner && sbgInner.tagName === 'IMG'
        ? decodeURIComponent((sbgInner.currentSrc || sbgInner.src).split('?')[0].split('/').pop()) : null,
      wrapperPadding: wc ? `${wc.paddingTop} ${wc.paddingRight} ${wc.paddingBottom} ${wc.paddingLeft}` : null,
      contentMaxWidth: cc ? cc.maxWidth : null,
      contentWidth: content ? Math.round(content.getBoundingClientRect().width) : null,
      heading: heading ? `${heading.tagName}: ${heading.textContent.trim().slice(0, 45)}` : null,
      buttons: [...s.querySelectorAll('.sqs-block-button-element')].map(b => b.textContent.trim().slice(0, 40)),
      imgs: [...s.querySelectorAll('img')].length,
    };
  });

  // --- header / footer metrics
  const header = document.querySelector('.header');
  const hc = header && getComputedStyle(header);
  const hInner = document.querySelector('.header-inner, .header-display-desktop');
  const hInnerC = hInner && getComputedStyle(hInner);
  const ann = document.querySelector('.sqs-announcement-bar');
  const footer = document.querySelector('#footer-sections, footer');
  const footerBg = document.querySelector('#footer-sections .section-background');
  const logoImg = document.querySelector('.header-title-logo img');

  // --- images
  const imgs = [...document.images].filter(i => i.getBoundingClientRect().width).map(i => {
    const r = i.getBoundingClientRect();
    const c = getComputedStyle(i);
    return {
      file: decodeURIComponent((i.currentSrc || i.src).split('?')[0].split('/').pop()),
      natural: `${i.naturalWidth}x${i.naturalHeight}`,
      rendered: `${Math.round(r.width)}x${Math.round(r.height)}`,
      ratio: i.naturalWidth && (i.naturalWidth / i.naturalHeight).toFixed(3),
      objectFit: c.objectFit, radius: c.borderRadius, alt: i.alt || '(empty)',
    };
  });

  return {
    url: location.pathname, viewport: [innerWidth, innerHeight],
    docHeight: document.documentElement.scrollHeight,
    header: header && {
      height: Math.round(header.getBoundingClientRect().height),
      position: hc.position, zIndex: hc.zIndex, bg: hex(hc.backgroundColor),
      innerBg: hInnerC ? hex(hInnerC.backgroundColor) : null,
      innerPadding: hInnerC ? `${hInnerC.paddingTop} ${hInnerC.paddingRight} ${hInnerC.paddingBottom} ${hInnerC.paddingLeft}` : null,
      innerMaxWidth: hInnerC ? hInnerC.maxWidth : null,
      logo: logoImg ? {
        rendered: `${Math.round(logoImg.getBoundingClientRect().width)}x${Math.round(logoImg.getBoundingClientRect().height)}`,
        file: decodeURIComponent((logoImg.currentSrc || logoImg.src).split('?')[0].split('/').pop()),
        natural: `${logoImg.naturalWidth}x${logoImg.naturalHeight}`,
      } : null,
      classes: header.className,
    },
    announcementBar: ann && {
      height: Math.round(ann.getBoundingClientRect().height),
      bg: hex(getComputedStyle(ann).backgroundColor),
      zIndex: getComputedStyle(ann).zIndex,
      text: ann.textContent.trim().slice(0, 80),
    },
    footer: footer && {
      height: Math.round(footer.getBoundingClientRect().height),
      bg: hex(getComputedStyle(footer).backgroundColor),
      paintedBg: footerBg ? hex(getComputedStyle(footerBg).backgroundColor) : null,
      wrapperPadding: (w => w ? `${getComputedStyle(w).paddingTop} ${getComputedStyle(w).paddingBottom}` : null)(footer.querySelector('.content-wrapper')),
      text: footer.innerText.trim().slice(0, 300),
      socialCount: footer.querySelectorAll('.sqs-svg-icon--wrapper, .social-icons-style-regular a').length,
      links: [...footer.querySelectorAll('a')].map(a => `${a.textContent.trim().slice(0, 30) || '(icon)'} -> ${a.getAttribute('href')}`),
    },
    sections, typo, colors, imgs,
  };
})()
