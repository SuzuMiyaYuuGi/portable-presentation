# biotechlab: implement

Read this while building a deck from `assets/templates/biotechlab.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/biotechlab/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/biotechlab.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme biotechlab --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bl | — | หาจุลินทรีย์ ที่ย่อยเปลือกกุ้ง |
| 2 | bl | — | 96 หลุม เข้มห้าหลุม |
| 3 | bl | — | เอนไซม์สามตัว ตัดไคตินเป็นช่วง |
| 4 | bl | — | ยีนไคติเนส อยู่ในสี่ไอโซเลต |
| 5 | bl | — | แท่งสั้น ย้อมติดสีม่วง |
| 6 | bl | — | จาก 96 เหลือหนึ่ง ก่อนลงฟาร์มจริง |
| 7 | bl | — | B7 โตเร็วที่สุด ถึงจุดคงที่ใน 20 ชั่วโมง |
| 8 | bl | — | ฉลากสุดท้าย |

### Style-owned classes

`.bl-bar` `.bl-call` `.bl-en` `.bl-gc` `.bl-gel` `.bl-hits` `.bl-hx` `.bl-label` `.bl-led` `.bl-lg` `.bl-ln` `.bl-mic` `.bl-net` `.bl-nl` `.bl-ph` `.bl-plate` `.bl-r1` `.bl-rail` `.bl-scale` `.bl-tb` `.bl-tg` `.bl-tl`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
