# origami: implement

Read this while building a deck from `assets/templates/origami.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/origami/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/origami.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme origami --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | og og-s1 | — | พับหนึ่งแผ่น ให้เป็นทีม |
| 2 | og og-s2 | — | รอยพับคือแผนที่ ก่อนลงมือ |
| 3 | og og-s3 | — | หกครั้ง จากแผ่นถึงนก |
| 4 | og og-s4 | — | สี่ทีม สี่ทิศทางการพับ |
| 5 | og og-s5 | — | แปดรอยพับ เท่ากับแปดสัปดาห์ |
| 6 | og og-s6 | — | หกชิ้นต่อกัน เป็นดาวหนึ่งดวง |
| 7 | og og-s7 | — | สามเลี้ยว ก่อนถึงปลายทาง |
| 8 | og og-s8 | — | จบที่แผ่นเรียบ พร้อมรอยพับแรก |

### Style-owned classes

`.og-cover` `.og-head` `.og-knob` `.og-lead` `.og-rail` `.og-risk` `.og-rl` `.og-s1` `.og-s2` `.og-s3` `.og-s4` `.og-s5` `.og-s6` `.og-s7` `.og-s8` `.og-sheet` `.og-stage` `.og-stat` `.og-step` `.og-team` `.og-turns` `.og-units` `.og-weeks` `.og-zone` `.t1` `.t2` `.t3` `.t4` `.z1` `.z2` `.z3` `.z4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
