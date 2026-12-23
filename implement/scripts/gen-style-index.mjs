#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { additionalStyles } from "./additional-style-catalog.mjs";
import { loadStyleModules } from "./style-modules.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const skill = path.resolve(here, "..");
const routingFile = path.join(skill, "..", "design", "references", "style-routing.md");
const defaultOutput = path.join(skill, "..", "design", "references", "style-index.md");

const CATEGORY_ORDER = [
  "government", "travel", "food", "corporate", "product", "project", "story",
  "culture", "education", "health", "finance", "lifestyle", "event", "nonprofit",
  "agriculture", "science", "sport",
];

const CATALOG_IDS = {
  Modern: "modern",
  Classic: "classic",
  Fantasy: "fantasy",
  Futuristic: "futuristic",
  Editorial: "editorial",
  Brutalist: "brutalist",
  Cartoon: "cartoon",
  Anime: "anime",
  Retro: "retro",
  Formal: "formal",
  Civic: "civic",
  Playful: "playful",
  Ancient: "ancient",
  Heritage: "heritage",
  "Deep Sea": "deepsea",
  Forest: "forest",
  Urban: "urban",
  Sky: "sky",
  "High-Tech": "hightech",
  "Gradient Mist": "mist",
  "Mega Type": "megatype",
  "Blush Minimal": "blush",
  "Bold Geometric": "geometric",
  "Acid Pop": "acid",
  "Bento Grid": "bento",
  "Frontier Industrial": "frontier",
};

const CATALOG_NAMES = {
  Modern: "Modern Studio",
  Classic: "Classic Archive",
  Fantasy: "Fantasy Codex",
  Futuristic: "Futuristic Signal Lab",
  Editorial: "Editorial Review",
  Brutalist: "Brutalist Manifesto",
  Cartoon: "Cartoon Pop",
  Anime: "Anime Frame",
  Retro: "Retro Broadcast",
  Formal: "Formal Protocol",
  Civic: "Civic Dossier",
  Playful: "Playful Parade",
  Ancient: "Ancient Relic",
  Heritage: "Heritage Ledger",
  "Deep Sea": "Deep Sea Observatory",
  Forest: "Forest Canopy",
  Urban: "Urban Grid",
  Sky: "Open Sky",
  "High-Tech": "High-Tech Control",
  "Gradient Mist": "Gradient Mist",
  "Mega Type": "Mega Type",
  "Blush Minimal": "Blush Minimal",
  "Bold Geometric": "Bold Geometric",
  "Acid Pop": "Acid Pop",
  "Bento Grid": "Bento Grid",
  "Frontier Industrial": "Frontier Industrial",
};

const CATALOG_CATEGORY = {
  modern: "corporate",
  classic: "culture",
  fantasy: "story",
  futuristic: "science",
  editorial: "story",
  brutalist: "event",
  cartoon: "education",
  anime: "story",
  retro: "event",
  formal: "corporate",
  civic: "government",
  playful: "education",
  ancient: "culture",
  heritage: "culture",
  deepsea: "science",
  forest: "agriculture",
  urban: "culture",
  sky: "travel",
  hightech: "science",
  mist: "product",
  megatype: "event",
  blush: "lifestyle",
  geometric: "corporate",
  acid: "event",
  bento: "product",
  frontier: "science",
};

const CATEGORY_ALIASES = {
  tech: "science",
  technology: "science",
  tourism: "travel",
  storytelling: "story",
  nonprofit: "nonprofit",
};

const CATEGORY_REGISTER = {
  government: "government",
  travel: "tourism",
  food: "food",
  corporate: "corporate",
  product: "product",
  project: "project",
  story: "storytelling",
  culture: "storytelling",
  education: "education",
  health: "corporate",
  finance: "corporate",
  lifestyle: "luxury",
  event: "sales",
  nonprofit: "community",
  agriculture: "community",
  science: "education",
  sport: "community",
};

function normalizeCategory(category) {
  return CATEGORY_ALIASES[category] ?? category;
}

function parseArgs(argv) {
  let out = defaultOutput;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--help" || arg === "-h") {
      console.log("usage: node scripts/gen-style-index.mjs [--out <file>]");
      process.exit(0);
    }
    if (arg === "--out") {
      const value = argv[++i];
      if (!value) throw new Error("--out requires a file path");
      out = path.resolve(value);
      continue;
    }
    throw new Error(`unknown option: ${arg}`);
  }
  return { out };
}

function parseMarkdownTable(markdown) {
  const lines = markdown.split(/\r?\n/);
  const headerIndex = lines.findIndex((line) =>
    /^\|\s*Style\s*\|\s*Use when\s*\|\s*Google Font roles\s*\|\s*Visual grammar\s*\|\s*Avoid\s*\|$/.test(line.trim()));
  if (headerIndex < 0) throw new Error("references/style-routing.md: routing table not found");
  const header = splitRow(lines[headerIndex]);
  const rows = [];
  for (let i = headerIndex + 1; i < lines.length; i++) {
    const line = lines[i].trim();
    if (!line.startsWith("|")) break;
    const cells = splitRow(line);
    if (cells.every((cell) => /^:?-{3,}:?$/.test(cell))) continue;
    if (cells.length !== header.length) throw new Error(`style-routing.md: malformed table row: ${line}`);
    rows.push(Object.fromEntries(header.map((key, index) => [key, cells[index]])));
  }
  return rows;
}

function splitRow(line) {
  return line.slice(1, -1).split("|").map((cell) => cell.trim());
}

function escapeCell(value) {
  return String(value ?? "—")
    .replace(/\r?\n/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\|/g, "\\|") || "—";
}

function compareName(a, b) {
  const left = `${a.name}\0${a.id}`.toLowerCase();
  const right = `${b.name}\0${b.id}`.toLowerCase();
  return left < right ? -1 : left > right ? 1 : 0;
}

function fontsFromUrl(url = "") {
  const families = Array.from(url.matchAll(/family=([^&:]+)/g), (match) => match[1].replace(/\+/g, " "));
  return families.length ? families.join(" · ") : "See template";
}

function makeCatalogStyle(row) {
  const id = CATALOG_IDS[row.Style];
  if (!id) throw new Error(`no template id mapping for catalog style “${row.Style}”`);
  const source = additionalStyles[id];
  const sourceRouting = source?.routing ?? {};
  const category = normalizeCategory(source?.category ?? CATALOG_CATEGORY[id]);
  if (!category) throw new Error(`no category mapping for catalog style “${row.Style}”`);
  return {
    id,
    name: source?.name ?? CATALOG_NAMES[row.Style] ?? row.Style,
    category,
    register: source?.register ?? CATEGORY_REGISTER[category],
    transition: source?.transition ?? "slide",
    routing: {
      useWhen: sourceRouting.useWhen ?? row["Use when"],
      fonts: sourceRouting.fonts ?? row["Google Font roles"],
      grammar: sourceRouting.grammar ?? row["Visual grammar"],
      avoid: sourceRouting.avoid ?? row["Avoid"],
    },
    source: "catalog",
  };
}

function makeFallbackCatalogStyle(id, style) {
  const category = style.category ?? "corporate";
  const routing = style.routing ?? {};
  return {
    id,
    name: style.name ?? id,
    category,
    register: style.register ?? CATEGORY_REGISTER[category] ?? "corporate",
    transition: style.transition ?? "slide",
    routing: {
      useWhen: routing.useWhen ?? "See template",
      fonts: routing.fonts ?? fontsFromUrl(style.fonts),
      grammar: routing.grammar ?? "See template",
      avoid: routing.avoid ?? "See template",
    },
    source: "catalog",
  };
}

function makeModuleStyle(style) {
  const category = normalizeCategory(style.category ?? "corporate");
  const routing = style.routing ?? {};
  return {
    id: style.id,
    name: style.name ?? style.id,
    category,
    register: style.register ?? CATEGORY_REGISTER[category] ?? "corporate",
    transition: style.transition ?? "slide",
    routing: {
      useWhen: routing.useWhen ?? "See template",
      fonts: routing.fonts ?? fontsFromUrl(style.fonts),
      grammar: routing.grammar ?? "See template",
      avoid: routing.avoid ?? "See template",
    },
    source: "module",
  };
}

function mergeExtendedStyle(base, style) {
  const category = normalizeCategory(style.category ?? base.category);
  return {
    ...base,
    name: style.name ?? base.name,
    category,
    register: style.register ?? base.register,
    transition: style.transition ?? base.transition,
    routing: { ...base.routing, ...(style.routing ?? {}) },
    source: "module",
  };
}

function buildMarkdown(styles) {
  const byCategory = new Map(CATEGORY_ORDER.map((category) => [category, []]));
  for (const style of styles) {
    if (!byCategory.has(style.category)) byCategory.set(style.category, []);
    byCategory.get(style.category).push(style);
  }
  const extraCategories = [...byCategory.keys()].filter((category) => !CATEGORY_ORDER.includes(category)).sort();
  const categories = [...CATEGORY_ORDER, ...extraCategories];

  const lines = [
    "# Style index",
    "",
    "Generated by `node scripts/gen-style-index.mjs`. Do not edit this file by hand.",
    "",
  ];
  for (const category of categories) {
    const entries = (byCategory.get(category) ?? []).sort(compareName);
    lines.push(`## ${category}`, "");
    if (!entries.length) {
      lines.push("_No styles yet._", "");
      continue;
    }
    lines.push("| Template | Best for | Fonts | Visual grammar | Register | Transition | Avoid |");
    lines.push("|---|---|---|---|---|---|---|");
    for (const style of entries) {
      const template = `${escapeCell(style.name)} (\`assets/templates/${style.id}.html\`)`;
      lines.push(`| ${template} | ${escapeCell(style.routing.useWhen)} | ${escapeCell(style.routing.fonts)} | ${escapeCell(style.routing.grammar)} | ${escapeCell(style.register)} | ${escapeCell(style.transition)} | ${escapeCell(style.routing.avoid)} |`);
    }
    lines.push("");
  }
  return { markdown: `${lines.join("\n").trimEnd()}\n`, categories, byCategory };
}

async function main() {
  const { out } = parseArgs(process.argv.slice(2));
  const routingMarkdown = await readFile(routingFile, "utf8");
  const rows = parseMarkdownTable(routingMarkdown);
  const styles = rows.map(makeCatalogStyle);
  const seen = new Set(styles.map((style) => style.id));

  for (const [id, style] of Object.entries(additionalStyles)) {
    if (seen.has(id)) continue;
    styles.push(makeFallbackCatalogStyle(id, style));
    seen.add(id);
  }

  for (const mod of await loadStyleModules()) {
    const index = styles.findIndex((style) => style.id === mod.id);
    if (mod.extends) {
      if (index < 0) throw new Error(`${mod.id}: extends an unknown catalog style`);
      styles[index] = mergeExtendedStyle(styles[index], mod);
    } else if (index >= 0) {
      throw new Error(`${mod.id}: style id already exists`);
    } else {
      styles.push(makeModuleStyle(mod));
      seen.add(mod.id);
    }
  }

  const { markdown, categories, byCategory } = buildMarkdown(styles);
  await writeFile(out, markdown, "utf8");
  console.log(`wrote ${out}`);
  console.log(`styles: ${styles.length}`);
  for (const category of categories) {
    console.log(`${category}: ${(byCategory.get(category) ?? []).length}`);
  }
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 2;
});
