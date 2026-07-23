# 02 — New Brand Direction

The new identity for Crieve Hall Bagel Co. One sentence: **the warmth of a bagel out of the oven, made into a website.**

---

## 2.1 Overall vibe

Warm, modern, grounded, handcrafted. A neighborhood brand with personality — clean enough to feel professional, textured enough to feel real, simple enough that a half-asleep parent can order a Baker's Dozen before school drop-off without thinking.

**It should feel like:** walking into a small bakery where the owners know your name, the light is warm, there's flour on the counter, and someone hand-lettered the specials board.

**It should NOT feel like:** a startup, a franchise, a template, a civic building, or an AI landing page.

Three words to hold onto: **warm · specific · kind.**

### The soul we're protecting
Ben & Lizzy. Home kitchen. Sourdough craft. "Schmear Kindness." Nashville-local. First-person "we." Puns only on food. Reassure before asking. (Full tone rules: `../../reference-site-rebuild-kit/03-content-map/content-map.md` §3.12 — inherited wholesale.)

---

## 2.2 Color palette

Warm, natural, welcoming. Cream + espresso + terracotta are the foundation. Sage and butter yellow are supporting accents used sparingly. The palette must feel calm and intentional — not colorful.

| Token | Hex | Role |
|---|---|---|
| **Warm Cream** | `#F6F0E6` | Primary page background. Soft, welcoming, less harsh than white. |
| **Off White** | `#FFFDF8` | Cards and clean content areas that need to lift off the cream. |
| **Deep Espresso** | `#221A14` | Primary text, nav, footer, strong contrast. Replaces black with warmth. |
| **Charcoal Brown** | `#2C2A26` | Stronger dark sections without going pure black. |
| **Soft Clay / Terracotta** | `#A84E36` | Primary buttons, key accents, active states, small highlights. Earthy, memorable. |
| **Muted Sage** | `#7C8A63` | Secondary accent, subtle background block, tags, calm support. |
| **Butter Yellow** | `#E7C76E` | Sparingly — small highlights, badges, hover details, playful emphasis. |
| **Warm Stone** | `#D8CCBA` | Borders, dividers, muted cards, background layering. |

### Usage ratio (roughly)
- **60%** cream / off-white grounds
- **25%** espresso text + dark sections
- **10%** terracotta (actions + accents)
- **5%** sage + butter + stone (support, dividers, tags)

### Rules
- Terracotta is the ONLY color that means "click me." Don't dilute it by using it decoratively everywhere.
- Butter yellow is a seasoning, not a base. A badge, a hover, an underline flourish — never a section background.
- Never place cream text on off-white or vice versa. Grounds are grounds; ink is espresso.
- No gradients as decoration. If a gradient appears at all, it's an imperceptible warm vignette on a photo, nothing more.

### Contrast (accessibility — must verify)
- Espresso `#221A14` on cream `#F6F0E6` → ~13:1. ✅ Excellent.
- Off-white `#FFFDF8` on terracotta `#A84E36` → ~4.9:1. ✅ Passes AA for normal text; use for buttons/large text confidently.
- Espresso on sage `#7C8A63` → ~4.3:1 — OK for large text/labels; **do not** use for small body text.
- Never put terracotta text on cream for anything small (fails). Terracotta is a *fill* color first.

---

## 2.3 Typography system

Modern, warm, editorial. A stylish serif for voice; a clean sans for information. This directly replaces the reference's cold Roboto Slab + Helvetica pairing.

**Headings — `Fraunces`** (fallback `Lora`, serif).
Fraunces has warmth, a little wonk, and an optical range that feels handmade at large sizes. Use its "soft" opsz. Ideal for hero, section headings, product names.

**Body / nav — `Instrument Sans`** (fallback `Inter`, sans-serif).
Clean, modern, friendly, extremely readable. Nav, body, buttons, labels, forms.

### Scale

| Element | Desktop | Mobile | Font | Weight |
|---|---|---|---|---|
| Hero heading | 72px (clamp 64–88) | 46px (clamp 42–54) | Fraunces | 600 |
| Section heading | 48px (clamp 40–56) | 34px (clamp 32–40) | Fraunces | 600 |
| Sub-heading | 24–28px | 22px | Fraunces | 500 |
| Body | 17–18px | 16px | Instrument Sans | 400 |
| Body large (intro) | 20–22px | 18px | Instrument Sans | 400 |
| Nav | 15–16px | 16px | Instrument Sans | 500 |
| Button | 15–16px | 16px | Instrument Sans | 600 |
| Label / eyebrow / tag | 12–13px, letter-spacing 0.08em, UPPERCASE | same | Instrument Sans | 600 |
| Price | 16–18px, tabular-nums | same | Instrument Sans | 600 |

### Rules
- Big, confident hero heading. Comfortable body line-height (1.6–1.7 for paragraphs).
- **Sentence case** for headings (matches the brand voice). ALL-CAPS reserved ONLY for tiny eyebrow labels and tags.
- Never tiny text. 16px is the floor for anything a customer reads.
- Fraunces gets *air* — generous line-height on multi-line headings (1.05–1.15), a touch of negative letter-spacing (-0.01em) at hero size.
- Menu item names in Fraunces (they're the "voice"); descriptions and prices in Instrument Sans (they're "information"). This mirrors — and warms up — the reference's smart voice/information split.

---

## 2.4 Photography style

Real, specific, warm. This is where a bagel shop wins or loses. **Every image must show what the business actually does.**

**Do:**
- Natural window light, soft shadows, warm tones.
- Extreme close-ups: the crumb of a sliced sourdough bagel, a schmear knife mid-swipe, sesame/everything seasoning, steam, a cross-section of a Fig & Pig.
- Real hands, real people — Ben & Lizzy, staff, customers, kids. Slight imperfection welcome.
- Real spaces: the Trousdale and Inglewood counters, the boil pot, trays cooling.
- Editorial crops — shallow depth of field, off-center, a little grain is fine.

**Don't:**
- ❌ AI-looking people or plastic skin.
- ❌ Glossy stock food photography (over-lit, over-styled, fake steam).
- ❌ Generic "lifestyle" images unrelated to bagels.
- ❌ Unrealistic lighting or perfect symmetry.

**Treatment:** subtle warm grade (lift shadows slightly toward brown, never crushed black). Soft rounded corners (`--radius-image: 28px`) or natural full-bleed crops. Optional very light paper-grain overlay on large hero images for texture — 3–5% opacity max, never muddy.

> Until real photography exists, use warm, believable placeholders and flag every slot in `04-assets-needed` style notes. Do NOT ship AI-perfect food renders as if real.

---

## 2.5 Layout rules

Simple to use, visually interesting. **Vary the rhythm** — this is the direct antidote to the reference's stack of identical bands.

- Clear header, obvious nav, primary CTA always visible on desktop.
- Strong hero: text + buttons left, close-up photo (soft radius) right. On mobile, photo above text.
- **Alternate section types** down the page: full-width warm band → cozy two-column story → close-up image feature → clean card grid → dark CTA band. Never two identical layouts back to back.
- Organic spacing — generous but purposeful. No giant empty sections; no cramped ones.
- `--container-max: 1180px`. Full-bleed color bands break out; content stays in the container.
- Cards lift gently off cream (off-white fill, warm-stone hairline border, soft shadow). Not plastic, not glassy, no floating glass panels.
- Section vertical rhythm: 96px desktop / 72px tablet / 52px mobile.

**Avoid:** repeating the same two-column layout, identical card sizes everywhere, over-centered text, hidden actions, decorative whitespace with no job.

---

## 2.6 Button style

Friendly and obvious. Pill-shaped, warm, unmistakable.

**Primary**
- Fill `#A84E36` (terracotta) · text `#FFFDF8` · radius 999px · padding 14×26px · weight 600
- Hover: darken to ~`#93412C`, lift 1px (`translateY(-1px)`), soft shadow grows
- Active: settle back to 0, slightly darker
- Focus-visible: 3px butter-yellow ring offset 2px

**Secondary**
- Transparent (or cream) fill · text `#221A14` · 1.5px solid `#221A14` border · radius 999px
- Hover: warm-stone `#D8CCBA` background fill, border stays
- Focus-visible: same butter ring

**Text / tertiary link**
- Espresso text, terracotta on hover, animated underline (grows from left)

Rules: never boxy/corporate, never more than **one primary button per view zone**, secondary carries the alternative. Icon-only buttons (social, cart) are circular with a warm-stone hover fill.

---

## 2.7 Navigation rules

Dead simple. The reference's 8 items get pruned and prioritized.

**Primary nav (desktop):** `Menu · Catering · Our Story · Locations · Gallery` + persistent primary button **`Order online`**.

**Moved to footer** (low-traffic, still reachable): Gift Cards, Careers, Contact, Store.

- Primary CTA (`Order online`) is always visible on desktop, pinned right.
- Labels are literal. No clever labels. ("Menu," not "Nosh.")
- Sticky header on scroll, condensing slightly (see `04-component-system`).
- **Mobile:** hamburger → full-height warm cream drawer, large tap targets (min 48px), big `Order online` button at the top, social + locations at the bottom. Opens and closes smoothly; easy to dismiss; never crowded.

---

## 2.8 Copywriting voice

Inherited from the reference, kept exactly. Human, clear, warm, specific.

**Do:** say "we"; name Ben & Lizzy; pun only on food; reassure before asking; keep hours/addresses/allergens in flat plain sentences; prefer "schmear," "bagelwich," "boiled and baked."

**Never:** "elevate your experience," "discover excellence," "your premier destination," urgency, scarcity, discounts, or exclamation-stacking outside food copy.

**Signatures to reuse:** "Boiled & Baked Fresh Daily," "Schmear Kindness," "Come see us," "Don't worry, we aren't spammers."

Fix the known source typos (Carloyn→Carolyn, "just a delicious"→"just as delicious," bagon→bacon, deteremined→determined). See audit §1.5.

---

## 2.9 Motion & animation

Tasteful and gentle — the opposite of the reference's zero-motion, but nowhere near "overdesigned."

- **Scroll reveals:** content fades up 12–16px, 400–500ms, ease-out, staggered ~60ms across a group. Once, not on every re-scroll.
- **Hover:** buttons lift 1px; cards lift 2–3px with a slightly larger soft shadow; images scale 1.02 inside a fixed frame (`overflow: hidden`).
- **Header:** condenses on scroll over ~150ms.
- **Mobile drawer:** slides/fades in over 250ms with a soft ease.
- **Never:** parallax everything, bouncing, spinning, auto-playing carousels that move on their own, long entrance choreographies.
- **`prefers-reduced-motion`:** respect it — disable transforms/reveals, keep instant states. Non-negotiable.

---

## 2.10 The mark ("Schmear Kindness" evolved)

Keep the star idea; warm it up. A **hand-drawn single star** (or three-star cluster as a secondary lockup) in terracotta or espresso, with a slightly imperfect, stamped-but-soft edge — like it was pressed by hand, not laser-cut. Pair it with the wordmark set in Fraunces. Use "Schmear Kindness" as a recurring stamp/badge (butter-yellow or terracotta) in the footer and one homepage moment. This preserves the reference's one piece of real iconography while shedding the cold "civic seal" execution.
