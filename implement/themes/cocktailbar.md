# cocktailbar: implement

Read this while building a deck from `assets/templates/cocktailbar.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/cocktailbar/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/cocktailbar.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme cocktailbar --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cb cb-1 | — | คืนนี้ ช้าเพียงพอ |
| 2 | cb cb-2 | — | ห้าแก้ว จากแสงริมท่า |
| 3 | cb cb-3 | — | เทชั้นเดียว ให้รสเปลี่ยน |
| 4 | cb cb-4 | — | น้ำแข็งสี่แบบ ละลายไม่พร้อมกัน |
| 5 | cb cb-5 | — | ขวดที่ขายดี บอกคืนนี้ |
| 6 | cb cb-6 | — | แปดวง หนึ่งคืน |
| 7 | cb cb-7 | — | เปลือกเดียว เปลี่ยนทิศกลิ่น |
| 8 | cb cb-8 | — | เช้าวันถัดไป แก้วยังเย็น |

### Style-owned classes

`.cb-1` `.cb-3` `.cb-4` `.cb-5` `.cb-abv` `.cb-amt` `.cb-anat` `.cb-anats` `.cb-bill` `.cb-bill-en` `.cb-billrow` `.cb-billtotal` `.cb-close` `.cb-count` `.cb-cover` `.cb-en` `.cb-faders` `.cb-fname` `.cb-frow` `.cb-hour` `.cb-ice-info` `.cb-ices` `.cb-klabel` `.cb-knob` `.cb-menu-item` `.cb-menus` `.cb-peel-head` `.cb-preset` `.cb-presets` `.cb-radar` `.cb-rail` `.cb-ring` `.cb-ringcopy` `.cb-ringhead` `.cb-rings` `.cb-ringstory` `.cb-sale` `.cb-sales` `.cb-stage` `.cb-strength` `.cb-title` `.cb-track` `.i1` `.i2` `.i3` `.i4` `.m0` `.m1` `.m2` `.m4` `.s0` `.s1` `.s2` `.s3` `.s4` `.s5`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
