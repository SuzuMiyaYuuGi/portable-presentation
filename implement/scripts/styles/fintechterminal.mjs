// Fintech Terminal: a trading desk. A ticker tape runs along the top, an order-book column stands at the right of
// every slide, and the main canvas changes instrument each time: balance horizon, candles, depth, card, sankey, heat grid.
import { shellCss, slide } from "./_shell.mjs";
const id = "fintechterminal", S = `[data-style="${id}"]`;
const GR = "#22c55e", RD = "#f4525e", AM = "#f59e0b", BG = "#0b1220", P1 = "#111b2e", INK = "#e7eef9", MU = "#9fb0c8", LN = "#24324a";
const N = 8;
const f2 = (v) => v.toFixed(2);
const s = (n, section, body) => slide({ cls: "fq", brand: "LEDGER LOOP · ตัวอย่าง", section, foot: "ทบทวนไตรมาส 4/2569 · ฝ่ายบริหารเงิน · ข้อมูลสมมติ", n, total: N }, tape + book(n) + body, n === 1);

// ticker tape (decoration; the same numbers appear in the slides)
const tk = [["LOOP-30", "48.20", 1.6], ["LOOP-BOND", "10.42", 0.2], ["LOOP-GOLD", "31.75", -0.8], ["THB/LP", "1.000", 0], ["WALLET", "2,418.6M", 18.4], ["CARD", "86,240", 12.1], ["FEE", "0.15%", -0.05], ["LOOP-TECH", "22.08", -1.9]];
const tkRow = tk.map(([a, b, c]) => `<span><b>${a}</b> ${b} <em class="${c < 0 ? "dn" : "up"}">${c < 0 ? "▼" : "▲"}${Math.abs(c).toFixed(c % 1 ? 2 : 1)}</em></span>`).join("");
const tape = `<div class="fx-tk" aria-hidden="true"><div>${tkRow}${tkRow}</div></div>`;
// order book: same mid price, sizes shift per slide
const book = (n) => {
  const row = (p, k, side) => { const q = 4 + ((k * 37 + n * 13) % 23) * 3.1; return [p, q, side]; };
  const asks = Array.from({ length: 7 }, (_, k) => row(48.22 + (6 - k) * 0.02, k, "a"));
  const bids = Array.from({ length: 7 }, (_, k) => row(48.18 - k * 0.02, k + 9, "b"));
  const mx = Math.max(...[...asks, ...bids].map((r) => r[1]));
  const li = ([p, q, sd]) => `<div class="${sd}"><i style="width:${Math.round((q / mx) * 100)}%"></i><span>${f2(p)}</span><span>${q.toFixed(1)}k</span></div>`;
  return `<div class="fx-ob" aria-hidden="true"><div class="h"><span>LOOP-30</span><span>ราคา · จำนวน</span></div>${asks.map(li).join("")}<div class="mid">48.20 <em>▲0.76</em></div>${bids.map(li).join("")}<div class="h ft"><span>สเปรด 0.04</span><span>T+1</span></div></div>`;
};

// cover horizon: 90 days of customer balances (million baht)
const bal = Array.from({ length: 91 }, (_, i) => 2043 + i * 4.1 + 38 * Math.sin(i / 6.5) + 14 * Math.sin(i * 1.3));
bal[90] = 2418.56;
const hz = (() => { const lo = 1900, hi = 2480, W = 1040, H = 300; const pts = bal.map((v, i) => [(i / 90) * W, H - ((v - lo) / (hi - lo)) * H]); const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(""); return { line: d, area: `${d}L${W} ${H}L0 ${H}Z` }; })();

// candles: 22 trading days of LOOP-30 in December 2569
const cd = []; { let prev = 44.1; for (let i = 0; i < 22; i++) { let c = 44.1 + (i / 21) * 4.1 + 0.9 * Math.sin(i * 1.7) + (i === 21 ? 0 : 0.3 * Math.cos(i * 2.9)); if (i === 21) c = 48.2; const o = i ? prev : 43.8; const h = Math.max(o, c) + 0.25 + 0.3 * Math.abs(Math.sin(i * 2.3)); const l = Math.min(o, c) - 0.25 - 0.25 * Math.abs(Math.cos(i * 1.1)); const v = 30 + 25 * Math.abs(Math.sin(i * 0.9)) + (Math.abs(c - o) * 14); cd.push({ o, c, h, l, v }); prev = c; } }
const cy = (v) => 360 - ((v - 42) / 8) * 340, cw = 920 / 22;
const candle = (up) => cd.map((k, i) => (k.c >= k.o) === up ? `M${(i + 0.5) * cw} ${cy(k.h).toFixed(1)}V${cy(k.l).toFixed(1)}M${i * cw + 8} ${cy(Math.max(k.o, k.c)).toFixed(1)}h${cw - 16}V${Math.max(cy(Math.min(k.o, k.c)), cy(Math.max(k.o, k.c)) + 2).toFixed(1)}h-${cw - 16}Z` : "").join("");
const vol = cd.map((k, i) => `M${i * cw + 8} 470h${cw - 16}v-${(k.v * 1.3).toFixed(1)}h-${cw - 16}Z`).join("");
const ma = cd.map((_, i) => { const w = cd.slice(Math.max(0, i - 4), i + 1); return [(i + 0.5) * cw, cy(w.reduce((a, b) => a + b.c, 0) / w.length)]; }).map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join("");

// depth: cumulative size, mirrored at mid 48.20
const lv = Array.from({ length: 12 }, (_, k) => 1.2 + k * 0.55 + 0.6 * Math.sin(k * 1.9) + 0.4);
const cum = lv.reduce((a, v) => [...a, (a.at(-1) || 0) + v], []);
// the ask side is 1.4 times thinner, as the slide says
const dx = 480 / 12, dyv = (v) => 400 - (v / cum.at(-1)) * 360;
const depth = (side) => { let d = `M520 400`; cum.forEach((v, k) => { const x = side < 0 ? 520 - (k + 1) * dx * 1 : 520 + (k + 1) * dx; d += `V${dyv(side < 0 ? v : v / 1.4).toFixed(1)}H${x}`; }); return d + "V400Z"; };

// sankey, million baht
const ins = [["เงินเดือนเข้าบัญชี", 1240], ["โอนจากธนาคารอื่น", 860], ["ปันผลและดอกเบี้ย", 180]];
const outs = [["ซื้อหน่วยลงทุน", 1020], ["จ่ายบิลและร้านค้า", 640], ["ถอนออก", 520], ["คงเหลือในกระเป๋า", 74], ["ค่าธรรมเนียม", 26]];
const K = 0.17, GAP = 20;
const stack = (arr) => { let y = 10; return arr.map(([t, v]) => { const r = { t, v, y, h: v * K }; y += Math.max(v * K + GAP, 52); return r; }); };
const sI = stack(ins), sO = stack(outs);
const hubTop = 10 + (sO.at(-1).y + sO.at(-1).h - 10 - 2280 * K) / 2;
const ribbon = (a, hubY, left) => { const [x1, x2] = left ? [200, 470] : [530, 800]; const [y1, y2] = left ? [a.y, hubY] : [hubY, a.y]; const c = (x1 + x2) / 2; return `M${x1} ${y1}C${c} ${y1} ${c} ${y2} ${x2} ${y2}V${y2 + a.h}C${c} ${y2 + a.h} ${c} ${y1 + a.h} ${x1} ${y1 + a.h}Z`; };
const sankey = (() => { let hi = hubTop, ho = hubTop; return [...sI.map((a) => { const p = ribbon(a, hi, true); hi += a.h; return `<path d="${p}" fill="${GR}" opacity=".42"/>`; }), ...sO.map((a, k) => { const p = ribbon(a, ho, false); ho += a.h; return `<path d="${p}" fill="${k === 0 ? AM : k === 4 ? RD : "#5b7bb2"}" opacity=".5"/>`; })].join(""); })();

// risk 5×5: [no, name, likelihood 1-5, impact 1-5]
const risks = [[1, "ระบบชำระเงินล่มช่วงสิ้นเดือน", 3, 5], [2, "บัญชีม้าเปิดผ่านแอป", 4, 4], [3, "ผู้ให้บริการคลาวด์ขึ้นราคา", 4, 2], [4, "ข้อมูลรั่วจากคู่ค้า", 2, 5], [5, "ลูกค้าถอนพร้อมกันจากข่าวลือ", 2, 4], [6, "บัตรปลอมที่ร้านค้า", 3, 3]];
const heat = (l, i) => { const v = l * i; return v >= 15 ? "#b42335" : v >= 9 ? "#b8650a" : v >= 5 ? "#5c5a1c" : "#1d4d35"; };

const fees = {
  p: [["เปิดบัญชีกระเป๋าเงิน", "ฟรี", "ฟรี", "—"], ["โอนเข้าพร้อมเพย์", "ฟรี", "ฟรี", "ทันที"], ["โอนออกต่างธนาคาร", "ฟรี 10 ครั้ง", "ฟรี", "ทันที"], ["ซื้อกองทุน LOOP", "0.15%", "0.10%", "T+1"], ["ขายกองทุน LOOP", "0.15%", "0.10%", "T+2"], ["บัตร Loop ใช้ต่างประเทศ", "1.5%", "0.9%", "ตามรอบบัตร"], ["ถอนเงินสดตู้ต่างประเทศ", "150 บาท", "100 บาท", "ทันที"], ["ออกบัตรใหม่", "200 บาท", "ฟรี", "5 วันทำการ"]],
  c: [["เปิดบัญชีนิติบุคคล", "1,000 บาท", "ฟรี", "3 วันทำการ"], ["จ่ายเงินเดือนพนักงาน", "2 บาท/รายการ", "1 บาท/รายการ", "T+0"], ["รับชำระผ่าน QR", "0.60%", "0.45%", "T+1"], ["รับบัตรเครดิต", "1.80%", "1.50%", "T+2"], ["บริหารเงินสดคงเหลือ", "0.25%/ปี", "0.15%/ปี", "รายเดือน"], ["รายงาน API", "ฟรี", "ฟรี", "ทันที"], ["บัญชีย่อยต่อแผนก", "50 บาท/เดือน", "ฟรี", "ทันที"], ["คืนเงินลูกค้า", "5 บาท/รายการ", "ฟรี", "T+1"]],
};
const ftab = (rows) => `<table class="fx-tbl"><thead><tr><th>รายการ</th><th>ทั่วไป</th><th>Loop Plus</th><th>ได้รับเงิน</th></tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c, k) => `<td${k ? ' class="n"' : ""}>${c}</td>`).join("")}</tr>`).join("")}</tbody></table>`;

const txs = [["ร้านกาแฟหน้าออฟฟิศ", "−65.00", "08:12"], ["เงินเดือนเข้า", "+38,400.00", "07:00"], ["ซื้อ LOOP-30", "−5,000.00", "เมื่อวาน"], ["ค่าไฟเดือนธันวาคม", "−1,284.50", "เมื่อวาน"], ["โอนให้แม่", "−3,000.00", "30 ธ.ค."]];

export default {
  id, name: "Fintech Terminal", category: "finance", register: "corporate", transition: "slide",
  fonts: "https://fonts.googleapis.com/css2?family=Azeret+Mono:wght@400;600;700&family=Noto+Sans+Thai:wght@400;600;700&display=swap",
  icons: [["chart-line-up", "bold"]],
  routing: {
    useWhen: "รายงานการเงิน ผลประกอบการแอปชำระเงินหรือการลงทุน ทบทวนพอร์ต ประชุมฝ่ายบริหารเงิน",
    fonts: "Azeret Mono EN · Noto Sans Thai TH",
    grammar: "โต๊ะเทรด แถบราคาวิ่งด้านบน คอลัมน์สมุดคำสั่งด้านขวาทุกหน้า พื้นที่หลักเปลี่ยนเครื่องมือทุกหน้า กราฟแท่งเทียน ความลึกราคา sankey ตารางค่าธรรมเนียมหนาแน่น",
    avoid: "ภาพถ่ายคนยิ้ม ไล่สีม่วงชมพู การ์ดมนลอย และตัวเลขที่ไม่มีหน่วย",
  },
  css: shellCss(id, { a1: GR, a2: P1, a3: AM, bg0: BG, bg1: P1, ink: INK, muted: MU, line: LN, soft: "#16233a" },
    { display: '"Noto Sans Thai",sans-serif', stage: 670, sans: '"Noto Sans Thai","Azeret Mono",sans-serif' }) + String.raw`
html${S}${S} .header{left:0;top:0;width:360px;height:34px;padding:0;background:${AM}}
@media(min-width:721px){${S} .header{--hdr-ink:${BG};--hdr-muted:#3b2603}html${S}${S} .footer span{color:${MU}}}
${S} .header .brand{gap:0;height:34px}
${S} .header .mark{width:34px;height:34px;border-radius:0;background:${BG};color:${AM}}
${S} .brand-text{display:flex;gap:12px;align-items:baseline;padding-left:12px}
${S} .brand-text strong{font:700 13px/1.3 "Azeret Mono","Noto Sans Thai",monospace;white-space:nowrap}
${S} .brand-text span{font-size:13px;font-weight:600;white-space:nowrap}
${S} h1{font-size:30px;font-weight:600}
${S} h2{font-size:36px;font-weight:700}
${S} h3{font-size:19px;font-weight:600}
${S} p{font-size:17px}
${S} .mono{font-family:"Azeret Mono","Noto Sans Thai",monospace}
${S} .lab{font:600 15px/1.4 "Azeret Mono","Noto Sans Thai",monospace;color:${MU};letter-spacing:.04em}
${S} .up{color:${GR}}${S} .dn{color:${RD}}
${S} .fx-tk{left:360px;top:0;width:920px;height:34px;overflow:hidden;background:#060b14;border-bottom:1px solid ${LN};font:400 15px/34px "Azeret Mono","Noto Sans Thai",monospace;white-space:nowrap}
${S} .fx-tk>div{display:inline-block;animation:fxTape 48s linear infinite}
${S} .fx-tk span{padding:0 22px;border-right:1px solid ${LN}}${S} .fx-tk em{font-style:normal}
@keyframes fxTape{from{transform:none}to{transform:translateX(-50%)}}
${S} .fx-ob{left:1040px;top:34px;width:240px;height:636px;background:#080e1a;border-left:1px solid ${LN};padding:10px 12px;font:400 15px/1.3 "Azeret Mono","Noto Sans Thai",monospace}
${S} .fx-ob .h{display:flex;justify-content:space-between;color:${MU};font-size:13px;padding:4px 0 10px}${S} .fx-ob .ft{padding:12px 0 0}
${S} .fx-ob>div.a,${S} .fx-ob>div.b{position:relative;display:flex;justify-content:space-between;padding:6px 6px}
${S} .fx-ob i{position:absolute;right:0;top:2px;bottom:2px;opacity:.22}
${S} .fx-ob .a i{background:${RD}}${S} .fx-ob .b i{background:${GR}}
${S} .fx-ob .a span:first-of-type{color:#ff8a93}${S} .fx-ob .b span:first-of-type{color:#5ee08e}
${S} .fx-ob span{position:relative}
${S} .fx-ob .mid{font:700 22px/1.3 "Azeret Mono","Noto Sans Thai",monospace;padding:10px 6px;border-top:1px solid ${LN};border-bottom:1px solid ${LN};margin:6px 0}
${S} .fx-ob .mid em{font-size:14px;color:${GR};font-style:normal}
@keyframes fxIn{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:fxIn}
${S} .d{position:absolute}

/* 1 · balance horizon */
${S} .fx-bal{left:44px;top:160px;width:990px;font:700 92px/1.3 "Azeret Mono","Noto Sans Thai",monospace;letter-spacing:-.04em;white-space:nowrap}
${S} .fx-bal small{font-size:52px;color:${MU}}
${S} .fx-hz{left:0;top:370px;width:1040px;height:300px}
/* 2 · candles */
${S} .fx-cdl{left:40px;top:150px;width:920px;height:480px}
${S} .fx-yax{left:968px;width:60px;font:400 13px/1 "Azeret Mono","Noto Sans Thai",monospace;color:${MU}}
/* 3 · depth */
${S} .fx-dp{left:0;top:60px;width:1040px;height:440px}
/* 4 · card + phone */
${S} .fx-card{left:48px;top:300px;width:420px;height:265px}
${S} .fx-ph{left:540px;top:64px;width:300px;height:590px;border:10px solid #1e2b42;border-radius:44px;background:#f4f6fa;color:#0b1220;padding:40px 18px 18px}
${S} .fx-ph .bl{font:700 26px/1.3 "Azeret Mono","Noto Sans Thai",monospace;margin:4px 0 16px}
${S} .fx-ph li{display:grid;grid-template-columns:1fr auto;gap:2px 8px;padding:11px 0;border-top:1px solid #d5dbe6;font-size:15px}
${S} .fx-ph li small{color:#4b5a70;font-size:13px}${S} .fx-ph li b{font:600 14px/1.5 "Azeret Mono","Noto Sans Thai",monospace}
${S} .fx-ph ul{list-style:none;margin:0;padding:0}
${S} .fx-ph .p{color:#127a3a}
${S} .fx-pts{left:880px;top:92px;width:140px}
/* 5 · sankey */
${S} .fx-sk{left:40px;top:110px;width:1000px;height:480px}
${S} .fx-sl{width:200px;font-size:15px;line-height:1.35}
${S} .fx-sl b{display:block;font:700 18px/1.3 "Azeret Mono","Noto Sans Thai",monospace}
/* 6 · heat */
${S} .fx-hm{left:110px;top:90px;width:480px;height:480px;display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
${S} .fx-hm i{display:block}
${S} .fx-dot{width:44px;height:44px;border-radius:50%;background:${INK};color:${BG};font:700 18px/44px "Azeret Mono","Noto Sans Thai",monospace;text-align:center}
${S} .fx-rl{left:640px;top:200px;width:370px;list-style:none;margin:0;padding:0}
${S} .fx-rl li{display:grid;grid-template-columns:34px 1fr 62px;gap:10px;padding:9px 0;border-top:1px solid ${LN};font-size:16px;align-items:center}
${S} .fx-rl b{font:700 16px/1.3 "Azeret Mono","Noto Sans Thai",monospace}${S} .fx-rl em{font:400 14px/1.3 "Azeret Mono","Noto Sans Thai",monospace;font-style:normal;text-align:right}
${S} .fx-ax{font:600 14px/1.4 "Noto Sans Thai",sans-serif;color:${MU}}
/* 7 · fee table */
${S} .fx-tabs{left:40px;top:120px;width:980px}
${S} .fx-tabs [role=tablist]{display:flex;gap:0;margin-bottom:12px}
${S} .fx-tabs [role=tab]{font:600 16px/1.3 "Noto Sans Thai",sans-serif;padding:8px 18px;background:${P1};color:${MU};border:1px solid ${LN};border-radius:0;cursor:pointer}
${S} .fx-tabs [role=tab][aria-selected=true]{background:${GR};color:${BG};border-color:${GR}}
${S} .fx-tbl{width:100%;border-collapse:collapse;font-size:16px}
${S} .fx-tbl th{text-align:left;font:600 14px/1.4 "Azeret Mono","Noto Sans Thai",monospace;color:${MU};padding:8px 10px;border-bottom:2px solid ${GR}}
${S} .fx-tbl td{padding:9px 10px;border-bottom:1px solid ${LN}}
${S} .fx-tbl td.n{font-family:"Azeret Mono","Noto Sans Thai",monospace;font-size:15px}
${S} .fx-tbl tr:nth-child(odd) td{background:#0f1829}
/* 8 · slip */
${S} .fx-slip{left:330px;top:70px;width:400px;background:#eef1f6;color:#0b1220;padding:30px 30px 34px;font:400 15px/1.5 "Azeret Mono","Noto Sans Thai",monospace}
${S} .fx-slip .row{display:flex;justify-content:space-between;gap:12px;padding:5px 0}
${S} .fx-slip hr{border:0;border-top:2px dashed #8b97aa;margin:12px 0}
${S} .fx-slip h2{font-size:26px;color:#0b1220;margin:6px 0 2px}
${S} .fx-slip .ok{color:#0f6b33;font-weight:700}
${S} .fx-bars{height:46px;margin-top:16px;background:repeating-linear-gradient(90deg,#0b1220 0 3px,transparent 3px 5px,#0b1220 5px 6px,transparent 6px 10px,#0b1220 10px 14px,transparent 14px 16px)}

@media(max-width:720px){
  ${S} .fx-ob,${S} .fx-tk{display:none}
  ${S} h2{font-size:28px}
  ${S} .fx-bal{font-size:30px}${S} .fx-bal small{font-size:18px}
  ${S} .fx-hz,${S} .fx-dp{height:200px;padding:0!important}
  ${S} .fx-cdl{height:260px;padding:0 12px!important}${S} .fx-yax{display:none}
  ${S} .fx-card{height:auto;max-width:360px}
  ${S} .fx-ph{height:auto;margin:10px 22px;border-width:8px}
  ${S} .fx-sk{display:none}${S} .fx-sl{margin:0 22px;padding:8px 0!important;border-top:1px solid ${LN}}
  ${S} .fx-hm{height:300px;margin:0 22px;padding:0!important;order:1}${S} .fx-dot{display:none}${S} .fx-ax{display:none}
  ${S} .fx-rl{order:2}
  ${S} .fx-tabs .fx-tbl{display:block;overflow-x:auto}${S} .fx-tbl td{white-space:nowrap}
  ${S} .fx-slip{margin:10px 22px}
}
`,
  slides: [
    s(1, "ภาพรวมไตรมาส", `
<div class="lab" style="left:48px;top:70px;width:900px" data-animate>เงินที่ลูกค้าฝากไว้กับเรา ณ 31 ธันวาคม 2569</div>
<h1 style="left:48px;top:96px;width:960px;font-size:30px" data-words>ทบทวนไตรมาส 4/2569 ฝ่ายบริหารเงิน</h1>
<div class="fx-bal" data-animate>฿2,418,560,000<small>.00</small></div>
<svg class="d fx-hz" viewBox="0 0 1040 300" preserveAspectRatio="none" role="img" aria-label="ยอดเงินฝากลูกค้า 90 วัน จาก 2,043 เป็น 2,418.56 ล้านบาท"><defs><linearGradient id="fxG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${GR}" stop-opacity=".45"/><stop offset="1" stop-color="${GR}" stop-opacity="0"/></linearGradient></defs>${[60, 120, 180, 240].map((y) => `<path d="M0 ${y}H1040" stroke="${LN}"/>`).join("")}<path d="${hz.area}" fill="url(#fxG)"/><path d="${hz.line}" fill="none" stroke="${GR}" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>
<p style="left:48px;top:330px;width:620px" data-animate><span class="up mono">▲ 18.4%</span> จากสิ้นไตรมาสก่อน ผู้ใช้ที่มียอดคงเหลือ 412,800 บัญชี</p>`),

    s(2, "กองทุน LOOP-30", `
<h2 style="left:40px;top:58px;width:640px" data-words>LOOP-30 ปิดเดือนที่ 48.20</h2>
<p style="left:40px;top:112px;width:960px" class="lab" data-animate>ธันวาคม 2569 · 22 วันทำการ · เปิด 43.80 · สูงสุด ${f2(Math.max(...cd.map((k) => k.h)))} · ต่ำสุด ${f2(Math.min(...cd.map((k) => k.l)))} · ปิด 48.20 <span class="up">▲ ${(((48.2 - 43.8) / 43.8) * 100).toFixed(1)}%</span></p>
<svg class="d fx-cdl" viewBox="0 0 920 480" role="img" aria-label="กราฟแท่งเทียนกองทุน LOOP-30 เดือนธันวาคม 2569 เปิด 43.80 ปิด 48.20 พร้อมปริมาณซื้อขายรายวัน">${[44, 46, 48, 50].map((v) => `<path d="M0 ${cy(v)}H920" stroke="${LN}" stroke-dasharray="4 6"/>`).join("")}<path d="M0 470H920" stroke="${LN}"/><path d="${vol}" fill="#2a3a58"/><path d="${candle(true)}" fill="${GR}" stroke="${GR}" stroke-width="2"/><path d="${candle(false)}" fill="${RD}" stroke="${RD}" stroke-width="2"/><path d="${ma}" fill="none" stroke="${AM}" stroke-width="2.5"/></svg>
${[44, 46, 48, 50].map((v) => `<span class="fx-yax" aria-hidden="true" style="top:${150 + cy(v) - 7}px">${v}.00</span>`).join("")}
<p style="left:620px;top:470px;width:340px;font-size:15px" data-animate><span style="color:${AM}">━</span> เส้นเฉลี่ย 5 วัน · แท่งล่างคือมูลค่าซื้อขาย สูงสุด 81 ล้านบาท วันที่ 18 ธันวาคม</p>`),

    s(3, "ความลึกราคา", `
<svg class="d fx-dp" viewBox="0 0 1040 440" role="img" aria-label="ความลึกคำสั่งซื้อขาย LOOP-30 สะสม ฝั่งซื้อซ้าย ฝั่งขายขวา ราคากลาง 48.20">${[100, 200, 300].map((y) => `<path d="M40 ${y}H1000" stroke="${LN}" stroke-dasharray="4 6"/>`).join("")}<path d="${depth(-1)}" fill="${GR}" fill-opacity=".28" stroke="${GR}" stroke-width="3"/><path d="${depth(1)}" fill="${RD}" fill-opacity=".28" stroke="${RD}" stroke-width="3"/><path d="M520 30V400" stroke="${INK}" stroke-dasharray="6 6"/><path d="M40 400H1000" stroke="${MU}"/></svg>
<div class="lab" style="left:40px;top:470px;width:960px;display:flex;justify-content:space-between" data-animate><span>47.96</span><span>48.20</span><span>48.44</span></div>
<h2 style="left:40px;top:520px;width:640px" data-words>ฝั่งซื้อหนากว่าฝั่งขาย 1.4 เท่า</h2>
<p style="left:40px;top:578px;width:640px" data-animate>ภายในช่วงราคา ±0.5% มีคำสั่งซื้อรอ 18.6 ล้านบาท ฝั่งขาย 13.3 ล้านบาท สเปรดเฉลี่ยทั้งเดือน 0.04 บาท</p>
<div style="left:720px;top:520px;width:300px" data-animate><div class="lab">ผู้ดูแลสภาพคล่อง</div><h3>สองราย ส่งราคาทุก 200 มิลลิวินาที</h3></div>`),

    s(4, "บัตร Loop", `
<svg class="d fx-card" viewBox="0 0 420 265" role="img" aria-label="บัตรเดบิต Loop สีเขียวเข้ม ลงท้ายหมายเลข 2570"><rect width="420" height="265" rx="18" fill="#123a28"/><path d="M420 40C300 70 250 160 290 265H420z" fill="${GR}" opacity=".35"/><rect x="34" y="96" width="58" height="44" rx="8" fill="${AM}"/><path d="M34 118h58M63 96v44M48 96v44M78 96v44" stroke="#7a4d05" stroke-width="2"/><g fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"><path d="M120 106a18 18 0 0 1 0 26"/><path d="M130 98a30 30 0 0 1 0 42"/><path d="M140 90a42 42 0 0 1 0 58"/></g><text x="34" y="56" fill="${INK}" font-family="Azeret Mono,monospace" font-weight="700" font-size="22">LEDGER LOOP</text><text x="34" y="200" fill="${INK}" font-family="Azeret Mono,monospace" font-size="22" letter-spacing="3">•••• •••• •••• 2570</text><text x="34" y="236" fill="#b6c8bd" font-family="Azeret Mono,monospace" font-size="15">DEBIT · 02/30</text></svg>
<h2 style="left:48px;top:64px;width:440px" data-words>บัตรใบเดียว ผูกกับกระเป๋าเงินทันที</h2>
<p style="left:48px;top:176px;width:440px" data-animate>เริ่มออกบัตร 1 กุมภาพันธ์ 2570 ทุกการรูดแสดงในแอปภายใน 2 วินาที</p>
<div class="fx-ph" data-animate><div class="lab" style="color:#4b5a70">ยอดใช้ได้</div><div class="bl">฿24,815.50</div><ul>${txs.map(([a, b, c]) => `<li><span>${a}</span><b class="${b[0] === "+" ? "p" : ""}">${b}</b><small>${c}</small></li>`).join("")}</ul></div>
<div class="fx-pts" data-animate><div class="lab">ล็อกบัตร</div><p style="margin-bottom:22px">กดเดียวจากแอป</p><div class="lab">วงเงินต่อวัน</div><p style="margin-bottom:22px">ตั้งเองได้</p><div class="lab">เป้าหมาย</div><p>86,240 ใบในไตรมาสแรก</p></div>`),

    s(5, "กระแสเงิน", `
<h2 style="left:40px;top:50px;width:980px;text-align:center" data-words>เงินเข้า 2,280 ล้านบาท ไหลไปที่ไหน</h2>
<svg class="d fx-sk" viewBox="0 0 1000 540" preserveAspectRatio="none" aria-hidden="true">${sankey}<rect x="470" y="${hubTop}" width="60" height="${2280 * K}" fill="${INK}"/></svg>
${sI.map((a) => `<div class="fx-sl" style="left:40px;top:${110 + (a.y + a.h / 2) * 480 / 540 - 22}px;width:190px" data-animate><b>${a.v.toLocaleString("en-US")}</b>${a.t}</div>`).join("")}
${sO.map((a, k) => `<div class="fx-sl" style="left:850px;top:${110 + (a.y + a.h / 2) * 480 / 540 - 22 + (k === 3 ? -10 : k === 4 ? 14 : 0)}px;width:180px" data-animate><b>${a.v.toLocaleString("en-US")}</b>${a.t}</div>`).join("")}
<p class="lab" style="left:300px;top:${110 + (hubTop + 2280 * K) * 480 / 540 + 14}px;width:440px;text-align:center" data-animate>ตุลาคม–ธันวาคม 2569 · หน่วยล้านบาท</p>`),

    s(6, "ความเสี่ยง", `
<div class="fx-hm" role="img" aria-label="ตารางความเสี่ยง 5 คูณ 5 โอกาสเกิดแนวนอน ผลกระทบแนวตั้ง">${Array.from({ length: 25 }, (_, k) => { const imp = 5 - Math.floor(k / 5), lk = (k % 5) + 1; return `<i style="background:${heat(lk, imp)}"></i>`; }).join("")}</div>
${risks.map(([n, , l, i]) => `<span class="fx-dot" aria-hidden="true" style="left:${110 + (l - 1) * 96.8 + 26 + (n === 6 ? 10 : 0)}px;top:${90 + (5 - i) * 96.8 + 26}px">${n}</span>`).join("")}
<span class="fx-ax" aria-hidden="true" style="left:110px;top:582px;width:480px;text-align:center">โอกาสเกิด →</span><span class="fx-ax" aria-hidden="true" style="left:20px;top:300px;width:80px">↑ ผลกระทบ</span>
<h2 style="left:640px;top:84px;width:380px" data-words>สองเรื่องอยู่ในช่องแดง</h2>
<ol class="fx-rl" data-animate>${risks.map(([n, t, l, i]) => `<li><b>${n}</b><span>${t}</span><em class="${l * i >= 15 ? "dn" : ""}">${l}×${i}=${l * i}</em></li>`).join("")}</ol>`),

    s(7, "ค่าธรรมเนียม", `
<h2 style="left:40px;top:50px;width:980px" data-words>ตารางค่าธรรมเนียม มีผล 1 มีนาคม 2570</h2>
<div class="fx-tabs tabs" data-animate><div role="tablist" aria-label="ประเภทลูกค้า"><button role="tab" aria-selected="true" aria-controls="fxP" id="fxTP">ลูกค้าบุคคล</button><button role="tab" aria-selected="false" aria-controls="fxC" id="fxTC" tabindex="-1">นิติบุคคล</button></div><div role="tabpanel" id="fxP" aria-labelledby="fxTP">${ftab(fees.p)}</div><div role="tabpanel" id="fxC" aria-labelledby="fxTC" hidden>${ftab(fees.c)}</div></div>`),

    s(8, "ขออนุมัติ", `
<div class="fx-slip" data-animate><div class="row"><span>SETTLEMENT</span><span>#Q4-2569-07</span></div><hr><div class="lab" style="color:#4b5a70">เสนอคณะกรรมการ 15 มกราคม 2570</div><h2>ขออนุมัติสามเรื่อง</h2><hr><div class="row"><span>1 ออกบัตร Loop</span><span class="ok">อนุมัติ</span></div><div class="row"><span>2 ค่าธรรมเนียมใหม่</span><span class="ok">อนุมัติ</span></div><div class="row"><span>3 งบป้องกันบัญชีม้า</span><span>12.5 ล้าน</span></div><hr><div class="row"><span>ชำระบัญชี</span><span>T+1 · 16 ม.ค.</span></div><div class="fx-bars" aria-hidden="true"></div></div>`),
  ].join("\n"),
};
