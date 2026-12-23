# staratlas: implement

Read this while building a deck from `assets/templates/staratlas.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/staratlas/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/staratlas.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme staratlas --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sa1 | — | แผนที่ดาว เหนือเรา |
| 2 | sa2 | — | ยิ่งค่าน้อย ดาวยิ่งสว่าง |
| 3 | sa3 | — | โยงเจ็ดดาว เป็นหมีใหญ่ |
| 4 | sa4 | — | เดือนไหนเห็นดาวอะไร |
| 5 | sa5 | — | จากเมฆฝุ่นถึงดาวแคระขาว |
| 6 | sa6 | — | แผนที่ชีวิตของดาว |
| 7 | sa7 | — | มุมเงยเท่ากับละติจูด |
| 8 | sa8 | — | ท้องฟ้ายังรอ ให้เราอ่าน |

### Style-owned classes

`.B` `.H` `.I` `.J` `.L` `.M` `.N` `.O` `.Q` `.R` `.S` `.T` `.V` `.W` `.X` `.Y` `.Z` `.a4` `.a5` `.e1` `.e2` `.e3` `.e4` `.e5` `.e6` `.r1` `.r2` `.r3` `.r4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
