# Brand research

A deck for a client should look and sound like it was made for that client. The presenter's own brand stays small: a credit on the first and last slide.

## What to collect

Look up the official website first (homepage, About, Products/Services, News or Projects, the page footer), then the press kit or brand guide if one is public. Collect:

| Item | Where it usually is | How it is used |
|---|---|---|
| Logo (prefer SVG or a large PNG with transparency) | header `<img>`, footer, `/assets/brand/`, press kit | header mark on every slide (`logo`) |
| Brand colors | CSS custom properties (`--color-*`, `--brand-*`), buttons, logo | `colors.a1` dominant, `a2` darkest, `a3` warm or bright secondary |
| Typeface | `font-family` in the site CSS, Google Fonts links | `font` (Google Fonts family only) |
| Tagline and tone | hero headline, meta description | closing slide line, tone of the copy |
| Products, recent projects, customers | Services, Portfolio, News pages | concrete examples in the content slides |
| Their own vocabulary | headlines and section titles | reuse their words, not generic ones |

Useful commands:

```bash
curl -sSL -A "Mozilla/5.0" https://example.com/ -o home.html
grep -oiE '<img[^>]*(logo|brand)[^>]*>' home.html
grep -oE -- '--[a-z-]*(color|brand|primary)[a-z-]*:[^;}]+' site.css | sort -u
```

## brand.json

```json
{
  "name": "Client Co.",
  "tagline": "Their own tagline",
  "logo": "logo.png",
  "colors": { "a1": "#0b6e4f", "a2": "#08312a", "a3": "#f2a541" },
  "font": "Anuphan",
  "voice": "One line on how they describe themselves",
  "source": "URLs and the date you fetched them"
}
```

Optional fields: `colors.bg0`/`bg1`/`ink`/`muted` replace the template field with the brand's own background and text colors (keep the template's light/dark polarity; QA still decides). Use this when the style's field color would read as a different brand, for example acid's neon green for a pastel client.

More optional fields: `logoOnDark` (light logo, gets a dark chip), `logoBg` (chip color), `logoWide: true` (horizontal wordmark, chip widens up to 150px), `initials` (short Thai/English abbreviation such as "กฟภ" when there is no logo).

`logo` can be a path relative to the JSON file or a `data:` URI. Keep the files next to the deck so the deck stays self-contained after `apply-brand.mjs` inlines them.

## Rules

- Use only assets from the brand's own official sources. Record the URL and date in `source`.
- Do not redraw, recolor, stretch, or crop a logo. If only a light-on-dark logo exists, place it on a dark chip (the presenter credit does this).
- Check contrast after applying the colors: run `scripts/qa-deck.mjs`. If a brand color fails as text, keep it for fills and rules and let the QA-approved ink carry the text.
- If you cannot find a reliable logo or color, say so and ask the user for the file instead of guessing.
- Client data is the user's business information. Do not send it to services other than the client's own website.

## TechEx (bundled presenter kit)

`assets/brands/techex/brand.json`: TechEx, "Code to Impact", signal yellow `#ffd000`, ink `#101010`, warm white `#f4f0e8`, typeface Anuphan. Source: https://www.techex.co.th/ (`/assets/brand/techex-mark-on-dark-tight.png`, `/assets/app.css`), fetched 2026-11-12.
