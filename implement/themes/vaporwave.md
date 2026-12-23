# vaporwave: implement

Read this while building a deck from `assets/templates/vaporwave.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/vaporwave/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/vaporwave.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme vaporwave --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | vw | — | ไนท์มาร์เก็ตบนดาดฟ้า สามคืน |
| 2 | vw | — | ไลน์อัป อยู่บนปกเทป |
| 3 | vw | — | บัตรขายไปแล้ว 6,830 จาก 9,000 ใบ |
| 4 | vw | — | คืนวันเสาร์ เต็มแล้ว |
| 5 | vw | — | หนึ่งคืนบนเทปเจ็ดชั่วโมง |
| 6 | vw | — | ผังดาดฟ้าชั้น 7 |
| 7 | vw | — | ปีที่แล้วฝนตกหนึ่งคืน คนก็ยังอยู่จนเพลงสุดท้าย |
| 8 | vw | — | หยอดเหรียญ แล้วเจอกันบนดาดฟ้า |

### Style-owned classes

`.arc` `.blink` `.c1-f` `.c1-t` `.coin` `.cols` `.dn` `.ev` `.fl` `.fl0` `.jc` `.lg` `.nt` `.o-c` `.o-p` `.o-sp` `.osd` `.p2-f` `.p2-t` `.p3-t` `.p4-f` `.p4-t` `.p5-f` `.p5-t` `.p6-f` `.p8-f` `.p8-l` `.p8-s` `.palms` `.reels` `.sky` `.stripe` `.sun` `.up` `.vhs` `.vn` `.vq` `.vw-sc` `.wk`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
