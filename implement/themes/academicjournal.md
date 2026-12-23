# academicjournal: implement

Read this while building a deck from `assets/templates/academicjournal.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/academicjournal/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/academicjournal.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme academicjournal --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | aj | — | ร่มไม้ริมถนนลดความร้อนผิวทางได้เท่าใด หลักฐานจากถนน 48 ช่วงในฤดูร้อน 2569 |
| 2 | aj | — | 1 บทนำ |
| 3 | aj | — | 3.1 ร่มไม้มากขึ้น ผิวถนนเย็นลง |
| 4 | aj | — | — |
| 5 | aj | — | 2 วิธีการศึกษา |
| 6 | aj | — | — |
| 7 | aj | — | 3.2 ผลของร่มไม้แยกตามกลุ่มย่อย |
| 8 | aj | — | จุดแข็ง |
| 9 | aj | — | เอกสารอ้างอิง |

### Style-owned classes

`.ax` `.axis` `.bt` `.c-abs` `.c-af` `.c-au` `.c-kind` `.c-kw` `.c-t` `.cap` `.ci` `.cite` `.dia` `.eq` `.eq-def` `.eq-h` `.eq-n` `.ex` `.f-cap` `.f-h` `.fig` `.fl` `.fo` `.fo-h` `.fo-n` `.fp` `.i-col` `.key3` `.m-col` `.pbar` `.rec` `.ref-h` `.refs` `.sm` `.sn` `.st` `.t-cap` `.t-fn` `.tk`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
