#!/usr/bin/env node
// qa-scenes.mjs <style-id>…: compares the canvas scene of every slide on a sharp (2x) screen and on a phone with the desktop picture.
// A scene that shrinks into a corner or loses its subject is reported as DIFF and the command exits with 1; look at it before you accept it.
import {openBrowser,sleep} from "./cdp.mjs";
if(!process.argv[2]){console.error("usage: node scripts/qa-scenes.mjs <style-id>…");process.exit(2)}
const T=new URL("../assets/templates/",import.meta.url).href,b=await openBrowser("sm"+process.pid);
const grab=`(()=>[...document.querySelectorAll('.slide')].map(s=>{const c=[...s.querySelectorAll('canvas')].sort((a,b)=>b.offsetWidth*b.offsetHeight-a.offsetWidth*a.offsetHeight)[0];if(!c||!c.width)return null;c.redraw&&c.redraw();const k=document.createElement('canvas');k.width=48;k.height=27;const x=k.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(c,0,0,48,27);const d=x.getImageData(0,0,48,27).data,o=[];for(let i=0;i<d.length;i+=4)o.push(Math.round((d[i]*.3+d[i+1]*.6+d[i+2]*.1)*d[i+3]/255));return o}))()`;
const corr=(a,c)=>{const n=a.length,m=v=>v.reduce((x,y)=>x+y,0)/n,p=m(a),q=m(c);let u=0,v=0,w=0;for(let i=0;i<n;i++){u+=(a[i]-p)*(c[i]-q);v+=(a[i]-p)**2;w+=(c[i]-q)**2}return v&&w?u/Math.sqrt(v*w):v===w?1:0};
try{for(const id of process.argv.slice(2)){const R={};for(const [k,w,h,s] of [["desk",1280,720,1],["sharp",1280,720,2],["phone",390,844,2]]){const p=await b.tab(T+id+".html?motion=off",w,h,{scale:s});await sleep(1100);R[k]=await p.ev(grab);await p.close()}
const bad=[];R.desk.forEach((d,i)=>{if(!d)return;for(const k of ["sharp","phone"]){const o=R[k][i];const c=o?corr(d,o):0;if(c<(k==="sharp"?.93:.6))bad.push(`${i+1}${k==="sharp"?"s":"p"} ${c.toFixed(2)}`)}});if(bad.length)process.exitCode=1;console.log((bad.length?"DIFF ":"SAME ")+id+" "+bad.join(", "))}}finally{await b.close()}
