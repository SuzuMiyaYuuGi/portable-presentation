# Bento Grid: implement

Read this while building a deck from `assets/templates/bento.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/bento/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/bento.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme bento --engine deck --out <draft.html>
```

### Palette alternates

`graphite`, `mint`, `coral` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ทุกทีมเห็นงาน ในหน้าเดียว |
| 2 | — | stat grid | การเติบโตมาจากการใช้งานจริง |
| 3 | — | bars, rings | เว็บเป็นช่องทางหลัก และเดสก์ท็อปตามมา |
| 4 | — | compare | จากหลายหน้าจอ เหลือหน้าเดียว |
| 5 | — | flow | จากรีลีสนี้ถึงไตรมาสหน้า |
| 6 | — | table | ฟีเจอร์ที่ทำให้งานเดินต่อทุกที่ |
| 7 | — | quote | — |
| 8 | — | — | เริ่มใช้ในทีมของคุณ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
