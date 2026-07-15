# 02 — Colour Palette

Every value below was taken from `getComputedStyle()` on the live DOM and then **independently verified** by sampling raw pixels out of the rendered PNG screenshots (`00-raw-data/pxsample.py`). Where the two agree the value is exact, not eyeballed.

---

## 2.1 Palette seeds (the source of truth)

Squarespace generates the whole theme from five HSL seed variables. These are the true tokens; everything else is derived.

| Token | HSL (as authored) | Hex | Verified by pixel sample |
|---|---|---|---|
| `--accent-hsl` | `245.32, 67.52%, 22.94%` | **`#1A1362`** | ✅ `(20,20)` announcement bar |
| `--lightAccent-hsl` | `144.38, 16.84%, 62.75%` | **`#90B09D`** | ✅ `(300,560)` button fill |
| `--darkAccent-hsl` | `355.93, 71.68%, 44.31%` | **`#C2202B`** | ⚠️ **declared but never painted** |
| `--white-hsl` | `30, 9.09%, 95.69%` | **`#F5F4F3`** | ✅ `(700,120)` header bg |
| `--black-hsl` | `0, 0%, 0%` | **`#000000`** | ✅ footer icons |

> **`#C2202B` (brand red) is defined in the theme and used nowhere on any of the 10 pages audited.** It is a latent brand colour. Do not introduce it in the rebuild unless asked — but know it exists.

---

## 2.2 Full colour inventory

### Brand / ink

#### `#1A1362` — Navy (the ink colour)
- **Role:** Primary text, the seal, the stamps, announcement bar ground, form submit button.
- **Frequency:** Dominant. Every heading, every nav link, every body paragraph on light grounds.
- **Appears in:**
  - Announcement bar background (full width, 46px tall desktop / 53px mobile)
  - All `h1`–`h4` on light sections
  - Nav links, active and inactive
  - Header social icons (glyph + 1px ring)
  - Header cart icon (glyph + 1px ring + count numeral)
  - Body paragraphs on `#F0F4F5` and `#FFFFFF`
  - Contact-form submit button background
  - Testimonial quote text and attribution
  - The seal's navy field and all stamp ink
- **Visual role:** This is "printed ink". It never indicates interactivity.

#### `#90B09D` — Sage (the interaction colour, on light-themed sections)
- **Role:** Button fill on default/`white`-themed sections. Every icon hover fill. The "Come See Us" panel.
- **Frequency:** High but concentrated — 5 buttons in the hero, 1 newsletter button, 1 full-bleed panel, 2 carousel arrows.
- **Appears in:**
  - `.sqs-block-button-element` backgrounds **on the homepage hero only** — inner-page buttons are navy (see below)
  - Newsletter "Sign Up" button background
  - "Come See Us" + Inglewood full-bleed section backgrounds (669px + 594px tall desktop)
  - Header social + cart icon **hover** background fill
  - Testimonial carousel arrow circles (60×60)
  - The seal's outer ring
  - The highlight bar behind the word "BAGELS" in the hero wordmark PNG, and behind inner-page headings
- **Visual role:** Affordance and the brand's one "paint" colour.

> **Important:** sage is *not* the universal button colour. `--primaryButtonBackgroundColor` is redefined by each section's colour-theme class, so the same button component renders **sage** on the homepage hero and **navy `#1A1362`** on every inner page (`white-bold` theme). Full table in `05-buttons-and-ctas.md` §5.1.

#### `#C2202B` — Brand red
- **Role:** None, currently. Declared as `--darkAccent`.
- **Frequency:** **Zero painted occurrences** across all 10 audited pages.

### Grounds / paper

#### `#FFFFFF` — Pure white
- **Role:** The true page background (`body`/site ground).
- **Appears in:** Footer band (367px tall — the footer's own background is transparent, so white shows through), form field text ground in newsletter block, and the sole background behind all transparent sections.
- **Verified:** pixel sample `(100,4560)`, `(1350,4600)`, `(720,4560)` → all exactly `#FFFFFF`.

#### `#F5F4F3` — Warm off-white ("paper")
- **Role:** The header band; the mobile-menu overlay ground.
- **Note:** Subtly *warm* (hue 30°, 9% sat). Against the pure-white footer it is visibly creamier. Do not substitute `#FFFFFF`.
- **Also used as:** text colour of the newsletter "Sign Up" button (`#F5F4F3`, **not** `#FFFFFF`), and the announcement-bar text when the mobile menu is open.

#### `#F0F4F5` — Pale cool blue-grey
- **Role:** Section background for the newsletter block and the testimonial block.
- **Note:** This is a *cool* grey (hue 192°), the exact opposite temperature of `#F5F4F3`. The two are adjacent on the page and the temperature flip is intentional.
- **Authored as:** `hsla(192, 20%, 95.098%, 1)`.

#### `#FAFAFA` — Form-field grey
- **Role:** Background of every `input` and `textarea` on the Contact page.
- **Hover:** drops to `rgba(250,250,250,0.604)`.
- **Focus:** rises to `rgba(250,250,250,0.965)`.

### Type colours

| Hex | Where | Notes |
|---|---|---|
| `#1A1362` | Headings, body, nav, quotes | Navy ink |
| `#FFFFFF` | Announcement-bar text; `h1 "Come See Us"`; button labels; body copy on the sage panel | |
| `#F5F4F3` | Newsletter "Sign Up" button label | **Not** pure white — 1 step warmer |
| `#000000` | Mobile-menu nav links; footer social icons; form-field text; newsletter-input text | |
| `#1A1A1A` | Pop-up title | Off-brand near-black |
| `#333333` | Pop-up body copy | Off-brand |
| `#ABABAB` | Pop-up close "×" | |

### Overlays

| Hex / rgba | Where |
|---|---|
| `rgba(0,0,0,0.21)` | Newsletter pop-up scrim over the page |
| `#EFE1D2` | Newsletter pop-up panel (tan/cream, appears nowhere else) |
| `rgba(121,121,121,0.17)` | The site's **only** box-shadow (pop-up panel: `2px 2px 20px 0`) |

### Borders

There is exactly **one real CSS border on the whole site**:

- **Form fields** (Contact page `input` / `textarea`): `border: 1px solid #000000`, `border-radius: 0`, on a `#FAFAFA` ground. Driven by the `form-field-border-all` + `form-field-style-solid` + `form-field-shape-square` theme classes.

Everything else that *looks* like a border isn't:
- Header icon buttons + cart: `box-shadow: inset 0 0 0 1px #1A1362` — an **inset 1px ring**, not `border`. (Reproducing it with `border` changes the box model and shifts the nav.)
- Active nav item underline: `background-image: linear-gradient(currentColor, currentColor)` at `background-size: 1px 1px; background-position: 0 calc(100% - 0.1em)` — a **1px painted gradient**, not `text-decoration` and not `border-bottom`.
- Form fields *also* carry `box-shadow: rgba(0,0,0,0) 0 0 0 1px` — a transparent ring reserved for the focus state, layered on top of the real border.
- Buttons: `border: 0px solid` — declared, zero-width.

### Announcement bar (state-dependent)

| State | Background | Text |
|---|---|---|
| Default (all viewports) | `#1A1362` | `#FFFFFF` |
| **Mobile menu open** | `#000000` | `#F5F4F3` |

---

## 2.3 Frequency ranking (painted elements, homepage desktop)

Measured by walking every element with a non-zero bounding box and tallying computed background/text/border colours.

| Rank | Colour | Dominant role |
|---|---|---|
| 1 | `#1A1362` | Text (overwhelming majority of all painted text) |
| 2 | `#FFFFFF` | Ground + inverse text |
| 3 | `#90B09D` | Button/panel fills |
| 4 | `#F5F4F3` | Header ground |
| 5 | `#F0F4F5` | Two section grounds |
| 6 | `#000000` | Footer icons only |

---

## 2.4 Contrast audit (WCAG 2.1)

Computed with the WCAG 2.1 relative-luminance formula (script: `00-raw-data/contrast.py`).

| Pair | Ratio | AA normal (4.5) | AA large (3.0) |
|---|---|---|---|
| `#1A1362` on `#FFFFFF` | **15.99:1** | ✅ | ✅ |
| `#1A1362` on `#F5F4F3` | **14.55:1** | ✅ | ✅ |
| `#1A1362` on `#F0F4F5` | **14.44:1** | ✅ | ✅ |
| `#1A1362` on `#FAFAFA` | **15.32:1** | ✅ | ✅ |
| `#FFFFFF` on `#1A1362` | **15.99:1** | ✅ | ✅ |
| **`#FFFFFF` on `#90B09D`** | **2.36:1** | ❌ **FAIL** | ❌ **FAIL** |
| **`#F5F4F3` on `#90B09D`** | **2.15:1** | ❌ **FAIL** | ❌ **FAIL** |
| `#1A1362` on `#90B09D` | 6.76:1 | ✅ | ✅ |
| `#000000` on `#F5F4F3` | 19.12:1 | ✅ | ✅ |
| `#1A1A1A` on `#EFE1D2` (pop-up) | 13.57:1 | ✅ | ✅ |
| `#333333` on `#EFE1D2` (pop-up) | 9.85:1 | ✅ | ✅ |

> ### ⚠️ The single biggest accessibility defect on the site
> **White text on the sage button fails WCAG AA badly — 2.36:1 against a 4.5:1 requirement.** It does not even clear the 3.0:1 large-text floor. This affects *every call-to-action on the site*: all five hero order buttons, the newsletter sign-up, and the body copy on the "Come See Us" panel.
>
> The newsletter button is marginally worse still (`#F5F4F3` on sage = **2.15:1**).
>
> Two ways out, both preserving the look:
> - **Swap the label to navy `#1A1362` on sage → 6.76:1.** Comfortably AA, needs no colour change, and echoes how the seal's own navy field sits inside its sage ring. This is the recommended fix.
> - **Darken the sage to `#5F7D6C`**, which carries white text at exactly **4.53:1**. Passes, but visibly shifts the brand colour.
>
> Flag this to the client rather than silently "fixing" it or silently copying it.

---

## 2.5 CSS custom properties

Copy-paste ready. Also in `05-style-guide/tokens.css`.

```css
:root {
  /* ---- Palette seeds (Squarespace theme roots) ---- */
  --chb-navy:            #1A1362;  /* accent      — ink, type, seal, announcement bar */
  --chb-sage:            #90B09D;  /* lightAccent — the only interactive colour        */
  --chb-red:             #C2202B;  /* darkAccent  — DECLARED, NEVER PAINTED            */
  --chb-paper:           #F5F4F3;  /* white       — warm off-white, header ground      */
  --chb-black:           #000000;

  /* ---- Grounds ---- */
  --chb-bg-page:         #FFFFFF;  /* true page background, shows through footer */
  --chb-bg-header:       #F5F4F3;
  --chb-bg-section-cool: #F0F4F5;  /* newsletter + testimonial bands (cool grey)  */
  --chb-bg-section-sage: #90B09D;  /* "Come See Us"                               */
  --chb-bg-field:        #FAFAFA;  /* contact form inputs                          */

  /* ---- Type ---- */
  --chb-text:            #1A1362;
  --chb-text-inverse:    #FFFFFF;
  --chb-text-on-sage:    #FFFFFF;  /* ⚠️ 2.35:1 — fails WCAG AA. Prefer var(--chb-navy). */
  --chb-text-menu:       #000000;  /* mobile menu links */
  --chb-btn-label-warm:  #F5F4F3;  /* newsletter Sign Up label */

  /* ---- Announcement bar ---- */
  --chb-announce-bg:            #1A1362;
  --chb-announce-text:          #FFFFFF;
  --chb-announce-bg-menu-open:  #000000;
  --chb-announce-text-menu-open:#F5F4F3;

  /* ---- Pop-up (off-brand Squarespace default; reproduce only for fidelity) ---- */
  --chb-popup-panel:     #EFE1D2;
  --chb-popup-scrim:     rgba(0, 0, 0, 0.21);
  --chb-popup-title:     #1A1A1A;
  --chb-popup-body:      #333333;
  --chb-popup-button:    #000000;
  --chb-popup-close:     #ABABAB;
  --chb-popup-shadow:    2px 2px 20px 0 rgba(121, 121, 121, 0.17);

  /* ---- Rings (there are no real borders on this site) ---- */
  --chb-ring-icon:       inset 0 0 0 1px #1A1362;
}
```
