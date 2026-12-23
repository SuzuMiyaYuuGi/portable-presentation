# comicpanel: implement

Read this while building a deck from `assets/templates/comicpanel.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/comicpanel/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/comicpanel.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme comicpanel --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cp | — | กัปตัน ถังแยก |
| 2 | cp | — | 05:00 ตลาดเปิด |
| 3 | cp | — | เช้าวันจันทร์ที่ 2 มีนาคม 2569 |
| 4 | cp | — | ขยะ 730 กิโลกรัม ต่อสัปดาห์ ใครแบกอะไรอยู่ |
| 5 | cp | — | มหาถุงดำ |
| 6 | cp | — | แยกขยะหกจังหวะ ใช้เวลาไม่ถึงหนึ่งนาที |
| 7 | cp | — | ข้างในเครื่องหมักเร็ว |
| 8 | cp | — | โปรดติดตามตอนต่อไป… |

### Style-owned classes

`.bal` `.c1-issue` `.c1-sub` `.c1-t` `.c1-tag` `.c4-b` `.c4-t` `.cap` `.co` `.cp-art` `.rt` `.sec` `.sfx` `.st` `.tbc`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
