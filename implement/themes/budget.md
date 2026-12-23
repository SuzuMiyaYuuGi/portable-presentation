# Budget Scorecard: implement

Read this while building a deck from `assets/templates/budget.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/budget/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/budget.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme budget --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bd-cover bd-photo | — | ผลการดำเนินงาน และการเบิกจ่ายงบประมาณ |
| 2 | night | — | เบิกจ่ายสะสมนำแผนอยู่ ๒.๔ จุด |
| 3 | — | — | สี่ตัวชี้วัดที่บอกสุขภาพแผนงาน |
| 4 | — | — | ต่ำกว่าแผนในไตรมาสแรก แล้วนำแผนจนปิดปี |
| 5 | night | — | สองแผนงานหลักใช้จ่ายเกินกึ่งหนึ่ง |
| 6 | — | — | เป้าหมายที่ผ่าน และจุดที่ต้องแก้ไข |
| 7 | night | — | ส่งมอบครบแล้ว ยังต้องวัดผลต่ออีก ๖ เดือน |
| 8 | — | — | ปัญหาที่พบ และมาตรการแก้ไขคู่กัน |
| 9 | night | — | ขับเคลื่อนปีถัดไปจากหลักฐานชุดนี้ |

### Style-owned classes

`.bd-body` `.bd-code` `.bd-col` `.bd-cols` `.bd-contact` `.bd-cover` `.bd-emblem` `.bd-figure` `.bd-label` `.bd-low` `.bd-money` `.bd-near` `.bd-no` `.bd-ok` `.bd-pair` `.bd-photo` `.bd-quarter` `.bd-row` `.bd-rows` `.bd-share` `.bd-st` `.bd-stat` `.bd-stats` `.bd-sub` `.bd-table` `.bd-take` `.bd-target` `.bd-time` `.bd-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
