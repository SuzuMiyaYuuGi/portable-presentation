# Voyage Journal: implement

Read this while building a deck from `assets/templates/voyage.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/voyage/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/voyage.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme voyage --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | vy-bleed | — | เกาะพะงัน Island Hours |
| 2 | vy-photo | — | สี่วันบนเกาะ ที่เวลาช้าลง |
| 3 | — | — | แสงเช้า ทะเลเงียบ และวันที่ไม่ต้องรีบ |
| 4 | — | — | สี่วัน หนึ่งเส้นทางส่วนตัว |
| 5 | night | — | เส้นทางที่ไม่ต้องแข่งกับใคร |
| 6 | vy-photo | — | ท้องนายปาน อ่าวที่แสงเปลี่ยนทั้งวัน |
| 7 | — | — | เลือกเดือนที่ทะเลสงบที่สุด |
| 8 | vy-photo | — | สิ่งที่จำได้หลังกลับบ้าน |
| 9 | — | — | เลือกจังหวะการเดินทางของคุณ |
| 10 | vy-bleed | — | เก็บแสงสุดท้าย ไว้ที่อ่าวไทย |

### Style-owned classes

`.night` `.vy-big` `.vy-bleed` `.vy-body` `.vy-code` `.vy-col` `.vy-cols` `.vy-contact` `.vy-en` `.vy-facts` `.vy-figure` `.vy-item` `.vy-list` `.vy-meta` `.vy-no` `.vy-photo` `.vy-photo-bg` `.vy-price` `.vy-quote` `.vy-route` `.vy-row` `.vy-rows` `.vy-stat` `.vy-stats` `.vy-sub` `.vy-table` `.vy-take`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
