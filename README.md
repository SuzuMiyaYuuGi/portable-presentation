# Portable Presentation

คลังธีม 156 แบบสำหรับทำสไลด์ HTML และงาน UX/UI เริ่มอ่านที่ [SKILL.md](SKILL.md)

- [design/](design/README.md) เก็บสไตล์ ภาพอ้างอิง หลักฐาน และ Component ของแต่ละธีม
- [implement/](implement/README.md) เก็บ template, Engine และสคริปต์

ต้องมี Node.js 22 ขึ้นไป และ Chrome, Edge หรือ Chromium ถ้าจะส่งออก PPTX ให้รัน `npm ci` ใน `implement/` ก่อน คำสั่งในเอกสารใช้ shell แบบ POSIX บน Windows ให้ใช้ Git Bash หรือ WSL

ถ้าเก็บงานไว้บนไดรฟ์ NTFS ของ Linux ให้ตั้ง `PRESGEN_PROFILE_DIR=$HOME/.cache/presgen` เพราะโปรไฟล์ชั่วคราวของ Chromium ต้องอยู่บนดิสก์ในเครื่อง

## Template gallery

เปิดดูตัวอย่างแบบ interactive ได้ที่ [GitHub Pages](https://suzumiyayuugi.github.io/portable-presentation/Portable-Presentation-All-Templates.html) หรือเปิด [Portable-Presentation-All-Templates.html](Portable-Presentation-All-Templates.html) จาก checkout นี้ ไฟล์เดียวรวมทุก Template และสลับ Engine ได้โดยไม่ต้องใช้ server-side runtime

Gallery สร้างจาก `implement/assets/templates/` ด้วย `node implement/scripts/build-template-gallery.mjs` และ `node implement/scripts/rebuild-templates.mjs` จะเรียกขั้นตอนนี้หลัง validation โดยอัตโนมัติ วันที่ของ Template ใหม่จะถูกบันทึกครั้งเดียวใน `implement/template-dates.json`

เมื่อเพิ่ม Template ให้รันจาก `implement/` แล้ว commit ทั้ง source, ledger และ Gallery:

```bash
node scripts/rebuild-templates.mjs --only <id>
cd ..
git add implement Portable-Presentation-All-Templates.html
git commit -m "Add <id> presentation template"
git push
```

Never hand-build another sample page.
