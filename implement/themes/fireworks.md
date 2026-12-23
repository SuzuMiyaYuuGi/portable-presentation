# fireworks: implement

Read this while building a deck from `assets/templates/fireworks.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/fireworks/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/fireworks.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme fireworks --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | fw fw-1 | — | คืนพลุ ริมน้ำ |
| 2 | fw fw-2 | — | ห้าแบบ ห้าจังหวะบนฟ้า |
| 3 | fw fw-3 | — | หนึ่งนัด เห็นทั้งจังหวะและงบ |
| 4 | fw fw-4 | — | แกนเวลาสี่เรือ หนึ่งแปดนาที |
| 5 | fw fw-5 | — | ห้าจุด หนึ่งแนวสายตา |
| 6 | fw fw-6 | — | เว้นที่ให้ประกายร่วง |
| 7 | fw fw-7 | — | โลหะในเปลวไฟ หกสีที่มองเห็น |
| 8 | fw fw-8 | — | ประกายสุดท้าย ยังจำได้ |

### Style-owned classes

`.c0` `.c1` `.c2` `.c3` `.c4` `.c5` `.fw-1` `.fw-2` `.fw-4` `.fw-5` `.fw-6` `.fw-aim` `.fw-center` `.fw-close-title` `.fw-cover-title` `.fw-cv` `.fw-en` `.fw-kind` `.fw-metric` `.fw-pick` `.fw-safe-stats` `.fw-salt` `.fw-spotinfo` `.fw-spots` `.fw-title` `.fw-title-right` `.fw-total` `.fw-val` `.k0` `.k1` `.k2` `.k3` `.k4` `.m1` `.m2` `.sp0` `.sp1` `.sp2` `.sp3` `.sp4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
