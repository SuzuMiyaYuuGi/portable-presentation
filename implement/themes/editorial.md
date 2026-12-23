# Editorial Review: implement

Read this while building a deck from `assets/templates/editorial.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/editorial/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/editorial.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme editorial --engine canvas --out <draft.html>
```

### Palette alternates

`ink-blue`, `olive`, `burgundy` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | เมืองที่กินได้ กับความทรงจำที่เปลี่ยนไป |
| 2 | — | stat grid | ตัวเลขที่ได้จากการเดินหกวัน |
| 3 | — | bars, rings | รสชาติที่คนกลับมาหา |
| 4 | — | compare | สองภาพของย่านเดียว ที่รสชาติยังจำได้ |
| 5 | — | flow | แผนเดินสำรวจ 5 ขั้น |
| 6 | — | table | ข้อสังเกตหลักจากหน้างาน |
| 7 | — | quote | — |
| 8 | — | — | อ่านย่านนี้ให้ลึกกว่าอาหาร |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
