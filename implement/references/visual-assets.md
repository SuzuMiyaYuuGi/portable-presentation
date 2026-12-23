# Theme edge artwork

The fourteen narrative templates carry an original vector illustration on the right edge. Each lives in `assets/art/<style>.svg`. The build inlines the SVG into the template, so decks stay standalone, offline HTML files.

## Why vector

The artwork uses only the style tokens (`var(--a1)`, `var(--bg0)`, `var(--ink)` and so on, plus `color-mix`). When `apply-palette.mjs` or `apply-brand.mjs` sets a client palette, the artwork recolors with the deck. A client deck never carries the template's original colors in its background.

## SVG contract

- Root: `<svg xmlns="http://www.w3.org/2000/svg" class="art-<style>" viewBox="0 0 1600 900" preserveAspectRatio="xMaxYMax slice" data-hero="0.6" data-rest="0.1">`. No XML prolog and no width or height attributes.
- `data-hero` is the opacity on the opening slide. `data-rest` is the opacity on every other slide. The shared CSS also applies a left-fading mask, so put the subject mass at the right edge (x ≥ 950; x ≥ 1150 for the centered heroes formal, civic, and sky).
- Colors come from tokens only, set in `style="fill:…;stroke:…"`. Do not use presentation attributes such as `fill="var(--a1)"` or selector stylesheets. No literal hex colors, except `#fff` and `#000` inside `color-mix`.
- No `<image>`, `<script>`, `<text>`, `<foreignObject>`, or external references. Keep each file under 20 KB. `scripts/validate-templates.mjs` checks these rules.
- No people, mascots, characters, logos, flags, emblems, real landmarks, or anything resembling existing IP.
- Keep core text, charts, labels, and data in semantic HTML. The art is decorative (`aria-hidden`). The art is hidden at mobile reading widths.

## Asset map

| Style | File | Composition |
|---|---|---|
| Cartoon | `cartoon.svg` | Comic starburst, halftone field, motion streaks, impact stars |
| Anime | `anime.svg` | Banded cel sun, two-tone cloud banks, drifting petals, sparkles |
| Playful | `playful.svg` | Paper kite with bow-tie tail, cut-paper clouds, confetti |
| Retro | `retro.svg` | 1970s rainbow arcs, sunburst fan, pills, starburst sticker |
| Formal | `formal.svg` | Guilloché rosette and double-rule frame |
| Civic | `civic.svg` | Generic columned civic facade with a compass circle |
| Ancient | `ancient.svg` | Ionic column, laurel branch, amphora, Greek-key band |
| Heritage | `heritage.svg` | Archive collage: photo prints, index cards, stamp, twine, plain wax seal |
| Deep Sea | `deepsea.svg` | Light shafts, kelp, jellyfish, bubbles, distant whale silhouette |
| Forest | `forest.svg` | Layered pine ridges, mist bands, moon, ferns, fireflies |
| Sky | `sky.svg` | Cloud bank, sun glow, paper plane with looping trail, birds |
| Urban | `urban.svg` | Tower grid skyline, crane, viaduct with train, lamp, crosswalk |
| High-Tech | `hightech.svg` | Silicon wafer die grid, PCB traces, scan band |
| Frontier Industrial | `frontier.svg` | Light topographic contours, a ticked survey rule, a datum line, and plus marks on a white field |

## Frontier Industrial / TERN-9

See [the theme guide](../themes/frontier.md). The 18-page sample combines the 12 original layouts with an interactive mission list, area selector, character dossier, skill selector, field gallery and radio sweep. Use original cast members, maps and industrial objects. Keep lookalikes, borrowed branding and permanent sidebars out.

The ten illustrations were generated for TERN-9. The compiler embeds each WebP in `assets/art/frontier/` once in `#frontier-media`. Source prompts are in `prompts.json`. Update the corresponding `--fr-*` variable and accessible name in `sample.mjs` or `screens.mjs`. Use a white ground for peak, crawler, mina and anon. The selectors share images with the navigation thumbnails. Preserve `relief.mjs` for the contour map. The current edition uses `data-fr-cut`. Earlier files using `data-fr-scene` contain their own runtime.

The full-page side menu is hidden until a click on the stage. Each entry uses `data-fr-label`, falling back to a heading. Do not reserve a rail when it is hidden. Keep the navigation engine intact. All motion terminates in the readable state and can be interrupted.

## Provenance

The SVGs were drawn on 2026-11-13 from generated geometry (Node scripts) and hand-placed shapes, with no traced or third-party artwork. They replace the 2026-08-21 PNG vignettes, which were removed from the skill.
