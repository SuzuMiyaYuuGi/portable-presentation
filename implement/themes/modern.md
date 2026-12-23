# Modern Studio: implement

Read this while building a deck from `assets/templates/modern.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/modern/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/modern.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme modern --engine proposal --out <draft.html>
```

### Palette alternates

`emerald`, `crimson`, `graphite` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ต่อยอดบริการเดิม สู่รายได้ประจำ |
| 2 | — | stat grid | ลูกค้าพร้อมจ่ายเพิ่ม เพื่อบริการต่อเนื่อง |
| 3 | — | bars, rings | สามตลาดที่ให้ทั้งขนาดและความเร็ว |
| 4 | — | compare | เปรียบเทียบงานรายโครงการ และบริการรายเดือน |
| 5 | — | flow | เริ่มเล็ก แต่เชื่อมทุกเฟส 2 เฟส |
| 6 | — | table | ความเสี่ยงและมาตรการควบคุม |
| 7 | — | quote | — |
| 8 | — | — | อนุมัติโครงการนำร่อง |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
