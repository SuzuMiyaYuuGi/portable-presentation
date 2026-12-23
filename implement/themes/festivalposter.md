# festivalposter: implement

Read this while building a deck from `assets/templates/festivalposter.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/festivalposter/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/festivalposter.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme festivalposter --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | fp dk | — | เทศกาลพระอาทิตย์ตกริมน้ำ |
| 2 | fp st | — | คืนเปิด อะคูสติกริมน้ำ |
| 3 | fp dk | — | ใครขึ้นเวทีบ้าง |
| 4 | fp | — | อีก 47 วันประตูเปิด |
| 5 | fp dk | — | หกโซน หกสิบร้าน |
| 6 | fp | — | ห้าจุดจากคิวถึงลาน |
| 7 | fp dk | — | หกข้อที่ช่วยให้ทุกคนสนุก |
| 8 | fp | — | สายรัดเส้นเดียว เข้าได้ทั้งสามวัน |

### Style-owned classes

`.cp` `.dl` `.fl` `.ru` `.st`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
