# Futuristic Signal Lab: implement

Read this while building a deck from `assets/templates/futuristic.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/futuristic/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/futuristic.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `tech` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme futuristic --engine proposal --out <draft.html>
```

### Palette alternates

`magenta-grid`, `acid`, `ice` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | เมืองที่คิดล่วงหน้า ด้วยข้อมูลเรียลไทม์ |
| 2 | — | stat grid | ตัวเลขจากการนำร่อง |
| 3 | — | bars, rings | เซนเซอร์ส่วนใหญ่อยู่ที่น้ำและจราจร |
| 4 | — | compare | จากรอรายงานรายสัปดาห์ สู่การเห็นเหตุการณ์ทันที |
| 5 | — | flow | แผนขยายระบบ 5 ขั้น |
| 6 | — | table | ความเสี่ยงหลักและมาตรการควบคุม |
| 7 | — | quote | — |
| 8 | — | — | ข้อเสนอขยายระบบ |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
