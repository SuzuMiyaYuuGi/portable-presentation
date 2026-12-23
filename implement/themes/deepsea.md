# Deep Sea Observatory: implement

Read this while building a deck from `assets/templates/deepsea.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/deepsea/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/deepsea.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme deepsea --engine proposal --out <draft.html>
```

### Palette alternates

`kelp`, `magma-vent`, `moonlit` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | บันทึกจากความลึก 551 เมตรใต้ทะเล |
| 2 | — | stat grid | ตัวเลขจากหน้างานกลางทะเล |
| 3 | — | bars, rings | ครึ่งหนึ่งของสถานีอยู่ในเขตแสงจาง |
| 4 | — | compare | สิ่งที่พบต่างจากแผนที่เดิม |
| 5 | — | flow | ลำดับการสำรวจ 5 ขั้น |
| 6 | — | table | ความเสี่ยงหลักและวิธีป้องกัน |
| 7 | — | quote | — |
| 8 | — | — | ข้อเสนอระยะถัดไป |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3` `.decor-4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
