# pulsemonitor: implement

Read this while building a deck from `assets/templates/pulsemonitor.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/pulsemonitor/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/pulsemonitor.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `health` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme pulsemonitor --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pm pm-1 | — | อ่านจังหวะ ก่อนเหตุจะเกิด |
| 2 | pm pm-2 | — | สี่สัญญาณหลัก บอกได้ก่อนวิกฤต |
| 3 | pm pm-3 | — | เร่งขึ้นอีกนิด เกิดอะไรขึ้น |
| 4 | pm pm-4 | — | หัวใจสี่ห้อง ทำงานเรียงจังหวะ |
| 5 | pm pm-5 | — | หนึ่งวัน ย่อเป็นเกลียวเดียว |
| 6 | pm pm-6 | — | จัดคิวก่อน คนที่เสี่ยงที่สุด |
| 7 | pm pm-7 | — | ฟื้นตัวไม่ใช่ เส้นตรงเสมอ |
| 8 | pm pm-8 | — | เมื่อคลื่นสงบลง ทุกการตัดสินใจจึงทันเวลา |

### Style-owned classes

`.c1` `.c2` `.c3` `.lab` `.pm-1` `.pm-2` `.pm-3` `.pm-4` `.pm-5` `.pm-6` `.pm-7` `.pm-a0` `.pm-a1` `.pm-big` `.pm-case` `.pm-ch` `.pm-check` `.pm-close` `.pm-console` `.pm-cover` `.pm-day` `.pm-hours` `.pm-k` `.pm-knob` `.pm-list` `.pm-mid` `.pm-next` `.pm-num` `.pm-rail` `.pm-readout` `.pm-say` `.pm-sheet` `.pm-strip` `.pm-sub` `.pm-title` `.pm-vital` `.pm-week` `.pm-why` `.r1` `.r2` `.r3` `.v1` `.v3` `.v4`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
