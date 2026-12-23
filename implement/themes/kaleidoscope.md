# kaleidoscope: implement

Read this while building a deck from `assets/templates/kaleidoscope.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/kaleidoscope/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/kaleidoscope.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme kaleidoscope --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | kl g1 | — | สีหมุน เป็นเรื่องเดียว |
| 2 | kl g2 | — | ชิ้นเดียว สร้างทั้งลวดลาย |
| 3 | kl g3 | — | หมุนท่อ แล้วโซนเปลี่ยน |
| 4 | kl g4 | — | สิบสองกลีบ คือสิบสองชั่วโมง |
| 5 | kl g5 | — | ห้าย่าน คนละลวดลาย |
| 6 | kl g6 | — | สีต่างกัน อยู่ในขวดเดียว |
| 7 | kl g7 | — | วางแผนซ้าย เห็นผลขวา |
| 8 | kl g8 | — | เก็บแสงไว้ แล้วไปต่อ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
