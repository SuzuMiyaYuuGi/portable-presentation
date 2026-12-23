# fintechterminal: implement

Read this while building a deck from `assets/templates/fintechterminal.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/fintechterminal/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/fintechterminal.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `finance` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme fintechterminal --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | fq | — | ทบทวนไตรมาส 4/2569 ฝ่ายบริหารเงิน |
| 2 | fq | — | LOOP-30 ปิดเดือนที่ 48.20 |
| 3 | fq | — | ฝั่งซื้อหนากว่าฝั่งขาย 1.4 เท่า |
| 4 | fq | — | บัตรใบเดียว ผูกกับกระเป๋าเงินทันที |
| 5 | fq | — | เงินเข้า 2,280 ล้านบาท ไหลไปที่ไหน |
| 6 | fq | — | สองเรื่องอยู่ในช่องแดง |
| 7 | fq | — | ตารางค่าธรรมเนียม มีผล 1 มีนาคม 2570 |
| 8 | fq | — | ขออนุมัติสามเรื่อง |

### Style-owned classes

`.bl` `.dn` `.ft` `.fx-ax` `.fx-bal` `.fx-bars` `.fx-card` `.fx-cdl` `.fx-dot` `.fx-dp` `.fx-hm` `.fx-hz` `.fx-ob` `.fx-ph` `.fx-pts` `.fx-rl` `.fx-sk` `.fx-sl` `.fx-slip` `.fx-tabs` `.fx-tbl` `.fx-tk` `.fx-yax` `.lab` `.mono` `.up`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
