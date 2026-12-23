// Wellness Retreat: breathing circles. One huge soft circle changes size and place on every slide;
// copy sits inside it or touches its edge, centred and loose. Water, stones, leaves and a resting body.
import { shellCss, slide } from "./_shell.mjs";
const id = "wellnessretreat", S = `[data-style="${id}"]`;
const BG = "#eef5eb", K = "#2e443a", M = "#4b5e54", SAGE = "#52796f", BR = "#7f5539", LIME = "#d9ed92", W1 = "#d3e6df", W2 = "#a9cbbf";
const N = 8, H = 680;
const f = (v) => (+v).toFixed(1);
const orb = (x, y, d) => `<i class="wr-orb" aria-hidden="true" style="left:${x - d / 2}px;top:${y - d / 2}px;width:${d}px;height:${d}px"></i>`;
const s = (n, section, o, body) => slide({ cls: "wr", brand: "SLOW CURRENT · ตัวอย่าง", section, foot: "พักสามคืนริมน้ำ · 13–16 พฤษภาคม 2570 · ข้อมูลสมมติ", n, total: N }, orb(...o) + body, n === 1);

// cover: three stacked stones on a flat rock, reflected in still water
const stones = [[640, 452, 150, 26, "#6f6a5f"], [640, 410, 104, 30, "#8b8577"], [646, 360, 74, 26, "#a39c8c"], [638, 318, 46, 20, "#bdb6a5"]];
const ripples = Array.from({ length: 14 }, (_, i) => { const y = 486 + i * 13, w = 70 + ((i * 53) % 260), x = 640 - w / 2 + ((i % 3) - 1) * 40; return `<path d="M${x} ${y}h${w}" stroke="${i % 2 ? W2 : "#fff"}" stroke-width="2" stroke-linecap="round" opacity=".8"/>`; }).join("");

// the day: stations around the pond, angle from the time of day (06:00 at the top, 18 hours per lap)
const day = [[6, "โยคะริมน้ำ", "06:00"], [7.5, "อาหารเช้าจากสวน", "07:30"], [10, "เดินป่าไผ่ 3 กม.", "10:00"], [13, "นวดตามนัด", "13:00"], [16.5, "แช่น้ำแร่", "16:30"], [18.5, "อาหารเย็นรอบเดียว", "18:30"], [20.5, "ปิดไฟห้องพัก", "20:30"]];
const PX = 700, PY = 370, RX = 360, RY = 230;
const at = (t) => { const a = (-90 + ((t - 6) / 18) * 360) * Math.PI / 180; return [PX + RX * Math.cos(a), PY + RY * Math.sin(a), Math.cos(a), Math.sin(a)]; };
const dayLab = day.map(([t, txt, tm]) => {
  const [x, y, c, sn] = at(t);
  const top = sn > 0.5 ? y + 8 : sn < -0.5 ? y - 62 : y - 26;
  const pos = c > 0.25 ? `left:${f(x + 18)}px;top:${f(top)}px` : c < -0.25 ? `left:${f(x - 208)}px;top:${f(top)}px;text-align:right` : `left:${f(x - 95)}px;top:${f(sn < 0 ? y - 74 : y + 14)}px;text-align:center`;
  return `<div class="wr-st" data-animate style="${pos}"><b>${tm}</b><span>${txt}</span></div>`;
}).join("");

// care points on a seated body (figure at 440,124 scaled 1.1)
const fx = (x) => 440 + x * 1.1, fy = (y) => 124 + y * 1.1;
const care = [[250, 140, 950, 196, "คอและบ่า", "ประคบสมุนไพรอุ่น 20 นาที"], [200, 285, 400, 326, "เอวและหลังล่าง", "ยืดเหยียดช้าก่อนนอนทุกคืน"], [92, 345, 400, 470, "ข้อมือ", "พักจากหน้าจอวันละ 6 ชั่วโมง"], [306, 400, 950, 520, "เข่าและข้อเท้า", "แช่น้ำแร่ 38 องศา 15 นาที"]];

// treatments: line length = minutes (5 px per minute)
const menu = [["พักทั้งบ่ายริมน้ำ", "นวด ประคบ และแช่น้ำแร่", 120, "2,900"], ["นวดน้ำมันสมุนไพร", "ตะไคร้และขมิ้นจากสวน", 90, "1,800"], ["ประคบเกลือร้อน", "เน้นหลังและบ่า", 60, "1,200"], ["ฟังเสียงขันทองเหลือง", "นอนราบในศาลาริมน้ำ", 45, "700"], ["นวดฝ่าเท้า", "ก่อนอาหารเย็น", 30, "500"]];

// rooms as leaves: leaf length grows with the square root of floor area
const rooms = [["ห้องริมไผ่", 28, "3,900", 300, -10], ["ห้องริมน้ำ", 36, "4,900", 640, 0], ["บ้านเดี่ยวสองห้อง", 52, "7,400", 980, 10]];
const leaf = ([, a, , cx, rot]) => {
  const L = 62 * Math.sqrt(a), w = L * 0.3; let v = "";
  for (let k = 1; k < 7; k++) { const y = -L * k / 7.4, sp = w * Math.sin(Math.PI * k / 7.4) * .95; v += `<path d="M0 ${f(y)}Q${f(sp * .5)} ${f(y - 14)} ${f(sp)} ${f(y - 34)}M0 ${f(y)}Q${f(-sp * .5)} ${f(y - 14)} ${f(-sp)} ${f(y - 34)}"/>`; }
  return `<g transform="translate(${cx} 520) rotate(${rot})"><path d="M0 0C${f(w * 1.7)} ${f(-L * .28)} ${f(w * 1.2)} ${f(-L * .8)} 0 ${f(-L)}C${f(-w * 1.2)} ${f(-L * .8)} ${f(-w * 1.7)} ${f(-L * .28)} 0 0z" fill="${a > 40 ? SAGE : a > 30 ? "#7ea38f" : "#a6c4a5"}"/><g fill="none" stroke="${BG}" stroke-width="2" stroke-linecap="round" opacity=".75"><path d="M0 0V${f(-L * .97)}"/>${v}</g><path d="M0 0v22" stroke="${BR}" stroke-width="4" stroke-linecap="round"/></g>`;
};

// sleep: water height = hours (400 px = 9 hours)
const glasses = [["ก่อนมาพัก", 5.4, 420], ["คืนที่สาม", 7.1, 660]];
const glass = ([, h, x]) => {
  const top = 540 - (h / 9) * 400, ticks = Array.from({ length: 9 }, (_, i) => `<path d="M${x + 6} ${540 - (i + 1) * 400 / 9}h14"/>`).join("");
  return `<rect x="${x}" y="140" width="200" height="400" rx="26" fill="#f7fbf5" stroke="${W2}" stroke-width="3"/><path d="M${x + 3} ${f(top)}q25 -8 50 0t50 0 50 0 47 0V514q0 23-23 23H${x + 26}q-23 0-23-23z" fill="${W2}"/><path d="M${x + 3} ${f(top)}q25 -8 50 0t50 0 50 0 47 0" fill="none" stroke="#fff" stroke-width="3"/><g stroke="${SAGE}" stroke-width="2">${ticks}</g>`;
};

export default {
  id, name: "Wellness Retreat", category: "health", register: "luxury", transition: "iris",
  fonts: "https://fonts.googleapis.com/css2?family=Cormorant:ital,wght@0,500;0,600;1,500&family=Anuphan:wght@300;400;500&display=swap",
  icons: [["flower-lotus", "light"]],
  routing: {
    useWhen: "รีทรีต สปา คลินิกสุขภาพ โปรแกรมพักผ่อน งานที่ต้องการให้ผู้ฟังหายใจช้าลง",
    fonts: "Cormorant EN · Anuphan TH",
    grammar: "วงกลมนุ่มขนาดใหญ่เปลี่ยนตำแหน่งทุกหน้า ข้อความอยู่ในวงหรือแตะขอบวง จัดกลาง น้ำ หิน ใบไม้ และร่างกายที่นั่งนิ่ง",
    avoid: "การ์ดเรียงแถว ตารางแน่น และสีสดตัดกันแรง",
  },
  css: shellCss(id, { a1: SAGE, a2: BR, a3: LIME, bg0: BG, bg1: "#fbfdf7", ink: K, muted: M, line: "rgba(46,68,58,.18)", soft: "#dce9d2" },
    { display: '"Cormorant","Anuphan",serif', stage: H, sans: '"Anuphan",sans-serif' }) + String.raw`
html${S}${S} .header{left:0;right:0;top:22px;padding:0;justify-content:center;background:none}
html${S}${S} .footer{left:0;right:0;justify-content:center}
${S} .header .mark{width:28px;height:28px;min-width:28px;color:${SAGE}}
${S} .brand-text strong{font:600 15px/1.3 "Cormorant",var(--sans);letter-spacing:.2em}
${S} .brand-text span{font-size:13px;color:${M}}
${S} h1{font:400 50px/1.4 var(--sans);letter-spacing:.01em}
${S} h2{font:400 34px/1.45 var(--sans)}
${S} h3{font:500 19px/1.45 var(--sans)}
${S} p{font-size:17px;font-weight:300;color:${M};line-height:1.65}
${S} .wr-orb{display:block;border-radius:50%;background:radial-gradient(circle,rgba(217,237,146,.62) 0,rgba(217,237,146,.38) 52%,rgba(217,237,146,0) 71%)}
${S} .wr-c{text-align:center}
${S} .wr-num{font:500 64px/1.3 "Cormorant","Anuphan",serif;color:${K}}
${S} .wr-it{font:italic 500 20px/1.4 "Cormorant","Anuphan",serif;letter-spacing:.06em;color:${SAGE}}
@keyframes wrIn{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:wrIn;animation-duration:1.4s;animation-timing-function:ease-out}

/* 1 · horizon and stones */
${S} .wr-sea{left:0;top:0;width:1280px;height:${H}px}
${S} .c1{left:290px;top:84px;width:700px}
/* 2 · breath */
${S} .wr-breath{left:0;top:0;width:1280px;height:${H}px}
${S} .wr-b{width:240px;text-align:center}
${S} .wr-b .wr-num{font-size:56px;line-height:1}
${S} .wr-b span{display:block;font-size:16px;line-height:1.5}
/* 3 · pond */
${S} .wr-pond{left:0;top:0;width:1280px;height:${H}px}
${S} .wr-st{width:190px}
${S} .wr-st b{display:block;font:600 22px/1.3 "Cormorant","Anuphan",serif;color:#3f6359}
${S} .wr-st span{display:block;font-size:16px;line-height:1.45}
/* 4 · body */
${S} .wr-body{left:0;top:0;width:1280px;height:${H}px}
${S} .wr-cp{width:290px}
${S} .wr-cp p{font-size:16px}
/* 5 · treatments */
${S} .wr-menu{left:120px;top:170px;width:1080px;list-style:none;margin:0;padding:0}
${S} .wr-menu li{display:grid;grid-template-columns:360px 1fr;align-items:center;height:88px}
${S} .wr-menu h3 small{font:italic 500 19px "Cormorant","Anuphan",serif;color:${BR};margin-left:8px}
${S} .wr-menu p{font-size:15px}
${S} .wr-len{position:relative;height:2px;background:${SAGE};width:calc(var(--m) * 5px)}
${S} .wr-len::before{content:"";position:absolute;left:-5px;top:-5px;width:12px;height:12px;border-radius:50%;background:${BG};border:2px solid ${SAGE};box-sizing:border-box}
${S} .wr-len::after{content:"";position:absolute;right:-6px;top:-6px;width:14px;height:14px;border-radius:50%;background:${SAGE}}
${S} .wr-len b{position:absolute;left:calc(100% + 18px);top:-17px;white-space:nowrap;font:600 24px/1.3 "Cormorant","Anuphan",serif;color:${K}}
/* 6 · leaves */
${S} .wr-leaves{left:0;top:0;width:1280px;height:${H}px}
${S} .wr-room{width:280px;text-align:center;top:556px}
${S} .wr-room h3{font-size:18px}
${S} .wr-room p{font-size:15px}
/* 7 · water levels */
${S} .wr-glass{left:0;top:0;width:1280px;height:${H}px}
${S} .wr-lv{width:300px}
/* 8 · towel tag */
${S} .wr-tagart{left:340px;top:76px;width:600px;height:560px}
${S} .wr-note{left:470px;top:338px;width:340px;text-align:center}

@media(max-width:720px){
  ${S} .content>.wr-orb{position:absolute!important;left:50%!important;top:-40px!important;width:340px!important;height:340px!important;margin-left:-170px;padding:0!important;z-index:-1}
  ${S} h1{font-size:36px}${S} h2{font-size:27px}
  ${S} .wr-sea,${S} .wr-breath,${S} .wr-pond,${S} .wr-body,${S} .wr-leaves,${S} .wr-glass{height:300px;padding:0}
  ${S} .wr-tagart{height:220px;padding:0}
  ${S} .c1,${S} .wr-t{order:-1}
  ${S} .wr-b,${S} .wr-st,${S} .wr-cp,${S} .wr-room,${S} .wr-lv{text-align:left!important;margin:0 22px 10px;padding:10px 0 10px 16px!important;border-left:3px solid ${SAGE}}
  ${S} .wr-menu li{grid-template-columns:1fr;height:auto;padding:12px 0;gap:10px}
  ${S} .wr-len{width:calc(var(--m) * 1.6px)}
  ${S} .wr-note{background:#fbfdf7;margin:0 22px;padding:18px!important}
}
`,
  slides: [
    s(1, "พักสามคืน", [640, 250, 640], `
<svg class="d wr-sea" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><rect y="470" width="1280" height="${H - 470}" fill="${W1}"/><path d="M0 470H1280" stroke="${W2}" stroke-width="2"/>${ripples}
<g opacity=".28" transform="translate(0 942) scale(1 -1)">${stones.map(([x, y, rx, ry, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/>`).join("")}</g>
${stones.map(([x, y, rx, ry, c]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}"/><path d="M${x - rx * .55} ${y - ry * .45}q${rx * .5} -${ry * .55} ${rx * 1.05} -${ry * .1}" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`).join("")}</svg>
<div class="c1 wr-c" data-animate><p class="wr-it">Slow Current Retreat</p><h1 data-words>ปล่อยให้วันไหลช้าลง</h1><p style="margin-top:8px">สามคืนริมน้ำ รับ 12 คน วันที่ 13–16 พฤษภาคม 2570</p></div>`),
    s(2, "หายใจ", [640, 400, 560], `
<svg class="d wr-breath" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="วงกลมสามวง ขนาดตามจำนวนวินาที หายใจเข้า 4 กลั้น 7 หายใจออก 8">${[[300, 4], [640, 7], [980, 8]].map(([x, sec], i) => `<circle cx="${x}" cy="400" r="${sec * 18}" fill="${i === 1 ? "#fbfdf7" : "none"}" stroke="${SAGE}" stroke-width="${i === 1 ? 2 : 1.5}" ${i === 2 ? 'stroke-dasharray="3 7"' : ""}/>`).join("")}<path d="M380 400h96M808 400h28" stroke="${SAGE}" stroke-width="1.5" stroke-dasharray="2 6"/></svg>
<div class="wr-t wr-c" style="left:340px;top:70px;width:600px" data-animate><h2 data-words>ก่อนนอนทุกคืน<br>หายใจแบบ 4–7–8</h2></div>
${[[300, 4, "หายใจเข้าทางจมูก"], [640, 7, "กลั้นไว้นิ่งนิ่ง"], [980, 8, "ผ่อนออกทางปาก"]].map(([x, sec, t]) => `<div class="wr-b" data-animate style="left:${x - 120}px;top:362px"><div class="wr-num">${sec}</div></div><div class="wr-b" data-animate style="left:${x - 120}px;top:${400 + sec * 18 + 14}px"><span>${sec} วินาที · ${t}</span></div>`).join("")}`),
    s(3, "หนึ่งวัน", [PX, PY, 600], `
<svg class="d wr-pond" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="หนึ่งวันเดินรอบบ่อน้ำ ${day.map((d) => d[2] + " " + d[1]).join(" ")}"><ellipse cx="${PX}" cy="${PY}" rx="${RX}" ry="${RY}" fill="none" stroke="${BR}" stroke-width="2" stroke-dasharray="1 9" stroke-linecap="round"/><ellipse cx="${PX}" cy="${PY}" rx="290" ry="170" fill="${W1}"/>${[0, 1, 2].map((i) => `<ellipse cx="${PX}" cy="${PY}" rx="${250 - i * 44}" ry="${144 - i * 26}" fill="none" stroke="#fff" stroke-width="1.5" opacity=".7"/>`).join("")}${day.map(([t]) => { const [x, y] = at(t); return `<circle cx="${f(x)}" cy="${f(y)}" r="8" fill="${BG}" stroke="${SAGE}" stroke-width="2.5"/>`; }).join("")}</svg>
<div class="wr-t wr-c" style="left:${PX - 200}px;top:300px;width:400px" data-animate><h2 data-words>หนึ่งวัน<br>เดินรอบบ่อหนึ่งรอบ</h2></div>
${dayLab}`),
    s(4, "ร่างกาย", [660, 400, 556], `
<svg class="d wr-body" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ร่างนั่งขัดสมาธิ มีจุดดูแลสี่จุด คอและบ่า เอวและหลังล่าง ข้อมือ เข่าและข้อเท้า"><g transform="translate(440 124) scale(1.1)" fill="${SAGE}"><circle cx="200" cy="66" r="44"/><rect x="184" y="100" width="32" height="40" rx="10"/><path d="M110 150q90-26 180 0 14 6 10 30l-28 150H128l-28-150q-4-24 10-30z"/><path d="M40 410q-20-66 60-76h200q80 10 60 76z" fill="#7ea38f"/><g fill="none" stroke="${SAGE}" stroke-width="32" stroke-linecap="round"><path d="M116 168Q72 260 96 340"/><path d="M284 168Q328 260 304 340"/></g><circle cx="98" cy="350" r="20"/><circle cx="302" cy="350" r="20"/></g>
<g stroke="${BR}" stroke-width="1.5" fill="none">${care.map(([x, y, lx, ly]) => `<path d="M${f(fx(x))} ${f(fy(y))}L${lx > 600 ? lx - 14 : lx + 14} ${ly + 22}"/>`).join("")}</g>
${care.map(([x, y]) => `<circle cx="${f(fx(x))}" cy="${f(fy(y))}" r="11" fill="${LIME}" stroke="${BR}" stroke-width="2.5"/>`).join("")}</svg>
<div class="wr-t" style="left:80px;top:80px;width:420px" data-animate><h2 data-words>สี่จุดที่เราดูแล<br>ตลอดสามคืน</h2></div>
${care.map(([, , lx, ly, t, d]) => `<div class="wr-cp" data-animate style="left:${lx > 600 ? lx : lx - 290}px;top:${ly}px;${lx > 600 ? "" : "text-align:right"}"><h3>${t}</h3><p>${d}</p></div>`).join("")}`),
    s(5, "ทรีตเมนต์", [190, 120, 520], `
<div class="wr-t" style="left:120px;top:62px;width:700px" data-animate><h2 data-words>เลือกตามเวลาที่คุณมี</h2><p>ความยาวเส้นเท่ากับเวลา ราคาต่อคน รวมชาสมุนไพรหลังนวด</p></div>
<ul class="wr-menu" data-animate>${menu.map(([t, d, m, pr]) => `<li><div><h3>${t}<small>฿${pr}</small></h3><p>${d}</p></div><div class="wr-len" style="--m:${m}"><b>${m} นาที</b></div></li>`).join("")}</ul>`),
    s(6, "ห้องพัก", [980, 330, 600], `
<svg class="d wr-leaves" viewBox="0 0 1280 ${H}" role="img" aria-label="ห้องพักสามแบบเป็นใบไม้ ขนาดตามพื้นที่ 28 36 และ 52 ตารางเมตร">${rooms.map(leaf).join("")}</svg>
<div class="wr-t" style="left:60px;top:56px;width:340px" data-animate><h2 data-words>ใบใหญ่ขึ้น<br>ห้องกว้างขึ้น</h2></div>
${rooms.map(([t, a, pr, cx]) => `<div class="wr-room" data-animate style="left:${cx - 140}px"><h3>${t} · ${a} ตร.ม.</h3><p>${pr} บาทต่อคืน รวมอาหารสามมื้อ</p></div>`).join("")}`),
    s(7, "ผลหลังสามคืน", [760, 360, 620], `
<svg class="d wr-glass" viewBox="0 0 1280 ${H}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="ชั่วโมงนอนเฉลี่ย ก่อนมาพัก 5.4 ชั่วโมง คืนที่สาม 7.1 ชั่วโมง">${glasses.map(glass).join("")}</svg>
<div class="wr-t wr-c" style="left:240px;top:72px;width:800px" data-animate><h2 data-words>คืนที่สาม นอนนานขึ้นเกือบสองชั่วโมง</h2></div>
<div class="wr-lv" style="left:100px;top:300px;text-align:right" data-animate><div class="wr-num">5.4 <small style="font-size:24px">ชม.</small></div><h3>ก่อนมาพัก</h3><p>ตื่นกลางดึกเฉลี่ย 3 ครั้ง</p></div>
<div class="wr-lv" style="left:890px;top:224px" data-animate><div class="wr-num">7.1 <small style="font-size:24px">ชม.</small></div><h3>คืนที่สาม</h3><p>ตื่นกลางดึกเฉลี่ย 1 ครั้ง จากแขก 12 คนรอบเดือนเมษายน</p></div>`),
    s(8, "จองที่พัก", [640, 330, 560], `
<svg class="d wr-tagart" viewBox="0 0 600 560" aria-hidden="true"><rect x="150" y="34" width="300" height="56" rx="28" fill="#f7f1e6"/><ellipse cx="150" cy="62" rx="16" ry="28" fill="#eadfcb"/><path d="M190 46h220M190 78h220" stroke="#e2d6c0" stroke-width="2"/><path d="M300 90v116" stroke="${BR}" stroke-width="2"/><path d="M150 236q0-30 30-30h240q30 0 30 30v228q0 30-30 30H180q-30 0-30-30z" fill="#fbfdf7" stroke="${W2}" stroke-width="2"/><circle cx="300" cy="234" r="9" fill="${BG}" stroke="${BR}" stroke-width="2"/></svg>
<div class="wr-note" data-animate><h2>พักให้พอ<br>แล้วค่อยกลับ</h2><p style="margin-top:8px">จองก่อน 30 เมษายน 2570<br>โทร 034 000 513</p></div>`),
  ].join("\n"),
};
