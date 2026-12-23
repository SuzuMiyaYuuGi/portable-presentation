# hemicycle: implement

Read this while building a deck from `assets/templates/hemicycle.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/hemicycle/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/hemicycle.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme hemicycle --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | hm hm1 | — | ห้องนี้เริ่ม ที่ทุกเสียง |
| 2 | hm hm2 | — | สามวาระ จึงต้องจัดลำดับ |
| 3 | hm hm3 | — | ปรับจุดยืน ผลเปลี่ยนทันที |
| 4 | hm hm4 | — | หกประตู หนึ่งข้อเสนอ |
| 5 | hm hm5 | — | ความถี่การเข้าร่วม สะท้อนที่สีของที่นั่ง |
| 6 | hm hm6 | — | สี่โต๊ะ ภารกิจไม่ซ้ำกัน |
| 7 | hm hm7 | — | เวลาอภิปราย ตามเสียงจริง |
| 8 | hm hm8 | — | ห้องเงียบลง แต่เสียงยังอยู่ |

### Style-owned classes

`.board` `.board-top` `.heat-key` `.heat-main` `.hm-en` `.hm-group-name` `.hm-k` `.hm-pick` `.hm-scene` `.hm-steps` `.hm-tables` `.hm-tb` `.hm-vote-row` `.hm-votes` `.hm1` `.hm2` `.hm3` `.hm4` `.hm5` `.hm6` `.hm7` `.hm8` `.panels` `.sign` `.tb1` `.tb2` `.tb3` `.tb4` `.times` `.total` `.vote-result`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
