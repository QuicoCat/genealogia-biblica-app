/*! Three.js
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
*/
var Museum3D=(()=>{var bh=Object.defineProperty;var H0=Object.getOwnPropertyDescriptor;var W0=Object.getOwnPropertyNames;var X0=Object.prototype.hasOwnProperty;var q0=(i,t)=>{for(var e in t)bh(i,e,{get:t[e],enumerable:!0})},Y0=(i,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let s of W0(t))!X0.call(i,s)&&s!==e&&bh(i,s,{get:()=>t[s],enumerable:!(n=H0(t,s))||n.enumerable});return i};var Z0=i=>Y0(bh({},"__esModule",{value:!0}),i);var iS={};q0(iS,{atlas:()=>tS,mapLife:()=>jm,mount:()=>nS,relief:()=>Um});var vs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},bs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fp=0,du=1,dp=2;var $s=1,pp=2,eo=3,jn=0,Ge=1,Fe=2,Qs=0,no=1,pu=2,mu=3,gu=4,mp=5;var tr=100,gp=101,xp=102,_p=103,yp=104,Mp=200,vp=201,bp=202,Sp=203,xu=204,_u=205,Tp=206,wp=207,Ap=208,Ep=209,Rp=210,Cp=211,Ip=212,Pp=213,Lp=214,Ic=0,Pc=1,Lc=2,Ur=3,Dc=4,Nc=5,Uc=6,Fc=7,ol=0,Dp=1,Np=2,Ri=0,yu=1,Mu=2,vu=3,ba=4,bu=5,Su=6,Tu=7,jh="attached",Up="detached",wu=300,er=301,io=302,al=303,cl=304,Rn=1e3,qn=1001,Fr=1002,Ze=1003,ll=1004;var nr=1005;var Ne=1006,so=1007;var Ln=1008;var Dn=1009,Au=1010,Eu=1011,ro=1012,hl=1013,ci=1014,Vn=1015,li=1016,ul=1017,fl=1018,ir=1020,Ru=35902,Cu=35899,Iu=1021,Pu=1022,Jn=1023,Hi=1026,es=1027,dl=1028,pl=1029,Ss=1030,ml=1031;var gl=1033,Sa=33776,Ta=33777,wa=33778,Aa=33779,xl=35840,_l=35841,yl=35842,Ml=35843,vl=36196,bl=37492,Sl=37496,Tl=37488,wl=37489,Ea=37490,Al=37491,El=37808,Rl=37809,Cl=37810,Il=37811,Pl=37812,Ll=37813,Dl=37814,Nl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Gl=36492,Vl=36494,Hl=36495,Wl=36283,Xl=36284,Ra=36285,ql=36286;var Hs=2300,Ws=2301,Rc=2302,Jh=2303,$h=2400,Qh=2401,tu=2402,Fp=2500;var Lu=0,Ca=1,oo=2,Op=3200;var Ia=0,Bp=1,ns="",Pe="srgb",bn="srgb-linear",Ho="linear",be="srgb";var Cc=7680;var zp=519,kp=512,Gp=513,Vp=514,Du=515,Hp=516,Wp=517,Nu=518,Uu=519,Fu=35044,Ts=35048;var Ou="300 es",Yn=2e3,Or=2001;function K0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function j0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xp(){let i=Br("canvas");return i.style.display="block",i}var _d={},zr=null;function Wo(...i){let t="THREE."+i.shift();zr?zr("log",t,...i):console.log(t,...i)}function qp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Yt(...i){i=qp(i);let t="THREE."+i.shift();if(zr)zr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ne(...i){i=qp(i);let t="THREE."+i.shift();if(zr)zr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Vs(...i){let t=i.join(" ");t in _d||(_d[t]=!0,Yt(...i))}function Yp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Zp={[Ic]:Ic,[Lc]:Uc,[Dc]:Dc,[Ur]:Nc,[Pc]:Pc,[Uc]:Lc,[Fc]:Fc,[Nc]:Ur},si=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yd=1234567,zo=Math.PI/180,Xs=180/Math.PI;function hi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function Bu(i,t){return(i%t+t)%t}function J0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function $0(i,t,e){return i!==t?(e-i)/(t-i):0}function ko(i,t,e){return(1-e)*i+e*t}function Q0(i,t,e,n){return ko(i,t,1-Math.exp(-e*n))}function tg(i,t=1){return t-Math.abs(Bu(i,t*2)-t)}function eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ig(i,t){return i+Math.floor(Math.random()*(t-i+1))}function sg(i,t){return i+Math.random()*(t-i)}function rg(i){return i*(.5-Math.random())}function og(i){i!==void 0&&(yd=i);let t=yd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function ag(i){return i*zo}function cg(i){return i*Xs}function lg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function hg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ug(i,t,e,n,s){let r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),d=r((n-t)/2),m=o((n-t)/2);switch(s){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ku(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gu(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var _e={DEG2RAD:zo,RAD2DEG:Xs,generateUUID:hi,clamp:ce,euclideanModulo:Bu,mapLinear:J0,inverseLerp:$0,lerp:ko,damp:Q0,pingpong:tg,smoothstep:eg,smootherstep:ng,randInt:ig,randFloat:sg,randFloatSpread:rg,seededRandom:og,degToRad:ag,radToDeg:cg,isPowerOfTwo:lg,ceilPowerOfTwo:hg,floorPowerOfTwo:zu,setQuaternionFromProperEuler:ug,normalize:Gu,denormalize:ku},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],d=r[o+1],m=r[o+2],x=r[o+3];if(u!==x||c!==f||l!==d||h!==m){let p=c*f+l*d+h*m+u*x;p<0&&(f=-f,d=-d,m=-m,x=-x,p=-p);let g=1-a;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,a=Math.sin(a*_)/M,c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+x*a}else{c=c*g+f*a,l=l*g+d*a,h=h*g+m*a,u=u*g+x*a;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[o],f=r[o+1],d=r[o+2],m=r[o+3];return t[e]=a*m+h*u+c*d-l*f,t[e+1]=c*m+h*f+l*u-a*d,t[e+2]=l*m+h*d+a*f-c*u,t[e+3]=h*m-a*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),u=a(r/2),f=c(n/2),d=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Md.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Md.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*h,this.y=n+c*h+a*l-r*u,this.z=s+c*u+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sh.copy(this).projectOnVector(t),this.sub(Sh)}reflect(t){return this.sub(Sh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sh=new N,Md=new Ke,te=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],x=s[0],p=s[3],g=s[6],_=s[1],M=s[4],v=s[7],b=s[2],T=s[5],y=s[8];return r[0]=o*x+a*_+c*b,r[3]=o*p+a*M+c*T,r[6]=o*g+a*v+c*y,r[1]=l*x+h*_+u*b,r[4]=l*p+h*M+u*T,r[7]=l*g+h*v+u*y,r[2]=f*x+d*_+m*b,r[5]=f*p+d*M+m*T,r[8]=f*g+d*v+m*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=h*o-a*l,f=a*c-h*r,d=l*r-o*c,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return t[0]=u*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=d*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return Vs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(t,e)),this}rotate(t){return Vs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-t)),this}translate(t,e){return Vs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Th=new te,vd=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bd=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fg(){let i={enabled:!0,workingColorSpace:bn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===be&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===be&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ns?Ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bn]:{primaries:t,whitePoint:n,transfer:Ho,toXYZ:vd,fromXYZ:bd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:n,transfer:be,toXYZ:vd,fromXYZ:bd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),i}var ue=fg();function Vi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mr,Oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mr===void 0&&(Mr=Br("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Vi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vi(e[n]/255)*255):e[n]=Vi(e[n]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},dg=0,kr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dg++}),this.uuid=hi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wh(s[o].image)):r.push(wh(s[o]))}else r=wh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function wh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var pg=0,Ah=new N,je=class i extends si{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qn,s=qn,r=Ne,o=Ln,a=Jn,c=Dn,l=i.DEFAULT_ANISOTROPY,h=ns){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=hi(),this.name="",this.source=new kr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rn:t.x=t.x-Math.floor(t.x);break;case qn:t.x=t.x<0?0:1;break;case Fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rn:t.y=t.y-Math.floor(t.y);break;case qn:t.y=t.y<0?0:1;break;case Fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};je.DEFAULT_IMAGE=null;je.DEFAULT_MAPPING=wu;je.DEFAULT_ANISOTROPY=1;var we=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],p=c[6],g=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+p)<.1&&Math.abs(l+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,v=(d+1)/2,b=(g+1)/2,T=(h+f)/4,y=(u+x)/4,S=(m+p)/4;return M>v&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=T/n,r=y/n):v>b?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=y/r,s=S/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-x)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bc=class extends si{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ne,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new we(0,0,t,e),this.scissorTest=!1,this.viewport=new we(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ne,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new kr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends Bc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xo=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Kt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,p)}set(t,e,n,s,r,o,a,c,l,h,u,f,d,m,x,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=x,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+m*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=m+d*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f+x*a,e[4]=m*a-d,e[8]=o*l,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=d*a-m,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;e[0]=f-x*a,e[4]=-o*u,e[8]=m+d*a,e[1]=d+m*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,d=o*u,m=a*h,x=a*u;e[0]=c*h,e[4]=m*l-d,e[8]=f*l+x,e[1]=c*u,e[5]=x*l+f,e[9]=d*l-m,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=x-f*u,e[8]=m*u+d,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*u+m,e[10]=f-x*u}else if(t.order==="XZY"){let f=o*c,d=o*l,m=a*c,x=a*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+x,e[5]=o*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=a*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mg,t,gg)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),fs.crossVectors(n,Fn),fs.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),fs.crossVectors(n,Fn)),fs.normalize(),ec.crossVectors(Fn,fs),s[0]=fs.x,s[4]=ec.x,s[8]=Fn.x,s[1]=fs.y,s[5]=ec.y,s[9]=Fn.y,s[2]=fs.z,s[6]=ec.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],x=n[6],p=n[10],g=n[14],_=n[3],M=n[7],v=n[11],b=n[15],T=s[0],y=s[4],S=s[8],R=s[12],w=s[1],A=s[5],L=s[9],F=s[13],I=s[2],B=s[6],P=s[10],U=s[14],G=s[3],z=s[7],O=s[11],q=s[15];return r[0]=o*T+a*w+c*I+l*G,r[4]=o*y+a*A+c*B+l*z,r[8]=o*S+a*L+c*P+l*O,r[12]=o*R+a*F+c*U+l*q,r[1]=h*T+u*w+f*I+d*G,r[5]=h*y+u*A+f*B+d*z,r[9]=h*S+u*L+f*P+d*O,r[13]=h*R+u*F+f*U+d*q,r[2]=m*T+x*w+p*I+g*G,r[6]=m*y+x*A+p*B+g*z,r[10]=m*S+x*L+p*P+g*O,r[14]=m*R+x*F+p*U+g*q,r[3]=_*T+M*w+v*I+b*G,r[7]=_*y+M*A+v*B+b*z,r[11]=_*S+M*L+v*P+b*O,r[15]=_*R+M*F+v*U+b*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],x=t[7],p=t[11],g=t[15],_=c*d-l*f,M=a*d-l*u,v=a*f-c*u,b=o*d-l*h,T=o*f-c*h,y=o*u-a*h;return e*(x*_-p*M+g*v)-n*(m*_-p*b+g*T)+s*(m*M-x*b+g*y)-r*(m*v-x*T+p*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(r*h-a*c)+s*(r*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],x=t[13],p=t[14],g=t[15],_=e*a-n*o,M=e*c-s*o,v=e*l-r*o,b=n*c-s*a,T=n*l-r*a,y=s*l-r*c,S=h*x-u*m,R=h*p-f*m,w=h*g-d*m,A=u*p-f*x,L=u*g-d*x,F=f*g-d*p,I=_*F-M*L+v*A+b*w-T*R+y*S;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/I;return t[0]=(a*F-c*L+l*A)*B,t[1]=(s*L-n*F-r*A)*B,t[2]=(x*y-p*T+g*b)*B,t[3]=(f*T-u*y-d*b)*B,t[4]=(c*w-o*F-l*R)*B,t[5]=(e*F-s*w+r*R)*B,t[6]=(p*v-m*y-g*M)*B,t[7]=(h*y-f*v+d*M)*B,t[8]=(o*L-a*w+l*S)*B,t[9]=(n*w-e*L-r*S)*B,t[10]=(m*T-x*v+g*_)*B,t[11]=(u*v-h*T-d*_)*B,t[12]=(a*R-o*A-c*S)*B,t[13]=(e*A-n*R+s*S)*B,t[14]=(x*M-m*b-p*_)*B,t[15]=(h*b-u*M+f*_)*B,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,u=a+a,f=r*l,d=r*h,m=r*u,x=o*h,p=o*u,g=a*u,_=c*l,M=c*h,v=c*u,b=n.x,T=n.y,y=n.z;return s[0]=(1-(x+g))*b,s[1]=(d+v)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(f+g))*T,s[6]=(p+_)*T,s[7]=0,s[8]=(m+M)*y,s[9]=(p-_)*y,s[10]=(1-(f+x))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),c=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ei.copy(this);let l=1/o,h=1/a,u=1/c;return ei.elements[0]*=l,ei.elements[1]*=l,ei.elements[2]*=l,ei.elements[4]*=h,ei.elements[5]*=h,ei.elements[6]*=h,ei.elements[8]*=u,ei.elements[9]*=u,ei.elements[10]*=u,e.setFromRotationMatrix(ei),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,x;if(c)m=r/(o-r),x=o*r/(o-r);else if(a===Yn)m=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===Or)m=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Yn,c=!1){let l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,x;if(c)m=1/(o-r),x=o/(o-r);else if(a===Yn)m=-2/(o-r),x=-(o+r)/(o-r);else if(a===Or)m=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new N,ei=new Kt,mg=new N(0,0,0),gg=new N(1,1,1),fs=new N,ec=new N,Fn=new N,Sd=new Kt,Td=new Ke,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Sd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Sd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Td.setFromEuler(this),this.setFromQuaternion(Td,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xg=0,wd=new N,br=new Ke,Fi=new Kt,nc=new N,Co=new N,_g=new N,yg=new Ke,Ad=new N(1,0,0),Ed=new N(0,1,0),Rd=new N(0,0,1),Cd={type:"added"},Mg={type:"removed"},Sr={type:"childadded",child:null},Eh={type:"childremoved",child:null},Le=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xg++}),this.uuid=hi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new bi,n=new Ke,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new te}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Ad,t)}rotateY(t){return this.rotateOnAxis(Ed,t)}rotateZ(t){return this.rotateOnAxis(Rd,t)}translateOnAxis(t,e){return wd.copy(t).applyQuaternion(this.quaternion),this.position.add(wd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ad,t)}translateY(t){return this.translateOnAxis(Ed,t)}translateZ(t){return this.translateOnAxis(Rd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Co.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fi.lookAt(Co,nc,this.up):Fi.lookAt(nc,Co,this.up),this.quaternion.setFromRotationMatrix(Fi),s&&(Fi.extractRotation(s.matrixWorld),br.setFromRotationMatrix(Fi),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Cd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Mg),Eh.child=t,this.dispatchEvent(Eh),Eh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Cd),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,t,_g),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Co,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),d=o(t.animations),m=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new N(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fe=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},vg={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),g=this._getHandJoint(l,x);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(vg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new fe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},ic={h:0,s:0,l:0};function Rh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=n,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ue.workingColorSpace){if(t=Bu(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Rh(o,r,t+1/3),this.g=Rh(o,r,t),this.b=Rh(o,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Kp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ue.workingToColorSpace(pn.copy(this),t),Math.round(ce(pn.r*255,0,255))*65536+Math.round(ce(pn.g*255,0,255))*256+Math.round(ce(pn.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Pe){ue.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ds),this.setHSL(ds.h+t,ds.s+e,ds.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ds),t.getHSL(ic);let n=ko(ds.h,ic.h,e),s=ko(ds.s,ic.s,e),r=ko(ds.l,ic.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new It;It.NAMES=Kp;var qs=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ri=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ni=new N,Oi=new N,Ch=new N,Bi=new N,Tr=new N,wr=new N,Id=new N,Ih=new N,Ph=new N,Lh=new N,Dh=new we,Nh=new we,Uh=new we,_s=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ni.subVectors(s,e),Oi.subVectors(n,e),Ch.subVectors(t,e);let o=ni.dot(ni),a=ni.dot(Oi),c=ni.dot(Ch),l=Oi.dot(Oi),h=Oi.dot(Ch),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bi)===null?!1:Bi.x>=0&&Bi.y>=0&&Bi.x+Bi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Bi.x),c.addScaledVector(o,Bi.y),c.addScaledVector(a,Bi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Dh.setScalar(0),Nh.setScalar(0),Uh.setScalar(0),Dh.fromBufferAttribute(t,e),Nh.fromBufferAttribute(t,n),Uh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Nh,r.y),o.addScaledVector(Uh,r.z),o}static isFrontFacing(t,e,n,s){return ni.subVectors(n,e),Oi.subVectors(t,e),ni.cross(Oi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Oi.subVectors(this.a,this.b),ni.cross(Oi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Tr.subVectors(s,n),wr.subVectors(r,n),Ih.subVectors(t,n);let c=Tr.dot(Ih),l=wr.dot(Ih);if(c<=0&&l<=0)return e.copy(n);Ph.subVectors(t,s);let h=Tr.dot(Ph),u=wr.dot(Ph);if(h>=0&&u<=h)return e.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Tr,o);Lh.subVectors(t,r);let d=Tr.dot(Lh),m=wr.dot(Lh);if(m>=0&&d<=m)return e.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return a=l/(l-m),e.copy(n).addScaledVector(wr,a);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return Id.subVectors(r,s),a=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(Id,a);let g=1/(p+x+f);return o=x*g,a=f*g,e.copy(n).addScaledVector(Tr,o).addScaledVector(wr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ii.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ii.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ii.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ii):ii.fromBufferAttribute(r,o),ii.applyMatrix4(t.matrixWorld),this.expandByPoint(ii);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),sc.copy(n.boundingBox)),sc.applyMatrix4(t.matrixWorld),this.union(sc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ii),ii.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Io),rc.subVectors(this.max,Io),Ar.subVectors(t.a,Io),Er.subVectors(t.b,Io),Rr.subVectors(t.c,Io),ps.subVectors(Er,Ar),ms.subVectors(Rr,Er),Os.subVectors(Ar,Rr);let e=[0,-ps.z,ps.y,0,-ms.z,ms.y,0,-Os.z,Os.y,ps.z,0,-ps.x,ms.z,0,-ms.x,Os.z,0,-Os.x,-ps.y,ps.x,0,-ms.y,ms.x,0,-Os.y,Os.x,0];return!Fh(e,Ar,Er,Rr,rc)||(e=[1,0,0,0,1,0,0,0,1],!Fh(e,Ar,Er,Rr,rc))?!1:(oc.crossVectors(ps,ms),e=[oc.x,oc.y,oc.z],Fh(e,Ar,Er,Rr,rc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ii).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ii).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],ii=new N,sc=new kn,Ar=new N,Er=new N,Rr=new N,ps=new N,ms=new N,Os=new N,Io=new N,rc=new N,oc=new N,Bs=new N;function Fh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bs.fromArray(i,r);let a=s.x*Math.abs(Bs.x)+s.y*Math.abs(Bs.y)+s.z*Math.abs(Bs.z),c=t.dot(Bs),l=e.dot(Bs),h=n.dot(Bs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var $e=new N,ac=new ut,bg=0,Ye=class extends si{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fu,this.updateRanges=[],this.gpuType=Vn,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.array)}};var qo=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yo=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Sg=new kn,Po=new N,Oh=new N,ke=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Po.subVectors(t,this.center);let e=Po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Po,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Oh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Po.copy(t.center).add(Oh)),this.expandByPoint(Po.copy(t.center).sub(Oh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Tg=0,Xn=new Kt,Bh=new Le,Cr=new N,On=new kn,Lo=new kn,rn=new N,xe=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Tg++}),this.uuid=hi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(K0(t)?Yo:qo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return Bh.lookAt(t),Bh.updateMatrix(),this.applyMatrix4(Bh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Xt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ke);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Lo.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(On.min,Lo.min),On.expandByPoint(rn),rn.addVectors(On.max,Lo.max),On.expandByPoint(rn)):(On.expandByPoint(Lo.min),On.expandByPoint(Lo.max))}On.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)rn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(rn));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)rn.fromBufferAttribute(a,l),c&&(Cr.fromBufferAttribute(t,l),rn.add(Cr)),s=Math.max(s,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new N,c[R]=new N;let h=new N,u=new N,f=new N,d=new ut,m=new ut,x=new ut,p=new N,g=new N;function _(R,w,A){l[R]=l[w]=l[A]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,A),d.fromBufferAttribute(r,R),m.fromBufferAttribute(r,w),x.fromBufferAttribute(r,A),u.sub(h),f.sub(h),m.sub(d),x.sub(d);let L=1/(m.x*x.y-x.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(x.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(L),a[R].add(p),a[w].add(p),a[A].add(p),c[R].add(g),c[w].add(g),c[A].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let R=0,w=M.length;R<w;++R){let A=M[R],L=A.start,F=A.count;for(let I=L,B=L+F;I<B;I+=3)_(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let v=new N,b=new N,T=new N,y=new N;function S(R){T.fromBufferAttribute(s,R),y.copy(T);let w=a[R];v.copy(w),v.sub(T.multiplyScalar(T.dot(w))).normalize(),b.crossVectors(y,w);let L=b.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,w=n.count;R<w;++R)l[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)rn.fromBufferAttribute(t,e),rn.normalize(),t.setXYZ(e,rn.x,rn.y,rn.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?d=c[x]*a.data.stride+a.offset:d=c[x]*h;for(let g=0;g<h;g++)f[m++]=l[d++]}return new Ye(f,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hr=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Fu,this.updateRanges=[],this.version=0,this.uuid=hi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Pd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new N,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ye(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):ku(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gu(t,this.data.array)}},zh=new N,wg=new N,Ag=new te,Bn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=zh.subVectors(n,e).cross(wg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(zh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ag.getNormalMatrix(t),s=this.coplanarPoint(zh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Eg=0,Sn=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=hi(),this.name="",this.type="Material",this.blending=no,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xu,this.blendDst=_u,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Cc,this.stencilZFail=Cc,this.stencilZPass=Cc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new It().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ki=new N,kh=new N,cc=new N,lc=new N,Si=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ki)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ki.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ki.copy(this.origin).addScaledVector(this.direction,e),ki.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){kh.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),lc.copy(this.origin).sub(kh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=lc.dot(this.direction),c=-lc.dot(cc),l=lc.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(kh).addScaledVector(cc,f),d}intersectSphere(t,e){if(t.radius<0)return null;ki.subVectors(t.center,this.origin);let n=ki.dot(this.direction),s=ki.dot(ki)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(a=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ki)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,u=t.x-o.x,f=t.y-o.y,d=t.z-o.z,m=e.x-o.x,x=e.y-o.y,p=e.z-o.z,g=n.x-o.x,_=n.y-o.y,M=n.z-o.z,v=Math.abs(c),b=Math.abs(l),T=Math.abs(h),y,S,R,w,A,L,F,I,B,P,U,G;if(v>=b&&v>=T?(R=c,L=u,B=m,G=g,c>=0?(y=l,S=h,w=f,A=d,F=x,I=p,P=_,U=M):(y=h,S=l,w=d,A=f,F=p,I=x,P=M,U=_)):b>=T?(R=l,L=f,B=x,G=_,l>=0?(y=h,S=c,w=d,A=u,F=p,I=m,P=M,U=g):(y=c,S=h,w=u,A=d,F=m,I=p,P=g,U=M)):(R=h,L=d,B=p,G=M,h>=0?(y=c,S=l,w=u,A=f,F=m,I=x,P=g,U=_):(y=l,S=c,w=f,A=u,F=x,I=m,P=_,U=g)),R===0)return null;let z=y/R,O=S/R,q=1/R,Q=w-z*L,at=A-O*L,W=F-z*B,lt=I-O*B,pt=P-z*G,Pt=U-O*G,gt=pt*lt-Pt*W,Dt=Q*Pt-at*pt,Wt=W*at-lt*Q;if(s){if(gt<0||Dt<0||Wt<0)return null}else if((gt<0||Dt<0||Wt<0)&&(gt>0||Dt>0||Wt>0))return null;let Lt=gt+Dt+Wt;if(Lt===0)return null;let zt=q*(gt*L+Dt*B+Wt*G);return(Lt>0?zt<0:zt>0)?null:this.at(zt/Lt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ce=class extends Sn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ol,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ld=new Kt,zs=new Si,hc=new ke,Dd=new N,uc=new N,fc=new N,dc=new N,Gh=new N,pc=new N,Nd=new N,mc=new N,jt=class extends Le{constructor(t=new xe,e=new Ce){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){pc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],u=r[c];h!==0&&(Gh.fromBufferAttribute(u,t),o?pc.addScaledVector(Gh,h):pc.addScaledVector(Gh.sub(e),h))}e.add(pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hc.copy(n.boundingSphere),hc.applyMatrix4(r),zs.copy(t.ray).recast(t.near),!(hc.containsPoint(zs.origin)===!1&&(zs.intersectSphere(hc,Dd)===null||zs.origin.distanceToSquared(Dd)>(t.far-t.near)**2))&&(Ld.copy(r).invert(),zs.copy(t.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&zs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,zs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let T=a.getX(v),y=a.getX(v+1),S=a.getX(v+2);s=gc(this,g,t,n,l,h,u,T,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=gc(this,o,t,n,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,x=f.length;m<x;m++){let p=f[m],g=o[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(c.count,Math.min(p.start+p.count,d.start+d.count));for(let v=_,b=M;v<b;v+=3){let T=v,y=v+1,S=v+2;s=gc(this,g,t,n,l,h,u,T,y,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let p=m,g=x;p<g;p+=3){let _=p,M=p+1,v=p+2;s=gc(this,o,t,n,l,h,u,_,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Rg(i,t,e,n,s,r,o,a){let c;if(t.side===Ge?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===jn,a),c===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mc);return l<e.near||l>e.far?null:{distance:l,point:mc.clone(),object:i}}function gc(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,uc),i.getVertexPosition(c,fc),i.getVertexPosition(l,dc);let h=Rg(i,t,e,n,uc,fc,dc,Nd);if(h){let u=new N;_s.getBarycoord(Nd,uc,fc,dc,u),s&&(h.uv=_s.getInterpolatedAttribute(s,a,c,l,u,new ut)),r&&(h.uv1=_s.getInterpolatedAttribute(r,a,c,l,u,new ut)),o&&(h.normal=_s.getInterpolatedAttribute(o,a,c,l,u,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new N,materialIndex:0};_s.getNormal(uc,fc,dc,f.normal),h.face=f,h.barycoord=u}return h}var Do=new we,Ud=new we,Fd=new we,Cg=new we,Od=new Kt,xc=new N,Vh=new ke,Bd=new Kt,Hh=new Si,Zo=class extends jt{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=jh,this.bindMatrix=new Kt,this.bindMatrixInverse=new Kt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new kn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xc),this.boundingBox.expandByPoint(xc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new ke),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,xc),this.boundingSphere.expandByPoint(xc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),t.ray.intersectsSphere(Vh)!==!1&&(Bd.copy(s).invert(),Hh.copy(t.ray).applyMatrix4(Bd),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Hh)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new we,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===jh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Up?this.bindMatrixInverse.copy(this.bindMatrix).invert():Yt("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Ud.fromBufferAttribute(s.attributes.skinIndex,t),Fd.fromBufferAttribute(s.attributes.skinWeight,t),e.isVector4?(Do.copy(e),e.set(0,0,0,0)):(Do.set(e.x,e.y,e.z,1),e.set(0,0,0)),Do.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Fd.getComponent(r);if(o!==0){let a=Ud.getComponent(r);Od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(Cg.copy(Do).applyMatrix4(Od),o)}}return e.isVector4&&(e.w=Do.w),e.applyMatrix4(this.bindMatrixInverse)}},Xr=class extends Le{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zn=class extends je{constructor(t=null,e=1,n=1,s,r,o,a,c,l=Ze,h=Ze,u,f){super(null,o,a,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zd=new Kt,Ig=new Kt,Ko=class i{constructor(t=[],e=[]){this.uuid=hi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){Yt("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Kt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Kt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:Ig;zd.multiplyMatrices(a,e[r]),zd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zn(e,t,t,Jn,Vn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(Yt("Skeleton: No bone found with UUID:",r),o=new Xr),this.bones.push(o),this.boneInverses.push(new Kt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}},Wi=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new Kt,kd=new Kt,_c=[],Gd=new kn,Pg=new Kt,No=new jt,Uo=new ke,Xi=class extends jt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new kn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Gd.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Gd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ke),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ir),Uo.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(Uo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(No.geometry=this.geometry,No.material=this.material,No.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(n),t.ray.intersectsSphere(Uo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),kd.multiplyMatrices(n,Ir),No.matrixWorld=kd,No.raycast(t,_c);for(let o=0,a=_c.length;o<a;o++){let c=_c[o];c.instanceId=r,c.object=this,e.push(c)}_c.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Wi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zn(new Float32Array(s*this.count),s,this.count,dl,Vn));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=a,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ks=new ke,Lg=new ut(.5,.5),yc=new N,Cn=class{constructor(t=new Bn,e=new Bn,n=new Bn,s=new Bn,r=new Bn,o=new Bn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],x=r[9],p=r[10],g=r[11],_=r[12],M=r[13],v=r[14],b=r[15];if(s[0].setComponents(l-o,d-h,g-m,b-_).normalize(),s[1].setComponents(l+o,d+h,g+m,b+_).normalize(),s[2].setComponents(l+a,d+u,g+x,b+M).normalize(),s[3].setComponents(l-a,d-u,g-x,b-M).normalize(),n)s[4].setComponents(c,f,p,v).normalize(),s[5].setComponents(l-c,d-f,g-p,b-v).normalize();else if(s[4].setComponents(l-c,d-f,g-p,b-v).normalize(),e===Yn)s[5].setComponents(l+c,d+f,g+p,b+v).normalize();else if(e===Or)s[5].setComponents(c,f,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ks.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ks.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ks)}intersectsSprite(t){ks.center.set(0,0,0);let e=Lg.distanceTo(t.center);return ks.radius=.7071067811865476+e,ks.applyMatrix4(t.matrixWorld),this.intersectsSphere(ks)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vd=new Kt,kc=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cn),n[s].setFromProjectionMatrix(Vd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Cn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var qr=class extends Sn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Gc=new N,Vc=new N,Hd=new Kt,Fo=new Si,Mc=new ke,Wh=new N,Wd=new N,Ys=class extends Le{constructor(t=new xe,e=new qr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Gc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Gc.distanceTo(Vc);t.setAttribute("lineDistance",new Xt(n,1))}else Yt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mc.copy(n.boundingSphere),Mc.applyMatrix4(s),Mc.radius+=r,t.ray.intersectsSphere(Mc)===!1)return;Hd.copy(s).invert(),Fo.copy(t.ray).applyMatrix4(Hd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=h.getX(x),_=h.getX(x+1),M=vc(this,t,Fo,c,g,_,x);M&&e.push(M)}if(this.isLineLoop){let x=h.getX(m-1),p=h.getX(d),g=vc(this,t,Fo,c,x,p,m-1);g&&e.push(g)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let x=d,p=m-1;x<p;x+=l){let g=vc(this,t,Fo,c,x,x+1,x);g&&e.push(g)}if(this.isLineLoop){let x=vc(this,t,Fo,c,m-1,d,m-1);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Gc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(Gc,Vc,Wh,Wd)>n)return;Wh.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Wh);if(!(l<t.near||l>t.far))return{distance:l,point:Wd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xd=new N,qd=new N,jo=class extends Ys{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Xd.fromBufferAttribute(e,s),qd.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Xd.distanceTo(qd);t.setAttribute("lineDistance",new Xt(n,1))}else Yt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Jo=class extends Ys{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Yr=class extends Sn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yd=new Kt,eu=new Si,bc=new ke,Sc=new N,$o=class extends Le{constructor(t=new xe,e=new Yr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(s),bc.radius+=r,t.ray.intersectsSphere(bc)===!1)return;Yd.copy(s).invert(),eu.copy(t.ray).applyMatrix4(Yd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,x=d;m<x;m++){let p=l.getX(m);Sc.fromBufferAttribute(u,p),Zd(Sc,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,x=d;m<x;m++)Sc.fromBufferAttribute(u,m),Zd(Sc,m,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zd(i,t,e,n,s,r,o){let a=eu.distanceSqToPoint(i);if(a<e){let c=new N;eu.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Qo=class extends je{constructor(t=[],e=er,n,s,r,o,a,c,l,h){super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ta=class extends je{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var qi=class extends je{constructor(t,e,n=ci,s,r,o,a=Ze,c=Ze,l,h=Hi,u=1){if(h!==Hi&&h!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new kr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends qi{constructor(t,e=ci,n=er,s,r,o=Ze,a=Ze,c,l=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,a,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ti=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,o,r,0),m("z","y","x",1,-1,n,e,-t,o,r,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2));function m(x,p,g,_,M,v,b,T,y,S,R){let w=v/y,A=b/S,L=v/2,F=b/2,I=T/2,B=y+1,P=S+1,U=0,G=0,z=new N;for(let O=0;O<P;O++){let q=O*A-F;for(let Q=0;Q<B;Q++){let at=Q*w-L;z[x]=at*_,z[p]=q*M,z[g]=I,l.push(z.x,z.y,z.z),z[x]=0,z[p]=0,z[g]=T>0?1:-1,h.push(z.x,z.y,z.z),u.push(Q/y),u.push(1-O/S),U+=1}}for(let O=0;O<S;O++)for(let q=0;q<y;q++){let Q=f+q+B*O,at=f+q+B*(O+1),W=f+(q+1)+B*(O+1),lt=f+(q+1)+B*O;c.push(Q,at,lt),c.push(at,W,lt),G+=6}a.addGroup(d,G,R),d+=G,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Zr=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],c=[],l=new N,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("normal",new Xt(a,3)),this.setAttribute("uv",new Xt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Yi=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],p=n/2,g=0;_(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(d,2));function _(){let v=new N,b=new N,T=0,y=(e-t)/n;for(let S=0;S<=r;S++){let R=[],w=S/r,A=w*(e-t)+t;for(let L=0;L<=s;L++){let F=L/s,I=F*c+a,B=Math.sin(I),P=Math.cos(I);b.x=A*B,b.y=-w*n+p,b.z=A*P,u.push(b.x,b.y,b.z),v.set(B,y,P).normalize(),f.push(v.x,v.y,v.z),d.push(F,1-w),R.push(m++)}x.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let w=x[R][S],A=x[R+1][S],L=x[R+1][S+1],F=x[R][S+1];(t>0||R!==0)&&(h.push(w,A,F),T+=3),(e>0||R!==r-1)&&(h.push(A,L,F),T+=3)}l.addGroup(g,T,0),g+=T}function M(v){let b=m,T=new ut,y=new N,S=0,R=v===!0?t:e,w=v===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),m++;let A=m;for(let L=0;L<=s;L++){let I=L/s*c+a,B=Math.cos(I),P=Math.sin(I);y.x=R*P,y.y=p*w,y.z=R*B,u.push(y.x,y.y,y.z),f.push(0,w,0),T.x=B*.5+.5,T.y=P*.5*w+.5,d.push(T.x,T.y),m++}for(let L=0;L<s;L++){let F=b+L,I=A+L;v===!0?h.push(I,I+1,F):h.push(I+1,I,F),S+=3}l.addGroup(g,S,v===!0?1:2),g+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(o-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new ut:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],o=[],a=new N,c=new Kt;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(ce(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ce(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),o[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Hc=class extends Kr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Vu(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,u){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,s(o,a,f,d)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kd=new N,jd=new N,Xh=new Vu,qh=new Vu,Yh=new Vu,Wc=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(jd.subVectors(s[0],s[1]).add(s[0]),l=jd);let u=s[a%r],f=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Kd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Kd),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),p<1e-4&&(p=x),Xh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,p),qh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,p),Yh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,p)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),qh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Yh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Xh.calc(c),qh.calc(c),Yh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Dg(i,t){let e=1-i;return e*e*t}function Ng(i,t){return 2*(1-i)*i*t}function Ug(i,t){return i*i*t}function Go(i,t,e,n){return Dg(i,t)+Ng(i,e)+Ug(i,n)}function Fg(i,t){let e=1-i;return e*e*e*t}function Og(i,t){let e=1-i;return 3*e*e*i*t}function Bg(i,t){return 3*(1-i)*i*i*t}function zg(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return Fg(i,t)+Og(i,e)+Bg(i,n)+zg(i,s)}var ia=class extends Gn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Xc=class extends Gn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},sa=class extends Gn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Gn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends Gn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yc=class extends Gn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Go(t,s.x,r.x,o.x),Go(t,s.y,r.y,o.y),Go(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},oa=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Jd(a,c.x,l.x,h.x,u.x),Jd(a,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ut().fromArray(s))}return this}},nu=Object.freeze({__proto__:null,ArcCurve:Hc,CatmullRomCurve3:Wc,CubicBezierCurve:ia,CubicBezierCurve3:Xc,EllipseCurve:Kr,LineCurve:sa,LineCurve3:qc,QuadraticBezierCurve:ra,QuadraticBezierCurve3:Yc,SplineCurve:oa}),Zc=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new nu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},aa=class extends Zc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new sa(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ra(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new ia(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new oa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){let l=new Kr(t,e,n,s,r,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},jr=class extends aa{constructor(t){super(t),this.uuid=hi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new aa().fromJSON(s))}return this}};function kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=jp(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,c,l;if(n&&(r=Xg(i,t,r,e)),i.length>80*e){a=i[0],c=i[1];let h=a,u=c;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<a&&(a=d),m<c&&(c=m),d>h&&(h=d),m>u&&(u=m)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return ca(r,o,e,a,c,l,0),o}function jp(i,t,e,n,s){let r;if(s===n1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=$d(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=$d(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(ha(r),r=r.next),r}function Zs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Jr(e,e.next)||ze(e.prev,e,e.next)===0)){if(ha(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ca(i,t,e,n,s,r,o){if(!i)return;!o&&r&&jg(i,n,s,r);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(r?Vg(i,n,s,r):Gg(i)){t.push(c.i,i.i,l.i),ha(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=Hg(Zs(i),t),ca(i,t,e,n,s,r,2)):o===2&&Wg(i,t,e,n,s,r):ca(Zs(i),t,e,n,s,r,1);break}}}function Gg(i){let t=i.prev,e=i,n=i.next;if(ze(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(s,r,o),u=Math.min(a,c,l),f=Math.max(s,r,o),d=Math.max(a,c,l),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Oo(s,a,r,c,o,l,m.x,m.y)&&ze(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Vg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(ze(s,r,o)>=0)return!1;let a=s.x,c=r.x,l=o.x,h=s.y,u=r.y,f=o.y,d=Math.min(a,c,l),m=Math.min(h,u,f),x=Math.max(a,c,l),p=Math.max(h,u,f),g=iu(d,m,t,e,n),_=iu(x,p,t,e,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=g&&v&&v.z<=_;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Oo(a,h,c,u,l,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Oo(a,h,c,u,l,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=g;){if(M.x>=d&&M.x<=x&&M.y>=m&&M.y<=p&&M!==s&&M!==o&&Oo(a,h,c,u,l,f,M.x,M.y)&&ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=_;){if(v.x>=d&&v.x<=x&&v.y>=m&&v.y<=p&&v!==s&&v!==o&&Oo(a,h,c,u,l,f,v.x,v.y)&&ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Hg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Jr(n,s)&&$p(n,e,e.next,s)&&la(n,s)&&la(s,n)&&(t.push(n.i,e.i,s.i),ha(e),ha(e.next),e=i=s),e=e.next}while(e!==i);return Zs(e)}function Wg(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qg(o,a)){let c=Qp(o,a);o=Zs(o,o.next),c=Zs(c,c.next),ca(o,t,e,n,s,r,0),ca(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Xg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=jp(i,a,c,n,!1);l===l.next&&(l.steiner=!0),s.push($g(l))}s.sort(qg);for(let r=0;r<s.length;r++)e=Yg(s[r],e);return e}function qg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Yg(i,t){let e=Zg(i,t);if(!e)return t;let n=Qp(e,i);return Zs(n,n.next),Zs(e,e.next)}function Zg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(Jr(i,e))return e;do{if(Jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Jp(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);la(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Kg(o,e)))&&(o=e,h=u)}e=e.next}while(e!==a);return o}function Kg(i,t){return ze(i.prev,i,t.prev)<0&&ze(t.next,i,i.next)<0}function jg(i,t,e,n){let s=i;do s.z===0&&(s.z=iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Jg(s)}function Jg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function $g(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jp(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Oo(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Jp(i,t,e,n,s,r,o,a)}function Qg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!t1(i,t)&&(la(i,t)&&la(t,i)&&e1(i,t)&&(ze(i.prev,i,t.prev)||ze(i,t.prev,t))||Jr(i,t)&&ze(i.prev,i,i.next)>0&&ze(t.prev,t,t.next)>0)}function ze(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Jr(i,t){return i.x===t.x&&i.y===t.y}function $p(i,t,e,n){let s=wc(ze(i,t,e)),r=wc(ze(i,t,n)),o=wc(ze(e,n,i)),a=wc(ze(e,n,t));return!!(s!==r&&o!==a||s===0&&Tc(i,e,t)||r===0&&Tc(i,n,t)||o===0&&Tc(e,i,n)||a===0&&Tc(e,t,n))}function Tc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function wc(i){return i>0?1:i<0?-1:0}function t1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$p(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function la(i,t){return ze(i.prev,i,i.next)<0?ze(i,t,i.next)>=0&&ze(i,i.prev,t)>=0:ze(i,t,i.prev)<0||ze(i,i.next,t)<0}function e1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Qp(i,t){let e=su(i.i,i.x,i.y),n=su(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function $d(i,t,e,n){let s=su(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ha(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function su(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var ru=class{static triangulate(t,e,n=2){return kg(t,e,n)}},Gs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Qd(t),tp(n,t);let o=t.length;e.forEach(Qd);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,tp(n,e[c]);let a=ru.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}};function Qd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ua=class i extends xe{constructor(t=new jr([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Xt(s,3)),this.setAttribute("uv",new Xt(r,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:d-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:i1,M,v=!1,b,T,y,S;if(g){M=g.getSpacedPoints(h),v=!0,f=!1;let j=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,j),T=new N,y=new N,S=new N}f||(p=0,d=0,m=0,x=0);let R=a.extractPoints(l),w=R.shape,A=R.holes;if(!Gs.isClockWise(w)){w=w.reverse();for(let j=0,ct=A.length;j<ct;j++){let mt=A[j];Gs.isClockWise(mt)&&(A[j]=mt.reverse())}}function F(j){let mt=10000000000000001e-36,At=j[0];for(let _t=1;_t<=j.length;_t++){let Gt=_t%j.length,Bt=j[Gt],Zt=Bt.x-At.x,Jt=Bt.y-At.y,se=Zt*Zt+Jt*Jt,H=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(At.x),Math.abs(At.y)),We=mt*H*H;if(se<=We){j.splice(Gt,1),_t--;continue}At=Bt}}F(w),A.forEach(F);let I=A.length,B=w;for(let j=0;j<I;j++){let ct=A[j];w=w.concat(ct)}function P(j,ct,mt){return ct||ne("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ct,mt)}let U=w.length;function G(j,ct,mt){let At,_t,Gt,Bt=j.x-ct.x,Zt=j.y-ct.y,Jt=mt.x-j.x,se=mt.y-j.y,H=Bt*Bt+Zt*Zt,We=Bt*se-Zt*Jt;if(Math.abs(We)>Number.EPSILON){let oe=Math.sqrt(H),ae=Math.sqrt(Jt*Jt+se*se),St=ct.x-Zt/oe,Ue=ct.y+Bt/oe,$t=mt.x-se/ae,ee=mt.y+Jt/ae,D=(($t-St)*se-(ee-Ue)*Jt)/(Bt*se-Zt*Jt);At=St+Bt*D-j.x,_t=Ue+Zt*D-j.y;let E=At*At+_t*_t;if(E<=2)return new ut(At,_t);Gt=Math.sqrt(E/2)}else{let oe=!1;Bt>Number.EPSILON?Jt>Number.EPSILON&&(oe=!0):Bt<-Number.EPSILON?Jt<-Number.EPSILON&&(oe=!0):Math.sign(Zt)===Math.sign(se)&&(oe=!0),oe?(At=-Zt,_t=Bt,Gt=Math.sqrt(H)):(At=Bt,_t=Zt,Gt=Math.sqrt(H/2))}return new ut(At/Gt,_t/Gt)}let z=[];for(let j=0,ct=B.length,mt=ct-1,At=j+1;j<ct;j++,mt++,At++)mt===ct&&(mt=0),At===ct&&(At=0),z[j]=G(B[j],B[mt],B[At]);let O=[],q,Q=z.concat();for(let j=0,ct=I;j<ct;j++){let mt=A[j];q=[];for(let At=0,_t=mt.length,Gt=_t-1,Bt=At+1;At<_t;At++,Gt++,Bt++)Gt===_t&&(Gt=0),Bt===_t&&(Bt=0),q[At]=G(mt[At],mt[Gt],mt[Bt]);O.push(q),Q=Q.concat(q)}let at;if(p===0)at=Gs.triangulateShape(B,A);else{let j=[],ct=[];for(let mt=0;mt<p;mt++){let At=mt/p,_t=d*Math.cos(At*Math.PI/2),Gt=m*Math.sin(At*Math.PI/2)+x;for(let Bt=0,Zt=B.length;Bt<Zt;Bt++){let Jt=P(B[Bt],z[Bt],Gt);Dt(Jt.x,Jt.y,-_t),At===0&&j.push(Jt)}for(let Bt=0,Zt=I;Bt<Zt;Bt++){let Jt=A[Bt];q=O[Bt];let se=[];for(let H=0,We=Jt.length;H<We;H++){let oe=P(Jt[H],q[H],Gt);Dt(oe.x,oe.y,-_t),At===0&&se.push(oe)}At===0&&ct.push(se)}}at=Gs.triangulateShape(j,ct)}let W=at.length,lt=m+x;for(let j=0;j<U;j++){let ct=f?P(w[j],Q[j],lt):w[j];v?(y.copy(b.normals[0]).multiplyScalar(ct.x),T.copy(b.binormals[0]).multiplyScalar(ct.y),S.copy(M[0]).add(y).add(T),Dt(S.x,S.y,S.z)):Dt(ct.x,ct.y,0)}for(let j=1;j<=h;j++)for(let ct=0;ct<U;ct++){let mt=f?P(w[ct],Q[ct],lt):w[ct];v?(y.copy(b.normals[j]).multiplyScalar(mt.x),T.copy(b.binormals[j]).multiplyScalar(mt.y),S.copy(M[j]).add(y).add(T),Dt(S.x,S.y,S.z)):Dt(mt.x,mt.y,u/h*j)}for(let j=p-1;j>=0;j--){let ct=j/p,mt=d*Math.cos(ct*Math.PI/2),At=m*Math.sin(ct*Math.PI/2)+x;for(let _t=0,Gt=B.length;_t<Gt;_t++){let Bt=P(B[_t],z[_t],At);Dt(Bt.x,Bt.y,u+mt)}for(let _t=0,Gt=A.length;_t<Gt;_t++){let Bt=A[_t];q=O[_t];for(let Zt=0,Jt=Bt.length;Zt<Jt;Zt++){let se=P(Bt[Zt],q[Zt],At);v?Dt(se.x,se.y+M[h-1].y,M[h-1].x+mt):Dt(se.x,se.y,u+mt)}}}pt(),Pt();function pt(){let j=s.length/3;if(f){let ct=0,mt=U*ct;for(let At=0;At<W;At++){let _t=at[At];Wt(_t[2]+mt,_t[1]+mt,_t[0]+mt)}ct=h+p*2,mt=U*ct;for(let At=0;At<W;At++){let _t=at[At];Wt(_t[0]+mt,_t[1]+mt,_t[2]+mt)}}else{for(let ct=0;ct<W;ct++){let mt=at[ct];Wt(mt[2],mt[1],mt[0])}for(let ct=0;ct<W;ct++){let mt=at[ct];Wt(mt[0]+U*h,mt[1]+U*h,mt[2]+U*h)}}n.addGroup(j,s.length/3-j,0)}function Pt(){let j=s.length/3,ct=0;gt(B,ct),ct+=B.length;for(let mt=0,At=A.length;mt<At;mt++){let _t=A[mt];gt(_t,ct),ct+=_t.length}n.addGroup(j,s.length/3-j,1)}function gt(j,ct){let mt=j.length;for(;--mt>=0;){let At=mt,_t=mt-1;_t<0&&(_t=j.length-1);for(let Gt=0,Bt=h+p*2;Gt<Bt;Gt++){let Zt=U*Gt,Jt=U*(Gt+1),se=ct+At+Zt,H=ct+_t+Zt,We=ct+_t+Jt,oe=ct+At+Jt;Lt(se,H,We,oe)}}}function Dt(j,ct,mt){c.push(j),c.push(ct),c.push(mt)}function Wt(j,ct,mt){zt(j),zt(ct),zt(mt);let At=s.length/3,_t=_.generateTopUV(n,s,At-3,At-2,At-1);Ut(_t[0]),Ut(_t[1]),Ut(_t[2])}function Lt(j,ct,mt,At){zt(j),zt(ct),zt(At),zt(ct),zt(mt),zt(At);let _t=s.length/3,Gt=_.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Ut(Gt[0]),Ut(Gt[1]),Ut(Gt[3]),Ut(Gt[1]),Ut(Gt[2]),Ut(Gt[3])}function zt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Ut(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return s1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new nu[s.type]().fromJSON(s)),new i(n,t.options)}},i1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],m=t[s*3+2],x=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-u),new ut(f,1-m),new ut(x,1-g)]:[new ut(a,1-c),new ut(h,1-u),new ut(d,1-m),new ut(p,1-g)]}};function s1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var fa=class i extends xe{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],a=[],c=[],l=[],h=1/e,u=new N,f=new ut,d=new N,m=new N,x=new N,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,x.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:x.normalize(),c.push(x.x,x.y,x.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),c.push(d.x,d.y,d.z),x.copy(m)}for(let _=0;_<=e;_++){let M=n+_*h*s,v=Math.sin(M),b=Math.cos(M);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*b,o.push(u.x,u.y,u.z),f.x=_/e,f.y=T/(t.length-1),a.push(f.x,f.y);let y=c[3*T+0]*v,S=c[3*T+1],R=c[3*T+0]*b;l.push(y,S,R)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let v=M+_*t.length,b=v,T=v+t.length,y=v+t.length+1,S=v+1;r.push(b,T,S),r.push(y,S,T)}this.setIndex(r),this.setAttribute("position",new Xt(o,3)),this.setAttribute("uv",new Xt(a,2)),this.setAttribute("normal",new Xt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var In=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,u=t/a,f=e/c,d=[],m=[],x=[],p=[];for(let g=0;g<h;g++){let _=g*f-o;for(let M=0;M<l;M++){let v=M*u-r;m.push(v,-_,0),x.push(0,0,1),p.push(M/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let _=0;_<a;_++){let M=_+l*g,v=_+l*(g+1),b=_+1+l*(g+1),T=_+1+l*g;d.push(M,v,T),d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ks=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],u=t,f=(e-t)/s,d=new N,m=new ut;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let g=r+p/n*o;d.x=u*Math.cos(g),d.y=u*Math.sin(g),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/e+1)/2,m.y=(d.y/e+1)/2,h.push(m.x,m.y)}u+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let g=0;g<n;g++){let _=g+p,M=_,v=_+n+1,b=_+n+2,T=_+1;a.push(M,v,T),a.push(v,b,T)}}this.setIndex(a),this.setAttribute("position",new Xt(c,3)),this.setAttribute("normal",new Xt(l,3)),this.setAttribute("uv",new Xt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Zi=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new N,f=new N,d=[],m=[],x=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,v=o+M*a,b=t*Math.cos(v),T=Math.sqrt(t*t-b*b),y=0;g===0&&o===0?y=.5/e:g===n&&c===Math.PI&&(y=-.5/e);for(let S=0;S<=e;S++){let R=S/e,w=s+R*r;u.x=-T*Math.cos(w),u.y=b,u.z=T*Math.sin(w),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),p.push(R+y,1-M),_.push(l++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=h[g][_+1],v=h[g][_],b=h[g+1][_],T=h[g+1][_+1];(g!==0||o>0)&&d.push(M,v,T),(g!==n-1||c<Math.PI)&&d.push(v,b,T)}this.setIndex(d),this.setAttribute("position",new Xt(m,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ys=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],u=[],f=new N,d=new N,m=new N;for(let x=0;x<=n;x++){let p=o+x/n*a;for(let g=0;g<=s;g++){let _=g/s*r;d.x=(t+e*Math.cos(p))*Math.cos(_),d.y=(t+e*Math.cos(p))*Math.sin(_),d.z=e*Math.sin(p),l.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),m.subVectors(d,f).normalize(),h.push(m.x,m.y,m.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let p=1;p<=s;p++){let g=(s+1)*x+p-1,_=(s+1)*(x-1)+p-1,M=(s+1)*(x-1)+p,v=(s+1)*x+p;c.push(g,_,v),c.push(_,M,v)}this.setIndex(c),this.setAttribute("position",new Xt(l,3)),this.setAttribute("normal",new Xt(h,3)),this.setAttribute("uv",new Xt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ep(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=sr(i[e]);for(let s in n)t[s]=n[s]}return t}function ep(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function r1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Hu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var tm={clone:sr,merge:mn},o1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends Sn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=o1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=r1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new It().setHex(s.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new we().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Kt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Kc=class extends wi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pe=class extends Sn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Tn=class extends pe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ut(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Vs('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var da=class extends Sn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ia,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=ol,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},jc=class extends Sn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Op,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Jc=class extends Sn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function xs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function c1(i){function t(s,r){return i[s]-i[r]}let e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function np(i,t,e){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function l1(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$h,endingEnd:$h}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qh:r=t,a=2*e-n;break;case tu:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qh:o=t,c=2*n-e;break;case tu:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),x=m*m,p=x*m,g=-f*p+2*f*x-f*m,_=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*m+1,M=(-1-d)*p+(1.5+d)*x+.5*m,v=d*p-d*x;for(let b=0;b!==a;++b)r[b]=g*o[h+b]+_*o[l+b]+M*o[c+b]+v*o[u+b];return r}},Qc=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*u+o[c+f]*h;return r}},tl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},el=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),x=1-m;for(let p=0;p!==a;++p)r[p]=o[l+p]*x+o[c+p]*m;return r}let f=a*2,d=t-1;for(let m=0;m!==a;++m){let x=o[l+m],p=o[c+m],g=d*f+m*2,_=u[g],M=u[g+1],v=t*f+m*2,b=h[v],T=h[v+1],y=u1(n,e,_,b,s);r[m]=em(y,x,M,T,p)}return r}};function em(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function h1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function u1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=em(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let c=h1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-a/c))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=xs(e,this.TimeBufferType),this.values=xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:xs(t.times,Array),values:xs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Bo(t.settings)&&(n.settings={inTangents:xs(t.settings.inTangents,Array),outTangents:xs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new el(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Hs:e=this.InterpolantFactoryMethodDiscrete;break;case Ws:e=this.InterpolantFactoryMethodLinear;break;case Rc:e=this.InterpolantFactoryMethodSmooth;break;case Jh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Yt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Hs;case this.InterpolantFactoryMethodLinear:return Ws;case this.InterpolantFactoryMethodSmooth:return Rc;case this.InterpolantFactoryMethodBezier:return Jh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Bo(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Bo(this.settings)&&(sp(this.settings.inTangents,t),sp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){ne("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){ne("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&j0(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){ne("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Rc,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let x=e[u+m];if(x!==e[f+m]||x!==e[d+m]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ip(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ws;var Ki=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Hs;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var pa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};pa.prototype.ValueTypeName="color";var ji=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};ji.prototype.ValueTypeName="number";var nl=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ke.slerpFlat(r,0,o,l-a,o,l,c);return r}},Ji=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new nl(this.times,this.values,this.getValueSize(),t)}};Ji.prototype.ValueTypeName="quaternion";Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var $i=class extends Pn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="string";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=Hs;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ms=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Ms.prototype.ValueTypeName="vector";var ma=class{constructor(t="",e=-1,n=[],s=Fp){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=hi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(t){let e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(d1(n[o]).scale(s));let r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r.userData=JSON.parse(t.userData||"{}"),r}static toJSON(t){let e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode,userData:JSON.stringify(t.userData)};for(let r=0,o=n.length;r!==o;++r)e.push(Pn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){let r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let h=c1(c);c=np(c,1,h),l=np(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new ji(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){let s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){let l=t[a],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}resetDuration(){let t=this.tracks,e=0;for(let n=0,s=t.length;n!==s;++n){let r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){let t=[];for(let n=0;n<this.tracks.length;n++)t.push(this.tracks[n].clone());let e=new this.constructor(this.name,this.duration,t,this.blendMode);return e.userData=JSON.parse(JSON.stringify(this.userData)),e}toJSON(){return this.constructor.toJSON(this)}};function f1(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ji;case"vector":case"vector2":case"vector3":case"vector4":return Ms;case"color":return pa;case"quaternion":return Ji;case"bool":case"boolean":return Ki;case"string":return $i}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function d1(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let t=f1(i.type);if(i.times===void 0){let n=[],s=[];l1(i.keys,n,s,"value"),i.times=n,i.values=s}let e;return t.parse!==void 0?e=t.parse(i):e=new t(i.name,i.times,i.values,i.interpolation),Bo(i.settings)&&(e.settings={inTangents:xs(i.settings.inTangents,Float32Array),outTangents:xs(i.settings.outTangents,Float32Array)}),e}var vi={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(rp(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!rp(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rp(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var il=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new il,Ei=class{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ei.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},ou=class extends Error{constructor(t,e){super(t),this.response=e}},$r=class extends Ei{constructor(t){super(t),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=vi.get(`file:${t}`);if(r!==void 0){this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0);return}if(Gi[t]!==void 0){Gi[t].push({onLoad:e,onProgress:n,onError:s});return}Gi[t]=[],Gi[t].push({onLoad:e,onProgress:n,onError:s});let o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Yt("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Gi[t],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,p=new ReadableStream({start(g){_();function _(){u.read().then(({done:M,value:v})=>{if(M)g.close();else{x+=v.byteLength;let b=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let T=0,y=h.length;T<y;T++){let S=h[T];S.onProgress&&S.onProgress(b)}g.enqueue(v),_()}},M=>{g.error(M)})}}});return new Response(p)}else throw new ou(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a==="")return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{vi.add(`file:${t}`,l);let h=Gi[t];delete Gi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Gi[t];if(h===void 0)throw this.manager.itemError(t),l;delete Gi[t];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Pr=new WeakMap,sl=class extends Ei{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Pr.get(o);u===void 0&&(u=[],Pr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let a=Br("img");function c(){h(),e&&e(this);let u=Pr.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Pr.delete(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),vi.remove(`image:${t}`);let f=Pr.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Pr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),vi.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var ga=class extends Ei{constructor(t){super(t)}load(t,e,n,s){let r=new je,o=new sl(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},js=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Js=class extends js{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Zh=new Kt,op=new N,ap=new N,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Cn,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new we(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;op.setFromMatrixPosition(t.matrixWorld),e.position.copy(op),ap.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ap),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Zh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Zh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Zh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ac=new N,Ec=new Ke,Mi=new N,xa=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ac,Ec,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Mi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ac,Ec,Mi),Mi.x===1&&Mi.y===1&&Mi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ac,Ec,Mi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},gs=new N,cp=new ut,lp=new ut,Qe=class extends xa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Xs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,cp,lp),e.subVectors(lp,cp)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},au=class extends Qr{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,n=Xs*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},_a=class extends js{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new au}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},cu=class extends Qr{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0}},Kn=class extends js{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new cu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},oi=class extends xa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lu=class extends Qr{constructor(){super(new oi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ai=class extends js{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new lu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qi=class{static extractUrlBase(t){let e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}};var Kh=new WeakMap,ya=class extends Ei{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Yt("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Yt("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(t){return this.options=t,this}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=vi.get(`image-bitmap:${t}`);if(o!==void 0){if(r.manager.itemStart(t),o.then){o.then(l=>{Kh.has(o)===!0?(s&&s(Kh.get(o)),r.manager.itemError(t),r.manager.itemEnd(t)):(e&&e(l),r.manager.itemEnd(t))});return}setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let c=fetch(t,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(l){return vi.add(`image-bitmap:${t}`,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){s&&s(l),Kh.set(c,l),vi.remove(`image-bitmap:${t}`),r.manager.itemError(t),r.manager.itemEnd(t)});vi.add(`image-bitmap:${t}`,c),r.manager.itemStart(t)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}};var Lr=-90,Dr=1,to=class extends Le{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let c=new Qe(Lr,Dr,t,e);c.layers=this.layers,this.add(c);let l=new Qe(Lr,Dr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},rl=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Wu="\\[\\]\\.:\\/",p1=new RegExp("["+Wu+"]","g"),Xu="[^"+Wu+"]",m1="[^"+Wu.replace("\\.","")+"]",g1=/((?:WC+[\/:])*)/.source.replace("WC",Xu),x1=/(WCOD+)?/.source.replace("WCOD",m1),_1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xu),y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xu),M1=new RegExp("^"+g1+x1+_1+y1+"$"),v1=["material","materials","bones","map"],hu=class{constructor(t,e,n){let s=n||Re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Re=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(p1,"")}static parseTrackName(t){let e=M1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);v1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Re.Composite=hu;Re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Re.prototype.GetterByBindingType=[Re.prototype._getValue_direct,Re.prototype._getValue_array,Re.prototype._getValue_arrayElement,Re.prototype._getValue_toArray];Re.prototype.SetterByBindingTypeAndVersioning=[[Re.prototype._setValue_direct,Re.prototype._setValue_direct_setNeedsUpdate,Re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_array,Re.prototype._setValue_array_setNeedsUpdate,Re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_arrayElement,Re.prototype._setValue_arrayElement_setNeedsUpdate,Re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Re.prototype._setValue_fromArray,Re.prototype._setValue_fromArray_setNeedsUpdate,Re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var rS=new Float32Array(1);var hp=new Kt,Ma=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hp),this}intersectObject(t,e=!0,n=[]){return uu(t,this,n,e),n.sort(up),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)uu(t[s],this,n,e);return n.sort(up),n}};function up(i,t){return i.distance-t.distance}function uu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)uu(r[o],t,e,!0)}}var ts=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ce(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ce(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var fu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var va=class extends si{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function qu(i,t,e,n){let s=b1(n);switch(e){case Iu:return i*t;case dl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Ss:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case Pu:return i*t*3/s.components*s.byteLength;case Jn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Sa:case Ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wa:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case Ml:return Math.max(i,16)*Math.max(t,8)/4;case xl:case yl:return Math.max(i,8)*Math.max(t,8)/2;case vl:case bl:case Tl:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:case Ea:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Vl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ra:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function b1(i){switch(i){case Dn:case Au:return{byteLength:1,components:1};case ro:case Eu:case li:return{byteLength:2,components:1};case ul:case fl:return{byteLength:2,components:4};case ci:case hl:case Vn:return{byteLength:4,components:1};case Ru:case Cu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Tm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function T1(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];i.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,A1=`#ifdef USE_ALPHAHASH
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
#endif`,E1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,I1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,L1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D1=`#ifdef USE_BATCHING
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
#endif`,N1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,O1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,B1=`#ifdef USE_IRIDESCENCE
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
#endif`,z1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Y1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Z1=`#define PI 3.141592653589793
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
} // validated`,K1=`vec3 transformedNormal = objectNormal;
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
#endif`,j1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",ex=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ux=`#ifdef USE_GRADIENTMAP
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
}`,fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,mx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,gx=`#ifdef USE_ENVMAP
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Sx=`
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ex=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ox=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Bx=`#if defined( USE_MORPHCOLORS )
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
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,Gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$x=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,t_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,e_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,n_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,i_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,s_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,r_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,h_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,u_=`#ifdef USE_SKINNING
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
#endif`,f_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,d_=`#ifdef USE_SKINNING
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
#endif`,p_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,m_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,g_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,x_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,__=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,T_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E_=`uniform float backgroundBlurriness;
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
}`,R_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,C_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,L_=`#define DISTANCE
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
}`,D_=`#define DISTANCE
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,U_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F_=`uniform float scale;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,G_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,H_=`#define MATCAP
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
}`,W_=`#define NORMAL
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
}`,X_=`#define NORMAL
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
}`,q_=`#define PHONG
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define STANDARD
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
}`,K_=`#define STANDARD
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
}`,j_=`#define TOON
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
}`,J_=`#define TOON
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
}`,$_=`uniform float size;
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
}`,Q_=`uniform vec3 diffuse;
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
}`,ty=`#include <common>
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
}`,ey=`uniform vec3 color;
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
}`,ny=`uniform float rotation;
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
}`,iy=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:w1,alphahash_pars_fragment:A1,alphamap_fragment:E1,alphamap_pars_fragment:R1,alphatest_fragment:C1,alphatest_pars_fragment:I1,aomap_fragment:P1,aomap_pars_fragment:L1,batching_pars_vertex:D1,batching_vertex:N1,begin_vertex:U1,beginnormal_vertex:F1,bsdfs:O1,iridescence_fragment:B1,bumpmap_pars_fragment:z1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:G1,clipping_planes_pars_vertex:V1,clipping_planes_vertex:H1,color_fragment:W1,color_pars_fragment:X1,color_pars_vertex:q1,color_vertex:Y1,common:Z1,defaultnormal_vertex:K1,displacementmap_pars_vertex:j1,displacementmap_vertex:J1,emissivemap_fragment:$1,emissivemap_pars_fragment:Q1,colorspace_fragment:tx,colorspace_pars_fragment:ex,envmap_fragment:nx,envmap_common_pars_fragment:ix,envmap_pars_fragment:sx,envmap_pars_vertex:rx,envmap_physical_pars_fragment:gx,envmap_vertex:ox,fog_vertex:ax,fog_pars_vertex:cx,fog_fragment:lx,fog_pars_fragment:hx,gradientmap_pars_fragment:ux,lightmap_pars_fragment:fx,lights_lambert_fragment:dx,lights_lambert_pars_fragment:px,lights_pars_begin:mx,lights_toon_fragment:xx,lights_toon_pars_fragment:_x,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:vx,lights_physical_pars_fragment:bx,lights_fragment_begin:Sx,lights_fragment_maps:Tx,lights_fragment_end:wx,lightprobes_pars_fragment:Ax,logdepthbuf_fragment:Ex,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Ix,map_fragment:Px,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Nx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Fx,morphinstance_vertex:Ox,morphcolor_vertex:Bx,morphnormal_vertex:zx,morphtarget_pars_vertex:kx,morphtarget_vertex:Gx,normal_fragment_begin:Vx,normal_fragment_maps:Hx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:Kx,clearcoat_pars_fragment:jx,iridescence_pars_fragment:Jx,opaque_fragment:$x,packing:Qx,premultiplied_alpha_fragment:t_,project_vertex:e_,dithering_fragment:n_,dithering_pars_fragment:i_,roughnessmap_fragment:s_,roughnessmap_pars_fragment:r_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:a_,shadowmap_vertex:c_,shadowmask_pars_fragment:l_,skinbase_vertex:h_,skinning_pars_vertex:u_,skinning_vertex:f_,skinnormal_vertex:d_,specularmap_fragment:p_,specularmap_pars_fragment:m_,tonemapping_fragment:g_,tonemapping_pars_fragment:x_,transmission_fragment:__,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:v_,uv_vertex:b_,worldpos_vertex:S_,background_vert:T_,background_frag:w_,backgroundCube_vert:A_,backgroundCube_frag:E_,cube_vert:R_,cube_frag:C_,depth_vert:I_,depth_frag:P_,distance_vert:L_,distance_frag:D_,equirect_vert:N_,equirect_frag:U_,linedashed_vert:F_,linedashed_frag:O_,meshbasic_vert:B_,meshbasic_frag:z_,meshlambert_vert:k_,meshlambert_frag:G_,meshmatcap_vert:V_,meshmatcap_frag:H_,meshnormal_vert:W_,meshnormal_frag:X_,meshphong_vert:q_,meshphong_frag:Y_,meshphysical_vert:Z_,meshphysical_frag:K_,meshtoon_vert:j_,meshtoon_frag:J_,points_vert:$_,points_frag:Q_,shadow_vert:ty,shadow_frag:ey,sprite_vert:ny,sprite_frag:iy},Ft={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ii={basic:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new It(0)},envMapIntensity:{value:1}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:mn([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:mn([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:mn([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new It(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:mn([Ft.points,Ft.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:mn([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:mn([Ft.common,Ft.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:mn([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:mn([Ft.sprite,Ft.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distance:{uniforms:mn([Ft.common,Ft.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distance_vert,fragmentShader:le.distance_frag},shadow:{uniforms:mn([Ft.lights,Ft.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};Ii.physical={uniforms:mn([Ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Zl={r:0,b:0,g:0},sy=new Kt,wm=new te;wm.set(-1,0,0,0,1,0,0,0,1);function ry(i,t,e,n,s,r){let o=new It(0),a=s===!0?0:1,c,l,h=null,u=0,f=null;function d(_){let M=_.isScene===!0?_.background:null;if(M&&M.isTexture){let v=_.backgroundBlurriness>0;M=t.get(M,v)}return M}function m(_){let M=!1,v=d(_);v===null?p(o,a):v&&v.isColor&&(p(v,1),M=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?e.buffers.color.setClear(0,0,0,1,r):b==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,M){let v=d(M);v&&v.isCubeTexture?(l===void 0&&(l=new jt(new Ti(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:sr(Ii.backgroundCube.uniforms),vertexShader:Ii.backgroundCube.vertexShader,fragmentShader:Ii.backgroundCube.fragmentShader,side:Ge,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(b,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=v,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(sy.makeRotationFromEuler(M.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(wm),l.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,(h!==v||u!==v.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new jt(new In(2,2),new wi({name:"BackgroundMaterial",uniforms:sr(Ii.background.uniforms),vertexShader:Ii.background.vertexShader,fragmentShader:Ii.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ue.getTransfer(v.colorSpace)!==be,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||u!==v.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,u=v.version,f=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function p(_,M){_.getRGB(Zl,Hu(i)),e.buffers.color.setClear(Zl.r,Zl.g,Zl.b,M,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(_){a=_,p(o,a)},render:m,addToRenderList:x,dispose:g}}function oy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(A,L,F,I,B){let P=!1,U=u(A,I,F,L);r!==U&&(r=U,l(r.object)),P=d(A,I,F,B),P&&m(A,I,F,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(A,L,F,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function u(A,L,F,I){let B=I.wireframe===!0,P=n[L.id];P===void 0&&(P={},n[L.id]=P);let U=A.isInstancedMesh===!0?A.id:0,G=P[U];G===void 0&&(G={},P[U]=G);let z=G[F.id];z===void 0&&(z={},G[F.id]=z);let O=z[B];return O===void 0&&(O=f(c()),z[B]=O),O}function f(A){let L=[],F=[],I=[];for(let B=0;B<e;B++)L[B]=0,F[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:F,attributeDivisors:I,object:A,attributes:{},index:null}}function d(A,L,F,I){let B=r.attributes,P=L.attributes,U=0,G=F.getAttributes();for(let z in G)if(G[z].location>=0){let q=B[z],Q=P[z];if(Q===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(Q=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(Q=A.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;U++}return r.attributesNum!==U||r.index!==I}function m(A,L,F,I){let B={},P=L.attributes,U=0,G=F.getAttributes();for(let z in G)if(G[z].location>=0){let q=P[z];q===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),B[z]=Q,U++}r.attributes=B,r.attributesNum=U,r.index=I}function x(){let A=r.newAttributes;for(let L=0,F=A.length;L<F;L++)A[L]=0}function p(A){g(A,0)}function g(A,L){let F=r.newAttributes,I=r.enabledAttributes,B=r.attributeDivisors;F[A]=1,I[A]===0&&(i.enableVertexAttribArray(A),I[A]=1),B[A]!==L&&(i.vertexAttribDivisor(A,L),B[A]=L)}function _(){let A=r.newAttributes,L=r.enabledAttributes;for(let F=0,I=L.length;F<I;F++)L[F]!==A[F]&&(i.disableVertexAttribArray(F),L[F]=0)}function M(A,L,F,I,B,P,U){U===!0?i.vertexAttribIPointer(A,L,F,B,P):i.vertexAttribPointer(A,L,F,I,B,P)}function v(A,L,F,I){x();let B=I.attributes,P=F.getAttributes(),U=L.defaultAttributeValues;for(let G in P){let z=P[G];if(z.location>=0){let O=B[G];if(O===void 0&&(G==="instanceMatrix"&&A.instanceMatrix&&(O=A.instanceMatrix),G==="instanceColor"&&A.instanceColor&&(O=A.instanceColor)),O!==void 0){let q=O.normalized,Q=O.itemSize,at=t.get(O);if(at===void 0)continue;let W=at.buffer,lt=at.type,pt=at.bytesPerElement,Pt=lt===i.INT||lt===i.UNSIGNED_INT||O.gpuType===hl;if(O.isInterleavedBufferAttribute){let gt=O.data,Dt=gt.isInterleavedBuffer===!0?gt.stride:gt.itemSize,Wt=O.offset;if(gt.isInstancedInterleavedBuffer||gt.isInstancedBufferAttribute){for(let Lt=0;Lt<z.locationSize;Lt++)g(z.location+Lt,gt.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=gt.meshPerAttribute*gt.count)}else for(let Lt=0;Lt<z.locationSize;Lt++)p(z.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let Lt=0;Lt<z.locationSize;Lt++)M(z.location+Lt,Q/z.locationSize,lt,q,Dt*pt,(Wt+Q/z.locationSize*Lt)*pt,Pt)}else{if(O.isInstancedBufferAttribute){for(let gt=0;gt<z.locationSize;gt++)g(z.location+gt,O.meshPerAttribute);A.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let gt=0;gt<z.locationSize;gt++)p(z.location+gt);i.bindBuffer(i.ARRAY_BUFFER,W);for(let gt=0;gt<z.locationSize;gt++)M(z.location+gt,Q/z.locationSize,lt,q,Q*pt,Q/z.locationSize*gt*pt,Pt)}}else if(U!==void 0){let q=U[G];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}_()}function b(){R();for(let A in n){let L=n[A];for(let F in L){let I=L[F];for(let B in I){let P=I[B];for(let U in P)h(P[U].object),delete P[U];delete I[B]}}delete n[A]}}function T(A){if(n[A.id]===void 0)return;let L=n[A.id];for(let F in L){let I=L[F];for(let B in I){let P=I[B];for(let U in P)h(P[U].object),delete P[U];delete I[B]}}delete n[A.id]}function y(A){for(let L in n){let F=n[L];for(let I in F){let B=F[I];if(B[A.id]===void 0)continue;let P=B[A.id];for(let U in P)h(P[U].object),delete P[U];delete B[A.id]}}}function S(A){for(let L in n){let F=n[L],I=A.isInstancedMesh===!0?A.id:0,B=F[I];if(B!==void 0){for(let P in B){let U=B[P];for(let G in U)h(U[G].object),delete U[G];delete B[P]}delete F[I],Object.keys(F).length===0&&delete n[L]}}}function R(){w(),o=!0,r!==s&&(r=s,l(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfObject:S,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function ay(i,t,e){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let f=0;for(let d=0;d<h;d++)f+=l[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function cy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(y){return!(y!==Jn&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let S=y===li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==Dn&&y!==Vn&&!S&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Yt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:v,maxSamples:b,samples:T}}function ly(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bn,a=new te,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):l();else{let _=r?0:n,M=_*4,v=g.clippingState||null;c.value=v,v=h(m,f,M,d);for(let b=0;b!==M;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,p=null;if(x!==0){if(p=c.value,m!==!0||p===null){let g=d+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,v=d;M!==x;++M,v+=4)o.copy(u[M]).applyMatrix4(_,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var Da=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ti(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ge,blending:Qs});r.uniforms.tEquirect.value=e;let o=new jt(s,r),a=e.minFilter;return e.minFilter===Ln&&(e.minFilter=Ne),new to(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},im=256,hy=3,uy=20,Am=256,Em=16,fy=3,dy=new N,py=new It,co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new to(1,10,null),this._boxMesh=new jt(new Ti(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=dy}=r,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,f=c.autoClearColor,d=c.autoClearDepth,m=c.autoClearStencil,x=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,x===null&&(t.background=c.getClearColor(py));let p=new to(n,s,h);return p.position.copy(a),p.update(c,t),c.autoClear=u,c.autoClearColor=f,c.autoClearDepth=d,c.autoClearStencil=m,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=om(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=rm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(im,zu(t))}_fromTexture(t,e){t.mapping===er||t.mapping===io?this._setSize(t.image.length===0?im:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=sm(t,!1,!1),n=Math.log2(t)-hy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=sm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===er||t.mapping===io?(this._cubemapMaterial===null&&(this._cubemapMaterial=om()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=rm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=my(),this._integrationMaterial=gy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Em);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-fy)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(Am*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=xy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function sm(i,t,e){return new Da(i,{minFilter:Ln,generateMipmaps:t,type:li,colorSpace:bn,depthBuffer:e})}function Na(i,t,e){return new wi({name:i,uniforms:t,vertexShader:le.cube_vert,fragmentShader:e,side:Ge,blending:Qs,depthTest:!1,depthWrite:!1})}function my(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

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
	`)}function gy(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Em}},`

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
	`)}function xy(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${uy}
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
	`)}function rm(){return Na("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function om(){return Na("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function _y(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?o(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===al||d===cl)if(t.has(f)){let m=t.get(f).texture;return a(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let x=new Da(m.height);return x.fromEquirectangularTexture(i,f),t.set(f,x),f.addEventListener("dispose",l),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===al||d===cl,x=d===er||d===io;if(m||x){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new co(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||x&&_&&c(_)?(n===null&&(n=new co(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function a(f,d){return d===al?f.mapping=er:d===cl&&(f.mapping=io),f}function c(f){let d=0,m=6;for(let x=0;x<m;x++)f[x]!==void 0&&d++;return d===m}function l(f){let d=f.target;d.removeEventListener("dispose",l);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function yy(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("WebGLRenderer: "+n+" extension not supported."),s}}}function My(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(m=>delete s[m]);function a(m){c(m.target)}function c(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",a),delete s[m.id],o.unregister(m);let x=r.get(m);x&&(t.remove(x),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function l(m,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),e.memory.geometries++),x}function h(m){let x=m.attributes;for(let p in x)t.update(x[p],i.ARRAY_BUFFER)}function u(m){let x=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=x!==null?x.array.length:p.array.length/3-1,M=p.count>=65535?Yo:qo,v=new M(Math.ceil(_/3)*6,1),b=v.array;if(x!==null){let y=x.array;g=x.version;for(let S=0,R=0;S<_;S+=3){let w=y[S+0],A=y[S+1],L=y[S+2];b[R++]=w,b[R++]=A,b[R++]=A,b[R++]=L,b[R++]=L,b[R++]=w}}else{g=p.version;for(let y=0,S=0;y<_;y+=3){let R=y+0,w=y+1,A=y+2;b[S++]=R,b[S++]=w,b[S++]=w,b[S++]=A,b[S++]=A,b[S++]=R}}v.version=g;let T=r.get(m);T&&t.remove(T),r.set(m,v)}function f(m){let x=r.get(m);if(x){let p=m.index;p!==null&&x.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let x=s[m].deref();x!==void 0&&c(x)}}return{get:l,update:h,getWireframeAttribute:f,dispose:d}}function vy(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function l(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*o,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let x=0;for(let p=0;p<d;p++)x+=f[p];e.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function by(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sy(i,t,e){let n=new WeakMap,s=new we;function r(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let R=function(){y.dispose(),n.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=a.attributes.position.count*M,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let T=new Float32Array(v*b*4*u),y=new Xo(T,v,b,u);y.type=Vn,y.needsUpdate=!0;let S=M*4;for(let w=0;w<u;w++){let A=p[w],L=g[w],F=_[w],I=v*b*4*w;for(let B=0;B<A.count;B++){let P=B*S;d===!0&&(s.fromBufferAttribute(A,B),T[I+P+0]=s.x,T[I+P+1]=s.y,T[I+P+2]=s.z,T[I+P+3]=0),m===!0&&(s.fromBufferAttribute(L,B),T[I+P+4]=s.x,T[I+P+5]=s.y,T[I+P+6]=s.z,T[I+P+7]=0),x===!0&&(s.fromBufferAttribute(F,B),T[I+P+8]=s.x,T[I+P+9]=s.y,T[I+P+10]=s.z,T[I+P+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new ut(v,b)},n.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Ty(i,t,e,n,s){let r=new WeakMap;function o(l){let h=s.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function a(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var wy={[yu]:"LINEAR_TONE_MAPPING",[Mu]:"REINHARD_TONE_MAPPING",[vu]:"CINEON_TONE_MAPPING",[ba]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Tu]:"NEUTRAL_TONE_MAPPING",[bu]:"CUSTOM_TONE_MAPPING"};function Ay(i,t,e,n,s,r){let o=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new xe;h.setAttribute("position",new Xt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Xt([0,2,0,0,2,0],2));let u=new Kc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new jt(h,u),d=new oi(-1,1,1,-1,0,1),m=null,x=null,p=!1,g,_=null,M=[],v=!1;this.setSize=function(b,T){o.setSize(b,T),a!==null&&a.setSize(b,T),c!==null&&c.setSize(b,T);for(let y=0;y<M.length;y++){let S=M[y];S.setSize&&S.setSize(b,T)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let T=o.width,y=o.height;M.length>0&&a===null&&(a=new zn(T,y,{type:li,depthBuffer:!1,stencilBuffer:!1}),c=new zn(T,y,{type:li,depthBuffer:!1,stencilBuffer:!1}));let S=s===!0&&M.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&l===null&&(l=new qi(T,y),r===!0&&(l.format=es,l.type=ir)),o.dispose(),o.depthTexture=S?l:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<M.length;R++){let w=M[R];w.setSize&&w.setSize(T,y),S&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(b,T){if(p||b.toneMapping===Ri&&M.length===0)return!1;if(_=T,T!==null){let y=T.width,S=T.height;(o.width!==y||o.height!==S)&&this.setSize(y,S)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=Ri,!0},this.hasRenderPass=function(){return v},this.end=function(b,T){b.toneMapping=g,p=!0;let y=o,S=a;for(let R=0;R<M.length;R++){let w=M[R];w.enabled!==!1&&(w.render(b,S,y,T),w.needsSwap!==!1&&(y=S,S=S===a?c:a))}if(m!==b.outputColorSpace||x!==b.toneMapping){m=b.outputColorSpace,x=b.toneMapping,u.defines={},ue.getTransfer(m)===be&&(u.defines.SRGB_TRANSFER="");let R=wy[x];R&&(u.defines[R]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=y.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rm=new je,Cm=new qi(1,1),Im=new ea(1),Pm=new Xo,Lm=new zc,Dm=new Qo,am=[],cm=[],lm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function lo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=am[s];if(r===void 0&&(r=new Float32Array(s),am[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function tn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function en(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=cm[t];e===void 0&&(e=new Int32Array(t),cm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2fv(this.addr,t),en(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(tn(e,t))return;i.uniform3fv(this.addr,t),en(e,t)}}function Iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4fv(this.addr,t),en(e,t)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;um.set(n),i.uniformMatrix2fv(this.addr,!1,um),en(e,n)}}function Ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;hm.set(n),i.uniformMatrix3fv(this.addr,!1,hm),en(e,n)}}function Dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(tn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),en(e,t)}else{if(tn(e,n))return;lm.set(n),i.uniformMatrix4fv(this.addr,!1,lm),en(e,n)}}function Ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2iv(this.addr,t),en(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3iv(this.addr,t),en(e,t)}}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4iv(this.addr,t),en(e,t)}}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(tn(e,t))return;i.uniform2uiv(this.addr,t),en(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(tn(e,t))return;i.uniform3uiv(this.addr,t),en(e,t)}}function Gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(tn(e,t))return;i.uniform4uiv(this.addr,t),en(e,t)}}function Jl(i){return i.version===0&&(i.compareFunction=Uu,i.needsUpdate=!0),i}function Vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Jl(Cm):r=Rm,e.setTexture2D(t||r,s)}function Hy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Lm,s)}function Wy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Jl(Im):r=Dm,e.setTextureCube(t||r,s)}function Xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Pm,s)}function qy(i){switch(i){case 5126:return Ey;case 35664:return Ry;case 35665:return Cy;case 35666:return Iy;case 35674:return Py;case 35675:return Ly;case 35676:return Dy;case 5124:case 35670:return Ny;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Oy;case 5125:return By;case 36294:return zy;case 36295:return ky;case 36296:return Gy;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Hy;case 35680:case 36300:case 36308:case 36293:return Wy;case 36289:case 36303:case 36311:case 36292:return Xy}}function Yy(i,t){i.uniform1fv(this.addr,t)}function Zy(i,t){let e=lo(t,this.size,2);i.uniform2fv(this.addr,e)}function Ky(i,t){let e=lo(t,this.size,3);i.uniform3fv(this.addr,e)}function jy(i,t){let e=lo(t,this.size,4);i.uniform4fv(this.addr,e)}function Jy(i,t){let e=lo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function $y(i,t){let e=lo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qy(i,t){let e=lo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function tM(i,t){i.uniform1iv(this.addr,t)}function eM(i,t){i.uniform2iv(this.addr,t)}function nM(i,t){i.uniform3iv(this.addr,t)}function iM(i,t){i.uniform4iv(this.addr,t)}function sM(i,t){i.uniform1uiv(this.addr,t)}function rM(i,t){i.uniform2uiv(this.addr,t)}function oM(i,t){i.uniform3uiv(this.addr,t)}function aM(i,t){i.uniform4uiv(this.addr,t)}function cM(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Jl(Cm):o=Rm;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function lM(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Lm,r[o])}function hM(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Jl(Im):o=Dm;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function uM(i,t,e){let n=this.cache,s=t.length,r=jl(e,s);tn(n,r)||(i.uniform1iv(this.addr,r),en(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Pm,r[o])}function fM(i){switch(i){case 5126:return Yy;case 35664:return Zy;case 35665:return Ky;case 35666:return jy;case 35674:return Jy;case 35675:return $y;case 35676:return Qy;case 5124:case 35670:return tM;case 35667:case 35671:return eM;case 35668:case 35672:return nM;case 35669:case 35673:return iM;case 5125:return sM;case 36294:return rM;case 36295:return oM;case 36296:return aM;case 35678:case 36198:case 36298:case 36306:case 35682:return cM;case 35679:case 36299:case 36307:return lM;case 35680:case 36300:case 36308:case 36293:return hM;case 36289:case 36303:case 36311:case 36292:return uM}}var Ku=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=qy(e.type)}},ju=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fM(e.type)}},Ju=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Yu=/(\w+)(\])?(\[|\.)?/g;function fm(i,t){i.seq.push(t),i.map[t.id]=t}function dM(i,t,e){let n=i.name,s=n.length;for(Yu.lastIndex=0;;){let r=Yu.exec(n),o=Yu.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){fm(e,l===void 0?new Ku(a,i,t):new ju(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Ju(a),fm(e,u)),e=u}}}var ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);dM(a,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function dm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var pM=37297,mM=0;function gM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var pm=new te;function xM(i){ue._getMatrix(pm,ue.workingColorSpace,i);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(i)){case Ho:return[t,"LinearTransferOETF"];case be:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function mm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+gM(i.getShaderSource(t),a)}else return r}function _M(i,t){let e=xM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yM={[yu]:"Linear",[Mu]:"Reinhard",[vu]:"Cineon",[ba]:"ACESFilmic",[Su]:"AgX",[Tu]:"Neutral",[bu]:"Custom"};function MM(i,t){let e=yM[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new N;function vM(){ue.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function SM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function TM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function La(i){return i!==""}function gm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wM=/^[ \t]*#include +<([\w\d./]+)>/gm;function $u(i){return i.replace(wM,AM)}function AM(i,t){let e=le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return $u(e)}var EM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(i){return i.replace(EM,RM)}function RM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var CM={[$s]:"SHADOWMAP_TYPE_PCF",[eo]:"SHADOWMAP_TYPE_VSM"};function IM(i){return CM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var PM={[io]:"ENVMAP_MODE_REFRACTION"};function LM(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":PM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var DM={[ol]:"ENVMAP_BLENDING_MULTIPLY",[Dp]:"ENVMAP_BLENDING_MIX",[Np]:"ENVMAP_BLENDING_ADD"};function NM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":DM[i.combine]||"ENVMAP_BLENDING_NONE"}function UM(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=IM(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=LM(e),u=NM(e),f=bM(e),d=SM(r),m=s.createProgram(),x,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(La).join(`
`),p.length>0&&(p+=`
`)):(x=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ri?"#define TONE_MAPPING":"",e.toneMapping!==Ri?le.tonemapping_pars_fragment:"",e.toneMapping!==Ri?MM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,_M("linearToOutputTexel",e.outputColorSpace),vM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),o=$u(o),o=gm(o,e),o=xm(o,e),a=$u(a),a=gm(a,e),a=xm(a,e),o=_m(o),a=_m(a),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Ou?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ou?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+x+o,M=g+p+a,v=dm(s,s.VERTEX_SHADER,_),b=dm(s,s.FRAGMENT_SHADER,M);s.attachShader(m,v),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function T(w){if(i.debug.checkShaderErrors){let A=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(b)||"",I=A.trim(),B=L.trim(),P=F.trim(),U=!0,G=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,v,b);else{let z=mm(s,v,"vertex"),O=mm(s,b,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+I+`
`+z+`
`+O)}else I!==""?Yt("WebGLProgram: Program Info Log:",I):(B===""||P==="")&&(G=!1);G&&(w.diagnostics={runnable:U,programLog:I,vertexShader:{log:B,prefix:x},fragmentShader:{log:P,prefix:p}})}s.deleteShader(v),s.deleteShader(b),y=new ao(s,m),S=TM(s,m)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,pM)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=mM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=v,this.fragmentShader=b,this}var FM=0,Qu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tf(t),e.set(t,n)),n}},tf=class{constructor(t){this.id=FM++,this.code=t,this.usedTimes=0}};function OM(i){return i===Ss||i===Ea||i===Ra}function BM(i,t,e,n,s,r){let o=new Gr,a=new Qu,c=new Set,l=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,S,R,w,A,L){let F=w.fog,I=A.geometry,B=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,P=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,U=t.get(y.envMap||B,P),G=f[y.type],z=n.precision;y.precision!==null&&(z=n.getMaxPrecision(y.precision),z!==y.precision&&Yt("WebGLProgram.getParameters:",y.precision,"not supported, using",z,"instead."));let O=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,q=O!==void 0?O.length:0,Q=0;I.morphAttributes.position!==void 0&&(Q=1),I.morphAttributes.normal!==void 0&&(Q=2),I.morphAttributes.color!==void 0&&(Q=3);let at,W,lt,pt;if(G){let ht=Ii[G];at=ht.vertexShader,W=ht.fragmentShader}else{at=y.vertexShader,W=y.fragmentShader;let ht=a.getVertexShaderStage(y),re=a.getFragmentShaderStage(y);a.update(y,ht,re),lt=ht.id,pt=re.id}let Pt=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),Dt=A.isInstancedMesh===!0,Wt=A.isBatchedMesh===!0,Lt=!!y.map,zt=!!y.matcap,Ut=!!U,j=Ut&&U.isPMREMTexture===!0,ct=!!y.aoMap,mt=!!y.lightMap,At=!!y.bumpMap&&y.wireframe===!1,_t=!!y.normalMap,Gt=!!y.displacementMap,Bt=!!y.emissiveMap,Zt=!!y.metalnessMap,Jt=!!y.roughnessMap,se=y.anisotropy>0,H=y.clearcoat>0,We=y.diffuseRoughness>0,oe=y.dispersion>0,ae=y.retroreflectivity>0,St=y.iridescence>0,Ue=y.sheen>0,$t=y.transmission>0,ee=se&&!!y.anisotropyMap,D=H&&!!y.clearcoatMap,E=H&&!!y.clearcoatNormalMap,Y=H&&!!y.clearcoatRoughnessMap,dt=We&&!!y.diffuseRoughnessMap,rt=St&&!!y.iridescenceMap,yt=St&&!!y.iridescenceThicknessMap,Tt=Ue&&!!y.sheenColorMap,et=Ue&&!!y.sheenRoughnessMap,nt=!!y.specularMap,vt=!!y.specularColorMap,k=!!y.specularIntensityMap,st=$t&&!!y.transmissionMap,tt=$t&&!!y.thicknessMap,wt=!!y.gradientMap,Mt=!!y.alphaMap,X=y.alphaTest>0,ot=!!y.alphaHash,Et=!!y.extensions,it=Ri;y.toneMapped&&(Pt===null||Pt.isXRRenderTarget===!0)&&(it=i.toneMapping);let Nt=j?U.isCompressedCubeTexture?U.image[0].mipmaps:U.mipmaps:null,Qt={shaderID:G,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:W,defines:y.defines,customVertexShaderID:lt,customFragmentShaderID:pt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:z,batching:Wt,batchingColor:Wt&&A._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&A.instanceColor!==null,instancingMorph:Dt&&A.morphTexture!==null,outputColorSpace:Pt===null?i.outputColorSpace:Pt.isXRRenderTarget===!0?Pt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:zt,envMap:Ut,envMapMode:Ut&&U.mapping,envMapPMREM:j,envMapMaxLod:j?Nt.length-1:null,envMapSize:j?Nt[0].width:null,aoMap:ct,lightMap:mt,bumpMap:At,normalMap:_t,displacementMap:Gt,emissiveMap:Bt,normalMapObjectSpace:_t&&y.normalMapType===Bp,normalMapTangentSpace:_t&&y.normalMapType===Ia,packedNormalMap:_t&&y.normalMapType===Ia&&OM(y.normalMap.format),metalnessMap:Zt,roughnessMap:Jt,anisotropy:se,anisotropyMap:ee,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:Y,diffuseRoughness:We,diffuseRoughnessMap:dt,dispersion:oe,retroreflection:ae,iridescence:St,iridescenceMap:rt,iridescenceThicknessMap:yt,sheen:Ue,sheenColorMap:Tt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:vt,specularIntensityMap:k,transmission:$t,transmissionMap:st,thicknessMap:tt,gradientMap:wt,opaque:y.transparent===!1&&y.blending===no&&y.alphaToCoverage===!1,alphaMap:Mt,alphaTest:X,alphaHash:ot,combine:y.combine,mapUv:Lt&&d(y.map.channel),aoMapUv:ct&&d(y.aoMap.channel),lightMapUv:mt&&d(y.lightMap.channel),bumpMapUv:At&&d(y.bumpMap.channel),normalMapUv:_t&&d(y.normalMap.channel),displacementMapUv:Gt&&d(y.displacementMap.channel),emissiveMapUv:Bt&&d(y.emissiveMap.channel),metalnessMapUv:Zt&&d(y.metalnessMap.channel),roughnessMapUv:Jt&&d(y.roughnessMap.channel),anisotropyMapUv:ee&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:et&&d(y.sheenRoughnessMap.channel),specularMapUv:nt&&d(y.specularMap.channel),specularColorMapUv:vt&&d(y.specularColorMap.channel),specularIntensityMapUv:k&&d(y.specularIntensityMap.channel),transmissionMapUv:st&&d(y.transmissionMap.channel),thicknessMapUv:tt&&d(y.thicknessMap.channel),alphaMapUv:Mt&&d(y.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_t||se),vertexNormals:!!I.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!I.attributes.uv&&(Lt||Mt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||I.attributes.normal===void 0&&_t===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:gt,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:Q,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:L.filter(ht=>ht.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&ue.getTransfer(y.map.colorSpace)===be,decodeVideoTextureEmissive:Bt&&y.emissiveMap.isVideoTexture===!0&&ue.getTransfer(y.emissiveMap.colorSpace)===be,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===Ge,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Et&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&y.extensions.multiDraw===!0||Wt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=c.has(1),Qt.vertexUv2s=c.has(2),Qt.vertexUv3s=c.has(3),c.clear(),Qt}function x(y){let S=[];if(y.shaderID?S.push(y.shaderID):(S.push(y.customVertexShaderID),S.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)S.push(R),S.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(p(S,y),g(S,y),S.push(i.outputColorSpace)),S.push(y.customProgramCacheKey),S.join()}function p(y,S){y.push(S.precision),y.push(S.outputColorSpace),y.push(S.envMapMode),y.push(S.envMapPMREM),y.push(S.envMapMaxLod),y.push(S.envMapSize),y.push(S.mapUv),y.push(S.alphaMapUv),y.push(S.lightMapUv),y.push(S.aoMapUv),y.push(S.bumpMapUv),y.push(S.normalMapUv),y.push(S.displacementMapUv),y.push(S.emissiveMapUv),y.push(S.metalnessMapUv),y.push(S.roughnessMapUv),y.push(S.anisotropyMapUv),y.push(S.clearcoatMapUv),y.push(S.clearcoatNormalMapUv),y.push(S.clearcoatRoughnessMapUv),y.push(S.diffuseRoughnessMapUv),y.push(S.iridescenceMapUv),y.push(S.iridescenceThicknessMapUv),y.push(S.sheenColorMapUv),y.push(S.sheenRoughnessMapUv),y.push(S.specularMapUv),y.push(S.specularColorMapUv),y.push(S.specularIntensityMapUv),y.push(S.transmissionMapUv),y.push(S.thicknessMapUv),y.push(S.combine),y.push(S.fogExp2),y.push(S.sizeAttenuation),y.push(S.morphTargetsCount),y.push(S.numSunLights),y.push(S.numDirLights),y.push(S.numPointLights),y.push(S.numSpotLights),y.push(S.numSpotLightMaps),y.push(S.numHemiLights),y.push(S.numRectAreaLights),y.push(S.numSunLightShadows),y.push(S.numDirLightShadows),y.push(S.numPointLightShadows),y.push(S.numSpotLightShadows),y.push(S.numSpotLightShadowsWithMaps),y.push(S.numLightProbes),y.push(S.numLightProbeGrids),y.push(S.shadowMapType),y.push(S.toneMapping),y.push(S.numClippingPlanes),y.push(S.numClipIntersection),y.push(S.depthPacking)}function g(y,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function _(y){let S=f[y.type],R;if(S){let w=Ii[S];R=tm.clone(w.uniforms)}else R=y.uniforms;return R}function M(y,S){let R=h.get(S);return R!==void 0?++R.usedTimes:(R=new UM(i,S,y,s),l.push(R),h.set(S,R)),R}function v(y){if(--y.usedTimes===0){let S=l.indexOf(y);l[S]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function b(y){a.remove(y)}function T(){a.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:_,acquireProgram:M,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:T}}function zM(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,m,x,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=o(f),_.groupOrder=x,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function c(f,d,m,x,p,g,_){_.reversedDepth===!0&&(p=-p);let M=a(f,d,m,x,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function l(f,d,m,x,p,g){let _=a(f,d,m,x,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||kM),n.length>1&&n.sort(d||Mm),s.length>1&&s.sort(d||Mm)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:u,sort:h}}function GM(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new vm,i.set(n,[o])):s>=r.length?(o=new vm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function VM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function HM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var WM=0;function XM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function qM(i){let t=new VM,e=HM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);let s=new N,r=new Kt,o=new Kt;function a(l){let h=0,u=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let d=0,m=0,x=0,p=0,g=0,_=0,M=0,v=0,b=0,T=0,y=0,S=0,R=0,w=0;l.sort(XM);for(let L=0,F=l.length;L<F;L++){let I=l[L],B=I.color,P=I.intensity,U=I.distance,G=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Ss?G=I.shadow.map.texture:G=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=B.r*P,u+=B.g*P,f+=B.b*P;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],P);w++}else if(I.isSunLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,q=e.get(I);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[m]=q,n.sunShadowMap[m]=G;let Q=O.getViewportCount();for(let at=0;at<Q;at++)n.sunShadowMatrix[x+at]=O.getMatrix(at),n.sunShadowCascade[x+at]=O._cascadeData[at];x+=Q,m++}n.sun[d]=z,d++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let O=I.shadow,q=e.get(I);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.directionalShadow[p]=q,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(B).multiplyScalar(P),z.distance=U,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[_]=z;let O=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,O.updateMatrices(I),I.castShadow&&R++),n.spotLightMatrix[_]=O.matrix,I.castShadow){let q=e.get(I);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,n.spotShadow[_]=q,n.spotShadowMap[_]=G,y++}_++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(B).multiplyScalar(P),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[M]=z,M++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let O=I.shadow,q=e.get(I);q.shadowIntensity=O.intensity,q.shadowBias=O.bias,q.shadowNormalBias=O.normalBias,q.shadowRadius=O.radius,q.shadowMapSize=O.mapSize,q.shadowCameraNear=O.camera.near,q.shadowCameraFar=O.camera.far,n.pointShadow[g]=q,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=I.shadow.matrix,T++}n.point[g]=z,g++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(P),z.groundColor.copy(I.groundColor).multiplyScalar(P),n.hemi[v]=z,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.sunLength!==d||A.directionalLength!==p||A.pointLength!==g||A.spotLength!==_||A.rectAreaLength!==M||A.hemiLength!==v||A.numSunShadows!==m||A.numDirectionalShadows!==b||A.numPointShadows!==T||A.numSpotShadows!==y||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=v,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,A.sunLength=d,A.directionalLength=p,A.pointLength=g,A.spotLength=_,A.rectAreaLength=M,A.hemiLength=v,A.numSunShadows=m,A.numDirectionalShadows=b,A.numPointShadows=T,A.numSpotShadows=y,A.numSpotMaps=S,A.numLightProbes=w,n.version=WM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,p=0,g=h.matrixWorldInverse;for(let _=0,M=l.length;_<M;_++){let v=l[_];if(v.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(v.isRectAreaLight){let b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),x++}else if(v.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),d++}else if(v.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:a,setupView:c,state:n}}function bm(i){let t=new qM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function a(u){n.push(u)}function c(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function YM(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new bm(i),t.set(s,[a])):r>=o.length?(a=new bm(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var ZM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,KM=`uniform sampler2D shadow_pass;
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
}`,jM=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],JM=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Sm=new Kt,Pa=new N,Zu=new N;function $M(i,t,e){let n=new Cn,s=new ut,r=new ut,o=new we,a=new jc,c=new Jc,l={},h=e.maxTextureSize,u={[jn]:Ge,[Ge]:jn,[Fe]:Fe},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:ZM,fragmentShader:KM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new xe;m.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new jt(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$s;let g=this.type;this.render=function(T,y,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;this.type===pp&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$s);let R=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Qs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let F=g!==this.type;F&&y.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(B=>B.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,B=T.length;I<B;I++){let P=T[I],U=P.shadow;if(U===void 0){Yt("WebGLShadowMap:",P,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let G=U.getFrameExtents();s.multiply(G),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,U.mapSize.y=r.y));let z=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=z,U.map===null||F===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===eo){if(P.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new zn(s.x,s.y,{format:Ss,type:li,minFilter:Ne,magFilter:Ne,generateMipmaps:!1}),U.map.texture.name=P.name+".shadowMap",U.map.depthTexture=new qi(s.x,s.y,Vn),U.map.depthTexture.name=P.name+".shadowMapDepth",U.map.depthTexture.format=Hi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze}else P.isPointLight?(U.map=new Da(s.x),U.map.depthTexture=new ea(s.x,ci)):(U.map=new zn(s.x,s.y),U.map.depthTexture=new qi(s.x,s.y,ci)),U.map.depthTexture.name=P.name+".shadowMap",U.map.depthTexture.format=Hi,this.type===$s?(U.map.depthTexture.compareFunction=z?Nu:Du,U.map.depthTexture.minFilter=Ne,U.map.depthTexture.magFilter=Ne):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ze,U.map.depthTexture.magFilter=Ze);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==s.x||U.map.height!==s.y)&&U.map.setSize(s.x,s.y);let O=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();P.isPointLight!==!0&&U.updateMatrices(P,S);let q=(U.camera.layers.mask&4294967294)!==0?U.camera.layers:S.layers;for(let Q=0;Q<O;Q++){let at=U.getCamera(Q);if(P.isPointLight){let W=U.camera,lt=U.matrix,pt=P.distance||W.far;pt!==W.far&&(W.far=pt,W.updateProjectionMatrix()),Pa.setFromMatrixPosition(P.matrixWorld),W.position.copy(Pa),Zu.copy(W.position),Zu.add(jM[Q]),W.up.copy(JM[Q]),W.lookAt(Zu),W.updateMatrixWorld(),lt.makeTranslation(-Pa.x,-Pa.y,-Pa.z),Sm.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sm,W.coordinateSystem,W.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,Q),i.clear();else{Q===0&&(i.setRenderTarget(U.map),i.clear());let W=U.getViewport(Q);o.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),L.viewport(o)}n=U.getFrustum(Q),v(y,S,at,P,q,this.type)}U.isPointLightShadow!==!0&&this.type===eo&&_(U,S),U.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(R,w,A)};function _(T,y){let S=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null?T.mapPass=new zn(s.x,s.y,{format:Ss,type:li}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(y,null,S,f,x,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(y,null,S,d,x,null)}function M(T,y,S,R){let w=null,A=S.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(A!==void 0)w=A;else if(w=S.isPointLight===!0?c:a,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let L=w.uuid,F=y.uuid,I=l[L];I===void 0&&(I={},l[L]=I);let B=I[F];B===void 0&&(B=w.clone(),I[F]=B,y.addEventListener("dispose",b)),w=B}if(w.visible=y.visible,w.wireframe=y.wireframe,R===eo?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:u[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,S.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=S}return w}function v(T,y,S,R,w,A){if(T.visible===!1)return;if(T.layers.test(w)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&A===eo)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,T.matrixWorld);let I=t.update(T),B=T.material;if(Array.isArray(B)){let P=I.groups;for(let U=0,G=P.length;U<G;U++){let z=P[U],O=B[z.materialIndex];if(O&&O.visible){let q=M(T,O,R,A);T.onBeforeShadow(i,T,y,S,I,q,z),i.renderBufferDirect(S,null,I,q,T,z),T.onAfterShadow(i,T,y,S,I,q,z)}}}else if(B.visible){let P=M(T,B,R,A);T.onBeforeShadow(i,T,y,S,I,P,null),i.renderBufferDirect(S,null,I,P,T,null),T.onAfterShadow(i,T,y,S,I,P,null)}}let F=T.children;for(let I=0,B=F.length;I<B;I++)v(F[I],y,S,R,w,A)}function b(T){T.target.removeEventListener("dispose",b);for(let S in l){let R=l[S],w=T.target.uuid;w in R&&(R[w].dispose(),delete R[w])}}}function QM(i,t){function e(){let k=!1,st=new we,tt=null,wt=new we(0,0,0,0);return{setMask:function(Mt){tt!==Mt&&!k&&(i.colorMask(Mt,Mt,Mt,Mt),tt=Mt)},setLocked:function(Mt){k=Mt},setClear:function(Mt,X,ot,Et,it){it===!0&&(Mt*=Et,X*=Et,ot*=Et),st.set(Mt,X,ot,Et),wt.equals(st)===!1&&(i.clearColor(Mt,X,ot,Et),wt.copy(st))},reset:function(){k=!1,tt=null,wt.set(-1,0,0,0)}}}function n(){let k=!1,st=!1,tt=null,wt=null,Mt=null;return{setReversed:function(X){if(st!==X){let ot=t.get("EXT_clip_control");X?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),st=X;let Et=Mt;Mt=null,this.setClear(Et)}},getReversed:function(){return st},setTest:function(X){X?gt(i.DEPTH_TEST):Dt(i.DEPTH_TEST)},setMask:function(X){tt!==X&&!k&&(i.depthMask(X),tt=X)},setFunc:function(X){if(st&&(X=Zp[X]),wt!==X){switch(X){case Ic:i.depthFunc(i.NEVER);break;case Pc:i.depthFunc(i.ALWAYS);break;case Lc:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case Dc:i.depthFunc(i.EQUAL);break;case Nc:i.depthFunc(i.GEQUAL);break;case Uc:i.depthFunc(i.GREATER);break;case Fc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=X}},setLocked:function(X){k=X},setClear:function(X){Mt!==X&&(Mt=X,st&&(X=1-X),i.clearDepth(X))},reset:function(){k=!1,tt=null,wt=null,Mt=null,st=!1}}}function s(){let k=!1,st=null,tt=null,wt=null,Mt=null,X=null,ot=null,Et=null,it=null;return{setTest:function(Nt){k||(Nt?gt(i.STENCIL_TEST):Dt(i.STENCIL_TEST))},setMask:function(Nt){st!==Nt&&!k&&(i.stencilMask(Nt),st=Nt)},setFunc:function(Nt,Qt,ht){(tt!==Nt||wt!==Qt||Mt!==ht)&&(i.stencilFunc(Nt,Qt,ht),tt=Nt,wt=Qt,Mt=ht)},setOp:function(Nt,Qt,ht){(X!==Nt||ot!==Qt||Et!==ht)&&(i.stencilOp(Nt,Qt,ht),X=Nt,ot=Qt,Et=ht)},setLocked:function(Nt){k=Nt},setClear:function(Nt){it!==Nt&&(i.clearStencil(Nt),it=Nt)},reset:function(){k=!1,st=null,tt=null,wt=null,Mt=null,X=null,ot=null,Et=null,it=null}}}let r=new e,o=new n,a=new s,c={},l=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,v=null,b=null,T=null,y=null,S=new It(0,0,0),R=0,w=!1,A=null,L=null,F=null,I=null,B=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=G>=2);let O=null,q={},Q=i.getParameter(i.SCISSOR_BOX),at=i.getParameter(i.VIEWPORT),W=new we().fromArray(Q),lt=new we().fromArray(at);function pt(k,st,tt,wt){let Mt=new Uint8Array(4),X=i.createTexture();i.bindTexture(k,X),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ot=0;ot<tt;ot++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(st+ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return X}let Pt={};Pt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),Pt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),gt(i.DEPTH_TEST),o.setFunc(Ur),At(!1),_t(du),gt(i.CULL_FACE),ct(Qs);function gt(k){h[k]!==!0&&(i.enable(k),h[k]=!0)}function Dt(k){h[k]!==!1&&(i.disable(k),h[k]=!1)}function Wt(k,st){return f[k]!==st?(i.bindFramebuffer(k,st),f[k]=st,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=st),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Lt(k,st){let tt=m,wt=!1;if(k){tt=d.get(st),tt===void 0&&(tt=[],d.set(st,tt));let Mt=k.textures;if(tt.length!==Mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let X=0,ot=Mt.length;X<ot;X++)tt[X]=i.COLOR_ATTACHMENT0+X;tt.length=Mt.length,wt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,wt=!0);wt&&i.drawBuffers(tt)}function zt(k){return x!==k?(i.useProgram(k),x=k,!0):!1}let Ut={[tr]:i.FUNC_ADD,[gp]:i.FUNC_SUBTRACT,[xp]:i.FUNC_REVERSE_SUBTRACT};Ut[_p]=i.MIN,Ut[yp]=i.MAX;let j={[Mp]:i.ZERO,[vp]:i.ONE,[bp]:i.SRC_COLOR,[xu]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[Tp]:i.DST_ALPHA,[Sp]:i.ONE_MINUS_SRC_COLOR,[_u]:i.ONE_MINUS_SRC_ALPHA,[Ep]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Cp]:i.CONSTANT_COLOR,[Ip]:i.ONE_MINUS_CONSTANT_COLOR,[Pp]:i.CONSTANT_ALPHA,[Lp]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(k,st,tt,wt,Mt,X,ot,Et,it,Nt){if(k===Qs){p===!0&&(Dt(i.BLEND),p=!1);return}if(p===!1&&(gt(i.BLEND),p=!0),k!==mp){if(k!==g||Nt!==w){if((_!==tr||b!==tr)&&(i.blendEquation(i.FUNC_ADD),_=tr,b=tr),Nt)switch(k){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pu:i.blendFunc(i.ONE,i.ONE);break;case mu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ne("WebGLState: Invalid blending: ",k);break}else switch(k){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case pu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mu:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gu:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",k);break}M=null,v=null,T=null,y=null,S.set(0,0,0),R=0,g=k,w=Nt}return}Mt=Mt||st,X=X||tt,ot=ot||wt,(st!==_||Mt!==b)&&(i.blendEquationSeparate(Ut[st],Ut[Mt]),_=st,b=Mt),(tt!==M||wt!==v||X!==T||ot!==y)&&(i.blendFuncSeparate(j[tt],j[wt],j[X],j[ot]),M=tt,v=wt,T=X,y=ot),(Et.equals(S)===!1||it!==R)&&(i.blendColor(Et.r,Et.g,Et.b,it),S.copy(Et),R=it),g=k,w=!1}function mt(k,st){k.side===Fe?Dt(i.CULL_FACE):gt(i.CULL_FACE);let tt=k.side===Ge;st&&(tt=!tt),At(tt),k.blending===no&&k.transparent===!1?ct(Qs):ct(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let wt=k.stencilWrite;a.setTest(wt),wt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Bt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?gt(i.SAMPLE_ALPHA_TO_COVERAGE):Dt(i.SAMPLE_ALPHA_TO_COVERAGE)}function At(k){A!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),A=k)}function _t(k){k!==fp?(gt(i.CULL_FACE),k!==L&&(k===du?i.cullFace(i.BACK):k===dp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Dt(i.CULL_FACE),L=k}function Gt(k){k!==F&&(U&&i.lineWidth(k),F=k)}function Bt(k,st,tt){k?(gt(i.POLYGON_OFFSET_FILL),(I!==st||B!==tt)&&(I=st,B=tt,o.getReversed()&&(st=-st,tt=-tt),i.polygonOffset(st,tt))):Dt(i.POLYGON_OFFSET_FILL)}function Zt(k){k?gt(i.SCISSOR_TEST):Dt(i.SCISSOR_TEST)}function Jt(k){k===void 0&&(k=i.TEXTURE0+P-1),O!==k&&(i.activeTexture(k),O=k)}function se(k,st,tt){tt===void 0&&(O===null?tt=i.TEXTURE0+P-1:tt=O);let wt=q[tt];wt===void 0&&(wt={type:void 0,texture:void 0},q[tt]=wt),(wt.type!==k||wt.texture!==st)&&(O!==tt&&(i.activeTexture(tt),O=tt),i.bindTexture(k,st||Pt[k]),wt.type=k,wt.texture=st)}function H(){let k=q[O];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function We(){try{i.compressedTexImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function ae(){try{i.texSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function St(){try{i.texSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function $t(){try{i.compressedTexSubImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function ee(){try{i.texStorage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function D(){try{i.texStorage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function E(){try{i.texImage2D(...arguments)}catch(k){ne("WebGLState:",k)}}function Y(){try{i.texImage3D(...arguments)}catch(k){ne("WebGLState:",k)}}function dt(k){return u[k]!==void 0?u[k]:i.getParameter(k)}function rt(k,st){u[k]!==st&&(i.pixelStorei(k,st),u[k]=st)}function yt(k){W.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),W.copy(k))}function Tt(k){lt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),lt.copy(k))}function et(k,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let wt=tt.get(k);wt===void 0&&(wt=i.getUniformBlockIndex(st,k.name),i.uniformBlockBinding(st,wt,wt),tt.set(k,wt))}function nt(k,st,tt){let Mt=l.get(st).get(k);c[Mt]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,tt),c[Mt]=tt)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},O=null,q={},f={},c={},d=new WeakMap,m=[],x=null,p=!1,g=null,_=null,M=null,v=null,b=null,T=null,y=null,S=new It(0,0,0),R=0,w=!1,A=null,L=null,F=null,I=null,B=null,W.set(0,0,i.canvas.width,i.canvas.height),lt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:gt,disable:Dt,bindFramebuffer:Wt,drawBuffers:Lt,useProgram:zt,setBlending:ct,setMaterial:mt,setFlipSided:At,setCullFace:_t,setLineWidth:Gt,setPolygonOffset:Bt,setScissorTest:Zt,activeTexture:Jt,bindTexture:se,unbindTexture:H,compressedTexImage2D:We,compressedTexImage3D:oe,texImage2D:E,texImage3D:Y,pixelStorei:rt,getParameter:dt,updateUBOMapping:et,uniformBlockBinding:nt,texStorage2D:ee,texStorage3D:D,texSubImage2D:ae,texSubImage3D:St,compressedTexSubImage2D:Ue,compressedTexSubImage3D:$t,scissor:yt,viewport:Tt,reset:vt}}function tv(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,x=new FinalizationRegistry(D=>m.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,E){return p?new OffscreenCanvas(D,E):Br("canvas")}function _(D,E,Y){let dt=1,rt=ee(D);if((rt.width>Y||rt.height>Y)&&(dt=Y/Math.max(rt.width,rt.height)),dt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let yt=Math.floor(dt*rt.width),Tt=Math.floor(dt*rt.height);f===void 0&&(f=g(yt,Tt));let et=E?g(yt,Tt):f;return et.width=yt,et.height=Tt,et.getContext("2d").drawImage(D,0,0,yt,Tt),Yt("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+yt+"x"+Tt+")."),et}else return"data"in D&&Yt("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),D;return D}function M(D){return D.generateMipmaps}function v(D){i.generateMipmap(D)}function b(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,E,Y,dt,rt,yt=!1){if(D!==null){if(i[D]!==void 0)return i[D];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Tt;dt&&(Tt=t.get("EXT_texture_norm16"),Tt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=E;if(E===i.RED&&(Y===i.FLOAT&&(et=i.R32F),Y===i.HALF_FLOAT&&(et=i.R16F),Y===i.UNSIGNED_BYTE&&(et=i.R8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.R16_EXT),Y===i.SHORT&&Tt&&(et=Tt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.R8UI),Y===i.UNSIGNED_SHORT&&(et=i.R16UI),Y===i.UNSIGNED_INT&&(et=i.R32UI),Y===i.BYTE&&(et=i.R8I),Y===i.SHORT&&(et=i.R16I),Y===i.INT&&(et=i.R32I)),E===i.RG&&(Y===i.FLOAT&&(et=i.RG32F),Y===i.HALF_FLOAT&&(et=i.RG16F),Y===i.UNSIGNED_BYTE&&(et=i.RG8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RG16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RG8UI),Y===i.UNSIGNED_SHORT&&(et=i.RG16UI),Y===i.UNSIGNED_INT&&(et=i.RG32UI),Y===i.BYTE&&(et=i.RG8I),Y===i.SHORT&&(et=i.RG16I),Y===i.INT&&(et=i.RG32I)),E===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGB16UI),Y===i.UNSIGNED_INT&&(et=i.RGB32UI),Y===i.BYTE&&(et=i.RGB8I),Y===i.SHORT&&(et=i.RGB16I),Y===i.INT&&(et=i.RGB32I)),E===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),Y===i.UNSIGNED_INT&&(et=i.RGBA32UI),Y===i.BYTE&&(et=i.RGBA8I),Y===i.SHORT&&(et=i.RGBA16I),Y===i.INT&&(et=i.RGBA32I)),E===i.RGB&&(Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RGB16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),E===i.RGBA){let nt=yt?Ho:ue.getTransfer(rt);Y===i.FLOAT&&(et=i.RGBA32F),Y===i.HALF_FLOAT&&(et=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(et=nt===be?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&Tt&&(et=Tt.RGBA16_EXT),Y===i.SHORT&&Tt&&(et=Tt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function y(D,E){let Y;return D?E===null||E===ci||E===ir?Y=i.DEPTH24_STENCIL8:E===Vn?Y=i.DEPTH32F_STENCIL8:E===ro&&(Y=i.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ci||E===ir?Y=i.DEPTH_COMPONENT24:E===Vn?Y=i.DEPTH_COMPONENT32F:E===ro&&(Y=i.DEPTH_COMPONENT16),Y}function S(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ze&&D.minFilter!==Ne?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function R(D){let E=new WeakRef(D);n.get(D).__ref=E,m.add(E),x.register(D,E,E)}function w(D){let E=n.get(D).__ref;E!==void 0&&(m.delete(E),x.unregister(E))}function A(D){F(D.target)}function L(D){I(D.target)}function F(D){D.removeEventListener("dispose",A),w(D),P(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function I(D){D.removeEventListener("dispose",L),w(D),G(D)}function B(){for(let D of m){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):F(E))}m.clear(),u.clear()}function P(D){let E=n.get(D);if(E.__webglInit===void 0)return;let Y=D.source,dt=d.get(Y);if(dt){let rt=dt[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&U(D),Object.keys(dt).length===0&&d.delete(Y)}n.remove(D)}function U(D){let E=n.get(D);i.deleteTexture(E.__webglTexture);let Y=D.source,dt=d.get(Y);delete dt[E.__cacheKey],o.memory.textures--}function G(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&F(Y),D.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let yt=0;yt<E.__webglFramebuffer[rt].length;yt++)i.deleteFramebuffer(E.__webglFramebuffer[rt][yt]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let dt=D.textures;for(let rt=0,yt=dt.length;rt<yt;rt++){let Tt=n.get(dt[rt]);Tt.__webglTexture&&(i.deleteTexture(Tt.__webglTexture),o.memory.textures--),n.remove(dt[rt])}n.remove(D)}let z=0;function O(){z=0}function q(){return z}function Q(D){z=D}function at(){let D=z;return D>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),z+=1,D}function W(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function lt(D,E){let Y=n.get(D);if(D.isVideoTexture&&Ue(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let dt=D.image;if(dt===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Y,D,E);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+E)}function pt(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){mt(Y,D,E);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+E)}function Pt(D,E){let Y=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){mt(Y,D,E);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+E)}function gt(D,E){let Y=n.get(D);if(D.version>0&&Y.__version!==D.version){At(Y,D,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+E)}let Dt={[Rn]:i.REPEAT,[qn]:i.CLAMP_TO_EDGE,[Fr]:i.MIRRORED_REPEAT},Wt={[Ze]:i.NEAREST,[ll]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[Ne]:i.LINEAR,[so]:i.LINEAR_MIPMAP_NEAREST,[Ln]:i.LINEAR_MIPMAP_LINEAR},Lt={[kp]:i.NEVER,[Uu]:i.ALWAYS,[Gp]:i.LESS,[Du]:i.LEQUAL,[Vp]:i.EQUAL,[Nu]:i.GEQUAL,[Hp]:i.GREATER,[Wp]:i.NOTEQUAL};function zt(D,E){if(E.type===Vn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Ne||E.magFilter===so||E.magFilter===nr||E.magFilter===Ln||E.minFilter===Ne||E.minFilter===so||E.minFilter===nr||E.minFilter===Ln)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Dt[E.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Dt[E.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Dt[E.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Wt[E.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Wt[E.minFilter]),E.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Lt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==nr&&E.minFilter!==Ln||E.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ut(D,E){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",A),R(E));let dt=E.source,rt=d.get(dt);rt===void 0&&(rt={},d.set(dt,rt));let yt=W(E);if(yt!==D.__cacheKey){rt[yt]===void 0&&(rt[yt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),rt[yt].usedTimes++;let Tt=rt[D.__cacheKey];Tt!==void 0&&(rt[D.__cacheKey].usedTimes--,Tt.usedTimes===0&&U(E)),D.__cacheKey=yt,D.__webglTexture=rt[yt].texture}return Y}function j(D,E,Y){return Math.floor(Math.floor(D/Y)/E)}function ct(D,E,Y,dt){let yt=D.updateRanges;if(yt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Y,dt,E.data);else{yt.sort((k,st)=>k.start-st.start);let Tt=0;for(let k=1;k<yt.length;k++){let st=yt[Tt],tt=yt[k],wt=st.start+st.count,Mt=j(tt.start,E.width,4),X=j(st.start,E.width,4);tt.start<=wt+1&&Mt===X&&j(tt.start+tt.count-1,E.width,4)===Mt?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++Tt,yt[Tt]=tt)}yt.length=Tt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),vt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let k=0,st=yt.length;k<st;k++){let tt=yt[k],wt=Math.floor(tt.start/4),Mt=Math.ceil(tt.count/4),X=wt%E.width,ot=Math.floor(wt/E.width),Et=Mt,it=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,X),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot),e.texSubImage2D(i.TEXTURE_2D,0,X,ot,Et,it,Y,dt,E.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,vt)}}function mt(D,E,Y){let dt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(dt=i.TEXTURE_3D);let rt=Ut(D,E),yt=E.source;e.bindTexture(dt,D.__webglTexture,i.TEXTURE0+Y);let Tt=n.get(yt);if(yt.version!==Tt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let it=ue.getPrimaries(ue.workingColorSpace),Nt=E.colorSpace===ns?null:ue.getPrimaries(E.colorSpace),Qt=E.colorSpace===ns||it===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let nt=_(E.image,!1,s.maxTextureSize);nt=$t(E,nt);let vt=r.convert(E.format,E.colorSpace),k=r.convert(E.type),st=T(E.internalFormat,vt,k,E.normalized,E.colorSpace,E.isVideoTexture);zt(dt,E);let tt,wt=E.mipmaps,Mt=E.isVideoTexture!==!0,X=Tt.__version===void 0||rt===!0,ot=yt.dataReady,Et=S(E,nt);if(E.isDepthTexture)st=y(E.format===es,E.type),X&&(Mt?e.texStorage2D(i.TEXTURE_2D,1,st,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,st,nt.width,nt.height,0,vt,k,null));else if(E.isDataTexture)if(wt.length>0){Mt&&X&&e.texStorage2D(i.TEXTURE_2D,Et,st,wt[0].width,wt[0].height);for(let it=0,Nt=wt.length;it<Nt;it++)tt=wt[it],Mt?ot&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,tt.width,tt.height,vt,k,tt.data):e.texImage2D(i.TEXTURE_2D,it,st,tt.width,tt.height,0,vt,k,tt.data);E.generateMipmaps=!1}else Mt?(X&&e.texStorage2D(i.TEXTURE_2D,Et,st,nt.width,nt.height),ot&&ct(E,nt,vt,k)):e.texImage2D(i.TEXTURE_2D,0,st,nt.width,nt.height,0,vt,k,nt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Mt&&X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,st,wt[0].width,wt[0].height,nt.depth);for(let it=0,Nt=wt.length;it<Nt;it++)if(tt=wt[it],E.format!==Jn)if(vt!==null)if(Mt){if(ot)if(E.layerUpdates.size>0){let Qt=qu(tt.width,tt.height,E.format,E.type);for(let ht of E.layerUpdates){let re=tt.data.subarray(ht*Qt/tt.data.BYTES_PER_ELEMENT,(ht+1)*Qt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,ht,tt.width,tt.height,1,vt,re)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,tt.width,tt.height,nt.depth,vt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,st,tt.width,tt.height,nt.depth,0,tt.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,tt.width,tt.height,nt.depth,vt,k,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,st,tt.width,tt.height,nt.depth,0,vt,k,tt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Mt&&X&&e.texStorage2D(i.TEXTURE_2D,Et,st,wt[0].width,wt[0].height);for(let it=0,Nt=wt.length;it<Nt;it++)tt=wt[it],E.format!==Jn?vt!==null?Mt?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,tt.width,tt.height,vt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,st,tt.width,tt.height,0,tt.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?ot&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,tt.width,tt.height,vt,k,tt.data):e.texImage2D(i.TEXTURE_2D,it,st,tt.width,tt.height,0,vt,k,tt.data)}else if(E.isDataArrayTexture)if(Mt){if(X&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,st,nt.width,nt.height,nt.depth),ot)if(E.layerUpdates.size>0){let it=qu(nt.width,nt.height,E.format,E.type);for(let Nt of E.layerUpdates){let Qt=nt.data.subarray(Nt*it/nt.data.BYTES_PER_ELEMENT,(Nt+1)*it/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Nt,nt.width,nt.height,1,vt,k,Qt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,vt,k,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,nt.width,nt.height,nt.depth,0,vt,k,nt.data);else if(E.isData3DTexture)Mt?(X&&e.texStorage3D(i.TEXTURE_3D,Et,st,nt.width,nt.height,nt.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,vt,k,nt.data)):e.texImage3D(i.TEXTURE_3D,0,st,nt.width,nt.height,nt.depth,0,vt,k,nt.data);else if(E.isFramebufferTexture){if(X)if(Mt)e.texStorage2D(i.TEXTURE_2D,Et,st,nt.width,nt.height);else{let it=nt.width,Nt=nt.height;for(let Qt=0;Qt<Et;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,st,it,Nt,0,vt,k,null),it>>=1,Nt>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let it=i.canvas;if(it.hasAttribute("layoutsubtree")||it.setAttribute("layoutsubtree","true"),nt.parentNode!==it){it.appendChild(nt),u.add(E),it.onpaint=Nt=>{let Qt=Nt.changedElements;for(let ht of u)Qt.includes(ht.image)&&(ht.needsUpdate=!0)},it.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,nt);else{let Qt=i.RGBA,ht=i.RGBA,re=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,ht,re,nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(Mt&&X){let it=ee(wt[0]);e.texStorage2D(i.TEXTURE_2D,Et,st,it.width,it.height)}for(let it=0,Nt=wt.length;it<Nt;it++)tt=wt[it],Mt?ot&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,vt,k,tt):e.texImage2D(i.TEXTURE_2D,it,st,vt,k,tt);E.generateMipmaps=!1}else if(Mt){if(X){let it=ee(nt);e.texStorage2D(i.TEXTURE_2D,Et,st,it.width,it.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,k,nt)}else e.texImage2D(i.TEXTURE_2D,0,st,vt,k,nt);M(E)&&E.mipmapsAutoUpdate===!0&&v(dt),Tt.__version=yt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function At(D,E,Y){if(E.image.length!==6)return;let dt=Ut(D,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+Y);let yt=n.get(rt);if(rt.version!==yt.__version||dt===!0){e.activeTexture(i.TEXTURE0+Y);let Tt=ue.getPrimaries(ue.workingColorSpace),et=E.colorSpace===ns?null:ue.getPrimaries(E.colorSpace),nt=E.colorSpace===ns||Tt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let vt=E.isCompressedTexture||E.image[0].isCompressedTexture,k=E.image[0]&&E.image[0].isDataTexture,st=[];for(let ht=0;ht<6;ht++)!vt&&!k?st[ht]=_(E.image[ht],!0,s.maxCubemapSize):st[ht]=k?E.image[ht].image:E.image[ht],st[ht]=$t(E,st[ht]);let tt=st[0],wt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),X=T(E.internalFormat,wt,Mt,E.normalized,E.colorSpace),ot=E.isVideoTexture!==!0,Et=yt.__version===void 0||dt===!0,it=rt.dataReady,Nt=S(E,tt);zt(i.TEXTURE_CUBE_MAP,E);let Qt;if(E.isDepthTexture){if(X=y(E.format===es,E.type),Et)if(ot)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,X,tt.width,tt.height);else for(let ht=0;ht<6;ht++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,X,tt.width,tt.height,0,wt,Mt,null)}else if(vt){ot&&Et&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,X,tt.width,tt.height);for(let ht=0;ht<6;ht++){Qt=st[ht].mipmaps;for(let re=0;re<Qt.length;re++){let Te=Qt[re];E.format!==Jn?wt!==null?ot?it&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re,0,0,Te.width,Te.height,wt,Te.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re,X,Te.width,Te.height,0,Te.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ot?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re,0,0,Te.width,Te.height,wt,Mt,Te.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re,X,Te.width,Te.height,0,wt,Mt,Te.data)}}}else{if(Qt=E.mipmaps,ot&&Et){Qt.length>0&&Nt++;let ht=ee(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Nt,X,ht.width,ht.height)}for(let ht=0;ht<6;ht++)if(k){ot?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,st[ht].width,st[ht].height,wt,Mt,st[ht].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,X,st[ht].width,st[ht].height,0,wt,Mt,st[ht].data);for(let re=0;re<Qt.length;re++){let Xe=Qt[re].image[ht].image;ot?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re+1,0,0,Xe.width,Xe.height,wt,Mt,Xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re+1,X,Xe.width,Xe.height,0,wt,Mt,Xe.data)}}else{ot?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,0,0,wt,Mt,st[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0,X,wt,Mt,st[ht]);for(let re=0;re<Qt.length;re++){let Te=Qt[re];ot?it&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re+1,0,0,wt,Mt,Te.image[ht]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,re+1,X,wt,Mt,Te.image[ht])}}}M(E)&&E.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),yt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function _t(D,E,Y,dt,rt,yt){let Tt=r.convert(Y.format,Y.colorSpace),et=r.convert(Y.type),nt=T(Y.internalFormat,Tt,et,Y.normalized,Y.colorSpace),vt=n.get(E),k=n.get(Y);if(k.__renderTarget=E,!vt.__hasExternalTextures){let st=Math.max(1,E.width>>yt),tt=Math.max(1,E.height>>yt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,yt,nt,st,tt,E.depth,0,Tt,et,null):e.texImage2D(rt,yt,nt,st,tt,0,Tt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,rt,k.__webglTexture,0,ae(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,rt,k.__webglTexture,yt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Gt(D,E,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,D),E.depthBuffer){let dt=E.depthTexture,rt=dt&&dt.isDepthTexture?dt.type:null,yt=y(E.stencilBuffer,rt),Tt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(E),yt,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(E),yt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,yt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Tt,i.RENDERBUFFER,D)}else{let dt=E.textures;for(let rt=0;rt<dt.length;rt++){let yt=dt[rt],Tt=r.convert(yt.format,yt.colorSpace),et=r.convert(yt.type),nt=T(yt.internalFormat,Tt,et,yt.normalized,yt.colorSpace);St(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae(E),nt,E.width,E.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae(E),nt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,nt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Bt(D,E,Y){let dt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let yt=dt?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||yt.width!==E.width||yt.height!==E.height)&&(yt.width=E.width,yt.height=E.height,E.depthTexture.needsUpdate=!0),dt?gt(E.depthTexture,0):lt(E.depthTexture,0);let Tt=rt.__webglTexture,et=ae(E),nt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,vt=E.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,Tt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,Tt,0);else if(E.depthTexture.format===es)St(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,vt,nt,Tt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,vt,nt,Tt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zt(D){let E=n.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let dt=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),dt){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,dt.removeEventListener("dispose",rt)};dt.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=dt}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(Y)for(let dt=0;dt<6;dt++)Bt(E.__webglFramebuffer[dt],D,dt);else D.texture.mipmaps.length>0?Bt(E.__webglFramebuffer[0],D,0):Bt(E.__webglFramebuffer,D,0);else if(Y){E.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[dt]),E.__webglDepthbuffer[dt]===void 0)E.__webglDepthbuffer[dt]=i.createRenderbuffer(),Gt(E.__webglDepthbuffer[dt],D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,yt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Gt(E.__webglDepthbuffer,D,!1);else{let rt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,yt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,yt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Jt(D,E,Y){let dt=n.get(D);E!==void 0&&_t(dt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Zt(D)}function se(D){let E=D.texture,Y=n.get(D),dt=n.get(E);D.addEventListener("dispose",L),R(D);let rt=D.textures,yt=D.isWebGLCubeRenderTarget===!0,Tt=rt.length>1;if(Tt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=E.version,o.memory.textures++),yt){Y.__webglFramebuffer=[];for(let et=0;et<6;et++)if(E.mipmaps.length>0){Y.__webglFramebuffer[et]=[];for(let nt=0;nt<E.mipmaps.length;nt++)Y.__webglFramebuffer[et][nt]=i.createFramebuffer()}else Y.__webglFramebuffer[et]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Y.__webglFramebuffer=[];for(let et=0;et<E.mipmaps.length;et++)Y.__webglFramebuffer[et]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(Tt)for(let et=0,nt=rt.length;et<nt;et++){let vt=n.get(rt[et]);vt.__webglTexture===void 0&&(vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&St(D)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let et=0;et<rt.length;et++){let nt=rt[et];Y.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[et]);let vt=r.convert(nt.format,nt.colorSpace),k=r.convert(nt.type),st=T(nt.internalFormat,vt,k,nt.normalized,nt.colorSpace,D.isXRRenderTarget===!0),tt=ae(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,st,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,Y.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Gt(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(yt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),zt(i.TEXTURE_CUBE_MAP,E);for(let et=0;et<6;et++)if(E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)_t(Y.__webglFramebuffer[et][nt],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else _t(Y.__webglFramebuffer[et],D,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);M(E)?v(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Tt){for(let et=0,nt=rt.length;et<nt;et++){let vt=rt[et],k=n.get(vt),st=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,k.__webglTexture),zt(st,vt),_t(Y.__webglFramebuffer,D,vt,i.COLOR_ATTACHMENT0+et,st,0),M(vt)&&v(st)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,dt.__webglTexture),zt(et,E),E.mipmaps.length>0)for(let nt=0;nt<E.mipmaps.length;nt++)_t(Y.__webglFramebuffer[nt],D,E,i.COLOR_ATTACHMENT0,et,nt);else _t(Y.__webglFramebuffer,D,E,i.COLOR_ATTACHMENT0,et,0);M(E)?v(et):E.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Zt(D)}function H(D){let E=D.textures;for(let Y=0,dt=E.length;Y<dt;Y++){let rt=E[Y];if(M(rt)&&rt.mipmapsAutoUpdate===!0){let yt=b(D),Tt=n.get(rt).__webglTexture;e.bindTexture(yt,Tt),v(yt),e.unbindTexture()}}}let We=[];function oe(D){if(D.samples>0){if(St(D)===!1){let E=D.textures,Y=D.width,dt=D.height,rt=i.COLOR_BUFFER_BIT,yt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Tt=n.get(D),et=E.length>1;if(et)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let k=n.get(E[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,Y,dt,0,0,Y,dt,rt,i.NEAREST),c===!0&&(We.length=0,We.push(i.COLOR_ATTACHMENT0+vt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&We.push(yt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);let k=n.get(E[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Tt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){let E=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ae(D){return Math.min(s.maxSamples,D.samples)}function St(D){let E=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ue(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function $t(D,E){let Y=D.colorSpace,dt=D.format,rt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==bn&&Y!==ns&&(ue.getTransfer(Y)===be?(dt!==Jn||rt!==Dn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Y)),E}function ee(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=at,this.resetTextureUnits=O,this.getTextureUnits=q,this.setTextureUnits=Q,this.setTexture2D=lt,this.setTexture2DArray=pt,this.setTexture3D=Pt,this.setTextureCube=gt,this.rebindTextures=Jt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=St,this.dispose=B}function ev(i,t){function e(n,s=ns){let r,o=ue.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Au)return i.BYTE;if(n===Eu)return i.SHORT;if(n===ro)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===Vn)return i.FLOAT;if(n===li)return i.HALF_FLOAT;if(n===Iu)return i.ALPHA;if(n===Pu)return i.RGB;if(n===Jn)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===dl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Ss)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Sa||n===Ta||n===wa||n===Aa)if(o===be)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===vl||n===bl||n===Sl||n===Tl||n===wl||n===Ea||n===Al)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===vl||n===bl)return o===be?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Tl)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ea)return r.COMPRESSED_RG11_EAC;if(n===Al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===El||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Nl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===El)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return o===be?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Vl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return o===be?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===Xl||n===Ra||n===ql)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ir?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var nv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,ef=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new wi({vertexShader:nv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new In(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},nf=class extends si{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=typeof XRWebGLBinding<"u",p=new ef,g={},_=e.getContextAttributes(),M=null,v=null,b=[],T=[],y=new ut,S=null,R=null,w=new Qe;w.viewport=new we;let A=new Qe;A.viewport=new we;let L=[w,A],F=new rl,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let lt=b[W];return lt===void 0&&(lt=new Vr,b[W]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(W){let lt=b[W];return lt===void 0&&(lt=new Vr,b[W]=lt),lt.getGripSpace()},this.getHand=function(W){let lt=b[W];return lt===void 0&&(lt=new Vr,b[W]=lt),lt.getHandSpace()};function P(W){let lt=T.indexOf(W.inputSource);if(lt===-1)return;let pt=b[lt];pt!==void 0&&(pt.update(W.inputSource,W.frame,l||o),pt.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",G);for(let W=0;W<b.length;W++){let lt=T[W];lt!==null&&(T[W]=null,b[W].disconnect(lt))}I=null,B=null,p.reset();for(let W in g)delete g[W];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,v=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(y.width,y.height,!1),R!==null){let W=R.camera;W.fov=R.fov,W.zoom=R.zoom,W.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",U),s.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,Pt=null,gt=null;_.depth&&(gt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?es:Hi,Pt=_.stencil?ir:ci);let Dt={colorFormat:e.RGBA8,depthFormat:gt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new zn(f.textureWidth,f.textureHeight,{format:Jn,type:Dn,depthTexture:new qi(f.textureWidth,f.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new zn(d.framebufferWidth,d.framebufferHeight,{format:Jn,type:Dn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),at.setContext(s),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function G(W){for(let lt=0;lt<W.removed.length;lt++){let pt=W.removed[lt],Pt=T.indexOf(pt);Pt>=0&&(T[Pt]=null,b[Pt].disconnect(pt))}for(let lt=0;lt<W.added.length;lt++){let pt=W.added[lt],Pt=T.indexOf(pt);if(Pt===-1){for(let Dt=0;Dt<b.length;Dt++)if(Dt>=T.length){T.push(pt),Pt=Dt;break}else if(T[Dt]===null){T[Dt]=pt,Pt=Dt;break}if(Pt===-1)break}let gt=b[Pt];gt&&gt.connect(pt)}}function z(W,lt){lt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(lt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let lt=W.near,pt=W.far;p.texture!==null&&(p.depthNear>0&&(lt=p.depthNear),p.depthFar>0&&(pt=p.depthFar)),F.near=A.near=w.near=lt,F.far=A.far=w.far=pt,(I!==F.near||B!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),I=F.near,B=F.far),F.layers.mask=W.layers.mask|6,w.layers.mask=F.layers.mask&-5,A.layers.mask=F.layers.mask&-3;let Pt=W.parent,gt=F.cameras;z(F,Pt);for(let Dt=0;Dt<gt.length;Dt++)z(gt[Dt],Pt);F.projectionMatrix.copy(w.projectionMatrix),F.projectionMatrixInverse.copy(w.projectionMatrixInverse),R===null&&W.isPerspectiveCamera&&(R={camera:W,fov:W.fov,zoom:W.zoom}),O(W,F,Pt)};function O(W,lt,pt){pt===null?W.matrix.copy(lt.matrixWorld):(W.matrix.copy(pt.matrixWorld),W.matrix.invert(),W.matrix.multiply(lt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(lt.projectionMatrix),W.projectionMatrixInverse.copy(lt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Xs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=W)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(W){return g[W]};let q=null;function Q(W,lt){if(h=lt.getViewerPose(l||o),m=lt,h!==null){let pt=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let Pt=!1;pt.length!==F.cameras.length&&(F.cameras.length=0,Pt=!0);for(let Lt=0;Lt<pt.length;Lt++){let zt=pt[Lt],Ut=null;if(d!==null)Ut=d.getViewport(zt);else{let ct=u.getViewSubImage(f,zt);Ut=ct.viewport,Lt===0&&(t.setRenderTargetTextures(v,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(v))}let j=L[Lt];j===void 0&&(j=new Qe,j.layers.enable(Lt),j.viewport=new we,L[Lt]=j),j.matrix.fromArray(zt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(zt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),Lt===0&&(F.matrix.copy(j.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Pt===!0&&F.cameras.push(j)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Lt=u.getDepthInformation(pt[0]);Lt&&Lt.isValid&&Lt.texture&&p.init(Lt,s.renderState)}if(gt&&gt.includes("camera-access")&&x){t.state.unbindTexture(),u=n.getBinding();for(let Lt=0;Lt<pt.length;Lt++){let zt=pt[Lt].camera;if(zt){let Ut=g[zt];Ut||(Ut=new na,g[zt]=Ut);let j=u.getCameraImage(zt);Ut.sourceTexture=j}}}}for(let pt=0;pt<b.length;pt++){let Pt=T[pt],gt=b[pt];Pt!==null&&gt!==void 0&&gt.update(Pt,lt,l||o)}q&&q(W,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),m=null}let at=new Tm;at.setAnimationLoop(Q),this.setAnimationLoop=function(W){q=W},this.dispose=function(){}}},sv=new Kt,Nm=new te;Nm.set(-1,0,0,0,1,0,0,0,1);function rv(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Hu(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,v)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),x(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,_,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ge&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ge&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,v=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ge&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function x(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ov(i,t,e,n){let s={},r={};function o(_,M){let v=M.program;n.uniformBlockBinding(_,v,s[_.id])}function a(_,M){let v=s[_.id];v===void 0&&(m(_),v=c(_),s[_.id]=v,_.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(_,b);let T=t.render.frame;r[_.id]!==T&&(l(_),r[_.id]=T)}function c(_){let M=i.createBuffer(),v=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function l(_){let M=s[_.id],v=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let T=0,y=v.length;T<y;T++){let S=v[T];if(Array.isArray(S))for(let R=0,w=S.length;R<w;R++)h(S[R],T,R,b);else h(S,T,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,M,v,b){if(f(_,M,v,b)===!0){let T=_.__offset,y=_.value;if(Array.isArray(y)){let S=0;for(let R=0;R<y.length;R++){let w=y[R],A=x(w,!0);u(w,_.__data,S),S+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function u(_,M,v){typeof _=="number"||typeof _=="boolean"?M[v]=_:_.isMatrix3?(M[v]=_.elements[0],M[v+1]=_.elements[1],M[v+2]=_.elements[2],M[v+3]=0,M[v+4]=_.elements[3],M[v+5]=_.elements[4],M[v+6]=_.elements[5],M[v+7]=0,M[v+8]=_.elements[6],M[v+9]=_.elements[7],M[v+10]=_.elements[8],M[v+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-v),v):_.toArray(M,v)}function f(_,M,v,b){let T=_.value,y=M+"_"+v;if(Array.isArray(T)){b[y]===void 0&&(b[y]=[]);let S=b[y],R=!1;for(let w=0;w<T.length;w++)d(T[w],S,w)===!0&&(R=!0);return R}return d(T,b,y)}function d(_,M,v){if(M[v]===void 0)return typeof _=="number"||typeof _=="boolean"?M[v]=_:ArrayBuffer.isView(_)?M[v]=_.slice():M[v]=_.clone(),!0;{let b=M[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let M=_.uniforms,v=0,b=16;for(let y=0,S=M.length;y<S;y++){let R=Array.isArray(M[y])?M[y]:[M[y]];for(let w=0,A=R.length;w<A;w++){let L=R[w],F=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(M[y])||Array.isArray(L.value),B=v;for(let U=0,G=F.length;U<G;U++){let z=F[U],O=x(z,I),q=v%b,Q=q%O.boundary,at=q+Q;v+=Q,at!==0&&b-at<O.storage&&(v+=b-at),U===0&&(B=v),v+=O.storage}let P=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new P((v-B)/Float32Array.BYTES_PER_ELEMENT),L.__offset=B}}let T=v%b;return T>0&&(v+=b-T),_.__size=v,_.__cache={},this}function x(_,M){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:a,dispose:g}}var av=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function cv(){return Ci===null&&(Ci=new Zn(av,16,16,Ss,li),Ci.name="DFG_LUT",Ci.minFilter=Ne,Ci.magFilter=Ne,Ci.wrapS=qn,Ci.wrapT=qn,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var ws=class{constructor(t={}){let{canvas:e=Xp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Dn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let x=d,p=new Set([gl,ml,pl]),g=new Set([Dn,ci,ro,ir,ul,fl]),_=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,T=null,y=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ri,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,L=null,F=null,I=null,B=null;this._outputColorSpace=Pe;let P=0,U=0,G=null,z=-1,O=null,q=new we,Q=new we,at=null,W=new It(0),lt=0,pt=e.width,Pt=e.height,gt=1,Dt=null,Wt=null,Lt=new we(0,0,pt,Pt),zt=new we(0,0,pt,Pt),Ut=!1,j=new Cn,ct=new kc,mt=!1,At=!1,_t=new Kt,Gt=new N,Bt=new we,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Jt=!1;function se(){return G===null?gt:1}let H=n;function We(C,V){return e.getContext(C,V)}let oe,ae,St,Ue,$t,ee,D,E,Y,dt,rt,yt,Tt,et,nt,vt,k,st,tt,wt,Mt,X,ot;try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Nt,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",ht,!1),H===null){let V="webgl2";if(H=We(V,C),H===null)throw We(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Et()}catch(C){throw e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),ne("WebGLRenderer: "+C.message),C}function Et(){oe=new yy(H),oe.init(),Mt=new ev(H,oe),ae=new cy(H,oe,t,Mt),St=new QM(H,oe),ae.reversedDepthBuffer&&f&&St.buffers.depth.setReversed(!0),F=H.createFramebuffer(),I=H.createFramebuffer(),B=H.createFramebuffer(),Ue=new by(H),$t=new zM,ee=new tv(H,oe,St,$t,ae,Mt,Ue),D=new _y(w),E=new T1(H),X=new oy(H,E),Y=new My(H,E,Ue,X),dt=new Ty(H,Y,E,X,Ue),st=new Sy(H,ae,ee),nt=new ly($t),rt=new BM(w,D,oe,ae,X,nt),yt=new rv(w,$t),Tt=new GM,et=new YM(oe),k=new ry(w,D,St,dt,m,c),vt=new $M(w,dt,ae),ot=new ov(H,Ue,ae,St),tt=new ay(H,oe,Ue),wt=new vy(H,oe,Ue),Ue.programs=rt.programs,w.capabilities=ae,w.extensions=oe,w.properties=$t,w.renderLists=Tt,w.shadowMap=vt,w.state=St,w.info=Ue}x!==Dn&&(R=new Ay(x,e.width,e.height,a,s,r));let it=new nf(w,H);this.xr=it,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let C=oe.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=oe.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return gt},this.setPixelRatio=function(C){C!==void 0&&(gt=C,this.setSize(pt,Pt,!1))},this.getSize=function(C){return C.set(pt,Pt)},this.setSize=function(C,V,$=!0){if(it.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=C,Pt=V,e.width=Math.floor(C*gt),e.height=Math.floor(V*gt),$===!0&&(e.style.width=C+"px",e.style.height=V+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(pt*gt,Pt*gt).floor()},this.setDrawingBufferSize=function(C,V,$){pt=C,Pt=V,gt=$,e.width=Math.floor(C*$),e.height=Math.floor(V*$),this.setViewport(0,0,C,V)},this.setEffects=function(C){if(x===Dn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let V=0;V<C.length;V++)if(C[V].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(Lt)},this.setViewport=function(C,V,$,Z){C.isVector4?Lt.set(C.x,C.y,C.z,C.w):Lt.set(C,V,$,Z),St.viewport(q.copy(Lt).multiplyScalar(se()).round())},this.getScissor=function(C){return C.copy(zt)},this.setScissor=function(C,V,$,Z){C.isVector4?zt.set(C.x,C.y,C.z,C.w):zt.set(C,V,$,Z),St.scissor(Q.copy(zt).multiplyScalar(se()).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(C){St.setScissorTest(Ut=C)},this.setOpaqueSort=function(C){Dt=C},this.setTransparentSort=function(C){Wt=C},this.getClearColor=function(C){return C.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(C=!0,V=!0,$=!0){let Z=0;if(C){let K=!1;if(G!==null){let Ct=G.texture.format;K=p.has(Ct)}if(K){let Ct=G.texture.type,kt=g.has(Ct),Rt=k.getClearColor(),Ot=k.getClearAlpha(),qt=Rt.r,ie=Rt.g,me=Rt.b;kt?(_[0]=qt,_[1]=ie,_[2]=me,_[3]=Ot,H.clearBufferuiv(H.COLOR,0,_)):(M[0]=qt,M[1]=ie,M[2]=me,M[3]=Ot,H.clearBufferiv(H.COLOR,0,M))}else Z|=H.COLOR_BUFFER_BIT}V&&(Z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){e.removeEventListener("webglcontextlost",Nt,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),k.dispose(),Tt.dispose(),et.dispose(),ee.dispose(),$t.dispose(),D.dispose(),dt.dispose(),Y.dispose(),X.dispose(),ot.dispose(),rt.dispose(),it.dispose(),it.removeEventListener("sessionstart",Eo),it.removeEventListener("sessionend",Ns),yi.stop()};function Nt(C){C.preventDefault(),Wo("WebGLRenderer: Context Lost."),A=!0}function Qt(){Wo("WebGLRenderer: Context Restored."),A=!1;let C=Ue.autoReset,V=vt.enabled,$=vt.autoUpdate,Z=vt.needsUpdate,K=vt.type;Et(),Ue.autoReset=C,vt.enabled=V,vt.autoUpdate=$,vt.needsUpdate=Z,vt.type=K}function ht(C){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function re(C){let V=C.target;V.removeEventListener("dispose",re),Te(V)}function Te(C){Xe(C),$t.remove(C)}function Xe(C){let V=$t.get(C).programs;V!==void 0&&(V.forEach(function($){rt.releaseProgram($)}),C.isShaderMaterial&&rt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,$,Z,K,Ct){V===null&&(V=Zt);let kt=K.isMesh&&K.matrixWorld.determinantAffine()<0,Rt=k0(C,V,$,Z,K);St.setMaterial(Z,kt);let Ot=$.index,qt=1;if(Z.wireframe===!0){if(Ot=Y.getWireframeAttribute($),Ot===void 0)return;qt=2}let ie=$.drawRange,me=$.attributes.position,Vt=ie.start*qt,ge=(ie.start+ie.count)*qt;Ct!==null&&(Vt=Math.max(Vt,Ct.start*qt),ge=Math.min(ge,(Ct.start+Ct.count)*qt)),Ot!==null?(Vt=Math.max(Vt,0),ge=Math.min(ge,Ot.count)):me!=null&&(Vt=Math.max(Vt,0),ge=Math.min(ge,me.count));let Je=ge-Vt;if(Je<0||Je===1/0)return;X.setup(K,Z,Rt,$,Ot);let Ie,Ee=tt;if(Ot!==null&&(Ie=E.get(Ot),Ee=wt,Ee.setIndex(Ie)),K.isMesh)Z.wireframe===!0?(St.setLineWidth(Z.wireframeLinewidth*se()),Ee.setMode(H.LINES)):Ee.setMode(H.TRIANGLES);else if(K.isLine){let un=Z.linewidth;un===void 0&&(un=1),St.setLineWidth(un*se()),K.isLineSegments?Ee.setMode(H.LINES):K.isLineLoop?Ee.setMode(H.LINE_LOOP):Ee.setMode(H.LINE_STRIP)}else K.isPoints?Ee.setMode(H.POINTS):K.isSprite&&Ee.setMode(H.TRIANGLES);if(K.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Ee.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let un=K._multiDrawStarts,Ht=K._multiDrawCounts,Mn=K._multiDrawCount,Me=Ot?E.get(Ot).bytesPerElement:1,Us=$t.get(Z).currentProgram.getUniforms();for(let fn=0;fn<Mn;fn++)Us.setValue(H,"_gl_DrawID",fn),Ee.render(un[fn]/Me,Ht[fn])}else if(K.isInstancedMesh)Ee.renderInstances(Vt,Je,K.count);else if($.isInstancedBufferGeometry){let un=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ht=Math.min($.instanceCount,un);Ee.renderInstances(Vt,Je,Ht)}else Ee.render(Vt,Je)};function Un(C,V,$,Z){L!==null&&C.isNodeMaterial&&L.setObject(Z,C),mt===!0&&nt.setState(C,$,!1),C.transparent===!0&&C.side===Fe&&C.forceSinglePass===!1?(C.side=Ge,C.needsUpdate=!0,Ro(C,V,Z),C.side=jn,C.needsUpdate=!0,Ro(C,V,Z),C.side=Fe):Ro(C,V,Z)}this.compile=function(C,V,$=null){$===null&&($=C),L!==null&&L.renderStart(C,V,$),T=et.get($),T.init(V),S.push(T),$.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),C!==$&&C.traverseVisible(function(K){K.isLight&&K.layers.test(V.layers)&&(T.pushLight(K),K.castShadow&&T.pushShadow(K))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),At=this.localClippingEnabled,mt=nt.init(this.clippingPlanes,At),mt===!0&&nt.setGlobalState(this.clippingPlanes,V),L!==null&&vt.render(T.state.shadowsArray,$,V);let Z=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let Ct=K.material;if(Ct)if(Array.isArray(Ct))for(let kt=0;kt<Ct.length;kt++){let Rt=Ct[kt];Un(Rt,$,V,K),Z.add(Rt)}else Un(Ct,$,V,K),Z.add(Ct)}),T=S.pop(),L!==null&&L.renderEnd(),Z},this.compileAsync=function(C,V,$=null){let Z=this.compile(C,V,$);return new Promise(K=>{function Ct(){if(Z.forEach(function(kt){let Ot=$t.get(kt).currentProgram;(Ot===void 0||Ot.isReady())&&Z.delete(kt)}),Z.size===0){K(C);return}setTimeout(Ct,10)}oe.get("KHR_parallel_shader_compile")!==null?Ct():setTimeout(Ct,10)})};let Qn=null;function Ao(C){Qn&&Qn(C)}function Eo(){yi.stop()}function Ns(){yi.start()}let yi=new Tm;yi.setAnimationLoop(Ao),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(C){Qn=C,it.setAnimationLoop(C),C===null?yi.stop():yi.start()},it.addEventListener("sessionstart",Eo),it.addEventListener("sessionend",Ns),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;L!==null&&L.renderStart(C,V);let $=it.enabled===!0&&it.isPresenting===!0,Z=R!==null&&(G===null||$)&&R.begin(w,G);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(V),V=it.getCamera()),C.isScene===!0&&C.onBeforeRender(w,C,V,G),T=et.get(C,S.length),T.init(V),T.state.textureUnits=ee.getTextureUnits(),S.push(T),_t.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?ct.setFromArrayCamera(V):j.setFromProjectionMatrix(_t,Yn,V.reversedDepth),At=this.localClippingEnabled,mt=nt.init(this.clippingPlanes,At),b=Tt.get(C,y.length),b.init(),y.push(b),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&hs(kt,V,-1/0,w.sortObjects)}hs(C,V,0,w.sortObjects),b.finish(),L!==null&&L.updateLights(T.state.lightsArray),w.sortObjects===!0&&b.sort(Dt,Wt),Jt=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Jt&&k.addToRenderList(b,C),this.info.autoReset===!0&&this.info.reset(),mt===!0&&nt.beginShadows();let K=T.state.shadowsArray;if(vt.render(K,C,V),mt===!0&&nt.endShadows(),(Z&&R.hasRenderPass())===!1){let kt=b.opaque,Rt=b.transmissive;if(T.setupLights(),V.isArrayCamera){let Ot=V.cameras;if(Rt.length>0)for(let qt=0,ie=Ot.length;qt<ie;qt++){let me=Ot[qt];_r(kt,Rt,C,me)}Jt&&k.render(C);for(let qt=0,ie=Ot.length;qt<ie;qt++){let me=Ot[qt];xr(b,C,me,me.viewport)}}else Rt.length>0&&_r(kt,Rt,C,V),Jt&&k.render(C),xr(b,C,V)}G!==null&&U===0&&(ee.updateMultisampleRenderTarget(G),ee.updateRenderTargetMipmap(G)),Z&&R.end(w),C.isScene===!0&&C.onAfterRender(w,C,V),X.resetDefaultState(),z=-1,O=null,S.pop(),S.length>0?(T=S[S.length-1],ee.setTextureUnits(T.state.textureUnits),mt===!0&&nt.setGlobalState(w.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?b=y[y.length-1]:b=null,L!==null&&L.renderEnd()};function hs(C,V,$,Z){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)$=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){let kt=V.isArrayCamera?ct:j;if(!C.frustumCulled||C.intersectsFrustum(kt)){Z&&Bt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(_t);let Rt=dt.update(C),Ot=C.material;Ot.visible&&b.push(C,Rt,Ot,$,Bt.z,null,V)}}else if(C.isMesh||C.isLine||C.isPoints){let kt=V.isArrayCamera?ct:j;if(!C.frustumCulled||C.intersectsFrustum(kt)){let Rt=dt.update(C),Ot=C.material;if(Z&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Bt.copy(C.boundingSphere.center)):(Rt.boundingSphere===null&&Rt.computeBoundingSphere(),Bt.copy(Rt.boundingSphere.center)),Bt.applyMatrix4(C.matrixWorld).applyMatrix4(_t)),Array.isArray(Ot)){let qt=Rt.groups;for(let ie=0,me=qt.length;ie<me;ie++){let Vt=qt[ie],ge=Ot[Vt.materialIndex];ge&&ge.visible&&b.push(C,Rt,ge,$,Bt.z,Vt,V)}}else Ot.visible&&b.push(C,Rt,Ot,$,Bt.z,null,V)}}}let Ct=C.children;for(let kt=0,Rt=Ct.length;kt<Rt;kt++)hs(Ct[kt],V,$,Z)}function xr(C,V,$,Z){let{opaque:K,transmissive:Ct,transparent:kt}=C;T.setupLightsView($),mt===!0&&nt.setGlobalState(w.clippingPlanes,$),Z&&St.viewport(q.copy(Z)),K.length>0&&yr(K,V,$),Ct.length>0&&yr(Ct,V,$),kt.length>0&&yr(kt,V,$),St.buffers.depth.setTest(!0),St.buffers.depth.setMask(!0),St.buffers.color.setMask(!0),St.setPolygonOffset(!1)}function _r(C,V,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Z.id]===void 0){let Vt=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Z.id]=new zn(1,1,{generateMipmaps:!0,type:Vt?li:Dn,minFilter:Ln,samples:Math.max(4,ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let Ct=T.state.transmissionRenderTarget[Z.id],kt=Z.viewport||q;Ct.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let Rt=w.getRenderTarget(),Ot=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(Ct),w.getClearColor(W),lt=w.getClearAlpha(),lt<1&&w.setClearColor(16777215,.5),w.clear(),Jt&&k.render($);let ie=w.toneMapping;w.toneMapping=Ri;let me=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),T.setupLightsView(Z),mt===!0&&nt.setGlobalState(w.clippingPlanes,Z),yr(C,$,Z),ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct),oe.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let ge=0,Je=V.length;ge<Je;ge++){let Ie=V[ge],{object:Ee,geometry:un,material:Ht,group:Mn}=Ie;if(Ht.side===Fe&&Ee.layers.test(Z.layers)){let Me=Ht.side;Ht.side=Ge,Ht.needsUpdate=!0,Qa(Ee,$,Z,un,Ht,Mn),Ht.side=Me,Ht.needsUpdate=!0,Vt=!0}}Vt===!0&&(ee.updateMultisampleRenderTarget(Ct),ee.updateRenderTargetMipmap(Ct))}w.setRenderTarget(Rt,Ot,qt),w.setClearColor(W,lt),me!==void 0&&(Z.viewport=me),w.toneMapping=ie}function yr(C,V,$){let Z=V.isScene===!0?V.overrideMaterial:null;for(let K=0,Ct=C.length;K<Ct;K++){let kt=C[K],{object:Rt,geometry:Ot,group:qt}=kt,ie=kt.material;ie.allowOverride===!0&&Z!==null&&(ie=Z),Rt.layers.test($.layers)&&Qa(Rt,V,$,Ot,ie,qt)}}function Qa(C,V,$,Z,K,Ct){L!==null&&K.isNodeMaterial&&L.setObject(C,K),C.onBeforeRender(w,V,$,Z,K,Ct),C.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(w,V,$,Z,C,Ct),K.transparent===!0&&K.side===Fe&&K.forceSinglePass===!1?(K.side=Ge,K.needsUpdate=!0,w.renderBufferDirect($,V,Z,K,C,Ct),K.side=jn,K.needsUpdate=!0,w.renderBufferDirect($,V,Z,K,C,Ct),K.side=Fe):w.renderBufferDirect($,V,Z,K,C,Ct),C.onAfterRender(w,V,$,Z,K,Ct)}function dd(C){let V=0;for(let $ of C)$.texture!==null&&V++;return V}function Ro(C,V,$){V.isScene!==!0&&(V=Zt);let Z=$t.get(C),K=T.state.lights,Ct=T.state.shadowsArray,kt=K.state.version,Rt=rt.getParameters(C,K.state,Ct,V,$,T.state.lightProbeGridArray),Ot=rt.getProgramCacheKey(Rt),qt=Z.programs;Z.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;let ie=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;Z.envMap=D.get(C.envMap||Z.environment,ie),Z.envMapRotation=Z.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,qt===void 0&&(C.addEventListener("dispose",re),qt=new Map,Z.programs=qt,Z.programVariants=new Map);let me=qt.get(Ot);if(me!==void 0){if(Z.currentProgram===me&&Z.lightsStateVersion===kt)return md(C,Rt),me}else Rt.uniforms=rt.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,$,Rt),C.onBeforeCompile(Rt,w),me=rt.acquireProgram(Rt,Ot),qt.set(Ot,me),Z.uniforms=Rt.uniforms;let Vt=Z.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Vt.clippingPlanes=nt.uniform),md(C,Rt),Z.needsLights=V0(C),Z.lightsStateVersion=kt,Z.needsLights&&(Vt.ambientLightColor.value=K.state.ambient,Vt.lightProbe.value=K.state.probe,Vt.sunLights.value=K.state.sun,Vt.sunLightShadows.value=K.state.sunShadow,Vt.directionalLights.value=K.state.directional,Vt.directionalLightShadows.value=K.state.directionalShadow,Vt.spotLights.value=K.state.spot,Vt.spotLightShadows.value=K.state.spotShadow,Vt.rectAreaLights.value=K.state.rectArea,Vt.ltc_1.value=K.state.rectAreaLTC1,Vt.ltc_2.value=K.state.rectAreaLTC2,Vt.pointLights.value=K.state.point,Vt.pointLightShadows.value=K.state.pointShadow,Vt.hemisphereLights.value=K.state.hemi,Vt.sunShadowMatrix.value=K.state.sunShadowMatrix,Vt.sunShadowCascade.value=K.state.sunShadowCascade,Vt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Vt.spotLightMatrix.value=K.state.spotLightMatrix,Vt.spotLightMap.value=K.state.spotLightMap,Vt.pointShadowMatrix.value=K.state.pointShadowMatrix),Z.numLightProbeGrids=dd(T.state.lightProbeGridArray),Z.currentProgram=me,Z.uniformsList=null,me}function z0(C,V,$,Z,K){let Ct=$t.get(C),kt=Ct.currentProgram.id+","+Z+","+K,Rt=Ct.programVariants.get(kt);return Rt===void 0?(Rt=Ro(C,V,$),Ct.programVariants.set(kt,Rt)):(Ct.currentProgram=Rt,Ct.uniformsList=null,Ct.outputColorSpace=Z,Ct.toneMapping=K),Rt}function pd(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=ao.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function md(C,V){let $=$t.get(C);$.outputColorSpace=V.outputColorSpace,$.batching=V.batching,$.batchingColor=V.batchingColor,$.instancing=V.instancing,$.instancingColor=V.instancingColor,$.instancingMorph=V.instancingMorph,$.skinning=V.skinning,$.morphTargets=V.morphTargets,$.morphNormals=V.morphNormals,$.morphColors=V.morphColors,$.morphTargetsCount=V.morphTargetsCount,$.numClippingPlanes=V.numClippingPlanes,$.numIntersection=V.numClipIntersection,$.vertexAlphas=V.vertexAlphas,$.vertexTangents=V.vertexTangents,$.toneMapping=V.toneMapping}function k0(C,V,$,Z,K){V.isScene!==!0&&(V=Zt),ee.resetTextureUnits();let Ct=V.fog,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,Rt=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ue.workingColorSpace,Ot=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,qt=D.get(Z.envMap||kt,Ot),ie=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,me=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Vt=!!$.morphAttributes.position,ge=!!$.morphAttributes.normal,Je=!!$.morphAttributes.color,Ie=Ri;Z.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Ee=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,un=Ee!==void 0?Ee.length:0,Ht=$t.get(Z),Mn=T.state.lights;if(mt===!0&&(At===!0||C!==O)){let Be=C===O&&Z.id===z;nt.setState(Z,C,Be)}let Me=!1,Us=!1;Z.version===Ht.__version?Ht.needsLights&&Ht.lightsStateVersion!==Mn.state.version||K.isBatchedMesh&&Ht.batching===!1||!K.isBatchedMesh&&Ht.batching===!0||K.isBatchedMesh&&Ht.batchingColor===!0&&K._colorsTexture===null||K.isBatchedMesh&&Ht.batchingColor===!1&&K._colorsTexture!==null||K.isInstancedMesh&&Ht.instancing===!1||!K.isInstancedMesh&&Ht.instancing===!0||K.isSkinnedMesh&&Ht.skinning===!1||!K.isSkinnedMesh&&Ht.skinning===!0||K.isInstancedMesh&&Ht.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Ht.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Ht.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Ht.instancingMorph===!1&&K.morphTexture!==null||Ht.envMap!==qt||Z.fog===!0&&Ht.fog!==Ct||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==nt.numPlanes||Ht.numIntersection!==nt.numIntersection)||Ht.vertexAlphas!==ie||Ht.vertexTangents!==me||Ht.morphTargets!==Vt||Ht.morphNormals!==ge||Ht.morphColors!==Je||Ht.morphTargetsCount!==un||Ht.numLightProbeGrids!==dd(T.state.lightProbeGridArray)?Me=!0:(Ht.outputColorSpace!==Rt||Ht.toneMapping!==Ie)&&(Us=!0):(Me=!0,Ht.__version=Z.version);let fn=Ht.currentProgram;(Me===!0||Us===!0)&&(fn=Us===!0?z0(Z,V,K,Rt,Ie):Ro(Z,V,K),L&&Z.isNodeMaterial&&L.onUpdateProgram(Z,fn,Ht));let tc=!1,us=!1,Fs=!1,ye=fn.getUniforms(),an=Ht.uniforms;if(St.useProgram(fn.program)&&(tc=!0,us=!0,Fs=!0),Z.id!==z&&(z=Z.id,us=!0),tc||O!==C){St.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ye.setValue(H,"projectionMatrix",C.projectionMatrix),ye.setValue(H,"viewMatrix",C.matrixWorldInverse);let sn=ye.map.cameraPosition;sn!==void 0&&sn.setValue(H,Gt.setFromMatrixPosition(C.matrixWorld)),ae.logarithmicDepthBuffer&&ye.setValue(H,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&ye.setValue(H,"isOrthographic",C.isOrthographicCamera===!0),O!==C&&(O=C,us=!0,Fs=!0)}if(Ht.needsLights&&(Mn.state.sunShadowMap.length>0&&ye.setValue(H,"sunShadowMap",Mn.state.sunShadowMap,ee),Mn.state.directionalShadowMap.length>0&&ye.setValue(H,"directionalShadowMap",Mn.state.directionalShadowMap,ee),Mn.state.spotShadowMap.length>0&&ye.setValue(H,"spotShadowMap",Mn.state.spotShadowMap,ee),Mn.state.pointShadowMap.length>0&&ye.setValue(H,"pointShadowMap",Mn.state.pointShadowMap,ee)),K.isSkinnedMesh){ye.setOptional(H,K,"bindMatrix"),ye.setOptional(H,K,"bindMatrixInverse");let Be=K.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ye.setValue(H,"boneTexture",Be.boneTexture,ee))}K.isBatchedMesh&&(ye.setOptional(H,K,"batchingTexture"),ye.setValue(H,"batchingTexture",K._matricesTexture,ee),ye.setOptional(H,K,"batchingIdTexture"),ye.setValue(H,"batchingIdTexture",K._indirectTexture,ee),ye.setOptional(H,K,"batchingColorTexture"),K._colorsTexture!==null&&ye.setValue(H,"batchingColorTexture",K._colorsTexture,ee));let ti=$.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&st.update(K,$,fn),(us||Ht.receiveShadow!==K.receiveShadow)&&(Ht.receiveShadow=K.receiveShadow,ye.setValue(H,"receiveShadow",K.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(an.envMapIntensity.value=V.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=cv()),us){if(ye.setValue(H,"toneMappingExposure",w.toneMappingExposure),Ht.needsLights&&G0(an,Fs),Ct&&Z.fog===!0&&yt.refreshFogUniforms(an,Ct),yt.refreshMaterialUniforms(an,Z,gt,Pt,T.state.transmissionRenderTarget[C.id]),Ht.needsLights&&Ht.numLightProbeGrids>0){let Be=v,sn=0;for(let Ui of T.state.lightProbeGridArray)Ui.texture!==null&&(Be.textures[sn]=Ui.texture,Be.min[sn]=Ui.boundingBox.min,Be.max[sn]=Ui.boundingBox.max,Be.resolution[sn]=Ui.resolution,sn++);for(let Ui in Be)Be[Ui].length=sn;an.probesSH.value=Be.textures,an.probesMin.value=Be.min,an.probesMax.value=Be.max,an.probesResolution.value=Be.resolution}ao.upload(H,pd(Ht),an,ee)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ao.upload(H,pd(Ht),an,ee),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&ye.setValue(H,"center",K.center),ye.setValue(H,"modelViewMatrix",K.modelViewMatrix),ye.setValue(H,"normalMatrix",K.normalMatrix),ye.setValue(H,"modelMatrix",K.matrixWorld),Z.uniformsGroups!==void 0){let Be=Z.uniformsGroups;for(let sn=0,Ui=Be.length;sn<Ui;sn++){let xd=Be[sn];ot.update(xd,fn),ot.bind(xd,fn)}}return fn}function G0(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.sunLights.needsUpdate=V,C.sunLightShadows.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function V0(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(C,V,$){let Z=$t.get(C);Z.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),$t.get(C.texture).__webglTexture=V,$t.get(C.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,V){let $=$t.get(C);$.__webglFramebuffer=V,$.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,$=0){G=C,P=V,U=$;let Z=null,K=!1,Ct=!1;if(C){let Rt=$t.get(C);if(Rt.__useDefaultFramebuffer!==void 0){St.bindFramebuffer(H.FRAMEBUFFER,Rt.__webglFramebuffer),q.copy(C.viewport),Q.copy(C.scissor),at=C.scissorTest,St.viewport(q),St.scissor(Q),St.setScissorTest(at),z=-1;return}else if(Rt.__webglFramebuffer===void 0)ee.setupRenderTarget(C);else if(Rt.__hasExternalTextures)ee.rebindTextures(C,$t.get(C.texture).__webglTexture,$t.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let ie=C.depthTexture;if(Rt.__boundDepthTexture!==ie){if(ie!==null&&$t.has(ie)&&(C.width!==ie.image.width||C.height!==ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(C)}}let Ot=C.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(Ct=!0);let qt=$t.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qt[V])?Z=qt[V][$]:Z=qt[V],K=!0):C.samples>0&&ee.useMultisampledRTT(C)===!1?Z=$t.get(C).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[$]:Z=qt,q.copy(C.viewport),Q.copy(C.scissor),at=C.scissorTest}else q.copy(Lt).multiplyScalar(gt).floor(),Q.copy(zt).multiplyScalar(gt).floor(),at=Ut;if($!==0&&(Z=F),St.bindFramebuffer(H.FRAMEBUFFER,Z)&&St.drawBuffers(C,Z),St.viewport(q),St.scissor(Q),St.setScissorTest(at),K){let Rt=$t.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Rt.__webglTexture,$)}else if(Ct){let Rt=V;for(let Ot=0;Ot<C.textures.length;Ot++){let qt=$t.get(C.textures[Ot]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Ot,qt.__webglTexture,$,Rt)}}else if(C!==null&&$!==0){let Rt=$t.get(C.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Rt.__webglTexture,$)}z=-1};function gd(C){let V=$t.get(C);return(V.__readFormat!==C.format||V.__readType!==C.type)&&(V.__readFormat=C.format,V.__readType=C.type,V.__formatReadable=ae.textureFormatReadable(C.format),V.__typeReadable=ae.textureTypeReadable(C.type)),V}this.readRenderTargetPixels=function(C,V,$,Z,K,Ct,kt,Rt=0){if(!(C&&C.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot){St.bindFramebuffer(H.FRAMEBUFFER,Ot);try{let qt=C.textures[Rt],ie=qt.format,me=qt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Rt);let Vt=gd(qt);if(Vt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Vt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-Z&&$>=0&&$<=C.height-K&&H.readPixels(V,$,Z,K,Mt.convert(ie),Mt.convert(me),Ct)}finally{let qt=G!==null?$t.get(G).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(C,V,$,Z,K,Ct,kt,Rt=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ot=$t.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&kt!==void 0&&(Ot=Ot[kt],Array.isArray(Ot)&&(Ot=Ot[0])),Ot)if(V>=0&&V<=C.width-Z&&$>=0&&$<=C.height-K){St.bindFramebuffer(H.FRAMEBUFFER,Ot);let qt=C.textures[Rt],ie=qt.format,me=qt.type;C.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Rt);let Vt=gd(qt);if(Vt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Vt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ge=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,ge),H.bufferData(H.PIXEL_PACK_BUFFER,Ct.byteLength,H.STREAM_READ),H.readPixels(V,$,Z,K,Mt.convert(ie),Mt.convert(me),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Je=G!==null?$t.get(G).__webglFramebuffer:null;St.bindFramebuffer(H.FRAMEBUFFER,Je);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Yp(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,ge),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ct),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(ge),H.deleteSync(Ie),Ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,V=null,$=0){let Z=Math.pow(2,-$),K=Math.floor(C.image.width*Z),Ct=Math.floor(C.image.height*Z),kt=V!==null?V.x:0,Rt=V!==null?V.y:0;ee.setTexture2D(C,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,kt,Rt,K,Ct),St.unbindTexture()},this.copyTextureToTexture=function(C,V,$=null,Z=null,K=0,Ct=0){let kt,Rt,Ot,qt,ie,me,Vt,ge,Je,Ie=C.isCompressedTexture?C.mipmaps[Ct]:C.image;if($!==null)kt=$.max.x-$.min.x,Rt=$.max.y-$.min.y,Ot=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,ie=$.min.y,me=$.isBox3?$.min.z:0;else{let ye=Math.pow(2,-K);kt=Math.floor(Ie.width*ye),Rt=Math.floor(Ie.height*ye),C.isDataArrayTexture?Ot=Ie.depth:C.isData3DTexture?Ot=Math.floor(Ie.depth*ye):Ot=1,qt=0,ie=0,me=0}Z!==null?(Vt=Z.x,ge=Z.y,Je=Z.z):(Vt=0,ge=0,Je=0);let Ee=Mt.convert(V.format),un=Mt.convert(V.type),Ht;V.isData3DTexture?(ee.setTexture3D(V,0),Ht=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ee.setTexture2DArray(V,0),Ht=H.TEXTURE_2D_ARRAY):(ee.setTexture2D(V,0),Ht=H.TEXTURE_2D),St.activeTexture(H.TEXTURE0),St.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),St.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),St.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let Mn=St.getParameter(H.UNPACK_ROW_LENGTH),Me=St.getParameter(H.UNPACK_IMAGE_HEIGHT),Us=St.getParameter(H.UNPACK_SKIP_PIXELS),fn=St.getParameter(H.UNPACK_SKIP_ROWS),tc=St.getParameter(H.UNPACK_SKIP_IMAGES);St.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),St.pixelStorei(H.UNPACK_SKIP_PIXELS,qt),St.pixelStorei(H.UNPACK_SKIP_ROWS,ie),St.pixelStorei(H.UNPACK_SKIP_IMAGES,me);let us=C.isDataArrayTexture||C.isData3DTexture,Fs=V.isDataArrayTexture||V.isData3DTexture;if(C.isDepthTexture){let ye=$t.get(C),an=$t.get(V),ti=$t.get(ye.__renderTarget),Be=$t.get(an.__renderTarget);St.bindFramebuffer(H.READ_FRAMEBUFFER,ti.__webglFramebuffer),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let sn=0;sn<Ot;sn++)us&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(C).__webglTexture,K,me+sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,$t.get(V).__webglTexture,Ct,Je+sn)),H.blitFramebuffer(qt,ie,qt+kt,ie+Rt,Vt,ge,Vt+kt,ge+Rt,H.DEPTH_BUFFER_BIT,H.NEAREST);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||$t.has(C)){let ye=$t.get(C),an=$t.get(V);St.bindFramebuffer(H.READ_FRAMEBUFFER,I),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,B);for(let ti=0;ti<Ot;ti++)us?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ye.__webglTexture,K,me+ti):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ye.__webglTexture,K),Fs?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,an.__webglTexture,Ct,Je+ti):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,an.__webglTexture,Ct),K!==0?H.blitFramebuffer(qt,ie,qt+kt,ie+Rt,Vt,ge,Vt+kt,ge+Rt,H.COLOR_BUFFER_BIT,H.NEAREST):Fs?H.copyTexSubImage3D(Ht,Ct,Vt,ge,Je+ti,qt,ie,kt,Rt):H.copyTexSubImage2D(Ht,Ct,Vt,ge,qt,ie,kt,Rt);St.bindFramebuffer(H.READ_FRAMEBUFFER,null),St.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Fs?C.isDataTexture||C.isData3DTexture?H.texSubImage3D(Ht,Ct,Vt,ge,Je,kt,Rt,Ot,Ee,un,Ie.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Ht,Ct,Vt,ge,Je,kt,Rt,Ot,Ee,Ie.data):H.texSubImage3D(Ht,Ct,Vt,ge,Je,kt,Rt,Ot,Ee,un,Ie):C.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ct,Vt,ge,kt,Rt,Ee,un,Ie.data):C.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ct,Vt,ge,Ie.width,Ie.height,Ee,Ie.data):H.texSubImage2D(H.TEXTURE_2D,Ct,Vt,ge,kt,Rt,Ee,un,Ie);St.pixelStorei(H.UNPACK_ROW_LENGTH,Mn),St.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Me),St.pixelStorei(H.UNPACK_SKIP_PIXELS,Us),St.pixelStorei(H.UNPACK_SKIP_ROWS,fn),St.pixelStorei(H.UNPACK_SKIP_IMAGES,tc),Ct===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Ht),St.unbindTexture()},this.initRenderTarget=function(C){$t.get(C).__webglFramebuffer===void 0&&ee.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?ee.setTextureCube(C,0):C.isData3DTexture?ee.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?ee.setTexture2DArray(C,0):ee.setTexture2D(C,0),St.unbindTexture()},this.resetState=function(){P=0,U=0,G=null,St.reset(),X.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};function Um(i){let t=i.getContext("webgl2",{alpha:!1,antialias:!1});if(!t)return null;let e=new ws({canvas:i,context:t}),n=new oi(-1,1,1,-1,.1,12e3),s=new ri;s.background=new It(1324345);let r;function o(){r&&(s.remove(r),r.geometry.dispose(),r.material.map.dispose(),r.material.dispose(),r=null)}function a({image:l,heights:h,w:u,h:f,cols:d,rows:m}){o();let x=new In(u,f,d-1,m-1);x.rotateX(-Math.PI/2),x.translate(u/2,0,f/2);let p=x.attributes.position;for(let _=0;_<p.count;_++)p.setY(_,h[_]-22);let g=new je(l);g.colorSpace=Pe,g.needsUpdate=!0,r=new jt(x,new Ce({map:g,side:Fe})),r.frustumCulled=!1,s.add(r)}function c(l,h,u,f){if(!r)return;let{x:d,y:m,k:x,yaw:p,tilt:g,relief:_}=l,M=Math.round(h*f),v=Math.round(u*f);(i.width!==M||i.height!==v)&&e.setSize(M,v,!1),r.scale.y=_,n.right=h/(2*x),n.left=-n.right,n.top=u/(2*x),n.bottom=-n.top;let b=Math.cos(p),T=Math.sin(p),y=Math.cos(g),S=Math.sin(g);n.position.set(d-T*S*5e3,y*5e3,m+b*S*5e3),n.up.set(T*y,S,-b*y),n.lookAt(d,0,m),n.updateProjectionMatrix(),e.render(s,n)}return{load:a,draw:c,dispose(){o(),e.dispose()}}}var{sin:De,cos:Hn,PI:rr}=Math,rf=2*rr,gn=[-1,1],uo=2497822,wn=6897193,As=15324581,ho=[3566448,10833972,5728905,12091964,8340816,6911315,10054729],sf=new Map;function bt(i,t=0,e=0,n=0){let s=new fe;return s.position.set(t,e,n),s.userData.joint=!0,i.add(s),s}function Pi(i,t,e,n=0,s=0,r=0){sf.has(t)||sf.set(t,new pe({color:t,roughness:.86}));let o=new jt(e,sf.get(t));return o.position.set(n,s,r),i.add(o),o}function ft(i,t,e,n,s,r,o,a,c=6,l=4){let h=Pi(i,t,new Zi(1,c,l),e,n,s);return h.scale.set(r,o,a),h}function xt(i,t,e,n,s,r=s,o=5){let a=new N(...n).sub(new N(...e)),c=Pi(i,t,new Yi(r,s,a.length(),o),...e);return c.position.addScaledVector(a,.5),c.quaternion.setFromUnitVectors(new N(0,1,0),a.normalize()),c}function J(i,t,e,n=8,s=0){let r=[],o=[];for(let[l,h,u,f=0,d=0]of e){let m=r.length/3;for(let x=0;x<n;x++){let p=x*rf/n,g=1-x%2*s;if(r.push(d+h*De(p)*g,l,f+u*Hn(p)*g),m){let _=m+x,M=m+(x+1)%n;o.push(_-n,M-n,_,M-n,M,_)}}}let a=r.length/3-n;for(let l=1;l<n-1;l++)o.push(0,l+1,l,a,a+l,a+l+1);let c=new xe;return c.setAttribute("position",new Xt(r,3)),c.setIndex(o),c.computeVertexNormals(),Pi(i,t,c)}function or(i,t,e,n,s,r,o=1){let a=bt(i,t,e,n),c=bt(a,0,-s),l=bt(c,0,-s);function h(u,f,d,m,x,p=.5){let g=(u/rf+2)%1,_=Math.max(0,(g-p)/(1-p)),M=f*d*p*.5*(g<p?1-2*g/p:-Hn(rr*_)),v=m+e-r-d*x*De(rr*_),b=Math.min(v,Math.sqrt(Math.max(0,4*s*s-M*M)));a.position.y=e+b-v;let T=-Math.atan2(M,b),y=o*Math.acos(Math.min(1,Math.hypot(M,b)/(2*s)));a.rotation.x=T-y,c.rotation.x=2*y,l.rotation.x=-T-y+d*.22*De(rf*_)}return{upper:a,lower:c,foot:l,step:h}}function lv(i,t,e,n,s,r,o,a,c){J(i,t,[[.045,.032,.039,.037],[.077,.063,.071,.016],[.132,.081,.093],[.189,.082,.092,-.005],[.22,.066,.079,-.008],[.24,.037,.05,-.012]],10),J(i,t,[[.101,.013,.008,.089],[.11,.017,.017,.098],[.155,.008,.008,.088]],5),ft(i,8798776,0,.085,.089,.023,.005,.006,6,3);for(let l of gn){ft(i,t,.08*l,.119,0,.014,.026,.016,5,3);let h=ft(i,uo,.034*l,.139,.085,.013,.006,.004,6,3);h.rotation.y=.34*l,xt(i,e,[.016*l,.151,.093],[.055*l,.154,.07],.005,.003),r?ft(i,13934664,.083*l,.095,.009,.006,.012,.007,5,3):(xt(i,e,[.074*l,.141,.032],[.052*l,.067,.067],.012,c?.028:.022),xt(i,e,[.002*l,.097,.095],[.029*l,.084,.085],.007,.009))}if(c){J(i,e,[[-.093,.027,.02,.128],[-.043,.061,.041,.108],[.017,.071,.047,.085],[.059,.063,.044,.055],[.077,.052,.04,.055]],12,.09);for(let l of gn)J(i,16116694,[[-.096,.008,.006,.136,.013*l],[-.033,.02,.011,.141,.029*l],[.029,.017,.013,.112,.045*l],[.071,.013,.012,.08,.048*l]],6),ft(i,e,.077*l,.098,-.06,.03,.096,.057,7,4),ft(i,16116694,.082*l,.161,.011,.021,.055,.042,6,3),ft(i,e,.049*l,.052,.061,.027,.039,.037,6,4)}else if(!r){let l=a%3===1?.022:-.016;J(i,e,[[l,.026,.018,.065],[.047,.057,.044,.052],[.076,.052,.04,.055]],10,.06)}if(J(i,e,[[.085,.067,.054,-.057],[.16,.093,.083,-.028],[.199,.093,.105,-.002],[.236,.079,.089,-.012],[.259,.037,.05,-.017]],10),o){if(J(i,n,[[-.072,.152,.055,-.095],[.127,.116,.068,-.066],[.202,.1,.091,-.036]],10,.05),J(i,n,[[.18,.103,.119,-.009],[.224,.106,.12,-.008],[.266,.078,.099,-.017],[.28,.036,.044,-.036]],10),J(i,s,[[.18,.105,.12,-.008],[.198,.109,.123,-.008]],10).rotation.z=.025,r)for(let l of gn)J(i,n,[[-.063,.059,.055,.046,l*.125],[.073,.028,.05,.024,l*.094],[.18,.022,.052,.036,l*.084],[.211,.022,.042,.034,l*.081]],6),xt(i,s,[l*.077,.192,.082],[l*.098,-.06,.1],.005,.009)}else if(!c)for(let l of gn)for(let h=0;h<3;h++)ft(i,e,l*(.069-.024*h),.204+.013*h,.059+.014*h,.027,.027,.028,5,3)}var hv={noah:{variant:0,robe:2712425,trim:14200168,hair:14603194,elder:!0},wife:{variant:3,robe:10109248,trim:15977348,hair:11903374,load:"fruit"},shem:{variant:2,robe:13208897,trim:3756656,load:"grain"},ham:{variant:10,robe:7505741,trim:15320720,load:"jar"},japheth:{variant:6,robe:11030323,trim:15719343,load:"hay"},shemWife:{variant:8,robe:8540526,trim:15316089,load:"jar"},hamWife:{variant:1,robe:4685217,trim:16308106,load:"leaves"},japhethWife:{variant:7,robe:14728058,trim:3504495,load:"grain"}};function uv(i,t){let r=t==="jar",o=r?.12:.196;xt(i,wn,[0,-.076,-.073],[0,-.076,.073],.015);for(let a of gn)xt(i,wn,[0,-.076,.07*a],[0,-.133,o*a],.014),xt(i,wn,[0,-.133,o*a],[0,-.265,o*a],.014);if(r){J(i,12609345,[[-.509,.074,.074],[-.413,.141,.141],[-.291,.137,.137],[-.234,.091,.091],[-.21,.057,.057],[-.15,.053,.053]],10),J(i,As,[[-.343,.142,.142],[-.315,.141,.141]],10),J(i,12609345,[[-.18,.065,.065],[-.144,.071,.071]],10),J(i,uo,[[-.144,.047,.047],[-.143,.047,.047]],10);return}J(i,12749124,[[-.445,.114,.146],[-.359,.149,.174],[-.232,.162,.213]],12,.04);for(let a of[-.38,-.318,-.244]){let c=(a+.38)/.136,l=.148+.02*c,h=.176+.045*c;J(i,a===-.318?wn:15907944,[[a,l,h],[a+.021,l+.003,h+.003]],12)}if(t==="grain"){ft(i,15907944,0,-.232,0,.151,.057,.194,10);for(let a=0;a<9;a++)ft(i,a%2?As:12749124,.107*Hn(a*2.7),-.196,.126*De(a*2.7),.018,.012,.027,5,3)}else if(t==="fruit")for(let a=0;a<8;a++)ft(i,[12075041,15571761,11974211][a%3],.093*Hn(a*2.4),-.214+a*.009,.132*De(a*2.4),.058,.061,.057);else for(let a=0;a<14;a++){let c=a*2.4,l=.097*Hn(c),h=.142*De(c),u=-.115+.043*De(a*7);t==="hay"?xt(i,a%2?15907944:As,[l,-.245,h],[l*1.57,u,h*1.58],.034,.022):J(i,a%2?7901248:11387228,[[-.245,.029,.035,h,l],[u-.043,.049,.043,h*1.37,l*1.38],[u,.005,.009,h*1.62,l*1.64]],5)}}function fo(i,t,e,n,s){let r=t==="woman",o=t==="merchant",a=n?.priest,c=[11827024,9854014,12946013,11167811,8868664][e%5],l=n?.hair??[3614497,4796192,2497820,7758934,4205603][e%5],h=ho[(e+(r?2:0))%ho.length],u=[15256994,13939845,15062707,13146217][e%4],f=n?.robe??(r||o||e%2?h:u),d=n?.trim??(f===h?u:h),m=o?7876136:ho[(e+4)%ho.length],x=a?1:(r?.942:1)+(e%3-1)*.018,p=bt(i);p.scale.setScalar(x);let g=bt(p),_=bt(g,0,.536,.012),M=bt(p,0,.101),v=a?-.895:r?-.815:n?.elder?-.763:o?-.695:-.593,b=r?.269:.249,T=r?.277:.26;J(M,f,[[v,b,T,.021],[-.497,.237,.258,.047],[-.19,.207,.168,.026],[-.042,.174,.098],[.006,.156,.085]],16,.068);let y=L=>{let F=L/(-.497-v);return[v+L,b+(.237-b)*F+.003,T+(.258-T)*F+.003,.021+.026*F]};J(M,d,[y(.018),y(.043)],16,.068),n&&J(M,d,[y(.055),y(.063)],16,.068),J(g,f,[[.072,.164,.122],[.166,.177,.14],[.333,.21,.139,.014],[.425,.227,.122],[.473,.151,.102],[.486,.084,.081]],12,.04),J(g,c,[[.466,.064,.067],[.626,.059,.061]],7),J(g,d,[[.445,.159,.119],[.477,.121,.112],[.498,.065,.069]],10);let S=e%2?1:-1;a||(J(g,m,[[.061,.177,.136],[.116,.17,.133],[.139,.182,.137]],12),J(g,As,[[.087,.177,.137],[.098,.177,.137]],12),J(g,m,[[-.193,.046,.017,.17,S*.102],[.05,.035,.021,.129,S*.079],[.119,.028,.022,.115,S*.07]],6),J(g,d,[[.121,.058,.032,.108,-.07*S],[.312,.068,.036,.13,.046*S],[.434,.063,.07,.07,.123*S],[.48,.055,.098,0,.123*S]],7)),n?.elder&&!a&&J(g,d,[[-.156,.183,.059,-.219],[.079,.166,.057,-.147],[.345,.191,.043,-.114],[.444,.138,.049,-.091,-.054],[.481,.058,.064,-.048,-.124]],14,.13),o&&(ft(g,wn,-.155*S,.012,.081,.074,.102,.056),xt(g,12487234,[-.175*S,.07,.118],[-.153*S,.065,.131],.015));let R=n?e%2?d:f:r&&e%2?h:u,w=n?e%2?f:d:d===u?h:m;lv(_,c,l,R,w,r,!a&&(r||o||e%3!==0),e,n?.elder);let A=gn.map(L=>{let F=or(p,L*.092,0,0,.423,.075),{lower:I,foot:B}=F;if(J(I,c,[[-.453,.036,.035],[-.306,.033,.036],[r?-.222:-.11,.054,.054,-.013],[r?-.191:-.021,.039,.037,-.018]],7),a){J(B,c,[[-.075,.056,.127,.056],[-.047,.06,.12,.048],[.012,.038,.049]],8);for(let O=0;O<5;O++)ft(B,c,L*(.021*O-.042),-.059,.175-O*.005,.013,.014,.026,5,3)}else{J(B,wn,[[-.075,.061,.14,.064],[-.056,.063,.143,.064]],8),J(B,c,[[-.056,.057,.137,.063],[-.027,.058,.127,.056],[.012,.038,.049]],8);for(let O of gn)xt(B,wn,[O*.055,-.057,.129],[O*.047,-.019,.116],.012),xt(B,wn,[O*.047,-.019,.116],[0,.009,.058],.012);J(I,wn,[[-.414,.042,.04],[-.39,.041,.04]],7)}let P=bt(g,L*.197,.4,0),U=bt(P,0,-.294),G=bt(U,0,-.249);if(J(P,f,[[-.292,.078,.082],[-.102,.088,.09],[.026,.08,.08],[.059,.038,.043]],8),J(P,d,[[-.29,.08,.084],[-.26,.083,.086]],8),a?(J(U,f,[[-.254,.064,.068],[-.181,.062,.072],[-.047,.081,.083],[.064,.07,.071]],10,.054),J(U,d,[[-.247,.067,.071],[-.222,.067,.074]],10,.054)):J(U,c,[[-.278,.029,.035],[-.181,.037,.043],[-.065,.048,.052],[.057,.042,.049]],7),n?.grip){J(G,c,[[-.112,.03,.036],[-.079,.042,.044],[-.029,.035,.041],[.024,.029,.03]],7);for(let O=0;O<4;O++){let q=O*.02-.03;xt(G,c,[0,-.099,q],[-L*.043,-.081,q],.013,.011)}}else if(n&&L<0){J(G,c,[[-.091,.02,.046],[-.047,.031,.047],[.021,.025,.031]],7);for(let O=0;O<4;O++){let q=O*.021-.0315,Q=[.132,.157,.166,.15][O];xt(G,c,[0,-.078,q],[.011,-Q,q*1.29],.012,.009)}}else J(G,c,[[-.163,.015,.029,.011],[-.099,.028,.044],[-.036,.033,.042],[.021,.025,.031]],6);xt(G,c,[0,-.038,.023],[-L*.016,-.095,.056],.016,.01);let z=L>0&&n?.load;return z&&uv(G,z),{s:L,limb:F,arm:P,elbow:U,hand:G,load:z}});return s&&Object.assign(s,{body:p,chest:g,head:_,limbs:A,skirt:M}),(L,F,I,B)=>{let P=I*Hn(L),U=I*De(L),G=De(F*2.35+e),z=.914-.042*P*P;p.position.set(.022*U*x,z*x,0),g.rotation.set(.035*I+.01*G,.135*P,-.034*U),_.rotation.set(.039*De(F*1.72+e)+.083*B,.142*De(F*.97+e)-.085*P,.018*G),n&&(_.rotation.x+=B*(.054+.097*De(5*F))),M.rotation.set(-.018*U,-.256*P,.026*U),M.scale.z=1+.38*I;for(let{s:O,limb:q,arm:Q,elbow:at,hand:W,load:lt}of A){if(q.step(L+(O<0?rr:0),(r?1:1.12)/x,I,z,.092),lt){Q.rotation.set(.092*P-.031-.13*B,0,.387),at.rotation.x=-.168-.14*B,W.rotation.set(-at.rotation.x,0,-Q.rotation.z);continue}if(n&&O<0){Q.rotation.set(-.32*P*(1-B)-.94*B,0,-.15-.33*B),at.rotation.set(-.21-.11*I-1.66*B,.12*B,0),W.rotation.set(-.23*B,1.31*B,.29*B*De(8*F));continue}let pt=B*(O<0?1:.45);Q.rotation.set(.358*O*P-.39*pt+.023*G,0,O*(.145+.24*pt)),at.rotation.set(-.19-.11*I-.98*pt+.059*G*pt,-O*.13*pt,0),W.rotation.set(-.09*U+.14*pt,0,O*pt*1.27)}}}function Fm(i){let t=hv[i],e=new fe,n=i==="wife"||i.endsWith("Wife"),s=fo(e,n?"woman":"man",t.variant,t),r=(o=0,a=0,c=0,l=0)=>s(o,a,c,l);return r(),{root:e,pose:r}}function Oe(i,t,e,n=8,s=0){let r=J(i,t,e,n,s);return r.rotation.x=rr/2,r}function fv(i,t){let e=ho[(t+1)%ho.length];Oe(i,e,[[-.267,.262,.275,-.068],[-.21,.286,.284,-.068],[.209,.282,.283,-.068],[.243,.265,.279,-.068]],10);for(let n of gn){let s=n*.311;J(i,11631166,[[-.028,.116,.174,-.015,s],[.289,.149,.22,-.015,s]],8);for(let r of[.035,.132,.247]){let o=.127+r*.104,a=.19+r*.14;J(i,r===.132?wn:15185254,[[r,o,a,-.015,s],[r+.029,o+.002,a+.003,-.015,s]],8)}ft(i,As,s,.307,-.022,.134,.091,.204,7,3);for(let r of gn){let o=r*.124;xt(i,wn,[n*.46,.26,o],[n*.25,.415,o],.014),xt(i,wn,[n*.25,.415,o],[n*.062,.34,o],.014)}}xt(i,12147e3,[0,.423,-.219],[0,.423,.216],.106,.106,9);for(let n of[-.149,.132])xt(i,As,[0,.423,n],[0,.423,n+.028],.11,.11,9)}function dv(i,t,e,n=!1){let s=bt(i),r=[15523001,13084537,15918542,13745043][e%4],o=t?r:[9206120,8414292,10586994][e%3],a=t?[7357485,4271913,11893842,9658429][e%4]:o,c=3747113,l=t?r:13812136,h=(t?.634:1)*(1+.025*(e%3-1));s.scale.setScalar(h);let u=t?.325:.254;Oe(s,o,[[-.65,.103,.155,-.078],[-.55,.222,.263,-.078],[-.399,.246,.288,-.066],[-.213,u,.279,-.042],[.045,u,.29,-.028],[.347,.228,.292,-.06],[.487,.198,.257,-.052],[.608,.106,.157,-.068]],t?14:10,t?.066:0);let f=bt(s,0,.2,-.561);if(t){J(f,r,[[-.43,.04,.031,-.112],[-.278,.14,.074,-.105],[-.085,.13,.083,-.075],[.047,.085,.043,-.021]],8);for(let M of gn)for(let v=0;v<7;v++){let b=v*.163-.487,T=M*(.234-.089*Math.abs(b));ft(s,r,T,.064+.073*Hn(v*4),b,.111,.231,.154,6,3),ft(s,r,T*.57,.208+.031*De(v*3),b,.149,.163,.143,5,3)}}else J(f,c,[[-.57,.026,.025,-.155],[-.238,.023,.023,-.134],[.023,.045,.039,-.04]],6),J(f,uo,[[-.762,.019,.021,-.177],[-.692,.048,.045,-.162],[-.505,.028,.025,-.153]],7),ft(s,l,0,-.116,.038,.214,.16,.383,8),n||fv(s,e);let d=bt(s,0,.115,.401),m=t?.287:.412;if(J(d,o,[[-.164,.137,.144,.097],[.037,.196,.222,.078],[.228,.149,.189,.16],[m,.093,.122,.292],[m+.063,.079,.095,.337]],9),!t)J(d,c,[[.215,.056,.091,-.046],[.321,.041,.092,.057],[.453,.052,.095,.18],[.52,.04,.059,.304]],7);else for(let M of gn)for(let v=0;v<3;v++)ft(d,r,.096*M,.03+v*.098,.195+v*.03,.119,.122,.138,6,3);let x=bt(d,0,m,.332),p=t?.327:.411;if(Oe(x,a,[[-.119,.061,.084],[-.046,.137,.154],[.08,.132,.147,.006],[.202,.099,.111,.014],[p-.042,.078,.073,.021]],10),Oe(x,t?a:l,[[p-.118,.094,.087,.024],[p-.054,.097,.083,.024],[p,.071,.051,.035]],9),xt(x,c,[-.061,-.059,p],[.061,-.059,p],.007),t){if(ft(x,r,0,.112,.006,.148,.083,.15,9),e%3===2)for(let M of gn)xt(x,10453074,[M*.097,.112,.01],[M*.197,.125,-.055],.054,.051),xt(x,11834989,[M*.197,.125,-.055],[M*.214,.016,-.087],.051,.042),xt(x,As,[M*.214,.016,-.087],[M*.181,-.076,.031],.042,.011)}else n||Oe(x,wn,[[.259,.1,.104,.017],[.289,.101,.103,.017]],10),ft(x,c,0,.14,.027,.059,.049,.103,7);let g=gn.map(M=>{let v=bt(x,M*.08,.104,-.059),b=t?.203:.273;return J(v,a,[[-.036,.029,.03],[.107,.056,.033],[b-.048,.041,.026,-.009],[b,.012,.014]],7),ft(v,11958885,0,b*.55,.02,.034,b*.344,.016),ft(x,l,M*.106,.045,.119,.024,.038,.047,6,3),ft(x,uo,M*.121,.049,.123,.017,.021,.027,7),ft(x,16773079,M*.135,.057,.127,.004,.005,.005,5,3),ft(x,c,M*.056,.001,p-.012,.019,.011,.019,5,3),!t&&!n&&(xt(x,wn,[M*.136,.104,-.043],[M*.121,-.052,.137],.014),xt(x,wn,[M*.121,-.052,.137],[M*.096,-.019,.271],.014),ft(x,13738827,M*.124,-.051,.137,.013,.021,.022,5,3)),{s:M,ear:v}}),_=[];for(let M of gn)for(let v of gn){let b=or(s,v*.132,0,.392*M,.389,.072,M),{upper:T,lower:y,foot:S}=b;J(T,o,[[-.429,.043,.045],[-.34,.056,.061],[-.136,.09,.122],[.04,.117,.157],[.197,.084,.093]],7),J(y,a,[[-.392,.035,.038,.015],[-.316,.043,.048],[-.134,.03,.033],[-.061,.043,.044],[.048,.052,.056]],6),J(S,c,[[-.072,.061,.082,.026],[-.038,.057,.078,.024],[.024,.041,.049]],7),_.push({limb:b,offset:(M<0?rr/2:0)+(v<0?rr:0)})}return(M,v,b,T)=>{let y=.849-.012*b*(1-Hn(4*M));s.position.y=y*h;let S=De(v*1.553+e);d.rotation.set(.037*S+.096*b*De(2*M)+.56*T,.086*De(v*.82+e),0),x.rotation.x=(t?.47:.766)+.045*S+.11*T,f.rotation.z=.184*De(3.43*v+e)+b*.105*De(M);for(let{s:R,ear:w}of g)w.rotation.set(-.84+.15*Hn(v*3+R),.14*R,-R*((t?1.78:.29)+.104*De(v*4.1+R)));for(let{limb:R,offset:w}of _)R.step(M+w,(t?.64:1.06)/h,b,y,.084,.61)}}function pv(i,t){let e=t%3===0,n=t%3===1,s=e?16183771:n?10266031:12227703,r=e?14143935:n?5264996:6837059,o=e?15194814:n?4351078:6376771,a=11359812,c=bt(i,0,.098);Oe(c,s,[[-.128,.024,.021,-.021],[-.062,.054,.047,.004],[.017,.062,.062],[.074,.042,.053,-.022],[.093,.027,.035,-.036]],9);let l=bt(c,0,.011,-.065);for(let f=-2;f<=2;f++)ft(l,f%2?r:s,f*.015,0,-.066,.019,.008,.077,6,3).rotation.y=-f*.102;let h=bt(c,0,.039,.045);J(h,o,[[-.023,.039,.043],[.028,.035,.038,.009],[.055,.026,.026,.017]]),ft(h,e?s:n?r:12101012,0,.061,.021,.033,.035,.04,9,5),xt(h,e?13272929:uo,[0,.059,.051],[0,.049,.085],.011,.002,6),ft(h,As,0,.066,.059,.009,.005,.009,5,3);let u=gn.map(f=>{ft(h,14851403,f*.029,.065,.034,.006,.007,.007,7,3),ft(h,uo,f*.032,.065,.034,.005,.005,.005,7,3);let d=bt(c,.041*f,.044,.05);ft(d,s,f*.061,0,-.038,.081,.017,.067,8);for(let p=0;p<8;p++){let g=p/7,_=ft(d,p%2?r:s,f*(.184-.096*g),0,-.021-.093*g,.108-.027*g,.006,.017,6,3);_.rotation.y=f*(.067+.859*g)}ft(d,s,f*.103,.008,-.034,.073,.014,.042,7);let m=bt(c,.021*f,-.024);xt(m,a,[0,0,0],[0,-.071,.009],.004,.003);let x=bt(m,0,-.071,.009);for(let p=-1;p<=1;p++)xt(x,a,[0,0,0],[p*.014,0,.028],.0025,.0014);return xt(x,a,[0,0,0],[0,0,-.02],.0025,.0014),{s:f,wing:d,foot:m,toes:x}});return(f,d,m,x)=>{let p=De(33*d),g=.003*m*(1-Hn(2*f));c.position.y=.098+g+x*(.034+.016*p),c.rotation.x=(.024*De(d*2.7)+.225)*x,h.rotation.set(.103*De(d*2.137)-.17*x,.36*De(d*2.7+t),0),h.position.z=.047+.012*Hn(2*f)*m,l.rotation.x=.144-.28*x;for(let{s:_,wing:M,foot:v,toes:b}of u){M.rotation.set(-1.46+1.51*x,1.55*_*(1-x),_*(x*(1.14*p+.22)-.016),"YXZ"),M.scale.set(.73+.27*x,1,.59+.41*x);let T=-.489*m*_*Hn(f);v.rotation.x=T+1.16*x,b.rotation.x=-T,v.position.y=-.095-g+.071*Hn(T)+.009*De(T)+.011*m*Math.max(0,-_*De(f))}}}function ui(i,t=0){let e=new fe,n=i==="dove"?pv(e,t):i==="donkey"||i==="sheep"||i==="unladen"?dv(e,i==="sheep",t,i==="unladen"):fo(e,i,t),s=(r=0,o=0,a=0,c=0)=>n(r,o,a,c);return s(),{root:e,pose:s}}var Om=Math.PI*2,mv={man:1.12,woman:1,merchant:1.12,donkey:1.06,sheep:.64,dove:.14};function Ae(i,t,e,n,s=!1){let r=e-t,o=Math.PI*n,a=2*(r+o);return(c,l)=>{c%=a;let h=c>=r+o;h&&(c-=r+o);let u=Math.max(0,c-r)/n,f=n*Math.cos(u)*(h?-1:1),d=h?e-Math.min(c,r)-n*Math.sin(u):t+Math.min(c,r)+n*Math.sin(u);l.x=s?d:i+f,l.z=s?i-f:d,l.yaw=(s?Math.PI/2:0)-u+(h?Math.PI:0)}}function gv(){let i=Ae(18.43,7.3,37,.82),t=Ae(21.28,8.7,35.4,.72),e=Ae(-3.12,4.5,37.7,.74,!0),n=Ae(39.14,-33.2,-5.3,.61),s=Ae(28,-22.1,-12.7,.84),r=Ae(27.78,-24.35,3.62,.5,!0),o=[];function a(l,h,u,f,d,m,x=1,p=!1){o.push({kind:l,path:h,start:u,speed:f,ground:d,story:m,size:x,escort:p})}function c(l,h,u,f,d,m=.056,x=1){a(l,(p,g)=>Object.assign(g,{x:h,z:u,yaw:f}),0,0,m,d,x)}for(let[l,h]of["potter","weaver","fruit","grain"].entries()){let u=27.5-l*5.2;c("merchant",26.23,u,-Math.PI/2,h,l===3?.037:0,[1.03,.99,1.05,1][l]),c(l%2?"man":"woman",23.22,u+(l%2?1.15:-1.16),Math.PI/2+(l%2?.46:-.46),"customer",.056,.96+l*.023)}c("woman",23.12,20.85,1.02,"customer"),c("man",16.92,23.8,2.45,"traveller",.056,1.05),c("man",17.12,22.56,-.21,"traveller",.056,.94),a("man",i,43.1,.84,.056,"shepherd",1,!0);for(let l=0;l<3;l++)a("sheep",i,41.6-l*1.34,.84,.056,"sheep",1-l*.088);a("man",i,23.3,.84,.056,"traveller",1,!0),a("donkey",i,21.63,.84,.056,"donkey");for(let[l,h]of[1.7,15,29,55,60].entries())a(l%2?"man":"woman",i,h,.84,.056,"pilgrim",[.95,1.03,.96,.95,.98][l]);for(let[l,h]of[2.4,9.3,18,19.8,31.7,40,45,50.8].entries())a(["man","woman","woman"][l%3],t,h,1.025,.056,"traveller",1.05-l%4*.04);for(let[l,h]of[1,10,21,33,46,61].entries())a(l%2?"man":"woman",e,h,.92,.078,"pilgrim");for(let[l,h]of[2,14,26,40,51].entries())a(l%2?"woman":"man",n,h,.78,.078,"pilgrim");for(let[l,h]of[1,8,17,21].entries())a(l%2?"man":"woman",s,h,.64,.078,"pilgrim");for(let[l,h]of[1,13,24,39,51].entries())a(l%3?"woman":"man",r,h,.83,0,"traveller");for(let[l,h]of[31.9,31.52,30.98,31.77,14,14.38].entries())c("dove",19.64+l%3*.48,h,l*2.73,"dove");return o}function ar(i,t,e=1.57){let{root:n}=i,s=new Map,r=[],o=[],a=[],c=[];n.updateMatrixWorld(!0),n.traverse(v=>{if(!v.isMesh)return;let b=v.parent;for(;b!==n&&!b.userData.joint;)b=b.parent;s.has(b)||s.set(b,[]),s.get(b).push(v)});let l=new N,h=new Kt,u=new te,f=[];for(let[v,b]of s){let T=r.length;for(let y of b){let{geometry:S,material:R}=y,{position:w,normal:A,color:L}=S.attributes,F=r.length/3;h.copy(v.matrixWorld).invert().multiply(y.matrixWorld),u.getNormalMatrix(h);for(let U=0;U<w.count;U++)l.fromBufferAttribute(w,U).applyMatrix4(h).toArray(r,r.length),l.fromBufferAttribute(A,U).applyNormalMatrix(u).toArray(o,o.length),a.push(R.color.r*(L?L.getX(U):1),R.color.g*(L?L.getY(U):1),R.color.b*(L?L.getZ(U):1));let I=S.index,B=h.determinant()<0,P=U=>F+(I?I.getX(U):U);for(let U=0;U<(I?.count??w.count);U+=3)c.push(P(U),P(U+(B?2:1)),P(U+(B?1:2)));y.removeFromParent()}f.push({joint:v,start:T,end:r.length})}let d=new xe,m=new Xt(r,3).setUsage(Ts),x=new Xt(o,3).setUsage(Ts);d.setAttribute("position",m),d.setAttribute("normal",x),d.setAttribute("color",new Xt(a,3)),d.setIndex(c),d.boundingSphere=new ke(new N(0,.85,0),e);let p=new jt(d,t);p.receiveShadow=!0;let g=new Float32Array(r),_=new Float32Array(o);function M(...v){i.pose(...v),n.updateMatrixWorld(!0);for(let{joint:b,start:T,end:y}of f){let S=b.matrixWorld.elements,R=u.getNormalMatrix(b.matrixWorld).elements;for(let w=T;w<y;w+=3){let A=g[w],L=g[w+1],F=g[w+2];m.setXYZ(w/3,S[0]*A+S[4]*L+S[8]*F+S[12],S[1]*A+S[5]*L+S[9]*F+S[13],S[2]*A+S[6]*L+S[10]*F+S[14]);let I=_[w],B=_[w+1],P=_[w+2];x.setXYZ(w/3,R[0]*I+R[3]*B+R[6]*P,R[1]*I+R[4]*B+R[7]*P,R[2]*I+R[5]*B+R[8]*P)}}m.needsUpdate=x.needsUpdate=!0}return{object:p,pose:M}}function Ua(){let i=new In(1,1,6,6).rotateX(-Math.PI/2),t=i.attributes.position,e=[];for(let n=0;n<t.count;n++){let s=Math.hypot(t.getX(n),t.getZ(n));e.push(.07,.025,.008,.62*Math.max(0,1-s*2)**1.6)}return i.setAttribute("color",new Xt(e,4)),i}function Bm(i,t,e,n,s){let r=new pe({roughness:.88,vertexColors:!0}),o=new Ce({vertexColors:!0,transparent:!0,depthWrite:!1}),a=Ua(),c=new Cn,l=new Kt,h=new ke(void 0,1.6),u=new fe;i.add(u);let f=gv().map((_,M)=>{let v=e[_.story],b={id:_.story,...v,encounter:!0},T=new jt(a,o),y=_.kind==="sheep"||_.kind==="donkey",S=_.kind==="dove"?.4:y?1.45:1.25;return T.scale.set(S,1,y?S*1.7:S),s&&u.add(T),{..._,part:b,index:M,blob:T,last:-1/0,reaction:-1/0,fly:-1/0}}),d=!n,m=0,x=0,p=[];function g(_,M,v){let b=x&&document.visibilityState!=="hidden"?Math.min((_-x)/1e3,.22):0;if(x=_,d&&(m+=b),u.visible=!!(M||v),!u.visible)return!1;c.setFromProjectionMatrix(l.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let T=!1,y=t.position,S=M&&(y.z<-10&&y.z>-24&&y.x>2.5&&y.x<12.6||y.x<2.2&&y.x>-6&&y.z>17&&y.z<25);for(let R of f){let{kind:w,index:A,start:L,speed:F,ground:I,size:B,part:P,blob:U}=R,G=m+A*1.643,z=!R.escort&&(w==="woman"||w==="man"),O=L+F*m+(F&&z?.28*Math.sin(G*.81):0);R.path(O,R);let{x:q,z:Q,yaw:at}=R,W=I,lt=w==="dove";if(z&&F){let Ut=.14*Math.sin(.73*G+A);q+=Math.cos(at)*Ut,Q-=Math.sin(at)*Ut,at+=.06*Math.cos(.73*G+A)}let pt=Math.hypot(y.x-q,y.z-Q),Pt=M&&pt<1.25,gt=Math.max(0,Math.sin(Math.PI*Math.min(1,(m-R.reaction)/2.35)));if(lt){d&&m-R.fly>6&&(Pt||f.some(j=>j.speed&&Math.hypot(j.x-q,j.z-Q)<.84))&&(R.fly=m);let Ut=Math.min(1,(m-R.fly)/4.8);if(Ut<1){let j=Ut*Om;q+=(1.66+.11*(A%4))*(Math.cos(j)-1),Q+=(2.12+.2*(A%6))*Math.sin(j),W+=(3.17+.53*(A%3))*Math.sin(j/2),at=-j,gt=Math.min(1,Ut*18,(1-Ut)*18)}}else if(F&&Pt){let Ut=Math.cos(at),j=-Math.sin(at),ct=(y.x-q)*Ut+(y.z-Q)*j>0?-1:1,mt=Math.max(0,(z?.55:.69)-pt*.5)*ct;q+=Ut*mt,Q+=j*mt,R.clearance=Math.hypot(y.x-q,y.z-Q)}else!F&&!lt&&(gt=Math.max(gt,Math.max(0,Math.sin(G*1.35))**4*(w==="merchant"?.85:.49)),at+=.16*Math.sin(G*.93));h.center.set(q,W+.82,Q);let Dt=h.center.distanceTo(y),Wt=M&&(y.z>6&&Q<-5||y.z<-5&&Q>6),Lt=!S&&!Wt&&Dt<(M?s?41:21:62)&&c.intersectsSphere(h)&&(!Pt||(F?R.clearance:pt)>.32||lt);if(R.object&&(R.object.visible=Lt),U.visible=Lt&&W<.3,!Lt)continue;if(!R.object){let Ut=ar(ui(w,A),r);Object.assign(R,Ut),R.object.userData.part=P,R.object.scale.setScalar(B),u.add(R.object),p.push(R.object)}R.object.position.set(q,W,Q),R.object.rotation.y=U.rotation.y=at,R.object.updateMatrixWorld(),U.position.set(q,I+.007,Q);let zt=Dt<10?.029:Dt<24?.075:.16;m-R.last>=zt&&(R.pose(A*1.523+O*Om/(mv[w]*B),G,F?1:0,gt),R.last=m),T=!0}return d&&T}return{update:g,hits(_,M){if(!u.visible)return null;let v=_.intersectObjects(p.filter(b=>b.visible),!1)[0];return v&&v.distance<Math.min(M,13)?v.object.userData.part:null},greet(_){let M=f.find(v=>v.part===_);M&&(M.reaction=m,M.kind==="dove"&&(M.fly=m))},pause(_){d=!_}}}var{sin:cn,cos:fi,PI:Fa}=Math,$l=2*Fa,pi=[-1,1],Oa=16770735,di=6238753,of=14520893,Ql=2497568,af=[[16309674,2319232,16248532],[11944491,16766857,8401452],[2127223,16036932,16772557],[14385969,6568503,15847301],[8926540,16761952,16705737],[3370397,15459509,10567732],[16774105,10961200,16773071]];function xv(i,t,e){let[,n,s]=af[t],r=t===4||t===5,o=t===3?6508610:Ql;J(i,e,[[.008,.04,.05,.028],[.072,.081,.09,.009],[.165,.091,.101],[.209,.07,.085,-.007],[.23,.035,.058,-.017]],8),J(i,e,[[.065,.017,.022,.094],[.087,.018,.021,.104],[.136,.008,.007,.095]],5);for(let a of pi)ft(i,Ql,a*.036,.113,.09,.014,.007,.007,5,3),xt(i,o,[a*.014,.129,.101],[a*.066,.131,.072],.008,.005,4),r||xt(i,o,[a*.079,.119,.024],[a*.051,.023,.067],.015,.031,5);if(r?xt(i,9850177,[-.025,.048,.095],[.025,.048,.095],.006,.006,5):(J(i,o,[[-.033,.036,.032,.075],[.002,.067,.057,.044],[.055,.066,.046,.054]],8),xt(i,o,[-.043,.061,.092],[.043,.061,.092],.012,.012,5)),t===1||t===6){J(i,o,[[.036,.084,.048,-.059],[.137,.103,.086,-.035],[.17,.106,.114],[.218,.09,.106,-.009],[.252,.049,.061,-.018]],9,.065);for(let a of pi)ft(i,o,.086*a,.169,-.013,.028,.064,.082,6,3)}else if(J(i,s,[[r?-.208:-.131,.158,.067,-.109],[.083,.116,.079,-.067],[.165,.105,.1,-.027]],8,.09),J(i,s,[[.151,.116,.127],[.215,.127,.144],[.255,.097,.113],[.279,.044,.061]],9),J(i,n,[[.155,.121,.133],[.189,.127,.143]],9).rotation.z=.055,r)for(let a of pi)J(i,s,[[-.13,.061,.073,.03,a*.138],[.055,.034,.052,.041,a*.103],[.18,.035,.047,.039,a*.09]],6)}function zm(i,t){J(i,di,[[-.073,.064,.145,.061],[-.049,.064,.145,.061]],7),J(i,t,[[-.05,.062,.141,.064],[-.023,.06,.12,.053],[.035,.037,.048]],7),J(i,di,[[-.054,.064,.026,.13],[.001,.055,.022,.093]],6)}function _v(i,t){J(i,9194022,[[.016,.138,.074,-.197],[.117,.186,.087,-.208],[.31,.169,.09,-.179],[.381,.138,.061,-.18]],8),xt(i,t===2?10957095:2379367,[-.221,.367,-.215],[.221,.367,-.215],.096,.096,8);for(let e of pi){let n=.122*e;xt(i,Oa,[n-.02,.367,-.215],[n+.02,.367,-.215],.101,.101,8),xt(i,Oa,[n,.37,-.302],[n,.055,-.258],.017,.017,4),xt(i,di,[n,.365,-.2],[n,.506,0],.024,.022,4)}}function km(i,t,e,n,s){let r=Math.hypot(e,n),o=Math.acos(Math.min(1,Math.hypot(r,s)/.6));i.rotation.set(o-Math.atan2(s,r),0,Math.atan2(e,n),"ZXY"),t.rotation.x=-2*o}function Gm(i,t=!1){let e=new fe,n=bt(e),s=bt(n),r=bt(s,0,.573,.018),[o,a]=af[i],c=i===4||i===5,l=i===6,h=i===0||i===3,u=[12087625,9918260,12943956,9720883][i%4],f=i%2?1:-1;if(J(s,o,[[.042,.17,.126],[.199,.186,.156],[.366,.22,.141,.016],[.455,.232,.115],[.518,.079,.075]],10,.03),J(s,u,[[.484,.072,.062],[.66,.067,.063]],7),J(s,a,[[.086,.072,.044,.102,-f*.11],[.265,.088,.044,.137],[.461,.079,.092,.057,f*.138],[.507,.076,.085,0,f*.102]],7),J(s,di,[[.052,.181,.143],[.137,.189,.154]],10),J(s,of,[[.082,.184,.153],[.11,.191,.157]],10),i===2||i===3?_v(s,i):J(s,a,[[l?-.172:-.389,.227,.072,l?-.204:-.276],[.081,.19,.076,-.155],[.4,.212,.064,-.096],[.501,.147,.072,-.02]],10,.1),xv(r,i,u),t){let g=bt(s,0,.26,-.33);g.rotation.z=-.42;for(let[_,[M,v]]of[[0,0],[.09,0],[-.09,0],[-.048,-.078],[.048,-.078],[0,.077]].entries())xt(g,_%2?di:11036978,[M,-.42+.04*(_%3),v],[M,.44-.025*_,v],.05,.044,6);for(let _ of pi)xt(g,Oa,[0,_*.19-.018,0],[0,_*.19+.018,0],.146,.146,10),xt(s,Oa,[_*.116,.45,-.33],[_*.128,.49,.038],.021,.021,5)}let d=bt(n,0,.094);if(l)Oe(n,2642025,[[-.39,.172,.07,.12],[-.27,.298,.164,.143],[.249,.285,.157,.129],[.32,.196,.1,.132]],9),J(d,o,[[-.215,.222,.223],[-.124,.251,.245],[.026,.167,.14]],9);else{let g=c?-.789:-.686;J(d,o,[[g,.271,.267,.029],[-.429,.236,.253,.046],[-.172,.219,.182,.026],[.014,.175,.136]],12,.09),J(d,a,[[g+.019,.275,.27,.03],[g+.067,.27,.271,.031]],12,.09)}let m;h&&(m=bt(e),xt(m,di,[0,0,0],[0,1.58,0],.02,.024,6),xt(m,of,[0,1.48,0],[0,1.56,0],.029,.03,6),ft(m,di,0,1.595,.012,.042,.063,.046,6));let x=pi.map(g=>{let _=bt(n,g*.206,.437),M=bt(_,0,-.3),v=bt(M,0,-.3);if(J(_,o,[[-.293,.081,.089],[-.088,.084,.102],[.039,.078,.073],[.057,.042,.041]],7),J(_,a,[[-.29,.085,.092],[-.241,.086,.099]],7),J(M,u,[[-.312,.032,.036],[-.129,.046,.051],[.057,.045,.045]],7),ft(v,u,0,-.012,0,.045,.069,.055,6,3),l){J(n,o,[[-.479,.112,.14,.245,g*.32],[-.234,.132,.155,.25,g*.31],[-.142,.158,.243,.16,g*.271],[.042,.103,.139,-.007,g*.14]],8),J(n,a,[[-.478,.117,.146,.245,g*.32],[-.43,.123,.149,.246,g*.32]],8);let T=bt(n,.323*g,-.37,.245),y=bt(T,0,-.273);return J(T,u,[[-.28,.042,.047],[0,.057,.068]],6),zm(y,u),{s:g,arm:_,elbow:M,shin:T,foot:y}}let b=or(n,g*.098,0,0,.448,.073);return J(b.lower,u,[[-.46,.036,.041],[-.29,.04,.041],[c?-.219:-.053,.053,.064]],7),zm(b.foot,u),{s:g,arm:_,elbow:M,stride:b}});function p(g=0,_=0,M=0){let v=c?1.14:1.24,b=l?M:g*$l*(1.25/v)+i*2.39,T=_*fi(b),y=_*cn(b),S=cn(g*2.21+i),R=l?1.146-.012*_*(1-fi(4*b)):.947-.061*T*T;n.position.set(.021*y,R,l?-.043:0),s.rotation.set(.023+.017*_+.011*S,.115*T,-.047*y),r.rotation.set(.048*cn(g*1.52+i)+.022*_*fi(2*b),.22*cn(g*.71+i)-.1*T,.018*S),d.rotation.set(-.022*y,-.148*T,.026*y),l||(d.scale.z=1+.45*_);for(let{s:w,arm:A,elbow:L,stride:F,shin:I,foot:B}of x){if(l){km(A,L,-.103*w,.392,.327),I.rotation.x=.154+.118*y*w,B.rotation.x=.199-I.rotation.x;continue}if(F.step(b+(w<0?Fa:0),v,_,R,.122,.56),h&&w<0){let P=b/$l%1,U=Math.max(0,(P-.56)/.44),G=(P<.56?1-2*P/.56:-fi(Fa*U))*_;m.rotation.x=-.215*G;let z=.02*Math.abs(cn(m.rotation.x));m.position.set(-.374,z+.11*_*cn(Fa*U),.216+v*.28*G);let O=1.084;km(A,L,m.position.x-n.position.x+.206,R+.437-m.position.y-O*fi(m.rotation.x),m.position.z+O*cn(m.rotation.x))}else A.rotation.set(.436*w*T+.023*S,0,w*.188,"ZXY"),L.rotation.x=-.22-.151*_+.08*w*y}}return p(),{root:e,pose:p}}function cf(i=0,t=!1){return Gm(i%6,t)}function Vm(){let i=new fe,t=ui("unladen",0),e=Gm(6);t.root.scale.setScalar(1/.975),i.add(t.root,e.root);function n(s=0,r=0){let o=s*$l*1.25/1.06;t.pose(o,s,r,0),e.pose(s,r,o)}return n(),{root:i,pose:n}}function yv(i,t){let[e,n]=af[(t+1)%6],s=8602657,r=bt(i,0,.21,-.055);for(let o of pi){let a=o*.367;J(r,e,[[-.39,.047,.438,0,a],[-.057,.068,.459,0,a],[.123,.086,.406,0,o*.269],[.264,.061,.302,0,o*.18]],7),J(r,n,[[-.372,.058,.444,0,a],[-.319,.058,.449,0,a]],8),J(r,of,[[-.195,.132,.276,0,o*.426],[.167,.17,.367,0,o*.418]],8,.045),J(r,Oa,[[.147,.18,.37,0,o*.418],[.2,.176,.369,0,o*.418]],8),ft(r,e,o*.423,.217,0,.18,.126,.346,7,4);for(let c of pi){let l=c*.158;xt(r,s,[o*.545,-.179,l],[o*.575,.206,l],.024,.027,4),xt(r,s,[o*.575,.206,l],[o*.427,.345,l],.027,.023,4),xt(r,s,[o*.427,.345,l],[o*.049,.342,l],.024,.024,4)}}return r}function Mv(i,t){let e=bt(i,0,.022,.55);Oe(e,t,[[-.1,.242,.307],[.134,.221,.284,.064],[.304,.185,.217,.071],[.472,.147,.162,.024],[.543,.115,.11,-.041]],8),J(e,t,[[-.161,.141,.15,.397],[.024,.166,.212,.445],[.201,.126,.144,.579],[.411,.104,.128,.617],[.629,.094,.116,.628],[.832,.089,.092,.742],[.953,.078,.073,.808]],9),J(e,di,[[.033,.169,.217,.448],[.094,.165,.201,.49]],8);let n=bt(e,0,.051,.656);J(n,16168244,[[-.159,.062,.06,.044],[-.128,.058,.052,.04],[-.073,.033,.039,.037],[-.012,.013,.013,.01]],6);let s=bt(e,0,.915,.802);Oe(s,t,[[-.14,.074,.069],[-.056,.104,.124],[.043,.114,.117,.012],[.159,.073,.087,.033],[.311,.088,.079,.053],[.375,.054,.049,.051]],9),Oe(s,15517581,[[.253,.089,.071,.071],[.335,.092,.073,.056],[.385,.057,.044,.058]],7),Oe(s,di,[[.198,.089,.093,.042],[.234,.091,.092,.047]],8);let r=pi.map(o=>{let a=bt(s,o*.058,.056,-.087);return J(a,t,[[-.027,.027,.029],[.069,.043,.034],[.133,.008,.009,-.017]],6),ft(s,Ql,o*.103,.018,.036,.021,.023,.023,5,3),ft(s,Ql,o*.064,-.037,.369,.013,.009,.011,4,3),xt(s,di,[o*.109,.046,-.072],[o*.117,-.066,.046],.013,.018,4),xt(s,di,[o*.117,-.066,.046],[o*.073,-.089,.216],.018,.014,4),{ear:a,s:o}});return(o,a,c)=>{e.rotation.set(.048+.044*cn(o*1.29)+.103*c*cn(2*a),.085*fi(o*1.33),.045*c*cn(a)),s.rotation.set(.157-.069*c*cn(2*a),.092*fi(o*1.76),0),n.rotation.set(-.35+.163*c*fi(2*a),0,.278*c*cn(a));for(let{ear:l,s:h}of r)l.rotation.set(-.53+.13*fi(3.13*o+h),0,-h*.55)}}function lf(i=0){let t=new fe,e=bt(t),n=bt(e),s=[12944194,9983794,14657127,12679737][i%4],r=[9786149,7420713,12090947,9324576][i%4];Oe(n,s,[[-.826,.093,.157,.012],[-.711,.231,.322,.016],[-.556,.295,.379,.014],[-.186,.356,.413,.023],[.186,.335,.439,.052],[.461,.269,.392,.021],[.631,.208,.332,.05],[.748,.113,.211,.024]],10),J(n,s,[[.183,.296,.526,-.089],[.342,.228,.413,-.091],[.549,.152,.252,-.098],[.689,.072,.126,-.142],[.709,.039,.063,-.143]],9);let o=yv(n,i),a=Mv(n,s),c=bt(n,0,.116,-.749);J(c,s,[[-.6,.024,.023,-.157],[-.388,.033,.031,-.162],[-.124,.038,.045,-.104],[.041,.051,.047]],5),J(c,r,[[-.817,.015,.016,-.24],[-.697,.057,.055,-.197],[-.515,.037,.036,-.159]],6);let l=[];for(let u of pi)for(let f of pi){let d=or(e,u*.161,0,f*.527,.655,.079,-1),{upper:m,lower:x,foot:p}=d,g=f>0?.029:.129;J(m,s,[[-.719,.054,.062],[-.614,.074,.082],[-.408,.068,.073,g],[-.197,.126,.173,g],[.067,.133,.16,.006],[.163,.098,.118]],7),J(x,s,[[-.674,.04,.05,.012],[-.589,.055,.054],[-.42,.041,.045],[-.151,.054,.057],[.035,.069,.069]],6),J(p,r,[[-.079,.081,.133,.056],[-.046,.078,.119,.047],[.028,.051,.055,.012]],7),l.push({limb:d,offset:(f<0?.42:0)+(u<0?Fa:0)})}function h(u=0,f=0){let d=u*$l*.6944444444444444+2.19*i,m=1.365-f*(.036+.052*fi(2*d+.42));e.position.set(0,m,-.285),n.rotation.set(.028*f*fi(2*d),0,.091*f*cn(d+.2)),o.rotation.z=.061*f*cn(d-.32),c.rotation.set(.134+.115*cn(2.84*u+i),0,.237*cn(u*3.54+i)+.1*f*cn(d)),a(u+i,d,f);for(let{limb:x,offset:p}of l)x.step(d+p,1.8,f,m,.168,.595)}return h(),{root:t,pose:h}}var{sin:Li,cos:ka,PI:za}=Math,gi=3744027,mi=7880746,cr=11494197,th=6504485,po=15312979,eh=12401703,ih=1271653,lr=16770745;function nh(i,t){let e=[],n=[],s=[],r=new It;function o(u,f){return r.setHex(f).toArray(n,n.length),e.push(...u)/3-1}function a(u,f,d,m=!1){for(let x=0;x<u.length-(m?0:1);x++){let p=(x+1)%u.length,g=o(u[x],d),_=o(u[p],d),M=o(f[p],d),v=o(f[x],d);s.push(g,_,M,g,M,v)}}function c(u,f,d,m,x=d,p=5){let g=new N(...f).sub(new N(...u)).normalize(),_=new N(0,1,0);Math.abs(g.y)>.9&&_.set(1,0,0),_.cross(g).normalize();let M=new N().crossVectors(g,_),v=(y,S)=>Array.from({length:p},(R,w)=>{let A=2*za*w/p;return new N(...y).addScaledVector(_,S*ka(A)).addScaledVector(M,S*Li(A)).toArray()}),b=v(u,d),T=v(f,x);a(b,T,m,!0);for(let y of[b.reverse(),T]){let S=y.map(R=>o(R,m));for(let R=1;R<p-1;R++)s.push(S[0],S[R],S[R+1])}}function l(u,f,d,m,x,p,g){let _=b=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([T,y])=>[u+T*m/2,f+b,d+y*p/2]),M=_(-x/2),v=_(x/2);a(M,v,g,!0),a(v.slice(0,2),v.slice(2).reverse(),g),a(M.slice(2).reverse(),M.slice(0,2),g)}function h(){let u=new xe;u.setAttribute("position",new Xt(e,3)),u.setAttribute("color",new Xt(n,3)),u.setIndex(s),u.computeVertexNormals();let f=new jt(u,t);return i.add(f),f}return{strip:a,rod:c,box:l,finish:h}}function vv(i,t){let e=t?.57:.36,n=t?.69:.58,s=[-1,-.96,-.87,-.74,-.55,-.32,0,.32,.55,.74,.87,.96,1],r=(c,l)=>s.map(h=>{let u=h<0,f=Math.abs(h)**3,d=n*(1-Math.abs(h)**(t?2.45:2.08))**(u?.48:.76),m=e+(u&&t?.53:.23)*f;return[c*(.012+d*(.79+.24*l*l+.36*l*(1-l))),l*m,h*(1.68+.31*l)]}),o=t?eh:ih;for(let c of[-1,1]){let l=r(c,-.08);for(let[u,f]of[[.11,gi],[.26,mi],[.3,gi],[.45,cr],[.49,mi],[.62,8732714],[.71,gi],[.81,po],[.965,o],[1.015,16763760]]){let d=r(c,u);i.strip(l,d,f),l=d}let h=l.map(([u,f,d])=>[.88*u,f,d]);i.strip(l,h,po),i.strip(h,r(c,.71).map(([u,f,d])=>[.86*u,f,d]),mi)}let a=r(1,.71);for(let c=0;c<8;c++){let l=h=>a.map(([u,f,d])=>[u*(h/4-1)*.86,f,d]);i.strip(l(c),l(c+1),c%2?12286016:13799760)}for(let c of[-1,1]){let l=c<0&&t?1.12:e+.24;if(i.rod([0,.02,1.67*c],[0,l,1.99*c],.044,mi),i.rod([0,l,1.99*c],[0,l+.11,1.95*c],.05,po,.06),!t&&c<0)continue;let h=t?.59:.43;i.rod([c*.26,.91,-.79],[c*h,.31,-1.56],.03,mi),i.rod([c*h,.31,-1.56],[c*(h+.09),.02,-1.86],.045,cr,.087)}if(t){i.box(0,.67,-1.32,.62,.28,.49,mi),i.box(0,.83,-1.32,.7,.07,.59,po),i.box(0,.89,-1.32,.66,.055,.54,eh),i.box(0,.55,-.89,.81,.068,.36,cr),i.box(0,.69,-1.07,.15,.23,.018,gi),i.box(0,.48,.75,.59,.1,.76,gi);for(let c=-2;c<=2;c++)i.box(.11*c,.537,.75,.087,.033,.69,cr);for(let c of[-1,1]){for(let l of[-1.41,-1.21])i.box(c*.315,.69,l,.02,.15,.13,gi);for(let l of[-.59,-.365])i.rod([c*.33,.43,l],[c*.33,.59,l],.086,13733206,.105,7),i.rod([c*.33,.59,l],[c*.33,.68,l],.105,lr,.05,7),i.rod([c*.33,.68,l],[c*.33,.71,l],.048,mi,.037,7);for(let l of[-.76,.86])i.rod([c*.61,.53,l],[c*.61,.7,l],.031,mi),i.rod([c*.61,.65,l-.098],[c*.61,.65,l+.098],.024,po)}}else{for(let c of[-.5,.57]){i.box(0,.325,c,.99,.06,.18,15577704);for(let l of[-1,1])i.rod([l*.52,.32,c-.16],[l*.52,.44,c-.16],.036,mi)}i.box(0,.42,-1.2,.65,.055,.49,cr);for(let c=0;c<5;c++){let l=-1.38+c*.08;i.rod([-.27,.49,l],[-.07,.49,l],.054,9600084),i.rod([-.255,.53,l],[-.21,.53,l],.039,lr)}}}var bv=new N(0,1,0),hf=new N;function Hm(i,t,e,n,s=e){let r=nh(i,t);r.rod([0,0,0],[0,1,0],e,n,s,5);let o=r.finish();return(a,c)=>{o.position.copy(a),hf.subVectors(c,a),o.scale.y=hf.length(),o.quaternion.setFromUnitVectors(bv,hf.normalize())}}function uf(i,t,e,n,s,r,o,a,c,l=!1){let h=o/2,u=ka(a),f=Li(a),d=c?eh:ih,m=(w,A,L)=>[w*u+L*f,A,n+L*u-w*f];e.rod([0,.34,l?1.09:n],[0,s+.3,n],l?.043:.071,mi,l?.031:.042,7),e.rod(m(-h-.14,s,.048),m(h+.14,s,.048),l?.035:.051,cr);for(let w of[-1,1])e.rod([0,s+.27,n],m(w*h,s,.048),.015,th,.015,4),!l&&(e.rod([0,s+.16,n],[w*.28,c?.9:.44,-1.43],.016,th,.016,4),e.rod([0,s+.16,n],[w*(c?.66:.53),c?.57:.36,c?-.76:-.39],.016,th,.016,4));let x=l?8:16,p=l?[0,.08,.105,.17,.19,.4,.6,.81,.83,.9,.92,1]:[0,.066,.08,.15,.164,.25,.35,.45,.55,.65,.75,.836,.85,.92,.934,1],g=p.length-1,_=new Ye(new Float32Array((x+1)*(g+1)*3),3),M=[],v=[],b=new It,T=new xe;for(let w=0;w<=g;w++)for(let A=0;A<=x;A++){let L=w*(x+1)+A,F=w===2||w===3||w===g-2||w===g-3;b.setHex(F?d:A%2?lr:15912081),b.toArray(M,3*L),A&&w&&v.push(L-x-2,L-1,L,L-x-2,L,L-x-1)}T.setIndex(v),T.setAttribute("position",_.setUsage(Ts)),T.setAttribute("color",new Xt(M,3));let y=new jt(T,t);y.frustumCulled=!1,i.add(y);let S=[-1,1].map(w=>({tack:new N(w*(l?.38:.51),c?.57:.36,l?1.34:-.35),connect:Hm(i,t,.014,th)})),R=new N;return(w,A,L)=>{let F=L*(l?.69:.87),I=(.21+.096*A+.032*Li(2*w+n))*(1-F);for(let B=0;B<=g;B++){let P=p[B],U=Li(za*P);for(let G=0;G<=x;G++){let z=2*G/x-1,O=Li(5*w+n+3*z-7*P)*(.025+.032*L)*P,q=z*h*(1-.09*P+.048*U),Q=s-r*P*(1-F)+(.1*(1-z*z)+O)*P*(1-F),at=.065+r*I*(U*(1-.45*z*z)+P*(.07-.25*z*z))+(G%2?.023:0)*U+O;_.setXYZ(B*(x+1)+G,q*u+at*f,Q,n+at*u-q*f)}}_.needsUpdate=!0,T.computeVertexNormals();for(let B=0;B<2;B++)S[B].connect(S[B].tack,R.fromBufferAttribute(_,g*(x+1)+B*x))}}function Ba(i,t,e,n,s,r,o,a=!1){let c=(M,v,b)=>[t+r*M,e+r*v,n+r*b],l=(M,v,b,T=0)=>Array.from({length:7},(y,S)=>c(v*Li(2*za*S/7),M,T+b*ka(2*za*S/7))),h=l(0,.196,.168),u=l(.18,.149,.112),f=l(.232,.149,.112),d=l(.47,.22,.141),m=l(.556,.082,.08),x=l(.642,.127,.144,-.016),p=l(.747,.132,.148),g=l(.754,.164,.174),_=l(.838,.109,.131);i.strip(h,u,s,!0),i.strip(u,f,mi,!0),i.strip(f,d,s,!0),i.strip(d,m,s,!0),i.strip(m,x,gi,!0),i.strip(x,p,12680010,!0),i.strip(p,g,o,!0),i.strip(g,_,o,!0),i.strip(_,l(.875,.012,.012),o,!0),i.rod(c(0,.86,0),c(0,.878,0),.028*r,o);for(let M of[-1,1])i.rod(c(M*.157,.448,0),c(M*.176,.373,-.038),.073*r,s,.086*r),a||i.rod(c(M*.176,.373,-.038),c(M*.225,.161,-.213),.064*r,12022338,.042*r)}function Sv(i,t){let e=[];for(let r of[-.5,.57])for(let o of[-1,1]){let a=nh(i,t),c=o*r>0;Ba(a,0,0,0,c?11225124:ih,.56,c?lr:gi,!0);let l=a.finish();l.position.set(.248*o,.35,r);let h=nh(i,t);h.rod([-.39,0,0],[.65,0,0],.022,cr,.027),h.box(.82,0,0,.37,.11,.041,po);let u=h.finish();u.position.set(.52*o,.42,r-.16);let f=[-1,1].map(d=>({i:d,connect:Hm(i,t,.041,12680010,.026)}));e.push({body:l,oar:u,side:o,z:r,arms:f})}let n=new N,s=new N;return(r,o)=>{for(let{body:a,oar:c,side:l,z:h,arms:u}of e){let f=3.7*r+h*.13,d=o*Li(f),m=.335+.142*o*ka(f);c.rotation.set(0,(l<0?za:0)+l*.54*d,-m,"YXZ"),a.rotation.x=.37*d-.09;for(let{i:x,connect:p}of u)n.set(.099*x*l,.209,-.021).applyQuaternion(a.quaternion).add(a.position),s.set(-.285+.06*x,0,0).applyQuaternion(c.quaternion).add(c.position),p(n,s)}}}function Wm(i){let t=i==="ship",e=new fe,n=new fe;e.add(n);let s=new pe({vertexColors:!0,side:Fe,roughness:.88}),r=nh(n,s),o=[];vv(r,t),t?(o.push(uf(n,s,r,-.19,3.04,1.97,2.67,-.46,t)),o.push(uf(n,s,r,1.68,1.95,1.04,1.26,-.27,t,!0)),Ba(r,.43,.423,.04,ih,.39,lr),Ba(r,-.43,.44,.77,eh,.39,gi),Ba(r,-.07,.58,-.92,lr,.39,gi)):(o.push(uf(n,s,r,.09,2.77,1.68,2.27,.39,t)),o.push(Sv(n,s)),Ba(r,.08,.45,-1.23,lr,.73,gi)),r.finish();function a(c=0,l=1,h=0){let u=c*(t?.89:1.13),f=.55+.45*l+1.9*h;n.position.y=.045*f*Li(2.4*u),n.rotation.x=.038*f*Li(2.4*u+.9),n.rotation.z=.074*f*ka(1.84*u)+.024*Li(3.2*u);for(let d of o)d(u,l,h)}return a(0),{root:e,pose:a}}var{sin:qe,cos:is,PI:Xm}=Math,Se=i=>{let t=qe(i*32.415+10.618)*71941.7;return t-Math.floor(t)},Es=(i,t)=>i-t*Math.floor(i/t);function mo(i,t,e,n,s){let r=i.createLinearGradient(0,t,0,t+e);s.forEach((o,a)=>r.addColorStop(a/(s.length-1),o)),i.fillStyle=r,i.fillRect(0,t,n,e)}function hr(i,t,e,n,s,r,o=0){i.save(),i.translate(t,e),i.rotate(o),i.scale(n,s);let a=i.createRadialGradient(0,0,0,0,0,1);a.addColorStop(0,r),a.addColorStop(1,r.slice(0,7)+"00"),i.fillStyle=a,i.fillRect(-1,-1,2,2),i.restore()}function ss(i,t,e,n,s,r,o=0){i.fillStyle=r,i.beginPath(),i.ellipse(t,e,n,s,o,0,2*Xm),i.fill()}function Tv(i,t,e,n,s,r){let o=s%2?"#414d29":"#585b2d",a=n*(Se(s)-.5)*.24;if(i.save(),i.translate(t,e),i.lineWidth=n*.066,i.strokeStyle="#604b32",i.beginPath(),i.moveTo(0,0),i.quadraticCurveTo(a*.12,-n*.54,a,-n*.88),i.stroke(),r)for(let c=0;c<14;c++){let l=c/13*Xm,h=is(l)*n*(.39+.22*Se(s+c)),u=n*(.33-.58*qe(l))*(1+Se(c)*.45);i.fillStyle=c%3?o:"#888942",i.beginPath(),i.moveTo(a,-n*.87),i.quadraticCurveTo(a+.58*h,-n*1.1,a+h,-n*.9+u),i.quadraticCurveTo(a+.5*h,-n*.96,a,-n*.84),i.fill()}else for(let c=0;c<36;c++){let l=(Se(c+s*4)-.5)*n*.85,h=Se(c+33+s)*n*.39;ss(i,a+l,-n*.67-h+l*l/n*.46,n*.175,n*.145,c%2?o:"#727747")}i.restore()}function wv(i,t,e,n,s){let{w:r,h:o,mode:a,sea:c,storm:l,leg:h}=t,u=r*.23;mo(i,0,o,r,l?["#172437","#54677a","#aaa7a0","#293942"]:e?["#487d96","#f8ca87","#ffdfab","#ae633a"]:["#528bb0","#bad8e0","#fae6b5","#ede4c2"]),l||(hr(i,u,o*.237,o*.54,o*.48,"#ffe7a4be"),ss(i,u,o*.237,o*.058,o*.058,"#fff9d9"),hr(i,u,o*.237,o*.2,o*.2,"#fff8cdba"));for(let d=0;d<44;d++){let m=r*Se(d+20),x=o*Se(d+52)*.34,p=o*(.05+Se(d+76)*.23);hr(i,m,x,p,p*(l?.46:.09),l?d%4?"#152235a5":"#bec2bf80":"#fff2d875",.04*qe(d))}let f=l?["#4e5864","#445462","#354957"]:e?["#ce9077","#b47652","#a55f35"]:["#8e9ba3","#607e7d","#455f51"];for(let d=0;d<3;d++){let m=s-o*(c?.025:.03)*(3-d),x=o*(c?a==="boat"?.16:.085:.2),p=Math.ceil(r/1.5),g=s;for(let _=0;_<=p;_++){let M=_/p,v=M*12+6.6*d+h*.41,b=.38+.21*qe(v)+.17*qe(v*1.75)+.067*is(5.1*v)+.043*qe(11.6*v)+.018*is(38*v)+.018*Se(_+d);e&&(b=Math.min(b,.53+.01*is(29*v)));let T=c&&a==="ship"?Math.max(0,Math.abs(M-.43)*3-.49):1,y=s-(s-m+b*x)*T,S=M*r;i.fillStyle=f[d],i.fillRect(S,y,r/p+1,s-y+2),y<g&&(i.fillStyle=e?"#ffd59936":"#eacfa020",i.fillRect(S,y,1,Math.min((g-y)*4,s-y))),g=y}mo(i,s-o*.32,o*.32,r,[l?"#839cb500":"#ffdfaa00",l?"#c3d1ca31":"#ffdeaa72"])}if(c)mo(i,s,o-s,r,l?["#274455","#436877","#142f43"]:["#205572","#338c9e","#0f526a"]);else{mo(i,s-1,o-s+1,r,e?["#c98e54","#f4c27e","#bd783f"]:["#81854a","#c0b473","#ad9160"]);for(let d=0;d<720;d++){let m=Se(d+33),x=r*Se(9*d),p=s+o*.085*m;ss(i,x,p,o*(.003+.013*m),o*.006*m,e?"#83502d3f":"#46522972")}for(let d=0;d<24;d++){let m=Se(73+d)*r,x=o*(.03+.09*Se(d+142));(!e||d<4)&&Tv(i,m,s+.038*o,x,d,e)}if(mo(i,s+.065*o,o*.49,r,e?["#e1a966","#f4c885","#b77a48"]:["#a7a060","#ddbd85","#a48d4b"]),hr(i,r*.48,o*.73,r*.9,o*.177,"#f9d59ba9"),n){mo(i,s-o*.233,o*.321,r,["#7db0b486","#499da5","#286d79","#98d5ca"]);for(let d=0;d<400;d++){let m=Se(d)*r,x=s-.23*o+qe(m/o*9)*o*.02+Se(d)*o*.018;ss(i,m,x,o*.017,o*.012,"#defbf8b0"),i.fillStyle="#cef8e941",i.fillRect(m,x,o*.003,Se(d+5)*o*.26)}}}for(let d=0;d<Math.min(24e3,r*o/7);d++)i.fillStyle=d%2?"#fff5cf11":"#241c3110",i.fillRect(Se(d+56)*r,Se(d*3)*o,1.5,1.25)}function Av(i,t){let{distance:e,w:n,h:s,units:r,angle:o,alt:a,arid:c}=t,l=e*r,h=n<600;for(let u=0;u<(h?210:680);u++){let f=Es(Se(u)*n-l*qe(o),n),d=Es(Se(u+45)*s*.48-l*is(o)*qe(a),s*.48),m=Math.abs(d/s-.18)>.105,x=(.2+Se(u+310)*.8)*s*(m?.009:.004),p=s*.544+d;if(ss(i,f,p,x*1.7,x*.47,m?"#68412262":"#6a452748"),m&&u%5===0)if(c)ss(i,f-x*.5,p-x*.54,x,x*.75,"#985f3e"),ss(i,f-x*.84,p-x*.97,x*.69,x*.39,"#dda969");else{i.lineWidth=Math.max(.6,x*.37),i.strokeStyle=u%2?"#777835":"#465327",i.beginPath();for(let g=-1;g<2;g++)i.moveTo(f,p),i.lineTo(f+g*x,p-x*(2+is(g+u)));i.stroke()}}}function Ev(i,t,e){let{t:n,w:s,h:r,storm:o,motion:a}=t,c=s>530?900:360;for(let l=0;l<c;l++){let h=Se(l*.52),u=h*h,f=Es(Se(l+86)-n*(.019+u*.087)*(.56+a),1),d=f*s,m=e+(r-e)*u,x=Math.abs(.23-f)<.03+h*.115,p=n*(1.9+Se(l))+l,g=r*u*(.011+.058*Se(l+45))+.6,_=qe(p);i.globalAlpha=.44+.34*_,ss(i,d,m+_*g*.12,g,Math.max(.5,g*(o?.145:.065)),x&&!o?"#fff3ba":l%3?"#98dadd98":"#092e5075",_*(o?.18:.064))}i.globalAlpha=1}function qm(i){let t=i(),e;return function(s,r){let{w:o,h:a,mode:c,sea:l,storm:h,leg:u,route:f}=r,d=a*(l?.453:.47),m=f==="exodo"||f==="abraao"&&u<4,x=f==="exodo"&&u===2,p=[o,a,c,m,x,h,f].join(".");if(e!==p&&(e=p,t.width=o,t.height=a,wv(t.getContext("2d"),r,m,x,d)),s.drawImage(t,0,0),l?Ev(s,r,d):Av(s,{...r,arid:m}),!h)for(let g=0;g<4;g++){let _=Es(r.t*.026+g*.034+.68,1.16)-.08,M=_*o,v=a*(.17+.035*qe(_*8+g*2.7)),b=a*(.011+g*.002),T=b*qe(r.t*4.2+g);s.strokeStyle="#342d297d",s.lineWidth=Math.max(.75,b*.16),s.beginPath(),s.moveTo(M-b,v-T),s.quadraticCurveTo(M-.46*b,v-.4*b,M,v),s.quadraticCurveTo(M+.46*b,v-.4*b,M+b,v-T),s.stroke()}}}function ff(i,t,e){let n=is(i.angle),s=qe(i.angle);return[i.x+i.units*(t*n+e*s),i.y+i.units*qe(i.alt)*(e*n-t*s)]}function Ym(i,t){let{cast:e,units:n,angle:s,alt:r,sea:o}=t,a=Math.atan2(is(s)*qe(r),qe(s));for(let c of e){let[l,h]=ff(t,c.x,c.z),u=c.length*n,f=qe(r),d=u*Math.hypot(qe(s),is(s)*f);hr(i,l+n*.16,h+n*.04,d+n*.48,n*(o?.28:.15),o?"#053c48ef":"#3e210edb",a),hr(i,l,h,d+n*.19,n*.083,"#2a1c17df",a)}}function Zm(i,t){let{w:e,h:n,sea:s,storm:r,motion:o,overview:a,t:c,units:l}=t;if(s){for(let h=0;h<(a?80:255);h++){let u=Es(c*(.37+r*.16)+Se(h+46),1),f=h%2?1:-1,d=1.94-u*(o?5.25:3.85),m=(.46+.33*Se(h+1))*Math.min(1,u*7)+u*u*o*.94;if(f*qe(t.angle)>0&&d>-2.04)continue;let[x,p]=ff(t,m*f,d);if(p<t.y-l*.04&&Math.abs(x-t.x)<l*.8)continue;i.globalAlpha=.77*(1-u)*(.32+.68*o);let g=l*(.012+.051*Se(h));ss(i,x,p+g*qe(c*4+h),g*2.35,g*.47,"#ddfffc",qe(h+c)*.12)}if(r){i.globalAlpha=.48,i.strokeStyle="#dbf0f3",i.lineWidth=a?.7:1.15,i.beginPath();for(let h=0;h<(a?28:215);h++){let u=e*Es(Se(h+9)-c*.64,1),f=n*Es(Se(h+37)+c*1.63,1);i.moveTo(u,f),i.lineTo(u-l*.074,f+l*.13)}i.stroke()}i.globalAlpha=1}else if(o){for(let h=0;h<16;h++){let u=t.cast[h%t.cast.length],f=Es(c*.84+h*.731,1),[d,m]=ff(t,u.x+.31*qe(h),u.z-f*.94),x=l*(.2+.63*f);i.globalAlpha=.4*(1-f),hr(i,d,m-l*f*.32,x,x*.62,"#ffe4b2bc")}i.globalAlpha=1}if(!a){let h=i.createRadialGradient(e*.5,n*.45,n*.17,e*.5,n*.45,Math.hypot(e,n)*.55);h.addColorStop(0,"#1c1e2200"),h.addColorStop(1,"#0c182b69"),i.fillStyle=h,i.fillRect(0,0,e,n)}}var Rv=Uint8ClampedArray.from({length:4096},(i,t)=>{let e=t/1024,n=e<=.55?e:1-.45/(1+(e-.55)/.45);return 255*(n<=.0031308?12.92*n:1.055*n**(1/2.4)-.055)}),df=i=>Rv[Math.min(4095,Math.max(0,i*1024))|0],pf=Float32Array.from({length:256},(i,t)=>t<11?t/3294.6:((t/255+.055)/1.055)**2.4),rs=9;function sh(i){let t=i.getContext("2d"),e=new Kt,n=new Kt,s=new te,r=new N,o=new WeakMap,a,c,l,h,u=new Float64Array(0),f,d,m;function x(b,T){let y=Math.min(globalThis.devicePixelRatio||1,1.5,Math.sqrt(48e4/(b*T)),1200/Math.max(b,T)),S=Math.max(1,Math.round(b*y)),R=Math.max(1,Math.round(T*y));l&&a===S&&c===R||(i.width=a=S,i.height=c=R,h=new Float64Array(a*c),l=t.createImageData(a,c))}function p(b){if(!b?.image?.width||!i.ownerDocument)return null;if(!o.has(b)){let{width:T,height:y}=b.image,S=i.ownerDocument.createElement("canvas");S.width=T,S.height=y;let R=S.getContext("2d",{willReadFrequently:!0}),w=[];for(let A=1;A<=32&&A<=Math.min(T,y);A*=2){let L=Math.floor(T/A),F=Math.floor(y/A);R.drawImage(b.image,0,0,L,F),w.push(R.getImageData(0,0,L,F))}o.set(b,w)}return o.get(b)}function g(b,T,y){let{position:S,normal:R,color:w,uv:A}=b.attributes,L=T.color,F=T.emissive,I=T.emissiveIntensity??1,B=T.metalness||0,P=1-(T.roughness??1);f=(F?.r||0)*I,d=(F?.g||0)*I,m=(F?.b||0)*I;let U=w&&T.vertexColors,G=e.elements;u.length<(S.count+2)*rs&&(u=new Float64Array((S.count+2)*rs));for(let z=0,O=0;z<S.count;z++,O+=rs){let q=S.getX(z),Q=S.getY(z),at=S.getZ(z),W=1/(G[3]*q+G[7]*Q+G[11]*at+G[15]||1e-10);u[O]=(1+(G[0]*q+G[4]*Q+G[8]*at+G[12])*W)*a/2,u[O+1]=(1-(G[1]*q+G[5]*Q+G[9]*at+G[13])*W)*c/2,u[O+2]=(G[2]*q+G[6]*Q+G[10]*at+G[14])*W,u[O+3]=W,r.fromBufferAttribute(R,z).applyNormalMatrix(s),(T.side===Ge||T.side===Fe&&r.z<0)&&r.negate();let lt=Math.max(0,-.49*r.x+.7*r.y+.52*r.z),pt=Math.max(0,.85*r.x+.47*r.y-.24*r.z),Pt=T.isMeshBasicMaterial?1:.39+.15*r.y+.87*lt+.36*pt,gt=Math.max(0,-.32*r.x+.43*r.y+.844*r.z)**32+.65*Math.max(0,.723*r.x+.18*r.y+.667*r.z)**24,Dt=P*(.26+2.3*B)*gt,Wt=Pt*(1-.31*B)+Dt*B,Lt=Dt*(1-.62*B)+.21*B*pt*pt;u[O+4]=(L.r*(U?w.getX(z):1)*Wt+Lt)*W,u[O+5]=(L.g*(U?w.getY(z):1)*Wt+Lt)*W,u[O+6]=(L.b*(U?w.getZ(z):1)*Wt+Lt)*W,y&&(u[O+7]=A.getX(z)*W,u[O+8]=(T.map.flipY?1-A.getY(z):A.getY(z))*W)}}function _(b,T,y,S,R,w){let A=u,L=[],F=y,I=A.length-2*rs;for(let B of[b,T,y]){let P=A[B+3]<=0||A[B+2]<-1;if(P!==(A[F+3]<=0||A[F+2]<-1)){let U=(-1-A[F+2])/(A[B+2]-A[F+2]);for(let G=0;G<rs;G++)A[I+G]=A[F+G]+U*(A[B+G]-A[F+G]);A[I+2]=-1,L.push(I),I+=rs}P||L.push(B),F=B}for(let B=2;B<L.length;B++)M(L[0],L[B-1],L[B],S,R,w)}function M(b,T,y,S,R,w){let A=u,L=A[b],F=A[b+1],I=A[T],B=A[T+1],P=A[y],U=A[y+1],G=(I-L)*(U-F)-(B-F)*(P-L),z=G>0!==R;if(Math.abs(G)<.001||S===jn&&z||S===Ge&&!z)return;let O=Math.max(0,Math.ceil(Math.min(L,I,P)-.5)),q=Math.min(a-1,Math.max(L,I,P)-.5),Q=Math.max(0,Math.ceil(Math.min(F,B,U)-.5)),at=Math.min(c-1,Math.max(F,B,U)-.5);if(q<O||at<Q)return;let W;if(w){let Wt=A[b+7]/A[b+3],Lt=A[b+8]/A[b+3],zt=(A[T+7]/A[T+3]-Wt)*(A[y+8]/A[y+3]-Lt)-(A[y+7]/A[y+3]-Wt)*(A[T+8]/A[T+3]-Lt),Ut=Math.abs(zt/G)*w[0].width*w[0].height,j=Math.max(0,Math.round(.5*Math.log2(Ut)));W=w[Math.min(w.length-1,j)]}let lt=(B-U)/G,pt=(P-I)/G,Pt=(U-F)/G,gt=(L-P)/G,Dt=l.data;for(let Wt=Q;Wt<=at;Wt++){let Lt=(O+.5-P)*lt+(Wt+.5-U)*pt,zt=(O+.5-P)*Pt+(Wt+.5-U)*gt;for(let Ut=O,j=Wt*a+Ut;Ut<=q;Ut++,j++,Lt+=lt,zt+=Pt){let ct=1-Lt-zt;if(Lt<-1e-7||zt<-1e-7||ct<-1e-7)continue;let mt=Lt*A[b+2]+zt*A[T+2]+ct*A[y+2];if(mt<-1||mt>1||mt>=h[j])continue;h[j]=mt;let At=1/(Lt*A[b+3]+zt*A[T+3]+ct*A[y+3]),_t=(Lt*A[b+4]+zt*A[T+4]+ct*A[y+4])*At,Gt=(Lt*A[b+5]+zt*A[T+5]+ct*A[y+5])*At,Bt=(Lt*A[b+6]+zt*A[T+6]+ct*A[y+6])*At;if(W){let Zt=(Lt*A[b+7]+zt*A[T+7]+ct*A[y+7])*At,Jt=(Lt*A[b+8]+zt*A[T+8]+ct*A[y+8])*At,se=4*(Math.floor((Zt-Math.floor(Zt))*W.width)+Math.floor((Jt-Math.floor(Jt))*W.height)*W.width);_t*=pf[W.data[se]],Gt*=pf[W.data[se+1]],Bt*=pf[W.data[se+2]]}Dt[4*j]=df(_t+f),Dt[4*j+1]=df(Gt+d),Dt[4*j+2]=df(Bt+m),Dt[4*j+3]=255}}}function v(b,T){l||x(i.width,i.height),l.data.fill(0),h.fill(1/0),b.updateMatrixWorld(),T.updateMatrixWorld(),b.traverseVisible(y=>{if(!y.isMesh||!y.layers.test(T.layers))return;let{geometry:S,material:R}=y;S.attributes.normal||S.computeVertexNormals(),n.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld),e.multiplyMatrices(T.projectionMatrix,n),s.getNormalMatrix(n);let w=n.determinant()<0,A=S.index?.array,L=A?.length??S.attributes.position.count;function F(I,B,P){if(!I?.visible||I.opacity===0)return;let U=S.attributes.uv&&p(I.map);g(S,I,U);let G=S.drawRange;P=Math.min(P,G.start+G.count,L);for(let z=Math.max(B,G.start);z+2<P;z+=3){let O=(A?A[z]:z)*rs,q=(A?A[z+1]:z+1)*rs,Q=(A?A[z+2]:z+2)*rs,at=u[O+3]<=0||u[O+2]<-1,W=u[q+3]<=0||u[q+2]<-1,lt=u[Q+3]<=0||u[Q+2]<-1;at&&W&&lt||(at||W||lt?_(O,q,Q,I.side,w,U):M(O,q,Q,I.side,w,U))}}if(Array.isArray(R))for(let I of S.groups)F(R[I.materialIndex],I.start,I.start+I.count);else F(R,0,L)}),t.putImageData(l,0,0)}return{setSize:x,render:v,dispose(){l=h=u=null}}}var{cos:mf,sin:Km,PI:Cv}=Math;function Iv(i,t){let e=new fe,n=[],s=new pe({roughness:.88,vertexColors:!0,side:Fe}),r=i==="boat"||i==="ship";function o(u,f,d,m=.36,x=1){let{object:p,pose:g}=r?{object:u.root,pose:u.pose}:ar(u,s,3);e.add(p),p.position.set(f,0,d),p.scale.setScalar(x),n.push({pose:g,x:f,z:d,length:m,scale:x})}let a=(u,f,d,m)=>o(cf(u),f,d,.38,m);function c(u,f,d,m){let x=ui(u,f),p=u==="sheep",g=p?.64:1.06;o({root:x.root,pose(_,M){x.pose(f*2.15+_*2*Cv*1.25/g,_,M,0)}},d,m,p?.52:.94)}let l=4.4,h=2;return r?(o(Wm(i),0,0,2.1),l=5.1,h=i==="ship"?3.45:3.1):i==="caravan"?(a(0,-.34,3.54),o(lf(0),.32,1.14,1.42),a(4,-.92,-.31),o(lf(1),0,-2.16,1.42),l=8.6,h=2.77):i==="exodus"?(a(0,-.52,2.42),a(4,.59,1.68),a(1,-1.23,.87,.7),c("sheep",1,-.28,.65),a(2,.97,-.21),a(5,-.87,-.57),c("sheep",2,.02,-1.22),c("sheep",3,.97,-1.87),a(3,-.89,-2.25),l=6.9,h=2.3):i==="pack"?(a(3,0,1.98),a(1,-.76,.94),c("donkey",1,.44,.03),a(2,-.54,-1.12),a(0,.37,-1.92),l=5.6):i==="ascent"||i==="descent"?(a(3,-.24,.72),o(cf(1,i==="ascent"),.31,-.68),l=3.45):i==="colt"?(o(Vm(),-.25,.26,.95),a(1,.85,1.73),a(2,.87,-.79),a(3,-.43,-1.63),l=5.1,h=2.23):t==="jesus"?(a(0,.1,1.65),a(1,.78,.28),a(2,-.64,-.21),a(3,.19,-1.62),l=4.9):(a(3,-.12,1.29),a(2,.57,-.09),a(1,-.56,-1.36)),{group:e,cast:n,sea:r,span:l,height:h,pose(u,f,d){for(let m of n)m.pose(u/m.scale,f,d)},dispose(){e.removeFromParent();let u=new Set([s]);e.traverse(f=>{f.isMesh&&(f.geometry.dispose(),u.add(f.material))}),u.forEach(f=>f.dispose())}}}function jm(i,t){let e=()=>i.ownerDocument.createElement("canvas"),n=e(),s,r=!1,o=!1,a=0;try{let T=n.getContext("webgl2",{alpha:!0,antialias:!0});T&&(s=new ws({canvas:n,context:T,alpha:!0,antialias:!0}))}catch{}function c(){s?.dispose(),n=e(),r=!0,o=!1,a=0,s=sh(n)}s?n.addEventListener("webglcontextlost",T=>{T.preventDefault(),o=!0}):c();let l=new ri,h=new oi(-1,1,1,-1,.1,100),u=new ai(16772046,2.15),f=new ai(16768417,1.7);u.position.set(-5,8,4),f.position.set(6,5,-4),l.add(new Js(16775659,15381650,1.68),u,f);let d=i.getContext("2d"),m=t.getContext("2d"),x=qm(e),p,g,_,M,v=0;function b(T){o&&c();let{mode:y,route:S,turn:R,clock:w,storm:A,walking:L,tilt:F,scale:I}=T;g!==y+S&&(g=y+S,p?.dispose(),p=Iv(y,S),l.add(p.group),_=T.heading);let{sea:B,cast:P,height:U,span:G}=p,z=L?1:0,O=+A;p.pose(w,z,O);let q=Math.max(0,w-(M??0));M=w,L&&(v+=1.25*q);let Q=T.heading-_;_+=Math.atan2(Km(Q),mf(Q))*(L?1-Math.exp(-q*12):1);let at=t.clientWidth,W=t.clientHeight,lt=Math.min(globalThis.devicePixelRatio||1,2),pt=Math.min(lt,(r?760:1500)/Math.max(at,W,1)),Pt=Math.max(228,Math.min(r?580:1024,Math.ceil(Math.min(at,W*1.65)*pt)));a!==Pt&&(s.setSize(Pt,Pt,!1),a=Pt);function gt(Dt,Wt,Lt,zt,Ut){let j=Math.round(Ut?250*I:at*pt),ct=Ut?j:Math.round(W*pt);if(!j||!ct)return;Dt.width!==j&&(Dt.width=j),Dt.height!==ct&&(Dt.height=ct);let mt=j*.5,At=ct*(Ut?.65:B?.738:.716),_t=Ut?j*(B?.6:.73)/G:Math.min(j*.82/G,ct*(B?.65:.55)/U),Gt=G*(Ut?1.13:1.09),Bt=U*.43,Zt=_t*Gt;h.position.set(0,Bt+20*Km(zt),20*mf(zt)),h.lookAt(0,Bt,0),h.top=h.right=Gt/2,h.bottom=h.left=-Gt/2,h.updateProjectionMatrix(),p.group.rotation.y=Lt,s.render(l,h);let Jt={w:j,h:ct,x:mt,y:At,units:_t,angle:Lt,alt:zt,cast:P,sea:B,mode:y,t:w,storm:A,route:S,leg:T.leg,motion:z,distance:v,overview:Ut};Ut?Wt.clearRect(0,0,j,ct):x(Wt,Jt),Ym(Wt,Jt);let se=At-Zt/2-_t*Bt*mf(zt);Wt.drawImage(n,mt-Zt/2,se,Zt,Zt),Zm(Wt,Jt)}i.hidden||gt(i,d,_+(T.bearing||0),.63-.35*F,!0),at&&W&&gt(t,m,1.205+R,B?.235:.165,!1)}return{draw:b,get software(){return r},dispose(){p?.dispose(),s.dispose(),!r&&!o&&s.forceContextLoss()}}}var Jm={type:"change"},xf={type:"start"},Qm={type:"end"},rh=new Si,$m=new Bn,Pv=Math.cos(70*_e.DEG2RAD),nn=new N,Nn=2*Math.PI,ve={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},gf=1e-6,oh=class extends va{constructor(t,e=null){super(t,e),this.state=ve.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:vs.ROTATE,MIDDLE:vs.DOLLY,RIGHT:vs.PAN},this.touches={ONE:bs.ROTATE,TWO:bs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Ke,this._lastTargetPosition=new N,this._quat=new Ke().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ts,this._sphericalDelta=new ts,this._scale=1,this._panOffset=new N,this._rotateStart=new ut,this._rotateEnd=new ut,this._rotateDelta=new ut,this._panStart=new ut,this._panEnd=new ut,this._panDelta=new ut,this._dollyStart=new ut,this._dollyEnd=new ut,this._dollyDelta=new ut,this._dollyDirection=new N,this._mouse=new ut,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Dv.bind(this),this._onPointerDown=Lv.bind(this),this._onPointerUp=Nv.bind(this),this._onContextMenu=Gv.bind(this),this._onMouseWheel=Ov.bind(this),this._onKeyDown=Bv.bind(this),this._onTouchStart=zv.bind(this),this._onTouchMove=kv.bind(this),this._onMouseDown=Uv.bind(this),this._onMouseMove=Fv.bind(this),this._interceptControlDown=Vv.bind(this),this._interceptControlUp=Hv.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=ve.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Jm),this.update(),this.state=ve.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;nn.copy(e).sub(this.target),nn.applyQuaternion(this._quat),this._spherical.setFromVector3(nn),this.autoRotate&&this.state===ve.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Nn:n>Math.PI&&(n-=Nn),s<-Math.PI?s+=Nn:s>Math.PI&&(s-=Nn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(nn.setFromSpherical(this._spherical),nn.applyQuaternion(this._quatInverse),e.copy(this.target).add(nn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let a=nn.length();o=this._clampDistance(a*this._scale);let c=a-o;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),r=!!c}else if(this.object.isOrthographicCamera){let a=new N(this._mouse.x,this._mouse.y,0);a.unproject(this.object);let c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=c!==this.object.zoom;let l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),o=nn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(rh.origin.copy(this.object.position),rh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(rh.direction))<Pv?this.object.lookAt(this.target):($m.setFromNormalAndCoplanarPoint(this.object.up,this.target),rh.intersectPlane($m,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>gf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>gf||this._lastTargetPosition.distanceToSquared(this.target)>gf?(this.dispatchEvent(Jm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Nn/60*this.autoRotateSpeed*t:Nn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){nn.setFromMatrixColumn(e,0),nn.multiplyScalar(-t),this._panOffset.add(nn)}_panUp(t,e){this.screenSpacePanning===!0?nn.setFromMatrixColumn(e,1):(nn.setFromMatrixColumn(e,0),nn.crossVectors(this.object.up,nn)),nn.multiplyScalar(t),this._panOffset.add(nn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;nn.copy(s).sub(this.target);let r=nn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ut,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function Lv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Dv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Nv(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Qm),this.state=ve.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Uv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case vs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ve.DOLLY;break;case vs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}break;case vs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ve.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ve.PAN}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(xf)}function Fv(i){switch(this.state){case ve.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ve.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ve.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Ov(i){this.enabled===!1||this.enableZoom===!1||this.state!==ve.NONE||(i.preventDefault(),this.dispatchEvent(xf),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Qm))}function Bv(i){this.enabled!==!1&&this._handleKeyDown(i)}function zv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case bs.ROTATE:if(this.enableRotate===!1){this.state=ve.NONE;break}this._handleTouchStartRotate(i),this.state=ve.TOUCH_ROTATE;break;case bs.PAN:if(this.enablePan===!1){this.state=ve.NONE;break}this._handleTouchStartPan(i),this.state=ve.TOUCH_PAN;break;default:this.state=ve.NONE}break;case 2:switch(this.touches.TWO){case bs.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ve.TOUCH_DOLLY_PAN;break;case bs.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ve.TOUCH_DOLLY_ROTATE;break;default:this.state=ve.NONE}break;default:this.state=ve.NONE}this.state!==ve.NONE&&this.dispatchEvent(xf)}function kv(i){switch(this._trackPointer(i),this.state){case ve.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ve.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ve.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ve.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ve.NONE}}function Gv(i){this.enabled!==!1&&i.preventDefault()}function Vv(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Hv(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function _f(i,t){if(t===Lu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(t===oo||t===Ca){let e=i.getIndex();if(e===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),e=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=e.count-2,s=[];if(t===oo)for(let r=1;r<=n;r++)s.push(e.getX(0)),s.push(e.getX(r)),s.push(e.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(e.getX(r)),s.push(e.getX(r+1)),s.push(e.getX(r+2))):(s.push(e.getX(r+2)),s.push(e.getX(r+1)),s.push(e.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),i}function t0(i){let t=new Map,e=new Map,n=i.clone();return e0(i,n,function(s,r){t.set(r,s),e.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=t.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function e0(i,t,e){e(i,t);for(let n=0;n<i.children.length;n++)e0(i.children[n],t.children[n],e)}var Va=class extends Ei{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new wf(e)}),this.register(function(e){return new Af(e)}),this.register(function(e){return new Ef(e)}),this.register(function(e){return new Ff(e)}),this.register(function(e){return new Of(e)}),this.register(function(e){return new Bf(e)}),this.register(function(e){return new Cf(e)}),this.register(function(e){return new If(e)}),this.register(function(e){return new Pf(e)}),this.register(function(e){return new Lf(e)}),this.register(function(e){return new Tf(e)}),this.register(function(e){return new Df(e)}),this.register(function(e){return new Rf(e)}),this.register(function(e){return new Uf(e)}),this.register(function(e){return new Nf(e)}),this.register(function(e){return new bf(e)}),this.register(function(e){return new ah(e,de.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new ah(e,de.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new zf(e)})}load(t,e,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Qi.extractUrlBase(t);o=Qi.resolveURL(l,this.path)}else o=Qi.extractUrlBase(t);this.manager.itemStart(t);let a=function(l){s?s(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new $r(this.manager);c.setPriority(this.priority),c.setCache(this.cache),c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,o,function(h){e(h),r.manager.itemEnd(t)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,s){let r,o={},a={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===o0){try{o[de.KHR_BINARY_GLTF]=new kf(t)}catch(u){s&&s(u);return}r=JSON.parse(o[de.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new Yf(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case de.KHR_MATERIALS_UNLIT:o[u]=new Sf;break;case de.KHR_DRACO_MESH_COMPRESSION:o[u]=new Gf(r,this.dracoLoader);break;case de.KHR_TEXTURE_TRANSFORM:o[u]=new Vf;break;case de.KHR_MESH_QUANTIZATION:o[u]=new Hf;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(t,e){let n=this;return new Promise(function(s,r){n.parse(t,e,s,r)})}};function Wv(){let i={};return{get:function(t){return i[t]},add:function(t,e){i[t]=e},remove:function(t){delete i[t]},removeAll:function(){i={}}}}function Ve(i,t,e){let n=i.json.materials[t];return n.extensions&&n.extensions[e]?n.extensions[e]:null}var de={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},bf=class{constructor(t){this.parser=t,this.name=de.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let t=this.parser,e=this.parser.json.nodes||[];for(let n=0,s=e.length;n<s;n++){let r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){let e=this.parser,n="light:"+t,s=e.cache.get(n);if(s)return s;let r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t],l,h=new It(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],bn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new ai(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Kn(h),l.distance=u;break;case"spot":l=new _a(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),Di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),s=Promise.resolve(l),e.cache.add(n,s),s}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){let e=this,n=this.parser,r=n.json.nodes[t],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(e.cache,a,c)})}},Sf=class{constructor(){this.name=de.KHR_MATERIALS_UNLIT}getMaterialType(){return Ce}extendParams(t,e,n){let s=[];t.color=new It(1,1,1),t.opacity=1;let r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;t.color.setRGB(o[0],o[1],o[2],bn),t.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(t,"map",r.baseColorTexture,Pe))}return Promise.all(s)}},Tf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||n.emissiveStrength!==void 0&&(e.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},wf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(e.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(e,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new ut(r,r)}return Promise.all(s)}},Af=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},Ef=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_DISPERSION}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||(e.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Rf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(e.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(e.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},Cf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SHEEN}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];if(e.sheenColor=new It(0,0,0),e.sheenRoughness=0,e.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;e.sheenColor.setRGB(r[0],r[1],r[2],bn)}return n.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenColorMap",n.sheenColorTexture,Pe)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(e,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},If=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(e.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(e,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},Pf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_VOLUME}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(e,"thicknessMap",n.thicknessTexture)),e.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return e.attenuationColor=new It().setRGB(r[0],r[1],r[2],bn),Promise.all(s)}},Lf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_IOR}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);return n===null||(e.ior=n.ior!==void 0?n.ior:1.5,e.ior===0&&(e.ior=1e3)),Promise.resolve()}},Df=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_SPECULAR}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];e.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return e.specularColor=new It().setRGB(r[0],r[1],r[2],bn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(e,"specularColorMap",n.specularColorTexture,Pe)),Promise.all(s)}},Nf=class{constructor(t){this.parser=t,this.name=de.EXT_MATERIALS_BUMP}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return e.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(e,"bumpMap",n.bumpTexture)),Promise.all(s)}},Uf=class{constructor(t){this.parser=t,this.name=de.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){return Ve(this.parser,t,this.name)!==null?Tn:null}extendMaterialParams(t,e){let n=Ve(this.parser,t,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(e.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(e.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(e,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},Ff=class{constructor(t){this.parser=t,this.name=de.KHR_TEXTURE_BASISU}loadTexture(t){let e=this.parser,n=e.json,s=n.textures[t];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=e.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,o)}},Of=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_WEBP}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}},Bf=class{constructor(t){this.parser=t,this.name=de.EXT_TEXTURE_AVIF}loadTexture(t){let e=this.name,n=this.parser,s=n.json,r=s.textures[t];if(!r.extensions||!r.extensions[e])return null;let o=r.extensions[e],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return n.loadTextureImage(t,o.source,c)}},ah=class{constructor(t,e){this.name=e,this.parser=t}loadBufferView(t){let e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},zf=class{constructor(t){this.name=de.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){let e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=e.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==$n.TRIANGLES&&l.mode!==$n.TRIANGLE_STRIP&&l.mode!==$n.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(t)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new Kt,p=new N,g=new Ke,_=new N(1,1,1),M=new Xi(m.geometry,m.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&p.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&g.fromBufferAttribute(c.ROTATION,b),c.SCALE&&_.fromBufferAttribute(c.SCALE,b),M.setMatrixAt(b,x.compose(p,g,_));let v=null;for(let b in c)if(b==="_COLOR_0"){let T=c[b];M.instanceColor=new Wi(T.array,T.itemSize,T.normalized)}else if(b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"){if(v===null){let y=M.geometry;v=new xe,v.name=y.name;for(let S in y.attributes)v.setAttribute(S,y.attributes[S]);for(let S in y.morphAttributes)v.morphAttributes[S]=y.morphAttributes[S];y.index!==null&&v.setIndex(y.index),v.morphTargetsRelative=y.morphTargetsRelative;for(let S of y.groups)v.addGroup(S.start,S.count,S.materialIndex);y.boundingBox!==null&&(v.boundingBox=y.boundingBox.clone()),y.boundingSphere!==null&&(v.boundingSphere=y.boundingSphere.clone()),v.drawRange.start=y.drawRange.start,v.drawRange.count=y.drawRange.count,v.userData=Object.assign({},y.userData),M.geometry=v}let T=c[b];v.setAttribute(b,new Wi(T.array,T.itemSize,T.normalized))}Le.prototype.copy.call(M,m),this.parser.assignFinalMaterial(M),d.push(M)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},o0="glTF",Ga=12,n0={JSON:1313821514,BIN:5130562},kf=class{constructor(t){this.name=de.KHR_BINARY_GLTF,this.content=null,this.body=null;let e=new DataView(t,0,Ga),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==o0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Ga,r=new DataView(t,Ga),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===n0.JSON){let l=new Uint8Array(t,Ga+o,a);this.content=n.decode(l)}else if(c===n0.BIN){let l=Ga+o;this.body=t.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Gf=class{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=de.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){let n=this.json,s=this.dracoLoader,r=t.extensions[this.name].bufferView,o=t.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Xf[h]||h.toLowerCase();a[u]=o[h]}for(let h in t.attributes){let u=Xf[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[t.attributes[h]],d=go[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],p=c[m];p!==void 0&&(x.normalized=p)}u(d)},a,l,bn,f)})})}},Vf=class{constructor(){this.name=de.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){if((e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0)return t;if(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),e.rotation!==void 0){let n=Math.cos(t.rotation),s=Math.sin(t.rotation);t.matrix.set(t.repeat.x*n,t.repeat.y*s,t.offset.x,-t.repeat.x*s,t.repeat.y*n,t.offset.y,0,0,1),t.matrixAutoUpdate=!1}return t.needsUpdate=!0,t}},Hf=class{constructor(){this.name=de.KHR_MESH_QUANTIZATION}},ch=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s*3+s;for(let o=0;o!==s;o++)e[o]=n[r+o];return e}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=s-e,u=(n-e)/h,f=u*u,d=f*u,m=t*l,x=m-l,p=-2*d+3*f,g=d-f,_=1-p,M=g-f+u;for(let v=0;v!==a;v++){let b=o[x+v+a],T=o[x+v+c]*h,y=o[m+v+a],S=o[m+v]*h;r[v]=_*b+M*T+p*y+g*S}return r}},Xv=new Ke,Wf=class extends ch{interpolate_(t,e,n,s){let r=super.interpolate_(t,e,n,s);return Xv.fromArray(r).normalize().toArray(r),r}},$n={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},go={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},i0={9728:Ze,9729:Ne,9984:ll,9985:so,9986:nr,9987:Ln},s0={33071:qn,33648:Fr,10497:Rn},yf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Xf={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Rs={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qv={CUBICSPLINE:void 0,LINEAR:Ws,STEP:Hs},Mf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Yv(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new pe({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),i.DefaultMaterial}function ur(i,t,e){for(let n in e.extensions)i[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function Di(i,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(i.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Zv(i,t,e){let n=!1,s=!1,r=!1;for(let l=0,h=t.length;l<h;l++){let u=t[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=t.length;l<h;l++){let u=t[l];if(n){let f=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(s){let f=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Kv(i,t){if(i.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)i.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){let e=t.extras.targetNames;if(i.morphTargetInfluences.length===e.length){i.morphTargetDictionary={};for(let n=0,s=e.length;n<s;n++)i.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jv(i){let t,e=i.extensions&&i.extensions[de.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+vf(e.attributes):t=i.indices+":"+vf(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)t+=":"+vf(i.targets[n]);return t}function vf(i){let t="",e=Object.keys(i).sort();for(let n=0,s=e.length;n<s;n++)t+=e[n]+":"+i[e[n]]+";";return t}function qf(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jv(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var $v=new Kt,Yf=class{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new Wv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new ga(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new ya(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new $r(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ur(r,a,s),Di(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();t(a)})}).catch(e)}_markDefs(){let t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=e.length;s<r;s++){let o=e[s].joints;for(let a=0,c=o.length;a<c;a++)t[o[a]].isBone=!0}for(let s=0,r=t.length;s<r;s++){let o=t[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())r(h,a.children[l])};return r(n,s),s.name+="_instance_"+t.uses[e]++,s}_invokeOne(t){let e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){let s=t(e[n]);if(s)return s}return null}_invokeAll(t){let e=Object.values(this.plugins);e.unshift(this);let n=[];for(let s=0;s<e.length;s++){let r=t(e[s]);r&&n.push(r)}return n}getDependency(t,e){let n=t+":"+e,s=this.cache.get(n);if(!s){switch(t){case"scene":s=this.loadScene(e);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":s=this.loadAccessor(e);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":s=this.loadBuffer(e);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":s=this.loadSkin(e);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":s=this.loadCamera(e);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!s)throw new Error("Unknown type: "+t);break}this.cache.add(n,s)}return s}getDependencies(t){let e=this.cache.get(t);if(!e){let n=this,s=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(s.map(function(r,o){return n.getDependency(t,o)})),this.cache.add(t,e)}return e}loadBuffer(t){let e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[de.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(e.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){let e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){let s=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(t){let e=this,n=this.json,s=this.json.accessors[t];if(s.bufferView===void 0&&s.sparse===void 0){let o=yf[s.type],a=go[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new Ye(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=yf[s.type],l=go[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,p;if(d&&d!==u){let g=Math.floor(f/d),_="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count,M=e.cache.get(_);M||(x=new l(a,g*d,s.count*d/h),M=new Hr(x,d/h),e.cache.add(_,M)),p=new Wr(M,c,f%d/h,m)}else a===null?x=new l(s.count*c):x=new l(a,f,s.count*c),p=new Ye(x,c,m);if(s.sparse!==void 0){let g=yf.SCALAR,_=go[s.sparse.indices.componentType],M=s.sparse.indices.byteOffset||0,v=s.sparse.values.byteOffset||0,b=new _(o[1],M,s.sparse.count*g),T=new l(o[2],v,s.sparse.count*c);a!==null&&(p=new Ye(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let y=0,S=b.length;y<S;y++){let R=b[y];if(p.setX(R,T[y*c]),c>=2&&p.setY(R,T[y*c+1]),c>=3&&p.setZ(R,T[y*c+2]),c>=4&&p.setW(R,T[y*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=m}return p})}loadTexture(t){let e=this.json,n=this.options,r=e.textures[t].source,o=e.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(t,r,a)}loadTextureImage(t,e,n){let s=this,r=this.json,o=r.textures[t],a=r.images[e],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(e,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return h.magFilter=i0[f.magFilter]||Ne,h.minFilter=i0[f.minFilter]||Ln,h.wrapS=s0[f.wrapS]||Rn,h.wrapT=s0[f.wrapT]||Rn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Ze&&h.minFilter!==Ne,s.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){let n=this,s=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(f=>f.clone());let o=s.images[t],a=self.URL||self.webkitURL,c=o.uri||"",l=!1,h;if(e.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(f){return new Promise(function(d,m){e.parse(f,d,m)})});else{if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(f){l=!0;let d=new Blob([f],{type:o.mimeType});return c=a.createObjectURL(d),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");h=Promise.resolve(c).then(function(f){return new Promise(function(d,m){let x=d;e.isImageBitmapLoader===!0&&(x=function(p){let g=new je(p);g.needsUpdate=!0,d(g)}),e.load(Qi.resolveURL(f,r.path),x,void 0,m)})})}let u=h.then(function(f){return l===!0&&a.revokeObjectURL(c),Di(f,o),f.userData.mimeType=o.mimeType||Jv(o.uri),f}).catch(function(f){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),f});return this.sourceCache[t]=u,u}assignTexture(t,e,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[de.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[de.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[de.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),t[e]=o,o})}assignFinalMaterial(t){let e=t.geometry,n=t.material,s=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,o=e.attributes.normal===void 0;if(t.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Yr,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(t.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new qr,Sn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return pe}loadMaterial(t){let e=this,n=this.json,s=this.extensions,r=n.materials[t],o,a={},c=r.extensions||{},l=[];if(c[de.KHR_MATERIALS_UNLIT]){let u=s[de.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,r,e))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new It(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],bn),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(e.assignTexture(a,"map",u.baseColorTexture,Pe)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(e.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,a)})))}r.doubleSided===!0&&(a.side=Fe);let h=r.alphaMode||Mf.OPAQUE;if(h===Mf.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Mf.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Ce&&(l.push(e.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ut(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==Ce&&(l.push(e.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Ce){let u=r.emissiveFactor;a.emissive=new It().setRGB(u[0],u[1],u[2],bn)}return r.emissiveTexture!==void 0&&o!==Ce&&l.push(e.assignTexture(a,"emissiveMap",r.emissiveTexture,Pe)),Promise.all(l).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Di(u,r),e.associations.set(u,{materials:t}),r.extensions&&ur(s,u,r),u})}createUniqueName(t){let e=Re.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){let e=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[de.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,e).then(function(c){return r0(c,a,e)})}let o=[];for(let a=0,c=t.length;a<c;a++){let l=t[a],h=jv(l),u=s[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[de.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=r0(new xe,l,e),l.mode===$n.TRIANGLE_STRIP?f=f.then(d=>_f(d,Ca)):l.mode===$n.TRIANGLE_FAN&&(f=f.then(d=>_f(d,oo))),s[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(t){let e=this,n=this.json,s=this.extensions,r=n.meshes[t],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?Yv(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(e.loadGeometries(o)),Promise.all(a).then(async function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],p=o[d],g,_=l[d];if(p.mode===$n.TRIANGLES||p.mode===$n.TRIANGLE_STRIP||p.mode===$n.TRIANGLE_FAN||p.mode===void 0){let M=r.isSkinnedMesh===!0,v=x.hasAttribute("skinIndex")&&x.hasAttribute("skinWeight");M&&v===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=M&&v?new Zo(x,_):new jt(x,_),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(p.mode===$n.LINES)g=new jo(x,_);else if(p.mode===$n.LINE_STRIP)g=new Ys(x,_);else if(p.mode===$n.LINE_LOOP)g=new Jo(x,_);else if(p.mode===$n.POINTS)g=new $o(x,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(g.geometry.morphAttributes).length>0&&Kv(g,r),g.name=e.createUniqueName(r.name||"mesh_"+t),Di(g,r),p.extensions&&ur(s,g,p),e.assignFinalMaterial(g),u.push(g)}for(let d=0,m=u.length;d<m;d++)e.associations.set(u[d],{meshes:t,primitives:d});if(u.length===1)return r.extensions&&ur(s,u[0],r),u[0];let f=new fe;r.extensions&&ur(s,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(t){let e,n=this.json.cameras[t],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Qe(_e.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(e=new oi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),Di(e,n),Promise.resolve(e)}loadSkin(t){let e=this.json.skins[t],n=[];for(let s=0,r=e.joints.length;s<r;s++)n.push(this._loadNodeShallow(e.joints[s]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Kt;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Ko(a,c)})}loadAnimation(t){let e=this.json,n=this,s=e.animations[t],r=s.name?s.name:"animation_"+t,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,p=x.node,g=s.parameters!==void 0?s.parameters[m.input]:m.input,_=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",g)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],p=u[4],g=[];for(let M=0,v=f.length;M<v;M++){let b=f[M],T=d[M],y=m[M],S=x[M],R=p[M];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let w=n._createAnimationTracks(b,T,y,S,R);if(w)for(let A=0;A<w.length;A++)g.push(w[A])}let _=new ma(r,void 0,g);return Di(_,s),_})}createNodeMesh(t){let e=this.json,n=this,s=e.nodes[t];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(t){let e=this.json,n=this,s=e.nodes[t],r=n._loadNodeShallow(t),o=[],a=s.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,$v)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);if(h.userData.pivot!==void 0&&u.length>0){let d=h.userData.pivot,m=u[0];h.pivot=new N().fromArray(d),h.position.x-=d[0],h.position.y-=d[1],h.position.z-=d[2],m.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(t){let e=this.json,n=this.extensions,s=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];let r=e.nodes[t],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){a.push(l)}),this.nodeCache[t]=Promise.all(a).then(function(l){let h;if(r.isBone===!0?h=new Xr:l.length>1?h=new fe:l.length===1?h=l[0]:h=new Le,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Di(h,r),r.extensions&&ur(n,h,r),r.matrix!==void 0){let u=new Kt;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){let e=this.extensions,n=this.json.scenes[t],s=this,r=new fe;n.name&&(r.name=s.createUniqueName(n.name)),Di(r,n),n.extensions&&ur(e,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++){let f=c[h];f.parent!==null?r.add(t0(f)):r.add(f)}let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Sn||f instanceof je)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(t,e,n,s,r){let o=[],a=t.name?t.name:t.uuid,c=[];function l(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}Rs[r.path]===Rs.weights?(l(t),t.isGroup&&t.children.forEach(l)):c.push(a);let h;switch(Rs[r.path]){case Rs.weights:h=ji;break;case Rs.rotation:h=Ji;break;case Rs.translation:case Rs.scale:h=Ms;break;default:n.itemSize===1?h=ji:h=Ms;break}let u=s.interpolation!==void 0?qv[s.interpolation]:Ws,f=this._getArrayFromAccessor(n);for(let d=0,m=c.length;d<m;d++){let x=new h(c[d]+"."+Rs[r.path],e.array,f,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(x),o.push(x)}return o}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){let n=qf(e.constructor),s=new Float32Array(e.length);for(let r=0,o=e.length;r<o;r++)s[r]=e[r]*n;e=s}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){let s=this instanceof Ji?Wf:ch;return new s(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function Qv(i,t,e){let n=t.attributes,s=new kn;if(n.POSITION!==void 0){let a=e.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),a.normalized){let h=qf(go[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=t.targets;if(r!==void 0){let a=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=e.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=qf(go[f.componentType]);c.multiplyScalar(x)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new ke;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function r0(i,t,e){let n=t.attributes,s=[];function r(o,a){return e.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Xf[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(t.indices!==void 0&&!i.index){let o=e.getDependency("accessor",t.indices).then(function(a){i.setIndex(a)});s.push(o)}return ue.workingColorSpace!==bn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ue.workingColorSpace}" not supported.`),Di(i,t),Qv(i,t,e),Promise.all(s).then(function(){return t.targets!==void 0?Zv(i,t.targets,e):i})}var lh=class extends ri{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ti;t.deleteAttribute("uv");let e=new pe({side:Ge}),n=new pe,s=new Kn(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new jt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Xi(t,n,6),a=new Le;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new jt(t,xo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new jt(t,xo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new jt(t,xo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new jt(t,xo(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let f=new jt(t,xo(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new jt(t,xo(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function xo(i){return new da({color:0,emissive:16777215,emissiveIntensity:i})}function hh(i,t,e,n){let s=new jt(t,new pe(e));return s.position.y=n,s.receiveShadow=!0,i.add(s),s}function tb(i){let t=new In(150,40,118,52).rotateX(-Math.PI/2),e=t.attributes.position,n=[],s=new It(1134695),r=new It(3247764),o=new It(12971491),a=_e.seededRandom;a(17);for(let c=0;c<e.count;c++){let l=e.getX(c),h=e.getZ(c),u=Math.max(0,Math.abs(h)-12)/8;l*=1-u*u*.083,l+=(a()-.5)*.7,h+=(a()-.5)*.5;let f=Math.sin(h*2.4+Math.sin(l*.6))*.32+Math.sin(l*.42-h)*.31+a()*.53,d=Math.max(Math.abs(l)-66.75,Math.abs(h)-11.125);e.setXYZ(c,l,d<.65?Math.min(-.2,f*.54):f*.54,h);let m=s.clone().lerp(r,Math.max(0,.55+f*.4-d*.042));(f>.88||Math.abs(d)<.44)&&m.lerp(o,a()*.7),n.push(m.r,m.g,m.b)}t.setAttribute("color",new Xt(n,3)),t.computeVertexNormals(),hh(i,t,{vertexColors:!0,flatShading:!0,roughness:.38,metalness:.15},.13)}function eb(i){for(let[t,e,n,s]of[[2.4,-.32,.24,1519672],[2.36,-.18,.04,12159557],[2.26,-.08,.16,2442829]])hh(i,new Yi(t,t+.04,n,96),{color:s,metalness:.45},e);for(let t of[1.81,2.11,2.16]){let e=new Ks(t,t+.014,96).rotateX(-Math.PI/2);hh(i,e,{color:13738597},.004)}}function nb(i){let t=new jr;t.moveTo(-23,-13),t.lineTo(23,-13),t.quadraticCurveTo(25,-13,25,-11),t.lineTo(25,11),t.quadraticCurveTo(25,13,23,13),t.lineTo(-23,13),t.quadraticCurveTo(-25,13,-25,11),t.lineTo(-25,-11),t.quadraticCurveTo(-25,-13,-23,-13);let e=new ua(t,{depth:.8,bevelSegments:3,bevelSize:.25,bevelThickness:.15}),n=hh(i,e.rotateX(-Math.PI/2),{color:12884327},-.97);n.name="court-plinth"}function a0(i,t,e,n){if({ark:tb,tabernacle:nb,statue:eb}[t]?.(i),!e.isWebGLRenderer)return()=>{};e.toneMapping=ba,e.toneMappingExposure=t==="statue"?.78:.82,e.shadowMap.enabled=!0,e.shadowMap.type=$s,e.shadowMap.autoUpdate=!1,e.shadowMap.needsUpdate=!0;let s=new lh,r=new co(e),o=r.fromScene(s,.04);r.dispose(),s.dispose(),i.environment=o.texture,i.environmentIntensity=t==="statue"?.9:.48;let a=t==="jerusalem",c=new ai(16769974,a?3.28:2.15);c.position.set(a?-1.13:-.7,1.35,.85).multiplyScalar(n),c.castShadow=!0;let l=n*.73;Object.assign(c.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:n*.1,far:n*3}),c.shadow.camera.updateProjectionMatrix();let h=matchMedia("(max-width: 720px)").matches?1024:2048;c.shadow.mapSize.set(h,h),c.shadow.normalBias=n*55e-5,c.shadow.bias=-15e-5;let u=new ai(12380159,a?1.08:1.8);return u.position.set(1,.6,-1),i.add(c,u,new Js(16774893,12823698,.51)),(t==="tabernacle"||t==="temple")&&(i.userData.districtLight=f=>{let d=f?144:n,m=f?138:l;c.intensity=f?3.47:2.15,u.intensity=f?.92:1.8,c.position.set(f&&t==="temple"?.74:-.7,1.35,.85).multiplyScalar(d),Object.assign(c.shadow.camera,{left:-m,right:m,top:m,bottom:-m,near:d*.1,far:d*3}),c.shadow.camera.updateProjectionMatrix(),c.shadow.normalBias=d*55e-5,e.shadowMap.needsUpdate=!0}),()=>{o.dispose(),c.shadow.dispose()}}var xn=.18,ib=1.77,Ha=.28,An=1e-5,_o=i=>Math.floor(i/1.2),l0=(i,t)=>i*65536+t;function sb(i){let t=new Map,e=new N,n=new N;return i.updateWorldMatrix(!0,!0),i.traverseVisible(s=>{if(!s.isMesh)return;let{attributes:r,index:o}=s.geometry,a=Array.from({length:r.position.count},(h,u)=>new N().fromBufferAttribute(r.position,u).applyMatrix4(s.matrixWorld)),c=h=>a[o?o.getX(h):h],l=s.matrixWorld.determinant()<0;for(let h=0,u=o?.count??a.length;h+2<u;h+=3){let f=c(h),d=c(h+1),m=c(h+2);if(e.subVectors(d,f).cross(n.subVectors(m,f)),e.lengthSq()<1e-18)continue;let x=(l?-e.y:e.y)>.78*e.length(),p={a:f,b:d,c:m,det:-e.y,x0:Math.min(f.x,d.x,m.x),x1:Math.max(f.x,d.x,m.x),y0:Math.min(f.y,d.y,m.y),y1:Math.max(f.y,d.y,m.y),z0:Math.min(f.z,d.z,m.z),z1:Math.max(f.z,d.z,m.z)};for(let g=_o(p.x0-xn);g<=_o(p.x1+xn);g++)for(let _=_o(p.z0-xn);_<=_o(p.z1+xn);_++){let M=l0(g,_),v=t.get(M);v||t.set(M,v={floors:[],solid:[]}),v.solid.push(p),x&&v.floors.push(p)}}}),t}function Zf(i,t,e){let{a:n,b:s,c:r,det:o}=i;if(!o||t<i.x0-An||t>i.x1+An||e<i.z0-An||e>i.z1+An)return null;let a=((t-n.x)*(r.z-n.z)-(e-n.z)*(r.x-n.x))/o,c=((e-n.z)*(s.x-n.x)-(t-n.x)*(s.z-n.z))/o;return a<-An||c<-An||a+c>1+An?null:n.y+a*(s.y-n.y)+c*(r.y-n.y)}function c0(i,t,e,n,s){let r=i[t-1],o=0;for(let a=0;a<t;a++){let c=i[a];r.y>n!=c.y>n&&e[o++].lerpVectors(r,c,(n-r.y)/(c.y-r.y)),c.y>n===s&&e[o++].copy(c),r=c}return o}function h0(i,t){let e=sb(i),n=t==="tabernacle"&&i.userData.camp,s=(m,x)=>e.get(l0(_o(m),_o(x))),r=Array.from({length:6},()=>new N),o=r.map(()=>new N),a=new N;function c(m,x,p){let g=null;t==="tabernacle"&&Math.abs(p)<=Ha&&(n?Math.max(Math.abs(m),Math.abs(x))<=98-xn:Math.hypot(Math.max(0,Math.abs(m)-23),Math.max(0,Math.abs(x)-11))<=2-xn)&&(g=0);let _=s(m,x);if(!_)return g;for(let M of _.floors){if(p+Ha+An<M.y0||p-Ha-An>M.y1||g!==null&&M.y1<=g)continue;let v=Zf(M,m,x);v!==null&&Math.abs(v-p)<=Ha+An&&(g===null||v>g)&&(g=v)}return g}function l(m,x,p){let g=s(m,p);if(!g)return null;let _=x+Ha+An,M=x+ib,v=xn*xn;for(let b of g.solid){if(b.x0>m+xn||b.x1<m-xn||b.z0>p+xn||b.z1<p-xn)continue;if(b.det>0&&b.y0>=x-An&&b.y1<=x+An&&Zf(b,m,p)!==null)return a.set(0,0,0);if(b.y1<=_||b.y0>=M)continue;let T=Zf(b,m,p);if(T!==null&&T>_&&T<M)return a.set(0,0,0);r[0].copy(b.a),r[1].copy(b.b),r[2].copy(b.c);let y=c0(r,3,o,_,!0),S=c0(o,y,r,M,!1);for(let R=0;R<S;R++){let w=r[R],A=r[(R+1)%S],L=A.x-w.x,F=A.z-w.z,I=L*L+F*F,B=I?Math.max(0,Math.min(1,((m-w.x)*L+(p-w.z)*F)/I)):0,P=m-w.x-B*L,U=p-w.z-B*F,G=P*P+U*U;G<v&&(v=G,a.set(P,0,U))}}return v>=xn*xn?null:a.setLength(xn+An-Math.sqrt(v))}function h(m){let x=c(m.x,m.z,m.y);return x!==null&&Math.abs(x-m.y)<.01&&!l(m.x,x,m.z)}function u(m,x=2){for(let p=0;p<=x+An;p+=.1){let g=Math.max(1,Math.ceil(2*Math.PI*p/.1));for(let _=0;_<g;_++){let M=2*Math.PI*_/g,v=m.x+p*Math.cos(M),b=m.z+p*Math.sin(M),T=c(v,b,m.y);if(T!==null&&!l(v,T,b))return new N(v,T,b)}}return null}function f(m,x,p){let g=m.x+x,_=m.z+p;for(let M=0;M<4;M++){let v=c(g,_,m.y);if(v===null)return!1;let b=l(g,v,_);if(!b)return m.set(g,v,_),!0;if(!b.lengthSq())return!1;g+=b.x,_+=b.z}return!1}function d(m,x,p){let g=m.clone();if(!Number.isFinite(x)||!Number.isFinite(p))return g;let _=Math.max(1,Math.ceil(Math.hypot(x,p)/(xn*.45)));for(let M=0;M<_&&!(!f(g,x/_,p/_)&&!(x&&p&&(f(g,x/_,0)||f(g,0,p/_))));M++);return g}return{move:d,ground:c,safe:h,snap:u}}function u0({model:i,spec:t,camera:e,canvas:n,pad:s,request:r,onUse:o,onExit:a,onPosition:c,reduced:l}){let h=h0(i,t.id),u=new AbortController,f=(O,q,Q)=>O.addEventListener(q,Q,{signal:u.signal}),d=new Set,m=new ut,x=1.61,p,g=0,_=0,M=0,v,b,T=!1,y=0,S=0,R=!1,w=0,A,L,F=()=>new N(-Math.sin(g),0,-Math.cos(g));function I(O){R=O,n.closest(".exhibit").querySelector("[data-tool=focus]").setAttribute("aria-pressed",String(R)),e.fov=(e.aspect<.94?82:68)*(R?.55:1),e.updateProjectionMatrix(),r()}function B(){let O=performance.now(),q=Math.min(.25,(O-w)/1e3);w=O;let Q=Wt=>Number(d.has(Wt)),at=Q("ArrowLeft")-Q("ArrowRight"),W=Q("PageUp")-Q("PageDown"),lt=Number(d.has("KeyW")||d.has("ArrowUp"))-Number(d.has("KeyS")||d.has("ArrowDown"))-m.y,pt=Q("KeyD")-Q("KeyA")+m.x;g+=at*q*1.63,_=_e.clamp(_+W*q*1.15,-1.35,1.35);let Pt=!!(lt||pt);if(Pt){let Wt=t.id==="jerusalem"||t.camp&&(Math.abs(p.x)>23||Math.abs(p.z)>12)||t.id==="temple"&&(p.x>34||p.z>19),zt=(d.has("ShiftLeft")||d.has("ShiftRight")?4.65:Wt?2.85:2)*q/Math.max(1,Math.hypot(lt,pt)),Ut=F(),j=h.move(p,(Ut.x*lt-Ut.z*pt)*zt,(Ut.z*lt+Ut.x*pt)*zt);M+=Math.hypot(j.x-p.x,j.z-p.z),p.copy(j)}let gt=p.y+x-S;S+=Math.abs(gt)<.001||l?gt:gt*(1-Math.exp(-16*q));let Dt=l||!Pt?0:Math.sin(M*5.3)*.018;return e.position.set(p.x,S+Dt,p.z),e.rotation.set(_,g,0,"YXZ"),(!y||(A!==g||L!==M)&&(O-y>65||!Pt&&!at))&&(c(p,g,M),y=O,A=g,L=M),Pt||!!at||!!W||Math.abs(gt)>.001}function P(){d.clear(),y=0,m.set(0,0),b=v=null,s.style.removeProperty("--dx"),s.style.removeProperty("--dy"),r()}function U(O,q){let Q=h.snap(new N(...O),2);if(!Q)return!1;P(),p=Q,M=0,S=p.y+x;let at=new N(...q).sub(p);return g=Math.atan2(-at.x,-at.z),_=Math.atan2(at.y-x,Math.hypot(at.x,at.z)),I(!1),w=performance.now(),B(),!0}let G=["KeyW","KeyS","KeyA","KeyD","ArrowLeft","ArrowRight","ArrowUp","ArrowDown","PageUp","PageDown","ShiftLeft","ShiftRight"];f(window,"keydown",O=>{!T||O.altKey||O.ctrlKey||O.metaKey||O.target.closest?.("input,select,textarea")||(G.includes(O.code)?(O.code.startsWith("Shift")||O.preventDefault(),d.has(O.code)||(B(),d.add(O.code)),r()):O.code==="KeyE"&&!O.repeat?(O.preventDefault(),o()):O.code==="KeyF"&&!O.repeat&&(O.preventDefault(),I(!R)))}),window.addEventListener("keydown",O=>{T&&O.key==="Escape"&&O.target.tagName!=="SELECT"&&(O.stopPropagation(),O.preventDefault(),a())},{capture:!0,signal:u.signal}),f(window,"keyup",O=>{d.has(O.code)&&(B(),d.delete(O.code),y=0,r())}),f(window,"blur",P),f(document,"visibilitychange",P),f(n,"pointerdown",O=>{!T||O.button!==0||v||(n.focus({preventScroll:!0}),n.setPointerCapture(O.pointerId),v={id:O.pointerId,x:O.clientX,y:O.clientY,yaw:g,pitch:_})}),f(n,"pointermove",O=>{if(!T||v?.id!==O.pointerId)return;let q=(R?1.05:2.05)/Math.max(285,Math.min(n.clientWidth,n.clientHeight));g=v.yaw-(O.clientX-v.x)*q,_=_e.clamp(v.pitch-(O.clientY-v.y)*q,-1.35,1.35),r()}),f(n,"lostpointercapture",O=>{v?.id===O.pointerId&&(v=null)});function z(O){B();let q=s.getBoundingClientRect(),Q=q.width*.32;m.set(O.clientX-q.x-q.width/2,O.clientY-q.y-q.height/2),m.divideScalar(Q).clampLength(0,1),m.length()<.13&&m.set(0,0),s.style.setProperty("--dx",m.x*Q+"px"),s.style.setProperty("--dy",m.y*Q+"px"),r()}return f(s,"pointerdown",O=>{T&&(O.preventDefault(),s.setPointerCapture(O.pointerId),b=O.pointerId,z(O))}),f(s,"pointermove",O=>{O.pointerId===b&&z(O)}),f(s,"lostpointercapture",O=>{O.pointerId===b&&(B(),b=null,m.set(0,0),s.style.removeProperty("--dx"),s.style.removeProperty("--dy"),r())}),{enter(O,q){return e.near=.035,U(O,q)?(T=!0,!0):!1},frame:B,teleport:U,resize(){I(R)},focus(){I(!R)},leave(){T=!1,P()},dispose(){u.abort()}}}var{lerp:fr}=_e,_n=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let i=0;i<256;i++)_n[256+i]=_n[i];function Kf(i){return i*i*i*(i*(i*6-15)+10)}function Cs(i,t,e,n){let s=i&15,r=s<8?t:e,o=s<4?e:s==12||s==14?t:n;return((s&1)==0?r:-r)+((s&2)==0?o:-o)}var Is=class{noise(t,e,n){let s=Math.floor(t),r=Math.floor(e),o=Math.floor(n),a=s&255,c=r&255,l=o&255;t-=s,e-=r,n-=o;let h=t-1,u=e-1,f=n-1,d=Kf(t),m=Kf(e),x=Kf(n),p=_n[a]+c,g=_n[p]+l,_=_n[p+1]+l,M=_n[a+1]+c,v=_n[M]+l,b=_n[M+1]+l;return fr(fr(fr(Cs(_n[g],t,e,n),Cs(_n[v],h,e,n),d),fr(Cs(_n[_],t,u,n),Cs(_n[b],h,u,n),d),m),fr(fr(Cs(_n[g+1],t,e,f),Cs(_n[v+1],h,e,f),d),fr(Cs(_n[_+1],t,u,f),Cs(_n[b+1],h,u,f),d),m),x)}};function rb(){if(typeof document>"u")return null;let i=document.createElement("canvas"),t=i.width=i.height=384,e=i.getContext("2d"),n=e.createImageData(t,t),s=1342,r=()=>(s=s*16807%2147483647)/2147483647,o=Math.PI*2/t;for(let c=0;c<t;c++)for(let l=0;l<t;l++){let h=Math.sin((l*4+c*17)*o+2.8*Math.sin(l*o*3)+Math.cos(c*o*2)),u=233+r()*32-9*h*h-39*r()**19,f=4*(l+c*t);n.data[f]=n.data[f+1]=n.data[f+2]=u,n.data[f+3]=255}e.putImageData(n,0,0);for(let c=0;c<194;c++){let l=4+r()*(t-8),h=4+r()*(t-8),u=.42+2.42*r()**4,f=r()*Math.PI;for(let d of[1,-1])e.fillStyle=d>0?"#79452e94":"#f8ead6e8",e.beginPath(),e.ellipse(l+d*u*.29,h+d*u*.26,u,u*.6,f,0,Math.PI*2),e.fill()}let a=new ta(i);return a.colorSpace=Pe,a.wrapS=a.wrapT=Rn,a.anisotropy=4,a}function ob(i,t,e){let n=e?160:64,s=new In(320,320,n,n).rotateX(-Math.PI/2),{position:r,uv:o}=s.attributes,a=[],c=new It(14987898),l=new It(16767643),h=new It;for(let f=0;f<r.count;f++){let d=r.getX(f),m=r.getZ(f),x=t.noise(d*.072,m*.072,19.3),p=Math.abs(d),g=Math.abs(m),_=Math.min(p,g,Math.max(Math.abs(p-48),g-44),Math.max(Math.abs(g-44),p-48),Math.max(Math.abs(p-34),44-g),Math.max(Math.abs(g-34),48-p)),M=Math.max(p-22.25,g-11.125),v=1-_e.smoothstep(_+x*1.1,.14,3.8);h.copy(c).lerp(l,M<0?.43:v*.84),h.multiplyScalar(.94+x*.19+.094*t.noise(d*.22,m*.22,7)),a.push(h.r,h.g,h.b),o.setXY(f,d/5,m/5),r.setY(f,0)}s.setAttribute("color",new Xt(a,3));let u=new jt(s,new pe({vertexColors:!0,map:rb(),roughness:1}));u.receiveShadow=!0,i.add(u)}function ab(i,t,e){let n=e?360:120,s=[],r=[],o=[],a=new It;for(let l=0;l<2;l++){let h=s.length/3,u=l?[13935494,10978169,9597558]:[14924929,13732960,11298634];for(let f=0;f<n;f++){let d=f*Math.PI*2/n,m=Math.cos(d),x=Math.sin(d),p=M=>t.noise(M*m,M*x,l*13+.32),g=(l?54:26)*Math.max(.24,1+p(3)*.6+p(8)*.32+p(23)*.15),_=(l?228:180)+10*p(9);for(let M=0;M<=5;M++){let v=M/5,b=l?182:146,T=_e.lerp(b,_,v),y=t.noise(m*35,x*35,v*3),S=g*v**1.36*(1+y*.1)-1;if(s.push(m*T,S,x*T),a.setHex(u[Math.max(0,Math.ceil(v*3)-1)]).multiplyScalar(1+y*.21),o.push(a.r,a.g,a.b),M){let R=h+f*6+M,w=h+(f+1)%n*6+M;r.push(R-1,w-1,R,R,w-1,w)}}}}let c=new xe;c.setAttribute("position",new Xt(s,3)),c.setAttribute("color",new Xt(o,3)),c.setIndex(r),c.computeVertexNormals(),i.add(new jt(c,new pe({vertexColors:!0,roughness:1})))}function cb(i,t){let n=new Uint8Array(65536);for(let a=0;a<16384;a++){let c=a%128/64-1,l=Math.floor(a/128)/64-1,h=.21*t.noise(c*4,l*4,2)+.11*t.noise(c*11,l*11,.4)+.055*t.noise(c*24,l*24,7),u=1-_e.smoothstep(Math.hypot(c,l)+h,.29,.88),f=Math.min(255,235+l*34+h*76);n.set([f,f,Math.min(255,f+7),Math.round(174*u)],4*a)}let s=new Zn(n,128,128);s.colorSpace=Pe,s.magFilter=s.minFilter=Ne,s.needsUpdate=!0;let r=new Ce({map:s,transparent:!0,depthWrite:!1,toneMapped:!1}),o=new In;for(let[a,c,l,h,u]of[[-6,7,0,12,7],[-9,9,0,11,11],[-4,12,1,14,13],[-7,16,-2,18,16],[-1,18,2,16,13],[-13,17,1,15,12],[-7,21,0,16,13]]){let f=new jt(o,r);f.scale.set(h,u,1),f.position.set(a,c,l),f.onBeforeRender=(d,m,x)=>{f.quaternion.copy(x.quaternion),f.updateMatrixWorld()},i.add(f)}}function f0(i,t){let e=new Is;ob(i,e,t),ab(i,e,t),t&&cb(i,e)}var{smoothstep:En,lerp:g0}=_e,{sin:Wa,cos:d0,PI:p0,hypot:x0,min:_0,max:yo,abs:dr}=Math,Xa=(i,t,e,n)=>x0(yo(0,dr(i)-e),yo(0,dr(t)-n));function jf(i,t){return _0(Xa(i-7,t-23.5,51,51.5),Xa(i-26,t-97,32,22),Xa(i-40,t-123.5,5,4.5),Xa(i-68,t-107,10,10))}function m0(i,t,e){let n=[i];for(let[s,r]of t){let o=Math.ceil((s-i)/r*(e?1:.53));for(let a=1;a<=o;a++)n.push(g0(i,s,a/o));i=s}return n}function lb(i,t){let e=m0(-246,[[-130,11],[-49,5],[25,7],[59,2.6],[84,1.3],[151,1.7],[261,8]],t),n=m0(-211,[[-60,11],[57,6],[91,3],[128,1.5],[191,1.8],[294,9]],t),s=e.length,r=[],o=[],a=[],c=new It,l=new It(15979680),h=new It(10920796),u=new It(12158541),f=new It(16768669),d=new It(12030600);for(let x of n)for(let p of e){let g=jf(p,x),_=i.noise(p*.018,x*.018,.62),M=i.noise(p*.076,x*.076,9.85),v=i.noise(p*.27,x*.27,8.35),b=g+En(g,1,29)*(10*_+1.5*M),T=En(-x,28,72),y=En(b,2,26)*(1-T),S=yo(0,b-24+18*T),R=S/7.8,w=R-Math.floor(R),A=En(w,.15,.44),L=En(S,2,12)*(1-En(S,47,63)),F=g0(R,Math.floor(R)+A,L*.91),I=En(S,47,116),B=Xa(p-40,x-124,5,5),P=-3.13+1.37*(1-En(B,0,6))-y*12.7+_0(8.7,F)*3.95+I*(24+19*_+5*M)+En(g,.5,13)*(.67*M+.32*v+1.2*_);r.push(p,P,x);let U=En(.55*_+.51*M+.39*v,-.34,.56);c.copy(u).lerp(h,U*.85);let G=L*(1-En(dr(w-.264),.044,.229)),z=y*(1-En(dr(b-26.5),.72,3.8));c.lerp(l,yo(G,z*.91));let O=dr(p-40-7*Wa(yo(0,x-128)*.097));x>118&&c.lerp(f,(1-En(O,.77,2.8))*(1-En(x,148,174))),c.lerp(d,I*.66).multiplyScalar(.905+.24*v+.14*M),o.push(c.r,c.g,c.b)}for(let x=1;x<n.length;x++)for(let p=1;p<s;p++){let g=x*s+p;a.push(g-s-1,g-1,g-s,g-1,g,g-s)}function m(x,p,g=0){let _=e.findIndex(y=>y>=x),M=n.findIndex(y=>y>=p);if(g)for(let y=M-5;y<=M+4;y++)for(let S=_-5;S<=_+4;S++){let R=x0((e[S]-x-.67)*.79,p-n[y]);if(R<g){let w=.47+.53*En(R,0,g),A=3*(s*y+S);o[A]*=w,o[A+1]*=w,o[A+2]*=w}}let v=(x-e[_-1])/(e[_]-e[_-1]),b=(p-n[M-1])/(n[M]-n[M-1]),T=y=>r[3*(M*s+_-y)+1];return v+b<=1?T(s+1)*(1-v-b)+T(s)*v+T(1)*b:T(0)*(v+b-1)+T(s)*(1-b)+T(1)*(1-v)}return{points:r,colors:o,faces:a,surface:m}}function hb(i,t,e){let n=[],s=[],r=[],o=new It;function a(l,h,u,f,d,m){let x=e()*p0,p=n.length/3;for(let _=0;_<m.length;_++){let[M,v,b,T=0,y=0]=m[_];for(let S=0;S<d;S++){let R=x+S*p0*2/d,w=p+_*d+S,A=p+_*d+(S+1)%d;n.push(l+T+v*d0(R),h+M,u+y+v*Wa(R)),o.setHex(f).multiplyScalar(b*(.91+.18*e())),s.push(o.r,o.g,o.b),_&&r.push(w-d,w,A-d,A-d,w,A)}}let g=n.length/3-d;for(let _=1;_<d-1;_++)r.push(p,p+_,p+_+1,g,g+_+1,g+_)}function c(l,h,u,f){let d=jf(l,h);if(d<3.6||h>126&&dr(l-40-7*Wa((h-128)*.097))<3.6)return;let m=i.surface(l,h,u*(f?3.2:4.12)),x=t&&d<46,p=u,g=p*(e()-.5)*.8;if(a(l,m,h,7753780,5,[[-1,.32*p,.58],[1.28*p,.218*p,.89,g],[2.98*p,.104*p,1,g]]),f){a(l,m,h,e()>.5?4284732:3298615,7,[[1.32*p,.48*p,.53,g],[2.56*p,.92*p,.78,g],[5.16*p,.68*p,1],[7.73*p,.19*p,1.19],[8.49*p,.04*p,1.29,-g*.46]]);return}let _=[7438663,8227920,6125629,8425560][Math.floor(e()*4)];for(let M=0;M<(x?4:2);M++){let v=M*2.39+g,b=(M===0?0:1.32)*p,T=b*d0(v)+g,y=b*Wa(v),S=(x?1.52:1.97)*p,R=(M===0?4.08:3.18+e()*.57)*p;x&&M&&a(l,m,h,8279095,4,[[1.2*p,.16*p,.67,g],[R-.51*p,.091*p,.95,T,y]]),a(l+T,m+R,h+y,_,x?7:5,[[-1.23*p,.48*S,.53],[-.18*p,S,.87],[.87*p,.79*S,1.12],[1.26*p,.33*S,1.35]])}}for(let[l,h]of[[84,91],[87,94],[84,99],[86,111],[83,122],[73,123],[64,129],[52,132],[33,134],[27,130],[14,126],[20,132],[3,129]])c(l,h,.85+e()*.38,e()<.3);for(let[l,h]of[[109,84],[118,116],[138,95],[117,35],[96,53],[144,5],[64,157],[12,157],[42,174],[-13,146],[-36,112],[-82,83],[-89,26],[-71,-28],[-37,-89],[17,-102],[84,-65],[152,141],[82,186]]){let u=e()<.26;for(let f=0;f<(t?8:5);f++){let d=(f%4-1.5)*7.4+e()*3,m=Math.floor(f/4)*9+e()*3;c(l+d,h+m,.72+.58*e(),u||e()<.17)}}for(let l=0;l<(t?208:85);l++){let h=1+e()*123,u=66+e()*109;if(jf(h,u)<2||dr(h-40-7*Wa(yo(0,u-128)*.097))<2.8)continue;let f=.26+e()**2*1.35;a(h,i.surface(h,u),u,e()<.55?15318919:9213513,5,[[-.77*f,f,.54],[.31*f,.96*f,.89],[.72*f,.49*f,1.07,.18*f]])}return{points:n,colors:s,faces:r}}function ub(i,t){let e=i.attributes.position,n=new Float32Array(e.count*2);for(let a=0;a<e.count;a++)n[2*a]=(e.getX(a)+.33*e.getY(a))/5,n[2*a+1]=(e.getZ(a)+.25*e.getY(a))/5;i.setAttribute("uv",new Ye(n,2));let s=128,r=new Uint8Array(s*s*4);for(let a=0;a<r.length;a+=4){let c=211+44*t()-59*t()**10;r[a]=r[a+1]=r[a+2]=c,r[a+3]=255}let o=new Zn(r,s,s);return o.generateMipmaps=!0,o.minFilter=Ln,o.magFilter=Ne,o.wrapS=o.wrapT=Rn,o.needsUpdate=!0,o}function y0(i,t){let e=21733,n=()=>(e=e*16807%2147483647)/2147483647,s=lb(new Is,t);for(let r of[s,hb(s,t,n)]){let{points:o,colors:a,faces:c}=r,l=new xe;l.setAttribute("position",new Xt(o,3)),l.setAttribute("color",new Xt(a,3)),l.setIndex(c),l.computeVertexNormals();let h=t&&r===s?ub(l,n):null,u=new pe({vertexColors:!0,roughness:1,map:h});i.add(new jt(l,u))}}var Mo=(i,t,e)=>new N(i,t,e);function fb(i,t,e){let n=[];if(t==="temple")for(let h of[-2.1,2.1])for(let u=0;u<5;u++)n.push(Mo(-3.8-u*2.6,1.68,h));else e?n.push(Mo(8.65,3.368,-15.87)):n.push(Mo(-1.1,.96,19.05));let s=e?.16:.085,r=new Zi(1,8,6),o=r.attributes.position;for(let h=0;h<o.count;h++){let u=o.getY(h),f=(1-.62*u)*s*.19;o.setXYZ(h,o.getX(h)*f,(u+1)*s*.5,o.getZ(h)*f)}let a=new pe({color:16761694,emissive:16757044,emissiveIntensity:3}),c=new Xi(r,a,n.length*(e?7:1)),l=0;for(let h of n){let u=e?3:0;for(let f=-u;f<=u;f++)c.setMatrixAt(l++,new Kt().makeTranslation(h.x+f*(t==="temple"?.192:.216),h.y,h.z))}return i.add(c),n}function db(i,t){let e=t==="temple";i.position.set(e?-15:-7.6,e?1.15:.97,0),t==="jerusalem"&&i.position.set(6.55,2.588,-17);let n=[],s=new Zi(1,6,4);for(let r=0;r<50;r++){let o=new Ce({color:15459545,transparent:!0,depthWrite:!1,opacity:.08}),a=new jt(s,o);n.push(a),i.add(a)}return r=>{for(let[o,a]of n.entries()){let c=(r*.24+o/n.length)%1;a.position.set(Math.sin(c*11+r)*(c+.15)*.19,c*1.7,Math.cos(c*13+r)*c*.15),a.scale.setScalar(.032+c*.19),a.material.opacity=.16*(1-c)}}}function pb(i,t){let e=t==="temple",n=e?2.05:t==="jerusalem"?.62:.665;i.position.set(e?10.5:4.45,e?3.362:.956,e?9.3:0),t==="jerusalem"&&i.position.set(15.85,1.037,-11);for(let s=0;s<4;s++){let r=new jt(new Ks(.978,1,64).rotateX(-Math.PI/2),new pe({color:13434869,transparent:!0,depthWrite:!1}));i.add(r)}return s=>{for(let[r,o]of i.children.entries()){let a=(r/4+s*.38)%1;o.scale.setScalar(a*n),o.material.opacity=(1-a)*.85}}}function v0(i,t,e,n,s){let r=e.id,o=new Map,a=t.getObjectByName("lamp__flame");a&&(a.visible=!1);function c(h,u,f){h&&(h.rotation.y=f,h.position.copy(u).sub(u.clone().applyQuaternion(h.quaternion)))}function l(h){let u=new fe;i.add(u);let f={group:u,time:0,on:!1,source:t.children.find(d=>d.name.startsWith(h+"__")&&d!==a)};if(h==="lamp"||h==="table"){let d=a?[Mo(-4.45,1.55,1.35)]:fb(u,r,h==="lamp");if(a&&(f.set=x=>{a.visible=x}),!s&&!a){let x=u.children[0],p=new Kt;x.visible=!1;for(let g=0;g<x.count;g++){let _=new jt(x.geometry,x.material);x.getMatrixAt(g,p),_.applyMatrix4(p),u.add(_)}}let m=d.filter((x,p)=>d.length===1||p%5===1||p%5===3).map(x=>{let p=new Kn(16751934,3,5);return p.position.copy(x),p.position.y+=.16,u.add(p),p});f.tick=x=>m.forEach((p,g)=>{p.intensity=(r==="jerusalem"?3.2:5)*(1+.06*Math.sin(x*10+g))})}else if(h==="incense")f.tick=db(u,r);else if(h==="basin"||h==="sea")f.tick=pb(u,r);else if(h==="mill"){let d=t.getObjectByName("mill__top");f.tick=m=>c(d,Mo(1.5,.42,23.4),-m*2.8)}else if(h==="door"){let d=t.children.find(m=>m.name.startsWith("door__"));f.set=m=>c(d,Mo(-4.83,0,11.12),m?-1.32:0)}return o.set(h,f),f}return{toggle(h){let u=o.get(h)||l(h);return u.on=u.group.visible=!u.on,u.set?.(u.on),u.on&&n&&(u.time+=.48),u.on},update(h,u){let f=!1;for(let d of o.values())d.group.visible&&d.tick&&(!n&&u&&(d.time+=h),d.tick(d.time),f=!n&&u);return f},sync(){for(let h of o.values())h.group.visible=h.on&&h.source?.visible!==!1;a&&(a.visible=!!o.get("lamp")?.group.visible)}}}function M0(){let i=new Is,t=512,e=128,n=new Uint8Array(t*e*4);for(let o=0;o<e;o++){let a=Math.sin(o/e*Math.PI/2),c=Math.exp(-a*4.6),l=Math.cos(o/e*Math.PI/2);for(let h=0;h<t;h++){let u=h/t*Math.PI*2,f=-l*Math.cos(u),d=l*Math.sin(u),m=Math.max(0,-f*.58+a*.69+d*.43)**9,x=0;for(let M=1;M<14;M*=2)x+=i.noise(M*f*3.1,M*a*11,M*d*4.8+14)/M;let p=Math.min(1,Math.max(0,x-.12)*1.53)*(.8-.56*a),g=(o*t+h)*4,_=(M,v,b)=>Math.min(255,_e.lerp(M+v*c+m*43,b,p));n[g]=_(44,211,255),n[g+1]=_(117,121,251),n[g+2]=_(177,29,239),n[g+3]=255}}let s=new Zn(n,t,e);s.colorSpace=Pe,s.magFilter=s.minFilter=Ne,s.wrapS=Rn,s.needsUpdate=!0;let r=new jt(new Zi(340,48,20,0,Math.PI*2,0,Math.PI/2),new Ce({map:s,fog:!1,depthWrite:!1,toneMapped:!1,side:Ge}));return r.renderOrder=2,r}function b0(i,t,e){let n=new fe,s=t.id==="jerusalem"?116:74,r=t.camp&&i.getObjectByName("court-plinth");if(t.grounds)e&&n.add(M0()),t.camp?f0(n,e):y0(n,e);else if(t.id!=="ark"){e&&t.id==="jerusalem"&&n.add(M0());let o=new jt(new Zr(s*1.9,80).rotateX(-Math.PI/2),new pe({color:11967339}));o.position.y=-.5,n.add(o);for(let a=0;a<3;a++){let c=s*(1+a*.27),l=new Yi(c,c*.63,1,138,1,!0),h=l.attributes.position;for(let u=0;u<h.count;u++){let f=Math.atan2(h.getX(u),h.getZ(u)),d=Math.sin(6*f+a)*.26+Math.sin(17*f+a*5)*.14+Math.cos(f*31+a)*.09;h.setY(u,h.getY(u)>0?c*(.094+a*.038)*(1+d):-1.5)}l.computeVertexNormals(),n.add(new jt(l,new pe({side:Ge,flatShading:!0,color:[10323034,11969156,12299683][a]})))}}else{let o=new jt(new Zr(380,64).rotateX(-Math.PI/2),new pe({color:2320504}));o.position.y=-.18,n.add(o)}return i.add(n),n.visible=!1,o=>{n.visible=o,r&&(r.visible=!o),i.userData.districtLight?.(o),i.fog=o?t.camp?new qs(16770758,48,305):t.grounds?new qs(16772299,49,255):new qs(16113602,s*.31,s*1.94):null}}var{sin:he,cos:yn,PI:vo}=Math,os=[-1,1],mr=2169890,Wn=16773072,mb=5849134,qa=2564907,pr=16775657,S0=16042624,gb=new pe({vertexColors:!0,roughness:.86});function Ya(i,t,e,n,s,r){ft(i,5319964,t*e,n,s,1.3*r,1.15*r,1.4*r,7),ft(i,1381403,t*(e+.28*r),n,s+.48*r,r,r,1.05*r,7),ft(i,pr,t*(e+.95*r),n+.46*r,s+1.12*r,.28*r,.28*r,.28*r,5,3)}function uh(i,t,e,n,s,r=e?8:10){let o=t.length-1,a=[9848347,11490595,12216620,9848865],c=e?S0:pr,l=t.map(([_,M,v,b],T)=>Array.from({length:r},(y,S)=>{let R=2*vo*S/r+(e?.17*he(T*4.8+S*8.2+s):0),w=.5*(T===o||!T?0:t[T+1][0]-t[T-1][0]),A=e?.28*yn(S*4.7+T*7.9+s):.133*he(2*R+T*2.9+s)+yn(R)*(n?-.29:.92*he(2*vo*T/o)),L=_+w*A;return new N(M*he(R),L,b+v*yn(R))})),h=[],u=[],f=[],d=new It,m=new Map;function x(_,M){d.setHex(M),m.has(M)||m.set(M,new Map);let v=m.get(M),b=_.map(T=>(v.has(T)||(v.set(T,h.length/3),T.toArray(h,h.length),d.toArray(f,f.length)),v.get(T)));for(let T=1;T<b.length-1;T++)u.push(b[0],b[T],b[T+1])}for(let _=0;_<o;_++)for(let M=0;M<r;M++){let v=(M+1)%r,b=[l[_][M],l[_][v],l[_+1][v],l[_+1][M]];if(!n&&(M===0||!v))x(b,c);else if(e){let T=new N;for(let S of b)T.addScaledVector(S,.25);let y=b.map((S,R)=>S.clone().lerp(T,.18+.07*he(R*2+M+_+s)));x(y,a[(M*3+_+s)%a.length]);for(let S=0;S<4;S++){let R=(S+1)%4;x([b[S],b[R],y[R],y[S]],c)}}else x(b,_%2?qa:c)}x(l[0].reverse(),c),x(l[o],c);let p=new xe;p.setAttribute("position",new Xt(h,3)),p.setAttribute("color",new Xt(f,3)),p.setIndex(u),p.computeVertexNormals();let g=new jt(p,gb);i.add(g),n||(g.rotation.x=vo/2)}function Jf(i,t,e,n,s,r,o,a,c){let l=t==="lion",h=l||t==="bear",u=t==="elephant",f=t==="zebra",d=t==="giraffe",m=[],x=c*(u?.64:1.23),p=(e-x)*.506;for(let g of os)for(let _ of os){let M=or(i,g*n,0,s*_,p,x,_),{upper:v,lower:b,foot:T}=M,y=c*(u?1.08:t==="bear"?1.31:1.59),S=c*(u?.92:.66),R=[[-p*1.065,S,S,0],[-p*.86,S*1.23,S*1.39,0],[-p*.45,y,y*1.25,0],[0,y*1.12,y*1.43,0],[p*.43,y*.82,y*.94,0],[p*.57,y*.39,y*.56,0]];t==="bear"&&R.splice(4,2,[p*.76,y*.96,y*1.15,0],[p*1.16,y*.49,y*.72,0]);let w=[[-p*1.04,S,S,0],[-p*.72,S*.89,S*.91,0],[-p*.27,S*(u?1:.79),S,0],[-.016,S*1.2,S*1.26,0],[p*.09,S,S,0]];f||d?(f&&(R.splice(2,0,[-p*.71,S*1.69,S*1.97,0]),R.splice(4,0,[-p*.22,y*1.1,y*1.4,0]),w.splice(2,0,[-p*.56,S*.85,S*.9,0],[-p*.4,S*.81,S*.97,0])),uh(v,R,d,!0,_+2,6),f?uh(b,w,!1,!0,0,6):J(b,a,w,7)):(J(v,o,R,7),J(b,a,w,7));let A=h?c*.88:u?c:c*1.12,L=A*(h?1.33:u?1:1.27);if(J(T,h||u?o:mr,[[-x,A,L,A*.2],[-x*.51,A,L,A*.21],[x*.38,S,S]],8),h||u)for(let F=-1;F<=1;F++)ft(T,u?12430240:a,F*A*.47,-x*.61,L*(1.12-.13*F*F),A*.29,x*.36,A*.31,5,3);m.push({limb:M,offset:(_<0?vo*.53:0)+(g<0?vo:0)})}return(g,_)=>{let M=e-.011*e*_*(1-yn(4*g));i.position.y=M;for(let{limb:v,offset:b}of m)v.step(g+b,r,_,M,p*(h?.39:.23),.59)}}function $f(i,t,e,n,s,r,o,a){let c=bt(i,0,e,n);return J(c,t,[[-s,r*.58,r*.58,-a],[-s*.52,r*.66,r*.66,-a*.79],[0,r,r]],6),J(c,o,[[-s*1.31,r*.19,r*.23,-a*.9],[-s*1.13,r*1.6,r*1.7,-a],[-s*.87,r*.72,r*.78,-a]],7),c}function xb(i,t){let e=t%2?9666945:8551811,n=6510950,s=bt(i);Oe(s,e,[[-1,.19,.32,-.05],[-.86,.39,.5,-.05],[-.57,.52,.62,-.09],[-.12,.54,.64,-.05],[.41,.5,.61,-.04],[.76,.39,.49,-.09],[.88,.18,.28,-.11]],12);let r=Jf(s,"elephant",1.056,.29,.581,1.5,e,e,.193),o=$f(s,e,.27,-.92,.8,.046,mr,.19),a=bt(s,0,.4,.812);J(a,e,[[-.38,.198,.234,.062],[-.18,.353,.389,.036],[.106,.414,.43],[.37,.371,.366,-.043],[.53,.237,.238,-.078],[.59,.127,.144,-.08]],12);let c=os.map(f=>{let d=bt(a,f*.281,.19,-.148);return J(d,e,[[-.66,.073,.023,-.05,f*.161],[-.47,.205,.048,-.033,f*.216],[-.17,.302,.056,0,f*.269],[.14,.322,.063,0,f*.29],[.35,.242,.062,0,f*.22],[.399,.149,.036,0,f*.154]],9),J(d,9924460,[[-.44,.048,.01,.001,f*.163],[-.18,.209,.017,.041,f*.237],[.09,.209,.018,.052,f*.241],[.24,.099,.009,.054,f*.22]],8),Ya(a,f,.244,.079,.337,.036),xt(a,e,[f*.169,.144,.364],[f*.313,.135,.285],.036,.041),xt(a,e,[f*.151,-.087,.259],[f*.197,-.233,.401],.106,.075,8),xt(a,Wn,[f*.191,-.21,.38],[f*.217,-.297,.539],.068,.046,8),xt(a,Wn,[f*.217,-.297,.539],[f*.238,-.31,.69],.046,.009,8),{ear:d,s:f}}),l=[],h=[-.256,.08,.105,-.03,-.22,-.327],u=[.18,.21,.37,.91,.76,.55];for(let f=0;f<6;f++){let d=f?bt(l[f-1],0,-.209):bt(a,0,.089,.331),m=.176-.019*f;J(d,e,[[-.232,m-.029,m-.029],[-.184,m-.01,m-.01],[-.033,m,m],[.038,m*.93,m*.93]],9);for(let x of[-.147,-.088])xt(d,n,[-.6*m,x,.76*m],[.6*m,x,.76*m],.007);l.push(d)}return ft(l[5],n,0,-.232,0,.041,.008,.042,7),(f,d,m,x)=>{r(f,m),a.rotation.set(.042*he(d*1.6+t)+.03*m*yn(2*f)-.1*x,.064*yn(d+t),0),o.rotation.z=.13*he(d*2.2);for(let{ear:p,s:g}of c)p.rotation.y=g*(.64+.132*he(d*1.83+g)-x*(.45+.12*yn(6*d)));l[0].rotation.z=.097*he(d*1.74+t)+.26*x*he(d*3);for(let p=0;p<l.length;p++)l[p].rotation.x=h[p]+.027*he(d*2-p*.47)-x*u[p]}}function _b(i,t,e){let n=t==="giraffe",s=t==="zebra",r=t==="goat",o=t==="gazelle",a=n||s,[c,l,h,u,f,d,m,x,p,g,_]={giraffe:[1.19,.166,.455,1.6,.083,.696,.265,.334,1.309,.379,1.05],zebra:[.994,.17,.479,1.35,.076,.754,.288,.337,.457,.346,1.1],gazelle:[.667,.103,.288,1,.043,.461,.145,.186,.33,.173,.661],goat:[.552,.102,.249,.75,.052,.435,.166,.204,.243,.157,.677]}[t],M=n?S0:s?pr:r?e%2?10052682:15325624:e%2?13534528:14785100,v=n?6631715:s?qa:r?6767664:6764065,b=bt(i),T=Jf(b,t,c,l,h,u,M,a?M:Wn,f),y=s?19:n?8:10,S=Array.from({length:y+1},(P,U)=>{let G=U/y*2-1,z=.28+.73*(1-G**4)**.65;return[d*G,m*z,x*z,-x*(.147+G*G*.14+(n?.26*G:0))]});if(a)uh(b,S,n,!1,e);else if(Oe(b,M,S,10),ft(b,Wn,0,-.076,0,m*.951,x*.53,d*.74,9),o){ft(b,pr,0,.027,-d*.79,m*.77,x*.74,d*.26,8);for(let P of os)ft(b,v,P*m*.887,-.028,0,.019,.032,d*.78,9)}else for(let P of os)ft(b,v,P*m*.807,.046,.183,.05,.162,.178,8);let R=$f(b,M,x*.68,-d*.892,a?c*.64:.142,r?.048:.032,v,a?.196:.104),w=bt(b,0,x*.54,h),A=s?11:n?8:4,L=Array.from({length:A+1},(P,U)=>{let G=U/A,z=(1-.55*G)*(1-.42*Math.max(0,1-7*G)),O=s?-.049*(1-G)**2:a?0:.052*(1-G);return[G*(p+x*.49)-x*.49,m*.723*z,m*(s?.973:.792)*z,g*G**1.38+O]});if(a){uh(w,L,n,!0,e);let P=L.slice(1).map(([U,,G,z])=>[U+.037,.038,.086,z-G]);if(J(w,v,P,6),s)for(let U=1;U<P.length;U+=2){let[G,,,z]=P[U];xt(w,14339760,[0,G,z-.015],[0,G+.004,z-.086],.04,.024)}}else J(w,M,L,8);let F=bt(w,0,p-.023,g);F.scale.setScalar(_);let I=s?qa:r?6703425:8868411;Oe(F,M,[[-.128,.074,.078],[-.046,.137,.155],[.076,.143,.152,.014],[.153,.109,.127,.016],[.278,.089,.092,.03],[.343,.078,.073,.028]],10),Oe(F,I,[[.27,.094,.102,.027],[.353,.103,.099,.034],[.396,.083,.065,.044]],10),Oe(F,r?Wn:I,[[.147,.074,.061,.099],[.334,.097,.058,.103],[.383,.07,.032,.107]],8),xt(F,mr,[-.068,-.083,.391],[.068,-.083,.391],.007),r&&J(F,v,[[-.341,.013,.024,.11],[-.261,.059,.074,.137],[-.104,.076,.081,.226]],8),(s||o)&&(xt(F,s?qa:Wn,[0,.134,.042],[0,.049,.297],.062,.026),ft(F,v,0,.151,-.061,.059,.036,.105));let B=os.map(P=>{let U=bt(F,P*.077,.109,-.066);if(J(U,M,[[-.014,.033,.039],[.101,.064,.038],[.169,.05,.028],[.217,.008,.01]],7),ft(U,s?qa:11892837,0,.112,.026,.043,.088,.012,6),ft(F,mr,P*.064,.004,.377,.021,.017,.024,6,3),(o||s)&&(xt(F,v,[P*.101,.104,.047],[P*.071,.036,.277],.03,.024),xt(F,pr,[P*.105,.078,.079],[P*.084,.024,.239],.022,.017)),n){xt(F,M,[P*.066,.104,-.041],[P*.074,.256,-.086],.047,.031,7),ft(F,v,P*.074,.257,-.087,.044,.036,.045);for(let G=0;G<3;G++)ft(F,11886887,P*.129,-.034+G*.055,-.044,.012,.02,.031)}else if(!s){let G=e%2?.72:1,z=bt(F,P*.061,.122,-.048);z.scale.setScalar(G),z.rotation.x=-.37,J(z,r?12098677:mb,[[0,.054,.062],[.14,.043,.045,-.104,.028*P],[.272,.032,.038,-.197,.078*P],[r?.332:.44,.022,.021,-.233,.106*P],[r?.348:.537,.005,.006,r?-.331:-.193,.088*P]],7)}return Ya(F,P,.116,.048,.118,.027),{s:P,ear:U}});return(P,U,G,z)=>{T(P,G);let O=he(.89*U+e),q=he(1.34*U+e);w.rotation.set(.034*q+.058*G*he(2*P)+z*(n?.48:o?-.14:.81),.067*O+.102*z*he(U*2),0),F.rotation.set((s?.704:.341)+.048*q+z*(o?-.22:.191),.128*O+.228*z*yn(U*2),.03*q),R.rotation.set(r?1.6:.12+.074*q,0,.24*he(2.84*U+e)+.236*z*he(5*U));for(let{s:Q,ear:at}of B){let W=he(5.18*U+Q);at.rotation.set(-.65+.131*W,0,-Q*((s?.38:r?1.97:1.17)+.087*W+.43*z*W))}}}function yb(i,t,e){let n=t==="bear",s=!n&&e%2===0,r=n?e%2?6043696:7817778:s?14256441:15181911,o=n?13208925:16770742,a=n?4466468:7812123,c=bt(i),l=Jf(c,t,n?.671:.676,n?.21:.146,.456,n?1:1.1,r,n?a:r,n?.137:.087),h=n?.44:.264;Oe(c,r,[[-.734,.107,.144],[-.612,h*.77,h*.92,-.046],[-.412,h*.88,h,-.041],[-.13,h*.87,h*.84],[.226,h*.95,h*1.04,-.003],[.451,h*.89,h*1.045,-.081],[.621,h*.66,h*.82,-.094],[.733,.103,.119,-.107]],11);let u;n?(ft(c,r,0,.074,-.665,.089,.092,.146),ft(c,r,0,.228,.366,.347,.279,.301,9,5)):(ft(c,o,0,-.158,.032,.162,.102,.41,9),u=$f(c,r,.14,-.663,.59,.041,a,.473));let f=bt(c,0,.101,.493);ft(f,r,0,.102,.132,.231,.237,.281,9,5);let d=bt(f,0,n?.079:.219,n?.308:.248);if(n&&d.scale.setScalar(1.122),s){J(d,a,[[-.534,.076,.112,-.127],[-.362,.281,.242,-.106],[-.19,.353,.296,-.106],[.114,.347,.279,-.121],[.314,.202,.201,-.123]],12,.073);for(let g=0;g<15;g++){let _=g*2*vo/15,M=yn(_),v=bt(d,.231*he(_),M*.239,-.067);J(v,g%2?10440483:8929566,[[-.133,.096,.142],[.032,.121,.189],[.141,.089,.135,-.061],[.176-.044*M,.024,.021,-.131]],7),v.rotation.z=-_+.22*he(_)}}ft(d,r,0,0,.03,.225,.215,.239,11,7);let m=bt(d,0,-.102,.139),x=n?.413:.358,p=x-.154;ft(m,o,0,-.066,p*.55,.116,.061,p*.62,8),ft(m,5841448,0,-.018,p*.55,.096,.02,p*.6,8),ft(m,13331307,0,-.002,p*.747,.068,.018,p*.378,8),Oe(d,o,[[.146,.146,.11,.061],[x-.075,.121,.089,.06],[x-.018,.091,.076,.057]],9),Oe(d,r,[[.133,.103,.066,-.061],[x-.044,.079,.049,-.011]],8),J(d,mr,[[-.069,.026,.016,x],[-.028,.084,.042,x-.006],[.009,.068,.047,x-.013]],8);for(let g of os)if(ft(d,a,g*.177,.156,-.051,.083,.086,.049,8),ft(d,n?10773063:14191449,g*.184,.16,-.024,.056,.06,.037,7),xt(d,r,[g*.049,.098,.225],[g*.159,.088,.166],.041,.032),Ya(d,g,.106,.049,.218,.027),!n){ft(d,o,g*.062,-.075,.285,.087,.068,.082,8);for(let _=0;_<3;_++)xt(d,pr,[g*.104,-.055-_*.017,.337],[g*(.237-.013*_),-.048-.039*_,.287],.003,.001);xt(d,Wn,[g*.08,-.103,.274],[g*.078,-.197,.285],.024,.002,6),xt(m,Wn,[g*.072,-.038,.106],[g*.074,.027,.119],.017,.003,6)}return(g,_,M,v)=>{l(g,M);let b=n?.049*v*he(11*_):0;f.rotation.x=.076*M*he(2*g)+.04*he(1.3*_+e)-.288*v,d.rotation.set(.044*he(_*1.77)+b-.14*v,.189*yn(.92*_+e)+.17*v*he(2*_),.041*he(_)),m.rotation.x=(n?.18:.86)*v+.051*(1+he(2.98*_)),u&&(u.rotation.z=.318*he(2.1*_+e)+.546*v*yn(4.23*_))}}function Mb(i,t){let e=t%2?13673594:10453102,n=bt(i);ft(n,e,0,0,-.028,.107,.129,.182,10,6),ft(n,Wn,0,-.019,.063,.077,.102,.107,8),ft(n,pr,0,.019,-.214,.051,.056,.063,8);let s=bt(n,0,.043,.125);ft(s,e,0,.016,.017,.089,.091,.094,9,6);let r=bt(s,0,0,.101);ft(r,13599090,0,0,.021,.014,.009,.011);let o=os.map(a=>{ft(r,Wn,a*.022,-.013,0,.034,.027,.023);for(let u=-1;u<=1;u++)xt(r,Wn,[a*.041,-.01,.009],[a*.113,.016*u,.008],.0017,6e-4);Ya(s,a,.062,.032,.073,.014);let c=bt(s,a*.036,.069,-.011);J(c,e,[[-.011,.019,.016],[.081,.036,.023,-.026],[.171,.029,.017,-.037],[.213,.009,.009,-.028]],8),ft(c,13272188,0,.109,-.006,.021,.081,.009,8).rotation.x=-.14;let l=bt(n,a*.067,-.007,-.103);ft(l,e,0,-.014,.005,.056,.091,.089,8),ft(l,Wn,0,-.103,.011,.036,.022,.088,7);let h=bt(n,a*.043,-.043,.089);return xt(h,e,[0,.02,0],[0,-.079,.012],.032,.021,7),ft(h,Wn,0,-.073,.028,.023,.016,.044,7),{s:a,ear:c,front:h,hind:l}});return(a,c,l,h)=>{let u=Math.max(0,he(a))*l;n.position.y=.132+.087*u,s.rotation.set(.068*he(3*c)-.287*h,.252*he(1.41*c+t),.172*h),r.position.y=.004*he(19*c+.42*t);for(let{s:f,ear:d,front:m,hind:x}of o)d.rotation.set(-.84+.16*he(2.3*c+f)+.914*h,0,-f*(.418-.263*h)),m.rotation.x=-.72*l*yn(a+f*.11),x.rotation.x=-.62*l*yn(a+.89+f*.16),m.position.y=-.043+.033*Math.max(0,he(m.rotation.x)),x.position.y=-.007+.045*Math.abs(he(x.rotation.x))}}function vb(i,t){let r=bt(i,0,.171);Oe(r,2368820,[[-.239,.049,.046,-.036],[-.136,.106,.089,.016],[.017,.116,.125],[.098,.089,.119,-.026],[.169,.059,.069,-.054]],10);let o=bt(r,0,.066,.094);ft(o,3487820,0,.064,.043,.076,.076,.093,10,6),J(o,2368820,[[-.067,.077,.066,.044],[.033,.088,.077,.02],[.069,.06,.06,.039]]),Oe(o,1250080,[[.084,.041,.046,-.063],[.136,.034,.039,-.055],[.208,.013,.024,-.043],[.228,.006,.005,-.022]],8);let a=bt(r,0,-.012,-.154);for(let l=-3;l<=3;l++)ft(a,l%2?1250080:2368820,l*.02,0,-.116,.028,.011,.153-Math.abs(l)*.016,6,3).rotation.y=-l*.069;let c=os.map(l=>{Ya(o,l,.063,.081,.082,.011);let h=bt(r,l*.093,.079,.085);ft(h,3487820,l*.099,0,-.083,.133,.029,.136,9);let u=bt(h,l*.171,0,-.029);for(let m=0;m<9;m++){let x=m/8,p=ft(u,m%2?1250080:2368820,l*(.184-.186*x),0,-.021-.18*x,.192-.058*x,.011,.034,6,3);p.rotation.y=l*(.137+1.084*x)}for(let m=0;m<6;m++)ft(h,m%2?2368820:3487820,l*(.224-.023*m),.018,-.015-.034*m,.099,.014,.028,6,3).rotation.y=l*m*.18;let f=bt(r,l*.042,-.051);xt(f,1250080,[0,0,0],[0,-.063,-.034],.014,.01),xt(f,1250080,[0,-.063,-.034],[0,-.112,.004],.01,.008);let d=bt(f,0,-.112,.004);for(let m=-1;m<=1;m++)xt(d,mr,[0,0,0],[m*.036,-.006,.061],.006,.002);return xt(d,mr,[0,0,0],[0,-.006,-.047],.005,.002),{s:l,wing:h,tip:u,leg:f,foot:d}});return(l,h,u,f)=>{let d=he(21*h);o.rotation.set(.142*he(h*2.7+t)-.252*f,.47*yn(2*h+t),.093*he(4*h)),o.position.z=.094+.021*yn(2*l)*u,a.rotation.x=.171-.284*f;for(let{s:m,wing:x,tip:p,leg:g,foot:_}of c)x.rotation.set(-1.24*(1-f),1.54*m*(1-f),m*f*(.41+.72*d),"YXZ"),x.scale.set(.79+.21*f,1,.45+.55*f),p.rotation.z=m*f*.19*he(21*h-.93),g.rotation.x=-m*.473*u*yn(l),g.position.y=-.051+.02*u*Math.max(0,-m*he(l)),_.rotation.x=-g.rotation.x}}function fh(i,t=0){let e=new fe,n=i==="elephant"?xb(e,t):i==="rabbit"?Mb(e,t):i==="raven"?vb(e,t):i==="bear"||i==="lion"?yb(e,i,t):_b(e,i,t),s=(r=0,o=0,a=0,c=0)=>n(r,o,a,c);return s(),{root:e,pose:s}}var bo=8.836,T0=[.48,4.77,9.06],dh=2*Math.PI,Qf={elephant:1.5,giraffe:1.6,lion:1.1,bear:1,zebra:1.35,donkey:1.06,sheep:.64,goat:.75,gazelle:1,rabbit:.4,raven:.22,dove:.14},bb={elephant:2.55,giraffe:2.85,zebra:1.95,lion:1.9,bear:1.8},Sb={elephant:3.3,giraffe:1.9,zebra:1.8,lion:1.75,bear:2.15,donkey:1.4,gazelle:1.25,sheep:1.1,goat:1,rabbit:.6,dove:.35,raven:.56};function Tb(){let i=[];function t(n,s,r,o,a,c){i.push({story:n,deck:s,family:!0,path:Ae(0,r,o,.85,!0),s:a,speed:c,stride:/wife/i.test(n)?1:1.12,size:1})}t("noah",0,-14,-4,1.26,.62),t("shem",0,2,20,10,.88),t("shemWife",0,-38,-18,24,.75),t("ham",1,-23,-2,16,.91),t("hamWife",1,2,22,10,.78),t("japheth",1,26,48,30,.83),t("wife",2,-12,1,16,.69),t("japhethWife",2,5,21,2.7,.76);function e(n,s,r,o,a=0){let c=r*bo;function l(u,f,d,m,x,p,g=0,_=0,M=0){i.push({story:n,deck:s,variant:u,size:x,s:_,speed:g,stride:Qf[n],perch:M,path:p||((v,b)=>Object.assign(b,{x:c+f,z:d,yaw:m}))})}let h=n==="dove"||n==="raven";if(h)for(let[u,f]of[0,1.66,-1.7].entries()){if(u===2&&!a)break;l(u,f,-3.55,u===1?-1.02:.61,1,null,0,0,1.15)}else l(0,-.55,o,.46,1),["elephant","giraffe"].includes(n)?l(1,2.05,o-.76,-.43,.88):l(1,0,0,0,.92,Ae(-6.25,c+.32,c+2.03,.86,!0),Qf[n]*.47,1.44);if(a){let u=Ae(-5.46,a*bo-2,a*bo+2,1.26,!0),f=h?4:5;for(let d=0;d<f;d++)l(d+3,0,0,0,.85+.05*(d%4),u,Qf[n]*.47,d*(8+dh*1.26)/f)}}e("elephant",0,-1,-5.04),e("giraffe",0,1,-4.76),e("lion",0,-3,-4.15),e("bear",0,3,-4.23),e("zebra",1,-1,-4.29),e("donkey",1,2,-4.02),e("sheep",1,1,-3.58,4),e("goat",1,-2,-3.81,-4),e("dove",2,1,-3.55,3),e("raven",2,-1,-3.55),e("gazelle",2,-2,-3.87,-4),e("rabbit",2,2,-3.26);for(let n of i)n.path(n.s,n);return i}function wb(i){return i.family?Fm(i.story):i.story==="donkey"?ui("unladen",i.variant):i.story==="dove"||i.story==="sheep"?ui(i.story,i.variant):fh(i.story,i.variant)}function w0(i,t,e,n,s){let r=new fe,o=new pe({roughness:.83,vertexColors:!0}),a=Ua(),c=new Ce({vertexColors:!0,transparent:!0,depthWrite:!1}),l=new Cn,h=new Kt,u=new ke,f=Tb(),d=[],m=new Map;i.add(r);for(let[R,w]of f.entries())w.part={id:w.story,...e[w.story],encounter:!0},m.set(w.part,w),w.phase=R*1.391,w.ground=T0[w.deck]+(w.family?0:w.perch||.003),w.radius=bb[w.story]||1.57,w.last=w.reaction=w.hold=-1/0;let x,p=0,g=!n,_=13;function M(R){if(Object.assign(R,ar(wb(R),o,R.radius)),R.object.scale.setScalar(R.size),R.object.userData.part=R.part,r.add(R.object),d.push(R.object),s&&!R.perch){R.shadow=new jt(a,c);let w=(Sb[R.story]||1.3)*R.size;R.shadow.scale.set(w,1,R.family?w:w*1.54),r.add(R.shadow)}}let v=new Kn(16772047,15,10),b=[0,1].map(()=>new Kn(16755797,0,9));s&&r.add(v,...b);function T(R){v.position.copy(R),v.position.y+=.68;let w=Math.max(.48,Math.min(9.06,R.y-1.61)),A=Math.floor(R.x/bo-.5);for(let[L,F]of b.entries()){let I=(A+L+.5)*bo;F.position.set(I,w+2.32,-2),F.intensity=Math.abs(I)>66?0:17*(1-(Math.abs(I-R.x)/bo)**3)}}function y(R,w,A=!1){let L=g&&x&&document.visibilityState!=="hidden"?Math.min((R-x)/1e3,.22):0;if(x=R,r.visible=w||A,!r.visible)return!1;_=w?13:46;let F=w?L:0;p+=F;let I=t.position;s&&(v.visible=b[0].visible=b[1].visible=w,w&&T(I)),l.setFromProjectionMatrix(h.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let B=!1;for(let P of f){let U=p+P.phase,G=p-P.reaction,z=Math.sin(Math.PI*Math.min(1,G/3.2)),O=p<P.hold?0:P.speed;P.s+=F*O,P.path(P.s,P);let{x:q,z:Q,yaw:at,ground:W}=P,lt=Math.abs(I.y-1.61-T0[P.deck]),pt=Math.hypot(I.x-q,I.z-Q);if(P.family){if(pt<1.35&&lt<1){let Wt=Q>I.z?1:-1;Q=_e.clamp(Q+Wt*Math.max(0,.66-pt*.49),-1.45,1.44)}if(p<P.hold){let Wt=_e.smoothstep(P.hold-p,0,.62);at+=Math.atan2(Math.sin(P.look-at),Math.cos(P.look-at))*Wt}}else if(P.story==="dove"&&z>.001){let Wt=G/3.2;W+=1.29*z,Q-=1.45*z,q+=.57*Math.sin(dh*Wt),at=dh*(1-Wt)+P.yaw}else P.speed||(at+=.09*Math.sin(U*.73));u.center.set(q,W+.85,Q),u.radius=P.radius;let Pt=u.center.distanceTo(I),Dt=(w?lt<2.45&&Pt<(P.family?38:s?26:17):Pt<(s?46:24))&&(!P.family||Math.hypot(I.x-q,I.z-Q)>.39)&&l.intersectsSphere(u);if(P.object&&(P.object.visible=Dt),P.shadow&&(P.shadow.visible=Dt),!!Dt){if(P.object||M(P),P.object.position.set(q,W,Q),P.object.rotation.y=at,P.object.updateMatrixWorld(),P.shadow&&(P.shadow.position.set(q,P.ground+.009,Q),P.shadow.rotation.y=at),p-P.last>=(Pt<9?.03:Pt<17?.07:.15)){let Wt=P.story==="dove"?Math.min(1,z*5):z;P.pose(P.phase+P.s*dh/(P.stride*P.size),U,+!!O,Wt),P.last=p}B=!0}}return w&&g&&B}function S(R,w,A){R.look=Math.atan2(w-R.x,A-R.z),R.hold=p+5,R.last=-1/0}return{update:y,visit(R){let w=f.find(F=>F.story===R&&F.family);if(!w)return;let A=w.x+(w.x>0?-2.35:2.35),L=w.z>0?-1.61:1.6;return S(w,A,L),[[A,w.ground,L],[w.x,w.ground+1.23,w.z]]},hits(R,w){if(!r.visible)return null;let A=R.intersectObjects(d.filter(L=>L.visible),!1)[0];return A&&A.distance<Math.min(w,_)?A.object.userData.part:null},passenger(R){return f.find(w=>w.story===R)?.part},greet(R,w=!1){let A=m.get(R);return!A||!g||!w&&(!A.object?.visible||A.object.position.distanceTo(t.position)>14)?!1:(A.family?S(A,t.position.x,t.position.z):A.speed&&(A.hold=p+3.2),(A.story!=="dove"||p-A.reaction>3.2)&&(A.reaction=p),!0)},pause(R){g=!R}}}var{sin:ln,cos:as,PI:xh}=Math,sd=[-1,1],mh=16775391,Ka=15194558,xi=15972146,To=16768368,Ps=2185368,gr=7808852,So=12398647,td=13463873;function _i(i,t,e,n,s,r,o,a){return Pi(i,t,new Ti(r,o,a),e,n,s)}function rd({skirt:i,chest:t,head:e},n){J(e,mh,[[.171,.103,.119],[.235,.117,.127],[n?.319:.266,.098,.1],[n?.34:.281,.061,.067]],12);for(let r=0;r<(n?3:1);r++){let o=.187+r*.043;J(e,r%2?mh:Ka,[[o,.116,.127],[o+.032,.114,.126]],12).rotation.z=r%2?-.065:.043}J(t,n?gr:mh,[[.022,.19,.155],[.103,.18,.146],[.145,.187,.148]],12);for(let[r,o]of(n?[xi,So,Ps,To]:[Ps,gr,So]).entries()){let a=.046+r*.027;J(t,o,[[a,.192,.157],[a+.012,.191,.157]],12)}if(!n){J(t,Ka,[[-.162,.045,.02,.17,-.125],[.111,.036,.023,.129,-.09]],7);return}J(e,Ps,[[.183,.12,.129],[.201,.12,.128]],12),_i(e,xi,0,.196,.13,.159,.059,.011);for(let r of sd)_i(e,To,0,.196+r*.023,.137,.16,.005,.006),_i(e,To,r*.075,.196,.137,.005,.043,.006);J(i,Ps,[[-.659,.268,.299,.043],[-.493,.253,.277,.047],[-.18,.225,.188,.021],[.005,.183,.134]],16,.046),J(i,1591165,[[-.662,.272,.302,.043],[-.627,.27,.301,.043]],16,.046);for(let r=0;r<24;r++){let o=xh*r/12,a=.261*ln(o),c=.043+.288*as(o);if(r%2){let l=[So,Ps,gr][(r-1)/2%3];ft(i,l,a,-.684,c,.024,.035,.024),xt(i,l,[a,-.704,c],[a,-.72,c],.005,.014)}else J(i,xi,[[-.702,.026,.026,c,a],[-.688,.02,.02,c,a],[-.648,.012,.012,c,a]],6),ft(i,To,a,-.707,c,.008,.01,.008,5,3)}J(t,Ps,[[.123,.192,.156],[.33,.219,.154,.012],[.429,.228,.13],[.486,.152,.108],[.501,.072,.077]],12),J(i,gr,[[-.256,.246,.235,.03],[-.138,.231,.187,.02],[.01,.185,.146]],14);for(let[r,o]of[xi,So,Ps].entries()){let a=-.248+r*.022,c=.251-r*.003,l=.24-r*.008;J(i,o,[[a,c,l,.03],[a+.014,c-.002,l-.004,.03]],14)}for(let r of sd){let o=.123*r;J(t,gr,[[.13,.061,.04,.113,o*.8],[.31,.069,.043,.126,o],[.453,.07,.092,.032,o],[.492,.071,.104,0,o]],8),J(t,gr,[[.13,.101,.038,-.121,o*.59],[.373,.1,.047,-.117,o*.72],[.489,.069,.056,-.055,o]],8);for(let a of[-1,1]){let c=o+a*.047;xt(t,a===1?xi:So,[c,.138,.136],[c,.333,.16],.008),xt(t,a===1?xi:So,[c,.333,.16],[c,.483,.072],.008)}ft(t,xi,o,.494,.032,.048,.018,.064,9),ft(t,2432552,o,.509,.032,.036,.018,.051,9),xt(t,To,[o,.487,.078],[o,.442,.148],.008),xt(t,xi,[o,.442,.148],[.101*r,.396,.193],.008),xt(t,Ps,[.101*r,.187,.194],[o,.125,.129],.009)}_i(t,xi,0,.292,.177,.222,.222,.032),_i(t,gr,0,.292,.196,.207,.207,.01);let s=[13767727,16752660,492109,1619643,2179514,11686451,15562540,8235967,9189560,11779120,2367016,3380583];for(let[r,o]of s.entries()){let a=(r%3-1)*.067,c=.369-.051*Math.floor(r/3);_i(t,xi,a,c,.204,.059,.046,.01),ft(t,o,a,c,.21,.025,.02,.012,8,4),ft(t,16773079,a-.008,c+.008,.221,.006,.003,.002,5,3)}}var A0=new N(0,-1,0),gh=new N,Za=new N,ph=new N,ed=new N,nd=new N,Ab=new Ke,id=new Ke;function hn({s:i,arm:t,elbow:e,hand:n},s,r,o,a=xh/2){let c=Ab.copy(t.parent.quaternion).invert();gh.set(s,r+.075*as(a),o-.075*ln(a)).applyQuaternion(c).sub(t.position);let l=_e.clamp(gh.length(),.049,.5429);Za.copy(gh).normalize(),ph.set(.84*i,-1,-.38),ph.addScaledVector(Za,-ph.dot(Za)).normalize();let h=(l*l+.294**2-.249**2)/(2*l);ed.copy(Za).multiplyScalar(h).addScaledVector(ph,Math.sqrt(Math.max(0,.294**2-h*h))),t.quaternion.setFromUnitVectors(A0,nd.copy(ed).normalize()),nd.copy(Za).multiplyScalar(l).sub(ed).normalize(),id.setFromUnitVectors(A0,nd),e.quaternion.copy(t.quaternion).invert().multiply(id),n.rotation.set(-a,0,0),n.quaternion.premultiply(c).premultiply(id.invert())}function Eb({body:i,chest:t,head:e,limbs:[n,s]}){let r=bt(i);J(r,xi,[[-.035,.051,.051],[.012,.094,.094],[.04,.102,.102]],12),J(r,To,[[.027,.104,.104],[.041,.103,.103]],12),ft(r,11036207,0,.039,0,.093,.014,.093,10);for(let o=0;o<8;o++)ft(r,o%2?15781256:15045956,.061*as(o*2.4),.049,.062*ln(o*2.4),.021,.013,.024,5,3);return(o,a)=>{let c=(.5-.5*as(1.46*o))*(1-a)+a,l=ln(xh*c);t.rotation.set(.043+.2*c,-.035*l,0),e.rotation.set(.31-.13*c,.18-.2*c,0),r.position.set(.182,.155+.018*l,.354),hn(s,.195,r.position.y-.056,.36),hn(n,.061-.102*c,.25+.131*l-.089*c,.37+.231*c,1.53-.48*c)}}function Rb({chest:i,head:t,limbs:e}){return(n,s)=>{let r=(.5+.5*as(n*2.04))*(1-s);i.rotation.set(.134+.34*r,0,0),t.rotation.x=.39-.18*r-.15*s;for(let o of e){let a=o.s;hn(o,a*(.026+.059*r),.254-.198*r+a*.014*ln(n*9),.491+.088*r+a*.052*ln(n*9)*(1-r),1.43-.45*r)}}}function Cb({body:i,chest:t,head:e,limbs:[n,s]}){let r=bt(i);xt(r,td,[0,0,-.076],[0,0,.836],.018,.014,7),xt(r,14850664,[0,0,-.096],[0,0,-.057],.025,.021,7),xt(r,td,[-.071,0,.831],[.071,0,.831],.016);for(let o of[-.067,0,.067])xt(r,td,[o,0,.831],[o,-.031,1.044],.014,.003);return(o,a)=>{let c=.5-.5*as(o*2.61),l=.21+.103*ln(o*1.39);t.rotation.set(.142*c,-.12+.05*l,0),e.rotation.x=.183-.11*a,r.rotation.set(.218+.052*c-.132*a,l,0,"YXZ"),r.position.set(-.146,.549+.023*c+.056*a,.259+.085*c),hn(n,...r.position.toArray(),1.96);let h=gh.set(0,0,.214).applyQuaternion(r.quaternion).add(r.position);hn(s,h.x,h.y,h.z,1.91)}}function Ib({body:i,head:t,limbs:e},n){let s=bt(i),r=[9716564,3430535,8603252][n%3];xt(s,r,[-.414,0,0],[.414,0,0],.123,.123,14);for(let o of sd){xt(s,Ka,[o*.311,0,0],[o*.341,0,0],.126,.126,14);for(let a of[.037,.081,.109])Pi(s,Ka,new ys(a,.005,4,14),o*.414).rotation.y=xh/2}return(o,a)=>{s.position.set(0,.147+.103*a+.011*ln(2*o),.349),t.rotation.x+=.093*a;for(let c of e)hn(c,c.s*.227,s.position.y-.13,.362)}}function Pb({body:i,head:t,chest:e,limbs:[n,s]}){let r=bt(i);for(let o=0;o<5;o++){let a=Pi(r,o%2?13144662:15384449,new ys(.137,.012,5,16),.011*as(o*2),0,.017*o);a.scale.y=1.36,a.rotation.z=.091*ln(2*o)}return xt(r,7950380,[-.023,.179,.033],[.022,.179,.033],.051),(o,a)=>{let c=.5+.5*ln(2.1*o);t.rotation.x=.33-.19*a,e.rotation.x=.147*c,r.position.set(.043,-.063+.09*a+.036*c,.347),hn(s,.07,r.position.y+.18,.371),hn(n,-.089,r.position.y+.142-.221*c,.406,1.78-.72*c)}}function E0({body:i,head:t,limbs:e},n){let s=bt(i),r=n?15316835:14517578;J(s,n?11499327:12016695,[[-.064,.132,.132],[-.041,.168,.168],[.056,.211,.211]],14),J(s,r,[[.037,.211,.211],[.06,.217,.217]],14),ft(s,n?14986316:16770738,0,.051,0,.201,.05,.201,12);for(let o=0;o<14;o++){let a=o*2.4,c=.036+.114*o/14;ft(s,o%2?r:16767603,c*as(a),.101-.07*c,c*ln(a),.011,.008,.021,5,3).rotation.y=a}return(o,a)=>{t.rotation.x+=(n?.26:.075)-.1*a;let c=n?ln(o*6.92)*(.06+.027*a):0;s.position.set(c,.141+.105*a+.011*ln(o*2),.402+.041*a),s.rotation.z=-c;for(let l of e){let h=l.s;hn(l,c+h*.207,s.position.y-h*.207*c,s.position.z)}}}var Lb={aaron:Eb,wash:Rb,altar:Cb,fabric:Ib,posts:Pb,flour:i=>E0(i,!1),grain:i=>E0(i,!0),guard:({head:i,limbs:[t]})=>(e,n)=>{let s=ln(.85*e);i.rotation.y=.62*s*(1-n);let r=(1-n)*(.5+.5*ln(e*.71));hn(t,-.168+.055*s,.226+.509*r,.321-.166*r,1.51+1.16*r)},offerer:({head:i,limbs:[t]})=>(e,n)=>{i.rotation.y=-.32+.221*ln(e*.96)+.25*n,i.rotation.x=.194-.116*n,hn(t,-.421-.062*ln(e*1.59),.014+.213*n,.321+.069*as(e*1.59),1.04+.83*n)}},Db={aaron:0,wash:1,altar:2,oil:5,guard:2,fabric:1,posts:4,flour:3,offerer:0,jar:4,grain:1};function R0(i,t=0){t+=Db[i]??0;let e=["aaron","wash","altar"].includes(i),n=i==="aaron",s=["jar","flour","grain"].includes(i),r=[4682608,11626817,4481156,13935203,8864590,6849615],o={robe:e?mh:r[t%r.length],trim:e?Ka:[16769707,15125142,16177335][t%3],hair:n?11903626:void 0,load:i==="jar"||i==="oil"?"jar":void 0,elder:n,priest:e,grip:i==="altar"},a=new fe,c={},l=fo(a,s?"woman":"man",t,o,c);e&&rd(c,n);let h=Lb[i]?.(c,t),u=(f=0,d=0,m=0,x=0)=>{l(f,d,m,h?0:x),h?.(d,x)};return u(),{root:a,pose:u}}var{PI:_h,sin:C0,cos:Nb}=Math,Ub={man:1.12,woman:1,jar:1,flour:1,sheep:.64,goat:.75,donkey:1.06};function Fb(){let i=[];function t(r,o,a,c,l,h=0,u=1){i.push({kind:r,path:o,start:a,speed:c,story:l,variant:h,size:u})}function e(r,o,a,c,l=r,h=0){t(r,(u,f)=>Object.assign(f,{x:o,z:a,yaw:c}),0,0,l,h)}e("aaron",-7.5,-.71,-.14),e("altar",12.71,.16,-_h/2,"altarPriest"),e("wash",4.45,-1.1,0),e("guard",23.19,-2.59,1.31),e("offerer",15.74,2.52,-2.12),e("sheep",15.02,2.98,-1.94,"sheep",2),e("flour",17.62,-2.54,-1.26),e("oil",19.96,2.34,-1.94);let n=Ae(0,14.55,42.4,.65,!0);function s(r,o){n(r,o),o.z*=.54+.46*_e.smoothstep(Math.abs(o.x-22.25),.22,2)}for(let[r,o]of[["offerer",40],["sheep",38.54],["flour",46.1],["oil",33.1],["man",8],["woman",16.43],["man",24.3],["woman",2]])t(r,s,o,.78,r==="man"||r==="woman"?"family":r,Math.floor(o)%7);e("posts",5.4,-36,1.45),e("fabric",-34.6,2.37,2.44),e("guard",-1.6,24,-.52,"guard",2),e("guard",34.1,-2.9,-1.92,"guard",3),e("grain",60.7,11.4,0),e("woman",64,7.1,_h/2,"family",5),e("jar",59,5.25,-2.3),e("goat",-33,57,.22),e("goat",-34.39,58.25,2.3,"goat",1),e("donkey",35,-57,-1.53),t("fabric",Ae(0,-43,-29,.83,!0),4,.72,"fabric",2),t("posts",Ae(0,-38,-20,.91),10,.73,"posts",1),t("guard",Ae(15,-19,19,.57,!0),23,.75,"guard",2),t("guard",Ae(-15,-19,19,.63,!0),4,.7,"guard",4);for(let r of[-1,1]){let o=Ae(48*r,-39,39,.83),a=Ae(44*r,-43,43,.78,!0);for(let[c,l]of[[o,0],[a,8]]){let h=r===1?.86:.74,u=[["woman",3],["man",5],["jar",21],["man",36],["donkey",34.37],["woman",62],["man",93],["sheep",91.58],["sheep",90.21],["goat",88.71],["woman",119],["man",138]];for(let[f,[d,m]]of u.entries()){let x=d==="man"||d==="woman"?"family":d;t(d,c,m+l,h,x,(f+l+r+1)%7,1-f%3*.035)}}for(let c of[-34,0,34])for(let l of[!0,!1]){let h=l?52:48,u=Ae(c,r<0?-71:h,r<0?-h:71,.86,l);t("man",u,4,.72,"family",(34+c)%6),t("woman",u,21.3,.72,"family",r+3)}}return i}function od(i,t){return i==="goat"?fh(i,t):["sheep","donkey","man","woman","merchant"].includes(i)?ui(i,t):R0(i,t)}function I0(i,t,e,n,s){return ad(i,t,e,n,s,Fb(),od)}function ad(i,t,e,n,s,r,o,a){let c=new fe,l=new pe({roughness:.82,vertexColors:!0}),h=Ua(),u=new Ce({vertexColors:!0,transparent:!0,depthWrite:!1}),f=new Cn,d=new Kt,m=new ke(void 0,1.86),x=[];i.add(c);let p=!n,g,_=0;for(let[b,T]of r.entries())T.part={id:T.story,...e[T.story],encounter:!0},T.phase=b*1.5727,T.last=T.reaction=-1/0;function M(b){if(Object.assign(b,ar(o(b.kind,b.variant),l,1.9)),b.object.scale.setScalar(b.size),b.object.userData.part=b.part,c.add(b.object),x.push(b.object),s){b.shadow=new jt(h,u);let T=["sheep","goat","donkey"].includes(b.kind);b.shadow.scale.set(1.19,1,T?2.19:1.36),c.add(b.shadow)}}function v(b,T){let y=p&&g&&document.visibilityState!=="hidden"?Math.min((b-g)/1e3,.22):0;if(g=b,c.visible=T,!T)return!1;_+=y;let S=t.position;f.setFromProjectionMatrix(d.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse));let R=S.x<0&&S.x>(a?-26.7:-13.5)&&Math.abs(S.z)<(a?4.45:2.25),w=!1;for(let A of r){let L=A.start+_*A.speed;A.path(L,A);let{x:F,z:I,yaw:B}=A,P=Math.hypot(S.x-F,S.z-I);if(P<1.28&&A.speed&&(a||Math.abs(F-22.25)>1.16)){let z=Nb(B),O=-C0(B),Q=((S.x-F)*z+(S.z-I)*O>0?-1:1)*Math.max(0,.68-P*.52);F+=z*Q,I+=O*Q}let U=A.y??a?.(F,I)??0;m.center.set(F,U+.85,I);let G=P<(R?a?23:12:s?43:24)&&Math.hypot(S.x-F,S.z-I)>.39&&f.intersectsSphere(m);if(A.object&&(A.object.visible=G),A.shadow&&(A.shadow.visible=G),!!G){if(A.object||M(A),A.object.position.set(F,U,I),A.object.rotation.y=B,A.object.updateMatrixWorld(),A.shadow){if(A.shadow.position.set(F,U+.015,I),a){let z=a(F+.1,I)-a(F-.1,I),O=a(F,I+.1)-a(F,I-.1);A.shadow.rotation.set(Math.atan(-5*O),B,Math.atan(5*z),"XZY")}A.shadow.rotation.y=B}if(_-A.last>=(P<9?.03:P<20?.07:.16)){let z=C0(_h*Math.min(1,(_-A.reaction)/2.9));A.pose(A.phase+L*2*_h/((Ub[A.kind]||1.12)*A.size),_+A.phase,+!!A.speed,z),A.last=_}w=!0}}return p&&w}return{update:v,hits(b,T){if(!c.visible)return null;let y=b.intersectObjects(x.filter(S=>S.visible),!1)[0];return y&&y.distance<Math.min(T,14)?y.object.userData.part:null},greet(b){let T=r.find(y=>y.part===b);return!p||!T?.object?.visible?!1:(T.reaction=_,!0)},pause(b){p=!b}}}var{sin:He,cos:Ds,PI:wo}=Math,cd=[-1,1],P0=16775391,L0=15194558,D0=13529667,ld=16760713,Mh=10769709,cs=6763294,ja=16770738,hd=15446585,vh=16768113,Ls=9785631,yh=new N;function ls(i,t,e,n,s,r){yh.set(e,n,s).applyQuaternion(t.quaternion).add(t.position),hn(i,yh.x,yh.y,yh.z,r)}function Ja(i,t,e,n,s,r,o){return Pi(i,t,new ys(e,n,5,20),s,r,o)}function Ob({body:i,head:t,chest:e,limbs:[n,s]}){let r=bt(i);J(r,Mh,[[-.079,.103,.059],[-.056,.168,.079],[.028,.187,.075],[.111,.16,.048]],14),J(r,cs,[[-.061,.165,.078],[-.049,.174,.082]],14),J(r,ja,[[.064,.18,.068],[.073,.176,.065]],14);for(let o of cd){let a=.391+o*.039,c=(l,h,u)=>[l,h,h,0,o*u];J(r,cs,[c(.044,.041,.134),c(.174,.022,.175),c(.25,.023,.214),c(a,.023,.192),c(a+.047,.028,.214)],8);for(let l of[a-.022,a+.009])xt(r,ja,[.193*o,l,0],[.195*o,l+.012,0],.025,.026,8);ft(r,Mh,.215*o,a+.053,0,.034,.027,.032,8),ft(r,ja,.215*o,a+.053,.029,.013,.012,.007),ft(r,4398353,.109*o,.016,.06,.022,.034,.012,8)}xt(r,Mh,[-.232,.345,0],[.232,.437,0],.019,.019,10),_i(r,cs,0,.047,.079,.186,.018,.018);for(let o=-4;o<=4;o++){let a=o*.035,c=.391+a*.199;xt(r,9856055,[o*.019,.049,.089],[a,c,.019],.0035,.003,5),xt(r,cs,[a,c,-.041],[a,c,.032],.007,.008),ft(r,ja,a,c,.033,.011,.01,.006,5,3)}return(o,a)=>{let c=He(o*5.29),l=He(1.7*o);r.position.set(.079,.071+.063*a+.012*l,.33),r.rotation.set(-.087,-.232,.092+.068*l-.17*a),e.rotation.y=-.062+.046*l,t.rotation.set(.158+.047*c-.15*a,.171+.059*l,0),ls(s,r,.153,.102,.017,1.76),ls(n,r,-.104+c*(.074+.029*a),.197+.026*Ds(o*5.29),.076,.22),n.hand.rotateZ(1.16)}}function Bb({body:i,head:t,limbs:e}){let n=e.map(s=>{let r=bt(i);return J(r,D0,[[0,.121,.121],[.007,.121,.121],[.022,.066,.066],[.046,.045,.045],[.051,.023,.023]],20),J(r,ld,[[.003,.123,.123],[.01,.122,.122]],20),J(r,Ls,[[.02,.079,.079],[.023,.074,.074]],20),xt(r,cs,[0,.041,0],[0,.117,0],.013,.018,8),ft(r,ld,0,.121,0,.022,.012,.022),{arm:s,disc:r}});return(s,r)=>{let o=4.23*s,a=(1-Ds(o))*.5;t.rotation.x=.066*He(o)-.115*r;for(let{arm:c,disc:l}of n){let{s:h}=c;l.position.set(h*(.003+.214*a),.34+.076*r+h*.051*a,.461-.11*a),l.rotation.set(.156*h*a,.22*h*a,-h*wo/2-.47*a),ls(c,l,0,.085,0,1.83)}}}function zb({body:i,head:t,chest:e,limbs:[n,s]}){let r=bt(i),o=13951463,a=16580607,c=[[.021,0],[.021,.014],[.013,.032],[.016,.402],[.023,.539],[.04,.628],[.073,.693],[.109,.724],[.115,.734],[.108,.737],[.065,.699],[.034,.634],[.017,.54],[.008,.492]];Pi(r,o,new fa(c.map(l=>new ut(...l)),16)).rotation.x=wo/2,xt(r,5465462,[0,0,.485],[0,0,.496],.009);for(let[l,h]of[[.028,.016],[.132,.017],[.291,.019],[.412,.021]])xt(r,a,[0,0,l],[0,0,l+.009],h,h+.001,12);return Ja(r,a,.026,.003,0,0,.554),Ja(r,a,.11,.005,0,0,.736),(l,h)=>{let u=Math.max(0,-Ds(1.51*l))**4*(1-h),f=.056+.043*He(l*2.7)+.143*h;t.rotation.set(-f+.114*u,.06*He(l*.95),0),e.rotation.set(.014*Ds(1.6*l),.063*He(l*.71),0),r.position.set(0,.085,.092).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(e.quaternion),r.position.y-=.151*u,r.position.z+=.119*u,r.quaternion.copy(e.quaternion).multiply(t.quaternion),r.rotateX(.48*u),ls(n,r,0,0,.093,2.14),ls(s,r,0,0,.246,2.04)}}function kb({head:i,chest:t,limbs:e}){let n=bt(i,0,.084,.093);return ft(n,4529697,0,0,0,.018,.012,.005,8),ft(n,12017233,0,-.008,.002,.013,.004,.004,6,3),(s,r)=>{let o=.5+.5*He(s*2.16);n.scale.y=.18+(.81+.23*r)*o*(.77+.33*He(s*12)),t.rotation.set(-.042*o,.081*He(1.23*s),0),i.rotation.set(-.041-.126*o-.087*r,.152*Ds(s*.85),.022*He(2*s));for(let a of e){let c=a.s;hn(a,c*(.109+.116*o+.177*r),.164+.105*o+.202*r+.029*c,.334+.069*o,1.94+.34*r),a.hand.rotateY(c*1.03)}}}function Gb({body:i,head:t,limbs:e}){let n=bt(i);J(n,D0,[[-.089,.091,.091],[-.066,.136,.136],[-.008,.19,.19],[.052,.212,.212],[.082,.221,.221]],18),J(n,Ls,[[-.097,.099,.099],[-.085,.102,.102]],16);for(let r of[.046,.068])J(n,ld,[[r,.22,.22],[r+.012,.224,.224]],18);J(n,6599349,[[.08,.205,.205],[.083,.207,.207]],18);let s=bt(n,0,.084);return Ja(s,12183768,.115,.004,0,0,0).rotation.x=wo/2,(r,o)=>{n.position.set(.018*He(r*1.6),.168+.132*o+.012*He(r*2),.403+.046*o),s.scale.setScalar(1+.294*He(r*3)),t.rotation.x=.15+.061*He(r*2)-.08*o;for(let a of e)ls(a,n,.211*a.s,.026,0,1.6)}}function Vb({body:i,chest:t,head:e,limbs:[n,s]}){let r=bt(i);J(r,hd,[[-.032,.042,.042],[-.016,.069,.069],[.041,.103,.103]],12),J(r,vh,[[.036,.106,.106],[.049,.106,.106]],12),ft(r,10905139,0,.048,0,.097,.022,.097,10);for(let o=0;o<9;o++)ft(r,o%2?14653774:ja,.069*Ds(o*2.7),.063,.069*He(o*2.7),.019,.014,.024,5,3);return(o,a)=>{let c=(.5-.5*Ds(1.47*o))*(1-a)+a,l=He(wo*c);t.rotation.set(.052+.191*c,0,0),e.rotation.set(.24-.13*c,.23-.26*c,0),r.position.set(.185,.222+.019*l,.306),ls(s,r,.009,-.053,0),hn(n,.075-.09*c,.297+.111*l-.01*c,.331+.29*c,1.52-.46*c)}}function Hb({body:i,head:t,chest:e,limbs:[n,s]}){let r=bt(i);_i(r,Mh,0,.11,0,.036,.42,.058),_i(r,cs,0,.247,0,.055,.164,.062);for(let o=0;o<4;o++)xt(r,13736796,[.018,.192+.036*o,0],[.088,.192+.036*o,0],.011,.009);for(let o of[-.076,.079])_i(r,Ls,0,o,0,.041,.017,.067);return Ja(r,cs,.034,.009,0,-.128,0),(o,a)=>{let c=He(.81*o);t.rotation.y=.56*c*(1-a),e.rotation.y=.152*c,r.position.set(.243,.113+.255*a+.025*He(2*o),.27+.11*a),r.rotation.z=-.27+.48*a+.14*c,ls(s,r,0,0,0,1.61),hn(n,-.156-.292*a,.104+.188*a,.279+.139*a,1.39+.599*a),n.hand.rotateY(.89*a)}}function Wb({body:i,head:t,chest:e,limbs:[n,s]}){let r=bt(i),o=J(r,hd,[[-.018,.318,.318],[.009,.343,.343],[.026,.336,.336],[.038,.291,.291],[.074,.095,.095],[.103,.066,.066],[.122,.031,.031]],28);o.rotation.x=wo/2;for(let[a,c,l]of[[.335,.019,vh],[.299,.038,Ls],[.107,.073,Ls],[.079,.092,vh]])Ja(r,l,a,.008,0,0,c);for(let a=0;a<12;a++){let c=wo*a/6,l=He(c),h=Ds(c);ft(r,a%2?16172880:vh,l*.199,h*.199,.057,.032,.078,.013,6,3).rotation.set(-.173,0,-c,"ZXY"),ft(r,Ls,l*.316,h*.316,.034,.012,.012,.009,5,3)}for(let a of cd)xt(r,cs,[0,a*.088,.018],[0,a*.088,-.076],.014);xt(r,cs,[0,-.088,-.076],[0,.088,-.076],.017),J(t,Ls,[[.174,.114,.132],[.243,.114,.124],[.306,.076,.087],[.343,.021,.022]],12),J(t,hd,[[.173,.117,.135],[.196,.118,.134]],12);for(let a of cd)J(t,Ls,[[.086,.014,.036,0,.1*a],[.211,.019,.066,0,.092*a]],7);return(a,c)=>{t.rotation.y=.417*He(.72*a)*(1-c),e.rotation.y=.105*He(a*.94),r.position.set(.193-.163*c,.039+.163*c+.011*He(2*a),.408+.084*c),r.rotation.set(.068,-.042+.303*(1-c),.043*He(a*1.5)),ls(s,r,0,0,-.076,1.52),hn(n,-.281+.137*c,.093+.272*c,.184+.031*c,1.54+.81*c)}}var Xb={harp:Ob,cymbals:Bb,trumpet:zb,singer:kb,bowl:Gb,incense:Vb,gatekeeper:Hb,royal:Wb},qb={harp:0,cymbals:4,trumpet:2,singer:6,bowl:1,incense:5,gatekeeper:3,royal:9};function N0(i,t=0){let e=new fe,n={},s=["trumpet","bowl","incense"].includes(i),r=i==="gatekeeper"||i==="royal",o={priest:s,grip:["cymbals","trumpet","royal"].includes(i),robe:r?i==="royal"?7876676:4154490:P0,trim:r?15907952:L0},a=fo(e,"man",t+qb[i],o,n);s?rd(n,!1):r||(J(n.skirt,P0,[[-.859,.254,.266,.017],[-.52,.234,.25,.036]],16,.05),J(n.skirt,L0,[[-.847,.258,.27,.017],[-.818,.256,.269,.02]],16,.05));let c=Xb[i](n);function l(h=0,u=0,f=0,d=0){a(h,u,f,0),c(u,d)}return l(),{root:e,pose:l}}function Yb(i,t){let e=n=>.2*Math.max(0,Math.min(n,8));return-e(t-62)-(t>104?e(Math.min(6,i-59)):0)}function Zb(){let i=[],{PI:t}=Math;function e(l,h,u,f,d=l,m=0,x=1){i.push({kind:l,path:h,start:u,speed:f,story:d,variant:m,size:x})}function n(l,h,u,f,d=l,m=0,x){e(l,(p,g)=>Object.assign(g,{x:h,z:u,y:x,yaw:f}),0,0,d,m)}for(let[l,h]of["trumpet","harp","singer","cymbals","harp"].entries())n(h,25.25+l*.63,-7.95+l*1.27,-.88,h,l);for(let[l,h]of["singer","trumpet","singer","harp","singer","cymbals"].entries())n(h,26.61+l*.61,-9.21+l*1.25,-1.55,h,l+2);n("gatekeeper",34.96,2.25,1.71),n("gatekeeper",35.12,-2.14,1.21,"gatekeeper",2),n("incense",-14.94,-.77,-.08,"priestIncense",2,.08),n("altar",18.5,4.2,t,"priestAltar",1,3.63),n("bowl",12.15,6.99,2.23,"priestWash",3),n("bowl",.48,11.82,-1.92,"priestBowl",1),e("bowl",Ae(10.1,-14,2,.61,!0),7,.68,"priestBowl",2),e("bowl",Ae(-10.1,-16,11,.59,!0),21,.71,"priestBowl",3),e("gatekeeper",Ae(31.87,4,15,.61),8,.67,"gatekeeper",4),n("flour",36.96,4.88,-2.38),n("oil",37.08,7.77,-2.66),n("offerer",37.14,-5.17,-.53),n("sheep",36.75,-4.29,-.65,"sheep",1),n("goat",37.72,-6.74,-.43),n("woman",38.36,-7.5,-.35,"pilgrim",2),n("man",44,5.57,-1.99,"pilgrim",5),n("woman",44.3,4.64,-1.8,"pilgrim",3);let s=Ae(0,31.5,49,.81,!0);for(let[l,[h,u]]of[["offerer",32],["sheep",30.6],["flour",25],["oil",20],["man",3],["woman",11]].entries())e(h,s,u,.68,l>3?"pilgrim":h,l);let r=Ae(40,-13,115,1.18),o=Ae(40,17,112,2.47);for(let[l,h]of[r,o].entries()){let u=l?.91:.81,f=[["man",4],["woman",10],["man",18],["woman",23],["offerer",37],["sheep",35.5],["man",50],["woman",52.4],["man",61],["jar",75],["man",84],["woman",96],["man",114],["donkey",112.21],["woman",125],["man",141],["woman",150],["offerer",165],["sheep",163.6],["sheep",162.34],["goat",160.85],["man",179],["flour",185],["woman",190]];l||f.push(["man",205],["jar",211],["woman",219],["oil",233],["man",241],["flour",251]);for(let[d,[m,x]]of f.entries())e(m,h,x,u,["man","woman"].includes(m)?"pilgrim":m,(l+d)%7,1.024-.028*(d%4))}n("royal",29.6,48.26,1.28,"palaceGuard"),n("royal",29.6,52.92,1.85,"palaceGuard",1),e("royal",Ae(50.6,-12,23,.68,!0),5,.72,"palaceGuard",2);for(let[l,h]of["fruit","bread","weaver","potter"].entries()){let u=81+6*l;n("merchant",48.1,u,-t/2,h,l),n(l%2?"man":"woman",45,u+(l%2?-1.35:1.35),l%2?1.18:2.06,"pilgrim",4+l)}let a=Ae(72,3,53,.81,!0),c=Ae(108,11,65,.66,!0);for(let[l,h]of[a,c].entries())for(let[u,f]of["woman","jar","man","woman","jar","man","donkey","man","woman","jar","woman"].entries())e(f,h,[3,13,28,35,48,63,61.25,72,83,92,98][u],.79+l*.04,["man","woman"].includes(f)?"pilgrim":f,u%6);return n("jar",66.36,106.91,1.94,"jar",1),n("jar",22.68,94.23,.71,"jar",4),i}function Kb(i,t){return["harp","cymbals","trumpet","singer","gatekeeper","incense","bowl","royal"].includes(i)?N0(i,t):od(i,t)}function jb(i){let t=[],e=[],n=[],s=[],r=new It;for(let l=0;l<34;l++){let h=2.14*Math.sqrt(l/34),u=l*2.39,f=h*Math.sin(u),d=h*Math.cos(u),m=1.48-.45*h+.22*Math.sin(7*l),x=t.length/3;s.push({x:f,z:d,height:m,base:x});for(let[p,g]of[.27,.38,.19,.012].entries()){r.setHex([16744474,16767830,16747029,15155466][p]);for(let _=0;_<6;_++){t.push(g*Math.cos(_*Math.PI/3),0,g*Math.sin(_*Math.PI/3)),e.push(r.r,r.g,r.b);let M=x+6*p+_,v=x+6*p+(_+1)%6;p&&n.push(M-6,M,v,v,v-6,M-6)}}}let o=new xe,a=new Xt(t,3).setUsage(Ts);o.setAttribute("position",a),o.setAttribute("color",new Xt(e,3)),o.setIndex(n),o.boundingSphere=new ke(new N,4);let c=new jt(o,new Ce({vertexColors:!0,side:Fe,toneMapped:!1}));return c.position.set(18.5,4.52,0),i.add(c),(l,h)=>{if(c.visible=h,!!h){for(let{x:u,z:f,height:d,base:m}of s){let x=d*(1+.18*Math.sin(l*7+u*4)+.09*Math.sin(l*12+f*4));for(let p=0;p<4;p++){let g=[0,.24,.63,1][p],_=g*g*(.26+.21*Math.sin(l*6+u*2+g*4));for(let M=m+6*p;M<m+6*p+6;M++)a.setXYZ(M,u+t[3*M]+_,x*g,f+t[3*M+2])}}a.needsUpdate=!0}}}function U0(i,t,e,n,s){let r=ad(i,t,e,n,s,Zb(),Kb,Yb),o=jb(i),a=!n,c=0,l;return{...r,pause(h){a=!h,r.pause(h)},update(h,u){let f=u&&t.position.x>1&&Math.abs(t.position.z)<28;return a&&l&&f&&(c+=Math.min(.15,(h-l)/1e3)),l=h,o(c,f),r.update(h,u)||f&&a}}}function F0(){let i,t,e=0;function n(){if(e++,!t)return;let r=t;t=null,r.gain.setTargetAtTime(0,i.currentTime,.015),setTimeout(()=>r.disconnect(),100)}async function s(r,o){n();let a=e,c=i||=new AudioContext;if(c.state!=="running"&&await c.resume(),a!==e)return;t=c.createGain(),t.gain.value=.39,t.connect(c.destination);let l=c.currentTime+.035,h=l,u,f=(d,m,x,p,g,_=0)=>{let M=c.createOscillator(),v=c.createGain(),b=l+m*.38;M.frequency.setValueAtTime(d*(1+_),b),M.frequency.exponentialRampToValueAtTime(d,b+.04),v.gain.setValueAtTime(0,b),v.gain.linearRampToValueAtTime(p,b+g),_&&v.gain.linearRampToValueAtTime(p*.69,b+x*.68),v.gain.exponentialRampToValueAtTime(5e-5,b+x),M.connect(v).connect(t),M.start(b),M.stop(b+x+.02),b+x>h&&(h=b+x,u=M)};if((r==="harp"||r==="all")&&[196,293.66,392,493.88,587.33,493.88,392,293.66,392].forEach((d,m)=>{[.41,.16,.069,.028].forEach((x,p)=>f(d*(p+1)*(1+p*p*12e-5),m,1.66/(1+p*.31),x,.007))}),r==="trumpet"||r==="all")for(let[d,m,x]of[[0,294,.62],[2,392,.31],[3,392,.32],[4,490,.64],[6,392,.92]])[.23,.14,.088,.05,.024,.013].forEach((p,g)=>f(m*(g+1),d,x,p,.047,-.044));if(r==="cymbals"||r==="all"){let d=Math.floor(c.sampleRate*1.08),m=c.createBuffer(1,d,c.sampleRate),x=m.getChannelData(0);for(let p=0;p<d;p++)x[p]=(Math.random()*2-1)*Math.exp(-6*p/d)*.26;for(let p of[0,4,8]){let g=c.createBufferSource(),_=c.createBiquadFilter();g.buffer=m,_.type="highpass",_.frequency.value=3200,g.connect(_).connect(t),g.start(l+p*.38);for(let M of[722,1293,2014,3278,3991,5125])f(M,p,1.42,.033,.003)}}u.onended=()=>{a===e&&(t.disconnect(),t=null,o())}}return{play:s,stop:n,dispose(){n(),i?.close()}}}var ud=_e.degToRad,Ni=N,O0={gold:1.52,silver:1.14,copper:.76,iron:.38},Jb={ark:["front","door","lid","opening"],tabernacle:["covering"],statue:[],temple:["covering"],jerusalem:["covering"]},$b={ark:135,tabernacle:50,statue:9,temple:70,jerusalem:116},Qb={ark:6,tabernacle:1.2,statue:4.12,temple:4,jerusalem:4.5};async function fd(i,t){let e;if(i.startsWith("assets/")){let r=await fetch(i,{signal:t});if(!r.ok)throw new Error("Model unavailable "+r.status);e=await r.blob()}else e=new Blob([Uint8Array.from(atob(i),r=>r.charCodeAt(0))]);if(await e.slice(0,4).text()==="glTF")return(await new Va().parseAsync(await e.arrayBuffer(),"")).scene;let n=e.stream().pipeThrough(new DecompressionStream("gzip"));return(await new Va().parseAsync(await new Response(n).arrayBuffer(),"")).scene}function $a(i){let t=new Set;i.traverse(e=>{if(e.isMesh){e.isInstancedMesh&&t.add(e),t.add(e.geometry),t.add(e.material);for(let n of Object.values(e.material))n?.isTexture&&t.add(n)}});for(let e of t)e.image?.close?.(),e.dispose()}function B0(i){let t=i.getContext("webgl2",{alpha:!0,antialias:!0});if(!t)return sh(i);let e=new ws({canvas:i,context:t,alpha:!0,antialias:!0});return e.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),e}async function tS(i,t,e){let n=await fd(t,e);if(e.aborted){$a(n);return}let s=B0(i),r=new Ce({side:Fe,vertexColors:!0});n.traverse(l=>{l.isMesh&&(l.material.dispose(),l.material=r)});let o=1.6,a=new Qe(_e.radToDeg(2*Math.atan(18/(47*o))),o,.3,60);a.position.set(4,7.4,16),a.lookAt(0,1.3,0);let c=0;return{draw(l){c!==i.clientWidth&&(c=i.clientWidth,s.isWebGLRenderer&&s.setPixelRatio(Math.min(2,1480/c,window.devicePixelRatio||1)),s.setSize(c,Math.round(c/o),!1));let h=Math.atan2(4,16)-l,u=Math.abs(Math.sin(h)),f=Math.max(0,u-.245),d=.044*Math.sin(4*h)-.026*Math.sin(2*h);a.setViewOffset(1600,1e3,-1600*d,54+73*Math.sin(Math.PI*f),1600,1e3),a.zoom=1-.24*f,a.updateProjectionMatrix(),n.rotation.y=l,s.render(n,a)},dispose(){$a(n),s.dispose()}}}function eS(i,t,e,n){let s=new Ni().crossVectors(new Ni(0,1,0),t).normalize(),r=new Ni().crossVectors(t,s),o=0;for(let a of[-1,1])for(let c of[-1,1])for(let l of[-1,1]){let h=new Ni(i[0]*a,i[1]*c,i[2]*l),u=h.dot(t);o=Math.max(o,u+Math.max(Math.abs(h.dot(s))/n,Math.abs(h.dot(r)))/e)}return o}function nS({canvas:i,spec:t,data:e,pins:n,pad:s,onHover:r,onPick:o,onReady:a,onError:c,onStop:l,onAim:h,onPosition:u,onExit:f,reduced:d}){let m=t.id,x=$b[m],p=t.parts,g=new ri,_=m==="temple"&&F0(),M=new Qe(33,1,x/1600,x*42),v=new AbortController,b=new oh(M,i);b.enablePan=!1,b.minDistance=x*.036,b.maxDistance=x*20,b.maxPolarAngle=Math.PI*.495,b.autoRotateSpeed=1.35,b.rotateSpeed=.62,b.zoomSpeed=.88;let T=new Ma,y=new ut,S=[],R=[],w=[],A=p.map(X=>new Ni(...X.point)),L,F,I,B,P,U,G,z,O,q,Q,at,W=!1,lt=null,pt,Pt=0,gt=new Ni,Dt=new Ke,Wt=matchMedia("(max-width: 720px), (pointer: coarse)"),Lt=0,zt=!0,Ut,j=!1,ct=!1,mt=!0,At=!1,_t=0,Gt=null,Bt=null,Zt=0,Jt=0,se=X=>{if(W)return!0;if(X.exterior)return!1;if(m==="jerusalem"&&ct){let ot=!!Gt&&Gt.point[2]<0;return X.id!==(ot?"teto":"covering")&&(!X.inside||X.point[2]<0===ot)}return!(ct&&Jb[m].includes(X.id))&&(!X.inside||ct)},H=(X,ot)=>{let Et=new Ni(...X.point);return Et.y+=ot*(O0[X.id]||0),Et};function We(X){let ot=m==="statue"&&ct?1:0,Et=ct&&t.cut,[it,Nt,Qt]=X?X.view:Et?Et.view:t.angle,ht=X?H(X,ot):Et?new Ni(...Et.at):new Ni(0,Qb[m]+ot*.76,0),re=new Ni().setFromSphericalCoords(1,ud(90-Nt),ud(it)),Te=Math.tan(ud(M.fov/2)),Xe={ark:[71,7.8,15],statue:[2.28,4.6+ot*.76,1.25],tabernacle:[25,3.4,13],temple:[35,7,19],jerusalem:[56,8,48]},Un=Math.max(.64,1-(Zt<560?114:94)/Jt),Qn=Qt?Qt/(2*Te*Math.min(M.aspect,1.38*Un)):eS(Xe[m],re,Te*Un,M.aspect/Un)*1.04;return{target:ht,pos:re.multiplyScalar(Qn).add(ht),spread:ot}}function oe(){At&&(At=!1,l())}function ae(){Ut&&(clearTimeout(Ut),Ut=null),!I&&!j&&L&&(I=requestAnimationFrame(ee))}function St(X,ot=!1){U={dest:We(X),from:b.target.clone(),pos:M.position.clone(),split:_t,start:performance.now(),ms:ot||d?0:680},ae()}function Ue(){let X=[];for(let[ot,Et]of p.entries()){let it=n[ot];if(!mt||Et===Gt||!se(Et)){it.hidden=!0;continue}let Nt=A[ot].copy(H(Et,_t)).project(M),Qt=(Nt.x+1)*Zt/2,ht=(1-Nt.y)*Jt/2,re=["gold","copper","stone"].includes(Et.id),Te=["front","door","lower","middle","perimeter","gate","lamp","incense","covenant","basin"].includes(Et.id),Xe=m==="statue"?Math.min(Zt*(Et.id==="clay"?.33:.21),Jt*.38,132):Zt<550?32:41,Un=m==="statue"?re?0:Math.PI:(Te?1:-1)*Math.PI/2;if(Nt.z<-1||Nt.z>1||Qt<2||Qt>=Zt||ht<0||ht>=Jt||Gt&&Math.hypot(Qt-Zt/2,ht-Jt/2)<Jt*.25){it.hidden=!0;continue}let Qn=[0,-.33,.33,-.94,.94,Math.PI].map(hs=>hs+Un).find(hs=>{let xr=Qt+Xe*Math.cos(hs),_r=ht+Xe*Math.sin(hs);return xr>=18&&xr<=Zt-18&&_r>=54&&_r<=Jt-(Jt<255?56:68)&&X.every(([yr,Qa])=>Math.hypot(yr-xr,Qa-_r)>=34)});if(Qn==null){it.hidden=!0;continue}let Ao=Math.cos(Qn)*Xe,Eo=Math.sin(Qn)*Xe,Ns=Qt+Ao,yi=ht+Eo;it.hidden=!1,it.style.setProperty("--leader",Math.max(0,Xe-12)+"px"),it.style.setProperty("--direction",Math.atan2(-Eo,-Ao)+"rad"),it.classList.toggle("leftward",Ao<0),it.classList.toggle("labelled",!Gt&&m==="statue"&&(re?Zt-Ns:Ns)>123),it.style.transform=`translate(${Ns.toFixed(1)}px,${yi.toFixed(1)}px) translate(-50%,-50%)`,X.push([Ns,yi])}}function $t(X){if(_t!==X){_t=X;for(let{part:ot,node:Et,y:it}of S)Et.position.y=it+_t*(O0[ot.id]||0);L?.shadowMap&&(L.shadowMap.needsUpdate=!0)}}function ee(X){I=null;let ot=Math.min(.06,(X-(B||X))/1e3);if(B=X,U){let ht=U,re=ht.ms?_e.clamp((X-ht.start)/ht.ms,0,1):1,Te=re*re*(3-2*re);b.target.lerpVectors(ht.from,ht.dest.target,Te);let Xe=new ts().setFromVector3(ht.pos.clone().sub(ht.from)),Un=new ts().setFromVector3(ht.dest.pos.clone().sub(ht.dest.target)),Qn=Math.atan2(Math.sin(Un.theta-Xe.theta),Math.cos(Un.theta-Xe.theta));M.position.setFromSphericalCoords(_e.lerp(Xe.radius,Un.radius,Te),_e.lerp(Xe.phi,Un.phi,Te),Xe.theta+Qn*Te).add(b.target),$t(_e.lerp(ht.split,ht.dest.spread,Te)),re>=1&&(U=null)}let Et=W&&O.frame();W||(b.autoRotate=At&&!U,b.update(ot)),M.updateMatrixWorld();let it=!U&&M.position.lengthSq()<8100,Nt=at?.update(X,W,it&&(m==="ark"?ct:!ct));if(W){let ht=zt||(!Et||X-Lt>=110)&&(!gt.equals(M.position)||!Dt.equals(M.quaternion));if(ht||Nt&&X-Pt>=145){let re=dt(0,0,ht?"refresh":"reuse");re!==lt&&(lt=re,h(lt)),ht&&(gt.copy(M.position),Dt.copy(M.quaternion),Lt=X),Pt=X,zt=!1}}else Ue();let Qt=q.update(ot,W||!!Gt||ct);L.render(g,M),U||At||Et?ae():Nt||Qt&&Wt.matches?Ut=setTimeout(ae,Wt.matches?29:18):Qt&&ae()}function D(){Zt=Math.max(1,i.clientWidth),Jt=Math.max(1,i.clientHeight),M.aspect=Zt/Jt,M.updateProjectionMatrix(),L?.isWebGLRenderer&&L.setPixelRatio(Math.min(window.devicePixelRatio||1,2,Math.sqrt(23e5/(Zt*Jt)))),L?.setSize(Zt,Jt,!1),W?O.resize():St(Gt,!0)}function E(){for(let{part:X,mat:ot,base:Et}of w)ot.emissive.copy(Et),X===(Bt||Gt)&&ot.emissive.add(new It(.12,.054,.012).multiplyScalar(W?.34:1));ae()}function Y(X){X===Bt||j||(Bt=X,i.style.cursor=Bt?"pointer":"grab",E(),r(X))}function dt(X,ot,Et){y.set(X,ot),T.setFromCamera(y,M);let it=Et==="reuse"?pt:T.intersectObjects(R.filter(Nt=>se(Nt.userData.part)&&Nt.visible),!1)[0];if(Et==="refresh"&&(pt=it),at&&(W||m==="ark"&&ct)){let Nt=at.hits(T,it?.distance??1/0);if(Nt)return Nt}return it?.object.userData.part||null}function rt(X){if(!L)return null;let ot=i.getBoundingClientRect();return dt((X.clientX-ot.left)/ot.width*2-1,1-(X.clientY-ot.top)/ot.height*2)}let yt=(X,ot)=>i.addEventListener(X,ot,{signal:v.signal});b.addEventListener("change",ae);function Tt(){oe(),U&&($t(U.dest.spread),U=null),b.autoRotate=!1,Y(null),ae()}b.addEventListener("start",Tt),yt("pointerdown",X=>{P=X.isPrimary&&X.button===0?[X.clientX,X.clientY]:null}),yt("pointermove",X=>{P&&Math.hypot(X.clientX-P[0],X.clientY-P[1])>5&&(P=null),!W&&!X.buttons&&!U&&!At&&X.pointerType!=="touch"&&Y(rt(X))}),yt("pointerup",X=>{if(P&&Math.hypot(X.clientX-P[0],X.clientY-P[1])<=5){let ot=rt(X);ot&&o(ot)}P=null}),yt("pointercancel",()=>{P=null}),yt("pointerleave",()=>Y(null));function et(X){Tt(),b.dollyIn(X)}yt("keydown",X=>{if(W||X.altKey||X.ctrlKey||X.metaKey)return;let ot={ArrowLeft:()=>b.rotateLeft(.19),ArrowRight:()=>b.rotateLeft(-.19),ArrowUp:()=>b.rotateUp(.13),ArrowDown:()=>b.rotateUp(-.13),"+":()=>et(.8),"=":()=>et(.8),"-":()=>et(1.25),Home:()=>St(Gt)}[X.key];typeof ot=="function"&&(X.preventDefault(),Tt(),ot())});let nt=new ResizeObserver(D);nt.observe(i);function vt(){for(let{node:X,part:ot}of S)X.visible=se(ot);z&&(z.visible=W),q?.sync(),L?.shadowMap&&(L.shadowMap.needsUpdate=!0)}function k(X){Gt=X,Y(null),E()}function st(){let X=at&&W?dt(0,0):lt;X&&o(X)}function tt(){W&&(_&&_.stop(),O.leave(),W=!1,b.enabled=!0,Q(!1),lt=null,h(null),M.near=x/1600,M.fov=33,M.updateProjectionMatrix(),Gt=null,ct=!1,vt(),E(),St(null,!0))}async function wt(X){if(z)return;let ot=await fd(X,v.signal);if(j){$a(ot);return}for(let Et of ot.children){let it=Et.name.split("__")[0],Nt=t.encounters[it];if(!Nt)throw new Error("Unrecognized area "+Et.name);let Qt={id:it,...Nt,encounter:!0,exterior:!0};Et.traverse(ht=>{ht.isMesh&&(ht.userData.part=Qt,ht.castShadow=ht.receiveShadow=!0,R.push(ht))})}z=ot,z.visible=!1,G.add(z),G.userData.camp=t.grounds==="camp"}function Mt(X,ot,Et){if(!G||!t.walk)return!1;_&&_.stop(),oe(),U=null,W=!0,b.autoRotate=!1,b.enabled=!1,vt(),O||(Q=b0(g,t,L.isWebGLRenderer),O=u0({model:G,spec:t,camera:M,canvas:i,pad:s,request:ae,onUse:st,onExit:f,onPosition:u,reduced:d}));let it=Et&&at?.visit?.(Et);return O.enter(...it||[X,ot])?(zt=!0,Q(!0),k(null),ae(),!0):(tt(),!1)}return fd(e,v.signal).then(X=>{if(j){$a(X);return}g.add(X),G=X;for(let ot of X.children){let Et=p.find(it=>ot.name.startsWith(it.id+"__"));if(!Et)throw new Error("Unrecognized exhibit node "+ot.name);S.push({node:ot,part:Et,y:ot.position.y}),ot.visible=se(Et),ot.traverse(it=>{if(!it.isMesh)return;it.userData.part=Et,it.castShadow=it.receiveShadow=!0;let Nt=it.material=it.material.clone();m==="jerusalem"&&["lamp","incense","basin","treasure"].includes(Et.id)&&(Nt.metalness=.53,Nt.roughness=.36,Nt.envMapIntensity=.95),w.push({part:Et,mat:Nt,base:Nt.emissive.clone()}),R.push(it)})}if(L=B0(i),F=a0(g,m,L,x),q=v0(g,X,t,d,L.isWebGLRenderer),t.encounters){let ot={ark:w0,tabernacle:I0,temple:U0,jerusalem:Bm}[m];at=ot(g,M,t.encounters,d,L.isWebGLRenderer)}D(),E(),a()}).catch(X=>{j||c(X)}),{hover:Y,zoom:et,walk:Mt,leave:tt,inspect:k,use:st,loadGrounds:wt,playInstrument:_&&_.play,pauseLife(X){at?.pause(X),zt=!0,ae()},passenger(X){return at?.passenger?.(X)},greet(X,ot){let Et=at?.greet(X,ot);return ae(),Et},focus(){O?.focus()},toggle(X){let ot=q.toggle(X);return zt=!0,X==="door"&&L.shadowMap&&(L.shadowMap.needsUpdate=!0),ae(),ot},pins(X){mt=X,ae()},rotate(X){At=X,Y(null),ae()},view(X,ot){oe(),Gt=X,ct=ot,Y(null),vt(),E(),St(X)},dispose(){j=!0,_&&_.dispose(),O?.dispose(),v.abort(),nt.disconnect(),b.dispose(),cancelAnimationFrame(I),clearTimeout(Ut),F?.(),$a(g),L?.dispose(),L?.forceContextLoss?.()}}}return Z0(iS);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

