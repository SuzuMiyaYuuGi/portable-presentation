# popupbook: implement

Read this while building a deck from `assets/templates/popupbook.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/popupbook/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/popupbook.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `education` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme popupbook --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | pb pb1 | — | นิทานที่ ลุกขึ้นได้ |
| 2 | pb pb2 | — | ปราสาทสามหอ สามเป้าหมาย |
| 3 | pb pb3 | — | เปิดหน้ากระดาษ ให้หอตั้งตรง |
| 4 | pb pb4 | — | แท็บกระดาษ พาวาฬโผล่พ้นน้ำ |
| 5 | pb pb5 | — | หมุนหน้าต่าง ดูหกฤดูในนิทาน |
| 6 | pb pb6 | — | ต้นไม้ต้นเดียว ซ่อนห้าประตู |
| 7 | pb pb7 | — | ถนนพับยาว ข้ามสองหน้า |
| 8 | pb pb8 | — | ปิดปกวันนี้ เปิดเรื่องใหม่พรุ่งนี้ |

### Style-owned classes

`.pb-angle3` `.pb-copy1` `.pb-cover1` `.pb-door` `.pb-doorFace` `.pb-doors6` `.pb-facts4` `.pb-goals2` `.pb-k` `.pb-knob` `.pb-lead2` `.pb-lead4` `.pb-lead7` `.pb-lead8` `.pb-note` `.pb-pull4` `.pb-rail3` `.pb-rl3` `.pb-say3` `.pb-say6` `.pb-scene` `.pb-season5` `.pb-seasonBtns` `.pb-slot` `.pb-stops7` `.pb-title2` `.pb-title3` `.pb-title4` `.pb-title5` `.pb-title6` `.pb-title7` `.pb-title8` `.pb-whaleSay` `.pb-wheel` `.pb1` `.s1` `.s2` `.s3` `.s4` `.s5`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
