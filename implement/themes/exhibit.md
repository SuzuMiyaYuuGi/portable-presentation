# Museum Exhibit: implement

Read this while building a deck from `assets/templates/exhibit.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/exhibit/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/exhibit.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme exhibit --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ex-cover | — | ภาชนะดินเผา กับห้องที่มันจำได้ |
| 2 | ex-photo-l | — | พิพิธภัณฑ์ไม่ได้เก็บอดีต แต่ทำให้มันมีที่ยืน |
| 3 | ex-photo-w | hotspots | มองใกล้ขึ้น แล้ววัตถุจะเริ่มเล่า |
| 4 | night | — | เรื่องเล่าที่มักติดอยู่ในตู้กระจก |
| 5 | — | — | ของใช้หนึ่งชิ้น เดินทางมากกว่าที่คิด |
| 6 | night ex-room | — | ห้องก็เป็นส่วนหนึ่ง ของเรื่องเล่า |
| 7 | — | — | วัตถุอื่นที่พูดภาษาเดียวกัน |
| 8 | ex-photo | — | ข้อมูลวัตถุ อ่านได้จากป้ายเดียว |
| 9 | night | — | นิทรรศการเล็ก ที่ตั้งใจให้เดินช้า |
| 10 | night ex-photo | — | แวะมาฟังเรื่องจากวัตถุ |

### Style-owned classes

`.ex-acc` `.ex-bleed` `.ex-body` `.ex-col` `.ex-cols` `.ex-contact` `.ex-cover` `.ex-figure` `.ex-no` `.ex-photo` `.ex-photo-l` `.ex-photo-w` `.ex-room` `.ex-row` `.ex-rows` `.ex-sign` `.ex-stat` `.ex-stats` `.ex-strip` `.ex-sub` `.ex-table` `.ex-take` `.ex-unit` `.ex-who` `.night`

### Interaction in the sample

hotspots, tilt, lightbox, fragments
<!-- generated:end -->
