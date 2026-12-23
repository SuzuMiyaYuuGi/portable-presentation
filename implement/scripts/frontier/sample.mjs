// Each entry becomes a complete, independently movable section in the generated deck.
import { relief } from './relief.mjs';

import { mission, sector, profile, skill, field, signal } from './screens.mjs';
const num = i => String(i).padStart(2, '0');
const illustration = (key,alt) => `<div class="fr-art fr-${key}" role="img" aria-label="${alt}"></div>`;
const overline = code => `<div class="fr-code" data-animate>${code}</div>`;
const h = text => `<h2 data-animate>${text}</h2>`;
const points = [
 [16,75,'ท่าเรือคัลโล','ตรวจเซลล์จ่ายไฟ','ทีมช่างตรวจเซลล์ทั้ง 12 ชุดก่อนออกจากท่าเรือ'],
 [55,36,'สันเขาใต้ลม','วัดแรงลมบนสะพาน','ถ้าสะพานมีรอยร้าว ให้ใช้ทางอ้อมที่ใช้เวลาเพิ่ม 14 นาที'],
 [81,24,'ด่าน 04','รับน้ำหล่อเย็น','รับน้ำหล่อเย็นสำรอง 2 ถัง ก่อนขึ้นไปยังสถานี']
];
const stores = [['เชื้อเพลิง',62],['น้ำหล่อเย็น',48],['แบตเตอรี่สำรอง',71],['อะไหล่',36]];
const crew = [
 ['VK','วิกตอร์ เคน','หัวหน้าขบวน','ตัดสินใจเลือกเส้นทาง'],
 ['MS','มีนา ซอ','นักสำรวจ','ตรวจรอยร้าวบนน้ำแข็ง'],
 ['AN','อานนท์ นิล','ช่างสื่อสาร','เปลี่ยนชุดจ่ายไฟที่สถานี'],
 ['PO','ปอ อรุณ','แพทย์สนาม','ดูแลทีมระหว่างทาง']
];
const schedule = [
 ['06:00','ตรวจรถ','รับเซลล์จ่ายไฟที่ท่าเรือ'],
 ['10:00','ออกจากคัลโล','รายงานพิกัดทุก 4 นาที'],
 ['14:30','ถึงด่าน 04','ตัดสินใจว่าจะเดินทางต่อหรือพักรอ'],
 ['18:00','ปิดด่าน','งดออกขบวนใหม่จนกว่าลมจะสงบ']
];
const risks = [
 ['สูง','น้ำหล่อเย็นใกล้หมด','รับเพิ่ม 2 ถังที่ด่าน 04','วิกตอร์'],
 ['กลาง','สะพานน้ำแข็งร้าว','อ้อมสันเขาใต้ลม เพิ่ม 14 นาที','มีนา'],
 ['กลาง','สัญญาณรบกวน','ตรวจรหัสจากสองจุดให้ตรงกัน','อานนท์'],
 ['ต่ำ','ทีมกลับไม่ทัน','ให้ทีมพักค้างคืนที่ด่าน 04','ปอ']
];
const plans = [
 ['ไฟฟ้า','สถานียังมีไฟไหม','มีไฟก็ซ่อมได้คืนนี้','ใช้ไฟจากรถ','ต่อไฟทดสอบเครื่องส่ง'],
 ['เส้นทาง','ข้ามสะพานได้ไหม','ถ้าไม่ร้าว ให้ใช้ทางตรง','อ้อมสันเขา','แจ้งด่านว่าจะช้า 14 นาที'],
 ['เวลา','ทันก่อนปิดด่านไหม','ถ้าทัน ให้ทีมสำรองตามมา','พักที่ด่าน 04','รอจนลมสงบแล้วค่อยไป']
];
const wave = Array.from({length:144}, (_,i) => {
 const y = [16,35,54,62,92,110,129].reduce((s,p,k)=>s+(k===2?95:64)*Math.exp(-(((i-p)/(k%2?4:7))**2)),0);
 return `<i style="--h:${Math.round(2+y*(.26+.74*Math.pow(Math.sin(i*12.644+i*i*.41),2)))}%;--lag:${i*3}ms"></i>`;
}).join('');

const pages = [
 ['cover','ภารกิจ','2187.03.08','N 41°08′   E 117°26′',`
  <div class="fr-title">
    ${overline('ปฏิบัติการภาคเหนือ')}
    <h1 data-animate lang="en">TERN-9</h1>
    <div class="fr-sub" data-animate>กู้สัญญาณนอร์ธไลน์</div>
    <p data-animate>บันทึกการเดินทางข้ามทะเลน้ำแข็ง<br>ของขบวนขนส่งจากท่าเรือคัลโล</p>
  </div>
  <div class="fr-specimen">
    <svg class="fr-orbit" viewBox="0 0 500 500" aria-hidden="true" focusable="false"><circle cx="250" cy="250" r="246" pathLength="120" fill="none" stroke="#92999e" stroke-width="7" stroke-dasharray=".06 .94"/></svg>
    ${illustration('peak','สถานีสื่อสารนอร์ธไลน์บนหน้าผาหิมะ ธงสีเหลืองปลิวไปตามลม')}
    <i class="fr-ticks" aria-hidden="true"></i>
  </div>`],
 ['opening fr-dark','จุดเริ่มต้น','06:00','KALLO   /   01',`
  ${illustration('horizon','ขบวนรถแล่นผ่านทุ่งหิมะไกลออกไปถึงเชิงผาของสถานีนอร์ธไลน์')}
  <div class="fr-story">
    ${overline('บันทึกจากท่าเรือคัลโล')}
    ${h('นอร์ธไลน์<br>เงียบไปสามวัน')}
    <p data-animate>พายุทำให้สถานีขาดการติดต่อกับท่าเรือ <br>เช้าวันนี้ เราจะข้ามทะเลน้ำแข็งไปซ่อมเครื่องส่ง</p>
  </div>`],
 mission, sector,
 ['atlas','แผนที่','07','N 41°08′   E 117°26′',`
  <div class="fr-intro">
    ${overline('เขตสำรวจ 07')}
    ${h('สามจุดพัก<br>ก่อนถึงสถานี')}
    <div class="fr-index">${points.map(([x,y,n,a],i)=>`<div data-animate><b>${num(i+1)}</b><strong>${n}</strong><span>${a}</span></div>`).join('')}</div>
    <p class="fr-hint" data-print="hide">เลือกหมุดบนแผนที่เพื่อดูรายละเอียด</p>
  </div>
  <div class="fr-plate">
    <div class="hotspots fr-map">
      ${relief}
      ${points.map(([x,y,n,a,b],i)=>`<button type="button" class="hotspot" style="--x:${x}%;--y:${y}%" aria-label="จุดที่ ${i+1} ${n}" aria-controls="fr-pos-${i}">${i+1}</button>
      <div hidden class="hs-pop${i?' left':''}" style="--x:${x}%;--y:${y}%" id="fr-pos-${i}"><h3>${n}</h3><p>${b}</p></div>`).join('\n      ')}
    </div>
    <div class="fr-caption"><span>คัลโล</span><span>นอร์ธไลน์</span></div>
  </div>`],
 ['vehicle','รถขนส่ง','K-08','KALLO   /   08',`
  <div class="fr-showcase">
    <i aria-hidden="true" class="fr-stencil"></i>
    ${illustration('crawler','รถขนส่งแปดล้อ K-08 พร้อมตู้สินค้าสีเหลือง')}
  </div>
  <div class="fr-details">
    ${overline('รถขนส่งข้ามน้ำแข็ง')}
    <h2 lang="en" data-animate>K-08</h2>
    <p data-animate>ตู้สีเหลืองบรรทุกเซลล์จ่ายไฟชุดใหม่สำหรับสถานีนอร์ธไลน์</p>
    <dl class="fr-facts" data-animate><div><dt>เซลล์จ่ายไฟ</dt><dd>12 ชุด</dd></div><div><dt>ชุดซ่อม</dt><dd>2 ชุด</dd></div><div><dt>ทีมประจำรถ</dt><dd>4 คน</dd></div></dl>
  </div>`],
 ['supply fr-dark','ของสำรอง','10:00','K-08   /   04',`
  <div class="fr-gauge" style="--pct:${stores[1][1]}%">
    <i class="fr-dial" aria-hidden="true"></i>
    <div class="fr-value"><strong data-count="${stores[1][1]}">${stores[1][1]}</strong><span>%</span></div>
    <div class="fr-legend">น้ำหล่อเย็นคงเหลือ</div>
  </div>
  <div class="fr-readout">
    ${overline('ก่อนออกจากท่าเรือ')}
    ${h('ของสำรองบนรถ')}
    <div class="bars">${stores.map(([n,v])=>`<div class="bar"><label>${n}</label><div class="track"><div class="fill" style="--w:${v}%"></div></div><strong>${v}%</strong></div>`).join('\n      ')}</div>
    <p data-animate>น้ำหล่อเย็นเหลือไม่ถึงครึ่งถัง <br>เราต้องรับเพิ่มอีก 2 ถังที่ด่าน 04</p>
  </div>`],
 ['crew','ทีมภาคสนาม','04','K-08   /   04',`
  ${illustration('cabin','วิทยุและอุปกรณ์ในห้องโดยสารของรถขนส่ง')}
  <div class="fr-duty">
    ${overline('ทีมภาคสนาม')}
    ${h('สี่คนบนรถคันเดียว')}
    <div class="team fr-team">${crew.map(([id,n,role,d])=>`<div data-animate><b lang="en">${id}</b><strong>${n}</strong><span>${role}</span><p>${d}</p></div>`).join('\n      ')}</div>
  </div>`],
 profile, skill,
 ['clock','กำหนดการ','2187.03.08','KALLO   /   04',`
  <div class="fr-deadline">
    <div>${overline('กำหนดการเดินทาง')}${h('ด่านปิดตอนเย็น')}</div>
    <div class="fr-time" data-animate>18:00</div>
  </div>
  <ol class="timeline fr-timeline">${schedule.map(([t,n,p])=>`<li data-animate><time>${t}</time><strong>${n}</strong><p>${p}</p></li>`).join('\n      ')}</ol>`],
 ['risk','ความเสี่ยง','14:30','04   /   NORTHLINE',`
  <div class="fr-tablehead">
    ${overline('รายงานจากด่าน 04')}
    ${h('ความเสี่ยงก่อนขึ้นเขา')}
  </div>
  <table class="mini-table fr-table" data-animate>
    <thead><tr><th scope="col">ระดับ</th><th scope="col">ความเสี่ยง</th><th scope="col">วิธีรับมือ</th><th scope="col">ผู้ดูแล</th></tr></thead>
    <tbody>${risks.map(([s,r,p,n],i)=>`<tr><td><b class="fr-level lv-${i}">${s}</b></td><td>${r}</td><td>${p}</td><td>${n}</td></tr>`).join('\n      ')}</tbody>
  </table>`],
 ['choice fr-dark','แผนสำรอง','14:30','04   /   NORTHLINE',`
  <div class="fr-choices">
    <div>${overline('ก่อนออกจากด่าน 04')}${h('ถ้าไปต่อไม่ได้ล่ะ')}</div>
    <p class="fr-hint" data-print="hide">เลือกแต่ละข้อเพื่อพลิกดูแผนสำรอง</p>
  </div>
  <div class="fr-options">${plans.map(([k,n,d,b,p],i)=>`<button type="button" class="flip fr-plan" data-animate>
      <span class="flip-front"><b>${num(i+1)}　/　${k}</b><strong>${n}</strong><span>${d}</span><em data-print="hide">ดูแผนสำรอง</em></span>
      <span class="flip-back"><b>${num(i+1)}　/　แผนสำรอง</b><strong>${b}</strong><span>${p}</span><em data-print="hide">พลิกกลับ</em></span>
    </button>`).join('\n    ')}</div>`],
 field,
 ['repair','ชุดจ่ายไฟ','17:42','NORTHLINE   /   12',`
  <div class="fr-status">
    ${overline('ห้องเครื่องนอร์ธไลน์')}
    ${h('ไฟกลับมาแล้ว')}
    <div class="fr-fraction" data-animate><strong data-count="12">12</strong><span>/ 12</span></div>
    <p data-animate>เซลล์จ่ายไฟทำงานครบทุกชุด <br>เหลือแค่ทดสอบว่าเสียงจะไปถึงท่าเรือไหม</p>
  </div>
  ${illustration('core','ตลับจ่ายไฟสีเหลืองในห้องเครื่อง ไฟแสดงสถานะติดครบ')}
  `],
 signal,
 ['voice fr-dark','เสียงแรก','17:56:08','NORTHLINE   /   KALLO',`
  <div class="fr-radio">
    ${overline('เสียงแรกจากสถานี')}
    <h2 class="fr-quote" data-animate>“คัลโล ได้ยินเราไหม”</h2>
    <p data-animate>อานนท์ นิล · ช่างสื่อสาร</p>
  </div>
  <div aria-hidden="true" class="fr-wave">${wave}</div>`],
 ['closing fr-dark','ปลายทาง','17:56:12','NORTHLINE   /   KALLO',`
  ${illustration('night','แสงจากสถานีนอร์ธไลน์พุ่งขึ้นเหนือทะเลเมฆยามเย็น')}
  <div class="fr-story">
    ${overline('คำตอบจากท่าเรือ')}
    ${h('“นอร์ธไลน์<br>ได้ยินชัดเลย”')}
    <p data-animate>ก่อนด่านปิดสี่นาที สองฝั่งของทะเลน้ำแข็ง <br>ก็คุยกันได้อีกครั้ง</p>
  </div>`]
];

const cuts = {
  cover:'lock', opening:'aperture', mission:'index', sector:'lock', atlas:'gate', vehicle:'gate', supply:'lock',
  crew:'index', profile:'prism', skill:'gate', clock:'index', risk:'gate', choice:'lock', field:'aperture',
  repair:'index', signal:'lock', voice:'aperture', closing:'gate'
};
export const sample = pages.map(([layout, label, code, coord, content],i) =>
`<section class="slide${i===0?' active':''} fr-${layout}" data-fr-cut="${cuts[layout.split(' ')[0]]}" data-fr-label="${label}" lang="th">
  <div class="fr-cut" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
  <div class="header">
    <div class="brand"><div class="mark">${num(i+1)}</div><div class="brand-text"><strong lang="en">NORTHLINE</strong><span>${label}</span></div></div>
    <div class="kicker" lang="en">${code}</div>
  </div>
  <div class="content">${content}
  </div>
  <div class="footer">${i===pages.length-1?'<span lang="th">ภาพประกอบต้นฉบับ · NORTHLINE</span>':'<span lang="en">'+coord+'</span>'}<i aria-hidden="true"></i><span class="fr-page">${num(i+1)} / ${num(pages.length)}</span></div>
</section>`).join('\n\n');

