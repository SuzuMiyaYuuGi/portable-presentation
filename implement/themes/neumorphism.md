# neumorphism: implement

Read this while building a deck from `assets/templates/neumorphism.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/neumorphism/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/neumorphism.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `health` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme neumorphism --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nm | — | ห้องนอน ที่ดูแลตัวเองได้ |
| 2 | nm | — | ไม่ต้องลุก ไปปรับแอร์ |
| 3 | nm | — | เปิดห้า ปิดสาม ตามที่ครอบครัวเลือก |
| 4 | nm | — | คะแนนจาก ผู้ใช้ 40 บ้าน |
| 5 | nm | — | กินยาตรงเวลาน้อยลงช่วงเสาร์อาทิตย์ |
| 6 | nm | — | สี่จุดหยุด จากวันสำรวจถึงวันปล่อยมือ |
| 7 | nm | — | กดหนึ่งปุ่ม ได้หนึ่งคำตอบ |
| 8 | nm | — | นัดสาธิต ที่บ้าน |

### Style-owned classes

`.c1` `.c1r` `.c4` `.c5` `.c5b` `.c6` `.c8` `.fl` `.lv` `.nm-box` `.nm-btn` `.nm-day` `.nm-dial` `.nm-en` `.nm-facts` `.nm-gr` `.nm-in` `.nm-knob` `.nm-kp` `.nm-kt` `.nm-led` `.nm-now` `.nm-num` `.nm-panel` `.nm-s` `.nm-scale` `.nm-scr` `.nm-sl` `.nm-stop` `.nm-t` `.nm-tg` `.nm-th` `.nm-up` `.pc` `.pl` `.we`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
