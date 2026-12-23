# Public Notice: implement

Read this while building a deck from `assets/templates/publicpr.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/publicpr/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/publicpr.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme publicpr --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night pu-cover | — | ยื่นขอใบอนุญาตออนไลน์ รับผลได้ใน ๑ วัน |
| 2 | pu-photo | — | ตรวจคุณสมบัติ ๓ ข้อ |
| 3 | — | — | ๔ ขั้นตอนจบ ติดตามได้ทุกช่วง |
| 4 | night | — | เตรียม ๔ อย่าง ยื่นรอบเดียวผ่าน |
| 5 | — | — | คำถามที่พบบ่อย |
| 6 | — | — | ทยอยเปิดใช้ ครบทุกจังหวัดภายในปี ๒๕๖๙ |
| 7 | night | — | จาก ๗ วัน เหลือเพียง ๑ วัน |
| 8 | — | — | ๔ ช่องทาง พร้อมดูแลคุณ |
| 9 | night | — | เรื่องใบอนุญาต ให้เราช่วยคุณ |

### Style-owned classes

`.night` `.pu-body` `.pu-code` `.pu-col` `.pu-cols` `.pu-contact` `.pu-cover` `.pu-doc` `.pu-emblem` `.pu-faq` `.pu-figure` `.pu-label` `.pu-low` `.pu-money` `.pu-near` `.pu-no` `.pu-ok` `.pu-photo` `.pu-route` `.pu-row` `.pu-rows` `.pu-share` `.pu-st` `.pu-stat` `.pu-stats` `.pu-sub` `.pu-table` `.pu-take` `.pu-time` `.pu-unit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
