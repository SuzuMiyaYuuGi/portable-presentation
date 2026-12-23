# banknote: implement

Read this while building a deck from `assets/templates/banknote.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/banknote/DESIGN.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/banknote.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `finance` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme banknote --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | bn bn1 | — | 2570 |
| 2 | bn bn2 | — | งบ 100 ล้าน แบ่งห้ากองทุน |
| 3 | bn bn3 | — | หกตัวเลข ซ่อนในลาย |
| 4 | bn bn4 | — | อ่านไม่ออก จนต้องส่อง |
| 5 | bn bn5 | — | ยอดสำรอง ไต่ขึ้นทุกเดือน |
| 6 | bn bn6 | — | ส่องแสงแล้ว เห็นลายน้ำ |
| 7 | bn bn7 | — | ตัดงบ 100 ล้าน เป็นแปดใบ |
| 8 | bn bn8 | — | NWF 2570 0417 0829 |

### Style-owned classes

`.bn1` `.bn2` `.bn3` `.bn4` `.bn5` `.bn6` `.bn7` `.bn8` `.bnEyebrow` `.bnFund` `.bnKnob` `.bnLead` `.bnLedger` `.bnMetric` `.bnMicro` `.bnPct` `.bnRail` `.bnScene` `.bnSerial` `.bnSerialNo` `.bnSideBox` `.bnSideCtrl` `.bnSideNote` `.bnSideNow` `.bnSum` `.bnT` `.bnTotal` `.bnUvBox` `.bnUvName` `.bnUvNote` `.bnUvVal` `.bnVal` `.bnYear`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
