# kineticmesh: implement

Read this while building a deck from `assets/templates/kineticmesh.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/kineticmesh/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/kineticmesh.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `tech` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme kineticmesh --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | km km1 | — | คลื่นเริ่มที่เข็มหนึ่ง |
| 2 | km km2 | — | หนึ่งสนาม ห้าร้อยเจ็ดสิบหกเข็ม |
| 3 | km km3 | — | แม่เหล็กหนึ่งตัว เปลี่ยนทั้งสนาม |
| 4 | km km4 | — | หนึ่งสัปดาห์ ยี่สิบสี่คูณเจ็ด |
| 5 | km km5 | — | ทุกเข็มชี้ ไปที่รอยรั่วเดียว |
| 6 | km km6 | — | ความสว่าง กลายเป็นแท่งข้อมูล |
| 7 | km km7 | — | สองครึ่งผนัง เริ่มไม่พร้อมกัน |
| 8 | km km8 | — | ทุกเข็มชี้ขึ้น หนึ่งดวงสว่าง |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
