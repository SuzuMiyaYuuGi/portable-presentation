# Phosphor icon use

Source icons from the official `@phosphor-icons/core` SVG assets. This skill pins version `2.1.1` so a regenerated deck does not change unexpectedly. Phosphor Icons are MIT licensed; the embed script adds the complete copyright and permission notice to generated HTML.

Use solid colors for logos, initials, emblems, icon glyphs and their badges, including hover and selected states. Never use gradient fills, strokes or backplates on them. Inspect raster logos visually. Use an approved flat variant or the name in plain text if the only available artwork has gradients. Preserve original brand files. Decorative page backgrounds and data graphics may still use gradients.

## Placeholder

```html
<span
  class="ph-icon"
  data-phosphor-icon="rocket-launch"
  data-phosphor-weight="light"
  aria-hidden="true"></span>
```

For a semantic standalone icon, replace `aria-hidden` with `data-label="Launch plan"`. Prefer visible adjacent text whenever practical.

Run `node scripts/embed-phosphor-icons.mjs <file-or-directory>`. The script handles Phosphor's regular-weight filename convention, downloads only requested SVGs, injects them inline, preserves `currentColor`, and removes all placeholders. The result remains a single HTML file and works in print without an icon font.

## Weight contracts

| Style | Primary | Optional secondary |
|---|---|---|
| Modern | regular | bold |
| Classic | thin | light |
| Fantasy | duotone | fill |
| Futuristic | light | regular |
| Editorial | regular | none |
| Brutalist | bold | fill |

Use no more than two weights in one deck. Do not select weights per card.

## Craft rules

- Use icons for meaning: state, category, sequence, relationship, or one focal metaphor.
- Do not place an icon above every card title by default.
- Size icons from composition, not from a universal badge component.
- Recolor with `currentColor`; do not distort paths or stretch aspect ratios.
- Decorative icons use `aria-hidden="true"`. Semantic icons use `role="img"` and an accessible name.
- Keep icon names factual. Do not substitute a vaguely similar symbol when the requested meaning is safety-, finance-, or compliance-critical.
