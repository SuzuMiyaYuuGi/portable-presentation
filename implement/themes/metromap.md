# metromap: implement

Read this while building a deck from `assets/templates/metromap.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/metromap/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/metromap.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme metromap --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mm s1 | — | หนึ่งเครือข่าย สี่เส้นทาง |
| 2 | mm s2 | — | สายแดง 18.4 กม. เปิดครบปีที่ 5 |
| 3 | mm s3 | — | ต้นทางนี้ ไปปลายทางไหน |
| 4 | mm s4 | — | สี่เส้นทาง หมุนที่จุดเดียว |
| 5 | mm s5 | — | อีกหกสัปดาห์ ทางขาดจะต่อครบ |
| 6 | mm s6 | — | สถานีใต้ดิน จากมุมสูง |
| 7 | mm s7 | — | ระยะห่างรถบอกจังหวะบริการ |
| 8 | mm s8 | — | ทุกเส้นทาง ลงจบที่ปลายทาง |

### Style-owned classes

`.blue` `.green` `.mm-btn` `.mm-cover` `.mm-dep` `.mm-end` `.mm-exit` `.mm-exit-info` `.mm-exits` `.mm-fact` `.mm-group` `.mm-head` `.mm-k` `.mm-l1` `.mm-l2` `.mm-l3` `.mm-l4` `.mm-label` `.mm-line` `.mm-m1` `.mm-m2` `.mm-m3` `.mm-m4` `.mm-m5` `.mm-ms` `.mm-note` `.mm-now` `.mm-picker` `.mm-scene` `.mm-stats` `.mm-x1` `.mm-x2` `.mm-x3` `.mm-x4` `.orange` `.red` `.s2` `.s3` `.s4` `.s5` `.s6` `.s7` `.s8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
