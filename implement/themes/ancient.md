# Ancient Relic: implement

Read this while building a deck from `assets/templates/ancient.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/ancient/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/ancient.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme ancient --engine deck+presenter --out <draft.html>
```

### Palette alternates

`terracotta`, `lapis`, `basalt` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ทวารวดี เมือง ผู้คน และศรัทธา |
| 2 | — | stat grid | ตัวเลขที่ชวนให้มองใกล้ขึ้น |
| 3 | — | bars, rings | หลักฐานกระจายอยู่หลายลุ่มน้ำ |
| 4 | — | compare | ธรรมจักรกับพระพุทธรูป บอกอะไรต่างกัน |
| 5 | — | flow | เดินชมนิทรรศการ 5 ห้อง |
| 6 | — | table | สิ่งที่ควรรู้ก่อนเข้าชม |
| 7 | — | quote | — |
| 8 | — | — | วางแผนการเข้าชม |

### Style-owned classes

`.decor-1` `.decor-2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
