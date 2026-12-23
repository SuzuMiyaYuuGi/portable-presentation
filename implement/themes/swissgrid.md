# swissgrid: implement

Read this while building a deck from `assets/templates/swissgrid.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/swissgrid/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/swissgrid.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme swissgrid --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sg | — | แผนเดินรถ ปีถัดไป |
| 2 | sg | — | ถึงตรงเวลา เกือบทุกขบวน |
| 3 | sg | — | ป้ายทุกสถานี ใช้ตารางเดียวกัน |
| 4 | sg | — | ขบวนออกช่วงเช้า |
| 5 | sg red | — | ขบวนแรก 05:40 ขบวนสุดท้าย 23:40 |
| 6 | sg | — | ผู้โดยสารรายเดือน |
| 7 | sg | — | สี่งานหลัก ของปี 2570 |
| 8 | sg red | — | ขอความเห็นชอบ ภายใน 31 มกราคม |

### Style-owned classes

`.info` `.lbl` `.pf` `.red` `.rule` `.sign` `.st` `.tt` `.wt`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
