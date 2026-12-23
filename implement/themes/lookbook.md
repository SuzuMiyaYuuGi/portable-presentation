# Lookbook: implement

Read this while building a deck from `assets/templates/lookbook.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/lookbook/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/lookbook.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme lookbook --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | lb-cover | — | No. 05เงา รูปทรง และความเงียบ |
| 2 | lb-photo | — | เสื้อผ้า ที่ไม่ต้องดัง |
| 3 | night | — | สี่ลุคแรก ของฤดูกาล |
| 4 | — | — | เรียงลุคตามจังหวะของหนึ่งวัน |
| 5 | lb-photo-l | hotspots | สัมผัสที่มองไม่เห็น |
| 6 | night lb-chapter | — | รูปทรง ก่อนเสียง |
| 7 | — | — | สี่โทน หนึ่งฤดูกาล |
| 8 | night lb-photo | — | เสียงของผู้ออกแบบ |
| 9 | lb-photo | — | รายการลุคสำหรับ การสั่งผลิตตัวอย่าง |
| 10 | night lb-photo | — | จนกว่าจะถึง ฤดูกาลหน้า |

### Style-owned classes

`.lb-big` `.lb-bleed` `.lb-body` `.lb-chapter` `.lb-col` `.lb-cols` `.lb-contact` `.lb-cover` `.lb-figure` `.lb-no` `.lb-photo` `.lb-photo-l` `.lb-quote` `.lb-row` `.lb-rows` `.lb-strip` `.lb-sub` `.lb-sw` `.lb-table` `.lb-take` `.lb-who` `.night`

### Interaction in the sample

hotspots, tilt, lightbox, fragments
<!-- generated:end -->
