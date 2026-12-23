# thaimural: implement

Read this while building a deck from `assets/templates/thaimural.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/thaimural/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/thaimural.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme thaimural --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | tm tm-s1 | — | เมืองหนึ่ง ในลวดลายเดียว |
| 2 | tm tm-s2 | — | หนึ่งปี ผ่านขบวนเรือสิบสองลำ |
| 3 | tm tm-s3 | — | หน้าต่างเดียว คืนสีผนัง |
| 4 | tm tm-s4 | — | หกแร่ ทำให้ผนังมีชีวิต |
| 5 | tm tm-s5 | — | แปดคน ในตลาดเดียว |
| 6 | tm tm-s6 | — | ผนังไม่ได้จาง ในคืนเดียว |
| 7 | tm tm-s7 | — | ห้าศาลา หนึ่งเส้นทางซิกแซก |
| 8 | tm tm-s8 | — | ท้องฟ้าทอง นกตัวเดียวบินต่อ |

### Style-owned classes

`.a4` `.p1` `.p2` `.p3` `.p4` `.p5` `.p6` `.s1` `.s2` `.s3` `.s4` `.s5` `.tm-age-label` `.tm-agecopy` `.tm-figs` `.tm-find` `.tm-head` `.tm-knob` `.tm-lead` `.tm-peak` `.tm-person-read` `.tm-pigment` `.tm-rail` `.tm-restored` `.tm-rl` `.tm-s1` `.tm-s2` `.tm-s3` `.tm-s4` `.tm-s5` `.tm-s6` `.tm-s7` `.tm-s8` `.tm-sheet` `.tm-stop`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
