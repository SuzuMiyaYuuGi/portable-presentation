# Blush Minimal: implement

Read this while building a deck from `assets/templates/blush.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/blush/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/blush.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme blush --engine deck+presenter --out <draft.html>
```

### Palette alternates

`sage`, `sand`, `lavender` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | งานแต่งที่เหมือน ความทรงจำส่วนตัว |
| 2 | — | stat grid | ทุกงานเริ่มจาก สิ่งที่คุณสองคนชอบ |
| 3 | — | bars, rings | พื้นที่การจัดงานที่ให้ลมหายใจกับแขก |
| 4 | — | compare | สวนยามบ่าย กับเรือนกระจกยามค่ำ |
| 5 | — | flow | เส้นทางร่วมกัน 5 ขั้น |
| 6 | — | table | สิ่งที่ควรรู้ก่อนวางแผน |
| 7 | — | quote | — |
| 8 | — | — | เริ่มจากบทสนทนา |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
