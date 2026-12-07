(()=>{var wp=0,Bh=1,Ap=2;var Po=1,Rp=2,_a=3,Ei=0,gn=1,hn=2,Rs=0,xa=1,nn=2,kh=3,zh=4,Cp=5;var br=100,Ip=101,Pp=102,Lp=103,Dp=104,Np=200,Up=201,Fp=202,Op=203,Hh=204,Vh=205,Bp=206,kp=207,zp=208,Hp=209,Vp=210,Gp=211,Wp=212,Xp=213,qp=214,Ql=0,ec=1,tc=2,ra=3,nc=4,ic=5,sc=6,rc=7,Gh=0,Yp=1,Kp=2,Ji=0,Lo=1,Do=2,No=3,Er=4,Uo=5,Fo=6,Oo=7,wh="attached",Zp="detached",Wh=300,Tr=301,ya=302,va=303,Mc=304,Fn=1e3,ei=1001,aa=1002,pn=1003,Sc=1004;var wr=1005;var Kt=1006,Ma=1007;var gi=1008;var si=1009,Xh=1010,qh=1011,Sa=1012,bc=1013,Ui=1014,Hn=1015,_n=1016,Ec=1017,Tc=1018,Ar=1020,Yh=35902,Kh=35899,Zh=1021,Jh=1022,Ti=1023,ps=1026,Cs=1027,wc=1028,Ac=1029,js=1030,Rc=1031;var Cc=1033,Bo=33776,ko=33777,zo=33778,Ho=33779,Ic=35840,Pc=35841,Lc=35842,Dc=35843,Nc=36196,Uc=37492,Fc=37496,Oc=37488,Bc=37489,Vo=37490,kc=37491,zc=37808,Hc=37809,Vc=37810,Gc=37811,Wc=37812,Xc=37813,qc=37814,Yc=37815,Kc=37816,Zc=37817,Jc=37818,jc=37819,$c=37820,Qc=37821,eu=36492,tu=36494,nu=36495,iu=36283,su=36284,Go=36285,ru=36286;var gr=2300,_r=2301,jl=2302,Ah=2303,Rh=2400,Ch=2401,Ih=2402,Jp=2500;var jh=0,Wo=1,ba=2,jp=3200;var au=0,$p=1,Fi="",Dt="srgb",Tn="srgb-linear",ro="linear",Ut="srgb";var $l=7680;var Qp=519,em=512,tm=513,nm=514,$h=515,im=516,sm=517,Qh=518,ed=519,td=35044;var nd="300 es",Mi=2e3,oa=2001;function sg(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function rm(){let i=la("canvas");return i.style.display="block",i}var Bf={},ca=null;function ao(...i){let e="THREE."+i.shift();ca?ca("log",e,...i):console.log(e,...i)}function am(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=am(i);let e="THREE."+i.shift();if(ca)ca("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=am(i);let e="THREE."+i.shift();if(ca)ca("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function mr(...i){let e=i.join(" ");e in Bf||(Bf[e]=!0,Xe(...i))}function om(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var lm={[Ql]:Ql,[tc]:sc,[nc]:nc,[ra]:ic,[ec]:ec,[sc]:tc,[rc]:rc,[ic]:ra},Xi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kf=1234567,io=Math.PI/180,xr=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[n&255]+kn[n>>8&255]+kn[n>>16&255]+kn[n>>24&255]).toLowerCase()}function wt(i,e,t){return Math.max(e,Math.min(t,i))}function id(i,e){return(i%e+e)%e}function ag(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function og(i,e,t){return i!==e?(t-i)/(e-i):0}function so(i,e,t){return(1-t)*i+t*e}function lg(i,e,t,n){return so(i,e,1-Math.exp(-t*n))}function cg(i,e=1){return e-Math.abs(id(i,e*2)-e)}function ug(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function hg(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dg(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fg(i,e){return i+Math.random()*(e-i)}function pg(i){return i*(.5-Math.random())}function mg(i){i!==void 0&&(kf=i);let e=kf+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gg(i){return i*io}function _g(i){return i*xr}function xg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function yg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function sd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vg(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+n)/2),u=a((e+n)/2),d=r((e-n)/2),h=a((e-n)/2),f=r((n-e)/2),g=a((n-e)/2);switch(s){case"XYX":i.set(o*u,c*d,c*h,o*l);break;case"YZY":i.set(c*h,o*u,c*d,o*l);break;case"ZXZ":i.set(c*d,c*h,o*u,o*l);break;case"XZX":i.set(o*u,c*g,c*f,o*l);break;case"YXY":i.set(c*f,o*u,c*g,o*l);break;case"ZYZ":i.set(c*g,c*f,o*u,o*l);break;default:Xe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ou(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rd(i,e){if(e.constructor===Float32Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ad(i,e){if(e.constructor===Float32Array)return i;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var lu={DEG2RAD:io,RAD2DEG:xr,generateUUID:ji,clamp:wt,euclideanModulo:id,mapLinear:ag,inverseLerp:og,lerp:so,damp:lg,pingpong:cg,smoothstep:ug,smootherstep:hg,randInt:dg,randFloat:fg,randFloatSpread:pg,seededRandom:mg,degToRad:gg,radToDeg:_g,isPowerOfTwo:xg,ceilPowerOfTwo:yg,floorPowerOfTwo:sd,setQuaternionFromProperEuler:vg,normalize:ad,denormalize:rd},Oe=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],g=r[a+2],y=r[a+3];if(d!==y||c!==h||l!==f||u!==g){let p=c*h+l*f+u*g+d*y;p<0&&(h=-h,f=-f,g=-g,y=-y,p=-p);let m=1-o;if(p<.9995){let x=Math.acos(p),E=Math.sin(x);m=Math.sin(m*x)/E,o=Math.sin(o*x)/E,c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+y*o}else{c=c*m+h*o,l=l*m+f*o,u=u*m+g*o,d=d*m+y*o;let x=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=x,l*=x,u*=x,d*=x}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+u*d+c*f-l*h,e[t+1]=c*g+u*h+l*d-o*f,e[t+2]=l*g+u*f+o*h-c*d,e[t+3]=u*g-o*d-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(s/2),d=o(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"YXZ":this._x=h*u*d+l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"ZXY":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d-h*f*g;break;case"ZYX":this._x=h*u*d-l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d+h*f*g;break;case"YZX":this._x=h*u*d+l*f*g,this._y=l*f*d+h*u*g,this._z=l*u*g-h*f*d,this._w=l*u*d-h*f*g;break;case"XZY":this._x=h*u*d-l*f*g,this._y=l*f*d-h*u*g,this._z=l*u*g+h*f*d,this._w=l*u*d+h*f*g;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],u=t[6],d=t[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+a*o+s*l-r*c,this._y=s*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-s*o,this._w=a*u-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),u=Math.sin(l);c=Math.sin(c*l)/u,t=Math.sin(t*l)/u,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),u=2*(o*t-r*s),d=2*(r*n-a*t);return this.x=t+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=s+c*d+r*u-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return th.copy(this).projectOnVector(e),this.sub(th)}reflect(e){return this.sub(th.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new P,zf=new jt,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],f=n[5],g=n[8],y=s[0],p=s[3],m=s[6],x=s[1],E=s[4],v=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*y+o*x+c*w,r[3]=a*p+o*E+c*T,r[6]=a*m+o*v+c*_,r[1]=l*y+u*x+d*w,r[4]=l*p+u*E+d*T,r[7]=l*m+u*v+d*_,r[2]=h*y+f*x+g*w,r[5]=h*p+f*E+g*T,r[8]=h*m+f*v+g*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8];return t*a*u-t*o*l-n*r*u+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=u*a-o*l,h=o*c-u*r,f=l*r-a*c,g=t*d+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/g;return e[0]=d*y,e[1]=(s*l-u*n)*y,e[2]=(o*n-s*a)*y,e[3]=h*y,e[4]=(u*t-s*c)*y,e[5]=(s*r-o*t)*y,e[6]=f*y,e[7]=(n*c-l*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return mr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nh.makeScale(e,t)),this}rotate(e){return mr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nh.makeRotation(-e)),this}translate(e,t){return mr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nh=new ut,Hf=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vf=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:Tn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ut&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ut&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Fi?ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Tn]:{primaries:e,whitePoint:n,transfer:ro,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:Hf,fromXYZ:Vf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var mt=Mg();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zr,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{zr===void 0&&(zr=la("canvas")),zr.width=e.width,zr.height=e.height;let s=zr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=zr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=la("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=fs(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sg=0,ua=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=ji(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ih(s[a].image)):r.push(ih(s[a]))}else r=ih(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function ih(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ac.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var bg=0,sh=new P,wn=class i extends Xi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ei,s=ei,r=Kt,a=gi,o=Ti,c=si,l=i.DEFAULT_ANISOTROPY,u=Fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=ji(),this.name="",this.source=new ua(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Oe(0,0),this.repeat=new Oe(1,1),this.center=new Oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(sh).x}get height(){return this.source.getSize(sh).y}get depth(){return this.source.getSize(sh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Fn:e.x=e.x-Math.floor(e.x);break;case ei:e.x=e.x<0?0:1;break;case aa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Fn:e.y=e.y-Math.floor(e.y);break;case ei:e.y=e.y<0?0:1;break;case aa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=Wh;wn.DEFAULT_ANISOTROPY=1;var Vt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],d=c[8],h=c[1],f=c[5],g=c[9],y=c[2],p=c[6],m=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-y)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+y)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(l+1)/2,v=(f+1)/2,w=(m+1)/2,T=(u+h)/4,_=(d+y)/4,M=(g+p)/4;return E>v&&E>w?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=_/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=M/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=M/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(d-y)*(d-y)+(h-u)*(h-u));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(d-y)/x,this.z=(h-u)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oc=class extends Xi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Kt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Vt(0,0,e,t),this.scissorTest=!1,this.viewport=new Vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Kt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ua(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends oc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oo=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends wn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,p)}set(e,t,n,s,r,a,o,c,l,u,d,h,f,g,y,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=g,m[11]=y,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Hr.setFromMatrixColumn(e,0).length(),r=1/Hr.setFromMatrixColumn(e,1).length(),a=1/Hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=-c*d,t[8]=l,t[1]=f+g*l,t[5]=h-y*l,t[9]=-o*c,t[2]=y-h*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h+y*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-g,t[6]=y+h*o,t[10]=a*c}else if(e.order==="ZXY"){let h=c*u,f=c*d,g=l*u,y=l*d;t[0]=h-y*o,t[4]=-a*d,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*u,t[9]=y-h*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let h=a*u,f=a*d,g=o*u,y=o*d;t[0]=c*u,t[4]=g*l-f,t[8]=h*l+y,t[1]=c*d,t[5]=y*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let h=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=y-h*d,t[8]=g*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-l*u,t[6]=f*d+g,t[10]=h-y*d}else if(e.order==="XZY"){let h=a*c,f=a*l,g=o*c,y=o*l;t[0]=c*u,t[4]=-d,t[8]=l*u,t[1]=h*d+y,t[5]=a*u,t[9]=f*d-g,t[2]=g*d-f,t[6]=o*u,t[10]=y*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Eg,e,Tg)}lookAt(e,t,n){let s=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Os.crossVectors(n,ci),Os.lengthSq()===0&&(Math.abs(n.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Os.crossVectors(n,ci)),Os.normalize(),bl.crossVectors(ci,Os),s[0]=Os.x,s[4]=bl.x,s[8]=ci.x,s[1]=Os.y,s[5]=bl.y,s[9]=ci.y,s[2]=Os.z,s[6]=bl.z,s[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],f=n[13],g=n[2],y=n[6],p=n[10],m=n[14],x=n[3],E=n[7],v=n[11],w=n[15],T=s[0],_=s[4],M=s[8],I=s[12],R=s[1],D=s[5],F=s[9],H=s[13],L=s[2],G=s[6],K=s[10],j=s[14],ce=s[3],Q=s[7],te=s[11],fe=s[15];return r[0]=a*T+o*R+c*L+l*ce,r[4]=a*_+o*D+c*G+l*Q,r[8]=a*M+o*F+c*K+l*te,r[12]=a*I+o*H+c*j+l*fe,r[1]=u*T+d*R+h*L+f*ce,r[5]=u*_+d*D+h*G+f*Q,r[9]=u*M+d*F+h*K+f*te,r[13]=u*I+d*H+h*j+f*fe,r[2]=g*T+y*R+p*L+m*ce,r[6]=g*_+y*D+p*G+m*Q,r[10]=g*M+y*F+p*K+m*te,r[14]=g*I+y*H+p*j+m*fe,r[3]=x*T+E*R+v*L+w*ce,r[7]=x*_+E*D+v*G+w*Q,r[11]=x*M+E*F+v*K+w*te,r[15]=x*I+E*H+v*j+w*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],u=e[2],d=e[6],h=e[10],f=e[14],g=e[3],y=e[7],p=e[11],m=e[15],x=c*f-l*h,E=o*f-l*d,v=o*h-c*d,w=a*f-l*u,T=a*h-c*u,_=a*d-o*u;return t*(y*x-p*E+m*v)-n*(g*x-p*w+m*T)+s*(g*E-y*w+m*_)-r*(g*v-y*T+p*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],u=e[10];return t*(a*u-o*l)-n*(r*u-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],u=e[8],d=e[9],h=e[10],f=e[11],g=e[12],y=e[13],p=e[14],m=e[15],x=t*o-n*a,E=t*c-s*a,v=t*l-r*a,w=n*c-s*o,T=n*l-r*o,_=s*l-r*c,M=u*y-d*g,I=u*p-h*g,R=u*m-f*g,D=d*p-h*y,F=d*m-f*y,H=h*m-f*p,L=x*H-E*F+v*D+w*R-T*I+_*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let G=1/L;return e[0]=(o*H-c*F+l*D)*G,e[1]=(s*F-n*H-r*D)*G,e[2]=(y*_-p*T+m*w)*G,e[3]=(h*T-d*_-f*w)*G,e[4]=(c*R-a*H-l*I)*G,e[5]=(t*H-s*R+r*I)*G,e[6]=(p*v-g*_-m*E)*G,e[7]=(u*_-h*v+f*E)*G,e[8]=(a*F-o*R+l*M)*G,e[9]=(n*R-t*F-r*M)*G,e[10]=(g*T-y*v+m*x)*G,e[11]=(d*v-u*T-f*x)*G,e[12]=(o*I-a*D-c*M)*G,e[13]=(t*D-n*I+s*M)*G,e[14]=(y*E-g*w-p*x)*G,e[15]=(u*w-d*E+h*x)*G,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,u*o+n,u*c-s*a,0,l*c-s*o,u*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,u=a+a,d=o+o,h=r*l,f=r*u,g=r*d,y=a*u,p=a*d,m=o*d,x=c*l,E=c*u,v=c*d,w=n.x,T=n.y,_=n.z;return s[0]=(1-(y+m))*w,s[1]=(f+v)*w,s[2]=(g-E)*w,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(h+m))*T,s[6]=(p+x)*T,s[7]=0,s[8]=(g+E)*_,s[9]=(p-x)*_,s[10]=(1-(h+y))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Hr.set(s[0],s[1],s[2]).length(),o=Hr.set(s[4],s[5],s[6]).length(),c=Hr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pi.copy(this);let l=1/a,u=1/o,d=1/c;return Pi.elements[0]*=l,Pi.elements[1]*=l,Pi.elements[2]*=l,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,t.setFromRotationMatrix(Pi),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=Mi,c=!1){let l=this.elements,u=2*r/(t-e),d=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),g,y;if(c)g=r/(a-r),y=a*r/(a-r);else if(o===Mi)g=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===oa)g=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Mi,c=!1){let l=this.elements,u=2/(t-e),d=2/(n-s),h=-(t+e)/(t-e),f=-(n+s)/(n-s),g,y;if(c)g=1/(a-r),y=a/(a-r);else if(o===Mi)g=-2/(a-r),y=-(a+r)/(a-r);else if(o===oa)g=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=u,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hr=new P,Pi=new Je,Eg=new P(0,0,0),Tg=new P(1,1,1),Os=new P,bl=new P,ci=new P,Gf=new Je,Wf=new jt,un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wf.setFromEuler(this),this.setFromQuaternion(Wf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};un.DEFAULT_ORDER="XYZ";var lo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wg=0,Xf=new P,Vr=new jt,rs=new Je,El=new P,Xa=new P,Ag=new P,Rg=new jt,qf=new P(1,0,0),Yf=new P(0,1,0),Kf=new P(0,0,1),Zf={type:"added"},Cg={type:"removed"},Gr={type:"childadded",child:null},rh={type:"childremoved",child:null},en=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new un,n=new jt,s=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new ut}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(Yf,e)}rotateZ(e){return this.rotateOnAxis(Kf,e)}translateOnAxis(e,t){return Xf.copy(e).applyQuaternion(this.quaternion),this.position.add(Xf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(Yf,e)}translateZ(e){return this.translateOnAxis(Kf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(rs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?El.copy(e):El.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?rs.lookAt(Xa,El,this.up):rs.lookAt(El,Xa,this.up),this.quaternion.setFromRotationMatrix(rs),s&&(rs.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(rs),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zf),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cg),rh.child=e,this.dispatchEvent(rh),rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),rs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),rs.multiply(e.parent.matrixWorld)),e.applyMatrix4(rs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zf),Gr.child=e,this.dispatchEvent(Gr),Gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,Ag),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,Rg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};en.DEFAULT_UP=new P(0,1,0);en.DEFAULT_MATRIX_AUTO_UPDATE=!0;en.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=class extends en{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),m=this._getHandJoint(l,y);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},Tl={h:0,s:0,l:0};function ah(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=id(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ah(a,r,e+1/3),this.g=ah(a,r,e),this.b=ah(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=cm[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return mt.workingToColorSpace(zn.copy(this),e),Math.round(wt(zn.r*255,0,255))*65536+Math.round(wt(zn.g*255,0,255))*256+Math.round(wt(zn.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(zn.copy(this),t);let n=zn.r,s=zn.g,r=zn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Dt){mt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,s=zn.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Bs),this.setHSL(Bs.h+e,Bs.s+t,Bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Bs),e.getHSL(Tl);let n=so(Bs.h,Tl.h,t),s=so(Bs.s,Tl.s,t),r=so(Bs.l,Tl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new _e;_e.NAMES=cm;var co=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new _e(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ms=class extends en{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new un,this.environmentIntensity=1,this.environmentRotation=new un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Li=new P,as=new P,oh=new P,os=new P,Wr=new P,Xr=new P,Jf=new P,lh=new P,ch=new P,uh=new P,hh=new Vt,dh=new Vt,fh=new Vt,hs=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Li.subVectors(e,t),s.cross(Li);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Li.subVectors(s,t),as.subVectors(n,t),oh.subVectors(e,t);let a=Li.dot(Li),o=Li.dot(as),c=Li.dot(oh),l=as.dot(as),u=as.dot(oh),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(l*c-o*u)*h,g=(a*u-o*c)*h;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,os.x),c.addScaledVector(a,os.y),c.addScaledVector(o,os.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return hh.setScalar(0),dh.setScalar(0),fh.setScalar(0),hh.fromBufferAttribute(e,t),dh.fromBufferAttribute(e,n),fh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(hh,r.x),a.addScaledVector(dh,r.y),a.addScaledVector(fh,r.z),a}static isFrontFacing(e,t,n,s){return Li.subVectors(n,t),as.subVectors(e,t),Li.cross(as).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Li.subVectors(this.c,this.b),as.subVectors(this.a,this.b),Li.cross(as).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Wr.subVectors(s,n),Xr.subVectors(r,n),lh.subVectors(e,n);let c=Wr.dot(lh),l=Xr.dot(lh);if(c<=0&&l<=0)return t.copy(n);ch.subVectors(e,s);let u=Wr.dot(ch),d=Xr.dot(ch);if(u>=0&&d<=u)return t.copy(s);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),t.copy(n).addScaledVector(Wr,a);uh.subVectors(e,r);let f=Wr.dot(uh),g=Xr.dot(uh);if(g>=0&&f<=g)return t.copy(r);let y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Xr,o);let p=u*g-f*d;if(p<=0&&d-u>=0&&f-g>=0)return Jf.subVectors(r,s),o=(d-u)/(d-u+(f-g)),t.copy(s).addScaledVector(Jf,o);let m=1/(p+y+h);return a=y*m,o=h*m,t.copy(n).addScaledVector(Wr,a).addScaledVector(Xr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Pn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wl.copy(n.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(qa),Al.subVectors(this.max,qa),qr.subVectors(e.a,qa),Yr.subVectors(e.b,qa),Kr.subVectors(e.c,qa),ks.subVectors(Yr,qr),zs.subVectors(Kr,Yr),hr.subVectors(qr,Kr);let t=[0,-ks.z,ks.y,0,-zs.z,zs.y,0,-hr.z,hr.y,ks.z,0,-ks.x,zs.z,0,-zs.x,hr.z,0,-hr.x,-ks.y,ks.x,0,-zs.y,zs.x,0,-hr.y,hr.x,0];return!ph(t,qr,Yr,Kr,Al)||(t=[1,0,0,0,1,0,0,0,1],!ph(t,qr,Yr,Kr,Al))?!1:(Rl.crossVectors(ks,zs),t=[Rl.x,Rl.y,Rl.z],ph(t,qr,Yr,Kr,Al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new P,new P,new P,new P,new P,new P,new P,new P],Di=new P,wl=new Pn,qr=new P,Yr=new P,Kr=new P,ks=new P,zs=new P,hr=new P,qa=new P,Al=new P,Rl=new P,dr=new P;function ph(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){dr.fromArray(i,r);let o=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),c=e.dot(dr),l=t.dot(dr),u=n.dot(dr);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var ds=Pg();function Pg(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,s[c]=24,s[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,s[c]=-l-1,s[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,s[c]=13,s[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,s[c]=24,s[c|256]=24):(n[c]=31744,n[c|256]=64512,s[c]=13,s[c|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,u=0;for(;(l&8388608)===0;)l<<=1,u-=8388608;l&=-8388609,u+=947912704,r[c]=l|u}for(let c=1024;c<2048;++c)r[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)a[c]=c<<23;a[31]=1199570944,a[32]=2147483648;for(let c=33;c<63;++c)a[c]=2147483648+(c-32<<23);a[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(o[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Lg(i){Math.abs(i)>65504&&Xe("DataUtils.toHalfFloat(): Value out of range."),i=wt(i,-65504,65504),ds.floatView[0]=i;let e=ds.uint32View[0],t=e>>23&511;return ds.baseTable[t]+((e&8388607)>>ds.shiftTable[t])}function Dg(i){let e=i>>10;return ds.uint32View[0]=ds.mantissaTable[ds.offsetTable[e]+(i&1023)]+ds.exponentTable[e],ds.floatView[0]}var Gs=class{static toHalfFloat(e){return Lg(e)}static fromHalfFloat(e){return Dg(e)}},vn=new P,Cl=new Oe,Ng=0,Nt=class extends Xi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ng++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=td,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Cl.fromBufferAttribute(this,t),Cl.applyMatrix3(e),this.setXY(t,Cl.x,Cl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix3(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.array)}};var uo=class extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ho=class extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ct=class extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ug=new Pn,Ya=new P,mh=new P,ti=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ug.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);let t=Ya.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ya,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(mh)),this.expandByPoint(Ya.copy(e.center).sub(mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Fg=0,vi=new Je,gh=new en,Zr=new P,ui=new Pn,Ka=new Pn,In=new P,At=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(sg(e)?ho:uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,n){return vi.makeTranslation(e,t,n),this.applyMatrix4(vi),this}scale(e,t,n){return vi.makeScale(e,t,n),this.applyMatrix4(vi),this}lookAt(e){return gh.lookAt(e),gh.updateMatrix(),this.applyMatrix4(gh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zr).negate(),this.translate(Zr.x,Zr.y,Zr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ct(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];ui.setFromBufferAttribute(r),this.morphTargetsRelative?(In.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(In),In.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(In)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ka.setFromBufferAttribute(o),this.morphTargetsRelative?(In.addVectors(ui.min,Ka.min),ui.expandByPoint(In),In.addVectors(ui.max,Ka.max),ui.expandByPoint(In)):(ui.expandByPoint(Ka.min),ui.expandByPoint(Ka.max))}ui.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)In.fromBufferAttribute(o,l),c&&(Zr.fromBufferAttribute(e,l),In.add(Zr)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new P,c[I]=new P;let u=new P,d=new P,h=new P,f=new Oe,g=new Oe,y=new Oe,p=new P,m=new P;function x(I,R,D){l[I]=l[R]=l[D]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),y.fromBufferAttribute(r,D),d.sub(u),h.sub(u),g.sub(f),y.sub(f);let F=1/(g.x*y.y-y.x*g.y);isFinite(F)&&(p.copy(d).multiplyScalar(y.y).addScaledVector(h,-g.y).multiplyScalar(F),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(F),o[I].add(p),o[R].add(p),o[D].add(p),c[I].add(m),c[R].add(m),c[D].add(m))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let I=0,R=E.length;I<R;++I){let D=E[I],F=D.start,H=D.count;for(let L=F,G=F+H;L<G;L+=3)x(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new P,w=new P,T=new P,_=new P;function M(I){T.fromBufferAttribute(s,I),_.copy(T);let R=o[I];v.copy(R),v.sub(T.multiplyScalar(T.dot(R))).normalize(),w.crossVectors(_,R);let F=w.dot(c[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,F)}for(let I=0,R=n.count;I<R;++I)l[I]&&M(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new P,r=new P,a=new P,o=new P,c=new P,l=new P,u=new P,d=new P;if(e)for(let h=0,f=e.count;h<f;h+=3){let g=e.getX(h+0),y=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,y),l.fromBufferAttribute(n,p),o.add(u),c.add(u),l.add(u),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(y,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),f=0,g=0;for(let y=0,p=c.length;y<p;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*u;for(let m=0;m<u;m++)h[g++]=l[f++]}return new Nt(h,u,d)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],f=e(h,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let f=l[d];u.push(f.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},gs=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=td,this.updateRanges=[],this.version=0,this.uuid=ji()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=jf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function jf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ji()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var qn=new P,qi=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?ou(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix4(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.applyNormalMatrix(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qn.fromBufferAttribute(this,t),qn.transformDirection(e),this.setXYZ(t,qn.x,qn.y,qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ao("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ao("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ad(e,this.data.array)}},_h=new P,Og=new P,Bg=new ut,Ni=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=_h.subVectors(n,t).cross(Og.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(_h),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Bg.getNormalMatrix(e),s=this.coplanarPoint(_h).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},kg=0,Yn=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=xa,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Vh,this.blendEquation=br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$l,this.stencilZFail=$l,this.stencilZPass=$l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ni().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Oe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Oe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},hi=class extends Yn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr,Za=new P,jr=new P,$r=new P,Qr=new Oe,Ja=new Oe,um=new Je,Il=new P,ja=new P,Pl=new P,$f=new Oe,xh=new Oe,Qf=new Oe,Si=class extends en{constructor(e=new hi){if(super(),this.isSprite=!0,this.type="Sprite",Jr===void 0){Jr=new At;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gs(t,5);Jr.setIndex([0,1,2,0,2,3]),Jr.setAttribute("position",new qi(n,3,0,!1)),Jr.setAttribute("uv",new qi(n,2,3,!1))}this.geometry=Jr,this.material=e,this.center=new Oe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&st('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),jr.setFromMatrixScale(this.matrixWorld),um.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&jr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Ll(Il.set(-.5,-.5,0),$r,a,jr,s,r),Ll(ja.set(.5,-.5,0),$r,a,jr,s,r),Ll(Pl.set(.5,.5,0),$r,a,jr,s,r),$f.set(0,0),xh.set(1,0),Qf.set(1,1);let o=e.ray.intersectTriangle(Il,ja,Pl,!1,Za);if(o===null&&(Ll(ja.set(-.5,.5,0),$r,a,jr,s,r),xh.set(0,1),o=e.ray.intersectTriangle(Il,Pl,ja,!1,Za),o===null))return;let c=e.ray.origin.distanceTo(Za);c<e.near||c>e.far||t.push({distance:c,point:Za.clone(),uv:hs.getInterpolation(Za,Il,ja,Pl,$f,xh,Qf,new Oe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ll(i,e,t,n,s,r){Qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Ja.x=r*Qr.x-s*Qr.y,Ja.y=s*Qr.x+r*Qr.y):Ja.copy(Qr),i.copy(e),i.x+=Ja.x,i.y+=Ja.y,i.applyMatrix4(um)}var cs=new P,yh=new P,Dl=new P,Nl=new P,yr=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yh.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),Nl.copy(this.origin).sub(yh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Dl),o=Nl.dot(this.direction),c=-Nl.dot(Dl),l=Nl.lengthSq(),u=Math.abs(1-a*a),d,h,f,g;if(u>0)if(d=a*c-o,h=a*o-c,g=r*u,d>=0)if(h>=-g)if(h<=g){let y=1/u;d*=y,h*=y,f=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;else h<=-g?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l):h<=g?(d=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(yh).addScaledVector(Dl,h),f}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(e.min.x-h.x)*l,s=(e.max.x-h.x)*l):(n=(e.max.x-h.x)*l,s=(e.min.x-h.x)*l),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-h.z)*d,c=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,c=(e.min.z-h.z)*d),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,u=o.z,d=e.x-a.x,h=e.y-a.y,f=e.z-a.z,g=t.x-a.x,y=t.y-a.y,p=t.z-a.z,m=n.x-a.x,x=n.y-a.y,E=n.z-a.z,v=Math.abs(c),w=Math.abs(l),T=Math.abs(u),_,M,I,R,D,F,H,L,G,K,j,ce;if(v>=w&&v>=T?(I=c,F=d,G=g,ce=m,c>=0?(_=l,M=u,R=h,D=f,H=y,L=p,K=x,j=E):(_=u,M=l,R=f,D=h,H=p,L=y,K=E,j=x)):w>=T?(I=l,F=h,G=y,ce=x,l>=0?(_=u,M=c,R=f,D=d,H=p,L=g,K=E,j=m):(_=c,M=u,R=d,D=f,H=g,L=p,K=m,j=E)):(I=u,F=f,G=p,ce=E,u>=0?(_=c,M=l,R=d,D=h,H=g,L=y,K=m,j=x):(_=l,M=c,R=h,D=d,H=y,L=g,K=x,j=m)),I===0)return null;let Q=_/I,te=M/I,fe=1/I,Ne=R-Q*F,Ve=D-te*F,re=H-Q*G,Ee=L-te*G,Be=K-Q*ce,je=j-te*ce,Pe=Be*Ee-je*re,ot=Ne*je-Ve*Be,Bt=re*Ve-Ee*Ne;if(s){if(Pe<0||ot<0||Bt<0)return null}else if((Pe<0||ot<0||Bt<0)&&(Pe>0||ot>0||Bt>0))return null;let $e=Pe+ot+Bt;if($e===0)return null;let It=fe*(Pe*F+ot*G+Bt*ce);return($e>0?It<0:It>0)?null:this.at(It/$e,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends Yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.combine=Gh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ep=new Je,fr=new yr,Ul=new ti,tp=new P,Fl=new P,Ol=new P,Bl=new P,vh=new P,kl=new P,np=new P,zl=new P,tt=class extends en{constructor(e=new At,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){kl.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(vh.fromBufferAttribute(d,e),a?kl.addScaledVector(vh,u):kl.addScaledVector(vh.sub(t),u))}t.add(kl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ul.copy(n.boundingSphere),Ul.applyMatrix4(r),fr.copy(e.ray).recast(e.near),!(Ul.containsPoint(fr.origin)===!1&&(fr.intersectSphere(Ul,tp)===null||fr.origin.distanceToSquared(tp)>(e.far-e.near)**2))&&(ep.copy(r).invert(),fr.copy(e.ray).applyMatrix4(ep),!(n.boundingBox!==null&&fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,fr)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),E=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,w=E;v<w;v+=3){let T=o.getX(v),_=o.getX(v+1),M=o.getX(v+2);s=Hl(this,m,e,n,l,u,d,T,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=o.getX(p),E=o.getX(p+1),v=o.getX(p+2);s=Hl(this,a,e,n,l,u,d,x,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=h.length;g<y;g++){let p=h[g],m=a[p.materialIndex],x=Math.max(p.start,f.start),E=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let v=x,w=E;v<w;v+=3){let T=v,_=v+1,M=v+2;s=Hl(this,m,e,n,l,u,d,T,_,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let p=g,m=y;p<m;p+=3){let x=p,E=p+1,v=p+2;s=Hl(this,a,e,n,l,u,d,x,E,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function zg(i,e,t,n,s,r,a,o){let c;if(e.side===gn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===Ei,o),c===null)return null;zl.copy(o),zl.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(zl);return l<t.near||l>t.far?null:{distance:l,point:zl.clone(),object:i}}function Hl(i,e,t,n,s,r,a,o,c,l){i.getVertexPosition(o,Fl),i.getVertexPosition(c,Ol),i.getVertexPosition(l,Bl);let u=zg(i,e,t,n,Fl,Ol,Bl,np);if(u){let d=new P;hs.getBarycoord(np,Fl,Ol,Bl,d),s&&(u.uv=hs.getInterpolatedAttribute(s,o,c,l,d,new Oe)),r&&(u.uv1=hs.getInterpolatedAttribute(r,o,c,l,d,new Oe)),a&&(u.normal=hs.getInterpolatedAttribute(a,o,c,l,d,new P),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new P,materialIndex:0};hs.getNormal(Fl,Ol,Bl,h.normal),u.face=h,u.barycoord=d}return u}var $a=new Vt,ip=new Vt,sp=new Vt,Hg=new Vt,rp=new Je,Vl=new P,Mh=new ti,ap=new Je,Sh=new yr,fo=class extends tt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=wh,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Pn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingBox.expandByPoint(Vl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ti),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vl),this.boundingSphere.expandByPoint(Vl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mh.copy(this.boundingSphere),Mh.applyMatrix4(s),e.ray.intersectsSphere(Mh)!==!1&&(ap.copy(s).invert(),Sh.copy(e.ray).applyMatrix4(ap),!(this.boundingBox!==null&&Sh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Sh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Vt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===wh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Zp?this.bindMatrixInverse.copy(this.bindMatrix).invert():Xe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;ip.fromBufferAttribute(s.attributes.skinIndex,e),sp.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?($a.copy(t),t.set(0,0,0,0)):($a.set(t.x,t.y,t.z,1),t.set(0,0,0)),$a.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=sp.getComponent(r);if(a!==0){let o=ip.getComponent(r);rp.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Hg.copy($a).applyMatrix4(rp),a)}}return t.isVector4&&(t.w=$a.w),t.applyMatrix4(this.bindMatrixInverse)}},da=class extends en{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ws=class extends wn{constructor(e=null,t=1,n=1,s,r,a,o,c,l=pn,u=pn,d,h){super(null,a,o,c,l,u,s,r,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},op=new Je,Vg=new Je,po=class i{constructor(e=[],t=[]){this.uuid=ji(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Xe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Vg;op.multiplyMatrices(o,t[r]),op.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Ws(t,e,e,Ti,Hn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(Xe("Skeleton: No bone found with UUID:",r),a=new da),this.bones.push(a),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},_s=class extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ea=new Je,lp=new Je,Gl=[],cp=new Pn,Gg=new Je,Qa=new tt,eo=new ti,ni=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _s(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Gg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Pn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),cp.copy(e.boundingBox).applyMatrix4(ea),this.boundingBox.union(cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ti),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ea),eo.copy(e.boundingSphere).applyMatrix4(ea),this.boundingSphere.union(eo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Qa.geometry=this.geometry,Qa.material=this.material,Qa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),eo.copy(this.boundingSphere),eo.applyMatrix4(n),e.ray.intersectsSphere(eo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ea),lp.multiplyMatrices(n,ea),Qa.matrixWorld=lp,Qa.raycast(e,Gl);for(let a=0,o=Gl.length;a<o;a++){let c=Gl[a];c.instanceId=r,c.object=this,t.push(c)}Gl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ws(new Float32Array(s*this.count),s,this.count,wc,Hn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},pr=new ti,Wg=new Oe(.5,.5),Wl=new P,Xs=class{constructor(e=new Ni,t=new Ni,n=new Ni,s=new Ni,r=new Ni,a=new Ni){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Mi,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],u=r[4],d=r[5],h=r[6],f=r[7],g=r[8],y=r[9],p=r[10],m=r[11],x=r[12],E=r[13],v=r[14],w=r[15];if(s[0].setComponents(l-a,f-u,m-g,w-x).normalize(),s[1].setComponents(l+a,f+u,m+g,w+x).normalize(),s[2].setComponents(l+o,f+d,m+y,w+E).normalize(),s[3].setComponents(l-o,f-d,m-y,w-E).normalize(),n)s[4].setComponents(c,h,p,v).normalize(),s[5].setComponents(l-c,f-h,m-p,w-v).normalize();else if(s[4].setComponents(l-c,f-h,m-p,w-v).normalize(),t===Mi)s[5].setComponents(l+c,f+h,m+p,w+v).normalize();else if(t===oa)s[5].setComponents(c,h,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),pr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),pr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(pr)}intersectsSprite(e){pr.center.set(0,0,0);let t=Wg.distanceTo(e.center);return pr.radius=.7071067811865476+t,pr.applyMatrix4(e.matrixWorld),this.intersectsSphere(pr)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Wl.x=s.normal.x>0?e.max.x:e.min.x,Wl.y=s.normal.y>0?e.max.y:e.min.y,Wl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},up=new Je,cc=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];up.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Xs),n[s].setFromProjectionMatrix(up,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Xs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Kn=class extends Yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},uc=new P,hc=new P,hp=new Je,to=new yr,Xl=new ti,bh=new P,dp=new P,di=class extends en{constructor(e=new At,t=new Kn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)uc.fromBufferAttribute(t,s-1),hc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=uc.distanceTo(hc);e.setAttribute("lineDistance",new Ct(n,1))}else Xe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(s),Xl.radius+=r,e.ray.intersectsSphere(Xl)===!1)return;hp.copy(s).invert(),to.copy(e.ray).applyMatrix4(hp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,h=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=l){let m=u.getX(y),x=u.getX(y+1),E=ql(this,e,to,c,m,x,y);E&&t.push(E)}if(this.isLineLoop){let y=u.getX(g-1),p=u.getX(f),m=ql(this,e,to,c,y,p,g-1);m&&t.push(m)}}else{let f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,p=g-1;y<p;y+=l){let m=ql(this,e,to,c,y,y+1,y);m&&t.push(m)}if(this.isLineLoop){let y=ql(this,e,to,c,g-1,f,g-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ql(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(uc.fromBufferAttribute(o,s),hc.fromBufferAttribute(o,r),t.distanceSqToSegment(uc,hc,bh,dp)>n)return;bh.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(bh);if(!(l<e.near||l>e.far))return{distance:l,point:dp.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var fp=new P,pp=new P,xs=class extends di{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)fp.fromBufferAttribute(t,s),pp.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+fp.distanceTo(pp);e.setAttribute("lineDistance",new Ct(n,1))}else Xe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},mo=class extends di{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},qs=class extends Yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},mp=new Je,Ph=new yr,Yl=new ti,Kl=new P,Yi=class extends en{constructor(e=new At,t=new qs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(s),Yl.radius+=r,e.ray.intersectsSphere(Yl)===!1)return;mp.copy(s).invert(),Ph.copy(e.ray).applyMatrix4(mp);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,d=n.attributes.position;if(l!==null){let h=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=h,y=f;g<y;g++){let p=l.getX(g);Kl.fromBufferAttribute(d,p),gp(Kl,p,c,s,e,t,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=h,y=f;g<y;g++)Kl.fromBufferAttribute(d,g),gp(Kl,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function gp(i,e,t,n,s,r,a){let o=Ph.distanceSqToPoint(i);if(o<t){let c=new P;Ph.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var go=class extends wn{constructor(e=[],t=Tr,n,s,r,a,o,c,l,u){super(e,t,n,s,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},fi=class extends wn{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ys=class extends wn{constructor(e,t,n=Ui,s,r,a,o=pn,c=pn,l,u=ps,d=1){if(u!==ps&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:d};super(h,s,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ua(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},_o=class extends ys{constructor(e,t=Ui,n=Tr,s,r,a=pn,o=pn,c,l=ps){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},vs=class i extends At{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,f=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Ct(l,3)),this.setAttribute("normal",new Ct(u,3)),this.setAttribute("uv",new Ct(d,2));function g(y,p,m,x,E,v,w,T,_,M,I){let R=v/_,D=w/M,F=v/2,H=w/2,L=T/2,G=_+1,K=M+1,j=0,ce=0,Q=new P;for(let te=0;te<K;te++){let fe=te*D-H;for(let Ne=0;Ne<G;Ne++){let Ve=Ne*R-F;Q[y]=Ve*x,Q[p]=fe*E,Q[m]=L,l.push(Q.x,Q.y,Q.z),Q[y]=0,Q[p]=0,Q[m]=T>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Ne/_),d.push(1-te/M),j+=1}}for(let te=0;te<M;te++)for(let fe=0;fe<_;fe++){let Ne=h+fe+G*te,Ve=h+fe+G*(te+1),re=h+(fe+1)+G*(te+1),Ee=h+(fe+1)+G*te;c.push(Ne,Ve,Ee),c.push(Ve,re,Ee),ce+=6}o.addGroup(f,ce,I),f+=ce,h+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var vr=class i extends At{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new P,u=new Oe;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,h=3;d<=t;d++,h+=3){let f=n+d/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),u.x=(a[h]/e+1)/2,u.y=(a[h+1]/e+1)/2,c.push(u.x,u.y)}for(let d=1;d<=t;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new Ct(a,3)),this.setAttribute("normal",new Ct(o,3)),this.setAttribute("uv",new Ct(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class i extends At{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],g=0,y=[],p=n/2,m=0;x(),a===!1&&(e>0&&E(!0),t>0&&E(!1)),this.setIndex(u),this.setAttribute("position",new Ct(d,3)),this.setAttribute("normal",new Ct(h,3)),this.setAttribute("uv",new Ct(f,2));function x(){let v=new P,w=new P,T=0,_=(t-e)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,D=R*(t-e)+e;for(let F=0;F<=s;F++){let H=F/s,L=H*c+o,G=Math.sin(L),K=Math.cos(L);w.x=D*G,w.y=-R*n+p,w.z=D*K,d.push(w.x,w.y,w.z),v.set(G,_,K).normalize(),h.push(v.x,v.y,v.z),f.push(H,1-R),I.push(g++)}y.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=y[I][M],D=y[I+1][M],F=y[I+1][M+1],H=y[I][M+1];(e>0||I!==0)&&(u.push(R,D,H),T+=3),(t>0||I!==r-1)&&(u.push(D,F,H),T+=3)}l.addGroup(m,T,0),m+=T}function E(v){let w=g,T=new Oe,_=new P,M=0,I=v===!0?e:t,R=v===!0?1:-1;for(let F=1;F<=s;F++)d.push(0,p*R,0),h.push(0,R,0),f.push(.5,.5),g++;let D=g;for(let F=0;F<=s;F++){let L=F/s*c+o,G=Math.cos(L),K=Math.sin(L);_.x=I*K,_.y=p*R,_.z=I*G,d.push(_.x,_.y,_.z),h.push(0,R,0),T.x=G*.5+.5,T.y=K*.5*R+.5,f.push(T.x,T.y),g++}for(let F=0;F<s;F++){let H=w+F,L=D+F;v===!0?u.push(L,L+1,H):u.push(L+1,L,H),M+=3}l.addGroup(m,M,v===!0?1:2),m+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yo=class i extends At{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),u(),this.setAttribute("position",new Ct(r,3)),this.setAttribute("normal",new Ct(r.slice(),3)),this.setAttribute("uv",new Ct(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let E=new P,v=new P,w=new P;for(let T=0;T<t.length;T+=3)f(t[T+0],E),f(t[T+1],v),f(t[T+2],w),c(E,v,w,x)}function c(x,E,v,w){let T=w+1,_=[];for(let M=0;M<=T;M++){_[M]=[];let I=x.clone().lerp(v,M/T),R=E.clone().lerp(v,M/T),D=T-M;for(let F=0;F<=D;F++)F===0&&M===T?_[M][F]=I:_[M][F]=I.clone().lerp(R,F/D)}for(let M=0;M<T;M++)for(let I=0;I<2*(T-M)-1;I++){let R=Math.floor(I/2);I%2===0?(h(_[M][R+1]),h(_[M+1][R]),h(_[M][R])):(h(_[M][R+1]),h(_[M+1][R+1]),h(_[M+1][R]))}}function l(x){let E=new P;for(let v=0;v<r.length;v+=3)E.x=r[v+0],E.y=r[v+1],E.z=r[v+2],E.normalize().multiplyScalar(x),r[v+0]=E.x,r[v+1]=E.y,r[v+2]=E.z}function u(){let x=new P;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];let v=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;a.push(v,1-w)}g(),d()}function d(){for(let x=0;x<a.length;x+=6){let E=a[x+0],v=a[x+2],w=a[x+4],T=Math.max(E,v,w),_=Math.min(E,v,w);T>.9&&_<.1&&(E<.2&&(a[x+0]+=1),v<.2&&(a[x+2]+=1),w<.2&&(a[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,E){let v=x*3;E.x=e[v+0],E.y=e[v+1],E.z=e[v+2]}function g(){let x=new P,E=new P,v=new P,w=new P,T=new Oe,_=new Oe,M=new Oe;for(let I=0,R=0;I<r.length;I+=9,R+=6){x.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),v.set(r[I+6],r[I+7],r[I+8]),T.set(a[R+0],a[R+1]),_.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),w.copy(x).add(E).add(v).divideScalar(3);let D=p(w);y(T,R+0,x,D),y(_,R+2,E,D),y(M,R+4,v,D)}}function y(x,E,v,w){w<0&&x.x===1&&(a[E]=x.x-1),v.x===0&&v.z===0&&(a[E]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Ys=class i extends yo{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var vo=class i extends yo{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ms=class i extends At{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,u=c+1,d=e/o,h=t/c,f=[],g=[],y=[],p=[];for(let m=0;m<u;m++){let x=m*h-a;for(let E=0;E<l;E++){let v=E*d-r;g.push(v,-x,0),y.push(0,0,1),p.push(E/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let E=x+l*m,v=x+l*(m+1),w=x+1+l*(m+1),T=x+1+l*m;f.push(E,v,T),f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Mo=class i extends At{constructor(e=.5,t=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],u=[],d=e,h=(t-e)/s,f=new P,g=new Oe;for(let y=0;y<=s;y++){for(let p=0;p<=n;p++){let m=r+p/n*a;f.x=d*Math.cos(m),f.y=d*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,u.push(g.x,g.y)}d+=h}for(let y=0;y<s;y++){let p=y*(n+1);for(let m=0;m<n;m++){let x=m+p,E=x,v=x+n+1,w=x+n+2,T=x+1;o.push(E,v,T),o.push(v,w,T)}}this.setIndex(o),this.setAttribute("position",new Ct(c,3)),this.setAttribute("normal",new Ct(l,3)),this.setAttribute("uv",new Ct(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var mn=class i extends At{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new P,h=new P,f=[],g=[],y=[],p=[];for(let m=0;m<=n;m++){let x=[],E=m/n,v=a+E*o,w=e*Math.cos(v),T=Math.sqrt(e*e-w*w),_=0;m===0&&a===0?_=.5/t:m===n&&c===Math.PI&&(_=-.5/t);for(let M=0;M<=t;M++){let I=M/t,R=s+I*r;d.x=-T*Math.cos(R),d.y=w,d.z=T*Math.sin(R),g.push(d.x,d.y,d.z),h.copy(d).normalize(),y.push(h.x,h.y,h.z),p.push(I+_,1-E),x.push(l++)}u.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let E=u[m][x+1],v=u[m][x],w=u[m+1][x],T=u[m+1][x+1];(m!==0||a>0)&&f.push(E,v,T),(m!==n-1||c<Math.PI)&&f.push(v,w,T)}this.setIndex(f),this.setAttribute("position",new Ct(g,3)),this.setAttribute("normal",new Ct(y,3)),this.setAttribute("uv",new Ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(_p(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(_p(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Vn(i){let e={};for(let t=0;t<i.length;t++){let n=Rr(i[t]);for(let s in n)e[s]=n[s]}return e}function _p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Xg(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function od(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Is={clone:Rr,merge:Vn},qg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gt=class extends Yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qg,this.fragmentShader=Yg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Xg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fa=class extends Gt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Wt=class extends Yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new Oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new un,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends Wt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Oe(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){mr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var dc=class extends Yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends Yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function Kg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function xp(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=i[o+c]}return s}function Zg(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}var Ki=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rh,endingEnd:Rh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ch:r=e,o=2*t-n;break;case Ih:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ch:a=e,c=2*n-t;break;case Ih:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),y=g*g,p=y*g,m=-h*p+2*h*y-h*g,x=(1+h)*p+(-1.5-2*h)*y+(-.5+h)*g+1,E=(-1-f)*p+(1.5+f)*y+.5*g,v=f*p-f*y;for(let w=0;w!==o;++w)r[w]=m*a[u+w]+x*a[l+w]+E*a[c+w]+v*a[d+w];return r}},mc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=(n-t)/(s-t),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},gc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},_c=class extends Ki{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let g=(n-t)/(s-t),y=1-g;for(let p=0;p!==o;++p)r[p]=a[l+p]*y+a[c+p]*g;return r}let h=o*2,f=e-1;for(let g=0;g!==o;++g){let y=a[l+g],p=a[c+g],m=f*h+g*2,x=d[m],E=d[m+1],v=e*h+g*2,w=u[v],T=u[v+1],_=jg(n,t,x,w,s);r[g]=hm(_,y,E,T,p)}return r}};function hm(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Jg(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function jg(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=hm(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=Jg(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var ii=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vs(t,this.TimeBufferType),this.values=Vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vs(e.times,Array),values:Vs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),no(e.settings)&&(n.settings={inTangents:Vs(e.settings.inTangents,Array),outTangents:Vs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new _c(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case jl:t=this.InterpolantFactoryMethodSmooth;break;case Ah:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return jl;case this.InterpolantFactoryMethodBezier:return Ah}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;no(this.settings)&&(yp(this.settings.inTangents,e),yp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;no(this.settings)&&(vp(this.settings.inTangents,e),vp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){st("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){st("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&rg(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){st("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],u=e[o+1];if(l!==u&&(o!==1||l!==e[0]))if(s)c=!0;else{let d=o*n,h=d-n,f=d+n;for(let g=0;g!==n;++g){let y=t[d+g];if(y!==t[h+g]||y!==t[f+g]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)t[h+f]=t[d+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vp(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=_r;var Ss=class extends ii{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="bool";Ss.prototype.ValueBufferType=Array;Ss.prototype.DefaultInterpolation=gr;Ss.prototype.InterpolantFactoryMethodLinear=void 0;Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var So=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};So.prototype.ValueTypeName="color";var bs=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};bs.prototype.ValueTypeName="number";var xc=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let u=l+o;l!==u;l+=4)jt.slerpFlat(r,0,a,l-o,a,l,c);return r}},Es=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Es.prototype.ValueTypeName="quaternion";Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ii{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=gr;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Ks=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}};Ks.prototype.ValueTypeName="vector";var bo=class{constructor(e="",t=-1,n=[],s=Jp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ji(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(Qg(n[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(ii.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let u=Kg(c);c=xp(c,1,u),l=xp(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new bs(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],u=l.name.match(r);if(u&&u.length>1){let d=u[1],h=s[d];h||(s[d]=h=[]),h.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function $g(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return bs;case"vector":case"vector2":case"vector3":case"vector4":return Ks;case"color":return So;case"quaternion":return Es;case"bool":case"boolean":return Ss;case"string":return Ts}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Qg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=$g(i.type);if(i.times===void 0){let n=[],s=[];Zg(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),no(i.settings)&&(t.settings={inTangents:Vs(i.settings.inTangents,Float32Array),outTangents:Vs(i.settings.outTangents,Float32Array)}),t}var Wi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Mp(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Mp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Mp(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var pa=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new pa,pi=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pi.DEFAULT_MATERIAL_NAME="__DEFAULT";var us={},Lh=class extends Error{constructor(e,t){super(e),this.response=t}},Zi=class extends pi{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Wi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(us[e]!==void 0){us[e].push({onLoad:t,onProgress:n,onError:s});return}us[e]=[],us[e].push({onLoad:t,onProgress:n,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Xe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=us[e],d=l.body.getReader(),h=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=h?parseInt(h):0,g=f!==0,y=0,p=new ReadableStream({start(m){x();function x(){d.read().then(({done:E,value:v})=>{if(E)m.close();else{y+=v.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let T=0,_=u.length;T<_;T++){let M=u[T];M.onProgress&&M.onProgress(w)}m.enqueue(v),x()}},E=>{m.error(E)})}}});return new Response(p)}else throw new Lh(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o==="")return l.text();{let d=/charset="?([^;"\s]*)"?/i.exec(o),h=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(h);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{Wi.add(`file:${e}`,l);let u=us[e];delete us[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{let u=us[e];if(u===void 0)throw this.manager.itemError(e),l;delete us[e];for(let d=0,h=u.length;d<h;d++){let f=u[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var ta=new WeakMap,yc=class extends pi{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let d=ta.get(a);d===void 0&&(d=[],ta.set(a,d)),d.push({onLoad:t,onError:s})}return a}let o=la("img");function c(){u(),t&&t(this);let d=ta.get(this)||[];for(let h=0;h<d.length;h++){let f=d[h];f.onLoad&&f.onLoad(this)}ta.delete(this),r.manager.itemEnd(e)}function l(d){u(),s&&s(d),Wi.remove(`image:${e}`);let h=ta.get(this)||[];for(let f=0;f<h.length;f++){let g=h[f];g.onError&&g.onError(d)}ta.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Wi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}};var Eo=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=this,a=new Ws,o=new Zi(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setResponseType("arraybuffer"),o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(r.withCredentials),o.load(e,function(c){let l;try{l=r.parse(c)}catch(u){s!==void 0?s(u):st(u);return}r._applyTexData(a,l),t&&t(a,l)},n,s),a}createDataTexture(e){let t=new Ws;return this._applyTexData(t,this.parse(e)),t}_applyTexData(e,t){t.image!==void 0?e.image=t.image:t.data!==void 0&&(e.image.width=t.width,e.image.height=t.height,e.image.data=t.data),e.wrapS=t.wrapS!==void 0?t.wrapS:ei,e.wrapT=t.wrapT!==void 0?t.wrapT:ei,e.magFilter=t.magFilter!==void 0?t.magFilter:Kt,e.minFilter=t.minFilter!==void 0?t.minFilter:Kt,e.anisotropy=t.anisotropy!==void 0?t.anisotropy:1,t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.mipmaps!==void 0&&(e.mipmaps=t.mipmaps,e.minFilter=gi),t.mipmapCount===1&&(e.minFilter=Kt),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),e.needsUpdate=!0}},Zs=class extends pi{constructor(e){super(e)}load(e,t,n,s){let r=new wn,a=new yc(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Js=class extends en{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},To=class extends Js{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Eh=new Je,Sp=new P,bp=new P,ma=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Oe(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xs,this._frameExtents=new Oe(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sp),bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Eh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Eh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===oa||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Eh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Zl=new P,Jl=new jt,Gi=new P,wo=class extends en{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,Jl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,Gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Zl,Jl,Gi),Gi.x===1&&Gi.y===1&&Gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,Gi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hs=new P,Ep=new Oe,Tp=new Oe,En=class extends wo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(io*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return xr*2*Math.atan(Math.tan(io*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-e/Hs.z)}getViewSize(e,t){return this.getViewBounds(e,Ep,Tp),t.subVectors(Tp,Ep)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(io*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Dh=class extends ma{constructor(){super(new En(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=xr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Ao=class extends Js{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Dh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Nh=class extends ma{constructor(){super(new En(90,1,.5,500)),this.isPointLightShadow=!0}},ws=class extends Js{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Nh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},As=class extends wo{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Uh=class extends ma{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Mr=class extends Js{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(en.DEFAULT_UP),this.updateMatrix(),this.target=new en,this.shadow=new Uh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Sr=class extends Js{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}};var mi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Th=new WeakMap,Ro=class extends pi{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Xe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Xe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Wi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{Th.has(a)===!0?(s&&s(Th.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(l),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Wi.add(`image-bitmap:${e}`,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Th.set(c,l),Wi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});Wi.add(`image-bitmap:${e}`,c),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var na=-90,ia=1,ga=class extends en{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new En(na,ia,e,t);s.layers=this.layers,this.add(s);let r=new En(na,ia,e,t);r.layers=this.layers,this.add(r);let a=new En(na,ia,e,t);a.layers=this.layers,this.add(a);let o=new En(na,ia,e,t);o.layers=this.layers,this.add(o);let c=new En(na,ia,e,t);c.layers=this.layers,this.add(c);let l=new En(na,ia,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},vc=class extends En{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Co=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=e_.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function e_(){this._document.hidden===!1&&this.reset()}var ld="\\[\\]\\.:\\/",t_=new RegExp("["+ld+"]","g"),cd="[^"+ld+"]",n_="[^"+ld.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",cd),s_=/(WCOD+)?/.source.replace("WCOD",n_),r_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),a_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),o_=new RegExp("^"+i_+s_+r_+a_+"$"),l_=["material","materials","bones","map"],Fh=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(e){let t=o_.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);l_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;st("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Fh;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s1=new Float32Array(1);var Io=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xe("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};var Oh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function ud(i,e,t,n){let s=c_(n);switch(t){case Zh:return i*e;case wc:return i*e/s.components*s.byteLength;case Ac:return i*e/s.components*s.byteLength;case js:return i*e*2/s.components*s.byteLength;case Rc:return i*e*2/s.components*s.byteLength;case Jh:return i*e*3/s.components*s.byteLength;case Ti:return i*e*4/s.components*s.byteLength;case Cc:return i*e*4/s.components*s.byteLength;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Pc:case Dc:return Math.max(i,16)*Math.max(e,8)/4;case Ic:case Lc:return Math.max(i,8)*Math.max(e,8)/2;case Nc:case Uc:case Oc:case Bc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Fc:case Vo:case kc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Hc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Wc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Xc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Yc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jc:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $c:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Qc:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case eu:case tu:case nu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case iu:case su:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Go:case ru:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function c_(i){switch(i){case si:case Xh:return{byteLength:1,components:1};case Sa:case qh:case _n:return{byteLength:2,components:1};case Ec:case Tc:return{byteLength:2,components:4};case Ui:case bc:case Hn:return{byteLength:4,components:1};case Yh:case Kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Nm(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function h_(i){let e=new WeakMap;function t(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,u);else{d.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<d.length;f++){let g=d[h],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++h,d[h]=y)}d.length=h+1;for(let f=0,g=d.length;f<g;f++){let y=d[f];i.bufferSubData(l,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(i.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f_=`#ifdef USE_ALPHAHASH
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
#endif`,p_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,__=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x_=`#ifdef USE_AOMAP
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
#endif`,y_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
#endif`,M_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,E_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T_=`#ifdef USE_IRIDESCENCE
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
#endif`,w_=`#ifdef USE_BUMPMAP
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,L_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,D_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,N_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,U_=`#define PI 3.141592653589793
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
} // validated`,F_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,K_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,J_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$_=`#ifdef USE_GRADIENTMAP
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
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`uniform sampler2D dfgLUT;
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
}`,ux=`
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_x=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,Sx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ex=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tx=`#if defined( USE_MORPHCOLORS )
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
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ax=`#ifdef USE_MORPHTARGETS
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
#endif`,Rx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ix=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ox=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jx=`float getShadowMask() {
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
}`,jx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$x=`#ifdef USE_SKINNING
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
#endif`,Qx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ey=`#ifdef USE_SKINNING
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
#endif`,ty=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ny=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,iy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ry=`#ifdef USE_TRANSMISSION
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
#endif`,ay=`#ifdef USE_TRANSMISSION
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
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ly=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dy=`uniform sampler2D t2D;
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform float backgroundBlurriness;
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_y=`#include <common>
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
}`,xy=`#if DEPTH_PACKING == 3200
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
}`,yy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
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
}`,My=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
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
}`,Ey=`uniform vec3 diffuse;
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
}`,Ty=`#include <common>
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
}`,wy=`uniform vec3 diffuse;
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
}`,Ay=`#define LAMBERT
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
}`,Ry=`#define LAMBERT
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
}`,Cy=`#define MATCAP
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
}`,Iy=`#define MATCAP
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
}`,Py=`#define NORMAL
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
}`,Ly=`#define NORMAL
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
}`,Dy=`#define PHONG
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
}`,Ny=`#define PHONG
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
}`,Uy=`#define STANDARD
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
}`,Fy=`#define STANDARD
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
}`,Oy=`#define TOON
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
}`,By=`#define TOON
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
}`,ky=`uniform float size;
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
}`,zy=`uniform vec3 diffuse;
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
}`,Hy=`#include <common>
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
}`,Vy=`uniform vec3 color;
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
}`,Gy=`uniform float rotation;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:d_,alphahash_pars_fragment:f_,alphamap_fragment:p_,alphamap_pars_fragment:m_,alphatest_fragment:g_,alphatest_pars_fragment:__,aomap_fragment:x_,aomap_pars_fragment:y_,batching_pars_vertex:v_,batching_vertex:M_,begin_vertex:S_,beginnormal_vertex:b_,bsdfs:E_,iridescence_fragment:T_,bumpmap_pars_fragment:w_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:C_,clipping_planes_vertex:I_,color_fragment:P_,color_pars_fragment:L_,color_pars_vertex:D_,color_vertex:N_,common:U_,defaultnormal_vertex:F_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:k_,emissivemap_pars_fragment:z_,colorspace_fragment:H_,colorspace_pars_fragment:V_,envmap_fragment:G_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:ix,envmap_vertex:Y_,fog_vertex:K_,fog_pars_vertex:Z_,fog_fragment:J_,fog_pars_fragment:j_,gradientmap_pars_fragment:$_,lightmap_pars_fragment:Q_,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:rx,lights_phong_fragment:ax,lights_phong_pars_fragment:ox,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:ux,lights_fragment_maps:hx,lights_fragment_end:dx,lightprobes_pars_fragment:fx,logdepthbuf_fragment:px,logdepthbuf_pars_fragment:mx,logdepthbuf_pars_vertex:gx,logdepthbuf_vertex:_x,map_fragment:xx,map_pars_fragment:yx,map_particle_fragment:vx,map_particle_pars_fragment:Mx,metalnessmap_fragment:Sx,metalnessmap_pars_fragment:bx,morphinstance_vertex:Ex,morphcolor_vertex:Tx,morphnormal_vertex:wx,morphtarget_pars_vertex:Ax,morphtarget_vertex:Rx,normal_fragment_begin:Cx,normal_fragment_maps:Ix,normal_pars_fragment:Px,normal_pars_vertex:Lx,normal_vertex:Dx,normalmap_pars_fragment:Nx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Fx,clearcoat_pars_fragment:Ox,iridescence_pars_fragment:Bx,opaque_fragment:kx,packing:zx,premultiplied_alpha_fragment:Hx,project_vertex:Vx,dithering_fragment:Gx,dithering_pars_fragment:Wx,roughnessmap_fragment:Xx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Yx,shadowmap_pars_vertex:Kx,shadowmap_vertex:Zx,shadowmask_pars_fragment:Jx,skinbase_vertex:jx,skinning_pars_vertex:$x,skinning_vertex:Qx,skinnormal_vertex:ey,specularmap_fragment:ty,specularmap_pars_fragment:ny,tonemapping_fragment:iy,tonemapping_pars_fragment:sy,transmission_fragment:ry,transmission_pars_fragment:ay,uv_pars_fragment:oy,uv_pars_vertex:ly,uv_vertex:cy,worldpos_vertex:uy,background_vert:hy,background_frag:dy,backgroundCube_vert:fy,backgroundCube_frag:py,cube_vert:my,cube_frag:gy,depth_vert:_y,depth_frag:xy,distance_vert:yy,distance_frag:vy,equirect_vert:My,equirect_frag:Sy,linedashed_vert:by,linedashed_frag:Ey,meshbasic_vert:Ty,meshbasic_frag:wy,meshlambert_vert:Ay,meshlambert_frag:Ry,meshmatcap_vert:Cy,meshmatcap_frag:Iy,meshnormal_vert:Py,meshnormal_frag:Ly,meshphong_vert:Dy,meshphong_frag:Ny,meshphysical_vert:Uy,meshphysical_frag:Fy,meshtoon_vert:Oy,meshtoon_frag:By,points_vert:ky,points_frag:zy,shadow_vert:Hy,shadow_frag:Vy,sprite_vert:Gy,sprite_frag:Wy},De={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Qi={basic:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Vn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Vn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new _e(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Vn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Vn([De.points,De.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Vn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Vn([De.common,De.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Vn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Vn([De.sprite,De.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Vn([De.common,De.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Vn([De.lights,De.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Qi.physical={uniforms:Vn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var cu={r:0,b:0,g:0},Xy=new Je,Um=new ut;Um.set(-1,0,0,0,1,0,0,0,1);function qy(i,e,t,n,s,r){let a=new _e(0),o=s===!0?0:1,c,l,u=null,d=0,h=null;function f(x){let E=x.isScene===!0?x.background:null;if(E&&E.isTexture){let v=x.backgroundBlurriness>0;E=e.get(E,v)}return E}function g(x){let E=!1,v=f(x);v===null?p(a,o):v&&v.isColor&&(p(v,1),E=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(x,E){let v=f(E);v&&v.isCubeTexture?(l===void 0&&(l=new tt(new vs(1,1,1),new Gt({name:"BackgroundCubeMaterial",uniforms:Rr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(E.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Um),l.material.toneMapped=mt.getTransfer(v.colorSpace)!==Ut,(u!==v||d!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new tt(new Ms(2,2),new Gt({name:"BackgroundMaterial",uniforms:Rr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.toneMapped=mt.getTransfer(v.colorSpace)!==Ut,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,E){x.getRGB(cu,od(i)),t.buffers.color.setClear(cu.r,cu.g,cu.b,E,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),o=E,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,p(a,o)},render:g,addToRenderList:y,dispose:m}}function Yy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,F,H,L,G){let K=!1,j=d(D,L,H,F);r!==j&&(r=j,l(r.object)),K=f(D,L,H,G),K&&g(D,L,H,G),G!==null&&e.update(G,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(D,F,H,L),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function c(){return i.createVertexArray()}function l(D){return i.bindVertexArray(D)}function u(D){return i.deleteVertexArray(D)}function d(D,F,H,L){let G=L.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let j=D.isInstancedMesh===!0?D.id:0,ce=K[j];ce===void 0&&(ce={},K[j]=ce);let Q=ce[H.id];Q===void 0&&(Q={},ce[H.id]=Q);let te=Q[G];return te===void 0&&(te=h(c()),Q[G]=te),te}function h(D){let F=[],H=[],L=[];for(let G=0;G<t;G++)F[G]=0,H[G]=0,L[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:L,object:D,attributes:{},index:null}}function f(D,F,H,L){let G=r.attributes,K=F.attributes,j=0,ce=H.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let fe=G[Q],Ne=K[Q];if(Ne===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(Ne=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(Ne=D.instanceColor)),fe===void 0||fe.attribute!==Ne||Ne&&fe.data!==Ne.data)return!0;j++}return r.attributesNum!==j||r.index!==L}function g(D,F,H,L){let G={},K=F.attributes,j=0,ce=H.getAttributes();for(let Q in ce)if(ce[Q].location>=0){let fe=K[Q];fe===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(fe=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(fe=D.instanceColor));let Ne={};Ne.attribute=fe,fe&&fe.data&&(Ne.data=fe.data),G[Q]=Ne,j++}r.attributes=G,r.attributesNum=j,r.index=L}function y(){let D=r.newAttributes;for(let F=0,H=D.length;F<H;F++)D[F]=0}function p(D){m(D,0)}function m(D,F){let H=r.newAttributes,L=r.enabledAttributes,G=r.attributeDivisors;H[D]=1,L[D]===0&&(i.enableVertexAttribArray(D),L[D]=1),G[D]!==F&&(i.vertexAttribDivisor(D,F),G[D]=F)}function x(){let D=r.newAttributes,F=r.enabledAttributes;for(let H=0,L=F.length;H<L;H++)F[H]!==D[H]&&(i.disableVertexAttribArray(H),F[H]=0)}function E(D,F,H,L,G,K,j){j===!0?i.vertexAttribIPointer(D,F,H,G,K):i.vertexAttribPointer(D,F,H,L,G,K)}function v(D,F,H,L){y();let G=L.attributes,K=H.getAttributes(),j=F.defaultAttributeValues;for(let ce in K){let Q=K[ce];if(Q.location>=0){let te=G[ce];if(te===void 0&&(ce==="instanceMatrix"&&D.instanceMatrix&&(te=D.instanceMatrix),ce==="instanceColor"&&D.instanceColor&&(te=D.instanceColor)),te!==void 0){let fe=te.normalized,Ne=te.itemSize,Ve=e.get(te);if(Ve===void 0)continue;let re=Ve.buffer,Ee=Ve.type,Be=Ve.bytesPerElement,je=Ee===i.INT||Ee===i.UNSIGNED_INT||te.gpuType===bc;if(te.isInterleavedBufferAttribute){let Pe=te.data,ot=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Bt=te.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let $e=0;$e<Q.locationSize;$e++)m(Q.location+$e,Pe.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let $e=0;$e<Q.locationSize;$e++)p(Q.location+$e);i.bindBuffer(i.ARRAY_BUFFER,re);for(let $e=0;$e<Q.locationSize;$e++)E(Q.location+$e,Ne/Q.locationSize,Ee,fe,ot*Be,(Bt+Ne/Q.locationSize*$e)*Be,je)}else{if(te.isInstancedBufferAttribute){for(let Pe=0;Pe<Q.locationSize;Pe++)m(Q.location+Pe,te.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let Pe=0;Pe<Q.locationSize;Pe++)p(Q.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,re);for(let Pe=0;Pe<Q.locationSize;Pe++)E(Q.location+Pe,Ne/Q.locationSize,Ee,fe,Ne*Be,Ne/Q.locationSize*Pe*Be,je)}}else if(j!==void 0){let fe=j[ce];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(Q.location,fe);break;case 3:i.vertexAttrib3fv(Q.location,fe);break;case 4:i.vertexAttrib4fv(Q.location,fe);break;default:i.vertexAttrib1fv(Q.location,fe)}}}}x()}function w(){I();for(let D in n){let F=n[D];for(let H in F){let L=F[H];for(let G in L){let K=L[G];for(let j in K)u(K[j].object),delete K[j];delete L[G]}}delete n[D]}}function T(D){if(n[D.id]===void 0)return;let F=n[D.id];for(let H in F){let L=F[H];for(let G in L){let K=L[G];for(let j in K)u(K[j].object),delete K[j];delete L[G]}}delete n[D.id]}function _(D){for(let F in n){let H=n[F];for(let L in H){let G=H[L];if(G[D.id]===void 0)continue;let K=G[D.id];for(let j in K)u(K[j].object),delete K[j];delete G[D.id]}}}function M(D){for(let F in n){let H=n[F],L=D.isInstancedMesh===!0?D.id:0,G=H[L];if(G!==void 0){for(let K in G){let j=G[K];for(let ce in j)u(j[ce].object),delete j[ce];delete G[K]}delete H[L],Object.keys(H).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:_,initAttributes:y,enableAttribute:p,disableUnusedAttributes:x}}function Ky(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,u){u!==0&&(i.drawArraysInstanced(n,c,l,u),t.update(l,n,u))}function o(c,l,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,u);let h=0;for(let f=0;f<u;f++)h+=l[f];t.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==Ti&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let M=_===_n&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==si&&_!==Hn&&!M&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(Xe("WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:v,maxSamples:w,samples:T}}function Jy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Ni,o=new ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){let g=d.clippingPlanes,y=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?u(null):l();else{let x=r?0:n,E=x*4,v=m.clippingState||null;c.value=v,v=u(g,h,E,f);for(let w=0;w!==E;++w)v[w]=t[w];m.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,h,f,g){let y=d!==null?d.length:0,p=null;if(y!==0){if(p=c.value,g!==!0||p===null){let m=f+y*4,x=h.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,v=f;E!==y;++E,v+=4)a.copy(d[E]).applyMatrix4(x,o),a.normal.toArray(p,v),p[v+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var Yo=class extends An{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new go(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new vs(5,5,5),r=new Gt({name:"CubemapFromEquirect",uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:Rs});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===gi&&(t.minFilter=Kt),new ga(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fm=256,jy=3,$y=20,Fm=256,Om=16,Qy=3,ev=new P,tv=new _e,Ta=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ga(1,10,null),this._boxMesh=new tt(new vs(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ev}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,h=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(tv));let p=new ga(n,s,u);return p.position.copy(o),p.update(c,e),c.autoClear=d,c.autoClearColor=h,c.autoClearDepth=f,c.autoClearStencil=g,e.background=y,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(fm,sd(e))}_fromTexture(e,t){e.mapping===Tr||e.mapping===ya?this._setSize(e.image.length===0?fm:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pm(e,!1,!1),n=Math.log2(e)-jy;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pm(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Tr||e.mapping===ya?(this._cubemapMaterial===null&&(this._cubemapMaterial=gm()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mm()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=nv(),this._integrationMaterial=iv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Om);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qy)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Fm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=sv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function pm(i,e,t){return new Yo(i,{minFilter:gi,generateMipmaps:e,type:_n,colorSpace:Tn,depthBuffer:t})}function Ko(i,e,t){return new Gt({name:i,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:gn,blending:Rs,depthTest:!1,depthWrite:!1})}function nv(){return Ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fm}u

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
	`)}function iv(){return Ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Om}},`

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
	`)}function sv(){return Ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$y}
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
	`)}function mm(){return Ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gm(){return Ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function rv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===va||f===Mc)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let y=new Yo(g.height);return y.fromEquirectangularTexture(i,h),e.set(h,y),h.addEventListener("dispose",l),o(y.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,g=f===va||f===Mc,y=f===Tr||f===ya;if(g||y){let p=t.get(h),m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new Ta(i)),p=g?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let x=h.image;return g&&x&&x.height>0||y&&x&&c(x)?(n===null&&(n=new Ta(i)),p=g?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,f){return f===va?h.mapping=Tr:f===Mc&&(h.mapping=ya),h}function c(h){let f=0,g=6;for(let y=0;y<g;y++)h[y]!==void 0&&f++;return f===g}function l(h){let f=h.target;f.removeEventListener("dispose",l);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function av(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&mr("WebGLRenderer: "+n+" extension not supported."),s}}}function ov(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let y=r.get(g);y&&(e.remove(y),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function l(g,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function u(g){let y=g.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function d(g){let y=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=y!==null?y.array.length:p.array.length/3-1,E=p.count>=65535?ho:uo,v=new E(Math.ceil(x/3)*6,1),w=v.array;if(y!==null){let _=y.array;m=y.version;for(let M=0,I=0;M<x;M+=3){let R=_[M+0],D=_[M+1],F=_[M+2];w[I++]=R,w[I++]=D,w[I++]=D,w[I++]=F,w[I++]=F,w[I++]=R}}else{m=p.version;for(let _=0,M=0;_<x;_+=3){let I=_+0,R=_+1,D=_+2;w[M++]=I,w[M++]=R,w[M++]=R,w[M++]=D,w[M++]=D,w[M++]=I}}v.version=m;let T=r.get(g);T&&e.remove(T),r.set(g,v)}function h(g){let y=r.get(g);if(y){let p=g.index;p!==null&&y.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let y=s[g].deref();y!==void 0&&c(y)}}return{get:l,update:u,getWireframeAttribute:h,dispose:f}}function lv(i,e,t){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,h){i.drawElements(n,h,r,d*a),t.update(h,n,1)}function l(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),t.update(h,n,f))}function u(d,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let y=0;for(let p=0;p<f;p++)y+=h[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function cv(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:st("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,e,t){let n=new WeakMap,s=new Vt;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],E=0;f===!0&&(E=1),g===!0&&(E=2),y===!0&&(E=3);let v=o.attributes.position.count*E,w=1;v>e.maxTextureSize&&(w=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let T=new Float32Array(v*w*4*d),_=new oo(T,v,w,d);_.type=Hn,_.needsUpdate=!0;let M=E*4;for(let R=0;R<d;R++){let D=p[R],F=m[R],H=x[R],L=v*w*4*R;for(let G=0;G<D.count;G++){let K=G*M;f===!0&&(s.fromBufferAttribute(D,G),T[L+K+0]=s.x,T[L+K+1]=s.y,T[L+K+2]=s.z,T[L+K+3]=0),g===!0&&(s.fromBufferAttribute(F,G),T[L+K+4]=s.x,T[L+K+5]=s.y,T[L+K+6]=s.z,T[L+K+7]=0),y===!0&&(s.fromBufferAttribute(H,G),T[L+K+8]=s.x,T[L+K+9]=s.y,T[L+K+10]=s.z,T[L+K+11]=H.itemSize===4?s.w:1)}}h={count:d,texture:_,size:new Oe(v,w)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let y=0;y<l.length;y++)f+=l[y];let g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function hv(i,e,t,n,s){let r=new WeakMap;function a(l){let u=s.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==u&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,u))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function c(l){let u=l.target;u.removeEventListener("dispose",c),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var dv={[Lo]:"LINEAR_TONE_MAPPING",[Do]:"REINHARD_TONE_MAPPING",[No]:"CINEON_TONE_MAPPING",[Er]:"ACES_FILMIC_TONE_MAPPING",[Fo]:"AGX_TONE_MAPPING",[Oo]:"NEUTRAL_TONE_MAPPING",[Uo]:"CUSTOM_TONE_MAPPING"};function fv(i,e,t,n,s,r){let a=new An(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,u=new At;u.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ct([0,2,0,0,2,0],2));let d=new fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new tt(u,d),f=new As(-1,1,1,-1,0,1),g=null,y=null,p=!1,m,x=null,E=[],v=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),c!==null&&c.setSize(w,T);for(let _=0;_<E.length;_++){let M=E[_];M.setSize&&M.setSize(w,T)}},this.setEffects=function(w){E=w,v=E.length>0&&E[0].isRenderPass===!0;let T=a.width,_=a.height;E.length>0&&o===null&&(o=new An(T,_,{type:_n,depthBuffer:!1,stencilBuffer:!1}),c=new An(T,_,{type:_n,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&E.some(I=>I.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&l===null&&(l=new ys(T,_),r===!0&&(l.format=Cs,l.type=Ar)),a.dispose(),a.depthTexture=M?l:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let I=0;I<E.length;I++){let R=E[I];R.setSize&&R.setSize(T,_),M&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(w,T){if(p||w.toneMapping===Ji&&E.length===0)return!1;if(x=T,T!==null){let _=T.width,M=T.height;(a.width!==_||a.height!==M)&&this.setSize(_,M)}return v===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Ji,!0},this.hasRenderPass=function(){return v},this.end=function(w,T){w.toneMapping=m,p=!0;let _=a,M=o;for(let I=0;I<E.length;I++){let R=E[I];R.enabled!==!1&&(R.render(w,M,_,T),R.needsSwap!==!1&&(_=M,M=M===o?c:o))}if(g!==w.outputColorSpace||y!==w.toneMapping){g=w.outputColorSpace,y=w.toneMapping,d.defines={},mt.getTransfer(g)===Ut&&(d.defines.SRGB_TRANSFER="");let I=dv[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(h,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Bm=new wn,km=new ys(1,1),zm=new _o(1),Hm=new oo,Vm=new lc,Gm=new go,_m=[],xm=[],ym=new Float32Array(16),vm=new Float32Array(9),Mm=new Float32Array(4);function wa(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=_m[s];if(r===void 0&&(r=new Float32Array(s),_m[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Rn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function du(i,e){let t=xm[e];t===void 0&&(t=new Int32Array(e),xm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function pv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function mv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2fv(this.addr,e),Cn(t,e)}}function gv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rn(t,e))return;i.uniform3fv(this.addr,e),Cn(t,e)}}function _v(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4fv(this.addr,e),Cn(t,e)}}function xv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;Mm.set(n),i.uniformMatrix2fv(this.addr,!1,Mm),Cn(t,n)}}function yv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;vm.set(n),i.uniformMatrix3fv(this.addr,!1,vm),Cn(t,n)}}function vv(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Rn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Cn(t,e)}else{if(Rn(t,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),Cn(t,n)}}function Mv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Sv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2iv(this.addr,e),Cn(t,e)}}function bv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3iv(this.addr,e),Cn(t,e)}}function Ev(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4iv(this.addr,e),Cn(t,e)}}function Tv(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function wv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rn(t,e))return;i.uniform2uiv(this.addr,e),Cn(t,e)}}function Av(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rn(t,e))return;i.uniform3uiv(this.addr,e),Cn(t,e)}}function Rv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rn(t,e))return;i.uniform4uiv(this.addr,e),Cn(t,e)}}function fu(i){return i.version===0&&(i.compareFunction=ed,i.needsUpdate=!0),i}function Cv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fu(km):r=Bm,t.setTexture2D(e||r,s)}function Iv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Vm,s)}function Pv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fu(zm):r=Gm,t.setTextureCube(e||r,s)}function Lv(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Hm,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return _v;case 35674:return xv;case 35675:return yv;case 35676:return vv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return bv;case 35669:case 35673:return Ev;case 5125:return Tv;case 36294:return wv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Pv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Nv(i,e){i.uniform1fv(this.addr,e)}function Uv(i,e){let t=wa(e,this.size,2);i.uniform2fv(this.addr,t)}function Fv(i,e){let t=wa(e,this.size,3);i.uniform3fv(this.addr,t)}function Ov(i,e){let t=wa(e,this.size,4);i.uniform4fv(this.addr,t)}function Bv(i,e){let t=wa(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function kv(i,e){let t=wa(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function zv(i,e){let t=wa(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Hv(i,e){i.uniform1iv(this.addr,e)}function Vv(i,e){i.uniform2iv(this.addr,e)}function Gv(i,e){i.uniform3iv(this.addr,e)}function Wv(i,e){i.uniform4iv(this.addr,e)}function Xv(i,e){i.uniform1uiv(this.addr,e)}function qv(i,e){i.uniform2uiv(this.addr,e)}function Yv(i,e){i.uniform3uiv(this.addr,e)}function Kv(i,e){i.uniform4uiv(this.addr,e)}function Zv(i,e,t){let n=this.cache,s=e.length,r=du(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fu(km):a=Bm;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Jv(i,e,t){let n=this.cache,s=e.length,r=du(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Vm,r[a])}function jv(i,e,t){let n=this.cache,s=e.length,r=du(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fu(zm):a=Gm;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function $v(i,e,t){let n=this.cache,s=e.length,r=du(t,s);Rn(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Hm,r[a])}function Qv(i){switch(i){case 5126:return Nv;case 35664:return Uv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return kv;case 35676:return zv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return Kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Zv;case 35679:case 36299:case 36307:return Jv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return $v}}var fd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Dv(t.type)}},pd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qv(t.type)}},md=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},hd=/(\w+)(\])?(\[|\.)?/g;function Sm(i,e){i.seq.push(e),i.map[e.id]=e}function eM(i,e,t){let n=i.name,s=n.length;for(hd.lastIndex=0;;){let r=hd.exec(n),a=hd.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Sm(t,l===void 0?new fd(o,i,e):new pd(o,i,e));break}else{let d=t.map[o];d===void 0&&(d=new md(o),Sm(t,d)),t=d}}}var Ea=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);eM(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var tM=37297,nM=0;function iM(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Em=new ut;function sM(i){mt._getMatrix(Em,mt.workingColorSpace,i);let e=`mat3( ${Em.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case ro:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tm(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+iM(i.getShaderSource(e),o)}else return r}function rM(i,e){let t=sM(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aM={[Lo]:"Linear",[Do]:"Reinhard",[No]:"Cineon",[Er]:"ACESFilmic",[Fo]:"AgX",[Oo]:"Neutral",[Uo]:"Custom"};function oM(i,e){let t=aM[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var uu=new P;function lM(){mt.getLuminanceCoefficients(uu);let i=uu.x.toFixed(4),e=uu.y.toFixed(4),t=uu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qo).join(`
`)}function uM(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function hM(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function qo(i){return i!==""}function wm(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Am(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dM=/^[ \t]*#include +<([\w\d./]+)>/gm;function gd(i){return i.replace(dM,fM)}function fM(i,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return gd(t)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rm(i){return i.replace(pM,mM)}function mM(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cm(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var gM={[Po]:"SHADOWMAP_TYPE_PCF",[_a]:"SHADOWMAP_TYPE_VSM"};function _M(i){return gM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[ya]:"ENVMAP_MODE_REFRACTION"};function yM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var vM={[Gh]:"ENVMAP_BLENDING_MULTIPLY",[Yp]:"ENVMAP_BLENDING_MIX",[Kp]:"ENVMAP_BLENDING_ADD"};function MM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":vM[i.combine]||"ENVMAP_BLENDING_NONE"}function SM(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=_M(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=yM(t),d=MM(t),h=cM(t),f=uM(r),g=s.createProgram(),y,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(qo).join(`
`),p.length>0&&(p+=`
`)):(y=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qo).join(`
`),p=[Cm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ji?"#define TONE_MAPPING":"",t.toneMapping!==Ji?vt.tonemapping_pars_fragment:"",t.toneMapping!==Ji?oM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,rM("linearToOutputTexel",t.outputColorSpace),lM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qo).join(`
`)),a=gd(a),a=wm(a,t),a=Am(a,t),o=gd(o),o=wm(o,t),o=Am(o,t),a=Rm(a),o=Rm(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===nd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+y+a,E=m+p+o,v=bm(s,s.VERTEX_SHADER,x),w=bm(s,s.FRAGMENT_SHADER,E);s.attachShader(g,v),s.attachShader(g,w),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",F=s.getShaderInfoLog(v)||"",H=s.getShaderInfoLog(w)||"",L=D.trim(),G=F.trim(),K=H.trim(),j=!0,ce=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,v,w);else{let Q=Tm(s,v,"vertex"),te=Tm(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+Q+`
`+te)}else L!==""?Xe("WebGLProgram: Program Info Log:",L):(G===""||K==="")&&(ce=!1);ce&&(R.diagnostics={runnable:j,programLog:L,vertexShader:{log:G,prefix:y},fragmentShader:{log:K,prefix:p}})}s.deleteShader(v),s.deleteShader(w),_=new Ea(s,g),M=hM(s,g)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,tM)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=nM++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=w,this}var bM=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xd(e),t.set(e,n)),n}},xd=class{constructor(e){this.id=bM++,this.code=e,this.usedTimes=0}};function EM(i){return i===js||i===Vo||i===Go}function TM(i,e,t,n,s,r){let a=new lo,o=new _d,c=new Set,l=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,M,I,R,D,F){let H=R.fog,L=D.geometry,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,K=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,j=e.get(_.envMap||G,K),ce=h[_.type],Q=n.precision;_.precision!==null&&(Q=n.getMaxPrecision(_.precision),Q!==_.precision&&Xe("WebGLProgram.getParameters:",_.precision,"not supported, using",Q,"instead."));let te=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,fe=te!==void 0?te.length:0,Ne=0;L.morphAttributes.position!==void 0&&(Ne=1),L.morphAttributes.normal!==void 0&&(Ne=2),L.morphAttributes.color!==void 0&&(Ne=3);let Ve,re,Ee,Be;if(ce){let Le=Qi[ce];Ve=Le.vertexShader,re=Le.fragmentShader}else{Ve=_.vertexShader,re=_.fragmentShader;let Le=o.getVertexShaderStage(_),Ft=o.getFragmentShaderStage(_);o.update(_,Le,Ft),Ee=Le.id,Be=Ft.id}let je=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),ot=D.isInstancedMesh===!0,Bt=D.isBatchedMesh===!0,$e=!!_.map,It=!!_.matcap,ht=!!j,lt=ht&&j.isPMREMTexture===!0,on=!!_.aoMap,he=!!_.lightMap,Ue=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,Ke=!!_.displacementMap,et=!!_.emissiveMap,Mt=!!_.metalnessMap,Lt=!!_.roughnessMap,rt=_.anisotropy>0,B=_.clearcoat>0,Jt=_.diffuseRoughness>0,gt=_.dispersion>0,nt=_.retroreflectivity>0,Te=_.iridescence>0,kt=_.sheen>0,We=_.transmission>0,Ze=rt&&!!_.anisotropyMap,A=B&&!!_.clearcoatMap,S=B&&!!_.clearcoatNormalMap,V=B&&!!_.clearcoatRoughnessMap,ue=Jt&&!!_.diffuseRoughnessMap,le=Te&&!!_.iridescenceMap,xe=Te&&!!_.iridescenceThicknessMap,ge=kt&&!!_.sheenColorMap,ne=kt&&!!_.sheenRoughnessMap,se=!!_.specularMap,we=!!_.specularColorMap,N=!!_.specularIntensityMap,oe=We&&!!_.transmissionMap,ie=We&&!!_.thicknessMap,Ce=!!_.gradientMap,Me=!!_.alphaMap,Ae=_.alphaTest>0,qe=!!_.alphaHash,xt=!!_.extensions,ye=Ji;_.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(ye=i.toneMapping);let Ye=lt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,ft={shaderID:ce,shaderType:_.type,shaderName:_.name,vertexShader:Ve,fragmentShader:re,defines:_.defines,customVertexShaderID:Ee,customFragmentShaderID:Be,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:Q,batching:Bt,batchingColor:Bt&&D._colorsTexture!==null,instancing:ot,instancingColor:ot&&D.instanceColor!==null,instancingMorph:ot&&D.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:$e,matcap:It,envMap:ht,envMapMode:ht&&j.mapping,envMapPMREM:lt,envMapMaxLod:lt?Ye.length-1:null,envMapSize:lt?Ye[0].width:null,aoMap:on,lightMap:he,bumpMap:Ue,normalMap:ve,displacementMap:Ke,emissiveMap:et,normalMapObjectSpace:ve&&_.normalMapType===$p,normalMapTangentSpace:ve&&_.normalMapType===au,packedNormalMap:ve&&_.normalMapType===au&&EM(_.normalMap.format),metalnessMap:Mt,roughnessMap:Lt,anisotropy:rt,anisotropyMap:Ze,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Jt,diffuseRoughnessMap:ue,dispersion:gt,retroreflection:nt,iridescence:Te,iridescenceMap:le,iridescenceThicknessMap:xe,sheen:kt,sheenColorMap:ge,sheenRoughnessMap:ne,specularMap:se,specularColorMap:we,specularIntensityMap:N,transmission:We,transmissionMap:oe,thicknessMap:ie,gradientMap:Ce,opaque:_.transparent===!1&&_.blending===xa&&_.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ae,alphaHash:qe,combine:_.combine,mapUv:$e&&f(_.map.channel),aoMapUv:on&&f(_.aoMap.channel),lightMapUv:he&&f(_.lightMap.channel),bumpMapUv:Ue&&f(_.bumpMap.channel),normalMapUv:ve&&f(_.normalMap.channel),displacementMapUv:Ke&&f(_.displacementMap.channel),emissiveMapUv:et&&f(_.emissiveMap.channel),metalnessMapUv:Mt&&f(_.metalnessMap.channel),roughnessMapUv:Lt&&f(_.roughnessMap.channel),anisotropyMapUv:Ze&&f(_.anisotropyMap.channel),clearcoatMapUv:A&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ue&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:ne&&f(_.sheenRoughnessMap.channel),specularMapUv:se&&f(_.specularMap.channel),specularColorMapUv:we&&f(_.specularColorMap.channel),specularIntensityMapUv:N&&f(_.specularIntensityMap.channel),transmissionMapUv:oe&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:Me&&f(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ve||rt),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&($e||Me),fog:!!H,useFog:_.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Pe,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ne,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:F.filter(Le=>Le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ye,decodeVideoTexture:$e&&_.map.isVideoTexture===!0&&mt.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:et&&_.emissiveMap.isVideoTexture===!0&&mt.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===gn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:xt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xt&&_.extensions.multiDraw===!0||Bt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function y(_){let M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)M.push(I),M.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(p(M,_),m(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function p(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapPMREM),_.push(M.envMapMaxLod),_.push(M.envMapSize),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.diffuseRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.numSunLights),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numSunLightShadows),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.numLightProbeGrids),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function m(_,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function x(_){let M=h[_.type],I;if(M){let R=Qi[M];I=Is.clone(R.uniforms)}else I=_.uniforms;return I}function E(_,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new SM(i,M,_,s),l.push(I),u.set(M,I)),I}function v(_){if(--_.usedTimes===0){let M=l.indexOf(_);l[M]=l[l.length-1],l.pop(),u.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:x,acquireProgram:E,releaseProgram:v,releaseShaderCache:w,programs:l,dispose:T}}function wM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function AM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Im(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pm(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,y,p,m){let x=i[e];return x===void 0?(x={id:h.id,object:h,geometry:f,material:g,materialVariant:a(h),groupOrder:y,renderOrder:h.renderOrder,z:p,group:m},i[e]=x):(x.id=h.id,x.object=h,x.geometry=f,x.material=g,x.materialVariant=a(h),x.groupOrder=y,x.renderOrder=h.renderOrder,x.z=p,x.group=m),e++,x}function c(h,f,g,y,p,m,x){x.reversedDepth===!0&&(p=-p);let E=o(h,f,g,y,p,m);g.transmission>0?n.push(E):g.transparent===!0?s.push(E):t.push(E)}function l(h,f,g,y,p,m){let x=o(h,f,g,y,p,m);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function u(h,f){t.length>1&&t.sort(h||AM),n.length>1&&n.sort(f||Im),s.length>1&&s.sort(f||Im)}function d(){for(let h=e,f=i.length;h<f;h++){let g=i[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:d,sort:u}}function RM(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pm,i.set(n,[a])):s>=r.length?(a=new Pm,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function CM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new _e};break;case"SpotLight":t={position:new P,direction:new P,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new P,halfWidth:new P,halfHeight:new P};break}return i[e.id]=t,t}}}function IM(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var PM=0;function LM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function DM(i){let e=new CM,t=IM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new P);let s=new P,r=new Je,a=new Je;function o(l){let u=0,d=0,h=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let f=0,g=0,y=0,p=0,m=0,x=0,E=0,v=0,w=0,T=0,_=0,M=0,I=0,R=0;l.sort(LM);for(let F=0,H=l.length;F<H;F++){let L=l[F],G=L.color,K=L.intensity,j=L.distance,ce=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===js?ce=L.shadow.map.texture:ce=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=G.r*K,d+=G.g*K,h+=G.b*K;else if(L.isLightProbe){for(let Q=0;Q<9;Q++)n.probe[Q].addScaledVector(L.sh.coefficients[Q],K);R++}else if(L.isSunLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,fe=t.get(L);fe.shadowIntensity=te.intensity,fe.shadowBias=te.bias,fe.shadowNormalBias=te.normalBias,fe.shadowRadius=te.radius,fe.shadowMapSize.copy(te.mapSize).multiply(te.getFrameExtents()),n.sunShadow[g]=fe,n.sunShadowMap[g]=ce;let Ne=te.getViewportCount();for(let Ve=0;Ve<Ne;Ve++)n.sunShadowMatrix[y+Ve]=te.getMatrix(Ve),n.sunShadowCascade[y+Ve]=te._cascadeData[Ve];y+=Ne,g++}n.sun[f]=Q,f++}else if(L.isDirectionalLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let te=L.shadow,fe=t.get(L);fe.shadowIntensity=te.intensity,fe.shadowBias=te.bias,fe.shadowNormalBias=te.normalBias,fe.shadowRadius=te.radius,fe.shadowMapSize=te.mapSize,n.directionalShadow[p]=fe,n.directionalShadowMap[p]=ce,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=Q,p++}else if(L.isSpotLight){let Q=e.get(L);Q.position.setFromMatrixPosition(L.matrixWorld),Q.color.copy(G).multiplyScalar(K),Q.distance=j,Q.coneCos=Math.cos(L.angle),Q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Q.decay=L.decay,n.spot[x]=Q;let te=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,te.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[x]=te.matrix,L.castShadow){let fe=t.get(L);fe.shadowIntensity=te.intensity,fe.shadowBias=te.bias,fe.shadowNormalBias=te.normalBias,fe.shadowRadius=te.radius,fe.shadowMapSize=te.mapSize,n.spotShadow[x]=fe,n.spotShadowMap[x]=ce,_++}x++}else if(L.isRectAreaLight){let Q=e.get(L);Q.color.copy(G).multiplyScalar(K),Q.halfWidth.set(L.width*.5,0,0),Q.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=Q,E++}else if(L.isPointLight){let Q=e.get(L);if(Q.color.copy(L.color).multiplyScalar(L.intensity),Q.distance=L.distance,Q.decay=L.decay,L.castShadow){let te=L.shadow,fe=t.get(L);fe.shadowIntensity=te.intensity,fe.shadowBias=te.bias,fe.shadowNormalBias=te.normalBias,fe.shadowRadius=te.radius,fe.shadowMapSize=te.mapSize,fe.shadowCameraNear=te.camera.near,fe.shadowCameraFar=te.camera.far,n.pointShadow[m]=fe,n.pointShadowMap[m]=ce,n.pointShadowMatrix[m]=L.shadow.matrix,T++}n.point[m]=Q,m++}else if(L.isHemisphereLight){let Q=e.get(L);Q.skyColor.copy(L.color).multiplyScalar(K),Q.groundColor.copy(L.groundColor).multiplyScalar(K),n.hemi[v]=Q,v++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==m||D.spotLength!==x||D.rectAreaLength!==E||D.hemiLength!==v||D.numSunShadows!==g||D.numDirectionalShadows!==w||D.numPointShadows!==T||D.numSpotShadows!==_||D.numSpotMaps!==M||D.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=E,n.point.length=m,n.hemi.length=v,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=R,D.sunLength=f,D.directionalLength=p,D.pointLength=m,D.spotLength=x,D.rectAreaLength=E,D.hemiLength=v,D.numSunShadows=g,D.numDirectionalShadows=w,D.numPointShadows=T,D.numSpotShadows=_,D.numSpotMaps=M,D.numLightProbes=R,n.version=PM++)}function c(l,u){let d=0,h=0,f=0,g=0,y=0,p=0,m=u.matrixWorldInverse;for(let x=0,E=l.length;x<E;x++){let v=l[x];if(v.isSunLight){let w=n.sun[d];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),d++}else if(v.isDirectionalLight){let w=n.directional[h];w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),h++}else if(v.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let w=n.rectArea[y];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),w.halfWidth.set(v.width*.5,0,0),w.halfHeight.set(0,v.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(v.matrixWorld),w.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let w=n.hemi[p];w.direction.setFromMatrixPosition(v.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:n}}function Lm(i){let e=new DM(i),t=[],n=[],s=[];function r(d){u.camera=d,t.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){n.push(d)}function c(){e.setup(t),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function l(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function NM(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lm(i),e.set(s,[o])):r>=a.length?(o=new Lm(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var UM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FM=`uniform sampler2D shadow_pass;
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
}`,OM=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],BM=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Dm=new Je,Xo=new P,dd=new P;function kM(i,e,t){let n=new Xs,s=new Oe,r=new Oe,a=new Vt,o=new dc,c=new fc,l={},u=t.maxTextureSize,d={[Ei]:gn,[gn]:Ei,[hn]:hn},h=new Gt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Oe},radius:{value:4}},vertexShader:UM,fragmentShader:FM}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let g=new At;g.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Po;let m=this.type;this.render=function(T,_,M){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===Rp&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Po);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Rs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let H=m!==this.type;H&&_.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(G=>G.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,G=T.length;L<G;L++){let K=T[L],j=K.shadow;if(j===void 0){Xe("WebGLShadowMap:",K,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let ce=j.getFrameExtents();s.multiply(ce),r.copy(j.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ce.x),s.x=r.x*ce.x,j.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ce.y),s.y=r.y*ce.y,j.mapSize.y=r.y));let Q=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=Q,j.map===null||H===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===_a){if(K.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new An(s.x,s.y,{format:js,type:_n,minFilter:Kt,magFilter:Kt,generateMipmaps:!1}),j.map.texture.name=K.name+".shadowMap",j.map.depthTexture=new ys(s.x,s.y,Hn),j.map.depthTexture.name=K.name+".shadowMapDepth",j.map.depthTexture.format=ps,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=pn,j.map.depthTexture.magFilter=pn}else K.isPointLight?(j.map=new Yo(s.x),j.map.depthTexture=new _o(s.x,Ui)):(j.map=new An(s.x,s.y),j.map.depthTexture=new ys(s.x,s.y,Ui)),j.map.depthTexture.name=K.name+".shadowMap",j.map.depthTexture.format=ps,this.type===Po?(j.map.depthTexture.compareFunction=Q?Qh:$h,j.map.depthTexture.minFilter=Kt,j.map.depthTexture.magFilter=Kt):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=pn,j.map.depthTexture.magFilter=pn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let te=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();K.isPointLight!==!0&&j.updateMatrices(K,M);let fe=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:M.layers;for(let Ne=0;Ne<te;Ne++){let Ve=j.getCamera(Ne);if(K.isPointLight){let re=j.camera,Ee=j.matrix,Be=K.distance||re.far;Be!==re.far&&(re.far=Be,re.updateProjectionMatrix()),Xo.setFromMatrixPosition(K.matrixWorld),re.position.copy(Xo),dd.copy(re.position),dd.add(OM[Ne]),re.up.copy(BM[Ne]),re.lookAt(dd),re.updateMatrixWorld(),Ee.makeTranslation(-Xo.x,-Xo.y,-Xo.z),Dm.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Dm,re.coordinateSystem,re.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,Ne),i.clear();else{Ne===0&&(i.setRenderTarget(j.map),i.clear());let re=j.getViewport(Ne);a.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),F.viewport(a)}n=j.getFrustum(Ne),v(_,M,Ve,K,fe,this.type)}j.isPointLightShadow!==!0&&this.type===_a&&x(j,M),j.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(I,R,D)};function x(T,_){let M=e.update(y);h.defines.VSM_SAMPLES!==T.blurSamples&&(h.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new An(s.x,s.y,{format:js,type:_n}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),h.uniforms.shadow_pass.value=T.map.depthTexture,h.uniforms.resolution.value.set(T.map.width,T.map.height),h.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,M,h,y,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,M,f,y,null)}function E(T,_,M,I){let R=null,D=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?c:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let F=R.uuid,H=_.uuid,L=l[F];L===void 0&&(L={},l[F]=L);let G=L[H];G===void 0&&(G=R.clone(),L[H]=G,_.addEventListener("dispose",w)),R=G}if(R.visible=_.visible,R.wireframe=_.wireframe,I===_a?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:d[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function v(T,_,M,I,R,D){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&D===_a)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let L=e.update(T),G=T.material;if(Array.isArray(G)){let K=L.groups;for(let j=0,ce=K.length;j<ce;j++){let Q=K[j],te=G[Q.materialIndex];if(te&&te.visible){let fe=E(T,te,I,D);T.onBeforeShadow(i,T,_,M,L,fe,Q),i.renderBufferDirect(M,null,L,fe,T,Q),T.onAfterShadow(i,T,_,M,L,fe,Q)}}}else if(G.visible){let K=E(T,G,I,D);T.onBeforeShadow(i,T,_,M,L,K,null),i.renderBufferDirect(M,null,L,K,T,null),T.onAfterShadow(i,T,_,M,L,K,null)}}let H=T.children;for(let L=0,G=H.length;L<G;L++)v(H[L],_,M,I,R,D)}function w(T){T.target.removeEventListener("dispose",w);for(let M in l){let I=l[M],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function zM(i,e){function t(){let N=!1,oe=new Vt,ie=null,Ce=new Vt(0,0,0,0);return{setMask:function(Me){ie!==Me&&!N&&(i.colorMask(Me,Me,Me,Me),ie=Me)},setLocked:function(Me){N=Me},setClear:function(Me,Ae,qe,xt,ye){ye===!0&&(Me*=xt,Ae*=xt,qe*=xt),oe.set(Me,Ae,qe,xt),Ce.equals(oe)===!1&&(i.clearColor(Me,Ae,qe,xt),Ce.copy(oe))},reset:function(){N=!1,ie=null,Ce.set(-1,0,0,0)}}}function n(){let N=!1,oe=!1,ie=null,Ce=null,Me=null;return{setReversed:function(Ae){if(oe!==Ae){let qe=e.get("EXT_clip_control");Ae?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),oe=Ae;let xt=Me;Me=null,this.setClear(xt)}},getReversed:function(){return oe},setTest:function(Ae){Ae?Pe(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ae){ie!==Ae&&!N&&(i.depthMask(Ae),ie=Ae)},setFunc:function(Ae){if(oe&&(Ae=lm[Ae]),Ce!==Ae){switch(Ae){case Ql:i.depthFunc(i.NEVER);break;case ec:i.depthFunc(i.ALWAYS);break;case tc:i.depthFunc(i.LESS);break;case ra:i.depthFunc(i.LEQUAL);break;case nc:i.depthFunc(i.EQUAL);break;case ic:i.depthFunc(i.GEQUAL);break;case sc:i.depthFunc(i.GREATER);break;case rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Ae}},setLocked:function(Ae){N=Ae},setClear:function(Ae){Me!==Ae&&(Me=Ae,oe&&(Ae=1-Ae),i.clearDepth(Ae))},reset:function(){N=!1,ie=null,Ce=null,Me=null,oe=!1}}}function s(){let N=!1,oe=null,ie=null,Ce=null,Me=null,Ae=null,qe=null,xt=null,ye=null;return{setTest:function(Ye){N||(Ye?Pe(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(Ye){oe!==Ye&&!N&&(i.stencilMask(Ye),oe=Ye)},setFunc:function(Ye,ft,Le){(ie!==Ye||Ce!==ft||Me!==Le)&&(i.stencilFunc(Ye,ft,Le),ie=Ye,Ce=ft,Me=Le)},setOp:function(Ye,ft,Le){(Ae!==Ye||qe!==ft||xt!==Le)&&(i.stencilOp(Ye,ft,Le),Ae=Ye,qe=ft,xt=Le)},setLocked:function(Ye){N=Ye},setClear:function(Ye){ye!==Ye&&(i.clearStencil(Ye),ye=Ye)},reset:function(){N=!1,oe=null,ie=null,Ce=null,Me=null,Ae=null,qe=null,xt=null,ye=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,u={},d={},h={},f=new WeakMap,g=[],y=null,p=!1,m=null,x=null,E=null,v=null,w=null,T=null,_=null,M=new _e(0,0,0),I=0,R=!1,D=null,F=null,H=null,L=null,G=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,ce=0,Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(ce=parseFloat(/^WebGL (\d)/.exec(Q)[1]),j=ce>=1):Q.indexOf("OpenGL ES")!==-1&&(ce=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),j=ce>=2);let te=null,fe={},Ne=i.getParameter(i.SCISSOR_BOX),Ve=i.getParameter(i.VIEWPORT),re=new Vt().fromArray(Ne),Ee=new Vt().fromArray(Ve);function Be(N,oe,ie,Ce){let Me=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(N,Ae),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<ie;qe++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(oe,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Me):i.texImage2D(oe+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Me);return Ae}let je={};je[i.TEXTURE_2D]=Be(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=Be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=Be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=Be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Pe(i.DEPTH_TEST),a.setFunc(ra),Ue(!1),ve(Bh),Pe(i.CULL_FACE),on(Rs);function Pe(N){u[N]!==!0&&(i.enable(N),u[N]=!0)}function ot(N){u[N]!==!1&&(i.disable(N),u[N]=!1)}function Bt(N,oe){return h[N]!==oe?(i.bindFramebuffer(N,oe),h[N]=oe,N===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=oe),N===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=oe),!0):!1}function $e(N,oe){let ie=g,Ce=!1;if(N){ie=f.get(oe),ie===void 0&&(ie=[],f.set(oe,ie));let Me=N.textures;if(ie.length!==Me.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,qe=Me.length;Ae<qe;Ae++)ie[Ae]=i.COLOR_ATTACHMENT0+Ae;ie.length=Me.length,Ce=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(ie)}function It(N){return y!==N?(i.useProgram(N),y=N,!0):!1}let ht={[br]:i.FUNC_ADD,[Ip]:i.FUNC_SUBTRACT,[Pp]:i.FUNC_REVERSE_SUBTRACT};ht[Lp]=i.MIN,ht[Dp]=i.MAX;let lt={[Np]:i.ZERO,[Up]:i.ONE,[Fp]:i.SRC_COLOR,[Hh]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[zp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[Vh]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[kp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function on(N,oe,ie,Ce,Me,Ae,qe,xt,ye,Ye){if(N===Rs){p===!0&&(ot(i.BLEND),p=!1);return}if(p===!1&&(Pe(i.BLEND),p=!0),N!==Cp){if(N!==m||Ye!==R){if((x!==br||w!==br)&&(i.blendEquation(i.FUNC_ADD),x=br,w=br),Ye)switch(N){case xa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFunc(i.ONE,i.ONE);break;case kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",N);break}else switch(N){case xa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kh:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zh:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",N);break}E=null,v=null,T=null,_=null,M.set(0,0,0),I=0,m=N,R=Ye}return}Me=Me||oe,Ae=Ae||ie,qe=qe||Ce,(oe!==x||Me!==w)&&(i.blendEquationSeparate(ht[oe],ht[Me]),x=oe,w=Me),(ie!==E||Ce!==v||Ae!==T||qe!==_)&&(i.blendFuncSeparate(lt[ie],lt[Ce],lt[Ae],lt[qe]),E=ie,v=Ce,T=Ae,_=qe),(xt.equals(M)===!1||ye!==I)&&(i.blendColor(xt.r,xt.g,xt.b,ye),M.copy(xt),I=ye),m=N,R=!1}function he(N,oe){N.side===hn?ot(i.CULL_FACE):Pe(i.CULL_FACE);let ie=N.side===gn;oe&&(ie=!ie),Ue(ie),N.blending===xa&&N.transparent===!1?on(Rs):on(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Ce=N.stencilWrite;o.setTest(Ce),Ce&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),et(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function ve(N){N!==wp?(Pe(i.CULL_FACE),N!==F&&(N===Bh?i.cullFace(i.BACK):N===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),F=N}function Ke(N){N!==H&&(j&&i.lineWidth(N),H=N)}function et(N,oe,ie){N?(Pe(i.POLYGON_OFFSET_FILL),(L!==oe||G!==ie)&&(L=oe,G=ie,a.getReversed()&&(oe=-oe,ie=-ie),i.polygonOffset(oe,ie))):ot(i.POLYGON_OFFSET_FILL)}function Mt(N){N?Pe(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function Lt(N){N===void 0&&(N=i.TEXTURE0+K-1),te!==N&&(i.activeTexture(N),te=N)}function rt(N,oe,ie){ie===void 0&&(te===null?ie=i.TEXTURE0+K-1:ie=te);let Ce=fe[ie];Ce===void 0&&(Ce={type:void 0,texture:void 0},fe[ie]=Ce),(Ce.type!==N||Ce.texture!==oe)&&(te!==ie&&(i.activeTexture(ie),te=ie),i.bindTexture(N,oe||je[N]),Ce.type=N,Ce.texture=oe)}function B(){let N=fe[te];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function gt(){try{i.compressedTexImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function nt(){try{i.texSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function Te(){try{i.texSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function kt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function Ze(){try{i.texStorage2D(...arguments)}catch(N){st("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){st("WebGLState:",N)}}function S(){try{i.texImage2D(...arguments)}catch(N){st("WebGLState:",N)}}function V(){try{i.texImage3D(...arguments)}catch(N){st("WebGLState:",N)}}function ue(N){return d[N]!==void 0?d[N]:i.getParameter(N)}function le(N,oe){d[N]!==oe&&(i.pixelStorei(N,oe),d[N]=oe)}function xe(N){re.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),re.copy(N))}function ge(N){Ee.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Ee.copy(N))}function ne(N,oe){let ie=l.get(oe);ie===void 0&&(ie=new WeakMap,l.set(oe,ie));let Ce=ie.get(N);Ce===void 0&&(Ce=i.getUniformBlockIndex(oe,N.name),i.uniformBlockBinding(oe,Ce,Ce),ie.set(N,Ce))}function se(N,oe,ie){let Me=l.get(oe).get(N);c[Me]!==ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Me,ie),c[Me]=ie)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},te=null,fe={},h={},c={},f=new WeakMap,g=[],y=null,p=!1,m=null,x=null,E=null,v=null,w=null,T=null,_=null,M=new _e(0,0,0),I=0,R=!1,D=null,F=null,H=null,L=null,G=null,re.set(0,0,i.canvas.width,i.canvas.height),Ee.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Pe,disable:ot,bindFramebuffer:Bt,drawBuffers:$e,useProgram:It,setBlending:on,setMaterial:he,setFlipSided:Ue,setCullFace:ve,setLineWidth:Ke,setPolygonOffset:et,setScissorTest:Mt,activeTexture:Lt,bindTexture:rt,unbindTexture:B,compressedTexImage2D:Jt,compressedTexImage3D:gt,texImage2D:S,texImage3D:V,pixelStorei:le,getParameter:ue,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:Ze,texStorage3D:A,texSubImage2D:nt,texSubImage3D:Te,compressedTexSubImage2D:kt,compressedTexSubImage3D:We,scissor:xe,viewport:ge,reset:we}}function HM(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Oe,u=new WeakMap,d=new Set,h,f=new WeakMap,g=new Set,y=new FinalizationRegistry(A=>g.delete(A)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,S){return p?new OffscreenCanvas(A,S):la("canvas")}function x(A,S,V){let ue=1,le=Ze(A);if((le.width>V||le.height>V)&&(ue=V/Math.max(le.width,le.height)),ue<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let xe=Math.floor(ue*le.width),ge=Math.floor(ue*le.height);h===void 0&&(h=m(xe,ge));let ne=S?m(xe,ge):h;return ne.width=xe,ne.height=ge,ne.getContext("2d").drawImage(A,0,0,xe,ge),Xe("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+xe+"x"+ge+")."),ne}else return"data"in A&&Xe("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),A;return A}function E(A){return A.generateMipmaps}function v(A){i.generateMipmap(A)}function w(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,V,ue,le,xe=!1){if(A!==null){if(i[A]!==void 0)return i[A];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;ue&&(ge=e.get("EXT_texture_norm16"),ge||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=S;if(S===i.RED&&(V===i.FLOAT&&(ne=i.R32F),V===i.HALF_FLOAT&&(ne=i.R16F),V===i.UNSIGNED_BYTE&&(ne=i.R8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.R16_EXT),V===i.SHORT&&ge&&(ne=ge.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.R8UI),V===i.UNSIGNED_SHORT&&(ne=i.R16UI),V===i.UNSIGNED_INT&&(ne=i.R32UI),V===i.BYTE&&(ne=i.R8I),V===i.SHORT&&(ne=i.R16I),V===i.INT&&(ne=i.R32I)),S===i.RG&&(V===i.FLOAT&&(ne=i.RG32F),V===i.HALF_FLOAT&&(ne=i.RG16F),V===i.UNSIGNED_BYTE&&(ne=i.RG8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RG16_EXT),V===i.SHORT&&ge&&(ne=ge.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RG8UI),V===i.UNSIGNED_SHORT&&(ne=i.RG16UI),V===i.UNSIGNED_INT&&(ne=i.RG32UI),V===i.BYTE&&(ne=i.RG8I),V===i.SHORT&&(ne=i.RG16I),V===i.INT&&(ne=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGB16UI),V===i.UNSIGNED_INT&&(ne=i.RGB32UI),V===i.BYTE&&(ne=i.RGB8I),V===i.SHORT&&(ne=i.RGB16I),V===i.INT&&(ne=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ne=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ne=i.RGBA16UI),V===i.UNSIGNED_INT&&(ne=i.RGBA32UI),V===i.BYTE&&(ne=i.RGBA8I),V===i.SHORT&&(ne=i.RGBA16I),V===i.INT&&(ne=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGB16_EXT),V===i.SHORT&&ge&&(ne=ge.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(ne=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(ne=i.R11F_G11F_B10F)),S===i.RGBA){let se=xe?ro:mt.getTransfer(le);V===i.FLOAT&&(ne=i.RGBA32F),V===i.HALF_FLOAT&&(ne=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ne=se===Ut?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&ge&&(ne=ge.RGBA16_EXT),V===i.SHORT&&ge&&(ne=ge.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(ne=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ne=i.RGB5_A1)}return(ne===i.R16F||ne===i.R32F||ne===i.RG16F||ne===i.RG32F||ne===i.RGBA16F||ne===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function _(A,S){let V;return A?S===null||S===Ui||S===Ar?V=i.DEPTH24_STENCIL8:S===Hn?V=i.DEPTH32F_STENCIL8:S===Sa&&(V=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ui||S===Ar?V=i.DEPTH_COMPONENT24:S===Hn?V=i.DEPTH_COMPONENT32F:S===Sa&&(V=i.DEPTH_COMPONENT16),V}function M(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==pn&&A.minFilter!==Kt?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function I(A){let S=new WeakRef(A);n.get(A).__ref=S,g.add(S),y.register(A,S,S)}function R(A){let S=n.get(A).__ref;S!==void 0&&(g.delete(S),y.unregister(S))}function D(A){H(A.target)}function F(A){L(A.target)}function H(A){A.removeEventListener("dispose",D),R(A),K(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function L(A){A.removeEventListener("dispose",F),R(A),ce(A)}function G(){for(let A of g){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?L(S):H(S))}g.clear(),d.clear()}function K(A){let S=n.get(A);if(S.__webglInit===void 0)return;let V=A.source,ue=f.get(V);if(ue){let le=ue[S.__cacheKey];le.usedTimes--,le.usedTimes===0&&j(A),Object.keys(ue).length===0&&f.delete(V)}n.remove(A)}function j(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let V=A.source,ue=f.get(V);delete ue[S.__cacheKey],a.memory.textures--}function ce(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&H(V),A.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(S.__webglFramebuffer[le]))for(let xe=0;xe<S.__webglFramebuffer[le].length;xe++)i.deleteFramebuffer(S.__webglFramebuffer[le][xe]);else i.deleteFramebuffer(S.__webglFramebuffer[le]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[le])}else{if(Array.isArray(S.__webglFramebuffer))for(let le=0;le<S.__webglFramebuffer.length;le++)i.deleteFramebuffer(S.__webglFramebuffer[le]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let le=0;le<S.__webglColorRenderbuffer.length;le++)S.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[le]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let ue=A.textures;for(let le=0,xe=ue.length;le<xe;le++){let ge=n.get(ue[le]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),a.memory.textures--),n.remove(ue[le])}n.remove(A)}let Q=0;function te(){Q=0}function fe(){return Q}function Ne(A){Q=A}function Ve(){let A=Q;return A>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Q+=1,A}function re(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Ee(A,S){let V=n.get(A);if(A.isVideoTexture&&kt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let ue=A.image;if(ue===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(ue.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{he(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function Be(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){he(V,A,S);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function je(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){he(V,A,S);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function Pe(A,S){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Ue(V,A,S);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let ot={[Fn]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[aa]:i.MIRRORED_REPEAT},Bt={[pn]:i.NEAREST,[Sc]:i.NEAREST_MIPMAP_NEAREST,[wr]:i.NEAREST_MIPMAP_LINEAR,[Kt]:i.LINEAR,[Ma]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},$e={[em]:i.NEVER,[ed]:i.ALWAYS,[tm]:i.LESS,[$h]:i.LEQUAL,[nm]:i.EQUAL,[Qh]:i.GEQUAL,[im]:i.GREATER,[sm]:i.NOTEQUAL};function It(A,S){if(S.type===Hn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===Kt||S.magFilter===Ma||S.magFilter===wr||S.magFilter===gi||S.minFilter===Kt||S.minFilter===Ma||S.minFilter===wr||S.minFilter===gi)&&Xe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,ot[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,ot[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,ot[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Bt[S.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Bt[S.minFilter]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,$e[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===pn||S.minFilter!==wr&&S.minFilter!==gi||S.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",D),I(S));let ue=S.source,le=f.get(ue);le===void 0&&(le={},f.set(ue,le));let xe=re(S);if(xe!==A.__cacheKey){le[xe]===void 0&&(le[xe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),le[xe].usedTimes++;let ge=le[A.__cacheKey];ge!==void 0&&(le[A.__cacheKey].usedTimes--,ge.usedTimes===0&&j(S)),A.__cacheKey=xe,A.__webglTexture=le[xe].texture}return V}function lt(A,S,V){return Math.floor(Math.floor(A/V)/S)}function on(A,S,V,ue){let xe=A.updateRanges;if(xe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,ue,S.data);else{xe.sort((N,oe)=>N.start-oe.start);let ge=0;for(let N=1;N<xe.length;N++){let oe=xe[ge],ie=xe[N],Ce=oe.start+oe.count,Me=lt(ie.start,S.width,4),Ae=lt(oe.start,S.width,4);ie.start<=Ce+1&&Me===Ae&&lt(ie.start+ie.count-1,S.width,4)===Me?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++ge,xe[ge]=ie)}xe.length=ge+1;let ne=t.getParameter(i.UNPACK_ROW_LENGTH),se=t.getParameter(i.UNPACK_SKIP_PIXELS),we=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let N=0,oe=xe.length;N<oe;N++){let ie=xe[N],Ce=Math.floor(ie.start/4),Me=Math.ceil(ie.count/4),Ae=Ce%S.width,qe=Math.floor(Ce/S.width),xt=Me,ye=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(i.UNPACK_SKIP_ROWS,qe),t.texSubImage2D(i.TEXTURE_2D,0,Ae,qe,xt,ye,V,ue,S.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ne),t.pixelStorei(i.UNPACK_SKIP_PIXELS,se),t.pixelStorei(i.UNPACK_SKIP_ROWS,we)}}function he(A,S,V){let ue=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ue=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ue=i.TEXTURE_3D);let le=ht(A,S),xe=S.source;t.bindTexture(ue,A.__webglTexture,i.TEXTURE0+V);let ge=n.get(xe);if(xe.version!==ge.__version||le===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let ye=mt.getPrimaries(mt.workingColorSpace),Ye=S.colorSpace===Fi?null:mt.getPrimaries(S.colorSpace),ft=S.colorSpace===Fi||ye===Ye?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft)}t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let se=x(S.image,!1,s.maxTextureSize);se=We(S,se);let we=r.convert(S.format,S.colorSpace),N=r.convert(S.type),oe=T(S.internalFormat,we,N,S.normalized,S.colorSpace,S.isVideoTexture);It(ue,S);let ie,Ce=S.mipmaps,Me=S.isVideoTexture!==!0,Ae=ge.__version===void 0||le===!0,qe=xe.dataReady,xt=M(S,se);if(S.isDepthTexture)oe=_(S.format===Cs,S.type),Ae&&(Me?t.texStorage2D(i.TEXTURE_2D,1,oe,se.width,se.height):t.texImage2D(i.TEXTURE_2D,0,oe,se.width,se.height,0,we,N,null));else if(S.isDataTexture)if(Ce.length>0){Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,xt,oe,Ce[0].width,Ce[0].height);for(let ye=0,Ye=Ce.length;ye<Ye;ye++)ie=Ce[ye],Me?qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,we,N,ie.data):t.texImage2D(i.TEXTURE_2D,ye,oe,ie.width,ie.height,0,we,N,ie.data);S.generateMipmaps=!1}else Me?(Ae&&t.texStorage2D(i.TEXTURE_2D,xt,oe,se.width,se.height),qe&&on(S,se,we,N)):t.texImage2D(i.TEXTURE_2D,0,oe,se.width,se.height,0,we,N,se.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Me&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,oe,Ce[0].width,Ce[0].height,se.depth);for(let ye=0,Ye=Ce.length;ye<Ye;ye++)if(ie=Ce[ye],S.format!==Ti)if(we!==null)if(Me){if(qe)if(S.layerUpdates.size>0){let ft=ud(ie.width,ie.height,S.format,S.type);for(let Le of S.layerUpdates){let Ft=ie.data.subarray(Le*ft/ie.data.BYTES_PER_ELEMENT,(Le+1)*ft/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,Le,ie.width,ie.height,1,we,Ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,se.depth,we,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ye,oe,ie.width,ie.height,se.depth,0,ie.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?qe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ye,0,0,0,ie.width,ie.height,se.depth,we,N,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ye,oe,ie.width,ie.height,se.depth,0,we,N,ie.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Me&&Ae&&t.texStorage2D(i.TEXTURE_2D,xt,oe,Ce[0].width,Ce[0].height);for(let ye=0,Ye=Ce.length;ye<Ye;ye++)ie=Ce[ye],S.format!==Ti?we!==null?Me?qe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,we,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,ye,oe,ie.width,ie.height,0,ie.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,ie.width,ie.height,we,N,ie.data):t.texImage2D(i.TEXTURE_2D,ye,oe,ie.width,ie.height,0,we,N,ie.data)}else if(S.isDataArrayTexture)if(Me){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xt,oe,se.width,se.height,se.depth),qe)if(S.layerUpdates.size>0){let ye=ud(se.width,se.height,S.format,S.type);for(let Ye of S.layerUpdates){let ft=se.data.subarray(Ye*ye/se.data.BYTES_PER_ELEMENT,(Ye+1)*ye/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ye,se.width,se.height,1,we,N,ft)}S.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,we,N,se.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,oe,se.width,se.height,se.depth,0,we,N,se.data);else if(S.isData3DTexture)Me?(Ae&&t.texStorage3D(i.TEXTURE_3D,xt,oe,se.width,se.height,se.depth),qe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,we,N,se.data)):t.texImage3D(i.TEXTURE_3D,0,oe,se.width,se.height,se.depth,0,we,N,se.data);else if(S.isFramebufferTexture){if(Ae)if(Me)t.texStorage2D(i.TEXTURE_2D,xt,oe,se.width,se.height);else{let ye=se.width,Ye=se.height;for(let ft=0;ft<xt;ft++)t.texImage2D(i.TEXTURE_2D,ft,oe,ye,Ye,0,we,N,null),ye>>=1,Ye>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let ye=i.canvas;if(ye.hasAttribute("layoutsubtree")||ye.setAttribute("layoutsubtree","true"),se.parentNode!==ye){ye.appendChild(se),d.add(S),ye.onpaint=Ye=>{let ft=Ye.changedElements;for(let Le of d)ft.includes(Le.image)&&(Le.needsUpdate=!0)},ye.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,se);else{let ft=i.RGBA,Le=i.RGBA,Ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ft,Le,Ft,se)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(Me&&Ae){let ye=Ze(Ce[0]);t.texStorage2D(i.TEXTURE_2D,xt,oe,ye.width,ye.height)}for(let ye=0,Ye=Ce.length;ye<Ye;ye++)ie=Ce[ye],Me?qe&&t.texSubImage2D(i.TEXTURE_2D,ye,0,0,we,N,ie):t.texImage2D(i.TEXTURE_2D,ye,oe,we,N,ie);S.generateMipmaps=!1}else if(Me){if(Ae){let ye=Ze(se);t.texStorage2D(i.TEXTURE_2D,xt,oe,ye.width,ye.height)}qe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,N,se)}else t.texImage2D(i.TEXTURE_2D,0,oe,we,N,se);E(S)&&S.mipmapsAutoUpdate===!0&&v(ue),ge.__version=xe.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Ue(A,S,V){if(S.image.length!==6)return;let ue=ht(A,S),le=S.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let xe=n.get(le);if(le.version!==xe.__version||ue===!0){t.activeTexture(i.TEXTURE0+V);let ge=mt.getPrimaries(mt.workingColorSpace),ne=S.colorSpace===Fi?null:mt.getPrimaries(S.colorSpace),se=S.colorSpace===Fi||ge===ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let we=S.isCompressedTexture||S.image[0].isCompressedTexture,N=S.image[0]&&S.image[0].isDataTexture,oe=[];for(let Le=0;Le<6;Le++)!we&&!N?oe[Le]=x(S.image[Le],!0,s.maxCubemapSize):oe[Le]=N?S.image[Le].image:S.image[Le],oe[Le]=We(S,oe[Le]);let ie=oe[0],Ce=r.convert(S.format,S.colorSpace),Me=r.convert(S.type),Ae=T(S.internalFormat,Ce,Me,S.normalized,S.colorSpace),qe=S.isVideoTexture!==!0,xt=xe.__version===void 0||ue===!0,ye=le.dataReady,Ye=M(S,ie);It(i.TEXTURE_CUBE_MAP,S);let ft;if(S.isDepthTexture){if(Ae=_(S.format===Cs,S.type),xt)if(qe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ae,ie.width,ie.height);else for(let Le=0;Le<6;Le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,ie.width,ie.height,0,Ce,Me,null)}else if(we){qe&&xt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Ae,ie.width,ie.height);for(let Le=0;Le<6;Le++){ft=oe[Le].mipmaps;for(let Ft=0;Ft<ft.length;Ft++){let xn=ft[Ft];S.format!==Ti?Ce!==null?qe?ye&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft,0,0,xn.width,xn.height,Ce,xn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft,Ae,xn.width,xn.height,0,xn.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft,0,0,xn.width,xn.height,Ce,Me,xn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft,Ae,xn.width,xn.height,0,Ce,Me,xn.data)}}}else{if(ft=S.mipmaps,qe&&xt){ft.length>0&&Ye++;let Le=Ze(oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ye,Ae,Le.width,Le.height)}for(let Le=0;Le<6;Le++)if(N){qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,oe[Le].width,oe[Le].height,Ce,Me,oe[Le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,oe[Le].width,oe[Le].height,0,Ce,Me,oe[Le].data);for(let Ft=0;Ft<ft.length;Ft++){let Sn=ft[Ft].image[Le].image;qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft+1,0,0,Sn.width,Sn.height,Ce,Me,Sn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft+1,Ae,Sn.width,Sn.height,0,Ce,Me,Sn.data)}}else{qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,0,0,Ce,Me,oe[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0,Ae,Ce,Me,oe[Le]);for(let Ft=0;Ft<ft.length;Ft++){let xn=ft[Ft];qe?ye&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft+1,0,0,Ce,Me,xn.image[Le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ft+1,Ae,Ce,Me,xn.image[Le])}}}E(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),xe.__version=le.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ve(A,S,V,ue,le,xe){let ge=r.convert(V.format,V.colorSpace),ne=r.convert(V.type),se=T(V.internalFormat,ge,ne,V.normalized,V.colorSpace),we=n.get(S),N=n.get(V);if(N.__renderTarget=S,!we.__hasExternalTextures){let oe=Math.max(1,S.width>>xe),ie=Math.max(1,S.height>>xe);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,xe,se,oe,ie,S.depth,0,ge,ne,null):t.texImage2D(le,xe,se,oe,ie,0,ge,ne,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ue,le,N.__webglTexture,0,nt(S)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ue,le,N.__webglTexture,xe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(A,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let ue=S.depthTexture,le=ue&&ue.isDepthTexture?ue.type:null,xe=_(S.stencilBuffer,le),ge=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(S),xe,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(S),xe,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,xe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ge,i.RENDERBUFFER,A)}else{let ue=S.textures;for(let le=0;le<ue.length;le++){let xe=ue[le],ge=r.convert(xe.format,xe.colorSpace),ne=r.convert(xe.type),se=T(xe.internalFormat,ge,ne,xe.normalized,xe.colorSpace);Te(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,nt(S),se,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,nt(S),se,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,se,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(A,S,V){let ue=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(S.depthTexture);le.__renderTarget=S;let xe=ue?S.depthTexture.image[0]:S.depthTexture.image;(!le.__webglTexture||xe.width!==S.width||xe.height!==S.height)&&(xe.width=S.width,xe.height=S.height,S.depthTexture.needsUpdate=!0),ue?Pe(S.depthTexture,0):Ee(S.depthTexture,0);let ge=le.__webglTexture,ne=nt(S),se=ue?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,we=S.depthTexture.format===Cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ps)Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,ge,0);else if(S.depthTexture.format===Cs)Te(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,se,ge,0,ne):i.framebufferTexture2D(i.FRAMEBUFFER,we,se,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(A){let S=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let ue=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ue){let le=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ue.removeEventListener("dispose",le)};ue.addEventListener("dispose",le),S.__depthDisposeCallback=le}S.__boundDepthTexture=ue}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let ue=0;ue<6;ue++)et(S.__webglFramebuffer[ue],A,ue);else A.texture.mipmaps.length>0?et(S.__webglFramebuffer[0],A,0):et(S.__webglFramebuffer,A,0);else if(V){S.__webglDepthbuffer=[];for(let ue=0;ue<6;ue++)if(t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ue]),S.__webglDepthbuffer[ue]===void 0)S.__webglDepthbuffer[ue]=i.createRenderbuffer(),Ke(S.__webglDepthbuffer[ue],A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer[ue];i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,xe)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ke(S.__webglDepthbuffer,A,!1);else{let le=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xe=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,xe),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,xe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(A,S,V){let ue=n.get(A);S!==void 0&&ve(ue.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Mt(A)}function rt(A){let S=A.texture,V=n.get(A),ue=n.get(S);A.addEventListener("dispose",F),I(A);let le=A.textures,xe=A.isWebGLCubeRenderTarget===!0,ge=le.length>1;if(ge||(ue.__webglTexture===void 0&&(ue.__webglTexture=i.createTexture()),ue.__version=S.version,a.memory.textures++),xe){V.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0){V.__webglFramebuffer[ne]=[];for(let se=0;se<S.mipmaps.length;se++)V.__webglFramebuffer[ne][se]=i.createFramebuffer()}else V.__webglFramebuffer[ne]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ne=0;ne<S.mipmaps.length;ne++)V.__webglFramebuffer[ne]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(ge)for(let ne=0,se=le.length;ne<se;ne++){let we=n.get(le[ne]);we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&Te(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ne=0;ne<le.length;ne++){let se=le[ne];V.__webglColorRenderbuffer[ne]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ne]);let we=r.convert(se.format,se.colorSpace),N=r.convert(se.type),oe=T(se.internalFormat,we,N,se.normalized,se.colorSpace,A.isXRRenderTarget===!0),ie=nt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,oe,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ne,i.RENDERBUFFER,V.__webglColorRenderbuffer[ne])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Ke(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(xe){t.bindTexture(i.TEXTURE_CUBE_MAP,ue.__webglTexture),It(i.TEXTURE_CUBE_MAP,S);for(let ne=0;ne<6;ne++)if(S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ve(V.__webglFramebuffer[ne][se],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else ve(V.__webglFramebuffer[ne],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);E(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ne=0,se=le.length;ne<se;ne++){let we=le[ne],N=n.get(we),oe=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,N.__webglTexture),It(oe,we),ve(V.__webglFramebuffer,A,we,i.COLOR_ATTACHMENT0+ne,oe,0),E(we)&&v(oe)}t.unbindTexture()}else{let ne=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ne=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ne,ue.__webglTexture),It(ne,S),S.mipmaps.length>0)for(let se=0;se<S.mipmaps.length;se++)ve(V.__webglFramebuffer[se],A,S,i.COLOR_ATTACHMENT0,ne,se);else ve(V.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,ne,0);E(S)?v(ne):S.mipmaps.length>0&&i.texParameteri(ne,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Mt(A)}function B(A){let S=A.textures;for(let V=0,ue=S.length;V<ue;V++){let le=S[V];if(E(le)&&le.mipmapsAutoUpdate===!0){let xe=w(A),ge=n.get(le).__webglTexture;t.bindTexture(xe,ge),v(xe),t.unbindTexture()}}}let Jt=[];function gt(A){if(A.samples>0){if(Te(A)===!1){let S=A.textures,V=A.width,ue=A.height,le=i.COLOR_BUFFER_BIT,xe=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=n.get(A),ne=S.length>1;if(ne)for(let we=0;we<S.length;we++)t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let we=0;we<S.length;we++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),ne){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);let N=n.get(S[we]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,V,ue,0,0,V,ue,le,i.NEAREST),c===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+we),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Jt.push(xe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ne)for(let we=0;we<S.length;we++){t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.RENDERBUFFER,ge.__webglColorRenderbuffer[we]);let N=n.get(S[we]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ge.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+we,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function nt(A){return Math.min(s.maxSamples,A.samples)}function Te(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function kt(A){let S=a.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function We(A,S){let V=A.colorSpace,ue=A.format,le=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Tn&&V!==Fi&&(mt.getTransfer(V)===Ut?(ue!==Ti||le!==si)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",V)),S}function Ze(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Ve,this.resetTextureUnits=te,this.getTextureUnits=fe,this.setTextureUnits=Ne,this.setTexture2D=Ee,this.setTexture2DArray=Be,this.setTexture3D=je,this.setTextureCube=Pe,this.rebindTextures=Lt,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te,this.dispose=G}function VM(i,e){function t(n,s=Fi){let r,a=mt.getTransfer(s);if(n===si)return i.UNSIGNED_BYTE;if(n===Ec)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xh)return i.BYTE;if(n===qh)return i.SHORT;if(n===Sa)return i.UNSIGNED_SHORT;if(n===bc)return i.INT;if(n===Ui)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===_n)return i.HALF_FLOAT;if(n===Zh)return i.ALPHA;if(n===Jh)return i.RGB;if(n===Ti)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===js)return i.RG;if(n===Rc)return i.RG_INTEGER;if(n===Cc)return i.RGBA_INTEGER;if(n===Bo||n===ko||n===zo||n===Ho)if(a===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ho)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ic||n===Pc||n===Lc||n===Dc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ic)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Dc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nc||n===Uc||n===Fc||n===Oc||n===Bc||n===Vo||n===kc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Nc||n===Uc)return a===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oc)return r.COMPRESSED_R11_EAC;if(n===Bc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Vo)return r.COMPRESSED_RG11_EAC;if(n===kc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zc||n===Hc||n===Vc||n===Gc||n===Wc||n===Xc||n===qc||n===Yc||n===Kc||n===Zc||n===Jc||n===jc||n===$c||n===Qc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===qc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Yc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$c)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qc)return a===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===eu||n===tu||n===nu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===eu)return a===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===iu||n===su||n===Go||n===ru)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===iu)return r.COMPRESSED_RED_RGTC1_EXT;if(n===su)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ru)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gt({vertexShader:GM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},vd=class extends Xi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,f=null,g=null,y=typeof XRWebGLBinding<"u",p=new yd,m={},x=t.getContextAttributes(),E=null,v=null,w=[],T=[],_=new Oe,M=null,I=null,R=new En;R.viewport=new Vt;let D=new En;D.viewport=new Vt;let F=[R,D],H=new vc,L=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let Ee=w[re];return Ee===void 0&&(Ee=new ha,w[re]=Ee),Ee.getTargetRaySpace()},this.getControllerGrip=function(re){let Ee=w[re];return Ee===void 0&&(Ee=new ha,w[re]=Ee),Ee.getGripSpace()},this.getHand=function(re){let Ee=w[re];return Ee===void 0&&(Ee=new ha,w[re]=Ee),Ee.getHandSpace()};function K(re){let Ee=T.indexOf(re.inputSource);if(Ee===-1)return;let Be=w[Ee];Be!==void 0&&(Be.update(re.inputSource,re.frame,l||a),Be.dispatchEvent({type:re.type,data:re.inputSource}))}function j(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",ce);for(let re=0;re<w.length;re++){let Ee=T[re];Ee!==null&&(T[re]=null,w[re].disconnect(Ee))}L=null,G=null,p.reset();for(let re in m)delete m[re];if(e.setRenderTarget(E),f=null,h=null,d=null,s=null,v=null,Ve.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(_.width,_.height,!1),I!==null){let re=I.camera;re.fov=I.fov,re.zoom=I.zoom,re.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){r=re,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(re){l=re},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(re){if(s=re,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",j),s.addEventListener("inputsourceschange",ce),x.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(_),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Be=null,je=null,Pe=null;x.depth&&(Pe=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Be=x.stencil?Cs:ps,je=x.stencil?Ar:Ui);let ot={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(ot),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new An(h.textureWidth,h.textureHeight,{format:Ti,type:si,depthTexture:new ys(h.textureWidth,h.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,Be),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Be={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Be),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new An(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Ve.setContext(s),Ve.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ce(re){for(let Ee=0;Ee<re.removed.length;Ee++){let Be=re.removed[Ee],je=T.indexOf(Be);je>=0&&(T[je]=null,w[je].disconnect(Be))}for(let Ee=0;Ee<re.added.length;Ee++){let Be=re.added[Ee],je=T.indexOf(Be);if(je===-1){for(let ot=0;ot<w.length;ot++)if(ot>=T.length){T.push(Be),je=ot;break}else if(T[ot]===null){T[ot]=Be,je=ot;break}if(je===-1)break}let Pe=w[je];Pe&&Pe.connect(Be)}}function Q(re,Ee){Ee===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(Ee.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(s===null)return;let Ee=re.near,Be=re.far;p.texture!==null&&(p.depthNear>0&&(Ee=p.depthNear),p.depthFar>0&&(Be=p.depthFar)),H.near=D.near=R.near=Ee,H.far=D.far=R.far=Be,(L!==H.near||G!==H.far)&&(s.updateRenderState({depthNear:H.near,depthFar:H.far}),L=H.near,G=H.far),H.layers.mask=re.layers.mask|6,R.layers.mask=H.layers.mask&-5,D.layers.mask=H.layers.mask&-3;let je=re.parent,Pe=H.cameras;Q(H,je);for(let ot=0;ot<Pe.length;ot++)Q(Pe[ot],je);H.projectionMatrix.copy(R.projectionMatrix),H.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&re.isPerspectiveCamera&&(I={camera:re,fov:re.fov,zoom:re.zoom}),te(re,H,je)};function te(re,Ee,Be){Be===null?re.matrix.copy(Ee.matrixWorld):(re.matrix.copy(Be.matrixWorld),re.matrix.invert(),re.matrix.multiply(Ee.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(Ee.projectionMatrix),re.projectionMatrixInverse.copy(Ee.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=xr*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(re){c=re,h!==null&&(h.fixedFoveation=re),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=re)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(H)},this.getCameraTexture=function(re){return m[re]};let fe=null;function Ne(re,Ee){if(u=Ee.getViewerPose(l||a),g=Ee,u!==null){let Be=u.views;f!==null&&(e.setRenderTargetFramebuffer(v,f.framebuffer),e.setRenderTarget(v));let je=!1;Be.length!==H.cameras.length&&(H.cameras.length=0,je=!0);for(let $e=0;$e<Be.length;$e++){let It=Be[$e],ht=null;if(f!==null)ht=f.getViewport(It);else{let on=d.getViewSubImage(h,It);ht=on.viewport,$e===0&&(e.setRenderTargetTextures(v,on.colorTexture,on.depthStencilTexture),e.setRenderTarget(v))}let lt=F[$e];lt===void 0&&(lt=new En,lt.layers.enable($e),lt.viewport=new Vt,F[$e]=lt),lt.matrix.fromArray(It.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(It.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(ht.x,ht.y,ht.width,ht.height),$e===0&&(H.matrix.copy(lt.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),je===!0&&H.cameras.push(lt)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=n.getBinding();let $e=d.getDepthInformation(Be[0]);$e&&$e.isValid&&$e.texture&&p.init($e,s.renderState)}if(Pe&&Pe.includes("camera-access")&&y){e.state.unbindTexture(),d=n.getBinding();for(let $e=0;$e<Be.length;$e++){let It=Be[$e].camera;if(It){let ht=m[It];ht||(ht=new xo,m[It]=ht);let lt=d.getCameraImage(It);ht.sourceTexture=lt}}}}for(let Be=0;Be<w.length;Be++){let je=T[Be],Pe=w[Be];je!==null&&Pe!==void 0&&Pe.update(je,Ee,l||a)}fe&&fe(re,Ee),Ee.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ee}),g=null}let Ve=new Nm;Ve.setAnimationLoop(Ne),this.setAnimationLoop=function(re){fe=re},this.dispose=function(){}}},XM=new Je,Wm=new ut;Wm.set(-1,0,0,0,1,0,0,0,1);function qM(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,od(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,E,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),u(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),y(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,x,E):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===gn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===gn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=e.get(m),E=x.envMap,v=x.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(XM.makeRotationFromEuler(v)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Wm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=E*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function u(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===gn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function y(p,m){let x=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function YM(i,e,t,n){let s={},r={};function a(x,E){let v=E.program;n.uniformBlockBinding(x,v,s[x.id])}function o(x,E){let v=s[x.id];v===void 0&&(g(x),v=c(x),s[x.id]=v,x.addEventListener("dispose",p));let w=E.program;n.updateUBOMapping(x,w);let T=e.render.frame;r[x.id]!==T&&(l(x),r[x.id]=T)}function c(x){let E=i.createBuffer(),v=x.__size,w=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,v,w),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function l(x){let E=s[x.id],v=x.uniforms,w=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,_=v.length;T<_;T++){let M=v[T];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)u(M[I],T,I,w);else u(M,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(x,E,v,w){if(h(x,E,v,w)===!0){let T=x.__offset,_=x.value;if(Array.isArray(_)){let M=0;for(let I=0;I<_.length;I++){let R=_[I],D=y(R,!0);d(R,x.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(_,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,x.__data)}}function d(x,E,v){typeof x=="number"||typeof x=="boolean"?E[v]=x:x.isMatrix3?(E[v]=x.elements[0],E[v+1]=x.elements[1],E[v+2]=x.elements[2],E[v+3]=0,E[v+4]=x.elements[3],E[v+5]=x.elements[4],E[v+6]=x.elements[5],E[v+7]=0,E[v+8]=x.elements[6],E[v+9]=x.elements[7],E[v+10]=x.elements[8],E[v+11]=0):ArrayBuffer.isView(x)?E.set(x.subarray(0,E.length-v),v):x.toArray(E,v)}function h(x,E,v,w){let T=x.value,_=E+"_"+v;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let M=w[_],I=!1;for(let R=0;R<T.length;R++)f(T[R],M,R)===!0&&(I=!0);return I}return f(T,w,_)}function f(x,E,v){if(E[v]===void 0)return typeof x=="number"||typeof x=="boolean"?E[v]=x:ArrayBuffer.isView(x)?E[v]=x.slice():E[v]=x.clone(),!0;{let w=E[v];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return E[v]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let E=x.uniforms,v=0,w=16;for(let _=0,M=E.length;_<M;_++){let I=Array.isArray(E[_])?E[_]:[E[_]];for(let R=0,D=I.length;R<D;R++){let F=I[R],H=Array.isArray(F.value)?F.value:[F.value],L=Array.isArray(E[_])||Array.isArray(F.value),G=v;for(let j=0,ce=H.length;j<ce;j++){let Q=H[j],te=y(Q,L),fe=v%w,Ne=fe%te.boundary,Ve=fe+Ne;v+=Ne,Ve!==0&&w-Ve<te.storage&&(v+=w-Ve),j===0&&(G=v),v+=te.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((v-G)/Float32Array.BYTES_PER_ELEMENT),F.__offset=G}}let T=v%w;return T>0&&(v+=w-T),x.__size=v,x.__cache={},this}function y(x,E){let v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=16,v.storage=48):x.isMatrix4?(v.boundary=16,v.storage=64):x.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(v.boundary=16,v.storage=x.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",x),E===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(x){let E=x.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var KM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function ZM(){return $i===null&&($i=new Ws(KM,16,16,js,_n),$i.name="DFG_LUT",$i.minFilter=Kt,$i.magFilter=Kt,$i.wrapS=ei,$i.wrapT=ei,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var hu=class{constructor(e={}){let{canvas:t=rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=si}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let y=f,p=new Set([Cc,Rc,Ac]),m=new Set([si,Ui,Sa,Ar,Ec,Tc]),x=new Uint32Array(4),E=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},w=null,T=null,_=[],M=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,F=null,H=null,L=null,G=null;this._outputColorSpace=Dt;let K=0,j=0,ce=null,Q=-1,te=null,fe=new Vt,Ne=new Vt,Ve=null,re=new _e(0),Ee=0,Be=t.width,je=t.height,Pe=1,ot=null,Bt=null,$e=new Vt(0,0,Be,je),It=new Vt(0,0,Be,je),ht=!1,lt=new Xs,on=new cc,he=!1,Ue=!1,ve=new Je,Ke=new P,et=new Vt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function rt(){return ce===null?Pe:1}let B=n;function Jt(b,O){return t.getContext(b,O)}let gt,nt,Te,kt,We,Ze,A,S,V,ue,le,xe,ge,ne,se,we,N,oe,ie,Ce,Me,Ae,qe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Ye,!1),t.addEventListener("webglcontextrestored",ft,!1),t.addEventListener("webglcontextcreationerror",Le,!1),B===null){let O="webgl2";if(B=Jt(O,b),B===null)throw Jt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xt()}catch(b){throw t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),st("WebGLRenderer: "+b.message),b}function xt(){gt=new av(B),gt.init(),Me=new VM(B,gt),nt=new Zy(B,gt,e,Me),Te=new zM(B,gt),nt.reversedDepthBuffer&&h&&Te.buffers.depth.setReversed(!0),H=B.createFramebuffer(),L=B.createFramebuffer(),G=B.createFramebuffer(),kt=new cv(B),We=new wM,Ze=new HM(B,gt,Te,We,nt,Me,kt),A=new rv(R),S=new h_(B),Ae=new Yy(B,S),V=new ov(B,S,kt,Ae),ue=new hv(B,V,S,Ae,kt),oe=new uv(B,nt,Ze),se=new Jy(We),le=new TM(R,A,gt,nt,Ae,se),xe=new qM(R,We),ge=new RM,ne=new NM(gt),N=new qy(R,A,Te,ue,g,c),we=new kM(R,ue,nt),qe=new YM(B,kt,nt,Te),ie=new Ky(B,gt,kt),Ce=new lv(B,gt,kt),kt.programs=le.programs,R.capabilities=nt,R.extensions=gt,R.properties=We,R.renderLists=ge,R.shadowMap=we,R.state=Te,R.info=kt}y!==si&&(I=new fv(y,t.width,t.height,o,s,r));let ye=new vd(R,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(b){b!==void 0&&(Pe=b,this.setSize(Be,je,!1))},this.getSize=function(b){return b.set(Be,je)},this.setSize=function(b,O,$=!0){if(ye.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Be=b,je=O,t.width=Math.floor(b*Pe),t.height=Math.floor(O*Pe),$===!0&&(t.style.width=b+"px",t.style.height=O+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(Be*Pe,je*Pe).floor()},this.setDrawingBufferSize=function(b,O,$){Be=b,je=O,Pe=$,t.width=Math.floor(b*$),t.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(y===si){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(fe)},this.getViewport=function(b){return b.copy($e)},this.setViewport=function(b,O,$,q){b.isVector4?$e.set(b.x,b.y,b.z,b.w):$e.set(b,O,$,q),Te.viewport(fe.copy($e).multiplyScalar(rt()).round())},this.getScissor=function(b){return b.copy(It)},this.setScissor=function(b,O,$,q){b.isVector4?It.set(b.x,b.y,b.z,b.w):It.set(b,O,$,q),Te.scissor(Ne.copy(It).multiplyScalar(rt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(b){Te.setScissorTest(ht=b)},this.setOpaqueSort=function(b){ot=b},this.setTransparentSort=function(b){Bt=b},this.getClearColor=function(b){return b.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,$=!0){let q=0;if(b){let Y=!1;if(ce!==null){let be=ce.texture.format;Y=p.has(be)}if(Y){let be=ce.texture.type,Fe=m.has(be),Re=N.getClearColor(),Ie=N.getClearAlpha(),Ge=Re.r,ct=Re.g,Et=Re.b;Fe?(x[0]=Ge,x[1]=ct,x[2]=Et,x[3]=Ie,B.clearBufferuiv(B.COLOR,0,x)):(E[0]=Ge,E[1]=ct,E[2]=Et,E[3]=Ie,B.clearBufferiv(B.COLOR,0,E))}else q|=B.COLOR_BUFFER_BIT}O&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Ye,!1),t.removeEventListener("webglcontextrestored",ft,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),N.dispose(),ge.dispose(),ne.dispose(),Ze.dispose(),We.dispose(),A.dispose(),ue.dispose(),V.dispose(),Ae.dispose(),qe.dispose(),le.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Ha),ye.removeEventListener("sessionend",vl),zi.stop()};function Ye(b){b.preventDefault(),ao("WebGLRenderer: Context Lost."),D=!0}function ft(){ao("WebGLRenderer: Context Restored."),D=!1;let b=kt.autoReset,O=we.enabled,$=we.autoUpdate,q=we.needsUpdate,Y=we.type;xt(),kt.autoReset=b,we.enabled=O,we.autoUpdate=$,we.needsUpdate=q,we.type=Y}function Le(b){st("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ft(b){let O=b.target;O.removeEventListener("dispose",Ft),xn(O)}function xn(b){Sn(b),We.remove(b)}function Sn(b){let O=We.get(b).programs;O!==void 0&&(O.forEach(function($){le.releaseProgram($)}),b.isShaderMaterial&&le.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,q,Y,be){O===null&&(O=Mt);let Fe=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Re=$u(b,O,$,q,Y);Te.setMaterial(q,Fe);let Ie=$.index,Ge=1;if(q.wireframe===!0){if(Ie=V.getWireframeAttribute($),Ie===void 0)return;Ge=2}let ct=$.drawRange,Et=$.attributes.position,ze=ct.start*Ge,Tt=(ct.start+ct.count)*Ge;be!==null&&(ze=Math.max(ze,be.start*Ge),Tt=Math.min(Tt,(be.start+be.count)*Ge)),Ie!==null?(ze=Math.max(ze,0),Tt=Math.min(Tt,Ie.count)):Et!=null&&(ze=Math.max(ze,0),Tt=Math.min(Tt,Et.count));let ln=Tt-ze;if(ln<0||ln===1/0)return;Ae.setup(Y,q,Re,$,Ie);let zt,St=ie;if(Ie!==null&&(zt=S.get(Ie),St=Ce,St.setIndex(zt)),Y.isMesh)q.wireframe===!0?(Te.setLineWidth(q.wireframeLinewidth*rt()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(Y.isLine){let bn=q.linewidth;bn===void 0&&(bn=1),Te.setLineWidth(bn*rt()),Y.isLineSegments?St.setMode(B.LINES):Y.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else Y.isPoints?St.setMode(B.POINTS):Y.isSprite&&St.setMode(B.TRIANGLES);if(Y.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))St.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let bn=Y._multiDrawStarts,He=Y._multiDrawCounts,C=Y._multiDrawCount,U=Ie?S.get(Ie).bytesPerElement:1,k=We.get(q).currentProgram.getUniforms();for(let z=0;z<C;z++)k.setValue(B,"_gl_DrawID",z),St.render(bn[z]/U,He[z])}else if(Y.isInstancedMesh)St.renderInstances(ze,ln,Y.count);else if($.isInstancedBufferGeometry){let bn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,He=Math.min($.instanceCount,bn);St.renderInstances(ze,ln,He)}else St.render(ze,ln)};function Dn(b,O,$,q){F!==null&&b.isNodeMaterial&&F.setObject(q,b),he===!0&&se.setState(b,$,!1),b.transparent===!0&&b.side===hn&&b.forceSinglePass===!1?(b.side=gn,b.needsUpdate=!0,yn(b,O,q),b.side=Ei,b.needsUpdate=!0,yn(b,O,q),b.side=hn):yn(b,O,q)}this.compile=function(b,O,$=null){$===null&&($=b),F!==null&&F.renderStart(b,O,$),T=ne.get($),T.init(O),M.push(T),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),b!==$&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(O.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Ue=this.localClippingEnabled,he=se.init(this.clippingPlanes,Ue),he===!0&&se.setGlobalState(this.clippingPlanes,O),F!==null&&we.render(T.state.shadowsArray,$,O);let q=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let be=Y.material;if(be)if(Array.isArray(be))for(let Fe=0;Fe<be.length;Fe++){let Re=be[Fe];Dn(Re,$,O,Y),q.add(Re)}else Dn(be,$,O,Y),q.add(be)}),T=M.pop(),F!==null&&F.renderEnd(),q},this.compileAsync=function(b,O,$=null){let q=this.compile(b,O,$);return new Promise(Y=>{function be(){if(q.forEach(function(Fe){let Ie=We.get(Fe).currentProgram;(Ie===void 0||Ie.isReady())&&q.delete(Fe)}),q.size===0){Y(b);return}setTimeout(be,10)}gt.get("KHR_parallel_shader_compile")!==null?be():setTimeout(be,10)})};let yl=null;function ju(b){yl&&yl(b)}function Ha(){zi.stop()}function vl(){zi.start()}let zi=new Nm;zi.setAnimationLoop(ju),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(b){yl=b,ye.setAnimationLoop(b),b===null?zi.stop():zi.start()},ye.addEventListener("sessionstart",Ha),ye.addEventListener("sessionend",vl),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;F!==null&&F.renderStart(b,O);let $=ye.enabled===!0&&ye.isPresenting===!0,q=I!==null&&(ce===null||$)&&I.begin(R,ce);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(O),O=ye.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,O,ce),T=ne.get(b,M.length),T.init(O),T.state.textureUnits=Ze.getTextureUnits(),M.push(T),ve.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?on.setFromArrayCamera(O):lt.setFromProjectionMatrix(ve,Mi,O.reversedDepth),Ue=this.localClippingEnabled,he=se.init(this.clippingPlanes,Ue),w=ge.get(b,_.length),w.init(),_.push(w),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){let Fe=R.xr.getDepthSensingMesh();Fe!==null&&Bn(Fe,O,-1/0,R.sortObjects)}Bn(b,O,0,R.sortObjects),w.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&w.sort(ot,Bt),Lt=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Lt&&N.addToRenderList(w,b),this.info.autoReset===!0&&this.info.reset(),he===!0&&se.beginShadows();let Y=T.state.shadowsArray;if(we.render(Y,b,O),he===!0&&se.endShadows(),(q&&I.hasRenderPass())===!1){let Fe=w.opaque,Re=w.transmissive;if(T.setupLights(),O.isArrayCamera){let Ie=O.cameras;if(Re.length>0)for(let Ge=0,ct=Ie.length;Ge<ct;Ge++){let Et=Ie[Ge];Us(Fe,Re,b,Et)}Lt&&N.render(b);for(let Ge=0,ct=Ie.length;Ge<ct;Ge++){let Et=Ie[Ge];Hi(w,b,Et,Et.viewport)}}else Re.length>0&&Us(Fe,Re,b,O),Lt&&N.render(b),Hi(w,b,O)}ce!==null&&j===0&&(Ze.updateMultisampleRenderTarget(ce),Ze.updateRenderTargetMipmap(ce)),q&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,O),Ae.resetDefaultState(),Q=-1,te=null,M.pop(),M.length>0?(T=M[M.length-1],Ze.setTextureUnits(T.state.textureUnits),he===!0&&se.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,F!==null&&F.renderEnd()};function Bn(b,O,$,q){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let Fe=O.isArrayCamera?on:lt;if(!b.frustumCulled||b.intersectsFrustum(Fe)){q&&et.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ve);let Re=ue.update(b),Ie=b.material;Ie.visible&&w.push(b,Re,Ie,$,et.z,null,O)}}else if(b.isMesh||b.isLine||b.isPoints){let Fe=O.isArrayCamera?on:lt;if(!b.frustumCulled||b.intersectsFrustum(Fe)){let Re=ue.update(b),Ie=b.material;if(q&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),et.copy(b.boundingSphere.center)):(Re.boundingSphere===null&&Re.computeBoundingSphere(),et.copy(Re.boundingSphere.center)),et.applyMatrix4(b.matrixWorld).applyMatrix4(ve)),Array.isArray(Ie)){let Ge=Re.groups;for(let ct=0,Et=Ge.length;ct<Et;ct++){let ze=Ge[ct],Tt=Ie[ze.materialIndex];Tt&&Tt.visible&&w.push(b,Re,Tt,$,et.z,ze,O)}}else Ie.visible&&w.push(b,Re,Ie,$,et.z,null,O)}}}let be=b.children;for(let Fe=0,Re=be.length;Fe<Re;Fe++)Bn(be[Fe],O,$,q)}function Hi(b,O,$,q){let{opaque:Y,transmissive:be,transparent:Fe}=b;T.setupLightsView($),he===!0&&se.setGlobalState(R.clippingPlanes,$),q&&Te.viewport(fe.copy(q)),Y.length>0&&$n(Y,O,$),be.length>0&&$n(be,O,$),Fe.length>0&&$n(Fe,O,$),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Us(b,O,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[q.id]===void 0){let ze=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[q.id]=new An(1,1,{generateMipmaps:!0,type:ze?_n:si,minFilter:gi,samples:Math.max(4,nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let be=T.state.transmissionRenderTarget[q.id],Fe=q.viewport||fe;be.setSize(Fe.z*R.transmissionResolutionScale,Fe.w*R.transmissionResolutionScale);let Re=R.getRenderTarget(),Ie=R.getActiveCubeFace(),Ge=R.getActiveMipmapLevel();R.setRenderTarget(be),R.getClearColor(re),Ee=R.getClearAlpha(),Ee<1&&R.setClearColor(16777215,.5),R.clear(),Lt&&N.render($);let ct=R.toneMapping;R.toneMapping=Ji;let Et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),T.setupLightsView(q),he===!0&&se.setGlobalState(R.clippingPlanes,q),$n(b,$,q),Ze.updateMultisampleRenderTarget(be),Ze.updateRenderTargetMipmap(be),gt.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Tt=0,ln=O.length;Tt<ln;Tt++){let zt=O[Tt],{object:St,geometry:bn,material:He,group:C}=zt;if(He.side===hn&&St.layers.test(q.layers)){let U=He.side;He.side=gn,He.needsUpdate=!0,Vi(St,$,q,bn,He,C),He.side=U,He.needsUpdate=!0,ze=!0}}ze===!0&&(Ze.updateMultisampleRenderTarget(be),Ze.updateRenderTargetMipmap(be))}R.setRenderTarget(Re,Ie,Ge),R.setClearColor(re,Ee),Et!==void 0&&(q.viewport=Et),R.toneMapping=ct}function $n(b,O,$){let q=O.isScene===!0?O.overrideMaterial:null;for(let Y=0,be=b.length;Y<be;Y++){let Fe=b[Y],{object:Re,geometry:Ie,group:Ge}=Fe,ct=Fe.material;ct.allowOverride===!0&&q!==null&&(ct=q),Re.layers.test($.layers)&&Vi(Re,O,$,Ie,ct,Ge)}}function Vi(b,O,$,q,Y,be){F!==null&&Y.isNodeMaterial&&F.setObject(b,Y),b.onBeforeRender(R,O,$,q,Y,be),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,O,$,q,b,be),Y.transparent===!0&&Y.side===hn&&Y.forceSinglePass===!1?(Y.side=gn,Y.needsUpdate=!0,R.renderBufferDirect($,O,q,Y,b,be),Y.side=Ei,Y.needsUpdate=!0,R.renderBufferDirect($,O,q,Y,b,be),Y.side=hn):R.renderBufferDirect($,O,q,Y,b,be),b.onAfterRender(R,O,$,q,Y,be)}function cr(b){let O=0;for(let $ of b)$.texture!==null&&O++;return O}function yn(b,O,$){O.isScene!==!0&&(O=Mt);let q=We.get(b),Y=T.state.lights,be=T.state.shadowsArray,Fe=Y.state.version,Re=le.getParameters(b,Y.state,be,O,$,T.state.lightProbeGridArray),Ie=le.getProgramCacheKey(Re),Ge=q.programs;q.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,q.fog=O.fog;let ct=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;q.envMap=A.get(b.envMap||q.environment,ct),q.envMapRotation=q.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Ge===void 0&&(b.addEventListener("dispose",Ft),Ge=new Map,q.programs=Ge,q.programVariants=new Map);let Et=Ge.get(Ie);if(Et!==void 0){if(q.currentProgram===Et&&q.lightsStateVersion===Fe)return li(b,Re),Et}else Re.uniforms=le.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,$,Re),b.onBeforeCompile(Re,R),Et=le.acquireProgram(Re,Ie),Ge.set(Ie,Et),q.uniforms=Re.uniforms;let ze=q.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ze.clippingPlanes=se.uniform),li(b,Re),q.needsLights=Ml(b),q.lightsStateVersion=Fe,q.needsLights&&(ze.ambientLightColor.value=Y.state.ambient,ze.lightProbe.value=Y.state.probe,ze.sunLights.value=Y.state.sun,ze.sunLightShadows.value=Y.state.sunShadow,ze.directionalLights.value=Y.state.directional,ze.directionalLightShadows.value=Y.state.directionalShadow,ze.spotLights.value=Y.state.spot,ze.spotLightShadows.value=Y.state.spotShadow,ze.rectAreaLights.value=Y.state.rectArea,ze.ltc_1.value=Y.state.rectAreaLTC1,ze.ltc_2.value=Y.state.rectAreaLTC2,ze.pointLights.value=Y.state.point,ze.pointLightShadows.value=Y.state.pointShadow,ze.hemisphereLights.value=Y.state.hemi,ze.sunShadowMatrix.value=Y.state.sunShadowMatrix,ze.sunShadowCascade.value=Y.state.sunShadowCascade,ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,ze.spotLightMatrix.value=Y.state.spotLightMatrix,ze.spotLightMap.value=Y.state.spotLightMap,ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),q.numLightProbeGrids=cr(T.state.lightProbeGridArray),q.currentProgram=Et,q.uniformsList=null,Et}function Xn(b,O,$,q,Y){let be=We.get(b),Fe=be.currentProgram.id+","+q+","+Y,Re=be.programVariants.get(Fe);return Re===void 0?(Re=yn(b,O,$),be.programVariants.set(Fe,Re)):(be.currentProgram=Re,be.uniformsList=null,be.outputColorSpace=q,be.toneMapping=Y),Re}function oi(b){if(b.uniformsList===null){let O=b.currentProgram.getUniforms();b.uniformsList=Ea.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function li(b,O){let $=We.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function $u(b,O,$,q,Y){O.isScene!==!0&&(O=Mt),Ze.resetTextureUnits();let be=O.fog,Fe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?O.environment:null,Re=ce===null?R.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:mt.workingColorSpace,Ie=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Ge=A.get(q.envMap||Fe,Ie),ct=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Et=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),ze=!!$.morphAttributes.position,Tt=!!$.morphAttributes.normal,ln=!!$.morphAttributes.color,zt=Ji;q.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(zt=R.toneMapping);let St=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,bn=St!==void 0?St.length:0,He=We.get(q),C=T.state.lights;if(he===!0&&(Ue===!0||b!==te)){let de=b===te&&q.id===Q;se.setState(q,b,de)}let U=!1,k=!1;q.version===He.__version?He.needsLights&&He.lightsStateVersion!==C.state.version||Y.isBatchedMesh&&He.batching===!1||!Y.isBatchedMesh&&He.batching===!0||Y.isBatchedMesh&&He.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&He.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&He.instancing===!1||!Y.isInstancedMesh&&He.instancing===!0||Y.isSkinnedMesh&&He.skinning===!1||!Y.isSkinnedMesh&&He.skinning===!0||Y.isInstancedMesh&&He.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&He.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&He.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&He.instancingMorph===!1&&Y.morphTexture!==null||He.envMap!==Ge||q.fog===!0&&He.fog!==be||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==se.numPlanes||He.numIntersection!==se.numIntersection)||He.vertexAlphas!==ct||He.vertexTangents!==Et||He.morphTargets!==ze||He.morphNormals!==Tt||He.morphColors!==ln||He.morphTargetsCount!==bn||He.numLightProbeGrids!==cr(T.state.lightProbeGridArray)?U=!0:(He.outputColorSpace!==Re||He.toneMapping!==zt)&&(k=!0):(U=!0,He.__version=q.version);let z=He.currentProgram;(U===!0||k===!0)&&(z=k===!0?Xn(q,O,Y,Re,zt):yn(q,O,Y),F&&q.isNodeMaterial&&F.onUpdateProgram(q,z,He));let Z=!1,W=!1,J=!1,X=z.getUniforms(),ee=He.uniforms;if(Te.useProgram(z.program)&&(Z=!0,W=!0,J=!0),q.id!==Q&&(Q=q.id,W=!0),Z||te!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),X.setValue(B,"projectionMatrix",b.projectionMatrix),X.setValue(B,"viewMatrix",b.matrixWorldInverse);let me=X.map.cameraPosition;me!==void 0&&me.setValue(B,Ke.setFromMatrixPosition(b.matrixWorld)),nt.logarithmicDepthBuffer&&X.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&X.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),te!==b&&(te=b,W=!0,J=!0)}if(He.needsLights&&(C.state.sunShadowMap.length>0&&X.setValue(B,"sunShadowMap",C.state.sunShadowMap,Ze),C.state.directionalShadowMap.length>0&&X.setValue(B,"directionalShadowMap",C.state.directionalShadowMap,Ze),C.state.spotShadowMap.length>0&&X.setValue(B,"spotShadowMap",C.state.spotShadowMap,Ze),C.state.pointShadowMap.length>0&&X.setValue(B,"pointShadowMap",C.state.pointShadowMap,Ze)),Y.isSkinnedMesh){X.setOptional(B,Y,"bindMatrix"),X.setOptional(B,Y,"bindMatrixInverse");let de=Y.skeleton;de&&(de.boneTexture===null&&de.computeBoneTexture(),X.setValue(B,"boneTexture",de.boneTexture,Ze))}Y.isBatchedMesh&&(X.setOptional(B,Y,"batchingTexture"),X.setValue(B,"batchingTexture",Y._matricesTexture,Ze),X.setOptional(B,Y,"batchingIdTexture"),X.setValue(B,"batchingIdTexture",Y._indirectTexture,Ze),X.setOptional(B,Y,"batchingColorTexture"),Y._colorsTexture!==null&&X.setValue(B,"batchingColorTexture",Y._colorsTexture,Ze));let ae=$.morphAttributes;if((ae.position!==void 0||ae.normal!==void 0||ae.color!==void 0)&&oe.update(Y,$,z),(W||He.receiveShadow!==Y.receiveShadow)&&(He.receiveShadow=Y.receiveShadow,X.setValue(B,"receiveShadow",Y.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&O.environment!==null&&(ee.envMapIntensity.value=O.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=ZM()),W){if(X.setValue(B,"toneMappingExposure",R.toneMappingExposure),He.needsLights&&Qu(ee,J),be&&q.fog===!0&&xe.refreshFogUniforms(ee,be),xe.refreshMaterialUniforms(ee,q,Pe,je,T.state.transmissionRenderTarget[b.id]),He.needsLights&&He.numLightProbeGrids>0){let de=v,me=0;for(let pe of T.state.lightProbeGridArray)pe.texture!==null&&(de.textures[me]=pe.texture,de.min[me]=pe.boundingBox.min,de.max[me]=pe.boundingBox.max,de.resolution[me]=pe.resolution,me++);for(let pe in de)de[pe].length=me;ee.probesSH.value=de.textures,ee.probesMin.value=de.min,ee.probesMax.value=de.max,ee.probesResolution.value=de.resolution}Ea.upload(B,oi(He),ee,Ze)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Ea.upload(B,oi(He),ee,Ze),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&X.setValue(B,"center",Y.center),X.setValue(B,"modelViewMatrix",Y.modelViewMatrix),X.setValue(B,"normalMatrix",Y.normalMatrix),X.setValue(B,"modelMatrix",Y.matrixWorld),q.uniformsGroups!==void 0){let de=q.uniformsGroups;for(let me=0,pe=de.length;me<pe;me++){let Qe=de[me];qe.update(Qe,z),qe.bind(Qe,z)}}return z}function Qu(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Ml(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(b,O,$){let q=We.get(b);q.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),We.get(b.texture).__webglTexture=O,We.get(b.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){let $=We.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){ce=b,K=O,j=$;let q=null,Y=!1,be=!1;if(b){let Re=We.get(b);if(Re.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(B.FRAMEBUFFER,Re.__webglFramebuffer),fe.copy(b.viewport),Ne.copy(b.scissor),Ve=b.scissorTest,Te.viewport(fe),Te.scissor(Ne),Te.setScissorTest(Ve),Q=-1;return}else if(Re.__webglFramebuffer===void 0)Ze.setupRenderTarget(b);else if(Re.__hasExternalTextures)Ze.rebindTextures(b,We.get(b.texture).__webglTexture,We.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ct=b.depthTexture;if(Re.__boundDepthTexture!==ct){if(ct!==null&&We.has(ct)&&(b.width!==ct.image.width||b.height!==ct.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ze.setupDepthRenderbuffer(b)}}let Ie=b.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(be=!0);let Ge=We.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ge[O])?q=Ge[O][$]:q=Ge[O],Y=!0):b.samples>0&&Ze.useMultisampledRTT(b)===!1?q=We.get(b).__webglMultisampledFramebuffer:Array.isArray(Ge)?q=Ge[$]:q=Ge,fe.copy(b.viewport),Ne.copy(b.scissor),Ve=b.scissorTest}else fe.copy($e).multiplyScalar(Pe).floor(),Ne.copy(It).multiplyScalar(Pe).floor(),Ve=ht;if($!==0&&(q=H),Te.bindFramebuffer(B.FRAMEBUFFER,q)&&Te.drawBuffers(b,q),Te.viewport(fe),Te.scissor(Ne),Te.setScissorTest(Ve),Y){let Re=We.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Re.__webglTexture,$)}else if(be){let Re=O;for(let Ie=0;Ie<b.textures.length;Ie++){let Ge=We.get(b.textures[Ie]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Ie,Ge.__webglTexture,$,Re)}}else if(b!==null&&$!==0){let Re=We.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Re.__webglTexture,$)}Q=-1};function Or(b){let O=We.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=nt.textureFormatReadable(b.format),O.__typeReadable=nt.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,$,q,Y,be,Fe,Re=0){if(!(b&&b.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Te.bindFramebuffer(B.FRAMEBUFFER,Ie);try{let Ge=b.textures[Re],ct=Ge.format,Et=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let ze=Or(Ge);if(ze.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-q&&$>=0&&$<=b.height-Y&&B.readPixels(O,$,q,Y,Me.convert(ct),Me.convert(Et),be)}finally{let Ge=ce!==null?We.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,q,Y,be,Fe,Re=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=We.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Fe!==void 0&&(Ie=Ie[Fe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(O>=0&&O<=b.width-q&&$>=0&&$<=b.height-Y){Te.bindFramebuffer(B.FRAMEBUFFER,Ie);let Ge=b.textures[Re],ct=Ge.format,Et=Ge.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Re);let ze=Or(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Tt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.bufferData(B.PIXEL_PACK_BUFFER,be.byteLength,B.STREAM_READ),B.readPixels(O,$,q,Y,Me.convert(ct),Me.convert(Et),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let ln=ce!==null?We.get(ce).__webglFramebuffer:null;Te.bindFramebuffer(B.FRAMEBUFFER,ln);let zt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await om(B,zt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Tt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,be),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Tt),B.deleteSync(zt),be}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,$=0){let q=Math.pow(2,-$),Y=Math.floor(b.image.width*q),be=Math.floor(b.image.height*q),Fe=O!==null?O.x:0,Re=O!==null?O.y:0;Ze.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Fe,Re,Y,be),Te.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,q=null,Y=0,be=0){let Fe,Re,Ie,Ge,ct,Et,ze,Tt,ln,zt=b.isCompressedTexture?b.mipmaps[be]:b.image;if($!==null)Fe=$.max.x-$.min.x,Re=$.max.y-$.min.y,Ie=$.isBox3?$.max.z-$.min.z:1,Ge=$.min.x,ct=$.min.y,Et=$.isBox3?$.min.z:0;else{let X=Math.pow(2,-Y);Fe=Math.floor(zt.width*X),Re=Math.floor(zt.height*X),b.isDataArrayTexture?Ie=zt.depth:b.isData3DTexture?Ie=Math.floor(zt.depth*X):Ie=1,Ge=0,ct=0,Et=0}q!==null?(ze=q.x,Tt=q.y,ln=q.z):(ze=0,Tt=0,ln=0);let St=Me.convert(O.format),bn=Me.convert(O.type),He;O.isData3DTexture?(Ze.setTexture3D(O,0),He=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ze.setTexture2DArray(O,0),He=B.TEXTURE_2D_ARRAY):(Ze.setTexture2D(O,0),He=B.TEXTURE_2D),Te.activeTexture(B.TEXTURE0),Te.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),Te.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Te.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let C=Te.getParameter(B.UNPACK_ROW_LENGTH),U=Te.getParameter(B.UNPACK_IMAGE_HEIGHT),k=Te.getParameter(B.UNPACK_SKIP_PIXELS),z=Te.getParameter(B.UNPACK_SKIP_ROWS),Z=Te.getParameter(B.UNPACK_SKIP_IMAGES);Te.pixelStorei(B.UNPACK_ROW_LENGTH,zt.width),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,zt.height),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,Ge),Te.pixelStorei(B.UNPACK_SKIP_ROWS,ct),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Et);let W=b.isDataArrayTexture||b.isData3DTexture,J=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){let X=We.get(b),ee=We.get(O),ae=We.get(X.__renderTarget),de=We.get(ee.__renderTarget);Te.bindFramebuffer(B.READ_FRAMEBUFFER,ae.__webglFramebuffer),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let me=0;me<Ie;me++)W&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(b).__webglTexture,Y,Et+me),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,We.get(O).__webglTexture,be,ln+me)),B.blitFramebuffer(Ge,ct,Ge+Fe,ct+Re,ze,Tt,ze+Fe,Tt+Re,B.DEPTH_BUFFER_BIT,B.NEAREST);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||We.has(b)){let X=We.get(b),ee=We.get(O);Te.bindFramebuffer(B.READ_FRAMEBUFFER,L),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,G);for(let ae=0;ae<Ie;ae++)W?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,X.__webglTexture,Y,Et+ae):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,X.__webglTexture,Y),J?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ee.__webglTexture,be,ln+ae):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ee.__webglTexture,be),Y!==0?B.blitFramebuffer(Ge,ct,Ge+Fe,ct+Re,ze,Tt,ze+Fe,Tt+Re,B.COLOR_BUFFER_BIT,B.NEAREST):J?B.copyTexSubImage3D(He,be,ze,Tt,ln+ae,Ge,ct,Fe,Re):B.copyTexSubImage2D(He,be,ze,Tt,Ge,ct,Fe,Re);Te.bindFramebuffer(B.READ_FRAMEBUFFER,null),Te.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else J?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(He,be,ze,Tt,ln,Fe,Re,Ie,St,bn,zt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(He,be,ze,Tt,ln,Fe,Re,Ie,St,zt.data):B.texSubImage3D(He,be,ze,Tt,ln,Fe,Re,Ie,St,bn,zt):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,be,ze,Tt,Fe,Re,St,bn,zt.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,be,ze,Tt,zt.width,zt.height,St,zt.data):B.texSubImage2D(B.TEXTURE_2D,be,ze,Tt,Fe,Re,St,bn,zt);Te.pixelStorei(B.UNPACK_ROW_LENGTH,C),Te.pixelStorei(B.UNPACK_IMAGE_HEIGHT,U),Te.pixelStorei(B.UNPACK_SKIP_PIXELS,k),Te.pixelStorei(B.UNPACK_SKIP_ROWS,z),Te.pixelStorei(B.UNPACK_SKIP_IMAGES,Z),be===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap(He),Te.unbindTexture()},this.initRenderTarget=function(b){We.get(b).__webglFramebuffer===void 0&&Ze.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ze.setTextureCube(b,0):b.isData3DTexture?Ze.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ze.setTexture2DArray(b,0):Ze.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){K=0,j=0,ce=null,Te.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};function Sd(i,e){if(e===jh)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===ba||e===Wo){let t=i.getIndex();if(t===null){let r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===ba)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function Xm(i){let e=new Map,t=new Map,n=i.clone();return qm(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function qm(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)qm(i.children[n],e.children[n],t)}var pu=class extends pi{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new zd(t)}),this.register(function(t){return new Hd(t)}),this.register(function(t){return new Vd(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new kd(t)}),this.register(function(t){return new Bd(t)}),this.register(function(t){return new wd(t)}),this.register(function(t){return new mu(t,bt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new mu(t,bt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Gd(t)})}load(e,t,n,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=mi.extractUrlBase(e);a=mi.resolveURL(l,this.path)}else a=mi.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Zi(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(u){t(u),r.manager.itemEnd(e)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===jm){try{a[bt.KHR_BINARY_GLTF]=new Wd(e)}catch(d){s&&s(d);return}r=JSON.parse(a[bt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new jd(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let d=this.pluginCallbacks[u](l);d.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[d.name]=d,a[d.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let d=r.extensionsUsed[u],h=r.extensionsRequired||[];switch(d){case bt.KHR_MATERIALS_UNLIT:a[d]=new Ad;break;case bt.KHR_DRACO_MESH_COMPRESSION:a[d]=new Xd(r,this.dracoLoader);break;case bt.KHR_TEXTURE_TRANSFORM:a[d]=new qd;break;case bt.KHR_MESH_QUANTIZATION:a[d]=new Yd;break;default:h.indexOf(d)>=0&&o[d]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+d+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function JM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function rn(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}var bt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},wd=class{constructor(e){this.parser=e,this.name=bt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Tn);let d=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Mr(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new ws(u),l.distance=d;break;case"spot":l=new Ao(u),l.distance=d,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),es(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(t.cache,o,c)})}},Ad=class{constructor(){this.name=bt.KHR_MATERIALS_UNLIT}getMaterialType(){return sn}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],Tn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Dt))}return Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},Cd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Oe(r,r)}return Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Pd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Ld=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SHEEN}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],Tn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Dt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},Nd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_VOLUME}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(r[0],r[1],r[2],Tn),Promise.all(s)}},Fd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_IOR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Od=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(r[0],r[1],r[2],Tn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Dt)),Promise.all(s)}},Bd=class{constructor(e){this.parser=e,this.name=bt.EXT_MATERIALS_BUMP}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},kd=class{constructor(e){this.parser=e,this.name=bt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return rn(this.parser,e,this.name)!==null?Zn:null}extendMaterialParams(e,t){let n=rn(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},zd=class{constructor(e){this.parser=e,this.name=bt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Hd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},Vd=class{constructor(e){this.parser=e,this.name=bt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=n.textureLoader;if(o.uri){let l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return n.loadTextureImage(e,a.source,c)}},mu=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,d=s.byteStride,h=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,d,h,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){let f=new ArrayBuffer(u*d);return a.decodeGltfBuffer(new Uint8Array(f),u,d,h,s.mode,s.filter),f})})}else return null}},Gd=class{constructor(e){this.name=bt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==wi.TRIANGLES&&l.mode!==wi.TRIANGLE_STRIP&&l.mode!==wi.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=n.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let u=l.pop(),d=u.isGroup?u.children:[u],h=l[0].count,f=[];for(let g of d){let y=new Je,p=new P,m=new jt,x=new P(1,1,1),E=new ni(g.geometry,g.material,h);for(let w=0;w<h;w++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,w),c.ROTATION&&m.fromBufferAttribute(c.ROTATION,w),c.SCALE&&x.fromBufferAttribute(c.SCALE,w),E.setMatrixAt(w,y.compose(p,m,x));let v=null;for(let w in c)if(w==="_COLOR_0"){let T=c[w];E.instanceColor=new _s(T.array,T.itemSize,T.normalized)}else if(w!=="TRANSLATION"&&w!=="ROTATION"&&w!=="SCALE"){if(v===null){let _=E.geometry;v=new At,v.name=_.name;for(let M in _.attributes)v.setAttribute(M,_.attributes[M]);for(let M in _.morphAttributes)v.morphAttributes[M]=_.morphAttributes[M];_.index!==null&&v.setIndex(_.index),v.morphTargetsRelative=_.morphTargetsRelative;for(let M of _.groups)v.addGroup(M.start,M.count,M.materialIndex);_.boundingBox!==null&&(v.boundingBox=_.boundingBox.clone()),_.boundingSphere!==null&&(v.boundingSphere=_.boundingSphere.clone()),v.drawRange.start=_.drawRange.start,v.drawRange.count=_.drawRange.count,v.userData=Object.assign({},_.userData),E.geometry=v}let T=c[w];v.setAttribute(w,new _s(T.array,T.itemSize,T.normalized))}en.prototype.copy.call(E,g),this.parser.assignFinalMaterial(E),f.push(E)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},jm="glTF",Zo=12,Ym={JSON:1313821514,BIN:5130562},Wd=class{constructor(e){this.name=bt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Zo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==jm)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Zo,r=new DataView(e,Zo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===Ym.JSON){let l=new Uint8Array(e,Zo+a,o);this.content=n.decode(l)}else if(c===Ym.BIN){let l=Zo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Xd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=bt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let u in a){let d=Zd[u]||u.toLowerCase();o[d]=a[u]}for(let u in e.attributes){let d=Zd[u]||u.toLowerCase();if(a[u]!==void 0){let h=n.accessors[e.attributes[u]],f=Aa[h.componentType];l[d]=f.name,c[d]=h.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(d,h){s.decodeDracoFile(u,function(f){for(let g in f.attributes){let y=f.attributes[g],p=c[g];p!==void 0&&(y.normalized=p)}d(f)},o,l,Tn,h)})})}},qd=class{constructor(){this.name=bt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Yd=class{constructor(){this.name=bt.KHR_MESH_QUANTIZATION}},gu=class extends Ki{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=s-t,d=(n-t)/u,h=d*d,f=h*d,g=e*l,y=g-l,p=-2*f+3*h,m=f-h,x=1-p,E=m-h+d;for(let v=0;v!==o;v++){let w=a[y+v+o],T=a[y+v+c]*u,_=a[g+v+o],M=a[g+v]*u;r[v]=x*w+E*T+p*_+m*M}return r}},jM=new jt,Kd=class extends gu{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return jM.fromArray(r).normalize().toArray(r),r}},wi={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Aa={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Km={9728:pn,9729:Kt,9984:Sc,9985:Ma,9986:wr,9987:gi},Zm={33071:ei,33648:aa,10497:Fn},bd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Zd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},$s={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},$M={CUBICSPLINE:void 0,LINEAR:_r,STEP:gr},Ed={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function QM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Wt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ei})),i.DefaultMaterial}function Cr(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function es(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function eS(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let d=e[l];if(d.POSITION!==void 0&&(n=!0),d.NORMAL!==void 0&&(s=!0),d.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let a=[],o=[],c=[];for(let l=0,u=e.length;l<u;l++){let d=e[l];if(n){let h=d.POSITION!==void 0?t.getDependency("accessor",d.POSITION):i.attributes.position;a.push(h)}if(s){let h=d.NORMAL!==void 0?t.getDependency("accessor",d.NORMAL):i.attributes.normal;o.push(h)}if(r){let h=d.COLOR_0!==void 0?t.getDependency("accessor",d.COLOR_0):i.attributes.color;c.push(h)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let u=l[0],d=l[1],h=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=d),r&&(i.morphAttributes.color=h),i.morphTargetsRelative=!0,i})}function tS(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function nS(i){let e,t=i.extensions&&i.extensions[bt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Td(t.attributes):e=i.indices+":"+Td(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Td(i.targets[n]);return e}function Td(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function iS(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var sS=new Je,jd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new JM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new Zs(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new Ro(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Zi(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Cr(r,o,s),es(o,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,u]of a.children.entries())r(u,o.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[bt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){n.load(mi.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=bd[s.type],o=Aa[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new Nt(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=bd[s.type],l=Aa[s.componentType],u=l.BYTES_PER_ELEMENT,d=u*c,h=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,y,p;if(f&&f!==d){let m=Math.floor(h/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+m+":"+s.count,E=t.cache.get(x);E||(y=new l(o,m*f,s.count*f/u),E=new gs(y,f/u),t.cache.add(x,E)),p=new qi(E,c,h%f/u,g)}else o===null?y=new l(s.count*c):y=new l(o,h,s.count*c),p=new Nt(y,c,g);if(s.sparse!==void 0){let m=bd.SCALAR,x=Aa[s.sparse.indices.componentType],E=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,w=new x(a[1],E,s.sparse.count*m),T=new l(a[2],v,s.sparse.count*c);o!==null&&(p=new Nt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let _=0,M=w.length;_<M;_++){let I=w[_];if(p.setX(I,T[_*c]),c>=2&&p.setY(I,T[_*c+1]),c>=3&&p.setZ(I,T[_*c+2]),c>=4&&p.setW(I,T[_*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);let h=(r.samplers||{})[a.sampler]||{};return u.magFilter=Km[h.magFilter]||Kt,u.minFilter=Km[h.minFilter]||gi,u.wrapS=Zm[h.wrapS]||Fn,u.wrapT=Zm[h.wrapT]||Fn,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==pn&&u.minFilter!==Kt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1,u;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)u=n.getDependency("bufferView",a.bufferView).then(function(h){return new Promise(function(f,g){t.parse(h,f,g)})});else{if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");u=Promise.resolve(c).then(function(h){return new Promise(function(f,g){let y=f;t.isImageBitmapLoader===!0&&(y=function(p){let m=new wn(p);m.needsUpdate=!0,f(m)}),t.load(mi.resolveURL(h,r.path),y,void 0,g)})})}let d=u.then(function(h){return l===!0&&o.revokeObjectURL(c),es(h,a),h.userData.mimeType=a.mimeType||iS(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=d,d}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[bt.KHR_TEXTURE_TRANSFORM]){let o=n.extensions!==void 0?n.extensions[bt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[bt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new qs,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(e.isLine){let o="LineBasicMaterial:"+n.uuid,c=this.cache.get(o);c||(c=new Kn,Yn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Wt}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],a,o={},c=r.extensions||{},l=[];if(c[bt.KHR_MATERIALS_UNLIT]){let d=s[bt.KHR_MATERIALS_UNLIT];a=d.getMaterialType(),l.push(d.extendParams(o,r,t))}else{let d=r.pbrMetallicRoughness||{};if(o.color=new _e(1,1,1),o.opacity=1,Array.isArray(d.baseColorFactor)){let h=d.baseColorFactor;o.color.setRGB(h[0],h[1],h[2],Tn),o.opacity=h[3]}d.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",d.baseColorTexture,Dt)),o.metalness=d.metallicFactor!==void 0?d.metallicFactor:1,o.roughness=d.roughnessFactor!==void 0?d.roughnessFactor:1,d.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",d.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",d.metallicRoughnessTexture))),a=this._invokeOne(function(h){return h.getMaterialType&&h.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(h){return h.extendMaterialParams&&h.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=hn);let u=r.alphaMode||Ed.OPAQUE;if(u===Ed.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Ed.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==sn&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Oe(1,1),r.normalTexture.scale!==void 0)){let d=r.normalTexture.scale;o.normalScale.set(d,d)}if(r.occlusionTexture!==void 0&&a!==sn&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==sn){let d=r.emissiveFactor;o.emissive=new _e().setRGB(d[0],d[1],d[2],Tn)}return r.emissiveTexture!==void 0&&a!==sn&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,Dt)),Promise.all(l).then(function(){let d=new a(o);return r.name&&(d.name=r.name),es(d,r),t.associations.set(d,{materials:e}),r.extensions&&Cr(s,d,r),d})}createUniqueName(e){let t=qt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[bt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return Jm(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],u=nS(l),d=s[u];if(d)a.push(d.promise);else{let h;l.extensions&&l.extensions[bt.KHR_DRACO_MESH_COMPRESSION]?h=r(l):h=Jm(new At,l,t),l.mode===wi.TRIANGLE_STRIP?h=h.then(f=>Sd(f,Wo)):l.mode===wi.TRIANGLE_FAN&&(h=h.then(f=>Sd(f,ba))),s[u]={primitive:l,promise:h},a.push(h)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let u=a[c].material===void 0?QM(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],d=[];for(let f=0,g=u.length;f<g;f++){let y=u[f],p=a[f],m,x=l[f];if(p.mode===wi.TRIANGLES||p.mode===wi.TRIANGLE_STRIP||p.mode===wi.TRIANGLE_FAN||p.mode===void 0){let E=r.isSkinnedMesh===!0,v=y.hasAttribute("skinIndex")&&y.hasAttribute("skinWeight");E&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),m=E&&v?new fo(y,x):new tt(y,x),m.isSkinnedMesh===!0&&m.normalizeSkinWeights()}else if(p.mode===wi.LINES)m=new xs(y,x);else if(p.mode===wi.LINE_STRIP)m=new di(y,x);else if(p.mode===wi.LINE_LOOP)m=new mo(y,x);else if(p.mode===wi.POINTS)m=new Yi(y,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(m.geometry.morphAttributes).length>0&&tS(m,r),m.name=t.createUniqueName(r.name||"mesh_"+e),es(m,r),p.extensions&&Cr(s,m,p),t.assignFinalMaterial(m),d.push(m)}for(let f=0,g=d.length;f<g;f++)t.associations.set(d[f],{meshes:e,primitives:f});if(d.length===1)return r.extensions&&Cr(s,d[0],r),d[0];let h=new Yt;r.extensions&&Cr(s,h,r),t.associations.set(h,{meshes:e});for(let f=0,g=d.length;f<g;f++)h.add(d[f]);return h})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new En(lu.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new As(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),es(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,u=a.length;l<u;l++){let d=a[l];if(d){o.push(d);let h=new Je;r!==null&&h.fromArray(r.array,l*16),c.push(h)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new po(o,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],u=[];for(let d=0,h=s.channels.length;d<h;d++){let f=s.channels[d],g=s.samplers[f.sampler],y=f.target,p=y.node,m=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;y.node!==void 0&&(a.push(this.getDependency("node",p)),o.push(this.getDependency("accessor",m)),c.push(this.getDependency("accessor",x)),l.push(g),u.push(y))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(d){let h=d[0],f=d[1],g=d[2],y=d[3],p=d[4],m=[];for(let E=0,v=h.length;E<v;E++){let w=h[E],T=f[E],_=g[E],M=y[E],I=p[E];if(w===void 0)continue;w.updateMatrix&&w.updateMatrix();let R=n._createAnimationTracks(w,T,_,M,I);if(R)for(let D=0;D<R.length;D++)m.push(R[D])}let x=new bo(r,void 0,m);return es(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let u=l[0],d=l[1],h=l[2];h!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(h,sS)});for(let f=0,g=d.length;f<g;f++)u.add(d[f]);if(u.userData.pivot!==void 0&&d.length>0){let f=u.userData.pivot,g=d[0];u.pivot=new P().fromArray(f),u.position.x-=f[0],u.position.y-=f[1],u.position.z-=f[2],g.position.set(0,0,0),delete u.userData.pivot}return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new da:l.length>1?u=new Yt:l.length===1?u=l[0]:u=new en,u!==l[0])for(let d=0,h=l.length;d<h;d++)u.add(l[d]);if(r.name&&(u.userData.name=r.name,u.name=a),es(u,r),r.extensions&&Cr(n,u,r),r.matrix!==void 0){let d=new Je;d.fromArray(r.matrix),u.applyMatrix4(d)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);if(!s.associations.has(u))s.associations.set(u,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let d=s.associations.get(u);s.associations.set(u,{...d})}return s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new Yt;n.name&&(r.name=s.createUniqueName(n.name)),es(r,n),n.extensions&&Cr(t,r,n);let a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,d=c.length;u<d;u++){let h=c[u];h.parent!==null?r.add(Xm(h)):r.add(h)}let l=u=>{let d=new Map;for(let[h,f]of s.associations)(h instanceof Yn||h instanceof wn)&&d.set(h,f);return u.traverse(h=>{let f=s.associations.get(h);f!=null&&d.set(h,f)}),d};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];function l(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}$s[r.path]===$s.weights?(l(e),e.isGroup&&e.children.forEach(l)):c.push(o);let u;switch($s[r.path]){case $s.weights:u=bs;break;case $s.rotation:u=Es;break;case $s.translation:case $s.scale:u=Ks;break;default:n.itemSize===1?u=bs:u=Ks;break}let d=s.interpolation!==void 0?$M[s.interpolation]:_r,h=this._getArrayFromAccessor(n);for(let f=0,g=c.length;f<g;f++){let y=new u(c[f]+"."+$s[r.path],t.array,h,d);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(y),a.push(y)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Es?Kd:gu;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function rS(i,e,t){let n=e.attributes,s=new Pn;if(n.POSITION!==void 0){let o=t.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new P(c[0],c[1],c[2]),new P(l[0],l[1],l[2])),o.normalized){let u=Jd(Aa[o.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new P,c=new P;for(let l=0,u=r.length;l<u;l++){let d=r[l];if(d.POSITION!==void 0){let h=t.json.accessors[d.POSITION],f=h.min,g=h.max;if(f!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),h.normalized){let y=Jd(Aa[h.componentType]);c.multiplyScalar(y)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;let a=new ti;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Jm(i,e,t){let n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){i.setAttribute(o,c)})}for(let a in n){let o=Zd[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){let a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return mt.workingColorSpace!==Tn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${mt.workingColorSpace}" not supported.`),es(i,e),rS(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?eS(i,e.targets,t):i})}var $d=new WeakMap,aS=new URL("../libs/draco/draco_decoder.wasm","https://example.com/a.js").toString(),oS=new URL("../libs/draco/draco_wasm_wrapper.js","https://example.com/a.js").toString(),lS=new URL("../libs/draco/draco_decoder.js","https://example.com/a.js").toString(),rT={js:new URL("../libs/draco/gltf/draco_wasm_wrapper.js","https://example.com/a.js").toString(),wasm:new URL("../libs/draco/gltf/draco_decoder.wasm","https://example.com/a.js").toString()},_u=class extends pi{constructor(e){super(e),this.decoderPaths={js:oS,wasm:aS,dep_js:lS},this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){let{decoderPaths:t}=this;return typeof e=="object"?(t.js=e.js,t.wasm=e.wasm,t.dep_js=null):(t.js=mi.resolveURL("draco_wasm_wrapper.js",e),t.wasm=mi.resolveURL("draco_decoder.wasm",e),t.dep_js=mi.resolveURL("draco_decoder.js",e)),this}setDecoderConfig(e){return console.warn("THREE.DRACOLoader: setDecoderConfig to has been deprecated and will be removed in r194."),this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,s){let r=new Zi(this.manager);r.setPriority(this.priority),r.setCache(this.cache),r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,a=>{this.parse(a,t,s)},n,s)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,Dt,n).catch(n)}decodeDracoFile(e,t,n,s,r=Tn,a=()=>{}){let o={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:s||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,o).then(t).catch(a)}decodeGeometry(e,t){let n=JSON.stringify(t);if($d.has(e)){let c=$d.get(e);if(c.key===n)return c.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let s,r=this.workerNextTaskID++,a=e.byteLength,o=this._getWorker(r,a).then(c=>(s=c,new Promise((l,u)=>{s._callbacks[r]={resolve:l,reject:u},s.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(c=>this._createGeometry(c.geometry));return o.catch(()=>!0).then(()=>{s&&r&&this._releaseTask(s,r)}),$d.set(e,{key:n,promise:o}),o}_createGeometry(e){let t=new At;e.index&&t.setIndex(new Nt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let{name:s,array:r,itemSize:a,stride:o,vertexColorSpace:c}=e.attributes[n],l;if(a===o)l=new Nt(r,a);else{let u=new gs(r,o);l=new qi(u,a,0)}s==="color"&&(this._assignVertexColorSpace(l,c),l.normalized=!(r instanceof Float32Array)),t.setAttribute(s,l)}return t}_assignVertexColorSpace(e,t){if(t!==Dt)return;let n=new _e;for(let s=0,r=e.count;s<r;s++)n.fromBufferAttribute(e,s),mt.colorSpaceToWorking(n,Dt),e.setXYZ(s,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Zi(this.manager);return n.setPriority(this.priority),n.setCache(this.cache),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((s,r)=>{n.load(e,s,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[],{decoderPaths:n}=this;if(e){if(n.dep_js===null)throw new Error("THREE.DRACOLoader: WebAssembly is required when using a custom decoder paths.");t.push(this._loadLibrary(n.dep_js,"text"))}else t.push(this._loadLibrary(n.js,"text")),t.push(this._loadLibrary(n.wasm,"arraybuffer"));return this.decoderPending=Promise.all(t).then(s=>{let r=s[0];e||(this.decoderConfig.wasmBinary=s[1]);let a=cS.toString(),o=["/* draco decoder */",r,"","/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let s=new Worker(this.workerSourceURL);s._callbacks={},s._taskCosts={},s._taskLoad=0,s.postMessage({type:"init",decoderConfig:this.decoderConfig}),s.onmessage=function(r){let a=r.data;switch(a.type){case"decode":s._callbacks[a.id].resolve(a);break;case"error":s._callbacks[a.id].reject(a);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+a.type+'"')}},this.workerPool.push(s)}else this.workerPool.sort(function(s,r){return s._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function cS(){let i,e;onmessage=function(a){let o=a.data;switch(o.type){case"init":i=o.decoderConfig,e=new Promise(function(u){i.onModuleLoaded=function(d){u({draco:d})},DracoDecoderModule(i)});break;case"decode":let c=o.buffer,l=o.taskConfig;e.then(u=>{let d=u.draco,h=new d.Decoder;try{let f=t(d,h,new Int8Array(c),l),g=f.attributes.map(y=>y.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:o.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:o.id,error:f.message})}finally{d.destroy(h)}});break}};function t(a,o,c,l){let u=l.attributeIDs,d=l.attributeTypes,h,f,g=o.GetEncodedGeometryType(c);if(g===a.TRIANGULAR_MESH)h=new a.Mesh,f=o.DecodeArrayToMesh(c,c.byteLength,h);else if(g===a.POINT_CLOUD)h=new a.PointCloud,f=o.DecodeArrayToPointCloud(c,c.byteLength,h);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||h.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let y={index:null,attributes:[]};for(let p in u){let m=self[d[p]],x,E;if(l.useUniqueIDs)E=u[p],x=o.GetAttributeByUniqueId(h,E);else{if(E=o.GetAttributeId(h,a[u[p]]),E===-1)continue;x=o.GetAttribute(h,E)}let v=s(a,o,h,p,m,x);p==="color"&&(v.vertexColorSpace=l.vertexColorSpace),y.attributes.push(v)}return g===a.TRIANGULAR_MESH&&(y.index=n(a,o,h)),a.destroy(h),y}function n(a,o,c){let u=c.num_faces()*3,d=u*4,h=a._malloc(d);o.GetTrianglesUInt32Array(c,d,h);let f=new Uint32Array(a.HEAPF32.buffer,h,u).slice();return a._free(h),{array:f,itemSize:1}}function s(a,o,c,l,u,d){let h=c.num_points(),f=d.num_components(),g=r(a,u),y=f*u.BYTES_PER_ELEMENT,p=Math.ceil(y/4)*4,m=p/u.BYTES_PER_ELEMENT,x=h*y,E=h*p,v=a._malloc(x);o.GetAttributeDataArrayForAllPoints(c,d,g,x,v);let w=new u(a.HEAPF32.buffer,v,x/u.BYTES_PER_ELEMENT),T;if(y===p)T=w.slice();else{T=new u(E/u.BYTES_PER_ELEMENT);let _=0;for(let M=0;M<h;M++){for(let I=0;I<f;I++)T[_+I]=w[M*f+I];_+=m}}return a._free(v),{name:l,count:h,itemSize:f,array:T,stride:m}}function r(a,o){switch(o){case Float32Array:return a.DT_FLOAT32;case Int8Array:return a.DT_INT8;case Int16Array:return a.DT_INT16;case Int32Array:return a.DT_INT32;case Uint8Array:return a.DT_UINT8;case Uint16Array:return a.DT_UINT16;case Uint32Array:return a.DT_UINT32}}}var Ra={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var _i=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},uS=new As(-1,1,1,-1,0,1),Qd=class extends At{constructor(){super(),this.setAttribute("position",new Ct([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ct([0,2,0,0,2,0],2))}},hS=new Qd,Qs=class{constructor(e){this._mesh=new tt(hS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var xu=class extends _i{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Is.clone(e.uniforms),this.material=new Gt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qs(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var Jo=class extends _i{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},yu=class extends _i{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var vu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Oe);this._width=n.width,this._height=n.height,t=new An(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new xu(Ra),this.copyPass.material.blending=Rs,this.timer=new Co}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}Jo!==void 0&&(a instanceof Jo?n=!0:a instanceof yu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Oe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Mu=class extends _i{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new _e}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}};var $m={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new _e(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Ca=class i extends _i{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Oe(e.x,e.y):new Oe(256,256),this.clearColor=new _e(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new An(r,a,{type:_n,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new An(r,a,{type:_n,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let h=new An(r,a,{type:_n,depthBuffer:!1});h.texture.name="UnrealBloomPass.v"+u,h.texture.generateMipmaps=!1,this.renderTargetsVertical.push(h),r=Math.round(r/2),a=Math.round(a/2)}let o=$m;this.highPassUniforms=Is.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Oe(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1),new P(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Is.clone(Ra.uniforms),this.blendMaterial=new Gt({uniforms:this.copyUniforms,vertexShader:Ra.vertexShader,fragmentShader:Ra.fragmentShader,premultipliedAlpha:!0,blending:nn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new _e,this._oldClearAlpha=1,this._basic=new sn,this._fsQuad=new Qs(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Oe(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new Gt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Oe(.5,.5)},direction:{value:new Oe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Gt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ca.BlurDirectionX=new Oe(1,0);Ca.BlurDirectionY=new Oe(0,1);var jo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Su=class extends _i{constructor(){super(),this.isOutputPass=!0,this.uniforms=Is.clone(jo.uniforms),this.material=new fa({name:jo.name,uniforms:this.uniforms,vertexShader:jo.vertexShader,fragmentShader:jo.fragmentShader}),this._fsQuad=new Qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Ut&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Lo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Do?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===No?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Er?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Fo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Oo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Uo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var bu=class extends Eo{constructor(e){super(e),this.type=_n}parse(e){let a=function(M,I){switch(M){case 1:throw new Error("THREE.HDRLoader: Read Error: "+(I||""));case 2:throw new Error("THREE.HDRLoader: Write Error: "+(I||""));case 3:throw new Error("THREE.HDRLoader: Bad File Format: "+(I||""));default:case 4:throw new Error("THREE.HDRLoader: Memory Error: "+(I||""))}},d=function(M,I,R){I=I||1024;let F=M.pos,H=-1,L=0,G="",K=String.fromCharCode.apply(null,new Uint16Array(M.subarray(F,F+128)));for(;0>(H=K.indexOf(`
`))&&L<I&&F<M.byteLength;)G+=K,L+=K.length,F+=128,K=String.fromCharCode.apply(null,new Uint16Array(M.subarray(F,F+128)));return-1<H?(R!==!1&&(M.pos+=L+H+1),G+K.slice(0,H)):!1},h=function(M){let I=/^#\?(\S+)/,R=/^\s*GAMMA\s*=\s*(\d+(\.\d+)?)\s*$/,D=/^\s*EXPOSURE\s*=\s*(\d+(\.\d+)?)\s*$/,F=/^\s*FORMAT=(\S+)\s*$/,H=/^\s*\-Y\s+(\d+)\s+\+X\s+(\d+)\s*$/,L={valid:0,string:"",comments:"",programtype:"RGBE",format:"",gamma:1,exposure:1,width:0,height:0},G,K;for((M.pos>=M.byteLength||!(G=d(M)))&&a(1,"no header found"),(K=G.match(I))||a(3,"bad initial token"),L.valid|=1,L.programtype=K[1],L.string+=G+`
`;G=d(M),G!==!1;){if(L.string+=G+`
`,G.charAt(0)==="#"){L.comments+=G+`
`;continue}if((K=G.match(R))&&(L.gamma=parseFloat(K[1])),(K=G.match(D))&&(L.exposure=parseFloat(K[1])),(K=G.match(F))&&(L.valid|=2,L.format=K[1]),(K=G.match(H))&&(L.valid|=4,L.height=parseInt(K[1],10),L.width=parseInt(K[2],10)),L.valid&2&&L.valid&4)break}return L.valid&2||a(3,"missing format specifier"),L.valid&4||a(3,"missing image size specifier"),L},f=function(M,I,R){let D=I;if(D<8||D>32767||M[0]!==2||M[1]!==2||M[2]&128)return new Uint8Array(M);D!==(M[2]<<8|M[3])&&a(3,"wrong scanline width");let F=new Uint8Array(4*I*R);F.length||a(4,"unable to allocate buffer space");let H=0,L=0,G=4*D,K=new Uint8Array(4),j=new Uint8Array(G),ce=R;for(;ce>0&&L<M.byteLength;){L+4>M.byteLength&&a(1),K[0]=M[L++],K[1]=M[L++],K[2]=M[L++],K[3]=M[L++],(K[0]!=2||K[1]!=2||(K[2]<<8|K[3])!=D)&&a(3,"bad rgbe scanline format");let Q=0,te;for(;Q<G&&L<M.byteLength;){te=M[L++];let Ne=te>128;if(Ne&&(te-=128),(te===0||Q+te>G)&&a(3,"bad scanline data"),Ne){let Ve=M[L++];for(let re=0;re<te;re++)j[Q++]=Ve}else j.set(M.subarray(L,L+te),Q),Q+=te,L+=te}let fe=D;for(let Ne=0;Ne<fe;Ne++){let Ve=0;F[H]=j[Ne+Ve],Ve+=D,F[H+1]=j[Ne+Ve],Ve+=D,F[H+2]=j[Ne+Ve],Ve+=D,F[H+3]=j[Ne+Ve],H+=4}ce--}return F},g=function(M,I,R,D){let F=M[I+3],H=Math.pow(2,F-128)/255;R[D+0]=M[I+0]*H,R[D+1]=M[I+1]*H,R[D+2]=M[I+2]*H,R[D+3]=1},y=function(M,I,R,D){let F=M[I+3],H=Math.pow(2,F-128)/255;R[D+0]=Gs.toHalfFloat(Math.min(M[I+0]*H,65504)),R[D+1]=Gs.toHalfFloat(Math.min(M[I+1]*H,65504)),R[D+2]=Gs.toHalfFloat(Math.min(M[I+2]*H,65504)),R[D+3]=Gs.toHalfFloat(1)},p=new Uint8Array(e);p.pos=0;let m=h(p),x=m.width,E=m.height,v=f(p.subarray(p.pos),x,E),w,T,_;switch(this.type){case Hn:_=v.length/4;let M=new Float32Array(_*4);for(let R=0;R<_;R++)g(v,R*4,M,R*4);w=M,T=Hn;break;case _n:_=v.length/4;let I=new Uint16Array(_*4);for(let R=0;R<_;R++)y(v,R*4,I,R*4);w=I,T=_n;break;default:throw new Error("THREE.HDRLoader: Unsupported type: "+this.type)}return{width:x,height:E,data:w,header:m.string,gamma:m.gamma,exposure:m.exposure,type:T,colorSpace:Tn,minFilter:Kt,magFilter:Kt,generateMipmaps:!1,flipY:!0}}setDataType(e){return this.type=e,this}};var Eu=class extends bu{constructor(e){console.warn("RGBELoader has been deprecated. Please use HDRLoader instead."),super(e)}};var dS={mercury:[[.38709843,.20563661,7.00559432,252.25166724,77.45771895,48.33961819],[0,2123e-8,-.00590158,149472.67486623,.15940013,-.12214182]],venus:[[.72332102,.00676399,3.39777545,181.9797085,131.76755713,76.67261496],[-26e-8,-5107e-8,43494e-8,58517.8156026,.05679648,-.27274174]],earth:[[1.00000018,.01673163,-54346e-8,100.46691572,102.93005885,-5.11260389],[-3e-8,-3661e-8,-.01337178,35999.37306329,.3179526,-.24123856]],mars:[[1.52371243,.09336511,1.85181869,-4.56813164,-23.91744784,49.71320984],[97e-8,9149e-8,-.00724757,19140.29934243,.45223625,-.26852431]],jupiter:[[5.20248019,.0485359,1.29861416,34.33479152,14.27495244,100.29282654],[-2864e-8,18026e-8,-.00322699,3034.90371757,.18199196,.13024619]],saturn:[[9.54149883,.05550825,2.49424102,50.07571329,92.86136063,113.63998702],[-3065e-8,-32044e-8,.00451969,1222.11494724,.54179478,-.25015002]],uranus:[[19.18797948,.0468574,.77298127,314.20276625,172.43404441,73.96250215],[-20455e-8,-155e-7,-.00180155,428.49512595,.09266985,.05739699]],neptune:[[30.06952752,.00895439,1.7700552,304.22289287,46.68158724,131.78635853],[6447e-8,818e-8,224e-6,218.46515314,.01009938,-.00606302]]},Tu=Math.PI/180;function fS(i,e){let t=i+e*Math.sin(i);for(let n=0;n<30;n++){let s=(t-e*Math.sin(t)-i)/(1-e*Math.cos(t));if(t-=s,Math.abs(s)<1e-10)break}return t}function ef(i,e,t){let[n,s]=dS[i],r=(e-2451545)/36525,a=n[0]+s[0]*r,o=n[1]+s[1]*r,c=(n[2]+s[2]*r)*Tu,l=n[3]+s[3]*r,u=n[4]+s[4]*r,d=(n[5]+s[5]*r)*Tu,h=(l-u)%360*Tu,f=u*Tu-d,g=t!==void 0?t:fS(h,o),y=a*(Math.cos(g)-o),p=a*Math.sqrt(1-o*o)*Math.sin(g),m=Math.cos(f),x=Math.sin(f),E=Math.cos(d),v=Math.sin(d),w=Math.cos(c),T=Math.sin(c);return[(m*E-x*v*w)*y+(-x*E-m*v*w)*p,(m*v+x*E*w)*y+(-x*v+m*E*w)*p,x*T*y+m*T*p]}function Qm(i,e,t=360){let n=[];for(let s=0;s<t;s++)n.push(ef(i,e,s/t*2*Math.PI));return n}var Ps={sun:{ar:"\u0627\u0644\u0634\u0645\u0633",en:"Sun",r:696340,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 696,340 \u0643\u0645 (109 \u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0623\u0631\u0636)","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0633\u0637\u062D: \u062D\u0648\u0627\u0644\u064A 5,500\xB0\u0645","\u0627\u0644\u0639\u0645\u0631: \u062D\u0648\u0627\u0644\u064A 4.6 \u0645\u0644\u064A\u0627\u0631 \u0633\u0646\u0629","\u0641\u064A\u0647\u0627 99.86% \u0645\u0646 \u0643\u062A\u0644\u0629 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629"]},mercury:{ar:"\u0639\u0637\u0627\u0631\u062F",en:"Mercury",r:2440,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 2,440 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 88 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A","\u0627\u0644\u062D\u0631\u0627\u0631\u0629: \u0645\u0646 -180 \u0625\u0644\u0649 430\xB0\u0645","\u0645\u0641\u064A\u0647\u0648\u0634 \u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u062A\u0642\u0631\u064A\u0628\u0627"]},venus:{ar:"\u0627\u0644\u0632\u0647\u0631\u0629",en:"Venus",r:6052,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 6,052 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 225 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0633\u0637\u062D: \u062D\u0648\u0627\u0644\u064A 465\xB0\u0645 (\u0623\u0633\u062E\u0646 \u0643\u0648\u0643\u0628)","\u0628\u062A\u0644\u0641 \u0639\u0643\u0633 \u0628\u0627\u0642\u064A \u0627\u0644\u0643\u0648\u0627\u0643\u0628"]},earth:{ar:"\u0627\u0644\u0623\u0631\u0636",en:"Earth",r:6371,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 6,371 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 365.25 \u064A\u0648\u0645","\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062D\u0631\u0627\u0631\u0629: 15\xB0\u0645","72% \u0645\u0646 \u0633\u0637\u062D\u0647\u0627 \u0645\u064A\u0647"]},moon:{ar:"\u0627\u0644\u0642\u0645\u0631",en:"Moon",r:1737,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 1,737 \u0643\u0645","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0623\u0631\u0636 \u0643\u0644 27.3 \u064A\u0648\u0645","\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0646 \u0627\u0644\u0623\u0631\u0636: 384,400 \u0643\u0645","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u0629 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641\u0647)"]},mars:{ar:"\u0627\u0644\u0645\u0631\u064A\u062E",en:"Mars",r:3390,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 3,390 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 687 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A","\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062D\u0631\u0627\u0631\u0629: -63\xB0\u0645","\u0639\u0646\u062F\u0647 \u0642\u0645\u0631\u064A\u0646\u060C \u0648\u0623\u0639\u0644\u0649 \u0628\u0631\u0643\u0627\u0646: \u0623\u0648\u0644\u064A\u0645\u0628\u0648\u0633 (22 \u0643\u0645)"]},jupiter:{ar:"\u0627\u0644\u0645\u0634\u062A\u0631\u064A",en:"Jupiter",r:69911,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 69,911 \u0643\u0645 (11 \u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636)","\u0627\u0644\u0633\u0646\u0629: 11.86 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629","\u0623\u0643\u062A\u0631 \u0645\u0646 90 \u0642\u0645\u0631","\u0627\u0644\u0628\u0642\u0639\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0639\u0627\u0635\u0641\u0629 \u0639\u0645\u0631\u0647\u0627 \u0642\u0631\u0648\u0646"]},saturn:{ar:"\u0632\u062D\u0644",en:"Saturn",r:58232,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 58,232 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 29.4 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629","\u0623\u0643\u062A\u0631 \u0645\u0646 140 \u0642\u0645\u0631","\u0643\u062B\u0627\u0641\u062A\u0647 \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0645\u064A\u0647"]},uranus:{ar:"\u0623\u0648\u0631\u0627\u0646\u0648\u0633",en:"Uranus",r:25362,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 25,362 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 84 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629","\u0627\u0644\u062D\u0631\u0627\u0631\u0629: \u062D\u0648\u0627\u0644\u064A -224\xB0\u0645","\u0645\u062D\u0648\u0631\u0647 \u0645\u0627\u064A\u0644 98 \u062F\u0631\u062C\u0629 (\u0628\u064A\u0644\u0641 \u0639\u0644\u0649 \u062C\u0646\u0628\u0647)"]},neptune:{ar:"\u0646\u0628\u062A\u0648\u0646",en:"Neptune",r:24622,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 24,622 \u0643\u0645","\u0627\u0644\u0633\u0646\u0629: 164.8 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629","\u0631\u064A\u0627\u062D \u062A\u0635\u0644 \u0644\u062D\u0648\u0627\u0644\u064A 2,100 \u0643\u0645/\u0633\u0627\u0639\u0629","\u0623\u0628\u0639\u062F \u0643\u0648\u0643\u0628 \u0639\u0646 \u0627\u0644\u0634\u0645\u0633"]},iss:{ar:"\u0645\u062D\u0637\u0629 \u0627\u0644\u0641\u0636\u0627\u0621 \u0627\u0644\u062F\u0648\u0644\u064A\u0629",en:"ISS",r:.055,facts:["\u0627\u0644\u0637\u0648\u0644: \u062D\u0648\u0627\u0644\u064A 109 \u0645\u062A\u0631","\u0628\u062A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0623\u0631\u0636 \u0643\u0644 92 \u062F\u0642\u064A\u0642\u0629","\u0627\u0631\u062A\u0641\u0627\u0639\u0647\u0627: \u062D\u0648\u0627\u0644\u064A 408 \u0643\u0645\u060C \u0628\u0633\u0631\u0639\u0629 7.66 \u0643\u0645/\u062B","\u0645\u0623\u0647\u0648\u0644\u0629 \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0637\u0627\u0639 \u0645\u0646 \u0633\u0646\u0629 2000","(\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062A\u0643\u0628\u0651\u0631 \u0639\u0634\u0627\u0646 \u064A\u062A\u0634\u0627\u0641)"]},hubble:{ar:"\u062A\u0644\u0633\u0643\u0648\u0628 \u0647\u0627\u0628\u0644",en:"Hubble",r:.0066,facts:["\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 1990","\u0627\u0644\u0637\u0648\u0644: 13.2 \u0645\u062A\u0631","\u0627\u0631\u062A\u0641\u0627\u0639\u0647: \u062D\u0648\u0627\u0644\u064A 540 \u0643\u0645","(\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062A\u0643\u0628\u0651\u0631 \u0639\u0634\u0627\u0646 \u064A\u062A\u0634\u0627\u0641)"]},jwst:{ar:"\u062A\u0644\u0633\u0643\u0648\u0628 \u062C\u064A\u0645\u0633 \u0648\u064A\u0628",en:"James Webb",r:.0033,facts:["\u0627\u062A\u0637\u0644\u0642 \u062F\u064A\u0633\u0645\u0628\u0631 2021","\u0627\u0644\u0645\u0631\u0622\u0629: 6.5 \u0645\u062A\u0631","\u0645\u0648\u062C\u0648\u062F \u0639\u0646\u062F \u0646\u0642\u0637\u0629 L2 \u0628\u0639\u064A\u062F 1.5 \u0645\u0644\u064A\u0648\u0646 \u0643\u0645 \u0639\u0646 \u0627\u0644\u0623\u0631\u0636","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0648\u0627\u0644\u062D\u062C\u0645 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u064A\u0646)"]},cassini:{ar:"\u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0643\u0627\u0633\u064A\u0646\u064A",en:"Cassini",r:.0035,facts:["\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0632\u062D\u0644 \u0645\u0646 2004 \u0644\u062D\u062F 2017","\u063A\u0627\u0635 \u0641\u064A \u063A\u0644\u0627\u0641 \u0632\u062D\u0644 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0645\u0647\u0645\u062A\u0647","\u062D\u0645\u0644 \u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0647\u0648\u064A\u062C\u0646\u0632 \u0627\u0644\u0644\u064A \u0646\u0632\u0644 \u0639\u0644\u0649 \u062A\u064A\u062A\u0627\u0646"]},voyager:{ar:"\u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0641\u0648\u064A\u0627\u062C\u0631 2",en:"Voyager 2",r:.0018,facts:["\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 1977","\u0639\u062F\u0651\u0649 \u0639\u0644\u0649 \u0646\u0628\u062A\u0648\u0646 \u0633\u0646\u0629 1989","\u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u0627\u0644\u0644\u064A \u0632\u0627\u0631\u062A \u0623\u0648\u0631\u0627\u0646\u0648\u0633 \u0648\u0646\u0628\u062A\u0648\u0646"]},parker:{ar:"\u0645\u0633\u0628\u0627\u0631 \u0628\u0627\u0631\u0643\u0631 \u0627\u0644\u0634\u0645\u0633\u064A",en:"Parker Solar Probe",r:.0015,facts:["\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 2018","\u0623\u0642\u0631\u0628 \u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0634\u0645\u0633: \u062D\u0648\u0627\u0644\u064A 6.1 \u0645\u0644\u064A\u0648\u0646 \u0643\u0645","\u0623\u0633\u0631\u0639 \u062C\u0633\u0645 \u0635\u0646\u0639\u0647 \u0627\u0644\u0625\u0646\u0633\u0627\u0646 (\u062D\u0648\u0627\u0644\u064A 190 \u0643\u0645/\u062B)"]},bennu:{ar:"\u0627\u0644\u0643\u0648\u064A\u0643\u0628 \u0628\u064A\u0646\u0648",en:"Bennu (1999 RQ36)",r:.245,facts:["\u0627\u0644\u0642\u0637\u0631: \u062D\u0648\u0627\u0644\u064A 490 \u0645\u062A\u0631","\u0627\u0644\u0645\u0633\u0628\u0627\u0631 OSIRIS-REx \u062C\u0627\u0628 \u0645\u0646\u0647 \u0639\u064A\u0646\u0629 \u0648\u0633\u0644\u0651\u0645\u0647\u0627 \u0633\u0646\u0629 2023","\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0627\u062F\u0627\u0631 \u0648\u0627\u0644\u0645\u0633\u0628\u0627\u0631"]},shuttle:{ar:"\u0645\u0643\u0648\u0643 \u0627\u0644\u0641\u0636\u0627\u0621",en:"Space Shuttle",r:.019,facts:["\u0627\u0644\u0637\u0648\u0644: 37 \u0645\u062A\u0631","\u062A\u0642\u0627\u0639\u062F \u0633\u0646\u0629 2011 \u0628\u0639\u062F 135 \u0631\u062D\u0644\u0629","(\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062A\u0643\u0628\u0651\u0631 \u0639\u0634\u0627\u0646 \u064A\u062A\u0634\u0627\u0641)"]}},e0=[["\u0627\u0644\u0634\u0639\u0631\u0649 \u0627\u0644\u064A\u0645\u0627\u0646\u064A\u0629","Sirius",[6,45,9],[-16,42,58],"8.6 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0645\u0646\u0643\u0628 \u0627\u0644\u062C\u0648\u0632\u0627\u0621","Betelgeuse",[5,55,10],[7,24,26],"\u062D\u0648\u0627\u0644\u064A 550 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0631\u062C\u0644 \u0627\u0644\u062C\u0628\u0627\u0631","Rigel",[5,14,32],[-8,12,6],"\u062D\u0648\u0627\u0644\u064A 860 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0627\u0644\u0646\u0633\u0631 \u0627\u0644\u0648\u0627\u0642\u0639","Vega",[18,36,56],[38,47,1],"25 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0627\u0644\u0646\u062C\u0645 \u0627\u0644\u0642\u0637\u0628\u064A","Polaris",[2,31,49],[89,15,51],"\u062D\u0648\u0627\u0644\u064A 430 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0642\u0644\u0628 \u0627\u0644\u0639\u0642\u0631\u0628","Antares",[16,29,24],[-26,25,55],"\u062D\u0648\u0627\u0644\u064A 550 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0627\u0644\u0633\u0645\u0627\u0643 \u0627\u0644\u0631\u0627\u0645\u062D","Arcturus",[14,15,40],[19,10,57],"37 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"],["\u0633\u0647\u064A\u0644","Canopus",[6,23,57],[-52,41,45],"\u062D\u0648\u0627\u0644\u064A 310 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629"]];Ps.io={ar:"\u0622\u064A\u0648 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",en:"Io",r:1821,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 1,821 \u0643\u0645","\u0623\u0646\u0634\u0637 \u062C\u0633\u0645 \u0628\u0631\u0643\u0627\u0646\u064A \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629","\u0633\u0637\u062D\u0647 \u0643\u0628\u0631\u064A\u062A \u0623\u0635\u0641\u0631 \u0648\u0628\u0631\u0627\u0643\u064A\u0646 \u0628\u062A\u0642\u0630\u0641 \u062D\u0645\u0645","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0644 1.77 \u064A\u0648\u0645","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0645\u062F\u0627\u0631\u064A\u0629 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u0629)"]};Ps.europa={ar:"\u064A\u0648\u0631\u0648\u0628\u0627 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",en:"Europa",r:1561,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 1,561 \u0643\u0645","\u0633\u0637\u062D \u062A\u0644\u062C \u0645\u062A\u0634\u0642\u0642","\u062A\u062D\u062A \u0627\u0644\u062A\u0644\u062C \u0645\u062D\u064A\u0637 \u0645\u064A\u0647 \u0645\u0627\u0644\u062D\u0629","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0644 3.55 \u064A\u0648\u0645"]};Ps.ganymede={ar:"\u062C\u0627\u0646\u064A\u0645\u064A\u062F (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",en:"Ganymede",r:2634,facts:["\u0623\u0643\u0628\u0631 \u0642\u0645\u0631 \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629","\u0623\u0643\u0628\u0631 \u0645\u0646 \u0639\u0637\u0627\u0631\u062F","\u0639\u0646\u062F\u0647 \u0645\u062C\u0627\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A \u062E\u0627\u0635","(\u0627\u0644\u062E\u0627\u0645\u0629 \u0647\u0646\u0627 \u0645\u0648\u0644\u0651\u062F\u0629 \u0628\u0627\u0644\u0643\u0648\u062F\u060C \u0645\u0634 \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629)"]};Ps.callisto={ar:"\u0643\u0627\u0644\u064A\u0633\u062A\u0648 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",en:"Callisto",r:2410,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 2,410 \u0643\u0645","\u0645\u0646 \u0623\u0643\u062A\u0631 \u0627\u0644\u0623\u0633\u0637\u062D \u0641\u064A\u0647\u0627 \u0641\u0648\u0647\u0627\u062A","\u0642\u062F\u064A\u0645 \u062C\u062F\u0627 \u0648\u0628\u062F\u0648\u0646 \u0646\u0634\u0627\u0637 \u062C\u064A\u0648\u0644\u0648\u062C\u064A","(\u0627\u0644\u062E\u0627\u0645\u0629 \u0647\u0646\u0627 \u0645\u0648\u0644\u0651\u062F\u0629 \u0628\u0627\u0644\u0643\u0648\u062F\u060C \u0645\u0634 \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629)"]};Ps.titan={ar:"\u062A\u064A\u062A\u0627\u0646 (\u0642\u0645\u0631 \u0632\u062D\u0644)",en:"Titan",r:2575,facts:["\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631: 2,575 \u0643\u0645","\u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0648\u062D\u064A\u062F \u0628\u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u0643\u062B\u064A\u0641 (1.45 \u0636\u0639\u0641 \u0636\u063A\u0637 \u0627\u0644\u0623\u0631\u0636)","\u0641\u064A\u0647 \u0628\u062D\u064A\u0631\u0627\u062A \u0645\u064A\u062B\u0627\u0646 \u0648\u0625\u064A\u062B\u0627\u0646 \u0633\u0627\u064A\u0644\u0629","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0632\u062D\u0644 \u0643\u0644 15.9 \u064A\u0648\u0645"]};var Ia={mercury:{sid:1407.6,sol:4222.6,yr:87.97,tilt:.034,note:["\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0634\u0645\u0633\u064A \u0636\u0639\u0641 \u0627\u0644\u0633\u0646\u0629 \u062A\u0642\u0631\u064A\u0628\u0627: \u0627\u0644\u0634\u0645\u0633 \u0628\u062A\u0637\u0644\u0639 \u0645\u0631\u062A\u064A\u0646 \u0628\u0633 \u0643\u0644 \u0633\u0646\u062A\u064A\u0646\u060C \u0648\u0628\u062A\u0644\u0641 3 \u0644\u0641\u0627\u062A \u062D\u0648\u0627\u0644\u064A \u0646\u0641\u0633\u0647\u0627 \u0643\u0644 \u0644\u0641\u062A\u064A\u0646 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0634\u0645\u0633 (\u0631\u0646\u064A\u0646 3:2).","The solar day is twice the year: the Sun rises once every 2 Mercury years, because of a 3:2 spin-orbit resonance (3 spins per 2 orbits)."]},venus:{sid:5832.5,sol:2802,yr:224.7,tilt:177.4,retro:1,note:["\u0628\u062A\u0644\u0641 \u0639\u0643\u0633 \u0627\u0644\u0627\u062A\u062C\u0627\u0647 (\u0648\u0631\u0627)\u060C \u0641\u0627\u0644\u0634\u0645\u0633 \u0628\u062A\u0637\u0644\u0639 \u0645\u0646 \u0627\u0644\u063A\u0631\u0628. \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0646\u062C\u0645\u064A (243 \u064A\u0648\u0645) \u0623\u0637\u0648\u0644 \u0645\u0646 \u0627\u0644\u0633\u0646\u0629 (225 \u064A\u0648\u0645).","It spins backwards, so the Sun rises in the west. Its sidereal day (243 days) is longer than its year (225 days)."]},earth:{sid:23.9345,sol:24,yr:365.256,tilt:23.4,note:["\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0634\u0645\u0633\u064A 24 \u0633\u0627\u0639\u0629 \u0628\u0627\u0644\u0638\u0628\u0637 (\u0628\u0627\u0644\u062A\u0639\u0631\u064A\u0641). \u0627\u0644\u0644\u0641\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u062D\u0648\u0627\u0644\u064A \u0646\u0641\u0633\u0647\u0627 23 \u0633\u0627\u0639\u0629 \u064856 \u062F\u0642\u064A\u0642\u0629.","The solar day is 24 hours by definition. One real spin takes 23 h 56 min."]},moon:{sid:655.72,sol:708.73,yr:27.32,tilt:6.7,note:["\u0627\u0644\u0642\u0645\u0631 \u062F\u0627\u064A\u0645\u0627 \u0628\u064A\u062F\u0651\u064A \u0646\u0641\u0633 \u0627\u0644\u0648\u0634 \u0644\u0644\u0623\u0631\u0636 (\u062A\u0642\u064A\u064A\u062F \u0645\u062F\u0651\u064A). \u0627\u0644\u0646\u0647\u0627\u0631 \u0648\u0627\u0644\u0644\u064A\u0644 \u0647\u0646\u0627 \u0628\u064A\u0637\u0648\u0644\u0648\u0627 \u062D\u0648\u0627\u0644\u064A \u0623\u0633\u0628\u0648\u0639\u064A\u0646 \u0644\u0643\u0644 \u0648\u0627\u062D\u062F.","The Moon always shows the same face to Earth (tidal locking). Day and night each last about two weeks."]},mars:{sid:24.6229,sol:24.6597,yr:686.98,tilt:25.2,note:['\u0627\u0644\u064A\u0648\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u064A\u062E \u0627\u0633\u0645\u0647 "\u0633\u0648\u0644" (sol): 24 \u0633\u0627\u0639\u0629 \u064839 \u062F\u0642\u064A\u0642\u0629 \u064835 \u062B\u0627\u0646\u064A\u0629. \u0645\u0647\u0645\u0627\u062A \u0646\u0627\u0633\u0627 \u0628\u062A\u0634\u062A\u063A\u0644 \u0628\u062A\u0648\u0642\u064A\u062A \u0627\u0644\u0645\u0631\u064A\u062E \u0627\u0644\u0645\u062D\u0644\u064A.','A Martian day is called a "sol": 24 h 39 min 35 s. NASA rover teams work on local Mars time.']},jupiter:{sid:9.925,sol:9.9259,yr:4331,tilt:3.1,note:["\u0623\u0633\u0631\u0639 \u0643\u0648\u0643\u0628 \u0644\u0641\u0651\u0627. \u0648\u0628\u0645\u0627 \u0625\u0646\u0647 \u063A\u0627\u0632\u060C \u0627\u0644\u0645\u0646\u0627\u0637\u0642 \u0627\u0644\u0645\u062E\u062A\u0644\u0641\u0629 \u0628\u062A\u0644\u0641 \u0628\u0633\u0631\u0639\u0627\u062A \u0645\u062E\u062A\u0644\u0641\u0629 (\u0627\u0644\u0642\u064A\u0645\u0629 \u062F\u064A \u0644\u062E\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u0627\u0621).","The fastest-spinning planet. Being gas, different latitudes spin at different rates (this value is for the equatorial System III)."]},saturn:{sid:10.656,sol:10.656,yr:10747,tilt:26.7,note:["\u064A\u0648\u0645 \u0632\u062D\u0644 \u0628\u064A\u062A\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062C\u0627\u0644 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A \u0648\u0627\u0644\u0631\u0627\u062F\u064A\u0648 (\u0627\u0644\u0646\u0638\u0627\u0645 III) \u0644\u0623\u0646 \u0645\u0641\u064A\u0634 \u0633\u0637\u062D \u0635\u0644\u0628 \u0646\u0642\u064A\u0633 \u0639\u0644\u064A\u0647.","Saturn\u2019s day is measured from its radio/magnetic field (System III), since there is no solid surface to track."]},uranus:{sid:17.24,sol:17.24,yr:30589,tilt:97.8,retro:1,note:["\u0645\u062D\u0648\u0631\u0647 \u0645\u0627\u064A\u0644 98 \u062F\u0631\u062C\u0629 \u0641\u0628\u064A\u0644\u0641 \u0639\u0644\u0649 \u062C\u0646\u0628\u0647: \u0643\u0644 \u0642\u0637\u0628 \u0641\u064A\u0647 \u0646\u0647\u0627\u0631 \u062D\u0648\u0627\u0644\u064A 42 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629 \u0648\u0644\u064A\u0644 \u0628\u0646\u0641\u0633 \u0627\u0644\u0645\u062F\u0629.","Tilted 98 degrees, it spins on its side: each pole gets about 42 Earth years of daylight, then 42 of night."]},neptune:{sid:16.11,sol:16.11,yr:59800,tilt:28.3,note:["\u0627\u0644\u064A\u0648\u0645 \u0628\u064A\u062A\u0642\u0627\u0633 \u0645\u0646 \u0627\u0644\u0645\u062C\u0627\u0644 \u0627\u0644\u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A. \u0627\u0644\u0633\u0646\u0629 \u062D\u0648\u0627\u0644\u064A 164 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629\u060C \u064A\u0639\u0646\u064A \u0644\u0633\u0647 \u0645\u0627 \u0643\u0645\u0644\u062A\u0634 \u0633\u0646\u0629 \u0648\u0627\u062D\u062F\u0629 \u0645\u0646 \u0648\u0642\u062A \u0627\u0643\u062A\u0634\u0627\u0641\u0647 \u0633\u0646\u0629 1846 (\u0643\u0645\u0644\u062A 2011).","The day is measured from its magnetic field. Its year is about 164 Earth years, so it completed its first full orbit since discovery (1846) only in 2011."]},io:{sid:42.46,sol:42.46,yr:1.769,tilt:0,note:["\u0627\u0644\u064A\u0648\u0645 = \u0627\u0644\u0645\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A (1.77 \u064A\u0648\u0645) \u0644\u0623\u0646\u0647 \u062F\u0627\u064A\u0645\u0627 \u0645\u0648\u062C\u0651\u0647 \u0628\u0646\u0641\u0633 \u0627\u0644\u0648\u0634 \u0644\u0644\u0645\u0634\u062A\u0631\u064A\u060C \u0641\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0633\u0645\u0627 \u0648\u0645\u0628\u064A\u062A\u062D\u0631\u0643\u0634.","Its day equals its orbit around Jupiter (1.77 days), because it is tidally locked, so Jupiter hangs fixed in the sky."]},europa:{sid:85.23,sol:85.23,yr:3.551,tilt:.1,note:["\u0627\u0644\u064A\u0648\u0645 = \u0627\u0644\u0645\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A (3.55 \u064A\u0648\u0645)\u060C \u0648\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0633\u0645\u0627.","Its day equals its orbit around Jupiter (3.55 days); Jupiter hangs fixed in the sky."]},ganymede:{sid:171.7,sol:171.7,yr:7.155,tilt:.2,note:["\u0627\u0644\u064A\u0648\u0645 = \u0627\u0644\u0645\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A (7.15 \u064A\u0648\u0645)\u060C \u0648\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0633\u0645\u0627.","Its day equals its orbit around Jupiter (7.15 days); Jupiter hangs fixed in the sky."]},callisto:{sid:400.5,sol:400.5,yr:16.689,tilt:.3,note:["\u0627\u0644\u064A\u0648\u0645 = \u0627\u0644\u0645\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A (16.7 \u064A\u0648\u0645)\u060C \u0648\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0633\u0645\u0627.","Its day equals its orbit around Jupiter (16.7 days); Jupiter hangs fixed in the sky."]},titan:{sid:382.7,sol:382.7,yr:15.945,tilt:.3,note:["\u0627\u0644\u064A\u0648\u0645 = \u0627\u0644\u0645\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0632\u062D\u0644 (15.95 \u064A\u0648\u0645)\u060C \u0648\u0632\u062D\u0644 \u062B\u0627\u0628\u062A \u0641\u064A \u0627\u0644\u0633\u0645\u0627. \u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0644\u0649 \u062A\u064A\u062A\u0627\u0646 \u0647\u064A \u0633\u0646\u0629 \u0632\u062D\u0644 (29.5 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629).","Its day equals its orbit around Saturn (15.95 days), and Saturn hangs fixed in the sky. Titan\u2019s true year is Saturn\u2019s year (29.5 Earth years)."]}},t0={moon:365.256,io:4332.59,europa:4332.59,ganymede:4332.59,callisto:4332.59,titan:10759.22};function er(i,e){let t=e?{d:"d",h:"h",m:"min",s:"s"}:{d:"\u064A\u0648\u0645",h:"\u0633\u0627\u0639\u0629",m:"\u062F\u0642\u064A\u0642\u0629",s:"\u062B\u0627\u0646\u064A\u0629"};if(i>=48){let a=i/24;return(a>=100?a.toFixed(0):a.toFixed(2).replace(/\.?0+$/,""))+" "+t.d+" ("+Math.round(i).toLocaleString("en")+" "+t.h+")"}let n=Math.floor(i),s=Math.floor((i-n)*60),r=Math.round(((i-n)*60-s)*60);return n+" "+t.h+" "+s+" "+t.m+(n<20?" "+r+" "+t.s:"")}function wu(i){let e=Ia[i];return e?Math.min(600,e.sol*15):540}var Au=Math.imul;function at(i,e,t){let n=Au(i|0,374761393)+Au(e|0,668265263)+Au(t|0,1442695041)|0;return n=Au(n^n>>>13,1274126177),n^=n>>>16,(n>>>0)/4294967296}function n0(i,e,t){let n=Math.floor(i),s=Math.floor(e),r=i-n,a=e-s,o=r*r*(3-2*r),c=a*a*(3-2*a),l=at(n,s,t),u=at(n+1,s,t),d=at(n,s+1,t),h=at(n+1,s+1,t);return l+(u-l)*o+(d-l)*c+(l-u-d+h)*o*c}function yt(i,e,t,n){let s=.5,r=1,a=0,o=0;for(let c=0;c<t;c++)a+=s*n0(i*r,e*r,n+c*17),o+=s,s*=.5,r*=2.03;return a/o}function Cu(i,e,t,n){let s=.5,r=1,a=0,o=0;for(let c=0;c<t;c++){let l=1-Math.abs(2*n0(i*r,e*r,n+c*31)-1);a+=s*l*l,o+=s,s*=.5,r*=2.1}return a/o}function Ru(i,e,t){let n=0;for(let[s,r,a,o]of t){let c=Math.floor(i/s),l=Math.floor(e/s);for(let u=-1;u<=1;u++)for(let d=-1;d<=1;d++){let h=c+d,f=l+u;if(at(h,f,o)>r)continue;let g=(h+.2+.6*at(h,f,o+1))*s,y=(f+.2+.6*at(h,f,o+2))*s,p=s*(.16+.2*at(h,f,o+3)),m=i-g,x=e-y,E=Math.sqrt(m*m+x*x)/p;if(E>1.5)continue;let v=a*p;E<1&&(n-=(1-E*E)*v),n+=v*.4*Math.exp(-((E-1)*(E-1))/.035)}}return n}var dn=(i,e,t)=>{let n=Math.max(0,Math.min(1,(t-i)/(e-i)));return n*n*(3-2*n)},tf=(i,e,t)=>i+(e-i)*t,ri=(i,e,t)=>[tf(i[0],e[0],t),tf(i[1],e[1],t),tf(i[2],e[2],t)],ts={moon:{ar:"\u0627\u0644\u0642\u0645\u0631",R:1737,g:1.62,au:1,press:"0 (\u0641\u0631\u0627\u063A \u062A\u0642\u0631\u064A\u0628\u0627)",temp:"\u0645\u0646 +120 \u0625\u0644\u0649 -170\xB0\u0645",wind:"\u0645\u0641\u064A\u0634",air:0,facts:"\u0645\u0641\u064A\u0634 \u0647\u0648\u0627\u0621: \u0627\u0644\u0633\u0645\u0627 \u0633\u0648\u062F\u0627 \u062D\u062A\u0649 \u0628\u0627\u0644\u0646\u0647\u0627\u0631\u060C \u0648\u0645\u0641\u064A\u0634 \u0635\u0648\u062A \u0628\u0631\u0647 \u0627\u0644\u0628\u062F\u0644\u0629."},mars:{ar:"\u0627\u0644\u0645\u0631\u064A\u062E",R:3390,g:3.71,au:1.524,press:"0.6 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644 (0.6% \u0645\u0646 \u0627\u0644\u0623\u0631\u0636)",temp:"\u062D\u0648\u0627\u0644\u064A -60\xB0\u0645",wind:"\u0639\u0648\u0627\u0635\u0641 \u062A\u0631\u0627\u0628\u060C \u0631\u064A\u0627\u062D \u062E\u0641\u064A\u0641\u0629 \u0627\u0644\u0625\u062D\u0633\u0627\u0633",air:1,facts:"\u0647\u0648\u0627 \u0631\u0641\u064A\u0639 \u062C\u062F\u0627: \u0627\u0644\u0633\u0645\u0627 \u0644\u0648\u0646\u0647\u0627 \u0643\u0631\u0627\u0645\u064A\u0644\u060C \u0648\u0627\u0644\u063A\u0631\u0648\u0628 \u0623\u0632\u0631\u0642. \u0627\u0644\u0635\u0648\u062A \u0648\u0627\u0637\u064A \u0648\u0645\u0643\u062A\u0648\u0645."},venus:{ar:"\u0627\u0644\u0632\u0647\u0631\u0629",R:6052,g:8.87,au:.723,press:"9.2 \u0645\u064A\u062C\u0627 \u0628\u0627\u0633\u0643\u0627\u0644 (92 \u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636)",temp:"465\xB0\u0645",wind:"\u0628\u0637\u064A\u0626\u0629 (\u062D\u0648\u0627\u0644\u064A 1 \u0645/\u062B) \u0644\u0643\u0646 \u0627\u0644\u0647\u0648\u0627 \u062A\u0642\u064A\u0644 \u062C\u062F\u0627",air:1,facts:"\u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u062A\u0642\u064A\u0644: \u0636\u063A\u0637 \u0632\u064A \u0639\u0645\u0642 900 \u0645\u062A\u0631 \u062A\u062D\u062A \u0627\u0644\u0628\u062D\u0631\u060C \u0648\u0627\u0644\u0633\u0645\u0627 \u0628\u0631\u062A\u0642\u0627\u0644\u064A\u0629 \u0636\u0628\u0627\u0628\u064A\u0629."},titan:{ar:"\u062A\u064A\u062A\u0627\u0646 (\u0642\u0645\u0631 \u0632\u062D\u0644)",R:2575,g:1.35,au:9.54,press:"146.7 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644 (1.45 \u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636)",temp:"-179\xB0\u0645",wind:"\u0636\u0639\u064A\u0641\u0629\u060C \u0647\u0648\u0627 \u0643\u062B\u064A\u0641",air:1,facts:"\u0647\u0648\u0627 \u0643\u062B\u064A\u0641 \u0648\u0628\u0631\u062F \u0634\u062F\u064A\u062F. \u0627\u0644\u0634\u0645\u0633 \u0628\u0627\u0647\u062A\u0629 \u062C\u062F\u0627 \u0628\u0633\u0628\u0628 \u0627\u0644\u0636\u0628\u0627\u0628 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A\u060C \u0648\u0641\u064A\u0647 \u0643\u062B\u0628\u0627\u0646 \u0648\u0645\u0648\u0627\u062F \u0639\u0636\u0648\u064A\u0629."},earth:{ar:"\u0627\u0644\u0623\u0631\u0636",R:6371,g:9.81,au:1,press:"101.3 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644",temp:"\u062D\u0648\u0627\u0644\u064A 15\xB0\u0645",wind:"\u0646\u0633\u064A\u0645",air:1,facts:"\u0633\u0645\u0627 \u0632\u0631\u0642\u0627\u060C \u0647\u0648\u0627\u060C \u0648\u0635\u0648\u062A \u0631\u064A\u0627\u062D \u0639\u0627\u062F\u064A."},mercury:{ar:"\u0639\u0637\u0627\u0631\u062F",R:2440,g:3.7,au:.387,press:"\u062A\u0642\u0631\u064A\u0628\u0627 \u0635\u0641\u0631",temp:"\u0645\u0646 +430 \u0625\u0644\u0649 -180\xB0\u0645",wind:"\u0645\u0641\u064A\u0634",air:0,facts:"\u0645\u0641\u064A\u0634 \u0647\u0648\u0627\u0621 \u062A\u0642\u0631\u064A\u0628\u0627\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0623\u0643\u0628\u0631 2.6 \u0645\u0631\u0629 \u0645\u0646 \u0634\u0643\u0644\u0647\u0627 \u0639\u0646\u062F\u0646\u0627."},europa:{ar:"\u064A\u0648\u0631\u0648\u0628\u0627 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",R:1561,g:1.31,au:5.2,press:"\u062A\u0642\u0631\u064A\u0628\u0627 \u0635\u0641\u0631",temp:"-160\xB0\u0645",wind:"\u0645\u0641\u064A\u0634",air:0,facts:"\u0633\u0637\u062D \u062A\u0644\u062C \u0645\u062A\u0634\u0642\u0642\u060C \u0648\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0639\u0645\u0644\u0627\u0642 \u0641\u064A \u0627\u0644\u0633\u0645\u0627."},io:{ar:"\u0622\u064A\u0648 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)",R:1821,g:1.8,au:5.2,press:"\u062A\u0642\u0631\u064A\u0628\u0627 \u0635\u0641\u0631",temp:"-130\xB0\u0645 (\u0648\u0628\u0631\u0627\u0643\u064A\u0646 \u0646\u0634\u0637\u0629)",wind:"\u0645\u0641\u064A\u0634",air:0,facts:"\u0623\u0646\u0634\u0637 \u062C\u0633\u0645 \u0628\u0631\u0643\u0627\u0646\u064A \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629\u060C \u0633\u0637\u062D\u0647 \u0643\u0628\u0631\u064A\u062A \u0623\u0635\u0641\u0631."},jupiter:{ar:"\u0627\u0644\u0645\u0634\u062A\u0631\u064A (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)",R:71492,g:24.79,au:5.2,press:"1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628 (\u0632\u064A \u0636\u063A\u0637 \u0627\u0644\u0623\u0631\u0636)",temp:"\u062D\u0648\u0627\u0644\u064A -108\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",wind:"\u0646\u0637\u0627\u0642\u0627\u062A \u0631\u064A\u0627\u062D \u062A\u0639\u062F\u064A 100 \u0645/\u062B \u0648\u0639\u0648\u0627\u0635\u0641 \u0636\u062E\u0645\u0629",air:1,gas:1,facts:"\u0645\u0641\u064A\u0634 \u0633\u0637\u062D \u0635\u0644\u0628: \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0648\u0643\u0628 \u063A\u0627\u0632. \u0623\u0646\u062A \u0628\u062A\u062D\u0644\u0651\u0642 \u0641\u0648\u0642 \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628 (\u0623\u0645\u0648\u0646\u064A\u0627) \u0641\u064A \u0646\u0637\u0627\u0642\u0627\u062A \u0641\u0627\u062A\u062D\u0629 \u0648\u063A\u0627\u0645\u0642\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0623\u0635\u063A\u0631 27 \u0645\u0631\u0629 \u0645\u0646 \u0634\u0643\u0644\u0647\u0627 \u0639\u0646\u062F\u0646\u0627."},saturn:{ar:"\u0632\u062D\u0644 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)",R:60268,g:10.44,au:9.54,press:"1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",temp:"\u062D\u0648\u0627\u0644\u064A -139\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",wind:"\u0631\u064A\u0627\u062D \u0644\u062D\u062F 450 \u0645/\u062B \u0639\u0646\u062F \u062E\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u0627\u0621",air:1,gas:1,facts:"\u0643\u0648\u0643\u0628 \u063A\u0627\u0632 \u0628\u0644\u0627 \u0633\u0637\u062D \u0635\u0644\u0628. \u0627\u0644\u0633\u062D\u0628 \u0635\u0641\u0631\u0627 \u0628\u0627\u0647\u062A\u0629 \u062A\u062D\u062A \u0636\u0628\u0627\u0628 \u0631\u0642\u064A\u0642\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0628\u0639\u064A\u062F\u0629 \u0648\u0635\u063A\u064A\u0631\u0629 \u062C\u062F\u0627."},uranus:{ar:"\u0623\u0648\u0631\u0627\u0646\u0648\u0633 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)",R:25559,g:8.69,au:19.2,press:"1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",temp:"\u062D\u0648\u0627\u0644\u064A -195\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",wind:"\u0631\u064A\u0627\u062D \u0644\u062D\u062F 250 \u0645/\u062B",air:1,gas:1,facts:"\u0639\u0645\u0644\u0627\u0642 \u062C\u0644\u064A\u062F\u064A: \u063A\u0644\u0627\u0641 \u0645\u0646 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u062C\u064A\u0646 \u0648\u0627\u0644\u0647\u064A\u0644\u064A\u0648\u0645 \u0648\u0627\u0644\u0645\u064A\u062B\u0627\u0646 \u0628\u064A\u062F\u0651\u064A \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0632\u0631\u0642 \u0627\u0644\u0645\u062E\u0636\u0631. \u0645\u0627 \u0641\u064A\u0634 \u0633\u0637\u062D \u062A\u0642\u0641 \u0639\u0644\u064A\u0647."},neptune:{ar:"\u0646\u0628\u062A\u0648\u0646 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)",R:24764,g:11.15,au:30.1,press:"1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",temp:"\u062D\u0648\u0627\u0644\u064A -201\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628",wind:"\u0623\u0633\u0631\u0639 \u0631\u064A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629: \u0644\u062D\u062F 580 \u0645/\u062B",air:1,gas:1,facts:"\u0639\u0645\u0644\u0627\u0642 \u062C\u0644\u064A\u062F\u064A \u0623\u0632\u0631\u0642 \u0639\u0645\u064A\u0642 \u0648\u0633\u062D\u0628 \u0645\u064A\u062B\u0627\u0646 \u0628\u064A\u0636\u0627 \u0631\u0641\u064A\u0639\u0629. \u0627\u0644\u0634\u0645\u0633 \u0647\u0646\u0627 \u0646\u0642\u0637\u0629 \u0645\u0636\u064A\u0626\u0629 \u0635\u063A\u064A\u0631\u0629."}},Pa={moon:{base:[.5,.49,.47],alt:[.3,.3,.3],hi:[.62,.61,.59],fog:null,hemi:[.1,.1,.11],hemiI:.6,sunI:3.6,sunC:16775406,fogD:0},mercury:{base:[.44,.4,.37],alt:[.28,.26,.25],hi:[.58,.53,.48],fog:null,hemi:[.09,.09,.09],hemiI:.6,sunI:4.2,sunC:16774372,fogD:0},mars:{base:[.62,.34,.2],alt:[.26,.19,.15],hi:[.78,.55,.36],fog:[.8,.58,.42],hemi:[.86,.64,.5],hemiI:1.15,sunI:2.4,sunC:16770764,fogD:22e-5},venus:{base:[.36,.27,.17],alt:[.2,.15,.11],hi:[.5,.38,.24],fog:[.78,.5,.22],hemi:[.95,.62,.3],hemiI:1.5,sunI:1.2,sunC:16763024,fogD:85e-5},titan:{base:[.33,.22,.12],alt:[.1,.07,.05],hi:[.5,.36,.2],fog:[.62,.38,.12],hemi:[.8,.5,.2],hemiI:1.05,sunI:.5,sunC:16760944,fogD:55e-5},earth:{base:[.17,.22,.09],alt:[.36,.31,.19],hi:[.46,.43,.38],fog:[.66,.75,.88],hemi:[.62,.72,.92],hemiI:.62,sunI:2.6,sunC:16774368,fogD:6e-5},europa:{base:[.8,.77,.72],alt:[.55,.36,.28],hi:[.92,.9,.88],fog:null,hemi:[.03,.03,.04],hemiI:.45,sunI:2.6,sunC:16774888,fogD:0},io:{base:[.78,.68,.26],alt:[.12,.1,.09],hi:[.9,.85,.55],fog:null,hemi:[.04,.03,.02],hemiI:.45,sunI:2.6,sunC:16773840,fogD:0},jupiter:{base:[.8,.66,.5],alt:[.52,.3,.18],hi:[.95,.92,.85],fog:[.7,.58,.45],hemi:[.8,.68,.55],hemiI:1,sunI:.9,sunC:16771792,fogD:11e-5},saturn:{base:[.84,.74,.5],alt:[.66,.55,.36],hi:[.93,.88,.72],fog:[.74,.66,.48],hemi:[.8,.72,.55],hemiI:.9,sunI:.5,sunC:16773328,fogD:11e-5},uranus:{base:[.55,.82,.86],alt:[.42,.7,.78],hi:[.8,.95,.96],fog:[.5,.78,.84],hemi:[.55,.78,.85],hemiI:.9,sunI:.3,sunC:15269887,fogD:11e-5},neptune:{base:[.2,.34,.8],alt:[.12,.22,.62],hi:[.75,.85,.98],fog:[.18,.32,.72],hemi:[.3,.45,.85],hemiI:.85,sunI:.18,sunC:14740735,fogD:11e-5}},nf={moon:{A:0},mercury:{A:0},europa:{A:0},io:{A:0},mars:{A:.97,zen:[.42,.3,.22],hor:[.82,.62,.46],glow:[.72,.75,.8],dusk:[.3,.45,.75],twi:[.85,.45,.25],gp:60,sunVis:1},venus:{A:1,zen:[.55,.36,.14],hor:[.85,.58,.25],glow:[.95,.75,.42],dusk:[.85,.55,.2],twi:[.85,.5,.2],gp:6,sunVis:0},titan:{A:1,zen:[.4,.24,.07],hor:[.6,.38,.14],glow:[.75,.52,.22],dusk:[.6,.35,.1],twi:[.6,.35,.12],gp:5,sunVis:0},earth:{A:1,zen:[.1,.28,.65],hor:[.55,.72,.92],glow:[1,.95,.85],dusk:[1,.6,.35],twi:[1,.5,.25],gp:80,sunVis:1},jupiter:{A:1,zen:[.12,.14,.22],hor:[.7,.58,.45],glow:[1,.9,.75],dusk:[.8,.5,.3],twi:[.8,.45,.25],gp:200,sunVis:1},saturn:{A:1,zen:[.16,.15,.18],hor:[.75,.67,.5],glow:[1,.92,.75],dusk:[.8,.55,.3],twi:[.8,.5,.3],gp:300,sunVis:1},uranus:{A:1,zen:[.08,.22,.3],hor:[.5,.78,.84],glow:[.85,1,1],dusk:[.4,.7,.8],twi:[.4,.7,.8],gp:300,sunVis:1},neptune:{A:1,zen:[.03,.06,.22],hor:[.18,.32,.72],glow:[.8,.9,1],dusk:[.3,.45,.9],twi:[.3,.45,.9],gp:300,sunVis:1}};function pS(i){switch(i){case"moon":return(e,t)=>(yt(e/900,t/900,5,1)-.5)*70+yt(e/55,t/55,4,2)*2.5+Ru(e,t,[[2600,.55,.2,11],[600,.6,.17,12],[130,.65,.15,13],[28,.7,.12,14],[6,.7,.1,15]]);case"mercury":return(e,t)=>(yt(e/1100,t/1100,5,3)-.5)*90+yt(e/45,t/45,4,4)*2.5+Ru(e,t,[[3e3,.6,.2,21],[700,.65,.17,22],[150,.7,.15,23],[30,.7,.12,24],[6,.7,.1,25]]);case"mars":return(e,t)=>{let n=dn(.48,.62,yt(e/900,t/900,3,31)),s=Math.pow(Math.sin((e*.62+t*.28)/14+yt(e/110,t/110,3,32)*7)*.5+.5,1.6)*3.6*n;return(yt(e/1600,t/1600,5,30)-.5)*130+s+yt(e/70,t/70,4,33)*2.2+Ru(e,t,[[3400,.3,.17,34],[420,.35,.12,35],[70,.4,.1,36]])};case"venus":return(e,t)=>(Cu(e/650,t/650,4,41)-.35)*40+(yt(e/2800,t/2800,4,42)-.5)*90+yt(e/25,t/25,3,43)*.9;case"titan":return(e,t)=>{let n=dn(.42,.58,yt(e/1400,t/1400,3,51)),s=(e*.92-t*.38)/70+yt(e/420,t/420,3,52)*6;return Math.pow(Math.abs(Math.sin(s)),.8)*7*n+(yt(e/1500,t/1500,4,53)-.5)*50+yt(e/6,t/6,2,54)*.35};case"earth":return(e,t)=>(yt(e/2200,t/2200,5,61)-.4)*190+(yt(e/260,t/260,4,62)-.5)*14+yt(e/30,t/30,3,63)*1.1;case"jupiter":case"saturn":case"uranus":case"neptune":return(e,t)=>(yt(e/260,t/260,4,91)-.5)*38+(yt(e/2400,t/2400,3,92)-.5)*220+yt(e/40,t/40,3,93)*3;case"europa":return(e,t)=>(yt(e/2800,t/2800,4,71)-.5)*30+Cu(e/260,t/260,3,72)*7+Cu(e/40,t/40,2,73)*1.2;case"io":return(e,t)=>(yt(e/2600,t/2600,5,81)-.45)*320*dn(.35,.7,yt(e/5e3,t/5e3,2,82))+yt(e/70,t/70,4,83)*3+Ru(e,t,[[1500,.3,.1,84],[260,.4,.1,85]])}}function mS(i){let e=Pa[i];return(t,n,s,r)=>{if(i==="earth"&&window.__earthTint){let h=dn(.38,.72,yt(t/700,n/700,3,7)),g=.78+.4*yt(t/23,n/23,3,41),y=dn(.25,.7,r),p=[.82+.3*h,.98+.04*h-.1*h,.7-.05*h],m=[.8,.78,.74],x=Math.min(1,y*.9+dn(60,170,s)*.8);return[(p[0]*(1-x)+m[0]*x)*g,(p[1]*(1-x)+m[1]*x)*g,(p[2]*(1-x)+m[2]*x)*g]}if(ts[i].gas){let h=yt(t/3e3,n/3e3,3,95)*3.2+yt(t/500,n/500,3,96)*.9,f=Math.sin(n/(i==="jupiter"?1700:i==="saturn"?2600:5200)+h)*.5+.5,g=yt(t/90,n/900,3,97),y=ri(e.base,e.alt,dn(.35,.7,f));y=ri(y,e.hi,dn(.58,.85,g)*.55*(i==="uranus"?.5:1));let p=dn(.78,.84,yt(t/2500,n/1400,2,98));(i==="jupiter"||i==="neptune")&&(y=ri(y,e.hi,p*.5));let m=.9+.2*yt(t/12,n/12,2,99);return[y[0]*m,y[1]*m,y[2]*m]}let a=yt(t/700,n/700,3,7),o=yt(t/45,n/45,3,8),c=yt(t/4,n/4,2,9),l=ri(e.base,e.alt,dn(.35,.7,a)*.85);if(l=ri(l,e.hi,dn(.55,.85,o)*.35),i==="mars"){let h=dn(.48,.62,yt(t/900,n/900,3,31));l=ri(l,[.72,.5,.32],h*.55)}if(i==="earth"){let h=dn(60,170,s),f=dn(.38,.72,a),g=dn(.45,.75,yt(t/18,n/18,3,41));l=ri([.2,.25,.1],[.4,.35,.2],f*.9+g*.35);let y=dn(.62,.8,yt(t/9,n/9,3,43));l=ri(l,[.33,.25,.17],y*.55),l=ri(l,[.15,.2,.08],dn(.55,.8,yt(t/120,n/120,3,47))*(1-f)*.6),l=ri(l,e.hi,h)}if(i==="europa"){let h=Cu(t/40,n/40,2,73);l=ri(l,e.alt,dn(.55,.9,h)*.7)}i==="io"&&(l=ri(l,e.alt,dn(.62,.75,a)),o>.7&&(l=ri(l,[.85,.45,.18],.6)));let u=.82+.36*c;l=[l[0]*u,l[1]*u,l[2]*u];let d=dn(.25,.7,r);return ri(l,[l[0]*.55,l[1]*.55,l[2]*.55],d*.6)}}function gS(){let e=document.createElement("canvas");e.width=e.height=256;let t=e.getContext("2d"),n=t.createImageData(256,256),s=(a,o,c,l)=>{let u=Math.floor(a),d=Math.floor(o),h=a-u,f=o-d,g=h*h*(3-2*h),y=f*f*(3-2*f),p=w=>(w%c+c)%c,m=at(p(u),p(d),l),x=at(p(u+1),p(d),l),E=at(p(u),p(d+1),l),v=at(p(u+1),p(d+1),l);return m+(x-m)*g+(E-m)*y+(m-x-E+v)*g*y};for(let a=0;a<256;a++)for(let o=0;o<256;o++){let c=0,l=.5,u=16,d=0;for(let g=0;g<5;g++)c+=l*s(o/256*u,a/256*u,u,g*5+3),d+=l,l*=.55,u*=2;c/=d;let h=Math.max(0,Math.min(255,(.6+(c-.5)*1.25)*255)),f=(a*256+o)*4;n.data[f]=n.data[f+1]=n.data[f+2]=h,n.data[f+3]=255}t.putImageData(n,0,0);let r=new fi(e);return r.wrapS=r.wrapT=Fn,r.colorSpace=Fi,r.anisotropy=8,r}function i0(i){let{renderer:e,camera:t,isMobile:n,onExit:s,getTex:r}=i,a=new ms,o={active:!1,scene:a},c,l,u,d,h=[],f,g,y,p,m,x=new P,E=0,v=0,w=0,T=!0,_=0,M=.7,I=1.2,R=0,D,F=null,H=null,L=null,G=null,K={value:6e6},j={value:new P},ce=n?96:128,Q=[.5,2,8,32,128,512,2048],te=n?6:7,fe=1.7;function Ne(C){let U=Q[C],k=ce*U,z=new Ms(k,k,ce,ce);z.rotateX(-Math.PI/2);let Z=(ce+1)*(ce+1);z.setAttribute("color",new Nt(new Float32Array(Z*3),3));let W=z.attributes.uv,J=new Wt({vertexColors:!0,roughness:1,metalness:0,map:H,bumpMap:H,bumpScale:C<2?2.5:.6,polygonOffset:C>0,polygonOffsetFactor:C*1.5,polygonOffsetUnits:C*3,fog:!0});J.onBeforeCompile=ee=>{ee.uniforms.uCam=j,ee.uniforms.uR=K,ee.vertexShader=ee.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCam;uniform float uR;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec2 q=position.xz-uCam.xz;transformed.y-=dot(q,q)/(2.0*uR);}`)};let X=new tt(z,J);return X.frustumCulled=!1,X.receiveShadow=C<3&&!n,X.castShadow=C<2&&!n,X.userData={l:C,s:U,cx:1e9,cz:1e9,H:new Float32Array(Z)},a.add(X),X}function Ve(C,U,k){let{l:z,s:Z,H:W}=C.userData,J=ce*Z,X=Z*8,ee=Math.round(U/X)*X,ae=Math.round(k/X)*X;if(ee===C.userData.cx&&ae===C.userData.cz)return!1;C.userData.cx=ee,C.userData.cz=ae;let de=C.geometry.attributes.position,me=C.geometry.attributes.color,pe=C.geometry.attributes.uv,Qe=C.geometry.attributes.normal,ke=ce+1,pt=ee-J/2,it=ae-J/2;for(let _t=0;_t<ke;_t++)for(let dt=0;dt<ke;dt++){let tn=pt+dt*Z,Nn=it+_t*Z;W[_t*ke+dt]=u(tn,Nn)}let Rt=te>z+1?Q[z+1]*ce*0:0;for(let _t=0;_t<ke;_t++)for(let dt=0;dt<ke;dt++){let tn=_t*ke+dt,Nn=pt+dt*Z,cn=it+_t*Z,Qn=W[tn],Fs=W[_t*ke+Math.max(dt-1,0)],Un=W[_t*ke+Math.min(dt+1,ce)],yi=W[Math.max(_t-1,0)*ke+dt],Ii=W[Math.min(_t+1,ce)*ke+dt],ur=Fs-Un,Va=yi-Ii,Ga=2*Z,Br=1/Math.hypot(ur,Ga,Va);Qe.setXYZ(tn,ur*Br,Ga*Br,Va*Br);let eh=1-Ga*Br,Wa=d(Nn,cn,Qn,eh*1.8);me.setXYZ(tn,Wa[0],Wa[1],Wa[2]);let Sl=Qn-[0,.04,.35,1.2,3,8,20][z];if(z<te-1){let kr=Math.max(Math.abs(dt-ce/2),Math.abs(_t-ce/2))/(ce/2);kr>.86&&(Sl-=(kr-.86)/.14*Q[z+1]*3)}de.setXYZ(tn,Nn,Sl,cn),pe.setXY(tn,Nn/(7*Math.max(1,Z/2)),cn/(7*Math.max(1,Z/2)))}return de.needsUpdate=me.needsUpdate=pe.needsUpdate=Qe.needsUpdate=!0,C.geometry.computeBoundingSphere(),!0}function re(){let C=new Ys(1,2),U=C.attributes.position;for(let W=0;W<U.count;W++){let J=U.getX(W),X=U.getY(W),ee=U.getZ(W),ae=.8+.4*at(Math.round(J*50),Math.round(X*50)+Math.round(ee*37),9);U.setXYZ(W,J*ae,X*ae*.7,ee*ae)}C.computeVertexNormals();let k=Pa[l],z=new Wt({color:new _e(k.base[0]*.85,k.base[1]*.8,k.base[2]*.78),roughness:1,map:H,bumpMap:H,bumpScale:2}),Z=n?900:2200;f=new ni(C,z,Z),f.castShadow=!n,f.receiveShadow=!n,f.frustumCulled=!1,f.userData={cx:1e9,cz:1e9,cnt:Z},a.add(f)}let Ee=null;function Be(){if(l!=="earth")return;let C=new Ys(1,1),U=C.attributes.position;for(let ee=0;ee<U.count;ee++){let ae=U.getX(ee),de=U.getY(ee),me=U.getZ(ee),pe=.85+.3*at(Math.round(ae*40),Math.round(de*40)+Math.round(me*29),77);U.setXYZ(ee,ae*pe,de*pe*1.15,me*pe)}C.computeVertexNormals();let k=new bi(.12,.2,1,6);k.translate(0,.5,0);let z=new Wt({color:new _e(.15,.23,.08),roughness:1,map:H,bumpMap:H,bumpScale:1.5}),Z=new Wt({color:new _e(.22,.15,.09),roughness:1}),W=n?220:520,J=new ni(C,z,W),X=new ni(k,Z,W);for(let ee of[J,X])ee.frustumCulled=!1,ee.castShadow=!n,ee.receiveShadow=!n,a.add(ee);Ee={a:J,b:X,n:W,cx:1e9,cz:1e9}}function je(C,U){if(!Ee)return;let k=Ee,z=16,Z=Math.round(C/32)*32,W=Math.round(U/32)*32;if(Z===k.cx&&W===k.cz)return;k.cx=Z,k.cz=W;let J=new Je,X=new jt,ee=new P,ae=new P,de=new un,me=0,pe=Math.floor((n?110:200)/z);for(let Qe=-pe;Qe<=pe&&me<k.n;Qe++)for(let ke=-pe;ke<=pe&&me<k.n;ke++){let pt=Math.round(Z/z)+ke,it=Math.round(W/z)+Qe,Rt=yt(pt/9,it/9,2,91),_t=.08+.55*dn(.5,.7,Rt);if(at(pt,it,600)>_t)continue;let dt=(pt+at(pt,it,610))*z,tn=(it+at(pt,it,620))*z;if(Math.hypot(dt-C,tn-U)<9)continue;let Nn=u(dt,tn);if(Nn>115)continue;let cn=3+at(pt,it,630)*4.5,Qn=cn*.9;de.set(0,at(pt,it,640)*6.28,0),X.setFromEuler(de),ae.set(dt,Nn,tn),ee.set(.5+cn*.04,Qn,.5+cn*.04),J.compose(ae,X,ee),k.b.setMatrixAt(me,J),ae.set(dt,Nn+Qn*.95,tn),ee.set(cn*.6,cn*.7,cn*.6),J.compose(ae,X,ee),k.a.setMatrixAt(me,J),me++}k.a.count=me,k.b.count=me,k.a.instanceMatrix.needsUpdate=!0,k.b.instanceMatrix.needsUpdate=!0}function Pe(C,U){if(c.gas){f&&(f.visible=!1);return}je(C,U),Ae(C,U),Ze(C,U);let k=f.userData,z=5,Z=Math.round(C/20)*20,W=Math.round(U/20)*20;if(Z===k.cx&&W===k.cz)return;k.cx=Z,k.cz=W;let J=new Je,X=new jt,ee=new un,ae=new P,de=new P,me=0,pe=Math.floor((n?36:60)/z),Qe=l==="earth"?.25:l==="europa"?.15:.55;for(let ke=-pe;ke<=pe&&me<k.cnt;ke++)for(let pt=-pe;pt<=pe&&me<k.cnt;pt++){let it=Math.round(Z/z)+pt,Rt=Math.round(W/z)+ke;for(let _t=0;_t<2&&me<k.cnt;_t++){if(at(it,Rt,500+_t)>Qe)continue;let tn=(it+at(it,Rt,510+_t))*z,Nn=(Rt+at(it,Rt,520+_t))*z,cn=.08+Math.pow(at(it,Rt,530+_t),5)*(l==="earth"?.9:1.6),Qn=u(tn,Nn);de.set(tn,Qn+cn*.15,Nn),ee.set(at(it,Rt,540)*6,at(it,Rt,541)*6,at(it,Rt,542)*6),X.setFromEuler(ee),ae.set(cn*(.8+at(it,Rt,550)*.6),cn*.8,cn),J.compose(de,X,ae),f.setMatrixAt(me++,J)}}for(;me<k.cnt;me++)J.makeScale(0,0,0),f.setMatrixAt(me,J);f.instanceMatrix.needsUpdate=!0}function ot(){let C=nf[l],U=C.A||0,k=U>0;p=new Gt({side:gn,depthWrite:!1,transparent:!0,fog:!1,uniforms:{sunDir:{value:new P(0,1,0)},A:{value:U},zen:{value:new _e().fromArray(C.zen||[0,0,0])},hor:{value:new _e().fromArray(C.hor||[0,0,0])},glow:{value:new _e().fromArray(C.glow||[1,1,1])},dusk:{value:new _e().fromArray(C.dusk||[1,1,1])},twi:{value:new _e().fromArray(C.twi||[1,1,1])},gp:{value:C.gp||20},sunVis:{value:C.sunVis===void 0?1:C.sunVis},angR:{value:.0046/c.au},clouds:{value:l==="earth"?1:0},t:{value:0},dim:{value:1},grd:{value:new _e().fromArray(Pa[l].fog||[0,0,0])}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform vec3 sunDir;uniform float A;uniform vec3 zen;uniform vec3 hor;uniform vec3 glow;uniform vec3 dusk;uniform vec3 twi;uniform float gp;uniform float sunVis;uniform float angR;uniform float clouds;uniform float t;uniform float dim;uniform vec3 grd;varying vec3 d;
   float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
   void main(){vec3 v=normalize(d);float el=sunDir.y;float day=smoothstep(-0.14,0.16,el);float twiK=1.0-smoothstep(0.0,0.35,abs(el+0.02)*1.6);
    float hz=pow(1.0-clamp(v.y,0.,1.),3.5);vec3 c=mix(zen,hor,hz);
    float cs=max(dot(v,sunDir),0.);float g1=pow(cs,gp)*0.9+pow(cs,gp*0.1)*0.18;
    vec3 gcol=mix(glow,dusk,(1.0-smoothstep(0.0,0.25,el)));
    c=c*day*(0.35+0.65*smoothstep(-0.1,0.4,el))+gcol*g1*day;
    float tw=twiK*pow(1.0-abs(v.y),2.0)*max(dot(normalize(vec3(v.x,0.,v.z)+1e-4),normalize(vec3(sunDir.x,0.,sunDir.z)+1e-4)),0.)*0.9+twiK*pow(1.0-abs(v.y),4.)*0.25;
    c+=twi*tw*smoothstep(-0.25,0.1,el);
    if(clouds>0.5&&v.y>0.02){vec2 p=v.xz/(v.y+0.25)*2.2+vec2(t*0.012,0.);float cl=smoothstep(0.52,0.78,n(p)*0.6+n(p*2.3)*0.3+n(p*5.)*0.1);c=mix(c,vec3(1.)*(0.35+0.65*day)+twi*twiK*0.3,cl*0.85*day);}
    // below horizon ground haze
    if(v.y<0.0){c=mix(c,grd*(0.15+0.85*day),smoothstep(0.0,-0.05,v.y));}
    float sa=A;
    // sun disc
    float ang=acos(clamp(cs,-1.,1.));float disc=smoothstep(angR*1.15,angR*0.85,ang)*sunVis*step(0.0,v.y+0.01);
    c+=vec3(1.0,0.96,0.88)*disc*14.0*mix(1.0,0.5,1.-day*0.0);
    float alpha=sa*(sa>0.0?(0.04+0.96*smoothstep(-0.2,0.1,el)):0.0);
    c*=dim;gl_FragColor=vec4(c,max(alpha,disc));}`}),k||(p.uniforms.sunVis.value=1),m=new tt(new mn(4e5,48,32),p),m.renderOrder=-5,m.frustumCulled=!1,a.add(m)}let Bt=[];function $e(){let C=i.makeStars();if(C)for(let U of C)U.material&&(U.material.fog=!1,U.material.needsUpdate=!0),a.add(U),Bt.push(U)}function It(C){i.setStarVis(C)}let ht=null;function lt(){let C=null;if(l==="moon"&&(C={tex:"earth",ang:1.9}),l==="europa"&&(C={tex:"jupiter",ang:11.9}),l==="io"&&(C={tex:"jupiter",ang:19.6}),l==="mars"&&(C=null),!C)return;let U=r(C.tex),k=3e5,z=k*Math.tan(C.ang*Math.PI/360);ht=new tt(new mn(z,64,48),new Wt({map:U,roughness:1,fog:!1,emissive:329744}));let Z=new P(l==="moon"?-.45:.6,l==="moon"?.42:.38,l==="moon"?.78:-.7).normalize();ht.position.copy(Z).multiplyScalar(k),a.add(ht)}function on(C,U){let k=C.sampleRate*4,z=C.createBuffer(1,k,C.sampleRate),Z=z.getChannelData(0),W=0;for(let J=0;J<k;J++){let X=Math.random()*2-1;U==="brown"?(W=(W+.02*X)/1.02,Z[J]=W*3.5):Z[J]=X}return z}function he(){let C=i.getAudio();if(!C)return;let U=C.createGain();U.gain.value=0,U.connect(C.destination),U.gain.setTargetAtTime(1,C.currentTime,.8);let k=[U];F={ac:C,out:U,nodes:k,steps:{}};let z=J=>{let X=C.createBufferSource();return X.buffer=on(C,J),X.loop=!0,X.start(),k.push(X),X},Z=(J,X,ee)=>{let ae=C.createOscillator();ae.frequency.value=J;let de=C.createGain();return de.gain.value=X,ae.connect(de),de.connect(ee),ae.start(),k.push(ae),ae},W=(J,X,ee,ae,de,me,pe)=>{let Qe=z(J),ke=C.createBiquadFilter();ke.type=X,ke.frequency.value=ee,ke.Q.value=ae;let pt=C.createGain();pt.gain.value=de,Qe.connect(ke),ke.connect(pt),pt.connect(U),Z(pe,me,pt.gain),Z(pe*.37,ee*.25,ke.frequency)};if(l==="earth")W("brown","lowpass",520,.7,.22,.12,.11),W("white","bandpass",1800,.5,.025,.02,.07);else if(l==="mars")W("brown","lowpass",170,.9,.07,.035,.06),W("white","bandpass",420,.7,.006,.004,.05);else if(l==="venus"){W("brown","lowpass",95,.7,.5,.1,.05);let J=C.createOscillator();J.type="sine",J.frequency.value=34;let X=C.createGain();X.gain.value=.18,J.connect(X),X.connect(U),J.start(),k.push(J),W("brown","bandpass",55,1.2,.25,.08,.03)}else if(c.gas)W("brown","lowpass",260,.7,.35,.15,.04),W("white","bandpass",900,.4,.03,.025,.08),W("brown","bandpass",70,1,.15,.06,.02);else if(l==="titan")W("brown","lowpass",130,.8,.28,.1,.045),W("brown","bandpass",60,1,.12,.05,.03);else{let J=C.createOscillator();J.type="sawtooth",J.frequency.value=118;let X=C.createBiquadFilter();X.type="lowpass",X.frequency.value=260;let ee=C.createGain();ee.gain.value=.018,J.connect(X),X.connect(ee),ee.connect(U),J.start(),k.push(J);let ae=C.createOscillator();ae.type="sine",ae.frequency.value=61;let de=C.createGain();de.gain.value=.03,ae.connect(de),de.connect(U),ae.start(),k.push(ae);let me=z("white"),pe=C.createBiquadFilter();pe.type="bandpass",pe.frequency.value=700,pe.Q.value=.6;let Qe=C.createGain();Qe.gain.value=0,me.connect(pe),pe.connect(Qe),Qe.connect(U),Z(.2,.025,Qe.gain);let ke=C.createConstantSource?C.createConstantSource():null;ke&&(ke.offset.value=.03,ke.connect(Qe.gain),ke.start(),k.push(ke))}}function Ue(C){if(!F)return;let U=F.ac,k=U.currentTime,z=Math.random,Z=(ae,de)=>{let me=U.createBuffer(1,Math.max(1,Math.floor(U.sampleRate*ae)),U.sampleRate),pe=me.getChannelData(0);for(let Qe=0;Qe<pe.length;Qe++)pe[Qe]=de(Qe/pe.length);return me},W=(ae,de,me,pe,Qe,ke)=>{let pt=U.createBufferSource();pt.buffer=ae;let it=U.createBiquadFilter();it.type=de,it.frequency.value=me,it.Q.value=pe;let Rt=U.createGain();Rt.gain.value=Qe,pt.connect(it),it.connect(Rt),Rt.connect(F.out),pt.start(k+ke)};if(!c.air){W(Z(.22,me=>(z()*2-1)*Math.pow(1-me,3)),"lowpass",150+z()*40,.7,.55*C,0);let ae=U.createOscillator();ae.frequency.value=70,ae.frequency.exponentialRampToValueAtTime&&ae.frequency.setValueAtTime(70,k),ae.frequency.exponentialRampToValueAtTime(38,k+.14);let de=U.createGain();de.gain.setValueAtTime(.28*C,k),de.gain.exponentialRampToValueAtTime(.001,k+.18),ae.connect(de),de.connect(F.out),ae.start(k),ae.stop(k+.2);return}let J=l==="earth"?[120,.5]:l==="mars"?[100,.35]:[90,.4];W(Z(.12,ae=>(z()*2-1)*Math.pow(1-ae,2.5)),"lowpass",J[0]+z()*50,.8,J[1]*C,0);let X=l==="earth"?12:9,ee=l==="earth"?[2200,5200]:l==="mars"?[1200,2600]:[500,1200];for(let ae=0;ae<X;ae++){let de=.004+z()*.012,me=Z(de,pe=>(z()*2-1)*Math.pow(1-pe,1.5));W(me,"bandpass",ee[0]+z()*(ee[1]-ee[0]),1.1,(.1+z()*.22)*C*(l==="mars"?.6:1),.02+z()*.16)}l==="earth"&&W(Z(.18,ae=>(z()*2-1)*Math.sin(ae*Math.PI)),"bandpass",3200+z()*800,.6,.07*C,.03)}function ve(){if(!F)return;let C=F.ac,U=C.currentTime,k=2400+Math.random()*2200,z=2+Math.floor(Math.random()*4);for(let Z=0;Z<z;Z++){let W=C.createOscillator();W.type="sine";let J=C.createGain(),X=U+Z*.11;W.frequency.setValueAtTime(k*(.9+Math.random()*.3),X),W.frequency.exponentialRampToValueAtTime(k*(1.2+Math.random()*.4),X+.07),J.gain.setValueAtTime(0,X),J.gain.linearRampToValueAtTime(.025,X+.015),J.gain.exponentialRampToValueAtTime(5e-4,X+.09),W.connect(J),J.connect(F.out),W.start(X),W.stop(X+.1)}}let Ke=0;function et(){if(!F)return;let C=F;C.out.gain.setTargetAtTime(0,C.ac.currentTime,.25),setTimeout(()=>{for(let U of C.nodes){try{U.stop&&U.stop()}catch{}try{U.disconnect()}catch{}}},900),F=null}let Mt=!1,Lt=!1,rt=null,B=null,Jt=null,gt=null,nt=null,Te=new P(.5538,.7436,.3747).normalize();function kt(C,U,k){C.updateMatrixWorld(!0);let z=new Pn().setFromObject(C),Z=U/Math.max(.001,z.max.y-z.min.y),W=[];return C.traverse(J=>{if(J.isMesh){let X=J.geometry.clone();X.applyMatrix4(J.matrixWorld),X.translate(-(z.min.x+z.max.x)/2,-z.min.y,-(z.min.z+z.max.z)/2),X.scale(Z,Z,Z);let ee=new ni(X,J.material,k);ee.frustumCulled=!1,ee.castShadow=!n,ee.receiveShadow=!n,ee.count=0,J.material.alphaTest===0&&J.material.transparent&&(J.material.alphaTest=.4,J.material.transparent=!1),J.material.side=hn,W.push(ee)}}),W}async function We(){let C=l;try{if(!rt){let[W,J,X,ee,ae,de]=await Promise.all([i.loadTex("earth/diff.jpg",!0),i.loadTex("earth/nor.jpg",!1),i.loadTex("earth/rough.jpg",!1),i.loadGLB("earth/pine.glb"),i.loadGLB("earth/boulder.glb"),n?Promise.resolve(null):i.loadHDR("earth/sky.hdr")]);for(let me of[W,J,X])me.wrapS=me.wrapT=Fn,me.anisotropy=8;rt={diff:W,nor:J,rough:X,pine:ee,boulder:ae,hdr:de}}if(l!=="earth"||!o.active||C!==l)return;for(let W of h){let J=W.material;J.map=rt.diff,J.bumpMap=null,J.normalMap=rt.nor,J.normalScale=new Oe(1.2,1.2),J.roughnessMap=rt.rough,J.needsUpdate=!0,W.userData.cx=1e9}if(Mt=!0,window.__earthTint=!0,rt.hdr){let W=new Ta(e);Jt=W.fromEquirectangular(rt.hdr).texture,W.dispose(),a.background=rt.hdr,a.environment=Jt,a.environmentIntensity=.55,m.visible=!1;for(let J of Bt)J.visible=!1;Lt=!0,y.visible=!1}let U=n?30:80,k=kt(rt.pine.clone(!0),8,U),z=[];gt={A:k,B:z,n:U,cx:1e9,cz:1e9};for(let W of[...k,...z])a.add(W);let Z=n?120:300;nt={P:kt(rt.boulder.clone(!0),1.6,Z),n:Z};for(let W of nt.P)a.add(W);if(Ee)for(let W of[Ee.a,Ee.b])W.visible=!1;f&&(f.visible=!1),N=1e9,Ze(x.x,x.z,!0)}catch(U){console.warn("earth assets failed",U)}}function Ze(C,U,k){if(!gt)return;let z=gt,Z=14,W=Math.round(C/28)*28,J=Math.round(U/28)*28;if(!k&&W===z.cx&&J===z.cz)return;z.cx=W,z.cz=J;let X=new Je,ee=new jt,ae=new P,de=new P,me=new un,pe=0,Qe=0,ke=0,pt=Math.floor((n?70:110)/Z);for(let it=-pt;it<=pt;it++)for(let Rt=-pt;Rt<=pt;Rt++){let _t=Math.round(W/Z)+Rt,dt=Math.round(J/Z)+it,tn=yt(_t/9,dt/9,2,91),Nn=.06+.55*dn(.5,.7,tn),cn=(_t+at(_t,dt,610))*Z,Qn=(dt+at(_t,dt,620))*Z;if(at(_t,dt,600)<=Nn&&Math.hypot(cn-C,Qn-U)>8){let Fs=u(cn,Qn);if(Fs<115){let Un=.8+at(_t,dt,630)*.7;if(me.set((at(_t,dt,641)-.5)*.08,at(_t,dt,640)*6.28,(at(_t,dt,642)-.5)*.08),ee.setFromEuler(me),de.set(cn,Fs-.1,Qn),ae.set(Un,Un*(.9+at(_t,dt,643)*.3),Un),X.compose(de,ee,ae),pe<z.n){for(let yi of z.A)yi.setMatrixAt(pe,X);pe++}}}if(at(_t,dt,660)<.14&&ke<nt.n){let Fs=(_t+at(_t,dt,670))*Z,Un=(dt+at(_t,dt,680))*Z,yi=u(Fs,Un),Ii=.6+Math.pow(at(_t,dt,690),2)*2.2;me.set(0,at(_t,dt,691)*6.28,0),ee.setFromEuler(me),de.set(Fs,yi-.1,Un),ae.set(Ii,Ii*.8,Ii),X.compose(de,ee,ae);for(let ur of nt.P)ur.setMatrixAt(ke,X);ke++}}for(let it of z.A)it.count=pe,it.instanceMatrix.needsUpdate=!0;for(let it of z.B)it.count=Qe,it.instanceMatrix.needsUpdate=!0;for(let it of nt.P)it.count=ke,it.instanceMatrix.needsUpdate=!0}let A=null,S=null,V=0,ue=null,le=[],xe=!1,ge=0,ne=null,se=0,we=0,N=1e9,oe=1e9,ie=0;function Ce(){let C=document.createElement("canvas");C.width=128,C.height=128;let U=C.getContext("2d"),k=7,z=()=>(k=k*16807%2147483647,k/2147483647);for(let W=0;W<46;W++){let J=6+z()*116,X=50+z()*70,ee=(z()-.5)*26,ae=U.createLinearGradient(0,128,0,128-X);ae.addColorStop(0,"rgb(70,84,34)"),ae.addColorStop(1,"rgb("+(150+z()*50|0)+","+(160+z()*40|0)+",70)"),U.strokeStyle=ae,U.lineWidth=1.4+z()*1.6,U.beginPath(),U.moveTo(J,128),U.quadraticCurveTo(J+ee*.3,128-X*.55,J+ee,128-X),U.stroke()}let Z=new fi(C);return Z.colorSpace=Dt,Z.anisotropy=4,Z}function Me(){if(l!=="earth")return;let C=new Ms(.4,.3);C.translate(0,.275,0);let U=C.clone();U.rotateY(Math.PI/2);let k=C.clone();k.rotateY(Math.PI/4);let z=[],Z=[],W=[],J=0;for(let ae of[C,U,k]){let de=ae.attributes.position,me=ae.attributes.uv;for(let pe=0;pe<de.count;pe++)z.push(de.getX(pe),de.getY(pe),de.getZ(pe)),Z.push(me.getX(pe),me.getY(pe));for(let pe of ae.index.array)W.push(pe+J);J+=de.count}let X=new At;X.setAttribute("position",new Ct(z,3)),X.setAttribute("uv",new Ct(Z,2)),X.setIndex(W),X.computeVertexNormals();let ee=new Wt({map:Ce(),alphaTest:.5,side:hn,roughness:1,color:new _e(1,1,.9)});A=new ni(X,ee,n?1800:4500),A.frustumCulled=!1,A.userData.cnt=A.count,a.add(A)}function Ae(C,U){if(!A)return;let k=Math.round(C/3)*3,z=Math.round(U/3)*3;if(k===N&&z===oe)return;N=k,oe=z;let Z=new Je,W=new jt,J=new P,X=new P,ee=new un,ae=0,de=.9,me=Math.floor((n?14:22)/de);for(let pe=-me;pe<=me&&ae<A.userData.cnt;pe++)for(let Qe=-me;Qe<=me&&ae<A.userData.cnt;Qe++){let ke=Math.round(k/de)+Qe,pt=Math.round(z/de)+pe;if(at(ke,pt,700)>.62)continue;let it=(ke+at(ke,pt,710))*de,Rt=(pt+at(ke,pt,720))*de;if(yt(it/700,Rt/700,3,7)>.72&&at(ke,pt,730)>.3)continue;let dt=u(it,Rt);if(dt>120)continue;let tn=.6+at(ke,pt,740)*.9;ee.set(0,at(ke,pt,750)*6.28,0),W.setFromEuler(ee),X.set(it,dt-.02,Rt),J.set(tn,tn*(.7+at(ke,pt,760)*.8),tn),Z.compose(X,W,J),A.setMatrixAt(ae++,Z)}A.count=ae,A.instanceMatrix.needsUpdate=!0}function qe(){let C=new vr(1,12);C.rotateX(-Math.PI/2);let U=new sn({color:l==="earth"?1841170:l==="mars"?3874578:2236962,transparent:!0,opacity:l==="earth"?.28:.5,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,fog:!0});S=new ni(C,U,90),S.frustumCulled=!1,S.count=0,a.add(S),V=0}function xt(C){if(!S)return;let U=new Je,k=new jt,z=new P(.11,1,.29),Z=new P,W=(C?-1:1)*.14,J=x.x+Math.cos(v)*W,X=x.z-Math.sin(v)*W;Z.set(J,u(J,X)+.03,X),k.setFromAxisAngle(new P(0,1,0),v),U.compose(Z,k,z),S.setMatrixAt(V%90,U),V++,S.count=Math.min(90,V),S.instanceMatrix.needsUpdate=!0}function ye(){if(!(l==="moon"||l==="mars"))return;Le();let C=new Yt,U=new Wt({color:12106946,roughness:.55,metalness:.6}),k=new Wt({color:2237478,roughness:.9}),z=new Wt({color:13214266,roughness:.4,metalness:.8}),Z=(de,me,pe,Qe,ke,pt,it)=>{let Rt=new tt(new vs(de,me,pe),Qe);return Rt.position.set(ke,pt,it),Rt.castShadow=!0,C.add(Rt),Rt};Z(2.7,.7,1.7,U,0,1,0),Z(2.2,.08,1.4,k,0,1.5,0),Z(.5,.3,.5,z,-.9,1.7,.3);let W=new tt(new bi(.04,.04,1.2,8),U);W.position.set(1,1.9,.4),C.add(W),Z(.5,.28,.28,k,1,2.55,.4);let J=new tt(new bi(.05,.05,1.4,8),U);J.rotation.z=Math.PI/2,J.position.set(1.9,.9,-.4),C.add(J);let X=new bi(.42,.42,.32,18);X.rotateX(Math.PI/2);for(let de of[-1.2,0,1.2])for(let me of[-1,1]){let pe=new tt(X,k);pe.position.set(de,.42,me),pe.castShadow=!0,C.add(pe);let Qe=new tt(new vs(.1,.5,.1),U);Qe.position.set(de,.7,me*.82),C.add(Qe)}let ee=18,ae=-34;C.position.set(ee,u(ee,ae),ae),C.rotation.y=.7,C.scale.setScalar(1.3),a.add(C),ue=C}let Ye={};window.__dbg=(C,U,k,z)=>{v=C,w=U,k!==void 0&&(x.x=k,x.z=z)};async function ft(){let C=l;if(["moon","mars","venus","titan","mercury"].includes(l))try{if(!Ye[l]){let[k,z,Z]=await Promise.all([i.loadTex("ptex/"+l+"/diffg.jpg",!0),i.loadTex("ptex/"+l+"/nor.jpg",!1),i.loadTex("ptex/"+l+"/rough.jpg",!1)]);for(let W of[k,z,Z])W.wrapS=W.wrapT=Fn,W.anisotropy=8;Ye[l]={d:k,n:z,r:Z}}if(!o.active||C!==l)return;let U=Ye[l];for(let k of h){let z=k.material;z.map=U.d,z.normalMap=U.n,z.normalScale=new Oe(1.1,1.1),z.roughnessMap=U.r,z.color.setScalar({moon:2,mars:2.3,venus:2,titan:2,mercury:2}[l]||2),z.needsUpdate=!0,k.userData.cx=1e9}N=1e9}catch(U){console.warn("planet tex failed",U)}}async function Le(){let C=l;try{let U=(Z,W)=>{Z.updateMatrixWorld(!0);let J=new Pn().setFromObject(Z),X=J.getSize(new P),ee=W/Math.max(X.x,X.z),ae=new Yt;Z.position.set(-(J.min.x+J.max.x)/2,-J.min.y,-(J.min.z+J.max.z)/2);let de=new Yt;return de.add(Z),de.scale.setScalar(ee),ae.add(de),ae.traverse(me=>{me.isMesh&&(me.castShadow=!0,me.receiveShadow=!0)}),ae};if(l==="mars"){let Z=await i.loadGLB("models/persev.glb");if(!o.active||C!==l)return;let W=U(Z,4.6);W.position.set(18,u(18,-34)+.05,-34),W.rotation.y=.7,ue&&a.remove(ue),a.add(W),ue=W}else if(l==="moon"){let[Z,W]=await Promise.all([i.loadGLB("models/lm.glb"),i.loadGLB("models/astro.glb")]);if(!o.active||C!==l)return;let J=U(Z,9.5);J.position.set(18,u(18,-34)-.1,-34),J.rotation.y=.7,ue&&a.remove(ue),a.add(J),ue=J;let X=32,ee=-28,ae=U(W,1.85);ae.position.set(X,u(X,ee),ee),ae.rotation.y=-2.2,a.add(ae),J.userData.extra=ae}}catch(U){console.warn("nasa model failed",U)}}function Ft(){let C=document.createElement("canvas");C.width=64,C.height=256;let U=C.getContext("2d"),k=U.createImageData(64,256),z=3,Z=()=>(z=z*16807%2147483647,z/2147483647);for(let J=0;J<256;J++)for(let X=0;X<64;X++){let ee=(J*64+X)*4,ae=(.35+.65*Z())*Math.pow(1-J/256,.4)*Math.sin(Math.min(1,X/63)*Math.PI);k.data[ee]=k.data[ee+1]=k.data[ee+2]=255,k.data[ee+3]=ae*210}U.putImageData(k,0,0);let W=new fi(C);return W.wrapS=Fn,W}function xn(){if(l!=="mars")return;let C=Ft();for(let U=0;U<3;U++){let k=new bi(5+U*2,.7,90+U*30,20,1,!0);k.translate(0,(90+U*30)/2,0);let z=new tt(k,new sn({map:C,color:13077342,transparent:!0,opacity:.5,depthWrite:!1,side:hn,fog:!0})),Z=at(U,1,5)*6.28,W=140+U*110;z.userData={a:Z,d:W,sp:.5+U*.2,cx:Math.cos(Z)*W,cz:Math.sin(Z)*W},z.frustumCulled=!1,a.add(z),le.push(z)}}let Sn=null,Dn=null,yl=null;function ju(){if(!(l==="earth"||l==="mars"))return;Sn=new tt(new mn(39e4,24,16),new sn({color:l==="earth"?5593699:9067064,side:gn,transparent:!0,opacity:0,depthWrite:!1,fog:!1})),Sn.renderOrder=-4,Sn.frustumCulled=!1,a.add(Sn);let C=n?900:2200,U=new At;U.setAttribute("position",new Nt(new Float32Array(C*6),3)),Dn=new xs(U,new Kn({color:l==="earth"?11187396:13212266,transparent:!0,opacity:0,depthWrite:!1})),Dn.frustumCulled=!1,Dn.userData={n:C,p:new Float32Array(C*3)};for(let k=0;k<C*3;k+=3)Dn.userData.p[k]=(Math.random()-.5)*40,Dn.userData.p[k+1]=Math.random()*24,Dn.userData.p[k+2]=(Math.random()-.5)*40;a.add(Dn)}function Ha(C){if(!F)return;let U=F.ac;if(C){if(ne)return;let k=U.createGain();k.gain.value=0,k.connect(F.out);let z=[k],Z=(W,J,X,ee)=>{let ae=U.createBufferSource();ae.buffer=on(U,W),ae.loop=!0;let de=U.createBiquadFilter();de.type=J[0],de.frequency.value=J[1],de.Q.value=X;let me=U.createGain();me.gain.value=ee,ae.connect(de),de.connect(me),me.connect(k),ae.start(),z.push(ae)};l==="earth"?(Z("white",["bandpass",4200],.5,.28),Z("white",["lowpass",900],.5,.12)):(Z("brown",["lowpass",420],.8,.9),Z("white",["bandpass",1500],.7,.06)),k.gain.setTargetAtTime(1,U.currentTime,1.5),ne={out:k,nodes:z}}else if(ne){let k=ne;ne=null,k.out.gain.setTargetAtTime(0,U.currentTime,1.2),setTimeout(()=>{for(let z of k.nodes){try{z.stop&&z.stop()}catch{}try{z.disconnect()}catch{}}},5e3)}}function vl(){if(!F)return;let C=F.ac,U=3.5+Math.random()*2.5,k=C.createBuffer(1,Math.floor(C.sampleRate*U),C.sampleRate),z=k.getChannelData(0),Z=0;for(let ee=0;ee<z.length;ee++){let ae=ee/z.length;Z=(Z+.04*(Math.random()*2-1))/1.04,z[ee]=Z*5*Math.pow(1-ae,1.6)*(.55+.45*Math.sin(ae*38+Math.sin(ae*9)*3))}let W=C.createBufferSource();W.buffer=k;let J=C.createBiquadFilter();J.type="lowpass",J.frequency.value=260;let X=C.createGain();X.gain.value=1.1,W.connect(J),J.connect(X),X.connect(F.out),W.start()}let zi=0,Bn=null,Hi=0,Us=0,$n=!1,Vi=[],cr=0,yn=null,Xn=null,oi=-1,li=1;function $u(){if(Hi=0,Us=0,$n=!1,Vi=[],oi=-1,li=1,cr=6,l==="earth"||l==="jupiter"||l==="saturn"){let U=l==="earth"?[[.15,1,.45],[.55,.25,.9]]:[[.75,.35,1],[1,.35,.55]],k=new Gt({side:hn,transparent:!0,depthWrite:!1,blending:nn,fog:!1,uniforms:{t:{value:0},k:{value:0},c1:{value:new _e().fromArray(U[0])},c2:{value:new _e().fromArray(U[1])}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float t;uniform float k;uniform vec3 c1;uniform vec3 c2;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}void main(){float w=u.x*9.+sin(u.x*5.+t*.25)*1.4+n(vec2(u.x*3.,t*.07))*3.;float cur=pow(n(vec2(w,t*.12)),1.5);float rays=0.35+0.65*n(vec2(u.x*70.+t*.4,u.y*2.));float low=smoothstep(0.0,.12,u.y)*pow(1.-u.y,1.3);float edge=smoothstep(0.,.12,u.x)*smoothstep(1.,.88,u.x);vec3 col=mix(c1,c2,smoothstep(.35,.95,u.y));float a=cur*rays*low*edge*k*3.0;gl_FragColor=vec4(col*a,a);}"});Bn=new tt(new bi(3e4,3e4,16e3,64,1,!0,Math.PI-1.25,2.5),k),Bn.renderOrder=-3,Bn.frustumCulled=!1,a.add(Bn)}let C=new Gt({transparent:!0,depthWrite:!1,depthTest:!1,blending:nn,fog:!1,uniforms:{o:{value:0}},vertexShader:"attribute float a;varying float va;void main(){va=a;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float o;varying float va;void main(){gl_FragColor=vec4(vec3(1.,.93,.8)*va*o,va*o);}"});for(let U=0;U<8;U++){let k=new At;k.setAttribute("position",new Nt(new Float32Array(9),3)),k.setAttribute("a",new Nt(new Float32Array([1,1,0]),1));let z=new tt(k,C.clone());z.frustumCulled=!1,z.renderOrder=-2,z.visible=!1,z.userData={life:0,T:1},a.add(z),Vi.push(z)}l==="earth"&&(yn=new tt(new vr(1,48),new sn({color:0,depthWrite:!1,fog:!1})),yn.renderOrder=-3,yn.visible=!1,yn.frustumCulled=!1,a.add(yn),Xn=new tt(new vr(1,48),new Gt({transparent:!0,depthWrite:!1,blending:nn,fog:!1,uniforms:{k:{value:0}},vertexShader:"varying vec2 u;void main(){u=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform float k;varying vec2 u;void main(){float r=length(u);float a=smoothstep(1.,.2,r)*smoothstep(.2,.24,r)*k;gl_FragColor=vec4(vec3(.95,.95,1.)*a*.9,a);}"})),Xn.renderOrder=-2,Xn.visible=!1,Xn.frustumCulled=!1,a.add(Xn))}function Qu(){for(let C of[Bn,yn,Xn,...Vi])C&&(a.remove(C),C.geometry.dispose(),C.material.dispose());Bn=yn=Xn=null,Vi=[],oi=-1}function Ml(){if(St.y>-.12||Lt){if(Lt){Lt=!1,a.background=null,a.environmentIntensity=.12,a.backgroundIntensity=1,m&&(m.visible=!0);for(let C of Bt)C.visible=!0;y.visible=!0}M=4.25}}o.phenList=()=>l==="earth"?["aurora","meteors","eclipse"]:l==="jupiter"||l==="saturn"?["aurora","meteors"]:l==="mars"?["meteors"]:[],o.phen=C=>C==="aurora"?Bn?(Hi=Hi?0:1,Hi&&Ml(),{on:!!Hi,night:Hi}):null:C==="meteors"?($n=!$n,$n&&Ml(),{on:$n,night:$n}):C==="eclipse"&&yn?((St.y<.25||!Lt&&St.y<.25)&&(M=1.25),oi=0,zi=performance.now(),{on:!0,night:!1}):null;let Or=new P,b=new P,O=new P,$=new P;function q(){let C=Vi.find(z=>!z.visible);if(!C)return;let U=Math.random()*6.283,k=.45+Math.random()*.8;$.set(Math.cos(U)*Math.cos(k),Math.sin(k),Math.sin(U)*Math.cos(k)),O.set(Math.random()-.5,-.4-Math.random()*.6,Math.random()-.5),O.addScaledVector($,-O.dot($)).normalize(),C.userData={life:0,T:.7+Math.random()*.9,s:$.clone(),v:O.clone(),sp:.6+Math.random()*.7,len:.1+Math.random()*.12},C.visible=!0}function Y(C,U){let k=Math.max(0,Math.min(1,(-U-.04)/.14));Bn&&(Us+=((Hi?1:0)-Us)*Math.min(1,C*1.6),Bn.material.uniforms.t.value=_,Bn.material.uniforms.k.value=Us*(l==="earth"?k:Math.max(k,.55)),Bn.position.set(t.position.x,t.position.y+6500,t.position.z),Bn.visible=Us>.01),(nf[l].A||0)>0&&C>0&&(cr-=C*($n?9:1),cr<=0&&(cr=12+Math.random()*25,(k>.5&&(l==="earth"||l==="mars"||$n)||$n)&&q()));for(let W of Vi){if(!W.visible)continue;let J=W.userData;J.life+=C;let X=J.life/J.T;if(X>=1){W.visible=!1;continue}let ee=2e4,ae=b.copy(J.s).addScaledVector(J.v,X*J.sp).normalize(),de=O.copy(J.s).addScaledVector(J.v,X*J.sp-J.len).normalize(),me=Or.crossVectors(ae,J.v).normalize().multiplyScalar(.0022),pe=W.geometry.attributes.position.array;pe[0]=(ae.x+me.x)*ee,pe[1]=(ae.y+me.y)*ee,pe[2]=(ae.z+me.z)*ee,pe[3]=(ae.x-me.x)*ee,pe[4]=(ae.y-me.y)*ee,pe[5]=(ae.z-me.z)*ee,pe[6]=de.x*ee,pe[7]=de.y*ee,pe[8]=de.z*ee,W.geometry.attributes.position.needsUpdate=!0,W.position.copy(t.position),W.material.uniforms.o.value=Math.sin(X*Math.PI)*Math.min(1,.2+k*1.2)}if(yn)if(oi>=0&&(oi=window.__eclHold!==void 0?window.__eclHold:(performance.now()-zi)/5e4,oi>=1&&(oi=-1)),oi>=0){let X=(-2.4+4.8*oi)*.0046,ee=Math.abs(X),ae=5,de=0;if(ee<.0046+.004761)if(ee<=.004761-.0046)de=Math.PI*.0046*.0046;else{let pe=Math.acos((ee*ee+2116e-8-22667120999999996e-21)/(2*ee*.0046)),Qe=Math.acos((ee*ee+.004761*.004761-.0046*.0046)/(2*ee*.004761));de=.0046*.0046*(pe-Math.sin(2*pe)/2)+.004761*.004761*(Qe-Math.sin(2*Qe)/2)}li=Math.max(0,1-de/(Math.PI*.0046*.0046));let me=3e5;b.copy(St),O.crossVectors(b,new P(0,1,0)).normalize(),Or.copy(b).addScaledVector(O,X*ae).normalize(),yn.visible=!0,yn.position.copy(t.position).addScaledVector(Or,me),yn.scale.setScalar(me*.004761*ae),yn.lookAt(t.position),Xn.visible=li<.12,Xn.position.copy(t.position).addScaledVector(b,me*.999),Xn.scale.setScalar(me*.0046*ae*4.2),Xn.lookAt(t.position),Xn.material.uniforms.k.value=Math.max(0,1-li/.12)}else yn.visible=!1,Xn.visible=!1,li=1;let Z=.04+.96*Math.pow(li,.35);(li<1||o._eclWas)&&(o._eclWas=li<1,g.intensity*=li,y.intensity*=.12+.88*Z,p&&p.uniforms.dim&&(p.uniforms.dim.value=Z),Lt&&(a.backgroundIntensity=Z,a.environmentIntensity=.55*Z))}o.look=(C,U)=>{v=C,w=U},o.dbg=()=>({stars:Bt.map(C=>[C.visible,C.material&&C.material.opacity]),sky:m&&m.visible,bg:!!a.background,real:Lt,m:Vi.filter(C=>C.visible).length,e:[oi,li]});let be=[],Fe=[],Re=0,Ie=0,Ge=null;function ct(){if(be=[],Re=0,Ie=0,c.gas)return;let C=6,U={moon:8378623,mercury:16761466,mars:10354608,venus:16769658,titan:16757355,earth:10158032,io:16773242,europa:10479871,ganymede:13152511,callisto:16763296}[l]||10479871;for(let k=0;k<C;k++){let z=k/C*6.283+Math.random()*.8,Z=35+Math.random()*130,W=x.x+Math.cos(z)*Z,J=x.z+Math.sin(z)*Z,X=new Yt,ee=new tt(new vo(.5),new Wt({color:U,emissive:U,emissiveIntensity:1.6,roughness:.25,metalness:.2}));ee.scale.set(1,1.7,1),X.add(ee);let ae=new tt(new bi(.12,.4,40,10,1,!0),new sn({color:U,transparent:!0,opacity:.22,blending:nn,depthWrite:!1,fog:!1,side:hn}));ae.position.y=20,X.add(ae),X.userData={x:W,z:J,gem:ee,done:!1,ph:Math.random()*6},X.position.set(W,u(W,J)+1.1,J),a.add(X),be.push(X),Ie++}}function Et(){for(let C of[...be,...Fe])a.remove(C),C.traverse(U=>{U.geometry&&U.geometry.dispose(),U.material&&U.material.dispose()});be=[],Fe=[]}function ze(C,U){if(!F)return;let k=F.ac,z=k.currentTime,Z=k.createOscillator();Z.type="sine";let W=k.createGain();Z.frequency.setValueAtTime(C,z),Z.frequency.exponentialRampToValueAtTime(U,z+.18),W.gain.setValueAtTime(1e-4,z),W.gain.exponentialRampToValueAtTime(.12,z+.03),W.gain.exponentialRampToValueAtTime(5e-4,z+.45),Z.connect(W),W.connect(F.out),Z.start(z),Z.stop(z+.5)}function Tt(C){for(let U of be){if(U.userData.done){U.scale.multiplyScalar(Math.max(0,1-C*5)),U.scale.x<.05&&(U.visible=!1);continue}let k=U.userData;k.ph+=C*2,k.gem.rotation.y+=C*1.4,U.position.y=u(k.x,k.z)+1.1+Math.sin(k.ph)*.18,Math.hypot(x.x-k.x,x.z-k.z)<3.4&&Math.abs(x.y-U.position.y)<14&&(k.done=!0,Re++,ze(520,1250),i.onSample&&i.onSample(Re,Ie))}for(let U of Fe)U.userData.cloth.rotation.y=Math.sin(_*2.2+U.userData.s)*.18}o.sampleInfo=()=>{let C=null,U=1e18;for(let Z of be){if(Z.userData.done)continue;let W=Math.hypot(Z.userData.x-x.x,Z.userData.z-x.z);W<U&&(U=W,C=Z)}if(!Ie)return null;if(!C)return{left:0,total:Ie,dist:0,rel:0};let k=C.userData.x-x.x,z=C.userData.z-x.z;return{left:Ie-Re,total:Ie,dist:U,rel:Math.atan2(k,-z)+v}},o.plantFlag=()=>{if(!T&&!c.gas)return-1;if(c.gas)return-2;if(Fe.length>=5)return 0;let C=x.x-Math.sin(v)*2.2,U=x.z-Math.cos(v)*2.2,k=new Yt,z=new tt(new bi(.03,.04,2.6,8),new Wt({color:14540253,metalness:.6,roughness:.4}));z.position.y=1.3,k.add(z);let Z=new tt(new Ms(1.1,.7),new Wt({color:14168618,side:hn,roughness:.8}));return Z.geometry.translate(.55,0,0),Z.position.set(.04,2.2,0),k.add(Z),k.userData={cloth:Z,s:Fe.length},k.position.set(C,u(C,U),U),k.traverse(W=>{W.isMesh&&(W.castShadow=!0)}),a.add(k),Fe.push(k),ze(300,600),i.onFlag&&i.onFlag(Fe.length),Fe.length},o.hasWeather=()=>l==="earth"||l==="mars",o.weather=()=>o.hasWeather()?(xe=!xe,Ha(xe),xe):!1,o.weatherOn=()=>xe;function ln(C,U){if(Y(C,U),Tt(C),ge+=((xe?1:0)-ge)*Math.min(1,C*.9),Sn){Sn.position.copy(t.position),Sn.material.opacity=Math.min(.92,ge*.82+se*.5),Sn.material.color.setHex(se>.05&&l==="earth"?14673663:l==="earth"?5593699:9067064);let Z=Dn.userData,W=Dn.geometry.attributes.position.array;Dn.position.copy(t.position),Dn.material.opacity=ge*(l==="earth"?.45:.3);let J=l==="earth"?-2:-30,X=l==="earth"?-22:-1.5;for(let ee=0;ee<Z.n;ee++){let ae=Z.p[ee*3]+J*C,de=Z.p[ee*3+1]+X*C,me=Z.p[ee*3+2];de<-1&&(de+=25),ae<-20&&(ae+=40),Z.p[ee*3]=ae,Z.p[ee*3+1]=de-2,Z.p[ee*3+2]=me;let pe=l==="earth"?.5:1.6;W[ee*6]=ae,W[ee*6+1]=de-2,W[ee*6+2]=me,W[ee*6+3]=ae-J*.02*pe*3,W[ee*6+4]=de-2-X*.02*pe*3,W[ee*6+5]=me}Dn.geometry.attributes.position.needsUpdate=!0}if(a.fog){let Z=(l==="earth"?.0032:.0042)*ge;if(a.fog.density=Pa[l].fogD+Z,ge>.01){let W=l==="earth"?new _e(.38,.4,.44):new _e(.55,.38,.26);a.fog.color.lerp(W,ge*.85),p.uniforms.grd.value.lerp(W,ge*.85)}}let z=1-.7*ge;g.intensity*=z,y.intensity*=1-.3*ge,l==="earth"&&xe&&(we-=C,we<=0&&ge>.6&&(we=6+Math.random()*14,se=1,setTimeout(vl,500+Math.random()*2500))),se>0&&(se=Math.max(0,se-C*3.5),y.intensity+=se*3),ne&&(ne.out.gain.value=Math.min(1,ge*1.2));for(let Z of le){let W=Z.userData;W.a+=C*.01*W.sp;let J=W.cx+Math.cos(W.a*3)*60,X=W.cz+Math.sin(W.a*2)*60;Z.position.set(J,u(J,X),X),Z.rotation.y+=C*3*W.sp,Z.material.map.offset.y-=C*.35,Z.material.opacity=.28+.25*ge}}o.enter=C=>{l=C,c=ts[l],u=pS(l),d=mS(l),H=H||gS(),o.active=!0,E=0,T=!0,x.set(0,0,0),x.y=u(0,0),v=Math.random()*6.28,w=-.05,K.value=c.R*1e3;let U=Pa[l],k=U.fog?new _e().fromArray(U.fog):new _e(0,0,0);if(G=k,a.fog=U.fogD>0?new co(k,U.fogD):null,y=new To(new _e().fromArray(U.hemi),new _e(U.base[0]*.5,U.base[1]*.5,U.base[2]*.5),U.hemiI),a.add(y),g=new Mr(U.sunC,U.sunI),g.castShadow=!n,!n){g.shadow.mapSize.set(2048,2048);let z=g.shadow.camera;z.left=z.bottom=-45,z.right=z.top=45,z.near=1,z.far=400,g.shadow.bias=-4e-4,g.shadow.normalBias=.05}a.add(g),a.add(g.target),ot(),$e(),lt();for(let z=0;z<te;z++)h.push(Ne(z));if(c.gas)for(let z of h)z.material.map=null,z.material.bumpMap=null,z.material.roughness=1,z.material.needsUpdate=!0;Mt=!1,Lt=!1,window.__earthTint=!!(rt&&l==="earth"),l==="earth"?We():ft(),re(),Be(),Me(),qe(),ye(),xn(),ju(),$u(),ct(),xe=!1,ge=0,se=0,N=oe=1e9,M=.62,I=Math.random()*6.28,he(),o.update(.016,!0);for(let z of h)Ve(z,x.x,x.z);Pe(x.x,x.z),x.y=u(x.x,x.z)+(c.gas?2500:0)},o.exit=()=>{if(window.__earthTint=!1,a.background=null,a.environment=null,gt){for(let C of[...gt.A,...gt.B])a.remove(C);gt=null}if(nt){for(let C of nt.P)a.remove(C);nt=null}Mt=Lt=!1,o.active=!1,et();for(let C of h)a.remove(C),C.geometry.dispose(),C.material.dispose();if(h=[],Ee){for(let C of[Ee.a,Ee.b])a.remove(C),C.dispose&&C.dispose();Ee=null}Ha(!1),xe=!1,Qu(),Et(),ue&&ue.userData.extra&&a.remove(ue.userData.extra);for(let C of[A,S,ue,Sn,Dn,...le])C&&a.remove(C);A=S=ue=Sn=Dn=null,le=[],f&&(a.remove(f),f.geometry.dispose(),f.material.dispose(),f=null);for(let C of Bt)a.remove(C);Bt=[],m&&(a.remove(m),m.geometry.dispose(),p.dispose()),ht&&(a.remove(ht),ht.geometry.dispose(),ht.material.dispose(),ht=null),a.remove(y),a.remove(g),a.remove(g.target),a.fog=null,i.setStarVis(1)};let zt=0;o.info=()=>({hour:((M/(Math.PI*2)*24+6)%24+24)%24,cfg:c,id:l,sunEl:Math.asin(St.y)*180/Math.PI,alt:x.y});let St=new P(0,1,0),bn=0,He=0;return o.update=(C,U)=>{let k=i.input,z=i.takeLook();if(v-=z.yaw*.32*(z.touch?1.3:1),w=Math.max(-1.5,Math.min(1.5,w-z.pitch*.32)),!U){_+=C,l==="earth"&&(Ke-=C,Ke<=0&&(Ke=2+Math.random()*7,St.y>.05&&ve()));let pe=0,Qe=0,ke=k.keys;(ke.KeyW||ke.ArrowUp)&&(Qe-=1),(ke.KeyS||ke.ArrowDown)&&(Qe+=1),(ke.KeyA||ke.ArrowLeft)&&(pe-=1),(ke.KeyD||ke.ArrowRight)&&(pe+=1),pe+=k.joy.x,Qe-=k.joy.y;let pt=Math.hypot(pe,Qe);pt>1&&(pe/=pt,Qe/=pt);let it=ke.ShiftLeft||ke.ShiftRight||k.hold.boost,Rt=c.g,dt=(it?c.air?6.5:5.2:c.air?2.6:2.2)*(Rt<4?1.15:1),tn=Math.cos(v),Nn=Math.sin(v),cn=(pe*tn+Qe*Nn)*dt,Qn=(-pe*Nn+Qe*tn)*dt;if(c.gas){let Un=it?4e3:500,yi=Math.cos(w),Ii=Math.sin(w),ur=Math.cos(v),Va=Math.sin(v),Ga=-Va*yi,Br=-ur*yi,eh=Ii,Wa=ur,Sl=-Va,kr=-Qe,Ff=pe;x.x+=(Ga*kr+Wa*Ff)*Un*C,x.z+=(Br*kr+Sl*Ff)*Un*C,x.y+=eh*kr*Un*C+(ke.Space||k.hold.up?Un*.5*C:0)-(ke.KeyC||ke.ControlLeft?Un*.5*C:0);let Of=u(x.x,x.z);x.y=Math.max(Of+14,Math.min(Of+6e4,x.y)),T=!1,E=0}else{let Un=ke.Space||k.hold.up;T&&Un&&(E=Math.sqrt(2*Rt*(Rt<3?1.6:Rt<6?1:.7)),T=!1);let yi=T?1:.6;x.x+=cn*C*yi,x.z+=Qn*C*yi,E-=Rt*C,x.y+=E*C;let Ii=u(x.x,x.z);x.y<=Ii?(!T&&E<-1.2&&Ue(Math.min(1.5,-E*.25)),x.y=Ii,E=0,T=!0):x.y>Ii+.05&&E!==0&&(T=!1)}Math.hypot(cn,Qn)>.2&&T?(R+=C*dt/(it?2:1.2)*(Rt<3?.7:1),R>=1&&(R=0,Ue(it?1:.7)),bn+=C*dt*2.6):R=Math.min(R,.5),M+=C*(Math.PI*2/wu(l))*(ke.KeyT||window.__fastT?12:1)}let Z=Math.sin(M)*.95,W=Math.cos(M);St.set(Math.cos(I)*W*Math.sqrt(Math.max(0,1-Z*Z)),Z,Math.sin(I)*W*Math.sqrt(Math.max(0,1-Z*Z))).normalize(),Lt&&St.copy(Te);let J=x.y+fe+(T?Math.sin(bn)*.03:0);t.position.set(x.x,J,x.z),t.quaternion.setFromEuler(new un(w,v,0,"YXZ")),j.value.copy(t.position),m.position.copy(t.position),ht&&ht.position.add(0,0,0);for(let pe of Bt)pe.position.copy(t.position);if(ht){let pe=ht.userData.d||(ht.userData.d=ht.position.clone());ht.position.copy(t.position).add(pe)}p.uniforms.sunDir.value.copy(St),p.uniforms.t.value=_;let X=St.y,ee=nf[l].A||0,ae=ee*Math.max(0,Math.min(1,(X+.12)/.3));i.setStarVis(1-ae*.985),Lt&&i.setStarVis(0);let de=Pa[l],me=Math.max(0,Math.min(1,(X+.03)/.12));if(g.position.copy(t.position).addScaledVector(St,200),g.target.position.copy(t.position),g.target.updateMatrixWorld(),g.intensity=de.sunI*me*(ee>0?.35+.65*Math.min(1,X*2.5+.2):1),y.intensity=de.hemiI*(ee>0?.08+.92*Math.max(0,Math.min(1,(X+.15)/.4)):1),a.fog&&G){let pe=new _e().fromArray(de.fog).multiplyScalar(.06+.94*Math.max(0,Math.min(1,(X+.15)/.4)));a.fog.color.copy(pe),p.uniforms.grd.value.copy(new _e().fromArray(de.fog))}if(ln(U?0:C,X),g.color&&ee>0&&X<.25){let pe=Math.max(0,Math.min(1,X/.25));g.color.setRGB(1,.55+.45*pe,.35+.65*pe)}if(!U){zt=(zt+1)%te;let pe=0;for(let Qe=0;Qe<te&&pe<1;Qe++){let ke=h[(zt+Qe)%te];Ve(ke,x.x,x.z)&&pe++}Pe(x.x,x.z),Ae(x.x,x.z),Ze(x.x,x.z)}},o}var _S=[{id:"proxima",ar:"\u0628\u0631\u0648\u0643\u0633\u064A\u0645\u0627 \u0642\u0646\u0637\u0648\u0631\u0633",en:"Proxima Centauri",ra:[14,29,42.9],dec:[-62,40,46],d:4.2465,T:3042,R:.154,type:"M5.5V",note:["\u0623\u0642\u0631\u0628 \u0646\u062C\u0645 \u0644\u0644\u0634\u0645\u0633. \u0642\u0632\u0645 \u0623\u062D\u0645\u0631 \u062E\u0627\u0641\u062A.","The closest star to the Sun. A faint red dwarf."],planets:[{n:"Proxima d",a:.0288,P:5.12,m:"\u2265 0.26",kind:"rock",rad:.9},{n:"Proxima b",a:.0485,P:11.19,m:"\u2265 1.07",kind:"rock",rad:1.1,hz:1}]},{id:"acen",ar:"\u0623\u0644\u0641\u0627 \u0642\u0646\u0637\u0648\u0631\u0633 A",en:"Alpha Centauri A",ra:[14,39,36.5],dec:[-60,50,2],d:4.367,T:5790,R:1.22,type:"G2V",note:["\u0646\u062C\u0645 \u0634\u0628\u064A\u0647 \u0628\u0627\u0644\u0634\u0645\u0633\u060C \u062C\u0632\u0621 \u0645\u0646 \u0646\u0638\u0627\u0645 \u062B\u0644\u0627\u062B\u064A (A \u0648B \u0648\u0628\u0631\u0648\u0643\u0633\u064A\u0645\u0627). \u0645\u0641\u064A\u0634 \u0643\u0648\u0627\u0643\u0628 \u0645\u0624\u0643\u062F\u0629 \u0644\u0647 \u0644\u062D\u062F \u062F\u0644\u0648\u0642\u062A\u064A.","A Sun-like star in a triple system (A, B and Proxima). No confirmed planets so far."],planets:[]},{id:"barnard",ar:"\u0646\u062C\u0645 \u0628\u0627\u0631\u0646\u0627\u0631\u062F",en:"Barnard's Star",ra:[17,57,48.5],dec:[4,41,36],d:5.96,T:3134,R:.187,type:"M4V",note:["\u0642\u0632\u0645 \u0623\u062D\u0645\u0631 \u0642\u062F\u064A\u0645\u060C \u0623\u0633\u0631\u0639 \u0646\u062C\u0645 \u062D\u0631\u0643\u0629 \u0638\u0627\u0647\u0631\u064A\u0629 \u0641\u064A \u0627\u0644\u0633\u0645\u0627.","An old red dwarf with the fastest apparent motion across the sky."],planets:[]},{id:"sirius",ar:"\u0627\u0644\u0634\u0639\u0631\u0649 \u0627\u0644\u064A\u0645\u0627\u0646\u064A\u0629",en:"Sirius",ra:[6,45,9],dec:[-16,42,58],d:8.6,T:9940,R:1.71,type:"A1V",note:["\u0623\u0644\u0645\u0639 \u0646\u062C\u0645 \u0641\u064A \u0633\u0645\u0627\u0621 \u0627\u0644\u0644\u064A\u0644. \u062D\u0648\u0627\u0644\u064A\u0647 \u0642\u0632\u0645 \u0623\u0628\u064A\u0636 \u0635\u063A\u064A\u0631 (Sirius B).","The brightest star in the night sky, with a white dwarf companion (Sirius B)."],planets:[]},{id:"vega",ar:"\u0627\u0644\u0646\u0633\u0631 \u0627\u0644\u0648\u0627\u0642\u0639 (\u0641\u064A\u062C\u0627)",en:"Vega",ra:[18,36,56.3],dec:[38,47,1],d:25.04,T:9602,R:2.36,type:"A0V",note:["\u0646\u062C\u0645 \u0623\u0632\u0631\u0642 \u0645\u0628\u064A\u0651\u0636 \u0628\u064A\u0644\u0641 \u0628\u0633\u0631\u0639\u0629 \u0643\u0628\u064A\u0631\u0629\u060C \u0643\u0627\u0646 \u0646\u062C\u0645 \u0627\u0644\u0642\u0637\u0628 \u0642\u0628\u0644 \u0622\u0644\u0627\u0641 \u0627\u0644\u0633\u0646\u064A\u0646.","A fast-spinning blue-white star, once the pole star and a future one."],planets:[]},{id:"trappist",ar:"\u062A\u0631\u0627\u0628\u064A\u0633\u062A-1",en:"TRAPPIST-1",ra:[23,6,29.4],dec:[-5,2,29],d:40.7,T:2566,R:.119,type:"M8V",note:["\u0642\u0632\u0645 \u0623\u062D\u0645\u0631 \u0628\u0627\u0631\u062F\u060C \u062D\u0648\u0627\u0644\u064A\u0647 7 \u0643\u0648\u0627\u0643\u0628 \u0635\u062E\u0631\u064A\u0629 \u0628\u062D\u062C\u0645 \u0627\u0644\u0623\u0631\u0636 \u062A\u0642\u0631\u064A\u0628\u0627. 3 \u0623\u0648 4 \u0645\u0646\u0647\u0627 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0627\u0644\u062D\u0629 \u0644\u0644\u062D\u064A\u0627\u0629 (e \u0648f \u0648g\u060C \u0648\u0628\u0639\u0636 \u0627\u0644\u062A\u0642\u062F\u064A\u0631\u0627\u062A \u0628\u062A\u0636\u064A\u0641 d).","A cool red dwarf with 7 Earth-sized rocky planets, 3 or 4 of them in the habitable zone (e, f and g, some estimates add d)."],planets:[{n:"TRAPPIST-1 b",a:.01154,P:1.51,m:"1.37",kind:"hot",rad:1.1},{n:"TRAPPIST-1 c",a:.0158,P:2.42,m:"1.31",kind:"hot",rad:1.1},{n:"TRAPPIST-1 d",a:.02227,P:4.05,m:"0.39",kind:"rock",rad:.8},{n:"TRAPPIST-1 e",a:.02925,P:6.1,m:"0.69",kind:"rock",rad:.9,hz:1},{n:"TRAPPIST-1 f",a:.03849,P:9.21,m:"1.04",kind:"rock",rad:1.05,hz:1},{n:"TRAPPIST-1 g",a:.04683,P:12.35,m:"1.32",kind:"ice",rad:1.13,hz:1},{n:"TRAPPIST-1 h",a:.06189,P:18.77,m:"0.33",kind:"ice",rad:.76}]},{id:"51peg",ar:"51 \u0627\u0644\u0641\u0631\u0633 \u0627\u0644\u0623\u0639\u0638\u0645",en:"51 Pegasi",ra:[22,57,28],dec:[20,46,8],d:50.9,T:5790,R:1.27,type:"G2IV",note:["\u0623\u0648\u0644 \u0646\u062C\u0645 \u0634\u0628\u064A\u0647 \u0628\u0627\u0644\u0634\u0645\u0633 \u0627\u062A\u0623\u0643\u062F \u0625\u0646 \u062D\u0648\u0627\u0644\u064A\u0647 \u0643\u0648\u0643\u0628 (1995\u060C \u062C\u0627\u0626\u0632\u0629 \u0646\u0648\u0628\u0644 2019).","The first Sun-like star confirmed to host a planet (1995, Nobel Prize 2019)."],planets:[{n:"51 Pegasi b",a:.0527,P:4.231,m:"\u2265 150 (0.47 Jupiter)",kind:"hotjup",rad:3.2}]}],xS={rock:["\u0635\u062E\u0631\u064A","Rocky"],hot:["\u0635\u062E\u0631\u064A \u062D\u0627\u0631 \u062C\u062F\u0627","Hot rocky"],ice:["\u0635\u062E\u0631\u064A \u0628\u0627\u0631\u062F","Cold rocky"],hotjup:["\u0645\u0634\u062A\u0631\u064A \u062D\u0627\u0631 (\u0639\u0645\u0644\u0627\u0642 \u063A\u0627\u0632\u064A)","Hot Jupiter (gas giant)"]},s0=Math.PI/180;function r0(i){let e=i/100,t,n,s;return t=e<=66?255:Math.max(0,Math.min(255,329.7*Math.pow(e-60,-.1332))),n=e<=66?Math.max(0,Math.min(255,99.47*Math.log(e)-161.1)):Math.max(0,Math.min(255,288.1*Math.pow(e-60,-.0755))),s=e>=66?255:e<=19?0:Math.max(0,Math.min(255,138.5*Math.log(e-10)-305)),new _e(t/255,n/255,s/255)}function yS(){let i=document.createElement("canvas");i.width=i.height=128;let e=i.getContext("2d"),t=e.createRadialGradient(64,64,0,64,64,64);return t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.15,"rgba(255,255,255,0.7)"),t.addColorStop(.45,"rgba(255,255,255,0.15)"),t.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),new fi(i)}function vS(i,e){let t=document.createElement("canvas");t.width=256,t.height=128;let n=t.getContext("2d"),s=e*9301+49297,r=()=>(s=(s*9301+49297)%233280,s/233280),a={rock:[[70,110,150],[90,130,80],[150,120,80]],hot:[[170,90,50],[120,70,50],[200,130,70]],ice:[[200,215,235],[150,175,210],[230,235,245]],hotjup:[[210,110,60],[170,70,45],[240,170,100]]}[i];n.fillStyle="rgb("+a[0]+")",n.fillRect(0,0,256,128);for(let c=0;c<(i==="hotjup"?26:90);c++){let l=a[1+Math.floor(r()*2)];n.fillStyle="rgba("+l+","+(.25+r()*.4)+")",i==="hotjup"?n.fillRect(0,r()*128,256,2+r()*9):(n.beginPath(),n.ellipse(r()*256,r()*128,6+r()*26,3+r()*13,r()*3,0,6.3),n.fill())}let o=new fi(t);return o.colorSpace=Dt,o.wrapS=Fn,o}function a0(i){let{renderer:e,camera:t,isMobile:n}=i,s=new ms,r={active:!1,scene:s,mode:"galaxy"},a=.6,o=.75,c=95,l=new P,u="galaxy",d=null,h=[],f=[],g=[],y=null,p=null,m=[],x=null,E=new P,v=new P,w=new P,T=0,_=0,M=null,I=0,R=1,D=null,F=null,H=he=>document.getElementById(he),L=()=>i.lang()==="en",G=he=>he[L()?1:0],K=H("gxlabels");D=yS();function j(){K.innerHTML="",g=[]}function ce(he,Ue,ve,Ke){let et=document.createElement(Ke?"button":"div");et.className="gl "+(ve||""),et.textContent=he,Ke&&(et.onclick=Ke),K.appendChild(et),g.push({b:et,pos:Ue,text:he})}function Q(){for(let he of f)s.remove(he),he.traverse&&he.traverse(Ue=>{Ue.geometry&&Ue.geometry.dispose(),Ue.material&&(Ue.material.map&&Ue.material.map!==D&&Ue.material.map.dispose(),Ue.material.dispose())});f=[]}let te=he=>(s.add(he),f.push(he),he);function fe(){if(i.makeStars){for(let he of i.makeStars())he.material&&(he.material.fog=!1),s.add(he),h.push(he);i.setStarVis(1)}}function Ne(){for(let he of h)s.remove(he);h=[]}function Ve(){return(Math.random()+Math.random()+Math.random()-1.5)/1.5}function re(){Q(),j(),u="galaxy",d=null;let he=n?14e3:42e3,Ue=new Float32Array(he*3),ve=new Float32Array(he*3),Ke=new _e(1,.86,.6),et=new _e(.55,.7,1),Mt=new _e(1,.45,.6);for(let nt=0;nt<he;nt++){let Te,kt,We,Ze=new _e;if(nt<he*.18){let S=Math.abs(Ve())*7+.3,V=Math.random()*6.283,ue=Math.acos(2*Math.random()-1);Te=S*Math.sin(ue)*Math.cos(V),We=S*Math.sin(ue)*Math.sin(V),kt=S*Math.cos(ue)*.55,Ze.copy(Ke).lerp(new _e(1,1,1),.3)}else{let S=nt%4,V=Math.pow(Math.random(),.62)*52+2,ue=S*Math.PI/2+V*.06+Ve()*(.28+.5*Math.min(1,V/60)*.4);Te=Math.cos(ue)*V,We=Math.sin(ue)*V,kt=Ve()*(.5*Math.exp(-V/18)+.12)*2,Ze.copy(Ke).lerp(et,Math.min(1,V/45)),Math.random()<.05&&Ze.copy(Mt)}Ue[nt*3]=Te,Ue[nt*3+1]=kt,Ue[nt*3+2]=We;let A=.55+Math.random()*.45;ve[nt*3]=Ze.r*A,ve[nt*3+1]=Ze.g*A,ve[nt*3+2]=Ze.b*A}let Lt=new At;Lt.setAttribute("position",new Nt(Ue,3)),Lt.setAttribute("color",new Nt(ve,3));let rt=new Yi(Lt,new qs({size:n?.55:.4,map:D,vertexColors:!0,transparent:!0,opacity:.9,depthWrite:!1,blending:nn,sizeAttenuation:!0}));te(rt);let B=new Si(new hi({map:D,color:16767392,blending:nn,depthWrite:!1,transparent:!0,opacity:.8}));B.scale.set(26,26,1),te(B);let Jt=new P(26,0,2),gt=new Si(new hi({map:D,color:16777215,blending:nn,depthWrite:!1,transparent:!0}));gt.position.copy(Jt),gt.scale.set(3.2,3.2,1),te(gt),ce(G(["\u0646\u062D\u0646 \u0647\u0646\u0627: \u0627\u0644\u0634\u0645\u0633","You are here: the Sun"]),Jt,"sun"),ce(G(["\u0645\u0631\u0643\u0632 \u0627\u0644\u0645\u062C\u0631\u0629 (\u062B\u0642\u0628 \u0623\u0633\u0648\u062F \u0647\u0627\u0626\u0644 Sgr A*)","Galactic centre (Sgr A*, supermassive black hole)"]),new P(0,0,0),""),l.set(0,0,0),c=105,a=.6,o=.8,r.info=G(["\u0645\u062C\u0631\u0629 \u062F\u0631\u0628 \u0627\u0644\u062A\u0628\u0627\u0646\u0629: \u062D\u0648\u0627\u0644\u064A 100,000 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629 \u0639\u0631\u0636\u0647\u0627. \u0627\u0644\u0634\u0645\u0633 \u0639\u0644\u0649 \u0628\u0639\u062F \u062D\u0648\u0627\u0644\u064A 26,000 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629 \u0645\u0646 \u0627\u0644\u0645\u0631\u0643\u0632. \u0627\u0644\u0631\u0633\u0645 \u062A\u062E\u0637\u064A\u0637\u064A \u0645\u0648\u0644\u0651\u062F \u0628\u0627\u0644\u0643\u0648\u062F (\u0645\u0634 \u062E\u0631\u064A\u0637\u0629 \u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0643\u0644 \u0646\u062C\u0645)\u060C \u0644\u0643\u0646 \u0627\u0644\u0623\u0628\u0639\u0627\u062F \u062D\u0642\u064A\u0642\u064A\u0629.","The Milky Way: about 100,000 light-years across. The Sun is about 26,000 light-years from the centre. This picture is a procedural illustration, not a real star-by-star map, but the dimensions are real."]),r.onStage&&r.onStage()}function Ee(he){let Ue=(he.ra[0]+he.ra[1]/60+he.ra[2]/3600)*15*s0,ve=(he.dec[0]<0||String(he.dec[0]).startsWith("-")?-1:1)*(Math.abs(he.dec[0])+he.dec[1]/60+he.dec[2]/3600)*s0,Ke=Math.cos(ve)*Math.cos(Ue),et=Math.cos(ve)*Math.sin(Ue),Mt=Math.sin(ve);return new P(Ke,Mt,-et).multiplyScalar(he.d)}function Be(){Q(),j(),u="near",d=null;let he=new Si(new hi({map:D,color:16773824,blending:nn,depthWrite:!1,transparent:!0}));he.scale.set(3,3,1),te(he),ce(G(["\u0627\u0644\u0634\u0645\u0633","Sun"]),new P(0,0,0),"sun");for(let Ue of[10,20,30,40,50]){let ve=[];for(let et=0;et<=96;et++){let Mt=et/96*6.283;ve.push(new P(Math.cos(Mt)*Ue,0,Math.sin(Mt)*Ue))}let Ke=new di(new At().setFromPoints(ve),new Kn({color:3829672,transparent:!0,opacity:.35}));te(Ke),ce(Ue+" "+G(["\u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629","ly"]),new P(Ue,0,0),"ring")}for(let Ue of _S){let ve=Ee(Ue);Ue._p=ve;let Ke=new Si(new hi({map:D,color:r0(Ue.T),blending:nn,depthWrite:!1,transparent:!0}));Ke.position.copy(ve),Ke.scale.set(2.2+Math.min(2.5,Ue.R),2.2+Math.min(2.5,Ue.R),1),te(Ke);let et=new di(new At().setFromPoints([new P(0,0,0),ve]),new Kn({color:7321343,transparent:!0,opacity:.18}));te(et),ce(G([Ue.ar,Ue.en])+" \xB7 "+Ue.d.toFixed(1)+" "+G(["\u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629","ly"]),ve,"star",()=>je(Ue))}l.set(0,0,0),c=75,a=.5,o=.55,r.info=G(["\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u062C\u0648\u0627\u0631: \u0645\u0648\u0627\u0642\u0639 \u062D\u0642\u064A\u0642\u064A\u0629 \u0641\u064A 3D (\u0627\u0644\u0627\u062A\u062C\u0627\u0647 \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0645\u0646 \u0627\u0644\u0643\u062A\u0627\u0644\u0648\u062C\u0627\u062A). \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0646\u062C\u0645 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641 \u0645\u0639\u0644\u0648\u0645\u0627\u062A\u0647 \u0648\u062A\u0633\u0627\u0641\u0631 \u0644\u0647.","Neighbourhood chart: real 3D positions (direction and distance from star catalogues). Tap a star to see its facts and travel there."]),M=null,Pe(null),r.onStage&&r.onStage()}function je(he){M=he,Pe(he)}function Pe(he){let Ue=H("gxcard");if(!he){Ue.classList.remove("open");return}let ve=L(),Ke="<b>"+G([he.ar,he.en])+"</b><span>"+he.type+" \xB7 "+he.T.toLocaleString("en")+" K \xB7 "+(ve?"radius ":"\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631 ")+he.R+" "+(ve?"Sun":"\u0634\u0645\u0633")+"</span><span>"+(ve?"Distance: ":"\u0627\u0644\u0645\u0633\u0627\u0641\u0629: ")+he.d+(ve?" light-years (light takes ":" \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629 (\u0627\u0644\u0636\u0648\u0621 \u0628\u064A\u0627\u062E\u062F ")+he.d+(ve?" years)":" \u0633\u0646\u0629)")+"</span><p>"+G(he.note)+"</p><span>"+(ve?"Confirmed planets: ":"\u0643\u0648\u0627\u0643\u0628 \u0645\u0624\u0643\u062F\u0629: ")+he.planets.length+'</span><button id="gxgo" class="gxbtn">'+(ve?"Travel there":"\u0633\u0627\u0641\u0631 \u0644\u0647\u0646\u0627\u0643")+"</button>";Ue.innerHTML=Ke,Ue.classList.add("open"),H("gxgo").onclick=()=>ot(he)}function ot(he){Q(),j(),u="system",d=he,M=null,Pe(null),m=[],x=null;let Ue=r0(he.T),ve=5*Math.pow(Math.max(he.R,.12),.35)*1.4,Ke=he.planets.length?Math.max(...he.planets.map(rt=>rt.a)):.05;R=he.planets.length?170/Ke:60;let et=new tt(new mn(ve,48,32),new sn({color:Ue.clone().multiplyScalar(1.6)}));te(et);let Mt=new Si(new hi({map:D,color:Ue,blending:nn,depthWrite:!1,transparent:!0,opacity:.9}));Mt.scale.set(ve*9,ve*9,1),te(Mt),F=new ws(Ue,4.5,0,0),te(F);let Lt=new Sr(2241348,.5);te(Lt),he.planets.forEach((rt,B)=>{let Jt=rt.a*R,gt=new tt(new mn(rt.rad*1.1,40,28),new Wt({map:vS(rt.kind,B+3+he.id.length),roughness:.9,metalness:0})),nt=B*1.7;gt.position.set(Math.cos(nt)*Jt,0,Math.sin(nt)*Jt),te(gt);let Te=[];for(let kt=0;kt<=128;kt++){let We=kt/128*6.283;Te.push(new P(Math.cos(We)*Jt,0,Math.sin(We)*Jt))}te(new di(new At().setFromPoints(Te),new Kn({color:rt.hz?5822093:4880816,transparent:!0,opacity:.45}))),m.push({p:rt,m:gt,r:Jt,ph:nt,w:2*Math.PI/(rt.P*4)})}),v.set(0,R*Ke*.25+20,R*Ke*1.5+50),w.set(0,0,0),T=0,_=Math.atan2(-v.y,v.z),r.sysInfo=he,Bt(),r.onStage&&r.onStage(),r.onSystem&&r.onSystem(he.id),i.setStarVis(1)}function Bt(){let he=H("gxbar"),Ue=L(),ve="";m.forEach((Ke,et)=>{ve+='<button data-i="'+et+'">'+Ke.p.n+"</button>"}),m.length||(ve='<span class="gxnote">'+(Ue?"No confirmed planets known for this star.":"\u0645\u0641\u064A\u0634 \u0643\u0648\u0627\u0643\u0628 \u0645\u0624\u0643\u062F\u0629 \u0644\u0646\u062C\u0645 \u062F\u0647 \u0644\u062D\u062F \u062F\u0644\u0648\u0642\u062A\u064A.")+"</span>"),he.innerHTML=ve,he.querySelectorAll("button").forEach(Ke=>Ke.onclick=()=>$e(+Ke.dataset.i))}function $e(he){let Ue=m[he];x=Ue,w.set(0,0,0);let ve=Ue.p.rad*1.1;E.set(ve*4.5,ve*1.6,ve*4.5);let Ke=L(),et=Ue.p,Mt=H("gxcard");Mt.innerHTML="<b>"+et.n+"</b><span>"+G(xS[et.kind])+(et.hz?Ke?" \xB7 in the habitable zone":" \xB7 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0627\u0644\u062D\u0629 \u0644\u0644\u062D\u064A\u0627\u0629":"")+"</span><span>"+(Ke?"Orbit: ":"\u0627\u0644\u0645\u062F\u0627\u0631: ")+et.a+" AU \xB7 "+(Ke?"year ":"\u0627\u0644\u0633\u0646\u0629 ")+et.P+(Ke?" Earth days":" \u064A\u0648\u0645 \u0623\u0631\u0636\u064A")+"</span><span>"+(Ke?"Mass: ":"\u0627\u0644\u0643\u062A\u0644\u0629: ")+et.m+(Ke?" Earth masses":" \u0643\u062A\u0644\u0629 \u0623\u0631\u0636\u064A\u0629")+"</span><small>"+(Ke?"Look and sizes are illustrative: only orbit, period and mass are measured. Nobody has seen the surface.":"\u0627\u0644\u0634\u0643\u0644 \u0648\u0627\u0644\u062D\u062C\u0645 \u062A\u0642\u0631\u064A\u0628\u064A: \u0627\u0644\u0645\u062F\u0627\u0631 \u0648\u0627\u0644\u0641\u062A\u0631\u0629 \u0648\u0627\u0644\u0643\u062A\u0644\u0629 \u0628\u0633 \u0647\u064A \u0627\u0644\u0645\u0642\u0627\u0633\u0629. \u0645\u062D\u062F\u0634 \u0634\u0627\u0641 \u0627\u0644\u0633\u0637\u062D.")+"</small>",Mt.classList.add("open"),r.onPlanet&&r.onPlanet(et.hz?1:0)}let It=null;function ht(){let he=Math.cos(o)*Math.sin(a),Ue=Math.sin(o),ve=Math.cos(o)*Math.cos(a);return new P(he,Ue,ve)}r.zoom=he=>{c=Math.max(u==="galaxy"?15:4,Math.min(u==="galaxy"?260:140,c*he))},r.enter=()=>{r.active=!0,s.background=new _e(4),fe(),document.body.classList.add("gx"),re(),It=he=>{u!=="system"&&r.zoom(he.deltaY>0?1.1:.9)},e.domElement.addEventListener("wheel",It,{passive:!0}),H("gx").classList.add("open")},r.exit=()=>{r.active=!1,Q(),j(),Ne(),document.body.classList.remove("gx"),H("gx").classList.remove("open"),H("gxcard").classList.remove("open"),It&&e.domElement.removeEventListener("wheel",It)},r.stage=()=>u,r.showGalaxy=re,r.showNear=Be,r.sys=()=>d;let lt=new P;function on(){let he=innerWidth,Ue=innerHeight;for(let ve of g){lt.copy(ve.pos).project(t);let Ke=lt.z<1&&lt.z>-1&&Math.abs(lt.x)<1.1&&Math.abs(lt.y)<1.1;ve.b.style.display=Ke?"block":"none",Ke&&(ve.b.style.transform="translate("+((lt.x*.5+.5)*he).toFixed(0)+"px,"+((-lt.y*.5+.5)*Ue).toFixed(0)+"px) translate(-50%,-120%)")}}return r.update=he=>{I+=he;let Ue=i.takeLook(),ve=i.input.keys;for(let Ke of h)Ke.position.copy(t.position);if(u!=="system")a-=Ue.yaw*.9,o=Math.max(-1.45,Math.min(1.45,o+Ue.pitch*.9)),(ve.KeyW||ve.ArrowUp)&&r.zoom(1-he*1.2),(ve.KeyS||ve.ArrowDown)&&r.zoom(1+he*1.2),ve.KeyA&&(a+=he),ve.KeyD&&(a-=he),u==="galaxy"&&(a+=he*.02),t.position.copy(l).addScaledVector(ht(),c),t.lookAt(l),t.near=.1,t.far=2e3,t.updateProjectionMatrix();else{for(let rt of m){let B=rt.ph+I*rt.w;rt.m.position.set(Math.cos(B)*rt.r,0,Math.sin(B)*rt.r),rt.m.rotation.y+=he*.3}T-=Ue.yaw*.32,_=Math.max(-1.5,Math.min(1.5,_-Ue.pitch*.32));let Ke=new P(0,0,-1).applyEuler(new un(_,T,0,"YXZ")),et=new P(1,0,0).applyEuler(new un(0,T,0)),Mt=new P,Lt=i.input.joy||{x:0,y:0};if((ve.KeyW||ve.ArrowUp)&&Mt.add(Ke),(ve.KeyS||ve.ArrowDown)&&Mt.sub(Ke),(ve.KeyD||ve.ArrowRight)&&Mt.add(et),(ve.KeyA||ve.ArrowLeft)&&Mt.sub(et),(ve.KeyR||ve.Space)&&(Mt.y+=1),(ve.KeyF||ve.KeyC)&&(Mt.y-=1),Mt.addScaledVector(et,Lt.x).addScaledVector(Ke,-Lt.y),Mt.lengthSq()>.01){x=null;let rt=(ve.ShiftLeft||ve.ShiftRight||i.input.hold&&i.input.hold.boost?5:1)*R*.35;w.addScaledVector(Mt.normalize(),rt*he*3)}if(w.multiplyScalar(Math.exp(-1.6*he)),x){let rt=x.m.position,B=lt.copy(rt).add(E);v.lerp(B,Math.min(1,he*2.2)),t.position.copy(v),t.lookAt(rt);let Jt=new Je().lookAt(v,rt,new P(0,1,0)),gt=new jt().setFromRotationMatrix(Jt),nt=new un().setFromQuaternion(gt,"YXZ");T=nt.y,_=nt.x}else v.addScaledVector(w,he),t.position.copy(v),t.quaternion.setFromEuler(new un(_,T,0,"YXZ"));t.near=.05,t.far=1e5,t.updateProjectionMatrix()}on()},r.leaveSystem=()=>{Be()},r}var MS=["mercury","venus","earth","mars","jupiter","saturn","uranus","neptune"],SS=["io","europa","ganymede","callisto"],bS={sun:["\u0627\u0644\u0634\u0645\u0633","Sun"],mercury:["\u0639\u0637\u0627\u0631\u062F","Mercury"],venus:["\u0627\u0644\u0632\u0647\u0631\u0629","Venus"],earth:["\u0627\u0644\u0623\u0631\u0636","Earth"],moon:["\u0627\u0644\u0642\u0645\u0631","Moon"],mars:["\u0627\u0644\u0645\u0631\u064A\u062E","Mars"],jupiter:["\u0627\u0644\u0645\u0634\u062A\u0631\u064A","Jupiter"],saturn:["\u0632\u062D\u0644","Saturn"],uranus:["\u0623\u0648\u0631\u0627\u0646\u0648\u0633","Uranus"],neptune:["\u0646\u0628\u062A\u0648\u0646","Neptune"],io:["\u0622\u064A\u0648","Io"],europa:["\u064A\u0648\u0631\u0648\u0628\u0627","Europa"],ganymede:["\u062C\u0627\u0646\u064A\u0645\u064A\u062F","Ganymede"],callisto:["\u0643\u0627\u0644\u064A\u0633\u062A\u0648","Callisto"],titan:["\u062A\u064A\u062A\u0627\u0646","Titan"]},o0={moon:["\u062C\u0627\u0630\u0628\u064A\u0629 \u0627\u0644\u0642\u0645\u0631 \u0643\u0627\u0645 \u0641\u064A \u0627\u0644\u0645\u064A\u0629 \u0645\u0646 \u062C\u0627\u0630\u0628\u064A\u0629 \u0627\u0644\u0623\u0631\u0636\u061F","Moon gravity is what percent of Earth gravity?",["16%","38%","50%"],["16%","38%","50%"],0],mars:["\u0627\u0644\u064A\u0648\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0631\u064A\u062E (\u0633\u0648\u0644) \u0645\u062F\u062A\u0647 \u0643\u0627\u0645\u061F","How long is a day (sol) on Mars?",["12 \u0633\u0627\u0639\u0629","24 \u0633\u0627\u0639\u0629 \u064839 \u062F\u0642\u064A\u0642\u0629","30 \u0633\u0627\u0639\u0629"],["12 hours","24 h 39 min","30 hours"],1],venus:["\u0644\u064A\u0647 \u0627\u0644\u0632\u0647\u0631\u0629 \u0623\u0633\u062E\u0646 \u0645\u0646 \u0639\u0637\u0627\u0631\u062F \u0631\u063A\u0645 \u0625\u0646\u0647\u0627 \u0623\u0628\u0639\u062F\u061F","Why is Venus hotter than Mercury though farther from the Sun?",["\u063A\u0644\u0627\u0641 \u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646 \u0628\u064A\u062D\u0628\u0633 \u0627\u0644\u062D\u0631\u0627\u0631\u0629","\u0644\u0623\u0646\u0647\u0627 \u0623\u0642\u0631\u0628 \u0644\u0644\u0634\u0645\u0633","\u0645\u0641\u064A\u0647\u0627\u0634 \u0633\u062D\u0628"],["A thick CO2 atmosphere traps heat","It is closer to the Sun","It has no clouds"],0],earth:["\u0627\u0644\u0644\u0641\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0644\u0644\u0623\u0631\u0636 \u062D\u0648\u0627\u0644\u064A\u0646 \u0627\u0644\u0646\u062C\u0648\u0645 \u0628\u062A\u0627\u062E\u062F \u0643\u0627\u0645\u061F","One real spin of Earth relative to the stars takes?",["24 \u0633\u0627\u0639\u0629 \u0628\u0627\u0644\u0638\u0628\u0637","23 \u0633\u0627\u0639\u0629 \u064856 \u062F\u0642\u064A\u0642\u0629","25 \u0633\u0627\u0639\u0629"],["Exactly 24 hours","23 h 56 min","25 hours"],1],titan:["\u0625\u064A\u0647 \u0627\u0644\u0633\u0627\u0626\u0644 \u0641\u064A \u0628\u062D\u064A\u0631\u0627\u062A \u062A\u064A\u062A\u0627\u0646\u061F","What liquid fills the lakes on Titan?",["\u0645\u064A\u0647","\u0645\u064A\u062B\u0627\u0646 \u0648\u0625\u064A\u062B\u0627\u0646","\u0628\u062A\u0631\u0648\u0644"],["Water","Methane and ethane","Oil"],1],mercury:["\u0645\u0646 \u0634\u0631\u0648\u0642 \u0634\u0645\u0633 \u0644\u0634\u0631\u0648\u0642 \u0627\u0644\u0644\u064A \u0628\u0639\u062F\u0647 \u0639\u0644\u0649 \u0639\u0637\u0627\u0631\u062F\u061F","Sunrise to sunrise on Mercury takes?",["24 \u0633\u0627\u0639\u0629","88 \u064A\u0648\u0645","\u062D\u0648\u0627\u0644\u064A 176 \u064A\u0648\u0645"],["24 hours","88 days","about 176 days"],2],io:["\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u062E\u0644\u0651\u064A \u0622\u064A\u0648 \u0623\u0646\u0634\u0637 \u0628\u0631\u0643\u0627\u0646\u064A\u064B\u0627\u061F","What makes Io so volcanic?",["\u0634\u062F \u062C\u0627\u0630\u0628\u064A\u0629 \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0628\u064A\u0633\u062E\u0651\u0646\u0647 \u0645\u0646 \u062C\u0648\u0647","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0634\u0645\u0633","\u0627\u0635\u0637\u062F\u0627\u0645 \u0646\u064A\u0627\u0632\u0643"],["Jupiter's tides heat it from inside","Sunlight","Meteor impacts"],0],europa:["\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u062A\u062D\u062A \u062A\u0644\u062C \u064A\u0648\u0631\u0648\u0628\u0627\u061F","What lies under Europa\u2019s ice?",["\u0645\u062D\u064A\u0637 \u0645\u064A\u0647 \u0645\u0627\u0644\u062D\u0629","\u062D\u0645\u0645","\u0645\u0641\u064A\u0634 \u062D\u0627\u062C\u0629"],["A salt-water ocean","Lava","Nothing"],0],ganymede:["\u062C\u0627\u0646\u064A\u0645\u064A\u062F \u0623\u0643\u0628\u0631 \u0645\u0646 \u0623\u064A \u0643\u0648\u0643\u0628\u061F","Ganymede is larger than which planet?",["\u0639\u0637\u0627\u0631\u062F","\u0627\u0644\u0645\u0631\u064A\u062E","\u0627\u0644\u0623\u0631\u0636"],["Mercury","Mars","Earth"],0],callisto:["\u0633\u0637\u062D \u0643\u0627\u0644\u064A\u0633\u062A\u0648 \u0645\u0644\u064A\u0627\u0646 \u0625\u064A\u0647\u061F","Callisto\u2019s surface is covered with?",["\u0641\u0648\u0647\u0627\u062A \u0642\u062F\u064A\u0645\u0629","\u0628\u0631\u0627\u0643\u064A\u0646 \u0646\u0634\u0637\u0629","\u0645\u062D\u064A\u0637\u0627\u062A"],["Ancient craters","Active volcanoes","Oceans"],0],jupiter:["\u064A\u0648\u0645 \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0645\u062F\u062A\u0647\u061F","A Jupiter day lasts?",["9 \u0633\u0627\u0639\u0627\u062A \u064855 \u062F\u0642\u064A\u0642\u0629","24 \u0633\u0627\u0639\u0629","17 \u0633\u0627\u0639\u0629"],["9 h 55 min","24 hours","17 hours"],0],saturn:["\u0643\u062B\u0627\u0641\u0629 \u0632\u062D\u0644 \u0645\u0642\u0627\u0631\u0646\u0629 \u0628\u0627\u0644\u0645\u064A\u0647\u061F","Saturn\u2019s density compared to water?",["\u0623\u0642\u0644","\u0623\u0643\u0628\u0631","\u0646\u0641\u0633\u0647\u0627"],["Lower","Higher","The same"],0],uranus:["\u0645\u064A\u0644 \u0645\u062D\u0648\u0631 \u0623\u0648\u0631\u0627\u0646\u0648\u0633 \u062D\u0648\u0627\u0644\u064A\u061F","Uranus\u2019 axial tilt is about?",["98 \u062F\u0631\u062C\u0629","23 \u062F\u0631\u062C\u0629","\u0635\u0641\u0631"],["98 degrees","23 degrees","Zero"],0],neptune:["\u0633\u0646\u0629 \u0646\u0628\u062A\u0648\u0646 \u062A\u0633\u0627\u0648\u064A \u062D\u0648\u0627\u0644\u064A\u061F","A Neptune year is about?",["165 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629","84 \u0633\u0646\u0629","30 \u0633\u0646\u0629"],["165 Earth years","84 years","30 years"],0]},sf=i=>new Set([...i.vis,...i.land]).size,c0=[["first_land",["\u0623\u0648\u0644 \u0647\u0628\u0648\u0637","First landing"],i=>i.land.length>=1],["moon",["\u0645\u0634\u064A\u062A \u0639\u0644\u0649 \u0627\u0644\u0642\u0645\u0631","Walked on the Moon"],i=>i.land.includes("moon")],["mars",["\u0632\u0631\u062A \u0627\u0644\u0645\u0631\u064A\u062E","Visited Mars"],i=>i.land.includes("mars")],["venus",["\u0646\u0632\u0644\u062A \u062C\u062D\u064A\u0645 \u0627\u0644\u0632\u0647\u0631\u0629","Braved Venus"],i=>i.land.includes("venus")],["titan",["\u0641\u0648\u0642 \u0628\u062D\u064A\u0631\u0627\u062A \u062A\u064A\u062A\u0627\u0646","Titan explorer"],i=>i.land.includes("titan")],["storm",["\u0634\u0641\u062A \u0639\u0627\u0635\u0641\u0629","Weathered a storm"],i=>i.ev.includes("storm")],["aurora",["\u0634\u0641\u062A \u0627\u0644\u0634\u0641\u0642","Chased the aurora"],i=>i.ev.includes("aurora")],["eclipse",["\u0634\u0641\u062A \u0643\u0633\u0648\u0641 \u0627\u0644\u0634\u0645\u0633","Saw a solar eclipse"],i=>i.ev.includes("eclipse")],["meteors",["\u0632\u062E\u0629 \u0634\u0647\u0628","Meteor shower"],i=>i.ev.includes("meteors")],["photo",["\u0645\u0635\u0648\u0651\u0631 \u0627\u0644\u0641\u0636\u0627\u0621","Space photographer"],i=>i.ev.includes("photo")],["fast",["\u0633\u0627\u0641\u0631\u062A \u0641\u064A \u0627\u0644\u0632\u0645\u0646","Time traveller"],i=>i.ev.includes("fast")],["quiz",["\u0639\u0627\u0644\u0650\u0645 \u0635\u063A\u064A\u0631 (3 \u0625\u062C\u0627\u0628\u0627\u062A \u0635\u062D)","Young scientist (3 right answers)"],i=>i.quizOk>=3],["x10",["\u0627\u0633\u062A\u0643\u0634\u0641\u062A 10 \u0623\u062C\u0631\u0627\u0645","Explored 10 bodies"],i=>sf(i)>=10],["samp10",["\u062C\u0627\u0645\u0639 \u0639\u064A\u0646\u0627\u062A (10)","Sample collector (10)"],i=>i.samp>=10],["flag",["\u0631\u0641\u0639\u062A \u0639\u0644\u0645\u0643","Flag planter"],i=>i.flags>=1],["galaxy",["\u062E\u0631\u062C\u062A \u0645\u0646 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629","Left the Solar System"],i=>i.sys.length>=1],["trap",["\u0648\u0635\u0644\u062A \u062A\u0631\u0627\u0628\u064A\u0633\u062A-1","Reached TRAPPIST-1"],i=>i.sys.includes("trappist")],["hz",["\u0643\u0648\u0643\u0628 \u0641\u064A \u0627\u0644\u0645\u0646\u0637\u0642\u0629 \u0627\u0644\u0635\u0627\u0644\u062D\u0629 \u0644\u0644\u062D\u064A\u0627\u0629","Habitable-zone world"],i=>i.hz>=1]],u0=[["m1",["\u0627\u0647\u0628\u0637 \u0639\u0644\u0649 3 \u0623\u062C\u0631\u0627\u0645 \u0645\u062E\u062A\u0644\u0641\u0629","Land on 3 different bodies"],i=>[Math.min(3,i.land.length),3]],["m2",["\u0632\u0648\u0631 \u0627\u0644\u0643\u0648\u0627\u0643\u0628 \u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u0627\u0644\u062F\u0627\u062E\u0644\u064A\u0629","Visit the 4 inner planets"],i=>[["mercury","venus","earth","mars"].filter(e=>i.vis.includes(e)||i.land.includes(e)).length,4]],["m3",["\u0627\u0647\u0628\u0637 \u0639\u0644\u0649 \u0642\u0645\u0631 \u0645\u0646 \u0623\u0642\u0645\u0627\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A","Land on a moon of Jupiter"],i=>[SS.some(e=>i.land.includes(e))?1:0,1]],["m4",["\u0627\u062C\u0645\u0639 5 \u0639\u064A\u0646\u0627\u062A \u0645\u0646 \u0623\u0633\u0637\u062D \u0627\u0644\u0643\u0648\u0627\u0643\u0628","Collect 5 surface samples"],i=>[Math.min(5,i.samp),5]],["m5",["\u0627\u0631\u0641\u0639 \u0639\u0644\u0645\u0643 \u0639\u0644\u0649 3 \u0623\u0645\u0627\u0643\u0646","Plant your flag in 3 places"],i=>[Math.min(3,i.flags),3]],["m6",["\u0634\u0648\u0641 \u0627\u0644\u0634\u0641\u0642 \u0627\u0644\u0642\u0637\u0628\u064A","See an aurora"],i=>[i.ev.includes("aurora")?1:0,1]],["m7",["\u0634\u0648\u0641 \u0643\u0633\u0648\u0641 \u0644\u0644\u0634\u0645\u0633","Watch a solar eclipse"],i=>[i.ev.includes("eclipse")?1:0,1]],["m8",["\u062C\u0627\u0648\u0628 3 \u0623\u0633\u0626\u0644\u0629 \u0635\u062D","Answer 3 quiz questions correctly"],i=>[Math.min(3,i.quizOk),3]],["m9",["\u0633\u0627\u0641\u0631 \u0644\u0646\u062C\u0645 \u0628\u0631\u0627 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629","Travel to another star"],i=>[Math.min(1,i.sys.length),1]],["m10",["\u0632\u0648\u0631 3 \u0623\u0646\u0638\u0645\u0629 \u0646\u062C\u0645\u064A\u0629","Visit 3 star systems"],i=>[Math.min(3,i.sys.length),3]],["m11",["\u0632\u0648\u0631 \u0627\u0644\u0643\u0648\u0627\u0643\u0628 \u0627\u0644\u062B\u0645\u0627\u0646\u064A\u0629","Visit all 8 planets"],i=>[MS.filter(e=>i.vis.includes(e)||i.land.includes(e)).length,8]]],Ot,Iu=30,Lu=()=>{},Pu=()=>"ar",l0="ar",ES=()=>{try{let i=JSON.parse(localStorage.getItem("sg2"));if(i&&i.vis)return i}catch{}return{pts:0,vis:[],land:[],ev:[],done:[],quizDone:[],quizOk:0,quizN:0,samp:0,flags:0,sys:[],hz:0}},TS=()=>{try{localStorage.setItem("sg2",JSON.stringify(Ot))}catch{}},ai=()=>Pu()==="en",Qo=i=>i[ai()?1:0],Ai=i=>document.getElementById(i);function h0(){let i=Ai("gBadge");i&&(i.textContent=sf(Ot)+"/"+Iu)}function Ls(){for(let[i,e,t]of c0)!Ot.done.includes(i)&&t(Ot)&&(Ot.done.push(i),Ot.pts+=50,Lu((ai()?"Badge unlocked: ":"\u0634\u0627\u0631\u0629 \u062C\u062F\u064A\u062F\u0629: ")+Qo(e)+" +50"));for(let[i,e,t]of u0){let n=t(Ot);!Ot.done.includes(i)&&n[0]>=n[1]&&(Ot.done.push(i),Ot.pts+=100,Lu((ai()?"Mission complete: ":"\u0645\u0647\u0645\u0629 \u0627\u062A\u0646\u0641\u0630\u062A: ")+Qo(e)+" +100"))}TS(),h0()}var La=(i,e)=>Ot[i].includes(e)?!1:(Ot[i].push(e),!0),$o={init(i){Ot=ES(),Iu=i.total,Lu=i.toast,Pu=i.lang;let e=Ai("bGame");e.innerHTML=i.icon("trophy")+'<b id="gBadge"></b>',e.onclick=$o.toggle,Ai("gClose").onclick=()=>Ai("gpanel").classList.remove("open"),Ai("bQuiz").onclick=$o.quiz,h0(),setInterval(()=>{l0!==Pu()&&(l0=Pu(),Ai("gpanel").classList.contains("open")&&$o.render())},400)},onLand(i){La("land",i),Ls()},onVisit(i){La("vis",i)&&Ls()},onEvent(i){La("ev",i),Ls()},onPhoto(i){La("ev","photo"),i&&La("ev","photoaway"),Ls()},onSample(){Ot.samp++,Ot.pts+=10,Ls()},onFlag(){Ot.flags++,Ot.pts+=15,Ls()},onSystem(i){La("sys",i),Ls()},onPlanet(i){i&&(Ot.hz++,Ls())},toggle(){let i=Ai("gpanel");i.classList.contains("open")?i.classList.remove("open"):($o.render(),i.classList.add("open"))},render(){let i=sf(Ot),e=(n,s)=>'<div class="gb"><i style="width:'+Math.round(n/s*100)+'%"></i></div>',t='<div class="gh"><b>'+(ai()?"Explorer log":"\u0633\u062C\u0644 \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641")+"</b><span>"+Ot.pts+" "+(ai()?"pts":"\u0646\u0642\u0637\u0629")+"</span></div>";t+='<div class="gs">'+(ai()?"Bodies explored: ":"\u0623\u062C\u0631\u0627\u0645 \u0627\u0633\u062A\u0643\u0634\u0641\u062A\u0647\u0627: ")+i+" / "+Iu+e(i,Iu)+'</div><div class="gs">'+(ai()?"Samples: ":"\u0627\u0644\u0639\u064A\u0646\u0627\u062A: ")+Ot.samp+" \xB7 "+(ai()?"Flags: ":"\u0627\u0644\u0623\u0639\u0644\u0627\u0645: ")+Ot.flags+" \xB7 "+(ai()?"Star systems: ":"\u0623\u0646\u0638\u0645\u0629 \u0646\u062C\u0645\u064A\u0629: ")+Ot.sys.length+"</div>",t+="<h4>"+(ai()?"Missions":"\u0627\u0644\u0645\u0647\u0627\u0645")+"</h4>";for(let[n,s,r]of u0){let a=r(Ot),o=Ot.done.includes(n);t+='<div class="gm'+(o?" ok":"")+'"><span>'+Qo(s)+"</span><em>"+(o?"\u2713 +100":a[0]+"/"+a[1])+"</em>"+e(a[0],a[1])+"</div>"}t+="<h4>"+(ai()?"Badges":"\u0627\u0644\u0634\u0627\u0631\u0627\u062A")+'</h4><div class="gg">';for(let[n,s]of c0){let r=Ot.done.includes(n);t+='<div class="ga'+(r?" ok":"")+'"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg><span>'+Qo(s)+"</span></div>"}t+="</div><small>"+(ai()?"Progress is saved on this device.":"\u0627\u0644\u062A\u0642\u062F\u0645 \u0628\u064A\u062A\u062D\u0641\u0638 \u0639\u0644\u0649 \u062C\u0647\u0627\u0632\u0643.")+"</small>",Ai("gbody").innerHTML=t},quiz(){let i=window.__landedId,e=o0[i];if(!e){Lu(ai()?"No question for this place":"\u0645\u0641\u064A\u0634 \u0633\u0624\u0627\u0644 \u0644\u0644\u0645\u0643\u0627\u0646 \u062F\u0647");return}let t=Ai("gquiz"),n=ai(),s='<div class="qh"><b>'+(n?"Quiz":"\u0633\u0624\u0627\u0644 \u0633\u0631\u064A\u0639")+" \xB7 "+Qo(bS[i])+"</b></div><p>"+e[n?1:0]+'</p><div class="qo">';e[n?3:2].forEach((r,a)=>{s+='<button data-i="'+a+'">'+r+"</button>"}),s+='</div><div id="qres"></div><button id="qclose" class="qc">'+(n?"Close":"\u0625\u063A\u0644\u0627\u0642")+"</button>",t.innerHTML='<div class="qb">'+s+"</div>",t.classList.add("open"),t.querySelectorAll(".qo button").forEach(r=>r.onclick=()=>{let a=+r.dataset.i===e[4];t.querySelectorAll(".qo button").forEach(c=>{c.disabled=!0,+c.dataset.i===e[4]&&c.classList.add("right")}),a||r.classList.add("wrong"),Ot.quizN++;let o;a?(Ot.quizOk++,Ot.quizDone.includes(i)?o=n?"Correct (points already earned here)":"\u0635\u062D (\u062E\u062F\u062A \u0646\u0642\u0627\u0637\u0647 \u0642\u0628\u0644 \u0643\u062F\u0647)":(Ot.quizDone.push(i),Ot.pts+=20,o=n?"Correct! +20":"\u0635\u062D! +20")):o=n?"Not quite. The right answer is highlighted.":"\u0645\u0634 \u0628\u0627\u0644\u0638\u0628\u0637. \u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D \u0645\u062A\u0644\u0648\u0651\u0646\u0629.",Ai("qres").textContent=o,Ls()}),Ai("qclose").onclick=()=>t.classList.remove("open")},closeQuiz(){let i=Ai("gquiz");i&&i.classList.remove("open")},hasQuiz:i=>!!o0[i]},Jn=$o;var Du={"\u0631\u062D\u0644\u0629 \u0641\u064A \u0627\u0644\u0641\u0636\u0627\u0621 | Starship":"Space Journey | Starship","\u0631\u062D\u0644\u0629 \u0641\u064A \u0627\u0644\u0641\u0636\u0627\u0621":"Space Journey","\u0623\u0642\u0631\u0628 \u062C\u0633\u0645":"Nearest body",\u0627\u0644\u0627\u0631\u062A\u0641\u0627\u0639:"Altitude",\u0627\u0644\u062D\u0627\u0644\u0629:"Status",\u0625\u0628\u062D\u0627\u0631:"Cruising","\u0645\u0646 \u0627\u0644\u0634\u0645\u0633":"From the Sun","\u0636\u0648\u0621 \u0627\u0644\u0634\u0645\u0633 \u0628\u064A\u0648\u0635\u0644\u0643 \u0628\u0639\u062F":"Sunlight reaches you in",\u0627\u0644\u0633\u0631\u0639\u0629:"Speed","\u0627\u0633\u062D\u0628 \u0628\u0627\u0644\u0645\u0627\u0648\u0633 \u0623\u0648 \u0627\u0644\u0635\u0628\u0627\u0639 \u0644\u0644\u062A\u0648\u062C\u064A\u0647 \xB7 W A S D \u0644\u0644\u062D\u0631\u0643\u0629 \xB7 R / F \u0641\u0648\u0642 \u0648\u062A\u062D\u062A \xB7 Q / E \u0644\u0641\u0651 \xB7 Shift \u062A\u0639\u0632\u064A\u0632 \xB7 \u0645\u0633\u0627\u0641\u0629 \u0641\u0631\u0627\u0645\u0644 \xB7 \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0623\u064A \u0627\u0633\u0645 \u0639\u0634\u0627\u0646 \u062A\u0633\u0627\u0641\u0631 \u0644\u0647":"Drag with mouse or finger to steer \xB7 W A S D move \xB7 R / F up and down \xB7 Q / E roll \xB7 Shift boost \xB7 Space brake \xB7 Tap any name to travel there",\u0627\u0644\u0648\u062C\u0647\u0627\u062A:"Destinations","\u062C\u0648\u0644\u0629 \u0645\u0648\u062C\u0651\u0647\u0629":"Guided tour","\u0625\u0637\u0627\u0631 \u0627\u0644\u0645\u0631\u0643\u0628\u0629":"Cockpit frame","\u0625\u062E\u0641\u0627\u0621 \u0627\u0644\u0648\u0627\u062C\u0647\u0629":"Hide interface",\u0627\u0644\u0635\u0648\u062A:"Sound","\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629":"Fullscreen","\u0647\u0628\u0648\u0637 \u0639\u0644\u0649":"Land on",\u0647\u0628\u0648\u0637:"Land",\u0625\u0642\u0644\u0627\u0639:"Take off",\u0627\u0644\u062C\u0627\u0630\u0628\u064A\u0629:"Gravity","\u0627\u0644\u0636\u063A\u0637 \u0627\u0644\u062C\u0648\u064A":"Air pressure",\u0627\u0644\u062D\u0631\u0627\u0631\u0629:"Temperature",\u0627\u0644\u0631\u064A\u0627\u062D:"Wind","\u062D\u062C\u0645 \u0627\u0644\u0634\u0645\u0633":"Sun size","\u0627\u0631\u062A\u0641\u0627\u0639 \u0627\u0644\u0634\u0645\u0633":"Sun elevation","WASD \u062A\u0645\u0634\u0651\u064A \xB7 \u0645\u0633\u0627\u0641\u0629 \u0642\u0641\u0632 \xB7 Shift \u062C\u0631\u064A \xB7 T \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0648\u0642\u062A \xB7 Esc \u0625\u0642\u0644\u0627\u0639":"WASD walk/fly \xB7 Space jump/up \xB7 C down \xB7 Shift run/fast \xB7 T speed up time \xB7 Esc take off","\u0627\u062E\u062A\u0627\u0631 \u0648\u062C\u0647\u062A\u0643":"Choose your destination","\u0644\u0641 \u0627\u0644\u062A\u0644\u064A\u0641\u0648\u0646 \u0623\u0641\u0642\u064A":"Rotate your phone to landscape","\u0627\u0644\u0631\u062D\u0644\u0629 \u0623\u062D\u0644\u0649 \u0628\u0627\u0644\u0639\u0631\u0636. \u0644\u0648 \u0642\u0641\u0644 \u0627\u0644\u062A\u062F\u0648\u064A\u0631 \u0634\u063A\u0651\u0644\u0647 \u0645\u0646 \u0625\u0639\u062F\u0627\u062F\u0627\u062A \u0627\u0644\u062C\u0647\u0627\u0632.":"The journey is better in landscape. If rotation is locked, turn it on in device settings.","\u0643\u0645\u0651\u0644 \u0628\u0627\u0644\u0637\u0648\u0644":"Continue in portrait","\u0623\u0646\u062A \u062F\u0644\u0648\u0642\u062A\u064A \u0639\u0644\u0649 \u0645\u062A\u0646 \u0645\u0631\u0643\u0628\u0629 \u0641\u0636\u0627\u0626\u064A\u0629. \u0627\u0644\u0643\u0648\u0627\u0643\u0628 \u0641\u064A \u0623\u0645\u0627\u0643\u0646\u0647\u0627 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629\u060C \u0648\u0627\u0644\u0646\u062C\u0648\u0645 \u0645\u0646 \u0643\u062A\u0627\u0644\u0648\u062C \u0627\u0644\u0646\u062C\u0648\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u060C \u0648\u0627\u0644\u0645\u0648\u062F\u064A\u0644\u0627\u062A \u0645\u0646 \u0648\u0643\u0627\u0644\u0629 \u0646\u0627\u0633\u0627.":"You are now aboard a spaceship. The planets are in their real positions today, the stars come from a real star catalog, and the models are from NASA.","\u062C\u0627\u0631\u064A \u0627\u0644\u062A\u062D\u0645\u064A\u0644\u2026":"Loading\u2026","\u0627\u0628\u062F\u0623 \u0627\u0644\u0631\u062D\u0644\u0629":"Start the journey","\u0644\u0644\u062A\u062D\u0643\u0645: \u0627\u0644\u0645\u0627\u0648\u0633/\u0627\u0644\u0644\u0645\u0633 \u0644\u0644\u062A\u0648\u062C\u064A\u0647\u060C WASD \u0644\u0644\u062D\u0631\u0643\u0629. \u0623\u062D\u062C\u0627\u0645 \u0627\u0644\u0643\u0648\u0627\u0643\u0628 \u0648\u0627\u0644\u0645\u0633\u0627\u0641\u0627\u062A \u0627\u0644\u0642\u0631\u064A\u0628\u0629 \u0645\u0642\u0631\u0651\u0628\u0629 \u0639\u0634\u0627\u0646 \u062A\u0642\u062F\u0631 \u062A\u062A\u062C\u0648\u0644\u060C \u0644\u0643\u0646 \u0645\u0648\u0627\u0642\u0639 \u0627\u0644\u0643\u0648\u0627\u0643\u0628 \u0648\u0645\u062F\u0627\u0631\u0627\u062A\u0647\u0627 \u062D\u0642\u064A\u0642\u064A\u0629.":"Controls: mouse/touch to steer, WASD to move. Planet sizes and short distances are scaled so you can explore, but planet positions and orbits are real.","\u0639\u0644\u0649 \u0627\u0644\u0622\u064A\u0641\u0648\u0646: \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u062B\u0645":"On iPhone: tap Share, then","\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629":"Add to Home Screen","\u0639\u0634\u0627\u0646 \u064A\u0641\u062A\u062D \u0628\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629":"to open fullscreen","\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629":"The browser blocked fullscreen","\u0639\u0627\u0635\u0641\u0629 \u0645\u0637\u0631 \u0648\u0631\u0639\u062F":"Thunderstorm","\u0639\u0627\u0635\u0641\u0629 \u063A\u0628\u0627\u0631":"Dust storm","\u0645\u0637\u0631 \u0648\u0631\u0639\u062F":"Rain & thunder","\u0627\u0644\u062C\u0648 \u0631\u062C\u0639 \u0635\u0627\u0641\u064A":"The sky cleared","\u0627\u0644\u062C\u0633\u0645 \u062F\u0647 \u0645\u0634 \u064A\u0646\u0641\u0639 \u062A\u0646\u0632\u0644 \u0639\u0644\u064A\u0647 (\u063A\u0627\u0632 \u0623\u0648 \u0634\u0645\u0633)":"You cannot land on this body (gas or Sun)","\u0648\u0642\u0641\u062A \u0627\u0644\u062C\u0648\u0644\u0629":"Tour stopped","\u062C\u0648\u0644\u0629 \u0645\u0648\u062C\u0651\u0647\u0629: \u0647\u0646\u0632\u0648\u0631 \u0623\u0647\u0645 \u0627\u0644\u0623\u062C\u0631\u0627\u0645 \u0648\u0627\u062D\u062F \u0648\u0631\u0627 \u0627\u0644\u062A\u0627\u0646\u064A":"Guided tour: we will visit the main bodies one by one","\u0646\u0632\u0644\u062A \u0639\u0644\u0649":"You landed on","\u0627\u0644\u0648\u0642\u062A \u0645\u062A\u0633\u0627\u0631\u0639 (\u0627\u0644\u064A\u0648\u0645 \u062D\u0648\u0627\u0644\u064A 9 \u062F\u0642\u0627\u064A\u0642)":"time is sped up (one day is about 9 minutes)","\u0645/\u062B\xB2":"m/s\xB2","% \u0645\u0646 \u0627\u0644\u0623\u0631\u0636":"% of Earth","% \u0645\u0646 \u062D\u062C\u0645\u0647\u0627 \u0639\u0646\u062F\u0646\u0627":"% of its size from Earth","\xD7 \u0633\u0631\u0639\u0629 \u0627\u0644\u0636\u0648\u0621":"\xD7 speed of light","\u0643\u0645/\u062B":"km/s","\u0645/\u062B":"m/s","\u0645\u0644\u064A\u0648\u0646 \u0643\u0645":"million km","\u0648\u062D\u062F\u0629 \u0641\u0644\u0643\u064A\u0629":"AU","\u062F\u0642\u064A\u0642\u0629 \u0636\u0648\u0626\u064A\u0629":"light-minutes","\u0633\u0627\u0639\u0629 \u0636\u0648\u0626\u064A\u0629":"light-hours","\u0642\u0641\u0632\u0629 \u0622\u0644\u064A\u0629":"Auto jump",\u062A\u0639\u0632\u064A\u0632:"Boost",\u0641\u0631\u0627\u0645\u0644:"Brake",\u0627\u0644\u0642\u0645\u0631:"Moon","0 (\u0641\u0631\u0627\u063A \u062A\u0642\u0631\u064A\u0628\u0627)":"0 (near vacuum)","\u0645\u0646 +120 \u0625\u0644\u0649 -170\xB0\u0645":"+120 to -170 \xB0C",\u0645\u0641\u064A\u0634:"None","\u0645\u0641\u064A\u0634 \u0647\u0648\u0627\u0621: \u0627\u0644\u0633\u0645\u0627 \u0633\u0648\u062F\u0627 \u062D\u062A\u0649 \u0628\u0627\u0644\u0646\u0647\u0627\u0631\u060C \u0648\u0645\u0641\u064A\u0634 \u0635\u0648\u062A \u0628\u0631\u0647 \u0627\u0644\u0628\u062F\u0644\u0629.":"No air: the sky is black even by day, and there is no sound outside the suit.",\u0627\u0644\u0645\u0631\u064A\u062E:"Mars","0.6 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644 (0.6% \u0645\u0646 \u0627\u0644\u0623\u0631\u0636)":"0.6 kPa (0.6% of Earth)","\u062D\u0648\u0627\u0644\u064A -60\xB0\u0645":"about -60 \xB0C","\u0639\u0648\u0627\u0635\u0641 \u062A\u0631\u0627\u0628\u060C \u0631\u064A\u0627\u062D \u062E\u0641\u064A\u0641\u0629 \u0627\u0644\u0625\u062D\u0633\u0627\u0633":"Dust storms, faint-feeling winds","\u0647\u0648\u0627 \u0631\u0641\u064A\u0639 \u062C\u062F\u0627: \u0627\u0644\u0633\u0645\u0627 \u0644\u0648\u0646\u0647\u0627 \u0643\u0631\u0627\u0645\u064A\u0644\u060C \u0648\u0627\u0644\u063A\u0631\u0648\u0628 \u0623\u0632\u0631\u0642. \u0627\u0644\u0635\u0648\u062A \u0648\u0627\u0637\u064A \u0648\u0645\u0643\u062A\u0648\u0645.":"Very thin air: the sky is caramel-colored and sunsets are blue. Sound is quiet and muffled.",\u0627\u0644\u0632\u0647\u0631\u0629:"Venus","9.2 \u0645\u064A\u062C\u0627 \u0628\u0627\u0633\u0643\u0627\u0644 (92 \u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636)":"9.2 MPa (92 times Earth)","465\xB0\u0645":"465 \xB0C","\u0628\u0637\u064A\u0626\u0629 (\u062D\u0648\u0627\u0644\u064A 1 \u0645/\u062B) \u0644\u0643\u0646 \u0627\u0644\u0647\u0648\u0627 \u062A\u0642\u064A\u0644 \u062C\u062F\u0627":"Slow (about 1 m/s) but the air is extremely dense","\u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u062A\u0642\u064A\u0644: \u0636\u063A\u0637 \u0632\u064A \u0639\u0645\u0642 900 \u0645\u062A\u0631 \u062A\u062D\u062A \u0627\u0644\u0628\u062D\u0631\u060C \u0648\u0627\u0644\u0633\u0645\u0627 \u0628\u0631\u062A\u0642\u0627\u0644\u064A\u0629 \u0636\u0628\u0627\u0628\u064A\u0629.":"Heavy atmosphere: pressure like 900 m under the sea, and a hazy orange sky.","\u062A\u064A\u062A\u0627\u0646 (\u0642\u0645\u0631 \u0632\u062D\u0644)":"Titan (moon of Saturn)","146.7 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644 (1.45 \u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636)":"146.7 kPa (1.45 times Earth)","-179\xB0\u0645":"-179 \xB0C","\u0636\u0639\u064A\u0641\u0629\u060C \u0647\u0648\u0627 \u0643\u062B\u064A\u0641":"Weak, thick air","\u0647\u0648\u0627 \u0643\u062B\u064A\u0641 \u0648\u0628\u0631\u062F \u0634\u062F\u064A\u062F. \u0627\u0644\u0634\u0645\u0633 \u0628\u0627\u0647\u062A\u0629 \u062C\u062F\u0627 \u0628\u0633\u0628\u0628 \u0627\u0644\u0636\u0628\u0627\u0628 \u0627\u0644\u0628\u0631\u062A\u0642\u0627\u0644\u064A\u060C \u0648\u0641\u064A\u0647 \u0643\u062B\u0628\u0627\u0646 \u0648\u0645\u0648\u0627\u062F \u0639\u0636\u0648\u064A\u0629.":"Thick air and bitter cold. The Sun is very dim through the orange haze, with dunes and organic material.",\u0627\u0644\u0623\u0631\u0636:"Earth","101.3 \u0643\u064A\u0644\u0648 \u0628\u0627\u0633\u0643\u0627\u0644":"101.3 kPa","\u062D\u0648\u0627\u0644\u064A 15\xB0\u0645":"about 15 \xB0C",\u0646\u0633\u064A\u0645:"Breeze","\u0633\u0645\u0627 \u0632\u0631\u0642\u0627\u060C \u0647\u0648\u0627\u060C \u0648\u0635\u0648\u062A \u0631\u064A\u0627\u062D \u0639\u0627\u062F\u064A.":"Blue sky, air, and ordinary wind sounds.",\u0639\u0637\u0627\u0631\u062F:"Mercury","\u062A\u0642\u0631\u064A\u0628\u0627 \u0635\u0641\u0631":"Almost zero","\u0645\u0646 +430 \u0625\u0644\u0649 -180\xB0\u0645":"+430 to -180 \xB0C","\u0645\u0641\u064A\u0634 \u0647\u0648\u0627\u0621 \u062A\u0642\u0631\u064A\u0628\u0627\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0623\u0643\u0628\u0631 2.6 \u0645\u0631\u0629 \u0645\u0646 \u0634\u0643\u0644\u0647\u0627 \u0639\u0646\u062F\u0646\u0627.":"Almost no air, and the Sun looks 2.6 times larger than from Earth.","\u064A\u0648\u0631\u0648\u0628\u0627 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)":"Europa (moon of Jupiter)","-160\xB0\u0645":"-160 \xB0C","\u0633\u0637\u062D \u062A\u0644\u062C \u0645\u062A\u0634\u0642\u0642\u060C \u0648\u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0639\u0645\u0644\u0627\u0642 \u0641\u064A \u0627\u0644\u0633\u0645\u0627.":"A cracked ice surface, with giant Jupiter in the sky.","\u0622\u064A\u0648 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)":"Io (moon of Jupiter)","-130\xB0\u0645 (\u0648\u0628\u0631\u0627\u0643\u064A\u0646 \u0646\u0634\u0637\u0629)":"-130 \xB0C (with active volcanoes)","\u0623\u0646\u0634\u0637 \u062C\u0633\u0645 \u0628\u0631\u0643\u0627\u0646\u064A \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629\u060C \u0633\u0637\u062D\u0647 \u0643\u0628\u0631\u064A\u062A \u0623\u0635\u0641\u0631.":"The most volcanic body in the Solar System, with a yellow sulfur surface.","\u0627\u0644\u0645\u0634\u062A\u0631\u064A (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)":"Jupiter (flying above the clouds)","1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628 (\u0632\u064A \u0636\u063A\u0637 \u0627\u0644\u0623\u0631\u0636)":"1 bar at the cloud tops (like Earth surface pressure)","\u062D\u0648\u0627\u0644\u064A -108\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628":"about -108 \xB0C at the cloud tops","\u0646\u0637\u0627\u0642\u0627\u062A \u0631\u064A\u0627\u062D \u062A\u0639\u062F\u064A 100 \u0645/\u062B \u0648\u0639\u0648\u0627\u0635\u0641 \u0636\u062E\u0645\u0629":"Wind bands over 100 m/s and giant storms","\u0645\u0641\u064A\u0634 \u0633\u0637\u062D \u0635\u0644\u0628: \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0648\u0643\u0628 \u063A\u0627\u0632. \u0623\u0646\u062A \u0628\u062A\u062D\u0644\u0651\u0642 \u0641\u0648\u0642 \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628 (\u0623\u0645\u0648\u0646\u064A\u0627) \u0641\u064A \u0646\u0637\u0627\u0642\u0627\u062A \u0641\u0627\u062A\u062D\u0629 \u0648\u063A\u0627\u0645\u0642\u0629\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0623\u0635\u063A\u0631 27 \u0645\u0631\u0629 \u0645\u0646 \u0634\u0643\u0644\u0647\u0627 \u0639\u0646\u062F\u0646\u0627.":"No solid surface: Jupiter is a gas giant. You are flying over ammonia cloud tops in light and dark bands, and the Sun looks 27 times smaller than from Earth.","\u0632\u062D\u0644 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)":"Saturn (flying above the clouds)","1 \u0628\u0627\u0631 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628":"1 bar at the cloud tops","\u062D\u0648\u0627\u0644\u064A -139\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628":"about -139 \xB0C at the cloud tops","\u0631\u064A\u0627\u062D \u0644\u062D\u062F 450 \u0645/\u062B \u0639\u0646\u062F \u062E\u0637 \u0627\u0644\u0627\u0633\u062A\u0648\u0627\u0621":"Winds up to 450 m/s at the equator","\u0643\u0648\u0643\u0628 \u063A\u0627\u0632 \u0628\u0644\u0627 \u0633\u0637\u062D \u0635\u0644\u0628. \u0627\u0644\u0633\u062D\u0628 \u0635\u0641\u0631\u0627 \u0628\u0627\u0647\u062A\u0629 \u062A\u062D\u062A \u0636\u0628\u0627\u0628 \u0631\u0642\u064A\u0642\u060C \u0648\u0627\u0644\u0634\u0645\u0633 \u0628\u0639\u064A\u062F\u0629 \u0648\u0635\u063A\u064A\u0631\u0629 \u062C\u062F\u0627.":"A gas planet with no solid surface. Pale yellow clouds under a thin haze, with a distant, tiny Sun.","\u0623\u0648\u0631\u0627\u0646\u0648\u0633 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)":"Uranus (flying above the clouds)","\u062D\u0648\u0627\u0644\u064A -195\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628":"about -195 \xB0C at the cloud tops","\u0631\u064A\u0627\u062D \u0644\u062D\u062F 250 \u0645/\u062B":"Winds up to 250 m/s","\u0639\u0645\u0644\u0627\u0642 \u062C\u0644\u064A\u062F\u064A: \u063A\u0644\u0627\u0641 \u0645\u0646 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u062C\u064A\u0646 \u0648\u0627\u0644\u0647\u064A\u0644\u064A\u0648\u0645 \u0648\u0627\u0644\u0645\u064A\u062B\u0627\u0646 \u0628\u064A\u062F\u0651\u064A \u0627\u0644\u0644\u0648\u0646 \u0627\u0644\u0623\u0632\u0631\u0642 \u0627\u0644\u0645\u062E\u0636\u0631. \u0645\u0627 \u0641\u064A\u0634 \u0633\u0637\u062D \u062A\u0642\u0641 \u0639\u0644\u064A\u0647.":"An ice giant: an envelope of hydrogen, helium and methane gives it a blue-green color. There is no surface to stand on.","\u0646\u0628\u062A\u0648\u0646 (\u0637\u064A\u0631\u0627\u0646 \u0641\u0648\u0642 \u0627\u0644\u0633\u062D\u0628)":"Neptune (flying above the clouds)","\u062D\u0648\u0627\u0644\u064A -201\xB0\u0645 \u0639\u0646\u062F \u0642\u0645\u0645 \u0627\u0644\u0633\u062D\u0628":"about -201 \xB0C at the cloud tops","\u0623\u0633\u0631\u0639 \u0631\u064A\u0627\u062D \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629: \u0644\u062D\u062F 580 \u0645/\u062B":"The fastest winds in the Solar System: up to 580 m/s","\u0639\u0645\u0644\u0627\u0642 \u062C\u0644\u064A\u062F\u064A \u0623\u0632\u0631\u0642 \u0639\u0645\u064A\u0642 \u0648\u0633\u062D\u0628 \u0645\u064A\u062B\u0627\u0646 \u0628\u064A\u0636\u0627 \u0631\u0641\u064A\u0639\u0629. \u0627\u0644\u0634\u0645\u0633 \u0647\u0646\u0627 \u0646\u0642\u0637\u0629 \u0645\u0636\u064A\u0626\u0629 \u0635\u063A\u064A\u0631\u0629.":"A deep-blue ice giant with thin white methane clouds. The Sun here is a small bright point.",\u0627\u0644\u0634\u0645\u0633:"Sun","\u0646\u0635\u0641 \u0627\u0644\u0642\u0637\u0631:":"Radius:","\u0623\u0636\u0639\u0627\u0641 \u0627\u0644\u0623\u0631\u0636":"times Earth","\u0636\u0639\u0641 \u0627\u0644\u0623\u0631\u0636":"times Earth","\u0643\u0645/\u0633\u0627\u0639\u0629":"km/h","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0633\u0637\u062D: \u062D\u0648\u0627\u0644\u064A":"Surface temperature: about","\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0633\u0637\u062D:":"Surface temperature:","\u0627\u0644\u0639\u0645\u0631: \u062D\u0648\u0627\u0644\u064A 4.6 \u0645\u0644\u064A\u0627\u0631 \u0633\u0646\u0629":"Age: about 4.6 billion years","\u0641\u064A\u0647\u0627 99.86% \u0645\u0646 \u0643\u062A\u0644\u0629 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629":"Holds 99.86% of the Solar System mass","\u0627\u0644\u0633\u0646\u0629: 88 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A":"Year: 88 Earth days","\u0627\u0644\u0633\u0646\u0629: 225 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A":"Year: 225 Earth days","\u0627\u0644\u0633\u0646\u0629: 365.25 \u064A\u0648\u0645":"Year: 365.25 days","\u0627\u0644\u0633\u0646\u0629: 687 \u064A\u0648\u0645 \u0623\u0631\u0636\u064A":"Year: 687 Earth days","\u0627\u0644\u0633\u0646\u0629: 11.86 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629":"Year: 11.86 Earth years","\u0627\u0644\u0633\u0646\u0629: 29.4 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629":"Year: 29.4 Earth years","\u0627\u0644\u0633\u0646\u0629: 84 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629":"Year: 84 Earth years","\u0627\u0644\u0633\u0646\u0629: 164.8 \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629":"Year: 164.8 Earth years","\u0627\u0644\u062D\u0631\u0627\u0631\u0629: \u0645\u0646 -180 \u0625\u0644\u0649 430\xB0\u0645":"Temperature: -180 to 430 \xB0C","\u0645\u0641\u064A\u0647\u0648\u0634 \u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u062A\u0642\u0631\u064A\u0628\u0627":"Almost no atmosphere","(\u0623\u0633\u062E\u0646 \u0643\u0648\u0643\u0628)":"(hottest planet)","\u0628\u062A\u0644\u0641 \u0639\u0643\u0633 \u0628\u0627\u0642\u064A \u0627\u0644\u0643\u0648\u0627\u0643\u0628":"Spins opposite to the other planets","\u0645\u062A\u0648\u0633\u0637 \u0627\u0644\u062D\u0631\u0627\u0631\u0629:":"Mean temperature:","72% \u0645\u0646 \u0633\u0637\u062D\u0647\u0627 \u0645\u064A\u0647":"72% of its surface is water","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0623\u0631\u0636 \u0643\u0644 27.3 \u064A\u0648\u0645":"Orbits Earth every 27.3 days","\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629 \u0639\u0646 \u0627\u0644\u0623\u0631\u0636:":"Real distance from Earth:","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u0629 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641\u0647)":"(distance is scaled here so you can see it)","\u0639\u0646\u062F\u0647 \u0642\u0645\u0631\u064A\u0646\u060C \u0648\u0623\u0639\u0644\u0649 \u0628\u0631\u0643\u0627\u0646: \u0623\u0648\u0644\u064A\u0645\u0628\u0648\u0633 (22 \u0643\u0645)":"Has two moons and the tallest volcano: Olympus Mons (22 km)",\u0627\u0644\u0645\u0634\u062A\u0631\u064A:"Jupiter","\u0623\u0643\u062A\u0631 \u0645\u0646 90 \u0642\u0645\u0631":"More than 90 moons","\u0627\u0644\u0628\u0642\u0639\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0639\u0627\u0635\u0641\u0629 \u0639\u0645\u0631\u0647\u0627 \u0642\u0631\u0648\u0646":"The Great Red Spot is a storm centuries old",\u0632\u062D\u0644:"Saturn","\u0623\u0643\u062A\u0631 \u0645\u0646 140 \u0642\u0645\u0631":"More than 140 moons","\u0643\u062B\u0627\u0641\u062A\u0647 \u0623\u0642\u0644 \u0645\u0646 \u0627\u0644\u0645\u064A\u0647":"Less dense than water",\u0623\u0648\u0631\u0627\u0646\u0648\u0633:"Uranus","\u0627\u0644\u062D\u0631\u0627\u0631\u0629: \u062D\u0648\u0627\u0644\u064A -224\xB0\u0645":"Temperature: about -224 \xB0C","\u0645\u062D\u0648\u0631\u0647 \u0645\u0627\u064A\u0644 98 \u062F\u0631\u062C\u0629 (\u0628\u064A\u0644\u0641 \u0639\u0644\u0649 \u062C\u0646\u0628\u0647)":"Axis tilted 98 degrees (spins on its side)",\u0646\u0628\u062A\u0648\u0646:"Neptune","\u0631\u064A\u0627\u062D \u062A\u0635\u0644 \u0644\u062D\u0648\u0627\u0644\u064A 2,100 \u0643\u0645/\u0633\u0627\u0639\u0629":"Winds reach about 2,100 km/h","\u0623\u0628\u0639\u062F \u0643\u0648\u0643\u0628 \u0639\u0646 \u0627\u0644\u0634\u0645\u0633":"The farthest planet from the Sun","\u0645\u062D\u0637\u0629 \u0627\u0644\u0641\u0636\u0627\u0621 \u0627\u0644\u062F\u0648\u0644\u064A\u0629":"International Space Station","\u0627\u0644\u0637\u0648\u0644: \u062D\u0648\u0627\u0644\u064A 109 \u0645\u062A\u0631":"Length: about 109 m","\u0628\u062A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0623\u0631\u0636 \u0643\u0644 92 \u062F\u0642\u064A\u0642\u0629":"Orbits Earth every 92 minutes","\u0627\u0631\u062A\u0641\u0627\u0639\u0647\u0627: \u062D\u0648\u0627\u0644\u064A 408 \u0643\u0645\u060C \u0628\u0633\u0631\u0639\u0629 7.66 \u0643\u0645/\u062B":"Altitude: about 408 km, at 7.66 km/s","\u0645\u0623\u0647\u0648\u0644\u0629 \u0628\u062F\u0648\u0646 \u0627\u0646\u0642\u0637\u0627\u0639 \u0645\u0646 \u0633\u0646\u0629 2000":"Continuously crewed since 2000","(\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u062A\u0643\u0628\u0651\u0631 \u0639\u0634\u0627\u0646 \u064A\u062A\u0634\u0627\u0641)":"(the model is enlarged so you can see it)","\u062A\u0644\u0633\u0643\u0648\u0628 \u0647\u0627\u0628\u0644":"Hubble Space Telescope","\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 1990":"Launched in 1990","\u0627\u0644\u0637\u0648\u0644: 13.2 \u0645\u062A\u0631":"Length: 13.2 m","\u0627\u0631\u062A\u0641\u0627\u0639\u0647: \u062D\u0648\u0627\u0644\u064A 540 \u0643\u0645":"Altitude: about 540 km","\u062A\u0644\u0633\u0643\u0648\u0628 \u062C\u064A\u0645\u0633 \u0648\u064A\u0628":"James Webb Space Telescope","\u0627\u062A\u0637\u0644\u0642 \u062F\u064A\u0633\u0645\u0628\u0631 2021":"Launched December 2021","\u0627\u0644\u0645\u0631\u0622\u0629: 6.5 \u0645\u062A\u0631":"Mirror: 6.5 m","\u0645\u0648\u062C\u0648\u062F \u0639\u0646\u062F \u0646\u0642\u0637\u0629 L2 \u0628\u0639\u064A\u062F 1.5 \u0645\u0644\u064A\u0648\u0646 \u0643\u0645 \u0639\u0646 \u0627\u0644\u0623\u0631\u0636":"At the L2 point, 1.5 million km from Earth","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0648\u0627\u0644\u062D\u062C\u0645 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u064A\u0646)":"(distance and size are scaled here)","\u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0643\u0627\u0633\u064A\u0646\u064A":"Cassini probe","\u062F\u0627\u0631 \u062D\u0648\u0627\u0644\u064A \u0632\u062D\u0644 \u0645\u0646 2004 \u0644\u062D\u062F 2017":"Orbited Saturn from 2004 to 2017","\u063A\u0627\u0635 \u0641\u064A \u063A\u0644\u0627\u0641 \u0632\u062D\u0644 \u0641\u064A \u0646\u0647\u0627\u064A\u0629 \u0645\u0647\u0645\u062A\u0647":"Dived into Saturn at the end of its mission","\u062D\u0645\u0644 \u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0647\u0648\u064A\u062C\u0646\u0632 \u0627\u0644\u0644\u064A \u0646\u0632\u0644 \u0639\u0644\u0649 \u062A\u064A\u062A\u0627\u0646":"Carried the Huygens probe that landed on Titan","\u0627\u0644\u0645\u0633\u0628\u0627\u0631 \u0641\u0648\u064A\u0627\u062C\u0631 2":"Voyager 2 probe","\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 1977":"Launched in 1977","\u0639\u062F\u0651\u0649 \u0639\u0644\u0649 \u0646\u0628\u062A\u0648\u0646 \u0633\u0646\u0629 1989":"Passed Neptune in 1989","\u0627\u0644\u0645\u0631\u0643\u0628\u0629 \u0627\u0644\u0648\u062D\u064A\u062F\u0629 \u0627\u0644\u0644\u064A \u0632\u0627\u0631\u062A \u0623\u0648\u0631\u0627\u0646\u0648\u0633 \u0648\u0646\u0628\u062A\u0648\u0646":"The only spacecraft to visit Uranus and Neptune","\u0645\u0633\u0628\u0627\u0631 \u0628\u0627\u0631\u0643\u0631 \u0627\u0644\u0634\u0645\u0633\u064A":"Parker Solar Probe","\u0627\u062A\u0637\u0644\u0642 \u0633\u0646\u0629 2018":"Launched in 2018","\u0623\u0642\u0631\u0628 \u0645\u0633\u0627\u0641\u0629 \u0644\u0644\u0634\u0645\u0633: \u062D\u0648\u0627\u0644\u064A 6.1 \u0645\u0644\u064A\u0648\u0646 \u0643\u0645":"Closest approach to the Sun: about 6.1 million km","\u0623\u0633\u0631\u0639 \u062C\u0633\u0645 \u0635\u0646\u0639\u0647 \u0627\u0644\u0625\u0646\u0633\u0627\u0646 (\u062D\u0648\u0627\u0644\u064A 190 \u0643\u0645/\u062B)":"The fastest human-made object (about 190 km/s)","\u0627\u0644\u0643\u0648\u064A\u0643\u0628 \u0628\u064A\u0646\u0648":"Asteroid Bennu","\u0627\u0644\u0642\u0637\u0631: \u062D\u0648\u0627\u0644\u064A 490 \u0645\u062A\u0631":"Diameter: about 490 m","\u0627\u0644\u0645\u0633\u0628\u0627\u0631 OSIRIS-REx \u062C\u0627\u0628 \u0645\u0646\u0647 \u0639\u064A\u0646\u0629 \u0648\u0633\u0644\u0651\u0645\u0647\u0627 \u0633\u0646\u0629 2023":"The OSIRIS-REx probe collected a sample and delivered it in 2023","\u0627\u0644\u0645\u0648\u062F\u064A\u0644 \u0645\u0646 \u0628\u064A\u0627\u0646\u0627\u062A \u0627\u0644\u0631\u0627\u062F\u0627\u0631 \u0648\u0627\u0644\u0645\u0633\u0628\u0627\u0631":"Model built from radar and probe data","\u0645\u0643\u0648\u0643 \u0627\u0644\u0641\u0636\u0627\u0621":"Space Shuttle","\u0627\u0644\u0637\u0648\u0644: 37 \u0645\u062A\u0631":"Length: 37 m","\u062A\u0642\u0627\u0639\u062F \u0633\u0646\u0629 2011 \u0628\u0639\u062F 135 \u0631\u062D\u0644\u0629":"Retired in 2011 after 135 flights","\u0627\u0644\u0634\u0639\u0631\u0649 \u0627\u0644\u064A\u0645\u0627\u0646\u064A\u0629":"Sirius","8.6 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"8.6 light-years","\u0645\u0646\u0643\u0628 \u0627\u0644\u062C\u0648\u0632\u0627\u0621":"Betelgeuse","\u062D\u0648\u0627\u0644\u064A 550 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"about 550 light-years","\u0631\u062C\u0644 \u0627\u0644\u062C\u0628\u0627\u0631":"Rigel","\u062D\u0648\u0627\u0644\u064A 860 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"about 860 light-years","\u0627\u0644\u0646\u0633\u0631 \u0627\u0644\u0648\u0627\u0642\u0639":"Vega","25 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"25 light-years","\u0627\u0644\u0646\u062C\u0645 \u0627\u0644\u0642\u0637\u0628\u064A":"Polaris","\u062D\u0648\u0627\u0644\u064A 430 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"about 430 light-years","\u0642\u0644\u0628 \u0627\u0644\u0639\u0642\u0631\u0628":"Antares","\u0627\u0644\u0633\u0645\u0627\u0643 \u0627\u0644\u0631\u0627\u0645\u062D":"Arcturus","37 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"37 light-years",\u0633\u0647\u064A\u0644:"Canopus","\u062D\u0648\u0627\u0644\u064A 310 \u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"about 310 light-years","\u0623\u0646\u0634\u0637 \u062C\u0633\u0645 \u0628\u0631\u0643\u0627\u0646\u064A \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629":"The most volcanic body in the Solar System","\u0633\u0637\u062D\u0647 \u0643\u0628\u0631\u064A\u062A \u0623\u0635\u0641\u0631 \u0648\u0628\u0631\u0627\u0643\u064A\u0646 \u0628\u062A\u0642\u0630\u0641 \u062D\u0645\u0645":"Yellow sulfur surface with erupting volcanoes","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0644 1.77 \u064A\u0648\u0645":"Orbits Jupiter every 1.77 days","(\u0627\u0644\u0645\u0633\u0627\u0641\u0629 \u0627\u0644\u0645\u062F\u0627\u0631\u064A\u0629 \u0647\u0646\u0627 \u0645\u0642\u0631\u0651\u0628\u0629)":"(orbital distance is scaled here)","\u0633\u0637\u062D \u062A\u0644\u062C \u0645\u062A\u0634\u0642\u0642":"Cracked ice surface","\u062A\u062D\u062A \u0627\u0644\u062A\u0644\u062C \u0645\u062D\u064A\u0637 \u0645\u064A\u0647 \u0645\u0627\u0644\u062D\u0629":"A salt-water ocean under the ice","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0627\u0644\u0645\u0634\u062A\u0631\u064A \u0643\u0644 3.55 \u064A\u0648\u0645":"Orbits Jupiter every 3.55 days","\u062C\u0627\u0646\u064A\u0645\u064A\u062F (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)":"Ganymede (moon of Jupiter)","\u0623\u0643\u0628\u0631 \u0642\u0645\u0631 \u0641\u064A \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629":"The largest moon in the Solar System","\u0623\u0643\u0628\u0631 \u0645\u0646 \u0639\u0637\u0627\u0631\u062F":"Larger than Mercury","\u0639\u0646\u062F\u0647 \u0645\u062C\u0627\u0644 \u0645\u063A\u0646\u0627\u0637\u064A\u0633\u064A \u062E\u0627\u0635":"Has its own magnetic field","(\u0627\u0644\u062E\u0627\u0645\u0629 \u0647\u0646\u0627 \u0645\u0648\u0644\u0651\u062F\u0629 \u0628\u0627\u0644\u0643\u0648\u062F\u060C \u0645\u0634 \u0635\u0648\u0631\u0629 \u062D\u0642\u064A\u0642\u064A\u0629)":"(texture here is generated by code, not a real photo)","\u0643\u0627\u0644\u064A\u0633\u062A\u0648 (\u0642\u0645\u0631 \u0627\u0644\u0645\u0634\u062A\u0631\u064A)":"Callisto (moon of Jupiter)","\u0645\u0646 \u0623\u0643\u062A\u0631 \u0627\u0644\u0623\u0633\u0637\u062D \u0641\u064A\u0647\u0627 \u0641\u0648\u0647\u0627\u062A":"One of the most heavily cratered surfaces","\u0642\u062F\u064A\u0645 \u062C\u062F\u0627 \u0648\u0628\u062F\u0648\u0646 \u0646\u0634\u0627\u0637 \u062C\u064A\u0648\u0644\u0648\u062C\u064A":"Very old, with no geological activity","\u0627\u0644\u0642\u0645\u0631 \u0627\u0644\u0648\u062D\u064A\u062F \u0628\u063A\u0644\u0627\u0641 \u062C\u0648\u064A \u0643\u062B\u064A\u0641 (1.45 \u0636\u0639\u0641 \u0636\u063A\u0637 \u0627\u0644\u0623\u0631\u0636)":"The only moon with a thick atmosphere (1.45 times Earth pressure)","\u0641\u064A\u0647 \u0628\u062D\u064A\u0631\u0627\u062A \u0645\u064A\u062B\u0627\u0646 \u0648\u0625\u064A\u062B\u0627\u0646 \u0633\u0627\u064A\u0644\u0629":"Has lakes of liquid methane and ethane","\u0628\u064A\u062F\u0648\u0631 \u062D\u0648\u0627\u0644\u064A \u0632\u062D\u0644 \u0643\u0644 15.9 \u064A\u0648\u0645":"Orbits Saturn every 15.9 days","\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0647\u0646\u0627":"Real day here","\u0648\u0627\u0644\u0648\u0642\u062A \u0645\u062A\u0633\u0627\u0631\u0639":"and time is sped up","\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A (\u0645\u0646 \u0634\u0631\u0648\u0642 \u0644\u0634\u0631\u0648\u0642):":"Real day (sunrise to sunrise):","\u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0648\u0642\u062A":"Speed up time","\u0643\u0633\u0648\u0641 \u0627\u0644\u0634\u0645\u0633 \u0628\u062F\u0623: \u062E\u062F \u0628\u0627\u0644\u0643 \u0645\u0646 \u0627\u0644\u0636\u0648\u0621 \u0648\u0647\u0648 \u0628\u064A\u0642\u0644":"The solar eclipse has begun: watch the light fade","\u0627\u0644\u0634\u0641\u0642 \u0627\u0644\u0642\u0637\u0628\u064A \u0638\u0647\u0631 (\u062D\u0648\u0644\u062A \u0627\u0644\u0648\u0642\u062A \u0644\u0644\u064A\u0644 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641\u0647)":"The aurora appears (time switched to night so you can see it)","\u0632\u062E\u0629 \u0634\u0647\u0628 (\u062D\u0648\u0644\u062A \u0627\u0644\u0648\u0642\u062A \u0644\u0644\u064A\u0644)":"Meteor shower (time switched to night)","\u0634\u0641\u0642 \u0642\u0637\u0628\u064A":"Aurora","\u0632\u062E\u0629 \u0634\u0647\u0628":"Meteor shower","\u0643\u0633\u0648\u0641 \u0627\u0644\u0634\u0645\u0633":"Solar eclipse","\u0627\u0644\u062A\u0642\u0627\u0637 \u0635\u0648\u0631\u0629":"Take a photo","\u0627\u062A\u062D\u0641\u0638\u062A \u0627\u0644\u0635\u0648\u0631\u0629":"Photo saved","\u0628\u0631\u0627 \u0627\u0644\u0645\u062C\u0645\u0648\u0639\u0629 \u0627\u0644\u0634\u0645\u0633\u064A\u0629":"Beyond the Solar System","\u0633\u062C\u0644 \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641":"Explorer log",\u0639\u0644\u0645:"Flag",\u0633\u0624\u0627\u0644:"Quiz",\u0627\u0644\u0645\u062C\u0631\u0629:"The Galaxy","\u0627\u0644\u062C\u0648\u0627\u0631 \u0627\u0644\u0646\u062C\u0645\u064A":"Star Neighbourhood","WASD \u062A\u0645\u0634\u0651\u064A \xB7 \u0645\u0633\u0627\u0641\u0629 \u0642\u0641\u0632 \xB7 Shift \u062C\u0631\u064A \xB7 F \u0639\u0644\u0645 \xB7 T \u062A\u0633\u0631\u064A\u0639 \u0627\u0644\u0648\u0642\u062A \xB7 Esc \u0625\u0642\u0644\u0627\u0639":"WASD walk/fly \xB7 Space jump/up \xB7 C down \xB7 Shift run/fast \xB7 F plant a flag \xB7 T speed up time \xB7 Esc take off",\u062B\u0627\u0646\u064A\u0629:"s","\u0633\u0646\u0629 \u0636\u0648\u0626\u064A\u0629":"light-years",\u0648\u062D\u062F\u0629:"unit",\u062F\u0642\u064A\u0642\u0629:"minutes",\u0633\u0627\u0639\u0629:"hours",\u064A\u0648\u0645:"days",\u0633\u0646\u0629:"years",\u0645\u062A\u0631:"m",\u0643\u0645:"km",\u0645:"m"},tl=/[\u0600-\u06FF]/,wS=i=>i.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),AS=Object.keys(Du).sort((i,e)=>e.length-i.length),RS=AS.map(i=>[new RegExp((tl.test(i[0])?"(?<![\\u0600-\\u06FF])":"")+wS(i)+(tl.test(i[i.length-1])?"(?![\\u0600-\\u06FF])":""),"g"),Du[i]]);function rf(i){if(!tl.test(i))return i;if(Du[i.trim()])return i.replace(i.trim(),Du[i.trim()]);let e=i;for(let[t,n]of RS)e=e.replace(t,n);return e.replace(/^(.+?) · \1$/,"$1")}var nl="ar",jn=()=>nl,CS=["title","aria-label"];function Nu(i){if(i.nodeType===3)if(nl==="en"){let e=i.nodeValue;tl.test(e)&&(i.__ar=e,i.nodeValue=rf(e))}else i.__ar!==void 0&&(i.nodeValue=i.__ar,i.__ar=void 0);else if(i.nodeType===1){for(let e of CS)if(i.hasAttribute&&i.hasAttribute(e)){let t=i.getAttribute(e);nl==="en"?tl.test(t)&&(i["__ar_"+e]=t,i.setAttribute(e,rf(t))):i["__ar_"+e]&&(i.setAttribute(e,i["__ar_"+e]),i["__ar_"+e]=void 0)}for(let e of i.childNodes)Nu(e)}}var el=!1,IS=new MutationObserver(i=>{if(!(el||nl!=="en")){el=!0;for(let e of i)if(e.type==="characterData")Nu(e.target);else for(let t of e.addedNodes)Nu(t);el=!1}});function af(i){nl=i,el=!0,document.documentElement.lang=i,document.documentElement.classList.toggle("en",i==="en"),Nu(document.body),document.title=i==="en"?rf("\u0631\u062D\u0644\u0629 \u0641\u064A \u0627\u0644\u0641\u0636\u0627\u0621 | Starship"):"\u0631\u062D\u0644\u0629 \u0641\u064A \u0627\u0644\u0641\u0636\u0627\u0621 | Starship",el=!1;try{localStorage.setItem("lang",i)}catch{}}function d0(){IS.observe(document.body,{childList:!0,subtree:!0,characterData:!0});let i="ar";try{i=localStorage.getItem("lang")||"ar"}catch{}i==="en"&&af("en")}var ki=1200,PS=1495978707e-1/ki,of=299792.458,Ns=matchMedia("(pointer:coarse)").matches||innerWidth<700,Se=i=>document.getElementById(i),lf=new URLSearchParams(location.search),On=new hu({preserveDrawingBuffer:!0,antialias:!Ns,powerPreference:"high-performance"});On.setPixelRatio(Math.min(devicePixelRatio,Ns?1.5:2));On.setSize(innerWidth,innerHeight);On.toneMapping=Er;On.toneMappingExposure=1.05;On.outputColorSpace=Dt;Se("gl").appendChild(On.domElement);var or=new ms;or.background=new _e(0);var Ht=new En(65,innerWidth/innerHeight,.04,5e5),Ci=new Yt;or.add(Ci);var is=new vu(On),fl=new Mu(or,Ht);is.addPass(fl);var wf=new Ca(new Oe(innerWidth,innerHeight),.55,.8,.9);is.addPass(wf);is.addPass(new Su);var Vu=new pa;Vu.onProgress=(i,e,t)=>{let n=Math.round(e/t*100);Se("loadbar").style.width=n+"%",Se("loadpct").textContent=n+"%"};var LS=new Zs(Vu),w0=new pu(Vu),A0=new _u;A0.setDecoderPath("draco/");w0.setDRACOLoader(A0);var R0=On.capabilities.getMaxAnisotropy(),ss=(i,e)=>Ns?i:""+e,Oi=(i,e=!0)=>{let t=LS.load(i.includes("/")?i:""+i);return e&&(t.colorSpace=Dt),t.anisotropy=R0,t},C0=i=>new Promise((e,t)=>w0.load(i,n=>e(n.scene),void 0,t)),DS=new Date,I0=DS.getTime()/864e5+24405875e-1,Af=i=>{let e=ef(i,I0);return new P(e[0]*ki,e[2]*ki,-e[1]*ki)},xi=[],Qt=new P,Ri=new P,Ln=new jt;function pl(i,e,t,n={}){let s={id:i,obj:e,r:t,info:Ps[i],kmPerU:Ps[i].r/t,...n};return xi.push(s),s}var Gu={value:new P(1,0,0)},Rf=[],NS=new ws(16774374,3.4,0,0);Ci.add(NS);Ci.add(new Sr(1712691,.5));var ml=170,Fr=new Yt;Ci.add(Fr);var P0=new tt(new mn(ml,96,64),new sn({map:Oi(ss("2k_sun.jpg","sun.jpg")),color:new _e(2.2,1.7,1.1)}));Fr.add(P0);function L0(i,e){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createRadialGradient(128,128,0,128,128,128);s.addColorStop(0,i),s.addColorStop(.25,e),s.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=s,n.fillRect(0,0,256,256);let r=new fi(t);return r.colorSpace=Dt,r}var D0=new Si(new hi({map:L0("rgba(255,240,200,0.95)","rgba(255,160,60,0.35)"),blending:nn,depthWrite:!1,transparent:!0}));D0.scale.setScalar(ml*7);Fr.add(D0);var N0=new Si(new hi({map:L0("rgba(255,200,120,0.5)","rgba(255,120,30,0.12)"),blending:nn,depthWrite:!1,transparent:!0}));N0.scale.setScalar(ml*22);Fr.add(N0);pl("sun",Fr,ml);function _f(i,e,t,n){let s=new Gt({transparent:!0,depthWrite:!1,blending:nn,side:Ei,uniforms:{c:{value:new _e(e)},sun:Gu,k:{value:n}},vertexShader:"varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform vec3 c;uniform vec3 sun;uniform float k;varying vec3 vN;varying vec3 vV;
      void main(){vec3 n=normalize(vN);vec3 v=normalize(vV);float f=pow(1.0-abs(dot(n,v)),3.0);float s=smoothstep(-0.25,0.5,dot(n,sun));gl_FragColor=vec4(c*f*k*s,1.0);}`});return Rf.push(s),new tt(new mn(i*(1+t),64,48),s)}function xf(i,e,t,n){let s=new Gt({transparent:!0,depthWrite:!1,blending:nn,side:gn,uniforms:{c:{value:new _e(e)},sun:Gu,k:{value:n}},vertexShader:"varying vec3 vN;varying vec3 vV;void main(){vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform vec3 c;uniform vec3 sun;uniform float k;varying vec3 vN;varying vec3 vV;
      void main(){vec3 n=-normalize(vN);vec3 v=normalize(vV);float d=abs(dot(n,v));float f=pow(d,2.5)*(1.0-d*0.0);float s=smoothstep(-0.4,0.6,dot(n,sun));gl_FragColor=vec4(c*f*k*s,1.0);}`});return Rf.push(s),new tt(new mn(i*(1+t),64,48),s)}var U0={mercury:{r:4.6,tex:ss("2k_mercury.jpg","mercury.jpg"),spin:1407,tilt:0},venus:{r:11.4,tex:ss("2k_venus_surface.jpg","venus_surface.jpg"),spin:-5832,tilt:177,atm:[16767392,.04]},earth:{r:12,spin:24,tilt:23.4},mars:{r:6.4,tex:ss("2k_mars.jpg","mars.jpg"),spin:24.6,tilt:25,atm:[15245424,.012]},jupiter:{r:134,tex:ss("2k_jupiter.jpg","jupiter.jpg"),spin:9.9,tilt:3},saturn:{r:112,tex:ss("2k_saturn.jpg","saturn.jpg"),spin:10.7,tilt:26.7},uranus:{r:48,tex:"2k_uranus.jpg",spin:-17.2,tilt:97.8,atm:[10479856,.02]},neptune:{r:46,tex:"2k_neptune.jpg",spin:16.1,tilt:28,atm:[7314431,.02]}},dl=900,yf=[];for(let[i,e]of Object.entries(U0)){let t=new Yt;t.position.copy(Af(i)),Ci.add(t);let n=new Yt;n.rotation.z=e.tilt*Math.PI/180,t.add(n);let s;if(i==="earth"){window._texEarth=null;let a=new Gt({uniforms:{day:{value:window._texEarth=Oi(ss("2k_earth_daymap.jpg","earth_daymap.jpg"))},night:{value:Oi(ss("2k_earth_nightmap.jpg","earth_nightmap.jpg"))},sun:Gu},vertexShader:"varying vec2 vUv;varying vec3 vN;varying vec3 vV;void main(){vUv=uv;vN=normalize(normalMatrix*normal);vec4 mv=modelViewMatrix*vec4(position,1.);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`uniform sampler2D day;uniform sampler2D night;uniform vec3 sun;varying vec2 vUv;varying vec3 vN;varying vec3 vV;
       void main(){vec3 n=normalize(vN);float ndl=dot(n,sun);vec3 d=texture2D(day,vUv).rgb;vec3 nt=texture2D(night,vUv).rgb;
        float w=smoothstep(-0.12,0.22,ndl);vec3 dayC=d*(0.025+max(ndl,0.)*1.25);
        // ocean glint
        vec3 h=normalize(sun+normalize(vV));float oc=step(d.b,0.5)*0.0+smoothstep(0.0,0.2,d.b-d.r-0.02);float sp=pow(max(dot(n,h),0.),90.)*oc*0.9*step(0.,ndl);
        vec3 nightC=nt*vec3(1.5,1.15,0.8)*1.6+d*0.01;
        vec3 col=mix(nightC,dayC,w)+vec3(sp);
        float rim=pow(1.0-max(dot(n,normalize(vV)),0.),3.);col+=vec3(0.15,0.4,1.0)*rim*0.6*smoothstep(-0.2,0.5,ndl);
        gl_FragColor=vec4(col,1.);}`});Rf.push(a),s=new tt(new mn(e.r,128,96),a);let o=new tt(new mn(e.r*1.006,96,64),new Wt({color:16777215,alphaMap:Oi(ss("2k_earth_clouds.jpg","earth_clouds.jpg"),!1),transparent:!0,depthWrite:!1,roughness:1,opacity:.8}));s.add(o),yf.push({m:o,rate:2*Math.PI/(24*3600)*dl*1.08}),n.add(_f(e.r,5086207,.05,2.2)),n.add(xf(e.r,4164863,.08,1.6))}else{{let a=Oi(e.tex);i==="jupiter"&&(window._texJup=a),s=new tt(new mn(e.r,128,96),new Wt({map:a,roughness:.96,metalness:0,bumpMap:i==="mars"||i==="mercury"?a:null,bumpScale:.6}))}e.atm&&(n.add(_f(e.r,e.atm[0],e.atm[1]*2,1.8)),n.add(xf(e.r,e.atm[0],e.atm[1]*2.5,1.2)))}if(n.add(s),yf.push({m:s,rate:2*Math.PI/(Math.abs(e.spin)*3600)*dl*Math.sign(e.spin)}),i==="saturn"){let a=e.r*1.24,o=e.r*2.27,c=new Mo(a,o,256,1),l=c.attributes.position,u=c.attributes.uv;for(let p=0;p<l.count;p++){let m=l.getX(p),x=l.getY(p),E=Math.hypot(m,x);u.setXY(p,(E-a)/(o-a),.5)}let d=Oi("saturn_ring.png"),h=new Wt({map:d,alphaMap:null,transparent:!0,side:hn,depthWrite:!1,roughness:1,metalness:0,emissive:1709843}),f={uC:{value:new P},uN:{value:new P(0,1,0)},uS:{value:new P},uR:{value:new P(e.r,a,o)},uOn:{value:1}},g=(p,m)=>{p.onBeforeCompile=x=>{Object.assign(x.uniforms,f),x.vertexShader=x.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(transformed,1.)).xyz;`),x.fragmentShader=x.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP;uniform vec3 uC;uniform vec3 uN;uniform vec3 uS;uniform vec3 uR;`).replace("#include <dithering_fragment>",`
        vec3 L=normalize(uS-vWP);float sh=1.;
        ${m?"vec3 oc=vWP-uC;float b=dot(oc,L);float cc=dot(oc,oc)-uR.x*uR.x;float disc=b*b-cc;if(disc>0.&&b<0.)sh=0.06;":"float dn=dot(L,uN);if(abs(dn)>0.02){float t=dot(uC-vWP,uN)/dn;if(t>0.){vec3 hp=vWP+L*t;float rr=length(hp-uC);float u=(rr-uR.y)/(uR.z-uR.y);if(u>0.&&u<1.){float dens=0.55+0.35*smoothstep(0.05,0.3,u)*(1.-smoothstep(0.55,0.62,u))+0.25*smoothstep(0.62,0.7,u)*(1.-smoothstep(0.95,1.,u));sh=1.-min(0.85,dens);}}}"}
        gl_FragColor.rgb*=mix(1.,sh,0.95);
        #include <dithering_fragment>`)},p.customProgramCacheKey=()=>m?"sring":"splanet"};g(h,!0),g(s.material,!1);let y=new tt(c,h);y.onBeforeRender=()=>{n.updateMatrixWorld();let p=n.matrixWorld.getMaxScaleOnAxis();f.uC.value.setFromMatrixPosition(n.matrixWorld),f.uN.value.set(0,1,0).transformDirection(n.matrixWorld),Fr.getWorldPosition(f.uS.value),f.uR.value.set(e.r*p,a*p,o*p)},s.onBeforeRender=y.onBeforeRender,y.rotation.x=-Math.PI/2,n.add(y)}let r=pl(i,t,e.r);i==="earth"&&(window._earth=r)}var US=xi.find(i=>i.id==="earth"),Wu=new Yt;Ci.add(Wu);var F0=new tt(new mn(3.3,96,64),new Wt({map:Oi(ss("2k_moon.jpg","moon.jpg")),roughness:1}));Wu.add(F0);pl("moon",Wu,3.3);var cf=130;function f0(i,e,t,n){let a=document.createElement("canvas");a.width=2048,a.height=1024;let o=a.getContext("2d"),c=o.createImageData(2048,1024),l=n,u=()=>(l=l*1664525+1013904223>>>0,l/4294967296),d=[];for(let g=0;g<2145;g++)d.push(u());let h=(g,y)=>{let p=g*64,m=y*32,x=Math.floor(p),E=Math.floor(m),v=p-x,w=m-E,T=(_,M)=>d[(E+M)%33*65+(x+_)%65];return(T(0,0)*(1-v)+T(1,0)*v)*(1-w)+(T(0,1)*(1-v)+T(1,1)*v)*w};for(let g=0;g<1024;g++)for(let y=0;y<2048;y++){let p=h(y/2048,g/1024)*.55+h(y*3%2048/2048,g*3%1024/1024)*.3+u()*.15,m=(g*2048+y)*4,x=Math.max(0,Math.min(1,p));c.data[m]=i[0]*x+e[0]*(1-x),c.data[m+1]=i[1]*x+e[1]*(1-x),c.data[m+2]=i[2]*x+e[2]*(1-x),c.data[m+3]=255}o.putImageData(c,0,0);for(let g=0;g<t;g++){let y=u()*2048,p=u()*1024,m=3+Math.pow(u(),3)*60,x=u()>.55,E=o.createRadialGradient(y,p,m*.2,y,p,m*1.2);E.addColorStop(0,x?"rgba(235,230,220,0.55)":"rgba(20,18,16,0.5)"),E.addColorStop(.7,x?"rgba(220,215,205,0.18)":"rgba(30,26,22,0.18)"),E.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=E,o.beginPath(),o.arc(y,p,m*1.2,0,6.283),o.fill()}let f=new fi(a);return f.colorSpace=Dt,f.anisotropy=R0,f}var Xu=[],FS=[{id:"io",tex:()=>Oi("moons/io.jpg"),r:3.5,planet:"jupiter",k:2.5,per:42,incl:.02},{id:"europa",tex:()=>Oi("moons/europa.jpg"),r:3,planet:"jupiter",k:3.1,per:78,incl:.03},{id:"ganymede",tex:()=>f0([150,140,128],[78,70,62],900,11),r:5,planet:"jupiter",k:3.9,per:130,incl:.02},{id:"callisto",tex:()=>f0([92,84,76],[44,40,36],1500,23),r:4.6,planet:"jupiter",k:4.9,per:220,incl:.04},{id:"titan",tex:()=>Oi("moons/titan.jpg"),r:4.95,planet:"saturn",k:3.7,per:170,incl:.1}];for(let i of FS){let e=xi.find(s=>s.id===i.planet),t=new Yt;Ci.add(t);let n=new tt(new mn(i.r,96,64),new Wt({map:i.tex(),roughness:1,bumpMap:null}));t.add(n),i.id==="titan"&&(t.add(new tt(new mn(i.r*1.035,64,48),new sn({color:14192698,transparent:!0,opacity:.6,depthWrite:!1}))),t.add(_f(i.r,16752704,.1,2)),t.add(xf(i.r,16751162,.12,1.4))),pl(i.id,t,i.r),Xu.push({g:t,center:e.obj.position,radius:e.r*i.k,incl:i.incl,w:2*Math.PI/i.per,phase:i.r})}var zu=new Yt;Ci.add(zu);for(let i of Object.keys(U0)){let e=Qm(i,I0,512).map(n=>new P(n[0]*ki,n[2]*ki,-n[1]*ki));e.push(e[0].clone());let t=new di(new At().setFromPoints(e),new Kn({color:6272255,transparent:!0,opacity:.11,depthWrite:!1}));zu.add(t)}{let i=Ns?2500:6e3,e=new Ys(1,1),t=e.attributes.position;for(let l=0;l<t.count;l++){let u=.7+Math.random()*.5;t.setXYZ(l,t.getX(l)*u,t.getY(l)*u*.8,t.getZ(l)*u*.9)}e.computeVertexNormals();let n=new ni(e,new Wt({color:9076595,roughness:1}),i),s=new Je,r=new jt,a=new un,o=new P,c=new P;for(let l=0;l<i;l++){let u=(2.1+Math.random()*1.2)*ki,d=Math.random()*Math.PI*2,h=(Math.random()-.5)*.12*ki*Math.random();c.set(Math.cos(d)*u,h,Math.sin(d)*u),a.set(Math.random()*6,Math.random()*6,Math.random()*6),r.setFromEuler(a);let f=.25+Math.pow(Math.random(),4)*5;o.set(f,f,f),s.compose(c,r,o),n.setMatrixAt(l,s)}n.frustumCulled=!1,Ci.add(n)}function OS(i,e){let t=new Pn().setFromObject(i),n=t.getSize(new P),s=t.getCenter(new P),r=e/Math.max(n.x,n.y,n.z),a=new Yt;i.position.sub(s);let o=new Yt;return o.add(i),o.scale.setScalar(r),a.add(o),i.traverse(c=>{c.isMesh&&c.material&&(Array.isArray(c.material)?c.material:[c.material]).forEach(u=>{u.side=hn,u.envMapIntensity!==void 0&&(u.envMapIntensity=.6),u.needsUpdate=!0})}),a}async function lr(i,e,t,n){try{let s=await C0(e),r=OS(s,t);Ci.add(r),pl(i,r,t*.55),n(r)}catch(s){console.warn("model fail",i,s)}}var Bi=US.obj.position,vf=()=>Bi.clone().negate().normalize();function qu(i,e,t,n,s=0){Xu.push({g:i,radius:e,incl:t*Math.PI/180,w:2*Math.PI/n,phase:s})}lr("iss","models/iss.glb",2.6,i=>qu(i,15.2,51.6,5520/dl*14,.4));lr("hubble","models/hubble.glb",2.3,i=>qu(i,15.9,28.5,5700/dl*16,2.2));lr("shuttle","models/shuttle.glb",2.8,i=>qu(i,16.7,51.6,5520/dl*14,.62));lr("jwst","models/jwst.glb",7,i=>{let e=vf().multiplyScalar(-1);i.position.copy(Bi).addScaledVector(e,70).add(new P(0,6,0)),i.lookAt(Bi.clone().add(vf().multiplyScalar(-1e4))),i.userData.fix=!0});lr("parker","models/parker.glb",2.4,i=>{i.position.set(0,0,0).add(new P(1,.05,.3).normalize().multiplyScalar(ml+110)),i.lookAt(0,0,0)});lr("voyager","models/voyager.glb",4,i=>{let e=Af("neptune");i.position.copy(e).add(new P(-1,.2,.5).normalize().multiplyScalar(80))});lr("cassini","models/cassini.glb",5,i=>{let e=Af("saturn");qu.sat=e,Xu.push({g:i,center:e,radius:112*2.55,incl:.05,w:2*Math.PI/260,phase:1})});lr("bennu","models/asteroid.glb",9,i=>{let e=2.6*ki;i.position.set(Math.cos(1.1)*e,12,Math.sin(1.1)*e)});var Uu=23.4392911*Math.PI/180,gl=(i,e,t)=>{let n=e*Math.cos(Uu)+t*Math.sin(Uu),s=-e*Math.sin(Uu)+t*Math.cos(Uu);return new P(i,s,-n)},BS=gl(-.0548755604,-.8734370902,-.4838350155),kS=gl(.4941094279,-.44482963,.7469822445),zS=gl(-.867666149,-.1980763734,.4559837762);{let i=Oi("8k_stars_milky_way.jpg");i.minFilter=Kt,i.generateMipmaps=!1,i.wrapS=Fn;let e=new Gt({side:gn,depthWrite:!1,uniforms:{t:{value:i},gx:{value:BS},gy:{value:kS},gz:{value:zS},vis:{value:1}},vertexShader:"varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`uniform float vis;uniform sampler2D t;uniform vec3 gx;uniform vec3 gy;uniform vec3 gz;varying vec3 d;
     void main(){vec3 n=normalize(d);vec3 g=vec3(dot(n,gx),dot(n,gy),dot(n,gz));float l=atan(g.y,g.x);float b=asin(clamp(g.z,-1.,1.));
      vec2 uv=vec2(0.5-l/6.2831853,0.5+b/3.14159265);vec3 c=texture2D(t,uv).rgb;c=pow(c,vec3(0.78))*2.6*vis;gl_FragColor=vec4(c,1.);}`}),t=new tt(new mn(1e3,48,32),e);t.renderOrder=-10,t.frustumCulled=!1,or.add(t),window._sky=t,window._mwMat=e}function HS(i){let e=i/100,t,n,s;t=e<=66?255:329.7*Math.pow(e-60,-.1332),n=e<=66?99.47*Math.log(e)-161.1:288.1*Math.pow(e-60,-.0755),s=e>=66?255:e<=19?0:138.5*Math.log(e-10)-305;let r=a=>Math.max(0,Math.min(255,a))/255;return[r(t),r(n),r(s)]}fetch("stars.bin").then(i=>i.arrayBuffer()).then(i=>{let e=new Float32Array(i),t=e.length/5,n=new Float32Array(t*3),s=new Float32Array(t*3),r=new Float32Array(t);for(let l=0;l<t;l++){let u=gl(e[l*5],e[l*5+1],e[l*5+2]);n.set([u.x*900,u.y*900,u.z*900],l*3);let d=HS(e[l*5+4]);s.set(d,l*3),r[l]=e[l*5+3]}let a=new At;a.setAttribute("position",new Nt(n,3)),a.setAttribute("col",new Nt(s,3)),a.setAttribute("mag",new Nt(r,1));let o=new Gt({transparent:!0,depthWrite:!1,blending:nn,uniforms:{pr:{value:On.getPixelRatio()},vis:{value:1}},vertexShader:"attribute vec3 col;attribute float mag;varying vec3 vc;varying float va;uniform float pr;void main(){vc=col;float b=pow(2.512,-(mag-1.5)*0.5);va=clamp(b,0.18,1.0);gl_PointSize=(1.2+clamp(b,0.,1.)*3.4)*pr;vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:"uniform float vis;varying vec3 vc;varying float va;void main(){vec2 q=gl_PointCoord-0.5;float r=length(q)*2.;float a=smoothstep(1.,0.,r);a*=a;gl_FragColor=vec4(vc*(0.6+va)*1.1,a*va*1.4*vis);}"}),c=new Yi(a,o);c.frustumCulled=!1,c.renderOrder=-9,or.add(c),window._starsMat=o,window._starGeo=a});var O0=e0.map(i=>{let e=(i[2][0]+i[2][1]/60+i[2][2]/3600)*15*Math.PI/180,t=Math.sign(i[3][0])||1,n=(Math.abs(i[3][0])+i[3][1]/60+i[3][2]/3600)*t*Math.PI/180,s=gl(Math.cos(n)*Math.cos(e),Math.cos(n)*Math.sin(e),Math.sin(n));return{ar:i[0],en:i[1],dist:i[4],dir:s}}),Yu=Ns?500:900,Mf=40,B0=new Float32Array(Yu*3);for(let i=0;i<Yu*3;i++)B0[i]=(Math.random()*2-1)*Mf;var Cf=new At,Pr=new Float32Array(Yu*6);Cf.setAttribute("position",new Nt(Pr,3));var k0=new Kn({color:11457791,transparent:!0,opacity:0,depthWrite:!1,blending:nn}),z0=new xs(Cf,k0);z0.frustumCulled=!1;or.add(z0);Qt.copy(Bi).add(new P(1,0,0));{let i=vf(),e=new P(0,1,0).cross(i).normalize(),t=i.clone().multiplyScalar(.55).addScaledVector(e,.85).add(new P(0,.25,0)).normalize();Qt.copy(Bi).addScaledVector(t,36);let n=new Je().lookAt(Qt,Bi,new P(0,1,0));Ln.setFromRotationMatrix(n)}var fn={},Ua=!1,rl=!1,nr=1;addEventListener("keydown",i=>{fn[i.code]=!0,i.code==="Space"&&i.preventDefault(),i.code==="KeyH"&&eg(),i.code==="KeyO"&&(zu.visible=!zu.visible),i.code==="KeyL"&&Se("labels").classList.toggle("off"),i.code==="KeyM"&&W0()});addEventListener("keyup",i=>fn[i.code]=!1);var ir=0,Ur=0,uf=0,If=!1,Sf=0,bf=0,Pf=null,Oa=On.domElement;Oa.addEventListener("pointerdown",i=>{Nf=i.pointerType==="touch",!(i.pointerType==="touch"&&i.clientX<innerWidth*.4&&i.clientY>innerHeight*.45)&&(If=!0,Sf=i.clientX,bf=i.clientY,Pf=i.pointerId,Oa.setPointerCapture(i.pointerId),za())});Oa.addEventListener("pointermove",i=>{if(!If||i.pointerId!==Pf)return;let e=i.pointerType==="touch"?.0042:.003;ir+=-(i.clientX-Sf)*e*60*.12,Ur+=-(i.clientY-bf)*e*60*.12,Sf=i.clientX,bf=i.clientY});var H0=i=>{i.pointerId===Pf&&(If=!1)};Oa.addEventListener("pointerup",H0);Oa.addEventListener("pointercancel",H0);Oa.addEventListener("wheel",i=>{nr=Math.max(.05,Math.min(1,nr*(i.deltaY>0?.9:1.1))),i.preventDefault()},{passive:!1});var Lr={x:0,y:0},Ir=Se("stick"),p0=Se("knob"),Fu=null;if(Ir){let i=t=>{let n=Ir.getBoundingClientRect(),s=(t.clientX-(n.left+n.width/2))/(n.width/2),r=(t.clientY-(n.top+n.height/2))/(n.height/2),a=Math.hypot(s,r);a>1&&(s/=a,r/=a),Lr.x=s,Lr.y=-r,p0.style.transform=`translate(${s*40}px,${r*40}px)`};Ir.addEventListener("pointerdown",t=>{Fu=t.pointerId,Ir.setPointerCapture(t.pointerId),i(t),za()}),Ir.addEventListener("pointermove",t=>{t.pointerId===Fu&&i(t)});let e=t=>{t.pointerId===Fu&&(Fu=null,Lr.x=Lr.y=0,p0.style.transform="")};Ir.addEventListener("pointerup",e),Ir.addEventListener("pointercancel",e)}var Ds={up:!1,down:!1,boost:!1,brake:!1,rl:!1,rr:!1};for(let[i,e]of[["bUp","up"],["bDown","down"],["bBoost","boost"],["bBrake","brake"],["bRL","rl"],["bRR","rr"]]){let t=Se(i);if(!t)continue;t.addEventListener("pointerdown",s=>{Ds[e]=!0,t.classList.add("on"),t.setPointerCapture(s.pointerId),za(),s.preventDefault()});let n=()=>{Ds[e]=!1,t.classList.remove("on")};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}var VS={rocket:'<path d="M5 15c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9s-2.1-.8-2.9-.1z"/><path d="M12 15l-3-3a22 22 0 0 1 2-4 12.9 12.9 0 0 1 11-6c0 2.7-.8 7.5-6 11a22 22 0 0 1-4 2z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0"/><path d="M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',volume:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',mute:'<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6"/><path d="m16 9 6 6"/>',max:'<path d="M8 3H5a2 2 0 0 0-2 2v3"/><path d="M21 8V5a2 2 0 0 0-2-2h-3"/><path d="M3 16v3a2 2 0 0 0 2 2h3"/><path d="M16 21h3a2 2 0 0 0 2-2v-3"/>',min:'<path d="M8 3v3a2 2 0 0 1-2 2H3"/><path d="M21 8h-3a2 2 0 0 1-2-2V3"/><path d="M3 16h3a2 2 0 0 1 2 2v3"/><path d="M16 21v-3a2 2 0 0 1 2-2h3"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',panel:'<rect x="3" y="4" width="18" height="14" rx="3"/><path d="M8 21h8"/>',route:'<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',fast:'<path d="m5 5 7 7-7 7"/><path d="m13 5 7 7-7 7"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13" r="3.6"/>',trophy:'<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0V4z"/><path d="M17 5h3v2a3 3 0 0 1-3 3"/><path d="M7 5H4v2a3 3 0 0 0 3 3"/>',quiz:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7"/><path d="M12 17h.01"/>',aurora:'<path d="M3 15c3-8 5-8 9-3s6 2 9-6"/><path d="M3 20c4-4 7-3 9-1s6 0 9-5"/>',meteor:'<path d="m4 20 11-11"/><path d="m4 14 7-7"/><circle cx="18" cy="6" r="2.5"/>',eclipse:'<circle cx="12" cy="12" r="8"/><circle cx="15" cy="12" r="7" fill="currentColor"/>',zap:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',up:'<path d="m18 15-6-6-6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',rl:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',rr:'<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',land:'<path d="M12 3v14"/><path d="m6 11 6 6 6-6"/><path d="M4 21h16"/>',takeoff:'<path d="M12 21V7"/><path d="m6 13 6-6 6 6"/><path d="M4 3h16"/>',close:'<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',rot:'<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M12 18h.01"/>',cloud:'<path d="M17.5 19a4.5 4.5 0 1 0-1.4-8.8A6 6 0 0 0 4.6 12 3.5 3.5 0 0 0 6 19z"/><path d="m9 22 1-2"/><path d="m14 22 1-2"/>',globe:'<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"/>',compass:'<circle cx="12" cy="12" r="10"/><path d="m16 8-2 6-6 2 2-6z"/>',orbit:'<circle cx="12" cy="12" r="3"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><path d="M10.4 21.9a10 10 0 0 0 9.9-15.4"/><path d="M13.6 2.1a10 10 0 0 0-9.9 15.4"/>',flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',zin:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/><path d="M11 8v6"/>',zout:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/><path d="M8 11h6"/>'},Lf=i=>`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${VS[i]}</svg>`;function _l(i,e,t){i.innerHTML=Lf(e)+(t?`<span>${t}</span>`:"")}document.querySelectorAll("[data-ic]").forEach(i=>{let e=i.dataset.l;_l(i,i.dataset.ic,e)});d0();Se("bLang").onclick=()=>af(jn()==="en"?"ar":"en");var V0=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,ll=document.documentElement,GS=!!(ll.requestFullscreen||ll.webkitRequestFullscreen)&&!V0,Df=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);async function WS(){if(!GS){Wn('\u0639\u0644\u0649 \u0627\u0644\u0622\u064A\u0641\u0648\u0646: \u0627\u0636\u063A\u0637 \u0632\u0631 \u0627\u0644\u0645\u0634\u0627\u0631\u0643\u0629 \u062B\u0645 "\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629" \u0639\u0634\u0627\u0646 \u064A\u0641\u062A\u062D \u0628\u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629');return}try{if(Df()){if((document.exitFullscreen||document.webkitExitFullscreen).call(document),screen.orientation&&screen.orientation.unlock)try{screen.orientation.unlock()}catch{}}else if(await(ll.requestFullscreen?ll.requestFullscreen({navigationUI:"hide"}):ll.webkitRequestFullscreen()),Ns&&screen.orientation&&screen.orientation.lock)try{await screen.orientation.lock("landscape")}catch{}}catch{Wn("\u0627\u0644\u0645\u062A\u0635\u0641\u062D \u0645\u0646\u0639 \u0645\u0644\u0621 \u0627\u0644\u0634\u0627\u0634\u0629")}}function G0(){_l(Se("bFS"),Df()?"min":"max")}document.addEventListener("fullscreenchange",G0);document.addEventListener("webkitfullscreenchange",G0);Se("bFS").onclick=WS;var m0=0;function Wn(i){let e=Se("toast");e.textContent=i,e.classList.add("show"),clearTimeout(m0),m0=setTimeout(()=>e.classList.remove("show"),4500)}Se("bCock").onclick=()=>{document.body.classList.toggle("cockpit"),Se("bCock").classList.toggle("act",document.body.classList.contains("cockpit"))};Se("bPortraitOk").onclick=()=>document.body.classList.add("portok");Ns&&!V0&&screen.orientation&&screen.orientation.lock&&addEventListener("pointerdown",function i(){Df()&&screen.orientation.lock("landscape").catch(()=>{}),removeEventListener("pointerdown",i)},{once:!0});var Pt,Gn,Na,Dr=!1;function xl(){if(Pt)return;try{Pt=new(window.AudioContext||window.webkitAudioContext)}catch{return}let i=Pt.sampleRate*3,e=Pt.createBuffer(1,i,Pt.sampleRate),t=e.getChannelData(0),n=0;for(let o=0;o<i;o++){let c=Math.random()*2-1;n=(n+.02*c)/1.02,t[o]=n*3.5}let s=Pt.createBufferSource();s.buffer=e,s.loop=!0,Na=Pt.createBiquadFilter(),Na.type="lowpass",Na.frequency.value=180,Gn=Pt.createGain(),Gn.gain.value=0;let r=Pt.createOscillator();r.type="sine",r.frequency.value=48;let a=Pt.createGain();a.gain.value=.05,s.connect(Na),Na.connect(Gn),r.connect(a),a.connect(Gn),Gn.connect(Pt.destination),s.start(),r.start(),window._osc=r}function W0(){Dr=!Dr,_l(Se("bMute"),Dr?"mute":"volume"),Pt&&(Dr?Pt.suspend():Pt.resume())}Se("bMute").addEventListener("click",W0);var Nf=!1,X0={keys:fn,joy:Lr,hold:Ds};function q0(){let i=[];if(window._sky){let e=new tt(window._sky.geometry,window._mwMat);e.renderOrder=-10,e.frustumCulled=!1,i.push(e)}if(window._starGeo){let e=new Yi(window._starGeo,window._starsMat);e.frustumCulled=!1,e.renderOrder=-9,i.push(e)}return i}var Xt=i0({renderer:On,camera:Ht,isMobile:Ns,onExit:()=>{},getTex:i=>i==="earth"?window._texEarth:window._texJup,makeStars:q0,setStarVis:i=>{window._mwMat&&(window._mwMat.uniforms.vis.value=i),window._starsMat&&(window._starsMat.uniforms.vis.value=i)},getAudio:()=>Pt,loadGLB:C0,loadTex:(i,e)=>new Promise((t,n)=>new Zs().load(i,s=>{e&&(s.colorSpace=Dt),t(s)},void 0,n)),loadHDR:i=>new Promise((e,t)=>new Eu().load(i,n=>{n.mapping=va,e(n)},void 0,t)),input:X0,takeLook:()=>{let i={yaw:ir,pitch:Ur,touch:Nf};return ir=0,Ur=0,i},onSample:(i,e)=>{Jn.onSample(),Wn(jn()==="en"?"Sample "+i+" of "+e+" collected +10":"\u0639\u064A\u0646\u0629 "+i+" \u0645\u0646 "+e+" \u0627\u062A\u062C\u0645\u0639\u062A +10")},onFlag:()=>{Jn.onFlag()}}),sr=null,an=a0({renderer:On,camera:Ht,isMobile:Ns,input:X0,makeStars:q0,lang:jn,setStarVis:i=>{window._mwMat&&(window._mwMat.uniforms.vis.value=i),window._starsMat&&(window._starsMat.uniforms.vis.value=i)},takeLook:()=>{let i={yaw:ir,pitch:Ur,touch:Nf};return ir=0,Ur=0,i}});an.onSystem=i=>Jn.onSystem(i);an.onPlanet=i=>Jn.onPlanet(i);an.onStage=()=>{let i=an.stage(),e=jn()==="en";Se("gxGal").classList.toggle("act",i==="galaxy"),Se("gxNear").classList.toggle("act",i==="near"),Se("gxBack").title=i==="system"?e?"Back to the chart":"\u0627\u0631\u062C\u0639 \u0644\u0644\u062E\u0631\u064A\u0637\u0629":e?"Back to the ship":"\u0627\u0631\u062C\u0639 \u0644\u0644\u0645\u0631\u0643\u0628\u0629",Se("gxhint").textContent=i==="system"?e?"Free flight: drag to look, WASD move, R/Space up, F/C down, Shift fast. Pick a planet below.":"\u0637\u064A\u0631\u0627\u0646 \u062D\u0631: \u0627\u0633\u062D\u0628 \u0644\u0644\u062A\u0648\u062C\u064A\u0647\u060C WASD \u0644\u0644\u062D\u0631\u0643\u0629\u060C R/\u0645\u0633\u0627\u0641\u0629 \u0641\u0648\u0642\u060C F/C \u062A\u062D\u062A\u060C Shift \u0633\u0631\u0639\u0629. \u0627\u062E\u062A\u0627\u0631 \u0643\u0648\u0643\u0628 \u0645\u0646 \u0627\u0644\u0634\u0631\u064A\u0637 \u0627\u0644\u0644\u064A \u062A\u062D\u062A.":an.info};function Y0(){an.active||Xt.active||(za(),xl(),Pt&&Pt.state==="suspended"&&!Dr&&Pt.resume(),an.enter(),fl.scene=an.scene,Ht.fov=60,Ht.position.set(0,0,0),Ht.updateProjectionMatrix(),Gn&&Gn.gain.setTargetAtTime(0,Pt.currentTime,.05),Se("dest").classList.remove("open"),Se("bGalaxy").classList.add("act"),window._noflare=!0)}function Ku(){an.active&&(an.exit(),fl.scene=or,Ht.near=.04,Ht.far=5e5,Ht.fov=ku=65,Ht.position.set(0,0,0),Ht.updateProjectionMatrix(),window._noflare=!1,Se("bGalaxy").classList.remove("act"),Gn&&Pt&&Gn.gain.setTargetAtTime(.18,Pt.currentTime,.3))}Se("bGalaxy").onclick=()=>{an.active?Ku():Y0()};Se("gxGal").onclick=()=>an.showGalaxy();Se("gxNear").onclick=()=>an.showNear();Se("gxBack").onclick=()=>{an.stage()==="system"?an.leaveSystem():Ku()};Se("gxIn").onclick=()=>an.zoom(.8);Se("gxOut").onclick=()=>an.zoom(1.25);Jn.init({total:23,toast:Wn,lang:jn,icon:Lf});function K0(){if(!Xt.active)return;let i=Xt.plantFlag(),e=jn()==="en";i>0?Wn(e?"Flag #"+i+" planted! +15":"\u0639\u0644\u0645 \u0631\u0642\u0645 "+i+" \u0627\u062A\u0631\u0641\u0639! +15"):Wn(i===-1?e?"Stand on the ground to plant a flag":"\u0644\u0627\u0632\u0645 \u062A\u0643\u0648\u0646 \u0648\u0627\u0642\u0641 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636 \u0639\u0634\u0627\u0646 \u062A\u0631\u0641\u0639 \u0627\u0644\u0639\u0644\u0645":i===-2?e?"No solid ground here":"\u0645\u0641\u064A\u0634 \u0623\u0631\u0636 \u0635\u0644\u0628\u0629 \u0647\u0646\u0627":e?"Flag limit reached here (5)":"\u0648\u0635\u0644\u062A \u0644\u0644\u062D\u062F \u0627\u0644\u0623\u0642\u0635\u0649 \u0647\u0646\u0627 (5 \u0623\u0639\u0644\u0627\u0645)")}Se("bFlag").onclick=K0;addEventListener("keydown",i=>{i.code==="KeyF"&&Xt.active&&K0()});function Ba(i){if(!ts[i]||Xt.active)return;xl(),Pt&&Pt.state==="suspended"&&!Dr&&Pt.resume(),za(),sr=i,Ri.set(0,0,0),Xt.enter(i),fl.scene=Xt.scene,Ht.near=.25,Ht.far=6e5,Ht.fov=75,Ht.position.set(0,0,0),Ht.updateProjectionMatrix(),document.body.classList.add("landed"),Se("dest").classList.remove("open"),Gn&&Gn.gain.setTargetAtTime(0,Pt.currentTime,.05),Se("bWx").style.display=Xt.hasWeather()?"flex":"none",Se("bWx").classList.remove("act"),_l(Se("bWx"),"cloud",i==="mars"?"\u0639\u0627\u0635\u0641\u0629 \u063A\u0628\u0627\u0631":"\u0645\u0637\u0631 \u0648\u0631\u0639\u062F");let e=ts[i];Se("sName").textContent=e.ar,Se("sFacts").textContent=e.facts,Se("sG").textContent=e.g.toFixed(2)+" \u0645/\u062B\xB2  ("+(e.g/9.81*100).toFixed(0)+"% \u0645\u0646 \u0627\u0644\u0623\u0631\u0636)",Se("sP").textContent=e.press,Se("sT").textContent=e.temp,Se("sW").textContent=e.wind;let t=.53/e.au;Se("sSun").textContent=t.toFixed(2)+"\xB0 ("+(t/.53*100).toFixed(0)+"% \u0645\u0646 \u062D\u062C\u0645\u0647\u0627 \u0639\u0646\u062F\u0646\u0627)",window.__landedId=i,Jn.onLand(i),XS(i),window.__fastT=!1,Se("bFast").classList.remove("act"),Z0(),Se("bQuiz").style.display=Jn.hasQuiz(i)?"flex":"none",Wn("\u0646\u0632\u0644\u062A \u0639\u0644\u0649 "+e.ar+" \xB7 \u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A \u0647\u0646\u0627 "+er((Ia[i]||{sol:24}).sol,!1)+" \u0648\u0627\u0644\u0648\u0642\u062A \u0645\u062A\u0633\u0627\u0631\u0639")}var g0="ar";function Z0(){let i=sr,e=Ia[i];if(!e)return;let t=jn()==="en",n=0,s=(f,g)=>{Se(f).textContent=g};s("tD1",t?"Real solar day":"\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u0634\u0645\u0633\u064A \u0627\u0644\u062D\u0642\u064A\u0642\u064A"),s("tD2",t?"Local time":"\u0627\u0644\u0648\u0642\u062A \u0627\u0644\u0645\u062D\u0644\u064A"),s("tD3",t?"Time speed":"\u0633\u0631\u0639\u0629 \u0627\u0644\u0648\u0642\u062A \u0647\u0646\u0627"),s("tD4",t?"Real year":"\u0627\u0644\u0633\u0646\u0629 \u0627\u0644\u062D\u0642\u064A\u0642\u064A\u0629"),s("sDay",er(e.sol,t)),s("tD0",t?"Your weight (70 kg on Earth)":"\u0648\u0632\u0646\u0643 (70 \u0643\u062C\u0645 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636)"),s("sWeight",(70*ts[i].g/9.81).toFixed(1)+(t?" kg":" \u0643\u062C\u0645"));let r=wu(i),a=e.sol*3600/r;s("sRate",(t?"x":"\xD7")+Math.round(a).toLocaleString("en")+(t?" (1 day = ":" (\u0627\u0644\u064A\u0648\u0645 = ")+(r>=60?Math.round(r/60*10)/10+(t?" min)":" \u062F\u0642\u064A\u0642\u0629)"):Math.round(r)+(t?" s)":" \u062B\u0627\u0646\u064A\u0629)")));let o=e.yr,c=t0[i];s("sYear",c?er(o*24,t)+(t?" around its planet":" \u062D\u0648\u0627\u0644\u064A \u0643\u0648\u0643\u0628\u0647"):o>=700?(o/365.256).toFixed(2)+(t?" Earth years":" \u0633\u0646\u0629 \u0623\u0631\u0636\u064A\u0629"):o.toFixed(1)+(t?" Earth days":" \u064A\u0648\u0645 \u0623\u0631\u0636\u064A"));let l=c?"":t?" = "+Math.round(o*24/e.sol).toLocaleString("en")+" local days":" = "+Math.round(o*24/e.sol).toLocaleString("en")+" \u064A\u0648\u0645 \u0645\u062D\u0644\u064A";c||s("sYear",Se("sYear").textContent+l);let u=(t?"Axial tilt: ":"\u0645\u064A\u0644 \u0627\u0644\u0645\u062D\u0648\u0631: ")+e.tilt+"\xB0. ",d=t?"How time is measured here: the day is split into 24 local hours (1 local hour = "+er(e.sol/24,!0)+" of real time). Noon is when the Sun is highest. ":"\u0627\u0644\u0648\u0642\u062A \u0628\u064A\u062A\u0642\u0627\u0633 \u0647\u0646\u0627: \u0627\u0644\u064A\u0648\u0645 \u0645\u062A\u0642\u0633\u0645 24 \u0633\u0627\u0639\u0629 \u0645\u062D\u0644\u064A\u0629 (\u0627\u0644\u0633\u0627\u0639\u0629 \u0627\u0644\u0645\u062D\u0644\u064A\u0629 = "+er(e.sol/24,!1)+" \u0645\u0646 \u0627\u0644\u0648\u0642\u062A \u0627\u0644\u062D\u0642\u064A\u0642\u064A). \u0627\u0644\u0638\u0647\u0631 \u0644\u0645\u0627 \u0627\u0644\u0634\u0645\u0633 \u062A\u0643\u0648\u0646 \u0623\u0639\u0644\u0649 \u0646\u0642\u0637\u0629. ",h=(t?"One spin relative to the stars: ":"\u0644\u0641\u0651\u0629 \u0643\u0627\u0645\u0644\u0629 \u062D\u0648\u0627\u0644\u064A \u0646\u0641\u0633\u0647 \u0628\u0627\u0644\u0646\u0633\u0628\u0629 \u0644\u0644\u0646\u062C\u0648\u0645: ")+er(e.sid,t)+". ";s("sTime",u+h+d+e.note[t?1:0])}Se("bShot").onclick=()=>{Jn.onPhoto(!!sr&&sr!=="earth"),On.domElement.toBlob(i=>{if(!i)return;let e=document.createElement("a");e.href=URL.createObjectURL(i),e.download="starship-"+(sr||$t&&$t.id||"space")+".png",document.body.appendChild(e),e.click(),setTimeout(()=>{URL.revokeObjectURL(e.href),e.remove()},1500),Wn(jn()==="en"?"Photo saved":"\u0627\u062A\u062D\u0641\u0638\u062A \u0627\u0644\u0635\u0648\u0631\u0629")},"image/png")};Se("bFast").onclick=()=>{Jn.onEvent("fast"),window.__fastT=!window.__fastT,Se("bFast").classList.toggle("act",window.__fastT)};var hf={aurora:["\u0634\u0641\u0642 \u0642\u0637\u0628\u064A","Aurora","aurora"],meteors:["\u0632\u062E\u0629 \u0634\u0647\u0628","Meteor shower","meteor"],eclipse:["\u0643\u0633\u0648\u0641 \u0627\u0644\u0634\u0645\u0633","Solar eclipse","eclipse"]};function XS(i){let e=Se("phen");e.innerHTML="";for(let t of Xt.phenList()){let n=document.createElement("button");n.dataset.t=t,n.title=hf[t][0],_l(n,hf[t][2],hf[t][0]),n.onclick=()=>{let s=Xt.phen(t);s&&(t==="eclipse"?(Jn.onEvent("eclipse"),Wn("\u0643\u0633\u0648\u0641 \u0627\u0644\u0634\u0645\u0633 \u0628\u062F\u0623: \u062E\u062F \u0628\u0627\u0644\u0643 \u0645\u0646 \u0627\u0644\u0636\u0648\u0621 \u0648\u0647\u0648 \u0628\u064A\u0642\u0644"),n.classList.add("act"),setTimeout(()=>n.classList.remove("act"),5e4)):(n.classList.toggle("act",s.on),s.on&&(Jn.onEvent(t==="aurora"?"aurora":"meteors"),Wn(t==="aurora"?"\u0627\u0644\u0634\u0641\u0642 \u0627\u0644\u0642\u0637\u0628\u064A \u0638\u0647\u0631 (\u062D\u0648\u0644\u062A \u0627\u0644\u0648\u0642\u062A \u0644\u0644\u064A\u0644 \u0639\u0634\u0627\u0646 \u062A\u0634\u0648\u0641\u0647)":"\u0632\u062E\u0629 \u0634\u0647\u0628 (\u062D\u0648\u0644\u062A \u0627\u0644\u0648\u0642\u062A \u0644\u0644\u064A\u0644)"))))},e.appendChild(n)}}function Uf(){if(window.__landedId=null,Jn.closeQuiz(),!Xt.active)return;let i=xi.find(s=>s.id===sr);Xt.exit(),fl.scene=or,Ht.near=.04,Ht.far=5e5,Ht.updateProjectionMatrix(),Ht.position.set(0,0,0),document.body.classList.remove("landed");let e=i.obj.position.clone(),n=e.clone().normalize().negate().multiplyScalar(.7).add(new P(.5,.3,.4)).normalize();Qt.copy(e).addScaledVector(n,i.r*2.4+1),ka.lookAt(Qt,e,Hu),Ln.setFromRotationMatrix(ka),Ri.set(0,0,0),sr=null,Gn&&Pt&&Gn.gain.setTargetAtTime(.18,Pt.currentTime,.3)}Se("bTake").onclick=Uf;Se("bWx").onclick=()=>{let i=Xt.weather();i&&Jn.onEvent("storm"),Se("bWx").classList.toggle("act",i),Wn(i?sr==="earth"?"\u0639\u0627\u0635\u0641\u0629 \u0645\u0637\u0631 \u0648\u0631\u0639\u062F":"\u0639\u0627\u0635\u0641\u0629 \u063A\u0628\u0627\u0631":"\u0627\u0644\u062C\u0648 \u0631\u062C\u0639 \u0635\u0627\u0641\u064A")};addEventListener("keydown",i=>{i.code==="KeyK"&&Xt.active&&Xt.hasWeather()&&Se("bWx").click()});Se("bLand").onclick=()=>{ar?Ba(ar.id):$t&&ts[$t.id]?Ba($t.id):Wn("\u0627\u0644\u062C\u0633\u0645 \u062F\u0647 \u0645\u0634 \u064A\u0646\u0641\u0639 \u062A\u0646\u0632\u0644 \u0639\u0644\u064A\u0647 (\u063A\u0627\u0632 \u0623\u0648 \u0634\u0645\u0633)")};addEventListener("keydown",i=>{i.code==="KeyG"&&!Xt.active&&!an.active&&ar&&Ba(ar.id),i.code==="Escape"&&Xt.active&&Uf(),i.code==="Escape"&&an.active&&Ku()});var Mn=null,Da=new jt,ka=new Je,Hu=new P(0,1,0);function qS(i){return i.obj.position}function Zu(i){let e=xi.find(u=>u.id===i);if(!e)return;let t=qS(e).clone(),n=Qt.clone().sub(t);n.length()<.001&&n.set(1,0,0),n.normalize();let s=e.r*(e.id==="sun"?2.6:e.r<5?5:3.6)+(e.r<5?4:2),r=t.clone().addScaledVector(n,s),a=t.clone().normalize().negate();if(e.id!=="sun"&&e.id!=="moon"&&e.r>5&&Qt.distanceTo(t)>e.r*30){let u=new P().crossVectors(Hu,a).normalize(),d=a.clone().multiplyScalar(-0).add(a.clone().multiplyScalar(.62)).addScaledVector(u,.6).add(new P(0,.2,0)).normalize();r.copy(t).addScaledVector(d,s)}ka.lookAt(r,t,Hu);let o=new jt().setFromRotationMatrix(ka),c=Qt.distanceTo(r),l=Math.max(2.5,Math.min(9,1.6+Math.log10(c+1)*1.9));Mn={start:Qt.clone(),end:r,startQ:Ln.clone(),endQ:o,t:0,dur:l,target:e},Ri.set(0,0,0),Se("dest").classList.remove("open"),YS(e)}function za(){Mn&&(Mn=null)}var _0=i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,al=null;function YS(i){al=i}var KS=["earth","moon","iss","hubble","shuttle","jwst","sun","parker","mercury","venus","mars","bennu","jupiter","io","europa","ganymede","callisto","saturn","titan","cassini","uranus","neptune","voyager"],ZS=Se("destlist");for(let i of KS){let e=Ps[i],t=document.createElement("button");t.className="dbtn",t.innerHTML=`<b>${e.ar}</b><span>${e.en}${ts[i]?" \xB7 "+Lf("land"):""}</span>`,t.onclick=()=>{Zu(i),xl()},ZS.appendChild(t)}Se("bDest").onclick=()=>Se("dest").classList.toggle("open");Se("bClose").onclick=()=>Se("dest").classList.remove("open");var Fa=-1,J0=null,x0=["earth","moon","iss","sun","mercury","venus","mars","jupiter","io","saturn","titan","neptune"];function j0(){if(Fa<0)return;let i=x0[Fa%x0.length];Fa++,Zu(i),J0=setTimeout(j0,16e3)}function JS(){if(Fa>=0){Fa=-1,clearTimeout(J0),Se("bTour").classList.remove("act"),Wn("\u0648\u0642\u0641\u062A \u0627\u0644\u062C\u0648\u0644\u0629");return}Fa=0,Se("bTour").classList.add("act"),Wn("\u062C\u0648\u0644\u0629 \u0645\u0648\u062C\u0651\u0647\u0629: \u0647\u0646\u0632\u0648\u0631 \u0623\u0647\u0645 \u0627\u0644\u0623\u062C\u0631\u0627\u0645 \u0648\u0627\u062D\u062F \u0648\u0631\u0627 \u0627\u0644\u062A\u0627\u0646\u064A"),j0()}Se("bTour").onclick=JS;var cl={},jS=Se("labels");function $0(i,e,t){let n=document.createElement("div");return n.className="lbl",n.innerHTML=e,t&&(n.onclick=t),jS.appendChild(n),cl[i]=n,n}for(let i of xi);function Q0(){for(let i of xi)cl[i.id]||$0(i.id,`<i></i><b>${i.info.ar}</b><span>${i.info.en}</span>`,()=>{Zu(i.id),xl()})}O0.forEach((i,e)=>$0("s"+e,`<i class="st"></i><b>${i.ar}</b><span>${i.en} \xB7 ${i.dist}</span>`));function eg(){document.body.classList.toggle("nohud")}Se("bHud").onclick=eg;function ns(i,e=0){return i.toLocaleString("en-US",{maximumFractionDigits:e,minimumFractionDigits:e})}var df=Se("info"),ul=null,y0=0;function $S(){ul==="iss"&&fetch("https://api.wheretheiss.at/v1/satellites/25544").then(i=>i.json()).then(i=>{let e=Se("issLive");if(!e||ul!=="iss")return;let t=jn()==="en",n=i.latitude,s=i.longitude;e.textContent=(t?"LIVE now: ":"\u0645\u0628\u0627\u0634\u0631 \u062F\u0644\u0648\u0642\u062A\u064A: ")+Math.abs(n).toFixed(2)+"\xB0"+(n>=0?"N":"S")+" "+Math.abs(s).toFixed(2)+"\xB0"+(s>=0?"E":"W")+(t?" \xB7 altitude ":" \xB7 \u0627\u0631\u062A\u0641\u0627\u0639 ")+i.altitude.toFixed(0)+(t?" km \xB7 ":" \u0643\u0645 \xB7 ")+(i.velocity/3600).toFixed(2)+(t?" km/s":" \u0643\u0645/\u062B")}).catch(()=>{})}var QS=new Io,Ju=!1,Zt=new P,ol=new P,v0=new P,M0=new P,S0=new P,ff=0,b0=1,$t=null,Nr=1e9,ku=65,Ef=0;function tg(){let i=null,e=1e18;for(let n of xi){if(!n.obj.visible)continue;let s=Qt.distanceTo(n.obj.position)-n.r;s<e&&(e=s,i=n)}$t=i,Nr=e,ar=null;let t=1e18;for(let n of xi){if(!ts[n.id]||!n.obj.visible)continue;let s=Qt.distanceTo(n.obj.position)-n.r;s<n.r*4.5+30&&s<t&&(t=s,ar=n)}}var ar=null,E0=new P,pf=null;function e1(){if(Mn||!$t||Nr>$t.r*8+50||$t.id==="sun"){pf=null;return}let i=$t.obj.position;pf===$t.id&&Qt.add(ol.copy(i).sub(E0)),pf=$t.id,E0.copy(i)}function t1(i){ff+=i;for(let I of yf)I.m.rotation.y+=I.rate*i;P0.rotation.y+=6e-4*i;let e=ff*.02+1;Wu.position.set(Bi.x+Math.cos(e)*cf,Bi.y+Math.sin(e)*cf*.09,Bi.z+Math.sin(e)*cf),F0.rotation.y=-e;for(let I of Xu){let R=I.center||Bi,D=I.phase+ff*I.w*(I.center,1),F=Math.cos(D)*I.radius,H=Math.sin(D)*I.radius;Zt.set(F,H*Math.sin(I.incl),H*Math.cos(I.incl)),I.g.position.copy(R).add(Zt),I.g.rotation.y=-D}let t=Ln.clone().invert();Zt.copy(Bi).negate().normalize().applyQuaternion(t),Gu.value.copy(Zt);let n=0,s=0,r=0,a=0;(fn.KeyW||fn.ArrowUp)&&(n+=1),(fn.KeyS||fn.ArrowDown)&&(n-=1),(fn.KeyD||fn.ArrowRight)&&(s+=1),(fn.KeyA||fn.ArrowLeft)&&(s-=1),fn.KeyR&&(r+=1),fn.KeyF&&(r-=1),fn.KeyE&&(a-=1),fn.KeyQ&&(a+=1),n+=Lr.y,s+=Lr.x,Ds.up&&(r+=1),Ds.down&&(r-=1),Ds.rl&&(a+=1),Ds.rr&&(a-=1),Ua=fn.ShiftLeft||fn.ShiftRight||Ds.boost,rl=fn.Space||Ds.brake,fn.KeyZ&&(nr=Math.min(1,nr+i*.6)),fn.KeyX&&(nr=Math.max(.05,nr-i*.6)),(n||s||r||a||rl)&&za(),fn.KeyJ&&(ir+=2*i*60*.1),fn.KeyL;let o=1-Math.exp(-i*6),c=ir*o,l=Ur*o;ir-=c,Ur-=l,uf+=(a*1.3-uf)*Math.min(1,i*4),Mn||(Da.setFromAxisAngle(Zt.set(0,1,0),c),Ln.multiply(Da),Da.setFromAxisAngle(Zt.set(1,0,0),l),Ln.multiply(Da),Da.setFromAxisAngle(Zt.set(0,0,1),uf*i),Ln.multiply(Da),Ln.normalize()),e1(),tg(),b0=Math.max(.5,Math.min(7e3,Nr*.75));let u=b0*(Ua?5:1)*nr;if(v0.set(0,0,-1).applyQuaternion(Ln),M0.set(1,0,0).applyQuaternion(Ln),S0.set(0,1,0).applyQuaternion(Ln),Mn){Mn.t+=i/Mn.dur;let I=Math.min(1,Mn.t),R=_0(I),D=Qt.clone();Qt.lerpVectors(Mn.start,Mn.end,R),Ri.copy(Qt).sub(D).divideScalar(Math.max(i,1e-4)),Ln.slerpQuaternions(Mn.startQ,Mn.endQ,_0(Math.min(1,I*1.8))),I>=1&&(Mn=null,Ri.set(0,0,0))}else{Zt.set(0,0,0).addScaledVector(v0,n).addScaledVector(M0,s).addScaledVector(S0,r),Zt.lengthSq()>1&&Zt.normalize(),Zt.multiplyScalar(u),rl&&Zt.set(0,0,0);let I=rl?8:Zt.lengthSq()>0?2.2:1.2;Ri.lerp(Zt,1-Math.exp(-i*I)),Qt.addScaledVector(Ri,i);for(let R of xi){let D=R.obj.position,F=Qt.distanceTo(D),H=R.r*(R.id==="sun"?1.01:1.035)+.15;if(F<H&&ts[R.id]&&!Xt.active){Ba(R.id);return}if(F<H){ol.copy(Qt).sub(D).normalize(),Qt.copy(D).addScaledVector(ol,H);let L=Ri.dot(ol);L<0&&Ri.addScaledVector(ol,-L)}}}Ci.position.copy(Qt).negate(),Ht.quaternion.copy(Ln),window.__camOff&&Ht.quaternion.multiply(window.__camOff);let d=Ri.length();Ef+=(d-Ef)*Math.min(1,i*5);let h=Math.min(1,Math.log10(1+d)/3.2),f=65+h*(Mn?26:14);ku+=(f-ku)*Math.min(1,i*4),Ht.fov=window.__camFov||ku,Ht.updateProjectionMatrix(),wf.strength=.5+Math.min(.35,h*.3);let g=B0,y=Ri.clone().applyQuaternion(Ln.clone().invert()),p=Mf,m=0,x=Math.min(18,d*.012+0),E=y.clone(),v=-y.x*i,w=-y.y*i,T=-y.z*i,_=Mf*(1+Math.min(1.5,d/300));for(let I=0;I<Yu;I++){let R=g[I*3]+v,D=g[I*3+1]+w,F=g[I*3+2]+T;R>p&&(R-=2*p),R<-p&&(R+=2*p),D>p&&(D-=2*p),D<-p&&(D+=2*p),F>p&&(F-=2*p),F<-p&&(F+=2*p),g[I*3]=R,g[I*3+1]=D,g[I*3+2]=F;let H=Math.max(.02,Math.min(30,Math.hypot(y.x,y.y,y.z)*.025)),L=Math.hypot(y.x,y.y,y.z)||1;Pr[I*6]=R,Pr[I*6+1]=D,Pr[I*6+2]=F,Pr[I*6+3]=R+y.x/L*H,Pr[I*6+4]=D+y.y/L*H,Pr[I*6+5]=F+y.z/L*H}Cf.attributes.position.needsUpdate=!0,k0.opacity=Math.min(.9,.12+Math.min(1,d/200)*.7)*(Nr<3?.2:1)*(d>.05?1:.25),window._osc&&Pt&&!Dr?(Gn.gain.setTargetAtTime(.18+h*.6,Pt.currentTime,.2),Na.frequency.setTargetAtTime(160+h*900+(Ua?300:0),Pt.currentTime,.2),window._osc.frequency.setTargetAtTime(44+h*70,Pt.currentTime,.2)):Gn&&Gn.gain.setTargetAtTime(0,Pt.currentTime,.1);let M=Ua&&d>20||Mn?.0016*h:0;Ht.position.set((Math.random()-.5)*M*60,(Math.random()-.5)*M*60,0)}function n1(){{let g=ar&&!Mn;Se("bLand").classList.toggle("show",!!g),g&&(Se("bLand").querySelector("span").textContent="\u0647\u0628\u0648\u0637 \u0639\u0644\u0649 "+ar.info.ar.split(" (")[0])}let i=Math.max(Nr/$t.r,1e-4),e=Math.max(0,Math.min(1,(Math.log(i)-Math.log(3))/(Math.log(300)-Math.log(3)))),t=Math.exp(Math.log($t.kmPerU)*(1-e)+Math.log(PS)*e),n=Ef*t,s;n>of*.01?s=`<b>${ns(n/of,n/of<10?2:0)}</b> <u>\xD7 \u0633\u0631\u0639\u0629 \u0627\u0644\u0636\u0648\u0621</u>`:n>=1?s=`<b>${ns(n,n<100?1:0)}</b> <u>\u0643\u0645/\u062B</u>`:s=`<b>${ns(n*1e3,0)}</b> <u>\u0645/\u062B</u>`,Se("hSpeed").innerHTML=s,Se("hThr").style.width=nr*100+"%";let r=Math.max(0,Nr)*$t.kmPerU;Se("hNear").textContent=$t.info.ar+" \xB7 "+$t.info.en,Se("hAlt").innerHTML=r>=1e6?`<b>${ns(r/1e6,2)}</b> <u>\u0645\u0644\u064A\u0648\u0646 \u0643\u0645</u>`:r>=10?`<b>${ns(r,0)}</b> <u>\u0643\u0645</u>`:r>=.1?`<b>${ns(r*1e3,0)}</b> <u>\u0645</u>`:`<b>${ns(r*1e3,1)}</b> <u>\u0645</u>`;let a=Qt.length()/ki;Se("hSun").innerHTML=`<b>${ns(a,a<10?3:2)}</b> <u>\u0648\u062D\u062F\u0629 \u0641\u0644\u0643\u064A\u0629</u>`;let o=a*8.317;Se("hLight").innerHTML=o<60?`<b>${ns(o,1)}</b> <u>\u062F\u0642\u064A\u0642\u0629 \u0636\u0648\u0626\u064A\u0629</u>`:`<b>${ns(o/60,2)}</b> <u>\u0633\u0627\u0639\u0629 \u0636\u0648\u0626\u064A\u0629</u>`,Se("hMode").textContent=Mn?"\u0642\u0641\u0632\u0629 \u0622\u0644\u064A\u0629":Ua?"\u062A\u0639\u0632\u064A\u0632":rl?"\u0641\u0631\u0627\u0645\u0644":"\u0625\u0628\u062D\u0627\u0631",Se("hMode").className=Mn?"warp":Ua?"boost":"";let c=Nr<$t.r*7+10&&!Mn;if(c){if(ul!==$t.id){ul=$t.id,Jn.onVisit($t.id);let g=$t.info;df.innerHTML=`<h3>${g.ar}<small>${g.en}</small></h3><ul>${g.facts.map(y=>`<li>${y}</li>`).join("")}${$t.id==="iss"?'<li id="issLive">\u2026</li>':""}${Ia[$t.id]?"<li>"+(jn()==="en"?"Real day (sunrise to sunrise): ":"\u0627\u0644\u064A\u0648\u0645 \u0627\u0644\u062D\u0642\u064A\u0642\u064A (\u0645\u0646 \u0634\u0631\u0648\u0642 \u0644\u0634\u0631\u0648\u0642): ")+er(Ia[$t.id].sol,jn()==="en")+"</li>":""}</ul>`}$t.id==="iss"&&(y0-=1)<=0&&(y0=300,$S()),df.classList.add("show")}else df.classList.remove("show"),c||(ul=null);let l=innerWidth,u=innerHeight,d=Ln.clone().invert(),h=1/Math.tan(Ht.fov*Math.PI/360),f=l/u;Q0();for(let g of xi){let y=cl[g.id];Zt.copy(g.obj.position).sub(Qt).applyQuaternion(d);let p=Zt.length();if(Zt.z>=-.001||g.obj.visible===!1){y.style.display="none";continue}let m=Zt.x/-Zt.z*h/f,x=Zt.y/-Zt.z*h;if(Math.abs(m)>1.05||Math.abs(x)>1.05){y.style.display="none";continue}let E=g.r/p*h*u/2,v=g.r<10,w=p-g.r;if(v&&w>g.r*600+60||g.id==="moon"&&p>900||E>110){y.style.display="none";continue}y.style.display="",y.style.transform=`translate(${(m*.5+.5)*l}px,${(.5-x*.5)*u}px)`,y.style.opacity=Math.min(1,.25+E/30)*(y===cl[al&&al.id],1),y.classList.toggle("tgt",!!al&&al.id===g.id)}O0.forEach((g,y)=>{let p=cl["s"+y];if(Zt.copy(g.dir).applyQuaternion(d),Zt.z>=-.001){p.style.display="none";return}let m=Zt.x/-Zt.z*h/f,x=Zt.y/-Zt.z*h;if(Math.abs(m)>1||Math.abs(x)>1){p.style.display="none";return}p.style.display="",p.style.transform=`translate(${(m*.5+.5)*l}px,${(.5-x*.5)*u}px)`})}var il=0,mf=0,Ou=0,gf=60,rr=document.createElement("div");rr.id="flare";rr.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:2;overflow:hidden;mix-blend-mode:screen";var T0=[[0,260,"rgba(255,235,190,.55)",0],[0,90,"rgba(255,255,255,.35)",0],[.35,46,"rgba(120,200,255,.28)",1],[.62,70,"rgba(255,170,90,.22)",1],[.9,34,"rgba(160,255,200,.25)",1],[1.25,120,"rgba(255,120,200,.16)",1],[1.7,58,"rgba(150,170,255,.2)",1]].map(([i,e,t,n])=>{let s=document.createElement("i");return s.style.cssText="position:absolute;left:0;top:0;border-radius:50%;width:"+e+"px;height:"+e+"px;margin:-"+e/2+"px 0 0 -"+e/2+"px;background:"+(n?"radial-gradient(circle,rgba(0,0,0,0) 55%,"+t+" 70%,rgba(0,0,0,0) 72%),radial-gradient(circle,"+t+" 0%,rgba(0,0,0,0) 70%)":"radial-gradient(circle,"+t+" 0%,rgba(0,0,0,0) 70%)")+";will-change:transform;opacity:0",rr.appendChild(s),{e:s,k:i}}),hl=document.createElement("i");hl.style.cssText="position:absolute;left:0;top:0;width:900px;height:3px;margin:-1.5px 0 0 -450px;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(255,230,190,.5),rgba(0,0,0,0));opacity:0;will-change:transform";rr.appendChild(hl);document.body.appendChild(rr);var tr=new P,sl=new P,Bu=new P;function i1(){let i=0,e=0,t=0;if(Ju&&!Xt.active&&!an.active&&!window._noflare){Fr.getWorldPosition(tr);let c=tr.length();Bu.copy(tr).normalize(),Ht.getWorldDirection(sl);let l=Bu.dot(sl);if(l>.2){let u=!0;for(let d of xi){if(d.id==="sun")continue;d.obj.getWorldPosition(sl);let h=sl.dot(Bu);if(h<=0||h>=c)continue;if(sl.addScaledVector(Bu,-h).length()<d.r*.98){u=!1;break}}if(u){tr.project(Ht),e=(tr.x*.5+.5)*innerWidth,t=(-tr.y*.5+.5)*innerHeight;let d=Math.max(Math.abs(tr.x),Math.abs(tr.y));i=Math.max(0,1-Math.max(0,d-.6)/.9)*Math.min(1,(l-.2)*3)}}}if(i<.01){if(rr.dataset.on==="1"){for(let c of T0)c.e.style.opacity=0;hl.style.opacity=0,rr.dataset.on="0"}return}rr.dataset.on="1";let n=innerWidth/2,s=innerHeight/2,r=n-e,a=s-t,o=Math.min(innerWidth,innerHeight)/800+.4;for(let c of T0)c.e.style.transform="translate("+(e+r*c.k*1).toFixed(1)+"px,"+(t+a*c.k*1).toFixed(1)+"px) scale("+o.toFixed(2)+")",c.e.style.opacity=(c.k===0?i:i*.9).toFixed(2);hl.style.transform="translate("+e.toFixed(1)+"px,"+t.toFixed(1)+"px)",hl.style.opacity=(i*.8).toFixed(2)}function ng(){requestAnimationFrame(ng);let i=Math.min(.05,QS.getDelta());if(!Ju){Ci.position.copy(Qt).negate(),Ht.quaternion.copy(Ln),window.__camOff&&Ht.quaternion.multiply(window.__camOff),tg(),is.render();return}if(an.active)an.update(i),is.render();else if(Xt.active){Xt.update(i);let e=Xt.info();if((il+=i)>.25){il=0,Se("sSunEl").textContent=Math.max(-90,e.sunEl).toFixed(0)+"\xB0";{let r=Math.floor(e.hour),a=Math.floor((e.hour-r)*60);Se("sClock").textContent=String(r).padStart(2,"0")+":"+String(a).padStart(2,"0")+(window.__fastT?" \xBB":""),g0!==jn()&&(g0=jn(),Z0())}let n=Xt.sampleInfo?Xt.sampleInfo():null,s=Se("samp");if(n&&n.left>0){let r=jn()==="en";s.style.display="flex",Se("sampT").textContent=(r?n.left+" of "+n.total+" left \xB7 nearest ":"\u0641\u0627\u0636\u0644 "+n.left+" \u0645\u0646 "+n.total+" \xB7 \u0623\u0642\u0631\u0628 \u0648\u0627\u062D\u062F\u0629 ")+Math.round(n.dist)+(r?" m":" \u0645")}else s.style.display="none"}is.render();let t=Xt.sampleInfo?Xt.sampleInfo():null;t&&(Se("sampArr").style.transform="rotate("+t.rel+"rad)")}else t1(i),il+=i,il>.06&&(il=0,n1()),is.render();i1(),mf++,Ou+=i,Ou>1&&(gf=mf/Ou,mf=0,Ou=0,window._fps=gf,gf<28&&wf.enabled&&!window._lowq&&(window._lowq=!0,On.setPixelRatio(Math.max(1,On.getPixelRatio()*.75)),is.setPixelRatio&&is.setPixelRatio(On.getPixelRatio()),ig()))}function ig(){Ht.aspect=innerWidth/innerHeight,Ht.updateProjectionMatrix(),On.setSize(innerWidth,innerHeight),is.setSize(innerWidth,innerHeight)}addEventListener("resize",ig);ng();window.__space={SF:Xt,GX:an,land:Ba,takeoff:Uf,gxEnter:Y0,gxExit:Ku,SF:Xt,shipPos:Qt,shipQuat:Ln,vel:Ri,warpTo:Zu,bodies:xi,get fps(){return window._fps},start:()=>{Ju=!0},setPose:(i,e)=>{Qt.set(...i),ka.lookAt(Qt,new P(...e),Hu),Ln.setFromRotationMatrix(ka),Ri.set(0,0,0)}};Vu.onLoad=()=>{Se("loading").classList.add("ready"),Se("start").disabled=!1,Se("start").textContent="\u0627\u0628\u062F\u0623 \u0627\u0644\u0631\u062D\u0644\u0629",Q0(),lf.has("auto")&&Tf(),lf.get("land")&&setTimeout(()=>{Tf(),Ba(lf.get("land"))},400)};function Tf(){Se("intro").classList.add("hide"),Ju=!0,document.body.classList.add("flying"),xl(),Pt&&Pt.state==="suspended"&&Pt.resume(),setTimeout(()=>Se("hint").classList.add("show"),600),setTimeout(()=>Se("hint").classList.remove("show"),9e3)}Se("start").addEventListener("click",Tf);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
