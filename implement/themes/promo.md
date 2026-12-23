# Promo Blast: implement

Read this while building a deck from `assets/templates/promo.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/promo/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/promo.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme promo --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night pr-cover | — | ฟังเต็ม จ่ายเบาลง |
| 2 | — | — | เสียงรบกวนไม่ควรเป็นค่าใช้จ่ายแถม |
| 3 | — | — | เลือกสิ่งที่ตรงกับวันของคุณ |
| 4 | — | — | ซื้อเป็นชุด คุ้มกว่าแยกซื้อ |
| 5 | night | — | สามสิทธิ์ในรอบนี้ |
| 6 | — | — | ราคาปกติกับราคาแคมเปญ |
| 7 | — | — | รับสิทธิ์ได้ในสี่ขั้นตอน |
| 8 | pr-photo | — | ใส่ทั้งวันแล้วยังสบาย |
| 9 | — | — | เงื่อนไขสั้น ๆ ก่อนชำระเงิน |
| 10 | night pr-cover | — | ฟังให้คุ้ม ก่อนรอบนี้ปิด |

### Style-owned classes

`.hot` `.night` `.pr-big` `.pr-bleed` `.pr-body` `.pr-code` `.pr-col` `.pr-cols` `.pr-cover` `.pr-cta` `.pr-deal` `.pr-figure` `.pr-no` `.pr-now` `.pr-photo` `.pr-price` `.pr-prod` `.pr-prods` `.pr-quote` `.pr-row` `.pr-rows` `.pr-stars` `.pr-stat` `.pr-stats` `.pr-strike` `.pr-sub` `.pr-table` `.pr-take` `.pr-unit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
