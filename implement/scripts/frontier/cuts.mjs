// The blade tips and their clip boundary share a timeline. No duplicated slide images.
// A mirrored edge on reverse keeps navigation legible, even across a non-adjacent jump.
const shape = (edges,back) => {
  const xy = (x,y) => (back?100-x:x)+'% '+y+'%';
  const pts = [xy(-10,-1)];
  if (edges.length===2) pts.push(xy(edges[0],-1),xy(edges[1],101));
  else edges.forEach((x,i)=>pts.push(xy(x,i*20),xy(x,(i+1)*20)));
  pts.push(xy(-10,101));
  return 'polygon('+pts.join(',')+')';
};
export const cuts = [false,true].map(back=>{
 const tag=back?'Back':'In';
 const base='html[data-style=frontier] .deck[data-dir='+(back?'prev':'next')+'] .slide.active';
 const rule=(name,coords,end)=>'@keyframes fr'+name+tag+'{from{clip-path:'+shape(coords,back)+'}to{clip-path:'+shape(end,back)+'}}\n';
 const lanes=[-23,-7,0,-16,-28];
 return rule('Gate',[0,-16],[119,103])+
   rule('Index',lanes,lanes.map(x=>x+132))+
   base+'[data-fr-cut=gate]{animation-name:frGate'+tag+'}\n'+
   base+'[data-fr-cut=index]{animation-name:frIndex'+tag+'}\n'+
   (back?'':lanes.map((x,i)=>'[data-fr-cut=index] .fr-cut i:nth-child('+(i+1)+'){top:'+(i*20)+'%;left:'+(x-14)+'%;}').join('\n'));
}).join('\n');
