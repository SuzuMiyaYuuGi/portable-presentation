// Academic Journal: every slide is a journal page. Running head centred between two rules, body set in two
// text columns with a narrow outer margin for sidenotes; figures, tables and equations sit in the columns like print.
import { shellCss, slide } from "./_shell.mjs";
const id = "academicjournal", S = `[data-style="${id}"]`;
const ID = "OPEN FIELD REVIEW · ตัวอย่าง";
const INK = "#27364a", RUST = "#7c2d12", NAVY = "#1e3a8a", PAPER = "#faf8f2", MUTED = "#5b6470";
const N = 9;
const s = (n, section, body, cls = "") => slide({ cls: `aj ${cls}`, brand: ID, section, foot: `ปีที่ 7 ฉบับที่ 2 · มีนาคม 2570 · หน้า ${213 + n}`, n, total: N }, body, n === 1);

// 48 street segments, deterministic: three towns, canopy cover (%) and surface temperature at 14:00 (°C)
const towns = [["ก", 18, 46], ["ข", 16, 38], ["ค", 14, 29]];
const pts = towns.flatMap(([t, k, m], ti) => Array.from({ length: k }, (_, j) => {
  const i = ti * 20 + j, f = ((i * 0.6180339) % 1) - 0.5;
  const c = Math.max(3, Math.min(78, m + 52 * f));
  return { t, c, y: 52.4 - 0.16 * c + 1.5 * Math.sin(i * 2.7) + 0.7 * Math.cos(i * 5.1) };
}));
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
const mx = mean(pts.map((p) => p.c)), my = mean(pts.map((p) => p.y));
const sxy = pts.reduce((a, p) => a + (p.c - mx) * (p.y - my), 0), sxx = pts.reduce((a, p) => a + (p.c - mx) ** 2, 0), syy = pts.reduce((a, p) => a + (p.y - my) ** 2, 0);
const b1 = sxy / sxx, b0 = my - b1 * mx, r = sxy / Math.sqrt(sxx * syy);
const f1 = (v, d = 1) => v.toFixed(d).replace("-", "−");
// plot frame: x 0–80 %, y 38–54 °C inside viewBox 1000×380
const X = (c) => 60 + (c / 80) * 920, Y = (t) => 20 + ((54 - t) / 16) * 330;
const rows = towns.map(([t]) => { const g = pts.filter((p) => p.t === t); return [t, g.length, mean(g.map((p) => p.c)), mean(g.map((p) => p.y))]; });
// forest plot: effect per +10 % canopy (°C), 95 % CI, n segments
const forest = [["เมือง ก", -1.8, -2.3, -1.3, 18], ["เมือง ข", -1.5, -2.0, -1.0, 16], ["เมือง ค", -1.4, -2.1, -0.7, 14], ["ถนนแนวตะวันออก–ตะวันตก", -2.0, -2.6, -1.4, 22], ["ถนนแนวเหนือ–ใต้", -1.1, -1.7, -0.5, 26], ["ผิวแอสฟัลต์", -1.9, -2.4, -1.4, 29], ["ผิวคอนกรีต", -1.2, -1.8, -0.6, 19]];
const FX = (v) => ((v + 3) / 3.5) * 100; // axis −3.0 … +0.5 as percent
const funnel = [[120, "ช่วงถนนที่สำรวจ", "ตัดออก 24 ช่วง: ก่อสร้างระหว่างเก็บข้อมูล"], [96, "ติดตั้งเซนเซอร์ครบ", "ตัดออก 35 ช่วง: ข้อมูลขาดเกิน 3 วัน"], [61, "ผ่านการตรวจคุณภาพ", "ตัดออก 13 ช่วง: ท้องฟ้าครึ้มเกินร้อยละ 60"], [48, "เข้าสู่การวิเคราะห์", ""]];

export default {
  id, name: "Academic Journal", category: "education", register: "education", transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=Source+Serif+4:ital,wght@0,400;0,600;0,700;1,400&family=Noto+Serif+Thai:wght@400;600;700&display=swap",
  icons: [["book-open-text", "regular"]],
  routing: {
    useWhen: "นำเสนอผลวิจัย บทความวิชาการ รายงานสัมมนา และงานที่ต้องอ้างอิงแหล่งที่มาอย่างเคร่งครัด",
    fonts: "Source Serif 4 EN · Noto Serif Thai TH",
    grammar: "หน้าวารสาร หัวกระดาษกลางหน้าระหว่างเส้นคู่ เนื้อหาสองคอลัมน์ เชิงอรรถในขอบนอก ภาพ ตาราง และสมการมีเลขกำกับ",
    avoid: "สีสด ภาพถ่ายเต็มจอ การ์ด และข้อความโฆษณา",
  },
  css: shellCss(id, { a1: RUST, a2: NAVY, a3: "#ca8a04", bg0: PAPER, bg1: "#fffefa", ink: INK, muted: MUTED, line: "rgba(39,54,74,.2)", soft: "#eee7d8" },
    { display: '"Source Serif 4","Noto Serif Thai",serif', stage: 676, sans: '"Source Serif 4","Noto Serif Thai",serif' }) + String.raw`
html${S}${S} .header{left:96px;top:14px;width:1088px;height:40px;padding:0;justify-content:center;border-top:1px solid ${INK};border-bottom:1px solid ${INK}}
${S} .header .brand{gap:10px}
${S} .header .mark{width:24px;height:24px;color:${RUST}}
${S} .brand-text{display:flex;gap:14px;align-items:baseline}
${S} .brand-text strong{font:600 13px/1.4 var(--sans);letter-spacing:.12em}
${S} .brand-text span{font:italic 400 14px/1.4 var(--sans)}
html${S}${S} .footer{left:96px;right:96px;justify-content:center;font-size:13px}
html${S}${S} .footer span:last-child{display:none}
html${S}${S} .content h1{font-size:38px;font-weight:600;text-align:center}
${S} h2{font-size:24px;font-weight:700}
${S} h3{font-size:17px;font-weight:700}
${S} p,${S} li{font-size:16px;line-height:1.6;text-align:left}
${S} sup{font-size:11px;color:${RUST};font-weight:700;line-height:0}
${S} .sm{font-size:15px;color:${MUTED}}
${S} .cap{font-size:15px;line-height:1.55}
${S} .cap b{color:${RUST}}
${S} .en{font-variant:small-caps;letter-spacing:.1em;font-size:15px}
${S} .sn{font-size:15px;line-height:1.5;color:${MUTED};border-top:1px solid ${INK};padding-top:8px;text-align:left}
${S} .sn sup{font-size:12px}
${S} .hl{left:96px;width:880px;border-top:2px solid ${INK};border-bottom:1px solid ${INK};padding:12px 0;columns:2;column-gap:40px}
${S} .hl h3{column-span:all;margin-bottom:6px;font-variant:small-caps;letter-spacing:.08em;color:${RUST}}
${S} .hl p{break-inside:avoid;margin-bottom:6px;padding-left:18px;text-indent:-18px;text-align:left}
@keyframes ajType{from{opacity:0}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:ajType;animation-duration:.9s}

/* 1 · title page */
${S} .c-kind{left:0;top:92px;width:1280px;text-align:center}
${S} .c-t{left:160px;top:124px;width:960px}
${S} .c-au{left:160px;top:250px;width:960px;text-align:center;font-size:18px}
${S} .c-af{left:160px;top:282px;width:960px;text-align:center}
${S} .c-abs{left:150px;top:330px;width:980px;border:1px solid ${INK};padding:18px 30px 20px;columns:2;column-gap:44px;column-rule:1px solid rgba(39,54,74,.25)}
${S} .c-abs h3{column-span:all;margin-bottom:8px;font-variant:small-caps;letter-spacing:.08em}
${S} .c-kw{left:150px;top:588px;width:980px}
/* 2 · introduction with numbered margin notes */
${S} .i-col{top:84px;width:430px}
${S} .i-col p{font-size:17.5px;line-height:1.65}
${S} .i-col p+p{text-indent:2em}
${S} .i-col h2{margin-bottom:8px}
/* 3 · figure 1 */
${S} .f-h{left:96px;top:78px;width:900px}
${S} .fig{left:96px;top:118px;width:1088px;height:410px}
${S} .fig svg{position:absolute;left:0;top:0;width:100%;height:100%}
${S} .fig .tk{position:absolute;font-size:13px;color:${MUTED};transform:translate(-50%,0)}
${S} .fig .ty{transform:translate(0,-50%)}
${S} .ax{position:absolute;font-size:14px;font-style:italic}
${S} .f-cap{left:96px;top:556px;width:1088px;border-top:1px solid ${INK};padding-top:10px}
${S} .key3{display:inline-flex;gap:16px;margin-left:10px}
${S} .key3 i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:5px}
/* 4 · table */
${S} .t-cap{left:250px;top:110px;width:780px}
${S} .bt{left:250px;top:176px;width:780px;border-collapse:collapse;font-variant-numeric:tabular-nums}
${S} .bt th,${S} .bt td{font-size:16px;padding:9px 10px;text-align:right}
${S} .bt :is(th,td):first-child{text-align:left}
${S} .bt thead tr{border-top:2px solid ${INK};border-bottom:1px solid ${INK}}
${S} .bt thead th{font-weight:600;vertical-align:bottom}
${S} .bt tbody tr:last-child{border-bottom:2px solid ${INK}}
${S} .bt tr.all td{border-top:1px solid rgba(39,54,74,.35);font-weight:600}
${S} .t-fn{left:250px;top:470px;width:780px}
${S} .t-fn p{font-size:15px;color:${MUTED};text-align:left}
/* 5 · methods and sample flow */
${S} .m-col{left:96px;top:84px;width:540px}
${S} .m-col ol{list-style:none;margin:12px 0 0;padding:0;counter-reset:m}
${S} .m-col li{padding-left:42px;position:relative;margin-bottom:14px;font-size:17.5px}
${S} .m-col li::before{counter-increment:m;content:"2." counter(m);position:absolute;left:0;font-weight:700;color:${RUST}}
${S} .fl{left:690px;top:96px;width:494px}
${S} .fl .st{border:1px solid ${INK};background:#fffefa;padding:10px 14px}
${S} .fl .st b{font-size:26px;font-weight:600;margin-right:10px}
${S} .fl .pbar{display:block;height:10px;background:${NAVY};margin-top:8px}
${S} .fl .ex{margin:0 0 0 34px;padding:10px 0 10px 22px;border-left:2px solid ${INK};font-size:15px;color:${MUTED};text-align:left}
/* 6 · equation */
${S} .eq{left:0;top:236px;width:1280px;text-align:center;font:italic 400 54px/1.3 "Source Serif 4","Noto Serif Thai",serif}
${S} .eq sub{font-size:.5em;font-style:italic}
${S} .eq-n{left:1100px;top:262px;font-size:22px}
${S} .eq-h{left:96px;top:150px;width:1088px;text-align:center}
${S} .eq-def{left:200px;top:384px;width:880px;columns:2;column-gap:56px;margin:0}
${S} .eq-def div{display:grid;grid-template-columns:60px 1fr;gap:6px;break-inside:avoid;margin-bottom:10px}
${S} .eq-def dt{font:italic 22px/1.3 "Source Serif 4","Noto Serif Thai",serif;color:${RUST}}
${S} .eq-def dd{margin:0;font-size:16px;line-height:1.55}
/* 7 · forest plot */
${S} .fo-h{left:96px;top:78px;width:760px}
${S} .fo{left:96px;top:134px;width:1088px}
${S} .fo .r{display:grid;grid-template-columns:270px 1fr 200px;align-items:center;height:44px;border-bottom:1px solid rgba(39,54,74,.12)}
${S} .fo .r>span{font-size:16px}
${S} .fo .r>span:last-child{white-space:nowrap;text-align:right;font-variant-numeric:tabular-nums}
${S} .fo .tr{position:relative;height:44px;margin:0 18px}
${S} .fo .tr::before{content:"";position:absolute;left:${FX(0)}%;top:0;bottom:0;border-left:1px dashed ${INK}}
${S} .fo .ci{position:absolute;top:21px;height:2px;background:${INK}}
${S} .fo .fp{position:absolute;top:22px;background:${NAVY};transform:translate(-50%,-50%)}
${S} .fo .dia{position:absolute;top:22px;height:22px;background:${RUST};clip-path:polygon(0 50%,50% 0,100% 50%,50% 100%);transform:translateY(-50%)}
${S} .fo .r.all{border-top:1px solid ${INK};border-bottom:2px solid ${INK}}
${S} .fo .r.all>span{font-weight:700}
${S} .fo .axis{position:relative;height:30px;margin:0 218px 0 288px}
${S} .fo .axis span{position:absolute;top:6px;font-size:13px;color:${MUTED};transform:translateX(-50%)}
${S} .fo-n{left:96px;top:594px;width:1088px}
/* 8 · strengths and limitations */
${S} .two{top:84px;width:420px}
${S} .two h2{border-bottom:1px solid ${INK};padding-bottom:6px;margin-bottom:10px}
${S} .two p{margin-bottom:12px;font-size:18px;line-height:1.65}
${S} .two b{font-variant:small-caps}
/* 9 · references */
${S} .ref-h{left:96px;top:80px}
${S} .refs{left:96px;top:130px;width:750px;margin:0;padding:0;list-style:none;columns:2;column-gap:36px}
${S} .refs li{font-size:16.5px;line-height:1.5;padding-left:30px;text-indent:-30px;margin-bottom:10px;break-inside:avoid;text-align:left}
${S} .refs code{font:13px/1.4 ui-monospace,monospace;color:${NAVY}}
${S} .cite{left:880px;top:128px;width:304px;border:2px solid ${INK};padding:20px 22px;background:#fffefa}
${S} .cite p{text-align:left}
${S} .cite code{display:block;margin-top:12px;font:13px/1.5 ui-monospace,monospace;color:${NAVY};word-break:break-all}
${S} .rec{left:880px;top:470px;width:304px}

@media(max-width:720px){
  ${S} .brand-text{display:block}
  html${S}${S}${S} .header{padding:8px 22px}
  html${S}${S} .content h1{font-size:28px}
  ${S} p,${S} li{text-align:left}
  ${S} .c-abs{columns:1;margin:6px 22px;padding:16px 18px!important}
  ${S} .fig{height:300px;margin:0 22px 62px;padding:0!important}
  ${S} .ax{font-size:13px}
  ${S} .fig .ty{font-size:13px}
  ${S} .bt{display:block;overflow-x:auto;padding:0 22px!important}
  ${S} .bt th,${S} .bt td{padding:8px 6px;font-size:14px}
  ${S} .eq{font-size:30px;text-align:center}${S} .eq-n{display:none}
  ${S} .eq-def{columns:1}
  ${S} .fo .r{grid-template-columns:1fr auto;height:auto;padding:6px 0}
  ${S} .fo .tr{grid-column:1/-1;grid-row:2;margin:0}
  ${S} .fo .axis{margin:0}
  ${S} .refs{columns:1}
  ${S} .cite,${S} .fl .st{margin:0 22px}
  ${S} .content>.fl{padding:14px 22px}
  ${S} .fl .st{margin:0}
}
`,
  slides: [
    s(1, "บทความวิจัย", `
<p class="c-kind en" data-animate>Research article · บทความวิจัย</p>
<h1 class="c-t" data-words>ร่มไม้ริมถนนลดความร้อนผิวทางได้เท่าใด<br>หลักฐานจากถนน 48 ช่วงในฤดูร้อน 2569</h1>
<p class="c-au" data-animate>ณัฐธิดา วงศ์สวัสดิ์<sup>1</sup> · กฤตภาส มีสุข<sup>1</sup> · อรวรรณ แก้วประดิษฐ์<sup>2</sup></p>
<p class="c-af sm" data-animate><sup>1</sup> สาขาวิชาการวางแผนเมือง มหาวิทยาลัยตัวอย่าง &nbsp; <sup>2</sup> ศูนย์ข้อมูลภูมิอากาศเมือง (สมมติ)</p>
<div class="c-abs" data-animate><h3>บทคัดย่อ</h3><p>เราติดตั้งเซนเซอร์วัดอุณหภูมิผิวถนน 48 ช่วงในเมืองตัวอย่างสามแห่ง ระหว่างวันที่ 1 มีนาคมถึง 31 พฤษภาคม 2569 แล้วเทียบกับสัดส่วนร่มไม้ที่วัดจากภาพมุมสูง ทุกร้อยละ 10 ของร่มไม้ที่เพิ่มขึ้น ผิวทางเวลา 14:00 น. จะเย็นลงเฉลี่ย ${f1(-b1 * 10)} องศาเซลเซียส ผลชัดที่สุดบนถนนแนวตะวันออก–ตะวันตกและผิวแอสฟัลต์ ข้อค้นพบนี้ช่วยจัดลำดับถนนที่ควรปลูกต้นไม้ก่อนในงบประมาณปี 2570</p></div>
<p class="c-kw sm" data-animate><b>คำสำคัญ</b> &nbsp;เกาะความร้อนเมือง · ร่มไม้ · อุณหภูมิผิวทาง · ผังเมือง · ข้อมูลเซนเซอร์ &nbsp; | &nbsp; รับต้นฉบับ 4 ส.ค. 2569 · ตอบรับ 9 ธ.ค. 2569</p>`),
    s(2, "1 บทนำ", `
<div class="i-col" style="left:96px" data-animate><h2>1 บทนำ</h2><p>ถนนเป็นพื้นผิวที่ร้อนที่สุดของเมืองในช่วงบ่าย แอสฟัลต์สีเข้มดูดความร้อนไว้ตลอดวันแล้วคายกลับสู่อากาศจนถึงหัวค่ำ<sup>1</sup> คนเดินเท้า ผู้ขับขี่จักรยานยนต์ และผู้ค้าริมทางจึงรับความร้อนนี้โดยตรงมากกว่ากลุ่มอื่น</p><p>เทศบาลหลายแห่งเลือกปลูกต้นไม้ริมถนนเป็นมาตรการแรก เพราะทำได้ทันทีและได้ประโยชน์หลายด้าน</p><p>อย่างไรก็ดี การตัดสินใจว่าจะปลูกถนนสายใดก่อนยังอาศัยความเห็นมากกว่าข้อมูลที่วัดได้<sup>2</sup></p></div>
<div class="i-col" style="left:560px;top:122px" data-animate><p>งานก่อนหน้าส่วนใหญ่วัดอุณหภูมิอากาศ ซึ่งเปลี่ยนช้าและได้รับอิทธิพลจากลมมาก</p><p>งานนี้จึงวัดอุณหภูมิผิวทางโดยตรงทุก 10 นาที<sup>3</sup> เพื่อให้เห็นผลของร่มไม้ในจุดที่คนสัมผัสจริง</p><p>บทความนี้ตอบสองคำถาม ข้อแรก ร่มไม้ที่เพิ่มขึ้นทุกร้อยละ 10 ลดอุณหภูมิผิวทางได้กี่องศา</p><p>ข้อสอง ผลนั้นต่างกันตามทิศของถนนและวัสดุผิวทางหรือไม่</p><p>คำตอบทั้งสองข้อจะใช้จัดลำดับถนน 212 สายที่รอการปลูกต้นไม้ในปีงบประมาณ 2570</p><p>ส่วนที่ 2 อธิบายวิธีเก็บข้อมูล ส่วนที่ 3 รายงานผล และส่วนที่ 4 อภิปรายข้อจำกัด</p></div>
<div class="hl" style="top:478px" data-animate><h3>ประเด็นสำคัญ</h3><p>• วัดผิวถนนจริง 48 ช่วง ทุก 10 นาที ตลอด 92 วัน</p><p>• ร่มไม้ทุกร้อยละ 10 ลดผิวทางได้ราว ${f1(-b1 * 10)} °C</p><p>• ถนนแนวตะวันออก–ตะวันตกได้ประโยชน์มากที่สุด</p><p>• ใช้จัดลำดับถนน 212 สายในปีงบประมาณ 2570</p></div>
<p class="sn" style="left:1024px;top:150px;width:170px" data-animate><sup>1</sup> ผิวแอสฟัลต์คายความร้อนต่อเนื่องราว 5 ชั่วโมงหลังพระอาทิตย์ตก</p>
<p class="sn" style="left:1024px;top:300px;width:170px" data-animate><sup>2</sup> จากการสัมภาษณ์เจ้าหน้าที่สวนสาธารณะ 9 คน ในเดือนมกราคม 2569</p>
<p class="sn" style="left:1024px;top:450px;width:170px" data-animate><sup>3</sup> เซนเซอร์อินฟราเรดติดเสาไฟ สูง 4 เมตรจากผิวถนน</p>`),
    s(3, "3 ผลการศึกษา", `
<h2 class="f-h" data-words>3.1 ร่มไม้มากขึ้น ผิวถนนเย็นลง</h2>
<figure class="fig" style="margin:0" data-animate>
<svg viewBox="0 0 1000 380" preserveAspectRatio="none" role="img" aria-label="แผนภาพการกระจาย 48 จุด แกนนอนคือร่มไม้ร้อยละ 0 ถึง 80 แกนตั้งคืออุณหภูมิผิวทาง 38 ถึง 54 องศา เส้นแนวโน้มลดลง ${f1(-b1 * 10)} องศาต่อร่มไม้ร้อยละ 10">
<g stroke="rgba(39,54,74,.13)" vector-effect="non-scaling-stroke">${[40, 44, 48, 52].map((t) => `<path d="M60 ${Y(t)}H980" vector-effect="non-scaling-stroke"/>`).join("")}${[20, 40, 60].map((c) => `<path d="M${X(c)} 20V350" vector-effect="non-scaling-stroke"/>`).join("")}</g>
<path d="M60 20V350H980" fill="none" stroke="${INK}" stroke-width="1.5" vector-effect="non-scaling-stroke"/>
<path d="M${X(0)} ${Y(b0 + 1.1)}L${X(80)} ${Y(b0 + b1 * 80 + 1.1)}V${Y(b0 + b1 * 80 - 1.1)}L${X(0)} ${Y(b0 - 1.1)}z" fill="${NAVY}" opacity=".08"/>
${pts.map((p) => `<path d="M${X(p.c).toFixed(1)} ${Y(p.y).toFixed(1)}h0" stroke="${p.t === "ก" ? NAVY : p.t === "ข" ? RUST : "#7a6a1c"}" stroke-width="10" stroke-linecap="round" vector-effect="non-scaling-stroke"${p.t === "ค" ? ' opacity=".9"' : ""}/>`).join("")}
<path d="M${X(0)} ${Y(b0)}L${X(80)} ${Y(b0 + b1 * 80)}" stroke="${INK}" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
</svg>
${[0, 20, 40, 60, 80].map((c) => `<span class="tk" aria-hidden="true" style="left:${X(c) / 10}%;top:${(354 / 380) * 100}%">${c}</span>`).join("")}
${[40, 44, 48, 52].map((t) => `<span class="tk ty" aria-hidden="true" style="left:1%;top:${(Y(t) / 380) * 100}%">${t}</span>`).join("")}
<span class="ax" style="right:0;bottom:-30px">ร่มไม้ (% ของพื้นที่ช่วงถนน)</span><span class="ax" style="left:7%;top:-2px">อุณหภูมิผิวทาง 14:00 น. (°C)</span>
</figure>
<p class="f-cap cap" data-animate><b>ภาพที่ 1</b> อุณหภูมิผิวทางเฉลี่ยเวลา 14:00 น. ของถนน 48 ช่วงเทียบกับร่มไม้<br>เส้นทึบคือสมการถดถอย <i>T</i> = ${f1(b0)} ${f1(b1, 3)}<i>C</i> (<i>r</i> = ${f1(r, 2)}) <br>แถบจางคือช่วง ±1.1 °C <span class="key3"><span><i style="background:${NAVY}"></i>เมือง ก</span><span><i style="background:${RUST}"></i>เมือง ข</span><span><i style="background:#7a6a1c"></i>เมือง ค</span></span></p>`),
    s(4, "ตารางที่ 1", `
<p class="t-cap cap" data-animate><b>ตารางที่ 1</b> ลักษณะของช่วงถนนที่วิเคราะห์ แยกตามเมือง ค่าเฉลี่ยระหว่าง 1 มี.ค.–31 พ.ค. 2569</p>
<table class="bt" data-animate><thead><tr><th>เมือง</th><th>ช่วงถนน (n)</th><th>ร่มไม้เฉลี่ย (%)<sup>a</sup></th><th>ผิวทาง 14:00 น. (°C)</th><th>ต่างจากอากาศ (°C)<sup>b</sup></th></tr></thead>
<tbody>${rows.map(([t, k, c, y]) => `<tr><td>เมือง ${t}</td><td>${k}</td><td>${f1(c)}</td><td>${f1(y)}</td><td>+${f1(y - 34.6)}</td></tr>`).join("")}
<tr class="all"><td>รวม</td><td>48</td><td>${f1(mx)}</td><td>${f1(my)}</td><td>+${f1(my - 34.6)}</td></tr></tbody></table>
<div class="t-fn" data-animate><p><sup>a</sup> วัดจากภาพถ่ายมุมสูงความละเอียด 10 ซม. เมื่อวันที่ 15 มีนาคม 2569</p><p><sup>b</sup> อุณหภูมิอากาศเฉลี่ยเวลาเดียวกันของทั้งสามเมืองคือ 34.6 °C</p><p>ข้อมูลทั้งหมดในตารางเป็นข้อมูลสมมติเพื่อการสาธิต</p></div>`),
    s(5, "2 วิธีการศึกษา", `
<div class="m-col" data-animate><h2>2 วิธีการศึกษา</h2><ol>
<li>เลือกช่วงถนนยาว 100 เมตร จำนวน 120 ช่วง จากถนนสายรองที่มีทางเท้าทั้งสองฝั่ง</li>
<li>ติดเซนเซอร์อินฟราเรดหนึ่งตัวต่อช่วง บันทึกทุก 10 นาที ตลอด 92 วัน</li>
<li>คัดช่วงที่ข้อมูลขาดเกินสามวัน หรืออยู่ใต้เมฆหนาในวันวัดออก เหลือ 48 ช่วง</li>
<li>ใช้สมการถดถอย (1) ควบคุมความกว้างถนนและความสูงอาคารสองฝั่ง</li>
<li>แยกวิเคราะห์ตามเมือง ทิศของถนน และวัสดุผิวทาง รวม 7 กลุ่มย่อย</li>
<li>ผู้วัดร่มไม้ไม่ทราบค่าอุณหภูมิของช่วงถนนนั้นจนกว่าจะส่งผลวัดครบ</li></ol></div>
<div class="fl" role="img" aria-label="จำนวนช่วงถนนลดจาก 120 เป็น 96 เป็น 61 และเหลือ 48 ช่วงที่ใช้วิเคราะห์" data-animate>
${funnel.map(([n, l, ex]) => `<div class="st"><b>${n}</b>${l}<span class="pbar" style="width:${(n / 120) * 100}%" aria-hidden="true"></span></div>${ex ? `<p class="ex">${ex}</p>` : ""}`).join("")}</div>`),
    s(6, "สมการที่ 1", `
<p class="eq-h sm" data-animate>แบบจำลองที่ใช้ประมาณผลของร่มไม้ต่ออุณหภูมิผิวทางของช่วงถนน <i>i</i></p>
<p class="eq" data-animate>T<sub>i</sub> = β<sub>0</sub> + β<sub>1</sub>C<sub>i</sub> + β<sub>2</sub>W<sub>i</sub> + β<sub>3</sub>H<sub>i</sub> + ε<sub>i</sub></p>
<p class="eq-n" aria-hidden="true">(1)</p>
<dl class="eq-def" data-animate>
<div><dt>T</dt><dd>อุณหภูมิผิวทางเฉลี่ยเวลา 14:00 น. (°C)</dd></div>
<div><dt>C</dt><dd>สัดส่วนร่มไม้ของช่วงถนน (%)</dd></div>
<div><dt>W</dt><dd>ความกว้างผิวจราจร (เมตร)</dd></div>
<div><dt>H</dt><dd>ความสูงอาคารเฉลี่ยสองฝั่ง (เมตร)</dd></div>
<div><dt>β₁</dt><dd>ผลของร่มไม้ที่ต้องการประมาณ</dd></div>
<div><dt>ε</dt><dd>ความคลาดเคลื่อนสุ่ม</dd></div></dl>`),
    s(7, "3.2 ผลแยกกลุ่ม", `
<h2 class="fo-h" data-words>3.2 ผลของร่มไม้แยกตามกลุ่มย่อย</h2>
<div class="fo" role="img" aria-label="แผนภาพป่า ผลต่อร่มไม้ร้อยละ 10 ทุกกลุ่มติดลบ รวมทั้งหมด ${f1(b1 * 10)} องศา" data-animate>
${forest.map(([l, e, lo, hi, n]) => `<div class="r"><span>${l}</span><div class="tr" aria-hidden="true"><i class="ci" style="left:${FX(lo)}%;width:${FX(hi) - FX(lo)}%"></i><i class="fp" style="left:${FX(e)}%;width:${6 + n / 2}px;height:${6 + n / 2}px"></i></div><span>${f1(e)} [${f1(lo)}, ${f1(hi)}]</span></div>`).join("")}
<div class="r all"><span>รวม 48 ช่วง</span><div class="tr" aria-hidden="true"><i class="dia" style="left:${FX(b1 * 10 - 0.3)}%;width:${FX(0.6) - FX(0)}%"></i></div><span>${f1(b1 * 10)} [${f1(b1 * 10 - 0.3)}, ${f1(b1 * 10 + 0.3)}]</span></div>
<div class="axis" aria-hidden="true">${[-3, -2, -1, 0].map((v) => `<span style="left:${FX(v)}%">${f1(v)}</span>`).join("")}</div></div>
<p class="fo-n sm" data-animate>°C ต่อร่มไม้ที่เพิ่มขึ้นร้อยละ 10 · ช่วงความเชื่อมั่น 95% · ขนาดสี่เหลี่ยมตามจำนวนช่วงถนน</p>`),
    s(8, "4 อภิปราย", `
<div class="two" style="left:96px" data-animate><h2>จุดแข็ง</h2><p><b>วัดที่ผิวทางโดยตรง</b> ทุก 10 นาทีตลอดสามเดือน จึงเห็นช่วงร้อนสุดของวันได้ครบ ไม่ต้องประมาณจากภาพดาวเทียมที่ถ่ายวันละครั้ง</p><p><b>ควบคุมรูปทรงถนน</b> ด้วยความกว้างและความสูงอาคาร ทำให้ผลของร่มไม้ไม่ปนกับเงาตึก</p><p><b>ทำซ้ำได้</b> เพราะเซนเซอร์ราคาตัวละ 2,400 บาท และติดตั้งบนเสาไฟเดิมโดยไม่ต้องขออนุญาตใหม่</p></div>
<div class="two" style="left:546px" data-animate><h2>ข้อจำกัด</h2><p><b>ฤดูเดียว</b> ข้อมูลมาจากฤดูร้อน 2569 เท่านั้น ผลในฤดูฝนอาจเล็กกว่านี้เพราะผิวทางเปียก</p><p><b>คัดออกมาก</b> เหลือ 48 จาก 120 ช่วง ช่วงที่ถูกตัดออกมักเป็นถนนกำลังก่อสร้าง ซึ่งอาจร้อนกว่าค่าเฉลี่ย</p><p><b>ไม่ได้วัดคน</b> งานนี้ไม่ได้วัดความรู้สึกร้อนของผู้เดินถนน งานต่อไปจะสอบถามผู้ค้าริมทาง 300 รายในเดือนเมษายน 2570</p></div>
<div class="hl" style="top:470px;width:870px" data-animate><h3>5 ข้อเสนอต่อเทศบาล</h3><p>• ปลูกก่อนบนถนนแนวตะวันออก–ตะวันตกที่มีร่มไม้ต่ำกว่าร้อยละ 20</p><p>• เลือกพันธุ์ไม้ทรงพุ่มกว้างที่โตเต็มที่ภายใน 5 ปี</p><p>• ติดเซนเซอร์ต่อเนื่องอีก 2 ฤดูเพื่อติดตามผล</p><p>• รายงานผลต่อสภาเทศบาลภายในเดือนกันยายน 2570</p></div>
<p class="sn" style="left:1000px;top:130px;width:184px" data-animate><sup>4</sup> ผลที่ได้ใช้กับถนนสายรองกว้าง 6–12 เมตรเท่านั้น ถนนสายหลักต้องศึกษาแยก</p>
<p class="sn" style="left:1000px;top:330px;width:184px" data-animate><sup>5</sup> ผู้ประเมินบทความสองท่านขอให้รายงานผลฤดูฝนในฉบับถัดไป</p>`),
    s(9, "เอกสารอ้างอิง", `
<h2 class="ref-h" data-words>เอกสารอ้างอิง</h2>
<ol class="refs" data-animate>
<li>[1] ชาตรี บุญมา (2566) ความร้อนสะสมของผิวถนนในเขตเมือง <i>วารสารวิศวกรรมเมือง</i> 12(3): 44–58. <code>ofr-s.2566.0312</code></li>
<li>[2] พิมพ์ชนก ศรีสุข และคณะ (2567) การเลือกพื้นที่ปลูกต้นไม้ของเทศบาล <i>วารสารนโยบายท้องถิ่น</i> 8(1): 1–19. <code>ofr-s.2567.0108</code></li>
<li>[3] Tanaka, R. (2565) Infrared sensing of street surfaces. <i>Urban Climate Notes</i> 4: 77–90. <code>ofr-s.2565.0477</code></li>
<li>[4] วิไลวรรณ ทองดี (2568) ร่มไม้และการเดินเท้าในฤดูร้อน <i>วารสารผังเมือง</i> 15(2): 101–118. <code>ofr-s.2568.1502</code></li>
<li>[5] ศูนย์ข้อมูลภูมิอากาศเมือง (2569) คู่มือติดตั้งเซนเซอร์บนเสาไฟ ฉบับที่ 2 <code>ofr-s.2569.0002</code></li>
<li>[6] Okafor, L. &amp; Mehta, S. (2568) Canopy and asphalt. <i>Street Ecology</i> 9: 12–30. <code>ofr-s.2568.0912</code></li></ol>
<div class="cite" data-animate><h3>การอ้างอิงบทความนี้</h3><p style="margin-top:8px">วงศ์สวัสดิ์ ณ., มีสุข ก. และแก้วประดิษฐ์ อ. (2570) ร่มไม้ริมถนนลดความร้อนผิวทางได้เท่าใด <i>Open Field Review</i> 7(2): 214–222.</p><code>ofr-s.2570.0702.0214</code></div>
<p class="rec sn" data-animate>ติดต่อผู้เขียนหลัก ณัฐธิดา วงศ์สวัสดิ์ · natthida@example.org · ชุดข้อมูลเปิดให้ดาวน์โหลดหลังวันที่ 1 เมษายน 2570</p>`),
  ].join("\n").replace(/="[^"]*"/g, (a) => a.replace(/\d+\.\d{2,}/g, (m) => String(+(+m).toFixed(1)))),
};
