# horology: implement

Read this while building a deck from `assets/templates/horology.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/horology/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/horology.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme horology --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ho ho1 | — | เสียงเดิน ของเวลา |
| 2 | ho ho2 | — | ชิ้นเดียว ซ้อนกันหกชั้น |
| 3 | ho ho3 | — | บิดหนึ่งครั้ง ส่งทั้งขบวน |
| 4 | ho ho4 | — | สามจังหวะ คนละขนาด |
| 5 | ho ho5 | — | หนึ่งปี เท่ากับหนึ่งรอบ |
| 6 | ho ho6 | — | สี่วัสดุ หนึ่งจังหวะ |
| 7 | ho ho7 | — | สามสิ่งที่ตา มองข้าม |
| 8 | ho ho8 | — | ปิดท้าย ด้วยลายสลัก |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
