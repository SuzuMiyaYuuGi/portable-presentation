# isocity: implement

Read this while building a deck from `assets/templates/isocity.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/isocity/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/isocity.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme isocity --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ic ic-s1 | — | ทั้งเมือง ในระนาบเดียว |
| 2 | ic ic-s2 | — | ใต้ถนน มีเมืองซ่อนอยู่ |
| 3 | ic ic-s3 | — | หนึ่งย่าน สี่สภาวะ |
| 4 | ic ic-s4 | — | งบเดียว ยืนห้าบริการ |
| 5 | ic ic-s5 | — | เส้นทางวน หนึ่งรอบห้าป้าย |
| 6 | ic ic-s6 | — | ตึกหนึ่งหลัง ห้าชั้นแยกดู |
| 7 | ic ic-s7 | — | แปลงเดียว สองอนาคต |
| 8 | ic ic-s8 | — | พื้นที่หนึ่ง ให้คนพัก |

### Style-owned classes

`.ic-budget` `.ic-compare` `.ic-copy` `.ic-floor-read` `.ic-floors` `.ic-head` `.ic-label` `.ic-lead` `.ic-metric` `.ic-metrics` `.ic-modes` `.ic-s1` `.ic-s2` `.ic-s3` `.ic-s4` `.ic-s5` `.ic-s6` `.ic-s7` `.ic-s8` `.ic-sheet` `.ic-stop` `.ic-tower` `.l1` `.l3` `.s1` `.s2` `.s3` `.s4` `.s5` `.t1` `.t2` `.t3` `.t4` `.t5`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
