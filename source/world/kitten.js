// Water garden kitten. For the homepage model, see cover/kitten.js.
// Local coordinates are metres. The face looks along -Z, toward the visitor.
import * as T from 'three';
import { groom } from './fur.js';
import { clamp, smooth } from './util.js';
import { makeEye } from './eyes.js';

const { PI, abs, sin, cos, sqrt, exp, pow } = Math;
const color = hex => new T.Color(hex);
const vanilla = color(0xfff2e4), apricot = color(0xea8b41), ginger = color(0xb45127);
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

function profile(y) {
  const v=y/.276, r=pow(Math.max(0,1-v*v),.462);
  return [.335*r*(1-.079*v+.072*bell(v+.19,.38)), .274*r*(1-.05*v)];
}
function front(x,y){
  const [rx,rz]=profile(y), X=abs(x);
  const cheeks=.035*bell(X-.054,.072)*bell(y+.044,.065)+.018*bell(X-.205,.10)*bell(y+.065,.116);
  const chin=.02*bell(x,.091)*bell(y+.105,.057);
  const nose=.013*bell(x,.047)*bell(y+.024,.079);
  const socket=.016*bell(X-.13,.069)*bell(y-.005,.062);
  return -rz*pow(Math.max(0,1-pow(X/Math.max(rx,.00001),2.18)),1/2.18)-cheeks-chin-nose+socket;
}
function face(x,y,z,c) {
  const latitude=y*.276,[rx,rz]=profile(latitude),d=Math.hypot(x,z)||1;
  const xx=rx*power(x/d,2/2.18), X=abs(xx), yy=latitude, zz=z<0?front(xx,yy):rz*power(z/d,2/2.18);
  // White blaze widens over the bridge of the nose, with small uneven edges.
  const patch=.021 + .273*sq(clamp((.118-yy)/.247)) + .005*sin(44*yy+xx*19);
  const blend=smooth(-.069,.082,X-patch)+smooth(.081,.209,yy)+smooth(-.21,.085,zz);
  const cap=clamp(blend)*smooth(-.113,.048,yy+.048*smooth(-.17,.06,zz));
  c.lerp(apricot,cap);
  const stripe=bell(X-.072-.26*yy,.022)*smooth(.025,.22,yy)
    +bell(X-.15-.16*yy,.019)*smooth(.046,.208,yy)
    +bell(yy-.032+.24*(X-.25),.012)*smooth(.2,.32,X)
    +bell(yy+.017+.18*(X-.25),.014)*smooth(.21,.33,X);
  c.lerp(ginger,clamp(stripe)*.36*cap);
  if(zz<0){
    const eye=sqrt(sq((X-.128)/.063)+sq((yy-.005)/.061));
    c.lerp(milk,bell(X-.05,.106)*bell(yy+.085,.065));
    c.lerp(coral,.84*bell(X-.179,.077)*bell(yy+.061,.044));
    c.lerp(peach,.42*bell(X,.045)*bell(yy+.035,.026));
    c.lerp(ginger,.65*smooth(1.36,.67,eye));
    // Fine tabby hairs just below the fur layer, combed around the cheeks.
    const theta=Math.atan2(yy+.045,X+.014);
    const sweep=theta*78+11*X+3*sin(yy*38);
    c.multiplyScalar(1+cap*.03*(sin(sweep)+.62*cos(2.9*sweep)));
  }
  c.multiplyScalar(.76+.24*smooth(-.25,-.115,yy));
  return [xx,yy,zz];
}
function earSkin(s){
  return sculpt(56,(x,y,z,c)=>{
    const t=.5+.5*y, w=.158*(1-.66*t), a=abs(x);
    // Outer rim curves inward around a soft pink bowl.
    const inner=z<0?smooth(.82,.58,a)*smooth(.15,.33,t)*smooth(.97,.73,t):0;
    c.lerp(apricot,.98).lerp(peach,inner).lerp(coral,inner*bell(t-.44,.27)*.83);
    c.multiplyScalar(1-inner*(.17+.17*bell(a-.43,.2))*smooth(.93,.21,t));
    c.lerp(milk,.55*smooth(.47,.23,t)*smooth(.7,.25,a));
    return [x*w+s*(.093*t+.018*t*t), y*.122, z*(.098-.043*t)+.04*inner-.044*t];
  });
}
export function makeKitten({quality='high', scarfMaterial=null}={}){
  const torso=new T.Group();
  const head=child(torso,new T.Group(),0,.644,-.058);
  const skin=mat({vertexColors:true, roughness:.91, metalness:0});
  const pink=mat({color:0xfda39e,roughness:.58});
  const lips=mat({color:0x8a4546,roughness:.7});

  const fur=(parent,g,p,flow='body',length=.018,density=1,mask=null)=>{
    const m=solid(parent,g,skin,...p);
    groom(m,{length,density,flow,quality,mask});
    return m;
  };
  fur(head,sculpt(152,face),[0,0,0],'head',.023,1.45,(x,y,z)=>{
    if(z>-.12)return 1;
    const eye=.17+.83*smooth(.041,.073,Math.hypot(abs(x)-.128,y-.005));
    const muzzle=smooth(.026,.083,Math.hypot(x,y+.05));
    return Math.min(eye,.055+.945*muzzle);
  });
  const eyes=[], ears=[], legs=[];
  const whisker=mat({color:0xfff5ec,roughness:.74,transparent:true,opacity:.86});
  const dot=mat({color:0xe09a84});

  for(const s of [-1,1]){
    const ear=child(head,new T.Group(),s*.17,.146,.001);
    const bowl=fur(ear,earSkin(s),[0,.045,0],'ear',.022,1.45,(x,y,z)=>z<-.011?.72:1);
    bowl.rotation.y=-s*.105;

    ears.push(ear);
    const x=s*.125,y=.001;
    const anchor=child(head,new T.Group(),x,y,front(x,y)-.006);
    anchor.rotation.y=-s*.32;
    anchor.rotation.x=-.075;
    eyes.push(makeEye(anchor,s));
    // cheeks, tapering whiskers and dimples
    for(let j=0;j<3;j++){
      const dx=.086+j*.013,dy=-.048-.011*j;
      round(head,dot,s*dx,dy,front(dx,dy)-.007,.0026,.002,.0017,10);
      const h=.047-j*.039;
      const whisk=line(head,[[s*(dx+.023),dy,front(dx+.023,dy)-.005],[s*.237,dy+.57*h,-.286],[s*.324,dy+.9*h,-.263],[s*(.384-.012*j),dy+h-.024,-.231]],.00155,whisker,true);
      whisk.castShadow=false;
    }
  }
  const yN=-.033, nz=front(0,yN)-.008;
  const nose=solid(head,sculpt(40,(x,y,z,c)=>{
    c.setHex(0xfc9391).lerp(coral,.6*smooth(.5,-.75,y));
    const nostril=bell(abs(x)-.54,.19)*bell(y+.12,.44);
    c.multiplyScalar(1-.68*nostril);
    return [x*.024*(1+.46*y),y*.014+.0018*x*x,z*.013+.0037*nostril];
  }),mat({vertexColors:true,roughness:.48}),0,yN,nz);
  nose.rotation.x=-.17;
  const chin=child(head,new T.Group(),0,-.057,front(0,-.057)-.01);
  const mouth=[line(chin,[[0,.017,.002],[0,.009,0],[0,0,-.003]],.0021,lips)];
  for(const s of [-1,1])mouth.push(line(chin,[[0,0,-.003],[s*.011,-.009,-.004],[s*.023,-.011,-.002],[s*.033,-.008,-.001]],.0021,lips,true));
  const yawn=child(chin,new T.Group());
  solid(yawn,sculpt(42,(x,y,z,c)=>{
    c.setHex(0x5e1e25).lerp(coral,smooth(.49,.99,Math.hypot(x,y))*.64+.2*smooth(.3,-.72,y));
    return [x*.05*(1.0-.15*y), y*.074, z*.013+.022*y*y];
  }),mat({vertexColors:true,roughness:.8}),0,-.052,-.004);
  solid(yawn,sculpt(32,(x,y,z,c)=>{
    c.setHex(0xfa8285).multiplyScalar(.75+.25*smooth(.6,-.6,y)-.14*bell(x,.1));
    return [x*.036,y*.042,z*.011];
  }),mat({vertexColors:true,roughness:.6}),0,-.088,-.012);
  yawn.visible=false;
  // A short, pear-shaped belly, seated haunches and two soft, independent paws.
  fur(torso,sculpt(68,(x,y,z,c)=>{
    c.lerp(apricot,.92*smooth(.04,.18,.19*z+.06*x+.04*y));
    c.multiplyScalar(.5+.50*smooth(-.91,-.54,y)*smooth(.68,.14,y));
    return [x*(.243-.032*y),y*.271,z*(.212-.009*y)];
  }),[0,.257,.032],'body',.021);
  for(const s of [-1,1]){
    fur(torso,sculpt(38,(x,y,z,c)=>{
      c.lerp(apricot,.77*smooth(-.44,.4,z));c.multiplyScalar(.7+.22*y);
      return [x*.115,y*.139,z*.164];
    }),[s*.183,.144,.033],'body',.018,.7);
    fur(torso,sculpt(34,(x,y,z,c)=>{
      c.multiplyScalar(.54+.46*smooth(-.87,.16,y));
      return [x*.091,y*.071,z*.105];
    }),[s*.21,.052,-.124],'paw',.014,.9);
    const shoulder=child(torso,new T.Group(),s*.113,.341,-.12);
    fur(shoulder,sculpt(52,(x,y,z,c)=>{
      const r=1-.09*y+.06*bell(y+.72,.24);
      c.multiplyScalar(1-.44*smooth(-.3,.93,y)-.13*smooth(-.47,-.95,y)).lerp(apricot,.78*bell(y-.042+.29*x*s,.235)*smooth(-.75,.65,x*s+.34));
      return [x*.094*r,y*.16,z*.089*r+y*.044-.028*sq(Math.min(0,y))];
    }),[0,-.137,-.052],'paw',.017);
    // A continuous mitten with two softly pinched seams at the tips.
    fur(shoulder,sculpt(54,(x,y,z,c)=>{
      const cleft=bell(abs(x)-.32,.081)*smooth(.24,-.8,z)*smooth(.77,.34,y);
      c.multiplyScalar(1-.1*cleft-.19*smooth(.24,.94,y)-.23*smooth(-.48,-1,y));
      return [x*.095,y*.076+.003*cleft,z*.084+.009*cleft-.008*bell(x,.35)];
    }),[0,-.258,-.147],'paw',.017,1.22);
    legs.push(shoulder);
  }
  const scarf=scarfMaterial||mat({color:0xffae25,roughness:.73});
  // Bias-cut wrap with two overlapping folds and a little enamel star charm.
  for(const [r,w,h,t] of [[.197,.03,.389,.124],[.195,.04,.426,-.126]]){
    const fold=solid(torso,new T.TorusGeometry(r,w,18,74).rotateX(PI/2),scarf,0,h,-.008);
    fold.scale.set(1.11,.91,1.08);fold.rotation.z=t;fold.rotation.x=-.06;
    // Gather the silk towards the knot.
    const g=fold.geometry,p=g.attributes.position;
    for(let i=0;i<p.count;i++){
      const angle=Math.atan2(p.getX(i),-p.getZ(i));
      p.setY(i,p.getY(i)+.004*sin(6*angle+t*9)+.003*sin(4*angle));
    }
    g.computeVertexNormals();
  }
  const pin=child(torso,new T.Group(),.014,.376,-.265);
  pin.rotation.set(-.17,-.1,0);pin.scale.setScalar(.9);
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
  function expression(open,joy=0,sleepy=0,gazeX=0,gazeY=0,wink=0,pupil=0) {
    for(let i=0;i<2;i++){
      const squint=clamp(Math.max(joy*1.18,sleepy*1.14,i?wink:0));
      const opening=open*(1-squint);
      eyes[i](opening,sleepy>.5?-.185:.21+.11*squint,gazeX,gazeY,pupil);
    }
    mouth.forEach(curve=>curve.visible=sleepy<.28);
    yawn.visible=sleepy>.14;
    yawn.scale.set(Math.max(.02,sleepy),Math.max(.02,sleepy),1);
    jewel.emissiveIntensity=1.12+1.7*joy;
  }
  return {torso,head,eyes,ears,legs,pin,expression,tailFur};
}
