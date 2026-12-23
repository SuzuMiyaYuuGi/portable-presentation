# Project Blueprint: implement

Read this while building a deck from `assets/templates/blueprint.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/blueprint/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/blueprint.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme blueprint --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night bp-cover | — | โครงข่ายน้ำชายฝั่ง ที่อ่านความเสี่ยง ก่อนน้ำขึ้น |
| 2 | — | — | น้ำท่วมซ้ำ เพราะระบบยังแยกกันทำงาน |
| 3 | — | — | ลงทุนครั้งเดียวเพื่อตอบ 4 คำถามสำคัญ |
| 4 | night | — | ขอบเขตที่ชัดเจนคือจุดเริ่มต้นของความเร็ว |
| 5 | — | — | แผนที่ทดสอบได้ทุกสัปดาห์ตลอดโครงการ |
| 6 | — | — | 24 สัปดาห์ พร้อมจุดตัดสินใจ 4 จุด |
| 7 | night | — | งบ 48.5 ล้านบาท ผูกกับผลลัพธ์ 4 หมวด |
| 8 | — | — | ความเสี่ยง 4 ด้าน มีทางออกก่อนเกิดเหตุ |
| 9 | — | — | ตัวชี้วัดที่ทำให้ตัดสินใจต่อได้ |
| 10 | night bp-close | stamp | อนุมัติ 3 ข้อ เพื่อเริ่มนับสัปดาห์ที่ 1 |

### Style-owned classes

`.bp-bar` `.bp-body` `.bp-close` `.bp-code` `.bp-col` `.bp-cols` `.bp-cover` `.bp-facts` `.bp-figure` `.bp-gate` `.bp-label` `.bp-no` `.bp-row` `.bp-rows` `.bp-sign` `.bp-stat` `.bp-stats` `.bp-sub` `.bp-table` `.bp-take` `.bp-time` `.bp-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
