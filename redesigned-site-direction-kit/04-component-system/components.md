# 04 — Component System

Reusable components. For each: purpose, layout, typography, colors, spacing, hover/interaction, mobile behavior. All values reference tokens in `../05-style-guide/tokens.css`.

Global defaults: radius-button `999px`, radius-card `22px`, radius-image `28px`; card = off-white fill + 1px warm-stone border + soft shadow; motion respects `prefers-reduced-motion`.

---

## 1. Header

**Purpose:** Orient + provide the persistent primary action.
**Layout:** Logo left · nav center-right · `Order online` button pinned far right. Full-width, container-max inner. Height ~76px; condenses to ~60px on scroll.
**Type:** wordmark Fraunces ~22px; nav Instrument Sans 15–16px/500.
**Colors:** cream `#F6F0E6` ground, espresso text; terracotta primary button. On scroll: add a 1px warm-stone bottom border + subtle shadow.
**Spacing:** 24px horizontal padding desktop, 16px mobile; nav-item gap 28px.
**Hover:** nav links get an animated terracotta underline (grows from left); active page underline persists.
**Mobile:** logo left, hamburger right; nav collapses into the Mobile Menu drawer. `Order online` moves into the drawer top + optional sticky bottom bar.

## 2. Footer

**Purpose:** Help users navigate + close the brand warmly.
**Layout:** dark charcoal-brown `#2C2A26` band. 4 columns desktop: (1) wordmark + one-line + socials, (2) full nav, (3) Crieve Hall location + hours, (4) Inglewood location + hours. Bottom row: `Order online` button + `Schmear Kindness` stamp + copyright.
**Type:** headings Fraunces 20px; links Instrument Sans 15px; labels uppercase 12px/0.08em.
**Colors:** cream text on charcoal; terracotta button; butter-yellow `Schmear Kindness` stamp; warm-stone hairline dividers.
**Hover:** links → butter yellow; social icons → warm circular fill.
**Mobile:** columns stack; locations become an accordion or simple stack; large tap targets.

## 3. Hero

**Purpose:** Instantly say what this is and drive the primary action.
**Layout:** 2-col desktop (text left ~55%, image right ~45%); stacked mobile (image top). Eyebrow → H1 → one-sentence sub → button pair → optional star mark.
**Type:** eyebrow uppercase 13px/0.08em terracotta; H1 Fraunces clamp(46–88px)/600, line-height 1.05; sub Instrument Sans 20–22px/1.5.
**Colors:** cream ground, espresso H1, terracotta primary + outlined secondary; image with radius-image.
**Spacing:** section padding 96/72/52; gap between columns 48px.
**Motion:** text fades up staggered on load; image scales from 1.03→1.0 subtly.
**Mobile:** image 16:10 top, then text; buttons full-width stacked.

## 4. CTA Block / Order Band

**Purpose:** The primary conversion moment ("Come see us" / "Order online").
**Layout:** full-bleed charcoal-brown band; centered heading + supporting line; either one big primary button or the two location cards (see Location Card).
**Type:** heading Fraunces clamp(40–56); support Instrument Sans 18px.
**Colors:** charcoal ground, cream text, terracotta buttons, butter accents.
**Spacing:** generous 96px vertical.
**Mobile:** stacks; buttons full-width; location cards stack.

## 5. Image Card (Gallery / Feature)

**Purpose:** Show real product/texture.
**Layout:** image in a fixed-ratio frame (`overflow:hidden`, radius-image) + optional caption below.
**Type:** caption Instrument Sans 14px, espresso 80%.
**Colors:** off-white or transparent; warm-stone border optional.
**Hover:** image scales 1.03 inside frame; caption stays put; soft shadow grows.
**Mobile:** full-width; horizontal-scroll snap for strips; lightbox on tap in gallery.

## 6. Menu / Product Card

**Purpose:** One food item, fully readable, orderable.
**Layout:** name + price on one row (price right, tabular-nums), description below, dietary tags (V/GF) as small pills, optional thumbnail left. Card or clean divided list row.
**Type:** name Fraunces 22px/500; price Instrument Sans 16–18px/600; description Instrument Sans 16px/1.55; tags uppercase 11px.
**Colors:** off-white card, espresso text, sage `#7C8A63` tag fill (light) with espresso label, warm-stone divider.
**Spacing:** 20–24px card padding; 16px between name-row and description.
**Hover:** subtle lift (in card mode); no hover dependency for info (mobile-first).
**Mobile:** stacks name over price OR keeps row with price right-aligned; thumbnail hidden if space-tight.
**Accessibility:** real text, semantic list, tags have text (not color-only) meaning.

## 7. Gallery

**Purpose:** Curated, textural proof.
**Layout:** editorial masonry (2–3 cols desktop, varied heights) with captions.
**Colors:** cream ground, image cards.
**Hover:** scale 1.03 + caption fade-in.
**Mobile:** 1–2 col masonry, lazy-load, tap → lightbox (keyboard-closable, focus-trapped, esc to close).

## 8. Contact Form

**Purpose:** Easy, trustworthy contact.
**Layout:** single column, max ~560px. Name · Email · Message. Required marked with text (not just `*`). Submit `Send`.
**Type:** labels Instrument Sans 14px/600; inputs 16px (prevents iOS zoom).
**Colors:** off-white fields, warm-stone border, terracotta focus ring; espresso text; error = terracotta text + border; success = sage confirmation.
**Spacing:** 18px between fields; 14px field padding.
**Interaction:** inline validation on blur; honeypot for spam; visible success state ("Thanks — we'll be in touch."). Reassure copy: "We'd love to hear from you."
**Mobile:** full-width fields, large tap targets, labels above inputs.
**Accessibility:** `<label>` tied to each input, `aria-invalid`, `aria-describedby` for errors.

## 9. Booking / Order Section (location-aware)

**Purpose:** Get the right order link in front of the right customer.
**Layout:** two Location Cards. Each: name, address, hours, closed-days, map link, and only the order buttons valid for that location (Crieve Hall: Toast pickup + Uber Eats Trousdale · Inglewood: Uber Eats Inglewood + DoorDash Inglewood). Catering shown as a separate secondary CTA below.
**Type:** location name Fraunces 24px; address/hours Instrument Sans 16px.
**Colors:** off-white card on cream (or on charcoal band → card becomes espresso-on-cream), terracotta buttons.
**Hover:** buttons lift; card lifts 2px.
**Mobile:** stack; buttons full-width.
**Note:** all order URLs from `../../reference-site-rebuild-kit/03-content-map/content-map.md` §3.10.

## 10. Testimonial Block

**Purpose:** Real community proof, warmly.
**Layout:** 2×2 warm cards (not an auto-carousel). Quote + attribution + small star mark.
**Type:** quote Fraunces 20–22px/400 italic-optional; attribution Instrument Sans 14px/600.
**Colors:** off-white cards, espresso quote, terracotta star, warm-stone border.
**Content:** the four real quotes (Amanda J., Rainy M., Carolyn W. [typo fixed], Janet B.).
**Mobile:** single column stack; if carousel used, manual swipe only (no autoplay), with reduced-motion respected.

## 11. Info Strip

**Purpose:** Quick orientation right under the hero.
**Layout:** horizontal row of 4 items with small icons/marks: `Two Nashville spots · Open 7 days · Pickup + delivery · Catering (48 hrs)`. Warm-stone top+bottom hairline.
**Type:** Instrument Sans 15–16px/500; labels can pair a tiny uppercase eyebrow.
**Colors:** cream ground, espresso text, terracotta icon accents.
**Hover:** whole item is a link; underline on hover.
**Mobile:** 2×2 grid; icons above text.

## 12. Mobile Menu (drawer)

**Purpose:** Simple, uncrowded mobile nav.
**Layout:** full-height cream drawer sliding from the right (or fade+scale). Top: close (×) + `Order online` primary button. Middle: large stacked nav links (Menu, Catering, Our Story, Locations, Gallery, then Gift Cards/Careers/Contact). Bottom: socials + a compact both-locations line.
**Type:** nav links Fraunces or Instrument Sans 20–22px; big tap targets (≥48px, 12px+ vertical padding).
**Colors:** cream ground, espresso links, terracotta button, warm-stone dividers.
**Motion:** slide/fade in 250ms ease-out; backdrop dims page; scroll locked while open.
**Interaction:** opens smoothly, closes via ×, backdrop tap, or Esc; focus trapped; returns focus to hamburger on close.
**Accessibility:** `aria-expanded` on trigger, `role="dialog"`, `aria-modal="true"`, focus management.

---

## Component tokens quick-reference

| Need | Token |
|---|---|
| Button radius | `--radius-button` (999px) |
| Card radius | `--radius-card` (22px) |
| Image radius | `--radius-image` (28px) |
| Section rhythm | `--space-section-desktop/tablet/mobile` |
| Max width | `--container-max` (1180px) |
| Primary action | `--color-terracotta` |
| Ink | `--color-espresso` |
| Ground | `--color-cream` / cards `--color-off-white` |
| Dark band | `--color-charcoal-brown` |
| Borders/dividers | `--color-stone` |
| Tags/support | `--color-sage` |
| Highlight/badge | `--color-butter` |
