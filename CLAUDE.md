# CLAUDE.md · Stuurman PT website

You are building the website for **Stuurman PT**, personal training by Jaap Stuurman in Amsterdam West.

Put this file in the root of the website repo. Copy the `context/` folder next to it.

## Read first
1. `context/01-brand-guidelines.md`: the brand rules.
2. `context/02-website-spec.md`: sections, menu, intake form, components, mobile UX rules.
3. `context/03-copy-deck.md`: all website copy. Use it word for word.
4. `context/screens/08-website-desktop.png` and `context/screens/09-mobile.png`: the visual target.

## Stack (suggested)
- React + TypeScript + Vite (or Next.js), Tailwind CSS.
- Tokens: `context/code/tokens.css` and `context/code/tailwind.config.js`. Shapes: `context/code/shapes.ts`.
- Fonts via @fontsource: Archivo (100 to 900), Archivo Narrow 700, Inter 400/500.
- Logos: `context/logos/*.svg`. Inline them as React components so the fill can follow the theme.

## Hard rules: never break these
- **No hex values in components.** Colours come from tokens only.
- **No rounded corners.** `border-radius: 0`. Buttons, cards, chips and inputs use the 45° chamfer via `clip-path` or SVG paths from `shapes.ts`.
- **Sage and sand never sit together.** The website uses white, black, sage and cobalt.
- **Headlines, labels, buttons and menu lowercase; body text in sentence case** (Jaap, 2026-12-05: capitalise sentence starts, "I", and names like Jaap, Amsterdam, Iconic Studio, NSCA). English. Never `text-transform: uppercase` on the website.
- **The wordmark is the SVG.** Never type "stuurman" as a heading in its place.
- **Headlines 32 px and up get the weight ramp.** Build a `<RampHeadline text="..." />` component: split into letters, map each non-space letter to Archivo weight 100 → 900 in even steps, `line-height: 0.92`. Keep it accessible: put the full text in an `aria-label` and set `aria-hidden` on the letter spans.
- **No stretched or squashed text.** Use Archivo Narrow for condensed labels.
- **One call to action:** "book your intro" → `#intake`.

## Mobile first
- 390 px design width, 20 px margin. Desktop 1440 px, 48 px margin.
- Tap targets 44 px or more. Main buttons 56 px high, full width on mobile.
- Body 16 px. No horizontal scroll.
- Sticky header with logo, "book" button and menu.
- Menu: full-screen black overlay, accordion, one section open at a time.
- Plans on mobile: featured card + list. Tapping a row opens a bottom sheet.
- Respect `env(safe-area-inset-bottom)`.

## Intake form
- 4 steps with a progress bar and a back button: you, goal, body, week (fields in the spec).
- Validate inline, with errors under the field in plain words.
- **No health data stored.** Step 3 only asks yes/no to discuss it in person.
- Submit by building a WhatsApp deep link (`https://wa.me/<number>?text=...`) or a `mailto:` with the answers. No backend needed for v1.
- Consent checkbox required.

## Accessibility
- WCAG 2.1 AA contrast. Check sage/black and cobalt/sage pairs at small sizes and use them only for large text if they fail.
- Visible focus states (2 px black or cobalt outline, no radius).
- `prefers-reduced-motion`: no animation on the ramp.

## Placeholders
Prices, phone, KVK, address, client stories and blog posts are placeholders. Keep them in one `content.ts` file so Jaap can update them in one place.

## Definition of done
- Matches the screens at 390 px and 1440 px.
- Lighthouse 90+ on performance and accessibility.
- No hex values outside the tokens, no `rounded-*` classes, no uppercase on the website.
