# watercolor: implement

Read this while building a deck from `assets/templates/watercolor.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/watercolor/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/watercolor.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme watercolor --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | wc wc-1 | — | มาลี และธาร |
| 2 | wc wc-2 | — | ห้าสีที่ซึมเข้าหากัน |
| 3 | wc wc-3 | — | เลือกสี แล้วปล่อยให้มันบาน |
| 4 | wc wc-4 | — | สวนกระจก ยังมีเส้นดินสอ |
| 5 | wc wc-5 | — | หนึ่งวัน สูงต่างกัน |
| 6 | wc wc-6 | — | วงกลีบห้าแฉก ล้อมโต๊ะของเรา |
| 7 | wc wc-7 | — | ทุกสีในถาด มีน้ำหนักของมัน |
| 8 | wc wc-8 | — | ให้สีที่เหลือ เล่าแทนคำขอบคุณ |

### Style-owned classes

`.p1` `.p2` `.p3` `.p4` `.p5` `.wc-1` `.wc-2` `.wc-3` `.wc-4` `.wc-5` `.wc-6` `.wc-7` `.wc-8` `.wc-budget` `.wc-count` `.wc-dry` `.wc-en` `.wc-end` `.wc-guests` `.wc-key` `.wc-knob` `.wc-legend` `.wc-note` `.wc-note2` `.wc-num` `.wc-paper` `.wc-petal` `.wc-pigment` `.wc-rail` `.wc-result` `.wc-sign` `.wc-stem-label` `.wc-swatch-label` `.wc-table-copy` `.wc-title` `.wc-total`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
