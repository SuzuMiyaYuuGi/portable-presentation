# orrery: implement

Read this while building a deck from `assets/templates/orrery.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/orrery/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/orrery.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme orrery --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | orr or1 | — | จักรวาล หมุนรอบดวงอาทิตย์ |
| 2 | orr or2 | — | เส้นผ่านศูนย์กลาง ต่างกัน 3.86 เท่า |
| 3 | orr or3 | — | หนึ่งปีคือ หนึ่งรอบโคจร |
| 4 | orr or4 | — | หนึ่งวัน ของโลก |
| 5 | orr or5 | — | เงาของดวงจันทร์ |
| 6 | orr or6 | — | แสงใช้เวลาเดินทาง ต่างกันแค่ไหน |
| 7 | orr or7 | — | หนึ่งเดือน คือหนึ่งรอบจันทร์ |
| 8 | orr or8 | — | แล้วเราก็กลับมา ที่บ้านหลังเดิม |

### Style-owned classes

`.align` `.bead` `.beadbox` `.cap` `.knob` `.lever` `.or1` `.or2` `.or3` `.or4` `.or5` `.or6` `.or7` `.or8` `.orr-sky` `.period` `.phase` `.rl` `.scaleNote` `.t12` `.t18` `.t6` `.val`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
