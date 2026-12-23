# kinetictype: implement

Read this while building a deck from `assets/templates/kinetictype.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/kinetictype/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/kinetictype.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme kinetictype --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | kt kt1 | — | คำเดียว |
| 2 | kt kt2 | — | ทุกขั้น หนักขึ้น |
| 3 | kt kt3 | — | มั่นคง · พอดี |
| 4 | kt kt4 | — | กำแพง ตัวเลข |
| 5 | kt kt5 | — | หนึ่งประโยคมีศูนย์กลางจึงหมุนได้ |
| 6 | kt kt6 | — | สี่คำไล่จังหวะ |
| 7 | kt kt7 | — | แม้ เสียง จะ ดัง แค่ไหน |
| 8 | kt kt8 | — | จุดเดียว ปิดทุกเรื่อง |

### Style-owned classes

`.kt-bar` `.kt-copy` `.kt-edge` `.kt-field` `.kt-knob` `.kt-lat` `.kt-racers` `.kt-rail` `.kt-read` `.kt-sl` `.kt1` `.kt2` `.kt3` `.kt4` `.kt5` `.kt6` `.kt7` `.kt8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
