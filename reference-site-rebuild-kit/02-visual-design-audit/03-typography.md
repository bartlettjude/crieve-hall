# 03 — Typography

All sizes are **measured `getComputedStyle()` values at real device viewports**, not estimates. Desktop = `1440×900`. Tablet = `834×1112` (iPad Air portrait). Mobile = `390×844` (iPhone 14/15).

> Mobile heading sizes depend on **viewport height, not width** (see §3.4). Measuring at `390×900` gives the wrong answer. Every mobile number below was taken at a true `390×844`.

---

## 3.1 The two-typeface system

The site uses exactly **two visible typefaces**, split by function with no overlap.

| | Face | Source | Weights actually loaded | Job |
|---|---|---|---|---|
| **Display / voice** | **Roboto Slab** | Google Fonts | `400` (regular) — and `700` for the pop-up only | Every heading, every quote, the logo wordmark |
| **Text / information** | **Helvetica Neue → Arial → sans-serif** | System stack, **no webfont** | `400`, `700` | Nav, body, buttons, forms, addresses, hours |

Declared stack, verbatim from `:root`:

```css
--heading-font-font-family: "Roboto Slab";
--body-font-font-family:    "Helvetica Neue", Arial, sans-serif;
```

### ⚠️ Two traps in the font stack

**1. The body font is a system stack, not a webfont.** It renders as Helvetica Neue on macOS/iOS and **Arial on Windows and Android**. The reference screenshots in `01-reference-screenshots/` were captured on macOS and therefore show Helvetica Neue. A Windows visitor sees a measurably different (wider, taller-x-height) page. If you want cross-platform parity, you must either ship a webfont or accept the drift — but do it deliberately.

**2. Typekit loads two fonts that are never used for brand type.** `document.fonts` shows `aktiv-grotesk` (400/500/700 + italics) and `adelle-sans` (400/700 + italics) fully **loaded** from `use.typekit.net`. Neither is applied to any visible brand element — they are Squarespace's own UI/commerce chrome fonts. **Do not** reach for them when rebuilding; you will be copying platform furniture, not the brand. `Roboto` (300/700) is also declared, used only by the pop-up body copy.

**Rebuild recommendation:** self-host **Roboto Slab 400 + 700** (`woff2`, `latin` subset). Leave the body as the system stack to match, or substitute a single self-hosted grotesque if cross-platform consistency matters more than pixel fidelity.

---

## 3.2 Measured type scale

### Headings — Roboto Slab 400, `letter-spacing: normal`, `text-transform: none`

Measured by injecting bare `<h1>`–`<h4>` into a live content container, so these are the **global** heading rules with no per-component override. Script: `00-raw-data/probe-scale.js`.

| Role | Desktop 1440×900 | Tablet 834×1112 | Mobile 390×844 | line-height (ratio) | Colour |
|---|---|---|---|---|---|
| `h1` | **64.00px** | 46.02px | **46.38px** | 56.32 / 40.50 / 40.82px (`0.88`) | `#FFFFFF` on sage |
| `h2` | **44.80px** | 34.01px | 34.23px | 41.57 / 31.57 / 31.77px (`0.928`) | `#1A1362` |
| `h3` | 35.20px | 28.01px | 28.15px | 33.51 / 26.67 / 26.80px (`0.952`) | `#1A1362` |
| `h4` | 16.00px | 16.00px | 16.00px | 16.00px (`1.0`) | `#1A1362` |

`h4` is still **Roboto Slab**, not the body face — it is a heading that happens to be body-sized.

> Note the inversion: **every heading is *larger* on a 390px phone than on an 834px tablet** (`h1` 46.38 vs 46.02; `h2` 34.23 vs 34.01; `h3` 28.15 vs 28.01). That is not a bug — it falls straight out of the two formulas in §3.4, because below 768px the size keys off viewport *height* (844px) while above it keys off viewport *width* (834px). Any rebuild using plain `vw` clamps will get this backwards.

### Component-level overrides (measured, not derived)

| Element | Desktop | Mobile 390×844 | lh ratio | Notes |
|---|---|---|---|---|
| Testimonial quote (`.list-item-content__title`, an `h2`) | **48.00px** | 36.26px | `0.928` | Overridden to size-value **3**, not the global 2.8 |
| Testimonial attribution (`.list-item-content__description`) | 22.40px | — | — | Helvetica Neue, `#1A1362` |
| Newsletter title (`.newsletter-form-header-title`, an `h2`) | **35.20px** | 28.15px | `1.0` | Uses `h3` size + flat `1em` line-height |

### Body & UI — Helvetica Neue / Arial

| Role | Desktop | Tablet | Mobile | Weight | Letter-spacing | Line-height | Colour |
|---|---|---|---|---|---|---|---|
| Body `p` | 16px | 16px | 16px | 400 | `normal` | `20px` (1.25) | `#1A1362` |
| Nav link | 16px | 16px | — | 400 | `normal` | `20px` | `#1A1362` |
| **Mobile menu link** | — | **50.04px** | **33.15px** | 400 | `normal` | `1.0` | **`#000000`** |
| Button label | 16px | 16px | 16px | **700** | **`0.32px`** (0.02em) | `normal` | `#FFFFFF` |
| Announcement bar | **16px** | **13px** | **13px** | 400 | `normal` | `20px` / `16.25px` | `#FFFFFF` |
| Newsletter input | 16px | 16px | 16px | 400 | `normal` | `19.2px` | `#000000` |
| Form field label | 16px | — | — | 400 | `normal` | — | `#000000` |

Key details a rebuild usually misses:
- **Body line-height is `1.25`** (`20px` on `16px`). That is unusually tight for running text. It is why the address/hours stacks feel compact.
- **Buttons are the only element with letter-spacing** (`0.32px = 0.02em`) and the only bold (`700`) text in the interface.
- **The announcement bar shrinks 16px → 13px below 800px.** It is the only body-scale element that responds to viewport at all.
- **Mobile menu links are black `#000000`,** not navy.

### Pop-up (off-brand — Squarespace default chrome)

| Element | Face | Size | Weight | Letter-spacing | Line-height | Colour |
|---|---|---|---|---|---|---|
| Title | Roboto Slab | 40px | **700** | `normal` | 40px | `#1A1A1A` |
| Body | **Roboto** | 17px | **300** | `0.255px` | 23.8px | `#333333` |
| Input | Helvetica Neue | 15px | 300 | `0.3px` | — | `#000000` |
| Button | Helvetica Neue | 14px | 400 | `0.7px` | — | `#FFFFFF` on `#000000` |

This is the **only** place Roboto Slab 700 and Roboto appear. Reproduce only if you want byte-for-byte fidelity to the stock pop-up.

---

## 3.3 The logo wordmark is an image, not text

The hero headline — `SOURDOUGH / BAGELS / ★ Boiled & Baked Fresh Daily ★` — is a **transparent PNG** (`image-asset.png`, 411×212 rendered, 2500w source), not live text. Sample saved to `04-assets-needed/samples/hero-wordmark.png`.

Inside the PNG:
- `SOURDOUGH` — heavy slab serif, navy, wide tracking, all caps
- `BAGELS` — same face, much larger, with a **sage `#90B09D` highlight bar** sitting behind the lower ~40% of the glyphs (it clips the baseline, like a marker stroke)
- `★ Boiled & Baked Fresh Daily ★` — a *different*, higher-contrast transitional serif (Didone-ish `R` and `&`), navy, flanked by two five-point stars

The face is close to **Roboto Slab 700** but the tagline serif is clearly not Roboto Slab. To rebuild as live text you would need Roboto Slab 700 for the two big lines and a separate transitional serif (Playfair Display, Lora, or similar) for the tagline.

**Consequence:** the homepage's *visual* headline contributes nothing to SEO or screen readers. The `<img>` carries `alt=""`. The page's only real `<h1>` is **"Come See Us"**, ~3,300px down the page. Same pattern on `/contact` (`ContactUs.png`), `/our-story` (two heading PNGs) and `/menu` (whole menu is two PNGs). See `07-quality-control-checklist`.

---

## 3.4 The fluid heading formula (reverse-engineered and verified)

Squarespace 7.1 does not use breakpoint steps for headings. It uses two formulas. Let **V** = the size-value token (`h1: 4`, `h2: 2.8`, `h3: 2.2`, `h4: 1`) and `--maxPageWidth: 1115px`.

**At `min-width: 768px`:**
```css
font-size: min(
  calc((V - 1) * 1.2vw + 1rem),
  max(
    calc((V - 1) * 0.012 * var(--maxPageWidth) + 1rem),
    calc(V * 1rem)
  )
);
```

**At `max-width: 767px` — note it keys off viewport *height*, capped at 900px:**
```css
font-size: calc((V - 1) * calc(0.012 * min(100vh, 900px)) + 1rem);
```

**Line-height, at every breakpoint:**
```css
line-height: calc(var(--heading-font-line-height) * (1 + (1 - V) / 25));
/* --heading-font-line-height: 1em  →  h1: 0.88em, h2: 0.928em, h3: 0.952em, h4: 1em */
```

### Verification

| Case | Formula output | Measured | ✓ |
|---|---|---|---|
| `h1` @ 1440×900 | `min(67.84, max(56.14, 64)) = 64` | **64.00px** | ✅ |
| `h1` @ 834×1112 | `min(46.02, max(56.14, 64)) = 46.02` | **46.02px** | ✅ |
| `h1` @ 390×844 | `3 × 0.012 × 844 + 16 = 46.384` | **46.38px** | ✅ |
| `h1` @ 390×900+ | `3 × 0.012 × 900 + 16 = 48.4` | **48.40px** | ✅ |
| `h1` line-height @1440 | `64 × 0.88 = 56.32` | **56.32px** | ✅ |
| Testimonial `h2` @1440 (V=3) | `min(50.56, max(42.76, 48)) = 48` | **48.00px** | ✅ |
| Testimonial `h2` @390×844 (V=3) | `2 × 0.012 × 844 + 16 = 36.256` | **36.26px** | ✅ |

The testimonial quote confirming at **V=3** on both formulas independently is what proves the component override rather than a stray CSS rule.

### Simplifying the formula

For every V on this site, the inner `max(...)` always resolves to `V × 1rem` (because `(V−1)·0.012·1115px` is always the smaller term: 56.1 < 64, 40.1 < 44.8, 32.1 < 35.2). So the desktop rule collapses to a plain two-term `min()`:

```
desktop:  font-size = min( (V−1)·1.2vw + 1rem,  V·1rem )
mobile:   font-size = min( (V−1)·1.2vh, (V−1)·10.8px ) + 1rem      /* 0.012 × 900px = 10.8px */
```

Substituting each V gives coefficients you can hard-code:

| | V | `vw` coefficient `(V−1)·1.2` | desktop cap `V·1rem` | mobile `vh` coeff | mobile px cap |
|---|---|---|---|---|---|
| `h1` | 4 | `3.6vw` | `4rem` | `3.6vh` | `32.4px` |
| `h2` | 2.8 | `2.16vw` | `2.8rem` | `2.16vh` | `19.44px` |
| `h3` | 2.2 | `1.44vw` | `2.2rem` | `1.44vh` | `12.96px` |
| `h4` | 1 | `0` | `1rem` | `0` | `0` |

### Exact rebuild CSS

This is a **byte-exact reproduction**, verified to within ±0.005px against all twelve measured values (4 headings × 3 viewports):

```css
/* ≥768px — scales with viewport WIDTH, capped at the nominal rem size */
h1 { font-size: min(3.6vw  + 1rem, 4rem  ); line-height: 0.88;  }
h2 { font-size: min(2.16vw + 1rem, 2.8rem); line-height: 0.928; }
h3 { font-size: min(1.44vw + 1rem, 2.2rem); line-height: 0.952; }
h4 { font-size: 1rem;                       line-height: 1;     }

/* ≤767px — scales with viewport HEIGHT, capped at 900px of height */
@media (max-width: 767px) {
  h1 { font-size: calc(min(3.6vh,  32.4px)  + 1rem); }
  h2 { font-size: calc(min(2.16vh, 19.44px) + 1rem); }
  h3 { font-size: calc(min(1.44vh, 12.96px) + 1rem); }
  h4 { font-size: 1rem; }
}

/* Testimonial quote overrides V to 3 */
.testimonial-quote { font-size: min(2.4vw + 1rem, 3rem); line-height: 0.928; }
@media (max-width: 767px) {
  .testimonial-quote { font-size: calc(min(2.4vh, 21.6px) + 1rem); }
}
```

### If you'd rather not size type by viewport height

Height-driven type is hostile to landscape phones, to browser-chrome collapse on scroll, and to anyone who resizes. If you choose to deviate, the closest **width**-based match below 768px is:

```css
@media (max-width: 767px) {
  h1 { font-size: clamp(2.60rem, 5.0vw + 1.65rem, 2.90rem); }
  h2 { font-size: clamp(2.00rem, 3.0vw + 1.42rem, 2.14rem); }
  h3 { font-size: clamp(1.68rem, 2.0vw + 1.27rem, 1.76rem); }
}
```

This is a **deliberate deviation** — it will not pixel-match the reference on a phone. Record it in `07-quality-control-checklist` so the diff reviewer expects it rather than filing it as a bug.

---

## 3.5 Tokens

```css
:root {
  --font-heading: "Roboto Slab", Georgia, "Times New Roman", serif;
  --font-body:    "Helvetica Neue", Arial, Helvetica, sans-serif;
  --font-popup:   "Roboto", "Helvetica Neue", Arial, sans-serif; /* pop-up only */

  --fw-regular: 400;
  --fw-bold:    700;   /* buttons and the pop-up title only */

  /* size-value tokens — feed these into the formulas in §3.4 */
  --heading-1-size-value: 4;
  --heading-2-size-value: 2.8;
  --heading-3-size-value: 2.2;
  --heading-4-size-value: 1;
  --normal-text-size-value: 1;
  --small-text-size-value:  1;
  --large-text-size-value:  1.5;

  --lh-heading-1: 0.88;
  --lh-heading-2: 0.928;
  --lh-heading-3: 0.952;
  --lh-heading-4: 1;
  --lh-body:      1.25;   /* 20px on 16px — deliberately tight */

  --ls-body:   0;
  --ls-button: 0.02em;    /* 0.32px at 16px — the only tracked text on the site */

  --maxPageWidth: 1115px;
  --base-font-size: 16px;
}
```
