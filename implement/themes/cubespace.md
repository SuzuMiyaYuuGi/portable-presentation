# cubespace: implement

Read this while building a deck from `assets/templates/cubespace.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/cubespace/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/cubespace.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme cubespace --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cs s1 | — | ลูกบาศก์ ที่ประกอบได้ |
| 2 | cs s2 | — | คลี่ออกแล้ว เห็นครบทั้งระบบ |
| 3 | cs s3 | — | หนึ่งมุม หนึ่งหน้าที่ |
| 4 | cs s4 | — | ลูกบาศก์เดียว แบ่งได้ยี่สิบเจ็ดชิ้น |
| 5 | cs s5 | — | โตขึ้นทีละชั้น ไม่ต้องรื้อของเดิม |
| 6 | cs s6 | — | เปิดฝาออก เห็นสามชิ้นที่ขยับได้ |
| 7 | cs s7 | — | จากกล่องใหญ่ สู่หน่วยที่เล็กลง |
| 8 | cs s8 | — | จากทุกมุม กลับมาเป็นสี่เหลี่ยม |

### Style-owned classes

`.c3-b` `.c3-r` `.c3-w` `.c3-y` `.cs-big` `.cs-copy` `.cs-cube` `.cs-f-back` `.cs-f-bottom` `.cs-f-front` `.cs-f-left` `.cs-f-right` `.cs-f-top` `.cs-face` `.cs-growth` `.cs-key` `.cs-kicker` `.cs-module` `.cs-net` `.cs-netface` `.cs-note` `.cs-panel` `.cs-part` `.cs-parts` `.cs-port` `.cs-print` `.cs-read` `.cs-ribs` `.cs-road` `.cs-say` `.cs-scene` `.cs-screw` `.cs-shadow` `.cs-spin` `.cs-stage` `.n1` `.n2` `.n3` `.n4` `.n5` `.n6` `.s1` `.s2` `.s3` `.s4` `.s5` `.s6` `.s7` `.s8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
