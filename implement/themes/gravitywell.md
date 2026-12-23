# gravitywell: implement

Read this while building a deck from `assets/templates/gravitywell.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/gravitywell/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/gravitywell.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme gravitywell --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | gw g1 | — | เมื่อมวล บิดเวลา |
| 2 | gw g2 | — | หลุมลึกแค่ไหน ดูที่ความเร็วหนี |
| 3 | gw g3 | — | บีบดวงอาทิตย์ดูไหม |
| 4 | gw g4 | — | ดาวดวงเดียว เห็นได้สองดวง |
| 5 | gw g5 | — | ยิ่งใกล้ ยิ่งหมุนเร็ว แล้วก็เงียบ |
| 6 | gw g6 | — | หนึ่งช้อนชา หนักเท่าไร |
| 7 | gw g7 | — | ตกลงไปในหลุม เพื่อออกมาให้เร็วกว่าเดิม |
| 8 | gw g8 | — | เราเองก็กดผืนนี้อยู่ |

### Style-owned classes

`.bn` `.g1` `.g2` `.g3` `.g4` `.g5` `.g6` `.g7` `.g8` `.knob` `.lv` `.n1` `.rail3` `.ray` `.rd` `.rl` `.say3` `.sheet` `.val`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
