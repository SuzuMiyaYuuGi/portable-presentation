# Research Lab: implement

Read this while building a deck from `assets/templates/lab.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/lab/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/lab.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme lab --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night lr-cover | — | ช่วงพักสั้น กับการกลับมาของสมาธิ |
| 2 | — | — | ช่วงพัก 90 วินาที ช่วยให้งานวิเคราะห์แม่นขึ้นหรือไม่? |
| 3 | — | — | สี่ช่วงของการเก็บข้อมูล |
| 4 | — | tabs | แนวโน้มจำแนกตามชุดข้อมูล |
| 5 | night | — | แนวโน้มเดียวกันในหลายตัวชี้วัด |
| 6 | — | — | ภาพรวมของแต่ละเงื่อนไข |
| 7 | — | — | ผลตัวอย่างสนับสนุนทิศทาง แต่ยังไม่ใช่ข้อสรุป |
| 8 | night | — | สามตัวเลขที่ต้องอ่านพร้อมกัน |
| 9 | — | — | หลักการที่อยู่เบื้องหลังการรายงานชุดนี้ |
| 10 | night lr-close | — | หลักฐานที่ดีต้องพาเราไปสู่คำถามถัดไป |

### Style-owned classes

`.lr-axis` `.lr-body` `.lr-chart` `.lr-close` `.lr-code` `.lr-col` `.lr-cols` `.lr-cover` `.lr-d1` `.lr-d2` `.lr-facts` `.lr-fig` `.lr-key1` `.lr-key2` `.lr-label` `.lr-no` `.lr-note` `.lr-panel` `.lr-readout` `.lr-ref` `.lr-row` `.lr-rows` `.lr-s1` `.lr-s2` `.lr-stat` `.lr-stats` `.lr-sub` `.lr-table` `.lr-tabs` `.lr-take` `.lr-track` `.lr-unit` `.night`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
