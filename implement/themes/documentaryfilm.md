# documentaryfilm: implement

Read this while building a deck from `assets/templates/documentaryfilm.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/documentaryfilm/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/documentaryfilm.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme documentaryfilm --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | df | — | คลื่นสุดท้าย |
| 2 | df | — | — |
| 3 | df | — | — |
| 4 | df | — | — |
| 5 | df | — | — |
| 6 | df | — | — |
| 7 | df black | — | — |
| 8 | df | — | — |

### Style-owned classes

`.c1-t` `.c2-lt` `.c4-act` `.c5-n` `.c6-l` `.c6-wrap` `.c7-q` `.c8-cr` `.c8-pr` `.df-n` `.roll` `.sub`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
