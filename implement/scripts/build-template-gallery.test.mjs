// node --test scripts/build-template-gallery.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { test } from "node:test";

test("a new template is dated once, existing dates survive, newest comes first", async () => {
  const root = await mkdtemp(path.join(import.meta.dirname, ".gallery-test-"));
  try {
    const implement = path.join(root, "implement"), script = path.join(implement, "scripts", "build-template-gallery.mjs");
    await mkdir(path.dirname(script), { recursive: true });
    await mkdir(path.join(implement, "assets", "templates"), { recursive: true });
    await copyFile(path.join(import.meta.dirname, "build-template-gallery.mjs"), script);
    await copyFile(path.join(import.meta.dirname, "compose-deck.mjs"), path.join(path.dirname(script), "compose-deck.mjs"));
    await cp(path.join(import.meta.dirname, "..", "engines"), path.join(implement, "engines"), { recursive: true });
    const datesFile = path.join(implement, "template-dates.json");
    const old = { created: "2020-01-02", approx: true };
    await writeFile(datesFile, JSON.stringify({ old }));
    for (const id of ["old", "fresh"]) await writeFile(path.join(implement, "assets", "templates", `${id}.html`), `<title>${id}</title>`);
    const build = () => execFileSync(process.execPath, [script], { stdio: "pipe" });

    build();
    const dates = JSON.parse(await readFile(datesFile, "utf8"));
    assert.deepEqual(dates, { fresh: { created: new Date().toLocaleDateString("sv-SE") }, old });
    const page = await readFile(path.join(root, "Portable-Presentation-All-Templates.html"), "utf8");
    assert.match(page, /<option value="canvas">/);
    assert.match(page, /"newest":\["fresh","old"\]/);
    assert.match(page, /สร้าง 2 ม\.ค\. 2563 \(ประมาณ\)/);

    // a later rebuild keeps the first date
    dates.fresh.created = "2021-05-06";
    await writeFile(datesFile, JSON.stringify(dates));
    build();
    assert.deepEqual(JSON.parse(await readFile(datesFile, "utf8")), dates);

    // when dates cannot be saved, the page is not published
    const output = path.join(root, "Portable-Presentation-All-Templates.html");
    await rm(output);
    await writeFile(datesFile, JSON.stringify({ old }));
    await mkdir(`${datesFile}.tmp`);
    assert.throws(build);
    await assert.rejects(readFile(output), { code: "ENOENT" });

    // a lost ledger must stop the build, not date every template today
    await rm(datesFile);
    assert.throws(build);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});
