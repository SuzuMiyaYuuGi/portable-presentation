// Pop-Up Book: one handmade storybook world built from paper, cloth and real folds.
// Drawing plan (1280x720 stage, light from upper-left, cast shadows fall down-right):
// 1 COVER closed cloth book x470..1240 y60..650, blue ribbon; title on cloth, cover glint and ribbon sway.
// 2 CASTLE open spread x20..1260 y112..654, three towers x350..960 y120..570 (620x440), tabs, moat, trees, flags.
// 3 ANGLE open spread plus upright stage x520..1210 y95..648; 3 paper planes (clouds/mid/front) rotate by scaleY+skew; drag 0..180.
// 4 WHALE open spread, 460px humpback x550..1050 y150..500, belly grooves, spout, 4 wave layers x460..1240 y430..640; pull tab.
// 5 SEASONS open spread, 356px six-painted-season disc in a 460px paper cut-out frame x690..1160 y105..620; turn disc or choose one.
// 6 TREE open spread, 800x575 paper tree x310..1110 y75..650 with 60 leaves, bark, roots and five real 58x68 hinged doors.
// 7 ROUTE open spread, fold-out accordion strip x350..1230 y100..640, 4 houses, 3 vehicles, five stops and bridge over river.
// 8 CLOSE tilted green cloth book x170..720 y110..650 with long orange ribbon and five story charms x720..1230 y100..650.
// All scenes: cream ground, three depth planes, 30+ small cut-paper parts, white 3px cut edges, and slow paper-world motion.
import { shellCss, slide } from "./_shell.mjs";
import { liveJs } from "./_live.mjs";
import { deflateRawSync } from "node:zlib";

const id = "popupbook", S = `[data-style="${id}"]`, N = 8;
const BRAND = "โรงเรียนนิทานตั้งได้";
const C = {
  bg: "#fdf3df", paper: "#fff8e8", paper2: "#f5e7ce", paper3: "#ead8b9",
  re: "#e4572e", re2: "#ba3d21", re3: "#f37c55",
  bl: "#2e86ab", bl2: "#1d6483", bl3: "#70b8cd",
  ye: "#f6c445", ye2: "#d39a1d", ye3: "#ffe69a",
  gr: "#3b7a57", gr2: "#28563d", gr3: "#79aa80",
  ink: "#3a2b20", ink2: "#5b4333", white: "#fffdf6"
};
const MARK = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M4 7.2c4-1.5 8-1.1 12 1.9 4-3 8-3.4 12-1.9v18.5c-4-1.3-8-1-12 1.8-4-2.8-8-3.1-12-1.8V7.2Zm2.8 3v12.9c2.8-.4 5.7.1 7.8 1.5V10.9c-2.2-1.9-4.9-2.5-7.8-2.1v1.4Zm18.4 0c-2.7-.4-5.5.1-7.6 2v13.4c2.2-1.4 5-1.9 7.6-1.5V10.2Z"/><path fill="currentColor" d="m16 7.6-.8-3.5L18.6 6l2.1-3-.1 4.2-4.6.4Z"/></svg>`;
const s = (n, section, body) => slide({
  cls: `pb pb${n}`, mark: MARK, brand: BRAND, section,
  foot: "เรื่องและภาพสมมติสำหรับสาธิต · ข้อมูลธรรมชาติเป็นข้อเท็จจริงทั่วไป",
  n, total: N,
  back: `<canvas class="pb-scene" data-scene="${n}" aria-hidden="true"></canvas>`
}, body, n === 1);

const TAU = Math.PI * 2;
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const rnd = (i, k = 0) => {
  const v = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const mix = (a, b, k) => {
  if (typeof a === "string" && a[0] === "#" && typeof b === "string" && b[0] === "#") {
    const x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16);
    const r = Math.round(((x >> 16) & 255) * (1 - k) + ((y >> 16) & 255) * k);
    const g = Math.round(((x >> 8) & 255) * (1 - k) + ((y >> 8) & 255) * k);
    const bl = Math.round((x & 255) * (1 - k) + (y & 255) * k);
    return "#" + ((1 << 24) | (r << 16) | (g << 8) | bl).toString(16).slice(1);
  }
  return a + (b - a) * k;
};
const rad = d => d * Math.PI / 180;
function poly(c, pts, fill, stroke = null, lw = 1.2, close = true) {
  if (!pts.length) return;
  c.beginPath(); c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  if (close) c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.lineJoin = "round"; c.lineCap = "round"; c.stroke(); }
}
function cut(c, pts, fill, edge = 3.6) {
  poly(c, pts, C.white, C.white, edge * 2);
  poly(c, pts, fill, "rgba(58,43,32,.62)", 1.15);
}
function soft(c, x, y, rx, ry, rot = 0, a = .18) {
  if (rx <= 0 || ry <= 0) return;
  c.save(); c.translate(x, y); c.rotate(rot); c.scale(rx, ry);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, `rgba(58,43,32,${a})`);
  g.addColorStop(.55, `rgba(58,43,32,${a * .48})`);
  g.addColorStop(1, "rgba(58,43,32,0)");
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, TAU); c.fill(); c.restore();
}
function cast(c, pts, dx = 32, dy = 16, a = .14) {
  poly(c, pts.map(p => [p[0] + dx * .55, p[1] + dy * .55]), `rgba(58,43,32,${a * .55})`);
  poly(c, pts.map(p => [p[0] + dx, p[1] + dy]), `rgba(58,43,32,${a})`);
}
function rr(c, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function stem(c, x1, y1, x2, y2, x3, y3, col, lw = 1.5, dash = null) {
  c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = "round"; if (dash) c.setLineDash(dash);
  c.beginPath(); c.moveTo(x1, y1); c.quadraticCurveTo(x2, y2, x3, y3); c.stroke(); c.restore();
}
function leaf(c, x, y, len, wid, ang, fill, t = 0) {
  c.save(); c.translate(x, y); c.rotate(ang + Math.sin(t * .8 + x * .01) * .025);
  c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(len * .46, -wid, len, 0);
  c.quadraticCurveTo(len * .5, wid * .78, 0, 0); c.closePath();
  c.fillStyle = C.white; c.fill(); c.strokeStyle = C.white; c.lineWidth = 4; c.stroke();
  c.fillStyle = fill; c.fill(); c.strokeStyle = "rgba(58,43,32,.5)"; c.lineWidth = .9; c.stroke();
  c.beginPath(); c.moveTo(2, 0); c.lineTo(len * .78, 0); c.strokeStyle = "rgba(255,253,246,.45)"; c.lineWidth = .8; c.stroke();
  c.restore();
}
function cloud(c, x, y, s, t = 0, fill = C.white) {
  const pts = [];
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * TAU, r = i % 2 ? s * .48 : s * .62;
    pts.push([x + Math.cos(a) * r * 1.25 + Math.sin(t * .45 + i) * 2, y + Math.sin(a) * r * .54]);
  }
  cut(c, pts, fill, 2.8);
  c.save(); c.fillStyle = "rgba(46,134,171,.10)"; c.beginPath(); c.ellipse(x - s * .1, y + s * .1, s * .58, s * .2, 0, 0, TAU); c.fill(); c.restore();
}
function drawTable(c, t) {
  const g = c.createLinearGradient(0, 0, 1280, 720);
  g.addColorStop(0, "#fffaf0"); g.addColorStop(.48, C.bg); g.addColorStop(1, "#f2e2c7");
  c.fillStyle = g; c.fillRect(0, 0, 1280, 720);
  const light = c.createRadialGradient(110, 30, 10, 110, 30, 920);
  light.addColorStop(0, "rgba(255,255,250,.60)"); light.addColorStop(.42, "rgba(255,249,236,.16)"); light.addColorStop(1, "rgba(255,249,236,0)");
  c.fillStyle = light; c.fillRect(0, 0, 1280, 720);
  c.save(); c.lineCap = "round";
  for (let i = 0; i < 24; i++) {
    const y = 38 + i * 29 + rnd(i, 2) * 13, amp = 1.5 + rnd(i, 5) * 3;
    c.strokeStyle = `rgba(117,85,56,${.024 + rnd(i, 7) * .026})`; c.lineWidth = .8 + rnd(i, 3) * 1.1;
    c.beginPath(); c.moveTo(-40, y);
    for (let x = 0; x <= 1320; x += 120) c.quadraticCurveTo(x + 60, y + Math.sin(x * .011 + i + t * .02) * amp, x + 120, y + Math.cos(x * .008 + i) * amp * .35);
    c.stroke();
  }
  c.restore();
  soft(c, 1165, 610, 190, 75, -.2, .08);
}
function openBook(c, t, shade = 0) {
  // The spread is projected from a flat book plane seen at 35 degrees above the table.
  const VIEW_PITCH = 35, depth = 780;
  const yF = 150, yN = yF + depth * Math.sin(VIEW_PITCH * Math.PI / 180);
  const xM = 640, farHalf = 468, nearHalf = 600;
  const L = [[xM - farHalf, yF], [xM, yF], [xM, yN], [xM - nearHalf, yN]];
  const R = [[xM, yF], [xM + farHalf, yF], [xM + nearHalf, yN], [xM, yN]];
  const cover = [[xM - farHalf - 46, yF - 24], [xM + farHalf + 46, yF - 24], [xM + nearHalf + 32, yN + 31], [xM - nearHalf - 32, yN + 31]];
  soft(c, 660, yN + 22, 600, 49, .01, .18);
  cast(c, cover, 10, 14, .11);
  poly(c, cover, C.white, C.white, 7);
  const cg = c.createLinearGradient(30, yF - 30, 1240, yN + 34);
  cg.addColorStop(0, C.re3); cg.addColorStop(.48, C.re); cg.addColorStop(1, C.re2);
  poly(c, cover, cg, "rgba(58,43,32,.55)", 1.4);
  c.save(); c.beginPath(); c.moveTo(...cover[0]); for (let i = 1; i < cover.length; i++) c.lineTo(...cover[i]); c.closePath(); c.clip();
  for (let i = 0; i < 52; i++) {
    const x = 30 + rnd(i, 9) * 1220, y = yN - 28 + rnd(i, 8) * 48;
    c.strokeStyle = `rgba(255,236,200,${.05 + rnd(i, 4) * .055})`; c.lineWidth = .8;
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + 18 + rnd(i, 2) * 25, y - 5); c.stroke();
  }
  for (let i = 0; i < 9; i++) {
    c.strokeStyle = "rgba(58,43,32,.18)"; c.lineWidth = 1.1;
    c.beginPath(); c.moveTo(38 + i * 13, yN - 92 + i * 10); c.lineTo(96 + i * 13, yN - 74 + i * 10); c.stroke();
  }
  c.restore();
  [[20,yN+20,1],[1260,yN+20,-1],[136,yF-10,1],[1144,yF-10,-1]].forEach(([x, y, d], i) => {
    const pts = i < 2 ? [[x,y],[x+36*d,y-5],[x+30*d,y-42],[x+9*d,y-34]] : [[x,y],[x+28*d,y+12],[x+10*d,y+34],[x-8*d,y+12]];
    poly(c, pts, C.ye, "rgba(58,43,32,.55)", 1);
  });
  for (let k = 5; k >= 0; k--) {
    const off = k * 4.4;
    poly(c, L.map(p => [p[0], p[1] + off]), k % 2 ? "#e3ceaa" : C.paper2, "rgba(58,43,32,.3)", .9);
    poly(c, R.map(p => [p[0], p[1] + off]), k % 2 ? "#e3ceaa" : C.paper2, "rgba(58,43,32,.3)", .9);
  }
  const lg = c.createLinearGradient(40, yF, 640, yN); lg.addColorStop(0, "#fffaf0"); lg.addColorStop(.55, C.paper); lg.addColorStop(1, "#f5e7cf");
  const rg = c.createLinearGradient(640, yF, 1240, yN); rg.addColorStop(0, "#fffaf0"); rg.addColorStop(.55, C.paper); rg.addColorStop(1, "#f6e8d0");
  poly(c, L, lg, null); poly(c, R, rg, null);
  c.save(); c.beginPath(); c.moveTo(...L[0]); for (let i = 1; i < 4; i++) c.lineTo(...L[i]); c.closePath(); c.moveTo(...R[0]); for (let i = 1; i < 4; i++) c.lineTo(...R[i]); c.closePath(); c.clip();
  for (let i = 0; i < 34; i++) {
    const side = i % 2, x = side ? 690 + rnd(i, 2) * 470 : 80 + rnd(i, 2) * 500, y = yF + 38 + rnd(i, 3) * (yN - yF - 62);
    c.strokeStyle = `rgba(103,76,49,${.045 + rnd(i, 4) * .04})`; c.lineWidth = .8;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 8, y - 1.5, x + 18 + rnd(i, 6) * 20, y); c.stroke();
  }
  c.restore();
  poly(c, L, null, "rgba(58,43,32,.33)", 1.4); poly(c, R, null, "rgba(58,43,32,.33)", 1.4);
  stem(c, L[0][0] + 8, yF + 16, xM - 290, (yF + yN) / 2, L[3][0] + 9, yN - 16, "rgba(255,253,246,.72)", 1.5);
  stem(c, R[1][0] - 8, yF + 16, xM + 290, (yF + yN) / 2, R[2][0] - 9, yN - 16, "rgba(255,253,246,.72)", 1.5);
  const gut = c.createLinearGradient(570, 0, 710, 0);
  gut.addColorStop(0, "rgba(58,43,32,0)"); gut.addColorStop(.43, `rgba(58,43,32,${.11 + shade * .04})`); gut.addColorStop(.5, "rgba(58,43,32,.29)"); gut.addColorStop(.57, `rgba(58,43,32,${.11 + shade * .04})`); gut.addColorStop(1, "rgba(58,43,32,0)");
  c.fillStyle = gut; c.fillRect(565, yF, 150, yN - yF);
  stem(c, 640, yF + 2, 639, (yF + yN) / 2, 640, yN - 3, "rgba(58,43,32,.46)", 2.1);
  stem(c, 646, yF + 12, 645, (yF + yN) / 2, 645, yN - 8, "rgba(255,253,246,.8)", 1.2);
  for (let i = 0; i < 7; i++) {
    const y = yF + 68 + i * 55;
    stem(c, 626, y, 634, y + 7, 646, y + 1, "rgba(58,43,32,.34)", 1.1);
    stem(c, 646, y + 1, 654, y + 7, 663, y, "rgba(58,43,32,.22)", 1.1);
  }
  stem(c, 205, yF + 92, 410, yF + 86, 604, yF + 83, "rgba(46,134,171,.17)", 1.2, [3, 8]);
  stem(c, 676, yF + 83, 870, yF + 86, 1075, yF + 92, "rgba(59,122,87,.18)", 1.2, [3, 8]);
}

function closedBook(c, o) {
  const { x, y, w, h, rot, col = C.re, col2 = C.re2, accent = C.ye, t = 0 } = o;
  c.save(); c.translate(x, y); c.rotate(rot);
  soft(c, w * .08, h * .5 + 34, w * .54, 42, .02, .20);
  for (let k = 5; k >= 0; k--) {
    rr(c, -w / 2 + 14 + k * 3.4, -h / 2 + 12 + k * 3.2, w + 8, h + 10, 18);
    c.fillStyle = k % 2 ? "#dfc8a0" : C.paper2; c.fill(); c.strokeStyle = "rgba(58,43,32,.34)"; c.lineWidth = 1; c.stroke();
  }
  rr(c, -w / 2, -h / 2, w, h, 18);
  c.fillStyle = C.white; c.fill(); c.strokeStyle = C.white; c.lineWidth = 8; c.stroke();
  const g = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
  g.addColorStop(0, mix(col, C.white, .10)); g.addColorStop(.48, col); g.addColorStop(1, col2);
  rr(c, -w / 2, -h / 2, w, h, 18); c.fillStyle = g; c.fill(); c.strokeStyle = "rgba(58,43,32,.62)"; c.lineWidth = 1.4; c.stroke();
  c.save(); rr(c, -w / 2, -h / 2, w, h, 18); c.clip();
  for (let i = 0; i < 72; i++) {
    const yy = -h / 2 + (i * 29) % h, xx = -w / 2 + rnd(i, 12) * w;
    c.strokeStyle = `rgba(255,244,218,${.035 + rnd(i, 9) * .045})`; c.lineWidth = .75;
    c.beginPath(); c.moveTo(xx, yy); c.lineTo(xx + 16 + rnd(i, 4) * 26, yy - 2); c.stroke();
  }
  const sp = c.createLinearGradient(-w / 2, 0, -w / 2 + 68, 0);
  sp.addColorStop(0, "rgba(58,43,32,.27)"); sp.addColorStop(.72, "rgba(58,43,32,.06)"); sp.addColorStop(1, "rgba(58,43,32,0)");
  c.fillStyle = sp; c.fillRect(-w / 2, -h / 2, 74, h);
  c.restore();
  c.save(); c.strokeStyle = "rgba(58,43,32,.42)"; c.lineWidth = 3; rr(c, -w / 2 + 10, -h / 2 + 10, w - 20, h - 20, 14); c.stroke();
  c.strokeStyle = accent; c.lineWidth = 2.4; rr(c, -w / 2 + 27, -h / 2 + 27, w - 54, h - 54, 9); c.stroke(); c.restore();
  for (let i = 0; i < 5; i++) {
    const yy = -h / 2 + 74 + i * (h - 148) / 4;
    stem(c, -w / 2, yy, -w / 2 + 26, yy - 6, -w / 2 + 44, yy, "rgba(58,43,32,.34)", 2);
    stem(c, -w / 2, yy + 9, -w / 2 + 28, yy + 3, -w / 2 + 48, yy + 9, "rgba(58,43,32,.24)", 1.2);
  }
  // cloth corner caps
  [[-w / 2,-h / 2,1,1],[w / 2,-h / 2,-1,1],[-w / 2,h / 2,1,-1],[w / 2,h / 2,-1,-1]].forEach(([cx,cy,sx,sy]) => {
    poly(c, [[cx,cy],[cx+48*sx,cy],[cx,cy+48*sy]], accent, "rgba(58,43,32,.52)", 1);
    poly(c, [[cx+9*sx,cy+9*sy],[cx+31*sx,cy+9*sy],[cx+9*sx,cy+31*sy]], "rgba(255,248,226,.42)");
  });
  for (let i = 0; i < 6; i++) {
    const sx = -w / 2 + 84 + i * (w - 168) / 5;
    for (const sy of [-h / 2 + 14, h / 2 - 14]) {
      c.fillStyle = "rgba(58,43,32,.28)"; c.beginPath(); c.arc(sx, sy + 2, 5, 0, TAU); c.fill();
      c.fillStyle = accent; c.beginPath(); c.arc(sx, sy, 4, 0, TAU); c.fill(); c.strokeStyle = "rgba(255,250,232,.52)"; c.lineWidth = 1; c.stroke();
    }
  }
  const gl = c.createLinearGradient(-w / 2, -h / 2, w / 2, h / 4);
  gl.addColorStop(0, "rgba(255,255,246,.21)"); gl.addColorStop(.25, "rgba(255,255,246,.04)"); gl.addColorStop(.55, "rgba(58,43,32,.04)"); gl.addColorStop(1, "rgba(58,43,32,.10)");
  rr(c, -w / 2, -h / 2, w, h, 18); c.fillStyle = gl; c.fill();
  stem(c, -w / 2 + 76, -h / 2 + 34, 0, -h / 2 + 17, w / 2 - 40, -h / 2 + 32, "rgba(255,250,236,.38)", 2.4);
  if (o.ribbon) {
    const rx = w * .33, ry = h / 2 - 4;
    soft(c, rx + 18, ry + 53, 66, 20, .12, .16);
    cut(c, [[rx-12,ry],[rx+15,ry],[rx+22,ry+38],[rx+46,ry+61],[rx+21,ry+66],[rx-5,ry+46]], C.bl); 
    stem(c, rx+2, ry+5, rx+13, ry+29, rx+30, ry+51, C.ye, 4);
    stem(c, rx+5, ry+5, rx+16, ry+29, rx+34, ry+51, "rgba(58,43,32,.35)", 1);
  }
  c.restore();
}

function tower(c, o) {
  const { x, base, top, w, fill, side, roof, flag, num, t, i } = o;
  const topW = w * .72, xl = x - topW / 2, xr = x + topW / 2, bl = x - w / 2, br = x + w / 2;
  const body = [[bl,base],[xl,top+30],[xr,top+30],[br,base]];
  cast(c, body, 38, 16, .15);
  // base tabs give the paper a standing foot on the page
  cut(c, [[x-w*.44,base+12],[x-6,base-14],[x+12,base],[x-w*.18,base+12]], mix(fill, C.white, .42), 2.7);
  cut(c, [[x+w*.44,base+12],[x+6,base-14],[x-8,base],[x+w*.20,base+12]], mix(side, C.white, .34), 2.7);
  // shadowed side plane
  cut(c, [[xr-1,top+30],[br,base],[br-19,base-2],[xr-19,top+35]], side, 2.8);
  cut(c, body, fill, 3.3);
  // subtle front shading
  poly(c, [[xl+8,top+36],[xr-12,top+36],[br-18,base-4],[bl+15,base-4]], "rgba(255,253,246,.10)");
  stem(c, xl + 10, top + 42, xl + 17, base - 8, bl + 18, base - 5, "rgba(58,43,32,.23)", 1.2);
  // battlements
  const merl = 5, mw = (xr - xl) / (merl * 2 - 1);
  for (let j = 0; j < merl; j++) {
    const mx = xl + j * mw * 2;
    cut(c, [[mx,top+35],[mx,top],[mx+mw,top],[mx+mw,top+35]], j % 2 ? mix(fill, C.white, .08) : fill, 2.4);
    poly(c, [[mx+mw,top],[mx+mw+9,top+4],[mx+mw+9,top+38],[mx+mw,top+35]], side);
  }
  poly(c, [[xl,top+36],[xr,top+36],[xr+13,top+44],[xl+12,top+44]], side, "rgba(58,43,32,.5)", 1);
  // roof wedge peeking behind the battlements
  cut(c, [[x, top-30],[xr-9,top+9],[xr+15,top+18],[x-3,top-5]], roof, 2.8);
  cut(c, [[x, top-30],[x-6,top+15],[xl-5,top+15]], mix(roof, C.re2, .28), 2.5);
  // windows
  for (let j = 0; j < 2; j++) {
    const wy = top + 72 + j * 67, ww = 16, wh = 27;
    c.save(); c.beginPath(); c.moveTo(x-ww/2, wy+wh); c.lineTo(x-ww/2, wy+9); c.quadraticCurveTo(x, wy-3, x+ww/2, wy+9); c.lineTo(x+ww/2, wy+wh); c.closePath();
    c.fillStyle = "rgba(58,43,32,.2)"; c.strokeStyle = C.white; c.lineWidth = 4; c.stroke(); c.fillStyle = C.ye3; c.fill(); c.strokeStyle = C.ink; c.lineWidth = 1.2; c.stroke();
    c.beginPath(); c.moveTo(x, wy+1); c.lineTo(x, wy+wh); c.strokeStyle = "rgba(58,43,32,.56)"; c.lineWidth = 1; c.stroke(); c.restore();
  }
  // flag and pole
  c.save(); c.strokeStyle = C.ink; c.lineWidth = 2.3; c.beginPath(); c.moveTo(x, top-71); c.lineTo(x, top-20); c.stroke();
  const fy = top - 67, wav = Math.sin(t * 2.2 + i) * 4;
  cut(c, [[x+1,fy],[x+51,fy+4+wav],[x+39,fy+21-wav*.3],[x+51,fy+38],[x+1,fy+33]], flag, 2.3);
  c.save(); c.fillStyle = C.white; c.font = "700 17px Itim, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(num), x + 23, fy + 19); c.restore(); c.restore();
}

function littleTree(c, x, y, s, t, i, tint = 0) {
  const trunk = [[x-7*s,y],[x-4*s,y-74*s],[x+5*s,y-74*s],[x+9*s,y]];
  cast(c, trunk, 20*s, 10*s, .14);
  cut(c, trunk, C.ink2, 2.5);
  const gs = [C.gr2, C.gr, C.gr3, tint ? C.ye2 : C.gr3];
  for (let j = 0; j < 7; j++) {
    const a = -Math.PI/2 + (j - 3) * .43, cx = x + Math.cos(a) * 32*s, cy = y - 102*s + Math.sin(a) * 24*s;
    leaf(c, cx, cy, 48*s, 14*s, a + (j%2 ? .2 : -.15), gs[j % gs.length], t + i);
  }
  cut(c, [[x-16*s,y-70*s],[x,y-137*s],[x+18*s,y-70*s]], gs[2], 2.4);
  cut(c, [[x-25*s,y-80*s],[x-7*s,y-120*s],[x-27*s,y-114*s]], gs[1], 2.3);
}

function drawCastle(c, t) {
  openBook(c, t, .15);
  c.save(); c.translate(225, 8); c.scale(.94, .94);
  // far depth: hills, sun and hanging clouds on wires
  const back = [[330,520],[410,348],[520,305],[640,360],[760,292],[886,348],[962,520]];
  cast(c, back, 30, 15, .12);
  cut(c, back, C.bl3, 3.2);
  cut(c, [[350,520],[470,392],[585,338],[690,410],[795,360],[920,520]], C.gr3, 3.4);
  cut(c, [[395,520],[500,426],[604,374],[712,444],[824,388],[900,520]], C.gr, 3);
  // sun as folded rosette
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * TAU + Math.sin(t * .2) * .02;
    poly(c, [[885 + Math.cos(a) * 28, 170 + Math.sin(a) * 28], [885 + Math.cos(a + .21) * 71, 170 + Math.sin(a + .21) * 71], [885 + Math.cos(a + .42) * 28, 170 + Math.sin(a + .42) * 28]], i % 2 ? C.ye2 : C.ye, "rgba(58,43,32,.35)", 1);
  }
  cut(c, Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU; return [885 + Math.cos(a) * 31, 170 + Math.sin(a) * 31]; }), C.ye, 2.7);
  // wires and clouds
  for (let i = 0; i < 3; i++) {
    const x = [420, 595, 785][i], y = [194, 144, 222][i], sway = Math.sin(t * .55 + i) * 9;
    stem(c, x, 118 + i * 22, x + sway * .35, y - 38, x + sway, y, "rgba(58,43,32,.5)", 1.1);
    cloud(c, x + sway, y, 35 - i * 3, t + i, i === 1 ? C.paper : C.white);
  }
  // back castle and side towers
  tower(c, { x: 640, base: 548, top: 172, w: 122, fill: mix(C.bl, C.white, .16), side: C.bl2, roof: C.re, flag: C.re, num: 1, t, i: 0 });
  tower(c, { x: 470, base: 548, top: 260, w: 104, fill: mix(C.ye, C.white, .20), side: C.ye2, roof: C.bl, flag: C.bl, num: 2, t, i: 1 });
  tower(c, { x: 810, base: 548, top: 230, w: 108, fill: mix(C.gr3, C.white, .16), side: C.gr2, roof: C.re, flag: C.ye, num: 3, t, i: 2 });
  // curtain wall across the front of tower feet
  const wall = [[404,548],[462,486],[818,486],[876,548]];
  cast(c, wall, 28, 14, .14);
  cut(c, wall, mix(C.paper, C.bl3, .22), 3.4);
  for (let i = 0; i < 9; i++) {
    const mx = 452 + i * 43;
    cut(c, [[mx,487],[mx,455],[mx+22,455],[mx+22,487]], i % 2 ? C.paper : C.paper2, 2.3);
    if (i % 2 === 0) { c.fillStyle = C.bl2; c.fillRect(mx + 4, 464, 5, 14); }
  }
  for (let i = 0; i < 7; i++) {
    const wx = 480 + i * 56, wy = 508;
    c.fillStyle = "rgba(58,43,32,.22)"; c.fillRect(wx - 2, wy - 2, 18, 25); c.strokeStyle = C.white; c.lineWidth = 2; c.strokeRect(wx, wy, 14, 21); c.fillStyle = C.ye3; c.fillRect(wx, wy, 14, 21); c.strokeStyle = C.ink; c.lineWidth = .9; c.strokeRect(wx, wy, 14, 21);
  }
  // gatehouse and gate
  cut(c, [[582,552],[585,478],[640,444],[695,478],[698,552]], C.re, 3.2);
  c.save(); c.beginPath(); c.moveTo(612,552); c.lineTo(612,501); c.quadraticCurveTo(640,472,668,501); c.lineTo(668,552); c.closePath();
  c.fillStyle = C.bl2; c.fill(); c.strokeStyle = C.white; c.lineWidth = 5; c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 1.4; c.stroke(); c.restore();
  for (let i = 0; i < 5; i++) { c.strokeStyle = "rgba(255,253,246,.34)"; c.lineWidth = 1.2; c.beginPath(); c.moveTo(612, 513 + i * 8); c.lineTo(668, 513 + i * 8); c.stroke(); }
  // moat in three paper layers
  for (let l = 0; l < 3; l++) {
    const baseY = 546 + l * 13, col = [C.bl2, C.bl, C.bl3][l], pts = [[320,baseY]];
    for (let i = 0; i <= 14; i++) { const x = 320 + i * 46; pts.push([x, baseY + Math.sin(i * 1.45 + t * (.8 + l * .2)) * (3.5 + l) - i * .3]); }
    pts.push([970,baseY+52],[320,baseY+52]);
    cast(c, pts, 12 + l * 5, 10 + l * 3, .1);
    cut(c, pts, col, 2.8);
    if (l === 2) {
      for (let i = 0; i < 11; i++) {
        const x = 358 + i * 53;
        cut(c, Array.from({ length: 7 }, (_, j) => { const a = Math.PI + j / 6 * Math.PI; return [x + Math.cos(a) * 20, baseY + 20 + Math.sin(a) * 11]; }).concat([[x+20,baseY+24],[x-20,baseY+24]]), C.white, 1.8);
      }
    }
  }
  // bridge with arch and rails
  cast(c, [[568,556],[578,519],[702,519],[712,556]], 20, 14, .14);
  cut(c, [[558,558],[583,514],[697,514],[722,558]], C.paper2, 2.8);
  cut(c, [[574,557],[591,528],[689,528],[706,557]], C.re, 2.2);
  c.save(); c.beginPath(); c.moveTo(603,557); c.lineTo(603,544); c.quadraticCurveTo(640,524,677,544); c.lineTo(677,557); c.closePath(); c.fillStyle = C.bl; c.fill(); c.strokeStyle = C.white; c.lineWidth = 3; c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 1; c.stroke(); c.restore();
  stem(c, 580, 522, 640, 510, 700, 522, C.ye, 4);
  for (let i = 0; i < 5; i++) { const x = 590 + i * 25; c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.moveTo(x, 515); c.lineTo(x, 534); c.stroke(); }
  // near trees and folded foreground grass
  littleTree(c, 352, 584, 1.02, t, 1);
  littleTree(c, 924, 586, 1.10, t, 2, 1);
  for (let i = 0; i < 11; i++) {
    const x = 342 + i * 56, y = 590 + (i % 3) * 5;
    leaf(c, x, y, 28 + (i % 4) * 6, 8, -1.0 + (i % 3) * .45, i % 3 ? C.gr : C.gr3, t + i);
  }
  // three tiny paper birds in flight
  for (let i = 0; i < 3; i++) {
    const bx = 465 + i * 105 + Math.sin(t * .45 + i) * 12, by = 238 + i * 27 + Math.sin(t * 1.1 + i) * 8;
    cut(c, [[bx-13,by+3],[bx,by-7],[bx+13,by+3],[bx,by-1]], C.white, 1.7);
    stem(c, bx - 12, by + 3, bx, by - 4, bx + 12, by + 3, "rgba(58,43,32,.52)", 1.2);
  }
  c.restore();
}

function cutPath(c, build, fill, edge = 3.5, stroke = "rgba(58,43,32,.62)", lw = 1.15) {
  c.save(); c.beginPath(); build(c); c.closePath();
  c.strokeStyle = C.white; c.lineWidth = edge * 2; c.lineJoin = "round"; c.stroke();
  c.fillStyle = fill; c.fill();
  c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); c.restore();
}

function drawAngle(c, t, angle) {
  openBook(c, t, .10);
  const a = rad(clamp(angle, 0, 180));
  const up = .16 + .84 * Math.pow(Math.max(0, Math.sin(a)), .82);
  const lean = Math.cos(a) * 62 * up;
  const bx = 884, by = 558, H = 430;
  const P = (x, y) => [bx + x + lean * (y / H), by - y * up];
  const Q = pts => pts.map(p => P(p[0], p[1]));
  const popCut = (pts, fill, edge = 3.2) => cut(c, Q(pts), fill, edge);
  const PS = (x, y) => [bx + x, by - y * .55];
  const sheetCut = (pts, fill, edge = 3.2) => cut(c, pts.map(p => PS(p[0], p[1])), fill, edge);
  // a soft contact shadow anchors the whole folded stage to the right page
  soft(c, bx + 16, by + 19, 270 + 60 * (1 - up), 32 + 6 * up, -.02, .17);
  // the flat base sheet stays on the page at every angle and never reaches the text column
  sheetCut([[-300,-24],[300,-24],[274,28],[-274,28]], C.paper2, 3.6);
  sheetCut([[-286,-16],[286,-16],[263,18],[-263,18]], "rgba(46,134,171,.10)", 1.8);
  // back plane: sky panel, fold grid and three clouds held by visible wires
  const back = [[-296,0],[296,0],[252,390],[-252,390]];
  const bg = c.createLinearGradient(...P(-260, 390), ...P(260, 0));
  bg.addColorStop(0, mix(C.bl3, C.white, .64)); bg.addColorStop(1, mix(C.bl3, C.white, .88));
  const backScreen = Q(back);
  cast(c, backScreen, 24 * up, 15, .12);
  popCut(back, bg, 3.4);
  for (let i = 0; i < 5; i++) {
    const x = -190 + i * 95;
    stem(c, ...P(x, 390), ...P(x + 6, 190), ...P(x, 0), "rgba(58,43,32,.17)", 1.1, [4, 7]);
  }
  for (let i = 0; i < 3; i++) {
    const lx = [-184, -4, 154][i], ly = [293 + Math.sin(t * .8 + i) * 5, 330 + Math.sin(t * .7 + i) * 4, 272]; 
    const anchor = P(lx, 0), tip = P(lx + Math.sin(t * .7 + i) * 8, ly);
    stem(c, anchor[0], anchor[1], mix(anchor[0], tip[0], .5), mix(anchor[1], tip[1], .5) + 14 * (1 - up), tip[0], tip[1], "rgba(58,43,32,.52)", 1.15);
    c.save(); c.translate(tip[0], tip[1]); c.scale(.86 + up * .14, .18 + up * .82); cloud(c, 0, 0, 35 - i * 3, t + i, i === 1 ? C.paper : C.white); c.restore();
  }
  // paper struts at the two outside folds show how the spread stands up
  cut(c, Q([[-272,0],[-220,0],[-252,160]]), C.paper, 2.8);
  cut(c, Q([[272,0],[220,0],[252,160]]), C.paper2, 2.8);
  stem(c, ...P(-252, 0), ...P(-238, 82), ...P(-252, 160), "rgba(58,43,32,.28)", 1.1);
  stem(c, ...P(252, 0), ...P(238, 82), ...P(252, 160), "rgba(58,43,32,.28)", 1.1);
  // middle plane: rolling hills and a small town silhouette
  const hills = [[-288,0],[-235,0],[-190,132],[-112,190],[-30,132],[55,186],[138,154],[216,222],[288,0]];
  cast(c, Q(hills), 28 * up, 15, .14);
  popCut(hills, C.gr3, 3.2);
  popCut([[-288,0],[-216,0],[-152,98],[-54,150],[45,96],[146,134],[280,0]], C.gr, 3);
  for (let i = 0; i < 3; i++) {
    const hx = [-170, 5, 164][i], h = [120, 166, 132][i], hw = 40 - i * 2;
    popCut([[hx-hw/2,0],[hx-hw/2,h],[hx,h+42],[hx+hw/2,h],[hx+hw/2,0]], i === 1 ? mix(C.ye, C.white, .25) : mix(C.paper, C.bl3, .16), 2.4);
    popCut([[hx-17,0],[hx-17,45],[hx,62],[hx+17,45],[hx+17,0]], C.re2, 2);
    popCut([[hx-7,-17],[hx+7,-17],[hx+7,55],[hx-7,55]], C.ye, 1.8);
    // a tree beside each little roof
    const tx = hx + (i === 0 ? -42 : 48), ty = P(tx, 0);
    stem(c, ty[0], ty[1], ty[0] + 2, ty[1] - 48 * up, ty[0] - 1, ty[1] - 74 * up, C.ink2, 5 * Math.max(.35, up));
    c.save(); c.translate(ty[0], ty[1] - 76 * up); c.scale(1, .25 + .75 * up); leaf(c, -8, 0, 48, 15, -.65, C.gr2, t + i); leaf(c, 1, -2, 50, 16, -1.15, C.gr, t + i); leaf(c, 8, 0, 44, 14, -1.75, C.gr3, t + i); c.restore();
  }
  // front plane: the gatehouse, two near trees and folded anchor tabs
  popCut([[-272,12],[-218,12],[-242,-32],[-16,0]], mix(C.paper, C.re3, .24), 2.8);
  popCut([[272,12],[218,12],[242,-32],[16,0]], mix(C.paper, C.re3, .24), 2.8);
  popCut([[-58,0],[-47,129],[0,168],[47,129],[58,0]], C.re, 3.4);
  popCut([[-46,15],[-35,112],[0,144],[35,112],[46,15],[0,28]], mix(C.re, C.white, .12), 2.2);
  popCut([[-20,0],[-20,64],[0,82],[20,64],[20,0]], C.bl2, 2.2);
  c.save(); c.beginPath(); c.moveTo(...P(0,72)); c.lineTo(...P(-11,58)); c.lineTo(...P(0,47)); c.lineTo(...P(11,58)); c.closePath(); c.fillStyle = C.ye3; c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.5; c.stroke(); c.restore();
  for (let i = 0; i < 2; i++) {
    const lx = [-192, 194][i], q = P(lx, 0);
    stem(c, q[0], q[1], q[0] + 3, q[1] - 55 * up, q[0], q[1] - 86 * up, C.ink2, 6 * Math.max(.36, up));
    c.save(); c.translate(q[0], q[1] - 90 * up); c.scale(1, .27 + .73 * up);
    leaf(c, -10, 3, 54, 17, -.68, C.gr2, t + i); leaf(c, 2, 0, 58, 18, -1.15, C.gr, t + i); leaf(c, 10, 2, 50, 16, -1.72, C.gr3, t + i); c.restore();
  }
  // hinge crease, crease glint and tiny lift tabs
  stem(c, ...P(-286, 0), ...P(0, 9 + Math.sin(t) * 2), ...P(286, 0), "rgba(58,43,32,.62)", 2.4);
  stem(c, ...P(-254, 7), ...P(0, 15), ...P(254, 7), "rgba(255,253,246,.8)", 1.2);
  for (let i = 0; i < 7; i++) {
    const q = P(-240 + i * 80, i % 2 ? 4 : 9);
    c.fillStyle = i % 2 ? C.ye : C.re; c.beginPath(); c.arc(q[0], q[1], 4.2, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 1.5; c.stroke();
  }
  // three birds react to the angle while the clouds float on their wires
  if (up > .2) {
    for (let i = 0; i < 3; i++) {
      const b = P(80 + i * 48, 320 - i * 26 + Math.sin(t * 1.2 + i) * 6);
      const s = .55 + up * .5;
      cut(c, [[b[0]-14*s,b[1]+2*s],[b[0],b[1]-8*s],[b[0]+14*s,b[1]+2*s],[b[0],b[1]-2*s]], C.white, 1.6);
    }
  }
}

function waterBand(c, x0, x1, y, col, amp, phase, t, edge = 2.8) {
  const pts = [[x0, 656], [x0, y]];
  for (let i = 0; i <= 18; i++) {
    const x = x0 + i * (x1 - x0) / 18;
    pts.push([x, y + Math.sin(i * .92 + phase + t * .95) * amp]);
  }
  pts.push([x1, 656]);
  cast(c, pts, 22, 12, .10);
  cut(c, pts, col, edge);
  // scalloped foam curls along the top edge
  for (let i = 1; i < 16; i++) {
    const x = x0 + i * (x1 - x0) / 16, yy = y + Math.sin(i * 1.11 + phase + t * .95) * amp - 2;
    c.save(); c.strokeStyle = "rgba(255,253,246,.90)"; c.lineWidth = 3.2; c.lineCap = "round";
    c.beginPath(); c.arc(x, yy, 10 + (i % 3) * 2, Math.PI * .95, Math.PI * 1.85); c.stroke();
    c.strokeStyle = "rgba(46,134,171,.50)"; c.lineWidth = 1; c.beginPath(); c.arc(x + 2, yy + 4, 13, Math.PI * .7, Math.PI * 1.35); c.stroke(); c.restore();
  }
}

function drawWhale(c, t, pull) {
  openBook(c, t, .11);
  c.save(); c.translate(38, 0);
  const u = clamp(pull / 100);
  // folded sky panel on the right page, with calm page left untouched
  const sky = [[470,160],[1138,126],[1204,486],[486,548]];
  cast(c, sky, 28, 18, .12);
  const sg = c.createLinearGradient(490, 140, 1160, 540);
  sg.addColorStop(0, mix(C.bl3, C.white, .72)); sg.addColorStop(.66, mix(C.bl3, C.white, .52)); sg.addColorStop(1, mix(C.paper, C.bl3, .23));
  cut(c, sky, sg, 4.2);
  poly(c, [[514,183],[1115,154],[1129,263],[522,297]], "rgba(255,253,246,.30)");
  cut(c, [[500,179],[505,159],[513,180],[507,180]], C.paper, 1.7);
  // paper sun and two distant clouds
  c.save(); c.translate(1090, 203); c.rotate(t * .04);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; poly(c, [[Math.cos(a)*34, Math.sin(a)*34],[Math.cos(a+.14)*68, Math.sin(a+.14)*68],[Math.cos(a+.28)*34, Math.sin(a+.28)*34]], i % 2 ? C.ye2 : C.ye, "rgba(58,43,32,.34)", 1); }
  cut(c, Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU; return [Math.cos(a) * 34, Math.sin(a) * 34]; }), C.ye, 2.5); c.restore();
  cloud(c, 612 + Math.sin(t * .45) * 9, 215, 40, t, C.paper);
  cloud(c, 782 + Math.sin(t * .40 + 1) * 8, 190, 31, t + 1, C.white);
  // back two wave layers
  waterBand(c, 450, 1242, 480, C.bl2, 15, .3, t, 3);
  waterBand(c, 462, 1232, 512, C.bl, 17, 1.4, t, 3);
  // whale anchored to the fold
  const wy = 576 - 204 * u + Math.sin(t * .82) * 3;
  const wx = 785;
  const wsc = .94 + .06 * u;
  c.save(); c.translate(wx, wy); c.scale(wsc, wsc); c.rotate(-.025 + Math.sin(t * .6) * .012);
  soft(c, 15, 92, 225, 28, 0, .18 * (0.4 + .6 * u));
  // tail stock and two flukes
  cutPath(c, q => {
    q.moveTo(-146, -32); q.bezierCurveTo(-208, -48, -242, -92, -236, -112);
    q.bezierCurveTo(-184, -104, -150, -67, -126, -22);
    q.bezierCurveTo(-149, -5, -181, 28, -224, 48);
    q.bezierCurveTo(-252, 62, -237, 91, -206, 89);
    q.bezierCurveTo(-166, 83, -135, 47, -108, 29);
  }, C.bl, 3.8);
  poly(c, [[-226,-96],[-176,-71],[-134,-23],[-171,-47]], C.bl3);
  poly(c, [[-219,79],[-173,49],[-128,26],[-160,62]], C.bl2);
  // main body silhouette, with a bright back facet and a pale pleated belly
  cutPath(c, q => {
    q.moveTo(-175, -24);
    q.bezierCurveTo(-105, -96, 42, -126, 172, -78);
    q.bezierCurveTo(218, -59, 247, -26, 238, 12);
    q.bezierCurveTo(230, 56, 167, 95, 72, 112);
    q.bezierCurveTo(-23, 129, -121, 82, -175, 36);
    q.bezierCurveTo(-190, 18, -192, -1, -175, -24);
  }, C.bl2, 4.0);
  poly(c, [[-145,-39],[-58,-94],[73,-118],[175,-76],[219,-40],[99,-54],[-34,-38],[-118,-9]], C.bl);
  poly(c, [[-142,22],[-62,77],[54,103],[159,72],[218,24],[100,60],[-30,67]], mix(C.paper, C.ye3, .56));
  // throat grooves: nine thick paper pleats with fine highlights
  for (let i = 0; i < 9; i++) {
    const gx = -102 + i * 28;
    stem(c, gx, 57, gx - 8, 86, gx - 20, 102 - i * 1.2, "rgba(46,134,171,.52)", 3.0);
    stem(c, gx - 3, 60, gx - 11, 84, gx - 23, 99 - i * 1.2, "rgba(255,253,246,.82)", 1.1);
  }
  // pectoral fin, side facet and callout-like paper edge
  cutPath(c, q => {
    q.moveTo(62, 25); q.bezierCurveTo(108, 48, 146, 91, 154, 136);
    q.bezierCurveTo(143, 155, 117, 151, 97, 129); q.bezierCurveTo(73, 102, 48, 69, 43, 38); q.closePath();
  }, C.bl3, 3.5);
  poly(c, [[66,37],[113,74],[143,128],[125,120],[82,70]], C.bl);
  stem(c, 52, 40, 96, 98, 146, 142, "rgba(255,253,246,.56)", 1.1);
  // dorsal fin and surface scars built as tiny paper patches
  cutPath(c, q => { q.moveTo(-92,-83); q.quadraticCurveTo(-96,-122,-117,-139); q.quadraticCurveTo(-53,-126,-39,-94); q.closePath(); }, C.bl, 3.1);
  for (let i = 0; i < 7; i++) {
    const px = -52 + i * 21, py = -90 + Math.sin(i * 1.3) * 8;
    stem(c, px, py, px + 8, py + 3, px + 15, py - 2, "rgba(255,253,246,.40)", 1.3);
  }
  // bumpy head tubercles and eye
  for (let i = 0; i < 6; i++) {
    const px = 142 + i * 15, py = -69 + i * 5.3;
    c.fillStyle = C.bl3; c.beginPath(); c.ellipse(px, py, 7, 4.5, -.4, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 1.5; c.stroke();
  }
  c.fillStyle = C.ink; c.beginPath(); c.arc(184, -26, 7, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.2; c.stroke(); c.fillStyle = C.white; c.beginPath(); c.arc(181, -29, 2.2, 0, TAU); c.fill();
  stem(c, 210, 25, 190, 38, 165, 42, "rgba(58,43,32,.74)", 2.2);
  stem(c, 229, 34, 188, 52, 144, 62, "rgba(255,253,246,.48)", 1.3);
  // blowhole and water spout; droplets are 3px paper chips
  if (u > .34) {
    const sp = (u - .34) / .66, sh = 58 + 28 * sp;
    stem(c, 168, -89, 145 + Math.sin(t * 1.6) * 4, -91 - sh * .42, 140, -88 - sh, C.bl3, 8);
    stem(c, 168, -89, 196 + Math.cos(t * 1.4) * 4, -92 - sh * .44, 199, -89 - sh, C.bl3, 8);
    stem(c, 169, -92, 147, -94 - sh * .42, 142, -91 - sh, "rgba(255,253,246,.9)", 1.5);
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI * .92 + i * .18, rr = 65 + (i % 3) * 13, dx = 168 + Math.cos(a) * rr, dy = -91 + Math.sin(a) * (sh + 15) + (t * 32 + i * 17) % 28;
      c.fillStyle = i % 2 ? C.bl3 : C.white; c.beginPath(); c.arc(dx, dy, 3.4, 0, TAU); c.fill(); c.strokeStyle = "rgba(58,43,32,.34)"; c.lineWidth = .7; c.stroke();
    }
  }
  c.restore();
  // front two wave layers hide the whale's base and provide four paper layers in total
  waterBand(c, 450, 1242, 548, C.bl, 16, 2.2, t, 3);
  waterBand(c, 438, 1250, 580, C.bl3, 13, 3.4, t, 3.2);
  // white curl hinges on the near edge
  for (let i = 0; i < 11; i++) {
    const x = 480 + i * 68, y = 583 + Math.sin(i * 1.14 + t * .9) * 7;
    c.save(); c.strokeStyle = C.white; c.lineWidth = 5; c.lineCap = "round"; c.beginPath(); c.arc(x, y, 13, Math.PI * .82, Math.PI * 1.78); c.stroke();
    c.strokeStyle = "rgba(46,134,171,.55)"; c.lineWidth = 1.2; c.beginPath(); c.arc(x + 2, y + 5, 17, Math.PI * .7, Math.PI * 1.43); c.stroke(); c.restore();
  }
  for (let i = 0; i < 4; i++) {
    const rx = 580 + i * 150, ry = 552 + (i % 2) * 18;
    c.save(); c.strokeStyle = "rgba(255,253,246,.70)"; c.lineWidth = 3.1; c.beginPath(); c.ellipse(rx, ry, 37 - i * 3, 9, -.06, 0, TAU); c.stroke(); c.restore();
  }
  // paper pull rail and moving tab, kept on the right edge
  const railX = 1170, y0 = 318, y1 = 548, ty = mix(y1, y0, u);
  cut(c, [[railX-34,y0-10],[railX+34,y0-10],[railX+34,y1+10],[railX-34,y1+10]], C.paper2, 2.8);
  stem(c, railX, y0, railX, y1, railX, y1, "rgba(58,43,32,.44)", 3.2);
  for (let i = 0; i < 6; i++) { c.fillStyle = "rgba(58,43,32,.22)"; c.fillRect(railX - 12, y0 + 16 + i * 34, 24, 2); }
  stem(c, 1006, wy + 15, 1115, ty + 6, 1134, ty + 24, "rgba(58,43,32,.45)", 2.2);
  cast(c, [[1122,ty+24],[1194,ty+24],[1194,ty+74],[1122,ty+74]], 12, 10, .15);
  cut(c, [[1122,ty+24],[1194,ty+24],[1194,ty+74],[1122,ty+74]], C.re, 3.2);
  c.save(); c.fillStyle = C.white; c.beginPath(); c.ellipse(1158, ty + 49, 11, 16, 0, 0, TAU); c.fill(); c.strokeStyle = "rgba(58,43,32,.56)"; c.lineWidth = 1.2; c.stroke(); c.restore();
  poly(c, [[1130,ty+42],[1143,ty+49],[1130,ty+56]], C.ye);
  poly(c, [[1186,ty+42],[1173,ty+49],[1186,ty+56]], C.ye);
  c.restore();
}

const SEASONS = [
  { n: "ฝนแรก", d: "เมฆสีฟ้าโปรยฝนลงทุ่งหลังบ้าน" },
  { n: "ดอกผลิ", d: "ดอกสีส้มคลี่กลีบบนก้านเขียว" },
  { n: "แดดทอง", d: "ดวงอาทิตย์อบอุ่นพาแมลงออกบิน" },
  { n: "ทะเลหมอก", d: "หมอกบางลอยระหว่างสองเนินเขา" },
  { n: "ใบร่วง", d: "ใบไม้สีทองตกลงบนทางเดิน" },
  { n: "หิมะโปรย", d: "เกล็ดขาวโปรยเหนือหลังคาเล็ก ๆ" }
];

function seasonPainting(c, i, x, y, t) {
  c.save(); c.translate(x, y); c.lineCap = "round"; c.lineJoin = "round";
  if (i === 0) {
    c.fillStyle = C.bl2; c.strokeStyle = C.white; c.lineWidth = 4;
    for (const [dx, dy, r] of [[-22,0,22],[0,-11,28],[24,1,20]]) { c.beginPath(); c.arc(dx, dy, r, 0, TAU); c.fill(); c.stroke(); }
    c.fillStyle = C.paper; c.beginPath(); c.ellipse(0, 8, 45, 13, 0, 0, TAU); c.fill();
    for (let k = 0; k < 5; k++) { const rx = -28 + k * 14, ry = 24 + (k % 2) * 8; stem(c, rx, ry, rx + 2, ry + 12, rx - 2, ry + 22, C.bl, 3.5); }
  } else if (i === 1) {
    stem(c, 0, 38, 4, 12, -1, -27, C.gr2, 5);
    leaf(c, -2, 17, 28, 10, -2.05, C.gr3, t); leaf(c, 1, 4, 28, 10, -.72, C.gr, t);
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * TAU;
      c.fillStyle = k % 2 ? C.re : C.re3; c.strokeStyle = C.white; c.lineWidth = 3;
      c.beginPath(); c.ellipse(Math.cos(a) * 17, -27 + Math.sin(a) * 17, 13, 8, a, 0, TAU); c.fill(); c.stroke();
    }
    c.fillStyle = C.ye; c.strokeStyle = C.white; c.lineWidth = 3; c.beginPath(); c.arc(0, -27, 12, 0, TAU); c.fill(); c.stroke();
  } else if (i === 2) {
    c.fillStyle = C.ye; c.strokeStyle = C.white; c.lineWidth = 3; c.beginPath(); c.arc(0, -12, 26, 0, TAU); c.fill(); c.stroke();
    for (let k = 0; k < 10; k++) { const a = k / 10 * TAU + t * .03; stem(c, Math.cos(a) * 35, -12 + Math.sin(a) * 35, Math.cos(a) * 43, -12 + Math.sin(a) * 43, Math.cos(a) * 52, -12 + Math.sin(a) * 52, C.ye2, 4); }
    c.fillStyle = "rgba(255,253,246,.34)"; c.beginPath(); c.arc(-8, -20, 7, 0, TAU); c.fill();
  } else if (i === 3) {
    cut(c, [[-62,38],[-16,-22],[34,38]], C.gr2, 2.3); cut(c, [[-9,38],[36,-37],[66,38]], C.gr3, 2.3);
    for (let k = 0; k < 4; k++) { const yy = 6 + k * 11; stem(c, -51 + k * 5, yy, 0, yy - 9 + Math.sin(t + k) * 2, 52 - k * 4, yy, "rgba(255,253,246,.90)", 5.5); }
  } else if (i === 4) {
    stem(c, 0, 34, 3, 7, 0, -27, C.ink2, 4);
    const cols = [C.re, C.ye, C.re3, C.ye2, C.re2];
    for (let k = 0; k < 7; k++) {
      const a = -2.7 + k * .7 + Math.sin(t + k) * .08, r = 17 + (k % 3) * 11;
      c.save(); c.translate(Math.cos(a) * r, -18 + Math.sin(a) * r); c.rotate(a + .7);
      c.fillStyle = cols[k % cols.length]; c.strokeStyle = C.white; c.lineWidth = 3; c.beginPath(); c.ellipse(0, 0, 18, 8, 0, 0, TAU); c.fill(); c.stroke(); c.restore();
    }
  } else {
    cut(c, [[-60,38],[-20,-6],[24,38]], mix(C.bl3, C.white, .30), 2.3);
    cut(c, [[2,38],[38,-11],[68,38]], mix(C.bl3, C.white, .55), 2.3);
    for (let k = 0; k < 6; k++) {
      const x0 = -46 + k * 18 + Math.sin(t + k) * 4, y0 = -35 + (k % 3) * 20;
      stem(c, x0 - 7, y0, x0, y0, x0 + 7, y0, C.white, 3.2); stem(c, x0, y0 - 7, x0, y0, x0, y0 + 7, C.white, 3.2);
      stem(c, x0 - 5, y0 - 5, x0, y0, x0 + 5, y0 + 5, C.white, 2.3); stem(c, x0 + 5, y0 - 5, x0, y0, x0 - 5, y0 + 5, C.white, 2.3);
    }
  }
  c.restore();
}

function drawWheel(c, t, season, deg) {
  openBook(c, t, .12);
  const cx = 900, cy = 350, R = 188, Ro = 220, Ri = 163;
  // far layer: folded garden stage and two drifting clouds behind the wheel
  const stage = [[575,164],[650,92],[1080,92],[1198,158],[1184,554],[636,598],[566,536]];
  cast(c, stage, 30, 18, .12);
  const stg = c.createLinearGradient(600, 100, 1160, 600);
  stg.addColorStop(0, mix(C.bl3, C.white, .64)); stg.addColorStop(.58, mix(C.paper, C.bl3, .18)); stg.addColorStop(1, mix(C.gr3, C.white, .48));
  cut(c, stage, stg, 4);
  cloud(c, 660 + Math.sin(t * .4) * 8, 188, 40, t, C.paper);
  cloud(c, 1120 + Math.sin(t * .36 + 1) * 8, 226, 34, t + 1, C.white);
  cut(c, [[606,540],[690,442],[784,518],[870,424],[970,505],[1088,410],[1182,540],[1060,592],[700,598]], C.gr3, 3.1);
  cut(c, [[620,566],[724,486],[810,548],[918,470],[1032,546],[1140,480],[1180,552],[860,592]], C.gr, 2.8);
  // base and feet for the thick cut-out frame
  cast(c, [[704,526],[1104,526],[1138,612],[1114,630],[690,630],[664,608]], 20, 18, .15);
  cut(c, [[704,526],[1104,526],[1138,612],[1114,630],[690,630],[664,608]], C.paper2, 3.6);
  cut(c, [[682,610],[740,572],[760,630],[694,640]], C.re, 2.8);
  cut(c, [[1118,610],[1062,572],[1042,630],[1108,640]], C.re2, 2.8);
  for (let i = 0; i < 7; i++) {
    const x = 720 + i * 54, y = 590 + Math.sin(t * .4 + i) * 2;
    leaf(c, x, y, 34, 10, -1.56 + (i % 3 - 1) * .25, i % 2 ? C.gr : C.gr3, t + i);
  }
  // the painted six-season disc, rotating with drag; wedge 0 is centred at 12 o'clock
  soft(c, cx + 18, cy + 28, R + 18, R + 12, 0, .19);
  c.save(); c.translate(cx, cy); c.rotate(-rad(deg));
  const pal = [
    mix(C.bl3, C.white, .66), mix(C.gr3, C.white, .60), C.ye3,
    mix(C.bl3, C.paper, .55), mix(C.ye3, C.re3, .36), mix(C.bl3, C.white, .80)
  ];
  for (let i = 0; i < 6; i++) {
    const a0 = rad(-120 + i * 60), a1 = a0 + rad(60), mid = (a0 + a1) / 2;
    c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 8, a0, a1); c.closePath();
    c.fillStyle = pal[i]; c.fill(); c.clip();
    c.fillStyle = "rgba(255,253,246,.28)"; c.beginPath(); c.arc(0, 0, R, a0, a1); c.fill();
    seasonPainting(c, i, Math.cos(mid) * 116, Math.sin(mid) * 116, t + i);
    c.restore();
    c.save(); c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, R - 8, a0, a1); c.closePath();
    c.strokeStyle = C.white; c.lineWidth = 7; c.stroke(); c.strokeStyle = "rgba(58,43,32,.62)"; c.lineWidth = 1.2; c.stroke(); c.restore();
    const qx = Math.cos(a0) * (R - 12), qy = Math.sin(a0) * (R - 12);
    stem(c, qx * .72, qy * .72, qx * .82, qy * .82, qx, qy, "rgba(58,43,32,.26)", 1);
  }
  c.restore();
  // rim and centre pin as separate paper layers
  c.save(); c.strokeStyle = C.white; c.lineWidth = 10; c.beginPath(); c.arc(cx, cy, R - 8, 0, TAU); c.stroke();
  c.strokeStyle = C.ink; c.lineWidth = 1.6; c.beginPath(); c.arc(cx, cy, R - 8, 0, TAU); c.stroke(); c.restore();
  soft(c, cx + 4, cy + 6, 34, 30, 0, .22);
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * TAU + t * .03;
    c.fillStyle = i % 2 ? C.ye : C.ye3; c.strokeStyle = C.white; c.lineWidth = 3;
    c.beginPath(); c.ellipse(cx + Math.cos(a) * 21, cy + Math.sin(a) * 21, 19, 10, a, 0, TAU); c.fill(); c.stroke();
  }
  cut(c, Array.from({ length: 12 }, (_, i) => { const a = i / 12 * TAU; return [cx + Math.cos(a) * 15, cy + Math.sin(a) * 15]; }), C.re, 2.6);
  c.fillStyle = C.white; c.beginPath(); c.arc(cx - 3, cy - 3, 3.5, 0, TAU); c.fill();
  // selected wedge marker at the top of the aperture
  c.save(); c.strokeStyle = C.white; c.lineWidth = 13; c.beginPath(); c.arc(cx, cy, Ri - 10, rad(-121), rad(-59)); c.stroke();
  c.strokeStyle = C.ye; c.lineWidth = 7; c.beginPath(); c.arc(cx, cy, Ri - 10, rad(-121), rad(-59)); c.stroke(); c.restore();
  // near frame: a real circular cut-out through a thick paper board
  soft(c, cx + 22, cy + 28, Ro + 18, Ro + 8, 0, .17);
  for (let i = 0; i < 16; i++) {
    const a = i / 16 * TAU;
    const px = cx + Math.cos(a) * (Ro - 2), py = cy + Math.sin(a) * (Ro - 2);
    c.fillStyle = i % 3 === 0 ? C.re : i % 3 === 1 ? C.ye : C.gr; c.strokeStyle = C.white; c.lineWidth = 4;
    c.beginPath(); c.arc(px, py, 17, 0, TAU); c.fill(); c.stroke(); c.strokeStyle = "rgba(58,43,32,.46)"; c.lineWidth = 1; c.stroke();
  }
  c.save(); c.beginPath(); c.arc(cx, cy, Ro - 8, 0, TAU); c.arc(cx, cy, Ri, 0, TAU, true); c.closePath();
  const fg = c.createLinearGradient(cx - Ro, cy - Ro, cx + Ro, cy + Ro);
  fg.addColorStop(0, C.re3); fg.addColorStop(.40, C.re); fg.addColorStop(1, C.re2);
  c.fillStyle = fg; c.fill("evenodd");
  c.strokeStyle = C.white; c.lineWidth = 9; c.stroke();
  c.strokeStyle = "rgba(58,43,32,.64)"; c.lineWidth = 1.5; c.stroke(); c.restore();
  c.save(); c.strokeStyle = "rgba(255,247,222,.68)"; c.lineWidth = 2.4; c.setLineDash([3, 9]);
  c.beginPath(); c.arc(cx, cy, Ro - 32, 0, TAU); c.stroke(); c.restore();
  // clock-like pointer at the top, plus a riveted crown
  cut(c, [[cx - 13, cy - Ri - 27], [cx + 13, cy - Ri - 27], [cx, cy - Ri + 8]], C.ye, 2.8);
  c.fillStyle = C.bl2; c.beginPath(); c.arc(cx, cy - Ri - 34, 11, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 3; c.stroke();
  for (let i = 0; i < 6; i++) {
    const x = cx - 72 + i * 29, y = cy - Ro - 9 - (i % 2) * 3;
    leaf(c, x, y, 30, 8, -1.55 + (i - 2.5) * .16, i % 2 ? C.gr : C.gr3, t + i);
  }
  c.fillStyle = C.paper; c.font = "700 16px Itim, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle";
  for (let i = 0; i < 6; i++) {
    const a = rad(-120 + i * 60 + 30) + .12, px = cx + Math.cos(a) * (Ro - 47), py = cy + Math.sin(a) * (Ro - 47);
    if (i === season) { c.fillStyle = C.white; c.beginPath(); c.arc(px, py, 18 + Math.sin(t * 2.2) * 1.2, 0, TAU); c.fill(); c.strokeStyle = C.ye; c.lineWidth = 3; c.stroke(); }
    c.fillStyle = i === season ? C.re2 : C.white; c.beginPath(); c.arc(px, py, 10, 0, TAU); c.fill();
  }
}

const DOORS = [
  { x: 816, y: 303 }, { x: 743, y: 382 }, { x: 893, y: 384 },
  { x: 764, y: 467 }, { x: 895, y: 463 }
];

function drawTree(c, t, door) {
  openBook(c, t, .14);
  c.save(); c.translate(200, 0); c.scale(.96, .96);
  // far depth: pale sky panel and two suspended clouds
  cut(c, [[342,164],[594,90],[1044,88],[1102,170],[1100,552],[338,576]], mix(C.bl3, C.white, .76), 3.6);
  cloud(c, 442 + Math.sin(t * .4) * 5, 168, 34, t, C.paper);
  cloud(c, 1020 + Math.sin(t * .36 + 1) * 5, 154, 31, t + 1, C.white);
  // tree shadow and three root planes
  soft(c, 730, 598, 355, 48, -.02, .20);
  cutPath(c, q => { q.moveTo(534,552); q.bezierCurveTo(430,575,374,604,326,631); q.bezierCurveTo(420,638,500,622,566,600); q.closePath(); }, C.ink2, 3.2);
  cutPath(c, q => { q.moveTo(792,552); q.bezierCurveTo(884,576,942,603,986,632); q.bezierCurveTo(906,636,822,624,758,600); q.closePath(); }, C.ink2, 3.2);
  cutPath(c, q => { q.moveTo(592,578); q.bezierCurveTo(540,603,512,625,486,644); q.bezierCurveTo(548,642,596,629,634,611); q.closePath(); }, C.ink, 2.7);
  cutPath(c, q => { q.moveTo(752,578); q.bezierCurveTo(802,604,834,628,854,644); q.bezierCurveTo(798,642,742,628,708,610); q.closePath(); }, C.ink, 2.7);
  // back crown in dark green
  const backs = [[414,254,1.0],[536,178,1.05],[700,140,1.06],[862,170,1.05],[996,244,1.0],[1050,320,.92],[882,342,.94],[704,338,1.0],[528,338,.96],[392,330,.90]];
  backs.forEach(([x, y, s], k) => {
    for (let j = 0; j < 6; j++) {
      const a = j / 6 * TAU + k * .33, r = 54 * s;
      leaf(c, x + Math.cos(a) * r * .52, y + Math.sin(a) * r * .36, 54 * s, 15 * s, a + .35, C.gr2, t + k + j);
    }
  });
  // thick branches with paper edges and a light top face
  cutPath(c, q => { q.moveTo(602,386); q.bezierCurveTo(550,350,478,304,386,270); q.bezierCurveTo(390,294,464,355,590,430); q.closePath(); }, C.ink2, 3.2);
  cutPath(c, q => { q.moveTo(756,388); q.bezierCurveTo(812,346,888,310,1024,270); q.bezierCurveTo(1020,296,922,352,780,434); q.closePath(); }, C.ink2, 3.2);
  cutPath(c, q => { q.moveTo(654,330); q.bezierCurveTo(614,274,568,216,502,174); q.bezierCurveTo(542,177,614,232,690,320); q.closePath(); }, C.ink2, 3.0);
  cutPath(c, q => { q.moveTo(728,326); q.bezierCurveTo(772,262,834,214,902,176); q.bezierCurveTo(856,183,784,238,704,320); q.closePath(); }, C.ink2, 3.0);
  stem(c, 588, 387, 478, 317, 394, 277, "rgba(246,196,69,.56)", 2.2);
  stem(c, 770, 388, 896, 318, 1010, 278, "rgba(246,196,69,.56)", 2.2);
  // main trunk, three planes and bark grooves
  const trunk = [[603,266],[762,266],[794,408],[842,614],[492,614],[568,410]];
  cast(c, trunk, 38, 18, .16);
  cut(c, [[720,276],[770,278],[798,410],[844,614],[748,616],[700,300]], C.ink, 3.4);
  cut(c, trunk, mix(C.ink2, C.re2, .13), 3.6);
  const tf = c.createLinearGradient(560, 280, 820, 610); tf.addColorStop(0, "rgba(255,235,185,.16)"); tf.addColorStop(.55, "rgba(255,235,185,.04)"); tf.addColorStop(1, "rgba(58,43,32,.18)");
  cut(c, [[584,300],[676,292],[728,606],[520,608]], tf, 1.8);
  for (let i = 0; i < 34; i++) {
    const xx = 580 + rnd(i, 2) * 174, yy = 310 + rnd(i, 3) * 276;
    stem(c, xx, yy, xx + 5 + rnd(i, 4) * 7, yy + 14, xx + (rnd(i, 5) - .5) * 12, yy + 31, `rgba(58,43,32,${.22 + rnd(i, 6) * .14})`, 1.15 + rnd(i, 7) * 1.2);
  }
  // roots in front of the trunk
  cutPath(c, q => { q.moveTo(530,586); q.bezierCurveTo(480,602,430,622,384,639); q.bezierCurveTo(457,645,520,628,576,612); q.closePath(); }, C.ink, 2.8);
  cutPath(c, q => { q.moveTo(792,586); q.bezierCurveTo(846,602,894,622,934,640); q.bezierCurveTo(864,645,804,628,754,611); q.closePath(); }, C.ink, 2.8);
  // middle and near foliage: 72 individual almond leaves, never one flat blob
  const mids = [[380,274,.93],[484,214,1.0],[608,158,1.04],[734,134,1.08],[858,162,1.04],[968,222,1.0],[1062,294,.90],[932,308,.94],[814,306,.98],[670,292,1.0],[536,304,.97],[428,322,.90],[580,110,.86],[812,104,.86]];
  mids.forEach(([x, y, s], k) => {
    for (let j = 0; j < 5; j++) {
      const a = j / 5 * TAU + k * .47, r = 45 * s;
      leaf(c, x + Math.cos(a) * r * .42, y + Math.sin(a) * r * .3, 53 * s, 14 * s, a + .08, j % 3 === 0 ? C.gr3 : j % 3 === 1 ? C.gr : C.gr2, t + k + j);
    }
  });
  const fronts = [[448,180,.76],[590,205,.78],[724,180,.76],[870,208,.78],[1010,282,.74],[760,282,.72],[540,276,.72],[352,326,.68],[1044,350,.66]];
  fronts.forEach(([x, y, s], k) => {
    for (let j = 0; j < 4; j++) {
      const a = j / 4 * TAU + k * .63, r = 30 * s;
      leaf(c, x + Math.cos(a) * r, y + Math.sin(a) * r * .7, 45 * s, 12 * s, a - .3, j % 2 ? C.gr3 : C.gr, t + k + j);
    }
  });
  // hanging seed pods and two birds give scale to the trunk
  for (let i = 0; i < 5; i++) {
    const x = 430 + i * 132, top = 342 + (i % 2) * 24, sw = Math.sin(t * .8 + i) * 7;
    stem(c, x, top, x + sw * .4, top + 28, x + sw, top + 58, "rgba(58,43,32,.46)", 1.2);
    cut(c, [[x + sw - 8, top + 55], [x + sw, top + 76], [x + sw + 8, top + 55], [x + sw, top + 42]], i % 2 ? C.ye : C.re, 2.1);
  }
  for (let i = 0; i < 2; i++) {
    const bx = 472 + i * 456 + Math.sin(t * .7 + i) * 4, by = 374 + i * 15;
    cut(c, [[bx - 14, by + 4], [bx, by - 8], [bx + 14, by + 4], [bx, by - 1]], C.white, 1.8);
    c.fillStyle = C.re; c.beginPath(); c.arc(bx + 10, by - 8, 5, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2; c.stroke();
  }
  c.restore();
  // dark inset behind each real door flap, paper sill, and a warm halo when selected
  DOORS.forEach((d, i) => {
    if (i === door) soft(c, d.x + 29, d.y + 35, 58, 62, 0, .20);
    rr(c, d.x - 4, d.y - 4, 66, 76, 28); c.fillStyle = C.ink; c.fill(); c.strokeStyle = C.white; c.lineWidth = 5; c.stroke();
    cut(c, [[d.x - 10, d.y + 69], [d.x + 68, d.y + 69], [d.x + 73, d.y + 81], [d.x - 15, d.y + 81]], C.ye, 2.4);
    const lx = d.x + 29, sway = Math.sin(t * 1.2 + i) * 3;
    stem(c, lx, d.y - 6, lx + 2, d.y - 22, lx + sway, d.y - 38, "rgba(58,43,32,.58)", 1.4);
    cut(c, [[lx + sway, d.y - 47], [lx + sway + 10, d.y - 39], [lx + sway, d.y - 31], [lx + sway - 10, d.y - 39]], i % 2 ? C.re : C.ye, 2.2);
    stem(c, lx + sway, d.y - 30, lx + sway, d.y - 24, lx + sway, d.y - 24, C.ye, 2.2);
  });
  // paper tufts and four mushrooms at the foot of the tree
  for (let i = 0; i < 11; i++) {
    const x = 388 + i * 55, y = 621 + (i % 3) * 5;
    leaf(c, x, y, 31 + (i % 4) * 5, 8, -1.0 + (i % 3) * .42, i % 3 ? C.gr : C.gr3, t + i);
  }
  for (let i = 0; i < 4; i++) {
    const x = 454 + i * 16, y = 606 - (i % 2) * 7;
    cut(c, [[x - 4, y], [x - 4, y + 18], [x + 5, y + 18], [x + 5, y]], C.paper, 1.8);
    cut(c, [[x - 15, y + 2], [x, y - 15], [x + 16, y + 2]], i % 2 ? C.re : C.re3, 2.1);
    c.fillStyle = C.white; c.beginPath(); c.arc(x - 5, y - 4, 2.5, 0, TAU); c.fill(); c.beginPath(); c.arc(x + 5, y - 2, 2, 0, TAU); c.fill();
  }
}

const ROUTE_PTS = [[338,530],[472,452],[614,438],[766,348],[918,326],[1048,222],[1130,180]];
function routeAt(u) {
  const n = ROUTE_PTS.length - 1, x = clamp(u) * n, i = Math.floor(x), f = x - i;
  const p0 = ROUTE_PTS[Math.max(0, i - 1)], p1 = ROUTE_PTS[i], p2 = ROUTE_PTS[Math.min(n, i + 1)], p3 = ROUTE_PTS[Math.min(n, i + 2)];
  const f2 = f * f, f3 = f2 * f, q = k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f3);
  return [q(0), q(1)];
}
function routeFrame(u) {
  const p = routeAt(u), a = routeAt(Math.max(0, u - .004)), b = routeAt(Math.min(1, u + .004));
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  return { x: p[0], y: p[1], nx: -dy / len, ny: dx / len, ang: Math.atan2(dy, dx) };
}
function house(c, x, y, s, col, roofCol, t, i) {
  const w = 68 * s, h = 56 * s, roof = 42 * s;
  const front = [[x-w/2,y],[x-w/2,y-h],[x+w/2,y-h],[x+w/2,y]];
  cast(c, front, 24 * s, 13 * s, .15);
  cut(c, [[x-14*s,y+7*s],[x-36*s,y+16*s],[x-24*s,y+28*s],[x,y+18*s]], C.paper2, 2.2);
  cut(c, [[x+14*s,y+7*s],[x+36*s,y+16*s],[x+24*s,y+28*s],[x,y+18*s]], C.paper2, 2.2);
  cut(c, [[x+w/2,y],[x+w/2,y-h],[x+w/2+15*s,y-h-7*s],[x+w/2+15*s,y-7*s]], mix(col, C.ink, .24), 2.5);
  cut(c, front, col, 3.0);
  cut(c, [[x-w/2-7*s,y-h+2*s],[x,y-h-roof-9*s],[x+w/2+7*s,y-h+2*s]], roofCol, 3.0);
  cut(c, [[x-12*s,y-h+2*s],[x+2*s,y-h+2*s],[x+2*s,y-h-roof-12*s],[x-12*s,y-h-roof-12*s]], mix(C.ink2, C.white, .20), 2.2);
  cut(c, [[x-10*s,y],[x-10*s,y-34*s],[x+10*s,y-34*s],[x+10*s,y]], mix(roofCol, C.ink, .22), 2.0);
  c.fillStyle = C.ye; c.beginPath(); c.arc(x+13*s, y-35*s, 3.8*s, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 1.6; c.stroke();
  for (let j = 0; j < 2; j++) {
    const wx = x + (j ? 19 : -27) * s, wy = y - h + 16 * s;
    c.fillStyle = C.paper; c.fillRect(wx, wy, 15 * s, 17 * s); c.strokeStyle = C.white; c.lineWidth = 2.6; c.strokeRect(wx, wy, 15 * s, 17 * s); c.strokeStyle = C.ink; c.lineWidth = 1; c.strokeRect(wx, wy, 15 * s, 17 * s);
    c.beginPath(); c.moveTo(wx + 7.5 * s, wy); c.lineTo(wx + 7.5 * s, wy + 17 * s); c.moveTo(wx, wy + 8 * s); c.lineTo(wx + 15 * s, wy + 8 * s); c.stroke();
  }
  cut(c, [[x+26*s,y-h-roof-18*s],[x+42*s,y-h-roof-18*s],[x+42*s,y-h+1*s],[x+26*s,y-h+1*s]], mix(C.re2, C.white, .22), 2.0);
  if (i % 2 === 0) {
    const px = x + 34 * s, py = y - h - roof - 26 * s;
    stem(c, px, py, px + 8 + Math.sin(t + i) * 5, py - 17, px + 3 + Math.sin(t + i) * 8, py - 38, "rgba(58,43,32,.34)", 2.1);
  }
  cut(c, [[x-w/2-4*s,y-1*s],[x+w/2+15*s,y-2*s],[x+w/2+13*s,y+6*s],[x-w/2-4*s,y+7*s]], C.ye, 2.0);
}
function vehicle(c, kind, x, y, ang, s, t) {
  c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
  if (kind === 0) {
    cast(c, [[-34,-17],[34,-17],[43,17],[-38,17]], 10, 8, .13);
    cut(c, [[-32,-16],[32,-16],[42,15],[-36,15]], C.ye, 2.6);
    poly(c, [[-31,-9],[31,-9],[31,1],[-33,1]], C.bl);
    for (let i = 0; i < 4; i++) { c.fillStyle = C.paper; c.fillRect(-25 + i * 14, -11, 10, 9); c.strokeStyle = C.white; c.lineWidth = 1.8; c.strokeRect(-25 + i * 14, -11, 10, 9); c.strokeStyle = C.ink; c.lineWidth = .7; c.strokeRect(-25 + i * 14, -11, 10, 9); }
    for (const wx of [-22, 24]) { c.fillStyle = C.ink; c.beginPath(); c.arc(wx, 17, 6, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.2; c.stroke(); c.fillStyle = C.ye; c.beginPath(); c.arc(wx, 17, 2, 0, TAU); c.fill(); }
    c.fillStyle = C.re; c.beginPath(); c.arc(39, 7, 3, 0, TAU); c.fill();
  } else if (kind === 1) {
    cast(c, [[-27,-4],[27,-4],[25,20],[-25,20]], 8, 8, .12);
    for (const wx of [-22, 22]) { c.fillStyle = C.paper; c.beginPath(); c.arc(wx, 16, 11, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 4; c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 2; c.beginPath(); c.arc(wx, 16, 11, 0, TAU); c.stroke(); }
    const lines = [[-22,16,0,-8],[0,-8,22,16],[0,-8,-5,16],[-18,-3,12,-3]];
    lines.forEach(l => stem(c, l[0], l[1], (l[0]+l[2])/2, (l[1]+l[3])/2 - 4, l[2], l[3], C.re, 3.5));
    stem(c, -6, -8, -9, -20, 4, -20, C.ink2, 3);
    cut(c, [[10,-22],[27,-22],[23,-8],[8,-8]], C.ye, 2.0);
  } else {
    cast(c, [[-31,-14],[25,-14],[37,15],[-35,15]], 10, 8, .13);
    cut(c, [[-30,-15],[26,-15],[35,11],[-35,11]], C.gr, 2.6);
    for (const wx of [-20, 21]) { c.fillStyle = C.ink; c.beginPath(); c.arc(wx, 17, 6.5, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.2; c.stroke(); c.fillStyle = C.ye; c.beginPath(); c.arc(wx, 17, 2.2, 0, TAU); c.fill(); }
    for (let i = 0; i < 3; i++) { c.fillStyle = i === 1 ? C.ye : C.re; c.beginPath(); c.arc(-16 + i * 13, -8, 5.2, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 1.8; c.stroke(); }
    stem(c, 30, 6, 39, 0, 43, -5, C.ink2, 3.5);
  }
  c.restore();
}
function drawRoute(c, t) {
  openBook(c, t, .13);
  c.save(); c.translate(150, 0);
  // far layer: wind-swept hills and three paper clouds
  cut(c, [[354,344],[446,278],[544,300],[642,258],[744,292],[856,248],[970,274],[1092,202],[1176,328],[1168,450],[364,500]], mix(C.gr3, C.white, .48), 3.2);
  cut(c, [[380,380],[486,320],[584,346],[680,304],[790,338],[900,292],[1010,324],[1118,260],[1150,408],[382,470]], mix(C.gr, C.white, .22), 3.0);
  cloud(c, 576 + Math.sin(t * .4) * 6, 190, 35, t, C.paper);
  cloud(c, 1030 + Math.sin(t * .36 + 1) * 7, 142, 39, t + 1, C.white);
  // blue folded river with lighter water bands and curved ripples
  const riverL = [], riverR = [];
  for (let i = 0; i < 16; i++) {
    const y = 300 + i * 21, cx = 824 - (y - 300) * .22 + Math.sin(y * .034 + t * .45) * 14;
    riverL.push([cx - 67 - i * 1.4, y]); riverR.push([cx + 67 + i * 1.4, y]);
  }
  const river = riverL.concat(riverR.slice().reverse());
  cast(c, river, 22, 15, .12);
  cut(c, river, mix(C.bl, C.white, .42), 3.4);
  cut(c, riverL.map(p => [p[0] + 28, p[1]]).concat(riverR.map(p => [p[0] - 17, p[1]]).reverse()), mix(C.bl3, C.white, .28), 2.2);
  for (let i = 0; i < 7; i++) {
    const yy = 338 + i * 39, xx = 816 - (yy - 300) * .22 + Math.sin(t * 1.1 + i) * 9;
    stem(c, xx - 40, yy, xx - 5, yy - 9, xx + 36, yy + 2, "rgba(255,253,246,.80)", 2.6);
    stem(c, xx - 16, yy + 10, xx + 10, yy + 2, xx + 42, yy + 12, "rgba(46,134,171,.60)", 1.4);
  }
  // four paper houses sit on the far banks
  house(c, 430, 447, .85, C.re, C.re2, t, 0);
  house(c, 574, 370, .82, C.paper2, C.bl, t, 1);
  house(c, 914, 264, .83, mix(C.gr3, C.white, .16), C.gr2, t, 2);
  house(c, 1076, 188, .80, C.ye, C.re2, t, 3);
  // build the accordion strip: base-contact ribbon, raised side walls and road face
  const N = 40, samples = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, f = routeFrame(u), ridge = 25 + Math.sin(u * Math.PI * 12) * 3.2;
    samples.push({
      f, ridge,
      bL: [f.x + f.nx * 36, f.y + f.ny * 36], bR: [f.x - f.nx * 36, f.y - f.ny * 36],
      tL: [f.x + f.nx * 28, f.y + f.ny * 28 - ridge], tR: [f.x - f.nx * 28, f.y - f.ny * 28 - ridge],
      c: [f.x, f.y - ridge]
    });
  }
  const base = samples.map(s => s.bL).concat(samples.slice().reverse().map(s => s.bR));
  for (let k = 0; k < 3; k++) poly(c, base.map(p => [p[0] + 10 + k * 5, p[1] + 12 + k * 4]), `rgba(58,43,32,${.14 - k * .035})`);
  const sideL = samples.map(s => s.tL).concat(samples.slice().reverse().map(s => s.bL));
  const sideR = samples.map(s => s.tR).concat(samples.slice().reverse().map(s => s.bR));
  poly(c, sideL, C.white, C.white, 6); poly(c, sideL, C.ye2, "rgba(58,43,32,.52)", 1.2);
  poly(c, sideR, C.white, C.white, 6); poly(c, sideR, mix(C.ye2, C.ink, .15), "rgba(58,43,32,.52)", 1.2);
  const top = samples.map(s => s.tL).concat(samples.slice().reverse().map(s => s.tR));
  poly(c, top, C.white, C.white, 7.2);
  poly(c, top, mix(C.paper, C.ye, .62), "rgba(58,43,32,.60)", 1.25);
  // alternating fold facets and fine crease highlights
  for (let i = 0; i < N; i++) {
    const a = samples[i], b = samples[i + 1];
    poly(c, [a.tL, a.tR, b.tR, b.tL], i % 2 ? "rgba(255,253,246,.14)" : "rgba(58,43,32,.075)");
    if (i % 3 === 0) stem(c, a.tL[0], a.tL[1], (a.tL[0] + a.tR[0]) / 2, (a.tL[1] + a.tR[1]) / 2, a.tR[0], a.tR[1], "rgba(58,43,32,.18)", 1);
    if (i % 5 === 0) {
      const q = a.bR, ox = q[0] - a.f.nx * 19, oy = q[1] - a.f.ny * 19;
      cut(c, [q, [ox, oy], [ox + a.f.nx * 9 + 8, oy + a.f.ny * 9 + 12]], C.paper2, 2.3);
    }
  }
  // white center dashes follow the same curve
  for (let u = .025; u < .975; u += .033) {
    const f = routeFrame(u), ridge = 25 + Math.sin(u * Math.PI * 12) * 3.2;
    const x = f.x, y = f.y - ridge, tx = Math.cos(f.ang), ty = Math.sin(f.ang), nx = -ty, ny = tx;
    poly(c, [[x - tx * 7 + nx * 2.5, y - ty * 7 + ny * 2.5], [x + tx * 7 + nx * 2.5, y + ty * 7 + ny * 2.5], [x + tx * 7 - nx * 2.5, y + ty * 7 - ny * 2.5], [x - tx * 7 - nx * 2.5, y - ty * 7 - ny * 2.5]], C.white, "rgba(58,43,32,.34)", .7);
  }
  // bridge piers and rails where the book fold crosses the river
  const bf = routeFrame(.55), bx = bf.x, by = bf.y;
  cut(c, [[bx - 57, by - 8], [bx - 38, by - 8], [bx - 40, by + 93], [bx - 61, by + 93]], C.paper2, 2.8);
  cut(c, [[bx + 40, by - 8], [bx + 59, by - 8], [bx + 63, by + 93], [bx + 43, by + 93]], C.paper2, 2.8);
  stem(c, bx - 46, by + 54, bx, by + 14, bx + 48, by + 54, C.re2, 7);
  stem(c, bx - 46, by + 54, bx, by + 14, bx + 48, by + 54, C.paper, 1.8);
  for (let i = 15; i <= 23; i += 2) {
    const a = samples[i];
    stem(c, a.tL[0], a.tL[1], a.tL[0], a.tL[1] - 18, a.tL[0], a.tL[1] - 18, C.ink2, 3.2);
    stem(c, a.tR[0], a.tR[1], a.tR[0], a.tR[1] - 18, a.tR[0], a.tR[1] - 18, C.ink2, 3.2);
  }
  stem(c, samples[15].tL[0], samples[15].tL[1] - 16, bx, by - 33, samples[24].tL[0], samples[24].tL[1] - 16, C.ink2, 3.2);
  stem(c, samples[15].tR[0], samples[15].tR[1] - 16, bx, by - 35, samples[24].tR[0], samples[24].tR[1] - 16, C.ink2, 3.2);
  // three vehicles travel along the strip, each following the curve
  for (let i = 0; i < 3; i++) {
    const u = ((.16 + i * .28 + t * (.012 + i * .004)) % .92) + .02, f = routeFrame(u), ridge = 25 + Math.sin(u * Math.PI * 12) * 3.2;
    vehicle(c, i, f.x, f.y - ridge - 4, f.ang, i === 2 ? .78 : .82, t + i);
  }
  // five numbered stop markers on the ribbon
  for (let i = 0; i < 5; i++) {
    const u = [.02, .26, .5, .74, .96][i], f = routeFrame(u), ridge = 25 + Math.sin(u * Math.PI * 12) * 3.2;
    const x = f.x - f.nx * 45, y = f.y - f.ny * 45 - ridge + 5;
    soft(c, x + 2, y + 5, 19, 15, 0, .16);
    cut(c, Array.from({ length: 14 }, (_, k) => { const a = k / 14 * TAU; return [x + Math.cos(a) * 16, y + Math.sin(a) * 16]; }), C.re, 2.4);
    c.fillStyle = C.white; c.beginPath(); c.arc(x, y, 11, 0, TAU); c.fill();
    c.fillStyle = C.re2; c.font = "700 16px Itim, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(String(i + 1), x, y + 1);
    const fl = Math.sin(t * 2.2 + i) * 3;
    stem(c, x + 11, y - 8, x + 12, y - 22, x + 11, y - 34, C.ink2, 2);
    cut(c, [[x + 12, y - 34], [x + 36, y - 29 + fl], [x + 12, y - 21]], i % 2 ? C.ye : C.bl, 1.9);
  }
  // foreground tufts at the outer page edge
  for (let i = 0; i < 12; i++) {
    const x = 360 + i * 68, y = 602 + (i % 3) * 4;
    leaf(c, x, y, 30 + (i % 4) * 5, 8, -1.05 + (i % 3) * .42, i % 3 ? C.gr : C.gr3, t + i);
  }
  c.restore();
}

const RIB_PTS = [[642,482],[748,520],[860,545],[982,526],[1092,572],[1202,552]];
function ribbonAt(u) {
  const n = RIB_PTS.length - 1, x = clamp(u) * n, i = Math.floor(x), f = x - i;
  const p0 = RIB_PTS[Math.max(0, i - 1)], p1 = RIB_PTS[i], p2 = RIB_PTS[Math.min(n, i + 1)], p3 = RIB_PTS[Math.min(n, i + 2)];
  const f2 = f * f, f3 = f2 * f, q = k => .5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * f3);
  return [q(0), q(1)];
}
function ribbonFrame(u, t = 0) {
  const p = ribbonAt(u), a = ribbonAt(Math.max(0, u - .006)), b = ribbonAt(Math.min(1, u + .006));
  const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1;
  return { x: p[0], y: p[1] + Math.sin(t * 1.25 + u * 8) * 2.6, nx: -dy / len, ny: dx / len, ang: Math.atan2(dy, dx) };
}
function ribbonBand(c, frames, half, fill, stroke = null, lw = 1) {
  const left = frames.map(f => [f.x + f.nx * (typeof half === "function" ? half(f.u) : half), f.y + f.ny * (typeof half === "function" ? half(f.u) : half)]);
  const right = frames.map(f => [f.x - f.nx * (typeof half === "function" ? half(f.u) : half), f.y - f.ny * (typeof half === "function" ? half(f.u) : half)]);
  poly(c, left.concat(right.slice().reverse()), fill, stroke, lw);
}
function charm(c, kind, x, y, rot, t, i) {
  const sw = Math.sin(t * 1.1 + i) * 7;
  stem(c, x, y - 30, x + sw * .35, y - 24, x + sw * .65, y, "rgba(58,43,32,.58)", 1.15);
  soft(c, x + sw + 5, y + 19, 26, 30, 0, .16);
  c.save(); c.translate(x + sw * .65, y); c.rotate(rot + Math.sin(t * 1.08 + i) * .035);
  cut(c, [[-18,-23],[18,-23],[18,18],[0,28],[-18,18]], C.paper, 2.4);
  c.fillStyle = C.ink; c.beginPath(); c.arc(0, -18, 3.2, 0, TAU); c.fill();
  c.strokeStyle = C.white; c.lineWidth = 1.4; c.stroke();
  if (kind === 0) {
    cut(c, [[-12,13],[-12,-3],[-4,-3],[-4,13]], C.re, 1.2); cut(c, [[-3,13],[-3,-9],[5,-9],[5,13]], C.bl, 1.2); cut(c, [[6,13],[6,-3],[13,-3],[13,13]], C.ye, 1.2);
    poly(c, [[-14,-3],[-8,-12],[-2,-3]], C.re2); poly(c, [[-5,-9],[1,-19],[7,-9]], C.bl2); poly(c, [[4,-3],[10,-12],[15,-3]], C.ye2);
  } else if (kind === 1) {
    cutPath(c, q => { q.moveTo(-15,-8); q.bezierCurveTo(-5,-18,10,-15,15,-3); q.bezierCurveTo(12,8,0,12,-13,7); q.bezierCurveTo(-8,2,-9,-3,-15,-8); q.closePath(); }, C.bl, 1.2);
    poly(c, [[-14,-8],[-21,-14],[-18,0],[-14,-2],[-21,8]], C.bl2);
    c.fillStyle = C.white; c.beginPath(); c.arc(8, -6, 1.7, 0, TAU); c.fill(); c.beginPath(); c.arc(9, -15, 1.8, 0, TAU); c.fill(); c.beginPath(); c.arc(13, -16, 1.6, 0, TAU); c.fill();
  } else if (kind === 2) {
    c.fillStyle = C.ye; c.beginPath(); c.arc(0, 0, 15, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.5; c.stroke(); c.strokeStyle = C.ink; c.lineWidth = 1; c.stroke();
    for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; c.fillStyle = [C.bl, C.gr, C.re][k % 3]; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 12, a, a + .62); c.closePath(); c.fill(); stem(c, 0, 0, Math.cos(a) * 14, Math.sin(a) * 14, Math.cos(a) * 14, Math.sin(a) * 14, C.white, 1.4); }
    c.fillStyle = C.ink; c.beginPath(); c.arc(0, 0, 3, 0, TAU); c.fill();
  } else if (kind === 3) {
    cut(c, [[-3,17],[-3,-2],[3,-2],[3,17]], C.ink2, 1.2);
    cut(c, [[-14,2],[0,-18],[14,2]], C.gr, 1.4); cut(c, [[-11,-7],[0,-24],[11,-7]], C.gr2, 1.4); cut(c, [[-8,-14],[0,-27],[8,-14]], C.gr3, 1.3);
  } else {
    cut(c, [[-12,13],[-12,-4],[12,-4],[12,13]], C.ye, 1.4); cut(c, [[-15,-4],[0,-19],[15,-4]], C.re, 1.4); cut(c, [[-3,13],[-3,1],[3,1],[3,13]], C.bl, 1.1);
    c.fillStyle = C.white; c.fillRect(5, -1, 4, 5);
  }
  c.restore();
}

function drawClose(c, t) {
  closedBook(c, { x: 432, y: 366, w: 520, h: 530, rot: .115, col: C.gr, col2: C.gr2, accent: C.ye, t, ribbon: false });
  // embossed book emblem on the green cloth
  c.save(); c.translate(432, 366); c.rotate(.115); c.strokeStyle = "rgba(58,43,32,.22)"; c.lineWidth = 5;
  c.beginPath(); c.arc(0, 0, 79, 0, TAU); c.stroke(); c.strokeStyle = C.ye; c.lineWidth = 2.5; c.beginPath(); c.arc(0, 0, 79, 0, TAU); c.stroke();
  c.beginPath(); c.moveTo(-44, 28); c.quadraticCurveTo(-16, 20, 0, 36); c.quadraticCurveTo(16, 20, 44, 28); c.lineTo(44, -22); c.quadraticCurveTo(16, -30, 0, -14); c.quadraticCurveTo(-16, -30, -44, -22); c.closePath(); c.stroke();
  stem(c, 0, -14, 0, 36, 0, 36, C.ye, 2.8); stem(c, -32, -8, -18, -10, -8, -2, C.ye3, 1.8); stem(c, 8, -2, 20, -10, 32, -8, C.ye3, 1.8);
  for (let i = 0; i < 5; i++) { const a = -Math.PI/2 + i * TAU/5; c.beginPath(); c.moveTo(Math.cos(a) * 24, -68 + Math.sin(a) * 24); c.lineTo(Math.cos(a + .25) * 35, -68 + Math.sin(a + .25) * 35); c.stroke(); }
  c.restore();
  // the top paper corner lifts with the closing gesture
  c.save(); c.translate(658, 133); c.rotate(.115 + Math.sin(t * .9) * .035);
  soft(c, 12, 14, 36, 20, .2, .16);
  cut(c, [[-28,-13],[12,-28],[27,-27],[9,-2]], C.paper, 2.4);
  stem(c, -24,-10, 7,-24, 12,-25, C.ink, 2.2); c.restore();
  // long cloth ribbon emerges from between the pages
  const frames = [];
  for (let i = 0; i <= 60; i++) { const u = i / 60, f = ribbonFrame(u, t); f.u = u; frames.push(f); }
  const shadowBand = frames.map(f => [f.x + 15, f.y + 18]);
  ribbonBand(c, frames.map(f => ({ ...f, x: f.x + 15, y: f.y + 18 })), 31, "rgba(58,43,32,.17)");
  ribbonBand(c, frames, u => 30 + 7 * Math.sin(u * Math.PI * 4 + .4), C.re2, "rgba(58,43,32,.55)", 1.3);
  ribbonBand(c, frames, u => 22 + 5 * Math.sin(u * Math.PI * 4 + .4), C.re, null);
  ribbonBand(c, frames, 4.5, C.ye, null);
  // twist facets, hems and bright stitches
  for (let i = 0; i < 60; i += 4) {
    const f = frames[i], twist = Math.cos(f.u * Math.PI * 4 + .4);
    if (twist < 0) {
      const a = frames[i], b = frames[i + 3], hw = 29;
      poly(c, [[a.x + a.nx * hw, a.y + a.ny * hw], [a.x - a.nx * hw, a.y - a.ny * hw], [b.x - b.nx * hw, b.y - b.ny * hw], [b.x + b.nx * hw, b.y + b.ny * hw]], "rgba(58,43,32,.21)");
    }
    if (i % 8 === 0) stem(c, f.x + f.nx * 22, f.y + f.ny * 22, f.x, f.y, f.x - f.nx * 22, f.y - f.ny * 22, "rgba(255,253,246,.24)", 1.3);
  }
  for (let i = 4; i < 58; i += 4) {
    const f = frames[i], hw = 25 + 5 * Math.sin(f.u * Math.PI * 4 + .4);
    stem(c, f.x + f.nx * (hw - 2), f.y + f.ny * (hw - 2), f.x + f.nx * (hw - 8), f.y + f.ny * (hw - 8), f.x + f.nx * (hw - 8), f.y + f.ny * (hw - 8), "rgba(255,247,205,.72)", 1.6);
    stem(c, f.x - f.nx * (hw - 2), f.y - f.ny * (hw - 2), f.x - f.nx * (hw - 8), f.y - f.ny * (hw - 8), f.x - f.nx * (hw - 8), f.y - f.ny * (hw - 8), "rgba(255,247,205,.72)", 1.6);
  }
  // bright seam runs once along the ribbon as it moves
  const gl = frames[Math.floor(((t * .07) % 1) * 60)], gh = 19;
  poly(c, [[gl.x + gl.nx * gh, gl.y + gl.ny * gh], [gl.x - gl.nx * gh, gl.y - gl.ny * gh], [gl.x - gl.nx * gh - 18, gl.y - gl.ny * gh - 18], [gl.x + gl.nx * gh - 18, gl.y + gl.ny * gh - 18]], "rgba(255,253,246,.24)");
  // forked ribbon ends
  const ef = frames[60];
  for (let k = 0; k < 2; k++) {
    const a = ef.ang + (k ? .24 : -.24), tx = Math.cos(a), ty = Math.sin(a), nx = -ty, ny = tx, len = 74;
    const base = [ef.x + ef.nx * (k ? 12 : -12), ef.y + ef.ny * (k ? 12 : -12)];
    const shape = [[base[0] + nx * 16, base[1] + ny * 16], [base[0] - nx * 16, base[1] - ny * 16], [base[0] + tx * len - nx * 15 + tx * 12, base[1] + ty * len - ny * 15 + ty * 12], [base[0] + tx * (len - 12), base[1] + ty * (len - 12)], [base[0] + tx * len + nx * 15 + tx * 12, base[1] + ty * len + ny * 15 + ty * 12], [base[0] + tx * len + nx * 16, base[1] + ty * len + ny * 16]];
    poly(c, shape.map(p => [p[0] + 10, p[1] + 12]), "rgba(58,43,32,.16)");
    poly(c, shape, C.re2, "rgba(58,43,32,.55)", 1.2);
    const inner = shape.map(p => [mix(ef.x, p[0], .82), mix(ef.y, p[1], .82)]);
    poly(c, inner, C.re, null);
  }
  // five hanging paper charms connect back to the earlier scenes
  [.16, .32, .48, .64, .80].forEach((u, i) => {
    const f = ribbonFrame(u, t);
    charm(c, i, f.x, f.y + 56, -.06 + i * .025, t, i);
  });
  // little stitched bow at the ribbon start
  cut(c, [[620,461],[666,448],[679,482],[635,495]], C.ye, 2.5);
  cut(c, [[641,474],[677,487],[661,518],[629,497]], C.re, 2.5);
  c.fillStyle = C.re2; c.beginPath(); c.arc(644, 477, 11, 0, TAU); c.fill(); c.strokeStyle = C.white; c.lineWidth = 2.5; c.stroke();
}

function drawCover(c, t) {
  closedBook(c, { x: 855, y: 330, w: 620, h: 600, rot: -.065, col: C.re, col2: C.re2, accent: C.ye, t, ribbon: false });
  // gold castle stamp pressed into the cloth below the title
  c.save(); c.translate(855, 330); c.rotate(-.065); rr(c, -310, -300, 620, 600, 18); c.clip(); c.translate(4, 238);
  const gold = c.createLinearGradient(-90, -34, 90, 34); gold.addColorStop(0, C.ye3); gold.addColorStop(.48, C.ye); gold.addColorStop(1, C.ye2);
  c.strokeStyle = gold; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 0, 112, 36, 0, 0, TAU); c.stroke();
  c.lineWidth = 1.5; c.setLineDash([3, 4]); c.beginPath(); c.ellipse(0, 0, 101, 29, 0, 0, TAU); c.stroke(); c.setLineDash([]);
  c.fillStyle = gold;
  poly(c, [[-74,17],[-74,-7],[-56,-7],[-56,17]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[-80,-7],[-65,-25],[-50,-7]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[-25,19],[-25,-8],[-11,-8],[-11,19]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[-33,-8],[0,-36],[33,-8]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[27,17],[27,-7],[45,-7],[45,-11],[52,-11],[52,-7],[68,-7],[68,17]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[22,-7],[46,-25],[73,-7]], gold, "rgba(58,43,32,.32)", 1);
  poly(c, [[-9,19],[-9,5],[0,-2],[9,5],[9,19]], C.re2, "rgba(255,238,184,.5)", 1);
  stem(c, 0, -36, 0, -49, 12, -44, C.ye3, 1.7);
  poly(c, [[0,-48],[12,-44],[0,-40]], C.ye3);
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU; c.fillStyle = i % 2 ? C.ye3 : C.ye; c.beginPath(); c.arc(Math.cos(a) * 120, Math.sin(a) * 39, 2.1, 0, TAU); c.fill(); }
  c.restore();
  // moving foil sheen on the cover, visible only along the cloth
  c.save(); c.translate(855, 330); c.rotate(-.065); rr(c, -310, -300, 620, 600, 18); c.clip();
  const sheen = ((t * 24 + 120) % 860) - 300;
  const sg = c.createLinearGradient(sheen - 80, 0, sheen + 80, 0);
  sg.addColorStop(0, "rgba(255,253,246,0)"); sg.addColorStop(.5, "rgba(255,253,246,.15)"); sg.addColorStop(1, "rgba(255,253,246,0)");
  c.fillStyle = sg; c.fillRect(-300, -290, 600, 580); c.restore();
  // blue ribbon bookmark curls over the lower edge onto the table
  const ax = 718, ay = 626, sway = Math.sin(t * 1.05) * 5;
  const pts = [[ax,ay],[678,644+sway*.5],[616,634-sway*.4],[552,645+sway*.3]];
  for (let k = 0; k < 3; k++) poly(c, pts.map(p => [p[0] + 8 + k * 3, p[1] + 8 + k * 3]), `rgba(58,43,32,${.15 - k * .04})`);
  const frames = pts.map((p, i) => { const q = pts[Math.min(pts.length - 1, i + 1)], o = pts[Math.max(0, i - 1)], dx = q[0]-o[0], dy = q[1]-o[1], len = Math.hypot(dx,dy)||1; return { x:p[0], y:p[1], nx:-dy/len, ny:dx/len, u:i/3 }; });
  ribbonBand(c, frames, u => 24 - u * 3, C.bl2, "rgba(58,43,32,.52)", 1.2);
  ribbonBand(c, frames, u => 17 - u * 2, C.bl, null);
  ribbonBand(c, frames, 3.3, C.ye, null);
  const end = pts[3];
  poly(c, [[end[0]-21,end[1]-5],[end[0]-1,end[1]-2],[end[0]-12,end[1]+22],[end[0]-27,end[1]+17]], C.bl2, "rgba(58,43,32,.52)", 1.1);
  poly(c, [[end[0]+20,end[1]+3],[end[0]+2,end[1]+2],[end[0]+12,end[1]+25],[end[0]+30,end[1]+22]], C.bl2, "rgba(58,43,32,.52)", 1.1);
  stem(c, end[0]-12, end[1]+4, end[0]+2, end[1]+8, end[0]+16, end[1]+4, C.ye3, 1.8);
  // soft shadow of the lifted cover at the bottom right
  soft(c, 1064, 637, 105, 22, -.14, .13);
}

function paintScene(c, n, t) {
  drawTable(c, t);
  if (n === 1) drawCover(c, t);
  else if (n === 2) drawCastle(c, t);
  else if (n === 3) { const target = clamp(ST.angleTarget ?? ST.angle, 0, 180); let v = ST.angleView ?? target; if (ST.angleAt > 0) { const k = clamp((performance.now() - ST.angleAt) / 240, 0, 1), e = live.ease(k); v = ST.angleStart + (target - ST.angleStart) * e; ST.angleView = v; if (k >= 1) ST.angleAt = 0; } drawAngle(c, t, v); }
  else if (n === 4) drawWhale(c, t, ST.pull);
  else if (n === 5) drawWheel(c, t, ST.season, ST.deg);
  else if (n === 6) drawTree(c, t, ST.door);
  else if (n === 7) drawRoute(c, t);
  else drawClose(c, t);
}

function paintCached(ctx, w, h, t, dt) {
  const cv = ctx.canvas, n = +cv.dataset.scene;
  let rec = PB_FRAME_CACHE.get(cv);
  if (!rec) { rec = { layer: document.createElement("canvas"), last: -1e9, wait: 0 }; PB_FRAME_CACHE.set(cv, rec); }
  const pw = cv.width, ph = cv.height, force = !pw || !ph || dt === 0 || rec.layer.width !== pw || rec.layer.height !== ph;
  if (!pw || !ph) return;
  if (rec.layer.width !== pw || rec.layer.height !== ph) { rec.layer.width = pw; rec.layer.height = ph; }
  const now = performance.now();
  if (force || now - rec.last >= rec.wait) {
    const started = performance.now();
    const x = rec.layer.getContext("2d");
    x.setTransform(pw / w, 0, 0, ph / h, 0, 0); x.clearRect(0, 0, w, h);
    x.save(); x.scale(w / 1280, h / 720); paintScene(x, n, t); x.restore();
    rec.last = performance.now();
    rec.wait = Math.min(90, Math.max(32, (rec.last - started) * 2.5));
  }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(rec.layer, 0, 0);
}

const CSS = shellCss(id, { a1: C.re, a2: C.bl, a3: C.ye, bg0: C.bg, bg1: C.paper, ink: C.ink, muted: C.ink2, line: "rgba(58,43,32,.22)", soft: C.paper2 },
  { display: '"Itim","Leelawadee UI",sans-serif', stage: 660, sans: '"Itim","Leelawadee UI",sans-serif' }) + String.raw`
${S} .slide{background:${C.bg};overflow:hidden}
${S} .pb-scene{position:absolute;left:0;top:0;width:1280px;height:720px;display:block;z-index:0;pointer-events:none}
${S} .content{z-index:2}
${S} .content>*{box-sizing:border-box}
${S} :is(h1,h2,h3){font-family:"Itim","Leelawadee UI",sans-serif;font-weight:700;color:${C.ink};line-height:1.34;letter-spacing:-.01em;margin:0}
${S} h1{font-size:96px}${S} h2{font-size:50px}${S} h3{font-size:28px}
${S} p{font:400 19px/1.55 "Itim","Leelawadee UI",sans-serif;color:${C.ink};margin:0}
${S} .pb-k{display:block;font:400 15px/1.35 "Chelsea Market","Itim",sans-serif;letter-spacing:.075em;color:${C.re2};margin-bottom:8px}
html${S}${S} .header{left:56px;top:24px;padding:0;margin:0;z-index:5}
${S} .header .brand{gap:10px}
${S} .header .mark{width:34px;height:34px;color:${C.re}}
${S} .brand-text strong{font:700 14px/1.35 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .brand-text span{font:400 14px/1.35 "Itim","Leelawadee UI",sans-serif;color:${C.ink2}}
html${S}${S} .footer{right:40px;color:${C.ink};font:400 14px/1.35 "Itim","Leelawadee UI",sans-serif;gap:20px}
@keyframes pbRise{0%{opacity:0;transform:translateY(28px) scale(.97)}65%{opacity:1;transform:translateY(-5px) scale(1.008)}100%{opacity:1;transform:none;filter:none}}
@keyframes pbWord{0%{opacity:0;transform:translateY(13px)}100%{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation:pbRise .82s cubic-bezier(.2,.78,.22,1) both}
${S} .slide.active [data-words] .w{animation:pbWord .64s cubic-bezier(.2,.78,.22,1) both}
${S} .pb1 .pb-copy1{left:54px;top:216px;width:414px}
${S} .pb1 .pb-copy1 p{font-size:20px;line-height:1.58}
${S} .pb1 .pb-note{margin-top:16px;font-size:18px;color:${C.ink2}}
${S} .pb-cover1{position:absolute;left:625px;top:182px;width:460px;height:330px;display:flex;align-items:center;justify-content:center;transform:rotate(-3.72deg);transform-origin:50% 50%}
${S} .pb-cover1 h1{font-size:104px;line-height:1.34;text-align:center;color:#fffaf0;text-shadow:0 4px 0 rgba(58,43,32,.30),0 0 2px rgba(58,43,32,.42)}
${S} .pb-title2{left:188px;top:188px;width:320px}
${S} .pb-title2 h2{font-size:46px}
${S} .pb-lead2{left:188px;top:346px;width:302px}
${S} .pb-lead2 p{font-size:18px;line-height:1.5}
${S} .pb-goals2{left:188px;top:414px;width:288px;margin:0;padding:0;list-style:none}
${S} .pb-goals2 li{display:grid;grid-template-columns:34px 1fr;gap:8px;align-items:baseline;padding:5px 0;border-bottom:1px solid rgba(58,43,32,.22);font:400 18px/1.35 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .pb-goals2 b{font:400 23px/1 "Chelsea Market","Itim",sans-serif;color:${C.re2}}
${S} .pb-title3{left:188px;top:188px;width:322px}
${S} .pb-title3 h2{font-size:46px}
${S} .pb-angle3{left:190px;top:352px;width:148px;display:flex;align-items:flex-end;gap:1px;white-space:nowrap}
${S} .pb-angle3 b{font:700 76px/1.02 "Itim","Leelawadee UI",sans-serif;color:${C.re};letter-spacing:-.02em}
${S} .pb-angle3 span{font:700 24px/1.1 "Itim","Leelawadee UI",sans-serif;color:${C.ink2};padding-bottom:7px;margin-left:0}
${S} .pb-say3{position:absolute;left:334px;top:356px;width:164px;font:400 18px/1.45 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .pb-rail3{position:absolute;left:190px;top:478px;width:306px;height:58px;touch-action:none}
${S} .pb-rail3::before,${S} .pb-pull4::before{content:"";position:absolute;left:0;right:0;top:26px;height:5px;border-radius:4px;background:linear-gradient(90deg,${C.ye},${C.re});box-shadow:0 2px 0 rgba(58,43,32,.20)}
${S} .pb-knob{position:absolute;left:var(--p,50%);top:2px;width:48px;height:48px;margin-left:-24px;border-radius:50%;border:3px solid ${C.ink};background:radial-gradient(circle at 38% 32%,#fff8de,${C.ye} 52%,${C.ye2});box-shadow:0 4px 0 rgba(58,43,32,.24);cursor:grab}
${S} .pb-knob::after{content:"";position:absolute;inset:12px;border-radius:50%;border:2px solid ${C.re2};background:rgba(255,253,246,.45)}
${S} .pb-knob:focus-visible,${S} .pb-wheel:focus-visible,${S} .pb-door:focus-visible,${S} .pb-seasonBtns button:focus-visible{outline:4px solid ${C.bl};outline-offset:4px}
${S} .pb-rl3{position:absolute;top:544px;width:118px;font:400 15px/1.3 "Itim","Leelawadee UI",sans-serif;color:${C.ink2}}
${S} .pb-rl3.l{left:190px}${S} .pb-rl3.r{left:378px;text-align:right}
${S} .pb-title4{left:188px;top:188px;width:320px}
${S} .pb-title4 h2{font-size:46px}
${S} .pb-lead4{left:188px;top:344px;width:302px}
${S} .pb-lead4 p{font-size:18px;line-height:1.5}
${S} .pb-facts4{left:188px;top:410px;width:308px;display:grid;grid-template-columns:1fr 1fr;gap:6px 12px;margin:0;padding:0;list-style:none}
${S} .pb-facts4 li{padding-left:8px;border-left:3px solid ${C.bl}}
${S} .pb-facts4 b{display:block;font:700 17px/1.35 "Itim","Leelawadee UI",sans-serif;color:${C.bl2};margin:0}
${S} .pb-whaleSay{position:absolute;left:188px;top:480px;width:302px;font:400 18px/1.45 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .pb-pull4{position:absolute;left:188px;top:534px;width:302px;height:58px;touch-action:none}
${S} .pb-title5{left:188px;top:188px;width:320px}
${S} .pb-title5 h2{font-size:46px}
${S} .pb-season5{left:188px;top:348px;width:306px}
${S} .pb-season5 b{display:block;font:700 50px/1.24 "Itim","Leelawadee UI",sans-serif;color:${C.re};letter-spacing:-.02em}
${S} .pb-season5 p{font-size:18px;line-height:1.5;margin-top:4px;width:300px}
${S} .pb-seasonBtns{left:188px;top:474px;width:306px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
${S} .pb-seasonBtns button{min-height:50px;padding:0 6px;border:2px solid rgba(58,43,32,.40);border-radius:6px;background:${C.paper};color:${C.ink};font:400 16px/1 "Itim","Leelawadee UI",sans-serif;cursor:pointer;box-shadow:0 3px 0 rgba(58,43,32,.15)}
${S} .pb-seasonBtns button:nth-child(3n+1){border-bottom-color:${C.bl}}${S} .pb-seasonBtns button:nth-child(3n+2){border-bottom-color:${C.gr}}${S} .pb-seasonBtns button:nth-child(3n){border-bottom-color:${C.re}}
${S} .pb-seasonBtns button[aria-pressed=true]{background:${C.ink};color:${C.white};transform:translateY(-2px);box-shadow:0 5px 0 rgba(58,43,32,.20)}
${S} .pb-wheel{position:absolute;left:678px;top:128px;width:444px;height:444px;border-radius:50%;background:none;border:0;cursor:grab;touch-action:none}
${S} .pb-wheel::before,${S} .pb-wheel::after{display:none}
${S} .pb-title6{left:188px;top:188px;width:320px}
${S} .pb-title6 h2{font-size:46px}
${S} .pb-say6{position:absolute;left:188px;top:352px;width:304px;font:400 19px/1.55 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .pb-doors6{position:absolute;left:0;top:0;width:1280px;height:660px;pointer-events:none}
${S} .pb-slot{position:absolute;width:58px;height:68px;perspective:420px;pointer-events:auto;border-radius:29px 29px 5px 5px;background:radial-gradient(circle at 50% 40%,#fff2b4 0 24%,${C.ye} 58%,${C.ye2} 100%);box-shadow:inset 0 0 0 3px rgba(58,43,32,.78),0 5px 0 rgba(58,43,32,.22)}
${S} .pb-slot::before{content:"";position:absolute;left:9px;right:9px;top:9px;bottom:8px;border-radius:24px 24px 3px 3px;border:2px solid rgba(58,43,32,.30);box-shadow:inset 0 12px 18px rgba(255,253,246,.62)}
${S} .pb-slot.s1{left:816px;top:303px}${S} .pb-slot.s2{left:743px;top:382px}${S} .pb-slot.s3{left:893px;top:384px}${S} .pb-slot.s4{left:764px;top:467px}${S} .pb-slot.s5{left:895px;top:463px}
${S} .pb-door{position:absolute;inset:0;width:100%;height:100%;z-index:2;padding:0;border:0;background:none;color:${C.white};font:700 22px/1 "Itim","Leelawadee UI",sans-serif;cursor:pointer;perspective:420px;transform-style:preserve-3d;box-shadow:none}
${S} .pb-doorFace{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;border:3px solid ${C.ink};border-radius:29px 29px 5px 5px;background:repeating-linear-gradient(90deg,${C.ink2} 0 7px,${C.re2} 7px 14px,${C.ink2} 14px 21px);transform-origin:left center;transition:transform .46s cubic-bezier(.2,.86,.24,1);box-shadow:0 4px 0 rgba(58,43,32,.24);backface-visibility:hidden}
${S} .pb-slot:nth-child(2) .pb-doorFace{background:repeating-linear-gradient(90deg,${C.bl2} 0 7px,${C.bl} 7px 14px,${C.bl2} 14px 21px)}
${S} .pb-slot:nth-child(3) .pb-doorFace{background:repeating-linear-gradient(90deg,${C.gr2} 0 7px,${C.gr} 7px 14px,${C.gr2} 14px 21px)}
${S} .pb-slot:nth-child(4) .pb-doorFace{background:repeating-linear-gradient(90deg,${C.ye2} 0 7px,${C.ye} 7px 14px,${C.ye2} 14px 21px);color:${C.ink}}
${S} .pb-slot:nth-child(5) .pb-doorFace{background:repeating-linear-gradient(90deg,${C.re2} 0 7px,${C.re} 7px 14px,${C.re2} 14px 21px)}
${S} .pb-door[aria-pressed=true] .pb-doorFace{transform:rotateY(-62deg);box-shadow:6px 3px 0 rgba(58,43,32,.17)}
${S} .pb-title7{left:188px;top:188px;width:320px}
${S} .pb-title7 h2{font-size:46px}
${S} .pb-lead7{left:188px;top:344px;width:302px}
${S} .pb-lead7 p{font-size:18px;line-height:1.5}
${S} .pb-stops7{left:188px;top:408px;width:280px;margin:0;padding:0;list-style:none}
${S} .pb-stops7 li{display:grid;grid-template-columns:34px 1fr;gap:10px;align-items:baseline;padding:4px 0;border-bottom:1px solid rgba(58,43,32,.18);font:400 18px/1.35 "Itim","Leelawadee UI",sans-serif;color:${C.ink}}
${S} .pb-stops7 b{font:400 21px/1 "Chelsea Market","Itim",sans-serif;color:${C.re2}}
${S} .pb-title8{left:742px;top:144px;width:450px}
${S} .pb-title8 h2{font-size:60px}
${S} .pb-lead8{left:742px;top:372px;width:414px}
${S} .pb-lead8 p{font-size:20px;line-height:1.58}
@media(max-width:720px){
  ${S} .slide{display:grid;grid-template-columns:1fr;padding:0!important;background:${C.bg};overflow:visible}
  ${S} .pb-scene{position:relative;left:auto;top:auto;width:100%;height:auto;aspect-ratio:16/9;order:0}
  html${S}${S} .header{position:relative!important;inset:auto!important;order:1;width:auto;height:auto;margin:0;padding:12px 22px;background:${C.bg};transform:none!important}
  ${S} .content{position:relative!important;inset:auto!important;order:2;height:auto;display:flex;flex-direction:column;gap:0;padding:0}
  ${S} .content>*{position:relative!important;inset:auto!important;left:auto!important;right:auto!important;top:auto!important;width:auto!important;height:auto!important;margin:0;padding:12px 22px;transform:none!important}
  html${S}${S} .footer{position:relative!important;inset:auto!important;order:3;width:auto;height:auto;padding:12px 22px;background:${C.bg};flex-wrap:wrap;gap:6px 16px;font-size:14px}
  ${S} h1{font-size:50px}${S} h2{font-size:34px}${S} h3{font-size:24px}
  ${S} p{font-size:18px!important;line-height:1.55!important}
  ${S} .pb-cover1{height:auto;display:block;transform:none!important;padding:16px 22px 4px}
  ${S} .pb-cover1 h1{color:${C.ink};text-shadow:none;font-size:50px;text-align:left}
  ${S} .pb-angle3 b{font-size:76px}
  ${S} .pb-angle3 span{font-size:24px}
  ${S} .pb-goals2{padding-bottom:18px}
  ${S} .pb-facts4{width:auto!important;grid-template-columns:1fr 1fr!important;gap:12px;padding-top:6px}
  ${S} .pb-facts4 span{font-size:16px!important}
  ${S} .pb-seasonBtns{width:auto!important;grid-template-columns:repeat(3,minmax(0,1fr))!important}
  ${S} .pb-seasonBtns button{min-height:56px;font-size:16px}
  ${S} .pb-wheel{width:242px!important;height:242px!important;margin:16px auto 10px!important;background:conic-gradient(from var(--r,0deg),${C.bl3} 0 60deg,${C.gr3} 60deg 120deg,${C.ye3} 120deg 180deg,${C.paper2} 180deg 240deg,${C.ye} 240deg 300deg,${C.white} 300deg 360deg);border:5px solid ${C.ink};box-shadow:0 7px 0 rgba(58,43,32,.22),0 13px 24px rgba(58,43,32,.15)}
  ${S} .pb-wheel::before{display:block;content:"";position:absolute;left:50%;top:50%;width:66px;height:66px;margin:-33px;border-radius:50%;border:4px solid ${C.white};background:radial-gradient(circle,${C.re} 0 34%,${C.ye} 35% 100%);box-shadow:0 0 0 2px ${C.ink}}
  ${S} .pb-wheel::after{display:block;content:"";position:absolute;left:50%;top:-12px;margin-left:-12px;border-left:12px solid transparent;border-right:12px solid transparent;border-top:24px solid ${C.ye};filter:drop-shadow(0 2px 0 ${C.ink})}
  ${S} .pb-doors6{width:auto!important;height:auto!important;display:grid;grid-template-columns:repeat(5,minmax(54px,1fr));gap:10px;align-items:end;justify-items:center;padding-top:4px!important;pointer-events:auto}
  ${S} .pb-slot{position:relative!important;left:auto!important;top:auto!important;width:58px;height:68px}
  ${S} .pb-rl3{position:relative!important;display:inline-block;width:auto!important;top:auto!important;left:auto!important;padding:0 22px 12px!important;font-size:15px!important}
  ${S} .pb-rl3.r{margin-left:90px}
  ${S} .pb-rail3,${S} .pb-pull4{height:64px!important;touch-action:none}
  ${S} .pb-title8{padding-top:12px!important}
}
`;

const SLIDES = [
  s(1, "ปกนิทาน", `<div class="pb-copy1" data-animate><span class="pb-k">EDUCATION · POP-UP</span><p>หนังสือเล่มนี้ไม่ได้ถูกอ่านอย่างเดียว ทุกหน้ามีกระดาษพับที่ยืนขึ้นมาเล่าเรื่องให้เด็ก ๆ เห็นจริง</p><p class="pb-note">หนึ่งรอยพับ หนึ่งฉาก และอีกห้าตอนที่รอให้เด็กเปิดเอง</p></div>
    <div class="pb-cover1"><h1 data-words>นิทานที่<br>ลุกขึ้นได้</h1></div>`),
  s(2, "ปราสาทสามหอ", `<div class="pb-title2" data-animate><span class="pb-k">บทที่ 1 · THREE GOALS</span><h2 data-words>ปราสาทสามหอ<br>สามเป้าหมาย</h2></div>
    <div class="pb-lead2" data-animate><p>หอคอยสามหลังผุดขึ้นจากรอยพับ แต่ละหลังแทนเป้าหมายหนึ่งข้อ</p></div>
    <ol class="pb-goals2" data-animate><li><b>01</b><span>กล้าถาม</span></li><li><b>02</b><span>ลงมือทำ</span></li><li><b>03</b><span>เล่าต่อ</span></li></ol>`),
  s(3, "เปิดหน้าหนังสือ", `<div class="pb-title3" data-animate><span class="pb-k">PAGE ANGLE</span><h2 data-words>เปิดหน้ากระดาษ<br>ให้หอตั้งตรง</h2></div>
    <div class="pb-angle3" data-animate><b id="pbAngleVal">90</b><span>°</span></div>
    <p class="pb-say3" id="pbAngleSay" aria-live="polite">ที่ 90 องศา ปราสาททั้งสามตั้งตรง</p>
    <div class="pb-rail3" id="pbAngleRail"><div class="pb-knob" id="pbAngleKnob"></div></div>
    <p class="pb-rl3 l">พับราบ</p><p class="pb-rl3 r">ตั้งตรง</p>`),
  s(4, "วาฬกระดาษ", `<div class="pb-title4" data-animate><span class="pb-k">PULL TAB · SEA</span><h2 data-words>แท็บกระดาษ<br>พาวาฬโผล่พ้นน้ำ</h2></div>
    <p class="pb-lead4" data-animate>ทะเลกระดาษสี่ชั้นเปิดช่องให้วาฬค่อย ๆ เงยขึ้นมาหายใจ</p>
    <ul class="pb-facts4" data-animate><li><b>เลี้ยงลูกด้วยนม</b></li><li><b>หายใจด้วยปอด</b></li><li><b>หางแยกสองแฉก</b></li><li><b>ผิวเรียบไม่มีเกล็ด</b></li></ul>
    <p class="pb-whaleSay" id="pbWhaleSay" aria-live="polite">หลังค่อมขึ้นพ้นผิวน้ำแล้ว</p>
    <div class="pb-pull4" id="pbPullRail"><div class="pb-knob" id="pbPullKnob"></div></div>`),
  s(5, "วงล้อหกฤดู", `<div class="pb-title5" data-animate><span class="pb-k">WHEEL · SIX SEASONS</span><h2 data-words>หมุนหน้าต่าง<br>ดูหกฤดูในนิทาน</h2></div>
    <div class="pb-season5" data-animate><b id="pbSeasonName">ฝนแรก</b><p id="pbSeasonSay">เมฆสีฟ้าโปรยฝนลงทุ่งหลังบ้าน</p></div>
    <div class="pb-seasonBtns" id="pbSeasonBtns" role="group" aria-label="เลือกฤดูในวงล้อ"><button type="button" aria-label="ฤดูฝนแรก">ฝนแรก</button><button type="button" aria-label="ฤดูดอกผลิ">ดอกผลิ</button><button type="button" aria-label="ฤดูแดดทอง">แดดทอง</button><button type="button" aria-label="ฤดูทะเลหมอก">ทะเลหมอก</button><button type="button" aria-label="ฤดูใบร่วง">ใบร่วง</button><button type="button" aria-label="ฤดูหิมะโปรย">หิมะโปรย</button></div>
    <div class="pb-wheel" id="pbWheel"></div>`),
  s(6, "ต้นไม้ห้าประตู", `<div class="pb-title6" data-animate><span class="pb-k">FIVE FLAPS</span><h2 data-words>ต้นไม้ต้นเดียว<br>ซ่อนห้าประตู</h2></div>
    <p class="pb-say6" id="pbDoorSay" aria-live="polite">ประตูหลังรากเปิดสู่ห้องนิทาน</p>
    <div class="pb-doors6" id="pbDoors6" role="group" aria-label="ประตูทั้งห้าในต้นไม้"><div class="pb-slot s1"><button class="pb-door" type="button" aria-label="ประตูที่ 1 ห้องนิทาน"><span class="pb-doorFace">1</span></button></div><div class="pb-slot s2"><button class="pb-door" type="button" aria-label="ประตูที่ 2 ห้องสีน้ำ"><span class="pb-doorFace">2</span></button></div><div class="pb-slot s3"><button class="pb-door" type="button" aria-label="ประตูที่ 3 ห้องดนตรี"><span class="pb-doorFace">3</span></button></div><div class="pb-slot s4"><button class="pb-door" type="button" aria-label="ประตูที่ 4 ห้องดาว"><span class="pb-doorFace">4</span></button></div><div class="pb-slot s5"><button class="pb-door" type="button" aria-label="ประตูที่ 5 ห้องครัว"><span class="pb-doorFace">5</span></button></div></div>`),
  s(7, "ถนนพับสองหน้า", `<div class="pb-title7" data-animate><span class="pb-k">FOLD-OUT ROUTE</span><h2 data-words>ถนนพับยาว<br>ข้ามสองหน้า</h2></div>
    <p class="pb-lead7" data-animate>จากบ้านผ่านทุ่งนา สะพาน ตลาด ถึงโรงเรียนปลายทาง</p>
    <ol class="pb-stops7" data-animate><li><b>01</b><span>บ้านเรา</span></li><li><b>02</b><span>ทุ่งข้าว</span></li><li><b>03</b><span>สะพาน</span></li><li><b>04</b><span>ตลาด</span></li><li><b>05</b><span>โรงเรียน</span></li></ol>`),
  s(8, "จบบท", `<div class="pb-title8" data-animate><span class="pb-k">THE END</span><h2 data-words>ปิดปกวันนี้<br>เปิดเรื่องใหม่พรุ่งนี้</h2></div>
    <div class="pb-lead8" data-animate><p>หนังสือเงียบลงแล้ว แต่ห้าตอนที่ลุกขึ้นจะอยู่ในความจำของนักเรียนไปอีกนาน</p></div>`),
].join("");

const DRAW_SRC = [
  "const C=" + JSON.stringify(C) + ";",
  "const TAU=Math.PI*2;",
  "const clamp=" + clamp.toString() + ";",
  "const rnd=" + rnd.toString() + ";",
  "const mix=" + mix.toString() + ";",
  "const rad=" + rad.toString() + ";",
  "const SEASONS=" + JSON.stringify(SEASONS) + ";",
  "const DOORS=" + JSON.stringify(DOORS) + ";",
  "const ROUTE_PTS=" + JSON.stringify(ROUTE_PTS) + ";",
  "const RIB_PTS=" + JSON.stringify(RIB_PTS) + ";",
  "const ST={angle:90,angleView:90,angleStart:90,angleTarget:90,angleAt:0,pull:62,season:0,deg:0,door:0};",
  "const PB_FRAME_CACHE=new WeakMap();",
  poly.toString(), cut.toString(), soft.toString(), cast.toString(), rr.toString(), stem.toString(), leaf.toString(), cloud.toString(),
  drawTable.toString(), openBook.toString(), closedBook.toString(), tower.toString(), littleTree.toString(), drawCastle.toString(),
  cutPath.toString(), drawAngle.toString(), waterBand.toString(), drawWhale.toString(),
  seasonPainting.toString(), drawWheel.toString(), drawTree.toString(), routeAt.toString(), routeFrame.toString(), house.toString(), vehicle.toString(), drawRoute.toString(),
  ribbonAt.toString(), ribbonFrame.toString(), ribbonBand.toString(), charm.toString(), drawClose.toString(), drawCover.toString(), paintScene.toString(), paintCached.toString(),
  "live.canvas('.pb-scene',function(ctx,w,h,t,p,dt){paintCached(ctx,w,h,t,dt);},{rest:4});"
].join("\n");

const INTERACTION = String.raw`
{
  const $ = id => document.getElementById(id);
  const redraw = n => {
    const c = document.querySelector('.pb-scene[data-scene="' + n + '"]');
    if (c && c.redraw) c.redraw();
  };
  const angleKnob = $("pbAngleKnob"), angleRail = $("pbAngleRail");
  const showAngle = function(v, quiet){
    ST.angle = ST.angleTarget = v;
    ST.angleStart = ST.angleView ?? v;
    ST.angleAt = live.still() ? 0 : performance.now();
    if (live.still()) ST.angleView = v;
    angleKnob.style.setProperty("--p", (v / 180 * 100) + "%");
    const deg = Math.round(v);
    $("pbAngleVal").textContent = String(deg);
    let t;
    if (v <= 30) t = "หน้ากระดาษยังราบ เงาทอดข้ามรอยพับ";
    else if (v <= 65) t = "กระดาษเริ่มเงยขึ้นทีละชั้น";
    else if (deg === 90) t = "ที่ 90 องศา ปราสาททั้งสามตั้งตรง";
    else if (v < 90) t = "ที่ " + deg + " องศา ปราสาทกำลังตั้งขึ้น";
    else if (v <= 105) t = "ที่ " + deg + " องศา ปราสาทเอียงเลยจุดตั้งตรง";
    else if (v <= 150) t = "เลยจุดตั้งตรง เงาเริ่มเอนกลับ";
    else t = "พับสุดทาง ภาพกลับไปราบบนหน้าคู่";
    $("pbAngleSay").textContent = t;
    if (!quiet) live.say(t);
    redraw(3);
  };
  live.drag(angleKnob, { label: "มุมเปิดหน้ากระดาษ", min: 0, max: 180, step: 5, value: 90, track: angleRail, axis: "x", text: function(v){ return "มุม " + Math.round(v) + " องศา"; }, input: function(v, quiet){ showAngle(v, quiet); } });

  const pullKnob = $("pbPullKnob"), pullRail = $("pbPullRail");
  const showPull = function(v, quiet){
    ST.pull = v;
    pullKnob.style.setProperty("--p", v + "%");
    let t = "หลังค่อมขึ้นพ้นผิวน้ำแล้ว";
    if (v < 20) t = "วาฬยังอยู่ใต้คลื่นกระดาษ";
    else if (v < 45) t = "เงาหลังค่อมเริ่มขยับเข้ามาใกล้ผิวน้ำ";
    else if (v < 80) t = "หลังค่อมขึ้นพ้นผิวน้ำแล้ว";
    else t = "วาฬขึ้นเต็มตัวและพ่นน้ำเหนือทะเลกระดาษ";
    $("pbWhaleSay").textContent = t;
    if (!quiet) live.say(t);
    if (live.still()) redraw(4);
  };
  live.drag(pullKnob, { label: "ระดับการยกวาฬ", min: 0, max: 100, step: 2, value: 62, track: pullRail, axis: "x", text: function(v){ return "ยกวาฬ " + Math.round(v) + " เปอร์เซ็นต์"; }, input: function(v, quiet){ showPull(v, quiet); } });

  const wheelEl = $("pbWheel"), seasonBox = $("pbSeasonBtns");
  const showSeason = function(i, deg, quiet){
    ST.season = i; ST.deg = deg;
    wheelEl.style.setProperty("--r", (-deg) + "deg");
    $("pbSeasonName").textContent = SEASONS[i].n;
    $("pbSeasonSay").textContent = SEASONS[i].d;
    const bs = seasonBox.querySelectorAll("button");
    for (let k = 0; k < bs.length; k++) bs[k].setAttribute("aria-pressed", k === i ? "true" : "false");
    const msg = "วงล้ออยู่ที่ฤดู" + SEASONS[i].n + " " + SEASONS[i].d;
    if (!quiet) live.say(msg);
    if (live.still()) redraw(5);
  };
  const wheelCtl = live.drag(wheelEl, { label: "วงล้อหกฤดู", min: 0, max: 360, step: 60, value: 0, axis: "turn", from: 0, sweep: 360, text: function(v){ const i = ((Math.round(v / 60) % 6) + 6) % 6; return "ฤดู" + SEASONS[i].n + " " + v + " องศา"; }, input: function(v, quiet){ const i = ((Math.round(v / 60) % 6) + 6) % 6; showSeason(i, v, quiet); } });
  live.pick(seasonBox, function(i){ wheelCtl.set(i * 60); }, 0);

  const DOOR_TEXT = [
    "ประตูหลังรากเปิดสู่ห้องนิทาน",
    "ห้องสีน้ำมีจานสีและกระดาษเช็ดมือ",
    "ห้องดนตรีมีกลองกับระนาดไม้ไผ่",
    "ห้องดาวมีโคมกระดาษห้าดวง",
    "ห้องครัวอบขนมปังไว้รอเพื่อน"
  ];
  live.pick($("pbDoors6"), function(i){
    ST.door = i;
    $("pbDoorSay").textContent = DOOR_TEXT[i];
    live.say(DOOR_TEXT[i]);
    if (live.still()) redraw(6);
  }, 0);
}
`;

const SCRIPT = liveJs + "\n" + DRAW_SRC + "\n" + INTERACTION;
const minifyScript = src => {
  let out = "", quote = "", i = 0, pending = false;
  const word = ch => !!ch && /[A-Za-z0-9_$\u0080-\uffff]/.test(ch);
  const canRegex = () => {
    const t = out.trimEnd(), last = t[t.length - 1] || "";
    if (!t || "=(:,[!&|?{};".includes(last)) return true;
    return /(?:^|[^A-Za-z0-9_$])(?:return|throw|case|delete|void|typeof|yield|await|new|in|of|instanceof)$/.test(t);
  };
  while (i < src.length) {
    const ch = src[i], next = src[i + 1];
    if (quote) {
      out += ch;
      if (ch === "\\" && i + 1 < src.length) out += src[++i];
      else if (ch === quote) quote = "";
      i++; continue;
    }
    if (ch === "/" && next === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) i++; i += 2; continue; }
    if (ch === "/" && next === "/") { i += 2; while (i < src.length && src[i] !== "\n" && src[i] !== "\r") i++; continue; }
    if (ch === '"' || ch === "'" || ch === "`") {
      if (pending && (word(out[out.length - 1]) || /(?:return|throw|case|yield|await)$/.test(out))) out += " ";
      pending = false; quote = ch; out += ch; i++; continue;
    }
    if (ch === "/" && canRegex()) {
      if (pending && (word(out[out.length - 1]) || /(?:return|throw|case|yield|await)$/.test(out))) out += " ";
      pending = false; out += ch; i++;
      let bracket = false;
      while (i < src.length) {
        const q = src[i]; out += q;
        if (q === "\\" && i + 1 < src.length) { out += src[++i]; i++; continue; }
        if (q === "[") bracket = true; else if (q === "]") bracket = false;
        else if (q === "/" && !bracket) { i++; while (i < src.length && /[a-z]/i.test(src[i])) out += src[i++]; break; }
        i++;
      }
      continue;
    }
    if (/\s/.test(ch)) { pending = true; i++; continue; }
    if (pending) { if (word(out[out.length - 1]) && word(ch)) out += " "; pending = false; }
    out += ch; i++;
  }
  return out.trim();
};
const packScript = src => `(()=>{const b=atob("${deflateRawSync(Buffer.from(src)).toString("base64")}"),u=Uint8Array.from(b,c=>c.charCodeAt(0));new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("deflate-raw"))).text().then(t=>{const s=document.createElement("script");s.textContent=t;document.head.appendChild(s)})})()`;

export default {
  id, name: "Pop-Up Book", category: "education", register: "education", transition: "page",
  fonts: "https://fonts.googleapis.com/css2?family=Chelsea+Market&family=Itim&display=swap",
  icons: [["book-open-text", "fill"]],
  routing: {
    useWhen: "เล่าเรื่องการเรียนรู้ด้วยภาพสำหรับเด็กหรือห้องเรียนที่ต้องการให้เนื้อหาลุกขึ้นจากหน้ากระดาษ",
    fonts: "Chelsea Market EN · Itim TH",
    grammar: "หนังสือป๊อปอัปมุมสูง เปิดกลางเล่ม มีชั้นกระดาษหนา ขอบตัดสีขาวและเงาซ้อน วัตถุลุกขึ้นจากรอยพับและตอบสนองการควบคุม ข้อความอยู่บนพื้นที่หน้ากระดาษที่สงบ",
    avoid: "รายงานหนาแน่น ตารางธุรกิจ ภาพถ่ายสินค้า และเนื้อหาที่ไม่มีลำดับเรื่อง"
  },
  css: CSS,
  slides: SLIDES,
  script: packScript(minifyScript(SCRIPT))
};
