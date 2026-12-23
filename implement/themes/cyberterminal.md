# cyberterminal: implement

Read this while building a deck from `assets/templates/cyberterminal.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/cyberterminal/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/cyberterminal.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `tech` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme cyberterminal --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ct | — | ค่ายดูแลระบบภาคค่ำ รุ่น 7 |
| 2 | ct | — | เครื่องเดียว รับ 32 คน |
| 3 | ct | — | สิบสองสัปดาห์ อยู่ในไฟล์เดียว |
| 4 | ct | — | หกสัปดาห์ แผนสำรองข้อมูลของทีมนกเปลี่ยนไปแบบนี้ |
| 5 | ct | — | ปัญหาไม่ได้อยู่ที่เครื่อง แต่อยู่ที่สาย wifi |
| 6 | ct | — | — |
| 7 | ct | — | งานจบค่าย ห้าทีม ห้าบริการจริง |
| 8 | ct | — | เปิดรับรุ่น 8 ถึง 28 กุมภาพันธ์ 2570 |

### Style-owned classes

`.ct-ax` `.ct-big` `.ct-blk` `.ct-c` `.ct-cmd` `.ct-cur` `.ct-df` `.ct-dist` `.ct-dl` `.ct-ed` `.ct-job` `.ct-la` `.ct-log` `.ct-m` `.ct-man` `.ct-ms` `.ct-ms2` `.ct-nd` `.ct-net` `.ct-p` `.ct-stat` `.ct-tb` `.ct-tree` `.ct-wm` `.del` `.ln` `.mk` `.mute` `.pa` `.pc` `.rh` `.sel` `.sy` `.wt`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
