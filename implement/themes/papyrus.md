# papyrus: implement

Read this while building a deck from `assets/templates/papyrus.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/papyrus/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/papyrus.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme papyrus --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | py py1 | — | บันทึกจาก สายน้ำยาว |
| 2 | py py2 | — | สามชั้นช่าง สามจังหวะงาน |
| 3 | py py3 | — | เลื่อนม้วน ดูหกคอลัมน์ |
| 4 | py py4 | — | ช้าแต่อยู่ยาว เร็วกว่าแต่เสี่ยง |
| 5 | py py5 | — | อ่านค่า จากสามรูปทรง |
| 6 | py py6 | — | สายน้ำเดียว ห้าจุดจำทาง |
| 7 | py py7 | — | สิบก้อน แบ่งงานครบร้อย |
| 8 | py py8 | — | ม้วนเก็บ เรื่องราวไว้ต่อ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
