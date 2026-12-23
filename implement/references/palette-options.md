# Palette options

Every style ships with its default palette plus three curated alternates in `scripts/palette-catalog.mjs`. Alternates keep the style's light/dark polarity so hard-coded contrast in the style CSS still holds. A palette changes color only; typography, geometry, ornament, icon weight, and motion stay with the template.

## Tokens

| Token | Role |
|---|---|
| `a1` | Primary accent: hero fields, rules, big numbers, gradient start |
| `a2` | Secondary accent: contrast blocks, highlights |
| `a3` | Tertiary accent: gradient end, small emphasis |
| `bg0` / `bg1` | Page field / raised surface |
| `ink` / `muted` | Body text / secondary text |

## Commands

```bash
node scripts/apply-palette.mjs --list <style>                 # show alternates with swatches
node scripts/apply-palette.mjs <deck.html> <palette-name>     # curated alternate
node scripts/apply-palette.mjs <deck.html> --custom a1=#hex,a2=#hex,a3=#hex   # user/brand colors (bg0,bg1,ink,muted optional)
```

Run it on the copied deck, before `embed-phosphor-icons.mjs`. It rewrites the token line and the literal accent colors inside the `STYLE_START`/`STYLE_END` block only.

## Recommending a palette

Offer the default plus the three alternates as a short list with one-line mood per option. If the user names brand colors, map them: dominant brand color to `a1`, darkest to `a2`, warm or bright secondary to `a3`; keep `bg*`/`ink`/`muted` from the template unless the brand has a defined neutral. Check contrast after applying: `ink` on `bg0` and `bg1` should stay at least 4.5:1, `a1` on `bg0` at least 3:1 for large text and rules. If the user's colors fail, propose the nearest passing shade instead of applying a failing one.
