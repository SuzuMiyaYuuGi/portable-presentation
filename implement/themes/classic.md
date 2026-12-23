# Classic Archive: implement

Read this while building a deck from `assets/templates/classic.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/classic/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/classic.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme classic --engine deck+presenter --out <draft.html>
```

### Palette alternates

`navy-gold`, `forest-brass`, `plum-ivory` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ห้าสิบปีที่เราเรียน จากคนที่เดินก่อนเรา |
| 2 | — | stat grid | ตัวเลขที่วัดได้จากคนจริง |
| 3 | — | bars, rings | เงินทุกบาทกลับไปที่ห้องเรียน |
| 4 | — | compare | จากการให้ครั้งเดียว สู่การเดินไปด้วยกัน |
| 5 | — | flow | แผนงานปีที่ 50 แบ่งเป็น 5 ขั้น |
| 6 | — | table | ความเสี่ยงหลักและวิธีดูแล |
| 7 | — | quote | — |
| 8 | — | — | ร่วมเขียนห้าสิบปีถัดไป |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
