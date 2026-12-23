# y2kchrome: implement

Read this while building a deck from `assets/templates/y2kchrome.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/y2kchrome/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/y2kchrome.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme y2kchrome --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | y2 | — | ฟังเพลง แล้วคุยต่อ ได้ในเครื่องเดียว |
| 2 | y2 | — | จูนเสียงไว้ ให้ฟังบนรถ |
| 3 | y2 | — | คนลองใช้ 14 วัน แล้วไม่อยากคืนเครื่อง |
| 4 | y2 | — | อัลบั้มแรกติดเครื่องมาให้ |
| 5 | y2 | — | ทุกคนออนไลน์ก่อนวันจอง |
| 6 | y2 | — | ด่านที่ 3 จาก 5 |
| 7 | y2 | tabs | เปิดดูได้ทุกแท็บ |
| 8 | y2 | — | ก่อนปิดเครื่อง คุณอยากทำอะไรต่อ |

### Style-owned classes

`.bd` `.bgblob` `.c1-art` `.c1-chip` `.c1-t` `.cd` `.cd4-t` `.ch` `.dev` `.glow` `.lcd` `.lv` `.lv-t` `.me` `.msg` `.opt` `.p2-k` `.p2-t` `.p3-n` `.p3-q` `.p3-t` `.p7-t` `.pbar` `.ph` `.pl` `.pr` `.sd` `.sd-n` `.sms` `.spin` `.stg` `.tot` `.tray` `.typing` `.yw` `.yw-bar` `.yw-body`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
