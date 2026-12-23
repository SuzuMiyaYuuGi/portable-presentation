#!/usr/bin/env node
// Run delivery checks against the exact optimized bytes. Keep the author's file
// untouched on error, including a failed download or a late mobile QA finding.
import { spawnSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { mkdir, mkdtemp, readFile, readdir, realpath, rename, stat, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { embedIcons } from "./embed-phosphor-icons.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));
const [file, output, ...extra] = process.argv.slice(2);
if (!file || !output || extra.length || !/\.html?$/i.test(file)) {
  console.error("Usage: node scripts/finalize-deck.mjs <working-deck.html> <qa-directory>");
  process.exit(2);
}
const input = await realpath(file);
const library = await realpath(path.join(here, "../assets/templates"));
if (input.startsWith(library + path.sep) || input === await realpath(path.join(here, "../template.html"))) {
  throw new Error("Copy the template to the project first. Library files are generated.");
}
const original = await readFile(input);
if (original.includes("<!-- presgen:engine -->")) throw new Error("This deck already has an engine on it. Finalize the plain deck, then run compose-deck.mjs --deck.");
if (/\bdata-sample-qr\b/.test(original.toString())) throw new Error("Replace the sample QR and link together or remove them.");
const dir = path.resolve(output);
await mkdir(dir, {recursive:true});
const report = await mkdtemp(path.join(dir, "run-"));
console.log("QA " + report);
const tmp = path.join(path.dirname(input), ".presgen-" + randomUUID() + ".html");
const digest = bytes => createHash("sha256").update(bytes).digest("hex");
const results = [];
async function run(name, script, args) {
  const job = spawnSync(process.execPath, [path.join(here,script+".mjs"), ...args], {
    encoding:"utf8", maxBuffer:16*1024*1024, windowsHide:true
  });
  if (job.error) throw job.error;
  const json = name === "performance";
  await writeFile(path.join(report, name + (json ? ".json" : ".log")), job.stdout + (json ? "" : job.stderr));
  if (job.stderr) process.stderr.write(job.stderr);
  if (job.status !== 0 || !json) process.stdout.write(job.stdout);
  if (job.status !== 0) throw new Error(name + " failed. See " + report);
  if (json) {
    const {PASS,WARN,FAIL} = JSON.parse(job.stdout);
    console.log("Performance", {PASS,WARN,FAIL});
    results.push({name,PASS,WARN,FAIL});
  } else results.push({name,exit:job.status});
}
try {
  const {html} = await embedIcons(original.toString(), input);
  if (/\bdata-phosphor-icon\s*=/.test(html)) throw new Error("Unresolved Phosphor icon");
  await writeFile(tmp, html, {flag:"wx", mode:(await stat(input)).mode});
  await run("copy", "check-copy", ["--delivery",tmp]);
  await run("optimize", "optimize-deck", [tmp]);
  await run("performance", "perf-deck", ["--json",tmp]);
  for (const [name,w,h] of [["desktop",1280,720],["phone",390,844],["narrow",360,800],["tablet",820,1180]]) {
    const shots = path.join(report,name);
    try {
      await run(name, "qa-deck", ["--strict","--width",String(w),"--height",String(h),"--shots",shots,tmp]);
    } finally {
      // Replace the private working-file prefix with a visible, meaningful slide name.
      const prefix = path.parse(tmp).name + "-";
      for (const entry of await readdir(shots).catch(()=>[])) {
        if (entry.startsWith(prefix)) await rename(path.join(shots,entry),path.join(shots,path.parse(input).name+"-"+entry.slice(prefix.length)));
      }
    }
  }
  if (!(await readFile(input)).equals(original)) throw new Error("Deck changed during QA. Rerun on the edited file.");
  const checked = await readFile(tmp);
  await rename(tmp,input);
  await writeFile(path.join(report,"result.json"),JSON.stringify({
    file:input, sha256:digest(checked), bytes:checked.length, results
  },null,2)+"\n");
  console.log("Verified " + input);
} finally {
  await unlink(tmp).catch(e=>{if(e.code!=="ENOENT")throw e});
}
