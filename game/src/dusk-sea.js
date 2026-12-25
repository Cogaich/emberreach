const atmosphere={time:{value:0},night:{value:0}};
const sky=new T.Mesh(new T.SphereGeometry(640,36,20),new T.ShaderMaterial({
  side:T.BackSide, depthWrite:false, uniforms:atmosphere,
  vertexShader:'varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`
  varying vec3 ray; uniform float night;
  float hash(vec2 v){return fract(sin(dot(v,vec2(47.31,91.13)))*17915.61);}
  float noise(vec2 v){vec2 i=floor(v),f=fract(v);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
  void main(){
    vec3 d=normalize(ray);float h=max(0.,d.y);
    vec3 col=mix(vec3(1.,.60,.36),vec3(.34,.45,.60),smoothstep(.01,.18,h));
    col=mix(col,vec3(.035,.16,.31),smoothstep(.13,.36,h));
    vec2 plane=d.xz/max(.035,h)*vec2(1.5,5.);
    float cloud=noise(plane)*.66+noise(plane*2.3)*.34;
    col=mix(col,vec3(.92,.65,.59),smoothstep(.54,.59,cloud)*smoothstep(.045,.15,h)*.29);
    float sun=distance(d,normalize(vec3(-.33,.134,-1.)));
    col+=vec3(.19,.11,.03)*exp(-sun*6.);
    col=mix(col,vec3(1.,.85,.57),1.-smoothstep(.069,.071,sun));
    col=mix(col,vec3(.07,.14,.25),night*.69);
    vec2 st=d.xy*270.;float star=step(.994,hash(floor(st)))*(1.-smoothstep(.06,.26,length(fract(st)-.5)));
    col+=(hash(gl_FragCoord.xy)-.5)*.012;col+=star*smoothstep(.15,.4,h)*.6;
    gl_FragColor=vec4(col,1.);
  }`
}));
scene.add(sky);
atmosphere.tide={value:new T.Vector3()};
atmosphere.wakeOrigin={value:new T.Vector2()};
atmosphere.heading={value:0};atmosphere.speed={value:0};
const sea=new T.Mesh(new T.PlaneGeometry(1700,1700),new T.ShaderMaterial({
  uniforms:atmosphere, vertexShader:'varying vec3 pos;void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}',
  fragmentShader:`
  varying vec3 pos; uniform float time,night,heading,speed; uniform vec2 wakeOrigin; uniform vec3 tide;
  float hash(vec2 p){return fract(sin(dot(p,vec2(25.15,71.34)))*4624.51);}
  void main(){
    vec2 p=pos.xz; vec3 sight=normalize(pos-cameraPosition);float far=smoothstep(18.,225.,distance(pos,cameraPosition));
    float wave=sin(p.y*1.15+sin(p.x*.36)+time*1.5)+.45*sin(p.y*.53+p.x*.11-time*.7);
    vec3 water=mix(vec3(.033,.24,.32),vec3(.31,.51,.61),far);
    water+=.016*floor(wave*2.);
    float glint=smoothstep(.92,1.27,wave)*smoothstep(.23,.79,sin(p.x*.34+p.y*.25+time*.32));
    float path=exp(-abs(sight.x+.31)*7.)*smoothstep(.2,.75,-sight.z);
    water+=glint*vec3(.12,.21,.19)*(1.-far*.7);
    water=mix(water,vec3(.99,.71,.45),path*(.17+glint*.8));
    vec2 delta=p-wakeOrigin;
    float aft=dot(delta,vec2(-sin(heading),cos(heading)));
    float across=abs(dot(delta,vec2(cos(heading),sin(heading))));
    float track=abs(across-(.9+max(0.,aft)*.18+.09*sin(aft*2.-time*3.)));
    float foam=(1.-smoothstep(.05,.23,track))*smoothstep(-2.,1.,aft)*(1.-smoothstep(1.,15.,aft));
    water=mix(water,vec3(.75,.86,.78),foam*speed*.9);
    vec2 lamp=wakeOrigin+mat2(cos(heading),sin(heading),-sin(heading),cos(heading))*vec2(.68,2.05);
    vec2 offset=p-lamp;
    float ripple=sin(p.y*15.+sin(4.*p.x+time)+time*3.);
    float crest=sin(p.y*6.2+wave*2.+sin(p.x*1.7)+time*1.7);
    float sparkle=smoothstep(.76,.98,crest)*smoothstep(.1,.9,wave);
    water+=vec3(1.,.55,.18)*sparkle*path*path*.87;
    float radius=length(p-tide.xy)+.22*wave+.07*ripple;
    float rings=1.-smoothstep(.02,.16,abs(sin(radius*3.-time*1.4)));
    water+=vec3(.17,.61,.59)*rings*smoothstep(-3.,0.,tide.z)*(1.-smoothstep(4.,7.,radius))*(.52+.4*crest);
    float pool=exp(-length(offset)*1.12);
    vec2 view=normalize(cameraPosition.xz-lamp);
    float stripe=abs(dot(offset,vec2(-view.y,view.x))+.17*wave+.09*ripple);
    float reflection=exp(-stripe*3.-length(offset)*.35)*smoothstep(0.,1.,dot(offset,view));
    water+=vec3(1.,.43,.075)*(pool+reflection*(.45+1.55*smoothstep(.1,.85,ripple)));
    gl_FragColor=vec4(water*(1.-night*.39),1.);
  }`
}));
sea.rotation.x=-Math.PI/2;scene.add(sea);
scene.fog=new T.FogExp2('#7792a7',.0036);
const skylight=new T.HemisphereLight('#ffe2c4','#718a96',1.65);
scene.add(skylight);
const sundown=new T.DirectionalLight('#ffca8d',2.15);sundown.position.set(-70,90,40);scene.add(sundown);
function distantCoast(){
  const g=group();
  for(let i=0;i<78;i++){
    const a=i*Math.PI*2/78,r=245+random()*75,h=9+random()*20;
    rock(g,i%3?'#304967':'#415b70',Math.sin(a)*r,-4,Math.cos(a)*r,32+random()*35,h,30);
  }
  const volcano=group(g,38,-1,-174);
  tube(volcano,'#615668',0,19,0,8,52,38,11);
  tube(volcano,'#8b6865',0,42,0,4.8,9,10,11);
  tube(volcano,'#ffa35c',0,47.2,0,4.5,4.7,.45,11,true);
  const magma=new T.MeshBasicMaterial({color:'#ff853b',fog:false});
  for(let j=0;j<5;j++){
    const a=j*.58+.1,points=[[4.7,47],[8.5,39],[18,29],[29,18]];
    for(let k=1;k<points.length;k++){
      const pt=([r,y],o)=>[r*Math.sin(a+o),y,r*Math.cos(a+o)];
      const lava=rod(volcano,'#ff7839',pt(points[k-1],(k%2)*.06),pt(points[k],((k+1)%2)*.06),.79);
      lava.material=magma;
    }
  }
  for(let j=0;j<12;j++)rock(volcano,'#8d7984',j*1.8,49+j*1.6,-j*.4,2+j*.48,2+j*.26,3+j*.3);
  bake(g);
  halo(g,38,47,-168,36,'#ff631e');
}
distantCoast();
