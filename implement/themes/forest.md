# Forest Canopy: implement

Read this while building a deck from `assets/templates/forest.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/forest/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/forest.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme forest --engine scroll --out <draft.html>
```

### Palette alternates

`autumn`, `pine-mist`, `wildflower` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ตื่นขึ้นในหมอก และเดินไปกับป่า |
| 2 | — | stat grid | ตัวเลขที่ควรรู้ก่อนออกเดิน |
| 3 | — | bars, rings | วันที่สองยาวที่สุดแต่ทางเรียบกว่า |
| 4 | — | compare | ป่าที่เราเดินผ่าน ควรได้อะไรมากกว่าภาพถ่าย |
| 5 | — | flow | กำหนดการ 3 วัน |
| 6 | — | table | ข้อปฏิบัติก่อนเข้าเขตป่า |
| 7 | — | quote | — |
| 8 | — | — | ออกเดินไปกับป่าดงฝน |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
