# loom: implement

Read this while building a deck from `assets/templates/loom.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/loom/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/loom.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme loom --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | lo lo1 | — | ผืนผ้า จำความ |
| 2 | lo lo2 | — | สีทุกถ้วย มาจากต้นไม้ |
| 3 | lo lo3 | — | ทอเพิ่ม ทีละแถว |
| 4 | lo lo4 | — | ลายถูกเขียน ก่อนเป็นผ้า |
| 5 | lo lo5 | — | หนึ่งปม หนึ่งหลังคา |
| 6 | lo lo6 | — | เส้นเล็ก กลายเป็นผืน |
| 7 | lo lo7 | — | หนึ่งเมตร 420 แต้ม |
| 8 | lo lo8 | — | เส้นด้าย ยังต่อเนื่อง |

### Style-owned classes

`.b1` `.b2` `.b3` `.b4` `.b5` `.lo-field` `.lo2-labels` `.lo3-stats` `.lo4-key` `.lo5-read` `.lo6-stages` `.lo6-t` `.lo7-bands` `.lo7-legend` `.lo7-t` `.lo8-t` `.lo8-tag` `.loKnots` `.loThrow` `.throwIcon`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
