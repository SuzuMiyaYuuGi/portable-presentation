# Style routing

The complete catalog of all templates (government, travel, food, corporate, product, project, story and more), with fonts, grammar, register, and transition, is [style-index.md](style-index.md), generated from the style modules. The table below covers the original catalog styles and is kept as source data for that generator; the selection rules at the end apply to every template.

Choose a template from the audience's scene, the material being presented, and the intended response. A style is a complete grammar—type, composition, color, surface, icon weight, and motion—not a palette swap.

| Style | Use when | Google Font roles | Visual grammar | Avoid |
|---|---|---|---|---|
| Modern | The audience needs rapid clarity and confident decisions | Manrope EN · Prompt TH | asymmetric whitespace, hard alignment, cobalt fields, regular/bold icons | default three-card grids, decorative glass, gradient headlines |
| Classic | History, stewardship, authority, or ceremony matters | Cormorant Garamond EN · Pridi TH | centered proportions, ivory fields, oxblood and navy, engraved rules, thin/light icons | fake parchment, excessive gold, novelty crests |
| Fantasy | The story needs a world, journey, map, or chapter structure | Alegreya EN · Mitr TH | jewel colors, illuminated framing, layered maps, duotone/fill icons | generic purple glow, game UI chrome, unreadable display type |
| Futuristic | Systems, signals, technology, or future operations are the subject | Oxanium EN · Chakra Petch TH | telemetry grid, coordinate labels, carbon and cyan, light/regular icons | random neon, monospace body copy, glow around every object |
| Editorial | Evidence and narrative should feel authored and publishable | Lora EN · Prompt TH | variable columns, crop marks, ink red, captions, regular icons | dashboard cards, symmetrical feature grids, ornamental UI |
| Brutalist | The deck must provoke, rally, or feel like a live manifesto | Archivo EN · Mitr TH | extreme type scale, hard borders, primary ink, bold/fill icons | fake mess, inaccessible contrast, collisions that hide meaning |
| Cartoon | The subject needs western-comic energy and visual explanation | Bangers EN · Mali TH | halftone fields, speech bursts, thick ink outlines, offset shadows | generic childish stickers, soft pastel UI, borrowed characters |
| Anime | The narrative needs kinetic framing and anime-influenced drama | M PLUS Rounded 1c EN · Kodchasan TH | speed lines, diagonal cuts, sharp focus shifts, sparkle accents | copied characters, random Japanese text, cosplay chrome |
| Retro | Nostalgia, music, broadcast, or an earlier consumer era is central | Righteous EN · Chonburi TH | analog rings, scan lines, warm print colors, chunky receivers | sepia-only nostalgia, fake VHS noise everywhere |
| Formal | Authority must feel contemporary, restrained, and executive | Libre Franklin EN · Sarabun TH | strict centerline, navy field, measured rules, minimal motion | generic luxury black-gold, excessive seals, decorative gradients |
| Civic | Policy, government, compliance, or public service is the subject | Public Sans EN · Sarabun TH | docket grid, file stamps, navy/gold/red hierarchy, document rhythm | parody bureaucracy, fake official insignia, ornamental patriotism |
| Playful | Participation, learning, celebration, or warmth should lead | Fredoka EN · Mali TH | buoyant shapes, rotated modules, elastic reveals, saturated accents | toddler UI, rainbow on every object, purposeless confetti |
| Ancient | The story belongs to archaeology, civilizations, or mythic records | Marcellus EN · Noto Serif Thai TH | carved frames, mineral pigments, stone and papyrus surfaces | fake treasure maps, unreadable runes, muddy brown everywhere |
| Heritage | Age means continuity, archive, provenance, and stewardship | Old Standard TT EN · Pridi TH | ledger rules, catalog labels, restrained patina, archival objects | distressed texture as a filter, nostalgia without evidence |
| Deep Sea | The audience should feel depth, discovery, or marine mystery | Krona One EN · Prompt TH | abyss field, bioluminescent fish, caustic rings, rising reveals | generic blue gradients, aquarium clip-art, neon on every card |
| Forest | Ecology, natural systems, mystery, or a journey through nature leads | Bree Serif EN · Mitr TH | layered canopy silhouettes, moss fields, organic cuts, growth motion | leaf icons on every card, wellness beige, random green gradients |
| Urban | The subject lives in streets, mobility, architecture, or public culture | Oswald EN · Prompt TH | concrete grid, signage blocks, compressed type, hard lateral motion | generic graffiti fonts, faux grime, unreadable collisions |
| Sky | Openness, aviation, climate, optimism, or distance is the argument | Jost EN · Prompt TH | cloud masses, bird silhouettes, open centerline, buoyant pacing | pale-blue corporate default, cloud icons as card badges |
| High-Tech | Hardware, control systems, and advanced engineering need precision | Exo 2 EN · Chakra Petch TH | PCB traces, hardware cut corners, violet/teal control fields | green-terminal cosplay, monospace body copy, gratuitous glow |
| Gradient Mist | A startup, SaaS product, or launch should feel light, modern, and investable | Plus Jakarta Sans EN · Anuphan TH | white field, soft blurred color blobs in one corner, hairline white cards, generous whitespace, regular icons | glassmorphism, rainbow gradients, gradient text in headlines |
| Mega Type | A pitch, campaign, or portfolio must land one bold claim like a poster | Anton EN · Kanit TH | giant condensed uppercase headline, deep solid field, one contrasting accent, hairline corner meta, bold icons | long paragraphs, several accents, shrinking the headline to fit more copy |
| Blush Minimal | A proposal, lifestyle, wedding, or beauty brand needs quiet elegance | Bodoni Moda + Pinyon Script EN · Noto Serif Thai / Sarabun TH | pastel field, arch silhouette, thin frame line, wide-tracked serif caps, script accent on short Latin words, light icons | script on Thai or long text, glitter, heavy shadows |
| Bold Geometric | A company profile or corporate overview needs confident structure | Red Hat Display EN · IBM Plex Sans Thai TH | white field, large rotated squares in one strong color on the right edge, half-circle tab, left-ruled cards, bold icons | many colors, shapes behind the copy column, decorative clip-art |
| Acid Pop | Youth marketing, a creative agency, or an event wants loud Y2K energy | Unbounded EN · Mitr TH | chartreuse field, purple circles and orbit ring, rounded heavy type, pill shapes, black text, fill icons | low-contrast neon, purple under text, formal or financial audiences |
| Bento Grid | A product overview, dashboard, or feature summary has several parallel facts | Geist EN · Noto Sans Thai TH | neutral field, rounded tiles of mixed sizes, one tinted tile per slide, tile header bar, regular icons | equal-size card rows, borders and shadows on every tile, more than one tinted tile |
| Frontier Industrial | Industrial sci-fi, Endfield-inspired original worlds, field expeditions and operations | Outfit + Archivo Expanded + Space Mono EN · Noto Sans Thai TH | mission selector, original operator portraits, two map layouts, field gallery, signal receiver, five cuts and keyboard thumbnail navigation | game branding, lookalike characters, cursor trails, tilted green grids or persistent sidebars |

## Selection rules

- A named user preference wins.
- Brand constraints override the template palette, but retain the selected style's composition, type hierarchy, geometry, icon weight, and motion.
- Do not default to Modern merely because the request is ambiguous. Infer from occasion and audience; when genuinely tied, present two options with one-line consequences.
- Keep one visual world per deck. A section may change density or scale, but it does not switch templates.
- In grayscale, templates should remain distinguishable by silhouette, typography, geometry, and ornament.
- Preserve the selected Latin-first/Thai-second pairing and load only its declared weights from Google Fonts with `display=swap`. Prompt and Mitr are the default Thai voices; Pridi and Chakra Petch are deliberate style exceptions. System fallbacks keep the deck readable without a network connection, but exact art direction requires Google Fonts access.

## Composition rhythm

- Do not repeat the same slide silhouette more than twice in succession. Exception: fixed-frame templates (`consulting` and the templates whose `implement/themes/<id>.md` declares a fixed frame) repeat one frame on purpose and vary only light/dark fields and the content band.
- A dense analytical slide earns a quiet slide before or after it.
- Use full-bleed or oversized elements only where they carry the argument.
- Motion reveals hierarchy or change. Do not apply the identical entrance to every block merely because the engine supports it.
