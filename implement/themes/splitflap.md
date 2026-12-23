# splitflap: implement

Read this while building a deck from `assets/templates/splitflap.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/splitflap/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/splitflap.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme splitflap --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sf s1 | — | ออกเดินทางจากปลายฟ้าก่อนฟ้าสางเปลี่ยนสี |
| 2 | sf s2 | — | เที่ยวบินเย็นนี้ |
| 3 | sf s3 | — | ประตูนี้พาไปไหน |
| 4 | sf s4 | — | ประตูปิดในอีก |
| 5 | sf s5 | — | กระเป๋าบอกจำนวนคน |
| 6 | sf s6 | — | ห้าเมืองหนึ่งเวลา |
| 7 | sf s7 | — | แผนเดินทางคืนนี้ |
| 8 | sf s8 | — | เที่ยวบินไปต่อ |

### Style-owned classes

`.s1` `.s2` `.s3` `.s4` `.s5` `.s6` `.s7` `.s8` `.sf-board` `.sf-boarding` `.sf-btn` `.sf-c1` `.sf-c2` `.sf-c3` `.sf-c4` `.sf-c5` `.sf-c6` `.sf-cell` `.sf-choices` `.sf-city` `.sf-clock-btn` `.sf-clockcap` `.sf-clocknum` `.sf-clocks` `.sf-cover` `.sf-dial` `.sf-digital` `.sf-fact` `.sf-facts` `.sf-gate` `.sf-gatebig` `.sf-gauge` `.sf-head` `.sf-last` `.sf-late` `.sf-leg` `.sf-legend` `.sf-line` `.sf-note` `.sf-num` `.sf-on` `.sf-pair` `.sf-pass` `.sf-pass-foot` `.sf-pass-main` `.sf-pass-note` `.sf-price` `.sf-progress` `.sf-readout` `.sf-ref` `.sf-route` `.sf-row` `.sf-scene` `.sf-side` `.sf-small` `.sf-space` `.sf-state` `.sf-stub` `.sf-sub` `.sf-table` `.sf-tag` `.sf-th` `.sf-times` `.sf-title` `.sf-total` `.sf-w` `.sf-weather-say` `.sf-word` `.total`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
