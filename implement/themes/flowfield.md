# flowfield: implement

Read this while building a deck from `assets/templates/flowfield.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/flowfield/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/flowfield.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `tech` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme flowfield --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ff ff-s1 | — | Flow Field |
| 2 | ff ff-s2 | — | กระแสเดียว แยกเป็นสามทาง |
| 3 | ff ff-s3 | — | เป้าหมายเปลี่ยน เส้นทางก็เปลี่ยน |
| 4 | ff ff-s4 | — | ตัดเสียงรบกวน ก่อนผ่านเกณฑ์ |
| 5 | ff ff-s5 | — | หนึ่งคำตอบ ซ่อนในห้าชั้น |
| 6 | ff ff-s6 | — | วันทำงาน สองกระแสต่างกัน |
| 7 | ff ff-s7 | — | สี่แนวป้องกัน สองเส้นแข็ง |
| 8 | ff ff-s8 | — | ทุกเส้นทาง มาบรรจบที่เดียว |

### Style-owned classes

`.c1` `.c2` `.c3` `.c4` `.c5` `.ff-col` `.ff-copy` `.ff-cover` `.ff-goals` `.ff-head` `.ff-kicker` `.ff-lead` `.ff-metrics` `.ff-riverlabel` `.ff-rule` `.ff-s1` `.ff-s2` `.ff-s3` `.ff-s4` `.ff-s5` `.ff-s6` `.ff-s7` `.ff-s8` `.ff-say3` `.ff-say6` `.ff-serif` `.ff-sheet` `.ff-sig` `.ff-stages` `.ff-tag` `.ff-threshold` `.ff-tribs` `.r1` `.r2` `.r3` `.r4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
