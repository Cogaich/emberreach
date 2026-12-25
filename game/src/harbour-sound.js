let audioContext,volume,muted=false;
function hearHarbour(){
  if(!audioContext){
    audioContext=new AudioContext();volume=audioContext.createGain();volume.connect(audioContext.destination);
    const buffer=audioContext.createBuffer(1,audioContext.sampleRate*3,audioContext.sampleRate);
    const samples=buffer.getChannelData(0);let rolling=0;
    for(let i=0;i<samples.length;i++){rolling=.975*rolling+.025*(Math.random()*2-1);samples[i]=rolling*(.48+.31*Math.cos(i/samples.length*2*Math.PI))}
    const surf=audioContext.createBufferSource();surf.buffer=buffer;surf.loop=true;surf.connect(volume);surf.start();
  }
  volume.gain.setTargetAtTime(muted?0:.55,audioContext.currentTime,.025);
  if(audioContext.state==='suspended')audioContext.resume();
}
function signal(kind){
  hearHarbour();
  const osc=audioContext.createOscillator(),env=audioContext.createGain(),now=audioContext.currentTime;
  osc.type=kind==='dock'?'triangle':'sine';const base=kind==='beacon'?620:kind==='parcel'?890:170;
  osc.frequency.setValueAtTime(base,now);osc.frequency.exponentialRampToValueAtTime(base*(kind==='dock'?.53:1.45),now+.24);
  env.gain.setValueAtTime(.001,now);env.gain.exponentialRampToValueAtTime(.13,now+.025);env.gain.exponentialRampToValueAtTime(.001,now+.65);
  osc.connect(env);env.connect(volume);osc.start();osc.stop(now+.7);
}
