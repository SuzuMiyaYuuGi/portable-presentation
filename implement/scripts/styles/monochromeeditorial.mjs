// Monochrome Editorial: a magazine feature in black and white. A narrow black column (22%) carries a vertical running
// title and moves to the right on two spreads; the page is otherwise white and quiet. Red appears exactly once, at the end.
import { shellCss, slide } from "./_shell.mjs";
const id = "monochromeeditorial", S = `[data-style="${id}"]`;
const K = "#111111", W = "#ffffff", R = "#b91c1c", G = "#57534e", P = "#f7f7f5";
const N = 8, COL = 282;
const RUN = "BLACKLINE REVIEW — NO. 24 — THE NIGHT ISSUE";
const s = (n, cls, section, body) => slide({ cls: "me " + cls, brand: "BLACKLINE REVIEW · ตัวอย่าง", section, foot: "ฉบับที่ 24 · มกราคม 2570 · ข้อมูลสมมติ", n, total: N }, body, n === 1);
const col = (right) => `<div class="col" style="left:${right ? 1280 - COL : 0}px" aria-hidden="true"><span class="run">${RUN}</span></div>`;

// 6 · findings: type size follows the share
const finds = [[68, "กลับบ้านด้วยรถรับจ้างหรือวินมอเตอร์ไซค์ เพราะไม่มีรถเมล์"], [41, "นอนกลางวันได้ไม่ถึงห้าชั่วโมง"], [23, "เคยถูกเลื่อนกะโดยไม่มีใครบอกล่วงหน้า"], [9, "มีคนช่วยดูแลลูกตอนกลางคืน"]];
const fsz = (v) => Math.round(26 + v * 1.55);

// 7 · when the 412 respondents start their shift; bars run off the bottom of the page
const hours = [["18", 38], ["19", 52], ["20", 61], ["21", 74], ["22", 96], ["23", 47], ["00", 29], ["01", 15]];
const BW = 84, GAP = 26, X0 = 70, SC = 5.2, BOT = 680;
const bars = hours.map(([h, v], i) => { const x = X0 + i * (BW + GAP), hh = Math.round(v * SC); return `<rect x="${x}" y="${BOT - hh}" width="${BW}" height="${hh}" fill="${K}"/><text x="${x + BW / 2}" y="${BOT - hh - 14}" text-anchor="middle" font-family="DM Serif Display" font-size="34" fill="${K}">${v}</text><text x="${x + BW / 2}" y="${BOT - 18}" text-anchor="middle" font-family="DM Serif Display" font-size="22" fill="${W}">${h}:00</text>`; }).join("");

export default {
  id, name: "Monochrome Editorial", category: "story", register: "storytelling", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Noto+Serif+Thai:wght@400;500;700&display=swap",
  icons: [["book-open-text", "regular"]],
  routing: {
    useWhen: "สารคดี บทความเชิงลึก รายงานสืบสวน งานเปิดตัวหนังสือ และเรื่องเล่าที่ต้องให้หลักฐานพูดก่อนการตกแต่ง",
    fonts: "DM Serif Display EN · Noto Serif Thai TH",
    grammar: "คอลัมน์ดำแคบ 22% พร้อมชื่อเรื่องแนวตั้ง สลับข้างสองครั้ง ตัวเลขเซอริฟยักษ์ล้นขอบ คำพูดสองขนาด สารบัญเลขหน้าใหญ่ ประโยคข้ามรอยแยกขาวดำ บันไดตัวอักษรตามขนาดข้อค้นพบ แท่งดำล้นขอบล่าง",
    avoid: "สีหลายสี ไอคอนตกแต่ง การ์ด และภาพประกอบที่ไม่เกี่ยวกับเรื่อง",
  },
  css: shellCss(id, { a1: K, a2: R, a3: G, bg0: W, bg1: P, ink: K, muted: G, line: "rgba(17,17,17,.2)", soft: "#e7e5e4" },
    { display: '"Noto Serif Thai",serif', stage: 690, sans: '"Noto Serif Thai",serif' }) + String.raw`
html${S}${S} .header{left:84px;top:28px;width:176px;padding:0;background:none}
@media(min-width:721px){html${S}${S} .rt .header{left:1082px}${S} .header{--hdr-ink:#fff;--hdr-muted:#e7e5e4}${S} .wt .header{--hdr-ink:${K};--hdr-muted:${G}}}
${S} .header .brand{gap:10px;align-items:flex-start}
${S} .header .mark{width:26px;height:26px;border-radius:0;background:none;border:1px solid currentColor;color:var(--hdr-ink)}
${S} .brand-text strong{font:400 15px/1.3 "DM Serif Display",var(--sans);letter-spacing:.04em}
${S} .brand-text span{font-size:13px}
html${S}${S} .footer{font-size:13px}
${S} h1,${S} h2{font-weight:700}
${S} h2{font-size:40px}
${S} h3{font-size:24px;font-weight:700}
${S} p{font-size:18px}
${S} .dm{font-family:"DM Serif Display","Noto Serif Thai",serif;font-weight:400}
${S} .sm{font:400 15px/1.5 "DM Serif Display",var(--sans);letter-spacing:.08em;text-transform:uppercase;color:${G}}
@keyframes meIn{from{opacity:0;transform:translateX(14px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate],${S} .slide.active [data-words] .w{animation-name:meIn;animation-duration:.9s;animation-timing-function:cubic-bezier(.3,0,.1,1)}
${S} .col{top:0;width:${COL}px;height:690px;background:${K}}
${S} .run{position:absolute;left:30px;bottom:40px;writing-mode:vertical-rl;transform:rotate(180deg);font:400 19px/1.3 "DM Serif Display","Noto Serif Thai",serif;letter-spacing:.12em;color:#fff}

/* 1 · cover numeral, cropped by the page edge */
${S} .numeral{left:430px;top:0;width:850px;height:690px;overflow:hidden}
${S} .c1-t{left:342px;top:430px;width:600px;padding:14px 28px 10px 24px;background:${W}}
${S} .c1-t h1{font-size:50px}
/* 2 · quote in two sizes */
${S} .q1{font-size:72px;line-height:1.36;font-weight:700}
${S} .q2{font-size:36px;line-height:1.45;font-weight:400;margin-top:18px}
/* 3 · index */
${S} .ix{display:grid;grid-template-columns:1fr auto;align-items:end;border-top:1px solid ${K};height:132px}
${S} .ix b{font:400 100px/1.3 "DM Serif Display","Noto Serif Thai",serif;text-align:right}
${S} .ix h3{font-size:28px;margin-top:4px}
/* 4 · split */
${S} .half{top:0;width:640px;height:690px;display:flex;flex-direction:column;justify-content:center;gap:22px}
${S} .half .line{font-size:44px;font-weight:700;line-height:1.36}
${S} .hl{left:0;background:${K};color:#fff;text-align:right;padding:0 14px 0 60px}
${S} .hr{left:640px;background:${W};color:${K};padding:0 60px 0 14px}
${S} .hl .sm{color:#d6d3d1}
/* 6 · ladder */
${S} .ld{display:flex;align-items:baseline;gap:24px;border-bottom:1px solid ${K};padding-bottom:6px}
${S} .ld b{font-family:"DM Serif Display","Noto Serif Thai",serif;font-weight:400;line-height:1.3;flex:none}
${S} .ld span{font-size:18px}
/* 8 · one line and a red full stop */
${S} .me-dot{display:inline-block;width:22px;height:22px;border-radius:50%;background:${R};margin-left:6px}

@media(max-width:720px){
  ${S} .col{display:none}
  ${S} h2{font-size:30px}
  ${S} .content>.numeral{height:240px;padding:0;order:2}
  ${S} .c1-t h1{font-size:36px}
  ${S} .q1{font-size:38px}${S} .q2{font-size:24px}
  ${S} .ix{height:auto}${S} .ix b{font-size:56px}${S} .ix h3{font-size:22px}
  ${S} .content>.half{height:auto;padding:32px 22px!important;text-align:left}
  ${S} .half .line{font-size:30px}
  ${S} .ld{flex-wrap:wrap;gap:4px 14px}${S} .ld b{font-size:min(var(--fs),72px)!important}
  ${S} .content>.bars{height:300px;padding:0}
  ${S} .content>.qm{display:none}
}
`,
  slides: [
    s(1, "", "ฉบับที่ 24", `
${col(0)}
<svg class="numeral" viewBox="0 0 850 690" aria-hidden="true"><text x="60" y="422" font-family="DM Serif Display" font-size="590" fill="${K}">24</text></svg>
<div class="c1-t" data-animate><p class="sm" style="margin-bottom:12px">ฉบับที่ 24 · มกราคม 2570</p><h1>คนกะดึก<br>ของเมืองที่ไม่เคยหลับ</h1><p style="margin-top:12px;max-width:600px">สัมภาษณ์และแบบสำรวจคนทำงานกลางคืน 412 คน ตลอดสามเดือนปลายปี 2569</p></div>`),

    s(2, "", "เสียงแรก", `
${col(0)}
<svg class="qm" style="left:1040px;top:-60px;width:240px;height:300px" viewBox="0 0 240 300" aria-hidden="true"><text x="0" y="330" font-family="DM Serif Display" font-size="480" fill="${K}">“</text></svg>
<blockquote style="left:342px;top:150px;width:880px;margin:0" data-animate><p class="q1">กะดึกไม่ได้เหนื่อยเพราะงาน</p><p class="q2">เหนื่อยเพราะเมืองปิดไฟใส่เราทุกคืน รถเมล์คันสุดท้ายออกไปก่อนเราเลิกงานสี่ชั่วโมง</p></blockquote>
<p class="sm" style="left:342px;top:560px;width:700px;text-transform:none" data-animate>สมพร อายุ 46 ปี แม่บ้านโรงพยาบาล กะ 22:00–06:00</p>`),

    s(3, "", "สารบัญ", `
${col(0)}
<h2 style="left:342px;top:40px;width:600px;font-size:30px" data-words>ในเล่มนี้</h2>
${[["บทที่ 1", "รถเมล์คันสุดท้าย", 12], ["บทที่ 2", "ครัวตอนตีสาม", 28], ["บทที่ 3", "ห้องพักที่ไม่มีหน้าต่าง", 44], ["บทที่ 4", "ลูกที่ตื่นมาไม่เจอใคร", 60]]
    .map(([k, t, p], i) => `<div class="ix" style="left:342px;top:${120 + i * 136}px;width:880px" data-animate><div><p class="sm">${k}</p><h3>${t}</h3></div><b>${p}</b></div>`).join("")}`),

    s(4, "", "สองเมือง", `
<div class="half hl" data-animate><p class="sm">06:00–22:00</p><h2 class="line">กลางวัน เมืองเป็นของคนตื่น</h2><p>ร้านเปิด รถติด ไฟสว่างทุกซอย</p></div>
<div class="half hr" data-animate><p class="sm">22:00–06:00</p><p class="line">กลางคืน เมืองเป็นของเรา</p><p>ร้านปิด รถเมล์หาย ไฟดับทีละดวง</p></div>`),

    s(5, "rt", "บทความ", `
${col(1)}
<div style="left:470px;top:110px;width:430px" data-animate>
<p class="sm">บทที่ 1 · รถเมล์คันสุดท้าย</p>
<h2 style="font-size:34px;margin:10px 0 24px">ตีสองที่ป้ายรถเมล์</h2>
<p style="margin-bottom:16px">ป้ายหน้าโรงพยาบาลมีคนยืนรอเจ็ดคน ไม่มีใครรอรถเมล์ เพราะทุกคนรู้ว่ามันหมดไปตั้งแต่สี่ทุ่ม</p>
<p style="margin-bottom:16px">พวกเขารอวินมอเตอร์ไซค์ที่ตกลงราคากันไว้ล่วงหน้า คืนละ 80 ถึง 120 บาท เกือบหนึ่งในห้าของค่าแรง</p>
<p>สมพรบอกว่าเธอไม่ได้ขอให้เมืองตื่นทั้งคืน ขอแค่รถคันเดียวที่ออกตอนตีสอง</p></div>`),

    s(6, "", "ข้อค้นพบ", `
${col(0)}
<h2 style="left:342px;top:40px;width:800px;font-size:30px" data-words>จากคนกะดึก 412 คน</h2>
<div style="left:342px;top:110px;width:880px;display:grid;gap:14px" data-animate>${finds.map(([v, t]) => `<p class="ld"><b style="font-size:${fsz(v)}px;--fs:${fsz(v)}px">${v}%</b><span>${t}</span></p>`).join("")}</div>`),

    s(7, "rt", "เวลาเข้ากะ", `
${col(1)}
<svg class="bars" style="left:0;top:0;width:${1280 - COL}px;height:680px" viewBox="0 0 ${1280 - COL} 680" preserveAspectRatio="xMidYMax meet" role="img" aria-label="เวลาเริ่มกะของผู้ตอบ 412 คน ${hours.map(([h, v]) => `${h}:00 ${v} คน`).join(" ")}">${bars}</svg>
<h2 style="left:70px;top:40px;width:420px;font-size:32px" data-words>สี่ทุ่ม<br>เวลาที่คนเข้ากะมากที่สุด</h2>
<p style="left:620px;top:52px;width:330px" data-animate>96 จาก 412 คนเริ่มงานตอนสี่ทุ่ม ช่วงเดียวกับที่รถเมล์สายหลักเลิกวิ่ง</p>`),

    s(8, "wt", "ปิดเล่ม", `
<h2 style="left:120px;top:300px;width:1040px;font-size:48px" data-animate>เมืองนี้ไม่เคยหลับ เพราะมีคนที่ไม่ได้นอน<span class="me-dot" aria-hidden="true"></span></h2>`),
  ].join("\n"),
};
