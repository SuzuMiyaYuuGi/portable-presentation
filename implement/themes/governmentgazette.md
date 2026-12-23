# governmentgazette: implement

Read this while building a deck from `assets/templates/governmentgazette.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/governmentgazette/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/governmentgazette.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme governmentgazette --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | gz | — | ประกาศเทศบาลเมืองตัวอย่าง เรื่อง หลักเกณฑ์การตั้งแผงค้าบนทางเท้า พ.ศ. ๒๕๖๙ |
| 2 | gz | — | ประกาศเทศบาลเมืองตัวอย่าง เรื่อง หลักเกณฑ์การตั้งแผงค้าบนทางเท้า |
| 3 | gz | — | บทนิยาม |
| 4 | gz | — | คำขออนุญาตตั้งแผงค้าบนทางเท้า |
| 5 | gz | — | บัญชีอัตราค่าธรรมเนียม |
| 6 | gz | — | ลำดับวันที่ที่ต้องทราบ |
| 7 | gz | — | ข้อความเดิมและข้อความใหม่ ข้อ ๔ |
| 8 | gz | stamp | — |

### Style-owned classes

`.am` `.am-h` `.am-n` `.am-v` `.an-d` `.an-r` `.bl` `.cc` `.cl-h` `.cls` `.cp` `.df` `.df-h` `.fe` `.fe-h` `.fe-n` `.fm` `.fm-h` `.fm-id` `.ind` `.ld` `.ld-h` `.ln` `.mg` `.mg-l` `.mg-r` `.rule` `.sg` `.sg8` `.sheet` `.sig-p` `.st` `.stamp-in` `.stmp` `.tk` `.vol`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
