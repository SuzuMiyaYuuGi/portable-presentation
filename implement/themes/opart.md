# opart: implement

Read this while building a deck from `assets/templates/opart.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/opart/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/opart.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme opart --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | op op-1 | — | เห็นต่างกัน ไม่ใช่เรื่องผิด |
| 2 | op op-2 | — | จุดเดียวรวมเส้น ขนาดจึงดูเปลี่ยน |
| 3 | op op-3 | — | ซ้อนวงสองชุด เห็นช่องว่าง |
| 4 | op op-4 | — | สองเส้นเท่ากัน ทำไมดูไม่เท่า |
| 5 | op op-5 | — | หกวงหมุน เส้นเดิมไม่ขยับ |
| 6 | op op-6 | — | เส้นตรงซ่อนเลข ไว้หนึ่งตัว |
| 7 | op op-7 | — | สี่ขั้นที่วนกลับ ไปยังจุดเริ่มต้น |
| 8 | op op-8 | — | เมื่อมองต่างกัน ชุมชนจึงเห็นมากกว่าเดิม |

### Style-owned classes

`.dark` `.op-1` `.op-2` `.op-3` `.op-4` `.op-5` `.op-6` `.op-7` `.op-bench` `.op-bias` `.op-close` `.op-k` `.op-knob` `.op-read` `.op-reveal` `.op-rl` `.op-secret` `.op-sheet` `.op-steps` `.op-tag` `.op-track` `.op-win`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
