# seedling: implement

Read this while building a deck from `assets/templates/seedling.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/seedling/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/seedling.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme seedling --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sd p1 | — | สวนเริ่มจากเมล็ดหนึ่ง |
| 2 | sd p2 | — | ดินสี่ชั้น จำความชื้นไว้ให้ราก |
| 3 | sd p3 | — | เก้าสิบวัน โตทีละคืบ |
| 4 | sd p4 | — | หยดน้ำบนเส้นใบ คือปฏิทินของเรา |
| 5 | sd p5 | — | ใครอยู่ข้างใคร แปลงนี้จดไว้ |
| 6 | sd p6 | — | เมล็ดสามถ้วย อนาคตคนละแบบ |
| 7 | sd p7 | — | ชั่งผลสุก ที่เก็บกลับบ้าน |
| 8 | sd p8 | — | เราโตพร้อมต้นนี้ |

### Style-owned classes

`.c1-title` `.companion` `.day-label` `.day-read` `.day-wrap` `.eighth-sign` `.intro` `.leaf-tag` `.p2` `.p3` `.p4` `.p5` `.p5a` `.p5b` `.p5c` `.p5d` `.p5e` `.p5f` `.p6` `.p7` `.rule` `.scale-note` `.sd-day-knob` `.sd-day-rail` `.sd-plants` `.sd-scene` `.seed-tag` `.stake` `.task` `.weigh`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
