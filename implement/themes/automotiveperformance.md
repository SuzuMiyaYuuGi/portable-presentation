# automotiveperformance: implement

Read this while building a deck from `assets/templates/automotiveperformance.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/automotiveperformance/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/automotiveperformance.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme automotiveperformance --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | av | — | R7 |
| 2 | av | — | 186 กม./ชม. ที่ 412 กิโลวัตต์ |
| 3 | av | — | ต่อรอบ 1:52.384 บนสนาม 4.2 กม. |
| 4 | av | — | ห้าชั้น ประกอบด้วยน็อต 48 ตัว |
| 5 | av | — | 3.6 วินาที |
| 6 | av | — | R7 เร็วกว่า Touring วิ่งไกลกว่า 90 กม. |
| 7 | av | — | ลมไหลผ่าน ไม่ฉุดรถไว้ |
| 8 | av | — | จองรอบขับทดสอบได้ถึง 18 มีนาคม |

### Style-owned classes

`.av-tk` `.bot` `.c1-big` `.c1-car` `.c1-name` `.c1-sub` `.c2-cl` `.c2-mid` `.c3-s` `.c3-tr` `.c4-ex` `.c4-l` `.c5-st` `.c6-h` `.c6-row` `.c7-ae` `.c7-n` `.c8-fob` `.c8-sl` `.drive` `.pbar` `.tk`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
