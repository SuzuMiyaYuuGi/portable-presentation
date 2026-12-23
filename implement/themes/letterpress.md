# letterpress: implement

Read this while building a deck from `assets/templates/letterpress.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/letterpress/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/letterpress.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme letterpress --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | lp | stamp | พิมพ์บทกวี เมล็ดฝน 500 เล่ม ด้วยมือทีละแผ่น |
| 2 | lp | stamp | ในถาดเดียว มีทั้งเล่ม |
| 3 | lp | stamp | บทที่ ๗ ฝนเดิอนหก1 |
| 4 | lp | stamp | หมึกแดงหนึ่งสี สิบระดับความเข้ม |
| 5 | lp | stamp | — |
| 6 | lp | stamp | หกชั้นของงานหนึ่งเล่ม |
| 7 | lp | stamp | ห้ากระดาษ ที่ทดลองกด |
| 8 | lp | stamp | COLOPHON |

### Style-owned classes

`.bed` `.case` `.colo` `.deb` `.er` `.il` `.il-h` `.il-n` `.orn` `.pf` `.pf-t` `.pile` `.pl-h` `.pn` `.rn` `.sh` `.sig5` `.tabs7` `.tb-h` `.tb-n` `.w-side`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
