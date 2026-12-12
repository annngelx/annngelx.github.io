// The orbital deck kitten. Its face and coat are independent of the water garden.
// Local coordinates are metres. The face looks along -Z, toward the visitor.
import * as T from 'three';
import { groom } from './fur.js';
import { clamp, lerp, smooth, TAU, makeRand } from '../util.js';

const { PI, abs, sin, cos, sqrt, exp, pow } = Math;
const color = hex => new T.Color(hex);
const vanilla = color(0xfff8ef), apricot = color(0xe7873d), ginger = color(0xbd5623);
const milk = color(0xfffbf3), coral = color(0xff8189), peach = color(0xffbfb5);
const mat = o => new T.MeshStandardMaterial(o);
const V = (x,y,z) => new T.Vector3(x,y,z);
const sq = x => x*x;
const bell = (x,w) => exp(-sq(x/w));
const power = (x,k) => Math.sign(x)*pow(abs(x),k);
function child(parent, item, x=0, y=0, z=0) {
  item.position.set(x,y,z); parent.add(item); return item;
}
function solid(parent,geometry,material,...p) {
  const o = child(parent,new T.Mesh(geometry,material),...p);
  o.castShadow = true; return o;
}
function round(parent,material,x,y,z,w,h,d,seg=28) {
  return solid(parent,new T.SphereGeometry(1,seg,Math.ceil(seg*.67)).scale(w,h,d),material,x,y,z);
}
function line(parent, points, radius, material, taper=false) {
  const path = new T.CatmullRomCurve3(points.map(p=>V(...p)));
  const geo = new T.TubeGeometry(path,16,radius,7,false);
  if(taper) {
    const a = geo.attributes.position, v = new T.Vector3();
    for(let i=0; i<a.count; i++){
      const f=Math.floor(i/8)/16;
      v.fromBufferAttribute(a,i).lerp(path.getPointAt(f),pow(f,1.3)*.94);
      a.setXYZ(i,v.x,v.y,v.z);
    }
  }
  return solid(parent,geo,material);
}

// Parametric skins. Shape, pigmentation and ambient occlusion share a surface.
function sculpt(seg, shape) {
  const g = new T.SphereGeometry(1,seg,Math.floor(seg*.66));
  const p = g.attributes.position, colors = new Float32Array(p.count*3);
  const paint = new T.Color();
  for(let i=0;i<p.count;i++){
    const [x,y,z]=shape(p.getX(i),p.getY(i),p.getZ(i),paint.copy(vanilla));
    p.setXYZ(i,x,y,z); paint.toArray(colors,i*3);
  }
  g.setAttribute('color',new T.BufferAttribute(colors,3));
  g.computeVertexNormals();
  // Weld shading where the sphere's UVs meet.
  const n=g.attributes.normal;
  for(let j=0;j<n.count;j+=seg+1) {
    const v = new T.Vector3().fromBufferAttribute(n,j).add(new T.Vector3().fromBufferAttribute(n,j+seg)).normalize();
    for(const i of [j,j+seg]) n.setXYZ(i,v.x,v.y,v.z);
  }
  return g;
}

function irisTexture() {
  const canvas = document.createElement('canvas'); canvas.width=canvas.height=512;
  const c=canvas.getContext('2d'), rand=makeRand(716);
  c.translate(256,256);
  const circle=(x,y,r,paint)=>{
    c.fillStyle=paint;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();
  };
  const grad=c.createLinearGradient(0,-245,0,245);
  [['#201824',0],['#281d25',.4],['#694532',.72],['#d6873d',.93],['#473040',1]].forEach(([v,s])=>grad.addColorStop(s,v));
  circle(0,0,380,'#251526'); circle(0,0,237,grad);
  for(let i=0;i<320;i++){
    c.rotate(TAU/320);
    c.strokeStyle=rand()<.5?'#ffc67e29':'#36182345';
    c.lineWidth=rand()*3; c.beginPath();c.moveTo(0,164+rand()*24); c.lineTo(3,228-rand()*12); c.stroke();
  }
  circle(0,-18,187,'#100e1a');
  const sky=c.createLinearGradient(0,-232,0,80);
  sky.addColorStop(0,'#897ec2ab');sky.addColorStop(1,'#53547600');
  c.beginPath(); c.ellipse(0,-110,202,99,0,0,TAU);c.fillStyle=sky;c.fill();
  // Large softbox, small window bounce and a lower reflected rim.
  const glint=c.createRadialGradient(-95,-123,0,-95,-123,97);
  glint.addColorStop(0,'white');glint.addColorStop(1,'#d4eeff00');
  circle(-95,-123,97,glint);circle(-95,-123,49,'#fffef9');
  circle(-155,-46,15,'#fffeffda');circle(106,103,21,'#fff4dec9');
  c.lineCap='round';c.lineWidth=9;c.strokeStyle='#fff2bca6';
  c.beginPath();c.arc(0,0,215,PI*.3,PI*.53);c.stroke();
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;
  return tex;
}

// A subtly flattened cap means the eye sits in the socket even during a blink.
function cornea() {
  const g=new T.BufferGeometry();
  const pos=[],uv=[],idx=[];
  for(let j=0;j<=18;j++)for(let i=0;i<=64;i++){
    const x=cos(i/64*TAU)*j/18,y=sin(i/64*TAU)*j/18;
    pos.push(.057*x,.061*y,-.024*sqrt(Math.max(0,1-x*x-y*y)));
    uv.push(.5-.5*x,.5+.5*y);
    const k=j*65+i;
    if(j&&i)idx.push(k-66,k-1,k,k-66,k,k-65);
  }
  g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}

function profile(y) {
  const v=y/.266, r=pow(Math.max(0,1-v*v),.462);
  return [.332*r*(1-.093*v+.042*bell(v+.28,.29)), .274*r*(1-.05*v)];
}
function front(x,y){
  const [rx,rz]=profile(y), X=abs(x);
  const cheeks=.017*bell(X-.046,.059)*bell(y+.078,.052);
  const chin=.009*bell(x,.087)*bell(y+.113,.035);
  const nose=.008*bell(x,.04)*bell(y+.034,.072);
  const socket=.012*bell(X-.128,.076)*bell(y+.012,.072);
  return -rz*pow(Math.max(0,1-pow(X/Math.max(rx,.00001),2.18)),1/2.18)-cheeks-chin-nose+socket;
}
function face(x,y,z,c) {
  const latitude=y*.266,[rx,rz]=profile(latitude),d=Math.hypot(x,z)||1;
  const xx=rx*power(x/d,2/2.18), X=abs(xx), yy=latitude, zz=z<0?front(xx,yy):rz*power(z/d,2/2.18);
  // White blaze widens over the bridge of the nose, with small uneven edges.
  const patch=.028 + .29*sq(clamp((.132-yy)/.231)) + .006*sin(44*yy+xx*19);
  const blend=smooth(-.034,.024,X-patch)+smooth(.102,.26,yy)+smooth(-.21,.085,zz);
  const cap=clamp(blend)*smooth(-.14,-.005,yy+.04*smooth(-.12,.1,zz));
  c.lerp(apricot,cap);
  const stripe=bell(X-.072-.26*yy,.022)*smooth(.025,.22,yy)
    +bell(X-.15-.16*yy,.019)*smooth(.046,.208,yy)
    +bell(yy-.032+.24*(X-.25),.012)*smooth(.2,.32,X)
    +bell(yy+.017+.18*(X-.25),.014)*smooth(.21,.33,X);
  c.lerp(ginger,clamp(stripe)*.64*cap);
  if(zz<0){
    const eye=sqrt(sq((X-.122)/.066)+sq((yy+.016)/.070));
    c.lerp(milk,bell(X-.05,.106)*bell(yy+.085,.065));
    c.lerp(coral,.74*bell(X-.188,.067)*bell(yy+.076,.046));
    c.lerp(peach,.65*bell(X,.043)*bell(yy+.062,.032));
    c.lerp(ginger,.09*smooth(1.22,.77,eye));
  }
  c.multiplyScalar(.76+.24*smooth(-.25,-.115,yy));
  return [xx,yy,zz];
}
function earSkin(s){
  return sculpt(56,(x,y,z,c)=>{
    const t=.5+.5*y, w=.153*(1-.68*t), a=abs(x);
    // Outer rim curves inward around a soft pink bowl.
    const inner=z<0?smooth(.65,.35,a)*smooth(.18,.36,t)*smooth(.91,.67,t):0;
    c.lerp(apricot,.98).lerp(peach,inner).lerp(coral,inner*bell(t-.46,.23)*.62);
    c.lerp(milk,.55*smooth(.47,.23,t)*smooth(.7,.25,a));
    return [x*w+s*(.093*t+.018*t*t), y*.121, z*(.092-.043*t)+.051*inner-.022*t];
  });
}
export function makeKitten({quality='high', scarfMaterial=null}={}){
  const torso=new T.Group();
  const head=child(torso,new T.Group(),0,.654,-.049);
  const skin=mat({vertexColors:true, roughness:.91, metalness:0});
  const pink=mat({color:0xfda39e,roughness:.58});
  const lips=mat({color:0x692d37,roughness:.7});

  const fur=(parent,g,p,flow='body',length=.018,density=1,mask=null)=>{
    const m=solid(parent,g,skin,...p);
    groom(m,{length,density,flow,quality,mask});
    return m;
  };
  fur(head,sculpt(120,face),[0,0,0],'head',.021,1.46,(x,y,z)=>{
    if(z>-.12)return 1;
    const eye=.17+.83*smooth(.041,.073,Math.hypot(abs(x)-.122,y+.012));
    const muzzle=smooth(.063,.13,Math.hypot(x,y+.077));
    return Math.min(eye,.055+.945*muzzle);
  });
  const eyes=[], ears=[], legs=[], happy=[];
  const iris=new T.MeshBasicMaterial({map:irisTexture(),toneMapped:false,side:T.DoubleSide});
  const lid=mat({color:0x321f27,roughness:.54});
  const whisker=mat({color:0xfff5ec,roughness:.74,transparent:true,opacity:.78});
  const dot=mat({color:0xe09a84});
  const lens=cornea();
  for(const s of [-1,1]){
    const ear=child(head,new T.Group(),s*.176,.158,.025);
    const bowl=fur(ear,earSkin(s),[0,.045,0],'ear',.018,1.3,(x,y,z)=>z<-.011?.54:1);
    bowl.rotation.y=-s*.18;

    ears.push(ear);
    const x=s*.122,y=-.016;
    const anchor=child(head,new T.Group(),x,y,front(x,y)-.007);
    anchor.rotation.y=-s*.32;
    anchor.rotation.x=-.026;
    const eye=child(anchor,new T.Group());
    round(eye,lid,0,0,.002,.061,.065,.012,40);
    solid(eye,lens,iris,0,0,-.0015);
    eyes.push(eye);
    const smile=line(anchor,[[-.048,-.009,-.016],[-.025,.008,-.021],[0,.014,-.023],[.029,.007,-.022],[.046,-.005,-.02]],.005,lid);
    smile.visible=false; happy.push(smile);
    // cheeks, tapering whiskers and dimples
    for(let j=0;j<3;j++){
      const dx=.182+j*.009,dy=-.074-.012*j;
      round(head,dot,s*dx,dy,front(dx,dy)-.006,.0027,.0024,.002,10);
      const h=.045-j*.044;
      const whisk=line(head,[[s*(dx+.025),dy,front(dx+.025,dy)],[s*.3,dy+.58*h,-.229],[s*.39,dy+.9*h,-.209],[s*(.447-.013*j),dy+h-.019,-.176]],.0016,whisker,true);
      whisk.castShadow=false;
    }
  }
  const yN=-.058, nz=front(0,yN);
  const nose=solid(head,sculpt(36,(x,y,z,c)=>[x*.024*(1+.46*y),y*.015,z*.012]),mat({color:0xf38f91,roughness:.46}),0,yN,nz-.005);
  nose.rotation.x=-.13;
  const chin=child(head,new T.Group(),0,-.087,front(0,-.087)-.006);
  line(chin,[[0,.017,0],[0,.007,-.002],[0,0,0]],.0027,lips);
  const mouth=[];
  for(const s of [-1,1])mouth.push(line(chin,[[0,0,-.001],[s*.012,-.009,-.002],[s*.026,-.01,0],[s*.039,-.002,.002]],.00325,lips,true));
  const yawn=child(chin,new T.Group());
  round(yawn,mat({color:0x702534}),0,-.037,.001,.038,.051,.016);
  round(yawn,pink,0,-.058,-.011,.031,.026,.006);
  yawn.visible=false;
  // A short, pear-shaped belly, seated haunches and two soft, independent paws.
  fur(torso,sculpt(68,(x,y,z,c)=>{
    c.lerp(apricot,.92*smooth(.04,.18,.19*z+.06*x+.04*y));
    c.multiplyScalar(.64+.36*smooth(-.9,-.52,y)*smooth(.87,.41,y));
    return [x*(.232-.042*y),y*.271,z*(.212-.009*y)];
  }),[0,.257,.032],'body',.021);
  for(const s of [-1,1]){
    fur(torso,sculpt(38,(x,y,z,c)=>{
      c.lerp(apricot,.77*smooth(-.44,.4,z));c.multiplyScalar(.85+.14*y);
      return [x*.115,y*.139,z*.164];
    }),[s*.183,.144,.033],'body',.018,.7);
    fur(torso,sculpt(34,(x,y,z,c)=>[x*.082,y*.066,z*.105]),[s*.21,.063,-.11],'paw',.013,.84);
    const shoulder=child(torso,new T.Group(),s*.108,.344,-.111);
    fur(shoulder,sculpt(52,(x,y,z,c)=>{
      const r=1-.13*y+.07*bell(y+.72,.24);
      c.multiplyScalar(1-.19*smooth(-.24,.84,y)).lerp(apricot,.74*bell(y-.04+.24*x*s,.32)*smooth(-.22,.75,x*s+.24));
      return [x*.09*r,y*.164,z*.089*r+y*.044-.04*sq(Math.min(0,y))];
    }),[0,-.138,-.056],'paw',.017);
    for(let j=-1;j<=1;j++){
      const x=j*.042, z=-.166+.011*abs(j);
      fur(shoulder,sculpt(24,(x,y,z)=>[x*.041,y*.049,z*.064]),[x,-.286,z],'paw',.012,.94);
      round(shoulder,pink,x,-.324,z-.009,.0165,.009,.021);
    }
    round(shoulder,pink,0,-.313,-.121,.035,.008,.024);
    legs.push(shoulder);
  }
  const scarf=scarfMaterial||mat({color:0xffae25,roughness:.73});
  // Bias-cut wrap with two overlapping folds and a little enamel star charm.
  for(const [r,w,h,t] of [[.193,.038,.393,.087],[.19,.039,.433,-.116]]){
    const fold=solid(torso,new T.TorusGeometry(r,w,18,74).rotateX(PI/2),scarf,0,h,-.008);
    fold.scale.set(1.09,.94,1.04);fold.rotation.z=t;
  }
  const pin=child(torso,new T.Group(),.014,.388,-.263);
  pin.rotation.set(-.17,-.1,0);
  const gold=mat({color:0xffc048,metalness:.48,roughness:.26});
  const enamel=mat({color:0x1c3850,metalness:.39,roughness:.22});
  round(pin,gold,0,0,0,.045,.046,.015);
  round(pin,enamel,0,0,-.006,.038,.038,.014);
  const star=new T.Shape();
  star.moveTo(0,.033);
  star.quadraticCurveTo(.003,.003,.03,0);star.quadraticCurveTo(.003,-.003,0,-.033);
  star.quadraticCurveTo(-.003,-.003,-.03,0);star.quadraticCurveTo(-.003,.003,0,.033);
  const jewel=mat({color:0xffeaa1,emissive:0xffbd48,emissiveIntensity:1.1,roughness:.32});
  solid(pin,new T.ExtrudeGeometry(star,{depth:.003,bevelThickness:.001,bevelSize:.001,bevelSegments:3}),jewel,0,0,-.024);
  const tailFur=mat({vertexColors:true,roughness:.87});
  function expression(open,joy=0,sleepy=0,gazeX=0,gazeY=0,wink=0) {
    for(let i=0;i<2;i++){
      const squint=Math.max(joy,sleepy,i?wink:0);
      eyes[i].visible=squint<.76;
      happy[i].visible=squint>=.76;
      happy[i].rotation.z=sleepy>.65?PI:0;
      eyes[i].scale.set(.884,.802*clamp(open*(1-squint),.053,1.1),.94);
      eyes[i].position.set(.007*gazeX,.005*gazeY,0);
    }
    mouth.forEach(curve=>curve.visible=sleepy<.33);
    yawn.visible=sleepy>.15;
    yawn.scale.set(Math.max(.02,sleepy),Math.max(.02,sleepy),1);
    jewel.emissiveIntensity=1.12+1.7*joy;
  }
  return {torso,head,eyes,ears,legs,pin,expression,tailFur};
}
