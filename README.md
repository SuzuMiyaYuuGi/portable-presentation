# Portable Presentation

คลังธีม 156 แบบสำหรับทำสไลด์ HTML และงาน UX/UI เริ่มอ่านที่ [SKILL.md](SKILL.md)

- [design/](design/README.md) เก็บสไตล์ ภาพอ้างอิง หลักฐาน และ Component ของแต่ละธีม
- [implement/](implement/README.md) เก็บ template, Engine และสคริปต์

ต้องมี Node.js 22 ขึ้นไป และ Chrome, Edge หรือ Chromium ถ้าจะส่งออก PPTX ให้รัน `npm ci` ใน `implement/` ก่อน คำสั่งในเอกสารใช้ shell แบบ POSIX บน Windows ให้ใช้ Git Bash หรือ WSL

ถ้าเก็บงานไว้บนไดรฟ์ NTFS ของ Linux ให้ตั้ง `PRESGEN_PROFILE_DIR=$HOME/.cache/presgen` เพราะโปรไฟล์ชั่วคราวของ Chromium ต้องอยู่บนดิสก์ในเครื่อง
