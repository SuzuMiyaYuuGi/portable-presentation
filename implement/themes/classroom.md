# Classroom: implement

Read this while building a deck from `assets/templates/classroom.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/classroom/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/classroom.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme classroom --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nb-cover | — | เล่าเรื่องด้วยข้อมูล ให้คนจำได้ |
| 2 | — | — | เมื่อจบชั่วโมงนี้ คุณจะทำสิ่งเหล่านี้ได้ |
| 3 | night | — | เรื่องที่ดีไม่ได้เริ่มจากข้อมูล แต่เริ่มจากคำถาม |
| 4 | — | — | ทำตาม ๔ ขั้น แล้วเรื่องจะคมขึ้น |
| 5 | — | flip | ลองตอบในใจก่อน แล้วแตะเพื่อดูเฉลย |
| 6 | — | — | ตัวอย่าง ก ข ค จากข้อมูลชุดเดียวกัน |
| 7 | night | — | สไลด์เดียวกัน ต่างกันที่ลำดับความคิด |
| 8 | — | — | ๔ คำที่ใช้บ่อยในชั่วโมงนี้ |
| 9 | — | — | ให้คะแนนตัวเองตามจริง |
| 10 | night nb-close | — | แต่งสไลด์ ๑ หน้า จากเรื่องที่คุณกำลังทำอยู่ |

### Style-owned classes

`.nb-body` `.nb-close` `.nb-code` `.nb-col` `.nb-cols` `.nb-cover` `.nb-ex` `.nb-facts` `.nb-flip` `.nb-low` `.nb-no` `.nb-note` `.nb-panel` `.nb-row` `.nb-rows` `.nb-stat` `.nb-stats` `.nb-sub` `.nb-table` `.nb-take` `.nb-unit` `.nb-why` `.night`

### Interaction in the sample

flip, tilt, lightbox, fragments
<!-- generated:end -->
