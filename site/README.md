# Crieve Hall Bagel Co.

Static rebuild of [crievehallbagel.co](https://www.crievehallbagel.co/) (Squarespace 7.1),
built from the forensic audit in `../reference-site-rebuild-kit/`.

Astro 5 · plain CSS · no framework · no client JS beyond three small inline scripts.

```bash
npm install
npm run dev        # localhost:4321
npm run build      # -> dist/
npm run preview    # serve the build on :4400

npm run verify     # geometry + interaction laws vs the audit's measured values
npm run qa         # a11y, SEO, page weight, request count
npm run shots      # full-page screenshots at 1440x900 and 390x844
```

`verify` and `qa` need `npm run preview` running (or set `BASE=`).

## The design laws

Break any of these and it stops looking like the brand. All are asserted by
`npm run verify`.

1. **Nothing animates on scroll.** No reveals, no parallax, no sticky-header
   shrink. The reference disables global animations at the platform level; the
   stillness is the aesthetic. Six transitions exist in total, all sub-300ms.
2. **`border-radius: 0`** on every button, image, field and section. The only
   curves are the circular seal, the 40px icon buttons and the 60px carousel arrows.
3. **`box-shadow: none`** everywhere.
4. **No cards.** No elevated surfaces. Full-bleed bands butted against each other.
5. **Button hover is `opacity: 0.8`** — never a colour change. Buttons sit on
   photography.
6. **Button fill is theme-scoped.** `theme-white` → sage. `theme-white-bold` → navy.
   The homepage hero is sage; every inner page is navy. Never hard-code a fill.
7. **Nav links have no hover state.** Verified by forcing `:hover` and diffing
   computed styles. Keyboard focus is unmistakable, though.
8. **Section padding is `6.6vmax`** — not `vw`. Constant across five viewport shapes.
9. **Two breakpoints, and they don't coincide.** The grid flips at 767/768px; the
   nav flips at 799/800px, plus the burger on any touch device ≤1024px. So a real
   iPad shows the burger while a desktop window at the same width shows the full nav.
10. **Roboto Slab for voice, Helvetica Neue for information.** No overlap, ever.

Below 768px, heading sizes key off viewport **height**, so headings are larger on
a 390px phone than an 834px tablet. Test at `390×844`, never `390×900`.

## Layout

```
src/
  layouts/Base.astro        <head>, SEO, JSON-LD, skip link, header, footer
  components/               Header, Footer, Button, Img, MenuDoc,
                            TestimonialCarousel, LocationBlock, Icon
  pages/                    10 pages + 404
  styles/
    tokens.css              verbatim from the audit — do not edit
    base.css                reset, font, layout primitives
    components.css          C1–C17
  data/
    menu-food.json          the three menus, as data.
    menu-drink.json         On the reference these are JPEGs.
    menu-catering.json
    nav.json  testimonials.json  locations.json
  assets/images/            42 source images (optimised at build)
scripts/                    measure / qa / shoot
```

Every image goes through `<Img>`, which emits AVIF → WebP → JPEG with a real
srcset and an explicit width/height box (CLS target is 0). Pass `transparent`
for the seals and wordmark so they keep a PNG fallback.

## Status

- 9/9 geometry and interaction checks pass against the audit's measured values.
- Every page: one `<h1>`, meta description, Open Graph, `LocalBusiness` JSON-LD.
- Every page inside the ≤400 KB / ≤20-request budget. Homepage: 235 KB, 9 requests.
- Six deliberate deviations from the reference — see `DEVIATIONS.md`.

Four things need a client decision before launch: the CTA contrast fix (visible
change), `/bagel-cam`, the newsletter pop-up, and the empty `/store`. All four are
written up in `DEVIATIONS.md`.
