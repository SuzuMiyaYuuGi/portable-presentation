# goldmosaic: implement

Read this while building a deck from `assets/templates/goldmosaic.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/goldmosaic/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/goldmosaic.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme goldmosaic --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | gm s1 | — | หอทองคำกลางคืน |
| 2 | gm s2 | — | หนึ่งผนัง หนึ่งหมื่นแปดพันชิ้น |
| 3 | gm s3 | — | ต้นไม้ค่อย ๆ สมบูรณ์ |
| 4 | gm s4 | — | ขอบเดียวเล่าได้ห้าความหมาย |
| 5 | gm s5 | — | สี่ห้องในผังเดียว |
| 6 | gm s6 | — | นกสามตัว แทนสามระดับ |
| 7 | gm s7 | — | รอยแตกยังเหลือให้ปิด |
| 8 | gm s8 | — | หนึ่งชิ้น ยังเป็นส่วนของผนัง |

### Style-owned classes

`.b1` `.gm-big` `.gm-birdlab` `.gm-cover` `.gm-head` `.gm-kick` `.gm-knob` `.gm-m1` `.gm-m2` `.gm-m3` `.gm-m4a` `.gm-m4b` `.gm-m5` `.gm-m6a` `.gm-m6b` `.gm-m7` `.gm-m8` `.gm-metrics` `.gm-mini` `.gm-mount` `.gm-num` `.gm-panel` `.gm-room-btn` `.gm-rooms` `.gm-say` `.gm-scene` `.gm-slider` `.gm-tag` `.s2` `.s3` `.s5` `.s7` `.s8` `.t1`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
