# Playful Parade: implement

Read this while building a deck from `assets/templates/playful.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/playful/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/playful.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme playful --engine deck+presenter --out <draft.html>
```

### Palette alternates

`citrus`, `bubblegum`, `ocean-party` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | ชวนกันมาเล่น ในสวนชุมชน |
| 2 | — | stat grid | ทุกคนมีกิจกรรมที่ชอบ |
| 3 | — | bars, rings | กิจกรรมส่วนใหญ่ใช้เวลาไม่ถึงครึ่งชั่วโมง |
| 4 | — | compare | เปรียบเทียบงานนั่งฟังและงานลงมือทำ |
| 5 | — | flow | สี่ขั้นตอนในวันงาน |
| 6 | — | table | สิ่งที่ควรรู้ก่อนมาวันงาน |
| 7 | — | quote | — |
| 8 | — | — | มาลองทำสิ่งใหม่ด้วยกัน |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
