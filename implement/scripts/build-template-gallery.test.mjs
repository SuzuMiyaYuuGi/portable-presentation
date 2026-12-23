// node --test scripts/build-template-gallery.test.mjs
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { copyFile, cp, mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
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
    await rm(`${datesFile}.tmp`, { recursive: true, force: true });

    // a failed output publish rolls the new date back
    await writeFile(path.join(implement, "assets", "templates", "broken.html"), "<title>broken</title>");
    await mkdir(output);
    const beforeFailedPublish = await readFile(datesFile, "utf8");
    assert.throws(build);
    assert.equal(await readFile(datesFile, "utf8"), beforeFailedPublish);

    // a lost ledger must stop the build, not date every template today
    await rm(output, { recursive: true });
    await rm(datesFile);
    assert.throws(build);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
});


test("the committed gallery and date ledger cover every template", async () => {
  const root = path.join(import.meta.dirname, "..", "..");
  const templateDir = path.join(root, "implement", "assets", "templates");
  const ids = (await readdir(templateDir)).filter((file) => file.endsWith(".html")).map((file) => file.slice(0, -5)).sort();
  const dates = Object.keys(JSON.parse(await readFile(path.join(root, "implement", "template-dates.json"), "utf8"))).sort();
  const gallery = await readFile(path.join(root, "Portable-Presentation-All-Templates.html"), "utf8");
  const galleryIds = [...gallery.matchAll(/data-id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(dates, ids);
  assert.deepEqual([...new Set(galleryIds)].sort(), ids);
  assert.match(gallery, new RegExp(`รวม ${ids.length} template`));

  const rebuild = await readFile(path.join(root, "implement", "scripts", "rebuild-templates.mjs"), "utf8");
  assert.ok(rebuild.indexOf('run("validate-templates.mjs")') < rebuild.indexOf('run("gen-theme-docs.mjs")'));
  assert.ok(rebuild.indexOf('run("gen-theme-docs.mjs")') < rebuild.indexOf('run("build-template-gallery.mjs")'));
});
