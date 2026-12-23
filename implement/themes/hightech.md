# High-Tech Control: implement

Read this while building a deck from `assets/templates/hightech.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/hightech/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/hightech.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme hightech --engine deck --out <draft.html>
```

### Palette alternates

`signal-red`, `circuit-green`, `lab-blue` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ประมวลผลในตู้เดียว ไม่ต้องพึ่งคลาวด์ |
| 2 | — | stat grid | อ่านสเปกจากผลทดสอบจริง |
| 3 | — | bars, rings | งานหลักอยู่ที่การประมวลผลภาพ |
| 4 | — | compare | รวมศูนย์หรือประมวลผลในตู้ |
| 5 | — | flow | ติดตั้งและเริ่มใช้งาน 5 ขั้นตอน |
| 6 | — | table | ข้อจำกัดที่ต้องรู้ก่อนติดตั้ง |
| 7 | — | quote | — |
| 8 | — | — | ส่งโจทย์ให้ทีมประเมิน |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
