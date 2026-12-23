#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));

function run(script, args = []) {
  const result = spawnSync(process.execPath, [path.join(here, script), ...args], { stdio: "inherit" });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

const only = process.argv.includes("--only") ? ["--only", process.argv[process.argv.indexOf("--only") + 1]] : [];
run("build-style-templates.mjs", only);
run("validate-templates.mjs");

// theme docs describe the built styles, so they are regenerated with every build (never stale)
run("gen-theme-docs.mjs");

// last, so the gallery only ever shows templates that passed validation; it also dates new ones
run("build-template-gallery.mjs");
