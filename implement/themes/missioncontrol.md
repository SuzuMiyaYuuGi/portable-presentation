# missioncontrol: implement

Read this while building a deck from `assets/templates/missioncontrol.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/missioncontrol/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/missioncontrol.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme missioncontrol --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mc | — | ภารกิจ ศศิ-1 |
| 2 | mc | — | โพลความพร้อมรอบสุดท้าย |
| 3 | mc | — | แยกตัวแล้ว ยานนิ่งภายใน 40 วินาที |
| 4 | mc | — | สามรอบแรก ผ่านสถานีไหนบ้าง |
| 5 | mc | — | ทุกค่าอยู่ในกรอบ ยกเว้นสัญญาณ |
| 6 | mc | — | ถ้าเครื่องยนต์ขั้นที่ 2 อ่อนแรง |
| 7 | mc | — | ใครนั่งตรงไหน |
| 8 | mc | — | ส่งเวรกะ B · 14 มีนาคม 2570 19:00 |

### Style-owned classes

`.ab` `.hold` `.lab` `.mc-ball` `.mc-clk` `.mc-f` `.mc-g` `.mc-leg` `.mc-log` `.mc-m` `.mc-map` `.mc-node` `.mc-pf` `.mc-poll` `.mc-room` `.mc-st` `.mc-tr` `.mc-trj` `.mc-yn` `.mono`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
