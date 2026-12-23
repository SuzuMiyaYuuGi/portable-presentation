# kintsugi: implement

Read this while building a deck from `assets/templates/kintsugi.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/kintsugi/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/kintsugi.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `nonprofit` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme kintsugi --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | kn kn-1 | — | ซ่อมร้าว ให้เป็นเรื่อง |
| 2 | kn kn-2 | — | เก้าชิ้น คือเก้าความสูญเสีย |
| 3 | kn kn-3 | — | ทุกชิ้นที่กลับสู่ที่ รอยแตกกลายเป็นทอง |
| 4 | kn kn-4 | — | รอยทอง คือบันทึกเวลา |
| 5 | kn kn-5 | — | รอยต่อหนึ่งเส้น ซ่อนสี่ชั้นวัสดุ |
| 6 | kn kn-6 | — | สามชาม สามครอบครัว |
| 7 | kn kn-7 | — | ทองหนึ่งกรัม ไปอยู่ตรงไหน |
| 8 | kn kn-8 | — | รอยที่ซ่อมแล้ว ยังอุ้มน้ำอุ่นไว้ได้ |

### Style-owned classes

`.kn-1` `.kn-2` `.kn-3` `.kn-4` `.kn-5` `.kn-6` `.kn-7` `.kn-8` `.kn-big` `.kn-close` `.kn-cost` `.kn-count` `.kn-gold` `.kn-intro` `.kn-k` `.kn-layer` `.kn-loss` `.kn-mid` `.kn-mile` `.kn-num` `.kn-pick` `.kn-piece` `.kn-pieces` `.kn-progress` `.kn-sheet` `.kn-story` `.kn-sub` `.kn-title` `.l1` `.l2` `.l3` `.l4` `.m1` `.m2` `.m4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
