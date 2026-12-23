// A fictional topographic plate. Closed contour families follow the same ridges
// at different elevations. No map tiles, dependencies or network requests.
const ridge = (cx,cy,rx,ry,turn,n) => {
  const rings = Array.from({length:n}, (_,j) => {
    const r = (j+1)/n;
    const pts = Array.from({length:56}, (_,k) => {
      const a = k*Math.PI/28;
      const q = r*(1 + .11*Math.sin(3*a+cx) + .085*Math.cos(5*a+r*2) + .035*Math.sin(9*a+cy) + .026*Math.cos(14*a+r));
      return Math.round(rx*(q*Math.cos(a) + .13*r)) + ',' + Math.round(ry*(q*Math.sin(a) + .21*Math.sin(r*4)));
    });
    return '<polygon stroke-width="'+(j%5===0?1.6:.8)+'" points="'+pts.join(' ')+'"/>';
  });
  return '<g transform="translate('+cx+' '+cy+') rotate('+turn+')">'+rings.join('')+'</g>';
};
export const relief = `<svg viewBox="0 0 690 494" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <g fill="none" stroke="currentColor" opacity=".4">
    ${ridge(120,60,237,152,-38,20)}
    ${ridge(605,465,254,165,-33,21)}
    ${ridge(310,287,88,109,14,10)}
    ${ridge(0,500,185,72,-38,9)}
    ${ridge(515,-55,164,103,28,11)}
  </g>
  <path d="M-10 347 Q85 325 169 220 T310 176 455 128 552 112 710 76" fill="none" stroke="#9caeb5" stroke-width="18" opacity=".22"/>
  <path d="M-5 445 L110 370 C161 315 125 271 221 233 S310 221 380 178 S468 233 559 118 L709 18" fill="none" stroke="#182027" stroke-width="7"/>
  <path class="fr-trace" d="M-5 445 L110 370 C161 315 125 271 221 233 S310 221 380 178 S468 233 559 118 L709 18" fill="none" stroke="var(--a1)" stroke-width="3.6" pathLength="1"/>
  <g stroke="currentColor" stroke-width="1.3" opacity=".8">
    <path d="M16 25h20M26 15v20M654 25h20M664 15v20M654 467h20M664 457v20M335 247h20M345 237v20"/>
    <path d="M490 438h140m-140 -6v12m70 -12v12m70 -12v12"/>
  </g>
</svg>`;

