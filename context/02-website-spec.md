# Stuurman PT · Website spec

Design source: Figma file "Stuurman PT — Brand foundations", page **FINAL · Growth**, sections 08 (website) and 09 (mobile).
Screens: `screens/08-website-desktop.png`, `screens/09-mobile.png`.

---

## Global rules

- All text lowercase and in English. Wordmark is the SVG, never typed.
- Headlines 32 px and up use the weight ramp (Archivo Thin → Black, line height 92%).
- Buttons and menu items: Archivo Narrow Bold. Body: Inter 16 px. Labels: Inter 12 px.
- No rounded corners. Buttons, cards and inputs use a 45° chamfer (top-left and bottom-right).
- Colours from tokens only. Sage and sand never together. The website uses white, black, sage, cobalt.
- Main call to action everywhere: **book your intro** → intake form.

---

## Sitemap and menu

| Menu item | Opens | Sub-items |
|---|---|---|
| home | Closes menu, scrolls to top | none |
| plans | Plans page | 12 week plan, 1-on-1 session, 10-session pass, mobility check, duo training, online coaching. Each scrolls to its card. Tapping a plan opens the plan details sheet. |
| about jaap | One page with tabs | my story, approach, the studio (anchor jumps) |
| clients | One page with tabs | stories, results |
| blog | Blog index with filter | strength, mobility, recovery (opens with that filter on) |
| contact | Intake step 1 | book an intro, whatsapp (opens app), email (opens mail) |

Mobile menu behaviour: full-screen black overlay, accordion, **one section open at a time**, count badge on closed items, "book your intro" button pinned above the home indicator.

> Clients and blog need real content before launch. If there are no 3 real stories and 3 real articles, drop both from the menu.

---

## Desktop (1440 px, margin 48 px)

1. **Hero**: photo, ramped headline "stronger than you think", nav, intro line, call to action.
2. **Mission**: "small reps for big steps in your life." with photo and grid.
3. **Plans catalogue**: filter chips, 6 plan cards (3 × 2). The 12 week plan card is black and marked "most chosen".
4. **Name tunnel**: "jaap" and the main logo framing a photo.
5. **The plan**: "a plan that grows with you, week by week", SPT block over the main logo, two principles (strength, mobility).
6. **Founder**: chamfer-cut photo, quote, short bio.
7. **Quote**: full-bleed photo, "trained by jaap. no tricks…"
8. **Type poster**: "strong / stronger / strongest" on sage, "between stimulus & response is space to grow."
9. **Intake**: 4-step form (see below), direct whatsapp and email buttons.
10. **Footer**: stacked logo, contact, newsletter field, legal line.

## Mobile (390 px, margin 20 px)

1. Sticky header: main logo, "book" button, menu.
2. Hero: photo, ramped headline, one line, "book your intro", "see the plans ↓".
3. Plans: "choose your plan", featured 12 week plan card, then two lists: single sessions / alongside your training. One line and one price per row. Tap a row → bottom sheet with details.
4. The plan: headline + K (strength) and M (mobility) principles. On sage.
5. Founder: compact card, small chamfered photo, name, quote, "read my story →".
6. Intake step 1.
7. Footer: stacked logo, newsletter, contact, legal line.

Removed on mobile on purpose: mission block, name tunnel, quote block, type poster. They repeat the hero.

### Mobile UX rules
- Tap targets 44 px or more, 8 px apart. Main buttons 56 px, full width, in thumb reach.
- Body 16 px, labels 12 px. Headlines scale from up to 150 px on desktop to 40 to 88 px on mobile.
- One column. No sideways scrolling. Filters wrap.
- "book your intro" is always one tap away: header button, hero, menu.
- Content clears the status bar and the 34 px home area.
- Photos cropped for a phone, face first.

---

## Intake form

Purpose: a new client books a free intro. Jaap replies within 24 hours by whatsapp or email.

| Step | Fields |
|---|---|
| 01 you | name *, phone *, email *, contact preference (whatsapp / email / call) |
| 02 goal | goal chips: get stronger, move better, less pain, lose weight, sports performance, restart after a break. Free text: "what do you want to do in 12 weeks?" |
| 03 body | "any injuries, pain or a medical condition?" no / yes, i would like to discuss it |
| 04 week | experience: new / now and then / already training. When: morning / evening / weekend. Which plan: 1-on-1 / duo / 12 week plan / online / not sure yet |

Rules:
- Progress bar with 4 steps and a way back on every step.
- Labels above fields. Errors under the field in plain words, e.g. "enter a full number, 10 digits".
- Consent checkbox: "i agree that stuurman pt may use my details to contact me."
- **Privacy:** no health details in the form. The PAR-Q+ health check happens in person at the first session (GDPR: health data is special-category data).
- Submit options: "send via whatsapp" or "send by email". Direct whatsapp / email buttons for people who skip the form.

---

## Components

| Component | Spec |
|---|---|
| Button primary | Sage fill, black Archivo Narrow Bold label, ↘ icon, 56 px high on mobile, chamfer 12 to 14 px |
| Button dark | Black fill, white label |
| Plan card (featured) | Black, chamfer 18 px, label "most chosen · programme", name, price, 3 bullets, primary button |
| Plan row | Name (Archivo Narrow 20), one-line sub (Inter 13, 60%), price right, chevron, 1 px hairline |
| Chip | Chamfer 8 px, 36 px high, black outline; active = black fill |
| Input | 1 px black outline, 52 px high, label above |
| Bottom sheet | White, handle, title, price, bullets, "choose this plan" |
| Eyebrow | `[ section     detail ]`, Inter Medium 12, 60% opacity |
