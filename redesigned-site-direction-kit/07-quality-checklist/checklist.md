# 07 — Quality Checklist

Grade the redesign against this. Every item must pass. The bar is not "does it work" — it's **"is it clearly better than the reference, and does it feel handmade rather than AI-generated?"**

---

## A. Is it better than the reference?

- [ ] **Easier to use than the original?** One obvious way to order, not five stacked buttons.
- [ ] **Navigation clearer?** ≤6 primary items; literal labels; low-traffic pages moved to footer.
- [ ] **Homepage instantly understandable?** What/why/what-can-I-do/where-to-click answered in ~5 seconds.
- [ ] **Menus actually readable?** Real text on every device — no image-only menus, no pinch-zoom.
- [ ] **Two locations made a real choice?** Correct hours/addresses/order links per location, in one canonical place.
- [ ] **No broken promises?** No Bagel Cam without a camera, no "Gallery 3," no empty Store, no "No results found."

## B. Warmth & identity

- [ ] **Colors warm and intentional?** Cream/espresso/terracotta foundation; sage & butter as pinches. No navy `#1A1362`, no cool blue-grey grounds.
- [ ] **Terracotta means action, and only action?** Not sprayed decoratively.
- [ ] **Typography human and premium?** Fraunces voice + Instrument Sans information; sentence-case headings; no ALL-CAPS walls; 16px+ body.
- [ ] **The soul survived?** Ben & Lizzy named; "Schmear Kindness" present; puns only on food; "we," reassurance before asking.
- [ ] **Star mark warmed, not a cold civic seal?**

## C. Craft details

- [ ] **Images feel real?** Warm, close-up, natural light. No AI-perfect food, no glossy stock, no unrelated lifestyle shots.
- [ ] **Buttons obvious and friendly?** Pill-shaped, terracotta, one primary per view zone.
- [ ] **Cards feel warm, not plastic?** Off-white + stone hairline + soft warm shadow. No glassmorphism.
- [ ] **Section rhythm varied?** No two identical layouts stacked; real pace down the page.
- [ ] **Motion tasteful?** Gentle once-only reveals + hover lifts. Not zero, not overdesigned. Reduced-motion respected.

## D. Mobile

- [ ] **Mobile version works beautifully?** Hero photo above text; tables become stacked rows; no horizontal scroll.
- [ ] **Drawer is simple and uncrowded?** Big tap targets, `Order online` at top, opens/closes smoothly, Esc + backdrop close, focus trapped.
- [ ] **Sticky bottom `Order online` bar** after hero scrolls out.
- [ ] **Tap targets ≥48px; inputs 16px** (no iOS zoom).

## E. Function, a11y, SEO

- [ ] **Main CTA easy to find** on every page (header + hero + order band).
- [ ] **Every page:** one `<h1>`, unique `<title>` + meta description.
- [ ] **Contrast AA** on all text; **never color-only** meaning (dietary tags carry text).
- [ ] **Keyboard-only** navigation works end to end; visible focus rings.
- [ ] **Forms:** real labels, inline validation, honeypot, visible success state.
- [ ] **JSON-LD** LocalBusiness (both locations) + Menu validates.
- [ ] **Lighthouse:** Perf ≥90, A11y ≥95, SEO 100 on `/` and `/menu`.
- [ ] **Content correct:** real menus/prices/hours/URLs; source typos fixed (Carolyn, "just as delicious," bacon, determined).

## F. The gut-check questions

- [ ] Does anything feel generic or AI-generated? (If yes — fix it. Random gradients, perfect spacing, fake startup energy, plastic cards, floating glass, boxy buttons, robotic copy, overused icons are all fails.)
- [ ] Is every section useful, or is anything there just to fill space?
- [ ] Does the site feel like a real person with taste designed it for Ben & Lizzy specifically — not a template?
- [ ] **Does it feel different from AND better than the reference?**

---

### Scoring
All of A–E must be checked to ship. Section F is the taste gate — if any F answer is "it feels generic," the build is not done regardless of the checkboxes above. When in doubt, compare side-by-side with the reference screenshots in `../../reference-site-rebuild-kit/01-reference-screenshots/` and ask: *is ours warmer, clearer, and more memorable?*
