# monochromeeditorial: implement

Read this while building a deck from `assets/templates/monochromeeditorial.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/monochromeeditorial/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/monochromeeditorial.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme monochromeeditorial --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | me | — | คนกะดึก ของเมืองที่ไม่เคยหลับ |
| 2 | me | — | — |
| 3 | me | — | ในเล่มนี้ |
| 4 | me | — | กลางวัน เมืองเป็นของคนตื่น |
| 5 | me rt | — | ตีสองที่ป้ายรถเมล์ |
| 6 | me | — | จากคนกะดึก 412 คน |
| 7 | me rt | bars | สี่ทุ่ม เวลาที่คนเข้ากะมากที่สุด |
| 8 | me wt | — | เมืองนี้ไม่เคยหลับ เพราะมีคนที่ไม่ได้นอน |

### Style-owned classes

`.c1-t` `.col` `.dm` `.half` `.ix` `.ld` `.me-dot` `.numeral` `.q1` `.q2` `.rt` `.sm` `.wt`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
