# screenprint: implement

Read this while building a deck from `assets/templates/screenprint.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/screenprint/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/screenprint.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme screenprint --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sp | — | ดนตรีกลางทุ่ง สองคืนเต็ม |
| 2 | sp | — | สิบสี่วง บนสามเวที |
| 3 | sp | — | สี่บล็อกสี บนกระดาษแผ่นเดียว |
| 4 | sp | — | คืนวันเสาร์ สามเวทีพร้อมกัน |
| 5 | sp | — | บัตรสามแบบ |
| 6 | sp | — | เดินจากประตู ถึงเวทีใหญ่ 12 นาที |
| 7 | sp | — | โต๊ะของที่ระลึก |
| 8 | sp | — | บัตรสองวัน 2,400 บาท |

### Style-owned classes

`.bn` `.c1-art` `.c1-band` `.c1-d` `.c1-name` `.cta` `.lg` `.lu` `.po` `.pr` `.prl` `.s1` `.s2` `.s3` `.sbot` `.sn` `.tg` `.tk` `.tk-m` `.tk-s`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
