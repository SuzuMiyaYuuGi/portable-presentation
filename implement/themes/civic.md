# Civic Dossier: implement

Read this while building a deck from `assets/templates/civic.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/civic/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/civic.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme civic --engine proposal --out <draft.html>
```

### Palette alternates

`state-green`, `federal-slate`, `royal-maroon` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ปรับทางเท้าริมคลอง ให้เดินได้ทุกคน |
| 2 | — | stat grid | ตัวเลขตั้งต้นของพื้นที่โครงการ |
| 3 | — | bars, rings, stamp | งบส่วนใหญ่ไปที่ทางเท้าและทางข้าม |
| 4 | — | compare | ทางเท้ากว้างขึ้น หรือเพิ่มร่มเงาริมคลอง |
| 5 | — | flow | จากความคิดเห็นถึงแบบก่อสร้าง |
| 6 | — | table | ร่วมแสดงความคิดเห็นได้สามช่องทาง |
| 7 | — | quote | — |
| 8 | — | — | ร่วมแสดงความคิดเห็น |

### Style-owned classes

`.decor-1` `.decor-2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
