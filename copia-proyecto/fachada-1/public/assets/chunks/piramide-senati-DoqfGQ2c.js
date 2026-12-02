/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yf={ROTATE:0,DOLLY:1,PAN:2},jf={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},mu=0,Wl=1,gu=2,sc=1,rc=2,Qn=3,ni=0,nn=1,Be=2,tn=0,Ki=1,Ra=2,Xl=3,ql=4,ac=5,Ln=100,xu=101,_u=102,vu=103,Mu=104,Cs=200,Su=201,yu=202,Eu=203,Ca=204,Pa=205,Da=206,Tu=207,Ia=208,bu=209,wu=210,Au=211,Ru=212,Cu=213,Pu=214,La=0,Ua=1,Na=2,ts=3,Fa=4,za=5,Oa=6,Ba=7,Ao=0,Du=1,Iu=2,xi=0,oc=1,lc=2,cc=3,Ro=4,hc=5,uc=6,fc=7,dc=300,es=301,ns=302,mr=303,Va=304,wr=306,Sn=1e3,Di=1001,ka=1002,ln=1003,Lu=1004,sr=1005,Rn=1006,ba=1007,gi=1008,Fn=1009,pc=1010,mc=1011,Us=1012,Co=1013,Ii=1014,Nn=1015,Cn=1016,Po=1017,Do=1018,is=1020,gc=35902,xc=35899,_c=1021,vc=1022,vn=1023,Ns=1026,ss=1027,Io=1028,Lo=1029,Mc=1030,Uo=1031,No=1033,or=33776,lr=33777,cr=33778,hr=33779,Ha=35840,Ga=35841,Wa=35842,Xa=35843,qa=36196,Ya=37492,ja=37496,Za=37808,Ja=37809,$a=37810,Ka=37811,Qa=37812,to=37813,eo=37814,no=37815,io=37816,so=37817,ro=37818,ao=37819,oo=37820,lo=37821,co=36492,ho=36494,uo=36495,fo=36283,po=36284,mo=36285,go=36286,Uu=3200,Nu=3201,Ar=0,Fu=1,mi="",Oe="srgb",Li="srgb-linear",gr="linear",Ee="srgb",qi=7680,Yl=519,zu=512,Ou=513,Bu=514,Sc=515,Vu=516,ku=517,Hu=518,Gu=519,xo=35044,jl="300 es",Xn=2e3,xr=2001;class Fi{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){const n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){const n=this._listeners;if(n===void 0)return;const s=n[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const n=e[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let eh=1234567;const Ds=Math.PI/180,_r=180/Math.PI;function ei(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function yc(i,t){return(i%t+t)%t}function Zf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jf(i,t,e){return i!==t?(e-i)/(t-i):0}function ur(i,t,e){return(1-e)*i+e*t}function $f(i,t,e,n){return ur(i,t,1-Math.exp(-e*n))}function Kf(i,t=1){return t-Math.abs(yc(i,t*2)-t)}function Qf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function td(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function ed(i,t){return i+Math.floor(Math.random()*(t-i+1))}function nd(i,t){return i+Math.random()*(t-i)}function id(i){return i*(.5-Math.random())}function sd(i){i!==void 0&&(eh=i);let t=eh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function rd(i){return i*Ds}function ad(i){return i*_r}function od(i){return(i&i-1)===0&&i!==0}function ld(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function cd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hd(i,t,e,n,s){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),g=a((n-t)/2);switch(s){case"XYX":i.set(o*h,c*u,c*f,o*l);break;case"YZY":i.set(c*f,o*h,c*u,o*l);break;case"ZXZ":i.set(c*u,c*f,o*h,o*l);break;case"XZX":i.set(o*h,c*g,c*d,o*l);break;case"YXY":i.set(c*d,o*h,c*g,o*l);break;case"ZYZ":i.set(c*g,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Wn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function we(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _o={DEG2RAD:Ds,RAD2DEG:_r,generateUUID:ei,clamp:fe,euclideanModulo:yc,mapLinear:Zf,inverseLerp:Jf,lerp:ur,damp:$f,pingpong:Kf,smoothstep:Qf,smootherstep:td,randInt:ed,randFloat:nd,randFloatSpread:id,seededRandom:sd,degToRad:rd,radToDeg:ad,isPowerOfTwo:od,ceilPowerOfTwo:ld,floorPowerOfTwo:cd,setQuaternionFromProperEuler:hd,normalize:we,denormalize:Wn};class wt{constructor(t=0,e=0){wt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],m=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=m;return}if(u!==m||c!==f||l!==d||h!==g){let x=1-o;const p=c*f+l*d+h*g+u*m,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const I=Math.sqrt(y),C=Math.atan2(I,p*S);x=Math.sin(x*C)/I,o=Math.sin(o*C)/I}const M=o*S;if(c=c*x+f*M,l=l*x+d*M,h=h*x+g*M,u=u*x+m*M,x===1-o){const I=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=I,l*=I,h*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*d-l*f,t[e+1]=c*g+h*f+l*u-o*d,t[e+2]=l*g+h*d+o*f-c*u,t[e+3]=h*g-o*u-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),f=c(n/2),d=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u+f*d*g;break;case"YZX":this._x=f*h*u+l*d*g,this._y=l*d*u+f*h*g,this._z=l*h*g-f*d*u,this._w=l*h*u-f*d*g;break;case"XZY":this._x=f*h*u-l*d*g,this._y=l*d*u-f*h*g,this._z=l*h*g+f*d*u,this._w=l*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(n>o&&n>u){const d=2*Math.sqrt(1+n-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){const d=2*Math.sqrt(1+o-n-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class O{constructor(t=0,e=0,n=0){O.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(nh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(nh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return el.copy(this).projectOnVector(t),this.sub(el)}reflect(t){return this.sub(el.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const el=new O,nh=new Bs;class le{constructor(t,e,n,s,r,a,o,c,l){le.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],m=s[0],x=s[3],p=s[6],S=s[1],y=s[4],M=s[7],I=s[2],C=s[5],U=s[8];return r[0]=a*m+o*S+c*I,r[3]=a*x+o*y+c*C,r[6]=a*p+o*M+c*U,r[1]=l*m+h*S+u*I,r[4]=l*x+h*y+u*C,r[7]=l*p+h*M+u*U,r[2]=f*m+d*S+g*I,r[5]=f*x+d*y+g*C,r[8]=f*p+d*M+g*U,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/g;return t[0]=u*m,t[1]=(s*l-h*n)*m,t[2]=(o*n-s*a)*m,t[3]=f*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-o*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(a*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(nl.makeScale(t,e)),this}rotate(t){return this.premultiply(nl.makeRotation(-t)),this}translate(t,e){return this.premultiply(nl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const nl=new le;function Wu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xu(){const i=vo("canvas");return i.style.display="block",i}const ih={};function vr(i){i in ih||(ih[i]=!0,console.warn(i))}function ud(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}const sh=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rh=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function fd(){const i={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return vr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Li]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Oe},outputColorSpaceConfig:{drawingBufferColorSpace:Oe}},[Oe]:{primaries:t,whitePoint:n,transfer:Ee,toXYZ:sh,fromXYZ:rh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Oe}}}),i}const xe=fd();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Is(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let hs;class qu{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{hs===void 0&&(hs=vo("canvas")),hs.width=t.width,hs.height=t.height;const s=hs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=hs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_i(e[n]/255)*255):e[n]=_i(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class Fo{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(il(s[a].image)):r.push(il(s[a]))}else r=il(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?qu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const sl=new O;class sn extends Fi{constructor(t=sn.DEFAULT_IMAGE,e=sn.DEFAULT_MAPPING,n=Di,s=Di,r=Rn,a=gi,o=vn,c=Fn,l=sn.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=ei(),this.name="",this.source=new Fo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new wt(0,0),this.repeat=new wt(1,1),this.center=new wt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(sl).x}get height(){return this.source.getSize(sl).y}get depth(){return this.source.getSize(sl).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sn:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sn:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}sn.DEFAULT_IMAGE=null;sn.DEFAULT_MAPPING=dc;sn.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,n=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],g=c[9],m=c[2],x=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-m)<.01&&Math.abs(g-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+m)<.1&&Math.abs(g+x)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,M=(d+1)/2,I=(p+1)/2,C=(h+f)/4,U=(u+m)/4,L=(g+x)/4;return y>M&&y>I?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=C/n,r=U/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=C/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=U/r,s=L/r),this.set(n,s,r,e),this}let S=Math.sqrt((x-g)*(x-g)+(u-m)*(u-m)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(x-g)/S,this.y=(u-m)/S,this.z=(f-h)/S,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=fe(this.x,t.x,e.x),this.y=fe(this.y,t.y,e.y),this.z=fe(this.z,t.z,e.z),this.w=fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=fe(this.x,t,e),this.y=fe(this.y,t,e),this.z=fe(this.z,t,e),this.w=fe(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yu extends Fi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:n.depth},r=new sn(s);this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){const e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new Fo(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class un extends Yu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ec extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ju extends sn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),zr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),zr.copy(n.boundingBox)),zr.applyMatrix4(t.matrixWorld),this.union(zr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ys),Or.subVectors(this.max,Ys),us.subVectors(t.a,Ys),fs.subVectors(t.b,Ys),ds.subVectors(t.c,Ys),Ei.subVectors(fs,us),Ti.subVectors(ds,fs),Bi.subVectors(us,ds);let e=[0,-Ei.z,Ei.y,0,-Ti.z,Ti.y,0,-Bi.z,Bi.y,Ei.z,0,-Ei.x,Ti.z,0,-Ti.x,Bi.z,0,-Bi.x,-Ei.y,Ei.x,0,-Ti.y,Ti.x,0,-Bi.y,Bi.x,0];return!rl(e,us,fs,ds,Or)||(e=[1,0,0,0,1,0,0,0,1],!rl(e,us,fs,ds,Or))?!1:(Br.crossVectors(Ei,Ti),e=[Br.x,Br.y,Br.z],rl(e,us,fs,ds,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const ai=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,zr=new jn,us=new O,fs=new O,ds=new O,Ei=new O,Ti=new O,Bi=new O,Ys=new O,Or=new O,Br=new O,Vi=new O;function rl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Vi.fromArray(i,r);const o=s.x*Math.abs(Vi.x)+s.y*Math.abs(Vi.y)+s.z*Math.abs(Vi.z),c=t.dot(Vi),l=e.dot(Vi),h=n.dot(Vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const md=new jn,js=new O,al=new O;class zi{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;js.subVectors(t,this.center);const e=js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(al.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(js.copy(t.center).add(al)),this.expandByPoint(js.copy(t.center).sub(al))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const oi=new O,ol=new O,Vr=new O,bi=new O,ll=new O,kr=new O,cl=new O;class Rr{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ol.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),bi.copy(this.origin).sub(ol);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=bi.dot(this.direction),c=-bi.dot(Vr),l=bi.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*c-o,f=a*o-c,g=r*h,u>=0)if(f>=-g)if(f<=g){const m=1/h;u*=m,f*=m,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=g?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ol).addScaledVector(Vr,f),d}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const n=oi.dot(this.direction),s=oi.dot(oi)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,c=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,c=(t.min.z-f.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,n,s,r){ll.subVectors(e,t),kr.subVectors(n,t),cl.crossVectors(ll,kr);let a=this.direction.dot(cl),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;bi.subVectors(this.origin,t);const c=o*this.direction.dot(kr.crossVectors(bi,kr));if(c<0)return null;const l=o*this.direction.dot(ll.cross(bi));if(l<0||c+l>a)return null;const h=-o*bi.dot(cl);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x)}set(t,e,n,s,r,a,o,c,l,h,u,f,d,g,m,x){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=m,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),a=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=d+g*l,e[5]=f-m*l,e[9]=-o*c,e[2]=m-f*l,e[6]=g+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f+m*o,e[4]=g*o-d,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=m+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*h,d=c*u,g=l*h,m=l*u;e[0]=f-m*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=m-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,m=o*u;e[0]=c*h,e[4]=g*l-d,e[8]=f*l+m,e[1]=c*u,e[5]=m*l+f,e[9]=d*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=m-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=d*u+g,e[10]=f-m*u}else if(t.order==="XZY"){const f=a*c,d=a*l,g=o*c,m=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=f*u+m,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=m*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gd,t,xd)}lookAt(t,e,n){const s=this.elements;return Tn.subVectors(t,e),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),wi.crossVectors(n,Tn),wi.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),wi.crossVectors(n,Tn)),wi.normalize(),Hr.crossVectors(Tn,wi),s[0]=wi.x,s[4]=Hr.x,s[8]=Tn.x,s[1]=wi.y,s[5]=Hr.y,s[9]=Tn.y,s[2]=wi.z,s[6]=Hr.z,s[10]=Tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],m=n[6],x=n[10],p=n[14],S=n[3],y=n[7],M=n[11],I=n[15],C=s[0],U=s[4],L=s[8],E=s[12],b=s[1],F=s[5],W=s[9],Y=s[13],it=s[2],st=s[6],ct=s[10],St=s[14],et=s[3],ft=s[7],yt=s[11],At=s[15];return r[0]=a*C+o*b+c*it+l*et,r[4]=a*U+o*F+c*st+l*ft,r[8]=a*L+o*W+c*ct+l*yt,r[12]=a*E+o*Y+c*St+l*At,r[1]=h*C+u*b+f*it+d*et,r[5]=h*U+u*F+f*st+d*ft,r[9]=h*L+u*W+f*ct+d*yt,r[13]=h*E+u*Y+f*St+d*At,r[2]=g*C+m*b+x*it+p*et,r[6]=g*U+m*F+x*st+p*ft,r[10]=g*L+m*W+x*ct+p*yt,r[14]=g*E+m*Y+x*St+p*At,r[3]=S*C+y*b+M*it+I*et,r[7]=S*U+y*F+M*st+I*ft,r[11]=S*L+y*W+M*ct+I*yt,r[15]=S*E+y*Y+M*St+I*At,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],m=t[7],x=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*f+n*l*f+s*o*d-n*c*d)+m*(+e*c*d-e*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+x*(+e*l*u-e*o*d-r*a*u+n*a*d+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*f+s*a*u-n*a*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],m=t[13],x=t[14],p=t[15],S=u*x*l-m*f*l+m*c*d-o*x*d-u*c*p+o*f*p,y=g*f*l-h*x*l-g*c*d+a*x*d+h*c*p-a*f*p,M=h*m*l-g*u*l+g*o*d-a*m*d-h*o*p+a*u*p,I=g*u*c-h*m*c-g*o*f+a*m*f+h*o*x-a*u*x,C=e*S+n*y+s*M+r*I;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/C;return t[0]=S*U,t[1]=(m*f*r-u*x*r-m*s*d+n*x*d+u*s*p-n*f*p)*U,t[2]=(o*x*r-m*c*r+m*s*l-n*x*l-o*s*p+n*c*p)*U,t[3]=(u*c*r-o*f*r-u*s*l+n*f*l+o*s*d-n*c*d)*U,t[4]=y*U,t[5]=(h*x*r-g*f*r+g*s*d-e*x*d-h*s*p+e*f*p)*U,t[6]=(g*c*r-a*x*r-g*s*l+e*x*l+a*s*p-e*c*p)*U,t[7]=(a*f*r-h*c*r+h*s*l-e*f*l-a*s*d+e*c*d)*U,t[8]=M*U,t[9]=(g*u*r-h*m*r-g*n*d+e*m*d+h*n*p-e*u*p)*U,t[10]=(a*m*r-g*o*r+g*n*l-e*m*l-a*n*p+e*o*p)*U,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*d-e*o*d)*U,t[12]=I*U,t[13]=(h*m*s-g*u*s+g*n*f-e*m*f-h*n*x+e*u*x)*U,t[14]=(g*o*s-a*m*s-g*n*c+e*m*c+a*n*x-e*o*x)*U,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*f+e*o*f)*U,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,g=r*u,m=a*h,x=a*u,p=o*u,S=c*l,y=c*h,M=c*u,I=n.x,C=n.y,U=n.z;return s[0]=(1-(m+p))*I,s[1]=(d+M)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(d-M)*C,s[5]=(1-(f+p))*C,s[6]=(x+S)*C,s[7]=0,s[8]=(g+y)*U,s[9]=(x-S)*U,s[10]=(1-(f+m))*U,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=ps.set(s[0],s[1],s[2]).length();const a=ps.set(s[4],s[5],s[6]).length(),o=ps.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);const l=1/r,h=1/a,u=1/o;return Vn.elements[0]*=l,Vn.elements[1]*=l,Vn.elements[2]*=l,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Xn,c=!1){const l=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s);let g,m;if(c)g=r/(a-r),m=a*r/(a-r);else if(o===Xn)g=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xr)g=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,c=!1){const l=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s);let g,m;if(c)g=1/(a-r),m=a/(a-r);else if(o===Xn)g=-2/(a-r),m=-(a+r)/(a-r);else if(o===xr)g=-1/(a-r),m=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=f,l[1]=0,l[5]=u,l[9]=0,l[13]=d,l[2]=0,l[6]=0,l[10]=g,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new O,Vn=new ge,gd=new O(0,0,0),xd=new O(1,1,1),wi=new O,Hr=new O,Tn=new O,ah=new ge,oh=new Bs;class zn{constructor(t=0,e=0,n=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-fe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(fe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ah.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ah,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return oh.setFromEuler(this),this.setFromQuaternion(oh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class zo{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _d=0;const lh=new O,ms=new Bs,li=new ge,Gr=new O,Zs=new O,vd=new O,Md=new Bs,ch=new O(1,0,0),hh=new O(0,1,0),uh=new O(0,0,1),fh={type:"added"},Sd={type:"removed"},gs={type:"childadded",child:null},hl={type:"childremoved",child:null};class Ge extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ge.DEFAULT_UP.clone();const t=new O,e=new zn,n=new Bs,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new le}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ge.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(ch,t)}rotateY(t){return this.rotateOnAxis(hh,t)}rotateZ(t){return this.rotateOnAxis(uh,t)}translateOnAxis(t,e){return lh.copy(t).applyQuaternion(this.quaternion),this.position.add(lh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ch,t)}translateY(t){return this.translateOnAxis(hh,t)}translateZ(t){return this.translateOnAxis(uh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Gr.copy(t):Gr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(Zs,Gr,this.up):li.lookAt(Gr,Zs,this.up),this.quaternion.setFromRotationMatrix(li),s&&(li.extractRotation(s.matrixWorld),ms.setFromRotationMatrix(li),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fh),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),hl.child=t,this.dispatchEvent(hl),hl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),li.multiply(t.parent.matrixWorld)),t.applyMatrix4(li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fh),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ge.DEFAULT_UP=new O(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const kn=new O,ci=new O,ul=new O,hi=new O,xs=new O,_s=new O,dh=new O,fl=new O,dl=new O,pl=new O,ml=new Ae,gl=new Ae,xl=new Ae;class _n{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),kn.subVectors(t,e),s.cross(kn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){kn.subVectors(s,e),ci.subVectors(n,e),ul.subVectors(t,e);const a=kn.dot(kn),o=kn.dot(ci),c=kn.dot(ul),l=ci.dot(ci),h=ci.dot(ul),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(l*c-o*h)*f,g=(a*h-o*c)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,hi)===null?!1:hi.x>=0&&hi.y>=0&&hi.x+hi.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,hi.x),c.addScaledVector(a,hi.y),c.addScaledVector(o,hi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return ml.setScalar(0),gl.setScalar(0),xl.setScalar(0),ml.fromBufferAttribute(t,e),gl.fromBufferAttribute(t,n),xl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ml,r.x),a.addScaledVector(gl,r.y),a.addScaledVector(xl,r.z),a}static isFrontFacing(t,e,n,s){return kn.subVectors(n,e),ci.subVectors(t,e),kn.cross(ci).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return kn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),kn.cross(ci).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return _n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return _n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return _n.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return _n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return _n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;xs.subVectors(s,n),_s.subVectors(r,n),fl.subVectors(t,n);const c=xs.dot(fl),l=_s.dot(fl);if(c<=0&&l<=0)return e.copy(n);dl.subVectors(t,s);const h=xs.dot(dl),u=_s.dot(dl);if(h>=0&&u<=h)return e.copy(s);const f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(xs,a);pl.subVectors(t,r);const d=xs.dot(pl),g=_s.dot(pl);if(g>=0&&d<=g)return e.copy(r);const m=d*l-c*g;if(m<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(_s,o);const x=h*g-d*u;if(x<=0&&u-h>=0&&d-g>=0)return dh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(dh,o);const p=1/(x+m+f);return a=m*p,o=f*p,e.copy(n).addScaledVector(xs,a).addScaledVector(_s,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ai={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function _l(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class jt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Oe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=xe.workingColorSpace){if(t=yc(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_l(a,r,t+1/3),this.g=_l(a,r,t),this.b=_l(a,r,t-1/3)}return xe.colorSpaceToWorking(this,s),this}setStyle(t,e=Oe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Oe){const n=Zu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_i(t.r),this.g=_i(t.g),this.b=_i(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Oe){return xe.workingToColorSpace(an.copy(this),t),Math.round(fe(an.r*255,0,255))*65536+Math.round(fe(an.g*255,0,255))*256+Math.round(fe(an.b*255,0,255))}getHexString(t=Oe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=xe.workingColorSpace){xe.workingToColorSpace(an.copy(this),e);const n=an.r,s=an.g,r=an.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=xe.workingColorSpace){return xe.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=Oe){xe.workingToColorSpace(an.copy(this),t);const e=an.r,n=an.g,s=an.b;return t!==Oe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ai),this.setHSL(Ai.h+t,Ai.s+e,Ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ai),t.getHSL(Wr);const n=ur(Ai.h,Wr.h,e),s=ur(Ai.s,Wr.s,e),r=ur(Ai.l,Wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new jt;jt.NAMES=Zu;let yd=0;class Zn extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Ki,this.side=ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ca,this.blendDst=Pa,this.blendEquation=Ln,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ki&&(n.blending=this.blending),this.side!==ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ca&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==Ln&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ts&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class Pn extends Zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Xe=new O,Xr=new wt;let Ed=0;class fn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ed++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xo,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Wn(e,this.array)),e}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Wn(e,this.array)),e}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Wn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Wn(e,this.array)),e}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xo&&(t.usage=this.usage),t}}class Tc extends fn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class bc extends fn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ce extends fn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Td=0;const In=new ge,vl=new Ge,vs=new O,bn=new jn,Js=new jn,Qe=new O;class ze extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Wu(t)?bc:Tc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,n){return In.makeTranslation(t,e,n),this.applyMatrix4(In),this}scale(t,e,n){return In.makeScale(t,e,n),this.applyMatrix4(In),this}lookAt(t){return vl.lookAt(t),vl.updateMatrix(),this.applyMatrix4(vl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){const n=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(bn.min,Js.min),bn.expandByPoint(Qe),Qe.addVectors(bn.max,Js.max),bn.expandByPoint(Qe)):(bn.expandByPoint(Js.min),bn.expandByPoint(Js.max))}bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Qe.fromBufferAttribute(o,l),c&&(vs.fromBufferAttribute(t,l),Qe.add(vs)),s=Math.max(s,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let L=0;L<n.count;L++)o[L]=new O,c[L]=new O;const l=new O,h=new O,u=new O,f=new wt,d=new wt,g=new wt,m=new O,x=new O;function p(L,E,b){l.fromBufferAttribute(n,L),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,L),d.fromBufferAttribute(r,E),g.fromBufferAttribute(r,b),h.sub(l),u.sub(l),d.sub(f),g.sub(f);const F=1/(d.x*g.y-g.x*d.y);isFinite(F)&&(m.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(F),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(F),o[L].add(m),o[E].add(m),o[b].add(m),c[L].add(x),c[E].add(x),c[b].add(x))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let L=0,E=S.length;L<E;++L){const b=S[L],F=b.start,W=b.count;for(let Y=F,it=F+W;Y<it;Y+=3)p(t.getX(Y+0),t.getX(Y+1),t.getX(Y+2))}const y=new O,M=new O,I=new O,C=new O;function U(L){I.fromBufferAttribute(s,L),C.copy(I);const E=o[L];y.copy(E),y.sub(I.multiplyScalar(I.dot(E))).normalize(),M.crossVectors(C,E);const F=M.dot(c[L])<0?-1:1;a.setXYZW(L,y.x,y.y,y.z,F)}for(let L=0,E=S.length;L<E;++L){const b=S[L],F=b.start,W=b.count;for(let Y=F,it=F+W;Y<it;Y+=3)U(t.getX(Y+0)),U(t.getX(Y+1)),U(t.getX(Y+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const s=new O,r=new O,a=new O,o=new O,c=new O,l=new O,h=new O,u=new O;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),m=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,x),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(x,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,c){const l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h);let d=0,g=0;for(let m=0,x=c.length;m<x;m++){o.isInterleavedBufferAttribute?d=c[m]*o.data.stride+o.offset:d=c[m]*h;for(let p=0;p<h;p++)f[g++]=l[d++]}return new fn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){const f=l[h],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){const d=l[u];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone());const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ph=new ge,ki=new Rr,qr=new zi,mh=new O,Yr=new O,jr=new O,Zr=new O,Ml=new O,Jr=new O,gh=new O,$r=new O;class $t extends Ge{constructor(t=new ze,e=new Pn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],u=r[c];h!==0&&(Ml.fromBufferAttribute(u,t),a?Jr.addScaledVector(Ml,h):Jr.addScaledVector(Ml.sub(e),h))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),ki.copy(t.ray).recast(t.near),!(qr.containsPoint(ki.origin)===!1&&(ki.intersectSphere(qr,mh)===null||ki.origin.distanceToSquared(mh)>(t.far-t.near)**2))&&(ph.copy(r).invert(),ki.copy(t.ray).applyMatrix4(ph),!(n.boundingBox!==null&&ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ki)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const x=f[g],p=a[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=o.getX(M),U=o.getX(M+1),L=o.getX(M+2);s=Kr(this,p,t,n,l,h,u,C,U,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(o.count,d.start+d.count);for(let x=g,p=m;x<p;x+=3){const S=o.getX(x),y=o.getX(x+1),M=o.getX(x+2);s=Kr(this,a,t,n,l,h,u,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,m=f.length;g<m;g++){const x=f[g],p=a[x.materialIndex],S=Math.max(x.start,d.start),y=Math.min(c.count,Math.min(x.start+x.count,d.start+d.count));for(let M=S,I=y;M<I;M+=3){const C=M,U=M+1,L=M+2;s=Kr(this,p,t,n,l,h,u,C,U,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let x=g,p=m;x<p;x+=3){const S=x,y=x+1,M=x+2;s=Kr(this,a,t,n,l,h,u,S,y,M),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}}function bd(i,t,e,n,s,r,a,o){let c;if(t.side===nn?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ni,o),c===null)return null;$r.copy(o),$r.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo($r);return l<e.near||l>e.far?null:{distance:l,point:$r.clone(),object:i}}function Kr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Yr),i.getVertexPosition(c,jr),i.getVertexPosition(l,Zr);const h=bd(i,t,e,n,Yr,jr,Zr,gh);if(h){const u=new O;_n.getBarycoord(gh,Yr,jr,Zr,u),s&&(h.uv=_n.getInterpolatedAttribute(s,o,c,l,u,new wt)),r&&(h.uv1=_n.getInterpolatedAttribute(r,o,c,l,u,new wt)),a&&(h.normal=_n.getInterpolatedAttribute(a,o,c,l,u,new O),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new O,materialIndex:0};_n.getNormal(Yr,jr,Zr,f.normal),h.face=f,h.barycoord=u}return h}class Jn extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(m,x,p,S,y,M,I,C,U,L,E){const b=M/U,F=I/L,W=M/2,Y=I/2,it=C/2,st=U+1,ct=L+1;let St=0,et=0;const ft=new O;for(let yt=0;yt<ct;yt++){const At=yt*F-Y;for(let dt=0;dt<st;dt++){const Mt=dt*b-W;ft[m]=Mt*S,ft[x]=At*y,ft[p]=it,l.push(ft.x,ft.y,ft.z),ft[m]=0,ft[x]=0,ft[p]=C>0?1:-1,h.push(ft.x,ft.y,ft.z),u.push(dt/U),u.push(1-yt/L),St+=1}}for(let yt=0;yt<L;yt++)for(let At=0;At<U;At++){const dt=f+At+st*yt,Mt=f+At+st*(yt+1),zt=f+(At+1)+st*(yt+1),Lt=f+(At+1)+st*yt;c.push(dt,Mt,Lt),c.push(Mt,zt,Lt),et+=6}o.addGroup(d,et,E),d+=et,f+=St}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=Fs(i[e]);for(const s in n)t[s]=n[s]}return t}function wd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ju(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:xe.workingColorSpace}const Un={clone:Fs,merge:hn};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Rd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class He extends Zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=Rd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=wd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class wc extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ri=new O,xh=new wt,_h=new wt;class An extends wc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ds*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(Ds*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z),Ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ri.x,Ri.y).multiplyScalar(-t/Ri.z)}getViewSize(t,e){return this.getViewBounds(t,xh,_h),e.subVectors(_h,xh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ds*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ms=-90,Ss=1;class $u extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new An(Ms,Ss,t,e);s.layers=this.layers,this.add(s);const r=new An(Ms,Ss,t,e);r.layers=this.layers,this.add(r);const a=new An(Ms,Ss,t,e);a.layers=this.layers,this.add(a);const o=new An(Ms,Ss,t,e);o.layers=this.layers,this.add(o);const c=new An(Ms,Ss,t,e);c.layers=this.layers,this.add(c);const l=new An(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ac extends sn{constructor(t=[],e=es,n,s,r,a,o,c,l,h){super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ku extends un{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ac(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Jn(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:nn,blending:tn});r.uniforms.tEquirect.value=e;const a=new $t(s,r),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=Rn),new $u(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}class Ie extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cd={type:"move"};class wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const m of t.hand.values()){const x=e.getJointPose(m,n),p=this._getHandJoint(l,m);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;l.inputState.pinching&&f>d+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Cd)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}class Oo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new jt(t),this.density=e}clone(){return new Oo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new jt(t),this.near=e,this.far=n}clone(){return new Rc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Qu extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tf{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xo,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new O;class Mr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Wn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=we(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=we(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Wn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Wn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Wn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Wn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=we(e,this.array),n=we(n,this.array),s=we(s,this.array),r=we(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new fn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ef extends Zn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ys;const $s=new O,Es=new O,Ts=new O,bs=new wt,Ks=new wt,nf=new ge,Qr=new O,Qs=new O,ta=new O,vh=new wt,Sl=new wt,Mh=new wt;class Pd extends Ge{constructor(t=new ef){if(super(),this.isSprite=!0,this.type="Sprite",ys===void 0){ys=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tf(e,5);ys.setIndex([0,1,2,0,2,3]),ys.setAttribute("position",new Mr(n,3,0,!1)),ys.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=ys,this.material=t,this.center=new wt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Es.setFromMatrixScale(this.matrixWorld),nf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ts.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Es.multiplyScalar(-Ts.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;ea(Qr.set(-.5,-.5,0),Ts,a,Es,s,r),ea(Qs.set(.5,-.5,0),Ts,a,Es,s,r),ea(ta.set(.5,.5,0),Ts,a,Es,s,r),vh.set(0,0),Sl.set(1,0),Mh.set(1,1);let o=t.ray.intersectTriangle(Qr,Qs,ta,!1,$s);if(o===null&&(ea(Qs.set(-.5,.5,0),Ts,a,Es,s,r),Sl.set(0,1),o=t.ray.intersectTriangle(Qr,ta,Qs,!1,$s),o===null))return;const c=t.ray.origin.distanceTo($s);c<t.near||c>t.far||e.push({distance:c,point:$s.clone(),uv:_n.getInterpolation($s,Qr,Qs,ta,vh,Sl,Mh,new wt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ea(i,t,e,n,s,r){bs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ks.x=r*bs.x-s*bs.y,Ks.y=s*bs.x+r*bs.y):Ks.copy(bs),i.copy(t),i.x+=Ks.x,i.y+=Ks.y,i.applyMatrix4(nf)}class Vs extends sn{constructor(t=null,e=1,n=1,s,r,a,o,c,l=ln,h=ln,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Zl extends fn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new ge,Sh=new ge,na=[],yh=new jn,Dd=new ge,tr=new $t,er=new zi;class Cc extends $t{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Zl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),yh.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(yh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),er.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(er)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(tr.geometry=this.geometry,tr.material=this.material,tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),er.copy(this.boundingSphere),er.applyMatrix4(n),t.ray.intersectsSphere(er)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ws),Sh.multiplyMatrices(n,ws),tr.matrixWorld=Sh,tr.raycast(t,na);for(let a=0,o=na.length;a<o;a++){const c=na[a];c.instanceId=r,c.object=this,e.push(c)}na.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Zl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vs(new Float32Array(s*this.count),s,this.count,Io,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const yl=new O,Id=new O,Ld=new le;class Pi{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=yl.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(yl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(yl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new zi,Ud=new wt(.5,.5),ia=new O;class Bo{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],m=r[9],x=r[10],p=r[11],S=r[12],y=r[13],M=r[14],I=r[15];if(s[0].setComponents(l-a,d-h,p-g,I-S).normalize(),s[1].setComponents(l+a,d+h,p+g,I+S).normalize(),s[2].setComponents(l+o,d+u,p+m,I+y).normalize(),s[3].setComponents(l-o,d-u,p-m,I-y).normalize(),n)s[4].setComponents(c,f,x,M).normalize(),s[5].setComponents(l-c,d-f,p-x,I-M).normalize();else if(s[4].setComponents(l-c,d-f,p-x,I-M).normalize(),e===Xn)s[5].setComponents(l+c,d+f,p+x,I+M).normalize();else if(e===xr)s[5].setComponents(c,f,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){Hi.center.set(0,0,0);const e=Ud.distanceTo(t.center);return Hi.radius=.7071067811865476+e,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ia.x=s.normal.x>0?t.max.x:t.min.x,ia.y=s.normal.y>0?t.max.y:t.min.y,ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ia)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vo extends Zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Mo=new O,So=new O,Eh=new ge,nr=new Rr,sa=new zi,El=new O,Th=new O;class sf extends Ge{constructor(t=new ze,e=new Vo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Mo.fromBufferAttribute(e,s-1),So.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Mo.distanceTo(So);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sa.copy(n.boundingSphere),sa.applyMatrix4(s),sa.radius+=r,t.ray.intersectsSphere(sa)===!1)return;Eh.copy(s).invert(),nr.copy(t.ray).applyMatrix4(Eh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let m=d,x=g-1;m<x;m+=l){const p=h.getX(m),S=h.getX(m+1),y=ra(this,t,nr,c,p,S,m);y&&e.push(y)}if(this.isLineLoop){const m=h.getX(g-1),x=h.getX(d),p=ra(this,t,nr,c,m,x,g-1);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let m=d,x=g-1;m<x;m+=l){const p=ra(this,t,nr,c,m,m+1,m);p&&e.push(p)}if(this.isLineLoop){const m=ra(this,t,nr,c,g-1,d,g-1);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ra(i,t,e,n,s,r,a){const o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,s),So.fromBufferAttribute(o,r),e.distanceSqToSegment(Mo,So,El,Th)>n)return;El.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(El);if(!(l<t.near||l>t.far))return{distance:l,point:Th.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const bh=new O,wh=new O;class Pc extends sf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)bh.fromBufferAttribute(e,s),wh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+bh.distanceTo(wh);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class rf extends Zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ah=new ge,Jl=new Rr,aa=new zi,oa=new O;class Nd extends Ge{constructor(t=new ze,e=new rf){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),aa.copy(n.boundingSphere),aa.applyMatrix4(s),aa.radius+=r,t.ray.intersectsSphere(aa)===!1)return;Ah.copy(s).invert(),Jl.copy(t.ray).applyMatrix4(Ah);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let g=f,m=d;g<m;g++){const x=l.getX(g);oa.fromBufferAttribute(u,x),Rh(oa,x,c,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,m=d;g<m;g++)oa.fromBufferAttribute(u,g),Rh(oa,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Rh(i,t,e,n,s,r,a){const o=Jl.distanceSqToPoint(i);if(o<e){const c=new O;Jl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class ii extends sn{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ko extends sn{constructor(t,e,n=Ii,s,r,a,o=ln,c=ln,l,h=Ns,u=1){if(h!==Ns&&h!==ss)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:u};super(f,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Fo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Dc extends sn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ic extends ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],c=[],l=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,g=n*2+r,m=s+1,x=new O,p=new O;for(let S=0;S<=g;S++){let y=0,M=0,I=0,C=0;if(S<=n){const E=S/n,b=E*Math.PI/2;M=-h-t*Math.cos(b),I=t*Math.sin(b),C=-t*Math.cos(b),y=E*u}else if(S<=n+r){const E=(S-n)/r;M=-h+E*e,I=t,C=0,y=u+E*f}else{const E=(S-n-r)/n,b=E*Math.PI/2;M=h+t*Math.sin(b),I=t*Math.cos(b),C=t*Math.sin(b),y=u+f+E*u}const U=Math.max(0,Math.min(1,y/d));let L=0;S===0?L=.5/s:S===g&&(L=-.5/s);for(let E=0;E<=s;E++){const b=E/s,F=b*Math.PI*2,W=Math.sin(F),Y=Math.cos(F);p.x=-I*Y,p.y=M,p.z=I*W,o.push(p.x,p.y,p.z),x.set(-I*Y,C,I*W),x.normalize(),c.push(x.x,x.y,x.z),l.push(b+L,U)}if(S>0){const E=(S-1)*m;for(let b=0;b<s;b++){const F=E+b,W=E+b+1,Y=S*m+b,it=S*m+b+1;a.push(F,W,Y),a.push(W,it,Y)}}}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ic(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}}class Sr extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],c=[],l=new O,h=new wt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const d=n+u/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ce(a,3)),this.setAttribute("normal",new ce(o,3)),this.setAttribute("uv",new ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qn extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const m=[],x=n/2;let p=0;S(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function S(){const M=new O,I=new O;let C=0;const U=(e-t)/n;for(let L=0;L<=r;L++){const E=[],b=L/r,F=b*(e-t)+t;for(let W=0;W<=s;W++){const Y=W/s,it=Y*c+o,st=Math.sin(it),ct=Math.cos(it);I.x=F*st,I.y=-b*n+x,I.z=F*ct,u.push(I.x,I.y,I.z),M.set(st,U,ct).normalize(),f.push(M.x,M.y,M.z),d.push(Y,1-b),E.push(g++)}m.push(E)}for(let L=0;L<s;L++)for(let E=0;E<r;E++){const b=m[E][L],F=m[E+1][L],W=m[E+1][L+1],Y=m[E][L+1];(t>0||E!==0)&&(h.push(b,F,Y),C+=3),(e>0||E!==r-1)&&(h.push(F,W,Y),C+=3)}l.addGroup(p,C,0),p+=C}function y(M){const I=g,C=new wt,U=new O;let L=0;const E=M===!0?t:e,b=M===!0?1:-1;for(let W=1;W<=s;W++)u.push(0,x*b,0),f.push(0,b,0),d.push(.5,.5),g++;const F=g;for(let W=0;W<=s;W++){const it=W/s*c+o,st=Math.cos(it),ct=Math.sin(it);U.x=E*ct,U.y=x*b,U.z=E*st,u.push(U.x,U.y,U.z),f.push(0,b,0),C.x=st*.5+.5,C.y=ct*.5*b+.5,d.push(C.x,C.y),g++}for(let W=0;W<s;W++){const Y=I+W,it=F+W;M===!0?h.push(it,it+1,Y):h.push(it+1,it,Y),L+=3}l.addGroup(p,L,M===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ji extends qn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Cr extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const y=new O,M=new O,I=new O;for(let C=0;C<e.length;C+=3)d(e[C+0],y),d(e[C+1],M),d(e[C+2],I),c(y,M,I,S)}function c(S,y,M,I){const C=I+1,U=[];for(let L=0;L<=C;L++){U[L]=[];const E=S.clone().lerp(M,L/C),b=y.clone().lerp(M,L/C),F=C-L;for(let W=0;W<=F;W++)W===0&&L===C?U[L][W]=E:U[L][W]=E.clone().lerp(b,W/F)}for(let L=0;L<C;L++)for(let E=0;E<2*(C-L)-1;E++){const b=Math.floor(E/2);E%2===0?(f(U[L][b+1]),f(U[L+1][b]),f(U[L][b])):(f(U[L][b+1]),f(U[L+1][b+1]),f(U[L+1][b]))}}function l(S){const y=new O;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(S),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){const S=new O;for(let y=0;y<r.length;y+=3){S.x=r[y+0],S.y=r[y+1],S.z=r[y+2];const M=x(S)/2/Math.PI+.5,I=p(S)/Math.PI+.5;a.push(M,1-I)}g(),u()}function u(){for(let S=0;S<a.length;S+=6){const y=a[S+0],M=a[S+2],I=a[S+4],C=Math.max(y,M,I),U=Math.min(y,M,I);C>.9&&U<.1&&(y<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),I<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,y){const M=S*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function g(){const S=new O,y=new O,M=new O,I=new O,C=new wt,U=new wt,L=new wt;for(let E=0,b=0;E<r.length;E+=9,b+=6){S.set(r[E+0],r[E+1],r[E+2]),y.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),C.set(a[b+0],a[b+1]),U.set(a[b+2],a[b+3]),L.set(a[b+4],a[b+5]),I.copy(S).add(y).add(M).divideScalar(3);const F=x(I);m(C,b+0,S,F),m(U,b+2,y,F),m(L,b+4,M,F)}}function m(S,y,M,I){I<0&&S.x===1&&(a[y]=S.x-1),M.x===0&&M.z===0&&(a[y]=I/2/Math.PI+.5)}function x(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.vertices,t.indices,t.radius,t.details)}}const la=new O,ca=new O,Tl=new O,ha=new _n;class Fd extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(Ds*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:m,b:x,c:p}=ha;if(m.fromBufferAttribute(o,l[0]),x.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),ha.getNormal(Tl),u[0]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[1]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let S=0;S<3;S++){const y=(S+1)%3,M=u[S],I=u[y],C=ha[h[S]],U=ha[h[y]],L=`${M}_${I}`,E=`${I}_${M}`;E in f&&f[E]?(Tl.dot(f[E].normal)<=r&&(d.push(C.x,C.y,C.z),d.push(U.x,U.y,U.z)),f[E]=null):L in f||(f[L]={index0:l[S],index1:l[y],normal:Tl.clone()})}}for(const g in f)if(f[g]){const{index0:m,index1:x}=f[g];la.fromBufferAttribute(o,m),ca.fromBufferAttribute(o,x),d.push(la.x,la.y,la.z),d.push(ca.x,ca.y,ca.z)}this.setAttribute("position",new ce(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $n{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);const h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new wt:new O);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){const n=new O,s=[],r=[],a=[],o=new O,c=new ge;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(fe(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(fe(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ho extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new wt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class af extends Ho{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ua=new O,bl=new Lc,wl=new Lc,Al=new Lc;class of extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new O){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ua.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ua),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),d),m=Math.pow(u.distanceToSquared(f),d),x=Math.pow(f.distanceToSquared(h),d);m<1e-4&&(m=1),g<1e-4&&(g=m),x<1e-4&&(x=m),bl.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,g,m,x),wl.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,g,m,x),Al.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,g,m,x)}else this.curveType==="catmullrom"&&(bl.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),wl.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Al.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(bl.calc(c),wl.calc(c),Al.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new O().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ch(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function zd(i,t){const e=1-i;return e*e*t}function Od(i,t){return 2*(1-i)*i*t}function Bd(i,t){return i*i*t}function fr(i,t,e,n){return zd(i,t)+Od(i,e)+Bd(i,n)}function Vd(i,t){const e=1-i;return e*e*e*t}function kd(i,t){const e=1-i;return 3*e*e*i*t}function Hd(i,t){return 3*(1-i)*i*i*t}function Gd(i,t){return i*i*i*t}function dr(i,t,e,n,s){return Vd(i,t)+kd(i,e)+Hd(i,n)+Gd(i,s)}class Uc extends $n{constructor(t=new wt,e=new wt,n=new wt,s=new wt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,s.x,r.x,a.x,o.x),dr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class lf extends $n{constructor(t=new O,e=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(dr(t,s.x,r.x,a.x,o.x),dr(t,s.y,r.y,a.y,o.y),dr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Nc extends $n{constructor(t=new wt,e=new wt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new wt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new wt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cf extends $n{constructor(t=new O,e=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new O){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new O){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends $n{constructor(t=new wt,e=new wt,n=new wt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new wt){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class zc extends $n{constructor(t=new O,e=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new O){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fr(t,s.x,r.x,a.x),fr(t,s.y,r.y,a.y),fr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oc extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new wt){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Ch(o,c.x,l.x,h.x,u.x),Ch(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new wt().fromArray(s))}return this}}var yo=Object.freeze({__proto__:null,ArcCurve:af,CatmullRomCurve3:of,CubicBezierCurve:Uc,CubicBezierCurve3:lf,EllipseCurve:Ho,LineCurve:Nc,LineCurve3:cf,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:zc,SplineCurve:Oc});class hf extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new yo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new yo[s.type]().fromJSON(s))}return this}}class Eo extends hf{constructor(t){super(),this.type="Path",this.currentPoint=new wt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Nc(this.currentPoint.clone(),new wt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Fc(this.currentPoint.clone(),new wt(t,e),new wt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Uc(this.currentPoint.clone(),new wt(t,e),new wt(n,s),new wt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Oc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){const l=new Ho(t,e,n,s,r,a,o,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Go extends Eo{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Eo().fromJSON(s))}return this}}function Wd(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=uf(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(n&&(r=Zd(i,t,r,e)),i.length>80*e){o=1/0,c=1/0;let h=-1/0,u=-1/0;for(let f=e;f<s;f+=e){const d=i[f],g=i[f+1];d<o&&(o=d),g<c&&(c=g),d>h&&(h=d),g>u&&(u=g)}l=Math.max(h-o,u-c),l=l!==0?32767/l:0}return yr(r,a,e,o,c,l,0),a}function uf(i,t,e,n,s){let r;if(s===ap(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ph(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ph(a/n|0,i[a],i[a+1],r);return r&&zs(r,r.next)&&(Tr(r),r=r.next),r}function rs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(zs(e,e.next)||Ve(e.prev,e,e.next)===0)){if(Tr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){const c=i.prev,l=i.next;if(r?qd(i,n,s,r):Xd(i)){t.push(c.i,i.i,l.i),Tr(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Yd(rs(i),t),yr(i,t,e,n,s,r,2)):a===2&&jd(i,t,e,n,s,r):yr(rs(i),t,e,n,s,r,1);break}}}function Xd(i){const t=i.prev,e=i,n=i.next;if(Ve(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=Math.min(s,r,a),u=Math.min(o,c,l),f=Math.max(s,r,a),d=Math.max(o,c,l);let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&rr(s,o,r,c,a,l,g.x,g.y)&&Ve(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function qd(i,t,e,n){const s=i.prev,r=i,a=i.next;if(Ve(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,c,l),g=Math.min(h,u,f),m=Math.max(o,c,l),x=Math.max(h,u,f),p=$l(d,g,t,e,n),S=$l(m,x,t,e,n);let y=i.prevZ,M=i.nextZ;for(;y&&y.z>=p&&M&&M.z<=S;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&rr(o,h,c,u,l,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&rr(o,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=m&&y.y>=g&&y.y<=x&&y!==s&&y!==a&&rr(o,h,c,u,l,f,y.x,y.y)&&Ve(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=S;){if(M.x>=d&&M.x<=m&&M.y>=g&&M.y<=x&&M!==s&&M!==a&&rr(o,h,c,u,l,f,M.x,M.y)&&Ve(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Yd(i,t){let e=i;do{const n=e.prev,s=e.next.next;!zs(n,s)&&df(n,e,e.next,s)&&Er(n,s)&&Er(s,n)&&(t.push(n.i,e.i,s.i),Tr(e),Tr(e.next),e=i=s),e=e.next}while(e!==i);return rs(e)}function jd(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&ip(a,o)){let c=pf(a,o);a=rs(a,a.next),c=rs(c,c.next),yr(a,t,e,n,s,r,0),yr(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Zd(i,t,e,n){const s=[];for(let r=0,a=t.length;r<a;r++){const o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=uf(i,o,c,n,!1);l===l.next&&(l.steiner=!0),s.push(np(l))}s.sort(Jd);for(let r=0;r<s.length;r++)e=$d(s[r],e);return e}function Jd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){const n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function $d(i,t){const e=Kd(i,t);if(!e)return t;const n=pf(e,i);return rs(n,n.next),rs(e,e.next)}function Kd(i,t){let e=t;const n=i.x,s=i.y;let r=-1/0,a;if(zs(i,e))return e;do{if(zs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){const u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&ff(s<l?n:r,s,c,l,s<l?r:n,s,e.x,e.y)){const u=Math.abs(s-e.y)/(n-e.x);Er(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Qd(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Qd(i,t){return Ve(i.prev,i,t.prev)<0&&Ve(t.next,i,i.next)<0}function tp(i,t,e,n){let s=i;do s.z===0&&(s.z=$l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ep(s)}function ep(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let l=0;l<e&&(o++,a=a.nextZ,!!a);l++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function $l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function np(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function ff(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function rr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&ff(i,t,e,n,s,r,a,o)}function ip(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!sp(i,t)&&(Er(i,t)&&Er(t,i)&&rp(i,t)&&(Ve(i.prev,i,t.prev)||Ve(i,t.prev,t))||zs(i,t)&&Ve(i.prev,i,i.next)>0&&Ve(t.prev,t,t.next)>0)}function Ve(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function zs(i,t){return i.x===t.x&&i.y===t.y}function df(i,t,e,n){const s=da(Ve(i,t,e)),r=da(Ve(i,t,n)),a=da(Ve(e,n,i)),o=da(Ve(e,n,t));return!!(s!==r&&a!==o||s===0&&fa(i,e,t)||r===0&&fa(i,n,t)||a===0&&fa(e,i,n)||o===0&&fa(e,t,n))}function fa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function da(i){return i>0?1:i<0?-1:0}function sp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&df(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Er(i,t){return Ve(i.prev,i,i.next)<0?Ve(i,t,i.next)>=0&&Ve(i,i.prev,t)>=0:Ve(i,t,i.prev)<0||Ve(i,i.next,t)<0}function rp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function pf(i,t){const e=Kl(i.i,i.x,i.y),n=Kl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ph(i,t,e,n){const s=Kl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Tr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ap(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class op{static triangulate(t,e,n=2){return Wd(t,e,n)}}class $i{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return $i.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Dh(t),Ih(n,t);let a=t.length;e.forEach(Dh);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ih(n,e[c]);const o=op.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Dh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ih(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Pr extends ze{constructor(t=new Go([new wt(.5,.5),new wt(-.5,.5),new wt(-.5,-.5),new wt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){const l=t[o];a(l)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function a(o){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,x=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,S=e.UVGenerator!==void 0?e.UVGenerator:lp;let y,M=!1,I,C,U,L;p&&(y=p.getSpacedPoints(h),M=!0,f=!1,I=p.computeFrenetFrames(h,!1),C=new O,U=new O,L=new O),f||(x=0,d=0,g=0,m=0);const E=o.extractPoints(l);let b=E.shape;const F=E.holes;if(!$i.isClockWise(b)){b=b.reverse();for(let gt=0,ht=F.length;gt<ht;gt++){const ut=F[gt];$i.isClockWise(ut)&&(F[gt]=ut.reverse())}}function Y(gt){const ut=10000000000000001e-36;let mt=gt[0];for(let xt=1;xt<=gt.length;xt++){const bt=xt%gt.length,Ct=gt[bt],Kt=Ct.x-mt.x,Zt=Ct.y-mt.y,P=Kt*Kt+Zt*Zt,T=Math.max(Math.abs(Ct.x),Math.abs(Ct.y),Math.abs(mt.x),Math.abs(mt.y)),$=ut*T*T;if(P<=$){gt.splice(bt,1),xt--;continue}mt=Ct}}Y(b),F.forEach(Y);const it=F.length,st=b;for(let gt=0;gt<it;gt++){const ht=F[gt];b=b.concat(ht)}function ct(gt,ht,ut){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(ht,ut)}const St=b.length;function et(gt,ht,ut){let mt,xt,bt;const Ct=gt.x-ht.x,Kt=gt.y-ht.y,Zt=ut.x-gt.x,P=ut.y-gt.y,T=Ct*Ct+Kt*Kt,$=Ct*P-Kt*Zt;if(Math.abs($)>Number.EPSILON){const D=Math.sqrt(T),Q=Math.sqrt(Zt*Zt+P*P),G=ht.x-Kt/D,_t=ht.y+Ct/D,A=ut.x-P/Q,V=ut.y+Zt/Q,k=((A-G)*P-(V-_t)*Zt)/(Ct*P-Kt*Zt);mt=G+Ct*k-gt.x,xt=_t+Kt*k-gt.y;const R=mt*mt+xt*xt;if(R<=2)return new wt(mt,xt);bt=Math.sqrt(R/2)}else{let D=!1;Ct>Number.EPSILON?Zt>Number.EPSILON&&(D=!0):Ct<-Number.EPSILON?Zt<-Number.EPSILON&&(D=!0):Math.sign(Kt)===Math.sign(P)&&(D=!0),D?(mt=-Kt,xt=Ct,bt=Math.sqrt(T)):(mt=Ct,xt=Kt,bt=Math.sqrt(T/2))}return new wt(mt/bt,xt/bt)}const ft=[];for(let gt=0,ht=st.length,ut=ht-1,mt=gt+1;gt<ht;gt++,ut++,mt++)ut===ht&&(ut=0),mt===ht&&(mt=0),ft[gt]=et(st[gt],st[ut],st[mt]);const yt=[];let At,dt=ft.concat();for(let gt=0,ht=it;gt<ht;gt++){const ut=F[gt];At=[];for(let mt=0,xt=ut.length,bt=xt-1,Ct=mt+1;mt<xt;mt++,bt++,Ct++)bt===xt&&(bt=0),Ct===xt&&(Ct=0),At[mt]=et(ut[mt],ut[bt],ut[Ct]);yt.push(At),dt=dt.concat(At)}let Mt;if(x===0)Mt=$i.triangulateShape(st,F);else{const gt=[],ht=[];for(let ut=0;ut<x;ut++){const mt=ut/x,xt=d*Math.cos(mt*Math.PI/2),bt=g*Math.sin(mt*Math.PI/2)+m;for(let Ct=0,Kt=st.length;Ct<Kt;Ct++){const Zt=ct(st[Ct],ft[Ct],bt);pt(Zt.x,Zt.y,-xt),mt===0&&gt.push(Zt)}for(let Ct=0,Kt=it;Ct<Kt;Ct++){const Zt=F[Ct];At=yt[Ct];const P=[];for(let T=0,$=Zt.length;T<$;T++){const D=ct(Zt[T],At[T],bt);pt(D.x,D.y,-xt),mt===0&&P.push(D)}mt===0&&ht.push(P)}}Mt=$i.triangulateShape(gt,ht)}const zt=Mt.length,Lt=g+m;for(let gt=0;gt<St;gt++){const ht=f?ct(b[gt],dt[gt],Lt):b[gt];M?(U.copy(I.normals[0]).multiplyScalar(ht.x),C.copy(I.binormals[0]).multiplyScalar(ht.y),L.copy(y[0]).add(U).add(C),pt(L.x,L.y,L.z)):pt(ht.x,ht.y,0)}for(let gt=1;gt<=h;gt++)for(let ht=0;ht<St;ht++){const ut=f?ct(b[ht],dt[ht],Lt):b[ht];M?(U.copy(I.normals[gt]).multiplyScalar(ut.x),C.copy(I.binormals[gt]).multiplyScalar(ut.y),L.copy(y[gt]).add(U).add(C),pt(L.x,L.y,L.z)):pt(ut.x,ut.y,u/h*gt)}for(let gt=x-1;gt>=0;gt--){const ht=gt/x,ut=d*Math.cos(ht*Math.PI/2),mt=g*Math.sin(ht*Math.PI/2)+m;for(let xt=0,bt=st.length;xt<bt;xt++){const Ct=ct(st[xt],ft[xt],mt);pt(Ct.x,Ct.y,u+ut)}for(let xt=0,bt=F.length;xt<bt;xt++){const Ct=F[xt];At=yt[xt];for(let Kt=0,Zt=Ct.length;Kt<Zt;Kt++){const P=ct(Ct[Kt],At[Kt],mt);M?pt(P.x,P.y+y[h-1].y,y[h-1].x+ut):pt(P.x,P.y,u+ut)}}}rt(),lt();function rt(){const gt=s.length/3;if(f){let ht=0,ut=St*ht;for(let mt=0;mt<zt;mt++){const xt=Mt[mt];Pt(xt[2]+ut,xt[1]+ut,xt[0]+ut)}ht=h+x*2,ut=St*ht;for(let mt=0;mt<zt;mt++){const xt=Mt[mt];Pt(xt[0]+ut,xt[1]+ut,xt[2]+ut)}}else{for(let ht=0;ht<zt;ht++){const ut=Mt[ht];Pt(ut[2],ut[1],ut[0])}for(let ht=0;ht<zt;ht++){const ut=Mt[ht];Pt(ut[0]+St*h,ut[1]+St*h,ut[2]+St*h)}}n.addGroup(gt,s.length/3-gt,0)}function lt(){const gt=s.length/3;let ht=0;Rt(st,ht),ht+=st.length;for(let ut=0,mt=F.length;ut<mt;ut++){const xt=F[ut];Rt(xt,ht),ht+=xt.length}n.addGroup(gt,s.length/3-gt,1)}function Rt(gt,ht){let ut=gt.length;for(;--ut>=0;){const mt=ut;let xt=ut-1;xt<0&&(xt=gt.length-1);for(let bt=0,Ct=h+x*2;bt<Ct;bt++){const Kt=St*bt,Zt=St*(bt+1),P=ht+mt+Kt,T=ht+xt+Kt,$=ht+xt+Zt,D=ht+mt+Zt;kt(P,T,$,D)}}}function pt(gt,ht,ut){c.push(gt),c.push(ht),c.push(ut)}function Pt(gt,ht,ut){re(gt),re(ht),re(ut);const mt=s.length/3,xt=S.generateTopUV(n,s,mt-3,mt-2,mt-1);B(xt[0]),B(xt[1]),B(xt[2])}function kt(gt,ht,ut,mt){re(gt),re(ht),re(mt),re(ht),re(ut),re(mt);const xt=s.length/3,bt=S.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);B(bt[0]),B(bt[1]),B(bt[3]),B(bt[1]),B(bt[2]),B(bt[3])}function re(gt){s.push(c[gt*3+0]),s.push(c[gt*3+1]),s.push(c[gt*3+2])}function B(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return cp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new yo[s.type]().fromJSON(s)),new Pr(n,t.options)}}const lp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new wt(r,a),new wt(o,c),new wt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],g=t[s*3+2],m=t[r*3],x=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new wt(a,1-c),new wt(l,1-u),new wt(f,1-g),new wt(m,1-p)]:[new wt(o,1-c),new wt(h,1-u),new wt(d,1-g),new wt(x,1-p)]}};function cp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wo extends Cr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wo(t.radius,t.detail)}}class Bc extends Cr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bc(t.radius,t.detail)}}class Mn extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,f=e/c,d=[],g=[],m=[],x=[];for(let p=0;p<h;p++){const S=p*f-a;for(let y=0;y<l;y++){const M=y*u-r;g.push(M,-S,0),m.push(0,0,1),x.push(y/o),x.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const y=S+l*p,M=S+l*(p+1),I=S+1+l*(p+1),C=S+1+l*p;d.push(y,M,C),d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Xo extends ze{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);const o=[],c=[],l=[],h=[];let u=t;const f=(e-t)/s,d=new O,g=new wt;for(let m=0;m<=s;m++){for(let x=0;x<=n;x++){const p=r+x/n*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}u+=f}for(let m=0;m<s;m++){const x=m*(n+1);for(let p=0;p<n;p++){const S=p+x,y=S,M=S+n+1,I=S+n+2,C=S+1;o.push(y,M,C),o.push(M,I,C)}}this.setIndex(o),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(l,3)),this.setAttribute("uv",new ce(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class br extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const h=[],u=new O,f=new O,d=[],g=[],m=[],x=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let M=0;p===0&&a===0?M=.5/e:p===n&&c===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const C=I/e;u.x=-t*Math.cos(s+C*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+C*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),m.push(f.x,f.y,f.z),x.push(C+M,1-y),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=h[p][S+1],M=h[p][S],I=h[p+1][S],C=h[p+1][S+1];(p!==0||a>0)&&d.push(y,M,C),(p!==n-1||c<Math.PI)&&d.push(M,I,C)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(m,3)),this.setAttribute("uv",new ce(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class qo extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const a=[],o=[],c=[],l=[],h=new O,u=new O,f=new O;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const m=g/s*r,x=d/n*Math.PI*2;u.x=(t+e*Math.cos(x))*Math.cos(m),u.y=(t+e*Math.cos(x))*Math.sin(m),u.z=e*Math.sin(x),o.push(u.x,u.y,u.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const m=(s+1)*d+g-1,x=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;a.push(m,x,S),a.push(x,p,S)}this.setIndex(a),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qo(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vc extends ze{constructor(t=new zc(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new O,c=new O,l=new wt;let h=new O;const u=[],f=[],d=[],g=[];m(),this.setIndex(g),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function m(){for(let y=0;y<e;y++)x(y);x(r===!1?e:0),S(),p()}function x(y){h=t.getPointAt(y/e,h);const M=a.normals[y],I=a.binormals[y];for(let C=0;C<=s;C++){const U=C/s*Math.PI*2,L=Math.sin(U),E=-Math.cos(U);c.x=E*M.x+L*I.x,c.y=E*M.y+L*I.y,c.z=E*M.z+L*I.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let y=1;y<=e;y++)for(let M=1;M<=s;M++){const I=(s+1)*(y-1)+(M-1),C=(s+1)*y+(M-1),U=(s+1)*y+M,L=(s+1)*(y-1)+M;g.push(I,C,L),g.push(C,U,L)}}function S(){for(let y=0;y<=e;y++)for(let M=0;M<=s;M++)l.x=y/e,l.y=M/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vc(new yo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class mf extends He{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class on extends Zn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new jt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ui extends on{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new wt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new jt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new jt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new jt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class gf extends Zn{constructor(t){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class xf extends Zn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ar,this.normalScale=new wt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ao,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class _f extends Zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vf extends Zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yo extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class hp extends Yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Rl=new ge,Lh=new O,Uh=new O;class Mf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new wt(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new wt(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lh),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),Rl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Rl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Nh=new ge,ir=new O,Cl=new O;class up extends Mf{constructor(){super(new An(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new wt(4,2),this._viewportCount=6,this._viewports=[new Ae(2,1,1,1),new Ae(0,1,1,1),new Ae(3,1,1,1),new Ae(1,1,1,1),new Ae(3,0,1,1),new Ae(1,0,1,1)],this._cubeDirections=[new O(1,0,0),new O(-1,0,0),new O(0,0,1),new O(0,0,-1),new O(0,1,0),new O(0,-1,0)],this._cubeUps=[new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,1,0),new O(0,0,1),new O(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),ir.setFromMatrixPosition(t.matrixWorld),n.position.copy(ir),Cl.copy(n.position),Cl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cl),n.updateMatrixWorld(),s.makeTranslation(-ir.x,-ir.y,-ir.z),Nh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nh,n.coordinateSystem,n.reversedDepth)}}class kc extends Yo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new up}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jo extends wc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class fp extends Mf{constructor(){super(new jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class dp extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new fp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Sf extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}class yf{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}const Fh=new ge;class pp{constructor(t,e,n=0,s=1/0){this.ray=new Rr(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new zo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fh),this}intersectObject(t,e=!0,n=[]){return Ql(t,this,n,e),n.sort(zh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Ql(t[s],this,n,e);return n.sort(zh),n}}function zh(i,t){return i.distance-t.distance}function Ql(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let a=0,o=r.length;a<o;a++)Ql(r[a],t,e,!0)}}class mp{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=fe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class gp extends Pc{constructor(t=10,e=10,n=4473924,s=8947848){n=new jt(n),s=new jt(s);const r=e/2,a=t/e,o=t/2,c=[],l=[];for(let f=0,d=0,g=-o;f<=e;f++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);const m=f===r?n:s;m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3,m.toArray(l,d),d+=3}const h=new ze;h.setAttribute("position",new ce(c,3)),h.setAttribute("color",new ce(l,3));const u=new Vo({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}const pa=new jn;class xp extends Pc{constructor(t,e=16776960){const n=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),s=new Float32Array(24),r=new ze;r.setIndex(new fn(n,1)),r.setAttribute("position",new fn(s,3)),super(r,new Vo({color:e,toneMapped:!1})),this.object=t,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(){if(this.object!==void 0&&pa.setFromObject(this.object),pa.isEmpty())return;const t=pa.min,e=pa.max,n=this.geometry.attributes.position,s=n.array;s[0]=e.x,s[1]=e.y,s[2]=e.z,s[3]=t.x,s[4]=e.y,s[5]=e.z,s[6]=t.x,s[7]=t.y,s[8]=e.z,s[9]=e.x,s[10]=t.y,s[11]=e.z,s[12]=e.x,s[13]=e.y,s[14]=t.z,s[15]=t.x,s[16]=e.y,s[17]=t.z,s[18]=t.x,s[19]=t.y,s[20]=t.z,s[21]=e.x,s[22]=t.y,s[23]=t.z,n.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(t){return this.object=t,this.update(),this}copy(t,e){return super.copy(t,e),this.object=t.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class _p extends Fi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Oh(i,t,e,n){const s=vp(n);switch(e){case _c:return i*t;case Io:return i*t/s.components*s.byteLength;case Lo:return i*t/s.components*s.byteLength;case Mc:return i*t*2/s.components*s.byteLength;case Uo:return i*t*2/s.components*s.byteLength;case vc:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case No:return i*t*4/s.components*s.byteLength;case or:case lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case cr:case hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Xa:return Math.max(i,16)*Math.max(t,8)/4;case Ha:case Wa:return Math.max(i,8)*Math.max(t,8)/2;case qa:case Ya:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $a:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case to:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case eo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case no:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case so:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ao:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case oo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case co:case ho:case uo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case fo:case po:return Math.ceil(i/4)*Math.ceil(t/4)*8;case mo:case go:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vp(i){switch(i){case Fn:case pc:return{byteLength:1,components:1};case Us:case mc:case Cn:return{byteLength:2,components:1};case Po:case Do:return{byteLength:2,components:4};case Ii:case Co:case Nn:return{byteLength:4,components:1};case gc:case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ef(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Mp(i){const t=new WeakMap;function e(o,c){const l=o.array,h=o.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)d=i.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){const h=c.array,u=c.updateRanges;if(i.bindBuffer(l,o),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],m=u[d];m.start<=g.start+g.count+1?g.count=Math.max(g.count,m.start+m.count-g.start):(++f,u[f]=m)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const m=u[d];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Sp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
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
#endif`,Ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ap=`#ifdef USE_AOMAP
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
#endif`,Rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ip=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Up=`#ifdef USE_IRIDESCENCE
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
#endif`,Np=`#ifdef USE_BUMPMAP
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
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Op=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Wp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,Xp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,qp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Yp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$p="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,em=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,im=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,om=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,cm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fm=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,dm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_m=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,vm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Mm=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Em=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pm=`#if defined( USE_POINTS_UV )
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
#endif`,Dm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Im=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Um=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,zm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,km=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Gm=`#ifdef USE_NORMALMAP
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
#endif`,Wm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$m=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,r0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S0=`uniform sampler2D t2D;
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
}`,y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,P0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,D0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I0=`uniform float scale;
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
}`,L0=`uniform vec3 diffuse;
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
}`,U0=`#include <common>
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
}`,N0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,z0=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,O0=`#define MATCAP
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
}`,B0=`#define MATCAP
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
}`,V0=`#define NORMAL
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
}`,k0=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,H0=`#define PHONG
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
}`,G0=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,j0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,K0=`uniform float rotation;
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
}`,Q0=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Sp,alphahash_pars_fragment:yp,alphamap_fragment:Ep,alphamap_pars_fragment:Tp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ap,aomap_pars_fragment:Rp,batching_pars_vertex:Cp,batching_vertex:Pp,begin_vertex:Dp,beginnormal_vertex:Ip,bsdfs:Lp,iridescence_fragment:Up,bumpmap_pars_fragment:Np,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:zp,clipping_planes_pars_vertex:Op,clipping_planes_vertex:Bp,color_fragment:Vp,color_pars_fragment:kp,color_pars_vertex:Hp,color_vertex:Gp,common:Wp,cube_uv_reflection_fragment:Xp,defaultnormal_vertex:qp,displacementmap_pars_vertex:Yp,displacementmap_vertex:jp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Jp,colorspace_fragment:$p,colorspace_pars_fragment:Kp,envmap_fragment:Qp,envmap_common_pars_fragment:tm,envmap_pars_fragment:em,envmap_pars_vertex:nm,envmap_physical_pars_fragment:dm,envmap_vertex:im,fog_vertex:sm,fog_pars_vertex:rm,fog_fragment:am,fog_pars_fragment:om,gradientmap_pars_fragment:lm,lightmap_pars_fragment:cm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:fm,lights_toon_fragment:pm,lights_toon_pars_fragment:mm,lights_phong_fragment:gm,lights_phong_pars_fragment:xm,lights_physical_fragment:_m,lights_physical_pars_fragment:vm,lights_fragment_begin:Mm,lights_fragment_maps:Sm,lights_fragment_end:ym,logdepthbuf_fragment:Em,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:bm,logdepthbuf_vertex:wm,map_fragment:Am,map_pars_fragment:Rm,map_particle_fragment:Cm,map_particle_pars_fragment:Pm,metalnessmap_fragment:Dm,metalnessmap_pars_fragment:Im,morphinstance_vertex:Lm,morphcolor_vertex:Um,morphnormal_vertex:Nm,morphtarget_pars_vertex:Fm,morphtarget_vertex:zm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:Vm,normal_pars_vertex:km,normal_vertex:Hm,normalmap_pars_fragment:Gm,clearcoat_normal_fragment_begin:Wm,clearcoat_normal_fragment_maps:Xm,clearcoat_pars_fragment:qm,iridescence_pars_fragment:Ym,opaque_fragment:jm,packing:Zm,premultiplied_alpha_fragment:Jm,project_vertex:$m,dithering_fragment:Km,dithering_pars_fragment:Qm,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:x0,uv_vertex:_0,worldpos_vertex:v0,background_vert:M0,background_frag:S0,backgroundCube_vert:y0,backgroundCube_frag:E0,cube_vert:T0,cube_frag:b0,depth_vert:w0,depth_frag:A0,distanceRGBA_vert:R0,distanceRGBA_frag:C0,equirect_vert:P0,equirect_frag:D0,linedashed_vert:I0,linedashed_frag:L0,meshbasic_vert:U0,meshbasic_frag:N0,meshlambert_vert:F0,meshlambert_frag:z0,meshmatcap_vert:O0,meshmatcap_frag:B0,meshnormal_vert:V0,meshnormal_frag:k0,meshphong_vert:H0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:j0,points_frag:Z0,shadow_vert:J0,shadow_frag:$0,sprite_vert:K0,sprite_frag:Q0},Bt={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new wt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new wt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Gn={basic:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:hn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:hn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:hn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new jt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:hn([Bt.points,Bt.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:hn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:hn([Bt.common,Bt.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:hn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:hn([Bt.sprite,Bt.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distanceRGBA:{uniforms:hn([Bt.common,Bt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distanceRGBA_vert,fragmentShader:ue.distanceRGBA_frag},shadow:{uniforms:hn([Bt.lights,Bt.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Gn.physical={uniforms:hn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new wt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new wt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new wt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};const ma={r:0,b:0,g:0},Gi=new zn,tg=new ge;function eg(i,t,e,n,s,r,a){const o=new jt(0);let c=r===!0?0:1,l,h,u=null,f=0,d=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function m(y){let M=!1;const I=g(y);I===null?p(o,c):I&&I.isColor&&(p(I,1),M=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,M){const I=g(M);I&&(I.isCubeTexture||I.mapping===wr)?(h===void 0&&(h=new $t(new Jn(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:Fs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,U,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Gi.copy(M.backgroundRotation),Gi.x*=-1,Gi.y*=-1,Gi.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Gi.y*=-1,Gi.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tg.makeRotationFromEuler(Gi)),h.material.toneMapped=xe.getTransfer(I.colorSpace)!==Ee,(u!==I||f!==I.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(l===void 0&&(l=new $t(new Mn(2,2),new He({name:"BackgroundMaterial",uniforms:Fs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=I,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=xe.getTransfer(I.colorSpace)!==Ee,I.matrixAutoUpdate===!0&&I.updateMatrix(),l.material.uniforms.uvTransform.value.copy(I.matrix),(u!==I||f!==I.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=I,f=I.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,M){y.getRGB(ma,Ju(i)),n.buffers.color.setClear(ma.r,ma.g,ma.b,M,a)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,M=1){o.set(y),c=M,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:m,addToRenderList:x,dispose:S}}function ng(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(b,F,W,Y,it){let st=!1;const ct=u(Y,W,F);r!==ct&&(r=ct,l(r.object)),st=d(b,Y,W,it),st&&g(b,Y,W,it),it!==null&&t.update(it,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,M(b,F,W,Y),it!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(it).buffer))}function c(){return i.createVertexArray()}function l(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,F,W){const Y=W.wireframe===!0;let it=n[b.id];it===void 0&&(it={},n[b.id]=it);let st=it[F.id];st===void 0&&(st={},it[F.id]=st);let ct=st[Y];return ct===void 0&&(ct=f(c()),st[Y]=ct),ct}function f(b){const F=[],W=[],Y=[];for(let it=0;it<e;it++)F[it]=0,W[it]=0,Y[it]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:W,attributeDivisors:Y,object:b,attributes:{},index:null}}function d(b,F,W,Y){const it=r.attributes,st=F.attributes;let ct=0;const St=W.getAttributes();for(const et in St)if(St[et].location>=0){const yt=it[et];let At=st[et];if(At===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(At=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(At=b.instanceColor)),yt===void 0||yt.attribute!==At||At&&yt.data!==At.data)return!0;ct++}return r.attributesNum!==ct||r.index!==Y}function g(b,F,W,Y){const it={},st=F.attributes;let ct=0;const St=W.getAttributes();for(const et in St)if(St[et].location>=0){let yt=st[et];yt===void 0&&(et==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),et==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));const At={};At.attribute=yt,yt&&yt.data&&(At.data=yt.data),it[et]=At,ct++}r.attributes=it,r.attributesNum=ct,r.index=Y}function m(){const b=r.newAttributes;for(let F=0,W=b.length;F<W;F++)b[F]=0}function x(b){p(b,0)}function p(b,F){const W=r.newAttributes,Y=r.enabledAttributes,it=r.attributeDivisors;W[b]=1,Y[b]===0&&(i.enableVertexAttribArray(b),Y[b]=1),it[b]!==F&&(i.vertexAttribDivisor(b,F),it[b]=F)}function S(){const b=r.newAttributes,F=r.enabledAttributes;for(let W=0,Y=F.length;W<Y;W++)F[W]!==b[W]&&(i.disableVertexAttribArray(W),F[W]=0)}function y(b,F,W,Y,it,st,ct){ct===!0?i.vertexAttribIPointer(b,F,W,it,st):i.vertexAttribPointer(b,F,W,Y,it,st)}function M(b,F,W,Y){m();const it=Y.attributes,st=W.getAttributes(),ct=F.defaultAttributeValues;for(const St in st){const et=st[St];if(et.location>=0){let ft=it[St];if(ft===void 0&&(St==="instanceMatrix"&&b.instanceMatrix&&(ft=b.instanceMatrix),St==="instanceColor"&&b.instanceColor&&(ft=b.instanceColor)),ft!==void 0){const yt=ft.normalized,At=ft.itemSize,dt=t.get(ft);if(dt===void 0)continue;const Mt=dt.buffer,zt=dt.type,Lt=dt.bytesPerElement,rt=zt===i.INT||zt===i.UNSIGNED_INT||ft.gpuType===Co;if(ft.isInterleavedBufferAttribute){const lt=ft.data,Rt=lt.stride,pt=ft.offset;if(lt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<et.locationSize;Pt++)p(et.location+Pt,lt.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Pt=0;Pt<et.locationSize;Pt++)x(et.location+Pt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let Pt=0;Pt<et.locationSize;Pt++)y(et.location+Pt,At/et.locationSize,zt,yt,Rt*Lt,(pt+At/et.locationSize*Pt)*Lt,rt)}else{if(ft.isInstancedBufferAttribute){for(let lt=0;lt<et.locationSize;lt++)p(et.location+lt,ft.meshPerAttribute);b.isInstancedMesh!==!0&&Y._maxInstanceCount===void 0&&(Y._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let lt=0;lt<et.locationSize;lt++)x(et.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Mt);for(let lt=0;lt<et.locationSize;lt++)y(et.location+lt,At/et.locationSize,zt,yt,At*Lt,At/et.locationSize*lt*Lt,rt)}}else if(ct!==void 0){const yt=ct[St];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(et.location,yt);break;case 3:i.vertexAttrib3fv(et.location,yt);break;case 4:i.vertexAttrib4fv(et.location,yt);break;default:i.vertexAttrib1fv(et.location,yt)}}}}S()}function I(){L();for(const b in n){const F=n[b];for(const W in F){const Y=F[W];for(const it in Y)h(Y[it].object),delete Y[it];delete F[W]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const F=n[b.id];for(const W in F){const Y=F[W];for(const it in Y)h(Y[it].object),delete Y[it];delete F[W]}delete n[b.id]}function U(b){for(const F in n){const W=n[F];if(W[b.id]===void 0)continue;const Y=W[b.id];for(const it in Y)h(Y[it].object),delete Y[it];delete W[b.id]}}function L(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:E,dispose:I,releaseStatesOfGeometry:C,releaseStatesOfProgram:U,initAttributes:m,enableAttribute:x,disableUnusedAttributes:S}}function ig(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function c(l,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<l.length;g++)a(l[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let g=0;for(let m=0;m<u;m++)g+=h[m]*f[m];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const U=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(U.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(U){return!(U!==vn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(U){const L=U===Cn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(U!==Fn&&n.convert(U)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&U!==Nn&&!L)}function c(U){if(U==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";U="mediump"}return U==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:m,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:I,maxSamples:C}}function rg(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Pi,o=new le,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,m=u.clipIntersection,x=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!x)r?h(null):l();else{const S=r?0:n,y=S*4;let M=p.clippingState||null;c.value=M,M=h(g,f,y,d);for(let I=0;I!==y;++I)M[I]=e[I];p.clippingState=M,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){const m=u!==null?u.length:0;let x=null;if(m!==0){if(x=c.value,g!==!0||x===null){const p=d+m*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(x===null||x.length<p)&&(x=new Float32Array(p));for(let y=0,M=d;y!==m;++y,M+=4)a.copy(u[y]).applyMatrix4(S,o),a.normal.toArray(x,M),x[M+3]=a.constant}c.value=x,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,x}}function ag(i){let t=new WeakMap;function e(a,o){return o===mr?a.mapping=es:o===Va&&(a.mapping=ns),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===mr||o===Va)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ku(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ps=4,Bh=[.125,.215,.35,.446,.526,.582],ji=20,Pl=new jo,Vh=new jt;let Dl=null,Il=0,Ll=0,Ul=!1;const Yi=(1+Math.sqrt(5))/2,As=1/Yi,kh=[new O(-Yi,As,0),new O(Yi,As,0),new O(-As,0,Yi),new O(As,0,Yi),new O(0,Yi,-As),new O(0,Yi,As),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],og=new O;class To{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){const{size:a=256,position:o=og}=r;Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(t,n,s,c,o),e>0&&this._blur(c,0,0,e),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dl,Il,Ll),this._renderer.xr.enabled=Ul,t.scissorTest=!1,ga(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===es||t.mapping===ns?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dl=this._renderer.getRenderTarget(),Il=this._renderer.getActiveCubeFace(),Ll=this._renderer.getActiveMipmapLevel(),Ul=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Rn,minFilter:Rn,generateMipmaps:!1,type:Cn,format:vn,colorSpace:Li,depthBuffer:!1},s=Hh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lg(r)),this._blurMaterial=cg(r,t,e)}return s}_compileMaterial(t){const e=new $t(this._lodPlanes[0],t);this._renderer.compile(e,Pl)}_sceneToCubeUV(t,e,n,s,r){const c=new An(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Vh),u.toneMapping=xi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const m=new Pn({name:"PMREM.Background",side:nn,depthWrite:!1,depthTest:!1}),x=new $t(new Jn,m);let p=!1;const S=t.background;S?S.isColor&&(m.color.copy(S),t.background=null,p=!0):(m.color.copy(Vh),p=!0);for(let y=0;y<6;y++){const M=y%3;M===0?(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x+h[y],r.y,r.z)):M===1?(c.up.set(0,0,l[y]),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y+h[y],r.z)):(c.up.set(0,l[y],0),c.position.set(r.x,r.y,r.z),c.lookAt(r.x,r.y,r.z+h[y]));const I=this._cubeSize;ga(s,M*I,y>2?I:0,I,I),u.setRenderTarget(s),p&&u.render(x,c),u.render(t,c)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=S}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===es||t.mapping===ns;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new $t(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ga(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Pl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=kh[(s-r-1)%kh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new $t(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*ji-1),m=r/g,x=isFinite(r)?1+Math.floor(h*m):ji;x>ji&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${ji}`);const p=[];let S=0;for(let U=0;U<ji;++U){const L=U/m,E=Math.exp(-L*L/2);p.push(E),U===0?S+=E:U<x&&(S+=2*E)}for(let U=0;U<p.length;U++)p[U]=p[U]/S;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;const M=this._sizeLods[s],I=3*M*(s>y-Ps?s-y+Ps:0),C=4*(this._cubeSize-M);ga(e,I,C,3*M,2*M),c.setRenderTarget(e),c.render(u,Pl)}}function lg(i){const t=[],e=[],n=[];let s=i;const r=i-Ps+1+Bh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Ps?c=Bh[a-i+Ps-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,m=3,x=2,p=1,S=new Float32Array(m*g*d),y=new Float32Array(x*g*d),M=new Float32Array(p*g*d);for(let C=0;C<d;C++){const U=C%3*2/3-1,L=C>2?0:-1,E=[U,L,0,U+2/3,L,0,U+2/3,L+1,0,U,L,0,U+2/3,L+1,0,U,L+1,0];S.set(E,m*g*C),y.set(f,x*g*C);const b=[C,C,C,C,C,C];M.set(b,p*g*C)}const I=new ze;I.setAttribute("position",new fn(S,m)),I.setAttribute("uv",new fn(y,x)),I.setAttribute("faceIndex",new fn(M,p)),t.push(I),s>Ps&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hh(i,t,e){const n=new un(i,t,e);return n.texture.mapping=wr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ga(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function cg(i,t,e){const n=new Float32Array(ji),s=new O(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:ji,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Gh(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Wh(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:tn,depthTest:!1,depthWrite:!1})}function Hc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function hg(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===mr||c===Va,h=c===es||c===ns;if(l||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new To(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new To(i)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0;const l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ug(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&vr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function fg(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(u){const f=u.attributes;for(const d in f)t.update(f[d],i.ARRAY_BUFFER)}function l(u){const f=[],d=u.index,g=u.attributes.position;let m=0;if(d!==null){const S=d.array;m=d.version;for(let y=0,M=S.length;y<M;y+=3){const I=S[y+0],C=S[y+1],U=S[y+2];f.push(I,C,C,U,U,I)}}else if(g!==void 0){const S=g.array;m=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){const I=y+0,C=y+1,U=y+2;f.push(I,C,C,U,U,I)}}else return;const x=new(Wu(f)?bc:Tc)(f,1);x.version=m;const p=r.get(u);p&&t.remove(p),r.set(u,x)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function dg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let x=0;for(let p=0;p<g;p++)x+=d[p];e.update(x,n,1)}function u(f,d,g,m){if(g===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],m[p]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,m,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*m[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function pg(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function mg(i,t,e){const n=new WeakMap,s=new Ae;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let E=function(){U.dispose(),n.delete(o),o.removeEventListener("dispose",E)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;d===!0&&(y=1),g===!0&&(y=2),m===!0&&(y=3);let M=o.attributes.position.count*y,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*I*4*u),U=new Ec(C,M,I,u);U.type=Nn,U.needsUpdate=!0;const L=y*4;for(let b=0;b<u;b++){const F=x[b],W=p[b],Y=S[b],it=M*I*4*b;for(let st=0;st<F.count;st++){const ct=st*L;d===!0&&(s.fromBufferAttribute(F,st),C[it+ct+0]=s.x,C[it+ct+1]=s.y,C[it+ct+2]=s.z,C[it+ct+3]=0),g===!0&&(s.fromBufferAttribute(W,st),C[it+ct+4]=s.x,C[it+ct+5]=s.y,C[it+ct+6]=s.z,C[it+ct+7]=0),m===!0&&(s.fromBufferAttribute(Y,st),C[it+ct+8]=s.x,C[it+ct+9]=s.y,C[it+ct+10]=s.z,C[it+ct+11]=Y.itemSize===4?s.w:1)}}f={count:u,texture:U,size:new wt(M,I)},n.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let m=0;m<l.length;m++)d+=l[m];const g=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function gg(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}const Tf=new sn,Xh=new ko(1,1),bf=new Ec,wf=new ju,Af=new Ac,qh=[],Yh=[],jh=new Float32Array(16),Zh=new Float32Array(9),Jh=new Float32Array(4);function ks(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=qh[s];if(r===void 0&&(r=new Float32Array(s),qh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function je(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Zo(i,t){let e=Yh[t];e===void 0&&(e=new Int32Array(t),Yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _g(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2fv(this.addr,t),Ze(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;i.uniform3fv(this.addr,t),Ze(e,t)}}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4fv(this.addr,t),Ze(e,t)}}function Sg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Jh.set(n),i.uniformMatrix2fv(this.addr,!1,Jh),Ze(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;Zh.set(n),i.uniformMatrix3fv(this.addr,!1,Zh),Ze(e,n)}}function Eg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(je(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,n))return;jh.set(n),i.uniformMatrix4fv(this.addr,!1,jh),Ze(e,n)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2iv(this.addr,t),Ze(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3iv(this.addr,t),Ze(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4iv(this.addr,t),Ze(e,t)}}function Rg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Cg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;i.uniform2uiv(this.addr,t),Ze(e,t)}}function Pg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;i.uniform3uiv(this.addr,t),Ze(e,t)}}function Dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;i.uniform4uiv(this.addr,t),Ze(e,t)}}function Ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xh.compareFunction=Sc,r=Xh):r=Tf,e.setTexture2D(t||r,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wf,s)}function Ug(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Af,s)}function Ng(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||bf,s)}function Fg(i){switch(i){case 5126:return xg;case 35664:return _g;case 35665:return vg;case 35666:return Mg;case 35674:return Sg;case 35675:return yg;case 35676:return Eg;case 5124:case 35670:return Tg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Ag;case 5125:return Rg;case 36294:return Cg;case 36295:return Pg;case 36296:return Dg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ig;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ng}}function zg(i,t){i.uniform1fv(this.addr,t)}function Og(i,t){const e=ks(t,this.size,2);i.uniform2fv(this.addr,e)}function Bg(i,t){const e=ks(t,this.size,3);i.uniform3fv(this.addr,e)}function Vg(i,t){const e=ks(t,this.size,4);i.uniform4fv(this.addr,e)}function kg(i,t){const e=ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hg(i,t){const e=ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Gg(i,t){const e=ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Wg(i,t){i.uniform1iv(this.addr,t)}function Xg(i,t){i.uniform2iv(this.addr,t)}function qg(i,t){i.uniform3iv(this.addr,t)}function Yg(i,t){i.uniform4iv(this.addr,t)}function jg(i,t){i.uniform1uiv(this.addr,t)}function Zg(i,t){i.uniform2uiv(this.addr,t)}function Jg(i,t){i.uniform3uiv(this.addr,t)}function $g(i,t){i.uniform4uiv(this.addr,t)}function Kg(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Tf,r[a])}function Qg(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wf,r[a])}function tx(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Af,r[a])}function ex(i,t,e){const n=this.cache,s=t.length,r=Zo(e,s);je(n,r)||(i.uniform1iv(this.addr,r),Ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||bf,r[a])}function nx(i){switch(i){case 5126:return zg;case 35664:return Og;case 35665:return Bg;case 35666:return Vg;case 35674:return kg;case 35675:return Hg;case 35676:return Gg;case 5124:case 35670:return Wg;case 35667:case 35671:return Xg;case 35668:case 35672:return qg;case 35669:case 35673:return Yg;case 5125:return jg;case 36294:return Zg;case 36295:return Jg;case 36296:return $g;case 35678:case 36198:case 36298:case 36306:case 35682:return Kg;case 35679:case 36299:case 36307:return Qg;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return ex}}class ix{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fg(e.type)}}class sx{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=nx(e.type)}}class rx{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Nl=/(\w+)(\])?(\[|\.)?/g;function $h(i,t){i.seq.push(t),i.map[t.id]=t}function ax(i,t,e){const n=i.name,s=n.length;for(Nl.lastIndex=0;;){const r=Nl.exec(n),a=Nl.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){$h(e,l===void 0?new ix(o,i,t):new sx(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new rx(o),$h(e,u)),e=u}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ax(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Kh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const ox=37297;let lx=0;function cx(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Qh=new le;function hx(i){xe._getMatrix(Qh,xe.workingColorSpace,i);const t=`mat3( ${Qh.elements.map(e=>e.toFixed(4))} )`;switch(xe.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+cx(i.getShaderSource(t),o)}else return r}function ux(i,t){const e=hx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fx(i,t){let e;switch(t){case oc:e="Linear";break;case lc:e="Reinhard";break;case cc:e="Cineon";break;case Ro:e="ACESFilmic";break;case uc:e="AgX";break;case fc:e="Neutral";break;case hc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const xa=new O;function dx(){xe.getLuminanceCoefficients(xa);const i=xa.x.toFixed(4),t=xa.y.toFixed(4),e=xa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function px(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ar).join(`
`)}function mx(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gx(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ar(i){return i!==""}function eu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function nu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function tc(i){return i.replace(xx,vx)}const _x=new Map;function vx(i,t){let e=ue[t];if(e===void 0){const n=_x.get(t);if(n!==void 0)e=ue[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return tc(e)}const Mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iu(i){return i.replace(Mx,Sx)}function Sx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function su(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ex(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case es:case ns:t="ENVMAP_TYPE_CUBE";break;case wr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tx(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ns:t="ENVMAP_MODE_REFRACTION";break}return t}function bx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ao:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Iu:t="ENVMAP_BLENDING_ADD";break}return t}function wx(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Ax(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=yx(e),l=Ex(e),h=Tx(e),u=bx(e),f=wx(e),d=px(e),g=mx(r),m=s.createProgram();let x,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ar).join(`
`),p.length>0&&(p+=`
`)):(x=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ar).join(`
`),p=[su(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?ue.tonemapping_pars_fragment:"",e.toneMapping!==xi?fx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,ux("linearToOutputTexel",e.outputColorSpace),dx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ar).join(`
`)),a=tc(a),a=eu(a,e),a=nu(a,e),o=tc(o),o=eu(o,e),o=nu(o,e),a=iu(a),o=iu(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+x+a,M=S+p+o,I=Kh(s,s.VERTEX_SHADER,y),C=Kh(s,s.FRAGMENT_SHADER,M);s.attachShader(m,I),s.attachShader(m,C),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(F){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(m)||"",Y=s.getShaderInfoLog(I)||"",it=s.getShaderInfoLog(C)||"",st=W.trim(),ct=Y.trim(),St=it.trim();let et=!0,ft=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(et=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,I,C);else{const yt=tu(s,I,"vertex"),At=tu(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+st+`
`+yt+`
`+At)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(ct===""||St==="")&&(ft=!1);ft&&(F.diagnostics={runnable:et,programLog:st,vertexShader:{log:ct,prefix:x},fragmentShader:{log:St,prefix:p}})}s.deleteShader(I),s.deleteShader(C),L=new Aa(s,m),E=gx(s,m)}let L;this.getUniforms=function(){return L===void 0&&U(this),L};let E;this.getAttributes=function(){return E===void 0&&U(this),E};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(m,ox)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=C,this}let Rx=0;class Cx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Px(t),e.set(t,n)),n}}class Px{constructor(t){this.id=Rx++,this.code=t,this.usedTimes=0}}function Dx(i,t,e,n,s,r,a){const o=new zo,c=new Cx,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(E){return l.add(E),E===0?"uv":`uv${E}`}function x(E,b,F,W,Y){const it=W.fog,st=Y.geometry,ct=E.isMeshStandardMaterial?W.environment:null,St=(E.isMeshStandardMaterial?e:t).get(E.envMap||ct),et=St&&St.mapping===wr?St.image.height:null,ft=g[E.type];E.precision!==null&&(d=s.getMaxPrecision(E.precision),d!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",d,"instead."));const yt=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,At=yt!==void 0?yt.length:0;let dt=0;st.morphAttributes.position!==void 0&&(dt=1),st.morphAttributes.normal!==void 0&&(dt=2),st.morphAttributes.color!==void 0&&(dt=3);let Mt,zt,Lt,rt;if(ft){const ae=Gn[ft];Mt=ae.vertexShader,zt=ae.fragmentShader}else Mt=E.vertexShader,zt=E.fragmentShader,c.update(E),Lt=c.getVertexShaderID(E),rt=c.getFragmentShaderID(E);const lt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),pt=Y.isInstancedMesh===!0,Pt=Y.isBatchedMesh===!0,kt=!!E.map,re=!!E.matcap,B=!!St,gt=!!E.aoMap,ht=!!E.lightMap,ut=!!E.bumpMap,mt=!!E.normalMap,xt=!!E.displacementMap,bt=!!E.emissiveMap,Ct=!!E.metalnessMap,Kt=!!E.roughnessMap,Zt=E.anisotropy>0,P=E.clearcoat>0,T=E.dispersion>0,$=E.iridescence>0,D=E.sheen>0,Q=E.transmission>0,G=Zt&&!!E.anisotropyMap,_t=P&&!!E.clearcoatMap,A=P&&!!E.clearcoatNormalMap,V=P&&!!E.clearcoatRoughnessMap,k=$&&!!E.iridescenceMap,R=$&&!!E.iridescenceThicknessMap,z=D&&!!E.sheenColorMap,ot=D&&!!E.sheenRoughnessMap,J=!!E.specularMap,nt=!!E.specularColorMap,_=!!E.specularIntensityMap,v=Q&&!!E.transmissionMap,N=Q&&!!E.thicknessMap,H=!!E.gradientMap,tt=!!E.alphaMap,q=E.alphaTest>0,j=!!E.alphaHash,Et=!!E.extensions;let Ot=xi;E.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Ot=i.toneMapping);const ne={shaderID:ft,shaderType:E.type,shaderName:E.name,vertexShader:Mt,fragmentShader:zt,defines:E.defines,customVertexShaderID:Lt,customFragmentShaderID:rt,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:d,batching:Pt,batchingColor:Pt&&Y._colorsTexture!==null,instancing:pt,instancingColor:pt&&Y.instanceColor!==null,instancingMorph:pt&&Y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Li,alphaToCoverage:!!E.alphaToCoverage,map:kt,matcap:re,envMap:B,envMapMode:B&&St.mapping,envMapCubeUVHeight:et,aoMap:gt,lightMap:ht,bumpMap:ut,normalMap:mt,displacementMap:f&&xt,emissiveMap:bt,normalMapObjectSpace:mt&&E.normalMapType===Fu,normalMapTangentSpace:mt&&E.normalMapType===Ar,metalnessMap:Ct,roughnessMap:Kt,anisotropy:Zt,anisotropyMap:G,clearcoat:P,clearcoatMap:_t,clearcoatNormalMap:A,clearcoatRoughnessMap:V,dispersion:T,iridescence:$,iridescenceMap:k,iridescenceThicknessMap:R,sheen:D,sheenColorMap:z,sheenRoughnessMap:ot,specularMap:J,specularColorMap:nt,specularIntensityMap:_,transmission:Q,transmissionMap:v,thicknessMap:N,gradientMap:H,opaque:E.transparent===!1&&E.blending===Ki&&E.alphaToCoverage===!1,alphaMap:tt,alphaTest:q,alphaHash:j,combine:E.combine,mapUv:kt&&m(E.map.channel),aoMapUv:gt&&m(E.aoMap.channel),lightMapUv:ht&&m(E.lightMap.channel),bumpMapUv:ut&&m(E.bumpMap.channel),normalMapUv:mt&&m(E.normalMap.channel),displacementMapUv:xt&&m(E.displacementMap.channel),emissiveMapUv:bt&&m(E.emissiveMap.channel),metalnessMapUv:Ct&&m(E.metalnessMap.channel),roughnessMapUv:Kt&&m(E.roughnessMap.channel),anisotropyMapUv:G&&m(E.anisotropyMap.channel),clearcoatMapUv:_t&&m(E.clearcoatMap.channel),clearcoatNormalMapUv:A&&m(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(E.clearcoatRoughnessMap.channel),iridescenceMapUv:k&&m(E.iridescenceMap.channel),iridescenceThicknessMapUv:R&&m(E.iridescenceThicknessMap.channel),sheenColorMapUv:z&&m(E.sheenColorMap.channel),sheenRoughnessMapUv:ot&&m(E.sheenRoughnessMap.channel),specularMapUv:J&&m(E.specularMap.channel),specularColorMapUv:nt&&m(E.specularColorMap.channel),specularIntensityMapUv:_&&m(E.specularIntensityMap.channel),transmissionMapUv:v&&m(E.transmissionMap.channel),thicknessMapUv:N&&m(E.thicknessMap.channel),alphaMapUv:tt&&m(E.alphaMap.channel),vertexTangents:!!st.attributes.tangent&&(mt||Zt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!st.attributes.uv&&(kt||tt),fog:!!it,useFog:E.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Rt,skinning:Y.isSkinnedMesh===!0,morphTargets:st.morphAttributes.position!==void 0,morphNormals:st.morphAttributes.normal!==void 0,morphColors:st.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:kt&&E.map.isVideoTexture===!0&&xe.getTransfer(E.map.colorSpace)===Ee,decodeVideoTextureEmissive:bt&&E.emissiveMap.isVideoTexture===!0&&xe.getTransfer(E.emissiveMap.colorSpace)===Ee,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Be,flipSided:E.side===nn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Et&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&E.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ne.vertexUv1s=l.has(1),ne.vertexUv2s=l.has(2),ne.vertexUv3s=l.has(3),l.clear(),ne}function p(E){const b=[];if(E.shaderID?b.push(E.shaderID):(b.push(E.customVertexShaderID),b.push(E.customFragmentShaderID)),E.defines!==void 0)for(const F in E.defines)b.push(F),b.push(E.defines[F]);return E.isRawShaderMaterial===!1&&(S(b,E),y(b,E),b.push(i.outputColorSpace)),b.push(E.customProgramCacheKey),b.join()}function S(E,b){E.push(b.precision),E.push(b.outputColorSpace),E.push(b.envMapMode),E.push(b.envMapCubeUVHeight),E.push(b.mapUv),E.push(b.alphaMapUv),E.push(b.lightMapUv),E.push(b.aoMapUv),E.push(b.bumpMapUv),E.push(b.normalMapUv),E.push(b.displacementMapUv),E.push(b.emissiveMapUv),E.push(b.metalnessMapUv),E.push(b.roughnessMapUv),E.push(b.anisotropyMapUv),E.push(b.clearcoatMapUv),E.push(b.clearcoatNormalMapUv),E.push(b.clearcoatRoughnessMapUv),E.push(b.iridescenceMapUv),E.push(b.iridescenceThicknessMapUv),E.push(b.sheenColorMapUv),E.push(b.sheenRoughnessMapUv),E.push(b.specularMapUv),E.push(b.specularColorMapUv),E.push(b.specularIntensityMapUv),E.push(b.transmissionMapUv),E.push(b.thicknessMapUv),E.push(b.combine),E.push(b.fogExp2),E.push(b.sizeAttenuation),E.push(b.morphTargetsCount),E.push(b.morphAttributeCount),E.push(b.numDirLights),E.push(b.numPointLights),E.push(b.numSpotLights),E.push(b.numSpotLightMaps),E.push(b.numHemiLights),E.push(b.numRectAreaLights),E.push(b.numDirLightShadows),E.push(b.numPointLightShadows),E.push(b.numSpotLightShadows),E.push(b.numSpotLightShadowsWithMaps),E.push(b.numLightProbes),E.push(b.shadowMapType),E.push(b.toneMapping),E.push(b.numClippingPlanes),E.push(b.numClipIntersection),E.push(b.depthPacking)}function y(E,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),E.push(o.mask)}function M(E){const b=g[E.type];let F;if(b){const W=Gn[b];F=Un.clone(W.uniforms)}else F=E.uniforms;return F}function I(E,b){let F;for(let W=0,Y=h.length;W<Y;W++){const it=h[W];if(it.cacheKey===b){F=it,++F.usedTimes;break}}return F===void 0&&(F=new Ax(i,b,E,r),h.push(F)),F}function C(E){if(--E.usedTimes===0){const b=h.indexOf(E);h[b]=h[h.length-1],h.pop(),E.destroy()}}function U(E){c.remove(E)}function L(){c.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:C,releaseShaderCache:U,programs:h,dispose:L}}function Ix(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Lx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function au(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,m,x){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:m,group:x},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=m,p.group=x),t++,p}function o(u,f,d,g,m,x){const p=a(u,f,d,g,m,x);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(u,f,d,g,m,x){const p=a(u,f,d,g,m,x);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,f){e.length>1&&e.sort(u||Lx),n.length>1&&n.sort(f||ru),s.length>1&&s.sort(f||ru)}function h(){for(let u=t,f=i.length;u<f;u++){const d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function Ux(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new au,i.set(n,[a])):s>=r.length?(a=new au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Nx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new jt};break;case"SpotLight":e={position:new O,direction:new O,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Fx(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new wt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zx=0;function Ox(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bx(i){const t=new Nx,e=Fx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);const s=new O,r=new ge,a=new ge;function o(l){let h=0,u=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let d=0,g=0,m=0,x=0,p=0,S=0,y=0,M=0,I=0,C=0,U=0;l.sort(Ox);for(let E=0,b=l.length;E<b;E++){const F=l[E],W=F.color,Y=F.intensity,it=F.distance,st=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)h+=W.r*Y,u+=W.g*Y,f+=W.b*Y;else if(F.isLightProbe){for(let ct=0;ct<9;ct++)n.probe[ct].addScaledVector(F.sh.coefficients[ct],Y);U++}else if(F.isDirectionalLight){const ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const St=F.shadow,et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,n.directionalShadow[d]=et,n.directionalShadowMap[d]=st,n.directionalShadowMatrix[d]=F.shadow.matrix,S++}n.directional[d]=ct,d++}else if(F.isSpotLight){const ct=t.get(F);ct.position.setFromMatrixPosition(F.matrixWorld),ct.color.copy(W).multiplyScalar(Y),ct.distance=it,ct.coneCos=Math.cos(F.angle),ct.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),ct.decay=F.decay,n.spot[m]=ct;const St=F.shadow;if(F.map&&(n.spotLightMap[I]=F.map,I++,St.updateMatrices(F),F.castShadow&&C++),n.spotLightMatrix[m]=St.matrix,F.castShadow){const et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,n.spotShadow[m]=et,n.spotShadowMap[m]=st,M++}m++}else if(F.isRectAreaLight){const ct=t.get(F);ct.color.copy(W).multiplyScalar(Y),ct.halfWidth.set(F.width*.5,0,0),ct.halfHeight.set(0,F.height*.5,0),n.rectArea[x]=ct,x++}else if(F.isPointLight){const ct=t.get(F);if(ct.color.copy(F.color).multiplyScalar(F.intensity),ct.distance=F.distance,ct.decay=F.decay,F.castShadow){const St=F.shadow,et=e.get(F);et.shadowIntensity=St.intensity,et.shadowBias=St.bias,et.shadowNormalBias=St.normalBias,et.shadowRadius=St.radius,et.shadowMapSize=St.mapSize,et.shadowCameraNear=St.camera.near,et.shadowCameraFar=St.camera.far,n.pointShadow[g]=et,n.pointShadowMap[g]=st,n.pointShadowMatrix[g]=F.shadow.matrix,y++}n.point[g]=ct,g++}else if(F.isHemisphereLight){const ct=t.get(F);ct.skyColor.copy(F.color).multiplyScalar(Y),ct.groundColor.copy(F.groundColor).multiplyScalar(Y),n.hemi[p]=ct,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==d||L.pointLength!==g||L.spotLength!==m||L.rectAreaLength!==x||L.hemiLength!==p||L.numDirectionalShadows!==S||L.numPointShadows!==y||L.numSpotShadows!==M||L.numSpotMaps!==I||L.numLightProbes!==U)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=x,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+I-C,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=U,L.directionalLength=d,L.pointLength=g,L.spotLength=m,L.rectAreaLength=x,L.hemiLength=p,L.numDirectionalShadows=S,L.numPointShadows=y,L.numSpotShadows=M,L.numSpotMaps=I,L.numLightProbes=U,n.version=zx++)}function c(l,h){let u=0,f=0,d=0,g=0,m=0;const x=h.matrixWorldInverse;for(let p=0,S=l.length;p<S;p++){const y=l[p];if(y.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),u++}else if(y.isSpotLight){const M=n.spot[d];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(x),d++}else if(y.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),a.identity(),r.copy(y.matrixWorld),r.premultiply(x),a.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(x),f++}else if(y.isHemisphereLight){const M=n.hemi[m];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(x),m++}}}return{setup:o,setupView:c,state:n}}function ou(i){const t=new Bx(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Vx(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new ou(i),t.set(s,[o])):r>=a.length?(o=new ou(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}const kx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Gx(i,t,e){let n=new Bo;const s=new wt,r=new wt,a=new Ae,o=new _f({depthPacking:Nu}),c=new vf,l={},h=e.maxTextureSize,u={[ni]:nn,[nn]:ni,[Be]:Be},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new wt},radius:{value:4}},vertexShader:kx,fragmentShader:Hx}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new $t(g,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sc;let p=this.type;this.render=function(C,U,L){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||C.length===0)return;const E=i.getRenderTarget(),b=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),W=i.state;W.setBlending(tn),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const Y=p!==Qn&&this.type===Qn,it=p===Qn&&this.type!==Qn;for(let st=0,ct=C.length;st<ct;st++){const St=C[st],et=St.shadow;if(et===void 0){console.warn("THREE.WebGLShadowMap:",St,"has no shadow.");continue}if(et.autoUpdate===!1&&et.needsUpdate===!1)continue;s.copy(et.mapSize);const ft=et.getFrameExtents();if(s.multiply(ft),r.copy(et.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ft.x),s.x=r.x*ft.x,et.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ft.y),s.y=r.y*ft.y,et.mapSize.y=r.y)),et.map===null||Y===!0||it===!0){const At=this.type!==Qn?{minFilter:ln,magFilter:ln}:{};et.map!==null&&et.map.dispose(),et.map=new un(s.x,s.y,At),et.map.texture.name=St.name+".shadowMap",et.camera.updateProjectionMatrix()}i.setRenderTarget(et.map),i.clear();const yt=et.getViewportCount();for(let At=0;At<yt;At++){const dt=et.getViewport(At);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),W.viewport(a),et.updateMatrices(St,At),n=et.getFrustum(),M(U,L,et.camera,St,this.type)}et.isPointLightShadow!==!0&&this.type===Qn&&S(et,L),et.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(E,b,F)};function S(C,U){const L=t.update(m);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new un(s.x,s.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(U,null,L,f,m,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(U,null,L,d,m,null)}function y(C,U,L,E){let b=null;const F=L.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(F!==void 0)b=F;else if(b=L.isPointLight===!0?c:o,i.localClippingEnabled&&U.clipShadows===!0&&Array.isArray(U.clippingPlanes)&&U.clippingPlanes.length!==0||U.displacementMap&&U.displacementScale!==0||U.alphaMap&&U.alphaTest>0||U.map&&U.alphaTest>0||U.alphaToCoverage===!0){const W=b.uuid,Y=U.uuid;let it=l[W];it===void 0&&(it={},l[W]=it);let st=it[Y];st===void 0&&(st=b.clone(),it[Y]=st,U.addEventListener("dispose",I)),b=st}if(b.visible=U.visible,b.wireframe=U.wireframe,E===Qn?b.side=U.shadowSide!==null?U.shadowSide:U.side:b.side=U.shadowSide!==null?U.shadowSide:u[U.side],b.alphaMap=U.alphaMap,b.alphaTest=U.alphaToCoverage===!0?.5:U.alphaTest,b.map=U.map,b.clipShadows=U.clipShadows,b.clippingPlanes=U.clippingPlanes,b.clipIntersection=U.clipIntersection,b.displacementMap=U.displacementMap,b.displacementScale=U.displacementScale,b.displacementBias=U.displacementBias,b.wireframeLinewidth=U.wireframeLinewidth,b.linewidth=U.linewidth,L.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const W=i.properties.get(b);W.light=L}return b}function M(C,U,L,E,b){if(C.visible===!1)return;if(C.layers.test(U.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===Qn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,C.matrixWorld);const Y=t.update(C),it=C.material;if(Array.isArray(it)){const st=Y.groups;for(let ct=0,St=st.length;ct<St;ct++){const et=st[ct],ft=it[et.materialIndex];if(ft&&ft.visible){const yt=y(C,ft,E,b);C.onBeforeShadow(i,C,U,L,Y,yt,et),i.renderBufferDirect(L,null,Y,yt,C,et),C.onAfterShadow(i,C,U,L,Y,yt,et)}}}else if(it.visible){const st=y(C,it,E,b);C.onBeforeShadow(i,C,U,L,Y,st,null),i.renderBufferDirect(L,null,Y,st,C,null),C.onAfterShadow(i,C,U,L,Y,st,null)}}const W=C.children;for(let Y=0,it=W.length;Y<it;Y++)M(W[Y],U,L,E,b)}function I(C){C.target.removeEventListener("dispose",I);for(const L in l){const E=l[L],b=C.target.uuid;b in E&&(E[b].dispose(),delete E[b])}}}const Wx={[La]:Ua,[Na]:Oa,[Fa]:Ba,[ts]:za,[Ua]:La,[Oa]:Na,[Ba]:Fa,[za]:ts};function Xx(i,t){function e(){let v=!1;const N=new Ae;let H=null;const tt=new Ae(0,0,0,0);return{setMask:function(q){H!==q&&!v&&(i.colorMask(q,q,q,q),H=q)},setLocked:function(q){v=q},setClear:function(q,j,Et,Ot,ne){ne===!0&&(q*=Ot,j*=Ot,Et*=Ot),N.set(q,j,Et,Ot),tt.equals(N)===!1&&(i.clearColor(q,j,Et,Ot),tt.copy(N))},reset:function(){v=!1,H=null,tt.set(-1,0,0,0)}}}function n(){let v=!1,N=!1,H=null,tt=null,q=null;return{setReversed:function(j){if(N!==j){const Et=t.get("EXT_clip_control");j?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT),N=j;const Ot=q;q=null,this.setClear(Ot)}},getReversed:function(){return N},setTest:function(j){j?lt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(j){H!==j&&!v&&(i.depthMask(j),H=j)},setFunc:function(j){if(N&&(j=Wx[j]),tt!==j){switch(j){case La:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case ts:i.depthFunc(i.LEQUAL);break;case Fa:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Oa:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=j}},setLocked:function(j){v=j},setClear:function(j){q!==j&&(N&&(j=1-j),i.clearDepth(j),q=j)},reset:function(){v=!1,H=null,tt=null,q=null,N=!1}}}function s(){let v=!1,N=null,H=null,tt=null,q=null,j=null,Et=null,Ot=null,ne=null;return{setTest:function(ae){v||(ae?lt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(ae){N!==ae&&!v&&(i.stencilMask(ae),N=ae)},setFunc:function(ae,Pe,Te){(H!==ae||tt!==Pe||q!==Te)&&(i.stencilFunc(ae,Pe,Te),H=ae,tt=Pe,q=Te)},setOp:function(ae,Pe,Te){(j!==ae||Et!==Pe||Ot!==Te)&&(i.stencilOp(ae,Pe,Te),j=ae,Et=Pe,Ot=Te)},setLocked:function(ae){v=ae},setClear:function(ae){ne!==ae&&(i.clearStencil(ae),ne=ae)},reset:function(){v=!1,N=null,H=null,tt=null,q=null,j=null,Et=null,Ot=null,ne=null}}}const r=new e,a=new n,o=new s,c=new WeakMap,l=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,m=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,U=new jt(0,0,0),L=0,E=!1,b=null,F=null,W=null,Y=null,it=null;const st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ct=!1,St=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(St=parseFloat(/^WebGL (\d)/.exec(et)[1]),ct=St>=1):et.indexOf("OpenGL ES")!==-1&&(St=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),ct=St>=2);let ft=null,yt={};const At=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),Mt=new Ae().fromArray(At),zt=new Ae().fromArray(dt);function Lt(v,N,H,tt){const q=new Uint8Array(4),j=i.createTexture();i.bindTexture(v,j),i.texParameteri(v,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(v,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<H;Et++)v===i.TEXTURE_3D||v===i.TEXTURE_2D_ARRAY?i.texImage3D(N,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,q):i.texImage2D(N+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,q);return j}const rt={};rt[i.TEXTURE_2D]=Lt(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=Lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=Lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=Lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(ts),ut(!1),mt(Wl),lt(i.CULL_FACE),gt(tn);function lt(v){h[v]!==!0&&(i.enable(v),h[v]=!0)}function Rt(v){h[v]!==!1&&(i.disable(v),h[v]=!1)}function pt(v,N){return u[v]!==N?(i.bindFramebuffer(v,N),u[v]=N,v===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=N),v===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=N),!0):!1}function Pt(v,N){let H=d,tt=!1;if(v){H=f.get(N),H===void 0&&(H=[],f.set(N,H));const q=v.textures;if(H.length!==q.length||H[0]!==i.COLOR_ATTACHMENT0){for(let j=0,Et=q.length;j<Et;j++)H[j]=i.COLOR_ATTACHMENT0+j;H.length=q.length,tt=!0}}else H[0]!==i.BACK&&(H[0]=i.BACK,tt=!0);tt&&i.drawBuffers(H)}function kt(v){return g!==v?(i.useProgram(v),g=v,!0):!1}const re={[Ln]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};re[vu]=i.MIN,re[Mu]=i.MAX;const B={[Cs]:i.ZERO,[Su]:i.ONE,[yu]:i.SRC_COLOR,[Ca]:i.SRC_ALPHA,[wu]:i.SRC_ALPHA_SATURATE,[Ia]:i.DST_COLOR,[Da]:i.DST_ALPHA,[Eu]:i.ONE_MINUS_SRC_COLOR,[Pa]:i.ONE_MINUS_SRC_ALPHA,[bu]:i.ONE_MINUS_DST_COLOR,[Tu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Pu]:i.ONE_MINUS_CONSTANT_ALPHA};function gt(v,N,H,tt,q,j,Et,Ot,ne,ae){if(v===tn){m===!0&&(Rt(i.BLEND),m=!1);return}if(m===!1&&(lt(i.BLEND),m=!0),v!==ac){if(v!==x||ae!==E){if((p!==Ln||M!==Ln)&&(i.blendEquation(i.FUNC_ADD),p=Ln,M=Ln),ae)switch(v){case Ki:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFunc(i.ONE,i.ONE);break;case Xl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}else switch(v){case Ki:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",v);break}S=null,y=null,I=null,C=null,U.set(0,0,0),L=0,x=v,E=ae}return}q=q||N,j=j||H,Et=Et||tt,(N!==p||q!==M)&&(i.blendEquationSeparate(re[N],re[q]),p=N,M=q),(H!==S||tt!==y||j!==I||Et!==C)&&(i.blendFuncSeparate(B[H],B[tt],B[j],B[Et]),S=H,y=tt,I=j,C=Et),(Ot.equals(U)===!1||ne!==L)&&(i.blendColor(Ot.r,Ot.g,Ot.b,ne),U.copy(Ot),L=ne),x=v,E=!1}function ht(v,N){v.side===Be?Rt(i.CULL_FACE):lt(i.CULL_FACE);let H=v.side===nn;N&&(H=!H),ut(H),v.blending===Ki&&v.transparent===!1?gt(tn):gt(v.blending,v.blendEquation,v.blendSrc,v.blendDst,v.blendEquationAlpha,v.blendSrcAlpha,v.blendDstAlpha,v.blendColor,v.blendAlpha,v.premultipliedAlpha),a.setFunc(v.depthFunc),a.setTest(v.depthTest),a.setMask(v.depthWrite),r.setMask(v.colorWrite);const tt=v.stencilWrite;o.setTest(tt),tt&&(o.setMask(v.stencilWriteMask),o.setFunc(v.stencilFunc,v.stencilRef,v.stencilFuncMask),o.setOp(v.stencilFail,v.stencilZFail,v.stencilZPass)),bt(v.polygonOffset,v.polygonOffsetFactor,v.polygonOffsetUnits),v.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ut(v){b!==v&&(v?i.frontFace(i.CW):i.frontFace(i.CCW),b=v)}function mt(v){v!==mu?(lt(i.CULL_FACE),v!==F&&(v===Wl?i.cullFace(i.BACK):v===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),F=v}function xt(v){v!==W&&(ct&&i.lineWidth(v),W=v)}function bt(v,N,H){v?(lt(i.POLYGON_OFFSET_FILL),(Y!==N||it!==H)&&(i.polygonOffset(N,H),Y=N,it=H)):Rt(i.POLYGON_OFFSET_FILL)}function Ct(v){v?lt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function Kt(v){v===void 0&&(v=i.TEXTURE0+st-1),ft!==v&&(i.activeTexture(v),ft=v)}function Zt(v,N,H){H===void 0&&(ft===null?H=i.TEXTURE0+st-1:H=ft);let tt=yt[H];tt===void 0&&(tt={type:void 0,texture:void 0},yt[H]=tt),(tt.type!==v||tt.texture!==N)&&(ft!==H&&(i.activeTexture(H),ft=H),i.bindTexture(v,N||rt[v]),tt.type=v,tt.texture=N)}function P(){const v=yt[ft];v!==void 0&&v.type!==void 0&&(i.bindTexture(v.type,null),v.type=void 0,v.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function $(){try{i.compressedTexImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function D(){try{i.texSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function Q(){try{i.texSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function G(){try{i.compressedTexSubImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function _t(){try{i.compressedTexSubImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function A(){try{i.texStorage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function V(){try{i.texStorage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function k(){try{i.texImage2D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function R(){try{i.texImage3D(...arguments)}catch(v){console.error("THREE.WebGLState:",v)}}function z(v){Mt.equals(v)===!1&&(i.scissor(v.x,v.y,v.z,v.w),Mt.copy(v))}function ot(v){zt.equals(v)===!1&&(i.viewport(v.x,v.y,v.z,v.w),zt.copy(v))}function J(v,N){let H=l.get(N);H===void 0&&(H=new WeakMap,l.set(N,H));let tt=H.get(v);tt===void 0&&(tt=i.getUniformBlockIndex(N,v.name),H.set(v,tt))}function nt(v,N){const tt=l.get(N).get(v);c.get(N)!==tt&&(i.uniformBlockBinding(N,tt,v.__bindingPointIndex),c.set(N,tt))}function _(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ft=null,yt={},u={},f=new WeakMap,d=[],g=null,m=!1,x=null,p=null,S=null,y=null,M=null,I=null,C=null,U=new jt(0,0,0),L=0,E=!1,b=null,F=null,W=null,Y=null,it=null,Mt.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Rt,bindFramebuffer:pt,drawBuffers:Pt,useProgram:kt,setBlending:gt,setMaterial:ht,setFlipSided:ut,setCullFace:mt,setLineWidth:xt,setPolygonOffset:bt,setScissorTest:Ct,activeTexture:Kt,bindTexture:Zt,unbindTexture:P,compressedTexImage2D:T,compressedTexImage3D:$,texImage2D:k,texImage3D:R,updateUBOMapping:J,uniformBlockBinding:nt,texStorage2D:A,texStorage3D:V,texSubImage2D:D,texSubImage3D:Q,compressedTexSubImage2D:G,compressedTexSubImage3D:_t,scissor:z,viewport:ot,reset:_}}function qx(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new wt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return d?new OffscreenCanvas(P,T):vo("canvas")}function m(P,T,$){let D=1;const Q=Zt(P);if((Q.width>$||Q.height>$)&&(D=$/Math.max(Q.width,Q.height)),D<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const G=Math.floor(D*Q.width),_t=Math.floor(D*Q.height);u===void 0&&(u=g(G,_t));const A=T?g(G,_t):u;return A.width=G,A.height=_t,A.getContext("2d").drawImage(P,0,0,G,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+G+"x"+_t+")."),A}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function x(P){return P.generateMipmaps}function p(P){i.generateMipmap(P)}function S(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,T,$,D,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let G=T;if(T===i.RED&&($===i.FLOAT&&(G=i.R32F),$===i.HALF_FLOAT&&(G=i.R16F),$===i.UNSIGNED_BYTE&&(G=i.R8)),T===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.R8UI),$===i.UNSIGNED_SHORT&&(G=i.R16UI),$===i.UNSIGNED_INT&&(G=i.R32UI),$===i.BYTE&&(G=i.R8I),$===i.SHORT&&(G=i.R16I),$===i.INT&&(G=i.R32I)),T===i.RG&&($===i.FLOAT&&(G=i.RG32F),$===i.HALF_FLOAT&&(G=i.RG16F),$===i.UNSIGNED_BYTE&&(G=i.RG8)),T===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RG8UI),$===i.UNSIGNED_SHORT&&(G=i.RG16UI),$===i.UNSIGNED_INT&&(G=i.RG32UI),$===i.BYTE&&(G=i.RG8I),$===i.SHORT&&(G=i.RG16I),$===i.INT&&(G=i.RG32I)),T===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RGB8UI),$===i.UNSIGNED_SHORT&&(G=i.RGB16UI),$===i.UNSIGNED_INT&&(G=i.RGB32UI),$===i.BYTE&&(G=i.RGB8I),$===i.SHORT&&(G=i.RGB16I),$===i.INT&&(G=i.RGB32I)),T===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),$===i.UNSIGNED_INT&&(G=i.RGBA32UI),$===i.BYTE&&(G=i.RGBA8I),$===i.SHORT&&(G=i.RGBA16I),$===i.INT&&(G=i.RGBA32I)),T===i.RGB&&($===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),T===i.RGBA){const _t=Q?gr:xe.getTransfer(D);$===i.FLOAT&&(G=i.RGBA32F),$===i.HALF_FLOAT&&(G=i.RGBA16F),$===i.UNSIGNED_BYTE&&(G=_t===Ee?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&t.get("EXT_color_buffer_float"),G}function M(P,T){let $;return P?T===null||T===Ii||T===is?$=i.DEPTH24_STENCIL8:T===Nn?$=i.DEPTH32F_STENCIL8:T===Us&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ii||T===is?$=i.DEPTH_COMPONENT24:T===Nn?$=i.DEPTH_COMPONENT32F:T===Us&&($=i.DEPTH_COMPONENT16),$}function I(P,T){return x(P)===!0||P.isFramebufferTexture&&P.minFilter!==ln&&P.minFilter!==Rn?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){const T=P.target;T.removeEventListener("dispose",C),L(T),T.isVideoTexture&&h.delete(T)}function U(P){const T=P.target;T.removeEventListener("dispose",U),b(T)}function L(P){const T=n.get(P);if(T.__webglInit===void 0)return;const $=P.source,D=f.get($);if(D){const Q=D[T.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(P),Object.keys(D).length===0&&f.delete($)}n.remove(P)}function E(P){const T=n.get(P);i.deleteTexture(T.__webglTexture);const $=P.source,D=f.get($);delete D[T.__cacheKey],a.memory.textures--}function b(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let D=0;D<6;D++){if(Array.isArray(T.__webglFramebuffer[D]))for(let Q=0;Q<T.__webglFramebuffer[D].length;Q++)i.deleteFramebuffer(T.__webglFramebuffer[D][Q]);else i.deleteFramebuffer(T.__webglFramebuffer[D]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[D])}else{if(Array.isArray(T.__webglFramebuffer))for(let D=0;D<T.__webglFramebuffer.length;D++)i.deleteFramebuffer(T.__webglFramebuffer[D]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let D=0;D<T.__webglColorRenderbuffer.length;D++)T.__webglColorRenderbuffer[D]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[D]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const $=P.textures;for(let D=0,Q=$.length;D<Q;D++){const G=n.get($[D]);G.__webglTexture&&(i.deleteTexture(G.__webglTexture),a.memory.textures--),n.remove($[D])}n.remove(P)}let F=0;function W(){F=0}function Y(){const P=F;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),F+=1,P}function it(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function st(P,T){const $=n.get(P);if(P.isVideoTexture&&Ct(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&$.__version!==P.version){const D=P.image;if(D===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(D.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{rt($,P,T);return}}else P.isExternalTexture&&($.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+T)}function ct(P,T){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){rt($,P,T);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+T)}function St(P,T){const $=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&$.__version!==P.version){rt($,P,T);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+T)}function et(P,T){const $=n.get(P);if(P.version>0&&$.__version!==P.version){lt($,P,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+T)}const ft={[Sn]:i.REPEAT,[Di]:i.CLAMP_TO_EDGE,[ka]:i.MIRRORED_REPEAT},yt={[ln]:i.NEAREST,[Lu]:i.NEAREST_MIPMAP_NEAREST,[sr]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[ba]:i.LINEAR_MIPMAP_NEAREST,[gi]:i.LINEAR_MIPMAP_LINEAR},At={[zu]:i.NEVER,[Gu]:i.ALWAYS,[Ou]:i.LESS,[Sc]:i.LEQUAL,[Bu]:i.EQUAL,[Hu]:i.GEQUAL,[Vu]:i.GREATER,[ku]:i.NOTEQUAL};function dt(P,T){if(T.type===Nn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Rn||T.magFilter===ba||T.magFilter===sr||T.magFilter===gi||T.minFilter===Rn||T.minFilter===ba||T.minFilter===sr||T.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,ft[T.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,ft[T.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,ft[T.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,yt[T.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,yt[T.minFilter]),T.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,At[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===ln||T.minFilter!==sr&&T.minFilter!==gi||T.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Mt(P,T){let $=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",C));const D=T.source;let Q=f.get(D);Q===void 0&&(Q={},f.set(D,Q));const G=it(T);if(G!==P.__cacheKey){Q[G]===void 0&&(Q[G]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,$=!0),Q[G].usedTimes++;const _t=Q[P.__cacheKey];_t!==void 0&&(Q[P.__cacheKey].usedTimes--,_t.usedTimes===0&&E(T)),P.__cacheKey=G,P.__webglTexture=Q[G].texture}return $}function zt(P,T,$){return Math.floor(Math.floor(P/$)/T)}function Lt(P,T,$,D){const G=P.updateRanges;if(G.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,$,D,T.data);else{G.sort((R,z)=>R.start-z.start);let _t=0;for(let R=1;R<G.length;R++){const z=G[_t],ot=G[R],J=z.start+z.count,nt=zt(ot.start,T.width,4),_=zt(z.start,T.width,4);ot.start<=J+1&&nt===_&&zt(ot.start+ot.count-1,T.width,4)===nt?z.count=Math.max(z.count,ot.start+ot.count-z.start):(++_t,G[_t]=ot)}G.length=_t+1;const A=i.getParameter(i.UNPACK_ROW_LENGTH),V=i.getParameter(i.UNPACK_SKIP_PIXELS),k=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let R=0,z=G.length;R<z;R++){const ot=G[R],J=Math.floor(ot.start/4),nt=Math.ceil(ot.count/4),_=J%T.width,v=Math.floor(J/T.width),N=nt,H=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_),i.pixelStorei(i.UNPACK_SKIP_ROWS,v),e.texSubImage2D(i.TEXTURE_2D,0,_,v,N,H,$,D,T.data)}P.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,A),i.pixelStorei(i.UNPACK_SKIP_PIXELS,V),i.pixelStorei(i.UNPACK_SKIP_ROWS,k)}}function rt(P,T,$){let D=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(D=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(D=i.TEXTURE_3D);const Q=Mt(P,T),G=T.source;e.bindTexture(D,P.__webglTexture,i.TEXTURE0+$);const _t=n.get(G);if(G.version!==_t.__version||Q===!0){e.activeTexture(i.TEXTURE0+$);const A=xe.getPrimaries(xe.workingColorSpace),V=T.colorSpace===mi?null:xe.getPrimaries(T.colorSpace),k=T.colorSpace===mi||A===V?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,k);let R=m(T.image,!1,s.maxTextureSize);R=Kt(T,R);const z=r.convert(T.format,T.colorSpace),ot=r.convert(T.type);let J=y(T.internalFormat,z,ot,T.colorSpace,T.isVideoTexture);dt(D,T);let nt;const _=T.mipmaps,v=T.isVideoTexture!==!0,N=_t.__version===void 0||Q===!0,H=G.dataReady,tt=I(T,R);if(T.isDepthTexture)J=M(T.format===ss,T.type),N&&(v?e.texStorage2D(i.TEXTURE_2D,1,J,R.width,R.height):e.texImage2D(i.TEXTURE_2D,0,J,R.width,R.height,0,z,ot,null));else if(T.isDataTexture)if(_.length>0){v&&N&&e.texStorage2D(i.TEXTURE_2D,tt,J,_[0].width,_[0].height);for(let q=0,j=_.length;q<j;q++)nt=_[q],v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,ot,nt.data):e.texImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,z,ot,nt.data);T.generateMipmaps=!1}else v?(N&&e.texStorage2D(i.TEXTURE_2D,tt,J,R.width,R.height),H&&Lt(T,R,z,ot)):e.texImage2D(i.TEXTURE_2D,0,J,R.width,R.height,0,z,ot,R.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){v&&N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,J,_[0].width,_[0].height,R.depth);for(let q=0,j=_.length;q<j;q++)if(nt=_[q],T.format!==vn)if(z!==null)if(v){if(H)if(T.layerUpdates.size>0){const Et=Oh(nt.width,nt.height,T.format,T.type);for(const Ot of T.layerUpdates){const ne=nt.data.subarray(Ot*Et/nt.data.BYTES_PER_ELEMENT,(Ot+1)*Et/nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,Ot,nt.width,nt.height,1,z,ne)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,R.depth,z,nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,q,J,nt.width,nt.height,R.depth,0,nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else v?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,q,0,0,0,nt.width,nt.height,R.depth,z,ot,nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,q,J,nt.width,nt.height,R.depth,0,z,ot,nt.data)}else{v&&N&&e.texStorage2D(i.TEXTURE_2D,tt,J,_[0].width,_[0].height);for(let q=0,j=_.length;q<j;q++)nt=_[q],T.format!==vn?z!==null?v?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,nt.data):e.compressedTexImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,nt.width,nt.height,z,ot,nt.data):e.texImage2D(i.TEXTURE_2D,q,J,nt.width,nt.height,0,z,ot,nt.data)}else if(T.isDataArrayTexture)if(v){if(N&&e.texStorage3D(i.TEXTURE_2D_ARRAY,tt,J,R.width,R.height,R.depth),H)if(T.layerUpdates.size>0){const q=Oh(R.width,R.height,T.format,T.type);for(const j of T.layerUpdates){const Et=R.data.subarray(j*q/R.data.BYTES_PER_ELEMENT,(j+1)*q/R.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,R.width,R.height,1,z,ot,Et)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,R.width,R.height,R.depth,z,ot,R.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,R.width,R.height,R.depth,0,z,ot,R.data);else if(T.isData3DTexture)v?(N&&e.texStorage3D(i.TEXTURE_3D,tt,J,R.width,R.height,R.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,R.width,R.height,R.depth,z,ot,R.data)):e.texImage3D(i.TEXTURE_3D,0,J,R.width,R.height,R.depth,0,z,ot,R.data);else if(T.isFramebufferTexture){if(N)if(v)e.texStorage2D(i.TEXTURE_2D,tt,J,R.width,R.height);else{let q=R.width,j=R.height;for(let Et=0;Et<tt;Et++)e.texImage2D(i.TEXTURE_2D,Et,J,q,j,0,z,ot,null),q>>=1,j>>=1}}else if(_.length>0){if(v&&N){const q=Zt(_[0]);e.texStorage2D(i.TEXTURE_2D,tt,J,q.width,q.height)}for(let q=0,j=_.length;q<j;q++)nt=_[q],v?H&&e.texSubImage2D(i.TEXTURE_2D,q,0,0,z,ot,nt):e.texImage2D(i.TEXTURE_2D,q,J,z,ot,nt);T.generateMipmaps=!1}else if(v){if(N){const q=Zt(R);e.texStorage2D(i.TEXTURE_2D,tt,J,q.width,q.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,z,ot,R)}else e.texImage2D(i.TEXTURE_2D,0,J,z,ot,R);x(T)&&p(D),_t.__version=G.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function lt(P,T,$){if(T.image.length!==6)return;const D=Mt(P,T),Q=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+$);const G=n.get(Q);if(Q.version!==G.__version||D===!0){e.activeTexture(i.TEXTURE0+$);const _t=xe.getPrimaries(xe.workingColorSpace),A=T.colorSpace===mi?null:xe.getPrimaries(T.colorSpace),V=T.colorSpace===mi||_t===A?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,V);const k=T.isCompressedTexture||T.image[0].isCompressedTexture,R=T.image[0]&&T.image[0].isDataTexture,z=[];for(let j=0;j<6;j++)!k&&!R?z[j]=m(T.image[j],!0,s.maxCubemapSize):z[j]=R?T.image[j].image:T.image[j],z[j]=Kt(T,z[j]);const ot=z[0],J=r.convert(T.format,T.colorSpace),nt=r.convert(T.type),_=y(T.internalFormat,J,nt,T.colorSpace),v=T.isVideoTexture!==!0,N=G.__version===void 0||D===!0,H=Q.dataReady;let tt=I(T,ot);dt(i.TEXTURE_CUBE_MAP,T);let q;if(k){v&&N&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,_,ot.width,ot.height);for(let j=0;j<6;j++){q=z[j].mipmaps;for(let Et=0;Et<q.length;Et++){const Ot=q[Et];T.format!==vn?J!==null?v?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Ot.width,Ot.height,J,Ot.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,_,Ot.width,Ot.height,0,Ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,0,0,Ot.width,Ot.height,J,nt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et,_,Ot.width,Ot.height,0,J,nt,Ot.data)}}}else{if(q=T.mipmaps,v&&N){q.length>0&&tt++;const j=Zt(z[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tt,_,j.width,j.height)}for(let j=0;j<6;j++)if(R){v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,z[j].width,z[j].height,J,nt,z[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,_,z[j].width,z[j].height,0,J,nt,z[j].data);for(let Et=0;Et<q.length;Et++){const ne=q[Et].image[j].image;v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,ne.width,ne.height,J,nt,ne.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,_,ne.width,ne.height,0,J,nt,ne.data)}}else{v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,J,nt,z[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,_,J,nt,z[j]);for(let Et=0;Et<q.length;Et++){const Ot=q[Et];v?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,0,0,J,nt,Ot.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Et+1,_,J,nt,Ot.image[j])}}}x(T)&&p(i.TEXTURE_CUBE_MAP),G.__version=Q.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Rt(P,T,$,D,Q,G){const _t=r.convert($.format,$.colorSpace),A=r.convert($.type),V=y($.internalFormat,_t,A,$.colorSpace),k=n.get(T),R=n.get($);if(R.__renderTarget=T,!k.__hasExternalTextures){const z=Math.max(1,T.width>>G),ot=Math.max(1,T.height>>G);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,G,V,z,ot,T.depth,0,_t,A,null):e.texImage2D(Q,G,V,z,ot,0,_t,A,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,D,Q,R.__webglTexture,0,xt(T)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,D,Q,R.__webglTexture,G),e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,T,$){if(i.bindRenderbuffer(i.RENDERBUFFER,P),T.depthBuffer){const D=T.depthTexture,Q=D&&D.isDepthTexture?D.type:null,G=M(T.stencilBuffer,Q),_t=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,A=xt(T);bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,A,G,T.width,T.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,A,G,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,G,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,P)}else{const D=T.textures;for(let Q=0;Q<D.length;Q++){const G=D[Q],_t=r.convert(G.format,G.colorSpace),A=r.convert(G.type),V=y(G.internalFormat,_t,A,G.colorSpace),k=xt(T);$&&bt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,k,V,T.width,T.height):bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,k,V,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,V,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const D=n.get(T.depthTexture);D.__renderTarget=T,(!D.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),st(T.depthTexture,0);const Q=D.__webglTexture,G=xt(T);if(T.depthTexture.format===Ns)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(T.depthTexture.format===ss)bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function kt(P){const T=n.get(P),$=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const D=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),D){const Q=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,D.removeEventListener("dispose",Q)};D.addEventListener("dispose",Q),T.__depthDisposeCallback=Q}T.__boundDepthTexture=D}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");const D=P.texture.mipmaps;D&&D.length>0?Pt(T.__webglFramebuffer[0],P):Pt(T.__webglFramebuffer,P)}else if($){T.__webglDepthbuffer=[];for(let D=0;D<6;D++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[D]),T.__webglDepthbuffer[D]===void 0)T.__webglDepthbuffer[D]=i.createRenderbuffer(),pt(T.__webglDepthbuffer[D],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer[D];i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}else{const D=P.texture.mipmaps;if(D&&D.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),pt(T.__webglDepthbuffer,P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,G=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,G),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,G)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function re(P,T,$){const D=n.get(P);T!==void 0&&Rt(D.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&kt(P)}function B(P){const T=P.texture,$=n.get(P),D=n.get(T);P.addEventListener("dispose",U);const Q=P.textures,G=P.isWebGLCubeRenderTarget===!0,_t=Q.length>1;if(_t||(D.__webglTexture===void 0&&(D.__webglTexture=i.createTexture()),D.__version=T.version,a.memory.textures++),G){$.__webglFramebuffer=[];for(let A=0;A<6;A++)if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer[A]=[];for(let V=0;V<T.mipmaps.length;V++)$.__webglFramebuffer[A][V]=i.createFramebuffer()}else $.__webglFramebuffer[A]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){$.__webglFramebuffer=[];for(let A=0;A<T.mipmaps.length;A++)$.__webglFramebuffer[A]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(_t)for(let A=0,V=Q.length;A<V;A++){const k=n.get(Q[A]);k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&bt(P)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let A=0;A<Q.length;A++){const V=Q[A];$.__webglColorRenderbuffer[A]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[A]);const k=r.convert(V.format,V.colorSpace),R=r.convert(V.type),z=y(V.internalFormat,k,R,V.colorSpace,P.isXRRenderTarget===!0),ot=xt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,z,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+A,i.RENDERBUFFER,$.__webglColorRenderbuffer[A])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),pt($.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(G){e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture),dt(i.TEXTURE_CUBE_MAP,T);for(let A=0;A<6;A++)if(T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Rt($.__webglFramebuffer[A][V],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,V);else Rt($.__webglFramebuffer[A],P,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+A,0);x(T)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let A=0,V=Q.length;A<V;A++){const k=Q[A],R=n.get(k);let z=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,R.__webglTexture),dt(z,k),Rt($.__webglFramebuffer,P,k,i.COLOR_ATTACHMENT0+A,z,0),x(k)&&p(z)}e.unbindTexture()}else{let A=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(A=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(A,D.__webglTexture),dt(A,T),T.mipmaps&&T.mipmaps.length>0)for(let V=0;V<T.mipmaps.length;V++)Rt($.__webglFramebuffer[V],P,T,i.COLOR_ATTACHMENT0,A,V);else Rt($.__webglFramebuffer,P,T,i.COLOR_ATTACHMENT0,A,0);x(T)&&p(A),e.unbindTexture()}P.depthBuffer&&kt(P)}function gt(P){const T=P.textures;for(let $=0,D=T.length;$<D;$++){const Q=T[$];if(x(Q)){const G=S(P),_t=n.get(Q).__webglTexture;e.bindTexture(G,_t),p(G),e.unbindTexture()}}}const ht=[],ut=[];function mt(P){if(P.samples>0){if(bt(P)===!1){const T=P.textures,$=P.width,D=P.height;let Q=i.COLOR_BUFFER_BIT;const G=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(P),A=T.length>1;if(A)for(let k=0;k<T.length;k++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer);const V=P.texture.mipmaps;V&&V.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let k=0;k<T.length;k++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),A){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[k]);const R=n.get(T[k]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,R,0)}i.blitFramebuffer(0,0,$,D,0,0,$,D,Q,i.NEAREST),c===!0&&(ht.length=0,ut.length=0,ht.push(i.COLOR_ATTACHMENT0+k),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ht.push(G),ut.push(G),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ut)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),A)for(let k=0;k<T.length;k++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.RENDERBUFFER,_t.__webglColorRenderbuffer[k]);const R=n.get(T[k]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+k,i.TEXTURE_2D,R,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function xt(P){return Math.min(s.maxSamples,P.samples)}function bt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ct(P){const T=a.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Kt(P,T){const $=P.colorSpace,D=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||$!==Li&&$!==mi&&(xe.getTransfer($)===Ee?(D!==vn||Q!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),T}function Zt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=Y,this.resetTextureUnits=W,this.setTexture2D=st,this.setTexture2DArray=ct,this.setTexture3D=St,this.setTextureCube=et,this.rebindTextures=re,this.setupRenderTarget=B,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=mt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=bt}function Rf(i,t){function e(n,s=mi){let r;const a=xe.getTransfer(s);if(n===Fn)return i.UNSIGNED_BYTE;if(n===Po)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Do)return i.UNSIGNED_SHORT_5_5_5_1;if(n===gc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===pc)return i.BYTE;if(n===mc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===_c)return i.ALPHA;if(n===vc)return i.RGB;if(n===vn)return i.RGBA;if(n===Ns)return i.DEPTH_COMPONENT;if(n===ss)return i.DEPTH_STENCIL;if(n===Io)return i.RED;if(n===Lo)return i.RED_INTEGER;if(n===Mc)return i.RG;if(n===Uo)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===or||n===lr||n===cr||n===hr)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ha||n===Ga||n===Wa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ha)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qa||n===Ya||n===ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qa||n===Ya)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Za||n===Ja||n===$a||n===Ka||n===Qa||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Za)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ja)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$a)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ka)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qa)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===to)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===no)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===io)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===so)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ro)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ao)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===oo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===co||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===co)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fo||n===po||n===mo||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===mo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jx=`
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

}`;class Zx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const n=new Dc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new He({vertexShader:Yx,fragmentShader:jx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new $t(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jx extends Fi{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,g=null;const m=typeof XRWebGLBinding<"u",x=new Zx,p={},S=e.getContextAttributes();let y=null,M=null;const I=[],C=[],U=new wt;let L=null;const E=new An;E.viewport=new Ae;const b=new An;b.viewport=new Ae;const F=[E,b],W=new Sf;let Y=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(rt){let lt=I[rt];return lt===void 0&&(lt=new wa,I[rt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(rt){let lt=I[rt];return lt===void 0&&(lt=new wa,I[rt]=lt),lt.getGripSpace()},this.getHand=function(rt){let lt=I[rt];return lt===void 0&&(lt=new wa,I[rt]=lt),lt.getHandSpace()};function st(rt){const lt=C.indexOf(rt.inputSource);if(lt===-1)return;const Rt=I[lt];Rt!==void 0&&(Rt.update(rt.inputSource,rt.frame,l||a),Rt.dispatchEvent({type:rt.type,data:rt.inputSource}))}function ct(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",ct),s.removeEventListener("inputsourceschange",St);for(let rt=0;rt<I.length;rt++){const lt=C[rt];lt!==null&&(C[rt]=null,I[rt].disconnect(lt))}Y=null,it=null,x.reset();for(const rt in p)delete p[rt];t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(rt){r=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(rt){o=rt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(rt){l=rt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(rt){if(s=rt,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",ct),s.addEventListener("inputsourceschange",St),S.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(U),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,pt=null,Pt=null;S.depth&&(Pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=S.stencil?ss:Ns,pt=S.stencil?is:Ii);const kt={colorFormat:e.RGBA8,depthFormat:Pt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new un(f.textureWidth,f.textureHeight,{format:vn,type:Fn,depthTexture:new ko(f.textureWidth,f.textureHeight,pt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const Rt={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Rt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new un(d.framebufferWidth,d.framebufferHeight,{format:vn,type:Fn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function St(rt){for(let lt=0;lt<rt.removed.length;lt++){const Rt=rt.removed[lt],pt=C.indexOf(Rt);pt>=0&&(C[pt]=null,I[pt].disconnect(Rt))}for(let lt=0;lt<rt.added.length;lt++){const Rt=rt.added[lt];let pt=C.indexOf(Rt);if(pt===-1){for(let kt=0;kt<I.length;kt++)if(kt>=C.length){C.push(Rt),pt=kt;break}else if(C[kt]===null){C[kt]=Rt,pt=kt;break}if(pt===-1)break}const Pt=I[pt];Pt&&Pt.connect(Rt)}}const et=new O,ft=new O;function yt(rt,lt,Rt){et.setFromMatrixPosition(lt.matrixWorld),ft.setFromMatrixPosition(Rt.matrixWorld);const pt=et.distanceTo(ft),Pt=lt.projectionMatrix.elements,kt=Rt.projectionMatrix.elements,re=Pt[14]/(Pt[10]-1),B=Pt[14]/(Pt[10]+1),gt=(Pt[9]+1)/Pt[5],ht=(Pt[9]-1)/Pt[5],ut=(Pt[8]-1)/Pt[0],mt=(kt[8]+1)/kt[0],xt=re*ut,bt=re*mt,Ct=pt/(-ut+mt),Kt=Ct*-ut;if(lt.matrixWorld.decompose(rt.position,rt.quaternion,rt.scale),rt.translateX(Kt),rt.translateZ(Ct),rt.matrixWorld.compose(rt.position,rt.quaternion,rt.scale),rt.matrixWorldInverse.copy(rt.matrixWorld).invert(),Pt[10]===-1)rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const Zt=re+Ct,P=B+Ct,T=xt-Kt,$=bt+(pt-Kt),D=gt*B/P*Zt,Q=ht*B/P*Zt;rt.projectionMatrix.makePerspective(T,$,D,Q,Zt,P),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert()}}function At(rt,lt){lt===null?rt.matrixWorld.copy(rt.matrix):rt.matrixWorld.multiplyMatrices(lt.matrixWorld,rt.matrix),rt.matrixWorldInverse.copy(rt.matrixWorld).invert()}this.updateCamera=function(rt){if(s===null)return;let lt=rt.near,Rt=rt.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Rt=x.depthFar)),W.near=b.near=E.near=lt,W.far=b.far=E.far=Rt,(Y!==W.near||it!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Y=W.near,it=W.far),W.layers.mask=rt.layers.mask|6,E.layers.mask=W.layers.mask&3,b.layers.mask=W.layers.mask&5;const pt=rt.parent,Pt=W.cameras;At(W,pt);for(let kt=0;kt<Pt.length;kt++)At(Pt[kt],pt);Pt.length===2?yt(W,E,b):W.projectionMatrix.copy(E.projectionMatrix),dt(rt,W,pt)};function dt(rt,lt,Rt){Rt===null?rt.matrix.copy(lt.matrixWorld):(rt.matrix.copy(Rt.matrixWorld),rt.matrix.invert(),rt.matrix.multiply(lt.matrixWorld)),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.updateMatrixWorld(!0),rt.projectionMatrix.copy(lt.projectionMatrix),rt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),rt.isPerspectiveCamera&&(rt.fov=_r*2*Math.atan(1/rt.projectionMatrix.elements[5]),rt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(rt){c=rt,f!==null&&(f.fixedFoveation=rt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=rt)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(W)},this.getCameraTexture=function(rt){return p[rt]};let Mt=null;function zt(rt,lt){if(h=lt.getViewerPose(l||a),g=lt,h!==null){const Rt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let pt=!1;Rt.length!==W.cameras.length&&(W.cameras.length=0,pt=!0);for(let B=0;B<Rt.length;B++){const gt=Rt[B];let ht=null;if(d!==null)ht=d.getViewport(gt);else{const mt=u.getViewSubImage(f,gt);ht=mt.viewport,B===0&&(t.setRenderTargetTextures(M,mt.colorTexture,mt.depthStencilTexture),t.setRenderTarget(M))}let ut=F[B];ut===void 0&&(ut=new An,ut.layers.enable(B),ut.viewport=new Ae,F[B]=ut),ut.matrix.fromArray(gt.transform.matrix),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.projectionMatrix.fromArray(gt.projectionMatrix),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert(),ut.viewport.set(ht.x,ht.y,ht.width,ht.height),B===0&&(W.matrix.copy(ut.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),pt===!0&&W.cameras.push(ut)}const Pt=s.enabledFeatures;if(Pt&&Pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){u=n.getBinding();const B=u.getDepthInformation(Rt[0]);B&&B.isValid&&B.texture&&x.init(B,s.renderState)}if(Pt&&Pt.includes("camera-access")&&m){t.state.unbindTexture(),u=n.getBinding();for(let B=0;B<Rt.length;B++){const gt=Rt[B].camera;if(gt){let ht=p[gt];ht||(ht=new Dc,p[gt]=ht);const ut=u.getCameraImage(gt);ht.sourceTexture=ut}}}}for(let Rt=0;Rt<I.length;Rt++){const pt=C[Rt],Pt=I[Rt];pt!==null&&Pt!==void 0&&Pt.update(pt,lt,l||a)}Mt&&Mt(rt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Lt=new Ef;Lt.setAnimationLoop(zt),this.setAnimationLoop=function(rt){Mt=rt},this.dispose=function(){}}}const Wi=new zn,$x=new ge;function Kx(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,Ju(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function s(x,p,S,y,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(x,p):p.isMeshToonMaterial?(r(x,p),u(x,p)):p.isMeshPhongMaterial?(r(x,p),h(x,p)):p.isMeshStandardMaterial?(r(x,p),f(x,p),p.isMeshPhysicalMaterial&&d(x,p,M)):p.isMeshMatcapMaterial?(r(x,p),g(x,p)):p.isMeshDepthMaterial?r(x,p):p.isMeshDistanceMaterial?(r(x,p),m(x,p)):p.isMeshNormalMaterial?r(x,p):p.isLineBasicMaterial?(a(x,p),p.isLineDashedMaterial&&o(x,p)):p.isPointsMaterial?c(x,p,S,y):p.isSpriteMaterial?l(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===nn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===nn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,M=S.envMapRotation;y&&(x.envMap.value=y,Wi.copy(M),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),x.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(Wi)),x.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function a(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function o(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function c(x,p,S,y){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*S,x.scale.value=y*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function l(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function h(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function u(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function f(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function d(x,p,S){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===nn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=S.texture,x.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function g(x,p){p.matcap&&(x.matcap.value=p.matcap)}function m(x,p){const S=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(S.matrixWorld),x.nearDistance.value=S.shadow.camera.near,x.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qx(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,y){const M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=s[S.id];M===void 0&&(g(S),M=h(S),s[S.id]=M,S.addEventListener("dispose",x));const I=y.program;n.updateUBOMapping(S,I);const C=t.render.frame;r[S.id]!==C&&(f(S),r[S.id]=C)}function h(S){const y=u();S.__bindingPointIndex=y;const M=i.createBuffer(),I=S.__size,C=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function u(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const y=s[S.id],M=S.uniforms,I=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let C=0,U=M.length;C<U;C++){const L=Array.isArray(M[C])?M[C]:[M[C]];for(let E=0,b=L.length;E<b;E++){const F=L[E];if(d(F,C,E,I)===!0){const W=F.__offset,Y=Array.isArray(F.value)?F.value:[F.value];let it=0;for(let st=0;st<Y.length;st++){const ct=Y[st],St=m(ct);typeof ct=="number"||typeof ct=="boolean"?(F.__data[0]=ct,i.bufferSubData(i.UNIFORM_BUFFER,W+it,F.__data)):ct.isMatrix3?(F.__data[0]=ct.elements[0],F.__data[1]=ct.elements[1],F.__data[2]=ct.elements[2],F.__data[3]=0,F.__data[4]=ct.elements[3],F.__data[5]=ct.elements[4],F.__data[6]=ct.elements[5],F.__data[7]=0,F.__data[8]=ct.elements[6],F.__data[9]=ct.elements[7],F.__data[10]=ct.elements[8],F.__data[11]=0):(ct.toArray(F.__data,it),it+=St.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,F.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,M,I){const C=S.value,U=y+"_"+M;if(I[U]===void 0)return typeof C=="number"||typeof C=="boolean"?I[U]=C:I[U]=C.clone(),!0;{const L=I[U];if(typeof C=="number"||typeof C=="boolean"){if(L!==C)return I[U]=C,!0}else if(L.equals(C)===!1)return L.copy(C),!0}return!1}function g(S){const y=S.uniforms;let M=0;const I=16;for(let U=0,L=y.length;U<L;U++){const E=Array.isArray(y[U])?y[U]:[y[U]];for(let b=0,F=E.length;b<F;b++){const W=E[b],Y=Array.isArray(W.value)?W.value:[W.value];for(let it=0,st=Y.length;it<st;it++){const ct=Y[it],St=m(ct),et=M%I,ft=et%St.boundary,yt=et+ft;M+=ft,yt!==0&&I-yt<St.storage&&(M+=I-yt),W.__data=new Float32Array(St.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=M,M+=St.storage}}}const C=M%I;return C>0&&(M+=I-C),S.__size=M,S.__cache={},this}function m(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function x(S){const y=S.target;y.removeEventListener("dispose",x);const M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}class t_{constructor(t={}){const{canvas:e=Xu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),m=new Int32Array(4);let x=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let I=!1;this._outputColorSpace=Oe;let C=0,U=0,L=null,E=-1,b=null;const F=new Ae,W=new Ae;let Y=null;const it=new jt(0);let st=0,ct=e.width,St=e.height,et=1,ft=null,yt=null;const At=new Ae(0,0,ct,St),dt=new Ae(0,0,ct,St);let Mt=!1;const zt=new Bo;let Lt=!1,rt=!1;const lt=new ge,Rt=new O,pt=new Ae,Pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function re(){return L===null?et:1}let B=n;function gt(w,X){return e.getContext(w,X)}try{const w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",H,!1),e.addEventListener("webglcontextrestored",tt,!1),e.addEventListener("webglcontextcreationerror",q,!1),B===null){const X="webgl2";if(B=gt(X,w),B===null)throw gt(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let ht,ut,mt,xt,bt,Ct,Kt,Zt,P,T,$,D,Q,G,_t,A,V,k,R,z,ot,J,nt,_;function v(){ht=new ug(B),ht.init(),J=new Rf(B,ht),ut=new sg(B,ht,t,J),mt=new Xx(B,ht),ut.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),xt=new pg(B),bt=new Ix,Ct=new qx(B,ht,mt,bt,ut,J,xt),Kt=new ag(M),Zt=new hg(M),P=new Mp(B),nt=new ng(B,P),T=new fg(B,P,xt,nt),$=new gg(B,T,P,xt),R=new mg(B,ut,Ct),A=new rg(bt),D=new Dx(M,Kt,Zt,ht,ut,nt,A),Q=new Kx(M,bt),G=new Ux,_t=new Vx(ht),k=new eg(M,Kt,Zt,mt,$,d,c),V=new Gx(M,$,ut),_=new Qx(B,xt,ut,mt),z=new ig(B,ht,xt),ot=new dg(B,ht,xt),xt.programs=D.programs,M.capabilities=ut,M.extensions=ht,M.properties=bt,M.renderLists=G,M.shadowMap=V,M.state=mt,M.info=xt}v();const N=new Jx(M,B);this.xr=N,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const w=ht.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=ht.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(w){w!==void 0&&(et=w,this.setSize(ct,St,!1))},this.getSize=function(w){return w.set(ct,St)},this.setSize=function(w,X,at=!0){if(N.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}ct=w,St=X,e.width=Math.floor(w*et),e.height=Math.floor(X*et),at===!0&&(e.style.width=w+"px",e.style.height=X+"px"),this.setViewport(0,0,w,X)},this.getDrawingBufferSize=function(w){return w.set(ct*et,St*et).floor()},this.setDrawingBufferSize=function(w,X,at){ct=w,St=X,et=at,e.width=Math.floor(w*at),e.height=Math.floor(X*at),this.setViewport(0,0,w,X)},this.getCurrentViewport=function(w){return w.copy(F)},this.getViewport=function(w){return w.copy(At)},this.setViewport=function(w,X,at,K){w.isVector4?At.set(w.x,w.y,w.z,w.w):At.set(w,X,at,K),mt.viewport(F.copy(At).multiplyScalar(et).round())},this.getScissor=function(w){return w.copy(dt)},this.setScissor=function(w,X,at,K){w.isVector4?dt.set(w.x,w.y,w.z,w.w):dt.set(w,X,at,K),mt.scissor(W.copy(dt).multiplyScalar(et).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(w){mt.setScissorTest(Mt=w)},this.setOpaqueSort=function(w){ft=w},this.setTransparentSort=function(w){yt=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,X=!0,at=!0){let K=0;if(w){let Z=!1;if(L!==null){const Tt=L.texture.format;Z=Tt===No||Tt===Uo||Tt===Lo}if(Z){const Tt=L.texture.type,Dt=Tt===Fn||Tt===Ii||Tt===Us||Tt===is||Tt===Po||Tt===Do,Ft=k.getClearColor(),It=k.getClearAlpha(),Gt=Ft.r,qt=Ft.g,Xt=Ft.b;Dt?(g[0]=Gt,g[1]=qt,g[2]=Xt,g[3]=It,B.clearBufferuiv(B.COLOR,0,g)):(m[0]=Gt,m[1]=qt,m[2]=Xt,m[3]=It,B.clearBufferiv(B.COLOR,0,m))}else K|=B.COLOR_BUFFER_BIT}X&&(K|=B.DEPTH_BUFFER_BIT),at&&(K|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",H,!1),e.removeEventListener("webglcontextrestored",tt,!1),e.removeEventListener("webglcontextcreationerror",q,!1),k.dispose(),G.dispose(),_t.dispose(),bt.dispose(),Kt.dispose(),Zt.dispose(),$.dispose(),nt.dispose(),_.dispose(),D.dispose(),N.dispose(),N.removeEventListener("sessionstart",Te),N.removeEventListener("sessionend",dn),Dn.stop()};function H(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function tt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const w=xt.autoReset,X=V.enabled,at=V.autoUpdate,K=V.needsUpdate,Z=V.type;v(),xt.autoReset=w,V.enabled=X,V.autoUpdate=at,V.needsUpdate=K,V.type=Z}function q(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function j(w){const X=w.target;X.removeEventListener("dispose",j),Et(X)}function Et(w){Ot(w),bt.remove(w)}function Ot(w){const X=bt.get(w).programs;X!==void 0&&(X.forEach(function(at){D.releaseProgram(at)}),w.isShaderMaterial&&D.releaseShaderCache(w))}this.renderBufferDirect=function(w,X,at,K,Z,Tt){X===null&&(X=Pt);const Dt=Z.isMesh&&Z.matrixWorld.determinant()<0,Ft=me(w,X,at,K,Z);mt.setMaterial(K,Dt);let It=at.index,Gt=1;if(K.wireframe===!0){if(It=T.getWireframeAttribute(at),It===void 0)return;Gt=2}const qt=at.drawRange,Xt=at.attributes.position;let ie=qt.start*Gt,oe=(qt.start+qt.count)*Gt;Tt!==null&&(ie=Math.max(ie,Tt.start*Gt),oe=Math.min(oe,(Tt.start+Tt.count)*Gt)),It!==null?(ie=Math.max(ie,0),oe=Math.min(oe,It.count)):Xt!=null&&(ie=Math.max(ie,0),oe=Math.min(oe,Xt.count));const _e=oe-ie;if(_e<0||_e===1/0)return;nt.setup(Z,K,Ft,at,It);let de,se=z;if(It!==null&&(de=P.get(It),se=ot,se.setIndex(de)),Z.isMesh)K.wireframe===!0?(mt.setLineWidth(K.wireframeLinewidth*re()),se.setMode(B.LINES)):se.setMode(B.TRIANGLES);else if(Z.isLine){let Wt=K.linewidth;Wt===void 0&&(Wt=1),mt.setLineWidth(Wt*re()),Z.isLineSegments?se.setMode(B.LINES):Z.isLineLoop?se.setMode(B.LINE_LOOP):se.setMode(B.LINE_STRIP)}else Z.isPoints?se.setMode(B.POINTS):Z.isSprite&&se.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(Z._multiDrawInstances!==null)vr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),se.renderMultiDrawInstances(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount,Z._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))se.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{const Wt=Z._multiDrawStarts,he=Z._multiDrawCounts,te=Z._multiDrawCount,Se=It?P.get(It).bytesPerElement:1,en=bt.get(K).currentProgram.getUniforms();for(let Ue=0;Ue<te;Ue++)en.setValue(B,"_gl_DrawID",Ue),se.render(Wt[Ue]/Se,he[Ue])}else if(Z.isInstancedMesh)se.renderInstances(ie,_e,Z.count);else if(at.isInstancedBufferGeometry){const Wt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,he=Math.min(at.instanceCount,Wt);se.renderInstances(ie,_e,he)}else se.render(ie,_e)};function ne(w,X,at){w.transparent===!0&&w.side===Be&&w.forceSinglePass===!1?(w.side=nn,w.needsUpdate=!0,Jt(w,X,at),w.side=ni,w.needsUpdate=!0,Jt(w,X,at),w.side=Be):Jt(w,X,at)}this.compile=function(w,X,at=null){at===null&&(at=w),p=_t.get(at),p.init(X),y.push(p),at.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),w!==at&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(X.layers)&&(p.pushLight(Z),Z.castShadow&&p.pushShadow(Z))}),p.setupLights();const K=new Set;return w.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;const Tt=Z.material;if(Tt)if(Array.isArray(Tt))for(let Dt=0;Dt<Tt.length;Dt++){const Ft=Tt[Dt];ne(Ft,at,Z),K.add(Ft)}else ne(Tt,at,Z),K.add(Tt)}),p=y.pop(),K},this.compileAsync=function(w,X,at=null){const K=this.compile(w,X,at);return new Promise(Z=>{function Tt(){if(K.forEach(function(Dt){bt.get(Dt).currentProgram.isReady()&&K.delete(Dt)}),K.size===0){Z(w);return}setTimeout(Tt,10)}ht.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ae=null;function Pe(w){ae&&ae(w)}function Te(){Dn.stop()}function dn(){Dn.start()}const Dn=new Ef;Dn.setAnimationLoop(Pe),typeof self<"u"&&Dn.setContext(self),this.setAnimationLoop=function(w){ae=w,N.setAnimationLoop(w),w===null?Dn.stop():Dn.start()},N.addEventListener("sessionstart",Te),N.addEventListener("sessionend",dn),this.render=function(w,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(N.cameraAutoUpdate===!0&&N.updateCamera(X),X=N.getCamera()),w.isScene===!0&&w.onBeforeRender(M,w,X,L),p=_t.get(w,y.length),p.init(X),y.push(p),lt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),zt.setFromProjectionMatrix(lt,Xn,X.reversedDepth),rt=this.localClippingEnabled,Lt=A.init(this.clippingPlanes,rt),x=G.get(w,S.length),x.init(),S.push(x),N.enabled===!0&&N.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&si(Tt,X,-1/0,M.sortObjects)}si(w,X,0,M.sortObjects),x.finish(),M.sortObjects===!0&&x.sort(ft,yt),kt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,kt&&k.addToRenderList(x,w),this.info.render.frame++,Lt===!0&&A.beginShadows();const at=p.state.shadowsArray;V.render(at,w,X),Lt===!0&&A.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=x.opaque,Z=x.transmissive;if(p.setupLights(),X.isArrayCamera){const Tt=X.cameras;if(Z.length>0)for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++){const It=Tt[Dt];vt(K,Z,w,It)}kt&&k.render(w);for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++){const It=Tt[Dt];vi(x,w,It,It.viewport)}}else Z.length>0&&vt(K,Z,w,X),kt&&k.render(w),vi(x,w,X);L!==null&&U===0&&(Ct.updateMultisampleRenderTarget(L),Ct.updateRenderTargetMipmap(L)),w.isScene===!0&&w.onAfterRender(M,w,X),nt.resetDefaultState(),E=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],Lt===!0&&A.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?x=S[S.length-1]:x=null};function si(w,X,at,K){if(w.visible===!1)return;if(w.layers.test(X.layers)){if(w.isGroup)at=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(X);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||zt.intersectsSprite(w)){K&&pt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(lt);const Dt=$.update(w),Ft=w.material;Ft.visible&&x.push(w,Dt,Ft,at,pt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||zt.intersectsObject(w))){const Dt=$.update(w),Ft=w.material;if(K&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),pt.copy(w.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),pt.copy(Dt.boundingSphere.center)),pt.applyMatrix4(w.matrixWorld).applyMatrix4(lt)),Array.isArray(Ft)){const It=Dt.groups;for(let Gt=0,qt=It.length;Gt<qt;Gt++){const Xt=It[Gt],ie=Ft[Xt.materialIndex];ie&&ie.visible&&x.push(w,Dt,ie,at,pt.z,Xt)}}else Ft.visible&&x.push(w,Dt,Ft,at,pt.z,null)}}const Tt=w.children;for(let Dt=0,Ft=Tt.length;Dt<Ft;Dt++)si(Tt[Dt],X,at,K)}function vi(w,X,at,K){const Z=w.opaque,Tt=w.transmissive,Dt=w.transparent;p.setupLightsView(at),Lt===!0&&A.setGlobalState(M.clippingPlanes,at),K&&mt.viewport(F.copy(K)),Z.length>0&&Yt(Z,X,at),Tt.length>0&&Yt(Tt,X,at),Dt.length>0&&Yt(Dt,X,at),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function vt(w,X,at,K){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new un(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?Cn:Fn,minFilter:gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xe.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[K.id],Dt=K.viewport||F;Tt.setSize(Dt.z*M.transmissionResolutionScale,Dt.w*M.transmissionResolutionScale);const Ft=M.getRenderTarget(),It=M.getActiveCubeFace(),Gt=M.getActiveMipmapLevel();M.setRenderTarget(Tt),M.getClearColor(it),st=M.getClearAlpha(),st<1&&M.setClearColor(16777215,.5),M.clear(),kt&&k.render(at);const qt=M.toneMapping;M.toneMapping=xi;const Xt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),Lt===!0&&A.setGlobalState(M.clippingPlanes,K),Yt(w,at,K),Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt),ht.has("WEBGL_multisampled_render_to_texture")===!1){let ie=!1;for(let oe=0,_e=X.length;oe<_e;oe++){const de=X[oe],se=de.object,Wt=de.geometry,he=de.material,te=de.group;if(he.side===Be&&se.layers.test(K.layers)){const Se=he.side;he.side=nn,he.needsUpdate=!0,ee(se,at,K,Wt,he,te),he.side=Se,he.needsUpdate=!0,ie=!0}}ie===!0&&(Ct.updateMultisampleRenderTarget(Tt),Ct.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Ft,It,Gt),M.setClearColor(it,st),Xt!==void 0&&(K.viewport=Xt),M.toneMapping=qt}function Yt(w,X,at){const K=X.isScene===!0?X.overrideMaterial:null;for(let Z=0,Tt=w.length;Z<Tt;Z++){const Dt=w[Z],Ft=Dt.object,It=Dt.geometry,Gt=Dt.group;let qt=Dt.material;qt.allowOverride===!0&&K!==null&&(qt=K),Ft.layers.test(at.layers)&&ee(Ft,X,at,It,qt,Gt)}}function ee(w,X,at,K,Z,Tt){w.onBeforeRender(M,X,at,K,Z,Tt),w.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(M,X,at,K,w,Tt),Z.transparent===!0&&Z.side===Be&&Z.forceSinglePass===!1?(Z.side=nn,Z.needsUpdate=!0,M.renderBufferDirect(at,X,K,Z,w,Tt),Z.side=ni,Z.needsUpdate=!0,M.renderBufferDirect(at,X,K,Z,w,Tt),Z.side=Be):M.renderBufferDirect(at,X,K,Z,w,Tt),w.onAfterRender(M,X,at,K,Z,Tt)}function Jt(w,X,at){X.isScene!==!0&&(X=Pt);const K=bt.get(w),Z=p.state.lights,Tt=p.state.shadowsArray,Dt=Z.state.version,Ft=D.getParameters(w,Z.state,Tt,X,at),It=D.getProgramCacheKey(Ft);let Gt=K.programs;K.environment=w.isMeshStandardMaterial?X.environment:null,K.fog=X.fog,K.envMap=(w.isMeshStandardMaterial?Zt:Kt).get(w.envMap||K.environment),K.envMapRotation=K.environment!==null&&w.envMap===null?X.environmentRotation:w.envMapRotation,Gt===void 0&&(w.addEventListener("dispose",j),Gt=new Map,K.programs=Gt);let qt=Gt.get(It);if(qt!==void 0){if(K.currentProgram===qt&&K.lightsStateVersion===Dt)return Ht(w,Ft),qt}else Ft.uniforms=D.getUniforms(w),w.onBeforeCompile(Ft,M),qt=D.acquireProgram(Ft,It),Gt.set(It,qt),K.uniforms=Ft.uniforms;const Xt=K.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Xt.clippingPlanes=A.uniform),Ht(w,Ft),K.needsLights=De(w),K.lightsStateVersion=Dt,K.needsLights&&(Xt.ambientLightColor.value=Z.state.ambient,Xt.lightProbe.value=Z.state.probe,Xt.directionalLights.value=Z.state.directional,Xt.directionalLightShadows.value=Z.state.directionalShadow,Xt.spotLights.value=Z.state.spot,Xt.spotLightShadows.value=Z.state.spotShadow,Xt.rectAreaLights.value=Z.state.rectArea,Xt.ltc_1.value=Z.state.rectAreaLTC1,Xt.ltc_2.value=Z.state.rectAreaLTC2,Xt.pointLights.value=Z.state.point,Xt.pointLightShadows.value=Z.state.pointShadow,Xt.hemisphereLights.value=Z.state.hemi,Xt.directionalShadowMap.value=Z.state.directionalShadowMap,Xt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Xt.spotShadowMap.value=Z.state.spotShadowMap,Xt.spotLightMatrix.value=Z.state.spotLightMatrix,Xt.spotLightMap.value=Z.state.spotLightMap,Xt.pointShadowMap.value=Z.state.pointShadowMap,Xt.pointShadowMatrix.value=Z.state.pointShadowMatrix),K.currentProgram=qt,K.uniformsList=null,qt}function Qt(w){if(w.uniformsList===null){const X=w.currentProgram.getUniforms();w.uniformsList=Aa.seqWithValue(X.seq,w.uniforms)}return w.uniformsList}function Ht(w,X){const at=bt.get(w);at.outputColorSpace=X.outputColorSpace,at.batching=X.batching,at.batchingColor=X.batchingColor,at.instancing=X.instancing,at.instancingColor=X.instancingColor,at.instancingMorph=X.instancingMorph,at.skinning=X.skinning,at.morphTargets=X.morphTargets,at.morphNormals=X.morphNormals,at.morphColors=X.morphColors,at.morphTargetsCount=X.morphTargetsCount,at.numClippingPlanes=X.numClippingPlanes,at.numIntersection=X.numClipIntersection,at.vertexAlphas=X.vertexAlphas,at.vertexTangents=X.vertexTangents,at.toneMapping=X.toneMapping}function me(w,X,at,K,Z){X.isScene!==!0&&(X=Pt),Ct.resetTextureUnits();const Tt=X.fog,Dt=K.isMeshStandardMaterial?X.environment:null,Ft=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Li,It=(K.isMeshStandardMaterial?Zt:Kt).get(K.envMap||Dt),Gt=K.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,qt=!!at.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Xt=!!at.morphAttributes.position,ie=!!at.morphAttributes.normal,oe=!!at.morphAttributes.color;let _e=xi;K.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(_e=M.toneMapping);const de=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,se=de!==void 0?de.length:0,Wt=bt.get(K),he=p.state.lights;if(Lt===!0&&(rt===!0||w!==b)){const Ne=w===b&&K.id===E;A.setState(K,w,Ne)}let te=!1;K.version===Wt.__version?(Wt.needsLights&&Wt.lightsStateVersion!==he.state.version||Wt.outputColorSpace!==Ft||Z.isBatchedMesh&&Wt.batching===!1||!Z.isBatchedMesh&&Wt.batching===!0||Z.isBatchedMesh&&Wt.batchingColor===!0&&Z.colorTexture===null||Z.isBatchedMesh&&Wt.batchingColor===!1&&Z.colorTexture!==null||Z.isInstancedMesh&&Wt.instancing===!1||!Z.isInstancedMesh&&Wt.instancing===!0||Z.isSkinnedMesh&&Wt.skinning===!1||!Z.isSkinnedMesh&&Wt.skinning===!0||Z.isInstancedMesh&&Wt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Wt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Wt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Wt.instancingMorph===!1&&Z.morphTexture!==null||Wt.envMap!==It||K.fog===!0&&Wt.fog!==Tt||Wt.numClippingPlanes!==void 0&&(Wt.numClippingPlanes!==A.numPlanes||Wt.numIntersection!==A.numIntersection)||Wt.vertexAlphas!==Gt||Wt.vertexTangents!==qt||Wt.morphTargets!==Xt||Wt.morphNormals!==ie||Wt.morphColors!==oe||Wt.toneMapping!==_e||Wt.morphTargetsCount!==se)&&(te=!0):(te=!0,Wt.__version=K.version);let Se=Wt.currentProgram;te===!0&&(Se=Jt(K,X,Z));let en=!1,Ue=!1,be=!1;const ve=Se.getUniforms(),Me=Wt.uniforms;if(mt.useProgram(Se.program)&&(en=!0,Ue=!0,be=!0),K.id!==E&&(E=K.id,Ue=!0),en||b!==w){mt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(B,"projectionMatrix",w.projectionMatrix),ve.setValue(B,"viewMatrix",w.matrixWorldInverse);const We=ve.map.cameraPosition;We!==void 0&&We.setValue(B,Rt.setFromMatrixPosition(w.matrixWorld)),ut.logarithmicDepthBuffer&&ve.setValue(B,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ve.setValue(B,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,Ue=!0,be=!0)}if(Z.isSkinnedMesh){ve.setOptional(B,Z,"bindMatrix"),ve.setOptional(B,Z,"bindMatrixInverse");const Ne=Z.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ve.setValue(B,"boneTexture",Ne.boneTexture,Ct))}Z.isBatchedMesh&&(ve.setOptional(B,Z,"batchingTexture"),ve.setValue(B,"batchingTexture",Z._matricesTexture,Ct),ve.setOptional(B,Z,"batchingIdTexture"),ve.setValue(B,"batchingIdTexture",Z._indirectTexture,Ct),ve.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ve.setValue(B,"batchingColorTexture",Z._colorsTexture,Ct));const Ye=at.morphAttributes;if((Ye.position!==void 0||Ye.normal!==void 0||Ye.color!==void 0)&&R.update(Z,at,Se),(Ue||Wt.receiveShadow!==Z.receiveShadow)&&(Wt.receiveShadow=Z.receiveShadow,ve.setValue(B,"receiveShadow",Z.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Me.envMap.value=It,Me.flipEnvMap.value=It.isCubeTexture&&It.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&X.environment!==null&&(Me.envMapIntensity.value=X.environmentIntensity),Ue&&(ve.setValue(B,"toneMappingExposure",M.toneMappingExposure),Wt.needsLights&&Le(Me,be),Tt&&K.fog===!0&&Q.refreshFogUniforms(Me,Tt),Q.refreshMaterialUniforms(Me,K,et,St,p.state.transmissionRenderTarget[w.id]),Aa.upload(B,Qt(Wt),Me,Ct)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Aa.upload(B,Qt(Wt),Me,Ct),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ve.setValue(B,"center",Z.center),ve.setValue(B,"modelViewMatrix",Z.modelViewMatrix),ve.setValue(B,"normalMatrix",Z.normalMatrix),ve.setValue(B,"modelMatrix",Z.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Ne=K.uniformsGroups;for(let We=0,Mi=Ne.length;We<Mi;We++){const pn=Ne[We];_.update(pn,Se),_.bind(pn,Se)}}return Se}function Le(w,X){w.ambientLightColor.needsUpdate=X,w.lightProbe.needsUpdate=X,w.directionalLights.needsUpdate=X,w.directionalLightShadows.needsUpdate=X,w.pointLights.needsUpdate=X,w.pointLightShadows.needsUpdate=X,w.spotLights.needsUpdate=X,w.spotLightShadows.needsUpdate=X,w.rectAreaLights.needsUpdate=X,w.hemisphereLights.needsUpdate=X}function De(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(w,X,at){const K=bt.get(w);K.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),bt.get(w.texture).__webglTexture=X,bt.get(w.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:at,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,X){const at=bt.get(w);at.__webglFramebuffer=X,at.__useDefaultFramebuffer=X===void 0};const qe=B.createFramebuffer();this.setRenderTarget=function(w,X=0,at=0){L=w,C=X,U=at;let K=!0,Z=null,Tt=!1,Dt=!1;if(w){const It=bt.get(w);if(It.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(B.FRAMEBUFFER,null),K=!1;else if(It.__webglFramebuffer===void 0)Ct.setupRenderTarget(w);else if(It.__hasExternalTextures)Ct.rebindTextures(w,bt.get(w.texture).__webglTexture,bt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Xt=w.depthTexture;if(It.__boundDepthTexture!==Xt){if(Xt!==null&&bt.has(Xt)&&(w.width!==Xt.image.width||w.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ct.setupDepthRenderbuffer(w)}}const Gt=w.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Dt=!0);const qt=bt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?Z=qt[X][at]:Z=qt[X],Tt=!0):w.samples>0&&Ct.useMultisampledRTT(w)===!1?Z=bt.get(w).__webglMultisampledFramebuffer:Array.isArray(qt)?Z=qt[at]:Z=qt,F.copy(w.viewport),W.copy(w.scissor),Y=w.scissorTest}else F.copy(At).multiplyScalar(et).floor(),W.copy(dt).multiplyScalar(et).floor(),Y=Mt;if(at!==0&&(Z=qe),mt.bindFramebuffer(B.FRAMEBUFFER,Z)&&K&&mt.drawBuffers(w,Z),mt.viewport(F),mt.scissor(W),mt.setScissorTest(Y),Tt){const It=bt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+X,It.__webglTexture,at)}else if(Dt){const It=X;for(let Gt=0;Gt<w.textures.length;Gt++){const qt=bt.get(w.textures[Gt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Gt,qt.__webglTexture,at,It)}}else if(w!==null&&at!==0){const It=bt.get(w.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,It.__webglTexture,at)}E=-1},this.readRenderTargetPixels=function(w,X,at,K,Z,Tt,Dt,Ft=0){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It){mt.bindFramebuffer(B.FRAMEBUFFER,It);try{const Gt=w.textures[Ft],qt=Gt.format,Xt=Gt.type;if(!ut.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ut.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=w.width-K&&at>=0&&at<=w.height-Z&&(w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(X,at,K,Z,J.convert(qt),J.convert(Xt),Tt))}finally{const Gt=L!==null?bt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,Gt)}}},this.readRenderTargetPixelsAsync=async function(w,X,at,K,Z,Tt,Dt,Ft=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Dt!==void 0&&(It=It[Dt]),It)if(X>=0&&X<=w.width-K&&at>=0&&at<=w.height-Z){mt.bindFramebuffer(B.FRAMEBUFFER,It);const Gt=w.textures[Ft],qt=Gt.format,Xt=Gt.type;if(!ut.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ut.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ie=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ie),B.bufferData(B.PIXEL_PACK_BUFFER,Tt.byteLength,B.STREAM_READ),w.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Ft),B.readPixels(X,at,K,Z,J.convert(qt),J.convert(Xt),0);const oe=L!==null?bt.get(L).__webglFramebuffer:null;mt.bindFramebuffer(B.FRAMEBUFFER,oe);const _e=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ud(B,_e,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ie),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Tt),B.deleteBuffer(ie),B.deleteSync(_e),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,X=null,at=0){const K=Math.pow(2,-at),Z=Math.floor(w.image.width*K),Tt=Math.floor(w.image.height*K),Dt=X!==null?X.x:0,Ft=X!==null?X.y:0;Ct.setTexture2D(w,0),B.copyTexSubImage2D(B.TEXTURE_2D,at,0,0,Dt,Ft,Z,Tt),mt.unbindTexture()};const yn=B.createFramebuffer(),Re=B.createFramebuffer();this.copyTextureToTexture=function(w,X,at=null,K=null,Z=0,Tt=null){Tt===null&&(Z!==0?(vr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Tt=Z,Z=0):Tt=0);let Dt,Ft,It,Gt,qt,Xt,ie,oe,_e;const de=w.isCompressedTexture?w.mipmaps[Tt]:w.image;if(at!==null)Dt=at.max.x-at.min.x,Ft=at.max.y-at.min.y,It=at.isBox3?at.max.z-at.min.z:1,Gt=at.min.x,qt=at.min.y,Xt=at.isBox3?at.min.z:0;else{const Ye=Math.pow(2,-Z);Dt=Math.floor(de.width*Ye),Ft=Math.floor(de.height*Ye),w.isDataArrayTexture?It=de.depth:w.isData3DTexture?It=Math.floor(de.depth*Ye):It=1,Gt=0,qt=0,Xt=0}K!==null?(ie=K.x,oe=K.y,_e=K.z):(ie=0,oe=0,_e=0);const se=J.convert(X.format),Wt=J.convert(X.type);let he;X.isData3DTexture?(Ct.setTexture3D(X,0),he=B.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ct.setTexture2DArray(X,0),he=B.TEXTURE_2D_ARRAY):(Ct.setTexture2D(X,0),he=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,X.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,X.unpackAlignment);const te=B.getParameter(B.UNPACK_ROW_LENGTH),Se=B.getParameter(B.UNPACK_IMAGE_HEIGHT),en=B.getParameter(B.UNPACK_SKIP_PIXELS),Ue=B.getParameter(B.UNPACK_SKIP_ROWS),be=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,de.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,de.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Gt),B.pixelStorei(B.UNPACK_SKIP_ROWS,qt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xt);const ve=w.isDataArrayTexture||w.isData3DTexture,Me=X.isDataArrayTexture||X.isData3DTexture;if(w.isDepthTexture){const Ye=bt.get(w),Ne=bt.get(X),We=bt.get(Ye.__renderTarget),Mi=bt.get(Ne.__renderTarget);mt.bindFramebuffer(B.READ_FRAMEBUFFER,We.__webglFramebuffer),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Mi.__webglFramebuffer);for(let pn=0;pn<It;pn++)ve&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.get(w).__webglTexture,Z,Xt+pn),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,bt.get(X).__webglTexture,Tt,_e+pn)),B.blitFramebuffer(Gt,qt,Dt,Ft,ie,oe,Dt,Ft,B.DEPTH_BUFFER_BIT,B.NEAREST);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||w.isRenderTargetTexture||bt.has(w)){const Ye=bt.get(w),Ne=bt.get(X);mt.bindFramebuffer(B.READ_FRAMEBUFFER,yn),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Re);for(let We=0;We<It;We++)ve?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ye.__webglTexture,Z,Xt+We):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ye.__webglTexture,Z),Me?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ne.__webglTexture,Tt,_e+We):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ne.__webglTexture,Tt),Z!==0?B.blitFramebuffer(Gt,qt,Dt,Ft,ie,oe,Dt,Ft,B.COLOR_BUFFER_BIT,B.NEAREST):Me?B.copyTexSubImage3D(he,Tt,ie,oe,_e+We,Gt,qt,Dt,Ft):B.copyTexSubImage2D(he,Tt,ie,oe,Gt,qt,Dt,Ft);mt.bindFramebuffer(B.READ_FRAMEBUFFER,null),mt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Me?w.isDataTexture||w.isData3DTexture?B.texSubImage3D(he,Tt,ie,oe,_e,Dt,Ft,It,se,Wt,de.data):X.isCompressedArrayTexture?B.compressedTexSubImage3D(he,Tt,ie,oe,_e,Dt,Ft,It,se,de.data):B.texSubImage3D(he,Tt,ie,oe,_e,Dt,Ft,It,se,Wt,de):w.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Tt,ie,oe,Dt,Ft,se,Wt,de.data):w.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Tt,ie,oe,de.width,de.height,se,de.data):B.texSubImage2D(B.TEXTURE_2D,Tt,ie,oe,Dt,Ft,se,Wt,de);B.pixelStorei(B.UNPACK_ROW_LENGTH,te),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Se),B.pixelStorei(B.UNPACK_SKIP_PIXELS,en),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ue),B.pixelStorei(B.UNPACK_SKIP_IMAGES,be),Tt===0&&X.generateMipmaps&&B.generateMipmap(he),mt.unbindTexture()},this.initRenderTarget=function(w){bt.get(w).__webglFramebuffer===void 0&&Ct.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?Ct.setTextureCube(w,0):w.isData3DTexture?Ct.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?Ct.setTexture2DArray(w,0):Ct.setTexture2D(w,0),mt.unbindTexture()},this.resetState=function(){C=0,U=0,L=null,mt.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=xe._getUnpackColorSpace()}}const sv=Object.freeze(Object.defineProperty({__proto__:null,ACESFilmicToneMapping:Ro,AddEquation:Ln,AddOperation:Iu,AdditiveBlending:Ra,AgXToneMapping:uc,AlphaFormat:_c,AlwaysCompare:Gu,AlwaysDepth:Ua,AlwaysStencilFunc:Yl,ArcCurve:af,ArrayCamera:Sf,BackSide:nn,BasicDepthPacking:Uu,Box3:jn,BoxGeometry:Jn,BoxHelper:xp,BufferAttribute:fn,BufferGeometry:ze,ByteType:pc,Camera:wc,CanvasTexture:ii,CapsuleGeometry:Ic,CatmullRomCurve3:of,CineonToneMapping:cc,CircleGeometry:Sr,ClampToEdgeWrapping:Di,Clock:yf,Color:jt,ColorManagement:xe,ConeGeometry:Ji,ConstantAlphaFactor:Cu,ConstantColorFactor:Au,Controls:_p,CubeCamera:$u,CubeReflectionMapping:es,CubeRefractionMapping:ns,CubeTexture:Ac,CubeUVReflectionMapping:wr,CubicBezierCurve:Uc,CubicBezierCurve3:lf,CullFaceBack:Wl,CullFaceFront:gu,CullFaceNone:mu,Curve:$n,CurvePath:hf,CustomBlending:ac,CustomToneMapping:hc,CylinderGeometry:qn,Data3DTexture:ju,DataArrayTexture:Ec,DataTexture:Vs,DepthFormat:Ns,DepthStencilFormat:ss,DepthTexture:ko,DirectionalLight:dp,DoubleSide:Be,DstAlphaFactor:Da,DstColorFactor:Ia,EdgesGeometry:Fd,EllipseCurve:Ho,EqualCompare:Bu,EqualDepth:Fa,EquirectangularReflectionMapping:mr,EquirectangularRefractionMapping:Va,Euler:zn,EventDispatcher:Fi,ExternalTexture:Dc,ExtrudeGeometry:Pr,Float32BufferAttribute:ce,FloatType:Nn,Fog:Rc,FogExp2:Oo,FrontSide:ni,Frustum:Bo,GLSL3:jl,GreaterCompare:Vu,GreaterDepth:Oa,GreaterEqualCompare:Hu,GreaterEqualDepth:za,GridHelper:gp,Group:Ie,HalfFloatType:Cn,HemisphereLight:hp,IcosahedronGeometry:Wo,ImageUtils:qu,InstancedBufferAttribute:Zl,InstancedMesh:Cc,IntType:Co,InterleavedBuffer:tf,InterleavedBufferAttribute:Mr,KeepStencilOp:qi,Layers:zo,LessCompare:Ou,LessDepth:Na,LessEqualCompare:Sc,LessEqualDepth:ts,Light:Yo,Line:sf,LineBasicMaterial:Vo,LineCurve:Nc,LineCurve3:cf,LineSegments:Pc,LinearFilter:Rn,LinearMipmapLinearFilter:gi,LinearMipmapNearestFilter:ba,LinearSRGBColorSpace:Li,LinearToneMapping:oc,LinearTransfer:gr,MOUSE:Yf,Material:Zn,MathUtils:_o,Matrix3:le,Matrix4:ge,MaxEquation:Mu,Mesh:$t,MeshBasicMaterial:Pn,MeshDepthMaterial:_f,MeshDistanceMaterial:vf,MeshLambertMaterial:xf,MeshNormalMaterial:gf,MeshPhysicalMaterial:Ui,MeshStandardMaterial:on,MinEquation:vu,MirroredRepeatWrapping:ka,MixOperation:Du,MultiplyBlending:ql,MultiplyOperation:Ao,NearestFilter:ln,NearestMipmapLinearFilter:sr,NearestMipmapNearestFilter:Lu,NeutralToneMapping:fc,NeverCompare:zu,NeverDepth:La,NoBlending:tn,NoColorSpace:mi,NoToneMapping:xi,NormalBlending:Ki,NotEqualCompare:ku,NotEqualDepth:Ba,Object3D:Ge,ObjectSpaceNormalMap:Fu,OctahedronGeometry:Bc,OneFactor:Su,OneMinusConstantAlphaFactor:Pu,OneMinusConstantColorFactor:Ru,OneMinusDstAlphaFactor:Tu,OneMinusDstColorFactor:bu,OneMinusSrcAlphaFactor:Pa,OneMinusSrcColorFactor:Eu,OrthographicCamera:jo,PCFShadowMap:sc,PCFSoftShadowMap:rc,PMREMGenerator:To,Path:Eo,PerspectiveCamera:An,Plane:Pi,PlaneGeometry:Mn,PointLight:kc,Points:Nd,PointsMaterial:rf,PolyhedronGeometry:Cr,QuadraticBezierCurve:Fc,QuadraticBezierCurve3:zc,Quaternion:Bs,RED_GREEN_RGTC2_Format:mo,RED_RGTC1_Format:fo,REVISION:"180",RGBADepthPacking:Nu,RGBAFormat:vn,RGBAIntegerFormat:No,RGBA_ASTC_10x10_Format:ao,RGBA_ASTC_10x5_Format:io,RGBA_ASTC_10x6_Format:so,RGBA_ASTC_10x8_Format:ro,RGBA_ASTC_12x10_Format:oo,RGBA_ASTC_12x12_Format:lo,RGBA_ASTC_4x4_Format:Za,RGBA_ASTC_5x4_Format:Ja,RGBA_ASTC_5x5_Format:$a,RGBA_ASTC_6x5_Format:Ka,RGBA_ASTC_6x6_Format:Qa,RGBA_ASTC_8x5_Format:to,RGBA_ASTC_8x6_Format:eo,RGBA_ASTC_8x8_Format:no,RGBA_BPTC_Format:co,RGBA_ETC2_EAC_Format:ja,RGBA_PVRTC_2BPPV1_Format:Xa,RGBA_PVRTC_4BPPV1_Format:Wa,RGBA_S3TC_DXT1_Format:lr,RGBA_S3TC_DXT3_Format:cr,RGBA_S3TC_DXT5_Format:hr,RGBFormat:vc,RGB_BPTC_SIGNED_Format:ho,RGB_BPTC_UNSIGNED_Format:uo,RGB_ETC1_Format:qa,RGB_ETC2_Format:Ya,RGB_PVRTC_2BPPV1_Format:Ga,RGB_PVRTC_4BPPV1_Format:Ha,RGB_S3TC_DXT1_Format:or,RGFormat:Mc,RGIntegerFormat:Uo,RawShaderMaterial:mf,Ray:Rr,Raycaster:pp,RedFormat:Io,RedIntegerFormat:Lo,ReinhardToneMapping:lc,RenderTarget:Yu,RepeatWrapping:Sn,ReverseSubtractEquation:_u,RingGeometry:Xo,SIGNED_RED_GREEN_RGTC2_Format:go,SIGNED_RED_RGTC1_Format:po,SRGBColorSpace:Oe,SRGBTransfer:Ee,Scene:Qu,ShaderChunk:ue,ShaderLib:Gn,ShaderMaterial:He,Shape:Go,ShapeUtils:$i,ShortType:mc,Source:Fo,Sphere:zi,SphereGeometry:br,Spherical:mp,SplineCurve:Oc,Sprite:Pd,SpriteMaterial:ef,SrcAlphaFactor:Ca,SrcAlphaSaturateFactor:wu,SrcColorFactor:yu,StaticDrawUsage:xo,SubtractEquation:xu,SubtractiveBlending:Xl,TOUCH:jf,TangentSpaceNormalMap:Ar,Texture:sn,TorusGeometry:qo,Triangle:_n,TubeGeometry:Vc,UVMapping:dc,Uint16BufferAttribute:Tc,Uint32BufferAttribute:bc,UniformsLib:Bt,UniformsUtils:Un,UnsignedByteType:Fn,UnsignedInt101111Type:xc,UnsignedInt248Type:is,UnsignedInt5999Type:gc,UnsignedIntType:Ii,UnsignedShort4444Type:Po,UnsignedShort5551Type:Do,UnsignedShortType:Us,VSMShadowMap:Qn,Vector2:wt,Vector3:O,Vector4:Ae,WebGLCoordinateSystem:Xn,WebGLCubeRenderTarget:Ku,WebGLRenderTarget:un,WebGLRenderer:t_,WebGLUtils:Rf,WebGPUCoordinateSystem:xr,WebXRController:wa,ZeroFactor:Cs,createCanvasElement:Xu},Symbol.toStringTag,{value:"Module"})),ec=56,nc=38,e_=3.8,n_=(i=ec,t=nc)=>({x:i/ec,z:t/nc});function i_(){const i=[],t=[],e=[],n=[],s=new Set,r=(l,h,u,f,d,g,m,x,p)=>Object.freeze({id:l,label:h,x0:u,x1:f,z0:d,z1:g,pcs:m,side:x,kind:p});for(let l=0;l<5;l++){let h=-13.7+5.8*l,u=-13.7+5.8*(l+1);i.push(r("N"+(l+1),"Aula "+(l+1),h,u,-14.5,-6.5,4,"upper","classroom"),r("S"+(l+1),"Aula "+(l+6),h,u,6.5,14.5,4,"lower","classroom"))}t.push(r("WC-N","SS. HH. Mujeres",-20.4,-14.5,-14.5,-6.5,0,"upper","bathroom"),r("WC-S","SS. HH. Hombres",-20.4,-14.5,6.5,14.5,0,"lower","bathroom"));function a(l,h,u,f,d){const g=[l,h,u,f,d].map(m=>typeof m=="number"?m.toFixed(6):m).join(":");s.has(g)||(s.add(g),e.push(Object.freeze({axis:l,x0:h,z0:u,x1:f,z1:d})))}for(const l of[...i,...t]){const{x0:h,x1:u,z0:f,z1:d,side:g}=l,m=(h+u)/2,x=g==="upper"?d:f,p=g==="upper"?f:d;a("z",h,p,u,p),a("x",h,f,h,d),a("x",u,f,u,d),a("z",h,x,m-.72,x),a("z",m+.72,x,u,x),n.push(Object.freeze({id:(l.kind==="bathroom"?"bano-":"aula-")+l.id,label:l.label,x:m,z:x,side:"z",roomSide:g,kind:l.kind}))}const o=[{id:"escalera-1",name:"Escalera de emergencia A",x:-10.65*56/34,xMin:-11.75*56/34,xMax:-9.55*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20},{id:"escalera-2",name:"Escalera de emergencia B",x:10.5*56/34,xMin:9.4*56/34,xMax:11.6*56/34,zTop:-2.3*38/20,zBottom:1.72*38/20}],c=[{id:"ascensor-A",x:12.83*56/34,z:-.49*38/20,xMin:12.1*56/34,xMax:13.56*56/34,zTop:-1.15*38/20,zBottom:.18*38/20,accessZ:1.02*38/20},{id:"ascensor-B",x:13.85,z:-1,xMin:12.7,xMax:15,zTop:-2.35,zBottom:.35,accessZ:2}];return{rooms:Object.freeze(i),bathrooms:Object.freeze(t),walls:Object.freeze(e),doors:Object.freeze(n),stairs:Object.freeze(o.map(Object.freeze)),elevators:Object.freeze(c.map(Object.freeze))}}const Hs=i_(),Cf=Hs.rooms,s_=Hs.bathrooms,r_=Hs.walls,a_=Hs.doors,o_=Hs.stairs,Gc=Hs.elevators;Gc[0];function l_(){const i=[],t=[],e=[],n=[],s=new Set;function r(d,g,m,x,p){const S=[d,g,m,x,p].join(":");s.has(S)||(s.add(S),n.push({axis:d,x0:g,z0:m,x1:x,z1:p}))}const a=Object.freeze({w:1.9,A:{x0:-10.2,x1:-8.3,zStart:-2.45},B:{z0:-6.4,z1:-4.5,xEnd:-13.3},C:{x0:-13.3,x1:-11.4},D:{z0:-10.2,z1:-8.3,xEnd:-19.8},back:-15.3,divider:-15.4,left:-21.2,right:-8}),o=a.D.z0,c=[{id:"S110",label:"Laboratorio 110",sign:"LAB. 110",x0:a.divider,x1:a.right,doorX:(a.C.x0+a.C.x1)/2,aforo:25},{id:"S210",label:"Salón 210",sign:"SALÓN 210",x0:a.left,x1:a.divider,doorX:-18,aforo:20}];for(const d of c)i.push({id:d.id,label:d.label,x0:d.x0,x1:d.x1,z0:a.back,z1:o,pcs:4,side:"upper",kind:"classroom",aforo:d.aforo}),r("z",d.x0,a.back,d.x1,a.back),r("x",d.x0,a.back,d.x0,o),r("x",d.x1,a.back,d.x1,o),r("z",d.x0,o,d.doorX-.72,o),r("z",d.doorX+.72,o,d.x1,o),e.push({id:"p1-"+d.id,label:d.label,sign:d.sign,aforo:d.aforo,x:d.doorX,z:o,side:"z",roomSide:"upper",kind:"classroom"});t.push({id:"WC1",label:"SS. HH. Hombres",x0:-21.1,x1:-16,z0:2.6,z1:7.6,pcs:0,side:"lower",kind:"bathroom"}),t.push({id:"WC2",label:"SS. HH. Mujeres",x0:-21.1,x1:-16,z0:8,z1:13,pcs:0,side:"lower",kind:"bathroom"});const l=[{id:"escalera-1",name:"Escalera A",x:-11.3,xMin:-12.15,xMax:-10.45,zTop:1.5,zBottom:6.2},{id:"escalera-2",name:"Escalera B",x:-9.2,xMin:-10.05,xMax:-8.35,zTop:1.5,zBottom:6.2}],h=Gc.map(d=>({...d}));return{rooms:i,bathrooms:t,doors:e,walls:n,stairs:l,elevators:h,atrium:{x0:-7.4,x1:11.2,z0:-4.6,z1:4.6},corridor:{x0:-21.4,x1:-7.4,z0:-2.45,z1:.95,crossX:-14.4},zigzag:a}}const pi=l_(),c_=(i=1)=>i===0?pi.rooms:Cf;function rv(i=1,t=1,e=1){const n=[];for(const s of c_(e).filter(r=>r.pcs)){const r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;for(const o of[-1.35,1.05])for(const c of e===0?[-1.6,1.6]:[-1.25,1.25])n.push({x:(r+c)*i,z:(a+o)*t,room:s.id})}return n}const Ut=pi.atrium,wn=10.2;function Yn(i,t,e,{lit:n=!0,repeat:s}={}){const r=document.createElement("canvas");r.width=i,r.height=t,e(r.getContext("2d"),i,t);const a=new ii(r);return a.colorSpace=Oe,a.anisotropy=8,s&&(a.wrapS=a.wrapT=Sn,a.repeat.set(...s)),n?new Pn({map:a,toneMapped:!1,side:Be}):new on({map:a,roughness:.8,side:Be})}function Wc(i,t,e,n,s,r){let a=7;const o=()=>(a=a*16807%2147483647)/2147483647;for(let c=0;c<n;c++)i.fillStyle=s[c%s.length],i.fillRect(o()*t,o()*e,r*(.5+o()),r*(.5+o()))}function ui(i,t){return Yn(256,256,(e,n,s)=>{e.fillStyle=i,e.fillRect(0,0,n,s),Wc(e,n,s,1500,["#00000016","#ffffff12","#0000000c"],3)},{lit:!1,repeat:t})}function Fl(i,t,e){return Yn(256,256,(n,s,r)=>{n.fillStyle=i,n.fillRect(0,0,s,r),Wc(n,s,r,420,["#8d867a22","#ffffff30"],2);for(let a=0;a<70;a++)n.fillStyle="#8b857b1a",n.fillRect(a*67%s,a*37%r,2,22+a%5*7);n.strokeStyle=t,n.lineWidth=2;for(let a=0;a<=2;a++)n.beginPath(),n.moveTo(a*128,0),n.lineTo(a*128,r),n.moveTo(0,a*128),n.lineTo(s,a*128),n.stroke()},{lit:!1,repeat:e})}function Pf(i,t,e,n,s="#10295c"){i.fillStyle=s,i.beginPath();for(let r=0;r<6;r++){const a=Math.PI/3*r,o=t+n*Math.cos(a),c=e+n*Math.sin(a);r?i.lineTo(o,c):i.moveTo(o,c)}i.closePath(),i.fill(),i.strokeStyle="#fff",i.lineWidth=n*.17,i.lineCap="square",i.beginPath(),i.moveTo(t+n*.45,e-n*.34),i.lineTo(t-n*.3,e-n*.34),i.lineTo(t-n*.42,e-n*.05),i.lineTo(t+n*.42,e+n*.05),i.lineTo(t+n*.3,e+n*.34),i.lineTo(t-n*.45,e+n*.34),i.stroke()}function Zi(i,t,e,n,s,r){t.forEach((a,o)=>i.fillText(a,e,n+o*s,r))}function lu(i,t,e){const s=Math.round(512*e/t);return Yn(512,s,r=>{const a=i==="idiomas",o=s*.58;r.fillStyle=a?"#5aa9d6":"#17306f",r.fillRect(0,0,512,o),r.fillStyle="#f4f5f6",r.fillRect(0,o,512,s-o),r.strokeStyle="#fff",r.lineWidth=11,r.lineJoin="round";const c=s*.19;if(a){r.strokeRect(150,c-135,105,75),r.strokeRect(255,c-155,105,75);for(const l of[170,342])r.beginPath(),r.arc(l,c,43,0,Math.PI*2),r.stroke(),r.beginPath(),r.moveTo(l-55,c+135),r.lineTo(l-45,c+70),r.lineTo(l+45,c+70),r.lineTo(l+55,c+135),r.stroke()}else r.strokeRect(165,c-70,182,128),r.beginPath(),r.moveTo(165,c+20),r.lineTo(347,c+20),r.moveTo(256,c+58),r.lineTo(256,c+105),r.moveTo(205,c+108),r.lineTo(307,c+108),r.stroke();r.textAlign="center",r.textBaseline="middle",a?(r.font="900 76px Arial",r.fillStyle="#fff",Zi(r,["+","SÚMALE","VALOR"],512/2,s*.34,s*.028,470),r.fillStyle="#10295c",Zi(r,["A TU","CARRERA"],512/2,s*.424,s*.028,470)):(r.font="900 56px Arial",r.fillStyle="#fff",Zi(r,["LA","TECNOLOGÍA","QUE MUEVE","AL MUNDO"],512/2,s*.335,s*.025,470),r.fillStyle="#78c4ef",Zi(r,["ESTÁ EN","NUESTRAS","MANOS"],512/2,s*.435,s*.025,470)),r.fillStyle="#22345c",r.fillRect(75,s*.607,362,4),r.fillRect(75,s*.775,362,4),r.textAlign="left",r.fillStyle="#10203f",r.font=`900 ${a?60:52}px Arial`,Zi(r,a?["CENTRO DE","IDIOMAS"]:["ESCUELA","DE","TECNOLOGÍAS","DE LA","INFORMACIÓN"],60,a?s*.675:s*.637,s*(a?.03:.027),420),Pf(r,116,s*.84,54),r.fillStyle="#1778a8",r.font="800 54px Arial",r.fillText(a?"IDIOMAS_":"ETI_",195,s*.823,270),r.fillStyle="#10295c",r.fillText("SENATI",195,s*.852,270),r.font="23px Arial",r.fillText(a?"Centro de Idiomas":"Escuela de Tecnologías de la Información",195,s*.877,280),r.textAlign="center",r.font="32px Arial",r.fillStyle="#22345c",r.fillText("www.senati.edu.pe",512/2,s*.955,450)})}function ke(i,t,e,{bg:n="#1251a8",fg:s="#fff",size:r=.55,weight:a=800}={}){const c=Math.max(64,Math.round(768*t/i));return Yn(768,c,l=>{l.fillStyle=n,l.fillRect(0,0,768,c),l.fillStyle=s,l.textAlign="center",l.textBaseline="middle";const h=c/e.length;l.font=`${a} ${Math.round(h*r)}px Arial`,e.forEach((u,f)=>l.fillText(u,768/2,h*(f+.53),744))})}function Ci(){return Yn(512,320,(i,t,e)=>{i.fillStyle="#eef1f0",i.fillRect(0,0,t,e),i.fillStyle="#1b4a8c",i.fillRect(0,0,t,34);for(let n=0;n<10;n++){const s=18+n%5*98,r=52+Math.floor(n/5)*132;i.fillStyle="#fff",i.fillRect(s,r,82,112),i.fillStyle=n%3?"#4c83b8":"#c7a55a",i.fillRect(s+7,r+8,68,34),i.fillStyle="#8993a0";for(let a=0;a<6;a++)i.fillRect(s+7,r+52+a*9,50+a*13%18,3)}})}function zl(i,t,e){return Yn(256,Math.round(256*t/i),(n,s,r)=>{n.fillStyle=e?"#10131c":"#f5f6f7",n.fillRect(0,0,s,r),Pf(n,52,r*.55,30,e?"#2b69b8":"#10295c"),n.textAlign="left",n.textBaseline="middle",n.font="800 40px Arial",n.fillStyle="#3aa0d8",n.fillText("ETI_",94,r*.55-22),n.fillStyle=e?"#fff":"#10295c",n.fillText("SENATI",94,r*.55+20,150),n.font="15px Arial",n.fillText("Escuela de Tecnologías",94,r*.55+54,150),n.fillText("de la Información",94,r*.55+73,150)})}function cu(i,t){return Yn(256,Math.round(256*t/i),(e,n,s)=>{["#241a4e","#5a2a52","#c2551f","#8a3a55","#4b1d6e","#2a1247"].forEach((r,a)=>{e.fillStyle=r,e.fillRect(0,a*s/6,n,s/6+1)}),e.fillStyle="#fff",e.fillRect(55,12,146,40),e.fillStyle="#10295c",e.textAlign="center",e.textBaseline="middle",e.font="800 24px Arial",e.fillText("SENATI",n/2,33),e.fillStyle="#fff",e.font="900 43px Arial",Zi(e,["DALE","PLAY","A TU AVENTURA","DIGITAL"],n/2,s*.17,44,236),e.fillStyle="#ffd23f",e.font="900 31px Arial",Zi(e,["VACACIONES","TECNOLÓGICAS"],n/2,s*.67,36,236),e.fillStyle="#fff",e.fillRect(n/2-34,s*.79,68,68),e.fillStyle="#111";for(let r=0;r<30;r++)e.fillRect(n/2-28+r*23%52,s*.79+7+r*17%52,7,7)})}function h_({parent:i,levelHeight:t,levels:e,X:n,Z:s,floorWallBoxes:r,put:a,mat:o}){const c=new Ie;c.name="Hall central SENATI · primer piso según fotos",i.add(c);const l=t*e;r[0];const h=(_,v,N,H,tt,q,j)=>a(c,n(v-_),H-N,s(q-tt),n((_+v)/2),(N+H)/2,s((tt+q)/2),j,!1),u=(_,v,N,H,tt)=>r[_].push({x0:n(v),x1:n(N),z0:s(H),z1:s(tt)}),f=(_,v,N,H,tt,q,j)=>{h(_,v,N,H,tt,q,j),u(0,_,v,tt,q)},d={"-x":-Math.PI/2,"+x":Math.PI/2,"-z":Math.PI,"+z":0};function g(_,v,N,H,tt,q,j,Et){const Ot=_[1]==="x"?s(1):n(1),ne=new $t(new Mn(tt*Ot,q),j);return ne.position.set(n(v),N,s(H)),ne.rotation.y=d[_],Et&&(ne.name=Et),c.add(ne),ne}const m=new Pn({color:16645360,toneMapped:!1}),x=o("#e9eae6",.88),p=o("#ece9df",.9),S=o("#1750a4",.62),y=o("#132e63",.7),M=o("#a5262a",.55,.2),I=o("#8f989e",.42,.5),C=o("#202429",.55,.25),U=o("#dfe3e4",.4,.3),L=o("#8c3a28",.65),E=o("#4a4f55",.8),b=new on({color:12572380,roughness:.18,metalness:.15,transparent:!0,opacity:.5,depthWrite:!1}),F=new on({color:13622493,roughness:.7,emissive:3161150}),W=new on({color:15986650,roughness:.9,emissive:6972752}),Y=ui("#7d6c5c",[3,7]),it=ui("#8b7a69",[8,1]),st=ui("#7f8b8d",[1,8]),ct=ui("#aa9a83",[5,2]),St=ui("#8e8a82",[1,2]),et=Fl("#bcb9b1","#8f8c84",[28,18]);function ft(_,v,N,H,tt,q){const j=new $t(new Mn(n(v-_),s(H-N)),tt);j.rotation.x=-Math.PI/2,j.position.set(n((_+v)/2),q,s((N+H)/2)),c.add(j)}ft(-21.43,23.8,-15,13.5,et,.081),ft(-7.4,Ut.x1,5.35,wn,Fl("#ae9a80","#877560",[18,5]),.084);const yt=t-.09,At=(_,v,N,H,tt=p)=>f(_,v,0,yt,N,H,tt),dt=pi.zigzag;At(-21.43,dt.A.x0,-2.57,-2.45,ct),At(dt.A.x1,-7.65,-2.57,-2.45,ct),At(-21.43,-16.06,.95,1.07,S),At(-12.74,-7.65,.95,1.07,p),h(-12.74,-7.65,0,1.05,.935,.95,S);const Mt=.12,zt=(_,v,N,H,tt=p)=>At(_,v,N,H,tt);zt(dt.A.x0-Mt,dt.A.x0,dt.B.z1,-2.45),zt(dt.A.x1,dt.A.x1+Mt,dt.B.z0-Mt,-2.45),zt(dt.C.x0-Mt,dt.A.x0,dt.B.z1,dt.B.z1+Mt),zt(dt.C.x1,dt.A.x1,dt.B.z0-Mt,dt.B.z0),zt(dt.C.x0-Mt,dt.C.x0,dt.D.z1,dt.B.z1),zt(dt.C.x1,dt.C.x1+Mt,dt.D.z0,dt.B.z0),zt(dt.D.xEnd-Mt,dt.C.x0,dt.D.z1,dt.D.z1+Mt),zt(dt.D.xEnd-Mt,dt.D.xEnd,dt.D.z0,dt.D.z1+Mt);for(const _ of pi.doors){const v=_.id==="p1-S110";g("+z",_.x,2.76,_.z+.075,1.15,.42,ke(1.15,.42,[_.sign||_.label.toUpperCase()]),"Rótulo "+_.label),g("+z",_.x-.95,1.9,_.z+.07,.34,.3,ke(.34,.3,["AFORO",String(_.aforo)],{bg:"#142a78",size:.32}),"Aforo "+_.label),v&&g("+z",_.x-.95,1.55,_.z+.07,.34,.18,ke(.34,.18,["ETI Lab. 110"],{bg:"#4a6fa8",size:.4}),"Placa ETI Laboratorio 110")}{const _=pi.doors[0].x,v=pi.doors[0].z;h(_-.76,_+.76,2.38,2.5,v-.07,v+.07,U);for(const N of[_-.76,_,_+.76])h(N-.035,N+.035,0,2.5,v-.07,v+.07,U)}{const v=dt.D.z1;h(-16.2-.5,-16.2+.5,0,2.2,v-.035,v,o("#8d9195",.55,.2)),g("-z",-16.2+.2,1.55,v-.04,.3,.42,ke(.3,.42,["PROHIBIDO","EL INGRESO"],{bg:"#fff",fg:"#b01820",size:.3}),"Cartel prohibido"),g("-z",-16.2-.2,1.2,v-.04,.34,.28,ke(.34,.28,["AFORO","4"],{bg:"#142a78",size:.32}),"Aforo cuarto técnico")}{const _=dt.D.xEnd,v=(dt.D.z0+dt.D.z1)/2;h(_+.005,_+.05,0,2.15,v-.45,v+.45,U),h(_+.045,_+.06,.1,2.08,v-.38,v+.38,F)}g("-x",dt.A.x1-.01,1.9,-3.6,.5,.7,ke(.5,.7,["+","CAMILLA"],{bg:"#17824a",size:.3}),"Señal de camilla"),g("+z",-15,2.76,dt.D.z0+.075,.95,.28,ke(.95,.28,["► SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA"),g("+z",dt.A.x1-.9,1.72,dt.B.z0+.01,1.1,.8,Ci(),"Panel de avisos (zigzag)"),h(dt.A.x0+.1,dt.A.x0+.19,3,3.09,dt.B.z1,-2.45,M),h(dt.C.x0,dt.A.x0,3,3.09,dt.B.z1-.19,dt.B.z1-.1,M),h(dt.C.x0+.1,dt.C.x0+.19,3,3.09,dt.D.z1,dt.B.z1,M),h(dt.D.xEnd,dt.C.x0,3,3.09,dt.D.z1-.19,dt.D.z1-.1,M);for(const[_,v]of[[.95,4.4],[5.6,9.8],[11,13.5]])At(-16.06,-15.94,_,v);for(const[_,v]of[[1.07,6.4],[7.8,13.5]])At(-12.86,-12.74,_,v);At(-16.06,-12.74,13.5,13.62),g("-z",-14.4,1.75,13.485,1.5,1,Ci());for(const _ of[4.4,9.8,6.4]){const v=_===6.4?-12.8:-16,N=_===6.4?1.4:1.2;h(v-.09,v+.09,2.5,yt,_,_+N,p);for(const H of[_,_+N])h(v-.1,v+.1,0,2.5,H-.045,H+.045,S)}g("-x",-12.875,2.85,7.1,1.35,.5,ke(1.35,.5,["ESCALERAS"],{bg:"#187347"}),"Puerta de las escaleras"),h(-12.97,-12.89,.02,2.42,7.84,9.1,o("#b9c4c9",.5,.3)),At(-12.86,-7.65,7.8,7.92),At(-7.65,-7.4,4.6,7.92,Y);for(const _ of pi.stairs)for(const v of[_.xMin-.08,_.xMax+.08])f(v-.05,v+.05,0,1.1,_.zTop,_.zBottom,o("#d5d9da",.8));const Lt=o("#f6f7f4",.3),rt=Fl("#bcd3d6","#8fadb3",[4,4]);for(const _ of pi.bathrooms){const v=_.id==="WC1",N=(_.z0+_.z1)/2;ft(_.x0,_.x1,_.z0,_.z1,rt,.086),At(_.x0-.12,_.x0,_.z0,_.z1),At(_.x0,-16.06,_.z0-.06,_.z0+.06),At(_.x0,-16.06,_.z1-.06,_.z1+.06);for(const tt of[_.z0+.65,_.z1-.65])f(_.x0+.2,_.x0+.85,.1,.52,tt-.24,tt+.24,Lt),h(_.x0+.05,_.x0+.24,.4,.95,tt-.26,tt+.26,Lt);f(_.x0,_.x0+1.6,0,2,N-.05,N+.05,o("#cdd7da",.7));for(const tt of[-18.2,-17.1])f(tt-.3,tt+.3,.78,.92,_.z0+.06,_.z0+.5,Lt),g("+z",tt,1.65,_.z0+.075,.62,.7,o("#9fc0cc",.12,.7));const H=v?5:10.4;g("+x",-15.925,2.76,H,1.3,.42,ke(1.3,.42,[v?"♂  HOMBRES":"♀  MUJERES"],{bg:v?"#1251a8":"#9b2c63"}),"SS. HH. "+(v?"Hombres":"Mujeres")),g("+x",-15.925,1.6,H-.92,.34,.5,ke(.34,.5,["SS.","HH."],{bg:"#fff",fg:"#10295c"}))}for(const[_,v,N]of[[-9.25,-1.7,"◄ LAB. 110 · SALÓN 210"],[-14.4,.2,"ESCALERAS · SS. HH. ►"]])g("-x",_,2.98,v,1.75,.34,ke(1.75,.34,[N]),N);h(-20.55,-20.3,2.78,yt,-2.45,.95,S),g("-x",-20.57,3.22,-.75,2.6,.72,ke(2.6,.72,["SENATI"],{size:.9,weight:900}),"Letrero interior SENATI"),f(-19.4,-18.55,0,1.02,-2.45,-2.08,S),h(-19.42,-18.53,.5,.56,-2.1,-2.05,y);for(const _ of[-17.5,-11.4])h(_-.52,_+.52,.02,2.42,-2.45,-2.4,U),h(_-.45,_+.45,.1,2.34,-2.4,-2.385,o("#b7c3c5",.6)),h(_+.26,_+.34,1.1,1.16,-2.385,-2.34,I);h(-16.72,-16.52,.55,1.18,-2.45,-2.28,M),f(-17.05,-16.55,0,yt,.62,.95,ct),g("-z",-18.15,1.72,.935,1.35,1.15,Ci()),g("-z",-20,1.65,.935,.72,1,ke(.72,1,["AVISOS","SEGURIDAD","Y SALUD"],{bg:"#fff",fg:"#10295c",size:.36})),g("-z",-10.1,1.72,.92,1.7,1.1,Ci());for(const _ of[-2.2,.65]){h(-21.2,-7.6,3.36,3.45,_,_+.09,M);for(let v=-20;v<-8;v+=2.4)h(v,v+.07,3.36,yt,_-.02,_+.11,M)}h(-21,-7.7,3.5,3.56,.2,.32,I);for(const _ of[-19,-16.9,-14.4,-11.8,-9.4])h(_-.12,_+.12,3.59,3.63,-1.35,-.15,m);for(const _ of[3,10])h(-15,-13.8,3.59,3.63,_-.1,_+.1,m);for(const[_,v]of[[-9.25,-3.6],[-9.25,-5.45],[-11.5,-5.45],[-12.35,-7.4],[-12.35,-9.1],[-14.5,-9.25],[-17.3,-9.25]])h(_-.3,_+.3,3.59,3.63,v-.1,v+.1,m);const lt=Ut.x0-.25;h(lt,Ut.x0,0,l-.05,Ut.z0,-2.45,Y),h(lt,Ut.x0,0,l-.05,.95,Ut.z1,Y),h(lt,Ut.x0,3.12,l-.05,-2.45,.95,Y),u(0,lt,Ut.x0,Ut.z0,-2.45),u(0,lt,Ut.x0,.95,Ut.z1),f(lt,Ut.x0,0,yt,Ut.z1,4.6,Y),f(lt,Ut.x0,0,yt,7.92,wn,Y),f(lt,Ut.x0,0,yt,-wn,Ut.z0,Y),f(Ut.x0,-6.55,0,l-.7,1.35,3.85,st);for(const _ of[6.4,19.4])g("+x",-6.53,_,2.6,.62,.46,ke(.62,.46,["▤▤▤","▤▤▤"],{bg:"#e4e7e6",fg:"#69747a"}),"Rejilla de ventilación");g("+x",Ut.x0+.02,3.36,-.75,1.25,.36,ke(1.25,.36,["SALIDA  ►"],{bg:"#e9f5ec",fg:"#15743f"}),"Letrero SALIDA");const Rt=(_,v,N,H,tt,q)=>{f(_-.06,_,.12,H+.12,v-N/2,v+N/2,C),g("+x",_+.006,H/2+.12,v,N,H,tt,q),u(0,_-.25,_+.06,v-N/2,v+N/2),h(_-.28,_+.14,.08,.13,v-N/2,v+N/2,I)};Rt(-6.15,4.35,.86,2.15,zl(.86,2.15,!1),"Roll-up ETI SENATI"),Rt(-6.15,3.18,.9,2.2,cu(.9,2.2),"Roll-up Dale play 1"),Rt(-6.15,2.16,.9,2.2,cu(.9,2.2),"Roll-up Dale play 2"),g("+x",Ut.x0+.02,1.72,5.75,1.3,1.05,Ci()),h(Ut.x0,Ut.x0+.015,1.1,2.35,1.02,1.34,m),g("+x",Ut.x0+.02,2.65,1.16,.3,.34,ke(.3,.34,["S"],{bg:"#17824a",size:.75}));const pt=Ut.x1,Pt=Ut.x1+.28,kt=-.45,re=.85;h(pt,Pt,0,l-.05,Ut.z0,kt,Y),h(pt,Pt,0,l-.05,re,Ut.z1,Y),h(pt,Pt,2.55,l-.05,kt,re,Y),u(0,pt,Pt,Ut.z0,kt),u(0,pt,Pt,re,Ut.z1);for(const _ of[kt,re])h(pt-.035,pt+.1,0,2.55,_-.05,_+.05,U);for(const _ of[4.75,6.95,9.15,11.35,13.55,15.75,18.2,20.6])h(pt-.07,pt,_-.62,_+.62,-.31,.71,U),h(pt-.085,pt-.07,_-.52,_+.52,-.21,.61,W),h(pt-.095,pt-.085,_-.52,_-.46,-.21,.61,I),h(pt-.1,pt-.09,_+.2,_+.46,.2,.52,m),h(pt-.05,pt,_+.9,_+1.04,-.36,.76,U);g("-x",pt-.09,11.25,-2.4,2.65,13.6,lu("idiomas",2.65,13.6),"Cartel Centro de Idiomas"),g("-x",pt-.09,10.85,2.8,2.65,13.4,lu("eti",2.65,13.4),"Cartel Escuela de Tecnologías de la Información"),h(pt-.26,pt-.12,3.25,3.38,-wn+.2,wn-.2,M);for(let _=-9;_<10;_+=1.65)h(pt-.2,pt,3.2,3.43,_,_+.08,M);const B=ke(.9,1.75,["Coca-Cola","▮ ▮ ▮","▮ ▮ ▮"],{bg:"#c5141c",size:.27});f(pt-.68,pt-.02,0,2.05,-3.55,-2.55,o("#b8161d",.5)),g("-x",pt-.69,1.08,-3.05,.88,1.82,B,"Máquina Coca-Cola"),f(pt-.68,pt-.02,0,2.05,-2.45,-1.4,C),g("-x",pt-.69,1.12,-1.93,.92,1.7,ke(.92,1.7,["● ■ ● ■","■ ● ■ ●","● ■ ● ■","■ ● ■ ●","▁▁▁▁"],{bg:"#17191d",fg:"#e0b04c",size:.45}),"Máquina de snacks"),g("-x",pt-.015,1.7,-4.05,.85,1.05,Ci()),["#eef0ee","#177a42","#1759b0","#1c1f24"].forEach((_,v)=>{const N=1.14+v*.37;f(pt-.52,pt-.14,.08,.88,N,N+.31,o(_,.65)),h(pt-.54,pt-.13,.88,.95,N-.01,N+.32,E),g("-x",pt-.528,.52,N+.155,.19,.2,ke(.19,.2,["♻"],{bg:_,fg:v?"#fff":"#26603c",size:.9}))}),g("-x",pt-.02,1.2,1.87,1.55,.24,ke(1.55,.24,["PUNTO ECOLÓGICO"],{bg:"#132e63"})),f(pt-.55,pt-.1,0,1.45,2.68,3.14,o("#16806d",.6)),g("-x",pt-.56,1.16,2.91,.4,.45,ke(.4,.45,["♻"],{bg:"#5aa646",size:.8})),f(pt-.35,pt-.24,.08,2.05,3.22,3.86,C),g("-x",pt-.36,1.06,3.54,.64,1.96,zl(.64,1.96,!0),"Roll-up negro ETI"),g("-x",pt-.02,1.68,4.22,.68,1.55,Ci());function gt(_){const v=_*wn,N=_>0?"-z":"+z";f(Ut.x0,Ut.x1,0,yt,Math.min(v,v+_*.14),Math.max(v,v+_*.14),p);const H=v-_*.025,tt=(q,j,Et,Ot,ne,ae=.05)=>h(q,j,Et,Ot,Math.min(H,H-_*ae),Math.max(H,H-_*ae),ne);for(let q=Ut.x0+.15,j=0;q<Ut.x1-1.5;q+=1.55,j++)j%5===3?tt(q+.12,q+1.43,0,2.38,W,.02):(tt(q+.06,q+1.49,.08,.98,o("#dfe3dd",.85),.02),tt(q+.06,q+1.49,1.05,2.34,b,.025),tt(q+.75,q+.79,1.02,2.36,U,.05)),tt(q-.045,q+.045,0,2.45,S,.07),tt(q,q+1.55,1,1.06,U,.055);tt(Ut.x0,Ut.x1,2.42,2.72,S,.11),tt(Ut.x0,Ut.x1,2.72,yt,x,.03);for(const q of[-5.2,1.1,7.4])g(N,q,1.72,v-_*.12,1.05,.72,Ci());for(const q of[-2.6,4.9]){const j=_*(wn-.58);for(let Et=0;Et<4;Et++){const Ot=q+Et*.55;h(Ot,Ot+.49,.43,.5,j-.24,j+.24,C),h(Ot,Ot+.49,.54,.98,j+_*.22-.035,j+_*.22+.035,C)}for(const Et of[q+.1,q+2.06])h(Et,Et+.07,.08,.43,j-.2,j+.2,I);h(q,q+2.14,.34,.4,j-.04,j+.04,I),u(0,q,q+2.14,j-.28,j+.28)}for(const q of[-3.5,8.1]){const j=_*(wn-.4);f(q-.17,q+.17,0,.9,j-.17,j+.17,o("#5d3f2c",.7)),h(q-.15,q+.15,.92,1.34,j-.15,j+.15,new on({color:7127272,transparent:!0,opacity:.7}))}for(const q of[-6.9,2.9])h(q,q+.2,.85,1.45,Math.min(H,H-_*.2),Math.max(H,H-_*.2),M);g(N,0,2.92,v-_*.16,.95,.28,ke(.95,.28,["◄ SALIDA"],{bg:"#e9f5ec",fg:"#15743f"}))}gt(1),gt(-1);for(const[_,v]of[[Ut.z1,wn],[-wn,Ut.z0]])f(pt,Pt,0,yt,_,v,Y);f(-5.6,8.2,0,.43,4.82,5.34,y),h(-5.62,8.22,.43,.5,4.76,5.4,o("#1c2d52",.65)),h(-5.6,8.2,.1,.19,4.74,4.82,S);for(const[_,v]of[[-5.9,6.5],[-4.6,6.5],[-4.6,7.7]])f(_-.06,_+.06,0,1.02,v-.06,v+.06,C);h(-5.9,-4.6,.91,.96,6.485,6.515,C),h(-4.615,-4.585,.91,.96,6.5,7.7,C),f(-6.75,-6.45,.1,1.7,6.3,6.9,I);for(let _=0;_<4;_++)h(-6.45,-6.43,.35+_*.34,.62+_*.34,6.35,6.85,S);const ht=Ut.x0,ut=Ut.x1,mt=(ht+ut)/2,xt=(_,v,N,H,tt=0,q=.12,j=ht,Et=ut)=>{const Ot=_*Ut.z1,ne=Ot-_*tt,ae=Ot+_*q;h(j,Et,v,N,Math.min(ne,ae),Math.max(ne,ae),H)},bt=[ht+.2,mt,ut-.2];function Ct(_,v,N,H,tt,q){xt(_,v,N,q,.02,.03);const j=(ut-ht)/H;for(let Et=0;Et<=H;Et++){const Ot=Math.min(ut-.08,ht+Et*j);xt(_,v,N,tt,.09,0,Ot,Ot+.08)}for(const Et of[v,N-.07])xt(_,Et,Et+.07,tt,.1,0)}function Kt(_,v){xt(_,v+.98,v+1.05,I,.07,0),xt(_,v+.55,v+.59,I,.06,-.01);for(let N=ht+.1;N<ut;N+=1.15)xt(_,v,v+1,I,.06,-.01,N,N+.045)}xt(1,3.12,3.92,x,.1),xt(1,2.94,3.05,M,.3,-.18);for(let _=ht+.9;_<ut;_+=2.5){xt(1,2.98,3.2,M,.3,0,_,_+.07);const v=new $t(new br(.15,12,8),m);v.position.set(n(_+.7),3.5,s(Ut.z1-.2)),c.add(v)}Ct(1,3.95,4.28,14,U,F),xt(1,4.3,5.12,S,.34),Kt(1,5.12),xt(1,6.5,6.57,M,.05,0);for(let _=ht+1.2;_<ut;_+=2.8){const v=new $t(new br(.14,10,8),o("#f3f4f2",.4));v.position.set(n(_),6.75,s(Ut.z1-.1)),c.add(v)}xt(1,6.9,7.62,S,.16),xt(1,7.62,8.02,x,.12),Ct(1,8.05,9.25,12,U,F),xt(1,9.3,10.05,it,.2),xt(1,10.7,11.55,it,.28),Ct(1,12.15,13.55,16,L,b);for(let _=ht+.8;_<ut;_+=2.35)xt(1,12.55,13.15,x,.04,-.01,_,_+.48);xt(1,13.6,14.4,it,.22),xt(1,14.9,15.75,it,.34),Kt(1,15.75),xt(1,18.55,19.5,it,.26),Kt(1,19.5),xt(1,22,22.65,it,.2);for(let _=ht+2;_<ut;_+=3.6)xt(1,18.3,18.38,m,0,.2,_,_+1.3);xt(-1,3.15,3.98,x,.14);for(const _ of[mt-2.5,mt+2.5])xt(-1,3.4,3.68,m,.2,-.13,_,_+.34);xt(-1,3.98,4.62,S,.3),xt(-1,4.62,6.82,x,.2),xt(-1,6.82,6.96,E,.34);for(let _=0;_<6;_++){const v=(ut-ht)/6,N=ht+_*v+.26,H=N+v-.52;xt(-1,5.1,6.28,F,.225,-.2,N,H);for(const tt of[N,(N+H)/2,H])xt(-1,5.06,6.32,U,.25,-.2,tt-.035,tt+.035)}for(const _ of[8.2,12,15.8,19.55])xt(-1,_-.85,_+.12,it,.22),xt(-1,_+.75,_+.98,it,.12),_===12||_===19.55?Kt(-1,_+.12):Ct(-1,_+1.55,_+2.55,12,U,F);xt(-1,22.1,22.7,it,.2);for(const _ of[-1,1])for(const v of bt)xt(_,7.95,l-.1,it,.42,-.02,v-.19,v+.19);for(const _ of bt)xt(1,5.12,7.95,S,.14,0,_-.17,_+.17);h(ht,-3.1,2.62,3.14,Ut.z0-1.7,Ut.z0+.75,S),h(ht,-3.12,3.14,4.92,Ut.z0+.68,Ut.z0+.72,b),h(-3.14,-3.12,3.14,4.92,Ut.z0-.2,Ut.z0+.72,b);for(let _=ht+.1;_<=-3.1;_+=.7)h(_,_+.05,3.14,4.92,Ut.z0+.7,Ut.z0+.76,U);for(const _ of[3.14,4.1,4.9])h(ht,-3.09,_,_+.06,Ut.z0+.7,Ut.z0+.76,U);h(ht,-3.05,4.96,5.08,Ut.z0-.2,Ut.z0+.82,x);for(const _ of[-.9,6.1])f(_-.16,_+.16,0,yt,Ut.z0-.2,Ut.z0+.14,S),_>0&&f(_-.58,_-.16,0,yt,Ut.z0-.2,Ut.z0+.14,St);for(const _ of[-1,1]){for(let v=ht+1.4;v<ut;v+=2.3)h(v,v+.16,3.42,yt,Math.min(_*4.75,_*wn),Math.max(_*4.75,_*wn),St);for(const v of[6.4,8.3])h(ht,ut,3.5,yt,_*v-.08,_*v+.08,St);for(let v=ht+2.2;v<ut-1;v+=4.6)for(const N of[5.7,9.1])h(v,v+1.35,3.37,3.42,_*N-.07,_*N+.07,m)}const Zt=new Pn({color:15332340,side:Be,toneMapped:!1});h(ht,ut,l-.12,l-.09,-2.15,2.15,Zt);for(let _=ht;_<=ut;_+=2.325)h(_-.045,_+.045,l-.2,l-.12,-2.15,2.15,S);for(const _ of[-2.15,0,2.15])h(ht,ut,l-.2,l-.12,_-.05,_+.05,I);for(const _ of[-1,1]){h(ht,ut,l-.35,l-.08,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it);for(let v=ht+1;v<ut;v+=2.1)h(v,v+.18,l-.58,l-.35,Math.min(_*2.2,_*4.6),Math.max(_*2.2,_*4.6),it)}for(let _=1;_<e;_++){for(const v of[Ut.z0,Ut.z1])u(_,lt,Pt,v-.14,v+.14);u(_,lt,Ut.x0,Ut.z0,Ut.z1),u(_,Ut.x1,Pt,Ut.z0,Ut.z1)}c.userData.visualRevision="ATRIO-R3";const P=ui("#796253",[4,8]),T=ui("#6b5d50",[8,2]),$=ui("#8d999a",[2,9]);P.roughness=.91,T.roughness=.88,$.roughness=.86;for(const _ of[P,T,$])_.bumpMap=_.map,_.bumpScale=.025,_.userData.senatiAuthored=!0;const D=o("#0B3B8C",.46),Q=o("#d5d1c9",.75),G=ui("#79746c",[6,2]);G.bumpMap=G.map,G.bumpScale=.018;const _t=new Ui({color:"#b8c7c8",roughness:.16,metalness:.04,transparent:!0,opacity:.55,depthWrite:!1,side:Be,clearcoat:.45,ior:1.5,envMapIntensity:1.15}),A=Yn(512,512,(_,v,N)=>{_.fillStyle="#b9b2a6",_.fillRect(0,0,v,N);let H=923;const tt=()=>(H=Math.imul(H,1664525)+1013904223>>>0)/4294967296;for(let q=0;q<220;q++){const j=tt()*v,Et=tt()*N;_.strokeStyle=q%3?"#827b7045":"#f5efe366",_.lineWidth=.7+tt()*2,_.beginPath(),_.moveTo(j,Et),_.lineTo(j+tt()*10-5,Et+40+tt()*120),_.stroke()}Wc(_,v,N,3500,["#b1a99d35","#eae5da32","#71695b18"],2),_.strokeStyle="#827a70",_.lineWidth=2.2,_.strokeRect(0,0,v,N),_.beginPath(),_.moveTo(v/2,0),_.lineTo(v/2,N),_.stroke(),_.strokeStyle="#e0d9cb",_.lineWidth=1,_.strokeRect(2,2,v-4,N-4)},{lit:!1,repeat:[(Ut.x1-Ut.x0)/1.2,(Ut.z1-Ut.z0)/1.2]});A.roughness=.42,A.metalness=.02,A.envMapIntensity=.95,A.bumpMap=A.map,A.bumpScale=.012,A.userData.senatiAuthored=!0;const V=new $t(new Mn(n(Ut.x1-Ut.x0),s(Ut.z1-Ut.z0)),A);V.name="Atrio · porcelanato pulido de referencia",V.rotation.x=-Math.PI/2,V.position.set(n((Ut.x0+Ut.x1)/2),.093,0),V.receiveShadow=!0,c.add(V);for(const _ of c.children){if(!_.isMesh||_===V)continue;const v=_.position;_.geometry.parameters;const N=v.x/n(1),H=v.z/s(1);N<Ut.x0-.4||N>Ut.x1+.4||Math.abs(H)>wn+.25||(_.material===Y&&v.y>3.15?_.material=P:_.material===it&&v.y>7.5?_.material=T:_.material===st&&v.y>3?_.material=$:_.material===S&&v.y>3.8?_.material=D:_.material===x&&v.y>3.8?_.material=Q:_.material===b&&v.y>3.1?_.material=_t:_.material===St&&v.y>3.35&&v.y<t&&(_.material=G),[P,T,$,G,D,Q].includes(_.material)&&(_.receiveShadow=!0,_.castShadow=_.material!==Q))}for(const[_,v,N,H,tt]of[[Ut.x0+3,l-4,0,220,22],[Ut.x1-3,l-4,0,190,22],[Ut.x0+2.7,3.15,0,55,9],[Ut.x1-2.7,3.15,0,55,9]]){const q=new kc(16771795,H,tt,2);q.position.set(n(_),v,s(N)),q.castShadow=!1,c.add(q)}const k=Yn(64,64,(_,v,N)=>{const H=_.createLinearGradient(0,0,0,N);H&&(H.addColorStop(0,"#30251f40"),H.addColorStop(1,"#30251f00"),_.fillStyle=H,_.fillRect(0,0,v,N))});k.transparent=!0,k.depthWrite=!1,k.side=Be;for(const _ of[-1,1]){const v=new $t(new Mn(n(Ut.x1-Ut.x0),s(.8)),k);v.rotation.x=-Math.PI/2,v.rotation.z=_===1?0:Math.PI,v.position.set(n((Ut.x0+Ut.x1)/2),.096,s(_*(Ut.z1-.4))),c.add(v)}for(const _ of c.children)_.isMesh&&_.material===Zt&&(_.material=new Pn({color:16050648,side:Be,toneMapped:!1}));const R=[];function z(_,v,N,H,tt={}){return _.userData.hallAction={kind:v,title:N,body:H,...tt},R.push(_),_}function ot(_){return Yn(512,1024,(v,N,H)=>{v.fillStyle=_?"#ae2026":"#15191d",v.fillRect(0,0,N,H),v.fillStyle="#edf2f5",v.fillRect(24,24,464,118),v.fillStyle=_?"#b21f26":"#1a2838",v.textAlign="center",v.font="900 52px Arial",v.fillText(_?"BEBIDAS":"SNACKS",256,100),v.fillStyle="#111c25",v.fillRect(32,158,350,620);const tt=["#da3838","#3e92cf","#f2bb45","#6aae55","#e4e2d1","#a65aaa"];for(let q=0;q<4;q++){for(let j=0;j<3;j++){const Et=46+j*110,Ot=180+q*148;v.fillStyle=tt[(q*3+j)%6],v.fillRect(Et,Ot,76,98),v.fillStyle="#ffffffbd",v.fillRect(Et+10,Ot+32,56,24),v.fillStyle="#111a22",v.font="bold 18px Arial",v.fillText(String(q*3+j+1),Et+38,Ot+88)}v.fillStyle="#89949a",v.fillRect(37,292+q*148,337,6)}v.fillStyle="#8496a22b",v.fillRect(32,158,350,620),v.fillStyle="#242c32",v.fillRect(395,198,91,230),v.fillStyle="#63d7a6",v.fillRect(407,215,67,48),v.fillStyle="#f0f3f4";for(let q=0;q<9;q++)v.fillRect(408+q%3*23,290+Math.floor(q/3)*24,16,16);v.fillStyle="#090e12",v.fillRect(88,831,335,115),v.fillStyle="#8a9499",v.fillRect(96,831,318,13),v.fillStyle="#eef2f3",v.font="bold 26px Arial",v.fillText("RECOGE AQUÍ",256,991)})}for(const _ of c.children.slice())if(_.isMesh)if(_.name==="Máquina Coca-Cola"||_.name==="Máquina de snacks"){const v=_.name==="Máquina Coca-Cola",N=ot(v);_.material=new on({map:N.map,emissiveMap:N.map,emissive:16777215,emissiveIntensity:.65,roughness:.34,metalness:.1,side:Be}),_.name=v?"Máquina Coca-Cola":"Máquina de snacks";const H=new $t(v?new qn(.055,.055,.18,10):new Jn(.12,.16,.045),o(v?"#247bbc":"#e3ad34",.53));H.visible=!1,H.position.copy(_.position),H.position.x-=.12,H.position.y=.4,c.add(H);let tt=0;z(_,"vending",v?"Comprar bebida":"Comprar snack","Elige un producto con créditos virtuales.",{machine:v?"drink":"snack",use:()=>{const q=++tt;H.visible=!0;const j=performance.now();function Et(Ot){if(q!==tt)return;const ne=Math.min(1,(Ot-j)/420);H.position.y=.68-.35*ne,H.rotation.z=ne*.85,ne<1?requestAnimationFrame(Et):setTimeout(()=>{q===tt&&(H.visible=!1)},1200)}requestAnimationFrame(Et)}})}else _.name==="Roll-up ETI SENATI"?z(_,"brochure","Tomar folleto ETI","Recoge o devuelve un folleto de orientación académica."):(_.name==="Roll-up Dale play 1"||_.name==="Roll-up Dale play 2")&&z(_,"activity","Reto tecnológico","Completa una pregunta sobre redes o programación.",{activity:_.name.endsWith("1")?"network":"code"});const J=Yn(256,512,(_,v,N)=>{_.clearRect(0,0,v,N),_.fillStyle="#285c39",_.fillRect(83,40,90,78),_.fillStyle="#548e49",_.fillRect(44,115,168,168),_.fillRect(18,131,42,167),_.fillRect(196,131,42,167),_.fillStyle="#273b3c",_.fillRect(73,280,46,165),_.fillRect(137,280,46,165),_.fillStyle="#b12329",_.fillRect(26,460,204,38)});J.transparent=!0,J.alphaTest=.4,J.depthWrite=!0;for(const _ of[.85,1.46]){const v=g("+x",-6.1,1.03,_,.58,2.06,J,"Figura promocional del atrio");z(v,"activity","Reto de orientación","Pon a prueba lo que sabes del campus.",{activity:"orientation"})}const nt=g("+x",-6.41,1.35,6.6,.31,.4,zl(.31,.4,!1),"Folleto ETI manipulable");return z(nt,"brochure","Recoger folleto del exhibidor","Puedes recogerlo y devolverlo.",{use:_=>{nt.visible=!_}}),c.userData.hallActions=R,c}function u_(i,t){const{sx:e,sz:n,root:s,M:r,surface:a,box:o,rail:c,stairs:l,ramp:h,tree:u,planter:f,bench:d,collisions:g}=t,m=et=>et/e,x=et=>et/n,p=i.frontX+3.6*e,S=i.baseX,y=i.z0-1*n,M=i.z1+1*n,I=(et,ft,yt,At,dt,Mt=0,zt="brick")=>a(et,m((ft+yt)/2),x((At+dt)/2),m(yt-ft),x(dt-At),Mt,zt);I("Atrio posterior elevado V20",S,p,y,M);const C=3.4*n,U=3.6*n,L=3.6;l("Escalera posterior hacia estacionamiento",m(p+L/2),x(C),U,L,-1.15,0,Math.PI/2);const E=1.85,b=.38,F=p+E/2+.18,W=F+E+b,Y=Math.min(M-2.1,20*n),it=Y-8,st=(Y+it)/2;h("Rampa posterior superior",m(F),x(st),E,Y-it,-.575,0,Math.PI),h("Rampa posterior inferior",m(W),x(st),E,Y-it,-1.15,-.575,0),I("Descanso intermedio de rampas",F-E/2-.06,W+E/2+.06,it-1.85,it,-.575),I("Descanso superior de rampa",p,F+E/2+.06,Y,Y+1.85),I("Descanso inferior hacia estacionamiento",W-E/2-.08,W+E/2+.08,Y,Y+1.85,-1.15);const ct=[[y,C-U/2-.12],[C+U/2+.12,Y-.08],[Y+1.93,M]];for(const[et,ft]of ct)ft-et<.25||(o(s,.24,.62,ft-et,p-.12,.31,(et+ft)/2,r.blue,!0),o(s,.28,.06,ft-et,p-.12,.65,(et+ft)/2,r.white),c(s,[p-.12,.68,et],[p-.12,.68,ft]),o(s,.04,.045,ft-et,p-.12,1.18,(et+ft)/2,r.steel));function St(et,ft,yt){const At=i.frontX+.2,dt=p-1.2*e,Mt=ft*i.leftBlockZ/9.5,zt=yt*i.leftBlockZ/9.5,Lt=.12;I(et,At+Lt,dt-Lt,Mt+Lt,zt-Lt,.025,"grass");for(const[rt,lt,Rt,pt]of[[At,At+Lt,Mt,zt],[dt-Lt,dt,Mt,zt],[At+Lt,dt-Lt,Mt,Mt+Lt],[At+Lt,dt-Lt,zt-Lt,zt]]){const Pt=o(s,lt-rt,.1,pt-Rt,(rt+lt)/2,.05,(Rt+pt)/2,r.white,!0);Pt.name="Bordillo blanco · "+et;const kt=o(s,lt-rt,.025,pt-Rt,(rt+lt)/2,.0125,(Rt+pt)/2,r.blue,!0);kt.name="Zócalo azul · "+et}}St("Césped superior frente al bloque blanco",7.1,11.9),St("Césped superior al costado del portal",-1.65,.75);for(const et of[y+2.05,M-2.05]){const ft=p-1.25*e;f(m(ft),x(et),1.45,2.4,0),et>0&&u(m(ft),x(et),.02,!0,!1,3);const yt=et>0?et-3.1:et+3.1;Math.abs(yt-C)>U/2+1.8&&d(m(p-1.45),x(yt),Math.PI/2)}return{edge:p,center:C,rHigh:Y,rLow:it,uX:F,lX:W}}const av=[["1–2","00:00–00:32","Calle, cruce peatonal, muro azul, escalinata amarilla, pasamanos y rampas"],["3–4","00:33–01:32","Plaza de las zonas de seguridad, entrada principal de vidrio, bancas, jardineras y carteles"],["5","01:33–02:57","Taller acristalado con persianas azules, camiones, conos, canaleta, césped, palmeras y gabinete contra incendios"],["6","03:00–03:41","Estacionamiento, autos y furgón, cruces, franjas amarillas y veredas adoquinadas"],["6–7","03:42–04:47","Escaleras grises, rampas en retorno, barandas, bancas, monolito rojizo y jardines"],["7–1","04:48–05:32","Sombra azul, jardín exterior, carretilla, bolsas verdes, poste rojo y seto con flores violetas"]],Fe=(i,t=.83,e=0)=>new on({color:i,roughness:t,metalness:e}),f_=_o.clamp;function ov(i,t){const e={"man-senati":{x:-1.8,frontOffset:3.5},"woman-senati":{x:2,frontOffset:3.1}}[i.catalog_key];return e?Math.abs(Number(i.pos_x)-e.x)<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2+e.frontOffset))<.03:!1}function lv(i,t){return i.catalog_key==="safety-exit"&&Math.abs(Number(i.pos_x))<.03&&Math.abs(Number(i.pos_y))<.03&&Math.abs(Number(i.pos_z)-(t/2-1.5))<.03}function hu(i,t,e,n,s,r){const a=i/2,o=t/2,c=new ze;c.setAttribute("position",new ce([-a,r,-o,a,r,-o,a,s,o,-a,s,o,-a,n,-o,a,n,-o,a,e,o,-a,e,o],3)),c.setIndex([4,7,6,4,6,5,0,1,2,0,2,3,3,2,6,3,6,7,1,0,4,1,4,5,0,3,7,0,7,4,2,1,5,2,5,6]);const l=c.toNonIndexed();return l.computeVertexNormals(),l}function d_(i,{width:t=56,depth:e=38,signColor:n="#1251cb",entrance:s,buildingObstacles:r=[],rear:a}={}){const o=new Ie;o.name="Exterior · recorrido del video 1–7",i.add(o);const c=t/56,l=e/38,h=A=>A*c,u=A=>A*l,f=[...r],d=[],g=[],m={blue:Fe(n),white:Fe("#ecece6"),concrete:Fe("#aaa79e"),stone:Fe("#6c706e"),yellow:Fe("#d6ad59"),steel:Fe("#adb7b9",.29,.75),black:Fe("#232e34"),red:Fe("#a53b34"),green:Fe("#78a349"),grass:Fe("#648c40"),foliage:Fe("#34633d"),leaf:Fe("#487a44"),trunk:Fe("#75634d"),glass:Fe("#253d42",.26,.3),orange:Fe("#ed783a"),bag:Fe("#40ac69"),violet:Fe("#a29dc4"),lilac:Fe("#c0badb")},x=new Jn(1,1,1),p=new Wo(1,1);function S(A,V,k,R,z,ot,J,nt,_=!1){const v=new $t(x,nt);if(v.scale.set(V,k,R),v.position.set(z,ot,J),v.castShadow=k>.15,v.receiveShadow=!0,A.add(v),_){v.updateWorldMatrix(!0,!1);const N=new jn().setFromObject(v);f.push({x0:N.min.x,x1:N.max.x,z0:N.min.z,z1:N.max.z})}return v}function y(A,V=0,k=0,R=0){const z=new Ie;return z.name=A,z.position.set(V,k,R),o.add(z),g.push(A),z}function M(A,V,k,R=.035,z=m.steel){const ot=new O(...V),J=new O(...k),nt=J.clone().sub(ot),_=new $t(new qn(R,R,nt.length(),6),z);return _.position.copy(ot.add(J).multiplyScalar(.5)),_.quaternion.setFromUnitVectors(new O(0,1,0),nt.normalize()),A.add(_),_}function I(A){const V=document.createElement("canvas");V.width=V.height=256;const k=V.getContext("2d");k.fillStyle=A==="asphalt"?"#26292c":A==="road"?"#a8a9a6":A==="brick"?"#8d9290":A==="grass"?"#6f9245":A==="tile"?"#bcbeb9":"#b5b4ad",k.fillRect(0,0,256,256);let R=78;const z=()=>(R=R*1664525+1013904223>>>0,R/4294967296);for(let J=0;J<2400;J++){const nt=z();k.fillStyle=`rgba(${nt>.5?"255,255,230":"40,48,30"},.09)`,k.fillRect(z()*256,z()*256,1+z()*3,1+z()*3)}if(k.strokeStyle=A==="brick"?"#616a68":"#92948e",k.lineWidth=1,A==="brick")for(let J=-32;J<288;J+=32)for(let nt=-64;nt<288;nt+=64)k.strokeRect(nt+(J%64?32:0),J,64,32);else if(A==="tile")for(let J=0;J<4;J++)k.strokeRect(J*64,0,64,256);else if(A==="road"){k.strokeStyle="#7f817e",k.lineWidth=2,k.strokeRect(0,0,256,256),k.lineWidth=1,k.strokeStyle="#8d8f8b";for(let J=0;J<3;J++){k.beginPath();let nt=z()*256,_=z()*256;k.moveTo(nt,_);for(let v=0;v<7;v++)nt+=(z()-.5)*60,_+=(z()-.2)*40,k.lineTo(nt,_);k.stroke()}}else A!=="grass"&&A!=="asphalt"&&k.strokeRect(0,0,256,256);const ot=new ii(V);return ot.colorSpace=Oe,ot.wrapS=ot.wrapT=Sn,A==="brick"&&(ot.center.set(.5,.5),ot.rotation=Math.PI/4),ot}const C={road:I("road"),asphalt:I("asphalt"),brick:I("brick"),concrete:I("concrete"),grass:I("grass"),tile:I("tile")},U=new Map;function L(A,V,k,R,z,ot=0,J="concrete"){V=h(V),k=u(k),R=h(R),z=u(z);const nt=`${J}:${R}:${z}`;if(!U.has(nt)){const v=C[J].clone(),N=J==="tile"?4:J==="brick"?2:J==="road"?6:4,H=J==="tile"?1.18:N;v.repeat.set(R/N,z/H),U.set(nt,new on({map:v,roughness:.97}))}const _=S(o,R,.12,z,V,ot-.06+(d.length+1)*15e-5,k,U.get(nt));if(_.name=A,ot>-1.1){const v=ot-.1,N=S(o,R-.02,v+1.31,z-.02,V,(v-1.31)/2,k,m.concrete);N.name="Relleno · "+A}return d.push({x0:V-R/2,x1:V+R/2,z0:k-z/2,z1:k+z/2,y:ot}),_}function E(A,V,k,R,z,ot,J,nt="#1251cb",_=0){const v=document.createElement("canvas");v.width=1024,v.height=512;const N=v.getContext("2d");N.fillStyle=nt,N.fillRect(0,0,1024,512),N.fillStyle="#fff",N.textAlign="center",N.textBaseline="middle";const H=V.split(`
`);N.font=`bold ${H.length>3?49:68}px Arial`,H.forEach((j,Et)=>N.fillText(j,512,256+(Et-(H.length-1)/2)*86,970));const tt=new ii(v);tt.colorSpace=Oe;const q=new $t(new Mn(k,R),new Pn({map:tt,side:Be}));return q.position.set(z,ot,J),q.rotation.y=_,A.add(q),q}function b(A,V,k){M(A,[V[0],V[1]+1,V[2]],[k[0],k[1]+1,k[2]]);const R=Math.ceil(Math.hypot(k[0]-V[0],k[2]-V[2])/1.8);for(let z=0;z<=R;z++){let ot=z/R;const J=V.map((nt,_)=>nt+(k[_]-nt)*ot);M(A,J,[J[0],J[1]+1,J[2]],.027)}}function F(A,V,k,R,z,ot,J,nt=0,_=!1){const v=y(A,h(V),0,u(k));v.rotation.y=nt;const N=8;for(let H=0;H<N;H++){const tt=(J-ot)*(H+1)/N;S(v,R,tt,z/N,0,ot+tt/2,z/2-(H+.5)*z/N,_?m.yellow:m.stone),S(v,R,.022,.055,0,ot+tt+.012,z/2-H*z/N-.04,m.steel)}for(const H of[-R/2+.16,0,R/2-.16])b(v,[H,ot,z/2],[H,J,-z/2]);d.push({x0:h(V)-R/2,x1:h(V)+R/2,z0:u(k)-z/2,z1:u(k)+z/2,stairs:!0,x:h(V),z:u(k),rot:nt,w:R,run:z,low:ot,high:J})}function W(A,V,k,R,z,ot,J,nt=0,_){const v=y(A,h(V),0,u(k));v.rotation.y=nt;const N=new $t(hu(R,z,ot,J,_??ot-.13,_??J-.13),m.concrete);N.name="Superficie de la rampa",N.receiveShadow=!0,v.add(N);for(const H of[-1,1]){const tt=H*R/2,q=new $t(hu(.16,z,ot+.69,J+.69,ot-.05,J-.05),H<0?m.blue:m.white);q.position.x=tt,q.castShadow=q.receiveShadow=!0,v.add(q),b(v,[tt,ot,z/2],[tt,J,-z/2]),q.updateWorldMatrix(!0,!1);const j=new jn().setFromObject(q);f.push({x0:j.min.x,x1:j.max.x,z0:j.min.z,z1:j.max.z})}if(_===void 0)for(let H=.18;H<z;H+=.18){const tt=ot+(J-ot)*H/z;S(v,R,.012,.018,0,tt+.012,z/2-H,m.stone)}d.push({ramp:!0,x:h(V),z:u(k),rot:nt,w:R,run:z,low:ot,high:J})}function Y(A,V,k=0,R=!1,z=!1,ot=R?6.3:4.1){A=h(A),V=u(V);const J=y(R?"Palmera de tronco blanqueado":"Árbol de tronco blanqueado",A,k,V),nt=ot,_=R?nt/6.3:1;if(M(J,[0,0,0],[.13*_,nt,0],R?.21*_:.15,m.trunk),M(J,[0,0,0],[.025*_,1.1*_,0],R?.22*_:.16,m.white),R)for(let v=0;v<9;v++){let N=v*Math.PI*2/9;const H=new $t(p,m.leaf);H.scale.set(.46*_,.18*_,2.1*_),H.position.set(Math.sin(N)*1.2*_,nt-.25*_,Math.cos(N)*1.2*_),H.rotation.set(-.25,N,0),J.add(H)}else for(let v=0;v<5;v++){let N=v*2.4;M(J,[.06,2.1,0],[Math.cos(N),nt-.5,Math.sin(N)],.055,m.trunk);const H=new $t(p,v%2?m.foliage:m.leaf);if(H.scale.set(1.45,.9,1.35),H.position.set(Math.cos(N)*.65,nt-.2+v%2*.35,Math.sin(N)*.65),H.castShadow=!0,J.add(H),z){const tt=new $t(p,Fe("#bc684c"));tt.scale.set(.9,.18,.7),tt.position.copy(H.position).add(new O(0,.8,0)),J.add(tt)}}return f.push({x0:A-.25,x1:A+.25,z0:V-.25,z1:V+.25}),J}function it(A,V,k,R,z=0,ot=!1){const J=h(A),nt=u(V),_=h(k),v=u(R),N=y("Jardinera elevada · piedra y césped");if(S(N,_,.45,v,J,z-.22,nt,m.stone,!0),L("Césped",A,V,k-.16,R-.16,z+.02,"grass"),ot)for(let H=0;H<Math.ceil(k/.9);H++){const tt=h(A-k/2+(H+.5)*k/Math.ceil(k/.9)),q=new $t(p,m.foliage);q.scale.set(.75,.9,.72),q.position.set(tt,z+.8,nt),N.add(q);for(let j=0;j<3;j++){const Et=new $t(p,j%2?m.violet:m.lilac);Et.scale.set(.1,.08,.1),Et.position.set(tt+.35*Math.cos(H+j*2),z+1+j*.15,nt+.6),N.add(Et)}}return N}function st(A,V,k=0){const R=y("Agave",h(A),k,u(V));for(let z=0;z<9;z++){const ot=z*2.4,J=new $t(new Ji(.11,.85,4),m.leaf);J.position.set(Math.cos(ot)*.22,.32,Math.sin(ot)*.22),J.rotation.set(Math.cos(ot)*.5,0,Math.sin(ot)*.5),R.add(J)}}function ct(A,V,k=0,R=0){const z=y("Banca de granito oscuro",h(A),R,u(V));z.rotation.y=k,S(z,3.3,.16,.72,0,.47,0,m.black,!0);for(const ot of[-1.2,1.2])S(z,.24,.4,.62,ot,.2,0,m.stone)}function St(A,V,k=!1){const R=y(k?"Farola doble":"Poste rojo con luminaria",h(A),-1.15,u(V));S(R,.3,.3,.3,0,.15,0,m.red),M(R,[0,0,0],[0,6,0],.065,k?m.steel:m.red);for(const z of k?[-1,1]:[1])M(R,[0,5.5,0],[z*.95,6.2,0],.045),S(R,.43,.09,.22,z*1,6.2,0,m.white)}function et(A,V,k=-1.15){const R=y("Cono naranja",h(A),k,u(V));S(R,.45,.045,.45,0,.025,0,m.orange);const z=new $t(new Ji(.19,.67,10),m.orange);z.position.y=.36,R.add(z);const ot=new $t(new qn(.1,.13,.11,10),m.white);ot.position.y=.4,R.add(ot)}function ft(A,V,k,R,z=0,ot=!1){const J=y(A,h(V),0,u(k));J.rotation.y=z;for(let nt=-R/2;nt<=R/2;nt+=ot?.2:.35)S(J,.035,2.45,.035,nt,1.23,0,m.black);for(const nt of[.2,1.2,2.4])S(J,R,.055,.065,0,nt,0,m.black);for(const nt of[-R/2,R/2])S(J,.12,2.65,.12,nt,1.32,0,m.black);ot&&b(J,[-R/2,0,0],[R/2,0,0])}function yt(A,V,k="#d9dfe0",R=0,z=!1,ot=!1){const J=y(z?"Camión de prácticas":ot?"Furgón estacionado":"Auto estacionado",h(A),-1.15,u(V));J.rotation.y=R;const nt=Fe(k,.4,.25);S(J,1.85,.57,z?5.8:4.1,0,.68,0,nt,!0),S(J,1.67,ot?1.55:.82,z?1.7:ot?3.4:2.25,0,ot?1.7:1.28,z?1.85:-.1,nt),S(J,1.52,.52,.035,0,ot?1.95:1.48,z?2.72:ot?1.72:1.04,m.glass);for(const _ of[-1,1]){S(J,.03,.49,z?1.38:1.9,_*.85,1.45,z?1.85:-.1,m.glass);for(const v of[-1.36,1.36]){const N=new $t(new qn(.35,.35,.18,12),m.black);N.rotation.z=Math.PI/2,N.position.set(_*.91,.36,v),J.add(N)}S(J,.39,.15,.04,_*.55,.75,z?2.93:2.07,m.white)}if(z){S(J,1.88,.16,4,0,1.02,-.9,m.stone);for(const _ of[-2.7,-.9,.8])S(J,1.85,.43,.07,0,1.3,_,m.white)}}L("Suelo general",4,0,144,112,-1.3),L("Calle del inicio y retorno (pista de concreto)",0,27,91,9,-1.15,"road"),L("Pasaje entre talleres y pirámide",1,-25.2,92,6,-1.15,"road"),L("Estacionamiento del extremo 6",49,0,27,69,-1.15,"asphalt");const At=s?s.westX/c:-29;L("Plaza de las zonas de seguridad 3 y 4",(At-49)/2,0,At+49,46,0),L("Vereda frontal adoquinada",-29.7,21,15,4,0,"brick"),a||L("Plataforma del extremo 6–7",32,0,10,41,0,"brick"),L("Vereda junto a talleres",0,-30.1,88,2.2,-.96),L("Jardín exterior del tramo 7",24,34,21,7,-1,"grass"),L("Vereda exterior del tramo 7",27,29.2,24,2.6,-.96,"brick");const dt=-23.2,Mt=37.2,zt=32.45,Lt=1.3;L("Base del seto (junto al edificio)",(dt+Mt)/2/c,31.3/l,(Mt-dt)/c,2.2/l,0,"concrete"),L("Vereda adoquinada de la pista",(dt+Mt)/2/c,35/l,(Mt-dt)/c,2.2/l,-.96,"brick"),a||L("Terraza trasera",32.3/c,0,3.9/c,59/l,0,"concrete"),S(o,h(87),.18,.16,0,-1.08,u(31.6),m.yellow),S(o,Mt-dt,.3,.2,(dt+Mt)/2,-1,36.2,m.yellow);for(const A of[-28.2,-22.55])S(o,h(89),.16,.14,0,-1.08,u(A),m.yellow);const rt=y("Acceso 2 · muro azul y escalinata"),lt=-34.4;S(rt,Mt-dt,Lt+1.2,.3,(dt+Mt)/2,(Lt-1.2)/2,zt,m.blue,!0),S(rt,Mt-dt,.12,.42,(dt+Mt)/2,Lt+.06,zt,m.white);{const A=y("Seto recortado junto al muro azul"),V=Fe("#3f7d3a",.95),k=Math.round((Mt-dt)/3);for(let R=0;R<k;R++){const z=(Mt-dt)/k,ot=dt+z*(R+.5);S(A,z-.12,Lt+.56,1,ot,(Lt-1.36)/2,33.2,V,!0);for(let J=0;J<5;J++){const nt=new $t(p,Fe(J%2?"#4c8c45":"#386f35",.95));nt.scale.set(.42,.32,.55),nt.position.set(ot-z/2+.35+J*(z-.7)/4,Lt-.35,33.2),A.add(nt)}}for(const R of[-14,-2,10,22,33])Y(R/c,33.2/l,-.96,!1,!1,5.4);for(const R of[-8,4,16,28]){const z=y("Palma cica",R,-.96,34.4);for(let ot=0;ot<10;ot++){const J=ot*Math.PI*2/10,nt=new $t(new Ji(.09,1.5,4),m.leaf);nt.position.set(Math.cos(J)*.5,.8,Math.sin(J)*.5),nt.rotation.set(Math.sin(J)*1,0,-Math.cos(J)*1),z.add(nt)}S(z,.14,.8,.14,0,.4,0,m.trunk)}}F("Escalinata amarilla del inicio",lt,24.8,h(5.8),u(3.6),-1.15,0,0,!0);for(let A=0;A<8;A++)S(o,h(.45),.012,u(4.8),h(lt+A*.75-2.625),-1.135,u(29),m.white);for(const A of[-8,14])for(let V=0;V<9;V++)S(o,3.2,.012,.5,A,-1.135,37+V*1,m.white);const Rt=-29,pt=-18.8,Pt=24.35;W("Rampa junto al acceso 2",(Rt+pt)/2,Pt,u(2.2),h(pt-Rt),-1.15,0,Math.PI/2,-1.27),L("Descanso inferior de la rampa frontal",pt+.9,Pt,1.8,2.2,-1.15),S(rt,h(2.3),1.03,u(3.25),h(Rt-1.15),-.635,u(23.825),m.concrete),L("Descanso superior de la rampa frontal",Rt-1.15,23.825,2.3,3.25,0,"brick"),S(rt,h(2.3),.69,.16,h(Rt-1.15),.345,u(25.45),m.blue,!0);for(const A of[8,-8]){const V=y("Zona de seguridad circular",h(-39),.022,u(A)),k=new $t(new Sr(4.3,64),Fe("#83b3a2"));k.rotation.x=-Math.PI/2,V.add(k);const R=new $t(new Xo(4.25,4.36,64),m.yellow);R.rotation.x=-Math.PI/2,R.position.y=.005,V.add(R);const z=E(V,`ZONA
DE
SEGURIDAD`,5.9,3.5,0,.012,0,"#83b3a2");z.rotation.x=-Math.PI/2}for(const A of[12,-13]){const V=it(-30.1,A,3.4,5.8,0);st(-30.5,A-1),st(-29.4,A+1),Y(-30,A,0),ct(-32.9,A,Math.PI/2),E(V,`SENATI
Escuela de Tecnologías
de la Información`,1.6,3.2,h(-28.25),2,u(A),"#147faa",-Math.PI/2)}if(s){const{westX:A,blueX:V,recessStart:k,recessEnd:R,blueStart:z,doorX:ot,doorZ:J,halfWidth:nt}=s,_=h(-31.8),v=ot-_;L("Atrio de concreto de la entrada",(_+ot)/(2*c),(k+R)/(2*l),v/c,(R-k)/l,0,"concrete");const N=h(3.6);L("Losetas grises bajo el pórtico",(ot-N/2)/c,J/l,N/c,(2*nt+.36)/l,0,"tile");const H=y("Borde amarillo y rejilla frente al acceso");S(H,.065,.016,u(2.55),ot-h(2.5),.016,J,m.yellow);const tt=A-h(1.6);S(H,.58,.018,2*nt+.17,tt,.014,J,m.stone);for(let Te=0;Te<9;Te++)S(H,.021,.008,2*nt+.11,tt-.25+Te*.062,.026,J,m.black);const q=.18,j=A-h(2.6),Et=J-nt-.55,Ot=z-.05,ne=(Te,dn,Dn,si,vi)=>L(Te,(dn+Dn)/(2*c),(si+vi)/(2*l),(Dn-dn)/c,(vi-si)/l,q,"concrete");ne("Vereda elevada izquierda",j,A,-u(19),Et),ne("Vereda elevada derecha",j,A,Ot,u(19)),ne("Vereda elevada bajo el pórtico",A,V,Ot,R);for(const[Te,dn]of[[-u(19),Et],[Ot,u(19)]])S(o,.18,q+.012,dn-Te,j+.07,(q+.012)/2,(Te+dn)/2,m.yellow);for(const Te of[Et,Ot])S(o,A-j,.02,.12,(A+j)/2,q+.008,Te,m.yellow);const ae=(V-h(.75))/c,Pe=(z+(R-z)*.57)/l;it(ae,Pe,1.1,2.3,q),Y(ae,Pe,q,!0,!1,2.68),st(ae-.2,Pe+.72,q);for(const Te of[.34,.82])ct((A-h(.75))/c,(z+(R-z)*Te)/l,Math.PI/2,q)}const kt=y("Cafetería y caseta técnica",h(-52),0,u(3));S(kt,5,3.5,10,0,1.75,0,m.white,!0),S(kt,5.3,.24,10.4,0,3.6,0,m.blue),S(kt,.04,2.2,5.8,2.51,1.6,0,m.glass),E(kt,"SENATI · CAFETERÍA",7,1.05,2.55,3,0,"#174b96",Math.PI/2);const re=y("Caseta con puertas grises y avisos",h(-28.7),0,u(16.2));S(re,4.3,2.8,3.1,0,1.4,0,m.white),S(re,4.5,.16,3.3,0,2.9,0,m.white);for(const A of[-.8,.8])S(re,.04,2.25,1.3,-2.17,1.16,A,m.stone),E(re,`⚠
RIESGO ELÉCTRICO`,.9,.55,-2.2,1.9,A,"#9b7625",-Math.PI/2);const B=y("Contenedor gris de apoyo",h(-49),0,u(-15));S(B,5.5,2.8,2.7,0,1.4,0,m.stone,!0);for(let A=-2.65;A<2.7;A+=.25)S(B,.035,2.7,.04,A,1.4,1.37,m.concrete);E(o,`SENATI
ESCUELA DE TECNOLOGÍAS
DE LA INFORMACIÓN`,5,5.7,h(-46),3.4,u(-18.8),"#168cbd"),F("Escalones hacia el pasaje de talleres",-39,-24,5.5,3.8,-1.15,0,Math.PI),ft("Reja junto a los contenedores",-47,-20.5,10),ft("Portón abierto de paso al taller",-42,-19.9,4,Math.PI/2,!0),ft("Portón abierto de paso al taller",-36,-20,4,Math.PI/2,!0);const gt=y("Taller longitudinal de vidrio y portones azules",0,-1.15,u(-37));S(gt,h(83),.9,u(11),0,.45,0,m.white,!0),S(gt,h(83),4.9,u(10.5),0,3.35,0,m.glass),S(gt,h(85),.45,u(12),0,6,0,m.stone);for(let A=-40;A<=40;A+=4)S(gt,.1,5.2,.13,h(A),3.1,u(5.3),m.black);for(const A of[-31,-20,12,27]){S(gt,6,4.7,.14,h(A),3,u(5.35),m.blue);for(let V=.9;V<5.3;V+=.14)S(gt,5.94,.019,.04,h(A),V,u(5.44),m.black);E(gt,"TALLER",2.6,.45,h(A),5.6,u(5.45))}for(const A of[-37,-5,31])yt(A,-26.2,"#e5e7df",Math.PI/2,!0),et(A-3,-23.4),et(A+3,-23.4);ft("Vallado móvil naranja",-40,-25,4,Math.PI/2);for(const A of[-41,-40,-39,-38])et(A,-25);it(-9,34.2,40,3.4,-1);for(const A of[-26,-19,-12,-5,2,9])Y(A,34.2,-1,A===-26||A===-12||A===2,A===-5),st(A+3.2,34.2,-.95);const ht=y("Gabinete rojo e hidrante",h(17),-1.15,u(-28.1));S(ht,.7,1.45,.28,0,1,0,m.red,!0),E(ht,`EXTINTOR
INCENDIOS`,.52,.7,0,1.25,.15,"#a72d26");for(const A of[-.26,.26])S(ht,.05,.35,.06,A,.18,0,m.red);M(o,[h(24),0,u(-18.8)],[h(24),3,u(-18.8)],.075,m.red),M(o,[h(24),.4,u(-18.8)],[h(25),.4,u(-18.8)],.075,m.red);for(const A of[-28.1]){S(o,h(82),.02,.2,0,-1.132,u(A),m.black);for(let V=-40;V<=40;V+=1)S(o,.05,.025,.23,h(V),-1.12,u(A),m.steel)}for(const A of[-25,-8,10,26,40])for(const V of[-25.3,26.4])S(o,.75,.012,.75,h(A),-1.132,u(V),m.stone);for(let A=0;A<10;A++){const V=-27+A*5.8;S(o,7,.012,.08,h(49),-1.135,u(V),m.white),yt(49,V+2.7,["#d9dfdf","#333b42","#9b9b91","#e8e9e0"][A%4],-Math.PI/2,!1,A===4)}for(let A=0;A<7;A++)S(o,5,.012,.45,h(39),-1.13,u(-17+A*.8),m.white);for(let A=0;A<12;A++){const V=S(o,4,.012,.08,h(38),-1.13,u(3+A*1.2),m.yellow);V.rotation.y=-.6}for(const A of[-8,10]){const V=y("Zona de seguridad del estacionamiento",h(42),-1.13,u(A)),k=new $t(new Sr(3.3,48),Fe("#83b3a2"));k.rotation.x=-Math.PI/2,V.add(k);const R=E(V,`ZONA DE
SEGURIDAD`,4.5,1.8,0,.01,0,"#83b3a2");R.rotation.x=-Math.PI/2}const ut=a?u_(a,{sx:c,sz:l,root:o,M:m,surface:L,box:S,rail:b,stairs:F,ramp:W,tree:Y,planter:it,bench:ct,collisions:f}):null;if(!a){F("Escalinata gris del extremo 6",33,-20,5.3,3.8,-1.15,0,Math.PI),F("Escalinata gris del extremo 7",33,20.5,5.3,3.8,-1.15,0),W("Rampa accesible · tramo inferior",38.5,8,2.3,13,-1.15,-.58,0),W("Rampa accesible · tramo superior",35.6,8,2.3,13,-.58,0,Math.PI),L("Descanso de retorno de rampa",37.05,1,5.3,2,-.58,"brick"),L("Descanso superior junto al edificio",31.4,15.1,6.2,3,0,"brick"),L("Descanso inferior de rampa",38.5,16,3,3,-1.15,"brick"),it(36,-15.5,4,6,0),Y(36,-17,0,!0),Y(36,-14,0,!1,!0);for(const V of[-8,-3])ct(35.4,V,Math.PI/2);const A=y("Monolito rojizo con pedestal azul",h(36),0,u(-1));S(A,.9,.45,.9,0,.22,0,m.blue,!0),S(A,.65,2.05,.65,0,1.47,0,Fe("#bc7259"));for(let V=0;V<4;V++){const k=new $t(new qo(.17,.025,5,12),m.trunk);k.position.set(0,.82+V*.43,.333),A.add(k)}}const mt=y("Toldo azul del jardín exterior",h(37),-1.15,u(39));S(mt,15,.12,6,0,3,0,Fe("#478e9f"));for(const A of[-7,0,7])for(const V of[-2.8,2.8])M(mt,[A,0,V],[A,3,V],.055,m.black),S(mt,.4,.25,.4,A,.12,V,m.yellow);for(const A of[16,24,33])Y(A,34,-1,!1);for(const A of[17,23,30])st(A,34,-.95);const xt=y("Mantenimiento de jardines · bolsas y carretilla");for(let A=0;A<13;A++){const V=new $t(p,m.bag);V.scale.set(.35+A%3*.05,.32,.3),V.position.set(h(15+A*1.38),-.65,u(32.4+A%2*2.7)),xt.add(V);const k=new $t(new Ji(.1,.15,5),m.bag);k.position.copy(V.position).add(new O(0,.35,0)),xt.add(k)}const bt=y("Carretilla de jardinería",h(17),-1.05,u(29));S(bt,1.3,.15,.85,0,.35,0,m.trunk);for(const A of[-.5,.5]){M(bt,[A,.1,0],[A,1,-.7],.028,m.black);const V=new $t(new qn(.16,.16,.08,10),m.black);V.rotation.z=Math.PI/2,V.position.set(A,.16,.3),bt.add(V)}for(let A=0;A<3;A++)S(bt,.25,.4,.25,-.4+A*.38,.64,0,[m.red,m.yellow,m.green][A]);for(const A of[-15,-3,9,21,31])St(A/c,36/l);for(const A of[-25,-7,15,31])St(A,-28);St(42,-20,!0),St(-44,22,!0);for(const A of[-14,12]){const V=y("Papelera exterior",h(-32),0,u(A));S(V,.48,.82,.48,0,.41,0,m.black)}const Ct=y("Señal de salida y punto de reunión",h(37),-1.15,u(-25));M(Ct,[0,0,0],[0,3,0],.045),E(Ct,"SALIDA →",1.8,.65,0,2.6,0,"#28734f");const Kt=y("Pabellón colindante blanco y rojo",0,-1.15,u(-53));S(Kt,h(100),7,5,0,3.5,0,m.white);for(let A=0;A<24;A++)S(Kt,3,1.1,.04,h(-46+A*4),2+A%3*1.6,2.53,A%3===0?m.red:m.stone);const Zt=y("Pabellón colindante del inicio",0,-1.15,u(46));S(Zt,48,6,8,-6,3,0,m.white);for(let A=0;A<11;A++)S(Zt,2.8,1.4,.06,-27+A*4,4.2,-4.04,m.glass);const P={left:h(-56),right:h(65),back:u(-44),front:u(43)},T=[{n:1,x:h(lt),z:u(29),time:"00:00"},{n:2,x:h(lt),z:u(21),time:"00:24"},{n:3,x:h(-39),z:u(8),time:"00:51"},{n:4,x:h(-39),z:u(-8),time:"01:12"},{n:5,x:h(0),z:u(-25),time:"02:03"},{n:6,x:h(42),z:u(-21),time:"03:18"},{n:7,x:h(33),z:u(29),time:"04:54"}];function $(A,V,k){const R=V-A.x,z=k-A.z;return{x:Math.cos(A.rot)*R-Math.sin(A.rot)*z,z:Math.sin(A.rot)*R+Math.cos(A.rot)*z}}function D(A,V){for(const R of d.filter(z=>z.ramp||z.stairs)){const z=$(R,A,V);if(Math.abs(z.x)<=R.w/2+.025&&Math.abs(z.z)<=R.run/2+.025)return R.low+(R.high-R.low)*f_((R.run/2-z.z)/R.run,0,1)}let k=-1.15;for(const R of d)R.ramp||R.stairs||A>=R.x0&&A<=R.x1&&V>=R.z0&&V<=R.z1&&(k=Math.max(k,R.y));return k}function Q(A,V,k=.18){const{x:R,z}=V;return R<P.left+k||R>P.right-k||z<P.back+k||z>P.front-k||f.some(ot=>R>ot.x0-k&&R<ot.x1+k&&z>ot.z0-k&&z<ot.z1+k)?!1:Math.abs(D(R,z)-D(A.x,A.z))<=.3}const G=new Map;o.updateWorldMatrix(!0,!0);const _t=o.matrixWorld.clone().invert();o.traverse(A=>{if(!A.isMesh||!A.geometry.parameters||A.material.map||Array.isArray(A.material))return;const V=JSON.stringify(A.geometry.parameters)+"/"+A.geometry.type+"/"+A.material.uuid;G.has(V)||G.set(V,[]),G.get(V).push(A)});for(const A of G.values()){if(A.length<3)continue;const V=A[0],k=new Cc(V.geometry,V.material,A.length);k.name="Mobiliario exterior repetido",k.castShadow=A.some(R=>R.castShadow),k.receiveShadow=!0,A.forEach((R,z)=>{k.setMatrixAt(z,_t.clone().multiply(R.matrixWorld)),R.removeFromParent()}),k.instanceMatrix.needsUpdate=!0,o.add(k)}return{root:o,bounds:P,route:T,collisions:f,heightAt:D,canWalk:Q,inventory:g,rearAtrium:ut}}class Jo extends $t{constructor(){const t=Jo.SkyShader,e=new He({name:t.name,uniforms:Un.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:nn,depthWrite:!1});super(new Jn(1,1,1),e),this.isSky=!0}}Jo.SkyShader={name:"SkyShader",uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new O},up:{value:new O(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calculation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorption + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};class p_ extends Qu{constructor(){super();const t=new Jn;t.deleteAttribute("uv");const e=new on({side:nn}),n=new on,s=new kc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new $t(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Cc(t,n,6),o=new Ge;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);const c=new $t(t,Rs(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);const l=new $t(t,Rs(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);const h=new $t(t,Rs(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);const u=new $t(t,Rs(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);const f=new $t(t,Rs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);const d=new $t(t,Rs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Rs(i){return new xf({color:0,emissive:16777215,emissiveIntensity:i})}const pr=new O(-Math.cos(50*Math.PI/180)*Math.sin(35*Math.PI/180),Math.sin(50*Math.PI/180),Math.cos(50*Math.PI/180)*Math.cos(35*Math.PI/180)).normalize();let fi=null;function m_(){if(fi)return fi;const i=512,t=256,e=new Float32Array(i*t*4);for(let n=0;n<t;n++)for(let s=0;s<i;s++){const r=(s+.5)/i,a=(n+.5)/t,o=Math.PI*a,c=(r-.5)*2*Math.PI,l=Math.cos(o),h=Math.sin(o)*Math.cos(c),u=Math.sin(o)*Math.sin(c),f=Math.exp(-Math.abs(l)*5),d=Math.max(0,h*pr.x+l*pr.y+u*pr.z),g=24*Math.pow(d,1800)+1.7*Math.pow(d,48),m=(n*i+s)*4,x=l>0;e.set([(x?.32+.42*f:.19)+g,(x?.57+.26*f:.17)+g*.89,(x?.98+.04*f:.14)+g*.73,1],m)}return fi=new Vs(e,i,t,vn,Nn),fi.mapping=mr,fi.colorSpace=Li,fi.minFilter=fi.magFilter=Rn,fi.needsUpdate=!0,fi}function g_(i,t=!1){const e=new To(i);let n;try{return t?(n=new p_,e.fromScene(n,.05)):e.fromEquirectangular(m_())}finally{n==null||n.dispose(),e.dispose()}}function Df(i,t,e,n=!1){var s;if(!t.sky){const r=new Jo;r.name="Cielo atmosférico · solo visual",r.scale.setScalar(450),r.material.depthWrite=!1,r.material.fog=!1,r.frustumCulled=!1,r.renderOrder=-1e3;const a=r.material.uniforms;a.turbidity.value=2.2,a.rayleigh.value=1.1,a.mieCoefficient.value=.005,a.mieDirectionalG.value=.8,a.sunPosition.value.copy(pr),i.add(r),t.sky=r}t.sky.visible=e==="day"&&!n,n||((s=i.fog)!=null&&s.isFogExp2||(i.fog=new Oo(13623541,.0028)),i.fog.density=e==="rain"?.008:e==="night"?.0035:.0028,i.fog.color.set(e==="day"?13623541:i.background))}function x_(i,t,e){if(!i)return;t?(i.position.set(5,8,6),i.target.position.set(0,0,0)):(i.position.copy(pr).multiplyScalar(65),i.target.position.set(0,0,0)),i.target.updateMatrixWorld();const n=i.shadow.camera;Object.assign(n,t?{left:-e,right:e,top:e,bottom:-e,near:.2,far:35}:{left:-34,right:34,top:28,bottom:-28,near:1,far:110}),n.updateProjectionMatrix(),i.shadow.bias=-3e-4,i.shadow.normalBias=.025,i.shadow.radius=2,i.shadow.needsUpdate=!0}const Qi={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class as{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const __=new jo(-1,1,1,-1,0,1);class v_ extends ze{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}}const M_=new v_;class $o{constructor(t){this._mesh=new $t(M_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,__)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class S_ extends as{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof He?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Un.clone(t.uniforms),this.material=new He({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new $o(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class uu extends as{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class y_ extends as{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class E_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new wt);this._width=n.width,this._height=n.height,e=new un(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new S_(Qi),this.copyPass.material.blending=tn,this.clock=new yf}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),a.needsSwap){if(n){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uu!==void 0&&(a instanceof uu?n=!0:a instanceof y_&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new wt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class T_ extends as{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new jt}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),t.autoClear=s}}const _a={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new ge},cameraProjectionMatrixInverse:{value:new ge},cameraWorldMatrix:{value:new ge},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new O(-1,-1,-1)},sceneBoxMax:{value:new O(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},va={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ol={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function b_(i=5){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=w_(t),n=e.length,s=new Uint8Array(n*4);for(let a=0;a<n;++a){const o=e[a],c=2*Math.PI*o/n,l=new O(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new Vs(s,t,t);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}function w_(i){const t=Math.floor(i)%2===0?Math.floor(i)+1:Math.floor(i),e=t*t,n=Array(e).fill(0);let s=Math.floor(t/2),r=t-1;for(let a=1;a<=e;){if(s===-1&&r===t?(r=t-2,s=0):(r===t&&(r=0),s<0&&(s=t-1)),n[s*t+r]!==0){r-=2,s++;continue}else n[s*t+r]=a++;r++,s--}return n}const Ma={defines:{SAMPLES:16,SAMPLE_VECTORS:If(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new wt},cameraProjectionMatrixInverse:{value:new ge},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function If(i,t,e){const n=A_(i,t,e);let s="vec3[SAMPLES](";for(let r=0;r<i;r++){const a=n[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<i-1?",":")"}`}return s}function A_(i,t,e){const n=[];for(let s=0;s<i;s++){const r=2*Math.PI*t*s/i,a=Math.pow(s/(i-1),e);n.push(new O(Math.cos(r),Math.sin(r),a))}return n}class R_{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(t,e){let n,s,r;const a=.5*(Math.sqrt(3)-1),o=(t+e)*a,c=Math.floor(t+o),l=Math.floor(e+o),h=(3-Math.sqrt(3))/6,u=(c+l)*h,f=c-u,d=l-u,g=t-f,m=e-d;let x,p;g>m?(x=1,p=0):(x=0,p=1);const S=g-x+h,y=m-p+h,M=g-1+2*h,I=m-1+2*h,C=c&255,U=l&255,L=this.perm[C+this.perm[U]]%12,E=this.perm[C+x+this.perm[U+p]]%12,b=this.perm[C+1+this.perm[U+1]]%12;let F=.5-g*g-m*m;F<0?n=0:(F*=F,n=F*F*this._dot(this.grad3[L],g,m));let W=.5-S*S-y*y;W<0?s=0:(W*=W,s=W*W*this._dot(this.grad3[E],S,y));let Y=.5-M*M-I*I;return Y<0?r=0:(Y*=Y,r=Y*Y*this._dot(this.grad3[b],M,I)),70*(n+s+r)}noise3d(t,e,n){let s,r,a,o;const l=(t+e+n)*.3333333333333333,h=Math.floor(t+l),u=Math.floor(e+l),f=Math.floor(n+l),d=1/6,g=(h+u+f)*d,m=h-g,x=u-g,p=f-g,S=t-m,y=e-x,M=n-p;let I,C,U,L,E,b;S>=y?y>=M?(I=1,C=0,U=0,L=1,E=1,b=0):S>=M?(I=1,C=0,U=0,L=1,E=0,b=1):(I=0,C=0,U=1,L=1,E=0,b=1):y<M?(I=0,C=0,U=1,L=0,E=1,b=1):S<M?(I=0,C=1,U=0,L=0,E=1,b=1):(I=0,C=1,U=0,L=1,E=1,b=0);const F=S-I+d,W=y-C+d,Y=M-U+d,it=S-L+2*d,st=y-E+2*d,ct=M-b+2*d,St=S-1+3*d,et=y-1+3*d,ft=M-1+3*d,yt=h&255,At=u&255,dt=f&255,Mt=this.perm[yt+this.perm[At+this.perm[dt]]]%12,zt=this.perm[yt+I+this.perm[At+C+this.perm[dt+U]]]%12,Lt=this.perm[yt+L+this.perm[At+E+this.perm[dt+b]]]%12,rt=this.perm[yt+1+this.perm[At+1+this.perm[dt+1]]]%12;let lt=.6-S*S-y*y-M*M;lt<0?s=0:(lt*=lt,s=lt*lt*this._dot3(this.grad3[Mt],S,y,M));let Rt=.6-F*F-W*W-Y*Y;Rt<0?r=0:(Rt*=Rt,r=Rt*Rt*this._dot3(this.grad3[zt],F,W,Y));let pt=.6-it*it-st*st-ct*ct;pt<0?a=0:(pt*=pt,a=pt*pt*this._dot3(this.grad3[Lt],it,st,ct));let Pt=.6-St*St-et*et-ft*ft;return Pt<0?o=0:(Pt*=Pt,o=Pt*Pt*this._dot3(this.grad3[rt],St,et,ft)),32*(s+r+a+o)}noise4d(t,e,n,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,u,f,d,g;const m=(t+e+n+s)*c,x=Math.floor(t+m),p=Math.floor(e+m),S=Math.floor(n+m),y=Math.floor(s+m),M=(x+p+S+y)*l,I=x-M,C=p-M,U=S-M,L=y-M,E=t-I,b=e-C,F=n-U,W=s-L,Y=E>b?32:0,it=E>F?16:0,st=b>F?8:0,ct=E>W?4:0,St=b>W?2:0,et=F>W?1:0,ft=Y+it+st+ct+St+et,yt=a[ft][0]>=3?1:0,At=a[ft][1]>=3?1:0,dt=a[ft][2]>=3?1:0,Mt=a[ft][3]>=3?1:0,zt=a[ft][0]>=2?1:0,Lt=a[ft][1]>=2?1:0,rt=a[ft][2]>=2?1:0,lt=a[ft][3]>=2?1:0,Rt=a[ft][0]>=1?1:0,pt=a[ft][1]>=1?1:0,Pt=a[ft][2]>=1?1:0,kt=a[ft][3]>=1?1:0,re=E-yt+l,B=b-At+l,gt=F-dt+l,ht=W-Mt+l,ut=E-zt+2*l,mt=b-Lt+2*l,xt=F-rt+2*l,bt=W-lt+2*l,Ct=E-Rt+3*l,Kt=b-pt+3*l,Zt=F-Pt+3*l,P=W-kt+3*l,T=E-1+4*l,$=b-1+4*l,D=F-1+4*l,Q=W-1+4*l,G=x&255,_t=p&255,A=S&255,V=y&255,k=o[G+o[_t+o[A+o[V]]]]%32,R=o[G+yt+o[_t+At+o[A+dt+o[V+Mt]]]]%32,z=o[G+zt+o[_t+Lt+o[A+rt+o[V+lt]]]]%32,ot=o[G+Rt+o[_t+pt+o[A+Pt+o[V+kt]]]]%32,J=o[G+1+o[_t+1+o[A+1+o[V+1]]]]%32;let nt=.6-E*E-b*b-F*F-W*W;nt<0?h=0:(nt*=nt,h=nt*nt*this._dot4(r[k],E,b,F,W));let _=.6-re*re-B*B-gt*gt-ht*ht;_<0?u=0:(_*=_,u=_*_*this._dot4(r[R],re,B,gt,ht));let v=.6-ut*ut-mt*mt-xt*xt-bt*bt;v<0?f=0:(v*=v,f=v*v*this._dot4(r[z],ut,mt,xt,bt));let N=.6-Ct*Ct-Kt*Kt-Zt*Zt-P*P;N<0?d=0:(N*=N,d=N*N*this._dot4(r[ot],Ct,Kt,Zt,P));let H=.6-T*T-$*$-D*D-Q*Q;return H<0?g=0:(H*=H,g=H*H*this._dot4(r[J],T,$,D,Q)),27*(h+u+f+d+g)}_dot(t,e,n){return t[0]*e+t[1]*n}_dot3(t,e,n,s){return t[0]*e+t[1]*n+t[2]*s}_dot4(t,e,n,s,r){return t[0]*e+t[1]*n+t[2]*s+t[3]*r}}class Hn extends as{constructor(t,e,n=512,s=512,r,a,o){super(),this.width=n,this.height=s,this.clear=!0,this.camera=e,this.scene=t,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=b_(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new un(this.width,this.height,{type:Cn}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new He({defines:Object.assign({},_a.defines),uniforms:Un.clone(_a.uniforms),vertexShader:_a.vertexShader,fragmentShader:_a.fragmentShader,blending:tn,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new gf,this.normalMaterial.blending=tn,this.pdMaterial=new He({defines:Object.assign({},Ma.defines),uniforms:Un.clone(Ma.uniforms),vertexShader:Ma.vertexShader,fragmentShader:Ma.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new He({defines:Object.assign({},va.defines),uniforms:Un.clone(va.uniforms),vertexShader:va.vertexShader,fragmentShader:va.fragmentShader,blending:tn}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new He({uniforms:Un.clone(Qi.uniforms),vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ia,blendDst:Cs,blendEquation:Ln,blendSrcAlpha:Da,blendDstAlpha:Cs,blendEquationAlpha:Ln}),this.blendMaterial=new He({uniforms:Un.clone(Ol.uniforms),vertexShader:Ol.vertexShader,fragmentShader:Ol.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:ac,blendSrc:Ia,blendDst:Cs,blendEquation:Ln,blendSrcAlpha:Da,blendDstAlpha:Cs,blendEquationAlpha:Ln}),this._fsQuad=new $o(null),this._originalClearColor=new jt,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(t,e){this.width=t,this.height=e,this.gtaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.pdRenderTarget.setSize(t,e),this.gtaoMaterial.uniforms.resolution.value.set(t,e),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(t,e),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(t,e){t!==void 0?(this.depthTexture=t,this.normalTexture=e,this._renderGBuffer=!1):(this.depthTexture=new ko,this.depthTexture.format=ss,this.depthTexture.type=is,this.normalRenderTarget=new un(this.width,this.height,{minFilter:ln,magFilter:ln,type:Cn,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const n=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(t){t?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(t.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(t.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(t){t.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=t.radius),t.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=t.distanceExponent),t.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=t.thickness),t.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=t.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),t.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=t.scale),t.samples!==void 0&&t.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=t.samples,this.gtaoMaterial.needsUpdate=!0),t.screenSpaceRadius!==void 0&&(t.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=t.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(t){let e=!1;t.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=t.lumaPhi),t.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=t.depthPhi),t.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=t.normalPhi),t.radius!==void 0&&t.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=t.radius),t.radiusExponent!==void 0&&t.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=t.radiusExponent,e=!0),t.rings!==void 0&&t.rings!==this.pdRings&&(this.pdRings=t.rings,e=!0),t.samples!==void 0&&t.samples!==this.pdSamples&&(this.pdSamples=t.samples,e=!0),e&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=If(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,e,n){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case Hn.OUTPUT.Off:break;case Hn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e);break;case Hn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=n.texture,this.copyMaterial.blending=tn,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:e),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:e);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this._fsQuad.material=e,this._fsQuad.render(t),t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_renderOverride(t,e,n,s,r){t.getClearColor(this._originalClearColor);const a=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(n),t.autoClear=!1,s=e.clearColor||s,r=e.clearAlpha||r,s!=null&&(t.setClearColor(s),t.setClearAlpha(r||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this._originalClearColor),t.setClearAlpha(a)}_overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(n){(n.isPoints||n.isLine||n.isLine2)&&n.visible&&(n.visible=!1,e.push(n))})}_restoreVisibility(){const t=this._visibilityCache;for(let e=0;e<t.length;e++)t[e].visible=!0;t.length=0}_generateNoise(t=64){const e=new R_,n=t*t*4,s=new Uint8Array(n);for(let a=0;a<t;a++)for(let o=0;o<t;o++){const c=a,l=o;s[(a*t+o)*4]=(e.noise(c,l)*.5+.5)*255,s[(a*t+o)*4+1]=(e.noise(c+t,l)*.5+.5)*255,s[(a*t+o)*4+2]=(e.noise(c,l+t)*.5+.5)*255,s[(a*t+o)*4+3]=(e.noise(c+t,l+t)*.5+.5)*255}const r=new Vs(s,t,t,vn,Fn);return r.wrapS=Sn,r.wrapT=Sn,r.needsUpdate=!0,r}}Hn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const C_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new jt(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};class Os extends as{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new wt(t.x,t.y):new wt(256,256),this.clearColor=new jt(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new un(r,a,{type:Cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new un(r,a,{type:Cn});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const f=new un(r,a,{type:Cn});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}const o=C_;this.highPassUniforms=Un.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new wt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Un.clone(Qi.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Qi.vertexShader,fragmentShader:Qi.fragmentShader,blending:Ra,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new jt,this._oldClearAlpha=1,this._basic=new Pn,this._fsQuad=new $o(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new wt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=Os.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[c]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=Os.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[c]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new He({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new wt(.5,.5)},direction:{value:new wt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new He({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Os.BlurDirectionX=new wt(1,0);Os.BlurDirectionY=new wt(0,1);const Sa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class P_ extends as{constructor(){super(),this.uniforms=Un.clone(Sa.uniforms),this.material=new mf({name:Sa.name,uniforms:this.uniforms,vertexShader:Sa.vertexShader,fragmentShader:Sa.fragmentShader}),this._fsQuad=new $o(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},xe.getTransfer(this._outputColorSpace)===Ee&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===oc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===lc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===cc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Ro?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===hc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class D_{constructor(t,e,n){const s=t.getSize(new wt),r=new un(Math.max(1,s.x),Math.max(1,s.y),{type:Cn,depthBuffer:!0,samples:Math.min(4,t.capabilities.maxSamples||0)});this.composer=new E_(t,r),this.renderPass=new T_(e,n),this.ao=new Hn(e,n,Math.max(1,s.x),Math.max(1,s.y)),this.ao.output=Hn.OUTPUT.Default,this.ao.blendIntensity=.55,this.ao.updateGtaoMaterial({radius:.38,distanceExponent:1.5,thickness:.35,distanceFallOff:1,samples:8,screenSpaceRadius:!1}),this.bloom=new Os(s,.15,.22,.92),this.output=new P_;for(const a of[this.renderPass,this.ao,this.bloom,this.output])this.composer.addPass(a);this.size=new wt,this.ratio=0}render(t,e,n,{ao:s=!0,bloom:r=!0}={}){const a=t.getSize(new wt),o=t.getPixelRatio();(!a.equals(this.size)||this.ratio!==o)&&(this.size.copy(a),this.ratio=o,this.composer.setPixelRatio(o),this.composer.setSize(a.x,a.y),this.ao.setSize(Math.max(1,Math.floor(a.x*o*.5)),Math.max(1,Math.floor(a.y*o*.5)))),this.renderPass.scene=e,this.renderPass.camera=n,this.ao.scene=e,this.ao.camera=n,this.ao.enabled=s,this.bloom.enabled=r;const c=[],l=this.ao.render;this.ao.render=function(...h){e.traverseVisible(u=>{var f,d;u.isMesh&&(u.name==="Cielo atmosférico · solo visual"||(f=u.material)!=null&&f.transparent||((d=u.material)==null?void 0:d.alphaTest)>0)&&(c.push(u),u.visible=!1)});try{return l.apply(this,h)}finally{for(const u of c)u.visible=!0;c.length=0}};try{this.composer.render()}finally{this.ao.render=l}}dispose(){var t;for(const e of[this.renderPass,this.ao,this.bloom,this.output])(t=e.dispose)==null||t.call(e);this.composer.dispose()}}const Bl=new Map;function ya(i,t){let e=Math.imul(i+61,374761393)+Math.imul(t+97,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295}function di(i,t,e){let n=Math.floor(i),s=Math.floor(t),r=i-n,a=t-s;r=r*r*(3-2*r),a=a*a*(3-2*a);const o=f=>(f%e+e)%e,c=ya(o(n),o(s)),l=ya(o(n+1),o(s)),h=ya(o(n),o(s+1)),u=ya(o(n+1),o(s+1));return(c+(l-c)*r)*(1-a)+(h+(u-h)*r)*a}function I_(i,t,e){if(i==="tile"){const n=Math.min(t%.25,.25-t%.25,e%.25,.25-e%.25);return Math.min(1,n/.009)*.8+di(t*16,e*16,16)*.025}return i==="asphalt"?.5+.16*(di(t*128,e*128,128)-.5)+.12*(di(t*64,e*64,64)-.5):i==="bark"?.5+.15*Math.sin(t*2*Math.PI*18+di(t*8,e*8,8)*2)+.12*di(t*64,e*8,8):i==="fabric"?.5+.08*Math.sin(t*2*Math.PI*48)*Math.sin(e*2*Math.PI*48)+.05*di(t*16,e*16,16):.5+.2*(di(t*8,e*8,8)-.5)+.13*(di(t*32,e*32,32)-.5)+.06*(di(t*128,e*128,128)-.5)}function Vl(i,t,e){const n=new Vs(i,t,t);return n.wrapS=n.wrapT=Sn,n.repeat.set(e,e),n.magFilter=Rn,n.minFilter=gi,n.generateMipmaps=!0,n.needsUpdate=!0,n}function Lf(i){if(Bl.has(i))return Bl.get(i);const t=256,e=new Float32Array(t*t),n=new Uint8Array(t*t*4),s=new Uint8Array(t*t*4),r=new Uint8Array(t*t*4);for(let l=0;l<t;l++)for(let h=0;h<t;h++)e[l*t+h]=I_(i,h/t,l/t);const a=(l,h)=>e[(h+t)%t*t+(l+t)%t];for(let l=0;l<t;l++)for(let h=0;h<t;h++){const u=(l*t+h)*4,f=(a(h+1,l)-a(h-1,l))*2,d=(a(h,l+1)-a(h,l-1))*2,g=Math.hypot(f,d,1);n.set([Math.round(127.5*(1-f/g)),Math.round(127.5*(1-d/g)),Math.round(127.5*(1+1/g)),255],u);const m=Math.round(_o.clamp((i==="tile"?.85:i==="fabric"?.9:i==="asphalt"?.78:.85)+(a(h,l)-.5)*.2,i==="asphalt"?.68:i==="concrete"?.78:.05,i==="asphalt"?.88:i==="concrete"?.92:1)*255);s.set([m,m,m,255],u);const x=Math.round(255*(.76+.24*_o.clamp(a(h,l),0,1)));r.set([x,x,x,255],u)}const o=i==="tile"?5:i==="fabric"?1:3,c={normal:Vl(n,t,o),rough:Vl(s,t,o),ao:Vl(r,t,o)};return Bl.set(i,c),c}function L_(i){var e,n,s,r;if(!i.isMeshStandardMaterial||i.transparent||(e=i.userData)!=null&&e.senatiAuthored)return null;if(((n=i.userData)==null?void 0:n.senatiSurface)==="fabric")return"fabric";const t=i.map;return t?((s=t.image)==null?void 0:s.width)===128&&t.image.height===128&&t.repeat.x===3&&t.repeat.y===3&&i.roughness>=.85?"concrete":((r=t.image)==null?void 0:r.width)===256&&t.image.height===256&&t.repeat.x===5&&t.repeat.y===5?"tile":null:null}function U_(i,t,e,n){const s=e?Lf(t):null,r=s&&!n.normalMap?s.normal:n.normalMap,a=s&&!n.roughnessMap?s.rough:n.roughnessMap;i.normalMap===r&&i.roughnessMap===a||(i.normalMap=r,i.roughnessMap=a,i.normalScale.copy(n.normalScale),s&&!n.normalMap&&i.normalScale.setScalar(t==="concrete"?.4:t==="tile"?.23:.22),i.roughness=s&&!n.roughnessMap?1:n.roughness,i.needsUpdate=!0)}const Ls=new Map,kl=new Map;function N_(i,t=3,e=3){const n=i+":"+t+":"+e;if(kl.has(n))return kl.get(n);const s=Lf(i),r=o=>{const c=o.clone();return c.repeat.set(t,e),c.needsUpdate=!0,c},a={normal:r(s.normal),rough:r(s.rough),ao:r(s.ao)};return kl.set(n,a),a}function F_(i,t,e=3,n=3){const s=N_(t,e,n);return i.normalMap=s.normal,i.roughnessMap=s.rough,i.aoMap=s.ao,i.aoMapIntensity=.75,i.normalScale.setScalar(t==="asphalt"?.45:t==="concrete"?.3:t==="bark"?.42:.23),i.roughness=1,i.metalness=0,i.userData.senatiSurface=t,i.userData.senatiAuthored=!0,i}function z_(i="#0047BA"){return new Ui({color:i,metalness:.35,roughness:.32,clearcoat:.4,clearcoatRoughness:.22})}function O_(){if(Ls.has("office"))return Ls.get("office");const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#111820",t.fillRect(0,0,128,128);for(let n=0;n<3;n++)for(let s=0;s<4;s++)t.fillStyle=(s+n)%4?"#424b4d":"#9f8e73",t.fillRect(s*32+4,n*42+4,24,13),t.fillStyle="#202831",t.fillRect(s*32+6,n*42+21,20,17);const e=new ii(i);return e.colorSpace=Oe,e.wrapS=e.wrapT=Sn,Ls.set("office",e),e}function B_({color:i="#1e2d38",opacity:t=1,office:e=!0}={}){return new Ui({color:i,roughness:.08,metalness:.1,ior:1.52,reflectivity:.9,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.5,transparent:t<1,opacity:t,depthWrite:t===1,side:t<1?Be:ni,emissive:e?13030627:0,emissiveMap:e?O_():null,emissiveIntensity:e?.12:0})}function V_(i){const t="paint:"+i;return Ls.has(t)||Ls.set(t,new Ui({color:i,metalness:.25,roughness:.26,clearcoat:1,clearcoatRoughness:.12})),Ls.get(t)}const fu=new WeakMap,Hl=new WeakMap;function k_(i){var n;if(Hl.has(i))return Hl.get(i);let t=i,e=!1;for(;t;){if((n=t.name)!=null&&n.startsWith("Dirección Nacional SENATI · V20:")){e=!0;break}t=t.parent}return Hl.set(i,e),e}function H_(i,t){var l,h,u,f,d;if(!(t!=null&&t.isMeshStandardMaterial)&&!(t!=null&&t.isMeshBasicMaterial)||(l=t.userData)!=null&&l.senatiV20RenderMaterial||(h=t.userData)!=null&&h.senatiAuthored||t.transparent&&t.opacity<=.21)return null;const e=i.name||"",n=(u=t.color)==null?void 0:u.getHexString(),s=t.map;let r=i,a=!1,o=!1,c=!1;for(;r;){const g=r.name||"";a||(a=g.startsWith("Fachada larga")),o||(o=/^(Auto estacionado|Furgón estacionado|Camión de prácticas)/.test(g)),c||(c=/^(Árbol de tronco|Palmera de tronco)/.test(g)),r=r.parent}return/^(Isotipo SENATI en relieve|Letra [SENATI])$/.test(e)?"letters":/^Luz de vestíbulo$/.test(e)?"lamp":/^Texto posterior completo$/.test(e)?"sign":/Mampara posterior| · ventana \d+$/.test(e)||a&&["2d434d","455860","5b727b","27333a"].includes(n)||t.isMeshPhysicalMaterial&&t.transparent&&t.opacity>.21&&!s?"glass":t.isMeshStandardMaterial&&((f=s==null?void 0:s.image)==null?void 0:f.width)===128&&s.image.height===128&&s.repeat.x===3&&s.repeat.y===3&&t.roughness>=.85?"concrete":s&&/Estacionamiento|asfalto/i.test(e)?"asphalt":s&&/pista de concreto|Pasaje entre talleres|Suelo general|Rampa|Plaza|Vereda|Atrio posterior|Descanso|Terraza|Base del seto/i.test(e)?/adoqu[ií]n|Vereda|Atrio|Descanso/.test(e)?"tile":"concrete":((d=s==null?void 0:s.image)==null?void 0:d.width)===256&&s.image.height===256&&s.repeat.x===5&&s.repeat.y===5&&t.roughness>=.8?"tile":c&&n==="75634d"?"bark":!s&&["1251cb","0047ab","0047ba"].includes(n)?"panel":!s&&(/Montante aluminio|Travesaño aluminio|Tirador de puerta|Baranda|Poste de baranda/.test(e)||["adb7b9","a53b34","d4d9da","a8aba9"].includes(n))?"steel":o&&!s&&t.metalness===.25&&t.roughness===.4?"paint":null}function G_(i,t){var s;let e=fu.get(i);if(e||(e=new Map,fu.set(i,e)),e.has(t))return e.get(t);let n;if(["concrete","tile","asphalt","bark"].includes(t)){n=i.clone();const r=(s=i.map)==null?void 0:s.repeat;if(F_(n,t,(r==null?void 0:r.x)??3,(r==null?void 0:r.y)??3),i.map&&i.map.rotation)for(const a of["normalMap","roughnessMap","aoMap"]){const o=n[a].clone();o.rotation=i.map.rotation,o.center.copy(i.map.center),o.offset.copy(i.map.offset),o.needsUpdate=!0,n[a]=o}}else t==="glass"?(n=B_({color:i.color.clone(),opacity:i.transparent?i.opacity:1,office:!i.transparent}),n.side=i.side,n.depthWrite=i.depthWrite,n.transparent=i.transparent,n.opacity=i.opacity):t==="panel"?n=z_(i.color.clone()):t==="paint"?n=V_(i.color.getHexString().replace(/^/,"#")).clone():t==="steel"?(n=i.clone(),n.metalness=.75,n.roughness=.35):(t==="letters"||t==="lamp"||t==="sign")&&(n=new on({color:i.color.clone(),map:i.map||null,roughness:t==="letters"?.25:.55,metalness:0,emissive:t==="lamp"?16768936:14412542,emissiveIntensity:t==="lamp"?.65:.2,emissiveMap:i.map||null}));return n?(n.name=i.name,n.transparent=i.transparent,n.opacity=i.opacity,n.side=i.side,n.depthWrite=i.depthWrite,n.depthTest=i.depthTest,n.alphaTest=i.alphaTest,n.userData={...n.userData,senatiV20RenderMaterial:!0},e.set(t,n),n):i}function W_(i){if(!i.isMesh||Array.isArray(i.material)||!k_(i))return;const t=i.material,e=H_(i,t);e&&(i.material=G_(t,e))}const Ni=Object.freeze({rendimiento:Object.freeze({label:"Bajo · rendimiento",dpr:.9,shadow:512,enabled:!1,exposure:1.06,environment:.25,anisotropy:2,shadowEvery:1,pixels:14e5,bump:!1}),equilibrado:Object.freeze({label:"Medio · equilibrado",dpr:1.25,shadow:2048,enabled:!0,exposure:1.06,environment:.46,anisotropy:4,shadowEvery:2,pixels:23e5,bump:!0}),alto:Object.freeze({label:"Alto · recomendado",dpr:1.6,shadow:3072,enabled:!0,exposure:1.06,environment:.62,anisotropy:8,shadowEvery:1,pixels:36e5,bump:!0}),ultra:Object.freeze({label:"Ultra · GPU potente",dpr:2,shadow:4096,enabled:!0,exposure:1.06,environment:.76,anisotropy:16,shadowEvery:1,pixels:65e5,bump:!0})});function Uf(i,t="alto"){return Object.hasOwn(Ni,i)?i:Object.hasOwn(Ni,t)?t:"alto"}function X_(i,t,e,n,s=1){return Math.max(.55,Math.min(t,i.dpr,Math.sqrt(i.pixels/Math.max(1,e*n)))*Math.max(.65,Math.min(1,s)))}function q_(i,t){return t<48?Math.max(.65,i-.1):t<54?Math.max(.65,i-.05):t>=59?Math.min(1,i+.025):i}const ic=Object.freeze({day:{sky:13623541,ground:9273457,hemi:.75,sun:3,fill:.15,sunColor:16774368,environment:1},sunset:{sky:15841680,ground:9269353,hemi:1.05,sun:1.85,fill:.32,sunColor:16760960,environment:.7},rain:{sky:9017514,ground:7963274,hemi:1.35,sun:.55,fill:.35,sunColor:13754608,environment:.65},night:{sky:1582915,ground:5464445,hemi:.58,sun:.3,fill:.32,sunColor:10863862,environment:.32}}),Nf="senati3d.calidad-grafica",Ff="senati3d.resolucion-adaptativa",zf="senati3d.contacto-visual",Gl=new WeakMap;function Y_({mobile:i=!1}={}){return i?"equilibrado":"alto"}function Xc(i,t){try{return localStorage.getItem(i)??t}catch{return t}}function qc(i,t){try{localStorage.setItem(i,t)}catch{}}function j_(){var i;return Uf(Xc(Nf,Y_({mobile:window.innerWidth<750||!!((i=window.matchMedia)!=null&&i.call(window,"(pointer: coarse)").matches)})))}function Of(){return Xc(Ff,"true")==="true"}function Bf(){return Xc(zf,"false")==="true"}function Z_(i,t){const e=Gs(i);e.contact=!!t,e.postFailed=!1,!e.contact&&e.post&&(e.post.dispose(),e.post=null),qc(zf,String(e.contact))}function Gs(i){return Gl.has(i)||Gl.set(i,{key:"alto",adaptive:1,auto:Of(),frame:0,start:0,count:0,fps:0,lastScan:-1/0,materialState:new WeakMap,contact:Bf(),post:null,postFailed:!1,environment:null,climate:"day",context:null,lastDpr:0}),Gl.get(i)}function bo(i,t){const e=i.getSize(new wt),n=X_(Ni[t.key],window.devicePixelRatio||1,e.x,e.y,t.auto?t.adaptive:1);Math.abs(n-i.getPixelRatio())>.015&&i.setPixelRatio(n),t.lastDpr=n}function J_(i,t,e){const n=t.preview?"preview":"campus";if(t.environments??(t.environments={}),!t.environments[n])try{t.environments[n]=g_(i,t.preview)}catch(s){console.warn("IBL no disponible",s)}t.environment=t.environments[n]??null}function $_(i,t,e){const n=Ni[t.key],s=i.capabilities.getMaxAnisotropy(),r=new Set,a=new Set;e.traverseVisible(o=>{var c;if(!(!o.isMesh||!o.material)){W_(o);for(const l of Array.isArray(o.material)?o.material:[o.material]){if(!l||r.has(l))continue;r.add(l);const h=L_(l);let u=t.materialState.get(l);if((c=l.userData)!=null&&c.senatiAuthored){u||(u={authored:!0,normalMap:l.normalMap,roughnessMap:l.roughnessMap,aoMap:l.aoMap,roughness:l.roughness},t.materialState.set(l,u));const f=n.bump?u.normalMap:null,d=n.bump?u.roughnessMap:null,g=n.bump?u.aoMap:null;(l.normalMap!==f||l.roughnessMap!==d||l.aoMap!==g)&&(l.normalMap=f,l.roughnessMap=d,l.aoMap=g,l.roughness=n.bump?u.roughness:.85,l.needsUpdate=!0)}h&&!u&&(u={kind:h,normalMap:l.normalMap,roughnessMap:l.roughnessMap,normalScale:l.normalScale.clone(),roughness:l.roughness},t.materialState.set(l,u)),u&&!u.authored&&U_(l,u.kind,n.bump,u);for(const f of["map","normalMap","roughnessMap","bumpMap","aoMap"]){const d=l[f];if(!d||d.isRenderTargetTexture||a.has(d))continue;a.add(d);const g=Math.min(s,n.anisotropy);d.anisotropy!==g&&(d.anisotropy=g,d.needsUpdate=!0)}}}})}function cv({renderer:i,scene:t,hemi:e,sun:n,fill:s},r="day"){var l;const a=Gs(i),o=Object.hasOwn(ic,r)?r:"day",c=ic[o];a.climate=o,(l=t.background)!=null&&l.isColor?t.background.setHex(c.sky):t.background=new jt(c.sky),t.fog&&t.fog.color.copy(t.background),Df(t,a,o,a.preview),e&&(e.color.setHex(o==="night"?11192056:11917055),e.groundColor.setHex(c.ground),e.intensity=a.preview?Math.max(1.35,c.hemi):c.hemi),n&&(n.color.setHex(c.sunColor),n.intensity=c.sun),s&&(s.intensity=c.fill),t.environmentIntensity=Ni[a.key].environment*c.environment,i.shadowMap.needsUpdate=!0}function K_(i,t,{persist:e=!0}={}){var h,u;const{renderer:n,sun:s,scene:r,shadowRadius:a=54}=i,o=Uf(t),c=Ni[o],l=Gs(n);if(l.context=i,l.key=o,l.adaptive=1,l.lastScan=-1/0,l.preview=a<10,n.outputColorSpace=Oe,n.toneMapping=Ro,n.toneMappingExposure=1.05,n.shadowMap.enabled=c.enabled,n.shadowMap.type=rc,n.shadowMap.autoUpdate=!1,s){s.castShadow=c.enabled;const f=n.capabilities.maxTextureSize||4096,d=Math.max(512,Math.min(c.shadow,f));(s.shadow.mapSize.x!==d||s.shadow.mapSize.y!==d)&&((h=s.shadow.map)==null||h.dispose(),s.shadow.map=null,s.shadow.mapSize.set(d,d)),x_(s,l.preview,a),s.shadow.needsUpdate=!0}return o!=="rendimiento"&&J_(n,l),r.environment=o==="rendimiento"?null:((u=l.environment)==null?void 0:u.texture)??null,Df(r,l,l.climate,l.preview),r.environmentIntensity=c.environment*ic[l.climate].environment,bo(n,l),n.shadowMap.needsUpdate=!0,e&&qc(Nf,o),o}function Q_(i,t){const e=Gs(i);e.auto=!!t,e.adaptive=1,qc(Ff,String(e.auto)),bo(i,e)}function hv(i,t,e){var c;const n=Gs(i),s=performance.now(),r=Ni[n.key];if(n.start||(n.start=s),n.count++,n.frame++,s-n.start>=2e3&&(n.fps=Math.round(n.count*1e3/(s-n.start)),n.count=0,n.start=s,n.auto&&document.visibilityState!=="hidden"&&(n.adaptive=q_(n.adaptive,n.fps),bo(i,n)),n.stats)){const l=i.getDrawingBufferSize(new wt);n.stats.textContent=n.fps+" FPS · "+l.x+" × "+l.y+" px · escala "+Math.round(n.adaptive*100)+"%"}s-n.lastScan>=3500&&($_(i,n,t),bo(i,n),n.lastScan=s);const a=n.auto&&n.adaptive<.8?Math.max(2,r.shadowEvery):r.shadowEvery;i.shadowMap.enabled&&n.frame%a===0&&(i.shadowMap.needsUpdate=!0);const o=n.contact&&!n.postFailed&&n.key!=="rendimiento"&&n.adaptive>=.79&&e.isPerspectiveCamera;if(o)try{n.post||(n.post=new D_(i,t,e)),n.post.render(i,t,e,{ao:!0,bloom:n.key==="alto"||n.key==="ultra"})}catch(l){n.postFailed=!0,(c=n.post)==null||c.dispose(),n.post=null,console.warn("Oclusión desactivada:",l),i.setRenderTarget(null),i.render(t,e)}else i.render(t,e);return{fps:n.fps,scale:n.lastDpr,adaptive:n.adaptive,contact:o&&!n.postFailed}}function uv({container:i,renderer:t,sun:e,scene:n,shadowRadius:s=54,onChange:r}){const a={renderer:t,sun:e,scene:n,shadowRadius:s};let o=j_();const c=document.createElement("label");c.className="graphics-quality-control",c.htmlFor="senati-graphics-quality";const l=document.createElement("span");l.className="graphics-quality-title",l.textContent="Calidad visual · Campus PBR";const h=document.createElement("select");h.id="senati-graphics-quality",h.setAttribute("aria-label","Calidad gráfica del escenario 3D");for(const[S,y]of Object.entries(Ni)){const M=document.createElement("option");M.value=S,M.textContent=y.label,h.append(M)}const u=document.createElement("small");u.className="graphics-quality-caption",u.textContent="Cielo HDR procedural, PBR y sombras. Modo cinematográfico opcional.";const f=document.createElement("label");f.style.cssText="display:flex;gap:8px;align-items:center;font-size:11px;margin-top:6px";const d=document.createElement("input");d.type="checkbox",d.checked=Of(),f.append(d,document.createTextNode("Resolución adaptativa · objetivo 60 FPS"));const g=document.createElement("label");g.style.cssText=f.style.cssText;const m=document.createElement("input");m.type="checkbox",m.checked=Bf(),m.id="senati-contact-visual",g.append(m,document.createTextNode("Modo cinematográfico · GTAO + bloom"));const x=document.createElement("small");x.className="graphics-quality-caption",x.textContent="Midiendo FPS · objetivo 60",Gs(t).stats=x,c.append(l,h,u,x),i&&i.append(c,f,g),m.addEventListener("change",()=>Z_(t,m.checked));const p=S=>(o=K_(a,S),h.value=o,r&&r(o),o);return h.addEventListener("change",()=>p(h.value)),d.addEventListener("change",()=>Q_(t,d.checked)),p(o),{select:h,apply:p,get value(){return o}}}let Ea=null;function tv(){if(typeof document>"u")return null;if(Ea)return Ea;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");if(!t)return null;t.fillStyle="#e8edf3",t.fillRect(0,0,256,256);for(let n=0;n<256;n+=64)for(let s=0;s<256;s+=64)t.fillStyle=(s+n)/64%2===0?"#e7ebf0":"#edf1f5",t.fillRect(s+2,n+2,60,60),t.fillStyle="rgba(255,255,255,0.17)",t.fillRect(s+3,n+3,58,2);t.strokeStyle="rgba(74,97,123,.19)",t.lineWidth=2;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke(),t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();const e=new ii(i);return e.colorSpace=Oe,e.wrapS=e.wrapT=Sn,e.repeat.set(5,5),e.anisotropy=8,Ea=e,Ea}const pe=(i,t=.77,e=0)=>new on({color:i,roughness:t,metalness:e});function Vt(i,t,e,n,s,r,a,o,c=!0){const l=new $t(new Jn(Math.max(.005,t),Math.max(.005,e),Math.max(.005,n)),o);return l.position.set(s,r,a),l.castShadow=c,l.receiveShadow=!0,i.add(l),l}function ti(i,t,e,n,s){const r=new O(...t),a=new O(...e),o=a.clone().sub(r),c=new $t(new qn(n*.87,n,o.length(),10),s);return c.position.copy(r).add(a).multiplyScalar(.5),c.quaternion.setFromUnitVectors(new O(0,1,0),o.normalize()),c.castShadow=!0,i.add(c),c}function Xi(i,t,e,n,s,r){const a=new Go;s.forEach(([l,h],u)=>u?a.lineTo(-l,h):a.moveTo(-l,h)),a.closePath();const o=new Pr(a,{depth:n-e,bevelEnabled:!1});o.rotateY(Math.PI/2),o.translate(e,0,0);const c=new $t(o,r);return c.name=t,c.castShadow=c.receiveShadow=!0,i.add(c),c}function wo(i,t,e,n){i.save(),i.translate(t,e),i.scale(n,n),i.fillStyle="#fff";const s=[[-.38,.193],[-.49,0],[-.234,-.428],[.255,-.428],[.345,-.255],[-.166,-.255],[-.276,-.069],[-.172,.117],[.097,.117],[.117,.08],[.083,.041],[-.131,.034],[-.186,-.069],[-.124,-.179],[.393,-.179],[.503,.021],[.262,.441],[-.241,.441],[-.334,.276],[.186,.276],[.29,.076],[.179,-.103],[-.069,-.103],[-.097,-.069],[-.076,-.028],[.138,-.028],[.207,.08],[.145,.193]];i.beginPath(),s.forEach(([r,a],o)=>o?i.lineTo(r,a):i.moveTo(r,a)),i.closePath(),i.fill(),i.restore()}function du(){const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#f0efec",t.fillRect(0,0,128,128);let e=812;const n=()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296);for(let r=0;r<2100;r++)t.fillStyle=r%3===0?"#ffffff60":"#60564c23",t.fillRect(n()*128,n()*128,1+n()*2,1+n()*2);const s=new ii(i);return s.colorSpace=Oe,s.wrapS=s.wrapT=Sn,s.repeat.set(3,3),s}function Ta(i,{width:t,height:e,x:n,y:s,z:r,rotation:a=0,color:o,lines:c=[]}){const l=document.createElement("canvas");l.width=1600,l.height=Math.min(1600,Math.max(140,Math.round(1600*e/t)));const h=l.getContext("2d"),u=l.width,f=l.height;if(o&&(h.fillStyle=o,h.fillRect(0,0,u,f)),h.textBaseline="middle",c.length){const x=f*.135;wo(h,u*.14,f*.16,x),h.fillStyle="white",h.font=`800 ${x}px Arial`,h.textAlign="left",h.fillText("SENATI",u*.23,f*.16,u*.68),h.font=`600 ${f*.087}px Arial`,c.forEach((p,S)=>h.fillText(p,u*.095,f*(.35+.109*S),u*.83))}else wo(h,u*.25,f*.5,f*.7),h.fillStyle="white",h.font=`900 ${f*.92}px Arial`,h.textAlign="center",h.fillText("SENATI",u*.56,f*.51,u*.61);const d=new ii(l);d.colorSpace=Oe;const g=new Pn({map:d,transparent:!o,depthWrite:!!o}),m=new $t(new Mn(t,e),g);return m.position.set(n,s,r),m.rotation.y=a,i.add(m),m}function ev({shell:i,envelope:t,structure:e,roof:n,width:s,depth:r,levelHeight:a,levels:o,front:c,back:l,walkBounds:h,facadeColor:u,signColor:f}){const d=vt=>vt*s/56,g=vt=>vt*r/38,m=a*o,x=s*(27.8/34),p=d(1.15),S=p-x/2,y=p+x/2,M=pe(u,.91),I=pe(new jt(u).lerp(new jt("#d5d0c7"),.3),.87);M.map=I.map=du();const C=pe("#242c2e",.94),U=pe("#a8aba9",.56,.25),L=pe("#d4d9da",.4,.38),E=pe("#e5e7e7",.74),b=pe(f,.65),F=pe(new jt(f).multiplyScalar(.64),.7),W=["#2d434d","#455860","#5b727b","#27333a"].map(vt=>pe(vt,.29,.13)),Y=new Ui({color:"#90aeb9",roughness:.18,metalness:.04,transparent:!0,opacity:.49,depthWrite:!1,side:Be}),it=new on({color:"#dce3e6",roughness:.57,transparent:!0,opacity:.79}),st=[],ct=g(6.2),St=ct/o,et=.6,ft=(vt,Yt)=>(vt>0?c:l)+vt*(g(.14)+ct*(1-Yt/m)),yt=(vt,Yt)=>ft(vt,Yt*a)-vt*St*.4,At=(vt,Yt)=>yt(vt,Yt)+vt*.45,dt=vt=>y-vt*et;Vt(t,x,.48,r-2.4,p,-.18,0,I);for(const vt of[1,-1]){const Yt=new Ie;Yt.name=vt>0?"Fachada larga del jardín frontal":"Fachada larga del pasaje de talleres",i.add(Yt);const ee=15;for(let Re=0;Re<o;Re++){const w=Re*a,X=yt(vt,Re),at=dt(Re),K=at-S,Z=(S+at)/2,Tt=K/ee,Dt=w+a*.52,Ft=a*.42;Vt(Yt,K,a,.5,Z,w+a/2,X-vt*.25,C),Vt(Yt,K,a*.3,.34,Z,w+a*.15,X+vt*.13,I),Vt(Yt,K,a*.26,.62,Z,w+a*.87,X+vt*.14,M);for(let It=0;It<ee;It++){const Gt=S+Tt*(It+.5),qt=W[(Re*3+It*7+(vt>0?0:2))%W.length];Vt(Yt,Tt-.085,Ft,.05,Gt,Dt,X+vt*.03,qt,!1),Vt(Yt,.045,Ft,.11,Gt+Tt/2-.025,Dt,X+vt*.07,U,!1),Vt(Yt,Tt-.04,.055,.11,Gt,Dt+Ft*.26,X+vt*.07,U,!1),(It+Re)%3===0&&Vt(Yt,.038,Ft*.74,.085,Gt,Dt-Ft*.11,X+vt*.065,U,!1);for(const Xt of[.33,.66])Vt(Yt,.03,Ft,.05,Gt-Tt/2+Tt*Xt,Dt,X+vt*.06,C,!1)}for(const It of[Dt-Ft/2,Dt+Ft/2])Vt(Yt,K,.075,.2,Z,It,X+vt*.06,U,!1);for(let It=0;It<=5;It++){const Gt=S+K*It/5,qt=X+vt*.27,Xt=X+vt*.3;Xi(e,"Contrafuerte escalonado",Gt-d(.38),Gt+d(.38),[[qt-.48,w],[qt+.48,w],[Xt+.25,w+a*.74],[Xt-.25,w+a*.74]],M)}for(const[It,Gt]of[[1,1],[4,2],[8,1],[12,3],[6,4],[10,2],[2,3],[13,4]]){if(Gt!==Re)continue;const qt=S+Tt*(It+.5),Xt=w+a*.3+.25;Vt(Yt,.88,.49,.36,qt,Xt,X+vt*.11,E);const ie=new $t(new qn(.17,.17,.024,14),C);ie.rotation.x=Math.PI/2,ie.position.set(qt-.13,Xt,X+vt*.3),Yt.add(ie);for(let oe=0;oe<4;oe++)Vt(Yt,.19,.018,.026,qt+.22,Xt-.12+.08*oe,X+vt*.3,U,!1)}}const Jt=yt(vt,o-1)+vt*.1,Qt=dt(o-1),Ht=(Qt-S)*.97,me=(S+Qt)/2,Le=Math.min(5.6,a*1.45),De=m+Le/2+.17;Vt(i,Ht,Le,.28,me,De,Jt,b),Ta(i,{width:Ht-.16,height:Le-.14,x:me,y:De,z:Jt+vt*.151,rotation:vt>0?0:Math.PI,color:f});for(let Re=0;Re<10;Re++){const w=me+(Re/9-.5)*Ht*.94;Vt(i,.09,.27,.13,w,m+.14,Jt,C),ti(i,[w,m+.08,Jt-vt*1.2],[w,De+.18,Jt-vt*.15],.028,C)}const qe=pe("#7d848a",.62,.3);for(const Re of[me-Ht/2+.08,me+Ht/2-.08]){const w=Jt-vt*g(3.6),X=Jt-vt*.16;Xi(i,"Armazón lateral del letrero",Re-.05,Re+.05,[[w,m+.2],[X,m+.2],[X,De+Le/2]],qe);for(const at of[.33,.66])ti(i,[Re,m+.2,w+(X-w)*at],[Re,m+.2+(Le+.1)*at,w+(X-w)*at],.055,C)}const yn=At(vt,0)+vt*.3;st.push({x0:S,x1:y,z0:Math.min(vt>0?c:l,yn),z1:Math.max(vt>0?c:l,yn)})}const Mt=h.left,zt=Math.min(Mt-d(4),S-d(.12)),Lt=g(-3.25),rt=g(10.6),lt=rt-Lt,Rt=(Lt+rt)/2,pt=g(-.75),Pt=Math.min(1.32,lt*.113),kt=Math.min(3.2,a*.67),re=a*1.29,B=re-.29,gt=Pt*2+Math.min(.85,lt*.067),ht=pt-gt/2,ut=pt+gt/2,mt=ft(-1,0),xt=ft(1,0),bt=pe(new jt(u).multiplyScalar(.79),.94);bt.map=M.map,bt.color.set(u).multiplyScalar(.92);const Ct=pe(new jt(f).multiplyScalar(.58),.72),Kt=[[mt,0],[Lt,0],[Lt,m+.21],[Math.min(Lt-g(2),ft(-1,m)-g(.16)),m+.21]],Zt=[[rt,0],[xt,0],[Math.max(rt+g(1.8),ft(1,m-a*.82)+g(.16)),m-a*.82],[rt,m-a*.82]];Xi(t,"Muro lateral de concreto junto a la entrada",zt,Mt+.1,Kt,bt),Xi(t,"Volumen inclinado a la derecha de la entrada",zt,Mt+.1,Zt,bt),st.push({x0:zt,x1:Mt,z0:mt,z1:Lt},{x0:zt,x1:Mt,z0:rt,z1:xt});const P=new Ie;P.name="Entrada principal · plaza lateral",P.position.set(Mt,0,pt),P.rotation.y=-Math.PI/2,i.add(P);const T=new Ie;T.name="Puerta principal de vidrio de dos hojas",P.add(T);const $=[];for(const vt of[-1,1]){const Yt=new Ie;Yt.name=vt<0?"Hoja izquierda":"Hoja derecha",Yt.position.x=vt*Pt,T.add(Yt),$.push(Yt);const ee=-vt*(Pt-.027)/2,Jt=Pt-.035;Vt(Yt,Jt-.075,kt-.11,.043,ee,kt/2,0,Y,!1);for(const Ht of[-1,1])Vt(Yt,.047,kt,.071,ee+Ht*Jt/2,kt/2,0,L,!1);for(const Ht of[.035,kt-.025])Vt(Yt,Jt,.054,.071,ee,Ht,0,L,!1);Vt(Yt,Jt-.087,.29,.015,ee,1.08,.027,it,!1);const Qt=-vt*(Pt-.16);ti(Yt,[Qt,.93,.075],[Qt,1.3,.075],.018,L);for(const Ht of[.96,1.27])Vt(Yt,.028,.025,.063,Qt,Ht,.05,L,!1)}function D(){$[0].rotation.y=-Math.PI*.49,$[1].rotation.y=Math.PI*.49}D();const Q=gt/2-Pt;for(const vt of[-1,1])Vt(T,Q-.035,kt,.049,vt*(Pt+Q/2),kt/2,0,Y,!1),Vt(T,.063,B,.094,vt*gt/2,B/2,0,L,!1),Vt(T,.061,kt,.097,vt*(Pt+.04),kt/2,0,L,!1);const G=B-kt;Vt(T,gt,G,.06,0,kt+G/2,0,Y,!1);for(let vt=1;vt<4;vt++)Vt(T,.052,G,.1,-gt/2+gt*vt/4,kt+G/2,.01,L,!1);for(let vt=0;vt<=3;vt++)Vt(T,gt,.055,.1,0,kt+G*vt/3,.01,L,!1);const _t=Math.min(.53,G*.29);Vt(T,2*Pt,_t,.075,0,kt+_t/2+.09,.058,F);{const vt=2*Pt-.045,Yt=_t-.03,ee=Ta(T,{width:vt,height:Yt,x:0,y:kt+_t/2+.09,z:.099,color:f}),Jt=ee.material.map.image,Qt=Jt.getContext("2d"),Ht=Jt.width,me=Ht*Yt/vt;Qt.save(),Qt.scale(1,Jt.height/me),Qt.fillStyle=f,Qt.fillRect(0,0,Ht,me),wo(Qt,Ht*.17,me*.5,me*.68),Qt.fillStyle="#fff",Qt.textAlign="left",Qt.textBaseline="middle",Qt.font=`800 ${me*.62}px Arial`,Qt.fillText("SENATI",Ht*.34,me*.53,Ht*.58),Qt.restore(),ee.material.map.needsUpdate=!0}const A=ut+.045,V=rt-A,k=A+V*.5,R=Math.min(1.05,V*.085),z=re-.22,ot=z*.6,J=new Ie;J.name="Muro azul y directorio de escuelas",i.add(J);const nt=Mt-Math.min(d(2.3),Mt-zt-1),_=Mt+.1-nt,v=nt+_/2;Vt(J,_,z,k-R/2-A,v,z/2,(A+k-R/2)/2,Ct),Vt(J,_,z,rt-k-R/2,v,z/2,(rt+k+R/2)/2,Ct),Vt(J,_,ot,R,v,ot/2,k,Ct),Vt(J,.09,z-ot,R,nt+.55,(ot+z)/2,k,C),st.push({x0:nt,x1:Mt,z0:A,z1:rt}),Vt(J,.28,z,ht-Lt,Mt-.04,z/2,(ht+Lt)/2,M);const N=(k-R/2-A)*.91;Ta(J,{width:N,height:z*.69,x:nt-.014,y:z*.6,z:A+N*.54,rotation:-Math.PI/2,lines:["› Escuela de Tecnologías","  de la Información","› Escuela de Confecciones","› Centro de Idiomas"]});const H=Mt-zt,tt=new Ie;tt.name="Vuelos, barandas y paños azules del lateral",t.add(tt);const q=[re,a*1.72,a*3.52];for(const vt of q){if(vt>=m-.55||vt===re)continue;if(vt>a*2.5){const Ht=H-.9;Vt(tt,Ht,.3,lt,Mt+.1-Ht/2,vt,Rt,bt),Vt(tt,Ht,.055,lt,Mt+.1-Ht/2,vt-.18,Rt,Ct);continue}const Yt=re-.22,ee=vt-.2,Jt=zt+.3;Vt(tt,Mt+.1-Jt,ee-Yt,lt,(Mt+.1+Jt)/2,(ee+Yt)/2,Rt,M),Vt(tt,Mt+.1-Jt,.07,lt,(Mt+.1+Jt)/2,Yt-.03,Rt,E);const Qt=Jt+.08;for(const Ht of[ee+.32,ee+.55])ti(tt,[Qt,Ht,Lt+.12],[Qt,Ht,rt-.12],.024,L);for(let Ht=0;Ht<=16;Ht++){const me=Lt+.12+(lt-.24)*Ht/16;ti(tt,[Qt,ee,me],[Qt,ee+.58,me],.027,L)}}const j=a*1.72-.2,Et=Math.min(m-.55,a*3.52-.33);if(Et>j){const vt=Et-j,Yt=(Et+j)/2,ee=k-R/2-A,Jt=rt-(k+R/2);Vt(tt,.3,vt,ee,Mt-.22,Yt,A+ee/2,Ct),Vt(tt,.3,vt,Jt,Mt-.22,Yt,rt-Jt/2,Ct),Vt(tt,.09,vt,R,Mt+.03,Yt,k,C);const Qt=A-Lt,Ht=pe(new jt(u).multiplyScalar(.4),.95);Vt(tt,.12,vt,Qt,Mt+.05,Yt,Lt+Qt/2,Ht);const me=Math.min(1.3,H-.4),Le=4,De=w=>Lt+Qt*w/Le,qe=w=>j+vt*w/Le,yn=[[Lt,j],[A,j]];for(let w=Le-1;w>=0;w--)yn.push([De(w+1),qe(w+1)],[De(w),qe(w+1)]);Xi(tt,"Escalera de concreto pegada a la pared sobre la puerta",Mt+.1-me,Mt+.1,yn,pe(new jt(u).multiplyScalar(.5),.95));const Re=pe(new jt(u).lerp(new jt("#e4e0d8"),.35),.97);Re.map=M.map;for(let w=1;w<=Le;w++){const X=(De(w)+De(w-1))/2,at=Qt/Le;Vt(tt,me+.22,.1,at+.08,Mt+.1-(me+.22)/2,qe(w)+.05,X,Re,!1),Vt(tt,.1,.26,at,Mt+.1-me-.12,qe(w)-.1,X,pe(new jt(u).multiplyScalar(.62),.95),!1),Vt(tt,.05,vt/Le-.3,at-.04,Mt+.1-me-.1,qe(w)-.28-(vt/Le-.3)/2,X,E,!1)}}Vt(tt,.24,m-Et,lt,Mt+.06,(m+Et)/2,Rt,M);for(const vt of[a*3.98,a*4.62]){if(vt>=m-.65)continue;const Yt=12,ee=lt/Yt,Jt=a*.3;for(let Qt=0;Qt<Yt;Qt++){const Ht=Lt+(Qt+.5)*ee;Vt(tt,.085,Jt,ee-.05,Mt-.25,vt,Ht,W[Qt%W.length],!1),Vt(tt,.12,Jt,.055,Mt-.29,vt,Ht+ee/2,E,!1)}for(const Qt of[-1,1])Vt(tt,.14,.08,lt,Mt-.3,vt+Qt*Jt/2,Rt,E,!1)}Ot();function Ot(){const vt=new Ie;vt.name="Fachada SENATI · volúmenes de la referencia",i.add(vt);const Yt=pe("#d9dcda",.78),ee=pe("#b4b8b6",.85),Jt=Mt-zt,Qt=a*1.02,Ht=m-Qt/2+.4,me=Jt+1.35,Le=Mt-me/2+.1;Vt(vt,me,Qt,lt*.97,Le,Ht,Rt,Yt);for(let Dt=1;Dt<12;Dt++)Vt(vt,.025,Qt-.12,.05,Le-me/2-.012,Ht,Rt+lt*.97*(Dt/12-.5),ee,!1);const De=m-a*.82;Xi(vt,"Cierre superior del paño derecho",Mt+.9,Mt+1.25,[[rt,De-.1],[ft(1,De),De-.1],[ft(1,m),m+.2],[rt,m+.2]],M);const qe=Math.min(g(3.5),lt*.27),yn=m+a*.86,Re=Mt+.8,w=zt-1.45,X=bt.clone();X.color.multiplyScalar(1.08),Vt(vt,Re-w,yn+1.35,qe,(Re+w)/2,(yn-1.35)/2,rt+qe/2-.12,X),st.push({x0:w,x1:zt,z0:rt-.12,z1:rt+qe-.12});for(let Dt=0;Dt<6;Dt++){const Ft=Lt-g(2.6)+Dt*(lt+g(1.6))/6;ti(vt,[zt+.35,m,Ft],[zt+.35,m+1.55,Ft],.03,L),Vt(vt,.22,.24,.3,zt+.28,m+1.6,Ft,E)}const at=Math.min(g(2.7),lt*.2),K=a*1.18,Z=.55,Tt=(Dt,Ft,It,Gt,qt,Xt,ie,oe)=>{const _e=Ta(vt,{width:Ft,height:It,x:Gt,y:qt,z:Xt,rotation:ie,color:oe}),de=_e.material.map.image,se=de.getContext("2d"),Wt=de.width,he=Wt*It/Ft;se.save(),se.scale(1,de.height/he),se.fillStyle=oe,se.fillRect(0,0,Wt,he),wo(se,Wt*.22,he*.075,Wt*.17),se.fillStyle="#fff",se.textAlign="left",se.textBaseline="middle",se.font=`800 ${Wt*.14}px Arial`,se.fillText("SENATI",Wt*.35,he*.075,Wt*.55),se.textAlign="center",se.font=`800 ${Wt*.13}px Arial`,Dt.forEach((Ue,be)=>se.fillText(Ue,Wt*.5,he*(.18+.095*be),Wt*.9)),se.fillStyle="#35b8e8",se.fillRect(Wt*.08,he*.43,Wt*.84,he*.012);for(let Ue=0;Ue<7;Ue++)se.fillRect(Wt*.12,he*(.5+.06*Ue),Wt*(.76-.07*(Ue%3)),he*.009);se.restore(),_e.material.map.needsUpdate=!0,_e.name="Banderola · "+Dt.join(" ");const te={x:Math.sin(ie),z:Math.cos(ie)},Se={x:Math.cos(ie),z:-Math.sin(ie)},en=Vt(vt,Ft+.1,It+.1,.12,Gt-te.x*.07,qt,Xt-te.z*.07,L);en.rotation.y=ie;for(const Ue of[-.32,.32])for(const be of[-.3,.3]){const ve=Gt+Se.x*Ft*be,Me=Xt+Se.z*Ft*be;ti(vt,[ve-te.x*.12,qt+It*Ue,Me-te.z*.12],[ve-te.x*Z,qt+It*Ue,Me-te.z*Z],.035,L)}};Tt(["TECNOLOGÍAS","DE LA","INFORMACIÓN"],at,K,zt-Z,K/2+.62,Lt-at/2-g(.35),-Math.PI/2,"#0b3f9c"),Tt(["PROGRAMAS","MODULARES","DE CAPACITACIÓN"],Math.min(1.5,Jt*.8),K*.9,zt+(Mt-zt)*.42,K*.45+.62,Lt+Z,0,"#0a6f9e")}const ne=1.35,ae=-.012,Pe=ft(-1,0)-.86,Te=ft(1,0)+.86,dn=(vt,Yt,ee,Jt,Qt,Ht,me=ae)=>{const Le=Vt(i,ee-Yt,ne+me,Qt-Jt,(Yt+ee)/2,(me-ne)/2,(Jt+Qt)/2,Ht);Le.name=vt};dn("Relleno de la base",Mt,y+.3,Pe+.2,Te-.2,M,-.4),dn("Base del paño izquierdo",zt+.02,Mt,Pe+.2,Lt,M),dn("Base del paño derecho",zt+.02,Mt,rt,Te-.2,M);for(const[vt,Yt]of[[Pe-.08,Pe+.22],[Te-.22,Te+.08]])dn("Muro azul de la base",zt,y+.55,vt,Yt,b,.1);dn("Muro azul del extremo",y+.25,y+.55,Pe+.22,Te-.22,b,.1);for(let vt=0;vt<o;vt++){const Yt=yt(-1,vt)-.2,ee=yt(1,vt)+.2,Jt=dt(vt);Vt(t,.43,a,ee-Yt,Jt+.115,vt*a+a/2,(Yt+ee)/2,M),Vt(t,.9,a*.26,ee-Yt+.5,Jt+.1,vt*a+a*.87,(Yt+ee)/2,M)}const Dn=(()=>{const vt=new Ie;vt.name="Posterior V17 · volúmenes y portal abierto",t.add(vt);const Yt=y,ee=Nt=>Yt+d(Nt),Jt=g,Qt=m,Ht=a,me=pe("#eaeae4",.78),Le=pe("#f3f4f0",.66),De=pe("#BFA78F",.91),qe=pe("#8A7B6E",.96),yn=du();De.map=qe.map=yn,De.bumpMap=qe.bumpMap=yn,De.bumpScale=.045,qe.bumpScale=.035;const Re=pe("#0047AB",.62),w=pe("#162631",.26,.23),X=pe("#17467A",.21,.2),at=new Ui({color:"#91b7c7",roughness:.13,metalness:.06,transparent:!0,opacity:.38,depthWrite:!1,side:Be}),K=(Nt,ye,Ce,Je,$e,Ke,gn,xn,On=!0)=>{const Kn=Vt(vt,Ce-ye,$e-Je,gn-Ke,(ye+Ce)/2,(Je+$e)/2,(Ke+gn)/2,xn,On);return Kn.name=Nt,Kn},Z=(Nt,ye,Ce,Je,$e,Ke,gn,xn)=>{const On=K(Nt,ye,Ce,Je,$e,Ke,gn,xn);return $e>1&&st.push({x0:ye,x1:Ce,z0:Ke,z1:gn}),On},Tt=ee(10),Dt=Tt-4,Ft=Dt-.24,It=Tt-.7,Gt=It-1.35,qt=Tt+3.2,Xt=Jt(-14.6);for(const Nt of[1,-1]){const ye=Nt>0?Jt(14.65):Xt,Ce=ft(Nt,0),Je=ft(Nt,Qt),$e=Nt>0?Gt-.18:Dt;Xi(vt,Nt>0?"Borde posterior inclinado izquierdo":"Borde posterior inclinado derecho",ee(-4.1),$e,[[ye,0],[Ce,0],[Je,Qt+.12],[ye,Qt+.12]],De),st.push({x0:ee(-4.1),x1:$e,z0:Math.min(ye,Ce),z1:Math.max(ye,Ce)})}Z("Aleta azul SENATI",ee(-.2),Gt,0,Qt+2.85,Jt(12.7),Jt(15.05),Re);function ie({name:Nt,x0:ye,x1:Ce,y0:Je,y1:$e,z0:Ke,z1:gn,winY0:xn,winY1:On,count:Kn,gap:Oi,material:En,glass:cs=w}){const ri=Ce-.24,$c=(gn-Ke)/Kn;K(Nt+" · fondo",ye,ri,Je,$e,Ke,gn,En),K(Nt+" · antepecho",ri,Ce,Je,xn,Ke,gn,En),K(Nt+" · dintel",ri,Ce,On,$e,Ke,gn,En);for(let Fr=0;Fr<Kn;Fr++){const tl=Ke+Fr*$c,Kc=tl+$c,Qc=tl+Oi/2,th=Kc-Oi/2;K(Nt+" · machón",ri,Ce,xn,On,tl,Qc,En),K(Nt+" · ventana "+(Fr+1),ri+.025,ri+.065,xn+.035,On-.035,Qc+.035,th-.035,cs,!1),K(Nt+" · machón",ri,Ce,xn,On,th,Kc,En)}}const oe=Jt(6.9),_e=Jt(12.2);for(let Nt=0;Nt<2;Nt++)ie({name:"Bloque blanco inferior N"+(Nt+1),x0:ee(.05),x1:It,y0:Nt*Ht,y1:(Nt+1)*Ht,z0:oe,z1:_e,winY0:Nt*Ht+Ht*.3,winY1:Nt*Ht+Ht*.72,count:1,gap:(_e-oe)*.58,material:me});st.push({x0:ee(.05),x1:It,z0:oe,z1:_e});const de=Jt(.65),se=Jt(12.55),Wt=Qt-.13,he=Qt-Ht*1.85;ie({name:"Voladizo superior blanco",x0:ee(-.85),x1:qt,y0:he,y1:Wt,z0:de,z1:se,winY0:he+Ht*.47,winY1:he+Ht*.88,count:7,gap:(se-de)/7*.48,material:me}),K("Sofito del gran voladizo blanco",Tt,qt-.015,he-.1,he-.008,de,se,Le),K("Paño oscuro bajo voladizo blanco",ee(.1),Gt-.28,2*Ht,he-.11,oe,_e,w);for(const Nt of[2*Ht+.11,2*Ht+.61])K("Baranda de bloque blanco",It-.1,It-.055,Nt,Nt+.045,oe,_e,L,!1);for(let Nt=oe+.12;Nt<_e;Nt+=.9)K("Poste de baranda de bloque blanco",It-.12,It-.045,2*Ht,2*Ht+.66,Nt,Nt+.045,L,!1);for(let Nt=1;Nt<7;Nt++)K("Junta de revestimiento blanco",qt+.002,qt+.008,he+Ht*.91,Wt-.08,de+(se-de)*Nt/7-.009,de+(se-de)*Nt/7+.009,Le,!1);const te=Jt(-9.65),Se=Jt(-1.1),en=(te+Se)/2,Ue=Se-te,be=Math.min(Ht*2-.18,Qt*.45),ve=Tt+.55,Me=ve-3.5,Ye=ee(.65),Ne=g(.56),We=Jt(-10.65),Mi=Jt(.6);Z("Jamba estructural posterior derecha",ee(-.25),Tt,0,be,We,te-Ne,De),Z("Jamba estructural posterior izquierda",ee(-.25),Tt,0,be,Se+Ne,Mi,De);for(const[Nt,ye,Ce]of[["derecha",te-Ne,te],["izquierda",Se,Se+Ne]])Z("Marco blanco lateral "+Nt,Ye,ve,0,be+.38,ye,Ce,Le);K("Gran marquesina de concreto",Me-.65,ve+.22,be,be+.55,te-Ne,Se+Ne,De),K("Sofito blanco del portal",Me-.65,ve+.2,be-.065,be-.008,te-Ne,Se+Ne,Le,!1),K("Cielo raso del portal",Ye,Me-.65,be-.09,be,te,Se,me),K("Pavimento del vestíbulo",Ye,ve+.22,-.09,.035,te-Ne,Se+Ne,me,!1);const pn=[.035,Math.min(2.5,be*.32),be*.53,be*.765,be-.025],Si=Ue/4;for(let Nt=0;Nt<4;Nt++)for(let ye=0;ye<4;ye++){const Ce=te+ye*Si,Je=Ce+Si,$e=pn[Nt]+.055,Ke=pn[Nt+1]-.055,gn=K("Mampara posterior "+(Nt+1)+"×"+(ye+1),Me-.035,Me+.015,$e,Ke,Ce+.055,Je-.055,Nt===0?at:Nt===1&&ye%2===0?X:ye===1?w:X,!1);Nt===0&&[1,2].includes(ye)&&(gn.name+=" · hoja corrediza")}for(let Nt=0;Nt<=4;Nt++)K("Montante aluminio",Me+.025,Me+.13,pn[0],be,te+Si*Nt-.045,te+Si*Nt+.045,L,!1);for(const Nt of pn)K("Travesaño aluminio",Me+.025,Me+.13,Nt-.035,Nt+.035,te,Se,L,!1);for(const Nt of[en-.22,en+.22])K("Tirador de puerta",Me+.15,Me+.22,.92,1.52,Nt-.027,Nt+.027,L,!1);K("Carril de puertas corredizas",Me-.12,Me+.2,pn[1]-.045,pn[1]+.045,te+Si,Se-Si,L,!1),K("Fondo del vestíbulo posterior",Ye,Ye+.2,0,be-.09,te,Se,pe("#364954",.85),!1);const Vf=new Pn({color:"#fff4d9"});for(const Nt of[en-Si,en,en+Si])K("Luz de vestíbulo",Ye+.55,Me-.8,be-.15,be-.11,Nt-.12,Nt+.12,Vf,!1);const os=be+.55,Ko=Math.max(os+.9,Qt-Ht*1.72);K("Cuerpo beige del logotipo SENATI",ee(-.3),Tt,os,Ko,We,Mi,De),K("Remate vertical del cuerpo central",ee(-.3),Tt,Ko,Qt,We,Mi,De);const Dr=Jt(-14.6),Ir=We;Z("Zócalo del ala posterior derecha",ee(-.3),Dt,0,Ht,Dr,Ir,De);for(let Nt=1;Nt<o;Nt++){const ye=Nt*Ht,Ce=(Nt+1)*Ht,Je=Ft-Nt*.1;ie({name:"Concreto escalonado alto "+Nt,x0:ee(-.3),x1:Je,y0:ye,y1:Ce,z0:Dr,z1:Ir,winY0:ye+Ht*.27,winY1:ye+Ht*.66,count:2,gap:(Ir-Dr)*.07,material:De,glass:Nt===o-2?X:w}),K("Fascia de concreto "+Nt,Je,Dt,Ce-.21,Ce,Dr,Ir,qe)}for(let Nt=os+Ht;Nt<Qt-.2;Nt+=Ht)K("Junta horizontal de concreto",Tt+.003,Tt+.009,Nt,Nt+.023,We+.05,Mi-.05,qe,!1);function Yc(Nt,ye,Ce,Je,$e,Ke,gn=[]){const xn=new Go;ye.forEach(([Oi,En],cs)=>cs?xn.lineTo(Oi*$e,En*Ke):xn.moveTo(Oi*$e,En*Ke)),xn.closePath();for(const Oi of gn){const En=new Eo;Oi.forEach(([cs,Qo],ri)=>ri?En.lineTo(cs*$e,Qo*Ke):En.moveTo(cs*$e,Qo*Ke)),En.closePath(),xn.holes.push(En)}const On=new Pr(xn,{depth:.1,bevelEnabled:!1});On.rotateY(Math.PI/2);const Kn=new $t(On,Le);Kn.position.set(Tt+.035,Je,Ce),Kn.name=Nt,Kn.castShadow=!0,vt.add(Kn)}const Ws=Ko-os,kf=os+Ws*.7,Hf=Math.min(g(2.7),Ws*.56),Gf=Ws*.44;Yc("Isotipo SENATI en relieve",[[-.38,-.193],[-.49,0],[-.234,.428],[.255,.428],[.345,.255],[-.166,.255],[-.276,.069],[-.172,-.117],[.097,-.117],[.117,-.08],[.083,-.041],[-.131,-.034],[-.186,.069],[-.124,.179],[.393,.179],[.503,-.021],[.262,-.441],[-.241,-.441],[-.334,-.276],[.186,-.276],[.29,-.076],[.179,.103],[-.069,.103],[-.097,.069],[-.076,.028],[.138,.028],[.207,-.08],[.145,-.193]],en,kf,Hf,Gf);const Wf={S:[[0,1],[1,1],[1,.8],[.22,.8],[.22,.6],[1,.6],[1,0],[0,0],[0,.2],[.78,.2],[.78,.4],[0,.4]],E:[[0,0],[0,1],[1,1],[1,.8],[.24,.8],[.24,.59],[.86,.59],[.86,.39],[.24,.39],[.24,.2],[1,.2],[1,0]],N:[[0,0],[0,1],[.24,1],[.78,.36],[.78,1],[1,1],[1,0],[.76,0],[.22,.64],[.22,0]],A:[[0,0],[.34,1],[.66,1],[1,0],[.76,0],[.68,.24],[.32,.24],[.24,0]],T:[[0,1],[1,1],[1,.78],[.62,.78],[.62,0],[.38,0],[.38,.78],[0,.78]],I:[[.3,0],[.3,1],[.7,1],[.7,0]]},Xf=Math.min(g(6.8),Ue*.83),jc=Xf/7.1,qf=Math.min(Ht*.45,Ws*.27);[..."SENATI"].forEach((Nt,ye)=>Yc("Letra "+Nt,Wf[Nt].map(([Ce,Je])=>[Ce-.5,Je-.5]),en+(2.5-ye)*jc*1.18,os+Ws*.245,jc,qf,Nt==="A"?[[[-.11,-.06],[.11,-.06],[0,.23]]]:[]));const Xs=Jt(-15.1),qs=Jt(12.25),ls=Math.min(2.65,Ht*.73),Lr=Qt+.4+ls/2,Ur=Tt+.35,Zc=qs-Xs;K("Cartel azul posterior completo",Ur-.22,Ur,Lr-ls/2,Lr+ls/2,Xs,qs,Re);const mn=document.createElement("canvas");mn.width=3072,mn.height=Math.round(mn.width*ls/Zc);const yi=mn.getContext("2d");yi.fillStyle="#0047AB",yi.fillRect(0,0,mn.width,mn.height),yi.fillStyle="#fff",yi.font=`700 ${Math.floor(mn.height*.38)}px Arial`,yi.textBaseline="middle",yi.textAlign="center",yi.fillText("Excelencia en",mn.width/2,mn.height*.28,mn.width*.93),yi.fillText("Formación Tecnológica",mn.width/2,mn.height*.72,mn.width*.93);const Jc=new ii(mn);Jc.colorSpace=Oe;const Nr=new $t(new Mn(Zc-.06,ls-.06),new Pn({map:Jc}));Nr.name="Texto posterior completo",Nr.rotation.y=Math.PI/2,Nr.position.set(Ur+.018,Lr,(Xs+qs)/2),vt.add(Nr);for(const Nt of[Xs+.3,qs-.3,(Xs+qs)/2])ti(vt,[ee(.7),Qt+.18,Nt],[Ur-.23,Lr-ls*.34,Nt],.09,U);return st.push({x0:ee(-.25),x1:Me+.03,z0:te,z1:Se}),{baseX:ee(-.35),frontX:Math.max(ve+.22,It,Tt),lowFace:It,logoFace:Tt,cantFace:qt,wingFace:Dt,blueFace:Gt,doorX:Me,doorZ:en,doorZ0:te,doorZ1:Se,z0:ft(-1,0),z1:ft(1,0),leftBlockZ:Jt(9.5)}})(),si=Mt-.06,vi=y+1.35;return Vt(n,vi-si,.45,yt(1,o-1)-yt(-1,o-1)+1,(si+vi)/2,m+.15,(yt(1,o-1)+yt(-1,o-1))/2,I),{entry:{side:"left",x:Mt,z:pt,halfWidth:Pt,frontZ:c,approach:{x:zt-d(6.6),z:pt,yaw:-Math.PI/2}},entranceLayout:{westX:zt,blueX:nt,recessStart:Lt,recessEnd:rt,blueStart:A,doorX:Mt,doorZ:pt,halfWidth:Pt},rightBoundary:y+.7,obstacles:st,rear:Dn,setDoorOpen:D}}function pu({shell:i,envelope:t,roof:e,interior:n,mode:s="exterior",roofVisible:r=!1}){for(const a of[i,t])a.traverse(o=>{o.isMesh&&o.userData.originalMaterial&&(o.material=s==="transparente"?o.userData.ghostMaterial:o.userData.originalMaterial)});i.visible=s!=="estructura",t.visible=s!=="estructura",n.visible=s!=="exterior",e.visible=!!r&&s!=="estructura"}function nv(i,t,e){const n=r=>({...r,x0:t(r.x0),x1:t(r.x1),z0:e(r.z0),z1:e(r.z1)}),s=r=>({...r,x:t(r.x),xMin:t(r.xMin),xMax:t(r.xMax),zTop:e(r.zTop),zBottom:e(r.zBottom),...r.accessZ===void 0?{}:{z:e(r.z),accessZ:e(r.accessZ)}});return{rooms:i.rooms.map(n),bathrooms:i.bathrooms.map(n),walls:i.walls.map(n),atrium:n(i.atrium),corridor:{...i.corridor},doors:i.doors.map(r=>({...r,x:t(r.x),z:e(r.z)})),stairs:i.stairs.map(s),elevators:i.elevators.map(s)}}function fv(i,{width:t=ec,depth:e=nc,levelHeight:n=e_,levels:s=6,mode:r="exterior",roofVisible:a=!1,facadeColor:o="#988e83",signColor:c="#1251cb"}={}){const l=new Ie;l.name="Dirección Nacional SENATI · V20: concreto natural y relieve posterior",i.add(l);const{x:h,z:u}=n_(t,e);l.scale.set(1,1,1);const f=D=>D*h,d=D=>D*u,g=nv(pi,f,d),m=Cf.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),x=a_.map(D=>({...D,x:f(D.x),z:d(D.z)})),p=r_.map(D=>({axis:D.axis,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),S=o_.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),zTop:d(D.zTop),zBottom:d(D.zBottom)})),y=Gc.map(D=>({...D,x:f(D.x),xMin:f(D.xMin),xMax:f(D.xMax),z:d(D.z),zTop:d(D.zTop),zBottom:d(D.zBottom),accessZ:d(D.accessZ)})),M=y[0],I=s_.map(D=>({...D,x0:f(D.x0),x1:f(D.x1),z0:d(D.z0),z1:d(D.z1)})),C=new Ie;C.name="Fachada",l.add(C);const U=new Ie;U.name="Soportes inclinados visibles",l.add(U);const L=new Ie;L.name="Muros envolventes",l.add(L);const E=new Ie;E.name="Losas esquemáticas (no verificadas)",l.add(E);const b=new Ie;b.name="Azotea",l.add(b);const F=new Ie;F.name="Acceso y entorno referencial",l.add(F);const W=pe(c,.48),Y=new Ui({color:8699348,roughness:.16,metalness:.08,transparent:!0,opacity:.63,depthWrite:!1,side:Be}),it=n*s,st={left:f(-13.02*56/34),right:f(14.48*56/34),back:d(-8.7*38/20),front:d(8.7*38/20)},ct=Math.max(e/2-2.2,st.front+.2),St=Math.min(-e/2+1.16,st.back-.2),et=ev({shell:C,envelope:L,structure:U,roof:b,width:t,depth:e,levelHeight:n,levels:s,front:ct,back:St,walkBounds:st,facadeColor:o,signColor:c}),ft=new on({color:16777215,roughness:.82,map:tv()}),yt=pe(5268851,.58,.26),At=pe(15001835,.63),dt=pe(15921386,.88),Mt=pe(16317179,.43),zt=pe(9727050,.77);pe(4685223,.73);const Lt=pe(5465979,.34,.62),rt=new Ie;rt.name="Dos escaleras · comunicación vertical",E.add(rt);const lt=new Ie;lt.name="Ascensor didáctico · cabina y puertas",E.add(lt);const Rt=[],pt=Array.from({length:s},()=>[]),Pt=.12,kt=n-.17,re=[...S.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom})),...y.map(D=>({x0:D.xMin,x1:D.xMax,z0:D.zTop,z1:D.zBottom}))];function B(D,Q){const G=g.atrium,_t={x0:G.x0,x1:G.x1,z0:G.z0,z1:G.z1},A=Q?[...re,_t,...Math.abs(D-n)<.001?g.stairs.map(R=>({x0:R.xMin,x1:R.xMax,z0:R.zTop,z1:R.zBottom})):[]]:[],V=[st.left,st.right,...Q?A.flatMap(R=>[R.x0,R.x1]):[]].sort((R,z)=>R-z),k=[st.back,st.front,...Q?A.flatMap(R=>[R.z0,R.z1]):[]].sort((R,z)=>R-z);for(let R=0;R<V.length-1;R++)for(let z=0;z<k.length-1;z++){const ot=V[R],J=V[R+1],nt=k[z],_=k[z+1],v=(ot+J)/2,N=(nt+_)/2;Q&&A.some(H=>v>H.x0&&v<H.x1&&N>H.z0&&N<H.z1)||J-ot<.01||_-nt<.01||Vt(E,J-ot,.15,_-nt,v,D,(nt+_)/2,ft,!1)}}const gt=(D,Q,G,_t,A,V=kt)=>{_t-G>.04&&Vt(D,Pt,V,_t-G,Q,A+V/2,(G+_t)/2,dt,!1)},ht=(D,Q,G,_t,A,V=kt)=>{_t-G>.04&&Vt(D,_t-G,V,Pt,(G+_t)/2,A+V/2,Q,dt,!1)};function ut(D,Q="#24527a"){const G=document.createElement("canvas");G.width=1024,G.height=192;const _t=G.getContext("2d");_t.fillStyle=Q,_t.fillRect(0,0,G.width,G.height),_t.fillStyle="#fff",_t.textAlign="center",_t.textBaseline="middle",_t.font="bold 79px Arial",_t.fillText(D,512,96,996);const A=new ii(G);return A.colorSpace=Oe,new Pn({map:A,side:Be})}function mt(D,Q,G,_t,A=2.7,V="#24527a",k=.06){const R=new $t(new Mn(A,.36),ut(Q,V));R.rotation.x=-Math.PI/2,R.position.set(G,k,_t),D.add(R)}function xt(D,Q,G,_t){const A=.72*h,V=2*A-.04,k=new Ie;k.position.set(Q.x-A+.02,_t,Q.z),D.add(k),Vt(k,V,2.4,.052,V/2,1.22,0,Q.kind==="bathroom"?dt:Y,!1),Vt(k,.04,2.4,.07,V-.02,1.22,0,Lt,!1),Rt.push({floor:G,id:Q.id,label:Q.label,x:Q.x,z:Q.z,side:"z",pivot:k,rotation:(Q.roomSide==="upper"?1:-1)*Math.PI*.47,open:!1,halfWidth:A}),ht(D,Q.z,Q.x-A,Q.x+A,_t+2.44,Math.max(.05,kt-2.44))}function bt(D,Q,G,_t,A,V){const k=V("#506573",.58,.26);function R(z,ot,J,nt){A(D,z,1.05,ot,J,_t+.6,nt,k,!1),G.push({x0:J-z/2,x1:J+z/2,z0:nt-ot/2,z1:nt+ot/2})}for(const z of Q){for(const ot of[z.xMin-.07,z.xMax+.07])R(.1,z.zBottom-z.zTop,ot,(z.zTop+z.zBottom)/2);R(z.xMax-z.xMin+.2,.1,z.x,z.zBottom+.07)}}function Ct(D,Q,G,_t,A,V,k,R,z){const ot=R("#f7f8f4",.34),J=R("#b8d7db",.67),nt=R("#e0e7e8",.81),_=R("#7a8994",.45,.35);function v(N,H,tt,q,j,Et,Ot){k(D,N,H,tt,q,A+j,Et,Ot,!1),_t.push({x0:q-N/2,x1:q+N/2,z0:Et-tt/2,z1:Et+tt/2})}for(const N of Q){const H=(N.x0+N.x1)/2,tt=(N.z0+N.z1)/2,q=N.x1-N.x0,j=N.z1-N.z0,Et=N.side==="upper"?-1:1,Ot=Et<0?N.z0:N.z1;k(D,q-.16,.018,j-.16,H,A+.09,tt,J,!1),z(D,N.label,H,tt,Math.min(q-.3,3.2),"#17677b",A+.113);const ne=Ot-Et*.83;for(const ae of[-q*.24,q*.24]){const Pe=H+ae;v(.48,.39,.66,Pe,.25,ne,ot),v(.48,.44,.22,Pe,.65,ne+Et*.25,ot),k(D,.44,.045,.46,Pe,A+.48,ne-Et*.05,ot,!1)}v(.1,2.02,Math.min(2,j*.27),H,1.02,Ot-Et*Math.min(1,j*.135),nt);for(const ae of[tt-.55,tt+.55]){const Pe=N.x0+.43;v(.64,.1,.78,Pe,.82,ae,ot),v(.28,.65,.26,Pe,.41,ae,ot),k(D,.045,.19,.045,Pe-.16,A+.96,ae,_,!1)}k(D,.035,.8,1.65,N.x0+.07,A+1.49,tt,_,!1)}for(const N of G){for(const H of[N.xMin-.075,N.xMax+.075])v(.12,V-.17,N.zBottom-N.zTop,H,(V-.17)/2,(N.zTop+N.zBottom)/2,nt);z(D,N.name,N.x,N.zBottom+.85,3.25,"#20684b",A+.101),z(D,"ESCALERA / SALIDA",N.x,N.zTop-.85,3.1,"#20684b",A+.101)}}for(let D=0;D<s;D++){const Q=D*n;B(Q,D!==0);const G=new Ie;G.name=`Planta ${D+1} · salas, pasillos, dos escaleras y ascensor`,E.add(G);const _t=D===0?g.rooms:m,A=D===0?g.bathrooms:I,V=D===0?g.stairs:S,k=D===0?g.elevators:y;for(const R of D===0?g.walls:p)R.axis==="z"?ht(G,R.z0,R.x0,R.x1,Q):gt(G,R.x0,R.z0,R.z1,Q),pt[D].push({x0:Math.min(R.x0,R.x1)-.11,x1:Math.max(R.x0,R.x1)+.11,z0:Math.min(R.z0,R.z1)-.11,z1:Math.max(R.z0,R.z1)+.11});for(const R of k)pt[D].push({x0:R.xMin-.12,x1:R.xMin+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMax-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zBottom+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zTop-.12,z1:R.zTop+.12},{x0:R.xMin-.12,x1:R.xMax+.12,z0:R.zBottom-.12,z1:R.zBottom+.12});for(const R of D===0?g.doors:x)xt(G,R,D,Q);D!==0&&Ct(G,A,V,pt[D],Q,n,Vt,pe,mt);for(const R of _t){const z=(R.x0+R.x1)/2,ot=(R.z0+R.z1)/2;if(D!==0&&mt(G,`${D+1} · ${R.label}`,z,ot,Math.min(2.8,R.x1-R.x0-.2),"#2e5680",Q+.09),R.pcs){const J=z+(R.side==="lower"?-1.7*h:0),nt=R.z0+.75;Vt(G,Math.min(1.6,R.x1-R.x0-.22),.8,.07,J,Q+1.69,R.z0+.18,Mt,!1),Vt(G,1.05,.08,.56,J,Q+.78,nt,zt);for(const _ of[-.44,.44])Vt(G,.07,.74,.45,J+_,Q+.39,nt,zt,!1);pt[D].push({x0:J-.525,x1:J+.525,z0:nt-.28,z1:nt+.28})}}D!==0&&mt(G,"GALERÍA · PISO "+(D+1),0,d(5.55),4.1,"#246a61",Q+.092),D===1&&bt(G,g.stairs,pt[D],Q,Vt,pe);for(const R of k){mt(G,R.id.toUpperCase(),R.x,R.accessZ+.2,1.85,"#126f7a",Q+.075);const z=new $t(new Mn(1.65,.4),ut(R.id.toUpperCase()+" · "+(D+1),"#125b71"));z.position.set(R.x,Q+2.9,R.zBottom+.08),G.add(z)}}h_({parent:E,levelHeight:n,levels:s,X:f,Z:d,floorWallBoxes:pt,put:Vt,mat:pe});for(const[D,Q,G]of[...g.stairs.map(_t=>[_t,0,Math.min(1,s-1)]),...S.map(_t=>[_t,1,s-1])]){const A=(D.zBottom-D.zTop)/21;for(let V=Q;V<G;V++)for(let k=0;k<21;k++){const R=(k+1)*n/21,z=D.zBottom-(k+.5)*A;if(Vt(rt,D.xMax-D.xMin-.16,.13,A+.02,D.x,V*n+R-.06,z,At,!1),k%4===0)for(const ot of[D.xMin+.1,D.xMax-.1])ti(rt,[ot,V*n+R+.06,z],[ot,V*n+R+1.03,z],.019,yt)}for(let V=Q;V<G;V++)for(const k of[D.xMin+.1,D.xMax-.1])ti(rt,[k,V*n+1.11,D.zBottom],[k,(V+1)*n+1.11,D.zTop],.03,yt)}for(const[D,Q,G]of[...g.elevators.map(_t=>[_t,0,1]),...y.map(_t=>[_t,1,s])]){if(G<=Q)continue;const _t=(G-Q)*n,A=(Q+G)*n/2;for(const V of[D.xMin,D.xMax])Vt(lt,.11,_t,D.zBottom-D.zTop,V,A,(D.zBottom+D.zTop)/2,Lt,!1);Vt(lt,D.xMax-D.xMin,_t,.11,D.x,A,D.zTop,Lt,!1);for(let V=Q;V<G;V++){const k=V*n;for(const R of[D.x-.5,D.x+.5])Vt(lt,.96,2.48,.07,R,k+1.28,D.zBottom,Y,!1);Vt(lt,D.xMax-D.xMin,.12,.08,D.x,k+2.57,D.zBottom,Lt,!1),Vt(lt,.14,.38,.1,D.xMax+.12,k+1.35,D.zBottom+.22,W,!1)}}function Kt(D,Q,G){const _t=Rt.find(A=>A.floor===D&&A.id===Q);return _t?(_t.open=!!G,_t.pivot.rotation.y=_t.open?_t.rotation:0,!0):!1}const Zt=S,P=M,T={left:f(-8.7*56/34),right:f(8.45*56/34),back:d(-3.15*38/20),front:d(2.3*38/20)},$=d_(F,{width:t,depth:e*1.14,signColor:c,entrance:et.entranceLayout,buildingObstacles:et.obstacles,rear:et.rear});for(const D of[C,L])D.traverse(Q=>{if(Q.isMesh&&Q.material){if(Q.position.y>it+.45)return;Q.userData.originalMaterial=Q.material;const G=Q.material.clone();G.transparent=!0,G.opacity=.2,G.depthWrite=!1,Q.userData.ghostMaterial=G}});return pu({shell:C,envelope:L,roof:b,interior:E,mode:r,roofVisible:a}),{root:l,roof:b,shell:C,envelope:L,interior:E,structure:U,environment:F,campus:$,footprint:{left:st.left,right:et.rightBoundary,back:St,front:ct},classroomDoors:Rt,setClassroomDoorOpen:Kt,classroomBounds:T,scaleX:h,scaleZ:u,width:t,depth:e,setDoorOpen:et.setDoorOpen,entry:et.entry,stairs:Zt[1],staircases:Zt,elevator:P,elevators:y,rooms:m,bathrooms:I,ground:g,roomsByFloor:D=>D===0?g.rooms:m,stairsByFloor:D=>D===0?g.stairs:D===1?[...g.stairs,...S]:S,elevatorsByFloor:D=>D===0?g.elevators:y,firstFloorWalls:pt[0],floorWallBoxes:pt,firstFloorIsEV52:!0,walkBounds:{left:st.left,right:st.right,back:st.back,front:st.front},setMode(D,Q){pu({shell:C,envelope:L,roof:b,interior:E,mode:D,roofVisible:Q})}}}export{n_ as $,Ro as A,jn as B,jt as C,dp as D,Fd as E,Rc as F,Ie as G,hp as H,Jn as I,Vo as J,br as K,oc as L,Ui as M,Go as N,Pr as O,An as P,kc as Q,pp as R,Qu as S,qo as T,ii as U,O as V,t_ as W,Pn as X,Cc as Y,Ge as Z,Sn as _,rc as a,rv as a0,c_ as a1,qn as a2,Vc as a3,of as a4,Ji as a5,Ic as a6,sv as a7,av as a8,sf as a9,Pd as aa,ef as ab,pi as ac,Cf as ad,K_ as ae,Of as af,Bf as ag,j_ as ah,Q_ as ai,Z_ as aj,Bc as ak,_p as al,Yf as am,jf as an,Bs as ao,mp as ap,Rr as aq,zn as ar,Oe as b,Pi as c,Be as d,_o as e,e_ as f,nc as g,ec as h,wt as i,ov as j,lv as k,yf as l,uv as m,on as n,$t as o,xp as p,cv as q,hv as r,ze as s,fn as t,Nd as u,rf as v,Mn as w,gp as x,fv as y,Pc as z};
