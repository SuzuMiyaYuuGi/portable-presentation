# papercut: implement

Read this while building a deck from `assets/templates/papercut.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/papercut/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/papercut.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme papercut --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pc pc1 | — | แสงเดียว ในป่า |
| 2 | pc pc2 | — | ห้าทศวรรษ ห้าชั้นภูเขา |
| 3 | pc pc3 | — | โคมเดียว เปลี่ยนทั้งวัน |
| 4 | pc pc4 | — | ต้นไม้หนึ่งต้น กับสิบสองชื่อ |
| 5 | pc pc5 | — | แม่น้ำรูปมังกร ทะลุทั้งเจ็ดชั้น |
| 6 | pc pc6 | — | โคมหกด้าน คลี่เป็นเรื่องเดียว |
| 7 | pc pc7 | — | แผ่นบวก และแผ่นลบ |
| 8 | pc pc8 | — | ทุกชั้นยังอยู่ เหลือเพียงแสงเดียว |

### Style-owned classes

`.pc-copy` `.pc-day` `.pc-day-note` `.pc-kicker` `.pc-knob` `.pc-lamp-box` `.pc-lamp-title` `.pc-name` `.pc-names` `.pc-rail` `.pc-scene` `.pc-side` `.pc-stage` `.pc-stop` `.pc-stop-name` `.pc-stop-no` `.pc-stop-note` `.pc-stops` `.pc-time` `.pc1` `.pc2` `.pc3` `.pc4` `.pc5` `.pc6` `.pc7` `.pc8`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
