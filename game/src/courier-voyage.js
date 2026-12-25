const renderer=new T.WebGLRenderer({canvas:document.querySelector('#world'),antialias:true,powerPreference:'high-performance'});
const camera=new T.PerspectiveCamera(57,1,.18,760);
const boat=packetBoat(), courier=courierModel(), lampLight=new T.PointLight('#ffac46',23,9);
const sternLight=new T.PointLight('#ff8822',12,5);
scene.add(lampLight);
boat.add(sternLight);sternLight.position.set(.63,1.58,2.4);
const player={x:0,z:75,facing:0,sailing:true,island:null,stamina:1,vx:0,vz:0};
let boatPlace={x:0,z:75},elapsed=0,wall=0,yaw=0,pitch=.14,screen='',selected=0;
let notice='',noticeUntil=0,previous=performance.now(),stepClock=0;
const finished=new Set(),keys=new Set(),nightLimit=480;
const $=id=>document.getElementById(id);
function currentStop(){return manifest[selected]}
function pinNext(){
  const pending=manifest.map((s,n)=>({s,n})).filter(o=>!finished.has(o.n));
  pending.sort((a,b)=>distance(player,a.s)-distance(player,b.s));selected=pending[0]?.n??-1;
}
function say(message){notice=message;noticeUntil=elapsed+4}
function nearbyAction(){
  if(player.sailing){
    const i=islands.find(i=>distance(player,i)<i.r+6);
    return i?{label:'Land at '+i.name,type:'land',i}:null;
  }
  const n=manifest.findIndex((s,n)=>s.i===player.island&&!finished.has(n)&&distance(player,s)<3.4);
  if(n>=0)return {label:manifest[n].n===2?'Kindle lighthouse':'Deliver '+manifest[n].i.parcels[manifest[n].n],type:'stop',n};
  return distance(player,boatPlace)<6.8?{label:'Board packet boat',type:'board'}:null;
}
function interact(){
  const a=nearbyAction();if(!a)return;
  if(a.type==='stop'){
    const s=manifest[a.n];finished.add(a.n);stopMarkers[a.n].visible=false;
    if(s.n===2){beacons[islands.indexOf(s.i)].visible=true;signal('beacon');say(s.i.name+' light is burning')}
    else{signal('parcel');say('Delivered · '+s.i.parcels[s.n]+' to '+s.i.people[s.n].split(',')[0])}
    pinNext();if(finished.size===9)openScreen('win');
  }else if(a.type==='land'){
    player.island=a.i;boatPlace={x:player.x,z:player.z};const angle=Math.atan2(player.z-a.i.z,player.x-a.i.x);
    const r=shoreRadius(a.i,angle)*.91;player.x=a.i.x+Math.cos(angle)*r;player.z=a.i.z+Math.sin(angle)*r;
    // Moor at the closest accessible point on this stretch of shore.
    boatPlace.x=a.i.x+Math.cos(angle)*(r/.91+1.2);boatPlace.z=a.i.z+Math.sin(angle)*(r/.91+1.2);
    boat.position.set(boatPlace.x,.42,boatPlace.z);player.sailing=false;signal('dock');say('Ashore at '+a.i.name);
  }else{
    Object.assign(player,boatPlace,{sailing:true,island:null});signal('dock');say('Cast off');
  }
  player.vx=player.vz=0;
}
function walksHere(x,z){
  return landHeight(player.island,x,z)>.03 && obstacles.every(o=>Math.hypot(x-o.x,z-o.z)>o.r+.17);
}
function openWater(x,z){
  return Math.hypot(x,z)<223 && islands.every(i=>landHeight(i,x,z)<=.38);
}
function wakeCurrent(){
  return player.sailing && distance(player,tideback.position)<16;
}
function moveCourier(dt){
  const dx=Number(keys.has('KeyD'))-Number(keys.has('KeyA')),dz=Number(keys.has('KeyS'))-Number(keys.has('KeyW'));
  const len=Math.hypot(dx,dz)||1,running=keys.has('ShiftLeft')||keys.has('ShiftRight');
  const sprint=running&&!player.sailing&&player.stamina>.03&&(dx||dz);
  player.stamina=T.MathUtils.clamp(player.stamina+dt*(sprint?-.12:.075),0,1);
  const speed=player.sailing?(wakeCurrent()?22:16):sprint?9:5.8,blend=1-Math.exp(-dt*(player.sailing?2.5:10));
  player.vx+=((dx*Math.cos(yaw)-dz*Math.sin(yaw))*speed/len-player.vx)*blend;
  player.vz+=((dx*Math.sin(yaw)+dz*Math.cos(yaw))*speed/len-player.vz)*blend;
  const x=player.x+player.vx*dt,z=player.z+player.vz*dt;
  if(player.sailing){
    if(openWater(x,player.z))player.x=x;
    if(openWater(player.x,z))player.z=z;
  }else{
    if(walksHere(x,player.z))player.x=x;
    if(walksHere(player.x,z))player.z=z;
  }
  if(Math.hypot(player.vx,player.vz)>.4){
    const heading=Math.atan2(player.vx,-player.vz),delta=heading-player.facing;
    player.facing+=Math.atan2(Math.sin(delta),Math.cos(delta))*(1-Math.exp(-dt*7));stepClock+=dt*(sprint?13:9);
  }
}
function frameVoyage(now){
  const raw=Math.max(0,(now-previous)/1000),dt=Math.min(.65,raw);previous=now;
  if(!screen){
    elapsed+=raw;wall+=dt;
    const steps=Math.max(1,Math.ceil(dt/.045));
    for(let step=0;step<steps;step++)moveCourier(dt/steps);
    if(elapsed>=nightLimit){elapsed=nightLimit;openScreen('lose')}
  }
  swimTideback(wall);rotors.forEach(r=>r.rotation.z=wall*.62);beacons.forEach((b,n)=>b.rotation.y=wall*.48+n);
  const y=player.sailing?.56:landHeight(player.island,player.x,player.z);
  if(player.sailing){boat.position.set(player.x,.31+Math.sin(wall*2.2)*.09,player.z);boat.rotation.y=-player.facing;boat.rotation.z=.026*Math.sin(wall*1.4)}
  boat.rotation.x=.017*Math.cos(wall*1.7);
  const sway=player.sailing?0:Math.sin(stepClock)*Math.min(.09,Math.hypot(player.vx,player.vz)*.011);
  courier.position.set(player.x+(player.sailing?Math.sin(player.facing)*.75:0),y+(player.sailing?.29:sway),player.z+(player.sailing?Math.cos(player.facing)*.75:0));
  courier.rotation.y=-player.facing;courier.rotation.z=player.sailing?boat.rotation.z:sway*.5;
  lampLight.position.copy(courier.position);lampLight.position.y+=1.2;
  const reach=player.sailing?11.8:7.6,backY=pitch*reach+2.8;
  const desired=new T.Vector3(player.x-Math.sin(yaw)*reach,y+backY,player.z+Math.cos(yaw)*reach);
  if(!player.sailing){
    // Trace the boom out from the courier; pull in before a roof or tree.
    for(let u=.17;u<1;u+=.095){
      const x=player.x+(desired.x-player.x)*u,z=player.z+(desired.z-player.z)*u,h=y+1.9+(backY-1.9)*u;
      if(obstacles.some(o=>h<o.h+.5&&Math.hypot(x-o.x,z-o.z)<o.r+.75)){
        desired.set(player.x+(desired.x-player.x)*Math.max(.19,u-.12),h+.45,player.z+(desired.z-player.z)*Math.max(.19,u-.12));break;
      }
    }
  }
  camera.position.lerp(desired,1-Math.exp(-Math.max(.01,dt)*9));
  camera.lookAt(player.x+Math.sin(yaw)*3,y+1.9,player.z-Math.cos(yaw)*3);
  atmosphere.wakeOrigin.value.set(boat.position.x,boat.position.z);atmosphere.heading.value=-boat.rotation.y;
  atmosphere.speed.value=player.sailing?Math.min(1,Math.hypot(player.vx,player.vz)/8):0;
  sky.position.copy(camera.position);atmosphere.time.value=wall;atmosphere.night.value=elapsed/nightLimit;
  skylight.intensity=1.65-.62*atmosphere.night.value;sundown.intensity=2.15-1.25*atmosphere.night.value;
  camera.updateMatrixWorld();
  drawHud();renderer.render(scene,camera);
}
function resizeWorld(){renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setSize(innerWidth,innerHeight,false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
resizeWorld();addEventListener('resize',resizeWorld);camera.position.set(0,5,86.8);
addEventListener('keydown',e=>{
  if(e.code==='Space'||e.code.startsWith('Arrow'))e.preventDefault();
  if(e.repeat)return;hearHarbour();
  if(e.code==='KeyM'&&['','map'].includes(screen)){openScreen(screen?'':'map');return}
  if(['KeyP','Escape'].includes(e.code)&&!['win','lose'].includes(screen)){openScreen(screen?'':'pause');return}
  if(e.code==='KeyU'){muted=!muted;hearHarbour();if(screen==='pause')openScreen('pause');return}
  if(!screen){keys.add(e.code);if(e.code==='KeyE')interact()}
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>{keys.clear();if(!screen)openScreen('pause')});
$('world').addEventListener('pointerdown',()=>{hearHarbour();if(!screen)$('world').requestPointerLock()?.catch(()=>{})});
addEventListener('mousemove',e=>{if(screen||(!document.pointerLockElement&&!(e.buttons&1)))return;
  yaw+=e.movementX*.004;pitch=T.MathUtils.clamp(pitch+e.movementY*.003,-.06,.85)});
