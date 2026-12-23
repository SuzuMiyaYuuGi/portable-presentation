// Product Hunt Launch: the deck is a launch-day feed. A white app bar on top, one 680px content column
// centre-left, and a sticky right rail that follows the vote count through the day (09:00 → 23:59).
import { shellCss, slide } from "./_shell.mjs";
const id = "producthuntlaunch", S = `[data-style="${id}"]`;
const O = "#c2410c", OB = "#f97316", B = "#1d4ed8", T = "#0f766e", TB = "#14b8a6", BG = "#fff7ed", W = "#ffffff", INK = "#1e293b", MU = "#56657a", LN = "#ead8c4";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "ph " + cls, brand: "LAUNCH LOOP · ตัวอย่าง", section, foot: "วันเปิดตัวแอปหารลงตัว · อังคาร 9 มี.ค. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const f1 = (v) => v.toFixed(1);
const rail = (t, v, rank, note) => `<aside class="rl" data-animate><div class="rl-p"><span class="ic" aria-hidden="true">ห</span><div><b>หารลงตัว</b><small>แอปหารค่าใช้จ่ายของคนอยู่ห้องเดียวกัน</small></div></div>
<div class="rl-v"><b>${v.toLocaleString("en-US")}</b><span>โหวต · ที่ ${rank} ของวัน</span></div><div class="rl-bar" aria-hidden="true"><i style="width:${f1((v / 1486) * 100)}%"></i></div>
<p class="rl-t">อัปเดตเวลา ${t} น.</p>${spark(t)}<p class="rl-n">${note}</p><div class="rl-m"><span>ผู้สร้าง</span>${av("ภ", O)}${av("แ", B)}${av("ต", T)}<small>ออนไลน์ตอบคอมเมนต์</small></div></aside>`;
const spark = (t) => { const h = +t.split(":")[0] + (t.endsWith("59") ? 1 : 0), v = [0, 40, 120, 380, 720, 980, 1190, 1380, 1486]; const pts = v.map((y, i) => [i * 3, y]).filter(([x]) => x <= h); if (h % 3) pts.push([h, v[Math.floor(h / 3)] + ((v[Math.ceil(h / 3)] - v[Math.floor(h / 3)]) * (h % 3)) / 3]); const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${f1((x / 24) * 330)} ${f1(70 - (y / 1500) * 64)}`).join(""); const [lx, ly] = pts[pts.length - 1]; return `<svg class="rl-s" viewBox="0 0 330 74" aria-hidden="true"><path d="M0 70H330" stroke="${LN}"/><path d="${d}" fill="none" stroke="${OB}" stroke-width="3" stroke-linejoin="round"/><circle cx="${f1((lx / 24) * 330)}" cy="${f1(70 - (ly / 1500) * 64)}" r="5" fill="${O}"/></svg>`; };
const av = (ch, c) => `<span class="av" style="background:${c}" aria-hidden="true">${ch}</span>`;
// vote race, cumulative votes every 3 hours
const hrs = [0, 3, 6, 9, 12, 15, 18, 21, 24];
const race = [["หารลงตัว", [0, 40, 120, 380, 720, 980, 1190, 1380, 1486], OB, 5], ["แอปจดรายจ่ายตัวอย่าง", [0, 90, 260, 520, 690, 820, 930, 1010, 1060], B, 3], ["ปฏิทินห้องเช่าตัวอย่าง", [0, 60, 150, 300, 420, 520, 610, 680, 720], "#94a3b8", 3]];
const rx = (h) => 60 + (h / 24) * 560, ry = (v) => 330 - (v / 1500) * 300;
// phone screens for the gallery
const phone = (x, inner) => `<g transform="translate(${x} 0)"><rect width="200" height="400" rx="28" fill="${INK}"/><rect x="10" y="10" width="180" height="380" rx="20" fill="${W}"/><rect x="72" y="18" width="56" height="10" rx="5" fill="${INK}"/>${inner}</g>`;
const donut = (() => { const parts = [[0.45, OB], [0.35, B], [0.2, TB]]; let a = -Math.PI / 2; return parts.map(([p, c]) => { const a2 = a + p * Math.PI * 2, r = 46, cx = 100, cy = 120; const d = `M${f1(cx + r * Math.cos(a))} ${f1(cy + r * Math.sin(a))}A${r} ${r} 0 ${p > 0.5 ? 1 : 0} 1 ${f1(cx + r * Math.cos(a2))} ${f1(cy + r * Math.sin(a2))}`; a = a2; return `<path d="${d}" fill="none" stroke="${c}" stroke-width="20"/>`; }).join(""); })();

export default {
  id, name: "Product Hunt Launch", category: "product", register: "product", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&family=Sarabun:wght@400;600;700&display=swap",
  icons: [["rocket-launch", "fill"]],
  routing: {
    useWhen: "วันเปิดตัวแอปหรือซอฟต์แวร์ สรุปผลการเปิดตัว อัปเดตผลิตภัณฑ์ให้ชุมชนผู้ใช้",
    fonts: "Outfit EN · Sarabun TH",
    grammar: "หน้าฟีดของแอป แถบบนสีขาว คอลัมน์เนื้อหา 680px ค่อนซ้าย แถบขวาติดที่แสดงคะแนนโหวตตามเวลาของวัน คอมเมนต์ แกลเลอรีหน้าจอ บันทึกเวอร์ชัน คันบัน",
    avoid: "งานพิธีการ เอกสารราชการ และสไลด์ภาพเต็มจอ",
  },
  css: shellCss(id, { a1: O, a2: B, a3: T, bg0: BG, bg1: W, ink: INK, muted: MU, line: LN, soft: "#ffe4d0" },
    { display: '"Outfit","Sarabun",sans-serif', stage: 656, sans: '"Sarabun","Leelawadee UI",sans-serif' }) + String.raw`
${S} h1,${S} h2,${S} h3{font-family:"Sarabun",sans-serif;font-weight:700}
${S} h1{font-size:46px}${S} h2{font-size:34px}${S} h3{font-size:19px}
${S} p{font-size:17px}
${S} .en{font-family:"Outfit","Sarabun",sans-serif}
html${S}${S} .header{left:0;top:0;width:1280px;height:58px;padding:0 100px;background:${W};border-bottom:1px solid ${LN};display:flex;align-items:center}
${S} .header .mark{width:34px;height:34px;border-radius:10px;background:${O};color:#fff}
${S} .brand-text{display:flex;gap:18px;align-items:center}
${S} .brand-text strong{font:800 15px/1.3 "Outfit","Sarabun",sans-serif;letter-spacing:.04em}
${S} .brand-text span{font-size:15px;color:${O};font-weight:600;padding:4px 12px;border-radius:16px;background:#ffedd5}
html${S}${S} .footer{height:64px;right:80px;color:${MU}}
/* sticky rail */
${S} .rl{left:820px;top:82px;width:380px;padding:22px 24px;background:${W};border:1px solid ${LN};border-radius:16px}
${S} .rl-p{display:grid;grid-template-columns:52px 1fr;gap:14px;align-items:center}
${S} .ic{display:grid;place-items:center;width:52px;height:52px;border-radius:14px;background:${O};color:#fff;font:700 26px/1 "Sarabun",sans-serif}
${S} .rl-p b{font-size:19px}${S} .rl-p small{display:block;font-size:14px;color:${MU};line-height:1.45}
${S} .rl-v{margin-top:18px;display:flex;align-items:baseline;gap:10px}
${S} .rl-v b{font:800 40px/1.3 "Outfit","Sarabun",sans-serif;color:${O}}
${S} .rl-v span{font-size:15px;color:${MU}}
${S} .rl-bar{height:8px;border-radius:4px;background:#ffedd5}${S} .rl-bar i{display:block;height:100%;border-radius:4px;background:${OB}}
${S} .rl-t{margin-top:10px;font-size:14px;color:${MU}}
${S} .rl-s{display:block;width:100%;max-width:330px;height:74px;margin-top:12px;overflow:visible}
${S} .rl-m{display:flex;align-items:center;gap:6px;margin-top:14px;padding-top:12px;border-top:1px dashed ${LN};font-size:14px;color:${MU}}
${S} .rl-m small{font-size:14px;margin-left:4px}
${S} .rl-n{margin-top:12px;padding-top:12px;border-top:1px dashed ${LN};font-size:16px}
${S} .av{display:inline-grid;place-items:center;width:38px;height:38px;border-radius:50%;color:#fff;font:700 16px/1 "Sarabun",sans-serif;flex:none}
${S} .tag{display:inline-block;font:600 14px/1.4 "Outfit","Sarabun",sans-serif;padding:2px 10px;border-radius:12px;background:#f1f5f9;color:${INK}}
@keyframes phUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:phUp;animation-duration:.5s}
${S} .slide.active .vote[data-animate]{animation-name:phBump}
@keyframes phBump{0%{opacity:0;transform:scale(.7)}60%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:none;filter:none}}

/* 1 feed */
${S} .fd-h{left:100px;top:84px;width:680px;display:flex;justify-content:space-between;align-items:baseline}
${S} .fd-h p{font-size:16px;color:${MU}}
${S} .lc{left:100px;top:130px;width:680px;height:330px;padding:28px 30px;background:${W};border:2px solid ${OB};border-radius:18px;display:grid;grid-template-columns:96px 1fr 150px;gap:24px;box-shadow:0 12px 26px rgba(194,65,12,.12)}
${S} .lc .ic{width:96px;height:96px;border-radius:24px;font-size:48px}
${S} .lc .rk{font:800 15px/1.3 "Outfit","Sarabun",sans-serif;color:${O};letter-spacing:.08em}
${S} .lc h1{margin:2px 0 6px}
${S} .lc p{color:${MU}}
${S} .lc .tags{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap}
${S} .vote{display:grid;font-family:inherit;place-items:center;align-content:center;gap:2px;width:150px;height:240px;border-radius:18px;background:${O};color:#fff;border:0}
${S} .vote svg{width:54px;height:40px}
${S} .vote b{font:800 40px/1.3 "Outfit","Sarabun",sans-serif}
${S} .vote span{font-size:15px}
${S} .mini{left:100px;width:680px;height:78px;padding:0 24px;background:${W};border:1px solid ${LN};border-radius:14px;display:grid;grid-template-columns:30px 44px 1fr 90px;gap:14px;align-items:center;color:${MU}}
${S} .mini .ic{width:44px;height:44px;font-size:20px;background:#94a3b8}
${S} .mini em{font:800 17px "Outfit","Sarabun",sans-serif;font-style:normal}
${S} .mini b{color:${INK};font-size:17px}${S} .mini small{display:block;font-size:14px}
${S} .mini span:last-child{text-align:center;border:1px solid ${LN};border-radius:10px;padding:6px 0;font:600 16px "Outfit","Sarabun",sans-serif;color:${INK}}
/* 2 thread */
${S} .th{left:100px;top:76px;width:680px}
${S} .th h2{font-size:34px;margin-bottom:8px}
${S} .cm{display:grid;grid-template-columns:38px 1fr 54px;gap:6px 12px;padding:14px 0;border-top:1px solid ${LN}}
${S} .cm p{font-size:17px;line-height:1.5}
${S} .cm .who{font-size:14px;color:${MU}}${S} .cm .who b{color:${INK}}
${S} .cm .up{font:600 15px/1.3 "Outfit","Sarabun",sans-serif;text-align:center;border:1px solid ${LN};border-radius:10px;padding:4px 0;height:fit-content;background:${W}}
${S} .rp{grid-column:2/4;display:grid;grid-template-columns:32px 1fr;gap:10px;margin-top:4px;padding:8px 12px;border-left:3px solid ${OB};background:${W};border-radius:0 10px 10px 0}
${S} .rp .av{width:32px;height:32px;font-size:14px}
${S} .rp .mk{font:700 13px "Outfit","Sarabun",sans-serif;color:#fff;background:${O};border-radius:6px;padding:1px 6px;margin-left:6px}
/* 3 gallery */
${S} .gal{left:100px;top:76px;width:680px;height:400px}
${S} .gc{top:486px;width:210px;font-size:16px;color:${MU};line-height:1.45}
${S} .gc b{display:block;color:${INK}}
${S} .p3-t{left:100px;top:586px;width:680px}
/* 4 race */
${S} .p4-t{left:100px;top:82px;width:680px}
${S} .p4-t p{color:${MU};margin-top:4px}
${S} .rc{left:100px;top:186px;width:680px;height:380px;background:${W};border:1px solid ${LN};border-radius:16px}
${S} .rc text{font:400 14px "Outfit","Sarabun",sans-serif;fill:${MU}}
${S} .lk{left:100px;top:582px;width:680px;display:flex;gap:26px;font-size:16px}
${S} .lk i{display:inline-block;width:22px;height:5px;border-radius:3px;vertical-align:middle;margin-right:8px}
/* 5 changelog */
${S} .p5-t{left:100px;top:84px;width:680px}
${S} .cl{left:100px;top:148px;width:680px;list-style:none;margin:0;padding:0}
${S} .cl li{display:grid;grid-template-columns:96px 1fr;gap:18px;padding:20px 0;border-top:1px solid ${LN}}
${S} .cl .vt{font:800 17px/1.3 "Outfit","Sarabun",sans-serif;color:#fff;background:${INK};border-radius:8px;padding:5px 0;text-align:center;height:fit-content}
${S} .cl li:first-child .vt{background:${O}}
${S} .cl time{font-size:14px;color:${MU}}
${S} .cl p{font-size:17px;margin-top:6px}
${S} .cl .tag{margin-right:8px;font-size:13px}
${S} .t-n{background:#ffedd5;color:#9a3412}${S} .t-f{background:#dbeafe;color:#1e3a8a}${S} .t-i{background:#ccfbf1;color:#134e4a}
/* 6 kanban */
${S} .p6-t{left:100px;top:82px;width:680px}
${S} .kb{left:100px;top:146px;width:680px;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
${S} .kc{background:#fdebd8;border-radius:14px;padding:14px}
${S} .kc h3{font-size:17px;display:flex;justify-content:space-between;margin-bottom:10px}
${S} .kc h3 span{font:600 14px "Outfit","Sarabun",sans-serif;color:${MU}}
${S} .kt{background:${W};border:1px solid ${LN};border-radius:10px;padding:12px;margin-bottom:10px;font-size:16px;line-height:1.45}
${S} .kt small{display:flex;justify-content:space-between;margin-top:8px;font-size:14px;color:${MU}}
${S} .kt small b{color:${O};font-family:"Outfit","Sarabun",sans-serif}
${S} .kc.now{border-top:4px solid ${OB}}${S} .kc.nx{border-top:4px solid ${B}}${S} .kc.th2{border-top:4px solid ${TB}}
/* 7 pricing */
${S} .pz{left:100px;top:86px;width:680px}
${S} .pz [role=tablist]{display:inline-flex;padding:4px;border-radius:24px;background:#fdebd8;margin:16px 0 22px}
${S} .pz [role=tab]{font:600 16px "Sarabun",sans-serif;border:0;border-radius:20px;padding:8px 22px;background:none;color:${INK};cursor:pointer}
${S} .pz [role=tab][aria-selected=true]{background:${W};color:${O};box-shadow:0 2px 6px rgba(0,0,0,.08)}
${S} .pl2{display:grid;grid-template-columns:1fr 1fr;gap:16px}
${S} .pp{background:${W};border:1px solid ${LN};border-radius:16px;padding:22px}
${S} .pp.hot{border:2px solid ${OB}}
${S} .pp b{display:block;font:800 44px/1.3 "Outfit","Sarabun",sans-serif}
${S} .pp b small{font:400 16px "Sarabun",sans-serif;color:${MU}}
${S} .pp ul{margin:10px 0 0;padding-left:20px;font-size:16px}
${S} .pz .note{margin-top:16px;font-size:16px;color:${MU}}
/* 8 checklist */
${S} .bdg{left:110px;top:100px;width:240px;height:240px}
${S} .p8-t{left:380px;top:110px;width:400px}
${S} .p8-t p{color:${MU};margin-top:8px}
${S} .ck{left:100px;top:370px;width:680px;list-style:none;margin:0;padding:0}
${S} .ck li{display:grid;grid-template-columns:30px 1fr auto;gap:12px;align-items:center;padding:9px 0;border-top:1px solid ${LN};font-size:17px}
${S} .ck li::before{content:"";width:24px;height:24px;border-radius:7px;border:2px solid ${MU};background:${W}}
${S} .ck li.ok::before{border-color:${T};background:${T} url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12l4 4 8-9' fill='none' stroke='%23fff' stroke-width='3'/%3E%3C/svg%3E") center/18px no-repeat}
${S} .ck li span{font-size:14px;color:${MU}}

@media(max-width:720px){
  html${S}${S}${S} .header{padding:0 22px 14px}
  ${S} h1{font-size:34px}${S} h2{font-size:28px}
  ${S} .content>.rl{order:9;margin:12px 16px;padding:18px}
  ${S} .content>.lc{display:block;height:auto;margin:0 16px;padding:20px}
  ${S} .lc .ic{width:64px;height:64px;font-size:32px}
  ${S} .vote{width:100%;height:auto;padding:14px;margin-top:14px}
  ${S} .content>.mini{margin:8px 16px;grid-template-columns:24px 40px 1fr 70px;padding:10px 14px;height:auto}
  ${S} .fd-h{display:block}
  ${S} .gal{height:260px;padding:0 10px}
  ${S} .rc{height:240px;margin:0 16px;padding:0}
  ${S} .lk{flex-wrap:wrap;gap:8px 18px}
  ${S} .kb{display:block;height:auto}${S} .kc{margin-bottom:12px}
  ${S} .pl2{grid-template-columns:1fr}
  ${S} .bdg{height:200px;padding:0}
}
`,
  slides: [
    s(1, "", "ฟีดวันนี้", `
<div class="fd-h"><h2 class="en" style="font-size:22px">เปิดตัววันนี้</h2><p>อังคาร 9 มีนาคม 2570 · 214 ผลิตภัณฑ์</p></div>
<div class="lc" data-animate><span class="ic" aria-hidden="true">ห</span><div><span class="rk">ที่ 1 ของวัน</span><h1 data-words>หารลงตัว</h1><p>แยกค่าไฟ ค่าน้ำ ค่าเน็ต ให้คนอยู่ห้องเดียวกัน แล้วบอกว่าใครต้องโอนให้ใคร</p><div class="tags"><span class="tag">การเงินส่วนตัว</span><span class="tag">คนอยู่ร่วมห้อง</span><span class="tag">ฟรีสำหรับ 3 คน</span></div></div>
<button class="vote" type="button" data-animate aria-label="โหวต 1,486 คะแนน"><svg viewBox="0 0 54 40" aria-hidden="true"><path d="M27 2 52 38H2z" fill="#fff"/></svg><b>1,486</b><span>โหวต</span></button></div>
<div class="mini" style="top:484px" data-animate><em>2</em><span class="ic" aria-hidden="true">จ</span><div><b>แอปจดรายจ่ายตัวอย่าง</b><small>บันทึกรายจ่ายด้วยเสียง</small></div><span>1,060</span></div>
<div class="mini" style="top:574px" data-animate><em>3</em><span class="ic" aria-hidden="true">ป</span><div><b>ปฏิทินห้องเช่าตัวอย่าง</b><small>เตือนวันจ่ายค่าเช่า</small></div><span>720</span></div>
${rail("23:59", 1486, 1, "ปิดวันด้วยคอมเมนต์ 142 ข้อ ทีมตอบครบทุกข้อ")}`),
    s(2, "", "คอมเมนต์", `
<div class="th"><h2 data-words>เสียงจากคนที่ลองใช้</h2>
<div class="cm" data-animate>${av("ป", B)}<div><p class="who"><b>ปอนด์</b> · ผู้ใช้เบต้า ห้อง 1204</p><p>อยู่คอนโดกับเพื่อนสามคน ค่าไฟเคยเถียงกันทุกเดือน ตอนนี้แอปแบ่งตามมิเตอร์ให้เลย</p></div><span class="up">▲ 86</span>
<div class="rp">${av("ภ", O)}<p><b>ภูมิ</b><span class="mk">MAKER</span><br>ขอบคุณครับ เดือนหน้าถ่ายรูปบิลค่าไฟแล้วแอปอ่านยอดเองได้</p></div></div>
<div class="cm" data-animate>${av("ม", T)}<div><p class="who"><b>เมย์</b> · ฟรีแลนซ์</p><p>อยากหารไม่เท่ากัน คนที่ทำงานที่บ้านควรจ่ายค่าเน็ตมากกว่า</p></div><span class="up">▲ 54</span>
<div class="rp">${av("แ", O)}<p><b>แพรว</b><span class="mk">MAKER</span><br>เวอร์ชัน 1.2 ตั้งสัดส่วนเป็นเปอร์เซ็นต์ได้แล้วค่ะ</p></div></div>
<div class="cm" data-animate>${av("ก", "#7c3aed")}<div><p class="who"><b>กอล์ฟ</b> · นักศึกษา</p><p>49 บาทนี่คิดต่อห้องหรือต่อคน</p></div><span class="up">▲ 31</span>
<div class="rp">${av("ภ", O)}<p><b>ภูมิ</b><span class="mk">MAKER</span><br>ต่อห้องครับ ใช้ได้สูงสุด 6 คน</p></div></div></div>
${rail("09:00", 380, 2, "คอมเมนต์ 58 ข้อในสามชั่วโมงแรก ส่วนใหญ่ถามเรื่องหารไม่เท่ากัน")}`),
    s(3, "", "หน้าจอ", `
<svg class="d gal" viewBox="0 0 680 420" role="img" aria-label="หน้าจอแอปสามหน้า สรุปห้อง รายการบิล และใครต้องโอนให้ใคร">
${phone(10, `<rect x="24" y="44" width="100" height="12" rx="6" fill="${INK}"/><rect x="24" y="62" width="64" height="8" rx="4" fill="#cbd5e1"/>${donut}<text x="100" y="126" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="18" fill="${INK}">3,260</text>${[0, 1, 2].map((i) => `<circle cx="36" cy="${208 + i * 40}" r="10" fill="${[OB, B, TB][i]}"/><rect x="56" y="${202 + i * 40}" width="${90 - i * 16}" height="10" rx="5" fill="#cbd5e1"/><rect x="150" y="${202 + i * 40}" width="26" height="10" rx="5" fill="${INK}"/>`).join("")}<rect x="24" y="336" width="152" height="36" rx="12" fill="${O}"/>`)}
${phone(240, `<rect x="24" y="44" width="80" height="12" rx="6" fill="${INK}"/>${[0, 1, 2, 3, 4].map((i) => `<rect x="20" y="${70 + i * 58}" width="160" height="48" rx="10" fill="${i === 1 ? "#ffedd5" : "#f8fafc"}" stroke="${LN}"/><rect x="30" y="${80 + i * 58}" width="28" height="28" rx="8" fill="${[OB, B, TB, "#7c3aed", "#94a3b8"][i]}"/><rect x="66" y="${84 + i * 58}" width="${70 - (i % 2) * 18}" height="8" rx="4" fill="${INK}"/><rect x="66" y="${98 + i * 58}" width="44" height="6" rx="3" fill="#cbd5e1"/><rect x="144" y="${86 + i * 58}" width="28" height="9" rx="4" fill="${INK}"/>`).join("")}<circle cx="156" cy="360" r="20" fill="${O}"/><path d="M156 350v20M146 360h20" stroke="#fff" stroke-width="4"/>`)}
${phone(470, `<rect x="24" y="44" width="110" height="12" rx="6" fill="${INK}"/>${[[60, 120, B], [140, 120, TB], [100, 250, OB]].map(([x, y, c]) => `<circle cx="${x}" cy="${y}" r="26" fill="${c}"/>`).join("")}<path d="M76 142l14 80M124 142l-14 80" stroke="${INK}" stroke-width="4" marker-end="url(#phar)"/><defs><marker id="phar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0l10 5-10 5z" fill="${INK}"/></marker></defs><rect x="24" y="300" width="152" height="30" rx="10" fill="#ccfbf1"/><rect x="24" y="340" width="152" height="36" rx="12" fill="${T}"/>`)}</svg>
<p class="gc" style="left:110px" data-animate><b>สรุปห้อง</b>เดือนนี้ห้อง 1204 จ่ายรวม 3,260 บาท</p>
<p class="gc" style="left:340px" data-animate><b>รายการบิล</b>เพิ่มบิลด้วยปุ่มเดียว แนบรูปได้</p>
<p class="gc" style="left:570px" data-animate><b>ใครโอนให้ใคร</b>ลดการโอนเหลือน้อยครั้งที่สุด</p>
<h2 class="p3-t" data-words>สามหน้าจอ ที่ใช้ทุกสิ้นเดือน</h2>
${rail("12:00", 720, 1, "แซงขึ้นที่ 1 ตอน 11:40 หลังโพสต์แกลเลอรีนี้")}`),
    s(4, "", "การแข่งโหวต", `
<div class="p4-t"><h2 data-words>แซงขึ้นที่หนึ่งก่อนเที่ยง</h2><p data-animate>ยอดโหวตสะสมทุกสามชั่วโมงของสามอันดับแรก</p></div>
<svg class="d rc" viewBox="0 0 680 380" role="img" aria-label="กราฟเส้นโหวตสะสม ${race.map(([n, v]) => `${n} จบวันที่ ${v[8]}`).join(" ")} หารลงตัวแซงตอนเที่ยง">
${[0, 500, 1000, 1500].map((v) => `<line x1="60" x2="620" y1="${ry(v)}" y2="${ry(v)}" stroke="${LN}"/><text x="50" y="${ry(v) + 5}" text-anchor="end" aria-hidden="true">${v.toLocaleString("en-US")}</text>`).join("")}
${hrs.filter((h) => h % 6 === 0).map((h) => `<text x="${rx(h)}" y="360" text-anchor="middle" aria-hidden="true">${String(h).padStart(2, "0")}:00</text>`).join("")}
<rect x="${rx(11)}" y="20" width="${rx(13) - rx(11)}" height="312" fill="#ffedd5" opacity=".7"/>
${race.slice().reverse().map(([, v, c, w]) => `<path d="${v.map((y, i) => `${i ? "L" : "M"}${f1(rx(hrs[i]))} ${f1(ry(y))}`).join("")}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="${rx(24)}" cy="${f1(ry(v[8]))}" r="6" fill="${c}"/>`).join("")}</svg>
<div class="lk" data-animate>${race.map(([n, v, c]) => `<span><i style="background:${c}"></i>${n} <b>${v[8].toLocaleString("en-US")}</b></span>`).join("")}</div>
${rail("15:00", 980, 1, "นำอันดับ 2 อยู่ 160 โหวต")}`),
    s(5, "", "บันทึกเวอร์ชัน", `
<h2 class="p5-t" data-words>สี่เวอร์ชันในแปดสัปดาห์</h2>
<ol class="cl" data-animate><li><span class="vt">v1.2</span><div><time>9 มี.ค. 2570 · วันเปิดตัว</time><p><span class="tag t-n">ใหม่</span>หารตามสัดส่วนเป็นเปอร์เซ็นต์</p><p><span class="tag t-f">แก้ไข</span>ยอดปัดเศษสตางค์ไม่ตรงกันระหว่างสมาชิก</p></div></li>
<li><span class="vt">v1.1</span><div><time>20 ก.พ. 2570</time><p><span class="tag t-n">ใหม่</span>สร้างคิวอาร์โอนเงินให้เพื่อนร่วมห้อง</p><p><span class="tag t-i">ปรับปรุง</span>เปิดแอปเร็วขึ้นจาก 2.1 เหลือ 1.2 วินาที</p></div></li>
<li><span class="vt">v1.0</span><div><time>2 ก.พ. 2570</time><p><span class="tag t-n">ใหม่</span>เปิดเบต้าปิดให้ 300 ห้อง</p></div></li>
<li><span class="vt">v0.9</span><div><time>10 ม.ค. 2570</time><p><span class="tag t-i">ทดสอบ</span>ใช้จริงในหอพักนักศึกษา 2 แห่ง 64 ห้อง</p></div></li></ol>
${rail("18:00", 1190, 1, "ผู้ใช้ใหม่ 2,340 คน สมัครหลังเห็นโพสต์เปิดตัว")}`),
    s(6, "", "แผนต่อไป", `
<h2 class="p6-t" data-words>ผู้ใช้โหวตว่าเราจะทำอะไรต่อ</h2>
<div class="kb" data-animate><div class="kc now"><h3>กำลังทำ <span>เม.ย.</span></h3><div class="kt">อ่านยอดจากรูปถ่ายบิลค่าไฟ<small>v1.3<b>▲ 212</b></small></div><div class="kt">แจ้งเตือนวันครบกำหนดผ่านแชต<small>v1.3<b>▲ 148</b></small></div></div>
<div class="kc nx"><h3>ถัดไป <span>พ.ค.–มิ.ย.</span></h3><div class="kt">กระเป๋ากลางของห้อง<small>v1.4<b>▲ 131</b></small></div><div class="kt">ส่งออกเป็นสเปรดชีต<small>v1.4<b>▲ 77</b></small></div></div>
<div class="kc th2"><h3>กำลังคิด <span>ก.ค.</span></h3><div class="kt">โหมดทริปเที่ยวกับเพื่อน<small>สำรวจ<b>▲ 96</b></small></div><div class="kt">หารค่าเช่ากับเจ้าของห้อง<small>สำรวจ<b>▲ 40</b></small></div><div class="kt">ภาษาลาวและเวียดนาม<small>สำรวจ<b>▲ 22</b></small></div></div></div>
<p data-animate style="left:100px;top:566px;width:680px;color:${MU};font-size:16px">โหวตบนคันบันเปิดถึง 31 มี.ค. 2570 ผู้ใช้หนึ่งคนโหวตได้ 3 เรื่อง</p>
${rail("21:00", 1380, 1, "ไอเดียใหม่จากคอมเมนต์ 19 ข้อ ย้ายเข้าคันบันแล้ว")}`),
    s(7, "", "ราคา", `
<div class="pz"><h2 data-words>ฟรีสำหรับห้องสามคน</h2><div class="tabs"><div role="tablist" aria-label="รอบการจ่าย"><button role="tab" aria-selected="true" aria-controls="php1" id="phb1">รายเดือน</button><button role="tab" aria-selected="false" aria-controls="php2" id="phb2" tabindex="-1">รายปี</button></div>
<div role="tabpanel" id="php1" aria-labelledby="phb1"><div class="pl2"><div class="pp"><h3>ฟรี</h3><b>0 <small>บาท</small></b><ul><li>1 ห้อง สมาชิก 3 คน</li><li>บิล 10 รายการต่อเดือน</li></ul></div><div class="pp hot"><h3>ห้องแชร์</h3><b>49 <small>บาท/เดือน/ห้อง</small></b><ul><li>สมาชิกสูงสุด 6 คน</li><li>บิลไม่จำกัด แนบรูปได้</li><li>หารตามสัดส่วน</li></ul></div></div></div>
<div role="tabpanel" id="php2" aria-labelledby="phb2" hidden><div class="pl2"><div class="pp"><h3>ฟรี</h3><b>0 <small>บาท</small></b><ul><li>1 ห้อง สมาชิก 3 คน</li><li>บิล 10 รายการต่อเดือน</li></ul></div><div class="pp hot"><h3>ห้องแชร์</h3><b>490 <small>บาท/ปี/ห้อง</small></b><ul><li>ประหยัด 98 บาทต่อปี</li><li>บิลไม่จำกัด แนบรูปได้</li><li>หารตามสัดส่วน</li></ul></div></div></div></div>
<p class="note" data-animate>โค้ดวันเปิดตัว LOOP0903 ใช้ห้องแชร์ฟรี 3 เดือน ถึง 31 มี.ค. 2570</p></div>
${rail("23:00", 1450, 1, "ห้องที่อัปเกรดวันนี้ 186 ห้อง")}`),
    s(8, "", "ปิดวัน", `
<svg class="d bdg" viewBox="0 0 240 240" role="img" aria-label="เหรียญที่ 1 ประจำวัน 9 มีนาคม 2570">${Array.from({ length: 16 }, (_, i) => { const a = (i * Math.PI) / 8; return `<circle cx="${f1(120 + 92 * Math.cos(a))}" cy="${f1(120 + 92 * Math.sin(a))}" r="26" fill="${OB}"/>`; }).join("")}<circle cx="120" cy="120" r="94" fill="${O}"/><circle cx="120" cy="120" r="76" fill="${W}"/><circle cx="120" cy="120" r="66" fill="none" stroke="${O}" stroke-width="3" stroke-dasharray="4 6"/><text x="120" y="112" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="56" fill="${O}">#1</text><text x="120" y="148" text-anchor="middle" font-family="Outfit" font-weight="600" font-size="16" fill="${INK}">9 MAR 2027</text></svg>
<div class="p8-t"><h2 data-words>ปิดวันบนสุดของฟีด</h2><p data-animate>ลองใช้ฟรีวันนี้ ค้นหาว่า หารลงตัว ในร้านแอปทั้งสองระบบ</p></div>
<ul class="ck" data-animate><li class="ok">โพสต์เปิดตัวเวลา 00:01<span>เสร็จ</span></li><li class="ok">ตอบคอมเมนต์ครบ 142 ข้อ<span>เสร็จ</span></li><li class="ok">ปิดวันที่ 1,486 โหวต<span>เสร็จ</span></li><li>ส่งอีเมลขอบคุณผู้โหวต<span>10 มี.ค.</span></li><li>ปล่อย v1.3 อ่านบิลจากรูปถ่าย<span>เม.ย. 2570</span></li></ul>
${rail("23:59", 1486, 1, "ผู้ใช้ใหม่ทั้งวัน 4,120 คน")}`),
  ].join("\n"),
};
