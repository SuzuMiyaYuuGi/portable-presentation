# Backpack Scrapbook: implement

Read this while building a deck from `assets/templates/backpack.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/backpack/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/backpack.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme backpack --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bp-bleed | — | หนาวนี้ ไปปายกัน |
| 2 | — | — | ไม่มีอะไรต้องเป๊ะตามแผน |
| 3 | — | — | สี่วัน สี่หน้าในสมุด |
| 4 | bp-photo | — | ภาพที่ยังไม่ได้ เรียงให้สวย |
| 5 | night | — | ทางขึ้นปายในสามตัวเลข |
| 6 | — | — | สี่วันไม่ต้องใช้เงินเก่ง |
| 7 | — | — | เราพลาดมาก่อน คุณไม่ต้องพลาดตาม |
| 8 | bp-photo | — | หยิบเท่าที่แบกเองได้จริง |
| 9 | bp-photo | — | บันทึกหน้าที่ 18 |
| 10 | bp-bleed | — | เก็บกระเป๋า แล้วออกไปเจอทางของตัวเอง |

### Style-owned classes

`.bp-big` `.bp-bleed` `.bp-body` `.bp-check` `.bp-col` `.bp-cols` `.bp-contact` `.bp-facts` `.bp-figure` `.bp-hand` `.bp-item` `.bp-list` `.bp-no` `.bp-photo` `.bp-photo-bg` `.bp-quote` `.bp-row` `.bp-rows` `.bp-stat` `.bp-stats` `.bp-sub` `.bp-table` `.bp-take` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
