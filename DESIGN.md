# Template library design contract

The library contains complete presentation worlds, not palette variants. Every style owns five coupled systems: bilingual typography, composition silhouette, material and ornament, Phosphor icon weight, and native motion.

## Durable rules

- Set the document language to the primary spoken language and label passages in the other language. Latin fonts lead the font stack, with Thai fonts next.
- `implement/template.html` owns the shared engine. The two style catalogs and `implement/scripts/styles/<id>.mjs` own visual contracts. Generated files under `implement/assets/templates/` are never edited directly.
- Illustration layers use inline Phosphor SVG and CSS only. They remain decorative, ignore pointer input, carry no duplicated meaning, and disappear on narrow mobile layouts.
- A style must remain recognizable in grayscale and with copy removed. Palette alone never qualifies a new style.
- Motion comes from the world's physical behavior: tuning, filing, growing, floating, surfacing, cutting, or locking. It must preserve reduced-motion behavior.
- Decorative density cannot reduce reading contrast, cover content, or create overflow at 1280×800, mobile, or print. `implement/scripts/qa-deck.mjs` enforces this; the shared safety layer in `build-style-templates.mjs` (`safetyCss`) is appended after every style so a style cannot undo it.

## v2 engine (2026-12)

- **Layouts are shared, silhouettes are not.** The engine carries a catalog of slide patterns (split, cover, poster, chapter, spotlight, agenda, timeline, itinerary, menu, docket, pricing, mosaic, team, bento, rail…; see `implement/references/layout-catalog.md`). Each style restyles them with its own tokens and ships its own sample sequence via `slides`, so two templates never present the same eight-slide order. Deck builders ask the user for a layout rhythm before composing.
- **Interaction is opt-in and degrades to static.** Hotspots, before/after, flip, tabs, rail, tilt, lightbox, and fragments are driven by markup. Each is keyboard reachable, never steals the navigation keys outside its own focus, shows its final readable state in print and on phones, and hides interaction-only states with `hidden`/`inert` so QA skips them.
- **The HUD appears only on a deliberate click or tap** on the slide (not on pointer movement, never on a slide change) and hides after a short idle. Moving the mouse only restores the cursor. Previous and Next also hide it. Keyboard focus reveals the focused control.
- **One canvas, two modes.** Landscape screens from 721px (and any screen from 1200px) show a 1280×720 stage scaled to fit (letterboxed); phones scroll in one column and portrait tablets retain two columns for comparisons and galleries. Styles use px or container units and the two mode queries, so layout never depends on the window size. Auto-fit re-runs on resize and is dropped while printing.
- **Performance is a contract.** On stage, inactive slides are `visibility:hidden` and their animations pause; soft glows use gradients instead of large `filter:blur`; pointer effects write once per animation frame; transitions run on transform, opacity, and clip-path. `implement/scripts/perf-deck.mjs` audits weight, expensive CSS, and frame times, and `implement/scripts/optimize-deck.mjs` makes delivered images local, right-sized WebP.
- **Voice is part of the style.** Every style declares a copy register (`presgen:register`), and `implement/scripts/check-copy.mjs` plus a read-through against `implement/references/copy-register.md` gate delivery.
- **Tooling decision (UX/UI catalog policy).** The UX/UI library catalog was considered. Motion (`motion`, recommended) and GSAP (`gsap`, recommended) would add 20-70 KB of inlined runtime per deck for effects that CSS keyframes, the Web Animations API, and clip-path cover; Native scroll-snap already covers rails and touch navigation. Embla (`embla-carousel`) would duplicate that behavior. Swiper (`swiper`, reserve) was also considered and is not bundled. Decks therefore stay native HTML/CSS/vanilla JS with Phosphor icons (`phosphor`, recommended), which keeps them single-file and usable offline with system font fallbacks; Google Fonts load when a network is available.
- **Motion on large surfaces.** Paired tests on five templates supported smaller native translate-and-fade entrances for Harvest, Playful and Public PR under the recorded host load. These results are directional and do not represent a quiet-machine benchmark. Keep the Playful pop for small elements only. Cabinet and Hightech retain their original motion because the alternatives showed no measurable gain. No extra runtime is needed. Keep image credits outside strongly rounded crops.
- **Official marks.** Government templates use an emblem placeholder. Never draw a Garuda, royal emblem, or ministry seal, and never imply approval that has not been given.

## Frontier Industrial / TERN-9

The white cover pairs the expedition identifier with an isolated industrial landmark, a yellow solar disc and a calibrated ring. Broad daylight and dusk views bracket the journey. Use a full-width timetable or table where comparison matters, large type for a deadline, a dial for a single percentage and a waveform for a voice. Operator profiles use original cast members designed for their jobs. Do not use lookalikes, borrowed logos, tilted grids, replacement cursors or permanent menu backplates.

The v2 template reuses the existing engine, native CSS animation and local Phosphor SVG. The catalog options `motion`, `embla-carousel` and `threejs` would duplicate the keyboard / swipe controller or add a rendering runtime for still scenes. The ten fictional illustrations are embedded WebP assets, separate from token-coloured edge art. They preserve material colours when the palette changes. The cover and vehicle read best with subjects on white. The other scenes use local contrast gradients. Each section owns its transition and its animated edge, so even very fast direction changes leave no overlay. Print, phones and reduced motion keep settled geometry.

Edit `implement/scripts/frontier-style.mjs`, `implement/scripts/frontier/` and `implement/assets/art/frontier/`. Run `node implement/scripts/rebuild-templates.mjs --only frontier`. Chromium needs a short path for its Unix socket on this NTFS mount. Use `PRESGEN_PROFILE_DIR=$HOME/.cache/presgen` for the transient profile and keep QA files on Shared.


### Interactive TERN-9 edition

The presenter can start with a region, character, mission or instrument. The audience can read the choice, see its result and return to another option without leaving the current page. The reference is a radio console on a polar expedition. Yellow indicates a selection, printed ticks mark a measurement and scene cuts follow the shape of the display. The ten original WebP assets, OFL font files and Phosphor 2.1.1 MIT icons are local. Considered native CSS, Motion and GSAP against the current catalog. Retained native keyframes and the existing tabs to keep slide identity, offline playback, print and reduced motion consistent. No extra runtime.

| Task | Input and state | Expected result |
| --- | --- | --- |
| Rehearse | Next, reverse or jump with the keyboard, touch or thumbnail index | One active slide and matching hash. Cuts terminate when interrupted. |
| Read a mission, area, profile, skill or log | Choose an item in its tab list | One selected item and one matching panel. Re-select any other item in place. |
| Inspect an instrument or decision | Open and dismiss a pin, turn a card, replay a scan | Reveal only the local information. Keep the global HUD hidden. |
| Read on a phone, print or reduce motion | Change display mode | Final values remain readable without waiting for a chapter transition. |

The hash remembers the page. Panels keep the selection during the current viewing session and reset on reload. The deck stores no personal data. Profiles and the separate skills example are independent templates. Use the master or the four JSON presets from the accompanying kit.

## Reading and motion controls

Native modal dialogs provide focus isolation and Escape dismissal. The reading view uses scalable text outside the transformed stage and includes hidden tab, card and hotspot details. This keeps controls available on phones, during keyboard use and with browser zoom. The motion switch stops looping decoration and autoplay without adding a runtime. The 360 px delivery check catches narrow captions and labels that can fit at 390 px.

## Logo and icon colors

Logos, initials, symbols and icon backgrounds use solid theme colors. Their shape, outline and foreground contrast carry the identity. Keep atmospheric shading on photography, charts and page backgrounds separate. The delivery audit checks computed CSS, pseudo-elements and SVG fills and strokes. Review bitmap artwork visually.

### Solid marks and motion on low-power devices

Keep symbols, speaker initials, pins and tab controls in solid colours for every state. The deck uses local Phosphor SVG, CSS transforms and native scrolling. These keep offline controls responsive without adding a rendering library. The Modern and Voyage entrances move a short distance, and Fantasy settles its artwork without animating a full-page blur. Check motion separately from concurrent screenshot capture. Test the actual hover, selected and reduced-motion states as well as static images.

## Gallery รวมทุก Template

`implement/scripts/build-template-gallery.mjs` ใช้ HTML/CSS ของเดิม ไม่เพิ่ม library เพราะเป็นแค่เมนูกับ iframe บนจอกว้างหน้าสูงเท่าจอและเมนูเลื่อนในตัวเอง มิฉะนั้นรายการ 156 แบบจะดันสไลด์ออกนอกจอ โค้ดที่ซ้ำกันเก็บชุดเดียว รูปใช้ไบต์เดิมและวางไว้หลังสคริปต์ ตัวสร้างจะหยุดถ้าเด็คที่ประกอบกลับไม่ตรงกับ template ทุกตัวอักษร

ปุ่ม "ใหม่สุดก่อน" สลับรายการระหว่างหมวดกับวันที่สร้าง ใช้ปุ่ม native กับ `aria-pressed` จึงไม่ต้องเพิ่ม library วันที่มาจาก `implement/template-dates.json` ป้าย "(ประมาณ)" คือวันที่ที่อ่านย้อนจากไฟล์

## Design and implement split (2026-12)

`design/` holds what a look is and why, `implement/` holds how a deck behaves. A theme supplies slides and CSS. An engine is one JavaScript file that stages them, so 4 views and 2 add-ons mix with every theme without a second set of templates.

- **Engine controls use the theme's own tokens and font.** A bar that looked the same on every deck would read as somebody else's player. Controls are at least 44 px and have Thai labels.
- **The core is untouched.** Engines run after it and use its slide functions, so templates did not have to be rebuilt, and the plain deck is still what copy and layout QA measures.
- **Catalog considered:** Motion, GSAP and Embla would add a runtime for camera moves that the Web Animations API, `translate`/`scale` and native scrolling already do. No dependency was added.
- **Captures follow the `design-capture` skill.** Measured values are generated, judgement is written by hand, and references are photographed from the source page and kept apart from our own drawings.
