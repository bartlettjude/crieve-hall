# 09 — Page-by-Page Rebuild Blueprint

Ten pages. Section order, exact layout, content hierarchy, image requirements, button placement, spacing, and mobile notes.

Global on every page: **C1 Announcement Bar**, **C2 Header** (fixed, 220px desktop), **C10 Footer** (367px, white, seal + 3 black icons, zero text).

Measured document heights:

| Page | Desktop 1440×900 | Tablet 834×1112 | Mobile 390×844 |
|---|---|---|---|
| Home | 4887px | 4876px | 4785px |
| Our Story | 2987px | 2628px | 3124px |
| Menu | 1954px | 1782px | 1462px |
| Catering | 2111px | 1925px | 4752px |
| Gift Cards | 1709px | 1569px | 1112px |
| Careers | 1779px | 1646px | 1232px |
| Gallery | 2193px | 1851px | 1658px |
| Contact | 2063px | 2088px | 2305px |
| Store | 1642px | 1801px | 1504px |
| Bagel Cam | 1709px | 1571px | 1515px |

> **Catering explodes on mobile: 2111px → 4752px (2.25×).** The 2-column image grid becomes 1-up and the catering-menu artwork stays full width. Budget for it.

---

## P1 — `/` Home

**Purpose:** Get the visitor to an ordering platform in one click. Everything else is secondary.

Seven sections, 4887px.

| # | Section | Height | Theme | Background | Padding |
|---|---|---|---|---|---|
| 0 | Hero | 1503px | *(none)* → **sage buttons** | full-bleed JPEG | `220.375px` top |
| 1 | Schmear band | 444px | `white` | full-bleed JPEG | 0 |
| 2 | Newsletter | 437px | `dark-bold` | `#F0F4F5` | `1vw` |
| 3 | Testimonials | 873px | `white` | ghost-seal image | 0 |
| 4 | Come See Us | 669px | `bright` | `#90B09D` | `6.6vmax` |
| 5 | Inglewood | 594px | `bright` | `#90B09D` | `6.6vmax` |
| 6 | Footer | 367px | *(none)* | `#FFFFFF` | `3.3vmax` |

**Section 0 — Hero.** Wordmark PNG (411×213) then 5 sage buttons, left-aligned in the 1115px band. Button order and targets:
1. `TOAST ONLINE ORDERING PICK UP AND DELIVERY` → `order.toasttab.com/online/locations/6179a695-…`
2. `Order UBEREATS TROUSDALE` | `Order UBEREATS INGLEWOOD` *(2-up row)*
3. `Order DOORDASH INGLEWOOD`
4. `Order Catering` → Google Form

**Section 1 — Schmear band.** One image. Zero DOM text.

**Section 2 — Newsletter.** See C7. Seal 269×269 left, form right.

**Section 3 — Testimonials.** See C8. 4 slides, 60px sage arrows at `left/right: 115px`.

**Section 4/5 — Locations.** See C9. `h1 "Come See Us"` sits only in section 4. Section 5 has no heading — it is a bare map + hours block, which is why the sage reads as one panel.

**Mobile:** hero 958px, buttons full-width 1-up. Newsletter *grows* 437→671px. Locations 669→973px and 594→903px. Carousel arrows move below the quote.

**⚠️ Only one `<h1>` on the page, ~3,300px down.** The visual headline is a PNG.

---

## P2 — `/our-story`

**Purpose:** Founder story + a sourdough health pitch.

**Zero `<h1>`.** Both headings are PNGs.

| # | Section | Content |
|---|---|---|
| 0 | Story | `Our Story` heading **PNG** (411×120) + 2 paragraphs, over a full-bleed founders photo (`CrieveHallBCo_OurStoryPage_justbackground_2.png`, 1440×1658) |
| 1 | Sourdough | `The Power of Sour(dough)` heading **PNG** (364×91) + intro `<p>` + `h2 "Sourdough bread…"` + 5 benefit lines + `h2 "… who wouldn't want a bite of that?"` |

Copy:
> We are Ben and Lizzy, and we formed Crieve Hall Bagel Co. right out of our home kitchen (with two little ones running around, during a quarantine!) with the original goal of providing some delicious, fresh, fermented sourdough bagels to our friends and neighbors south of Nashville. We saw ourselves as a literal mom-and-pop shop in our home, and it was never intended to grow much beyond that.

> Thanks to some strong word-of-mouth support from the surrounding community, our plans changed and Crieve Hall Bagel Co. continues to bake and grow each day. We are proud to use fresh, whole ingredients to provide the only sourdough bagels around. We believe in quality, and we believe in kindness, and it's been amazing to share those values with all of you every day through our baking!

Benefits list (each begins with an ellipsis):
- `… is lower in gluten than non-fermented breads`
- `… is higher in antioxidants and amino acids`
- `… has a lower glycemic index`
- `… is lower in phytic acid (known to inhibit the absorption of iron, calcium, and zinc)`
- `… and improves gut health…`

**⚠️ Layout defect in the reference:** at 1440px the second paragraph's final line is overlapped by the founders photograph. Reproduce the layout, **not** the collision.

**Mobile grows** 2987 → 3124px (the only page that gets taller on mobile besides Catering and Contact).

---

## P3 — `/menu`

**Purpose:** Show the menu; push to ordering.

Sections: heading + intro + 2 menu images + footer. 1954px.

- `h1 "Daily Menu"` — **48.7px**, sage underline (C11), top-left of the 1115px band.
- `h3` intro, 35.2px, `#1A1362`, ~646px wide:
  > All of our bagels are boiled and baked fresh daily using the highest quality ingredients to produce the best sourdough delicacies just for you.
- Two **navy** buttons stacked right: `Order Pick Up` (toasttab), `Order Uber Eats Delivery`.
- Two menu images side by side, 552×853 each, `object-fit: contain`: `1.png` (FOOD MENU), `2.png` (DRINK MENU).

**⚠️ The entire menu — every item, description and price — is locked inside two raster images.** Invisible to search, screen readers, translation, and text zoom. Rebuild as HTML. (Full menu content transcribed in `03-content-map/`.)

**Mobile:** 1462px; images stack 1-up.

---

## P4 — `/catering`

2111px desktop, **4752px mobile**.

- `h1 "Catering"` — **66.7px**, sage underline.
- `h3` `Let us cater your next event with our delicious, fresh bagels made with whole ingredients.`
- `h3` `We require **48 hours notice**.` (bold inline on "48 hours notice")
- Navy button `Order Catering` → Google Form, right-aligned beside the copy.
- **C14 grid**: 12 phone snapshots, 2 columns, images forced to 129px tall, captions beneath:
  `Bagel Box` · `Breakfast Bagelwich Box` · `Veggie Bagelwich Box` · `Lox Bagelwich Box` · `Fig and Pig Bagelwich Box` · `T.B.A. Bagelwich Box` · `20 or 40 oz Lox Tray` · `Snack Box with a Variety of Schmear` · `Pop Tart` · `Variety Box` · `Mini Cinnamon Rolls` · `Scones Box`
- Right column: `Spring+2025+Catering+(1).png` (552×714) — the catering menu with prices, as artwork.

**Mobile:** grid → 1-up; page more than doubles in height.

---

## P5 — `/gift-cards`

1709px. The simplest page.

- `h1 "Gift Cards"` — 57.2px, sage underline.
- `h3` `We offer gift cards available both in-store and online for all of your gift-giving needs!`
- Navy button `Purchase Gift Card` → `toasttab.com/crievehallbagelco/giftcards`
- One image: `Dolly+DeLong+…+Detail+Photos75.jpg`, **1115×744** (exactly the content width), `contain`.

---

## P6 — `/careers`

1779px.

- `h1 "Join Our Team"` — 38.4px, sage underline.
- `h3` `Thank you for taking an interest in working for Crieve Hall Bagel Co.!`
- `h4` `We are always looking for amazing people to join our team. It is important to us that you are a positive team player…`
- `h4` `*All applicants must be at least 18 years old.`
- Navy button `Apply Now` → `forms.gle/RfVBr5M6fLe9odm49`
- One image: `IMG_2675.jpeg`, 803×594 natural rendered **1071×793** — upscaled 1.33× and soft. **Replace.**

---

## P7 — `/gallery`

2193px. **Zero `<h1>`.** No heading at all — the masonry starts immediately below the header.

- C15 masonry, 12 images, 3 columns, ~364px wide, heights 273–486px.
- Alt text = filename. Fix.
- `<title>` is `Gallery 3 — Crieve Hall Bagel Co.` — a leftover working name. Fix.

---

## P8 — `/contact`

2063px desktop, 2305px mobile. **Zero `<h1>`** (the heading is `ContactUs.png`).

| # | Section | Content |
|---|---|---|
| 0 | Contact | `Contact Us` heading **PNG** (411×80) + photo slideshow (505×514) left; `h3 "Wanna say hi? We'd love to hear from you."` + C12 form right |
| 1 | Donation | `h3 "If you have a donation or sponsorship request, please fill out the Donation Request form."` left; navy `Donation Request` button right |
| 2 | Locations | `h3 "Come See Us"` centred + two address blocks (no maps, no hours) |

Form fields: First Name, Last Name, Email, Message. Submit `Send` (navy, 104×57).
Location text here **omits hours** — unlike the homepage block.

The left image is a **slideshow** (a prev arrow is visible) containing `Screen+Shot+2023-01-12+at+4.47.17+PM.png` — a screenshot file used as brand photography.

---

## P9 — `/store`

1642px. Squarespace Commerce.

- `h1 "Shop CHBCo."` + `h3 "Bagels, Subscriptions, Holiday Pre-Orders and more!"` (sage `#90B09D` — the `h3` is sage here, not navy)
- Category list: `Pre-Orders` (one item)
- **Empty:** `No results found` / `No results match your search. Try removing a few filters.`

Build the grid; there is no reference styling to copy. One orphan product exists in the sitemap: `/members/p/unisex-mesh-shorts`.

---

## P10 — `/bagel-cam`

1709px. **Not linked from the navigation** — reachable only via sitemap/direct URL.

- `h1 "Bagel Cam"` — 53.7px, sage underline
- `h3 "We're doing it live!"`
- Navy button `Order Catering`
- One image: `Catering+Menu.png` (501×653) — **the filename and the page purpose disagree**; there is no live camera feed. This page looks abandoned.

Ask the client before rebuilding it.

---

## Orphan URLs in `sitemap.xml`

Present in the sitemap, absent from the nav. Confirm intent before porting:

```
/home                       (duplicate of /)
/shipping
/shipping/events
/shipping/shipping
/store/-pre-orders
/members
/members/p/unisex-mesh-shorts
/bagel-cam
```

`/home` duplicating `/` is a **canonical/duplicate-content problem**. Flag it.

---

## Cross-page section-order rule

Every inner page follows the same skeleton:

```
[announcement bar]
[fixed header]
[h1 with sage underline]  ← sqsrte-scaled-text, author-set size
[h3 supporting sentence]  ← 35.2px Roboto Slab
[navy CTA button]         ← right-aligned beside the copy on desktop
[one or more images]
[footer: seal + 3 icons, no text]
```

Only the homepage deviates (5 sage buttons, no visible `h1`, 7 sections).
