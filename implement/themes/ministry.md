# Ministry Briefing: implement

Read this while building a deck from `assets/templates/ministry.html`. Follow [../README.md](../README.md). The look itself is described in [DESIGN.md](../../design/themes/ministry/DESIGN.md).

## Template notes

- **Fixed frame (by design):** every content slide keeps the same frame (kicker row and brand → headline → one context line → one content band → takeaway → source/page footer). Repeat its patterns freely and vary only light/dark fields and the band; the README rule "no silhouette more than twice in a row" does not apply. Frame mechanics are documented in [consulting.md](consulting.md).
- **Frame:** every slide is `.header` (`.kicker` + `.brand` with the emblem `.mark`) → `.content` (`h2`, `.mn-sub`, one `.mn-body`, optional `.mn-take`) → `.footer` (source left, `๐๓ / ๑๐` right). Keep this order and keep exactly one band per slide; the band fills down to the takeaway (`flex:1`). Replace `กระทรวงตัวอย่าง`, the section label, the kicker, and the footer source on every slide.
- **Light and dark:** add `night` to a `.slide` for the navy page. Alternate pages for rhythm; do not invent new layouts. The sample runs navy, ivory, ivory, navy, …
- **Band patterns:** `.mn-cols` (numbered hairline columns; add `.mn-time` for dated timeline columns, set `--n`), `.mn-stats` (big-number row), `.mn-rows` / `.mn-row` (ruled rows: number · title · description; `.mn-money` adds a `.mn-share` bar with `--w`), `.mn-table` inside `.table-scroll` (zebra table with a navy head), and `.mn-contact` (rows + QR) for the closing.
- **Emblem:** the header `.mark` and the cover `.mn-emblem` are neutral placeholders (`bank` icon in a gold ring). Put the agency's supplied mark there, or leave the icon. Never draw or download a Garuda, a royal emblem, or a ministry seal.
- **Thai digits:** write every figure, date, docket, and page number in Thai digits (`๑.๑`, `พ.ศ. ๒๕๗๐`, `๐๓ / ๑๐`) so one deck never mixes numeral systems.
- **Decision slide:** slide ๙ is ruled rows ending with the takeaway `จึงเรียนมาเพื่อโปรดพิจารณา`. Keep the proposal status in the footer (`รอการพิจารณา`); never turn it into an approval.
- **Region tabs with photo:** slide ๖ (`.mn-photo`) keeps the three `.mn-figure.mn-figN` as direct children of the slide; CSS `:has(#mn-tN[aria-selected=true])` shows the matching photo. When you add or rename tabs, keep the ids `mn-tN` / `mn-pN` / `mn-figN` in step. Do not move the figures into the panels (an animated ancestor would trap their absolute position).
- **Reading sizes:** body 18px, table cells 17.5px, headline 42px. If copy does not fit, cut it or split the slide; do not shrink type.
- **Palette:** there are no curated alternates. A client palette must keep a dark navy page and a light paper page with the same tokens; check the gold on ivory stays rule-only (2.9:1) and the table head (`--th-ink`) after `apply-brand.mjs`.
- **Phones:** below 720px the frame stacks; the photo panel becomes a 220px band above the header. The CSS ends with `html[data-style="ministry"][data-style="ministry"]` overrides that keep the kicker and footer visible over the engine safety layer; keep them.

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/ministry.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `proposal` first for `government` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme ministry --engine proposal --out <draft.html>
```

### Palette alternates

None curated. Use `--custom a1=#hex,a2=#hex,a3=#hex` or a client brand.

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | night mn-cover | — | แนวทางการขับเคลื่อน บริการภาครัฐดิจิทัล ระยะที่ ๒ |
| 2 | — | — | ระเบียบวาระการนำเสนอ |
| 3 | — | — | ความเป็นมาและข้อเท็จจริง |
| 4 | night | — | เบิกจ่ายสูงกว่าเป้าหมายไตรมาสที่ ๓ |
| 5 | — | — | ผลการดำเนินงานตามตัวชี้วัดระดับกระทรวง |
| 6 | mn-photo | — | ผลการให้บริการจำแนกตามภูมิภาค |
| 7 | night | — | แผนการดำเนินงานระยะที่ ๒ |
| 8 | — | — | งบประมาณ ๙๖.๕ ล้านบาท จำแนกตามแผนงาน |
| 9 | — | — | ข้อเสนอเพื่อพิจารณา |
| 10 | night | — | ขอขอบคุณ |

### Style-owned classes

`.mn-body` `.mn-code` `.mn-col` `.mn-cols` `.mn-contact` `.mn-cover` `.mn-emblem` `.mn-fig2` `.mn-fig3` `.mn-figure` `.mn-low` `.mn-money` `.mn-near` `.mn-no` `.mn-ok` `.mn-photo` `.mn-row` `.mn-rows` `.mn-share` `.mn-st` `.mn-stat` `.mn-stats` `.mn-sub` `.mn-table` `.mn-tabs` `.mn-take` `.mn-time` `.mn-unit` `.night`

### Interaction in the sample

tilt, lightbox, fragments
<!-- generated:end -->
