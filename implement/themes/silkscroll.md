# silkscroll: implement

Read this while building a deck from `assets/templates/silkscroll.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/silkscroll/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/silkscroll.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme silkscroll --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ss ss1 | — | เดินผ่าน ผืนหมึก |
| 2 | ss ss2 | — | ข้ามสะพาน ถึงบ้านริมน้ำ |
| 3 | ss ss3 | — | เดินไปตาม เส้นหมึก |
| 4 | ss ss4 | — | น้ำตกไหลลง ทีละชั้น |
| 5 | ss ss5 | — | ศาลาเดียว เห็นสี่ฤดู |
| 6 | ss ss6 | — | ท่าสามลำ สามทางข้าม |
| 7 | ss ss7 | — | ต้นสนเอน เหนียวแน่น |
| 8 | ss ss8 | — | ถึงฝั่ง ที่ยังว่าง |

### Style-owned classes

`.ss-choice` `.ss-choices` `.ss-field` `.ss-knob` `.ss-note` `.ss-poem` `.ss-read` `.ss-risk` `.ss-seasons` `.ss-steps` `.ss-title` `.ss-track` `.ss1` `.ss2` `.ss3` `.ss4` `.ss5` `.ss6` `.ss7` `.ss8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
