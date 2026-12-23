# kaiten: implement

Read this while building a deck from `assets/templates/kaiten.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/kaiten/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/kaiten.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme kaiten --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | kt kt-s1 | — | ครัวเล็ก บนสายพานเดียว |
| 2 | kt kt-s2 | — | ห้าสี ห้าราคา |
| 3 | kt kt-s3 | — | ขยับจาน กองสูงขึ้น |
| 4 | kt kt-s4 | — | ทูน่าหนึ่งตัว แบ่งหกส่วน |
| 5 | kt kt-s5 | — | สามอุณหภูมิ ก่อนถึงมือ |
| 6 | kt kt-s6 | — | ห้ากองจาน ห้าโต๊ะคืนนี้ |
| 7 | kt kt-s7 | — | ก่อนฟ้าสว่าง ทุกอย่างถึงร้าน |
| 8 | kt kt-s8 | — | จานสุดท้าย ออกจากสายพาน |

### Style-owned classes

`.c1` `.c2` `.c3` `.c4` `.c5` `.c6` `.kt-chef` `.kt-copy` `.kt-cut` `.kt-head` `.kt-label` `.kt-lead` `.kt-metric` `.kt-metrics` `.kt-platebtn` `.kt-plates` `.kt-price` `.kt-s1` `.kt-s2` `.kt-s3` `.kt-s4` `.kt-s5` `.kt-s6` `.kt-s7` `.kt-s8` `.kt-sheet` `.kt-table-read` `.kt-tables` `.kt-temp` `.kt-time` `.p1` `.p2` `.p3` `.p4` `.p5` `.t1` `.t2` `.t3`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
