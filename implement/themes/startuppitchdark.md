# startuppitchdark: implement

Read this while building a deck from `assets/templates/startuppitchdark.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/startuppitchdark/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/startuppitchdark.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme startuppitchdark --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sp | — | ChargeQ |
| 2 | sp | — | คืนวันธรรมดา หัวชาร์จ 4 หัว รถ 40 คัน |
| 3 | sp | — | แอปเดียว บอกว่าถึงคิวเมื่อไร |
| 4 | sp | — | ตลาดเริ่ม ที่อาคารใหญ่ |
| 5 | sp | — | อาคารที่ใช้งานจริง ปี 2569 |
| 6 | sp | — | มุมขวาบน ยังว่างอยู่ |
| 7 | sp | — | เงิน 45 ล้านบาท ใช้ใน 18 เดือน |
| 8 | sp | — | — |

### Style-owned classes

`.brk` `.c1-k` `.c1-w` `.co` `.cone` `.dev` `.fb` `.fl` `.glow` `.hk` `.lab` `.mkt` `.ml` `.p2-a` `.p2-b` `.p2-m` `.p2-t` `.p3-g` `.p3-t` `.p4-n` `.p4-t` `.p5-g` `.p5-t` `.p6-g` `.p6-t` `.p7-t` `.p8-a` `.p8-c` `.p8-l` `.p8-p` `.qd` `.qn` `.spine` `.us`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
