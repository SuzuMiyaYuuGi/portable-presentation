# datajournalism: implement

Read this while building a deck from `assets/templates/datajournalism.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/datajournalism/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/datajournalism.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme datajournalism --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | dj | — | รถพยาบาลเวียงทอง มาถึงเร็วขึ้น 13.3 นาที |
| 2 | dj | — | 10 ใน 12 อำเภอดีขึ้น สองอำเภอบนดอยยังรอเกิน 20 นาที |
| 3 | dj | — | ช่องว่างระหว่างอำเภอเร็วสุดกับช้าสุดกว้างขึ้น |
| 4 | dj | — | ตุลาคม 2569 · 180 เคส ครึ่งหนึ่งถึงภายใน 11 นาที |
| 5 | dj | — | สีเข้มย้ายออกจากที่ราบตั้งแต่มิถุนายน แต่ค้างอยู่บนดอย |
| 6 | dj | — | ทุกร้อยเคสในปี 2569 มี 11 เคสที่รอเกินครึ่งชั่วโมง |
| 7 | dj | — | เราทำตัวเลขชุดนี้อย่างไร |
| 8 | dj | — | สามข้อที่ควรจำ |

### Style-owned classes

`.bins` `.ch` `.col` `.crop` `.fd` `.fn` `.hd` `.ht` `.lab` `.ln` `.mh` `.mono` `.nm` `.sh` `.spk` `.wf`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
