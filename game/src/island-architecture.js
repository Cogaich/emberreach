const rotors=[], beacons=[], stopMarkers=[], obstacles=[];
function obstacle(g,x,z,r,h){
  obstacles.push({x:g.position.x+x,z:g.position.z+z,r,h:h+2.6});
}
function contactShadow(p,x,y,z,w,d){
  const m=tube(p,'#777c54',x,y+.018,z,1,1,.025,12);
  m.scale.set(w,1,d);
}
function buildCoast(g,i){
  const count=32, ring=(j,f)=>{
    const angle=j/count*Math.PI*2,r=shoreRadius(i,angle)*f,x=Math.cos(angle)*r,z=Math.sin(angle)*r;
    return [x,landHeight(i,x+i.x,z+i.z),z];
  };
  const levels=[0,.52,.82,.96,1.03,1.14];
  const paints=[['#8c965e','#9ba46c'],['#99a16e','#a7a975'],['#afa77a','#b7ac80'],['#bda77f','#cbbc92'],['#5c7071','#6f807b']];
  for(let k=1;k<levels.length;k++)for(let j=0;j<count;j++){
    const a=ring(j,levels[k-1]),b=ring(j+1,levels[k-1]),c=ring(j+1,levels[k]),d=ring(j,levels[k]);
    face(g,paints[k-1][random()>.74?1:0],[a,c,b,a,d,c]);
    if(k===5 && j%3!==1){const e=ring(j,1.12);rock(g,'#697f7d',e[0],.05,e[2],1.8,.67,1.05)}
  }
}
function cottage(g,x,z,roof,angle=0){
  obstacle(g,x,z,2.05,4.5);contactShadow(g,x+.5,2.6,z+.4,2.85,2.2);
  const p=group(g,x,2.56,z);p.rotation.y=angle;
  box(p,'#d4b187',0,1.28,0,3.7,2.56,3.4);
  for(const side of [-1,1]){
    const a=[-2.12,2.48,side*1.97],b=[2.12,2.48,side*1.97],c=[2.12,4,0],d=[-2.12,4,0];
    face(p,roof,[a,b,c,a,c,d]);
    face(p,'#b99468',[[side*1.84,2.5,-1.7],[side*1.84,3.84,0],[side*1.84,2.5,1.7]]);
  }
  for(const end of [-1,1]){
    rod(p,'#845e44',[end*2.13,2.48,1.97],[end*2.13,4,0],.085);
    rod(p,'#845e44',[end*2.13,4,0],[end*2.13,2.48,-1.97],.085);
    box(p,'#99734f',end*1.86,1.1,0,.1,2.2,.13);
  }
  for(const z of [.48,.99,1.50]){
    rod(p,'#a75d3e',[-2.06,4-z*.77,z],[2.06,4-z*.77,z],.045);
  }
  box(p,'#8b6244',.78,.77,1.91,1.28,.12,.41);
  box(p,'#5c6c65',.14,1.37,1.8,.19,.94,.12);
  box(p,'#5c6c65',1.42,1.37,1.8,.19,.94,.12);
  box(p,'#6c5b51',1.1,3.77,-.6,.53,1.8,.63);
  box(p,ink,-.58,.88,1.73,.9,1.76,.1);
  box(p,ink,.78,1.36,1.75,1.05,1.1,.11);
  for(const a of [.57,1])box(p,'#ffbf69',a,1.38,1.82,.33,.85,.065,true);
  for(const a of [-1.75,1.75])box(p,'#78664e',a,1.26,1.73,.15,2.52,.13);
}
function tower(g,i,index){
  obstacle(g,-5,-7,2.24,20);
  contactShadow(g,-4.4,2.6,-6.6,3.15,2.9);
  const p=group(g,-5,2.6,-7);
  box(p,ink,0,1.66,2.13,.95,1.8,.14);
  lantern(p,1.01,2.56,1.94,.68);
  tube(p,'#536569',0,.48,0,2.35,2.7,.96,10);
  for(let j=0;j<5;j++)tube(p,j%2?['#ac5036','#586b69','#8b674e'][index]:'#ede2c3',0,2.4+j*3,0,1.98-j*.17,2.15-j*.17,3.05,10);
  tube(p,ink,0,16.04,0,1.93,1.3,.7,10);
  tube(p,ink,0,16.38,0,2.01,2.01,.18,10);
  tube(p,'#d8ab66',0,17.53,0,1.21,1.21,2.15,8);
  for(let j=0;j<8;j++){const a=j*Math.PI/4;rod(p,ink,[1.24*Math.cos(a),16.4,1.24*Math.sin(a)],[1.24*Math.cos(a),18.62,1.24*Math.sin(a)],.085)}
  tube(p,'#773e31',0,19.17,0,.19,1.92,1.36,8);rod(p,ink,[0,19.8,0],[0,21,0],.084);
  for(let j=0;j<3;j++)box(p,ink,.05,4+j*4,1.85-j*.2,.47,1,.18);
  const lamp=group(scene,i.x-5,20.1,i.z-7);
  const lens=tube(lamp,'#fff6a7',0,0,0,1.27,1.27,1.65,8,true);
  halo(lamp,0,0,0,16,'#ffb343');
  const beam=new T.Mesh(new T.ConeGeometry(6,65,24,1,true),new T.ShaderMaterial({
    transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
    vertexShader:`varying float strength;
      void main(){strength=uv.y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying float strength;
      void main(){gl_FragColor=vec4(1.,.75,.34,.26*strength*strength);}`
  }));
  beam.rotation.z=Math.PI/2;beam.position.x=32.5;lamp.add(beam);lamp.visible=false;
  beacons[index]=lamp;
}
function pine(g,x,z,h){
  obstacle(g,x,z,.47,h);
  const p=group(g,x,landHeight({x:0,z:0,r:19},x,z)-.1,z);
  tube(p,'#695942',0,h*.23,0,.17,.26,h*.48,6);
  for(let j=0;j<3;j++)tube(p,['#385953','#456859','#587861'][j],0,h*(.45+j*.19),0,0,h*(.26-.044*j),h*(.61-.075*j),6);
}
function whalebones(g){
  const b=group(g,5,2.65,-6);b.rotation.y=.28;
  for(let j=0;j<8;j++){
    const z=j*1.28-4,w=1.1+2*Math.sin((j+1)*Math.PI/10);
    rock(b,cream,0,.6,z,.55,.48,.72);
    for(const s of [-1,1]){
      const pts=[[0,.62,z],[s*w*.75,1,z],[s*w,2.1,z-.15],[s*w*.85,3.2,z-.4],[s*w*.49,3.88,z-.56]];
      for(let k=1;k<pts.length;k++)rod(b,cream,pts[k-1],pts[k],.23-k*.029);
    }
  }
  rock(b,cream,0,.95,-6,1.5,1,2.55);
}
function windmill(g,i){
  const p=group(g,6,2.6,-6);tube(p,'#dcc79e',0,4,0,1.55,2.55,8,8);tube(p,'#944831',0,8.9,0,0,2,2.2,8);
  p.scale.y=1.55;
  const hub=group(scene,i.x+6,13.45,i.z-4);
  for(let j=0;j<4;j++){const arm=group(hub);arm.rotation.z=j*Math.PI/2;box(arm,'#634c38',0,2.7,0,.16,5.5,.2);box(arm,cream,.47,3.4,.02,.85,3.65,.09);
    for(let h=2;h<5.1;h+=.57)box(arm,'#986e47',.46,h,.11,.92,.08,.08)}
  bake(hub);hub.scale.setScalar(1.55);rotors.push(hub);
}
function makeIsland(i,index){
  const g=group(scene,i.x,0,i.z);buildCoast(g,i);
  cottage(g,-7,3,'#ac4e32',-.18);cottage(g,8,-1,'#657c7c',-.35);
  cottage(g,-12,-3,'#ad6342',.35);cottage(g,2,-10,'#93563c',.24);
  tower(g,i,index);if(index===1)windmill(g,i);if(index===2)whalebones(g);
  for(let j=0;j<19;j++){const a=random()*6.28,r=i.r*(.65+random()*.16),x=Math.cos(a)*r,z=Math.sin(a)*r;
    if(z<6 && Math.abs(x)>4 && distance({x,z},{x:-12,z:-3})>3)pine(g,x,z,3+random()*4)}
  for(let j=0;j<13;j++){
    const z=i.r-3+j*.5;box(g,'#9b7354',0,1.5,z,2.9,.23,.47);
    if(j%4===0)for(const x of [-1.27,1.27])tube(g,ink,x,.66,z,.135,.16,2.6,6);
  }
  for(let j=0;j<16;j++){const z=i.r-3-j*.95;rock(g,'#cab393',Math.sin(j*.24)*.8,landHeight(i,i.x,i.z+z)+.04,z,1,.09,.66)}
  for(const x of [-2.4,2.4])rod(g,ink,[x,1.6,11],[x,6.8,11],.1);
  rod(g,cream,[-2.4,6.7,11],[2.4,6.7,11],.035);
  for(let j=0;j<6;j++){const x=-2.32+j*.78;face(g,j%2?cream:ember,[[x,6.65,11],[x+.61,6.65,11],[x+.36,5.9,11]])}
  // Net floats, bundles and lamp posts mark the working waterfront.
  for(const [x,z] of [[-9,7],[9,5],[3,8]]){
    contactShadow(g,x,2.6,z,.98,.8);
    tube(g,'#986c40',x,3.13,z,.47,.5,1.03,9);
    for(const dy of [2.88,3.42])tube(g,ink,x,dy,z,.505,.505,.09,9);
    box(g,'#bc945e',x+1,3.02,z,.85,.8,.78);
    box(g,'#8a6b46',x+1,3.42,z,.12,.04,.8);
  }
  for(const x of [-3,3]){
    rod(g,'#685840',[x,2.5,8],[x,5.58,8],.1);
    rod(g,'#685840',[x,5.49,8],[x+.63,5.49,8],.065);lantern(g,x+.59,4.99,8,.85);
  }
  stops(i).forEach(s=>{
    if(s.n<2){
      const npc=group(g,s.x-i.x,2.63,s.z-i.z);
      tube(npc,s.n?'#39646e':'#9b4d38',0,.85,0,.38,.5,1.7,7);
      rock(npc,'#ae805e',0,1.92,0,.36,.42,.34);tube(npc,ink,0,2.19,0,.25,.47,.17,8);lantern(npc,.56,.91,0,.68);
    }
    const marker=group(scene,s.x,s.n===2?24:6.35,s.z);
    const diamond=box(marker,gold,0,0,0,.6,.6,.12,true);diamond.rotation.z=Math.PI/4;
    stopMarkers.push(marker);
  });
  bake(g);
  for(const x of [-3,3])halo(g,x+.59,4.99,8.22,4,'#ff982c');
}
islands.forEach(makeIsland);
