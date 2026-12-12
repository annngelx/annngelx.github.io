// A tiny observatory for the cover. No image-based animation. Camera and
// lights are independent of the much larger water garden.
import * as T from 'three';
import {makeKitten} from './cover/kitten.js';
import {duckling} from './duck.js';
import {groom} from './cover/fur.js';
import {TAU,Spring,lerp,clamp,smooth} from './util.js';
const {sin,cos,abs,PI,exp}=Math;
const color=(hex,power=1)=>new T.Color(hex).multiplyScalar(power);
const basic=(c,p=1,extra={})=>new T.MeshBasicMaterial({color:color(c,p),...extra});
const standard=o=>new T.MeshStandardMaterial(o);
function put(parent,geometry,material,x=0,y=0,z=0){
  const o=new T.Mesh(geometry,material);o.position.set(x,y,z);parent.add(o);return o;
}
function group(parent,x=0,y=0,z=0){
  const g=new T.Group();g.position.set(x,y,z);parent.add(g);return g;
}
function texture(size,paint){
  const c=document.createElement('canvas');c.width=c.height=size;
  const ctx=c.getContext('2d');paint(ctx,size);
  const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;return tex;
}
function disk(g,r,y,color) {
  const m=put(g,new T.CircleGeometry(r,128),color,0,y,0);
  m.rotation.x=-PI/2;return m;
}
function ring(g,r,y,tube,material) {
  const o=put(g,new T.TorusGeometry(r,tube,8,128),material,0,y,0);
  o.rotation.x=PI/2;return o;
}
function deck(parent,glow){
  const base=group(parent);
  const blue=basic(0x76eaff,2.3), lilac=basic(0xb4aaff,2.3);
  const cover=standard({color:0x405189,metalness:.21,roughness:.28});
  const dark=standard({color:0x1b305a,metalness:.39,roughness:.2});
  // Machined fluted edge, luminous glass seam, fine radial graduations.
  const section=[[0,-.107],[.325,-.107],[.425,-.086],[.57,-.083],[.65,-.046],[.658,-.024],[.64,-.004],[.58,0],[0,0]];
  put(base,new T.LatheGeometry(section.map(([x,y])=>new T.Vector2(x,y)),128),dark);
  ring(base,.649,-.028,.019,cover);
  ring(base,.635,-.049,.0053,blue);
  ring(base,.547,-.082,.006,lilac);
  ring(base,.626,-.006,.005,blue);
  ring(base,.56,.0003,.0022,lilac);
  const top=texture(768,(c,n)=>{
    const r=n/2;c.translate(r,r);
    const rad=c.createRadialGradient(-r*.07,r*.12,0,0,0,r);
    ['#263153','#617bbb','#a3b1f1','#546ec6'].forEach((v,i)=>rad.addColorStop([0,.6,.91,1][i],v));
    c.fillStyle=rad;c.fillRect(-r,-r,n,n);
    for(let i=0;i<180;i++){
      c.rotate(TAU/180);
      c.fillStyle=i%5?'#ceecffad':'white';
      c.fillRect(0,r*.96,i%5?1:3,i%5?8:15);
    }
  });
  disk(base,.617,.0008,standard({map:top,roughness:.34,metalness:.14}));
  const dots=group(base);
  for(let i=0;i<12;i++){
    const a=i*TAU/12;
    const o=put(dots,new T.BoxGeometry(.066,.006,.006),i%3?blue:lilac, .667*sin(a),-.024,.667*cos(a)); o.rotation.y=a;
  }
  const black=basic(0x122036,1,{map:glow,transparent:true,depthWrite:false,opacity:.66});
  function shadow(x,z,w,d) {
    const o=put(base,new T.PlaneGeometry(w,d),black,x,.004,z);o.rotation.x=-PI/2;
  }
  shadow(.125,-.039,.95,.838);shadow(-.321,-.126,.59,.56);
  shadow(.13,-.18,.635,.32);shadow(-.31,-.18,.47,.32);shadow(.44,-.04,.29,.43);
  for(const x of [-.084,.336])shadow(x,-.11,.265,.28);
  for(const x of [.018,.234,-.392,-.261])shadow(x,-.235,.25,.24);
  const haze=basic(0x7b97ff,1.8,{map:glow,transparent:true,depthWrite:false,opacity:.68,blending:T.AdditiveBlending});
  put(base,new T.PlaneGeometry(2.01,.34),haze,0,-.104,.14);
  const hover=group(base);
  ring(hover,.707,-.103,.0015,blue);
  ring(hover,.618,-.124,.0013,lilac);
  return (t,v)=>{dots.rotation.y=t*.11;hover.position.y=.01*sin(t*2.4);haze.opacity=.56+.08*sin(t*2)+v*.25};
}
function tail(parent,quality) {
  const path=new T.CatmullRomCurve3([[0,.105,.22],[.22,.082,.248],[.37,.104,.158],[.432,.13,-.044],[.44,.22,-.17],[.397,.291,-.224]].map(a=>new T.Vector3(...a)));
  const g=new T.TubeGeometry(path,42,.082,22,false), a=g.attributes.position;
  const pigment=[];
  for(let i=0;i<a.count;i++){
    const u=Math.floor(i/23)/42,center=path.getPointAt(u),offset=new T.Vector3().fromBufferAttribute(a,i).sub(center);
    offset.multiplyScalar(u>.838 ? Math.sqrt(Math.max(0,1-((u-.838)/.162)**2)) : 1);
    offset.add(center);a.setXYZ(i,offset.x,offset.y,offset.z);
    const c=color(0xec8c4f).lerp(color(0xbc6131),.55*((1+sin(22*u))*.5)**5).lerp(color(0xfff2e4),smooth(.64,.73,u));
    pigment.push(...c.toArray());
  }
  g.setAttribute('color',new T.Float32BufferAttribute(pigment,3));g.computeVertexNormals();
  const o=put(parent,g,standard({vertexColors:true,roughness:.89}));
  groom(o,{length:.015,density:.66,quality,flow:'body'});
  return o;
}

// The stem stays between the toes as the paw comes up.
function daisy(parent) {
  const flower=group(parent);
  const green=standard({color:0x6bae35,roughness:.7});
  put(flower,new T.CylinderGeometry(.008,.01,.35,12),green,0,.117);
  const leaf=new T.SphereGeometry(1,20,12).scale(.024,.06,.009);
  for(const s of [-1,1]){
    const blade=put(flower,leaf,green,s*.039,.133+s*.025);
    blade.rotation.set(.08,.22*s,-s*.92);
  }
  const bloom=group(flower,0,.297);
  bloom.rotation.set(.3,-.23,.17);
  const yellow=standard({color:0xffda28,roughness:.65,emissive:0x5e3b00});
  const petal=new T.SphereGeometry(1,20,12).scale(.03,.062,.018);
  for(let i=0;i<10;i++){
    const ray=group(bloom);
    ray.rotation.z=TAU*i/10;
    put(ray,petal,yellow,0,.068,i%2*.003).rotation.x=-.14;
  }
  put(bloom,new T.SphereGeometry(.052,28,14),standard({color:0xff9008}),0,0,-.02).scale.z=.64;
  return flower;
}

// The two costumes are built only on their first appearance. Both are
// attached to the head so the brim and microphone follow every glance.
function sunhat(head) {
  const hat=group(head);
  const straw=standard({color:0xffca22,roughness:.83});
  const honey=standard({color:0xf59110,roughness:.62});
  const weave=standard({color:0xffe46f,roughness:.72});
  const turn=(profile,m)=>put(hat,new T.LatheGeometry(profile.map(p=>new T.Vector2(...p)),80),m);
  turn([[0,-.01],[.24,-.01],[.314,-.02],[.36,-.041],[.37,-.038],[.371,-.028],
    [.35,-.013],[.315,.001],[.279,.011],[.271,.016],[.263,.05],[.25,.085],
    [.23,.116],[.2,.144],[.167,.162],[.118,.178],[.055,.187],[0,.189]],straw);
  ring(hat,.366,-.034,.007,honey);
  ring(hat,.345,-.009,.0026,weave);
  turn([[.271,.015],[.275,.021],[.267,.056],[.26,.061]],honey);
  ring(hat,.266,.056,.0036,weave);
  const sprig=group(hat,.163,.04,-.209);
  sprig.rotation.set(.2,-.65,-.22);
  const petals=standard({color:0xfffeed,roughness:.62});
  const petal=new T.SphereGeometry(1,14,10).scale(.013,.022,.01);
  for(let i=0;i<7;i++){
    const ray=group(sprig);
    ray.rotation.z=i*TAU/7;
    put(ray,petal,petals,0,.026,-.004);
  }
  put(sprig,new T.SphereGeometry(.021,20,10),straw,0,0,-.014);
  return hat;
}
function headset(head) {
  const set=group(head);
  const graphite=standard({color:0x181c39,roughness:.45,metalness:.32});
  const cushion=standard({color:0x322f4a,roughness:.93});
  const shell=standard({color:0x4b5094,roughness:.27,metalness:.46});
  const ice=basic(0x90f5ff,2.15);
  const tube=(points,r,m)=>{
    const path=new T.CatmullRomCurve3(points.map(a=>new T.Vector3(...a)));
    return put(set,new T.TubeGeometry(path,48,r,12,false),m);
  };
  const arc=[[-.36,.048,-.086],[-.318,.18,-.112],[-.2,.285,-.134],[0,.321,-.14],
    [.2,.285,-.134],[.318,.18,-.112],[.36,.048,-.086]];
  tube(arc,.029,graphite);
  tube(arc.map(([x,y,z])=>[x,y+.008,z-.026]),.0048,ice);
  for(const s of [-1,1]){
    const cup=group(set,s*.341,.012,-.092);
    cup.rotation.y=s*.49;
    put(cup,new T.SphereGeometry(.124,32,24),cushion).scale.set(.58,1.19,.98);
    put(cup,new T.SphereGeometry(.112,32,24),graphite,s*.043).scale.set(.62,1.22,1);
    put(cup,new T.SphereGeometry(.088,32,24),shell,s*.080).scale.set(.47,1.12,1);
    put(cup,new T.TorusGeometry(.077,.005,8,50),ice,s*.099).rotation.y=PI/2;
  }
  tube([[-.394,-.032,-.162],[-.365,-.089,-.249],[-.225,-.118,-.332],[-.145,-.11,-.347]],.009,graphite);
  const mic=put(set,new T.SphereGeometry(.028,24,16),graphite,-.122,-.11,-.349);
  mic.scale.x=1.74;mic.rotation.z=.12;
  put(set,new T.SphereGeometry(.007,12,8),ice,-.107,-.11,-.375);
  return set;
}

function valentine(parent){
  const gift=group(parent);
  const path=new T.Shape();
  path.moveTo(0,.045);
  path.bezierCurveTo(.043,.122,.15,.055,.072,-.025);
  path.lineTo(0,-.089);path.lineTo(-.072,-.025);
  path.bezierCurveTo(-.15,.055,-.043,.122,0,.045);
  const candy=standard({color:0xf53667,roughness:.25,metalness:.1,emissive:0xb51232,emissiveIntensity:.5});
  put(gift,new T.ExtrudeGeometry(path,{depth:.02,bevelThickness:.024,bevelSize:.016,bevelSegments:7}),candy);
  put(gift,new T.SphereGeometry(.009,16,12),basic(0xffdeec),.064,.052,-.024).scale.x=1.75;
  return gift;
}

function bloomMap() {
  return texture(128,(c,n)=>{
    const grad=c.createRadialGradient(64,64,0,64,64,64);
    for(const [stop,alpha] of [[0,1],[.28,.82],[.56,.38],[.83,.05],[1,0]]) grad.addColorStop(stop,'rgba(255,255,255,'+alpha+')');
    c.fillStyle=grad;c.fillRect(0,0,n,n);
  });
}
function decorations(flight,glow){
  const spark=new T.Shape();
  spark.moveTo(0,1);spark.quadraticCurveTo(.09,.08,.83,0);spark.quadraticCurveTo(.09,-.08,0,-1);
  spark.quadraticCurveTo(-.09,-.08,-.83,0);spark.quadraticCurveTo(-.09,.08,0,1);
  const geometry=new T.ExtrudeGeometry(spark,{depth:.08,bevelThickness:.09,bevelSize:.068,bevelSegments:5});
  const teal=standard({color:0xacfaff,emissive:0x31caff,emissiveIntensity:1.55,metalness:.25,roughness:.27});
  const amber=standard({color:0xffd258,emissive:0xffa62a,emissiveIntensity:1,metalness:.42,roughness:.3});
  const sparks=[[.56,.874,.03,.057],[-.515,.77,.14,.042],[.625,.803,.03,.018],[-.582,.54,.16,.023],[.36,1.048,.05,.018]].map(([x,y,z,s],i)=>{
    const holder=group(flight,x,y,z),o=put(holder,geometry,i%2?teal:amber);
    const sprite=new T.Sprite(new T.SpriteMaterial({map:glow,color:i%2?0x46dfff:0xffab5c,blending:T.AdditiveBlending,transparent:true,opacity:.51,depthWrite:false}));
    holder.add(sprite);sprite.scale.setScalar(5.4);
    return {o,holder,y,s};
  });
  const ellipse=group(flight,0,.546,.13);
  ellipse.rotation.set(-.44,.18,.525);
  const orbit=ring(ellipse,.79,0,.00104,basic(0xc5eaff,1.3,{transparent:true,opacity:.55,depthWrite:false}));
  orbit.scale.y=.65;
  const planet=group(ellipse);
  put(planet,new T.SphereGeometry(.032,30,20),teal);
  ring(planet,.051,0,.003,basic(0xffcf8a,1.3)).rotation.x=1.06;
  const burst=group(flight);
  const stars=Array.from({length:11},(_,i)=>put(burst,geometry,i%2?teal:amber));
  return (t,pulse)=>{
    const a=t*.31+2.64;
    planet.position.set(.79*cos(a),0,.79*.65*sin(a));
    sparks.forEach(({o,holder,y,s},i)=>{
      holder.scale.setScalar(s*(1+.13*sin(2*t+4*i)));
      holder.position.y=y+.026*sin(t*1.52+2*i);
      o.rotation.set(.23,.56*cos(1.1*t+i),.14*sin(t+i));
    });
    burst.visible=pulse>0;
    if(pulse>0)stars.forEach((o,i)=>{
      const b=i*TAU/stars.length, r=.26+.52*pulse;
      o.position.set(.12+r*cos(b),.63+sin(b)*r*.76,.15+.49*cos(i*17));
      o.rotation.z=b+t; o.scale.setScalar(.038*sin(PI*pulse));
    });
  }
}

export function launch(canvas){
  const host=canvas.closest('.port');
  const page=canvas.closest('.sky');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const mobile=matchMedia('(max-width: 760px)').matches;
  const quality=mobile?'mid':'high';
  const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});
  renderer.toneMapping=T.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.06;
  const scene=new T.Scene(), camera=new T.PerspectiveCamera(25,1,.05,16);
  camera.layers.enable(1);
  camera.position.set(0,1.28,-3.81);camera.lookAt(0,.407,0);
  scene.add(new T.HemisphereLight(0xfff4ef,0xabbeea,1.28));
  const light=(pos,c,p)=>{
    const m=new T.DirectionalLight(c,p);m.position.set(...pos);scene.add(m);return m;
  };
  light([2.5,3,-3],0xffead7,2.22);
  light([-2.4,1.3,-1],0xadddff,.57);
  const rim=light([-2,1.9,2.6],0x80caff,3.9);
  light([2,1,2],0xffb2b3,2.1);
  const flight=group(scene),glow=bloomMap();
  const deckMotion=deck(flight,glow),skyMotion=decorations(flight,glow);
  const cat=makeKitten({quality}), friend=duckling(quality);
  const pivot=group(flight,.126,-.005,.019);pivot.add(cat.torso);
  const plume=tail(pivot,quality),flower=daisy(cat.torso);
  let hat,phones,heart;
  const beans=group(cat.legs[1]),blush=standard({color:0xff9ca1,roughness:.72});
  for(let i=-1;i<=1;i++)
    put(beans,new T.SphereGeometry(.017,16,10),blush,.043*i,-.338,-.177+.012*abs(i)).scale.set(.92,.54,1.2);
  put(beans,new T.SphereGeometry(.033,22,14),blush,0,-.331,-.118).scale.set(1.17,.43,.86);
  // A small hanging fold at the knot beside the chest.
  const tie=standard({color:0xffb432,roughness:.85});
  const knot=put(cat.torso,new T.SphereGeometry(.055,28,18),tie,.21,.405,-.105);
  knot.scale.set(.88,.87,1.05);
  const flap=new T.Shape();
  flap.moveTo(0,0);flap.bezierCurveTo(.037,-.05,.075,-.038,.139,-.094);
  flap.lineTo(.106,-.088);flap.lineTo(.112,-.125);flap.bezierCurveTo(.063,-.11,-.014,-.07,0,0);
  const ribbon=put(cat.torso,new T.ExtrudeGeometry(flap,{depth:.008,bevelSize:.006,bevelThickness:.004,bevelSegments:4}),tie,.217,.399,-.119);
  ribbon.rotation.y=-.34;
  flight.add(friend.root);friend.root.scale.setScalar(1.28);
  const x=new Spring(0,34,.77),y=new Spring(0,34,.78);
  const eyeX=new Spring(0,420,.93),eyeY=new Spring(0,420,.93);
  const pointer=new T.Vector2(0,0);
  let lastMove=-10, rub=0;
  let active=false,raf=0,last=0,t=0,night=document.documentElement.dataset.worldMood==='night';
  let beat=Number(host.dataset.action)||0,lastPet=beat?-.57:-12;
  let rect=host.getBoundingClientRect();
  function frame(elapsed){
    t+=elapsed;
    const dt=Math.min(.068,elapsed);
    const since=t-lastPet;
    const pulse=smooth(0,.94,since);
    const hello=since<1.85?smooth(0,.32,since)*smooth(1.82,1.24,since):0;
    const wave=beat===1?hello:0, yawn=beat===2?hello:0, nuzzle=beat===3?hello:0, gift=beat===4?hello:0;
    const sunny=beat===5?hello:0, call=beat===6?hello:0;
    const peek=beat===7?hello:0, kiss=beat===8?hello:0;
    const nod=sin(since*10)*sunny;
    const blink=Math.min(abs((t%5.82)-3.1),abs((t%8.4)-6.68));
    // A brief look at the duckling, then at the bright star on the left.
    // Saccades lead the neck and the eyes settle as the neck catches up.
    const track=smooth(4.2,3.1,t-lastMove);
    const phase=t%13.7;
    const duck=smooth(2.23,2.39,phase)*smooth(3.94,3.79,phase);
    const star=smooth(7.14,7.26,phase)*smooth(8.91,8.75,phase);
    const fx=lerp(.98*duck-.88*star,pointer.x,track)*(1-hello);
    const fy=lerp(-.94*duck+.89*star,pointer.y,track)*(1-hello);
    const vx=x.step(fx,dt),vy=y.step(fy,dt);
    const gx=eyeX.step(fx,dt),gy=eyeY.step(fy,dt);
    rub*=exp(-3.4*dt);
    const purr=smooth(.23,.82,rub)*(1-hello);
    const br=sin(t*2.3);

    flight.position.y=.02*sin(t*1.54);
    flight.rotation.set(.01*sin(t),.047*sin(t*.59)+.087*vx,.025*cos(t*1.38));
    cat.torso.scale.y=1+.009*br+.018*hello;
    cat.torso.rotation.z=.009*br+.105*nuzzle;
    cat.head.position.y=.654-.041*peek;
    cat.head.rotation.set(.193+.023*sin(t*.77)+.145*vy+.34*yawn-.18*nuzzle+.1*nod-.09*peek+.13*purr,
      -.15+.096*cos(t*.9)+.42*vx+.58*nuzzle+.22*call-.12*kiss,
      -.138+.079*sin(t*1.14)+.115*vx+.24*wave+.04*yawn-.23*gift-.055*sunny+.27*call+.35*kiss-.17*purr,'YXZ');
    if(sunny && !hat)hat=sunhat(cat.head);
    if(hat){
      hat.visible=sunny>.02;
      hat.position.set(.04,.191+.13*(1-sunny),-.002);
      hat.scale.setScalar(1-(1-sunny)**3);
      hat.rotation.set(-.055,.04,-.126-.025*nod);
    }
    if(call && !phones)phones=headset(cat.head);
    if(phones){
      phones.visible=call>.02;
      phones.scale.setScalar(1-(1-call)**3);
      phones.position.y=.14*(1-call)-.013;
    }
    const hiding=peek*smooth(.95,.72,since);
    cat.expression(smooth(.008,.105,blink),Math.max(.88*wave,nuzzle,hiding,purr),yawn,
      -1.44*gx+.68*vx,1.44*gy-.68*vy,kiss);
    if(kiss && !heart)heart=valentine(flight);
    if(heart){
      heart.visible=kiss>.01;
      heart.scale.setScalar(kiss*(.96+.075*sin(15*since)));
      heart.position.set(.457+.085*since,.477+.119*since,-.307);
      heart.rotation.set(-.14,.12*cos(9*since),-.26+.12*sin(6*since));
    }
    const paw=cat.legs[1];
    paw.rotation.set(1.79*wave+.86*gift+1.63*call+1.28*kiss,.11*call,
      wave*(.43+.17*sin(15*t))+.61*gift+call*(.70+.14*sin(12*since))+.68*kiss);
    beans.visible=wave+call>.05;
    beans.scale.y=.91+.09*smooth(.35,.92,wave+call);
    flower.visible=gift>.02;
    if(flower.visible){
      paw.updateMatrix();
      flower.position.set(0,-.296,-.174).applyMatrix4(paw.matrix);
      flower.rotation.z=-.56+.065*sin(5*t);
      flower.scale.setScalar(gift);
    }
    cat.legs[0].rotation.set(.36*yawn+1.38*sunny,0,-.27*sunny);
    cat.legs.forEach((leg,i)=>{
      const cover=peek*(i?1:smooth(1.12,.72,since));
      leg.rotation.x+=1.86*cover;
      leg.rotation.z+=(i?1:-1)*.072*cover;
      leg.position.y=.344+.04*cover;
      leg.position.z=-.111-.08*cover;
    });
    cat.ears.forEach((o,i)=>{
      o.rotation.z=(i?1:-1)*(.027*sin(t*1.6)+.19*exp(-((t%6.1-1.47-i*.27)**2)*78)+.16*hello);
      o.scale.y=1-(i?.94:.04)*sunny;
    });
    ribbon.rotation.z=.13*sin(t*3.7)+.18*wave;
    plume.rotation.y=.074*sin(2.14*t)+.08*hello;
    friend.root.position.set(-.323,-.001+.067*wave*abs(sin(7*t)),-.105);
    friend.update(t,dt,{joy:Math.max(wave,peek-hiding,kiss),gaze:-vx*.8+nuzzle,nuzzle});
    deckMotion(t,hello);skyMotion(t,pulse<1?pulse:0);
    rim.intensity=lerp(rim.intensity,night?4.1:2.85,dt===0?1:1-exp(-dt*4));
    renderer.render(scene,camera);
  }
  function size(){
    rect=host.getBoundingClientRect();
    renderer.setPixelRatio(Math.min(2,Math.max(1.25,devicePixelRatio),1250/rect.width));
    renderer.setSize(Math.round(rect.width),Math.round(rect.height),false);
    camera.aspect=rect.width/rect.height;camera.updateProjectionMatrix();frame(0);
  }
  function loop(now){
    raf=0;
    if(!active||document.hidden||reduce.matches)return;
    if(now-last>=1000/45-1){frame((now-last)/1000);last=now}
    raf=requestAnimationFrame(loop);
  }
  function wake(){if(!raf&&active&&!reduce.matches&&!document.hidden){last=performance.now();raf=requestAnimationFrame(loop)}}
  size();
  host.classList.add('online');
  new ResizeObserver(size).observe(host);
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;wake()}).observe(host);
  document.addEventListener('visibilitychange',wake);
  reduce.addEventListener('change',()=>{pointer.set(0,0);frame(0);wake()});
  page.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch'||reduce.matches)return;
    const r=host.getBoundingClientRect();
    const u=(e.clientX-r.left)/r.width-.43,v=.365-(e.clientY-r.top)/r.height;
    if(abs(u)<.16 && v>.04 && v<.16)rub=Math.min(1,rub+.008*Math.abs(e.movementX));
    pointer.set(clamp(2.9*u,-1,1),clamp(3.5*v,-1,1));
    lastMove=t;
  },{passive:true});
  page.addEventListener('pointerleave',()=>{lastMove=-10;pointer.set(0,0)});
  addEventListener('skychange',e=>{night=e.detail==='night';if(reduce.matches) frame(0)});
  host.addEventListener('pet',e=>{
    beat=e.detail;lastPet=t;
    if(reduce.matches){lastPet=t-.57;frame(0)}
  });
  host.addEventListener('rest',()=>{lastPet=-12;if(reduce.matches)frame(0)});
  canvas.addEventListener('webglcontextlost',()=>{active=false;host.classList.remove('online')});
  canvas.addEventListener('webglcontextrestored',()=>{size();host.classList.add('online');active=rect.bottom>0&&rect.top<innerHeight;wake()});
}
