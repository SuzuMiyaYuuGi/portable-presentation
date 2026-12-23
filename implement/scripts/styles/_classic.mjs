// The original 8-slide sample deck (hero · stats · chart · compare · flow · table · quote · closing)
// that every catalog style was designed around. Markup and classes match the engine sample exactly;
// only the copy changes per style, so a catalog style keeps its pre-December look.
// Strings are trusted author HTML (<br>, <span class="grad">, <span class="nobr">).

const num = ({ n, dec = 0 }) => Number(n).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
const count = (s) => `<div class="big-number" data-count="${s.n}"${s.dec ? ` data-dec="${s.dec}"` : ""}${s.sep ? ` data-sep="${s.sep}"` : ""}>${s.sep === "none" ? s.n : num(s)}</div>`;
const pad = (i) => String(i).padStart(2, "0");
const header = (mark, h, k) => `  <div class="header">
    <div class="brand"><div class="mark">${mark}</div><div class="brand-text"><strong>${h.name}</strong><span>${h.sub}</span></div></div>
    <div class="kicker"><b>${k[0]}</b> · ${k[1]}</div>
  </div>`;
const footer = (label, n) => `  <div class="footer"><span>${label}</span><span>${n}</span></div>`;
const banner = (b) => `    <div class="banner" style="margin-top:20px" data-animate>
      <div class="num">${b.num}</div>
      <div><h3>${b.h3}</h3><p>${b.p}</p></div>
    </div>`;
const cards = (list, cls = ["a1", "a2", "a3"]) => list.map((c, i) => `      <div class="card ${cls[i % 3]}" data-animate><h3>${c.h3}</h3><p>${c.p}</p></div>`).join("\n");

// One positive number per bar value ("1,860", "๔๐", "2.5"); anything else fails the build.
export function barValue(value) {
  const s = String(value).replace(/[๐-๙]/g, (d) => "๐๑๒๓๔๕๖๗๘๙".indexOf(d));
  const nums = s.match(/-?\d[\d,]*(?:\.\d+)?/g) || [];
  const v = nums.length === 1 ? Number(nums[0].replace(/,/g, "")) : NaN;
  if (!(v > 0)) throw new Error(`classicSlides: bar value "${value}" must be one positive number`);
  return v;
}

// Bar widths come from the values so a chart can never disagree with its numbers.
const barWidths = (bars) => {
  const n = bars.map((x) => barValue(x.value));
  const max = Math.max(...n);
  return bars.map((x, i) => ({ ...x, w: Math.round((n[i] / max) * 100) }));
};

export function classicSlides(c) {
  const { brand: b, hero: h, stats: s, chart: ch, compare: cp, flow: f, table: t, quote: q, closing: cl } = c;
  ch.bars = barWidths(ch.bars);
  const out = render(c, b, h, s, ch, cp, f, t, q, cl);
  // A missing field renders as "undefined"; fail the build instead of shipping it.
  if (/undefined|NaN/.test(out)) throw new Error(`classicSlides(${b.name}): missing field renders as undefined/NaN`);
  return out;
}

function render(c, b, h, s, ch, cp, f, t, q, cl) {
  return `
<section class="slide active">
${header(b.mark, b, h.kicker)}
  <div class="content hero-grid">
    <div>
      <h1 data-words>${h.h1}</h1>
      <p class="lead" data-animate>${h.lead}</p>
      <div class="tagrow" data-animate>
        ${h.tags.map((x) => `<span class="tag">${x}</span>`).join("")}
      </div>
    </div>
    <div class="grid-2" style="grid-template-columns:1fr">
${h.stats.map((x, i) => `      <div class="card ${["a2", "a1", "a3"][i]}" data-animate>${count(x)}<div class="stat-label">${x.label}</div></div>`).join("\n")}
    </div>
  </div>
${footer(c.footer, h.footerRight ?? "01")}
</section>

<section class="slide">
${header("01", s.head, s.kicker)}
  <div class="content">
    <h2 data-animate>${s.h2}</h2>
    <div class="grid-4">
${s.items.map((x, i) => `      <div class="card ${["a1", "a2", "a3", "a1"][i]}" data-animate>${count(x)}<div class="stat-label">${x.label}</div></div>`).join("\n")}
    </div>
${banner(s.banner)}
  </div>
${footer(c.footer, "02")}
</section>

<section class="slide">
${header("02", ch.head, ch.kicker)}
  <div class="content">
    <h2 data-animate>${ch.h2}</h2>
    <div class="grid-2">
      <div class="card" data-animate>
        <h3>${ch.title}</h3>
        <div class="bars">
${ch.bars.map((x) => `          <div class="bar"><label>${x.label}</label><div class="track"><div class="fill" style="--w:${x.w}%"></div></div><strong>${x.value}</strong></div>`).join("\n")}
        </div>
      </div>
      <div class="grid-2" style="grid-template-columns:1fr">
        <div class="card a1" data-animate><h3>${ch.note.h3}</h3><p>${ch.note.p}</p></div>
        <div class="card a3" data-animate>
          <h3>${ch.ringsTitle}</h3>
          <div class="rings" style="margin-top:12px">
${ch.rings.map((x, i) => `            <div><div class="ring" data-ring="${x.p}"${i ? ' style="--rc:var(--a3)"' : ""}><span><b data-count="${x.p}">${x.p}</b>%</span></div><p class="ring-label">${x.label}</p></div>`).join("\n")}
          </div>
        </div>
      </div>
    </div>
  </div>
${footer(c.footer, "03")}
</section>

<section class="slide">
${header("03", cp.head, cp.kicker)}
  <div class="content">
    <h2 data-animate>${cp.h2}</h2>
    <div class="matrix">
${[["old", cp.old], ["now", cp.now]].map(([k, x]) => `      <div class="era ${k}" data-animate>
        <h3>${x.h3}</h3>
        <ul>
${x.items.map((li) => `          <li>${li}</li>`).join("\n")}
        </ul>
      </div>`).join("\n")}
    </div>
${banner(cp.banner)}
  </div>
${footer(c.footer, "04")}
</section>

<section class="slide">
${header("04", f.head, f.kicker)}
  <div class="content">
    <h2 data-animate>${f.h2}</h2>
    <div class="flow" style="margin-top:8px">
${f.steps.map((x, i) => `      <div class="flow-step" data-animate><span class="pill">${i + 1}</span><strong>${x.t}</strong><span>${x.d}</span></div>`).join("\n")}
    </div>
    <div class="grid-3" style="margin-top:20px">
${cards(f.cards)}
    </div>
  </div>
${footer(c.footer, "05")}
</section>

<section class="slide">
${header("05", t.head, t.kicker)}
  <div class="content">
    <h2 data-animate>${t.h2}</h2>
    <table class="mini-table" data-animate>
      <thead><tr><th style="width:30%">${t.cols[0]}</th><th>${t.cols[1]}</th></tr></thead>
      <tbody>
${t.rows.map((r) => `        <tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("\n")}
      </tbody>
    </table>
${banner(t.banner)}
  </div>
${footer(c.footer, "06")}
</section>

<section class="slide">
${header("06", q.head, q.kicker)}
  <div class="content" style="align-items:flex-start">
    <div class="quote" data-words>${q.quote}</div>
    <p class="lead" data-animate style="margin-top:26px">${q.lead}</p>
  </div>
${footer(c.footer, "07")}
</section>

<section class="slide">
${header(b.mark, { name: b.name, sub: cl.sub }, cl.kicker)}
  <div class="content">
    <div class="eyebrow" data-animate>${cl.eyebrow}</div>
    <h2 data-animate>${cl.h2}</h2>
    <div class="grid-3" style="margin-top:6px">
${cards(cl.cards)}
    </div>
${banner(cl.banner)}
  </div>
${footer(c.footer, pad(8))}
</section>`;
}
