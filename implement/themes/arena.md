# Arena Sport: implement

Read this while building a deck from `assets/templates/arena.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/arena/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/arena.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `sport` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme arena --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night ar-cover | — | Play louder. |
| 2 | — | — | ชนะ Northstar ในเกมเปิดสนาม |
| 3 | — | — | ฤดูกาลนี้ เร็วขึ้นในทุกด้าน |
| 4 | ar-photo | — | ชนะ 78.4% เมื่อคุมเกมรับได้ |
| 5 | night | — | สี่นัดที่เปลี่ยนจังหวะฤดูกาล |
| 6 | — | tabs | ทุกหมายเลขมีหน้าที่ของตัวเอง |
| 7 | — | — | จากวันแรก ถึงนัดสุดท้าย |
| 8 | — | — | จากทีมที่ตามเกม เป็นทีมที่กำหนดเกม |
| 9 | night | — | แบรนด์ของคุณ อยู่ใกล้ทุกเกม |
| 10 | ar-photo | — | เจอกันที่สนามของเรา |

### Style-owned classes

`.ar-big` `.ar-bleed` `.ar-body` `.ar-col` `.ar-cols` `.ar-contact` `.ar-cover` `.ar-figure` `.ar-meta` `.ar-no` `.ar-photo` `.ar-pkg` `.ar-row` `.ar-rows` `.ar-stat` `.ar-stats` `.ar-sub` `.ar-table` `.ar-tabs` `.ar-tag` `.ar-take` `.ar-unit` `.loss` `.night` `.score`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
