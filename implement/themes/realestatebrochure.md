# realestatebrochure: implement

Read this while building a deck from `assets/templates/realestatebrochure.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/realestatebrochure/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/realestatebrochure.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme realestatebrochure --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | rb rb-d3 rb-cv | — | บ้านแปดชั้น ในซอยที่เงียบพอจะได้ยินฝน |
| 2 | rb | hotspots | 78 ตารางเมตร ห้องมุมทิศเหนือ |
| 3 | rb rb-v | — | — |
| 4 | rb rb-d3 rb-st | — | แปดชั้น สี่สิบแปดห้อง |
| 5 | rb rb-r | — | ทุกอย่าง ในสองกิโลเมตร |
| 6 | rb | — | ผ่อนดาวน์ 20% แล้วค่อยโอน |
| 7 | rb rb-dk | — | ดาดฟ้าทั้งชั้น เป็นของลูกบ้าน |
| 8 | rb rb-d3 rb-ky | — | รับกุญแจห้องตัวอย่าง วันที่คุณสะดวก |

### Style-owned classes

`.rb-abs` `.rb-art` `.rb-cv` `.rb-d3` `.rb-dark` `.rb-deck` `.rb-dk` `.rb-k` `.rb-ky` `.rb-leg` `.rb-list` `.rb-mk` `.rb-num` `.rb-on` `.rb-pl` `.rb-plan` `.rb-r` `.rb-rm` `.rb-st` `.rb-stair` `.rb-step` `.rb-v` `.rb-view`

### Interaction in the sample

hotspots, tilt, lightbox, fragments
<!-- generated:end -->
