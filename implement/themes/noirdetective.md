# noirdetective: implement

Read this while building a deck from `assets/templates/noirdetective.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/noirdetective/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/noirdetective.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme noirdetective --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nd nd1 | — | คืนนั้น ฝนไม่ได้ลบรอยใคร |
| 2 | nd nd2 | — | ห้าหลักฐาน ชี้ไปคนเดิม |
| 3 | nd nd3 | — | ย้ายลำแสง แล้วอ่านความมืด |
| 4 | nd nd4 | — | ควันจับเวลา ได้ดีกว่าเสียง |
| 5 | nd nd5 | — | ห้าคนยืนในแสงเดียวกัน |
| 6 | nd nd6 | — | หมายเลขหนึ่ง ในสมุดโทรศัพท์ |
| 7 | nd nd7 | — | ประตูทุกบาน ตัดตัวเลือกออก |
| 8 | nd nd8 | — | หมวกยังอยู่ ที่เดิม |

### Style-owned classes

`.ctl3` `.elim7` `.evidence-note` `.is-turning` `.lbl` `.nd-card-body` `.nd-flip` `.nd-kick` `.nd-scene` `.nd-torch` `.nd1` `.nd2` `.nd3` `.nd4` `.nd5` `.nd6` `.nd7` `.nd8` `.note6` `.rail3` `.read3` `.result5` `.sign8` `.stamp4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
