function lantern(p,x,y,z,s=1){
  const g=group(p,x,y,z);g.scale.setScalar(s);
  tube(g,ink,0,-.29,0,.26,.19,.12,6);
  tube(g,'#fff3a2',0,0,0,.22,.19,.5,6,true);
  tube(g,ink,0,.31,0,.07,.31,.15,6);
  for(let j=0;j<3;j++){const a=j*2.094;rod(g,brass,[.2*Math.cos(a),-.27,.2*Math.sin(a)],[.23*Math.cos(a),.26,.23*Math.sin(a)],.023)}
  return g;
}
function courierModel(){
  const p=group();
  for(const x of [-.27,.27]){box(p,'#263c42',x,.44,0,.32,.86,.4);box(p,'#503c32',x,.13,-.09,.39,.26,.57)}
  tube(p,'#254b53',0,1.22,0,.46,.55,1.05,8);
  tube(p,'#bf512d',0,1.66,.04,.34,.71,.75,7);
  face(p,'#e17a3f',[[0,1.95,.43],[-.63,.87,.43],[.12,1.1,.77]]);
  rock(p,'#b98359',0,2.03,-.07,.38,.45,.35);
  tube(p,'#374c4c',0,2.26,0,.26,.59,.12,9);tube(p,'#c58643',0,2.44,0,.17,.36,.33,9);
  box(p,'#75482f',-.32,1.12,.42,.54,.54,.23);
  rod(p,'#363f3c',[.44,1.62,0],[.8,1.2,-.32],.15);
  lantern(p,.81,.91,-.32,.75);bake(p);
  halo(p,.81,.91,-.18,1.6,'#ff9124');return p;
}
function packetBoat(){
  const b=group(), sections=[[-3.35,.08,.9],[-2.15,.98,.53],[.65,1.21,.48],[2.5,.88,.6],[2.88,.55,.69]];
  for(let j=1;j<sections.length;j++){
    const [az,aw,ah]=sections[j-1],[bz,bw,bh]=sections[j];
    for(const side of [-1,1]){
      const a=[aw*side,ah,az],c=[bw*side,bh,bz],d=[bw*.69*side,-.14,bz],e=[aw*.69*side,-.14,az];
      face(b,j%2?'#833f2d':'#985033',[a,c,d,a,d,e]);
      rod(b,cream,a,c,.085);rod(b,'#e38a46',e,d,.06);
    }
    face(b,'#966646',[[-aw,ah-.12,az],[aw,ah-.12,az],[bw,bh-.12,bz],[-aw,ah-.12,az],[bw,bh-.12,bz],[-bw,bh-.12,bz]]);
  }
  face(b,'#995132',[[-.55,.69,2.88],[.55,.69,2.88],[.38,-.14,2.88],[-.55,.69,2.88],[.38,-.14,2.88],[-.38,-.14,2.88]]);
  rod(b,cream,[-.55,.69,2.88],[.55,.69,2.88],.085);
  for(const z of [-1.35,1.45])box(b,'#cc975b',0,.58,z,1.85,.13,.3);
  rod(b,ink,[0,.3,-1.1],[0,4.6,-1.1],.095);
  rod(b,'#785338',[-1.62,2.2,-1.1],[.78,4.55,-1.1],.066);
  const left=[-1.62,2.2,-1.1],right=[.78,4.55,-1.1],foot=[.67,1.38,-.88],belly=[.02,2.68,-1.48];
  face(b,'#ec9c4e',[left,right,belly,left,belly,foot]);face(b,'#c95e37',[belly,right,foot]);
  face(b,'#f9df9a',[[-.64,2.56,-1.27],[-.13,3.03,-1.31],[-.04,2.11,-1.12]],true);
  rod(b,cream,[-1.62,2.2,-1.1],[-1.05,.51,.8],.026);
  rod(b,cream,[.78,4.55,-1.1],[.86,.55,1.82],.03);
  box(b,'#805934',-.51,.75,1.77,.72,.56,.63);box(b,cream,-.51,1.04,1.77,.13,.05,.67);
  rod(b,ink,[.68,.5,2.05],[.68,1.97,2.05],.055);lantern(b,.68,1.66,2.05,1.25);
  bake(b);
  halo(b,.68,1.66,2.32,2.7,'#ff851c');
  halo(b,.68,1.66,2.34,1.3,'#ffbb42');
  return b;
}
