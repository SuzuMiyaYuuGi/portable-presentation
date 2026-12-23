# Cartoon Pop: implement

Read this while building a deck from `assets/templates/cartoon.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/cartoon/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/cartoon.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme cartoon --engine deck+presenter --out <draft.html>
```

### Palette alternates

`aqua-pop`, `grape-soda`, `hero-red` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | หยดน้ำฮีโร่ ภารกิจปิดก๊อก |
| 2 | — | stat grid | ตัวเลขสนุก ๆ ที่ทำให้อยากช่วยกัน |
| 3 | — | bars, rings | น้ำส่วนใหญ่ในบ้าน ใช้ไปกับอะไร |
| 4 | — | compare | เปิดก๊อกทิ้งไว้ กับปิดให้สนิททุกครั้ง |
| 5 | — | flow | ภารกิจของฮีโร่น้ำ 5 ขั้น |
| 6 | — | table | ลองตอบสามข้อนี้ |
| 7 | — | quote | — |
| 8 | — | — | เริ่มภารกิจวันนี้ |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
