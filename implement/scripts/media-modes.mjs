// Display modes are chosen by shape, not width:
//   stage  = a landscape screen from 721px wide, or any screen from 1200px: a fixed 1280x720 canvas scaled to fit
//   phone = up to 720px. Larger portrait tablets below 1200px scroll with more columns.
// Style CSS is written with width breakpoints; modeMedia() rewrites them to the matching modes so a 1000x700 window or a
// portrait tablet never gets a half-collapsed layout clipped inside the fixed canvas.
export const STAGE = "screen and (min-width:721px) and (orientation:landscape), screen and (min-width:1200px)";
// desktop style rules also hold on paper (print lays out the same 1280x720 page)
const STAGE_STYLE = STAGE + ", print";
// Style breakpoints include compact color, artwork, and overflow fixes that
// belong on both scrolling surfaces. The engine keeps its own phone-only
// rules and the builder restores tablet grids after the theme layer.
export const PHONE = "screen and (max-width:720px)";
export const TABLET = "screen and (orientation:portrait) and (min-width:721px) and (max-width:1199px)";
export const COMPACT = PHONE + ", " + TABLET;

const PHONE_W = /\(\s*max-width\s*:\s*720px\s*\)/i;
const COMPACT_W = /\(\s*max-width\s*:\s*(?:1000|1024|1099|1100)px\s*\)/i; // compact layouts -> tablet/phone mode
const STAGE_W = /\(\s*min-width\s*:\s*(?:721|1100)px\s*\)/i; // desktop layouts -> stage mode
const SHORT_H = /\(\s*max-height\s*:\s*760px\s*\)/i; // the stage is always 720px tall

function rewriteQuery(q) {
  const stripped = (re) => q.replace(re, "").replace(/\band\s+and\b/gi, "and").replace(/^\s*(?:screen\s+)?and\s+/i, "").replace(/\s+and\s*$/i, "").trim();
  const extra = (s) => s.replace(/\bscreen\b/i, "").replace(/^\s*and\s+/i, "").replace(/\s+and\s*$/i, "").trim();
  const join = (mode, rest) => mode.split(",").map((m) => (rest && m.trim() !== "print" ? `${m.trim()} and ${rest}` : m.trim())).join(", ");
  if (/\(\s*min-width\s*:\s*721px\s*\)/i.test(q) && /\(\s*max-width\s*:\s*1099px\s*\)/i.test(q)) return TABLET;
  if (PHONE_W.test(q)) return join(COMPACT, extra(stripped(PHONE_W)));
  if (COMPACT_W.test(q)) return join(COMPACT, extra(stripped(COMPACT_W)));
  if (STAGE_W.test(q) || SHORT_H.test(q)) return join(STAGE_STYLE, extra(stripped(STAGE_W).replace(SHORT_H, "").replace(/\band\s+and\b/gi, "and").replace(/^\s*and\s+|\s+and\s*$/gi, "")));
  return q;
}

export function modeMedia(css) {
  return css.replace(/@media([^{]+)\{/g, (all, list) => {
    if (!/(?:max|min)-width|max-height/i.test(list) || /\bprint\b/i.test(list)) return all;
    const out = list.split(",").map((q) => rewriteQuery(q.trim())).join(", ");
    return `@media ${out}{`;
  });
}
