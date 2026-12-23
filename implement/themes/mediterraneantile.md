# mediterraneantile: implement

Read this while building a deck from `assets/templates/mediterraneantile.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/mediterraneantile/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/mediterraneantile.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme mediterraneantile --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | md | — | สามเกาะ ทะเลอีเจียน |
| 2 | md | — | สี่แผ่นที่ ต้องอ่านก่อน |
| 3 | md | — | หนึ่งวัน ตามเงาแดด |
| 4 | md | — | เรือสามเที่ยว เกาะละสองคืน |
| 5 | md | — | 168,000 บาท สี่จานบนโต๊ะ |
| 6 | md | — | ห้าขั้น ก่อนถึงเกาะ |
| 7 | md | — | มิถุนายน น้ำอุ่น ลมยังเบา |
| 8 | md | — | เปิดหน้าต่าง รับทะเล |

### Style-owned classes

`.md-art` `.md-bottom` `.md-chart` `.md-contact` `.md-dial` `.md-dl` `.md-dls` `.md-hub` `.md-k` `.md-key` `.md-lab` `.md-left` `.md-leg` `.md-legs` `.md-low` `.md-months` `.md-notes` `.md-panel` `.md-pl` `.md-rise` `.md-shade` `.md-st` `.md-sts` `.md-table` `.md-tiles` `.md-tt` `.md-win`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
