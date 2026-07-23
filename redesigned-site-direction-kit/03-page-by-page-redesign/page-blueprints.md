# 03 — Page-by-Page Redesign

A redesigned blueprint for every page. Each includes: goal, section order, hierarchy, CTA placement, image needs, mobile behavior, and improvements over the reference.

**Site map (redesigned):**
`/` · `/menu` · `/catering` · `/our-story` · `/locations` · `/gallery` · `/contact` · `/gift-cards` · `/careers` · `/store` (handoff)
**Cut:** `/bagel-cam` (broken promise), the `/home` duplicate, and orphan `/shipping/*` routes. **Merged:** hours + addresses now live canonically on `/locations` and are pulled in everywhere else.

All CTA destinations are the real third-party URLs from `../../reference-site-rebuild-kit/03-content-map/content-map.md` §3.10.

---

## Homepage `/`

**Goal:** In five seconds answer — What is this? Why care? What can I do? Where do I click? Then get the customer to order.

**Section order:**
1. **Header** — logo left; `Menu · Catering · Our Story · Locations · Gallery` center/right; `Order online` primary button pinned right.
2. **Hero** — left: eyebrow `Boiled & baked fresh daily`, H1 **"Sourdough bagels, made by hand in South Nashville."**, one warm sentence ("We're Ben & Lizzy. We started in our home kitchen and never really stopped."), primary `Order online` + secondary `See the menu`. Right: close-up hero photo (sliced bagel crumb / schmear swipe) with soft radius. Small hand-drawn star mark.
3. **Info strip** — horizontal warm-stone-bordered band: `Two Nashville spots` · `Open 7 days` · `Pickup + delivery` · `Catering (48 hrs)`. Each links to the relevant page. Replaces the reference's five-button pileup with orientation.
4. **Featured — the bagelwiches** — 3–4 signature cards (Fig & Pig, Da Werks, The Loretta, Big Boi) with photo, punny name (Fraunces), one-line description, price. "See full menu" link.
5. **About moment** — short, warm, Ben & Lizzy paragraph + founders photo. Pulls the origin story onto the homepage (reference buried it). "Read our story" link.
6. **Schmears feature** — close-up image band: "Schmears? We got all kinds." + the schmear flavor list, `Schmear Kindness` stamp.
7. **Gallery strip** — 4–6 real, textural images, horizontal scroll on mobile. "See the gallery."
8. **Order / locations CTA** — dark charcoal-brown band: "Come see us." Two location cards (Crieve Hall + Inglewood) with address, hours, and the right order buttons per location. This is the primary conversion moment.
9. **Testimonials** — the four real quotes, warm cards (not a plain carousel).
10. **Newsletter** — "Hey, bagel lovers." + email + `Sign up` + "Don't worry, we aren't spammers…"
11. **Footer** — full nav, both locations, hours, socials, `Order online`, `Schmear Kindness` sign-off.

**Hierarchy:** Hero H1 dominant → Featured/About/Order as equal secondary beats → strip/newsletter tertiary.
**CTA placement:** `Order online` in header (persistent), hero, and again in §8. Catering is a clear secondary, never competing with the hero primary.
**Image needs:** hero close-up; 4 bagelwich shots; founders photo; schmear close-up; 6 gallery images; 2 location photos.
**Mobile:** hero photo above text; info strip becomes a 2×2 grid; featured cards stack; gallery scrolls horizontally; location cards stack; sticky bottom `Order online` bar appears after hero scrolls out.
**Improvements:** one clear primary action (vs. 5); origin story surfaced; locations made a deliberate choice; warm palette; motion; real testimonial styling.

---

## Menu `/menu`

**Goal:** Let anyone read the full menu instantly, on any device, and order. **Fixes the reference's #1 failure — image-only menus.**

**Section order:**
1. Header.
2. Compact page hero — H1 **"The menu."**, sub "All of our bagels are boiled and baked fresh daily…", `Order pickup` + `Order delivery` buttons.
3. **Sticky category nav** — `Bagelwiches · Build Your Own · Schmears · Add-ons · Bulk · Drinks`. Anchors down the page.
4. **Bagelwiches** — Signature + Seasonal, as cards: name (Fraunces), description, price, dietary tags (V / GF where true). Includes the full descriptions (e.g., The Loretta's "cross town classic, if you know you know").
5. **Build Your Own** — 3-step visual: pick bagel → pick schmear → pick add-ons.
6. **Schmears & pricing** — Plain / Specialty / Vegan tiers, 3oz / 8oz.
7. **Add-ons** — Protein / Veggies / Spreads / Cheese in clean scannable columns.
8. **Bulk** — Half Dozen $15, Baker's Dozen $25, note "we do not slice bulk orders."
9. **Drinks** — Coffee / Non-espresso / Seasonal, with the milk + syrup add-ons and dairy asterisks.
10. Allergen note (raw-egg advisory) in flat plain text.
11. Order CTA band + footer.

**Hierarchy:** category nav is the spine; item name > price > description within cards.
**CTA placement:** order buttons in hero, sticky mini-bar on mobile, full band at the bottom.
**Image needs:** optional small photos on signature bagelwiches only; menu must be fully usable with zero images.
**Mobile:** category nav becomes a horizontal chip scroller; cards stack; prices right-aligned; tap-targets ≥48px.
**Improvements:** real, accessible, indexable HTML; dietary tags surfaced; searchable; instantly updatable via a data file; no pinch-zoom.
**Data:** menus live in a structured data file (see build prompt) so they render as HTML and can be filtered — not baked into images.

---

## Catering `/catering`

**Goal:** Explain catering clearly and drive the Google Form order (48-hour notice).

**Sections:** header → hero ("Let us cater your next event…", `Order catering` primary, **"We require 48 hours notice"** stated up front, not buried) → Bagel Boxes (6/12/18 with contents + prices) → Bagelwich Boxes (table: set of 6 / set of 12) → Lox Trays → Baked Goods (standard + mini + variety) → Snack Boxes → Drinks (carafes/gallons) → Paper Goods → bagel & schmear flavor reference lists → big `Order catering` CTA → footer.
**CTA:** `Order catering` → Google Form, repeated top and bottom. The 48-hour rule shown before the form, so no wasted clicks.
**Image needs:** a few real catering spread photos (Bagel Box, Lox Tray, Bagelwich Box); optional.
**Mobile:** tables become stacked labeled rows (no horizontal scroll); flavor lists become tag clusters.
**Improvements:** catering menu becomes real text (was an image); 48-hr notice foregrounded; typos fixed (bagon→bacon, deteremined→determined).

---

## Our Story `/our-story`

**Goal:** Make people love Ben & Lizzy and trust the sourdough.

**Sections:** header → hero with founders photo + H1 **"We're Ben & Lizzy."** → origin story (both paragraphs, typo fixed) → "The power of sour(dough)" health section (the 5 sourdough points as a warm, scannable block, not a bare list) → values moment (`AUTHENTICITY · HUSTLE · TEAMWORK · JOY` + `Schmear Kindness`) → soft CTA `See the menu` / `Come see us` → footer.
**Hierarchy:** story first, health second, values third.
**Image needs:** real founders photo (with the two little ones if they'll allow), home-kitchen or counter texture shots.
**Mobile:** single column; health points as stacked cards.
**Improvements:** gets a real `<h1>` (reference had none); health list restyled; values surfaced from the letterboard detail.

---

## Locations `/locations` (new canonical page)

**Goal:** Help a visitor pick the right shop and get there. Single source of truth for addresses + hours.

**Sections:** header → H1 "Come see us." → two location cards side by side:
- **Crieve Hall** — 4825 Trousdale Dr. #228, Nashville, TN 37220 · 6:30 AM–2:30 PM, open 7 days · order buttons: Toast pickup, Uber Eats Trousdale.
- **Inglewood** — 3701 Gallatin Pike Unit A, Nashville, TN 37216 · 7:00 AM–2:30 PM, open 7 days · order buttons: Uber Eats Inglewood, DoorDash Inglewood.
Each card: map embed, "Get directions," closed-days (New Year's, Independence, Thanksgiving, Christmas).
→ footer.
**CTA:** per-location order buttons; directions links.
**Mobile:** cards stack; maps lazy-load.
**Improvements:** fixes the reference's duplicated/inconsistent address+hours; makes the two-location choice deliberate; DoorDash correctly shown Inglewood-only.

---

## Gallery `/gallery`

**Goal:** Show real texture, atmosphere, product, and people.
**Sections:** header → H1 "Fresh from the oven." → curated masonry/editorial grid with captions → light CTA → footer.
**Image needs:** 12–20 real, warm, captioned images (product close-ups, people, both spaces). No stock.
**Mobile:** single/two-column masonry; lazy-load; lightbox on tap.
**Improvements:** curated + captioned (vs. bare grid); real `<h1>`; fixes the `Gallery 3` leftover title.

---

## Contact `/contact`

**Goal:** Make it easy to reach Ben & Lizzy.
**Sections:** header → H1 "Say hi." + "We'd love to hear from you." → contact form (Name, Email, Message — required marked, honeypot, success state) → "Come see us" pulling in the two locations → donation/sponsorship note + `Donation request` button → footer.
**Mobile:** single-column form, large fields.
**Improvements:** real `<h1>`; consistent location data; accessible labeled form.

---

## Gift Cards `/gift-cards`

**Goal:** Sell gift cards, hand off to Toast cleanly.
**Sections:** header → warm hero "Give the gift of good bagels." → short copy ("available in-store and online for all your gift-giving needs") → `Purchase gift card` → footer.
**Improvements:** on-brand instead of stock e-commerce shell.

---

## Careers `/careers`

**Goal:** Attract kind, positive teammates.
**Sections:** header → H1 "Join our team." → warm copy ("we're always looking for amazing people… a positive team player"; "*must be at least 18") → what it's like to work here (values) → `Apply now` (Google Form) → footer.
**Improvements:** personality + values; clear single CTA.

---

## Store `/store`

**Goal:** Don't ship an empty shell. For v1, a warm landing that hands off to Toast for bagels/subscriptions/pre-orders, OR hide from nav until stocked.
**Recommendation:** hide `/store` from primary nav until it has real products; keep a footer link that points to Toast. Never show "No results found."

---

## Cross-page rules

- **Footer** on every page: nav (all pages incl. Gift Cards/Careers/Contact/Store), both locations + hours, socials (IG, YouTube, TikTok — link YouTube channel root, not `/shorts`), `Order online`, `Schmear Kindness` sign-off.
- **Announcement bar** (dismissible): reuse the real one — "Our Inglewood location is now open! Come see us at 3701 Gallatin Pike." Warm terracotta or butter ground, not navy.
- **Every page** gets a real `<title>` + `meta description` (reference only had one). See build prompt SEO section.
- **One canonical `locations` + `menu` data source** feeds every page — no duplicated hours/prices.
