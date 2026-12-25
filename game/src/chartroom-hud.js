const clockText=seconds=>Math.floor(seconds/60).toString().padStart(2,'0')+':'+Math.floor(seconds%60).toString().padStart(2,'0');
function tally(){const beaconsLit=[...finished].filter(n=>manifest[n].n===2).length;return {beaconsLit,delivered:finished.size-beaconsLit}}
function openScreen(next){
  screen=next;keys.clear();const overlay=$('overlay');overlay.hidden=!next;
  if(!next){overlay.replaceChildren();return}
  if(document.pointerLockElement)document.exitPointerLock();
  if(next==='map'){
    overlay.innerHTML='<article class="panel"><div class="meta">LANTERN POST &nbsp; / &nbsp; COASTAL SURVEY No. 07</div><h3>Chart of the Reach</h3><div class="chartrow"><canvas id="atlas" width="590" height="418"></canvas><div class="ledger">PORT REGISTER<div id="ports"></div><br>● &nbsp; Parcel stop<br>▲ &nbsp; Lighthouse<br>➤ &nbsp; Your position<br><br>Choose a port to plot a course.</div></div><button data-close>Return to voyage &nbsp; [M]</button></article>';
    for(const i of islands){
      const b=document.createElement('button'),remaining=manifest.filter((s,n)=>s.i===i&&!finished.has(n));
      b.textContent=i.mark+' · '+i.name+'  '+(3-remaining.length)+'/3';
      b.classList.toggle('selected',currentStop()?.i===i);b.disabled=!remaining.length;
      b.onclick=()=>{selected=manifest.indexOf(remaining[0]);openScreen('map')};$('ports').append(b);
    }
    drawChart($('atlas'),true);
  }else if(next==='pause'){
    overlay.innerHTML='<article class="panel result"><div class="meta">THE LANTERN POST</div><h3>Hove to</h3><p>The dusk clock is paused.</p><div class="numbers"><p>WASD to travel · Shift to sprint<br>Click and move the mouse to look around<br>E to interact · M for the chart</p></div><button data-close>Resume [P]</button> <button id="sound">Sound '+(muted?'off':'on')+' [U]</button></article>';
    $('sound').onclick=()=>{muted=!muted;hearHarbour();openScreen('pause')};
  }else{
    const {beaconsLit,delivered}=tally(),win=next==='win',score=delivered*250+beaconsLit*500+(win?Math.floor(nightLimit-elapsed)*5:0);
    overlay.innerHTML='<article class="panel result"><div class="meta">✦ &nbsp; LANTERN POST &nbsp; / &nbsp; VOYAGE RECEIPT</div><h3>'+(win?'The Reach is lit.':'Night has fallen.')+'</h3><p>'+(win?'Six parcels found their doors. Three lights will guide the boats home.':'The last light slipped below the sea. A fresh dusk awaits your next crossing.')+'</p><div class="numbers">'+[['Voyage time',clockText(elapsed)],['Parcels',delivered+' / 6'],['Beacons',beaconsLit+' / 3']].map(([a,b])=>'<div><strong>'+b+'</strong><label>'+a.toUpperCase()+'</label></div>').join('')+'</div><div class="meta">COURIER SCORE</div><div class="score">'+score.toLocaleString('en-US')+'</div><button id="retry">Sail again</button></article>';
    $('retry').onclick=()=>location.reload();
  }
  const close=overlay.querySelector('[data-close]');if(close)close.onclick=()=>openScreen('');
}
let lastHud=-1;
function drawHud(){
  if(performance.now()-lastHud<90)return;lastHud=performance.now();
  const s=currentStop(),a=nearbyAction(),{beaconsLit,delivered}=tally();
  const clock=clockText(Math.ceil(nightLimit-elapsed));$('remaining').textContent=clock;
  document.querySelector('.timebar i').style.width=(100-elapsed/nightLimit*100)+'%';
  $('energy').dataset.label=player.sailing?'SEA LEGS':'STAMINA';
  $('energy').firstChild.style.width=player.stamina*100+'%';
  $('parcel').textContent='▣  '+delivered+' / 6  PARCELS';$('lights').textContent='✦  '+beaconsLit+' / 3  LIGHTS';
  const way=s?distance(player,s):0;
  $('objective').textContent=s?(s.n===2?'Kindle the light':s.i.parcels[s.n]):'Route complete';
  $('address').textContent=s?s.i.name+'  ·  '+(s.n===2?'Beacon':s.i.people[s.n].split(',')[0]):'All ports accounted for';
  $('range').textContent=s?Math.round(way)+' m':'';
  $('mode').textContent=player.sailing?(wakeCurrent()?'TIDEBACK CURRENT':'UNDER SAIL'):'ON FOOT · '+player.island.mark;
  $('action').textContent=a?'E   '+a.label:'';
  const tutorials=['WASD  travel   ·   Click + mouse  look','Approach a shore and press E to land','Walk to a gold seal and press E to hand over a parcel','M  chart a course   ·   Shift  sprint ashore','Return to your boat and press E to cast off','P  pause   ·   U  mute'];
  $('hint').textContent=elapsed<noticeUntil?notice:elapsed<60?tutorials[Math.floor(elapsed/10)]:'M  Chart    ·    P  Pause';
  const cardinals=['N','NE','E','SE','S','SW','W','NW'],n=((Math.round(yaw/(Math.PI/4))%8)+8)%8;
  $('directions').textContent=cardinals[(n+7)%8]+'     ·  ╵  ·     '+cardinals[n]+'     ·  ╵  ·     '+cardinals[(n+1)%8];
  const tag=$('landmark');tag.style.display='none';
  if(s&&!screen){
    const toBoat=!player.sailing&&s.i!==player.island;
    const p=(toBoat?new T.Vector3(boatPlace.x,4,boatPlace.z):new T.Vector3(s.x,s.n===2?25:7.5,s.z)).project(camera);
    if(Math.abs(p.x)<.81&&p.y>-.45&&p.y<.65&&p.z<1&&p.z>0){
      tag.style.display='block';// Offset distant labels into open water beside the port.
      const offset=player.sailing&&way>35?(p.x>0?14:-14):0;
      tag.style.left=T.MathUtils.clamp((p.x+1)*50+offset,10,90)+'%';tag.style.top=((1-p.y)*50+(offset?17:0))+'%';
      tag.textContent=toBoat?'MOORING · '+Math.round(distance(player,boatPlace))+' m':(player.sailing?s.i.name:s.n===2?'Lighthouse':s.i.people[s.n].split(',')[0]).toUpperCase()+' · '+Math.round(way)+' m';
    }
  }
  drawChart($('mini'),false);
}
renderer.setAnimationLoop(frameVoyage);
