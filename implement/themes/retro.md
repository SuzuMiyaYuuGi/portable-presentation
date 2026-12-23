# Retro Broadcast: implement

Read this while building a deck from `assets/templates/retro.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/retro/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/retro.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme retro --engine canvas --out <draft.html>
```

### Palette alternates

`mint-diner`, `mustard-teal`, `seventies` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | สิบปีของเสียง จากห้องเช่า |
| 2 | — | stat grid | ทุกแผ่นบันทึกช่วงเวลาหนึ่ง |
| 3 | — | bars, rings | แต่ละแผ่นเก็บช่วงเวลาต่างกัน |
| 4 | — | compare | เปรียบเทียบฟังแบบเดิมและฟังแผ่นเสียง |
| 5 | — | flow | จากห้องเช่าถึงแผ่นเสียง 4 ขั้น |
| 6 | — | table | สามแผ่นที่พาเรากลับไปฟัง |
| 7 | — | quote | — |
| 8 | — | — | ฟังชุดครบรอบสิบปีของเสียง |

### Style-owned classes

`.decor-1` `.decor-2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
