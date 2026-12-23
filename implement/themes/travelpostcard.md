# travelpostcard: implement

Read this while building a deck from `assets/templates/travelpostcard.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/travelpostcard/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/travelpostcard.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme travelpostcard --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | tp | stamp | สวัสดีจากภาคเหนือ |
| 2 | tp | stamp | ถึงเพื่อนร่วมทริปทุกคน |
| 3 | tp | stamp | สามภาพ ที่ต้องส่งกลับบ้าน |
| 4 | tp | stamp | ค่าใช้จ่ายต่อคน แปดดวงบนแผ่นเดียว |
| 5 | tp | stamp | หกป้าย หกวัน 690 กิโลเมตร |
| 6 | tp | stamp | ห้าด่านที่ต้อง ประทับให้ครบ |
| 7 | tp | stamp | เก็บกระเป๋า สำหรับเช้า 8 องศา |
| 8 | tp | stamp | ตอบรับแล้วส่งกลับมา |

### Style-owned classes

`.oct` `.tp-addr` `.tp-back` `.tp-check` `.tp-cover` `.tp-cv-s` `.tp-cv-t` `.tp-data` `.tp-div` `.tp-en` `.tp-env` `.tp-from` `.tp-gone` `.tp-hand` `.tp-ink` `.tp-lay` `.tp-mrz` `.tp-msg` `.tp-num` `.tp-on` `.tp-pages` `.tp-paper` `.tp-pass` `.tp-pc` `.tp-ps` `.tp-sheet` `.tp-sign` `.tp-st` `.tp-stamps` `.tp-tag` `.tp-tags` `.tp-to` `.tp-total`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
