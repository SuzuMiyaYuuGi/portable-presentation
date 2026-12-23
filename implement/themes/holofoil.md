# holofoil: implement

Read this while building a deck from `assets/templates/holofoil.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/holofoil/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/holofoil.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme holofoil --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | hf hf1 | — | แสงเปลี่ยน ทุกมุมใบ |
| 2 | hf hf2 | — | หนึ่งใบ ประกอบจากหลายชั้น |
| 3 | hf hf3 | — | เอียงหนึ่งมุม เห็นอีกชั้นหนึ่ง |
| 4 | hf hf4 | — | เก้าช่อง เว้นไว้หนึ่งที่ |
| 5 | hf hf5 | — | เจ็ดใบ เจ็ดสิทธิ์ |
| 6 | hf hf6 | — | สี่ระดับ เรียงเป็นปิรามิด |
| 7 | hf hf7 | — | คะแนนรวม ตรวจครบสี่ด้าน |
| 8 | hf hf8 | — | ก่อนฉีกซีล ทุกใบยังเป็นไปได้ |

### Style-owned classes

`.hf-anglebox` `.hf-bar` `.hf-bars` `.hf-big` `.hf-copy1` `.hf-copy2` `.hf-copy3` `.hf-copy4` `.hf-copy5` `.hf-copy6` `.hf-copy8` `.hf-detail` `.hf-hit` `.hf-kicker` `.hf-lead` `.hf-note` `.hf-note1` `.hf-note2` `.hf-note3` `.hf-note4` `.hf-note5` `.hf-note6` `.hf-perk-index` `.hf-rare` `.hf-rare-list` `.hf-scene` `.hf-scene2` `.hf-scene5` `.hf-scene6` `.hf-scene7` `.hf-score` `.hf-stage` `.hf-tiltknob` `.hf-tiltrack` `.hf-total` `.hf-totalnote` `.hf-totalrow` `.hf-velvet` `.hf1` `.hf2` `.hf3` `.hf4` `.hf5` `.hf6` `.st`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
