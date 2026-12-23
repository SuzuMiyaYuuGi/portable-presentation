# Frontier Industrial: implement

ทำตามขั้นตอนใน [../README.md](../README.md) ส่วนภาพลักษณ์อธิบายไว้ใน [DESIGN.md](../../design/themes/frontier/DESIGN.md)

## วิธีใช้เทมเพลต

1. คัดลอก `assets/templates/frontier.html` ไปเป็นไฟล์งาน แก้ข้อความในแต่ละ `section.slide` ชื่อเมนูอยู่ใน `data-fr-label` เลขหน้าจะปรับตามลำดับใหม่เมื่อเปิดไฟล์
2. เลือกหน้าตามเนื้อหา ใช้ `.fr-cover` กับชื่อย่อ `.fr-opening` และ `.fr-closing` กับฉากใหญ่ `.fr-vehicle` กับผลิตภัณฑ์ `.fr-supply` กับตัวชี้วัด `.fr-risk` กับตาราง และ `.fr-voice` กับคำพูดสั้น ๆ ข้อความใน TERN-9 เป็นเรื่องสมมติ
3. เปลี่ยนภาพที่ตัวแปร `--fr-peak` ถึง `--fr-basin` ใน `#frontier-media` แล้วปรับ `aria-label` ให้ตรงภาพ ปก รถ และตัวละครใช้ภาพพื้นขาว พาโนรามาให้เหลือพื้นที่ด้านซ้ายสำหรับข้อความ ภาพอื่นใช้กรอบตัดมุม
4. เมื่อคัดลอกหน้าแผนที่ ให้เปลี่ยน `id` และ `aria-controls` เป็นรหัสคู่ใหม่ทุกหมุด เมื่อเปลี่ยนค่าเกจ ให้แก้ `--pct` ค่าใน `data-count` ตัวเลขที่แสดง และ `--w` บนแถบให้ตรงกัน
5. หน้า 5 เปิดหมุดได้ หน้า 13 พลิกดูแผนสำรองได้ เมื่อพิมพ์จะแสดงการ์ดทั้งสองด้านสำหรับตัวอย่างนี้ เนื้อหาในป้ายหมุดที่เปิดชั่วคราวไม่ปรากฏในฉบับพิมพ์ ให้คงสาระสำคัญในรายการข้างแผนที่
6. กดลูกศรเพื่อเปลี่ยนหน้า กด `G` ดูสารบัญภาพแล้วใช้ลูกศรและ Enter เพื่อเลือกหน้า กด `F` เพื่อเต็มจอ หรือคลิกพื้นที่ว่างเพื่อเรียกเมนู จอแนวตั้งอ่านต่อเนื่องโดยเลื่อนหน้า

## เลือกรูปแบบตามเนื้อหา

| เนื้อหา | รหัสหน้า | วิธีใช้ |
| --- | --- | --- |
| แผนที่ | `.fr-sector` และ `.fr-atlas` | เลือกเขตเพื่อดูระยะทางและเวลาหรือเปิดรายละเอียดหมุดบนเส้นทาง |
| ตัวละคร | `.fr-profile` และ `.fr-skill` | สลับประวัติสมาชิก 2 คน หน้าทักษะเป็นตัวอย่างแยกสำหรับมีนา มี 3 หัวข้อ |
| ภารกิจ | `.fr-mission` และ `.fr-choice` | เปลี่ยนฉากกับข้อมูลตามรายการ หรือพลิกการ์ดดูแผนสำรอง |
| บันทึกภาพ | `.fr-field` | เลือกภาพย่อตามเวลา |
| เครื่องมือ | `.fr-signal` | เริ่มสแกนซ้ำได้ ใช้ผลลัพธ์ทันทีในโหมดลดการเคลื่อนไหว |

ใช้ `data-fr-cut` บน `section.slide` โดยเลือก `gate` สำหรับแนวเฉียง `aperture` สำหรับเปิดภาพจากกึ่งกลาง `index` สำหรับแถบเหลื่อม `lock` สำหรับกรอบขยาย หรือ `prism` สำหรับแผ่นสี เก็บ `.fr-cut` ภายในแต่ละหน้าไว้ เมื่อทำซ้ำหน้าแท็บให้ตั้งรหัส `id`, `aria-controls` และ `aria-labelledby` ให้สัมพันธ์กันและไม่ชนกับหน้าอื่น

สำหรับผู้พัฒนาสกิล ให้แก้ `scripts/frontier/sample.mjs` กับไฟล์ในโฟลเดอร์เดียวกัน แล้วใช้ `node scripts/rebuild-templates.mjs --only frontier` ฟอนต์และภาพฝังอยู่ในไฟล์ที่สร้างเสร็จแล้ว ตัวสร้างไอคอนต้องเชื่อมต่อเครือข่ายเมื่อสร้างใหม่

<!-- generated:start (node scripts/gen-theme-docs.mjs; edit outside this block) -->
## Reference data

```bash
cp assets/templates/frontier.html <deck.html>
awk 'length < 4000' <deck.html>   # read without inline art and icon lines
```

### Engine

Offer `canvas` first for `creative` occasions; the user decides. See [../engines/README.md](../engines/README.md).

```bash
node scripts/compose-deck.mjs --theme frontier --engine canvas --out <draft.html>
```

### Palette alternates

`mint-signal`, `hazard-orange`, `cold-steel` — `node scripts/apply-palette.mjs <deck.html> <name>`

### Sample sequence

| # | Section classes | Patterns | Headline |
|---|---|---|---|
| 1 | fr-cover | — | TERN-9 |
| 2 | fr-opening fr-dark | — | นอร์ธไลน์ เงียบไปสามวัน |
| 3 | fr-mission fr-dark | tabs | เลือกภารกิจ |
| 4 | fr-sector fr-dark | tabs | ทะเลน้ำแข็ง |
| 5 | fr-atlas | hotspots | สามจุดพัก ก่อนถึงสถานี |
| 6 | fr-vehicle | — | K-08 |
| 7 | fr-supply fr-dark | bars | ของสำรองบนรถ |
| 8 | fr-crew | team | สี่คนบนรถคันเดียว |
| 9 | fr-profile | tabs | สมาชิกภาคสนาม |
| 10 | fr-skill fr-dark | tabs | ทักษะภาคสนาม |
| 11 | fr-clock | timeline | ด่านปิดตอนเย็น |
| 12 | fr-risk | table | ความเสี่ยงก่อนขึ้นเขา |
| 13 | fr-choice fr-dark | flip | ถ้าไปต่อไม่ได้ล่ะ |
| 14 | fr-field fr-dark | tabs | บันทึกระหว่างทาง |
| 15 | fr-repair | — | ไฟกลับมาแล้ว |
| 16 | fr-signal | — | พบคลื่นจากท่าเรือ |
| 17 | fr-voice fr-dark | — | “คัลโล ได้ยินเราไหม” |
| 18 | fr-closing fr-dark | — | “นอร์ธไลน์ ได้ยินชัดเลย” |

### Style-owned classes

None beyond the engine classes.

### Interaction in the sample

hotspots, flip, tabs, tilt, lightbox, fragments
<!-- generated:end -->
