# jewelrycatalog: implement

Read this while building a deck from `assets/templates/jewelrycatalog.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/jewelrycatalog/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/jewelrycatalog.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme jewelrycatalog --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | jw jw1 | — | ประกายฤดูร้อน |
| 2 | jw jw2 | — | สร้อยคอไพลินเจ็ดเม็ด |
| 3 | jw jw3 | tabs | อ่าน 4C ของ LOT 22 |
| 4 | jw jw4 | — | วัดเบอร์แหวนบนไม้บรรทัดเดียว |
| 5 | jw jw5 | — | 28 เม็ดสี ในรอบนี้ |
| 6 | jw jw6 | — | ชิ้นส่วนของ LOT 31 |
| 7 | jw jw7 | — | หนักขึ้นสองเท่า ราคาขึ้นเกือบสามเท่า |
| 8 | jw jw8 | — | ใบรับรองอัญมณี LOT 14 |

### Style-owned classes

`.jw-c1` `.jw-c5` `.jw-c8` `.jw-cert` `.jw-comb` `.jw-est` `.jw-gem` `.jw-h1` `.jw-h3t` `.jw-key` `.jw-lot` `.jw-main` `.jw-neck` `.jw-pl` `.jw-pn` `.jw-pr` `.jw-pt` `.jw-rs` `.jw-rule` `.jw-set` `.jw-tabs` `.jw-tag` `.jw-tw` `.jw2` `.jw3` `.jw4` `.jw5` `.jw6` `.jw7` `.jw8`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
