# 07 — Quality Control Checklist

Compare the rebuild against the reference. Every expected value below is **measured**, so a mismatch is a real defect, not a matter of taste.

Reference viewports: **1440×900** · **834×1112 (touch)** · **390×844**
Reference screenshots: `01-reference-screenshots/`
Raw measurements: `00-raw-data/`

> **Measure at true device heights.** At `390×900` instead of `390×844` you will get the wrong `vmax` padding *and* the wrong heading sizes, and you will "fix" bugs that don't exist.

---

## 0. Deliberate deviations (approve these before testing)

The rebuild is expected to differ from the reference in exactly three ways. Anything else is a bug.

| # | Deviation | Why |
|---|---|---|
| 1 | CTA labels are navy `#1A1362` on sage, not white | White on sage is **2.36:1** — fails WCAG AA and the large-text floor |
| 2 | Food / drink / catering menus are HTML, not images | The reference locks all prices and allergen notes inside JPEGs |
| 3 | `/our-story`, `/gallery`, `/contact` each gain an `<h1>` | The reference has none |

Sign-off: ☐ client ☐ designer ☐ engineer

---

## 1. Screenshot comparison

For each of the 10 pages × 3 viewports (30 diffs):

- [ ] Full-page height within **±8px** of the reference (see table below)
- [ ] No horizontal scrollbar at any width from 320px → 2560px
- [ ] Section boundaries land at the same y-offsets (±4px)
- [ ] Sticky header does not repeat or vanish in the capture

| Page | 1440×900 | 834×1112 | 390×844 |
|---|---|---|---|
| Home | 4887px | 4876px | 4785px |
| Our Story | 2987px | 2628px | 3124px |
| Menu | 1954px | 1782px | 1462px |
| Catering | 2111px | 1925px | **4752px** |
| Gift Cards | 1709px | 1569px | 1112px |
| Careers | 1779px | 1646px | 1232px |
| Gallery | 2193px | 1851px | 1658px |
| Contact | 2063px | 2088px | 2305px |
| Store | 1642px | 1801px | 1504px |
| Bagel Cam | 1709px | 1571px | 1515px |

> If the menus become HTML, `/menu` height will legitimately change. Re-baseline it and note it.

**Capture method matters.** Naïve full-page screenshots lie about this site:
- `captureBeyondViewport: true` rasterises `.sqsrte-scaled-text` at the wrong font-size and drops lazy images.
- Resizing the viewport to the document height inflates `6.6vmax` padding (home grows 4887 → 5282px).
- Use **tiled scroll-and-stitch** with the viewport held at its true size. See `00-raw-data/fullpage.mjs`.

---

## 2. Header

- [ ] Height exactly **220px** @1440×900 (146 logo + 2×14.4 padding + 46 announcement bar)
- [ ] Height **164px** @390×844, **283px** @834×1112
- [ ] `position: fixed`, `z-index: 10`; announcement bar `z-index: 10000`
- [ ] Background `#F5F4F3` (not `#FFFFFF`)
- [ ] Logo 146×146 desktop, ≤64px mobile, **hard left, no gutter**
- [ ] Nav **right-aligned**, not centred
- [ ] Vertical padding `1vw` desktop / `6vw` mobile
- [ ] **Header at `scrollY: 1400` is pixel-identical to `scrollY: 0`** — no shrink, no shadow, no bg change
- [ ] Icon buttons 40×40, `border-radius: 48px`, ring is `box-shadow: inset 0 0 0 1px #1A1362` (**not** `border`)
- [ ] Icon spacing `margin-left: 21.6px`
- [ ] Cart pill `padding: 10px 14px`, count numeral 16px
- [ ] Active nav item shows a 1px rule via `linear-gradient`, positioned `calc(100% - 0.1em)` — not `text-decoration`

---

## 3. Typography

- [ ] Headings render **Roboto Slab 400** (never 700, except the pop-up title)
- [ ] Body/nav/buttons/forms render **Helvetica Neue → Arial** (system stack, no webfont)
- [ ] **`aktiv-grotesk` and `adelle-sans` are NOT shipped** (Squarespace UI fonts; unused by brand type)
- [ ] `h4` is Roboto Slab, not the body face

Measured sizes (±0.5px):

| | 1440×900 | 834×1112 | 390×844 |
|---|---|---|---|
| `h1` | 64.00px | 46.02px | **46.38px** |
| `h2` | 44.80px | 34.01px | 34.23px |
| `h3` | 35.20px | 28.01px | 28.15px |
| `h4` / body | 16px | 16px | 16px |
| announcement | 16px | 13px | 13px |
| mobile menu link | — | 50.04px | 33.15px |

- [ ] **`h1` is larger at 390×844 (46.38px) than at 834×1112 (46.02px)** — if yours shrinks monotonically, your mobile scale is keyed off width instead of height
- [ ] `h1` line-height `0.88` (56.32px @1440), `h2` `0.928`, `h3` `0.952`, `h4` `1.0`
- [ ] Body line-height **1.25** (20px on 16px) — tight, not 1.5
- [ ] Buttons are the **only** text with letter-spacing (`0.02em`) and the only bold text
- [ ] Testimonial quote is 48px @1440 / 36.26px @390×844 (size-value 3, not 2.8)
- [ ] Newsletter title is 35.2px with line-height `1.0` (it uses the `h3` size)
- [ ] Mobile menu links are **`#000000`**, not navy

---

## 4. Colour

Sample rendered pixels; do not trust computed styles alone (the store `h3` computes navy but paints sage via an inner span).

- [ ] Announcement bar `#1A1362`, text `#FFFFFF`
- [ ] Header ground `#F5F4F3` — measurably warmer than the footer's `#FFFFFF`
- [ ] Footer ground `#FFFFFF`
- [ ] Newsletter + testimonial bands `#F0F4F5` (cool, hue 192)
- [ ] "Come See Us" panels `#90B09D`
- [ ] Hero buttons `#90B09D`; **every inner-page button `#1A1362`**
- [ ] Newsletter Sign Up label is `#F5F4F3`, **not** `#FFFFFF`
- [ ] Header icons `#1A1362`; **footer icons `#000000`**
- [ ] Contact fields `#FAFAFA` with a real `1px solid #000000` border
- [ ] Store `h3` subtitle paints sage `#90B09D`
- [ ] `#C2202B` appears **nowhere** (declared in the theme, never painted)
- [ ] Mobile menu open → announcement bar `#000000`, text `#F5F4F3`

Contrast (run `00-raw-data/contrast.py`):

- [ ] Navy on white ≥ 15:1 ✅
- [ ] **CTA label on sage ≥ 4.5:1** — the reference fails at 2.36:1; the rebuild must pass
- [ ] "Come See Us" body copy on sage ≥ 4.5:1
- [ ] Every focus ring ≥ 3:1 against its background

---

## 5. Spacing & layout

- [ ] Content band **1115px**, centred; side margins 162.5px @1440
- [ ] Grid: **24 columns ≥768px, 8 columns ≤767px**, always `N + 2` tracks
- [ ] Column and row gap **11px**
- [ ] Mobile gutter **`6vw`** (23.4px @390)
- [ ] Section padding **`6.6vmax`** — 95.04px @1440×900, 73.39px @834×1112, 55.70px @390×844
- [ ] Footer padding **`3.3vmax`** (47.52px @1440)
- [ ] Verify padding is `vmax`: at **1440×2000** it must be **132px**, not 95.04px. If it stays 95.04px you used `vw`.
- [ ] Hero `padding-top` ≈ 220.375px @1440
- [ ] Map block 411×339 desktop / 343×409 mobile
- [ ] Testimonial arrows inset 115px from each side @1440

---

## 6. Buttons

- [ ] Height **59px** even when the label wraps to two lines
- [ ] `padding: 0 32.064px` (zero vertical padding)
- [ ] `border-radius: 0`, `border: 0`, `box-shadow: none`
- [ ] 16px / **700** / `letter-spacing: 0.32px`
- [ ] `text-transform: none` — the ALL-CAPS labels are typed in caps
- [ ] **`:hover` → `opacity: 0.8` only.** No colour change, no lift, no shadow, no scale
- [ ] `transition: opacity 0.1s linear` (not 200ms, not `ease`)
- [ ] Fill follows the section theme (sage on hero, navy on inner pages)
- [ ] Form submit is 104×57 with `padding: 19.2px 32.064px` — height from padding, unlike `.btn`
- [ ] Icon hover: bg → `#90B09D`, glyph → `#FFFFFF`, **ring → `none`**, all over `0.1s linear`
- [ ] Carousel arrows 60×60, `border-radius: 50%`, `transition: opacity 0.3s`
- [ ] **Nav links have zero hover change** — force `:hover` and diff computed styles

---

## 7. Images

- [ ] `border-radius: 0` on **every** image
- [ ] `box-shadow: none`, `filter: none`, no overlay, no gradient scrim
- [ ] `object-fit: cover` for media, `contain` for marks
- [ ] `object-position: 50% 50%`
- [ ] Hero `loading="eager" fetchpriority="high"`; everything else `lazy` + `decoding="async"`
- [ ] AVIF/WebP served with JPEG fallback
- [ ] Every image has an explicit aspect box (CLS = 0)
- [ ] Gallery alt text is descriptive, **not the filename**
- [ ] Careers image is **not** upscaled (reference renders 803×594 at 1071×793)
- [ ] Seal shipped once as SVG, not three PNGs
- [ ] Testimonial watermark is SVG at `opacity: 0.05`, not a 90 KB JPEG

---

## 8. Mobile (390×844)

- [ ] Burger appears ≤799px, **and on any touch device ≤1024px**
- [ ] **A real iPad (834px, touch) shows the burger**; a desktop window at 834px shows the full nav
- [ ] Grid flips to 8 columns at exactly **767px**
- [ ] At **768–799px**: desktop grid + burger menu simultaneously
- [ ] Announcement bar wraps to 2 lines, 53px tall, 13px text
- [ ] Menu open: overlay `#F5F4F3`, 8 links centred, **black** text, 33.15px
- [ ] Menu open: announcement bar turns **`#000000`** with `#F5F4F3` text
- [ ] Menu open: logo left, cart + `✕` right, 3 social icons bottom-centre
- [ ] Hero buttons full-width, 1-up; the 2-up Uber Eats row collapses
- [ ] 2-up blocks become **image-above-text**
- [ ] Testimonial arrows move **below** the attribution
- [ ] Newsletter section *grows* 437px → 671px
- [ ] Catering page more than doubles (2111 → 4752px)
- [ ] No horizontal overflow at 320px
- [ ] Tap targets ≥ 44×44

---

## 9. Forms

- [ ] Fields `#FAFAFA`, **`1px solid #000000`**, `border-radius: 0`, `padding: 10px`
- [ ] First/Last 247×42; Email 505×42; textarea 505×100
- [ ] Group label `Name` 16px; sub-labels `First Name` / `Last Name` **12px**
- [ ] `:hover` → `rgba(250,250,250,0.604)`; `:focus` → `rgba(250,250,250,0.965)` + `outline: 2px solid #000000`
- [ ] `transition: background-color 0.15s cubic-bezier(0.33,1,0.68,1)`
- [ ] Newsletter input uses the *other* system: `background 0.3s ease-out`
- [ ] `(required)` markers are plain black text, not red asterisks
- [ ] Real `<label>` elements, not placeholder-only
- [ ] Submit `Send` is navy 104×57
- [ ] Validation messages announced to screen readers
- [ ] Form actually delivers mail; test end-to-end

---

## 10. Footer

- [ ] Height 367px desktop / 328px mobile
- [ ] Background `#FFFFFF` (its own background is transparent)
- [ ] Padding `3.3vmax` (47.52px @1440)
- [ ] Seal centred, **177×177**
- [ ] Exactly **3** social icons, 24×24, `#000000`, `gap: 14px`, `display: flex`
- [ ] **Zero characters of text.** No copyright, no address, no nav, no legal links
- [ ] Links: Instagram → YouTube (`/shorts`) → TikTok, in that order

---

## 11. Animation

- [ ] **Scroll the entire homepage: nothing fades, slides, scales, or reveals**
- [ ] No parallax
- [ ] Header does not transform on scroll
- [ ] Nav links have no hover underline (the rule exists in the reference CSS but is gated off)
- [ ] Button hover: `opacity 0.1s linear`
- [ ] Icon hover: three properties, `0.1s linear`, ring dissolves
- [ ] Contact field: `0.15s cubic-bezier(0.33,1,0.68,1)`
- [ ] Newsletter input: `0.3s ease-out`
- [ ] Carousel arrows: `opacity 0.3s`
- [ ] Carousel does **not** autoplay
- [ ] `prefers-reduced-motion` respected
- [ ] **Total: six transitions. If you have a seventh, delete it.**

---

## 12. Performance

Reference baseline: 88 requests, ~1,479 KB, FCP 492ms, load 1,252ms.

- [ ] Requests ≤ **20** (home)
- [ ] Transferred ≤ **400 KB** (home)
- [ ] JS ≤ **8 KB**
- [ ] LCP < 1.2s on simulated 4G
- [ ] **CLS = 0** (reserve the 220px header; aspect-box every image)
- [ ] INP < 100ms
- [ ] Lighthouse mobile ≥ 98 across all four categories
- [ ] Hero ≤ 120 KB (reference: 316 KB)
- [ ] Schmear band ≤ 70 KB (reference: 180 KB)
- [ ] `roboto-slab-400.woff2` preloaded, `font-display: swap`
- [ ] No layout shift when the webfont swaps in
- [ ] Maps embeds lazy-loaded or click-to-load
- [ ] Analytics deferred

---

## 13. Accessibility

- [ ] Exactly **one `<h1>` per page** (reference has 0 on three pages)
- [ ] Heading order never skips a level
- [ ] **Every CTA label ≥ 4.5:1** against its fill
- [ ] Visible `:focus-visible` on every interactive element, ≥ 3:1
- [ ] Keyboard: full traversal, no traps, logical order, working skip link
- [ ] Mobile menu traps focus while open and returns it to the burger on close
- [ ] Carousel arrows `aria-label="Previous" / "Next"`; slide changes `aria-live="polite"`
- [ ] Burger `aria-expanded` + `aria-label`
- [ ] Announcement dismiss has an accessible name
- [ ] Decorative images `alt=""`; content images described
- [ ] **Menus readable as text** by a screen reader (the reference's are not)
- [ ] `lang="en-US"`
- [ ] Zoom to 200% without loss of content or horizontal scroll
- [ ] Colour is never the sole state indicator
- [ ] Test with VoiceOver + Safari and NVDA + Firefox

---

## 14. SEO

- [ ] Unique `<title>` and `meta description` on **all 10 pages** (reference: 1 of 10)
- [ ] `/home` no longer duplicates `/` — 301 or canonical
- [ ] `<title>Gallery 3</title>` fixed to `Gallery`
- [ ] Open Graph + Twitter cards on every page (reference: none)
- [ ] `og:image` 1200×630 exists and renders
- [ ] `LocalBusiness`/`Bakery` JSON-LD for **both** locations, with hours, geo, `sameAs`
- [ ] `Menu` / `MenuSection` / `MenuItem` JSON-LD, now that the menu is real HTML
- [ ] `sitemap.xml` + `robots.txt`
- [ ] Orphan URLs resolved: `/shipping*`, `/store/-pre-orders`, `/members`, `/bagel-cam`
- [ ] Descriptive alt text sitewide
- [ ] Semantic `<header>` / `<nav>` / `<main>` / `<footer>`

---

## 15. Links

Test every outbound target:

- [ ] `order.toasttab.com/online/locations/6179a695-…` (hero)
- [ ] `toasttab.com/crievehallbagelco/v3/?mode=fulfillment` (menu)
- [ ] `ubereats.com/store/crieve-hall-bagel-co/…` (Trousdale)
- [ ] `ubereats.com/store/crieve-hall-bagel-co-inglewood/…`
- [ ] `doordash.com/store/crieve-hall-bagel-co-inglewood-…`
- [ ] Catering Google Form (linked from 3 pages)
- [ ] `forms.gle/RfVBr5M6fLe9odm49` (careers)
- [ ] `toasttab.com/crievehallbagelco/giftcards`
- [ ] Donation Request form
- [ ] Instagram / YouTube `/shorts` / TikTok
- [ ] All external links `rel="noopener"`, and `target="_blank"` only where intended
- [ ] Zero 404s; internal links relative
- [ ] Store: decide the empty-state copy (reference shows `No results found`)

---

## 16. Responsive sweep

Step through and check for breakage at each:

`320 · 375 · 390 · 414 · 640 · 767 · 768 · 799 · 800 · 834 · 1024 · 1025 · 1280 · 1440 · 1920 · 2560`

- [ ] Grid flips **exactly** between 767 and 768
- [ ] Nav flips **exactly** between 799 and 800
- [ ] 768–799 shows desktop grid + burger
- [ ] Touch emulation at 834 and 1024 shows the burger; mouse at the same widths shows the nav
- [ ] Content band caps at 1115px and stays centred above 1440
- [ ] No overflow, no clipped text, no overlapping blocks at any step
- [ ] Landscape phone (844×390) does not blow up heading sizes — the `min(100vh, 900px)` cap must hold

---

## 17. Defects in the reference — do NOT reproduce

Verified present on the live site. Fix them, and tell the client you did.

| # | Defect | Evidence |
|---|---|---|
| 1 | White CTA labels on sage | **2.36:1**, fails AA and large-text |
| 2 | Whole menu is a raster image | `1.png`, `2.png`, `Spring+2025+Catering+(1).png` |
| 3 | No `<h1>` on `/our-story`, `/gallery`, `/contact` | Headings are PNGs |
| 4 | Gallery alt text = filename | `alt="IMG_9047.jpg"` |
| 5 | **Body text overlaps the photo on `/our-story` @1440** | 330px vertical overlap, measured |
| 6 | Careers photo upscaled 1.33× | 803×594 natural → 1071×793 |
| 7 | Contact "photo" is a screenshot file | `Screen+Shot+2023-01-12+at+4.47.17+PM.png` |
| 8 | Pop-up is off-brand | `#EFE1D2` panel, Roboto 300, black button, the site's only shadow |
| 9 | Footer icons black, header icons navy | Two treatments of one asset |
| 10 | `/home` duplicates `/` | Duplicate content |
| 11 | `<title>Gallery 3</title>` | Leftover working name |
| 12 | No meta description on 9 of 10 pages | |
| 13 | No Open Graph tags anywhere | |
| 14 | `/bagel-cam` has no camera, image named `Catering Menu.png` | Abandoned page |
| 15 | `/store` is empty | `No results found` |
| 16 | Copy typos | `Carloyn`, `just a delicious`, `bagon`, `deteremined` |

---

## Sign-off

| | Name | Date |
|---|---|---|
| Engineering | | |
| Design | | |
| Accessibility | | |
| Client | | |

Deviations 1–3 in §0 approved by: ______________________
