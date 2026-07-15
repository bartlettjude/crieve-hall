# 08 — Animations and Interactions

## 8.0 The headline finding

**Global animations are switched off at the platform level.**

```json
"tweak-global-animations-enabled": "false",
"tweak-global-animations-animation-type": "none",
"tweak-global-animations-animation-style": "fade",
"tweak-global-animations-animation-duration": "0.1s",
"tweak-global-animations-animation-delay": "0.1s",
"tweak-global-animations-animation-curve": "ease"
```

Consequences, all verified:

- **No scroll reveals.** Nothing fades, slides, or scales into view as you scroll. Ever.
- **No page-load animation** beyond the browser's normal paint.
- **No parallax.**
- **No sticky-header transformation** — the header does not shrink, gain a shadow, or change background on scroll (screenshot at `scrollY = 1400` is pixel-identical to `scrollY = 0` in the header region).
- **No nav hover underline** — the rule exists in CSS but is gated behind `animation-type: flex`, which is not active.

The `style: fade`, `duration: 0.1s` and `curve: ease` values are **inert leftovers**. `enabled: false` and `type: none` mean nothing reads them. Do not implement a 0.1s fade-in reveal because you saw those numbers.

> This stillness is a design decision, not an omission. A rebuild that tastefully adds `IntersectionObserver` fade-ups will *feel wrong* — it converts a printed-poster aesthetic into a generic 2020s marketing site. If the client wants motion, that is a scope change, not a fidelity improvement.

---

## 8.1 The complete motion inventory

This is **everything that moves** on the entire site. There are six items.

| # | Element | Trigger | Property | Duration | Easing |
|---|---|---|---|---|---|
| 1 | Primary / submit / newsletter button | `:hover` | `opacity: 1 → 0.8` | `0.1s` | `linear` |
| 2 | Header social + cart icon | `:hover` | `background-color`, `color`, `box-shadow` | `0.1s` each | `linear` |
| 3 | Contact form field | `:hover` / `:focus` | `background-color` | `0.15s` | `cubic-bezier(0.33, 1, 0.68, 1)` |
| 4 | Newsletter input | `:focus` | `background`, `border` | `0.3s` | `ease-out` |
| 5 | Testimonial carousel arrow | `:hover` | `opacity` | `0.3s` | (unspecified → `ease`) |
| 6 | Mobile menu | burger tap | overlay open/close + theme swap | — | — |

Plus the newsletter pop-up, which appears on a timer (see §8.6).

---

## 8.2 Button hover — `opacity`, not colour

```css
transition-property: opacity;
transition-duration: 0.1s;
transition-timing-function: linear;
/* :hover → opacity: 0.8 */
```

Nothing else changes: no `transform`, no `box-shadow`, no `background-color`, no `filter`. Confirmed by forcing `:hover` via CDP and diffing all 18 tracked properties.

`0.1s linear` is very fast — effectively an instant state flip with just enough smoothing to avoid a hard snap. Do not "improve" it to `200ms ease-out`.

---

## 8.3 Icon hover — the ring dissolve

```css
transition: background-color 0.1s linear,
            color            0.1s linear,
            box-shadow       0.1s linear;
```

| | Base | `:hover` |
|---|---|---|
| `background-color` | `transparent` | `#90B09D` |
| `color` (glyph) | `#1A1362` | `#FFFFFF` |
| `box-shadow` | `inset 0 0 0 1px #1A1362` | `none` |

All three animate simultaneously over 0.1s. The 1px navy ring **fades out as the sage fill fades in**, so the control reads as filling in rather than tinting. Because `box-shadow` is animatable, this genuinely transitions — it does not pop.

---

## 8.4 Form-field focus

```css
/* Contact page */
transition: background-color 0.15s cubic-bezier(0.33, 1, 0.68, 1);   /* ease-out-cubic */

:hover { background-color: rgba(250,250,250,0.604); }  /* 60% opaque */
:focus { background-color: rgba(250,250,250,0.965);    /* ~opaque   */
         outline: 2px solid #000000; }
```

The hover state makes the field **more transparent**, not darker — the section ground bleeds through. This is the only `cubic-bezier` easing anywhere on the site.

The newsletter block's input uses a **different** system: `transition: background 0.3s ease-out, border 0.3s ease-out`, and shows no computed change on focus beyond the browser's `focus-visible` ring.

---

## 8.5 Mobile menu open/close

Trigger: `.header-burger-btn` tap. Toggles `header--menu-open` on `<body>`.

What changes:

| | Closed | Open |
|---|---|---|
| Announcement bar bg | `#1A1362` | **`#000000`** |
| Announcement bar text | `#FFFFFF` | **`#F5F4F3`** |
| Header classes | `bright-inverse header theme-col--primary` | `header theme-col--primary` |
| Overlay `.header-menu` | `visibility: hidden` | `position: fixed`, `opacity: 1`, `z-index: 1` |
| `.header-menu-bg` | — | `#F5F4F3`, full viewport |
| Nav links | — | `#000000`, Helvetica Neue, **33.15px** @390×844 / **50.04px** @834 |
| Burger glyph | ☰ | ✕ |

Layout of the open menu (390×844):
- Announcement bar stays pinned at top (53px).
- Logo top-left (~64px), cart pill and ✕ top-right.
- 8 nav links, **centred**, stacked, `line-height: 1.0`, starting ~240px from top.
- 3 social icons in a centred row at the bottom.
- `.header-menu-nav-folder` is `overflow: hidden scroll` — the link list scrolls if it overflows.

The `bright-inverse` class dropping off the header on open is what re-themes the announcement bar to black. Reproduce by scoping announcement-bar colours to `body:not(.menu-open)`.

> **Rendering note for anyone screenshotting this:** headless Chrome drops the composited menu overlay unless you launch with `--run-all-compositor-stages-before-draw --disable-threaded-animation` and capture the plain viewport (`captureBeyondViewport: true` renders the fixed overlay in the wrong place or not at all). The reference shots in `01-reference-screenshots/states/` were captured that way. See `00-raw-data/shot.mjs`.

---

## 8.6 Newsletter pop-up

- Appears **on a delay after load** (observed between ~2s and ~8s; it is Squarespace's stock timed promotional pop-up, and it did not appear at all in a browser profile that had previously dismissed it — dismissal is persisted).
- `z-index: 11000` — above the announcement bar (`10000`) and the header (`10`).
- Scrim: `rgba(0, 0, 0, 0.21)` over the full viewport.
- Panel: **620×432**, `#EFE1D2`, `border-radius: 0`, `box-shadow: 2px 2px 20px 0 rgba(121,121,121,0.17)`.
  - This is the **only box-shadow on the entire site.**
- Close: 35×35, glyph `#ABABAB`, top-right of the panel.
- No entrance animation was observable; it is present or absent.

---

## 8.7 Scroll behaviour

- `scroll-behavior`: browser default (no smooth scrolling declared).
- The header is `position: fixed` from the very first paint — it is **not** a "becomes sticky after Npx" header.
- Squarespace reserves the header's space on the first section rather than overlapping it:
  ```css
  main .sections:first-child .page-section:first-child { padding-top: 100px; }
  .announcement-bar-reserved-space main .sections:first-child .page-section:first-child {
    padding-top: calc(2.3em + 100px);
  }
  ```
  Measured hero `padding-top` at 1440px: **220.375px**.
- No scroll-linked effects of any kind.

---

## 8.8 Reduced motion

`site.css` contains `@media (prefers-reduced-motion: reduce)` blocks (Squarespace ships them), but since the site's only motion is sub-200ms opacity/colour fades, honouring reduced-motion is essentially a no-op here. Ship the media query anyway.

---

## 8.9 Motion tokens

```css
:root {
  /* The complete motion system. Six values. */
  --dur-instant: 0.1s;    /* buttons, icon hover */
  --dur-field:   0.15s;   /* contact form fields */
  --dur-slow:    0.3s;    /* newsletter input, carousel arrows */

  --ease-linear: linear;                            /* buttons + icons */
  --ease-field:  cubic-bezier(0.33, 1, 0.68, 1);    /* ease-out-cubic, contact fields only */
  --ease-out:    ease-out;                          /* newsletter input */

  --btn-hover-opacity: 0.8;

  /* Explicitly NOT part of this design system: */
  /* --scroll-reveal, --parallax, --sticky-shrink, --nav-underline-hover */
}
```
