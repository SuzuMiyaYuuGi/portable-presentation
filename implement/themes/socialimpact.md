# socialimpact: implement

Read this while building a deck from `assets/templates/socialimpact.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/socialimpact/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/socialimpact.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `nonprofit` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme socialimpact --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | si | — | ไม่มีใครในซอยนี้ ต้องล้มโดยไม่มีใครเห็น |
| 2 | si | — | ผู้สูงอายุทุกห้าคนในซอยนี้ มีหนึ่งคนที่อยู่ลำพัง |
| 3 | si | — | ปลูกจากคน ให้ผลเป็นความปลอดภัย |
| 4 | si | — | ทุกวันศุกร์ เรานับบ้านที่มีคนเคาะประตูแล้ว |
| 5 | si | — | ป้าบุญมา 74 ปี ไม่ได้อยู่คนเดียวอีกแล้ว |
| 6 | si | — | ทุก 100 บาท 95 บาทถึงมือคนในซอย |
| 7 | si | — | ปีที่แล้วเราสัญญาไว้หกข้อ ทำครบสี่ข้อ |
| 8 | si | — | ที่ว่างตรงกลาง เว้นไว้ให้คุณ |

### Style-owned classes

`.bl` `.crop` `.hd` `.lg` `.opt` `.pc` `.sig` `.st`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
