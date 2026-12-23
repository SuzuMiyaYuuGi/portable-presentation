# Engines

An engine is one JavaScript file. It decides how slides are staged and navigated. It never edits slide markup or theme CSS, takes its colours from the theme's tokens, and works with every theme.

`compose-deck.mjs` writes `_kit.js` and the chosen engines into the deck as one block after the shared core, so the deck stays a single file. Composing again replaces the block.

| File | Kind | Keys it adds | Options |
|---|---|---|---|
| `deck.js` | view | `L` language | |
| `proposal.js` | view | `G` contents, `S` spotlight the next item, `Esc` clear, `L` language | `data-source="…"` on a slide adds a line to the sources list; visible credits are collected by themselves |
| `scroll.js` | view | scroll, or the usual slide keys | |
| `canvas.js` | view | `G` map, `Esc` or `Enter` back in, click a slide on the map | |
| `presenter.js` | add-on | `P` speaker window, `B` black; in the window `L` laser, `T` timer | `<template data-notes>…</template>` in a slide |
| `kiosk.js` | add-on | any touch pauses | `?dwell=12` seconds per slide, `?wait=30` seconds before it resumes |

One view per deck, plus add-ons: `canvas+presenter`. `kiosk` and `presenter` do not combine. The core keys (arrows, space, Home, End, `F`, `#n` links, swipe) work in all of them. On phones every view becomes the core's one-column scroll. Printing gives one slide per page.

## Bilingual decks

Write all slides in the first language, then the same slides in the same order with `lang` on the section. Keep ids unique across languages.

```html
<section class="slide">…</section>           <!-- html lang="th" -->
<section class="slide" lang="en">…</section>
```

The engine shows one language at a time and keeps the page when it switches. `?lang=en` opens in English. QA of the plain deck sees both sets as one long deck, which is what you want: both get checked. PDF export from the plain deck contains both languages; print from the browser for one.

## Write another engine

Add `engines/<name>.js`, list it in `VIEWS` or `ADDONS` in `scripts/compose-deck.mjs`, and add its behaviour to `scripts/qa-engine.mjs`. Use the kit before writing anything new:

| `Presgen.` | Does |
|---|---|
| `on(fn)` | Calls `fn(index)` now and after every slide change, whatever caused it |
| `reserve({bottom: 58})` | Keeps an edge of the window free for controls; the stage rescales |
| `board((i, slide) => ({x, y, s}))` | Shows all slides at once at those positions, in 1280×720 px units |
| `keys({s: fn})` | Adds keys. Return `false` to let the core handle the key |
| `list(fn)`, `button(label, icon, fn)`, `icons`, `el`, `css` | Themed controls |
| `langs`, `lang`, `setLang(l)` | Languages |
| `calm`, `phone`, `role` | Reduced or light motion, phone layout, `audience` or `presenter` window |

Core globals: `slides`, `cur`, `show(i)`, `next()`, `prev()`, `slideTitle(slide)`, `toggleFS()`. Wrap the file in a function, return early when `Presgen.role` is not yours, keep every control at 44 px or more, and give it a Thai label.
