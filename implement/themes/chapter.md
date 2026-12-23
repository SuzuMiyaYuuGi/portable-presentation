# Chapter Story: implement

Read this while building a deck from `assets/templates/chapter.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/chapter/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).
- **Night genre:** this template keeps more dark slides than the usual one in three on purpose (evening/stage setting). Do not add further dark slides.

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/chapter.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme chapter --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night ch-cover ch-still | — | The River Remembersแม่น้ำยังจำได้ |
| 2 | ch-photo | — | ก่อนเสียงเครื่องยนต์ |
| 3 | night ch-photo-l | — | ผู้หญิงที่ได้ยินแม่น้ำก่อนใคร |
| 4 | — | — | สีของน้ำเปลี่ยนไปทุกทศวรรษ |
| 5 | night ch-still | — | ปีที่ภาพหนึ่ง เปลี่ยนทุกอย่าง |
| 6 | ch-photo | — | เมื่อภาพเริ่มพูดแทนคน |
| 7 | night | — | ภาพที่ถูกเก็บไว้ ไม่ได้มีไว้ให้คนเดียว |
| 8 | — | before/after | สองชุมชน กับจังหวะชีวิตริมน้ำ |
| 9 | night | — | หนึ่งแม่น้ำ สี่ตอน |
| 10 | night ch-still | — | ติดตามตอนต่อไป |

### Style-owned classes

`.ch-ba-wrap` `.ch-bleed` `.ch-body` `.ch-col` `.ch-cols` `.ch-contact` `.ch-cover` `.ch-credits` `.ch-figure` `.ch-meta` `.ch-photo` `.ch-photo-l` `.ch-quote` `.ch-row` `.ch-rows` `.ch-stat` `.ch-stats` `.ch-still` `.ch-strip` `.ch-sub` `.ch-table` `.ch-take` `.ch-tc` `.ch-th` `.ch-unit` `.ch-year` `.night`

### Interaction in the sample

before/after, tilt, lightbox, fragments
<!-- generated:end -->
