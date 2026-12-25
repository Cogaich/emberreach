const islands = [
  {name:'Wickhaven', x:0, z:0, r:19, mark:'I', trade:'Harbour town', people:['Mara, the lamplighter','Oswin, the netmaker'], parcels:['Copper wick','Spool of twine']},
  {name:'Saffron Mill', x:-78, z:-54, r:18, mark:'II', trade:'Flour harbour', people:['Pella, the miller','Fenn, the baker'], parcels:['Brass spindle','Saffron tin']},
  {name:'Ossuary Cay', x:74, z:-68, r:20, mark:'III', trade:'Whalebone yards', people:['Irie, the carver','Sol, the archivist'], parcels:['Carving gouge','Sounding book']}
];
function shoreRadius(i, angle) {
  return i.r * (1 + .095*Math.sin(angle*3+.7) + .055*Math.cos(angle*5));
}
function landHeight(i,x,z) {
  const dx=x-i.x, dz=z-i.z;
  const fraction=Math.hypot(dx,dz)/shoreRadius(i,Math.atan2(dz,dx));
  return Math.max(-1, Math.min(2.6, (1-fraction)*12+0.45));
}
function stops(i) {
  return [[-6,7],[6,2],[-5,-6]].map(([x,z],n)=>({x:i.x+x,z:i.z+z,n,i}));
}
const manifest=islands.flatMap(stops);
const dockOf=i=>({x:i.x,z:i.z+i.r+3});
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
