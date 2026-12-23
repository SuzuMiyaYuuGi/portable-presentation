# artdeco: implement

Read this while building a deck from `assets/templates/artdeco.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/artdeco/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/artdeco.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `lifestyle` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme artdeco --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ad nofan | — | คืนเปิดม่าน จันทร์เพ็ญ |
| 2 | ad | — | หนึ่งคืน หกช่วงเวลา |
| 3 | ad | — | ห้าคืนแรก ตึกละหนึ่งคืน |
| 4 | ad nofan | — | 48 ล้านบาท |
| 5 | ad | — | สองมือ ห่างกัน 90 ปี |
| 6 | ad | — | ลิฟต์ตัวเดิม หยุดห้าชั้น |
| 7 | ad | — | ผังโถงใหญ่ 1,200 ที่นั่ง |
| 8 | ad | — | ขอเชิญร่วม คืนเปิดม่าน |

### Style-owned classes

`.ad-bulbs` `.ad-burst` `.ad-c1` `.ad-cap` `.ad-card` `.ad-dh` `.ad-dial` `.ad-fan` `.ad-fl` `.ad-fls` `.ad-hall` `.ad-hn` `.ad-hub` `.ad-k` `.ad-med` `.ad-mid` `.ad-nm` `.ad-portal` `.ad-prog` `.ad-rl` `.ad-rls` `.ad-sky` `.ad-stage` `.ad-td` `.ad-tl` `.ad-tv` `.ad-zs` `.rs`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
