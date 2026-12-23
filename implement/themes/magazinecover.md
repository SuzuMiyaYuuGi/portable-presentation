# magazinecover: implement

Read this while building a deck from `assets/templates/magazinecover.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/magazinecover/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/magazinecover.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme magazinecover --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mg mg1 ro | — | มายากับดิน |
| 2 | mg mg2 lo | — | ในเล่มนี้ |
| 3 | mg mg3 ro | — | ดินจำมือ |
| 4 | mg mg4 lo | — | สามคำถาม ถึงคนทำถ้วย |
| 5 | mg mg5 ro | — | คุณสะสมถ้วยแบบไหน |
| 6 | mg mg6 lo | — | ของน่าใช้ฤดูร้อนนี้ |
| 7 | mg mg7 ro | — | รอยนิ้วบนขอบชาม |
| 8 | mg mg8 lo | — | ปั้นถ้วยใบแรก ที่โรงเตาริมวัง |

### Style-owned classes

`.mg-a` `.mg-ad` `.mg-adt` `.mg-band` `.mg-bar` `.mg-big` `.mg-ch` `.mg-cl` `.mg-col` `.mg-cov` `.mg-dk` `.mg-fold` `.mg-h2` `.mg-hl` `.mg-hot` `.mg-ih` `.mg-nd` `.mg-path` `.mg-pb` `.mg-pq` `.mg-q` `.mg-qh` `.mg-res` `.mg-rot` `.mg-sh` `.mg-shop` `.mg-still` `.mg-toc` `.mg-wh` `.mg-yn` `.mg1` `.mg8` `.res` `.ro`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
