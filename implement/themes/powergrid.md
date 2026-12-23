# powergrid: implement

Read this while building a deck from `assets/templates/powergrid.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/powergrid/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/powergrid.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme powergrid --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pg g1 | — | ไฟที่หมุน ตามลมและแดด |
| 2 | pg g2 | — | บ้านหลังเดียว กินไฟเจ็ดจุด |
| 3 | pg g3 | — | หมุนสี่ปุ่ม ให้เมืองสว่าง |
| 4 | pg g4 | — | หนึ่งวัน ขึ้นแล้วก็ลง |
| 5 | pg g5 | — | ยิ่งยกสายสูง ยิ่งเสียไฟน้อย |
| 6 | pg g6 | — | หลังคาไหน รับแดดก่อน |
| 7 | pg g7 | — | คืนทุนได้ ทีละก้อนแบต |
| 8 | pg g8 | — | พอแดดลับ เมืองยังสว่าง |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
