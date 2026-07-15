# 03 — Content Map

Every visible string on the site, by role. **Includes full transcriptions of the three menus that exist only as raster images** — that content is invisible to search engines and screen readers on the live site, and you cannot rebuild it in HTML without this transcription.

---

## 3.1 Navigation

**Primary nav** (in DOM order, right-aligned; 8 items):

```
Our Story · Menu · Catering · Gift Cards · Careers · Gallery · Contact · Store
```

**Header actions:** Instagram · YouTube · TikTok · Cart (`0`)

**Not in the nav** (orphan pages in `sitemap.xml`): `/bagel-cam`, `/shipping`, `/shipping/events`, `/shipping/shipping`, `/store/-pre-orders`, `/members`, `/home` (duplicate of `/`)

**Footer nav:** none. Icons only.

---

## 3.2 Announcement bar

> Our Inglewood location is NOW OPEN! Come see us at 3701 Gallatin Pike.

Not a link. Dismissible via `×`.

---

## 3.3 Page titles and meta

| Page | `<title>` | `meta description` | `<h1>` count |
|---|---|---|---|
| `/` | `Crieve Hall Bagel Co.` | `Homemade sourdough bagels delivered fresh to your doorstep in South Nashville.` | 1 |
| `/our-story` | `Our Story — Crieve Hall Bagel Co.` | *(none)* | **0** |
| `/menu` | `MENU — Crieve Hall Bagel Co.` | *(none)* | 1 |
| `/catering` | `Catering — Crieve Hall Bagel Co.` | *(none)* | 1 |
| `/gift-cards` | `Gift Cards — Crieve Hall Bagel Co.` | *(none)* | 1 |
| `/careers` | `Careers — Crieve Hall Bagel Co.` | *(none)* | 1 |
| `/gallery` | **`Gallery 3 — Crieve Hall Bagel Co.`** | *(none)* | **0** |
| `/contact` | `CONTACT — Crieve Hall Bagel Co.` | *(none)* | **0** |
| `/store` | `CHBCo. Store — Crieve Hall Bagel Co.` | *(none)* | 1 |
| `/bagel-cam` | `Bagel Cam — Crieve Hall Bagel Co.` | *(none)* | 1 |

`lang="en-US"`. Only the homepage has a meta description. `Gallery 3` is a leftover working title. Three pages have no `<h1>` because their headings are images.

---

## 3.4 Homepage

**Hero (all text is inside a PNG — no DOM text):**
```
SOURDOUGH
BAGELS
★  Boiled & Baked Fresh Daily  ★
```

**Buttons:**
| Label | Target |
|---|---|
| `TOAST ONLINE ORDERING PICK UP AND DELIVERY` | `order.toasttab.com/online/locations/6179a695-ab82-4a69-983e-ba16eab0e224/default` |
| `Order UBEREATS TROUSDALE` | `ubereats.com/store/crieve-hall-bagel-co/oO5jzhwXWMaLjMuTCNBfbw` |
| `Order UBEREATS INGLEWOOD` | `ubereats.com/store/crieve-hall-bagel-co-inglewood/IezomIVLXiCCIQU4YK2DCQ` |
| `Order DOORDASH INGLEWOOD` | `doordash.com/store/crieve-hall-bagel-co-inglewood-(3701-gallatin-pike)-nashville-43384177/108694946/` |
| `Order Catering` | `docs.google.com/forms/d/e/1FAIpQLSdEJg1JZJv5NGpeHncGMFNyyVcJh0UXFak9RGN9jrWuazsKmQ/viewform` |

**Schmear band (inside the JPEG, no DOM text):**
```
Schmears?
We got all kinds.
[stamp] SCHMEAR KINDNESS
```

**Newsletter block:**
- `h2` `Hey, Bagel Lovers!`
- `Stay informed with our latest offers, updates, seasonal treats, and more.`
- Label / placeholder: `Email Address`
- Button: `Sign Up`
- `Don't worry, we aren't spammers and never sell your information to 3rd parties.`

**Testimonials (4 slides):**
1. `"Um, they're INCREDIBLE. My husband and I are blown away! Truly, best bagels ever."` — **Amanda J.**
2. `"We absolutely loved the bagels! Tasted so fresh and delicious and my kids loved them too. This will definitely be a weekly thing for our family."` — **Rainy M.**
3. `"Oh my! Still warm. Crunchy, chewy, salty, savory goodness abounds! Thank you Ben!"` — **Carloyn W.** *(sic — "Carloyn", not "Carolyn")*
4. `"Amazing. I have lived on Long Island NY and regularly visit NY and NJ and your bagels are as delicious if not more!!!!!"` — **Janet B.**

**Locations:**
```
h1  Come See Us

Crieve Hall                     Inglewood
4825 Trousdale Dr. #228         3701 Gallatin Pike Unit A
Nashville, TN 37220             Nashville, TN 37216

Hours                           Hours
6:30 AM - 2:30 PM               7:00 AM - 2:30 PM
Open 7 Days                     Open 7 Days

Closed                          Closed
New Year's Day                  New Year's Day
Independence Day                Independence Day
Thanksgiving Day                Thanksgiving Day
Christmas Day                   Christmas Day
```

> On `/contact` the same addresses appear **without hours**, and `Trousdale Dr #228` is written without the period after `Dr`. Pick one and normalise.

---

## 3.5 Our Story

Headings are PNGs: `Our Story`, `The Power of Sour(dough)`.

> We are Ben and Lizzy, and we formed Crieve Hall Bagel Co. right out of our home kitchen (with two little ones running around, during a quarantine!) with the original goal of providing some delicious, fresh, fermented sourdough bagels to our friends and neighbors south of Nashville. We saw ourselves as a literal mom-and-pop shop in our home, and it was never intended to grow much beyond that.

> Thanks to some strong word-of-mouth support from the surrounding community, our plans changed and Crieve Hall Bagel Co. continues to bake and grow each day. We are proud to use fresh, whole ingredients to provide the only sourdough bagels around. We believe in quality, and we believe in kindness, and it's been amazing to share those values with all of you every day through our baking!

> Did you know sourdough bread is a much healthier alternative to traditional white and even whole wheat bread, all while being just a delicious - if not more?

`h2` **Sourdough bread…**
- `… is lower in gluten than non-fermented breads`
- `… is higher in antioxidants and amino acids`
- `… has a lower glycemic index`
- `… is lower in phytic acid (known to inhibit the absorption of iron, calcium, and zinc)`
- `… and improves gut health…`

`h2` **… who wouldn't want a bite of that?**

*(Typo in source: "just a delicious - if not more?" — should read "just as delicious".)*

---

## 3.6 Menu page

- `h1` `Daily Menu`
- `h3` `All of our bagels are boiled and baked fresh daily using the highest quality ingredients to produce the best sourdough delicacies just for you.`
- Buttons: `Order Pick Up` → `toasttab.com/crievehallbagelco/v3/?mode=fulfillment` · `Order Uber Eats Delivery`

### ⚠️ FOOD MENU — transcribed from `1.png`

> **ALL BAGELWICHES COME WITH YOUR CHOICE OF SOURDOUGH BAGEL**
> *Badge: "TRY OUR HOUSEMADE SOURDOUGH CINNAMON ROLLS!"*

| Item | Price |
|---|---|
| Single Bagel | $2.75 |
| 3oz Schmear | $2 / 2.50 / 3.65 |
| 8oz Schmear | $6 / 6.50 / 8.50 |

*(Schmear pricing tiers: **Plain / Specialty / Vegan**)*

**BUILD YOUR OWN**
1. Pick your sourdough bagel flavor
2. Pick your schmear flavor
3. Pick your add-ons

**ADD-ONS**

| Protein | | Veggies | |
|---|---|---|---|
| Egg | $2.50 | Arugula | $.35 |
| Bacon | $2.50 | Red Onion | $.35 |
| Pork Sausage | $2 | Tomato | $.35 |
| Chicken Sausage | $2 | Capers | $.35 |
| Vegan Sausage | $2.25 | Cucumber | $.35 |
| Lox 3oz/8oz | $5 / $12 | Hashbrown | $2 |
| Chicken Salad | $3.5 / 9.25 | | |

| Spreads | | Cheese | |
|---|---|---|---|
| Butter | $1.25 | Cheddar | $1.25 |
| Avocado Spread | $2.25 | Provolone | $1.25 |
| Mayo | $.75 | Swiss | $1.25 |
| Chipotle Mayo | $.75 | Whipped Feta | $2 |
| Fig Jam | $2.50 | | |
| Balsamic Glaze | $.75 | | |

**BULK** — Half Dozen **$15** · Baker's Dozen **$25** — *WE DO NOT SLICE BULK ORDERS*

**SEASONAL BAGELWICHES**
- **Gettin' Chicky With It** — $12 — house-made chicken salad & tomato
- **Capre-Say No More** — $10 — heirloom tomato, mozzarella, basil, balsamic, olive oil, & sea salt

**SIGNATURE BAGELWICHES**
- **Big Boi** — $11 — *All your favorites, but double…* farm fresh bacon, egg, & cheese
- **Fig & Pig** — $10 — house-made whipped feta & fig jam, along with bacon & arugula
- **Da Werks** — $12 — lox, tomato, cucumber, red onion, capers, & chive schmear
- **The Loretta** — $11 — *A cross town classic, if you know you know.* bacon, hashbrown, egg, provolone, veggie mix (onion, green pepper, & tomato), mayo, & seasoning salt
- **Morning Mashup** — $12 — maple walnut schmear, pork sausage, egg, and a drizzle of maple syrup

> *\*Consuming raw or undercooked eggs may increase your risk of foodborne illness, especially if you have a medical condition.*

### ⚠️ DRINK MENU — transcribed from `2.png`

**COFFEE**

| | Price |
|---|---|
| Drip | $2.25 / 2.75 / 3.25 |
| Iced Coffee | $3.50 |
| Doppio | $2.75 |
| Cortado | $3.50 |
| Cappuccino | $4.00 |
| Cuban\* | $4.50 / 5.25 |
| Latte | $5.00 |
| Americano | $3.00 |

**NON-ESPRESSO**

| | Price |
|---|---|
| Chai Latte\* | $5.00 |
| Matcha Latte | $5.00 |
| Earl Grey Tea | $3.00 |
| London Fog | $4.50 |
| Hot Chocolate | $1.50 / 2.25 / 3.00 |
| Lemonade *(add raspberry or lavender)* | $4.00 |
| Kids Club Milk Steamer *(add housemade strawberry syrup, mocha, or honey cinnamon)* | $1.50 / 2.25 / 3.00 |

**SEASONAL DRINKS**
- **Samoa Latte** — $5.75 — *Your favorite boxed cookie in latte form!* toasted coconut, mocha, salted caramel, topped with coconut flakes
- **Lemonberry Matcha** — $5.50 — *A perfect balance of tart & sweet!* huckleberry, house-made lemonade, combined with matcha
- **Orange Dream Doppio** — $4.50 — double shot of espresso over ice, topped with vanilla cold foam & orange zest
- **Frosted Iced Coffee** — $5.50 — *An icy cool spin on our classic iced coffee.* frosted mint, iced coffee, topped with vanilla cold foam & a sprinkle of sea salt

**ADD-ONS**
- Alternate milks (no upcharge): **oat, almond, breve**
- Double shot of espresso — **+ $1.50**
- Syrups — **+ $.60** — vanilla, caramel\*, mocha, white mocha\*, maple, honey, sugar free vanilla
- Seasonal cold foam — **+ $1**

> *\*contains dairy*
> Speech bubble: `FOLLOW US! @CRIEVEHALLBAGELCO`

---

## 3.7 Catering

- `h1` `Catering`
- `h3` `Let us cater your next event with our delicious, fresh bagels made with whole ingredients.`
- `h3` `We require **48 hours notice**.`
- Button: `Order Catering` → Google Form

**Image captions (12):**
`Bagel Box` · `Breakfast Bagelwich Box` · `Veggie Bagelwich Box` · `Lox Bagelwich Box` · `Fig and Pig Bagelwich Box` · `T.B.A. Bagelwich Box` · `20 or 40 oz Lox Tray` · `Snack Box with a Variety of Schmear` · `Pop Tart` · `Variety Box` · `Mini Cinnamon Rolls` · `Scones Box`

### ⚠️ CATERING MENU — transcribed from `Spring+2025+Catering+(1).png`

**BAGEL BOXES**
- **6 Bagel Box** — $30 — *6 assorted sliced bagels with 2-8oz flavor schmear of your choice*
- **12 Bagel Box** — $50 — *12 assorted sliced bagels with 1-8oz plain and 3-8oz flavor schmear of your choice*
- **18 Bagel Box** — $70 — *18 assorted sliced bagels with 2-8oz of plain and 4-8oz flavor schmears of your choice*

> **Bagel Flavors:** Plain, Sea Salt, Blueberry, Rosemary, Cheddar, Jalapeno Cheddar, Cinnamon Sugar, Chocolate Chip, Everything, and Sesame
> **Schmear Flavors:** Plain, Chive, Sundried Tomato, Maple Walnut, Toasted Everything, Strawberry, Vegan, and Butter.

**LOX TRAYS**
- 20 oz Lox Tray — $50 — *20 ounces of lox, cucumbers, tomatoes, red onion, and capers*
- 40 oz Lox Tray — $100 — *40 ounces of lox, cucumbers, tomatoes, red onion, and capers*

**BAKED GOODS** *(seasonal flavors for each)*

*Standard Boxes — box of 6:* Jumbo Muffins (GF) $30 · Scones $35 · Poptarts $40 · Cinnamon Rolls $48
*Mini Boxes — box of 12:* Mini Muffins $12 · Mini Cinnamon Rolls $45
*Variety Box* — $45 — *Mixture of our favorite baked goods.*

**PAPER GOODS**
Plates, Knives, Napkins *(based on head count)* — $0.15 · Drip Coffee — $3.00 · Iced Coffee and Batch Latte — $4.00

**BAGELWICH BOXES**

| | Set of 6 | Set of 12 |
|---|---|---|
| **Breakfast Bagelwich** — *plain sourdough bagels with egg, cheddar cheese, and choice of bacon, pork, or chicken sausage* | $60 | $120 |
| **Lox Bagelwich** — *plain sourdough bagels with chive schmear, tomato, cucumber, red onion, capers and lox* | $75 | $150 |
| **Fig and Pig Bagelwich** — *plain sourdough bagel with our whipped feta, fig jam, bagon and arugula* | $70 | $140 |
| **Vegan Bagelwich** — *plain sourdough bagels with vegan plain schmear, Beyond® vegan sausage, tomato, arugula and red onion* | $65 | $130 |
| **Veggie Bagelwich** — *plain sourdough bagels with chive schmear, tomato, cucumber, red onion, capers, and arugula* | $55 | $110 |
| **New Menu Bagelwich** — *Curious about this month's bagelwich special? Ask us about our bagelwich option available in both sets of 6 and 12. Pricing to be deteremined.* | — | — |

*(sic: "bagon" should be "bacon"; "deteremined" should be "determined")*

**ADDITIONAL BOXES**
- **Snack Box** — *Assorted sourdough bagels cut in fourths with a variety of schmears. Great for dipping!*
  - Set of 12 (4-8oz schmears) — $50
  - Set of 18 (6-8oz schmears) — $75
  - Set of 24 (8-8oz schmears) — $100

**DRINKS** *(additional drinks available upon request)*
- Drip Coffee — $25 *(96oz carafe)*
- Iced Coffee — $35 *(1 gallon, ice not included)*
- Orange Juice — $15
- Iced Tea — $10 *(1 gallon)*
- Batch Iced Latte — Gallon Latte with Whole Milk $45 · with Almond or Oat Milk $55

> *Ask about making any bagelwich box a party box with a bottled beverage, and a bag of chips per guest*

---

## 3.8 Gift Cards / Careers / Store / Bagel Cam / Contact

**Gift Cards**
- `h1` `Gift Cards`
- `h3` `We offer gift cards available both in-store and online for all of your gift-giving needs!`
- Button `Purchase Gift Card` → `toasttab.com/crievehallbagelco/giftcards`

**Careers**
- `h1` `Join Our Team`
- `h3` `Thank you for taking an interest in working for Crieve Hall Bagel Co.!`
- `h4` `We are always looking for amazing people to join our team. It is important to us that you are a positive team player…`
- `h4` `*All applicants must be at least 18 years old.`
- Button `Apply Now` → `forms.gle/RfVBr5M6fLe9odm49`

**Store**
- `h1` `Shop CHBCo.`
- `h3` `Bagels, Subscriptions, Holiday Pre-Orders and more!` *(sage `#90B09D` via `<span class="sqsrte-text-color--lightAccent">`)*
- Category: `Pre-Orders`
- Empty state: `No results found` / `No results match your search. Try removing a few filters.`

**Bagel Cam** *(unlinked)*
- `h1` `Bagel Cam`
- `h3` `We're doing it live!`
- Button `Order Catering`
- *(No camera feed. The image is named `Catering Menu.png`.)*

**Contact**
- Heading `Contact Us` (PNG)
- `h3` `Wanna say hi? We'd love to hear from you.`
- Form labels: `Name` · `First Name (required)` · `Last Name (required)` · `Email (required)` · `Message (required)` · Submit `Send`
- `h3` `If you have a donation or sponsorship request, please fill out the Donation Request form.`
- Button `Donation Request`
- `h3` `Come See Us` + both addresses (no hours)

---

## 3.9 Social links

| Platform | URL | Header | Footer |
|---|---|---|---|
| Instagram | `instagram.com/crievehallbagelco/` | ✅ navy in ring | ✅ black glyph |
| YouTube | `youtube.com/@CrieveHallBagelCo/shorts` | ✅ | ✅ |
| TikTok | `tiktok.com/@crievehallbagelco` | ✅ | ✅ |

The YouTube link points at `/shorts`, not the channel root.

---

## 3.10 Third-party dependencies

| Service | Used for |
|---|---|
| **Toast** | Online ordering (Trousdale), gift cards |
| **Uber Eats** | Delivery, both locations |
| **DoorDash** | Delivery, Inglewood only |
| **Google Forms** | Catering orders, job applications, donation requests |
| **Google Maps** | Two embeds |
| **Google Analytics / GTM** | Analytics |
| **Squarespace Commerce** | `/store` (currently empty) |

Nothing is handled in-house except the newsletter capture and the contact form.

---

## 3.11 Repeated phrases

| Phrase | Occurrences |
|---|---|
| `Come See Us` | Home (`h1`), Contact (`h3`) |
| `Order Catering` | Home, Catering, Bagel Cam (3 buttons → same Google Form) |
| `Crieve Hall Bagel Co.` | Every `<title>`, logo alt, Our Story ×2 |
| `sourdough` | Hero, Menu `h3`, Our Story ×5, catering menu throughout |
| `Open 7 Days` | Both location blocks |
| `Closed: New Year's Day / Independence Day / Thanksgiving Day / Christmas Day` | Both location blocks, verbatim |
| `Stay informed with our latest offers, updates, seasonal treats, and more.` | Newsletter block **and** newsletter pop-up |

---

## 3.12 Tone of voice

**Warm, plainspoken, faintly goofy, Nashville-local, kindness-forward.**

Concrete markers, with evidence:

1. **First-person plural, always.** "We are Ben and Lizzy", "We believe in quality", "We got all kinds." The brand speaks as two people, never as a company.
2. **Named founders.** Ben and Lizzy are named in body copy, and a testimonial thanks "Ben" by first name.
3. **Puns, deployed sparingly and only on food.** `Gettin' Chicky With It`, `Capre-Say No More`, `Fig & Pig`, `Da Werks`, `Big Boi`, `The Power of Sour(dough)`, `SCHMEAR KINDNESS`. The nav, the forms and the addresses are entirely straight.
4. **Local in-jokes.** `The Loretta` — "A cross town classic, if you know you know." (Loretta Lynn.) The three-star seal is the Tennessee flag device. Neighbourhood names (Crieve Hall, Inglewood, Trousdale) are used as if the reader knows them.
5. **Kindness as an explicit brand value.** "We believe in quality, and we believe in kindness." The stamp says `SCHMEAR KINDNESS`. The letterboard in the founders photo reads `AUTHENTICITY / HUSTLE / TEAMWORK / JOY`.
6. **Reassurance over persuasion.** "Don't worry, we aren't spammers and never sell your information to 3rd parties." No urgency, no scarcity, no discount language anywhere on the site.
7. **Ellipses and sentence fragments** for a conversational cadence: "Sourdough bread… / … has a lower glycemic index / … who wouldn't want a bite of that?"
8. **Enthusiastic punctuation.** "We're doing it live!", "Hey, Bagel Lovers!", "…gift-giving needs!"
9. **Health claims stated softly**, as questions and lists, never as marketing: "Did you know sourdough bread is a much healthier alternative…"
10. **Sentence case for headings**, ALL CAPS reserved for the wordmark, the order buttons, and the menu artwork.

### Copy rules for new content

- Say "we", never "Crieve Hall Bagel Co. is committed to…"
- Pun only on food names. Never on navigation, forms, errors, or addresses.
- Never use urgency, scarcity, discounts, or exclamation-stacking outside food copy.
- Prefer "schmear" to "cream cheese"; "bagelwich" to "sandwich"; "boiled and baked" to "fresh".
- Reassure before asking for anything (email, application, order).
- Keep hours, addresses and allergen notes in flat, unornamented sentences.

### Known typos in the source (fix, don't faithfully reproduce)

| Where | Says | Should say |
|---|---|---|
| Testimonial 3 | `Carloyn W.` | `Carolyn W.` |
| Our Story | `just a delicious - if not more?` | `just as delicious — if not more?` |
| Catering menu | `bagon and arugula` | `bacon and arugula` |
| Catering menu | `Pricing to be deteremined.` | `determined` |
| Catering menu | `choice or bacon, pork, or chicken sausage` | `choice of bacon…` |
| `<title>` on `/gallery` | `Gallery 3` | `Gallery` |
