# sportsbroadcast: implement

Read this while building a deck from `assets/templates/sportsbroadcast.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/sportsbroadcast/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/sportsbroadcast.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `sport` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme sportsbroadcast --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sb | — | ชลธารา เอฟซี พบ ภูผาแดง ซิตี้ |
| 2 | sb | — | สามประสานแนวหน้าเริ่มเกม |
| 3 | sb | — | ยิงมากในกรอบเขตโทษ เข้าสองจากสิบสี่ |
| 4 | sb navy | — | ภูมิ รัตนพงษ์ |
| 5 | sb navy | — | ครองบอลมากกว่า ยิงมากกว่า 5 ครั้ง |
| 6 | sb navy | — | ชลธาราเข้าชิงเป็นครั้งแรกในรอบ 9 ปี |
| 7 | sb navy | — | เสียประตูตอนโดนกด แต่ตอบได้ใน 17 นาที |
| 8 | sb | — | ตารางหลังจบนัดที่ 24 |

### Style-owned classes

`.bb` `.c1-n` `.c1-vs` `.c1-x` `.c2-p` `.c2-pl` `.c3-k` `.c3-sm` `.c3-st` `.c4-card` `.c4-ls` `.c4-rd` `.c5-row` `.c5-t` `.c6-br` `.c6-m` `.c7-e` `.c7-mo` `.c8-ft` `.c8-nx` `.c8-tb` `.gk` `.hot` `.lt` `.me` `.navy` `.pop` `.sb-tk`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
