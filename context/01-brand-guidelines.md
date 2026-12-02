# Stuurman PT · Brand guidelines

Personal training by Jaap Stuurman, Amsterdam West, since 2019.
Strength and mobility, one on one, in a plan that grows with you.

Chosen direction: **Growth**. Visual reference: `screens/00` to `screens/09`.

---

## 1. The idea

**Every letter gets stronger.**

- Type grows from thin to heavy inside one line, the way a client grows week by week.
- 1 step: one letter, where you start.
- 1 week: the word builds, a little heavier each time.
- 1 person: the name carries the weight you add.

Growth runs the whole brand: schedules, progress, programmes and personal stories all use the same growing type.

See `screens/00-the-idea.png`.

---

## 2. Logo

| File | Use |
|---|---|
| `logos/stuurman-logo-main-*.svg` | **Main logo.** Horizontal wordmark. Headers, hero, documents, anywhere with width. |
| `logos/stuurman-logo-stacked-*.svg` | **Stacked logo.** "stuur" over "man". Footers, square formats, profile pictures, tight spaces. |

Colours: `cobalt`, `black`, `white`. Pick the one with contrast against the background (see colour pairs).

Rules:
- The wordmark is always lowercase: **stuurman**.
- Never type "stuurman" as text in place of the logo. Always use the SVG.
- Never apply the headline weight ramp to the wordmark.
- Never stretch, rotate (except the vertical lockup), outline or recolour outside the palette.
- Minimum size: 64 px wide (main), 40 px wide (stacked).
- Clear space: the height of the "t" on every side.

Lockups (see `screens/01-logo.png` and `screens/02-lockups-and-icons.png`):
- stuurman + pt
- stuurman | personal training
- stuurman | strength and mobility
- stuur / man stacked, with or without "personal training"
- vertical: stuurman reading upwards, s at the bottom. Use on the edge of a photo or as a flag.

---

## 3. Icons: one cut, many jobs

Every icon is a square or tag with corners cut at 45°. **No rounded corners anywhere in the brand.**

| Icon | Use |
|---|---|
| Chamfer plate (S + PT) | App icon, avatar, stamp |
| Cut that grows (S, deeper cut each week) | Progress badge: week 01, 04, 08, 12 |
| Slant tag (01, 02, 03) | Series badge for reels, carousels, programmes |
| Extruded S | Progress: start, halfway, now |
| Word tag (spt. / stuur. / jaap.) | One word, lowercase, on photos |
| SPT block | Sign-off, merch, watermark |

Shape paths live in `code/shapes.ts`.

---

## 4. Colour

| Name | Hex | Role |
|---|---|---|
| Cobalt | `#1F4BB8` | Brand colour, logo, highlights |
| Sage | `#9DB39A` | Buttons, calm sections |
| Black | `#0B0B0B` | Type, dark sections |
| White | `#FFFFFF` | Website background |
| Sand | `#E3D5BC` | Print, warm social backgrounds |

**Approved pairs (background / type):** sage/black, sage/cobalt, cobalt/white, cobalt/sage, black/sage, black/white, white/cobalt, white/black, sand/black, sand/cobalt.

**Hard rule: sage and sand never sit together.** Not on one slide, not next to each other in a feed.

See `screens/03-colour.png`.

---

## 5. Type and case

| Font | Use |
|---|---|
| **Archivo** Thin → Black | Headlines, with the weight ramp |
| **Archivo Narrow** Bold | Buttons, menu items, plan names, small headings under 32 px |
| **Inter** Regular / Medium | Body 16 px, labels 12 px |

### Headline rule: the weight ramp
- The weight grows letter by letter from Archivo Thin to Archivo Black across the line.
- 2 to 5 words. 32 px and up. Line height 92%.
- Statement: ramp the whole line. One word: short and heavy. Client story: ramp the result. Quote: light quote, ramp the answer.

### Case rule
- **Website: lowercase only.** Headlines, buttons, labels, everything.
- **Social media: uppercase only.**
- Never mix cases inside one element.
- The wordmark is always lowercase, in every channel.
- Single-letter icon marks (S, K, M, PT) and client initials keep their capitals.

> Note: slide B07 in the screens shows an older case rule. **B11 · Copy rules replaces it.**

See `screens/04-type-and-copy.png`.

---

## 6. Copy and voice

- **English everywhere.** Dutch only where the law needs it (the kvk line).
- Short sentences. Say "you". Name real things: the stairs, the bags, your back.
- No tricks, no hype, no fitness clichés.
- One call to action across the brand: **book your intro** (website) / **BOOK YOUR INTRO** (social). The intro is free.

Tone examples:
- "stronger than you think"
- "every rep counts. every week a step stronger than the last. that is the plan."
- "strength first. heavy where it counts, light where it can be."
- "trained by jaap. no tricks, just a plan that fits your week."

---

## 7. Grid

- Social: one grid for every post. Margin W/12 on every side.
- Headline starts on column 1, top row, max three lines.
- Body: columns 1 to 8, Inter, 1/5 of the headline size.
- Wordmark: four columns wide, bottom row, left aligned.
- Layout grid: six columns, gutter a fifth of a column. Plates span whole columns.
- The cut: every corner at 45°, a quarter of the plate width.
- Per slide: one plate, one headline, one tag. That is the maximum.

Formats:
| Format | Size | Note |
|---|---|---|
| Feed post | 1080 × 1350 | Default for posts and carousels |
| Square | 1080 × 1080 | Avoid, the profile grid cuts the sides |
| Story / reel | 1080 × 1920 | Keep 250 px clear top and bottom |
| Profile grid tile | 3:4 | Keep text 60 px from the sides |

See `screens/05-grid.png`.

---

## 8. Photography

- Jaap, full weight. Black and white, high contrast, real gym and outdoor light.
- Layouts: full bleed (ramp headline bottom left), photo top (photo 60%, words underneath), name across (wordmark bleeds across the bottom), split (photo left, story right).
- Crop for the format. On mobile: face first, never shrink a desktop crop.
- Only two photos exist today (studio, outdoor). A shoot is needed before launch.

See `screens/06-photography.png`.

---

## 9. Social

- Twelve post layouts, ten story layouts, bold carousel covers, highlight covers (K, M, R, S, J, ?).
- Feed rules: never the same background twice in a row, sage and sand never meet, every post keeps air (one big line, small body, empty space), every third post carries Jaap or a client.
- The plate (S, K, WEEK) is uppercase territory. The wordmark and word tags stay lowercase.

> The social examples in `screens/07-social.png` still show Dutch copy. Treat them as **layout references**. New posts are written in English, uppercase.

---

## 10. Website and mobile

See `02-website-spec.md` and `03-copy-deck.md`.
Screens: `screens/08-website-desktop.png`, `screens/09-mobile.png`.
