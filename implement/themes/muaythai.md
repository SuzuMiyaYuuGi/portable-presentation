# muaythai: implement

Read this while building a deck from `assets/templates/muaythai.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/muaythai/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/muaythai.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `sport` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme muaythai --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mt mt1 | — | ฝ่ามือ เป็นจังหวะ |
| 2 | mt mt2 | — | ต่างคน ต่างช่วงตัว |
| 3 | mt mt3 | — | แปดอาวุธ หนึ่งจังหวะพอ |
| 4 | mt mt4 | — | เดินจากมุม ถึงกลางเวที |
| 5 | mt mt5 | — | ห้ายก วัดกันที่ความนิ่ง |
| 6 | mt mt6 | — | พันให้แน่น แต่ยังกำได้ |
| 7 | mt mt7 | — | เช้าถึงค่ำ เชือกเส้นเดียว |
| 8 | mt mt8 | — | คืนนี้ พอแล้ว |

### Style-owned classes

`.camp` `.facts` `.mt-en` `.mt-fact` `.mt-metric` `.mt-metrics` `.mt-now` `.mt-paper` `.mt-rounds` `.mt-scene` `.mt-strike` `.mt-tape` `.mt-ticket` `.mt-time` `.mt-wrapctl` `.mt-wrapdesc` `.mt-wrapread` `.mt1` `.mt2` `.mt3` `.mt4` `.mt5` `.mt6` `.mt7` `.mt8` `.say`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
