# auroraglass: implement

Read this while building a deck from `assets/templates/auroraglass.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/auroraglass/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/auroraglass.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `science` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme auroraglass --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | ag | — | ไปดูแสงเหนือ แบบนักวิทยาศาสตร์ |
| 2 | ag | — | สีบอกความสูง |
| 3 | ag | — | แสงเหนือมีแค่สามเส้นที่ต้องจำ |
| 4 | ag | — | คืนที่ 3 คือคืนที่รอ |
| 5 | ag | — | หนึ่งคืนฟ้าเปิด ได้งานห้าชิ้น |
| 6 | ag | — | ยิ่งขึ้นเหนือ แสงยิ่งลอยสูง |
| 7 | ag | — | ของสำคัญอยู่ข้างหน้า ของเล็กอยู่ลึกเข้าไป |
| 8 | ag | — | คืนแรกที่อินาริ รออยู่ |

### Style-owned classes

`.ag-ax` `.ag-dome` `.ag-hr` `.ag-iso` `.ag-kp` `.ag-lat` `.ag-lens` `.ag-ll` `.ag-pill` `.ag-pk` `.ag-po` `.ag-pr` `.ag-sh` `.ag-sky` `.ag-sl` `.ag-slab` `.ag-sp` `.ag-wm` `.z0` `.z2`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
