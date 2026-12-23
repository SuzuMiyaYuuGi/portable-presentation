# midcenturymodern: implement

Read this while building a deck from `assets/templates/midcenturymodern.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/midcenturymodern/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/midcenturymodern.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme midcenturymodern --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | mc | — | บ้านที่ทำจาก ไม้สักเก่า |
| 2 | mc | — | สี่ชิ้นในห้องนั่งเล่น |
| 3 | mc | — | สี่วัสดุ หนึ่งแกน |
| 4 | mc | — | โมบายที่ถ่วงด้วยคะแนน |
| 5 | mc | — | สามปี สามโคม |
| 6 | mc | — | แปดสี จากพัดเดียว |
| 7 | mc | — | หลังคาผีเสื้อ ห้าห้อง |
| 8 | mc | — | แวะมานั่ง ให้ครบทุกตัว |

### Style-owned classes

`.dr` `.mc-art` `.mc-c1` `.mc-c8` `.mc-cab` `.mc-mb` `.mc-note` `.mc-t` `.mc-yr`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
