# 07 — Component Inventory

Seventeen components. For each: purpose, structure, content hierarchy, spacing, type, colour, responsive behaviour, and interaction states.

---

## C1 — Announcement Bar

**Purpose:** Sitewide promo for the new Inglewood location. Dismissible.

| | Desktop 1440 | Tablet 834 | Mobile 390 |
|---|---|---|---|
| Height | 46px | 37px | 53px (copy wraps to 2 lines) |
| Background | `#1A1362` | `#1A1362` | `#1A1362` |
| Text | `#FFFFFF`, 16px | `#FFFFFF`, 13px | `#FFFFFF`, 13px |
| Padding | `12.8px 48px` | | |
| `z-index` | `10000` | | |

- Font: Helvetica Neue 400, `line-height: 20px` desktop / `16.25px` mobile, `letter-spacing: normal`.
- Copy: `Our Inglewood location is NOW OPEN! Come see us at 3701 Gallatin Pike.` Centred. **Not a link.**
- Close: `×` at far right, `#FFFFFF`, **no hover state**. Dismissal persists.
- Sits **inside** `.header`, above `.header-announcement-bar-wrapper`.
- Squarespace reserves its height on the first section: `padding-top: calc(2.3em + 100px)`.

**Menu-open state:** background → `#000000`, text → `#F5F4F3`.

---

## C2 — Header

**Purpose:** Persistent navigation. Fixed, opaque, unchanging.

```
[logo 146×146]                    [nav links]  [ig] [yt] [tt]  [🛒 0]
└─ hard left                                            right-aligned ─┘
```

| Property | Desktop | Mobile |
|---|---|---|
| Height | **220px** (146 logo + 2×14.4 pad + 46 bar) | **164px** |
| Tablet (834, touch) | **283px** | |
| Background | `#F5F4F3` | `#F5F4F3` |
| `position` / `z-index` | `fixed` / `10` | same |
| Vertical padding | `1vw` | `6vw` |
| Width | Full bleed, no max-width | |

- Nav is **right-aligned**, not centred. Logo hard-left with no gutter.
- **No scroll behaviour whatsoever** — no shrink, no shadow, no colour change.
- Nav links: Helvetica Neue 400, 16px, `#1A1362`, `line-height: 20px`, `padding: 1.6px 0`. **No hover state.**
- Active page: 1px faux-underline via `background-image: linear-gradient(currentColor, currentColor); background-size: 1px 1px; background-position: 0 calc(100% - 0.1em)`.
- Breakpoint: burger at `≤799px`, **or** any touch device `≤1024px`.

---

## C3 — Header Icon Buttons (social ×3 + cart)

40×40 circles (`border-radius: 48px`), glyph 24×24, `margin-left: 21.6px`.

| | Base | Hover (`0.1s linear`) |
|---|---|---|
| Background | transparent | `#90B09D` |
| Glyph | `#1A1362` | `#FFFFFF` |
| Ring | `box-shadow: inset 0 0 0 1px #1A1362` | `none` |

Cart is a pill (`padding: 10px 14px`) with the same ring, showing a count numeral (`0`) at 16px.
Order: Instagram, YouTube, TikTok, Cart.

---

## C4 — Mobile Menu

Full-viewport overlay. Trigger: `.header-burger-btn` → `body.header--menu-open`.

- Background `.header-menu-bg`: `#F5F4F3`, full viewport.
- Announcement bar re-themes to **black** with `#F5F4F3` text.
- Top row: logo (~64px) left; cart pill + `✕` right.
- **8 nav links, centred, stacked**, starting ~240px from top:
  - `#000000` (not navy), Helvetica Neue 400, `line-height: 1.0`
  - **33.15px** @390×844 · **50.04px** @834×1112
- Bottom: 3 social icons, centred row.
- `.header-menu-nav-folder` is `overflow: hidden scroll`.
- `.header-menu` is `position: fixed; z-index: 1` inside the `z-index: 10` header.

---

## C5 — Hero (homepage)

Full-bleed, **1503px** tall desktop / 958px mobile. No colour theme class → sage buttons.

Stack, left-aligned inside the 1115px band:
1. **Wordmark PNG** 411×213 — `SOURDOUGH / BAGELS / ★ Boiled & Baked Fresh Daily ★` (text-as-image, `alt=""`)
2. Button `TOAST ONLINE ORDERING PICK UP AND DELIVERY` — 364×59, wraps to 2 lines
3. Row of two: `Order UBEREATS TROUSDALE` (177×59) | `Order UBEREATS INGLEWOOD` (177×59)
4. `Order DOORDASH INGLEWOOD` — 270×59
5. `Order Catering` — 270×59

Background: everything-bagel macro top-right + distressed seal overprint + founders portrait lower-two-thirds — **all one JPEG**.
`padding-top: 220.375px` to clear the fixed header.

**Mobile:** buttons go full-width, 1-up; the 2-up Uber Eats row collapses.

---

## C6 — Full-bleed Image Band ("Schmear")

444px desktop / 234px mobile. One JPEG, `object-fit: cover`, no overlay, no radius.
All type (`Schmears? We got all kinds.` + `SCHMEAR KINDNESS` stamp) is **inside the image**. Zero DOM text.

---

## C7 — Newsletter Block

Section: `#F0F4F5`, `dark-bold` theme, `padding: 1vw`. 437px desktop / 671px mobile.

Desktop 2-up (~40/60): seal left, form right. Mobile: seal above form.

| Element | Spec |
|---|---|
| Seal | `NEW_CHBC_vector_blue.png`, 269×269, flat navy |
| Title | `Hey, Bagel Lovers!` — `h2`, Roboto Slab 400, **35.2px** (`h3` size), `line-height: 1.0`, `#1A1362`, `margin-bottom: 16px` |
| Body | `Stay informed with our latest offers, updates, seasonal treats, and more.` — 16px |
| Input | placeholder `Email Address`, `#FFFFFF` bg, `#000000` text, 16px, `radius: 0`, `transition: background 0.3s ease-out, border 0.3s ease-out` |
| Button | `Sign Up` — `#90B09D` bg, **`#F5F4F3`** label (not white), `radius: 0`, `:hover { opacity: 0.8 }` |
| Disclaimer | `Don't worry, we aren't spammers and never sell your information to 3rd parties.` |

---

## C8 — Testimonial Carousel

Section: `#F0F4F5`, 873px desktop. Background is a **giant pale ghost-seal watermark** (`CrieveHallBCo_HomePage_3+(1).jpg`, `cover`).

- **4 slides.** Squarespace "user items list" (`.list-item-content__*`), **not** autoplay.
- Quote (`.list-item-content__title`, an `h2`): Roboto Slab 400, **48px** desktop / 36.26px mobile, `line-height: 0.928`, `#1A1362`, centred, max ~691px wide.
  - Size-value **3**, overriding the global `h2` value of 2.8.
- Attribution (`.list-item-content__description`): Helvetica Neue, **22.4px**, `#1A1362`, centred.
- Arrows: 60×60, `border-radius: 50%`, sage fill (drawn by inner SVG), white glyph, `transition: opacity 0.3s`. `left: 115px` / `right: 115px`, vertically centred. `aria-label="Previous" / "Next"`.
- **Mobile:** side arrows hidden; a separate `.mobile-arrow-button--left/--right` pair renders **below** the attribution.

Slides:
1. *"Um, they're INCREDIBLE. My husband and I are blown away! Truly, best bagels ever."* — Amanda J.
2. *"We absolutely loved the bagels! Tasted so fresh and delicious and my kids loved them too. This will definitely be a weekly thing for our family."* — Rainy M.
3. *"Oh my! Still warm. Crunchy, chewy, salty, savory goodness abounds! Thank you Ben!"* — Carloyn W.
4. *"Amazing. I have lived on Long Island NY and regularly visit NY and NJ and your bagels are as delicious if not more!!!!!"* — Janet B.

---

## C9 — Location Block ("Come See Us")

Two stacked `6.6vmax` sections sharing `#90B09D`, reading as one 1263px panel with a 190px gutter between.

- `h1` **Come See Us** — Roboto Slab 400, 64px, `line-height: 0.88`, `#FFFFFF`, centred, 1115px wide. **The page's only `<h1>`.** Appears only above the *first* block.
- Desktop 2-up: Google map left (**411×339**, `left: 256px`), text stack right.
- Mobile: map **343×409** above text.

Text stack (all `#FFFFFF`, Helvetica Neue 16px, `line-height: 20px`, centred; bold sub-heads):

```
Crieve Hall                       Inglewood
4825 Trousdale Dr. #228           3701 Gallatin Pike Unit A
Nashville, TN 37220               Nashville, TN 37216
Hours                             Hours
6:30 AM - 2:30 PM                 7:00 AM - 2:30 PM
Open 7 Days                       Open 7 Days
Closed                            Closed
New Year's Day                    New Year's Day
Independence Day                  Independence Day
Thanksgiving Day                  Thanksgiving Day
Christmas Day                     Christmas Day
```

> White body copy on `#90B09D` is **2.36:1** — fails WCAG AA.

---

## C10 — Footer

367px desktop / 328px mobile. Background **transparent** → the page's `#FFFFFF`. Wrapper padding `3.3vmax` (47.52px @1440).

- Seal `NEW+CHBC+no.png`, **177×177**, centred.
- 3 social icons: 24×24 glyphs, **`#000000`**, `display: flex`, `gap: 14px`.
- **Zero text.** No copyright, no address, no nav, no legal links.

Links: Instagram → YouTube (`/shorts`) → TikTok.

---

## C11 — Section Heading with Sage Underline

Used on Menu, Catering, Gift Cards, Careers, Bagel Cam, Store.

Not a `border-bottom` and not a background. It is a Squarespace **text attribute** — an absolutely-positioned inline `<svg>` behind the text:

```json
{ "type": "highlight", "shape": "underline", "isFront": false,
  "isAnimationEnabled": false, "animation": "draw", "duration": 0.5, "direction": "right",
  "color": { "sitePaletteColor": { "colorName": "lightAccent", "alphaModifier": 1 } },
  "thickness": { "unit": "em", "value": 0.4 }, "linecap": "square" }
```

- Renders as `<path d="M0,79.2 L260,79.2">` stroked `#90B09D`, `stroke-width: 0.4em`, `stroke-linecap: square`.
- `isFront: false` → the bar sits **behind** the glyphs, so descenders overprint it.
- `isAnimationEnabled: false` → **does not draw in on scroll.**
- Rebuild equivalent: a `::after` bar at `bottom: ~0.1em`, `height: 0.4em`, `background: #90B09D`, `z-index: -1`.

Headings are wrapped in `<span class="sqsrte-scaled-text" style="font-size: NNpx">` with an author-chosen size (not the global `h1` scale):

| Page | `h1` | size |
|---|---|---|
| Catering | `Catering` | 66.7px |
| Gift Cards | `Gift Cards` | 57.2px |
| Bagel Cam | `Bagel Cam` | 53.7px |
| Menu | `Daily Menu` | 48.7px |
| Careers | `Join Our Team` | 38.4px |

---

## C12 — Contact Form

`white-bold` theme → navy submit.

| Field | Size | Label |
|---|---|---|
| First Name | 247×42 | 12px |
| Last Name | 247×42 | 12px |
| Email | 505×42 | 16px |
| Message (`textarea`) | 505×100 | 16px |
| Submit `Send` | 104×57 | — |

- Group label `Name` at 16px above the two name fields.
- Fields: `#FAFAFA` bg, **`1px solid #000000`** border (the site's only real border), `radius: 0`, `padding: 10px`, 16px Helvetica Neue, `#000000` text.
- `:hover` → `rgba(250,250,250,0.604)`; `:focus` → `rgba(250,250,250,0.965)` + `outline: 2px solid #000000`.
- Transition `background-color 0.15s cubic-bezier(0.33, 1, 0.68, 1)`.
- `(required)` markers are plain black text, not red asterisks.

---

## C13 — Map Block

Google Maps embed. **411×339** desktop, **343×409** mobile. Square corners, no border, greyscale-ish default Google styling (not custom-styled). Single pin. Two instances (Crieve Hall, Inglewood).

---

## C14 — Image + Caption Grid (Catering)

12 items, 2 columns. Images `object-fit: cover`, forced to **129px** tall (270px or 130px wide). Captions: plain 16px Helvetica Neue below each image, `#1A1362`, no background.
Adjacent: `Spring+2025+Catering+(1).png` (552×714) — the catering menu as artwork.

---

## C15 — Masonry Gallery

`.gallery-masonry`, 12 images, 3 columns at 1440. Item width ~364–366px, heights 273–486px (natural aspect preserved). `border-radius: 0`, no gap styling exposed via `gap` (Squarespace positions absolutely).
**Alt text is the raw filename** (`IMG_9047.jpg`) — worse than empty. Fix in rebuild.

---

## C16 — Newsletter Pop-up

Timed, `z-index: 11000`. **Off-brand** — Squarespace stock.

| | Value |
|---|---|
| Scrim | `rgba(0,0,0,0.21)` |
| Panel | **620×432**, `#EFE1D2`, `radius: 0`, `box-shadow: 2px 2px 20px 0 rgba(121,121,121,0.17)` |
| Title | `Sign up for our newsletter!` — Roboto Slab **700**, 40px, `#1A1A1A` |
| Body | `Stay informed with our latest offers, updates, seasonal treats, and more.` — **Roboto 300**, 17px, `#333333`, `ls: 0.255px` |
| Input | 341×48, `#FFFFFF`, 15px/300, `ls: 0.3px`, `padding: 14px 15px` |
| Button | `Sign Up` — 95×48, **`#000000`**, `#FFFFFF`, 14px, `ls: 0.7px` |
| Close | 35×35, `#ABABAB` |

Carries the site's **only box-shadow**.

---

## C17 — Store (Squarespace Commerce)

`/store` — `h1` `Shop CHBCo.`, `h3` `Bagels, Subscriptions, Holiday Pre-Orders and more!`
Category nav: a single item, `Pre-Orders`.

> **The store is currently empty.** It renders `No results found` / `No results match your search. Try removing a few filters.` The cart badge reads `0` and no product grid exists to audit. The sitemap lists one orphan product (`/members/p/unisex-mesh-shorts`).

Build the product-grid component, but there is **no reference styling to copy** — derive it from the card-less, shadow-less, square-cornered rules in `05-buttons-and-ctas.md` and `06-images-and-photography.md`.

---

## Components that do **not** exist

Do not build these — the reference has none:

- Cards (no elevated surface anywhere)
- Dropdown / mega menus (nav is flat; no `.header-nav-item--folder` is populated)
- Breadcrumbs
- Tabs / accordions
- Modals other than the newsletter pop-up
- Tooltips
- Pagination
- Search
- Footer navigation, footer text, or a copyright line
- Skip-link styling (a `.header-skip-link` exists but is visually hidden)
