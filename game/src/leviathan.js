// A chain of surfacing vertebrae forms the tideback's long silhouette.
const tideback=group(), vertebrae=[];
function raiseTideback(){
  for(let j=0;j<13;j++){
    const p=group(tideback), width=2.1*Math.pow(1-j/14,.55);
    rock(p,'#254a52',0,0,0,width*1.25,width*.96,2.15);
    rock(p,'#4f7778',0,.57,0,width*1.14,width*.76,1.85);
    face(p,j%2?'#bc744b':'#ca8d59',[[0,1.1,-1.45],[0,2.2+width*.86,1.1],[0,1,1.65]]);
    for(const s of [-1,1])rock(p,'#8ac5ad',s*width*.94,.61,-.36,.28,.19,.62,true);
    bake(p);vertebrae.push(p);
  }
  const head=vertebrae[0];
  for(const side of [-1,1]){
    face(head,'#6e9991',[[side*1.45,.1,-1.1],[side*4.4,1.7,.25],[side*2.25,.3,1.7]]);
    rod(head,'#b0bca0',[side,0,-3.85],[side*2.7,-.28,-4.95],.085);
  }
  rock(head,'#294e54',0,.13,-1.95,2.35,1.48,2.99);
  rock(head,'#b2ad86',0,-.28,-3.38,1.78,.6,1.7);
  for(const s of [-1,1]){
    rock(head,'#ffd97c',s*1.69,.59,-3.1,.28,.26,.38,true);
    const pts=[[s*1.1,1.05,-2.1],[s*1.84,2.12,-1.42],[s*2.1,3.37,-.53],[s*2,4,.27]];
    for(let j=1;j<pts.length;j++)rod(head,'#e2c497',pts[j-1],pts[j],.31-.063*j);
    rod(head,cream,pts[1],[s*2.95,2.65,-.73],.12);
    face(vertebrae[3],'#426873',[[s,0,-.9],[s*6.1,.33,3.15],[s*3.6,-.43,3.35]]);
    face(vertebrae[12],'#4f7778',[[0,0,-1],[s*3.55,.75,2.4],[0,.42,1.3]]);
  }
}
function swimTideback(t){
  const a=t*.038;
  tideback.position.set(21+14*Math.sin(a),.45,24+10*Math.cos(a));
  tideback.rotation.y=-1.18-a;
  vertebrae.forEach((v,j)=>{
    v.position.set(.9*Math.sin(t*.65-j*.52),.75*Math.cos(t*.53-j*.65)+Math.sin(j*.68)*.8,j*1.55);
    v.rotation.y=.19*Math.cos(t*.65-j*.52);v.rotation.z=.1*Math.sin(j*.6+t);
  });
}
raiseTideback();
