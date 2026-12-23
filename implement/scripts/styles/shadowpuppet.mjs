// Shadow Puppet — drawing plan (all coordinates are 1280×720 stage px).
// 1 Cover: 1040×576 cloth screen at (120,78); 400/415px facing leather puppets, lamp halo, carved frame and stitched cloth.
// 2 Cast: 1128×510 screen at (76,150); five distinct 382–436px figures, role plaques below, title above the heads.
// 3 Lamp: 810×510 screen at (430,76); two 436/444px vector puppets (about 405/413px rendered); oil lamp in a 810×90 strip at (430,566), moving, growing/leaning/blurred shadows.
// 4 Leather: full-width workbench; four 240px leather states in one continuous light cone, cut scraps and tools generated in loops.
// 5 Band: 800×190 luminous stage strip, five full instruments with player silhouettes, five unequal loudness bars and wave marks.
// 6 Joint: 820×582 screen at (414,64); one filled, perforated 520px hero; four white joint markers track shoulder, elbow, wrist and hip.
// 7 Road: four mini stages with screens, puppets, stalls, lamps and 12 villagers along a three-depth night road.
// 8 Close: empty 690×560 cloth screen, one large oil lamp, flame/glow and generous quiet space.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";

const id = "shadowpuppet";
const S = `[data-style=${id}]`;
const BG = "#1a0f08";
const AMBER = "#f6b24a";
const LIGHT = "#ffdf9a";
const RED = "#7a2f14";
const WOOD = "#2b1a10";
const INK = "#fff6e4";
const MUTED = "#e7d6bf";
const KICKER = "#c9a26a";
const N = 8;

const compact = (t) => t.replace(/>\s+</g, "><").replace(/\s{2,}/g, " ");
const compactCss = (t) => t.replace(/\s+/g, " ").replace(/\s*([{}:;,>])\s*/g, "$1").replace(/;}/g, "}").trim();
const compactJs = (t) => t.replace(/\n\s*/g, " ").replace(/\s{2,}/g, " ").trim();
const s = (n, section, foot, body) => slide({
  cls: `sp sp${n}`,
  brand: "คณะหนังเงาตะวัน",
  section,
  foot,
  n,
  total: N,
}, compact(body), n === 1);

const clampHeight = (h) => Math.max(1, Number(h) || 1);
const figSVG = (type, x, base, height, delay = 0, cls = "sp-sway") => {
  const scale = (clampHeight(height) / 455).toFixed(3);
  // Keep placement on the outer layer: the inner layer owns CSS transform animation.
  return `<g transform="translate(${x} ${base}) scale(${scale})"><g class="${cls}" style="animation-delay:${delay}s"><use href="#spFig-${type}"/></g></g>`;
};
const dots = (cols, rows, x, y, dx, dy, r, color = LIGHT, opacity = .72) =>
  Array.from({ length: cols * rows }, (_, i) =>
    `<circle cx="${(x + (i % cols) * dx).toFixed(1)}" cy="${(y + Math.floor(i / cols) * dy).toFixed(1)}" r="${r}" fill="${color}" opacity="${opacity}"/>`
  ).join("");

const perfDefs = `
<pattern id="spPerfA" width="24" height="24" patternUnits="userSpaceOnUse" patternTransform="rotate(11)">
  <rect width="24" height="24" fill="${WOOD}"/><circle cx="5" cy="6" r="2.1" fill="${LIGHT}"/><path d="M15 13q5-6 7 0q-3 5-7 0Z" fill="${LIGHT}"/>
  <circle cx="20" cy="20" r="1.5" fill="${LIGHT}"/><path d="M4 18l3-4l3 4l-3 3Z" fill="${LIGHT}"/>
</pattern>
<pattern id="spPerfB" width="28" height="28" patternUnits="userSpaceOnUse" patternTransform="rotate(-18)">
  <rect width="28" height="28" fill="${WOOD}"/><path d="M14 2l4 5l-4 5l-4-5Z" fill="${LIGHT}"/><circle cx="4" cy="19" r="2" fill="${LIGHT}"/>
  <path d="M19 18c5 2 7 5 4 8s-7-2-4-8Z" fill="${LIGHT}"/><circle cx="25" cy="7" r="1.5" fill="${LIGHT}"/>
</pattern>
<pattern id="spPerfC" width="32" height="32" patternUnits="userSpaceOnUse" patternTransform="rotate(27)">
  <rect width="32" height="32" fill="${WOOD}"/><circle cx="16" cy="16" r="2" fill="${LIGHT}"/>
  <path d="M16 7q4 6 0 9q-4-3 0-9Zm9 9q-6 4-9 0q3-4 9 0Zm-9 9q-4-6 0-9q4 3 0 9Zm-9-9q6-4 9 0q-3 4-9 0Z" fill="${LIGHT}"/>
  <circle cx="3" cy="4" r="1.5" fill="${LIGHT}"/><circle cx="29" cy="28" r="1.5" fill="${LIGHT}"/>
</pattern>
<radialGradient id="spHalo"><stop offset="0" stop-color="#fff5ce" stop-opacity=".94"/><stop offset=".48" stop-color="#ffd27a" stop-opacity=".58"/><stop offset="1" stop-color="#f6b24a" stop-opacity="0"/></radialGradient>
<linearGradient id="spWood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4a2815"/><stop offset=".55" stop-color="#2b160c"/><stop offset="1" stop-color="#140a06"/></linearGradient>
`;

const outline = "";
const retouch = `class="rt"`;
const perf = (paths, pattern = "spPerfA") => `<g fill="url(#${pattern})" stroke="none" opacity=".96">${paths.map((d) => `<path d="${d}"/>`).join("")}</g>`;
const stick = (d) => `<path class="sp-stick" d="${d}"/>`;

function armMarkup(id, paths, fingers, hollows = "") {
  return `<g ${id ? `id="${id}"` : ""} class="sp-arm">${paths.map((d) => `<path d="${d}" fill="url(#spPerfB)"/>`).join("")}${fingers.map((d) => `<path d="${d}" ${outline}/>`).join("")}${hollows}</g>`;
}

const figDefs = {
  hero: (() => {
    const crown = "M-42-325L-28-353L-20-336L-4-423L11-355L26-338L39-327L31-306L-34-303Z";
    const head = "M-34-309Q-48-286-34-266L-15-252L-5-226L3-207L15-224L10-246L29-253L36-263L48-276Q53-282 45-287L31-291Q42-310 24-328L4-335Z";
    const torso = "M-28-225Q-8-247 27-231L50-201Q62-167 49-129L26-109L-39-113Q-63-160-51-196Z";
    const skirt = "M-45-114L39-116L65-18Q17 7-54-9L-68-48Z";
    const legs = "M-45-11L-15-7L-22 20L-52 16ZM10-9L42-12L54 15L22 22Z";
    const otherArm = "M-43-204Q-76-196-79-158L-59-150Q-52-176-34-178Z";
    const arm = "M27-202Q58-208 72-235L62-249Q43-226 19-221Z";
    const fore = "M65-239Q79-261 99-265L106-249Q90-239 75-222Z";
    const fingers = ["M99-261q10 1 15 8q-9 3-18-1Z", "M96-254q13 3 19 12q-10 2-21-5Z", "M91-247q10 4 14 12q-8 1-18-6Z"];
    const bodyPaths = [torso, skirt];
    return `<g id="spFig-hero" class="sp-fig">
      ${stick("M14-95L46 34")}${stick("M-27-67L-54 35")}
      <path d="${otherArm}" ${outline}/><path d="${legs}" ${outline}/>
      <path d="${skirt}" fill="url(#spPerfA)"/><path d="${torso}" fill="url(#spPerfA)"/><path d="${head}" fill="url(#spPerfC)"/><path d="${crown}" fill="url(#spPerfC)"/>
      ${armMarkup("", [arm, fore], fingers)}
      <path d="M-46-196Q-5-165 48-190M-51-143Q0-121 52-143M-58-95Q0-72 60-99" ${retouch}/>
      <path d="M-20-289q20 4 37-3q-15 12-37 9Z" fill="${RED}" opacity=".7"/>
      <path d="M20-191l7 17m-20-8l8 16m-22-11l8 15" ${retouch}/>
      <path d="M-33 20q11 8 15 15m45-14q8 8 16 10" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  })(),
  princess: (() => {
    const crown = "M-40-324Q-47-366-18-385L-8-366L4-435L14-370L31-350Q47-322 30-301L-32-300Z";
    const head = "M-31-307Q-45-287-34-269L-17-253L-7-229L1-210L13-225L8-247L27-254L36-264L48-277Q51-284 43-288L30-291Q38-311 21-326L0-333Z";
    const torso = "M-25-226Q2-242 29-225Q44-196 32-145L17-119L-34-121Q-50-177-40-207Z";
    const skirt = "M-35-120L20-121L55 11Q9 25-52 7L-59-58Z";
    const arm = "M24-206Q54-202 71-228L61-241Q45-219 17-220Z";
    const fore = "M66-230Q77-254 99-259L104-243Q87-235 74-216Z";
    const fingers = ["M97-255q11 2 16 9q-9 2-19-2Z", "M92-248q13 3 20 12q-10 2-22-6Z"];
    const body = [torso, skirt];
    return `<g id="spFig-princess" class="sp-fig">
      ${stick("M5-105L31 34")}
      <path d="M-38-158Q-67-128-55-99L-38-107Q-42-133-24-143Z" ${outline}/>
      <path d="${skirt}" fill="url(#spPerfC)"/><path d="${torso}" fill="url(#spPerfC)"/><path d="${head}" fill="url(#spPerfA)"/><path d="${crown}" fill="url(#spPerfA)"/>
      ${armMarkup("", [arm, fore], fingers)}
      <path d="M-37-184Q0-166 37-185M-43-144Q0-120 42-146M-50-8Q0 10 51-9" ${retouch}/>
      <path d="M-16-299q18 6 34-2q-12 15-34 10Z" fill="${RED}" opacity=".64"/>
      <circle cx="9" cy="-366" r="7" fill="${AMBER}" stroke="${RED}" stroke-width="2"/>
      <path d="M-35 5q18 9 34 0m24-3q9 9 18 5" fill="none" stroke="${RED}" stroke-width="4" stroke-linecap="round"/>
    </g>`;
  })(),
  ogre: (() => {
    const crown = "M-52-318L-49-379L-30-348L-8-412L12-356L38-390L53-320L39-292L-44-294Z";
    const head = "M-46-307Q-62-280-43-253L-18-238L-10-209L7-194L20-214L15-239L40-247L54-265Q64-275 52-282L34-286Q49-311 20-328L-3-337Z";
    const torso = "M-41-223Q0-253 48-228L69-183Q81-134 55-99L27-81L-60-90Q-80-149-66-188Z";
    const skirt = "M-58-92L30-84L65 15Q8 35-62 8L-76-38Z";
    const arm = "M47-206Q82-215 94-250L81-264Q66-234 36-225Z";
    const fore = "M87-252Q102-285 127-290L133-271Q110-258 95-231Z";
    const fingers = ["M126-286q13 2 20 10q-11 3-24-2Z", "M122-277q15 4 23 15q-12 2-26-7Z", "M116-268q12 4 18 13q-10 1-22-7Z"];
    const body = [torso, skirt];
    return `<g id="spFig-ogre" class="sp-fig">
      ${stick("M25-83L58 37")}
      <path d="M-62-144Q-93-140-95-103L-75-96Q-70-121-48-127Z" ${outline}/>
      <path d="${skirt}" fill="url(#spPerfB)"/><path d="${torso}" fill="url(#spPerfB)"/><path d="${head}" fill="url(#spPerfC)"/><path d="${crown}" fill="url(#spPerfC)"/>
      ${armMarkup("", [arm, fore], fingers)}
      <path d="M-60-180Q0-149 58-180M-68-126Q0-97 59-125M-70-58Q0-32 59-64" ${retouch}/>
      <path d="M25-323q9 13 20 0Z" fill="${RED}" opacity=".82"/><path d="M-43-278q26 13 50 5q-20 20-46 13Z" fill="${RED}" opacity=".66"/>
      <path d="M-49 8q20 13 41 4m20-2q15 12 30 4" fill="none" stroke="${RED}" stroke-width="5" stroke-linecap="round"/>
    </g>`;
  })(),
  clown: (() => {
    const crown = "M-38-294Q-40-329-12-349Q8-360 30-344Q52-327 39-292Z";
    const head = "M-34-297Q-47-274-33-254L-14-240L-5-216L5-199L17-216L12-238L32-246L40-257L55-270Q59-278 49-282L32-284Q44-304 23-319L2-326Z";
    const torso = "M-27-220Q0-238 27-218Q45-174 52-117Q44-64 11-58Q-34-54-55-101Q-59-164-44-199Z";
    const skirt = "M-51-70L39-63L62 14Q8 32-58 9L-66-27Z";
    const arm = "M25-196Q49-176 62-145L49-136Q38-159 17-172Z";
    const fore = "M57-143Q74-113 94-108L98-124Q82-132 67-158Z";
    const fingers = ["M91-112q11-2 16 6q-9 4-18 1Z", "M87-121q14 0 20 9q-10 4-22-2Z"];
    const body = [torso, skirt];
    return `<g id="spFig-clown" class="sp-fig">
      ${stick("M17-52L45 36")}
      <path d="M-48-133Q-83-116-80-85L-60-77Q-57-102-35-110Z" ${outline}/>
      <path d="${skirt}" fill="url(#spPerfA)"/><path d="${torso}" fill="url(#spPerfA)"/><path d="${head}" fill="url(#spPerfB)"/><path d="${crown}" fill="url(#spPerfB)"/>
      ${armMarkup("", [arm, fore], fingers)}
      <ellipse cx="4" cy="-129" rx="38" ry="42" fill="none" stroke="${RED}" stroke-width="3" opacity=".84"/>
      <path d="M-47-153Q3-134 46-152M-52-91Q2-69 49-94M-55-17Q0 2 53-18" ${retouch}/>
      <path d="M-16-292q19 7 37-3q-11 17-37 10Z" fill="${RED}" opacity=".68"/>
      <circle cx="-62" cy="-93" r="9" fill="${AMBER}" stroke="${RED}" stroke-width="2"/>
      <path d="M-45 8q20 10 40 2m14-2q15 9 27 3" fill="none" stroke="${RED}" stroke-width="4.5" stroke-linecap="round"/>
    </g>`;
  })(),
  hermit: (() => {
    const crown = "M-32-307Q-43-342-24-363L-8-350L4-414L18-352L35-332L27-300Z";
    const head = "M-33-301Q-46-279-32-258L-12-244L-5-217L4-199L17-218L12-240L31-248L40-258L53-272Q57-280 47-283L30-287Q40-306 20-321L-2-328Z";
    const beard = "M-15-245Q-39-211-22-159Q-4-119 23-148Q45-181 24-220L9-239Z";
    const robe = "M-29-220Q0-242 28-220L50-156L67-10Q7 16-66-6L-59-112Q-57-180-43-203Z";
    const arm = "M24-202Q55-198 72-228L62-242Q43-216 17-217Z";
    const fore = "M67-231Q81-254 99-257L104-242Q88-236 75-217Z";
    const fingers = ["M97-253q11 1 16 8q-9 3-19-1Z", "M92-246q13 2 19 11q-10 2-21-5Z"];
    const body = [robe];
    return `<g id="spFig-hermit" class="sp-fig">
      ${stick("M5-78L33 39")}
      <path d="${robe}" fill="url(#spPerfC)"/><path d="${head}" fill="url(#spPerfB)"/><path d="${crown}" fill="url(#spPerfB)"/><path d="${beard}" fill="url(#spPerfB)"/>
      ${armMarkup("", [arm, fore], fingers)}
      <path d="M-53-165Q0-143 55-168M-60-111Q0-85 63-113M-67-31Q0-8 67-34M-34-276q38 17 68-2q-26 30-68 15Z" ${retouch}/>
      <path d="M-19-193Q5-171 28-194Q8-151-19-193Z" fill="${RED}" opacity=".7"/>
      <circle cx="18" cy="-170" r="10" fill="none" stroke="${AMBER}" stroke-width="3"/>
      <path d="M-56 4q23 12 45 2m16-1q14 10 27 4" fill="none" stroke="${RED}" stroke-width="4.5" stroke-linecap="round"/>
    </g>`;
  })(),
};

const SHARED_DEFS = `<svg class="sp-defs" width="0" height="0" aria-hidden="true"><defs>${perfDefs}${figDefs.hero}${figDefs.princess}${figDefs.ogre}${figDefs.clown}${figDefs.hermit}`;

const castData = [
  ["พระเอก", "นักเดินทาง", "hero", 444],
  ["นางเอก", "ผู้รักษาสัญญา", "princess", 424],
  ["ยักษ์", "ผู้ทดสอบ", "ogre", 482],
  ["ตัวตลก", "ผู้เล่าข่าว", "clown", 496],
  ["ฤๅษี", "ผู้ชี้ทาง", "hermit", 460],
];

const castScreen = `
<svg class="sp2-stage" viewBox="0 0 1128 510" aria-hidden="true">
  <defs>
    <radialGradient id="sp2Glow"><stop offset="0" stop-color="#fff1bf" stop-opacity=".78"/><stop offset=".58" stop-color="#ffd17a" stop-opacity=".32"/><stop offset="1" stop-color="#f6b24a" stop-opacity="0"/></radialGradient>
  </defs>
  <g class="sp-glow"><ellipse cx="563" cy="238" rx="500" ry="286" fill="url(#sp2Glow)"/></g>
  ${castData.map((d, i) => figSVG(d[2], 118 + i * 224, 438, d[3], -(i * .8))).join("")}
  <path d="M0 458Q564 428 1128 458" fill="none" stroke="#5a2f17" stroke-width="5" opacity=".68"/>
</svg>`;

const instrumentNames = ["ฆ้องวง", "กลองสองหน้า", "ฉิ่ง", "ปี่ใน", "ระนาดเอก"];
const instrumentRoles = ["วงกลมทองเหลือง", "นำจังหวะ", "คุมจังหวะสั้น", "เสียงแหลมนำ", "ตีทำนอง"];
const instrumentDb = [72, 86, 64, 90, 78];

const villagerBase = `<g id="spVillager"><ellipse cx="0" cy="2" rx="18" ry="5" fill="rgba(8,3,2,.62)"/><path d="M-8 0L-5-27L-1-34L4-28L10 0L4-3L1-34L-4-3Z" fill="#1a0e08"/><path d="M-11-34Q-14-45-3-47Q10-47 12-35L8-24L-8-25Z" fill="#402114"/><circle cx="1" cy="-49" r="8" fill="#1a0e08"/><path d="M-8-50q9-11 18 0q-9-4-18 0Z" fill="#0f0805"/><path d="M-9-30q-7 7-10 16m30-16q8 7 10 15" fill="none" stroke="#1a0e08" stroke-width="4" stroke-linecap="round"/></g>`;
const miniPerson = (x, y, sc, flip, i) => `<use href="#spVillager" transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})"/>`;

const stallDef = `<g id="spStall"><ellipse cy="4" rx="70" ry="13" fill="rgba(7,3,2,.62)"/><path d="M-58 0L-52-78L53-78L62 0Z" fill="#2b160c" stroke="#6a3a1e" stroke-width="3"/><path d="M-68-78L-48-114L54-114L70-78Z" fill="#7a351e" stroke="${AMBER}" stroke-width="2"/>${Array.from({length:7},(_,k)=>`<path d="M${-58+k*18}-111L${-67+k*20}-78" stroke="#f5c36d" stroke-width="5" opacity=".54"/>`).join("")}<path d="M-53 0L-40-18L44-18L57 0Z" fill="#512816"/><path d="M-40-18L44-18" stroke="${AMBER}" stroke-width="3"/>${Array.from({length:8},(_,k)=>`<circle cx="${-31+k*9}" cy="${-22-(k%3)*4}" r="${3+(k%2)}" fill="${k%3?'#d49b4c':'#9e421f'}"/>`).join("")}<path d="M50-117L50-132" stroke="#5c331c" stroke-width="3"/><circle cx="50" cy="-134" r="6" fill="${LIGHT}"/><use href="#spVillager" transform="translate(-48 1) scale(.78)"/><use href="#spVillager" transform="translate(40 1) scale(-.78 .78)"/><use href="#spVillager" transform="translate(55 1) scale(.65)"/></g>`;
const stall = (x, y, sc, flip, i) => `<use href="#spStall" transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})"/>`;

const miniStageDef = `<g id="spMiniStage">${stall(-132,0,.88,false,1)}<ellipse cy="9" rx="108" ry="18" fill="rgba(5,2,1,.72)"/><path d="M-86 2L-78-112L78-112L87 2Z" fill="url(#spWood)" stroke="#8b4d25" stroke-width="5"/><rect x="-66" y="-96" width="132" height="82" fill="#ffd581" stroke="#3a1e10" stroke-width="6"/><path d="M-62-94q62 14 124 0v74q-62 12-124 0Z" fill="url(#spHalo)" opacity=".78"/><use href="#spFig-hero" transform="translate(-30 -23) scale(.17)"/><use href="#spFig-princess" transform="translate(31 -22) scale(.165)"/><path d="M-78-112L0-142L78-112Z" fill="#532817" stroke="#a6602e" stroke-width="3"/><path d="${Array.from({length:9},(_,k)=>{const x=-64+k*16,y=(-113-Math.sin(k/8*Math.PI)*23).toFixed(1);return `M${x-3} ${y}a3 3 0 1 0 6 0a3 3 0 1 0-6 0`;}).join("")}" fill="${AMBER}"/><path d="M0-143L0-165" stroke="#6a3b20" stroke-width="3"/><circle class="sp-glow" cx="0" cy="-169" r="13" fill="${LIGHT}"/><path d="M-93 14L91 14" stroke="#91572f" stroke-width="5"/><use href="#spVillager" transform="translate(-78 16) scale(.9)"/><use href="#spVillager" transform="translate(-30 16) scale(-.9 .9)"/><use href="#spVillager" transform="translate(55 16) scale(.72)"/></g>`;
const miniStage = (x, y, sc, flip, i) => `<use href="#spMiniStage" transform="translate(${x} ${y}) scale(${flip ? -sc : sc} ${sc})"/>`;

const DEFS = `${SHARED_DEFS}${villagerBase}${stallDef}${miniStageDef}</defs></svg>`;

const slide4Stages = `
<svg class="sp4-stage" viewBox="0 0 1280 500" aria-hidden="true">
  <defs>
    <pattern id="sp4Grain" width="80" height="28" patternUnits="userSpaceOnUse"><path d="M4 11q20 13 44 0M30 24q18-10 38 1" fill="none" stroke="#d18a42" stroke-width="1.4" opacity=".64"/></pattern>
    <pattern id="sp4Rivets" width="25" height="46" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4" fill="#34170c" stroke="${AMBER}" stroke-width="1"/><circle cx="4" cy="35" r="2.4" fill="${AMBER}"/></pattern>
    <pattern id="sp4Shavings" width="62" height="30" patternUnits="userSpaceOnUse"><path d="M2 13q9-12 19 0q-7 9-12 1M34 24q12 9 23-1" fill="none" stroke="#c17b3c" stroke-width="1.8" opacity=".72"/></pattern>
    <linearGradient id="sp4Cone" x1=".68" y1="0" x2=".5" y2="1"><stop offset="0" stop-color="#ffe7a4" stop-opacity=".78"/><stop offset="1" stop-color="#f6b24a" stop-opacity=".05"/></linearGradient>
    <linearGradient id="sp4Bench" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#74411f"/><stop offset=".45" stop-color="#3c2011"/><stop offset="1" stop-color="#1b0d07"/></linearGradient>
  </defs>
  <rect y="0" width="1280" height="500" fill="#170c07"/>
  <path d="M0 98Q640 35 1280 98V500H0Z" fill="#26130b"/>
  <path d="M874 0L1088 0L1025 425L646 425Z" fill="url(#sp4Cone)" opacity=".48"/>
  <g class="sp-glow"><circle cx="980" cy="74" r="104" fill="url(#spHalo)"/></g>
  <path d="M890-10L980 44L1070-10" fill="none" stroke="#59311b" stroke-width="5"/>
  <path d="M950 70Q980 102 1010 70L994 91L966 91Z" fill="#5c2d16" stroke="${AMBER}" stroke-width="2"/>
  <path class="sp-flame" d="M980 70Q997 41 980 18Q968 42 980 70Z" fill="#fff0b1"/>
  <rect y="322" width="1280" height="178" fill="url(#sp4Bench)"/>
  <rect x="0" y="342" width="1280" height="54" fill="url(#sp4Grain)" opacity=".36"/>
  <rect x="0" y="414" width="1280" height="72" fill="url(#sp4Shavings)"/>
  <g transform="translate(180 330) rotate(-2)">
    <path d="M-94-238L102-228L112-4L-88 8Z" fill="#7b2e17" stroke="#d07332" stroke-width="4"/>
    <path d="M-82-220Q0-255 89-214L96-18Q0 14-79-10Z" fill="none" stroke="${AMBER}" stroke-width="2" stroke-dasharray="7 7"/>
    <rect x="-72" y="-196" width="176" height="184" fill="url(#sp4Rivets)"/>
    <path d="M-112-248L-112 22M112-246L124 18" stroke="#5f341c" stroke-width="8"/><path d="M-112-248L112-246" stroke="#a06332" stroke-width="6"/>
  </g>
  <g transform="translate(485 331)">
    <path d="M-78-229L84-220L93-8L-73 3Z" fill="#6a2917" stroke="#b65727" stroke-width="3"/>
    <path d="M-36-184Q28-240 76-170L68-42Q38 1-19-31L-47-102Z" fill="none" stroke="${LIGHT}" stroke-width="3" stroke-dasharray="8 7"/>
    <rect x="-58" y="-191" width="151" height="157" fill="url(#sp4Rivets)"/>
    <path d="M95-202L144-254" stroke="#b7895b" stroke-width="8"/><path d="M132-266L164-238" stroke="#d7b17d" stroke-width="9"/>
  </g>
  <g transform="translate(790 332)">
    <use href="#spFig-hero" transform="scale(.527)"/>
    <g fill="#ffdf9a" stroke="${RED}" stroke-width="2">${[[-30,-80],[24,-82],[38,-12],[-38,-24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
    <path d="M74-158L108-191" stroke="#d6ad71" stroke-width="6"/>
  </g>
  <g transform="translate(1084 332) rotate(2)">
    ${stick("M-12-164L-34 22")}${stick("M34-142L62 25")}
    <use href="#spFig-hero" transform="translate(0 -22) scale(.527)"/>
    <g fill="#ffdf9a" stroke="${RED}" stroke-width="2">${[[-20,-151],[17,-144],[22,-56],[-22,-48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>
    <path d="M70-211L92-258" stroke="#b98b58" stroke-width="7"/><circle cx="95" cy="-263" r="12" fill="#6e3a1e" stroke="${AMBER}" stroke-width="2"/>
  </g>
</svg>`;

const bandStage = `
<svg class="sp5-stage" viewBox="0 0 1280 660" aria-hidden="true">
  <defs><pattern id="sp5Grain" width="80" height="28" patternUnits="userSpaceOnUse"><path d="M4 12q20 12 43 0M30 24q18-10 37 1" fill="none" stroke="#d18a42" stroke-width="1.5" opacity=".42"/></pattern><radialGradient id="sp5Glow"><stop offset="0" stop-color="#fff4cc" stop-opacity=".75"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".25"/><stop offset="1" stop-color="#f6b24a" stop-opacity="0"/></radialGradient></defs>
  <rect width="1280" height="660" fill="#160c07"/>
  <rect x="360" y="66" width="850" height="196" rx="3" fill="#2a160c" stroke="#8b4b25" stroke-width="12"/>
  <rect x="377" y="83" width="816" height="162" fill="#5e3018"/>
  <rect x="387" y="93" width="796" height="142" fill="#ffd98f"/>
  <ellipse class="sp-glow" cx="785" cy="167" rx="360" ry="125" fill="url(#sp5Glow)"/>
  ${figSVG("hero", 618, 224, 165, 0)}${figSVG("princess", 906, 224, 160, -.8)}
  <path d="M0 320Q640 293 1280 320V660H0Z" fill="#211008"/>
  <path d="M0 334Q640 310 1280 334" fill="none" stroke="#8f532b" stroke-width="7"/>
  <rect x="0" y="356" width="1280" height="56" fill="url(#sp5Grain)" opacity=".72"/>
  <g transform="translate(126 405)">
    <ellipse cy="88" rx="100" ry="16" fill="rgba(5,2,1,.68)"/>
    <path d="M-74 22L-68-72L68-72L76 22Z" fill="#673319" stroke="#bd6a31" stroke-width="3"/>
    <circle cy="-47" r="74" fill="none" stroke="${AMBER}" stroke-width="10"/><circle cy="-47" r="28" fill="${AMBER}"/>
    <path d="${Array.from({length:12},(_,i)=>{const x=(Math.cos(i/12*6.283)*52).toFixed(1),y=(-47+Math.sin(i/12*6.283)*52).toFixed(1);return `M${(+x-5).toFixed(1)} ${y}a5 5 0 1 0 10 0a5 5 0 1 0-10 0`;}).join("")}" fill="${LIGHT}"/>
    
    ${miniPerson(0, 76, .9, false, 1)}
  </g>
  <g transform="translate(380 420)">
    <ellipse cy="80" rx="100" ry="18" fill="rgba(5,2,1,.68)"/>
    <path d="M-76 38Q0 66 77 38L65 91Q0 116-64 91Z" fill="#552714" stroke="#a85328" stroke-width="3"/>
    <ellipse cy="38" rx="75" ry="23" fill="${AMBER}"/><ellipse cy="38" rx="56" ry="15" fill="none" stroke="${WOOD}" stroke-width="4"/>
    <path d="${Array.from({length:13},(_,i)=>`M${(-64+i*10.5).toFixed(1)} 43L${((-64+i*10.5)*.86).toFixed(1)} 92`).join("")}" fill="none" stroke="${LIGHT}" stroke-width="2"/>
    
    ${miniPerson(0, 76, .9, false, 2)}
  </g>
  <g transform="translate(642 425)">
    <ellipse cy="77" rx="106" ry="17" fill="rgba(5,2,1,.68)"/>
    <path d="M0-104L10 26" stroke="#9f6939" stroke-width="4"/>
    <ellipse cx="-37" cy="22" rx="63" ry="18" fill="${AMBER}" stroke="${RED}" stroke-width="4"/><ellipse cx="38" cy="34" rx="63" ry="18" fill="${AMBER}" stroke="${RED}" stroke-width="4"/>
    <circle cx="-37" cy="21" r="14" fill="${WOOD}"/><circle cx="46" cy="33" r="14" fill="${WOOD}"/>
    <g class="sp-wave"><path d="M98-58q19 32 0 65M122-58q19 32 0 65" fill="none" stroke="${AMBER}" stroke-width="4" opacity=".48"/></g>
    ${miniPerson(0, 76, .9, false, 3)}
  </g>
  <g transform="translate(894 405)">
    <ellipse cy="90" rx="92" ry="16" fill="rgba(5,2,1,.68)"/>
    <path d="M-14-108L14-108L19 82L-3 82Z" fill="#793b1d" stroke="${AMBER}" stroke-width="2"/>
    <path d="M-5-108L0-139L6-108" fill="${AMBER}"/>
    ${Array.from({ length: 8 }, (_, i) => `<circle cx="${i % 2 ? 5 : -2}" cy="${-45 + i * 15}" r="4" fill="${LIGHT}"/>`).join("")}
    <g class="sp-wave"><path d="M42-70q22 38 0 73M62-70q22 38 0 73M82-70q22 38 0 73" fill="none" stroke="${LIGHT}" stroke-width="4" opacity=".55"/></g>
    ${miniPerson(0, 79, .9, false, 4)}
  </g>
  <g transform="translate(1138 424)">
    <ellipse cy="70" rx="106" ry="17" fill="rgba(5,2,1,.68)"/>
    <path d="M-82 43L82 43L68 65L-66 65Z" fill="#552713"/>
    <g fill="${AMBER}" stroke="${LIGHT}" stroke-width="1.4">${Array.from({ length: 14 }, (_, i) => `<rect x="${-76 + i * 10.6}" y="${-28 + i * 4.4}" width="7" height="${75 - i * 5.3}" rx="2"/>`).join("")}</g>
    <g class="sp-wave"><path d="M91-54q20 36 0 69M112-54q20 36 0 69M133-54q20 36 0 69" fill="none" stroke="${AMBER}" stroke-width="4" opacity=".5"/></g>
    ${miniPerson(0, 76, .9, false, 5)}
  </g>
</svg>`;

const roadStage = `
<svg class="sp7-stage" viewBox="0 0 1280 660" aria-hidden="true">
  <defs>
    <radialGradient id="sp7Sky"><stop offset="0" stop-color="#4b2412"/><stop offset=".58" stop-color="#241109"/><stop offset="1" stop-color="#0e0704"/></radialGradient>
    <pattern id="sp7Stars" width="197" height="97" patternUnits="userSpaceOnUse"><circle cx="33" cy="18" r="1.3" fill="#f6d699" opacity=".58"/><circle cx="122" cy="55" r="2" fill="#f6d699" opacity=".42"/><circle cx="171" cy="78" r="1" fill="#f6d699" opacity=".7"/></pattern>
    <pattern id="sp7Trees" width="75" height="38" patternUnits="userSpaceOnUse"><path d="M0 37q14-48 30-3" fill="#130b07"/><path d="M16 37V5" stroke="#3e2113" stroke-width="4"/><path d="M32 37q12-38 27-2" fill="#1d1009"/></pattern>
    <pattern id="sp7Pebbles" width="149" height="47" patternUnits="userSpaceOnUse"><circle cx="35" cy="22" r="2" fill="${AMBER}" opacity=".22"/><circle cx="118" cy="39" r="1.4" fill="${AMBER}" opacity=".16"/></pattern>
    <pattern id="sp7Ground" width="118" height="24" patternUnits="userSpaceOnUse"><path d="M2 13q28-10 61 0" fill="none" stroke="#8a522e" stroke-width="2" opacity=".34"/></pattern>
  </defs>
  <rect width="1280" height="660" fill="url(#sp7Sky)"/>
  <circle cx="1010" cy="92" r="58" fill="#f4c16d" opacity=".22"/>
  <rect x="0" y="8" width="1280" height="302" fill="url(#sp7Stars)"/>
  <path d="M0 318Q210 240 430 288T840 260T1280 318V660H0Z" fill="#1b0e08"/>
  <path d="M0 372Q240 294 486 338T897 302T1280 360V660H0Z" fill="#24130b"/>
  <rect x="0" y="258" width="1280" height="56" fill="url(#sp7Trees)"/>
  <path d="M-80 674C170 588 274 620 392 512C505 408 626 456 758 356C881 264 1032 312 1350 182" fill="none" stroke="#3d2112" stroke-width="105" stroke-linecap="round"/>
  <path d="M-80 674C170 588 274 620 392 512C505 408 626 456 758 356C881 264 1032 312 1350 182" fill="none" stroke="#82512b" stroke-width="6" stroke-dasharray="26 38" stroke-linecap="round"/>
  <rect x="20" y="342" width="1210" height="278" fill="url(#sp7Pebbles)"/>
  ${miniStage(182, 454, .82, false, 1)}${miniStage(472, 360, .9, true, 2)}
  ${miniStage(784, 472, .84, false, 3)}${miniStage(1088, 316, .9, true, 4)}
  <path d="M0 620Q640 580 1280 620V660H0Z" fill="#120906"/>
  <rect x="0" y="614" width="1280" height="46" fill="url(#sp7Ground)"/>
</svg>`;

const slides = [
  s(1, "เรื่องคืนนี้", "คณะสมมติ", `${DEFS}
    <span class="sp-en sp1-en">NANG TALUNG · ONE LAMP</span>
    <h1 class="sp1-title" data-words>เงาเล่าเรื่อง</h1>
    <p class="sp1-sub" data-animate>สองหุ่นประจันหน้า ใต้แสงตะเกียงดวงเดียว</p>
    <div class="sp1-screen sp-screen" data-animate>
      <div class="sp-cloth"></div>
      <svg class="sp1-stage" viewBox="0 0 1040 420" aria-hidden="true">
        <ellipse class="sp-glow" cx="520" cy="195" rx="430" ry="236" fill="url(#spHalo)"/>
        <path d="M0 397Q520 378 1040 397V420H0Z" fill="#35190d" opacity=".64"/>
        ${figSVG("hero", 292, 402, 398, 0, "")}${figSVG("ogre", 744, 402, 408, -1.4, "")}
        <path d="M0 398Q520 378 1040 398" fill="none" stroke="#7d4323" stroke-width="4" opacity=".72"/>
      </svg>
    </div>`),
  s(2, "ห้าตัวละคร", "คณะสมมติ", `
    <span class="sp-en sp2-en">CAST · FIVE SHADOWS</span>
    <h2 class="sp2-title" data-words>ห้าตัวละคร หนึ่งคืน</h2>
    <p class="sp2-sub" data-animate>ทุกเงาแบกบทของตน</p>
    <div class="sp2-screen sp-screen" data-animate><div class="sp-cloth"></div>${castScreen}</div>
    <div class="sp2-names">
      ${castData.map((d, i) => `<div class="sp2-name"><b>${d[0]}</b><span>${d[1]} · สูง ${Math.round(d[3] / 10)} ซม.</span></div>`).join("")}
    </div>`),
  s(3, "แสงเล่าเรื่อง", "คณะสมมติ", `
    <span class="sp-en sp3-en">LUMEN · THE LAMP</span>
    <h2 class="sp3-title" data-words>หลอดขยับ เงาเปลี่ยน</h2>
    <p class="sp3-copy" data-animate>แสงหนึ่งดวงกำหนดขนาด ทิศทาง และความนุ่มของเงา</p>
    <div class="sp3-control sp-wood" data-animate>
      <div class="sp3-row"><label for="spKnobX">ตำแหน่งหลอดซ้าย–ขวา</label><b id="spX">ซ้าย 25%</b></div>
      <div class="sp3-xtrack"><i class="sp3-rail"></i><div class="sp3-knob" id="spKnobX" aria-label="ตำแหน่งหลอดซ้ายขวา"></div></div>
      <div class="sp3-row"><label for="spKnobD">ระยะห่างจากผ้า</label><b id="spD">ใกล้ 35%</b></div>
      <div class="sp3-ywrap"><div class="sp3-ytrack"><i class="sp3-rail"></i><div class="sp3-knob" id="spKnobD" aria-label="ระยะห่างหลอดจากผ้า"></div></div><small>ใกล้<br>ไกล</small></div>
    </div>
    <p class="sp3-say sp-wood" id="spSay">ฉากเปิด: เงาใหญ่และนุ่ม</p>
    <div class="sp3-spots">
      <button aria-label="ฉากเปิด">ฉากเปิด</button><button aria-label="ฉากปะทะ">ฉากปะทะ</button><button aria-label="ฉากเดินทาง">ฉากเดินทาง</button>
    </div>
    <div class="sp3-screen sp-screen" id="spStage" data-animate>
      <div class="sp-cloth"></div>
      <svg class="sp3-stage" viewBox="0 0 810 510" aria-hidden="true">
        <ellipse class="sp3-glow" cx="405" cy="230" rx="380" ry="246" fill="url(#spHalo)"/>
        <g class="sp3-shadows">
          ${figSVG("hero", 235, 486, 436, 0)}${figSVG("princess", 586, 486, 444, -1)}
        </g>
        <path d="M78 490Q405 472 732 490" fill="none" stroke="#7b4221" stroke-width="4" opacity=".72"/>
      </svg>
    </div>
    <svg class="sp3-lamp" viewBox="0 0 810 90" aria-hidden="true">
      <g class="sp3-lamp-move">
        <path d="M-38 63Q0 81 38 63L23 88L-23 88Z" fill="#613218" stroke="${AMBER}" stroke-width="3"/>
        <path d="M-15 66q15 13 30 0" fill="none" stroke="${LIGHT}" stroke-width="2"/>
        <path class="sp-flame" d="M0 57C18 38 11 15 0 0C-12 20-18 39 0 57Z" fill="#fff1b2"/>
      </g>
    </svg>`),
  s(4, "หนังถึงหุ่น", "คณะสมมติ", `
    <span class="sp-en sp4-en">LEATHER · FOUR CUTS</span>
    <h2 class="sp4-title" data-words>หนังถึงหุ่น</h2>
    <p class="sp4-sub" data-animate>สี่ขั้นตอนจากแผ่นดิบถึงหุ่นมีไม้ค้ำ</p>
    ${slide4Stages}
    <div class="sp4-labels">
      <div><span>01</span><b>ยืดหนัง</b><small>ขึงบนกรอบ</small></div>
      <div><span>02</span><b>ร่างลาย</b><small>ถอดแบบเป็นเส้น</small></div>
      <div><span>03</span><b>เจาะฉลุ</b><small>ให้แสงลอดผ่าน</small></div>
      <div><span>04</span><b>ประกอบไม้</b><small>ติดข้อต่อและคัน</small></div>
    </div>`),
  s(5, "เสียงใต้จอ", "คณะสมมติ", `
    <span class="sp-en sp5-en">BAND · UNDER THE CLOTH</span>
    <h2 class="sp5-title" data-words>ห้าเสียงใต้จอ</h2>
    <p class="sp5-copy" data-animate>เครื่องห้าชิ้นแบ่งหน้าที่คุมจังหวะและอารมณ์</p>
    ${bandStage}
    <div class="sp5-labels">
      ${instrumentNames.map((n, i) => `<div class="sp5-lab"><b>${n}</b><span>${instrumentRoles[i]}</span><i style="--loud:${(instrumentDb[i] - 58) * 3.1}%"></i><strong>${instrumentDb[i]} dB</strong></div>`).join("")}
    </div>`),
  s(6, "ข้อต่อแขน", "คณะสมมติ", `
    <span class="sp-en sp6-en">JOINTS · THE ARM</span>
    <h2 class="sp6-title" data-words>ข้อต่อคือจังหวะ</h2>
    <p class="sp6-copy" data-animate>ไม้ค้ำบังคับมือ แขนจึงหมุนรอบจุดเดียว</p>
    <div class="sp6-control sp-wood" data-animate>
      <div class="sp6-row"><label for="spKnob6">มุมแขน</label><b id="spAngle">ไหล่ -18°</b></div>
      <div class="sp6-track"><i class="sp6-rail"></i><div class="sp6-knob" id="spKnob6" aria-label="มุมแขนหุ่น"></div></div>
      <p id="spArmSay">พระเอกยื่นแขนไปข้างหน้า</p>
    </div>
    <div class="sp6-screen sp-screen" data-animate>
      <div class="sp-cloth"></div>
      <svg class="sp6-stage" viewBox="0 0 820 582" aria-hidden="true">
        <g class="sp-glow"><ellipse cx="408" cy="268" rx="378" ry="276" fill="url(#spHalo)"/></g>
        <path d="M300 570L520 570" stroke="#6c3c20" stroke-width="17" stroke-linecap="round"/>
        <g transform="translate(418 548) scale(1.21)">
          ${figDefs.hero.replace('<g id="spFig-hero" class="sp-fig">', '<g id="spArmHolder" class="sp-fig">').replace('<g  class="sp-arm">', '<g id="spArm6" class="sp-arm">')}
        </g>
        <circle id="spJShoulder" class="sp6-joint" cx="459" cy="293" r="10"/>
        <circle id="spJElbow" class="sp6-joint" cx="500" cy="259" r="10"/>
        <circle id="spJWrist" class="sp6-joint" cx="537" cy="241" r="10"/>
        <circle id="spJHip" class="sp6-joint" cx="418" cy="408" r="10"/>
        <path d="M446 566L424 346L389 301M506 566L512 365L552 334" fill="none" stroke="#7a4828" stroke-width="4" opacity=".76"/>
      </svg>
    </div>`),
  s(7, "สี่หมู่บ้าน", "คณะสมมติ", `
    <span class="sp-en sp7-en">NIGHT ROAD · FOUR SCREENS</span>
    <h2 class="sp7-title" data-words>สี่หมู่บ้าน หนึ่งคืน</h2>
    <p class="sp7-copy" data-animate>จอผ้าสี่ผืนกับผู้ชมตามถนน</p>
    ${roadStage}
    <div class="sp7-stops">
      <div class="sp7-stop a"><b>บ้านริมไร่</b><span>19:30 · เริ่มเรื่อง</span></div>
      <div class="sp7-stop b"><b>ตลาดเหนือ</b><span>20:45 · ตัวตลกออกโรง</span></div>
      <div class="sp7-stop c"><b>วัดริมคลอง</b><span>22:00 · ฉากปะทะ</span></div>
      <div class="sp7-stop d"><b>ท่าเรือล่าง</b><span>23:15 · ตอนจบ</span></div>
    </div>`),
  s(8, "จบเรื่อง", "คณะสมมติ", `
    <span class="sp-en sp8-en">LAMP · EMPTY SCREEN</span>
    <h1 class="sp8-title" data-words>จบ<br>การแสดง</h1>
    <p class="sp8-copy" data-animate>ตะเกียงยังอุ่น จอว่างแล้ว</p>
    <div class="sp8-screen sp-screen" data-animate>
      <div class="sp-cloth"></div>
      <ellipse class="sp-glow" cx="380" cy="272" rx="350" ry="260" fill="url(#spHalo)" opacity=".65"/>
    </div>
    <svg class="sp8-lamp" viewBox="0 0 360 260" aria-hidden="true">
      <ellipse cx="183" cy="222" rx="128" ry="28" fill="rgba(5,2,1,.75)"/>
      <path d="M89 176Q177 208 270 176L243 224L119 224Z" fill="#532a15" stroke="${AMBER}" stroke-width="4"/>
      <path d="M111 175Q180 196 248 175" fill="none" stroke="${LIGHT}" stroke-width="3"/>
      <path d="M162 174Q180 151 198 174" fill="none" stroke="${AMBER}" stroke-width="6"/>
      <path class="sp-flame" d="M180 150C205 111 193 77 180 48C160 83 149 119 180 150Z" fill="#fff0ae"/>
    </svg>
`),
];

const css = shellCss(id, {
  a1: AMBER,
  a2: LIGHT,
  a3: RED,
  bg0: BG,
  bg1: WOOD,
  ink: INK,
  muted: MUTED,
  line: "rgba(246,178,74,.36)",
  soft: "#3a2112",
}, {
  display: '"Srisakdi","Niramit",serif',
  sans: '"Niramit","Leelawadee UI",sans-serif',
  stage: 660,
}) + String.raw`
${S} *{box-sizing:border-box}
${S} .slide{background:radial-gradient(78% 92% at 58% 48%,#32180b 0%,${BG} 62%,#0d0603 100%);color:${INK};overflow:hidden}
${S} .slide::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(91deg,transparent 0 32px,rgba(0,0,0,.11) 33px 35px,transparent 36px 77px);pointer-events:none}
${S} .slide::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,4,2,.42),transparent 7%,transparent 93%,rgba(9,4,2,.42)),linear-gradient(180deg,rgba(10,5,3,.35),transparent 12%,transparent 93%,rgba(8,3,2,.46));pointer-events:none;z-index:1}
${S} .content{z-index:2}
${S} .sp-defs{left:0!important;top:0!important;width:0!important;height:0!important;overflow:hidden;visibility:visible!important;pointer-events:none}
${S} .sp-fig{fill:${WOOD};stroke:${RED};stroke-width:2.4;stroke-linejoin:round;stroke-linecap:round}
${S} .sp-fig .rt{fill:none;stroke:#b65b27;stroke-width:2;linecap:round;opacity:.88}
${S} .sp-fig .sp-stick{fill:none;stroke:#7b4b2a;stroke-width:5;stroke-linecap:round}
${S} h1,${S} h2{font-family:"Srisakdi","Niramit",serif;font-weight:700;line-height:1.35;letter-spacing:0;color:${INK};margin:0}
${S} h1{font-size:98px}${S} h2{font-size:48px;line-height:1.34}
${S} p{font-size:18px;line-height:1.55;font-weight:500;color:${INK}}
${S} .sp-en{position:absolute;display:block;z-index:5;font:700 15px/1.35 "Almendra",serif;letter-spacing:.16em;color:${KICKER};text-transform:uppercase}
${S} .sp-wood{background:linear-gradient(135deg,#452514,#2a160c 72%);border:2px solid #70411f;box-shadow:inset 0 0 0 3px #1b0e07,0 12px 25px rgba(0,0,0,.32)}
${S} .sp-screen{position:absolute;background:radial-gradient(circle at 50% 48%,var(--sp-light,#ffe5a1) 0%,#f6b24a 44%,#b56827 82%,#6f3917 100%);border:18px solid #3b2112;box-shadow:0 0 0 3px #9c5a2a,0 0 0 6px #2a160c,inset 0 0 32px rgba(55,23,8,.58),0 20px 38px rgba(0,0,0,.48);overflow:hidden}
${S} .sp-screen::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(88deg,transparent 0 15px,rgba(69,27,8,.12) 16px 17px,transparent 18px 39px);mix-blend-mode:multiply;pointer-events:none;z-index:1}
${S} .sp-screen::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,rgba(255,244,201,.16),transparent 58%),repeating-linear-gradient(0deg,transparent 0 6px,rgba(67,28,10,.035) 7px 8px);box-shadow:inset 0 0 38px rgba(68,27,9,.5);pointer-events:none;z-index:3}
${S} .sp-cloth{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 1px,transparent 2px 8px),repeating-linear-gradient(90deg,rgba(68,28,10,.04) 0 1px,transparent 2px 7px);pointer-events:none}
${S} .sp-screen>svg{position:absolute;inset:0;width:100%;height:100%;z-index:2}
${S} .sp-sway{transform-box:fill-box;transform-origin:50% 96%;animation:spSway 6.4s ease-in-out infinite}
${S} .sp-flame{transform-box:fill-box;transform-origin:50% 100%;animation:spFlame 1.85s ease-in-out infinite}
${S} .sp-glow{animation:spGlow 6.9s ease-in-out infinite}
${S} .sp-wave{transform-box:fill-box;transform-origin:10% 50%;animation:spWave 2.4s ease-in-out infinite}
@keyframes spSway{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.5deg)}}
@keyframes spFlame{0%,100%{transform:scale(1) skewX(-1deg);opacity:.9}50%{transform:scale(1.08,.94) skewX(3deg);opacity:1}}
@keyframes spGlow{0%,100%{opacity:.78}50%{opacity:1}}
@keyframes spWave{0%,100%{transform:scaleX(.55);opacity:.35}50%{transform:scaleX(1);opacity:.9}}
@keyframes spIn{from{opacity:0;transform:translateY(24px) scale(.975);filter:blur(5px)}to{opacity:1;transform:none;filter:none}}
@keyframes spWord{from{opacity:0;transform:translateY(34px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:spIn}
${S} .slide.active [data-words] .w{animation-name:spWord;animation-duration:.86s}
html${S}${S} .header{left:56px!important;top:28px!important;padding:0!important}
${S} .header .mark{width:30px;height:30px;min-width:30px;color:${AMBER}}
${S} .brand-text strong{font:700 16px/1.35 "Srisakdi",serif;color:${INK}}${S} .brand-text span{font-size:14px;color:#ead8c2}
html${S}${S} .footer{right:44px;color:#e4d1b8;font-size:14px}${S} .footer span{color:#e4d1b8}

/* 1 — cover */
${S} .sp1-en{left:498px;top:72px;color:${KICKER}}
${S} .sp1-title{left:285px;top:106px;width:710px;text-align:center;font-size:92px;line-height:1.22;color:${INK};z-index:5}
${S} .sp1-sub{left:422px;top:207px;width:436px;text-align:center;font-size:18px;color:${INK};z-index:5}
${S} .sp1-screen{left:120px;top:236px;width:1040px;height:420px;--sp-light:#ffe8ac}
${S} .sp1-stage{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}

/* 2 — cast */
${S} .sp2-en{left:210px;top:52px}
${S} .sp2-title{left:54px;top:86px;width:700px;font-size:44px}
${S} .sp2-sub{left:814px;top:104px;width:406px;text-align:right;font-size:18px}
${S} .sp2-screen{left:76px;top:154px;width:1128px;height:504px;--sp-light:#ffdf99}
${S} .sp2-names{left:86px;top:592px;width:1108px;display:grid;grid-template-columns:repeat(5,1fr);gap:12px;z-index:6}
${S} .sp2-name{padding:6px 8px 4px;text-align:center;background:linear-gradient(180deg,#3d2111,#211008);border-top:2px solid ${RED};box-shadow:0 6px 12px rgba(0,0,0,.24)}
${S} .sp2-name b{display:block;font:700 20px/1.25 "Srisakdi",serif;color:${INK}}${S} .sp2-name span{display:block;font-size:14px;line-height:1.35;color:#e7d0b5;white-space:nowrap}

/* 3 — lamp */
${S} .sp3-en{left:54px;top:74px}${S} .sp3-title{left:54px;top:108px;width:350px;font-size:44px}
${S} .sp3-copy{left:54px;top:205px;width:332px;font-size:18px}
${S} .sp3-control{left:54px;top:294px;width:334px;padding:12px 14px;z-index:7}
${S} .sp3-row{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:14px;color:#e7d2b8}
${S} .sp3-row label{font-size:14px;color:#ead7c0}${S} .sp3-row b{font:500 16px/1.3 var(--sans);color:${INK};white-space:nowrap}
${S} .sp3-xtrack{position:relative;height:58px;margin:2px 0 4px}
${S} .sp3-ytrack{position:relative;width:58px;height:98px;margin-top:4px}
${S} .sp3-rail{position:absolute;left:0;right:0;top:25px;height:6px;border-radius:4px;background:#1a0d07;border:1px solid #704522}
${S} .sp3-ytrack .sp3-rail{left:25px;right:auto;top:0;bottom:0;width:6px;height:auto}
${S} .sp3-knob{position:absolute;top:4px;left:var(--p,25%);width:48px;height:48px;margin-left:-24px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#ffe19c,${AMBER} 52%,#9b4c1f);border:2px solid #5b2e19;box-shadow:0 0 0 5px rgba(246,178,74,.2),0 5px 10px rgba(0,0,0,.35);cursor:grab;z-index:2}
${S} .sp3-ytrack .sp3-knob{left:5px;top:calc(var(--p,35%) - 24px);margin-left:0}
${S} .sp3-ywrap{display:flex;align-items:center;gap:12px}${S} .sp3-ywrap small{font-size:14px;line-height:1.45;color:#dec8ae}
${S} .sp3-say{left:54px;top:512px;width:334px;padding:8px 12px;font-size:17px;line-height:1.45;z-index:7}
${S} .sp3-spots{left:54px;top:594px;width:344px;display:flex;gap:8px;z-index:8}
${S} .sp3-spots button{min-width:0;height:46px;flex:1;padding:0 7px;border:1px solid #784b28;border-radius:3px;background:#211008;color:${INK};font:500 14px/1.2 var(--sans);cursor:pointer;box-shadow:inset 0 0 0 2px #150a05}
${S} .sp3-spots button[aria-pressed=true]{border-color:${AMBER};color:${AMBER};box-shadow:inset 0 0 0 2px #3e2110,0 0 14px rgba(246,178,74,.25)}
${S} .sp3-screen{left:430px;top:76px;width:810px;height:510px;--sp-light:#ffe9b5}
${S} .sp3-shadows{transform:translateX(var(--dx,0px)) rotate(var(--rot,0deg)) scale(var(--sc,1.06));transform-origin:50% 84%;filter:blur(var(--soft,0px));transition:transform .22s,filter .22s}
${S} .sp3-lamp{position:absolute;left:430px;top:566px;width:810px;height:90px;z-index:7;overflow:visible;pointer-events:none}
${S} .sp3-lamp-move{transform:translateX(var(--glx,0px)) translateY(var(--gly,0px));transition:transform .22s}
${S} :is(.sp3-knob,.sp6-knob,.sp3-spots button):focus-visible{outline:3px solid ${INK};outline-offset:4px}

/* 4 — leather */
${S} .sp4-en{left:54px;top:72px}${S} .sp4-title{left:54px;top:106px;width:670px;font-size:46px}
${S} .sp4-sub{left:736px;top:108px;width:488px;text-align:right;font-size:18px}
${S} .sp4-stage{left:0;top:160px;width:1280px;height:500px;z-index:2}
${S} .sp4-labels{left:54px;top:570px;width:1172px;display:grid;grid-template-columns:repeat(4,1fr);gap:18px;z-index:5}
${S} .sp4-labels div{padding:8px 10px 3px;border-top:2px solid ${RED};background:linear-gradient(90deg,rgba(31,14,8,.72),transparent)}
${S} .sp4-labels span{font:700 15px/1.2 "Almendra",serif;color:${AMBER}}
${S} .sp4-labels b{display:block;font:700 22px/1.25 "Srisakdi",serif;color:${INK}}${S} .sp4-labels small{display:block;font-size:15px;line-height:1.35;color:#e1ccb3}

/* 5 — instruments */
${S} .sp5-en{left:54px;top:74px;z-index:5}${S} .sp5-title{left:54px;top:108px;width:340px;font-size:44px;z-index:5}
${S} .sp5-copy{left:54px;top:205px;width:320px;font-size:18px;z-index:5}
${S} .sp5-stage{left:0;top:0;width:1280px;height:660px;z-index:2}
${S} .sp5-labels{left:48px;top:558px;width:1184px;display:grid;grid-template-columns:repeat(5,1fr);gap:14px;z-index:6}
${S} .sp5-lab{text-align:center;padding:6px 8px 3px;border-top:1px solid #7f4b29;background:linear-gradient(180deg,rgba(33,15,8,.6),transparent)}
${S} .sp5-lab b{display:block;font:700 20px/1.25 "Srisakdi",serif;color:${INK}}${S} .sp5-lab span{display:block;font-size:14px;line-height:1.35;color:#e2ccb3}
${S} .sp5-lab i{display:block;height:4px;margin:5px auto 3px;width:var(--loud);max-width:96px;background:linear-gradient(90deg,${RED},${AMBER},${LIGHT});border-radius:3px;box-shadow:0 0 9px rgba(246,178,74,.28)}
${S} .sp5-lab strong{display:block;font:700 19px/1.2 "Almendra",serif;color:${AMBER}}

/* 6 — joint */
${S} .sp6-en{left:54px;top:74px}${S} .sp6-title{left:54px;top:108px;width:320px;font-size:44px}
${S} .sp6-copy{left:54px;top:205px;width:310px;font-size:18px}
${S} .sp6-control{left:54px;top:300px;width:318px;padding:13px 14px;z-index:7}
${S} .sp6-row{display:flex;justify-content:space-between;align-items:baseline;font-size:15px;color:#ead6bd}${S} .sp6-row b{font:500 17px/1.3 var(--sans);color:${INK};white-space:nowrap}
${S} .sp6-track{position:relative;height:62px;margin:3px 0}
${S} .sp6-rail{position:absolute;left:0;right:0;top:28px;height:6px;border-radius:4px;background:#1a0d07;border:1px solid #704522}
${S} .sp6-knob{position:absolute;top:7px;left:var(--p,38%);width:48px;height:48px;margin-left:-24px;border-radius:50%;background:radial-gradient(circle at 36% 32%,#ffe19c,${AMBER} 52%,#9b4c1f);border:2px solid #5b2e19;box-shadow:0 0 0 5px rgba(246,178,74,.2),0 5px 10px rgba(0,0,0,.35);cursor:grab;z-index:2}
${S} .sp6-control p{font-size:17px;line-height:1.45;margin-top:2px}
${S} .sp6-screen{left:414px;top:64px;width:820px;height:582px;--sp-light:#ffe7a7}
${S} .sp6-stage{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}
${S} .sp6-stage .sp-arm{transform-box:view-box;transform-origin:0 0}
${S} .sp6-joint{fill:${LIGHT};stroke:${RED};stroke-width:3}

/* 7 — road */
${S} .sp7-en{left:54px;top:72px;z-index:5}${S} .sp7-title{left:54px;top:106px;width:430px;font-size:44px;z-index:5}
${S} .sp7-copy{left:54px;top:206px;width:360px;font-size:18px;z-index:5}
${S} .sp7-stage{left:0;top:0;width:1280px;height:660px;z-index:2}
${S} .sp7-stops{left:0;top:0;width:1280px;height:660px;z-index:6}
${S} .sp7-stop{position:absolute;min-width:188px;padding:6px 9px 5px;background:linear-gradient(180deg,#32190e,#1c0d07);border:1px solid #784622;box-shadow:0 7px 15px rgba(0,0,0,.34)}
${S} .sp7-stop b{display:block;font:700 19px/1.25 "Srisakdi",serif;color:${INK}}${S} .sp7-stop span{display:block;font-size:14px;line-height:1.35;color:${AMBER};white-space:nowrap}
${S} .sp7-stop.a{left:75px;top:548px}${S} .sp7-stop.b{left:366px;top:501px}${S} .sp7-stop.c{left:682px;top:565px}${S} .sp7-stop.d{left:1004px;top:425px}

/* 8 — close */
${S} .sp8-en{left:64px;top:108px}${S} .sp8-title{left:64px;top:142px;width:360px;font-size:90px;line-height:1.28}
${S} .sp8-copy{left:68px;top:386px;width:300px;font-size:19px}
${S} .sp8-screen{left:500px;top:68px;width:690px;height:564px;--sp-light:#ffdf99}
${S} .sp8-screen .sp-glow{position:absolute!important;inset:0!important;width:100%!important;height:100%!important}
${S} .sp8-lamp{left:64px;top:426px;width:350px;height:233px;z-index:5;overflow:visible}

@media(max-width:720px){
  ${S} .slide{padding:0!important;overflow:visible}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;height:auto!important;margin:10px 14px!important;transform:none!important;padding:0!important}
  ${S} h1{font-size:54px!important;line-height:1.32!important}${S} h2{font-size:35px!important;line-height:1.34!important}
  ${S} .sp-en{position:relative!important;inset:auto!important;margin:12px 18px 0!important;font-size:15px!important}
  ${S} :is(.sp1-title,.sp2-title,.sp3-title,.sp4-title,.sp5-title,.sp6-title,.sp7-title,.sp8-title){text-align:left!important}
  ${S} :is(.sp1-sub,.sp2-sub,.sp4-sub){text-align:left!important;width:auto!important}
  ${S} .sp-screen{width:auto!important;height:330px!important;min-height:330px}
  ${S} .sp1-screen,.sp2-screen,.sp3-screen,.sp6-screen,.sp8-screen{margin:8px 12px!important}
  ${S} .sp1-title,.sp1-sub{color:${INK}!important;margin:8px 18px!important}
  ${S} .sp2-names,.sp4-labels,.sp5-labels{display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;margin:8px 14px!important}
  ${S} .sp2-name span{white-space:normal}
  ${S} .sp3-control,.sp6-control{width:auto!important;margin:8px 14px!important;padding:12px!important}
  ${S} .sp3-say{margin:8px 14px!important;padding:8px 10px!important}
  ${S} .sp3-spots{display:grid!important;grid-template-columns:repeat(3,1fr)!important;gap:6px!important;margin:8px 14px!important}
  ${S} .sp3-spots button{font-size:14px!important}
  ${S} .sp4-stage,.sp5-stage,.sp7-stage{width:100%!important;height:auto!important;margin:8px 0!important}
  ${S} .sp5-stage{min-height:360px}
  ${S} .sp7-stop{position:static!important;inset:auto!important;margin:6px!important;min-width:0!important}
  ${S} .sp7-stops{display:grid!important;grid-template-columns:1fr 1fr!important;height:auto!important;margin:4px 12px!important}
  ${S} .sp8-lamp{width:100%!important;height:auto!important;margin:8px 14px!important}
}
`;

export default {
  id,
  name: "Nang Talung Shadow",
  category: "culture",
  register: "storytelling",
  transition: "curtain",
  fonts: "https://fonts.googleapis.com/css2?family=Almendra:wght@700&family=Niramit:wght@500&family=Srisakdi:wght@400;700&display=swap",
  icons: [["lamp", "fill"]],
  routing: {
    useWhen: "เรื่องเล่าพื้นบ้าน การแสดงเงา งานวัฒนธรรม และเรื่องที่ต้องเห็นแสงกับเงาเปลี่ยนตามตำแหน่งหลอด",
    fonts: "Almendra EN · Srisakdi TH (display) · Niramit TH",
    grammar: "จอผ้าสว่างกรอบไม้ หุ่นหนังฉลุหลายร้อยช่อง ตะเกียงและไม้ค้ำ แสงกำหนดขนาดกับทิศทางของเงา ข้อความอยู่ในพื้นที่สงบ",
    avoid: "หุ่นการ์ตูนแบน สีพาสเทล เงาที่ปราศจากรายละเอียด และรายงานแบบตารางการ์ด",
  },
  css: compactCss(css),
  slides: slides.join(""),
  script: liveJs + compactJs(String.raw`
{
  const q = (t) => document.getElementById(t);
  const spotButtons = Array.from(document.querySelectorAll(".sp3-spots button"));
  let lx = 25, ld = 35;

  function scene3(announce) {
    const x = lx / 100, d = ld / 100;
    const stage = q("spStage");
    stage.style.setProperty("--dx", (96 * (x - .5)).toFixed(1) + "px");
    stage.style.setProperty("--rot", (17 * (x - .5)).toFixed(1) + "deg");
    stage.style.setProperty("--sc", (1.22 - .35 * d).toFixed(2));
    stage.style.setProperty("--soft", (6 * Math.pow(1 - d, 2)).toFixed(2) + "px");
    stage.style.setProperty("--glx", (live.mix(68, 742, x) - 405).toFixed(0) + "px");
    stage.style.setProperty("--gly", (-7 + 14 * d).toFixed(0) + "px");
    q("spX").textContent = (lx < 50 ? "ซ้าย " : "ขวา ") + Math.round(lx) + "%";
    q("spD").textContent = (ld < 50 ? "ใกล้ " : "ไกล ") + Math.round(ld) + "%";
    const scene = lx < 34 ? 0 : lx < 67 ? 1 : 2;
    const names = ["ฉากเปิด", "ฉากปะทะ", "ฉากเดินทาง"];
    const light = ld < 40 ? "เงาใหญ่และนุ่ม" : ld < 72 ? "เงาขนาดกลาง เอนตามหลอด" : "เงาเล็กและคม";
    const sentence = names[scene] + ": " + light;
    q("spSay").textContent = sentence;
    spotButtons.forEach((b, i) => b.setAttribute("aria-pressed", i === scene ? "true" : "false"));
    if (!announce && !live.still()) live.say(sentence);
  }

  const xDrag = live.drag(q("spKnobX"), {
    label: "ตำแหน่งหลอดซ้ายขวา",
    min: 0, max: 100, step: 1, value: 25,
    track: document.querySelector(".sp3-xtrack"),
    text: (v) => (v < 50 ? "ซ้าย " : "ขวา ") + v + "%",
    input: (v, quiet) => {
      lx = v;
      q("spKnobX").style.setProperty("--p", v + "%");
      scene3(quiet);
    },
  });
  const dDrag = live.drag(q("spKnobD"), {
    label: "ระยะห่างหลอดจากผ้า",
    min: 0, max: 100, step: 1, value: 35,
    axis: "y", track: document.querySelector(".sp3-ytrack"),
    text: (v) => (v < 50 ? "ใกล้ " : "ไกล ") + v + "%",
    input: (v, quiet) => {
      ld = v;
      q("spKnobD").style.setProperty("--p", (100 - v) + "%");
      scene3(quiet);
    },
  });
  const presets = [[25, 35], [50, 58], [78, 77]];
  spotButtons.forEach((button, i) => {
    button.addEventListener("click", () => {
      xDrag.set(presets[i][0], true);
      dDrag.set(presets[i][1], true);
      scene3(false);
    });
  });
  q("spKnobX").style.setProperty("--p", lx + "%");
  q("spKnobD").style.setProperty("--p", (100 - ld) + "%");
  scene3(true);

  const arm = q("spArm6");
  const knob = q("spKnob6");
  function setArm(angle, quiet) {
    arm.setAttribute("transform", "rotate(" + angle + " 34 -211)");
    const rad = angle * Math.PI / 180, sx = 34, sy = -211;
    function joint(id, px, py) {
      const dx = px - sx, dy = py - sy;
      const rx = sx + dx * Math.cos(rad) - dy * Math.sin(rad);
      const ry = sy + dx * Math.sin(rad) + dy * Math.cos(rad);
      const node = q(id);
      node.setAttribute("cx", (418 + rx * 1.21).toFixed(1));
      node.setAttribute("cy", (548 + ry * 1.21).toFixed(1));
    }
    joint("spJShoulder", 34, -211);
    joint("spJElbow", 68, -239);
    joint("spJWrist", 98, -254);
    joint("spJHip", 0, -116);
    q("spAngle").textContent = "ไหล่ " + angle + "°";
    const words = angle < -22 ? "พระเอกชี้พื้น" : angle < 15 ? "พระเอกยื่นแขนไปข้างหน้า" : "พระเอกชี้ขึ้นฟ้า";
    q("spArmSay").textContent = words;
    knob.style.setProperty("--p", ((angle + 55) / 120 * 100).toFixed(1) + "%");
    if (!quiet) live.say("มุมไหล่ " + angle + " องศา " + words);
  }
  live.drag(knob, {
    label: "มุมแขนหุ่น",
    min: -55, max: 65, step: 1, value: -18,
    track: document.querySelector(".sp6-track"),
    text: (v) => "ไหล่ " + v + "°",
    input: (v, quiet) => setArm(v, quiet),
  });
  setArm(-18, true);
}
`),
};
