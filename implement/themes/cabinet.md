# Cabinet Memo: implement

Read this while building a deck from `assets/templates/cabinet.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/cabinet/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/cabinet.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme cabinet --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cb-cover | — | ขอความเห็นชอบ แผนนำร่องบริการจุดเดียว |
| 2 | night | — | ระเบียบวาระการประชุม |
| 3 | — | — | จากเรื่องเดิมถึงข้อวินิจฉัย |
| 4 | — | — | สองทางเลือกที่ต้องชั่งน้ำหนัก |
| 5 | night | — | ต้นทุนและความคุ้มค่าของแต่ละทางเลือก |
| 6 | — | — | จากภาระประชาชน สู่ข้อเสนอที่ตรวจสอบได้ |
| 7 | night | — | ข้อเสนอเพื่อพิจารณาในการประชุมครั้งนี้ |
| 8 | — | — | จากมติที่ประชุม สู่การเริ่มนำร่องใน ๙๐ วัน |
| 9 | night | — | จึงเรียนมาเพื่อโปรดพิจารณา |

### Style-owned classes

`.cb-body` `.cb-code` `.cb-col` `.cb-cols` `.cb-contact` `.cb-cover` `.cb-emblem` `.cb-figure` `.cb-label` `.cb-low` `.cb-money` `.cb-near` `.cb-no` `.cb-note` `.cb-ok` `.cb-photo` `.cb-row` `.cb-rows` `.cb-share` `.cb-st` `.cb-stat` `.cb-stats` `.cb-sub` `.cb-table` `.cb-take` `.cb-time` `.cb-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
