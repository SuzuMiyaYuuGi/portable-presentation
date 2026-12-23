# lighthouse: implement

Read this while building a deck from `assets/templates/lighthouse.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/lighthouse/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/lighthouse.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme lighthouse --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | lh lh1 | — | แลเห็นทาง ในคืนมืด |
| 2 | lh lh2 | — | หินสี่ก้อน ที่น้ำซ่อนไว้ |
| 3 | lh lh3 | — | ลำแสงชี้ ทางเลือกหนึ่ง |
| 4 | lh lh4 | — | ห้าชั้น ห้าหน้าที่ |
| 5 | lh lh5 | — | แก้วรวมแสง ให้เดินไกล |
| 6 | lh lh6 | tabs | เจ็ดคืน เจ็ดบันทึก |
| 7 | lh lh7 | — | ช่องทางแคบ ที่พอให้ผ่าน |
| 8 | lh lh8 | — | ฟ้าสว่างพอ ก็ดับไฟ |

### Style-owned classes

`.bearing` `.cap` `.dial` `.entry` `.floor` `.floors` `.knob` `.legend` `.lg` `.lh-back` `.lh1` `.lh2` `.lh3` `.lh4` `.lh5` `.lh6` `.lh7` `.lh8` `.notes` `.pg` `.thr` `.threats` `.vn`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
