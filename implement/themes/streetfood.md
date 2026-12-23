# Street Market: implement

Read this while building a deck from `assets/templates/streetfood.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/streetfood/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/streetfood.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `scroll` first for `food` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme streetfood --engine scroll --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | sf-bleed | — | ของสดจากตลาด รสจัดจ้านจากเตา |
| 2 | sf-photo | — | สี่จานที่ลูกค้าสั่งบ่อย |
| 3 | — | — | ราคาเป็นกันเอง ทุกจานทำสด |
| 4 | — | — | เผ็ดแค่ไหน บอกได้ก่อนสั่ง |
| 5 | sf-photo | — | ไฟแรง แต่ไม่รีบ |
| 6 | night | — | สามซุ้มในซอย 7 |
| 7 | — | — | เลือกชุดตามจำนวนคน |
| 8 | sf-photo | — | มากับเพื่อน สั่งชุดเดียว |
| 9 | — | — | เปิดสามคืนต่อสัปดาห์ |
| 10 | sf-bleed | — | หิวแล้ว ทักมาเลย |

### Style-owned classes

`.night` `.sf-bleed` `.sf-body` `.sf-col` `.sf-cols` `.sf-contact` `.sf-facts` `.sf-figure` `.sf-foot` `.sf-item` `.sf-list` `.sf-no` `.sf-photo` `.sf-photo-bg` `.sf-price` `.sf-quote` `.sf-row` `.sf-rows` `.sf-sub` `.sf-table` `.sf-take`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
