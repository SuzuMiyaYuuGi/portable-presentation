# Wellness Care: implement

Read this while building a deck from `assets/templates/wellness.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/wellness/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/wellness.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `health` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme wellness --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | wc-cover | — | ดูแลต่อเนื่อง ให้ชีวิตกลับสู่จังหวะของตัวเอง |
| 2 | wc-photo | — | ทุกก้าวมีคนช่วยถือแผนที่ |
| 3 | — | — | ไม่ใช่บริการแยกส่วน แต่คือทีมที่คุยกันเพื่อคุณ |
| 4 | night | — | การดูแลที่ต่อเนื่องวัดผลได้ |
| 5 | — | — | ทีมผสานความเชี่ยวชาญด้วยการสื่อสารเดียวกัน |
| 6 | — | — | เลือกความช่วยเหลือที่พอดีกับคุณ |
| 7 | night | — | แยกความเชื่อออกจากข้อมูล |
| 8 | wc-photo | — | วัดผลด้วยสิ่งที่ผู้รับบริการรู้สึกได้ |
| 9 | — | — | รู้ว่าสัปดาห์ถัดไปจะเกิดอะไรขึ้น |
| 10 | night wc-photo wc-close | — | พร้อมเริ่มต้นการดูแลที่ฟังคุณ |

### Style-owned classes

`.night` `.wc-bleed` `.wc-body` `.wc-close` `.wc-code` `.wc-col` `.wc-cols` `.wc-contact` `.wc-cover` `.wc-facts` `.wc-faq` `.wc-figure` `.wc-item` `.wc-list` `.wc-no` `.wc-photo` `.wc-row` `.wc-rows` `.wc-stat` `.wc-stats` `.wc-sub` `.wc-table` `.wc-take` `.wc-unit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
