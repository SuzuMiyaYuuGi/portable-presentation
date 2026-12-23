# pixelquest: implement

Read this while building a deck from `assets/templates/pixelquest.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/pixelquest/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/pixelquest.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme pixelquest --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pq pq1 | — | ป้อมคำตอบ |
| 2 | pq pq2 | — | ห้าด่าน หนึ่งเส้นทาง |
| 3 | pq pq3 | — | ทางเดินมี ห้าป้าย |
| 4 | pq pq4 | — | ข้อผิดพลาด ไม่ใช่ศัตรูสุดท้าย |
| 5 | pq pq5 | — | ซื้อเครื่องมือ ไม่ใช่คำตอบ |
| 6 | pq pq6 | — | ของหนึ่งชิ้น เปลี่ยนทางที่เห็น |
| 7 | pq pq7 | — | ทักษะไม่เรียงเป็นแถว มันแตกราก |
| 8 | pq pq8 | — | บันทึกไว้ที่ ป้อมคำตอบ |

### Style-owned classes

`.pad-label` `.pq` `.pq-detail` `.pq-dialog` `.pq-grid` `.pq-hp` `.pq-hud` `.pq-list` `.pq-note` `.pq-price` `.pq-prompt` `.pq-saved` `.pq-scene` `.pq-shop` `.pq-slot` `.pq1` `.pq2` `.pq3` `.pq4` `.pq5` `.pq6` `.pq7` `.pq8` `.saved` `.say` `.score` `.sys` `.up`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
