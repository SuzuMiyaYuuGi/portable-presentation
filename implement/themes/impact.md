# Impact Report: implement

Read this while building a deck from `assets/templates/impact.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/impact/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/impact.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `nonprofit` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme impact --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ip-cover | — | การเปลี่ยนแปลง เริ่มจากคนที่อยู่ตรงนั้น |
| 2 | ip-photo | — | พื้นที่ที่ฟังและลงมือร่วมกัน |
| 3 | night | — | ทุกคนคือจุดเริ่มต้น |
| 4 | — | — | วัดผลจากสิ่งที่เปลี่ยนในชีวิตประจำวัน |
| 5 | — | — | เมื่อดินได้พัก ป่าก็เริ่มกลับมา |
| 6 | ip-photo | — | เสียงของผู้ร่วมงาน |
| 7 | — | — | หนึ่งปีที่ค่อย ๆ หยั่งราก |
| 8 | — | — | เป้าหมายที่ยังเดินต่อ |
| 9 | — | — | ขอบคุณภาคีที่ร่วมทาง |
| 10 | night ip-photo ip-close | — | ปีหน้า เราอยากเดินไปด้วยกัน |

### Style-owned classes

`.ip-bar` `.ip-bleed` `.ip-body` `.ip-close` `.ip-code` `.ip-col` `.ip-cols` `.ip-cover` `.ip-facts` `.ip-figure` `.ip-item` `.ip-label` `.ip-list` `.ip-no` `.ip-note` `.ip-photo` `.ip-quote` `.ip-row` `.ip-rows` `.ip-stat` `.ip-stats` `.ip-sub` `.ip-table` `.ip-take` `.ip-u` `.ip-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
