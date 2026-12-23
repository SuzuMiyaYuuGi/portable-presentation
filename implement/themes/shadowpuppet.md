# shadowpuppet: implement

Read this while building a deck from `assets/templates/shadowpuppet.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/shadowpuppet/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/shadowpuppet.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme shadowpuppet --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sp sp1 | — | เงาเล่าเรื่อง |
| 2 | sp sp2 | — | ห้าตัวละคร หนึ่งคืน |
| 3 | sp sp3 | — | หลอดขยับ เงาเปลี่ยน |
| 4 | sp sp4 | — | หนังถึงหุ่น |
| 5 | sp sp5 | — | ห้าเสียงใต้จอ |
| 6 | sp sp6 | — | ข้อต่อคือจังหวะ |
| 7 | sp sp7 | — | สี่หมู่บ้าน หนึ่งคืน |
| 8 | sp sp8 | — | จบ การแสดง |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
