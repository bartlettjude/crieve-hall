# 01 — Overall Visual Identity

**Reference:** https://www.crievehallbagel.co/
**Project:** Crieve Hall Bagel Co.
**Platform detected:** Squarespace 7.1, Fluid Engine sections, template family `sqs-seven-one`
**Audit date:** 2026-07-09

---

## 1.1 The one-line read

**Small-town American civic signage applied to a neighbourhood sourdough bagel shop.**
It reads like a mid-century municipal seal — a varsity/collegiate stamp — dropped onto a bright, clean, photo-forward food site.

It is *not* minimal, *not* luxury, *not* editorial, and *not* corporate. It is **wholesome, civic, hand-stamped Americana** with a modern, roomy web layout underneath.

---

## 1.2 What specifically creates that feeling

Vague adjectives are useless. Here is the mechanical breakdown of every device the site uses to produce its vibe.

### A. The badge/seal as the central identity object
- The logo is a **circular seal**: three five-pointed stars centred, horizontal stripes behind them, `CRIEVE HALL` arced over the top, `BAGEL CO.` arced under the bottom, dots as separators at 9 o'clock and 3 o'clock, and a **sage-green ring** enclosing a navy field.
- Stars + stripes + circular civic seal = **Tennessee state-flag reference** (three stars in a circle is literally the Tennessee flag device). This is a deliberate local-pride signal, not generic Americana.
- The seal appears **four times** on the homepage at different scales and treatments:
  1. Header, 146×146, full colour (`Untitled+design+(8).png`)
  2. Hero, as a huge **distressed rubber-stamp overprint** on the photograph — ink-bleed edges, broken coverage
  3. Newsletter section, 269×269, flat navy vector (`NEW_CHBC_vector_blue.png`)
  4. Footer, 177×177, monochrome (`NEW+CHBC+no.png`)
- Repeating one mark at four scales/finishes is what makes the brand feel *stamped onto* the site rather than *placed on* it.

### B. The rubber-stamp motif, used as texture not decoration
- The hero photo carries a **distressed navy seal overprint** with authentic ink-break texture.
- The schmear band carries a second stamp: a **rounded-rect double-ruled box reading `SCHMEAR / KINDNESS`**, rotated roughly −6°, with the same broken-ink edges.
- The testimonial section uses the seal blown up to ~1440px wide as a **near-invisible watermark** (a pale grey ghost at roughly 4–6% contrast against `#F0F4F5`).
- The stamp is never a crisp vector on photography — always distressed. That inconsistency (crisp in header, distressed over photos) is the whole trick.

### C. Slab serif for voice, neutral grotesque for information
- Every expressive line is **Roboto Slab** — a sturdy, square-serif face with civic/institutional associations (think park signage, municipal letterhead).
- Every functional line — nav, body, buttons, addresses, hours, form fields — is **Helvetica Neue/Arial**, i.e. deliberately anonymous.
- The split is total and it is the reason the site feels *characterful without being fussy*: personality is quarantined into headlines, and everything you actually need to read is a plain grotesque.

### D. A three-colour system with a hard job for each colour
- **Navy `#1A1362`** — ink. Type, the seal, the stamps, the announcement bar. Also the button fill on every inner page.
- **Sage `#90B09D`** — paint. The homepage's hero buttons, every icon-hover fill, the big "Come See Us" panel, the highlight bars behind headings. Muted, desaturated, slightly grey-green: it reads *bakery* and *institutional paint*, never *fresh/organic-brand green*.
- **Warm off-white `#F5F4F3`** — paper. The header, the mobile-menu ground.
- Button fill is **scoped to the section's colour theme**, not fixed: sage on the homepage hero, navy on inner pages. Same component, different token.
- The palette is small enough that the photography supplies all the warmth (browns, golds, sesame, cream cheese) and the UI supplies none.

### E. Photography that is close, warm, and unstyled-looking
- Everything-bagel macro crops so tight the seeds are individually resolved and the subject bleeds off three edges.
- Real founders (Ben and Lizzy), shot in the actual shop, holding bagels over their eyes — a goofy, human, anti-corporate gesture. Behind them a felt letterboard reads `AUTHENTICITY / HUSTLE / TEAMWORK / JOY`.
- Warm, high-key, natural-window light. Low-contrast shadows. No moody restaurant chiaroscuro.
- Result: the *brand* is buttoned-up and civic; the *pictures* are warm and human. That tension is the entire personality.

### F. Full-bleed bands, zero cards, zero shadows
- The page is a stack of **edge-to-edge horizontal bands** that alternate photograph → flat colour → photograph.
- There is **no card anywhere**. No elevated surface, no border, no rounded corner on any content container.
- **`border-radius: 0` on every button and every image.** The only curves on the entire site are circles: the seal, the header icon buttons, and the carousel arrows.
- **`box-shadow: none` on every button, image and section.** The single shadow in the entire build is on the newsletter pop-up (`2px 2px 20px rgba(121,121,121,0.17)`), which is Squarespace's own pop-up chrome and is visibly off-brand.
- Square corners + no shadows + full-bleed bands = the flat, printed, poster-like quality.

### G. Deliberately, almost aggressively static
- **Global animations are switched off** (`tweak-global-animations-enabled: false`, `animation-type: none`).
- No scroll reveals. No fade-ins. No parallax. No sticky-header shrink. Nothing moves on scroll, ever.
- The only motion in the whole site: a 0.1s opacity fade on button hover, a 0.1s colour swap on header icon hover, a 0.3s opacity fade on the carousel arrows, and the mobile menu open/close.
- This is a real design decision, not an oversight, and any rebuild that adds tasteful scroll-reveals will feel **wrong**. The stillness is part of the "printed poster" read.

---

## 1.3 Where the identity is inconsistent (verified, not guessed)

An honest audit has to record where the system breaks. Four places:

1. **The newsletter pop-up is off-brand.** Panel `#EFE1D2` (a tan/cream that appears nowhere else), title in **Roboto Slab 700 `#1A1A1A`** (near-black, not the navy `#1A1362`), body in **Roboto Light 300 `#333333`** (a font family used nowhere else), and a **pure-black `#000000` submit button**. It carries the site's only box-shadow. It is Squarespace's stock promotional pop-up, left at defaults.
2. **Footer social icons are black `#000000`;** header social icons are navy `#1A1362`. Different fills, different treatment (footer = bare glyph, header = glyph inside a 1px navy ring).
3. **White labels on sage buttons fail WCAG AA at 2.36:1** — every call-to-action on the homepage. The single most consequential defect. See `02-color-palette.md` §2.4.
4. **Opening the mobile menu re-themes the announcement bar from navy `#1A1362` to pure black `#000000`,** and the nav links render black rather than navy.

Two things that *look* like bugs but are not:
- **Inner-page buttons are navy, homepage hero buttons are sage.** That is the section colour-theme system doing its job, not a mistake.
- **Headings are larger on a 390px phone than on an 834px tablet.** Below 768px Squarespace sizes headings off viewport *height*. See `03-typography.md` §3.4.

A faithful rebuild reproduces the four defects. A *better* rebuild fixes them — but should fix them knowingly. See `07-quality-control-checklist`.

---

## 1.4 Adjective grid

| Axis | Where this site sits | Evidence |
|---|---|---|
| Modern ↔ Traditional | **Traditional forms, modern layout** | Civic seal + slab serif; but Fluid-Engine 24-col grid, full-bleed bands, fluid `vmax` spacing |
| Minimal ↔ Maximal | **Restrained** | 3 brand colours; 2 typefaces; zero ornament besides the stamp |
| Luxury ↔ Everyday | **Everyday, proudly** | Muted sage, off-white paper, phone-camera catering shots sitting next to pro photography |
| Playful ↔ Serious | **Playful content, serious chrome** | "SCHMEAR KINDNESS", bagels-over-eyes; delivered in municipal-seal typography |
| Corporate ↔ Independent | **Independent** | Founders named and shown; Google Forms for catering and job applications |
| Static ↔ Animated | **Emphatically static** | Global animations disabled at the platform level |

---

## 1.5 If you keep only five things

1. The **circular star-and-stripes seal**, repeated at four scales, distressed when it sits on a photo.
2. **Roboto Slab for voice, Helvetica Neue for information** — total separation, no overlap.
3. **Navy is ink, sage is paint.** Buttons take whichever the section theme hands them.
4. **Square corners, no shadows, full-bleed bands.** Circles only for the seal and icon buttons.
5. **Nothing animates on scroll.**
