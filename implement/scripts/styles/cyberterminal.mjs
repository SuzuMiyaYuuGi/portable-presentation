// Cyberpunk Terminal: the whole slide is one tmux session. Panes with box borders, a green status line at the bottom,
// and every title is a command typed at a prompt. Art is drawn from cells, bars and connectors, never from cards.
import { shellCss, slide } from "./_shell.mjs";
const id = "cyberterminal", S = `[data-style="${id}"]`;
const G = "#39ff14", A = "#ffb000", BG = "#07100d", P1 = "#0c1d17", INK = "#d7ffe1", MU = "#8db29b", RD = "#ff6b6b";
const N = 8;
const s = (n, section, body) => slide({ cls: "ct", brand: "BYTE DISTRICT · ตัวอย่าง", section: `${n - 1}:${section}`, foot: "ค่ายดูแลระบบภาคค่ำ รุ่น 7 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const cmd = (c, path = "~/cohort7") => `<div class="ct-cmd"><span class="u">byte@d7</span>:<span class="pa">${path}</span>$ ${c}</div>`;
const pane = (x, y, w, h, lab, on = "") => `<div class="ct-p${on}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px" aria-hidden="true"><b>${lab}</b></div>`;

// 5×7 bitmap letters for the block wordmark
const FONT = {
  B: ["11110", "10001", "10001", "11110", "10001", "10001", "11110"],
  Y: ["10001", "10001", "01010", "00100", "00100", "00100", "00100"],
  T: ["11111", "00100", "00100", "00100", "00100", "00100", "00100"],
  E: ["11111", "10000", "10000", "11110", "10000", "10000", "11111"],
};
const C = 32;
const cells = [...("BYTE")].flatMap((ch, li) => FONT[ch].flatMap((row, y) => [...row].map((b, x) => b === "1" ? [li * 6 * C + x * C, y * C] : null).filter(Boolean)));
const wordmark = `<svg class="d ct-wm" viewBox="0 0 ${23 * C + 10} ${7 * C + 10}" aria-hidden="true">
<path fill="#1f5a3c" d="${cells.map(([x, y]) => `M${x + 7} ${y + 7}h${C - 2}v${C - 2}h-${C - 2}z`).join("")}"/>
<path fill="${G}" d="${cells.map(([x, y]) => `M${x} ${y}h${C - 2}v${C - 2}h-${C - 2}z`).join("")}"/></svg>`;

// htop meters, one per core; the bar length is the load
const cores = [47.2, 88.0, 63.5, 21.4, 95.1, 72.8, 34.0, 58.6];
const meter = (lab, v, txt) => `<div class="ct-m"><span>${lab}</span><i><em style="width:${v}%"></em><em class="sy" style="width:${Math.round(v * 0.22)}%"></em></i><span class="v">${txt}</span></div>`;
const load = [1.2, 1.8, 2.6, 3.1, 4.4, 5.0, 5.8, 6.2, 6.9, 7.2, 7.6, 6.1, 4.2, 2.9, 1.6];
const procs = [["2141", "ทีมนก", 31.2, 8.4, "lab-web"], ["2177", "ทีมปลา", 24.9, 12.1, "pg-restore"], ["2203", "ทีมมด", 18.3, 5.6, "backup.sh"], ["2210", "ทีมกบ", 9.7, 3.2, "nginx -t"], ["2236", "ทีมแมว", 6.1, 2.9, "tail -f log"], ["2251", "ครูต้น", 2.4, 1.1, "watch df -h"]];

// side-by-side diff of the backup plan
const diffL = [["", "แผนสำรองข้อมูล d7-box"], ["-", "สำรอง สัปดาห์ละครั้ง วันอาทิตย์"], ["-", "เก็บไว้บนดิสก์เดียวกับระบบ"], ["", "ผู้ดูแล ทีมนก"], ["-", "ทดสอบกู้คืน ยังไม่เคยทำ"], ["-", "แจ้งเตือน ไม่มี"], ["", ""]];
const diffR = [["", "แผนสำรองข้อมูล d7-box"], ["+", "สำรองทุกคืน เวลา 02:00"], ["+", "ดิสก์แยก 1 ชุด และนอกอาคาร 1 ชุด"], ["", "ผู้ดูแล ทีมนก"], ["+", "ทดสอบกู้คืน ศุกร์แรกของทุกเดือน"], ["+", "แจ้งเตือนเข้ากลุ่มแชตเมื่อสำรองไม่สำเร็จ"], ["+", "กู้คืนให้เสร็จภายใน 30 นาที"]];
const dl = (rows, side) => rows.map(([m, t], i) => `<div class="ct-dl ${m === "-" ? "del" : m === "+" ? "add" : ""}"><span class="no">${m === "+" && side === "l" ? "" : i + 1}</span><span class="mk">${m || " "}</span><span>${t}</span></div>`).join("");

// final projects as block progress bars: 40 cells each
const jobs = [["1", "ทีมนก", "ระบบสำรองข้อมูลอัตโนมัติ", 100, "Done"], ["2", "ทีมปลา", "เว็บยืมหนังสือของห้องสมุด", 82, "Running"], ["3", "ทีมมด", "หน้าตรวจสถานะ wifi", 65, "Running"], ["4", "ทีมกบ", "บัญชีผู้ใช้ส่วนกลาง", 47, "Running"], ["5", "ทีมแมว", "คู่มือกู้ระบบฉบับพิมพ์", 20, "Stopped"]];
const blocks = (p) => `<div class="ct-blk" role="img" aria-label="ความคืบหน้า ${p} เปอร์เซ็นต์" style="--w:${Math.round(p / 2.5) * 2.5}%;--c:${p === 100 ? G : p < 30 ? RD : A}"></div>`;

// network map: boxes in HTML, connectors drawn once in SVG
const nodes = [["inet", "อินเทอร์เน็ต", "ไฟเบอร์ 500/500", 60, 290], ["r1", "เราเตอร์ r1", "ไฟร์วอลล์ + NAT", 330, 290], ["sw", "สวิตช์ sw1", "24 พอร์ต", 600, 290], ["box", "d7-box", "เครื่องแล็บ 8 คอร์", 900, 130], ["lib", "ห้องสมุด", "คอมพิวเตอร์ 12 เครื่อง", 900, 290], ["ap", "wifi ap1–ap3", "ผู้ใช้ค่ำละ 140 คน", 900, 450]];
const nx = Object.fromEntries(nodes.map(([k, , , x, y]) => [k, [x, y]]));
const link = (a, b) => { const [x1, y1] = nx[a], [x2, y2] = nx[b]; const sx = x1 + 210, sy = y1 + 40, ex = x2, ey = y2 + 40, mx = (sx + ex) / 2; return `M${sx} ${sy}H${mx}V${ey}H${ex}`; };

export default {
  id, name: "Cyberpunk Terminal", category: "tech", register: "education", transition: "wipe",
  fonts: "https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["terminal-window", "bold"]],
  routing: {
    useWhen: "สอนเขียนโปรแกรม ดูแลเซิร์ฟเวอร์ ความปลอดภัยไซเบอร์ เล่าผลงานทีมเทคนิคเหมือนเปิดหน้าจอ terminal ให้ดู",
    fonts: "Share Tech Mono EN · Noto Sans Thai TH",
    grammar: "ทั้งหน้าคือ tmux หนึ่งเซสชัน แบ่งช่องด้วยเส้นกรอบ แถบสถานะเขียวด้านล่าง หัวเรื่องเป็นคำสั่งหลัง prompt กราฟทำจากช่องบล็อกและเส้นเชื่อม",
    avoid: "การ์ดมนมีเงา ภาพถ่าย ไล่สีนุ่ม และเนื้อหาที่ไม่ได้เกี่ยวกับระบบหรือโค้ด",
  },
  css: shellCss(id, { a1: G, a2: P1, a3: A, bg0: BG, bg1: P1, ink: INK, muted: MU, line: "rgba(57,255,20,.3)", soft: "#123426" },
    { display: '"Share Tech Mono","Noto Sans Thai",monospace', stage: 690, sans: '"Share Tech Mono","Noto Sans Thai","DejaVu Sans Mono",monospace' }) + String.raw`
html${S}${S} .header{left:0;bottom:0;width:560px;height:30px;padding:0 0 0 0;background:${G}}
html${S}${S} .footer{left:560px;right:0;height:30px;padding:0 24px;background:${P1};justify-content:space-between;font-size:14px}
@media(min-width:721px){${S} .header{--hdr-ink:${BG};--hdr-muted:#0b2a12}html${S}${S} .footer span{color:${INK}}}
${S} .header .brand{gap:0;height:30px}
${S} .header .mark{width:30px;height:30px;border-radius:0;background:${BG};color:${G}}
${S} .brand-text{display:flex;gap:14px;align-items:baseline;padding-left:12px}
${S} .brand-text strong{font:400 15px/1.3 var(--sans)}
${S} .brand-text span{font-size:14px;font-weight:600}
${S} .slide{font-family:var(--sans)}
${S} h1{font:600 60px/1.34 "Noto Sans Thai",sans-serif}
${S} h2{font:600 34px/1.34 "Noto Sans Thai",sans-serif}
${S} h2::before{content:"# ";color:${G};font-family:"Share Tech Mono","Noto Sans Thai",monospace}
${S} p{font-size:17px;color:${INK}}
${S} .ct-cmd{font:400 18px/1.4 "Share Tech Mono","Noto Sans Thai",monospace;color:${INK}}
${S} .ct-cmd .u{color:${A}}${S} .ct-cmd .pa{color:${G}}
${S} .ct-p{border:2px solid rgba(57,255,20,.38)}
${S} .ct-p.on{border-color:${G}}
${S} .ct-p b{position:absolute;left:16px;top:-11px;padding:0 8px;background:${BG};color:${G};font:400 15px/1.5 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .mute{color:${MU}}
@keyframes ctType{0%{opacity:0}18%{opacity:1}26%{opacity:.25}40%{opacity:1}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ctType;animation-timing-function:steps(6,end)}
@keyframes ctBlink{0%,49%{opacity:1}50%,100%{opacity:0}}

/* 1 · boot */
${S} .ct-wm{left:56px;top:56px;width:750px;height:236px}
${S} .ct-log{left:850px;top:60px;width:390px;font:400 16px/1.9 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-log .ok{color:${G}}${S} .ct-log .wt{color:${A}}
${S} .ct-dist{left:60px;top:312px;width:750px;font:400 22px/1.3 "Share Tech Mono","Noto Sans Thai",monospace;letter-spacing:.92em;color:${MU}}
/* 2 · htop */
${S} .ct-ms{left:44px;top:150px;width:560px}
${S} .ct-m{display:grid;grid-template-columns:34px 1fr 82px;gap:10px;align-items:center;font:400 16px/1.3 "Share Tech Mono","Noto Sans Thai",monospace;margin-bottom:11px}
${S} .ct-m i{position:relative;height:22px;border:1px solid rgba(57,255,20,.5);display:flex}
${S} .ct-m em{display:block;height:100%;background:${G}}${S} .ct-m em.sy{background:${A}}
${S} .ct-m .v{text-align:right;color:${G}}
${S} .ct-tb{left:666px;top:40px;width:580px;border-collapse:collapse;font:400 16px/1.3 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-tb th{background:${G};color:${BG};text-align:left;padding:6px 8px;font-weight:400}
${S} .ct-tb td{padding:9px 8px;border-bottom:1px dashed rgba(57,255,20,.22)}
${S} .ct-tb td.n{text-align:right;color:${G}}
${S} .ct-tb tr:first-child td{background:#163a2b}
${S} .ct-la{left:686px;top:330px;width:540px;height:170px}
${S} .ct-ax{left:686px;top:506px;width:540px;display:flex;justify-content:space-between;font:400 14px/1.3 "Share Tech Mono","Noto Sans Thai",monospace;color:${MU}}
/* 3 · tree + editor */
${S} .ct-tree{left:40px;top:58px;width:330px;font:400 17px/1.72 "DejaVu Sans Mono","Noto Sans Thai",monospace;white-space:pre;color:${MU}}
${S} .ct-tree div{white-space:pre}
${S} .ct-tree b{color:${G};font-weight:400}${S} .ct-tree .sel{background:${G};color:${BG}}
${S} .ct-ed{left:420px;top:150px;width:820px;font:400 16px/1.62 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-ed div{display:grid;grid-template-columns:40px 1fr;gap:16px}
${S} .ct-ed .ln{color:#5f8c72;text-align:right}
${S} .ct-ed .h{color:${A}}${S} .ct-ed .k{color:${G}}
/* 4 · diff */
${S} .ct-df{top:40px;width:600px;font:400 17px/1.3 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-df h3{font:400 16px/1.4 "Share Tech Mono","Noto Sans Thai",monospace;padding:8px 12px;background:${P1};color:${MU};margin-bottom:4px}
${S} .ct-dl{display:grid;grid-template-columns:30px 22px 1fr;gap:6px;padding:9px 10px;min-height:46px;align-items:center}
${S} .ct-dl .no{color:#a9cdb6;text-align:right}
${S} .ct-dl.del{background:#3a1114;color:#ffd5d5}${S} .ct-dl.del .mk{color:${RD}}
${S} .ct-dl.add{background:#0f3a1c;color:#d9ffe0}${S} .ct-dl.add .mk{color:${G}}
${S} .ct-stat{left:40px;top:484px;width:1200px;display:flex;gap:18px;align-items:center;font:400 17px/1.4 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-stat i{display:inline-block;width:18px;height:18px;margin-right:3px;vertical-align:-2px}
/* 5 · network */
${S} .ct-net{left:0;top:0;width:1280px;height:690px}
${S} .ct-nd{width:210px;height:80px;border:2px solid ${G};background:${BG};padding:10px 14px;font:400 15px/1.35 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-nd strong{display:block;font-size:18px;color:${G};font-weight:400}
${S} .ct-nd.warn{border-color:${A}}${S} .ct-nd.warn strong{color:${A}}
${S} .ct-ms2{font:400 15px/1.3 "Share Tech Mono","Noto Sans Thai",monospace;color:${A};background:${BG};padding:0 6px}
/* 6 · man page */
${S} .ct-man{left:60px;top:44px;width:1160px;font:400 18px/1.6 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-man .rh{display:flex;justify-content:space-between;color:${MU};margin-bottom:18px}
${S} .ct-man h3{font:400 18px/1.4 "Share Tech Mono","Noto Sans Thai",monospace;color:${G};margin:16px 0 4px}
${S} .ct-man .in{padding-left:72px}
${S} .ct-man dl{display:grid;grid-template-columns:240px 1fr;gap:6px 24px;margin:0;padding-left:72px}
${S} .ct-man dt{color:${A}}${S} .ct-man dd{margin:0}
/* 7 · jobs */
${S} .ct-job{left:60px;width:1160px;display:grid;grid-template-columns:880px 1fr;gap:6px 24px;align-items:center}
${S} .ct-job p{grid-column:1/3;font:400 17px/1.4 "Share Tech Mono","Noto Sans Thai",monospace}
${S} .ct-job p b{color:${A};font-weight:400}
${S} .ct-blk{width:880px;height:30px;background:linear-gradient(90deg,transparent 0 80%,${BG} 80%) 0 0/2.5% 100%,linear-gradient(90deg,var(--c) 0 var(--w),#163a2b var(--w)) 0 0/100% 100% no-repeat}
${S} .ct-job .pc{font:400 28px/1.3 "Share Tech Mono","Noto Sans Thai",monospace;color:${G}}
/* 8 · exit */
${S} .ct-cur{display:inline-block;width:.6em;height:1em;background:${G};vertical-align:-.12em;margin-left:.2em;animation:ctBlink 1.1s steps(1) infinite}

@media(max-width:720px){
  ${S} .ct-p,${S} .ct-net{display:none}
  ${S} h1{font-size:40px}${S} h2{font-size:27px}
  ${S} .ct-wm{height:130px}
  ${S} .ct-dist{letter-spacing:.4em}
  ${S} .ct-m{grid-template-columns:30px 1fr 70px}
  ${S} .content>.ct-tb{display:block;overflow-x:auto}${S} .ct-tb :is(td,th){white-space:nowrap}
  ${S} .content>.ct-c{order:-2}${S} .content>h2,${S} .content>h1{order:-1}
  ${S} .ct-la{height:150px}${S} .ct-ax{order:0}
  ${S} .ct-tree{font-size:15px}
  ${S} .ct-ed div{grid-template-columns:28px 1fr;gap:10px}
  ${S} .ct-stat{flex-wrap:wrap}
  ${S} .ct-nd{height:auto;margin:6px 22px;padding:10px 14px!important}
  ${S} .ct-ms2{display:none}
  ${S} .ct-man .in,${S} .ct-man dl{padding-left:0}${S} .ct-man dl{grid-template-columns:1fr}${S} .ct-man .rh{flex-wrap:wrap;gap:8px}
  ${S} .ct-job{grid-template-columns:1fr auto}${S} .ct-blk{width:100%;height:auto;grid-column:1}
  ${S} .ct-big{font-size:40px!important}
}
`,
  slides: [
    s(1, "boot", `
${pane(10, 14, 1260, 666, "0:boot", " on")}
${wordmark}
<div class="ct-dist" aria-hidden="true">DISTRICT</div>
<div class="ct-log" data-animate><div><span class="ok">[  OK  ]</span> เปิดห้อง 3B ศูนย์ชุมชนเขต 7</div><div><span class="ok">[  OK  ]</span> ผู้เรียน 32 คน แบ่ง 5 ทีม</div><div><span class="ok">[  OK  ]</span> เครื่องแล็บ d7-box พร้อมใช้</div><div><span class="ok">[  OK  ]</span> จันทร์ พุธ ศุกร์ 19:00–21:30</div><div><span class="wt">[ WAIT ]</span> สอบปลายค่าย 6 เมษายน 2570</div></div>
<div class="ct-c" style="left:56px;top:410px;width:900px" data-animate>${cmd("./start --cohort 7", "~")}</div>
<h1 style="left:56px;top:450px;width:1100px;font-size:68px" data-words>ค่ายดูแลระบบภาคค่ำ รุ่น 7</h1>
<p style="left:56px;top:566px;width:900px;font-size:19px" data-animate>สิบสองสัปดาห์ หลังเลิกงาน ฝึกดูแลเครื่องจริงของชุมชน ตั้งแต่ 12 มกราคม ถึง 6 เมษายน 2570</p>`),

    s(2, "htop", `
${pane(10, 14, 630, 666, "1:htop", " on")}${pane(650, 14, 620, 666, "2:ps")}
<div class="ct-c" style="left:44px;top:40px;width:560px" data-animate>${cmd("htop --sort=cpu")}</div>
<h2 style="left:44px;top:76px;width:580px" data-words>เครื่องเดียว รับ 32 คน</h2>
<div class="ct-ms" data-animate role="img" aria-label="โหลดซีพียู 8 คอร์ ${cores.join(" ")} เปอร์เซ็นต์ หน่วยความจำ 11.4 จาก 16 กิกะไบต์">${cores.map((v, i) => meter(i + 1, v, v.toFixed(1) + "%")).join("")}${meter("Mem", 71.3, "11.4/16G")}</div>
<p style="left:44px;top:560px;width:560px" class="mute" data-animate>คืนแล็บที่ 6 วันพุธ 20 มกราคม 2570 เวลา 20:40 คอร์ 5 เกือบเต็มเพราะสองทีมกู้ฐานข้อมูลพร้อมกัน</p>
<table class="ct-tb" data-animate><thead><tr><th>PID</th><th>ทีม</th><th>CPU%</th><th>MEM%</th><th>คำสั่ง</th></tr></thead><tbody>${procs.map(([a, b, c, d, e]) => `<tr><td>${a}</td><td>${b}</td><td class="n">${c.toFixed(1)}</td><td class="n">${d.toFixed(1)}</td><td>${e}</td></tr>`).join("")}</tbody></table>
<svg class="d ct-la" viewBox="0 0 540 170" role="img" aria-label="ค่าโหลดเฉลี่ยทุก 10 นาที ตั้งแต่ 19:00 ถึง 21:20 สูงสุด 7.6 ตอน 20:40">${load.map((v, i) => `<rect x="${i * 36}" y="${170 - v * 20}" width="28" height="${v * 20}" fill="${v > 7 ? A : G}"/>`).join("")}<path d="M0 10H540" stroke="${RD}" stroke-dasharray="6 6"/></svg>
<div class="ct-ax" aria-hidden="true"><span>19:00</span><span>load avg · เส้นแดง 8 คอร์</span><span>21:20</span></div>
<p style="left:686px;top:560px;width:540px" data-animate>บทเรียนคืนนั้น งานหนักต้องจองเวลาในตารางกลาง ไม่ใช่รันพร้อมกันตอนสามทุ่ม</p>`),

    s(3, "vim", `
${pane(10, 14, 380, 666, "3:tree")}${pane(400, 14, 870, 666, "4:vim README.th", " on")}
<div class="ct-tree" data-animate aria-label="โฟลเดอร์หลักสูตร 12 สัปดาห์"><div><b>cohort7/</b></div><div>├── w01-shell/</div><div>├── w02-users/</div><div>├── w03-files/</div><div>├── w04-network/</div><div>├── w05-web/</div><div>├── w06-backup/</div><div>├── w07-database/</div><div>├── w08-monitor/</div><div>├── w09-security/</div><div>├── w10-automate/</div><div>├── w11-incident/</div><div>├── w12-final/</div><div>└── <span class="sel">README.th</span></div></div>
<div class="ct-c" style="left:440px;top:40px;width:780px" data-animate>${cmd("vim README.th")}</div>
<h2 style="left:440px;top:76px;width:780px" data-words>สิบสองสัปดาห์ อยู่ในไฟล์เดียว</h2>
<div class="ct-ed" data-animate>${[["h", "## ค่ายดูแลระบบภาคค่ำ รุ่น 7"], ["", "เรียน 3 คืนต่อสัปดาห์ รวม 90 ชั่วโมง"], ["", ""], ["h", "## ช่วงที่ 1 · พื้นฐาน (สัปดาห์ 1–4)"], ["k", "shell ผู้ใช้ สิทธิ์ไฟล์ และเครือข่ายในอาคาร"], ["h", "## ช่วงที่ 2 · บริการ (สัปดาห์ 5–8)"], ["k", "เว็บ ฐานข้อมูล สำรองข้อมูล และหน้าตรวจสถานะ"], ["h", "## ช่วงที่ 3 · รับมือเหตุ (สัปดาห์ 9–12)"], ["k", "ปิดช่องโหว่ เขียนสคริปต์ ซ้อมกู้ระบบ ส่งงานจริง"], ["", ""], ["", "ทุกทีมดูแลบริการจริงหนึ่งตัวของศูนย์ชุมชน"], ["", "ส่งงานบน d7-box ภายใน 23:59 คืนวันศุกร์"]].map(([c, t], i) => `<div><span class="ln">${i + 1}</span><span class="${c}">${t || "&nbsp;"}</span></div>`).join("")}</div>`),

    s(4, "diff", `
${pane(10, 14, 630, 450, "5:ก่อน")}${pane(650, 14, 620, 450, "6:หลัง", " on")}${pane(10, 474, 1260, 206, "7:git")}
<div class="ct-df" style="left:24px" data-animate><h3>a/backup.plan · 12 ม.ค. 2570</h3>${dl(diffL, "l")}</div>
<div class="ct-df" style="left:660px" data-animate><h3>b/backup.plan · 20 ก.พ. 2570</h3>${dl(diffR, "r")}</div>
<div class="ct-stat" data-animate><span>1 file changed, 6 insertions(+), 4 deletions(-)</span><span aria-hidden="true">${'<i style="background:#39ff14"></i>'.repeat(6)}${'<i style="background:#ff6b6b"></i>'.repeat(4)}</span></div>
<div class="ct-c" style="left:40px;top:540px;width:600px" data-animate>${cmd("git diff --stat backup.plan")}</div>
<h2 style="left:40px;top:576px;width:1180px" data-words>หกสัปดาห์ แผนสำรองข้อมูลของทีมนกเปลี่ยนไปแบบนี้</h2>`),

    s(5, "net", `
<svg class="d ct-net" viewBox="0 0 1280 690" aria-hidden="true">
<rect x="10" y="14" width="1260" height="666" fill="none" stroke="${G}" stroke-width="2"/>
${[["inet", "r1"], ["r1", "sw"], ["sw", "box"], ["sw", "lib"], ["sw", "ap"]].map(([a, b]) => `<path d="${link(a, b)}" fill="none" stroke="${b === "ap" ? A : G}" stroke-width="3" stroke-dasharray="${b === "ap" ? "10 8" : "none"}"/>`).join("")}
</svg>
<div class="ct-c" style="left:60px;top:40px;width:780px" data-animate>${cmd("netmap --floor 3")}</div>
<h2 style="left:60px;top:76px;width:760px" data-words>ปัญหาไม่ได้อยู่ที่เครื่อง แต่อยู่ที่สาย wifi</h2>
${nodes.map(([k, t, sub, x, y]) => `<div class="ct-nd${k === "ap" ? " warn" : ""}" style="left:${x}px;top:${y}px" data-animate><strong>${t}</strong>${sub}</div>`).join("")}
<span class="ct-ms2" aria-hidden="true" style="left:279px;top:304px">2 ms</span><span class="ct-ms2" aria-hidden="true" style="left:549px;top:304px">1 ms</span><span class="ct-ms2" aria-hidden="true" style="left:796px;top:400px">38 ms</span>
<p style="left:60px;top:470px;width:560px" data-animate>ap2 ทำแพ็กเก็ตหาย 4% ทุกคืนหลังสองทุ่ม ทีมมดย้ายช่องสัญญาณจาก 6 ไป 11 แล้วค่าหน่วงลดจาก 38 เหลือ 9 มิลลิวินาที</p>`),

    s(6, "man", `
${pane(10, 14, 1260, 666, "8:man", " on")}
<div class="ct-man" data-animate><div class="rh" aria-hidden="true"><span>BYTE-CAMP(7)</span><span>คู่มือผู้สมัคร</span><span>BYTE-CAMP(7)</span></div>
<h3>NAME</h3><div class="in">byte-camp · ค่ายดูแลระบบภาคค่ำสำหรับคนทำงาน</div>
<h3>SYNOPSIS</h3><div class="in" style="color:#39ff14">byte-camp --cohort 8 [--laptop] [--team ชื่อทีม] --seat 1..32</div>
<h3>DESCRIPTION</h3><div class="in">เรียนกับเครื่องจริงของศูนย์ชุมชน ไม่ต้องมีพื้นฐานเขียนโปรแกรม ขอให้พิมพ์สัมผัสได้และมาเรียนครบ 30 จาก 36 คืน</div>
<h3>OPTIONS</h3><dl><dt>--laptop</dt><dd>นำโน้ตบุ๊กมาเอง ถ้าไม่มี ยืมเครื่องห้องสมุดได้ 12 เครื่อง</dd><dt>--team</dt><dd>สมัครเป็นกลุ่ม 3–7 คน หรือให้ครูจัดทีมให้</dd><dt>--seat</dt><dd>รับ 32 ที่ เรียงตามลำดับการสมัคร</dd></dl>
<h3>EXIT STATUS</h3><div class="in">0 เมื่อส่งงานจบค่ายและซ้อมกู้ระบบผ่าน ได้ใบรับรองของศูนย์ชุมชน</div>
<h3>SEE ALSO</h3><div class="in">byte-camp-faq(7) · ตารางเรียนรุ่น 8 · ห้อง 3B</div></div>`),

    s(7, "jobs", `
${pane(10, 14, 1260, 666, "9:jobs", " on")}
<h2 style="left:60px;top:44px;width:900px" data-words>งานจบค่าย ห้าทีม ห้าบริการจริง</h2>
<div class="ct-c" style="left:60px;top:100px;width:700px" data-animate>${cmd("jobs -l --week 10")}</div>
${jobs.map(([n, t, w, p, st], i) => `<div class="ct-job" style="top:${160 + i * 96}px" data-animate><p><b>[${n}]</b> ${st.padEnd(8, " ")} ${t} · ${w}</p>${blocks(p)}<span class="pc">${p}%</span></div>`).join("")}`),

    s(8, "exit", `
${pane(10, 14, 1260, 666, "10:bash", " on")}
<div style="left:60px;top:60px;width:700px" class="mute" data-animate>[process exited with code 0]</div>
<div class="ct-c" style="left:60px;top:300px;width:1000px" data-animate>${cmd("./enroll --cohort 8", "~")}</div>
<h2 class="ct-big" style="left:60px;top:338px;width:1100px;font-size:52px" data-words>เปิดรับรุ่น 8 ถึง 28 กุมภาพันธ์ 2570<span class="ct-cur" aria-hidden="true"></span></h2>
<p style="left:60px;top:452px;width:900px" class="mute" data-animate>ค่าเรียน 4,800 บาท ลงชื่อที่ห้อง 3B ศูนย์ชุมชนเขต 7 ทุกคืนวันพุธ</p>`),
  ].join("\n"),
};
