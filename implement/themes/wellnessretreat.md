# wellnessretreat: implement

Read this while building a deck from `assets/templates/wellnessretreat.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/wellnessretreat/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/wellnessretreat.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `health` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme wellnessretreat --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | wr | — | ปล่อยให้วันไหลช้าลง |
| 2 | wr | — | ก่อนนอนทุกคืน หายใจแบบ 4–7–8 |
| 3 | wr | — | หนึ่งวัน เดินรอบบ่อหนึ่งรอบ |
| 4 | wr | — | สี่จุดที่เราดูแล ตลอดสามคืน |
| 5 | wr | — | เลือกตามเวลาที่คุณมี |
| 6 | wr | — | ใบใหญ่ขึ้น ห้องกว้างขึ้น |
| 7 | wr | — | คืนที่สาม นอนนานขึ้นเกือบสองชั่วโมง |
| 8 | wr | — | พักให้พอ แล้วค่อยกลับ |

### Style-owned classes

`.c1` `.wr-b` `.wr-body` `.wr-breath` `.wr-c` `.wr-cp` `.wr-glass` `.wr-it` `.wr-leaves` `.wr-len` `.wr-lv` `.wr-menu` `.wr-note` `.wr-num` `.wr-orb` `.wr-pond` `.wr-room` `.wr-sea` `.wr-st` `.wr-t` `.wr-tagart`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
