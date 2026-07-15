# Deviations from the reference site

The build brief pre-approved **three** deliberate deviations. There are **nine**.
The extra ones are listed and justified below — none is accidental.

Verify with `npm run verify` (geometry + interaction laws) and `npm run qa`
(accessibility, SEO, page weight).

---

## Pre-approved (3)

### 1. CTA label colour on sage — navy, not white
White on sage `#90B09D` measures **2.36:1**. That fails WCAG AA and even the
3.0:1 large-text floor. It affected every call-to-action on the homepage.

Labels on sage are now navy `#1A1362` — **6.76:1**. Navy fills keep white labels
(13.6:1). `npm run qa` asserts every CTA clears 4.5:1.

**This is a visible change and needs client sign-off.**

### 2. The three menus are live HTML
The food, drink and catering menus existed only as raster images — every item,
price, description, dietary marker and allergen warning was a pixel inside a
JPEG, invisible to search engines, screen readers, translation and text zoom.

All three are now semantic HTML driven by `src/data/menu-*.json`, with a
`Menu` / `MenuSection` / `MenuItem` JSON-LD graph. The illustrated artwork is
still available behind a `<details>` on each menu.

This is why `/menu` (1954 → 3273px) and `/catering` (2111 → 3500px) are taller
than the reference. It is the single highest-value change in the rebuild.

### 3. Exactly one `<h1>` per page
`/our-story`, `/gallery` and `/contact` had **zero** `<h1>` — their headings were
PNGs. Every page now has exactly one, as real text.

---

## Additional, and why (3)

### 4. Hero buttons on mobile are sized to their content
The reference pins the two Uber Eats buttons to their desktop width (177px) at
390px, so `Order UBEREATS TROUSDALE` wraps to **three lines** inside a box built
for one.

Ours size to content and stay on one line. Same order, same labels, same colours,
same left alignment — the buttons are simply legible. Revert by restoring fixed
widths in `.hero__btn--uber` inside the `max-width: 767px` block of
`components.css`.

### 5. Both Google Maps embeds are deferred until scrolled into view
Two eager Maps iframes pull ~600 KB across ~30 requests — on their own they blow
the ≤400 KB / ≤20-request budget for the homepage. An IntersectionObserver
(`rootMargin: 400px`) inserts them just before they enter the viewport, so they
are already loaded by the time a user reaches them.

Homepage: **1,205 KB → 235 KB across 9 requests.**

### 6. The seals are optimised rasters, not hand-traced SVGs
The audit recommends replacing the three seal PNGs with one `currentColor` SVG
(~60 KB → ~6 KB). We kept the real brand mark and ran it through `astro:assets`
instead: a hand-traced approximation of a real logo risks being subtly *wrong*,
which is worse than being slightly heavier.

The seal now ships as AVIF at the exact size it renders — the footer seal is
~4 KB, below the SVG target anyway. The testimonial watermark, a ~90 KB JPEG on
the reference, is the same seal asset at 5% opacity, so it costs nothing extra.

If the client has vector artwork, drop it in and set `transparent` on `<Img>`.

---

## Rework: brand-coherence fixes (3)

The audit (`01-visual-identity.md` §1.3) flags four places where the reference's
own brand system breaks — all involving **pure black `#000000`**, a colour that
appears *nowhere else* in the three-colour system (navy/sage/off-white). §1.3
states: "A faithful rebuild reproduces the four defects. A *better* rebuild fixes
them — but should fix them knowingly." Defect #3 (CTA contrast) was already fixed
in Deviation 1. These three fix the remaining black inconsistencies, at the token
level in `tokens.css`. All are one-line reverts.

### 7. Footer social icons — navy, not black
`--color-icon-footer` `#000000` → navy `#1A1362`. Now matches the header glyphs.
Resolves §1.3 inconsistency #2 ("footer social icons are black; header icons are
navy"). Revert: restore `#000000`.

### 8. Mobile-menu-open announcement bar stays navy
`--color-announce-bg-menu-open` `#000000` → navy `#1A1362`. Opening the burger no
longer re-themes the navy bar to black. Off-white text (`#F5F4F3`) on navy is
~11:1. Resolves the first half of §1.3 inconsistency #4. Revert: restore `#000000`.

### 9. Mobile-menu links — navy, not black
`--color-text-menu` `#000000` → navy `#1A1362`. Menu links now render in brand
navy (13:1 on the `#F5F4F3` menu ground). Resolves the second half of §1.3
inconsistency #4. Revert: restore `#000000`.

**All three are visible changes and, like the CTA fix, should be shown to the
client — they make the rebuild *more* coherent than the reference, on purpose.**

---

## Rework: /store hidden until it has products (1)

### 10. `/store` removed from nav, `noindex`, out of the sitemap
Client decision (2026-07-15): hide the store until there is real merch. The empty
`/store` shell still resolves at its URL (no 404, no broken cart link), but it is:
- **removed from the header/mobile nav** (`nav.json`),
- **`noindex, follow`** (won't be indexed while empty),
- **excluded from the sitemap** (`astro.config.mjs` filter).

To bring it back: re-add the nav entry, drop `noindex` on `store.astro`, and remove
`store` from the sitemap filter. **Note:** the header **cart button still links to
`/store/`** — left as standard storefront chrome; revisit if the cart should be
hidden while there are no products.

---

## Bug fixed: `noindex` never actually applied

`Base.astro` had **no named `head` slot**, so the `<meta name="robots" … slot="head">`
that `bagel-cam.astro` (and, briefly, `store.astro`) passed rendered as a dead
element inside `<main>` and did nothing — **`/bagel-cam` was not actually `noindex`
despite intending to be.** Fixed by adding a real `noindex` prop to `Base.astro`
that emits the robots meta inside `<head>`. Both `/store` and `/bagel-cam` now
carry `noindex, follow` in the built HTML (verified) and are excluded from the
sitemap. Per the client's "leave bagel-cam alone", its behaviour is otherwise
unchanged — this only restores the page's own already-declared intent.

---

## Source typos fixed (not reproduced)

| Where | Was | Now |
|---|---|---|
| Testimonial 3 | `Carloyn W.` | `Carolyn W.` |
| Our Story | `just a delicious - if not more?` | `just as delicious — if not more?` |
| Catering menu | `bagon and arugula` | `bacon and arugula` |
| Catering menu | `Pricing to be deteremined.` | `determined` |
| `/gallery` `<title>` | `Gallery 3` | `Gallery` |
| Gallery alt text | `IMG_9047.jpg` | real descriptions, written from the photos |

Location hours were also normalised: the reference shows them on the homepage but
omits them on `/contact`. Both now carry the same hours from `locations.json`.

---

## Open questions for the client

1. **`/bagel-cam`** — unlinked, has no camera feed, and its image is named
   `Catering Menu.png`. Ported as `noindex` so nothing is silently dropped.
   Give it a real feed, or 301 it to `/catering/`?
2. **The newsletter pop-up** — Squarespace stock chrome, visibly off-brand
   (`#EFE1D2` panel, black button, the site's only box-shadow). **Not ported.**
   Want it? It should be restyled to the brand, not reproduced at defaults.
3. **`/store`** — empty on the reference. Built the shell and an honest empty
   state; there was no product grid to copy.
4. **Orphan URLs** in the reference sitemap — `/shipping`, `/shipping/events`,
   `/shipping/shipping`, `/store/-pre-orders`, `/members`. Not ported. Confirm
   they are dead. (`/home`, which duplicated `/`, now 301s to `/`.)
