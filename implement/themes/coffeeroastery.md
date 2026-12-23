# coffeeroastery: implement

Read this while building a deck from `assets/templates/coffeeroastery.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/coffeeroastery/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/coffeeroastery.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme coffeeroastery --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cr cr-l cr-dark | — | ผาหมอก |
| 2 | cr cr-r | — | สิบนาทีสี่สิบวินาที ในหม้อคั่ว |
| 3 | cr cr-l cr-dark | — | สามรสที่เจอ ในถ้วยนี้ |
| 4 | cr cr-r | — | ยิ่งสูง ยิ่งสุกช้า |
| 5 | cr cr-l cr-dark | — | สี่รอบเท ในสามนาที |
| 6 | cr cr-r | — | สี่ถุงบนชั้นเดือนนี้ |
| 7 | cr cr-l | — | คะแนนรวม |
| 8 | cr cr-r cr-dark | — | สะสมครบสิบถุง ถุงที่สิบเอ็ดเราส่งให้ |

### Style-owned classes

`.cr-abs` `.cr-art` `.cr-big` `.cr-bn` `.cr-card` `.cr-cta` `.cr-dark` `.cr-farm` `.cr-fc` `.cr-found` `.cr-hd` `.cr-holes` `.cr-k` `.cr-lbl` `.cr-net` `.cr-ph` `.cr-pl` `.cr-pour` `.cr-r` `.cr-rec` `.cr-row` `.cr-sc-t` `.cr-scale` `.cr-sheet` `.cr-side` `.cr-sw` `.cr-tn` `.cr-wc` `.cr-wide` `.cr-wl`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
