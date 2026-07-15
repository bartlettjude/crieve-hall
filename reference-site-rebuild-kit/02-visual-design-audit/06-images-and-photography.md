# 06 — Images and Photography

---

## 6.1 The two-tier photography problem

This site runs **two visibly different tiers of photography**, and telling them apart is the single most useful thing in this document.

### Tier 1 — Commissioned brand photography (Dolly DeLong Photography)

One filename gives it away: `Dolly+DeLong+Photography+Nashville+Branding+Photographer+Featuring+Crieve+Hall+Bagel+Co+Detail+Photos75.jpg`.

- **Subject:** the founders (Ben and Lizzy) in the shop; bagel macros; schmear flat-lays; product detail.
- **Lighting:** soft, high-key, large diffuse window source from camera-left. Shadows are open and low-density — nothing is crushed to black.
- **Colour grade:** warm-neutral. Whites read slightly creamy (~5400K), not clinical. No teal-and-orange split. Highlights roll off softly.
- **Contrast:** low-to-medium. Bright, airy, almost overexposed backgrounds (white subway tile, pale walls, blond wood).
- **Saturation:** restrained. The most saturated things in frame are the chambray shirts (a desaturated denim blue) and the golden bagel crust.
- **Depth of field:** shallow on the macros (individual sesame and poppy seeds resolve while the background melts), moderate on the environmental portraits.
- **Human tone:** goofy and unposed-looking. Bagels held over eyes; a tower of bagels being balanced on a vintage scale; laughing, mid-motion, looking at each other rather than the lens.
- **Recurring props:** navy-and-white striped aprons with the seal patch, a mint-green vintage kitchen scale, a felt letterboard reading `AUTHENTICITY / HUSTLE / TEAMWORK / JOY`, blond butcher-block counters, open pale-wood shelving.

### Tier 2 — Phone snapshots (the Catering page, and much of the Gallery)

Filenames `IMG_3465.jpeg`, `IMG_3379.jpeg`, `IMG_9047.jpg`, `8954E09B-8C5C-4BD2-B012-B48F8BC79DEC_1_105_c.jpeg` — camera-roll originals, uploaded directly.

- Served at **130–270px wide** on the Catering page. Several are **upscaled** in the browser (`IMG_3465.jpeg` is 270×156 natural, rendered 270×129 with `object-fit: cover`).
- Mixed white balance, on-camera flash in places, cluttered backgrounds, inconsistent crops.
- They sit inside a 12-item grid where every cell is forced to `129px` tall, so portrait snapshots get centre-cropped aggressively.

**This is the biggest single quality gap on the site.** The homepage looks like a professional brand; the catering page looks like a text thread. If the rebuild has any budget for new assets, spend it here.

---

## 6.2 Image treatment rules (measured)

| Property | Value | Notes |
|---|---|---|
| `border-radius` | **`0px` on every image on every page** | Zero exceptions. The only curves on the site are the circular seal and the icon buttons. |
| `box-shadow` | **`none` on every image** | |
| Overlay | **none** | `--image-component-overlay-opacity: 0`; `--image-component-overlay-blend-mode: normal`. No scrims, no gradients over photos. |
| Blur / grain / filter | **none** | `filter: none` everywhere. |
| `object-fit` | `cover` for full-bleed and grid images; `contain` for logos, wordmarks and menu art | |
| Focal point | `--image-component-focal-point: 50% 50%` | Everything is centre-cropped. |
| Aspect ratio | Not enforced by CSS — sections set explicit heights and the image covers | |
| `srcset` | `100w, 300w, 500w, 750w, 1000w, 1500w, 2500w` | Squarespace CDN, `?format=NNNw` |
| `loading` | `lazy` on everything below the fold | |

**No image on this site has a rounded corner, a shadow, a border, an overlay, or a filter.** They are flat rectangles butted directly against flat colour bands. That bluntness *is* the aesthetic.

---

## 6.3 Text baked into images (a serious finding)

Six pieces of what looks like typography are actually **flattened into raster images with `alt=""`**:

| Image | Rendered | What it says | Page |
|---|---|---|---|
| `image-asset.png` | 411×212 | `SOURDOUGH / BAGELS / ★ Boiled & Baked Fresh Daily ★` | Home hero |
| `image-asset.jpeg` | 1440×444 | `Schmears? We got all kinds.` + `SCHMEAR KINDNESS` stamp | Home band |
| `image-asset.png` | 411×120 | `Our Story` heading | Our Story |
| `image-asset.png` | 364×91 | `The Power of Sour(dough)` heading | Our Story |
| `ContactUs.png` | 411×80 | `Contact Us` heading | Contact |
| `1.png` + `2.png` | 552×853 each | **The entire food and drink menus** — every item, description and price | Menu |

Consequences:
- The homepage's visual headline contributes **nothing** to SEO or screen readers.
- **The menu is completely invisible** to search engines, screen readers, and anyone using text zoom or translation. Prices, allergen notes ("*Consuming raw or undercooked eggs…"), and dietary markers are all locked in a JPEG.
- `/our-story` and `/contact` have **zero `<h1>` elements** because their headings are pictures.

Samples of two of these are saved in `04-assets-needed/samples/`.

**Recommendation:** rebuild all six as live text. The hero wordmark is the only one with genuine bespoke lettering (the star-flanked tagline uses a transitional serif that is not Roboto Slab) — keep that one as an SVG with a proper `aria-label`, and set the rest as HTML.

---

## 6.4 Full image inventory

Header/footer marks appear on every page and are listed once.

### Site-wide

| File | Natural | Rendered | Fit | Where |
|---|---|---|---|---|
| `Untitled+design+(8).png` | 1500×1500 | 146×146 | `fill` | Header logo (`alt=" Crieve Hall Bagel Co."`) |
| `NEW+CHBC+no.png` | 176×176 | 177×177 | `contain` | Footer seal (`alt=""`) |
| `favicon.ico` | — | — | — | `/favicon.ico` from Squarespace CDN |

### Homepage

| File | Natural | Rendered | Fit | Role |
|---|---|---|---|---|
| `CrieveHallBCo_HomePage_3_top-hero-image_only.jpg` | 2500w src | 1440×1503 | `cover` | Hero: everything-bagel macro, top-right; distressed seal overprint |
| `image-asset.png` | 411×212 | 411×213 | `contain` | Hero wordmark (text-as-image) |
| `image-asset.jpeg` | 1500w src | 1440×444 | `cover` | Schmear flat-lay band + `SCHMEAR KINDNESS` stamp |
| `NEW_CHBC_vector_blue.png` | 1710×1708 | 269×269 | `contain` | Newsletter seal, flat navy vector |
| `CrieveHallBCo_HomePage_3+(1).jpg` | 1304×1885 | 1440×873 | `cover` | Testimonial band: giant pale ghost-seal watermark |

The founders photo (`AUTHENTICITY / HUSTLE / TEAMWORK / JOY` letterboard, bagels over eyes) is the **lower two-thirds of the hero JPEG**, not a separate asset.

### Our Story
`CrieveHallBCo_OurStoryPage_justbackground_2.png` (1440×1658, `cover`) + two heading PNGs.

### Menu
`1.png`, `2.png` — 552×853 each, `contain`. Cream-ground menu artwork with its own internal type system (condensed sans headers, a script face for "Seasonal", coloured panels in pale green/pink/cream). **This artwork does not use Roboto Slab or Helvetica Neue** — it's a separate illustrated design.

### Catering
12 phone snapshots (`IMG_*.jpeg`, 97–270px natural) rendered at 130×129 or 270×129 `cover`, plus `Spring+2025+Catering+(1).png` (552×714, `contain`) — the catering menu as artwork.

### Gallery
12 images, 470px natural width, rendered ~364–366px wide in a **masonry** layout (variable heights 273–486px, `border-radius: 0`). Alt text is the **filename** (`IMG_9047.jpg`), which is worse than empty.

### Careers
`IMG_2675.jpeg` — 803×594 natural, rendered **1071×793** (`contain`). **Upscaled 1.33×** and visibly soft.

### Gift Cards
`Dolly+DeLong+…+Detail+Photos75.jpg` — 1115×744, `contain`. Exactly the 1115px content width.

### Contact
`ContactUs.png` heading + `Screen+Shot+2023-01-12+at+4.47.17+PM.png` (505×631 natural, 505×514 `cover`) — a **screenshot file** used as brand photography, inside a slideshow.

### Bagel Cam
`Catering+Menu.png` (501×653, `contain`) — note the filename says "Catering Menu" on a page titled "Bagel Cam".

---

## 6.5 Image prompts for replacement assets

Written to reproduce Tier 1 (Dolly DeLong) look. Shared style suffix:

> *Shot on a full-frame camera, 50mm f/1.8, natural diffuse window light from camera-left, warm-neutral white balance ~5400K, low-contrast airy grade, open shadows, soft highlight roll-off, restrained saturation, no colour cast, no vignette, no grain, editorial food-brand photography.*

**1 — Hero macro (everything bagel)**
> Extreme close-up of a single everything-bagel, top-right of frame, bleeding off two edges. Sesame, poppy, dried garlic, dried onion and flaked salt individually resolved on a blistered, glossy, deeply-browned sourdough crust. Background a soft pale-grey out-of-focus surface. Shallow depth of field, focus on the near seeds. Bright, airy, high-key. Ample negative space in the lower-left third for typography. `2500×3050`.

**2 — Founders portrait**
> A woman and a man in their early thirties, both in light-blue chambray shirts and navy-and-white striped aprons with a small circular embroidered patch, standing side by side behind a blond butcher-block counter in a bright modern bakery. Each holds a bagel over one eye, laughing, looking toward each other. Behind them, pale wood shelving and a white felt letterboard spelling `AUTHENTICITY / HUSTLE / TEAMWORK / JOY`. A mint-green vintage kitchen scale on the counter. High-key, minimal shadow. `2500×1700`.

**3 — Schmear flat-lay band**
> Overhead flat-lay on a warm pale-grey concrete surface. Seven generous swipes of cream cheese in a row — plain, scallion, honey-walnut, vegetable, strawberry, olive, jalapeño — each thickly spread with visible spatula texture. A whole everything-bagel and a partial second bagel enter from the top edge. Wide 2.2:1 crop with clean negative space at the left third. `2500×1150`.

**4 — Bagel tower on scale**
> A man in a striped apron laughing as he balances a stack of six mixed bagels on a mint-green vintage kitchen scale. Bright bakery interior, white subway tile, blond wood, soft focus behind. `1600×2000`.

**5 — Catering spread (replaces the phone snapshots)**
> Overhead shot of an open kraft catering box filled with sliced sourdough bagels and small tubs of schmear, on a pale wood table. A second box of bagelwiches cut on the diagonal, cut faces to camera. Even, soft, top-down light. Clean, uncluttered, no hands. `1600×1200`, consistent framing across the series.

**6 — Distressed seal stamp (vector/PNG)**
> A circular rubber-stamp impression, navy `#1A1362` ink on transparent, reading `CRIEVE HALL` arced along the top edge and `BAGEL CO.` arced along the bottom, with three five-pointed stars centred over horizontal stripes. Authentic letterpress ink-break texture — broken coverage, ragged edges, small voids. Not a clean vector. `2000×2000` transparent PNG.

**7 — `SCHMEAR KINDNESS` stamp**
> A rotated rectangular rubber-stamp impression with a double-ruled rounded border, navy `#1A1362` ink on transparent, reading `SCHMEAR` above `KINDNESS` in a condensed slab serif, all caps. Rotated approximately −6°. Distressed, broken ink coverage. `1600×900` transparent PNG.

---

## 6.6 Image tokens

```css
:root {
  --radius-image: 0;          /* every image, every page, no exceptions */
  --shadow-image: none;
  --image-overlay-opacity: 0;
  --image-object-fit-media: cover;
  --image-object-fit-mark:  contain;
  --image-focal-point: 50% 50%;
}
```

**Delivery for the rebuild:** serve AVIF/WebP with JPEG fallback at the same seven `srcset` widths (`100/300/500/750/1000/1500/2500`), `sizes="100vw"` for full-bleed bands and `sizes="(max-width: 767px) 100vw, 1115px"` for contained images. Give the hero image `fetchpriority="high"` and `loading="eager"`; everything else `loading="lazy"` + `decoding="async"`. The current hero is a **316 KB JPEG** and is the site's largest asset — see `07-quality-control-checklist`.
