# risograph: implement

Read this while building a deck from `assets/templates/risograph.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/risograph/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/risograph.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme risograph --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | rg | — | มือเปื้อนดินซีนเล่มสี่ |
| 2 | rg | — | แปลงผักบนที่ว่าง หลังซอยเจ็ด |
| 3 | rg | — | ภาพเดียว พิมพ์สองรอบ |
| 4 | rg | — | มกราคม 2570 |
| 5 | rg | — | พับซีนแปดหน้า จากกระดาษแผ่นเดียว |
| 6 | rg | — | 120 เล่ม ไปอยู่ที่ไหนบ้าง |
| 7 | rg | — | ลอกไปติด ได้ทุกข้อ |
| 8 | rg | — | เปิดตัวเล่มสี่ อาทิตย์ 24 มกราคม |

### Style-owned classes

`.bl` `.bleed` `.bv` `.cal` `.ed` `.ev` `.evl` `.fc` `.fd` `.isle` `.kick` `.mono` `.op` `.sep` `.stk` `.zine` `.zl` `.zr`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
