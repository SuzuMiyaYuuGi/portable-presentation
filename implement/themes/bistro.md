# Bistro Noir: implement

Read this while building a deck from `assets/templates/bistro.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/bistro/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).
- **Night genre:** this template keeps more dark slides than the usual one in three on purpose (evening/stage setting). Do not add further dark slides.

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/bistro.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme bistro --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bn-bleed | — | คอร์สชิมรสตามฤดูกาล หลังพระอาทิตย์ตก |
| 2 | paper | — | เชฟทำอาหารจากความจำของบ้าน |
| 3 | — | tabs | เลือกจังหวะที่คุณชอบ |
| 4 | paper bn-photo | — | 8 ชั่วโมงที่เปลี่ยน เนื้อให้เป็นความนุ่ม |
| 5 | — | — | จากแปลงผัก ถึงจานของคุณ |
| 6 | paper bn-photo | — | คืนหนึ่งในครัว |
| 7 | bn-photo | — | เสียงจากโต๊ะอาหาร |
| 8 | paper | — | โต๊ะส่วนตัวสำหรับคืนที่ไม่ต้องรีบ |
| 9 | — | — | รอบเสิร์ฟในแต่ละสัปดาห์ |
| 10 | bn-bleed | — | คืนนี้ มีโต๊ะให้คุณ |

### Style-owned classes

`.bn-bleed` `.bn-body` `.bn-col` `.bn-cols` `.bn-contact` `.bn-dish` `.bn-facts` `.bn-figure` `.bn-item` `.bn-list` `.bn-menu` `.bn-no` `.bn-photo` `.bn-photo-bg` `.bn-quote` `.bn-row` `.bn-rows` `.bn-stat` `.bn-stats` `.bn-sub` `.bn-table` `.bn-tabs` `.bn-take` `.bn-times`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
