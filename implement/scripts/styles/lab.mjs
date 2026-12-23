// Research Lab: a research note on the frame system. Every slide keeps one frame
// (mono kicker row → headline + context line → one content band → figure-caption takeaway → footer).
// White lab paper alternates with ink slides; cobalt and signal green mark data only.
// The signature detail is the journal caption: every takeaway starts with a "Fig. N" label.
// All values are fictional samples for the template.
const S = '[data-style="lab"]';
const team = "ทีมวิจัยตัวอย่าง";
const head = (kicker, section) => `<div class="header">
    <div class="kicker">${kicker}</div>
    <div class="brand"><div class="mark brand-initials">RN</div><div class="brand-text"><strong>${team}</strong><span>${section}</span></div></div>
  </div>`;
const foot = (src, n) => `<div class="footer"><span>${src}</span><span>${String(n).padStart(2, "0")} / 10</span></div>`;
const take = (fig, text) => `<div class="lr-take" data-animate><b>${fig}</b>${text}</div>`;
const cols = (items, n = items.length) => `<div class="lr-cols" style="--n:${n}">
${items.map((x, i) => `      <div class="lr-col" data-animate><div class="lr-no">${x[2] || String(i + 1).padStart(2, "0")}</div><h3>${x[0]}</h3><p>${x[1]}</p></div>`).join("\n")}
    </div>`;
// a small line chart: two series over four blocks; y is accuracy 60–90%
const chart = (label, a, b) => {
  const pt = v => v.map((y, i) => `${60 + i * 160},${240 - (y - 60) * 7}`).join(" ");
  return `<svg class="lr-chart" viewBox="0 0 600 280" preserveAspectRatio="none" role="img" aria-label="${label}">
        <g class="lr-axis"><path d="M40 30V240H580"/><path d="M40 170H580M40 100H580" opacity=".45"/></g>
        <polyline class="lr-s1" points="${pt(a)}"/><polyline class="lr-s2" points="${pt(b)}"/>
        ${a.map((y, i) => `<circle class="lr-d1" cx="${60 + i * 160}" cy="${240 - (y - 60) * 7}" r="6"/>`).join("")}${b.map((y, i) => `<circle class="lr-d2" cx="${60 + i * 160}" cy="${240 - (y - 60) * 7}" r="6"/>`).join("")}
      </svg>`;
};
const panel = (id, on, label, a, b, rows) => `<div role="tabpanel" id="lab-p${id}" aria-labelledby="lab-t${id}"${on ? "" : " hidden"} class="lr-panel">
      <figure class="lr-fig">${chart(label, a, b)}<figcaption><span class="lr-key1">ช่วงพักมาตรฐาน</span><span class="lr-key2">ช่วงพัก 90 วินาที</span><span>Block 1–4</span></figcaption></figure>
      <div class="lr-readout">${rows.map(r => `<div><span class="lr-label">${r[0]}</span><strong>${r[1]}</strong></div>`).join("")}</div>
    </div>`;

export default {
  id: "lab",
  name: "Research Lab",
  category: "science",
  register: "education",
  transition: "fade",
  fonts: "https://fonts.googleapis.com/css2?family=IBM+Plex+Serif:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&family=Noto+Sans+Thai:wght@400;500;600;700&display=swap",
  icons: [["file-text", "regular"]],
  routing: {
    useWhen: "A research finding, evidence review, experiment, or scientific poster needs a precise journal-figure rhythm",
    fonts: "IBM Plex Serif + IBM Plex Mono EN · Noto Sans Thai TH",
    grammar: "one fixed frame per slide on white lab paper alternating with ink slides, mono kickers with a cobalt dash, numbered columns on hairlines, line charts and effect bars in cobalt and signal green only, zebra table with an ink head row, every takeaway written as a Fig. caption with a cobalt left rule, page footer",
    avoid: "cards, shadows, gradients, stock laboratory clichés, science-fiction neon, rainbow data series, decorative formulas, unlabeled charts, changing the frame between slides",
  },
  css: String.raw`
html${S}{--a1:#2148d8;--a2:#41bf67;--a3:#111318;--grad:linear-gradient(90deg,#2148d8,#2148d8);--bg0:#f6f8fb;--bg1:#ffffff;--ink:#111318;--muted:#475061;--line:#cfd6e2;--glass:#ffffff;--soft:#eef2f8;--on-a1:#ffffff;--slide-bg:#f8fafc;--th-ink:#ffffff;--media-r:2px;
  --lr-cobalt:#2148d8;--lr-green:#1f8a45;--lr-mark2:#41bf67;--lr-zebra:#eef2f8;
  --sans:"IBM Plex Serif","Noto Sans Thai","Leelawadee UI",Georgia,serif;--display:var(--sans);--mono:"IBM Plex Mono","Noto Sans Thai",monospace}
${S} .bg{background:#f8fafc}
${S} .bg::before,${S} .bg::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette{display:none}
${S} .slide{padding:30px 66px 20px;background:var(--slide-bg);color:var(--ink)}
${S} .slide::before{height:6px;background:var(--lr-cobalt);opacity:1}
${S} .slide::after{display:none}
${S} .slide.night{--ink:#f3f5f9;--muted:#bcc4d2;--line:#3b4352;--lr-cobalt:#8ea6ff;--lr-green:#6ad88d;--lr-mark2:#6ad88d;--lr-zebra:transparent;--slide-bg:#14171e}
${S} .slide.night::before{background:#6ad88d}

/* frame */
${S} .header{min-height:36px}
${S} .kicker{display:flex;align-items:center;gap:14px;color:var(--lr-cobalt);font:600 13px/1.4 var(--mono);letter-spacing:.14em;text-transform:uppercase}
${S} .kicker::before{content:"";width:36px;height:4px;background:var(--lr-green);flex:none}
${S} .header .brand{gap:10px}
${S} .header .mark{width:30px;height:30px;border-radius:2px;background:var(--lr-cobalt);color:var(--slide-bg);font:600 12px/1 var(--mono);box-shadow:none}
${S} .brand-text strong{font-size:14px;font-weight:600;color:var(--ink)}
${S} .brand-text span{font-size:12.5px;color:var(--muted)}
${S} .content{justify-content:flex-start;padding:20px 0 0;overflow:visible}
${S} h2{font-size:40px;line-height:1.26;letter-spacing:-.005em;margin:0;font-weight:600;color:var(--ink);max-width:1080px}
${S} h3{font-size:22px;line-height:1.35;margin:0;font-weight:600;color:var(--ink)}
${S} .lr-sub{font-size:20px;line-height:1.5;color:var(--muted);margin:8px 0 0;max-width:1040px}
${S} .lr-body{display:flex;flex:1 1 auto;margin:28px 0 22px;min-height:0}
${S} .lr-body>*{flex:1}
${S} .lr-take{margin:0 0 14px;padding:2px 0 2px 18px;border-left:5px solid var(--lr-cobalt);font-size:18px;font-weight:600;line-height:1.5;color:var(--ink)}
${S} .lr-take b{font:600 14px/1 var(--mono);letter-spacing:.08em;color:var(--lr-cobalt);margin-right:12px;text-transform:uppercase}
${S} .footer{border-top:1px solid var(--line);padding-top:10px;font:500 13px/1.4 var(--mono);letter-spacing:.04em;color:var(--muted)}
${S} .footer span{color:var(--muted)}
${S} p{color:var(--muted)}
${S} em{font-style:normal;color:var(--lr-cobalt)}
${S} .lr-label{display:block;font:600 13px/1.4 var(--mono);letter-spacing:.1em;color:var(--muted);text-transform:uppercase}

/* numbered columns on hairlines */
${S} .lr-cols{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));width:100%}
${S} .lr-col{padding:0 24px 6px 28px;border-left:1px solid var(--line)}
${S} .lr-col:first-child{padding-left:0;border-left:0}
${S} .lr-col:last-child{padding-right:0}
${S} .lr-col p{font-size:18px;line-height:1.55;margin:8px 0 0}
${S} .lr-no{display:flex;align-items:center;gap:16px;margin-bottom:22px;font:600 34px/1.15 var(--mono);color:var(--lr-cobalt)}
${S} .lr-no::after{content:"";flex:1;height:2px;background:var(--line)}
${S} .lr-col:last-child .lr-no::after{background:var(--lr-mark2)}

/* big numbers */
${S} .lr-stats{display:grid;grid-template-columns:repeat(var(--n,3),minmax(0,1fr));gap:56px;width:100%;align-self:center}
${S} .lr-stat{border-top:4px solid var(--lr-cobalt);padding-top:18px}
${S} .lr-stat:last-child{border-color:var(--lr-mark2)}
${S} .lr-stat .big-number{display:inline;font:600 76px/1.1 var(--mono);letter-spacing:-.03em;color:var(--lr-cobalt)}
${S} .lr-stat .lr-unit{font:600 28px/1 var(--mono);color:var(--lr-cobalt);margin-right:10px}
${S} .lr-stat h3{margin-top:12px}
${S} .lr-stat p{font-size:18px;line-height:1.55;margin:6px 0 0}

/* effect rows: domain · estimate · bar with interval */
${S} .lr-rows{display:flex;flex-direction:column;width:100%}
${S} .lr-row{flex:1;display:grid;grid-template-columns:var(--cols,26% 14% 1fr);align-items:center;gap:0 24px;padding:12px 0;border-top:1px solid var(--line)}
${S} .lr-row:last-child{border-bottom:1px solid var(--line)}
${S} .lr-row p{margin:0;font-size:18px;line-height:1.5}
${S} .lr-code{font:600 28px/1.2 var(--mono);color:var(--lr-cobalt)}
${S} .lr-track{position:relative;height:28px;border-left:2px solid var(--muted)}
${S} .lr-track i{position:absolute;left:0;top:9px;height:10px;width:var(--w);background:var(--lr-cobalt)}
${S} .lr-track s{position:absolute;top:13px;height:2px;left:var(--lo);width:calc(var(--hi) - var(--lo));background:var(--ink)}
${S} .lr-track s::before,${S} .lr-track s::after{content:"";position:absolute;top:-7px;width:2px;height:16px;background:var(--ink)}
${S} .lr-track s::before{left:0}${S} .lr-track s::after{right:0}
${S} .lr-row.lr-ref{--cols:24% 1fr}
${S} .lr-row.lr-ref .lr-code{font-size:18px;line-height:1.4;color:var(--ink);font-family:var(--sans)}
${S} .lr-row.lr-ref p{font-family:var(--mono);font-size:16px}

/* table with an ink head row */
${S} .table-scroll{height:100%}
${S} .lr-table{width:100%;height:100%;border-collapse:collapse;font-size:17px;line-height:1.45}
${S} .lr-table th{background:#111318;color:#ffffff;font:600 14px/1.4 var(--mono);letter-spacing:.06em;text-align:left;padding:11px 16px}
${S} .lr-table td{padding:10px 16px;vertical-align:middle;border-bottom:1px solid var(--line);color:var(--ink);font-family:var(--mono);font-size:17px}
${S} .lr-table td:first-child{width:30%;font-family:var(--sans);font-weight:600;color:var(--lr-cobalt)}
${S} .lr-table tbody tr:nth-child(odd){background:var(--lr-zebra)}

/* figure tabs A/B/C */
${S} .lr-tabs{display:flex;flex-direction:column;width:100%}
${S} .lr-tabs [role=tablist]{gap:0;margin:0 0 14px;border-bottom:1px solid var(--line)}
${S} .lr-tabs [role=tab]{border:0;border-bottom:3px solid transparent;border-radius:0;background:none;padding:8px 18px 10px 0;margin-right:22px;font:600 15px/1.4 var(--mono);letter-spacing:.06em;color:var(--muted)}
${S} .lr-tabs [role=tab][aria-selected=true]{background:none;color:var(--lr-cobalt);border-bottom-color:var(--lr-cobalt)}
${S} .lr-panel:not([hidden]){flex:1;display:grid;grid-template-columns:1.55fr 1fr;gap:0 40px;min-height:0}
${S} .lr-fig{margin:0;display:flex;flex-direction:column;min-height:0}
${S} .lr-chart{flex:1;width:100%;min-height:180px}
${S} .lr-axis path{fill:none;stroke:var(--muted);stroke-width:1.5}
${S} .lr-s1,${S} .lr-s2{fill:none;stroke-width:4;vector-effect:non-scaling-stroke}
${S} .lr-s1{stroke:var(--lr-cobalt)}${S} .lr-s2{stroke:var(--lr-mark2)}
${S} .lr-d1{fill:var(--lr-cobalt)}${S} .lr-d2{fill:var(--lr-mark2)}
${S} .lr-fig figcaption{display:flex;gap:22px;flex-wrap:wrap;margin-top:8px;font:500 14px/1.4 var(--mono);color:var(--muted)}
${S} .lr-key1::before,${S} .lr-key2::before{content:"";display:inline-block;width:22px;height:4px;margin-right:8px;vertical-align:middle;background:var(--lr-cobalt)}
${S} .lr-key2::before{background:var(--lr-mark2)}
${S} .lr-readout{display:flex;flex-direction:column;justify-content:space-evenly;border-left:1px solid var(--line);padding-left:28px}
${S} .lr-readout div{border-top:1px solid var(--line);padding:12px 0}
${S} .lr-readout strong{display:block;font:600 22px/1.4 var(--mono);color:var(--ink);margin-top:2px}

/* cover */
${S} .slide.lr-cover{padding:40px 70px 26px}
${S} .lr-cover .content{padding-top:48px}
${S} .lr-cover h1{font-size:56px;line-height:1.24;letter-spacing:-.01em;margin:20px 0 18px;font-weight:600;color:var(--ink);max-width:900px}
${S} .lr-cover .lr-sub{font-size:22px;max-width:860px}
${S} .lr-facts{display:grid;grid-template-columns:repeat(4,1fr);margin-top:auto;margin-bottom:18px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
${S} .lr-facts div{padding:14px 16px;border-left:1px solid var(--line)}
${S} .lr-facts div:first-child{border-left:0;padding-left:0}
${S} .lr-facts strong{display:block;font:600 22px/1.35 var(--mono);color:var(--ink);margin-top:4px}
${S} .lr-close .lr-take{font-size:22px}
${S} .lr-note{display:inline-flex;align-items:center;gap:8px}
${S} .lr-note .ph-icon{width:16px;height:16px}

/* motion: a short, quiet rise */
${S} .slide.active [data-animate]{animation-name:lrRise;animation-duration:.5s}
${S} .slide.active [data-words] .w{animation-name:lrWord;animation-duration:.55s}
@keyframes lrRise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes lrWord{from{opacity:0;transform:translateY(.25em)}to{opacity:1;transform:none;filter:none}}

@media(max-width:720px){
  ${S} .slide,${S} .slide.lr-cover{padding:28px 22px 22px}
  ${S} .header{flex-wrap:wrap;gap:10px}
  ${S} h2{font-size:28px}
  ${S} .lr-sub{font-size:17px}
  ${S} .lr-cover .content{padding-top:20px}
  ${S} .lr-cover h1{font-size:36px}
  ${S} .lr-body{margin:20px 0 0;flex:none}
  ${S} .table-scroll,${S} .lr-table{height:auto}
  ${S} .lr-table{min-width:600px}
  ${S} .lr-row{flex:none;grid-template-columns:1fr;gap:6px}
  ${S} .lr-row.lr-ref{grid-template-columns:1fr}
  ${S} .lr-cols,${S} .lr-stats{grid-template-columns:1fr;gap:0}
  ${S} .lr-col,${S} .lr-col:first-child{padding:16px 0;border-left:0;border-top:1px solid var(--line)}
  ${S} .lr-no{margin-bottom:10px;font-size:26px}
  ${S} .lr-stat{margin-bottom:24px}
  ${S} .lr-stat .big-number{font-size:48px}
  ${S} .lr-panel:not([hidden]){grid-template-columns:1fr;gap:16px}
  ${S} .lr-chart{height:200px;flex:none}
  ${S} .lr-readout{border-left:0;padding-left:0}
  ${S} .lr-facts{grid-template-columns:1fr 1fr}
  ${S} .lr-facts div{border-left:0;padding-left:0;border-top:1px solid var(--line)}
  ${S} .lr-take{margin:22px 0 14px}
  ${S} .lr-close .lr-take{font-size:19px}
  html${S}${S} .header .kicker{display:flex;flex:1 1 100%;min-width:0;max-width:100%;order:2;font-size:12px;letter-spacing:.08em;white-space:normal;color:var(--lr-cobalt)!important}
  html${S}${S} .lr-cover .content>.kicker{display:flex;width:auto;max-width:none;white-space:normal;justify-content:flex-start;text-align:left;font-size:12px;letter-spacing:.08em}
  html${S}${S} .footer{flex-wrap:wrap;gap:4px 12px}
  html${S}${S} .footer span{background:none;padding:0;color:var(--muted)!important}
}
`,
  slides: String.raw`
<section class="slide active night lr-cover">
  <div class="header">
    <div class="brand"><div class="mark brand-initials">RN</div><div class="brand-text"><strong>${team}</strong><span>Applied cognition · Research note 01</span></div></div>
  </div>
  <div class="content">
    <div class="kicker" data-animate>Research note · preprint draft</div>
    <h1 data-words>ช่วงพักสั้น<br>กับการกลับมาของสมาธิ</h1>
    <p class="lr-sub" data-animate>การศึกษานำร่อง: ช่วงพัก 90 วินาทีช่วยให้งานวิเคราะห์ต่อเนื่องแม่นยำขึ้นหรือไม่</p>
    <div class="lr-facts" data-animate>
      <div><span class="lr-label">Sample</span><strong>n = 48</strong></div>
      <div><span class="lr-label">Design</span><strong>2 × 3 blocks</strong></div>
      <div><span class="lr-label">Primary</span><strong>Accuracy (%)</strong></div>
      <div><span class="lr-label">Analysis</span><strong>Mixed model</strong></div>
    </div>
  </div>
  ${foot("ข้อมูลทั้งหมดเป็นตัวอย่างเพื่อสาธิต ไม่ใช่ผลการศึกษาจริง", 1)}
</section>

<section class="slide">
  ${head("RQ 01 · Research question", "คำถามวิจัย")}
  <div class="content">
    <h2 data-animate>ช่วงพัก 90 วินาที ช่วยให้งานวิเคราะห์แม่นขึ้นหรือไม่?</h2>
    <p class="lr-sub" data-animate>คำถามนี้กำหนดหน่วยวิเคราะห์ ตัวแปรผลลัพธ์ และกรอบเวลาไว้ในประโยคเดียว</p>
    <div class="lr-body">${cols([
      ["ช่วงพักช่วยรีเซ็ตความสนใจ", "คาดว่าความแม่นยำหลังช่วงพักสูงขึ้นในงานที่ใช้ความจำใช้งาน", "H₁"],
      ["งานวิเคราะห์ 1 block", "แต่ละ block ใช้เวลา 8 นาที และใช้ชุดโจทย์ที่จับคู่ความยาก", "UNIT"],
      ["ไม่ทดสอบผลระยะยาว", "ผลที่ได้อธิบายเฉพาะช่วงเวลาสั้นภายในการทดลองนี้", "SCOPE"],
    ])}</div>
    ${take("Fig. 1", "ตัวแปรต้นมีตัวเดียวคือความยาวช่วงพัก")}
  </div>
  ${foot("Research note 01 · กรอบการศึกษา", 2)}
</section>

<section class="slide">
  ${head("Methods · protocol", "ระเบียบวิธี")}
  <div class="content">
    <h2 data-animate>สี่ช่วงของการเก็บข้อมูล</h2>
    <p class="lr-sub" data-animate>ผู้เข้าร่วมทุกคนผ่านทั้งสองเงื่อนไข โดยสลับลำดับแบบสุ่ม</p>
    <div class="lr-body">${cols([
      ["คัดกรอง", "ตรวจคุณสมบัติเบื้องต้นและขอความยินยอมจากผู้เข้าร่วม"],
      ["สุ่มลำดับ", "สลับลำดับเงื่อนไขเพื่อลดผลจากลำดับการทำโจทย์"],
      ["ทดลอง", "ทำงานวิเคราะห์ 3 blocks พร้อมช่วงพักตามเงื่อนไข"],
      ["วิเคราะห์", "ประมาณขนาดผลและช่วงความเชื่อมั่นด้วยแบบจำลองผสม"],
    ])}</div>
    ${take("Fig. 2", "เอกสารที่ผู้เข้าร่วมเห็นไม่ได้แสดงในสไลด์นี้")}
  </div>
  ${foot("Research note 01 · ระเบียบวิธี", 3)}
</section>

<section class="slide">
  ${head("Results · Figure 3", "ผลหลัก")}
  <div class="content">
    <h2 data-animate>แนวโน้มจำแนกตามชุดข้อมูล</h2>
    <p class="lr-sub" data-animate>เลือกชุดข้อมูลเพื่อเทียบความแม่นยำเฉลี่ยของสองเงื่อนไขใน 4 blocks</p>
    <div class="lr-body" data-animate><div class="tabs lr-tabs">
      <div role="tablist" aria-label="เลือกชุดข้อมูล">
        <button role="tab" id="lab-t1" aria-controls="lab-p1" aria-selected="true">A · Overall</button>
        <button role="tab" id="lab-t2" aria-controls="lab-p2">B · High load</button>
        <button role="tab" id="lab-t3" aria-controls="lab-p3">C · Low load</button>
      </div>
      ${panel(1, true, "กราฟเส้นความแม่นยำรวม: ช่วงพัก 90 วินาทีสูงกว่าช่วงพักมาตรฐานทุก block", [68, 72, 75, 78], [70, 76, 80, 83], [["Δ at block 4", "+4.9 pp"], ["95% CI", "[1.8, 8.0]"], ["n", "48 / fictional"]])}
      ${panel(2, false, "กราฟเส้นงานภาระสูง: ความต่างระหว่างเงื่อนไขชัดกว่าในช่วงแรก", [63, 66, 70, 72], [66, 73, 77, 79], [["Mean Δ", "+6.2 pp"], ["Load", "high"], ["n", "24 / fictional"]])}
      ${panel(3, false, "กราฟเส้นงานภาระต่ำ: สองเงื่อนไขอยู่ใกล้กันตลอด", [76, 79, 81, 83], [77, 80, 83, 85], [["Mean Δ", "+1.8 pp"], ["Load", "low"], ["n", "24 / fictional"]])}
    </div></div>
    ${take("Fig. 3", "ความต่างชัดที่สุดในงานภาระสูง ค่าทั้งหมดเป็นตัวอย่าง")}
  </div>
  ${foot("Research note 01 · ผลหลัก", 4)}
</section>

<section class="slide night">
  ${head("Effect estimates", "ขนาดผล")}
  <div class="content">
    <h2 data-animate>แนวโน้มเดียวกันในหลายตัวชี้วัด</h2>
    <p class="lr-sub" data-animate>Cohen's d พร้อมช่วงความเชื่อมั่น 95% ของแต่ละตัวชี้วัด</p>
    <div class="lr-body"><div class="lr-rows">
      <div class="lr-row" data-animate><h3>การฟื้นสมาธิ</h3><div class="lr-code">0.42</div><div class="lr-track" style="--w:42%;--lo:24%;--hi:60%"><i></i><s></s></div></div>
      <div class="lr-row" data-animate><h3>ความแม่นยำของงาน</h3><div class="lr-code">0.31</div><div class="lr-track" style="--w:31%;--lo:14%;--hi:48%"><i></i><s></s></div></div>
      <div class="lr-row" data-animate><h3>ภาระที่รู้สึก</h3><div class="lr-code">0.27</div><div class="lr-track" style="--w:27%;--lo:9%;--hi:45%"><i></i><s></s></div></div>
      <div class="lr-row" data-animate><h3>เวลาตอบสนอง</h3><div class="lr-code">0.18</div><div class="lr-track" style="--w:18%;--lo:2%;--hi:34%"><i></i><s></s></div></div>
    </div></div>
    ${take("Fig. 4", "ทุกช่วงอยู่ด้านบวก แต่ช่วงของเวลาตอบสนองเกือบแตะศูนย์")}
  </div>
  ${foot("Research note 01 · ค่าตัวอย่าง ไม่ใช่ผลอนุมาน", 5)}
</section>

<section class="slide">
  ${head("Table 1 · descriptives", "ตารางข้อมูล")}
  <div class="content">
    <h2 data-animate>ภาพรวมของแต่ละเงื่อนไข</h2>
    <p class="lr-sub" data-animate>Mean accuracy คือความแม่นยำเฉลี่ย SD คือส่วนเบี่ยงเบนมาตรฐาน CI คือช่วงความเชื่อมั่น</p>
    <div class="lr-body" data-animate><div class="table-scroll" style="width:100%"><table class="lr-table">
      <thead><tr><th>CONDITION</th><th>n</th><th>MEAN ACCURACY</th><th>SD</th><th>95% CI</th></tr></thead>
      <tbody>
        <tr><td>ช่วงพักมาตรฐาน</td><td>48</td><td>74.2%</td><td>8.7</td><td>71.7–76.7</td></tr>
        <tr><td>ช่วงพัก 90 วินาที</td><td>48</td><td>78.4%</td><td>9.1</td><td>75.8–81.0</td></tr>
        <tr><td>กลุ่มภาระสูง</td><td>24</td><td>71.8%</td><td>10.2</td><td>67.5–76.1</td></tr>
        <tr><td>กลุ่มภาระต่ำ</td><td>24</td><td>82.6%</td><td>6.4</td><td>79.9–85.3</td></tr>
      </tbody>
    </table></div></div>
    ${take("Table 1", "ค่าในตารางเป็นข้อมูลสังเคราะห์ ห้ามใช้เป็นหลักฐาน")}
  </div>
  ${foot("Research note 01 · ตารางตัวอย่าง", 6)}
</section>

<section class="slide">
  ${head("Hypothesis vs result", "เทียบสมมติฐานและผล")}
  <div class="content">
    <h2 data-animate>ผลตัวอย่างสนับสนุนทิศทาง แต่ยังไม่ใช่ข้อสรุป</h2>
    <p class="lr-sub" data-animate>แยกสิ่งที่กำหนดไว้ล่วงหน้าออกจากสิ่งที่พบในข้อมูล</p>
    <div class="lr-body"><div class="lr-cols" style="--n:2">
      <div class="lr-col" data-animate><div class="lr-no">H₁</div><h3>สมมติฐานที่กำหนดไว้ก่อน</h3><p>ช่วงพัก 90 วินาทีจะเพิ่มความแม่นยำใน block ถัดไป เมื่อเทียบกับช่วงพักมาตรฐาน</p><p><span class="lr-label">Direction · +Δ accuracy</span></p></div>
      <div class="lr-col" data-animate><div class="lr-no">Δ</div><h3>สิ่งที่พบในข้อมูลตัวอย่าง</h3><p>แนวโน้มเป็นไปตามสมมติฐานในภาพรวม แต่ขนาดผลต้องอ่านร่วมกับข้อจำกัดของการออกแบบ</p><p><span class="lr-label">Observed · +4.9 pp · tentative</span></p></div>
    </div></div>
    ${take("Fig. 5", "สไลด์นี้ไม่ใช้แทนการทดสอบทางสถิติหรือการทบทวนโดยผู้เชี่ยวชาญ")}
  </div>
  ${foot("Research note 01 · สมมติฐานและผล", 7)}
</section>

<section class="slide night">
  ${head("Primary estimate", "ค่าหลัก")}
  <div class="content">
    <h2 data-animate>สามตัวเลขที่ต้องอ่านพร้อมกัน</h2>
    <p class="lr-sub" data-animate>ค่า p อย่างเดียวไม่พอ ต้องดูขนาดผลและขนาดตัวอย่างร่วมด้วย</p>
    <div class="lr-body"><div class="lr-stats" style="--n:3">
      <div class="lr-stat" data-animate><span class="lr-unit">p</span><div class="big-number">0.014</div><h3>ความน่าจะเป็นตัวอย่าง</h3><p>ใช้สาธิตการนำเสนอ ไม่ใช้ตัดสินใจ</p></div>
      <div class="lr-stat" data-animate><span class="lr-unit">d</span><div class="big-number">0.42</div><h3>ขนาดผล</h3><p>ความแม่นยำในเงื่อนไขช่วงพักสั้น</p></div>
      <div class="lr-stat" data-animate><span class="lr-unit">n</span><div class="big-number" data-count="48">48</div><h3>ผู้เข้าร่วม</h3><p>ขนาดตัวอย่างสมมติของการศึกษานำร่อง</p></div>
    </div></div>
    ${take("Fig. 6", "ตัวเลขทั้งสามเป็นค่าสมมติ ไม่ใช่ผลการศึกษาจริง")}
  </div>
  ${foot("Research note 01 · ค่าตัวอย่าง", 8)}
</section>

<section class="slide">
  ${head("References", "เอกสารอ้างอิง")}
  <div class="content">
    <h2 data-animate>หลักการที่อยู่เบื้องหลังการรายงานชุดนี้</h2>
    <p class="lr-sub" data-animate>มาตรฐานการรายงานที่ใช้เป็นแนวทาง ส่วนข้อมูลและข้อสรุปเป็นข้อมูลสมมติ</p>
    <div class="lr-body"><div class="lr-rows">
      <div class="lr-row lr-ref" data-animate><div class="lr-code">Page MJ, McKenzie JE, Bossuyt PM, et al.</div><p>PRISMA 2020 statement. BMJ. 2021;372:n71. doi:10.1136/bmj.n71</p></div>
      <div class="lr-row lr-ref" data-animate><div class="lr-code">Wilkinson MD, Dumontier M, Aalbersberg IJ, et al.</div><p>The FAIR Guiding Principles. Sci Data. 2016;3:160018. doi:10.1038/sdata.2016.18</p></div>
      <div class="lr-row lr-ref" data-animate><div class="lr-code">Schulz KF, Altman DG, Moher D.</div><p>CONSORT 2010 Statement. BMJ. 2010;340:c332. doi:10.1136/bmj.c332</p></div>
    </div></div>
    ${take("Ref.", "อ้างอิงวิธีการ ไม่ใช่อ้างอิงเพื่อความน่าเชื่อถือ")}
  </div>
  ${foot("Research note 01 · รายการอ้างอิง", 9)}
</section>

<section class="slide night lr-close">
  ${head("Discussion · next question", "สรุปและอภิปราย")}
  <div class="content">
    <h2 data-animate>หลักฐานที่ดีต้องพาเราไปสู่คำถามถัดไป</h2>
    <p class="lr-sub" data-animate>ก่อนสรุปผล ตรวจคุณภาพข้อมูล ขนาดตัวอย่าง และความไม่แน่นอนร่วมกันทุกครั้ง</p>
    <div class="lr-body">${cols([
      ["ตรวจข้อมูลต้นทาง", "ยืนยันว่าทุกคอลัมน์ใช้นิยามเดียวกันก่อนนำเสนอ"],
      ["ตีความอย่างระวัง", "แยกสิ่งที่เห็นในข้อมูลออกจากข้อสรุปที่ยังต้องทดสอบ"],
      ["เปิดให้ตรวจสอบ", "ขอให้ทีมอื่นทบทวนสมมติฐานและข้อจำกัดร่วมกัน"],
    ])}</div>
    ${take("Next", "ศึกษาซ้ำกับกลุ่มตัวอย่างที่ใหญ่ขึ้นและลงทะเบียนแผนล่วงหน้า")}
  </div>
  ${foot(`<span class="lr-note"><span class="ph-icon" data-phosphor-icon="file-text" data-phosphor-weight="regular" aria-hidden="true"></span>${team} · Research note 01</span>`, 10)}
</section>`,
};
