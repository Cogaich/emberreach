// A chain of surfacing vertebrae forms the tideback's long silhouette.
const tideback=group(), vertebrae=[];
function raiseTideback(){
  tideback.scale.setScalar(1.90);
  for(let j=0;j<13;j++){
    const p=group(tideback), width=2.1*Math.pow(1-j/14,.55);
    rock(p,'#254a52',0,0,0,width*1.25,width*.96,2.15);
    rock(p,'#4f7778',0,.57,0,width*1.14,width*.76,1.85);
    face(p,j%2?'#e66538':'#ff9a45',[[0,1.2,-.72],[0,2.2+width*.86,1.1],[0,1,1.65]],true);
    face(p,'#ffd481',[[0,1.1,-1.45],[0,2.2+width*.86,1.1],[0,1.2,-.72]],true);
    for(const s of [-1,1])rock(p,'#62ffe3',s*width*.84,.61,-.36,.28,.19,.62,true);
    bake(p);vertebrae.push(p);
  }
  const head=vertebrae[0];
  for(const side of [-1,1]){
    face(head,'#6e9991',[[side*1.45,.1,-1.1],[side*4.4,1.7,.25],[side*2.25,.3,1.7]]);
    const whisker=[[side,0,-3.85],[side*2.2,-.22,-4.8],[side*3.1,.08,-5.3],[side*3.55,.65,-5.65]];
    for(let j=1;j<4;j++)rod(head,cream,whisker[j-1],whisker[j],.13-j*.024);
    rock(head,ink,side*.61,.39,-4.4,.17,.12,.26);
  }
  rock(head,'#294e54',0,.13,-1.90,2.35,1.48,2.99);
  rock(head,'#b2ad86',0,-.28,-3.38,1.78,.6,1.7);
  for(const s of [-1,1]){
    rock(head,ink,s*1.65,.59,-3.1,.48,.44,.61);
    rock(head,'#ffea82',s*1.9,.63,-3.27,.35,.31,.47,true);
    rock(head,'#522816',s*2.01,.63,-3.60,.078,.22,.09,true);
    halo(head,s*2.12,.65,-3.27,2.15,'#ff8624');
    for(let j=0;j<3;j++){
      rock(head,'#71ffe4',s*(1.99+.06*j),.34-j*.09,-2.48+j*.42,.14,.15,.16,true);
    }
    const pts=[[s*1.1,1.05,-2.1],[s*1.84,2.12,-1.42],[s*2.1,3.37,-.53],[s*2,3.79,.27]];
    for(let j=1;j<pts.length;j++)rod(head,'#e2c497',pts[j-1],pts[j],.42-.082*j);
    rod(head,cream,pts[1],[s*2.95,2.65,-.73],.12);
    face(vertebrae[3],'#426873',[[s,0,-.9],[s*6.1,.33,3.15],[s*3.6,-.43,3.35]]);
    face(vertebrae[12],'#4f7778',[[0,0,-1],[s*3.55,.75,2.4],[0,.42,1.3]]);
  }
}
const samplePoint=new T.Vector3();
function swimTideback(t){
  const a=t*.038;
  // Keep the current centred on the same orbit, under the long back.
  tideback.position.set(21+14*Math.sin(a),.45,24+10*Math.cos(a));
  tideback.rotation.y=2.90-a;
  tideback.updateWorldMatrix(true,false);
  vertebrae.forEach((v,j)=>{
    v.position.set(1.1*Math.sin(t*.42-j*.52)-3.5*Math.sin(j*.39),
      .64*Math.cos(t*.53-j*.65)+Math.sin(j*.68)*.8+.48,(j-8)*1.62);
    // Dip beneath the shallows as each section passes Wickhaven.
    const point=samplePoint.copy(v.position).applyMatrix4(tideback.matrixWorld);
    const shore=distance(point,islands[0])-shoreRadius(islands[0],Math.atan2(point.z,point.x));
    v.position.y-=7*(1-T.MathUtils.smoothstep(shore,5,16));
    v.rotation.y=-.61*Math.cos(j*.39)+.10*Math.cos(t*.42-j*.52);v.rotation.z=.1*Math.sin(j*.6+t);
  });
  const head=vertebrae[0];
  const snout=head.localToWorld(samplePoint.set(0,0,-2.4));
  atmosphere.tide.value.set(snout.x,snout.z,snout.y);
}
raiseTideback();
