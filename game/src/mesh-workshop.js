const T=THREE, scene=new T.Scene();
const meshLibrary=new Map(), paintLibrary=new Map();
function group(parent=scene,x=0,y=0,z=0) {
  const g=new T.Group(); parent.add(g); g.position.set(x,y,z); return g;
}
function shape(parent,geo,color,x,y,z,sx=1,sy=1,sz=1,unlit=false) {
  const key=color+' '+unlit;
  if(!paintLibrary.has(key)) paintLibrary.set(key, unlit?new T.MeshBasicMaterial({color,side:T.DoubleSide}):new T.MeshLambertMaterial({color,flatShading:true,side:T.DoubleSide}));
  const m=new T.Mesh(geo,paintLibrary.get(key)); parent.add(m); m.position.set(x,y,z); m.scale.set(sx,sy,sz); return m;
}
function primitive(key,fn) {
  if(!meshLibrary.has(key)) meshLibrary.set(key,fn()); return meshLibrary.get(key);
}
function box(p,c,x,y,z,w,h,d,u=false){return shape(p,primitive('box',()=>new T.BoxGeometry()),c,x,y,z,w,h,d,u)}
function tube(p,c,x,y,z,top,base,h,n=10,u=false){
  return shape(p,primitive([top,base,h,n].join(','),()=>new T.CylinderGeometry(top,base,h,n)),c,x,y,z,1,1,1,u);
}
function rock(p,c,x,y,z,w,h,d,u=false){
  return shape(p,primitive('stone',()=>new T.IcosahedronGeometry(1,0)),c,x,y,z,w,h,d,u);
}
function rod(p,c,a,b,r,n=6){
  const v=new T.Vector3(...a),end=new T.Vector3(...b),mid=v.clone().lerp(end,.5);
  const m=tube(p,c,mid.x,mid.y,mid.z,r,r,v.distanceTo(end),n);
  m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),end.sub(v).normalize()); return m;
}
function face(p,c,verts,u=false) {
  const geo=new T.BufferGeometry(); geo.setAttribute('position',new T.Float32BufferAttribute(verts.flat(),3)); geo.computeVertexNormals();
  return shape(p,geo,c,0,0,0,1,1,1,u);
}
// Bake static facets by paint so the archipelago costs one draw per pigment.
function bake(p) {
  p.updateWorldMatrix(true,true);
  const inverse=new T.Matrix4().copy(p.matrixWorld).invert(), batches=new Map();
  p.traverse(m=>{
    if(!m.isMesh)return;
    const geo=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();
    geo.applyMatrix4(inverse.clone().multiply(m.matrixWorld));
    for(const attr of Object.keys(geo.attributes)) if(!['position','normal'].includes(attr)) geo.deleteAttribute(attr);
    if(!batches.has(m.material))batches.set(m.material,[]); batches.get(m.material).push(geo);
  });
  p.clear(); for(const [mat,geos] of batches) p.add(new T.Mesh(T.BufferGeometryUtils.mergeGeometries(geos),mat));
}
let seed=8147;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
const ink='#203940', brass='#e2a249', gold='#ffcf72', ember='#d65730', cream='#f0d8aa';

// Shared radial falloff for lantern glass, eyes and lighthouse lenses.
const haloTexture=(()=>{
  const canvas=document.createElement('canvas');
  canvas.width=canvas.height=128;
  const c=canvas.getContext('2d'),gradient=c.createRadialGradient(64,64,0,64,64,64);
  for(const [r,a] of [[0,1],[.12,.72],[.32,.29],[.65,.07],[1,0]])
    gradient.addColorStop(r,'rgba(255,255,255,'+a+')');
  c.fillStyle=gradient;c.fillRect(0,0,128,128);
  return new T.CanvasTexture(canvas);
})();
function halo(parent,x,y,z,size,color,opacity=1){
  const glow=new T.Sprite(new T.SpriteMaterial({
    map:haloTexture,color,opacity,blending:T.AdditiveBlending,depthWrite:false
  }));
  glow.position.set(x,y,z);glow.scale.set(size,size,1);parent.add(glow);
  return glow;
}
