# Estate Gallery: implement

Read this while building a deck from `assets/templates/estate.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/estate/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/estate.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme estate --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night es-cover | — | ป่าแสง Residences |
| 2 | es-pr | — | บ้านที่ออกแบบให้แสงเป็นวัสดุ |
| 3 | — | — | ใกล้เมืองพอ ที่จะหายใจได้ |
| 4 | — | — | พื้นที่ที่ไม่ต้องพูดมาก |
| 5 | es-pl | — | แสงเปลี่ยน อารมณ์ทั้งหลังเปลี่ยนตาม |
| 6 | night | — | สามแบบบ้าน หนึ่งมาตรฐาน |
| 7 | — | — | เลือกแบบบ้านตามจังหวะชีวิต |
| 8 | — | — | ทุกช่วงเวลามีหลักฐานให้ตรวจ |
| 9 | — | — | ชมบ้านตัวอย่างแบบส่วนตัวในสามขั้น |
| 10 | night es-cover | — | มาดูแสงจริง ก่อนตัดสินใจ |

### Style-owned classes

`.es-big` `.es-bleed` `.es-body` `.es-code` `.es-col` `.es-cols` `.es-contact` `.es-cover` `.es-facts` `.es-figure` `.es-item` `.es-list` `.es-no` `.es-pl` `.es-plate` `.es-pr` `.es-price` `.es-row` `.es-rows` `.es-stat` `.es-stats` `.es-sub` `.es-table` `.es-take` `.es-time` `.es-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
