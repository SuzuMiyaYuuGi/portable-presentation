# Open Sky: implement

Read this while building a deck from `assets/templates/sky.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/sky/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/sky.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme sky --engine scroll --out <draft.html>
```

### Palette alternates

`dawn`, `storm`, `high-noon` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | — | — | บินตรงในเวลาที่ ทุกเมืองใกล้ขึ้น |
| 2 | — | stat grid | ทุกชั่วโมงบนเครื่องมีความหมาย |
| 3 | — | bars, rings | บินตรงช่วยให้ถึงไวขึ้น |
| 4 | — | compare | เปรียบเทียบบินตรงและบินต่อเครื่อง |
| 5 | — | flow | เตรียมพร้อมก่อนขึ้นเครื่อง 4 ขั้น |
| 6 | — | table | สิ่งที่ควรรู้ก่อนจองตั๋ว |
| 7 | — | quote | — |
| 8 | — | — | ออกเดินทางไปกับเส้นทางตรง |

### Style-owned classes

`.decor-1` `.decor-2` `.decor-3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
