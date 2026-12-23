# victorianarchive: implement

Read this while building a deck from `assets/templates/victorianarchive.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/victorianarchive/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/victorianarchive.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme victorianarchive --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | va t1 | — | สมุดพรรณไม้ ของเอ็ดมันด์ เฮล |
| 2 | va t2 | — | บัตรทะเบียน |
| 3 | va t3 | — | บัญชีคณะสำรวจ ม.ค.–ก.พ. 1891 |
| 4 | va t4 | — | — |
| 5 | va t5 | — | เอกสารเดินทางสองสาย แล้วกลับมาพบกัน |
| 6 | va t6 | — | — |
| 7 | va t7 | — | จดหมายฉบับที่ 212 ฉบับสุดท้าย |
| 8 | va t8 | — | เปิดแฟ้มให้ชม 7 มีนาคม 2570 |

### Style-owned classes

`.acc` `.bal` `.car` `.car-t` `.dr` `.dr-h` `.env` `.env-a` `.fd` `.hand` `.ld` `.ld-c` `.ld-h` `.leg` `.lg` `.mp` `.pl` `.pv` `.pv-h` `.pvt` `.seal` `.sh` `.slip` `.t1` `.t2` `.t3` `.t4` `.t5` `.t6` `.t7` `.t8` `.tb` `.tot`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
