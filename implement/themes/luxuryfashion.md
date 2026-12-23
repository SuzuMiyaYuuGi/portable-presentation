# luxuryfashion: implement

Read this while building a deck from `assets/templates/luxuryfashion.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/luxuryfashion/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/luxuryfashion.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme luxuryfashion --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | lf nos | — | MAISON LUMEN |
| 2 | lf | — | ชุดเปิดโชว์ |
| 3 | lf nos | — | — |
| 4 | lf nos | — | — |
| 5 | lf | — | — |
| 6 | lf nos | — | 950 ชั่วโมงบนเส้นด้ายเส้นเดียว |
| 7 | lf nos | — | นัดลองชุด ก่อนวันโชว์ |
| 8 | lf | — | — |

### Style-owned classes

`.lf-c1` `.lf-c8` `.lf-drape` `.lf-fit` `.lf-gown` `.lf-h6` `.lf-label` `.lf-n6` `.lf-nt` `.lf-one` `.lf-sg` `.lf-sgs` `.lf-strip` `.lf-sw` `.lf-thr` `.lf-tp` `.lf-ttl` `.wm`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
