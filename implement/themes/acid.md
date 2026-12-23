# Acid Pop: implement

Read this while building a deck from `assets/templates/acid.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/acid/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/acid.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme acid --engine deck+presenter --out <draft.html>
```

### Palette alternates

`hot-pink`, `aqua-grape`, `orange-blue` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | สองวัน เสียงใหม่ กลางทะเล |
| 2 | — | stat grid | สามเหตุผลที่คุณไม่ควรพลาด |
| 3 | — | bars, rings | งบส่วนใหญ่ไปที่เวทีและแสง |
| 4 | — | compare | คุณอยากมาวันเดียว หรืออยู่ครบสองคืน |
| 5 | — | flow | จากวันนี้ถึงคืนแรก 5 ขั้น |
| 6 | — | table | สิ่งที่ควรรู้ก่อนจองบัตร |
| 7 | — | quote | — |
| 8 | — | — | จองบัตรสองวัน |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
