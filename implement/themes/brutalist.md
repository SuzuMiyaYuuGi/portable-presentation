# Brutalist Manifesto: implement

Read this while building a deck from `assets/templates/brutalist.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/brutalist/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/brutalist.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `nonprofit` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme brutalist --engine scroll --out <draft.html>
```

### Palette alternates

`blood-white`, `cyan-shock`, `lime-riot` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | วัฒนธรรมไม่ใช่ของประดับ มันคือวิธีที่เราทำงานด้วยกัน |
| 2 | — | stat grid | ตัวเลขที่ทำให้เราต้องลุกขึ้นพูด |
| 3 | — | bars, rings | เวลาที่เสียไปกับเรื่อง ที่ควรแก้ตั้งนานแล้ว |
| 4 | — | compare | ผนังสวย ๆ กับการฟังจริง |
| 5 | — | flow | จากวงคุยถึงผลที่วัดได้ 5 ขั้น |
| 6 | — | table | ห้าข้อที่เราขออย่างตรงไปตรงมา |
| 7 | — | quote | — |
| 8 | — | — | เริ่มวงคุยในทีมคุณ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
