# Gradient Mist: implement

Read this while building a deck from `assets/templates/mist.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/mist/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/mist.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme mist --engine deck --out <draft.html>
```

### Palette alternates

`lagoon`, `sunrise`, `lilac` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | รวมทุกข้อมูลลูกค้า ไว้ในหน้าจอเดียว |
| 2 | — | stat grid | ตัวเลขที่บอกว่าลูกค้าใช้จริง |
| 3 | — | bars, rings | รายได้โตต่อเนื่องตามการใช้งานจริง |
| 4 | — | compare | เปรียบเทียบเครื่องมือรายงานและคลาวด์ไลน์ |
| 5 | — | flow | ใช้เงินลงทุนเพื่อ 3 เรื่องหลัก |
| 6 | — | table | ความเสี่ยงที่ต้องระวังในระยะเติบโต |
| 7 | — | quote | — |
| 8 | — | — | ขอร่วมลงทุน45 ล้านบาท |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
