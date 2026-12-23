# Summit Event: implement

Read this while building a deck from `assets/templates/summit.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/summit/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).
- **Night genre:** this template keeps more dark slides than the usual one in three on purpose (evening/stage setting). Do not add further dark slides.

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/summit.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme summit --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night su-cover | — | ASCEND TOGETHER |
| 2 | — | — | อีกสองสัปดาห์ เวทีนี้จะเป็นของคุณ |
| 3 | night | tabs | เลือกเส้นทางที่ตรงกับสิ่งที่คุณสร้าง |
| 4 | — | — | เสียงจริงจากคนที่ลงมือสร้างมาแล้ว |
| 5 | night | — | ทุกเวทีอยู่ในระยะเดินถึงกัน |
| 6 | — | — | เลือกพื้นที่ที่ตรงกับเป้าหมายของแบรนด์ |
| 7 | night | — | ปีที่แล้วเราได้อะไรกลับบ้านไป |
| 8 | — | — | หนึ่งวัน สี่เซสชัน ที่เลือกเองได้ |
| 9 | night | — | สิ่งที่ผู้เข้าร่วมพาออกไป |
| 10 | night | — | เจอกันที่ Summit 2026 |

### Style-owned classes

`.night` `.su-body` `.su-col` `.su-cols` `.su-contact` `.su-cover` `.su-h1b` `.su-mono` `.su-no` `.su-quote` `.su-row` `.su-rows` `.su-stat` `.su-stats` `.su-sub` `.su-table` `.su-tabs` `.su-tag` `.su-take` `.su-ticket` `.su-time` `.su-unit`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
