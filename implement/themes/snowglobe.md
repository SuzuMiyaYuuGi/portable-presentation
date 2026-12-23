# snowglobe: implement

Read this while building a deck from `assets/templates/snowglobe.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/snowglobe/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/snowglobe.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme snowglobe --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sg sg1 | — | ขยับแก้วเดียว ให้คืนนี้ เป็นของทุกคน |
| 2 | sg sg2 | — | หนึ่งชั้นวาง ห้าทางร่วมงาน |
| 3 | sg sg3 | — | เขย่าหนึ่งครั้ง ได้ข้อความกลับบ้าน |
| 4 | sg sg4 | — | เปิดฐานไม้ เห็นหัวใจของงาน |
| 5 | sg sg5 | — | แปดประตู แปดเรื่องรอเปิด |
| 6 | sg sg6 | — | ทุกเซนติเมตร คือน้ำใจที่ทับถม |
| 7 | sg sg7 | — | ขบวนสุดท้าย วนรอบลูกแก้ว |
| 8 | sg sg8 | — | หิมะหยุดตก แต่เรื่องเล่ายังต่อ |

### Style-owned classes

`.b1` `.b2` `.b3` `.b4` `.b5` `.bye` `.fa` `.fact` `.fb` `.fc` `.fund` `.intro` `.more` `.msg` `.sg-scene` `.sg-win` `.sg1` `.sg2` `.sg3` `.sg4` `.sg5` `.sg6` `.sg7` `.sg8` `.shake` `.tt` `.w1` `.w4` `.w5` `.w6` `.w7` `.w8` `.winbox`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
