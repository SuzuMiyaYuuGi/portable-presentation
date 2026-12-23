# Heritage Ledger: implement

Read this while building a deck from `assets/templates/heritage.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/heritage/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/heritage.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme heritage --engine canvas --out <draft.html>
```

### Palette alternates

`oxblood-sage`, `navy-ledger`, `bottle-green` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | แปดสิบปี บันทึกภาพความทรงจำ |
| 2 | — | stat grid | ตัวเลขในบัญชีคลังภาพ |
| 3 | — | bars, rings | คลังภาพหนาแน่นที่สุดช่วงปี 2530–2549 |
| 4 | — | compare | จากคลังที่คนนอกไม่ได้เห็น สู่ห้องที่ทุกคนอ่านได้ |
| 5 | — | flow | การจัดทำนิทรรศการ 5 ขั้น |
| 6 | — | table | สถานะการอนุรักษ์ก่อนเปิดนิทรรศการ |
| 7 | — | quote | — |
| 8 | — | — | มาเดินดูแปดสิบปีผ่านภาพถ่าย |

### Style-owned classes

`.decor-1` `.decor-2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
