# Reference Site Rebuild Kit — Crieve Hall Bagel Co.

**Reference:** https://www.crievehallbagel.co/
**Platform detected:** Squarespace 7.1 (Fluid Engine, `sqs-seven-one`)
**Audited:** 2026-07-09
**Pages audited:** 10 · **Screenshots:** 41 · **Breakpoints:** 1440×900, 834×1112 (touch), 390×844

---

## Method

Nothing in this kit was estimated by eye.

- **Colours, sizes, spacing, and hover states** were read from `getComputedStyle()` on the live DOM.
- **Interaction states** were captured by forcing `:hover` / `:focus` / `:active` through the Chrome DevTools Protocol (`CSS.forcePseudoState`) and diffing computed styles against the base state — screenshots can't tell you whether a hover changes `opacity` or `background-color`.
- **Colours were then re-verified** by sampling raw pixels out of the rendered PNGs (`00-raw-data/pxsample.py`). Where a computed style and a pixel disagreed, the pixel won — and it caught a real case (the store subtitle computes navy but paints sage via an inner span).
- **Contrast ratios** were computed, not guessed (`00-raw-data/contrast.py`).
- **The heading formula** was reverse-engineered from `site.css` and verified to ±0.005px against twelve measured values.
- **Section padding** was confirmed to be `vmax` (not `vw`) by measuring at five different viewport shapes.
- **Breakpoints** were found by sweeping widths 390→1440, not by reading media queries and hoping.

Every tool used is in `00-raw-data/`, so any claim here can be re-derived.

### One trap worth knowing

Naïve full-page screenshots of this site are **wrong**:

- `captureBeyondViewport: true` rasterises Squarespace's JS-sized `.sqsrte-scaled-text` at the wrong font-size and silently drops lazy images. (`/menu`'s heading rendered at 17px instead of 48.7px, and both menu images vanished.)
- Resizing the viewport to the document height inflates `6.6vmax` section padding — the homepage grows from 4887px to 5282px.

The screenshots here were captured by **tiled scroll-and-stitch** with the viewport held at its true device size, hiding fixed elements on tiles after the first (`00-raw-data/fullpage.mjs` + `stitch.py`).

---

## What this site actually is

Small-town American civic signage applied to a neighbourhood sourdough bagel shop. A Tennessee-flag seal (three stars, stripes, circular badge), a rubber-stamp motif, Roboto Slab for voice and Helvetica Neue for information, three colours, square corners, no shadows, full-bleed bands — and **nothing animates on scroll**, because global animations are switched off at the platform level.

Five things to keep:

1. The **circular star-and-stripes seal**, repeated at four scales, distressed when it sits on a photo.
2. **Roboto Slab for voice, Helvetica Neue for information.** Total separation.
3. **Navy `#1A1362` is ink; sage `#90B09D` is paint.** Buttons take whichever the section theme hands them.
4. **Square corners, no shadows, full-bleed bands.** Circles only for the seal and icon buttons.
5. **Nothing animates on scroll.**

---

## Folder map

| Folder | What's in it |
|---|---|
| `00-raw-data/` | Every extraction script + the raw JSON they produced. Re-derive any claim. |
| `01-reference-screenshots/` | 41 full-page PNGs: `desktop/` (10), `tablet/` (10), `mobile/` (10), `states/` (11) |
| `02-visual-design-audit/` | The nine-part audit — identity, colour, type, layout, buttons, imagery, components, motion, page-by-page |
| `03-content-map/` | Every string, including **full transcriptions of the three menus that exist only as images** |
| `04-assets-needed/` | Asset checklist with sources, sizes, actions, and regeneration prompts + `samples/` |
| `05-style-guide/` | `style-guide.md` + `tokens.css` (copy-paste ready) |
| `06-rebuild-prompt-for-coding/` | A single self-contained brief to paste into a coding agent |
| `07-quality-control-checklist/` | 17-section QA checklist with measured expected values |

Read `02-visual-design-audit/` in order. Start the rebuild from `06-rebuild-prompt-for-coding/build-prompt.md`.

---

## The ten findings that will make or break the rebuild

1. **Section padding is `6.6vmax`, not `vw`.** Verified constant across `1440×900`, `1440×2000`, `834×1112`, `600×1200`, `390×844`. Using `vw` is wrong everywhere except 1440×900.

2. **Two breakpoints, and they don't coincide.** The grid flips at **767/768px**; the nav flips at **799/800px**. Between 768–799px the site runs the desktop grid with the mobile burger. Additionally, `pointer: coarse` + `≤1024px` forces the burger — so a real iPad (834px) shows the burger while a desktop window at 834px shows the full nav.

3. **Below 768px, heading sizes scale with viewport *height*, capped at 900px.** Consequence: every heading is **larger on a 390px phone than on an 834px tablet** (`h1` 46.38px vs 46.02px). Measure at `390×844`, never `390×900`.

4. **Button fill is scoped to the section colour theme.** Homepage hero → sage. Every inner page (`white-bold`) → navy. Same component, different token. Hard-coding sage gets every inner page wrong.

5. **Button hover is `opacity: 0.8`, not a colour change.** The buttons sit on photography; a hard-coded hover colour is right in exactly one place and wrong everywhere else.

6. **Nav links have no hover state.** The underline rule exists in `site.css` but is gated behind `animation-type: flex`, and the site runs `none`. Adding a nav hover underline adds something the reference doesn't have.

7. **Nothing animates on scroll.** `tweak-global-animations-enabled: false`. Six transitions exist in total, all sub-300ms opacity/colour fades. Adding scroll reveals converts a printed-poster aesthetic into a generic marketing site.

8. **The entire food, drink and catering menus are raster images** — every item, price, and allergen warning locked inside JPEGs. Invisible to search, screen readers, translation, and text zoom. Full transcriptions are in `03-content-map/`. Converting them to HTML is the single highest-value change in the rebuild.

9. **White text on the sage buttons is 2.36:1** — fails WCAG AA and even the 3.0:1 large-text floor. It affects every call-to-action on the homepage. Navy labels on sage give 6.76:1 and arguably look better.

10. **There are no borders, no shadows, and no rounded corners** — with three exceptions worth memorising: the contact fields have a real `1px solid #000000` border; the pop-up has the site's only `box-shadow`; the header icon "border" is an inset `box-shadow` ring (using a real `border` shifts the nav by 2px per icon).

---

## Palette (verified against rendered pixels)

| | Hex | Role |
|---|---|---|
| Navy | `#1A1362` | Ink — type, seal, stamps, announcement bar, inner-page buttons |
| Sage | `#90B09D` | Paint — hero buttons, icon hover, "Come See Us" panel, heading highlights |
| Paper | `#F5F4F3` | Header ground (warm, hue 30°) |
| White | `#FFFFFF` | Page ground, footer |
| Cool grey | `#F0F4F5` | Newsletter + testimonial bands (cool, hue 192°) |
| Field grey | `#FAFAFA` | Contact inputs |
| Red | `#C2202B` | **Declared in the theme, painted nowhere** |

---

## Reference document heights

| Page | 1440×900 | 834×1112 | 390×844 |
|---|---|---|---|
| Home | 4887 | 4876 | 4785 |
| Our Story | 2987 | 2628 | 3124 |
| Menu | 1954 | 1782 | 1462 |
| Catering | 2111 | 1925 | **4752** |
| Gift Cards | 1709 | 1569 | 1112 |
| Careers | 1779 | 1646 | 1232 |
| Gallery | 2193 | 1851 | 1658 |
| Contact | 2063 | 2088 | 2305 |
| Store | 1642 | 1801 | 1504 |
| Bagel Cam | 1709 | 1571 | 1515 |

---

## Known defects in the reference

Sixteen, catalogued in `07-quality-control-checklist/qa-checklist.md` §17. The headline ones: failing CTA contrast, menus-as-images, three pages with no `<h1>`, gallery alt text set to raw filenames, body copy overlapping a photograph on `/our-story` at 1440px (330px of overlap, measured), an empty store, an abandoned `/bagel-cam` page, and no Open Graph tags anywhere.

Three deliberate deviations are pre-approved in the QA checklist §0. Everything else should match.
