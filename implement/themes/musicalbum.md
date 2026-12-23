# musicalbum: implement

Read this while building a deck from `assets/templates/musicalbum.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/musicalbum/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/musicalbum.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `deck+presenter` first for `event` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme musicalbum --engine deck+presenter --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ma spin | — | น้ำขึ้นตอนตีสาม |
| 2 | ma | — | สองหน้า สิบเพลง |
| 3 | ma | — | น้ำขึ้นตอนตีสาม · 5:01 |
| 4 | ma spin | — | 281 ชั่วโมงในห้องอัด |
| 5 | ma | — | คนที่อยู่ ในห้องนั้น |
| 6 | ma | — | ทัวร์ห้าเมือง สายเดียวกัน |
| 7 | ma | — | สี่แนวที่ผสม อยู่ในแผ่นเดียว |
| 8 | ma spin | — | ฟังจนถึงร่องสุดท้าย |

### Style-owned classes

`.am` `.c1-d` `.c1-s` `.c1-t` `.cue` `.dn` `.g7-s` `.gd` `.gl` `.hk` `.lc` `.ln-s` `.m4-s` `.mxl` `.p2-n` `.p2-t` `.p3-t` `.p4-n` `.p4-t` `.p5-q` `.p5-t` `.p6-t` `.p7-t` `.p8-o` `.p8-t` `.rec` `.ro` `.sd` `.spin` `.sy` `.t2-s` `.t6-s` `.up` `.w3-s` `.wf`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
