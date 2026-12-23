# Urban Grid: implement

Read this while building a deck from `assets/templates/urban.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/urban/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/urban.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme urban --engine proposal --out <draft.html>
```

### Palette alternates

`safety-yellow`, `transit-blue`, `magenta-tag` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | คืนถนนให้คนเดิน ย่านใจกลางเมือง |
| 2 | — | stat grid | ย่านนี้ไม่ได้มีแค่ถนน |
| 3 | — | bars, rings | งบก้อนใหญ่ที่สุดอยู่ที่ทางเท้าและผิวจราจร |
| 4 | — | compare | เปรียบเทียบทางด่วนและถนนเพื่อคนเดิน |
| 5 | — | flow | ทำทีละช่วง 4 ขั้นตอน |
| 6 | — | table | ความเสี่ยงที่ต้องบริหารระหว่างก่อสร้าง |
| 7 | — | quote | — |
| 8 | — | — | ส่งเสียงของคุณก่อนสรุปแบบ |

### Style-owned classes

`.decor-1` `.decor-2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
