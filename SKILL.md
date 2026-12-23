---
name: portable-presentation
description: Create or upgrade standalone HTML slide decks from 100+ style-specific themes and swappable JavaScript engines (full-screen deck, proposal bar with contents and TH/EN, scrolling document, zooming canvas, presenter window, kiosk loop), with register-checked Thai/English copy, licensed photos, client and presenter branding, QA, mobile reading, and PDF/PPTX/PNG export. Also a design library for any UI, web page, document or graphic, where every theme has a design capture with signature details, exact tokens, components, reusable drawings, evidence and real references. Use for presentations, pitches, briefings, roadmaps, seminars, and when UX/UI work needs a documented visual direction or a design captured into the library.
---

# Portable Presentation

Two halves that do not depend on each other. Take only the half the job needs.

| Half | Answers | Use it for |
|---|---|---|
| [`design/`](design/README.md) | What does this look consist of, where does it come from, how do I build something that belongs to it? | Slides, web pages, app screens, documents, posters |
| [`implement/`](implement/README.md) | How do I turn a look into a working deck, and how should that deck behave? | Slides only |

A **theme** provides the template (slides and CSS). An **engine** is only JavaScript that stages it. Any theme works with any engine.

## Workflow for a deck

1. **Shortlist themes.** Read [design/references/style-index.md](design/references/style-index.md) and [style-routing.md](design/references/style-routing.md). Pick 2 or 3 from the topic, audience and occasion, then read `design/themes/<id>/DESIGN.md` for each.
2. **Ask once** for what the brief leaves open (`AskUserQuestion` when available), recommended option first:
   - theme;
   - **engine** (table below);
   - layout rhythm: image-led, data-led, story-led, document-led, or the theme default ([layout-catalog.md](implement/references/layout-catalog.md), "Asking the user");
   - images: supplied only, licensed search, or none; interactivity: none, light or explorable; copy register when the occasion is ambiguous.

   If the user said to go ahead without questions, choose and say what you chose. Keep the theme and engine of an existing deck unless a redesign is in scope.
3. **Research the brands** with [brand-research.md](design/references/brand-research.md). The client's own colours, logo, vocabulary and examples lead the deck (`client-brand.json`). The presenter appears on the first and last slide only (`--presenter techex` for TechEx). Use only emblems an agency supplies. Never draw or download a Garuda, royal emblem or ministry seal. Without a client brand, offer the curated palettes in [palette-options.md](implement/references/palette-options.md) when palette is part of the request.
4. **Build** by [implement/README.md](implement/README.md): copy the template, apply the brand, compose the slides, write the copy, add images and icons.
5. **Finalize** with `finalize-deck.mjs`. A deck ships only when every check exits 0 at all four sizes.
6. **Put the engine on** with `compose-deck.mjs`, then run `qa-engine.mjs`.
7. **Look at the screenshots yourself**, desktop and phone.
8. **Export** what was asked for. The standalone HTML is the default.

## Choose an engine

| Engine | The audience gets | Pick it when |
|---|---|---|
| `deck` | One full-screen slide, no visible controls | A talk on a projector |
| `proposal` | A control bar: contents, sources, TH/EN, chapter progress, PDF, spotlight on the item under discussion | A client meeting where people jump back and ask |
| `scroll` | One long page with a side table of contents | A file people open and read alone |
| `canvas` | All slides on one board, a camera that travels, a zoom-out map | A story, a system or a workshop where position carries meaning |
| `+presenter` | Add-on: speaker window with next slide, notes, timer, laser, black screen | Someone speaks from a second screen |
| `+kiosk` | Add-on: loops by reading time, opens tabs, restarts after a touch | An unattended booth or lobby screen |

```bash
cd implement
node scripts/compose-deck.mjs --list
node scripts/compose-deck.mjs --theme bauhaus --engine canvas --out draft.html          # try a pair
node scripts/compose-deck.mjs --deck final.html --engine proposal+presenter --out client.html
```

[implement/engines/README.md](implement/engines/README.md) has keys, options, bilingual slides, speaker notes and the contract for a new engine.

## Workflow for other UI work

1. Find a direction in [style-index.md](design/references/style-index.md), or by looking through `design/themes/*/screenshots/01-slide.webp`.
2. Read that theme's `DESIGN.md`: sections 1 and 2 first (intent and signature details), then 9 (components). Follow its section 15 for the real works behind the look.
3. Import `tokens.css`, reuse the drawings in `assets/`, and compare your screen with `screenshots/`.
4. When no theme fits, capture a new direction with the `design-capture` skill into `design/captures/<slug>/` ([design/README.md](design/README.md)).

## Template gallery

`Portable-Presentation-All-Templates.html` is the committed static gallery for every theme and view engine. It is also published at [GitHub Pages](https://suzumiyayuugi.github.io/portable-presentation/Portable-Presentation-All-Templates.html). Rebuild it with `node implement/scripts/build-template-gallery.mjs`, or let `node implement/scripts/rebuild-templates.mjs` refresh it after validation. Never hand-build another sample page.

## Rules that hold everywhere

- Themes are not recoloured to impersonate one another. Palette alone never makes a new theme.
- Never edit files under `implement/assets/templates/`; the rebuild overwrites them.
- Keep facts, figures, names and obligations exactly as supplied. Replace every sample string, credit and QR code.
- References and captures record other people's work for study. Do not ship their artwork, logos or fonts without checking the licence.
- Thai line height: 1.34 or more for headings, 1.5 or more for body text.

## Maintain

Commands and checks for changing themes, the core or the engines are in [implement/README.md](implement/README.md), "Verify (maintainers)". After a theme changes, refresh its capture too: `node design/scripts/capture-theme.mjs <id> && node design/scripts/gen-design-docs.mjs <id>`.
