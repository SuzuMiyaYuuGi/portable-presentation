# Layout catalog

Every template ships its own sample sequence, but all of them run on one engine, so any pattern below works in any template. The selected style restyles it with its own tokens, type, geometry, and motion. Pick patterns by what the slide must do, then vary the silhouette across the deck.

Before building, agree a **layout rhythm** with the user (see "Asking the user" at the end). Do not reuse one template's sample order for every deck.

## Slide shell

Every slide keeps the same shell so navigation, QA, and export work:

```html
<section class="slide">            <!-- add s-cover for a full-bleed photo slide -->
  <div class="header">
    <div class="brand"><div class="mark">01</div><div class="brand-text"><strong>Deck title</strong><span>Section</span></div></div>
    <div class="kicker"><b>Section</b> · Topic</div>
  </div>
  <div class="content …pattern classes…"> … </div>
  <div class="footer"><span>Footer label</span><span>02</span></div>
</section>
```

Reveal hooks: `data-animate` on blocks (auto-staggered), `data-words` on one headline per slide, `data-step="1|2|3"` for fragments that appear one per "next" key.

## Openers and dividers

| Pattern | Use for | Markup |
|---|---|---|
| Split hero | Title with one strong image or stat column | `.content.l-split` → copy `<div>` + `<figure class="media">` (`.l-split.rev` puts media left, `.l-split.wide` 60/40) |
| Cover | Travel, food, story, product: the photo is the message | section `.slide.s-cover` + first child `<div class="cover-media"><img …></div>`; `.slide.s-cover.center` centres the copy |
| Poster | One bold claim, campaign, chapter title | `.content.l-poster` with a short `h1` |
| Chapter | Storytelling and long reports: section break | `.content.l-chapter` → `<div class="chapter-no">02</div>` + title block |
| Agenda | Contents, meeting order, official agenda | `<ol class="agenda"><li><b>01</b><span>Title</span><small>Detail</small></li>…</ol>` |

## Evidence

| Pattern | Use for | Markup |
|---|---|---|
| Spotlight number | One number carries the slide | `.content.l-spotlight` → `<div class="spot-num"><span data-count="87">87</span><small>%</small></div>` + context |
| Stat grid | 3-4 parallel numbers | `.grid-4 > .card > .big-number[data-count] + .stat-label` |
| Bars | Ranking or comparison of 3-7 items | `.bars > .bar > label + .track > .fill[style="--w:64%"] + strong` |
| Rings | 2-3 percentages | `.rings > div > .ring[data-ring="72"] > span > b[data-count]` |
| Line chart | Trend over time | `<svg class="chart" viewBox="0 0 600 240"><path class="area" d="…"/><path class="line" pathLength="1" d="…"/></svg>` |
| KPI status | Government and project reporting | `.status` / `.status.warn` / `.status.bad` inside table cells or cards |
| Table | Exact figures, schedules, specs | `<table class="mini-table">` (4+ columns scroll sideways on phones) |
| Bento | Several unequal facts on one screen | `.bento > .card` with `.w2`, `.w3`, `.h2` spans |

## Structure and process

| Pattern | Use for | Markup |
|---|---|---|
| Flow | 3-5 sequential steps | `.flow > .flow-step > .pill + strong + span` |
| Timeline | History, milestones, roadmap | `<ol class="timeline"><li><time>2567</time><strong>…</strong><span>…</span></li></ol>`; `.timeline.vertical` for 5+ items |
| Itinerary | Travel days, event programme | `<ol class="itinerary"><li><span class="day">Day 1</span><h3>…</h3><p>…</p></li></ol>` |
| Compare | Before/after, option A/B | `.matrix > .era.old + .era.now` |
| Docket | Official briefing sections | `.docket > .dk > .dk-no(๑) + h3 + p`; finish with `.decision` and optional `.stamp` |
| Pricing | Packages, offers, budget options | `.pricing > .tier(.featured) > h3 + .price + ul` |
| Menu | Food, services, price lists | `<ul class="menu"><li><span class="dish">…</span><span class="dots"></span><span class="price">฿180</span><small>…</small></li></ul>` |

## Media and people

| Pattern | Use for | Markup |
|---|---|---|
| Media figure | Any photo | `<figure class="media" data-zoom><img src alt><figcaption class="credit">Photo: Name / Source</figcaption></figure>`; shapes `.wide .tall .square .arch .circle`; `.kb` adds a slow Ken Burns drift |
| Mosaic | Gallery of 3-5 photos | `.mosaic` (4 images), `.mosaic.m3`, `.mosaic.m5` |
| Team | Organisation, speakers, committee | `.team > figure.person > (.media or .avatar) + figcaption > strong + span` |
| Testimonial | Customer or citizen voice | `.testimonial > figure.media.circle + blockquote.quote` |
| Quote | One sentence that should land | `.quote` (add `data-words` for word reveal) |

## Interaction (opt-in, keyboard reachable)

Use at most one or two per deck where the audience gains something by exploring. Each one degrades to readable static content in print and on phones.

| Component | Use for | Markup |
|---|---|---|
| Hotspots | Map pins, product parts, floor plans | `<div class="hotspots"><img …><button class="hotspot" style="--x:32%;--y:40%" aria-controls="hs1">1</button><div class="hs-pop" id="hs1" style="--x:32%;--y:40%" hidden><h3>…</h3><p>…</p></div></div>` (`.hs-pop.left` opens leftwards). Also state the key facts in visible copy, because popovers stay closed in print. |
| Before/after | Renovation, product upgrade, policy impact | `<div class="ba" data-label="Before and after renovation"><img src=before><img src=after><span class="ba-label l">Before</span><span class="ba-label r">After</span></div>` |
| Flip cards | Quiz, myth/fact, front/back of a product | `<div class="flip card"><div class="flip-front">…</div><div class="flip-back">…</div></div>` |
| Tabs | Same slot, 2-4 alternatives (plans, regions, menus) | `.tabs > [role=tablist] > button[role=tab][aria-controls]` + `div[role=tabpanel][id]` (add `hidden` to all panels but the first) |
| Rail | More items than fit (products, places, dishes) | `.rail > .card…` horizontal snap scroll, drag with mouse |
| Tilt | One hero object (product, poster) | `data-tilt` (optional strength `data-tilt="12"`) |
| Lightbox | Detail photos | `data-zoom` on `.media` |
| Fragments | Build an argument point by point | `data-step="1"`, `data-step="2"` … |

## Emphasis

`mark.hl` highlighter sweep · `.stamp` approval stamp (official decks) · `.marquee` decorative moving band (`aria-hidden="true"`) · `.qr` slot for a real QR image.

## Transitions

A style sets one on `<html data-transition="…">`: `fade`, `slide`, `wipe`, `iris`, `rise`, `zoom`, `shutter`, `curtain`, `page`. Keep the style's choice; do not mix transitions inside one deck.

## Asking the user

Layout should follow the template and the occasion, not repeat across decks. When the layout is still open, ask once (with `AskUserQuestion` where available) before building:

1. **Layout rhythm**
   - *Image-led* — cover, split, mosaic, testimonial, few numbers (travel, food, product, story).
   - *Data-led* — spotlight, stat grid, bars, chart, table, bento (reports, investors, KPI).
   - *Story-led* — chapter dividers, cover photos, quote, timeline, one idea per slide (narrative, launch, CSR).
   - *Document-led* — agenda, docket, table, decision box, restrained motion (government, board, compliance).
   - *Template default* — follow the sample order of the chosen template.
2. **Interactivity** — none (projected talk), light (fragments + one component), or explorable (hotspots, tabs, before/after for a self-read deck).
3. **Images** — use supplied images only, search for licensed images (see [imagery.md](imagery.md)), or no photos.

If the user asked you to proceed without questions, pick from the occasion: government and board → document-led; sales, travel, food → image-led; reports → data-led; launches and narratives → story-led.

Rhythm rules: never repeat one silhouette more than twice in a row; follow a dense slide with a quiet one; one full-bleed cover per 4-6 slides is plenty.
