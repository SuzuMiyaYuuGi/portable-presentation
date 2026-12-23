# balloonfest: implement

Read this while building a deck from `assets/templates/balloonfest.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/balloonfest/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/balloonfest.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `travel` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme balloonfest --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bf bf1 | — | ลอยเหนือ หมอกเช้า |
| 2 | bf bf2 | — | ห้าข้อก่อน ซองลอยขึ้น |
| 3 | bf bf3 | — | คันเร่งเตา พาขึ้นฟ้า |
| 4 | bf bf4 | — | หนึ่งซอง สิบสองสี |
| 5 | bf bf5 | — | ห้าจุดลง ในทุ่งเดียว |
| 6 | bf bf6 | — | อาทิตย์สูงขึ้น ทุ่งก็เปลี่ยน |
| 7 | bf bf7 | — | ห้าลูกสว่าง กลางคืน |
| 8 | bf bf8 | — | กลับบ้าน ตามลม |

### Style-owned classes

`.bf-cloud` `.bf-defs` `.bf-en` `.bf-fan-blades` `.bf-flame` `.bf-float` `.bf-halo` `.bf-paper` `.bf-scale` `.bf1-copy` `.bf1-facts` `.bf1-scene` `.bf2-checks` `.bf2-copy` `.bf2-scene` `.bf3-balloon` `.bf3-card` `.bf3-copy` `.bf3-hills` `.bf3-knob` `.bf3-layers` `.bf3-read` `.bf3-say` `.bf3-sky` `.bf3-stage` `.bf3-throttle` `.bf4-copy` `.bf4-pie` `.bf4-stats` `.bf5-list` `.bf5-map` `.bf5-panel` `.bf6-arc` `.bf6-copy` `.bf6-fleet` `.bf6-glow` `.bf6-hills` `.bf6-read` `.bf6-scene` `.bf6-sun` `.bf6-time` `.bf6-times` `.bf7` `.bf7-copy` `.bf7-label` `.bf7-scene` `.bf8-copy` `.bf8-scene` `.dark`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
