# Implement: build a deck

Read this after the theme and the engine are chosen (see [../SKILL.md](../SKILL.md)). Run every command from this directory: paths here and in `references/` are relative to `implement/`.

```text
implement/
  engines/        plain JavaScript, one file per engine, mixes with any theme (engines/README.md)
  assets/templates/<id>.html   what a theme provides: slides, CSS and the shared core. Generated, never edited
  themes/<id>.md  notes for building with that template: sequence, own classes, palettes, traps
  template.html   the shared core (canonical source)
  scripts/        compose, finalize, QA, export, rebuild
  references/     layouts, copy register, imagery, icons, typography
```

## Workflow

The commands use a POSIX shell. On Windows run them in Git Bash (it comes with Git) or WSL.

1. **Copy the template.** Read `themes/<style>.md` first. Copy with `cp` (never through a read-then-write) and edit the copy. Read it for editing with the long lines filtered out:

   ```bash
   cp assets/templates/<style>.html <deck.html>
   awk 'length < 4000' <deck.html>     # markup without inline art and icon lines
   ```
   Never edit files under `assets/templates/` directly; the maintainer rebuild overwrites them. Do not combine markup or ornament from different style files. A non-default palette without a client brand: `node scripts/apply-palette.mjs <deck.html> <palette-name>` or `--custom a1=#hex,a2=#hex,a3=#hex`.
2. **Compose the slides from the agreed rhythm.** The template's sample sequence shows how its world handles each pattern; it is not a fixed outline. Pick patterns from [references/layout-catalog.md](references/layout-catalog.md) for what each slide must do: one idea per slide, no silhouette more than twice in a row (except in a fixed-frame template whose theme file (`themes/<id>.md`) says so, such as `consulting`), a quiet slide after a dense one, interaction only where exploring helps. Split overflow instead of shrinking type. Replace every sample string, including footer labels, header kickers, brand subtitles, and photo credits.
3. **Write in the right voice.** Read [references/copy-register.md](references/copy-register.md). The template declares a default register in `<meta name="presgen:register">`; change it when the occasion differs (sales language for a product pitch, business language for a company profile, ภาษาราชการ for government). Keep facts, numbers, names, and obligations exactly as supplied.
4. **Add images** when agreed. Read [references/imagery.md](references/imagery.md): search licensed sources, verify every URL, write `alt` text, add a visible credit, keep text on photos behind a scrim. Use `.media`, `.s-cover`, `.mosaic`, `data-zoom`, and `.kb` from the layout catalog.
5. Set the root language to match the primary narration (Thai samples use `<html lang="th">`, English decks use `<html lang="en">`). Replace the entire sample title element, including its language, with the actual presentation title. Read [references/language-typography.md](references/language-typography.md). Preserve the template's Latin-first/Thai-second Google Font stack and declared weights.
6. Use solid colors for logos, initials, emblems, icon glyphs, badges, hotspot pins and tab controls, including hover and selected states. Never use gradient fills, strokes or backplates on them. Inspect raster logos visually. Use an approved flat variant or the name in plain text if the only available artwork has gradients. Preserve original brand files. Decorative page backgrounds and data graphics may still use gradients. Use Phosphor only where an icon carries meaning. Read [references/phosphor-icons.md](references/phosphor-icons.md), add placeholders, then run:

   ```bash
   node scripts/embed-phosphor-icons.mjs <deck.html>
   ```
7. Replace the sample identity in headers, footers, titles, alt text, accessible names and CSS labels. Check `scripts/sample-identities.json` for the selected style. Delivery QA rejects retained sample names. Replace each `data-sample-qr` link and its SVG together with a verified destination and matching scannable code, or remove the block. Scan the result at presentation size and remove the marker only once verified. The library example resolves to `https://example.org`.
    Preserve the engine invariants below. Adapt content and style-owned components; do not add visible fixed controls.
8. **Read every slide for voice and accuracy.** Check the register against the brief. Verify names, dates, outcomes, figures, units, citations, alt text, contact links and calls to action. A copy linter cannot confirm these facts. Correct the actual source, including the register meta tag.
9. **Finalize every deck and every revision.** On the working copy, run the single delivery command below. It rejects an empty or stock title and a clear Thai/English language mismatch, embeds any new icons, runs the language check, optimizes new remote photos, measures all slide transitions, and runs strict layout and interaction QA at 1280×720, 360×800, 390×844 and 820×1180. It replaces the working HTML only after all checks exit successfully. Each run writes a fresh directory of logs, screenshots and a SHA-256 receipt. Never use `--template` for a delivery.

    ```bash
    node scripts/finalize-deck.mjs <working-deck.html> <qa-directory>
    ```

    If the user requests separate image files, run `node scripts/optimize-deck.mjs <working-deck.html> --external` before finalization. Deliver the matching assets directory beside the HTML. Review warnings and fix every failure. For a failed check, run its individual script to diagnose, then rerun the complete command.
10. **Inspect the actual screenshots and controls.** Open the images in each of the four QA folders. Confirm that the visual hierarchy, text wrapping, contrast, and interactive states still make sense at each size.
    The desktop run covers every landscape window from 721px: they all show the same scaled 1280×720 stage. QA also opens every flip card, tab and hotspot.
    QA and export require Node.js 22 or newer. The scripts look for Chrome, Edge, or Chromium; set `CHROMIUM` or pass `--browser <path>` to use another build. If Chrome cannot open its profile on a shared filesystem, set `PRESGEN_PROFILE_DIR` to a short, existing path on a local filesystem.
    A deck ships only when strict QA exits 0 at all four sizes. Use a fresh `--shots` folder per revision and look at the screenshots: headlines must break at sensible Thai word boundaries, artwork and photos must not compete with the copy, and the layout rhythm must vary (fixed-frame templates vary only light/dark fields and the content band).
11. **Export the formats the user requested.** Default to the standalone HTML deck:

    ```bash
    node scripts/export-deck.mjs <deck.html> --pdf --out <dir>   # --pptx or --png for other formats
    ```
    PDF pages and PPTX slides are full-slide images, so they match the deck exactly. The PDF carries an invisible text layer for search and copy. PPTX text is not editable (slide titles go into the speaker notes); mention that when delivering PPTX. PPTX needs `pptxgenjs` (`npm ci` in the skill directory). Content behind interaction gets its own page: a slide with flip cards adds a page with every card turned, and a slide with tabs adds one page per other tab. Each hotspot adds a page showing its note. Check all cards on overflow rails across the continuation pages and compare search results with the visible page. External links on visible credits remain clickable in PDF and PPTX. Check the exported pages and links before delivery. PNG export writes a numbered sequence in `<deck>-png/`; use a fresh `--out` when an older export exists.

## Engine goes on last

`finalize-deck.mjs` checks copy and layout on the plain deck. Put the engine on the finalized file, then check the staging:

```bash
node scripts/compose-deck.mjs --deck <deck.html> --engine proposal --out <deck-proposal.html>
node scripts/qa-engine.mjs --shots <dir> <deck-proposal.html>
```

Running `compose-deck.mjs --deck` again swaps the engine. Slides and theme stay byte-identical. To revise the copy, edit the plain deck, finalize it, and compose again. Export PDF, PPTX and PNG from the plain deck.

## Thai and readability rules

- Thai marks sit above and below the line box. Keep Thai headings at line-height 1.34 or more, display numbers at 1.30 or more, and body text at 1.5 or more when they contain Thai. Never set a Thai line-height below 1.18.
- Do not add `overflow:hidden` or `clip-path` tight around Thai text. Reveal animations must end with an inset of `-.45em` or wider, never `inset(0)`.
- Keep text colors at 4.5:1 or better against what is actually behind them (3:1 for 24px+ or bold 18.6px+). Artwork and photos count as background.
- Edge artwork and Phosphor ornaments are decoration. They fade out before the copy column and must never sit under or over text.
- Write a long Thai headline as two short lines with `<br>` at a word boundary instead of letting it wrap one word per line.
- The Thai word breaker splits some compounds (เครือ|ข่าย, ส่ง|เสริม, ทุก|ครั้ง, เอน|จิน). `data-words` headlines already keep common prefixes with the next word (การ, ความ, ภาค, นัก, ผู้, ส่วน, ภาคตะวันออกเฉียงเหนือ). Wrap any other compound or loanword that must stay whole in `<span class="nobr">…</span>`, and check the screenshots for bad breaks. A `small-text` QA warning means the slide is too dense: split it.
- Tables with 4 or more columns scroll sideways on phones. Keep the first column short so the row label stays readable.
- Give each rail and table a meaningful nearby heading. If several share a heading, set a distinct accessible name on each scroll container. When the content overflows, Tab focuses the container. Use ←/→ to scroll, Home/End to jump to either edge, then Tab to move out. Test both directions on the phone layout.
- Keep big numbers short: write `128.5` with the unit "ล้านบาท" in the label, not `128,500,000`. `data-digits="thai"` renders counters in Thai numerals for formal decks.

## Engine invariants

- **HUD**: hidden by default. It appears only when the audience clicks or taps the slide itself (not a control, not a drag or swipe), never on pointer movement and never on a slide change, and hides after a short idle. Previous and Next on the HUD also dismiss it. Keyboard focus on a HUD button shows it, so keyboard users see what they focus. On phones a tap on the slide shows it too. When the mouse moves over a slide the HUD dismisses after a 230 ms pause, leaving time to reach the buttons. A drag dismisses it immediately. The options button opens a zoomable reading view and lets the audience disable motion and single-letter shortcuts. The 3px progress line is the only permanent navigation chrome.
- **Display modes** (`scripts/media-modes.mjs`): a landscape screen from 721px wide, or any screen from 1200px, shows a fixed 1280×720 canvas scaled to the window, so a deck that passes QA at 1280×720 looks the same on a 1000px laptop window, 1080p, 4K, projectors, after resize and in fullscreen. Phones scroll in one column. Portrait tablets from 721 to 1199px scroll with two columns for galleries, comparisons and grids. Write sizes in px or `cqw`/`cqh` and breakpoints as `max-width:720px` (scrolling styles) or `min-width:721px` (stage); the build rewrites them to the two modes and converts `vw`/`vh`. In a hand-written deck, use the same queries as `media-modes.mjs`. Print (Ctrl+P) uses 1280×720 pages with every animation at its end state.
- **Print**: `data-print="hide"` removes tap/click hints on paper; `<button class="flip" data-print="back">` prints only the back of a card whose back repeats the question.
- **Reading size**: body copy is 15–17px on the 1280×720 canvas and never below 13px; QA fails a slide when more than 30% of its body copy is below 15px. Labels (kicker, tag, pill, footer, credit) may be smaller. Cut or split copy instead of shrinking it.
- Keep keyboard (`←→`, PgUp/PgDn, Space, Home/End, `F`, `G`/Esc), swipe, `#n` deep-links, overview, `?auto=N`, reduced-motion, print CSS, mobile scroll mode, and `?debug` overflow warnings. Focus inside a component (range slider, tab, flip card, rail) keeps its own keys.
- `data-step` fragments reveal one per "next"; any jump (hash, overview, Home/End, going back) shows the slide complete.
- The resting CSS of `[data-words] .w` and `[data-animate]` is the final, readable state; the hidden start lives only in the keyframe `from`. Never give these elements a static offset, rotation, blur, or opacity (wrap a rotated frame inside the animated element instead). QA `motion-rest` replays the motion and fails this.
- Numeric markup contains the final value. Use `data-count`, and add `data-dec` for decimals. Counters get thousands separators; a year counter (`1998`, `2569`) needs `data-sep="none"` unless the text right before it is a year label such as `พ.ศ.`, `ค.ศ.` or `ปี`. Bars use `--w`; rings use `data-ring`; SVG chart lines use `pathLength="1"`.
- Interaction-only states (closed popovers, inactive tab panels, flip backs) use `hidden` or `inert`; anything the audience must read also appears as visible copy, because print shows only the resting state.
- Decorative icons and bands are `aria-hidden="true"`; semantic icons need an accessible name. Never use an icon as the only label for a non-obvious action.
- Do not put the same icon-card composition across a deck. Icons may label, annotate, become a diagram node, or act as one deliberate focal object.

## Motion on slower devices

If three frames take longer than 42 ms within the first 880 ms of an entrance, the deck switches to a short fade and static decoration. After one more entrance it retries full motion. Repeated slow entrances extend that interval to two and then four slides. A smooth entrance resets the interval. For diagnostics, open the deck with `?motion=full` or `?motion=light`. The system reduced-motion preference takes precedence.

## Verify (maintainers)

After changing templates, styles, or the engine:

```bash
node scripts/rebuild-templates.mjs                  # or --only <id>,<id>
node scripts/validate-templates.mjs
node scripts/qa-deck.mjs --template --strict assets/templates/*.html
node scripts/qa-deck.mjs --template --strict --width 360 --height 800 assets/templates/*.html
node scripts/qa-deck.mjs --template --strict --width 390 --height 844 assets/templates/*.html
node scripts/qa-deck.mjs --template --strict --width 820 --height 1180 assets/templates/*.html
node scripts/check-copy.mjs assets/templates/*.html
node scripts/qa-scenes.mjs <id>                     # canvas styles: same picture on a sharp screen and a phone
node scripts/perf-deck.mjs --template assets/templates/<id>.html
node scripts/perf-deck.mjs --template --motion full assets/templates/<id>.html   # independent full-motion measurement
node scripts/gen-style-index.mjs                    # writes ../design/references/style-index.md
node scripts/gen-theme-docs.mjs                     # refresh themes/<id>.md; --check fails when stale
```

`template.html` is the canonical engine. Catalog styles live in `scripts/build-style-templates.mjs` and `scripts/additional-style-catalog.mjs`; new styles and upgrades live in `scripts/styles/<id>.mjs` (read [references/authoring-styles.md](references/authoring-styles.md)). Files under `assets/templates/` are generated. Palette alternates live in `scripts/palette-catalog.mjs` and are applied per deck. The builder embeds verified local WebP samples and pinned Phosphor SVGs before writing HTML. Use the rebuild command to run validation and refresh the theme documents as well. Its last step refreshes `Portable-Presentation-All-Templates.html`, the single page that shows every template with its creation date. Never hand-build another sample page. The gallery script dates a new template once in `template-dates.json`; do not edit or delete existing dates (`approx` marks dates recovered from file times). To refresh only the gallery, run `node scripts/build-template-gallery.mjs`.

Before delivering a deck (the `--template` flag is only for maintaining samples):

- language check done (linter clean of errors and a read-through against the register);
- optimizer run and `perf-deck.mjs` has no FAIL;
- strict desktop, phone and portrait tablet QA all exit 0;
- no console errors or `[presgen] slide N overflows` warnings;
- idle screenshots show no HUD over content;
- deep-link `#2` opens only slide 2;
- counters, bars, rings, chart lines, and reveals replay correctly; interactive components work by mouse, touch, and keyboard;
- mobile and print views show final values and all inline icons;
- no unresolved `data-phosphor-icon` placeholders remain;
- every photo has alt text and a credit;
- the Google Fonts stylesheet loads with `display=swap`, and the fallback remains readable when blocked.

The engine monitors frame intervals during entrances. Three intervals above 42 ms within the sampling window switch the current presentation to a short fade with static decoration and final metric values. The performance report records the motion mode per transition. Respect reduced motion even on a fast device.


For motion diagnosis, `?motion=full` keeps all transitions on and `?motion=light` uses a short fade. The default is adaptive. Both respect the operating system’s reduced-motion preference. Keep the normal adaptive report separate from a forced run. Use `--motion full` and `--motion light` with `perf-deck.mjs` to reproduce those paths. Strict desktop QA also checks for theme-specific loops and pseudo-element animation in light mode on every slide.
