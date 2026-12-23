// Local panels use the engine's roving keyboard tabs. Thumbnails label their own controls.
const n = i=>String(i+1).padStart(2,'0');
const tabs = (name,caption,items,button,panel)=>`<div class="tabs fr-${name}-tabs">
 <div role="tablist" aria-label="${caption}">${items.map((item,i)=>`<button type="button" role="tab" id="fr-${name}-t${i}" aria-selected="${!i}" aria-controls="fr-${name}-p${i}" style="--i:${i}">${button(item,i)}</button>`).join('')}</div>
 ${items.map((item,i)=>`<div role="tabpanel" aria-labelledby="fr-${name}-t${i}" id="fr-${name}-p${i}" class="fr-panel fp-${i}"${i?' hidden':''}>${panel(item,i)}</div>`).join('\n ')}
</div>`;
const pic = (image,alt)=>`<div class="fr-img im-${image}" role="img" aria-label="${alt}"></div>`;
const strip=(title)=>`<div class="fr-code" data-animate>${title}</div>`;
const corners='<i class="fr-edges" aria-hidden="true"></i>';
const missionData=[
 ['ภารกิจหลัก','กู้สัญญาณ','pass','ทางยกระดับข้ามธารน้ำแข็งยามเย็น','เชื่อมสองฝั่ง','ขึ้นไปที่สถานีนอร์ธไลน์ เปลี่ยนชุดจ่ายไฟ แล้วทดสอบวิทยุกับท่าเรือคัลโล','สถานีนอร์ธไลน์','ช่างสื่อสาร','ก่อน 18:00'],
 ['ภารกิจสำรวจ','ตรวจเส้นทาง','horizon','แนวหน้าผาหิมะที่ขบวนรถต้องผ่าน','ข้ามสันเขา','ตรวจพื้นสะพานก่อนให้รถขึ้น ถ้าพบรอยร้าว ให้แจ้งคนขับเปลี่ยนไปใช้ทางอ้อม','สันเขาใต้ลม','นักสำรวจ','ก่อน 14:30'],
 ['ภารกิจเสริม','เติมของสำรอง','cabin','ห้องโดยสารและวิทยุประจำรถ','แวะรับเสบียง','จอดที่ด่าน 04 รับน้ำหล่อเย็นเพิ่ม 2 ถัง แล้วตรวจระดับอีกครั้งก่อนออกจากด่าน','ด่าน 04','หัวหน้าขบวน','เวลา 14:30']
];
const jobs=tabs('jobs','เลือกภารกิจ',missionData,
 ([kind,title],i)=>`<b aria-hidden="true">${n(i)}</b><span><small>${kind}</small><strong>${title}</strong></span>`,
 ([kind,title,key,alt,headline,desc,dest,role,time],i)=>`${pic(key,alt)}<div class="fr-jobcopy">
 <div class="fr-logid"><b aria-hidden="true">${n(i)}</b><span>${kind}</span></div>
 <h3>${headline}</h3><p>${desc}</p>
 <dl><div><dt>จุดหมาย</dt><dd>${dest}</dd></div><div><dt>ผู้รับผิดชอบ</dt><dd>${role}</dd></div><div><dt>กำหนดเวลา</dt><dd>${time}</dd></div></dl></div>`);
export const mission=['mission fr-dark','ภารกิจประจำวัน','06:05','KALLO   /   OPS',`
 <div class="fr-command"><h2 data-animate>เลือกภารกิจ</h2>${jobs}</div>`];

const places=[
 ['ท่าเรือคัลโล','ท่าเรือ','00','จุดเริ่มต้น','รับชุดจ่ายไฟที่คลังฝั่งตะวันออก แล้วขึ้นรถข้ามทะเลน้ำแข็ง','06:00'],
 ['สันเขาใต้ลม','สันเขา','48','ทางข้าม','เส้นทางผ่านสะพานแคบ ถ้าต้องอ้อมสันเขา ให้เผื่อเวลา 14 นาที','12:20'],
 ['นอร์ธไลน์','สถานี','86','ปลายทาง','หอส่งสัญญาณตั้งอยู่บนหน้าผา มีทางเข้าห้องเครื่องจากลานจอดด้านใต้','17:30']
];
export const sector=['sector fr-dark','เขตสำรวจ','07','N 41°08′   E 117°26′',`
 <div class="fr-geography">
 ${pic('basin','แผนที่ชายฝั่งน้ำแข็ง จากท่าเรือทางตะวันตกเฉียงใต้ถึงสถานีบนยอดเขา')}
 <div class="fr-scale" aria-hidden="true"></div>
 <div class="fr-regionhead">${strip('เขตสำรวจ 07')}<h2 data-animate>ทะเลน้ำแข็ง</h2></div>
 ${tabs('places','เลือกตำแหน่งบนแผนที่',places,
 ([name,short],i)=>`<span>${n(i)}</span><strong>${short}</strong>`,
 ([name,short,km,kind,desc,time],i)=>`<div class="fr-where">
 <div class="fr-number"><span>${n(i)}</span><b>${kind}</b></div>
 <h3>${name}</h3><p>${desc}</p>
 <div class="fr-metrics"><div><small>ระยะจากท่าเรือ</small><strong>${km} กม.</strong></div><div><small>เวลาถึงโดยประมาณ</small><strong>${time}</strong></div></div>
 </div>`)}
 </div>`];

const roster=[
 ['mina','มีนา','มีนา ซอ','MINA','MS','นักสำรวจ','ภาพมีนาในชุดสำรวจสีเหลือง ถือแผนที่ธารน้ำแข็ง','อ่านแผนที่น้ำแข็งและเลือกทางข้ามให้ขบวนรถ ถ้าเจอรอยร้าว เธอจะเป็นคนหาเส้นทางใหม่','แผนที่ภูมิประเทศ','ตรวจสะพาน'],
 ['anon','อานนท์','อานนท์ นิล','ANON','AN','ช่างสื่อสาร','ภาพอานนท์สวมหูฟังวิทยุและสะพายเครื่องรับ','ดูแลวิทยุของขบวนรถ เขาต้องเปลี่ยนชุดจ่ายไฟและติดต่อท่าเรือให้ได้ก่อนปิดด่าน','วิทยุภาคสนาม','ทดสอบเครื่องส่ง']
];
export const profile=['profile','ประวัติทีม','K-08','NORTHLINE   /   CREW',`
 <div class="fr-files">
 <h2 data-animate>สมาชิกภาคสนาม</h2>
 ${tabs('unit','เลือกสมาชิก',roster,
 ([img,short],i)=>`<i class="im-${img}" aria-hidden="true"></i><span>${short}</span>`,
 ([img,short,fullname,en,id,role,alt,desc,gear,job],i)=>`<div class="fr-portrait"><i aria-hidden="true"></i>${pic(img,alt)}${corners}</div>
 <div class="fr-bio">
 <div class="fr-unitid"><b lang="en">${id}</b><span>${role}</span></div>
 <h3 lang="en">${en}</h3><strong>${fullname}</strong><p>${desc}</p>
 <dl><div><dt>อุปกรณ์</dt><dd>${gear}</dd></div><div><dt>หน้าที่วันนี้</dt><dd>${job}</dd></div></dl></div>`)}
 </div>`];

const kit=[
 ['ภูมิประเทศ','basin','แผนที่เส้นทางผ่านชายฝั่งน้ำแข็ง','อ่านแนวสันเขา','เทียบแนวหิมะบนแผนที่กับภาพจากรถ ก่อนเลือกทางขึ้นสถานี','สันเขาใต้ลม'],
 ['เส้นทาง','pass','ทางข้ามช่องเขาก่อนถึงด่าน 04','สำรวจทางข้าม','ตรวจรอยต่อบนสะพานและทำเครื่องหมายจุดที่ขบวนต้องชะลอรถ','สะพานน้ำแข็ง'],
 ['สื่อสาร','cabin','วิทยุรับส่งข้อมูลในรถ','รายงานพิกัด','ส่งพิกัดจุดพักให้ท่าเรือทุก 4 นาที เพื่อให้ตามขบวนได้แม้หิมะตกหนัก','รถขนส่ง K-08']
];
export const skill=['skill fr-dark','ความชำนาญ','MS   /   01','K-08   /   MINA',`
 <div class="fr-ability">
 <div class="fr-passport">${pic('mina','มีนา ซอ นักสำรวจประจำขบวนรถ')}<div><b lang="en">MS</b><strong>มีนา ซอ</strong><span>นักสำรวจ</span></div></div>
 <div class="fr-tactics"><h2 data-animate>ทักษะภาคสนาม</h2>
 ${tabs('skills','เลือกความชำนาญ',kit,([title],i)=>`<b aria-hidden="true">${n(i)}</b><span>${title}</span>`,
 ([title,img,alt,name,desc,loc],i)=>`<div class="fr-crop">${pic(img,alt)}<span>${loc}</span>${corners}</div><h3>${name}</h3><p>${desc}</p>`)}
 </div></div>`];

const logs=[
 ['pass','15:10','ทางข้าม','รถขนส่งข้ามสะพานท่ามกลางแสงอาทิตย์สีแดง','พ้นสะพาน','มีนายืนยันว่าทางข้ามยังใช้ได้ ขบวนจึงไปต่อโดยไม่ต้องอ้อม'],
 ['cabin','16:25','ในรถ','อุปกรณ์แสดงพิกัดในรถขนส่ง','ถึงทางชัน','อานนท์ส่งพิกัดล่าสุดให้ท่าเรือ ก่อนพ้นระยะวิทยุของรถ'],
 ['core','17:38','ห้องเครื่อง','ตลับจ่ายไฟที่นำขึ้นมาจากท่าเรือ','เริ่มซ่อม','ทีมช่างยกเซลล์จ่ายไฟทั้ง 12 ชุดจากรถเข้าห้องเครื่อง']
];
export const field=['field fr-dark','บันทึกภาพ','17:38','K-08   /   LOG',`
 <div class="fr-journal"><h2 data-animate>บันทึกระหว่างทาง</h2>
 ${tabs('film','เลือกบันทึกตามเวลา',logs,
 ([img,time,label])=>`<i class="im-${img}" aria-hidden="true"></i><b>${time}</b><span>${label}</span>`,
 ([img,time,label,alt,title,desc],i)=>`<div class="fr-vista">${pic(img,alt)}${corners}<i class="fr-focus" aria-hidden="true"></i></div><div class="fr-captionbox"><time>${time}</time><h3>${title}</h3><p>${desc}</p></div>`)}
 </div>`];

export const signal=['signal','ค้นหาสัญญาณ','17:56:00','NORTHLINE   /   RX',`
 <div class="fr-tuner" aria-hidden="true">
 <i class="fr-scope"></i><i class="fr-grid"></i><i class="fr-spin"></i><i class="fr-echo"></i><i class="fr-zero"></i>
 </div>
 <div class="fr-receiver">${strip('วิทยุประจำสถานี')}<h2 data-animate>พบคลื่นจากท่าเรือ</h2>
 <div class="fr-frequency"><b>07</b><span>ช่องสื่อสาร</span></div>
 <p data-animate>อานนท์ปรับวิทยุให้ตรงกับช่องของคัลโล แล้วลองเรียกท่าเรืออีกครั้ง</p>
 <button type="button" class="fr-repeat" data-print="hide">สแกนอีกครั้ง</button></div>`];
