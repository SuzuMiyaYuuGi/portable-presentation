# ecocraft: implement

Read this while building a deck from `assets/templates/ecocraft.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/ecocraft/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/ecocraft.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme ecocraft --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ec | — | กล่องที่ กลับบ้านได้ |
| 2 | ec | — | คลี่ออก หกหน้า หกเรื่อง |
| 3 | ec | — | ข้อมูลกล่อง |
| 4 | ec | — | วงที่ไม่ปิดตาย |
| 5 | ec | — | ด้ายแดงเส้นเดียว ยาว 49 กิโลเมตร |
| 6 | ec | — | ร้อยกล่องเบาลง ไม่มีพลาสติกให้ทิ้ง |
| 7 | ec | — | สี่ป้ายติดมากับตะกร้า |
| 8 | ec | — | ส่งกล่องกลับบ้าน |

### Style-owned classes

`.chk` `.crop` `.face` `.nf` `.pbar` `.sm` `.tg`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
