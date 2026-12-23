# brutalistcommerce: implement

Read this while building a deck from `assets/templates/brutalistcommerce.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/brutalistcommerce/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/brutalistcommerce.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme brutalistcommerce --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bc | — | เก้าอี้เหล็กพับ นั่งได้ 30 ปี |
| 2 | bc | — | STOOL 04 · สีเหลือง |
| 3 | bc | — | ทุกบาท มีบรรทัดของมัน |
| 4 | bc | — | เทียบกันตรง ๆ |
| 5 | bc | — | เซล 3 วัน · 1–3 เม.ย. 2570 |
| 6 | bc | — | เก้าอี้(6) |
| 7 | bc | — | คนซื้อ ให้คะแนนเอง |
| 8 | bc | — | — |

### Style-owned classes

`.bx` `.c1-cta` `.c1-l` `.c1-line` `.c1-r` `.cd` `.cmp` `.frm` `.hist` `.main2` `.mono` `.nv` `.p2-i` `.p3-n` `.p3-p` `.p3-t` `.p4-t` `.p5-n` `.p5-p` `.p5-t` `.p7-s` `.pay` `.pbar` `.pf` `.q7` `.rcp` `.rcp-in` `.stk` `.stp` `.sum` `.sz` `.sz-l` `.th2` `.tot`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
