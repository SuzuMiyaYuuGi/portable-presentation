# Consulting Proposal: implement

Read this while building a deck from `assets/templates/consulting.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/consulting/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide is `header` (`.kicker` + `.brand`) → `.content` (`h2`, `.cx-sub`, `.cx-body`, `.cx-take`) → `.footer`. Keep this order on every slide. The SKILL.md rule "no silhouette more than twice in a row" does not apply to this template; repeat patterns freely and alternate `night` slides for rhythm (about one in three).
- **Band patterns:** `.cx-cols` (numbered columns, set `--n`), `.cx-cols.cx-time` (timeline with `<small>` label above a big number), `.cx-stats` (big numbers with `.cx-unit`), `.cx-rows` / `.cx-row` (code · title · description; `.cx-pay` for percentage terms), `.cx-table` inside `.table-scroll` (3 columns; first column short), `.cx-photo` slide with a right `.cx-figure`, `.cx-list` items beside a photo.
- **Band fills the space:** `.cx-body` is `flex:1`; columns, rows and tables stretch to the takeaway. If the band overflows, cut copy or split the slide; do not reduce font sizes.
- **Takeaway:** one bold sentence per slide in `.cx-take`. Omit the element rather than leaving it empty.
- **Footer:** left span = source reference (TOR clause, report section, data source); right span = `NN / total`. Update the total on every slide when you add or remove slides.
- **Client logo:** `.mark.brand-initials` in each header is the logo slot `apply-brand.mjs` fills. The client name goes in `.brand-text strong`; the span is the section name.
- **Cover:** `.cx-cover` with `.cx-figure` (42%), kicker, `h1` (two short lines), `.cx-sub` with an `<em>` accent line, `.cx-who` (for whom) and `.cx-company` (presenter, date).
- **Palette:** use `apply-palette.mjs` or a client brand; all colours derive from `--a1/--a2/--a3/--bg0/--bg1/--ink/--muted`. Keep `--a3` dark enough for white text and `--a2` for rules only.
- **Phones:** the engine safety layer hides header kickers and paints footer spans on narrow screens; the template overrides both at the end of its css. Keep those overrides when you edit.

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/consulting.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `corporate` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme consulting --engine proposal --out <draft.html>
```

### Palette alternates

`navy-orange`, `graphite-coral`, `plum-gold` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | cx-cover | — | ยกระดับงานคลังสินค้า ด้วยข้อมูลจริง |
| 2 | cx-photo | — | คลังสินค้าต้องส่งของ ให้ตรงเวลาทุกวัน |
| 3 | — | — | ต่อยอดจากระบบและมาตรฐานเดิม |
| 4 | night | — | แผนงาน 12 เดือน แบ่งส่งมอบ 4 ระยะ |
| 5 | — | — | ภายใน 90 วันแรก ต้องรู้ว่าจะแก้อะไรก่อน |
| 6 | — | — | เป้าหมายที่วัดได้เมื่อจบโครงการ |
| 7 | night | — | หนึ่งคำสั่งซื้อ ผ่านสี่จุดตรวจ |
| 8 | — | — | ใครรับผิดชอบการตัดสินใจในแต่ละช่วง |
| 9 | — | — | การจ่ายค่าจ้าง 4 งวดตามผลงานที่ส่งมอบ |
| 10 | night cx-close | — | สามเรื่องที่ขอตกลงร่วมกันเมื่อเริ่มโครงการ |

### Style-owned classes

`.cx-body` `.cx-close` `.cx-code` `.cx-col` `.cx-cols` `.cx-company` `.cx-contact` `.cx-cover` `.cx-figure` `.cx-item` `.cx-list` `.cx-no` `.cx-pay` `.cx-photo` `.cx-row` `.cx-rows` `.cx-stat` `.cx-stats` `.cx-sub` `.cx-table` `.cx-take` `.cx-time` `.cx-unit` `.cx-who` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
