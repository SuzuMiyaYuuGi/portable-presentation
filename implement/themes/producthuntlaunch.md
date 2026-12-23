# producthuntlaunch: implement

Read this while building a deck from `assets/templates/producthuntlaunch.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/producthuntlaunch/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/producthuntlaunch.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck` first for `product` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme producthuntlaunch --engine deck --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ph | — | เปิดตัววันนี้ |
| 2 | ph | — | เสียงจากคนที่ลองใช้ |
| 3 | ph | — | สามหน้าจอ ที่ใช้ทุกสิ้นเดือน |
| 4 | ph | — | แซงขึ้นที่หนึ่งก่อนเที่ยง |
| 5 | ph | — | สี่เวอร์ชันในแปดสัปดาห์ |
| 6 | ph | — | ผู้ใช้โหวตว่าเราจะทำอะไรต่อ |
| 7 | ph | tabs | ฟรีสำหรับห้องสามคน |
| 8 | ph | — | ปิดวันบนสุดของฟีด |

### Style-owned classes

`.av` `.bdg` `.ck` `.cl` `.cm` `.fd-h` `.gal` `.gc` `.hot` `.ic` `.kc` `.kt` `.lc` `.lk` `.mini` `.mk` `.nx` `.p3-t` `.p4-t` `.p5-t` `.p6-t` `.p8-t` `.pl2` `.pp` `.pz` `.rk` `.rl` `.rl-bar` `.rl-m` `.rl-n` `.rl-p` `.rl-s` `.rl-t` `.rl-v` `.rp` `.t-f` `.t-i` `.t-n` `.tags` `.th2` `.up` `.vote` `.vt` `.who`

### Interaction in the sample

tabs, tilt, lightbox, fragments
<!-- generated:end -->
