#!/usr/bin/env node
// Writes design/themes/<id>/DESIGN.md: the measured blocks come from evidence/ (run capture-theme.mjs first), the prose around them is kept.
// usage: node gen-design-docs.mjs [id...] [--check]    --check fails when a template changed after its capture or a document is unfinished
import { readFile, readdir, writeFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const design = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), implement = path.join(design, "..", "implement");
const cell = (s) => String(s ?? "").replace(/\|/g, "\\|").replace(/\n/g, " ");
const table = (head, rows) => [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n");
const uniq = (a) => [...new Set(a)];
const code = (s) => `\`${s}\``;
const some = (a, n) => uniq(a).slice(0, n).map(code).join(" ") + (uniq(a).length > n ? ` +${uniq(a).length - n}` : "");
const top = (values, n) => { const m = new Map(); values.forEach((v) => m.set(v, (m.get(v) || 0) + 1)); return [...m].sort((a, b) => b[1] - a[1]).slice(0, n); };

function tokensOf(html, id) {
  const css = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n"), out = new Map();
  for (const m of css.matchAll(new RegExp(`html\\[data-style="${id}"\\]\\s*\\{([^}]*)\\}`, "g"))) for (const d of m[1].matchAll(/(--[\w-]+)\s*:\s*((?:"[^"]*"|'[^']*'|\([^)]*\)|[^;])+)/g)) out.set(d[1], d[2].trim());
  return out;
}

function blocks(m, watch, html, row, names) {
  const text = m.slides.flatMap((s) => s.text.map((t) => ({ ...t, slide: s.n }))), surface = m.slides.flatMap((s) => s.surface.map((t) => ({ ...t, slide: s.n })));
  const tokens = tokensOf(html, m.id), byValue = new Map();
  for (const [k, v] of tokens) { const h = v.toUpperCase().match(/^#[0-9A-F]{3}$|^#[0-9A-F]{6}$/)?.[0]; if (h) { const f = h.length === 4 ? "#" + [...h.slice(1)].map((c) => c + c).join("") : h; byValue.set(f, [...(byValue.get(f) ?? []), k]); } }
  const meta = (k) => html.match(new RegExp(`<meta name="presgen:${k}" content="([^"]*)"`))?.[1] ?? "";

  const colors = new Map(), touch = (h) => colors.get(h) ?? colors.set(h, { area: 0, chars: 0, fill: [], ink: [], line: [], low: null }).get(h);
  for (const s of surface) { if (s.bg) { const c = touch(s.bg); c.area += s.area; c.fill.push(s.sel); } for (const h of s.border.match(/#[0-9A-F]{6}(@[\d.]+)?/g) ?? []) touch(h).line.push(s.sel); }
  for (const t of text) if (t.fg) { const c = touch(t.fg); c.chars += t.chars; c.ink.push(t.sel); if (t.ratio && (!c.low || t.ratio < c.low.ratio)) c.low = t; }
  const weight = ([, c]) => c.area + c.chars / 12 + c.line.length;
  const colorRows = [...colors].sort((a, b) => weight(b) - weight(a)).slice(0, 18).map(([h, c]) => [code(h), byValue.get(h.split("@")[0])?.map(code).join(" ") ?? "", c.fill.length ? `${some(c.fill, 3)} (${Math.round(c.area / m.slides.length)}% of a slide)` : "", c.ink.length ? `${some(c.ink, 3)} (${c.chars} characters)` : "", some(c.line, 2), c.low ? `${c.low.ratio}:1 on ${code(c.low.bg)}` : ""]);

  const type = new Map(); for (const t of text) { const k = [t.family, t.size, t.weight, t.lh, t.ls, t.tt].join("|"); const g = type.get(k) ?? type.set(k, { t, chars: 0, sel: [], slides: [] }).get(k); g.chars += t.chars; g.sel.push(t.sel); g.slides.push(t.slide); }
  const typeRows = [...type.values()].sort((a, b) => b.t.size - a.t.size || b.chars - a.chars).filter((g, i, all) => i < 8 || g.chars > 40).slice(0, 22).map((g) => [`${g.t.size} px`, g.t.family, g.t.weight, g.t.lh ?? "normal", g.t.ls, g.t.tt === "none" ? "" : g.t.tt, some(g.sel, 3), g.t.sample]);

  const pads = m.slides.filter((s) => s.pad).map((s) => `${s.pad.left} / ${s.pad.top} / ${s.pad.right} / ${s.pad.bottom}`);
  const radii = top(surface.filter((s) => s.radius !== "0" && (s.bg || s.border || s.shadow)).map((s) => s.radius), 8), shadows = top(surface.filter((s) => s.shadow).map((s) => s.shadow), 6), borders = top(surface.filter((s) => s.border).map((s) => s.border.replace(/^(all|top|right|bottom|left) /, "$1 ")), 10), images = top(surface.filter((s) => s.image && !s.image.startsWith("url(")).map((s) => s.image), 6), clips = top(surface.filter((s) => s.clip).map((s) => s.clip), 5);
  const who = (key, v) => some(surface.filter((s) => (key === "border" ? s.border === v : s[key] === v)).map((s) => s.sel), 3);
  const materials = [...radii.map(([v, n]) => ["Radius", code(v), n, who("radius", v)]), ...borders.map(([v, n]) => ["Border", code(v), n, who("border", v)]), ...shadows.map(([v, n]) => ["Shadow", code(v), n, who("shadow", v)]), ...images.map(([v, n]) => ["Gradient", code(v), n, who("image", v)]), ...clips.map(([v, n]) => ["Cut shape", code(v), n, who("clip", v)])];

  const icons = new Map(); for (const i of html.matchAll(/data-icon="([\w-]+)" data-weight="(\w+)"/g)) icons.set(i[2], uniq([...(icons.get(i[2]) ?? []), i[1]]));
  const motion = new Map(), timed = new Set(watch.animations.filter((a) => typeof a.duration === "number").map((a) => a.name)); for (const a of watch.animations) { if (typeof a.duration === "string" && (timed.has(a.name) || /,/.test(a.duration))) continue; if (a.kind === "CSSTransition" && /slide/.test(a.target)) continue; if (/^(tw?|slideIn|opacity|visibility)$/.test(a.name) && /slide/.test(a.target)) continue; if (/#bar|#hud/.test(a.target)) continue; const k = [a.name, a.duration, a.easing, a.iterations].join("|"), g = motion.get(k) ?? motion.set(k, { a, delays: [], targets: [], n: 0 }).get(k); g.delays.push(a.delay); g.targets.push(a.target.replace(/\s*".*$/, "")); g.n += a.count; }
  const frames = (a) => { try { return JSON.parse(a.keyframes).map((f) => `${Math.round(f.offset * 100)}% ${Object.entries(f).filter(([k]) => k !== "offset" && k !== "easing" && k !== "composite").map(([k, v]) => `${k}: ${v}`).join("; ")}`).join(" → ").slice(0, 200); } catch { return ""; } };
  const motionRows = [...motion.values()].sort((a, b) => (b.a.kind === "CSSAnimation") - (a.a.kind === "CSSAnimation") || b.n - a.n).slice(0, 16).map(({ a, delays, targets }) => { const d = uniq(delays).sort((x, y) => x - y); return [code(a.name), a.iterations === null || a.iterations > 99 ? "loop" : a.kind === "CSSTransition" ? "transition" : "entrance", some(targets, 3), typeof a.duration === "number" ? `${a.duration} ms` : a.duration, code(a.easing), typeof d[0] === "number" ? (d.length > 1 ? `${d[0]}–${d.at(-1)} ms` : `${d[0]} ms`) : d.join(", "), code(frames(a))]; });

  const fontUrl = html.match(/https:\/\/fonts\.googleapis\.com\/css2\?[^"]+/)?.[0]?.replace(/&amp;/g, "&") ?? "";
  return {
    meta: table(["", ""], [["Mode", "Snapshot of our own template"], ["Source", `\`implement/assets/templates/${m.id}.html\` (${code(m.template)})`], ["Surfaces covered", `${m.slides.length} slides at 1280×720, the phone layout, ${m.details.length} component close-ups at 2×`], ["Captured", m.captured], ["Category / register", `${code(meta("category"))} / ${code(meta("register"))}`], ["Best for", row?.useWhen], ["Avoid", row?.avoid]]),
    gallery: m.slides.map((s, i) => `![${i + 1}. ${s.title}](screenshots/${String(s.n).padStart(2, "0")}-slide.webp)`).slice(0, 1).join("\n") + "\n\nAll slides: " + m.slides.map((s) => `[${s.n}. ${s.title.slice(0, 40)}](screenshots/${String(s.n).padStart(2, "0")}-slide.webp)`).join(" · ") + " · [phone](screenshots/mobile.webp)",
    color: "Lowest contrast is the weakest measured pair of that text colour on a solid fill. Text over photos, gradients or drawings is not measured.\n\n" + table(["Colour", "Token", "Fills", "Text", "Lines", "Lowest contrast"], colorRows),
    type: table(["Size", "Family (Latin / Thai)", "Weight", "Line height", "Tracking", "Case", "Used by", "Sample"], typeRows) + (fontUrl ? `\n\n\`\`\`html\n<link rel="stylesheet" href="${fontUrl}">\n\`\`\`` : ""),
    layout: `- Canvas: 1280×720 px.\n- Content insets, left / top / right / bottom: ${top(pads, 4).map(([v, n]) => `${code(v)} on ${n} slides`).join(", ")}.\n- Gaps used in grids and rows: ${top(m.slides.flatMap((s) => s.gaps), 9).map(([v, n]) => `${code(v + "px")} ×${n}`).join(", ") || "none"}.\n- Inner padding: ${top(surface.filter((s) => s.pad !== "0px" && (s.bg || s.border)).map((s) => s.pad), 7).map(([v, n]) => `${code(v)} ×${n}`).join(", ") || "none"}.`,
    materials: materials.length ? table(["Kind", "Value", "Uses", "Where"], materials) : "No radius, border, shadow, gradient or cut shape was found.",
    icons: icons.size ? [...icons].map(([w, set]) => `- Phosphor ${code(w)}: ${set.sort().join(", ")}`).join("\n") : "- No Phosphor icons in this template.",
    motion: `Slide change: ${code(html.match(/<html[^>]*data-transition="([^"]*)"/)?.[1] ?? "none")}. Evidence: [watch-entrances.json](evidence/watch-entrances.json).\n\n` + (motionRows.length ? table(["Name", "Kind", "What moves", "Duration", "Easing", "Delay", "Keyframes"], motionRows) : "No element motion was recorded."),
    tokens: "```css\n:root {\n" + [...tokens].map(([k, v]) => `  ${k}: ${v};`).join("\n") + "\n}\n```\n\nThe same block is in [tokens.css](tokens.css).",
    assets: (m.art.length ? table(["Drawing", "Slide", "Size", "What it shows"], m.art.map((a) => [`[${path.basename(a.file)}](${a.file})`, a.slide, `${a.w}×${a.h}`, (names[path.basename(a.file)] || a.label || "") + (a.text ? " (contains text)" : "")])) + "\n\nDrawings were made for this skill, so they can be reused. Paste a drawing that contains text inline: a browser does not load web fonts for an SVG inside `<img>`." : "No large inline drawing in this template.") + (m.photos.length ? "\n\n" + table(["Photo", "Slide", "Pixels", "What it shows", "Source and licence"], m.photos.map((p) => [p.file ? `[${path.basename(p.file)}](${p.file})` : "in the template", p.slide, `${p.w}×${p.h}`, p.alt, p.credit ? `[${p.creditText || p.credit}](${p.credit.replace(/\(/g, "%28").replace(/\)/g, "%29")})` : `${p.creditText || "see the slide"}${p.origin ? ` · [image file](${p.origin})` : ""}`])) + "\n\nKeep the credit visible when a photo is reused, and check the licence at the source." + (m.photos.some((p) => p.origin) ? " An `image file` link opens the picture itself: the photographer's page was not recorded, so find it on the named site before you reuse the photo." : "") : "") + (m.scenes?.length ? "\n\n" + table(["Background artwork", "Slide", "What it shows"], m.scenes.map((x) => [`[${path.basename(x.file)}](${x.file})`, x.slide, names[path.basename(x.file)] ?? ""])) : ""),
    css: tokens,
  };
}

const W = (s) => `<Write: ${s}>`;
const skeleton = (name) => `# ${name}: design capture

Read this to choose, adapt or reuse this look for slides, web pages, app screens, documents or graphics. It does not depend on the slide engine. Measured blocks are regenerated by \`design/scripts/gen-design-docs.mjs\`; everything else is written by hand.

<!-- measured:meta --><!-- /measured:meta -->

<!-- measured:gallery --><!-- /measured:gallery -->

## 1. Design intent

${W("one paragraph on the world, material, mood and audience")}

Principles:

${W("3 to 5 numbered, testable principles")}

Never:

${W("3 to 5 bullets")}

## 2. Signature details

${W("3 to 6 details, each a ### heading with look, layer table, motion, where it applies and a screenshot link")}

## 3. Color

${W("role table: role, token, value, use, never; then proportion and pairs that must not carry text")}

<!-- measured:color --><!-- /measured:color -->

## 4. Typography

${W("the job of each family, scale logic, Thai rules, how to map the sizes to UI")}

<!-- measured:type --><!-- /measured:type -->

## 5. Layout and spacing

${W("how a page is composed, alignment habits, density, use of empty space, what repeats and what changes")}

<!-- measured:layout --><!-- /measured:layout -->

## 6. Materials, light, and depth

${W("light model, depth rule, texture")}

<!-- measured:materials --><!-- /measured:materials -->

## 7. Iconography

${W("how icons are held, sized and coloured")}

<!-- measured:icons --><!-- /measured:icons -->

## 8. Imagery and illustration

${W("what the drawings and photos show, how they are built and cropped, how to make another one")}

## 9. Components

${W("for UI work: app shell and navigation, button, input, card, table, status, tabs, dialog, toast, empty and loading states, each with exact values and states, then a CSS sketch")}

## 10. Motion and interaction

${W("motion character, hover, press and focus behaviour, reduced motion")}

<!-- measured:motion --><!-- /measured:motion -->

## 11. Voice and content

${W("tone, labels, numbers, dates, Thai and English")}

## 12. Tokens (copy-paste)

<!-- measured:tokens --><!-- /measured:tokens -->

## 13. Asset manifest

<!-- measured:assets --><!-- /measured:assets -->

## 14. Capture notes

- Rebuild check: ${W("result of the rebuild by an agent that saw only this document")}
- Evidence: [measured.json](evidence/measured.json), [probe-template.json](evidence/probe-template.json), \`evidence/layers-*.json\`, [watch-entrances.json](evidence/watch-entrances.json).
- Confidence: measured blocks are \`exact\`. Section 9 is \`inferred\` where the template has no such component.

## 15. References

${W("2 or 3 real works this look learns from: title, maker, year, link, screenshot, what we take, what we leave")}
`;

const args = process.argv.slice(2), check = args.includes("--check"), ids = args.filter((a) => a !== "--check");
const rows = {}; for (const line of (await readFile(path.join(design, "references", "style-index.md"), "utf8")).split("\n")) { const id = line.match(/assets\/templates\/([\w-]+)\.html/)?.[1]; if (id) { const c = line.slice(1, -1).split(/(?<!\\)\|/).map((x) => x.trim()); rows[id] = { useWhen: c[1], avoid: c[6] }; } }
let bad = 0;
for (const id of ids.length ? ids : (await readdir(path.join(implement, "assets", "templates"))).filter((f) => f.endsWith(".html")).map((f) => f.slice(0, -5)).sort()) {
  const home = path.join(design, "themes", id), file = path.join(home, "DESIGN.md"), html = await readFile(path.join(implement, "assets", "templates", `${id}.html`), "utf8");
  const m = await readFile(path.join(home, "evidence", "measured.json"), "utf8").then(JSON.parse, () => null), old = await readFile(file, "utf8").catch(() => "");
  const complain = (why) => { bad++; console.error(`${id}: ${why}`); };
  if (!m) { complain("no capture: run capture-theme.mjs"); continue; }
  if (m.template !== createHash("sha256").update(html).digest("hex").slice(0, 16)) complain("the template changed after its capture: run capture-theme.mjs");
  const watch = JSON.parse(await readFile(path.join(home, "evidence", "watch-entrances.json"), "utf8")), b = blocks(m, watch, html, rows[id], await readFile(path.join(home, "asset-names.json"), "utf8").then(JSON.parse, () => ({})));
  const name = html.match(/<title[^>]*>(.*?)\s+—/)?.[1] ?? id;
  let doc = old.includes("<!-- measured:meta -->") ? old : skeleton(name);
  for (const [k, v] of Object.entries(b)) if (k !== "css") doc = doc.replace(new RegExp(`<!-- measured:${k} -->[\\s\\S]*?<!-- /measured:${k} -->`), () => `<!-- measured:${k} -->\n${v}\n<!-- /measured:${k} -->`);
  const css = `/* ${name}: tokens for any UI. Generated from implement/assets/templates/${id}.html */\n:root {\n${[...b.css].map(([k, v]) => `  ${k}: ${v};`).join("\n")}\n}\n`;
  if (check) { if (doc !== old) complain("DESIGN.md is stale"); const left = doc.match(/<Write: [^>]*>/g); if (left) complain(`${left.length} section(s) not written`); }
  else { await writeFile(file, doc); await writeFile(path.join(home, "tokens.css"), css); }
}
console.log(bad ? `${bad} problem(s)` : "all design documents are current"); process.exitCode = check && bad ? 1 : 0;
