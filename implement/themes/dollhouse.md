# dollhouse: implement

Read this while building a deck from `assets/templates/dollhouse.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/dollhouse/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/dollhouse.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme dollhouse --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | dh dh1 | — | เห็นทุกห้อง ก่อนซื้อ |
| 2 | dh dh2 | — | ห้องนั่งเล่น ครบในสี่ชิ้น |
| 3 | dh dh3 | — | เปิดห้องไหน บ้านก็เปลี่ยน |
| 4 | dh dh4 | — | ขึ้นบันได รับกุญแจ |
| 5 | dh dh5 | — | ผนังครัว 84 ช่อง |
| 6 | dh dh6 | — | สี่ครอบครัว สี่หน้าบ้าน |
| 7 | dh dh7 | — | ทุกห้อง มีมาตราส่วน |
| 8 | dh dh8 | — | กุญแจรอ อยู่ในมือคุณ |

### Style-owned classes

`.dh-detail` `.dh-facades` `.dh-facts` `.dh-fb` `.dh-head` `.dh-k` `.dh-lead` `.dh-metrics` `.dh-note` `.dh-route` `.dh-scene` `.dh-survey` `.dh-sw` `.dh-switches` `.dh1` `.dh2` `.dh3` `.dh4` `.dh5` `.dh6` `.dh7` `.dh8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
