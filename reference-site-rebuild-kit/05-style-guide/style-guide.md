# 05 — Style Guide

The formal, condensed spec. Machine-readable tokens live in `tokens.css` in this folder.
Everything below is measured, not estimated. Provenance: `00-raw-data/`.

---

## Colour tokens

| Token | Hex | Role |
|---|---|---|
| `--chb-navy` | `#1A1362` | Ink: type, seal, stamps, announcement bar, inner-page buttons |
| `--chb-sage` | `#90B09D` | Paint: hero buttons, icon-hover fill, "Come See Us" panel, heading highlights |
| `--chb-red` | `#C2202B` | **Declared in the theme, painted nowhere** |
| `--chb-paper` | `#F5F4F3` | Warm off-white: header, mobile-menu ground |
| `--color-background` | `#FFFFFF` | True page ground (shows through the footer) |
| `--color-background-cool` | `#F0F4F5` | Cool grey: newsletter + testimonial bands |
| `--color-background-field` | `#FAFAFA` | Contact form inputs |
| `--color-text-menu` | `#000000` | Mobile-menu links, footer icons, field text |

Temperature matters: `#F5F4F3` is **warm** (hue 30°) and `#F0F4F5` is **cool** (hue 192°). They sit adjacent on the homepage and the flip is intentional. Don't collapse them.

> ⚠️ `#FFFFFF` on `#90B09D` = **2.36:1**. Fails WCAG AA *and* the 3.0:1 large-text floor. Affects every homepage CTA. Recommended fix: navy label on sage → **6.76:1**.

---

## Font tokens

| Token | Value |
|---|---|
| `--font-heading` | `"Roboto Slab", Georgia, serif` — weight **400** only |
| `--font-body` | `"Helvetica Neue", Arial, Helvetica, sans-serif` — **system stack, no webfont** |
| `--fw-bold` | `700` — buttons and the pop-up title. Nothing else. |
| `--ls-button` | `0.02em` — the only tracked text on the site |
| `--lh-body` | `1.25` (20px on 16px) |

Roboto Slab for voice, Helvetica Neue for information. Total separation. `h4` is still Roboto Slab — a heading that happens to be body-sized.

### Type scale (measured)

| | 1440×900 | 834×1112 | 390×844 | line-height |
|---|---|---|---|---|
| `h1` | 64.00px | 46.02px | 46.38px | `0.88` |
| `h2` | 44.80px | 34.01px | 34.23px | `0.928` |
| `h3` | 35.20px | 28.01px | 28.15px | `0.952` |
| `h4` | 16px | 16px | 16px | `1.0` |
| body | 16px | 16px | 16px | `1.25` |
| announcement | **16px** | **13px** | **13px** | |
| mobile menu link | — | 50.04px | 33.15px | `1.0` |

Headings are **larger on a 390px phone than on an 834px tablet** — below 768px the scale keys off viewport *height*. Formula and exact CSS in `02-visual-design-audit/03-typography.md` §3.4 and in `tokens.css`.

---

## Spacing tokens

| Token | Value | @1440×900 |
|---|---|---|
| `--space-section-desktop` | `6.6vmax` | 95.04px |
| `--space-section-small` | `3.3vmax` | 47.52px |
| `--grid-gap` | `11px` | |
| `--site-gutter-mobile` | `6vw` | 23.4px @390 |
| `--header-vert-padding` | `1vw` | 14.4px |
| `--icon-gap-header` | `21.6px` | |
| `--icon-gap-footer` | `14px` | |

**Section padding is `vmax`, not `vw`.** Verified constant to three decimals across `1440×900`, `1440×2000`, `834×1112`, `600×1200`, `390×844`.

---

## Layout tokens

| Token | Value |
|---|---|
| `--max-page-width` | **1115px** (= 24 × 35.9166px + 23 × 11px) |
| Grid | 24 cols ≥768px · 8 cols ≤767px · always `N + 2` tracks |
| `--header-height-desktop` | 220px (146 logo + 2×14.4 pad + 46 bar) |
| `--header-height-mobile` | 164px |
| `--z-header` / `--z-announcement` / `--z-popup` | `10` / `10000` / `11000` |

### Breakpoints — there are two, and they do not coincide

| Breakpoint | Governs |
|---|---|
| **767 / 768px** | Grid: 8 → 24 columns |
| **799 / 800px** | Header: burger → desktop nav |
| **`pointer: coarse` and ≤1024px** | Header: burger, regardless of the 799px rule |

Between 768–799px the site runs the **desktop grid with the mobile burger**. A real iPad (834px, touch) shows the burger; a desktop window at 834px shows the full nav.

---

## Border radius tokens

```css
--radius-button: 0;   --radius-image: 0;   --radius-field: 0;
--radius-icon-button: 48px;   /* circle */   --radius-arrow: 50%;
```

**Every button, image, field and section on the site is square.** The only curves are the circular seal, the 40×40 icon buttons and the 60×60 carousel arrows.

---

## Shadow tokens

```css
--shadow-button: none;  --shadow-image: none;  --shadow-section: none;
--shadow-popup: 2px 2px 20px 0 rgba(121,121,121,0.17);   /* the ONLY shadow */
```

Things that look like borders but aren't:
- Header icon ring → `box-shadow: inset 0 0 0 1px #1A1362`
- Active nav underline → `linear-gradient(currentColor, currentColor)` at `background-size: 1px 1px; background-position: 0 calc(100% - 0.1em)`

The **one real CSS border** on the site: contact form fields, `1px solid #000000`.

---

## Button styles

```css
height: 59px;  padding: 0 32.064px;  border: 0;  border-radius: 0;
font: 700 16px "Helvetica Neue", Arial, sans-serif;  letter-spacing: 0.02em;
transition: opacity 0.1s linear;
:hover { opacity: 0.8; }
```

**Hover is `opacity`, not colour.** Buttons sit on photos and on flat colour; a hard-coded hover colour will be wrong everywhere but one place.

Fill is **theme-scoped**:

| Section theme | Button fill |
|---|---|
| *(none)* / `white` | `#90B09D` sage |
| `white-bold` / `dark-bold` | `#1A1362` navy |
| `bright` | `#FFFFFF` |

Homepage hero = sage. Every inner page = navy. Same component.

Form submit is a different element: `padding: 19.2px 32.064px` (height derived from padding, 104×57), navy, `:hover { opacity: 0.8 }`.

---

## Icon button

```css
width: 40px; height: 40px; padding: 10px; border-radius: 48px;
background: transparent; color: #1A1362; box-shadow: inset 0 0 0 1px #1A1362;
transition: background-color .1s linear, color .1s linear, box-shadow .1s linear;
:hover { background: #90B09D; color: #FFF; box-shadow: none; }
```

The ring **dissolves** as the fill arrives. All three properties animate together.

---

## Image styles

- `border-radius: 0`, `box-shadow: none`, `filter: none`, no overlay, no gradient scrim — **on every image, every page.**
- `object-fit: cover` for media; `contain` for logos, wordmarks and menu art.
- `object-position: 50% 50%`.
- `srcset` widths `100/300/500/750/1000/1500/2500`.

---

## Component rules

| Rule | |
|---|---|
| **No cards.** | No elevated surface exists anywhere. |
| **No dropdowns.** | Nav is flat, 8 items. |
| **No footer text.** | Seal + 3 black icons. Zero characters. |
| **Nav has no hover state.** | Verified by forcing `:hover` — zero computed deltas. |
| **Header never changes on scroll.** | Fixed and opaque from first paint. |
| **Sage highlight** behind inner-page headings | `0.4em` bar, `linecap: square`, **behind** the glyphs, no draw animation. |

---

## Responsive rules

1. `≤767px` → 8-column grid, `6vw` gutters, everything 1-up.
2. `≤799px` (or touch `≤1024px`) → burger menu; announcement bar re-themes to **black** with `#F5F4F3` text when the menu opens.
3. 2-up blocks collapse to **image-above-text**, never text-above-image.
4. Announcement-bar text drops 16px → 13px below 800px.
5. Testimonial arrows move from the sides to **below** the attribution.
6. Section padding stays `6.6vmax` at every size.
7. Catering more than doubles in height on mobile (2111px → 4752px). Budget for it.

---

## Motion rules

**Global animations are disabled on the reference site.** No scroll reveals, no parallax, no sticky-header transform, no nav underline animation. The complete motion inventory:

| Element | Property | Duration | Easing |
|---|---|---|---|
| Buttons | `opacity → 0.8` | `0.1s` | `linear` |
| Header icons | `background-color`, `color`, `box-shadow` | `0.1s` | `linear` |
| Contact fields | `background-color` | `0.15s` | `cubic-bezier(0.33, 1, 0.68, 1)` |
| Newsletter input | `background`, `border` | `0.3s` | `ease-out` |
| Carousel arrows | `opacity` | `0.3s` | `ease` |

Adding tasteful scroll-reveals will make the rebuild **feel wrong**. The stillness is the design.
