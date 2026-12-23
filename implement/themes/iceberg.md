# iceberg: implement

Read this while building a deck from `assets/templates/iceberg.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/iceberg/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/iceberg.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme iceberg --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ib g1 | — | ต้นทุนจริง อยู่ใต้ผิวน้ำ |
| 2 | ib g2 | — | เห็นแค่ยอด ของน้ำแข็ง |
| 3 | ib g3 | rail | ยิ่งดำลึก ยิ่งเห็นต้นทุน |
| 4 | ib g4 | — | ห้าปีของต้นทุน ซ้อนเป็นชั้นน้ำแข็ง |
| 5 | ib g5 | — | เส้นทางเดินเรือกับห้าตำแหน่ง |
| 6 | ib g6 | — | ต้นทุนส่วนที่เหลือ ซ่อนอยู่ในสี่จุด |
| 7 | ib g7 | — | แยกหนึ่งก้อนออก ให้ก้อนที่เหลือเบาลง |
| 8 | ib g8 | — | เห็นแค่ยอดน้ำแข็ง ตัดสินใจได้ทั้งก้อน |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

rail, tilt, lightbox, fragments
<!-- generated:end -->
