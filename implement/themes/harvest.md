# Harvest Field: implement

Read this while building a deck from `assets/templates/harvest.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/harvest/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/harvest.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme harvest --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | hv-bleed | — | จากทุ่งนา สู่โต๊ะอาหาร |
| 2 | — | — | ทุกขั้นตอนมีคนดูแล |
| 3 | — | — | ฤดูหนึ่ง คือบทเรียนหนึ่ง |
| 4 | — | — | ผลลัพธ์หลังเข้าร่วมโครงการ |
| 5 | hv-photo | — | ข้าวหอมมะลิ ที่ยังมีชื่อคนปลูก |
| 6 | night | — | คุณภาพที่ตรวจสอบได้ ไม่ใช่แค่คำว่า “จากชุมชน” |
| 7 | hv-photo | — | ดินที่เคยปล่อยให้เหนื่อย |
| 8 | hv-photo | — | ข้าวทุกถุงมีคนดูแลอยู่ |
| 9 | — | — | ราคาเริ่มต้นสำหรับร้านค้า |
| 10 | hv-bleed | — | ขอบคุณที่เลือกท้องถิ่น |

### Style-owned classes

`.hv-big` `.hv-bleed` `.hv-body` `.hv-code` `.hv-col` `.hv-cols` `.hv-contact` `.hv-facts` `.hv-figure` `.hv-item` `.hv-list` `.hv-no` `.hv-photo` `.hv-photo-bg` `.hv-row` `.hv-rows` `.hv-stat` `.hv-stats` `.hv-sub` `.hv-table` `.hv-take` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
