# greatwave: implement

Read this while building a deck from `assets/templates/greatwave.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/greatwave/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/greatwave.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme greatwave --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | gw gw-1 | — | คลื่นลูกใหญ่ พาเมืองไปต่อ |
| 2 | gw gw-2 | — | ห้าจังหวะของคลื่น |
| 3 | gw gw-3 | — | น้ำขึ้นหนึ่งขั้น เมืองเปลี่ยนสามแบบ |
| 4 | gw gw-4 | — | ห้าชั้นพิมพ์ หนึ่งภาพเดียว |
| 5 | gw gw-5 | — | คลังปลาเช้าตรู่ |
| 6 | gw gw-6 | — | ท่าเรือสี่ลำ สี่จังหวะของวัน |
| 7 | gw gw-7 | — | สี่เงื่อน สี่ข้อตกลงร่วมกัน |
| 8 | gw gw-8 | — | เมื่อคลื่นสงบ เมืองท่ายังเดินต่อ |

### Style-owned classes

`.d1` `.d2` `.d3` `.d4` `.gw-1` `.gw-2` `.gw-3` `.gw-4` `.gw-5` `.gw-6` `.gw-7` `.gw-8` `.gw-boats` `.gw-cartouche` `.gw-deal` `.gw-k` `.gw-knob` `.gw-legend` `.gw-list` `.gw-num` `.gw-peak` `.gw-rail` `.gw-sheet` `.gw-story` `.gw-tide` `.gw-warn` `.literal` `.p1` `.p2` `.p3` `.p4` `.p5`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
