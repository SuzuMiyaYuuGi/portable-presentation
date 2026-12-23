# patisserie: implement

Read this while building a deck from `assets/templates/patisserie.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/patisserie/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/patisserie.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme patisserie --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pt pt1 | — | ชั้นนี้ สูงขึ้นทีละรส |
| 2 | pt pt2 | — | เจ็ดชั้น หนักรวม 580 กรัม |
| 3 | pt pt3 | — | เลือกสามชั้น ได้เค้กหนึ่งชิ้น |
| 4 | pt pt4 | — | ความร้อนช้า ทำให้ขนมขึ้นสูง |
| 5 | pt pt5 | — | สิบสองเดือน อยู่ในกล่องเดียว |
| 6 | pt pt6 | — | ห้าเค้ก คนละจังหวะเนื้อ |
| 7 | pt pt7 | — | สี่วันที่ ผูกอยู่บนริบบิ้น |
| 8 | pt pt8 | — | ชิ้นสุดท้าย ยังมีเรื่องเล่า |

### Style-owned classes

`.d1` `.pc1` `.pc2` `.pc3` `.pc4` `.pc5` `.pc6` `.pc7` `.pc8` `.pt-chip` `.pt-copy` `.pt-date` `.pt-list` `.pt-opt` `.pt-row` `.pt-scene` `.pt-seg` `.pt2` `.pt3` `.pt3-controls` `.pt3-total` `.pt5-sum` `.pt6-buttons` `.pt6-info`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
