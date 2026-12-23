# Fantasy Codex: implement

Read this while building a deck from `assets/templates/fantasy.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/fantasy/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/fantasy.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme fantasy --engine canvas --out <draft.html>
```

### Palette alternates

`twilight`, `ember`, `frost` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ทุกชื่อบนแผนที่ ลมหายใจสุดท้าย |
| 2 | — | stat grid | ตัวเลขในฉบับนำเสนอ |
| 3 | — | bars, rings | น้ำหนักเนื้อเรื่องสี่ดินแดน |
| 4 | — | compare | จากเล่าเรียงเวลา สู่แผนที่ที่พาเรื่องไป |
| 5 | — | flow | โครงเรื่อง 5 จังหวะ |
| 6 | — | table | ฝ่ายในเรื่องและสิ่งที่แต่ละฝ่ายต้องการ |
| 7 | — | quote | — |
| 8 | — | — | ข้อเสนอร่วมจัดพิมพ์ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
