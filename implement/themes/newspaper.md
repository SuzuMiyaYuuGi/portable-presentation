# newspaper: implement

Read this while building a deck from `assets/templates/newspaper.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/newspaper/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/newspaper.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme newspaper --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | np | — | รถรางสายแรกพร้อมวิ่ง 1 ก.พ. ค่าโดยสารตลอดสาย 15 บาท |
| 2 | np | — | สิบสี่สถานีในสามสิบเจ็ดนาที เช้าของคนริมดอยกำลังเปลี่ยน |
| 3 | np | line chart | ตลาดและราคา |
| 4 | np | — | สายสีน้ำเงิน 14 สถานี จากขนส่งถึงสนามบินเก่า |
| 5 | np | — | ความเห็น |
| 6 | np | — | ประกาศย่อย |
| 7 | np | — | สามปีก่อนวันเปิดวิ่ง |
| 8 | np | — | พรุ่งนี้ใน The Northline |

### Style-owned classes

`.bf` `.bk-h` `.c3` `.cap` `.cart` `.cart-c` `.cl` `.cl-h` `.dcap` `.dl` `.dn` `.ear` `.ed` `.eq` `.fold` `.h2l` `.idx` `.ig-h` `.ig-n` `.ill` `.ill-c` `.imp` `.inv` `.kick` `.kpi` `.ls` `.ls1` `.ls2` `.lt` `.mh` `.mk-h` `.mk-t` `.op-f` `.pq` `.route` `.rv` `.sls` `.tk` `.tl` `.tmr` `.up` `.vr` `.wx`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
