# typewriter: implement

Read this while building a deck from `assets/templates/typewriter.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/typewriter/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/typewriter.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme typewriter --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | tw tw1 | — | เรื่องที่ต้อง พิมพ์ซ้ำ |
| 2 | tw tw2 | — | หน้าแรก ยังไม่ใช่คำตอบ |
| 3 | tw tw3 | — | เคาะคีย์ ให้บทเปิดออก |
| 4 | tw tw4 | — | สามองก์ผูกด้วยด้ายสีแดง |
| 5 | tw tw5 | — | แถบคำ ยาวขึ้นทุกวัน |
| 6 | tw tw6 | — | บรรทัดที่ตัด ยังบอกอะไรเรา |
| 7 | tw tw7 | — | สี่ตรา สี่วันทางไปรษณีย์ |
| 8 | tw tw8 | — | จบ |

### Style-owned classes

`.carbon` `.n1` `.tw-act` `.tw-address` `.tw-caption` `.tw-chapter` `.tw-count` `.tw-dates` `.tw-draft-note` `.tw-final` `.tw-firstline` `.tw-key` `.tw-keys` `.tw-kicker` `.tw-note` `.tw-ribbon-copy` `.tw-ribbon-note` `.tw-scene` `.tw-title` `.tw-toggle` `.tw-version` `.tw2` `.tw3` `.tw4` `.tw5` `.tw6` `.tw7` `.v1`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
