function drawChart(canvas,wide){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  const scale=wide?Math.min(w/214,h/192):Math.min(w/204,h/189);
  const px=x=>w*.5+x*scale, py=z=>h*.5+(z+8)*scale;
  c.fillStyle='#cfbe98';c.fillRect(0,0,w,h);
  c.lineWidth=wide?1:.65;
  c.strokeStyle='#aa9f82';
  for(let x=-110;x<=110;x+=15){c.beginPath();c.moveTo(px(x),0);c.lineTo(px(x),h);c.stroke()}
  for(let z=-120;z<100;z+=15){c.beginPath();c.moveTo(0,py(z));c.lineTo(w,py(z));c.stroke()}
  function outline(i,f){
    c.beginPath();for(let j=0;j<=50;j++){const a=j*Math.PI/25,r=shoreRadius(i,a)*f;
      const x=px(i.x+Math.cos(a)*r),y=py(i.z+Math.sin(a)*r);if(j)c.lineTo(x,y);else c.moveTo(x,y)}
    c.closePath();
  }
  for(const i of islands){
    for(const f of [1.48,1.28,1.10,1,.76]){outline(i,f);if(f<=1){c.fillStyle=f===1?'#efe0b7':'#b1ae87';c.fill()}c.strokeStyle=f>1?'#aea88c':'#777d66';c.stroke()}
  }
  const target=currentStop();if(target){
    c.strokeStyle='#a94f34';c.lineWidth=wide?2.5:1.45;c.setLineDash(wide?[7,5]:[3,2]);c.beginPath();c.moveTo(px(player.x),py(player.z));
    if(!player.sailing&&target.i!==player.island)c.lineTo(px(boatPlace.x),py(boatPlace.z));
    if(player.sailing||target.i!==player.island){const d=dockOf(target.i);c.lineTo(px(d.x),py(d.z))}
    c.lineTo(px(target.x),py(target.z));c.stroke();c.setLineDash([]);
  }
  for(const [n,s] of manifest.entries()){
    const x=px(s.x),y=py(s.z),r=wide?3.8:1.85;c.fillStyle=finished.has(n)?'#788967':s.n===2?'#a65738':'#474f45';
    c.beginPath();if(s.n===2){c.moveTo(x,y-r*1.6);c.lineTo(x+r,y+r);c.lineTo(x-r,y+r);c.closePath()}else c.arc(x,y,r,0,7);c.fill();
  }
  for(const i of islands){
    c.textAlign='center';c.fillStyle='#354d4a';c.font=wide?'italic 19px Georgia':'bold 9px Georgia';
    c.fillText(wide?i.name:i.mark,px(i.x),py(i.z+i.r+9));
  }
  c.save();c.translate(px(player.x),py(player.z));c.rotate(player.facing);
  c.fillStyle='#a5482c';c.strokeStyle='#fff0c6';c.lineWidth=wide?2:1.2;const r=wide?9:5;
  c.beginPath();c.moveTo(0,-r);c.lineTo(r*.73,r*.76);c.lineTo(0,r*.41);c.lineTo(-r*.73,r*.76);c.closePath();c.fill();c.stroke();c.restore();
  if(wide){
    const x=w-46,y=h-48;c.fillStyle='#485e55';c.font='14px Georgia';c.fillText('N',x,y-23);
    for(let j=0;j<8;j++){c.save();c.translate(x,y);c.rotate(j*Math.PI/4);c.fillStyle=j%2?'#998d70':'#52695d';c.beginPath();c.moveTo(0,-(j%2?12:20));c.lineTo(4,0);c.lineTo(-4,0);c.fill();c.restore()}
    c.textAlign='left';c.font='italic 22px Georgia';c.fillStyle='#75887b';c.fillText('The Gloaming Reach',24,h-29);
  }
}
