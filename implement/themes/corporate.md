# Corporate Profile: implement

Read this while building a deck from `assets/templates/corporate.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/corporate/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/corporate.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme corporate --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night mc-cover | — | งานที่ซับซ้อน ถูกออกแบบให้เดินหน้าได้ |
| 2 | — | — | สร้างความชัดเจน ก่อนลงทุนกับความเร็ว |
| 3 | night | — | ขนาดที่พร้อม และลงลึกในทุกรายละเอียด |
| 4 | — | — | บริการที่ต่อกันเป็นระบบเดียว |
| 5 | mc-photo | — | ใกล้ลูกค้าใน 4 ภูมิภาค |
| 6 | night | — | เติบโตจากคำถามแรกของลูกค้าหนึ่งราย |
| 7 | — | — | ทีมที่คิดต่าง แต่ไปทางเดียวกัน |
| 8 | — | — | ทำงานร่วมกับองค์กรที่หลากหลาย |
| 9 | night | — | สิ่งที่ลูกค้าเห็นหลังจบโครงการ |
| 10 | — | — | มีโจทย์ที่ต้องทำให้ชัดและเดินหน้า? |

### Style-owned classes

`.mc-bleed` `.mc-body` `.mc-code` `.mc-col` `.mc-cols` `.mc-contact` `.mc-cover` `.mc-facts` `.mc-figure` `.mc-item` `.mc-list` `.mc-photo` `.mc-quote` `.mc-row` `.mc-rows` `.mc-sqr` `.mc-stat` `.mc-stats` `.mc-sub` `.mc-table` `.mc-take` `.mc-time` `.mc-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
