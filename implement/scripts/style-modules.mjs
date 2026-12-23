// Loads per-style modules from scripts/styles/*.mjs. Each default-exports one style object:
// { id, name, category, register, transition, fonts, icons, css, slides, routing, ... } (see references/authoring-styles.md).
import { readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "styles");

// only: a Set of ids to load; other modules are skipped so one broken file cannot block a parallel build of another style.
export async function loadStyleModules(only = null) {
  let files = [];
  try { files = (await readdir(dir)).filter((f) => f.endsWith(".mjs") && !f.startsWith("_")).sort(); } catch { return []; }
  const mods = [];
  for (const f of files) {
    if (only && !only.has(path.basename(f, ".mjs"))) continue;
    const mod = (await import(pathToFileURL(path.join(dir, f)).href)).default;
    if (!mod?.id) throw new Error(`scripts/styles/${f}: default export needs an id`);
    if (mod.id !== path.basename(f, ".mjs")) throw new Error(`scripts/styles/${f}: id "${mod.id}" must match the file name`);
    mods.push(mod);
  }
  return mods;
}
