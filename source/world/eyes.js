// Curved cornea with independent iris, pupil and window reflections. The two
// eyelids trace arcs on the surface. Neither the iris nor highlights flatten
// while the eyelids move.
import * as T from 'three';
import {clamp} from './util.js';

export function makeEye(parent, side) {
  const aim={value:new T.Vector3()}, lid={value:new T.Vector2(1,0)};
  const glass=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false});
  glass.customProgramCacheKey=()=> 'kitten-eye-v2';
  glass.onBeforeCompile=shader=>{
    shader.uniforms.eyeAim=aim;
    shader.uniforms.lidState=lid;
    shader.vertexShader='varying vec2 pointOnEye;\n'+shader.vertexShader.replace('#include <begin_vertex>', `
      float x=position.x;
      float line=position.y;
      float arc=sqrt(max(0.,1.-x*x));
      float apart=lidState.x*arc;
      float mid=(1.-lidState.x)*lidState.y*(1.-x*x);
      float y=mid+line*apart;
      pointOnEye=vec2(x,y);
      vec3 transformed=vec3(.050*x,.045*y,-.022+.014*(x*x+y*y));
    `);
    shader.vertexShader='uniform vec2 lidState;\n'+shader.vertexShader;
    shader.fragmentShader=`
      varying vec2 pointOnEye;
      uniform vec2 lidState;
      uniform vec3 eyeAim;
      float softSpot(vec2 delta,vec2 scale) {
        vec2 p=delta/scale;
        return exp(-dot(p,p));
      }
    `+shader.fragmentShader.replace('#include <color_fragment>',`
      vec2 p=pointOnEye;
      vec2 q=p-eyeAim.xy;
      float d=length(q), a=atan(q.y,q.x);
      float grain=.05*sin(a*72.+.25*sin(a*15.))+.032*cos(a*152.+d*4.);
      float light=clamp(.36-.62*p.y+.08*p.x+grain,0.,1.);
      vec3 amber=mix(vec3(.029,.012,.009),vec3(.37,.151,.054),light*light);
      vec3 col=mix(vec3(.022,.008,.006),amber,smoothstep(eyeAim.z-.07,eyeAim.z+.025,d));
      col=mix(col,vec3(.025,.010,.008),smoothstep(.87,1.,d));
      // Soft skylight over the lens and a warm bounce under the iris.
      vec2 w=p-.23*eyeAim.xy;
      col+=vec3(.066,.051,.051)*softSpot(w-vec2(.08,.46),vec2(.85,.42));
      col+=vec3(.17,.107,.064)*softSpot(vec2(length(p)-.88,p.x-.3),vec2(.04,.38))*step(p.y,0.);
      float shine=softSpot(w-vec2(.31,.36),vec2(.31,.29));
      col+=vec3(1.,.93,.86)*(.15*shine+.96*smoothstep(.58,.74,shine));
      col+=.8*softSpot(w-vec2(-.32,-.42),vec2(.075))+.87*softSpot(w-vec2(.55,.11),vec2(.067));
      float arc=max(.001,sqrt(max(0.,1.-p.x*p.x)));
      float rim=abs(p.y-(1.-lidState.x)*lidState.y*arc*arc)-lidState.x*arc;
      col=mix(col,vec3(.046,.017,.014),max(1.-smoothstep(.08,.26,lidState.x),smoothstep(-.13,-.015,rim)));
      diffuseColor.rgb=col;
    `);
  };
  const mesh=new T.PlaneGeometry(2,2,40,14);
  // Nonuniform x samples keep the eyelid corners smooth at any size.
  const v=mesh.attributes.position;
  for(let i=0;i<v.count;i++)v.setX(i,Math.sin(v.getX(i)*Math.PI/2));
  mesh.boundingSphere=new T.Sphere(new T.Vector3(),.07);
  const eye=new T.Mesh(mesh,glass);
  eye.rotation.z=side*.065;
  eye.castShadow=false;
  parent.add(eye);
  return (opening,curve,x,y,pupil)=>{
    aim.value.set(.26*clamp(x,-1,1)-side*.028,.223*clamp(y,-1,1),.738+.08*pupil);
    lid.value.set(.082+.918*clamp(opening),curve);
  };
}
