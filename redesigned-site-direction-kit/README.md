# Redesigned Site Direction Kit — Crieve Hall Bagel Co.

**Reference:** https://www.crievehallbagel.co/ (Squarespace 7.1)
**Business:** Neighborhood sourdough bagel shop — two Nashville locations (Crieve Hall / Trousdale + Inglewood / Gallatin Pike)
**Founders:** Ben & Lizzy — started in their home kitchen during quarantine
**Direction dated:** 2026-07-16

---

## What this kit is (and how it differs from the other one)

There are two kits in this repo. Don't confuse them.

| Kit | Intent |
|---|---|
| `reference-site-rebuild-kit/` | **Faithful clone.** Reverse-engineered the live site to the pixel — navy `#1A1362`, sage `#90B09D`, Tennessee-flag seal, square corners, no motion. Rebuild it *as-is*. |
| `redesigned-site-direction-kit/` (this one) | **Redesign.** Study the reference as research, then build something **different, warmer, easier to use, more memorable.** New visual identity. Keep the soul, replace the shell. |

**This kit is not a clone.** It uses the reference to understand the business, the content, and the customer — then moves to a warm cream / espresso / terracotta hospitality direction that fixes the reference's real problems (cold civic aesthetic, image-only menus, buried CTAs, weak mobile hierarchy).

---

## The core insight this redesign is built on

> The reference site's **soul is warm** — Ben & Lizzy's home kitchen, "Schmear Kindness," fresh sourdough, Nashville-local puns, kindness stated as an explicit value.
>
> But its **visual shell is cold** — navy ink, a rubber-stamp civic seal, all-caps signage, square corners, pale blue-grey grounds, zero motion.
>
> The redesign keeps every bit of the soul and replaces the shell with a shell that finally matches it: the warmth of a bagel pulled out of the oven.

Five things we **keep the spirit of** (not the exact execution):

1. **Ben & Lizzy as real, named people.** The brand speaks as two humans, never a company. This survives untouched.
2. **"Schmear Kindness" / kindness as a value.** Central. We give it more room, not less.
3. **The star mark.** The Tennessee three-star device is real equity — we evolve it into a warmer, hand-drawn stamp rather than a distressed civic seal.
4. **Food puns, only on food.** Fig & Pig, Da Werks, The Loretta, Gettin' Chicky With It. Kept verbatim.
5. **"We," first person, always.** Reassure before asking. No urgency, no scarcity.

Five things we **deliberately leave behind**:

1. Navy `#1A1362` as the dominant ink → replaced by warm espresso `#221A14`.
2. The image-only menus (invisible to search + screen readers) → rebuilt as real, accessible HTML.
3. Cold pale-blue-grey section grounds (`#F0F4F5`) → warm cream `#F6F0E6`.
4. Square corners + zero motion → soft radii + gentle, tasteful motion.
5. Buried, stacked order buttons (5 in a row on the hero) → one clear primary action, locations chosen deliberately.

---

## Folder map

| Folder | What's in it |
|---|---|
| `01-reference-audit/` | Honest audit of the live site — what works, what's outdated, what's confusing, what's generic, what content to keep vs. improve, what NOT to copy. |
| `02-new-brand-direction/` | The new identity — vibe, color, type, photography, layout rules, buttons, nav, copy voice, motion. |
| `03-page-by-page-redesign/` | A redesigned blueprint for every page: goal, section order, hierarchy, CTA placement, image needs, mobile behavior, improvements. |
| `04-component-system/` | Every reusable component spec'd — header, footer, hero, CTA block, cards, gallery, forms, order/booking, testimonial, info strip, mobile menu. |
| `05-style-guide/` | Full style guide + `tokens.css` (copy-paste ready CSS variables). |
| `06-final-claude-code-build-prompt/` | A single self-contained brief to hand a coding agent to build the redesign. |
| `07-quality-checklist/` | The pass/fail checklist — is it actually better than the reference? |

## How to use it

Read `01` → `02` → `05` to absorb the direction. Then hand `06-final-claude-code-build-prompt/build-prompt.md` (which references `05-style-guide/tokens.css`) to a coding agent. Use `03` and `04` while building. Grade the result against `07`.

**All business facts, menus, hours, addresses, CTAs, and tone rules referenced here are sourced from `../reference-site-rebuild-kit/03-content-map/content-map.md`, which was extracted and verified from the live DOM — not invented.**
