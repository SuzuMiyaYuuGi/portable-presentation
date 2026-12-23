# Formal Protocol: implement

Read this while building a deck from `assets/templates/formal.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/formal/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/formal.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme formal --engine proposal --out <draft.html>
```

### Palette alternates

`charcoal-gold`, `forest-executive`, `midnight-silver` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | โครงการรถไฟฟ้ารางเบา ส่วนต่อขยายตะวันออก |
| 2 | — | stat grid | ตัวเลขสำคัญประกอบการพิจารณา |
| 3 | — | bars, rings | เงินลงทุนส่วนใหญ่อยู่ที่งานโยธา |
| 4 | — | compare | เปรียบเทียบทางเลือก A และ B |
| 5 | — | flow | ขั้นตอนหลังได้รับอนุมัติ 5 ขั้น |
| 6 | — | table | ความเสี่ยงหลักและมาตรการควบคุม |
| 7 | — | quote | — |
| 8 | — | — | ข้อเสนอเพื่อพิจารณา |

### Style-owned classes

`.decor-1`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
