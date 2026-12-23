# picturebook: implement

Read this while building a deck from `assets/templates/picturebook.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/picturebook/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/picturebook.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme picturebook --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pb | — | ข้าวปั้นกับโคมดวงเล็ก |
| 2 | pb | — | เช้าวันเสาร์ ข้าวปั้นตื่นก่อนไก่ขัน |
| 3 | pb | — | ระหว่างทาง ข้าวปั้นนับได้… |
| 4 | pb | flip | ใครอยู่ในบ้าน หลังนี้นะ |
| 5 | pb | — | ข้าวปั้นหย่อนโคมลงไปในทะเล |
| 6 | pb | — | ห้าป้ายถึงห้องสมุด |
| 7 | pb | — | ใหญ่ |
| 8 | pb | — | ราตรีสวัสดิ์ ข้าวปั้น |

### Style-owned classes

`.cn` `.dp` `.dr` `.lt` `.scene` `.tw`

### Interaction in the sample

flip, tilt, lightbox, fragments
<!-- generated:end -->
