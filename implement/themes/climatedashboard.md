# climatedashboard: implement

Read this while building a deck from `assets/templates/climatedashboard.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/climatedashboard/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/climatedashboard.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `agriculture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme climatedashboard --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cd | — | ร้อนขึ้น 1.4 องศา ในชั่วอายุคนเดียว |
| 2 | cd | — | องศาเฉลี่ยทั้งเดือน |
| 3 | cd | — | ฝนมาช้า แต่ตกหนักขึ้น |
| 4 | cd | — | ระดับกลาง น้ำถึงพื้นบ้านริมคลองและตลาดปากน้ำ |
| 5 | cd | — | — |
| 6 | cd | — | สองตำบลชายฝั่งเสี่ยงระดับ 5 |
| 7 | cd | — | 25 ล้านบาทแรก ลดความเสียหาย 101 ล้าน |
| 8 | cd | — | สามคำมั่นที่ต้องครบภายในธันวาคม 2570 |

### Style-owned classes

`.c1-st` `.c1-title` `.c1-yr` `.c2-sp` `.c3-art` `.c4-h` `.c4-sec` `.c5-tm` `.c6-hx` `.c7-cv` `.c7-pt` `.c8-d` `.cd-hx` `.cd-mo` `.cd-tk` `.hot` `.lbl` `.pane` `.wet`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
