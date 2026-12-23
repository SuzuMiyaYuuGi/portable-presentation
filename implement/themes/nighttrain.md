# nighttrain: implement

Read this while building a deck from `assets/templates/nighttrain.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/nighttrain/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/nighttrain.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme nighttrain --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nt nt1 | — | คืนนี้ ขึ้นรถ สายดาวใต้ |
| 2 | nt nt2 | — | ตั๋วใบเดียว บอกทั้งคืน |
| 3 | nt nt3 | — | เร็วขึ้นเท่าไร เช้าก็ใกล้ขึ้น |
| 4 | nt nt4 | — | สิบเตียง สองฝั่งทาง |
| 5 | nt nt5 | — | เมนูก่อนถึงเช้า |
| 6 | nt nt6 | — | เจ็ดสถานี หนึ่งเส้นทาง |
| 7 | nt nt7 | — | จันทร์เดินข้ามฟ้า ระหว่างเราหลับ |
| 8 | nt nt8 | — | ถึงแล้ว |

### Style-owned classes

`.cell` `.nt-close-title` `.nt-cover` `.nt-knob` `.nt-lever` `.nt-map-title` `.nt-menu` `.nt-moons` `.nt-plan-title` `.nt-rail` `.nt-scene` `.nt-sky-title` `.nt-speed` `.nt-speed-title` `.nt-stations` `.nt-stop` `.nt-ticket` `.nt-ticket-title` `.punch`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
