// Y2K Chrome: every slide is a desktop of the year 2000. Glossy bubble windows float on a wallpaper,
// the brand sits in a dock at the bottom, and each slide is one program (player, phone, CD, chat, game, dialog).
import { shellCss, slide } from "./_shell.mjs";
const id = "y2kchrome", S = `[data-style="${id}"]`;
const C = "#00e5ff", M = "#ff4ecd", L = "#8cff00", BG = "#0b1020", WIN = "#111a36", INK = "#eef7ff", MU = "#c4d2ea";
const N = 8;
const s = (n, cls, section, body) => slide({ cls: "y2 " + cls, brand: "PIXEL NOVA · ตัวอย่าง", section, foot: "เปิดตัว NOVA ONE · 14 ก.พ. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
// glossy window: three bubble buttons + title, body is plain HTML
const win = (cls, title, body, style = "", attrs = "") => `<div class="yw ${cls}" style="${style}" ${attrs}><div class="yw-bar"><i aria-hidden="true"></i><i aria-hidden="true"></i><i aria-hidden="true"></i><span>${title}</span></div><div class="yw-body">${body}</div></div>`;
const chrome = (gid, a = 90) => `<linearGradient id="${gid}" gradientTransform="rotate(${a} .5 .5)"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#c3cfe6"/><stop offset=".48" stop-color="#3a4668"/><stop offset=".56" stop-color="#8fa2c8"/><stop offset=".74" stop-color="#f4f8ff"/><stop offset="1" stop-color="#7c8bb0"/></linearGradient>`;
const star = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}z"/>`;
// cover blob: a wobbly circle, deterministic
const blob = (cx, cy, r) => {
  const p = Array.from({ length: 72 }, (_, i) => { const t = (i / 72) * Math.PI * 2, k = r + r * 0.12 * Math.sin(3 * t + 0.6) + r * 0.06 * Math.cos(5 * t); return `${(cx + k * Math.cos(t)).toFixed(1)} ${(cy + k * Math.sin(t)).toFixed(1)}`; });
  return "M" + p.join("L") + "z";
};
// EQ preset "เช้าบนรถเมล์", dB per band
const bands = [["60", 4], ["170", 3], ["310", 1], ["600", 0], ["1k", -1], ["3k", 0], ["6k", 2], ["12k", 3], ["14k", 4], ["16k", 2]];
const eq = bands.map(([f, v], i) => { const x = 330 + i * 46, y0 = 312, y = y0 - v * 13; return `<rect x="${x - 4}" y="236" width="8" height="152" rx="4" fill="#0a1124"/><rect x="${x - 4}" y="${Math.min(y, y0)}" width="8" height="${Math.max(Math.abs(y - y0), 2)}" rx="3" fill="url(#y2eqf)"/><rect x="${x - 15}" y="${y - 7}" width="30" height="14" rx="7" fill="url(#y2c2)" stroke="#0b1020" stroke-width="1.5"/><text x="${x}" y="412" text-anchor="middle">${f}</text>`; }).join("");
// starter CD: 8 tracks, ring width = duration
const tracks = [["สัญญาณแรก", "3:12"], ["รถเมล์สาย 8", "3:48"], ["ไฟหน้าจอ", "2:56"], ["ข้อความยังไม่อ่าน", "4:20"], ["โครเมียม", "3:05"], ["พักหน้าจอ", "2:40"], ["ออนไลน์อยู่ไหม", "3:34"], ["ปิดเครื่องเบา ๆ", "4:02"]];
const secs = tracks.map(([, d]) => { const [m, x] = d.split(":"); return +m * 60 + +x; });
const tot = secs.reduce((a, b) => a + b, 0); // 1657 s = 27:37
const ringCol = [C, "#7cf3ff", M, "#ff9be3", L, "#c8ff7a", "#a7b8ff", "#ffffff"];
let rr = 96;
const rings = secs.map((v, i) => { const w = (v / tot) * 150; const r = rr + w / 2; rr += w; return `<circle cx="260" cy="260" r="${r.toFixed(1)}" fill="none" stroke="${ringCol[i]}" stroke-opacity="${i % 2 ? 0.55 : 0.8}" stroke-width="${(w - 2).toFixed(1)}"/>`; }).join("");
// pixel level: 5 stages
const st = [["ธ.ค. 2569", "ปิดรับผู้ทดสอบ 312 คน", "done"], ["ม.ค. 2570", "แก้ 41 จุดตามเสียงผู้ทดสอบ", "done"], ["15 ม.ค. 2570", "เปิดจองล่วงหน้า", "now"], ["14 ก.พ. 2570", "วางขายที่ร้านตัวแทน 6 แห่ง", "next"], ["เม.ย. 2570", "อัปเดตแชตกลุ่ม", "next"]];
const px = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const level = () => {
  let g = `<defs><pattern id="y2gr" width="64" height="56" patternUnits="userSpaceOnUse"><rect width="32" height="56" fill="#24346a"/><rect x="32" width="32" height="56" fill="#1d2a55"/></pattern></defs>` + px(0, 600, 1280, 56, "url(#y2gr)") + px(0, 600, 1280, 6, L);
  const plat = [], hi = [], coin = [];
  st.forEach(([, , k], i) => {
    const x = 70 + i * 240, y = 480 - i * 60;
    plat.push(`M${x} ${y}h160v32h-160z`); for (let b = 0; b < 5; b++) hi.push(`M${x + b * 32 + 2} ${y + 2}h28v4h-28z`);
    const fc = k === "done" ? L : k === "now" ? M : "#5b6a96";
    g += px(x + 132, y - 96, 6, 96, "#c3cfe6") + `<path d="M${x + 138} ${y - 96}h44l-12 16 12 16h-44z" fill="${fc}"/>`;
    if (i < 4) for (let c = 0; c < 3; c++) coin.push(`M${x + 196 + c * 18} ${y - 70 - c * 14}h10v14h-10z`);
  });
  g += `<path d="${plat.join("")}" fill="#4b5ea6"/><path d="${hi.join("")}" fill="#8fa2e6"/><path d="${coin.join("")}" fill="#ffd84a"/>` + Array.from({ length: 5 }, (_, i) => `<path d="M${70 + i * 240 + 32} ${480 - i * 60}v32M${70 + i * 240 + 64} ${480 - i * 60}v32M${70 + i * 240 + 96} ${480 - i * 60}v32M${70 + i * 240 + 128} ${480 - i * 60}v32" stroke="#2c3a74" stroke-width="2"/>`).join("");
  // sprite on stage 3, 12x14 pixel art at 6px, one path per colour
  const sp = ["....KKKK....", "...KMMMMK...", "..KMMMMMMK..", "..KWWKWWK...", "..KWWWWWWK..", "...KWWWWK...", "..KCCCCCCK..", ".KCCCCCCCCK.", ".KWKCCCCKWK.", "..KCCCCCCK..", "..KCCKKCCK..", "..KCK..KCK..", ".KKK....KKK."];
  const col = { K: "#0b1020", M, W: "#ffe0c2", C }, d = {};
  sp.forEach((row, r) => [...row].forEach((ch, c) => { if (col[ch]) d[ch] = (d[ch] || "") + `M${570 + c * 6} ${276 + r * 6}h6v6h-6z`; }));
  return g + Object.entries(d).map(([k, v]) => `<path d="${v}" fill="${col[k]}"/>`).join("");
};
const keypad = Array.from({ length: 12 }, (_, i) => `<rect x="${44 + (i % 3) * 82}" y="${470 + Math.floor(i / 3) * 42}" width="66" height="30" rx="15" fill="url(#y2c3)" stroke="#2a3558"/>`).join("");
const sparkle = [[90, 70, 14], [1180, 90, 18], [1010, 560, 10], [640, 40, 9], [1220, 420, 12]];

export default {
  id, name: "Y2K Chrome", category: "product", register: "product", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Michroma&family=Kanit:wght@400;500;600;700&display=swap",
  icons: [["planet", "fill"]],
  routing: {
    useWhen: "เปิดตัวอุปกรณ์หรือแอปที่อยากให้นึกถึงยุคมิลเลนเนียม งานดนตรีป๊อป เกม และแคมเปญสายย้อนยุค",
    fonts: "Michroma EN · Kanit TH",
    grammar: "เดสก์ท็อปปี 2000 หน้าต่างโค้งมันวาว แถบชื่อโครเมียม Dock ด้านล่าง ทุกหน้าคือโปรแกรมหนึ่งตัว เช่น เครื่องเล่นเพลง โทรศัพท์ฝาพับ ซีดี แชต เกมพิกเซล",
    avoid: "เอกสารราชการ รายงานการเงินจริงจัง และเนื้อหายาวต่อเนื่อง",
  },
  css: shellCss(id, { a1: C, a2: M, a3: L, bg0: BG, bg1: WIN, ink: INK, muted: MU, line: "rgba(0,229,255,.35)", soft: "#1b2547" },
    { display: '"Michroma","Kanit",sans-serif', stage: 656, sans: '"Kanit","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:radial-gradient(900px 520px at 78% 8%,#26306e 0,transparent 70%),radial-gradient(700px 500px at 0 100%,#2a1550 0,transparent 70%),${BG}}
${S} h1,${S} h2,${S} h3{font-family:"Kanit",sans-serif;font-weight:600}
${S} h1{font-size:58px}${S} h2{font-size:40px}${S} h3{font-size:22px}
${S} p{font-size:17px}
${S} .en{font-family:"Michroma","Kanit",sans-serif;letter-spacing:.06em}
/* dock */
html${S}${S} .header{left:24px;top:662px;height:50px;padding:0 22px 0 6px;border-radius:25px;background:linear-gradient(#e9f2ff,#9eb1d6 48%,#7a8fb9 52%,#c8d6f0);box-shadow:inset 0 1px 0 #fff,0 6px 16px rgba(0,0,0,.4)}
@media(min-width:721px){${S} .header{--hdr-ink:#0b1020;--hdr-muted:#1d2740}}
${S} .header .mark{width:40px;height:40px;border-radius:50%;background:${C};color:#04121f}
${S} .brand-text strong{font:400 13px/1.3 "Michroma","Kanit",sans-serif;letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{height:64px;right:28px;color:${MU}}
@media(min-width:721px){html${S}${S} .footer span{color:${MU}}}
html${S}${S} .footer span:last-child{font-family:"Michroma","Kanit",sans-serif;padding:4px 12px;border:1px solid rgba(0,229,255,.45);border-radius:12px;color:${C}}
/* windows */
${S} .yw{border-radius:18px;background:${WIN};border:2px solid #9fb3d6;box-shadow:0 0 0 1px #0b1020,0 18px 40px rgba(0,0,0,.5);overflow:visible}
${S} .yw-bar{height:36px;display:flex;align-items:center;gap:7px;padding:0 14px;border-radius:15px 15px 0 0;background:linear-gradient(#f3f8ff,#b5c5e4 46%,#8296c0 54%,#d4e0f5);color:#0b1020}
${S} .yw-bar i{width:14px;height:14px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0,var(--b,${M}) 40%,#5a1048 100%)}
${S} .yw-bar i:nth-child(2){--b:#ffd84a}${S} .yw-bar i:nth-child(3){--b:${L}}
${S} .yw-bar span{margin-left:8px;font:400 13px/1.3 "Michroma","Kanit",sans-serif;letter-spacing:.03em}
${S} .yw-body{padding:20px 24px}
${S} .glow{color:${C};text-shadow:0 0 18px rgba(0,229,255,.55)}
@keyframes y2Pop{0%{opacity:0;transform:scale(.86)}70%{opacity:1;transform:scale(1.02)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:y2Pop;animation-duration:.55s}
${S} .spin{transform-box:fill-box;transform-origin:center;animation:y2Spin 14s linear infinite}
@keyframes y2Spin{to{transform:rotate(360deg)}}
@media(prefers-reduced-motion:reduce){${S} .spin{animation:none}}

/* 1 cover */
${S} .c1-art{left:470px;top:0;width:810px;height:656px}
${S} .c1-t{left:60px;top:110px;width:470px}
${S} .c1-t .en{display:block;font-size:20px;color:${C};margin-bottom:14px}
${S} .c1-t h1{font-size:62px}
${S} .c1-t p{margin-top:20px;color:${MU};font-size:18px;max-width:400px}
${S} .c1-chip{left:60px;top:548px;display:flex;gap:10px}
${S} .c1-chip span{padding:8px 16px;border-radius:20px;border:1.5px solid rgba(238,247,255,.5);font-size:15px}
/* 2 player */
${S} .pl{left:40px;top:90px;width:840px;height:480px}
${S} .pl text{font:400 13px "Michroma","Kanit",sans-serif;fill:#cfe2ff}
${S} .lcd{left:346px;top:166px;width:490px;height:104px;padding:14px 20px;color:${L};font-family:"Michroma","Kanit",sans-serif}
${S} .lcd b{display:block;font:500 20px/1.4 "Kanit",sans-serif;color:#eaffd0}
${S} .lcd small{font-size:13px;color:${L}}
${S} .p2-t{left:910px;top:96px;width:330px}
${S} .p2-t p{margin-top:16px;color:${MU}}
${S} .p2-k{left:910px;top:400px;width:330px;border-top:2px solid rgba(0,229,255,.4);padding-top:14px;display:grid;grid-template-columns:1fr 1fr;gap:6px 18px}
${S} .p2-k b{font:400 34px/1.3 "Michroma","Kanit",sans-serif;color:${C}}
${S} .p2-k span{font-size:15px;color:${MU}}
/* 3 phone */
${S} .ph{left:110px;top:2px;width:364px;height:654px}
${S} .ph svg{position:absolute;inset:0;width:364px;height:654px}
${S} .sms{position:absolute;left:46px;top:84px;width:272px;display:grid;gap:8px}
${S} .sms p{background:#d9f7a8;color:#0b1020;border-radius:10px;padding:6px 11px;font-size:15px;line-height:1.4}
${S} .sms p b{display:block;font-size:13px;color:#2a3a10}
${S} .sms p.me{background:#bff3ff;justify-self:end;width:86%}
${S} .p3-t{left:560px;top:110px;width:640px}
${S} .p3-n{left:560px;top:330px;width:640px;display:flex;gap:56px}
${S} .p3-n b{display:block;font:400 64px/1.3 "Michroma","Kanit",sans-serif}
${S} .p3-n span{color:${MU};font-size:16px}
${S} .p3-q{left:560px;top:520px;width:600px;color:${MU}}
/* 4 cd */
${S} .cd{left:40px;top:58px;width:540px;height:540px}
${S} .cd4-t{left:620px;top:40px;width:600px}
${S} .tray{left:620px;top:160px;width:600px;padding:0;display:grid;grid-template-columns:30px 1fr 30px;border-radius:6px;overflow:visible;background:#eef3fb;color:#0b1020;box-shadow:0 14px 30px rgba(0,0,0,.45)}
${S} .tray .sp{background:linear-gradient(90deg,#c9d4ea,#ffffff 45%,#aebcd8);border-right:1px solid #8796b8}
${S} .tray .sp:last-child{border:0;border-left:1px solid #8796b8}
${S} .tray ol{margin:0;padding:16px 22px;list-style:none;counter-reset:t}
${S} .tray li{counter-increment:t;display:grid;grid-template-columns:34px 18px 1fr auto;align-items:center;gap:8px;padding:6px 0;border-bottom:1px dashed #9aa8c6;font-size:16px}
${S} .tray li::before{content:counter(t,decimal-leading-zero);font:400 13px "Michroma","Kanit",sans-serif;color:#33406a}
${S} .tray li i{width:14px;height:14px;border-radius:50%;background:var(--c);border:1px solid #33406a}
${S} .tray li b{font:400 13px "Michroma","Kanit",sans-serif}
${S} .tray .tot{padding:10px 22px 16px;display:flex;justify-content:space-between;font-size:15px;color:#33406a}
/* 5 buddy + chat */
${S} .bd{left:40px;top:34px;width:320px;height:590px}
${S} .bd h3{font-size:15px;color:${C};margin:10px 0 4px;font-weight:500}
${S} .bd ul{list-style:none;margin:0;padding:0}
${S} .bd li{display:grid;grid-template-columns:14px 1fr;column-gap:10px;padding:5px 0;font-size:15px;line-height:1.4}
${S} .bd li::before{content:"";width:12px;height:12px;border-radius:50%;margin-top:5px;background:var(--s,${L});box-shadow:0 0 8px var(--s,${L})}
${S} .bd li.away{--s:#ffd84a}${S} .bd li.off{--s:#5b6a96;color:${MU}}
${S} .bd li small{grid-column:2;font-size:13px;color:${MU}}
${S} .ch{left:392px;top:34px;width:848px;height:590px}
${S} .ch .yw-body{display:grid;gap:18px;padding:22px 30px}
${S} .ch h2{font-size:30px;margin-bottom:4px}
${S} .msg{display:grid;grid-template-columns:150px 1fr;gap:14px;font-size:18px;line-height:1.5}
${S} .msg b{font-weight:500;color:var(--n,${C})}
${S} .msg.m{--n:${M}}${S} .msg.l{--n:${L}}
${S} .typing{color:${MU};font-size:15px;border-top:1px solid rgba(159,179,214,.35);padding-top:10px}
/* 6 level */
${S} .lv{left:0;top:0;width:1280px;height:656px}
${S} .lv-t{left:60px;top:40px;width:640px}
${S} .lv-t p{color:${MU};margin-top:8px}
${S} .stg{width:200px;font-size:15px;line-height:1.45}
${S} .stg time{display:block;font:400 13px/1.5 "Michroma","Kanit",sans-serif;color:var(--k,${MU})}
${S} .stg.done{--k:${L}}${S} .stg.now{--k:${M}}
${S} .stg.now b{color:${M}}
/* 7 properties */
${S} .pr{left:60px;top:70px;width:680px}
${S} .pr [role=tablist]{display:flex;gap:4px;border-bottom:2px solid #9fb3d6;margin-bottom:18px}
${S} .pr [role=tab]{font:500 16px "Kanit",sans-serif;color:${MU};background:#1b2547;border:2px solid #9fb3d6;border-bottom:0;border-radius:10px 10px 0 0;padding:8px 20px;cursor:pointer}
${S} .pr [role=tab][aria-selected=true]{background:${C};color:#04121f}
${S} .pr .row{display:grid;grid-template-columns:190px 1fr;gap:16px;padding:11px 0;border-bottom:1px solid rgba(159,179,214,.25);font-size:17px}
${S} .pr .row span{color:${MU}}
${S} .pr .pbar{height:14px;border-radius:7px;background:#0a1124;border:1px solid #4b5ea6;margin-top:6px;overflow:hidden}
${S} .pr .pbar i{display:block;height:100%;background:linear-gradient(90deg,${C},${L})}
${S} .dev{left:800px;top:30px;width:420px;height:470px}
${S} .p7-t{left:800px;top:500px;width:440px}
${S} .p7-t p{color:${MU};margin-top:6px}
/* 8 shutdown */
${S} .bgblob{left:330px;top:40px;width:620px;height:580px;opacity:.5}
${S} .sd{left:280px;top:150px;width:720px}
${S} .sd .yw-body{padding:28px 34px 30px}
${S} .sd h2{font-size:34px}
${S} .sd .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:24px}
${S} .opt{display:grid;align-content:start;justify-items:center;text-align:center;gap:8px}
${S} .opt svg{width:84px;height:84px}
${S} .opt b{font-size:18px;font-weight:600}
${S} .opt span{font-size:15px;color:${MU};line-height:1.45}
${S} .sd-n{left:390px;top:548px;width:500px;text-align:center;color:${MU};background:${BG};border:1px solid #4b5ea6;border-radius:22px;padding:8px 18px}

@media(max-width:720px){
  ${S} h1{font-size:40px}${S} h2{font-size:30px}
  ${S} .c1-art{order:-1;height:330px;padding:0}
  ${S} .c1-chip{flex-wrap:wrap}
  ${S} .pl{height:280px;padding:0 8px}
  ${S} .content>.lcd{margin:0 22px;border-radius:10px;background:#062a2f}
  ${S} .p2-k{margin:12px 22px}
  ${S} .content>.ph{width:364px!important;height:654px;align-self:center;padding:0}
  ${S} .p3-n{gap:28px;flex-wrap:wrap}${S} .p3-n b{font-size:44px}
  ${S} .cd{height:330px;padding:0 20px}
  ${S} .content>.tray{margin:0 16px;padding:0}${S} .tray li{font-size:15px}
  ${S} .content>.yw{margin:10px 14px;padding:0;height:auto}
  ${S} .msg{grid-template-columns:1fr;gap:2px}
  ${S} .lv{height:260px;padding:0;order:2}
  ${S} .lv-t{order:-1}
  ${S} .content>.stg{order:1;padding:6px 22px}
  ${S} .pr [role=tab]{padding:8px 12px}${S} .pr .row{grid-template-columns:1fr}
  ${S} .dev{height:300px;padding:0}
  ${S} .bgblob{display:none}
  ${S} .sd .opts{grid-template-columns:1fr}
}
`,
  slides: [
    s(1, "", "เปิดตัว", `
<svg class="d c1-art" viewBox="0 0 810 656" aria-hidden="true"><defs>${chrome("y2c1", 70)}${chrome("y2c1b", 250)}<radialGradient id="y2hl" cx=".35" cy=".3" r=".5"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<g transform="rotate(-16 410 330)"><path d="M100 330A310 84 0 0 1 720 330" fill="none" stroke="${C}" stroke-width="6" opacity=".55"/></g>
<path d="${blob(410, 330, 220)}" fill="url(#y2c1)"/><path d="${blob(410, 330, 178)}" fill="url(#y2c1b)" opacity=".9"/><path d="${blob(410, 336, 128)}" fill="url(#y2c1)"/>
<ellipse cx="330" cy="236" rx="110" ry="58" fill="url(#y2hl)" transform="rotate(-24 330 236)"/>
<g transform="rotate(-16 410 330)"><path d="M720 330A310 84 0 0 1 100 330" fill="none" stroke="${C}" stroke-width="6"/><circle cx="410" cy="414" r="22" fill="${M}"/><circle cx="403" cy="406" r="7" fill="#fff" opacity=".8"/></g>
<g fill="#ffffff">${star(150, 120, 22)}${star(700, 110, 30)}${star(690, 560, 16)}${star(120, 520, 12)}</g></svg>
<div class="c1-t"><span class="en">NOVA ONE</span><h1 data-words>ฟังเพลง<br>แล้วคุยต่อ<br>ได้ในเครื่องเดียว</h1><p data-animate>เครื่องเล่นเพลงพกพาที่ส่งข้อความหาเพื่อนได้ จองล่วงหน้าตั้งแต่ 15 มกราคม 2570</p></div>
<div class="c1-chip" data-animate><span>64 GB</span><span>38 ชั่วโมง</span><span>3,990 บาท</span></div>`),
    s(2, "", "เสียง", `
<svg class="d pl" viewBox="0 0 840 480" role="img" aria-label="หน้าเครื่องเล่นเพลงพร้อมอีควอไลเซอร์ 10 ย่าน ค่าพรีเซ็ตเช้าบนรถเมล์ ${bands.map(([f, v]) => `${f} เฮิรตซ์ ${v > 0 ? "+" : ""}${v} เดซิเบล`).join(" ")}"><defs>${chrome("y2c2", 90)}<linearGradient id="y2eqf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${L}"/><stop offset="1" stop-color="${C}"/></linearGradient><linearGradient id="y2sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4c8e"/><stop offset=".5" stop-color="#1b2550"/><stop offset="1" stop-color="#2c3a74"/></linearGradient></defs>
<circle cx="150" cy="240" r="150" fill="url(#y2c2)"/><rect x="120" y="40" width="720" height="400" rx="70" fill="url(#y2c2)"/>
<circle cx="150" cy="240" r="138" fill="url(#y2sk)"/><rect x="132" y="52" width="696" height="376" rx="60" fill="url(#y2sk)"/>
${[118, 96, 74, 52].map((r, i) => `<circle cx="150" cy="240" r="${r}" fill="none" stroke="${i % 2 ? C : "#9fb3d6"}" stroke-opacity=".6" stroke-width="3"/>`).join("")}
<circle cx="150" cy="240" r="34" fill="${M}"/><path d="M140 222v36l30-18z" fill="#fff"/>
<rect x="300" y="72" width="508" height="124" rx="16" fill="#062a2f" stroke="#9fb3d6" stroke-width="3"/>
<rect x="300" y="222" width="508" height="196" rx="16" fill="#0d1534" stroke="#4b5ea6" stroke-width="2"/>
<line x1="318" x2="790" y1="312" y2="312" stroke="#9fb3d6" stroke-dasharray="3 5"/>${eq}</svg>
<div class="lcd" data-animate><small>TRACK 02 · 01:26 / 03:48</small><b>รถเมล์สาย 8 · พรีเซ็ตเช้าบนรถเมล์</b></div>
<div class="p2-t"><h2 data-words>จูนเสียงไว้<br>ให้ฟังบนรถ</h2><p data-animate>ผู้ทดสอบเลือกพรีเซ็ตนี้มากที่สุด เบสยก 4 เดซิเบล กลางลดลงเล็กน้อยเพื่อกลบเสียงเครื่องยนต์</p></div>
<div class="p2-k" data-animate><b>10</b><b>58%</b><span>ย่านความถี่ปรับได้</span><span>ผู้ทดสอบใช้พรีเซ็ตนี้</span></div>`),
    s(3, "", "ข้อความ", `
<div class="ph" data-animate><svg viewBox="0 0 364 654" aria-hidden="true"><defs>${chrome("y2c3", 0)}</defs>
<rect x="10" y="10" width="344" height="320" rx="40" fill="url(#y2c3)"/><rect x="26" y="26" width="312" height="290" rx="26" fill="#1b2550"/>
<rect x="40" y="58" width="284" height="244" rx="8" fill="#a9d86e"/><circle cx="182" cy="42" r="6" fill="#0b1020"/>
<rect x="30" y="326" width="304" height="34" rx="17" fill="url(#y2c3)" stroke="#2a3558"/><rect x="20" y="354" width="324" height="292" rx="40" fill="url(#y2c3)"/>
<ellipse cx="182" cy="414" rx="74" ry="34" fill="#1b2550"/><ellipse cx="182" cy="414" rx="26" ry="14" fill="${C}"/>${keypad}</svg>
<div class="sms"><p><b>มายด์ · ผู้ทดสอบ 088</b>แบตอยู่ได้สามวัน ไม่ต้องพกสายชาร์จ</p><p><b>โอ๊ต · ผู้ทดสอบ 151</b>ส่งเพลงให้เพื่อนแล้วฟังพร้อมกันได้</p><p class="me"><b>ทีม PIXEL NOVA</b>รุ่นขายจริงเพิ่มปุ่มลัดแล้ว</p></div></div>
<h2 class="p3-t" data-words>คนลองใช้ 14 วัน<br>แล้วไม่อยากคืนเครื่อง</h2>
<div class="p3-n" data-animate><div><b class="glow">312</b><span>ผู้ทดสอบทั้งหมด</span></div><div><b>271</b><span>ขอซื้อต่อหลังทดลอง</span></div></div>
<p class="p3-q" data-animate>ข้อความในจอคือข้อความจริงที่ผู้ทดสอบส่งกลับมาในเดือนธันวาคม 2569 ตัดชื่อเต็มออกตามที่ขออนุญาตไว้</p>`),
    s(4, "", "อัลบั้มในเครื่อง", `
<svg class="d cd" viewBox="0 0 520 520" role="img" aria-label="แผ่นซีดี 8 แทร็ก ความหนาของวงแหวนเท่ากับความยาวเพลง รวม 27 นาที 37 วินาที"><defs><radialGradient id="y2cdg"><stop offset=".3" stop-color="#e9f2ff"/><stop offset=".7" stop-color="#8fa2c8"/><stop offset="1" stop-color="#dfe8f8"/></radialGradient></defs>
<circle cx="260" cy="260" r="252" fill="url(#y2cdg)"/><g class="spin">${rings}<path d="M260 260L486 150A252 252 0 0 1 500 210z" fill="#fff" opacity=".35"/><path d="M260 260L34 370A252 252 0 0 1 20 310z" fill="#fff" opacity=".25"/></g>
<circle cx="260" cy="260" r="92" fill="#dfe8f8" stroke="#8fa2c8" stroke-width="2"/><circle cx="260" cy="260" r="40" fill="${BG}" stroke="#ffffff" stroke-width="4"/></svg>
<h2 class="cd4-t" data-words>อัลบั้มแรกติดเครื่องมาให้</h2>
<div class="tray" data-animate><div class="sp" aria-hidden="true"></div><div><ol>${tracks.map(([t, d], i) => `<li style="--c:${ringCol[i]}"><i aria-hidden="true"></i>${t}<b>${d}</b></li>`).join("")}</ol><div class="tot"><span>สัญญาณกลางคืน · ศิลปินในค่าย PIXEL NOVA</span><span>27:37</span></div></div><div class="sp" aria-hidden="true"></div></div>`),
    s(5, "", "ทีมเปิดตัว", `
${win("bd", "NOVA Buddy", `<h3>ทีมผลิต (4/5)</h3><ul><li>ต้น · หัวหน้าผลิต<small>ล็อตแรกเข้าคลังแล้ว</small></li><li>แพร · ออกแบบ<small>แก้กล่องรอบสุดท้าย</small></li><li>ภูมิ · ซอฟต์แวร์</li><li class="away">นิด · ทดสอบเสียง<small>ไปโรงงาน</small></li><li class="off">บอส · บัญชี</li></ul><h3>ร้านตัวแทน (5/6)</h3><ul><li>สยามดิจิทัลตัวอย่าง</li><li>ร้านเสียงดีเชียงใหม่</li><li>เกมบ็อกซ์ขอนแก่น</li><li class="away">หาดใหญ่แกดเจ็ต</li><li>ร้านโคราชซาวด์</li><li class="off">ภูเก็ตทาวน์ช็อป</li></ul>`, "", "data-animate")}
${win("ch", "แชต · ห้องเตรียมเปิดจอง", `<h2 data-words>ทุกคนออนไลน์ก่อนวันจอง</h2>
<div class="msg"><b>ต้น · ผลิต</b><span>ล็อตแรก 5,000 เครื่องเข้าคลังบางนาแล้ว ส่งร้านละ 400 เครื่องได้ภายใน 3 วัน</span></div>
<div class="msg m"><b>ฝน · ขาย</b><span>ร้านตัวแทนตอบกลับครบ 5 จาก 6 ร้าน ภูเก็ตยังรอยืนยันพื้นที่บูธ</span></div>
<div class="msg l"><b>ภูมิ · ซอฟต์แวร์</b><span>เฟิร์มแวร์ 1.2 พร้อมแล้ว แก้ปัญหาบลูทูธหลุดที่ผู้ทดสอบเจอ 17 ราย</span></div>
<div class="msg m"><b>ฝน · ขาย</b><span>ตั้งเป้าคืนแรก 1,200 คำสั่งจอง ราคาเดียว 3,990 บาท ไม่มีส่วนลดช่วงจอง</span></div>
<div class="msg"><b>แพร · ออกแบบ</b><span>กล่องสีเงินกับสีชมพูพิมพ์เสร็จ สีเขียวมะนาวตามมาวันที่ 20</span></div>
<div class="msg"><b>ต้น · ผลิต</b><span>ถ้าคืนแรกเกิน 1,200 เปิดกะดึกผลิตเพิ่มได้อีก 2,000 เครื่องในสองสัปดาห์</span></div>
<div class="msg m"><b>ฝน · ขาย</b><span>สรุปเปิดจอง 10:00 วันที่ 15 พร้อมกันทั้งหน้าร้านและออนไลน์</span></div>
<p class="typing">นิด · ทดสอบเสียง กำลังพิมพ์…</p>`, "", "data-animate")}`),
    s(6, "", "เส้นทางเปิดตัว", `
<svg class="d lv" viewBox="0 0 1280 656" role="img" aria-label="ด่านเกมพิกเซล 5 ด่าน ผ่านแล้ว 2 ด่าน ตอนนี้อยู่ด่านที่ 3 เปิดจองล่วงหน้า" shape-rendering="crispEdges">${sparkle.map(([x, y]) => px(x, y, 4, 4, "#9fb3d6")).join("")}${level()}</svg>
<div class="lv-t"><h2 data-words>ด่านที่ 3 จาก 5</h2><p data-animate>ผ่านมาแล้วสองด่าน วันที่ 15 มกราคม 2570 เราเปิดจอง</p></div>
${st.map(([d, t, k], i) => `<div class="stg ${k}" style="left:${70 + i * 240}px;top:${520 - i * 60}px" data-animate><time>${d}</time><b>${t}</b></div>`).join("")}`),
    s(7, "", "สเปก", `
${win("pr", "คุณสมบัติของระบบ · NOVA ONE", `<div class="tabs"><div role="tablist" aria-label="หมวดสเปก"><button role="tab" aria-selected="true" aria-controls="y2t1" id="y2b1">ทั่วไป</button><button role="tab" aria-selected="false" aria-controls="y2t2" id="y2b2" tabindex="-1">ฮาร์ดแวร์</button><button role="tab" aria-selected="false" aria-controls="y2t3" id="y2b3" tabindex="-1">พลังงาน</button></div>
<div role="tabpanel" id="y2t1" aria-labelledby="y2b1"><div class="row"><span>รุ่น</span>NOVA ONE · เฟิร์มแวร์ 1.2</div><div class="row"><span>หน้าจอ</span>2.4 นิ้ว สีเต็ม กันแสงสะท้อน</div><div class="row"><span>สี</span>เงินโครเมียม ชมพู เขียวมะนาว</div><div class="row"><span>น้ำหนัก</span>96 กรัม</div><div class="row"><span>ราคา</span>3,990 บาท รับประกัน 1 ปี</div></div>
<div role="tabpanel" id="y2t2" aria-labelledby="y2b2" hidden><div class="row"><span>หน่วยความจำ</span>64 GB ใส่เพลงได้ราว 12,000 เพลง</div><div class="row"><span>การเชื่อมต่อ</span>บลูทูธ 5.3 และ USB-C</div><div class="row"><span>ข้อความ</span>ส่งผ่านแอปบนมือถือ ไม่ต้องใส่ซิม</div><div class="row"><span>ลำโพง</span>ลำโพงเดี่ยว 1 วัตต์ และช่องหูฟัง 3.5 มม.</div></div>
<div role="tabpanel" id="y2t3" aria-labelledby="y2b3" hidden><div class="row"><span>ฟังเพลงต่อเนื่อง</span>38 ชั่วโมง<div class="pbar"><i style="width:100%"></i></div></div><div class="row"><span>ฟังพร้อมแชต</span>26 ชั่วโมง<div class="pbar"><i style="width:68%"></i></div></div><div class="row"><span>ชาร์จเต็ม</span>90 นาที</div></div></div>`, "", "data-animate")}
<svg class="d dev" viewBox="0 0 420 470" role="img" aria-label="ภาพเครื่อง NOVA ONE ทรงหยดน้ำสีโครเมียม มีจอและวงล้อควบคุม"><defs>${chrome("y2c7", 60)}</defs>
<ellipse cx="210" cy="250" rx="150" ry="205" fill="url(#y2c7)"/><ellipse cx="210" cy="250" rx="136" ry="191" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>
<rect x="128" y="96" width="164" height="124" rx="16" fill="#062a2f" stroke="#1b2550" stroke-width="4"/><path d="M146 196l26-40 22 26 18-16 30 30z" fill="${C}" opacity=".7"/>
<circle cx="210" cy="330" r="76" fill="#1b2550"/><circle cx="210" cy="330" r="30" fill="url(#y2c7)"/>${[0, 90, 180, 270].map((a) => `<circle cx="${(210 + 54 * Math.cos((a * Math.PI) / 180)).toFixed(1)}" cy="${(330 + 54 * Math.sin((a * Math.PI) / 180)).toFixed(1)}" r="6" fill="${a === 270 ? M : C}"/>`).join("")}
<g fill="#ffffff">${star(360, 80, 18)}${star(70, 420, 12)}</g></svg>
<div class="p7-t"><h2 data-words>เปิดดูได้ทุกแท็บ</h2><p data-animate>ตัวเลขจากเครื่องทดสอบล็อตธันวาคม 2569</p></div>`),
    s(8, "", "จองเครื่อง", `
<svg class="d bgblob" viewBox="0 0 620 580" aria-hidden="true"><defs>${chrome("y2c8", 40)}</defs><path d="${blob(310, 290, 250)}" fill="url(#y2c8)"/></svg>
${win("sd", "ปิดเครื่อง NOVA ONE", `<h2 data-words>ก่อนปิดเครื่อง คุณอยากทำอะไรต่อ</h2><div class="opts">
<div class="opt"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40" fill="${M}"/><path d="M20 26h8l7 26h24l6-18H31" fill="none" stroke="#fff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="37" cy="61" r="4" fill="#fff"/><circle cx="56" cy="61" r="4" fill="#fff"/></svg><b>จองล่วงหน้า</b><span>เริ่ม 15 ม.ค. 2570 มัดจำ 500 บาท</span></div>
<div class="opt"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40" fill="${C}"/><rect x="24" y="20" width="36" height="44" rx="14" fill="none" stroke="#04121f" stroke-width="5"/><circle cx="42" cy="50" r="7" fill="#04121f"/><rect x="31" y="28" width="22" height="10" rx="3" fill="#04121f"/></svg><b>ลองที่ร้านตัวแทน</b><span>6 ร้าน เครื่องตัวอย่างพร้อม 14 ก.พ.</span></div>
<div class="opt"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="40" fill="${L}"/><rect x="20" y="28" width="44" height="30" rx="4" fill="none" stroke="#0b1020" stroke-width="5"/><path d="M21 30l21 16 21-16" fill="none" stroke="#0b1020" stroke-width="5" stroke-linejoin="round"/></svg><b>รับข่าวทางอีเมล</b><span>แจ้งเตือนวันส่งของและเฟิร์มแวร์ใหม่</span></div></div>`, "", "data-animate")}
<p class="sd-n" data-animate>ติดต่อทีมขาย PIXEL NOVA ได้ทุกวันทำการ 10:00–19:00</p>`),
  ].join("\n"),
};
