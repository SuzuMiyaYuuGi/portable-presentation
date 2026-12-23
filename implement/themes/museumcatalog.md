# museumcatalog: implement

Read this while building a deck from `assets/templates/museumcatalog.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/museumcatalog/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/museumcatalog.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme museumcatalog --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mc m1 | — | ดินเผาในครัว 2470–2570 |
| 2 | mc m2 | — | โอ่งน้ำฝน บ้านท่าเกวียน |
| 3 | mc m3 | — | ห้าชิ้นบนชั้นเดียว |
| 4 | mc m4 | — | จากตะเกียง ถึงโอ่ง |
| 5 | mc m5 | — | — |
| 6 | mc m6 | — | หนึ่งร้อยปีของภาชนะในครัว |
| 7 | mc m7 | — | — |
| 8 | mc m8 | — | เวลาเปิด |

### Style-owned classes

`.acc` `.c-fr` `.c-l` `.c-t` `.ch` `.ch-h` `.co` `.d-l` `.e-l` `.e-o` `.f-l` `.fp` `.lbl` `.m1` `.m2` `.m4` `.m6` `.m7` `.m8` `.nm` `.nms` `.ns` `.ob` `.p-e` `.p-o` `.pq` `.r-h` `.r-l` `.r-o` `.rm` `.rms` `.tk` `.v-h` `.v-l` `.vit` `.yr`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
