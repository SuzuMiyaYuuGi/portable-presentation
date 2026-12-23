// Soft Neumorphism: one embossed device panel per slide, carrying real controls: a dial, a thermostat,
// toggles, sliders, a pill box, a groove with a ball and a keypad. Values sit where the control points.
import { shellCss, slide } from "./_shell.mjs";
const id = "neumorphism", S = `[data-style="${id}"]`;
const BG = "#e8edf5", K = "#1e293b", M = "#4a5a70", IN = "#4f46e5", TL = "#14b8a6", DK = "#c3cad6", LT = "#ffffff";
const N = 8, H = 672;
const f = (v) => (+v).toFixed(1);
const s = (n, section, body) => slide({ cls: "nm", brand: "CALM CIRCUIT · ตัวอย่าง", section, foot: "ผลนำร่อง 40 บ้าน ม.ค.–มิ.ย. 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);

// dial ticks
const ticks = Array.from({ length: 60 }, (_, i) => { const a = (i / 60) * Math.PI * 2, r0 = i % 5 ? 252 : 244; return `<path d="M${f(280 + r0 * Math.cos(a))} ${f(280 + r0 * Math.sin(a))}L${f(280 + 262 * Math.cos(a))} ${f(280 + 262 * Math.sin(a))}"/>`; }).join("");

// thermostat: 270° sweep from 18 to 32 °C
const T0 = 18, T1 = 32, ang = (v) => (135 + ((v - T0) / (T1 - T0)) * 270) * Math.PI / 180;
const pt = (cx, cy, r, a) => `${f(cx + r * Math.cos(a))} ${f(cy + r * Math.sin(a))}`;
const arc = (a, b, r = 180, cx = 250, cy = 290) => `M${pt(cx, cy, r, a)}A${r} ${r} 0 ${b - a > Math.PI ? 1 : 0} 1 ${pt(cx, cy, r, b)}`;
const NOW = 25.4;
const thermo = `<path d="${arc(ang(T0), ang(T1))}" fill="none" stroke="${DK}" stroke-width="34" stroke-linecap="round"/><path d="${arc(ang(T0), ang(T1))}" fill="none" stroke="#dde3ec" stroke-width="26" stroke-linecap="round"/><path d="${arc(ang(24), ang(26))}" fill="none" stroke="${TL}" stroke-width="26"/>`
  + [18, 22, 26, 30].map((v) => `<path d="M${pt(250, 290, 214, ang(v))}L${pt(250, 290, 226, ang(v))}" stroke="${M}" stroke-width="2"/>`).join("")
  + `<circle cx="${pt(250, 290, 180, ang(NOW)).split(" ")[0]}" cy="${pt(250, 290, 180, ang(NOW)).split(" ")[1]}" r="20" fill="${BG}" stroke="${IN}" stroke-width="5"/>`;

const toggles = [["ไฟทางเดินอัตโนมัติ", "สว่าง 5% เมื่อเท้าแตะพื้น", 1], ["แจ้งเตือนลุกจากเตียง", "ส่งถึงลูกหลานเมื่อไม่กลับเตียงใน 15 นาที", 1], ["ปรับแอร์ตามการนอน", "ลดลง 1 องศาหลังหลับลึก", 1], ["สายรัดวัดชีพจร", "อ่านค่าทุก 10 นาที", 1], ["กล้องในห้องนอน", "ไม่ติดตั้ง เพื่อความเป็นส่วนตัว", 0], ["เสียงเตือนดัง", "ใช้การสั่นที่ข้อมือแทน", 0], ["บันทึกเสียงพูด", "ไม่เก็บเสียงใด ๆ", 0], ["แบตสำรอง", "ทำงานต่อได้ 8 ชั่วโมงเมื่อไฟดับ", 1]];
const sliders = [["นอนหลับสบาย", 8.6], ["ลูกหลานวางใจ", 9.1], ["ใช้งานง่าย", 7.4], ["เงียบ ไม่รบกวน", 8.2], ["ค่าใช้จ่ายคุ้ม", 6.8]];
const days = [["จ", 96], ["อ", 94], ["พ", 97], ["พฤ", 92], ["ศ", 88], ["ส", 81], ["อา", 85]];
const steps = [[150, 432, "สำรวจบ้าน", "วันที่ 1 · 45 นาที วัดห้องและปลั๊ก"], [450, 292, "ติดตั้ง", "วันที่ 3 · 3 ชั่วโมง เจาะผนังไม่เกิน 6 จุด"], [750, 432, "สอนใช้งาน", "วันที่ 4 และ 10 · ลูกหลานร่วมด้วยหนึ่งคน"], [1050, 292, "ติดตามผล", "30 วัน · โทรถามทุกวันจันทร์"]];
const groove = `M${steps.map(([x, y]) => `${x} ${y}`).reduce((d, p, i, a) => i ? `${d}C${+a[i - 1].split(" ")[0] + 150} ${a[i - 1].split(" ")[1]} ${+p.split(" ")[0] - 150} ${p.split(" ")[1]} ${p}` : p, "")}`;
const keys = [["1", "ราคา", "ชุดเริ่มต้น 18,900 บาท ติดตั้งฟรี ค่าบริการรายเดือน 390 บาท รวมสายด่วน 24 ชั่วโมง"], ["2", "ติดตั้ง", "ใช้เวลา 3 ชั่วโมง ไม่ต้องเดินสายใหม่ เจาะผนังไม่เกิน 6 จุด"], ["3", "ความเป็นส่วนตัว", "ไม่มีกล้องและไม่บันทึกเสียง เก็บเฉพาะเวลาเคลื่อนไหวและอุณหภูมิ"], ["4", "ไฟดับ", "แบตสำรองทำงานต่อ 8 ชั่วโมง ไฟทางเดินยังติดตามปกติ"], ["5", "อินเทอร์เน็ต", "มีซิมสำรองในกล่องควบคุม ส่งแจ้งเตือนได้แม้ไวไฟบ้านล่ม"], ["6", "ลูกหลาน", "เพิ่มผู้รับแจ้งเตือนได้สูงสุด 4 คนผ่านแอป"], ["7", "ประกัน", "รับประกันอุปกรณ์ 2 ปี เปลี่ยนเครื่องใหม่ภายใน 48 ชั่วโมง"], ["8", "ยกเลิก", "แจ้งล่วงหน้า 30 วัน ถอดอุปกรณ์ให้ฟรีและอุดรูผนัง"], ["9", "ขยายผล", "เปิดรับ 200 บ้านรอบถัดไป เริ่มติดตั้ง 1 สิงหาคม 2570"]];

export default {
  id, name: "Soft Neumorphism", category: "health", register: "corporate", transition: "zoom",
  fonts: "https://fonts.googleapis.com/css2?family=Nunito+Sans:wght@400;700;800;900&family=Sarabun:wght@400;500;600;700&display=swap",
  icons: [["power", "bold"]],
  routing: {
    useWhen: "อุปกรณ์สุขภาพ สมาร์ตโฮม แอปดูแลผู้สูงอายุ รายงานผลนำร่องที่อยากให้ตัวเลขดูจับต้องได้",
    fonts: "Nunito Sans EN · Sarabun TH",
    grammar: "แผงอุปกรณ์นูนหนึ่งแผงต่อหน้า ปุ่มหมุน เทอร์โมสแตต สวิตช์ แถบเลื่อน กล่องยาเจ็ดวัน ร่องลูกบอล และแป้นกด",
    avoid: "การ์ดเรียงกริด สีเข้มตัดกันแรง และตารางยาว",
  },
  css: shellCss(id, { a1: IN, a2: "#334155", a3: TL, bg0: BG, bg1: "#eef2f8", ink: K, muted: M, line: "rgba(82,97,118,.18)", soft: "#dce3ed" },
    { display: '"Nunito Sans","Sarabun",sans-serif', stage: H, sans: '"Sarabun","Nunito Sans",sans-serif' }) + String.raw`
html${S}${S} .header{left:40px;top:22px;padding:0;background:none}
${S} .header .mark{width:34px;height:34px;min-width:34px;border-radius:50%;background:${BG};color:${IN};box-shadow:4px 4px 8px ${DK},-4px -4px 8px ${LT}}
${S} .brand-text strong{font:800 13px/1.4 "Nunito Sans",var(--sans);letter-spacing:.1em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} h1{font:700 38px/1.4 var(--sans)}
${S} h2{font:700 36px/1.4 var(--sans)}
${S} h3{font:600 19px/1.45 var(--sans)}
${S} p{font-size:17px;color:${M}}
${S} .nm-up{background:${BG};box-shadow:14px 14px 30px ${DK},-14px -14px 30px ${LT}}
${S} .nm-in{background:${BG};box-shadow:inset 7px 7px 14px ${DK},inset -7px -7px 14px ${LT}}
${S} .nm-panel{border-radius:44px}
${S} .nm-en{font:800 14px/1.4 "Nunito Sans","Sarabun",sans-serif;letter-spacing:.16em;color:${IN};margin-bottom:6px}
${S} .nm-num{font:800 44px/1.3 "Nunito Sans","Sarabun",sans-serif;color:${K}}
@keyframes nmIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:nmIn;animation-duration:.7s}

/* 1 · dial */
${S} .nm-dial{left:360px;top:56px;width:560px;height:560px;border-radius:50%}
${S} .nm-dial svg{position:absolute;inset:0;width:100%;height:100%}
${S} .nm-knob{position:absolute;inset:100px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px}
${S} .nm-knob p{font-size:16px;margin-top:6px}
${S} .nm-led{position:absolute;left:272px;top:52px;width:16px;height:16px;border-radius:50%;background:${TL};box-shadow:0 0 10px ${TL}}
${S} .c1{left:40px;top:520px;width:300px}
${S} .c1r{left:960px;top:520px;width:280px;text-align:right}
/* 2 · thermostat */
${S} .nm-th{left:340px;top:50px;width:900px;height:590px}
${S} .nm-th svg{position:absolute;left:20px;top:10px;width:500px;height:560px}
${S} .nm-now{position:absolute;left:150px;top:236px;width:240px;text-align:center}
${S} .nm-now b{display:block;font:800 72px/1.2 "Nunito Sans","Sarabun",sans-serif;color:${K};margin-bottom:8px}
${S} .nm-scale{position:absolute;left:118px;top:446px;width:318px;display:flex;justify-content:space-between;font:700 15px "Nunito Sans","Sarabun",sans-serif;color:${M}}
${S} .nm-facts{position:absolute;left:540px;top:110px;width:320px}
${S} .nm-facts div{padding:16px 0;border-bottom:2px solid #d5dce7}
${S} .nm-facts b{font:800 30px/1.3 "Nunito Sans","Sarabun",sans-serif;color:${IN}}
${S} .nm-facts p{font-size:16px}
/* 3 · toggles */
${S} .nm-tg{left:40px;top:196px;width:1200px;height:440px;padding:40px 44px;display:grid;grid-template-columns:repeat(4,1fr);gap:28px 36px}
${S} .nm-t{display:grid;grid-template-columns:auto 1fr;gap:4px 16px;align-content:start}
${S} .nm-t i{grid-row:span 2;position:relative;width:80px;height:40px;border-radius:20px;margin-top:4px}
${S} .nm-t i::after{content:"";position:absolute;left:5px;top:5px;width:30px;height:30px;border-radius:50%;background:${BG};box-shadow:3px 3px 6px ${DK},-2px -2px 5px ${LT}}
${S} .nm-t.on i{background:${TL};box-shadow:inset 4px 4px 8px #0f8f81,inset -3px -3px 8px #4fd8c9}
${S} .nm-t.on i::after{left:45px}
${S} .nm-t h3{font-size:18px}
${S} .nm-t p{font-size:15px;line-height:1.45}
${S} .nm-t b{font:800 13px/1.4 "Nunito Sans","Sarabun",sans-serif;letter-spacing:.1em;color:${M}}
${S} .nm-t.on b{color:#08655b}
/* 4 · slider console */
${S} .nm-sl{left:460px;top:44px;width:780px;height:600px;display:flex;justify-content:space-around;padding:36px 30px 0}
${S} .nm-s{position:relative;width:130px;text-align:center}
${S} .nm-s .v{font:800 34px/1.3 "Nunito Sans","Sarabun",sans-serif;color:${K}}
${S} .nm-s .g{position:relative;margin:12px auto 0;width:30px;height:360px;border-radius:15px}
${S} .nm-s .fl{position:absolute;left:7px;right:7px;bottom:7px;border-radius:8px;background:${TL}}
${S} .nm-s .kb{position:absolute;left:-23px;width:76px;height:34px;border-radius:17px;background:${BG};box-shadow:6px 6px 12px ${DK},-6px -6px 12px ${LT}}
${S} .nm-s .kb::after{content:"";position:absolute;left:22px;right:22px;top:15px;height:4px;border-radius:2px;background:${IN}}
${S} .nm-s p{margin-top:22px;font-size:16px;line-height:1.4;color:${K}}
${S} .c4{left:40px;top:120px;width:380px}
/* 5 · pill organiser */
${S} .nm-box{left:40px;top:214px;width:1200px;height:316px;padding:30px;display:grid;grid-template-columns:repeat(7,1fr);gap:22px}
${S} .nm-day{position:relative;border-radius:26px;text-align:center;padding-top:16px}
${S} .nm-day b{font:800 20px/1.3 var(--sans);color:${K}}
${S} .nm-day .lv{position:absolute;left:10px;right:10px;bottom:10px;border-radius:18px;background:rgba(79,70,229,.16)}
${S} .nm-day .pc{position:absolute;left:0;right:0;bottom:24px;font:800 30px/1.3 "Nunito Sans","Sarabun",sans-serif;color:${IN}}
${S} .nm-day .pl{position:absolute;left:50%;top:62px;transform:translateX(-50%);display:flex;gap:6px}
${S} .nm-day .pl i{width:14px;height:30px;border-radius:7px;background:linear-gradient(${IN} 50%,#fff 50%);box-shadow:2px 2px 4px ${DK}}
${S} .nm-day.we .pc{color:#b4231b}
${S} .c5{left:40px;top:60px;width:900px}
${S} .c5b{left:40px;top:566px;width:1000px}
/* 6 · groove */
${S} .nm-gr{left:40px;top:76px;width:1200px;height:572px}
${S} .nm-gr svg{position:absolute;inset:0;width:100%;height:100%}
${S} .nm-stop{position:absolute;width:290px;text-align:center}
${S} .nm-stop b{font:800 15px/1.4 "Nunito Sans","Sarabun",sans-serif;color:${IN};letter-spacing:.1em}
${S} .nm-stop p{font-size:15px;line-height:1.45}
${S} .c6{position:absolute;left:56px;top:48px;width:620px}
/* 7 · keypad */
${S} .nm-kp{left:40px;top:76px;width:1200px;height:572px}
${S} .nm-kp [role=tablist]{position:absolute;left:60px;top:190px;width:400px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin:0}
${S} .nm-kp [role=tab]{height:96px;border:0;border-radius:24px;background:${BG};box-shadow:8px 8px 16px ${DK},-8px -8px 16px ${LT};display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0;padding:6px;font:600 15px/1.35 var(--sans);color:${K}}
${S} .nm-kp [role=tab] b{font:800 26px/1.1 "Nunito Sans","Sarabun",sans-serif;color:${IN}}
${S} .nm-kp [role=tab][aria-selected=true]{background:${BG};color:${K};box-shadow:inset 6px 6px 12px ${DK},inset -6px -6px 12px ${LT}}
${S} .nm-scr{position:absolute;left:520px;top:46px;width:620px;height:480px;border-radius:30px;padding:48px 50px}
${S} .nm-scr [role=tabpanel] h3{font-size:30px;line-height:1.4;margin:6px 0 12px}
${S} .nm-scr [role=tabpanel] p{font-size:20px;line-height:1.65;color:${K}}
${S} .nm-kt{position:absolute;left:60px;top:56px;width:420px}
/* 8 · one button */
${S} .nm-btn{left:440px;top:96px;width:400px;height:400px;border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:20px 20px 44px ${DK},-20px -20px 44px ${LT}}
${S} .nm-btn::before{content:"";position:absolute;inset:34px;border-radius:50%;box-shadow:inset 6px 6px 14px ${DK},inset -6px -6px 14px ${LT}}
${S} .nm-btn h2{position:relative;font-size:34px}
${S} .nm-btn p{position:relative;font-size:16px}
${S} .c8{left:340px;top:548px;width:600px;text-align:center}

@media(max-width:720px){
  ${S} h1{font-size:30px}${S} h2{font-size:28px}
  ${S} .nm-dial{width:330px!important;height:330px;margin:0 auto;padding:0!important}
  ${S} .nm-knob{inset:56px;padding:10px}${S} .nm-knob h1{font-size:22px}${S} .nm-knob p{font-size:13px}
  ${S} .nm-led{left:157px;top:24px}
  ${S} .c1r{text-align:left}
  ${S} .nm-th,${S} .nm-tg,${S} .nm-sl,${S} .nm-box,${S} .nm-gr,${S} .nm-kp{height:auto;margin:0 14px;padding:20px!important;border-radius:28px}
  ${S} .nm-th svg{position:relative;left:auto;top:auto;width:100%;height:300px}
  ${S} .nm-now{left:0;right:0;width:auto;top:110px}${S} .nm-now b{font-size:52px}
  ${S} .nm-scale{position:static;width:auto;margin:0 30px}
  ${S} .nm-facts{position:static;width:auto}
  ${S} .nm-tg{grid-template-columns:1fr;gap:18px}
  ${S} .nm-sl{gap:4px;padding:20px 8px!important}${S} .nm-s{width:19%}${S} .nm-s p{font-size:13px}${S} .nm-s .kb{left:-12px;width:54px}${S} .nm-s .kb::after{left:14px;right:14px}${S} .nm-s .g{height:200px}${S} .nm-s .v{font-size:26px}
  ${S} .c4,${S} .c5{order:-1}
  ${S} .nm-box{grid-template-columns:repeat(4,1fr);gap:12px}${S} .nm-day{height:190px}
  ${S} .nm-gr svg{display:none}
  ${S} .c6,${S} .nm-stop{position:static;width:auto;text-align:left;margin-bottom:14px}
  ${S} .nm-kp [role=tablist]{position:static;width:auto;gap:12px}
  ${S} .nm-kp [role=tab]{height:80px}
  ${S} .nm-scr,${S} .nm-kt{position:static;width:auto;height:auto;margin-top:18px;padding:22px}
  ${S} .nm-scr [role=tabpanel] h3{font-size:22px}${S} .nm-scr [role=tabpanel] p{font-size:17px}
  ${S} .nm-btn{width:280px!important;height:280px;margin:20px auto;padding:0!important}
}
`,
  slides: [
    s(1, "ผลนำร่อง", `
<div class="nm-dial nm-in" data-animate><svg viewBox="0 0 560 560" aria-hidden="true"><g stroke="#aab4c3" stroke-width="2.5" stroke-linecap="round">${ticks}</g></svg><div class="nm-knob nm-up"><p class="nm-en">CALM CIRCUIT</p><h1 data-words>ห้องนอน<br>ที่ดูแลตัวเองได้</h1><p>ผลนำร่อง 40 บ้าน</p></div><i class="nm-led" aria-hidden="true"></i></div>
<div class="c1" data-animate><p>ชุดห้องนอนสำหรับผู้สูงอายุที่อยู่บ้านคนเดียว ทดลองใช้มกราคมถึงมิถุนายน 2570</p></div>
<div class="c1r" data-animate><p class="nm-num">5,920</p><p>คืนที่ระบบดูแลรวมกัน</p></div>`),
    s(2, "อุณหภูมิ", `
<div style="left:40px;top:130px;width:270px" data-animate><p class="nm-en">THERMOSTAT</p><h2 data-words>ไม่ต้องลุก<br>ไปปรับแอร์</h2><p style="margin-top:10px">ระบบอ่านอุณหภูมิทุก 5 นาที และปรับเองตลอดคืน</p></div>
<div class="nm-th nm-panel nm-up" data-animate><svg viewBox="0 0 500 560" role="img" aria-label="มาตรวัดอุณหภูมิ 18 ถึง 32 องศา ช่วงเป้าหมาย 24 ถึง 26 องศา ค่าปัจจุบัน 25.4 องศา">${thermo}</svg>
<div class="nm-now"><b>${NOW}°</b><p>เฉลี่ยทั้งคืน</p></div><div class="nm-scale" aria-hidden="true"><span>18°</span><span>32°</span></div>
<div class="nm-facts"><div><b>24–26°C</b><p>ช่วงเป้าหมายที่แพทย์ประจำโครงการแนะนำ</p></div><div><b>92%</b><p>ของชั่วโมงนอนทั้งหมดอยู่ในช่วงเป้าหมาย</p></div><div><b>3 ครั้ง</b><p>แอร์ปรับเองเฉลี่ยต่อคืน ไม่มีใครต้องลุก</p></div></div></div>`),
    s(3, "สวิตช์", `
<div style="left:40px;top:78px;width:1000px" data-animate><p class="nm-en">SETTINGS</p><h2 data-words>เปิดห้า ปิดสาม ตามที่ครอบครัวเลือก</h2></div>
<div class="nm-tg nm-panel nm-up" data-animate>${toggles.map(([t, d, on]) => `<div class="nm-t${on ? " on" : ""}"><i class="nm-in" aria-hidden="true"></i><b>${on ? "ON · เปิด" : "OFF · ปิด"}</b><div><h3>${t}</h3><p>${d}</p></div></div>`).join("")}</div>`),
    s(4, "ความพึงพอใจ", `
<div class="c4" data-animate><p class="nm-en">SCORE / 10</p><h2 data-words>คะแนนจาก<br>ผู้ใช้ 40 บ้าน</h2><p style="margin-top:10px">สอบถามผู้สูงอายุและลูกหลานบ้านละสองคน เมื่อครบหกเดือน ค่าใช้จ่ายยังเป็นจุดที่ต้องแก้</p></div>
<div class="nm-sl nm-panel nm-up" data-animate role="img" aria-label="คะแนนเต็ม 10 ${sliders.map(([t, v]) => t + " " + v).join(" ")}">${sliders.map(([t, v]) => `<div class="nm-s"><div class="v">${v}</div><div class="g nm-in"><i class="fl" style="height:calc(${f(v * 10)}% - 14px)"></i><i class="kb" style="bottom:calc(${f(v * 10)}% - 24px)"></i></div><p>${t}</p></div>`).join("")}</div>`),
    s(5, "เตือนกินยา", `
<div class="c5" data-animate><p class="nm-en">WEEK 12 · ON TIME</p><h2 data-words>กินยาตรงเวลาน้อยลงช่วงเสาร์อาทิตย์</h2></div>
<div class="nm-box nm-panel nm-up" data-animate role="img" aria-label="สัดส่วนการกินยาตรงเวลาในสัปดาห์ที่ 12 ${days.map(([d, v]) => d + " " + v + "%").join(" ")}">${days.map(([d, v], i) => `<div class="nm-day nm-in${i > 4 ? " we" : ""}"><i class="lv" style="height:${f(v * 2.2)}px"></i><b>${d}</b><span class="pl" aria-hidden="true"><i></i><i></i><i></i></span><span class="pc">${v}%</span></div>`).join("")}</div>
<div class="c5b" data-animate><p>เดือนกรกฎาคมจะเพิ่มสายโทรเตือนจากเจ้าหน้าที่ทุกเช้าวันเสาร์และอาทิตย์ เป้าหมายไม่ต่ำกว่า 90%</p></div>`),
    s(6, "ขั้นตอนติดตั้ง", `
<div class="nm-gr nm-panel nm-up" data-animate><svg viewBox="0 0 1200 572" aria-hidden="true"><g fill="none" stroke-linecap="round"><path d="${groove}" stroke="${DK}" stroke-width="52" transform="translate(4 4)"/><path d="${groove}" stroke="${LT}" stroke-width="52" transform="translate(-4 -4)"/><path d="${groove}" stroke="#dfe5ee" stroke-width="44"/></g>${steps.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="#cbd3df"/>`).join("")}<circle cx="${steps[2][0]}" cy="${steps[2][1]}" r="24" fill="${IN}"/><circle cx="${steps[2][0] - 7}" cy="${steps[2][1] - 8}" r="7" fill="#8e88ff"/></svg>
<div class="c6"><p class="nm-en">INSTALL · 30 DAYS</p><h2 data-words>สี่จุดหยุด จากวันสำรวจถึงวันปล่อยมือ</h2></div>
${steps.map(([x, y, t, d], i) => `<div class="nm-stop" style="left:${x - 145}px;top:${y + (i % 2 ? -142 : 40)}px"><b>0${i + 1}</b><h3>${t}</h3><p>${d}</p></div>`).join("")}</div>`),
    s(7, "คำถามที่พบบ่อย", `
<div class="nm-kp nm-panel nm-up tabs" data-animate><div class="nm-kt"><p class="nm-en">FAQ · PRESS A KEY</p><h2 data-words>กดหนึ่งปุ่ม<br>ได้หนึ่งคำตอบ</h2></div>
<div role="tablist" aria-label="หัวข้อคำถาม">${keys.map(([n, t], i) => `<button role="tab" id="nmk${n}" aria-controls="nmp${n}" aria-selected="${i === 0}"><b>${n}</b>${t}</button>`).join("")}</div>
<div class="nm-scr nm-in">${keys.map(([n, t, d], i) => `<div role="tabpanel" id="nmp${n}" aria-labelledby="nmk${n}"${i ? " hidden" : ""}><p class="nm-en">KEY ${n}</p><h3>${t}</h3><p>${d}</p></div>`).join("")}</div></div>`),
    s(8, "นัดสาธิต", `
<div class="nm-btn nm-up" data-animate><h2>นัดสาธิต<br>ที่บ้าน</h2><p>ฟรี 45 นาที</p></div>
<div class="c8" data-animate><p>โทร 02 000 0570 · รับนัดจันทร์ถึงเสาร์ เริ่มติดตั้งรอบใหม่ 1 สิงหาคม 2570</p></div>`),
  ].join("\n"),
};
