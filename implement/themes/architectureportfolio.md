# architectureportfolio: implement

Read this while building a deck from `assets/templates/architectureportfolio.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/architectureportfolio/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/architectureportfolio.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme architectureportfolio --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ap | — | หอสมุดชุมชนลานไม้ |
| 2 | ap | — | ผังพื้นชั้น 1 |
| 3 | ap | — | รูปตัด A–A |
| 4 | ap | — | แยกชั้นอาคาร |
| 5 | ap | — | ผังบริเวณและแดดลม |
| 6 | ap | — | แผงวัสดุ |
| 7 | ap | — | ตารางพื้นที่ |
| 8 | ap | — | สารบัญแบบ |

### Style-owned classes

`.ap-d` `.ap-g` `.ap-tb` `.c1-el` `.c2-pl` `.c3-se` `.c4-ax` `.c4-l` `.c5-si` `.c6-m` `.c6-mb` `.c7-st` `.c7-tb` `.c8-ix` `.lab` `.lg` `.lift` `.tbt`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
