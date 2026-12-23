# Provincial Plan: implement

Read this while building a deck from `assets/templates/province.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/province/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/province.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme province --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pv-cover pv-photo | — | เกษตรยั่งยืน เมืองน่าอยู่ ชุมชนอยู่ร่วมกับธรรมชาติ |
| 2 | night pv-photo | — | สี่วาระ จากภาพใหญ่ สู่พื้นที่จริง |
| 3 | — | — | สี่เสาหลักที่ต้องเดินไปพร้อมกัน |
| 4 | — | — | แผนพัฒนาตามบริบทของแต่ละอำเภอ |
| 5 | night pv-photo | — | การเติบโตต้องกระจาย ถึงฐานราก |
| 6 | — | — | ห้าปีที่มีลำดับ ไม่ใช่เร่งทุกอย่างพร้อมกัน |
| 7 | night | — | งบประมาณ ๒,๔๘๐ ล้านบาท ตามสี่ประเด็นการพัฒนา |
| 8 | pv-photo | — | เริ่มจากสิ่งที่พร้อม และวัดผลได้จริง |
| 9 | night pv-photo | — | ร่วมให้ความเห็นต่อแผนพัฒนาจังหวัด |

### Style-owned classes

`.night` `.pv-body` `.pv-code` `.pv-col` `.pv-cols` `.pv-contact` `.pv-cover` `.pv-dist` `.pv-emblem` `.pv-engine` `.pv-figure` `.pv-label` `.pv-low` `.pv-money` `.pv-near` `.pv-no` `.pv-ok` `.pv-photo` `.pv-row` `.pv-rows` `.pv-share` `.pv-st` `.pv-stat` `.pv-stats` `.pv-sub` `.pv-table` `.pv-take` `.pv-time` `.pv-unit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
