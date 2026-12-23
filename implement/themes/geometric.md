# Bold Geometric: implement

Read this while building a deck from `assets/templates/geometric.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/geometric/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/geometric.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme geometric --engine proposal --out <draft.html>
```

### Palette alternates

`navy`, `teal`, `orange` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | สร้างธุรกิจให้พร้อม สำหรับการเปลี่ยนแปลง |
| 2 | — | stat grid | ผลลัพธ์ที่วัดได้จากโครงการจริง |
| 3 | — | bars, rings | บริการที่ปรึกษาและก่อสร้างเป็นสัดส่วนหลัก |
| 4 | — | compare | จากแยกขั้นตอน สู่การร่วมสร้างไปด้วยกัน |
| 5 | — | flow | สี่จังหวะจากโจทย์สู่ผลลัพธ์ |
| 6 | — | table | บริการหลักและกลุ่มลูกค้า |
| 7 | — | quote | — |
| 8 | — | — | เริ่มต้นคุยกันเรื่องโครงการของคุณ |

### Style-owned classes

`.brand-initials` `.brand-logo`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
