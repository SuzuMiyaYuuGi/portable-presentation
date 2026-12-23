# Copy register: write each deck in the voice its audience expects

A deck can look right and still sound wrong. A ministry briefing written like an ad, or a product launch written like a memo, loses the room. Choose one register per deck, write every slide in it, and **check the copy before every delivery** (step "Check the language" in SKILL.md).

Each template declares its default register in `<meta name="presgen:register">`. The deck's occasion wins when it differs (a government agency launching a tourism campaign uses `tourism` with official facts). Mixed audiences: pick the register of the person who decides.

## How to check (every deck, every revision)

1. Run the linter, which flags words and punctuation that do not belong in the register:

   ```bash
   node scripts/check-copy.mjs <deck.html>                    # uses the deck's presgen:register
   node scripts/check-copy.mjs <deck.html> --register sales   # override
   ```
2. Then read every slide aloud against the checklist of its register below. The linter catches vocabulary, not tone. Fix anything that a member of the audience would find too casual, too stiff, too pushy, or vague.
3. Keep facts, numbers, names, and obligations exactly as supplied when you change wording.

## Universal rules (all registers)

- One idea per slide. Headlines are claims or clear topics, not labels like "ข้อมูล" or "ภาพรวม" alone.
- Thai headline: 2 short lines at most. Body line: one sentence; split long sentences.
- Numbers in short form with units in the label (`128.5` + "ล้านบาท").
- No filler (`อย่างมีประสิทธิภาพ` without a measure, `ครบวงจร` without listing what is included, `นวัตกรรม` without naming the innovation).
- Do not mix Thai and English inside one phrase unless the term has no Thai form in that field (product names, standards, `AI`, `KPI` in business decks). Never in government copy when a Thai term exists.
- Never invent statistics, quotes, testimonials, awards, prices, or certifications. Mark sample copy clearly in templates.

## Registers

### `government` — ภาษาราชการ

For ministries, departments, provinces, local government, state enterprises, official committees.

- Formal, impersonal, precise. Third person: หน่วยงาน, กระทรวง, ที่ประชุม. No ครับ/ค่ะ/นะ/จ้า on slides.
- Use official structures: ความเป็นมา · ข้อเท็จจริง · ข้อพิจารณา · ข้อเสนอเพื่อพิจารณา; วัตถุประสงค์ · เป้าหมาย · ตัวชี้วัด · ผลการดำเนินงาน · ปัญหาอุปสรรค · แนวทางแก้ไข.
- Verbs: ดำเนินการ, ขับเคลื่อน, บูรณาการ, กำกับติดตาม, ประสานงาน, มอบหมาย, เห็นชอบ, อนุมัติ, รับทราบ.
- Closings: "จึงเรียนมาเพื่อโปรดพิจารณา", "เพื่อโปรดทราบ", "ขอขอบคุณ".
- Dates and figures: พ.ศ. years; fiscal year as ปีงบประมาณ พ.ศ. 2570. Keep one numeral system per deck: Arabic numerals read fastest in dashboards, budgets, and KPI tables; Thai numerals (๐-๙, `data-digits="thai"` on counters) suit formal memos, ceremonial and traditional decks. Follow the agency's own documents when supplied: many Thai agencies print budget statements in Thai numerals, so the `budget` template shows that case on purpose (every figure, chart label and counter in Thai digits). Switch the whole deck to Arabic numerals when the audience reads it as a dashboard rather than an official statement. Never mix the two systems on one slide.
- Never imply a decision that has not been taken: no "อนุมัติแล้ว" or approval stamps on proposals, no invented cabinet resolutions, signatures, or quotes from officials. Proposals offer explicit options (เห็นชอบ / ไม่เห็นชอบ / มอบหมาย…).
- Public hearings (รับฟังความคิดเห็น): say clearly what is being consulted on, how to comment, and what happens next; never present the outcome as already decided.
- Titles and names: full official titles on first mention.
- Avoid: slang (ปัง, เวิร์ก, จึ้ง, ตัวตึง), hype (สุดยอด, ที่สุดในประเทศ without evidence), exclamation marks, emoji, sales verbs (ซื้อเลย, ห้ามพลาด), English where Thai exists (meeting → การประชุม).
- Public-facing variant (ประชาสัมพันธ์ to citizens): keep formal vocabulary but shorter sentences and direct benefits: "ยื่นคำขอได้ทางออนไลน์ ไม่ต้องเดินทาง".

### `corporate` — ภาษาธุรกิจ / นำเสนอองค์กร

For company profiles, board and investor updates, B2B proposals, partner briefings.

- Confident, factual, outcome-led. "เรา" for the company is fine; avoid "พวกเรา" chatter.
- Lead with value and evidence: ผลลัพธ์, ส่วนแบ่งตลาด, การเติบโต, ความเชี่ยวชาญ, ลูกค้าหลัก, มาตรฐาน.
- Business terms with Thai first: วิสัยทัศน์, พันธกิจ, ค่านิยมองค์กร, กลยุทธ์, ความได้เปรียบทางการแข่งขัน, ผลตอบแทน. Accepted English: KPI, ROI, ESG, SaaS.
- Headlines as claims: "ลดต้นทุนโลจิสติกส์ลูกค้าเฉลี่ย 18%" rather than "บริการของเรา".
- Avoid: hard-sell urgency, slang, emoji, superlatives without proof, vague "ครบวงจร".

### `sales` — ภาษาขาย / Sell

For product pitches, promotions, retail, packages, sales kick-offs.

- Customer-first ("คุณ"), benefit before feature, concrete outcomes, one clear call to action per slide.
- Patterns: problem → solution → proof → offer → CTA. "ประหยัดเวลา 3 ชั่วโมงต่อสัปดาห์", "เริ่มต้นเพียง ฿990/เดือน", "ทดลองใช้ฟรี 14 วัน".
- Energetic verbs: เริ่มเลย, จองวันนี้, อัปเกรด, รับสิทธิ์, เลือกแพ็กเกจ. Urgency only when true (วันที่สิ้นสุดจริง, จำนวนจำกัดจริง).
- Social proof must be real and attributed.
- Avoid: bureaucratic words (ดำเนินการ, บูรณาการ), long passive sentences, more than one exclamation mark per slide, claims you cannot prove (ดีที่สุด, อันดับ 1).

### `tourism` — ภาษาท่องเที่ยว

For destinations, tours, hotels, travel campaigns.

- Sensory and inviting: sight, sound, taste, light, season. Second person invitation: "ตื่นมาพร้อมทะเลหมอก", "เดินเล่นตลาดเช้าริมน้ำ".
- Practical facts stay exact: ระยะทาง, เวลาเดินทาง, ฤดูกาล, ค่าเข้าชม, การเดินทาง.
- Place names correct and consistent (Thai + English on first mention for international audiences).
- Avoid: clichés without detail (สวรรค์บนดิน, อันซีน everywhere), exaggerated claims, stereotypes of local people.

### `food` — ภาษาอาหาร

For restaurants, menus, food products, culinary events.

- Appetite words grounded in fact: texture (กรอบนอกนุ่มใน), aroma (หอมกลิ่นกระทะ), origin (ข้าวหอมมะลิทุ่งกุลา), method (เคี่ยว 8 ชั่วโมง).
- Menu lines: dish name, short description, price. Allergens and halal or vegetarian marks when known.
- Avoid: generic อร่อยมาก on every dish, health claims (ลดน้ำหนัก, รักษาโรค), unverified awards.

### `storytelling` — ภาษาเล่าเรื่อง

For narratives, brand stories, case stories, keynotes, documentaries.

- Narrative arc: บริบท → ปัญหา/จุดเปลี่ยน → การเดินทาง → ผลลัพธ์ → ความหมาย. One beat per slide.
- Concrete characters, places, moments; short sentences; present tense for immediacy.
- Let quotes and images carry emotion; avoid lecturing.
- Avoid: bullet lists of features, jargon, ending without a takeaway.

### `project` — ภาษาเสนอโครงการ

For project proposals, grant pitches, internal investment requests.

- Structured and accountable: ที่มาและปัญหา · วัตถุประสงค์ · ขอบเขต · วิธีดำเนินการ · ระยะเวลา · งบประมาณ · ผลที่คาดว่าจะได้รับ · ตัวชี้วัด · ความเสี่ยง.
- Measurable outcomes with dates and owners. Budget in one table.
- Formal-business tone; government audience → borrow `government` vocabulary.

### `product` — เปิดตัวสินค้า / เทคโนโลยี

For product launches, feature reveals, tech demos.

- Crisp, confident, short. One feature per slide, framed as what the user can now do.
- Specs exact with units. Names and versions consistent.
- Avoid: buzzword stacks (AI-powered next-gen revolutionary), unverifiable benchmarks.

### `education` — ภาษาสอน / อบรม

For lessons, training, workshops.

- Clear and encouraging. Learning objectives first, steps numbered, check-your-understanding questions.
- Define terms on first use. Examples from the learners' world.
- Avoid: condescension, dense paragraphs, unexplained acronyms.

### `community` — ชุมชน / งานเฉลิมฉลอง / CSR

For community events, celebrations, CSR and nonprofit updates.

- Warm, inclusive ("เรา" = everyone involved), gratitude, real people and real numbers of impact.
- Avoid: corporate self-praise, poverty clichés, photos or words that reduce people to beneficiaries.

### `luxury` — ไลฟ์สไตล์ / พรีเมียม

For fashion, beauty, weddings, premium real estate, boutique hospitality.

- Restrained, elegant, few words. Craft, material, provenance, experience.
- Avoid: discount language, exclamation marks, crowded copy.

## Quick picker

| Occasion | Register |
|---|---|
| Ministry/department briefing, cabinet or board proposal, budget report, provincial plan | `government` |
| Public announcement by an agency | `government` (public-facing variant) |
| Company profile, investor/board update, B2B proposal | `corporate` |
| Product pitch, promotion, retail, packages | `sales` |
| Destination, tour, hotel | `tourism` |
| Restaurant, menu, food product | `food` |
| Brand story, case story, keynote narrative | `storytelling` |
| Project proposal, grant request | `project` |
| Product launch, tech demo | `product` |
| Lesson, training, workshop | `education` |
| Community event, CSR, nonprofit | `community` |
| Fashion, beauty, wedding, premium property | `luxury` |
