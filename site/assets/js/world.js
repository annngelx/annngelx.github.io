var Tl="187";var fd=0,Rh=1,pd=2;var Os=1,md=2,Ar=3,Ii=0,Sn=1,Nt=2,Ji=0,Rr=1,bn=2,Ch=3,Ph=4,gd=5;var Bs=100,xd=101,vd=102,_d=103,yd=104,Md=200,Sd=201,bd=202,Ed=203,Ih=204,Dh=205,wd=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Dd=213,Ld=214,$a=0,Ja=1,Ka=2,pr=3,Qa=4,ja=5,el=6,tl=7,Al=0,Nd=1,Ud=2,Di=0,Fo=1,Oo=2,Bo=3,zs=4,zo=5,Ho=6,Go=7;var Lh=300,Hs=301,Cr=302,Rl=303,Cl=304,qi=1e3,Ai=1001,nl=1002,vn=1003,Fd=1004;var ko=1005;var Mn=1006,Pl=1007;var Mi=1008;var Gn=1009,Nh=1010,Uh=1011,Pr=1012,Il=1013,Si=1014,ri=1015,an=1016,Dl=1017,Ll=1018,Gs=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,Qn=1023,Yi=1026,Ki=1027,Nl=1028,Ul=1029,ms=1030,Fl=1031;var Ol=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,Bl=35840,zl=35841,Hl=35842,Gl=35843,kl=36196,Vl=37492,Wl=37496,Xl=37488,ql=37489,Yo=37490,Yl=37491,Zl=37808,$l=37809,Jl=37810,Kl=37811,Ql=37812,jl=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,Zo=36285,fc=36286;var eo=2300,il=2301,Ya=2302,gh=2303,xh=2400,vh=2401,_h=2402;var Od=3200,pc=3201;var $o=0,Bd=1,jn="",rn="srgb",to="srgb-linear",no="linear",Ft="srgb";var Za=7680;var zd=519,Hd=512,Gd=513,kd=514,Hh=515,Vd=516,Wd=517,Gh=518,kh=519,Vh=35044,ks=35048;var Wh="300 es",ii=2e3,mr=2001;function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=io("canvas");return i.style.display="block",i}var Cu={},gr=null;function so(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function rt(...i){i=qd(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function at(...i){i=qd(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){let e=i.join(" ");e in Cu||(Cu[e]=!0,rt(...i))}function Yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zd={[$a]:$a,[Ka]:el,[Qa]:Qa,[pr]:ja,[Ja]:Ja,[el]:Ka,[tl]:tl,[ja]:pr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Jr=Math.PI/180,xr=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function jp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function em(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function tm(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function nm(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function om(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function lm(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*Jr}function hm(i){return i*xr}function um(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),u=o((e-n)/2),d=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*d,a*c);break;case"YXY":i.set(l*d,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*d,a*h,a*c);break;default:rt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oi={DEG2RAD:Jr,RAD2DEG:xr,generateUUID:Qi,clamp:dt,euclideanModulo:Xh,mapLinear:jp,inverseLerp:em,lerp:Kr,damp:tm,pingpong:nm,smoothstep:im,smootherstep:sm,randInt:rm,randFloat:om,randFloatSpread:am,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:um,ceilPowerOfTwo:dm,floorPowerOfTwo:qh,setQuaternionFromProperEuler:fm,normalize:Zh,denormalize:Yh},eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;var le=eu,Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[o+0],d=r[o+1],m=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==m){let p=l*u+c*d+h*m+f*v;p<0&&(u=-u,d=-d,m=-m,v=-v,p=-p);let g=1-a;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+v*a}else{l=l*g+u*a,c=c*g+d*a,h=h*g+m*a,f=f*g+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],u=r[o+1],d=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*d-c*u,e[t+1]=l*m+h*u+c*f-a*d,e[t+2]=c*m+h*d+a*u-l*f,e[t+3]=h*m-a*f-l*u-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),u=l(n/2),d=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"YXZ":this._x=u*h*f+c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"ZXY":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f-u*d*m;break;case"ZYX":this._x=u*h*f-c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f+u*d*m;break;case"YZX":this._x=u*h*f+c*d*m,this._y=c*d*f+u*h*m,this._z=c*h*m-u*d*f,this._w=c*h*f-u*d*m;break;case"XZY":this._x=u*h*f-c*d*m,this._y=c*d*f-u*h*m,this._z=c*h*m+u*d*f,this._w=c*h*f+u*d*m;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tu=class tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;var D=tu,Xc=new D,Iu=new Wt,nu=class nu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],x=s[1],M=s[4],y=s[7],b=s[2],E=s[5],_=s[8];return r[0]=o*v+a*x+l*b,r[3]=o*p+a*M+l*E,r[6]=o*g+a*y+l*_,r[1]=c*v+h*x+f*b,r[4]=c*p+h*M+f*E,r[7]=c*g+h*y+f*_,r[2]=u*v+d*x+m*b,r[5]=u*p+d*M+m*E,r[8]=u*g+d*y+m*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,m=t*f+n*u+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=f*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=u*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=d*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;var ft=nu,qc=new ft,Du=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[to]:{primaries:e,whitePoint:n,transfer:no,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var Mt=pm();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=io("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}var gm=0,Zc=new D,Nn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Mn,o=Mi,a=Qn,l=Gn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Qi(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Lh;Nn.DEFAULT_ANISOTROPY=1;var iu=class iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(d+1)/2,b=(g+1)/2,E=(h+u)/4,_=(f+v)/4,S=(m+p)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=_/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=_/r,s=S/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-m)*(p-m)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-m)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;var Ot=iu,rl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wl=class wl{constructor(e,t,n,s,r,o,a,l,c,h,f,u,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,v,p)}set(e,t,n,s,r,o,a,l,c,h,f,u,d,m,v,p){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=f,g[14]=u,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=d+m*c,t[5]=u-v*c,t[9]=-a*l,t[2]=v-u*c,t[6]=m+d*c,t[10]=o*l}else if(e.order==="YXZ"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u+v*a,t[4]=m*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+u*a,t[10]=o*l}else if(e.order==="ZXY"){let u=l*h,d=l*f,m=c*h,v=c*f;t[0]=u-v*a,t[4]=-o*f,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-u*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let u=o*h,d=o*f,m=a*h,v=a*f;t[0]=l*h,t[4]=m*c-d,t[8]=u*c+v,t[1]=l*f,t[5]=v*c+u,t[9]=d*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=v-u*f,t[8]=m*f+d,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=d*f+m,t[10]=u-v*f}else if(e.order==="XZY"){let u=o*l,d=o*c,m=a*l,v=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+v,t[5]=o*h,t[9]=d*f-m,t[2]=m*f-d,t[6]=a*h,t[10]=v*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,vm)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ts.crossVectors(n,Xn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ts.crossVectors(n,Xn)),ts.normalize(),va.crossVectors(Xn,ts),s[0]=ts.x,s[4]=va.x,s[8]=Xn.x,s[1]=ts.y,s[5]=va.y,s[9]=Xn.y,s[2]=ts.z,s[6]=va.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],x=n[3],M=n[7],y=n[11],b=n[15],E=s[0],_=s[4],S=s[8],L=s[12],I=s[1],A=s[5],C=s[9],R=s[13],w=s[2],N=s[6],B=s[10],F=s[14],z=s[3],G=s[7],Y=s[11],Q=s[15];return r[0]=o*E+a*I+l*w+c*z,r[4]=o*_+a*A+l*N+c*G,r[8]=o*S+a*C+l*B+c*Y,r[12]=o*L+a*R+l*F+c*Q,r[1]=h*E+f*I+u*w+d*z,r[5]=h*_+f*A+u*N+d*G,r[9]=h*S+f*C+u*B+d*Y,r[13]=h*L+f*R+u*F+d*Q,r[2]=m*E+v*I+p*w+g*z,r[6]=m*_+v*A+p*N+g*G,r[10]=m*S+v*C+p*B+g*Y,r[14]=m*L+v*R+p*F+g*Q,r[3]=x*E+M*I+y*w+b*z,r[7]=x*_+M*A+y*N+b*G,r[11]=x*S+M*C+y*B+b*Y,r[15]=x*L+M*R+y*F+b*Q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],d=e[14],m=e[3],v=e[7],p=e[11],g=e[15],x=l*d-c*u,M=a*d-c*f,y=a*u-l*f,b=o*d-c*h,E=o*u-l*h,_=o*f-a*h;return t*(v*x-p*M+g*y)-n*(m*x-p*b+g*E)+s*(m*M-v*b+g*_)-r*(m*y-v*E+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],d=e[11],m=e[12],v=e[13],p=e[14],g=e[15],x=t*a-n*o,M=t*l-s*o,y=t*c-r*o,b=n*l-s*a,E=n*c-r*a,_=s*c-r*l,S=h*v-f*m,L=h*p-u*m,I=h*g-d*m,A=f*p-u*v,C=f*g-d*v,R=u*g-d*p,w=x*R-M*C+y*A+b*I-E*L+_*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/w;return e[0]=(a*R-l*C+c*A)*N,e[1]=(s*C-n*R-r*A)*N,e[2]=(v*_-p*E+g*b)*N,e[3]=(u*E-f*_-d*b)*N,e[4]=(l*I-o*R-c*L)*N,e[5]=(t*R-s*I+r*L)*N,e[6]=(p*y-m*_-g*M)*N,e[7]=(h*_-u*y+d*M)*N,e[8]=(o*C-a*I+c*S)*N,e[9]=(n*I-t*C-r*S)*N,e[10]=(m*E-v*y+g*x)*N,e[11]=(f*y-h*E-d*x)*N,e[12]=(a*L-o*A-l*S)*N,e[13]=(t*A-n*L+s*S)*N,e[14]=(v*M-m*b-p*x)*N,e[15]=(h*b-f*M+u*x)*N,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,m=r*f,v=o*h,p=o*f,g=a*f,x=l*c,M=l*h,y=l*f,b=n.x,E=n.y,_=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(d-y)*E,s[5]=(1-(u+g))*E,s[6]=(p+x)*E,s[7]=0,s[8]=(m+M)*_,s[9]=(p-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),d=(n+s)/(n-s),m,v;if(l)m=r/(o-r),v=o*r/(o-r);else if(a===ii)m=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),d=-(n+s)/(n-s),m,v;if(l)m=1/(o-r),v=o/(o-r);else if(a===ii)m=-2/(o-r),v=-(o+r)/(o-r);else if(a===mr)m=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wl.prototype.isMatrix4=!0;var Qe=wl,Zs=new D,di=new Qe,xm=new D(0,0,0),vm=new D(1,1,1),ts=new D,va=new D,Xn=new D,Nu=new Qe,Uu=new Wt,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Fu=new D,$s=new Wt,Hi=new Qe,_a=new D,Hr=new D,ym=new D,Mm=new Wt,Ou=new D(1,0,0),Bu=new D(0,1,0),zu=new D(0,0,1),Hu={type:"added"},Sm={type:"removed"},Js={type:"childadded",child:null},$c={type:"childremoved",child:null},on=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new hn,n=new Wt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ft}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Hr,_a,this.up):Hi.lookAt(_a,Hr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Hi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(at("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Js.child=e,this.dispatchEvent(Js),Js.child=null):at("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),u=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ut=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,m=.005;c.inputState.pinching&&u>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Mt.workingColorSpace){if(e=Xh(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return Mt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=$d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return Mt.workingToColorSpace(An.copy(this),e),Math.round(dt(An.r*255,0,255))*65536+Math.round(dt(An.g*255,0,255))*256+Math.round(dt(An.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=rn){Mt.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ya);let n=Kr(ns.h,ya.h,t),s=Kr(ns.s,ya.s,t),r=Kr(ns.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new _e;_e.NAMES=$d;var ao=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new D,Gi=new D,Kc=new D,ki=new D,Ks=new D,Qs=new D,Gu=new D,Qc=new D,jc=new D,eh=new D,th=new Ot,nh=new Ot,ih=new Ot,mi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Gi.subVectors(n,t),Kc.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Gi),l=fi.dot(Kc),c=Gi.dot(Gi),h=Gi.dot(Kc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,m=(o*h-a*l)*u;return r.set(1-d-m,m,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Gi.subVectors(e,t),fi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),Qs.subVectors(r,n),Qc.subVectors(e,n);let l=Ks.dot(Qc),c=Qs.dot(Qc);if(l<=0&&c<=0)return t.copy(n);jc.subVectors(e,s);let h=Ks.dot(jc),f=Qs.dot(jc);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ks,o);eh.subVectors(e,r);let d=Ks.dot(eh),m=Qs.dot(eh);if(m>=0&&d<=m)return t.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qs,a);let p=h*m-d*f;if(p<=0&&f-h>=0&&d-m>=0)return Gu.subVectors(r,s),a=(f-h)/(f-h+(d-m)),t.copy(s).addScaledVector(Gu,a);let g=1/(p+v+u);return o=v*g,a=u*g,t.copy(n).addScaledVector(Ks,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Sa.subVectors(this.max,Gr),js.subVectors(e.a,Gr),er.subVectors(e.b,Gr),tr.subVectors(e.c,Gr),is.subVectors(er,js),ss.subVectors(tr,er),ws.subVectors(js,tr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ws.z,ws.y,is.z,0,-is.x,ss.z,0,-ss.x,ws.z,0,-ws.x,-is.y,is.x,0,-ss.y,ss.x,0,-ws.y,ws.x,0];return!sh(t,js,er,tr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,js,er,tr,Sa))?!1:(ba.crossVectors(is,ss),t=[ba.x,ba.y,ba.z],sh(t,js,er,tr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new D,new D,new D,new D,new D,new D,new D,new D],pi=new D,Ma=new Pi,js=new D,er=new D,tr=new D,is=new D,ss=new D,ws=new D,Gr=new D,Sa=new D,ba=new D,Ts=new D;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new D,Ea=new le,Em=0,bt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.array)}};var lo=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=new Pi,kr=new D,rh=new D,gi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(rh)),this.expandByPoint(kr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tm=0,ni=new Qe,oh=new on,nr=new D,qn=new Pi,Vr=new Pi,xn=new D,lt=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&at('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){at("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(qn.min,Vr.min),qn.expandByPoint(xn),xn.addVectors(qn.max,Vr.max),qn.expandByPoint(xn)):(qn.expandByPoint(Vr.min),qn.expandByPoint(Vr.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),xn.add(nr)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&at('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){at("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;let h=new D,f=new D,u=new D,d=new le,m=new le,v=new le,p=new D,g=new D;function x(L,I,A){c[L]=c[I]=c[A]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,I),u.fromBufferAttribute(n,A),d.fromBufferAttribute(r,L),m.fromBufferAttribute(r,I),v.fromBufferAttribute(r,A),f.sub(h),u.sub(h),m.sub(d),v.sub(d);let C=1/(m.x*v.y-v.x*m.y);isFinite(C)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-m.y).multiplyScalar(C),g.copy(u).multiplyScalar(m.x).addScaledVector(f,-v.x).multiplyScalar(C),a[L].add(p),a[I].add(p),a[A].add(p),l[L].add(g),l[I].add(g),l[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,I=M.length;L<I;++L){let A=M[L],C=A.start,R=A.count;for(let w=C,N=C+R;w<N;w+=3)x(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let y=new D,b=new D,E=new D,_=new D;function S(L){E.fromBufferAttribute(s,L),_.copy(E);let I=a[L];y.copy(I),y.sub(E.multiplyScalar(E.dot(I))).normalize(),b.crossVectors(_,I);let C=b.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,I=n.count;L<I;++L)c[L]&&S(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let u=0,d=e.count;u<d;u+=3){let m=e.getX(u+0),v=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=t.count;u<d;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let g=0;g<h;g++)u[m++]=c[d++]}return new bt(u,h,f)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=e(u,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new D,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.data.array)}},ah=new D,Am=new D,Rm=new ft,Ln=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cm=0,xi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Rr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Dh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,Wr=new D,sr=new D,rr=new D,or=new le,Xr=new le,Jd=new Qe,wa=new D,qr=new D,Ta=new D,Vu=new le,lh=new le,Wu=new le,Is=class extends on{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new lt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ho(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new yr(n,3,0,!1)),ir.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&at('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Aa(wa.set(-.5,-.5,0),rr,o,sr,s,r),Aa(qr.set(.5,-.5,0),rr,o,sr,s,r),Aa(Ta.set(.5,.5,0),rr,o,sr,s,r),Vu.set(0,0),lh.set(1,0),Wu.set(1,1);let a=e.ray.intersectTriangle(wa,qr,Ta,!1,Wr);if(a===null&&(Aa(qr.set(-.5,.5,0),rr,o,sr,s,r),lh.set(0,1),a=e.ray.intersectTriangle(wa,Ta,qr,!1,Wr),a===null))return;let l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:mi.getInterpolation(Wr,wa,qr,Ta,Vu,lh,Wu,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Aa(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*or.x-s*or.y,Xr.y=s*or.x+r*or.y):Xr.copy(or),i.copy(e),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(Jd)}var Wi=new D,ch=new D,Ra=new D,Ca=new D,uo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,u,d,m;if(h>0)if(f=o*l-a,u=o*a-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(Ra,u),d}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,o=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,o=(e.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(a=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,u=e.y-o.y,d=e.z-o.z,m=t.x-o.x,v=t.y-o.y,p=t.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,y=Math.abs(l),b=Math.abs(c),E=Math.abs(h),_,S,L,I,A,C,R,w,N,B,F,z;if(y>=b&&y>=E?(L=l,C=f,N=m,z=g,l>=0?(_=c,S=h,I=u,A=d,R=v,w=p,B=x,F=M):(_=h,S=c,I=d,A=u,R=p,w=v,B=M,F=x)):b>=E?(L=c,C=u,N=v,z=x,c>=0?(_=h,S=l,I=d,A=f,R=p,w=m,B=M,F=g):(_=l,S=h,I=f,A=d,R=m,w=p,B=g,F=M)):(L=h,C=d,N=p,z=M,h>=0?(_=l,S=c,I=f,A=u,R=m,w=v,B=g,F=x):(_=c,S=l,I=u,A=f,R=v,w=m,B=x,F=g)),L===0)return null;let G=_/L,Y=S/L,Q=1/L,V=I-G*C,j=A-Y*C,W=R-G*N,he=w-Y*N,xe=B-G*z,ce=F-Y*z,ue=xe*he-ce*W,Te=V*ce-j*xe,tt=W*j-he*V;if(s){if(ue<0||Te<0||tt<0)return null}else if((ue<0||Te<0||tt<0)&&(ue>0||Te>0||tt>0))return null;let Be=ue+Te+tt;if(Be===0)return null;let ke=Q*(ue*C+Te*N+tt*z);return(Be>0?ke<0:ke>0)?null:this.at(ke/Be,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new Qe,As=new uo,Pa=new gi,qu=new D,Ia=new D,Da=new D,La=new D,hh=new D,Na=new D,Yu=new D,Ua=new D,gt=class extends on{constructor(e=new lt,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(hh.fromBufferAttribute(f,e),o?Na.addScaledVector(hh,h):Na.addScaledVector(hh.sub(t),h))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Pa.containsPoint(As.origin)===!1&&(As.intersectSphere(Pa,qu)===null||As.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),As.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=M;y<b;y+=3){let E=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=Fa(this,g,e,n,c,h,f,E,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=Fa(this,o,e,n,c,h,f,x,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=u.length;m<v;m++){let p=u[m],g=o[p.materialIndex],x=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,b=M;y<b;y+=3){let E=y,_=y+1,S=y+2;s=Fa(this,g,e,n,c,h,f,E,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let x=p,M=p+1,y=p+2;s=Fa(this,o,e,n,c,h,f,x,M,y),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Pm(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ii,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Da),i.getVertexPosition(c,La);let h=Pm(i,e,t,n,Ia,Da,La,Yu);if(h){let f=new D;mi.getBarycoord(Yu,Ia,Da,La,f),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,f,new le)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,f,new le)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new D,materialIndex:0};mi.getNormal(Ia,Da,La,u.normal),h.face=u,h.barycoord=f}return h}var Ds=class extends Nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vn,h=vn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new Qe,Zu=new Qe,Oa=[],$u=new Pi,Im=new Qe,Yr=new gt,Zr=new gi,Pt=class extends gt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),$u.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Zr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Zu.multiplyMatrices(n,ar),Yr.matrixWorld=Zu,Yr.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Nl,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new gi,Dm=new le(.5,.5),Ba=new D,as=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],x=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(c-o,d-h,g-m,b-x).normalize(),s[1].setComponents(c+o,d+h,g+m,b+x).normalize(),s[2].setComponents(c+a,d+f,g+v,b+M).normalize(),s[3].setComponents(c-a,d-f,g-v,b-M).normalize(),n)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,g-p,b-y).normalize();else if(s[4].setComponents(c-l,d-u,g-p,b-y).normalize(),t===ii)s[5].setComponents(c+l,d+u,g+p,b+y).normalize();else if(t===mr)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=Dm.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new Qe,al=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ku=new Qe,yh=new uo,za=new gi,Ha=new D,cs=class extends on{constructor(e=new lt,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Ku.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let m=u,v=d;m<v;m++){let p=c.getX(m);Ha.fromBufferAttribute(f,p),Qu(Ha,p,l,s,e,t,this)}}else{let u=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let m=u,v=d;m<v;m++)Ha.fromBufferAttribute(f,m),Qu(Ha,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(i,e,t,n,s,r,o){let a=yh.distanceSqToPoint(i);if(a<t){let l=new D;yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Nn{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends Nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Nn{constructor(e,t,n=Si,s,r,o,a=vn,l=vn,c,h=Yi,f=1){if(h!==Yi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends Zi{constructor(e,t=Si,n=Hs,s,r,o=vn,a=vn,l,c=Yi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends lt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2));function m(v,p,g,x,M,y,b,E,_,S,L){let I=y/_,A=b/S,C=y/2,R=b/2,w=E/2,N=_+1,B=S+1,F=0,z=0,G=new D;for(let Y=0;Y<B;Y++){let Q=Y*A-R;for(let V=0;V<N;V++){let j=V*I-C;G[v]=j*x,G[p]=Q*M,G[g]=w,c.push(G.x,G.y,G.z),G[v]=0,G[p]=0,G[g]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(V/_),f.push(1-Y/S),F+=1}}for(let Y=0;Y<S;Y++)for(let Q=0;Q<_;Q++){let V=u+Q+N*Y,j=u+Q+N*(Y+1),W=u+(Q+1)+N*(Y+1),he=u+(Q+1)+N*Y;l.push(V,j,he),l.push(j,W,he),z+=6}a.addGroup(d,z,L),d+=z,u+=F}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $i=class i extends lt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=t;f++,u+=3){let d=n+f/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/e+1)/2,h.y=(o[u+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class i extends lt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],m=0,v=[],p=n/2,g=0;x(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(d,2));function x(){let y=new D,b=new D,E=0,_=(t-e)/n;for(let S=0;S<=r;S++){let L=[],I=S/r,A=I*(t-e)+e;for(let C=0;C<=s;C++){let R=C/s,w=R*l+a,N=Math.sin(w),B=Math.cos(w);b.x=A*N,b.y=-I*n+p,b.z=A*B,f.push(b.x,b.y,b.z),y.set(N,_,B).normalize(),u.push(y.x,y.y,y.z),d.push(R,1-I),L.push(m++)}v.push(L)}for(let S=0;S<s;S++)for(let L=0;L<r;L++){let I=v[L][S],A=v[L+1][S],C=v[L+1][S+1],R=v[L][S+1];(e>0||L!==0)&&(h.push(I,A,R),E+=3),(t>0||L!==r-1)&&(h.push(A,C,R),E+=3)}c.addGroup(g,E,0),g+=E}function M(y){let b=m,E=new le,_=new D,S=0,L=y===!0?e:t,I=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,p*I,0),u.push(0,I,0),d.push(.5,.5),m++;let A=m;for(let C=0;C<=s;C++){let w=C/s*l+a,N=Math.cos(w),B=Math.sin(w);_.x=L*B,_.y=p*I,_.z=L*N,f.push(_.x,_.y,_.z),u.push(0,I,0),E.x=N*.5+.5,E.y=B*.5*I+.5,d.push(E.x,E.y),m++}for(let C=0;C<s;C++){let R=b+C,w=A+C;y===!0?h.push(w,w+1,R):h.push(w+1,w,R),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class i extends $n{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class i extends lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new D,y=new D,b=new D;for(let E=0;E<t.length;E+=3)d(t[E+0],M),d(t[E+1],y),d(t[E+2],b),l(M,y,b,x)}function l(x,M,y,b){let E=b+1,_=[];for(let S=0;S<=E;S++){_[S]=[];let L=x.clone().lerp(y,S/E),I=M.clone().lerp(y,S/E),A=E-S;for(let C=0;C<=A;C++)C===0&&S===E?_[S][C]=L:_[S][C]=L.clone().lerp(I,C/A)}for(let S=0;S<E;S++)for(let L=0;L<2*(E-S)-1;L++){let I=Math.floor(L/2);L%2===0?(u(_[S][I+1]),u(_[S+1][I]),u(_[S][I])):(u(_[S][I+1]),u(_[S+1][I+1]),u(_[S+1][I]))}}function c(x){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new D;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=p(x)/2/Math.PI+.5,b=g(x)/Math.PI+.5;o.push(y,1-b)}m(),f()}function f(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],b=o[x+4],E=Math.max(M,y,b),_=Math.min(M,y,b);E>.9&&_<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),b<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,M){let y=x*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let x=new D,M=new D,y=new D,b=new D,E=new le,_=new le,S=new le;for(let L=0,I=0;L<r.length;L+=9,I+=6){x.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),E.set(o[I+0],o[I+1]),_.set(o[I+2],o[I+3]),S.set(o[I+4],o[I+5]),b.copy(x).add(M).add(y).divideScalar(3);let A=p(b);v(E,I+0,x,A),v(_,I+2,M,A),v(S,I+4,y,A)}}function v(x,M,y,b){b<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=b/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new le:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new Qe;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(dt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(dt(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends Mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ju=new D,ed=new D,uh=new $h,dh=new $h,fh=new $h,vi=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),uh.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,m,v,p),dh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,m,v,p),fh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),dh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),fh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return n.set(uh.calc(l),dh.calc(l),fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lm(i,e){let t=1-i;return t*t*e}function Nm(i,e){return 2*(1-i)*i*e}function Um(i,e){return i*i*e}function Qr(i,e,t,n){return Lm(i,e)+Nm(i,t)+Um(i,n)}function Fm(i,e){let t=1-i;return t*t*t*e}function Om(i,e){let t=1-i;return 3*t*t*i*e}function Bm(i,e){return 3*(1-i)*i*i*e}function zm(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Fm(i,e)+Om(i,t)+Bm(i,n)+zm(i,s)}var go=class extends Un{constructor(e=new le,t=new le,n=new le,s=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends Un{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y),jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends Un{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Un{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,f.x),td(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new le().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:vi,CubicBezierCurve:go,CubicBezierCurve3:Sr,EllipseCurve:Mr,LineCurve:xo,LineCurve3:hl,QuadraticBezierCurve:vo,QuadraticBezierCurve3:_o,SplineCurve:yo}),dl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new le(e,t),new le(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new le(e,t),new le(n,s),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hn=class extends Mo{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mo().fromJSON(s))}return this}};function Hm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Xm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let u=t;u<s;u+=t){let d=i[u],m=i[u+1];d<a&&(a=d),m<l&&(l=m),d>h&&(h=d),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return So(r,o,t,a,l,c,0),o}function Kd(i,e,t,n,s){let r;if(s===n0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=nd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=nd(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(Eo(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?km(i,n,s,r):Gm(i)){e.push(l.i,i.i,c.i),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vm(Ls(i),e),So(i,e,t,n,s,r,2)):o===2&&Wm(i,e,t,n,s,r):So(Ls(i),e,t,n,s,r,1);break}}}function Gm(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=u&&m.y>=f&&m.y<=d&&$r(s,a,r,l,o,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function km(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),m=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),g=Mh(d,m,e,t,n),x=Mh(v,p,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=g&&y&&y.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&$r(a,h,l,f,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&$r(a,h,l,f,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&$r(a,h,l,f,c,u,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==o&&$r(a,h,l,f,c,u,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&jd(n,t,t.next,s)&&bo(n,s)&&bo(s,n)&&(e.push(n.i,t.i,s.i),Eo(t),Eo(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function Wm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=ef(o,a);o=Ls(o,o.next),l=Ls(l,l.next),So(o,e,t,n,s,r,0),So(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qm(c))}s.sort(qm);for(let r=0;r<s.length;r++)t=Ym(s[r],t);return t}function qm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ym(i,e){let t=Zm(i,e);if(!t)return e;let n=ef(t,i);return Ls(n,n.next),Ls(t,t.next)}function Zm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);bo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&$m(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function $m(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Jm(i,e,t,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Km(s)}function Km(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $r(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qd(i,e,t,n,s,r,o,a)}function jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(bo(i,e)&&bo(e,i)&&t0(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||br(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=ka(Qt(i,e,t)),r=ka(Qt(i,e,n)),o=ka(Qt(t,n,i)),a=ka(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ga(i,t,e)||r===0&&Ga(i,n,e)||o===0&&Ga(t,i,n)||a===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ef(i,e){let t=Sh(i.i,i.x,i.y),n=Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nd(i,e,t,n){let s=Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bh=class{static triangulate(e,t,n=2){return Hm(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];id(e),sd(n,e);let o=e.length;t.forEach(id);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,sd(n,t[l]);let a=bh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _i=class i extends lt{constructor(e=new Hn([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:i0,M,y=!1,b,E,_,S;if(g){M=g.getSpacedPoints(h),y=!0,u=!1;let oe=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,oe),E=new D,_=new D,S=new D}u||(p=0,d=0,m=0,v=0);let L=a.extractPoints(c),I=L.shape,A=L.holes;if(!Ri.isClockWise(I)){I=I.reverse();for(let oe=0,we=A.length;oe<we;oe++){let Ee=A[oe];Ri.isClockWise(Ee)&&(A[oe]=Ee.reverse())}}function R(oe){let Ee=10000000000000001e-36,De=oe[0];for(let Me=1;Me<=oe.length;Me++){let Ze=Me%oe.length,ze=oe[Ze],ht=ze.x-De.x,Je=ze.y-De.y,pt=ht*ht+Je*Je,H=Math.max(Math.abs(ze.x),Math.abs(ze.y),Math.abs(De.x),Math.abs(De.y)),vt=Ee*H*H;if(pt<=vt){oe.splice(Ze,1),Me--;continue}De=ze}}R(I),A.forEach(R);let w=A.length,N=I;for(let oe=0;oe<w;oe++){let we=A[oe];I=I.concat(we)}function B(oe,we,Ee){return we||at("ExtrudeGeometry: vec does not exist"),oe.clone().addScaledVector(we,Ee)}let F=I.length;function z(oe,we,Ee){let De,Me,Ze,ze=oe.x-we.x,ht=oe.y-we.y,Je=Ee.x-oe.x,pt=Ee.y-oe.y,H=ze*ze+ht*ht,vt=ze*pt-ht*Je;if(Math.abs(vt)>Number.EPSILON){let it=Math.sqrt(H),_t=Math.sqrt(Je*Je+pt*pt),ye=we.x-ht/it,St=we.y+ze/it,se=Ee.x-pt/_t,pe=Ee.y+Je/_t,U=((se-ye)*pt-(pe-St)*Je)/(ze*pt-ht*Je);De=ye+ze*U-oe.x,Me=St+ht*U-oe.y;let T=De*De+Me*Me;if(T<=2)return new le(De,Me);Ze=Math.sqrt(T/2)}else{let it=!1;ze>Number.EPSILON?Je>Number.EPSILON&&(it=!0):ze<-Number.EPSILON?Je<-Number.EPSILON&&(it=!0):Math.sign(ht)===Math.sign(pt)&&(it=!0),it?(De=-ht,Me=ze,Ze=Math.sqrt(H)):(De=ze,Me=ht,Ze=Math.sqrt(H/2))}return new le(De/Ze,Me/Ze)}let G=[];for(let oe=0,we=N.length,Ee=we-1,De=oe+1;oe<we;oe++,Ee++,De++)Ee===we&&(Ee=0),De===we&&(De=0),G[oe]=z(N[oe],N[Ee],N[De]);let Y=[],Q,V=G.concat();for(let oe=0,we=w;oe<we;oe++){let Ee=A[oe];Q=[];for(let De=0,Me=Ee.length,Ze=Me-1,ze=De+1;De<Me;De++,Ze++,ze++)Ze===Me&&(Ze=0),ze===Me&&(ze=0),Q[De]=z(Ee[De],Ee[Ze],Ee[ze]);Y.push(Q),V=V.concat(Q)}let j;if(p===0)j=Ri.triangulateShape(N,A);else{let oe=[],we=[];for(let Ee=0;Ee<p;Ee++){let De=Ee/p,Me=d*Math.cos(De*Math.PI/2),Ze=m*Math.sin(De*Math.PI/2)+v;for(let ze=0,ht=N.length;ze<ht;ze++){let Je=B(N[ze],G[ze],Ze);Te(Je.x,Je.y,-Me),De===0&&oe.push(Je)}for(let ze=0,ht=w;ze<ht;ze++){let Je=A[ze];Q=Y[ze];let pt=[];for(let H=0,vt=Je.length;H<vt;H++){let it=B(Je[H],Q[H],Ze);Te(it.x,it.y,-Me),De===0&&pt.push(it)}De===0&&we.push(pt)}}j=Ri.triangulateShape(oe,we)}let W=j.length,he=m+v;for(let oe=0;oe<F;oe++){let we=u?B(I[oe],V[oe],he):I[oe];y?(_.copy(b.normals[0]).multiplyScalar(we.x),E.copy(b.binormals[0]).multiplyScalar(we.y),S.copy(M[0]).add(_).add(E),Te(S.x,S.y,S.z)):Te(we.x,we.y,0)}for(let oe=1;oe<=h;oe++)for(let we=0;we<F;we++){let Ee=u?B(I[we],V[we],he):I[we];y?(_.copy(b.normals[oe]).multiplyScalar(Ee.x),E.copy(b.binormals[oe]).multiplyScalar(Ee.y),S.copy(M[oe]).add(_).add(E),Te(S.x,S.y,S.z)):Te(Ee.x,Ee.y,f/h*oe)}for(let oe=p-1;oe>=0;oe--){let we=oe/p,Ee=d*Math.cos(we*Math.PI/2),De=m*Math.sin(we*Math.PI/2)+v;for(let Me=0,Ze=N.length;Me<Ze;Me++){let ze=B(N[Me],G[Me],De);Te(ze.x,ze.y,f+Ee)}for(let Me=0,Ze=A.length;Me<Ze;Me++){let ze=A[Me];Q=Y[Me];for(let ht=0,Je=ze.length;ht<Je;ht++){let pt=B(ze[ht],Q[ht],De);y?Te(pt.x,pt.y+M[h-1].y,M[h-1].x+Ee):Te(pt.x,pt.y,f+Ee)}}}xe(),ce();function xe(){let oe=s.length/3;if(u){let we=0,Ee=F*we;for(let De=0;De<W;De++){let Me=j[De];tt(Me[2]+Ee,Me[1]+Ee,Me[0]+Ee)}we=h+p*2,Ee=F*we;for(let De=0;De<W;De++){let Me=j[De];tt(Me[0]+Ee,Me[1]+Ee,Me[2]+Ee)}}else{for(let we=0;we<W;we++){let Ee=j[we];tt(Ee[2],Ee[1],Ee[0])}for(let we=0;we<W;we++){let Ee=j[we];tt(Ee[0]+F*h,Ee[1]+F*h,Ee[2]+F*h)}}n.addGroup(oe,s.length/3-oe,0)}function ce(){let oe=s.length/3,we=0;ue(N,we),we+=N.length;for(let Ee=0,De=A.length;Ee<De;Ee++){let Me=A[Ee];ue(Me,we),we+=Me.length}n.addGroup(oe,s.length/3-oe,1)}function ue(oe,we){let Ee=oe.length;for(;--Ee>=0;){let De=Ee,Me=Ee-1;Me<0&&(Me=oe.length-1);for(let Ze=0,ze=h+p*2;Ze<ze;Ze++){let ht=F*Ze,Je=F*(Ze+1),pt=we+De+ht,H=we+Me+ht,vt=we+Me+Je,it=we+De+Je;Be(pt,H,vt,it)}}}function Te(oe,we,Ee){l.push(oe),l.push(we),l.push(Ee)}function tt(oe,we,Ee){ke(oe),ke(we),ke(Ee);let De=s.length/3,Me=x.generateTopUV(n,s,De-3,De-2,De-1);Ke(Me[0]),Ke(Me[1]),Ke(Me[2])}function Be(oe,we,Ee,De){ke(oe),ke(we),ke(De),ke(we),ke(Ee),ke(De);let Me=s.length/3,Ze=x.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Ke(Ze[0]),Ke(Ze[1]),Ke(Ze[3]),Ke(Ze[1]),Ke(Ze[2]),Ke(Ze[3])}function ke(oe){s.push(l[oe*3+0]),s.push(l[oe*3+1]),s.push(l[oe*3+2])}function Ke(oe){r.push(oe.x),r.push(oe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new i(n,e.options)}},i0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],u=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],p=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-f),new le(u,1-m),new le(v,1-g)]:[new le(a,1-l),new le(h,1-f),new le(d,1-m),new le(p,1-g)]}};function s0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ns=class i extends lt{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=dt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new D,u=new le,d=new D,m=new D,v=new D,p=0,g=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=e[x+1].x-e[x].x,g=e[x+1].y-e[x].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let x=0;x<=t;x++){let M=n+x*h*s,y=Math.sin(M),b=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*y,f.y=e[E].y,f.z=e[E].x*b,o.push(f.x,f.y,f.z),u.x=x/t,u.y=E/(e.length-1),a.push(u.x,u.y);let _=l[3*E+0]*y,S=l[3*E+1],L=l[3*E+0]*b;c.push(_,S,L)}}for(let x=0;x<t;x++)for(let M=0;M<e.length-1;M++){let y=M+x*e.length,b=y,E=y+e.length,_=y+e.length+1,S=y+1;r.push(b,E,S),r.push(_,S,E)}this.setIndex(r),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wo=class i extends ll{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},un=class i extends lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,u=t/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let x=g*u-o;for(let M=0;M<c;M++){let y=M*f-r;m.push(y,-x,0),v.push(0,0,1),p.push(M/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let M=x+c*g,y=x+c*(g+1),b=x+1+c*(g+1),E=x+1+c*g;d.push(M,y,E),d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var To=class i extends lt{constructor(e=new Hn([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(o,2));function c(h){let f=s.length/3,u=h.extractPoints(t),d=u.shape,m=u.holes;Ri.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let x=m[p];Ri.isClockWise(x)===!0&&(m[p]=x.reverse())}let v=Ri.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let x=m[p];d=d.concat(x)}for(let p=0,g=d.length;p<g;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,g=v.length;p<g;p++){let x=v[p],M=x[0]+f,y=x[1]+f,b=x[2]+f;n.push(M,y,b),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function r0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,u=new D,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let x=[],M=g/n,y=o+M*a,b=e*Math.cos(y),E=Math.sqrt(e*e-b*b),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let L=S/t,I=s+L*r;f.x=-E*Math.cos(I),f.y=b,f.z=E*Math.sin(I),m.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(L+_,1-M),x.push(c++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let M=h[g][x+1],y=h[g][x],b=h[g+1][x],E=h[g+1][x+1];(g!==0||o>0)&&d.push(M,y,E),(g!==n-1||l<Math.PI)&&d.push(y,b,E)}this.setIndex(d),this.setAttribute("position",new Pe(m,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var je=class i extends lt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new D,d=new D,m=new D;for(let v=0;v<=n;v++){let p=o+v/n*a;for(let g=0;g<=s;g++){let x=g/s*r;d.x=(e+t*Math.cos(p))*Math.cos(x),d.y=(e+t*Math.cos(p))*Math.sin(x),d.z=t*Math.sin(p),c.push(d.x,d.y,d.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),m.subVectors(d,u).normalize(),h.push(m.x,m.y,m.z),f.push(g/s),f.push(v/n)}}for(let v=1;v<=n;v++)for(let p=1;p<=s;p++){let g=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(g,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var yi=class i extends lt{constructor(e=new _o(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new le,h=new D,f=[],u=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(d,2));function v(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),x(),g()}function p(M){h=e.getPointAt(M/t,h);let y=o.normals[M],b=o.binormals[M];for(let E=0;E<=s;E++){let _=E/s*Math.PI*2,S=Math.sin(_),L=-Math.cos(_);l.x=L*y.x+S*b.x,l.y=L*y.y+S*b.y,l.z=L*y.z+S*b.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),E=(s+1)*M+(y-1),_=(s+1)*M+y,S=(s+1)*(M-1)+y;m.push(b,E,S),m.push(E,_,S)}}function x(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rd(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}var Fn={clone:Vs,merge:Cn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Qe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new le(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return dt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var us=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Us=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-n;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,l=2*n-t;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,m=(n-t)/(s-t),v=m*m,p=v*m,g=-u*p+2*u*v-u*m,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*m+1,M=(-1-d)*p+(1.5+d)*v+.5*m,y=d*p-d*v;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+x*o[c+b]+M*o[l+b]+y*o[f+b];return r}},ml=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},gl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),v=1-m;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*m;return r}let u=a*2,d=e-1;for(let m=0;m!==a;++m){let v=o[c+m],p=o[l+m],g=d*u+m*2,x=f[g],M=f[g+1],y=e*u+m*2,b=h[y],E=h[y+1],_=h0(n,t,x,b,s);r[m]=tf(_,v,M,E,p)}return r}};function tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function c0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function h0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=c0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(at("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(at("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){at("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){at("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){at("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,u=f-n,d=f+n;for(let m=0;m!==n;++m){let v=t[f+m];if(v!==t[u+m]||v!==t[d+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,u=o*n;for(let d=0;d!==n;++d)t[u+d]=t[f+d]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=il;var fs=class extends Jn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=eo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="color";var _l=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="number";var yl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Jn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=eo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],m=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Sl,bl=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new Qe,ld=new D,cd=new D,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new D,Xa=new Wt,Ti=new D,Io=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Xa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wa,Xa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new D,hd=new le,ud=new le,Rn=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Eh=class extends Po{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Po{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lo=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cr=-90,hr=1,Tr=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(cr,hr,e,t);r.layers=this.layers,this.add(r);let o=new Rn(cr,hr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(cr,hr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},El=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function u0(){this._document.hidden===!1&&this.reset()}var Kh="\\[\\]\\.:\\/",d0=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",f0="[^"+Kh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),v0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],Th=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){at("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){at("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){at("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){at("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){at("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){at("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;at("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){at("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Th;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var su=class su{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};su.prototype.isMatrix2=!0;var Ah=su;var dd=new D,qa=new D,ur=new D,dr=new D,mh=new D,y0=new D,M0=new D,Uo=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){dd.subVectors(e,this.start),qa.subVectors(this.end,this.start);let n=qa.dot(qa);if(n===0)return 0;let r=qa.dot(dd)/n;return t&&(r=dt(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=y0,n=M0){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;ur.subVectors(c,a),dr.subVectors(h,l),mh.subVectors(a,l);let f=ur.dot(ur),u=dr.dot(dr),d=dr.dot(mh);if(f<=s&&u<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,o=d/u,o=dt(o,0,1);else{let m=ur.dot(mh);if(u<=s)o=0,r=dt(-m/f,0,1);else{let v=ur.dot(dr),p=f*u-v*v;p!==0?r=dt((v*d-m*u)/p,0,1):r=0,o=(v*r+d)/u,o<0?(o=0,r=dt(-m/f,0,1)):o>1&&(o=1,r=dt((v-m)/f,0,1))}}return t.copy(a).addScaledVector(ur,r),n.copy(l).addScaledVector(dr,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function jh(i,e,t,n){let s=S0(n);switch(t){case Bh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Vl:case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Yo:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(i){switch(i){case Gn:case Nh:return{byteLength:1,components:1};case Pr:case Uh:case an:return{byteLength:2,components:1};case Dl:case Ll:return{byteLength:2,components:4};case Si:case Il:case ri:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);function wf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,m)=>d.start-m.start);let u=0;for(let d=1;d<f.length;d++){let m=f[u],v=f[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,m=f.length;d<m;d++){let v=f[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var A0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,C0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,I0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,L0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,N0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,U0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,F0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,O0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,z0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,H0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,G0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,q0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Y0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Z0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,J0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,K0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ng="gl_FragColor = linearToOutputTexel( gl_FragColor );",ig=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,rg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,og=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,cg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,hg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ug=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,pg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,vg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,_g=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Eg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,wg=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ag=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Rg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ig=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ug=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Og=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hg=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kg=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$g=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ex=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,nx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ox=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ax=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lx=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,cx=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ux=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fx=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,px=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mx=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,xx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_x=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yx=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mx=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,bx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,wx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ax=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cx=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Px=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ix=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Lx=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Nx=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Ux=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ox=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zx=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hx=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gx=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kx=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vx=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wx=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xx=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qx=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Yx=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Zx=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$x=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jx=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Kx=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qx=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jx=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ev=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,rv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,xt={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:D0,aomap_fragment:L0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:$0,common:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Dg,map_fragment:Lg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:kg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:jg,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:yx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:Ex,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Dx,depth_frag:Lx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:kx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:Qx,meshtoon_frag:jx,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Ne={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:xt.meshbasic_vert,fragmentShader:xt.meshbasic_frag},lambert:{uniforms:Cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:xt.meshlambert_vert,fragmentShader:xt.meshlambert_frag},phong:{uniforms:Cn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xt.meshphong_vert,fragmentShader:xt.meshphong_frag},standard:{uniforms:Cn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag},toon:{uniforms:Cn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new _e(0)}}]),vertexShader:xt.meshtoon_vert,fragmentShader:xt.meshtoon_frag},matcap:{uniforms:Cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:xt.meshmatcap_vert,fragmentShader:xt.meshmatcap_frag},points:{uniforms:Cn([Ne.points,Ne.fog]),vertexShader:xt.points_vert,fragmentShader:xt.points_frag},dashed:{uniforms:Cn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xt.linedashed_vert,fragmentShader:xt.linedashed_frag},depth:{uniforms:Cn([Ne.common,Ne.displacementmap]),vertexShader:xt.depth_vert,fragmentShader:xt.depth_frag},normal:{uniforms:Cn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:xt.meshnormal_vert,fragmentShader:xt.meshnormal_frag},sprite:{uniforms:Cn([Ne.sprite,Ne.fog]),vertexShader:xt.sprite_vert,fragmentShader:xt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xt.background_vert,fragmentShader:xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:xt.backgroundCube_vert,fragmentShader:xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xt.cube_vert,fragmentShader:xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xt.equirect_vert,fragmentShader:xt.equirect_frag},distance:{uniforms:Cn([Ne.common,Ne.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xt.distance_vert,fragmentShader:xt.distance_frag},shadow:{uniforms:Cn([Ne.lights,Ne.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:xt.shadow_vert,fragmentShader:xt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:xt.meshphysical_vert,fragmentShader:xt.meshphysical_frag};var gc={r:0,b:0,g:0},ov=new Qe,Tf=new ft;Tf.set(-1,0,0,0,1,0,0,0,1);function av(i,e,t,n,s,r){let o=new _e(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(x){let M=!1,y=d(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(x,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new gt(new Zn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Vs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ft,(h!==y||f!==y.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new gt(new un(2,2),new Xt({name:"BackgroundMaterial",uniforms:Vs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Mt.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(gc,Jh(i)),t.buffers.color.setClear(gc.r,gc.g,gc.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:m,addToRenderList:v,dispose:g}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,o=!1;function a(A,C,R,w,N){let B=!1,F=f(A,w,R,C);r!==F&&(r=F,c(r.object)),B=d(A,w,R,N),B&&m(A,w,R,N),N!==null&&e.update(N,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,y(A,C,R,w),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function l(){return i.createVertexArray()}function c(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function f(A,C,R,w){let N=w.wireframe===!0,B=n[C.id];B===void 0&&(B={},n[C.id]=B);let F=A.isInstancedMesh===!0?A.id:0,z=B[F];z===void 0&&(z={},B[F]=z);let G=z[R.id];G===void 0&&(G={},z[R.id]=G);let Y=G[N];return Y===void 0&&(Y=u(l()),G[N]=Y),Y}function u(A){let C=[],R=[],w=[];for(let N=0;N<t;N++)C[N]=0,R[N]=0,w[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:R,attributeDivisors:w,object:A,attributes:{},index:null}}function d(A,C,R,w){let N=r.attributes,B=C.attributes,F=0,z=R.getAttributes();for(let G in z)if(z[G].location>=0){let Q=N[G],V=B[G];if(V===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(V=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(V=A.instanceColor)),Q===void 0||Q.attribute!==V||V&&Q.data!==V.data)return!0;F++}return r.attributesNum!==F||r.index!==w}function m(A,C,R,w){let N={},B=C.attributes,F=0,z=R.getAttributes();for(let G in z)if(z[G].location>=0){let Q=B[G];Q===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor));let V={};V.attribute=Q,Q&&Q.data&&(V.data=Q.data),N[G]=V,F++}r.attributes=N,r.attributesNum=F,r.index=w}function v(){let A=r.newAttributes;for(let C=0,R=A.length;C<R;C++)A[C]=0}function p(A){g(A,0)}function g(A,C){let R=r.newAttributes,w=r.enabledAttributes,N=r.attributeDivisors;R[A]=1,w[A]===0&&(i.enableVertexAttribArray(A),w[A]=1),N[A]!==C&&(i.vertexAttribDivisor(A,C),N[A]=C)}function x(){let A=r.newAttributes,C=r.enabledAttributes;for(let R=0,w=C.length;R<w;R++)C[R]!==A[R]&&(i.disableVertexAttribArray(R),C[R]=0)}function M(A,C,R,w,N,B,F){F===!0?i.vertexAttribIPointer(A,C,R,N,B):i.vertexAttribPointer(A,C,R,w,N,B)}function y(A,C,R,w){v();let N=w.attributes,B=R.getAttributes(),F=C.defaultAttributeValues;for(let z in B){let G=B[z];if(G.location>=0){let Y=N[z];if(Y===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Y=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Y=A.instanceColor)),Y!==void 0){let Q=Y.normalized,V=Y.itemSize,j=e.get(Y);if(j===void 0)continue;let W=j.buffer,he=j.type,xe=j.bytesPerElement,ce=he===i.INT||he===i.UNSIGNED_INT||Y.gpuType===Il;if(Y.isInterleavedBufferAttribute){let ue=Y.data,Te=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,tt=Y.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Be=0;Be<G.locationSize;Be++)g(G.location+Be,ue.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Be=0;Be<G.locationSize;Be++)p(G.location+Be);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Be=0;Be<G.locationSize;Be++)M(G.location+Be,V/G.locationSize,he,Q,Te*xe,(tt+V/G.locationSize*Be)*xe,ce)}else{if(Y.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue,Y.meshPerAttribute);A.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ue=0;ue<G.locationSize;ue++)p(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,W);for(let ue=0;ue<G.locationSize;ue++)M(G.location+ue,V/G.locationSize,he,Q,V*xe,V/G.locationSize*ue*xe,ce)}}else if(F!==void 0){let Q=F[z];if(Q!==void 0)switch(Q.length){case 2:i.vertexAttrib2fv(G.location,Q);break;case 3:i.vertexAttrib3fv(G.location,Q);break;case 4:i.vertexAttrib4fv(G.location,Q);break;default:i.vertexAttrib1fv(G.location,Q)}}}}x()}function b(){L();for(let A in n){let C=n[A];for(let R in C){let w=C[R];for(let N in w){let B=w[N];for(let F in B)h(B[F].object),delete B[F];delete w[N]}}delete n[A]}}function E(A){if(n[A.id]===void 0)return;let C=n[A.id];for(let R in C){let w=C[R];for(let N in w){let B=w[N];for(let F in B)h(B[F].object),delete B[F];delete w[N]}}delete n[A.id]}function _(A){for(let C in n){let R=n[C];for(let w in R){let N=R[w];if(N[A.id]===void 0)continue;let B=N[A.id];for(let F in B)h(B[F].object),delete B[F];delete N[A.id]}}}function S(A){for(let C in n){let R=n[C],w=A.isInstancedMesh===!0?A.id:0,N=R[w];if(N!==void 0){for(let B in N){let F=N[B];for(let z in F)h(F[z].object),delete F[z];delete N[B]}delete R[w],Object.keys(R).length===0&&delete n[C]}}}function L(){I(),o=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==Qn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Gn&&_!==ri&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(rt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:E}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ln,a=new ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,d){let m=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,g=i.get(f);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,M=x*4,y=g.clippingState||null;l.value=y,y=h(m,u,M,d);for(let b=0;b!==M;++b)y[b]=t[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,d,m){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}var Qo=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new gt(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Mn),new Tr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sf=256,dv=3,fv=20,Af=256,Rf=16,pv=3,mv=new D,gv=new _e,Dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new gt(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(gv));let p=new Tr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=m,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,qh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Cr?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),n=Math.log2(e)-dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=vv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function rf(i,e,t){return new Qo(i,{minFilter:Mi,generateMipmaps:e,type:an,colorSpace:to,depthBuffer:t})}function jo(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:xt.cube_vert,fragmentShader:t,side:Sn,blending:Ji,depthTest:!1,depthWrite:!1})}function xv(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Af}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function vv(){return jo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Rf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _v(){return jo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${fv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function of(){return jo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function af(){return jo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function yv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Rl||d===Cl)if(e.has(u)){let m=e.get(u).texture;return a(m,u.mapping)}else{let m=u.image;if(m&&m.height>0){let v=new Qo(m.height);return v.fromEquirectangularTexture(i,u),e.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,m=d===Rl||d===Cl,v=d===Hs||d===Cr;if(m||v){let p=t.get(u),g=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Dr(i)),p=m?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return m&&x&&x.height>0||v&&x&&l(x)?(n===null&&(n=new Dr(i)),p=m?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Rl?u.mapping=Hs:d===Cl&&(u.mapping=Cr),u}function l(u){let d=0,m=6;for(let v=0;v<m;v++)u[v]!==void 0&&d++;return d===m}function c(u){let d=u.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let p in m.attributes)e.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let v=r.get(m);v&&(e.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),t.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)e.update(v[p],i.ARRAY_BUFFER)}function f(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?co:lo,y=new M(Math.ceil(x/3)*6,1),b=y.array;if(v!==null){let _=v.array;g=v.version;for(let S=0,L=0;S<x;S+=3){let I=_[S+0],A=_[S+1],C=_[S+2];b[L++]=I,b[L++]=A,b[L++]=A,b[L++]=C,b[L++]=C,b[L++]=I}}else{g=p.version;for(let _=0,S=0;_<x;_+=3){let L=_+0,I=_+1,A=_+2;b[S++]=L,b[S++]=I,b[S++]=I,b[S++]=A,b[S++]=A,b[S++]=L}}y.version=g;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function u(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&f(m)}else f(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function bv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*o),t.update(u,n,1)}function c(f,u,d){d!==0&&(i.drawElementsInstanced(n,u,r,f*o,d),t.update(u,n,d))}function h(f,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];t.update(v,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:at("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(a);if(u===void 0||u.count!==f){let L=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,b=1;y>e.maxTextureSize&&(b=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*b*4*f),_=new ro(E,y,b,f);_.type=ri,_.needsUpdate=!0;let S=M*4;for(let I=0;I<f;I++){let A=p[I],C=g[I],R=x[I],w=y*b*4*I;for(let N=0;N<A.count;N++){let B=N*S;d===!0&&(s.fromBufferAttribute(A,N),E[w+B+0]=s.x,E[w+B+1]=s.y,E[w+B+2]=s.z,E[w+B+3]=0),m===!0&&(s.fromBufferAttribute(C,N),E[w+B+4]=s.x,E[w+B+5]=s.y,E[w+B+6]=s.z,E[w+B+7]=0),v===!0&&(s.fromBufferAttribute(R,N),E[w+B+8]=s.x,E[w+B+9]=s.y,E[w+B+10]=s.z,E[w+B+11]=R.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new le(y,b)},n.set(a,u),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Tv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Av={[Fo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};function Rv(i,e,t,n,s,r){let o=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new lt;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let f=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new gt(h,f),d=new Fs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,x=null,M=[],y=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let _=0;_<M.length;_++){let S=M[_];S.setSize&&S.setSize(b,E)}},this.setEffects=function(b){M=b,y=M.length>0&&M[0].isRenderPass===!0;let E=o.width,_=o.height;M.length>0&&a===null&&(a=new jt(E,_,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new jt(E,_,{type:an,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(L=>L.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&c===null&&(c=new Zi(E,_),r===!0&&(c.format=Ki,c.type=Gs)),o.dispose(),o.depthTexture=S?c:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let L=0;L<M.length;L++){let I=M[L];I.setSize&&I.setSize(E,_),S&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,E){if(p||b.toneMapping===Di&&M.length===0)return!1;if(x=E,E!==null){let _=E.width,S=E.height;(o.width!==_||o.height!==S)&&this.setSize(_,S)}return y===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(b,E){b.toneMapping=g,p=!0;let _=o,S=a;for(let L=0;L<M.length;L++){let I=M[L];I.enabled!==!1&&(I.render(b,S,_,E),I.needsSwap!==!1&&(_=S,S=S===a?l:a))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,f.defines={},Mt.getTransfer(m)===Ft&&(f.defines.SRGB_TRANSFER="");let L=Av[v];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,b.setRenderTarget(x),b.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Cf=new Nn,Pf=new Zi(1,1),If=new po(1),Df=new ro,Lf=new ol,Nf=new fo,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),fn(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),fn(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),fn(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Pf):r=Cf,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lf,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(If):r=Nf,t.setTextureCube(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function Zv(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Dv;case 35674:return Lv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Gv;case 36295:return kv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Jv(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qv(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(Pf):o=Cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lf,r[o])}function d_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(If):o=Nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function f_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Df,r[o])}function p_(i){switch(i){case 5126:return $v;case 35664:return Jv;case 35665:return Kv;case 35666:return Qv;case 35674:return jv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(t,c===void 0?new au(a,i,e):new lu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new cu(a),ff(t,f)),t=f}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);m_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mf=new ft;function __(i){Mt._getMatrix(mf,Mt.workingColorSpace,i);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),a)}else return r}function y_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Fo]:"Linear",[Oo]:"Reinhard",[Bo]:"Cineon",[zs]:"ACESFilmic",[Ho]:"AgX",[Go]:"Neutral",[zo]:"Custom"};function S_(i,e){let t=M_[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xc=new D;function b_(){Mt.getLuminanceCoefficients(xc);let i=xc.x.toFixed(4),e=xc.y.toFixed(4),t=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function w_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(A_,R_)}function R_(i,e){let t=xt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hu(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(C_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var I_={[Os]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function D_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[Cr]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Al]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),f=F_(t),u=E_(t),d=w_(r),m=s.createProgram(),v,p,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(Ko).join(`
`),p.length>0&&(p+=`
`)):(v=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),p=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?xt.tonemapping_pars_fragment:"",t.toneMapping!==Di?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",xt.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=hu(o),o=xf(o,t),o=vf(o,t),a=hu(a),a=xf(a,t),a=vf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=g+v+o,M=g+p+a,y=pf(s,s.VERTEX_SHADER,x),b=pf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,b),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(I){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(y)||"",R=s.getShaderInfoLog(b)||"",w=A.trim(),N=C.trim(),B=R.trim(),F=!0,z=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let G=gf(s,y,"vertex"),Y=gf(s,b,"fragment");at("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+w+`
`+G+`
`+Y)}else w!==""?rt("WebGLProgram: Program Info Log:",w):(N===""||B==="")&&(z=!1);z&&(I.diagnostics={runnable:F,programLog:w,vertexShader:{log:N,prefix:v},fragmentShader:{log:B,prefix:p}})}s.deleteShader(y),s.deleteShader(b),_=new Ir(s,m),S=T_(s,m)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,g_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var B_=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(i){return i===ms||i===Yo||i===Zo}function H_(i,e,t,n,s,r){let o=new oo,a=new uu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,S,L,I,A,C){let R=I.fog,w=A.geometry,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,B=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,F=e.get(_.envMap||N,B),z=u[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&rt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let Y=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,Q=Y!==void 0?Y.length:0,V=0;w.morphAttributes.position!==void 0&&(V=1),w.morphAttributes.normal!==void 0&&(V=2),w.morphAttributes.color!==void 0&&(V=3);let j,W,he,xe;if(z){let Ae=Ni[z];j=Ae.vertexShader,W=Ae.fragmentShader}else{j=_.vertexShader,W=_.fragmentShader;let Ae=a.getVertexShaderStage(_),Tt=a.getFragmentShaderStage(_);a.update(_,Ae,Tt),he=Ae.id,xe=Tt.id}let ce=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Te=A.isInstancedMesh===!0,tt=A.isBatchedMesh===!0,Be=!!_.map,ke=!!_.matcap,Ke=!!F,oe=Ke&&F.isPMREMTexture===!0,we=!!_.aoMap,Ee=!!_.lightMap,De=!!_.bumpMap&&_.wireframe===!1,Me=!!_.normalMap,Ze=!!_.displacementMap,ze=!!_.emissiveMap,ht=!!_.metalnessMap,Je=!!_.roughnessMap,pt=_.anisotropy>0,H=_.clearcoat>0,vt=_.diffuseRoughness>0,it=_.dispersion>0,_t=_.retroreflectivity>0,ye=_.iridescence>0,St=_.sheen>0,se=_.transmission>0,pe=pt&&!!_.anisotropyMap,U=H&&!!_.clearcoatMap,T=H&&!!_.clearcoatNormalMap,X=H&&!!_.clearcoatRoughnessMap,fe=vt&&!!_.diffuseRoughnessMap,re=ye&&!!_.iridescenceMap,ve=ye&&!!_.iridescenceThicknessMap,Z=St&&!!_.sheenColorMap,q=St&&!!_.sheenRoughnessMap,J=!!_.specularMap,ae=!!_.specularColorMap,O=!!_.specularIntensityMap,ie=se&&!!_.transmissionMap,te=se&&!!_.thicknessMap,me=!!_.gradientMap,ge=!!_.alphaMap,Se=_.alphaTest>0,Fe=!!_.alphaHash,st=!!_.extensions,de=Di;_.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(de=i.toneMapping);let Ue=oe?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,He={shaderID:z,shaderType:_.type,shaderName:_.name,vertexShader:j,fragmentShader:W,defines:_.defines,customVertexShaderID:he,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:tt,batchingColor:tt&&A._colorsTexture!==null,instancing:Te,instancingColor:Te&&A.instanceColor!==null,instancingMorph:Te&&A.morphTexture!==null,outputColorSpace:ce===null?i.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Be,matcap:ke,envMap:Ke,envMapMode:Ke&&F.mapping,envMapPMREM:oe,envMapMaxLod:oe?Ue.length-1:null,envMapSize:oe?Ue[0].width:null,aoMap:we,lightMap:Ee,bumpMap:De,normalMap:Me,displacementMap:Ze,emissiveMap:ze,normalMapObjectSpace:Me&&_.normalMapType===Bd,normalMapTangentSpace:Me&&_.normalMapType===$o,packedNormalMap:Me&&_.normalMapType===$o&&z_(_.normalMap.format),metalnessMap:ht,roughnessMap:Je,anisotropy:pt,anisotropyMap:pe,clearcoat:H,clearcoatMap:U,clearcoatNormalMap:T,clearcoatRoughnessMap:X,diffuseRoughness:vt,diffuseRoughnessMap:fe,dispersion:it,retroreflection:_t,iridescence:ye,iridescenceMap:re,iridescenceThicknessMap:ve,sheen:St,sheenColorMap:Z,sheenRoughnessMap:q,specularMap:J,specularColorMap:ae,specularIntensityMap:O,transmission:se,transmissionMap:ie,thicknessMap:te,gradientMap:me,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:ge,alphaTest:Se,alphaHash:Fe,combine:_.combine,mapUv:Be&&d(_.map.channel),aoMapUv:we&&d(_.aoMap.channel),lightMapUv:Ee&&d(_.lightMap.channel),bumpMapUv:De&&d(_.bumpMap.channel),normalMapUv:Me&&d(_.normalMap.channel),displacementMapUv:Ze&&d(_.displacementMap.channel),emissiveMapUv:ze&&d(_.emissiveMap.channel),metalnessMapUv:ht&&d(_.metalnessMap.channel),roughnessMapUv:Je&&d(_.roughnessMap.channel),anisotropyMapUv:pe&&d(_.anisotropyMap.channel),clearcoatMapUv:U&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:re&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:q&&d(_.sheenRoughnessMap.channel),specularMapUv:J&&d(_.specularMap.channel),specularColorMapUv:ae&&d(_.specularColorMap.channel),specularIntensityMapUv:O&&d(_.specularIntensityMap.channel),transmissionMapUv:ie&&d(_.transmissionMap.channel),thicknessMapUv:te&&d(_.thicknessMap.channel),alphaMapUv:ge&&d(_.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Me||pt),vertexNormals:!!w.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!w.attributes.uv&&(Be||ge),fog:!!R,useFog:_.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||w.attributes.normal===void 0&&Me===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:V,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:C.filter(Ae=>Ae.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Be&&_.map.isVideoTexture===!0&&Mt.getTransfer(_.map.colorSpace)===Ft,decodeVideoTextureEmissive:ze&&_.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(_.emissiveMap.colorSpace)===Ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Nt,flipSided:_.side===Sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:st&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&_.extensions.multiDraw===!0||tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function v(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let L in _.defines)S.push(L),S.push(_.defines[L]);return _.isRawShaderMaterial===!1&&(p(S,_),g(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function p(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let S=u[_.type],L;if(S){let I=Ni[S];L=Fn.clone(I.uniforms)}else L=_.uniforms;return L}function M(_,S){let L=h.get(S);return L!==void 0?++L.usedTimes:(L=new O_(i,S,_,s),c.push(L),h.set(S,L)),L}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function b(_){a.remove(_)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:c,dispose:E}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,m,v,p,g){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:d,material:m,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:g},i[e]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=m,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=p,x.group=g),e++,x}function l(u,d,m,v,p,g,x){x.reversedDepth===!0&&(p=-p);let M=a(u,d,m,v,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(u,d,m,v,p,g){let x=a(u,d,m,v,p,g);m.transmission>0?n.unshift(x):m.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,d){t.length>1&&t.sort(u||k_),n.length>1&&n.sort(d||Mf),s.length>1&&s.sort(d||Mf)}function f(){for(let u=e,d=i.length;u<d;u++){let m=i[u];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function V_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new _e};break;case"SpotLight":t={position:new D,direction:new D,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new W_,t=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new Qe,o=new Qe;function a(c){let h=0,f=0,u=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let d=0,m=0,v=0,p=0,g=0,x=0,M=0,y=0,b=0,E=0,_=0,S=0,L=0,I=0;c.sort(Y_);for(let C=0,R=c.length;C<R;C++){let w=c[C],N=w.color,B=w.intensity,F=w.distance,z=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ms?z=w.shadow.map.texture:z=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=N.r*B,f+=N.g*B,u+=N.b*B;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],B);I++}else if(w.isSunLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y=w.shadow,Q=t.get(w);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[m]=Q,n.sunShadowMap[m]=z;let V=Y.getViewportCount();for(let j=0;j<V;j++)n.sunShadowMatrix[v+j]=Y.getMatrix(j),n.sunShadowCascade[v+j]=Y._cascadeData[j];v+=V,m++}n.sun[d]=G,d++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Y=w.shadow,Q=t.get(w);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.directionalShadow[p]=Q,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=w.shadow.matrix,b++}n.directional[p]=G,p++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(N).multiplyScalar(B),G.distance=F,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[x]=G;let Y=w.shadow;if(w.map&&(n.spotLightMap[S]=w.map,S++,Y.updateMatrices(w),w.castShadow&&L++),n.spotLightMatrix[x]=Y.matrix,w.castShadow){let Q=t.get(w);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,n.spotShadow[x]=Q,n.spotShadowMap[x]=z,_++}x++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(N).multiplyScalar(B),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=G,M++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let Y=w.shadow,Q=t.get(w);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,n.pointShadow[g]=Q,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=w.shadow.matrix,E++}n.point[g]=G,g++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(B),G.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[y]=G,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==M||A.hemiLength!==y||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==E||A.numSpotShadows!==_||A.numSpotMaps!==S||A.numLightProbes!==I)&&(n.sun.length=d,n.directional.length=p,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-L,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=I,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=x,A.rectAreaLength=M,A.hemiLength=y,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=E,A.numSpotShadows=_,A.numSpotMaps=S,A.numLightProbes=I,n.version=q_++)}function l(c,h){let f=0,u=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let b=n.sun[f];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),f++}else if(y.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),u++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:l,state:n}}function bf(i){let e=new Z_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Q_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],j_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ef=new Qe,Jo=new D,ou=new D;function ey(i,e,t){let n=new as,s=new le,r=new le,o=new Ot,a=new Us,l=new fl,c={},h=t.maxTextureSize,f={[Ii]:Sn,[Sn]:Ii,[Nt]:Nt},u=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let m=new lt;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new gt(m,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let g=this.type;this.render=function(E,_,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===md&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let L=i.getRenderTarget(),I=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ji),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=g!==this.type;R&&_.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(N=>N.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,N=E.length;w<N;w++){let B=E[w],F=B.shadow;if(F===void 0){rt("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let z=F.getFrameExtents();s.multiply(z),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/z.x),s.x=r.x*z.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/z.y),s.y=r.y*z.y,F.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||R===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ar){if(B.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new jt(s.x,s.y,{format:ms,type:an,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new Zi(s.x,s.y,ri),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Yi,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=vn,F.map.depthTexture.magFilter=vn}else B.isPointLight?(F.map=new Qo(s.x),F.map.depthTexture=new po(s.x,Si)):(F.map=new jt(s.x,s.y),F.map.depthTexture=new Zi(s.x,s.y,Si)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Yi,this.type===Os?(F.map.depthTexture.compareFunction=G?Gh:Hh,F.map.depthTexture.minFilter=Mn,F.map.depthTexture.magFilter=Mn):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=vn,F.map.depthTexture.magFilter=vn);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let Y=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,S);let Q=F.camera.layers.mask&4294967294?F.camera.layers:S.layers;for(let V=0;V<Y;V++){let j=F.getCamera(V);if(B.isPointLight){let W=F.camera,he=F.matrix,xe=B.distance||W.far;xe!==W.far&&(W.far=xe,W.updateProjectionMatrix()),Jo.setFromMatrixPosition(B.matrixWorld),W.position.copy(Jo),ou.copy(W.position),ou.add(Q_[V]),W.up.copy(j_[V]),W.lookAt(ou),W.updateMatrixWorld(),he.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Ef.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),F._frustum.setFromProjectionMatrix(Ef,W.coordinateSystem,W.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,V),i.clear();else{V===0&&(i.setRenderTarget(F.map),i.clear());let W=F.getViewport(V);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),C.viewport(o)}n=F.getFrustum(V),y(_,S,j,B,Q,this.type)}F.isPointLightShadow!==!0&&this.type===Ar&&x(F,S),F.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(L,I,A)};function x(E,_){let S=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new jt(s.x,s.y,{format:ms,type:an}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,S,u,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,S,d,v,null)}function M(E,_,S,L){let I=null,A=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(A!==void 0)I=A;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let C=I.uuid,R=_.uuid,w=c[C];w===void 0&&(w={},c[C]=w);let N=w[R];N===void 0&&(N=I.clone(),w[R]=N,_.addEventListener("dispose",b)),I=N}if(I.visible=_.visible,I.wireframe=_.wireframe,L===Ar?I.side=_.shadowSide!==null?_.shadowSide:_.side:I.side=_.shadowSide!==null?_.shadowSide:f[_.side],I.alphaMap=_.alphaMap,I.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,I.map=_.map,I.clipShadows=_.clipShadows,I.clippingPlanes=_.clippingPlanes,I.clipIntersection=_.clipIntersection,I.displacementMap=_.displacementMap,I.displacementScale=_.displacementScale,I.displacementBias=_.displacementBias,I.wireframeLinewidth=_.wireframeLinewidth,I.linewidth=_.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let C=i.properties.get(I);C.light=S}return I}function y(E,_,S,L,I,A){if(E.visible===!1)return;if(E.layers.test(I)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let w=e.update(E),N=E.material;if(Array.isArray(N)){let B=w.groups;for(let F=0,z=B.length;F<z;F++){let G=B[F],Y=N[G.materialIndex];if(Y&&Y.visible){let Q=M(E,Y,L,A);E.onBeforeShadow(i,E,_,S,w,Q,G),i.renderBufferDirect(S,null,w,Q,E,G),E.onAfterShadow(i,E,_,S,w,Q,G)}}}else if(N.visible){let B=M(E,N,L,A);E.onBeforeShadow(i,E,_,S,w,B,null),i.renderBufferDirect(S,null,w,B,E,null),E.onAfterShadow(i,E,_,S,w,B,null)}}let R=E.children;for(let w=0,N=R.length;w<N;w++)y(R[w],_,S,L,I,A)}function b(E){E.target.removeEventListener("dispose",b);for(let S in c){let L=c[S],I=E.target.uuid;I in L&&(L[I].dispose(),delete L[I])}}}function ty(i,e){function t(){let O=!1,ie=new Ot,te=null,me=new Ot(0,0,0,0);return{setMask:function(ge){te!==ge&&!O&&(i.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){O=ge},setClear:function(ge,Se,Fe,st,de){de===!0&&(ge*=st,Se*=st,Fe*=st),ie.set(ge,Se,Fe,st),me.equals(ie)===!1&&(i.clearColor(ge,Se,Fe,st),me.copy(ie))},reset:function(){O=!1,te=null,me.set(-1,0,0,0)}}}function n(){let O=!1,ie=!1,te=null,me=null,ge=null;return{setReversed:function(Se){if(ie!==Se){let Fe=e.get("EXT_clip_control");Se?Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.ZERO_TO_ONE_EXT):Fe.clipControlEXT(Fe.LOWER_LEFT_EXT,Fe.NEGATIVE_ONE_TO_ONE_EXT),ie=Se;let st=ge;ge=null,this.setClear(st)}},getReversed:function(){return ie},setTest:function(Se){Se?ue(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(Se){te!==Se&&!O&&(i.depthMask(Se),te=Se)},setFunc:function(Se){if(ie&&(Se=Zd[Se]),me!==Se){switch(Se){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Se}},setLocked:function(Se){O=Se},setClear:function(Se){ge!==Se&&(ge=Se,ie&&(Se=1-Se),i.clearDepth(Se))},reset:function(){O=!1,te=null,me=null,ge=null,ie=!1}}}function s(){let O=!1,ie=null,te=null,me=null,ge=null,Se=null,Fe=null,st=null,de=null;return{setTest:function(Ue){O||(Ue?ue(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Ue){ie!==Ue&&!O&&(i.stencilMask(Ue),ie=Ue)},setFunc:function(Ue,He,Ae){(te!==Ue||me!==He||ge!==Ae)&&(i.stencilFunc(Ue,He,Ae),te=Ue,me=He,ge=Ae)},setOp:function(Ue,He,Ae){(Se!==Ue||Fe!==He||st!==Ae)&&(i.stencilOp(Ue,He,Ae),Se=Ue,Fe=He,st=Ae)},setLocked:function(Ue){O=Ue},setClear:function(Ue){de!==Ue&&(i.clearStencil(Ue),de=Ue)},reset:function(){O=!1,ie=null,te=null,me=null,ge=null,Se=null,Fe=null,st=null,de=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,M=null,y=null,b=null,E=null,_=null,S=new _e(0,0,0),L=0,I=!1,A=null,C=null,R=null,w=null,N=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=z>=1):G.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=z>=2);let Y=null,Q={},V=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),W=new Ot().fromArray(V),he=new Ot().fromArray(j);function xe(O,ie,te,me){let ge=new Uint8Array(4),Se=i.createTexture();i.bindTexture(O,Se),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Fe=0;Fe<te;Fe++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,ge):i.texImage2D(ie+Fe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ge);return Se}let ce={};ce[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),ce[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ce[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(pr),De(!1),Me(Rh),ue(i.CULL_FACE),we(Ji);function ue(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function Te(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function tt(O,ie){return u[O]!==ie?(i.bindFramebuffer(O,ie),u[O]=ie,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ie),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Be(O,ie){let te=m,me=!1;if(O){te=d.get(ie),te===void 0&&(te=[],d.set(ie,te));let ge=O.textures;if(te.length!==ge.length||te[0]!==i.COLOR_ATTACHMENT0){for(let Se=0,Fe=ge.length;Se<Fe;Se++)te[Se]=i.COLOR_ATTACHMENT0+Se;te.length=ge.length,me=!0}}else te[0]!==i.BACK&&(te[0]=i.BACK,me=!0);me&&i.drawBuffers(te)}function ke(O){return v!==O?(i.useProgram(O),v=O,!0):!1}let Ke={[Bs]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};Ke[_d]=i.MIN,Ke[yd]=i.MAX;let oe={[Md]:i.ZERO,[Sd]:i.ONE,[bd]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function we(O,ie,te,me,ge,Se,Fe,st,de,Ue){if(O===Ji){p===!0&&(Te(i.BLEND),p=!1);return}if(p===!1&&(ue(i.BLEND),p=!0),O!==gd){if(O!==g||Ue!==I){if((x!==Bs||b!==Bs)&&(i.blendEquation(i.FUNC_ADD),x=Bs,b=Bs),Ue)switch(O){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:at("WebGLState: Invalid blending: ",O);break}else switch(O){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:at("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:at("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:at("WebGLState: Invalid blending: ",O);break}M=null,y=null,E=null,_=null,S.set(0,0,0),L=0,g=O,I=Ue}return}ge=ge||ie,Se=Se||te,Fe=Fe||me,(ie!==x||ge!==b)&&(i.blendEquationSeparate(Ke[ie],Ke[ge]),x=ie,b=ge),(te!==M||me!==y||Se!==E||Fe!==_)&&(i.blendFuncSeparate(oe[te],oe[me],oe[Se],oe[Fe]),M=te,y=me,E=Se,_=Fe),(st.equals(S)===!1||de!==L)&&(i.blendColor(st.r,st.g,st.b,de),S.copy(st),L=de),g=O,I=!1}function Ee(O,ie){O.side===Nt?Te(i.CULL_FACE):ue(i.CULL_FACE);let te=O.side===Sn;ie&&(te=!te),De(te),O.blending===Rr&&O.transparent===!1?we(Ji):we(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let me=O.stencilWrite;a.setTest(me),me&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ze(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(O){A!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),A=O)}function Me(O){O!==fd?(ue(i.CULL_FACE),O!==C&&(O===Rh?i.cullFace(i.BACK):O===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),C=O}function Ze(O){O!==R&&(F&&i.lineWidth(O),R=O)}function ze(O,ie,te){O?(ue(i.POLYGON_OFFSET_FILL),(w!==ie||N!==te)&&(w=ie,N=te,o.getReversed()&&(ie=-ie,te=-te),i.polygonOffset(ie,te))):Te(i.POLYGON_OFFSET_FILL)}function ht(O){O?ue(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function Je(O){O===void 0&&(O=i.TEXTURE0+B-1),Y!==O&&(i.activeTexture(O),Y=O)}function pt(O,ie,te){te===void 0&&(Y===null?te=i.TEXTURE0+B-1:te=Y);let me=Q[te];me===void 0&&(me={type:void 0,texture:void 0},Q[te]=me),(me.type!==O||me.texture!==ie)&&(Y!==te&&(i.activeTexture(te),Y=te),i.bindTexture(O,ie||ce[O]),me.type=O,me.texture=ie)}function H(){let O=Q[Y];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function it(){try{i.compressedTexImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function _t(){try{i.texSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function ye(){try{i.texSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function St(){try{i.compressedTexSubImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function pe(){try{i.texStorage2D(...arguments)}catch(O){at("WebGLState:",O)}}function U(){try{i.texStorage3D(...arguments)}catch(O){at("WebGLState:",O)}}function T(){try{i.texImage2D(...arguments)}catch(O){at("WebGLState:",O)}}function X(){try{i.texImage3D(...arguments)}catch(O){at("WebGLState:",O)}}function fe(O){return f[O]!==void 0?f[O]:i.getParameter(O)}function re(O,ie){f[O]!==ie&&(i.pixelStorei(O,ie),f[O]=ie)}function ve(O){W.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),W.copy(O))}function Z(O){he.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),he.copy(O))}function q(O,ie){let te=c.get(ie);te===void 0&&(te=new WeakMap,c.set(ie,te));let me=te.get(O);me===void 0&&(me=i.getUniformBlockIndex(ie,O.name),i.uniformBlockBinding(ie,me,me),te.set(O,me))}function J(O,ie,te){let ge=c.get(ie).get(O);l[ge]!==te&&(i.bindBufferBase(i.UNIFORM_BUFFER,ge,te),l[ge]=te)}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,Q={},u={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,x=null,M=null,y=null,b=null,E=null,_=null,S=new _e(0,0,0),L=0,I=!1,A=null,C=null,R=null,w=null,N=null,W.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Te,bindFramebuffer:tt,drawBuffers:Be,useProgram:ke,setBlending:we,setMaterial:Ee,setFlipSided:De,setCullFace:Me,setLineWidth:Ze,setPolygonOffset:ze,setScissorTest:ht,activeTexture:Je,bindTexture:pt,unbindTexture:H,compressedTexImage2D:vt,compressedTexImage3D:it,texImage2D:T,texImage3D:X,pixelStorei:re,getParameter:fe,updateUBOMapping:q,uniformBlockBinding:J,texStorage2D:pe,texStorage3D:U,texSubImage2D:_t,texSubImage3D:ye,compressedTexSubImage2D:St,compressedTexSubImage3D:se,scissor:ve,viewport:Z,reset:ae}}function ny(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,f=new Set,u,d=new WeakMap,m=new Set,v=new FinalizationRegistry(U=>m.delete(U)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,T){return p?new OffscreenCanvas(U,T):io("canvas")}function x(U,T,X){let fe=1,re=pe(U);if((re.width>X||re.height>X)&&(fe=X/Math.max(re.width,re.height)),fe<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ve=Math.floor(fe*re.width),Z=Math.floor(fe*re.height);u===void 0&&(u=g(ve,Z));let q=T?g(ve,Z):u;return q.width=ve,q.height=Z,q.getContext("2d").drawImage(U,0,0,ve,Z),rt("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+ve+"x"+Z+")."),q}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),U;return U}function M(U){return U.generateMipmaps}function y(U){i.generateMipmap(U)}function b(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(U,T,X,fe,re,ve=!1){if(U!==null){if(i[U]!==void 0)return i[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z;fe&&(Z=e.get("EXT_texture_norm16"),Z||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let q=T;if(T===i.RED&&(X===i.FLOAT&&(q=i.R32F),X===i.HALF_FLOAT&&(q=i.R16F),X===i.UNSIGNED_BYTE&&(q=i.R8),X===i.UNSIGNED_SHORT&&Z&&(q=Z.R16_EXT),X===i.SHORT&&Z&&(q=Z.R16_SNORM_EXT)),T===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(q=i.R8UI),X===i.UNSIGNED_SHORT&&(q=i.R16UI),X===i.UNSIGNED_INT&&(q=i.R32UI),X===i.BYTE&&(q=i.R8I),X===i.SHORT&&(q=i.R16I),X===i.INT&&(q=i.R32I)),T===i.RG&&(X===i.FLOAT&&(q=i.RG32F),X===i.HALF_FLOAT&&(q=i.RG16F),X===i.UNSIGNED_BYTE&&(q=i.RG8),X===i.UNSIGNED_SHORT&&Z&&(q=Z.RG16_EXT),X===i.SHORT&&Z&&(q=Z.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(q=i.RG8UI),X===i.UNSIGNED_SHORT&&(q=i.RG16UI),X===i.UNSIGNED_INT&&(q=i.RG32UI),X===i.BYTE&&(q=i.RG8I),X===i.SHORT&&(q=i.RG16I),X===i.INT&&(q=i.RG32I)),T===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(q=i.RGB16UI),X===i.UNSIGNED_INT&&(q=i.RGB32UI),X===i.BYTE&&(q=i.RGB8I),X===i.SHORT&&(q=i.RGB16I),X===i.INT&&(q=i.RGB32I)),T===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),X===i.UNSIGNED_INT&&(q=i.RGBA32UI),X===i.BYTE&&(q=i.RGBA8I),X===i.SHORT&&(q=i.RGBA16I),X===i.INT&&(q=i.RGBA32I)),T===i.RGB&&(X===i.UNSIGNED_SHORT&&Z&&(q=Z.RGB16_EXT),X===i.SHORT&&Z&&(q=Z.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(q=i.R11F_G11F_B10F)),T===i.RGBA){let J=ve?no:Mt.getTransfer(re);X===i.FLOAT&&(q=i.RGBA32F),X===i.HALF_FLOAT&&(q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(q=J===Ft?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&Z&&(q=Z.RGBA16_EXT),X===i.SHORT&&Z&&(q=Z.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function _(U,T){let X;return U?T===null||T===Si||T===Gs?X=i.DEPTH24_STENCIL8:T===ri?X=i.DEPTH32F_STENCIL8:T===Pr&&(X=i.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===Gs?X=i.DEPTH_COMPONENT24:T===ri?X=i.DEPTH_COMPONENT32F:T===Pr&&(X=i.DEPTH_COMPONENT16),X}function S(U,T){return M(U)===!0||U.isFramebufferTexture&&U.minFilter!==vn&&U.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?T.mipmaps.length:1}function L(U){let T=new WeakRef(U);n.get(U).__ref=T,m.add(T),v.register(U,T,T)}function I(U){let T=n.get(U).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function A(U){R(U.target)}function C(U){w(U.target)}function R(U){U.removeEventListener("dispose",A),I(U),B(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&f.delete(U)}function w(U){U.removeEventListener("dispose",C),I(U),z(U)}function N(){for(let U of m){let T=U.deref();T!==void 0&&(T.isRenderTarget===!0?w(T):R(T))}m.clear(),f.clear()}function B(U){let T=n.get(U);if(T.__webglInit===void 0)return;let X=U.source,fe=d.get(X);if(fe){let re=fe[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&F(U),Object.keys(fe).length===0&&d.delete(X)}n.remove(U)}function F(U){let T=n.get(U);i.deleteTexture(T.__webglTexture);let X=U.source,fe=d.get(X);delete fe[T.__cacheKey],o.memory.textures--}function z(U){let T=n.get(U);T.__depthDisposeCallback&&T.__depthDisposeCallback();let X=U.depthTexture;if(X&&X.renderTarget===U&&R(X),U.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let ve=0;ve<T.__webglFramebuffer[re].length;ve++)i.deleteFramebuffer(T.__webglFramebuffer[re][ve]);else i.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)i.deleteFramebuffer(T.__webglFramebuffer[re]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let fe=U.textures;for(let re=0,ve=fe.length;re<ve;re++){let Z=n.get(fe[re]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),o.memory.textures--),n.remove(fe[re])}n.remove(U)}let G=0;function Y(){G=0}function Q(){return G}function V(U){G=U}function j(){let U=G;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,U}function W(U){let T=[];return T.push(U.wrapS),T.push(U.wrapT),T.push(U.wrapR||0),T.push(U.magFilter),T.push(U.minFilter),T.push(U.anisotropy),T.push(U.internalFormat),T.push(U.format),T.push(U.type),T.push(U.generateMipmaps),T.push(U.mipmapsAutoUpdate),T.push(U.premultiplyAlpha),T.push(U.flipY),T.push(U.unpackAlignment),T.push(U.colorSpace),T.join()}function he(U,T){let X=n.get(U);if(U.isVideoTexture&&St(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&X.__version!==U.version){let fe=U.image;if(fe===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(X,U,T);return}}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+T)}function xe(U,T){let X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){Ee(X,U,T);return}else U.isExternalTexture&&(X.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+T)}function ce(U,T){let X=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){Ee(X,U,T);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+T)}function ue(U,T){let X=n.get(U);if(U.version>0&&X.__version!==U.version){De(X,U,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+T)}let Te={[qi]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},tt={[vn]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Be={[Hd]:i.NEVER,[kh]:i.ALWAYS,[Gd]:i.LESS,[Hh]:i.LEQUAL,[kd]:i.EQUAL,[Gh]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function ke(U,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Pl||T.magFilter===ko||T.magFilter===Mi||T.minFilter===Mn||T.minFilter===Pl||T.minFilter===ko||T.minFilter===Mi)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,Te[T.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,Te[T.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,Te[T.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,tt[T.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,tt[T.minFilter]),T.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Be[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==ko&&T.minFilter!==Mi||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ke(U,T){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,T.addEventListener("dispose",A),L(T));let fe=T.source,re=d.get(fe);re===void 0&&(re={},d.set(fe,re));let ve=W(T);if(ve!==U.__cacheKey){re[ve]===void 0&&(re[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[ve].usedTimes++;let Z=re[U.__cacheKey];Z!==void 0&&(re[U.__cacheKey].usedTimes--,Z.usedTimes===0&&F(T)),U.__cacheKey=ve,U.__webglTexture=re[ve].texture}return X}function oe(U,T,X){return Math.floor(Math.floor(U/X)/T)}function we(U,T,X,fe){let ve=U.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,X,fe,T.data);else{ve.sort((O,ie)=>O.start-ie.start);let Z=0;for(let O=1;O<ve.length;O++){let ie=ve[Z],te=ve[O],me=ie.start+ie.count,ge=oe(te.start,T.width,4),Se=oe(ie.start,T.width,4);te.start<=me+1&&ge===Se&&oe(te.start+te.count-1,T.width,4)===ge?ie.count=Math.max(ie.count,te.start+te.count-ie.start):(++Z,ve[Z]=te)}ve.length=Z+1;let q=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),ae=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let O=0,ie=ve.length;O<ie;O++){let te=ve[O],me=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Se=me%T.width,Fe=Math.floor(me/T.width),st=ge,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Se),t.pixelStorei(i.UNPACK_SKIP_ROWS,Fe),t.texSubImage2D(i.TEXTURE_2D,0,Se,Fe,st,de,X,fe,T.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,ae)}}function Ee(U,T,X){let fe=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=i.TEXTURE_3D);let re=Ke(U,T),ve=T.source;t.bindTexture(fe,U.__webglTexture,i.TEXTURE0+X);let Z=n.get(ve);if(ve.version!==Z.__version||re===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let de=Mt.getPrimaries(Mt.workingColorSpace),Ue=T.colorSpace===jn?null:Mt.getPrimaries(T.colorSpace),He=T.colorSpace===jn||de===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let J=x(T.image,!1,s.maxTextureSize);J=se(T,J);let ae=r.convert(T.format,T.colorSpace),O=r.convert(T.type),ie=E(T.internalFormat,ae,O,T.normalized,T.colorSpace,T.isVideoTexture);ke(fe,T);let te,me=T.mipmaps,ge=T.isVideoTexture!==!0,Se=Z.__version===void 0||re===!0,Fe=ve.dataReady,st=S(T,J);if(T.isDepthTexture)ie=_(T.format===Ki,T.type),Se&&(ge?t.texStorage2D(i.TEXTURE_2D,1,ie,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,ie,J.width,J.height,0,ae,O,null));else if(T.isDataTexture)if(me.length>0){ge&&Se&&t.texStorage2D(i.TEXTURE_2D,st,ie,me[0].width,me[0].height);for(let de=0,Ue=me.length;de<Ue;de++)te=me[de],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ae,O,te.data):t.texImage2D(i.TEXTURE_2D,de,ie,te.width,te.height,0,ae,O,te.data);T.generateMipmaps=!1}else ge?(Se&&t.texStorage2D(i.TEXTURE_2D,st,ie,J.width,J.height),Fe&&we(T,J,ae,O)):t.texImage2D(i.TEXTURE_2D,0,ie,J.width,J.height,0,ae,O,J.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ge&&Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ie,me[0].width,me[0].height,J.depth);for(let de=0,Ue=me.length;de<Ue;de++)if(te=me[de],T.format!==Qn)if(ae!==null)if(ge){if(Fe)if(T.layerUpdates.size>0){let He=jh(te.width,te.height,T.format,T.type);for(let Ae of T.layerUpdates){let Tt=te.data.subarray(Ae*He/te.data.BYTES_PER_ELEMENT,(Ae+1)*He/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Ae,te.width,te.height,1,ae,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,J.depth,ae,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ie,te.width,te.height,J.depth,0,te.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?Fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,te.width,te.height,J.depth,ae,O,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ie,te.width,te.height,J.depth,0,ae,O,te.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ge&&Se&&t.texStorage2D(i.TEXTURE_2D,st,ie,me[0].width,me[0].height);for(let de=0,Ue=me.length;de<Ue;de++)te=me[de],T.format!==Qn?ae!==null?ge?Fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ae,te.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ie,te.width,te.height,0,te.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,te.width,te.height,ae,O,te.data):t.texImage2D(i.TEXTURE_2D,de,ie,te.width,te.height,0,ae,O,te.data)}else if(T.isDataArrayTexture)if(ge){if(Se&&t.texStorage3D(i.TEXTURE_2D_ARRAY,st,ie,J.width,J.height,J.depth),Fe)if(T.layerUpdates.size>0){let de=jh(J.width,J.height,T.format,T.type);for(let Ue of T.layerUpdates){let He=J.data.subarray(Ue*de/J.data.BYTES_PER_ELEMENT,(Ue+1)*de/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,J.width,J.height,1,ae,O,He)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ae,O,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,J.width,J.height,J.depth,0,ae,O,J.data);else if(T.isData3DTexture)ge?(Se&&t.texStorage3D(i.TEXTURE_3D,st,ie,J.width,J.height,J.depth),Fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ae,O,J.data)):t.texImage3D(i.TEXTURE_3D,0,ie,J.width,J.height,J.depth,0,ae,O,J.data);else if(T.isFramebufferTexture){if(Se)if(ge)t.texStorage2D(i.TEXTURE_2D,st,ie,J.width,J.height);else{let de=J.width,Ue=J.height;for(let He=0;He<st;He++)t.texImage2D(i.TEXTURE_2D,He,ie,de,Ue,0,ae,O,null),de>>=1,Ue>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),J.parentNode!==de){de.appendChild(J),f.add(T),de.onpaint=Ue=>{let He=Ue.changedElements;for(let Ae of f)He.includes(Ae.image)&&(Ae.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,J);else{let He=i.RGBA,Ae=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,Ae,Tt,J)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(ge&&Se){let de=pe(me[0]);t.texStorage2D(i.TEXTURE_2D,st,ie,de.width,de.height)}for(let de=0,Ue=me.length;de<Ue;de++)te=me[de],ge?Fe&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ae,O,te):t.texImage2D(i.TEXTURE_2D,de,ie,ae,O,te);T.generateMipmaps=!1}else if(ge){if(Se){let de=pe(J);t.texStorage2D(i.TEXTURE_2D,st,ie,de.width,de.height)}Fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ae,O,J)}else t.texImage2D(i.TEXTURE_2D,0,ie,ae,O,J);M(T)&&T.mipmapsAutoUpdate===!0&&y(fe),Z.__version=ve.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function De(U,T,X){if(T.image.length!==6)return;let fe=Ke(U,T),re=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+X);let ve=n.get(re);if(re.version!==ve.__version||fe===!0){t.activeTexture(i.TEXTURE0+X);let Z=Mt.getPrimaries(Mt.workingColorSpace),q=T.colorSpace===jn?null:Mt.getPrimaries(T.colorSpace),J=T.colorSpace===jn||Z===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ae=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let Ae=0;Ae<6;Ae++)!ae&&!O?ie[Ae]=x(T.image[Ae],!0,s.maxCubemapSize):ie[Ae]=O?T.image[Ae].image:T.image[Ae],ie[Ae]=se(T,ie[Ae]);let te=ie[0],me=r.convert(T.format,T.colorSpace),ge=r.convert(T.type),Se=E(T.internalFormat,me,ge,T.normalized,T.colorSpace),Fe=T.isVideoTexture!==!0,st=ve.__version===void 0||fe===!0,de=re.dataReady,Ue=S(T,te);ke(i.TEXTURE_CUBE_MAP,T);let He;if(T.isDepthTexture){if(Se=_(T.format===Ki,T.type),st)if(Fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Se,te.width,te.height);else for(let Ae=0;Ae<6;Ae++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,te.width,te.height,0,me,ge,null)}else if(ae){Fe&&st&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Se,te.width,te.height);for(let Ae=0;Ae<6;Ae++){He=ie[Ae].mipmaps;for(let Tt=0;Tt<He.length;Tt++){let Le=He[Tt];T.format!==Qn?me!==null?Fe?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt,0,0,Le.width,Le.height,me,Le.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt,Se,Le.width,Le.height,0,Le.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt,0,0,Le.width,Le.height,me,ge,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt,Se,Le.width,Le.height,0,me,ge,Le.data)}}}else{if(He=T.mipmaps,Fe&&st){He.length>0&&Ue++;let Ae=pe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,Se,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(O){Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,ie[Ae].width,ie[Ae].height,me,ge,ie[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,ie[Ae].width,ie[Ae].height,0,me,ge,ie[Ae].data);for(let Tt=0;Tt<He.length;Tt++){let Ve=He[Tt].image[Ae].image;Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt+1,0,0,Ve.width,Ve.height,me,ge,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt+1,Se,Ve.width,Ve.height,0,me,ge,Ve.data)}}else{Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,me,ge,ie[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Se,me,ge,ie[Ae]);for(let Tt=0;Tt<He.length;Tt++){let Le=He[Tt];Fe?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt+1,0,0,me,ge,Le.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Tt+1,Se,me,ge,Le.image[Ae])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ve.__version=re.version,T.onUpdate&&T.onUpdate(T)}U.__version=T.version}function Me(U,T,X,fe,re,ve){let Z=r.convert(X.format,X.colorSpace),q=r.convert(X.type),J=E(X.internalFormat,Z,q,X.normalized,X.colorSpace),ae=n.get(T),O=n.get(X);if(O.__renderTarget=T,!ae.__hasExternalTextures){let ie=Math.max(1,T.width>>ve),te=Math.max(1,T.height>>ve);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,ve,J,ie,te,T.depth,0,Z,q,null):t.texImage2D(re,ve,J,ie,te,0,Z,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,re,O.__webglTexture,0,_t(T)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,re,O.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ze(U,T,X){if(i.bindRenderbuffer(i.RENDERBUFFER,U),T.depthBuffer){let fe=T.depthTexture,re=fe&&fe.isDepthTexture?fe.type:null,ve=_(T.stencilBuffer,re),Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(T),ve,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(T),ve,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ve,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,U)}else{let fe=T.textures;for(let re=0;re<fe.length;re++){let ve=fe[re],Z=r.convert(ve.format,ve.colorSpace),q=r.convert(ve.type),J=E(ve.internalFormat,Z,q,ve.normalized,ve.colorSpace);ye(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(T),J,T.width,T.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(T),J,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,J,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ze(U,T,X){let fe=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=n.get(T.depthTexture);re.__renderTarget=T;let ve=fe?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||ve.width!==T.width||ve.height!==T.height)&&(ve.width=T.width,ve.height=T.height,T.depthTexture.needsUpdate=!0),fe?ue(T.depthTexture,0):he(T.depthTexture,0);let Z=re.__webglTexture,q=_t(T),J=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,ae=T.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,Z,0);else if(T.depthTexture.format===Ki)ye(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,J,Z,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,ae,J,Z,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(U){let T=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==U.depthTexture){let fe=U.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",re)};fe.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=fe}if(U.depthTexture&&!T.__autoAllocateDepthBuffer)if(X)for(let fe=0;fe<6;fe++)ze(T.__webglFramebuffer[fe],U,fe);else U.texture.mipmaps.length>0?ze(T.__webglFramebuffer[0],U,0):ze(T.__webglFramebuffer,U,0);else if(X){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=i.createRenderbuffer(),Ze(T.__webglDepthbuffer[fe],U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Ze(T.__webglDepthbuffer,U,!1);else{let re=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Je(U,T,X){let fe=n.get(U);T!==void 0&&Me(fe.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&ht(U)}function pt(U){let T=U.texture,X=n.get(U),fe=n.get(T);U.addEventListener("dispose",C),L(U);let re=U.textures,ve=U.isWebGLCubeRenderTarget===!0,Z=re.length>1;if(Z||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=T.version,o.memory.textures++),ve){X.__webglFramebuffer=[];for(let q=0;q<6;q++)if(T.mipmaps.length>0){X.__webglFramebuffer[q]=[];for(let J=0;J<T.mipmaps.length;J++)X.__webglFramebuffer[q][J]=i.createFramebuffer()}else X.__webglFramebuffer[q]=i.createFramebuffer()}else{if(T.mipmaps.length>0){X.__webglFramebuffer=[];for(let q=0;q<T.mipmaps.length;q++)X.__webglFramebuffer[q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(Z)for(let q=0,J=re.length;q<J;q++){let ae=n.get(re[q]);ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&ye(U)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let q=0;q<re.length;q++){let J=re[q];X.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[q]);let ae=r.convert(J.format,J.colorSpace),O=r.convert(J.type),ie=E(J.internalFormat,ae,O,J.normalized,J.colorSpace,U.isXRRenderTarget===!0),te=_t(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,te,ie,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,X.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Ze(X.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),ke(i.TEXTURE_CUBE_MAP,T);for(let q=0;q<6;q++)if(T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Me(X.__webglFramebuffer[q][J],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,J);else Me(X.__webglFramebuffer[q],U,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Z){for(let q=0,J=re.length;q<J;q++){let ae=re[q],O=n.get(ae),ie=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(ie=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,O.__webglTexture),ke(ie,ae),Me(X.__webglFramebuffer,U,ae,i.COLOR_ATTACHMENT0+q,ie,0),M(ae)&&y(ie)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(q=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,fe.__webglTexture),ke(q,T),T.mipmaps.length>0)for(let J=0;J<T.mipmaps.length;J++)Me(X.__webglFramebuffer[J],U,T,i.COLOR_ATTACHMENT0,q,J);else Me(X.__webglFramebuffer,U,T,i.COLOR_ATTACHMENT0,q,0);M(T)?y(q):T.mipmaps.length>0&&i.texParameteri(q,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&ht(U)}function H(U){let T=U.textures;for(let X=0,fe=T.length;X<fe;X++){let re=T[X];if(M(re)&&re.mipmapsAutoUpdate===!0){let ve=b(U),Z=n.get(re).__webglTexture;t.bindTexture(ve,Z),y(ve),t.unbindTexture()}}}let vt=[];function it(U){if(U.samples>0){if(ye(U)===!1){let T=U.textures,X=U.width,fe=U.height,re=i.COLOR_BUFFER_BIT,ve=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=n.get(U),q=T.length>1;if(q)for(let ae=0;ae<T.length;ae++)t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Z.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglFramebuffer);for(let ae=0;ae<T.length;ae++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ae]);let O=n.get(T[ae]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,X,fe,0,0,X,fe,re,i.NEAREST),l===!0&&(vt.length=0,vt.push(i.COLOR_ATTACHMENT0+ae),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&vt.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let ae=0;ae<T.length;ae++){t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,Z.__webglColorRenderbuffer[ae]);let O=n.get(T[ae]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Z.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let T=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _t(U){return Math.min(s.maxSamples,U.samples)}function ye(U){let T=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function St(U){let T=o.render.frame;h.get(U)!==T&&(h.set(U,T),U.update())}function se(U,T){let X=U.colorSpace,fe=U.format,re=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==to&&X!==jn&&(Mt.getTransfer(X)===Ft?(fe!==Qn||re!==Gn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):at("WebGLTextures: Unsupported texture color space:",X)),T}function pe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=V,this.setTexture2D=he,this.setTexture2DArray=xe,this.setTexture3D=ce,this.setTextureCube=ue,this.rebindTextures=Je,this.setupRenderTarget=pt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=ye,this.dispose=N}function iy(i,e){function t(n,s=jn){let r,o=Mt.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Qn)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Wl||n===Xl||n===ql||n===Yo||n===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Vl)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===Zo||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ry=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new fu,g={},x=t.getContextAttributes(),M=null,y=null,b=[],E=[],_=new le,S=null,L=null,I=new Rn;I.viewport=new Ot;let A=new Rn;A.viewport=new Ot;let C=[I,A],R=new El,w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let he=b[W];return he===void 0&&(he=new _r,b[W]=he),he.getTargetRaySpace()},this.getControllerGrip=function(W){let he=b[W];return he===void 0&&(he=new _r,b[W]=he),he.getGripSpace()},this.getHand=function(W){let he=b[W];return he===void 0&&(he=new _r,b[W]=he),he.getHandSpace()};function B(W){let he=E.indexOf(W.inputSource);if(he===-1)return;let xe=b[he];xe!==void 0&&(xe.update(W.inputSource,W.frame,c||o),xe.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",z);for(let W=0;W<b.length;W++){let he=E[W];he!==null&&(E[W]=null,b[W].disconnect(he))}w=null,N=null,p.reset();for(let W in g)delete g[W];if(e.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),L!==null){let W=L.camera;W.fov=L.fov,W.zoom=L.zoom,W.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",F),s.addEventListener("inputsourceschange",z),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,ce=null,ue=null;x.depth&&(ue=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=x.stencil?Ki:Yi,ce=x.stencil?Gs:Si);let Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Te),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),y=new jt(u.textureWidth,u.textureHeight,{format:Qn,type:Gn,depthTexture:new Zi(u.textureWidth,u.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let xe={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new jt(d.framebufferWidth,d.framebufferHeight,{format:Qn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function z(W){for(let he=0;he<W.removed.length;he++){let xe=W.removed[he],ce=E.indexOf(xe);ce>=0&&(E[ce]=null,b[ce].disconnect(xe))}for(let he=0;he<W.added.length;he++){let xe=W.added[he],ce=E.indexOf(xe);if(ce===-1){for(let Te=0;Te<b.length;Te++)if(Te>=E.length){E.push(xe),ce=Te;break}else if(E[Te]===null){E[Te]=xe,ce=Te;break}if(ce===-1)break}let ue=b[ce];ue&&ue.connect(xe)}}function G(W,he){he===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(he.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let he=W.near,xe=W.far;p.texture!==null&&(p.depthNear>0&&(he=p.depthNear),p.depthFar>0&&(xe=p.depthFar)),R.near=A.near=I.near=he,R.far=A.far=I.far=xe,(w!==R.near||N!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),w=R.near,N=R.far),R.layers.mask=W.layers.mask|6,I.layers.mask=R.layers.mask&-5,A.layers.mask=R.layers.mask&-3;let ce=W.parent,ue=R.cameras;G(R,ce);for(let Te=0;Te<ue.length;Te++)G(ue[Te],ce);R.projectionMatrix.copy(I.projectionMatrix),R.projectionMatrixInverse.copy(I.projectionMatrixInverse),L===null&&W.isPerspectiveCamera&&(L={camera:W,fov:W.fov,zoom:W.zoom}),Y(W,R,ce)};function Y(W,he,xe){xe===null?W.matrix.copy(he.matrixWorld):(W.matrix.copy(xe.matrixWorld),W.matrix.invert(),W.matrix.multiply(he.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(he.projectionMatrix),W.projectionMatrixInverse.copy(he.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=xr*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(W){l=W,u!==null&&(u.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(W){return g[W]};let Q=null;function V(W,he){if(h=he.getViewerPose(c||o),m=he,h!==null){let xe=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ce=!1;xe.length!==R.cameras.length&&(R.cameras.length=0,ce=!0);for(let Be=0;Be<xe.length;Be++){let ke=xe[Be],Ke=null;if(d!==null)Ke=d.getViewport(ke);else{let we=f.getViewSubImage(u,ke);Ke=we.viewport,Be===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let oe=C[Be];oe===void 0&&(oe=new Rn,oe.layers.enable(Be),oe.viewport=new Ot,C[Be]=oe),oe.matrix.fromArray(ke.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(ke.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),Be===0&&(R.matrix.copy(oe.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ce===!0&&R.cameras.push(oe)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let Be=f.getDepthInformation(xe[0]);Be&&Be.isValid&&Be.texture&&p.init(Be,s.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),f=n.getBinding();for(let Be=0;Be<xe.length;Be++){let ke=xe[Be].camera;if(ke){let Ke=g[ke];Ke||(Ke=new mo,g[ke]=Ke);let oe=f.getCameraImage(ke);Ke.sourceTexture=oe}}}}for(let xe=0;xe<b.length;xe++){let ce=E[xe],ue=b[xe];ce!==null&&ue!==void 0&&ue.update(ce,he,c||o)}Q&&Q(W,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),m=null}let j=new wf;j.setAnimationLoop(V),this.setAnimationLoop=function(W){Q=W},this.dispose=function(){}}},oy=new Qe,Uf=new ft;Uf.set(-1,0,0,0,1,0,0,0,1);function ay(i,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Jh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),u(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,x,M):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let x=e.get(g),M=x.envMap,y=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Uf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,x,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=M*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function u(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,x){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let x=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,e,t,n){let s={},r={};function o(x,M){let y=M.program;n.uniformBlockBinding(x,y,s[x.id])}function a(x,M){let y=s[x.id];y===void 0&&(m(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(x,b);let E=e.render.frame;r[x.id]!==E&&(c(x),r[x.id]=E)}function l(x){let M=i.createBuffer(),y=x.__size,b=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,b=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,_=y.length;E<_;E++){let S=y[E];if(Array.isArray(S))for(let L=0,I=S.length;L<I;L++)h(S[L],E,L,b);else h(S,E,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,y,b){if(u(x,M,y,b)===!0){let E=x.__offset,_=x.value;if(Array.isArray(_)){let S=0;for(let L=0;L<_.length;L++){let I=_[L],A=v(I,!0);f(I,x.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,x.__data)}}function f(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function u(x,M,y,b){let E=x.value,_=M+"_"+y;if(Array.isArray(E)){b[_]===void 0&&(b[_]=[]);let S=b[_],L=!1;for(let I=0;I<E.length;I++)d(E[I],S,I)===!0&&(L=!0);return L}return d(E,b,_)}function d(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let b=M[y];if(typeof x=="number"||typeof x=="boolean"){if(b!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(b.equals(x)===!1)return b.copy(x),!0}}return!1}function m(x){let M=x.uniforms,y=0,b=16;for(let _=0,S=M.length;_<S;_++){let L=Array.isArray(M[_])?M[_]:[M[_]];for(let I=0,A=L.length;I<A;I++){let C=L[I],R=Array.isArray(C.value)?C.value:[C.value],w=Array.isArray(M[_])||Array.isArray(C.value),N=y;for(let F=0,z=R.length;F<z;F++){let G=R[F],Y=v(G,w),Q=y%b,V=Q%Y.boundary,j=Q+V;y+=V,j!==0&&b-j<Y.storage&&(y+=b-j),F===0&&(N=y),y+=Y.storage}let B=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new B((y-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let E=y%b;return E>0&&(y+=b-E),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let M=x.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:g}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function hy(){return Li===null&&(Li=new Ds(cy,16,16,ms,an),Li.name="DFG_LUT",Li.minFilter=Mn,Li.magFilter=Mn,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var vc=class{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=d,p=new Set([Ol,Fl,Ul]),g=new Set([Gn,Si,Pr,Gs,Dl,Ll]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,E=null,_=[],S=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,A=!1,C=null,R=null,w=null,N=null;this._outputColorSpace=rn;let B=0,F=0,z=null,G=-1,Y=null,Q=new Ot,V=new Ot,j=null,W=new _e(0),he=0,xe=t.width,ce=t.height,ue=1,Te=null,tt=null,Be=new Ot(0,0,xe,ce),ke=new Ot(0,0,xe,ce),Ke=!1,oe=new as,we=new al,Ee=!1,De=!1,Me=new Qe,Ze=new D,ze=new Ot,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Je=!1;function pt(){return z===null?ue:1}let H=n;function vt(P,k){return t.getContext(P,k)}let it,_t,ye,St,se,pe,U,T,X,fe,re,ve,Z,q,J,ae,O,ie,te,me,ge,Se,Fe;try{let P={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",Ue,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),H===null){let k="webgl2";if(H=vt(k,P),H===null)throw vt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}st()}catch(P){throw t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),at("WebGLRenderer: "+P.message),P}function st(){it=new Mv(H),it.init(),ge=new iy(H,it),_t=new hv(H,it,e,ge),ye=new ty(H,it),_t.reversedDepthBuffer&&u&&ye.buffers.depth.setReversed(!0),R=H.createFramebuffer(),w=H.createFramebuffer(),N=H.createFramebuffer(),St=new Ev(H),se=new G_,pe=new ny(H,it,ye,se,_t,ge,St),U=new yv(I),T=new T0(H),Se=new lv(H,T),X=new Sv(H,T,St,Se),fe=new Tv(H,X,T,Se,St),ie=new wv(H,_t,pe),J=new uv(se),re=new H_(I,U,it,_t,Se,J),ve=new ay(I,se),Z=new V_,q=new $_(it),O=new av(I,U,ye,fe,m,l),ae=new ey(I,fe,_t),Fe=new ly(H,St,_t,ye),te=new cv(H,it,St),me=new bv(H,it,St),St.programs=re.programs,I.capabilities=_t,I.extensions=it,I.properties=se,I.renderLists=Z,I.shadowMap=ae,I.state=ye,I.info=St}v!==Gn&&(L=new Rv(v,t.width,t.height,a,s,r));let de=new pu(I,H);this.xr=de,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=it.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=it.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(P){P!==void 0&&(ue=P,this.setSize(xe,ce,!1))},this.getSize=function(P){return P.set(xe,ce)},this.setSize=function(P,k,ne=!0){if(de.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=P,ce=k,t.width=Math.floor(P*ue),t.height=Math.floor(k*ue),ne===!0&&(t.style.width=P+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(xe*ue,ce*ue).floor()},this.setDrawingBufferSize=function(P,k,ne){xe=P,ce=k,ue=ne,t.width=Math.floor(P*ne),t.height=Math.floor(k*ne),this.setViewport(0,0,P,k)},this.setEffects=function(P){if(v===Gn){at("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let k=0;k<P.length;k++)if(P[k].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Q)},this.getViewport=function(P){return P.copy(Be)},this.setViewport=function(P,k,ne,K){P.isVector4?Be.set(P.x,P.y,P.z,P.w):Be.set(P,k,ne,K),ye.viewport(Q.copy(Be).multiplyScalar(pt()).round())},this.getScissor=function(P){return P.copy(ke)},this.setScissor=function(P,k,ne,K){P.isVector4?ke.set(P.x,P.y,P.z,P.w):ke.set(P,k,ne,K),ye.scissor(V.copy(ke).multiplyScalar(pt()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(P){ye.setScissorTest(Ke=P)},this.setOpaqueSort=function(P){Te=P},this.setTransparentSort=function(P){tt=P},this.getClearColor=function(P){return P.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,ne=!0){let K=0;if(P){let ee=!1;if(z!==null){let Ie=z.texture.format;ee=p.has(Ie)}if(ee){let Ie=z.texture.type,Ge=g.has(Ie),Ce=O.getClearColor(),Oe=O.getClearAlpha(),Ye=Ce.r,mt=Ce.g,Rt=Ce.b;Ge?(x[0]=Ye,x[1]=mt,x[2]=Rt,x[3]=Oe,H.clearBufferuiv(H.COLOR,0,x)):(M[0]=Ye,M[1]=mt,M[2]=Rt,M[3]=Oe,H.clearBufferiv(H.COLOR,0,M))}else K|=H.COLOR_BUFFER_BIT}k&&(K|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(K|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&H.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),C=P},this.dispose=function(){t.removeEventListener("webglcontextlost",Ue,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),O.dispose(),Z.dispose(),q.dispose(),pe.dispose(),se.dispose(),U.dispose(),fe.dispose(),X.dispose(),Se.dispose(),Fe.dispose(),re.dispose(),de.dispose(),de.removeEventListener("sessionstart",mn),de.removeEventListener("sessionend",Wn),zn.stop()};function Ue(P){P.preventDefault(),so("WebGLRenderer: Context Lost."),A=!0}function He(){so("WebGLRenderer: Context Restored."),A=!1;let P=St.autoReset,k=ae.enabled,ne=ae.autoUpdate,K=ae.needsUpdate,ee=ae.type;st(),St.autoReset=P,ae.enabled=k,ae.autoUpdate=ne,ae.needsUpdate=K,ae.type=ee}function Ae(P){at("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Tt(P){let k=P.target;k.removeEventListener("dispose",Tt),Le(k)}function Le(P){Ve(P),se.remove(P)}function Ve(P){let k=se.get(P).programs;k!==void 0&&(k.forEach(function(ne){re.releaseProgram(ne)}),P.isShaderMaterial&&re.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,ne,K,ee,Ie){k===null&&(k=ht);let Ge=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ce=Zp(P,k,ne,K,ee);ye.setMaterial(K,Ge);let Oe=ne.index,Ye=1;if(K.wireframe===!0){if(Oe=X.getWireframeAttribute(ne),Oe===void 0)return;Ye=2}let mt=ne.drawRange,Rt=ne.attributes.position,We=mt.start*Ye,Ct=(mt.start+mt.count)*Ye;Ie!==null&&(We=Math.max(We,Ie.start*Ye),Ct=Math.min(Ct,(Ie.start+Ie.count)*Ye)),Oe!==null?(We=Math.max(We,0),Ct=Math.min(Ct,Oe.count)):Rt!=null&&(We=Math.max(We,0),Ct=Math.min(Ct,Rt.count));let ln=Ct-We;if(ln<0||ln===1/0)return;Se.setup(ee,K,Ce,ne,Oe);let Yt,qt=te;if(Oe!==null&&(Yt=T.get(Oe),qt=me,qt.setIndex(Yt)),ee.isMesh)K.wireframe===!0?(ye.setLineWidth(K.wireframeLinewidth*pt()),qt.setMode(H.LINES)):qt.setMode(H.TRIANGLES);else if(ee.isLine){let En=K.linewidth;En===void 0&&(En=1),ye.setLineWidth(En*pt()),ee.isLineSegments?qt.setMode(H.LINES):ee.isLineLoop?qt.setMode(H.LINE_LOOP):qt.setMode(H.LINE_STRIP)}else ee.isPoints?qt.setMode(H.POINTS):ee.isSprite&&qt.setMode(H.TRIANGLES);if(ee.isBatchedMesh)if(it.get("WEBGL_multi_draw"))qt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let En=ee._multiDrawStarts,Xe=ee._multiDrawCounts,In=ee._multiDrawCount,zt=Oe?T.get(Oe).bytesPerElement:1,bs=se.get(K).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)bs.setValue(H,"_gl_DrawID",wn),qt.render(En[wn]/zt,Xe[wn])}else if(ee.isInstancedMesh)qt.renderInstances(We,ln,ee.count);else if(ne.isInstancedBufferGeometry){let En=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Xe=Math.min(ne.instanceCount,En);qt.renderInstances(We,ln,Xe)}else qt.render(We,ln)};function At(P,k,ne,K){C!==null&&P.isNodeMaterial&&C.setObject(K,P),Ee===!0&&J.setState(P,ne,!1),P.transparent===!0&&P.side===Nt&&P.forceSinglePass===!1?(P.side=Sn,P.needsUpdate=!0,tn(P,k,K),P.side=Ii,P.needsUpdate=!0,tn(P,k,K),P.side=Nt):tn(P,k,K)}this.compile=function(P,k,ne=null){ne===null&&(ne=P),C!==null&&C.renderStart(P,k,ne),E=q.get(ne),E.init(k),S.push(E),ne.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),P!==ne&&P.traverseVisible(function(ee){ee.isLight&&ee.layers.test(k.layers)&&(E.pushLight(ee),ee.castShadow&&E.pushShadow(ee))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),De=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,De),Ee===!0&&J.setGlobalState(this.clippingPlanes,k),C!==null&&ae.render(E.state.shadowsArray,ne,k);let K=new Set;return P.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let Ge=0;Ge<Ie.length;Ge++){let Ce=Ie[Ge];At(Ce,ne,k,ee),K.add(Ce)}else At(Ie,ne,k,ee),K.add(Ie)}),E=S.pop(),C!==null&&C.renderEnd(),K},this.compileAsync=function(P,k,ne=null){let K=this.compile(P,k,ne);return new Promise(ee=>{function Ie(){if(K.forEach(function(Ge){let Oe=se.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&K.delete(Ge)}),K.size===0){ee(P);return}setTimeout(Ie,10)}it.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let pn=null;function _n(P){pn&&pn(P)}function mn(){zn.stop()}function Wn(){zn.start()}let zn=new wf;zn.setAnimationLoop(_n),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(P){pn=P,de.setAnimationLoop(P),P===null?zn.stop():zn.start()},de.addEventListener("sessionstart",mn),de.addEventListener("sessionend",Wn),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){at("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;C!==null&&C.renderStart(P,k);let ne=de.enabled===!0&&de.isPresenting===!0,K=L!==null&&(z===null||ne)&&L.begin(I,z);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(k),k=de.getCamera()),P.isScene===!0&&P.onBeforeRender(I,P,k,z),E=q.get(P,S.length),E.init(k),E.state.textureUnits=pe.getTextureUnits(),S.push(E),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):oe.setFromProjectionMatrix(Me,ii,k.reversedDepth),De=this.localClippingEnabled,Ee=J.init(this.clippingPlanes,De),b=Z.get(P,_.length),b.init(),_.push(b),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ge=I.xr.getDepthSensingMesh();Ge!==null&&Bi(Ge,k,-1/0,I.sortObjects)}Bi(P,k,0,I.sortObjects),b.finish(),C!==null&&C.updateLights(E.state.lightsArray),I.sortObjects===!0&&b.sort(Te,tt),Je=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,Je&&O.addToRenderList(b,P),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&J.beginShadows();let ee=E.state.shadowsArray;if(ae.render(ee,P,k),Ee===!0&&J.endShadows(),(K&&L.hasRenderPass())===!1){let Ge=b.opaque,Ce=b.transmissive;if(E.setupLights(),k.isArrayCamera){let Oe=k.cameras;if(Ce.length>0)for(let Ye=0,mt=Oe.length;Ye<mt;Ye++){let Rt=Oe[Ye];Xs(Ge,Ce,P,Rt)}Je&&O.render(P);for(let Ye=0,mt=Oe.length;Ye<mt;Ye++){let Rt=Oe[Ye];ga(b,P,Rt,Rt.viewport)}}else Ce.length>0&&Xs(Ge,Ce,P,k),Je&&O.render(P),ga(b,P,k)}z!==null&&F===0&&(pe.updateMultisampleRenderTarget(z),pe.updateRenderTargetMipmap(z)),K&&L.end(I),P.isScene===!0&&P.onAfterRender(I,P,k),Se.resetDefaultState(),G=-1,Y=null,S.pop(),S.length>0?(E=S[S.length-1],pe.setTextureUnits(E.state.textureUnits),Ee===!0&&J.setGlobalState(I.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?b=_[_.length-1]:b=null,C!==null&&C.renderEnd()};function Bi(P,k,ne,K){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)ne=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)E.pushLight(P),P.castShadow&&E.pushShadow(P);else if(P.isSprite){let Ge=k.isArrayCamera?we:oe;if(!P.frustumCulled||P.intersectsFrustum(Ge)){K&&ze.setFromMatrixPosition(P.matrixWorld).applyMatrix4(Me);let Ce=fe.update(P),Oe=P.material;Oe.visible&&b.push(P,Ce,Oe,ne,ze.z,null,k)}}else if(P.isMesh||P.isLine||P.isPoints){let Ge=k.isArrayCamera?we:oe;if(!P.frustumCulled||P.intersectsFrustum(Ge)){let Ce=fe.update(P),Oe=P.material;if(K&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ze.copy(P.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ze.copy(Ce.boundingSphere.center)),ze.applyMatrix4(P.matrixWorld).applyMatrix4(Me)),Array.isArray(Oe)){let Ye=Ce.groups;for(let mt=0,Rt=Ye.length;mt<Rt;mt++){let We=Ye[mt],Ct=Oe[We.materialIndex];Ct&&Ct.visible&&b.push(P,Ce,Ct,ne,ze.z,We,k)}}else Oe.visible&&b.push(P,Ce,Oe,ne,ze.z,null,k)}}}let Ie=P.children;for(let Ge=0,Ce=Ie.length;Ge<Ce;Ge++)Bi(Ie[Ge],k,ne,K)}function ga(P,k,ne,K){let{opaque:ee,transmissive:Ie,transparent:Ge}=P;E.setupLightsView(ne),Ee===!0&&J.setGlobalState(I.clippingPlanes,ne),K&&ye.viewport(Q.copy(K)),ee.length>0&&qs(ee,k,ne),Ie.length>0&&qs(Ie,k,ne),Ge.length>0&&qs(Ge,k,ne),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Xs(P,k,ne,K){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[K.id]===void 0){let We=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[K.id]=new jt(1,1,{generateMipmaps:!0,type:We?an:Gn,minFilter:Mi,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}let Ie=E.state.transmissionRenderTarget[K.id],Ge=K.viewport||Q;Ie.setSize(Ge.z*I.transmissionResolutionScale,Ge.w*I.transmissionResolutionScale);let Ce=I.getRenderTarget(),Oe=I.getActiveCubeFace(),Ye=I.getActiveMipmapLevel();I.setRenderTarget(Ie),I.getClearColor(W),he=I.getClearAlpha(),he<1&&I.setClearColor(16777215,.5),I.clear(),Je&&O.render(ne);let mt=I.toneMapping;I.toneMapping=Di;let Rt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),E.setupLightsView(K),Ee===!0&&J.setGlobalState(I.clippingPlanes,K),qs(P,ne,K),pe.updateMultisampleRenderTarget(Ie),pe.updateRenderTargetMipmap(Ie),it.has("WEBGL_multisampled_render_to_texture")===!1){let We=!1;for(let Ct=0,ln=k.length;Ct<ln;Ct++){let Yt=k[Ct],{object:qt,geometry:En,material:Xe,group:In}=Yt;if(Xe.side===Nt&&qt.layers.test(K.layers)){let zt=Xe.side;Xe.side=Sn,Xe.needsUpdate=!0,Dt(qt,ne,K,En,Xe,In),Xe.side=zt,Xe.needsUpdate=!0,We=!0}}We===!0&&(pe.updateMultisampleRenderTarget(Ie),pe.updateRenderTargetMipmap(Ie))}I.setRenderTarget(Ce,Oe,Ye),I.setClearColor(W,he),Rt!==void 0&&(K.viewport=Rt),I.toneMapping=mt}function qs(P,k,ne){let K=k.isScene===!0?k.overrideMaterial:null;for(let ee=0,Ie=P.length;ee<Ie;ee++){let Ge=P[ee],{object:Ce,geometry:Oe,group:Ye}=Ge,mt=Ge.material;mt.allowOverride===!0&&K!==null&&(mt=K),Ce.layers.test(ne.layers)&&Dt(Ce,k,ne,Oe,mt,Ye)}}function Dt(P,k,ne,K,ee,Ie){C!==null&&ee.isNodeMaterial&&C.setObject(P,ee),P.onBeforeRender(I,k,ne,K,ee,Ie),P.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ee.onBeforeRender(I,k,ne,K,P,Ie),ee.transparent===!0&&ee.side===Nt&&ee.forceSinglePass===!1?(ee.side=Sn,ee.needsUpdate=!0,I.renderBufferDirect(ne,k,K,ee,P,Ie),ee.side=Ii,ee.needsUpdate=!0,I.renderBufferDirect(ne,k,K,ee,P,Ie),ee.side=Nt):I.renderBufferDirect(ne,k,K,ee,P,Ie),P.onAfterRender(I,k,ne,K,ee,Ie)}function Pn(P){let k=0;for(let ne of P)ne.texture!==null&&k++;return k}function tn(P,k,ne){k.isScene!==!0&&(k=ht);let K=se.get(P),ee=E.state.lights,Ie=E.state.shadowsArray,Ge=ee.state.version,Ce=re.getParameters(P,ee.state,Ie,k,ne,E.state.lightProbeGridArray),Oe=re.getProgramCacheKey(Ce),Ye=K.programs;K.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?k.environment:null,K.fog=k.fog;let mt=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;K.envMap=U.get(P.envMap||K.environment,mt),K.envMapRotation=K.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Ye===void 0&&(P.addEventListener("dispose",Tt),Ye=new Map,K.programs=Ye,K.programVariants=new Map);let Rt=Ye.get(Oe);if(Rt!==void 0){if(K.currentProgram===Rt&&K.lightsStateVersion===Ge)return ji(P,Ce),Rt}else Ce.uniforms=re.getUniforms(P),C!==null&&P.isNodeMaterial&&C.build(P,ne,Ce),P.onBeforeCompile(Ce,I),Rt=re.acquireProgram(Ce,Oe),Ye.set(Oe,Rt),K.uniforms=Ce.uniforms;let We=K.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(We.clippingPlanes=J.uniform),ji(P,Ce),K.needsLights=Jp(P),K.lightsStateVersion=Ge,K.needsLights&&(We.ambientLightColor.value=ee.state.ambient,We.lightProbe.value=ee.state.probe,We.sunLights.value=ee.state.sun,We.sunLightShadows.value=ee.state.sunShadow,We.directionalLights.value=ee.state.directional,We.directionalLightShadows.value=ee.state.directionalShadow,We.spotLights.value=ee.state.spot,We.spotLightShadows.value=ee.state.spotShadow,We.rectAreaLights.value=ee.state.rectArea,We.ltc_1.value=ee.state.rectAreaLTC1,We.ltc_2.value=ee.state.rectAreaLTC2,We.pointLights.value=ee.state.point,We.pointLightShadows.value=ee.state.pointShadow,We.hemisphereLights.value=ee.state.hemi,We.sunShadowMatrix.value=ee.state.sunShadowMatrix,We.sunShadowCascade.value=ee.state.sunShadowCascade,We.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,We.spotLightMatrix.value=ee.state.spotLightMatrix,We.spotLightMap.value=ee.state.spotLightMap,We.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.numLightProbeGrids=Pn(E.state.lightProbeGridArray),K.currentProgram=Rt,K.uniformsList=null,Rt}function Ms(P,k,ne,K,ee){let Ie=se.get(P),Ge=Ie.currentProgram.id+","+K+","+ee,Ce=Ie.programVariants.get(Ge);return Ce===void 0?(Ce=tn(P,k,ne),Ie.programVariants.set(Ge,Ce)):(Ie.currentProgram=Ce,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=ee),Ce}function Ss(P){if(P.uniformsList===null){let k=P.currentProgram.getUniforms();P.uniformsList=Ir.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function ji(P,k){let ne=se.get(P);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Zp(P,k,ne,K,ee){k.isScene!==!0&&(k=ht),pe.resetTextureUnits();let Ie=k.fog,Ge=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?k.environment:null,Ce=z===null?I.outputColorSpace:z.isXRRenderTarget===!0?z.texture.colorSpace:Mt.workingColorSpace,Oe=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Ye=U.get(K.envMap||Ge,Oe),mt=K.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Rt=!!ne.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),We=!!ne.morphAttributes.position,Ct=!!ne.morphAttributes.normal,ln=!!ne.morphAttributes.color,Yt=Di;K.toneMapped&&(z===null||z.isXRRenderTarget===!0)&&(Yt=I.toneMapping);let qt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,En=qt!==void 0?qt.length:0,Xe=se.get(K),In=E.state.lights;if(Ee===!0&&(De===!0||P!==Y)){let Kt=P===Y&&K.id===G;J.setState(K,P,Kt)}let zt=!1,bs=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==In.state.version||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==Ye||K.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==J.numPlanes||Xe.numIntersection!==J.numIntersection)||Xe.vertexAlphas!==mt||Xe.vertexTangents!==Rt||Xe.morphTargets!==We||Xe.morphNormals!==Ct||Xe.morphColors!==ln||Xe.morphTargetsCount!==En||Xe.numLightProbeGrids!==Pn(E.state.lightProbeGridArray)?zt=!0:(Xe.outputColorSpace!==Ce||Xe.toneMapping!==Yt)&&(bs=!0):(zt=!0,Xe.__version=K.version);let wn=Xe.currentProgram;(zt===!0||bs===!0)&&(wn=bs===!0?Ms(K,k,ee,Ce,Yt):tn(K,k,ee),C&&K.isNodeMaterial&&C.onUpdateProgram(K,wn,Xe));let xa=!1,es=!1,Es=!1,Ut=wn.getUniforms(),yn=Xe.uniforms;if(ye.useProgram(wn.program)&&(xa=!0,es=!0,Es=!0),K.id!==G&&(G=K.id,es=!0),xa||Y!==P){ye.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ut.setValue(H,"projectionMatrix",P.projectionMatrix),Ut.setValue(H,"viewMatrix",P.matrixWorldInverse);let gn=Ut.map.cameraPosition;gn!==void 0&&gn.setValue(H,Ze.setFromMatrixPosition(P.matrixWorld)),_t.logarithmicDepthBuffer&&Ut.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),Y!==P&&(Y=P,es=!0,Es=!0)}if(Xe.needsLights&&(In.state.sunShadowMap.length>0&&Ut.setValue(H,"sunShadowMap",In.state.sunShadowMap,pe),In.state.directionalShadowMap.length>0&&Ut.setValue(H,"directionalShadowMap",In.state.directionalShadowMap,pe),In.state.spotShadowMap.length>0&&Ut.setValue(H,"spotShadowMap",In.state.spotShadowMap,pe),In.state.pointShadowMap.length>0&&Ut.setValue(H,"pointShadowMap",In.state.pointShadowMap,pe)),ee.isSkinnedMesh){Ut.setOptional(H,ee,"bindMatrix"),Ut.setOptional(H,ee,"bindMatrixInverse");let Kt=ee.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ut.setValue(H,"boneTexture",Kt.boneTexture,pe))}ee.isBatchedMesh&&(Ut.setOptional(H,ee,"batchingTexture"),Ut.setValue(H,"batchingTexture",ee._matricesTexture,pe),Ut.setOptional(H,ee,"batchingIdTexture"),Ut.setValue(H,"batchingIdTexture",ee._indirectTexture,pe),Ut.setOptional(H,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(H,"batchingColorTexture",ee._colorsTexture,pe));let ui=ne.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ie.update(ee,ne,wn),(es||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,Ut.setValue(H,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=hy()),es){if(Ut.setValue(H,"toneMappingExposure",I.toneMappingExposure),Xe.needsLights&&$p(yn,Es),Ie&&K.fog===!0&&ve.refreshFogUniforms(yn,Ie),ve.refreshMaterialUniforms(yn,K,ue,ce,E.state.transmissionRenderTarget[P.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Kt=y,gn=0;for(let zi of E.state.lightProbeGridArray)zi.texture!==null&&(Kt.textures[gn]=zi.texture,Kt.min[gn]=zi.boundingBox.min,Kt.max[gn]=zi.boundingBox.max,Kt.resolution[gn]=zi.resolution,gn++);for(let zi in Kt)Kt[zi].length=gn;yn.probesSH.value=Kt.textures,yn.probesMin.value=Kt.min,yn.probesMax.value=Kt.max,yn.probesResolution.value=Kt.resolution}Ir.upload(H,Ss(Xe),yn,pe)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Ir.upload(H,Ss(Xe),yn,pe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(H,"center",ee.center),Ut.setValue(H,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(H,"normalMatrix",ee.normalMatrix),Ut.setValue(H,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){let Kt=K.uniformsGroups;for(let gn=0,zi=Kt.length;gn<zi;gn++){let Ru=Kt[gn];Fe.update(Ru,wn),Fe.bind(Ru,wn)}}return wn}function $p(P,k){P.ambientLightColor.needsUpdate=k,P.lightProbe.needsUpdate=k,P.sunLights.needsUpdate=k,P.sunLightShadows.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function Jp(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return z},this.setRenderTargetTextures=function(P,k,ne){let K=se.get(P);K.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),se.get(P.texture).__webglTexture=k,se.get(P.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ne,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){let ne=se.get(P);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(P,k=0,ne=0){z=P,B=k,F=ne;let K=null,ee=!1,Ie=!1;if(P){let Ce=se.get(P);if(Ce.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(H.FRAMEBUFFER,Ce.__webglFramebuffer),Q.copy(P.viewport),V.copy(P.scissor),j=P.scissorTest,ye.viewport(Q),ye.scissor(V),ye.setScissorTest(j),G=-1;return}else if(Ce.__webglFramebuffer===void 0)pe.setupRenderTarget(P);else if(Ce.__hasExternalTextures)pe.rebindTextures(P,se.get(P.texture).__webglTexture,se.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let mt=P.depthTexture;if(Ce.__boundDepthTexture!==mt){if(mt!==null&&se.has(mt)&&(P.width!==mt.image.width||P.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(P)}}let Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(Ie=!0);let Ye=se.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ye[k])?K=Ye[k][ne]:K=Ye[k],ee=!0):P.samples>0&&pe.useMultisampledRTT(P)===!1?K=se.get(P).__webglMultisampledFramebuffer:Array.isArray(Ye)?K=Ye[ne]:K=Ye,Q.copy(P.viewport),V.copy(P.scissor),j=P.scissorTest}else Q.copy(Be).multiplyScalar(ue).floor(),V.copy(ke).multiplyScalar(ue).floor(),j=Ke;if(ne!==0&&(K=R),ye.bindFramebuffer(H.FRAMEBUFFER,K)&&ye.drawBuffers(P,K),ye.viewport(Q),ye.scissor(V),ye.setScissorTest(j),ee){let Ce=se.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ce.__webglTexture,ne)}else if(Ie){let Ce=k;for(let Oe=0;Oe<P.textures.length;Oe++){let Ye=se.get(P.textures[Oe]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Oe,Ye.__webglTexture,ne,Ce)}}else if(P!==null&&ne!==0){let Ce=se.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ce.__webglTexture,ne)}G=-1};function Au(P){let k=se.get(P);return(k.__readFormat!==P.format||k.__readType!==P.type)&&(k.__readFormat=P.format,k.__readType=P.type,k.__formatReadable=_t.textureFormatReadable(P.format),k.__typeReadable=_t.textureTypeReadable(P.type)),k}this.readRenderTargetPixels=function(P,k,ne,K,ee,Ie,Ge,Ce=0){if(!(P&&P.isWebGLRenderTarget)){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){ye.bindFramebuffer(H.FRAMEBUFFER,Oe);try{let Ye=P.textures[Ce],mt=Ye.format,Rt=Ye.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let We=Au(Ye);if(We.__formatReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(We.__typeReadable===!1){at("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-K&&ne>=0&&ne<=P.height-ee&&H.readPixels(k,ne,K,ee,ge.convert(mt),ge.convert(Rt),Ie)}finally{let Ye=z!==null?se.get(z).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(P,k,ne,K,ee,Ie,Ge,Ce=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=se.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(k>=0&&k<=P.width-K&&ne>=0&&ne<=P.height-ee){ye.bindFramebuffer(H.FRAMEBUFFER,Oe);let Ye=P.textures[Ce],mt=Ye.format,Rt=Ye.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ce);let We=Au(Ye);if(We.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(We.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Ct),H.bufferData(H.PIXEL_PACK_BUFFER,Ie.byteLength,H.STREAM_READ),H.readPixels(k,ne,K,ee,ge.convert(mt),ge.convert(Rt),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ln=z!==null?se.get(z).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,ln);let Yt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yd(H,Yt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Ct),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ie),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Ct),H.deleteSync(Yt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,ne=0){let K=Math.pow(2,-ne),ee=Math.floor(P.image.width*K),Ie=Math.floor(P.image.height*K),Ge=k!==null?k.x:0,Ce=k!==null?k.y:0;pe.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,ne,0,0,Ge,Ce,ee,Ie),ye.unbindTexture()},this.copyTextureToTexture=function(P,k,ne=null,K=null,ee=0,Ie=0){let Ge,Ce,Oe,Ye,mt,Rt,We,Ct,ln,Yt=P.isCompressedTexture?P.mipmaps[Ie]:P.image;if(ne!==null)Ge=ne.max.x-ne.min.x,Ce=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,mt=ne.min.y,Rt=ne.isBox3?ne.min.z:0;else{let Ut=Math.pow(2,-ee);Ge=Math.floor(Yt.width*Ut),Ce=Math.floor(Yt.height*Ut),P.isDataArrayTexture?Oe=Yt.depth:P.isData3DTexture?Oe=Math.floor(Yt.depth*Ut):Oe=1,Ye=0,mt=0,Rt=0}K!==null?(We=K.x,Ct=K.y,ln=K.z):(We=0,Ct=0,ln=0);let qt=ge.convert(k.format),En=ge.convert(k.type),Xe;k.isData3DTexture?(pe.setTexture3D(k,0),Xe=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pe.setTexture2DArray(k,0),Xe=H.TEXTURE_2D_ARRAY):(pe.setTexture2D(k,0),Xe=H.TEXTURE_2D),ye.activeTexture(H.TEXTURE0),ye.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),ye.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ye.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let In=ye.getParameter(H.UNPACK_ROW_LENGTH),zt=ye.getParameter(H.UNPACK_IMAGE_HEIGHT),bs=ye.getParameter(H.UNPACK_SKIP_PIXELS),wn=ye.getParameter(H.UNPACK_SKIP_ROWS),xa=ye.getParameter(H.UNPACK_SKIP_IMAGES);ye.pixelStorei(H.UNPACK_ROW_LENGTH,Yt.width),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Yt.height),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,Ye),ye.pixelStorei(H.UNPACK_SKIP_ROWS,mt),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,Rt);let es=P.isDataArrayTexture||P.isData3DTexture,Es=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){let Ut=se.get(P),yn=se.get(k),ui=se.get(Ut.__renderTarget),Kt=se.get(yn.__renderTarget);ye.bindFramebuffer(H.READ_FRAMEBUFFER,ui.__webglFramebuffer),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let gn=0;gn<Oe;gn++)es&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(P).__webglTexture,ee,Rt+gn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(k).__webglTexture,Ie,ln+gn)),H.blitFramebuffer(Ye,mt,Ye+Ge,mt+Ce,We,Ct,We+Ge,Ct+Ce,H.DEPTH_BUFFER_BIT,H.NEAREST);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(ee!==0||P.isRenderTargetTexture||se.has(P)){let Ut=se.get(P),yn=se.get(k);ye.bindFramebuffer(H.READ_FRAMEBUFFER,w),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,N);for(let ui=0;ui<Oe;ui++)es?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,Rt+ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ut.__webglTexture,ee),Es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,yn.__webglTexture,Ie,ln+ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,yn.__webglTexture,Ie),ee!==0?H.blitFramebuffer(Ye,mt,Ye+Ge,mt+Ce,We,Ct,We+Ge,Ct+Ce,H.COLOR_BUFFER_BIT,H.NEAREST):Es?H.copyTexSubImage3D(Xe,Ie,We,Ct,ln+ui,Ye,mt,Ge,Ce):H.copyTexSubImage2D(Xe,Ie,We,Ct,Ye,mt,Ge,Ce);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Es?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(Xe,Ie,We,Ct,ln,Ge,Ce,Oe,qt,En,Yt.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Xe,Ie,We,Ct,ln,Ge,Ce,Oe,qt,Yt.data):H.texSubImage3D(Xe,Ie,We,Ct,ln,Ge,Ce,Oe,qt,En,Yt):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ie,We,Ct,Ge,Ce,qt,En,Yt.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ie,We,Ct,Yt.width,Yt.height,qt,Yt.data):H.texSubImage2D(H.TEXTURE_2D,Ie,We,Ct,Ge,Ce,qt,En,Yt);ye.pixelStorei(H.UNPACK_ROW_LENGTH,In),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,bs),ye.pixelStorei(H.UNPACK_SKIP_ROWS,wn),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,xa),Ie===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Xe),ye.unbindTexture()},this.initRenderTarget=function(P){se.get(P).__webglFramebuffer===void 0&&pe.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?pe.setTextureCube(P,0):P.isData3DTexture?pe.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?pe.setTexture2DArray(P,0):pe.setTexture2D(P,0),ye.unbindTexture()},this.resetState=function(){B=0,F=0,z=null,ye.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}};var nt={day:{name:"day",light:[-.58,.64,.5],planetDir:[-.1879,.1736,-.9667],lightColor:16772309,lightIntensity:3.4,hemi:[14016491,12103575,.7],shadowIntensity:.82,zenith:[.1,.27,.68],mid:[.3,.54,.9],haze:[.43,.59,.73],hazeLit:[.78,.76,.66],hazeK:.65,glowColor:[1,.9,.72],glow:[1.2,.35,.22],disc:8,discCos:[.99972,.9999],cloudLit:[1.3,1.27,1.2],cloudShade:[.66,.74,.9],cloudCover:[.47,.79],cloudAlpha:.88,stars:0,planet:.55,fog:75e-5,fogFalloff:.02,exposure:1.085,bloom:[.1,.4,2.2],rays:.1,rayThresh:2.3,env:.95,lamps:.25,bloomGlow:0,waterDeep:[.03,.17,.2],waterShallow:[.08,.32,.34]},night:{name:"night",light:[.1876,.1822,-.9652],planetDir:[-.3769,.1736,-.9098],lightColor:12374271,lightIntensity:1.7,hemi:[8556722,3422799,.74],shadowIntensity:.78,zenith:[.004,.01,.045],mid:[.013,.032,.105],haze:[.045,.08,.165],hazeLit:[.17,.24,.4],hazeK:.8,glowColor:[.72,.84,1],glow:[0,.36,.11],disc:1,discCos:[.9988,.99915],cloudLit:[.2,.27,.44],cloudShade:[.018,.03,.075],cloudCover:[.46,.8],cloudAlpha:.85,stars:1,planet:.9,fog:.001,fogFalloff:.02,exposure:1.44,bloom:[.14,.45,1.5],rays:.4,rayThresh:.55,env:1.05,lamps:1,bloomGlow:1,waterDeep:[.004,.016,.04],waterShallow:[.012,.05,.085]}},Fi=new D(0,1,0),uy=nt.day,On=i=>Number(i).toFixed(5),Ff=i=>`vec3(${On(i[0])}, ${On(i[1])}, ${On(i[2])})`,Mc=i=>`mix(${On(nt.day[i])}, ${On(nt.night[i])}, uNight)`,Ui=i=>`mix(${Ff(nt.day[i])}, ${Ff(nt.night[i])}, uNight)`;function Bf(i){let e=uy=nt[i]||nt.day;return Fi.set(...e.light).normalize(),e}var Sc=`
#ifndef GARDEN_ATMOSPHERE
#define GARDEN_ATMOSPHERE
uniform float uNight;
uniform vec3 uSunDirection;
#define SUN uSunDirection
vec3 fogTint(vec3 dir){
  float s = max(dot(dir, SUN), 0.0);
  return mix(${Ui("haze")}, ${Ui("hazeLit")}, pow(s, 8.0) * ${Mc("hazeK")});
}
#endif
`,dy=`
vec3 skyBase(vec3 d){
  float h = clamp(d.y, 0.0, 1.0);
  float s = max(dot(d, SUN), 0.0);
  vec3 c = mix(${Ui("mid")}, ${Ui("zenith")}, smoothstep(0.05, 0.7, h));
  c = mix(fogTint(d), c, smoothstep(-0.01, 0.11, d.y));
  vec3 glow = ${Ui("glow")};
  c += ${Ui("glowColor")} * (pow(s, 2500.0) * glow.x + pow(s, 220.0) * glow.y + pow(s, 30.0) * glow.z);
  return c;
}
`,Of=new WeakSet,fy=`
#ifdef USE_ENVMAP
  uniform samplerCube uNightEnvironment;
  uniform float uEnvironmentMix;
  vec4 gardenEnvironment(vec3 direction, float lod){
    if (uEnvironmentMix <= 0.0) return textureLod(envMap, direction, lod);
    if (uEnvironmentMix >= 1.0) return textureLod(uNightEnvironment, direction, lod);
    return mix(textureLod(envMap, direction, lod), textureLod(uNightEnvironment, direction, lod), uEnvironmentMix);
  }
#endif
`;function bc(i,e){if(Of.has(i))return;Of.add(i);let t={uNight:e.uNight,uSunDirection:{value:Fi}};i.uniforms&&Object.assign(i.uniforms,t);let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){if(n.call(this,r,o),Object.assign(r.uniforms,t),e.envNight&&r.fragmentShader?.includes("#include <envmap_physical_pars_fragment>")){r.uniforms.uNightEnvironment={value:e.envNight},r.uniforms.uEnvironmentMix=e.uNight;let a=xt.envmap_physical_pars_fragment.replace(/textureLod\(\s*envMap\s*,/g,"gardenEnvironment(");r.fragmentShader=r.fragmentShader.replace("#include <envmap_physical_pars_fragment>",fy+a)}},i.customProgramCacheKey=()=>s+"|live-atmosphere"}var zf=`
uniform float uTime;
uniform float uGust;
uniform vec4 uPush[2];
vec2 windAt(vec2 p){
  float g1 = sin(dot(p, vec2(0.11, 0.045)) - uTime * 1.25);
  float g2 = sin(dot(p, vec2(-0.04, 0.13)) - uTime * 0.8 + 1.7);
  float gust = smoothstep(-0.3, 1.0, g1 * 0.6 + g2 * 0.4);
  float fl = sin(p.x * 2.3 + uTime * 3.7) * sin(p.y * 1.9 - uTime * 2.9);
  return vec2(1.0, -0.25) * (0.16 + 0.95 * gust) + vec2(fl, -fl) * 0.06 + vec2(0.25, -1.0) * uGust;
}
`;function Hf(){let i=xt,e=Mc("fogFalloff");i.fog_pars_vertex=`#ifdef USE_FOG
 varying float vFogDepth;
 varying vec3 vFogDir;
#endif`,i.fog_vertex=`#ifdef USE_FOG
 vFogDepth = - mvPosition.z;
 vFogDir = transpose( mat3( viewMatrix ) ) * mvPosition.xyz;
#endif`,i.fog_pars_fragment=`#ifdef USE_FOG
 uniform vec3 fogColor;
 varying float vFogDepth;
 varying vec3 vFogDir;
 uniform float fogDensity;
${Sc}
#endif`,i.fog_fragment=`
#ifdef USE_FOG
  float fogL = length( vFogDir );
  vec3 fogDirN = vFogDir / max( fogL, 1e-4 );
  float fogT = clamp( ${e} * vFogDir.y, -12.0, 12.0 );
  float fogF = abs( fogT ) < 0.001 ? 1.0 : ( 1.0 - exp( - fogT ) ) / fogT;
  float fogTau = fogDensity * exp( - ${e} * max( cameraPosition.y, 0.0 ) ) * fogL * fogF;
  float fogFactor = 1.0 - exp( - fogTau );
  gl_FragColor.rgb = mix( gl_FragColor.rgb, fogTint( fogDirN ), fogFactor );
#endif`}function py(){return`
uniform float uTime;
uniform float uEnv;
varying vec3 vDir;
${Sc}
${dy}
float hash21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float hash31(vec3 p){ p = fract(p * vec3(127.1, 311.7, 74.7)); p += dot(p, p.yzx + 19.19); return fract((p.x + p.y) * p.z); }
float vn(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x), mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * vn(p); p = p * 2.03 + vec2(17.0, 9.0); a *= 0.5; } return s; }

// a pale ringed world low in the sky, opposite the light
#define PDIR normalize(${Ui("planetDir")})
const float PRAD = 0.058;
vec4 planet(vec3 d){
  if (dot(d, PDIR) < 0.6) return vec4(0.0);
  vec3 pr = normalize(cross(vec3(0.0, 1.0, 0.0), PDIR)), pu = cross(PDIR, pr);
  vec2 q = vec2(dot(d, pr), dot(d, pu)) / PRAD;
  float r2 = dot(q, q);
  vec4 res = vec4(0.0);
  vec3 rn = normalize(vec3(0.22, 0.93, 0.30));
  float rz = -(q.x * rn.x + q.y * rn.y) / rn.z;
  float rr = length(vec3(q, rz));
  float ring = smoothstep(1.32, 1.4, rr) * smoothstep(2.35, 2.2, rr) * (0.55 + 0.45 * sin(rr * 42.0)) * (0.65 + 0.35 * sin(rr * 13.0 + 1.0));
  float pz = -10.0;
  if (r2 < 1.0) {
    pz = sqrt(1.0 - r2);
    vec3 n = vec3(q, pz);
    vec3 nw = pr * n.x + pu * n.y - PDIR * n.z;
    float lit = smoothstep(-0.12, 0.55, dot(nw, SUN));
    float bands = 0.5 + 0.5 * sin(n.y * 13.0 + sin(n.x * 3.0 + n.y * 5.0) * 1.4);
    vec3 alb = mix(vec3(0.86, 0.76, 0.62), vec3(1.0, 0.94, 0.84), bands);
    res = vec4(alb * (0.2 + lit * 1.2), (0.14 + 0.8 * lit) * smoothstep(1.0, 0.985, r2));
  }
  if (ring > 0.0 && (r2 >= 1.0 || rz > pz)) { res.rgb = mix(res.rgb, vec3(1.0, 0.92, 0.78), ring * 0.7); res.a = max(res.a, ring * 0.5); }
  res.a *= smoothstep(0.0, 0.1, d.y) * ${Mc("planet")};
  return res;
}

void main(){
  vec3 d = normalize(vDir);
  vec3 col = skyBase(d);
  float s = max(dot(d, SUN), 0.0);
  // stars, thinning toward the horizon and near the moon
  vec3 sp = d * 190.0, ip = floor(sp), fp = fract(sp) - 0.5;
  float hs = hash31(ip);
  float tw = 0.65 + 0.35 * sin(uTime * (1.0 + hs * 3.0) + hs * 80.0);
  float star = step(0.992, hs) * smoothstep(0.34, 0.0, length(fp)) * tw;
  col += vec3(0.85, 0.9, 1.0) * star * 1.7 * smoothstep(0.02, 0.3, d.y) * (1.0 - smoothstep(0.97, 0.999, s)) * (1.0 - uEnv) * uNight;
  // the moon: soft-edged disc with faint maria
  float disc = smoothstep(${On(nt.night.discCos[0])}, ${On(nt.night.discCos[1])}, s);
  vec3 mr = normalize(cross(vec3(0.0, 1.0, 0.0), SUN)), mu = cross(SUN, mr);
  vec2 mq = vec2(dot(d, mr), dot(d, mu)) * 26.0;
  float maria = 0.66 + 0.34 * fbm(mq * 2.2 + 3.0);
  col += vec3(1.0, 0.93, 0.80) * smoothstep(${On(nt.day.discCos[0])}, ${On(nt.day.discCos[1])}, s) * mix(${On(nt.day.disc)}, 4.0, uEnv) * (1.0 - uNight);
  col = mix(col, vec3(0.93, 0.96, 1.0) * maria * mix(${On(nt.night.disc)}, 1.6, uEnv), disc * uNight);
  if (uEnv < 0.5) { vec4 p = planet(d); col = mix(col, p.rgb, p.a); }
  if (d.y > 0.01) {
    // two layers of cloud, lit from the side that faces the light
    vec2 uv = d.xz / (d.y + 0.16) * 0.42 + vec2(uTime * 0.004, uTime * 0.0013);
    float den = fbm(uv * 1.1) * 0.72 + fbm(uv * 3.1 + 7.0) * 0.28;
    float cov = smoothstep(mix(${On(nt.day.cloudCover[0])}, ${On(nt.night.cloudCover[0])}, uNight), mix(${On(nt.day.cloudCover[1])}, ${On(nt.night.cloudCover[1])}, uNight), den + 0.1 * smoothstep(0.3, 0.05, d.y));
    float den2 = fbm((uv + normalize(SUN.xz) * 0.16) * 1.1) * 0.72 + fbm((uv + normalize(SUN.xz) * 0.16) * 3.1 + 7.0) * 0.28;
    float lit = clamp((den - den2) * 3.4 + 0.5, 0.0, 1.0);
    vec3 cc = mix(${Ui("cloudShade")}, ${Ui("cloudLit")}, lit);
    cc += ${Ui("glowColor")} * pow(s, 6.0) * 0.35;
    col = mix(col, cc, cov * smoothstep(0.015, 0.09, d.y) * ${Mc("cloudAlpha")});
  }
  // for lighting, the lower half of the world is water and stone in shade, not open sky
  col *= mix(1.0, 0.36, uEnv * smoothstep(0.02, -0.35, d.y));
  // Diffuse bounce from pale stone desaturates the blue sky inside the dome.
  col = mix(col, vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), uEnv * 0.28);
  gl_FragColor = vec4(col, 1.0);
}`}function Gf(i){let e={uTime:i.uTime,uEnv:{value:0},uNight:i.uNight,uSunDirection:{value:Fi}},t="varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",n=new Xt({uniforms:e,vertexShader:t,fragmentShader:py(),side:Sn,depthWrite:!1,depthTest:!1,fog:!1}),s=new gt(new It(3e3,48,24),n);s.renderOrder=-1e3,s.frustumCulled=!1,s.onBeforeRender=(u,d,m)=>{s.position.setFromMatrixPosition(m.matrixWorld),s.updateMatrixWorld()},i.scene.add(s);let r=n.clone();r.uniforms={uTime:{value:40},uEnv:{value:1},uNight:{value:0},uSunDirection:{value:new D(...nt.day.light).normalize()}};let o=new Ps;o.add(new gt(s.geometry,r));let a=new Dr(i.renderer),l=a.fromScene(o,.02,1,5e3);r.uniforms.uNight.value=1,r.uniforms.uSunDirection.value.set(...nt.night.light).normalize();let c=a.fromScene(o,.02,1,5e3);a.dispose(),r.dispose();let h=l.dispose.bind(l);l.dispose=()=>{h(),c.dispose()},i.envTarget=l,i.env=l.texture,i.envNight=c.texture,i.scene.environment=i.env;let f=()=>{i.scene.environmentIntensity=oi.lerp(nt.day.env,nt.night.env,i.uNight.value)*.48};return i.moodBindings.push(f),f(),s}function $e(i,e,t,n,s){let r=e[t],o;if(r?.isColor){let a=new _e(n),l=new _e(s);o=c=>r.copy(a).lerp(l,c)}else if(r?.isVector3){let a=new D().fromArray(n),l=new D().fromArray(s);o=c=>r.copy(a).lerp(l,c)}else o=a=>{e[t]=n+(s-n)*a};return i.moodBindings.push(o),o(i.uNight.value),e}function Ec(i,e){i.uNight.value=e;for(let t of i.moodBindings)t(e)}var be={DAIS:{x:0,z:0,r:4.7,y:.55},ARM:{x:-2.55,z:.55},GLOBE:{x:1.95,y:3.05,z:-.25,r:1.28},CROWN:{x:0,y:7.2,z:-3.2,r:1.85},ROTUNDA:{r:19,bays:18},WALK:{r0:17.3,r1:20.6,y:.6},CAT:{x:2.3,y:.78,z:9.6},CAM:{x:.5,y:1.75,z:15.9},DOCK:{x:-68,y:3.2,z:-150},FALLS:{x:40,z:-78},SHIP:{x:195,y:185,z:-1100}},ea=[[be.CAT.x,be.CAT.z,.92,be.CAT.y],[.6,8.3,.8,.2],[-1.6,10.4,.7,.2],[3.9,12.1,.75,.2],[-3.4,7.2,.6,.2]];function ta(i,e){for(let[n,s,r,o]of ea)if(Math.hypot(i-n,e-s)<r)return o;let t=Math.hypot(i-be.DAIS.x,e-be.DAIS.z);return t<be.DAIS.r?be.DAIS.y:t<be.DAIS.r+1.3?.2:t>be.WALK.r0&&t<be.WALK.r1?be.WALK.y:0}var na=new D;function ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),h=1-na.angleTo(i)/l;return Math.sign(na[t])===1?h*c:a/(o+a)+c+c*(1-h)}var wc=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,m=f.length/6,v=new D,p=.5/o;for(let g=0,x=0;g<f.length;g+=3,x+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[g+0]=h.x*Math.sign(l.x)+c.x*r,f[g+1]=h.y*Math.sign(l.y)+c.y*r,f[g+2]=h.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/m)){case 0:v.set(1,0,0),d[x+0]=ai(v,c,"z","y",r,n),d[x+1]=1-ai(v,c,"y","z",r,t);break;case 1:v.set(-1,0,0),d[x+0]=1-ai(v,c,"z","y",r,n),d[x+1]=1-ai(v,c,"y","z",r,t);break;case 2:v.set(0,1,0),d[x+0]=1-ai(v,c,"x","z",r,e),d[x+1]=ai(v,c,"z","x",r,n);break;case 3:v.set(0,-1,0),d[x+0]=1-ai(v,c,"x","z",r,e),d[x+1]=1-ai(v,c,"z","x",r,n);break;case 4:v.set(0,0,1),d[x+0]=1-ai(v,c,"x","y",r,e),d[x+1]=1-ai(v,c,"y","x",r,t);break;case 5:v.set(0,0,-1),d[x+0]=ai(v,c,"x","y",r,e),d[x+1]=1-ai(v,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Bn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new lt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],u=0,d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let u=0;u<i.length;++u){let d=i[u].index;for(let m=0;m<d.count;++m)f.push(d.getX(m)+h);h+=i[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=kf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let m=kf(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function kf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new bt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let u=0,d=h.count;u<d;u++)for(let m=0;m<t;m++){let v=h.getComponent(u,m);a.setComponent(u+f,m,v)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function my(){let e=new Uint8Array(262144),t=(r,o)=>{let a=Math.imul(r+619,374761393)^Math.imul(o+227,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967295},n=(r,o,a)=>{let l=r*a,c=o*a,h=Math.floor(l),f=Math.floor(c),u=l-h,d=c-f,m=u*u*(3-2*u),v=d*d*(3-2*d),p=t(h%a,f%a),g=t((h+1)%a,f%a),x=t(h%a,(f+1)%a),M=t((h+1)%a,(f+1)%a);return oi.lerp(oi.lerp(p,g,m),oi.lerp(x,M,m),v)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,l=r/256,c=(r*256+o)*4,h=n(a,l,4),f=n(a,l,24),u=n(a,l,64),d=t(o,r);e[c]=Math.round((.16*h+.44*f+.3*u+.1*d)*255),e[c+1]=Math.round((.62*h+.28*f+.1*u)*255),e[c+2]=Math.round((.8*h+.2*n(a,l,12))*255),e[c+3]=255}let s=new Ds(e,256,256,Qn);return s.wrapS=s.wrapT=qi,s.magFilter=Mn,s.minFilter=Mi,s.generateMipmaps=!0,s.needsUpdate=!0,s}function ia(i,{roughness:e=.36,scale:t=.22,flute:n=!1,veinStrength:s=1}={}){var l;let r=i.tex.marble;r.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy());let o=(l=i.tex).stoneMineral??(l.stoneMineral=my());o.anisotropy=Math.min(4,i.renderer.capabilities.getMaxAnisotropy());let a=new Lt({color:16777215,roughness:e,metalness:0,envMap:i.env,envMapIntensity:.35*i.mood.env,...n?{bumpMap:i.tex.flute,bumpScale:.055}:{}});return a.onBeforeCompile=c=>{c.uniforms.uStoneMap={value:r},c.uniforms.uStoneMineral={value:o},c.uniforms.uStoneScale={value:t},c.uniforms.uStoneVeinStrength={value:s},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vStonePosition; varying vec3 vStoneNormal;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
vStoneNormal=inverseTransformDirection(transformedNormal,viewMatrix);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec4 stoneWorld=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          stoneWorld=instanceMatrix*stoneWorld;
        #endif
        vStonePosition=(modelMatrix*stoneWorld).xyz;`),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uStoneMap; uniform sampler2D uStoneMineral;
        uniform float uStoneScale; uniform float uStoneVeinStrength;
        varying vec3 vStonePosition; varying vec3 vStoneNormal;
        vec3 stoneBump(vec3 p,vec3 n,vec2 gradient,float face){
          vec3 dx=dFdx(p),dy=dFdy(p),a=cross(dy,n),b=cross(n,dx);
          float det=dot(dx,a)*face;
          // A triangle seen edge-on or smaller than a pixel has no usable derivatives; normalizing the zero
          // vector there gives an invalid pixel, which the bloom pass then spreads over the whole frame.
          vec3 bumped=abs(det)*n-sign(det)*(gradient.x*a+gradient.y*b);
          float len=length(bumped);
          return len>1e-12?bumped/len:n;
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 stoneP=vStonePosition*uStoneScale;
        vec3 stoneWeights=pow(abs(normalize(vStoneNormal)),vec3(8.0));
        stoneWeights/=max(dot(stoneWeights,vec3(1.0)),0.0001);
        vec3 stoneColor=texture2D(uStoneMap,stoneP.yz+vec2(0.17,0.41)).rgb*stoneWeights.x
          +texture2D(uStoneMap,stoneP.xz+vec2(0.43,0.07)).rgb*stoneWeights.y
          +texture2D(uStoneMap,stoneP.xy+vec2(0.73,0.28)).rgb*stoneWeights.z;
        float stoneLuma=dot(stoneColor,vec3(0.2126,0.7152,0.0722));
        // Veins keep their established soft contrast; grain changes the surface,
        // rather than adding more dark lines to the architecture.
        stoneColor=mix(vec3(0.82,0.815,0.79),stoneColor,uStoneVeinStrength);
        vec3 mineralP=vStonePosition*1.45;
        vec3 mineral=texture2D(uStoneMineral,mineralP.yz+vec2(0.29,0.47)).rgb*stoneWeights.x
          +texture2D(uStoneMineral,mineralP.xz+vec2(0.61,0.13)).rgb*stoneWeights.y
          +texture2D(uStoneMineral,mineralP.xy+vec2(0.07,0.79)).rgb*stoneWeights.z;
        float mineralFootprint=max(length(dFdx(mineralP)),length(dFdy(mineralP)));
        float mineralDetail=1.0-smoothstep(0.018,0.085,mineralFootprint);
        stoneColor*=0.965+(mineral.b-0.5)*0.035;
        diffuseColor.rgb*=stoneColor;
        float stoneRelief=stoneLuma*0.0014+(mineral.r-0.5)*0.0012*mineralDetail;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        // Mineral-rich veins take a slightly softer polish than the white calcite.
        roughnessFactor=clamp(roughnessFactor+(1.0-stoneLuma)*0.11
          +(mineral.g-0.5)*0.13+(mineral.r-0.5)*0.035*mineralDetail,0.28,0.78);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=stoneBump(-vViewPosition,normal,vec2(dFdx(stoneRelief),dFdy(stoneRelief)),faceDirection);`)},a.customProgramCacheKey=()=>`architectural-stone-mineral-v3-${n?"fluted":"plain"}`,a}var yt=(i,e,t,n=.12)=>new wc(i,e,t,3,Math.min(n,i/2.01,e/2.01,t/2.01)),Et=(i,e,t,n=24,s=!1)=>new $n(i,e,t,n,1,s),$=(i,e,t=0,n=0,s=0)=>{let r=new gt(i,e);return r.position.set(t,n,s),r},Bt=(i=0,e=0,t=0,...n)=>{let s=new ut;return s.position.set(i,e,t),n.forEach(r=>r&&s.add(r)),s},Jt=(i,e)=>new _e(i).multiplyScalar(e),en=(i,e=48,t=0,n=Math.PI*2)=>new Ns(i.map(([s,r])=>new le(s,r)),e,t,n),kn=(i,e=!0,t=!0)=>(i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)}),i);function gy(i){for(let e of Object.values(i.attributes)){let t=e.itemSize,n=e.array;for(let s=0;s+2<e.count;s+=3)for(let r=0;r<t;r++){let o=(s+1)*t+r,a=(s+2)*t+r,l=n[o];n[o]=n[a],n[a]=l}}}function Gt(i){i.updateMatrixWorld(!0);let e=new Qe().copy(i.matrixWorld).invert(),t=new Qe,n=new Map,s=[],r=o=>{for(let a of o.children)a.userData.moving||(a.isMesh&&!a.isInstancedMesh&&!a.userData.keep?s.push(a):r(a))};r(i);for(let o of s){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();t.multiplyMatrices(e,o.matrixWorld),a.applyMatrix4(t),t.determinant()<0&&gy(a);let l=[o.material.uuid,o.castShadow,o.receiveShadow,o.renderOrder,o.layers.mask].join("|");n.has(l)||n.set(l,{list:[],o}),n.get(l).list.push(a)}for(let o of s)o.parent.remove(o);for(let{list:o,o:a}of n.values()){let l=Object.keys(o[0].attributes).filter(h=>o.every(f=>f.attributes[h]));for(let h of o)for(let f of Object.keys(h.attributes))l.includes(f)||h.deleteAttribute(f);let c=new gt(o.length>1?Bn(o,!1):o[0],a.material);c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.renderOrder=a.renderOrder,c.layers.mask=a.layers.mask,c.frustumCulled=!1,i.add(c)}return i}function Vf(i){let e=a=>new Lt(a),t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy()),n=(a,l,c)=>{let h=a.clone();return h.repeat.set(l,c),h.anisotropy=t,h.needsUpdate=!0,h},s=i.env,r=i.mood.env,o={marble:ia(i,{roughness:.34,scale:.22}),marbleWall:ia(i,{roughness:.46,scale:.23,veinStrength:.58}),marbleCornice:ia(i,{roughness:.34,scale:.22,veinStrength:.58}),marbleFlute:ia(i,{roughness:.4,scale:.24,flute:!0}),gold:e({color:14464094,roughness:.28,metalness:1,envMap:s,envMapIntensity:1.15*r}),goldSoft:e({color:13214042,roughness:.43,metalness:1,envMap:s,envMapIntensity:1.05*r}),shell:new Ao({color:15329247,roughness:.36,metalness:.05,clearcoat:.22,clearcoatRoughness:.3,envMap:s,envMapIntensity:.5*r}),seam:e({color:2828848,roughness:.45,metalness:.7,envMap:s,envMapIntensity:.8*r}),glass:e({color:15004159,roughness:.03,metalness:.85,transparent:!0,opacity:.1,envMap:s,envMapIntensity:1.2*r,side:Nt,depthWrite:!1}),hull:e({color:16052455,roughness:.34,metalness:.4,map:i.tex.panel,envMap:s,envMapIntensity:.7*r}),hullBig:e({color:15723231,roughness:.38,metalness:.45,map:n(i.tex.panel,3,2),envMap:s,envMapIntensity:.7*r}),white:e({color:16184300,roughness:.32,metalness:.2,envMap:s,envMapIntensity:.6*r}),dark:e({color:3813929,roughness:.45,metalness:.8}),steel:e({color:11967074,roughness:.4,metalness:.9}),canopy:e({color:1053724,roughness:.06,metalness:.95,envMap:s,envMapIntensity:2*r}),glowWarm:new Ht({color:Jt(16763e3,5)}),glowGold:new Ht({color:Jt(16767370,3.2)}),glowRed:new Ht({color:Jt(16734784,5)}),engine:new Ht({color:Jt(16773327,6)})};for(let[a,l]of Object.entries({marble:.35,marbleWall:.35,marbleCornice:.35,marbleFlute:.35,gold:1.15,goldSoft:1.05,shell:.5,seam:.8,glass:1.2,hull:.7,hullBig:.7,white:.6,canopy:2}))$e(i,o[a],"envMapIntensity",l*nt.day.env,l*nt.night.env);for(let[a,l,c]of[["marble",.34,.52],["marbleWall",.46,.61],["marbleCornice",.34,.52],["marbleFlute",.4,.58],["glass",.03,.24]])$e(i,o[a],"roughness",l,c);return o.yellow=o.gold,o.blue=o.goldSoft,o.concrete=o.marble,o.glowBlue=o.glowGold,o.glowYellow=o.glowGold,o}function Zt(i,e,t,n=3){let s=new Is(new os({map:i.tex.glow,color:Jt(e,n),blending:bn,depthWrite:!1,fog:!1,transparent:!0}));return s.scale.setScalar(t),s.userData.base=Jt(e,n),s.renderOrder=6,s}var sn=(i,e)=>i.material.color.copy(i.userData.base).multiplyScalar(e);var sa=class i extends gt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new _e(t.color):new _e(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Ln,f=new D,u=new D,d=new D,m=new Qe,v=new D(0,0,-1),p=new Ot,g=new D,x=new D,M=new Ot,y=new Qe,b=new jt(r,o,{samples:c,type:an}),E=new Xt({name:l.name!==void 0?l.name:"unspecified",uniforms:Fn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=b.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(_,S,L){let I=this.getReflectionCamera(L);if(u.setFromMatrixPosition(n.matrixWorld),d.setFromMatrixPosition(L.matrixWorld),m.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),g.subVectors(u,d),g.dot(f)>0===!0&&this.forceUpdate===!1)return;g.reflect(f).negate(),g.add(u),m.extractRotation(L.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(d),x.subVectors(u,v),x.reflect(f).negate(),x.add(u),I.position.copy(g),I.up.set(0,1,0),I.up.applyMatrix4(m),I.up.reflect(f),I.lookAt(x),I.far=L.far,I.updateMatrixWorld(),I.projectionMatrix.copy(L.projectionMatrix),I.projectionMatrix.elements[8]*=-1,I.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(I.projectionMatrix),y.multiply(I.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,u),h.applyMatrix4(I.matrixWorldInverse),p.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=I.projectionMatrix;I.isOrthographicCamera?(M.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],M.z=-L.far,M.w=1):(M.x=(Math.sign(p.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(p.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14]),p.multiplyScalar(2/p.dot(M)),C.elements[2]=p.x,C.elements[6]=p.y,I.isOrthographicCamera?(C.elements[10]=p.z-a,C.elements[14]=p.w-1):(C.elements[10]=p.z+1-a,C.elements[14]=p.w),n.visible=!1;let R=_.getRenderTarget(),w=_.xr.enabled,N=_.shadowMap.autoUpdate;_.xr.enabled=!1,_.shadowMap.autoUpdate=!1,_.setRenderTarget(b),_.state.buffers.depth.setMask(!0),_.autoClear===!1&&_.clear(),_.render(S,I),_.xr.enabled=w,_.shadowMap.autoUpdate=N,_.setRenderTarget(R);let B=L.viewport;B!==void 0&&_.state.viewport(B),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),n.material.dispose()},this.getReflectionCamera=function(_){let S=this._reflectionCameras.get(_);return S===void 0&&(S=_.clone(),this._reflectionCameras.set(_,S)),S}}};sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Tc=i=>`vec3(${i.map(e=>e.toFixed(4)).join(", ")})`;function Wf(i){let e=new Ot(0,0,-100,0),t={name:"PoolWater",uniforms:Fn.merge([Ne.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uGust:{value:0},uImpact:{value:e}}]),vertexShader:`
      uniform mat4 textureMatrix;
      varying vec4 vUv; varying vec3 vWp;
      #include <common>
      #include <fog_pars_vertex>
      void main(){
        vUv = textureMatrix * vec4(position, 1.0);
        vec4 wp = modelMatrix * vec4(position, 1.0); vWp = wp.xyz;
        vec4 mvPosition = viewMatrix * wp;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform sampler2D tDiffuse; uniform float uTime; uniform float uGust; uniform vec4 uImpact;
      varying vec4 vUv; varying vec3 vWp;
      #include <common>
      #include <fog_pars_fragment>
      vec2 wave(vec2 p, vec2 k, float a, float w){ return a * k * cos(dot(p, k) + w * uTime); }
      void main(){
        vec2 p = vWp.xz;
        float dist = length(cameraPosition - vWp);
        vec2 q = p + 1.3 * vec2(sin(p.y * 0.21 + uTime * 0.23), cos(p.x * 0.17 - uTime * 0.19));
        float f1 = 1.0 / (1.0 + dist * 0.02), f2 = 1.0 / (1.0 + dist * dist * 0.004);
        vec2 g = (wave(q, vec2(0.9, 0.45), 0.020, 0.7) + wave(q, vec2(-0.6, 1.1), 0.017, 0.9) + wave(q, vec2(1.6, -0.8), 0.012, 1.2)) * f1
               + (wave(q, vec2(3.4, 2.1), 0.0035, 1.9) + wave(q, vec2(-4.6, 3.3), 0.0025, 2.4) + wave(q, vec2(2.2, -6.1), 0.0018, 2.9)) * f2 * (1.0 + uGust * 0.65);
        // The pressure wave from a low pass travels out across the pool, then settles.
        vec2 radial = p - uImpact.xy; float radius = length(radial), age = max(0.0, uTime - uImpact.z);
        float front = exp(-pow((radius - age * 10.0) / 2.8, 2.0)) * exp(-age * 0.5) * uImpact.w;
        g += radial / max(radius, 0.01) * sin(radius * 3.0 - age * 24.0) * front * 0.045 * f1;
        vec3 N = normalize(vec3(-g.x, 1.0, -g.y));
        vec3 V = normalize(cameraPosition - vWp);
        float fres = 0.02 + 0.98 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
        vec4 uv = vUv; uv.xy += N.xz * 0.28 * uv.w;                     // preserve detail within the moving reflection
        uv.xy = clamp(uv.xy, vec2(0.002) * uv.w, vec2(0.998) * uv.w);
        vec3 refl = texture2DProj(tDiffuse, uv).rgb;
        vec3 shallow = mix(${Tc(nt.day.waterShallow)}, ${Tc(nt.night.waterShallow)}, uNight);
        vec3 deep = mix(${Tc(nt.day.waterDeep)}, ${Tc(nt.night.waterDeep)}, uNight);
        vec3 body = mix(shallow, deep, smoothstep(0.15, 0.75, 1.0 - V.y));
        vec3 col = mix(body, refl, fres);
        vec3 N2 = normalize(vec3(-g.x * 3.0, 1.0, -g.y * 3.0));         // livelier normal for sparkle
        vec3 R = reflect(-V, N2);
        float highlight = max(dot(R, SUN), 0.0);
        float gloss = 550.0 / (1.0 + 900.0 * fwidth(highlight));         // filter subpixel glints instead of flickering
        col += fogTint(SUN) * pow(highlight, gloss) * 1.8;
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }`},n=i.renderer.getDrawingBufferSize(new le),s=i.Q.mirror,r=[n.x,n.y,1],o=new sa(new un(7e3,7e3),{textureWidth:Math.max(256,Math.round(n.x*s)),textureHeight:Math.max(256,Math.round(n.y*s)),clipBias:.02,shader:t,multisample:0});o.rotation.x=-Math.PI/2,o.material.fog=!0,o.material.uniforms.uTime=i.uTime,o.material.uniforms.uGust=i.uGust,bc(o.material,i),o.material.uniforms.uImpact.value=e,o.frustumCulled=!1,i.scene.add(o),o.getReflectionCamera(i.camera).layers.set(0);let a=(l,c,h)=>{r=[l,c,h],o.getRenderTarget().setSize(Math.max(256,Math.round(l*h*s)),Math.max(256,Math.round(c*h*s)))};return i.onResize.push(a),o.userData.setScale=l=>{s=l,a(...r)},o.userData.scale=()=>s,i.updaters.push(l=>{i.flyby?.near>.55&&l-e.z>15&&e.set(i.flyby.pos.x,i.flyby.pos.z,l,i.flyby.near)}),o}var et=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ot=(i,e,t)=>i+(e-i)*t,Re=(i,e,t)=>{let n=et((t-i)/(e-i));return n*n*(3-2*n)},li=i=>(i=et(i),i*i*i*(i*(6*i-15)+10)),qe=Math.PI*2;function ci(i=7){let e=i;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Nr=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function mu(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Nr(t,n),c=Nr(t+1,n),h=Nr(t,n+1),f=Nr(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+f)*o*a}function gs(i,e,t=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<t;a++)r+=n*mu(i*s,e*s),o+=n,n*=.5,s*=2.03;return r/o}function Xf(i,e,t=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<t;a++){let l=1-Math.abs(mu(i*s,e*s)*2-1);r+=n*l*l,o+=n,n*=.5,s*=2.07}return r/o}var ct=(i,e=0)=>mu(i,e*13.7+.5)*2-1,wt=class{constructor(e=0,t=40,n=.8){this.x=e,this.v=0,this.k=t,this.c=2*Math.sqrt(t)*n}step(e,t){let n=Math.max(1,Math.ceil(t*120)),s=t/n;for(let r=0;r<n;r++)this.v+=(this.k*(e-this.x)-this.c*this.v)*s,this.x+=this.v*s;return this.x}},Ac=class{constructor(e=new D,t=40,n=.8){this.x=e.clone(),this.v=new D,this.k=t,this.c=2*Math.sqrt(t)*n}step(e,t){let n=Math.max(1,Math.ceil(t*120)),s=t/n;for(let r=0;r<n;r++)this.v.x+=(this.k*(e.x-this.x.x)-this.c*this.v.x)*s,this.v.y+=(this.k*(e.y-this.x.y)-this.c*this.v.y)*s,this.v.z+=(this.k*(e.z-this.x.z)-this.c*this.v.z)*s,this.x.addScaledVector(this.v,s);return this.x}};function Ur(i,e,t,n=0){let s=Math.sin(i*.11+e*.045-t*1.25),r=Math.sin(-i*.04+e*.13-t*.8+1.7),o=Re(-.3,1,s*.6+r*.4),a=Math.sin(i*2.3+t*3.7)*Math.sin(e*1.9-t*2.9),l=.16+.95*o;return[l+a*.06+.25*n,-.25*l-a*.06-n]}var Ei=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},bi=(i,e=!1)=>{let t=new si(i);return t.colorSpace=rn,t.anisotropy=4,e&&(t.wrapS=t.wrapT=qi),t};function qf(){let i=Ei(128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.75)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),bi(i)}function Yf(i=256,e=8){let t=Ei(i),n=t.getContext("2d"),s=n.createImageData(i,i),r=(o,a,l)=>{let c=Math.floor(o),h=Math.floor(a),f=o-c,u=a-h,d=f*f*(3-2*f),m=u*u*(3-2*u),v=(y,b)=>Nr((y%l+l)%l,(b%l+l)%l),p=v(c,h),g=v(c+1,h),x=v(c,h+1),M=v(c+1,h+1);return p+(g-p)*d+(x-p)*m+(p-g-x+M)*d*m};for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=0,c=.5,h=1;for(let d=0;d<4;d++)l+=c*r(a/i*e*h,o/i*e*h,e*h),c*=.5,h*=2;let f=Math.floor(et(.42+l*.68)*255),u=(o*i+a)*4;s.data[u]=s.data[u+1]=s.data[u+2]=f,s.data[u+3]=255}return n.putImageData(s,0,0),bi(t,!0)}function Zf(i,e=[242,238,229]){let n=Ei(512),s=n.getContext("2d");s.fillStyle=`rgb(${e})`,s.fillRect(0,0,512,512);for(let r=0;r<170;r++){let o=(1+Math.floor(i()*5))*16,a=(1+Math.floor(i()*3))*16,l=Math.floor(i()*32)*16,c=Math.floor(i()*32)*16,h=Math.floor((i()-.5)*26);s.fillStyle=`rgb(${e.map(f=>et(f+h,0,255))})`,s.fillRect(l,c,o,a),s.strokeStyle="rgba(60,50,36,0.2)",s.lineWidth=1,s.strokeRect(l+.5,c+.5,o,a)}for(let r=0;r<7;r++){let o=Math.floor(i()*30)*16,a=Math.floor(i()*30)*16;s.fillStyle=r%3===0?"rgba(214,170,76,0.9)":r%3===1?"rgba(176,146,84,0.85)":"rgba(60,54,48,0.8)",s.fillRect(o,a,r%2?64:16,r%2?6:48)}for(let r=0;r<40;r++)s.fillStyle="rgba(25,28,40,0.55)",s.fillRect(Math.floor(i()*64)*8,Math.floor(i()*64)*8,6,2);return bi(n,!0)}function $f(i){let n=Ei(512,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,512,256);for(let r=10;r<256;r+=14){let o=i();if(!(o<.35))for(let a=4;a<512;a+=7){if(i()>o*.75)continue;let l=i()<.75,c=.45+i()*.55;s.fillStyle=l?`rgba(255,222,170,${c})`:`rgba(170,215,255,${c})`,s.fillRect(a,r,4,3)}}return bi(n,!0)}function Jf(i){let t=Ei(256),n=t.getContext("2d");for(let r=0;r<150;r++){let o=i()*qe,a=Math.sqrt(i())*112,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a,h=Math.floor(120+i()*135);n.save(),n.translate(l,c),n.rotate(i()*qe),n.fillStyle=`rgb(${h},${h},${h})`,n.beginPath(),n.ellipse(0,0,9+i()*9,4+i()*4,0,0,qe),n.fill(),n.restore()}let s=bi(t);return s.generateMipmaps=!0,s}var ra,xy;function Kf(i){return ra?.width===1024?Promise.resolve(!0):xy??(xy=(async()=>{let e;try{let t=new Image;if(t.decoding="async",t.src=i||new URL("../img/world-marble.webp",import.meta.url).href,await Promise.race([t.decode(),new Promise((s,r)=>{e=setTimeout(()=>r(new Error("Texture preload timed out")),1500)})]),t.naturalWidth!==1024||t.naturalHeight!==1024)return!1;let n=Ei(1024);return n.getContext("2d").drawImage(t,0,0),ra=n,!0}catch{return!1}finally{clearTimeout(e)}})())}function gu(i=512){if(i=Math.max(1024,i),ra?.width===i)return bi(ra,!0);let e=Ei(i),t=e.getContext("2d"),n=t.createImageData(i,i),s=new Map,r=(o,a,l)=>{if(!s.has(l)){let y=new Float32Array(l*l);for(let b=0;b<l;b++)for(let E=0;E<l;E++)y[b*l+E]=Nr(E+19.7,b+43.2);s.set(l,y)}let c=s.get(l),h=Math.floor(o),f=Math.floor(a),u=o-h,d=a-f,m=(h%l+l)%l,v=(f%l+l)%l,p=(m+1)%l,g=(v+1)%l,x=u*u*(3-2*u),M=d*d*(3-2*d);return ot(ot(c[v*l+m],c[v*l+p],x),ot(c[g*l+m],c[g*l+p],x),M)};for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=a/i,c=o/i,h=(r(l*3,c*3,3)-.5)*2.8,f=(r(l*3+.73,c*3+1.37,3)-.5)*2.8,u=l*6+c*6+h+(r(l*24,c*24,24)-.5)*.28,d=c*6+f+(r(l*24+2.7,c*24+5.1,24)-.5)*.28,m=r(u,d,6)*.52+r(u*2+.4,d*2+.8,12)*.24+r(u*4,d*4,24)*.14+r(u*8,d*8,48)*.07+r(u*16,d*16,96)*.03,v=Math.abs(m-.49),p=.26+.74*Re(.22,.72,r(l*3+1.1,c*3+.3,3)),g=(1-Re(.003,.022,v))*p*(.5+r(l*39,c*39,39)*.5),x=(1-Re(.025,.18,v))*p,M=r(u*2.5+.3,d*2.5+.7,15)*.65+r(u*5,d*5,30)*.23+r(u*10,d*10,60)*.12,y=(1-Re(.003,.012,Math.abs(M-.52)))*Re(.38,.58,m)*(1-Re(.1,.22,v)),b=r(l*3+1.9,c*3+.2,3)*.45+r(u*2,d*2,12)*.32+r(u*6,d*6,36)*.15+r(u*12,d*12,72)*.08,E=Re(.63,.82,r(l*4+1.3,c*4+.9,4))*(g*.35+y*.15),_=.7+r(u*20,d*20,120)*.3,S=((a*374761393+o*668265263>>>9)%17-8)*.13,L=(o*i+a)*4,I=250-b*24-x*28-g*119*_-y*18+S,A=249-b*25-x*28-g*112*_-y*16+S,C=245-b*25-x*26-g*99*_-y*12+S;n.data[L]=ot(I,164,E),n.data[L+1]=ot(A,132,E),n.data[L+2]=ot(C,78,E),n.data[L+3]=255}return t.putImageData(n,0,0),ra=e,bi(e,!0)}function Qf(i=22){let t=Ei(512,8),n=t.getContext("2d"),s=n.createImageData(512,8);for(let o=0;o<512;o++){let a=Math.pow(Math.abs(Math.sin(o/512*Math.PI*i)),.6)*255;for(let l=0;l<8;l++){let c=(l*512+o)*4;s.data[c]=s.data[c+1]=s.data[c+2]=a,s.data[c+3]=255}}n.putImageData(s,0,0);let r=bi(t,!0);return r.colorSpace=jn,r}function jf(){let e=Ei(256),t=e.getContext("2d");t.translate(256/2,256/2);let n=t.createRadialGradient(0,0,8,0,0,124);n.addColorStop(0,"#9dc56a"),n.addColorStop(.7,"#5f9a48"),n.addColorStop(1,"#3f7a3c"),t.fillStyle=n,t.beginPath(),t.moveTo(0,0),t.arc(0,0,122,.16,Math.PI*2-.16),t.closePath(),t.fill(),t.strokeStyle="rgba(210,235,170,0.55)",t.lineWidth=2;for(let r=0;r<14;r++){let o=.3+r/14*(Math.PI*2-.6);t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(o)*116,Math.sin(o)*116),t.stroke()}return bi(e)}function ep(i){let n=Ei(1024,512),s=n.getContext("2d");s.drawImage(gu(1024).image,0,0,1024,512),s.fillStyle="rgba(255, 253, 247, 0.48)",s.fillRect(0,0,1024,512);for(let l=0;l<26;l++){s.strokeStyle=`rgba(${150+i()*40}, ${140+i()*30}, ${120+i()*30}, ${.02+i()*.035})`,s.lineWidth=1+i()*5;let c=i()*1024,h=i()*512;s.beginPath(),s.moveTo(c,h);for(let f=0;f<5;f++)c+=(i()-.5)*320,h+=(i()-.5)*120,s.lineTo(c,h);s.stroke()}let r=l=>`rgba(170, 122, 34, ${l})`;s.lineCap="round";for(let l=0;l<=12;l++)s.strokeStyle=r(l%3?.28:.55),s.lineWidth=l%3?1.2:2,s.beginPath(),s.moveTo(l/12*1024,22),s.lineTo(l/12*1024,490),s.stroke();for(let l=1;l<6;l++)s.strokeStyle=r(l===3?.7:.3),s.lineWidth=l===3?2.6:1.2,s.beginPath(),s.moveTo(0,l/6*512),s.lineTo(1024,l/6*512),s.stroke();s.strokeStyle=r(.6),s.lineWidth=2,s.setLineDash([10,7]),s.beginPath();for(let l=0;l<=1024;l+=8){let c=256-Math.sin(l/1024*qe)*512*.13;l?s.lineTo(l,c):s.moveTo(l,c)}s.stroke(),s.setLineDash([]);let o=(l,c,h)=>{s.fillStyle=r(.85),s.beginPath();for(let f=0;f<8;f++){let u=f/8*qe,d=f%2?h*.38:h;s.lineTo(l+Math.cos(u)*d,c+Math.sin(u)*d)}s.closePath(),s.fill()};for(let l=0;l<46;l++){let c=i()*1024,h=50+i()*412,f=3+Math.floor(i()*4),u=[];for(let d=0;d<f;d++)u.push([c,h]),c+=(i()-.3)*70,h+=(i()-.5)*54;s.strokeStyle=r(.5),s.lineWidth=1.3,s.beginPath(),u.forEach(([d,m],v)=>v?s.lineTo(d,m):s.moveTo(d,m)),s.stroke(),u.forEach(([d,m])=>o(d,m,3+i()*4))}for(let l=0;l<260;l++)s.fillStyle=r(.3+i()*.5),s.beginPath(),s.arc(i()*1024,20+i()*472,.7+i()*1.3,0,qe),s.fill();let a=bi(n);return a.wrapS=qi,a.anisotropy=8,a}function tp(){let e=Ei(128),t=e.getContext("2d");t.translate(128/2,128/2);let n=t.createRadialGradient(0,0,0,0,0,60);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.beginPath();for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=s%2?9:62;t.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return t.closePath(),t.fill(),t.beginPath(),t.arc(0,0,16,0,Math.PI*2),t.fill(),bi(e)}function hi(i,e=20,t=4){let n=(v,p,g,x,M)=>.5*(2*p+(-v+g)*M+(2*v-5*p+4*g-x)*M*M+(-v+3*p-3*g+x)*M*M*M),s=(v,p,g)=>{let x=i[et(v,0,i.length-1)];return x[p]===void 0?g:x[p]},r=[];for(let v=0;v<i.length-1;v++)for(let p=0;p<t;p++){let g=p/t,x=(M,y)=>n(s(v-1,M,y),s(v,M,y),s(v+1,M,y),s(v+2,M,y),g);r.push({z:ot(i[v].z,i[v+1].z,g),w:Math.max(.001,x("w",1)),h:Math.max(.001,x("h",1)),y:x("y",0),e:x("e",2.4),belly:x("belly",1)})}let o=i[i.length-1];r.push({z:o.z,w:Math.max(.001,o.w),h:Math.max(.001,o.h),y:o.y||0,e:o.e||2.4,belly:o.belly||1});let a=r.length,l=[],c=[],h=[];for(let v=0;v<a;v++){let p=r[v];for(let g=0;g<=e;g++){let x=-Math.PI/2+g/e*qe,M=Math.cos(x),y=Math.sin(x),b=2/p.e,E=p.w*Math.sign(M)*Math.pow(Math.abs(M),b),_=p.h*Math.sign(y)*Math.pow(Math.abs(y),b);y<0&&(_*=p.belly),l.push(E,p.y+_,p.z),c.push(v/(a-1),g/e)}}for(let v=0;v<a-1;v++)for(let p=0;p<e;p++){let g=v*(e+1)+p,x=g+1,M=g+e+1,y=M+1;h.push(g,x,M,x,y,M)}let f=new lt;f.setAttribute("position",new Pe(l,3)),f.setAttribute("uv",new Pe(c,2)),f.setIndex(h),f.computeVertexNormals();let u=Math.floor(a/2)*(e+1)+Math.floor(e/4),d=f.attributes.normal,m=f.attributes.position;if(d.getX(u)*m.getX(u)+d.getY(u)*(m.getY(u)-r[Math.floor(a/2)].y)<0){for(let v=0;v<h.length;v+=3){let p=h[v+1];h[v+1]=h[v+2],h[v+2]=p}f.setIndex(h),f.computeVertexNormals()}for(let v=0;v<a;v++){let p=v*(e+1),g=p+e,x=d.getX(p)+d.getX(g),M=d.getY(p)+d.getY(g),y=d.getZ(p)+d.getZ(g),b=Math.hypot(x,M,y)||1;d.setXYZ(p,x/b,M/b,y/b),d.setXYZ(g,x/b,M/b,y/b)}return f}function Vn(i,e=.14,t=.04){let n=new Hn;i.forEach(([r,o],a)=>a?n.lineTo(r,o):n.moveTo(r,o)),n.closePath();let s=new _i(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:2,steps:1});return s.translate(0,0,-e/2),s.rotateX(Math.PI/2),s}var oa=class{constructor(e,t,n,s){this.n=e,this.width=t,this.color=n,this.pts=[],this.pos=new Float32Array(e*2*3),this.col=new Float32Array(e*2*3);let r=[];for(let a=0;a<e-1;a++){let l=a*2;r.push(l,l+1,l+2,l+1,l+3,l+2)}let o=new lt;o.setAttribute("position",new bt(this.pos,3)),o.setAttribute("color",new bt(this.col,3)),o.setIndex(r),this.mesh=new gt(o,new Ht({vertexColors:!0,blending:bn,depthWrite:!1,side:Nt,transparent:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,s.add(this.mesh),this._d=new D,this._s=new D,this._c=new D}reset(){this.pts.length=0}push(e){this.pts.unshift(e.clone()),this.pts.length>this.n&&this.pts.pop()}update(e,t=1){let{pts:n,n:s,pos:r,col:o,color:a}=this,l=n.length;for(let c=0;c<s;c++){let h=Math.min(c,l-1);if(l<2){r.fill(0,c*6,c*6+6),o.fill(0,c*6,c*6+6);continue}let f=n[h],u=n[Math.max(h-1,0)],d=n[Math.min(h+1,l-1)];this._d.subVectors(d,u),this._c.subVectors(e,f),this._s.crossVectors(this._d,this._c).normalize().multiplyScalar(this.width*(.35+.65*(1-c/s))),r[c*6]=f.x+this._s.x,r[c*6+1]=f.y+this._s.y,r[c*6+2]=f.z+this._s.z,r[c*6+3]=f.x-this._s.x,r[c*6+4]=f.y-this._s.y,r[c*6+5]=f.z-this._s.z;let m=c>=l?0:Math.pow(1-c/s,2.2)*t;for(let v=0;v<2;v++)o[c*6+v*3]=a.r*m,o[c*6+v*3+1]=a.g*m,o[c*6+v*3+2]=a.b*m}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0}};function vy(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=ci(1907),n=(r,o,a,l,c)=>{e.save(),e.translate(r,o),e.rotate(a);let h=["#d8ddc0","#c7d0ad","#e1e0c0","#cdd7b7"][Math.floor(t()*4)],f=e.createLinearGradient(l*.2,-c,l*.55,c);f.addColorStop(0,"#939e84"),f.addColorStop(.43,h),f.addColorStop(1,"#a3b08f"),e.fillStyle=f,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(l*.42,-c,l,0),e.quadraticCurveTo(l*.42,c*.8,0,0),e.fill(),e.clip(),e.strokeStyle="rgba(229,231,197,0.55)",e.lineWidth=.65,e.beginPath(),e.moveTo(0,0),e.lineTo(l*.91,0),e.stroke(),e.lineWidth=.4;for(let u=1;u<5;u++)for(let d of[-1,1]){let m=u/6;e.beginPath(),e.moveTo(l*m,0),e.lineTo(l*(m+.15),d*c*.68*Math.sin(m*Math.PI)),e.stroke()}e.restore()};for(let[r,o]of[[46,55],[126,23],[213,62],[215,140],[50,147]]){let c=r-128,h=o-230,f=Math.atan2(h,c);e.strokeStyle="rgba(100, 93, 62, 0.65)",e.lineWidth=1.7,e.beginPath(),e.moveTo(128,230),e.quadraticCurveTo(128+c*.65,230+h*.35,r,o),e.stroke();for(let u=1;u<=8;u++){let d=u/9,m=128+c*d+Math.sin(d*Math.PI)*c*.15,v=230+h*d;for(let p of[-1,1])n(m+(t()-.5)*6,v+(t()-.5)*6,f+p*(.65+t()*.45),17+t()*18,4.8+t()*5.8)}n(r,o,f,22,7)}let s=new si(i);return s.colorSpace=rn,s}function np(i,e,t,n){let s=ci(7319),r=i.Q.low,o=r?66:112,a=r?7:10,l=r?2:3,c=new Lt({color:16777215,roughness:.93,metalness:0,envMap:i.env,envMapIntensity:.08}),h=new Pt(new $n(.52,1,1,r?5:7),c,o*(a+2)),f=vy();f.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy());let u=new Lt({color:16777215,map:f,bumpMap:f,bumpScale:.008,roughness:.84,metalness:0,envMap:i.env,envMapIntensity:.1,alphaTest:.42,side:Nt});u.onBeforeCompile=C=>{C.uniforms.uWoodTime=i.uTime,C.uniforms.uWoodGust=i.uGust,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float uWoodTime; uniform float uWoodGust;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase = instanceMatrix[3].x * 0.67 + instanceMatrix[3].z * 0.43;
          transformed.x += sin(uWoodTime * 0.72 + phase) * uv.y * (0.024 + uWoodGust * 0.018);
          transformed.z += sin(uWoodTime * 0.51 + phase * 1.7) * uv.y * 0.017;
        #endif`)};let d=new Pt(new un(1,1,1,2),u,o*a*l),m=new Qe,v=new Wt,p=new hn,g=new D,x=new D,M=new D(0,1,0),y=new D,b=new D,E=new D,_=new _e,S=[4350792,5402181,6715723,4023888,7901274],L=0,I=0,A=(C,R,w,N)=>{y.subVectors(R,C),v.setFromUnitVectors(M,y.clone().normalize()),m.compose(g.copy(C).add(R).multiplyScalar(.5),v,x.set(w,y.length(),w)),h.setMatrixAt(L,m),h.setColorAt(L++,_.set(7102801).multiplyScalar(N))};for(let C=0;C<o;C++){let R,w;do R=ot(-22,40,s()),w=ot(-58,-15,s());while(n(R)<.62);let N=t(R,w),B=4.4+s()*5.2,F=B*(C%5===0?.25:.36+s()*.11),z=(s()-.5)*1,G=s()*qe,Y=.15+B*.019;b.set(R,N-.1,w),E.set(R+z*.45,N+B*.47,w+.1),A(b,E,Y,.8+s()*.3),b.copy(E),E.set(R+z,N+B*.91,w-.2),A(b,E,Y*.62,.9);let Q=S[C%S.length];for(let V=0;V<a;V++){let j=V/(a-1),W=G+V*2.39996,he=F*Math.sin((.18+j*.72)*Math.PI)*(.75+s()*.3),xe=R+z+Math.cos(W)*he,ce=N+B*(.96-j*.39)+s()*.4,ue=w+Math.sin(W)*he;b.set(R+z*.6,N+B*(.4+(1-j)*.22),w),E.set(xe,ce-.3,ue),A(b,E,Y*(.16+j*.18),.86);for(let Te=0;Te<l;Te++){let tt=F*(.85+s()*.55);v.setFromEuler(p.set((s()-.5)*1.3,W+Te*Math.PI/l,(s()-.5)*.8)),m.compose(g.set(xe+(s()-.5)*.45,ce,ue+(s()-.5)*.45),v,x.set(tt,tt*(.8+s()*.35),tt)),d.setMatrixAt(I,m),d.setColorAt(I++,_.set(Q).multiplyScalar(.65+s()*.27+(1-j)*.22))}}}h.count=L,d.count=I,h.frustumCulled=d.frustumCulled=!1,h.receiveShadow=d.receiveShadow=!0,e.add(h,d)}var Rc=`
float hash21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float noise21(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y); }
`;function ip(i){let e=new Lt({vertexColors:!0,roughness:.93,envMap:i.env,envMapIntensity:.22});return e.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vCliffPos; varying vec3 vCliffNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vCliffPos=position; vCliffNormal=normal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vCliffPos; varying vec3 vCliffNormal;
        ${Rc}
        vec3 cliffBump(vec3 position, vec3 normal, vec2 gradient, float face){
          vec3 dx=dFdx(position), dy=dFdy(position);
          vec3 a=cross(dy,normal), b=cross(normal,dx);
          float det=dot(dx,a)*face;
          return normalize(abs(det)*normal-sign(det)*(gradient.x*a+gradient.y*b));
        }`).replace("#include <color_fragment>",`#include <color_fragment>
        vec3 rockP=vCliffPos;
        float cliffFace=1.0-smoothstep(0.38,0.82,abs(normalize(vCliffNormal).y));
        float rockGrain=noise21(rockP.xy*0.78+rockP.z*0.16);
        float rockFine=noise21(rockP.xy*3.1+rockP.z*0.33);
        float phase=rockP.y*0.72+noise21(rockP.xy*0.29+rockP.z*0.13)*2.4+noise21(rockP.xy*0.81)*0.32;
        float edge=abs(sin(phase*3.14159265));
        float strata=(1.0-smoothstep(0.025,0.11+fwidth(phase)*2.0,edge))*(0.3+rockGrain*0.7);
        float split=abs(fract(rockP.x*0.29+noise21(rockP.xy*0.23)*1.1+sin(rockP.y*0.39)*0.09)-0.5);
        float fissure=(1.0-smoothstep(0.008,0.028+fwidth(split),split))*smoothstep(0.15,0.65,rockGrain);
        float fallDistance=min(min(abs(rockP.x+9.0)/2.8,abs(rockP.x+1.2)/3.5),abs(rockP.x-6.5)/2.5);
        float wet=exp(-fallDistance*fallDistance)*cliffFace*(1.0-smoothstep(13.0,16.0,rockP.y));
        float moss=smoothstep(0.53,0.73,noise21(rockP.xy*0.37+vec2(12.0,rockP.z*0.23)))*(0.14+wet*0.28)*cliffFace;
        diffuseColor.rgb*=mix(1.0,0.79+rockGrain*0.38+rockFine*0.1,cliffFace);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.10,0.15,0.075),moss);
        diffuseColor.rgb*=1.0-cliffFace*(strata*0.18+fissure*0.28);
        diffuseColor.rgb*=1.0-wet*0.22;
        float rockRelief=cliffFace*(rockGrain*0.16+rockFine*0.025-strata*0.045-fissure*0.075);
        `).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,0.48,wet*0.75);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
normal=cliffBump(-vViewPosition,normal,vec2(dFdx(rockRelief),dFdy(rockRelief)),faceDirection);`)},e}var _y=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main(){ vUv=uv; vec4 mvPosition=modelViewMatrix*vec4(position,1.0); gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,xu=(i,e,t)=>{let n=Fn.merge([Ne.fog,{uTime:{value:0},uTint:{value:new _e(...e)}}]);return $e(i,n.uTint,"value",new _e(...e),new _e(...t)),n.uTime=i.uTime,n};function sp(i,e,t){let n=ci(8126),s=i.Q.low,r=[[-9,2.3],[-1.2,3.4],[6.5,2]],o=[],a=(S,L,I,A,C)=>{let R=s?20:32,w=A<.5?5:2,N=[],B=[],F=[],z=[],G=[];for(let Q=0;Q<=R;Q++)for(let V=0;V<=w;V++){let j=Q/R,W=V/w,he=1-j*.22+j*j*.34;N.push(S+I+(W-.5)*L*he+Math.sin(j*12+C)*j*.12,(t+.35)*(1-j*j),-.04+6.44*j+Math.sin(j*15+W*4+C)*j*.1+(A<.5?-.04:.04)),B.push(W,j),F.push(A),z.push(C)}for(let Q=0;Q<R;Q++)for(let V=0;V<w;V++){let j=Q*(w+1)+V,W=j+1,he=j+w+1,xe=he+1;G.push(j,he,W,W,he,xe)}let Y=new lt;Y.setAttribute("position",new Pe(N,3)),Y.setAttribute("uv",new Pe(B,2)),Y.setAttribute("aStrength",new Pe(F,1)),Y.setAttribute("aSeed",new Pe(z,1)),Y.setIndex(G),o.push(Y)};for(let[S,L]of r){a(S,L,0,.3,n()*30);let I=s?5:8;for(let A=0;A<I;A++)a(S,L/I*(.65+n()*.6),(A/(I-1)-.5)*L*.84,.7+n()*.3,n()*30);e.add($(yt(L+.9,.7,1.6,.2),i.mat.marble,S,t+.05,-.9))}let l=new Xt({transparent:!0,depthWrite:!1,side:Nt,fog:!0,uniforms:xu(i,[.86,1.02,1.03],[.32,.44,.65]),vertexShader:`
      uniform float uTime; attribute float aStrength; attribute float aSeed;
      varying vec2 vUv; varying float vStrength; varying float vSeed;
      #include <fog_pars_vertex>
      void main(){ vUv=uv; vStrength=aStrength; vSeed=aSeed; vec3 p=position;
        p.x+=sin(uv.y*25.0-uTime*3.5+aSeed)*uv.y*uv.y*0.035;
        vec4 mvPosition=modelViewMatrix*vec4(p,1.0); gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uTime; uniform vec3 uTint; varying vec2 vUv; varying float vStrength; varying float vSeed;
      #include <fog_pars_fragment>
      ${Rc}
      void main(){
        float run=vUv.y*8.0-uTime*1.45;
        float broad=noise21(vec2(vUv.x*5.0+vSeed,run));
        float fine=noise21(vec2(vUv.x*24.0+vSeed,run*2.9));
        float edge=smoothstep(0.0,0.16,vUv.x)*smoothstep(0.0,0.16,1.0-vUv.x);
        float breakup=smoothstep(0.14+vUv.y*0.18,0.65,broad*0.6+fine*0.4);
        float foam=smoothstep(0.38,0.86,broad+fine*0.18);
        float alpha=edge*mix(0.23+breakup*0.2,0.2+breakup*0.72,vStrength);
        alpha*=1.0-smoothstep(0.94,1.0,vUv.y)*0.58;
        gl_FragColor=vec4(uTint*mix(0.6,1.13,foam),alpha);
        #include <fog_fragment>
      }`}),c=$(Bn(o),l);c.renderOrder=3,c.userData.keep=!0,e.add(c);let h=new Xt({transparent:!0,depthWrite:!1,side:Nt,fog:!0,uniforms:xu(i,[.88,1.03,1.02],[.22,.34,.49]),vertexShader:_y,fragmentShader:`
      uniform float uTime; uniform vec3 uTint; varying vec2 vUv;
      #include <fog_pars_fragment>
      ${Rc}
      void main(){
        vec2 p=(vUv-0.5)*2.0; float r=length(p*vec2(0.9,1.15));
        float n=noise21(p*8.0+vec2(uTime*0.14,-uTime*0.1));
        float foam=(1.0-smoothstep(0.1,0.65,r+n*0.18))*smoothstep(0.2,0.68,n);
        float rings=pow(max(0.0,sin(r*32.0-uTime*2.8+n*0.7)),9.0)*(1.0-smoothstep(0.3,1.0,r))*0.19;
        float a=foam*0.63+rings; if(a<0.004)discard;
        gl_FragColor=vec4(uTint,a);
        #include <fog_fragment>
      }`}),f=r.map(([S,L])=>new un(L*4.5,L*4.2).rotateX(-Math.PI/2).translate(S,.075,6.5)),u=$(Bn(f),h);u.renderOrder=4,u.userData.keep=!0,e.add(u);let d=s?9:17,m=d*r.length,v=new un(1,1),p=new Float32Array(m),g=new Xt({transparent:!0,depthWrite:!1,fog:!0,uniforms:xu(i,[.84,.95,.96],[.2,.3,.48]),vertexShader:`
      uniform float uTime; attribute float aPhase; varying vec2 vUv; varying float vLife;
      #include <fog_pars_vertex>
      void main(){
        vUv=uv; float age=fract(uTime*0.075+aPhase); vLife=sin(age*3.14159265);
        vec3 center=instanceMatrix[3].xyz; center.x+=age*1.7; center.y+=age*1.8; center.z+=age*0.7;
        vec4 mvPosition=modelViewMatrix*vec4(center,1.0);
        vec2 size=vec2(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz));
        mvPosition.xy+=position.xy*size*(0.7+age*0.65); gl_Position=projectionMatrix*mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform vec3 uTint; varying vec2 vUv; varying float vLife;
      #include <fog_pars_fragment>
      ${Rc}
      void main(){
        vec2 p=vUv*2.0-1.0; float r=dot(p,p);
        float cloudy=noise21(vUv*5.0)*0.6+noise21(vUv*11.0)*0.4;
        float a=(1.0-smoothstep(0.18,1.0,r))*cloudy*vLife*0.17;
        gl_FragColor=vec4(uTint,a);
        #include <fog_fragment>
      }`}),x=new Pt(v,g,m),M=new Qe,y=new Wt,b=new D,E=new D,_=0;for(let[S,L]of r)for(let I=0;I<d;I++)p[_]=n(),M.compose(b.set(S+(n()-.5)*L*2,.25+n()*1,6.4+n()*1.6),y,E.set(L*(.7+n()*.8),1.1+n()*1.4,1)),x.setMatrixAt(_++,M);v.setAttribute("aPhase",new Yn(p,1)),x.renderOrder=5,x.frustumCulled=!1,x.layers.set(1),e.add(x)}var rp=(i,e,t,n,s,r,o=0,a=1)=>{t.makeRotationY(o),t.scale(new D(a,a,a)),t.setPosition(n,s,r),i.setMatrixAt(e,t)};function op(i){let e=i.mat,t=be.DAIS,n=Bt(t.x,0,t.z);for(let[l,c,h]of[[t.r+1.25,.18,.9],[t.r+.62,.37,.5],[t.r,t.y,.5]])n.add($(Et(l,l,h,96),e.marble,0,c-h/2,0));let s=(l,c,h)=>$(new je(l,c,8,128).rotateX(Math.PI/2),e.gold,0,h,0);n.add(s(t.r-.22,.028,t.y+.006),s(t.r-.42,.012,t.y+.004),s(2.3,.02,t.y+.005),s(t.r+.62-.12,.02,.376),s(t.r+1.25-.12,.02,.186));let r=new Hn;for(let l=0;l<16;l++){let c=l/16*qe,h=l%2?.34:l%4?1.35:2.2;r[l?"lineTo":"moveTo"](Math.cos(c)*h,Math.sin(c)*h)}r.closePath();let o=$(new To(r).rotateX(-Math.PI/2),e.goldSoft,0,t.y+.004,0);o.rotation.y=.2,n.add(o),kn(n,!1,!0),i.scene.add(Gt(n));let a=new ut;i.scene.add(a);for(let[l,c,h,f]of ea){let u=Bt(l,0,c,$(Et(h,h*1.04,f+.5,48),e.marble,0,f-(f+.5)/2,0),$(new je(h-.07,.014,6,64).rotateX(Math.PI/2),e.gold,0,f+.004,0));f>.5&&u.add($(Et(h+.12,h+.16,.16,48),e.marble,0,.06,0),$(new je(h+.01,.03,8,64).rotateX(Math.PI/2),e.gold,0,f-.09,0)),kn(u),a.add(u)}Gt(a)}function ap(i){let e=i.mat,t=be.ROTUNDA.r,n=be.ROTUNDA.bays,s=qe/n,r=s/2,o=new Qe,a=be.WALK.y,l=6,c=a+.42+l,h=c+.62,f=h+3.85,u=2.75,d=$(en([[be.WALK.r1,-.8],[be.WALK.r1,a-.06],[be.WALK.r1-.08,a],[be.WALK.r0+.08,a],[be.WALK.r0,a-.06],[be.WALK.r0,-.8]],144),e.marble);d.receiveShadow=!0,i.scene.add(d),i.scene.add($(new je(be.WALK.r0+.2,.025,6,180).rotateX(Math.PI/2),e.gold,0,a+.005,0));let m=Bn([en([[0,0],[.74,0],[.74,.14],[.62,.2],[.66,.3],[.55,.42],[0,.42]],28),en([[0,c-a],[.44,c-a],[.5,c-a+.1],[.46,c-a+.18],[.62,c-a+.4],[.74,c-a+.46],[.74,c-a+.62],[0,c-a+.62]],28)]),v=Et(.43,.5,l,28,!0);v.translate(0,.42+l/2,0);let p=Bn([new je(.52,.035,6,22).rotateX(Math.PI/2).translate(0,.46,0),new je(.455,.03,6,22).rotateX(Math.PI/2).translate(0,c-a-.02,0),new je(.75,.022,5,22).rotateX(Math.PI/2).translate(0,c-a+.54,0)]),g=new Pt(m,e.marble,n),x=new Pt(v,e.marbleFlute,n),M=new Pt(p,e.gold,n),y=2*t*Math.sin(r),b=t*Math.cos(r),E=new Hn;E.moveTo(-y/2,h),E.lineTo(-u,h),E.absarc(0,h,u,Math.PI,0,!0),E.lineTo(y/2,h),E.lineTo(y/2,f),E.lineTo(-y/2,f),E.closePath();let _=new _i(E,{depth:.9,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:28});_.translate(0,0,-.45);let S=Bn([new je(u+.02,.05,6,28,Math.PI).translate(0,h,.5),new je(u+.02,.05,6,28,Math.PI).translate(0,h,-.5),new je(u+.36,.02,5,28,Math.PI).translate(0,h,-.5)]),L=Bn([yt(.42,.7,1.06,.06).translate(0,h+u+.26,0),new wo(.2).scale(1,1.5,.5).translate(0,h+u+.95,-.5)]),I=new Pt(_,e.marbleWall,n),A=new Pt(S,e.gold,n),C=new Pt(L,e.gold,n);for(let ce=0;ce<n;ce++){let ue=(ce+.5)*s;for(let tt of[g,x,M])rp(tt,ce,o,Math.sin(ue)*t,a,Math.cos(ue)*t,ue);let Te=ce*s;for(let tt of[I,A,C])rp(tt,ce,o,Math.sin(Te)*b,0,Math.cos(Te)*b,Te)}for(let ce of[g,x,M,I,A,C])ce.castShadow=ce===g||ce===x||ce===I||ce===C,ce.receiveShadow=!0,ce.frustumCulled=!1,i.scene.add(ce);let R=f;i.scene.add(kn($(en([[t+.72,R],[t+.72,R+.34],[t+.92,R+.44],[t+.92,R+.9],[t+1.2,R+1.04],[t+1.2,R+1.3],[t-1.2,R+1.3],[t-1.2,R+1.04],[t-.92,R+.9],[t-.92,R+.44],[t-.72,R+.34],[t-.72,R]],180),e.marbleCornice)));for(let[ce,ue,Te]of[[t-.93,R+.67,.04],[t-1.21,R+1.17,.03],[t-.73,R+.06,.025]])i.scene.add($(new je(ce,Te,6,220).rotateX(Math.PI/2),e.gold,0,ue,0));let w=R+1.3,N=4.4,B=w+10.6,F=ce=>new D(N+(t-N)*Math.cos(ce*Math.PI/2),w+(B-w)*Math.sin(ce*Math.PI/2),0);class z extends Un{getPoint(ue,Te=new D){return Te.copy(F(ue))}}let G=new yi(new z,28,.1,5,!1),Y=new Pt(G,e.marble,n*2);for(let ce=0;ce<n*2;ce++)o.makeRotationY(-(ce+.5)*s/2+Math.PI/2),Y.setMatrixAt(ce,o);Y.frustumCulled=!1,Y.receiveShadow=!0,i.scene.add(Y);for(let ce of[.26,.5,.72,.9]){let ue=F(ce);i.scene.add(kn($(new je(ue.x,.07,6,160).rotateX(Math.PI/2),e.marble,0,ue.y,0),!1,!0))}i.scene.add($(new je(N,.2,10,96).rotateX(Math.PI/2),e.gold,0,B,0),$(new je(t-.1,.09,8,200).rotateX(Math.PI/2),e.gold,0,w+.05,0));let Q=[];for(let ce=0;ce<=24;ce++){let ue=F(ce/24);Q.push([ue.x,ue.y])}let V=$(en(Q,96),e.glass);V.renderOrder=2,i.scene.add(V);let j=[],W=new ut;i.scene.add(W);for(let ce=0;ce<n;ce+=2){let ue=ce*s,Te=Math.sin(ue)*(be.WALK.r0+.55),tt=Math.cos(ue)*(be.WALK.r0+.55),Be=Bt(Te,a,tt,$(en([[0,0],[.24,0],[.2,.08],[.07,.2],[.05,1.5],[.1,1.62],[.04,1.7],[0,1.7]],14),e.gold),$(new It(.17,14,10),e.glass,0,1.92,0),$(new It(.075,10,8),e.glowWarm,0,1.92,0),$(en([[.2,1.72],[.05,2.18],[0,2.3]],12),e.gold)),ke=Zt(i,16760944,1.5,3.2);ke.position.y=1.92,Be.add(ke),j.push(ke),W.add(Be)}Gt(W);let he={lamps:nt.day.lamps};$e(i,he,"lamps",nt.day.lamps,nt.night.lamps);let xe=ce=>j.forEach((ue,Te)=>sn(ue,he.lamps*(.85+.15*Math.sin(ce*2.3+Te*1.7))));return i.updaters.push(xe),i.moodBindings.push(()=>xe(i.uTime.value)),xe(i.uTime.value),{capY:c,wallTop:f,domeY:w,eyeY:B,eyeR:N,spring:h,ra:u,curve:F}}function lp(i){let n=[],s=[],r=[],o=new _e,a=new _e(16185596),l=new _e(8160918),c=new _e(6258517),h=new _e(10135690);for(let d=0;d<=36;d++)for(let m=0;m<=280;m++){let v=m/280*qe,p=420+Math.pow(d/36,1.4)*2400,g=Math.sin(v)*p,x=Math.cos(v)*p,M=Re(420,1900,p)*(.6+.4*Math.sin(v*3+1.2)*Math.sin(v*1.3))*Re(2820,2300,p),y=.35+.65*Re(0,.5,Math.abs(Math.sin((v-Math.PI)*.5-.02))),b=-3+Re(420,560,p)*12+M*y*(30+300*Xf(g*.0011+3.1,x*.0011+7.7,5));n.push(g,b,x),o.copy(h).lerp(c,Re(4,40,b)).lerp(l,Re(40,110,b+gs(g*.01,x*.01,2)*40)).lerp(a,Re(120,200,b+gs(g*.006,x*.006,2)*60)),s.push(o.r,o.g,o.b)}for(let d=0;d<36;d++)for(let m=0;m<280;m++){let v=d*281+m,p=v+1,g=v+280+1,x=g+1;r.push(v,g,p,p,g,x)}let f=new lt;f.setAttribute("position",new Pe(n,3)),f.setAttribute("color",new Pe(s,3)),f.setIndex(r),f.computeVertexNormals();let u=$(f,new us({vertexColors:!0}));u.frustumCulled=!1,i.scene.add(u)}function cp(i){let e=i.mat,t=be.FALLS,n=Bt(t.x,0,t.z),s=new Qe;n.rotation.y=-.5,i.scene.add(n);let r=15,o=-30,a=48,l=-64,c=8,h=64,f=58,u=[],d=[],m=R=>Re(-27,-14,R)*Re(45,30,R),v=(R,w)=>{let N=Re(-14,-52,w)*(5+11*gs(R*.03+2,w*.03+5,3))*Re(l,l+14,w),B=Re(4.4,-1,w+(gs(R*.09,w*.09+3,3)-.5)*2.4+Math.sin(R*.21)*.7);return(r+N)*B*m(R)-.8*(1-B*m(R))};for(let R=0;R<=f;R++)for(let w=0;w<=h;w++){let N=ot(o,a,w/h),B=ot(l,c,R/f);u.push(N,v(N,B),B)}for(let R=0;R<f;R++)for(let w=0;w<h;w++){let N=R*(h+1)+w,B=N+1,F=N+h+1,z=F+1;d.push(N,F,B,B,F,z)}let p=new lt;p.setAttribute("position",new Pe(u,3)),p.setIndex(d),p.computeVertexNormals();let g=[],x=new _e,M=new _e(5527889),y=new _e(10656651),b=new _e(5139273),E=new _e(8032085),_=p.attributes.normal;for(let R=0;R<_.count;R++){let w=u[R*3],N=u[R*3+1],B=u[R*3+2],F=Re(.55,.88,_.getY(R));x.copy(M).lerp(y,gs(w*.2,N*.35+B*.2,3)).lerp(b,Re(.42,.62,gs(w*.16+4,N*.2+B*.16,3))*.32).lerp(x.clone().copy(b).lerp(E,gs(w*.07,B*.07,2)),F),g.push(x.r,x.g,x.b)}p.setAttribute("color",new Pe(g,3));let S=$(p,ip(i));S.userData.keep=!0,n.add(S),np(i,n,v,m),n.add($(yt(47,.6,13,.15),e.marble,8,r+.1,-7.6),$(yt(46,.2,.34,.08),e.marble,8,r+1.3,-1.5));let L=42,I=new Pt(en([[0,0],[.16,0],[.13,.12],[.07,.3],[.13,.62],[.07,.9],[.14,1],[0,1]],8),e.marble,L);for(let R=0;R<L;R++)s.makeTranslation(-14.6+R*(45.2/(L-1)),r+.3,-1.5),I.setMatrixAt(R,s);n.add(I);let A=Bt(20,r+.4,-8);for(let R=0;R<10;R++){let w=R/10*qe;A.add($(Et(.4,.46,6.4,12),e.marbleFlute,Math.cos(w)*4.6,3.2,Math.sin(w)*4.6))}A.add($(Et(5.4,5.6,.8,32),e.marble,0,6.8,0),$(new It(5,28,12,0,qe,0,Math.PI/2),e.marble,0,7.2,0),$(new It(.55,12,10),e.gold,0,12.5,0),$(new je(5.5,.07,6,48).rotateX(Math.PI/2),e.gold,0,7.22,0),$(Et(5.9,5.9,.4,32),e.marble,0,-.1,0));let C=Zt(i,16760944,9,.3);C.position.set(0,3.4,0),A.add(C),$e(i,C.material,"color",Jt(16760944,.3),Jt(16760944,2.2)),n.add(A),sp(i,n,r),Gt(n)}function hp(i){let e=i.mat,t=be.DOCK,n=Bt(t.x,t.y,t.z);i.scene.add(n),n.add($(Et(15,14.2,1.4,48),e.marble,0,-.7,0),$(new je(11.5,.2,6,64).rotateX(Math.PI/2),e.gold,0,.06,0),$(new je(5.2,.14,6,64).rotateX(Math.PI/2),e.gold,0,.06,0));for(let d=0;d<6;d++){let m=d*qe/6+.4;n.add($(Et(.8,1,8,12),e.marble,Math.cos(m)*11,-5,Math.sin(m)*11))}let s=Bt(-17,0,5,$(Et(1.3,1.8,11,16),e.marble,0,4.4,0),$(new It(2.1,20,10,0,qe,0,Math.PI/2),e.gold,0,9.9,0),$(yt(9,.8,2.4,.2),e.marble,4.5,-.6,0));n.add(s),Gt(n);let r=Zt(i,16760944,4,4);r.position.set(-17,12.6,5),n.add(r);let o=24,a=new Pt(new It(.26,8,6),new Ht,o),l=new Qe,c=new _e;for(let d=0;d<o;d++){let m=d/o*qe;l.makeTranslation(Math.cos(m)*14.2,.2,Math.sin(m)*14.2),a.setMatrixAt(d,l),a.setColorAt(d,c.set(0))}n.add(a);let h=[0,1].map(()=>{let d=Zt(i,16773336,14,0);return d.userData.base=Jt(16773336,1.2),i.scene.add(d),d}),f=Jt(16767392,2.4),u=Jt(16756800,5);i.pad={activity:0,wash:h,spots:[new D(t.x+5.2,t.y+.1,t.z-2.5),new D(t.x-5,t.y+.1,t.z+3.2)]},i.updaters.push(d=>{let m=i.pad.activity;for(let v=0;v<o;v++){let p=(v/o*3-d*ot(.35,1.6,m))%1,g=Math.pow((p+1)%1,5);c.copy(f).lerp(u,m).multiplyScalar(.12+g),a.setColorAt(v,c)}a.instanceColor.needsUpdate=!0,sn(r,.2+Math.pow(Math.max(0,Math.sin(d*2.2)),12)*1.2)})}var Cc=class{constructor(e){this.group=new ut,this.group.name="Engraving laser",this.group.visible=!1,e.scene.add(this.group);let t=new Ht({color:Jt(16774111,7),depthWrite:!1,fog:!1}),n=new Ht({color:Jt(16750635,3),transparent:!0,opacity:.6,blending:bn,depthWrite:!1,fog:!1});this.core=new gt(new $n(.009,.009,1,8),t),this.halo=new gt(new $n(.026,.038,1,12,1,!0),n),this.hotspot=new gt(new It(.019,12,8),t),this.glow=Zt(e,16751666,.38,4.5),this.flare=new Is(new os({map:e.tex.star,color:Jt(16773066,4),transparent:!0,blending:bn,depthWrite:!1,fog:!1})),this.group.add(this.halo,this.core,this.hotspot,this.glow,this.flare),this.group.traverse(s=>{s.layers.set(1),s.frustumCulled=!1,s.renderOrder=6}),this.axis=new D,this.offset=new D,this.normal=new D,this.contact=new D,this.up=new D(0,1,0),this.active=!1,this.length=0}update(e,t,n,s,r,o){if(this.active=this.group.visible=!1,this.length=0,r<=.06)return;this.axis.set(1,0,0).transformDirection(t.matrixWorld),this.offset.subVectors(e,n);let a=this.offset.dot(this.axis),l=a*a-this.offset.lengthSq()+s*s;if(l<0)return;let c=-a-Math.sqrt(l);if(c<.006||c>.55)return;this.active=this.group.visible=!0,this.length=c,this.contact.copy(e).addScaledVector(this.axis,c),this.normal.subVectors(this.contact,n).normalize();let h=(.68+r*.62)*(.94+.06*Math.sin(o*34));for(let f of[this.core,this.halo])f.position.copy(e).addScaledVector(this.axis,c*.5),f.quaternion.setFromUnitVectors(this.up,this.axis),f.scale.set(1,c,1);this.halo.material.opacity=.48+r*.18,this.hotspot.position.copy(this.contact).addScaledVector(this.normal,.012),this.hotspot.scale.setScalar(.85+r*.35),this.glow.position.copy(this.hotspot.position),sn(this.glow,h),this.glow.scale.setScalar(.3+r*.16),this.flare.position.copy(this.hotspot.position),this.flare.scale.setScalar(.13+r*.06),this.flare.material.opacity=Math.min(h,1)}};var Pc=(i,e,t=36)=>Et(i,i,e,t).rotateX(Math.PI/2);function yy(i){return en([[i,0],[i*.98,.01],[i*.94,.015],[i*.8,.015],[i*.76,.04],[i*.72,.045],[i*.56,.045],[i*.52,.025],[i*.48,.02],[i*.25,.02],[i*.21,.045],[i*.18,.05],[0,.05]],48).rotateX(Math.PI/2)}var vu=class{constructor(e){let t=e.mat;this.a=2.55,this.b=2.2,this.tool=.95,this.hs=1.95;let n=this.root=new ut;n.add($(en([[0,0],[1.3,0],[1.3,.15],[1.14,.2],[1.14,.38],[.97,.44],[.97,.62],[.8,.7],[0,.7]],56),t.shell));for(let[h,f]of[[1.31,.075],[1.15,.29],[.98,.53]])n.add($(new je(h,.022,8,72).rotateX(Math.PI/2),t.gold,0,f,0));let s=this.turret=new ut;n.add(s),s.add($(Et(.6,.7,.72,36),t.shell,0,1.06,0),$(new je(.71,.03,8,48).rotateX(Math.PI/2),t.gold,0,.72,0),$(yt(.86,1,1.02,.2),t.shell,0,1.62,0));let r=(h,f,u)=>{h.add($(Pc(f,u),t.shell),$(Pc(f*1.02,u*.14),t.seam));for(let d of[-1,1]){let m=$(yy(f*.86),t.gold,0,0,d*u/2);m.scale.z=d,h.add(m),h.add($(Pc(f*.16,.06,20),t.seam,0,0,d*(u/2+.05)),$(new je(f*.19,f*.012,6,40),t.gold,0,0,d*(u/2+.052)));for(let v=0;v<6;v++){let p=v/6*qe+Math.PI/6,g=Math.cos(p)*f*.55,x=Math.sin(p)*f*.55;h.add($(Pc(f*.038,.012,12),t.seam,g,x,d*(u/2+.048)));let M=$(yt(f*.043,f*.008,.005,.002),t.gold,g,x,d*(u/2+.056));M.rotation.z=p,h.add(M)}}},o=(h,f,u,d,m)=>{let v=yt(f+.3,u,m,.16),p=v.attributes.position;for(let g=0;g<p.count;g++){let x=et((p.getX(g)+(f+.3)/2)/(f+.3));p.setY(g,p.getY(g)*ot(1,d/u,x)),p.setZ(g,p.getZ(g)*ot(1,.86,x))}v.computeVertexNormals(),h.add($(v,t.shell,f/2,0,0));for(let g of[-1,1])h.add($(yt(f*.52,d*.2,.03,.01),t.gold,f*.5,0,g*(m*.465)),$(yt(f*.34,d*.07,.035,.01),t.seam,f*.5,0,g*(m*.47)));h.add($(yt(f*.6,.03,m*.34,.01),t.gold,f*.5,ot(u,d,.5)/2+.002,0))},a=this.shoulder=Bt(0,this.hs,0);s.add(a),r(a,.66,1.18),o(a,this.a,.62,.5,.6);let l=this.elbow=Bt(this.a,0,0);a.add(l),r(l,.52,.98),o(l,this.b,.46,.34,.5),l.add($(new je(.26,.03,8,32).rotateY(Math.PI/2),t.gold,this.b*.62,0,0));let c=this.wrist=Bt(this.b,0,0);l.add(c),r(c,.3,.6),c.add($(Et(.11,.13,.36,24).rotateZ(-Math.PI/2),t.shell,.34,0,0),$(Et(.135,.135,.05,24).rotateZ(-Math.PI/2),t.gold,.5,0,0),$(Et(.086,.105,.16,24).rotateZ(-Math.PI/2),t.seam,.55,0,0),$(new hs(.055,.36,24).rotateZ(-Math.PI/2),t.gold,.77,0,0),$(new hs(.016,.1,16).rotateZ(-Math.PI/2),t.shell,.9,0,0));for(let h of[.54,.575,.61])c.add($(new je(.105-(h-.47)*.12,.006,6,24).rotateY(Math.PI/2),t.gold,h,0,0));this.tip=Zt(e,16768145,.22,2.5),this.tip.position.set(this.tool,0,0),c.add(this.tip),kn(n);for(let h of[s,a,l,c])h.userData.moving=!0;for(let h of[n,s,a,l,c])Gt(h);this.sYaw=new wt(0,26,.72),this.sR=new wt(3,38,.7),this.sY=new wt(3,38,.66),this.sT=new wt(0,30,.7)}reach(e,t,n,s=!1){let r=this.root.position,o=e.x-r.x,a=e.z-r.z,l=Math.hypot(o,a)||1,c=o/l,h=a/l,f=t.x*c+t.z*h,u=Math.hypot(f,t.y)||1,d=l-f/u*this.tool,m=e.y-r.y-t.y/u*this.tool,v=Math.atan2(-h,c),p=Math.atan2(t.y/u,f/u);s&&(this.sYaw.x=v,this.sR.x=d,this.sY.x=m,this.sT.x=p,this.sYaw.v=this.sR.v=this.sY.v=this.sT.v=0),v=this.sYaw.step(v,n);let g=this.sR.step(d,n),x=this.sY.step(m,n)-this.hs;p=this.sT.step(p,n);let{a:M,b:y}=this,b=et(Math.hypot(g,x),Math.abs(M-y)+.25,M+y-.05),E=Math.atan2(x,g),_=Math.acos(et((M*M+b*b-y*y)/(2*M*b),-1,1)),S=Math.acos(et((M*M+y*y-b*b)/(2*M*y),-1,1)),L=E+_,I=L-(Math.PI-S);this.turret.rotation.y=v,this.shoulder.rotation.z=L,this.elbow.rotation.z=I-L,this.wrist.rotation.z=p-I}},_u=class{constructor(e,t=90){this.n=t,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.c=new Float32Array(t*3),this.i=0,this.rand=e.rand;let n=new lt;n.setAttribute("position",new bt(this.p,3)),n.setAttribute("color",new bt(this.c,3)),this.points=new cs(n,new ls({size:.095,map:e.tex.star,vertexColors:!0,blending:bn,depthWrite:!1,transparent:!0,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=6,e.scene.add(this.points)}emit(e,t=1){for(let n=0;n<t;n++){let s=this.i=(this.i+1)%this.n,r=this.rand()*qe,o=.15+this.rand()*.55;this.p[s*3]=e.x,this.p[s*3+1]=e.y,this.p[s*3+2]=e.z,this.v[s*3]=Math.cos(r)*o,this.v[s*3+1]=.2+this.rand()*.7,this.v[s*3+2]=Math.sin(r)*o,this.life[s]=1.2+this.rand()*1.4}}update(e,t=0){let{p:n,v:s,life:r,c:o}=this;for(let a=0;a<this.n;a++){if(r[a]<=0){o[a*3]=o[a*3+1]=o[a*3+2]=0;continue}r[a]-=e,s[a*3+1]-=1.5*e,s[a*3]+=(t*.6-s[a*3])*e*.8,n[a*3]+=s[a*3]*e,n[a*3+1]+=s[a*3+1]*e,n[a*3+2]+=s[a*3+2]*e;let l=et(r[a]);o[a*3]=2.6*l,o[a*3+1]=1.9*l,o[a*3+2]=.8*l}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}},Ic=(i,e=.09,t=.022,n=96)=>{let s=Math.min(t*.35,e*.1),r=i-t,o=i+t,a=-e/2,l=e/2;return en([[r+s,a],[o-s,a],[o,a+s],[o,l-s],[o-s,l],[r+s,l],[r,l-s],[r,a+s],[r+s,a]],n).rotateX(Math.PI/2)};function up(i,e=.5,t=!0){let n=i.mat,s=new ut,r=Bt(0,t?e*2.5:0,0),o=[];if(t&&s.add($(en([[0,0],[e*.62,0],[e*.56,e*.1],[e*.2,e*.26],[e*.1,e*.7],[e*.2,e*.82],[e*.08,e*.95],[e*.07,e*1.36],[e*.26,e*1.5],[0,e*1.5]],24),n.gold)),s.add(r),r.add($(Ic(e*1,e*.1,e*.02),n.gold),$(Ic(e*1,e*.1,e*.02).rotateX(Math.PI/2),n.gold)),e>=1){let a=new ut;for(let l=0;l<48;l++){let c=l/48*qe,h=e*(l%4===0?.048:.022),f=e*1.012-h/2,u=$(new Zn(e*(l%4===0?.009:.005),h,e*.003),n.seam,Math.cos(c)*f,Math.sin(c)*f,e*.052);u.rotation.z=c-Math.PI/2,a.add(u)}r.add(a)}for(let[a,l,c]of[[.86,.41,.5],[.72,1.1,-.8],[.58,.2,1.3]]){let h=new ut,f=$(Ic(e*a,e*.08,e*.018),n.gold);f.rotation.x=Math.PI/2-l,h.add(f),h.add($(new It(e*.055,10,8),n.gold,e*a,0,0)),h.userData.moving=!0,r.add(h),o.push({piv:h,sp:c,tilt:l})}return r.add($(new It(e*.2,16,12),n.gold),$(Et(e*.012,e*.012,e*2.06,6),n.gold)),kn(s,!1,!0),r.userData.moving=!0,Gt(s),Gt(r),o.forEach(a=>Gt(a.piv)),{g:s,head:r,rings:o}}function dp(i){let e=i.mat,t=be.DAIS,n=be.GLOBE,s=be.CROWN,r=(Le,Ve,At)=>new D(Le,Ve,At),o=Bt(n.x,t.y,n.z);o.add($(en([[0,0],[.86,0],[.86,.1],[.74,.16],[.7,.3],[.4,.46],[.3,.72],[.42,.9],[.3,1.06],[.36,1.2],[.56,1.3],[.62,1.42],[.5,1.5],[0,1.5]],44),e.marble));for(let[Le,Ve]of[[.87,.05],[.31,.72],[.63,1.42]])o.add($(new je(Le,.02,8,48).rotateX(Math.PI/2),e.gold,0,Ve,0));kn(o),i.scene.add(Gt(o));let a=Bt(n.x,n.y,n.z);i.scene.add(a);let l=$(new It(n.r,72,48),new Lt({color:16777215,map:ep(i.rand),roughness:.44,roughnessMap:e.marble.roughnessMap,metalness:0,envMap:i.env,envMapIntensity:.42*i.mood.env}));$e(i,l.material,"envMapIntensity",.42*nt.day.env,.42*nt.night.env),l.castShadow=l.receiveShadow=!0,a.add(l);let c=Bt(n.x,n.y,n.z,$(Ic(n.r*1.36,.16,.02,160).rotateX(Math.PI/2),e.gold),$(new je(n.r*1.36,.035,8,160).rotateX(Math.PI/2),e.gold,0,.09,0),$(new je(n.r*1.36,.035,8,160).rotateX(Math.PI/2),e.gold,0,-.09,0)),h=new Wt().setFromUnitVectors(new D(0,1,0),new D(-.258,.927,.273).normalize()),f=new Wt,u=new hn;c.quaternion.copy(h),kn(c),i.scene.add(Gt(c));let d=56,m=48,v=Le=>new Ht({map:Le,color:16777215,depthWrite:!1,transparent:!0,fog:!1,side:Nt}),p=new un(1,1,12,1).translate(.5,0,0);for(let Le=0;Le<p.attributes.position.count;Le++){let Ve=p.attributes.position.getX(Le);p.attributes.position.setZ(Le,4*Ve*(1-Ve))}p.computeVertexNormals();let g=new Pt(new un(1,1),v(i.tex.star),d),x=new Pt(p,v(null),m),M=[],y=[],b=new Qe,E=new Wt,_=new D,S=r(0,0,1),L=new _e,I=new _e(13143852),A=Jt(16764784,3.6),C=new _e(16052714),R={inlay:I,fresh:A,light:0,flare:.8};$e(i,R,"inlay",13143852,15777888),$e(i,R,"fresh",Jt(16764784,3.6),Jt(16764784,2.8));for(let Le=0;Le<d;Le++)g.setMatrixAt(Le,b.makeScale(0,0,0)),g.setColorAt(Le,L.set(0)),M.push({t:-1e3,gone:!0});for(let Le=0;Le<m;Le++)x.setMatrixAt(Le,b.makeScale(0,0,0)),x.setColorAt(Le,L.set(0)),y.push({t:-1e3,gone:!0});g.frustumCulled=x.frustumCulled=!1,g.renderOrder=x.renderOrder=5,a.add(g,x);let w=0,N=0,B=new Qe().makeScale(0,0,0),F=(Le,Ve,At)=>{M[Le].gone=!1,E.setFromUnitVectors(S,_.copy(Ve).normalize()),b.compose(_.copy(Ve).multiplyScalar(1.012),E,r(At,At,At)),g.setMatrixAt(Le,b),g.instanceMatrix.needsUpdate=!0},z=new Qe,G=r(),Y=r(),Q=r(),V=(Le,Ve,At,pn)=>{y[Le].gone=!1,Q.copy(Ve).add(At).normalize(),G.subVectors(At,Ve);let _n=G.length()*pn*1.01;G.normalize(),Y.crossVectors(Q,G).normalize();let mn=(Ve.length()+At.length())*.505,Wn=mn-Math.sqrt(Math.max(0,mn*mn-_n*_n*.25));Q.multiplyScalar(Math.max(Wn,1e-6)),z.makeBasis(G.clone().multiplyScalar(Math.max(_n,1e-4)),Y.clone().multiplyScalar(.02),Q),z.setPosition(Ve.x*1.01,Ve.y*1.01,Ve.z*1.01),x.setMatrixAt(Le,z),x.instanceMatrix.needsUpdate=!0},j=new vu(i);j.root.position.set(be.ARM.x,t.y,be.ARM.z),i.scene.add(j.root);let W=new _u(i),he=new Cc(i);i.engravingLaser=he;let xe=Bt(s.x,s.y,s.z);i.scene.add(xe);let ce=up(i,s.r,!1);xe.add(ce.g);let ue=$(new It(s.r*.2,24,16),new Ht({color:Jt(16770736,2.2)}));ue.userData.keep=!0,xe.add(ue),$e(i,ue.material,"color",Jt(16770736,2.2),Jt(16770736,1.5));let Te=Zt(i,16767392,s.r*3,.6);xe.add(Te),$e(i,Te.userData,"base",Jt(16767392,.6),Jt(16767392,.26)),$e(i,Te,"scale",[s.r*3,s.r*3,s.r*3],[s.r*1.5,s.r*1.5,s.r*1.5]);let tt=i.dome.eyeY,Be=tt-(s.y+s.r),ke=Math.sqrt(Math.max(1,i.dome.eyeR**2-s.z**2));i.scene.add($(Et(.07,.07,ke*2,8).rotateZ(Math.PI/2),e.gold,0,tt,s.z)),xe.add($(Et(.022,.022,Be,6),e.gold,0,s.r+Be/2,0),$(en([[0,s.r-.02],[.16,s.r+.06],[.06,s.r+.26],[.1,s.r+.34],[0,s.r+.5]],16),e.gold)),$e(i,R,"light",0,20),$e(i,R,"flare",.8,.3);let Ke=new Kn(16766624,R.light,30,1.8);Ke.position.copy(xe.position),i.scene.add(Ke),Gt(xe),i.rings={pos:xe.position.clone(),pulse:0};let oe=0,we=Le=>{for(let Ve=0;Ve<d;Ve++){let At=Le-M[Ve].t;g.setColorAt(Ve,L.copy(I).lerp(A,Math.exp(-Math.max(At,0)*1.6)).lerp(C,Re(70,84,At)))}for(let Ve=0;Ve<m;Ve++){let At=Le-y[Ve].t;x.setColorAt(Ve,L.copy(I).lerp(A,.7*Math.exp(-Math.max(At,0)*1.6)).lerp(C,Re(70,84,At)))}g.instanceColor.needsUpdate=x.instanceColor.needsUpdate=!0},Ee=Le=>{let Ve=.9+.1*Math.sin(Le*1.3)+oe*R.flare;sn(Te,Ve),Ke.intensity=R.light*Ve},De=()=>{we(i.uTime.value),Ee(i.uTime.value)};i.moodBindings.push(De),De();let Me=[],Ze=(Le,Ve,At,pn=t.y,_n=0)=>{let mn=up(i,At);return mn.g.position.set(Le,pn,Ve),mn.g.rotation.y=_n,i.scene.add(mn.g),Me.push(mn),mn};Ze(-3.9,-1.9,.42,t.y,.4),Ze(3.75,-2.4,.36,t.y,1.1),Ze(-.7,-3.75,.5,t.y,2),Ze(.6,8.3,.3,.2,.7);for(let Le of[7,8,10,11]){let Ve=Le*qe/be.ROTUNDA.bays,At=be.WALK.r0+.95;Ze(Math.sin(Ve)*At,Math.cos(Ve)*At,.62,be.WALK.y,Ve)}let ze=[[[-.26,.2],[-.08,.3],[.1,.16],[.3,.26],[.22,-.02],[.02,-.12],[-.2,-.04]],[[-.3,-.1],[-.12,.08],[.04,.02],[.2,.2],[.34,.1]],[[0,.32],[-.2,.08],[0,-.16],[.2,.08],[0,.32]],[[-.32,.14],[-.16,-.06],[.02,.12],[.18,-.08],[.34,.12]],[[-.22,.28],[-.24,0],[-.02,-.14],[.2,-.02],[.24,.26],[0,.1]]],ht=r(-.62,.42,.66).normalize(),Je=r(0,1,0),pt=r().crossVectors(Je,ht).normalize(),H=r().crossVectors(ht,pt),vt=r(n.x,n.y,n.z),it=r(n.x-2.15,n.y+1.25,n.z+1.05),_t=r(.75,-.55,-.35).normalize(),ye=(Le,Ve,At)=>(At.copy(ht).addScaledVector(pt,Le[0]).addScaledVector(H,Le[1]).normalize(),At.multiplyScalar(n.r+Ve)),St=r(),se=r(),pe=r(),U=r(),T=r(),X=new Wt,fe=(Le,Ve)=>Ve.copy(Le).applyQuaternion(X.copy(a.quaternion).invert()),re=1.5,ve=.5,Z=1.15,q=1.4,J=2.6,ae=.12,O=0,ie=0,te=0,me=0,ge=-1,Se=!0,Fe=[],st=r(),de=null,Ue=new wt(0,9,.8),He=new wt(0,30,.5),Ae=new wt(0,18,.2),Tt=new wt(0,18,.2);i.updaters.push((Le,Ve)=>{let At=ze[O%ze.length],pn=At.length,_n=re+pn*ve+(pn-1)*Z,mn=_n+q+J,Wn=Le-ie,zn=0,Bi=null;if(Wn<re){let Dt=li(Wn/re);ye(At[0],ot(.5,.16+ae,Dt),pe),St.copy(it).sub(vt).lerp(pe,Dt).add(vt),se.copy(_t).lerp(_.copy(pe).normalize().negate(),Dt).normalize()}else if(Wn<_n){let Dt=Wn-re,Pn=ve+Z,tn=Math.min(pn-1,Math.floor(Dt/Pn)),Ms=Dt-tn*Pn;if(Ms<ve||tn===pn-1){let Ss=Math.sin(et(Ms/ve)*Math.PI);if(zn=Ss,ye(At[tn],ae+ot(.16,0,Ss),pe),Ms>ve*.5&&ge<tn){ge=tn;let ji=w++%d;de={id:ji,point:tn,size:.17+tn%3*.04},M[ji].t=Le,He.v+=6,Ae.v+=(i.rand()-.5)*.5,Tt.v+=(i.rand()-.5)*.5}}else{let Ss=li((Ms-ve)/Z);zn=.55,pe.copy(ye(At[tn],0,pe)).lerp(ye(At[tn+1],0,U),Ss).normalize().multiplyScalar(n.r+.01);let ji=(N+tn)%m;Bi={id:ji,point:tn},y[ji].t=Le,pe.addScaledVector(_.copy(pe).normalize(),ae)}St.copy(pe).add(vt),se.copy(pe).normalize().negate()}else if(Wn<_n+q){let Dt=li((Wn-_n)/q);ye(At[pn-1],ot(ae,.5,Dt),pe),St.copy(pe).lerp(_.copy(it).sub(vt),Dt).add(vt),se.copy(pe).normalize().negate().lerp(_t,Dt).normalize()}else St.copy(it),se.copy(_t),Wn>=mn?(ie=Le,O++,N+=pn-1,ge=-1,me=te,Fe.length=0,de=null):te=me+li((Wn-_n-q)/J)*.95;a.rotation.y=Ue.step(te,Ve),j.reach(St,se,Ve,Se),Se=!1,j.root.updateMatrixWorld(!0),j.tip.getWorldPosition(T);let ga=He.step(zn,Ve);if(sn(j.tip,.12+ga*.45+(zn>0?.08*Math.abs(ct(Le*30,3)):0)),he.update(T,j.wrist,vt,n.r,zn,Le),he.active){if(fe(st.copy(he.contact).sub(vt),st),de){let{id:Dt,point:Pn,size:tn}=de;Fe[Pn]=st.clone(),F(Dt,st,tn),Pn>0&&Fe[Pn-1]&&V((N+Pn-1)%m,Fe[Pn-1],st,1),de=null}Bi&&Fe[Bi.point]&&V(Bi.id,Fe[Bi.point],st,1)}zn>.3&&i.frame++%2===0&&W.emit(he.active?he.contact:T,1),W.update(Ve,.6+i.uGust.value),we(Le);for(let Dt=0;Dt<d;Dt++)!M[Dt].gone&&Le-M[Dt].t>85&&(M[Dt].gone=!0,g.setMatrixAt(Dt,B),g.instanceMatrix.needsUpdate=!0);for(let Dt=0;Dt<m;Dt++)!y[Dt].gone&&Le-y[Dt].t>85&&(y[Dt].gone=!0,x.setMatrixAt(Dt,B),x.instanceMatrix.needsUpdate=!0);c.quaternion.copy(h).multiply(f.setFromEuler(u.set(Ae.step(0,Ve),0,Tt.step(0,Ve)))),i.rings.pulse=Math.max(0,i.rings.pulse-Ve*.4);let Xs=i.rings.pulse,qs=1+Xs*5;ce.rings.forEach((Dt,Pn)=>{Dt.piv.rotation.y+=Ve*Dt.sp*.22*qs,Dt.piv.rotation.x=Math.sin(Le*.11+Pn)*.08}),ce.head.rotation.y=Le*.03,xe.position.y=s.y+Math.sin(Le*.5)*.05,xe.rotation.z=Math.sin(Le*.37)*.015,oe=Xs,Ee(Le),ue.scale.setScalar(1+.04*Math.sin(Le*1.3)+Xs*.12),Me.forEach((Dt,Pn)=>Dt.rings.forEach((tn,Ms)=>{tn.piv.rotation.y+=Ve*tn.sp*(.3+Pn*.05)}))})}function fp(i){if(i.botanicalTextures)return i.botanicalTextures;let e=document.createElement("canvas"),t=document.createElement("canvas");e.width=t.width=512,e.height=t.height=256;let n=e.getContext("2d"),s=t.getContext("2d");s.fillStyle="#808080",s.fillRect(0,0,512,256);let r=(l,c,h,f,u)=>{for(let[d,m]of[[n,!1],[s,!0]]){d.save(),d.translate(l,c),d.rotate(h);let v=d.createLinearGradient(0,-u,f*.65,u);v.addColorStop(0,m?"#727272":"#b9c0a5"),v.addColorStop(.42,m?"#b0b0b0":"#e5e8cf"),v.addColorStop(1,m?"#858585":"#c0c9aa"),d.fillStyle=v,d.beginPath(),d.moveTo(0,0),d.bezierCurveTo(f*.26,-u,f*.74,-u*.75,f,0),d.bezierCurveTo(f*.68,u*.72,f*.22,u*.85,0,0),d.fill(),d.clip(),d.strokeStyle=m?"#cacaca":"rgba(221,225,198,0.68)",d.lineWidth=m?2.2:1.3,d.beginPath(),d.moveTo(0,0),d.quadraticCurveTo(f*.45,-1.8,f*.94,0),d.stroke(),d.lineWidth=.8;for(let p=1;p<6;p++)for(let g of[-1,1]){let x=p/7;d.beginPath(),d.moveTo(x*f,-1),d.quadraticCurveTo((x+.08)*f,g*u*.3,(x+.16)*f,g*u*.75*Math.sin(x*Math.PI)),d.stroke()}d.restore()}};n.strokeStyle="#a6af86",n.lineWidth=4,n.beginPath(),n.moveTo(128,247),n.quadraticCurveTo(118,134,130,28),n.stroke(),r(126,218,-2.58,132,79),r(128,205,-.65,140,78),r(128,183,-Math.PI/2,169,94);for(let[l,c,h,f]of[[382,65,-.12,2],[355,137,.3,1.65],[409,151,-.35,1.5],[386,204,-.18,1.1]])for(let[u,d]of[[n,!1],[s,!0]]){u.save(),u.translate(l,c),u.rotate(h),u.scale(f,f);let m=u.createRadialGradient(-9,-7,4,0,5,39);m.addColorStop(0,d?"#b9b9b9":"#f4eeeb"),m.addColorStop(1,d?"#777777":"#c4bacd"),u.fillStyle=m,u.beginPath(),u.moveTo(0,-27),u.bezierCurveTo(-37,-17,-29,28,0,40),u.bezierCurveTo(31,25,33,-15,0,-27),u.fill(),u.restore()}let o=new si(e),a=new si(t);return o.colorSpace=rn,a.colorSpace=jn,o.anisotropy=a.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy()),i.botanicalTextures={map:o,bump:a},i.botanicalTextures}function Dc(i,e,{bend:t=.3,glow:n=1,nightGlow:s=n,root:r=1,upNormal:o=!1,self:a=0,nightSelf:l=a,moodColors:c=!1}={}){let h={value:n},f={value:a};return $e(e,h,"value",n,s),$e(e,f,"value",a,l),i.onBeforeCompile=u=>{u.uniforms.uTime=e.uTime,u.uniforms.uGust=e.uGust,u.uniforms.uPush=e.uPush,u.uniforms.uPlantGlow=h,u.uniforms.uPlantFill=f,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float aH; varying float vH; varying vec3 vWp;
${zf}`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 plantPosition = transformed;
        #ifdef USE_INSTANCING
          plantPosition = (instanceMatrix * vec4(transformed, 1.0)).xyz;
          vec2 wv = windAt( instanceMatrix[3].xz );
        #else
          vec2 wv = windAt( plantPosition.xz * 0.35 + plantPosition.y * 0.2 );
        #endif
        float hb = aH * aH * ${t.toFixed(3)};
        plantPosition.xz += wv * hb;
        #ifdef USE_INSTANCING
          transformed += inverse(mat3(instanceMatrix)) * vec3(wv.x * hb, 0.0, wv.y * hb);
        #else
          transformed = plantPosition;
        #endif
        vH = aH; vWp = (modelMatrix * vec4(plantPosition, 1.0)).xyz;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; varying vec3 vWp; uniform float uPlantGlow; uniform float uPlantFill;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= mix( ${r.toFixed(2)}, 1.0, smoothstep( 0.0, 0.85, vH ) );`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 wV = normalize( cameraPosition - vWp );
        float back = pow( max( dot( -wV, SUN ), 0.0 ), 2.5 );
        float leafBack = max(dot(-normal, normalize(mat3(viewMatrix) * SUN)), 0.0);
        totalEmissiveRadiance += diffuseColor.rgb * fogTint( SUN ) * back * leafBack * uPlantGlow + diffuseColor.rgb * uPlantFill;`),c&&(u.uniforms.uNight=e.uNight,u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aNightColor; uniform float uNight;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb = mix(vColor.rgb, aNightColor, uNight);`)),o&&(u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;"))},i.customProgramCacheKey=()=>`botanical-wind-3:${t}:${r}:${o}:${c}`,i}function pp(i){let e=i.rand,t=be.ROTUNDA.r,n=i.dome,s=fp(i),r=[],o=[],a=[],l=[],c=[],h=[],f=[],u=[8493405,7375699,10464880,6521679,11187836].map(A=>new _e(A)),d=[14932209,14139885,12559327,15785451].map(A=>new _e(A)),m=[12166399,10323696,14076159,15788799].map(A=>new _e(A)),v=new _e,p=new _e,g=new D,x=new D,M=new D,y=(A,C,R,w,N,B,F,z)=>{M.set(F.x+(e()-.5)*1.4,(e()-.5)*1.2,F.z+(e()-.5)*1.4).normalize(),g.set(e()-.5,e()-.5,e()-.5).cross(M).normalize(),x.crossVectors(M,g);let G=r.length/3;for(let[Y,Q]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(A+(g.x*Y+x.x*Q)*w,C+(g.y*Y+x.y*Q)*w,R+(g.z*Y+x.z*Q)*w),o.push(M.x,M.y,M.z),a.push((Y*.5+.5)*.5+(z?.5:0),Q*.5+.5),l.push(N.r,N.g,N.b),h.push(B),c.push(p.r,p.g,p.b);f.push(G,G+1,G+2,G,G+2,G+3)},b=new D,E=(A,C,R,w,N,B=1)=>{b.set(-A,0,-R).normalize();let F=(e()-.5)*.35,z=Math.max(4,Math.round(w/.075)),G=e()*9,Y=N?.5+e()*.2:2;for(let Q=0;Q<z;Q++){let V=Q/z,j=C-V*w,W=Math.sin(V*5+G)*.08*V,he=(e()-.5)*.12,xe=(e()-.5)*.12,ce=V>Y,ue=ce?ot(1,.3,(V-Y)/(1-Y)):ot(1,.6,V),Te=Math.floor(e()*(ce?d.length:u.length)),tt=.82+e()*.36;v.copy((ce?d:u)[Te]).multiplyScalar(tt),p.copy((ce?m:u)[Te]).multiplyScalar(tt);let Be=A+b.x*(.08+W)+F*V+he*ue,ke=R+b.z*(.08+W)+F*V+xe*ue,Ke=et(V*w/3.2);y(Be,j,ke,(ce?.075+e()*.05:.07+e()*.065)*B*ue,v,Ke,b,ce),ce&&y(Be+(e()-.5)*.14*ue,j-.02,ke+(e()-.5)*.14*ue,(.06+e()*.04)*B*ue,v,Ke,b,!0)}},_=i.Q.vines;for(let A=0,C=Math.round(300*_);A<C;A++){let R=A/C*qe+e()*.02,w=Math.cos((R/qe*be.ROTUNDA.bays-.5)*qe)*.5+.5;e()>.3+w*.7||E(Math.sin(R)*(t-.85),n.wallTop+.1,Math.cos(R)*(t-.85),.6+e()*e()*(1.8+w*3.6),e()<.4,1+w*.35)}for(let A=0;A<be.ROTUNDA.bays;A++)for(let C=0,R=Math.round(9*_);C<R;C++){let w=A*qe/be.ROTUNDA.bays,N=(C+e())/R*2-1,B=t*Math.cos(Math.PI/be.ROTUNDA.bays)-.5,F=N*n.ra*.92,z=n.spring+Math.sqrt(Math.max(0,n.ra**2-F**2));E(Math.sin(w)*B+Math.cos(w)*F,z,Math.cos(w)*B-Math.sin(w)*F,.3+e()*e()*2.2*(.35+Math.abs(N)),e()<.45,.85)}for(let A=0,C=Math.round(70*_);A<C;A++){let R=e()*qe;E(Math.sin(R)*n.eyeR,n.eyeY-.15,Math.cos(R)*n.eyeR,2.5+e()*7.5,e()<.6,1.4)}for(let A of[.5,.72]){let C=n.curve(A);for(let R=0,w=Math.round(60*_);R<w;R++){let N=e()*qe;E(Math.sin(N)*C.x,C.y-.1,Math.cos(N)*C.x,.6+e()*e()*4,e()<.4,1.3)}}let S=new lt;S.setAttribute("position",new Pe(r,3)),S.setAttribute("normal",new Pe(o,3)),S.setAttribute("uv",new Pe(a,2)),S.setAttribute("color",new Pe(l,3)),S.setAttribute("aH",new Pe(h,1)),S.setAttribute("aNightColor",new Pe(c,3)),S.setIndex(f);let L=Dc(new Lt({map:s.map,bumpMap:s.bump,bumpScale:7e-4,roughness:.8,metalness:0,envMap:i.env,envMapIntensity:.25,alphaTest:.42,vertexColors:!0,side:Nt}),i,{bend:.5,glow:.28,nightGlow:.18,self:.13,nightSelf:.05,root:.9,moodColors:!0}),I=new gt(S,L);return I.castShadow=I.receiveShadow=!0,I.frustumCulled=!1,I.customDepthMaterial=Dc(new Us({depthPacking:pc,map:s.map,alphaTest:.42}),i,{bend:.5}),i.scene.add(I),I}function mp(i){let e=i.rand,t=i.Q.low?150:300,n=new Pt(new $i(1,20).rotateX(-Math.PI/2),new Lt({map:i.tex.lily,bumpMap:i.tex.lily,bumpScale:.003,roughness:.68,metalness:0,envMap:i.env,envMapIntensity:.12,alphaTest:.5,color:11780512,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-60}),t);$e(i,n.material,"color",11780512,12112072);let s=new Qe,r=new Wt,o=new D(0,1,0),a=new D,l=new D,c=[],h=(E,_,S)=>Math.hypot(E,_)>be.DAIS.r+1.6+S&&Math.hypot(E,_)<be.WALK.r0-.6-S&&ea.every(([L,I,A])=>Math.hypot(E-L,_-I)>A+.3+S),f=0,u=0;for(;f<t&&u++<6e3;){let E=(e()-.5)*qe*(e()<.62?.42:1),_=be.DAIS.r+1.9+Math.pow(e(),.9)*10.4,S=Math.sin(E)*_+(e()-.5),L=Math.cos(E)*_+(e()-.5),I=.24+e()*e()*.5;!h(S,L,I)||Math.sin(S*.7+1)*Math.cos(L*.6)<-.32||Math.abs(S-.4)<1.3&&L>11.8||c.some(A=>Math.hypot(A.x-S,A.z-L)<(A.r+I)*.94)||(c.push({x:S,z:L,r:I}),r.setFromAxisAngle(o,e()*qe),s.compose(a.set(S,.03+e()*.008,L),r,l.set(I,1,I)),n.setMatrixAt(f++,s))}n.count=f,n.receiveShadow=!0,n.frustumCulled=!1,i.scene.add(n);let d=new It(1,7,4);d.scale(.3,1,.09),d.translate(0,1,0);let m=[];for(let[E,_,S]of[[9,1.05,.3],[7,.6,.26],[5,.25,.2]])for(let L=0;L<E;L++){let I=d.clone();I.scale(S*.38,S*.38,S*.38),I.rotateX(_),I.rotateY(L/E*qe+_),m.push(I)}let v=Bn(m),p=new Lt({color:15982566,roughness:.79,metalness:0,envMap:i.env,envMapIntensity:.1,emissive:16763352,emissiveIntensity:0,side:Nt});$e(i,p,"emissiveIntensity",0,.14);let g=i.Q.low?10:22,x=c.filter(E=>E.z>2&&E.r>.3),M=new Pt(v,p,g),y=new Pt(new It(.05,8,6),i.mat.gold,g),b=[];for(let E=0;E<g;E++){let _=E%4&&x.length?x:c,S=_[Math.floor(e()*_.length)],L=.85+e()*.7;r.setFromAxisAngle(o,e()*qe),s.compose(a.set(S.x+.1,.05,S.z),r,l.set(L,L,L)),M.setMatrixAt(E,s),s.compose(a.set(S.x+.1,.05+.05*L,S.z),r,l.set(L,L,L)),y.setMatrixAt(E,s);let I=Zt(i,16766690,.9,.9);I.position.set(S.x+.1,.16,S.z),$e(i,I.material,"opacity",0,1),i.scene.add(I),b.push(I)}M.castShadow=M.receiveShadow=!0,M.frustumCulled=y.frustumCulled=!1,i.scene.add(M,y),b.length&&i.updaters.push(E=>b.forEach((_,S)=>sn(_,.8+.2*Math.sin(E*1.1+S*2.3))))}function gp(i){let e=i.rand,t=i.mat,n=fp(i),s=[[-1.9,-3.5,0,be.DAIS.y],[2.6,-3.3,0,be.DAIS.y],[4.1,.9,0,be.DAIS.y]];for(let C of[6,12]){let R=(C+.5)*qe/be.ROTUNDA.bays;s.push([Math.sin(R)*(be.WALK.r0+.8),Math.cos(R)*(be.WALK.r0+.8),R,be.WALK.y])}let r=[],o=[],a=[],l=[],c=[],h=[],f=new _e,u=new D,d=new D,m=new D,v=new D,p=[],g=new ut;i.scene.add(g);for(let[C,R,w,N]of s){let B=Bt(C,N,R,$(en([[0,0],[.42,0],[.46,.08],[.36,.16],[.4,.5],[.56,.62],[.5,.7],[.44,.66],[0,.66]],28),t.marble),$(new je(.54,.02,6,40).rotateX(Math.PI/2),t.gold,0,.63,0));B.rotation.y=w,kn(B),g.add(B);for(let F=0;F<150;F++){v.set(e()*2-1,e()*1.3-.2,e()*2-1).normalize();let z=.3+e()*.42,G=C+v.x*z,Y=N+1.15+v.y*z*.9,Q=R+v.z*z,V=.09+e()*.07,j=r.length/3;m.copy(v).add(u.set(e()-.5,e()-.5,e()-.5)).normalize(),u.set(e()-.5,e()-.5,e()-.5).cross(m).normalize(),d.crossVectors(m,u),f.set(F%3?7179089:9413224).multiplyScalar(.82+e()*.3+v.y*.12);for(let[W,he]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(G+(u.x*W+d.x*he)*V,Y+(u.y*W+d.y*he)*V,Q+(u.z*W+d.z*he)*V),o.push(m.x,m.y,m.z),a.push((W*.5+.5)*.5,he*.5+.5),l.push(f.r,f.g,f.b),c.push(et(.2+v.y*.5));h.push(j,j+1,j+2,j,j+2,j+3)}for(let F=0;F<9;F++)v.set(e()*2-1,e()*1.2+.05,e()*2-1).normalize(),p.push([C+v.x*.72,N+1.15+v.y*.7,R+v.z*.72,.085+e()*.05])}Gt(g);let x=new lt;x.setAttribute("position",new Pe(r,3)),x.setAttribute("normal",new Pe(o,3)),x.setAttribute("uv",new Pe(a,2)),x.setAttribute("color",new Pe(l,3)),x.setAttribute("aH",new Pe(c,1)),x.setIndex(h);let M=new gt(x,Dc(new Lt({map:n.map,bumpMap:n.bump,bumpScale:8e-4,roughness:.76,metalness:0,envMap:i.env,envMapIntensity:.25,alphaTest:.42,vertexColors:!0,side:Nt}),i,{bend:.12,glow:.24,self:.11,nightSelf:.045}));M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,M.customDepthMaterial=Dc(new Us({depthPacking:pc,map:n.map,alphaTest:.42}),i,{bend:.12}),i.scene.add(M);let y=[];for(let C=0;C<4;C++){let R=new It(1,7,4,0,qe,0,1.9);R.scale(1-C*.17,.8+C*.12,1-C*.17),R.rotateX((C%2?1:-1)*.25),R.rotateY(C*1.3),y.push(R)}let b=new Pt(Bn(y),new Lt({color:16117475,roughness:.8,metalness:0,envMap:i.env,envMapIntensity:.1,emissive:16773336,emissiveIntensity:0,side:Nt}),p.length);$e(i,b.material,"emissiveIntensity",0,.18);let E=new Qe,_=new Wt,S=new hn,L=new D,I=new D,A=[];p.forEach(([C,R,w,N],B)=>{if(_.setFromEuler(S.set((e()-.5)*.9,e()*qe,(e()-.5)*.9)),E.compose(L.set(C,R,w),_,I.set(N,N,N)),b.setMatrixAt(B,E),B%3===0){let F=Zt(i,16773328,.5,.7);F.position.set(C,R,w),$e(i,F.material,"opacity",0,1),i.scene.add(F),A.push(F)}}),b.castShadow=b.receiveShadow=!0,b.frustumCulled=!1,i.scene.add(b),A.length&&i.updaters.push(C=>A.forEach((R,w)=>sn(R,.75+.25*Math.sin(C*.9+w*1.9))))}var kt=(i,e,t)=>new D(i,e,t),Lc=i=>new $i(i,20).rotateY(Math.PI),My=(i,e)=>e+Math.atan2(Math.sin(i-e),Math.cos(i-e));function xp(i){let e=i.mood.name==="night",t=i.mat,n=e?{x:-be.SHIP.x-1,y:be.SHIP.y,z:be.SHIP.z}:be.SHIP,s=e?.95:-.95,r=Bt(n.x,n.y,n.z);r.rotation.order="YXZ",r.rotation.y=s,i.scene.add(r);let o=i.tex.window.clone();o.repeat.set(7,2.5),o.needsUpdate=!0;let a=i.tex.panel.clone();a.repeat.set(9,3),a.needsUpdate=!0;let l=new Lt({color:16052454,roughness:.36,metalness:.5,map:a,emissive:16771524,emissiveMap:o,emissiveIntensity:1.2});$e(i,l,"emissiveIntensity",1.2,2.4),r.add($(hi([{z:96,w:.6,h:.5},{z:84,w:8,h:4.2,belly:.8},{z:52,w:16,h:8.4,e:3.2,belly:.75},{z:10,w:21,h:11.5,e:3.6,belly:.72},{z:-42,w:23,h:12.5,e:3.6,belly:.72},{z:-76,w:19,h:11,e:3},{z:-92,w:14,h:8.5},{z:-95,w:12.5,h:7.5}],28,5),l)),r.add($(hi([{z:6,w:1.5,h:1,y:11},{z:-12,w:7,h:4.5,y:13.5,e:3},{z:-44,w:8.5,h:6,y:15,e:3},{z:-66,w:6,h:4.6,y:14.5},{z:-74,w:2.5,h:2,y:13}],18,4),l)),r.add($(yt(7,3.4,12,1),t.canopy,0,21.2,-22),$(yt(1.2,16,9,.4),t.hullBig,0,25,-56),$(Et(.25,.4,22,6),t.dark,0,34,-40));let c=[];for(let d of[-1,1]){let m=Bt(d*30,-2,-38);m.add($(hi([{z:44,w:.8,h:.8},{z:30,w:5.5,h:4.6},{z:-20,w:7,h:5.8,e:3},{z:-46,w:6,h:5},{z:-50,w:5.2,h:4.4}],18,4),l)),m.add($(Lc(4.3),t.engine,0,0,-50.2));let v=Zt(i,16769712,44,5);v.position.set(0,0,-53),m.add(v),c.push(v),r.add(m,$(yt(11,2.4,26,.8),t.hullBig,d*22.5,-1,-40),$(Vn([[0,14],[16,-2],[16,-9],[0,-12]],1,.3),t.hullBig,d*36,-2,-52)),d<0&&(r.children[r.children.length-1].scale.x=-1)}for(let[d,m]of[[-6.5,2],[6.5,2],[0,-4]]){r.add($(Lc(3.4),t.engine,d,m,-95.3));let v=Zt(i,16769712,36,5);v.position.set(d,m,-98),r.add(v),c.push(v)}let h=Bt(0,0,26,$(new je(35,2.1,10,72),l),$(new je(35,.7,6,72),t.glowWarm));h.children[1].scale.z=3.2;for(let d=0;d<4;d++){let m=$(yt(1.6,35,1.6,.4),t.hullBig,0,17.5,0),v=new ut;v.rotation.z=d*Math.PI/2+.4,v.add(m),h.add(v)}r.add(h),r.add($(yt(13,.8,30,.3),t.glowWarm,0,-8.2,12),$(yt(17,1.6,34,.5),t.dark,0,-7.6,12));let f=Zt(i,16760944,46,2.6);f.position.set(0,-11,12),r.add(f);let u=[[0,6.4,94,16777215],[24,0,-30,4259712],[-24,0,-30,16728112],[0,45.5,-40,16728112],[36,-2,-64,16777215],[-36,-2,-64,16777215]].map(([d,m,v,p],g)=>{let x=Zt(i,p,9,6);return x.position.set(d,m,v),r.add(x),{l:x,ph:g*.37}});h.userData.moving=!0,Gt(r),Gt(h),i.ship={obj:r,bay:kt(0,-11.4,12),below:kt(0,-46,20)},i.updaters.push(d=>{r.position.y=n.y+Math.sin(d*.21)*2.2+ct(d*.07,3)*1.5,r.rotation.z=ct(d*.05,7)*.02,r.rotation.x=ct(d*.04,9)*.012,r.rotation.y=s+ct(d*.02,5)*.04,h.rotation.z=d*.14,c.forEach((m,v)=>sn(m,.8+.2*ct(d*2.4+v*3,v))),u.forEach(m=>sn(m.l,(d*.8+m.ph)%1<.08?1.5:.1)),sn(f,.85+.15*Math.sin(d*1.3))})}function Sy(i,e){let t=i.mat,n=new ut,s=new ut;n.add(s);let r=i.tex.panel.clone();r.repeat.set(3,1.5),r.needsUpdate=!0;let o=new Lt({color:16184040,roughness:.33,metalness:.45,map:r});s.add($(hi([{z:7.6,w:.12,h:.1,y:-.15},{z:6.2,w:.95,h:.7,y:-.05},{z:3.4,w:1.65,h:1.25,e:2.8},{z:0,w:1.95,h:1.5,e:3.2,belly:.8},{z:-4,w:1.85,h:1.42,e:3.2,belly:.8},{z:-6.6,w:1.3,h:1},{z:-7.3,w:.95,h:.75}],20,5),o)),s.add($(hi([{z:6.5,w:.1,h:.08,y:.22},{z:5.4,w:.72,h:.42,y:.52},{z:4,w:1,h:.56,y:.86},{z:2.7,w:.72,h:.36,y:1.08},{z:2.2,w:.2,h:.1,y:1.16}],14,4),t.canopy));let a=Vn([[1.5,1.6],[6.4,-2.7],[6.4,-4.5],[1.5,-4.9]],.2,.06),l=Vn([[2.2,.5],[6.4,-3.2],[6.4,-3.9],[2.2,-1]],.24,.02);for(let m of[-1,1]){let v=$(a,o,0,-.15,0),p=$(l,e,0,-.15,0);v.rotation.z=p.rotation.z=m*.07,v.scale.x=p.scale.x=m,s.add(v,p);let g=$(Vn([[0,.9],[2.3,-1.7],[2.3,-2.8],[0,-2.4]],.14,.04),o,m*.9,.9,-4.2);g.rotation.z=m*(Math.PI/2-.42),g.scale.x=m,s.add(g),s.add($(yt(.14,1.3,1.9,.05),e,m*6.42,.55,-3.6))}s.add($(yt(.5,.12,5,.05),e,0,1.47,-1.5));let c=[],h=[];for(let m of[-1,1]){let v=Bt(m*3.5,-.1,-2.4);v.add($(Et(.82,.7,3.4,20).rotateX(Math.PI/2),o),$(Et(.88,.88,.3,20).rotateX(Math.PI/2),t.yellow,0,0,1.55),$(Et(.72,.9,.5,20).rotateX(Math.PI/2),t.dark,0,0,-1.8),$(Lc(.66),t.engine,0,0,-2.06));let p=Zt(i,16769712,6.5,5);p.position.set(0,0,-2.5),v.add(p),h.push(p),s.add(v),c.push(v)}for(let[m,v]of[[0,4.6],[-1.5,-3.5],[1.5,-3.5]])s.add($(Et(.07,.07,.9,6),t.dark,m,-1.6,v),$(yt(.5,.12,1.1,.05),t.dark,m,-2.02,v));let f=Zt(i,16777215,2.2,5);f.position.set(0,-1.55,0),s.add(f);let u=Zt(i,16728112,1.6,5),d=Zt(i,4259712,1.6,5);return u.position.set(-6.5,.3,-3.6),d.position.set(6.5,.3,-3.6),s.add(u,d),c.forEach(m=>{m.userData.moving=!0}),Gt(s),c.forEach(Gt),n.rotation.order="YXZ",{g:n,body:s,nac:c,glows:h,strobe:f}}function vp(i){let e=i.mat,t=kt(0,1,0),n=kt(),s=kt(),r=kt(),o=7,a=27,l=6,c=o+a*2+l,h=[];[e.blue,e.yellow].forEach((u,d)=>{let m=Sy(i,u);i.scene.add(m.g);let v=i.pad.spots[d],p=d?-14:12;h.push({...m,spot:v,i:d,phase:d?46:2.5,yaw:new wt(d?2.2:-.6,2.6,1),pitch:new wt(0,5,.9),roll:new wt(0,5,.75),tilt:new wt(1,4,.9),thr:new wt(.1,6,1),park:d?2.2:-.6,sx:p,pos:v.clone(),last:v.clone(),py:0,curve:null})});let f=u=>{let d=i.ship.obj;d.updateMatrixWorld();let m=d.localToWorld(i.ship.bay.clone().add(kt(u.i?4:-4,0,u.i?-6:6))),v=d.localToWorld(i.ship.below.clone().add(kt(u.i?5:-5,0,0))),p=u.spot,g=p.clone().add(kt(0,2.12,0));return new vi([g,g.clone().add(kt(0,5,0)),g.clone().add(kt(u.sx*.12,17,-3)),kt(p.x+u.sx,p.y+34,p.z-60),kt(ot(p.x,v.x,.45)+u.sx*1.6,ot(p.y,v.y,.55)+10,ot(p.z,v.z,.45)),kt(ot(p.x,v.x,.8)+u.sx,v.y-6,ot(p.z,v.z,.82)),v,m],!1,"centripetal")};i.updaters.push((u,d)=>{let m=0;for(let v of h){v.curve||(v.curve=f(v));let p=(u+v.phase)%c,g,x=!0;if(p<o?(g=0,x=!1):p<o+a?g=li((p-o)/a):p<o+a+l?(g=1,x=!1):g=1-li((p-o-a-l)/a),v.curve.getPointAt(et(g),v.pos),!v.init){v.init=!0,v.last.copy(v.pos);let N=v.curve.getTangentAt(et(g,.001,.999)),B=p>o+a?-1:1;x&&Math.hypot(N.x,N.z)>.3&&(v.yaw.x=Math.atan2(N.x*B,N.z*B),v.tilt.x=0),v.py=v.yaw.x}r.subVectors(v.pos,v.last).divideScalar(d),v.last.copy(v.pos);let M=Math.hypot(r.x,r.z),y=v.pos.y-v.spot.y,b=Re(5,24,M),E=M>2.5?Math.atan2(r.x,r.z):g<.5?v.park:v.yaw.x,_=v.yaw.step(My(E,v.yaw.x),d),S=(_-v.py)/d;v.py=_;let L=1-b,I=L*(x?1:0);v.g.position.copy(v.pos),v.g.position.y+=I*(Math.sin(u*1.7+v.i*2)*.16+ct(u*.9,v.i+3)*.12),v.g.rotation.y=_,v.g.rotation.x=v.pitch.step(-Math.atan2(r.y,Math.max(M,10))*b*.7+I*ct(u*.8,v.i+11)*.035,d),v.g.rotation.z=v.roll.step(et(-S*M*.045,-.6,.6)+I*ct(u*.7,v.i+21)*.045,d);let A=v.tilt.step(L,d);v.nac.forEach(N=>{N.rotation.x=-A*Math.PI/2*.92});let C=v.thr.step(x?ot(1,.75,b)+et(r.y*.03,-.2,.4):g<.5?.12:.2,d);v.glows.forEach((N,B)=>sn(N,C*(.9+.1*ct(u*14+B*5,v.i)))),sn(v.strobe,(u*1.1+v.i*.5)%1<.07?1.3:0);let R=x?Re(46,3,y):0;m=Math.max(m,x?Re(120,20,y):0);let w=i.pad.wash[v.i];w.position.set(v.pos.x,v.spot.y+.6,v.pos.z),sn(w,R*C*.45*(.8+.2*ct(u*6,v.i+40))),w.scale.setScalar(7+R*5)}i.pad.activity+=(m-i.pad.activity)*(1-Math.exp(-d*2))})}function by(i){let e=i.mat,t=new ut,n=new ut;t.add(n);let s=new Lt({color:16118248,roughness:.28,metalness:.5});n.add($(hi([{z:5,w:.05,h:.05},{z:3.6,w:.42,h:.3},{z:1.4,w:.85,h:.56},{z:-.8,w:1.1,h:.62,e:3.2},{z:-3.2,w:1,h:.55,e:3.2},{z:-4.4,w:.78,h:.44}],16,5),s)),n.add($(hi([{z:3.3,w:.06,h:.05,y:.2},{z:2.5,w:.36,h:.26,y:.36},{z:1.4,w:.44,h:.3,y:.5},{z:.4,w:.2,h:.12,y:.56}],12,4),e.canopy));let r=Vn([[.75,1.4],[4.3,-3.3],[4.3,-4.2],[.75,-3.9]],.13,.04),o=Vn([[.5,3],[1.7,2.1],[1.7,1.7],[.5,1.9]],.08,.03),a=Vn([[3.3,-2.3],[4.3,-3.3],[4.3,-4.2],[3.3,-4.12]],.16,.02);for(let c of[-1,1]){for(let[f,u]of[[r,e.white],[o,e.white],[a,e.yellow]]){let d=$(f,u);d.scale.x=c,n.add(d)}let h=$(Vn([[0,.6],[1.5,-1],[1.5,-1.8],[0,-1.6]],.09,.03),s,c*.62,.3,-2.6);h.rotation.z=c*(Math.PI/2-.35),h.scale.x=c,n.add(h),n.add($(Et(.3,.36,.5,14).rotateX(Math.PI/2),e.dark,c*.42,0,-4.5),$(Lc(.27),e.engine,c*.42,0,-4.77))}let l=Zt(i,16769712,3.4,3.2);return l.position.set(0,0,-5.2),n.add(l),Gt(n),t.rotation.order="YXZ",{g:t,body:n,glow:l}}function _p(i){let e=new vi([kt(60,120,260),kt(30,72,110),kt(12,47,20),kt(2,31,-60),kt(-4,15,-170),kt(-30,30,-420),kt(-120,110,-800),kt(-300,260,-1300)],!1,"centripetal"),t=9.2,n=27,s=i.opts.firstFlyby??2.4,r=new _e(1,.8,.46).multiplyScalar(.8),o=[0,1].map(m=>{let v=by(i);return i.scene.add(v.g),v.g.visible=!1,{...v,i:m,trails:[new oa(46,.3,r,i.scene),new oa(46,.3,r,i.scene)],roll:new wt(0,9,.7),off:new wt(0,5,.6),last:kt(),pYaw:0}}),a=kt(),l=kt(),c=kt(),h=kt(),f=kt(),u=kt();i.flyby={active:!1,pos:kt(),near:0};let d=-1;i.updaters.push((m,v)=>{let p=Math.floor((m-s)/n),g=m-s-p*n,x=p>=0&&g<t;i.flyby.active=x&&g<t*.62,p!==d&&(d=p,o.forEach(y=>{y.trails.forEach(b=>b.reset()),y.roll.x=y.roll.v=0,y.off.x=9,y.off.v=0}));let M=0;for(let y of o){if(y.g.visible=x,x){let E=et((g-y.i*.16)/t),_=ot(E,E*E,.25);if(e.getPointAt(_,a),e.getTangentAt(_,l),c.crossVectors(l,h.set(0,1,0)).normalize(),h.crossVectors(c,l),y.i){let B=y.off.step(9+Re(.5,.78,_)*90,v);a.addScaledVector(c,-B).addScaledVector(h,-1.6+Re(.5,.8,_)*26+ct(m*1.3,4)*.5)}else a.addScaledVector(h,ct(m*1.1,2)*.35);let S=(a.x-y.last.x)/v,L=(a.y-y.last.y)/v,I=(a.z-y.last.z)/v,A=y.last.lengthSq()===0||g<.05;y.last.copy(a),y.g.position.copy(a);let C=A?Math.atan2(l.x,l.z):Math.atan2(S,I),R=A?0:Math.atan2(Math.sin(C-y.pYaw),Math.cos(C-y.pYaw))/v;y.pYaw=C,y.g.rotation.y=C,y.g.rotation.x=A?-Math.asin(l.y):-Math.atan2(L,Math.hypot(S,I));let w=y.i?Re(.52,.66,_)*-qe:li(et((_-.17)/.13))*qe;y.g.rotation.z=y.roll.step(et(-R*1.6,-1.2,1.2),v)+w,sn(y.glow,1+.25*ct(m*20,y.i)),y.g.updateMatrixWorld(),y.trails[0].push(y.body.localToWorld(f.set(.42,0,-4.9))),y.trails[1].push(y.body.localToWorld(u.set(-.42,0,-4.9)));let N=a.distanceTo(i.camera.position);M=Math.max(M,et(1-N/130)),y.i||(i.flyby.pos.copy(a),a.distanceTo(i.rings.pos)<62&&(i.rings.pulse=1))}else y.last.set(0,0,0);let b=x?1:et(1-(g-t)/.8);(x||g<t+1)&&y.trails.forEach(E=>E.update(i.camera.position,b))}i.flyby.near=M,M>0&&(i.shake=Math.max(i.shake,M*M*1.15),i.gustT=Math.max(i.gustT,M*1.7))})}function Ey(i){let e=i.clone();return e.name="Kitten \u2022 silk",e.vertexColors=!0,e.side=Ii,e.flatShading=e.transparent=!1,e.depthWrite=!0,e.customProgramCacheKey=()=>"kitten-silk",e.onBeforeCompile=t=>{t.vertexShader=`
      attribute vec3 root;
      attribute vec4 strand;
      varying vec2 vNap;
    `+t.vertexShader.replace("#include <begin_vertex>",`
        float u = position.y;
        vec3 transformed = root + strand.xyz * u + normal * (length(strand.xyz) * 0.54 * u * (1.0 - u));
        vNap = position.xy;
      `).replace("#include <project_vertex>",`
        vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
        vec3 across = cross(mvPosition.xyz, mat3(modelViewMatrix) * strand.xyz);
        across *= inversesqrt(max(dot(across, across), 1e-12));
        mvPosition.xyz += across * (position.x * strand.w * length(modelViewMatrix[0].xyz));
        gl_Position = projectionMatrix * mvPosition;
      `),t.fragmentShader=`varying vec2 vNap;
`+t.fragmentShader.replace("#include <opaque_fragment>",`
        // Multisampling may evaluate a fine triangle outside its edges.
        // Bound the interpolation and filter out unresolved bright tips.
        vec2 span = fwidth(vNap);
        float detail = 1.0 - smoothstep(0.45, 2.45, max(span.x, 4.0 * span.y));
        float nap = clamp(vNap.y, 0.0, 1.0);
        float silk = 1.0 - smoothstep(0.02, 0.8, abs(vNap.x));
        float edge = 1.0 - abs(dot(normal, normalize(vViewPosition)));
        outgoingLight *= 1.0 + (nap - 0.55) * (0.155 + 0.129 * detail)
                             + (silk - 0.55) * (0.046 * detail);
        outgoingLight += diffuseColor.rgb * vec3(1.0, 0.81, 0.64)
                       * (0.013 + edge * edge * (0.052 + 0.046 * nap));
        #include <opaque_fragment>
      `)},e}function yp(i,{length:e=.015,density:t=1,flow:n="head",quality:s="high",mask:r=null}={}){let o=i.geometry,a=o.index,{position:l,normal:c,color:h}=o.attributes;if(!a||!c||e<=0||t<=0)return null;let f=s==="low",u=f?12500:s==="mid"?24500:38e3,d=ci(17317+l.count),m=new D,v=m.clone(),p=m.clone(),g=m.clone(),x=m.clone(),M=m.clone(),y=m.clone(),b=new Float64Array(a.count/3),E=0;for(let W=0;W<a.count;W+=3)m.fromBufferAttribute(l,a.getX(W)),v.fromBufferAttribute(l,a.getX(W+1)).sub(m),p.fromBufferAttribute(l,a.getX(W+2)).sub(m),E+=.5*v.cross(p).length(),b[W/3]=E;let _=Math.min(f?24e3:75e3,Math.round(E*t*u));if(!_)return null;let S=new Float32Array(_*3),L=new Float32Array(_*4),I=new Int16Array(_*3),A=new Float32Array(_*3);o.boundingSphere||o.computeBoundingSphere();let C=1/Math.max(.001,o.boundingSphere.radius),R=(f?.00152:s==="mid"?.00108:88e-5)*Math.sqrt(e/.015),w=0,N=0,B,F,z,G,Y,Q=(W,he)=>W.fromBufferAttribute(he,B).multiplyScalar(1-G).addScaledVector(v.fromBufferAttribute(he,F),G-Y).addScaledVector(p.fromBufferAttribute(he,z),Y);for(let W=0;W<_;W++){let he=E*(W+d())/_;for(;b[w]<=he;)w++;B=a.getX(3*w),F=a.getX(3*w+1),z=a.getX(3*w+2),G=Math.sqrt(d()),Y=G*d(),Q(g,l);let{x:xe,y:ce,z:ue}=g,Te=r?et(r(xe,ce,ue)):1;if(Te<=.03||d()>Math.sqrt(Te))continue;Q(x,c).normalize();let tt=1;if(n==="head"){let we=xe*C,Ee=ce*C,De=Re(.22,.82,Math.abs(we))*Re(.28,-.22,Ee),Me=Re(-.23,.36,Ee);M.set(we*1.53,1.64*Me-.53-De*.44,.52),tt=.89+.57*De+.24*Me}else n==="ear"?(M.set(x.x*.28,1,.08),tt=.68):n==="paw"?(M.set(x.x*.22,-1,-.65),tt=.56):M.set(x.x*.38,-1,.42);let Be=Math.sin(86*xe+47*ue+1.8*Math.sin(39*ce)),ke=Math.cos(67*ce-51*ue+1.3*Be),Ke=Be*ke;M.x+=.12*Ke+(d()-.5)*.14,M.y+=.09*ke+(d()-.5)*.13,M.z+=.08*Be+(d()-.5)*.15,M.addScaledVector(x,-M.dot(x)).normalize();let oe=e*tt*Te*(.84+d()*.32+Ke*.08);M.addScaledVector(x,.39+.17*d()+Ke*.04).normalize().multiplyScalar(oe),g.toArray(S,N*3),M.toArray(L,N*4),L[N*4+3]=R*(.85+.3*d())*Math.sqrt(Te),h?Q(y,h):y.setScalar(1),y.multiplyScalar(.942+d()*.116+.047*Ke).toArray(A,N*3),x.multiplyScalar(32767).toArray(I,N*3),N++}if(!N)return null;let V=new Lo;V.setAttribute("position",new Pe(f?[-1,0,0,1,0,0,0,1,0]:[-1,0,0,1,0,0,-.54,.43,0,.54,.43,0,0,1,0],3)),f||V.setIndex([0,1,2,2,1,3,2,3,4]),V.instanceCount=N,V.setAttribute("root",new Yn(S.subarray(0,3*N),3)),V.setAttribute("strand",new Yn(L.subarray(0,4*N),4)),V.setAttribute("normal",new Yn(I.subarray(0,3*N),3,!0)),V.setAttribute("color",new Yn(A.subarray(0,3*N),3)),V.boundingSphere=o.boundingSphere.clone(),V.boundingSphere.radius+=e*2.5;let j=new gt(V,Ey(i.material));return j.name="Kitten fur \u2022 "+n,j.userData.keep=!0,j.castShadow=j.receiveShadow=!1,j.layers.set(1),i.add(j),j}function Mp(i,e){let t={value:new D},n={value:new le(1,0)},s=new Ht({side:Nt,toneMapped:!1});s.customProgramCacheKey=()=>"kitten-eye-v2",s.onBeforeCompile=l=>{l.uniforms.eyeAim=t,l.uniforms.lidState=n,l.vertexShader=`varying vec2 pointOnEye;
`+l.vertexShader.replace("#include <begin_vertex>",`
      float x=position.x;
      float line=position.y;
      float arc=sqrt(max(0.,1.-x*x));
      float apart=lidState.x*arc;
      float mid=(1.-lidState.x)*lidState.y*(1.-x*x);
      float y=mid+line*apart;
      pointOnEye=vec2(x,y);
      vec3 transformed=vec3(.050*x,.045*y,-.022+.014*(x*x+y*y));
    `),l.vertexShader=`uniform vec2 lidState;
`+l.vertexShader,l.fragmentShader=`
      varying vec2 pointOnEye;
      uniform vec2 lidState;
      uniform vec3 eyeAim;
      float softSpot(vec2 delta,vec2 scale) {
        vec2 p=delta/scale;
        return exp(-dot(p,p));
      }
    `+l.fragmentShader.replace("#include <color_fragment>",`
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
    `)};let r=new un(2,2,40,14),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setX(l,Math.sin(o.getX(l)*Math.PI/2));r.boundingSphere=new gi(new D,.07);let a=new gt(r,s);return a.rotation.z=e*.065,a.castShadow=!1,i.add(a),(l,c,h,f,u)=>{t.value.set(.26*et(h,-1,1)-e*.028,.223*et(f,-1,1),.738+.08*u),n.value.set(.082+.918*et(l),c)}}var{PI:wy,abs:Ws,sin:aa,cos:Ty,sqrt:Ay,exp:Ry,pow:ha}=Math,Or=i=>new _e(i),Cy=Or(16773860),la=Or(15371073),Sp=Or(11817255),Ep=Or(16776179),Nc=Or(16744841),wp=Or(16760757),ei=i=>new Lt(i),Py=(i,e,t)=>new D(i,e,t),ca=i=>i*i,Vt=(i,e)=>Ry(-ca(i/e)),bp=(i,e)=>Math.sign(i)*ha(Ws(i),e);function xs(i,e,t=0,n=0,s=0){return e.position.set(t,n,s),i.add(e),e}function vs(i,e,t,...n){let s=xs(i,new gt(e,t),...n);return s.castShadow=!0,s}function yu(i,e,t,n,s,r,o,a,l=28){return vs(i,new It(1,l,Math.ceil(l*.67)).scale(r,o,a),e,t,n,s)}function Mu(i,e,t,n,s=!1){let r=new vi(e.map(a=>Py(...a))),o=new yi(r,16,t,7,!1);if(s){let a=o.attributes.position,l=new D;for(let c=0;c<a.count;c++){let h=Math.floor(c/8)/16;l.fromBufferAttribute(a,c).lerp(r.getPointAt(h),ha(h,1.3)*.94),a.setXYZ(c,l.x,l.y,l.z)}}return vs(i,o,n)}function Oi(i,e){let t=new It(1,i,Math.floor(i*.66)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new _e;for(let a=0;a<n.count;a++){let[l,c,h]=e(n.getX(a),n.getY(a),n.getZ(a),r.copy(Cy));n.setXYZ(a,l,c,h),r.toArray(s,a*3)}t.setAttribute("color",new bt(s,3)),t.computeVertexNormals();let o=t.attributes.normal;for(let a=0;a<o.count;a+=i+1){let l=new D().fromBufferAttribute(o,a).add(new D().fromBufferAttribute(o,a+i)).normalize();for(let c of[a,a+i])o.setXYZ(c,l.x,l.y,l.z)}return t}function Tp(i){let e=i/.276,t=ha(Math.max(0,1-e*e),.462);return[.335*t*(1-.079*e+.072*Vt(e+.19,.38)),.274*t*(1-.05*e)]}function Fr(i,e){let[t,n]=Tp(e),s=Ws(i),r=.035*Vt(s-.054,.072)*Vt(e+.044,.065)+.018*Vt(s-.205,.1)*Vt(e+.065,.116),o=.02*Vt(i,.091)*Vt(e+.105,.057),a=.013*Vt(i,.047)*Vt(e+.024,.079),l=.016*Vt(s-.13,.069)*Vt(e-.005,.062);return-n*ha(Math.max(0,1-ha(s/Math.max(t,1e-5),2.18)),1/2.18)-r-o-a+l}function Iy(i,e,t,n){let s=e*.276,[r,o]=Tp(s),a=Math.hypot(i,t)||1,l=r*bp(i/a,2/2.18),c=Ws(l),h=s,f=t<0?Fr(l,h):o*bp(t/a,2/2.18),u=.021+.273*ca(et((.118-h)/.247))+.005*aa(44*h+l*19),d=Re(-.069,.082,c-u)+Re(.081,.209,h)+Re(-.21,.085,f),m=et(d)*Re(-.113,.048,h+.048*Re(-.17,.06,f));n.lerp(la,m);let v=Vt(c-.072-.26*h,.022)*Re(.025,.22,h)+Vt(c-.15-.16*h,.019)*Re(.046,.208,h)+Vt(h-.032+.24*(c-.25),.012)*Re(.2,.32,c)+Vt(h+.017+.18*(c-.25),.014)*Re(.21,.33,c);if(n.lerp(Sp,et(v)*.36*m),f<0){let p=Ay(ca((c-.128)/.063)+ca((h-.005)/.061));n.lerp(Ep,Vt(c-.05,.106)*Vt(h+.085,.065)),n.lerp(Nc,.84*Vt(c-.179,.077)*Vt(h+.061,.044)),n.lerp(wp,.42*Vt(c,.045)*Vt(h+.035,.026)),n.lerp(Sp,.65*Re(1.36,.67,p));let x=Math.atan2(h+.045,c+.014)*78+11*c+3*aa(h*38);n.multiplyScalar(1+m*.03*(aa(x)+.62*Ty(2.9*x)))}return n.multiplyScalar(.76+.24*Re(-.25,-.115,h)),[l,h,f]}function Dy(i){return Oi(56,(e,t,n,s)=>{let r=.5+.5*t,o=.158*(1-.66*r),a=Ws(e),l=n<0?Re(.82,.58,a)*Re(.15,.33,r)*Re(.97,.73,r):0;return s.lerp(la,.98).lerp(wp,l).lerp(Nc,l*Vt(r-.44,.27)*.83),s.multiplyScalar(1-l*(.17+.17*Vt(a-.43,.2))*Re(.93,.21,r)),s.lerp(Ep,.55*Re(.47,.23,r)*Re(.7,.25,a)),[e*o+i*(.093*r+.018*r*r),t*.122,n*(.098-.043*r)+.04*l-.044*r]})}function Ap({quality:i="high",scarfMaterial:e=null}={}){let t=new ut,n=xs(t,new ut,0,.644,-.058),s=ei({vertexColors:!0,roughness:.91,metalness:0}),r=ei({color:16622494,roughness:.58}),o=ei({color:9061702,roughness:.7}),a=(A,C,R,w="body",N=.018,B=1,F=null)=>{let z=vs(A,C,s,...R);return yp(z,{length:N,density:B,flow:w,quality:i,mask:F}),z};a(n,Oi(152,Iy),[0,0,0],"head",.023,1.45,(A,C,R)=>{if(R>-.12)return 1;let w=.17+.83*Re(.041,.073,Math.hypot(Ws(A)-.128,C-.005)),N=Re(.026,.083,Math.hypot(A,C+.05));return Math.min(w,.055+.945*N)});let l=[],c=[],h=[],f=ei({color:16774636,roughness:.74,transparent:!0,opacity:.86}),u=ei({color:14719620});for(let A of[-1,1]){let C=xs(n,new ut,A*.17,.146,.001),R=a(C,Dy(A),[0,.045,0],"ear",.022,1.45,(F,z,G)=>G<-.011?.72:1);R.rotation.y=-A*.105,c.push(C);let w=A*.125,N=.001,B=xs(n,new ut,w,N,Fr(w,N)-.006);B.rotation.y=-A*.32,B.rotation.x=-.075,l.push(Mp(B,A));for(let F=0;F<3;F++){let z=.086+F*.013,G=-.048-.011*F;yu(n,u,A*z,G,Fr(z,G)-.007,.0026,.002,.0017,10);let Y=.047-F*.039,Q=Mu(n,[[A*(z+.023),G,Fr(z+.023,G)-.005],[A*.237,G+.57*Y,-.286],[A*.324,G+.9*Y,-.263],[A*(.384-.012*F),G+Y-.024,-.231]],.00155,f,!0);Q.castShadow=!1}}let d=-.033,m=Fr(0,d)-.008,v=vs(n,Oi(40,(A,C,R,w)=>{w.setHex(16552849).lerp(Nc,.6*Re(.5,-.75,C));let N=Vt(Ws(A)-.54,.19)*Vt(C+.12,.44);return w.multiplyScalar(1-.68*N),[A*.024*(1+.46*C),C*.014+.0018*A*A,R*.013+.0037*N]}),ei({vertexColors:!0,roughness:.48}),0,d,m);v.rotation.x=-.17;let p=xs(n,new ut,0,-.057,Fr(0,-.057)-.01),g=[Mu(p,[[0,.017,.002],[0,.009,0],[0,0,-.003]],.0021,o)];for(let A of[-1,1])g.push(Mu(p,[[0,0,-.003],[A*.011,-.009,-.004],[A*.023,-.011,-.002],[A*.033,-.008,-.001]],.0021,o,!0));let x=xs(p,new ut);vs(x,Oi(42,(A,C,R,w)=>(w.setHex(6168101).lerp(Nc,Re(.49,.99,Math.hypot(A,C))*.64+.2*Re(.3,-.72,C)),[A*.05*(1-.15*C),C*.074,R*.013+.022*C*C])),ei({vertexColors:!0,roughness:.8}),0,-.052,-.004),vs(x,Oi(32,(A,C,R,w)=>(w.setHex(16417413).multiplyScalar(.75+.25*Re(.6,-.6,C)-.14*Vt(A,.1)),[A*.036,C*.042,R*.011])),ei({vertexColors:!0,roughness:.6}),0,-.088,-.012),x.visible=!1,a(t,Oi(68,(A,C,R,w)=>(w.lerp(la,.92*Re(.04,.18,.19*R+.06*A+.04*C)),w.multiplyScalar(.5+.5*Re(-.91,-.54,C)*Re(.68,.14,C)),[A*(.243-.032*C),C*.271,R*(.212-.009*C)])),[0,.257,.032],"body",.021);for(let A of[-1,1]){a(t,Oi(38,(R,w,N,B)=>(B.lerp(la,.77*Re(-.44,.4,N)),B.multiplyScalar(.7+.22*w),[R*.115,w*.139,N*.164])),[A*.183,.144,.033],"body",.018,.7),a(t,Oi(34,(R,w,N,B)=>(B.multiplyScalar(.54+.46*Re(-.87,.16,w)),[R*.091,w*.071,N*.105])),[A*.21,.052,-.124],"paw",.014,.9);let C=xs(t,new ut,A*.113,.341,-.12);a(C,Oi(52,(R,w,N,B)=>{let F=1-.09*w+.06*Vt(w+.72,.24);return B.multiplyScalar(1-.44*Re(-.3,.93,w)-.13*Re(-.47,-.95,w)).lerp(la,.78*Vt(w-.042+.29*R*A,.235)*Re(-.75,.65,R*A+.34)),[R*.094*F,w*.16,N*.089*F+w*.044-.028*ca(Math.min(0,w))]}),[0,-.137,-.052],"paw",.017),a(C,Oi(54,(R,w,N,B)=>{let F=Vt(Ws(R)-.32,.081)*Re(.24,-.8,N)*Re(.77,.34,w);return B.multiplyScalar(1-.1*F-.19*Re(.24,.94,w)-.23*Re(-.48,-1,w)),[R*.095,w*.076+.003*F,N*.084+.009*F-.008*Vt(R,.35)]}),[0,-.258,-.147],"paw",.017,1.22),h.push(C)}let M=e||ei({color:16756261,roughness:.73});for(let[A,C,R,w]of[[.197,.03,.389,.124],[.195,.04,.426,-.126]]){let N=vs(t,new je(A,C,18,74).rotateX(wy/2),M,0,R,-.008);N.scale.set(1.11,.91,1.08),N.rotation.z=w,N.rotation.x=-.06;let B=N.geometry,F=B.attributes.position;for(let z=0;z<F.count;z++){let G=Math.atan2(F.getX(z),-F.getZ(z));F.setY(z,F.getY(z)+.004*aa(6*G+w*9)+.003*aa(4*G))}B.computeVertexNormals()}let y=xs(t,new ut,.014,.376,-.265);y.rotation.set(-.17,-.1,0),y.scale.setScalar(.9);let b=ei({color:16760904,metalness:.48,roughness:.26}),E=ei({color:1849424,metalness:.39,roughness:.22});yu(y,b,0,0,0,.045,.046,.015),yu(y,E,0,0,-.006,.038,.038,.014);let _=new Hn;_.moveTo(0,.033),_.quadraticCurveTo(.003,.003,.03,0),_.quadraticCurveTo(.003,-.003,0,-.033),_.quadraticCurveTo(-.003,-.003,-.03,0),_.quadraticCurveTo(-.003,.003,0,.033);let S=ei({color:16771745,emissive:16760136,emissiveIntensity:1.1,roughness:.32});vs(y,new _i(_,{depth:.003,bevelThickness:.001,bevelSize:.001,bevelSegments:3}),S,0,0,-.024);let L=ei({vertexColors:!0,roughness:.87});function I(A,C=0,R=0,w=0,N=0,B=0,F=0){for(let z=0;z<2;z++){let G=et(Math.max(C*1.18,R*1.14,z?B:0)),Y=A*(1-G);l[z](Y,R>.5?-.185:.21+.11*G,w,N,F)}g.forEach(z=>z.visible=R<.28),x.visible=R>.14,x.scale.set(Math.max(.02,R),Math.max(.02,R),1),S.emissiveIntensity=1.12+1.7*C}return{torso:t,head:n,eyes:l,ears:c,legs:h,pin:y,expression:I,tailFur:L}}var Uc=class{constructor({cols:e,rows:t,wrap:n=!1,rest:s,material:r,windK:o=5,gravity:a=5.5,drag:l=.02,lift:c=.25,scale:h=1}){this.cols=e,this.rows=t,this.wrap=n,this.windK=o,this.gravity=a,this.drag=l,this.lift=c;let f=this.n=e*t;this.rest=[];for(let x=0;x<t;x++)for(let M=0;M<e;M++)this.rest.push(s(M,x));this.p=new Float32Array(f*3),this.q=new Float32Array(f*3);let u=(x,M)=>M*e+(x+e)%e,d=[],m=(x,M,y)=>d.push(x,M,this.rest[x].distanceTo(this.rest[M])*h,y);for(let x=0;x<t;x++)for(let M=0;M<e;M++){let y=n||M<e-1,b=n||M<e-2;y&&m(u(M,x),u(M+1,x),1),x<t-1&&m(u(M,x),u(M,x+1),1),y&&x<t-1&&(m(u(M,x),u(M+1,x+1),.6),m(u(M+1,x),u(M,x+1),.6)),b&&m(u(M,x),u(M+2,x),.3),x<t-2&&m(u(M,x),u(M,x+2),.3)}this.cons=d;let v=[],p=[];for(let x=0;x<t-1;x++)for(let M=0;M<(n?e:e-1);M++){let y=u(M,x),b=u(M+1,x),E=u(M,x+1),_=u(M+1,x+1);v.push(y,E,b,b,E,_)}for(let x=0;x<t;x++)for(let M=0;M<e;M++)p.push(M/(e-1),x/(t-1));let g=new lt;g.setAttribute("position",new bt(this.p,3)),g.setAttribute("uv",new Pe(p,2)),g.setIndex(v),g.computeVertexNormals(),this.mesh=new gt(g,r),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this._v=new D,this.ready=!1,this.elapsed=0}step(e,t,n,s,r,o){let{p:a,q:l,n:c,cols:h,rest:f,cons:u}=this,d=this._v,m=this.mesh.geometry.attributes.normal.array;if(!this.ready){for(let x=0;x<c;x++)d.copy(f[x]).applyMatrix4(t),a[x*3]=l[x*3]=d.x,a[x*3+1]=l[x*3+1]=d.y,a[x*3+2]=l[x*3+2]=d.z;this.ready=!0}if(this.elapsed+=e,this.elapsed<1/60-1e-8){this.mesh.geometry.attributes.position.needsUpdate=!0;return}e=this.elapsed,this.elapsed=0;let v=et(Math.ceil(e/.011),1,4),p=e/v,g=1-this.drag;for(let x=0;x<v;x++){for(let M=h;M<c;M++){let y=M*3,b=(a[y]-l[y])*g,E=(a[y+1]-l[y+1])*g,_=(a[y+2]-l[y+2])*g,S=ct(o*2.3+M*.37,M%7)*1.4,L=n.x-b/p,I=n.y+S-E/p,A=n.z-_/p,C=(m[y]*L+m[y+1]*I+m[y+2]*A)*this.windK;l[y]=a[y],l[y+1]=a[y+1],l[y+2]=a[y+2],a[y]+=b+(m[y]*C+L*this.lift)*p*p,a[y+1]+=E+(m[y+1]*C-this.gravity+Math.abs(L)*this.lift*.35)*p*p,a[y+2]+=_+(m[y+2]*C+A*this.lift)*p*p}for(let M=0;M<h;M++)d.copy(f[M]).applyMatrix4(t),a[M*3]=d.x,a[M*3+1]=d.y,a[M*3+2]=d.z;for(let M=0;M<5;M++){for(let y=0;y<u.length;y+=4){let b=u[y]*3,E=u[y+1]*3,_=a[E]-a[b],S=a[E+1]-a[b+1],L=a[E+2]-a[b+2],I=Math.hypot(_,S,L)||1e-6,A=(I-u[y+2])/I*u[y+3],C=u[y]<h,R=u[y+1]<h,w=C?0:R?1:.5,N=R?0:C?1:.5;a[b]+=_*A*w,a[b+1]+=S*A*w,a[b+2]+=L*A*w,a[E]-=_*A*N,a[E+1]-=S*A*N,a[E+2]-=L*A*N}for(let y=h;y<c;y++){let b=y*3;for(let E=0;E<s.length;E+=4){let _=a[b]-s[E],S=a[b+1]-s[E+1],L=a[b+2]-s[E+2],I=s[E+3],A=_*_+S*S+L*L;if(A<I*I){let C=Math.sqrt(A),R=C>1e-6?_/C:0,w=C>1e-6?S/C:0,N=C>1e-6?L/C:1,B=I-C,F=R*B,z=w*B,G=N*B;a[b]+=F,a[b+1]+=z,a[b+2]+=G,l[b]+=F,l[b+1]+=z,l[b+2]+=G;let Y=Math.min(0,(a[b]-l[b])*R+(a[b+1]-l[b+1])*w+(a[b+2]-l[b+2])*N);l[b]+=R*Y,l[b+1]+=w*Y,l[b+2]+=N*Y}}a[b+1]<r&&(a[b+1]=r,l[b+1]=Math.min(l[b+1],r))}}}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}};function Ly(i){let e=document.createElement("canvas");e.width=128,e.height=512;let t=e.getContext("2d");t.fillStyle="#f0e9db",t.fillRect(0,0,e.width,e.height),t.strokeStyle="rgba(116, 86, 34, 0.1)",t.lineWidth=1,t.beginPath();for(let s=1;s<e.width;s+=4)t.moveTo(s,0),t.lineTo(s,e.height);for(let s=1;s<e.height;s+=4)t.moveTo(0,s),t.lineTo(e.width,s);t.stroke(),t.fillStyle="rgba(119, 86, 30, 0.2)",t.fillRect(3,0,2,e.height),t.fillRect(e.width-5,0,2,e.height),t.strokeStyle="#fff9e9",t.lineWidth=1.5,t.setLineDash([4,5]),t.beginPath();for(let s of[8,e.width-8])t.moveTo(s,0),t.lineTo(s,e.height);t.moveTo(8,e.height-12),t.lineTo(e.width-8,e.height-12),t.stroke();let n=new si(e);return n.colorSpace=rn,n.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy()),n}function Rp(i){let t=(se=>new Lt(se))({color:15776058,map:Ly(i.renderer),roughness:.74,side:Nt}),n=be.CAT,s=n.y,r=1.18,o=0,a=Bt(n.x,s-.012,n.z);a.rotation.y=.2,a.scale.setScalar(r),i.scene.add(a);let l=Ap({quality:i.Q.low?"low":"mid",scarfMaterial:t}),{torso:c,head:h,legs:f,tailFur:u}=l,d=l.ears.map((se,pe)=>({e:se,s:pe*2-1,sp:new wt(0,90,.28)}));a.add(c);let m=new gt(new un(1.07,.84).rotateX(-Math.PI/2),new Ht({color:4269883,transparent:!0,opacity:.68,depthWrite:!1,map:i.tex.glow}));m.position.set(0,.015,-.034),a.add(m);let v=26,p=20,g=v-1,x=g*p,M=x+1,y=new lt,b=new Float32Array((M+1)*3),E=[],_=new Float32Array(v*3),S=new Float32Array(v);for(let se=0;se<g-1;se++)for(let pe=0;pe<p;pe++){let U=se*p+pe,T=se*p+(pe+1)%p,X=U+p,fe=T+p;E.push(U,T,X,T,fe,X)}for(let se=0;se<p;se++)E.push((g-1)*p+se,(g-1)*p+(se+1)%p,x),E.push(M,(se+1)%p,se);y.setAttribute("position",new bt(b,3)),y.setIndex(E);let L=new Float32Array(b.length);for(let se=0;se<M+1;se++){let pe=se===M?0:Math.floor(se/p)/(v-1);new _e(15701586).lerp(new _e(12277293),.57*Math.pow(.5+.5*Math.sin(24*pe),5)).lerp(new _e(16772566),Re(.69,.78,pe)).toArray(L,3*se)}y.setAttribute("color",new bt(L,3));let I=new gt(y,u);I.name="Cat tail",I.frustumCulled=!1,a.add(I);let A=new D,C=new D,R=new D;I.castShadow=!0;let w=(se,pe,U)=>new D(se,pe,U),N=new Uc({cols:7,rows:21,material:t,windK:6.2,gravity:3.4,drag:.02,lift:.5,scale:r,rest:(se,pe)=>w(-.11+se/6*.12,.418-pe/20*.56,.19+pe/20*.168)}),B=new Uc({cols:7,rows:17,material:t,windK:6.2,gravity:3.4,drag:.02,lift:.5,scale:r,rest:(se,pe)=>w(-.03+se/6*.12,.414-pe/16*.42,.202+pe/16*.14)});N.mesh.name="Scarf tail A",B.mesh.name="Scarf tail B",N.mesh.receiveShadow=B.mesh.receiveShadow=!1,i.scene.add(N.mesh,B.mesh);let F=[[h,0,0,0,.29],[c,0,.44,-.02,.2],[c,0,.27,.02,.252],[c,.17,.14,.05,.16],[c,-.17,.14,.05,.16]],z=new Float32Array((F.length+v)*4),G=new D,Y=()=>{F.forEach(([se,pe,U,T,X],fe)=>{G.set(pe,U,T),se.localToWorld(G),z[fe*4]=G.x,z[fe*4+1]=G.y,z[fe*4+2]=G.z,z[fe*4+3]=X*r+.008});for(let se=0;se<v;se++){G.fromArray(_,se*3).applyMatrix4(a.matrixWorld);let pe=(F.length+se)*4;z[pe]=G.x,z[pe+1]=G.y,z[pe+2]=G.z,z[pe+3]=S[se]*r+.012}return z},Q=i.mat,V=new ut,j=new ut;V.add(j),i.scene.add(V),j.add($(new It(.1,24,16),Q.white),$(new je(.108,.012,8,32).rotateX(Math.PI/2),Q.blue)),j.add($(new It(.088,20,12,0,qe,0,.75).rotateX(-Math.PI/2),Q.canopy,0,.005,-.022));let W=Zt(i,16765503,.13,3.4);W.position.set(0,.01,-.115),j.add(W);for(let se of[-1,1]){let pe=$(new hs(.026,.085,10),Q.white,se*.07,.105,.02);pe.rotation.z=-se*.5,j.add(pe)}let he=Zt(i,16767392,.3,.5);he.position.y=-.1,j.add(he),V.traverse(se=>{se.isMesh&&(se.castShadow=se.receiveShadow=!0)}),Gt(j);let xe=new Ac(w(n.x-.7,s+1.6,n.z+.1),26,.5),ce=new wt(0,12,.6),ue=new wt(0,5,.6),Te=new wt(0,3,1),tt=new wt(0,12,.72),Be=new wt(.05,12,.72),ke=new wt(0,8,.6),Ke=new wt(0,5,.9),oe=new wt(0,15,.58),we=new wt(0,5,.9),Ee=new wt(0,30,.5),De=new wt(0,40,.35),Me=new D,Ze=new D,ze=new D,ht=new D,Je=new D,pt=0,H=0,vt=2.5,it=1.5,_t=0,ye=new Kn(16774890,7,8,2);$e(i,ye,"color",16774890,16770246),$e(i,ye,"intensity",7,9),ye.name="Cat soft key",ye.position.set(n.x-1.4,s+2.1,n.z+2.3);let St=new Kn(16775406,1.8,6,2);$e(i,St,"color",16775406,15002367),$e(i,St,"intensity",1.8,2.5),St.name="Cat soft fill",St.position.set(n.x+1.6,s+1.5,n.z-1.8),i.scene.add(ye,St),i.hero={obj:a,head:h,tail:I,scarves:[N.mesh,B.mesh],clothColliders:z},i.updaters.push((se,pe)=>{let U=i.uGust.value,T=Te.step(ct(se*.085,1),pe),X=Math.sin(se*1.7),fe=ct(se*.11,3)*.36-.02,re=.2+ct(se*.09,4)*.1,ve=0;if(i.catClose&&(fe=-.5+ct(se*.2,4)*.15,re=.34+ct(se*.2,8)*.08),i.flyby&&i.flyby.active){h.getWorldPosition(Ze),ze.subVectors(i.flyby.pos,Ze);let Ue=a.rotation.y,He=ze.x*Math.cos(Ue)-ze.z*Math.sin(Ue),Ae=ze.x*Math.sin(Ue)+ze.z*Math.cos(Ue);fe=et(Math.atan2(-He,-Ae),-1.9,1.9),re=et(Math.atan2(ze.y,Math.hypot(He,Ae)),-.3,.85),ve=1}ve&&!_t&&(De.v+=2.2),_t=ve;let Z=we.step(ve,pe),q=De.step(0,pe);c.scale.set(1+X*.012-q*.05,1+X*.008+q*.08,1+X*.02-q*.05),c.rotation.set(-.03-U*.05,Ke.step(fe*.22,pe),T*.03),h.rotation.set(Be.step(re*.8,pe),tt.step(fe-Ke.x,pe),ke.step(ct(se*.17,6)*.14+(ve?.12*Math.sign(fe||1):0),pe),"YXZ"),it-=pe,it<0&&(it=1.2+i.rand()*4.5,d[i.rand()<.5?0:1].sp.v+=9);let J=Ee.step(ve*.28-U*.3,pe);for(let Ue of d){let He=Ue.sp.step(0,pe);Ue.e.rotation.set(-J-Math.abs(He)*.35,0,-Ue.s*(He*.4-U*.12))}vt-=pe,vt<0&&(vt=2+i.rand()*4,H=.16),H=Math.max(0,H-pe);let ae=H>0?Math.abs(H/.16-.5)*2:1,O=Re(0,.76,1-Math.abs(se%32-19.4)/1.17)*(1-Z),ie=et(-1.9*(fe-h.rotation.y-Ke.x)+ct(se*.57,15)*.32,-1,1),te=et(1.7*(re-h.rotation.x)+ct(se*.47,21)*.23,-1,1);l.expression(ae,0,O,ie,te,0,.34+Z*.48),h.rotation.x+=O*.22;let me=oe.step(ve,pe);f[0].rotation.set(ct(se*.3,7)*.03,0,0),f[1].rotation.set(me*2.1+me*Math.sin(se*7)*.12,0,me*.25),pt+=pe*ot(1.5,6,Z);let ge=ot(.3+.5*Re(-.3,.5,ct(se*.13,12)),1,Z),[Se]=Ur(n.x,n.z,se,U);Je.set(0,.1,.24),A.set(1,0,0);for(let Ue=0;Ue<v;Ue++){let He=Ue/(v-1),Ae=ot(.75,1.72,Re(0,.55,He))+He*He*He*.9,Tt=.69*Re(.07,.75,He)+.72*ge*Math.pow(He,1.25)*Math.sin(pt-He*3.4)+Se*.12*He+T*.3*He;R.set(Math.sin(Tt),Math.sin(Ae)*Math.cos(Tt),Math.cos(Ae)*Math.cos(Tt)),C.crossVectors(R,A).normalize(),A.crossVectors(C,R).normalize();let Le=ot(.068,.089,Re(0,.7,He))*(He>.82?Math.sqrt(Math.max(0,1-Math.pow((He-.82)/.18,2))):1)*(He<.06?.6+He*6.6:1);if(Je.toArray(_,Ue*3),S[Ue]=Le,Ue===0&&Je.toArray(b,M*3),Ue===v-1){Je.toArray(b,x*3);continue}for(let Ve=0;Ve<p;Ve++){let At=Ve/p*qe,pn=Math.cos(At)*Le,_n=Math.sin(At)*Le,mn=(Ue*p+Ve)*3;b[mn]=Je.x+A.x*pn+C.x*_n,b[mn+1]=Je.y+A.y*pn+C.y*_n,b[mn+2]=Je.z+A.z*pn+C.z*_n}Je.addScaledVector(R,.027)}y.attributes.position.needsUpdate=!0,y.computeVertexNormals(),a.updateMatrixWorld(!0);let[Fe,st]=Ur(n.x,n.z,se,U);Me.set(Fe*4.2,.25+U*.8,st*4.2);let de=s+o+.01;Y(),N.step(pe,c.matrixWorld,Me,z,de,se+5),B.step(pe,c.matrixWorld,Me,z,de,se+9),ht.set(-.62+Math.sin(se*.4)*.16,1.02+Math.sin(se*.9)*.05+ve*.4,.06+Math.cos(se*.31)*.14),a.localToWorld(ht),V.position.copy(xe.step(ht,pe)),V.rotation.y=a.rotation.y+ce.step(tt.x+Ke.x+Math.sin(se*.5)*.3,pe)+ue.step(ve*qe,pe),j.rotation.x=-Be.x*.8+et(xe.v.z*.25,-.5,.5),j.rotation.z=et(-xe.v.x*.3,-.5,.5),sn(W,Math.sin(se*.7+1)>.992?.1:1),sn(he,.8+.2*Math.sin(se*8)),i.uPush.value[1].set(n.x,n.z,1.5,.55)})}function Ny(i,e){let t=new ut;t.add($(hi([{z:2.9,w:.08,h:.08},{z:2.1,w:.62,h:.42},{z:.4,w:.93,h:.65},{z:-1.6,w:.83,h:.52},{z:-2.4,w:.43,h:.32}],16,3),e)),t.add($(hi([{z:1.85,w:.08,h:.04,y:.34},{z:.95,w:.52,h:.26,y:.52,e:3},{z:-.45,w:.55,h:.2,y:.55,e:3},{z:-1.15,w:.12,h:.035,y:.47}],12,3),i.canopy));let n=Vn([[.7,.9],[2.8,-.8],[2.6,-1.5],[.7,-1.5]],.09,.025),s=Vn([[.28,-1.63],[1.35,-2.03],[1.25,-2.49],[.25,-2.33]],.07,.02),r=hi([{z:-.42,w:.23,h:.23},{z:-.72,w:.31,h:.29},{z:-1.65,w:.29,h:.27},{z:-2.25,w:.22,h:.22}],12,2);for(let o of[-1,1]){let a=$(n,e,0,-.2,0);a.scale.x=o,t.add(a);let l=$(s,e,0,.25,0);l.scale.x=o,t.add(l),t.add($(r,e,o*1.4,-.15,0)),t.add($(new $i(.22,12),i.canopy,o*1.4,-.15,-.415)),t.add($(new je(.22,.035,6,16),i.goldSoft,o*1.4,-.15,-2.25))}return t.add($(Vn([[.28,-.82],[1.2,-1.94],[1.18,-2.18],[.26,-2.38]],.1,.018).rotateZ(Math.PI/2),e)),t.add($(Vn([[.55,-1.145],[1.17,-1.9],[1.17,-1.98],[.55,-1.225]],.115,.008).rotateZ(Math.PI/2),i.goldSoft)),Gt(t)}function Uy(i,e){let t=new ut;t.add($(yt(2,.85,10.8,.2),i.canopy,0,-.45,0)),t.add($(yt(3.4,1.2,2.4,.3),e,0,.1,4.35)),t.add($(yt(2.65,.43,.1,.05),i.canopy,0,.38,5.57));for(let n of[-2.8,0,2.55])t.add($(yt(3.6,1.85,2.2,.16),e,0,.75,n)),t.add($(yt(3.72,.1,.18,.03),i.goldSoft,0,1.69,n));for(let n of[-1,1])t.add($(yt(.5,.4,7.1,.1),i.goldSoft,n*2.35,-.1,-.9)),t.add($(Et(.56,.67,4.7,16).rotateX(Math.PI/2),e,n*2.75,-.25,-1.8)),t.add($(new je(.58,.08,6,20),i.canopy,n*2.75,-.25,-4.2));return Gt(t)}function Fy(i){let e=new ut;e.add($(new It(.9,32,24),i.white)),e.add($(new je(.972,.09,10,48).rotateX(Math.PI/2),i.goldSoft));let t=new Ns([[0,-.6],[.08,-.5],[.18,-.37],[.25,-.24],[.27,-.145],[.265,-.105],[.235,-.05],[.19,.025],[.14,.1],[.085,.166],[.045,.207],[.022,.225],[0,.232]].map(([n,s])=>new le(n,s)),28).scale(1,1,.65);for(let n of[-1,1]){let s=$(t,i.white,n*.55,.895,.13);s.rotation.z=-n*.15,e.add(s)}return Gt(e)}function Cp(i){let e=i.mat,t=new ut,n={nav:1.15};$e(i,n,"nav",1.15,2),t.name="Exterior activity",i.scene.add(t);let s=new Lt({color:8560041,map:i.tex.panel,roughness:.42,metalness:.25}),r=new Lt({color:7440791,map:i.tex.panel,roughness:.5,metalness:.28}),o=1,a={commuters:i.Q.low?3:4,cargo:1,maintenance:i.Q.low?0:1},l=[{name:"water",z:-40,curve:5,altitude:1.15,span:58,period:54,direction:1},{name:"near-air",z:-43,curve:4,altitude:9.2,span:64,period:24,direction:1},{name:"far-air",z:-68,curve:6,altitude:16.2,span:82,period:36,direction:-1},{name:"courier",z:-54,curve:4,altitude:12.8,span:70,period:19,direction:-1}],c=[],h=(A,C,R)=>{let w=A.children.filter(N=>N.isMesh).map(N=>{let B=new Pt(N.geometry,N.material,C);return B.name=R,B.instanceMatrix.setUsage(ks),B.frustumCulled=!1,t.add(B),c.push(B),B});return{count:C,meshes:w}},f=h(Ny(e,s),a.commuters,"Commuter and water-skiff fleet"),u=h(Uy(e,r),a.cargo,"Cargo carriers"),d=a.maintenance?h(Fy(e),a.maintenance,"Maintenance craft"):null,m=[],v=[],p=(A,C,R,w,N,B)=>{let F={kind:A,fleet:C,index:R,scale:w,position:new D,heading:0,...B};return F.lights=N.map(([z,G,Y,Q,V])=>{let j={point:new D(z,G,Y),color:Q,radius:V,index:v.length,phase:R*.71};return v.push(j),j}),m.push(F),F};for(let A=0;A<a.commuters;A++){let C=A<o,R=A,w=l[R];p(C?"water-skiff":"commuter",f,A,C?1.03:R===3?.95:1.18,[[-1.4,-.15,-2.3,16763783,.22],[1.4,-.15,-2.3,16763783,.22],[0,.98,-1.65,12051684,.11]],{phase:R*.083+.09,period:w.period,lane:w,skiff:C})}for(let A=0;A<a.cargo;A++)p("cargo",u,A,.95+A%2*.1,[[-2.75,-.25,-4.25,16761985,.42],[2.75,-.25,-4.25,16761985,.42],[0,1.95,2.55,14083547,.18]],{phase:.12+A/a.cargo,period:70,lane:{z:-82,curve:7,altitude:6.3,span:90,direction:-1}});let g=[{centre:[-22,7.1,-37],radius:4.5},{centre:[5.5,12,-42],radius:3.2},{centre:[-6.5,6.7,-38],radius:3},{centre:[be.DOCK.x,11,be.DOCK.z+8],radius:12},{centre:[be.FALLS.x+18,22,be.FALLS.z+13],radius:5}];for(let A=0;A<a.maintenance;A++){let C=A*2,R=g[C];p("maintenance",d,A,C<3?1.15:1.05,[],{phase:C*2.2,period:23+C*5,centre:new D(...R.centre),radius:R.radius})}let x=new Pt(new It(1,8,6),new Ht({color:16777215}),v.length);x.name="Exterior navigation lights",x.instanceMatrix.setUsage(ks),x.frustumCulled=!1,t.add(x);let M=m.filter(A=>A.skiff),y=new Pt(new un(2.8,9).rotateX(-Math.PI/2),new Ht({map:i.tex.glow,color:13951968,transparent:!0,opacity:.2,depthWrite:!1,side:Nt}),M.length);$e(i,y.material,"opacity",.2,.1),y.name="Water-skiff wakes",y.instanceMatrix.setUsage(ks),y.frustumCulled=!1,t.add(y);let b=new on,E=new on,_=new _e,S=i.exterior={root:t,vehicles:m,counts:a,lanes:l,drawCalls:c.length+2,minRadius:1/0,time:0},L=A=>{for(let C of v)_.set(C.color).multiplyScalar(n.nav*(.9+.1*Math.sin(A*2.3+C.phase))),x.setColorAt(C.index,_);x.instanceColor.needsUpdate=!0},I=A=>{S.time=A,S.minRadius=1/0;let C=0;for(let R of m){let w,N=0,B,F=0;if(R.lane){let z=R.lane,G=(A/R.period+R.phase)%1,Y=G*qe;R.position.set(z.direction*(G*2-1)*z.span,z.altitude+Math.sin(Y*2)*(R.skiff?.045:.25),z.z+Math.sin(Y)*z.curve),w=z.direction*z.span*2,B=Math.cos(Y)*z.curve*qe,N=R.skiff?0:Math.cos(Y*2)*Math.PI,F=R.skiff?0:Math.sin(Y)*z.direction*(R.kind==="cargo"?.018:.055)}else{let z=A/R.period*qe+R.phase;R.position.set(R.centre.x+Math.sin(z)*R.radius,R.centre.y+Math.sin(z*2)*1.1,R.centre.z+Math.cos(z)*R.radius*.55),w=-Math.sin(z),B=-Math.cos(z),F=Math.sin(z*1.7)*.035}R.heading=Math.atan2(w,B),b.position.copy(R.position),b.rotation.set(-Math.atan2(N,Math.hypot(w,B)),R.heading,F,"YXZ"),b.scale.setScalar(R.scale),b.updateMatrix(),R.fleet.meshes.forEach(z=>z.setMatrixAt(R.index,b.matrix)),S.minRadius=Math.min(S.minRadius,Math.hypot(R.position.x,R.position.z));for(let z of R.lights)E.position.copy(z.point).applyMatrix4(b.matrix),E.rotation.set(0,0,0),E.scale.setScalar(z.radius*R.scale),E.updateMatrix(),x.setMatrixAt(z.index,E.matrix);R.skiff&&(E.position.set(R.position.x-Math.sin(R.heading)*6.2,.065,R.position.z-Math.cos(R.heading)*6.2),E.rotation.set(0,R.heading,0),E.scale.set(1,1,.9+Math.sin(A*1.4+R.index)*.08),E.updateMatrix(),y.setMatrixAt(C++,E.matrix))}c.forEach(R=>{R.instanceMatrix.needsUpdate=!0}),L(A),x.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=!0};return I(0),i.updaters.push(I),i.moodBindings.push(()=>L(i.uTime.value)),S}function Pp(i){let e=i.mat,t=be.DAIS,n=Bt(t.x,0,t.z);n.name="Marble workbench";let s=new Lt({color:15788247,roughness:.88,metalness:0}),r=new Lt({color:13222839,roughness:.86,metalness:0}),o=new Lt({color:16770491,roughness:.65,metalness:0,emissive:16766624,emissiveIntensity:.12});$e(i,o,"emissiveIntensity",.12,.45);let a=(b,E,_,S,L=e.goldSoft,I=8)=>{let A=new D(...E),C=new D(..._),R=C.clone().sub(A),w=$(Et(S,S,R.length(),I),L);return w.position.copy(A).add(C).multiplyScalar(.5),w.quaternion.setFromUnitVectors(new D(0,1,0),R.normalize()),b.add(w),w};n.add($(en([[t.r-.02,t.y-.07],[t.r+.018,t.y-.045],[t.r+.018,t.y-.025],[t.r-.018,t.y],[t.r-.05,t.y],[t.r-.02,t.y-.07]],96),e.marble));for(let b=0;b<12;b++){let E=(b+.5)*Math.PI/6,_=3.69,S=$(new Zn(.012,.003,1.06),r,Math.sin(E)*_,t.y+.0015,Math.cos(E)*_);S.rotation.y=E,n.add(S)}let l=new Hn;l.moveTo(-2.5,1.9),l.bezierCurveTo(-1.25,2.72,1.25,2.72,2.5,1.9),l.lineTo(2.6,2.76),l.bezierCurveTo(1.3,3.62,-1.3,3.62,-2.6,2.76),l.closePath();let c=t.y+.91,h=.14,f=c+h+.018,u=new _i(l,{depth:h,bevelEnabled:!0,bevelSize:.022,bevelThickness:.018,bevelSegments:2,curveSegments:28}).rotateX(-Math.PI/2);n.add($(u,e.marble,0,c,0));for(let b of[-1.66,1.66])n.add($(en([[0,0],[.43,0],[.43,.055],[.36,.1],[0,.1]],24),e.marble,b,t.y,-2.67)),n.add($(Et(.27,.31,.73,24),e.marbleFlute,b,t.y+.465,-2.67)),n.add($(Et(.37,.3,.1,24),e.marble,b,t.y+.85,-2.67)),n.add($(Et(.315,.315,.017,24),e.goldSoft,b,t.y+.12,-2.67));let d=new Sr(new D(-2.5,f-.075,-1.9),new D(-1.25,f-.075,-2.72),new D(1.25,f-.075,-2.72),new D(2.5,f-.075,-1.9));n.add($(new yi(d,48,.009,6,!1),e.goldSoft));let m=Bt(-.25,f+.118,-2.96);m.rotation.x=.24,m.rotation.y=-.08,m.add($(yt(1.18,.032,.84,.012),e.seam)),m.add($(yt(1.13,.012,.79,.006),s,0,.022,0));for(let b of[-.39,.39])m.add($(yt(.085,.012,.045,.006),e.goldSoft,b,.035,-.365));let v=.031;for(let b of[.22,.31])m.add($(new je(b,.0018,4,48).rotateX(Math.PI/2),e.seam,0,v,0));a(m,[-.42,v,0],[.42,v,0],.0016,e.seam,4),a(m,[0,v,-.33],[0,v,.33],.0016,e.seam,4);let p=[[-.25,.08],[-.13,-.14],[.04,-.08],[.19,-.23],[.25,.03],[.1,.18]];for(let b=0;b<p.length;b++){let[E,_]=p[b];m.add($(Et(b%2?.008:.011,b%2?.008:.011,.0015,8),e.seam,E,v+.002,_)),b&&a(m,[p[b-1][0],v+.001,p[b-1][1]],[E,v+.001,_],.002,e.seam,4)}n.add(m),n.add($(yt(.82,.17,.095,.012),e.marble,-.25,f+.085,-3.27));let g=Bt(1.05,f,-2.8);g.rotation.y=-.17,g.add($(yt(.83,.055,.55,.035),e.marble,0,.028,0)),g.add($(yt(.73,.008,.45,.025),e.seam,0,.057,0)),a(g,[.04,.075,-.15],[-.13,.075,.17],.011),a(g,[.04,.075,-.15],[.23,.075,.17],.011),g.add($(Et(.028,.028,.014,12),e.goldSoft,.04,.077,-.15)),a(g,[-.27,.073,-.13],[-.27,.073,.16],.013),n.add(g);let x=Bt(-.3,f+.012,-2.54);x.rotation.y=.05,x.add($(yt(.63,.012,.065,.004),e.goldSoft));for(let b=0;b<17;b++)x.add($(new Zn(.0025,.001,b%4?.013:.025),e.seam,-.28+b*.035,.0068,-.015));n.add(x);let M=Bt(-1.55,f,-3.05);M.add($(en([[0,0],[.18,0],[.18,.035],[.14,.065],[0,.065]],24),e.marble)),a(M,[0,.055,0],[0,.61,0],.023),a(M,[0,.61,0],[.5,.78,.16],.02),M.add($(new It(.045,12,8),e.goldSoft,0,.61,0)),M.add($(en([[0,.18],[.065,.18],[.16,.035],[.18,0],[.165,0],[.065,.14],[0,.14]],24),e.marble,.5,.6,.16)),M.add($(new je(.174,.008,6,32).rotateX(Math.PI/2),e.goldSoft,.5,.605,.16)),M.add($(Et(.146,.146,.008,24),o,.5,.618,.16));let y=new Kn(16766881,.25,2.4,2);return $e(i,y,"intensity",.25,1.5),y.position.set(.5,.56,.16),M.add(y),n.add(M),kn(n,!0,!0),i.scene.add(Gt(n)),n}var Oc=0,Oy=1,By=new D,Ip=new Uo,Su=new Ln,Dp=new D,Fc=new mi,Bc=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new zc,this.unassigned=new zc,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new bu(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){let l=new D;l.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),t.push(l)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,s=t.length;n<s;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){let l=n[o],c=l.distanceToPoint(e.origin),h=l.normal.dot(e.direction);if(c>0&&h>=0)return null;let f=h!==0?-c/h:0;if(!(f<=0)&&(h>0?r=Math.min(f,r):s=Math.max(f,s),s>r))return null}return s!==-1/0?e.at(s,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,By)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0)if(t===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;t.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,t):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,s=this.tolerance,r=null;for(let o=0;o<e.length;o++){let a=e[o];if(a.mark===Oc){let l=a.distanceToPoint(t.point);if(l>s&&(s=l,r=a),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(t,r),t=n}while(t!==null)}return this}_computeExtremes(){let e=new D,t=new D,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let a=this.vertices[r],l=a.point;for(let c=0;c<3;c++)l.getComponent(c)<e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),n[c]=a);for(let c=0;c<3;c++)l.getComponent(c)>t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),s[c]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:s}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,s=t.max,r=0,o=0;for(let u=0;u<3;u++){let d=s[u].point.getComponent(u)-n[u].point.getComponent(u);d>r&&(r=d,o=u)}let a=n[o],l=s[o],c,h;r=0,Ip.set(a.point,l.point);for(let u=0,d=this.vertices.length;u<d;u++){let m=e[u];if(m!==a&&m!==l){Ip.closestPointToPoint(m.point,!0,Dp);let v=Dp.distanceToSquared(m.point);v>r&&(r=v,c=m)}}r=-1,Su.setFromCoplanarPoints(a.point,l.point,c.point);for(let u=0,d=this.vertices.length;u<d;u++){let m=e[u];if(m!==a&&m!==l&&m!==c){let v=Math.abs(Su.distanceToPoint(m.point));v>r&&(r=v,h=m)}}let f=[];if(Su.distanceToPoint(h.point)<0){f.push(wi.create(a,l,c),wi.create(h,l,a),wi.create(h,c,l),wi.create(h,a,c));for(let u=0;u<3;u++){let d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge(d)),f[u+1].getEdge(1).setTwin(f[d+1].getEdge(0))}}else{f.push(wi.create(a,c,l),wi.create(h,a,l),wi.create(h,l,c),wi.create(h,c,a));for(let u=0;u<3;u++){let d=(u+1)%3;f[u+1].getEdge(2).setTwin(f[0].getEdge((3-u)%3)),f[u+1].getEdge(0).setTwin(f[d+1].getEdge(1))}}for(let u=0;u<4;u++)this.faces.push(f[u]);for(let u=0,d=e.length;u<d;u++){let m=e[u];if(m!==a&&m!==l&&m!==c&&m!==h){r=this.tolerance;let v=null;for(let p=0;p<4;p++){let g=this.faces[p].distanceToPoint(m.point);g>r&&(r=g,v=this.faces[p])}v!==null&&this._addVertexToFace(m,v)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Oc&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>t&&(t=r,e=s),s=s.next}while(s!==null&&s.face===n);return e}}_computeHorizon(e,t,n,s){this._deleteFaceVertices(n),n.mark=Oy;let r;t===null?r=t=n.getEdge(0):r=t.next;do{let o=r.twin,a=o.face;a.mark===Oc&&(a.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,o,a,s):s.push(r)),r=r.next}while(r!==t);return this}_addAdjoiningFace(e,t){let n=wi.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,s=null;for(let r=0;r<t.length;r++){let o=t[r],a=this._addAdjoiningFace(e,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},wi=class i{constructor(){this.normal=new D,this.midpoint=new D,this.area=0,this.constant=0,this.outside=null,this.mark=Oc,this.edge=null}static create(e,t,n){let s=new i,r=new ua(e,s),o=new ua(t,s),a=new ua(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Fc.set(e.point,t.point,n.point),Fc.getNormal(this.normal),Fc.getMidpoint(this.midpoint),this.area=Fc.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},ua=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},bu=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},zc=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}};var Hc=class extends lt{constructor(e=[]){super();let t=[],n=[],r=new Bc().setFromPoints(e).faces;for(let o=0;o<r.length;o++){let a=r[o],l=a.edge;do{let c=l.head().point;t.push(c.x,c.y,c.z),n.push(a.normal.x,a.normal.y,a.normal.z),l=l.next}while(l!==a.edge)}this.setAttribute("position",new Pe(t,3)),this.setAttribute("normal",new Pe(n,3))}};var Lp=(i,e,t,n)=>{let s=[i/2,e/2,t/2],r=[];for(let a of[-1,1])for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<3;h++)r.push(new D(...s.map((f,u)=>[a,l,c][u]*(f-(u===h?0:n)))));let o=new Hc(r);return o.setAttribute("uv",new bt(new Float32Array(o.attributes.position.count*2),2)),o},da=i=>{let e=i.map(n=>(n.attributes.color||n.setAttribute("color",new bt(new Float32Array(n.attributes.position.count*3).fill(1),3)),n.index?n.toNonIndexed():n)),t=Bn(e,!1);return t.computeBoundingSphere(),t},wu=(i,e,t)=>new yi(new vi(i.map(n=>new D(...n))),t?10:16,e,4,!1);function Eu(i,e,t,n){let s=n?8:12,r=[],o=[],a=[],l=[[-1,0],[-.62,.62],[0,1],[.62,.62],[1,0],[.62,-.18],[0,-.18],[-.62,-.18]];for(let h=0;h<=s;h++){let f=h/s,u=f===1?.015:.16+Math.pow(Math.sin(Math.PI*f),.66)*.84,d=i*.5*u*(.82+.18*Math.cos(f*Math.PI*10)),m=e*(.025*f+.1*f**3);for(let[v,p]of l){r.push(v*d,f*e,m+p*(t+i*.13*Math.sin(f*Math.PI)));let g=(p<0?.81:.93+p*.07)-.065*(1-f)**3;a.push(g,g,g)}if(h<s)for(let v=0;v<8;v++){let p=h*8+v,g=h*8+(v+1)%8;o.push(p,g,p+8,g,g+8,p+8)}}for(let h=1;h<7;h++)o.push(0,h+1,h),o.push(s*8,s*8+h,s*8+h+1);let c=new lt;return c.setAttribute("position",new Pe(r,3)),c.setAttribute("color",new Pe(a,3)),c.setAttribute("uv",new bt(new Float32Array(r.length/3*2),2)),c.setIndex(o),c.computeVertexNormals(),c}function Np(i,e){let n=[],s=new It(1,e?6:8,e?4:5),r=s.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){let l=r.getY(a),c=.72+.28*l,h=.9+.1*r.getZ(a)-.035*(1-l)*.5;o.set([h,h,h],a*3),r.setXYZ(a,r.getX(a)*i*.27*c,(l+1)*i*.4,r.getZ(a)*i*.16)}s.setAttribute("color",new bt(o,3)),s.computeVertexNormals();for(let a=0;a<6;a++)n.push(s.clone().translate(0,i*.08,i*.07).rotateZ(a/6*qe));return n.push(new $n(i*.24,i*.29,i*.16,12).rotateX(Math.PI/2).translate(0,0,i*.2)),n.push(new je(i,i*.055,4,e?16:24)),da(n)}function Up(i,e){let t=[],n=e?18:30;for(let s=0;s<=n;s++){let r=s/n,o=r*Math.PI*2.15,a=i*(1-r*.84);t.push([Math.cos(o)*a,Math.sin(o)*a,Math.sin(r*Math.PI)*i*.13])}return wu(t,i*.14,e)}function Fp(i){let e=i.mat,t=!!i.Q.low,n=be.ROTUNDA.r,s=be.ROTUNDA.bays,r=qe/s,o=i.dome?.capY??be.WALK.y+6.42,a=i.dome?.spring??o+.62,l=i.dome?.wallTop??a+3.85,c=i.dome?.ra??2.75,h=n*Math.cos(r/2),f=e.marbleWall.clone(),u=e.goldSoft;f.onBeforeCompile=e.marbleWall.onBeforeCompile,f.customProgramCacheKey=e.marbleWall.customProgramCacheKey,f.vertexColors=!0,f.roughness=Math.min(.72,e.marbleWall.roughness+.035),$e(i,f,"roughness",.495,.645),$e(i,f,"envMapIntensity",.35*nt.day.env,.35*nt.night.env);let d=new ut;d.name="Carved architectural ornament",i.scene.add(d);let m=new Qe,v=(V,j,W,he)=>{j.vertexColors&&!V.attributes.color&&V.setAttribute("color",new bt(new Float32Array(V.attributes.position.count*3).fill(1),3));let xe=new Pt(V,j,W);for(let ce=0;ce<W;ce++){let[ue,Te,tt,Be]=he(ce);m.makeRotationY(Be),m.setPosition(ue,Te,tt),xe.setMatrixAt(ce,m)}return xe.receiveShadow=!0,xe.frustumCulled=!1,d.add(xe),xe},p=V=>{let j=V*r;return[Math.sin(j)*h,0,Math.cos(j)*h,j]},g=[],x=[],M=[],y=[];for(let[V,j,W]of[[c+.19,.055,-.54],[c+.36,.033,-.535]])M.push(new je(V,j,5,t?24:36,Math.PI).translate(0,a,W));let b=t?13:19;for(let V=0;V<b;V++){let j=(V+.5)/b*Math.PI;M.push(Lp(.115,.18,.055,.015).rotateZ(j-Math.PI/2).translate(Math.cos(j)*(c+.285),a+Math.sin(j)*(c+.285),-.535))}y.push(new je(c+.4,.009,4,t?36:56,Math.PI).translate(0,a,-.537));let E=Np(.27,t),_=Eu(.24,.63,.045,t);for(let V of[-1,1]){M.push(E.clone().rotateY(Math.PI).translate(V*2.42,a+2.68,-.52)),M.push(wu([[V*.65,a+3.3,-.55],[V*1.3,a+3.15,-.58],[V*1.72,a+2.81,-.56],[V*2.14,a+2.67,-.55]],.026,t));for(let[j,W,he]of[[1.25,2.91,-.7],[1.73,2.65,.7],[2.75,1.95,-.26]])M.push(_.clone().rotateY(Math.PI).rotateZ(V*he).translate(V*j,a+W,-.52));y.push(new je(.09,.008,4,20).translate(V*2.42,a+2.68,-.6))}v(da(M),f,s,p),v(da(y),u,s,p);let S=[],L=t?6:8,I=Eu(.33,.59,.047,t),A=I.attributes.position;for(let V=0;V<A.count;V++)A.setZ(V,A.getZ(V)+Math.max(0,A.getY(V))*.36);I.computeVertexNormals();for(let V=0;V<L;V++){let j=V/L*qe;S.push(I.clone().translate(0,o-.015,.47).rotateY(j))}let C=Up(.145,t),R=t?2:4;for(let V=0;V<R;V++)for(let j of[-1,1])S.push(C.clone().rotateZ(j<0?Math.PI:0).translate(j*.25,o+.39,.65).rotateY(V/R*qe));S.push(new je(.51,.028,4,24).rotateX(Math.PI/2).translate(0,o+.04,0)),v(da(S),f,s,V=>{let j=(V+.5)*r;return[Math.sin(j)*n,0,Math.cos(j)*n,j]});let w=s*(t?6:10),N=Lp(.27,.23,.23,.018);v(N,f,w,V=>{let j=(V+.5)/w*qe;return[Math.sin(j)*(n-.74),l+.19,Math.cos(j)*(n-.74),j]});let B=s*(t?2:3);v(Np(.19,t),f,B,V=>{let j=(V+.5)/B*qe;return[Math.sin(j)*(n-.99),l+.65,Math.cos(j)*(n-.99),j+Math.PI]});for(let[V,j,W]of[[n-.78,l+.38,.038],[n-1.04,l+.96,.03]])g.push(new je(V,W,6,t?112:192).rotateX(Math.PI/2).translate(0,j,0));let F=be.GLOBE,z=be.DAIS.y,G=Eu(.27,.51,.04,t),Y=G.attributes.position;for(let V=0;V<Y.count;V++)Y.setZ(V,Y.getZ(V)-Math.max(0,Y.getY(V))*.32);G.computeVertexNormals();let Q=t?8:12;for(let V=0;V<Q;V++){let j=V/Q*qe;g.push(G.clone().translate(0,.14,.68).rotateY(j).translate(F.x,z,F.z))}for(let V=0;V<4;V++){let j=V/4*qe;g.push(wu([[0,.58,.35],[0,.79,.49],[0,1.05,.57],[0,1.27,.58],[0,1.38,.62]],.047,t).rotateY(j).translate(F.x,z,F.z)),g.push(Up(.12,t).translate(0,1.05,.59).rotateY(j).translate(F.x,z,F.z))}g.push(new je(.81,.035,6,48).rotateX(Math.PI/2).translate(F.x,z+.13,F.z)),x.push(new je(.715,.011,5,48).rotateX(Math.PI/2).translate(F.x,z+.305,F.z)),x.push(new je(.585,.009,5,48).rotateX(Math.PI/2).translate(F.x,z+1.32,F.z));for(let[V,j]of[[g,f],[x,u]]){let W=new gt(da(V),j);W.receiveShadow=!0,W.castShadow=j===f&&!t,d.add(W)}return d}var fa=i=>(i.layers.set(1),i);function Op(i){let e=i.Q.low?200:560,t=new Float32Array(e*3),n=new Float32Array(e),s=i.rand;for(let l=0;l<e;l++)t[l*3]=s()*30,t[l*3+1]=s()*11,t[l*3+2]=s()*24,n[l]=s();let r=new lt;r.setAttribute("position",new bt(t,3)),r.setAttribute("aSeed",new bt(n,1));let o=new Xt({transparent:!0,depthWrite:!1,blending:bn,fog:!1,uniforms:{uTime:i.uTime,uGust:i.uGust,uNight:i.uNight,uOrg:{value:new D(-15,.2,-7)},uPx:{value:1}},vertexShader:`
      attribute float aSeed; uniform float uTime; uniform float uGust; uniform vec3 uOrg; uniform float uPx; varying float vA; varying vec3 vDir;
      void main(){
        float sp = 0.5 + aSeed * 0.9;
        vec3 p = position + vec3(uTime * sp * 0.22, sin(uTime * 0.3 * sp + aSeed * 40.0) * 0.5 + uTime * 0.05, -uTime * sp * 0.08);
        p += vec3(sin(uTime * 0.7 + aSeed * 90.0), cos(uTime * 0.9 + aSeed * 50.0), sin(uTime * 0.5 + aSeed * 70.0)) * 0.3;
        p = mod(p, vec3(30.0, 11.0, 24.0)) + uOrg;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float tw = 0.55 + 0.45 * sin(uTime * (1.5 + aSeed * 3.0) + aSeed * 30.0);
        gl_PointSize = uPx * (0.016 + aSeed * 0.028) / -mv.z;
        vec3 e = min(p - uOrg, uOrg + vec3(30.0, 11.0, 24.0) - p);
        vA = tw * smoothstep(0.0, 2.0, min(e.x, min(e.y * 2.0, e.z))) * smoothstep(0.6, 2.5, -mv.z);
        vDir = normalize(p - cameraPosition);
      }`,fragmentShader:`
      varying float vA; varying vec3 vDir;
      ${Sc}
      void main(){
        float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d); a *= a;
        float sun = pow(max(dot(vDir, SUN), 0.0), 6.0);
        vec3 tint = mix(vec3(1.0, 0.84, 0.55) * (0.22 + sun * 2.4), vec3(0.62, 0.74, 1.0) * (0.12 + sun * 1.2), uNight);
        gl_FragColor = vec4(tint * a * vA, 1.0);
      }`}),a=fa(new cs(r,o));a.frustumCulled=!1,a.renderOrder=7,i.scene.add(a),i.onResize.push((l,c,h)=>{o.uniforms.uPx.value=c*h*1.2})}function Bp(i){let e=i.Q.low?50:120,t=Math.round(e*.78),n=i.rand,s=y=>{let _=[],S=[],L=[],I=[];for(let C=0;C<=16;C++){let R=C/16,w=Math.sin(Math.PI*R),N=y?.045*Math.pow(w,.86)*(1+.018*Math.sin(R*Math.PI*16)):.058*Math.pow(w,.58)*(.62+.38*R);for(let B=0;B<=8;B++){let F=B/8,z=F*2-1,G=z*N*(1+.055*z*Math.sin(R*Math.PI)),Y=(R-.5)*(y?.205:.17),Q=y?.014*w*(1-Math.abs(z))+.012*R*R+.003*z*Math.sin(R*qe):.025*z*z*Math.sin(R*Math.PI*.9)+.016*R*R*R+.0025*Math.sin(R*Math.PI*5+z)*z*z;if(_.push(G,Y,Q),S.push(F,R),y){let V=Math.exp(-z*z*45)*w;L.push(.78+.18*R+V*.12,.83+.14*R+V*.1,.7+.24*R+V*.1)}else{let V=Math.abs(z)*w;L.push(ot(.7,1,R),ot(.49,.96,R)-V*.035,ot(.66,.99,R))}}}for(let C=0;C<16;C++)for(let R=0;R<8;R++){let w=C*9+R,N=w+1,B=w+8+1,F=B+1;I.push(w,N,B,N,F,B)}let A=new lt;return A.setAttribute("position",new Pe(_,3)),A.setAttribute("uv",new Pe(S,2)),A.setAttribute("color",new Pe(L,3)),A.setIndex(I),A.computeVertexNormals(),A},r=y=>{let b=new us({color:16777215,vertexColors:!0,side:Nt,transparent:!0,opacity:y?.94:.88,depthWrite:!1,emissive:y?4282157:7819362,emissiveIntensity:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return $e(i,b,"emissiveIntensity",.02,.08),b.forceSinglePass=!0,b},o=fa(new Pt(s(!1),r(!1),t)),a=fa(new Pt(s(!0),r(!0),e-t));o.name="Falling blossom petals",a.name="Falling vine leaves";for(let y of[o,a])y.frustumCulled=!1,y.instanceMatrix.setUsage(ks),i.scene.add(y);let l=[[],[]],c=new D,h=i.scene.children.find(y=>y.isMesh&&!y.isInstancedMesh&&y.geometry?.hasAttribute("aH")&&y.geometry?.hasAttribute("color"));if(h){h.updateMatrixWorld(!0);let y=h.geometry.getAttribute("position"),b=h.geometry.getAttribute("color"),E=h.geometry.getAttribute("aH");for(let _=0;_+3<y.count;_+=16){let S=E.getX(_);if(S<.22)continue;c.set(0,0,0);for(let I=0;I<4;I++)c.add(new D().fromBufferAttribute(y,_+I));if(c.multiplyScalar(.25).applyMatrix4(h.matrixWorld),c.z>be.CAM.z-2.5||c.y<3)continue;let L=b.getY(_)>b.getX(_)*1.08&&b.getY(_)>b.getZ(_)*1.12;l[L?1:0].push({x:c.x,y:c.y,z:c.z,flex:S})}}for(let y of l)if(!y.length)for(let b=0;b<18;b++){let E=(b+.5)/18*qe,_=be.ROTUNDA.r-1.15,S=Math.cos(E)*_;S<be.CAM.z-2.5&&y.push({x:Math.sin(E)*_,y:(i.dome?.wallTop||12)-2.7,z:S,flex:.6})}let f=[[16045540,15390453,16180953,15713493],[9678706,11647870,8234107,12699546]],u=[],d=new Qe,m=new Wt,v=new hn,p=new D,g=new D,x=new _e,M=(y,b,E=0)=>{let _=l[y.leaf?1:0],S=_[Math.floor(n()*_.length)],[L,I]=Ur(S.x*.35+S.y*.2,S.z*.35+S.y*.2,E,i.uGust.value),A=S.flex*S.flex*.5;if(y.x=S.x+L*A,y.y=S.y,y.z=S.z+I*A,y.vx=0,y.vy=0,y.vz=0,y.life=22+n()*16,y.ph=n()*90,y.sp=1.2+n()*2.4,y.size=.78+n()*.52,b){let C=n()*y.life*.9;y.y=Math.max(ta(y.x,y.z)+.04,y.y-C*.6),y.x+=Math.min(C,14)*.25,y.z-=Math.min(C,14)*.08,y.life-=C}};for(let y=0;y<e;y++){let b=y>=t,E=b?a:o,_=b?y-t:y,S={leaf:b,inst:E,index:_};M(S,!0),u.push(S);let L=f[b?1:0];E.setColorAt(_,x.set(L[Math.floor(n()*L.length)]))}i.updaters.push((y,b)=>{let E=i.uGust.value;for(let _ of u){_.life-=b,_.life<0&&M(_,!1,y);let S=ta(_.x,_.z),L=_.y<=S+.041,[I,A]=Ur(_.x,_.z,y,E),C=1-Math.exp(-b*1.6);if(L)_.y=S+.04,_.vy=0,_.vx+=(I*.05-_.vx)*C,_.vz+=(A*.05-_.vz)*C,E>.6&&S>.1&&(_.y+=.06);else{let w=I*.7+Math.sin(y*1.3+_.ph)*.5,N=A*.7+Math.cos(y*1.1+_.ph)*.5,B=-.5+Math.sin(y*2.1+_.ph)*.4+E*.9;_.vx+=(w-_.vx)*C,_.vy+=(B-_.vy)*C,_.vz+=(N-_.vz)*C}_.x+=_.vx*b,_.y=Math.max(_.y+_.vy*b,ta(_.x,_.z)+.04),_.z+=_.vz*b;let R=et(_.life/2.5);L?v.set(-Math.PI/2+Math.sin(y*.8+_.ph)*.05,0,_.ph+y*.03):v.set(y*_.sp+_.ph+Math.sin(y*_.sp*2.4+_.ph)*.28,y*_.sp*.7+_.ph*2+Math.atan2(_.vx,_.vz)*.25,_.ph+Math.sin(y*_.sp+_.ph)*.3+E*.3),m.setFromEuler(v),d.compose(g.set(_.x,_.y,_.z),m,p.setScalar(R*_.size)),_.inst.setMatrixAt(_.index,d)}o.instanceMatrix.needsUpdate=a.instanceMatrix.needsUpdate=!0})}function zp(i,e,t,n){let s=a=>{let l=new lt,c=t,h=[[0,0,.2],[0,0,-.16],[a*.55,0,.1],[a,0,-.1],[a*.5,0,-.1]].map(([f,u,d])=>[f*c,u,d*c]);return l.setAttribute("position",new Pe([h[0],h[1],h[2],h[1],h[4],h[2],h[2],h[4],h[3]].flat(),3)),l.computeVertexNormals(),l},r=new Pt(s(1),n,e),o=new Pt(s(-1),n,e);return r.frustumCulled=o.frustumCulled=!1,i.scene.add(r,o),[r,o]}function Hp(i){let e=i.Q.low?10:20,t=i.mood.name==="night"?ci(74031):i.rand,n=new Ht({color:16513266,side:Nt,transparent:!0,depthWrite:!1});$e(i,n,"opacity",1,0);let[s,r]=zp(i,e,1.1,n),o=[];for(let m=0;m<e;m++)o.push({ph:t()*.9-(m>e*.65?2.6:0),r:30+t()*24,h:t()*9,f:5.5+t()*2.5,s:t()*50});let a=new Qe,l=new Wt,c=new Wt,h=new hn(0,0,0,"YXZ"),f=new D,u=new D(1,1,1),d=new D(0,0,1);i.updaters.push(m=>{let v=-8+Math.sin(m*.05)*34,p=-150+Math.cos(m*.04)*26,g=13;for(let x=0;x<e;x++){let M=o[x],y=m*.2+M.ph+ct(m*.1,M.s)*.25,b=M.r+ct(m*.13,M.s+3)*9;f.set(v+Math.cos(y)*b,g+M.h+ct(m*.17,M.s+7)*4,p+Math.sin(y)*b*.75);let E=et(ct(m*.22,M.s+11)*2+.4),_=Math.sin(m*M.f+M.s)*ot(.75,.12,E)+.12;h.set(ct(m*.3,M.s)*.12,Math.atan2(-Math.sin(y),Math.cos(y)*.75),-.35),l.setFromEuler(h),c.setFromAxisAngle(d,_),a.compose(f,c.premultiply(l),u),s.setMatrixAt(x,a),c.setFromAxisAngle(d,-_),a.compose(f,c.premultiply(l),u),r.setMatrixAt(x,a)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0})}function Gp(i){let t=i.mood.name==="night"?ci(74032):i.rand,n=new us({color:16777215,emissive:16777215,emissiveIntensity:.3,side:Nt,transparent:!0,depthWrite:!1});$e(i,n,"opacity",1,0);let[s,r]=zp(i,6,.075,n);fa(s),fa(r);let o=new _e,a=[16765503,16777215,16771496,16774390,16777215,16765503],l=[];for(let g=0;g<6;g++)l.push({x:-3.5+t()*8,z:4.5+t()*6.5,s:t()*80}),s.setColorAt(g,o.set(a[g])),r.setColorAt(g,o);let c=new Qe,h=new Wt,f=new Wt,u=new hn(0,0,0,"YXZ"),d=new D,m=new D(1,1,1),v=new D(0,0,1),p=l.map(()=>new D);i.updaters.push(g=>{for(let x=0;x<6;x++){let M=l[x],y=M.x+ct(g*.23,M.s)*2.6+ct(g*1.1,M.s+2)*.35,b=M.z+ct(g*.19,M.s+5)*2.2+ct(g*1.3,M.s+9)*.3,E=et(ct(g*.12,M.s+20)*3-1.2),_=ta(y,b)+ot(.7+ct(g*.5,M.s+13)*.4+Math.abs(Math.sin(g*9+M.s))*.06,.1,E);d.set(y,_,b);let S=Math.atan2(y-p[x].x,b-p[x].z);p[x].copy(d);let L=ot(Math.sin(g*22+M.s)*1+.35,1.1+Math.sin(g*2+M.s)*.25,E);u.set(-.25,S,0),h.setFromEuler(u),f.setFromAxisAngle(v,L),c.compose(d,f.premultiply(h),m),s.setMatrixAt(x,c),f.setFromAxisAngle(v,-L),c.compose(d,f.premultiply(h),m),r.setMatrixAt(x,c)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0})}function kp(i){let e=i.Q.low?26:48,t=i.mood.name==="night"?i.rand:ci(74033),n=new Float32Array(e*3),s=new Float32Array(e*3),r=[];for(;r.length<e;){let l=t()*qe,c=5.5+t()*9.5,h=Math.sin(l)*c,f=Math.cos(l)*c*.9+1;Math.hypot(h-be.CAM.x,f-be.CAM.z)<5.5||r.push({x:h,z:f,y:.35+t()*t()*3.2,s:t()*90,f:.5+t()*.9})}let o=new lt;o.setAttribute("position",new bt(n,3)),o.setAttribute("color",new bt(s,3));let a=new cs(o,new ls({size:.1,map:i.tex.glow,vertexColors:!0,blending:bn,depthWrite:!1,transparent:!0,fog:!1}));$e(i,a.material,"opacity",0,1),a.frustumCulled=!1,a.renderOrder=7,i.scene.add(a),i.updaters.push(l=>{for(let c=0;c<e;c++){let h=r[c],f=c*3,u=Math.pow(Math.max(0,Math.sin(l*h.f+h.s)),3)*2.2+.12;n[f]=h.x+ct(l*.12,h.s)*1.3,n[f+1]=h.y+ct(l*.2,h.s+4)*.5+.3,n[f+2]=h.z+ct(l*.1,h.s+8)*1.3,s[f]=1*u,s[f+1]=.86*u,s[f+2]=.42*u}o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0})}var Br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zy=new Fs(-1,1,1,-1,0,1),Tu=class extends lt{constructor(){super(),this.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Pe([0,2,0,0,2,0],2))}},Hy=new Tu,_s=class{constructor(e){this._mesh=new gt(Hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ys=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fn.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _s(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gc=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new le);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ys(Br),this.copyPass.material.blending=Ji,this.timer=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(o instanceof pa?n=!0:o instanceof Gc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vc=class extends ti{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Vp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var zr=class i extends ti{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new le(e.x,e.y):new le(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,o,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new jt(r,o,{type:an,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new jt(r,o,{type:an,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),o=Math.round(o/2)}let a=Vp;this.highPassUniforms=Fn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new le(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fn.clone(Br.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new _s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new le(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new le(.5,.5)},direction:{value:new le(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Xt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};zr.BlurDirectionX=new le(1,0);zr.BlurDirectionY=new le(0,1);var ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var Wc=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fn.clone(ma.uniforms),this.material=new Er({name:ma.name,uniforms:this.uniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader}),this._fsQuad=new _s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Mt.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new le(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var Xp="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Gy=(i,e)=>({uniforms:{tDiffuse:{value:null},uSun:{value:new le(.5,.5)},uK:{value:0},uAspect:{value:1},uThreshold:{value:e}},vertexShader:Xp,fragmentShader:`
    uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uK; uniform float uAspect; uniform float uThreshold; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 acc = vec3(0.0);
      if (uK > 0.002) {
        vec2 d = uSun - vUv; float dist = length(d * vec2(uAspect, 1.0));
        vec2 st = d * (0.92 / float(${i}));
        vec2 p = vUv + st * hash(gl_FragCoord.xy); float w = 1.0;
        for (int i = 0; i < ${i}; i++) {
          vec3 s = min(texture2D(tDiffuse, p).rgb, vec3(3.0));
          float l = max(dot(s, vec3(0.3, 0.55, 0.15)) - uThreshold, 0.0);
          float src = smoothstep(0.3, 0.05, length((p - uSun) * vec2(uAspect, 1.0)));      // only the sun or moon itself casts shafts, not lamps elsewhere in the frame
          acc += s * (l / (l + 1.2)) * src * w; w *= 0.965; p += st;
        }
        acc *= uK / float(${i}) * (1.0 / (1.0 + dist * 1.6));
      }
      gl_FragColor = vec4(base.rgb + acc, base.a);
    }`}),ky=()=>({uniforms:{tDiffuse:{value:null},uTime:{value:0},uFade:{value:0},uNight:{value:0},uRes:{value:new le(1,1)}},vertexShader:Xp,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uFade; uniform float uNight; uniform vec2 uRes; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c);
      vec2 off = c * r2 * 0.0012;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(vec3(l), col, mix(1.1, 1.16, uNight));
      col = mix(col, col * col * (3.0 - 2.0 * col), mix(0.1, 0.3, uNight));
      col += mix(vec3(0.0, 0.004, 0.012), vec3(-0.008, 0.0, 0.026), uNight) * (1.0 - l);
      col *= mix(vec3(1.0), vec3(1.03, 1.0, 0.955), smoothstep(0.55, 1.0, l));
      col *= 1.0 - smoothstep(0.12, 0.62, r2) * mix(0.36, 0.55, uNight);
      col += (hash(vUv * uRes + fract(uTime) * 91.7) - 0.5) * 0.007;
      gl_FragColor = vec4(mix(mix(vec3(0.965, 0.957, 0.937), vec3(0.02, 0.027, 0.06), uNight), max(col, 0.0), uFade), 1.0);
    }`});function qp(i){let{renderer:e,scene:t,camera:n,Q:s}=i,r=i.mood,o=new jt(4,4,{type:an,samples:s.msaa}),a=new kc(e,o);a.addPass(new Vc(t,n));let l=new ys(Gy(s.rays,r.rayThresh));a.addPass(l);let c=new zr(new le(256,256),r.bloom[0],r.bloom[1],r.bloom[2]);a.addPass(c),a.addPass(new Wc);let h=new ys(Wp);h.enabled=s.msaa===0,a.addPass(h);let f=new ys(ky());f.uniforms.uNight=i.uNight,a.addPass(f);let u=()=>{let p=i.uNight.value,g=oi.lerp;c.strength=g(nt.day.bloom[0],nt.night.bloom[0],p),c.radius=g(nt.day.bloom[1],nt.night.bloom[1],p),c.threshold=g(nt.day.bloom[2],nt.night.bloom[2],p),l.uniforms.uThreshold.value=g(nt.day.rayThresh,nt.night.rayThresh,p)};i.moodBindings.push(u),u();let d=new D,m=new D,v=s.rays>0;return{composer:a,fin:f,ray:l,bloom:c,resize(p,g,x){a.setPixelRatio(x),a.setSize(p,g),f.uniforms.uRes.value.set(p*x,g*x),h.uniforms.resolution.value.set(1/(p*x),1/(g*x)),l.uniforms.uAspect.value=p/g},render(p){n.getWorldDirection(m),d.copy(Fi).multiplyScalar(2e3).add(n.position).project(n);let g=m.dot(Fi),x=Math.max(Math.abs(d.x),Math.abs(d.y));l.uniforms.uSun.value.set(d.x*.5+.5,d.y*.5+.5),l.uniforms.uK.value=g>.2?oi.lerp(nt.day.rays,nt.night.rays,i.uNight.value)*oi.smoothstep(1.7-x,0,.7):0,l.enabled=s.rays>0&&(v||l.uniforms.uK.value>.002),f.uniforms.uTime.value=p,a.render(),v=!1}}}var Vy={high:{vines:1,shadow:4096,msaa:4,dpr:1.75,rays:28,mirror:.7},mid:{vines:.8,shadow:2048,msaa:4,dpr:1.25,rays:22,mirror:.5},low:{vines:.55,shadow:1024,msaa:0,dpr:1.5,rays:14,mirror:.35,low:!0}},Yp=i=>i==="garden"||i==="cat"||i==="globe";function bw(i,e={}){let t;try{t=new vc({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{return null}if(!t.capabilities.isWebGL2)return t.dispose(),null;let n={disposed:!1,raf:0,timer:0,cleanups:[]},s=(a,l)=>{n.disposed||i.dispatchEvent(new CustomEvent(a,{detail:l,bubbles:!0}))},r={skip(){n.disposed||(e.intro=0)},setPaused(){},reframe(){},setMood(a){!n.disposed&&(a==="day"||a==="night")&&(e.time=a)},paused:!1,state:"loading",dispose(){if(!n.disposed){n.disposed=!0,r.state="disposed",r.paused=!0,cancelAnimationFrame(n.raf),clearTimeout(n.timer);for(let a of n.cleanups)a();n.cleanups.length=0,t.dispose(),t.forceContextLoss()}}};r.view="garden",r.setView=a=>{!n.disposed&&Yp(a)&&(r.view=a)};let o=async()=>{if(!n.disposed)try{await Kf(e.marble),n.disposed||Wy(i,t,e,s,r,n)}catch(a){console.warn("[world]",a),s("world:fail")}};return e.manual?o():n.raf=requestAnimationFrame(()=>{n.timer=setTimeout(o,0)}),r}function Wy(i,e,t,n,s,r){let o=matchMedia("(pointer: coarse)").matches,a=Math.min(innerWidth,innerHeight)<700,l=t.quality||(o||a?"low":(navigator.hardwareConcurrency||4)>=8?"high":"mid"),c={...Vy[l]},h=!!t.reducedMotion,f=!!t.manual,u=Math.min(window.devicePixelRatio||1,c.dpr);e.setPixelRatio(u),e.shadowMap.enabled=!0,e.shadowMap.type=Os,e.toneMapping=zs;let d=new Date().getHours(),m={...Bf(t.time==="day"||t.time==="night"?t.time:d>=6&&d<18?"day":"night")};s.mood=m.name,e.toneMappingExposure=m.exposure,Hf();let v=new Ps;v.fog=new ao(16777215,m.fog);let p=new Rn(42,1.6,.25,6e3);p.layers.enable(1);let g=ci(20261117),x={scene:v,camera:p,renderer:e,Q:c,rand:g,opts:t,mood:m,updaters:[],onResize:[],frame:0,uNight:{value:m.name==="night"?1:0},moodBindings:[],uTime:{value:0},uGust:{value:0},uPush:{value:[new Ot(0,0,1,0),new Ot(0,0,1,0)]},shake:0,gustT:0,tex:{noise:Yf(256,8),glow:qf(),panel:Zf(g),window:$f(g),leaf:Jf(g),marble:gu(512),flute:Qf(22),lily:jf(),star:tp()}};r.cleanups.push(()=>{let Z=new Set,q=new Set(Object.values(x.mat||{})),J=new Set(Object.values(x.tex));v.traverse(ae=>{if(ae.geometry&&Z.add(ae.geometry),ae.material)for(let O of Array.isArray(ae.material)?ae.material:[ae.material])q.add(O);(ae.isInstancedMesh||ae.isReflector)&&ae.dispose(),ae.shadow?.dispose()});for(let ae of q){for(let O of Object.values(ae))O?.isTexture&&J.add(O);for(let O of Object.values(ae.uniforms||{}))O.value?.isTexture&&J.add(O.value);ae.dispose()}for(let ae of Z)ae.dispose();for(let ae of J)ae.dispose();x.envTarget?.dispose(),v.clear(),window.__world?.W===x&&delete window.__world});let M=new Do(m.lightColor,m.lightIntensity);M.target.position.set(.6,1.5,3.2),M.position.copy(M.target.position).addScaledVector(Fi,90),M.castShadow=!0,M.shadow.mapSize.setScalar(c.shadow),M.shadow.intensity=m.shadowIntensity,Object.assign(M.shadow.camera,{left:-24,right:24,top:26,bottom:-16,near:40,far:140}),M.shadow.bias=-12e-5,M.shadow.normalBias=.018,M.shadow.radius=1.25*c.shadow/2048;let y=new Co(m.hemi[0],m.hemi[1],m.hemi[2]);v.add(M,M.target,y);let b=new Kn(16763274,0,18,1.6);b.position.set(-4.6,3.4,8.5),v.add(b);let E=new Kn(m.name==="night"?16770762:16775405,m.name==="night"?18:30,18,2);E.name="Workstation soft fill",E.position.set(.5,6.5,4.5),v.add(E);let _=nt.day,S=nt.night;$e(x,e,"toneMappingExposure",_.exposure,S.exposure),$e(x,v.fog,"density",_.fog,S.fog),$e(x,M,"color",_.lightColor,S.lightColor),$e(x,M,"intensity",_.lightIntensity,S.lightIntensity),$e(x,M.shadow,"intensity",_.shadowIntensity,S.shadowIntensity),$e(x,y,"color",_.hemi[0],S.hemi[0]),$e(x,y,"groundColor",_.hemi[1],S.hemi[1]),$e(x,y,"intensity",_.hemi[2],S.hemi[2]),$e(x,b,"intensity",0,8),$e(x,E,"color",16775405,16770762),$e(x,E,"intensity",30,18);for(let Z of["env","lamps","bloomGlow"])$e(x,m,Z,_[Z],S[Z]);let L=new D(..._.light).normalize(),I=new D(...S.light).normalize();x.moodBindings.push(Z=>{Fi.copy(L).lerp(I,Z).normalize(),M.position.copy(M.target.position).addScaledVector(Fi,90)}),Gf(x),x.mat=Vf(x);let A=Wf(x);op(x),x.dome=ap(x),Fp(x),lp(x),cp(x),hp(x),dp(x),Pp(x),pp(x),mp(x),gp(x),xp(x),vp(x),_p(x),Cp(x),Rp(x),Op(x),Bp(x),Hp(x),Gp(x),kp(x);let C=qp(x);r.cleanups.push(()=>{for(let Z of C.composer.passes)Z.dispose();C.composer.dispose()});let R=new Set(Object.values(x.mat));v.traverse(Z=>{if(Z.material)for(let q of Array.isArray(Z.material)?Z.material:[Z.material])R.add(q)});for(let Z of R)bc(Z,x);Ec(x,x.uNight.value);let w={from:x.uNight.value,to:x.uNight.value,elapsed:1.8},N=(Z,q,J)=>new D(Z,q,J),B={pos:N(be.CAM.x,be.CAM.y,be.CAM.z),tgt:N(.1,2.75,0),fov:42},F={pos:N(1.25,1.7,17),tgt:N(1,3.5,0),fov:64},z={pos:N(),tgt:N(),fov:42,introFov:50},G={pos:N(be.CAT.x+1.18,2.4,be.CAT.z-2.7),tgt:N(be.CAT.x-.22,1.4,be.CAT.z),fov:39,parallax:.085},Y={pos:N(-1.3,3.85,6.98),tgt:N(.18,3.51,-.14),fov:42,parallax:.17},Q=1.35,V={pos:N(),rotation:new Wt,fov:42,elapsed:Q,arc:0},j=(Z,q,J)=>Math.atan2(q-F.pos.y,Math.hypot(Z-F.pos.x,J-F.pos.z)),W=j(be.CROWN.x,be.CROWN.y+be.CROWN.r+.7,be.CROWN.z),he=j(be.CAT.x,0,be.CAT.z+1.3),xe=Z=>Math.tan(Z*Math.PI/180),ce=xe(27),ue=xe(35),Te=xe(38),tt=()=>{let Z=typeof t.band=="function"?t.band():null,q=Array.isArray(Z)&&Number.isFinite(Z[0])&&Number.isFinite(Z[1]),J=q?et(Z[0],.02,.2):.06,O=1-2*(q?et(Z[1],.42,.8):.56),ie=Math.tan(W-he),te=Se=>{let Fe=1-2*Se;return Math.abs(Fe*O)<1e-4?ie/(Fe-O):(Fe-O-Math.sqrt(Math.max(0,(Fe-O)**2-4*Fe*O*ie*ie)))/(2*Fe*O*ie)},me=et(Math.max(te(.02),Math.min(te(J),ue)),ce,Te),ge=he-Math.atan(O*me);F.fov=2*Math.atan(me)*180/Math.PI,F.tgt.y=F.pos.y+Math.tan(ge)*Math.hypot(F.tgt.x-F.pos.x,F.tgt.z-F.pos.z)},Be=Z=>{let q=Re(1.2,.72,Z),J=Z>2.2?36:B.fov;q>0&&tt(),z.pos.lerpVectors(B.pos,F.pos,q),z.tgt.lerpVectors(B.tgt,F.tgt,q),z.fov=ot(J,F.fov,q),z.introFov=ot(J,64,q)+8;let ae=2*Math.atan(.285/Z)*180/Math.PI;G.fov=Math.max(39,ae),Y.fov=Math.max(42,ae),Y.tgt.x=ot(.18,be.GLOBE.x-.2,Re(1.55,.72,Z))},ke=h?0:t.intro??7.5,Ke={pos:N(.4,16.2,8.5),tgt:N(-1.5,17.5,-14)},oe={x:0,y:0},we=new wt(0,9,1),Ee=new wt(0,9,1),De=new wt(0,14,1),Me=N(),Ze=N(),ze=N(),ht=N(0,1,0),Je=0,pt="intro",H=Z=>{(pt!==Z||s.state!==Z)&&(pt=Z,s.state=Z,n("world:state",Z))};function vt(Z,q){let J=s.view==="cat"?G:s.view==="globe"?Y:null;if(J)Me.copy(J.pos),Ze.copy(J.tgt),p.fov=J.fov;else{let me=ke>0?et(Je/ke):1,ge=li(me),Se=li(et(me*1.1));Me.lerpVectors(Ke.pos,z.pos,ge),Ze.lerpVectors(Ke.tgt,z.tgt,Se),Me.x+=Math.sin(ge*Math.PI)*1.6,p.fov=ot(z.introFov,z.fov,ge)}let ae=J?J.parallax:1,O=we.step(oe.x,q)*ae,ie=Ee.step(oe.y,q)*ae,te=De.step(et((window.scrollY||0)/Math.max(1,innerHeight)),q)*ae;if(ze.subVectors(Ze,Me).cross(ht).normalize(),Me.addScaledVector(ze,O*.5).y+=-ie*.16+te*1.3+Math.sin(Z*.23)*.02,Ze.addScaledVector(ze,O*-1.3).y+=ie*.8+te*11,p.position.copy(Me),p.lookAt(Ze),V.elapsed<Q){let me=Re(0,Q,V.elapsed);p.position.lerp(V.pos,1-me),p.position.x+=V.arc*4*me*(1-me),p.quaternion.slerp(V.rotation,1-me),p.lookAt(p.getWorldDirection(Ze).add(p.position)),p.fov=ot(V.fov,p.fov,me)}if(x.shake>.001){let me=x.shake*x.shake;p.rotation.x+=ct(Z*23,1)*.011*me,p.rotation.y+=ct(Z*21,2)*.011*me,p.rotation.z+=ct(Z*19,3)*.02*me,p.position.y+=ct(Z*27,4)*.04*me}x.debugView&&(p.position.fromArray(x.debugView.pos),p.lookAt(...x.debugView.tgt),p.fov=x.debugView.fov||42),p.updateProjectionMatrix()}let it=0,_t=0;function ye(){let Z=i.getBoundingClientRect(),q=Math.max(2,Math.round(Z.width)),J=Math.max(2,Math.round(Z.height));return q===it&&J===_t?!1:(it=q,_t=J,e.setSize(q,J,!1),p.aspect=q/J,Be(p.aspect),C.resize(q,J,u),x.onResize.forEach(ae=>ae(q,J,u)),!0)}let St=Z=>{u=Z,e.setPixelRatio(Z),C.resize(it,_t,Z),x.onResize.forEach(q=>q(it,_t,Z))};ye();let se=0,pe=!1,U=new wt(0,14,.7);function T(Z,q=Z){if(se+=Z,x.uTime.value=se,V.elapsed<Q&&(V.elapsed+=q),w.elapsed<1.8){w.elapsed=Math.min(1.8,w.elapsed+q);let J=w.elapsed/1.8,ae=J*J*(3-2*J);Ec(x,ot(w.from,w.to,ae))}x.gustT*=Math.exp(-Z*1.5),x.uGust.value=Math.max(0,U.step(x.gustT+Math.max(0,ct(se*.07,9)-.45)*.9,Z)),x.shake*=Math.exp(-Z*2.6),pt==="intro"?(Je+=q,Je>=ke-1.4&&H("ready")):Je+=q;for(let J of x.updaters)J(se,Z);vt(se,Z)}function X(){C.fin.uniforms.uFade.value=1,C.render(se),pe||(pe=!0,n("world:loaded",m.name))}s.skip=()=>{Je=Math.max(Je,ke),H("ready")},s.setView=Z=>{if(r.disposed||!Yp(Z)||Z===s.view)return;V.pos.copy(p.position),V.rotation.copy(p.quaternion),V.fov=p.fov;let q=Z==="garden"?z:Z==="cat"?G:Y;V.arc=Z==="cat"||s.view==="cat"?3.6*Re(be.CAT.z,be.CAM.z,Math.max(V.pos.z,q.pos.z)):0,s.view=Z,x.catClose=Z==="cat",Je<ke&&s.skip(),V.elapsed=h||s.paused?Q:0,(h||s.paused)&&(vt(se,0),X())},s.reframe=()=>{r.disposed||!it||(Be(p.aspect),(h||s.paused||f)&&(vt(se,0),X()))},s.setMood=Z=>{r.disposed||Z!=="day"&&Z!=="night"||(s.mood=m.name=Z,w.from=x.uNight.value,w.to=Z==="night"?1:0,w.elapsed=0,(h||s.paused)&&(w.elapsed=1.8,Ec(x,w.to),X()))},x.catClose=s.view==="cat";let fe=t.startTime??0;for(let Z=0,q=Math.round(fe*30);Z<q;Z++)(h||f)&&(Je=ke),T(1/30);if(f){Je=t.manualIntro?0:ke,t.manualIntro&&(pt="intro"),window.__world={advance(Z,q=Math.max(1,Math.round(Z*60))){if(Z>0)for(let J=0;J<q;J++)T(Z/q);return ye(),vt(se,0),X(),se},W:x,api:s},X(),H(pt);return}let re=()=>{if(r.disposed)return;if(h){Je=ke,T(1/60),X(),H("ready");let de=new ResizeObserver(()=>{!r.disposed&&ye()&&(vt(se,1/60),X())});de.observe(i),r.cleanups.push(()=>de.disconnect());return}H(ke>0?"intro":"ready");let Z=performance.now(),q=!0,J=!1,ae=0,O=0,ie=0,te=0,me=de=>{if(r.disposed||!q||document.hidden||s.paused){J=!1;return}r.raf=requestAnimationFrame(me);let Ue=(de-Z)/1e3;Z=de;let He=et(Ue,.001,.05);if(ye(),T(He,Math.min(Ue,.3)),ae+=Ue,O++,ae>1.5){let Ae=ae/O*1e3;ae=0,O=0,Ae>26?(ie++,te=0):Ae<12.5?(te++,ie=0):ie=te=0,ie>=2&&(ie=0,u>.72?St(Math.max(.7,u*.84)):A.userData.scale()>.26&&A.userData.setScale(A.userData.scale()*.75)),te>=4&&u<Math.min(window.devicePixelRatio||1,c.dpr)-.01&&(te=0,St(Math.min(Math.min(window.devicePixelRatio||1,c.dpr),u*1.12)))}X()},ge=()=>{!r.disposed&&!J&&q&&!document.hidden&&!s.paused&&(J=!0,Z=performance.now(),r.raf=requestAnimationFrame(me))};s.setPaused=de=>{r.disposed||(s.paused=!!de,s.paused?(s.skip(),vt(se,0),X()):ge(),n("world:motion",s.paused))};let Se=new ResizeObserver(()=>{!r.disposed&&s.paused&&ye()&&(vt(se,0),X())});Se.observe(i);let Fe=new IntersectionObserver(de=>{q=de[0].isIntersecting,ge()},{threshold:.01});Fe.observe(i),document.addEventListener("visibilitychange",ge);let st=de=>{oe.x=de.clientX/innerWidth*2-1,oe.y=de.clientY/innerHeight*2-1};o||window.addEventListener("pointermove",st,{passive:!0}),r.cleanups.push(()=>{Se.disconnect(),Fe.disconnect(),document.removeEventListener("visibilitychange",ge),window.removeEventListener("pointermove",st)}),ge()};vt(0,1/60),(e.compileAsync?e.compileAsync(v,p).catch(()=>{}):Promise.resolve()).then(re)}export{bw as startWorld};
/*! Bundled license information:

three/build/three.core.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
