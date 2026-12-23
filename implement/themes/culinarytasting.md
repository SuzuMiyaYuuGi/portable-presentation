# culinarytasting: implement

Read this while building a deck from `assets/templates/culinarytasting.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/culinarytasting/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/culinarytasting.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme culinarytasting --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cl | — | เจ็ดคอร์ส ฤดูหนาว |
| 2 | cl | — | เมนู เจ็ดจาน |
| 3 | cl | — | หนึ่งจาน ห้าชั้น |
| 4 | cl | — | สองคอร์สกลาง รสคนละทาง |
| 5 | cl | — | ไวน์หนักขึ้นตามจาน |
| 6 | cl | — | หนึ่งคืน ห้าสถานี |
| 7 | cl | — | สิบสองเดือน รอบหนึ่งจาน |
| 8 | cl | — | คุณพิมพ์ชนก |

### Style-owned classes

`.cl-abs` `.cl-art` `.cl-ax` `.cl-bar` `.cl-card` `.cl-crop` `.cl-g` `.cl-gantt` `.cl-hr` `.cl-in` `.cl-k` `.cl-key` `.cl-leg` `.cl-menu` `.cl-mo` `.cl-note` `.cl-plate-menu` `.cl-res` `.cl-rim` `.cl-wn`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
