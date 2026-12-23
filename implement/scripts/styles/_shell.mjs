// Neutral base for the expansion styles: tokens, engine ornaments off, readable defaults.
// It holds no composition on purpose. Every style draws its own frame and slides (../design/references/expansion-compositions.md).
// To move the header or footer, write html${S}${S} .header / .footer in the style: the shared safety css comes later
// and beats a single html${S}. Phones always get the plain header, so keep its colours out of ink-on-dark there.
// stage: height in px left for .content above the footer strip (e.g. 656).
export function shellCss(id, p, { display, sans, stage = 0 }) {
  const S = `[data-style="${id}"]`;
  return `
html${S}{--a1:${p.a1};--a2:${p.a2};--a3:${p.a3};--grad:linear-gradient(${p.a1},${p.a1});--bg0:${p.bg0};--bg1:${p.bg1};--ink:${p.ink};--muted:${p.muted};--line:${p.line};--glass:${p.bg1};--soft:${p.soft};--slide-bg:${p.bg0};--hdr-ink:${p.ink};--hdr-muted:${p.muted};--sans:${sans};--display:${display}}
${S} .bg{background:${p.bg0}}
${S} .bg::before,${S} .bg::after,${S} .slide::before,${S} .slide::after,${S} .orb,${S} .aurora,${S} .spot,${S} .pt,${S} .grain,${S} .vignette,${S} .scene-decor{display:none}
${S} .slide{background:var(--slide-bg);color:var(--ink)}
${S} .content{max-width:none}
${S} :is(h1,h2,h3){font-family:var(--display);line-height:1.34;letter-spacing:0;margin:0;color:inherit;max-width:none}
${S} :is(p,li,td,th){line-height:1.55}
${S} .content :is(p,li,td,small,figcaption){color:inherit}
${S} p{margin:0}
${S} .mark{background:none;box-shadow:none;border:0;color:var(--ink)}
${S} .d{display:block;overflow:visible}
@keyframes ${id}In{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none;filter:none}}
${S} .slide.active [data-animate]{animation-name:${id}In}
${S} .slide.active [data-words] .w{animation-name:${id}In}
${stage ? `/* 1280px canvas: direct children of .content are placed with left/top/width in px; phones and portrait tablets get one column */
${S} .slide{padding:0;display:block}
${S} .content{position:absolute;inset:0 0 ${720 - stage}px;display:block;padding:0;margin:0;z-index:1}
${S} .content>*{position:absolute;box-sizing:border-box}
html${S}${S} .header{position:absolute;margin:0;z-index:4}
html${S}${S} .footer{position:absolute;left:auto;top:auto;right:40px;bottom:0;width:auto;height:${720 - stage}px;margin:0;padding:0;border:0;gap:24px;align-items:center;font-size:13px}
@media(max-width:720px){
  ${S} .slide{display:grid;padding:16px 0 0}
  html${S}${S}${S} .header{position:relative;inset:auto;width:auto;height:auto;transform:none;padding:0 22px 14px;background:none}
  ${S} .content{position:relative;inset:auto;height:auto;display:flex;flex-direction:column;align-items:stretch;gap:0}
  ${S} .content>*{position:relative!important;inset:auto!important;width:auto!important;flex:none;padding:14px 22px}
  html${S}${S}${S} .footer{position:relative;inset:auto;width:auto;height:auto;padding:14px 22px;justify-content:space-between}
}` : ""}
`;
}
// back: a full 1280x720 layer behind everything (canvas, svg); it stays outside .content so the footer height does not cut it.
// One slide. The engine, QA and export need .header, .content and .footer; where they sit is up to the style's css.
export const slide = ({ cls = "", mark = "", brand, section, kicker = "", foot, n, total, back = "" }, body, first = false) => `
<section class="slide ${cls}${first ? " active" : ""}">${back ? `
  ${back}` : ""}
  <div class="header"><div class="brand"><div class="mark">${mark}</div><div class="brand-text"><strong>${brand}</strong><span>${section}</span></div></div>${kicker ? `<div class="kicker">${kicker}</div>` : ""}</div>
  <div class="content">${body}</div>
  <div class="footer"><span>${foot}</span><span>${String(n).padStart(2, "0")} / ${String(total).padStart(2, "0")}</span></div>
</section>`;
