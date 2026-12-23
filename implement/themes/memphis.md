# memphis: implement

Read this while building a deck from `assets/templates/memphis.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/memphis/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/memphis.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme memphis --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mp | — | ปาร์ตี้ครบรอบ5ปีคืนต่อรูป |
| 2 | mp | — | ห้าปีที่ต่อกัน ขึ้นมาทีละชิ้น |
| 3 | mp | — | สมาชิกมาคลับ เพราะอะไร |
| 4 | mp | — | หนึ่งคืน ห้าจังหวะ |
| 5 | mp | — | ใครอยู่วงไหน |
| 6 | mp | — | ราคาของทุกชิ้นในห้อง |
| 7 | mp | — | หกเรื่องก่อนออกจากบ้าน |
| 8 | mp | — | เจอกันที่ คืนต่อรูป |

### Style-owned classes

`.bx` `.c1-p` `.c1-q` `.c2-p` `.dm` `.mp-chip` `.mp-hole` `.mp-stop` `.mp-tag` `.pc` `.pc1` `.pc2` `.pc3` `.pc4` `.pc5` `.t1` `.t2` `.t3` `.t4` `.t5` `.tk` `.tk-m` `.tk-row` `.tk-s` `.tl` `.tot` `.ts` `.vz`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
