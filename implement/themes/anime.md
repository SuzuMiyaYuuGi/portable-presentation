# Anime Frame: implement

Read this while building a deck from `assets/templates/anime.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/anime/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/anime.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme anime --engine deck+presenter --out <draft.html>
```

### Palette alternates

`sakura-night`, `cyber-mint`, `sunset-run` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ลมผลัดใบ ในคืนสุดท้าย |
| 2 | — | stat grid | ทุกคนได้ยินเสียง คนละความถี่ |
| 3 | — | bars, rings | งานส่วนใหญ่ไปที่ฉากหลังและคีย์แอนิเมชัน |
| 4 | — | compare | จากคืนที่เมืองเงียบ ถึงเช้าที่รถไฟออก |
| 5 | — | flow | จากวันนี้ถึงวันฉาย 5 ขั้น |
| 6 | — | table | สิ่งที่ควรรู้ก่อนรับชม |
| 7 | — | quote | — |
| 8 | — | — | รอชมวันแรก |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
