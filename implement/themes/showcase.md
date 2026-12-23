# Product Stage: implement

Read this while building a deck from `assets/templates/showcase.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/showcase/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/showcase.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme showcase --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night sh-cover sh-hero | — | ฟังความเงียบ ที่ทรงพลัง |
| 2 | — | — | ฟังได้ยาวกว่าทริปหนึ่งสัปดาห์ |
| 3 | sh-pl | — | ทุกดีเทลตั้งใจฟัง |
| 4 | — | — | สเปกที่ไม่ต้องเดา |
| 5 | night | — | เทียบรุ่นก่อนหน้า เห็นความต่างชัด |
| 6 | sh-pr | — | เลือกสีที่ใช่ |
| 7 | — | — | สามรุ่น สามระดับการฟัง |
| 8 | — | — | จากพรีออร์เดอร์ถึงมือคุณ |
| 9 | — | — | เปิดโหมดตัดเสียง แล้วเงียบขึ้นทันที |
| 10 | night sh-cover | — | ได้ยินความต่าง ด้วยตัวเอง |

### Style-owned classes

`.night` `.sh-big` `.sh-bleed` `.sh-body` `.sh-code` `.sh-col` `.sh-cols` `.sh-cover` `.sh-figure` `.sh-hero` `.sh-item` `.sh-lead` `.sh-list` `.sh-model` `.sh-no` `.sh-pl` `.sh-pr` `.sh-price` `.sh-row` `.sh-rows` `.sh-stat` `.sh-stats` `.sh-sub` `.sh-table` `.sh-take` `.sh-time` `.sh-unit`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
