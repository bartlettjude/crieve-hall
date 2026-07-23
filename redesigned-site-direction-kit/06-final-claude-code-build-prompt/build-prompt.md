# 06 — Final Build Prompt (hand this to a coding agent)

Paste everything below the line into a fresh coding-agent session, from inside `~/crieve-hall-bagel-rebuild/`. It references the other kit files by path — keep the kit next to the build.

---

## BUILD PROMPT — Crieve Hall Bagel Co. (redesign)

> **Do not clone the reference site. Use it only as research. Build a better, warmer, easier-to-use redesign with an original visual identity. The final site should feel handcrafted, welcoming, clear, and specific to this business. It must not look AI-generated.**

You are building a brand-new website for **Crieve Hall Bagel Co.**, a neighborhood sourdough bagel shop with two Nashville locations, founded by Ben & Lizzy in their home kitchen. This is a **redesign**, not a rebuild of the reference at crievehallbagel.co.

### Read first (in this repo)
- `redesigned-site-direction-kit/02-new-brand-direction/brand-direction.md` — the identity.
- `redesigned-site-direction-kit/05-style-guide/style-guide.md` + `05-style-guide/tokens.css` — colors, type, spacing, motion. **Import `tokens.css` verbatim.**
- `redesigned-site-direction-kit/03-page-by-page-redesign/page-blueprints.md` — every page's structure.
- `redesigned-site-direction-kit/04-component-system/components.md` — every component spec.
- `reference-site-rebuild-kit/03-content-map/content-map.md` — **all real content**: menus, prices, hours, addresses, testimonials, tone rules, and every real order URL. Use this for copy; do not invent menu items or prices.

### Tech stack
- **Astro** (static, content-driven, fast, minimal JS) — matches the existing `site/` scaffold in this repo; reuse it if suitable.
- Plain CSS with the design tokens (no Tailwind required); small vanilla JS or Astro islands only where interaction demands (mobile drawer, scroll reveal, gallery lightbox, form validation).
- Self-hosted fonts (Fraunces, Instrument Sans) with `font-display: swap`; preload hero weights.
- No heavy frameworks, no CSS-in-JS, no component libraries that impose their own look.

### Folder structure
```
site/
  src/
    styles/tokens.css        # copy from kit 05, import globally
    styles/global.css        # base + utilities built on tokens
    data/menu.ts             # STRUCTURED menu data (food, drink, catering) — NOT images
    data/locations.ts        # canonical addresses, hours, closed-days, per-location order URLs
    data/testimonials.ts     # the four real quotes (Carolyn fixed)
    data/nav.ts              # primary + footer nav
    components/  Header, Footer, Hero, InfoStrip, MenuCard, MenuSection,
                 LocationCard, OrderBand, Gallery, Lightbox, Testimonials,
                 Newsletter, ContactForm, MobileMenu, StarMark, Badge
    layouts/BaseLayout.astro # head/SEO, header, footer, announcement bar
    pages/  index, menu, catering, our-story, locations, gallery,
            contact, gift-cards, careers
  public/  images/, fonts/, favicon
```

### Pages to build
`/` `/menu` `/catering` `/our-story` `/locations` `/gallery` `/contact` `/gift-cards` `/careers`.
**Do NOT build** `/bagel-cam` (broken feature), the `/home` duplicate, or empty `/store` (footer link to Toast instead until stocked). Follow section orders in `page-blueprints.md` exactly.

### Components
Build all of `04-component-system/components.md`. Key rules:
- **Header:** persistent `Order online` primary button; sticky + condense on scroll.
- **Hero:** text left / photo right desktop; stacked mobile; ONE primary + one secondary.
- **Menu:** rendered from `menu.ts` as real, semantic, accessible HTML — never images. Dietary tags (V/GF) as text pills. Sticky category nav.
- **LocationCard / OrderBand:** each location shows only its valid order links (Crieve Hall → Toast pickup + Uber Eats Trousdale; Inglewood → Uber Eats Inglewood + DoorDash Inglewood; catering → Google Form, secondary).
- **MobileMenu:** full-height cream drawer, `aria-modal`, focus trap, Esc/backdrop close, big tap targets, `Order online` at top.

### CSS variables
Use `tokens.css` from the kit as-is. Do not redefine colors inline. Terracotta is the only action color.

### Responsive behavior
- Mobile-first. Breakpoints ~640 / 1024. Fluid type via the `clamp()` tokens.
- Hero photo above text on mobile; info strip → 2×2; cards stack; tables → stacked labeled rows (no horizontal scroll); gallery → 1–2 col masonry.
- Sticky bottom `Order online` bar on mobile after the hero scrolls out.
- Tap targets ≥48px; inputs 16px (prevent iOS zoom).

### Accessibility (WCAG 2.1 AA)
- One `<h1>` per page; logical heading order; landmark elements (`header/nav/main/footer`).
- All text meets AA contrast (see style guide 5.1). Never convey meaning by color alone (dietary tags carry text).
- Every input has a real `<label>`; errors via `aria-describedby`/`aria-invalid`; visible focus rings (butter, provided in tokens).
- Images: meaningful `alt`; decorative images `alt=""`.
- Drawer + lightbox: focus management, keyboard operable, `prefers-reduced-motion` respected (tokens already handle transforms/reveals).
- Skip-to-content link.

### SEO
- Unique `<title>` + `meta description` on **every** page (reference had only one).
- Semantic HTML; menus in real text so they're indexable.
- Open Graph + Twitter card tags; a warm OG image per key page.
- `LocalBusiness` (Bakery) JSON-LD for **both** locations — name, address, geo, hours, phone, URL, sameAs (IG/YouTube/TikTok).
- `Menu`/`MenuItem` JSON-LD from `menu.ts`.
- Sitemap + robots.txt; canonical URLs; no leftover working titles ("Gallery 3").
- Descriptive alt text doubles as image SEO.

### Animation
- Scroll reveal (fade up 14px, once, staggered) via IntersectionObserver + the `[data-reveal]` token classes.
- Hover lifts (button/card/image) already in tokens.
- Header condense; drawer slide 250ms.
- No autoplay carousels, parallax, bounce, or long entrance sequences. Respect reduced-motion.

### Images
- Use warm, real, close-up placeholders for now; leave a clear TODO comment + `alt` for each real slot (hero, 4 bagelwiches, founders, schmear, 6+ gallery, 2 locations, catering spreads).
- **Never ship AI-perfect food renders as if real.** Provide correctly-sized responsive images (`srcset`), lazy-loaded below the fold, with width/height to prevent CLS.

### Content rules
- Pull all copy/menus/hours/URLs from the content map. Keep the voice (say "we," name Ben & Lizzy, puns only on food, reassure before asking).
- **Fix these source typos:** Carloyn→Carolyn; "just a delicious"→"just as delicious"; bagon→bacon; deteremined→determined; normalize "Trousdale Dr. #228".
- Reuse the real announcement bar copy (Inglewood now open) on a warm ground, dismissible.

### QA checklist (run before done)
- [ ] `tokens.css` imported; no hard-coded hex outside it.
- [ ] Every page: one `<h1>`, unique title + meta description.
- [ ] Menus are real text (view source shows items/prices), not images.
- [ ] Hero has exactly one primary CTA; no five-button pileup.
- [ ] Both locations show correct, per-location order links; hours/addresses come from `locations.ts` only.
- [ ] Mobile: drawer works (open/close/Esc/focus), sticky order bar appears, no horizontal scroll anywhere.
- [ ] Contrast AA verified on text; focus rings visible; keyboard-only nav works end to end.
- [ ] `prefers-reduced-motion` disables reveals/transforms.
- [ ] Lighthouse: Performance ≥90, Accessibility ≥95, SEO 100 on `/` and `/menu`.
- [ ] JSON-LD validates for both locations + menu.
- [ ] No broken/placeholder pages; no "No results found"; no "Gallery 3."
- [ ] Nothing looks AI-generated, generic, or template-y. It feels warm, handmade, and specific to Ben & Lizzy.

> Reminder: **Do not clone the reference. Build the warmer, clearer, more memorable redesign described in this kit.**
