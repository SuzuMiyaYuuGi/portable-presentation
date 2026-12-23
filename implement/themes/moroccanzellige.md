# moroccanzellige: implement

Read this while building a deck from `assets/templates/moroccanzellige.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/moroccanzellige/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/moroccanzellige.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme moroccanzellige --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mz | — | ผ่านประตู ลายดาว |
| 2 | mz | — | แปดแฉก แปดสิ่งที่จ่ายไว้แล้ว |
| 3 | mz | — | ริยาดแปดห้อง รอบลานน้ำพุ |
| 4 | mz mz4 | — | ทาจีนหนึ่งหม้อ ใช้เครื่องเทศ 54 กรัม |
| 5 | mz mz5 | — | สี่คืนที่ไม่ต้องรีบกลับห้อง |
| 6 | mz | — | จากแผ่นสี่เหลี่ยม สู่ดาวหนึ่งดวง |
| 7 | mz | — | แปดคืน หกเมือง |
| 8 | mz | flip | เคาะประตู แล้วเข้ามา |

### Style-owned classes

`.mz-art` `.mz-back` `.mz-c` `.mz-cl` `.mz-door` `.mz-facts` `.mz-grow` `.mz-k` `.mz-list` `.mz-lt` `.mz-lts` `.mz-night` `.mz-plan` `.mz-rm` `.mz-side` `.mz-step` `.mz-stops` `.mz-tag` `.mz-wall` `.mz5`

### Interaction in the sample

flip, tilt, lightbox, fragments
<!-- generated:end -->
