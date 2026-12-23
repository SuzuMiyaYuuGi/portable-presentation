# climbingwall: implement

Read this while building a deck from `assets/templates/climbingwall.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/climbingwall/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/climbingwall.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `sport` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme climbingwall --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cl cl1 | — | ไต่ทีละจุด จนถึงยอด |
| 2 | cl cl2 | — | จุดจับใหญ่ ไม่ใช่ทางง่าย |
| 3 | cl cl3 | — | เลือกมือถัดไป บนเส้นทาง |
| 4 | cl cl4 | — | มืออ่านรูป ก่อนออกแรง |
| 5 | cl cl5 | — | หล่นแล้ว เชือกยื้อไว้ |
| 6 | cl cl6 | — | เจ็ดวัน เจ็ดรอยชอล์ก |
| 7 | cl cl7 | — | สี่เลน สี่จังหวะ |
| 8 | cl cl8 | — | จับยอดสุดท้าย แล้วกระดิ่งดัง |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
