# Design library

Looks that can be reused for slides, web pages, app screens, documents and graphics. Nothing here needs the slide engine.

```text
design/
  references/        find a look: style-index.md (all themes), style-routing.md (occasion → theme), brand-research.md
  themes/<id>/       a look we made
    DESIGN.md        the design capture: intent, signature details, tokens, components, motion, voice, references
    tokens.css       :root variables, ready to import
    screenshots/     every slide, close-ups at 2x, the phone layout, the rebuild check
    assets/          standalone SVG drawings, ours to reuse
    components.html  the same look as product UI: navigation, form, table, states
    references/      photographs of the real works named in DESIGN.md section 15
    evidence/        measured styles, layer stacks and motion logs behind every exact value
  captures/<slug>/   a look somebody else made, recorded with the design-capture skill
  scripts/           capture-theme, gen-design-docs, shot-reference, check-components
```

## Read a theme

Sections follow the `design-capture` template, so both folders read the same way: 1 intent, 2 signature details, 3 colour, 4 type, 5 layout, 6 materials, 7 icons, 8 imagery, 9 components, 10 motion, 11 voice, 12 tokens, 13 assets, 14 notes, 15 references.

Blocks between `<!-- measured:x -->` markers are read from the page and regenerated. Everything else is written by hand and kept. Correct the hand-written text directly.

## Add a look

**Someone else's design** (a site, app, game, poster, brand book): invoke the `design-capture` skill and give it `design/captures/<slug>/` as the output folder. Use its scripts, sweeps and `check.mjs`. Raw captures are large (one full game capture is about 160 MB), so keep only the ones the team will use, and check licences before anything is shared outside the team.

**A new theme of our own:**

1. Collect references first. Photograph each source page and view the picture:
   `node design/scripts/shot-reference.mjs "<https url>" design/themes/<id>/references/01-<slug>.webp`
2. Build the theme ([../implement/references/authoring-styles.md](../implement/references/authoring-styles.md)).
3. `node design/scripts/capture-theme.mjs <id>` writes screenshots, evidence and drawings.
4. `node design/scripts/gen-design-docs.mjs <id>` creates `DESIGN.md` with every `<Write: …>` placeholder that a person or agent must fill.
5. Rebuild check: an agent that has seen only `DESIGN.md`, `tokens.css` and `assets/` builds `components.html`. Compare it with the screenshots, correct the document where they differ, and record the result in section 14.
6. `node design/scripts/check-components.mjs <id>` and `node design/scripts/gen-design-docs.mjs <id> --check` must pass. The first one opens `components.html` at 1280 and 390 px and reports overflow, cut text, weak contrast (also over pictures), small controls and dead tabs or dialogs.

The scripts need Chromium and the `design-capture` skill (`DESIGN_CAPTURE=<dir>` overrides its location). On a shared NTFS drive set `PRESGEN_PROFILE_DIR` to a local folder.

## Rules that carry over to any UI

- Thai text: line-height 1.34 or more for headings and 1.5 or more for body text. Do not clip Thai marks with tight `overflow:hidden` or `clip-path`.
- Contrast: 4.5:1 for body text and 3:1 for 24px+ or bold 18.6px+ text, measured against what is really behind the text.
- Decoration never sits under or over text, and it hides on narrow screens.
- Motion ends in the readable resting state and respects `prefers-reduced-motion`.
- Never draw a Garuda, a royal emblem, a ministry seal, or a real company logo. Use a neutral placeholder.
- Keep the theme's own font pair.
