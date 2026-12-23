# Mega Type: implement

Read this while building a deck from `assets/templates/megatype.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/megatype/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/megatype.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme megatype --engine canvas --out <draft.html>
```

### Palette alternates

`midnight`, `black-red`, `forest-lime` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ทำแคมเปญ ที่คนจำได้ |
| 2 | — | stat grid | แคมเปญที่ดีเริ่มจากโจทย์ที่ชัด |
| 3 | — | bars, rings | เวลาส่วนใหญ่ไปกับการทดสอบไอเดีย |
| 4 | — | compare | เปรียบเทียบแบบบอกตรงและแบบชวนคุย |
| 5 | — | flow | จากโจทย์ถึงแคมเปญแรก 4 ขั้น |
| 6 | — | table | ความเสี่ยงที่ต้องจัดการก่อนเปิดตัว |
| 7 | — | quote | — |
| 8 | — | — | เริ่มจากโจทย์จริงใน 30 นาที |

### Style-owned classes

`.presenter-credit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
