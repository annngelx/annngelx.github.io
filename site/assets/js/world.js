var Tl="187";var fd=0,Rh=1,pd=2;var Os=1,md=2,Ar=3,Ii=0,Sn=1,Nt=2,Ji=0,Rr=1,bn=2,Ch=3,Ph=4,gd=5;var Bs=100,xd=101,vd=102,_d=103,yd=104,Md=200,Sd=201,bd=202,Ed=203,Ih=204,Dh=205,wd=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Dd=213,Ld=214,$a=0,Ja=1,Ka=2,pr=3,Qa=4,ja=5,el=6,tl=7,Al=0,Nd=1,Ud=2,Di=0,Fo=1,Oo=2,Bo=3,zs=4,zo=5,Ho=6,Go=7;var Lh=300,Hs=301,Cr=302,Rl=303,Cl=304,qi=1e3,Ai=1001,nl=1002,vn=1003,Fd=1004;var ko=1005;var Mn=1006,Pl=1007;var Mi=1008;var Gn=1009,Nh=1010,Uh=1011,Pr=1012,Il=1013,Si=1014,ri=1015,an=1016,Dl=1017,Ll=1018,Gs=1020,Fh=35902,Oh=35899,Bh=1021,zh=1022,Qn=1023,Yi=1026,Ki=1027,Nl=1028,Ul=1029,ms=1030,Fl=1031;var Ol=1033,Vo=33776,Wo=33777,Xo=33778,qo=33779,Bl=35840,zl=35841,Hl=35842,Gl=35843,kl=36196,Vl=37492,Wl=37496,Xl=37488,ql=37489,Yo=37490,Yl=37491,Zl=37808,$l=37809,Jl=37810,Kl=37811,Ql=37812,jl=37813,ec=37814,tc=37815,nc=37816,ic=37817,sc=37818,rc=37819,oc=37820,ac=37821,lc=36492,cc=36494,hc=36495,uc=36283,dc=36284,Zo=36285,fc=36286;var eo=2300,il=2301,Ya=2302,gh=2303,xh=2400,vh=2401,_h=2402;var Od=3200,pc=3201;var $o=0,Bd=1,jn="",rn="srgb",to="srgb-linear",no="linear",Ft="srgb";var Za=7680;var zd=519,Hd=512,Gd=513,kd=514,Hh=515,Vd=516,Wd=517,Gh=518,kh=519,Vh=35044,ks=35048;var Wh="300 es",ii=2e3,mr=2001;function Kp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xd(){let i=io("canvas");return i.style.display="block",i}var Cu={},gr=null;function so(...i){let e="THREE."+i.shift();gr?gr("log",e,...i):console.log(e,...i)}function qd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ot(...i){i=qd(i);let e="THREE."+i.shift();if(gr)gr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function lt(...i){i=qd(i);let e="THREE."+i.shift();if(gr)gr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Cs(...i){let e=i.join(" ");e in Cu||(Cu[e]=!0,ot(...i))}function Yd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Zd={[$a]:$a,[Ka]:el,[Qa]:Qa,[pr]:ja,[Ja]:Ja,[el]:Ka,[tl]:tl,[ja]:pr},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Pu=1234567,Jr=Math.PI/180,xr=180/Math.PI;function Qi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function Xh(i,e){return(i%e+e)%e}function jp(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function em(i,e,t){return i!==e?(t-i)/(e-i):0}function Kr(i,e,t){return(1-t)*i+t*e}function tm(i,e,t,n){return Kr(i,e,1-Math.exp(-t*n))}function nm(i,e=1){return e-Math.abs(Xh(i,e*2)-e)}function im(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function sm(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function rm(i,e){return i+Math.floor(Math.random()*(e-i+1))}function om(i,e){return i+Math.random()*(e-i)}function am(i){return i*(.5-Math.random())}function lm(i){i!==void 0&&(Pu=i);let e=Pu+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function cm(i){return i*Jr}function hm(i){return i*xr}function um(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function dm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function qh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fm(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),f=r((e-n)/2),d=o((e-n)/2),u=r((n-e)/2),m=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*f,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*f,a*c);break;case"ZXZ":i.set(l*f,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*m,l*u,a*c);break;case"YXY":i.set(l*u,a*h,l*m,a*c);break;case"ZYZ":i.set(l*m,l*u,a*h,a*c);break;default:ot("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zh(i,e){if(e.constructor===Float32Array)return i;let t=mc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var oi={DEG2RAD:Jr,RAD2DEG:xr,generateUUID:Qi,clamp:ft,euclideanModulo:Xh,mapLinear:jp,inverseLerp:em,lerp:Kr,damp:tm,pingpong:nm,smoothstep:im,smootherstep:sm,randInt:rm,randFloat:om,randFloatSpread:am,seededRandom:lm,degToRad:cm,radToDeg:hm,isPowerOfTwo:um,ceilPowerOfTwo:dm,floorPowerOfTwo:qh,setQuaternionFromProperEuler:fm,normalize:Zh,denormalize:Yh},eu=class eu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};eu.prototype.isVector2=!0;var ae=eu,Wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],u=r[o+1],m=r[o+2],x=r[o+3];if(f!==x||l!==d||c!==u||h!==m){let g=l*d+c*u+h*m+f*x;g<0&&(d=-d,u=-u,m=-m,x=-x,g=-g);let p=1-a;if(g<.9995){let _=Math.acos(g),M=Math.sin(_);p=Math.sin(p*_)/M,a=Math.sin(a*_)/M,l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+x*a}else{l=l*p+d*a,c=c*p+u*a,h=h*p+m*a,f=f*p+x*a;let _=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=_,c*=_,h*=_,f*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[o],d=r[o+1],u=r[o+2],m=r[o+3];return e[t]=a*m+h*f+l*u-c*d,e[t+1]=l*m+h*d+c*f-a*u,e[t+2]=c*m+h*u+a*d-l*f,e[t+3]=h*m-a*f-l*d-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),f=a(r/2),d=l(n/2),u=l(s/2),m=l(r/2);switch(o){case"XYZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"YXZ":this._x=d*h*f+c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"ZXY":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f-d*u*m;break;case"ZYX":this._x=d*h*f-c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f+d*u*m;break;case"YZX":this._x=d*h*f+c*u*m,this._y=c*u*f+d*h*m,this._z=c*h*m-d*u*f,this._w=c*h*f-d*u*m;break;case"XZY":this._x=d*h*f-c*u*m,this._y=c*u*f-d*h*m,this._z=c*h*m+d*u*f,this._w=c*h*f+d*u*m;break;default:ot("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],f=t[10],d=n+a+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){let u=2*Math.sqrt(1+n-a-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){let u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tu=class tu{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Iu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Iu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),f=2*(r*n-o*t);return this.x=t+l*c+o*f-a*h,this.y=n+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Xc.copy(this).projectOnVector(e),this.sub(Xc)}reflect(e){return this.sub(Xc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;var D=tu,Xc=new D,Iu=new Wt,nu=class nu{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],m=n[8],x=s[0],g=s[3],p=s[6],_=s[1],M=s[4],y=s[7],S=s[2],E=s[5],v=s[8];return r[0]=o*x+a*_+l*S,r[3]=o*g+a*M+l*E,r[6]=o*p+a*y+l*v,r[1]=c*x+h*_+f*S,r[4]=c*g+h*M+f*E,r[7]=c*p+h*y+f*v,r[2]=d*x+u*_+m*S,r[5]=d*g+u*M+m*E,r[8]=d*p+u*y+m*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*o-a*c,d=a*l-h*r,u=c*r-o*l,m=t*f+n*d+s*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=f*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=u*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Cs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,t)),this}rotate(e){return Cs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,t){return Cs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};nu.prototype.isMatrix3=!0;var pt=nu,qc=new pt,Du=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lu=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pm(){let i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=fr(s.r),s.g=fr(s.g),s.b=fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?no:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[to]:{primaries:e,whitePoint:n,transfer:no,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:Du,fromXYZ:Lu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var St=pm();function Xi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ys,sl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ys===void 0&&(Ys=io("canvas")),Ys.width=e.width,Ys.height=e.height;let s=Ys.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ys}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Xi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Xi(t[n]/255)*255):t[n]=Xi(t[n]);return{data:t,width:e.width,height:e.height}}else return ot("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mm=0,vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Qi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yc(s[o].image)):r.push(Yc(s[o]))}else r=Yc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ot("Texture: Unable to serialize Texture."),{})}var gm=0,Zc=new D,Nn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ai,s=Ai,r=Mn,o=Mi,a=Qn,l=Gn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gm++}),this.uuid=Qi(),this.name="",this.source=new vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zc).x}get height(){return this.source.getSize(Zc).y}get depth(){return this.source.getSize(Zc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ot(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=Lh;Nn.DEFAULT_ANISOTROPY=1;var iu=class iu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],m=l[9],x=l[2],g=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(u+1)/2,S=(p+1)/2,E=(h+d)/4,v=(f+x)/4,b=(m+g)/4;return M>y&&M>S?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=E/n,r=v/n):y>S?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=b/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=v/r,s=b/r),this.set(n,s,r,t),this}let _=Math.sqrt((g-m)*(g-m)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(f-x)/_,this.z=(d-h)/_,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};iu.prototype.isVector4=!0;var Ot=iu,rl=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jt=class extends rl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ro=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var ol=class extends Nn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wl=class wl{constructor(e,t,n,s,r,o,a,l,c,h,f,d,u,m,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,f,d,u,m,x,g)}set(e,t,n,s,r,o,a,l,c,h,f,d,u,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Zs.setFromMatrixColumn(e,0).length(),r=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=u+m*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=m+u*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,u=l*f,m=c*h,x=c*f;t[0]=d+x*a,t[4]=m*a-u,t[8]=o*c,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-m,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,u=l*f,m=c*h,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=m+u*a,t[1]=u+m*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,u=o*f,m=a*h,x=a*f;t[0]=l*h,t[4]=m*c-u,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=u*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,u=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=x-d*f,t[8]=m*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*f+m,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,u=o*c,m=a*l,x=a*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=d*f+x,t[5]=o*h,t[9]=u*f-m,t[2]=m*f-u,t[6]=a*h,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xm,e,vm)}lookAt(e,t,n){let s=this.elements;return Xn.subVectors(e,t),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ts.crossVectors(n,Xn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ts.crossVectors(n,Xn)),ts.normalize(),va.crossVectors(Xn,ts),s[0]=ts.x,s[4]=va.x,s[8]=Xn.x,s[1]=ts.y,s[5]=va.y,s[9]=Xn.y,s[2]=ts.z,s[6]=va.z,s[10]=Xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],m=n[2],x=n[6],g=n[10],p=n[14],_=n[3],M=n[7],y=n[11],S=n[15],E=s[0],v=s[4],b=s[8],L=s[12],P=s[1],R=s[5],C=s[9],A=s[13],w=s[2],U=s[6],F=s[10],O=s[14],H=s[3],G=s[7],q=s[11],J=s[15];return r[0]=o*E+a*P+l*w+c*H,r[4]=o*v+a*R+l*U+c*G,r[8]=o*b+a*C+l*F+c*q,r[12]=o*L+a*A+l*O+c*J,r[1]=h*E+f*P+d*w+u*H,r[5]=h*v+f*R+d*U+u*G,r[9]=h*b+f*C+d*F+u*q,r[13]=h*L+f*A+d*O+u*J,r[2]=m*E+x*P+g*w+p*H,r[6]=m*v+x*R+g*U+p*G,r[10]=m*b+x*C+g*F+p*q,r[14]=m*L+x*A+g*O+p*J,r[3]=_*E+M*P+y*w+S*H,r[7]=_*v+M*R+y*U+S*G,r[11]=_*b+M*C+y*F+S*q,r[15]=_*L+M*A+y*O+S*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],u=e[14],m=e[3],x=e[7],g=e[11],p=e[15],_=l*u-c*d,M=a*u-c*f,y=a*d-l*f,S=o*u-c*h,E=o*d-l*h,v=o*f-a*h;return t*(x*_-g*M+p*y)-n*(m*_-g*S+p*E)+s*(m*M-x*S+p*v)-r*(m*y-x*E+g*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],u=e[11],m=e[12],x=e[13],g=e[14],p=e[15],_=t*a-n*o,M=t*l-s*o,y=t*c-r*o,S=n*l-s*a,E=n*c-r*a,v=s*c-r*l,b=h*x-f*m,L=h*g-d*m,P=h*p-u*m,R=f*g-d*x,C=f*p-u*x,A=d*p-u*g,w=_*A-M*C+y*R+S*P-E*L+v*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/w;return e[0]=(a*A-l*C+c*R)*U,e[1]=(s*C-n*A-r*R)*U,e[2]=(x*v-g*E+p*S)*U,e[3]=(d*E-f*v-u*S)*U,e[4]=(l*P-o*A-c*L)*U,e[5]=(t*A-s*P+r*L)*U,e[6]=(g*y-m*v-p*M)*U,e[7]=(h*v-d*y+u*M)*U,e[8]=(o*C-a*P+c*b)*U,e[9]=(n*P-t*C-r*b)*U,e[10]=(m*E-x*y+p*_)*U,e[11]=(f*y-h*E-u*_)*U,e[12]=(a*L-o*R-l*b)*U,e[13]=(t*R-n*L+s*b)*U,e[14]=(x*M-m*S-g*_)*U,e[15]=(h*S-f*M+d*_)*U,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,f=a+a,d=r*c,u=r*h,m=r*f,x=o*h,g=o*f,p=a*f,_=l*c,M=l*h,y=l*f,S=n.x,E=n.y,v=n.z;return s[0]=(1-(x+p))*S,s[1]=(u+y)*S,s[2]=(m-M)*S,s[3]=0,s[4]=(u-y)*E,s[5]=(1-(d+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(m+M)*v,s[9]=(g-_)*v,s[10]=(1-(d+x))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Zs.set(s[0],s[1],s[2]).length(),a=Zs.set(s[4],s[5],s[6]).length(),l=Zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),di.copy(this);let c=1/o,h=1/a,f=1/l;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=f,di.elements[9]*=f,di.elements[10]*=f,t.setFromRotationMatrix(di),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),d=(t+e)/(t-e),u=(n+s)/(n-s),m,x;if(l)m=r/(o-r),x=o*r/(o-r);else if(a===ii)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===mr)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=ii,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),d=-(t+e)/(t-e),u=-(n+s)/(n-s),m,x;if(l)m=1/(o-r),x=o/(o-r);else if(a===ii)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===mr)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wl.prototype.isMatrix4=!0;var je=wl,Zs=new D,di=new je,xm=new D(0,0,0),vm=new D(1,1,1),ts=new D,va=new D,Xn=new D,Nu=new je,Uu=new Wt,hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ot("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uu.setFromEuler(this),this.setFromQuaternion(Uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_m=0,Fu=new D,$s=new Wt,Hi=new je,_a=new D,Hr=new D,ym=new D,Mm=new Wt,Ou=new D(1,0,0),Bu=new D(0,1,0),zu=new D(0,0,1),Hu={type:"added"},Sm={type:"removed"},Js={type:"childadded",child:null},$c={type:"childremoved",child:null},on=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new hn,n=new Wt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new pt}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Ou,e)}rotateY(e){return this.rotateOnAxis(Bu,e)}rotateZ(e){return this.rotateOnAxis(zu,e)}translateOnAxis(e,t){return Fu.copy(e).applyQuaternion(this.quaternion),this.position.add(Fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ou,e)}translateY(e){return this.translateOnAxis(Bu,e)}translateZ(e){return this.translateOnAxis(zu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_a.copy(e):_a.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hi.lookAt(Hr,_a,this.up):Hi.lookAt(_a,Hr,this.up),this.quaternion.setFromRotationMatrix(Hi),s&&(Hi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(Hi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hu),Js.child=e,this.dispatchEvent(Js),Js.child=null):lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm),$c.child=e,this.dispatchEvent($c),$c.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hu),Js.child=e,this.dispatchEvent(Js),Js.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,e,ym),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),f=o(e.shapes),d=o(e.skeletons),u=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};on.DEFAULT_UP=new D(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var dt=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},bm={type:"move"},_r=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),p=this._getHandJoint(c,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,m=.005;c.inputState.pinching&&d>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bm)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ns={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Jc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,St.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=St.workingColorSpace){return this.r=e,this.g=t,this.b=n,St.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=St.workingColorSpace){if(e=Xh(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Jc(o,r,e+1/3),this.g=Jc(o,r,e),this.b=Jc(o,r,e-1/3)}return St.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&ot("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ot("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ot("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=$d[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ot("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return St.workingToColorSpace(An.copy(this),e),Math.round(ft(An.r*255,0,255))*65536+Math.round(ft(An.g*255,0,255))*256+Math.round(ft(An.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=St.workingColorSpace){St.workingToColorSpace(An.copy(this),t);let n=An.r,s=An.g,r=An.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=St.workingColorSpace){return St.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=rn){St.workingToColorSpace(An.copy(this),e);let t=An.r,n=An.g,s=An.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ns),this.setHSL(ns.h+e,ns.s+t,ns.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ns),e.getHSL(ya);let n=Kr(ns.h,ya.h,t),s=Kr(ns.s,ya.s,t),r=Kr(ns.l,ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new ve;ve.NAMES=$d;var ao=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fi=new D,Gi=new D,Kc=new D,ki=new D,Ks=new D,Qs=new D,Gu=new D,Qc=new D,jc=new D,eh=new D,th=new Ot,nh=new Ot,ih=new Ot,mi=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),fi.subVectors(e,t),s.cross(fi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){fi.subVectors(s,t),Gi.subVectors(n,t),Kc.subVectors(e,t);let o=fi.dot(fi),a=fi.dot(Gi),l=fi.dot(Kc),c=Gi.dot(Gi),h=Gi.dot(Kc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-a*h)*d,m=(o*h-a*l)*d;return r.set(1-u-m,m,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ki)===null?!1:ki.x>=0&&ki.y>=0&&ki.x+ki.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ki.x),l.addScaledVector(o,ki.y),l.addScaledVector(a,ki.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return th.setScalar(0),nh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(e,t),nh.fromBufferAttribute(e,n),ih.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(th,r.x),o.addScaledVector(nh,r.y),o.addScaledVector(ih,r.z),o}static isFrontFacing(e,t,n,s){return fi.subVectors(n,t),Gi.subVectors(e,t),fi.cross(Gi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Gi.subVectors(this.a,this.b),fi.cross(Gi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ks.subVectors(s,n),Qs.subVectors(r,n),Qc.subVectors(e,n);let l=Ks.dot(Qc),c=Qs.dot(Qc);if(l<=0&&c<=0)return t.copy(n);jc.subVectors(e,s);let h=Ks.dot(jc),f=Qs.dot(jc);if(h>=0&&f<=h)return t.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Ks,o);eh.subVectors(e,r);let u=Ks.dot(eh),m=Qs.dot(eh);if(m>=0&&u<=m)return t.copy(r);let x=u*c-l*m;if(x<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(Qs,a);let g=h*m-u*f;if(g<=0&&f-h>=0&&u-m>=0)return Gu.subVectors(r,s),a=(f-h)/(f-h+(u-m)),t.copy(s).addScaledVector(Gu,a);let p=1/(g+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(Ks,o).addScaledVector(Qs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,pi):pi.fromBufferAttribute(r,o),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ma.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ma.copy(n.boundingBox)),Ma.applyMatrix4(e.matrixWorld),this.union(Ma)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gr),Sa.subVectors(this.max,Gr),js.subVectors(e.a,Gr),er.subVectors(e.b,Gr),tr.subVectors(e.c,Gr),is.subVectors(er,js),ss.subVectors(tr,er),ws.subVectors(js,tr);let t=[0,-is.z,is.y,0,-ss.z,ss.y,0,-ws.z,ws.y,is.z,0,-is.x,ss.z,0,-ss.x,ws.z,0,-ws.x,-is.y,is.x,0,-ss.y,ss.x,0,-ws.y,ws.x,0];return!sh(t,js,er,tr,Sa)||(t=[1,0,0,0,1,0,0,0,1],!sh(t,js,er,tr,Sa))?!1:(ba.crossVectors(is,ss),t=[ba.x,ba.y,ba.z],sh(t,js,er,tr,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vi=[new D,new D,new D,new D,new D,new D,new D,new D],pi=new D,Ma=new Pi,js=new D,er=new D,tr=new D,is=new D,ss=new D,ws=new D,Gr=new D,Sa=new D,ba=new D,Ts=new D;function sh(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ts.fromArray(i,r);let a=s.x*Math.abs(Ts.x)+s.y*Math.abs(Ts.y)+s.z*Math.abs(Ts.z),l=e.dot(Ts),c=t.dot(Ts),h=n.dot(Ts);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var cn=new D,Ea=new ae,Em=0,bt=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Vh,this.updateRanges=[],this.gpuType=ri,this.version=0,this._normalizationScale=e!==void 0?mc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXY(t,Ea.x,Ea.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix3(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyMatrix4(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.applyNormalMatrix(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cn.fromBufferAttribute(this,t),cn.transformDirection(e),this.setXYZ(t,cn.x,cn.y,cn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.array)}};var lo=class extends bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var co=class extends bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ie=class extends bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},wm=new Pi,kr=new D,rh=new D,gi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):wm.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;kr.subVectors(e,this.center);let t=kr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(kr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(kr.copy(e.center).add(rh)),this.expandByPoint(kr.copy(e.center).sub(rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Tm=0,ni=new je,oh=new on,nr=new D,qn=new Pi,Vr=new Pi,xn=new D,ct=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kp(e)?co:lo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ni.makeRotationFromQuaternion(e),this.applyMatrix4(ni),this}rotateX(e){return ni.makeRotationX(e),this.applyMatrix4(ni),this}rotateY(e){return ni.makeRotationY(e),this.applyMatrix4(ni),this}rotateZ(e){return ni.makeRotationZ(e),this.applyMatrix4(ni),this}translate(e,t,n){return ni.makeTranslation(e,t,n),this.applyMatrix4(ni),this}scale(e,t,n){return ni.makeScale(e,t,n),this.applyMatrix4(ni),this}lookAt(e){return oh.lookAt(e),oh.updateMatrix(),this.applyMatrix4(oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ot("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Vr.setFromBufferAttribute(a),this.morphTargetsRelative?(xn.addVectors(qn.min,Vr.min),qn.expandByPoint(xn),xn.addVectors(qn.max,Vr.max),qn.expandByPoint(xn)):(qn.expandByPoint(Vr.min),qn.expandByPoint(Vr.max))}qn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)xn.fromBufferAttribute(a,c),l&&(nr.fromBufferAttribute(e,c),xn.add(nr)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new bt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new D,l[L]=new D;let h=new D,f=new D,d=new D,u=new ae,m=new ae,x=new ae,g=new D,p=new D;function _(L,P,R){c[L]=c[P]=c[R]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,P),d.fromBufferAttribute(n,R),u.fromBufferAttribute(r,L),m.fromBufferAttribute(r,P),x.fromBufferAttribute(r,R),f.sub(h),d.sub(h),m.sub(u),x.sub(u);let C=1/(m.x*x.y-x.x*m.y);isFinite(C)&&(g.copy(f).multiplyScalar(x.y).addScaledVector(d,-m.y).multiplyScalar(C),p.copy(d).multiplyScalar(m.x).addScaledVector(f,-x.x).multiplyScalar(C),a[L].add(g),a[P].add(g),a[R].add(g),l[L].add(p),l[P].add(p),l[R].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let L=0,P=M.length;L<P;++L){let R=M[L],C=R.start,A=R.count;for(let w=C,U=C+A;w<U;w+=3)_(e.getX(w+0),e.getX(w+1),e.getX(w+2))}let y=new D,S=new D,E=new D,v=new D;function b(L){E.fromBufferAttribute(s,L),v.copy(E);let P=a[L];y.copy(P),y.sub(E.multiplyScalar(E.dot(P))).normalize(),S.crossVectors(v,P);let C=S.dot(l[L])<0?-1:1;o.setXYZW(L,y.x,y.y,y.z,C)}for(let L=0,P=n.count;L<P;++L)c[L]&&b(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,c=new D,h=new D,f=new D;if(e)for(let d=0,u=e.count;d<u;d+=3){let m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,g),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,u=t.count;d<u;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xn.fromBufferAttribute(e,t),xn.normalize(),e.setXYZ(t,xn.x,xn.y,xn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h),u=0,m=0;for(let x=0,g=l.length;x<g;x++){a.isInterleavedBufferAttribute?u=l[x]*a.data.stride+a.offset:u=l[x]*h;for(let p=0;p<h;p++)d[m++]=c[u++]}return new bt(d,h,f)}if(this.index===null)return ot("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=e(d,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Vh,this.updateRanges=[],this.version=0,this.uuid=Qi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ku(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ku(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Qi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new D,yr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?mc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyMatrix4(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.applyNormalMatrix(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dn.fromBufferAttribute(this,t),Dn.transformDirection(e),this.setXYZ(t,Dn.x,Dn.y,Dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){so("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new bt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){so("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Yh(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zh(e,this.data.array)}},ah=new D,Am=new D,Rm=new pt,Ln=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ah.subVectors(n,t).cross(Am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(ah),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rm.getNormalMatrix(e),s=this.coplanarPoint(ah).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Cm=0,xi=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cm++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Rr,this.side=Ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ih,this.blendDst=Dh,this.blendEquation=Bs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Za,this.stencilZFail=Za,this.stencilZPass=Za,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ot(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ot(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ln().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},os=class extends xi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ir,Wr=new D,sr=new D,rr=new D,or=new ae,Xr=new ae,Jd=new je,wa=new D,qr=new D,Ta=new D,Vu=new ae,lh=new ae,Wu=new ae,Is=class extends on{constructor(e=new os){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new ct;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ho(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new yr(n,3,0,!1)),ir.setAttribute("uv",new yr(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Jd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Aa(wa.set(-.5,-.5,0),rr,o,sr,s,r),Aa(qr.set(.5,-.5,0),rr,o,sr,s,r),Aa(Ta.set(.5,.5,0),rr,o,sr,s,r),Vu.set(0,0),lh.set(1,0),Wu.set(1,1);let a=e.ray.intersectTriangle(wa,qr,Ta,!1,Wr);if(a===null&&(Aa(qr.set(-.5,.5,0),rr,o,sr,s,r),lh.set(0,1),a=e.ray.intersectTriangle(wa,Ta,qr,!1,Wr),a===null))return;let l=e.ray.origin.distanceTo(Wr);l<e.near||l>e.far||t.push({distance:l,point:Wr.clone(),uv:mi.getInterpolation(Wr,wa,qr,Ta,Vu,lh,Wu,new ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Aa(i,e,t,n,s,r){or.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Xr.x=r*or.x-s*or.y,Xr.y=s*or.x+r*or.y):Xr.copy(or),i.copy(e),i.x+=Xr.x,i.y+=Xr.y,i.applyMatrix4(Jd)}var Wi=new D,ch=new D,Ra=new D,Ca=new D,uo=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,t),Wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ch.copy(e).add(t).multiplyScalar(.5),Ra.copy(t).sub(e).normalize(),Ca.copy(this.origin).sub(ch);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ra),a=Ca.dot(this.direction),l=-Ca.dot(Ra),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,d,u,m;if(h>0)if(f=o*l-a,d=o*a-l,m=r*h,f>=0)if(d>=-m)if(d<=m){let x=1/h;f*=x,d*=x,u=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;else d<=-m?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=m?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ch).addScaledVector(Ra,d),u}intersectSphere(e,t){if(e.radius<0)return null;Wi.subVectors(e.center,this.origin);let n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=e.x-o.x,d=e.y-o.y,u=e.z-o.z,m=t.x-o.x,x=t.y-o.y,g=t.z-o.z,p=n.x-o.x,_=n.y-o.y,M=n.z-o.z,y=Math.abs(l),S=Math.abs(c),E=Math.abs(h),v,b,L,P,R,C,A,w,U,F,O,H;if(y>=S&&y>=E?(L=l,C=f,U=m,H=p,l>=0?(v=c,b=h,P=d,R=u,A=x,w=g,F=_,O=M):(v=h,b=c,P=u,R=d,A=g,w=x,F=M,O=_)):S>=E?(L=c,C=d,U=x,H=_,c>=0?(v=h,b=l,P=u,R=f,A=g,w=m,F=M,O=p):(v=l,b=h,P=f,R=u,A=m,w=g,F=p,O=M)):(L=h,C=u,U=g,H=M,h>=0?(v=l,b=c,P=f,R=d,A=m,w=x,F=p,O=_):(v=c,b=l,P=d,R=f,A=x,w=m,F=_,O=p)),L===0)return null;let G=v/L,q=b/L,J=1/L,W=P-G*C,j=R-q*C,X=A-G*U,ce=w-q*U,ge=F-G*H,he=O-q*H,ue=ge*ce-he*X,Te=W*he-j*ge,nt=X*j-ce*W;if(s){if(ue<0||Te<0||nt<0)return null}else if((ue<0||Te<0||nt<0)&&(ue>0||Te>0||nt>0))return null;let Le=ue+Te+nt;if(Le===0)return null;let Ke=J*(ue*C+Te*U+nt*H);return(Le>0?Ke<0:Ke>0)?null:this.at(Ke/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ht=class extends xi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Xu=new je,As=new uo,Pa=new gi,qu=new D,Ia=new D,Da=new D,La=new D,hh=new D,Na=new D,Yu=new D,Ua=new D,xt=class extends on{constructor(e=new ct,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Na.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(hh.fromBufferAttribute(f,e),o?Na.addScaledVector(hh,h):Na.addScaledVector(hh.sub(t),h))}t.add(Na)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pa.copy(n.boundingSphere),Pa.applyMatrix4(r),As.copy(e.ray).recast(e.near),!(Pa.containsPoint(As.origin)===!1&&(As.intersectSphere(Pa,qu)===null||As.origin.distanceToSquared(qu)>(e.far-e.near)**2))&&(Xu.copy(r).invert(),As.copy(e.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&As.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,As)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let y=_,S=M;y<S;y+=3){let E=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);s=Fa(this,p,e,n,c,h,f,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(a.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let _=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=Fa(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,x=d.length;m<x;m++){let g=d[m],p=o[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let y=_,S=M;y<S;y+=3){let E=y,v=y+1,b=y+2;s=Fa(this,p,e,n,c,h,f,E,v,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=m,p=x;g<p;g+=3){let _=g,M=g+1,y=g+2;s=Fa(this,o,e,n,c,h,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Pm(i,e,t,n,s,r,o,a){let l;if(e.side===Sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Ii,a),l===null)return null;Ua.copy(a),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Fa(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Ia),i.getVertexPosition(l,Da),i.getVertexPosition(c,La);let h=Pm(i,e,t,n,Ia,Da,La,Yu);if(h){let f=new D;mi.getBarycoord(Yu,Ia,Da,La,f),s&&(h.uv=mi.getInterpolatedAttribute(s,a,l,c,f,new ae)),r&&(h.uv1=mi.getInterpolatedAttribute(r,a,l,c,f,new ae)),o&&(h.normal=mi.getInterpolatedAttribute(o,a,l,c,f,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new D,materialIndex:0};mi.getNormal(Ia,Da,La,d.normal),h.face=d,h.barycoord=f}return h}var Ds=class extends Nn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=vn,h=vn,f,d){super(null,o,a,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yn=class extends bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ar=new je,Zu=new je,Oa=[],$u=new Pi,Im=new je,Yr=new xt,Zr=new gi,Pt=class extends xt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Im)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),$u.copy(e.boundingBox).applyMatrix4(ar),this.boundingBox.union($u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ar),Zr.copy(e.boundingSphere).applyMatrix4(ar),this.boundingSphere.union(Zr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Yr.geometry=this.geometry,Yr.material=this.material,Yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Zr.copy(this.boundingSphere),Zr.applyMatrix4(n),e.ray.intersectsSphere(Zr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ar),Zu.multiplyMatrices(n,ar),Yr.matrixWorld=Zu,Yr.raycast(e,Oa);for(let o=0,a=Oa.length;o<a;o++){let l=Oa[o];l.instanceId=r,l.object=this,t.push(l)}Oa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ds(new Float32Array(s*this.count),s,this.count,Nl,ri));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Rs=new gi,Dm=new ae(.5,.5),Ba=new D,as=class{constructor(e=new Ln,t=new Ln,n=new Ln,s=new Ln,r=new Ln,o=new Ln){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],m=r[8],x=r[9],g=r[10],p=r[11],_=r[12],M=r[13],y=r[14],S=r[15];if(s[0].setComponents(c-o,u-h,p-m,S-_).normalize(),s[1].setComponents(c+o,u+h,p+m,S+_).normalize(),s[2].setComponents(c+a,u+f,p+x,S+M).normalize(),s[3].setComponents(c-a,u-f,p-x,S-M).normalize(),n)s[4].setComponents(l,d,g,y).normalize(),s[5].setComponents(c-l,u-d,p-g,S-y).normalize();else if(s[4].setComponents(c-l,u-d,p-g,S-y).normalize(),t===ii)s[5].setComponents(c+l,u+d,p+g,S+y).normalize();else if(t===mr)s[5].setComponents(l,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rs)}intersectsSprite(e){Rs.center.set(0,0,0);let t=Dm.distanceTo(e.center);return Rs.radius=.7071067811865476+t,Rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ba.x=s.normal.x>0?e.max.x:e.min.x,Ba.y=s.normal.y>0?e.max.y:e.min.y,Ba.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ba)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ju=new je,al=class i{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ju.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new as),n[s].setFromProjectionMatrix(Ju,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new as),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var ls=class extends xi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ku=new je,yh=new uo,za=new gi,Ha=new D,cs=class extends on{constructor(e=new ct,t=new ls){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;Ku.copy(s).invert(),yh.copy(e.ray).applyMatrix4(Ku);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let m=d,x=u;m<x;m++){let g=c.getX(m);Ha.fromBufferAttribute(f,g),Qu(Ha,g,l,s,e,t,this)}}else{let d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let m=d,x=u;m<x;m++)Ha.fromBufferAttribute(f,m),Qu(Ha,m,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Qu(i,e,t,n,s,r,o){let a=yh.distanceSqToPoint(i);if(a<t){let l=new D;yh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fo=class extends Nn{constructor(e=[],t=Hs,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},si=class extends Nn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Zi=class extends Nn{constructor(e,t,n=Si,s,r,o,a=vn,l=vn,c,h=Yi,f=1){if(h!==Yi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},po=class extends Zi{constructor(e,t=Si,n=Hs,s,r,o=vn,a=vn,l,c=Yi){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mo=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zn=class i extends ct{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],d=0,u=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2));function m(x,g,p,_,M,y,S,E,v,b,L){let P=y/v,R=S/b,C=y/2,A=S/2,w=E/2,U=v+1,F=b+1,O=0,H=0,G=new D;for(let q=0;q<F;q++){let J=q*R-A;for(let W=0;W<U;W++){let j=W*P-C;G[x]=j*_,G[g]=J*M,G[p]=w,c.push(G.x,G.y,G.z),G[x]=0,G[g]=0,G[p]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(W/v),f.push(1-q/b),O+=1}}for(let q=0;q<b;q++)for(let J=0;J<v;J++){let W=d+J+U*q,j=d+J+U*(q+1),X=d+(J+1)+U*(q+1),ce=d+(J+1)+U*q;l.push(W,j,ce),l.push(j,X,ce),H+=6}a.addGroup(u,H,L),u+=H,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var $i=class i extends ct{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new D,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let u=n+f/t*s;c.x=e*Math.cos(u),c.y=e*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},$n=class i extends ct{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],m=0,x=[],g=n/2,p=0;_(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function _(){let y=new D,S=new D,E=0,v=(t-e)/n;for(let b=0;b<=r;b++){let L=[],P=b/r,R=P*(t-e)+e;for(let C=0;C<=s;C++){let A=C/s,w=A*l+a,U=Math.sin(w),F=Math.cos(w);S.x=R*U,S.y=-P*n+g,S.z=R*F,f.push(S.x,S.y,S.z),y.set(U,v,F).normalize(),d.push(y.x,y.y,y.z),u.push(A,1-P),L.push(m++)}x.push(L)}for(let b=0;b<s;b++)for(let L=0;L<r;L++){let P=x[L][b],R=x[L+1][b],C=x[L+1][b+1],A=x[L][b+1];(e>0||L!==0)&&(h.push(P,R,A),E+=3),(t>0||L!==r-1)&&(h.push(R,C,A),E+=3)}c.addGroup(p,E,0),p+=E}function M(y){let S=m,E=new ae,v=new D,b=0,L=y===!0?e:t,P=y===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*P,0),d.push(0,P,0),u.push(.5,.5),m++;let R=m;for(let C=0;C<=s;C++){let w=C/s*l+a,U=Math.cos(w),F=Math.sin(w);v.x=L*F,v.y=g*P,v.z=L*U,f.push(v.x,v.y,v.z),d.push(0,P,0),E.x=U*.5+.5,E.y=F*.5*P+.5,u.push(E.x,E.y),m++}for(let C=0;C<s;C++){let A=S+C,w=R+C;y===!0?h.push(w,w+1,A):h.push(w+1,w,A),b+=3}c.addGroup(p,b,y===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},hs=class i extends $n{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ll=class i extends ct{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(r.slice(),3)),this.setAttribute("uv",new Ie(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let M=new D,y=new D,S=new D;for(let E=0;E<t.length;E+=3)u(t[E+0],M),u(t[E+1],y),u(t[E+2],S),l(M,y,S,_)}function l(_,M,y,S){let E=S+1,v=[];for(let b=0;b<=E;b++){v[b]=[];let L=_.clone().lerp(y,b/E),P=M.clone().lerp(y,b/E),R=E-b;for(let C=0;C<=R;C++)C===0&&b===E?v[b][C]=L:v[b][C]=L.clone().lerp(P,C/R)}for(let b=0;b<E;b++)for(let L=0;L<2*(E-b)-1;L++){let P=Math.floor(L/2);L%2===0?(d(v[b][P+1]),d(v[b+1][P]),d(v[b][P])):(d(v[b][P+1]),d(v[b+1][P+1]),d(v[b+1][P]))}}function c(_){let M=new D;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let _=new D;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=g(_)/2/Math.PI+.5,S=p(_)/Math.PI+.5;o.push(y,1-S)}m(),f()}function f(){for(let _=0;_<o.length;_+=6){let M=o[_+0],y=o[_+2],S=o[_+4],E=Math.max(M,y,S),v=Math.min(M,y,S);E>.9&&v<.1&&(M<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),S<.2&&(o[_+4]+=1))}}function d(_){r.push(_.x,_.y,_.z)}function u(_,M){let y=_*3;M.x=e[y+0],M.y=e[y+1],M.z=e[y+2]}function m(){let _=new D,M=new D,y=new D,S=new D,E=new ae,v=new ae,b=new ae;for(let L=0,P=0;L<r.length;L+=9,P+=6){_.set(r[L+0],r[L+1],r[L+2]),M.set(r[L+3],r[L+4],r[L+5]),y.set(r[L+6],r[L+7],r[L+8]),E.set(o[P+0],o[P+1]),v.set(o[P+2],o[P+3]),b.set(o[P+4],o[P+5]),S.copy(_).add(M).add(y).divideScalar(3);let R=g(S);x(E,P+0,_,R),x(v,P+2,M,R),x(b,P+4,y,R)}}function x(_,M,y,S){S<0&&_.x===1&&(o[M]=_.x-1),y.x===0&&y.z===0&&(o[M]=S/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Un=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ot("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(o-h)/d;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new je;for(let u=0;u<=e;u++){let m=u/e;s[u]=this.getTangentAt(m,new D)}r[0]=new D,o[0]=new D;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ft(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,m))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(ft(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],u*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Mr=class extends Un{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cl=class extends Mr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+f)+(l-a)/f;d*=h,u*=h,s(o,a,d,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var ju=new D,ed=new D,uh=new $h,dh=new $h,fh=new $h,vi=class extends Un{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(ed.subVectors(s[0],s[1]).add(s[0]),c=ed);let f=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ju),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(f),u),x=Math.pow(f.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(h),u);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),uh.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,m,x,g),dh.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,m,x,g),fh.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(uh.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),dh.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),fh.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(uh.calc(l),dh.calc(l),fh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Lm(i,e){let t=1-i;return t*t*e}function Nm(i,e){return 2*(1-i)*i*e}function Um(i,e){return i*i*e}function Qr(i,e,t,n){return Lm(i,e)+Nm(i,t)+Um(i,n)}function Fm(i,e){let t=1-i;return t*t*t*e}function Om(i,e){let t=1-i;return 3*t*t*i*e}function Bm(i,e){return 3*(1-i)*i*i*e}function zm(i,e){return i*i*i*e}function jr(i,e,t,n,s){return Fm(i,e)+Om(i,t)+Bm(i,n)+zm(i,s)}var go=class extends Un{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sr=class extends Un{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(jr(e,s.x,r.x,o.x,a.x),jr(e,s.y,r.y,o.y,a.y),jr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xo=class extends Un{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Un{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vo=class extends Un{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_o=class extends Un{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Qr(e,s.x,r.x,o.x),Qr(e,s.y,r.y,o.y),Qr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yo=class extends Un{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(td(a,l.x,c.x,h.x,f.x),td(a,l.y,c.y,h.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:cl,CatmullRomCurve3:vi,CubicBezierCurve:go,CubicBezierCurve3:Sr,EllipseCurve:Mr,LineCurve:xo,LineCurve3:hl,QuadraticBezierCurve:vo,QuadraticBezierCurve3:_o,SplineCurve:yo}),dl=class extends Un{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new ul[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new vo(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new go(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new yo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Mr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Hn=class extends Mo{constructor(e){super(e),this.uuid=Qi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Mo().fromJSON(s))}return this}};function Hm(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Kd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Xm(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,f=l;for(let d=t;d<s;d+=t){let u=i[d],m=i[d+1];u<a&&(a=u),m<l&&(l=m),u>h&&(h=u),m>f&&(f=m)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return So(r,o,t,a,l,c,0),o}function Kd(i,e,t,n,s){let r;if(s===n0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=nd(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=nd(o/n|0,i[o],i[o+1],r);return r&&br(r,r.next)&&(Eo(r),r=r.next),r}function Ls(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(br(t,t.next)||Qt(t.prev,t,t.next)===0)){if(Eo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function So(i,e,t,n,s,r,o){if(!i)return;!o&&r&&Jm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?km(i,n,s,r):Gm(i)){e.push(l.i,i.i,c.i),Eo(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Vm(Ls(i),e),So(i,e,t,n,s,r,2)):o===2&&Wm(i,e,t,n,s,r):So(Ls(i),e,t,n,s,r,1);break}}}function Gm(i){let e=i.prev,t=i,n=i.next;if(Qt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),f=Math.min(a,l,c),d=Math.max(s,r,o),u=Math.max(a,l,c),m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=f&&m.y<=u&&$r(s,a,r,l,o,c,m.x,m.y)&&Qt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function km(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Qt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,d=o.y,u=Math.min(a,l,c),m=Math.min(h,f,d),x=Math.max(a,l,c),g=Math.max(h,f,d),p=Mh(u,m,e,t,n),_=Mh(x,g,e,t,n),M=i.prevZ,y=i.nextZ;for(;M&&M.z>=p&&y&&y.z<=_;){if(M.x>=u&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&$r(a,h,l,f,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&$r(a,h,l,f,c,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=p;){if(M.x>=u&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==o&&$r(a,h,l,f,c,d,M.x,M.y)&&Qt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=_;){if(y.x>=u&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==o&&$r(a,h,l,f,c,d,y.x,y.y)&&Qt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Vm(i,e){let t=i;do{let n=t.prev,s=t.next.next;!br(n,s)&&jd(n,t,t.next,s)&&bo(n,s)&&bo(s,n)&&(e.push(n.i,t.i,s.i),Eo(t),Eo(t.next),t=i=s),t=t.next}while(t!==i);return Ls(t)}function Wm(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&jm(o,a)){let l=ef(o,a);o=Ls(o,o.next),l=Ls(l,l.next),So(o,e,t,n,s,r,0),So(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xm(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Kd(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qm(c))}s.sort(qm);for(let r=0;r<s.length;r++)t=Ym(s[r],t);return t}function qm(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Ym(i,e){let t=Zm(i,e);if(!t)return e;let n=ef(t,i);return Ls(n,n.next),Ls(t,t.next)}function Zm(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(br(i,t))return t;do{if(br(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let f=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=n&&f>r&&(r=f,o=t.x<t.next.x?t:t.next,f===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Qd(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let f=Math.abs(s-t.y)/(n-t.x);bo(t,i)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&$m(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function $m(i,e){return Qt(i.prev,i,e.prev)<0&&Qt(e.next,i,i.next)<0}function Jm(i,e,t,n){let s=i;do s.z===0&&(s.z=Mh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Km(s)}function Km(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Mh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qm(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Qd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function $r(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Qd(i,e,t,n,s,r,o,a)}function jm(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!e0(i,e)&&(bo(i,e)&&bo(e,i)&&t0(i,e)&&(Qt(i.prev,i,e.prev)||Qt(i,e.prev,e))||br(i,e)&&Qt(i.prev,i,i.next)>0&&Qt(e.prev,e,e.next)>0)}function Qt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function br(i,e){return i.x===e.x&&i.y===e.y}function jd(i,e,t,n){let s=ka(Qt(i,e,t)),r=ka(Qt(i,e,n)),o=ka(Qt(t,n,i)),a=ka(Qt(t,n,e));return!!(s!==r&&o!==a||s===0&&Ga(i,t,e)||r===0&&Ga(i,n,e)||o===0&&Ga(t,i,n)||a===0&&Ga(t,e,n))}function Ga(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ka(i){return i>0?1:i<0?-1:0}function e0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function bo(i,e){return Qt(i.prev,i,i.next)<0?Qt(i,e,i.next)>=0&&Qt(i,i.prev,e)>=0:Qt(i,e,i.prev)<0||Qt(i,i.next,e)<0}function t0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ef(i,e){let t=Sh(i.i,i.x,i.y),n=Sh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function nd(i,e,t,n){let s=Sh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Eo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Sh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var bh=class{static triangulate(e,t,n=2){return Hm(e,t,n)}},Ri=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];id(e),sd(n,e);let o=e.length;t.forEach(id);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,sd(n,t[l]);let a=bh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function id(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function sd(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var _i=class i extends ct{constructor(e=new Hn([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ie(s,3)),this.setAttribute("uv",new Ie(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:u-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:i0,M,y=!1,S,E,v,b;if(p){M=p.getSpacedPoints(h),y=!0,d=!1;let le=p.isCatmullRomCurve3?p.closed:!1;S=p.computeFrenetFrames(h,le),E=new D,v=new D,b=new D}d||(g=0,u=0,m=0,x=0);let L=a.extractPoints(c),P=L.shape,R=L.holes;if(!Ri.isClockWise(P)){P=P.reverse();for(let le=0,we=R.length;le<we;le++){let Ee=R[le];Ri.isClockWise(Ee)&&(R[le]=Ee.reverse())}}function A(le){let Ee=10000000000000001e-36,Re=le[0];for(let Me=1;Me<=le.length;Me++){let Qe=Me%le.length,Be=le[Qe],Je=Be.x-Re.x,it=Be.y-Re.y,mt=Je*Je+it*it,z=Math.max(Math.abs(Be.x),Math.abs(Be.y),Math.abs(Re.x),Math.abs(Re.y)),Mt=Ee*z*z;if(mt<=Mt){le.splice(Qe,1),Me--;continue}Re=Be}}A(P),R.forEach(A);let w=R.length,U=P;for(let le=0;le<w;le++){let we=R[le];P=P.concat(we)}function F(le,we,Ee){return we||lt("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(we,Ee)}let O=P.length;function H(le,we,Ee){let Re,Me,Qe,Be=le.x-we.x,Je=le.y-we.y,it=Ee.x-le.x,mt=Ee.y-le.y,z=Be*Be+Je*Je,Mt=Be*mt-Je*it;if(Math.abs(Mt)>Number.EPSILON){let rt=Math.sqrt(z),_t=Math.sqrt(it*it+mt*mt),Se=we.x-Je/rt,ut=we.y+Be/rt,re=Ee.x-mt/_t,pe=Ee.y+it/_t,N=((re-Se)*mt-(pe-ut)*it)/(Be*mt-Je*it);Re=Se+Be*N-le.x,Me=ut+Je*N-le.y;let T=Re*Re+Me*Me;if(T<=2)return new ae(Re,Me);Qe=Math.sqrt(T/2)}else{let rt=!1;Be>Number.EPSILON?it>Number.EPSILON&&(rt=!0):Be<-Number.EPSILON?it<-Number.EPSILON&&(rt=!0):Math.sign(Je)===Math.sign(mt)&&(rt=!0),rt?(Re=-Je,Me=Be,Qe=Math.sqrt(z)):(Re=Be,Me=Je,Qe=Math.sqrt(z/2))}return new ae(Re/Qe,Me/Qe)}let G=[];for(let le=0,we=U.length,Ee=we-1,Re=le+1;le<we;le++,Ee++,Re++)Ee===we&&(Ee=0),Re===we&&(Re=0),G[le]=H(U[le],U[Ee],U[Re]);let q=[],J,W=G.concat();for(let le=0,we=w;le<we;le++){let Ee=R[le];J=[];for(let Re=0,Me=Ee.length,Qe=Me-1,Be=Re+1;Re<Me;Re++,Qe++,Be++)Qe===Me&&(Qe=0),Be===Me&&(Be=0),J[Re]=H(Ee[Re],Ee[Qe],Ee[Be]);q.push(J),W=W.concat(J)}let j;if(g===0)j=Ri.triangulateShape(U,R);else{let le=[],we=[];for(let Ee=0;Ee<g;Ee++){let Re=Ee/g,Me=u*Math.cos(Re*Math.PI/2),Qe=m*Math.sin(Re*Math.PI/2)+x;for(let Be=0,Je=U.length;Be<Je;Be++){let it=F(U[Be],G[Be],Qe);Te(it.x,it.y,-Me),Re===0&&le.push(it)}for(let Be=0,Je=w;Be<Je;Be++){let it=R[Be];J=q[Be];let mt=[];for(let z=0,Mt=it.length;z<Mt;z++){let rt=F(it[z],J[z],Qe);Te(rt.x,rt.y,-Me),Re===0&&mt.push(rt)}Re===0&&we.push(mt)}}j=Ri.triangulateShape(le,we)}let X=j.length,ce=m+x;for(let le=0;le<O;le++){let we=d?F(P[le],W[le],ce):P[le];y?(v.copy(S.normals[0]).multiplyScalar(we.x),E.copy(S.binormals[0]).multiplyScalar(we.y),b.copy(M[0]).add(v).add(E),Te(b.x,b.y,b.z)):Te(we.x,we.y,0)}for(let le=1;le<=h;le++)for(let we=0;we<O;we++){let Ee=d?F(P[we],W[we],ce):P[we];y?(v.copy(S.normals[le]).multiplyScalar(Ee.x),E.copy(S.binormals[le]).multiplyScalar(Ee.y),b.copy(M[le]).add(v).add(E),Te(b.x,b.y,b.z)):Te(Ee.x,Ee.y,f/h*le)}for(let le=g-1;le>=0;le--){let we=le/g,Ee=u*Math.cos(we*Math.PI/2),Re=m*Math.sin(we*Math.PI/2)+x;for(let Me=0,Qe=U.length;Me<Qe;Me++){let Be=F(U[Me],G[Me],Re);Te(Be.x,Be.y,f+Ee)}for(let Me=0,Qe=R.length;Me<Qe;Me++){let Be=R[Me];J=q[Me];for(let Je=0,it=Be.length;Je<it;Je++){let mt=F(Be[Je],J[Je],Re);y?Te(mt.x,mt.y+M[h-1].y,M[h-1].x+Ee):Te(mt.x,mt.y,f+Ee)}}}ge(),he();function ge(){let le=s.length/3;if(d){let we=0,Ee=O*we;for(let Re=0;Re<X;Re++){let Me=j[Re];nt(Me[2]+Ee,Me[1]+Ee,Me[0]+Ee)}we=h+g*2,Ee=O*we;for(let Re=0;Re<X;Re++){let Me=j[Re];nt(Me[0]+Ee,Me[1]+Ee,Me[2]+Ee)}}else{for(let we=0;we<X;we++){let Ee=j[we];nt(Ee[2],Ee[1],Ee[0])}for(let we=0;we<X;we++){let Ee=j[we];nt(Ee[0]+O*h,Ee[1]+O*h,Ee[2]+O*h)}}n.addGroup(le,s.length/3-le,0)}function he(){let le=s.length/3,we=0;ue(U,we),we+=U.length;for(let Ee=0,Re=R.length;Ee<Re;Ee++){let Me=R[Ee];ue(Me,we),we+=Me.length}n.addGroup(le,s.length/3-le,1)}function ue(le,we){let Ee=le.length;for(;--Ee>=0;){let Re=Ee,Me=Ee-1;Me<0&&(Me=le.length-1);for(let Qe=0,Be=h+g*2;Qe<Be;Qe++){let Je=O*Qe,it=O*(Qe+1),mt=we+Re+Je,z=we+Me+Je,Mt=we+Me+it,rt=we+Re+it;Le(mt,z,Mt,rt)}}}function Te(le,we,Ee){l.push(le),l.push(we),l.push(Ee)}function nt(le,we,Ee){Ke(le),Ke(we),Ke(Ee);let Re=s.length/3,Me=_.generateTopUV(n,s,Re-3,Re-2,Re-1);Ze(Me[0]),Ze(Me[1]),Ze(Me[2])}function Le(le,we,Ee,Re){Ke(le),Ke(we),Ke(Re),Ke(we),Ke(Ee),Ke(Re);let Me=s.length/3,Qe=_.generateSideWallUV(n,s,Me-6,Me-3,Me-2,Me-1);Ze(Qe[0]),Ze(Qe[1]),Ze(Qe[3]),Ze(Qe[1]),Ze(Qe[2]),Ze(Qe[3])}function Ke(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Ze(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return s0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ul[s.type]().fromJSON(s)),new i(n,e.options)}},i0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],f=e[n*3+2],d=e[s*3],u=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-f),new ae(d,1-m),new ae(x,1-p)]:[new ae(a,1-l),new ae(h,1-f),new ae(u,1-m),new ae(g,1-p)]}};function s0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ns=class i extends ct{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,f=new D,d=new ae,u=new D,m=new D,x=new D,g=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=p*1,u.y=-g,u.z=p*0,x.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:g=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.x+=x.x,u.y+=x.y,u.z+=x.z,u.normalize(),l.push(u.x,u.y,u.z),x.copy(m)}for(let _=0;_<=t;_++){let M=n+_*h*s,y=Math.sin(M),S=Math.cos(M);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*y,f.y=e[E].y,f.z=e[E].x*S,o.push(f.x,f.y,f.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let v=l[3*E+0]*y,b=l[3*E+1],L=l[3*E+0]*S;c.push(v,b,L)}}for(let _=0;_<t;_++)for(let M=0;M<e.length-1;M++){let y=M+_*e.length,S=y,E=y+e.length,v=y+e.length+1,b=y+1;r.push(S,E,b),r.push(v,b,E)}this.setIndex(r),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},wo=class i extends ll{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},un=class i extends ct{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,f=e/a,d=t/l,u=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let _=p*d-o;for(let M=0;M<c;M++){let y=M*f-r;m.push(y,-_,0),x.push(0,0,1),g.push(M/a),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<a;_++){let M=_+c*p,y=_+c*(p+1),S=_+1+c*(p+1),E=_+1+c*p;u.push(M,y,E),u.push(y,S,E)}this.setIndex(u),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var To=class i extends ct{constructor(e=new Hn([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(r,3)),this.setAttribute("uv",new Ie(o,2));function c(h){let f=s.length/3,d=h.extractPoints(t),u=d.shape,m=d.holes;Ri.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=m.length;g<p;g++){let _=m[g];Ri.isClockWise(_)===!0&&(m[g]=_.reverse())}let x=Ri.triangulateShape(u,m);for(let g=0,p=m.length;g<p;g++){let _=m[g];u=u.concat(_)}for(let g=0,p=u.length;g<p;g++){let _=u[g];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,p=x.length;g<p;g++){let _=x[g],M=_[0]+f,y=_[1]+f,S=_[2]+f;n.push(M,y,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return r0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function r0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var It=class i extends ct{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new D,d=new D,u=[],m=[],x=[],g=[];for(let p=0;p<=n;p++){let _=[],M=p/n,y=o+M*a,S=e*Math.cos(y),E=Math.sqrt(e*e-S*S),v=0;p===0&&o===0?v=.5/t:p===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let L=b/t,P=s+L*r;f.x=-E*Math.cos(P),f.y=S,f.z=E*Math.sin(P),m.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),g.push(L+v,1-M),_.push(c++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let M=h[p][_+1],y=h[p][_],S=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&u.push(M,y,E),(p!==n-1||l<Math.PI)&&u.push(y,S,E)}this.setIndex(u),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var et=class i extends ct{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new D,u=new D,m=new D;for(let x=0;x<=n;x++){let g=o+x/n*a;for(let p=0;p<=s;p++){let _=p/s*r;u.x=(e+t*Math.cos(g))*Math.cos(_),u.y=(e+t*Math.cos(g))*Math.sin(_),u.z=t*Math.sin(g),c.push(u.x,u.y,u.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),m.subVectors(u,d).normalize(),h.push(m.x,m.y,m.z),f.push(p/s),f.push(x/n)}}for(let x=1;x<=n;x++)for(let g=1;g<=s;g++){let p=(s+1)*x+g-1,_=(s+1)*(x-1)+g-1,M=(s+1)*(x-1)+g,y=(s+1)*x+g;l.push(p,_,y),l.push(_,M,y)}this.setIndex(l),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(h,3)),this.setAttribute("uv",new Ie(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var yi=class i extends ct{constructor(e=new _o(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,c=new ae,h=new D,f=[],d=[],u=[],m=[];x(),this.setIndex(m),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(u,2));function x(){for(let M=0;M<t;M++)g(M);g(r===!1?t:0),_(),p()}function g(M){h=e.getPointAt(M/t,h);let y=o.normals[M],S=o.binormals[M];for(let E=0;E<=s;E++){let v=E/s*Math.PI*2,b=Math.sin(v),L=-Math.cos(v);l.x=L*y.x+b*S.x,l.y=L*y.y+b*S.y,l.z=L*y.z+b*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let M=1;M<=t;M++)for(let y=1;y<=s;y++){let S=(s+1)*(M-1)+(y-1),E=(s+1)*M+(y-1),v=(s+1)*M+y,b=(s+1)*(M-1)+y;m.push(S,E,b),m.push(E,v,b)}}function _(){for(let M=0;M<=t;M++)for(let y=0;y<=s;y++)c.x=M/t,c.y=y/s,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Vs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(rd(s))s.isRenderTargetTexture?(ot("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(rd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Cn(i){let e={};for(let t=0;t<i.length;t++){let n=Vs(i[t]);for(let s in n)e[s]=n[s]}return e}function rd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function o0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Jh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:St.workingColorSpace}var Fn={clone:Vs,merge:Cn},a0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xt=class extends xi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a0,this.fragmentShader=l0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Vs(e.uniforms),this.uniformsGroups=o0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Er=class extends Xt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Lt=class extends xi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ao=class extends Lt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ve(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ve(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ve(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Cs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var us=class extends xi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$o,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Us=class extends xi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fl=class extends xi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function lr(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Va(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xh,endingEnd:xh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case vh:r=e,a=2*t-n;break;case _h:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case vh:o=e,l=2*n-t;break;case _h:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,m=(n-t)/(s-t),x=m*m,g=x*m,p=-d*g+2*d*x-d*m,_=(1+d)*g+(-1.5-2*d)*x+(-.5+d)*m+1,M=(-1-u)*g+(1.5+u)*x+.5*m,y=u*g-u*x;for(let S=0;S!==a;++S)r[S]=p*o[h+S]+_*o[c+S]+M*o[l+S]+y*o[f+S];return r}},ml=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),f=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*f+o[l+d]*h;return r}},gl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let m=(n-t)/(s-t),x=1-m;for(let g=0;g!==a;++g)r[g]=o[c+g]*x+o[l+g]*m;return r}let d=a*2,u=e-1;for(let m=0;m!==a;++m){let x=o[c+m],g=o[l+m],p=u*d+m*2,_=f[p],M=f[p+1],y=e*d+m*2,S=h[y],E=h[y+1],v=h0(n,t,_,S,s);r[m]=tf(v,x,M,E,g)}return r}};function tf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function c0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function h0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=tf(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=c0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Jn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Va(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case eo:t=this.InterpolantFactoryMethodDiscrete;break;case il:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break;case gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ot("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return il;case this.InterpolantFactoryMethodSmooth:return Ya;case this.InterpolantFactoryMethodBezier:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Va(this.settings)&&(od(this.settings.inTangents,e),od(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Va(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(lt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(lt("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){lt("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){lt("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Qp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){lt("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let f=a*n,d=f-n,u=f+n;for(let m=0;m!==n;++m){let x=t[f+m];if(x!==t[d+m]||x!==t[u+m]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let u=0;u!==n;++u)t[d+u]=t[f+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Va(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function od(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ad(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Jn.prototype.ValueTypeName="";Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=il;var fs=class extends Jn{constructor(e,t,n){super(e,t,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=eo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};vl.prototype.ValueTypeName="color";var _l=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};_l.prototype.ValueTypeName="number";var yl=class extends ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ro=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yl(this.times,this.values,this.getValueSize(),e)}};Ro.prototype.ValueTypeName="quaternion";Ro.prototype.InterpolantFactoryMethodSmooth=void 0;var ps=class extends Jn{constructor(e,t,n){super(e,t,n)}};ps.prototype.ValueTypeName="string";ps.prototype.ValueBufferType=Array;ps.prototype.DefaultInterpolation=eo;ps.prototype.InterpolantFactoryMethodLinear=void 0;ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends Jn{constructor(e,t,n,s){super(e,t,n,s)}};Ml.prototype.ValueTypeName="vector";var Sl=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],m=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nf=new Sl,bl=class{constructor(e){this.manager=e!==void 0?e:nf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bl.DEFAULT_MATERIAL_NAME="__DEFAULT";var wr=class extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Co=class extends wr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},ph=new je,ld=new D,cd=new D,Po=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new as,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ld.setFromMatrixPosition(e.matrixWorld),t.position.copy(ld),cd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){ph.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ph,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===mr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(ph)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Wa=new D,Xa=new Wt,Ti=new D,Io=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Wa,Xa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Wa,Xa,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wa,Xa,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},rs=new D,hd=new ae,ud=new ae,Rn=class extends Io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){rs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(rs.x,rs.y).multiplyScalar(-e/rs.z),rs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rs.x,rs.y).multiplyScalar(-e/rs.z)}getViewSize(e,t){return this.getViewBounds(e,hd,ud),t.subVectors(ud,hd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Eh=class extends Po{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends wr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Fs=class extends Io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wh=class extends Po{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Do=class extends wr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new wh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Lo=class extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var cr=-90,hr=1,Tr=class extends on{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(cr,hr,e,t);s.layers=this.layers,this.add(s);let r=new Rn(cr,hr,e,t);r.layers=this.layers,this.add(r);let o=new Rn(cr,hr,e,t);o.layers=this.layers,this.add(o);let a=new Rn(cr,hr,e,t);a.layers=this.layers,this.add(a);let l=new Rn(cr,hr,e,t);l.layers=this.layers,this.add(l);let c=new Rn(cr,hr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ii)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,d,u),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},El=class extends Rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},No=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=u0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function u0(){this._document.hidden===!1&&this.reset()}var Kh="\\[\\]\\.:\\/",d0=new RegExp("["+Kh+"]","g"),Qh="[^"+Kh+"]",f0="[^"+Kh.replace("\\.","")+"]",p0=/((?:WC+[\/:])*)/.source.replace("WC",Qh),m0=/(WCOD+)?/.source.replace("WCOD",f0),g0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qh),x0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qh),v0=new RegExp("^"+p0+m0+g0+x0+"$"),_0=["material","materials","bones","map"],Th=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(d0,"")}static parseTrackName(e){let t=v0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ot("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Th;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Xy=new Float32Array(1);var su=class su{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};su.prototype.isMatrix2=!0;var Ah=su;var dd=new D,qa=new D,ur=new D,dr=new D,mh=new D,y0=new D,M0=new D,Uo=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){dd.subVectors(e,this.start),qa.subVectors(this.end,this.start);let n=qa.dot(qa);if(n===0)return 0;let r=qa.dot(dd)/n;return t&&(r=ft(r,0,1)),r}closestPointToPoint(e,t,n){let s=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(e,t=y0,n=M0){let s=10000000000000001e-32,r,o,a=this.start,l=e.start,c=this.end,h=e.end;ur.subVectors(c,a),dr.subVectors(h,l),mh.subVectors(a,l);let f=ur.dot(ur),d=dr.dot(dr),u=dr.dot(mh);if(f<=s&&d<=s)return t.copy(a),n.copy(l),t.distanceToSquared(n);if(f<=s)r=0,o=u/d,o=ft(o,0,1);else{let m=ur.dot(mh);if(d<=s)o=0,r=ft(-m/f,0,1);else{let x=ur.dot(dr),g=f*d-x*x;g!==0?r=ft((x*u-m*d)/g,0,1):r=0,o=(x*r+u)/d,o<0?(o=0,r=ft(-m/f,0,1)):o>1&&(o=1,r=ft((x-m)/f,0,1))}}return t.copy(a).addScaledVector(ur,r),n.copy(l).addScaledVector(dr,o),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function jh(i,e,t,n){let s=S0(n);switch(t){case Bh:return i*e;case Nl:return i*e/s.components*s.byteLength;case Ul:return i*e/s.components*s.byteLength;case ms:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case zh:return i*e*3/s.components*s.byteLength;case Qn:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case Vo:case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zl:case Gl:return Math.max(i,16)*Math.max(e,8)/4;case Bl:case Hl:return Math.max(i,8)*Math.max(e,8)/2;case kl:case Vl:case Xl:case ql:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wl:case Yo:case Yl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ec:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case ic:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case sc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case rc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case oc:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ac:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lc:case cc:case hc:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uc:case dc:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Zo:case fc:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(i){switch(i){case Gn:case Nh:return{byteLength:1,components:1};case Pr:case Uh:case an:return{byteLength:2,components:1};case Dl:case Ll:return{byteLength:2,components:4};case Si:case Il:case ri:return{byteLength:4,components:1};case Fh:case Oh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tl}}));typeof window<"u"&&(window.__THREE__?ot("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tl);function wf(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function T0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,m)=>u.start-m.start);let d=0;for(let u=1;u<f.length;u++){let m=f[d],x=f[u];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,f[d]=x)}f.length=d+1;for(let u=0,m=f.length;u<m;u++){let x=f[u];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var A0=`#ifdef USE_ALPHAHASH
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
}`,vt={alphahash_fragment:A0,alphahash_pars_fragment:R0,alphamap_fragment:C0,alphamap_pars_fragment:P0,alphatest_fragment:I0,alphatest_pars_fragment:D0,aomap_fragment:L0,aomap_pars_fragment:N0,batching_pars_vertex:U0,batching_vertex:F0,begin_vertex:O0,beginnormal_vertex:B0,bsdfs:z0,iridescence_fragment:H0,bumpmap_pars_fragment:G0,clipping_planes_fragment:k0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:W0,clipping_planes_vertex:X0,color_fragment:q0,color_pars_fragment:Y0,color_pars_vertex:Z0,color_vertex:$0,common:J0,defaultnormal_vertex:K0,displacementmap_pars_vertex:Q0,displacementmap_vertex:j0,emissivemap_fragment:eg,emissivemap_pars_fragment:tg,colorspace_fragment:ng,colorspace_pars_fragment:ig,envmap_fragment:sg,envmap_common_pars_fragment:rg,envmap_pars_fragment:og,envmap_pars_vertex:ag,envmap_physical_pars_fragment:vg,envmap_vertex:lg,fog_vertex:cg,fog_pars_vertex:hg,fog_fragment:ug,fog_pars_fragment:dg,gradientmap_pars_fragment:fg,lightmap_pars_fragment:pg,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:xg,lights_toon_fragment:_g,lights_toon_pars_fragment:yg,lights_phong_fragment:Mg,lights_phong_pars_fragment:Sg,lights_physical_fragment:bg,lights_physical_pars_fragment:Eg,lights_fragment_begin:wg,lights_fragment_maps:Tg,lights_fragment_end:Ag,lightprobes_pars_fragment:Rg,logdepthbuf_fragment:Cg,logdepthbuf_pars_fragment:Pg,logdepthbuf_pars_vertex:Ig,logdepthbuf_vertex:Dg,map_fragment:Lg,map_pars_fragment:Ng,map_particle_fragment:Ug,map_particle_pars_fragment:Fg,metalnessmap_fragment:Og,metalnessmap_pars_fragment:Bg,morphinstance_vertex:zg,morphcolor_vertex:Hg,morphnormal_vertex:Gg,morphtarget_pars_vertex:kg,morphtarget_vertex:Vg,normal_fragment_begin:Wg,normal_fragment_maps:Xg,normal_pars_fragment:qg,normal_pars_vertex:Yg,normal_vertex:Zg,normalmap_pars_fragment:$g,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:Qg,iridescence_pars_fragment:jg,opaque_fragment:ex,packing:tx,premultiplied_alpha_fragment:nx,project_vertex:ix,dithering_fragment:sx,dithering_pars_fragment:rx,roughnessmap_fragment:ox,roughnessmap_pars_fragment:ax,shadowmap_pars_fragment:lx,shadowmap_pars_vertex:cx,shadowmap_vertex:hx,shadowmask_pars_fragment:ux,skinbase_vertex:dx,skinning_pars_vertex:fx,skinning_vertex:px,skinnormal_vertex:mx,specularmap_fragment:gx,specularmap_pars_fragment:xx,tonemapping_fragment:vx,tonemapping_pars_fragment:_x,transmission_fragment:yx,transmission_pars_fragment:Mx,uv_pars_fragment:Sx,uv_pars_vertex:bx,uv_vertex:Ex,worldpos_vertex:wx,background_vert:Tx,background_frag:Ax,backgroundCube_vert:Rx,backgroundCube_frag:Cx,cube_vert:Px,cube_frag:Ix,depth_vert:Dx,depth_frag:Lx,distance_vert:Nx,distance_frag:Ux,equirect_vert:Fx,equirect_frag:Ox,linedashed_vert:Bx,linedashed_frag:zx,meshbasic_vert:Hx,meshbasic_frag:Gx,meshlambert_vert:kx,meshlambert_frag:Vx,meshmatcap_vert:Wx,meshmatcap_frag:Xx,meshnormal_vert:qx,meshnormal_frag:Yx,meshphong_vert:Zx,meshphong_frag:$x,meshphysical_vert:Jx,meshphysical_frag:Kx,meshtoon_vert:Qx,meshtoon_frag:jx,points_vert:ev,points_frag:tv,shadow_vert:nv,shadow_frag:iv,sprite_vert:sv,sprite_frag:rv},Ue={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},Ni={basic:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Cn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Cn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Cn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new ve(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Cn([Ue.points,Ue.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Cn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Cn([Ue.common,Ue.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Cn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Cn([Ue.sprite,Ue.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Cn([Ue.common,Ue.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Cn([Ue.lights,Ue.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Ni.physical={uniforms:Cn([Ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var gc={r:0,b:0,g:0},ov=new je,Tf=new pt;Tf.set(-1,0,0,0,1,0,0,0,1);function av(i,e,t,n,s,r){let o=new ve(0),a=s===!0?0:1,l,c,h=null,f=0,d=null;function u(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let y=_.backgroundBlurriness>0;M=e.get(M,y)}return M}function m(_){let M=!1,y=u(_);y===null?g(o,a):y&&y.isColor&&(g(y,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let y=u(M);y&&y.isCubeTexture?(c===void 0&&(c=new xt(new Zn(1,1,1),new Xt({name:"BackgroundCubeMaterial",uniforms:Vs(Ni.backgroundCube.uniforms),vertexShader:Ni.backgroundCube.vertexShader,fragmentShader:Ni.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,E,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ov.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tf),c.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,(h!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new xt(new un(2,2),new Xt({name:"BackgroundMaterial",uniforms:Vs(Ni.background.uniforms),vertexShader:Ni.background.vertexShader,fragmentShader:Ni.background.fragmentShader,side:Ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=St.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,M){_.getRGB(gc,Jh(i)),t.buffers.color.setClear(gc.r,gc.g,gc.b,M,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,g(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,g(o,a)},render:m,addToRenderList:x,dispose:p}}function lv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(R,C,A,w,U){let F=!1,O=f(R,w,A,C);r!==O&&(r=O,c(r.object)),F=u(R,w,A,U),F&&m(R,w,A,U),U!==null&&e.update(U,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,y(R,C,A,w),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return i.createVertexArray()}function c(R){return i.bindVertexArray(R)}function h(R){return i.deleteVertexArray(R)}function f(R,C,A,w){let U=w.wireframe===!0,F=n[C.id];F===void 0&&(F={},n[C.id]=F);let O=R.isInstancedMesh===!0?R.id:0,H=F[O];H===void 0&&(H={},F[O]=H);let G=H[A.id];G===void 0&&(G={},H[A.id]=G);let q=G[U];return q===void 0&&(q=d(l()),G[U]=q),q}function d(R){let C=[],A=[],w=[];for(let U=0;U<t;U++)C[U]=0,A[U]=0,w[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:A,attributeDivisors:w,object:R,attributes:{},index:null}}function u(R,C,A,w){let U=r.attributes,F=C.attributes,O=0,H=A.getAttributes();for(let G in H)if(H[G].location>=0){let J=U[G],W=F[G];if(W===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),J===void 0||J.attribute!==W||W&&J.data!==W.data)return!0;O++}return r.attributesNum!==O||r.index!==w}function m(R,C,A,w){let U={},F=C.attributes,O=0,H=A.getAttributes();for(let G in H)if(H[G].location>=0){let J=F[G];J===void 0&&(G==="instanceMatrix"&&R.instanceMatrix&&(J=R.instanceMatrix),G==="instanceColor"&&R.instanceColor&&(J=R.instanceColor));let W={};W.attribute=J,J&&J.data&&(W.data=J.data),U[G]=W,O++}r.attributes=U,r.attributesNum=O,r.index=w}function x(){let R=r.newAttributes;for(let C=0,A=R.length;C<A;C++)R[C]=0}function g(R){p(R,0)}function p(R,C){let A=r.newAttributes,w=r.enabledAttributes,U=r.attributeDivisors;A[R]=1,w[R]===0&&(i.enableVertexAttribArray(R),w[R]=1),U[R]!==C&&(i.vertexAttribDivisor(R,C),U[R]=C)}function _(){let R=r.newAttributes,C=r.enabledAttributes;for(let A=0,w=C.length;A<w;A++)C[A]!==R[A]&&(i.disableVertexAttribArray(A),C[A]=0)}function M(R,C,A,w,U,F,O){O===!0?i.vertexAttribIPointer(R,C,A,U,F):i.vertexAttribPointer(R,C,A,w,U,F)}function y(R,C,A,w){x();let U=w.attributes,F=A.getAttributes(),O=C.defaultAttributeValues;for(let H in F){let G=F[H];if(G.location>=0){let q=U[H];if(q===void 0&&(H==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),H==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),q!==void 0){let J=q.normalized,W=q.itemSize,j=e.get(q);if(j===void 0)continue;let X=j.buffer,ce=j.type,ge=j.bytesPerElement,he=ce===i.INT||ce===i.UNSIGNED_INT||q.gpuType===Il;if(q.isInterleavedBufferAttribute){let ue=q.data,Te=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,nt=q.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Le=0;Le<G.locationSize;Le++)p(G.location+Le,ue.meshPerAttribute);R.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Le=0;Le<G.locationSize;Le++)g(G.location+Le);i.bindBuffer(i.ARRAY_BUFFER,X);for(let Le=0;Le<G.locationSize;Le++)M(G.location+Le,W/G.locationSize,ce,J,Te*ge,(nt+W/G.locationSize*Le)*ge,he)}else{if(q.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)p(G.location+ue,q.meshPerAttribute);R.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,X);for(let ue=0;ue<G.locationSize;ue++)M(G.location+ue,W/G.locationSize,ce,J,W*ge,W/G.locationSize*ue*ge,he)}}else if(O!==void 0){let J=O[H];if(J!==void 0)switch(J.length){case 2:i.vertexAttrib2fv(G.location,J);break;case 3:i.vertexAttrib3fv(G.location,J);break;case 4:i.vertexAttrib4fv(G.location,J);break;default:i.vertexAttrib1fv(G.location,J)}}}}_()}function S(){L();for(let R in n){let C=n[R];for(let A in C){let w=C[A];for(let U in w){let F=w[U];for(let O in F)h(F[O].object),delete F[O];delete w[U]}}delete n[R]}}function E(R){if(n[R.id]===void 0)return;let C=n[R.id];for(let A in C){let w=C[A];for(let U in w){let F=w[U];for(let O in F)h(F[O].object),delete F[O];delete w[U]}}delete n[R.id]}function v(R){for(let C in n){let A=n[C];for(let w in A){let U=A[w];if(U[R.id]===void 0)continue;let F=U[R.id];for(let O in F)h(F[O].object),delete F[O];delete U[R.id]}}}function b(R){for(let C in n){let A=n[C],w=R.isInstancedMesh===!0?R.id:0,U=A[w];if(U!==void 0){for(let F in U){let O=U[F];for(let H in O)h(O[H].object),delete O[H];delete U[F]}delete A[w],Object.keys(A).length===0&&delete n[C]}}}function L(){P(),o=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function cv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function hv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==Qn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Gn&&v!==ri&&!b&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(ot("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&ot("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&ot("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:S,samples:E}}function uv(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ln,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){t=h(f,d,0)},this.setState=function(f,d,u){let m=f.clippingPlanes,x=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let _=r?0:n,M=_*4,y=p.clippingState||null;l.value=y,y=h(m,d,M,u);for(let S=0;S!==M;++S)y[S]=t[S];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,d,u,m){let x=f!==null?f.length:0,g=null;if(x!==0){if(g=l.value,m!==!0||g===null){let p=u+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let M=0,y=u;M!==x;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}var Qo=class extends jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Xt({name:"CubemapFromEquirect",uniforms:Vs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:Ji});r.uniforms.tEquirect.value=t;let o=new xt(s,r),a=t.minFilter;return t.minFilter===Mi&&(t.minFilter=Mn),new Tr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},sf=256,dv=3,fv=20,Af=256,Rf=16,pv=3,mv=new D,gv=new ve,Dr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Tr(1,10,null),this._boxMesh=new xt(new Zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=mv}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,m=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(gv));let g=new Tr(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=m,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=of(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sf,qh(e))}_fromTexture(e,t){e.mapping===Hs||e.mapping===Cr?this._setSize(e.image.length===0?sf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=rf(e,!1,!1),n=Math.log2(e)-dv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=rf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Hs||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=of()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=xv(),this._integrationMaterial=vv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Rf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-pv)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Af*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_v());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function rf(i,e,t){return new Qo(i,{minFilter:Mi,generateMipmaps:e,type:an,colorSpace:to,depthBuffer:t})}function jo(i,e,t){return new Xt({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:Sn,blending:Ji,depthTest:!1,depthWrite:!1})}function xv(){return jo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function yv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?o(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Rl||u===Cl)if(e.has(d)){let m=e.get(d).texture;return a(m,d.mapping)}else{let m=d.image;if(m&&m.height>0){let x=new Qo(m.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,m=u===Rl||u===Cl,x=u===Hs||u===Cr;if(m||x){let g=t.get(d),p=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Dr(i)),g=m?n.fromEquirectangular(d,g):n.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return m&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new Dr(i)),g=m?n.fromEquirectangular(d):n.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,t.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function a(d,u){return u===Rl?d.mapping=Hs:u===Cl&&(d.mapping=Cr),d}function l(d){let u=0,m=6;for(let x=0;x<m;x++)d[x]!==void 0&&u++;return u===m}function c(d){let u=d.target;u.removeEventListener("dispose",c);let m=e.get(u);m!==void 0&&(e.delete(u),m.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let m=t.get(u);m!==void 0&&(t.delete(u),m.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Mv(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Cs("WebGLRenderer: "+n+" extension not supported."),s}}}function Sv(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){l(m.target)}function l(m){m.index!==null&&e.remove(m.index);for(let g in m.attributes)e.remove(m.attributes[g]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(e.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function c(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(m){let x=m.attributes;for(let g in x)e.update(x[g],i.ARRAY_BUFFER)}function f(m){let x=m.index,g=m.attributes.position,p=0;if(g===void 0)return;let _=x!==null?x.array.length:g.array.length/3-1,M=g.count>=65535?co:lo,y=new M(Math.ceil(_/3)*6,1),S=y.array;if(x!==null){let v=x.array;p=x.version;for(let b=0,L=0;b<_;b+=3){let P=v[b+0],R=v[b+1],C=v[b+2];S[L++]=P,S[L++]=R,S[L++]=R,S[L++]=C,S[L++]=C,S[L++]=P}}else{p=g.version;for(let v=0,b=0;v<_;v+=3){let L=v+0,P=v+1,R=v+2;S[b++]=L,S[b++]=P,S[b++]=P,S[b++]=R,S[b++]=R,S[b++]=L}}y.version=p;let E=r.get(m);E&&e.remove(E),r.set(m,y)}function d(m){let x=r.get(m);if(x){let g=m.index;g!==null&&x.version<g.version&&f(m)}else f(m);return r.get(m)}function u(){for(let m in s){let x=s[m].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function bv(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*o),t.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*o,u),t.update(d,n,u))}function h(f,d,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let x=0;for(let g=0;g<u;g++)x+=d[g];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ev(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:lt("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,e,t){let n=new WeakMap,s=new Ot;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==f){let L=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",L)};d!==void 0&&d.texture.dispose();let u=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;u===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let y=a.attributes.position.count*M,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*S*4*f),v=new ro(E,y,S,f);v.type=ri,v.needsUpdate=!0;let b=M*4;for(let P=0;P<f;P++){let R=g[P],C=p[P],A=_[P],w=y*S*4*P;for(let U=0;U<R.count;U++){let F=U*b;u===!0&&(s.fromBufferAttribute(R,U),E[w+F+0]=s.x,E[w+F+1]=s.y,E[w+F+2]=s.z,E[w+F+3]=0),m===!0&&(s.fromBufferAttribute(C,U),E[w+F+4]=s.x,E[w+F+5]=s.y,E[w+F+6]=s.z,E[w+F+7]=0),x===!0&&(s.fromBufferAttribute(A,U),E[w+F+8]=s.x,E[w+F+9]=s.y,E[w+F+10]=s.z,E[w+F+11]=A.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new ae(y,S)},n.set(a,d),a.addEventListener("dispose",L)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let m=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Tv(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,d=e.get(c,f);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var Av={[Fo]:"LINEAR_TONE_MAPPING",[Oo]:"REINHARD_TONE_MAPPING",[Bo]:"CINEON_TONE_MAPPING",[zs]:"ACES_FILMIC_TONE_MAPPING",[Ho]:"AGX_TONE_MAPPING",[Go]:"NEUTRAL_TONE_MAPPING",[zo]:"CUSTOM_TONE_MAPPING"};function Rv(i,e,t,n,s,r){let o=new jt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ct;h.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let f=new Er({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new xt(h,f),u=new Fs(-1,1,1,-1,0,1),m=null,x=null,g=!1,p,_=null,M=[],y=!1;this.setSize=function(S,E){o.setSize(S,E),a!==null&&a.setSize(S,E),l!==null&&l.setSize(S,E);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(S,E)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let E=o.width,v=o.height;M.length>0&&a===null&&(a=new jt(E,v,{type:an,depthBuffer:!1,stencilBuffer:!1}),l=new jt(E,v,{type:an,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(L=>L.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new Zi(E,v),r===!0&&(c.format=Ki,c.type=Gs)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let L=0;L<M.length;L++){let P=M[L];P.setSize&&P.setSize(E,v),b&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(S,E){if(g||S.toneMapping===Di&&M.length===0)return!1;if(_=E,E!==null){let v=E.width,b=E.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return y===!1&&S.setRenderTarget(o),p=S.toneMapping,S.toneMapping=Di,!0},this.hasRenderPass=function(){return y},this.end=function(S,E){S.toneMapping=p,g=!0;let v=o,b=a;for(let L=0;L<M.length;L++){let P=M[L];P.enabled!==!1&&(P.render(S,b,v,E),P.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(m!==S.outputColorSpace||x!==S.toneMapping){m=S.outputColorSpace,x=S.toneMapping,f.defines={},St.getTransfer(m)===Ft&&(f.defines.SRGB_TRANSFER="");let L=Av[x];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=v.texture,S.setRenderTarget(_),S.render(d,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Cf=new Nn,Pf=new Zi(1,1),If=new po(1),Df=new ro,Lf=new ol,Nf=new fo,lf=[],cf=[],hf=new Float32Array(16),uf=new Float32Array(9),df=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=lf[s];if(r===void 0&&(r=new Float32Array(s),lf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function dn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _c(i,e){let t=cf[e];t===void 0&&(t=new Int32Array(e),cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Cv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Pv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function Iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(dn(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function Dv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function Lv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;df.set(n),i.uniformMatrix2fv(this.addr,!1,df),fn(t,n)}}function Nv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;uf.set(n),i.uniformMatrix3fv(this.addr,!1,uf),fn(t,n)}}function Uv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(dn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(dn(t,n))return;hf.set(n),i.uniformMatrix4fv(this.addr,!1,hf),fn(t,n)}}function Fv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Ov(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function Bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function zv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function Hv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(dn(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function kv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(dn(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function Vv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(dn(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function yc(i){return i.version===0&&(i.compareFunction=kh,i.needsUpdate=!0),i}function Wv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=yc(Pf):r=Cf,t.setTexture2D(e||r,s)}function Xv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Lf,s)}function qv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=yc(If):r=Nf,t.setTextureCube(e||r,s)}function Yv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Df,s)}function Zv(i){switch(i){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Dv;case 35674:return Lv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return Gv;case 36295:return kv;case 36296:return Vv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function $v(i,e){i.uniform1fv(this.addr,e)}function Jv(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Kv(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Qv(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function jv(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function e_(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function t_(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function n_(i,e){i.uniform1iv(this.addr,e)}function i_(i,e){i.uniform2iv(this.addr,e)}function s_(i,e){i.uniform3iv(this.addr,e)}function r_(i,e){i.uniform4iv(this.addr,e)}function o_(i,e){i.uniform1uiv(this.addr,e)}function a_(i,e){i.uniform2uiv(this.addr,e)}function l_(i,e){i.uniform3uiv(this.addr,e)}function c_(i,e){i.uniform4uiv(this.addr,e)}function h_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=yc(Pf):o=Cf;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function u_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Lf,r[o])}function d_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=yc(If):o=Nf;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function f_(i,e,t){let n=this.cache,s=e.length,r=_c(t,s);dn(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Df,r[o])}function p_(i){switch(i){case 5126:return $v;case 35664:return Jv;case 35665:return Kv;case 35666:return Qv;case 35674:return jv;case 35675:return e_;case 35676:return t_;case 5124:case 35670:return n_;case 35667:case 35671:return i_;case 35668:case 35672:return s_;case 35669:case 35673:return r_;case 5125:return o_;case 36294:return a_;case 36295:return l_;case 36296:return c_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return u_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return f_}}var au=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},lu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=p_(t.type)}},cu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ru=/(\w+)(\])?(\[|\.)?/g;function ff(i,e){i.seq.push(e),i.map[e.id]=e}function m_(i,e,t){let n=i.name,s=n.length;for(ru.lastIndex=0;;){let r=ru.exec(n),o=ru.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ff(t,c===void 0?new au(a,i,e):new lu(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new cu(a),ff(t,f)),t=f}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);m_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function pf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var g_=37297,x_=0;function v_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var mf=new pt;function __(i){St._getMatrix(mf,St.workingColorSpace,i);let e=`mat3( ${mf.elements.map(t=>t.toFixed(4))} )`;switch(St.getTransfer(i)){case no:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return ot("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function gf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(e),a)}else return r}function y_(i,e){let t=__(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var M_={[Fo]:"Linear",[Oo]:"Reinhard",[Bo]:"Cineon",[zs]:"ACESFilmic",[Ho]:"AgX",[Go]:"Neutral",[zo]:"Custom"};function S_(i,e){let t=M_[e];return t===void 0?(ot("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xc=new D;function b_(){St.getLuminanceCoefficients(xc);let i=xc.x.toFixed(4),e=xc.y.toFixed(4),t=xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function w_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function T_(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ko(i){return i!==""}function xf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function vf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var A_=/^[ \t]*#include +<([\w\d./]+)>/gm;function hu(i){return i.replace(A_,R_)}function R_(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return hu(t)}var C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _f(i){return i.replace(C_,P_)}function P_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function yf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var I_={[Os]:"SHADOWMAP_TYPE_PCF",[Ar]:"SHADOWMAP_TYPE_VSM"};function D_(i){return I_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var L_={[Cr]:"ENVMAP_MODE_REFRACTION"};function N_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":L_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var U_={[Al]:"ENVMAP_BLENDING_MULTIPLY",[Nd]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function F_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":U_[i.combine]||"ENVMAP_BLENDING_NONE"}function O_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=D_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=N_(t),f=F_(t),d=E_(t),u=w_(r),m=s.createProgram(),x,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(x=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[yf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?vt.tonemapping_pars_fragment:"",t.toneMapping!==Di?S_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,y_("linearToOutputTexel",t.outputColorSpace),b_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ko).join(`
`)),o=hu(o),o=xf(o,t),o=vf(o,t),a=hu(a),a=xf(a,t),a=vf(a,t),o=_f(o),a=_f(a),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",t.glslVersion===Wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=p+x+o,M=p+g+a,y=pf(s,s.VERTEX_SHADER,_),S=pf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,S),t.index0AttributeName!==void 0?s.bindAttribLocation(m,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function E(P){if(i.debug.checkShaderErrors){let R=s.getProgramInfoLog(m)||"",C=s.getShaderInfoLog(y)||"",A=s.getShaderInfoLog(S)||"",w=R.trim(),U=C.trim(),F=A.trim(),O=!0,H=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,S);else{let G=gf(s,y,"vertex"),q=gf(s,S,"fragment");lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+w+`
`+G+`
`+q)}else w!==""?ot("WebGLProgram: Program Info Log:",w):(U===""||F==="")&&(H=!1);H&&(P.diagnostics={runnable:O,programLog:w,vertexShader:{log:U,prefix:x},fragmentShader:{log:F,prefix:g}})}s.deleteShader(y),s.deleteShader(S),v=new Ir(s,m),b=T_(s,m)}let v;this.getUniforms=function(){return v===void 0&&E(this),v};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(m,g_)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=x_++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=S,this}var B_=0,uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new du(e),t.set(e,n)),n}},du=class{constructor(e){this.id=B_++,this.code=e,this.usedTimes=0}};function z_(i){return i===ms||i===Yo||i===Zo}function H_(i,e,t,n,s,r){let o=new oo,a=new uu,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function m(v,b,L,P,R,C){let A=P.fog,w=R.geometry,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?P.environment:null,F=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||U,F),H=d[v.type],G=n.precision;v.precision!==null&&(G=n.getMaxPrecision(v.precision),G!==v.precision&&ot("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let q=w.morphAttributes.position||w.morphAttributes.normal||w.morphAttributes.color,J=q!==void 0?q.length:0,W=0;w.morphAttributes.position!==void 0&&(W=1),w.morphAttributes.normal!==void 0&&(W=2),w.morphAttributes.color!==void 0&&(W=3);let j,X,ce,ge;if(H){let Ce=Ni[H];j=Ce.vertexShader,X=Ce.fragmentShader}else{j=v.vertexShader,X=v.fragmentShader;let Ce=a.getVertexShaderStage(v),Tt=a.getFragmentShaderStage(v);a.update(v,Ce,Tt),ce=Ce.id,ge=Tt.id}let he=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Te=R.isInstancedMesh===!0,nt=R.isBatchedMesh===!0,Le=!!v.map,Ke=!!v.matcap,Ze=!!O,le=Ze&&O.isPMREMTexture===!0,we=!!v.aoMap,Ee=!!v.lightMap,Re=!!v.bumpMap&&v.wireframe===!1,Me=!!v.normalMap,Qe=!!v.displacementMap,Be=!!v.emissiveMap,Je=!!v.metalnessMap,it=!!v.roughnessMap,mt=v.anisotropy>0,z=v.clearcoat>0,Mt=v.diffuseRoughness>0,rt=v.dispersion>0,_t=v.retroreflectivity>0,Se=v.iridescence>0,ut=v.sheen>0,re=v.transmission>0,pe=mt&&!!v.anisotropyMap,N=z&&!!v.clearcoatMap,T=z&&!!v.clearcoatNormalMap,Z=z&&!!v.clearcoatRoughnessMap,de=Mt&&!!v.diffuseRoughnessMap,oe=Se&&!!v.iridescenceMap,V=Se&&!!v.iridescenceThicknessMap,se=ut&&!!v.sheenColorMap,Y=ut&&!!v.sheenRoughnessMap,K=!!v.specularMap,fe=!!v.specularColorMap,B=!!v.specularIntensityMap,ie=re&&!!v.transmissionMap,ee=re&&!!v.thicknessMap,xe=!!v.gradientMap,_e=!!v.alphaMap,ye=v.alphaTest>0,ze=!!v.alphaHash,Xe=!!v.extensions,me=Di;v.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(me=i.toneMapping);let Fe=le?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,He={shaderID:H,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:X,defines:v.defines,customVertexShaderID:ce,customFragmentShaderID:ge,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:nt,batchingColor:nt&&R._colorsTexture!==null,instancing:Te,instancingColor:Te&&R.instanceColor!==null,instancingMorph:Te&&R.morphTexture!==null,outputColorSpace:he===null?i.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:St.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Le,matcap:Ke,envMap:Ze,envMapMode:Ze&&O.mapping,envMapPMREM:le,envMapMaxLod:le?Fe.length-1:null,envMapSize:le?Fe[0].width:null,aoMap:we,lightMap:Ee,bumpMap:Re,normalMap:Me,displacementMap:Qe,emissiveMap:Be,normalMapObjectSpace:Me&&v.normalMapType===Bd,normalMapTangentSpace:Me&&v.normalMapType===$o,packedNormalMap:Me&&v.normalMapType===$o&&z_(v.normalMap.format),metalnessMap:Je,roughnessMap:it,anisotropy:mt,anisotropyMap:pe,clearcoat:z,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Mt,diffuseRoughnessMap:de,dispersion:rt,retroreflection:_t,iridescence:Se,iridescenceMap:oe,iridescenceThicknessMap:V,sheen:ut,sheenColorMap:se,sheenRoughnessMap:Y,specularMap:K,specularColorMap:fe,specularIntensityMap:B,transmission:re,transmissionMap:ie,thicknessMap:ee,gradientMap:xe,opaque:v.transparent===!1&&v.blending===Rr&&v.alphaToCoverage===!1,alphaMap:_e,alphaTest:ye,alphaHash:ze,combine:v.combine,mapUv:Le&&u(v.map.channel),aoMapUv:we&&u(v.aoMap.channel),lightMapUv:Ee&&u(v.lightMap.channel),bumpMapUv:Re&&u(v.bumpMap.channel),normalMapUv:Me&&u(v.normalMap.channel),displacementMapUv:Qe&&u(v.displacementMap.channel),emissiveMapUv:Be&&u(v.emissiveMap.channel),metalnessMapUv:Je&&u(v.metalnessMap.channel),roughnessMapUv:it&&u(v.roughnessMap.channel),anisotropyMapUv:pe&&u(v.anisotropyMap.channel),clearcoatMapUv:N&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:oe&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:V&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:se&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(v.sheenRoughnessMap.channel),specularMapUv:K&&u(v.specularMap.channel),specularColorMapUv:fe&&u(v.specularColorMap.channel),specularIntensityMapUv:B&&u(v.specularIntensityMap.channel),transmissionMapUv:ie&&u(v.transmissionMap.channel),thicknessMapUv:ee&&u(v.thicknessMap.channel),alphaMapUv:_e&&u(v.alphaMap.channel),vertexTangents:!!w.attributes.tangent&&(Me||mt),vertexNormals:!!w.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!w.attributes.color&&w.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!w.attributes.uv&&(Le||_e),fog:!!A,useFog:v.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||w.attributes.normal===void 0&&Me===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ue,skinning:R.isSkinnedMesh===!0,hasPositionAttribute:w.attributes.position!==void 0,morphTargets:w.morphAttributes.position!==void 0,morphNormals:w.morphAttributes.normal!==void 0,morphColors:w.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:W,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:C.filter(Ce=>Ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Le&&v.map.isVideoTexture===!0&&St.getTransfer(v.map.colorSpace)===Ft,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&St.getTransfer(v.emissiveMap.colorSpace)===Ft,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nt,flipSided:v.side===Sn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Xe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&v.extensions.multiDraw===!0||nt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return He.vertexUv1s=l.has(1),He.vertexUv2s=l.has(2),He.vertexUv3s=l.has(3),l.clear(),He}function x(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let L in v.defines)b.push(L),b.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(g(b,v),p(b,v),b.push(i.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function g(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function p(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function _(v){let b=d[v.type],L;if(b){let P=Ni[b];L=Fn.clone(P.uniforms)}else L=v.uniforms;return L}function M(v,b){let L=h.get(b);return L!==void 0?++L.usedTimes:(L=new O_(i,b,v,s),c.push(L),h.set(b,L)),L}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function S(v){a.remove(v)}function E(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:S,programs:c,dispose:E}}function G_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function k_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Mf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Sf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function a(d,u,m,x,g,p){let _=i[e];return _===void 0?(_={id:d.id,object:d,geometry:u,material:m,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:g,group:p},i[e]=_):(_.id=d.id,_.object=d,_.geometry=u,_.material=m,_.materialVariant=o(d),_.groupOrder=x,_.renderOrder=d.renderOrder,_.z=g,_.group=p),e++,_}function l(d,u,m,x,g,p,_){_.reversedDepth===!0&&(g=-g);let M=a(d,u,m,x,g,p);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):t.push(M)}function c(d,u,m,x,g,p){let _=a(d,u,m,x,g,p);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):t.unshift(_)}function h(d,u){t.length>1&&t.sort(d||k_),n.length>1&&n.sort(u||Mf),s.length>1&&s.sort(u||Mf)}function f(){for(let d=e,u=i.length;d<u;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function V_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Sf,i.set(n,[o])):s>=r.length?(o=new Sf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function W_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new ve};break;case"SpotLight":t={position:new D,direction:new D,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":t={color:new ve,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function X_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var q_=0;function Y_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Z_(i){let e=new W_,t=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new je,o=new je;function a(c){let h=0,f=0,d=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,m=0,x=0,g=0,p=0,_=0,M=0,y=0,S=0,E=0,v=0,b=0,L=0,P=0;c.sort(Y_);for(let C=0,A=c.length;C<A;C++){let w=c[C],U=w.color,F=w.intensity,O=w.distance,H=null;if(w.shadow&&w.shadow.map&&(w.shadow.map.texture.format===ms?H=w.shadow.map.texture:H=w.shadow.map.depthTexture||w.shadow.map.texture),w.isAmbientLight)h+=U.r*F,f+=U.g*F,d+=U.b*F;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],F);P++}else if(w.isSunLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,J=t.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[m]=J,n.sunShadowMap[m]=H;let W=q.getViewportCount();for(let j=0;j<W;j++)n.sunShadowMatrix[x+j]=q.getMatrix(j),n.sunShadowCascade[x+j]=q._cascadeData[j];x+=W,m++}n.sun[u]=G,u++}else if(w.isDirectionalLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let q=w.shadow,J=t.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.directionalShadow[g]=J,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=w.shadow.matrix,S++}n.directional[g]=G,g++}else if(w.isSpotLight){let G=e.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(U).multiplyScalar(F),G.distance=O,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[_]=G;let q=w.shadow;if(w.map&&(n.spotLightMap[b]=w.map,b++,q.updateMatrices(w),w.castShadow&&L++),n.spotLightMatrix[_]=q.matrix,w.castShadow){let J=t.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,n.spotShadow[_]=J,n.spotShadowMap[_]=H,v++}_++}else if(w.isRectAreaLight){let G=e.get(w);G.color.copy(U).multiplyScalar(F),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[M]=G,M++}else if(w.isPointLight){let G=e.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){let q=w.shadow,J=t.get(w);J.shadowIntensity=q.intensity,J.shadowBias=q.bias,J.shadowNormalBias=q.normalBias,J.shadowRadius=q.radius,J.shadowMapSize=q.mapSize,J.shadowCameraNear=q.camera.near,J.shadowCameraFar=q.camera.far,n.pointShadow[p]=J,n.pointShadowMap[p]=H,n.pointShadowMatrix[p]=w.shadow.matrix,E++}n.point[p]=G,p++}else if(w.isHemisphereLight){let G=e.get(w);G.skyColor.copy(w.color).multiplyScalar(F),G.groundColor.copy(w.groundColor).multiplyScalar(F),n.hemi[y]=G,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ue.LTC_FLOAT_1,n.rectAreaLTC2=Ue.LTC_FLOAT_2):(n.rectAreaLTC1=Ue.LTC_HALF_1,n.rectAreaLTC2=Ue.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==p||R.spotLength!==_||R.rectAreaLength!==M||R.hemiLength!==y||R.numSunShadows!==m||R.numDirectionalShadows!==S||R.numPointShadows!==E||R.numSpotShadows!==v||R.numSpotMaps!==b||R.numLightProbes!==P)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=M,n.point.length=p,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-L,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,R.sunLength=u,R.directionalLength=g,R.pointLength=p,R.spotLength=_,R.rectAreaLength=M,R.hemiLength=y,R.numSunShadows=m,R.numDirectionalShadows=S,R.numPointShadows=E,R.numSpotShadows=v,R.numSpotMaps=b,R.numLightProbes=P,n.version=q_++)}function l(c,h){let f=0,d=0,u=0,m=0,x=0,g=0,p=h.matrixWorldInverse;for(let _=0,M=c.length;_<M;_++){let y=c[_];if(y.isSunLight){let S=n.sun[f];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),f++}else if(y.isDirectionalLight){let S=n.directional[d];S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),d++}else if(y.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),S.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(p),m++}else if(y.isRectAreaLight){let S=n.rectArea[x];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),o.identity(),r.copy(y.matrixWorld),r.premultiply(p),o.extractRotation(r),S.halfWidth.set(y.width*.5,0,0),S.halfHeight.set(0,y.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let S=n.point[u];S.position.setFromMatrixPosition(y.matrixWorld),S.position.applyMatrix4(p),u++}else if(y.isHemisphereLight){let S=n.hemi[g];S.direction.setFromMatrixPosition(y.matrixWorld),S.direction.transformDirection(p),g++}}}return{setup:a,setupView:l,state:n}}function bf(i){let e=new Z_(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):t.push(f)}function a(f){n.push(f)}function l(){e.setup(t),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new bf(i),e.set(s,[a])):r>=o.length?(a=new bf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var J_=`void main() {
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
}`,Q_=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],j_=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],Ef=new je,Jo=new D,ou=new D;function ey(i,e,t){let n=new as,s=new ae,r=new ae,o=new Ot,a=new Us,l=new fl,c={},h=t.maxTextureSize,f={[Ii]:Sn,[Sn]:Ii,[Nt]:Nt},d=new Xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:J_,fragmentShader:K_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let m=new ct;m.setAttribute("position",new bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new xt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Os;let p=this.type;this.render=function(E,v,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===md&&(ot("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Os);let L=i.getRenderTarget(),P=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Ji),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let A=p!==this.type;A&&v.traverse(function(w){w.material&&(Array.isArray(w.material)?w.material.forEach(U=>U.needsUpdate=!0):w.material.needsUpdate=!0)});for(let w=0,U=E.length;w<U;w++){let F=E[w],O=F.shadow;if(O===void 0){ot("WebGLShadowMap:",F,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let H=O.getFrameExtents();s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||A===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Ar){if(F.isPointLight){ot("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new jt(s.x,s.y,{format:ms,type:an,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),O.map.texture.name=F.name+".shadowMap",O.map.depthTexture=new Zi(s.x,s.y,ri),O.map.depthTexture.name=F.name+".shadowMapDepth",O.map.depthTexture.format=Yi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vn,O.map.depthTexture.magFilter=vn}else F.isPointLight?(O.map=new Qo(s.x),O.map.depthTexture=new po(s.x,Si)):(O.map=new jt(s.x,s.y),O.map.depthTexture=new Zi(s.x,s.y,Si)),O.map.depthTexture.name=F.name+".shadowMap",O.map.depthTexture.format=Yi,this.type===Os?(O.map.depthTexture.compareFunction=G?Gh:Hh,O.map.depthTexture.minFilter=Mn,O.map.depthTexture.magFilter=Mn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=vn,O.map.depthTexture.magFilter=vn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let q=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();F.isPointLight!==!0&&O.updateMatrices(F,b);let J=O.camera.layers.mask&4294967294?O.camera.layers:b.layers;for(let W=0;W<q;W++){let j=O.getCamera(W);if(F.isPointLight){let X=O.camera,ce=O.matrix,ge=F.distance||X.far;ge!==X.far&&(X.far=ge,X.updateProjectionMatrix()),Jo.setFromMatrixPosition(F.matrixWorld),X.position.copy(Jo),ou.copy(X.position),ou.add(Q_[W]),X.up.copy(j_[W]),X.lookAt(ou),X.updateMatrixWorld(),ce.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Ef.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ef,X.coordinateSystem,X.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,W),i.clear();else{W===0&&(i.setRenderTarget(O.map),i.clear());let X=O.getViewport(W);o.set(r.x*X.x,r.y*X.y,r.x*X.z,r.y*X.w),C.viewport(o)}n=O.getFrustum(W),y(v,b,j,F,J,this.type)}O.isPointLightShadow!==!0&&this.type===Ar&&_(O,b),O.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(L,P,R)};function _(E,v){let b=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new jt(s.x,s.y,{format:ms,type:an}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),d.uniforms.shadow_pass.value=E.map.depthTexture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(v,null,b,d,x,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(v,null,b,u,x,null)}function M(E,v,b,L){let P=null,R=b.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)P=R;else if(P=b.isPointLight===!0?l:a,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let C=P.uuid,A=v.uuid,w=c[C];w===void 0&&(w={},c[C]=w);let U=w[A];U===void 0&&(U=P.clone(),w[A]=U,v.addEventListener("dispose",S)),P=U}if(P.visible=v.visible,P.wireframe=v.wireframe,L===Ar?P.side=v.shadowSide!==null?v.shadowSide:v.side:P.side=v.shadowSide!==null?v.shadowSide:f[v.side],P.alphaMap=v.alphaMap,P.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,P.map=v.map,P.clipShadows=v.clipShadows,P.clippingPlanes=v.clippingPlanes,P.clipIntersection=v.clipIntersection,P.displacementMap=v.displacementMap,P.displacementScale=v.displacementScale,P.displacementBias=v.displacementBias,P.wireframeLinewidth=v.wireframeLinewidth,P.linewidth=v.linewidth,b.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let C=i.properties.get(P);C.light=b}return P}function y(E,v,b,L,P,R){if(E.visible===!1)return;if(E.layers.test(P)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&R===Ar)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,E.matrixWorld);let w=e.update(E),U=E.material;if(Array.isArray(U)){let F=w.groups;for(let O=0,H=F.length;O<H;O++){let G=F[O],q=U[G.materialIndex];if(q&&q.visible){let J=M(E,q,L,R);E.onBeforeShadow(i,E,v,b,w,J,G),i.renderBufferDirect(b,null,w,J,E,G),E.onAfterShadow(i,E,v,b,w,J,G)}}}else if(U.visible){let F=M(E,U,L,R);E.onBeforeShadow(i,E,v,b,w,F,null),i.renderBufferDirect(b,null,w,F,E,null),E.onAfterShadow(i,E,v,b,w,F,null)}}let A=E.children;for(let w=0,U=A.length;w<U;w++)y(A[w],v,b,L,P,R)}function S(E){E.target.removeEventListener("dispose",S);for(let b in c){let L=c[b],P=E.target.uuid;P in L&&(L[P].dispose(),delete L[P])}}}function ty(i,e){function t(){let B=!1,ie=new Ot,ee=null,xe=new Ot(0,0,0,0);return{setMask:function(_e){ee!==_e&&!B&&(i.colorMask(_e,_e,_e,_e),ee=_e)},setLocked:function(_e){B=_e},setClear:function(_e,ye,ze,Xe,me){me===!0&&(_e*=Xe,ye*=Xe,ze*=Xe),ie.set(_e,ye,ze,Xe),xe.equals(ie)===!1&&(i.clearColor(_e,ye,ze,Xe),xe.copy(ie))},reset:function(){B=!1,ee=null,xe.set(-1,0,0,0)}}}function n(){let B=!1,ie=!1,ee=null,xe=null,_e=null;return{setReversed:function(ye){if(ie!==ye){let ze=e.get("EXT_clip_control");ye?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),ie=ye;let Xe=_e;_e=null,this.setClear(Xe)}},getReversed:function(){return ie},setTest:function(ye){ye?ue(i.DEPTH_TEST):Te(i.DEPTH_TEST)},setMask:function(ye){ee!==ye&&!B&&(i.depthMask(ye),ee=ye)},setFunc:function(ye){if(ie&&(ye=Zd[ye]),xe!==ye){switch(ye){case $a:i.depthFunc(i.NEVER);break;case Ja:i.depthFunc(i.ALWAYS);break;case Ka:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case Qa:i.depthFunc(i.EQUAL);break;case ja:i.depthFunc(i.GEQUAL);break;case el:i.depthFunc(i.GREATER);break;case tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xe=ye}},setLocked:function(ye){B=ye},setClear:function(ye){_e!==ye&&(_e=ye,ie&&(ye=1-ye),i.clearDepth(ye))},reset:function(){B=!1,ee=null,xe=null,_e=null,ie=!1}}}function s(){let B=!1,ie=null,ee=null,xe=null,_e=null,ye=null,ze=null,Xe=null,me=null;return{setTest:function(Fe){B||(Fe?ue(i.STENCIL_TEST):Te(i.STENCIL_TEST))},setMask:function(Fe){ie!==Fe&&!B&&(i.stencilMask(Fe),ie=Fe)},setFunc:function(Fe,He,Ce){(ee!==Fe||xe!==He||_e!==Ce)&&(i.stencilFunc(Fe,He,Ce),ee=Fe,xe=He,_e=Ce)},setOp:function(Fe,He,Ce){(ye!==Fe||ze!==He||Xe!==Ce)&&(i.stencilOp(Fe,He,Ce),ye=Fe,ze=He,Xe=Ce)},setLocked:function(Fe){B=Fe},setClear:function(Fe){me!==Fe&&(i.clearStencil(Fe),me=Fe)},reset:function(){B=!1,ie=null,ee=null,xe=null,_e=null,ye=null,ze=null,Xe=null,me=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,S=null,E=null,v=null,b=new ve(0,0,0),L=0,P=!1,R=null,C=null,A=null,w=null,U=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let q=null,J={},W=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),X=new Ot().fromArray(W),ce=new Ot().fromArray(j);function ge(B,ie,ee,xe){let _e=new Uint8Array(4),ye=i.createTexture();i.bindTexture(B,ye),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<ee;ze++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,xe,0,i.RGBA,i.UNSIGNED_BYTE,_e):i.texImage2D(ie+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_e);return ye}let he={};he[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),he[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),he[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(pr),Re(!1),Me(Rh),ue(i.CULL_FACE),we(Ji);function ue(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function Te(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function nt(B,ie){return d[B]!==ie?(i.bindFramebuffer(B,ie),d[B]=ie,B===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ie),B===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function Le(B,ie){let ee=m,xe=!1;if(B){ee=u.get(ie),ee===void 0&&(ee=[],u.set(ie,ee));let _e=B.textures;if(ee.length!==_e.length||ee[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,ze=_e.length;ye<ze;ye++)ee[ye]=i.COLOR_ATTACHMENT0+ye;ee.length=_e.length,xe=!0}}else ee[0]!==i.BACK&&(ee[0]=i.BACK,xe=!0);xe&&i.drawBuffers(ee)}function Ke(B){return x!==B?(i.useProgram(B),x=B,!0):!1}let Ze={[Bs]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[vd]:i.FUNC_REVERSE_SUBTRACT};Ze[_d]=i.MIN,Ze[yd]=i.MAX;let le={[Md]:i.ZERO,[Sd]:i.ONE,[bd]:i.SRC_COLOR,[Ih]:i.SRC_ALPHA,[Cd]:i.SRC_ALPHA_SATURATE,[Ad]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[Dh]:i.ONE_MINUS_SRC_ALPHA,[Rd]:i.ONE_MINUS_DST_COLOR,[Td]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Id]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ld]:i.ONE_MINUS_CONSTANT_ALPHA};function we(B,ie,ee,xe,_e,ye,ze,Xe,me,Fe){if(B===Ji){g===!0&&(Te(i.BLEND),g=!1);return}if(g===!1&&(ue(i.BLEND),g=!0),B!==gd){if(B!==p||Fe!==P){if((_!==Bs||S!==Bs)&&(i.blendEquation(i.FUNC_ADD),_=Bs,S=Bs),Fe)switch(B){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case Ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ph:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:lt("WebGLState: Invalid blending: ",B);break}else switch(B){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ch:lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ph:lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:lt("WebGLState: Invalid blending: ",B);break}M=null,y=null,E=null,v=null,b.set(0,0,0),L=0,p=B,P=Fe}return}_e=_e||ie,ye=ye||ee,ze=ze||xe,(ie!==_||_e!==S)&&(i.blendEquationSeparate(Ze[ie],Ze[_e]),_=ie,S=_e),(ee!==M||xe!==y||ye!==E||ze!==v)&&(i.blendFuncSeparate(le[ee],le[xe],le[ye],le[ze]),M=ee,y=xe,E=ye,v=ze),(Xe.equals(b)===!1||me!==L)&&(i.blendColor(Xe.r,Xe.g,Xe.b,me),b.copy(Xe),L=me),p=B,P=!1}function Ee(B,ie){B.side===Nt?Te(i.CULL_FACE):ue(i.CULL_FACE);let ee=B.side===Sn;ie&&(ee=!ee),Re(ee),B.blending===Rr&&B.transparent===!1?we(Ji):we(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),o.setFunc(B.depthFunc),o.setTest(B.depthTest),o.setMask(B.depthWrite),r.setMask(B.colorWrite);let xe=B.stencilWrite;a.setTest(xe),xe&&(a.setMask(B.stencilWriteMask),a.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),a.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Be(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Te(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(B){R!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),R=B)}function Me(B){B!==fd?(ue(i.CULL_FACE),B!==C&&(B===Rh?i.cullFace(i.BACK):B===pd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Te(i.CULL_FACE),C=B}function Qe(B){B!==A&&(O&&i.lineWidth(B),A=B)}function Be(B,ie,ee){B?(ue(i.POLYGON_OFFSET_FILL),(w!==ie||U!==ee)&&(w=ie,U=ee,o.getReversed()&&(ie=-ie,ee=-ee),i.polygonOffset(ie,ee))):Te(i.POLYGON_OFFSET_FILL)}function Je(B){B?ue(i.SCISSOR_TEST):Te(i.SCISSOR_TEST)}function it(B){B===void 0&&(B=i.TEXTURE0+F-1),q!==B&&(i.activeTexture(B),q=B)}function mt(B,ie,ee){ee===void 0&&(q===null?ee=i.TEXTURE0+F-1:ee=q);let xe=J[ee];xe===void 0&&(xe={type:void 0,texture:void 0},J[ee]=xe),(xe.type!==B||xe.texture!==ie)&&(q!==ee&&(i.activeTexture(ee),q=ee),i.bindTexture(B,ie||he[B]),xe.type=B,xe.texture=ie)}function z(){let B=J[q];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Mt(){try{i.compressedTexImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function rt(){try{i.compressedTexImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function _t(){try{i.texSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Se(){try{i.texSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function pe(){try{i.texStorage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function N(){try{i.texStorage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function T(){try{i.texImage2D(...arguments)}catch(B){lt("WebGLState:",B)}}function Z(){try{i.texImage3D(...arguments)}catch(B){lt("WebGLState:",B)}}function de(B){return f[B]!==void 0?f[B]:i.getParameter(B)}function oe(B,ie){f[B]!==ie&&(i.pixelStorei(B,ie),f[B]=ie)}function V(B){X.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),X.copy(B))}function se(B){ce.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),ce.copy(B))}function Y(B,ie){let ee=c.get(ie);ee===void 0&&(ee=new WeakMap,c.set(ie,ee));let xe=ee.get(B);xe===void 0&&(xe=i.getUniformBlockIndex(ie,B.name),i.uniformBlockBinding(ie,xe,xe),ee.set(B,xe))}function K(B,ie,ee){let _e=c.get(ie).get(B);l[_e]!==ee&&(i.bindBufferBase(i.UNIFORM_BUFFER,_e,ee),l[_e]=ee)}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},q=null,J={},d={},l={},u=new WeakMap,m=[],x=null,g=!1,p=null,_=null,M=null,y=null,S=null,E=null,v=null,b=new ve(0,0,0),L=0,P=!1,R=null,C=null,A=null,w=null,U=null,X.set(0,0,i.canvas.width,i.canvas.height),ce.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Te,bindFramebuffer:nt,drawBuffers:Le,useProgram:Ke,setBlending:we,setMaterial:Ee,setFlipSided:Re,setCullFace:Me,setLineWidth:Qe,setPolygonOffset:Be,setScissorTest:Je,activeTexture:it,bindTexture:mt,unbindTexture:z,compressedTexImage2D:Mt,compressedTexImage3D:rt,texImage2D:T,texImage3D:Z,pixelStorei:oe,getParameter:de,updateUBOMapping:Y,uniformBlockBinding:K,texStorage2D:pe,texStorage3D:N,texSubImage2D:_t,texSubImage3D:Se,compressedTexSubImage2D:ut,compressedTexSubImage3D:re,scissor:V,viewport:se,reset:fe}}function ny(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,f=new Set,d,u=new WeakMap,m=new Set,x=new FinalizationRegistry(N=>m.delete(N)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(N,T){return g?new OffscreenCanvas(N,T):io("canvas")}function _(N,T,Z){let de=1,oe=pe(N);if((oe.width>Z||oe.height>Z)&&(de=Z/Math.max(oe.width,oe.height)),de<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let V=Math.floor(de*oe.width),se=Math.floor(de*oe.height);d===void 0&&(d=p(V,se));let Y=T?p(V,se):d;return Y.width=V,Y.height=se,Y.getContext("2d").drawImage(N,0,0,V,se),ot("WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+V+"x"+se+")."),Y}else return"data"in N&&ot("WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),N;return N}function M(N){return N.generateMipmaps}function y(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(N,T,Z,de,oe,V=!1){if(N!==null){if(i[N]!==void 0)return i[N];ot("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let se;de&&(se=e.get("EXT_texture_norm16"),se||ot("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=T;if(T===i.RED&&(Z===i.FLOAT&&(Y=i.R32F),Z===i.HALF_FLOAT&&(Y=i.R16F),Z===i.UNSIGNED_BYTE&&(Y=i.R8),Z===i.UNSIGNED_SHORT&&se&&(Y=se.R16_EXT),Z===i.SHORT&&se&&(Y=se.R16_SNORM_EXT)),T===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Y=i.R8UI),Z===i.UNSIGNED_SHORT&&(Y=i.R16UI),Z===i.UNSIGNED_INT&&(Y=i.R32UI),Z===i.BYTE&&(Y=i.R8I),Z===i.SHORT&&(Y=i.R16I),Z===i.INT&&(Y=i.R32I)),T===i.RG&&(Z===i.FLOAT&&(Y=i.RG32F),Z===i.HALF_FLOAT&&(Y=i.RG16F),Z===i.UNSIGNED_BYTE&&(Y=i.RG8),Z===i.UNSIGNED_SHORT&&se&&(Y=se.RG16_EXT),Z===i.SHORT&&se&&(Y=se.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Y=i.RG8UI),Z===i.UNSIGNED_SHORT&&(Y=i.RG16UI),Z===i.UNSIGNED_INT&&(Y=i.RG32UI),Z===i.BYTE&&(Y=i.RG8I),Z===i.SHORT&&(Y=i.RG16I),Z===i.INT&&(Y=i.RG32I)),T===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),Z===i.UNSIGNED_INT&&(Y=i.RGB32UI),Z===i.BYTE&&(Y=i.RGB8I),Z===i.SHORT&&(Y=i.RGB16I),Z===i.INT&&(Y=i.RGB32I)),T===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),Z===i.UNSIGNED_INT&&(Y=i.RGBA32UI),Z===i.BYTE&&(Y=i.RGBA8I),Z===i.SHORT&&(Y=i.RGBA16I),Z===i.INT&&(Y=i.RGBA32I)),T===i.RGB&&(Z===i.UNSIGNED_SHORT&&se&&(Y=se.RGB16_EXT),Z===i.SHORT&&se&&(Y=se.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),T===i.RGBA){let K=V?no:St.getTransfer(oe);Z===i.FLOAT&&(Y=i.RGBA32F),Z===i.HALF_FLOAT&&(Y=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(Y=K===Ft?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&se&&(Y=se.RGBA16_EXT),Z===i.SHORT&&se&&(Y=se.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(N,T){let Z;return N?T===null||T===Si||T===Gs?Z=i.DEPTH24_STENCIL8:T===ri?Z=i.DEPTH32F_STENCIL8:T===Pr&&(Z=i.DEPTH24_STENCIL8,ot("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===Gs?Z=i.DEPTH_COMPONENT24:T===ri?Z=i.DEPTH_COMPONENT32F:T===Pr&&(Z=i.DEPTH_COMPONENT16),Z}function b(N,T){return M(N)===!0||N.isFramebufferTexture&&N.minFilter!==vn&&N.minFilter!==Mn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function L(N){let T=new WeakRef(N);n.get(N).__ref=T,m.add(T),x.register(N,T,T)}function P(N){let T=n.get(N).__ref;T!==void 0&&(m.delete(T),x.unregister(T))}function R(N){A(N.target)}function C(N){w(N.target)}function A(N){N.removeEventListener("dispose",R),P(N),F(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&f.delete(N)}function w(N){N.removeEventListener("dispose",C),P(N),H(N)}function U(){for(let N of m){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?w(T):A(T))}m.clear(),f.clear()}function F(N){let T=n.get(N);if(T.__webglInit===void 0)return;let Z=N.source,de=u.get(Z);if(de){let oe=de[T.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&O(N),Object.keys(de).length===0&&u.delete(Z)}n.remove(N)}function O(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let Z=N.source,de=u.get(Z);delete de[T.__cacheKey],o.memory.textures--}function H(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&A(Z),N.isWebGLCubeRenderTarget)for(let oe=0;oe<6;oe++){if(Array.isArray(T.__webglFramebuffer[oe]))for(let V=0;V<T.__webglFramebuffer[oe].length;V++)i.deleteFramebuffer(T.__webglFramebuffer[oe][V]);else i.deleteFramebuffer(T.__webglFramebuffer[oe]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[oe])}else{if(Array.isArray(T.__webglFramebuffer))for(let oe=0;oe<T.__webglFramebuffer.length;oe++)i.deleteFramebuffer(T.__webglFramebuffer[oe]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let oe=0;oe<T.__webglColorRenderbuffer.length;oe++)T.__webglColorRenderbuffer[oe]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[oe]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let de=N.textures;for(let oe=0,V=de.length;oe<V;oe++){let se=n.get(de[oe]);se.__webglTexture&&(i.deleteTexture(se.__webglTexture),o.memory.textures--),n.remove(de[oe])}n.remove(N)}let G=0;function q(){G=0}function J(){return G}function W(N){G=N}function j(){let N=G;return N>=s.maxTextures&&ot("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function X(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function ce(N,T){let Z=n.get(N);if(N.isVideoTexture&&ut(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let de=N.image;if(de===null)ot("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)ot("WebGLRenderer: Texture marked for update but image is incomplete");else{Ee(Z,N,T);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+T)}function ge(N,T){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Ee(Z,N,T);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+T)}function he(N,T){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Ee(Z,N,T);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+T)}function ue(N,T){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Re(Z,N,T);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+T)}let Te={[qi]:i.REPEAT,[Ai]:i.CLAMP_TO_EDGE,[nl]:i.MIRRORED_REPEAT},nt={[vn]:i.NEAREST,[Fd]:i.NEAREST_MIPMAP_NEAREST,[ko]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[Pl]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},Le={[Hd]:i.NEVER,[kh]:i.ALWAYS,[Gd]:i.LESS,[Hh]:i.LEQUAL,[kd]:i.EQUAL,[Gh]:i.GEQUAL,[Vd]:i.GREATER,[Wd]:i.NOTEQUAL};function Ke(N,T){if(T.type===ri&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Mn||T.magFilter===Pl||T.magFilter===ko||T.magFilter===Mi||T.minFilter===Mn||T.minFilter===Pl||T.minFilter===ko||T.minFilter===Mi)&&ot("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,Te[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Te[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Te[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,nt[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,nt[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==ko&&T.minFilter!==Mi||T.type===ri&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let Z=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Ze(N,T){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",R),L(T));let de=T.source,oe=u.get(de);oe===void 0&&(oe={},u.set(de,oe));let V=X(T);if(V!==N.__cacheKey){oe[V]===void 0&&(oe[V]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),oe[V].usedTimes++;let se=oe[N.__cacheKey];se!==void 0&&(oe[N.__cacheKey].usedTimes--,se.usedTimes===0&&O(T)),N.__cacheKey=V,N.__webglTexture=oe[V].texture}return Z}function le(N,T,Z){return Math.floor(Math.floor(N/Z)/T)}function we(N,T,Z,de){let V=N.updateRanges;if(V.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,Z,de,T.data);else{V.sort((B,ie)=>B.start-ie.start);let se=0;for(let B=1;B<V.length;B++){let ie=V[se],ee=V[B],xe=ie.start+ie.count,_e=le(ee.start,T.width,4),ye=le(ie.start,T.width,4);ee.start<=xe+1&&_e===ye&&le(ee.start+ee.count-1,T.width,4)===_e?ie.count=Math.max(ie.count,ee.start+ee.count-ie.start):(++se,V[se]=ee)}V.length=se+1;let Y=t.getParameter(i.UNPACK_ROW_LENGTH),K=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let B=0,ie=V.length;B<ie;B++){let ee=V[B],xe=Math.floor(ee.start/4),_e=Math.ceil(ee.count/4),ye=xe%T.width,ze=Math.floor(xe/T.width),Xe=_e,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,ze),t.texSubImage2D(i.TEXTURE_2D,0,ye,ze,Xe,me,Z,de,T.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Y),t.pixelStorei(i.UNPACK_SKIP_PIXELS,K),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function Ee(N,T,Z){let de=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(de=i.TEXTURE_3D);let oe=Ze(N,T),V=T.source;t.bindTexture(de,N.__webglTexture,i.TEXTURE0+Z);let se=n.get(V);if(V.version!==se.__version||oe===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let me=St.getPrimaries(St.workingColorSpace),Fe=T.colorSpace===jn?null:St.getPrimaries(T.colorSpace),He=T.colorSpace===jn||me===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He)}t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let K=_(T.image,!1,s.maxTextureSize);K=re(T,K);let fe=r.convert(T.format,T.colorSpace),B=r.convert(T.type),ie=E(T.internalFormat,fe,B,T.normalized,T.colorSpace,T.isVideoTexture);Ke(de,T);let ee,xe=T.mipmaps,_e=T.isVideoTexture!==!0,ye=se.__version===void 0||oe===!0,ze=V.dataReady,Xe=b(T,K);if(T.isDepthTexture)ie=v(T.format===Ki,T.type),ye&&(_e?t.texStorage2D(i.TEXTURE_2D,1,ie,K.width,K.height):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,fe,B,null));else if(T.isDataTexture)if(xe.length>0){_e&&ye&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,xe[0].width,xe[0].height);for(let me=0,Fe=xe.length;me<Fe;me++)ee=xe[me],_e?ze&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,fe,B,ee.data):t.texImage2D(i.TEXTURE_2D,me,ie,ee.width,ee.height,0,fe,B,ee.data);T.generateMipmaps=!1}else _e?(ye&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,K.width,K.height),ze&&we(T,K,fe,B)):t.texImage2D(i.TEXTURE_2D,0,ie,K.width,K.height,0,fe,B,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){_e&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,ie,xe[0].width,xe[0].height,K.depth);for(let me=0,Fe=xe.length;me<Fe;me++)if(ee=xe[me],T.format!==Qn)if(fe!==null)if(_e){if(ze)if(T.layerUpdates.size>0){let He=jh(ee.width,ee.height,T.format,T.type);for(let Ce of T.layerUpdates){let Tt=ee.data.subarray(Ce*He/ee.data.BYTES_PER_ELEMENT,(Ce+1)*He/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Ce,ee.width,ee.height,1,fe,Tt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ee.width,ee.height,K.depth,fe,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,ie,ee.width,ee.height,K.depth,0,ee.data,0,0);else ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _e?ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ee.width,ee.height,K.depth,fe,B,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,ie,ee.width,ee.height,K.depth,0,fe,B,ee.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{_e&&ye&&t.texStorage2D(i.TEXTURE_2D,Xe,ie,xe[0].width,xe[0].height);for(let me=0,Fe=xe.length;me<Fe;me++)ee=xe[me],T.format!==Qn?fe!==null?_e?ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,fe,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,me,ie,ee.width,ee.height,0,ee.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_e?ze&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ee.width,ee.height,fe,B,ee.data):t.texImage2D(i.TEXTURE_2D,me,ie,ee.width,ee.height,0,fe,B,ee.data)}else if(T.isDataArrayTexture)if(_e){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Xe,ie,K.width,K.height,K.depth),ze)if(T.layerUpdates.size>0){let me=jh(K.width,K.height,T.format,T.type);for(let Fe of T.layerUpdates){let He=K.data.subarray(Fe*me/K.data.BYTES_PER_ELEMENT,(Fe+1)*me/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,K.width,K.height,1,fe,B,He)}T.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,B,K.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ie,K.width,K.height,K.depth,0,fe,B,K.data);else if(T.isData3DTexture)_e?(ye&&t.texStorage3D(i.TEXTURE_3D,Xe,ie,K.width,K.height,K.depth),ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,B,K.data)):t.texImage3D(i.TEXTURE_3D,0,ie,K.width,K.height,K.depth,0,fe,B,K.data);else if(T.isFramebufferTexture){if(ye)if(_e)t.texStorage2D(i.TEXTURE_2D,Xe,ie,K.width,K.height);else{let me=K.width,Fe=K.height;for(let He=0;He<Xe;He++)t.texImage2D(i.TEXTURE_2D,He,ie,me,Fe,0,fe,B,null),me>>=1,Fe>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let me=i.canvas;if(me.hasAttribute("layoutsubtree")||me.setAttribute("layoutsubtree","true"),K.parentNode!==me){me.appendChild(K),f.add(T),me.onpaint=Fe=>{let He=Fe.changedElements;for(let Ce of f)He.includes(Ce.image)&&(Ce.needsUpdate=!0)},me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,K);else{let He=i.RGBA,Ce=i.RGBA,Tt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,He,Ce,Tt,K)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(xe.length>0){if(_e&&ye){let me=pe(xe[0]);t.texStorage2D(i.TEXTURE_2D,Xe,ie,me.width,me.height)}for(let me=0,Fe=xe.length;me<Fe;me++)ee=xe[me],_e?ze&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,fe,B,ee):t.texImage2D(i.TEXTURE_2D,me,ie,fe,B,ee);T.generateMipmaps=!1}else if(_e){if(ye){let me=pe(K);t.texStorage2D(i.TEXTURE_2D,Xe,ie,me.width,me.height)}ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,B,K)}else t.texImage2D(i.TEXTURE_2D,0,ie,fe,B,K);M(T)&&T.mipmapsAutoUpdate===!0&&y(de),se.__version=V.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Re(N,T,Z){if(T.image.length!==6)return;let de=Ze(N,T),oe=T.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);let V=n.get(oe);if(oe.version!==V.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let se=St.getPrimaries(St.workingColorSpace),Y=T.colorSpace===jn?null:St.getPrimaries(T.colorSpace),K=T.colorSpace===jn||se===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let fe=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,ie=[];for(let Ce=0;Ce<6;Ce++)!fe&&!B?ie[Ce]=_(T.image[Ce],!0,s.maxCubemapSize):ie[Ce]=B?T.image[Ce].image:T.image[Ce],ie[Ce]=re(T,ie[Ce]);let ee=ie[0],xe=r.convert(T.format,T.colorSpace),_e=r.convert(T.type),ye=E(T.internalFormat,xe,_e,T.normalized,T.colorSpace),ze=T.isVideoTexture!==!0,Xe=V.__version===void 0||de===!0,me=oe.dataReady,Fe=b(T,ee);Ke(i.TEXTURE_CUBE_MAP,T);let He;if(T.isDepthTexture){if(ye=v(T.format===Ki,T.type),Xe)if(ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,ee.width,ee.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ye,ee.width,ee.height,0,xe,_e,null)}else if(fe){ze&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ye,ee.width,ee.height);for(let Ce=0;Ce<6;Ce++){He=ie[Ce].mipmaps;for(let Tt=0;Tt<He.length;Tt++){let Ne=He[Tt];T.format!==Qn?xe!==null?ze?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,0,0,Ne.width,Ne.height,xe,Ne.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,ye,Ne.width,Ne.height,0,Ne.data):ot("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ze?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,0,0,Ne.width,Ne.height,xe,_e,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt,ye,Ne.width,Ne.height,0,xe,_e,Ne.data)}}}else{if(He=T.mipmaps,ze&&Xe){He.length>0&&Fe++;let Ce=pe(ie[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Fe,ye,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(B){ze?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,ie[Ce].width,ie[Ce].height,xe,_e,ie[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ye,ie[Ce].width,ie[Ce].height,0,xe,_e,ie[Ce].data);for(let Tt=0;Tt<He.length;Tt++){let ke=He[Tt].image[Ce].image;ze?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,0,0,ke.width,ke.height,xe,_e,ke.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,ye,ke.width,ke.height,0,xe,_e,ke.data)}}else{ze?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,xe,_e,ie[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,ye,xe,_e,ie[Ce]);for(let Tt=0;Tt<He.length;Tt++){let Ne=He[Tt];ze?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,0,0,xe,_e,Ne.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Tt+1,ye,xe,_e,Ne.image[Ce])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),V.__version=oe.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Me(N,T,Z,de,oe,V){let se=r.convert(Z.format,Z.colorSpace),Y=r.convert(Z.type),K=E(Z.internalFormat,se,Y,Z.normalized,Z.colorSpace),fe=n.get(T),B=n.get(Z);if(B.__renderTarget=T,!fe.__hasExternalTextures){let ie=Math.max(1,T.width>>V),ee=Math.max(1,T.height>>V);oe===i.TEXTURE_3D||oe===i.TEXTURE_2D_ARRAY?t.texImage3D(oe,V,K,ie,ee,T.depth,0,se,Y,null):t.texImage2D(oe,V,K,ie,ee,0,se,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,oe,B.__webglTexture,0,_t(T)):(oe===i.TEXTURE_2D||oe>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,oe,B.__webglTexture,V),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Qe(N,T,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let de=T.depthTexture,oe=de&&de.isDepthTexture?de.type:null,V=v(T.stencilBuffer,oe),se=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Se(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(T),V,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(T),V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,se,i.RENDERBUFFER,N)}else{let de=T.textures;for(let oe=0;oe<de.length;oe++){let V=de[oe],se=r.convert(V.format,V.colorSpace),Y=r.convert(V.type),K=E(V.internalFormat,se,Y,V.normalized,V.colorSpace);Se(T)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(T),K,T.width,T.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(T),K,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,K,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Be(N,T,Z){let de=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let oe=n.get(T.depthTexture);oe.__renderTarget=T;let V=de?T.depthTexture.image[0]:T.depthTexture.image;(!oe.__webglTexture||V.width!==T.width||V.height!==T.height)&&(V.width=T.width,V.height=T.height,T.depthTexture.needsUpdate=!0),de?ue(T.depthTexture,0):ce(T.depthTexture,0);let se=oe.__webglTexture,Y=_t(T),K=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,fe=T.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Yi)Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,se,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,se,0);else if(T.depthTexture.format===Ki)Se(T)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,K,se,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,fe,K,se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Je(N){let T=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let de=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),de){let oe=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,de.removeEventListener("dispose",oe)};de.addEventListener("dispose",oe),T.__depthDisposeCallback=oe}T.__boundDepthTexture=de}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)Be(T.__webglFramebuffer[de],N,de);else N.texture.mipmaps.length>0?Be(T.__webglFramebuffer[0],N,0):Be(T.__webglFramebuffer,N,0);else if(Z){T.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[de]),T.__webglDepthbuffer[de]===void 0)T.__webglDepthbuffer[de]=i.createRenderbuffer(),Qe(T.__webglDepthbuffer[de],N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=T.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,V)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Qe(T.__webglDepthbuffer,N,!1);else{let oe=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,V=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,V),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,V)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(N,T,Z){let de=n.get(N);T!==void 0&&Me(de.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&Je(N)}function mt(N){let T=N.texture,Z=n.get(N),de=n.get(T);N.addEventListener("dispose",C),L(N);let oe=N.textures,V=N.isWebGLCubeRenderTarget===!0,se=oe.length>1;if(se||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=T.version,o.memory.textures++),V){Z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0){Z.__webglFramebuffer[Y]=[];for(let K=0;K<T.mipmaps.length;K++)Z.__webglFramebuffer[Y][K]=i.createFramebuffer()}else Z.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)Z.__webglFramebuffer[Y]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(se)for(let Y=0,K=oe.length;Y<K;Y++){let fe=n.get(oe[Y]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Se(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Y=0;Y<oe.length;Y++){let K=oe[Y];Z.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[Y]);let fe=r.convert(K.format,K.colorSpace),B=r.convert(K.type),ie=E(K.internalFormat,fe,B,K.normalized,K.colorSpace,N.isXRRenderTarget===!0),ee=_t(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,ie,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,Z.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),Qe(Z.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(V){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Me(Z.__webglFramebuffer[Y][K],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,K);else Me(Z.__webglFramebuffer[Y],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(se){for(let Y=0,K=oe.length;Y<K;Y++){let fe=oe[Y],B=n.get(fe),ie=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ie=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ie,B.__webglTexture),Ke(ie,fe),Me(Z.__webglFramebuffer,N,fe,i.COLOR_ATTACHMENT0+Y,ie,0),M(fe)&&y(ie)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Y=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,de.__webglTexture),Ke(Y,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)Me(Z.__webglFramebuffer[K],N,T,i.COLOR_ATTACHMENT0,Y,K);else Me(Z.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,Y,0);M(T)?y(Y):T.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&Je(N)}function z(N){let T=N.textures;for(let Z=0,de=T.length;Z<de;Z++){let oe=T[Z];if(M(oe)&&oe.mipmapsAutoUpdate===!0){let V=S(N),se=n.get(oe).__webglTexture;t.bindTexture(V,se),y(V),t.unbindTexture()}}}let Mt=[];function rt(N){if(N.samples>0){if(Se(N)===!1){let T=N.textures,Z=N.width,de=N.height,oe=i.COLOR_BUFFER_BIT,V=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,se=n.get(N),Y=T.length>1;if(Y)for(let fe=0;fe<T.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,se.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglFramebuffer);for(let fe=0;fe<T.length;fe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(oe|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(oe|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let B=n.get(T[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,B,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,oe,i.NEAREST),l===!0&&(Mt.length=0,Mt.push(i.COLOR_ATTACHMENT0+fe),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Mt.push(V),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Mt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let fe=0;fe<T.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,se.__webglColorRenderbuffer[fe]);let B=n.get(T[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,se.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,B,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,se.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function _t(N){return Math.min(s.maxSamples,N.samples)}function Se(N){let T=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ut(N){let T=o.render.frame;h.get(N)!==T&&(h.set(N,T),N.update())}function re(N,T){let Z=N.colorSpace,de=N.format,oe=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==to&&Z!==jn&&(St.getTransfer(Z)===Ft?(de!==Qn||oe!==Gn)&&ot("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):lt("WebGLTextures: Unsupported texture color space:",Z)),T}function pe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=q,this.getTextureUnits=J,this.setTextureUnits=W,this.setTexture2D=ce,this.setTexture2DArray=ge,this.setTexture3D=he,this.setTextureCube=ue,this.rebindTextures=it,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Je,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Se,this.dispose=U}function iy(i,e){function t(n,s=jn){let r,o=St.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ll)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Nh)return i.BYTE;if(n===Uh)return i.SHORT;if(n===Pr)return i.UNSIGNED_SHORT;if(n===Il)return i.INT;if(n===Si)return i.UNSIGNED_INT;if(n===ri)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===Bh)return i.ALPHA;if(n===zh)return i.RGB;if(n===Qn)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Nl)return i.RED;if(n===Ul)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===Vo||n===Wo||n===Xo||n===qo)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bl||n===zl||n===Hl||n===Gl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===kl||n===Vl||n===Wl||n===Xl||n===ql||n===Yo||n===Yl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===kl||n===Vl)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xl)return r.COMPRESSED_R11_EAC;if(n===ql)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===Yl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zl||n===$l||n===Jl||n===Kl||n===Ql||n===jl||n===ec||n===tc||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$l)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ql)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ec)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ic)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oc)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ac)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lc||n===cc||n===hc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===lc)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uc||n===dc||n===Zo||n===fc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sy=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Xt({vertexShader:sy,fragmentShader:ry,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new xt(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pu=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,m=null,x=typeof XRWebGLBinding<"u",g=new fu,p={},_=t.getContextAttributes(),M=null,y=null,S=[],E=[],v=new ae,b=null,L=null,P=new Rn;P.viewport=new Ot;let R=new Rn;R.viewport=new Ot;let C=[P,R],A=new El,w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ce=S[X];return ce===void 0&&(ce=new _r,S[X]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(X){let ce=S[X];return ce===void 0&&(ce=new _r,S[X]=ce),ce.getGripSpace()},this.getHand=function(X){let ce=S[X];return ce===void 0&&(ce=new _r,S[X]=ce),ce.getHandSpace()};function F(X){let ce=E.indexOf(X.inputSource);if(ce===-1)return;let ge=S[ce];ge!==void 0&&(ge.update(X.inputSource,X.frame,c||o),ge.dispatchEvent({type:X.type,data:X.inputSource}))}function O(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",H);for(let X=0;X<S.length;X++){let ce=E[X];ce!==null&&(E[X]=null,S[X].disconnect(ce))}w=null,U=null,g.reset();for(let X in p)delete p[X];if(e.setRenderTarget(M),u=null,d=null,f=null,s=null,y=null,j.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),L!==null){let X=L.camera;X.fov=L.fov,X.zoom=L.zoom,X.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&ot("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&ot("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",O),s.addEventListener("inputsourceschange",H),_.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,he=null,ue=null;_.depth&&(ue=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?Ki:Yi,he=_.stencil?Gs:Si);let Te={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Te),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new jt(d.textureWidth,d.textureHeight,{format:Qn,type:Gn,depthTexture:new Zi(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,ge),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new jt(u.framebufferWidth,u.framebufferHeight,{format:Qn,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),j.setContext(s),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(X){for(let ce=0;ce<X.removed.length;ce++){let ge=X.removed[ce],he=E.indexOf(ge);he>=0&&(E[he]=null,S[he].disconnect(ge))}for(let ce=0;ce<X.added.length;ce++){let ge=X.added[ce],he=E.indexOf(ge);if(he===-1){for(let Te=0;Te<S.length;Te++)if(Te>=E.length){E.push(ge),he=Te;break}else if(E[Te]===null){E[Te]=ge,he=Te;break}if(he===-1)break}let ue=S[he];ue&&ue.connect(ge)}}function G(X,ce){ce===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ce.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ce=X.near,ge=X.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(ge=g.depthFar)),A.near=R.near=P.near=ce,A.far=R.far=P.far=ge,(w!==A.near||U!==A.far)&&(s.updateRenderState({depthNear:A.near,depthFar:A.far}),w=A.near,U=A.far),A.layers.mask=X.layers.mask|6,P.layers.mask=A.layers.mask&-5,R.layers.mask=A.layers.mask&-3;let he=X.parent,ue=A.cameras;G(A,he);for(let Te=0;Te<ue.length;Te++)G(ue[Te],he);A.projectionMatrix.copy(P.projectionMatrix),A.projectionMatrixInverse.copy(P.projectionMatrixInverse),L===null&&X.isPerspectiveCamera&&(L={camera:X,fov:X.fov,zoom:X.zoom}),q(X,A,he)};function q(X,ce,ge){ge===null?X.matrix.copy(ce.matrixWorld):(X.matrix.copy(ge.matrixWorld),X.matrix.invert(),X.matrix.multiply(ce.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ce.projectionMatrix),X.projectionMatrixInverse.copy(ce.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=xr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(A)},this.getCameraTexture=function(X){return p[X]};let J=null;function W(X,ce){if(h=ce.getViewerPose(c||o),m=ce,h!==null){let ge=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let he=!1;ge.length!==A.cameras.length&&(A.cameras.length=0,he=!0);for(let Le=0;Le<ge.length;Le++){let Ke=ge[Le],Ze=null;if(u!==null)Ze=u.getViewport(Ke);else{let we=f.getViewSubImage(d,Ke);Ze=we.viewport,Le===0&&(e.setRenderTargetTextures(y,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(y))}let le=C[Le];le===void 0&&(le=new Rn,le.layers.enable(Le),le.viewport=new Ot,C[Le]=le),le.matrix.fromArray(Ke.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ke.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Le===0&&(A.matrix.copy(le.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),he===!0&&A.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){f=n.getBinding();let Le=f.getDepthInformation(ge[0]);Le&&Le.isValid&&Le.texture&&g.init(Le,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<ge.length;Le++){let Ke=ge[Le].camera;if(Ke){let Ze=p[Ke];Ze||(Ze=new mo,p[Ke]=Ze);let le=f.getCameraImage(Ke);Ze.sourceTexture=le}}}}for(let ge=0;ge<S.length;ge++){let he=E[ge],ue=S[ge];he!==null&&ue!==void 0&&ue.update(he,ce,c||o)}J&&J(X,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),m=null}let j=new wf;j.setAnimationLoop(W),this.setAnimationLoop=function(X){J=X},this.dispose=function(){}}},oy=new je,Uf=new pt;Uf.set(-1,0,0,0,1,0,0,0,1);function ay(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Jh(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,M,y){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&u(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?l(g,p,_,M):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Sn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Sn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,g.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Uf),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,M){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=M*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Sn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ly(i,e,t,n){let s={},r={};function o(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function a(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",g));let S=M.program;n.updateUBOMapping(_,S);let E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){let M=i.createBuffer(),y=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,S),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function c(_){let M=s[_.id],y=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let E=0,v=y.length;E<v;E++){let b=y[E];if(Array.isArray(b))for(let L=0,P=b.length;L<P;L++)h(b[L],E,L,S);else h(b,E,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,y,S){if(d(_,M,y,S)===!0){let E=_.__offset,v=_.value;if(Array.isArray(v)){let b=0;for(let L=0;L<v.length;L++){let P=v[L],R=x(P,!0);f(P,_.__data,b),b+=R.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function f(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function d(_,M,y,S){let E=_.value,v=M+"_"+y;if(Array.isArray(E)){S[v]===void 0&&(S[v]=[]);let b=S[v],L=!1;for(let P=0;P<E.length;P++)u(E[P],b,P)===!0&&(L=!0);return L}return u(E,S,v)}function u(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let S=M[y];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,S=16;for(let v=0,b=M.length;v<b;v++){let L=Array.isArray(M[v])?M[v]:[M[v]];for(let P=0,R=L.length;P<R;P++){let C=L[P],A=Array.isArray(C.value)?C.value:[C.value],w=Array.isArray(M[v])||Array.isArray(C.value),U=y;for(let O=0,H=A.length;O<H;O++){let G=A[O],q=x(G,w),J=y%S,W=J%q.boundary,j=J+W;y+=W,j!==0&&S-j<q.storage&&(y+=S-j),O===0&&(U=y),y+=q.storage}let F=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new F((y-U)/Float32Array.BYTES_PER_ELEMENT),C.__offset=U}}let E=y%S;return E>0&&(y+=S-E),_.__size=y,_.__cache={},this}function x(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?ot("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):ot("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let M=_.target;M.removeEventListener("dispose",g),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:p}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Li=null;function hy(){return Li===null&&(Li=new Ds(cy,16,16,ms,an),Li.name="DFG_LUT",Li.minFilter=Mn,Li.magFilter=Mn,Li.wrapS=Ai,Li.wrapT=Ai,Li.generateMipmaps=!1,Li.needsUpdate=!0),Li}var vc=class{constructor(e={}){let{canvas:t=Xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=Gn}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=u,g=new Set([Ol,Fl,Ul]),p=new Set([Gn,Si,Pr,Gs,Dl,Ll]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},S=null,E=null,v=[],b=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Di,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,R=!1,C=null,A=null,w=null,U=null;this._outputColorSpace=rn;let F=0,O=0,H=null,G=-1,q=null,J=new Ot,W=new Ot,j=null,X=new ve(0),ce=0,ge=t.width,he=t.height,ue=1,Te=null,nt=null,Le=new Ot(0,0,ge,he),Ke=new Ot(0,0,ge,he),Ze=!1,le=new as,we=new al,Ee=!1,Re=!1,Me=new je,Qe=new D,Be=new Ot,Je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},it=!1;function mt(){return H===null?ue:1}let z=n;function Mt(I,k){return t.getContext(I,k)}let rt,_t,Se,ut,re,pe,N,T,Z,de,oe,V,se,Y,K,fe,B,ie,ee,xe,_e,ye,ze;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Tl}`),t.addEventListener("webglcontextlost",Fe,!1),t.addEventListener("webglcontextrestored",He,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),z===null){let k="webgl2";if(z=Mt(k,I),z===null)throw Mt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(I){throw t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),lt("WebGLRenderer: "+I.message),I}function Xe(){rt=new Mv(z),rt.init(),_e=new iy(z,rt),_t=new hv(z,rt,e,_e),Se=new ty(z,rt),_t.reversedDepthBuffer&&d&&Se.buffers.depth.setReversed(!0),A=z.createFramebuffer(),w=z.createFramebuffer(),U=z.createFramebuffer(),ut=new Ev(z),re=new G_,pe=new ny(z,rt,Se,re,_t,_e,ut),N=new yv(P),T=new T0(z),ye=new lv(z,T),Z=new Sv(z,T,ut,ye),de=new Tv(z,Z,T,ye,ut),ie=new wv(z,_t,pe),K=new uv(re),oe=new H_(P,N,rt,_t,ye,K),V=new ay(P,re),se=new V_,Y=new $_(rt),B=new av(P,N,Se,de,m,l),fe=new ey(P,de,_t),ze=new ly(z,ut,_t,Se),ee=new cv(z,rt,ut),xe=new bv(z,rt,ut),ut.programs=oe.programs,P.capabilities=_t,P.extensions=rt,P.properties=re,P.renderLists=se,P.shadowMap=fe,P.state=Se,P.info=ut}x!==Gn&&(L=new Rv(x,t.width,t.height,a,s,r));let me=new pu(P,z);this.xr=me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let I=rt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=rt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(I){I!==void 0&&(ue=I,this.setSize(ge,he,!1))},this.getSize=function(I){return I.set(ge,he)},this.setSize=function(I,k,ne=!0){if(me.isPresenting){ot("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=I,he=k,t.width=Math.floor(I*ue),t.height=Math.floor(k*ue),ne===!0&&(t.style.width=I+"px",t.style.height=k+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,I,k)},this.getDrawingBufferSize=function(I){return I.set(ge*ue,he*ue).floor()},this.setDrawingBufferSize=function(I,k,ne){ge=I,he=k,ue=ne,t.width=Math.floor(I*ne),t.height=Math.floor(k*ne),this.setViewport(0,0,I,k)},this.setEffects=function(I){if(x===Gn){lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let k=0;k<I.length;k++)if(I[k].isOutputPass===!0){ot("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(J)},this.getViewport=function(I){return I.copy(Le)},this.setViewport=function(I,k,ne,Q){I.isVector4?Le.set(I.x,I.y,I.z,I.w):Le.set(I,k,ne,Q),Se.viewport(J.copy(Le).multiplyScalar(mt()).round())},this.getScissor=function(I){return I.copy(Ke)},this.setScissor=function(I,k,ne,Q){I.isVector4?Ke.set(I.x,I.y,I.z,I.w):Ke.set(I,k,ne,Q),Se.scissor(W.copy(Ke).multiplyScalar(mt()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(I){Se.setScissorTest(Ze=I)},this.setOpaqueSort=function(I){Te=I},this.setTransparentSort=function(I){nt=I},this.getClearColor=function(I){return I.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(I=!0,k=!0,ne=!0){let Q=0;if(I){let te=!1;if(H!==null){let De=H.texture.format;te=g.has(De)}if(te){let De=H.texture.type,Ge=p.has(De),Pe=B.getClearColor(),Oe=B.getClearAlpha(),Ye=Pe.r,gt=Pe.g,Rt=Pe.b;Ge?(_[0]=Ye,_[1]=gt,_[2]=Rt,_[3]=Oe,z.clearBufferuiv(z.COLOR,0,_)):(M[0]=Ye,M[1]=gt,M[2]=Rt,M[3]=Oe,z.clearBufferiv(z.COLOR,0,M))}else Q|=z.COLOR_BUFFER_BIT}k&&(Q|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(Q|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&z.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),C=I},this.dispose=function(){t.removeEventListener("webglcontextlost",Fe,!1),t.removeEventListener("webglcontextrestored",He,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),B.dispose(),se.dispose(),Y.dispose(),pe.dispose(),re.dispose(),N.dispose(),de.dispose(),Z.dispose(),ye.dispose(),ze.dispose(),oe.dispose(),me.dispose(),me.removeEventListener("sessionstart",mn),me.removeEventListener("sessionend",Wn),zn.stop()};function Fe(I){I.preventDefault(),so("WebGLRenderer: Context Lost."),R=!0}function He(){so("WebGLRenderer: Context Restored."),R=!1;let I=ut.autoReset,k=fe.enabled,ne=fe.autoUpdate,Q=fe.needsUpdate,te=fe.type;Xe(),ut.autoReset=I,fe.enabled=k,fe.autoUpdate=ne,fe.needsUpdate=Q,fe.type=te}function Ce(I){lt("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Tt(I){let k=I.target;k.removeEventListener("dispose",Tt),Ne(k)}function Ne(I){ke(I),re.remove(I)}function ke(I){let k=re.get(I).programs;k!==void 0&&(k.forEach(function(ne){oe.releaseProgram(ne)}),I.isShaderMaterial&&oe.releaseShaderCache(I))}this.renderBufferDirect=function(I,k,ne,Q,te,De){k===null&&(k=Je);let Ge=te.isMesh&&te.matrixWorld.determinantAffine()<0,Pe=Zp(I,k,ne,Q,te);Se.setMaterial(Q,Ge);let Oe=ne.index,Ye=1;if(Q.wireframe===!0){if(Oe=Z.getWireframeAttribute(ne),Oe===void 0)return;Ye=2}let gt=ne.drawRange,Rt=ne.attributes.position,Ve=gt.start*Ye,Ct=(gt.start+gt.count)*Ye;De!==null&&(Ve=Math.max(Ve,De.start*Ye),Ct=Math.min(Ct,(De.start+De.count)*Ye)),Oe!==null?(Ve=Math.max(Ve,0),Ct=Math.min(Ct,Oe.count)):Rt!=null&&(Ve=Math.max(Ve,0),Ct=Math.min(Ct,Rt.count));let ln=Ct-Ve;if(ln<0||ln===1/0)return;ye.setup(te,Q,Pe,ne,Oe);let Yt,qt=ee;if(Oe!==null&&(Yt=T.get(Oe),qt=xe,qt.setIndex(Yt)),te.isMesh)Q.wireframe===!0?(Se.setLineWidth(Q.wireframeLinewidth*mt()),qt.setMode(z.LINES)):qt.setMode(z.TRIANGLES);else if(te.isLine){let En=Q.linewidth;En===void 0&&(En=1),Se.setLineWidth(En*mt()),te.isLineSegments?qt.setMode(z.LINES):te.isLineLoop?qt.setMode(z.LINE_LOOP):qt.setMode(z.LINE_STRIP)}else te.isPoints?qt.setMode(z.POINTS):te.isSprite&&qt.setMode(z.TRIANGLES);if(te.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))qt.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let En=te._multiDrawStarts,We=te._multiDrawCounts,In=te._multiDrawCount,zt=Oe?T.get(Oe).bytesPerElement:1,bs=re.get(Q).currentProgram.getUniforms();for(let wn=0;wn<In;wn++)bs.setValue(z,"_gl_DrawID",wn),qt.render(En[wn]/zt,We[wn])}else if(te.isInstancedMesh)qt.renderInstances(Ve,ln,te.count);else if(ne.isInstancedBufferGeometry){let En=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,We=Math.min(ne.instanceCount,En);qt.renderInstances(Ve,ln,We)}else qt.render(Ve,ln)};function At(I,k,ne,Q){C!==null&&I.isNodeMaterial&&C.setObject(Q,I),Ee===!0&&K.setState(I,ne,!1),I.transparent===!0&&I.side===Nt&&I.forceSinglePass===!1?(I.side=Sn,I.needsUpdate=!0,tn(I,k,Q),I.side=Ii,I.needsUpdate=!0,tn(I,k,Q),I.side=Nt):tn(I,k,Q)}this.compile=function(I,k,ne=null){ne===null&&(ne=I),C!==null&&C.renderStart(I,k,ne),E=Y.get(ne),E.init(k),b.push(E),ne.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),I!==ne&&I.traverseVisible(function(te){te.isLight&&te.layers.test(k.layers)&&(E.pushLight(te),te.castShadow&&E.pushShadow(te))}),E.setupLights(),C!==null&&C.updateLights(E.state.lightsArray),Re=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,Re),Ee===!0&&K.setGlobalState(this.clippingPlanes,k),C!==null&&fe.render(E.state.shadowsArray,ne,k);let Q=new Set;return I.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let De=te.material;if(De)if(Array.isArray(De))for(let Ge=0;Ge<De.length;Ge++){let Pe=De[Ge];At(Pe,ne,k,te),Q.add(Pe)}else At(De,ne,k,te),Q.add(De)}),E=b.pop(),C!==null&&C.renderEnd(),Q},this.compileAsync=function(I,k,ne=null){let Q=this.compile(I,k,ne);return new Promise(te=>{function De(){if(Q.forEach(function(Ge){let Oe=re.get(Ge).currentProgram;(Oe===void 0||Oe.isReady())&&Q.delete(Ge)}),Q.size===0){te(I);return}setTimeout(De,10)}rt.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let pn=null;function _n(I){pn&&pn(I)}function mn(){zn.stop()}function Wn(){zn.start()}let zn=new wf;zn.setAnimationLoop(_n),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(I){pn=I,me.setAnimationLoop(I),I===null?zn.stop():zn.start()},me.addEventListener("sessionstart",mn),me.addEventListener("sessionend",Wn),this.render=function(I,k){if(k!==void 0&&k.isCamera!==!0){lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;C!==null&&C.renderStart(I,k);let ne=me.enabled===!0&&me.isPresenting===!0,Q=L!==null&&(H===null||ne)&&L.begin(P,H);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(k),k=me.getCamera()),I.isScene===!0&&I.onBeforeRender(P,I,k,H),E=Y.get(I,b.length),E.init(k),E.state.textureUnits=pe.getTextureUnits(),b.push(E),Me.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?we.setFromArrayCamera(k):le.setFromProjectionMatrix(Me,ii,k.reversedDepth),Re=this.localClippingEnabled,Ee=K.init(this.clippingPlanes,Re),S=se.get(I,v.length),S.init(),v.push(S),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Ge=P.xr.getDepthSensingMesh();Ge!==null&&Bi(Ge,k,-1/0,P.sortObjects)}Bi(I,k,0,P.sortObjects),S.finish(),C!==null&&C.updateLights(E.state.lightsArray),P.sortObjects===!0&&S.sort(Te,nt),it=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,it&&B.addToRenderList(S,I),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&K.beginShadows();let te=E.state.shadowsArray;if(fe.render(te,I,k),Ee===!0&&K.endShadows(),(Q&&L.hasRenderPass())===!1){let Ge=S.opaque,Pe=S.transmissive;if(E.setupLights(),k.isArrayCamera){let Oe=k.cameras;if(Pe.length>0)for(let Ye=0,gt=Oe.length;Ye<gt;Ye++){let Rt=Oe[Ye];Xs(Ge,Pe,I,Rt)}it&&B.render(I);for(let Ye=0,gt=Oe.length;Ye<gt;Ye++){let Rt=Oe[Ye];ga(S,I,Rt,Rt.viewport)}}else Pe.length>0&&Xs(Ge,Pe,I,k),it&&B.render(I),ga(S,I,k)}H!==null&&O===0&&(pe.updateMultisampleRenderTarget(H),pe.updateRenderTargetMipmap(H)),Q&&L.end(P),I.isScene===!0&&I.onAfterRender(P,I,k),ye.resetDefaultState(),G=-1,q=null,b.pop(),b.length>0?(E=b[b.length-1],pe.setTextureUnits(E.state.textureUnits),Ee===!0&&K.setGlobalState(P.clippingPlanes,E.state.camera)):E=null,v.pop(),v.length>0?S=v[v.length-1]:S=null,C!==null&&C.renderEnd()};function Bi(I,k,ne,Q){if(I.visible===!1)return;if(I.layers.test(k.layers)){if(I.isGroup)ne=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(k);else if(I.isLight)E.pushLight(I),I.castShadow&&E.pushShadow(I);else if(I.isSprite){let Ge=k.isArrayCamera?we:le;if(!I.frustumCulled||I.intersectsFrustum(Ge)){Q&&Be.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Me);let Pe=de.update(I),Oe=I.material;Oe.visible&&S.push(I,Pe,Oe,ne,Be.z,null,k)}}else if(I.isMesh||I.isLine||I.isPoints){let Ge=k.isArrayCamera?we:le;if(!I.frustumCulled||I.intersectsFrustum(Ge)){let Pe=de.update(I),Oe=I.material;if(Q&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Be.copy(I.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),Be.copy(Pe.boundingSphere.center)),Be.applyMatrix4(I.matrixWorld).applyMatrix4(Me)),Array.isArray(Oe)){let Ye=Pe.groups;for(let gt=0,Rt=Ye.length;gt<Rt;gt++){let Ve=Ye[gt],Ct=Oe[Ve.materialIndex];Ct&&Ct.visible&&S.push(I,Pe,Ct,ne,Be.z,Ve,k)}}else Oe.visible&&S.push(I,Pe,Oe,ne,Be.z,null,k)}}}let De=I.children;for(let Ge=0,Pe=De.length;Ge<Pe;Ge++)Bi(De[Ge],k,ne,Q)}function ga(I,k,ne,Q){let{opaque:te,transmissive:De,transparent:Ge}=I;E.setupLightsView(ne),Ee===!0&&K.setGlobalState(P.clippingPlanes,ne),Q&&Se.viewport(J.copy(Q)),te.length>0&&qs(te,k,ne),De.length>0&&qs(De,k,ne),Ge.length>0&&qs(Ge,k,ne),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function Xs(I,k,ne,Q){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[Q.id]===void 0){let Ve=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[Q.id]=new jt(1,1,{generateMipmaps:!0,type:Ve?an:Gn,minFilter:Mi,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:St.workingColorSpace})}let De=E.state.transmissionRenderTarget[Q.id],Ge=Q.viewport||J;De.setSize(Ge.z*P.transmissionResolutionScale,Ge.w*P.transmissionResolutionScale);let Pe=P.getRenderTarget(),Oe=P.getActiveCubeFace(),Ye=P.getActiveMipmapLevel();P.setRenderTarget(De),P.getClearColor(X),ce=P.getClearAlpha(),ce<1&&P.setClearColor(16777215,.5),P.clear(),it&&B.render(ne);let gt=P.toneMapping;P.toneMapping=Di;let Rt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),E.setupLightsView(Q),Ee===!0&&K.setGlobalState(P.clippingPlanes,Q),qs(I,ne,Q),pe.updateMultisampleRenderTarget(De),pe.updateRenderTargetMipmap(De),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ct=0,ln=k.length;Ct<ln;Ct++){let Yt=k[Ct],{object:qt,geometry:En,material:We,group:In}=Yt;if(We.side===Nt&&qt.layers.test(Q.layers)){let zt=We.side;We.side=Sn,We.needsUpdate=!0,Dt(qt,ne,Q,En,We,In),We.side=zt,We.needsUpdate=!0,Ve=!0}}Ve===!0&&(pe.updateMultisampleRenderTarget(De),pe.updateRenderTargetMipmap(De))}P.setRenderTarget(Pe,Oe,Ye),P.setClearColor(X,ce),Rt!==void 0&&(Q.viewport=Rt),P.toneMapping=gt}function qs(I,k,ne){let Q=k.isScene===!0?k.overrideMaterial:null;for(let te=0,De=I.length;te<De;te++){let Ge=I[te],{object:Pe,geometry:Oe,group:Ye}=Ge,gt=Ge.material;gt.allowOverride===!0&&Q!==null&&(gt=Q),Pe.layers.test(ne.layers)&&Dt(Pe,k,ne,Oe,gt,Ye)}}function Dt(I,k,ne,Q,te,De){C!==null&&te.isNodeMaterial&&C.setObject(I,te),I.onBeforeRender(P,k,ne,Q,te,De),I.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),te.onBeforeRender(P,k,ne,Q,I,De),te.transparent===!0&&te.side===Nt&&te.forceSinglePass===!1?(te.side=Sn,te.needsUpdate=!0,P.renderBufferDirect(ne,k,Q,te,I,De),te.side=Ii,te.needsUpdate=!0,P.renderBufferDirect(ne,k,Q,te,I,De),te.side=Nt):P.renderBufferDirect(ne,k,Q,te,I,De),I.onAfterRender(P,k,ne,Q,te,De)}function Pn(I){let k=0;for(let ne of I)ne.texture!==null&&k++;return k}function tn(I,k,ne){k.isScene!==!0&&(k=Je);let Q=re.get(I),te=E.state.lights,De=E.state.shadowsArray,Ge=te.state.version,Pe=oe.getParameters(I,te.state,De,k,ne,E.state.lightProbeGridArray),Oe=oe.getProgramCacheKey(Pe),Ye=Q.programs;Q.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?k.environment:null,Q.fog=k.fog;let gt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Q.envMap=N.get(I.envMap||Q.environment,gt),Q.envMapRotation=Q.environment!==null&&I.envMap===null?k.environmentRotation:I.envMapRotation,Ye===void 0&&(I.addEventListener("dispose",Tt),Ye=new Map,Q.programs=Ye,Q.programVariants=new Map);let Rt=Ye.get(Oe);if(Rt!==void 0){if(Q.currentProgram===Rt&&Q.lightsStateVersion===Ge)return ji(I,Pe),Rt}else Pe.uniforms=oe.getUniforms(I),C!==null&&I.isNodeMaterial&&C.build(I,ne,Pe),I.onBeforeCompile(Pe,P),Rt=oe.acquireProgram(Pe,Oe),Ye.set(Oe,Rt),Q.uniforms=Pe.uniforms;let Ve=Q.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ve.clippingPlanes=K.uniform),ji(I,Pe),Q.needsLights=Jp(I),Q.lightsStateVersion=Ge,Q.needsLights&&(Ve.ambientLightColor.value=te.state.ambient,Ve.lightProbe.value=te.state.probe,Ve.sunLights.value=te.state.sun,Ve.sunLightShadows.value=te.state.sunShadow,Ve.directionalLights.value=te.state.directional,Ve.directionalLightShadows.value=te.state.directionalShadow,Ve.spotLights.value=te.state.spot,Ve.spotLightShadows.value=te.state.spotShadow,Ve.rectAreaLights.value=te.state.rectArea,Ve.ltc_1.value=te.state.rectAreaLTC1,Ve.ltc_2.value=te.state.rectAreaLTC2,Ve.pointLights.value=te.state.point,Ve.pointLightShadows.value=te.state.pointShadow,Ve.hemisphereLights.value=te.state.hemi,Ve.sunShadowMatrix.value=te.state.sunShadowMatrix,Ve.sunShadowCascade.value=te.state.sunShadowCascade,Ve.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ve.spotLightMatrix.value=te.state.spotLightMatrix,Ve.spotLightMap.value=te.state.spotLightMap,Ve.pointShadowMatrix.value=te.state.pointShadowMatrix),Q.numLightProbeGrids=Pn(E.state.lightProbeGridArray),Q.currentProgram=Rt,Q.uniformsList=null,Rt}function Ms(I,k,ne,Q,te){let De=re.get(I),Ge=De.currentProgram.id+","+Q+","+te,Pe=De.programVariants.get(Ge);return Pe===void 0?(Pe=tn(I,k,ne),De.programVariants.set(Ge,Pe)):(De.currentProgram=Pe,De.uniformsList=null,De.outputColorSpace=Q,De.toneMapping=te),Pe}function Ss(I){if(I.uniformsList===null){let k=I.currentProgram.getUniforms();I.uniformsList=Ir.seqWithValue(k.seq,I.uniforms)}return I.uniformsList}function ji(I,k){let ne=re.get(I);ne.outputColorSpace=k.outputColorSpace,ne.batching=k.batching,ne.batchingColor=k.batchingColor,ne.instancing=k.instancing,ne.instancingColor=k.instancingColor,ne.instancingMorph=k.instancingMorph,ne.skinning=k.skinning,ne.morphTargets=k.morphTargets,ne.morphNormals=k.morphNormals,ne.morphColors=k.morphColors,ne.morphTargetsCount=k.morphTargetsCount,ne.numClippingPlanes=k.numClippingPlanes,ne.numIntersection=k.numClipIntersection,ne.vertexAlphas=k.vertexAlphas,ne.vertexTangents=k.vertexTangents,ne.toneMapping=k.toneMapping}function Zp(I,k,ne,Q,te){k.isScene!==!0&&(k=Je),pe.resetTextureUnits();let De=k.fog,Ge=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?k.environment:null,Pe=H===null?P.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:St.workingColorSpace,Oe=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,Ye=N.get(Q.envMap||Ge,Oe),gt=Q.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,Rt=!!ne.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Ve=!!ne.morphAttributes.position,Ct=!!ne.morphAttributes.normal,ln=!!ne.morphAttributes.color,Yt=Di;Q.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Yt=P.toneMapping);let qt=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,En=qt!==void 0?qt.length:0,We=re.get(Q),In=E.state.lights;if(Ee===!0&&(Re===!0||I!==q)){let Kt=I===q&&Q.id===G;K.setState(Q,I,Kt)}let zt=!1,bs=!1;Q.version===We.__version?We.needsLights&&We.lightsStateVersion!==In.state.version||te.isBatchedMesh&&We.batching===!1||!te.isBatchedMesh&&We.batching===!0||te.isBatchedMesh&&We.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&We.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&We.instancing===!1||!te.isInstancedMesh&&We.instancing===!0||te.isSkinnedMesh&&We.skinning===!1||!te.isSkinnedMesh&&We.skinning===!0||te.isInstancedMesh&&We.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&We.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&We.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&We.instancingMorph===!1&&te.morphTexture!==null||We.envMap!==Ye||Q.fog===!0&&We.fog!==De||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==K.numPlanes||We.numIntersection!==K.numIntersection)||We.vertexAlphas!==gt||We.vertexTangents!==Rt||We.morphTargets!==Ve||We.morphNormals!==Ct||We.morphColors!==ln||We.morphTargetsCount!==En||We.numLightProbeGrids!==Pn(E.state.lightProbeGridArray)?zt=!0:(We.outputColorSpace!==Pe||We.toneMapping!==Yt)&&(bs=!0):(zt=!0,We.__version=Q.version);let wn=We.currentProgram;(zt===!0||bs===!0)&&(wn=bs===!0?Ms(Q,k,te,Pe,Yt):tn(Q,k,te),C&&Q.isNodeMaterial&&C.onUpdateProgram(Q,wn,We));let xa=!1,es=!1,Es=!1,Ut=wn.getUniforms(),yn=We.uniforms;if(Se.useProgram(wn.program)&&(xa=!0,es=!0,Es=!0),Q.id!==G&&(G=Q.id,es=!0),xa||q!==I){Se.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Ut.setValue(z,"projectionMatrix",I.projectionMatrix),Ut.setValue(z,"viewMatrix",I.matrixWorldInverse);let gn=Ut.map.cameraPosition;gn!==void 0&&gn.setValue(z,Qe.setFromMatrixPosition(I.matrixWorld)),_t.logarithmicDepthBuffer&&Ut.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ut.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),q!==I&&(q=I,es=!0,Es=!0)}if(We.needsLights&&(In.state.sunShadowMap.length>0&&Ut.setValue(z,"sunShadowMap",In.state.sunShadowMap,pe),In.state.directionalShadowMap.length>0&&Ut.setValue(z,"directionalShadowMap",In.state.directionalShadowMap,pe),In.state.spotShadowMap.length>0&&Ut.setValue(z,"spotShadowMap",In.state.spotShadowMap,pe),In.state.pointShadowMap.length>0&&Ut.setValue(z,"pointShadowMap",In.state.pointShadowMap,pe)),te.isSkinnedMesh){Ut.setOptional(z,te,"bindMatrix"),Ut.setOptional(z,te,"bindMatrixInverse");let Kt=te.skeleton;Kt&&(Kt.boneTexture===null&&Kt.computeBoneTexture(),Ut.setValue(z,"boneTexture",Kt.boneTexture,pe))}te.isBatchedMesh&&(Ut.setOptional(z,te,"batchingTexture"),Ut.setValue(z,"batchingTexture",te._matricesTexture,pe),Ut.setOptional(z,te,"batchingIdTexture"),Ut.setValue(z,"batchingIdTexture",te._indirectTexture,pe),Ut.setOptional(z,te,"batchingColorTexture"),te._colorsTexture!==null&&Ut.setValue(z,"batchingColorTexture",te._colorsTexture,pe));let ui=ne.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&ie.update(te,ne,wn),(es||We.receiveShadow!==te.receiveShadow)&&(We.receiveShadow=te.receiveShadow,Ut.setValue(z,"receiveShadow",te.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&k.environment!==null&&(yn.envMapIntensity.value=k.environmentIntensity),yn.dfgLUT!==void 0&&(yn.dfgLUT.value=hy()),es){if(Ut.setValue(z,"toneMappingExposure",P.toneMappingExposure),We.needsLights&&$p(yn,Es),De&&Q.fog===!0&&V.refreshFogUniforms(yn,De),V.refreshMaterialUniforms(yn,Q,ue,he,E.state.transmissionRenderTarget[I.id]),We.needsLights&&We.numLightProbeGrids>0){let Kt=y,gn=0;for(let zi of E.state.lightProbeGridArray)zi.texture!==null&&(Kt.textures[gn]=zi.texture,Kt.min[gn]=zi.boundingBox.min,Kt.max[gn]=zi.boundingBox.max,Kt.resolution[gn]=zi.resolution,gn++);for(let zi in Kt)Kt[zi].length=gn;yn.probesSH.value=Kt.textures,yn.probesMin.value=Kt.min,yn.probesMax.value=Kt.max,yn.probesResolution.value=Kt.resolution}Ir.upload(z,Ss(We),yn,pe)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ir.upload(z,Ss(We),yn,pe),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ut.setValue(z,"center",te.center),Ut.setValue(z,"modelViewMatrix",te.modelViewMatrix),Ut.setValue(z,"normalMatrix",te.normalMatrix),Ut.setValue(z,"modelMatrix",te.matrixWorld),Q.uniformsGroups!==void 0){let Kt=Q.uniformsGroups;for(let gn=0,zi=Kt.length;gn<zi;gn++){let Ru=Kt[gn];ze.update(Ru,wn),ze.bind(Ru,wn)}}return wn}function $p(I,k){I.ambientLightColor.needsUpdate=k,I.lightProbe.needsUpdate=k,I.sunLights.needsUpdate=k,I.sunLightShadows.needsUpdate=k,I.directionalLights.needsUpdate=k,I.directionalLightShadows.needsUpdate=k,I.pointLights.needsUpdate=k,I.pointLightShadows.needsUpdate=k,I.spotLights.needsUpdate=k,I.spotLightShadows.needsUpdate=k,I.rectAreaLights.needsUpdate=k,I.hemisphereLights.needsUpdate=k}function Jp(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(I,k,ne){let Q=re.get(I);Q.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),re.get(I.texture).__webglTexture=k,re.get(I.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:ne,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,k){let ne=re.get(I);ne.__webglFramebuffer=k,ne.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(I,k=0,ne=0){H=I,F=k,O=ne;let Q=null,te=!1,De=!1;if(I){let Pe=re.get(I);if(Pe.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(z.FRAMEBUFFER,Pe.__webglFramebuffer),J.copy(I.viewport),W.copy(I.scissor),j=I.scissorTest,Se.viewport(J),Se.scissor(W),Se.setScissorTest(j),G=-1;return}else if(Pe.__webglFramebuffer===void 0)pe.setupRenderTarget(I);else if(Pe.__hasExternalTextures)pe.rebindTextures(I,re.get(I.texture).__webglTexture,re.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let gt=I.depthTexture;if(Pe.__boundDepthTexture!==gt){if(gt!==null&&re.has(gt)&&(I.width!==gt.image.width||I.height!==gt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(I)}}let Oe=I.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(De=!0);let Ye=re.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ye[k])?Q=Ye[k][ne]:Q=Ye[k],te=!0):I.samples>0&&pe.useMultisampledRTT(I)===!1?Q=re.get(I).__webglMultisampledFramebuffer:Array.isArray(Ye)?Q=Ye[ne]:Q=Ye,J.copy(I.viewport),W.copy(I.scissor),j=I.scissorTest}else J.copy(Le).multiplyScalar(ue).floor(),W.copy(Ke).multiplyScalar(ue).floor(),j=Ze;if(ne!==0&&(Q=A),Se.bindFramebuffer(z.FRAMEBUFFER,Q)&&Se.drawBuffers(I,Q),Se.viewport(J),Se.scissor(W),Se.setScissorTest(j),te){let Pe=re.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Pe.__webglTexture,ne)}else if(De){let Pe=k;for(let Oe=0;Oe<I.textures.length;Oe++){let Ye=re.get(I.textures[Oe]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Oe,Ye.__webglTexture,ne,Pe)}}else if(I!==null&&ne!==0){let Pe=re.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Pe.__webglTexture,ne)}G=-1};function Au(I){let k=re.get(I);return(k.__readFormat!==I.format||k.__readType!==I.type)&&(k.__readFormat=I.format,k.__readType=I.type,k.__formatReadable=_t.textureFormatReadable(I.format),k.__typeReadable=_t.textureTypeReadable(I.type)),k}this.readRenderTargetPixels=function(I,k,ne,Q,te,De,Ge,Pe=0){if(!(I&&I.isWebGLRenderTarget)){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe){Se.bindFramebuffer(z.FRAMEBUFFER,Oe);try{let Ye=I.textures[Pe],gt=Ye.format,Rt=Ye.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let Ve=Au(Ye);if(Ve.__formatReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=I.width-Q&&ne>=0&&ne<=I.height-te&&z.readPixels(k,ne,Q,te,_e.convert(gt),_e.convert(Rt),De)}finally{let Ye=H!==null?re.get(H).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(I,k,ne,Q,te,De,Ge,Pe=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=re.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ge!==void 0&&(Oe=Oe[Ge],Array.isArray(Oe)&&(Oe=Oe[0])),Oe)if(k>=0&&k<=I.width-Q&&ne>=0&&ne<=I.height-te){Se.bindFramebuffer(z.FRAMEBUFFER,Oe);let Ye=I.textures[Pe],gt=Ye.format,Rt=Ye.type;I.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Pe);let Ve=Au(Ye);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ct=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.bufferData(z.PIXEL_PACK_BUFFER,De.byteLength,z.STREAM_READ),z.readPixels(k,ne,Q,te,_e.convert(gt),_e.convert(Rt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let ln=H!==null?re.get(H).__webglFramebuffer:null;Se.bindFramebuffer(z.FRAMEBUFFER,ln);let Yt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Yd(z,Yt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ct),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,De),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ct),z.deleteSync(Yt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,k=null,ne=0){let Q=Math.pow(2,-ne),te=Math.floor(I.image.width*Q),De=Math.floor(I.image.height*Q),Ge=k!==null?k.x:0,Pe=k!==null?k.y:0;pe.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,ne,0,0,Ge,Pe,te,De),Se.unbindTexture()},this.copyTextureToTexture=function(I,k,ne=null,Q=null,te=0,De=0){let Ge,Pe,Oe,Ye,gt,Rt,Ve,Ct,ln,Yt=I.isCompressedTexture?I.mipmaps[De]:I.image;if(ne!==null)Ge=ne.max.x-ne.min.x,Pe=ne.max.y-ne.min.y,Oe=ne.isBox3?ne.max.z-ne.min.z:1,Ye=ne.min.x,gt=ne.min.y,Rt=ne.isBox3?ne.min.z:0;else{let Ut=Math.pow(2,-te);Ge=Math.floor(Yt.width*Ut),Pe=Math.floor(Yt.height*Ut),I.isDataArrayTexture?Oe=Yt.depth:I.isData3DTexture?Oe=Math.floor(Yt.depth*Ut):Oe=1,Ye=0,gt=0,Rt=0}Q!==null?(Ve=Q.x,Ct=Q.y,ln=Q.z):(Ve=0,Ct=0,ln=0);let qt=_e.convert(k.format),En=_e.convert(k.type),We;k.isData3DTexture?(pe.setTexture3D(k,0),We=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(pe.setTexture2DArray(k,0),We=z.TEXTURE_2D_ARRAY):(pe.setTexture2D(k,0),We=z.TEXTURE_2D),Se.activeTexture(z.TEXTURE0),Se.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),Se.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Se.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let In=Se.getParameter(z.UNPACK_ROW_LENGTH),zt=Se.getParameter(z.UNPACK_IMAGE_HEIGHT),bs=Se.getParameter(z.UNPACK_SKIP_PIXELS),wn=Se.getParameter(z.UNPACK_SKIP_ROWS),xa=Se.getParameter(z.UNPACK_SKIP_IMAGES);Se.pixelStorei(z.UNPACK_ROW_LENGTH,Yt.width),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Yt.height),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,Ye),Se.pixelStorei(z.UNPACK_SKIP_ROWS,gt),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,Rt);let es=I.isDataArrayTexture||I.isData3DTexture,Es=k.isDataArrayTexture||k.isData3DTexture;if(I.isDepthTexture){let Ut=re.get(I),yn=re.get(k),ui=re.get(Ut.__renderTarget),Kt=re.get(yn.__renderTarget);Se.bindFramebuffer(z.READ_FRAMEBUFFER,ui.__webglFramebuffer),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,Kt.__webglFramebuffer);for(let gn=0;gn<Oe;gn++)es&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(I).__webglTexture,te,Rt+gn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,re.get(k).__webglTexture,De,ln+gn)),z.blitFramebuffer(Ye,gt,Ye+Ge,gt+Pe,Ve,Ct,Ve+Ge,Ct+Pe,z.DEPTH_BUFFER_BIT,z.NEAREST);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(te!==0||I.isRenderTargetTexture||re.has(I)){let Ut=re.get(I),yn=re.get(k);Se.bindFramebuffer(z.READ_FRAMEBUFFER,w),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,U);for(let ui=0;ui<Oe;ui++)es?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.__webglTexture,te,Rt+ui):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,te),Es?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,yn.__webglTexture,De,ln+ui):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,yn.__webglTexture,De),te!==0?z.blitFramebuffer(Ye,gt,Ye+Ge,gt+Pe,Ve,Ct,Ve+Ge,Ct+Pe,z.COLOR_BUFFER_BIT,z.NEAREST):Es?z.copyTexSubImage3D(We,De,Ve,Ct,ln+ui,Ye,gt,Ge,Pe):z.copyTexSubImage2D(We,De,Ve,Ct,Ye,gt,Ge,Pe);Se.bindFramebuffer(z.READ_FRAMEBUFFER,null),Se.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Es?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(We,De,Ve,Ct,ln,Ge,Pe,Oe,qt,En,Yt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(We,De,Ve,Ct,ln,Ge,Pe,Oe,qt,Yt.data):z.texSubImage3D(We,De,Ve,Ct,ln,Ge,Pe,Oe,qt,En,Yt):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,De,Ve,Ct,Ge,Pe,qt,En,Yt.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,De,Ve,Ct,Yt.width,Yt.height,qt,Yt.data):z.texSubImage2D(z.TEXTURE_2D,De,Ve,Ct,Ge,Pe,qt,En,Yt);Se.pixelStorei(z.UNPACK_ROW_LENGTH,In),Se.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt),Se.pixelStorei(z.UNPACK_SKIP_PIXELS,bs),Se.pixelStorei(z.UNPACK_SKIP_ROWS,wn),Se.pixelStorei(z.UNPACK_SKIP_IMAGES,xa),De===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(We),Se.unbindTexture()},this.initRenderTarget=function(I){re.get(I).__webglFramebuffer===void 0&&pe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?pe.setTextureCube(I,0):I.isData3DTexture?pe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?pe.setTexture2DArray(I,0):pe.setTexture2D(I,0),Se.unbindTexture()},this.resetState=function(){F=0,O=0,H=null,Se.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=St._getDrawingBufferColorSpace(e),t.unpackColorSpace=St._getUnpackColorSpace()}};var st={day:{name:"day",light:[-.58,.64,.5],planetDir:[-.1879,.1736,-.9667],lightColor:16772309,lightIntensity:3.4,hemi:[14016491,12103575,.7],shadowIntensity:.82,zenith:[.1,.27,.68],mid:[.3,.54,.9],haze:[.43,.59,.73],hazeLit:[.78,.76,.66],hazeK:.65,glowColor:[1,.9,.72],glow:[1.2,.35,.22],disc:8,discCos:[.99972,.9999],cloudLit:[1.3,1.27,1.2],cloudShade:[.66,.74,.9],cloudCover:[.47,.79],cloudAlpha:.88,stars:0,planet:.55,fog:75e-5,fogFalloff:.02,exposure:1.085,bloom:[.1,.4,2.2],rays:.1,rayThresh:2.3,env:.95,lamps:.25,bloomGlow:0,waterDeep:[.03,.17,.2],waterShallow:[.08,.32,.34]},night:{name:"night",light:[.1876,.1822,-.9652],planetDir:[-.3769,.1736,-.9098],lightColor:12374271,lightIntensity:1.7,hemi:[8556722,3422799,.74],shadowIntensity:.78,zenith:[.004,.01,.045],mid:[.013,.032,.105],haze:[.045,.08,.165],hazeLit:[.17,.24,.4],hazeK:.8,glowColor:[.72,.84,1],glow:[0,.36,.11],disc:1,discCos:[.9988,.99915],cloudLit:[.2,.27,.44],cloudShade:[.018,.03,.075],cloudCover:[.46,.8],cloudAlpha:.85,stars:1,planet:.9,fog:.001,fogFalloff:.02,exposure:1.44,bloom:[.14,.45,1.5],rays:.4,rayThresh:.55,env:1.05,lamps:1,bloomGlow:1,waterDeep:[.004,.016,.04],waterShallow:[.012,.05,.085]}},Fi=new D(0,1,0),uy=st.night,On=i=>Number(i).toFixed(5),Ff=i=>`vec3(${On(i[0])}, ${On(i[1])}, ${On(i[2])})`,Mc=i=>`mix(${On(st.day[i])}, ${On(st.night[i])}, uNight)`,Ui=i=>`mix(${Ff(st.day[i])}, ${Ff(st.night[i])}, uNight)`;function Bf(i){let e=uy=i==="day"?st.day:st.night;return Fi.set(...e.light).normalize(),e}var Sc=`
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
`;function bc(i,e){if(Of.has(i))return;Of.add(i);let t={uNight:e.uNight,uSunDirection:{value:Fi}};i.uniforms&&Object.assign(i.uniforms,t);let n=i.onBeforeCompile,s=i.customProgramCacheKey();i.onBeforeCompile=function(r,o){if(n.call(this,r,o),Object.assign(r.uniforms,t),e.envNight&&r.fragmentShader?.includes("#include <envmap_physical_pars_fragment>")){r.uniforms.uNightEnvironment={value:e.envNight},r.uniforms.uEnvironmentMix=e.uNight;let a=vt.envmap_physical_pars_fragment.replace(/textureLod\(\s*envMap\s*,/g,"gardenEnvironment(");r.fragmentShader=r.fragmentShader.replace("#include <envmap_physical_pars_fragment>",fy+a)}},i.customProgramCacheKey=()=>s+"|live-atmosphere"}var zf=`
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
`;function Hf(){let i=vt,e=Mc("fogFalloff");i.fog_pars_vertex=`#ifdef USE_FOG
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
  float disc = smoothstep(${On(st.night.discCos[0])}, ${On(st.night.discCos[1])}, s);
  vec3 mr = normalize(cross(vec3(0.0, 1.0, 0.0), SUN)), mu = cross(SUN, mr);
  vec2 mq = vec2(dot(d, mr), dot(d, mu)) * 26.0;
  float maria = 0.66 + 0.34 * fbm(mq * 2.2 + 3.0);
  col += vec3(1.0, 0.93, 0.80) * smoothstep(${On(st.day.discCos[0])}, ${On(st.day.discCos[1])}, s) * mix(${On(st.day.disc)}, 4.0, uEnv) * (1.0 - uNight);
  col = mix(col, vec3(0.93, 0.96, 1.0) * maria * mix(${On(st.night.disc)}, 1.6, uEnv), disc * uNight);
  if (uEnv < 0.5) { vec4 p = planet(d); col = mix(col, p.rgb, p.a); }
  if (d.y > 0.01) {
    // two layers of cloud, lit from the side that faces the light
    vec2 uv = d.xz / (d.y + 0.16) * 0.42 + vec2(uTime * 0.004, uTime * 0.0013);
    float den = fbm(uv * 1.1) * 0.72 + fbm(uv * 3.1 + 7.0) * 0.28;
    float cov = smoothstep(mix(${On(st.day.cloudCover[0])}, ${On(st.night.cloudCover[0])}, uNight), mix(${On(st.day.cloudCover[1])}, ${On(st.night.cloudCover[1])}, uNight), den + 0.1 * smoothstep(0.3, 0.05, d.y));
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
}`}function Gf(i){let e={uTime:i.uTime,uEnv:{value:0},uNight:i.uNight,uSunDirection:{value:Fi}},t="varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",n=new Xt({uniforms:e,vertexShader:t,fragmentShader:py(),side:Sn,depthWrite:!1,depthTest:!1,fog:!1}),s=new xt(new It(3e3,48,24),n);s.renderOrder=-1e3,s.frustumCulled=!1,s.onBeforeRender=(d,u,m)=>{s.position.setFromMatrixPosition(m.matrixWorld),s.updateMatrixWorld()},i.scene.add(s);let r=n.clone();r.uniforms={uTime:{value:40},uEnv:{value:1},uNight:{value:0},uSunDirection:{value:new D(...st.day.light).normalize()}};let o=new Ps;o.add(new xt(s.geometry,r));let a=new Dr(i.renderer),l=a.fromScene(o,.02,1,5e3);r.uniforms.uNight.value=1,r.uniforms.uSunDirection.value.set(...st.night.light).normalize();let c=a.fromScene(o,.02,1,5e3);a.dispose(),r.dispose();let h=l.dispose.bind(l);l.dispose=()=>{h(),c.dispose()},i.envTarget=l,i.env=l.texture,i.envNight=c.texture,i.scene.environment=i.env;let f=()=>{i.scene.environmentIntensity=oi.lerp(st.day.env,st.night.env,i.uNight.value)*.48};return i.moodBindings.push(f),f(),s}function $e(i,e,t,n,s){let r=e[t],o;if(r?.isColor){let a=new ve(n),l=new ve(s);o=c=>r.copy(a).lerp(l,c)}else if(r?.isVector3){let a=new D().fromArray(n),l=new D().fromArray(s);o=c=>r.copy(a).lerp(l,c)}else o=a=>{e[t]=n+(s-n)*a};return i.moodBindings.push(o),o(i.uNight.value),e}function Ec(i,e){i.uNight.value=e;for(let t of i.moodBindings)t(e)}var be={DAIS:{x:0,z:0,r:4.7,y:.55},ARM:{x:-2.55,z:.55},GLOBE:{x:1.95,y:3.05,z:-.25,r:1.28},CROWN:{x:0,y:7.2,z:-3.2,r:1.85},ROTUNDA:{r:19,bays:18},WALK:{r0:17.3,r1:20.6,y:.6},CAT:{x:2.3,y:.78,z:9.6},CAM:{x:.5,y:1.75,z:15.9},DOCK:{x:-68,y:3.2,z:-150},FALLS:{x:40,z:-78},SHIP:{x:195,y:185,z:-1100}},ea=[[be.CAT.x,be.CAT.z,.92,be.CAT.y],[.6,8.3,.8,.2],[-1.6,10.4,.7,.2],[3.9,12.1,.75,.2],[-3.4,7.2,.6,.2]];function ta(i,e){for(let[n,s,r,o]of ea)if(Math.hypot(i-n,e-s)<r)return o;let t=Math.hypot(i-be.DAIS.x,e-be.DAIS.z);return t<be.DAIS.r?be.DAIS.y:t<be.DAIS.r+1.3?.2:t>be.WALK.r0&&t<be.WALK.r1?be.WALK.y:0}var na=new D;function ai(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;na.copy(e),na[n]=0,na.normalize();let c=.5*o/(o+a),h=1-na.angleTo(i)/l;return Math.sign(na[t])===1?h*c:a/(o+a)+c+c*(1-h)}var wc=class i extends Zn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,c=new D,h=new D(e,t,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=f.length/6,x=new D,g=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/m)){case 0:x.set(1,0,0),u[_+0]=ai(x,c,"z","y",r,n),u[_+1]=1-ai(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),u[_+0]=1-ai(x,c,"z","y",r,n),u[_+1]=1-ai(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),u[_+0]=1-ai(x,c,"x","z",r,e),u[_+1]=ai(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),u[_+0]=1-ai(x,c,"x","z",r,e),u[_+1]=1-ai(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),u[_+0]=1-ai(x,c,"x","y",r,e),u[_+1]=1-ai(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),u[_+0]=ai(x,c,"x","y",r,e),u[_+1]=1-ai(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};function Bn(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ct;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,h),c+=m}}if(t){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let m=0;m<u.count;++m)f.push(u.getX(m)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=kf(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let x=0;x<o[h].length;++x)u.push(o[h][x][d]);let m=kf(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(m)}}}return l}function kf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new bt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/t;for(let d=0,u=h.count;d<u;d++)for(let m=0;m<t;m++){let x=h.getComponent(d,m);a.setComponent(d+f,m,x)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function my(){let e=new Uint8Array(262144),t=(r,o)=>{let a=Math.imul(r+619,374761393)^Math.imul(o+227,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967295},n=(r,o,a)=>{let l=r*a,c=o*a,h=Math.floor(l),f=Math.floor(c),d=l-h,u=c-f,m=d*d*(3-2*d),x=u*u*(3-2*u),g=t(h%a,f%a),p=t((h+1)%a,f%a),_=t(h%a,(f+1)%a),M=t((h+1)%a,(f+1)%a);return oi.lerp(oi.lerp(g,p,m),oi.lerp(_,M,m),x)};for(let r=0;r<256;r++)for(let o=0;o<256;o++){let a=o/256,l=r/256,c=(r*256+o)*4,h=n(a,l,4),f=n(a,l,24),d=n(a,l,64),u=t(o,r);e[c]=Math.round((.16*h+.44*f+.3*d+.1*u)*255),e[c+1]=Math.round((.62*h+.28*f+.1*d)*255),e[c+2]=Math.round((.8*h+.2*n(a,l,12))*255),e[c+3]=255}let s=new Ds(e,256,256,Qn);return s.wrapS=s.wrapT=qi,s.magFilter=Mn,s.minFilter=Mi,s.generateMipmaps=!0,s.needsUpdate=!0,s}function ia(i,{roughness:e=.36,scale:t=.22,flute:n=!1,veinStrength:s=1}={}){var l;let r=i.tex.marble;r.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy());let o=(l=i.tex).stoneMineral??(l.stoneMineral=my());o.anisotropy=Math.min(4,i.renderer.capabilities.getMaxAnisotropy());let a=new Lt({color:16777215,roughness:e,metalness:0,envMap:i.env,envMapIntensity:.35*i.mood.env,...n?{bumpMap:i.tex.flute,bumpScale:.055}:{}});return a.onBeforeCompile=c=>{c.uniforms.uStoneMap={value:r},c.uniforms.uStoneMineral={value:o},c.uniforms.uStoneScale={value:t},c.uniforms.uStoneVeinStrength={value:s},c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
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
normal=stoneBump(-vViewPosition,normal,vec2(dFdx(stoneRelief),dFdy(stoneRelief)),faceDirection);`)},a.customProgramCacheKey=()=>`architectural-stone-mineral-v3-${n?"fluted":"plain"}`,a}var yt=(i,e,t,n=.12)=>new wc(i,e,t,3,Math.min(n,i/2.01,e/2.01,t/2.01)),Et=(i,e,t,n=24,s=!1)=>new $n(i,e,t,n,1,s),$=(i,e,t=0,n=0,s=0)=>{let r=new xt(i,e);return r.position.set(t,n,s),r},Bt=(i=0,e=0,t=0,...n)=>{let s=new dt;return s.position.set(i,e,t),n.forEach(r=>r&&s.add(r)),s},Jt=(i,e)=>new ve(i).multiplyScalar(e),en=(i,e=48,t=0,n=Math.PI*2)=>new Ns(i.map(([s,r])=>new ae(s,r)),e,t,n),kn=(i,e=!0,t=!0)=>(i.traverse(n=>{n.isMesh&&(n.castShadow=e,n.receiveShadow=t)}),i);function gy(i){for(let e of Object.values(i.attributes)){let t=e.itemSize,n=e.array;for(let s=0;s+2<e.count;s+=3)for(let r=0;r<t;r++){let o=(s+1)*t+r,a=(s+2)*t+r,l=n[o];n[o]=n[a],n[a]=l}}}function Gt(i){i.updateMatrixWorld(!0);let e=new je().copy(i.matrixWorld).invert(),t=new je,n=new Map,s=[],r=o=>{for(let a of o.children)a.userData.moving||(a.isMesh&&!a.isInstancedMesh&&!a.userData.keep?s.push(a):r(a))};r(i);for(let o of s){let a=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();t.multiplyMatrices(e,o.matrixWorld),a.applyMatrix4(t),t.determinant()<0&&gy(a);let l=[o.material.uuid,o.castShadow,o.receiveShadow,o.renderOrder,o.layers.mask].join("|");n.has(l)||n.set(l,{list:[],o}),n.get(l).list.push(a)}for(let o of s)o.parent.remove(o);for(let{list:o,o:a}of n.values()){let l=Object.keys(o[0].attributes).filter(h=>o.every(f=>f.attributes[h]));for(let h of o)for(let f of Object.keys(h.attributes))l.includes(f)||h.deleteAttribute(f);let c=new xt(o.length>1?Bn(o,!1):o[0],a.material);c.castShadow=a.castShadow,c.receiveShadow=a.receiveShadow,c.renderOrder=a.renderOrder,c.layers.mask=a.layers.mask,c.frustumCulled=!1,i.add(c)}return i}function Vf(i){let e=a=>new Lt(a),t=Math.min(8,i.renderer.capabilities.getMaxAnisotropy()),n=(a,l,c)=>{let h=a.clone();return h.repeat.set(l,c),h.anisotropy=t,h.needsUpdate=!0,h},s=i.env,r=i.mood.env,o={marble:ia(i,{roughness:.34,scale:.22}),marbleWall:ia(i,{roughness:.46,scale:.23,veinStrength:.58}),marbleCornice:ia(i,{roughness:.34,scale:.22,veinStrength:.58}),marbleFlute:ia(i,{roughness:.4,scale:.24,flute:!0}),gold:e({color:14464094,roughness:.28,metalness:1,envMap:s,envMapIntensity:1.15*r}),goldSoft:e({color:13214042,roughness:.43,metalness:1,envMap:s,envMapIntensity:1.05*r}),shell:new Ao({color:15329247,roughness:.36,metalness:.05,clearcoat:.22,clearcoatRoughness:.3,envMap:s,envMapIntensity:.5*r}),seam:e({color:2828848,roughness:.45,metalness:.7,envMap:s,envMapIntensity:.8*r}),glass:e({color:15004159,roughness:.03,metalness:.85,transparent:!0,opacity:.1,envMap:s,envMapIntensity:1.2*r,side:Nt,depthWrite:!1}),hull:e({color:16052455,roughness:.34,metalness:.4,map:i.tex.panel,envMap:s,envMapIntensity:.7*r}),hullBig:e({color:15723231,roughness:.38,metalness:.45,map:n(i.tex.panel,3,2),envMap:s,envMapIntensity:.7*r}),white:e({color:16184300,roughness:.32,metalness:.2,envMap:s,envMapIntensity:.6*r}),dark:e({color:3813929,roughness:.45,metalness:.8}),steel:e({color:11967074,roughness:.4,metalness:.9}),canopy:e({color:1053724,roughness:.06,metalness:.95,envMap:s,envMapIntensity:2*r}),glowWarm:new Ht({color:Jt(16763e3,5)}),glowGold:new Ht({color:Jt(16767370,3.2)}),glowRed:new Ht({color:Jt(16734784,5)}),engine:new Ht({color:Jt(16773327,6)})};for(let[a,l]of Object.entries({marble:.35,marbleWall:.35,marbleCornice:.35,marbleFlute:.35,gold:1.15,goldSoft:1.05,shell:.5,seam:.8,glass:1.2,hull:.7,hullBig:.7,white:.6,canopy:2}))$e(i,o[a],"envMapIntensity",l*st.day.env,l*st.night.env);for(let[a,l,c]of[["marble",.34,.52],["marbleWall",.46,.61],["marbleCornice",.34,.52],["marbleFlute",.4,.58],["glass",.03,.24]])$e(i,o[a],"roughness",l,c);return o.yellow=o.gold,o.blue=o.goldSoft,o.concrete=o.marble,o.glowBlue=o.glowGold,o.glowYellow=o.glowGold,o}function Zt(i,e,t,n=3){let s=new Is(new os({map:i.tex.glow,color:Jt(e,n),blending:bn,depthWrite:!1,fog:!1,transparent:!0}));return s.scale.setScalar(t),s.userData.base=Jt(e,n),s.renderOrder=6,s}var sn=(i,e)=>i.material.color.copy(i.userData.base).multiplyScalar(e);var sa=class i extends xt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,s=t.color!==void 0?new ve(t.color):new ve(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||i.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,h=new Ln,f=new D,d=new D,u=new D,m=new je,x=new D(0,0,-1),g=new Ot,p=new D,_=new D,M=new Ot,y=new je,S=new jt(r,o,{samples:c,type:an}),E=new Xt({name:l.name!==void 0?l.name:"unspecified",uniforms:Fn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});E.uniforms.tDiffuse.value=S.texture,E.uniforms.color.value=s,E.uniforms.textureMatrix.value=y,this.material=E,this.onBeforeRender=function(v,b,L){let P=this.getReflectionCamera(L);if(d.setFromMatrixPosition(n.matrixWorld),u.setFromMatrixPosition(L.matrixWorld),m.extractRotation(n.matrixWorld),f.set(0,0,1),f.applyMatrix4(m),p.subVectors(d,u),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),m.extractRotation(L.matrixWorld),x.set(0,0,-1),x.applyMatrix4(m),x.add(u),_.subVectors(d,x),_.reflect(f).negate(),_.add(d),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(m),P.up.reflect(f),P.lookAt(_),P.far=L.far,P.updateMatrixWorld(),P.projectionMatrix.copy(L.projectionMatrix),P.projectionMatrix.elements[8]*=-1,P.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(P.projectionMatrix),y.multiply(P.matrixWorldInverse),y.multiply(n.matrixWorld),h.setFromNormalAndCoplanarPoint(f,d),h.applyMatrix4(P.matrixWorldInverse),g.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let C=P.projectionMatrix;P.isOrthographicCamera?(M.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],M.z=-L.far,M.w=1):(M.x=(Math.sign(g.x)+C.elements[8])/C.elements[0],M.y=(Math.sign(g.y)+C.elements[9])/C.elements[5],M.z=-1,M.w=(1+C.elements[10])/C.elements[14]),g.multiplyScalar(2/g.dot(M)),C.elements[2]=g.x,C.elements[6]=g.y,P.isOrthographicCamera?(C.elements[10]=g.z-a,C.elements[14]=g.w-1):(C.elements[10]=g.z+1-a,C.elements[14]=g.w),n.visible=!1;let A=v.getRenderTarget(),w=v.xr.enabled,U=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(S),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(b,P),v.xr.enabled=w,v.shadowMap.autoUpdate=U,v.setRenderTarget(A);let F=L.viewport;F!==void 0&&v.state.viewport(F),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return S},this.dispose=function(){S.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let b=this._reflectionCameras.get(v);return b===void 0&&(b=v.clone(),this._reflectionCameras.set(v,b)),b}}};sa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Tc=i=>`vec3(${i.map(e=>e.toFixed(4)).join(", ")})`;function Wf(i){let e=new Ot(0,0,-100,0),t={name:"PoolWater",uniforms:Fn.merge([Ue.fog,{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uGust:{value:0},uImpact:{value:e}}]),vertexShader:`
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
        vec3 shallow = mix(${Tc(st.day.waterShallow)}, ${Tc(st.night.waterShallow)}, uNight);
        vec3 deep = mix(${Tc(st.day.waterDeep)}, ${Tc(st.night.waterDeep)}, uNight);
        vec3 body = mix(shallow, deep, smoothstep(0.15, 0.75, 1.0 - V.y));
        vec3 col = mix(body, refl, fres);
        vec3 N2 = normalize(vec3(-g.x * 3.0, 1.0, -g.y * 3.0));         // livelier normal for sparkle
        vec3 R = reflect(-V, N2);
        float highlight = max(dot(R, SUN), 0.0);
        float gloss = 550.0 / (1.0 + 900.0 * fwidth(highlight));         // filter subpixel glints instead of flickering
        col += fogTint(SUN) * pow(highlight, gloss) * 1.8;
        gl_FragColor = vec4(col, 1.0);
        #include <fog_fragment>
      }`},n=i.renderer.getDrawingBufferSize(new ae),s=i.Q.mirror,r=[n.x,n.y,1],o=new sa(new un(7e3,7e3),{textureWidth:Math.max(256,Math.round(n.x*s)),textureHeight:Math.max(256,Math.round(n.y*s)),clipBias:.02,shader:t,multisample:0});o.rotation.x=-Math.PI/2,o.material.fog=!0,o.material.uniforms.uTime=i.uTime,o.material.uniforms.uGust=i.uGust,bc(o.material,i),o.material.uniforms.uImpact.value=e,o.frustumCulled=!1,i.scene.add(o),o.getReflectionCamera(i.camera).layers.set(0);let a=(l,c,h)=>{r=[l,c,h],o.getRenderTarget().setSize(Math.max(256,Math.round(l*h*s)),Math.max(256,Math.round(c*h*s)))};return i.onResize.push(a),o.userData.setScale=l=>{s=l,a(...r)},o.userData.scale=()=>s,i.updaters.push(l=>{i.flyby?.near>.55&&l-e.z>15&&e.set(i.flyby.pos.x,i.flyby.pos.z,l,i.flyby.near)}),o}var tt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),at=(i,e,t)=>i+(e-i)*t,Ae=(i,e,t)=>{let n=tt((t-i)/(e-i));return n*n*(3-2*n)},li=i=>(i=tt(i),i*i*i*(i*(6*i-15)+10)),qe=Math.PI*2;function ci(i=7){let e=i;return()=>(e=e*16807%2147483647,(e-1)/2147483646)}var Nr=(i,e)=>{let t=Math.sin(i*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function mu(i,e){let t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,o=s*s*(3-2*s),a=r*r*(3-2*r),l=Nr(t,n),c=Nr(t+1,n),h=Nr(t,n+1),f=Nr(t+1,n+1);return l+(c-l)*o+(h-l)*a+(l-c-h+f)*o*a}function gs(i,e,t=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<t;a++)r+=n*mu(i*s,e*s),o+=n,n*=.5,s*=2.03;return r/o}function Xf(i,e,t=4){let n=.5,s=1,r=0,o=0;for(let a=0;a<t;a++){let l=1-Math.abs(mu(i*s,e*s)*2-1);r+=n*l*l,o+=n,n*=.5,s*=2.07}return r/o}var ht=(i,e=0)=>mu(i,e*13.7+.5)*2-1,wt=class{constructor(e=0,t=40,n=.8){this.x=e,this.v=0,this.k=t,this.c=2*Math.sqrt(t)*n}step(e,t){let n=Math.max(1,Math.ceil(t*120)),s=t/n;for(let r=0;r<n;r++)this.v+=(this.k*(e-this.x)-this.c*this.v)*s,this.x+=this.v*s;return this.x}},Ac=class{constructor(e=new D,t=40,n=.8){this.x=e.clone(),this.v=new D,this.k=t,this.c=2*Math.sqrt(t)*n}step(e,t){let n=Math.max(1,Math.ceil(t*120)),s=t/n;for(let r=0;r<n;r++)this.v.x+=(this.k*(e.x-this.x.x)-this.c*this.v.x)*s,this.v.y+=(this.k*(e.y-this.x.y)-this.c*this.v.y)*s,this.v.z+=(this.k*(e.z-this.x.z)-this.c*this.v.z)*s,this.x.addScaledVector(this.v,s);return this.x}};function Ur(i,e,t,n=0){let s=Math.sin(i*.11+e*.045-t*1.25),r=Math.sin(-i*.04+e*.13-t*.8+1.7),o=Ae(-.3,1,s*.6+r*.4),a=Math.sin(i*2.3+t*3.7)*Math.sin(e*1.9-t*2.9),l=.16+.95*o;return[l+a*.06+.25*n,-.25*l-a*.06-n]}var Ei=(i,e=i)=>{let t=document.createElement("canvas");return t.width=i,t.height=e,t},bi=(i,e=!1)=>{let t=new si(i);return t.colorSpace=rn,t.anisotropy=4,e&&(t.wrapS=t.wrapT=qi),t};function qf(){let i=Ei(128),e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.18,"rgba(255,255,255,0.75)"),t.addColorStop(.45,"rgba(255,255,255,0.22)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),bi(i)}function Yf(i=256,e=8){let t=Ei(i),n=t.getContext("2d"),s=n.createImageData(i,i),r=(o,a,l)=>{let c=Math.floor(o),h=Math.floor(a),f=o-c,d=a-h,u=f*f*(3-2*f),m=d*d*(3-2*d),x=(y,S)=>Nr((y%l+l)%l,(S%l+l)%l),g=x(c,h),p=x(c+1,h),_=x(c,h+1),M=x(c+1,h+1);return g+(p-g)*u+(_-g)*m+(g-p-_+M)*u*m};for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=0,c=.5,h=1;for(let u=0;u<4;u++)l+=c*r(a/i*e*h,o/i*e*h,e*h),c*=.5,h*=2;let f=Math.floor(tt(.42+l*.68)*255),d=(o*i+a)*4;s.data[d]=s.data[d+1]=s.data[d+2]=f,s.data[d+3]=255}return n.putImageData(s,0,0),bi(t,!0)}function Zf(i,e=[242,238,229]){let n=Ei(512),s=n.getContext("2d");s.fillStyle=`rgb(${e})`,s.fillRect(0,0,512,512);for(let r=0;r<170;r++){let o=(1+Math.floor(i()*5))*16,a=(1+Math.floor(i()*3))*16,l=Math.floor(i()*32)*16,c=Math.floor(i()*32)*16,h=Math.floor((i()-.5)*26);s.fillStyle=`rgb(${e.map(f=>tt(f+h,0,255))})`,s.fillRect(l,c,o,a),s.strokeStyle="rgba(60,50,36,0.2)",s.lineWidth=1,s.strokeRect(l+.5,c+.5,o,a)}for(let r=0;r<7;r++){let o=Math.floor(i()*30)*16,a=Math.floor(i()*30)*16;s.fillStyle=r%3===0?"rgba(214,170,76,0.9)":r%3===1?"rgba(176,146,84,0.85)":"rgba(60,54,48,0.8)",s.fillRect(o,a,r%2?64:16,r%2?6:48)}for(let r=0;r<40;r++)s.fillStyle="rgba(25,28,40,0.55)",s.fillRect(Math.floor(i()*64)*8,Math.floor(i()*64)*8,6,2);return bi(n,!0)}function $f(i){let n=Ei(512,256),s=n.getContext("2d");s.fillStyle="#000",s.fillRect(0,0,512,256);for(let r=10;r<256;r+=14){let o=i();if(!(o<.35))for(let a=4;a<512;a+=7){if(i()>o*.75)continue;let l=i()<.75,c=.45+i()*.55;s.fillStyle=l?`rgba(255,222,170,${c})`:`rgba(170,215,255,${c})`,s.fillRect(a,r,4,3)}}return bi(n,!0)}function Jf(i){let t=Ei(256),n=t.getContext("2d");for(let r=0;r<150;r++){let o=i()*qe,a=Math.sqrt(i())*112,l=128+Math.cos(o)*a,c=128+Math.sin(o)*a,h=Math.floor(120+i()*135);n.save(),n.translate(l,c),n.rotate(i()*qe),n.fillStyle=`rgb(${h},${h},${h})`,n.beginPath(),n.ellipse(0,0,9+i()*9,4+i()*4,0,0,qe),n.fill(),n.restore()}let s=bi(t);return s.generateMipmaps=!0,s}var ra,xy;function Kf(i){return ra?.width===1024?Promise.resolve(!0):xy??(xy=(async()=>{let e;try{let t=new Image;if(t.decoding="async",t.src=i||new URL("../img/world-marble.webp",import.meta.url).href,await Promise.race([t.decode(),new Promise((s,r)=>{e=setTimeout(()=>r(new Error("Texture preload timed out")),1500)})]),t.naturalWidth!==1024||t.naturalHeight!==1024)return!1;let n=Ei(1024);return n.getContext("2d").drawImage(t,0,0),ra=n,!0}catch{return!1}finally{clearTimeout(e)}})())}function gu(i=512){if(i=Math.max(1024,i),ra?.width===i)return bi(ra,!0);let e=Ei(i),t=e.getContext("2d"),n=t.createImageData(i,i),s=new Map,r=(o,a,l)=>{if(!s.has(l)){let y=new Float32Array(l*l);for(let S=0;S<l;S++)for(let E=0;E<l;E++)y[S*l+E]=Nr(E+19.7,S+43.2);s.set(l,y)}let c=s.get(l),h=Math.floor(o),f=Math.floor(a),d=o-h,u=a-f,m=(h%l+l)%l,x=(f%l+l)%l,g=(m+1)%l,p=(x+1)%l,_=d*d*(3-2*d),M=u*u*(3-2*u);return at(at(c[x*l+m],c[x*l+g],_),at(c[p*l+m],c[p*l+g],_),M)};for(let o=0;o<i;o++)for(let a=0;a<i;a++){let l=a/i,c=o/i,h=(r(l*3,c*3,3)-.5)*2.8,f=(r(l*3+.73,c*3+1.37,3)-.5)*2.8,d=l*6+c*6+h+(r(l*24,c*24,24)-.5)*.28,u=c*6+f+(r(l*24+2.7,c*24+5.1,24)-.5)*.28,m=r(d,u,6)*.52+r(d*2+.4,u*2+.8,12)*.24+r(d*4,u*4,24)*.14+r(d*8,u*8,48)*.07+r(d*16,u*16,96)*.03,x=Math.abs(m-.49),g=.26+.74*Ae(.22,.72,r(l*3+1.1,c*3+.3,3)),p=(1-Ae(.003,.022,x))*g*(.5+r(l*39,c*39,39)*.5),_=(1-Ae(.025,.18,x))*g,M=r(d*2.5+.3,u*2.5+.7,15)*.65+r(d*5,u*5,30)*.23+r(d*10,u*10,60)*.12,y=(1-Ae(.003,.012,Math.abs(M-.52)))*Ae(.38,.58,m)*(1-Ae(.1,.22,x)),S=r(l*3+1.9,c*3+.2,3)*.45+r(d*2,u*2,12)*.32+r(d*6,u*6,36)*.15+r(d*12,u*12,72)*.08,E=Ae(.63,.82,r(l*4+1.3,c*4+.9,4))*(p*.35+y*.15),v=.7+r(d*20,u*20,120)*.3,b=((a*374761393+o*668265263>>>9)%17-8)*.13,L=(o*i+a)*4,P=250-S*24-_*28-p*119*v-y*18+b,R=249-S*25-_*28-p*112*v-y*16+b,C=245-S*25-_*26-p*99*v-y*12+b;n.data[L]=at(P,164,E),n.data[L+1]=at(R,132,E),n.data[L+2]=at(C,78,E),n.data[L+3]=255}return t.putImageData(n,0,0),ra=e,bi(e,!0)}function Qf(i=22){let t=Ei(512,8),n=t.getContext("2d"),s=n.createImageData(512,8);for(let o=0;o<512;o++){let a=Math.pow(Math.abs(Math.sin(o/512*Math.PI*i)),.6)*255;for(let l=0;l<8;l++){let c=(l*512+o)*4;s.data[c]=s.data[c+1]=s.data[c+2]=a,s.data[c+3]=255}}n.putImageData(s,0,0);let r=bi(t,!0);return r.colorSpace=jn,r}function jf(){let e=Ei(256),t=e.getContext("2d");t.translate(256/2,256/2);let n=t.createRadialGradient(0,0,8,0,0,124);n.addColorStop(0,"#9dc56a"),n.addColorStop(.7,"#5f9a48"),n.addColorStop(1,"#3f7a3c"),t.fillStyle=n,t.beginPath(),t.moveTo(0,0),t.arc(0,0,122,.16,Math.PI*2-.16),t.closePath(),t.fill(),t.strokeStyle="rgba(210,235,170,0.55)",t.lineWidth=2;for(let r=0;r<14;r++){let o=.3+r/14*(Math.PI*2-.6);t.beginPath(),t.moveTo(0,0),t.lineTo(Math.cos(o)*116,Math.sin(o)*116),t.stroke()}return bi(e)}function ep(i){let n=Ei(1024,512),s=n.getContext("2d");s.drawImage(gu(1024).image,0,0,1024,512),s.fillStyle="rgba(255, 253, 247, 0.48)",s.fillRect(0,0,1024,512);for(let l=0;l<26;l++){s.strokeStyle=`rgba(${150+i()*40}, ${140+i()*30}, ${120+i()*30}, ${.02+i()*.035})`,s.lineWidth=1+i()*5;let c=i()*1024,h=i()*512;s.beginPath(),s.moveTo(c,h);for(let f=0;f<5;f++)c+=(i()-.5)*320,h+=(i()-.5)*120,s.lineTo(c,h);s.stroke()}let r=l=>`rgba(170, 122, 34, ${l})`;s.lineCap="round";for(let l=0;l<=12;l++)s.strokeStyle=r(l%3?.28:.55),s.lineWidth=l%3?1.2:2,s.beginPath(),s.moveTo(l/12*1024,22),s.lineTo(l/12*1024,490),s.stroke();for(let l=1;l<6;l++)s.strokeStyle=r(l===3?.7:.3),s.lineWidth=l===3?2.6:1.2,s.beginPath(),s.moveTo(0,l/6*512),s.lineTo(1024,l/6*512),s.stroke();s.strokeStyle=r(.6),s.lineWidth=2,s.setLineDash([10,7]),s.beginPath();for(let l=0;l<=1024;l+=8){let c=256-Math.sin(l/1024*qe)*512*.13;l?s.lineTo(l,c):s.moveTo(l,c)}s.stroke(),s.setLineDash([]);let o=(l,c,h)=>{s.fillStyle=r(.85),s.beginPath();for(let f=0;f<8;f++){let d=f/8*qe,u=f%2?h*.38:h;s.lineTo(l+Math.cos(d)*u,c+Math.sin(d)*u)}s.closePath(),s.fill()};for(let l=0;l<46;l++){let c=i()*1024,h=50+i()*412,f=3+Math.floor(i()*4),d=[];for(let u=0;u<f;u++)d.push([c,h]),c+=(i()-.3)*70,h+=(i()-.5)*54;s.strokeStyle=r(.5),s.lineWidth=1.3,s.beginPath(),d.forEach(([u,m],x)=>x?s.lineTo(u,m):s.moveTo(u,m)),s.stroke(),d.forEach(([u,m])=>o(u,m,3+i()*4))}for(let l=0;l<260;l++)s.fillStyle=r(.3+i()*.5),s.beginPath(),s.arc(i()*1024,20+i()*472,.7+i()*1.3,0,qe),s.fill();let a=bi(n);return a.wrapS=qi,a.anisotropy=8,a}function tp(){let e=Ei(128),t=e.getContext("2d");t.translate(128/2,128/2);let n=t.createRadialGradient(0,0,0,0,0,60);n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.25,"rgba(255,255,255,0.5)"),n.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=n,t.beginPath();for(let s=0;s<8;s++){let r=s/8*Math.PI*2,o=s%2?9:62;t.lineTo(Math.cos(r)*o,Math.sin(r)*o)}return t.closePath(),t.fill(),t.beginPath(),t.arc(0,0,16,0,Math.PI*2),t.fill(),bi(e)}function hi(i,e=20,t=4){let n=(x,g,p,_,M)=>.5*(2*g+(-x+p)*M+(2*x-5*g+4*p-_)*M*M+(-x+3*g-3*p+_)*M*M*M),s=(x,g,p)=>{let _=i[tt(x,0,i.length-1)];return _[g]===void 0?p:_[g]},r=[];for(let x=0;x<i.length-1;x++)for(let g=0;g<t;g++){let p=g/t,_=(M,y)=>n(s(x-1,M,y),s(x,M,y),s(x+1,M,y),s(x+2,M,y),p);r.push({z:at(i[x].z,i[x+1].z,p),w:Math.max(.001,_("w",1)),h:Math.max(.001,_("h",1)),y:_("y",0),e:_("e",2.4),belly:_("belly",1)})}let o=i[i.length-1];r.push({z:o.z,w:Math.max(.001,o.w),h:Math.max(.001,o.h),y:o.y||0,e:o.e||2.4,belly:o.belly||1});let a=r.length,l=[],c=[],h=[];for(let x=0;x<a;x++){let g=r[x];for(let p=0;p<=e;p++){let _=-Math.PI/2+p/e*qe,M=Math.cos(_),y=Math.sin(_),S=2/g.e,E=g.w*Math.sign(M)*Math.pow(Math.abs(M),S),v=g.h*Math.sign(y)*Math.pow(Math.abs(y),S);y<0&&(v*=g.belly),l.push(E,g.y+v,g.z),c.push(x/(a-1),p/e)}}for(let x=0;x<a-1;x++)for(let g=0;g<e;g++){let p=x*(e+1)+g,_=p+1,M=p+e+1,y=M+1;h.push(p,_,M,_,y,M)}let f=new ct;f.setAttribute("position",new Ie(l,3)),f.setAttribute("uv",new Ie(c,2)),f.setIndex(h),f.computeVertexNormals();let d=Math.floor(a/2)*(e+1)+Math.floor(e/4),u=f.attributes.normal,m=f.attributes.position;if(u.getX(d)*m.getX(d)+u.getY(d)*(m.getY(d)-r[Math.floor(a/2)].y)<0){for(let x=0;x<h.length;x+=3){let g=h[x+1];h[x+1]=h[x+2],h[x+2]=g}f.setIndex(h),f.computeVertexNormals()}for(let x=0;x<a;x++){let g=x*(e+1),p=g+e,_=u.getX(g)+u.getX(p),M=u.getY(g)+u.getY(p),y=u.getZ(g)+u.getZ(p),S=Math.hypot(_,M,y)||1;u.setXYZ(g,_/S,M/S,y/S),u.setXYZ(p,_/S,M/S,y/S)}return f}function Vn(i,e=.14,t=.04){let n=new Hn;i.forEach(([r,o],a)=>a?n.lineTo(r,o):n.moveTo(r,o)),n.closePath();let s=new _i(n,{depth:e,bevelEnabled:!0,bevelThickness:t,bevelSize:t,bevelSegments:2,steps:1});return s.translate(0,0,-e/2),s.rotateX(Math.PI/2),s}var oa=class{constructor(e,t,n,s){this.n=e,this.width=t,this.color=n,this.pts=[],this.pos=new Float32Array(e*2*3),this.col=new Float32Array(e*2*3);let r=[];for(let a=0;a<e-1;a++){let l=a*2;r.push(l,l+1,l+2,l+1,l+3,l+2)}let o=new ct;o.setAttribute("position",new bt(this.pos,3)),o.setAttribute("color",new bt(this.col,3)),o.setIndex(r),this.mesh=new xt(o,new Ht({vertexColors:!0,blending:bn,depthWrite:!1,side:Nt,transparent:!0,fog:!1})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=5,s.add(this.mesh),this._d=new D,this._s=new D,this._c=new D}reset(){this.pts.length=0}push(e){this.pts.unshift(e.clone()),this.pts.length>this.n&&this.pts.pop()}update(e,t=1){let{pts:n,n:s,pos:r,col:o,color:a}=this,l=n.length;for(let c=0;c<s;c++){let h=Math.min(c,l-1);if(l<2){r.fill(0,c*6,c*6+6),o.fill(0,c*6,c*6+6);continue}let f=n[h],d=n[Math.max(h-1,0)],u=n[Math.min(h+1,l-1)];this._d.subVectors(u,d),this._c.subVectors(e,f),this._s.crossVectors(this._d,this._c).normalize().multiplyScalar(this.width*(.35+.65*(1-c/s))),r[c*6]=f.x+this._s.x,r[c*6+1]=f.y+this._s.y,r[c*6+2]=f.z+this._s.z,r[c*6+3]=f.x-this._s.x,r[c*6+4]=f.y-this._s.y,r[c*6+5]=f.z-this._s.z;let m=c>=l?0:Math.pow(1-c/s,2.2)*t;for(let x=0;x<2;x++)o[c*6+x*3]=a.r*m,o[c*6+x*3+1]=a.g*m,o[c*6+x*3+2]=a.b*m}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.attributes.color.needsUpdate=!0}};function vy(){let i=document.createElement("canvas");i.width=i.height=256;let e=i.getContext("2d"),t=ci(1907),n=(r,o,a,l,c)=>{e.save(),e.translate(r,o),e.rotate(a);let h=["#d8ddc0","#c7d0ad","#e1e0c0","#cdd7b7"][Math.floor(t()*4)],f=e.createLinearGradient(l*.2,-c,l*.55,c);f.addColorStop(0,"#939e84"),f.addColorStop(.43,h),f.addColorStop(1,"#a3b08f"),e.fillStyle=f,e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(l*.42,-c,l,0),e.quadraticCurveTo(l*.42,c*.8,0,0),e.fill(),e.clip(),e.strokeStyle="rgba(229,231,197,0.55)",e.lineWidth=.65,e.beginPath(),e.moveTo(0,0),e.lineTo(l*.91,0),e.stroke(),e.lineWidth=.4;for(let d=1;d<5;d++)for(let u of[-1,1]){let m=d/6;e.beginPath(),e.moveTo(l*m,0),e.lineTo(l*(m+.15),u*c*.68*Math.sin(m*Math.PI)),e.stroke()}e.restore()};for(let[r,o]of[[46,55],[126,23],[213,62],[215,140],[50,147]]){let c=r-128,h=o-230,f=Math.atan2(h,c);e.strokeStyle="rgba(100, 93, 62, 0.65)",e.lineWidth=1.7,e.beginPath(),e.moveTo(128,230),e.quadraticCurveTo(128+c*.65,230+h*.35,r,o),e.stroke();for(let d=1;d<=8;d++){let u=d/9,m=128+c*u+Math.sin(u*Math.PI)*c*.15,x=230+h*u;for(let g of[-1,1])n(m+(t()-.5)*6,x+(t()-.5)*6,f+g*(.65+t()*.45),17+t()*18,4.8+t()*5.8)}n(r,o,f,22,7)}let s=new si(i);return s.colorSpace=rn,s}function np(i,e,t,n){let s=ci(7319),r=i.Q.low,o=r?66:112,a=r?7:10,l=r?2:3,c=new Lt({color:16777215,roughness:.93,metalness:0,envMap:i.env,envMapIntensity:.08}),h=new Pt(new $n(.52,1,1,r?5:7),c,o*(a+2)),f=vy();f.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy());let d=new Lt({color:16777215,map:f,bumpMap:f,bumpScale:.008,roughness:.84,metalness:0,envMap:i.env,envMapIntensity:.1,alphaTest:.42,side:Nt});d.onBeforeCompile=C=>{C.uniforms.uWoodTime=i.uTime,C.uniforms.uWoodGust=i.uGust,C.vertexShader=C.vertexShader.replace("#include <common>",`#include <common>
uniform float uWoodTime; uniform float uWoodGust;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase = instanceMatrix[3].x * 0.67 + instanceMatrix[3].z * 0.43;
          transformed.x += sin(uWoodTime * 0.72 + phase) * uv.y * (0.024 + uWoodGust * 0.018);
          transformed.z += sin(uWoodTime * 0.51 + phase * 1.7) * uv.y * 0.017;
        #endif`)};let u=new Pt(new un(1,1,1,2),d,o*a*l),m=new je,x=new Wt,g=new hn,p=new D,_=new D,M=new D(0,1,0),y=new D,S=new D,E=new D,v=new ve,b=[4350792,5402181,6715723,4023888,7901274],L=0,P=0,R=(C,A,w,U)=>{y.subVectors(A,C),x.setFromUnitVectors(M,y.clone().normalize()),m.compose(p.copy(C).add(A).multiplyScalar(.5),x,_.set(w,y.length(),w)),h.setMatrixAt(L,m),h.setColorAt(L++,v.set(7102801).multiplyScalar(U))};for(let C=0;C<o;C++){let A,w;do A=at(-22,40,s()),w=at(-58,-15,s());while(n(A)<.62);let U=t(A,w),F=4.4+s()*5.2,O=F*(C%5===0?.25:.36+s()*.11),H=(s()-.5)*1,G=s()*qe,q=.15+F*.019;S.set(A,U-.1,w),E.set(A+H*.45,U+F*.47,w+.1),R(S,E,q,.8+s()*.3),S.copy(E),E.set(A+H,U+F*.91,w-.2),R(S,E,q*.62,.9);let J=b[C%b.length];for(let W=0;W<a;W++){let j=W/(a-1),X=G+W*2.39996,ce=O*Math.sin((.18+j*.72)*Math.PI)*(.75+s()*.3),ge=A+H+Math.cos(X)*ce,he=U+F*(.96-j*.39)+s()*.4,ue=w+Math.sin(X)*ce;S.set(A+H*.6,U+F*(.4+(1-j)*.22),w),E.set(ge,he-.3,ue),R(S,E,q*(.16+j*.18),.86);for(let Te=0;Te<l;Te++){let nt=O*(.85+s()*.55);x.setFromEuler(g.set((s()-.5)*1.3,X+Te*Math.PI/l,(s()-.5)*.8)),m.compose(p.set(ge+(s()-.5)*.45,he,ue+(s()-.5)*.45),x,_.set(nt,nt*(.8+s()*.35),nt)),u.setMatrixAt(P,m),u.setColorAt(P++,v.set(J).multiplyScalar(.65+s()*.27+(1-j)*.22))}}}h.count=L,u.count=P,h.frustumCulled=u.frustumCulled=!1,h.receiveShadow=u.receiveShadow=!0,e.add(h,u)}var Rc=`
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
}`,xu=(i,e,t)=>{let n=Fn.merge([Ue.fog,{uTime:{value:0},uTint:{value:new ve(...e)}}]);return $e(i,n.uTint,"value",new ve(...e),new ve(...t)),n.uTime=i.uTime,n};function sp(i,e,t){let n=ci(8126),s=i.Q.low,r=[[-9,2.3],[-1.2,3.4],[6.5,2]],o=[],a=(b,L,P,R,C)=>{let A=s?20:32,w=R<.5?5:2,U=[],F=[],O=[],H=[],G=[];for(let J=0;J<=A;J++)for(let W=0;W<=w;W++){let j=J/A,X=W/w,ce=1-j*.22+j*j*.34;U.push(b+P+(X-.5)*L*ce+Math.sin(j*12+C)*j*.12,(t+.35)*(1-j*j),-.04+6.44*j+Math.sin(j*15+X*4+C)*j*.1+(R<.5?-.04:.04)),F.push(X,j),O.push(R),H.push(C)}for(let J=0;J<A;J++)for(let W=0;W<w;W++){let j=J*(w+1)+W,X=j+1,ce=j+w+1,ge=ce+1;G.push(j,ce,X,X,ce,ge)}let q=new ct;q.setAttribute("position",new Ie(U,3)),q.setAttribute("uv",new Ie(F,2)),q.setAttribute("aStrength",new Ie(O,1)),q.setAttribute("aSeed",new Ie(H,1)),q.setIndex(G),o.push(q)};for(let[b,L]of r){a(b,L,0,.3,n()*30);let P=s?5:8;for(let R=0;R<P;R++)a(b,L/P*(.65+n()*.6),(R/(P-1)-.5)*L*.84,.7+n()*.3,n()*30);e.add($(yt(L+.9,.7,1.6,.2),i.mat.marble,b,t+.05,-.9))}let l=new Xt({transparent:!0,depthWrite:!1,side:Nt,fog:!0,uniforms:xu(i,[.86,1.02,1.03],[.32,.44,.65]),vertexShader:`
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
      }`}),f=r.map(([b,L])=>new un(L*4.5,L*4.2).rotateX(-Math.PI/2).translate(b,.075,6.5)),d=$(Bn(f),h);d.renderOrder=4,d.userData.keep=!0,e.add(d);let u=s?9:17,m=u*r.length,x=new un(1,1),g=new Float32Array(m),p=new Xt({transparent:!0,depthWrite:!1,fog:!0,uniforms:xu(i,[.84,.95,.96],[.2,.3,.48]),vertexShader:`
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
      }`}),_=new Pt(x,p,m),M=new je,y=new Wt,S=new D,E=new D,v=0;for(let[b,L]of r)for(let P=0;P<u;P++)g[v]=n(),M.compose(S.set(b+(n()-.5)*L*2,.25+n()*1,6.4+n()*1.6),y,E.set(L*(.7+n()*.8),1.1+n()*1.4,1)),_.setMatrixAt(v++,M);x.setAttribute("aPhase",new Yn(g,1)),_.renderOrder=5,_.frustumCulled=!1,_.layers.set(1),e.add(_)}var rp=(i,e,t,n,s,r,o=0,a=1)=>{t.makeRotationY(o),t.scale(new D(a,a,a)),t.setPosition(n,s,r),i.setMatrixAt(e,t)};function op(i){let e=i.mat,t=be.DAIS,n=Bt(t.x,0,t.z);for(let[l,c,h]of[[t.r+1.25,.18,.9],[t.r+.62,.37,.5],[t.r,t.y,.5]])n.add($(Et(l,l,h,96),e.marble,0,c-h/2,0));let s=(l,c,h)=>$(new et(l,c,8,128).rotateX(Math.PI/2),e.gold,0,h,0);n.add(s(t.r-.22,.028,t.y+.006),s(t.r-.42,.012,t.y+.004),s(2.3,.02,t.y+.005),s(t.r+.62-.12,.02,.376),s(t.r+1.25-.12,.02,.186));let r=new Hn;for(let l=0;l<16;l++){let c=l/16*qe,h=l%2?.34:l%4?1.35:2.2;r[l?"lineTo":"moveTo"](Math.cos(c)*h,Math.sin(c)*h)}r.closePath();let o=$(new To(r).rotateX(-Math.PI/2),e.goldSoft,0,t.y+.004,0);o.rotation.y=.2,n.add(o),kn(n,!1,!0),i.scene.add(Gt(n));let a=new dt;i.scene.add(a);for(let[l,c,h,f]of ea){let d=Bt(l,0,c,$(Et(h,h*1.04,f+.5,48),e.marble,0,f-(f+.5)/2,0),$(new et(h-.07,.014,6,64).rotateX(Math.PI/2),e.gold,0,f+.004,0));f>.5&&d.add($(Et(h+.12,h+.16,.16,48),e.marble,0,.06,0),$(new et(h+.01,.03,8,64).rotateX(Math.PI/2),e.gold,0,f-.09,0)),kn(d),a.add(d)}Gt(a)}function ap(i){let e=i.mat,t=be.ROTUNDA.r,n=be.ROTUNDA.bays,s=qe/n,r=s/2,o=new je,a=be.WALK.y,l=6,c=a+.42+l,h=c+.62,f=h+3.85,d=2.75,u=$(en([[be.WALK.r1,-.8],[be.WALK.r1,a-.06],[be.WALK.r1-.08,a],[be.WALK.r0+.08,a],[be.WALK.r0,a-.06],[be.WALK.r0,-.8]],144),e.marble);u.receiveShadow=!0,i.scene.add(u),i.scene.add($(new et(be.WALK.r0+.2,.025,6,180).rotateX(Math.PI/2),e.gold,0,a+.005,0));let m=Bn([en([[0,0],[.74,0],[.74,.14],[.62,.2],[.66,.3],[.55,.42],[0,.42]],28),en([[0,c-a],[.44,c-a],[.5,c-a+.1],[.46,c-a+.18],[.62,c-a+.4],[.74,c-a+.46],[.74,c-a+.62],[0,c-a+.62]],28)]),x=Et(.43,.5,l,28,!0);x.translate(0,.42+l/2,0);let g=Bn([new et(.52,.035,6,22).rotateX(Math.PI/2).translate(0,.46,0),new et(.455,.03,6,22).rotateX(Math.PI/2).translate(0,c-a-.02,0),new et(.75,.022,5,22).rotateX(Math.PI/2).translate(0,c-a+.54,0)]),p=new Pt(m,e.marble,n),_=new Pt(x,e.marbleFlute,n),M=new Pt(g,e.gold,n),y=2*t*Math.sin(r),S=t*Math.cos(r),E=new Hn;E.moveTo(-y/2,h),E.lineTo(-d,h),E.absarc(0,h,d,Math.PI,0,!0),E.lineTo(y/2,h),E.lineTo(y/2,f),E.lineTo(-y/2,f),E.closePath();let v=new _i(E,{depth:.9,bevelEnabled:!0,bevelThickness:.05,bevelSize:.05,bevelSegments:2,curveSegments:28});v.translate(0,0,-.45);let b=Bn([new et(d+.02,.05,6,28,Math.PI).translate(0,h,.5),new et(d+.02,.05,6,28,Math.PI).translate(0,h,-.5),new et(d+.36,.02,5,28,Math.PI).translate(0,h,-.5)]),L=Bn([yt(.42,.7,1.06,.06).translate(0,h+d+.26,0),new wo(.2).scale(1,1.5,.5).translate(0,h+d+.95,-.5)]),P=new Pt(v,e.marbleWall,n),R=new Pt(b,e.gold,n),C=new Pt(L,e.gold,n);for(let he=0;he<n;he++){let ue=(he+.5)*s;for(let nt of[p,_,M])rp(nt,he,o,Math.sin(ue)*t,a,Math.cos(ue)*t,ue);let Te=he*s;for(let nt of[P,R,C])rp(nt,he,o,Math.sin(Te)*S,0,Math.cos(Te)*S,Te)}for(let he of[p,_,M,P,R,C])he.castShadow=he===p||he===_||he===P||he===C,he.receiveShadow=!0,he.frustumCulled=!1,i.scene.add(he);let A=f;i.scene.add(kn($(en([[t+.72,A],[t+.72,A+.34],[t+.92,A+.44],[t+.92,A+.9],[t+1.2,A+1.04],[t+1.2,A+1.3],[t-1.2,A+1.3],[t-1.2,A+1.04],[t-.92,A+.9],[t-.92,A+.44],[t-.72,A+.34],[t-.72,A]],180),e.marbleCornice)));for(let[he,ue,Te]of[[t-.93,A+.67,.04],[t-1.21,A+1.17,.03],[t-.73,A+.06,.025]])i.scene.add($(new et(he,Te,6,220).rotateX(Math.PI/2),e.gold,0,ue,0));let w=A+1.3,U=4.4,F=w+10.6,O=he=>new D(U+(t-U)*Math.cos(he*Math.PI/2),w+(F-w)*Math.sin(he*Math.PI/2),0);class H extends Un{getPoint(ue,Te=new D){return Te.copy(O(ue))}}let G=new yi(new H,28,.1,5,!1),q=new Pt(G,e.marble,n*2);for(let he=0;he<n*2;he++)o.makeRotationY(-(he+.5)*s/2+Math.PI/2),q.setMatrixAt(he,o);q.frustumCulled=!1,q.receiveShadow=!0,i.scene.add(q);for(let he of[.26,.5,.72,.9]){let ue=O(he);i.scene.add(kn($(new et(ue.x,.07,6,160).rotateX(Math.PI/2),e.marble,0,ue.y,0),!1,!0))}i.scene.add($(new et(U,.2,10,96).rotateX(Math.PI/2),e.gold,0,F,0),$(new et(t-.1,.09,8,200).rotateX(Math.PI/2),e.gold,0,w+.05,0));let J=[];for(let he=0;he<=24;he++){let ue=O(he/24);J.push([ue.x,ue.y])}let W=$(en(J,96),e.glass);W.renderOrder=2,i.scene.add(W);let j=[],X=new dt;i.scene.add(X);for(let he=0;he<n;he+=2){let ue=he*s,Te=Math.sin(ue)*(be.WALK.r0+.55),nt=Math.cos(ue)*(be.WALK.r0+.55),Le=Bt(Te,a,nt,$(en([[0,0],[.24,0],[.2,.08],[.07,.2],[.05,1.5],[.1,1.62],[.04,1.7],[0,1.7]],14),e.gold),$(new It(.17,14,10),e.glass,0,1.92,0),$(new It(.075,10,8),e.glowWarm,0,1.92,0),$(en([[.2,1.72],[.05,2.18],[0,2.3]],12),e.gold)),Ke=Zt(i,16760944,1.5,3.2);Ke.position.y=1.92,Le.add(Ke),j.push(Ke),X.add(Le)}Gt(X);let ce={lamps:st.day.lamps};$e(i,ce,"lamps",st.day.lamps,st.night.lamps);let ge=he=>j.forEach((ue,Te)=>sn(ue,ce.lamps*(.85+.15*Math.sin(he*2.3+Te*1.7))));return i.updaters.push(ge),i.moodBindings.push(()=>ge(i.uTime.value)),ge(i.uTime.value),{capY:c,wallTop:f,domeY:w,eyeY:F,eyeR:U,spring:h,ra:d,curve:O}}function lp(i){let n=[],s=[],r=[],o=new ve,a=new ve(16185596),l=new ve(8160918),c=new ve(6258517),h=new ve(10135690);for(let u=0;u<=36;u++)for(let m=0;m<=280;m++){let x=m/280*qe,g=420+Math.pow(u/36,1.4)*2400,p=Math.sin(x)*g,_=Math.cos(x)*g,M=Ae(420,1900,g)*(.6+.4*Math.sin(x*3+1.2)*Math.sin(x*1.3))*Ae(2820,2300,g),y=.35+.65*Ae(0,.5,Math.abs(Math.sin((x-Math.PI)*.5-.02))),S=-3+Ae(420,560,g)*12+M*y*(30+300*Xf(p*.0011+3.1,_*.0011+7.7,5));n.push(p,S,_),o.copy(h).lerp(c,Ae(4,40,S)).lerp(l,Ae(40,110,S+gs(p*.01,_*.01,2)*40)).lerp(a,Ae(120,200,S+gs(p*.006,_*.006,2)*60)),s.push(o.r,o.g,o.b)}for(let u=0;u<36;u++)for(let m=0;m<280;m++){let x=u*281+m,g=x+1,p=x+280+1,_=p+1;r.push(x,p,g,g,p,_)}let f=new ct;f.setAttribute("position",new Ie(n,3)),f.setAttribute("color",new Ie(s,3)),f.setIndex(r),f.computeVertexNormals();let d=$(f,new us({vertexColors:!0}));d.frustumCulled=!1,i.scene.add(d)}function cp(i){let e=i.mat,t=be.FALLS,n=Bt(t.x,0,t.z),s=new je;n.rotation.y=-.5,i.scene.add(n);let r=15,o=-30,a=48,l=-64,c=8,h=64,f=58,d=[],u=[],m=A=>Ae(-27,-14,A)*Ae(45,30,A),x=(A,w)=>{let U=Ae(-14,-52,w)*(5+11*gs(A*.03+2,w*.03+5,3))*Ae(l,l+14,w),F=Ae(4.4,-1,w+(gs(A*.09,w*.09+3,3)-.5)*2.4+Math.sin(A*.21)*.7);return(r+U)*F*m(A)-.8*(1-F*m(A))};for(let A=0;A<=f;A++)for(let w=0;w<=h;w++){let U=at(o,a,w/h),F=at(l,c,A/f);d.push(U,x(U,F),F)}for(let A=0;A<f;A++)for(let w=0;w<h;w++){let U=A*(h+1)+w,F=U+1,O=U+h+1,H=O+1;u.push(U,O,F,F,O,H)}let g=new ct;g.setAttribute("position",new Ie(d,3)),g.setIndex(u),g.computeVertexNormals();let p=[],_=new ve,M=new ve(5527889),y=new ve(10656651),S=new ve(5139273),E=new ve(8032085),v=g.attributes.normal;for(let A=0;A<v.count;A++){let w=d[A*3],U=d[A*3+1],F=d[A*3+2],O=Ae(.55,.88,v.getY(A));_.copy(M).lerp(y,gs(w*.2,U*.35+F*.2,3)).lerp(S,Ae(.42,.62,gs(w*.16+4,U*.2+F*.16,3))*.32).lerp(_.clone().copy(S).lerp(E,gs(w*.07,F*.07,2)),O),p.push(_.r,_.g,_.b)}g.setAttribute("color",new Ie(p,3));let b=$(g,ip(i));b.userData.keep=!0,n.add(b),np(i,n,x,m),n.add($(yt(47,.6,13,.15),e.marble,8,r+.1,-7.6),$(yt(46,.2,.34,.08),e.marble,8,r+1.3,-1.5));let L=42,P=new Pt(en([[0,0],[.16,0],[.13,.12],[.07,.3],[.13,.62],[.07,.9],[.14,1],[0,1]],8),e.marble,L);for(let A=0;A<L;A++)s.makeTranslation(-14.6+A*(45.2/(L-1)),r+.3,-1.5),P.setMatrixAt(A,s);n.add(P);let R=Bt(20,r+.4,-8);for(let A=0;A<10;A++){let w=A/10*qe;R.add($(Et(.4,.46,6.4,12),e.marbleFlute,Math.cos(w)*4.6,3.2,Math.sin(w)*4.6))}R.add($(Et(5.4,5.6,.8,32),e.marble,0,6.8,0),$(new It(5,28,12,0,qe,0,Math.PI/2),e.marble,0,7.2,0),$(new It(.55,12,10),e.gold,0,12.5,0),$(new et(5.5,.07,6,48).rotateX(Math.PI/2),e.gold,0,7.22,0),$(Et(5.9,5.9,.4,32),e.marble,0,-.1,0));let C=Zt(i,16760944,9,.3);C.position.set(0,3.4,0),R.add(C),$e(i,C.material,"color",Jt(16760944,.3),Jt(16760944,2.2)),n.add(R),sp(i,n,r),Gt(n)}function hp(i){let e=i.mat,t=be.DOCK,n=Bt(t.x,t.y,t.z);i.scene.add(n),n.add($(Et(15,14.2,1.4,48),e.marble,0,-.7,0),$(new et(11.5,.2,6,64).rotateX(Math.PI/2),e.gold,0,.06,0),$(new et(5.2,.14,6,64).rotateX(Math.PI/2),e.gold,0,.06,0));for(let u=0;u<6;u++){let m=u*qe/6+.4;n.add($(Et(.8,1,8,12),e.marble,Math.cos(m)*11,-5,Math.sin(m)*11))}let s=Bt(-17,0,5,$(Et(1.3,1.8,11,16),e.marble,0,4.4,0),$(new It(2.1,20,10,0,qe,0,Math.PI/2),e.gold,0,9.9,0),$(yt(9,.8,2.4,.2),e.marble,4.5,-.6,0));n.add(s),Gt(n);let r=Zt(i,16760944,4,4);r.position.set(-17,12.6,5),n.add(r);let o=24,a=new Pt(new It(.26,8,6),new Ht,o),l=new je,c=new ve;for(let u=0;u<o;u++){let m=u/o*qe;l.makeTranslation(Math.cos(m)*14.2,.2,Math.sin(m)*14.2),a.setMatrixAt(u,l),a.setColorAt(u,c.set(0))}n.add(a);let h=[0,1].map(()=>{let u=Zt(i,16773336,14,0);return u.userData.base=Jt(16773336,1.2),i.scene.add(u),u}),f=Jt(16767392,2.4),d=Jt(16756800,5);i.pad={activity:0,wash:h,spots:[new D(t.x+5.2,t.y+.1,t.z-2.5),new D(t.x-5,t.y+.1,t.z+3.2)]},i.updaters.push(u=>{let m=i.pad.activity;for(let x=0;x<o;x++){let g=(x/o*3-u*at(.35,1.6,m))%1,p=Math.pow((g+1)%1,5);c.copy(f).lerp(d,m).multiplyScalar(.12+p),a.setColorAt(x,c)}a.instanceColor.needsUpdate=!0,sn(r,.2+Math.pow(Math.max(0,Math.sin(u*2.2)),12)*1.2)})}var Cc=class{constructor(e){this.group=new dt,this.group.name="Engraving laser",this.group.visible=!1,e.scene.add(this.group);let t=new Ht({color:Jt(16774111,7),depthWrite:!1,fog:!1}),n=new Ht({color:Jt(16750635,3),transparent:!0,opacity:.6,blending:bn,depthWrite:!1,fog:!1});this.core=new xt(new $n(.009,.009,1,8),t),this.halo=new xt(new $n(.026,.038,1,12,1,!0),n),this.hotspot=new xt(new It(.019,12,8),t),this.glow=Zt(e,16751666,.38,4.5),this.flare=new Is(new os({map:e.tex.star,color:Jt(16773066,4),transparent:!0,blending:bn,depthWrite:!1,fog:!1})),this.group.add(this.halo,this.core,this.hotspot,this.glow,this.flare),this.group.traverse(s=>{s.layers.set(1),s.frustumCulled=!1,s.renderOrder=6}),this.axis=new D,this.offset=new D,this.normal=new D,this.contact=new D,this.up=new D(0,1,0),this.active=!1,this.length=0}update(e,t,n,s,r,o){if(this.active=this.group.visible=!1,this.length=0,r<=.06)return;this.axis.set(1,0,0).transformDirection(t.matrixWorld),this.offset.subVectors(e,n);let a=this.offset.dot(this.axis),l=a*a-this.offset.lengthSq()+s*s;if(l<0)return;let c=-a-Math.sqrt(l);if(c<.006||c>.55)return;this.active=this.group.visible=!0,this.length=c,this.contact.copy(e).addScaledVector(this.axis,c),this.normal.subVectors(this.contact,n).normalize();let h=(.68+r*.62)*(.94+.06*Math.sin(o*34));for(let f of[this.core,this.halo])f.position.copy(e).addScaledVector(this.axis,c*.5),f.quaternion.setFromUnitVectors(this.up,this.axis),f.scale.set(1,c,1);this.halo.material.opacity=.48+r*.18,this.hotspot.position.copy(this.contact).addScaledVector(this.normal,.012),this.hotspot.scale.setScalar(.85+r*.35),this.glow.position.copy(this.hotspot.position),sn(this.glow,h),this.glow.scale.setScalar(.3+r*.16),this.flare.position.copy(this.hotspot.position),this.flare.scale.setScalar(.13+r*.06),this.flare.material.opacity=Math.min(h,1)}};var Pc=(i,e,t=36)=>Et(i,i,e,t).rotateX(Math.PI/2);function yy(i){return en([[i,0],[i*.98,.01],[i*.94,.015],[i*.8,.015],[i*.76,.04],[i*.72,.045],[i*.56,.045],[i*.52,.025],[i*.48,.02],[i*.25,.02],[i*.21,.045],[i*.18,.05],[0,.05]],48).rotateX(Math.PI/2)}var vu=class{constructor(e){let t=e.mat;this.a=2.55,this.b=2.2,this.tool=.95,this.hs=1.95;let n=this.root=new dt;n.add($(en([[0,0],[1.3,0],[1.3,.15],[1.14,.2],[1.14,.38],[.97,.44],[.97,.62],[.8,.7],[0,.7]],56),t.shell));for(let[h,f]of[[1.31,.075],[1.15,.29],[.98,.53]])n.add($(new et(h,.022,8,72).rotateX(Math.PI/2),t.gold,0,f,0));let s=this.turret=new dt;n.add(s),s.add($(Et(.6,.7,.72,36),t.shell,0,1.06,0),$(new et(.71,.03,8,48).rotateX(Math.PI/2),t.gold,0,.72,0),$(yt(.86,1,1.02,.2),t.shell,0,1.62,0));let r=(h,f,d)=>{h.add($(Pc(f,d),t.shell),$(Pc(f*1.02,d*.14),t.seam));for(let u of[-1,1]){let m=$(yy(f*.86),t.gold,0,0,u*d/2);m.scale.z=u,h.add(m),h.add($(Pc(f*.16,.06,20),t.seam,0,0,u*(d/2+.05)),$(new et(f*.19,f*.012,6,40),t.gold,0,0,u*(d/2+.052)));for(let x=0;x<6;x++){let g=x/6*qe+Math.PI/6,p=Math.cos(g)*f*.55,_=Math.sin(g)*f*.55;h.add($(Pc(f*.038,.012,12),t.seam,p,_,u*(d/2+.048)));let M=$(yt(f*.043,f*.008,.005,.002),t.gold,p,_,u*(d/2+.056));M.rotation.z=g,h.add(M)}}},o=(h,f,d,u,m)=>{let x=yt(f+.3,d,m,.16),g=x.attributes.position;for(let p=0;p<g.count;p++){let _=tt((g.getX(p)+(f+.3)/2)/(f+.3));g.setY(p,g.getY(p)*at(1,u/d,_)),g.setZ(p,g.getZ(p)*at(1,.86,_))}x.computeVertexNormals(),h.add($(x,t.shell,f/2,0,0));for(let p of[-1,1])h.add($(yt(f*.52,u*.2,.03,.01),t.gold,f*.5,0,p*(m*.465)),$(yt(f*.34,u*.07,.035,.01),t.seam,f*.5,0,p*(m*.47)));h.add($(yt(f*.6,.03,m*.34,.01),t.gold,f*.5,at(d,u,.5)/2+.002,0))},a=this.shoulder=Bt(0,this.hs,0);s.add(a),r(a,.66,1.18),o(a,this.a,.62,.5,.6);let l=this.elbow=Bt(this.a,0,0);a.add(l),r(l,.52,.98),o(l,this.b,.46,.34,.5),l.add($(new et(.26,.03,8,32).rotateY(Math.PI/2),t.gold,this.b*.62,0,0));let c=this.wrist=Bt(this.b,0,0);l.add(c),r(c,.3,.6),c.add($(Et(.11,.13,.36,24).rotateZ(-Math.PI/2),t.shell,.34,0,0),$(Et(.135,.135,.05,24).rotateZ(-Math.PI/2),t.gold,.5,0,0),$(Et(.086,.105,.16,24).rotateZ(-Math.PI/2),t.seam,.55,0,0),$(new hs(.055,.36,24).rotateZ(-Math.PI/2),t.gold,.77,0,0),$(new hs(.016,.1,16).rotateZ(-Math.PI/2),t.shell,.9,0,0));for(let h of[.54,.575,.61])c.add($(new et(.105-(h-.47)*.12,.006,6,24).rotateY(Math.PI/2),t.gold,h,0,0));this.tip=Zt(e,16768145,.22,2.5),this.tip.position.set(this.tool,0,0),c.add(this.tip),kn(n);for(let h of[s,a,l,c])h.userData.moving=!0;for(let h of[n,s,a,l,c])Gt(h);this.sYaw=new wt(0,26,.72),this.sR=new wt(3,38,.7),this.sY=new wt(3,38,.66),this.sT=new wt(0,30,.7)}reach(e,t,n,s=!1){let r=this.root.position,o=e.x-r.x,a=e.z-r.z,l=Math.hypot(o,a)||1,c=o/l,h=a/l,f=t.x*c+t.z*h,d=Math.hypot(f,t.y)||1,u=l-f/d*this.tool,m=e.y-r.y-t.y/d*this.tool,x=Math.atan2(-h,c),g=Math.atan2(t.y/d,f/d);s&&(this.sYaw.x=x,this.sR.x=u,this.sY.x=m,this.sT.x=g,this.sYaw.v=this.sR.v=this.sY.v=this.sT.v=0),x=this.sYaw.step(x,n);let p=this.sR.step(u,n),_=this.sY.step(m,n)-this.hs;g=this.sT.step(g,n);let{a:M,b:y}=this,S=tt(Math.hypot(p,_),Math.abs(M-y)+.25,M+y-.05),E=Math.atan2(_,p),v=Math.acos(tt((M*M+S*S-y*y)/(2*M*S),-1,1)),b=Math.acos(tt((M*M+y*y-S*S)/(2*M*y),-1,1)),L=E+v,P=L-(Math.PI-b);this.turret.rotation.y=x,this.shoulder.rotation.z=L,this.elbow.rotation.z=P-L,this.wrist.rotation.z=g-P}},_u=class{constructor(e,t=90){this.n=t,this.p=new Float32Array(t*3),this.v=new Float32Array(t*3),this.life=new Float32Array(t),this.c=new Float32Array(t*3),this.i=0,this.rand=e.rand;let n=new ct;n.setAttribute("position",new bt(this.p,3)),n.setAttribute("color",new bt(this.c,3)),this.points=new cs(n,new ls({size:.095,map:e.tex.star,vertexColors:!0,blending:bn,depthWrite:!1,transparent:!0,fog:!1})),this.points.frustumCulled=!1,this.points.renderOrder=6,e.scene.add(this.points)}emit(e,t=1){for(let n=0;n<t;n++){let s=this.i=(this.i+1)%this.n,r=this.rand()*qe,o=.15+this.rand()*.55;this.p[s*3]=e.x,this.p[s*3+1]=e.y,this.p[s*3+2]=e.z,this.v[s*3]=Math.cos(r)*o,this.v[s*3+1]=.2+this.rand()*.7,this.v[s*3+2]=Math.sin(r)*o,this.life[s]=1.2+this.rand()*1.4}}update(e,t=0){let{p:n,v:s,life:r,c:o}=this;for(let a=0;a<this.n;a++){if(r[a]<=0){o[a*3]=o[a*3+1]=o[a*3+2]=0;continue}r[a]-=e,s[a*3+1]-=1.5*e,s[a*3]+=(t*.6-s[a*3])*e*.8,n[a*3]+=s[a*3]*e,n[a*3+1]+=s[a*3+1]*e,n[a*3+2]+=s[a*3+2]*e;let l=tt(r[a]);o[a*3]=2.6*l,o[a*3+1]=1.9*l,o[a*3+2]=.8*l}this.points.geometry.attributes.position.needsUpdate=!0,this.points.geometry.attributes.color.needsUpdate=!0}},Ic=(i,e=.09,t=.022,n=96)=>{let s=Math.min(t*.35,e*.1),r=i-t,o=i+t,a=-e/2,l=e/2;return en([[r+s,a],[o-s,a],[o,a+s],[o,l-s],[o-s,l],[r+s,l],[r,l-s],[r,a+s],[r+s,a]],n).rotateX(Math.PI/2)};function up(i,e=.5,t=!0){let n=i.mat,s=new dt,r=Bt(0,t?e*2.5:0,0),o=[];if(t&&s.add($(en([[0,0],[e*.62,0],[e*.56,e*.1],[e*.2,e*.26],[e*.1,e*.7],[e*.2,e*.82],[e*.08,e*.95],[e*.07,e*1.36],[e*.26,e*1.5],[0,e*1.5]],24),n.gold)),s.add(r),r.add($(Ic(e*1,e*.1,e*.02),n.gold),$(Ic(e*1,e*.1,e*.02).rotateX(Math.PI/2),n.gold)),e>=1){let a=new dt;for(let l=0;l<48;l++){let c=l/48*qe,h=e*(l%4===0?.048:.022),f=e*1.012-h/2,d=$(new Zn(e*(l%4===0?.009:.005),h,e*.003),n.seam,Math.cos(c)*f,Math.sin(c)*f,e*.052);d.rotation.z=c-Math.PI/2,a.add(d)}r.add(a)}for(let[a,l,c]of[[.86,.41,.5],[.72,1.1,-.8],[.58,.2,1.3]]){let h=new dt,f=$(Ic(e*a,e*.08,e*.018),n.gold);f.rotation.x=Math.PI/2-l,h.add(f),h.add($(new It(e*.055,10,8),n.gold,e*a,0,0)),h.userData.moving=!0,r.add(h),o.push({piv:h,sp:c,tilt:l})}return r.add($(new It(e*.2,16,12),n.gold),$(Et(e*.012,e*.012,e*2.06,6),n.gold)),kn(s,!1,!0),r.userData.moving=!0,Gt(s),Gt(r),o.forEach(a=>Gt(a.piv)),{g:s,head:r,rings:o}}function dp(i){let e=i.mat,t=be.DAIS,n=be.GLOBE,s=be.CROWN,r=(Ne,ke,At)=>new D(Ne,ke,At),o=Bt(n.x,t.y,n.z);o.add($(en([[0,0],[.86,0],[.86,.1],[.74,.16],[.7,.3],[.4,.46],[.3,.72],[.42,.9],[.3,1.06],[.36,1.2],[.56,1.3],[.62,1.42],[.5,1.5],[0,1.5]],44),e.marble));for(let[Ne,ke]of[[.87,.05],[.31,.72],[.63,1.42]])o.add($(new et(Ne,.02,8,48).rotateX(Math.PI/2),e.gold,0,ke,0));kn(o),i.scene.add(Gt(o));let a=Bt(n.x,n.y,n.z);i.scene.add(a);let l=$(new It(n.r,72,48),new Lt({color:16777215,map:ep(i.rand),roughness:.44,roughnessMap:e.marble.roughnessMap,metalness:0,envMap:i.env,envMapIntensity:.42*i.mood.env}));$e(i,l.material,"envMapIntensity",.42*st.day.env,.42*st.night.env),l.castShadow=l.receiveShadow=!0,a.add(l);let c=Bt(n.x,n.y,n.z,$(Ic(n.r*1.36,.16,.02,160).rotateX(Math.PI/2),e.gold),$(new et(n.r*1.36,.035,8,160).rotateX(Math.PI/2),e.gold,0,.09,0),$(new et(n.r*1.36,.035,8,160).rotateX(Math.PI/2),e.gold,0,-.09,0)),h=new Wt().setFromUnitVectors(new D(0,1,0),new D(-.258,.927,.273).normalize()),f=new Wt,d=new hn;c.quaternion.copy(h),kn(c),i.scene.add(Gt(c));let u=56,m=48,x=Ne=>new Ht({map:Ne,color:16777215,depthWrite:!1,transparent:!0,fog:!1,side:Nt}),g=new un(1,1,12,1).translate(.5,0,0);for(let Ne=0;Ne<g.attributes.position.count;Ne++){let ke=g.attributes.position.getX(Ne);g.attributes.position.setZ(Ne,4*ke*(1-ke))}g.computeVertexNormals();let p=new Pt(new un(1,1),x(i.tex.star),u),_=new Pt(g,x(null),m),M=[],y=[],S=new je,E=new Wt,v=new D,b=r(0,0,1),L=new ve,P=new ve(13143852),R=Jt(16764784,3.6),C=new ve(16052714),A={inlay:P,fresh:R,light:0,flare:.8};$e(i,A,"inlay",13143852,15777888),$e(i,A,"fresh",Jt(16764784,3.6),Jt(16764784,2.8));for(let Ne=0;Ne<u;Ne++)p.setMatrixAt(Ne,S.makeScale(0,0,0)),p.setColorAt(Ne,L.set(0)),M.push({t:-1e3,gone:!0});for(let Ne=0;Ne<m;Ne++)_.setMatrixAt(Ne,S.makeScale(0,0,0)),_.setColorAt(Ne,L.set(0)),y.push({t:-1e3,gone:!0});p.frustumCulled=_.frustumCulled=!1,p.renderOrder=_.renderOrder=5,a.add(p,_);let w=0,U=0,F=new je().makeScale(0,0,0),O=(Ne,ke,At)=>{M[Ne].gone=!1,E.setFromUnitVectors(b,v.copy(ke).normalize()),S.compose(v.copy(ke).multiplyScalar(1.012),E,r(At,At,At)),p.setMatrixAt(Ne,S),p.instanceMatrix.needsUpdate=!0},H=new je,G=r(),q=r(),J=r(),W=(Ne,ke,At,pn)=>{y[Ne].gone=!1,J.copy(ke).add(At).normalize(),G.subVectors(At,ke);let _n=G.length()*pn*1.01;G.normalize(),q.crossVectors(J,G).normalize();let mn=(ke.length()+At.length())*.505,Wn=mn-Math.sqrt(Math.max(0,mn*mn-_n*_n*.25));J.multiplyScalar(Math.max(Wn,1e-6)),H.makeBasis(G.clone().multiplyScalar(Math.max(_n,1e-4)),q.clone().multiplyScalar(.02),J),H.setPosition(ke.x*1.01,ke.y*1.01,ke.z*1.01),_.setMatrixAt(Ne,H),_.instanceMatrix.needsUpdate=!0},j=new vu(i);j.root.position.set(be.ARM.x,t.y,be.ARM.z),i.scene.add(j.root);let X=new _u(i),ce=new Cc(i);i.engravingLaser=ce;let ge=Bt(s.x,s.y,s.z);i.scene.add(ge);let he=up(i,s.r,!1);ge.add(he.g);let ue=$(new It(s.r*.2,24,16),new Ht({color:Jt(16770736,2.2)}));ue.userData.keep=!0,ge.add(ue),$e(i,ue.material,"color",Jt(16770736,2.2),Jt(16770736,1.5));let Te=Zt(i,16767392,s.r*3,.6);ge.add(Te),$e(i,Te.userData,"base",Jt(16767392,.6),Jt(16767392,.26)),$e(i,Te,"scale",[s.r*3,s.r*3,s.r*3],[s.r*1.5,s.r*1.5,s.r*1.5]);let nt=i.dome.eyeY,Le=nt-(s.y+s.r),Ke=Math.sqrt(Math.max(1,i.dome.eyeR**2-s.z**2));i.scene.add($(Et(.07,.07,Ke*2,8).rotateZ(Math.PI/2),e.gold,0,nt,s.z)),ge.add($(Et(.022,.022,Le,6),e.gold,0,s.r+Le/2,0),$(en([[0,s.r-.02],[.16,s.r+.06],[.06,s.r+.26],[.1,s.r+.34],[0,s.r+.5]],16),e.gold)),$e(i,A,"light",0,20),$e(i,A,"flare",.8,.3);let Ze=new Kn(16766624,A.light,30,1.8);Ze.position.copy(ge.position),i.scene.add(Ze),Gt(ge),i.rings={pos:ge.position.clone(),pulse:0};let le=0,we=Ne=>{for(let ke=0;ke<u;ke++){let At=Ne-M[ke].t;p.setColorAt(ke,L.copy(P).lerp(R,Math.exp(-Math.max(At,0)*1.6)).lerp(C,Ae(70,84,At)))}for(let ke=0;ke<m;ke++){let At=Ne-y[ke].t;_.setColorAt(ke,L.copy(P).lerp(R,.7*Math.exp(-Math.max(At,0)*1.6)).lerp(C,Ae(70,84,At)))}p.instanceColor.needsUpdate=_.instanceColor.needsUpdate=!0},Ee=Ne=>{let ke=.9+.1*Math.sin(Ne*1.3)+le*A.flare;sn(Te,ke),Ze.intensity=A.light*ke},Re=()=>{we(i.uTime.value),Ee(i.uTime.value)};i.moodBindings.push(Re),Re();let Me=[],Qe=(Ne,ke,At,pn=t.y,_n=0)=>{let mn=up(i,At);return mn.g.position.set(Ne,pn,ke),mn.g.rotation.y=_n,i.scene.add(mn.g),Me.push(mn),mn};Qe(-3.9,-1.9,.42,t.y,.4),Qe(3.75,-2.4,.36,t.y,1.1),Qe(-.7,-3.75,.5,t.y,2),Qe(.6,8.3,.3,.2,.7);for(let Ne of[7,8,10,11]){let ke=Ne*qe/be.ROTUNDA.bays,At=be.WALK.r0+.95;Qe(Math.sin(ke)*At,Math.cos(ke)*At,.62,be.WALK.y,ke)}let Be=[[[-.26,.2],[-.08,.3],[.1,.16],[.3,.26],[.22,-.02],[.02,-.12],[-.2,-.04]],[[-.3,-.1],[-.12,.08],[.04,.02],[.2,.2],[.34,.1]],[[0,.32],[-.2,.08],[0,-.16],[.2,.08],[0,.32]],[[-.32,.14],[-.16,-.06],[.02,.12],[.18,-.08],[.34,.12]],[[-.22,.28],[-.24,0],[-.02,-.14],[.2,-.02],[.24,.26],[0,.1]]],Je=r(-.62,.42,.66).normalize(),it=r(0,1,0),mt=r().crossVectors(it,Je).normalize(),z=r().crossVectors(Je,mt),Mt=r(n.x,n.y,n.z),rt=r(n.x-2.15,n.y+1.25,n.z+1.05),_t=r(.75,-.55,-.35).normalize(),Se=(Ne,ke,At)=>(At.copy(Je).addScaledVector(mt,Ne[0]).addScaledVector(z,Ne[1]).normalize(),At.multiplyScalar(n.r+ke)),ut=r(),re=r(),pe=r(),N=r(),T=r(),Z=new Wt,de=(Ne,ke)=>ke.copy(Ne).applyQuaternion(Z.copy(a.quaternion).invert()),oe=1.5,V=.5,se=1.15,Y=1.4,K=2.6,fe=.12,B=0,ie=0,ee=0,xe=0,_e=-1,ye=!0,ze=[],Xe=r(),me=null,Fe=new wt(0,9,.8),He=new wt(0,30,.5),Ce=new wt(0,18,.2),Tt=new wt(0,18,.2);i.updaters.push((Ne,ke)=>{let At=Be[B%Be.length],pn=At.length,_n=oe+pn*V+(pn-1)*se,mn=_n+Y+K,Wn=Ne-ie,zn=0,Bi=null;if(Wn<oe){let Dt=li(Wn/oe);Se(At[0],at(.5,.16+fe,Dt),pe),ut.copy(rt).sub(Mt).lerp(pe,Dt).add(Mt),re.copy(_t).lerp(v.copy(pe).normalize().negate(),Dt).normalize()}else if(Wn<_n){let Dt=Wn-oe,Pn=V+se,tn=Math.min(pn-1,Math.floor(Dt/Pn)),Ms=Dt-tn*Pn;if(Ms<V||tn===pn-1){let Ss=Math.sin(tt(Ms/V)*Math.PI);if(zn=Ss,Se(At[tn],fe+at(.16,0,Ss),pe),Ms>V*.5&&_e<tn){_e=tn;let ji=w++%u;me={id:ji,point:tn,size:.17+tn%3*.04},M[ji].t=Ne,He.v+=6,Ce.v+=(i.rand()-.5)*.5,Tt.v+=(i.rand()-.5)*.5}}else{let Ss=li((Ms-V)/se);zn=.55,pe.copy(Se(At[tn],0,pe)).lerp(Se(At[tn+1],0,N),Ss).normalize().multiplyScalar(n.r+.01);let ji=(U+tn)%m;Bi={id:ji,point:tn},y[ji].t=Ne,pe.addScaledVector(v.copy(pe).normalize(),fe)}ut.copy(pe).add(Mt),re.copy(pe).normalize().negate()}else if(Wn<_n+Y){let Dt=li((Wn-_n)/Y);Se(At[pn-1],at(fe,.5,Dt),pe),ut.copy(pe).lerp(v.copy(rt).sub(Mt),Dt).add(Mt),re.copy(pe).normalize().negate().lerp(_t,Dt).normalize()}else ut.copy(rt),re.copy(_t),Wn>=mn?(ie=Ne,B++,U+=pn-1,_e=-1,xe=ee,ze.length=0,me=null):ee=xe+li((Wn-_n-Y)/K)*.95;a.rotation.y=Fe.step(ee,ke),j.reach(ut,re,ke,ye),ye=!1,j.root.updateMatrixWorld(!0),j.tip.getWorldPosition(T);let ga=He.step(zn,ke);if(sn(j.tip,.12+ga*.45+(zn>0?.08*Math.abs(ht(Ne*30,3)):0)),ce.update(T,j.wrist,Mt,n.r,zn,Ne),ce.active){if(de(Xe.copy(ce.contact).sub(Mt),Xe),me){let{id:Dt,point:Pn,size:tn}=me;ze[Pn]=Xe.clone(),O(Dt,Xe,tn),Pn>0&&ze[Pn-1]&&W((U+Pn-1)%m,ze[Pn-1],Xe,1),me=null}Bi&&ze[Bi.point]&&W(Bi.id,ze[Bi.point],Xe,1)}zn>.3&&i.frame++%2===0&&X.emit(ce.active?ce.contact:T,1),X.update(ke,.6+i.uGust.value),we(Ne);for(let Dt=0;Dt<u;Dt++)!M[Dt].gone&&Ne-M[Dt].t>85&&(M[Dt].gone=!0,p.setMatrixAt(Dt,F),p.instanceMatrix.needsUpdate=!0);for(let Dt=0;Dt<m;Dt++)!y[Dt].gone&&Ne-y[Dt].t>85&&(y[Dt].gone=!0,_.setMatrixAt(Dt,F),_.instanceMatrix.needsUpdate=!0);c.quaternion.copy(h).multiply(f.setFromEuler(d.set(Ce.step(0,ke),0,Tt.step(0,ke)))),i.rings.pulse=Math.max(0,i.rings.pulse-ke*.4);let Xs=i.rings.pulse,qs=1+Xs*5;he.rings.forEach((Dt,Pn)=>{Dt.piv.rotation.y+=ke*Dt.sp*.22*qs,Dt.piv.rotation.x=Math.sin(Ne*.11+Pn)*.08}),he.head.rotation.y=Ne*.03,ge.position.y=s.y+Math.sin(Ne*.5)*.05,ge.rotation.z=Math.sin(Ne*.37)*.015,le=Xs,Ee(Ne),ue.scale.setScalar(1+.04*Math.sin(Ne*1.3)+Xs*.12),Me.forEach((Dt,Pn)=>Dt.rings.forEach((tn,Ms)=>{tn.piv.rotation.y+=ke*tn.sp*(.3+Pn*.05)}))})}function fp(i){if(i.botanicalTextures)return i.botanicalTextures;let e=document.createElement("canvas"),t=document.createElement("canvas");e.width=t.width=512,e.height=t.height=256;let n=e.getContext("2d"),s=t.getContext("2d");s.fillStyle="#808080",s.fillRect(0,0,512,256);let r=(l,c,h,f,d)=>{for(let[u,m]of[[n,!1],[s,!0]]){u.save(),u.translate(l,c),u.rotate(h);let x=u.createLinearGradient(0,-d,f*.65,d);x.addColorStop(0,m?"#727272":"#b9c0a5"),x.addColorStop(.42,m?"#b0b0b0":"#e5e8cf"),x.addColorStop(1,m?"#858585":"#c0c9aa"),u.fillStyle=x,u.beginPath(),u.moveTo(0,0),u.bezierCurveTo(f*.26,-d,f*.74,-d*.75,f,0),u.bezierCurveTo(f*.68,d*.72,f*.22,d*.85,0,0),u.fill(),u.clip(),u.strokeStyle=m?"#cacaca":"rgba(221,225,198,0.68)",u.lineWidth=m?2.2:1.3,u.beginPath(),u.moveTo(0,0),u.quadraticCurveTo(f*.45,-1.8,f*.94,0),u.stroke(),u.lineWidth=.8;for(let g=1;g<6;g++)for(let p of[-1,1]){let _=g/7;u.beginPath(),u.moveTo(_*f,-1),u.quadraticCurveTo((_+.08)*f,p*d*.3,(_+.16)*f,p*d*.75*Math.sin(_*Math.PI)),u.stroke()}u.restore()}};n.strokeStyle="#a6af86",n.lineWidth=4,n.beginPath(),n.moveTo(128,247),n.quadraticCurveTo(118,134,130,28),n.stroke(),r(126,218,-2.58,132,79),r(128,205,-.65,140,78),r(128,183,-Math.PI/2,169,94);for(let[l,c,h,f]of[[382,65,-.12,2],[355,137,.3,1.65],[409,151,-.35,1.5],[386,204,-.18,1.1]])for(let[d,u]of[[n,!1],[s,!0]]){d.save(),d.translate(l,c),d.rotate(h),d.scale(f,f);let m=d.createRadialGradient(-9,-7,4,0,5,39);m.addColorStop(0,u?"#b9b9b9":"#f4eeeb"),m.addColorStop(1,u?"#777777":"#c4bacd"),d.fillStyle=m,d.beginPath(),d.moveTo(0,-27),d.bezierCurveTo(-37,-17,-29,28,0,40),d.bezierCurveTo(31,25,33,-15,0,-27),d.fill(),d.restore()}let o=new si(e),a=new si(t);return o.colorSpace=rn,a.colorSpace=jn,o.anisotropy=a.anisotropy=Math.min(8,i.renderer.capabilities.getMaxAnisotropy()),i.botanicalTextures={map:o,bump:a},i.botanicalTextures}function Dc(i,e,{bend:t=.3,glow:n=1,nightGlow:s=n,root:r=1,upNormal:o=!1,self:a=0,nightSelf:l=a,moodColors:c=!1}={}){let h={value:n},f={value:a};return $e(e,h,"value",n,s),$e(e,f,"value",a,l),i.onBeforeCompile=d=>{d.uniforms.uTime=e.uTime,d.uniforms.uGust=e.uGust,d.uniforms.uPush=e.uPush,d.uniforms.uPlantGlow=h,d.uniforms.uPlantFill=f,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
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
        vH = aH; vWp = (modelMatrix * vec4(plantPosition, 1.0)).xyz;`),d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
varying float vH; varying vec3 vWp; uniform float uPlantGlow; uniform float uPlantFill;`).replace("#include <color_fragment>",`#include <color_fragment>
 diffuseColor.rgb *= mix( ${r.toFixed(2)}, 1.0, smoothstep( 0.0, 0.85, vH ) );`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 wV = normalize( cameraPosition - vWp );
        float back = pow( max( dot( -wV, SUN ), 0.0 ), 2.5 );
        float leafBack = max(dot(-normal, normalize(mat3(viewMatrix) * SUN)), 0.0);
        totalEmissiveRadiance += diffuseColor.rgb * fogTint( SUN ) * back * leafBack * uPlantGlow + diffuseColor.rgb * uPlantFill;`),c&&(d.uniforms.uNight=e.uNight,d.vertexShader=d.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aNightColor; uniform float uNight;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb = mix(vColor.rgb, aNightColor, uNight);`)),o&&(d.fragmentShader=d.fragmentShader.replace("#include <normal_fragment_begin>","float faceDirection = 1.0; vec3 normal = normalize( vNormal ); vec3 nonPerturbedNormal = normal;"))},i.customProgramCacheKey=()=>`botanical-wind-3:${t}:${r}:${o}:${c}`,i}function pp(i){let e=i.rand,t=be.ROTUNDA.r,n=i.dome,s=fp(i),r=[],o=[],a=[],l=[],c=[],h=[],f=[],d=[8493405,7375699,10464880,6521679,11187836].map(R=>new ve(R)),u=[14932209,14139885,12559327,15785451].map(R=>new ve(R)),m=[12166399,10323696,14076159,15788799].map(R=>new ve(R)),x=new ve,g=new ve,p=new D,_=new D,M=new D,y=(R,C,A,w,U,F,O,H)=>{M.set(O.x+(e()-.5)*1.4,(e()-.5)*1.2,O.z+(e()-.5)*1.4).normalize(),p.set(e()-.5,e()-.5,e()-.5).cross(M).normalize(),_.crossVectors(M,p);let G=r.length/3;for(let[q,J]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(R+(p.x*q+_.x*J)*w,C+(p.y*q+_.y*J)*w,A+(p.z*q+_.z*J)*w),o.push(M.x,M.y,M.z),a.push((q*.5+.5)*.5+(H?.5:0),J*.5+.5),l.push(U.r,U.g,U.b),h.push(F),c.push(g.r,g.g,g.b);f.push(G,G+1,G+2,G,G+2,G+3)},S=new D,E=(R,C,A,w,U,F=1)=>{S.set(-R,0,-A).normalize();let O=(e()-.5)*.35,H=Math.max(4,Math.round(w/.075)),G=e()*9,q=U?.5+e()*.2:2;for(let J=0;J<H;J++){let W=J/H,j=C-W*w,X=Math.sin(W*5+G)*.08*W,ce=(e()-.5)*.12,ge=(e()-.5)*.12,he=W>q,ue=he?at(1,.3,(W-q)/(1-q)):at(1,.6,W),Te=Math.floor(e()*(he?u.length:d.length)),nt=.82+e()*.36;x.copy((he?u:d)[Te]).multiplyScalar(nt),g.copy((he?m:d)[Te]).multiplyScalar(nt);let Le=R+S.x*(.08+X)+O*W+ce*ue,Ke=A+S.z*(.08+X)+O*W+ge*ue,Ze=tt(W*w/3.2);y(Le,j,Ke,(he?.075+e()*.05:.07+e()*.065)*F*ue,x,Ze,S,he),he&&y(Le+(e()-.5)*.14*ue,j-.02,Ke+(e()-.5)*.14*ue,(.06+e()*.04)*F*ue,x,Ze,S,!0)}},v=i.Q.vines;for(let R=0,C=Math.round(300*v);R<C;R++){let A=R/C*qe+e()*.02,w=Math.cos((A/qe*be.ROTUNDA.bays-.5)*qe)*.5+.5;e()>.3+w*.7||E(Math.sin(A)*(t-.85),n.wallTop+.1,Math.cos(A)*(t-.85),.6+e()*e()*(1.8+w*3.6),e()<.4,1+w*.35)}for(let R=0;R<be.ROTUNDA.bays;R++)for(let C=0,A=Math.round(9*v);C<A;C++){let w=R*qe/be.ROTUNDA.bays,U=(C+e())/A*2-1,F=t*Math.cos(Math.PI/be.ROTUNDA.bays)-.5,O=U*n.ra*.92,H=n.spring+Math.sqrt(Math.max(0,n.ra**2-O**2));E(Math.sin(w)*F+Math.cos(w)*O,H,Math.cos(w)*F-Math.sin(w)*O,.3+e()*e()*2.2*(.35+Math.abs(U)),e()<.45,.85)}for(let R=0,C=Math.round(70*v);R<C;R++){let A=e()*qe;E(Math.sin(A)*n.eyeR,n.eyeY-.15,Math.cos(A)*n.eyeR,2.5+e()*7.5,e()<.6,1.4)}for(let R of[.5,.72]){let C=n.curve(R);for(let A=0,w=Math.round(60*v);A<w;A++){let U=e()*qe;E(Math.sin(U)*C.x,C.y-.1,Math.cos(U)*C.x,.6+e()*e()*4,e()<.4,1.3)}}let b=new ct;b.setAttribute("position",new Ie(r,3)),b.setAttribute("normal",new Ie(o,3)),b.setAttribute("uv",new Ie(a,2)),b.setAttribute("color",new Ie(l,3)),b.setAttribute("aH",new Ie(h,1)),b.setAttribute("aNightColor",new Ie(c,3)),b.setIndex(f);let L=Dc(new Lt({map:s.map,bumpMap:s.bump,bumpScale:7e-4,roughness:.8,metalness:0,envMap:i.env,envMapIntensity:.25,alphaTest:.42,vertexColors:!0,side:Nt}),i,{bend:.5,glow:.28,nightGlow:.18,self:.13,nightSelf:.05,root:.9,moodColors:!0}),P=new xt(b,L);return P.castShadow=P.receiveShadow=!0,P.frustumCulled=!1,P.customDepthMaterial=Dc(new Us({depthPacking:pc,map:s.map,alphaTest:.42}),i,{bend:.5}),i.scene.add(P),P}function mp(i){let e=i.rand,t=i.Q.low?150:300,n=new Pt(new $i(1,20).rotateX(-Math.PI/2),new Lt({map:i.tex.lily,bumpMap:i.tex.lily,bumpScale:.003,roughness:.68,metalness:0,envMap:i.env,envMapIntensity:.12,alphaTest:.5,color:11780512,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-60}),t);$e(i,n.material,"color",11780512,12112072);let s=new je,r=new Wt,o=new D(0,1,0),a=new D,l=new D,c=[],h=(E,v,b)=>Math.hypot(E,v)>be.DAIS.r+1.6+b&&Math.hypot(E,v)<be.WALK.r0-.6-b&&ea.every(([L,P,R])=>Math.hypot(E-L,v-P)>R+.3+b),f=0,d=0;for(;f<t&&d++<6e3;){let E=(e()-.5)*qe*(e()<.62?.42:1),v=be.DAIS.r+1.9+Math.pow(e(),.9)*10.4,b=Math.sin(E)*v+(e()-.5),L=Math.cos(E)*v+(e()-.5),P=.24+e()*e()*.5;!h(b,L,P)||Math.sin(b*.7+1)*Math.cos(L*.6)<-.32||Math.abs(b-.4)<1.3&&L>11.8||c.some(R=>Math.hypot(R.x-b,R.z-L)<(R.r+P)*.94)||(c.push({x:b,z:L,r:P}),r.setFromAxisAngle(o,e()*qe),s.compose(a.set(b,.03+e()*.008,L),r,l.set(P,1,P)),n.setMatrixAt(f++,s))}n.count=f,n.receiveShadow=!0,n.frustumCulled=!1,i.scene.add(n);let u=new It(1,7,4);u.scale(.3,1,.09),u.translate(0,1,0);let m=[];for(let[E,v,b]of[[9,1.05,.3],[7,.6,.26],[5,.25,.2]])for(let L=0;L<E;L++){let P=u.clone();P.scale(b*.38,b*.38,b*.38),P.rotateX(v),P.rotateY(L/E*qe+v),m.push(P)}let x=Bn(m),g=new Lt({color:15982566,roughness:.79,metalness:0,envMap:i.env,envMapIntensity:.1,emissive:16763352,emissiveIntensity:0,side:Nt});$e(i,g,"emissiveIntensity",0,.14);let p=i.Q.low?10:22,_=c.filter(E=>E.z>2&&E.r>.3),M=new Pt(x,g,p),y=new Pt(new It(.05,8,6),i.mat.gold,p),S=[];for(let E=0;E<p;E++){let v=E%4&&_.length?_:c,b=v[Math.floor(e()*v.length)],L=.85+e()*.7;r.setFromAxisAngle(o,e()*qe),s.compose(a.set(b.x+.1,.05,b.z),r,l.set(L,L,L)),M.setMatrixAt(E,s),s.compose(a.set(b.x+.1,.05+.05*L,b.z),r,l.set(L,L,L)),y.setMatrixAt(E,s);let P=Zt(i,16766690,.9,.9);P.position.set(b.x+.1,.16,b.z),$e(i,P.material,"opacity",0,1),i.scene.add(P),S.push(P)}M.castShadow=M.receiveShadow=!0,M.frustumCulled=y.frustumCulled=!1,i.scene.add(M,y),S.length&&i.updaters.push(E=>S.forEach((v,b)=>sn(v,.8+.2*Math.sin(E*1.1+b*2.3))))}function gp(i){let e=i.rand,t=i.mat,n=fp(i),s=[[-1.9,-3.5,0,be.DAIS.y],[2.6,-3.3,0,be.DAIS.y],[4.1,.9,0,be.DAIS.y]];for(let C of[6,12]){let A=(C+.5)*qe/be.ROTUNDA.bays;s.push([Math.sin(A)*(be.WALK.r0+.8),Math.cos(A)*(be.WALK.r0+.8),A,be.WALK.y])}let r=[],o=[],a=[],l=[],c=[],h=[],f=new ve,d=new D,u=new D,m=new D,x=new D,g=[],p=new dt;i.scene.add(p);for(let[C,A,w,U]of s){let F=Bt(C,U,A,$(en([[0,0],[.42,0],[.46,.08],[.36,.16],[.4,.5],[.56,.62],[.5,.7],[.44,.66],[0,.66]],28),t.marble),$(new et(.54,.02,6,40).rotateX(Math.PI/2),t.gold,0,.63,0));F.rotation.y=w,kn(F),p.add(F);for(let O=0;O<150;O++){x.set(e()*2-1,e()*1.3-.2,e()*2-1).normalize();let H=.3+e()*.42,G=C+x.x*H,q=U+1.15+x.y*H*.9,J=A+x.z*H,W=.09+e()*.07,j=r.length/3;m.copy(x).add(d.set(e()-.5,e()-.5,e()-.5)).normalize(),d.set(e()-.5,e()-.5,e()-.5).cross(m).normalize(),u.crossVectors(m,d),f.set(O%3?7179089:9413224).multiplyScalar(.82+e()*.3+x.y*.12);for(let[X,ce]of[[-1,-1],[1,-1],[1,1],[-1,1]])r.push(G+(d.x*X+u.x*ce)*W,q+(d.y*X+u.y*ce)*W,J+(d.z*X+u.z*ce)*W),o.push(m.x,m.y,m.z),a.push((X*.5+.5)*.5,ce*.5+.5),l.push(f.r,f.g,f.b),c.push(tt(.2+x.y*.5));h.push(j,j+1,j+2,j,j+2,j+3)}for(let O=0;O<9;O++)x.set(e()*2-1,e()*1.2+.05,e()*2-1).normalize(),g.push([C+x.x*.72,U+1.15+x.y*.7,A+x.z*.72,.085+e()*.05])}Gt(p);let _=new ct;_.setAttribute("position",new Ie(r,3)),_.setAttribute("normal",new Ie(o,3)),_.setAttribute("uv",new Ie(a,2)),_.setAttribute("color",new Ie(l,3)),_.setAttribute("aH",new Ie(c,1)),_.setIndex(h);let M=new xt(_,Dc(new Lt({map:n.map,bumpMap:n.bump,bumpScale:8e-4,roughness:.76,metalness:0,envMap:i.env,envMapIntensity:.25,alphaTest:.42,vertexColors:!0,side:Nt}),i,{bend:.12,glow:.24,self:.11,nightSelf:.045}));M.castShadow=M.receiveShadow=!0,M.frustumCulled=!1,M.customDepthMaterial=Dc(new Us({depthPacking:pc,map:n.map,alphaTest:.42}),i,{bend:.12}),i.scene.add(M);let y=[];for(let C=0;C<4;C++){let A=new It(1,7,4,0,qe,0,1.9);A.scale(1-C*.17,.8+C*.12,1-C*.17),A.rotateX((C%2?1:-1)*.25),A.rotateY(C*1.3),y.push(A)}let S=new Pt(Bn(y),new Lt({color:16117475,roughness:.8,metalness:0,envMap:i.env,envMapIntensity:.1,emissive:16773336,emissiveIntensity:0,side:Nt}),g.length);$e(i,S.material,"emissiveIntensity",0,.18);let E=new je,v=new Wt,b=new hn,L=new D,P=new D,R=[];g.forEach(([C,A,w,U],F)=>{if(v.setFromEuler(b.set((e()-.5)*.9,e()*qe,(e()-.5)*.9)),E.compose(L.set(C,A,w),v,P.set(U,U,U)),S.setMatrixAt(F,E),F%3===0){let O=Zt(i,16773328,.5,.7);O.position.set(C,A,w),$e(i,O.material,"opacity",0,1),i.scene.add(O),R.push(O)}}),S.castShadow=S.receiveShadow=!0,S.frustumCulled=!1,i.scene.add(S),R.length&&i.updaters.push(C=>R.forEach((A,w)=>sn(A,.75+.25*Math.sin(C*.9+w*1.9))))}var kt=(i,e,t)=>new D(i,e,t),Lc=i=>new $i(i,20).rotateY(Math.PI),My=(i,e)=>e+Math.atan2(Math.sin(i-e),Math.cos(i-e));function xp(i){let e=i.mood.name==="night",t=i.mat,n=e?{x:-be.SHIP.x-1,y:be.SHIP.y,z:be.SHIP.z}:be.SHIP,s=e?.95:-.95,r=Bt(n.x,n.y,n.z);r.rotation.order="YXZ",r.rotation.y=s,i.scene.add(r);let o=i.tex.window.clone();o.repeat.set(7,2.5),o.needsUpdate=!0;let a=i.tex.panel.clone();a.repeat.set(9,3),a.needsUpdate=!0;let l=new Lt({color:16052454,roughness:.36,metalness:.5,map:a,emissive:16771524,emissiveMap:o,emissiveIntensity:1.2});$e(i,l,"emissiveIntensity",1.2,2.4),r.add($(hi([{z:96,w:.6,h:.5},{z:84,w:8,h:4.2,belly:.8},{z:52,w:16,h:8.4,e:3.2,belly:.75},{z:10,w:21,h:11.5,e:3.6,belly:.72},{z:-42,w:23,h:12.5,e:3.6,belly:.72},{z:-76,w:19,h:11,e:3},{z:-92,w:14,h:8.5},{z:-95,w:12.5,h:7.5}],28,5),l)),r.add($(hi([{z:6,w:1.5,h:1,y:11},{z:-12,w:7,h:4.5,y:13.5,e:3},{z:-44,w:8.5,h:6,y:15,e:3},{z:-66,w:6,h:4.6,y:14.5},{z:-74,w:2.5,h:2,y:13}],18,4),l)),r.add($(yt(7,3.4,12,1),t.canopy,0,21.2,-22),$(yt(1.2,16,9,.4),t.hullBig,0,25,-56),$(Et(.25,.4,22,6),t.dark,0,34,-40));let c=[];for(let u of[-1,1]){let m=Bt(u*30,-2,-38);m.add($(hi([{z:44,w:.8,h:.8},{z:30,w:5.5,h:4.6},{z:-20,w:7,h:5.8,e:3},{z:-46,w:6,h:5},{z:-50,w:5.2,h:4.4}],18,4),l)),m.add($(Lc(4.3),t.engine,0,0,-50.2));let x=Zt(i,16769712,44,5);x.position.set(0,0,-53),m.add(x),c.push(x),r.add(m,$(yt(11,2.4,26,.8),t.hullBig,u*22.5,-1,-40),$(Vn([[0,14],[16,-2],[16,-9],[0,-12]],1,.3),t.hullBig,u*36,-2,-52)),u<0&&(r.children[r.children.length-1].scale.x=-1)}for(let[u,m]of[[-6.5,2],[6.5,2],[0,-4]]){r.add($(Lc(3.4),t.engine,u,m,-95.3));let x=Zt(i,16769712,36,5);x.position.set(u,m,-98),r.add(x),c.push(x)}let h=Bt(0,0,26,$(new et(35,2.1,10,72),l),$(new et(35,.7,6,72),t.glowWarm));h.children[1].scale.z=3.2;for(let u=0;u<4;u++){let m=$(yt(1.6,35,1.6,.4),t.hullBig,0,17.5,0),x=new dt;x.rotation.z=u*Math.PI/2+.4,x.add(m),h.add(x)}r.add(h),r.add($(yt(13,.8,30,.3),t.glowWarm,0,-8.2,12),$(yt(17,1.6,34,.5),t.dark,0,-7.6,12));let f=Zt(i,16760944,46,2.6);f.position.set(0,-11,12),r.add(f);let d=[[0,6.4,94,16777215],[24,0,-30,4259712],[-24,0,-30,16728112],[0,45.5,-40,16728112],[36,-2,-64,16777215],[-36,-2,-64,16777215]].map(([u,m,x,g],p)=>{let _=Zt(i,g,9,6);return _.position.set(u,m,x),r.add(_),{l:_,ph:p*.37}});h.userData.moving=!0,Gt(r),Gt(h),i.ship={obj:r,bay:kt(0,-11.4,12),below:kt(0,-46,20)},i.updaters.push(u=>{r.position.y=n.y+Math.sin(u*.21)*2.2+ht(u*.07,3)*1.5,r.rotation.z=ht(u*.05,7)*.02,r.rotation.x=ht(u*.04,9)*.012,r.rotation.y=s+ht(u*.02,5)*.04,h.rotation.z=u*.14,c.forEach((m,x)=>sn(m,.8+.2*ht(u*2.4+x*3,x))),d.forEach(m=>sn(m.l,(u*.8+m.ph)%1<.08?1.5:.1)),sn(f,.85+.15*Math.sin(u*1.3))})}function Sy(i,e){let t=i.mat,n=new dt,s=new dt;n.add(s);let r=i.tex.panel.clone();r.repeat.set(3,1.5),r.needsUpdate=!0;let o=new Lt({color:16184040,roughness:.33,metalness:.45,map:r});s.add($(hi([{z:7.6,w:.12,h:.1,y:-.15},{z:6.2,w:.95,h:.7,y:-.05},{z:3.4,w:1.65,h:1.25,e:2.8},{z:0,w:1.95,h:1.5,e:3.2,belly:.8},{z:-4,w:1.85,h:1.42,e:3.2,belly:.8},{z:-6.6,w:1.3,h:1},{z:-7.3,w:.95,h:.75}],20,5),o)),s.add($(hi([{z:6.5,w:.1,h:.08,y:.22},{z:5.4,w:.72,h:.42,y:.52},{z:4,w:1,h:.56,y:.86},{z:2.7,w:.72,h:.36,y:1.08},{z:2.2,w:.2,h:.1,y:1.16}],14,4),t.canopy));let a=Vn([[1.5,1.6],[6.4,-2.7],[6.4,-4.5],[1.5,-4.9]],.2,.06),l=Vn([[2.2,.5],[6.4,-3.2],[6.4,-3.9],[2.2,-1]],.24,.02);for(let m of[-1,1]){let x=$(a,o,0,-.15,0),g=$(l,e,0,-.15,0);x.rotation.z=g.rotation.z=m*.07,x.scale.x=g.scale.x=m,s.add(x,g);let p=$(Vn([[0,.9],[2.3,-1.7],[2.3,-2.8],[0,-2.4]],.14,.04),o,m*.9,.9,-4.2);p.rotation.z=m*(Math.PI/2-.42),p.scale.x=m,s.add(p),s.add($(yt(.14,1.3,1.9,.05),e,m*6.42,.55,-3.6))}s.add($(yt(.5,.12,5,.05),e,0,1.47,-1.5));let c=[],h=[];for(let m of[-1,1]){let x=Bt(m*3.5,-.1,-2.4);x.add($(Et(.82,.7,3.4,20).rotateX(Math.PI/2),o),$(Et(.88,.88,.3,20).rotateX(Math.PI/2),t.yellow,0,0,1.55),$(Et(.72,.9,.5,20).rotateX(Math.PI/2),t.dark,0,0,-1.8),$(Lc(.66),t.engine,0,0,-2.06));let g=Zt(i,16769712,6.5,5);g.position.set(0,0,-2.5),x.add(g),h.push(g),s.add(x),c.push(x)}for(let[m,x]of[[0,4.6],[-1.5,-3.5],[1.5,-3.5]])s.add($(Et(.07,.07,.9,6),t.dark,m,-1.6,x),$(yt(.5,.12,1.1,.05),t.dark,m,-2.02,x));let f=Zt(i,16777215,2.2,5);f.position.set(0,-1.55,0),s.add(f);let d=Zt(i,16728112,1.6,5),u=Zt(i,4259712,1.6,5);return d.position.set(-6.5,.3,-3.6),u.position.set(6.5,.3,-3.6),s.add(d,u),c.forEach(m=>{m.userData.moving=!0}),Gt(s),c.forEach(Gt),n.rotation.order="YXZ",{g:n,body:s,nac:c,glows:h,strobe:f}}function vp(i){let e=i.mat,t=kt(0,1,0),n=kt(),s=kt(),r=kt(),o=7,a=27,l=6,c=o+a*2+l,h=[];[e.blue,e.yellow].forEach((d,u)=>{let m=Sy(i,d);i.scene.add(m.g);let x=i.pad.spots[u],g=u?-14:12;h.push({...m,spot:x,i:u,phase:u?46:2.5,yaw:new wt(u?2.2:-.6,2.6,1),pitch:new wt(0,5,.9),roll:new wt(0,5,.75),tilt:new wt(1,4,.9),thr:new wt(.1,6,1),park:u?2.2:-.6,sx:g,pos:x.clone(),last:x.clone(),py:0,curve:null})});let f=d=>{let u=i.ship.obj;u.updateMatrixWorld();let m=u.localToWorld(i.ship.bay.clone().add(kt(d.i?4:-4,0,d.i?-6:6))),x=u.localToWorld(i.ship.below.clone().add(kt(d.i?5:-5,0,0))),g=d.spot,p=g.clone().add(kt(0,2.12,0));return new vi([p,p.clone().add(kt(0,5,0)),p.clone().add(kt(d.sx*.12,17,-3)),kt(g.x+d.sx,g.y+34,g.z-60),kt(at(g.x,x.x,.45)+d.sx*1.6,at(g.y,x.y,.55)+10,at(g.z,x.z,.45)),kt(at(g.x,x.x,.8)+d.sx,x.y-6,at(g.z,x.z,.82)),x,m],!1,"centripetal")};i.updaters.push((d,u)=>{let m=0;for(let x of h){x.curve||(x.curve=f(x));let g=(d+x.phase)%c,p,_=!0;if(g<o?(p=0,_=!1):g<o+a?p=li((g-o)/a):g<o+a+l?(p=1,_=!1):p=1-li((g-o-a-l)/a),x.curve.getPointAt(tt(p),x.pos),!x.init){x.init=!0,x.last.copy(x.pos);let U=x.curve.getTangentAt(tt(p,.001,.999)),F=g>o+a?-1:1;_&&Math.hypot(U.x,U.z)>.3&&(x.yaw.x=Math.atan2(U.x*F,U.z*F),x.tilt.x=0),x.py=x.yaw.x}r.subVectors(x.pos,x.last).divideScalar(u),x.last.copy(x.pos);let M=Math.hypot(r.x,r.z),y=x.pos.y-x.spot.y,S=Ae(5,24,M),E=M>2.5?Math.atan2(r.x,r.z):p<.5?x.park:x.yaw.x,v=x.yaw.step(My(E,x.yaw.x),u),b=(v-x.py)/u;x.py=v;let L=1-S,P=L*(_?1:0);x.g.position.copy(x.pos),x.g.position.y+=P*(Math.sin(d*1.7+x.i*2)*.16+ht(d*.9,x.i+3)*.12),x.g.rotation.y=v,x.g.rotation.x=x.pitch.step(-Math.atan2(r.y,Math.max(M,10))*S*.7+P*ht(d*.8,x.i+11)*.035,u),x.g.rotation.z=x.roll.step(tt(-b*M*.045,-.6,.6)+P*ht(d*.7,x.i+21)*.045,u);let R=x.tilt.step(L,u);x.nac.forEach(U=>{U.rotation.x=-R*Math.PI/2*.92});let C=x.thr.step(_?at(1,.75,S)+tt(r.y*.03,-.2,.4):p<.5?.12:.2,u);x.glows.forEach((U,F)=>sn(U,C*(.9+.1*ht(d*14+F*5,x.i)))),sn(x.strobe,(d*1.1+x.i*.5)%1<.07?1.3:0);let A=_?Ae(46,3,y):0;m=Math.max(m,_?Ae(120,20,y):0);let w=i.pad.wash[x.i];w.position.set(x.pos.x,x.spot.y+.6,x.pos.z),sn(w,A*C*.45*(.8+.2*ht(d*6,x.i+40))),w.scale.setScalar(7+A*5)}i.pad.activity+=(m-i.pad.activity)*(1-Math.exp(-u*2))})}function by(i){let e=i.mat,t=new dt,n=new dt;t.add(n);let s=new Lt({color:16118248,roughness:.28,metalness:.5});n.add($(hi([{z:5,w:.05,h:.05},{z:3.6,w:.42,h:.3},{z:1.4,w:.85,h:.56},{z:-.8,w:1.1,h:.62,e:3.2},{z:-3.2,w:1,h:.55,e:3.2},{z:-4.4,w:.78,h:.44}],16,5),s)),n.add($(hi([{z:3.3,w:.06,h:.05,y:.2},{z:2.5,w:.36,h:.26,y:.36},{z:1.4,w:.44,h:.3,y:.5},{z:.4,w:.2,h:.12,y:.56}],12,4),e.canopy));let r=Vn([[.75,1.4],[4.3,-3.3],[4.3,-4.2],[.75,-3.9]],.13,.04),o=Vn([[.5,3],[1.7,2.1],[1.7,1.7],[.5,1.9]],.08,.03),a=Vn([[3.3,-2.3],[4.3,-3.3],[4.3,-4.2],[3.3,-4.12]],.16,.02);for(let c of[-1,1]){for(let[f,d]of[[r,e.white],[o,e.white],[a,e.yellow]]){let u=$(f,d);u.scale.x=c,n.add(u)}let h=$(Vn([[0,.6],[1.5,-1],[1.5,-1.8],[0,-1.6]],.09,.03),s,c*.62,.3,-2.6);h.rotation.z=c*(Math.PI/2-.35),h.scale.x=c,n.add(h),n.add($(Et(.3,.36,.5,14).rotateX(Math.PI/2),e.dark,c*.42,0,-4.5),$(Lc(.27),e.engine,c*.42,0,-4.77))}let l=Zt(i,16769712,3.4,3.2);return l.position.set(0,0,-5.2),n.add(l),Gt(n),t.rotation.order="YXZ",{g:t,body:n,glow:l}}function _p(i){let e=new vi([kt(60,120,260),kt(30,72,110),kt(12,47,20),kt(2,31,-60),kt(-4,15,-170),kt(-30,30,-420),kt(-120,110,-800),kt(-300,260,-1300)],!1,"centripetal"),t=9.2,n=27,s=i.opts.firstFlyby??2.4,r=new ve(1,.8,.46).multiplyScalar(.8),o=[0,1].map(m=>{let x=by(i);return i.scene.add(x.g),x.g.visible=!1,{...x,i:m,trails:[new oa(46,.3,r,i.scene),new oa(46,.3,r,i.scene)],roll:new wt(0,9,.7),off:new wt(0,5,.6),last:kt(),pYaw:0}}),a=kt(),l=kt(),c=kt(),h=kt(),f=kt(),d=kt();i.flyby={active:!1,pos:kt(),near:0};let u=-1;i.updaters.push((m,x)=>{let g=Math.floor((m-s)/n),p=m-s-g*n,_=g>=0&&p<t;i.flyby.active=_&&p<t*.62,g!==u&&(u=g,o.forEach(y=>{y.trails.forEach(S=>S.reset()),y.roll.x=y.roll.v=0,y.off.x=9,y.off.v=0}));let M=0;for(let y of o){if(y.g.visible=_,_){let E=tt((p-y.i*.16)/t),v=at(E,E*E,.25);if(e.getPointAt(v,a),e.getTangentAt(v,l),c.crossVectors(l,h.set(0,1,0)).normalize(),h.crossVectors(c,l),y.i){let F=y.off.step(9+Ae(.5,.78,v)*90,x);a.addScaledVector(c,-F).addScaledVector(h,-1.6+Ae(.5,.8,v)*26+ht(m*1.3,4)*.5)}else a.addScaledVector(h,ht(m*1.1,2)*.35);let b=(a.x-y.last.x)/x,L=(a.y-y.last.y)/x,P=(a.z-y.last.z)/x,R=y.last.lengthSq()===0||p<.05;y.last.copy(a),y.g.position.copy(a);let C=R?Math.atan2(l.x,l.z):Math.atan2(b,P),A=R?0:Math.atan2(Math.sin(C-y.pYaw),Math.cos(C-y.pYaw))/x;y.pYaw=C,y.g.rotation.y=C,y.g.rotation.x=R?-Math.asin(l.y):-Math.atan2(L,Math.hypot(b,P));let w=y.i?Ae(.52,.66,v)*-qe:li(tt((v-.17)/.13))*qe;y.g.rotation.z=y.roll.step(tt(-A*1.6,-1.2,1.2),x)+w,sn(y.glow,1+.25*ht(m*20,y.i)),y.g.updateMatrixWorld(),y.trails[0].push(y.body.localToWorld(f.set(.42,0,-4.9))),y.trails[1].push(y.body.localToWorld(d.set(-.42,0,-4.9)));let U=a.distanceTo(i.camera.position);M=Math.max(M,tt(1-U/130)),y.i||(i.flyby.pos.copy(a),a.distanceTo(i.rings.pos)<62&&(i.rings.pulse=1))}else y.last.set(0,0,0);let S=_?1:tt(1-(p-t)/.8);(_||p<t+1)&&y.trails.forEach(E=>E.update(i.camera.position,S))}i.flyby.near=M,M>0&&(i.shake=Math.max(i.shake,M*M*1.15),i.gustT=Math.max(i.gustT,M*1.7))})}function Ey(i){let e=i.clone();return e.name="Kitten \u2022 silk",e.vertexColors=!0,e.side=Ii,e.flatShading=e.transparent=!1,e.depthWrite=!0,e.customProgramCacheKey=()=>"kitten-silk",e.onBeforeCompile=t=>{t.vertexShader=`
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
      `)},e}function yp(i,{length:e=.015,density:t=1,flow:n="head",quality:s="high",mask:r=null}={}){let o=i.geometry,a=o.index,{position:l,normal:c,color:h}=o.attributes;if(!a||!c||e<=0||t<=0)return null;let f=s==="low",d=f?12500:s==="mid"?24500:38e3,u=ci(17317+l.count),m=new D,x=m.clone(),g=m.clone(),p=m.clone(),_=m.clone(),M=m.clone(),y=m.clone(),S=new Float64Array(a.count/3),E=0;for(let X=0;X<a.count;X+=3)m.fromBufferAttribute(l,a.getX(X)),x.fromBufferAttribute(l,a.getX(X+1)).sub(m),g.fromBufferAttribute(l,a.getX(X+2)).sub(m),E+=.5*x.cross(g).length(),S[X/3]=E;let v=Math.min(f?24e3:75e3,Math.round(E*t*d));if(!v)return null;let b=new Float32Array(v*3),L=new Float32Array(v*4),P=new Int16Array(v*3),R=new Float32Array(v*3);o.boundingSphere||o.computeBoundingSphere();let C=1/Math.max(.001,o.boundingSphere.radius),A=(f?.00152:s==="mid"?.00108:88e-5)*Math.sqrt(e/.015),w=0,U=0,F,O,H,G,q,J=(X,ce)=>X.fromBufferAttribute(ce,F).multiplyScalar(1-G).addScaledVector(x.fromBufferAttribute(ce,O),G-q).addScaledVector(g.fromBufferAttribute(ce,H),q);for(let X=0;X<v;X++){let ce=E*(X+u())/v;for(;S[w]<=ce;)w++;F=a.getX(3*w),O=a.getX(3*w+1),H=a.getX(3*w+2),G=Math.sqrt(u()),q=G*u(),J(p,l);let{x:ge,y:he,z:ue}=p,Te=r?tt(r(ge,he,ue)):1;if(Te<=.03||u()>Math.sqrt(Te))continue;J(_,c).normalize();let nt=1;if(n==="head"){let we=ge*C,Ee=he*C,Re=Ae(.22,.82,Math.abs(we))*Ae(.28,-.22,Ee),Me=Ae(-.23,.36,Ee);M.set(we*1.53,1.64*Me-.53-Re*.44,.52),nt=.89+.57*Re+.24*Me}else n==="ear"?(M.set(_.x*.28,1,.08),nt=.68):n==="paw"?(M.set(_.x*.22,-1,-.65),nt=.56):M.set(_.x*.38,-1,.42);let Le=Math.sin(86*ge+47*ue+1.8*Math.sin(39*he)),Ke=Math.cos(67*he-51*ue+1.3*Le),Ze=Le*Ke;M.x+=.12*Ze+(u()-.5)*.14,M.y+=.09*Ke+(u()-.5)*.13,M.z+=.08*Le+(u()-.5)*.15,M.addScaledVector(_,-M.dot(_)).normalize();let le=e*nt*Te*(.84+u()*.32+Ze*.08);M.addScaledVector(_,.39+.17*u()+Ze*.04).normalize().multiplyScalar(le),p.toArray(b,U*3),M.toArray(L,U*4),L[U*4+3]=A*(.85+.3*u())*Math.sqrt(Te),h?J(y,h):y.setScalar(1),y.multiplyScalar(.942+u()*.116+.047*Ze).toArray(R,U*3),_.multiplyScalar(32767).toArray(P,U*3),U++}if(!U)return null;let W=new Lo;W.setAttribute("position",new Ie(f?[-1,0,0,1,0,0,0,1,0]:[-1,0,0,1,0,0,-.54,.43,0,.54,.43,0,0,1,0],3)),f||W.setIndex([0,1,2,2,1,3,2,3,4]),W.instanceCount=U,W.setAttribute("root",new Yn(b.subarray(0,3*U),3)),W.setAttribute("strand",new Yn(L.subarray(0,4*U),4)),W.setAttribute("normal",new Yn(P.subarray(0,3*U),3,!0)),W.setAttribute("color",new Yn(R.subarray(0,3*U),3)),W.boundingSphere=o.boundingSphere.clone(),W.boundingSphere.radius+=e*2.5;let j=new xt(W,Ey(i.material));return j.name="Kitten fur \u2022 "+n,j.userData.keep=!0,j.castShadow=j.receiveShadow=!1,j.layers.set(1),i.add(j),j}function Mp(i,e){let t={value:new D},n={value:new ae(1,0)},s=new Ht({side:Nt,toneMapped:!1});s.customProgramCacheKey=()=>"kitten-eye-v2",s.onBeforeCompile=l=>{l.uniforms.eyeAim=t,l.uniforms.lidState=n,l.vertexShader=`varying vec2 pointOnEye;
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
    `)};let r=new un(2,2,40,14),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setX(l,Math.sin(o.getX(l)*Math.PI/2));r.boundingSphere=new gi(new D,.07);let a=new xt(r,s);return a.rotation.z=e*.065,a.castShadow=!1,i.add(a),(l,c,h,f,d)=>{t.value.set(.26*tt(h,-1,1)-e*.028,.223*tt(f,-1,1),.738+.08*d),n.value.set(.082+.918*tt(l),c)}}var{PI:wy,abs:Ws,sin:aa,cos:Ty,sqrt:Ay,exp:Ry,pow:ha}=Math,Or=i=>new ve(i),Cy=Or(16773860),la=Or(15371073),Sp=Or(11817255),Ep=Or(16776179),Nc=Or(16744841),wp=Or(16760757),ei=i=>new Lt(i),Py=(i,e,t)=>new D(i,e,t),ca=i=>i*i,Vt=(i,e)=>Ry(-ca(i/e)),bp=(i,e)=>Math.sign(i)*ha(Ws(i),e);function xs(i,e,t=0,n=0,s=0){return e.position.set(t,n,s),i.add(e),e}function vs(i,e,t,...n){let s=xs(i,new xt(e,t),...n);return s.castShadow=!0,s}function yu(i,e,t,n,s,r,o,a,l=28){return vs(i,new It(1,l,Math.ceil(l*.67)).scale(r,o,a),e,t,n,s)}function Mu(i,e,t,n,s=!1){let r=new vi(e.map(a=>Py(...a))),o=new yi(r,16,t,7,!1);if(s){let a=o.attributes.position,l=new D;for(let c=0;c<a.count;c++){let h=Math.floor(c/8)/16;l.fromBufferAttribute(a,c).lerp(r.getPointAt(h),ha(h,1.3)*.94),a.setXYZ(c,l.x,l.y,l.z)}}return vs(i,o,n)}function Oi(i,e){let t=new It(1,i,Math.floor(i*.66)),n=t.attributes.position,s=new Float32Array(n.count*3),r=new ve;for(let a=0;a<n.count;a++){let[l,c,h]=e(n.getX(a),n.getY(a),n.getZ(a),r.copy(Cy));n.setXYZ(a,l,c,h),r.toArray(s,a*3)}t.setAttribute("color",new bt(s,3)),t.computeVertexNormals();let o=t.attributes.normal;for(let a=0;a<o.count;a+=i+1){let l=new D().fromBufferAttribute(o,a).add(new D().fromBufferAttribute(o,a+i)).normalize();for(let c of[a,a+i])o.setXYZ(c,l.x,l.y,l.z)}return t}function Tp(i){let e=i/.276,t=ha(Math.max(0,1-e*e),.462);return[.335*t*(1-.079*e+.072*Vt(e+.19,.38)),.274*t*(1-.05*e)]}function Fr(i,e){let[t,n]=Tp(e),s=Ws(i),r=.035*Vt(s-.054,.072)*Vt(e+.044,.065)+.018*Vt(s-.205,.1)*Vt(e+.065,.116),o=.02*Vt(i,.091)*Vt(e+.105,.057),a=.013*Vt(i,.047)*Vt(e+.024,.079),l=.016*Vt(s-.13,.069)*Vt(e-.005,.062);return-n*ha(Math.max(0,1-ha(s/Math.max(t,1e-5),2.18)),1/2.18)-r-o-a+l}function Iy(i,e,t,n){let s=e*.276,[r,o]=Tp(s),a=Math.hypot(i,t)||1,l=r*bp(i/a,2/2.18),c=Ws(l),h=s,f=t<0?Fr(l,h):o*bp(t/a,2/2.18),d=.021+.273*ca(tt((.118-h)/.247))+.005*aa(44*h+l*19),u=Ae(-.069,.082,c-d)+Ae(.081,.209,h)+Ae(-.21,.085,f),m=tt(u)*Ae(-.113,.048,h+.048*Ae(-.17,.06,f));n.lerp(la,m);let x=Vt(c-.072-.26*h,.022)*Ae(.025,.22,h)+Vt(c-.15-.16*h,.019)*Ae(.046,.208,h)+Vt(h-.032+.24*(c-.25),.012)*Ae(.2,.32,c)+Vt(h+.017+.18*(c-.25),.014)*Ae(.21,.33,c);if(n.lerp(Sp,tt(x)*.36*m),f<0){let g=Ay(ca((c-.128)/.063)+ca((h-.005)/.061));n.lerp(Ep,Vt(c-.05,.106)*Vt(h+.085,.065)),n.lerp(Nc,.84*Vt(c-.179,.077)*Vt(h+.061,.044)),n.lerp(wp,.42*Vt(c,.045)*Vt(h+.035,.026)),n.lerp(Sp,.65*Ae(1.36,.67,g));let _=Math.atan2(h+.045,c+.014)*78+11*c+3*aa(h*38);n.multiplyScalar(1+m*.03*(aa(_)+.62*Ty(2.9*_)))}return n.multiplyScalar(.76+.24*Ae(-.25,-.115,h)),[l,h,f]}function Dy(i){return Oi(56,(e,t,n,s)=>{let r=.5+.5*t,o=.158*(1-.66*r),a=Ws(e),l=n<0?Ae(.82,.58,a)*Ae(.15,.33,r)*Ae(.97,.73,r):0;return s.lerp(la,.98).lerp(wp,l).lerp(Nc,l*Vt(r-.44,.27)*.83),s.multiplyScalar(1-l*(.17+.17*Vt(a-.43,.2))*Ae(.93,.21,r)),s.lerp(Ep,.55*Ae(.47,.23,r)*Ae(.7,.25,a)),[e*o+i*(.093*r+.018*r*r),t*.122,n*(.098-.043*r)+.04*l-.044*r]})}function Ap({quality:i="high",scarfMaterial:e=null}={}){let t=new dt,n=xs(t,new dt,0,.644,-.058),s=ei({vertexColors:!0,roughness:.91,metalness:0}),r=ei({color:16622494,roughness:.58}),o=ei({color:9061702,roughness:.7}),a=(R,C,A,w="body",U=.018,F=1,O=null)=>{let H=vs(R,C,s,...A);return yp(H,{length:U,density:F,flow:w,quality:i,mask:O}),H};a(n,Oi(152,Iy),[0,0,0],"head",.023,1.45,(R,C,A)=>{if(A>-.12)return 1;let w=.17+.83*Ae(.041,.073,Math.hypot(Ws(R)-.128,C-.005)),U=Ae(.026,.083,Math.hypot(R,C+.05));return Math.min(w,.055+.945*U)});let l=[],c=[],h=[],f=ei({color:16774636,roughness:.74,transparent:!0,opacity:.86}),d=ei({color:14719620});for(let R of[-1,1]){let C=xs(n,new dt,R*.17,.146,.001),A=a(C,Dy(R),[0,.045,0],"ear",.022,1.45,(O,H,G)=>G<-.011?.72:1);A.rotation.y=-R*.105,c.push(C);let w=R*.125,U=.001,F=xs(n,new dt,w,U,Fr(w,U)-.006);F.rotation.y=-R*.32,F.rotation.x=-.075,l.push(Mp(F,R));for(let O=0;O<3;O++){let H=.086+O*.013,G=-.048-.011*O;yu(n,d,R*H,G,Fr(H,G)-.007,.0026,.002,.0017,10);let q=.047-O*.039,J=Mu(n,[[R*(H+.023),G,Fr(H+.023,G)-.005],[R*.237,G+.57*q,-.286],[R*.324,G+.9*q,-.263],[R*(.384-.012*O),G+q-.024,-.231]],.00155,f,!0);J.castShadow=!1}}let u=-.033,m=Fr(0,u)-.008,x=vs(n,Oi(40,(R,C,A,w)=>{w.setHex(16552849).lerp(Nc,.6*Ae(.5,-.75,C));let U=Vt(Ws(R)-.54,.19)*Vt(C+.12,.44);return w.multiplyScalar(1-.68*U),[R*.024*(1+.46*C),C*.014+.0018*R*R,A*.013+.0037*U]}),ei({vertexColors:!0,roughness:.48}),0,u,m);x.rotation.x=-.17;let g=xs(n,new dt,0,-.057,Fr(0,-.057)-.01),p=[Mu(g,[[0,.017,.002],[0,.009,0],[0,0,-.003]],.0021,o)];for(let R of[-1,1])p.push(Mu(g,[[0,0,-.003],[R*.011,-.009,-.004],[R*.023,-.011,-.002],[R*.033,-.008,-.001]],.0021,o,!0));let _=xs(g,new dt);vs(_,Oi(42,(R,C,A,w)=>(w.setHex(6168101).lerp(Nc,Ae(.49,.99,Math.hypot(R,C))*.64+.2*Ae(.3,-.72,C)),[R*.05*(1-.15*C),C*.074,A*.013+.022*C*C])),ei({vertexColors:!0,roughness:.8}),0,-.052,-.004),vs(_,Oi(32,(R,C,A,w)=>(w.setHex(16417413).multiplyScalar(.75+.25*Ae(.6,-.6,C)-.14*Vt(R,.1)),[R*.036,C*.042,A*.011])),ei({vertexColors:!0,roughness:.6}),0,-.088,-.012),_.visible=!1,a(t,Oi(68,(R,C,A,w)=>(w.lerp(la,.92*Ae(.04,.18,.19*A+.06*R+.04*C)),w.multiplyScalar(.5+.5*Ae(-.91,-.54,C)*Ae(.68,.14,C)),[R*(.243-.032*C),C*.271,A*(.212-.009*C)])),[0,.257,.032],"body",.021);for(let R of[-1,1]){a(t,Oi(38,(A,w,U,F)=>(F.lerp(la,.77*Ae(-.44,.4,U)),F.multiplyScalar(.7+.22*w),[A*.115,w*.139,U*.164])),[R*.183,.144,.033],"body",.018,.7),a(t,Oi(34,(A,w,U,F)=>(F.multiplyScalar(.54+.46*Ae(-.87,.16,w)),[A*.091,w*.071,U*.105])),[R*.21,.052,-.124],"paw",.014,.9);let C=xs(t,new dt,R*.113,.341,-.12);a(C,Oi(52,(A,w,U,F)=>{let O=1-.09*w+.06*Vt(w+.72,.24);return F.multiplyScalar(1-.44*Ae(-.3,.93,w)-.13*Ae(-.47,-.95,w)).lerp(la,.78*Vt(w-.042+.29*A*R,.235)*Ae(-.75,.65,A*R+.34)),[A*.094*O,w*.16,U*.089*O+w*.044-.028*ca(Math.min(0,w))]}),[0,-.137,-.052],"paw",.017),a(C,Oi(54,(A,w,U,F)=>{let O=Vt(Ws(A)-.32,.081)*Ae(.24,-.8,U)*Ae(.77,.34,w);return F.multiplyScalar(1-.1*O-.19*Ae(.24,.94,w)-.23*Ae(-.48,-1,w)),[A*.095,w*.076+.003*O,U*.084+.009*O-.008*Vt(A,.35)]}),[0,-.258,-.147],"paw",.017,1.22),h.push(C)}let M=e||ei({color:16756261,roughness:.73});for(let[R,C,A,w]of[[.197,.03,.389,.124],[.195,.04,.426,-.126]]){let U=vs(t,new et(R,C,18,74).rotateX(wy/2),M,0,A,-.008);U.scale.set(1.11,.91,1.08),U.rotation.z=w,U.rotation.x=-.06;let F=U.geometry,O=F.attributes.position;for(let H=0;H<O.count;H++){let G=Math.atan2(O.getX(H),-O.getZ(H));O.setY(H,O.getY(H)+.004*aa(6*G+w*9)+.003*aa(4*G))}F.computeVertexNormals()}let y=xs(t,new dt,.014,.376,-.265);y.rotation.set(-.17,-.1,0),y.scale.setScalar(.9);let S=ei({color:16760904,metalness:.48,roughness:.26}),E=ei({color:1849424,metalness:.39,roughness:.22});yu(y,S,0,0,0,.045,.046,.015),yu(y,E,0,0,-.006,.038,.038,.014);let v=new Hn;v.moveTo(0,.033),v.quadraticCurveTo(.003,.003,.03,0),v.quadraticCurveTo(.003,-.003,0,-.033),v.quadraticCurveTo(-.003,-.003,-.03,0),v.quadraticCurveTo(-.003,.003,0,.033);let b=ei({color:16771745,emissive:16760136,emissiveIntensity:1.1,roughness:.32});vs(y,new _i(v,{depth:.003,bevelThickness:.001,bevelSize:.001,bevelSegments:3}),b,0,0,-.024);let L=ei({vertexColors:!0,roughness:.87});function P(R,C=0,A=0,w=0,U=0,F=0,O=0){for(let H=0;H<2;H++){let G=tt(Math.max(C*1.18,A*1.14,H?F:0)),q=R*(1-G);l[H](q,A>.5?-.185:.21+.11*G,w,U,O)}p.forEach(H=>H.visible=A<.28),_.visible=A>.14,_.scale.set(Math.max(.02,A),Math.max(.02,A),1),b.emissiveIntensity=1.12+1.7*C}return{torso:t,head:n,eyes:l,ears:c,legs:h,pin:y,expression:P,tailFur:L}}var Uc=class{constructor({cols:e,rows:t,wrap:n=!1,rest:s,material:r,windK:o=5,gravity:a=5.5,drag:l=.02,lift:c=.25,scale:h=1}){this.cols=e,this.rows=t,this.wrap=n,this.windK=o,this.gravity=a,this.drag=l,this.lift=c;let f=this.n=e*t;this.rest=[];for(let _=0;_<t;_++)for(let M=0;M<e;M++)this.rest.push(s(M,_));this.p=new Float32Array(f*3),this.q=new Float32Array(f*3);let d=(_,M)=>M*e+(_+e)%e,u=[],m=(_,M,y)=>u.push(_,M,this.rest[_].distanceTo(this.rest[M])*h,y);for(let _=0;_<t;_++)for(let M=0;M<e;M++){let y=n||M<e-1,S=n||M<e-2;y&&m(d(M,_),d(M+1,_),1),_<t-1&&m(d(M,_),d(M,_+1),1),y&&_<t-1&&(m(d(M,_),d(M+1,_+1),.6),m(d(M+1,_),d(M,_+1),.6)),S&&m(d(M,_),d(M+2,_),.3),_<t-2&&m(d(M,_),d(M,_+2),.3)}this.cons=u;let x=[],g=[];for(let _=0;_<t-1;_++)for(let M=0;M<(n?e:e-1);M++){let y=d(M,_),S=d(M+1,_),E=d(M,_+1),v=d(M+1,_+1);x.push(y,E,S,S,E,v)}for(let _=0;_<t;_++)for(let M=0;M<e;M++)g.push(M/(e-1),_/(t-1));let p=new ct;p.setAttribute("position",new bt(this.p,3)),p.setAttribute("uv",new Ie(g,2)),p.setIndex(x),p.computeVertexNormals(),this.mesh=new xt(p,r),this.mesh.frustumCulled=!1,this.mesh.castShadow=this.mesh.receiveShadow=!0,this._v=new D,this.ready=!1,this.elapsed=0}step(e,t,n,s,r,o){let{p:a,q:l,n:c,cols:h,rest:f,cons:d}=this,u=this._v,m=this.mesh.geometry.attributes.normal.array;if(!this.ready){for(let _=0;_<c;_++)u.copy(f[_]).applyMatrix4(t),a[_*3]=l[_*3]=u.x,a[_*3+1]=l[_*3+1]=u.y,a[_*3+2]=l[_*3+2]=u.z;this.ready=!0}if(this.elapsed+=e,this.elapsed<1/60-1e-8){this.mesh.geometry.attributes.position.needsUpdate=!0;return}e=this.elapsed,this.elapsed=0;let x=tt(Math.ceil(e/.011),1,4),g=e/x,p=1-this.drag;for(let _=0;_<x;_++){for(let M=h;M<c;M++){let y=M*3,S=(a[y]-l[y])*p,E=(a[y+1]-l[y+1])*p,v=(a[y+2]-l[y+2])*p,b=ht(o*2.3+M*.37,M%7)*1.4,L=n.x-S/g,P=n.y+b-E/g,R=n.z-v/g,C=(m[y]*L+m[y+1]*P+m[y+2]*R)*this.windK;l[y]=a[y],l[y+1]=a[y+1],l[y+2]=a[y+2],a[y]+=S+(m[y]*C+L*this.lift)*g*g,a[y+1]+=E+(m[y+1]*C-this.gravity+Math.abs(L)*this.lift*.35)*g*g,a[y+2]+=v+(m[y+2]*C+R*this.lift)*g*g}for(let M=0;M<h;M++)u.copy(f[M]).applyMatrix4(t),a[M*3]=u.x,a[M*3+1]=u.y,a[M*3+2]=u.z;for(let M=0;M<5;M++){for(let y=0;y<d.length;y+=4){let S=d[y]*3,E=d[y+1]*3,v=a[E]-a[S],b=a[E+1]-a[S+1],L=a[E+2]-a[S+2],P=Math.hypot(v,b,L)||1e-6,R=(P-d[y+2])/P*d[y+3],C=d[y]<h,A=d[y+1]<h,w=C?0:A?1:.5,U=A?0:C?1:.5;a[S]+=v*R*w,a[S+1]+=b*R*w,a[S+2]+=L*R*w,a[E]-=v*R*U,a[E+1]-=b*R*U,a[E+2]-=L*R*U}for(let y=h;y<c;y++){let S=y*3;for(let E=0;E<s.length;E+=4){let v=a[S]-s[E],b=a[S+1]-s[E+1],L=a[S+2]-s[E+2],P=s[E+3],R=v*v+b*b+L*L;if(R<P*P){let C=Math.sqrt(R),A=C>1e-6?v/C:0,w=C>1e-6?b/C:0,U=C>1e-6?L/C:1,F=P-C,O=A*F,H=w*F,G=U*F;a[S]+=O,a[S+1]+=H,a[S+2]+=G,l[S]+=O,l[S+1]+=H,l[S+2]+=G;let q=Math.min(0,(a[S]-l[S])*A+(a[S+1]-l[S+1])*w+(a[S+2]-l[S+2])*U);l[S]+=A*q,l[S+1]+=w*q,l[S+2]+=U*q}}a[S+1]<r&&(a[S+1]=r,l[S+1]=Math.min(l[S+1],r))}}}this.mesh.geometry.attributes.position.needsUpdate=!0,this.mesh.geometry.computeVertexNormals()}};function Ly(i){let e=document.createElement("canvas");e.width=128,e.height=512;let t=e.getContext("2d");t.fillStyle="#f0e9db",t.fillRect(0,0,e.width,e.height),t.strokeStyle="rgba(116, 86, 34, 0.1)",t.lineWidth=1,t.beginPath();for(let s=1;s<e.width;s+=4)t.moveTo(s,0),t.lineTo(s,e.height);for(let s=1;s<e.height;s+=4)t.moveTo(0,s),t.lineTo(e.width,s);t.stroke(),t.fillStyle="rgba(119, 86, 30, 0.2)",t.fillRect(3,0,2,e.height),t.fillRect(e.width-5,0,2,e.height),t.strokeStyle="#fff9e9",t.lineWidth=1.5,t.setLineDash([4,5]),t.beginPath();for(let s of[8,e.width-8])t.moveTo(s,0),t.lineTo(s,e.height);t.moveTo(8,e.height-12),t.lineTo(e.width-8,e.height-12),t.stroke();let n=new si(e);return n.colorSpace=rn,n.anisotropy=Math.min(4,i.capabilities.getMaxAnisotropy()),n}function Rp(i){let t=(re=>new Lt(re))({color:15776058,map:Ly(i.renderer),roughness:.74,side:Nt}),n=be.CAT,s=n.y,r=1.18,o=0,a=Bt(n.x,s-.012,n.z);a.rotation.y=.2,a.scale.setScalar(r),i.scene.add(a);let l=Ap({quality:i.Q.low?"low":"mid",scarfMaterial:t}),{torso:c,head:h,legs:f,tailFur:d}=l,u=l.ears.map((re,pe)=>({e:re,s:pe*2-1,sp:new wt(0,90,.28)}));a.add(c);let m=new xt(new un(1.07,.84).rotateX(-Math.PI/2),new Ht({color:4269883,transparent:!0,opacity:.68,depthWrite:!1,map:i.tex.glow}));m.position.set(0,.015,-.034),a.add(m);let x=26,g=20,p=x-1,_=p*g,M=_+1,y=new ct,S=new Float32Array((M+1)*3),E=[],v=new Float32Array(x*3),b=new Float32Array(x);for(let re=0;re<p-1;re++)for(let pe=0;pe<g;pe++){let N=re*g+pe,T=re*g+(pe+1)%g,Z=N+g,de=T+g;E.push(N,T,Z,T,de,Z)}for(let re=0;re<g;re++)E.push((p-1)*g+re,(p-1)*g+(re+1)%g,_),E.push(M,(re+1)%g,re);y.setAttribute("position",new bt(S,3)),y.setIndex(E);let L=new Float32Array(S.length);for(let re=0;re<M+1;re++){let pe=re===M?0:Math.floor(re/g)/(x-1);new ve(15701586).lerp(new ve(12277293),.57*Math.pow(.5+.5*Math.sin(24*pe),5)).lerp(new ve(16772566),Ae(.69,.78,pe)).toArray(L,3*re)}y.setAttribute("color",new bt(L,3));let P=new xt(y,d);P.name="Cat tail",P.frustumCulled=!1,a.add(P);let R=new D,C=new D,A=new D;P.castShadow=!0;let w=(re,pe,N)=>new D(re,pe,N),U=new Uc({cols:7,rows:21,material:t,windK:6.2,gravity:3.4,drag:.02,lift:.5,scale:r,rest:(re,pe)=>w(-.11+re/6*.12,.418-pe/20*.56,.19+pe/20*.168)}),F=new Uc({cols:7,rows:17,material:t,windK:6.2,gravity:3.4,drag:.02,lift:.5,scale:r,rest:(re,pe)=>w(-.03+re/6*.12,.414-pe/16*.42,.202+pe/16*.14)});U.mesh.name="Scarf tail A",F.mesh.name="Scarf tail B",U.mesh.receiveShadow=F.mesh.receiveShadow=!1,i.scene.add(U.mesh,F.mesh);let O=[[h,0,0,0,.29],[c,0,.44,-.02,.2],[c,0,.27,.02,.252],[c,.17,.14,.05,.16],[c,-.17,.14,.05,.16]],H=new Float32Array((O.length+x)*4),G=new D,q=()=>{O.forEach(([re,pe,N,T,Z],de)=>{G.set(pe,N,T),re.localToWorld(G),H[de*4]=G.x,H[de*4+1]=G.y,H[de*4+2]=G.z,H[de*4+3]=Z*r+.008});for(let re=0;re<x;re++){G.fromArray(v,re*3).applyMatrix4(a.matrixWorld);let pe=(O.length+re)*4;H[pe]=G.x,H[pe+1]=G.y,H[pe+2]=G.z,H[pe+3]=b[re]*r+.012}return H},J=i.mat,W=new dt,j=new dt;W.add(j),i.scene.add(W),j.add($(new It(.1,24,16),J.white),$(new et(.108,.012,8,32).rotateX(Math.PI/2),J.blue)),j.add($(new It(.088,20,12,0,qe,0,.75).rotateX(-Math.PI/2),J.canopy,0,.005,-.022));let X=Zt(i,16765503,.13,3.4);X.position.set(0,.01,-.115),j.add(X);for(let re of[-1,1]){let pe=$(new hs(.026,.085,10),J.white,re*.07,.105,.02);pe.rotation.z=-re*.5,j.add(pe)}let ce=Zt(i,16767392,.3,.5);ce.position.y=-.1,j.add(ce),W.traverse(re=>{re.isMesh&&(re.castShadow=re.receiveShadow=!0)}),Gt(j);let ge=new Ac(w(n.x-.7,s+1.6,n.z+.1),26,.5),he=new wt(0,12,.6),ue=new wt(0,5,.6),Te=new wt(0,3,1),nt=new wt(0,12,.72),Le=new wt(.05,12,.72),Ke=new wt(0,8,.6),Ze=new wt(0,5,.9),le=new wt(0,15,.58),we=new wt(0,5,.9),Ee=new wt(0,30,.5),Re=new wt(0,40,.35),Me=new D,Qe=new D,Be=new D,Je=new D,it=new D,mt=0,z=0,Mt=2.5,rt=1.5,_t=0,Se=new Kn(16774890,7,8,2);$e(i,Se,"color",16774890,16770246),$e(i,Se,"intensity",7,9),Se.name="Cat soft key",Se.position.set(n.x-1.4,s+2.1,n.z+2.3);let ut=new Kn(16775406,1.8,6,2);$e(i,ut,"color",16775406,15002367),$e(i,ut,"intensity",1.8,2.5),ut.name="Cat soft fill",ut.position.set(n.x+1.6,s+1.5,n.z-1.8),i.scene.add(Se,ut),i.hero={obj:a,head:h,tail:P,scarves:[U.mesh,F.mesh],clothColliders:H},i.updaters.push((re,pe)=>{let N=i.uGust.value,T=Te.step(ht(re*.085,1),pe),Z=Math.sin(re*1.7),de=ht(re*.11,3)*.36-.02,oe=.2+ht(re*.09,4)*.1,V=0;if(i.catClose&&(de=-.5+ht(re*.2,4)*.15,oe=.34+ht(re*.2,8)*.08),i.flyby&&i.flyby.active){h.getWorldPosition(Qe),Be.subVectors(i.flyby.pos,Qe);let Fe=a.rotation.y,He=Be.x*Math.cos(Fe)-Be.z*Math.sin(Fe),Ce=Be.x*Math.sin(Fe)+Be.z*Math.cos(Fe);de=tt(Math.atan2(-He,-Ce),-1.9,1.9),oe=tt(Math.atan2(Be.y,Math.hypot(He,Ce)),-.3,.85),V=1}V&&!_t&&(Re.v+=2.2),_t=V;let se=we.step(V,pe),Y=Re.step(0,pe);c.scale.set(1+Z*.012-Y*.05,1+Z*.008+Y*.08,1+Z*.02-Y*.05),c.rotation.set(-.03-N*.05,Ze.step(de*.22,pe),T*.03),h.rotation.set(Le.step(oe*.8,pe),nt.step(de-Ze.x,pe),Ke.step(ht(re*.17,6)*.14+(V?.12*Math.sign(de||1):0),pe),"YXZ"),rt-=pe,rt<0&&(rt=1.2+i.rand()*4.5,u[i.rand()<.5?0:1].sp.v+=9);let K=Ee.step(V*.28-N*.3,pe);for(let Fe of u){let He=Fe.sp.step(0,pe);Fe.e.rotation.set(-K-Math.abs(He)*.35,0,-Fe.s*(He*.4-N*.12))}Mt-=pe,Mt<0&&(Mt=2+i.rand()*4,z=.16),z=Math.max(0,z-pe);let fe=z>0?Math.abs(z/.16-.5)*2:1,B=Ae(0,.76,1-Math.abs(re%32-19.4)/1.17)*(1-se),ie=tt(-1.9*(de-h.rotation.y-Ze.x)+ht(re*.57,15)*.32,-1,1),ee=tt(1.7*(oe-h.rotation.x)+ht(re*.47,21)*.23,-1,1);l.expression(fe,0,B,ie,ee,0,.34+se*.48),h.rotation.x+=B*.22;let xe=le.step(V,pe);f[0].rotation.set(ht(re*.3,7)*.03,0,0),f[1].rotation.set(xe*2.1+xe*Math.sin(re*7)*.12,0,xe*.25),mt+=pe*at(1.5,6,se);let _e=at(.3+.5*Ae(-.3,.5,ht(re*.13,12)),1,se),[ye]=Ur(n.x,n.z,re,N);it.set(0,.1,.24),R.set(1,0,0);for(let Fe=0;Fe<x;Fe++){let He=Fe/(x-1),Ce=at(.75,1.72,Ae(0,.55,He))+He*He*He*.9,Tt=.69*Ae(.07,.75,He)+.72*_e*Math.pow(He,1.25)*Math.sin(mt-He*3.4)+ye*.12*He+T*.3*He;A.set(Math.sin(Tt),Math.sin(Ce)*Math.cos(Tt),Math.cos(Ce)*Math.cos(Tt)),C.crossVectors(A,R).normalize(),R.crossVectors(C,A).normalize();let Ne=at(.068,.089,Ae(0,.7,He))*(He>.82?Math.sqrt(Math.max(0,1-Math.pow((He-.82)/.18,2))):1)*(He<.06?.6+He*6.6:1);if(it.toArray(v,Fe*3),b[Fe]=Ne,Fe===0&&it.toArray(S,M*3),Fe===x-1){it.toArray(S,_*3);continue}for(let ke=0;ke<g;ke++){let At=ke/g*qe,pn=Math.cos(At)*Ne,_n=Math.sin(At)*Ne,mn=(Fe*g+ke)*3;S[mn]=it.x+R.x*pn+C.x*_n,S[mn+1]=it.y+R.y*pn+C.y*_n,S[mn+2]=it.z+R.z*pn+C.z*_n}it.addScaledVector(A,.027)}y.attributes.position.needsUpdate=!0,y.computeVertexNormals(),a.updateMatrixWorld(!0);let[ze,Xe]=Ur(n.x,n.z,re,N);Me.set(ze*4.2,.25+N*.8,Xe*4.2);let me=s+o+.01;q(),U.step(pe,c.matrixWorld,Me,H,me,re+5),F.step(pe,c.matrixWorld,Me,H,me,re+9),Je.set(-.62+Math.sin(re*.4)*.16,1.02+Math.sin(re*.9)*.05+V*.4,.06+Math.cos(re*.31)*.14),a.localToWorld(Je),W.position.copy(ge.step(Je,pe)),W.rotation.y=a.rotation.y+he.step(nt.x+Ze.x+Math.sin(re*.5)*.3,pe)+ue.step(V*qe,pe),j.rotation.x=-Le.x*.8+tt(ge.v.z*.25,-.5,.5),j.rotation.z=tt(-ge.v.x*.3,-.5,.5),sn(X,Math.sin(re*.7+1)>.992?.1:1),sn(ce,.8+.2*Math.sin(re*8)),i.uPush.value[1].set(n.x,n.z,1.5,.55)})}function Ny(i,e){let t=new dt;t.add($(hi([{z:2.9,w:.08,h:.08},{z:2.1,w:.62,h:.42},{z:.4,w:.93,h:.65},{z:-1.6,w:.83,h:.52},{z:-2.4,w:.43,h:.32}],16,3),e)),t.add($(hi([{z:1.85,w:.08,h:.04,y:.34},{z:.95,w:.52,h:.26,y:.52,e:3},{z:-.45,w:.55,h:.2,y:.55,e:3},{z:-1.15,w:.12,h:.035,y:.47}],12,3),i.canopy));let n=Vn([[.7,.9],[2.8,-.8],[2.6,-1.5],[.7,-1.5]],.09,.025),s=Vn([[.28,-1.63],[1.35,-2.03],[1.25,-2.49],[.25,-2.33]],.07,.02),r=hi([{z:-.42,w:.23,h:.23},{z:-.72,w:.31,h:.29},{z:-1.65,w:.29,h:.27},{z:-2.25,w:.22,h:.22}],12,2);for(let o of[-1,1]){let a=$(n,e,0,-.2,0);a.scale.x=o,t.add(a);let l=$(s,e,0,.25,0);l.scale.x=o,t.add(l),t.add($(r,e,o*1.4,-.15,0)),t.add($(new $i(.22,12),i.canopy,o*1.4,-.15,-.415)),t.add($(new et(.22,.035,6,16),i.goldSoft,o*1.4,-.15,-2.25))}return t.add($(Vn([[.28,-.82],[1.2,-1.94],[1.18,-2.18],[.26,-2.38]],.1,.018).rotateZ(Math.PI/2),e)),t.add($(Vn([[.55,-1.145],[1.17,-1.9],[1.17,-1.98],[.55,-1.225]],.115,.008).rotateZ(Math.PI/2),i.goldSoft)),Gt(t)}function Uy(i,e){let t=new dt;t.add($(yt(2,.85,10.8,.2),i.canopy,0,-.45,0)),t.add($(yt(3.4,1.2,2.4,.3),e,0,.1,4.35)),t.add($(yt(2.65,.43,.1,.05),i.canopy,0,.38,5.57));for(let n of[-2.8,0,2.55])t.add($(yt(3.6,1.85,2.2,.16),e,0,.75,n)),t.add($(yt(3.72,.1,.18,.03),i.goldSoft,0,1.69,n));for(let n of[-1,1])t.add($(yt(.5,.4,7.1,.1),i.goldSoft,n*2.35,-.1,-.9)),t.add($(Et(.56,.67,4.7,16).rotateX(Math.PI/2),e,n*2.75,-.25,-1.8)),t.add($(new et(.58,.08,6,20),i.canopy,n*2.75,-.25,-4.2));return Gt(t)}function Fy(i){let e=new dt;e.add($(new It(.9,32,24),i.white)),e.add($(new et(.972,.09,10,48).rotateX(Math.PI/2),i.goldSoft));let t=new Ns([[0,-.6],[.08,-.5],[.18,-.37],[.25,-.24],[.27,-.145],[.265,-.105],[.235,-.05],[.19,.025],[.14,.1],[.085,.166],[.045,.207],[.022,.225],[0,.232]].map(([n,s])=>new ae(n,s)),28).scale(1,1,.65);for(let n of[-1,1]){let s=$(t,i.white,n*.55,.895,.13);s.rotation.z=-n*.15,e.add(s)}return Gt(e)}function Cp(i){let e=i.mat,t=new dt,n={nav:1.15};$e(i,n,"nav",1.15,2),t.name="Exterior activity",i.scene.add(t);let s=new Lt({color:8560041,map:i.tex.panel,roughness:.42,metalness:.25}),r=new Lt({color:7440791,map:i.tex.panel,roughness:.5,metalness:.28}),o=1,a={commuters:i.Q.low?3:4,cargo:1,maintenance:i.Q.low?0:1},l=[{name:"water",z:-40,curve:5,altitude:1.15,span:58,period:54,direction:1},{name:"near-air",z:-43,curve:4,altitude:9.2,span:64,period:24,direction:1},{name:"far-air",z:-68,curve:6,altitude:16.2,span:82,period:36,direction:-1},{name:"courier",z:-54,curve:4,altitude:12.8,span:70,period:19,direction:-1}],c=[],h=(R,C,A)=>{let w=R.children.filter(U=>U.isMesh).map(U=>{let F=new Pt(U.geometry,U.material,C);return F.name=A,F.instanceMatrix.setUsage(ks),F.frustumCulled=!1,t.add(F),c.push(F),F});return{count:C,meshes:w}},f=h(Ny(e,s),a.commuters,"Commuter and water-skiff fleet"),d=h(Uy(e,r),a.cargo,"Cargo carriers"),u=a.maintenance?h(Fy(e),a.maintenance,"Maintenance craft"):null,m=[],x=[],g=(R,C,A,w,U,F)=>{let O={kind:R,fleet:C,index:A,scale:w,position:new D,heading:0,...F};return O.lights=U.map(([H,G,q,J,W])=>{let j={point:new D(H,G,q),color:J,radius:W,index:x.length,phase:A*.71};return x.push(j),j}),m.push(O),O};for(let R=0;R<a.commuters;R++){let C=R<o,A=R,w=l[A];g(C?"water-skiff":"commuter",f,R,C?1.03:A===3?.95:1.18,[[-1.4,-.15,-2.3,16763783,.22],[1.4,-.15,-2.3,16763783,.22],[0,.98,-1.65,12051684,.11]],{phase:A*.083+.09,period:w.period,lane:w,skiff:C})}for(let R=0;R<a.cargo;R++)g("cargo",d,R,.95+R%2*.1,[[-2.75,-.25,-4.25,16761985,.42],[2.75,-.25,-4.25,16761985,.42],[0,1.95,2.55,14083547,.18]],{phase:.12+R/a.cargo,period:70,lane:{z:-82,curve:7,altitude:6.3,span:90,direction:-1}});let p=[{centre:[-22,7.1,-37],radius:4.5},{centre:[5.5,12,-42],radius:3.2},{centre:[-6.5,6.7,-38],radius:3},{centre:[be.DOCK.x,11,be.DOCK.z+8],radius:12},{centre:[be.FALLS.x+18,22,be.FALLS.z+13],radius:5}];for(let R=0;R<a.maintenance;R++){let C=R*2,A=p[C];g("maintenance",u,R,C<3?1.15:1.05,[],{phase:C*2.2,period:23+C*5,centre:new D(...A.centre),radius:A.radius})}let _=new Pt(new It(1,8,6),new Ht({color:16777215}),x.length);_.name="Exterior navigation lights",_.instanceMatrix.setUsage(ks),_.frustumCulled=!1,t.add(_);let M=m.filter(R=>R.skiff),y=new Pt(new un(2.8,9).rotateX(-Math.PI/2),new Ht({map:i.tex.glow,color:13951968,transparent:!0,opacity:.2,depthWrite:!1,side:Nt}),M.length);$e(i,y.material,"opacity",.2,.1),y.name="Water-skiff wakes",y.instanceMatrix.setUsage(ks),y.frustumCulled=!1,t.add(y);let S=new on,E=new on,v=new ve,b=i.exterior={root:t,vehicles:m,counts:a,lanes:l,drawCalls:c.length+2,minRadius:1/0,time:0},L=R=>{for(let C of x)v.set(C.color).multiplyScalar(n.nav*(.9+.1*Math.sin(R*2.3+C.phase))),_.setColorAt(C.index,v);_.instanceColor.needsUpdate=!0},P=R=>{b.time=R,b.minRadius=1/0;let C=0;for(let A of m){let w,U=0,F,O=0;if(A.lane){let H=A.lane,G=(R/A.period+A.phase)%1,q=G*qe;A.position.set(H.direction*(G*2-1)*H.span,H.altitude+Math.sin(q*2)*(A.skiff?.045:.25),H.z+Math.sin(q)*H.curve),w=H.direction*H.span*2,F=Math.cos(q)*H.curve*qe,U=A.skiff?0:Math.cos(q*2)*Math.PI,O=A.skiff?0:Math.sin(q)*H.direction*(A.kind==="cargo"?.018:.055)}else{let H=R/A.period*qe+A.phase;A.position.set(A.centre.x+Math.sin(H)*A.radius,A.centre.y+Math.sin(H*2)*1.1,A.centre.z+Math.cos(H)*A.radius*.55),w=-Math.sin(H),F=-Math.cos(H),O=Math.sin(H*1.7)*.035}A.heading=Math.atan2(w,F),S.position.copy(A.position),S.rotation.set(-Math.atan2(U,Math.hypot(w,F)),A.heading,O,"YXZ"),S.scale.setScalar(A.scale),S.updateMatrix(),A.fleet.meshes.forEach(H=>H.setMatrixAt(A.index,S.matrix)),b.minRadius=Math.min(b.minRadius,Math.hypot(A.position.x,A.position.z));for(let H of A.lights)E.position.copy(H.point).applyMatrix4(S.matrix),E.rotation.set(0,0,0),E.scale.setScalar(H.radius*A.scale),E.updateMatrix(),_.setMatrixAt(H.index,E.matrix);A.skiff&&(E.position.set(A.position.x-Math.sin(A.heading)*6.2,.065,A.position.z-Math.cos(A.heading)*6.2),E.rotation.set(0,A.heading,0),E.scale.set(1,1,.9+Math.sin(R*1.4+A.index)*.08),E.updateMatrix(),y.setMatrixAt(C++,E.matrix))}c.forEach(A=>{A.instanceMatrix.needsUpdate=!0}),L(R),_.instanceMatrix.needsUpdate=y.instanceMatrix.needsUpdate=!0};return P(0),i.updaters.push(P),i.moodBindings.push(()=>L(i.uTime.value)),b}function Pp(i){let e=i.mat,t=be.DAIS,n=Bt(t.x,0,t.z);n.name="Marble workbench";let s=new Lt({color:15788247,roughness:.88,metalness:0}),r=new Lt({color:13222839,roughness:.86,metalness:0}),o=new Lt({color:16770491,roughness:.65,metalness:0,emissive:16766624,emissiveIntensity:.12});$e(i,o,"emissiveIntensity",.12,.45);let a=(S,E,v,b,L=e.goldSoft,P=8)=>{let R=new D(...E),C=new D(...v),A=C.clone().sub(R),w=$(Et(b,b,A.length(),P),L);return w.position.copy(R).add(C).multiplyScalar(.5),w.quaternion.setFromUnitVectors(new D(0,1,0),A.normalize()),S.add(w),w};n.add($(en([[t.r-.02,t.y-.07],[t.r+.018,t.y-.045],[t.r+.018,t.y-.025],[t.r-.018,t.y],[t.r-.05,t.y],[t.r-.02,t.y-.07]],96),e.marble));for(let S=0;S<12;S++){let E=(S+.5)*Math.PI/6,v=3.69,b=$(new Zn(.012,.003,1.06),r,Math.sin(E)*v,t.y+.0015,Math.cos(E)*v);b.rotation.y=E,n.add(b)}let l=new Hn;l.moveTo(-2.5,1.9),l.bezierCurveTo(-1.25,2.72,1.25,2.72,2.5,1.9),l.lineTo(2.6,2.76),l.bezierCurveTo(1.3,3.62,-1.3,3.62,-2.6,2.76),l.closePath();let c=t.y+.91,h=.14,f=c+h+.018,d=new _i(l,{depth:h,bevelEnabled:!0,bevelSize:.022,bevelThickness:.018,bevelSegments:2,curveSegments:28}).rotateX(-Math.PI/2);n.add($(d,e.marble,0,c,0));for(let S of[-1.66,1.66])n.add($(en([[0,0],[.43,0],[.43,.055],[.36,.1],[0,.1]],24),e.marble,S,t.y,-2.67)),n.add($(Et(.27,.31,.73,24),e.marbleFlute,S,t.y+.465,-2.67)),n.add($(Et(.37,.3,.1,24),e.marble,S,t.y+.85,-2.67)),n.add($(Et(.315,.315,.017,24),e.goldSoft,S,t.y+.12,-2.67));let u=new Sr(new D(-2.5,f-.075,-1.9),new D(-1.25,f-.075,-2.72),new D(1.25,f-.075,-2.72),new D(2.5,f-.075,-1.9));n.add($(new yi(u,48,.009,6,!1),e.goldSoft));let m=Bt(-.25,f+.118,-2.96);m.rotation.x=.24,m.rotation.y=-.08,m.add($(yt(1.18,.032,.84,.012),e.seam)),m.add($(yt(1.13,.012,.79,.006),s,0,.022,0));for(let S of[-.39,.39])m.add($(yt(.085,.012,.045,.006),e.goldSoft,S,.035,-.365));let x=.031;for(let S of[.22,.31])m.add($(new et(S,.0018,4,48).rotateX(Math.PI/2),e.seam,0,x,0));a(m,[-.42,x,0],[.42,x,0],.0016,e.seam,4),a(m,[0,x,-.33],[0,x,.33],.0016,e.seam,4);let g=[[-.25,.08],[-.13,-.14],[.04,-.08],[.19,-.23],[.25,.03],[.1,.18]];for(let S=0;S<g.length;S++){let[E,v]=g[S];m.add($(Et(S%2?.008:.011,S%2?.008:.011,.0015,8),e.seam,E,x+.002,v)),S&&a(m,[g[S-1][0],x+.001,g[S-1][1]],[E,x+.001,v],.002,e.seam,4)}n.add(m),n.add($(yt(.82,.17,.095,.012),e.marble,-.25,f+.085,-3.27));let p=Bt(1.05,f,-2.8);p.rotation.y=-.17,p.add($(yt(.83,.055,.55,.035),e.marble,0,.028,0)),p.add($(yt(.73,.008,.45,.025),e.seam,0,.057,0)),a(p,[.04,.075,-.15],[-.13,.075,.17],.011),a(p,[.04,.075,-.15],[.23,.075,.17],.011),p.add($(Et(.028,.028,.014,12),e.goldSoft,.04,.077,-.15)),a(p,[-.27,.073,-.13],[-.27,.073,.16],.013),n.add(p);let _=Bt(-.3,f+.012,-2.54);_.rotation.y=.05,_.add($(yt(.63,.012,.065,.004),e.goldSoft));for(let S=0;S<17;S++)_.add($(new Zn(.0025,.001,S%4?.013:.025),e.seam,-.28+S*.035,.0068,-.015));n.add(_);let M=Bt(-1.55,f,-3.05);M.add($(en([[0,0],[.18,0],[.18,.035],[.14,.065],[0,.065]],24),e.marble)),a(M,[0,.055,0],[0,.61,0],.023),a(M,[0,.61,0],[.5,.78,.16],.02),M.add($(new It(.045,12,8),e.goldSoft,0,.61,0)),M.add($(en([[0,.18],[.065,.18],[.16,.035],[.18,0],[.165,0],[.065,.14],[0,.14]],24),e.marble,.5,.6,.16)),M.add($(new et(.174,.008,6,32).rotateX(Math.PI/2),e.goldSoft,.5,.605,.16)),M.add($(Et(.146,.146,.008,24),o,.5,.618,.16));let y=new Kn(16766881,.25,2.4,2);return $e(i,y,"intensity",.25,1.5),y.position.set(.5,.56,.16),M.add(y),n.add(M),kn(n,!0,!0),i.scene.add(Gt(n)),n}var Oc=0,Oy=1,By=new D,Ip=new Uo,Su=new Ln,Dp=new D,Fc=new mi,Bc=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new zc,this.unassigned=new zc,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new bu(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,a=r.count;o<a;o++){let l=new D;l.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),t.push(l)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,s=t.length;n<s;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,s=-1/0,r=1/0;for(let o=0,a=n.length;o<a;o++){let l=n[o],c=l.distanceToPoint(e.origin),h=l.normal.dot(e.direction);if(c>0&&h>=0)return null;let f=h!==0?-c/h:0;if(!(f<=0)&&(h>0?r=Math.min(f,r):s=Math.max(f,s),s>r))return null}return s!==-1/0?e.at(s,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,By)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(e.next!==null&&e.next.face===t?t.outside=e.next:t.outside=null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0)if(t===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;t.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,t):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,s=this.tolerance,r=null;for(let o=0;o<e.length;o++){let a=e[o];if(a.mark===Oc){let l=a.distanceToPoint(t.point);if(l>s&&(s=l,r=a),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(t,r),t=n}while(t!==null)}return this}_computeExtremes(){let e=new D,t=new D,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let a=this.vertices[r],l=a.point;for(let c=0;c<3;c++)l.getComponent(c)<e.getComponent(c)&&(e.setComponent(c,l.getComponent(c)),n[c]=a);for(let c=0;c<3;c++)l.getComponent(c)>t.getComponent(c)&&(t.setComponent(c,l.getComponent(c)),s[c]=a)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:s}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,s=t.max,r=0,o=0;for(let d=0;d<3;d++){let u=s[d].point.getComponent(d)-n[d].point.getComponent(d);u>r&&(r=u,o=d)}let a=n[o],l=s[o],c,h;r=0,Ip.set(a.point,l.point);for(let d=0,u=this.vertices.length;d<u;d++){let m=e[d];if(m!==a&&m!==l){Ip.closestPointToPoint(m.point,!0,Dp);let x=Dp.distanceToSquared(m.point);x>r&&(r=x,c=m)}}r=-1,Su.setFromCoplanarPoints(a.point,l.point,c.point);for(let d=0,u=this.vertices.length;d<u;d++){let m=e[d];if(m!==a&&m!==l&&m!==c){let x=Math.abs(Su.distanceToPoint(m.point));x>r&&(r=x,h=m)}}let f=[];if(Su.distanceToPoint(h.point)<0){f.push(wi.create(a,l,c),wi.create(h,l,a),wi.create(h,c,l),wi.create(h,a,c));for(let d=0;d<3;d++){let u=(d+1)%3;f[d+1].getEdge(2).setTwin(f[0].getEdge(u)),f[d+1].getEdge(1).setTwin(f[u+1].getEdge(0))}}else{f.push(wi.create(a,c,l),wi.create(h,a,l),wi.create(h,l,c),wi.create(h,c,a));for(let d=0;d<3;d++){let u=(d+1)%3;f[d+1].getEdge(2).setTwin(f[0].getEdge((3-d)%3)),f[d+1].getEdge(0).setTwin(f[u+1].getEdge(1))}}for(let d=0;d<4;d++)this.faces.push(f[d]);for(let d=0,u=e.length;d<u;d++){let m=e[d];if(m!==a&&m!==l&&m!==c&&m!==h){r=this.tolerance;let x=null;for(let g=0;g<4;g++){let p=this.faces[g].distanceToPoint(m.point);p>r&&(r=p,x=this.faces[g])}x!==null&&this._addVertexToFace(m,x)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Oc&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>t&&(t=r,e=s),s=s.next}while(s!==null&&s.face===n);return e}}_computeHorizon(e,t,n,s){this._deleteFaceVertices(n),n.mark=Oy;let r;t===null?r=t=n.getEdge(0):r=t.next;do{let o=r.twin,a=o.face;a.mark===Oc&&(a.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,o,a,s):s.push(r)),r=r.next}while(r!==t);return this}_addAdjoiningFace(e,t){let n=wi.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,s=null;for(let r=0;r<t.length;r++){let o=t[r],a=this._addAdjoiningFace(e,o);n===null?n=a:a.next.setTwin(s),this.newFaces.push(a.face),s=a}return n.next.setTwin(s),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},wi=class i{constructor(){this.normal=new D,this.midpoint=new D,this.area=0,this.constant=0,this.outside=null,this.mark=Oc,this.edge=null}static create(e,t,n){let s=new i,r=new ua(e,s),o=new ua(t,s),a=new ua(n,s);return r.next=a.prev=o,o.next=r.prev=a,a.next=o.prev=r,s.edge=r,s.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return Fc.set(e.point,t.point,n.point),Fc.getNormal(this.normal),Fc.getMidpoint(this.midpoint),this.area=Fc.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},ua=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceTo(e.point):-1}lengthSquared(){let e=this.head(),t=this.tail();return t!==null?t.point.distanceToSquared(e.point):-1}setTwin(e){return this.twin=e,e.twin=this,this}},bu=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},zc=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}};var Hc=class extends ct{constructor(e=[]){super();let t=[],n=[],r=new Bc().setFromPoints(e).faces;for(let o=0;o<r.length;o++){let a=r[o],l=a.edge;do{let c=l.head().point;t.push(c.x,c.y,c.z),n.push(a.normal.x,a.normal.y,a.normal.z),l=l.next}while(l!==a.edge)}this.setAttribute("position",new Ie(t,3)),this.setAttribute("normal",new Ie(n,3))}};var Lp=(i,e,t,n)=>{let s=[i/2,e/2,t/2],r=[];for(let a of[-1,1])for(let l of[-1,1])for(let c of[-1,1])for(let h=0;h<3;h++)r.push(new D(...s.map((f,d)=>[a,l,c][d]*(f-(d===h?0:n)))));let o=new Hc(r);return o.setAttribute("uv",new bt(new Float32Array(o.attributes.position.count*2),2)),o},da=i=>{let e=i.map(n=>(n.attributes.color||n.setAttribute("color",new bt(new Float32Array(n.attributes.position.count*3).fill(1),3)),n.index?n.toNonIndexed():n)),t=Bn(e,!1);return t.computeBoundingSphere(),t},wu=(i,e,t)=>new yi(new vi(i.map(n=>new D(...n))),t?10:16,e,4,!1);function Eu(i,e,t,n){let s=n?8:12,r=[],o=[],a=[],l=[[-1,0],[-.62,.62],[0,1],[.62,.62],[1,0],[.62,-.18],[0,-.18],[-.62,-.18]];for(let h=0;h<=s;h++){let f=h/s,d=f===1?.015:.16+Math.pow(Math.sin(Math.PI*f),.66)*.84,u=i*.5*d*(.82+.18*Math.cos(f*Math.PI*10)),m=e*(.025*f+.1*f**3);for(let[x,g]of l){r.push(x*u,f*e,m+g*(t+i*.13*Math.sin(f*Math.PI)));let p=(g<0?.81:.93+g*.07)-.065*(1-f)**3;a.push(p,p,p)}if(h<s)for(let x=0;x<8;x++){let g=h*8+x,p=h*8+(x+1)%8;o.push(g,p,g+8,p,p+8,g+8)}}for(let h=1;h<7;h++)o.push(0,h+1,h),o.push(s*8,s*8+h,s*8+h+1);let c=new ct;return c.setAttribute("position",new Ie(r,3)),c.setAttribute("color",new Ie(a,3)),c.setAttribute("uv",new bt(new Float32Array(r.length/3*2),2)),c.setIndex(o),c.computeVertexNormals(),c}function Np(i,e){let n=[],s=new It(1,e?6:8,e?4:5),r=s.attributes.position,o=new Float32Array(r.count*3);for(let a=0;a<r.count;a++){let l=r.getY(a),c=.72+.28*l,h=.9+.1*r.getZ(a)-.035*(1-l)*.5;o.set([h,h,h],a*3),r.setXYZ(a,r.getX(a)*i*.27*c,(l+1)*i*.4,r.getZ(a)*i*.16)}s.setAttribute("color",new bt(o,3)),s.computeVertexNormals();for(let a=0;a<6;a++)n.push(s.clone().translate(0,i*.08,i*.07).rotateZ(a/6*qe));return n.push(new $n(i*.24,i*.29,i*.16,12).rotateX(Math.PI/2).translate(0,0,i*.2)),n.push(new et(i,i*.055,4,e?16:24)),da(n)}function Up(i,e){let t=[],n=e?18:30;for(let s=0;s<=n;s++){let r=s/n,o=r*Math.PI*2.15,a=i*(1-r*.84);t.push([Math.cos(o)*a,Math.sin(o)*a,Math.sin(r*Math.PI)*i*.13])}return wu(t,i*.14,e)}function Fp(i){let e=i.mat,t=!!i.Q.low,n=be.ROTUNDA.r,s=be.ROTUNDA.bays,r=qe/s,o=i.dome?.capY??be.WALK.y+6.42,a=i.dome?.spring??o+.62,l=i.dome?.wallTop??a+3.85,c=i.dome?.ra??2.75,h=n*Math.cos(r/2),f=e.marbleWall.clone(),d=e.goldSoft;f.onBeforeCompile=e.marbleWall.onBeforeCompile,f.customProgramCacheKey=e.marbleWall.customProgramCacheKey,f.vertexColors=!0,f.roughness=Math.min(.72,e.marbleWall.roughness+.035),$e(i,f,"roughness",.495,.645),$e(i,f,"envMapIntensity",.35*st.day.env,.35*st.night.env);let u=new dt;u.name="Carved architectural ornament",i.scene.add(u);let m=new je,x=(W,j,X,ce)=>{j.vertexColors&&!W.attributes.color&&W.setAttribute("color",new bt(new Float32Array(W.attributes.position.count*3).fill(1),3));let ge=new Pt(W,j,X);for(let he=0;he<X;he++){let[ue,Te,nt,Le]=ce(he);m.makeRotationY(Le),m.setPosition(ue,Te,nt),ge.setMatrixAt(he,m)}return ge.receiveShadow=!0,ge.frustumCulled=!1,u.add(ge),ge},g=W=>{let j=W*r;return[Math.sin(j)*h,0,Math.cos(j)*h,j]},p=[],_=[],M=[],y=[];for(let[W,j,X]of[[c+.19,.055,-.54],[c+.36,.033,-.535]])M.push(new et(W,j,5,t?24:36,Math.PI).translate(0,a,X));let S=t?13:19;for(let W=0;W<S;W++){let j=(W+.5)/S*Math.PI;M.push(Lp(.115,.18,.055,.015).rotateZ(j-Math.PI/2).translate(Math.cos(j)*(c+.285),a+Math.sin(j)*(c+.285),-.535))}y.push(new et(c+.4,.009,4,t?36:56,Math.PI).translate(0,a,-.537));let E=Np(.27,t),v=Eu(.24,.63,.045,t);for(let W of[-1,1]){M.push(E.clone().rotateY(Math.PI).translate(W*2.42,a+2.68,-.52)),M.push(wu([[W*.65,a+3.3,-.55],[W*1.3,a+3.15,-.58],[W*1.72,a+2.81,-.56],[W*2.14,a+2.67,-.55]],.026,t));for(let[j,X,ce]of[[1.25,2.91,-.7],[1.73,2.65,.7],[2.75,1.95,-.26]])M.push(v.clone().rotateY(Math.PI).rotateZ(W*ce).translate(W*j,a+X,-.52));y.push(new et(.09,.008,4,20).translate(W*2.42,a+2.68,-.6))}x(da(M),f,s,g),x(da(y),d,s,g);let b=[],L=t?6:8,P=Eu(.33,.59,.047,t),R=P.attributes.position;for(let W=0;W<R.count;W++)R.setZ(W,R.getZ(W)+Math.max(0,R.getY(W))*.36);P.computeVertexNormals();for(let W=0;W<L;W++){let j=W/L*qe;b.push(P.clone().translate(0,o-.015,.47).rotateY(j))}let C=Up(.145,t),A=t?2:4;for(let W=0;W<A;W++)for(let j of[-1,1])b.push(C.clone().rotateZ(j<0?Math.PI:0).translate(j*.25,o+.39,.65).rotateY(W/A*qe));b.push(new et(.51,.028,4,24).rotateX(Math.PI/2).translate(0,o+.04,0)),x(da(b),f,s,W=>{let j=(W+.5)*r;return[Math.sin(j)*n,0,Math.cos(j)*n,j]});let w=s*(t?6:10),U=Lp(.27,.23,.23,.018);x(U,f,w,W=>{let j=(W+.5)/w*qe;return[Math.sin(j)*(n-.74),l+.19,Math.cos(j)*(n-.74),j]});let F=s*(t?2:3);x(Np(.19,t),f,F,W=>{let j=(W+.5)/F*qe;return[Math.sin(j)*(n-.99),l+.65,Math.cos(j)*(n-.99),j+Math.PI]});for(let[W,j,X]of[[n-.78,l+.38,.038],[n-1.04,l+.96,.03]])p.push(new et(W,X,6,t?112:192).rotateX(Math.PI/2).translate(0,j,0));let O=be.GLOBE,H=be.DAIS.y,G=Eu(.27,.51,.04,t),q=G.attributes.position;for(let W=0;W<q.count;W++)q.setZ(W,q.getZ(W)-Math.max(0,q.getY(W))*.32);G.computeVertexNormals();let J=t?8:12;for(let W=0;W<J;W++){let j=W/J*qe;p.push(G.clone().translate(0,.14,.68).rotateY(j).translate(O.x,H,O.z))}for(let W=0;W<4;W++){let j=W/4*qe;p.push(wu([[0,.58,.35],[0,.79,.49],[0,1.05,.57],[0,1.27,.58],[0,1.38,.62]],.047,t).rotateY(j).translate(O.x,H,O.z)),p.push(Up(.12,t).translate(0,1.05,.59).rotateY(j).translate(O.x,H,O.z))}p.push(new et(.81,.035,6,48).rotateX(Math.PI/2).translate(O.x,H+.13,O.z)),_.push(new et(.715,.011,5,48).rotateX(Math.PI/2).translate(O.x,H+.305,O.z)),_.push(new et(.585,.009,5,48).rotateX(Math.PI/2).translate(O.x,H+1.32,O.z));for(let[W,j]of[[p,f],[_,d]]){let X=new xt(da(W),j);X.receiveShadow=!0,X.castShadow=j===f&&!t,u.add(X)}return u}var fa=i=>(i.layers.set(1),i);function Op(i){let e=i.Q.low?200:560,t=new Float32Array(e*3),n=new Float32Array(e),s=i.rand;for(let l=0;l<e;l++)t[l*3]=s()*30,t[l*3+1]=s()*11,t[l*3+2]=s()*24,n[l]=s();let r=new ct;r.setAttribute("position",new bt(t,3)),r.setAttribute("aSeed",new bt(n,1));let o=new Xt({transparent:!0,depthWrite:!1,blending:bn,fog:!1,uniforms:{uTime:i.uTime,uGust:i.uGust,uNight:i.uNight,uOrg:{value:new D(-15,.2,-7)},uPx:{value:1}},vertexShader:`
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
      }`}),a=fa(new cs(r,o));a.frustumCulled=!1,a.renderOrder=7,i.scene.add(a),i.onResize.push((l,c,h)=>{o.uniforms.uPx.value=c*h*1.2})}function Bp(i){let e=i.Q.low?50:120,t=Math.round(e*.78),n=i.rand,s=y=>{let v=[],b=[],L=[],P=[];for(let C=0;C<=16;C++){let A=C/16,w=Math.sin(Math.PI*A),U=y?.045*Math.pow(w,.86)*(1+.018*Math.sin(A*Math.PI*16)):.058*Math.pow(w,.58)*(.62+.38*A);for(let F=0;F<=8;F++){let O=F/8,H=O*2-1,G=H*U*(1+.055*H*Math.sin(A*Math.PI)),q=(A-.5)*(y?.205:.17),J=y?.014*w*(1-Math.abs(H))+.012*A*A+.003*H*Math.sin(A*qe):.025*H*H*Math.sin(A*Math.PI*.9)+.016*A*A*A+.0025*Math.sin(A*Math.PI*5+H)*H*H;if(v.push(G,q,J),b.push(O,A),y){let W=Math.exp(-H*H*45)*w;L.push(.78+.18*A+W*.12,.83+.14*A+W*.1,.7+.24*A+W*.1)}else{let W=Math.abs(H)*w;L.push(at(.7,1,A),at(.49,.96,A)-W*.035,at(.66,.99,A))}}}for(let C=0;C<16;C++)for(let A=0;A<8;A++){let w=C*9+A,U=w+1,F=w+8+1,O=F+1;P.push(w,U,F,U,O,F)}let R=new ct;return R.setAttribute("position",new Ie(v,3)),R.setAttribute("uv",new Ie(b,2)),R.setAttribute("color",new Ie(L,3)),R.setIndex(P),R.computeVertexNormals(),R},r=y=>{let S=new us({color:16777215,vertexColors:!0,side:Nt,transparent:!0,opacity:y?.94:.88,depthWrite:!1,emissive:y?4282157:7819362,emissiveIntensity:.02,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2});return $e(i,S,"emissiveIntensity",.02,.08),S.forceSinglePass=!0,S},o=fa(new Pt(s(!1),r(!1),t)),a=fa(new Pt(s(!0),r(!0),e-t));o.name="Falling blossom petals",a.name="Falling vine leaves";for(let y of[o,a])y.frustumCulled=!1,y.instanceMatrix.setUsage(ks),i.scene.add(y);let l=[[],[]],c=new D,h=i.scene.children.find(y=>y.isMesh&&!y.isInstancedMesh&&y.geometry?.hasAttribute("aH")&&y.geometry?.hasAttribute("color"));if(h){h.updateMatrixWorld(!0);let y=h.geometry.getAttribute("position"),S=h.geometry.getAttribute("color"),E=h.geometry.getAttribute("aH");for(let v=0;v+3<y.count;v+=16){let b=E.getX(v);if(b<.22)continue;c.set(0,0,0);for(let P=0;P<4;P++)c.add(new D().fromBufferAttribute(y,v+P));if(c.multiplyScalar(.25).applyMatrix4(h.matrixWorld),c.z>be.CAM.z-2.5||c.y<3)continue;let L=S.getY(v)>S.getX(v)*1.08&&S.getY(v)>S.getZ(v)*1.12;l[L?1:0].push({x:c.x,y:c.y,z:c.z,flex:b})}}for(let y of l)if(!y.length)for(let S=0;S<18;S++){let E=(S+.5)/18*qe,v=be.ROTUNDA.r-1.15,b=Math.cos(E)*v;b<be.CAM.z-2.5&&y.push({x:Math.sin(E)*v,y:(i.dome?.wallTop||12)-2.7,z:b,flex:.6})}let f=[[16045540,15390453,16180953,15713493],[9678706,11647870,8234107,12699546]],d=[],u=new je,m=new Wt,x=new hn,g=new D,p=new D,_=new ve,M=(y,S,E=0)=>{let v=l[y.leaf?1:0],b=v[Math.floor(n()*v.length)],[L,P]=Ur(b.x*.35+b.y*.2,b.z*.35+b.y*.2,E,i.uGust.value),R=b.flex*b.flex*.5;if(y.x=b.x+L*R,y.y=b.y,y.z=b.z+P*R,y.vx=0,y.vy=0,y.vz=0,y.life=22+n()*16,y.ph=n()*90,y.sp=1.2+n()*2.4,y.size=.78+n()*.52,S){let C=n()*y.life*.9;y.y=Math.max(ta(y.x,y.z)+.04,y.y-C*.6),y.x+=Math.min(C,14)*.25,y.z-=Math.min(C,14)*.08,y.life-=C}};for(let y=0;y<e;y++){let S=y>=t,E=S?a:o,v=S?y-t:y,b={leaf:S,inst:E,index:v};M(b,!0),d.push(b);let L=f[S?1:0];E.setColorAt(v,_.set(L[Math.floor(n()*L.length)]))}i.updaters.push((y,S)=>{let E=i.uGust.value;for(let v of d){v.life-=S,v.life<0&&M(v,!1,y);let b=ta(v.x,v.z),L=v.y<=b+.041,[P,R]=Ur(v.x,v.z,y,E),C=1-Math.exp(-S*1.6);if(L)v.y=b+.04,v.vy=0,v.vx+=(P*.05-v.vx)*C,v.vz+=(R*.05-v.vz)*C,E>.6&&b>.1&&(v.y+=.06);else{let w=P*.7+Math.sin(y*1.3+v.ph)*.5,U=R*.7+Math.cos(y*1.1+v.ph)*.5,F=-.5+Math.sin(y*2.1+v.ph)*.4+E*.9;v.vx+=(w-v.vx)*C,v.vy+=(F-v.vy)*C,v.vz+=(U-v.vz)*C}v.x+=v.vx*S,v.y=Math.max(v.y+v.vy*S,ta(v.x,v.z)+.04),v.z+=v.vz*S;let A=tt(v.life/2.5);L?x.set(-Math.PI/2+Math.sin(y*.8+v.ph)*.05,0,v.ph+y*.03):x.set(y*v.sp+v.ph+Math.sin(y*v.sp*2.4+v.ph)*.28,y*v.sp*.7+v.ph*2+Math.atan2(v.vx,v.vz)*.25,v.ph+Math.sin(y*v.sp+v.ph)*.3+E*.3),m.setFromEuler(x),u.compose(p.set(v.x,v.y,v.z),m,g.setScalar(A*v.size)),v.inst.setMatrixAt(v.index,u)}o.instanceMatrix.needsUpdate=a.instanceMatrix.needsUpdate=!0})}function zp(i,e,t,n){let s=a=>{let l=new ct,c=t,h=[[0,0,.2],[0,0,-.16],[a*.55,0,.1],[a,0,-.1],[a*.5,0,-.1]].map(([f,d,u])=>[f*c,d,u*c]);return l.setAttribute("position",new Ie([h[0],h[1],h[2],h[1],h[4],h[2],h[2],h[4],h[3]].flat(),3)),l.computeVertexNormals(),l},r=new Pt(s(1),n,e),o=new Pt(s(-1),n,e);return r.frustumCulled=o.frustumCulled=!1,i.scene.add(r,o),[r,o]}function Hp(i){let e=i.Q.low?10:20,t=i.mood.name==="night"?ci(74031):i.rand,n=new Ht({color:16513266,side:Nt,transparent:!0,depthWrite:!1});$e(i,n,"opacity",1,0);let[s,r]=zp(i,e,1.1,n),o=[];for(let m=0;m<e;m++)o.push({ph:t()*.9-(m>e*.65?2.6:0),r:30+t()*24,h:t()*9,f:5.5+t()*2.5,s:t()*50});let a=new je,l=new Wt,c=new Wt,h=new hn(0,0,0,"YXZ"),f=new D,d=new D(1,1,1),u=new D(0,0,1);i.updaters.push(m=>{let x=-8+Math.sin(m*.05)*34,g=-150+Math.cos(m*.04)*26,p=13;for(let _=0;_<e;_++){let M=o[_],y=m*.2+M.ph+ht(m*.1,M.s)*.25,S=M.r+ht(m*.13,M.s+3)*9;f.set(x+Math.cos(y)*S,p+M.h+ht(m*.17,M.s+7)*4,g+Math.sin(y)*S*.75);let E=tt(ht(m*.22,M.s+11)*2+.4),v=Math.sin(m*M.f+M.s)*at(.75,.12,E)+.12;h.set(ht(m*.3,M.s)*.12,Math.atan2(-Math.sin(y),Math.cos(y)*.75),-.35),l.setFromEuler(h),c.setFromAxisAngle(u,v),a.compose(f,c.premultiply(l),d),s.setMatrixAt(_,a),c.setFromAxisAngle(u,-v),a.compose(f,c.premultiply(l),d),r.setMatrixAt(_,a)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0})}function Gp(i){let t=i.mood.name==="night"?ci(74032):i.rand,n=new us({color:16777215,emissive:16777215,emissiveIntensity:.3,side:Nt,transparent:!0,depthWrite:!1});$e(i,n,"opacity",1,0);let[s,r]=zp(i,6,.075,n);fa(s),fa(r);let o=new ve,a=[16765503,16777215,16771496,16774390,16777215,16765503],l=[];for(let p=0;p<6;p++)l.push({x:-3.5+t()*8,z:4.5+t()*6.5,s:t()*80}),s.setColorAt(p,o.set(a[p])),r.setColorAt(p,o);let c=new je,h=new Wt,f=new Wt,d=new hn(0,0,0,"YXZ"),u=new D,m=new D(1,1,1),x=new D(0,0,1),g=l.map(()=>new D);i.updaters.push(p=>{for(let _=0;_<6;_++){let M=l[_],y=M.x+ht(p*.23,M.s)*2.6+ht(p*1.1,M.s+2)*.35,S=M.z+ht(p*.19,M.s+5)*2.2+ht(p*1.3,M.s+9)*.3,E=tt(ht(p*.12,M.s+20)*3-1.2),v=ta(y,S)+at(.7+ht(p*.5,M.s+13)*.4+Math.abs(Math.sin(p*9+M.s))*.06,.1,E);u.set(y,v,S);let b=Math.atan2(y-g[_].x,S-g[_].z);g[_].copy(u);let L=at(Math.sin(p*22+M.s)*1+.35,1.1+Math.sin(p*2+M.s)*.25,E);d.set(-.25,b,0),h.setFromEuler(d),f.setFromAxisAngle(x,L),c.compose(u,f.premultiply(h),m),s.setMatrixAt(_,c),f.setFromAxisAngle(x,-L),c.compose(u,f.premultiply(h),m),r.setMatrixAt(_,c)}s.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0})}function kp(i){let e=i.Q.low?26:48,t=i.mood.name==="night"?i.rand:ci(74033),n=new Float32Array(e*3),s=new Float32Array(e*3),r=[];for(;r.length<e;){let l=t()*qe,c=5.5+t()*9.5,h=Math.sin(l)*c,f=Math.cos(l)*c*.9+1;Math.hypot(h-be.CAM.x,f-be.CAM.z)<5.5||r.push({x:h,z:f,y:.35+t()*t()*3.2,s:t()*90,f:.5+t()*.9})}let o=new ct;o.setAttribute("position",new bt(n,3)),o.setAttribute("color",new bt(s,3));let a=new cs(o,new ls({size:.1,map:i.tex.glow,vertexColors:!0,blending:bn,depthWrite:!1,transparent:!0,fog:!1}));$e(i,a.material,"opacity",0,1),a.frustumCulled=!1,a.renderOrder=7,i.scene.add(a),i.updaters.push(l=>{for(let c=0;c<e;c++){let h=r[c],f=c*3,d=Math.pow(Math.max(0,Math.sin(l*h.f+h.s)),3)*2.2+.12;n[f]=h.x+ht(l*.12,h.s)*1.3,n[f+1]=h.y+ht(l*.2,h.s+4)*.5+.3,n[f+2]=h.z+ht(l*.1,h.s+8)*1.3,s[f]=1*d,s[f+1]=.86*d,s[f+2]=.42*d}o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0})}var Br={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var ti=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},zy=new Fs(-1,1,1,-1,0,1),Tu=class extends ct{constructor(){super(),this.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ie([0,2,0,0,2,0],2))}},Hy=new Tu,_s=class{constructor(e){this._mesh=new xt(Hy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,zy)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ys=class extends ti{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Xt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fn.clone(e.uniforms),this.material=new Xt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new _s(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends ti{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Gc=class extends ti{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var kc=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ae);this._width=n.width,this._height=n.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:an}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ys(Br),this.copyPass.material.blending=Ji,this.timer=new No}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(o instanceof pa?n=!0:o instanceof Gc&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Vc=class extends ti{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ve}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Vp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ve(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var zr=class i extends ti{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ae(e.x,e.y):new ae(256,256),this.clearColor=new ve(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(r,o,{type:an,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let f=new jt(r,o,{type:an,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+h,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new jt(r,o,{type:an,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=Vp;this.highPassUniforms=Fn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Xt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fn.clone(Br.uniforms),this.blendMaterial=new Xt({uniforms:this.copyUniforms,vertexShader:Br.vertexShader,fragmentShader:Br.fragmentShader,premultipliedAlpha:!0,blending:bn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ve,this._oldClearAlpha=1,this._basic=new Ht,this._fsQuad=new _s(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new Xt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ae(.5,.5)},direction:{value:new ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}};zr.BlurDirectionX=new ae(1,0);zr.BlurDirectionY=new ae(0,1);var ma={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Wc=class extends ti{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fn.clone(ma.uniforms),this.material=new Er({name:ma.name,uniforms:this.uniforms,vertexShader:ma.vertexShader,fragmentShader:ma.fragmentShader}),this._fsQuad=new _s(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},St.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Fo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Bo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===zs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ho?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===zo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Wp={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ae(1/1024,1/512)}},vertexShader:`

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

		}`};var Xp="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",Gy=(i,e)=>({uniforms:{tDiffuse:{value:null},uSun:{value:new ae(.5,.5)},uK:{value:0},uAspect:{value:1},uThreshold:{value:e}},vertexShader:Xp,fragmentShader:`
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
    }`}),ky=()=>({uniforms:{tDiffuse:{value:null},uTime:{value:0},uFade:{value:0},uNight:{value:0},uRes:{value:new ae(1,1)}},vertexShader:Xp,fragmentShader:`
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
    }`});function qp(i){let{renderer:e,scene:t,camera:n,Q:s}=i,r=i.mood,o=new jt(4,4,{type:an,samples:s.msaa}),a=new kc(e,o);a.addPass(new Vc(t,n));let l=new ys(Gy(s.rays,r.rayThresh));a.addPass(l);let c=new zr(new ae(256,256),r.bloom[0],r.bloom[1],r.bloom[2]);a.addPass(c),a.addPass(new Wc);let h=new ys(Wp);h.enabled=s.msaa===0,a.addPass(h);let f=new ys(ky());f.uniforms.uNight=i.uNight,a.addPass(f);let d=()=>{let g=i.uNight.value,p=oi.lerp;c.strength=p(st.day.bloom[0],st.night.bloom[0],g),c.radius=p(st.day.bloom[1],st.night.bloom[1],g),c.threshold=p(st.day.bloom[2],st.night.bloom[2],g),l.uniforms.uThreshold.value=p(st.day.rayThresh,st.night.rayThresh,g)};i.moodBindings.push(d),d();let u=new D,m=new D,x=s.rays>0;return{composer:a,fin:f,ray:l,bloom:c,resize(g,p,_){a.setPixelRatio(_),a.setSize(g,p),f.uniforms.uRes.value.set(g*_,p*_),h.uniforms.resolution.value.set(1/(g*_),1/(p*_)),l.uniforms.uAspect.value=g/p},render(g){n.getWorldDirection(m),u.copy(Fi).multiplyScalar(2e3).add(n.position).project(n);let p=m.dot(Fi),_=Math.max(Math.abs(u.x),Math.abs(u.y));l.uniforms.uSun.value.set(u.x*.5+.5,u.y*.5+.5),l.uniforms.uK.value=p>.2?oi.lerp(st.day.rays,st.night.rays,i.uNight.value)*oi.smoothstep(1.7-_,0,.7):0,l.enabled=s.rays>0&&(x||l.uniforms.uK.value>.002),f.uniforms.uTime.value=g,a.render(),x=!1}}}var Vy={high:{vines:1,shadow:4096,msaa:4,dpr:1.75,rays:28,mirror:.7},mid:{vines:.8,shadow:2048,msaa:4,dpr:1.25,rays:22,mirror:.5},low:{vines:.55,shadow:1024,msaa:0,dpr:1.5,rays:14,mirror:.35,low:!0}},Yp=i=>i==="garden"||i==="cat"||i==="globe";function bw(i,e={}){let t;try{t=new vc({canvas:i,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"})}catch{return null}if(!t.capabilities.isWebGL2)return t.dispose(),null;let n={disposed:!1,raf:0,timer:0,cleanups:[]},s=(a,l)=>{n.disposed||i.dispatchEvent(new CustomEvent(a,{detail:l,bubbles:!0}))},r={skip(){n.disposed||(e.intro=0)},setPaused(){},reframe(){},setMood(a){!n.disposed&&(a==="day"||a==="night")&&(e.time=a)},paused:!1,state:"loading",dispose(){if(!n.disposed){n.disposed=!0,r.state="disposed",r.paused=!0,cancelAnimationFrame(n.raf),clearTimeout(n.timer);for(let a of n.cleanups)a();n.cleanups.length=0,t.dispose(),t.forceContextLoss()}}};r.view="garden",r.setView=a=>{!n.disposed&&Yp(a)&&(r.view=a)};let o=async()=>{if(!n.disposed)try{await Kf(e.marble),n.disposed||Wy(i,t,e,s,r,n)}catch(a){console.warn("[world]",a),s("world:fail")}};return e.manual?o():n.raf=requestAnimationFrame(()=>{n.timer=setTimeout(o,0)}),r}function Wy(i,e,t,n,s,r){let o=matchMedia("(pointer: coarse)").matches,a=Math.min(innerWidth,innerHeight)<700,l=t.quality||(o||a?"low":(navigator.hardwareConcurrency||4)>=8?"high":"mid"),c={...Vy[l]},h=!!t.reducedMotion,f=!!t.manual,d=Math.min(window.devicePixelRatio||1,c.dpr);e.setPixelRatio(d),e.shadowMap.enabled=!0,e.shadowMap.type=Os,e.toneMapping=zs;let u={...Bf(t.time)};s.mood=u.name,e.toneMappingExposure=u.exposure,Hf();let m=new Ps;m.fog=new ao(16777215,u.fog);let x=new Rn(42,1.6,.25,6e3);x.layers.enable(1);let g=ci(20261117),p={scene:m,camera:x,renderer:e,Q:c,rand:g,opts:t,mood:u,updaters:[],onResize:[],frame:0,uNight:{value:u.name==="night"?1:0},moodBindings:[],uTime:{value:0},uGust:{value:0},uPush:{value:[new Ot(0,0,1,0),new Ot(0,0,1,0)]},shake:0,gustT:0,tex:{noise:Yf(256,8),glow:qf(),panel:Zf(g),window:$f(g),leaf:Jf(g),marble:gu(512),flute:Qf(22),lily:jf(),star:tp()}};r.cleanups.push(()=>{let V=new Set,se=new Set(Object.values(p.mat||{})),Y=new Set(Object.values(p.tex));m.traverse(K=>{if(K.geometry&&V.add(K.geometry),K.material)for(let fe of Array.isArray(K.material)?K.material:[K.material])se.add(fe);(K.isInstancedMesh||K.isReflector)&&K.dispose(),K.shadow?.dispose()});for(let K of se){for(let fe of Object.values(K))fe?.isTexture&&Y.add(fe);for(let fe of Object.values(K.uniforms||{}))fe.value?.isTexture&&Y.add(fe.value);K.dispose()}for(let K of V)K.dispose();for(let K of Y)K.dispose();p.envTarget?.dispose(),m.clear(),window.__world?.W===p&&delete window.__world});let _=new Do(u.lightColor,u.lightIntensity);_.target.position.set(.6,1.5,3.2),_.position.copy(_.target.position).addScaledVector(Fi,90),_.castShadow=!0,_.shadow.mapSize.setScalar(c.shadow),_.shadow.intensity=u.shadowIntensity,Object.assign(_.shadow.camera,{left:-24,right:24,top:26,bottom:-16,near:40,far:140}),_.shadow.bias=-12e-5,_.shadow.normalBias=.018,_.shadow.radius=1.25*c.shadow/2048;let M=new Co(u.hemi[0],u.hemi[1],u.hemi[2]);m.add(_,_.target,M);let y=new Kn(16763274,0,18,1.6);y.position.set(-4.6,3.4,8.5),m.add(y);let S=new Kn(u.name==="night"?16770762:16775405,u.name==="night"?18:30,18,2);S.name="Workstation soft fill",S.position.set(.5,6.5,4.5),m.add(S);let E=st.day,v=st.night;$e(p,e,"toneMappingExposure",E.exposure,v.exposure),$e(p,m.fog,"density",E.fog,v.fog),$e(p,_,"color",E.lightColor,v.lightColor),$e(p,_,"intensity",E.lightIntensity,v.lightIntensity),$e(p,_.shadow,"intensity",E.shadowIntensity,v.shadowIntensity),$e(p,M,"color",E.hemi[0],v.hemi[0]),$e(p,M,"groundColor",E.hemi[1],v.hemi[1]),$e(p,M,"intensity",E.hemi[2],v.hemi[2]),$e(p,y,"intensity",0,8),$e(p,S,"color",16775405,16770762),$e(p,S,"intensity",30,18);for(let V of["env","lamps","bloomGlow"])$e(p,u,V,E[V],v[V]);let b=new D(...E.light).normalize(),L=new D(...v.light).normalize();p.moodBindings.push(V=>{Fi.copy(b).lerp(L,V).normalize(),_.position.copy(_.target.position).addScaledVector(Fi,90)}),Gf(p),p.mat=Vf(p);let P=Wf(p);op(p),p.dome=ap(p),Fp(p),lp(p),cp(p),hp(p),dp(p),Pp(p),pp(p),mp(p),gp(p),xp(p),vp(p),_p(p),Cp(p),Rp(p),Op(p),Bp(p),Hp(p),Gp(p),kp(p);let R=qp(p);r.cleanups.push(()=>{for(let V of R.composer.passes)V.dispose();R.composer.dispose()});let C=new Set(Object.values(p.mat));m.traverse(V=>{if(V.material)for(let se of Array.isArray(V.material)?V.material:[V.material])C.add(se)});for(let V of C)bc(V,p);Ec(p,p.uNight.value);let A={from:p.uNight.value,to:p.uNight.value,elapsed:1.8},w=(V,se,Y)=>new D(V,se,Y),U={pos:w(be.CAM.x,be.CAM.y,be.CAM.z),tgt:w(.1,2.75,0),fov:42},F={pos:w(1.25,1.7,17),tgt:w(1,3.5,0),fov:64},O={pos:w(),tgt:w(),fov:42,introFov:50},H={pos:w(be.CAT.x+1.18,2.4,be.CAT.z-2.7),tgt:w(be.CAT.x-.22,1.4,be.CAT.z),fov:39,parallax:.085},G={pos:w(-1.3,3.85,6.98),tgt:w(.18,3.51,-.14),fov:42,parallax:.17},q=1.35,J={pos:w(),rotation:new Wt,fov:42,elapsed:q,arc:0},W=(V,se,Y)=>Math.atan2(se-F.pos.y,Math.hypot(V-F.pos.x,Y-F.pos.z)),j=W(be.CROWN.x,be.CROWN.y+be.CROWN.r+.7,be.CROWN.z),X=W(be.CAT.x,0,be.CAT.z+1.3),ce=V=>Math.tan(V*Math.PI/180),ge=ce(27),he=ce(35),ue=ce(38),Te=()=>{let V=typeof t.band=="function"?t.band():null,se=Array.isArray(V)&&Number.isFinite(V[0])&&Number.isFinite(V[1]),Y=se?tt(V[0],.02,.2):.06,fe=1-2*(se?tt(V[1],.42,.8):.56),B=Math.tan(j-X),ie=_e=>{let ye=1-2*_e;return Math.abs(ye*fe)<1e-4?B/(ye-fe):(ye-fe-Math.sqrt(Math.max(0,(ye-fe)**2-4*ye*fe*B*B)))/(2*ye*fe*B)},ee=tt(Math.max(ie(.02),Math.min(ie(Y),he)),ge,ue),xe=X-Math.atan(fe*ee);F.fov=2*Math.atan(ee)*180/Math.PI,F.tgt.y=F.pos.y+Math.tan(xe)*Math.hypot(F.tgt.x-F.pos.x,F.tgt.z-F.pos.z)},nt=V=>{let se=Ae(1.2,.72,V),Y=V>2.2?36:U.fov;se>0&&Te(),O.pos.lerpVectors(U.pos,F.pos,se),O.tgt.lerpVectors(U.tgt,F.tgt,se),O.fov=at(Y,F.fov,se),O.introFov=at(Y,64,se)+8;let K=2*Math.atan(.285/V)*180/Math.PI;H.fov=Math.max(39,K),G.fov=Math.max(42,K),G.tgt.x=at(.18,be.GLOBE.x-.2,Ae(1.55,.72,V))},Le=h?0:t.intro??7.5,Ke={pos:w(.4,16.2,8.5),tgt:w(-1.5,17.5,-14)},Ze={x:0,y:0},le=new wt(0,9,1),we=new wt(0,9,1),Ee=new wt(0,14,1),Re=w(),Me=w(),Qe=w(),Be=w(0,1,0),Je=0,it="intro",mt=V=>{(it!==V||s.state!==V)&&(it=V,s.state=V,n("world:state",V))};function z(V,se){let Y=s.view==="cat"?H:s.view==="globe"?G:null;if(Y)Re.copy(Y.pos),Me.copy(Y.tgt),x.fov=Y.fov;else{let ee=Le>0?tt(Je/Le):1,xe=li(ee),_e=li(tt(ee*1.1));Re.lerpVectors(Ke.pos,O.pos,xe),Me.lerpVectors(Ke.tgt,O.tgt,_e),Re.x+=Math.sin(xe*Math.PI)*1.6,x.fov=at(O.introFov,O.fov,xe)}let K=Y?Y.parallax:1,fe=le.step(Ze.x,se)*K,B=we.step(Ze.y,se)*K,ie=Ee.step(tt((window.scrollY||0)/Math.max(1,innerHeight)),se)*K;if(Qe.subVectors(Me,Re).cross(Be).normalize(),Re.addScaledVector(Qe,fe*.5).y+=-B*.16+ie*1.3+Math.sin(V*.23)*.02,Me.addScaledVector(Qe,fe*-1.3).y+=B*.8+ie*11,x.position.copy(Re),x.lookAt(Me),J.elapsed<q){let ee=Ae(0,q,J.elapsed);x.position.lerp(J.pos,1-ee),x.position.x+=J.arc*4*ee*(1-ee),x.quaternion.slerp(J.rotation,1-ee),x.lookAt(x.getWorldDirection(Me).add(x.position)),x.fov=at(J.fov,x.fov,ee)}if(p.shake>.001){let ee=p.shake*p.shake;x.rotation.x+=ht(V*23,1)*.011*ee,x.rotation.y+=ht(V*21,2)*.011*ee,x.rotation.z+=ht(V*19,3)*.02*ee,x.position.y+=ht(V*27,4)*.04*ee}p.debugView&&(x.position.fromArray(p.debugView.pos),x.lookAt(...p.debugView.tgt),x.fov=p.debugView.fov||42),x.updateProjectionMatrix()}let Mt=0,rt=0;function _t(){let V=i.getBoundingClientRect(),se=Math.max(2,Math.round(V.width)),Y=Math.max(2,Math.round(V.height));return se===Mt&&Y===rt?!1:(Mt=se,rt=Y,e.setSize(se,Y,!1),x.aspect=se/Y,nt(x.aspect),R.resize(se,Y,d),p.onResize.forEach(K=>K(se,Y,d)),!0)}let Se=V=>{d=V,e.setPixelRatio(V),R.resize(Mt,rt,V),p.onResize.forEach(se=>se(Mt,rt,V))};_t();let ut=0,re=!1,pe=new wt(0,14,.7);function N(V,se=V){if(ut+=V,p.uTime.value=ut,J.elapsed<q&&(J.elapsed+=se),A.elapsed<1.8){A.elapsed=Math.min(1.8,A.elapsed+se);let Y=A.elapsed/1.8,K=Y*Y*(3-2*Y);Ec(p,at(A.from,A.to,K))}p.gustT*=Math.exp(-V*1.5),p.uGust.value=Math.max(0,pe.step(p.gustT+Math.max(0,ht(ut*.07,9)-.45)*.9,V)),p.shake*=Math.exp(-V*2.6),Je+=se,it==="intro"&&Je>=Le&&mt("ready");for(let Y of p.updaters)Y(ut,V);z(ut,V)}function T(){R.fin.uniforms.uFade.value=1,R.render(ut),re||(re=!0,n("world:loaded",u.name))}s.skip=()=>{Je=Math.max(Je,Le),mt("ready")},s.setView=V=>{if(r.disposed||!Yp(V)||V===s.view)return;J.pos.copy(x.position),J.rotation.copy(x.quaternion),J.fov=x.fov;let se=V==="garden"?O:V==="cat"?H:G;J.arc=V==="cat"||s.view==="cat"?3.6*Ae(be.CAT.z,be.CAM.z,Math.max(J.pos.z,se.pos.z)):0,s.view=V,p.catClose=V==="cat";let Y=!re||Je<Le;Je<Le&&s.skip(),J.elapsed=Y||h||s.paused?q:0,(h||s.paused)&&(z(ut,0),T())},s.reframe=()=>{r.disposed||!Mt||(nt(x.aspect),(h||s.paused||f)&&(z(ut,0),T()))},s.setMood=V=>{r.disposed||V!=="day"&&V!=="night"||(s.mood=u.name=V,A.from=p.uNight.value,A.to=V==="night"?1:0,A.elapsed=0,(h||s.paused)&&(A.elapsed=1.8,Ec(p,A.to),T()))},p.catClose=s.view==="cat";let Z=t.startTime??0;for(let V=0,se=Math.round(Z*30);V<se;V++)(h||f)&&(Je=Le),N(1/30);if(f){Je=t.manualIntro?0:Le,t.manualIntro&&(it="intro"),window.__world={advance(V,se=Math.max(1,Math.round(V*60))){if(V>0)for(let Y=0;Y<se;Y++)N(V/se);return _t(),z(ut,0),T(),ut},W:p,api:s},T(),mt(it);return}let de=()=>{if(r.disposed)return;if(h){Je=Le,N(1/60),T(),mt("ready");let Xe=new ResizeObserver(()=>{!r.disposed&&_t()&&(z(ut,1/60),T())});Xe.observe(i),r.cleanups.push(()=>Xe.disconnect());return}mt(Je<Le?"intro":"ready");let V=performance.now(),se=!0,Y=!1,K=0,fe=0,B=0,ie=0,ee=Xe=>{if(r.disposed||!se||document.hidden||s.paused){Y=!1;return}r.raf=requestAnimationFrame(ee);let me=(Xe-V)/1e3;V=Xe;let Fe=tt(me,.001,.05);if(_t(),N(Fe,Math.max(0,me)),K+=me,fe++,K>1.5){let He=K/fe*1e3;K=0,fe=0,He>26?(B++,ie=0):He<12.5?(ie++,B=0):B=ie=0,B>=2&&(B=0,d>.72?Se(Math.max(.7,d*.84)):P.userData.scale()>.26&&P.userData.setScale(P.userData.scale()*.75)),ie>=4&&d<Math.min(window.devicePixelRatio||1,c.dpr)-.01&&(ie=0,Se(Math.min(Math.min(window.devicePixelRatio||1,c.dpr),d*1.12)))}T()},xe=()=>{!r.disposed&&!Y&&se&&!document.hidden&&!s.paused&&(Y=!0,V=performance.now(),r.raf=requestAnimationFrame(ee))};s.setPaused=Xe=>{r.disposed||(s.paused=!!Xe,s.paused?(s.skip(),z(ut,0),T()):xe(),n("world:motion",s.paused))};let _e=new ResizeObserver(()=>{!r.disposed&&s.paused&&_t()&&(z(ut,0),T())});_e.observe(i);let ye=new IntersectionObserver(Xe=>{se=Xe[0].isIntersecting,xe()},{threshold:.01});ye.observe(i),document.addEventListener("visibilitychange",xe);let ze=Xe=>{Ze.x=Xe.clientX/innerWidth*2-1,Ze.y=Xe.clientY/innerHeight*2-1};o||window.addEventListener("pointermove",ze,{passive:!0}),r.cleanups.push(()=>{_e.disconnect(),ye.disconnect(),document.removeEventListener("visibilitychange",xe),window.removeEventListener("pointermove",ze)}),xe()};z(0,1/60),(e.compileAsync?e.compileAsync(m,x).catch(()=>{}):Promise.resolve()).then(de)}export{bw as startWorld};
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
