# koreaneditorial: implement

Read this while building a deck from `assets/templates/koreaneditorial.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/koreaneditorial/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/koreaneditorial.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `story` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme koreaneditorial --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ke | — | ห้องอ่านหนังสือที่เปิดถึงตีสอง |
| 2 | ke | — | ถามบ่อยในแชต |
| 3 | ke | — | สมาชิกอยากได้อะไร |
| 4 | ke | — | หนึ่งคืน ของปาล์ม |
| 5 | ke | — | ขายดีเดือนสิงหาคม |
| 6 | ke | — | เมนู |
| 7 | ke | — | กันยายน 2570 |
| 8 | ke | — | — |

### Style-owned classes

`.c1` `.fri` `.hole` `.ke-b` `.ke-c8` `.ke-cal` `.ke-cap` `.ke-card` `.ke-chat` `.ke-cmp` `.ke-crop` `.ke-cup` `.ke-dd` `.ke-dh` `.ke-dot` `.ke-en` `.ke-leg` `.ke-menu` `.ke-n2` `.ke-note` `.ke-one` `.ke-p` `.ke-q` `.ke-rest` `.ke-rg` `.ke-side` `.ke-st` `.ke-stk` `.ke-tab` `.ke-toon` `.ke-who` `.me` `.ph` `.us`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
