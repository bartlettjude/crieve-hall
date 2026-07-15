# 04 — Layout System

Every number here was read off the live DOM (`getComputedStyle`, `getBoundingClientRect`) and, where it mattered, cross-checked at five different viewport shapes.

---

## 4.1 Breakpoints (measured, not assumed)

There are **two independent breakpoints** and they do not sit at the same width. This is the single most important thing in this document.

| # | Breakpoint | Governs | Rule |
|---|---|---|---|
| **A** | **767 / 768px** | The content **grid** | 8 columns at ≤767px, 24 columns at ≥768px |
| **B** | **799 / 800px** | The **header/nav** | Burger at ≤799px, full desktop nav at ≥800px |

Verified by sweeping 390 → 1440px:

| Viewport | Grid tracks | Desktop nav visible? |
|---|---|---|
| 390 | 10 (= 8 cols + 2 gutters) | no |
| 640 | 10 | no |
| **767** | **10** | no |
| **768** | **26** | no |
| **799** | 26 | **no** |
| **800** | 26 | **yes** |
| 1024 | 26 | yes |
| 1440 | 26 | yes |

> **Between 768px and 799px the site runs the desktop 24-column grid with the mobile burger menu.** That 32px-wide band is a real, reachable state. Do not collapse the two breakpoints into one.

### The touch-pointer rule

The header's media query is:

```css
@media only screen and (pointer: coarse) and (max-width: 1024px),
       screen and (max-width: 799px) { /* burger */ }
```

So the burger also appears on **any touch device up to 1024px wide**, regardless of the 799px rule.

**Consequence:** a real iPad (834px, coarse pointer) shows the **burger**. A desktop browser window resized to 834px shows the **full nav**. Same width, different header. The tablet screenshots in `01-reference-screenshots/tablet/` were captured with touch emulation on, so they show the burger — which is what an actual iPad user sees.

---

## 4.2 Content width and the grid

Squarespace **Fluid Engine**. The grid is `1 gutter + N columns + 1 gutter`, so the track count is always `N + 2`.

| | Desktop ≥768px | Mobile ≤767px |
|---|---|---|
| Content columns | **24** | **8** |
| Grid tracks | 26 | 10 |
| Column gap | **11px** | **11px** |
| Row gap | **11px** | **11px** |
| Gutter track | `calc(0vw − 11px)` | `calc(6vw − 11px)` |
| Content band max | **1115px** | fluid |
| Row-height scaling factor | `0.0215` | — |

`--maxPageWidth: 1115px` is the whole system's spine:

```
24 columns × 35.9166px + 23 gaps × 11px = 861.99 + 253 = 1114.99px ≈ 1115px
```

Measured at 1440px wide: the `h1` block spans exactly **1115px**, with **162.5px** of margin on each side (`(1440 − 1115) / 2`). Confirmed: `h1.left = 163px`.

| Viewport | Gutter each side | Content band |
|---|---|---|
| 1440 | 151.6px (track) → 162.5px effective | **1115px** |
| 834 | 0px track, 11px gap | 812px (full-bleed minus gaps) |
| 390 | `6vw` = 23.4px | 343px |

Mobile side margin is **`6vw`**, not a fixed px value. At 390px that is 23.4px; the `h1` measures `left: 23px, width: 343px`.

```css
:root {
  --max-page-width: 1115px;
  --grid-columns-desktop: 24;
  --grid-columns-mobile: 8;
  --grid-gap: 11px;
  --site-gutter-desktop: 0vw;
  --site-gutter-mobile: 6vw;
}
```

---

## 4.3 Section vertical rhythm — `vmax`, not `vw`

Section padding scales with **`vmax`** (the *larger* viewport dimension). This is counter-intuitive and very easy to get wrong. Verified across five viewport shapes, all landing on exactly the same coefficient:

| Viewport | vmax | Medium section pad | as `vmax` | as `vw` |
|---|---|---|---|---|
| 1440×900 | 1440 | 95.04px | **6.600** | 6.600 |
| 1440×2000 | 2000 | 132.00px | **6.600** | 9.167 ✗ |
| 834×1112 | 1112 | 73.39px | **6.600** | 8.800 ✗ |
| 600×1200 | 1200 | 79.20px | **6.600** | 13.200 ✗ |
| 390×844 | 844 | 55.70px | **6.600** | 14.283 ✗ |

The `vw` column diverges wildly; the `vmax` column is constant to three decimal places. It's `vmax`.

| Section height token | Padding (top = bottom) |
|---|---|
| **Medium** | `6.6vmax` |
| **Small** | `3.3vmax` |
| **Custom** (hero, schmear band, testimonial) | `0` — height set by content/image |
| Newsletter band | `1vw` (an outlier — content-driven) |

```css
--space-section-medium: 6.6vmax;   /* "Come See Us", location blocks */
--space-section-small:  3.3vmax;   /* footer */
```

At 1440×900 these evaluate to **95.04px** and **47.52px**.

---

## 4.4 Header

Fixed, opaque, and it **never changes on scroll** (`tweak-fixed-header: true`, style `Basic`, `tweak-transparent-header: false`). No shrink, no shadow, no background transition. Verified by screenshotting at `scrollY = 1400` — identical to `scrollY = 0`.

```
┌─ header (position: fixed; z-index: 10) ─────────────────┐
│  announcement bar   46px   (z-index: 10000)             │
│  ┌─ .header-announcement-bar-wrapper ─ padding 1vw ───┐ │
│  │  logo 146×146            nav   social×3   cart     │ │
│  └────────────────────────────────────────────────────┘ │
└──────────────────────────── total 220px @1440 ──────────┘
```

**Height derivation (desktop, 1440px):**
```
146px  logo
+ 2 × 14.4px  vertical padding (1vw)
+ 46px  announcement bar
= 220.8px   → measured 220px ✅
```

| Property | Desktop | Mobile |
|---|---|---|
| `position` | `fixed` | `fixed` |
| `z-index` | `10` (announcement bar: `10000`; pop-up: `11000`) | same |
| Background | `#F5F4F3` | `#F5F4F3` |
| Vertical padding | `1vw` (`--header-vert-padding`) | `6vw` (`--mobile-header-vert-padding`) |
| Logo height | **146px** | max **64px** |
| Width mode | `Full` (edge-to-edge, no max-width) | `Full` |
| Total height | 220px @1440 · 204px @1024 · 199px @800 | **164px** @390×844 |

Header height is fluid because the padding is `vw`. Measured: 220 (1440) → 212 (1025) → 204 (1024) → 200 (834) → 199 (800).

**Layout:** logo hard-left; nav + social + cart right-aligned. Nav is **not** centred. Social/cart icons sit `21.6px` apart (`margin-left`).

**First-section offset:** Squarespace reserves header space with
`main .sections:first-child .page-section:first-child { padding-top: 100px }` — plus `2.3em` when the announcement bar is present. The hero's measured `padding-top` at 1440 is **220.375px**.

---

## 4.5 Header icon buttons

Three social icons + one cart, all built the same way:

| Property | Social icon | Cart |
|---|---|---|
| Box | **40×40** | pill, `padding: 10px 14px` |
| `border-radius` | `48px` (i.e. a circle) | `48px` |
| "Border" | `box-shadow: inset 0 0 0 1px #1A1362` | same |
| Glyph | 24×24, `#1A1362` | 24×24 + count numeral, 16px |
| Gap | `margin-left: 21.6px` | |

There is **no `border` property anywhere** — the ring is an inset box-shadow. Reproducing it with `border: 1px solid` will change the box model and shift the nav by 2px per icon.

---

## 4.6 Footer

| Property | Value |
|---|---|
| Height | **367px** @1440 |
| Background | **transparent** → the page's `#FFFFFF` shows through (pixel-verified) |
| Wrapper padding | `47.52px` top and bottom = **`3.3vmax`** |
| Grid | same 26-track Fluid Engine |
| Content | seal logo (177×177, centred) + 3 social icons |
| Social icons | 24×24 glyphs, `#000000`, `gap: 14px`, `display: flex` |
| Text | **none** — zero characters of text in the footer |

**There is no copyright line, no address, no nav, no legal links, no newsletter form in the footer.** It is a logo and three icons on white. `footer.innerText.trim().length === 0`.

Footer social icons are **black `#000000`**, not navy — they are `<use>` references into Squarespace's sprite (`/universal/svg/social-accounts.svg`) whose glyphs carry their own black fill. Header icons are navy. This is a genuine inconsistency in the original.

Footer links (in DOM order):
1. `https://www.instagram.com/crievehallbagelco/`
2. `https://www.youtube.com/@CrieveHallBagelCo/shorts`
3. `https://www.tiktok.com/@crievehallbagelco`

---

## 4.7 Section stack — homepage

Measured at 1440×900. Total document height **4887px**.

| # | Section | Height | Background | Vertical padding | Content |
|---|---|---|---|---|---|
| 0 | **Hero** | 1503px | full-bleed photo | `220.4px` top (header offset), 0 bottom | Wordmark PNG + 5 sage buttons |
| 1 | **Schmear band** | 444px | full-bleed photo | 0 | Nothing — all text is in the JPEG |
| 2 | **Newsletter** | 437px | `#F0F4F5` | `14.4px` (`1vw`) | Seal 269×269 + `h2` + input + button |
| 3 | **Testimonials** | 873px | ghost-seal image on `#F0F4F5` | 0 | 4-slide carousel, 60px arrows |
| 4 | **Come See Us** | 669px | `#90B09D` | `95.04px` (`6.6vmax`) | `h1` + map + Crieve Hall hours |
| 5 | **Inglewood** | 594px | `#90B09D` | `95.04px` (`6.6vmax`) | map + Inglewood hours |
| 6 | **Footer** | 367px | `#FFFFFF` | `47.52px` (`3.3vmax`) | Seal + 3 icons |

Sections 4 and 5 are two separate `6.6vmax` sections that share a background colour, so the sage panel reads as one **1263px** block with a `190px` gutter of padding in its middle. The `h1` sits only in section 4.

### Column structure inside sections

- **Hero:** wordmark and buttons left-aligned, starting at the left edge of the 1115px band. Buttons are stacked with a nested 2-up row (Uber Eats Trousdale | Uber Eats Inglewood).
- **Newsletter:** 2-up — seal left, form right. Roughly 40/60.
- **Come See Us / Inglewood:** 2-up — Google map left (**411×339**, `left: 256px`), text stack right, both inside the 1115px band. On mobile the map becomes **343×409** (portrait) at `left: 23px` (= `6vw`).
- **Footer:** single centred column.

---

## 4.8 Mobile and tablet stacking behaviour

Measured at true device viewports — `390×844` (iPhone 14) and `834×1112` (iPad Air, touch). Viewport **height** matters here: it drives both `vmax` padding and the `<768px` heading scale, so measuring at `390×900` gives wrong answers.

Document heights: **4887px** desktop · **4876px** tablet · **4785px** mobile.

| Section | Desktop 1440×900 | Tablet 834×1112 | Mobile 390×844 |
|---|---|---|---|
| 0 Hero | 1503px | 1373px | 958px — buttons stack **1-up full-width** |
| 1 Schmear band | 444px | 365px | 234px |
| 2 Newsletter | 437px | 358px | **671px** — seal stacks above form |
| 3 Testimonials | 873px | 945px | 717px — arrows move **below** the quote |
| 4 Come See Us | 669px | 734px | **973px** — map stacks above text |
| 5 Inglewood | 594px | 734px | 903px |
| 6 Footer | 367px | 367px | 328px |
| **Header** | **220px** | **283px** | **164px** |
| **Announcement bar** | 46px | 37px | 53px |
| Section padding (`6.6vmax`) | 95.04px | 73.39px | 55.70px |

Rules:
- Below 768px everything collapses to a **single 8-column grid** with `6vw` side gutters.
- 2-up blocks become **image-above-text**, never text-above-image.
- Hero buttons go full-width; the nested 2-up Uber Eats row also collapses to 1-up.
- The testimonial carousel's desktop side-arrows are hidden and a separate `.mobile-arrow-button` pair renders **beneath** the attribution.
- The announcement bar is *taller* on mobile (53px) than tablet (37px) because the copy wraps to two lines.
- Tablet header is the **tallest** (283px) — it uses the mobile header's `6vw` padding (50px each side) while still being 834px wide.

---

## 4.9 Layout tokens

```css
:root {
  /* Grid */
  --max-page-width:        1115px;
  --grid-columns-desktop:  24;
  --grid-columns-mobile:   8;
  --grid-gap:              11px;
  --site-gutter-desktop:   0vw;    /* content band is centred within max-width */
  --site-gutter-mobile:    6vw;

  /* Vertical rhythm — vmax, NOT vw */
  --space-section-medium:  6.6vmax;   /*  95.04px @1440×900 */
  --space-section-small:   3.3vmax;   /*  47.52px @1440×900 */

  /* Header */
  --header-logo-height:        146px;
  --header-logo-height-mobile: 64px;
  --header-vert-padding:        1vw;
  --header-vert-padding-mobile: 6vw;
  --header-height-desktop:     220px;  /* derived, @1440 */
  --header-height-mobile:      164px;  /* derived, @390×844 */
  --announcement-bar-height:    46px;  /* 53px mobile */

  --z-header:        10;
  --z-announcement:  10000;
  --z-popup:         11000;

  /* Icons */
  --icon-button-size:   40px;
  --icon-glyph-size:    24px;
  --icon-gap-header:    21.6px;
  --icon-gap-footer:    14px;
  --icon-ring:          inset 0 0 0 1px #1A1362;

  /* Breakpoints */
  --bp-grid:   767px;   /* ≤ this: 8-col grid  */
  --bp-nav:    799px;   /* ≤ this: burger menu */
  --bp-touch: 1024px;   /* pointer:coarse and ≤ this: burger menu */
}
```
