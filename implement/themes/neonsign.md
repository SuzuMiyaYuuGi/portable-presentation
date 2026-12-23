# neonsign: implement

Read this while building a deck from `assets/templates/neonsign.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/neonsign/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/neonsign.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme neonsign --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ns ns1 | — | ดึกดี |
| 2 | ns ns2 | — | เมนูสี่จาน ของคืนนี้ |
| 3 | ns ns3 | — | เปิดป้ายไหน ก็ได้ค่านั้น |
| 4 | ns ns4 | — | จากหลอดตรง สู่ตัวอักษร |
| 5 | ns ns5 | — | แปดชั่วโมง ใต้หลอดเดียว |
| 6 | ns ns6 | — | ป้ายเรียง ตามตรอก |
| 7 | ns ns7 | — | ตัวอักษรขาด หนึ่งจุด |
| 8 | ns ns8 | — | — |

### Style-owned classes

`.ns-hotspot` `.ns-kicker` `.ns-scene` `.ns1-copy` `.ns2-copy` `.ns2-item` `.ns3-copy` `.ns3-note` `.ns3-stats` `.ns3-sub` `.ns3-switch` `.ns3-switches` `.ns4-copy` `.ns4-stage` `.ns4-sub` `.ns5-copy` `.ns5-note` `.ns5-stats` `.ns5-sub` `.ns6-caption` `.ns6-copy` `.ns6-hotspots` `.ns6-sub` `.ns7-copy` `.ns7-repair` `.ns7-sub` `.ns8-caption` `.stat`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
