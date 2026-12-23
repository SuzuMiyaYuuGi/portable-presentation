# stormchaser: implement

Read this while building a deck from `assets/templates/stormchaser.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/stormchaser/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/stormchaser.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme stormchaser --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sc sc1 | — | พายุ เข้าใกล้ |
| 2 | sc sc2 | — | กรวยพยากรณ์ ห้าวันข้างหน้า |
| 3 | sc sc3 | — | เลื่อนเวลา ดูคำสั่งเปลี่ยน |
| 4 | sc sc4 | — | ข้างในเมฆ ลมขึ้นกับฝนลง |
| 5 | sc sc5 | — | ฝนตกหนักสุดที่สถานีไหน |
| 6 | sc sc6 | — | ศูนย์พักพิง ยังเหลือที่เท่าไร |
| 7 | sc sc7 | — | ใครลงมือ ก่อนใคร |
| 8 | sc sc8 | — | ฟ้าจะเปิด เมื่อพายุผ่าน |

### Style-owned classes

`.cover-note` `.d1` `.d2` `.d3` `.d4` `.d5` `.days` `.eye-title` `.h0` `.h11` `.h48` `.h6` `.heights` `.hot` `.intro` `.knob` `.landing` `.levels` `.lever` `.lima` `.limb` `.sc-wx` `.sc2` `.sc3` `.sc4` `.sc5` `.sc6` `.sc7` `.sc8` `.shelter-hot` `.stations` `.tl` `.val`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
