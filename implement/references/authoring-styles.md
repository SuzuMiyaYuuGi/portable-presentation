# Authoring a template style (maintainers)

A template is one file in `assets/templates/`, generated from the shared engine in `template.html` plus one style module. New styles and upgrades of catalog styles live in `scripts/styles/<id>.mjs`. Never edit generated files. Read `DESIGN.md` first, then [layout-catalog.md](layout-catalog.md), [copy-register.md](copy-register.md), and [imagery.md](imagery.md). The reference implementation is `scripts/styles/ministry.mjs`.

## Module shape

```js
const S = '[data-style="<id>"]';
export default {
  id: "<id>",                    // = file name, lowercase a-z0-9-
  name: "Display Name",
  category: "government|travel|food|corporate|product|project|story|education|health|finance|lifestyle|event|nonprofit|agriculture|science|sport|creative|tech|culture",
  register: "government|corporate|sales|tourism|food|storytelling|project|product|education|community|luxury",
  transition: "fade|slide|wipe|iris|rise|zoom|shutter|curtain|page",
  fonts: "https://fonts.googleapis.com/css2?family=<Latin>:wght@…&family=<Thai>:wght@…&display=swap",
  icons: [["phosphor-name","weight"], …],   // cycled through each slide's .mark
  decorations: [["phosphor-name","weight"], …], // optional hero ornaments (.scene-decor .decor-N), positioned in css
  art: true,                     // optional: inline assets/art/<id>.svg edge illustration (token colours only)
  routing: { useWhen, fonts, grammar, avoid },  // one row in ../design/references/style-index.md
  credits: "Photo: <author> · <source> · <license>", // when the sample uses photos
  css: String.raw`…`,            // every selector scoped to ${S}
  slides: String.raw`…`,         // the sample deck: <section class="slide active">…</section><section class="slide">…
  script: String.raw`…`,         // optional, runs after the engine; keep it tiny
};
```

Upgrading an existing catalog style: same file name as the style id, add `extends: true`. Your `css` is appended after the catalog css (so later rules win at equal specificity), and `slides`, `transition`, `register`, `category`, `routing`, `credits` replace or add. Keep the style's identity (fonts, palette, geometry) unless it is broken.

## Quality bar for every template

> **Expansion styles.** The 54 styles listed in [expansion-compositions.md](../../design/references/expansion-compositions.md) each own one composition: frame, cover, slide list and a signature slide. Read that row before editing one. They share only `scripts/styles/_shell.mjs`, which has no layout. Never add a shared slide factory for them: one was tried and every deck came out with the same skeleton.

> **Playable styles.** The 50 styles listed in [live-compositions.md](../../design/references/live-compositions.md) are drawn on canvas and react to the viewer. Their runtime is `scripts/styles/_live.mjs`: `live.scene` (draw, play, enter and rest state of one slide), `live.canvas`, `live.drag`, `live.pick`, `live.keep`, `live.say`. Rules: a scene runs only on the open slide, a control always changes the picture and a value, works by keyboard, and has a good rest state for reduced motion, print and export. Draw full-slide scenes in 1280×720 stage px with `live.canvas(…, { fit: true })` and give the canvas `height:auto;aspect-ratio:16/9` on phones; never reset the transform to device px. `node scripts/qa-scenes.mjs <id>` compares every scene on a sharp screen and a phone with the desktop picture. Set canvas `font` with every space in place (`500 34px/1 Maitree`): the browser drops an invalid value without an error.

> **Two families.** Catalog styles extended with `scripts/styles/_classic.mjs` keep the original 8-slide sample and are not redesigned. Fixed-frame styles (`consulting` and the templates whose `themes/<id>.md` says "Fixed frame") follow the frame rules in `../design/themes/consulting/DESIGN.md` and `themes/<id>.md` instead of the "Spectacular, never plain" and "Layout variety" paragraphs below: hairlines instead of layered cards, 17–18px body copy, one frame repeated on every slide, at most about one dark slide in three, quiet entrances. Their reference implementation is `scripts/styles/consulting.mjs`. `frontier` is a third case: it has its own builder (`scripts/frontier-style.mjs`) and follows the general rules below.

**Spectacular, never plain.** Every template, government and corporate included, must look like a top agency's keynote. No slide is "flat colour + white boxes": use layered backgrounds (deep fields, gradients, CSS/SVG patterns such as guilloché or lattices, faint oversized ornaments or watermark numerals), depth (framed panels, corner ornaments, shadows, overlapping frames), photos where they help, and at least one visual hero per content slide (photo, big numeral, gauge, chart, map, medallion). `ministry` shows the bar for an official deck.

**Distinct world.** Recognisable in grayscale with the copy removed: own type pairing (Latin + Thai Google Fonts, never the exact pair of another template), own palette, own geometry, ornament, and signature component. Compare against `../design/references/style-index.md` before choosing.

**Layout variety.** A sample deck of 9-11 slides using at least 8 different patterns from the layout catalog, chosen for the genre (a travel deck leads with cover photos, mosaic, itinerary; a board deck with agenda, docket, table). No silhouette more than twice in a row. Do not copy another template's slide order. At least one slide must be something only this genre would show (menu card, itinerary, decision box, floor-plan hotspots, chapter divider…).

**Motion.** Own keyframes for `[data-animate]` and `[data-words] .w` that express the world (stamp, slide-in like a document, bloom, pour, flicker…), always ending at `opacity:1; transform:none; filter:none`. A static offset, rotation, or blur on these elements fails QA `motion-rest`. Pick a `transition` that fits. Infinite motion only on decoration, at most 2 loops per slide, transform/opacity only.

**Interaction.** At least two different components from the catalog (hotspots, before/after, flip, tabs, rail, tilt, lightbox, fragments) where they make sense for the genre; government decks may keep it to tabs and fragments.

**Copy.** Realistic sample content for the genre in Thai (English allowed where natural), written in the declared register. Read [copy-register.md](copy-register.md). Sample organisations are fictional ("บริษัทตัวอย่าง", "กระทรวงตัวอย่าง"); never invent real statistics about real organisations. Replace every engine sample string, including header kicker and footer labels.

**Images.** Genres that sell with pictures (travel, food, product, real estate, lifestyle, story, event) use real photos from the sources in imagery.md (Unsplash CDN, Openverse results, Wikimedia Commons thumbs at 1280px/1920px), each verified to return HTTP 200 (`curl -sI "<url>" | head -1`), with `alt` text and a visible `.credit` caption naming the author, source and license. For Unsplash use `?w=1600&q=70&auto=format&fit=crop` for covers and `w=900` for figures. QA fails a slide whose image does not load (`broken-image`). Cache each reviewed source using `node scripts/prepare-sample-photo.mjs "<source-url>" <local-photo> 1440` (1000 for small figures). The [imagery guide](imagery.md) describes attribution and the local WebP store. The builder embeds the photo and keeps the gradient fallback. Government and data decks may use no photos.

**Thai typography.** Heading line-height ≥ 1.34, display numbers ≥ 1.30, and body ≥ 1.5 for Thai. Long Thai headlines: two lines with `<br>` at a word boundary. Wrap compounds that must not split in `<span class="nobr">`. Never clip Thai text with tight `overflow:hidden` or `clip-path`.

**Contrast.** 4.5:1 for body, 3:1 for large text, measured against what is really behind the text (photos and art count). Header strips with dark fills: set `--hdr-ink`, `--hdr-muted`, `--hdr-accent` for desktop and `--th-ink` for dark table heads (the shared safety layer reads these). Cover slides: keep the scrim (`--scrim`) strong enough behind the copy column.

**Performance.** No `backdrop-filter` on repeated cards, no `filter:blur()` above 12px on large layers, no animated `box-shadow`/`width`/`top`. Set `--slide-bg` (opaque) so wipe/push transitions paint a solid slide. Template file ≤ 180 KB excluding embedded art. Credits and captions never overlap the footer, header, or copy (QA checks `.credit` and `figcaption`).

**Mobile and print.** At 360 and 390 px the deck becomes a scrolling page. Stack large panels and keep short related metrics together when they fit. Check that captions and credits have room to wrap away from interactive controls. Portrait tablets from 721 through 1199px keep split galleries and comparisons in two columns. Theme breakpoints at 720px also supply compact colors, artwork and overflow rules to tablets. Check both layouts. Decoration hides on phones. Print shows final states on 1280×720 pages. Narrow `@media(max-width…)` rules are screen-only (the build adds `screen and`).

**Units and reading size.** The desktop deck is a 1280×720 stage scaled to the window, so use px or `cqw`/`cqh` (the build rewrites `vw`/`vh`/`vmin`/`vmax` to container units). Body copy is 15–17px; nothing a person must read is below 13px (QA `small-text`).

Use solid colors for logos, initials, emblems, icon glyphs and their badges, including hover and selected states. Never use gradient fills, strokes or backplates on them. Inspect raster logos visually. Use an approved flat variant or the name in plain text if the only available artwork has gradients. Preserve original brand files. Decorative page backgrounds and data graphics may still use gradients.

**Safety of brand marks.** Never draw a Garuda, a royal emblem, a ministry seal, or a real company logo. Use an emblem placeholder (`.emblem` with a neutral Phosphor icon and an aria-label telling the user to replace it).

**Sample names.** List each fictional brand and product for the new style in `scripts/sample-identities.json`. Include at least one distinctive name from the sample. Validation rejects stale entries, and delivery QA checks visible text, hidden panels, alt text, accessible labels and CSS captions.

**Example QR codes.** Write `<!-- SAMPLE_QR -->` at the desired position. The builder inserts a scannable link to `https://example.org`. Label the example visibly. Delivery QA rejects the sample until both the code and link have been replaced or removed.

## Build and check (your files only)

```bash
node scripts/rebuild-templates.mjs --only <id>[,<id2>]
node scripts/qa-deck.mjs --template --strict --shots <qa-dir>/<id>/d assets/templates/<id>.html
node scripts/qa-deck.mjs --template --strict --width 820 --height 1180 --shots <qa-dir>/<id>/t assets/templates/<id>.html
node scripts/qa-deck.mjs --template --strict --width 360 --height 800 --shots <qa-dir>/<id>/narrow assets/templates/<id>.html
node scripts/qa-deck.mjs --template --strict --width 390 --height 844 --shots <qa-dir>/<id>/m assets/templates/<id>.html
node scripts/check-copy.mjs assets/templates/<id>.html
node scripts/perf-deck.mjs --template assets/templates/<id>.html
```

All four QA runs must print `ok`. Then look at every screenshot (`montage <id>-{1..N}.png -tile 2x -geometry 640x360+4+4 sheet.png` makes a contact sheet): balanced composition, no awkward Thai line breaks, no huge empty areas, artwork never competing with copy. Fix and re-run until clean.

Do not edit `template.html`, `scripts/build-style-templates.mjs`, `scripts/additional-style-catalog.mjs`, other style modules, or QA scripts. If the engine blocks you, report it instead of working around it.
