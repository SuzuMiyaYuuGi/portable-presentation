# dominochain: implement

Read this while building a deck from `assets/templates/dominochain.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/dominochain/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/dominochain.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `project` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme dominochain --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | dc dc1 | — | จุดหนึ่งล้ม ทั้งแผนพลิก |
| 2 | dc dc2 | — | หกข้อตกลง ต้องอยู่ครบ |
| 3 | dc dc3 | — | ไทล์ถัดไป หยุดได้ที่หนึ่งช่อง |
| 4 | dc dc4 | — | พอไทล์นอนลง แผนกางเป็นแผนที่ |
| 5 | dc dc5 | — | ต่างกันที่ ช่องกันชนเดียว |
| 6 | dc dc6 | — | ผลไม่โตทีละหนึ่ง มันคูณทีละ 1.5 |
| 7 | dc dc7 | — | ช่องว่างหนึ่งช่อง มีเจ้าของชัดเจน |
| 8 | dc dc8 | — | เหลือหนึ่งไทล์ ที่ต้องยืน |

### Style-owned classes

`.dc-en` `.dc-group` `.dc-hits` `.dc-keys` `.dc-kicker` `.dc-last` `.dc-mapnote` `.dc-measure` `.dc-note` `.dc-owner` `.dc-pick` `.dc-play` `.dc-race` `.dc-result` `.dc-scene` `.dc-sum` `.dc1` `.dc2` `.dc3` `.dc4` `.dc5` `.dc6` `.dc6-hit` `.dc7` `.dc8` `.h5` `.h6`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
