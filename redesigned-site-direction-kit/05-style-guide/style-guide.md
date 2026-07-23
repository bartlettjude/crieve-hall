# 05 — Style Guide

The single source of truth for the redesign. Machine-readable tokens live in `tokens.css` (copy-paste ready). This file explains how to use them.

---

## 5.1 Color

```css
--color-cream:          #F6F0E6;  /* page background */
--color-off-white:      #FFFDF8;  /* cards, clean content */
--color-espresso:       #221A14;  /* primary text, nav, footer */
--color-charcoal-brown: #2C2A26;  /* strong dark sections */
--color-terracotta:     #A84E36;  /* primary action + accents */
--color-sage:           #7C8A63;  /* secondary accent, tags */
--color-butter:         #E7C76E;  /* sparing highlight / badge / focus ring */
--color-stone:          #D8CCBA;  /* borders, dividers, layering */
```

**Roles (do not reassign):**
- Cream / off-white = grounds only.
- Espresso = ink. Charcoal-brown = dark bands.
- **Terracotta = the only "click me" color.** Never decorative.
- Sage = calm support + tags. Butter = a pinch, never a base. Stone = lines & layering.

**Ratio target:** ~60% cream/off-white · 25% espresso/charcoal · 10% terracotta · 5% sage+butter+stone.

**Verified contrast:**
| Pair | Ratio | Verdict |
|---|---|---|
| Espresso on cream | ~13:1 | ✅ AAA |
| Off-white on terracotta | ~4.9:1 | ✅ AA (buttons/large) |
| Espresso on sage | ~4.3:1 | ⚠️ large text/labels only |
| Cream on charcoal-brown | ~12:1 | ✅ AAA |
| Terracotta on cream (small text) | <3:1 | ❌ never — terracotta is a fill, not small-text color |

## 5.2 Typography

```css
--font-heading: "Fraunces", "Lora", serif;      /* voice */
--font-body:    "Instrument Sans", "Inter", sans-serif; /* information */
```

- **Fraunces** — hero, section headings, product names, quotes. Sentence case. Negative tracking (-0.01em) at hero size, line-height ~1.1.
- **Instrument Sans** — body, nav, buttons, labels, prices, forms. Body line-height 1.65.
- **Scale:** hero clamp 42→88px · section 32→56px · subhead 22→28px · body 17–18px · nav 15px · button 16px · label 12px uppercase 0.08em.
- 16px minimum for anything a customer reads. ALL-CAPS only for tiny eyebrow/tag labels.
- **Voice/information split (from the reference, warmed up):** item *names* in Fraunces; *descriptions + prices* in Instrument Sans.

Load fonts locally or via a self-hosted/allowed source with `font-display: swap`. Preload the hero weights.

## 5.3 Spacing & layout

```css
--space-section-desktop: 96px;
--space-section-tablet:  72px;
--space-section-mobile:  52px;
--container-max: 1180px;
```

- Content sits in `--container-max`; color bands break full-bleed, content stays contained.
- Vary section types (band → two-col → image feature → card grid → dark CTA). Never two identical layouts adjacent.
- Organic, purposeful spacing. No empty giant sections, no cramped ones.

## 5.4 Radius & shape

```css
--radius-button: 999px;  /* pills */
--radius-card:   22px;
--radius-image:  28px;
--radius-input:  12px;
```
Soft, friendly, handcrafted. No sharp corporate corners (the reference's square corners are explicitly rejected). Circles reserved for the star mark and icon buttons.

## 5.5 Elevation

Warm, soft shadows only — tinted with espresso, never pure black.
```css
--shadow-sm: 0 1px 2px rgba(34,26,20,.06);
--shadow-md: 0 6px 18px rgba(34,26,20,.10);
--shadow-lg: 0 14px 40px rgba(34,26,20,.14);
```
No glassmorphism, no floating glass panels, no plastic cards.

## 5.6 Buttons

Primary = terracotta fill / off-white text / pill / lift-on-hover. Secondary = outlined espresso / stone-fill on hover. One primary per view zone. Focus-visible = 3px butter ring, offset 2px. Full specs in `tokens.css` (`.btn`, `.btn--primary`, `.btn--secondary`).

## 5.7 Motion

```css
--ease: cubic-bezier(0.22,0.61,0.36,1);
--dur-fast:150ms; --dur:300ms; --dur-slow:500ms;
```
Scroll reveal (fade up 14px, once, staggered ~60ms) · hover lifts (button 1px, card 3px, image scale 1.03 inside frame) · header condense · drawer slide 250ms. **Respect `prefers-reduced-motion`** — `tokens.css` already disables transforms/reveals under it. No autoplay carousels, parallax, or bounce.

## 5.8 Imagery

Warm, real, close-up, natural light. Rounded frames (`--radius-image`) or natural full-bleed crops. Optional 3–5% paper-grain on hero. No AI-perfect food, no glossy stock, no unrelated lifestyle. Always `width`/`height` set, `loading="lazy"` below the fold, meaningful `alt`.

## 5.9 Iconography & mark

Hand-drawn star (terracotta/espresso), soft-stamped edge — the warmed evolution of the reference's Tennessee three-star seal. `Schmear Kindness` recurring stamp (butter/terracotta) in footer + one homepage moment. Line icons, warm, minimal, consistent weight — never a generic icon-font dump.

## 5.10 Voice (quick card)

Say "we." Name Ben & Lizzy. Pun only on food. Reassure before asking. Flat plain sentences for hours/addresses/allergens. Never: "elevate," "premier destination," urgency, scarcity, discounts. Signatures: "Boiled & Baked Fresh Daily," "Schmear Kindness," "Come see us," "Don't worry, we aren't spammers." Fix source typos (Carolyn, "just as delicious," bacon, determined).

## 5.11 Do / Don't

| Do | Don't |
|---|---|
| Warm cream grounds | Cool blue-grey grounds (`#F0F4F5`) |
| Espresso ink | Navy `#1A1362` ink |
| Terracotta = action only | Terracotta everywhere |
| Soft pill buttons | Square corporate buttons |
| Real text menus | Image-only menus |
| One primary action | Five stacked order buttons |
| Gentle, once-only motion | Zero motion OR overdesigned motion |
| Sentence-case headings | ALL-CAPS everywhere |
| Varied section rhythm | Identical stacked bands |
