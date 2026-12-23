# neotokyo: implement

Read this while building a deck from `assets/templates/neotokyo.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/neotokyo/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/neotokyo.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `culture` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme neotokyo --engine canvas --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | nt | — | ไคโระ เดินกลางคืน |
| 2 | nt | — | ไม่ต้องขับรถ สามสายมาบรรจบกัน |
| 3 | nt | — | เที่ยวกลับออกทุก 6 นาที จนถึง 00:40 |
| 4 | nt | — | สิบสองปุ่ม ครบทุกอย่าง |
| 5 | nt | — | สี่ข้อบนทางม้าลาย |
| 6 | nt | — | ขึ้นลิฟต์ทีละชั้น |
| 7 | nt | — | สามทุ่มคนแน่นที่สุด |
| 8 | nt | — | KAIRO MART |

### Style-owned classes

`.blank` `.c1` `.c4` `.c6` `.c7` `.ctr` `.lift` `.ln` `.nt-bld` `.nt-board` `.nt-cl` `.nt-crowd` `.nt-en` `.nt-fl` `.nt-gl` `.nt-glow` `.nt-key` `.nt-map` `.nt-rc` `.nt-sign` `.nt-slot` `.nt-slots` `.nt-stn` `.nt-street` `.nt-umb` `.nt-vm` `.nt-wk` `.nt-x` `.nt-zebra` `.tot`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
