# 04 — Assets Needed

Every asset required to rebuild. Source URLs are Squarespace CDN paths under
`https://images.squarespace-cdn.com/content/v1/5f735e93cbedf5793c0408f5/…`
Append `?format=NNNw` (`100/300/500/750/1000/1500/2500`) to pull any width.

Reference samples already downloaded to `04-assets-needed/samples/`:
`hero-wordmark.png` · `schmear-band.jpg` · `menu-food.png` · `menu-drink.png` · `catering-menu.png`

---

## Legend

- **🔴 Replace** — quality too low to ship, or content that must become live text
- **🟡 Recreate** — rebuild as SVG/HTML rather than raster
- **🟢 Reuse** — fine as-is, just re-encode

---

## 1. Logo & brand marks

| # | Filename suggestion | Source | Purpose | Size / ratio | Where | Action |
|---|---|---|---|---|---|---|
| 1 | `logo-seal-full-color.svg` | `Untitled+design+(8).png` (1500×1500) | Header logo | 1:1, render 146×146 (64px mobile) | Header, all pages | 🟡 Recreate as SVG |
| 2 | `logo-seal-navy.svg` | `NEW_CHBC_vector_blue.png` (1710×1708) | Flat navy seal | 1:1, render 269×269 | Newsletter block | 🟡 Recreate as SVG |
| 3 | `logo-seal-mono.svg` | `NEW+CHBC+no.png` (176×176) | Footer seal | 1:1, render 177×177 | Footer, all pages | 🟡 Recreate as SVG |
| 4 | `stamp-seal-distressed.png` | *(baked into hero JPEG)* | Distressed seal overprint | 1:1, ~900px wide as used | Hero | 🔴 Extract or regenerate |
| 5 | `stamp-schmear-kindness.png` | *(baked into `image-asset.jpeg`)* | `SCHMEAR KINDNESS` stamp | ~16:9, transparent | Schmear band | 🔴 Extract or regenerate |
| 6 | `favicon.ico` + `favicon.svg` | `/favicon.ico` | Browser tab | 32×32, 180×180 apple-touch | `<head>` | 🟢 Reuse |

> The three seal PNGs are the *same mark* at three finishes. Build **one SVG** with `currentColor` fills and three wrapper classes. A 1500×1500 PNG rendered at 146px is wasteful.

**Regeneration prompt (marks 1–3):**
> A circular badge logo. Outer ring in muted sage green `#90B09D`, ~8% of the diameter thick. Inside, a navy `#1A1362` disc. Across the disc, five horizontal white stripes; centred over them, three white five-pointed stars in a horizontal row. Around the outer ring, the words `CRIEVE HALL` arced along the top, letter-spaced, and `BAGEL CO.` arced along the bottom, in a bold slab serif, navy on a white field. A small navy dot separates the two arcs at the 9 o'clock and 3 o'clock positions. Flat vector, no gradients, no shadows. Transparent background.

**Regeneration prompt (mark 4 — distressed):**
> The same circular badge, but as a rubber-stamp impression in navy `#1A1362` ink on transparent. Authentic letterpress ink-break texture: broken coverage, ragged edges, small voids where the ink didn't take. Monochrome navy only — no sage, no white fill. Not a clean vector.

**Regeneration prompt (mark 5):**
> A rotated rectangular rubber-stamp impression with a double-ruled rounded border, navy `#1A1362` ink on transparent, reading `SCHMEAR` above `KINDNESS` in a condensed slab serif, all caps, centred. Rotated approximately −6°. Distressed, broken ink coverage. 1600×900.

---

## 2. Type-as-image → convert to live text

All six carry `alt=""` and are invisible to search and screen readers.

| # | Filename | Rendered | Contains | Action |
|---|---|---|---|---|
| 7 | `image-asset.png` | 411×213 | `SOURDOUGH / BAGELS / ★ Boiled & Baked Fresh Daily ★` | 🟡 SVG with `aria-label`, or live text |
| 8 | `image-asset.png` | 411×120 | `Our Story` | 🔴 → `<h1>` |
| 9 | `image-asset.png` | 364×91 | `The Power of Sour(dough)` | 🔴 → `<h2>` |
| 10 | `ContactUs.png` | 411×80 | `Contact Us` | 🔴 → `<h1>` |
| 11 | `1.png` | 552×853 | **Entire food menu + prices** | 🔴 → HTML (see `03-content-map`) |
| 12 | `2.png` | 552×853 | **Entire drink menu + prices** | 🔴 → HTML (see `03-content-map`) |
| 13 | `Spring+2025+Catering+(1).png` | 552×714 | **Entire catering menu + prices** | 🔴 → HTML (see `03-content-map`) |

**#7 is the only one worth keeping as artwork** — the tagline uses a transitional serif that is not Roboto Slab, and the sage highlight bar behind `BAGELS` clips the baseline. Ship it as an inline SVG with `role="img"` and `aria-label="Sourdough Bagels — Boiled & Baked Fresh Daily"`.

**#11–13 are the highest-value fix in the entire rebuild.** Prices, allergen warnings and dietary markers are currently unsearchable, untranslatable, unzoomable and unreadable by assistive tech. Full transcriptions are in `03-content-map/content-map.md` §3.6–3.7.

Keep the menu *artwork* as a downloadable PDF alongside the HTML if the client wants the illustrated look preserved.

---

## 3. Photography

| # | Filename suggestion | Source | Purpose | Size / ratio | Action |
|---|---|---|---|---|---|
| 14 | `hero-bagel-macro.jpg` | `CrieveHallBCo_HomePage_3_top-hero-image_only.jpg` | Homepage hero | 2500×3050 src; renders 1440×1503 `cover` | 🟢 Reuse, re-encode |
| 15 | `schmear-flatlay.jpg` | `image-asset.jpeg` | Schmear band | 1500w src; renders 1440×444 `cover` | 🔴 Re-shoot without baked text |
| 16 | `testimonial-watermark.jpg` | `CrieveHallBCo_HomePage_3+(1).jpg` | Ghost-seal watermark | 1304×1885; renders 1440×873 | 🟡 Replace with CSS + SVG |
| 17 | `our-story-founders.jpg` | `CrieveHallBCo_OurStoryPage_justbackground_2.png` | Our Story bg | 1440×1814 | 🟢 Reuse (convert PNG→JPEG/AVIF) |
| 18 | `gift-cards-detail.jpg` | `Dolly+DeLong+…+Detail+Photos75.jpg` | Gift Cards | 1115×744 | 🟢 Reuse |
| 19 | `careers-team.jpg` | `IMG_2675.jpeg` | Careers | 803×594 natural, **upscaled to 1071×793** | 🔴 Re-shoot |
| 20 | `contact-portrait.jpg` | `Screen+Shot+2023-01-12+at+4.47.17+PM.png` | Contact slideshow | 505×631 — **a screenshot file** | 🔴 Re-shoot |
| 21 | `catering-*.jpg` ×12 | `IMG_3465.jpeg` … | Catering grid | 97–270px natural, rendered 130/270×129 | 🔴 Re-shoot all 12 |
| 22 | `gallery-*.jpg` ×12 | `IMG_9047.jpg`, `8954E09B-…jpeg` … | Masonry gallery | 470px natural | 🟡 Re-export at ≥1000px |

**#16 note:** the watermark is a giant pale seal on a near-white ground. Ship it as the SVG seal at `opacity: 0.05` over `#F0F4F5` instead of an 1885px JPEG. Saves ~200 KB and scales perfectly.

**#17 note:** a 1440×1814 photograph stored as **PNG**. Converting to AVIF/WebP will save the majority of its bytes with no visible loss.

### Replacement prompts

Shared suffix for all photography:
> *Full-frame, 50mm f/1.8, natural diffuse window light from camera-left, warm-neutral white balance ~5400K, low-contrast airy grade, open shadows, soft highlight roll-off, restrained saturation, no colour cast, no vignette, no grain. Editorial food-brand photography.*

- **#14 Hero macro** — Extreme close-up of a single everything-bagel, top-right of frame, bleeding off two edges. Sesame, poppy, dried garlic, dried onion, flaked salt individually resolved on a blistered glossy deeply-browned sourdough crust. Soft pale-grey out-of-focus surface behind. Shallow DOF. Generous negative space lower-left for the wordmark. `2500×3050`.
- **#15 Schmear flat-lay** — Overhead on warm pale-grey concrete. Seven thick swipes of cream cheese in a row (plain, scallion, honey-walnut, vegetable, strawberry, olive, jalapeño), visible spatula texture. A whole everything-bagel and a partial second bagel entering from the top edge. **No text.** `2500×1150` (2.2:1).
- **#19 Careers** — Three staff in navy-and-white striped aprons behind a blond butcher-block counter in a bright bakery, mid-laugh, one sliding a tray of bagels forward. High-key, open shadows. `2400×1780` (4:3).
- **#20 Contact** — A man in a striped apron laughing as he balances a stack of six mixed bagels on a mint-green vintage kitchen scale. White subway tile, blond wood, soft background. `1600×2000` (4:5).
- **#21 Catering series (×12)** — Overhead, consistent framing and light across all twelve. Each: one open kraft catering box on a pale wood table, styled cleanly, no hands, no clutter. Subjects: bagel box; breakfast bagelwich box; veggie bagelwich box; lox bagelwich box; fig-and-pig bagelwich box; T.B.A. bagelwich box; 20oz lox tray; snack box with schmears; pop tarts; variety box; mini cinnamon rolls; scones box. `1600×1200` (4:3) each.

---

## 4. Fonts

| # | Font | Weights | Source | Where | Notes |
|---|---|---|---|---|---|
| 23 | **Roboto Slab** | 400 | Google Fonts | All headings, quotes | Self-host `woff2`, `latin` subset |
| 24 | **Roboto Slab** | 700 | Google Fonts | Pop-up title only | Skip if not rebuilding the pop-up |
| 25 | **Helvetica Neue → Arial** | 400, 700 | *System stack* | Body, nav, buttons, forms | **No webfont.** Renders Arial on Windows/Android |
| 26 | ~~`aktiv-grotesk`~~ | — | Typekit | — | **Do not ship.** Loaded by Squarespace UI, unused by brand type |
| 27 | ~~`adelle-sans`~~ | — | Typekit | — | **Do not ship.** Same |
| 28 | ~~`Roboto` 300/700~~ | — | Google | Pop-up body only | Skip unless rebuilding the pop-up |

```html
<link rel="preload" as="font" type="font/woff2" crossorigin
      href="/fonts/roboto-slab-400.woff2">
```
```css
@font-face {
  font-family: "Roboto Slab";
  src: url("/fonts/roboto-slab-400.woff2") format("woff2");
  font-weight: 400; font-style: normal; font-display: swap;
  unicode-range: U+0000-00FF, U+2018-201E, U+2605; /* incl. ★ for the tagline */
}
```

> Decide deliberately: matching the reference exactly means accepting Arial on Windows. If cross-platform consistency matters more, self-host one grotesque (Inter, Public Sans) and record it as a known deviation.

---

## 5. Icons

| # | Asset | Size | Where | Colour |
|---|---|---|---|---|
| 29 | `icon-instagram.svg` | 24×24 | Header + footer | Header `#1A1362` · Footer `#000000` |
| 30 | `icon-youtube.svg` | 24×24 | Header + footer | same |
| 31 | `icon-tiktok.svg` | 24×24 | Header + footer | same |
| 32 | `icon-cart.svg` | 24×24 | Header | `#1A1362` |
| 33 | `icon-burger.svg` / `icon-close.svg` | 24×24 | Mobile header | `#1A1362` |
| 34 | `icon-arrow-left.svg` / `icon-arrow-right.svg` | inside 60×60 circle | Carousel | `#FFFFFF` on `#90B09D` |
| 35 | `icon-close-announcement.svg` | ~14×14 | Announcement bar | `#FFFFFF` |

Header icons sit in 40×40 circles with `box-shadow: inset 0 0 0 1px #1A1362`. Footer icons are bare 24×24 glyphs, `gap: 14px`.

---

## 6. Backgrounds, textures, video

| # | Asset | Notes |
|---|---|---|
| 36 | — | **No background textures.** No grain, no noise, no paper texture anywhere. |
| 37 | — | **No video.** Zero `<video>` elements sitewide. Despite the page name, `/bagel-cam` has no live feed. |
| 38 | — | **No illustrations** other than those baked into the menu artwork (a walking coffee cup, suns, starbursts). |

If rebuilding the menu artwork in HTML, you will need those spot illustrations extracted:
`illus-coffee-cup-character.svg`, `illus-sun.svg` (×3), `illus-starburst-pink.svg`, `illus-starburst-green.svg`.

---

## 7. Downloadable / embedded

| # | Asset | Notes |
|---|---|---|
| 39 | Google Maps embed ×2 | Crieve Hall `4825 Trousdale Dr #228, Nashville, TN 37220`; Inglewood `3701 Gallatin Pike Unit A, Nashville, TN 37216`. Default Google styling, single pin, 411×339 desktop / 343×409 mobile. Needs a Maps JS API key. |
| 40 | `menu.pdf` | **Does not exist today.** Recommended: ship the menu artwork as a PDF beside the HTML menu. |
| 41 | `catering-menu.pdf` | Same. |
| 42 | Open Graph image | **Missing sitewide.** Create `og-image.jpg`, 1200×630, seal on `#F5F4F3` or the hero macro with the wordmark. |
| 43 | `og-image-square.jpg` | 1200×1200 for messaging previews. |

---

## 8. Asset budget

Current homepage: **88 requests, ~1,479 KB transferred**, of which **732 KB is 6 images**.

| Asset | Current | Target |
|---|---|---|
| `CrieveHallBCo_HomePage_3_top-hero-image_only.jpg` | **316 KB** | ≤120 KB AVIF @1440w, `fetchpriority="high"` |
| `image-asset.jpeg` (schmear) | **180 KB** | ≤70 KB AVIF |
| `CrieveHallBCo_HomePage_3+(1).jpg` (watermark) | ~90 KB | **0 KB** — replace with inline SVG at `opacity: 0.05` |
| Seal PNGs ×3 | ~60 KB | **~6 KB** — one shared SVG |
| Scripts | 52 requests / 306 KB | ≤5 requests / ≤60 KB (Squarespace runtime disappears) |

A static rebuild should land under **20 requests and ~400 KB** on the homepage without losing a pixel.

---

## 9. Colour & measurement reference

Nothing to source — see `05-style-guide/tokens.css`. Restated because asset production needs them:

```
navy   #1A1362      sage   #90B09D      paper  #F5F4F3
white  #FFFFFF      cool   #F0F4F5      field  #FAFAFA
red    #C2202B  (declared in the theme, painted nowhere)
```

Seal ring is sage; seal field is navy; stars and stripes are white.
