# nasamissionlog: implement

Read this while building a deck from `assets/templates/nasamissionlog.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/nasamissionlog/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/nasamissionlog.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme nasamissionlog --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nm | — | วายุแดง-1 |
| 2 | nm | — | จรวดฟ้าคราม สามขั้น สูง 71 เมตร |
| 3 | nm | — | โซลที่ 2 บนดาวอังคาร ใครทำอะไร |
| 4 | nm | flip | การ์ดเช็กลิสต์ ติดข้อมือซ้าย |
| 5 | nm | — | จุดลงจอด ที่ราบเชิงเขา |
| 6 | nm | — | ถุงตัวอย่าง 9 ใบ จากออกนอกยานสองครั้ง |
| 7 | nm | — | 11 นาทีสุดท้าย ก่อนแตะทะเล |
| 8 | nm | stamp | แตะน้ำ ลูกเรือครบสามคน |

### Style-owned classes

`.ev` `.ml` `.nm-band` `.nm-bar` `.nm-ch` `.nm-cuff` `.nm-ds` `.nm-ev` `.nm-key` `.nm-map` `.nm-patch` `.nm-pl` `.nm-ring` `.nm-rk` `.nm-rl` `.nm-site` `.nm-stamp` `.nm-tbl` `.nm-tk` `.nt` `.o` `.wk`

### Interaction in the sample

flip, tilt, lightbox, fragments
<!-- generated:end -->
