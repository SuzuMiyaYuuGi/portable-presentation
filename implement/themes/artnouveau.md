# artnouveau: implement

Read this while building a deck from `assets/templates/artnouveau.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/artnouveau/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/artnouveau.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme artnouveau --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | an an1 vl | — | สวนสี่ฤดู |
| 2 | an an2 vr | — | หนึ่งปี สี่ช่องหน้าต่าง |
| 3 | an an3 vl | — | บัวสายหนึ่งต้น |
| 4 | an an4 vr nov | — | กว่าจะถึงวันเปิดม่านดอกไม้ |
| 5 | an an5 vl | — | 120 ภาพ ทำจากอะไรบ้าง |
| 6 | an an6 vr nov | — | — |
| 7 | an an7 vl | — | หนึ่งแผ่นกระเบื้อง ต่อได้ไม่รู้จบ |
| 8 | an an8 vr | — | หอศิลป์บ้านเถาวัลย์ |

### Style-owned classes

`.an-c1` `.an-cart` `.an-date` `.an-defs` `.an-en` `.an-key` `.an-lily` `.an-pl` `.an-plate` `.an-pn` `.an-poem` `.an-rep` `.an-rose` `.an-sh` `.an-st` `.an-stem` `.an-tile` `.an-tl` `.an-tn` `.an-tn7` `.an-use` `.an-vine` `.an-win` `.an-x` `.an1` `.exl` `.vr`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
