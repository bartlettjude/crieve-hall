# 01 — Reference Audit

An honest read of **crievehallbagel.co** as research material. This is not a takedown — the reference does several things genuinely well, and those are the things we protect. It's a map of what to keep, what to fix, and what to never copy.

Every factual claim (colors, content, structure, CTAs) traces back to `../../reference-site-rebuild-kit/`, which was extracted from the live DOM and verified against rendered pixels.

---

## 1.1 What the reference does well (keep this)

| Strength | Why it matters | What we do with it |
|---|---|---|
| **Real, named founders.** "We are Ben and Lizzy… right out of our home kitchen (with two little ones running around, during a quarantine!)" | This is the whole brand. It's specific, human, and impossible to fake. | Keep verbatim. Give it *more* room — a proper About moment on the homepage, not buried on a sub-page. |
| **A distinctive tone of voice.** Warm, plainspoken, faintly goofy, kindness-forward. Puns only on food. | Most local food sites sound like a template. This one sounds like two actual people. | Preserve the voice exactly (see `../../reference-site-rebuild-kit/03-content-map/content-map.md` §3.12). Our copy rules inherit theirs. |
| **A memorable core idea: "Schmear Kindness."** | A brand value expressed as a pun on their own product. Genuinely good. | Elevate it into a repeatable brand signature — a stamp, a section, a footer sign-off. |
| **A star mark with real meaning** (Tennessee three-star device). | Local pride, ownable shape. | Keep the *idea* of a star mark; redraw it warmer and less "civic seal." |
| **Honest, concrete product language.** "Boiled & Baked Fresh Daily," real menu names, real prices, "we don't slice bulk orders." | Trust comes from specifics. | Keep every specific. |
| **Reassurance over pressure.** "Don't worry, we aren't spammers." No scarcity, no discounts, no urgency. | Rare and likable. | Keep as a hard rule. |

## 1.2 What feels outdated

| Issue | Evidence | Impact |
|---|---|---|
| **Cold "civic signage" aesthetic on a warm product.** | Navy `#1A1362` ink, sage `#90B09D`, rubber-stamp seal, all-caps, square corners, no shadows, pale *blue-grey* section grounds (`#F0F4F5`, a cool hue 192°). | The visual temperature contradicts the product. Fresh sourdough is warm, golden, hand-made; the design reads institutional and a little stiff. |
| **Zero motion, anywhere.** Global scroll animations are switched off at the platform level. | Documented in reference audit `08-animations-and-interactions.md`. | The site feels static and flat. Not broken — just lifeless. Tasteful motion is an easy, big upgrade. |
| **Squarespace default rhythm.** Full-bleed bands stacked with near-identical treatment. | Layout audit. | Every section looks like the one above it. No hierarchy, no pace. |
| **ALL-CAPS order buttons** (`TOAST ONLINE ORDERING PICK UP AND DELIVERY`). | Homepage hero. | Shouty and hard to scan. Reads like a system label, not an invitation. |

## 1.3 What feels confusing (usability problems)

These are the real reasons to redesign, not just repaint.

1. **The hero has five order buttons stacked in a row.** Toast, Uber Eats Trousdale, Uber Eats Inglewood, DoorDash Inglewood, Order Catering. A first-time visitor has to make a five-way decision before they know anything about the shop. **Decision paralysis at the exact moment we should be welcoming them.**
2. **The menus are images, not text.** Food menu (`1.png`), drink menu (`2.png`), catering menu (`Spring+2025+Catering.png`). This means:
   - Invisible to Google (zero menu SEO).
   - Invisible to screen readers (fails accessibility outright).
   - Can't be updated without a graphic designer.
   - Unreadable / pinch-zoom hell on mobile.
   This is the single biggest functional failure on the site.
3. **Three pages have no `<h1>`** because the heading is an image (`/our-story`, `/gallery`, `/contact`). Bad for SEO and screen readers.
4. **Orphan / broken pages.** `/bagel-cam` promises a live camera ("We're doing it live!") and shows a *catering menu image* instead. `/gallery`'s title is a leftover working title, `Gallery 3`. `/store` is empty ("No results found"). These erode trust.
5. **Inconsistent data.** Addresses appear *with* hours on the homepage and *without* hours on `/contact`; "Trousdale Dr. #228" vs "Trousdale Dr #228." Hours and locations should live in one canonical place.
6. **Two locations, weakly distinguished.** Different hours (6:30 vs 7:00 AM), different delivery apps (DoorDash is Inglewood-only), but the site never helps you *pick* the right one for you.
7. **Eight top-level nav items** (Our Story, Menu, Catering, Gift Cards, Careers, Gallery, Contact, Store) — several are low-traffic (Careers, Gift Cards) but sit at the same weight as Menu.

## 1.4 What feels generic

- Newsletter block is a bland Squarespace default ("Hey, Bagel Lovers!" is charming; the box around it is not).
- Testimonials are a plain carousel with generic arrows.
- The gallery is an undifferentiated grid.
- `/store` and `/gift-cards` are stock e-commerce shells with no personality.

## 1.5 Content to keep (verbatim or near-verbatim)

- **The Ben & Lizzy origin story** (both paragraphs). Fix only the typo: "just a delicious" → "just as delicious."
- **All menu content** — food, drink, catering. Rebuild as real HTML/data, fix the source typos ("bagon"→"bacon", "deteremined"→"determined").
- **All product names and puns** — Fig & Pig, Da Werks, The Loretta ("A cross town classic, if you know you know"), Big Boi, Morning Mashup, Gettin' Chicky With It, Capre-Say No More.
- **"Schmear Kindness."**
- **The four testimonials** (fix "Carloyn" → "Carolyn").
- **Both addresses + hours + closed-days** (normalize to one canonical version).
- **All real CTAs and their URLs** — Toast ordering, Uber Eats (both), DoorDash (Inglewood), catering Google Form, gift cards, careers form, donation form. See `../../reference-site-rebuild-kit/03-content-map/content-map.md` §3.10.
- **The sourdough health points** ("lower in gluten," "higher in antioxidants," "lower glycemic index," etc.) — kept but restyled from a bland list into a warm, scannable block.

## 1.6 Content to improve

| Content | Problem | Improvement |
|---|---|---|
| Menus | Locked in images | Real, filterable, accessible HTML menu with dietary tags (vegan, GF) surfaced |
| Hero | 5 competing buttons | One primary "Order online" → smart location/app picker; catering demoted to secondary |
| Location info | Duplicated, inconsistent | One canonical `locations` data source, rendered everywhere |
| Bagel Cam | Broken promise | Either build a real embed or remove the page (recommend remove for v1) |
| Gallery | Generic grid | Curated, editorial, captioned — real texture and people |
| Store / Gift Cards | Empty / stock | Warm, on-brand landing that hands off cleanly to Toast |

## 1.7 What NOT to copy

- ❌ The navy `#1A1362` + sage `#90B09D` palette. (This is the biggest "don't.")
- ❌ The cool blue-grey grounds (`#F0F4F5`). Wrong temperature for warm bread.
- ❌ Image-only menus. Never again.
- ❌ Five-button hero.
- ❌ All-caps everywhere. (Reserve caps for tiny labels only.)
- ❌ Square corners + zero shadows + zero motion as a total system.
- ❌ The literal distressed rubber-stamp civic seal.
- ❌ Broken/placeholder pages (Bagel Cam, "Gallery 3," empty Store).
- ❌ The Squarespace "stack of identical full-bleed bands" rhythm.

## 1.8 One-line brief for the redesign

> Take the warmest small bagel shop in South Nashville — Ben & Lizzy's — and finally give it a website as warm as the bagels: cream and espresso and terracotta, real menus you can actually read, one obvious way to order, and "Schmear Kindness" running through the whole thing.
