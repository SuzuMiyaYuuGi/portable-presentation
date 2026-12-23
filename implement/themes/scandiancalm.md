# scandiancalm: implement

Read this while building a deck from `assets/templates/scandiancalm.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/scandiancalm/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/scandiancalm.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme scandiancalm --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sc | — | ห้องที่เบาลง ครึ่งหนึ่ง |
| 2 | sc | — | สามคำ ใช้ตัดสินของทุกชิ้น |
| 3 | sc | — | แดดตรงมาแค่ช่วงเช้า |
| 4 | sc | — | ผนังเดียว เก็บของทั้งห้อง |
| 5 | sc | — | สามวัสดุ ใช้ซ้ำทั้งห้อง |
| 6 | sc | — | สองงานเสร็จแล้ว |
| 7 | sc | — | ผนังเดียวกัน ของน้อยลงสามเท่า |
| 8 | sc | — | แก้วแรกในห้องใหม่ วันเสาร์ 20 กุมภาพันธ์ 2570 |

### Style-owned classes

`.c1` `.r1` `.r2` `.sc-ba` `.sc-band` `.sc-box` `.sc-chair` `.sc-day` `.sc-ev` `.sc-hd` `.sc-hooks` `.sc-k` `.sc-lab` `.sc-list` `.sc-mod` `.sc-mug` `.sc-peg` `.sc-pt` `.sc-roll` `.sc-room` `.sc-shelf` `.sc-slabs` `.sc-steam` `.sc-tick` `.sc-tx` `.sc-words`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
