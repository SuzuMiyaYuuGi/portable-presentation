# Language typography

Set the document language to the language of the main presentation. Use `<html lang="th">` for Thai narration and `<html lang="en">` for English narration. Replace the entire sample title element with a clear, specific title. The font stack places a Latin Google Font first and a Thai Google Font second. Because the Latin face has no Thai glyphs, mixed text selects the correct face per script without duplicating components.

## Language markup

Use explicit language attributes for pronunciation, line breaking, and Thai-specific spacing:

```html
<h1>Build for <span lang="th">คนที่ลงมือทำจริง</span></h1>
<p lang="th">ระบบนี้ออกแบบสำหรับ <span lang="en">bilingual teams</span></p>
```

For Thai headings with display fonts, use `line-height: 1.34` or more. Tight Latin display values such as `0.94` often make Thai tone marks and vowel signs collide across lines.

- Let text in the primary language inherit the document language.
- Add `lang="th"` to a Thai block or inline span. Add `lang="en"` when English appears inside a Thai block.
- The engine marks unlabelled content blocks containing Thai as `lang="th"`; explicit author markup always wins.
- Check the language of accessible names too. The engine detects Thai in `alt`, `aria-label` and `title` after initializing controls. When adding custom controls later, set their language directly. Check labels in the rendered DOM with the final images and zoom controls in place.
- Do not put a Thai-capable font before the Latin family. That would consume English glyphs and erase the intended bilingual contrast.
- For a bilingual deck, read the spoken text to decide which language is primary. Mark language changes on the smallest meaningful block.

## Style pairings

| Style | English first | Thai fallback |
|---|---|---|
| Modern | Manrope | Prompt |
| Classic | Cormorant Garamond | Pridi |
| Fantasy | Alegreya | Mitr |
| Futuristic | Oxanium | Chakra Petch |
| Editorial | Lora | Prompt |
| Brutalist | Archivo | Mitr |
| Cartoon | Bangers | Mali |
| Anime | M PLUS Rounded 1c | Kodchasan |
| Retro | Righteous | Chonburi |
| Formal | Libre Franklin | Sarabun |
| Civic | Public Sans | Sarabun |
| Playful | Fredoka | Mali |
| Ancient | Marcellus | Noto Serif Thai |
| Heritage | Old Standard TT | Pridi |
| Deep Sea | Krona One | Prompt |
| Forest | Bree Serif | Mitr |
| Urban | Oswald | Prompt |
| Sky | Jost | Prompt |
| High-Tech | Exo 2 | Chakra Petch |
| Gradient Mist | Plus Jakarta Sans | Anuphan |
| Mega Type | Anton | Kanit |
| Blush Minimal | Bodoni Moda, Pinyon Script | Noto Serif Thai, Sarabun |
| Bold Geometric | Red Hat Display | IBM Plex Sans Thai |
| Acid Pop | Unbounded | Mitr |
| Bento Grid | Geist | Noto Sans Thai |

Prompt and Mitr anchor the core library. Other Thai families are deliberate style contracts: Sarabun for official clarity, Mali for hand-drawn warmth, Pridi/Noto Serif Thai for historical voice, Kodchasan for anime framing, Chonburi for retro display, Chakra Petch for technical geometry, Anuphan and IBM Plex Sans Thai for clean product and corporate voices, Kanit for condensed poster headlines, and Noto Sans Thai for neutral tile layouts. Mega Type and Acid Pop set body copy in their Thai family (Kanit, Mitr) because the Latin display face is too condensed or too wide for paragraphs. Blush Minimal uses Pinyon Script only for short Latin accents such as the header kicker and slide numbers.
