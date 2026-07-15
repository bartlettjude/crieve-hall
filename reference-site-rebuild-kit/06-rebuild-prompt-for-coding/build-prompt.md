# 06 — Rebuild Prompt (paste into Claude Code / Cursor)

Everything below is a single self-contained brief. It assumes the coding agent can read the sibling folders in `reference-site-rebuild-kit/`.

---

## THE PROMPT

You are rebuilding **Crieve Hall Bagel Co.** (`https://www.crievehallbagel.co/`), currently a Squarespace 7.1 site, as a fast static site. A complete forensic audit exists at `reference-site-rebuild-kit/`. **Read it before writing code.** Every number in it was measured from the live DOM, not estimated — trust it over your instincts.

### Non-negotiable design laws

Violate any of these and the rebuild stops looking like the brand:

1. **Nothing animates on scroll.** No reveals, no fades, no parallax, no sticky-header shrink, no nav hover underline. The reference disables global animations at the platform level. The stillness is the aesthetic.
2. **`border-radius: 0` on every button, image, field and section.** The only curves are the circular seal, the 40×40 icon buttons, and the 60×60 carousel arrows.
3. **`box-shadow: none` everywhere** except the newsletter pop-up.
4. **No cards.** No elevated surfaces. Full-bleed bands butted directly against each other.
5. **Button hover is `opacity: 0.8`, never a colour change.** Buttons sit on photography; a hard-coded hover colour is wrong everywhere but one place.
6. **Button fill is theme-scoped, not fixed.** `white`/default → sage `#90B09D`. `white-bold`/`dark-bold` → navy `#1A1362`. Homepage hero is sage; every inner page is navy.
7. **Nav links have no hover state at all.** Verified by forcing `:hover` and diffing computed styles.
8. **Section padding is `6.6vmax`, not `vw`.** Verified across five viewport shapes.
9. **Two breakpoints, and they do not coincide:** grid flips at **767/768px**, nav flips at **799/800px** (plus burger on any touch device ≤1024px).
10. **Roboto Slab for headings, Helvetica Neue/Arial for everything else.** No overlap, ever.

### Recommended tech stack

- **Astro 5** with zero client JS by default. This site is 95% static; it does not need React.
  - Alternative: Eleventy, or Next.js static export if the client already has a Next codebase.
- **Plain CSS** with custom properties from `05-style-guide/tokens.css`. No Tailwind — the design is a small closed token set, and utility classes will fight the theme-scoped button colours.
- **Sharp** (via `astro:assets`) for AVIF/WebP with JPEG fallback.
- **Self-hosted Roboto Slab 400** (`woff2`, latin subset). Body font stays a system stack.
- Client JS budget: **≤8 KB**, for exactly three things — mobile menu toggle, testimonial carousel, announcement-bar dismiss.
- Deploy: any static host. No server runtime needed.

### File structure

```
src/
  layouts/
    Base.astro                # <head>, skip link, header, footer, popup slot
  components/
    AnnouncementBar.astro     # C1  — dismissible, z-index 10000
    Header.astro              # C2  — fixed, 220px, never changes on scroll
    IconButton.astro          # C3  — inset ring, dissolves on hover
    MobileMenu.astro          # C4  — re-themes the announcement bar to black
    Hero.astro                # C5
    ImageBand.astro           # C6  — full-bleed, no overlay
    NewsletterBlock.astro     # C7
    TestimonialCarousel.astro # C8  — 4 slides, arrows move below on mobile
    LocationBlock.astro       # C9  — map + hours
    Footer.astro              # C10 — seal + 3 BLACK icons, zero text
    HeadingHighlight.astro    # C11 — 0.4em sage bar BEHIND the glyphs
    ContactForm.astro         # C12 — the site's only real border
    MapEmbed.astro            # C13
    CaptionGrid.astro         # C14
    MasonryGallery.astro      # C15
    NewsletterPopup.astro     # C16 — off-brand by design; see note below
    Button.astro              # theme-scoped fill
  pages/
    index.astro        our-story.astro   menu.astro
    catering.astro     gift-cards.astro  careers.astro
    gallery.astro      contact.astro     store.astro
    bagel-cam.astro    404.astro
  styles/
    tokens.css         # copy verbatim from 05-style-guide/
    base.css           # reset + fluid heading scale
    components.css
  data/
    menu-food.json     menu-drink.json   menu-catering.json
    testimonials.json  locations.json    nav.json
public/
  fonts/roboto-slab-400.woff2
  images/…
```

### Page structure

Ten pages. Section order, exact content and measured heights are in `02-visual-design-audit/09-page-by-page.md`. Summary skeleton for every inner page:

```
[AnnouncementBar] [Header]
[h1 + sage highlight]        ← author-set size, not the global scale
[h3 supporting sentence]     ← 35.2px Roboto Slab
[navy CTA button]            ← right-aligned beside the copy on desktop
[image(s)]
[Footer]
```

Only the homepage deviates: 7 sections, 5 sage buttons, and its only `<h1>` ("Come See Us") is ~3,300px down the page.

### CSS variables

Copy `05-style-guide/tokens.css` verbatim. It contains the full palette, the two-face type system, the exact fluid heading formula, the theme-scoped button classes, and the motion tokens.

The heading scale is not a guess — it reproduces the reference to ±0.005px:

```css
h1 { font-size: min(3.6vw  + 1rem, 4rem  ); line-height: 0.88;  }
h2 { font-size: min(2.16vw + 1rem, 2.8rem); line-height: 0.928; }
h3 { font-size: min(1.44vw + 1rem, 2.2rem); line-height: 0.952; }

@media (max-width: 767px) {   /* below 768px the scale keys off viewport HEIGHT */
  h1 { font-size: calc(min(3.6vh,  32.4px)  + 1rem); }
  h2 { font-size: calc(min(2.16vh, 19.44px) + 1rem); }
  h3 { font-size: calc(min(1.44vh, 12.96px) + 1rem); }
}
```

### Responsive requirements

- Grid: 24 columns ≥768px, 8 columns ≤767px, `11px` gap, `6vw` mobile gutters, content band `1115px`.
- Nav: burger ≤799px **or** `(pointer: coarse) and (max-width: 1024px)`.
- 2-up blocks collapse to image-above-text.
- Announcement bar: 16px → 13px below 800px; wraps to 2 lines on mobile (53px tall).
- Testimonial arrows relocate below the attribution on mobile.
- Verify at **1440×900, 834×1112 (touch), 390×844**. Not 390×900 — viewport height changes both `vmax` padding and the heading scale.

### Animation requirements

Implement exactly six transitions. Nothing else moves.

| Element | Property | Duration | Easing |
|---|---|---|---|
| Buttons | `opacity → 0.8` | `0.1s` | `linear` |
| Header icons | `background-color`, `color`, `box-shadow` | `0.1s` | `linear` |
| Contact fields | `background-color` | `0.15s` | `cubic-bezier(0.33,1,0.68,1)` |
| Newsletter input | `background`, `border` | `0.3s` | `ease-out` |
| Carousel arrows | `opacity` | `0.3s` | `ease` |
| Mobile menu | open/close + announcement-bar theme swap | — | — |

Ship a `prefers-reduced-motion` block anyway.

### Image requirements

- AVIF + WebP + JPEG fallback, `srcset` at `100/300/500/750/1000/1500/2500`.
- `sizes="100vw"` for full-bleed bands; `sizes="(max-width: 767px) 100vw, 1115px"` for contained images.
- Hero: `loading="eager"`, `fetchpriority="high"`. Everything else `loading="lazy" decoding="async"`.
- **`border-radius: 0`, no shadow, no overlay, no filter — on every image.**
- Replace the three seal PNGs with **one inline SVG** using `currentColor`.
- Replace the testimonial watermark JPEG with the seal SVG at `opacity: 0.05` over `#F0F4F5`.
- Full asset list, sources and regeneration prompts: `04-assets-needed/assets-checklist.md`.

### Content requirements — the highest-value part of this rebuild

**The food menu, drink menu, and catering menu currently exist only as raster images.** Every item, description, price, allergen warning and dietary marker is locked inside a JPEG — invisible to search engines, screen readers, translation, and text zoom.

Full transcriptions are in `03-content-map/content-map.md` §3.6–3.7. **Rebuild all three as semantic HTML** (`<dl>` or `<table>`), driven by `src/data/menu-*.json`. Offer the illustrated artwork as a downloadable PDF alongside.

Also convert to live text: the `Our Story` heading, `The Power of Sour(dough)` heading, and the `Contact Us` heading. Keep the hero wordmark as an inline SVG with `role="img"` and `aria-label="Sourdough Bagels — Boiled & Baked Fresh Daily"`.

Fix these source typos (listed with corrections in `03-content-map` §3.12): `Carloyn W.` → `Carolyn W.`; `just a delicious` → `just as delicious`; `bagon` → `bacon`; `deteremined` → `determined`; `<title>Gallery 3</title>` → `Gallery`.

### Accessibility requirements

Ship these fixes; do not faithfully reproduce the defects.

1. **🔴 Contrast.** `#FFFFFF` on `#90B09D` is **2.36:1** — fails AA and even the 3.0:1 large-text floor. It affects every homepage CTA and the "Come See Us" body copy. **Use navy `#1A1362` labels on sage (6.76:1).** Get client sign-off; it is a visible change.
2. **🔴 Heading order.** `/our-story`, `/gallery` and `/contact` have **no `<h1>`**. Give every page exactly one.
3. **🔴 Menu as image.** See above.
4. **🟡 Gallery alt text** is currently the raw filename (`IMG_9047.jpg`). Write real descriptions, or `alt=""` if decorative.
5. **🟡 Focus states.** Only the contact fields have one (`2px solid #000000`). Give every interactive element a visible `:focus-visible` ring that clears 3:1 against its background.
6. Nav has no hover state — that is a deliberate design choice, but ensure **keyboard focus is unmistakable**.
7. `aria-label` the carousel arrows (`Previous` / `Next`), the burger (`Open menu` / `Close menu`), and the announcement-bar dismiss.
8. Announce carousel slide changes via `aria-live="polite"`.
9. Real `<label>` elements on every form field; do not rely on placeholders.
10. Working skip link; `lang="en-US"`; logical tab order.
11. Colour must never be the sole state indicator.

### SEO basics

- One `<h1>` per page, real text.
- `<title>` and unique `meta description` on **all ten pages** (only the homepage has one today).
- **Fix `/home` duplicating `/`** — 301 it, or set a canonical. This is a live duplicate-content problem.
- Open Graph + Twitter cards: **none exist today.** Add `og:title`, `og:description`, `og:image` (1200×630), `og:url`, `twitter:card`.
- `LocalBusiness` / `Bakery` JSON-LD for **both** locations, with `openingHoursSpecification`, `geo`, `telephone`, `sameAs` (IG/YT/TikTok).
- `Menu` + `MenuSection` + `MenuItem` JSON-LD once the menu is real HTML. This is a large organic-search win for a restaurant.
- `sitemap.xml` + `robots.txt`. Decide the fate of the orphans: `/shipping`, `/shipping/events`, `/shipping/shipping`, `/store/-pre-orders`, `/members`, `/bagel-cam`.
- Descriptive alt text on all content images.

### Performance requirements

Current homepage: **88 requests, ~1,479 KB**, FCP ~492ms, load ~1,252ms. Most of it is the Squarespace runtime (52 scripts / 306 KB) which simply disappears.

Targets:

| Metric | Target |
|---|---|
| Requests (home) | ≤ 20 |
| Transferred (home) | ≤ 400 KB |
| JS shipped | ≤ 8 KB |
| LCP | < 1.2s on 4G |
| CLS | **0** (reserve the 220px header and every image's aspect box) |
| INP | < 100ms |
| Lighthouse (mobile) | ≥ 98 across the board |

Specifics:
- Hero JPEG is **316 KB** → ≤120 KB AVIF.
- Schmear JPEG is **180 KB** → ≤70 KB AVIF.
- Testimonial watermark (~90 KB JPEG) → **0 KB**, use the SVG seal.
- Three seal PNGs (~60 KB) → **one ~6 KB SVG**.
- `Our Story` background is a **1440×1814 PNG** → convert.
- Preload `roboto-slab-400.woff2`; `font-display: swap`.
- Inline critical CSS for the header + hero.
- Self-host or defer Google Analytics; lazy-load the two Maps embeds behind an intersection observer or a click-to-load facade.

### The newsletter pop-up

`02-visual-design-audit/07-components.md` C16 documents it exactly (`#EFE1D2` panel, Roboto Slab 700 `#1A1A1A` title, Roboto 300 body, black button, the site's only box-shadow). **It is Squarespace's stock pop-up left at defaults, and it is visibly off-brand.**

Ask the client before porting it. If they want it, restyle it to the brand (navy title, sage button, no shadow) rather than reproducing the default. If they want byte-fidelity, C16 has every value.

### Final QA checklist

Work through `07-quality-control-checklist/qa-checklist.md`. Blockers before shipping:

- [ ] Pixel-diff every page at 1440×900, 834×1112 (touch), 390×844 against `01-reference-screenshots/`
- [ ] Grid flips at 767/768; nav flips at 799/800; iPad shows the burger
- [ ] Section padding measures 95.04px @1440×900 and 55.70px @390×844
- [ ] `h1` measures 64.00px @1440×900 and 46.38px @390×844
- [ ] Buttons are sage on the homepage hero, navy on every inner page
- [ ] Button hover is `opacity: 0.8` — no colour change
- [ ] Nav links have no hover state
- [ ] Header is byte-identical at `scrollY: 0` and `scrollY: 1400`
- [ ] Nothing animates on scroll
- [ ] Announcement bar turns black when the mobile menu opens
- [ ] Footer has zero text, black icons
- [ ] Menus are real HTML with a JSON-LD `Menu` graph
- [ ] Every page has exactly one `<h1>`
- [ ] All CTA labels clear 4.5:1
- [ ] Zero CLS; Lighthouse mobile ≥ 98
- [ ] Every outbound link (Toast, Uber Eats ×2, DoorDash, 3 × Google Forms) resolves

---

## How to work

1. Read `02-visual-design-audit/` end to end **before** writing code.
2. Copy `05-style-guide/tokens.css` in unchanged.
3. Build the layout shell (header, footer, announcement bar) and verify the header measures exactly 220px at 1440×900 before building anything else. If it doesn't, stop.
4. Build the homepage top-to-bottom, pixel-diffing each section.
5. Then inner pages, which all share one skeleton.
6. Convert the three menus to HTML last — it is the largest content task and benefits from a settled component set.
7. Run the QA checklist. Record every deliberate deviation (there should be exactly three: the a11y contrast fix, live-text menus, and one `<h1>` per page).
