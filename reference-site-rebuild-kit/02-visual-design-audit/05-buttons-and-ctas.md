# 05 — Buttons and Calls-to-Action

Hover, focus and active states were captured by **forcing the pseudo-class via the Chrome DevTools Protocol** (`CSS.forcePseudoState`) and diffing computed styles against the base state — not by squinting at screenshots. Script: `00-raw-data/states.mjs`.

---

## 5.1 Button inventory

Every content button on the site carries the class `sqs-button-element--primary`. There is exactly **one button component** — but its fill is **not fixed**.

### ⚠️ Button colour is scoped to the section's colour theme

`--primaryButtonBackgroundColor` is redefined by whichever colour-theme class sits on the parent `<section>`. The button never picks its own colour.

| Section theme class | `--primaryButtonBackgroundColor` | Rendered fill | Seen on |
|---|---|---|---|
| *(none — default)* | `hsla(144.38,16.84%,62.75%,1)` | **`#90B09D` sage** | Homepage hero, footer section |
| `white` | `hsla(144.38,16.84%,62.75%,1)` | **`#90B09D` sage** | Homepage schmear + testimonial bands |
| `white-bold` | `hsla(245.32,67.52%,22.94%,1)` | **`#1A1362` navy** | Menu, Catering, Gift Cards, Careers, Bagel Cam, Contact |
| `dark-bold` | `hsla(245.32,67.52%,22.94%,1)` | **`#1A1362` navy** | Homepage newsletter band |
| `bright` | `hsla(0,0%,100%,1)` | **`#FFFFFF` white** | "Come See Us" + Inglewood sage panels |

So: **the homepage hero's five order buttons are sage; every inner-page button is navy.** This is not an inconsistency — it is the theme system working as designed. A rebuild that hard-codes sage buttons will get every inner page wrong.

(The `bright` theme's white button never actually appears — no `bright` section on the site contains a button. But if you add one to the sage panel, it will come out white.)

### Full inventory

| Variant | Where | Fill | Label | Shape |
|---|---|---|---|---|
| **Primary — default/`white` theme** | Homepage hero ×5 | `#90B09D` sage | `#FFFFFF` | square |
| **Primary — `white-bold` theme** | Menu ×2, Catering, Gift Cards, Careers, Bagel Cam, Contact (Donation Request) | `#1A1362` navy | `#FFFFFF` | square |
| **Newsletter submit** | Homepage newsletter block | `#90B09D` sage | `#F5F4F3` (warm) | square |
| **Contact form submit** | Contact page | `#1A1362` navy | `#FFFFFF` | square |
| **Icon button** | Header social ×3, cart | transparent + 1px navy ring | `#1A1362` glyph | circle |
| **Carousel arrow** | Testimonial slideshow | `#90B09D` sage circle | `#FFFFFF` arrow | circle |
| **Pop-up submit** | Newsletter pop-up | `#000000` black | `#FFFFFF` | square |

> There is **no secondary or tertiary button anywhere on the live site.** The theme declares `secondary-button-style-solid` and `tertiary-button-style-outline` (both `-shape-square`), but neither is instantiated on any of the 10 audited pages. Don't invent a hierarchy the brand doesn't have.
>
> The newsletter block sits in a `dark-bold` section (whose primary button would be navy), yet its **Sign Up** button is sage — it is a `.newsletter-form-button`, styled by a different token than `.sqs-block-button-element`.

---

## 5.2 Primary button — exact spec

Measured on `TOAST ONLINE ORDERING PICK UP AND DELIVERY` (364×59) and four siblings.

```css
.btn-primary {
  /* box */
  height: 59px;                    /* measured, all five hero buttons */
  padding: 0 32.064px;             /* = 2.004rem; vertical padding is literally 0 */
  border-radius: 0;                /* square — primary-button-shape-square */
  border: 0px solid;               /* declared, zero-width */
  box-shadow: none;

  /* fill — inherited from the section theme, see 5.1 */
  background-color: var(--primaryButtonBackgroundColor);  /* sage on the hero, navy on inner pages */
  color: #FFFFFF;                  /* ⚠️ on sage this is 2.36:1 — fails WCAG AA. See 02-color-palette.md */

  /* type */
  font-family: "Helvetica Neue", Arial, sans-serif;
  font-size: 16px;
  font-weight: 700;                /* the only bold text in the UI */
  letter-spacing: 0.32px;          /* = 0.02em — the only tracked text on the site */
  line-height: normal;
  text-transform: none;            /* the ALL-CAPS labels are typed in caps, not transformed */

  /* motion */
  transition: opacity 0.1s linear;
}

.btn-primary:hover  { opacity: 0.8; }
.btn-primary:active { /* no change beyond :hover */ }
.btn-primary:focus-visible { outline: 1px auto #005FCC; }  /* browser default, not styled */
```

### The critical detail: hover is opacity, not colour

`:hover` changes **`opacity: 1 → 0.8`** and nothing else. No background-colour change, no darkening, no lift, no shadow, no scale.

Because the buttons sit on varied grounds, the *apparent* hover colour differs everywhere:
- On the hero photo, sage @80% composites toward the photo behind it.
- On `#F0F4F5`, sage @80% reads as `#A6C0AF`-ish.

If you rebuild this as `background-color: #A6C0AF` on hover you will get the right colour on exactly one background and the wrong colour everywhere else. **Use `opacity: 0.8`.**

Note also that `opacity` on the button fades the *label* too — the white text drops to 80% alpha, worsening the already-failing contrast during hover.

### Widths are content-driven

`display: inline-block`, so width = text + `2 × 32.064px`. Observed on the homepage:

| Label | Width |
|---|---|
| `TOAST ONLINE ORDERING PICK UP AND DELIVERY` | 364px (wraps to 2 lines) |
| `Order UBEREATS TROUSDALE` | 177px |
| `Order UBEREATS INGLEWOOD` | 177px |
| `Order DOORDASH INGLEWOOD` | 270px |
| `Order Catering` | 270px |

All are **59px tall** regardless of whether the label wraps to two lines — the height is fixed, not padding-derived. (`padding: 0 32.064px` + a fixed height, so wrapped labels centre vertically and can visually crowd the box.)

---

## 5.3 Icon buttons (header social + cart)

```css
.icon-button {
  width: 40px; height: 40px;       /* cart: padding 10px 14px, pill-shaped */
  padding: 10px;
  border-radius: 48px;             /* → circle */
  background-color: transparent;
  color: #1A1362;
  box-shadow: inset 0 0 0 1px #1A1362;   /* NOT a border */
  transition: background-color 0.1s linear,
              color            0.1s linear,
              box-shadow       0.1s linear;
}

.icon-button:hover {
  background-color: #90B09D;       /* fills with sage   */
  color: #FFFFFF;                  /* glyph inverts     */
  box-shadow: none;                /* the ring vanishes */
}
```

This is the most interesting interaction on the site: on hover the **ring dissolves as the fill arrives**, so the button appears to "solidify" rather than merely tint. All three properties transition together over `0.1s linear`.

`margin-left: 21.6px` between icons. Glyph is 24×24 inside the 40×40 box.

---

## 5.4 Carousel arrows

| Property | Value |
|---|---|
| Size | **60×60** |
| `border-radius` | `50%` |
| Fill | `#90B09D` (drawn by the inner SVG, not the button's background) |
| Arrow glyph | `#FFFFFF`, a long thin left/right arrow |
| Button `background-color` | `transparent` |
| `transition` | `opacity 0.3s` |
| Position @1440 | left arrow `left: 115px`; right arrow `right: 115px`; vertically centred |
| `aria-label` | `Previous` / `Next` |

Separate `.mobile-arrow-button--left/--right` elements exist and are `0×0` on desktop.

---

## 5.5 Form controls

### Contact page fields

Theme classes in play: `form-field-style-solid`, `form-field-shape-square`, `form-field-border-all`, `form-field-hover-focus-outline`, `form-submit-button-style-label`.

```css
.form-field {
  background-color: #FAFAFA;
  color: #000000;
  border: 1px solid #000000;            /* the site's ONLY real CSS border */
  border-radius: 0;                     /* form-field-shape-square */
  padding: 10px;
  font: 400 16px/normal "Helvetica Neue", Arial, sans-serif;
  box-shadow: rgba(0,0,0,0) 0 0 0 1px;  /* transparent ring, reserved for focus */
  transition: background-color 0.15s cubic-bezier(0.33, 1, 0.68, 1);
}

.form-field:hover { background-color: rgba(250,250,250,0.604); }  /* lets the ground show through */
.form-field:focus { background-color: rgba(250,250,250,0.965);
                    outline: 2px solid #000000; }
```

Measured sizes: First/Last Name inputs **247×42**; Email input **505×42**; `textarea` **505×100**.

Labels: group label ("Name") is **16px**; sub-field labels ("First Name", "Last Name") are **12px**. All `#000000`, weight 400, Helvetica Neue. The `(required)` marker is the same black, not a red asterisk.

The hover effect is a **transparency change, not a colour change** — the field becomes 60% opaque so the section background bleeds through. The easing is `cubic-bezier(0.33, 1, 0.68, 1)` (`ease-out-cubic`), the only non-linear easing on any control.

Focus draws a **2px solid black outline**. This is the site's only real focus style; everything else falls back to the browser's `focus-visible` ring (`#005FCC`).

### Contact submit button ("Send")

```css
.form-submit {
  background-color: #1A1362;         /* navy — the section is `white-bold` */
  color: #FFFFFF;
  border: 0;
  border-radius: 0;
  padding: 19.2px 32.064px;          /* note: vertical padding, unlike .btn-primary */
  font: 700 16px "Helvetica Neue", Arial, sans-serif;
  transition: opacity 0.1s linear;
}
.form-submit:hover { opacity: 0.8; }
```

Measured **104×57**. Unlike `.sqs-block-button-element` (fixed 59px height, zero vertical padding), the form submit derives its height from `19.2px` of vertical padding.

### Newsletter block (homepage)

| | Input | Button |
|---|---|---|
| Background | `#FFFFFF` | `#90B09D` |
| Text | `#000000`, 16px | `#F5F4F3`, 16px |
| `border-radius` | `0` | `0` |
| `transition` | `background 0.3s ease-out, border 0.3s ease-out` | `opacity 0.1s linear` |
| `:hover` | — | `opacity: 0.8` |

Note the newsletter input uses a **0.3s ease-out** transition while the contact fields use **0.15s cubic-bezier**. Two different form systems.

### Newsletter pop-up (off-brand Squarespace default)

| | Value |
|---|---|
| Input | `#FFFFFF`, 341×48, `padding: 14px 15px`, 15px/300, `letter-spacing: 0.3px` |
| Button | **`#000000`**, `#FFFFFF` label, 95×48, 14px/400, `letter-spacing: 0.7px` |
| Radius | `0` on both |

---

## 5.6 What has *no* hover state

Verified by forcing `:hover` and finding **zero** computed-style deltas (beyond Squarespace's `outline: none` reset, which is not a visual state):

- **Nav links.** No underline, no colour change, no opacity change, nothing.
- **The logo.**
- **The announcement-bar close "×".**
- **Form field labels.**

> The nav-underline animation *is* defined in `site.css`:
> ```css
> .tweak-global-animations-animation-type-flex .header-nav-item:not(.header-nav-item--folder) a::after {
>   content: ''; position: absolute; width: 100%; height: 1px;
>   left: 0; bottom: .1em; background-color: currentColor;
>   transform: scalex(0); transform-origin: right;
>   transition: transform .6s cubic-bezier(.19, 1, .22, 1);
> }
> ```
> …but it is gated behind `.tweak-global-animations-animation-type-flex`, and this site runs `animation-type: none`. **The rule never applies.** Do not implement it. A rebuild that adds a nav hover underline is adding something the reference does not have.

---

## 5.7 The active-nav underline is not a border

The current page's nav item gets a 1px rule that is **neither `text-decoration` nor `border-bottom`**:

```css
.header-nav-item--active > a:not(.header-nav-folder-title) {
  background-image: linear-gradient(currentColor, currentColor);
  background-repeat: repeat-x;
  background-size: 1px 1px;
  background-position: 0 calc(100% - 0.1em);
}
```

Confirmed: `text-decoration-line: none` on both active and inactive nav items. The rule sits `0.1em` above the bottom of the content box — visually tighter to the baseline than `text-decoration: underline` would be, and it never clips descenders.

---

## 5.8 Button tokens

```css
:root {
  --radius-button: 0;
  --radius-icon-button: 48px;   /* → circle */
  --radius-arrow: 50%;

  --btn-height: 59px;
  --btn-padding-x: 32.064px;    /* 2.004rem */
  --btn-font-size: 16px;
  --btn-font-weight: 700;
  --btn-letter-spacing: 0.02em; /* 0.32px */

  /* Button fill is theme-scoped — set --btn-primary-bg per section, don't hard-code it. */
  --btn-primary-bg-default:    #90B09D;  /* no theme class, and `white` theme */
  --btn-primary-bg-white-bold: #1A1362;  /* every inner page          */
  --btn-primary-bg-dark-bold:  #1A1362;
  --btn-primary-bg-bright:     #FFFFFF;  /* sage panels (unused today) */
  --btn-primary-fg: #FFFFFF;    /* ⚠️ on sage this fails AA — prefer #1A1362 */

  --btn-newsletter-bg: #90B09D;
  --btn-newsletter-fg: #F5F4F3;
  --btn-submit-bg:  #1A1362;
  --btn-submit-fg:  #FFFFFF;

  --btn-hover-opacity: 0.8;
  --btn-transition: opacity 0.1s linear;
  --icon-transition: background-color 0.1s linear, color 0.1s linear, box-shadow 0.1s linear;
  --field-transition: background-color 0.15s cubic-bezier(0.33, 1, 0.68, 1);
  --arrow-transition: opacity 0.3s;

  --shadow-button: none;         /* there are no button shadows on this site */
}
```
