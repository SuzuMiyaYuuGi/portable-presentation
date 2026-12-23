#!/usr/bin/env node
// Cache an already verified, licensed photograph for reproducible offline builds.
// The style module retains the source URL, alt text, creator, licence and link.
import { createHash } from "node:crypto";
import { spawnSync } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const [url, input, size = "1440"] = process.argv.slice(2);
if (!url || !/^https?:\/\//i.test(url) || !input || !/^\d+$/.test(size) || +size < 320 || +size > 1920) {
  throw new Error("usage: node scripts/prepare-sample-photo.mjs <source-url> <verified-local-photo> [width 320..1920]");
}
const folder = new URL("../assets/photos/", import.meta.url);
const key = createHash("sha256").update(url.replaceAll("&amp;", "&")).digest("hex").slice(0,18);
const output = new URL(key + ".webp", folder);
await mkdir(folder, {recursive:true});
for (const width of new Set([+size, Math.min(+size,1100), Math.min(+size,900)])) {
  const result = spawnSync("magick", [input+"[0]", "-auto-orient", "-resize", width+"x1500>",
    "-colorspace", "sRGB", "-strip", "-quality", "80", "-define", "webp:method=4", "webp:-"],
    {maxBuffer: 16*1024*1024});
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr.toString());
  if (result.stdout.length > 350*1024) continue;
  if (result.stdout.toString("ascii",8,12) !== "WEBP") throw new Error("Expected a WebP image");
  await writeFile(output,result.stdout);
  console.log(fileURLToPath(output), result.stdout.length, "bytes");
  process.exit(0);
}
throw new Error("Select a smaller image or reduce the rendering width.");
