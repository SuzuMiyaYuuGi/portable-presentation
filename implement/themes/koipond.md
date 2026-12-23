# koipond: implement

Read this while building a deck from `assets/templates/koipond.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/koipond/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/koipond.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `finance` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme koipond --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | kp kp-1 | — | เห็นจังหวะ ใต้ผิวน้ำ |
| 2 | kp kp-2 | — | สี่แผ่นใบ สี่สัดส่วนพอร์ต |
| 3 | kp kp-3 | — | อาหารหนึ่งกำมือ เปลี่ยนสมดุลทั้งบ่อ |
| 4 | kp kp-4 | — | หนึ่งการตัดสินใจ สี่จังหวะของเวลา |
| 5 | kp kp-5 | — | สามชั้นน้ำ สามระยะการลงทุน |
| 6 | kp kp-6 | — | หกก้าวข้ามบ่อ สู่แผนที่ยังยืน |
| 7 | kp kp-7 | — | การเติบโต ใช้เวลาห้าปี |
| 8 | kp kp-8 | — | การเติบโตที่ดี ไม่จำเป็นต้องรีบ |

### Style-owned classes

`.kp-1` `.kp-2` `.kp-3` `.kp-4` `.kp-5` `.kp-6` `.kp-7` `.kp-8` `.kp-alloc` `.kp-big` `.kp-close` `.kp-copy` `.kp-data` `.kp-dot` `.kp-effect` `.kp-effects` `.kp-five` `.kp-k` `.kp-level` `.kp-levels` `.kp-metrics` `.kp-mid` `.kp-mix` `.kp-num` `.kp-pond` `.kp-sheet` `.kp-step` `.kp-stone` `.kp-stones` `.kp-year` `.kp-zone` `.y1` `.y2` `.y3` `.y4` `.y5`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
