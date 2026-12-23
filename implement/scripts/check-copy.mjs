#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";

const REGISTERS = [
  "government", "corporate", "sales", "tourism", "food", "storytelling",
  "product", "education", "community", "luxury", "project",
];
const REGISTER_SET = new Set(REGISTERS);

const DEFAULT_REGISTER = "corporate";
const EMOJI_RE = /(?![©®™])\p{Extended_Pictographic}/gu;
const PARTICLE_AFTER_RE = /[\s.,!?;:…ๆฯ"'“”‘’()[\]{}<>/\\|—–-]/u;
const THAI_CHAR_RE = /[\u0E00-\u0E7F]/u;
const THAI_DIGITS_RE = /[๐-๙]+/g;
const ARABIC_DIGITS_RE = /\d+/g;
const EVIDENCE_RE = /(?:\d|[๐-๙]|ร้อยละ|ผลสำรวจ|รายงาน|หลักฐาน|สอบทาน|งานวิจัย|ISO|Certified)/iu;
const EMAIL_RE = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,63}\b/giu;
const URL_RE = /\b(?:(?:https?|ftp):\/\/|www\.)[^\s<>"']+|\b(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}(?:\/[^\s<>"']*)?/giu;

const slangReason = "คำสแลงไม่เหมาะกับน้ำเสียงของเด็ค (Slang is too informal for this register)";
const formalSuggestion = "ใช้ถ้อยคำทางการที่ระบุข้อเท็จจริง (Use formal, factual wording)";
const englishReason = "ใช้ภาษาอังกฤษทั้งที่ภาษาไทยมีคำตรง (English is used where Thai has a preferred term)";
const hypeReason = "คำยกยอเกินหลักฐานที่ปรากฏบนสไลด์ (Hype claim without supporting evidence on the slide)";
const genericSuggestion = "ปรับถ้อยคำให้เหมาะกับ register (Rewrite for the register)";

const thai = (term, severity, reason = slangReason, suggestion = formalSuggestion, allowCompounds = []) => ({
  term, severity, reason, suggestion, mode: "thai", allowCompounds,
});
const english = (term, suggestion, severity = "warn", reason = englishReason) => ({
  term, severity, reason, suggestion, mode: "word",
});

const SLANG_ALLOW_COMPOUNDS = new Map([
  ["ปัง", ["ปังตอ"]],
  ["เวิร์ก", ["เวิร์กช็อป", "เวิร์กชอป", "เวิร์กโฟลว์", "เวิร์กสเตชัน", "เวิร์กเอาต์", "เวิร์กเพลซ"]],
  ["เวิร์ค", ["เวิร์คช็อป", "เวิร์คชอป", "เวิร์คโฟลว์", "เวิร์คสเตชัน", "เวิร์คเอาต์", "เวิร์คเพลซ"]],
  ["ชิลล์", ["ชิลล์เอาต์", "ชิลล์เอาท์"]],
  ["โคตร", ["โคตรภู", "โคตรตระกูล", "โคตรเหง้า", "โคตรวงศ์"]],
]);

const COMMON_SLANG = [
  ...["ปัง", "เวิร์ก", "เวิร์ค", "จึ้ง", "ตัวตึง", "สุดปัง", "แซ่บ", "เริ่ด", "ชิลล์", "โคตร", "เว่อร์"]
    .map((term) => thai(term, "error", slangReason, formalSuggestion, SLANG_ALLOW_COMPOUNDS.get(term) ?? [])),
  ...["slay", "lit", "vibes", "game-changer"].map((term) => english(
    term,
    "ใช้คำอธิบายที่ตรงและเป็นทางการ (Use a precise, formal description)",
    "error",
    slangReason,
  )),
];

const GOVERNMENT_SALES_VERBS = ["ซื้อเลย", "ห้ามพลาด", "โปรโมชั่นพิเศษ", "ลดกระหน่ำ", "จัดเต็ม"]
  .map((term) => thai(term, "error", "ใช้คำขายในงานราชการไม่ได้ (Sales language is not appropriate in government copy)", "ใช้ภาษาราชการที่บอกข้อเท็จจริงและข้อพิจารณา (Use formal wording that states facts and considerations)"));
const GOVERNMENT_PARTICLES = ["ครับ", "ค่ะ", "คะ", "นะ", "จ้า", "จ้ะ", "เนอะ"]
  .map((term) => ({
    term,
    severity: "error",
    reason: "คำลงท้ายบทสนทนาไม่เหมาะกับสไลด์ราชการ (Conversational particle is inappropriate on a government slide)",
    suggestion: "ตัดคำลงท้ายและใช้ประโยคทางการ (Remove the particle and use a formal sentence)",
    mode: "particle",
  }));
const GOVERNMENT_ENGLISH = [
  ["meeting", "การประชุม"],
  ["project", "โครงการ"],
  ["plan", "แผน"],
  ["update", "ความคืบหน้า"],
  ["timeline", "กรอบเวลา"],
  ["deadline", "กำหนดส่ง"],
  ["budget", "งบประมาณ"],
  ["target", "เป้าหมาย"],
  ["KPI", "ตัวชี้วัด"],
  ["roadmap", "แผนที่นำทาง"],
  ["workshop", "การประชุมเชิงปฏิบัติการ"],
  ["feedback", "ข้อคิดเห็น"],
].map(([term, replacement]) => english(term, `ใช้ “${replacement}” (Use “${replacement}”)`));
const GOVERNMENT_ENGLISH_LABELS = [
  ["public consultation", "การรับฟังความคิดเห็น"],
  ["public file", "แฟ้มสาธารณะ"],
  ["area map", "แผนที่พื้นที่"],
  ["agenda", "กำหนดการ"],
  ["timeline", "กรอบเวลา"],
  ["budget", "งบประมาณ"],
  ["overview", "ภาพรวม"],
];
const GOVERNMENT_HYPE_TERMS = ["ที่สุดในประเทศ", "อันดับหนึ่ง", "ดีที่สุด", "สุดยอด"];

const CORPORATE_HARD_SELL = ["ห้ามพลาด", "ด่วน!", "ลดกระหน่ำ"]
  .map((term) => thai(term, "warn", "ถ้อยคำเร่งขายรุนแรงเกินน้ำเสียงองค์กร (Hard-sell urgency is too forceful for corporate copy)", "ใช้ข้อเท็จจริงเกี่ยวกับคุณค่าและผลลัพธ์ (Lead with value and evidence)"));
const CORPORATE_VAGUE = ["ครบวงจร", "อย่างมีประสิทธิภาพ", "นวัตกรรมใหม่ล่าสุด"]
  .map((term) => thai(term, "warn", "ถ้อยคำกว้างและยังไม่มีตัวเลขรองรับ (Vague filler with no concrete measure on this slide)", "ระบุสิ่งที่มี ตัวเลข หรือผลลัพธ์ให้ชัดเจน (Name what is included or add a concrete measure)"));

const SALES_BUREAUCRATIC = ["ดำเนินการ", "บูรณาการ", "ขับเคลื่อน", "ตามที่", "เพื่อโปรดพิจารณา"]
  .map((term) => thai(term, "warn", "ภาษาเอกสารราชการหนักเกินไปสำหรับงานขาย (Bureaucratic wording is too heavy for sales copy)", "ใช้กริยาที่ลูกค้าเข้าใจและบอกประโยชน์ได้ทันที (Use direct customer-facing verbs)"));
const SALES_UNPROVABLE = ["ดีที่สุด", "อันดับ 1", "อันดับหนึ่ง", "ที่สุดในโลก"]
  .map((term) => thai(term, "warn", "คำกล่าวอ้างที่ยังไม่มีหลักฐานบนสไลด์ (Unprovable claim without evidence on the slide)", "ใส่หลักฐาน แหล่งที่มา หรือแก้เป็นข้อเท็จจริงที่ตรวจสอบได้ (Add proof or state a verifiable fact)"));

const TOURISM_CLICHE_TERMS = ["สวรรค์บนดิน", "อันซีน"];
const TOURISM_HYPE = ["ที่สุดในโลก", "ดีที่สุด", "สวยที่สุด"]
  .map((term) => thai(term, "warn", "คำโฆษณาเกินจริงและไม่มีหลักฐาน (Exaggerated travel claim without evidence)", "เปลี่ยนเป็นรายละเอียดที่สัมผัสได้ เช่น ฤดูกาล ระยะทาง หรือเวลา (Use concrete sensory or practical detail)"));
const FOOD_HEALTH_CLAIMS = ["ลดน้ำหนัก", "รักษาโรค", "ต้านมะเร็ง"]
  .map((term) => thai(term, "error", "คำกล่าวอ้างสุขภาพที่ต้องมีหลักฐานและการอนุมัติ (Unsupported health claim is unsafe for food copy)", "ตัดคำกล่าวอ้างสุขภาพหรือใช้ข้อความที่ผ่านการรับรอง (Remove the claim or use approved wording)"));
const FOOD_AWARD_TERMS = ["รางวัลระดับโลก", "ได้รับรางวัล"]
  .map((term) => thai(term, "warn", "รางวัลต้องระบุผู้ให้และปีให้ตรวจสอบได้ (An award needs a verifiable issuer and year)", "ระบุชื่อรางวัล ผู้ให้รางวัล และปี (Name the award, issuer, and year)"));
const STORYTELLING_JARGON = [
  ...["synergy", "leverage", "disruptive", "pain point", "value proposition"].map((term) => english(
    term,
    "แปลเป็นภาษาคนหรือแทนด้วยรายละเอียดของเหตุการณ์ (Translate into plain language or a concrete moment)",
    "warn",
    "ศัพท์ธุรกิจทำให้เรื่องเล่าแข็งและห่างจากคนฟัง (Business jargon weakens the narrative)",
  )),
  ...["จุดเปลี่ยนครั้งสำคัญ", "สร้างแรงบันดาลใจ"].map((term) => thai(term, "warn", "ถ้อยคำกว้างทำให้เรื่องเล่าไม่มีรายละเอียด (Generic phrasing weakens the story)", "แทนด้วยเหตุการณ์ สถานที่ หรือการกระทำที่เฉพาะเจาะจง (Replace it with a specific event, place, or action)")),
];
const PRODUCT_BUZZWORDS = [
  ...["AI-powered", "next-gen", "revolutionary", "game-changing"].map((term) => english(
    term,
    "ระบุความสามารถหรือสเปกที่ผู้ใช้ได้รับ (State the user capability or exact specification)",
    "warn",
    "คำโฆษณาเทคโนโลยีไม่มีข้อมูลที่ตรวจสอบได้ (Tech buzzword without a verifiable capability)",
  )),
  ...["ปฏิวัติวงการ", "เปลี่ยนโลก", "นวัตกรรมใหม่ล่าสุด"].map((term) => thai(term, "warn", "คำโฆษณาเทคโนโลยีกว้างเกินกว่าสเปกที่ระบุ (Buzzword instead of a concrete product specification)", "ระบุฟีเจอร์ สเปก หรือผลการทดสอบ (Name the feature, specification, or test result)")),
];
const PRODUCT_CLAIMS = ["ดีที่สุด", "เร็วที่สุด", "อันดับ 1"]
  .map((term) => thai(term, "warn", "ผลเปรียบเทียบต้องระบุวิธีทดสอบและเงื่อนไข (Benchmark claim needs test conditions)", "ระบุตัวเลข วิธีทดสอบ และเงื่อนไข (Add the number, method, and test conditions)"));
const EDUCATION_CONDESCENSION = ["ง่ายมาก", "แค่ทำตาม", "obviously"]
  .map((term) => {
    const isEnglish = /^[a-z]/i.test(term);
    return isEnglish
      ? english(term, "อธิบายขั้นตอนอย่างเป็นกลาง (Explain the step neutrally)", "warn", "น้ำเสียงดูถูกผู้เรียน (Condescending tone in learner-facing copy)")
      : thai(term, "warn", "น้ำเสียงดูถูกผู้เรียน (Condescending tone in learner-facing copy)", "อธิบายขั้นตอนอย่างเป็นกลางและให้ตัวอย่าง (Explain the step neutrally and give an example)");
  });
const COMMUNITY_SELF_PRAISE = ["ผู้นำระดับโลก", "ดีที่สุด", "สร้างชื่อเสียง"]
  .map((term) => thai(term, "warn", "คำยกย่ององค์กรแทนเสียงของชุมชน (Corporate self-praise displaces the community's voice)", "เล่าผลกระทบและยกเสียงของคนในชุมชน (Describe impact and center community voices)"));
const COMMUNITY_POVERTY_CLICHE = ["คนจน", "น่าสงสาร", "ผู้อุปถัมภ์"]
  .map((term) => thai(term, "warn", "ถ้อยคำลดคนเป็นผู้รับความช่วยเหลือเพียงอย่างเดียว (Language reduces people to passive beneficiaries)", "ใช้คำที่ให้เกียรติและระบุบทบาทของพวกเขา (Use respectful language that names people's agency)"));
const LUXURY_DISCOUNT = ["ลดราคา", "ลดพิเศษ", "โปรโมชั่น", "ส่วนลด", "เซล", "ถูกที่สุด", "sale", "discount"]
  .map((term) => {
    const isEnglish = /^[a-z]/i.test(term);
    return isEnglish
      ? english(term, "ใช้ภาษางานฝีมือหรือคุณภาพแทนราคา (Lead with craft and quality instead of price)", "warn", "ภาษาลดราคาทำลายความพรีเมียม (Discount language undercuts a luxury register)")
      : thai(term, "warn", "ภาษาลดราคาทำลายความพรีเมียม (Discount language undercuts a luxury register)", "ใช้ภาษางานฝีมือ วัสดุ หรือที่มาแทนราคา (Use craft, material, or provenance instead)");
  });

const REGISTER_RULES = {
  government: {
    errors: [...COMMON_SLANG, ...GOVERNMENT_SALES_VERBS, ...GOVERNMENT_PARTICLES],
    warnings: GOVERNMENT_ENGLISH,
    custom: [
      { type: "emoji", severity: "error", reason: "อีโมจิไม่เหมาะกับเอกสารราชการ (Emoji is inappropriate in government copy)", suggestion: "ตัดอีโมจิและใช้ข้อความทางการ (Remove the emoji)" },
      { type: "exclamation", severity: "error", reason: "เครื่องหมายอัศเจรีย์ไม่เหมาะกับงานราชการ (Exclamation mark is inappropriate in government copy)", suggestion: "ใช้ประโยคบอกเล่าที่เป็นกลาง (Use a neutral declarative sentence)" },
      { type: "mixed-numerals", severity: "warn", reason: "เด็คใช้ทั้งเลขอารบิกและเลขไทยมากกว่าสองครั้ง (Deck mixes Arabic and Thai numerals more than twice)", suggestion: "เลือกเลขระบบเดียวทั้งเด็ค (Keep one numeral system throughout the deck)" },
      { type: "hype-without-evidence", severity: "warn", terms: GOVERNMENT_HYPE_TERMS, reason: hypeReason, suggestion: "เพิ่มหลักฐาน ตัวเลข หรือแหล่งอ้างอิง (Add evidence, a number, or a source)" },
      { type: "english-labels", severity: "warn" },
    ],
  },
  corporate: {
    errors: COMMON_SLANG,
    warnings: CORPORATE_HARD_SELL,
    custom: [
      { type: "emoji", severity: "warn", reason: "อีโมจิเบาลงแต่ยังไม่เหมาะกับบริบทองค์กรส่วนใหญ่ (Emoji weakens a corporate deck's tone)", suggestion: "พิจารณาตัดอีโมจิหรือใช้เฉพาะเมื่อแบรนด์อนุญาต (Remove it unless the brand explicitly allows emoji)" },
      { type: "exclamation-deck", severity: "warn", reason: "เด็คใช้อัศเจรีย์มากกว่าหนึ่งครั้ง (Deck uses more than one exclamation mark)", suggestion: "เหลืออัศเจรีย์ไม่เกินหนึ่งครั้งหรือตัดออกทั้งหมด (Use at most one exclamation mark in the deck)" },
      { type: "vague-without-number", severity: "warn", terms: CORPORATE_VAGUE.map((entry) => entry.term), reason: "ถ้อยคำกว้างและยังไม่มีตัวเลขรองรับ (Vague filler with no concrete measure on this slide)", suggestion: "ระบุสิ่งที่มี ตัวเลข หรือผลลัพธ์ให้ชัดเจน (Name what is included or add a concrete measure)" },
    ],
  },
  sales: {
    errors: [],
    warnings: [...SALES_BUREAUCRATIC, ...SALES_UNPROVABLE],
    custom: [
      { type: "exclamation-slide", severity: "warn", reason: "สไลด์นี้ใช้อัศเจรีย์มากกว่าหนึ่งครั้ง (This slide uses more than one exclamation mark)", suggestion: "เหลืออัศเจรีย์ไม่เกินหนึ่งครั้งต่อสไลด์ (Use at most one per slide)" },
      { type: "cta", severity: "info", reason: "ไม่พบกริยาเรียกร้องให้ลงมือทำในครึ่งหลังของเด็ค (No call-to-action verb was found in a second-half slide)", suggestion: "เพิ่ม CTA ที่ชัดเจนหนึ่งจุดในครึ่งหลัง (Add one clear CTA in the second half)" },
    ],
  },
  tourism: {
    errors: [],
    warnings: TOURISM_HYPE,
    custom: [
      { type: "repeated-terms", terms: TOURISM_CLICHE_TERMS, min: 2, severity: "warn", reason: "คำโฆษณาท่องเที่ยวซ้ำและไม่มีรายละเอียดเฉพาะ (Travel cliché is repeated without specific detail)", suggestion: "เปลี่ยนเป็นรายละเอียดของสถานที่ ฤดูกาล หรือประสบการณ์จริง (Replace it with a specific place, season, or experience)" },
    ],
  },
  food: {
    errors: FOOD_HEALTH_CLAIMS,
    warnings: FOOD_AWARD_TERMS,
    custom: [
      { type: "repeated-terms", terms: ["อร่อยมาก"], min: 3, severity: "warn", reason: "คำว่า “อร่อยมาก” ใช้ซ้ำตั้งแต่สามครั้งขึ้นไป (Generic “อร่อยมาก” appears three or more times)", suggestion: "ใช้คำอธิบายรส กลิ่น เนื้อสัมผัส หรือวิธีทำที่เฉพาะเจาะจง (Describe taste, aroma, texture, or method)" },
    ],
  },
  storytelling: {
    errors: [],
    warnings: STORYTELLING_JARGON,
    custom: [],
  },
  product: {
    errors: [],
    warnings: [...PRODUCT_BUZZWORDS, ...PRODUCT_CLAIMS],
    custom: [],
  },
  education: {
    errors: [],
    warnings: EDUCATION_CONDESCENSION,
    custom: [],
  },
  community: {
    errors: [],
    warnings: [...COMMUNITY_SELF_PRAISE, ...COMMUNITY_POVERTY_CLICHE],
    custom: [],
  },
  luxury: {
    errors: [],
    warnings: LUXURY_DISCOUNT,
    custom: [
      { type: "exclamation", severity: "warn", reason: "อัศเจรีย์รบกวนความสงบของงานพรีเมียม (Exclamation mark breaks the restrained luxury tone)", suggestion: "ใช้ประโยคที่สงบและมั่นใจโดยไม่มีอัศเจรีย์ (Use a calm, confident sentence without an exclamation mark)" },
    ],
  },
  project: {
    errors: [],
    warnings: [],
    custom: [
      { type: "missing-project-sections", severity: "warn" },
    ],
  },
};

const ENGINE_MARKERS = [
  { term: "UG Slides", mode: "marker" },
  { term: "Cinematic Deck Engine", mode: "marker" },
  { term: "Pattern · ", mode: "marker" },
  { term: "Template · Showcase", mode: "marker" },
].map((entry) => ({
  ...entry,
  severity: "error",
  reason: "ยังเหลือข้อความตัวอย่างจาก engine (Leftover engine sample copy)",
  suggestion: "แทนด้วยชื่อจริงของแบรนด์หรือเนื้อหาของเด็ค (Replace it with the real brand or deck content)",
}));

const CORE_TAGS = new Set([
  "h1", "h2", "h3", "h4", "h5", "h6", "p", "li", "td", "th", "dt", "dd",
  "figcaption", "blockquote", "button", "label", "small",
]);
const FALLBACK_TAGS = new Set(["span", "strong", "em", "b", "i", "time", "div"]);
const EXCLUDED_TAGS = new Set(["script", "style", "svg", "template"]);
const CTA_TERMS = ["จอง", "สั่ง", "สมัคร", "ทดลอง", "รับสิทธิ์", "ติดต่อ", "เลือก", "เริ่ม"];
const PROJECT_REQUIRED = [
  { label: "ตัวชี้วัด", re: /(?:ตัวชี้วัด|KPI|ผลลัพธ์|เป้าหมาย)/iu },
  { label: "งบประมาณ", re: /(?:งบประมาณ|งบลงทุน|วงเงิน|ค่าใช้จ่าย)/iu },
  { label: "ระยะเวลา", re: /(?:ระยะเวลา|กำหนดการ|กรอบเวลา|timeline)/iu },
];

function usage() {
  return "usage: node scripts/check-copy.mjs <deck.html>... [--register <name>] [--delivery] [--json]\n" +
    `registers: ${REGISTERS.join(", ")}`;
}

function parseArgs(argv) {
  const files = [];
  let register = null;
  let json = false, delivery = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--delivery") { delivery = true; continue; }
    if (arg === "--json") { json = true; continue; }
    if (arg === "--register") {
      const value = argv[++i];
      if (!value) throw new Error("--register ต้องมีชื่อ register\n" + usage());
      register = value.toLowerCase();
      continue;
    }
    if (arg === "--help" || arg === "-h") { console.log(usage()); process.exit(0); }
    if (arg.startsWith("--")) throw new Error(`ไม่รู้จักตัวเลือก ${arg}\n${usage()}`);
    files.push(arg);
  }
  if (!files.length) throw new Error(usage());
  if (register && !REGISTER_SET.has(register)) throw new Error(`register “${register}” ไม่มีในระบบ\n${usage()}`);
  return { files, register, json, delivery };
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function decodeEntities(value) {
  const named = new Map([
    ["amp", "&"], ["lt", "<"], ["gt", ">"], ["quot", '"'], ["apos", "'"],
    ["nbsp", " "], ["hellip", "…"], ["mdash", "—"], ["ndash", "–"],
  ]);
  return value.replace(/&(#x?[0-9a-f]+|[a-z][a-z0-9]+);/gi, (match, entity) => {
    if (entity[0] === "#") {
      const hex = entity[1]?.toLowerCase() === "x";
      const number = Number.parseInt(entity.slice(hex ? 2 : 1), hex ? 16 : 10);
      return Number.isFinite(number) ? String.fromCodePoint(number) : match;
    }
    return named.get(entity.toLowerCase()) ?? match;
  });
}

function normalizeWhitespace(value) {
  return decodeEntities(value).replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
}

function maskEnglishExcluded(value) {
  return value
    .replace(EMAIL_RE, (match) => " ".repeat(match.length))
    .replace(URL_RE, (match) => " ".repeat(match.length));
}

function hasClass(classes, name) {
  return classes.includes(name);
}

function classList(value = "") {
  return value.split(/\s+/).filter(Boolean);
}

function parseAttrs(source) {
  const attrs = {};
  const re = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  for (const match of source.matchAll(re)) {
    const key = match[1].toLowerCase();
    if (key === "/") continue;
    attrs[key] = decodeEntities(match[2] ?? match[3] ?? match[4] ?? "");
  }
  return attrs;
}

function stripNonCopyHtml(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, "")
    .replace(/<svg\b[^>]*>[\s\S]*?<\/svg>/gi, "");
}

function tokenizeHtml(html) {
  const tokens = [];
  let cursor = 0;
  while (cursor < html.length) {
    const lt = html.indexOf("<", cursor);
    if (lt < 0) {
      tokens.push({ type: "text", value: html.slice(cursor) });
      break;
    }
    if (lt > cursor) tokens.push({ type: "text", value: html.slice(cursor, lt) });
    if (html.startsWith("<!--", lt)) {
      const end = html.indexOf("-->", lt + 4);
      cursor = end < 0 ? html.length : end + 3;
      continue;
    }
    if (html.startsWith("<![CDATA[", lt)) {
      const end = html.indexOf("]]>", lt + 9);
      cursor = end < 0 ? html.length : end + 3;
      continue;
    }
    let pos = lt + 1;
    let quote = null;
    while (pos < html.length) {
      const ch = html[pos];
      if (quote) {
        if (ch === quote) quote = null;
      } else if (ch === '"' || ch === "'") {
        quote = ch;
      } else if (ch === ">") {
        break;
      }
      pos++;
    }
    if (pos >= html.length) {
      tokens.push({ type: "text", value: html.slice(lt) });
      break;
    }
    const raw = html.slice(lt + 1, pos).trim();
    cursor = pos + 1;
    if (!raw || raw[0] === "!" || raw[0] === "?") continue;
    const closing = raw.startsWith("/");
    const body = closing ? raw.slice(1).trim() : raw;
    const nameMatch = body.match(/^([a-zA-Z][\w:-]*)/);
    if (!nameMatch) continue;
    const tag = nameMatch[1].toLowerCase();
    const afterName = body.slice(nameMatch[0].length);
    const selfClosing = /\/\s*$/.test(afterName);
    const attrs = closing ? {} : parseAttrs(afterName.replace(/\/\s*$/, ""));
    tokens.push({ type: "tag", tag, closing, selfClosing, attrs });
  }
  return tokens;
}

function parseVisibleCopy(html) {
  const cleanHtml = stripNonCopyHtml(html);
  const hasSlideSection = /<section\b[^>]*class\s*=\s*(?:"[^"]*\bslide\b[^"]*"|'[^']*\bslide\b[^']*')/i.test(cleanHtml);
  const tokens = tokenizeHtml(cleanHtml);
  const stack = [];
  const slides = [];
  let currentSlide = null;
  let nodeId = 0;
  let implicitSlide = null;
  if (!hasSlideSection) {
    implicitSlide = { number: 1, elements: [] };
    slides.push(implicitSlide);
    currentSlide = implicitSlide;
  }

  function findCurrentSlide() {
    for (let i = stack.length - 1; i >= 0; i--) {
      if (stack[i].slide) return stack[i].slide;
    }
    return implicitSlide;
  }

  function targetNode() {
    if (!currentSlide) return null;
    const active = stack.filter((node) => !node.skip && node !== currentSlide._node);
    for (const tagSet of [CORE_TAGS, new Set(["span"]), FALLBACK_TAGS]) {
      for (let i = active.length - 1; i >= 0; i--) {
        if (tagSet.has(active[i].tag)) return active[i];
      }
    }
    return null;
  }

  function appendText(value, noEnglish = false) {
    if (!currentSlide) return;
    const node = targetNode();
    if (!node) return;
    if (!node.element) {
      const contextClasses = new Set(stack.flatMap((ancestor) => ancestor.classes ?? []));
      for (const className of node.classes) contextClasses.add(className);
      const contextTags = new Set(stack.map((ancestor) => ancestor.tag));
      contextTags.add(node.tag);
      node.element = { tag: node.tag, text: "", parts: [], noEnglish: noEnglish, classes: contextClasses, tags: contextTags };
      currentSlide.elements.push(node.element);
    }
    node.element.text += value;
    node.element.parts.push({ text: value, noEnglish });
  }

  function appendBreak() {
    if (!currentSlide) return;
    const node = targetNode();
    if (!node) return;
    if (!node.element) {
      const contextClasses = new Set(stack.flatMap((ancestor) => ancestor.classes ?? []));
      for (const className of node.classes) contextClasses.add(className);
      const contextTags = new Set(stack.map((ancestor) => ancestor.tag));
      contextTags.add(node.tag);
      node.element = { tag: node.tag, text: "", parts: [], noEnglish: false, classes: contextClasses, tags: contextTags };
      currentSlide.elements.push(node.element);
    }
    node.element.text += "\n";
    node.element.parts.push({ text: "\n", noEnglish: false });
  }

  for (const token of tokens) {
    if (token.type === "text") {
      if (!currentSlide) continue;
      if (stack.some((node) => node.skip)) continue;
      appendText(decodeEntities(token.value), stack.some((node) => node.noEnglish));
      continue;
    }
    if (token.closing) {
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].tag === token.tag) {
          stack.splice(i);
          break;
        }
      }
      currentSlide = findCurrentSlide();
      continue;
    }
    if (token.tag === "br") { appendBreak(); continue; }
    if (token.selfClosing) continue;

    const parent = stack.at(-1);
    const classes = classList(token.attrs.class);
    const isSlide = token.tag === "section" && hasClass(classes, "slide");
    let slide = null;
    if (isSlide) {
      slide = { number: slides.length + 1, elements: [] };
      slides.push(slide);
    }
    const skip = Boolean(parent?.skip) ||
      EXCLUDED_TAGS.has(token.tag) ||
      String(token.attrs["aria-hidden"]).toLowerCase() === "true" ||
      hasClass(classes, "credit") || hasClass(classes, "credits");
    const noEnglish = Boolean(parent?.noEnglish) ||
      token.tag === "code" || token.tag === "kbd" || hasClass(classes, "brand-text");
    const node = { id: ++nodeId, tag: token.tag, classes, skip, noEnglish, slide, _node: null };
    node._node = node;
    stack.push(node);
    if (slide) currentSlide = slide;
  }

  for (const slide of slides) {
    for (const element of slide.elements) {
      element.text = normalizeWhitespace(element.text);
      element.englishText = maskEnglishExcluded(normalizeWhitespace(element.parts
        .map((part) => part.noEnglish ? " ".repeat(part.text.length) : part.text)
        .join("")));
    }
  }
  return slides;
}

function readRegister(html) {
  const metas = html.match(/<meta\b[^>]*>/gi) ?? [];
  for (const meta of metas) {
    const attrs = parseAttrs(meta.slice(5, -1));
    if ((attrs.name ?? "").toLowerCase() === "presgen:register") return (attrs.content ?? "").trim().toLowerCase();
  }
  return null;
}

function overlap(a, b) {
  return a.start < b.end && b.start < a.end;
}

function makeFinding(severity, slide, tag, excerpt, reason, suggestion) {
  return {
    severity,
    slide: Number.isInteger(slide) ? slide : 1,
    tag: tag || "deck",
    excerpt: normalizeWhitespace(excerpt || ""),
    reason,
    suggestion: suggestion || genericSuggestion,
  };
}

function isInsideAllowedCompound(source, start, length, compounds = []) {
  return compounds.some((compound) => {
    let compoundStart = source.indexOf(compound);
    while (compoundStart >= 0) {
      const compoundEnd = compoundStart + compound.length;
      if (start >= compoundStart && start + length <= compoundEnd) return true;
      compoundStart = source.indexOf(compound, compoundStart + 1);
    }
    return false;
  });
}

function excerpt(text, start, length = 0) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (!length) return clean.length > 90 ? `${clean.slice(0, 87)}…` : clean;
  const left = Math.max(0, start - 28);
  const right = Math.min(text.length, start + length + 32);
  return `${left > 0 ? "…" : ""}${text.slice(left, right).replace(/\s+/g, " ").trim()}${right < text.length ? "…" : ""}`;
}

function matchesForEntry(element, entry) {
  const source = entry.mode === "word" ? element.englishText : element.text;
  if (!source || !entry.term) return [];
  if (entry.mode === "word") {
    const re = new RegExp(`\\b${escapeRegExp(entry.term)}\\b`, "giu");
    return Array.from(source.matchAll(re), (match) => ({
      start: match.index ?? 0,
      length: match[0].length,
      text: match[0],
    }));
  }
  if (entry.mode === "particle") {
    return particleMatches(source, entry.term);
  }
  if (entry.mode === "thai" || entry.mode === "marker") {
    const matches = [];
    let start = 0;
    while ((start = source.indexOf(entry.term, start)) >= 0) {
      if (!isInsideAllowedCompound(source, start, entry.term.length, entry.allowCompounds)) {
        matches.push({ start, length: entry.term.length, text: entry.term });
      }
      start += Math.max(1, entry.term.length);
    }
    return matches;
  }
  return [];
}

function particleMatches(text, term) {
  const matches = [];
  let cursor = 0;
  while (cursor < text.length) {
    const start = text.indexOf(term, cursor);
    if (start < 0) break;
    const before = text[start - 1];
    const after = text[start + term.length];
    const followedByBoundary = after === undefined || PARTICLE_AFTER_RE.test(after);
    const precededByThai = before !== undefined && THAI_CHAR_RE.test(before);
    let exception = false;
    if (term === "นะ") {
      const runMatch = text.slice(0, start + term.length).match(/[\u0E00-\u0E7F]+$/u);
      const run = runMatch?.[0] ?? "";
      exception = ["ชนะ", "นะโม", "ชำนาญ", "สถานะ", "คณะ"].some((word) => run === word || run.endsWith(word));
    }
    if (followedByBoundary && precededByThai && !exception) {
      matches.push({ start, length: term.length, text: term });
    }
    cursor = start + Math.max(1, term.length);
  }
  return matches;
}

function scanEntries(slides, entries, severityOverride = null) {
  const findings = [];
  for (const slide of slides) {
    for (const element of slide.elements) {
      const found = [];
      for (const entry of entries) {
        for (const match of matchesForEntry(element, entry)) {
          found.push({ ...match, entry, severity: severityOverride ?? entry.severity });
        }
      }
      found.sort((a, b) => a.start - b.start || b.length - a.length);
      const kept = [];
      for (const match of found) {
        if (kept.some((prior) => overlap(prior, match) && prior.entry.term !== match.entry.term)) continue;
        if (kept.some((prior) => prior.start === match.start && prior.length === match.length)) continue;
        kept.push(match);
      }
      for (const match of kept) {
        findings.push(makeFinding(
          match.severity,
          slide.number,
          element.tag,
          excerpt(element.text, match.start, match.length),
          match.entry.reason,
          match.entry.suggestion,
        ));
      }
    }
  }
  return findings;
}

function emojiFindings(slides, rule) {
  const findings = [];
  for (const slide of slides) {
    for (const element of slide.elements) {
      const match = Array.from(element.text.matchAll(EMOJI_RE))[0];
      if (!match) continue;
      findings.push(makeFinding(rule.severity, slide.number, element.tag, excerpt(element.text, match.index ?? 0, match[0].length), rule.reason, rule.suggestion));
      break;
    }
  }
  return findings;
}

function exclamationFindings(slides, rule, mode = "slide") {
  if (mode === "any") {
    const findings = [];
    for (const slide of slides) {
      for (const element of slide.elements) {
        const match = element.text.match(/!/);
        if (!match) continue;
        findings.push(makeFinding(rule.severity, slide.number, element.tag, excerpt(element.text, match.index ?? 0, 1), rule.reason, rule.suggestion));
        break;
      }
    }
    return findings;
  }
  if (mode === "deck") {
    const all = slides.flatMap((slide) => slide.elements.map((element) => ({ slide, element })));
    const occurrences = [];
    for (const item of all) {
      for (const match of item.element.text.matchAll(/!/g)) {
        occurrences.push({ item, start: match.index ?? 0, length: match[0].length });
      }
    }
    if (occurrences.length <= 1) return [];
    const second = occurrences[1];
    return [makeFinding(rule.severity, second.item.slide.number, second.item.element.tag, excerpt(second.item.element.text, second.start, second.length), rule.reason, rule.suggestion)];
  }
  const findings = [];
  for (const slide of slides) {
    for (const element of slide.elements) {
      const matches = Array.from(element.text.matchAll(/!/g));
      if (matches.length > 1) {
        const match = matches[1];
        findings.push(makeFinding(rule.severity, slide.number, element.tag, excerpt(element.text, match.index ?? 0, match[0].length), rule.reason, rule.suggestion));
        break;
      }
    }
  }
  return findings;
}

function isMetadataElement(element) {
  return ["footer", "header", "kicker", "brand-text", "credit", "credits"].some((className) => element.classes?.has(className));
}

function isGovernmentLabelElement(element) {
  return ["h1", "h2", "h3", "th"].some((tag) => element.tags?.has(tag)) ||
    ["kicker", "eyebrow", "tag"].some((className) => element.classes?.has(className));
}

function governmentLabelFindings(slides, rule) {
  const findings = [];
  const patterns = GOVERNMENT_ENGLISH_LABELS.map(([phrase, replacement]) => ({
    phrase,
    replacement,
    re: new RegExp(`^${phrase.split(/\s+/).map(escapeRegExp).join("\\s+")}(?=\\s*(?:[·•|/:—–-]|\\d|$))`, "iu"),
  }));
  for (const slide of slides) {
    if (!slide.elements.some((element) => THAI_CHAR_RE.test(element.text))) continue;
    for (const element of slide.elements) {
      if (!isGovernmentLabelElement(element) || THAI_CHAR_RE.test(element.text) || !/\p{Script=Latin}/u.test(element.text)) continue;
      const label = element.text.replace(/^["'“”‘’\s·•|/—–:-]+/u, "");
      const match = patterns.find((item) => item.re.test(label));
      if (!match) continue;
      findings.push(makeFinding(
        rule.severity,
        slide.number,
        element.tag,
        excerpt(element.text),
        "หัวข้อหรือป้ายเป็นภาษาอังกฤษทั้งที่มีคำไทยตรง (English-only label has a common Thai equivalent)",
        `ใช้ “${match.replacement}” หรือภาษาไทยที่เทียบเท่า (Use “${match.replacement}” or an equivalent Thai label)`,
      ));
    }
  }
  return findings;
}

function mixedNumeralFindings(slides, rule) {
  const allText = slides.flatMap((slide) => slide.elements.filter((element) => !isMetadataElement(element)).map((element) => element.text)).join("\n");
  const arabic = (allText.match(ARABIC_DIGITS_RE) ?? []).length;
  const thai = (allText.match(THAI_DIGITS_RE) ?? []).length;
  if (arabic <= 2 || thai <= 2) return [];
  return [makeFinding(rule.severity, 1, "deck", `Arabic numerals: ${arabic}; Thai numerals: ${thai}`, rule.reason, rule.suggestion)];
}

function hypeFindings(slides, rule) {
  const findings = [];
  for (const slide of slides) {
    const slideText = slide.elements.filter((element) => !isMetadataElement(element)).map((element) => element.text).join(" ");
    if (EVIDENCE_RE.test(slideText)) continue;
    for (const element of slide.elements) {
      for (const term of rule.terms) {
        const start = element.text.indexOf(term);
        if (start < 0) continue;
        findings.push(makeFinding(rule.severity, slide.number, element.tag, excerpt(element.text, start, term.length), rule.reason ?? hypeReason, rule.suggestion ?? "เพิ่มหลักฐานหรือตัดคำยกยอ (Add evidence or remove the claim)"));
      }
    }
  }
  return findings;
}

function vagueWithoutNumberFindings(slides, rule) {
  const findings = [];
  for (const slide of slides) {
    const slideText = slide.elements.filter((element) => !isMetadataElement(element)).map((element) => element.text).join(" ");
    if (/\d|[๐-๙]/u.test(slideText)) continue;
    for (const element of slide.elements) {
      for (const term of rule.terms) {
        const start = element.text.indexOf(term);
        if (start < 0) continue;
        findings.push(makeFinding(rule.severity, slide.number, element.tag, excerpt(element.text, start, term.length), rule.reason, rule.suggestion));
      }
    }
  }
  return findings;
}

function repeatedFindings(slides, rule) {
  const findings = [];
  for (const term of rule.terms) {
    const occurrences = [];
    for (const slide of slides) {
      for (const element of slide.elements) {
        let cursor = 0;
        while (cursor < element.text.length) {
          const start = element.text.indexOf(term, cursor);
          if (start < 0) break;
          occurrences.push({ slide, element, start });
          cursor = start + Math.max(1, term.length);
        }
      }
    }
    if (occurrences.length < rule.min) continue;
    const chosen = occurrences[rule.min - 1];
    findings.push(makeFinding(rule.severity, chosen.slide.number, chosen.element.tag, excerpt(chosen.element.text, chosen.start, term.length), `${rule.reason} (พบ ${occurrences.length} ครั้ง / found ${occurrences.length} times)`, rule.suggestion));
  }
  return findings;
}

function ctaFindings(slides, rule) {
  const startIndex = Math.floor(slides.length / 2);
  const hasCTA = slides.slice(startIndex).some(slide => {
    const text = slide.elements.map(element => element.text).join(" ");
    return CTA_TERMS.some(term => text.includes(term));
  });
  if (hasCTA || !slides.length) return [];
  return [makeFinding(rule.severity, slides[startIndex].number, "deck", "ไม่พบ CTA ในครึ่งหลัง (No CTA in the second half)", rule.reason, rule.suggestion)];
}

function projectSectionFindings(slides) {
  const allText = slides.flatMap((slide) => slide.elements.map((element) => element.text)).join("\n");
  const findings = [];
  for (const item of PROJECT_REQUIRED) {
    if (item.re.test(allText)) continue;
    findings.push(makeFinding("warn", 1, "deck", `ไม่พบ “${item.label}” ในเด็ค (Missing “${item.label}” in the deck)`, `โครงงานควรระบุ${item.label}ให้ครบ (A project deck should state ${item.label})`, `เพิ่มส่วน${item.label}ที่วัดหรือตรวจสอบได้ (Add a measurable ${item.label} section)`));
  }
  return findings;
}

function universalFindings(slides) {
  const findings = [...scanEntries(slides, ENGINE_MARKERS)];
  for (const slide of slides) {
    for (const element of slide.elements) {
      // Adjacent caption rows and the two faces of a flip card are separate
      // text nodes. Do not manufacture a Thai–Latin join between them.
      const joined = element.parts.map(part=>/[ก-๎][A-Za-z]{2,}/u.exec(part.text)).find(Boolean);
      const period = /[ก-๎]{4,}\.(?=\s+[ก-๎]|$)/u.exec(element.text);
      if (joined || period) {
        const match = joined || period;
        findings.push(makeFinding("warn", slide.number, element.tag, excerpt(match.input, match.index, match[0].length),
          joined ? "คำไทยติดกับคำภาษาอังกฤษ" : "พบจุดหลังคำไทย กรุณาตรวจว่าเป็นคำย่อหรือไม่",
          joined ? "เว้นวรรคระหว่างภาษาและตรวจคำสะกด" : "ตรวจจังหวะประโยคและเว้นวรรคตามหลักภาษาไทย"));
      }
      if (element.tag === "h1" || element.tag === "h2") {
        const thaiChars = Array.from(element.text.match(/[\u0E00-\u0E7F]/g) ?? []).length;
        if (thaiChars > 60) {
          findings.push(makeFinding("warn", slide.number, element.tag, excerpt(element.text), "หัวข้อมีอักษรไทยเกิน 60 ตัว (Headline exceeds 60 Thai characters)", "ย่อหัวข้อหรือแยกเป็นสองบรรทัดสั้น (Shorten the headline or split it into two short lines)"));
        }
      }
      if (!["h1", "h2", "h3"].includes(element.tag)) {
        for (const sentence of element.text.split(/(?<=[.!?…])\s+|\n+/u)) {
          const clean = sentence.trim();
          if (Array.from(clean).length <= 120) continue;
          findings.push(makeFinding("warn", slide.number, element.tag, excerpt(clean), "ประโยคยาวเกิน 120 ตัวอักษร (Body sentence exceeds 120 characters)", "แยกประโยคให้สั้นและมีหนึ่งความคิดต่อประโยค (Split into shorter sentences with one idea each)"));
          break;
        }
      }
    }
  }
  // keyboard instructions are for the presenter, not the audience (they also end up in PDF exports): keep them in notes
  const PRESENTER_RE = /กด(?:ปุ่ม)?\s*(?:ลูกศร|→|←|Space|Enter|PgDn|PageDown|Next\b|End\b|ถัดไป|แท็บ)|(?:ใช้ปุ่ม|กดปุ่ม)\s*(?:Next|End)\b|\b(?:hotspot|lightbox|trackpad|alt text)\b|ใน\s*print\b|ในหน้าเว็บจริง|ตัวเลขคงที่เพื่อใช้ในเด็ค|Enter\s*\/\s*Space|(?:ใช้|ด้วย|วาง|เลื่อน)\s*(?:เมาส์|เคอร์เซอร์)|hover|press\s+(?:→|the\s+arrow|space|enter)|use\s+the\s+arrow\s+keys/iu;
  for (const slide of slides) for (const element of slide.elements) { const m = element.text.match(PRESENTER_RE); if (m) findings.push(makeFinding("error", slide.number, element.tag, excerpt(element.text, m.index ?? 0, m[0].length), "คำสั่งถึงผู้นำเสนอหลุดอยู่ในข้อความที่ผู้ชมเห็น (Presenter keyboard instruction in audience copy)", "ย้ายไปไว้ในโน้ตผู้บรรยายหรือคอมเมนต์ (Move it to speaker notes or an HTML comment)")); }
  // Hangul/Cyrillic/CJK inside Thai copy is a generation slip (credits are skipped by the parser, so author names stay legal)
  const FOREIGN_RE = /[\u0400-\u04FF\u1100-\u11FF\u3040-\u30FF\u3400-\u9FFF\uAC00-\uD7AF]+/u;
  for (const slide of slides) {
    for (const element of slide.elements) {
      const m = element.text.match(FOREIGN_RE);
      if (m) findings.push(makeFinding("error", slide.number, element.tag, excerpt(element.text, m.index ?? 0, m[0].length), "มีอักษรต่างประเทศ (เกาหลี/รัสเซีย/จีน/ญี่ปุ่น) ปนในข้อความ (Foreign-script token inside the copy)", "แปลเป็นภาษาไทยหรืออังกฤษ (Replace it with Thai or English)"));
    }
    // one slide, one numeral system (deck-wide mixing stays a register-level rule)
    // headers and footers count too (credits are already skipped by the parser); licence versions are not numerals of the deck
    const text = slide.elements.map((element) => element.text).join(" ").replace(/CC(?:0| BY(?:-SA)?) \d\.\d/g, "");
    const thaiN = (text.match(/[๐-๙]+/g) ?? []).length, arabicN = (text.match(/(?<![A-Za-z])[0-9]+(?![A-Za-z])/g) ?? []).length;
    if (thaiN && arabicN) findings.push(makeFinding("warn", slide.number, "slide", `Thai numerals: ${thaiN}; Arabic numerals: ${arabicN}`, "สไลด์เดียวใช้ทั้งเลขไทยและเลขอารบิก (One slide mixes Thai and Arabic numerals)", "เลือกเลขระบบเดียวต่อสไลด์ (Use one numeral system per slide)"));
  }
  const headlines = new Map();
  for (const slide of slides) {
    for (const element of slide.elements) {
      if (element.tag !== "h1" && element.tag !== "h2") continue;
      const key = element.text.toLocaleLowerCase();
      if (!key) continue;
      if (!headlines.has(key)) headlines.set(key, []);
      headlines.get(key).push({ slide, element });
    }
  }
  for (const group of headlines.values()) {
    if (group.length < 2) continue;
    const second = group[1];
    findings.push(makeFinding("warn", second.slide.number, second.element.tag, excerpt(second.element.text), "หัวข้อซ้ำในเด็ค (The same headline appears more than once)", "ทำให้หัวข้อแต่ละสไลด์ไม่ซ้ำกันหรือตัดสไลด์ที่ซ้ำ (Make each headline unique or remove the duplicate slide)"));
  }
  return findings;
}

// Count slide copy only, excluding credits and markup. Leave close calls to the author.
function deliveryMetadata(html, slides) {
  const findings = [];
  const head = html.replace(/<!--[\s\S]*?-->/g, "").split(/<body\b/i)[0]
    .replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, "");
  const title = decodeEntities(head.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i)?.[1] || "").trim();
  if (!title || /(?:\bHTML Presentation Template\b|\bCinematic Deck Engine\b|^UG Slides(?:\s|$)|^untitled$)/i.test(title)) {
    findings.push(makeFinding("error", 1, "title", title || "<title>", "ยังไม่ได้ตั้งชื่อเรื่องของงานนำเสนอ", "ใส่หัวข้อจริงใน <title> ก่อนส่งมอบ"));
  }
  const lang = (parseAttrs(head.match(/<html\b([^>]*)>/i)?.[1] || "").lang || "").toLowerCase();
  const text = slides.flatMap(s => s.elements.filter(e => !e.classes.has("credit")).map(e => e.text)).join(" ");
  const th = (text.match(/[ก-๎]/g) || []).length;
  const en = (text.match(/[A-Za-z]/g) || []).length;
  const expected = th >= 40 && th > en * 1.6 ? "th" : en >= 40 && en > th * 1.6 ? "en" : "";
  if (!lang || (expected && /^(?:th|en)(?:-|$)/.test(lang) && lang.split("-")[0] !== expected)) {
    findings.push(makeFinding("error", 1, "html", lang || "<html>", "ภาษาหลักของเอกสารไม่ตรงกับเนื้อหาสไลด์", expected ? 'กำหนด lang="' + expected + '" ที่ <html> และระบุภาษาข้อความรองแยกกัน' : "ระบุภาษาหลักที่ <html>"));
  }
  return findings;
}

function auditDeck(html, requestedRegister, delivery) {
  const slides = parseVisibleCopy(html);
  const metaRegister = readRegister(html);
  let register = requestedRegister || metaRegister || DEFAULT_REGISTER;
  const findings = delivery ? deliveryMetadata(html, slides) : [];
  if (!requestedRegister && !metaRegister) {
    findings.push(makeFinding("warn", 1, "meta", '<meta name="presgen:register" content="…">', "ไม่พบ presgen:register จึงใช้ corporate (No register meta; corporate was used)", "เพิ่ม meta presgen:register หรือระบุ --register (Add the meta tag or pass --register)"));
  } else if (!REGISTER_SET.has(register)) {
    findings.push(makeFinding("warn", 1, "meta", `<meta name="presgen:register" content="${metaRegister}">`, `register “${register}” ไม่รู้จัก จึงใช้ corporate (Unknown register; corporate was used)`, "เลือก register ที่มีใน references/copy-register.md (Choose a documented register)"));
    register = DEFAULT_REGISTER;
  }
  const rules = REGISTER_RULES[register];
  findings.push(...universalFindings(slides));
  findings.push(...scanEntries(slides, rules.errors));
  const englishLabelRule = rules.custom.find((custom) => custom.type === "english-labels");
  const labelFindings = englishLabelRule ? governmentLabelFindings(slides, englishLabelRule) : [];
  const labelKeys = new Set(labelFindings.map((finding) => `${finding.slide}|${finding.tag}|${finding.excerpt}`));
  findings.push(...labelFindings);
  findings.push(...scanEntries(slides, rules.warnings).filter((finding) => !labelKeys.has(`${finding.slide}|${finding.tag}|${finding.excerpt}`)));
  for (const custom of rules.custom) {
    if (custom.type === "emoji") findings.push(...emojiFindings(slides, custom));
    if (custom.type === "exclamation") findings.push(...exclamationFindings(slides, custom, "any"));
    if (custom.type === "exclamation-deck") findings.push(...exclamationFindings(slides, custom, "deck"));
    if (custom.type === "exclamation-slide") findings.push(...exclamationFindings(slides, custom, "slide"));
    if (custom.type === "mixed-numerals") findings.push(...mixedNumeralFindings(slides, custom));
    if (custom.type === "hype-without-evidence") findings.push(...hypeFindings(slides, custom));
    if (custom.type === "vague-without-number") findings.push(...vagueWithoutNumberFindings(slides, custom));
    if (custom.type === "repeated-terms") findings.push(...repeatedFindings(slides, custom));
    if (custom.type === "cta") findings.push(...ctaFindings(slides, custom));
    if (custom.type === "missing-project-sections") findings.push(...projectSectionFindings(slides));
  }
  findings.sort((a, b) => a.slide - b.slide || a.severity.localeCompare(b.severity));
  const summary = {
    slides: slides.length,
    errors: findings.filter((finding) => finding.severity === "error").length,
    warnings: findings.filter((finding) => finding.severity === "warn").length,
    infos: findings.filter((finding) => finding.severity === "info").length,
  };
  return { register, slides: slides.length, findings, summary };
}

function printHuman(file, result) {
  console.log(`file: ${file}`);
  for (const finding of result.findings) {
    const excerptText = finding.excerpt.replace(/"/g, '\\"');
    console.log(`[${finding.severity}] slide ${finding.slide} ${finding.tag}: "${excerptText}" — ${finding.reason} → ${finding.suggestion}`);
  }
  console.log(`summary: slides=${result.summary.slides} errors=${result.summary.errors} warnings=${result.summary.warnings} infos=${result.summary.infos}`);
}

async function main() {
  let args;
  try {
    args = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exit(2);
  }
  const results = [];
  for (const file of args.files) {
    let html;
    try {
      html = await readFile(path.resolve(file), "utf8");
    } catch (error) {
      console.error(`${file}: อ่านไฟล์ไม่ได้ (Cannot read file): ${error.message}`);
      process.exit(2);
    }
    results.push({ file, ...auditDeck(html, args.register, args.delivery) });
  }
  const total = results.reduce((sum, result) => ({
    slides: sum.slides + result.summary.slides,
    errors: sum.errors + result.summary.errors,
    warnings: sum.warnings + result.summary.warnings,
    infos: sum.infos + result.summary.infos,
  }), { slides: 0, errors: 0, warnings: 0, infos: 0 });

  if (args.json) {
    console.log(JSON.stringify({
      files: results.map((result) => ({
        file: result.file,
        register: result.register,
        slides: result.slides,
        findings: result.findings,
        summary: result.summary,
      })),
      summary: { files: results.length, ...total },
    }, null, 2));
  } else {
    for (const result of results) printHuman(result.file, result);
    if (results.length > 1) console.log(`total: files=${results.length} slides=${total.slides} errors=${total.errors} warnings=${total.warnings} infos=${total.infos}`);
  }
  process.exitCode = total.errors ? 1 : 0;
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exitCode = 2;
});
