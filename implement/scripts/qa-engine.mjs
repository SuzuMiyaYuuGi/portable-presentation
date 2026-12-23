#!/usr/bin/env node
// Checks that an engine stages every slide of a deck: usage: node qa-engine.mjs [--quick] [--shots dir] deck.html...
// --quick checks 1280x720 and a phone; the default adds 1000x700 and 1920x1080.
// The copy and layout of each slide are the job of qa-deck.mjs; run that on the deck before the engine goes on.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { pathToFileURL } from "node:url";
import { openBrowser, sleep } from "./cdp.mjs";

const args = process.argv.slice(2), at = args.indexOf("--shots"), shots = at < 0 ? null : args.splice(at, 2)[1];
const quick = args.includes("--quick") && args.splice(args.indexOf("--quick"), 1).length > 0;
const { raw, tab: openTab, attach, errors, close } = await openBrowser("engine");
const tab = async (...at) => { const p = await openTab(...at, { ready: "typeof Presgen==='object'&&document.documentElement.dataset.fit==='done'" }), save = p.shot; p.shot = async (file) => shots && save(path.join(shots, file)); return p; };
let failed = 0;

if (shots) await mkdir(shots, { recursive: true });
try {
  for (const file of args) {
    const name = path.basename(file, ".html"), url = pathToFileURL(path.resolve(file)).href, problems = [];
    const check = (ok, what) => { if (!ok) problems.push(what); };
    errors.length = 0;
    const settle = (p) => p.until("(()=>{const k=JSON.stringify([...document.querySelectorAll('.slide.active')].map(s=>{const r=s.getBoundingClientRect();return[r.x|0,r.y|0,r.width|0]}));const same=k===window.__k;window.__k=k;return same&&!slides[cur].getAnimations().some(a=>a.playState==='running'&&a.effect.getComputedTiming().endTime<5000)&&!deck.getAnimations().some(a=>a.id==='cam'&&a.playState==='running')})()", 5000);
    for (const [w, h] of quick ? [[1280, 720]] : [[1280, 720], [1000, 700], [1920, 1080]]) {
      const p = await tab(url + (name.includes("kiosk") ? "?dwell=60" : ""), w, h), n = await p.ev("slides.length");
      const engine = await p.ev("document.documentElement.dataset.engine"), view = engine.split("+")[0];
      for (let i = 0; i < n; i++) {
        if (i) await p.key("ArrowRight");
        for (let k = 0; k < 12 && await p.ev("cur") < i; k++) await p.key("ArrowRight"); // fragments
        await sleep(120); await settle(p);
        const look = () => p.ev("(()=>{const r=slides[cur].getBoundingClientRect(),t=innerHeight-Presgen.room.bottom+1;return{cur,active:document.querySelectorAll('.slide.active').length,fits:r.left>=-1&&r.top>=-1&&r.right<=innerWidth+1&&r.bottom<=t,w:Math.round(r.width),ratio:r.width/r.height,scroll:document.documentElement.scrollWidth-innerWidth}})()");
        let s = await look(); for (let k = 0; !s.fits && k < 16; k++) { await sleep(250); s = await look(); } // a busy computer finishes the smooth scroll late
        check(s.cur === i && s.active === 1, `${w}: slide ${i + 1} not reached (at ${s.cur + 1}, ${s.active} active)`);
        check(s.fits, `${w}: slide ${i + 1} is cut off or behind the bar`);
        check(Math.abs(s.ratio - 16 / 9) < .01 && s.w > w * .5, `${w}: slide ${i + 1} is ${s.w}px wide`);
        check(s.scroll <= 0, `${w}: page scrolls sideways`);
        if (w === 1280 && (i === 0 || i === 2)) { await sleep(900); await p.shot(`${name}-${i + 1}.png`); }
      }
      await p.key("Home"); await sleep(200); await settle(p); check(await p.ev("cur") === 0, `${w}: Home`);
      await p.ev("location.hash='#3'"); await sleep(200); await settle(p); check(await p.ev("cur") === 2, `${w}: #3 deep link`);
      if (w === 1280) {
        if (view === "proposal") {
          await p.key("g"); check(await p.ev("document.querySelector('.pe-dlg').open"), "proposal: G opens the contents"); await sleep(200); await p.shot(`${name}-contents.png`);
          await p.ev("document.querySelectorAll('.pe-dlg .pe-list button')[1].click()"); check(await p.ev("cur===1&&!document.querySelector('.pe-dlg').open"), "proposal: contents opens a slide");
          let lit = false; for (let i = 0; i < n && !lit; i++) { await p.ev(`show(${i})`); await p.key("s"); lit = await p.ev("document.querySelectorAll('.pe-lit').length===1&&document.querySelectorAll('.pe-dim').length>0"); }
          check(lit || await p.ev("(async()=>{for(let i=0;i<slides.length;i++){show(i);await new Promise(r=>setTimeout(r,60));if(!document.querySelector('[aria-label^=เน้น]').disabled)return false}return true})()"), "proposal: S finds nothing to spotlight but its button is on"); await p.ev("document.documentElement.dataset.motion='light'"); await sleep(400); check(await p.ev("[...document.querySelectorAll('.pe-dim')].every(n=>getComputedStyle(n).opacity<.5)"), "proposal: the spotlight does not dim in light motion"); await p.shot(`${name}-spot.png`);
          await p.key("Escape"); check(await p.ev("!document.querySelector('.pe-lit')"), "proposal: Esc clears the spotlight");
        }
        if (view === "scroll") {
          await p.ev("document.documentElement.scrollTop=1e6"); check(await p.until(`cur===${n - 1}`, 8000), "scroll: scrolling does not move the current slide");
          await p.ev("document.querySelectorAll('.pe-side .pe-list button')[1].click()"); check(await p.until("cur===1&&slides[1].getBoundingClientRect().top>=0", 2500), "scroll: contents link");
          await p.ev("document.documentElement.scrollTop+=300"); await sleep(1500); await p.shot(`${name}-between.png`);
        }
        if (view === "canvas") {
          await p.key("g"); await sleep(800); check(await p.ev("slides.every(s=>{const r=s.getBoundingClientRect();return r.left>=0&&r.top>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})"), "canvas: the map does not show every slide"); await p.shot(`${name}-map.png`);
          const [x, y] = await p.ev("(()=>{const r=slides.at(-1).getBoundingClientRect();return[r.x+r.width/2,r.y+r.height/2]})()"); await p.click(x, y);
          check(await p.until(`cur===${n - 1}&&!document.body.classList.contains('pe-out')`, 2500), "canvas: click on the map does not open the slide");
        }
        if (engine.includes("kiosk")) {
          await p.click(5, 5); check(await p.ev("document.body.classList.contains('pe-touch')"), "kiosk: a touch does not show the controls"); await sleep(400); await p.shot(`${name}-touch.png`);
          const k = await tab(url + "?dwell=1", w, h); const from = await k.ev("cur"); check(await k.until(`cur!==${from}`, 6000), "kiosk: does not advance"); await k.close();
        }
        if (engine.includes("presenter")) {
          await p.ev("show(1)"); await p.key("p"); let t;
          for (let i = 0; i < 80 && !t; i++) { await sleep(100); t = (await raw("Target.getTargets")).targetInfos.find((x) => x.url.includes("role=presenter")); }
          check(t, "presenter: P does not open the window");
          if (t) {
            const v = await attach(t.targetId); await v.send("Emulation.setDeviceMetricsOverride", { width: 1180, height: 760, deviceScaleFactor: 1, mobile: false });
            check(await v.until("typeof Presgen==='object'&&cur===1"), "presenter: window does not follow the deck"); await sleep(1200); if (shots) await v.shot(path.join(shots, `${name}-speaker.png`));
            await v.key("ArrowRight"); await v.key("ArrowRight"); check(await p.until("cur>=2", 4000), "presenter: next does not drive the audience screen");
            await v.key("b"); check(await p.until("!document.querySelector('.pe-black').hidden", 3000), "presenter: black screen");
            await v.ev("location.reload()"); await sleep(600); check(await v.until("typeof Presgen==='object'&&document.querySelector('.pe-foot [aria-label^=จอดำ]')?.getAttribute('aria-pressed')==='true'", 6000), "presenter: a reloaded window forgets the black screen");
            await v.key("b"); await p.until("document.querySelector('.pe-black').hidden", 3000);
            await p.ev("location.reload()"); await sleep(600); await p.until("typeof Presgen==='object'&&cur>=0"); await sleep(2000); await p.ev("show(3)"); check(await v.until("cur===3", 5000), "presenter: window loses the deck after the deck reloads");
            await v.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: false }); await sleep(500); check(await v.ev("[...document.querySelectorAll('.pe-desk>:not(.pe-foot)')].every(e=>e.getBoundingClientRect().right<=innerWidth+1)"), "presenter: narrow window is cut off"); if (shots) await v.shot(path.join(shots, `${name}-speaker-narrow.png`)); await v.close();
          }
        }
        check(await p.ev("[...document.querySelectorAll('.pe-list button,.pe-bar button,.pe-map button')].filter(b=>b.offsetWidth).every(b=>b.offsetHeight>=44)"), "a control is lower than 44px");
        if (view === "proposal") { await p.ev("document.querySelector('.pe-bar button:last-child').focus()"); await p.key("g"); check(await p.ev("!document.querySelector('.pe-dlg').open"), "proposal: a letter key acts while a button has the focus"); await p.ev("document.activeElement.blur()"); }
        await p.ev("show(2)"); await sleep(700); await p.send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true }); await sleep(900); await p.send("Emulation.setDeviceMetricsOverride", { width: w, height: h, deviceScaleFactor: 1, mobile: false }); await sleep(1100);
        check(await p.ev("cur===2&&(r=>r.top>=-1&&r.bottom<=innerHeight+1&&r.left>=-1)(slides[2].getBoundingClientRect())"), `phone and back: slide 3 became ${await p.ev("cur+1")} or is out of view`);
        if (await p.ev("Presgen.langs.length>1")) {
          const before = await p.ev("(show(1),slideTitle(slides[1]))"); await p.ev("Presgen.setLang(Presgen.langs[1])"); await sleep(300); await settle(p);
          check(await p.ev("cur===1&&document.documentElement.lang===Presgen.langs[1]&&slides.length*2===document.querySelectorAll('.slide').length") && before !== await p.ev("slideTitle(slides[1])"), "language switch"); await sleep(500); check(await p.ev("slides.every(s=>{const c=s.querySelector('.content');return !c||c.scrollHeight<=c.clientHeight+4})"), "language switch: text is cut off until the window is resized"); await p.shot(`${name}-lang.png`);
        }
      }
      await p.close();
    }
    const m = await tab(url, 390, 844);
    check(await m.ev("document.documentElement.scrollWidth<=390"), "phone: page scrolls sideways");
    await m.ev("show(slides.length-1)"); check(await m.until("cur===slides.length-1&&Math.abs(slides[cur].getBoundingClientRect().top)<innerHeight/2", 4000), "phone: last slide not reached");
    await sleep(900); await m.shot(`${name}-phone.png`); await m.close();
    for (const e of new Set(errors)) problems.push(`exception: ${e.split("\n")[0]}`);
    console.log(`${problems.length ? "FAIL" : "PASS"} ${name}`); for (const x of new Set(problems)) console.log(`  - ${x}`);
    if (problems.length) failed++;
  }
} finally { await close(); }
process.exitCode = failed ? 1 : 0;
