// Retro Broadcast: the catalog look (warm yellow-orange field, concentric sun-disc rings on the right, striped rule, chunky rounded cards, teal banner with brown hard shadow) on the original 8-slide sample, with music-label anniversary storytelling copy. Label and figures are fictional.
import { classicSlides } from "./_classic.mjs";

export default {
  id: "retro",
  extends: true,
  category: "culture",
  register: "storytelling",
  routing: {
    useWhen: "A music label, radio anniversary, vinyl launch, or analog culture story needs warmth, memory, and broadcast personality",
    fonts: "Righteous + Chonburi EN · Mitr TH",
    grammar: "warm yellow-orange print field, concentric sun-disc rings on the right, striped top rule, chunky rounded cream cards, teal banner with brown hard shadow, halftone line texture",
    avoid: "sepia-only nostalgia, fake VHS noise everywhere, illegible retro type, uncredited period photography, generic music-note icons",
  },
  slides: classicSlides({
    footer: "Orange Signal Records · สิบปีของเสียง · ข้อมูลตัวอย่าง",
    brand: { mark: "OS", name: "Orange Signal Records", sub: "สิบปีของเสียง" },
    hero: {
      kicker: ["สิบปีของเสียง", "2559–2569"],
      h1: `สิบปีของเสียง<br><span class="grad">จากห้องเช่า</span>`,
      lead: "Orange Signal Records ชวนกลับไปฟังรอยขีดข่วน ความเงียบระหว่างแทร็ก และเพลงที่ทำให้ห้องเล็กกลายเป็นโลกทั้งใบ",
      tags: ["ข้อมูลตัวอย่าง", "ครบรอบ 10 ปี", "ปี 2559–2569", "แผ่นเสียง 3 แผ่น", "งานเสียงสด"],
      stats: [
        { n: 10, label: "ปีจากห้องเช่าแรกถึงวันนี้" },
        { n: 3, label: "แผ่นเสียงที่บันทึกเรื่องราวไว้" },
        { n: 1, label: "ห้องอัดที่ทุกเสียงเริ่มต้น" },
      ],
      footerRight: "10th anniversary",
    },
    stats: {
      head: { name: "เสียงที่ผ่านมา", sub: "ข้อมูลตัวอย่าง" },
      kicker: ["เรื่องเล่า", "สิบปี"],
      h2: `ทุกแผ่นบันทึก<span class="grad">ช่วงเวลาหนึ่ง</span>`,
      items: [
        { n: 3, label: "แผ่นเสียงในชุดครบรอบสิบปี" },
        { n: 10, label: "ปีจากห้องเช่าแรกถึงวันนี้" },
        { n: 36, label: "เพลงที่บันทึกและเผยแพร่ในสิบปี" },
        { n: 1, label: "ห้องอัดที่ทุกเสียงเริ่มต้น" },
      ],
      banner: { num: "10", h3: "เสียงเล็ก ๆ จากห้องเช่าเดินทางมาสิบปี", p: "ทุกแผ่นมีคนฟังที่ทำให้เสียงนั้นไปต่อได้ไกลกว่าที่เราคิด" },
    },
    chart: {
      head: { name: "เพลงในแต่ละแผ่น", sub: "หน่วย เพลง" },
      kicker: ["แผ่นเสียง", "ชุดครบรอบ"],
      h2: `แต่ละแผ่นเก็บ<span class="grad">ช่วงเวลาต่างกัน</span>`,
      title: "จำนวนเพลงในแต่ละแผ่น (เพลง)",
      bars: [
        { label: "แผ่นที่ 1 · ห้องเช่า", w: 100, value: "12" },
        { label: "แผ่นที่ 2 · ห้องส่งเสียง", w: 92, value: "11" },
        { label: "แผ่นที่ 3 · เสียงในเมือง", w: 108, value: "13" },
      ],
      note: { h3: "หัวใจของชุดนี้", p: "เป็นบทเพลงที่คนฟังขอให้กลับมาเปิดซ้ำมากที่สุดในช่วงสิบปีที่ผ่านมา" },
      ringsTitle: "สัดส่วนเสียงในแผ่น",
      rings: [{ p: 80, label: "เพลงที่บันทึกในห้องเช่า" }, { p: 60, label: "เพลงที่อัดเสียงสด" }],
    },
    compare: {
      head: { name: "สองวิธีฟังเพลง", sub: "เปรียบเทียบ" },
      kicker: ["เปรียบเทียบ", "การฟัง"],
      h2: `เปรียบเทียบ<span class="grad">ฟังแบบเดิมและฟังแผ่นเสียง</span>`,
      old: { h3: "แบบเดิม · เลื่อนผ่านเพลย์ลิสต์", items: ["ข้ามเพลงที่ยังไม่ทันจบ", "เสียงถูกบีบผ่านลำโพงเล็ก", "ไม่ค่อยได้ฟังทั้งอัลบั้มต่อกัน", "จำชื่อเพลงไม่ทัน"] },
      now: { h3: "แบบแผ่นเสียง · วางเข็มลง", items: ["ฟังครบทั้งด้านต่อเนื่อง", "ได้ยินรายละเอียดเสียงในห้องอัด", "อ่านบันทึกในปกพร้อมเพลง", "เป็นพิธีที่ทำให้ใจจดจ่อ"] },
      banner: { num: "♪", h3: "วางเข็มลงแล้วฟังให้จบทั้งด้าน", p: "ชุดครบรอบสิบปีออกแบบให้ฟังต่อเนื่องเป็นด้าน เหมือนนั่งฟังในห้องนั่งเล่น" },
    },
    flow: {
      head: { name: "เส้นทางของแผ่น", sub: "สี่ขั้นตอน" },
      kicker: ["การผลิต", "ขั้นตอน"],
      h2: `จากห้องเช่าถึง<span class="grad nobr">แผ่นเสียง 4 ขั้น</span>`,
      steps: [
        { t: "เขียนเพลง", d: "เริ่มจากบันทึกเสียงลงเทปในห้องเช่า" },
        { t: "บันทึกเสียง", d: "อัดเสียงเครื่องดนตรีจริงทั้งวงในห้อง" },
        { t: "ผสมเสียง", d: "มิกซ์เสียงและตรวจคุณภาพทุกแทร็ก" },
        { t: "อัดแผ่นเสียง", d: "ส่งอัดแผ่นและตรวจปกก่อนออกขาย" },
      ],
      cards: [
        { h3: "ห้องอัด", p: "ยังคงอัดเสียงเครื่องดนตรีจริงทั้งวงในห้องขนาดเล็ก" },
        { h3: "ปกแผ่น", p: "ตกแต่งด้วยภาพถ่ายจากช่วงแรกของค่ายเพลง" },
        { h3: "คนฟัง", p: "ขอบคุณทุกคนที่เปิดแผ่นเหล่านี้ซ้ำแล้วซ้ำอีก" },
      ],
    },
    table: {
      head: { name: "ลำดับเพลงในชุด", sub: "รายการเพลง" },
      kicker: ["รายการ", "แผ่นเสียง"],
      h2: `สามแผ่นที่พาเรา<span class="grad">กลับไปฟัง</span>`,
      cols: ["แผ่น", "ช่วงเวลา"],
      rows: [
        ["<strong>แผ่นที่ 1 · ห้องเช่า</strong>", "เพลงชุดแรกที่อัดด้วยเทปในห้องเช่า"],
        ["<strong>แผ่นที่ 2 · ห้องส่งเสียง</strong>", "ช่วงที่เริ่มมีคนฟังตามสถานีวิทยุ"],
        ["<strong>แผ่นที่ 3 · เสียงในเมือง</strong>", "เพลงที่บันทึกจากเสียงจริงในเมือง"],
        ["<strong>แผ่นโบนัส</strong>", "เพลงที่ยังไม่เคยเผยแพร่ที่ไหนมาก่อน"],
        ["<strong>สมุดบันทึกในปก</strong>", "บันทึกสั้น ๆ ถึงเพลงแต่ละเพลง"],
      ],
      banner: { num: "A", h3: "เริ่มฟังจากด้าน A ของแผ่นแรก", p: "ชุดครบรอบสิบปีมีแผ่นเสียง 3 แผ่น พร้อมสมุดบันทึกในปกทุกชุด" },
    },
    quote: {
      head: { name: "เสียงจากห้องอัด", sub: "ความในใจ" },
      kicker: ["มุมมอง", "เสียง"],
      quote: `ความเงียบระหว่างแทร็ก<br>ก็เป็นส่วนหนึ่ง<br>ของ<span class="grad">เพลง</span>`,
      lead: "ขอบคุณคนฟังทุกคนที่ทำให้เสียงเล็ก ๆ จากห้องเช่าเดินทางมาถึงวันนี้",
    },
    closing: {
      sub: "ส่งสัญญาณต่อไป",
      kicker: ["ชวนฟัง", "ครบรอบ"],
      eyebrow: "วางเข็มลงบนแผ่น",
      h2: `ฟังชุดครบรอบ<span class="grad">สิบปีของเสียง</span>`,
      cards: [
        { h3: "1. รับชุดแผ่นเสียง", p: "แผ่นเสียง 3 แผ่นพร้อมสมุดบันทึกในปก" },
        { h3: "2. ฟังงานเสียงสด", p: "งานเปิดชุดครบรอบที่ห้องอัดเดิม" },
        { h3: "3. แชร์เสียงที่ชอบ", p: "เล่าเพลงที่ทำให้คุณกลับไปเปิดซ้ำ" },
      ],
      banner: { num: "10", h3: "เราจะส่งสัญญาณต่อไปด้วยเพลงที่ยังอยากเล่า", p: "งานนี้เป็นข้อมูลตัวอย่างสำหรับแม่แบบ ไม่ใช่ประกาศจำหน่ายจริง" },
    },
  }),
};
