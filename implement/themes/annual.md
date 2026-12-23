# Annual Report: implement

Read this while building a deck from `assets/templates/annual.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/annual/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/annual.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `finance` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme annual --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night ar-cover | — | เติบโตอย่างมีวินัย สร้างคุณค่าอย่างยั่งยืน |
| 2 | ar-photo | — | เราเลือกเติบโตในสิ่งที่วัดผลได้ |
| 3 | night | — | สี่ตัวเลขที่บอกคุณภาพของการเติบโต |
| 4 | — | — | รายได้เติบโตต่อเนื่องห้าปี |
| 5 | — | — | สามกลุ่มธุรกิจสร้างสมดุลรายได้ |
| 6 | night | — | รายได้และต้นทุนในภาพเดียว |
| 7 | — | — | ทุนที่แข็งแรงเปิดทางลงทุนรอบใหม่ |
| 8 | — | — | เป้าหมายที่วัดได้ ไม่ใช่เพียงคำสัญญา |
| 9 | night | — | สี่ไตรมาสที่ต่อยอดกันเป็นเรื่องเดียว |
| 10 | — | — | ขอบคุณที่ร่วมสร้างการเติบโตอย่างมีวินัย |

### Style-owned classes

`.ar-bar` `.ar-bars` `.ar-big` `.ar-body` `.ar-chart` `.ar-code` `.ar-col` `.ar-cols` `.ar-contact` `.ar-cover` `.ar-facts` `.ar-figure` `.ar-item` `.ar-list` `.ar-mast` `.ar-no` `.ar-num` `.ar-photo` `.ar-row` `.ar-rows` `.ar-sign` `.ar-stat` `.ar-stats` `.ar-sub` `.ar-table` `.ar-take` `.ar-unit` `.ar-years` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
