# japaneseminimal: implement

Read this while building a deck from `assets/templates/japaneseminimal.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/japaneseminimal/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/japaneseminimal.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme japaneseminimal --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | jm | — | ชาหนึ่งถ้วย ไม้หนึ่งชิ้น |
| 2 | jm | — | ผ่านผ้าสามผืน ก่อนเข้าห้อง |
| 3 | jm | — | สามก้อน สามงาน |
| 4 | jm | — | หกเสื่อ สี่เสาร์ |
| 5 | jm | — | ชาหนึ่งถ้วย ใช้ห้าขั้น |
| 6 | jm | — | — |
| 7 | jm | — | เดือยเลื่อนเข้า ไม่ใช้ตะปู |
| 8 | jm | — | — |

### Style-owned classes

`.c1` `.c1-foot` `.jm-addr` `.jm-cloth` `.jm-diag` `.jm-en` `.jm-enso` `.jm-garden` `.jm-ink` `.jm-joint` `.jm-lab` `.jm-line` `.jm-mat` `.jm-noren` `.jm-note` `.jm-poem` `.jm-seal` `.jm-step` `.jm-tatami` `.jm-third` `.jm-tt`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
