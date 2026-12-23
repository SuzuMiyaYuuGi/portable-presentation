# claymorph: implement

Read this while building a deck from `assets/templates/claymorph.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/claymorph/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/claymorph.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme claymorph --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cl | — | คาบคณิต ปั้นได้ |
| 2 | cl | — | วันนี้มีสามคำถาม |
| 3 | cl | — | ต่อบล็อก นับฝาขวด |
| 4 | cl | — | พาเต่าไปหาผักกาด |
| 5 | cl | — | หนึ่งคาบ 50 นาที |
| 6 | cl | — | จับคู่ ให้ครบ |
| 7 | cl | — | แบ่งสี่ส่วนเท่ากัน |
| 8 | cl | — | เก่งมาก ป.2/1 |

### Style-owned classes

`.crop` `.huge` `.lab` `.qt` `.slab` `.up`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
