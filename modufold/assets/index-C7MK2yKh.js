(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const a of r)if(a.type==="childList")for(const s of a.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function t(r){const a={};return r.integrity&&(a.integrity=r.integrity),r.referrerPolicy&&(a.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?a.credentials="include":r.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(r){if(r.ep)return;r.ep=!0;const a=t(r);fetch(r.href,a)}})();const tf="185",Ta={ROTATE:0,DOLLY:1,PAN:2},Ma={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Ax=0,Mh=1,Tx=2,Jo=1,Cx=2,hs=3,Ei=0,yn=1,on=2,Oi=0,Ca=1,Eh=2,wh=3,Ah=4,Rx=5,Ar=100,Px=101,Ix=102,Lx=103,Dx=104,Nx=200,Ux=201,zx=202,Fx=203,wu=204,Au=205,Ox=206,Bx=207,kx=208,Hx=209,Gx=210,Vx=211,Wx=212,Xx=213,$x=214,Tu=0,Cu=1,Ru=2,za=3,Pu=4,Iu=5,Lu=6,Du=7,Zm=0,Yx=1,qx=2,Si=0,Km=1,jm=2,Jm=3,Qm=4,eg=5,tg=6,ng=7,ig=300,Fr=301,Fa=302,pc=303,mc=304,Bl=306,Nu=1e3,Ui=1001,Uu=1002,Jt=1003,Zx=1004,lo=1005,ln=1006,gc=1007,Cr=1008,Pn=1009,rg=1010,ag=1011,As=1012,nf=1013,wi=1014,xi=1015,Hi=1016,rf=1017,af=1018,Ts=1020,sg=35902,og=35899,lg=1021,cg=1022,Kn=1023,Gi=1026,Rr=1027,ug=1028,sf=1029,Or=1030,of=1031,lf=1033,Qo=33776,el=33777,tl=33778,nl=33779,zu=35840,Fu=35841,Ou=35842,Bu=35843,ku=36196,Hu=37492,Gu=37496,Vu=37488,Wu=37489,cl=37490,Xu=37491,$u=37808,Yu=37809,qu=37810,Zu=37811,Ku=37812,ju=37813,Ju=37814,Qu=37815,ed=37816,td=37817,nd=37818,id=37819,rd=37820,ad=37821,sd=36492,od=36494,ld=36495,cd=36283,ud=36284,ul=36285,dd=36286,Kx=3200,fd=0,jx=1,ar="",Rn="srgb",dl="srgb-linear",fl="linear",xt="srgb",ia=7680,Th=519,Jx=512,Qx=513,e_=514,cf=515,t_=516,n_=517,uf=518,i_=519,hd=35044,Ch="300 es",_i=2e3,Cs=2001;function r_(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function hl(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function a_(){const n=hl("canvas");return n.style.display="block",n}const Rh={};function pl(...n){const e="THREE."+n.shift();console.log(e,...n)}function dg(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function We(...n){n=dg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=dg(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Ra(...n){const e=n.join(" ");e in Rh||(Rh[e]=!0,We(...n))}function s_(n,e,t){return new Promise(function(i,r){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const o_={[Tu]:Cu,[Ru]:Lu,[Pu]:Du,[za]:Iu,[Cu]:Tu,[Lu]:Ru,[Du]:Pu,[Iu]:za};class xr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const a=r.indexOf(t);a!==-1&&r.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let a=0,s=r.length;a<s;a++)r[a].call(this,e);e.target=null}}}const rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ph=1234567;const Pa=Math.PI/180,Rs=180/Math.PI;function bi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function Je(n,e,t){return Math.max(e,Math.min(t,n))}function df(n,e){return(n%e+e)%e}function l_(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function c_(n,e,t){return n!==e?(t-n)/(e-n):0}function xs(n,e,t){return(1-t)*n+t*e}function u_(n,e,t,i){return xs(n,e,1-Math.exp(-t*i))}function d_(n,e=1){return e-Math.abs(df(n,e*2)-e)}function f_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function h_(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function p_(n,e){return n+Math.floor(Math.random()*(e-n+1))}function m_(n,e){return n+Math.random()*(e-n)}function g_(n){return n*(.5-Math.random())}function v_(n){n!==void 0&&(Ph=n);let e=Ph+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function x_(n){return n*Pa}function __(n){return n*Rs}function y_(n){return(n&n-1)===0&&n!==0}function S_(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function b_(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function M_(n,e,t,i,r){const a=Math.cos,s=Math.sin,o=a(t/2),l=s(t/2),c=a((e+i)/2),u=s((e+i)/2),d=a((e-i)/2),f=s((e-i)/2),h=a((i-e)/2),m=s((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*f,o*c);break;case"YZY":n.set(l*f,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*f,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*h,o*c);break;case"YXY":n.set(l*h,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*h,o*u,o*c);break;default:We("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Zn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const gt={DEG2RAD:Pa,RAD2DEG:Rs,generateUUID:bi,clamp:Je,euclideanModulo:df,mapLinear:l_,inverseLerp:c_,lerp:xs,damp:u_,pingpong:d_,smoothstep:f_,smootherstep:h_,randInt:p_,randFloat:m_,randFloatSpread:g_,seededRandom:v_,degToRad:x_,radToDeg:__,isPowerOfTwo:y_,ceilPowerOfTwo:S_,floorPowerOfTwo:b_,setQuaternionFromProperEuler:M_,normalize:_t,denormalize:Zn},ch=class ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*r+e.x,this.y=a*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;let ne=ch;class ii{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,a,s,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3],f=a[s+0],h=a[s+1],m=a[s+2],v=a[s+3];if(d!==v||l!==f||c!==h||u!==m){let g=l*f+c*h+u*m+d*v;g<0&&(f=-f,h=-h,m=-m,v=-v,g=-g);let p=1-o;if(g<.9995){const x=Math.acos(g),b=Math.sin(x);p=Math.sin(p*x)/b,o=Math.sin(o*x)/b,l=l*p+f*o,c=c*p+h*o,u=u*p+m*o,d=d*p+v*o}else{l=l*p+f*o,c=c*p+h*o,u=u*p+m*o,d=d*p+v*o;const x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,a,s){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=a[s],f=a[s+1],h=a[s+2],m=a[s+3];return e[t]=o*m+u*d+l*h-c*f,e[t+1]=l*m+u*f+c*d-o*h,e[t+2]=c*m+u*h+o*f-l*d,e[t+3]=u*m-o*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(a/2),f=l(i/2),h=l(r/2),m=l(a/2);switch(s){case"XYZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"YXZ":this._x=f*u*d+c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"ZXY":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d-f*h*m;break;case"ZYX":this._x=f*u*d-c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d+f*h*m;break;case"YZX":this._x=f*u*d+c*h*m,this._y=c*h*d+f*u*m,this._z=c*u*m-f*h*d,this._w=c*u*d-f*h*m;break;case"XZY":this._x=f*u*d-c*h*m,this._y=c*h*d-f*u*m,this._z=c*u*m+f*h*d,this._w=c*u*d+f*h*m;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=i+o+d;if(f>0){const h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(a-c)*h,this._z=(s-r)*h}else if(i>o&&i>d){const h=2*Math.sqrt(1+i-o-d);this._w=(u-l)/h,this._x=.25*h,this._y=(r+s)/h,this._z=(a+c)/h}else if(o>d){const h=2*Math.sqrt(1+o-i-d);this._w=(a-c)/h,this._x=(r+s)/h,this._y=.25*h,this._z=(l+u)/h}else{const h=2*Math.sqrt(1+d-i-o);this._w=(s-r)/h,this._x=(a+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+s*o+r*c-a*l,this._y=r*u+s*l+a*o-i*c,this._z=a*u+s*c+i*l-r*o,this._w=s*u-i*o-r*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const uh=class uh{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*r,this.y=a[1]*t+a[4]*i+a[7]*r,this.z=a[2]*t+a[5]*i+a[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*r+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*r+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*r+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*r+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*r-o*i),u=2*(o*t-a*r),d=2*(a*i-s*t);return this.x=t+l*c+s*d-o*u,this.y=i+l*u+o*c-a*d,this.z=r+l*d+a*u-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r,this.y=a[1]*t+a[5]*i+a[9]*r,this.z=a[2]*t+a[6]*i+a[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=r*l-a*o,this.y=a*s-i*l,this.z=i*o-r*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return vc.copy(this).projectOnVector(e),this.sub(vc)}reflect(e){return this.sub(vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};uh.prototype.isVector3=!0;let E=uh;const vc=new E,Ih=new ii,dh=class dh{constructor(e,t,i,r,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c)}set(e,t,i,r,a,s,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=i,u[7]=s,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],f=i[2],h=i[5],m=i[8],v=r[0],g=r[3],p=r[6],x=r[1],b=r[4],_=r[7],A=r[2],w=r[5],R=r[8];return a[0]=s*v+o*x+l*A,a[3]=s*g+o*b+l*w,a[6]=s*p+o*_+l*R,a[1]=c*v+u*x+d*A,a[4]=c*g+u*b+d*w,a[7]=c*p+u*_+d*R,a[2]=f*v+h*x+m*A,a[5]=f*g+h*b+m*w,a[8]=f*p+h*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*s*u-t*o*c-i*a*u+i*o*l+r*a*c-r*s*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*s-o*c,f=o*l-u*a,h=c*a-s*l,m=t*d+i*f+r*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=d*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*s)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*a-o*t)*v,e[6]=h*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-r*c,r*l,-r*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return Ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(xc.makeScale(e,t)),this}rotate(e){return Ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(xc.makeRotation(-e)),this}translate(e,t){return Ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;let et=dh;const xc=new et,Lh=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function E_(){const n={enabled:!0,workingColorSpace:dl,spaces:{},convert:function(r,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===xt&&(r.r=Bi(r.r),r.g=Bi(r.g),r.b=Bi(r.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[a].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===xt&&(r.r=Ia(r.r),r.g=Ia(r.g),r.b=Ia(r.b))),r},workingToColorSpace:function(r,a){return this.convert(r,this.workingColorSpace,a)},colorSpaceToWorking:function(r,a){return this.convert(r,a,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,a=this.workingColorSpace){return r.fromArray(this.spaces[a].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,a,s){return r.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,a){return Ra("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,a)},toWorkingColorSpace:function(r,a){return Ra("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[dl]:{primaries:e,whitePoint:i,transfer:fl,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:i,transfer:xt,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),n}const dt=E_();function Bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let ra;class w_{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ra===void 0&&(ra=hl("canvas")),ra.width=e.width,ra.height=e.height;const r=ra.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ra}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=hl("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),a=r.data;for(let s=0;s<a.length;s++)a[s]=Bi(a[s]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Bi(t[i]/255)*255):t[i]=Bi(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let A_=0;class ff{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let s=0,o=r.length;s<o;s++)r[s].isDataTexture?a.push(_c(r[s].image)):a.push(_c(r[s]))}else a=_c(r);i.url=a}return t||(e.images[this.uuid]=i),i}}function _c(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?w_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}let T_=0;const yc=new E;class pn extends xr{constructor(e=pn.DEFAULT_IMAGE,t=pn.DEFAULT_MAPPING,i=Ui,r=Ui,a=ln,s=Cr,o=Kn,l=Pn,c=pn.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=bi(),this.name="",this.source=new ff(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(yc).x}get height(){return this.source.getSize(yc).y}get depth(){return this.source.getSize(yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ig)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nu:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case Uu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nu:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case Uu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=ig;pn.DEFAULT_ANISOTROPY=1;const fh=class fh{constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*r+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*r+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*r+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,a;const l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],m=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(c+1)/2,_=(h+1)/2,A=(p+1)/2,w=(u+f)/4,R=(d+v)/4,S=(m+g)/4;return b>_&&b>A?b<.01?(i=0,r=.707106781,a=.707106781):(i=Math.sqrt(b),r=w/i,a=R/i):_>A?_<.01?(i=.707106781,r=0,a=.707106781):(r=Math.sqrt(_),i=w/r,a=S/r):A<.01?(i=.707106781,r=.707106781,a=0):(a=Math.sqrt(A),i=R/a,r=S/a),this.set(i,r,a,t),this}let x=Math.sqrt((g-m)*(g-m)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-v)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};fh.prototype.isVector4=!0;let Mt=fh;class C_ extends xr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},a=new pn(r),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new ff(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends C_{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class fg extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class R_ extends pn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ol=class Ol{constructor(e,t,i,r,a,s,o,l,c,u,d,f,h,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,a,s,o,l,c,u,d,f,h,m,v,g)}set(e,t,i,r,a,s,o,l,c,u,d,f,h,m,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=a,p[5]=s,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=h,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ol().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/aa.setFromMatrixColumn(e,0).length(),a=1/aa.setFromMatrixColumn(e,1).length(),s=1/aa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(a),d=Math.sin(a);if(e.order==="XYZ"){const f=s*u,h=s*d,m=o*u,v=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+m*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=m+h*c,t[10]=s*l}else if(e.order==="YXZ"){const f=l*u,h=l*d,m=c*u,v=c*d;t[0]=f+v*o,t[4]=m*o-h,t[8]=s*c,t[1]=s*d,t[5]=s*u,t[9]=-o,t[2]=h*o-m,t[6]=v+f*o,t[10]=s*l}else if(e.order==="ZXY"){const f=l*u,h=l*d,m=c*u,v=c*d;t[0]=f-v*o,t[4]=-s*d,t[8]=m+h*o,t[1]=h+m*o,t[5]=s*u,t[9]=v-f*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const f=s*u,h=s*d,m=o*u,v=o*d;t[0]=l*u,t[4]=m*c-h,t[8]=f*c+v,t[1]=l*d,t[5]=v*c+f,t[9]=h*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const f=s*l,h=s*c,m=o*l,v=o*c;t[0]=l*u,t[4]=v-f*d,t[8]=m*d+h,t[1]=d,t[5]=s*u,t[9]=-o*u,t[2]=-c*u,t[6]=h*d+m,t[10]=f-v*d}else if(e.order==="XZY"){const f=s*l,h=s*c,m=o*l,v=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+v,t[5]=s*u,t[9]=h*d-m,t[2]=m*d-h,t[6]=o*u,t[10]=v*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(P_,e,I_)}lookAt(e,t,i){const r=this.elements;return An.subVectors(e,t),An.lengthSq()===0&&(An.z=1),An.normalize(),Ji.crossVectors(i,An),Ji.lengthSq()===0&&(Math.abs(i.z)===1?An.x+=1e-4:An.z+=1e-4,An.normalize(),Ji.crossVectors(i,An)),Ji.normalize(),co.crossVectors(An,Ji),r[0]=Ji.x,r[4]=co.x,r[8]=An.x,r[1]=Ji.y,r[5]=co.y,r[9]=An.y,r[2]=Ji.z,r[6]=co.z,r[10]=An.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],f=i[9],h=i[13],m=i[2],v=i[6],g=i[10],p=i[14],x=i[3],b=i[7],_=i[11],A=i[15],w=r[0],R=r[4],S=r[8],C=r[12],I=r[1],P=r[5],F=r[9],q=r[13],Z=r[2],O=r[6],X=r[10],U=r[14],W=r[3],Q=r[7],ce=r[11],de=r[15];return a[0]=s*w+o*I+l*Z+c*W,a[4]=s*R+o*P+l*O+c*Q,a[8]=s*S+o*F+l*X+c*ce,a[12]=s*C+o*q+l*U+c*de,a[1]=u*w+d*I+f*Z+h*W,a[5]=u*R+d*P+f*O+h*Q,a[9]=u*S+d*F+f*X+h*ce,a[13]=u*C+d*q+f*U+h*de,a[2]=m*w+v*I+g*Z+p*W,a[6]=m*R+v*P+g*O+p*Q,a[10]=m*S+v*F+g*X+p*ce,a[14]=m*C+v*q+g*U+p*de,a[3]=x*w+b*I+_*Z+A*W,a[7]=x*R+b*P+_*O+A*Q,a[11]=x*S+b*F+_*X+A*ce,a[15]=x*C+b*q+_*U+A*de,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],m=e[3],v=e[7],g=e[11],p=e[15],x=l*h-c*f,b=o*h-c*d,_=o*f-l*d,A=s*h-c*u,w=s*f-l*u,R=s*d-o*u;return t*(v*x-g*b+p*_)-i*(m*x-g*A+p*w)+r*(m*b-v*A+p*R)-a*(m*_-v*w+g*R)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(s*u-o*c)-i*(a*u-o*l)+r*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],m=e[12],v=e[13],g=e[14],p=e[15],x=t*o-i*s,b=t*l-r*s,_=t*c-a*s,A=i*l-r*o,w=i*c-a*o,R=r*c-a*l,S=u*v-d*m,C=u*g-f*m,I=u*p-h*m,P=d*g-f*v,F=d*p-h*v,q=f*p-h*g,Z=x*q-b*F+_*P+A*I-w*C+R*S;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/Z;return e[0]=(o*q-l*F+c*P)*O,e[1]=(r*F-i*q-a*P)*O,e[2]=(v*R-g*w+p*A)*O,e[3]=(f*w-d*R-h*A)*O,e[4]=(l*I-s*q-c*C)*O,e[5]=(t*q-r*I+a*C)*O,e[6]=(g*_-m*R-p*b)*O,e[7]=(u*R-f*_+h*b)*O,e[8]=(s*F-o*I+c*S)*O,e[9]=(i*I-t*F-a*S)*O,e[10]=(m*w-v*_+p*x)*O,e[11]=(d*_-u*w-h*x)*O,e[12]=(o*C-s*P-l*S)*O,e[13]=(t*P-i*C+r*S)*O,e[14]=(v*b-m*A-g*x)*O,e[15]=(u*A-d*b+f*x)*O,this}scale(e){const t=this.elements,i=e.x,r=e.y,a=e.z;return t[0]*=i,t[4]*=r,t[8]*=a,t[1]*=i,t[5]*=r,t[9]*=a,t[2]*=i,t[6]*=r,t[10]*=a,t[3]*=i,t[7]*=r,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,u=a*o;return this.set(c*s+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*s,0,c*l-r*o,u*l+r*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,a,s){return this.set(1,i,a,0,e,1,s,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,u=s+s,d=o+o,f=a*c,h=a*u,m=a*d,v=s*u,g=s*d,p=o*d,x=l*c,b=l*u,_=l*d,A=i.x,w=i.y,R=i.z;return r[0]=(1-(v+p))*A,r[1]=(h+_)*A,r[2]=(m-b)*A,r[3]=0,r[4]=(h-_)*w,r[5]=(1-(f+p))*w,r[6]=(g+x)*w,r[7]=0,r[8]=(m+b)*R,r[9]=(g-x)*R,r[10]=(1-(f+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=aa.set(r[0],r[1],r[2]).length();const o=aa.set(r[4],r[5],r[6]).length(),l=aa.set(r[8],r[9],r[10]).length();a<0&&(s=-s),$n.copy(this);const c=1/s,u=1/o,d=1/l;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=d,$n.elements[9]*=d,$n.elements[10]*=d,t.setFromRotationMatrix($n),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,r,a,s,o=_i,l=!1){const c=this.elements,u=2*a/(t-e),d=2*a/(i-r),f=(t+e)/(t-e),h=(i+r)/(i-r);let m,v;if(l)m=a/(s-a),v=s*a/(s-a);else if(o===_i)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Cs)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,a,s,o=_i,l=!1){const c=this.elements,u=2/(t-e),d=2/(i-r),f=-(t+e)/(t-e),h=-(i+r)/(i-r);let m,v;if(l)m=1/(s-a),v=s/(s-a);else if(o===_i)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===Cs)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Ol.prototype.isMatrix4=!0;let vt=Ol;const aa=new E,$n=new vt,P_=new E(0,0,0),I_=new E(1,1,1),Ji=new E,co=new E,An=new E,Nh=new vt,Uh=new ii;class Vi{constructor(e=0,t=0,i=0,r=Vi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,a=r[0],s=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],f=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-Je(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,h),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Uh.setFromEuler(this),this.setFromQuaternion(Uh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vi.DEFAULT_ORDER="XYZ";let hf=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},L_=0;const zh=new E,sa=new ii,Pi=new vt,uo=new E,ss=new E,D_=new E,N_=new ii,Fh=new E(1,0,0),Oh=new E(0,1,0),Bh=new E(0,0,1),kh={type:"added"},U_={type:"removed"},oa={type:"childadded",child:null},Sc={type:"childremoved",child:null};class Qt extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Qt.DEFAULT_UP.clone();const e=new E,t=new Vi,i=new ii,r=new E(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new et}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Qt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.multiply(sa),this}rotateOnWorldAxis(e,t){return sa.setFromAxisAngle(e,t),this.quaternion.premultiply(sa),this}rotateX(e){return this.rotateOnAxis(Fh,e)}rotateY(e){return this.rotateOnAxis(Oh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return zh.copy(e).applyQuaternion(this.quaternion),this.position.add(zh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fh,e)}translateY(e){return this.translateOnAxis(Oh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?uo.copy(e):uo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(ss,uo,this.up):Pi.lookAt(uo,ss,this.up),this.quaternion.setFromRotationMatrix(Pi),r&&(Pi.extractRotation(r.matrixWorld),sa.setFromRotationMatrix(Pi),this.quaternion.premultiply(sa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),oa.child=e,this.dispatchEvent(oa),oa.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(U_),Sc.child=e,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),oa.child=e,this.dispatchEvent(oa),oa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let a=0,s=r.length;a<s;a++)r[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,e,D_),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ss,N_,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*r,a[13]+=i-a[1]*t-a[5]*i-a[9]*r,a[14]+=r-a[2]*t-a[6]*i-a[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];a(e.shapes,d)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));r.material=o}else r.material=a(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),u=s(e.images),d=s(e.shapes),f=s(e.skeletons),h=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),h.length>0&&(i.animations=h),m.length>0&&(i.nodes=m)}return i.object=r,i;function s(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Qt.DEFAULT_UP=new E(0,1,0);Qt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Qt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class jn extends Qt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z_={type:"move"};class bc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const hg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Mc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class rt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=dt.workingColorSpace){if(e=df(e,1),t=Je(t,0,1),i=Je(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Mc(s,a,e+1/3),this.g=Mc(s,a,e),this.b=Mc(s,a,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Rn){function i(a){a!==void 0&&parseFloat(a)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=r[1],o=r[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=r[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){const i=hg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ia(e.r),this.g=Ia(e.g),this.b=Ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return dt.workingToColorSpace(an.copy(this),e),Math.round(Je(an.r*255,0,255))*65536+Math.round(Je(an.g*255,0,255))*256+Math.round(Je(an.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(an.copy(this),t);const i=an.r,r=an.g,a=an.b,s=Math.max(i,r,a),o=Math.min(i,r,a);let l,c;const u=(o+s)/2;if(o===s)l=0,c=0;else{const d=s-o;switch(c=u<=.5?d/(s+o):d/(2-s-o),s){case i:l=(r-a)/d+(r<a?6:0);break;case r:l=(a-i)/d+2;break;case a:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(an.copy(this),t),e.r=an.r,e.g=an.g,e.b=an.b,e}getStyle(e=Rn){dt.workingToColorSpace(an.copy(this),e);const t=an.r,i=an.g,r=an.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Qi),this.setHSL(Qi.h+e,Qi.s+t,Qi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Qi),e.getHSL(fo);const i=xs(Qi.h,fo.h,t),r=xs(Qi.s,fo.s,t),a=xs(Qi.l,fo.l,t);return this.setHSL(i,r,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*r,this.g=a[1]*t+a[4]*i+a[7]*r,this.b=a[2]*t+a[5]*i+a[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const an=new rt;rt.NAMES=hg;class F_ extends Qt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Yn=new E,Ii=new E,Ec=new E,Li=new E,la=new E,ca=new E,Hh=new E,wc=new E,Ac=new E,Tc=new E,Cc=new Mt,Rc=new Mt,Pc=new Mt;class On{constructor(e=new E,t=new E,i=new E){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yn.subVectors(e,t),r.cross(Yn);const a=r.lengthSq();return a>0?r.multiplyScalar(1/Math.sqrt(a)):r.set(0,0,0)}static getBarycoord(e,t,i,r,a){Yn.subVectors(r,t),Ii.subVectors(i,t),Ec.subVectors(e,t);const s=Yn.dot(Yn),o=Yn.dot(Ii),l=Yn.dot(Ec),c=Ii.dot(Ii),u=Ii.dot(Ec),d=s*c-o*o;if(d===0)return a.set(0,0,0),null;const f=1/d,h=(c*l-o*u)*f,m=(s*u-o*l)*f;return a.set(1-h-m,m,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,r,a,s,o,l){return this.getBarycoord(e,t,i,r,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Li.x),l.addScaledVector(s,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,r,a,s){return Cc.setScalar(0),Rc.setScalar(0),Pc.setScalar(0),Cc.fromBufferAttribute(e,t),Rc.fromBufferAttribute(e,i),Pc.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(Cc,a.x),s.addScaledVector(Rc,a.y),s.addScaledVector(Pc,a.z),s}static isFrontFacing(e,t,i,r){return Yn.subVectors(i,t),Ii.subVectors(e,t),Yn.cross(Ii).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),Yn.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return On.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return On.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,a){return On.getInterpolation(e,this.a,this.b,this.c,t,i,r,a)}containsPoint(e){return On.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return On.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,a=this.c;let s,o;la.subVectors(r,i),ca.subVectors(a,i),wc.subVectors(e,i);const l=la.dot(wc),c=ca.dot(wc);if(l<=0&&c<=0)return t.copy(i);Ac.subVectors(e,r);const u=la.dot(Ac),d=ca.dot(Ac);if(u>=0&&d<=u)return t.copy(r);const f=l*d-u*c;if(f<=0&&l>=0&&u<=0)return s=l/(l-u),t.copy(i).addScaledVector(la,s);Tc.subVectors(e,a);const h=la.dot(Tc),m=ca.dot(Tc);if(m>=0&&h<=m)return t.copy(a);const v=h*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ca,o);const g=u*m-h*d;if(g<=0&&d-u>=0&&h-m>=0)return Hh.subVectors(a,r),o=(d-u)/(d-u+(h-m)),t.copy(r).addScaledVector(Hh,o);const p=1/(g+v+f);return s=v*p,o=f*p,t.copy(i).addScaledVector(la,s).addScaledVector(ca,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Nt{constructor(e=new E(1/0,1/0,1/0),t=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,qn):qn.fromBufferAttribute(a,s),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ho.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ho.copy(i.boundingBox)),ho.applyMatrix4(e.matrixWorld),this.union(ho)}const r=e.children;for(let a=0,s=r.length;a<s;a++)this.expandByObject(r[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(os),po.subVectors(this.max,os),ua.subVectors(e.a,os),da.subVectors(e.b,os),fa.subVectors(e.c,os),er.subVectors(da,ua),tr.subVectors(fa,da),Sr.subVectors(ua,fa);let t=[0,-er.z,er.y,0,-tr.z,tr.y,0,-Sr.z,Sr.y,er.z,0,-er.x,tr.z,0,-tr.x,Sr.z,0,-Sr.x,-er.y,er.x,0,-tr.y,tr.x,0,-Sr.y,Sr.x,0];return!Ic(t,ua,da,fa,po)||(t=[1,0,0,0,1,0,0,0,1],!Ic(t,ua,da,fa,po))?!1:(mo.crossVectors(er,tr),t=[mo.x,mo.y,mo.z],Ic(t,ua,da,fa,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Di=[new E,new E,new E,new E,new E,new E,new E,new E],qn=new E,ho=new Nt,ua=new E,da=new E,fa=new E,er=new E,tr=new E,Sr=new E,os=new E,po=new E,mo=new E,br=new E;function Ic(n,e,t,i,r){for(let a=0,s=n.length-3;a<=s;a+=3){br.fromArray(n,a);const o=r.x*Math.abs(br.x)+r.y*Math.abs(br.y)+r.z*Math.abs(br.z),l=e.dot(br),c=t.dot(br),u=i.dot(br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Ht=new E,go=new ne;let O_=0;class ei extends xr{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:O_++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hd,this.updateRanges=[],this.gpuType=xi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXY(t,go.x,go.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zn(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zn(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zn(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),a=_t(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hd&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class pg extends ei{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mg extends ei{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ot extends ei{constructor(e,t,i){super(new Float32Array(e),t,i)}}const B_=new Nt,ls=new E,Lc=new E;class qa{constructor(e=new E,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):B_.setFromPoints(e).getCenter(i);let r=0;for(let a=0,s=e.length;a<s;a++)r=Math.max(r,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ls.subVectors(e,this.center);const t=ls.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ls,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Lc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ls.copy(e.center).add(Lc)),this.expandByPoint(ls.copy(e.center).sub(Lc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let k_=0;const zn=new vt,Dc=new Qt,ha=new E,Tn=new Nt,cs=new Nt,Yt=new E;class ct extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:k_++}),this.uuid=bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(r_(e)?mg:pg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new et().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,i){return zn.makeTranslation(e,t,i),this.applyMatrix4(zn),this}scale(e,t,i){return zn.makeScale(e,t,i),this.applyMatrix4(zn),this}lookAt(e){return Dc.lookAt(e),Dc.updateMatrix(),this.applyMatrix4(Dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,a=e.length;r<a;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const a=e[r];t.setXYZ(r,a.x,a.y,a.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const a=t[i];Tn.setFromBufferAttribute(a),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];cs.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Tn.min,cs.min),Tn.expandByPoint(Yt),Yt.addVectors(Tn.max,cs.max),Tn.expandByPoint(Yt)):(Tn.expandByPoint(cs.min),Tn.expandByPoint(cs.max))}Tn.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Yt.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Yt.fromBufferAttribute(o,c),l&&(ha.fromBufferAttribute(e,c),Yt.add(ha)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new ei(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let S=0;S<i.count;S++)o[S]=new E,l[S]=new E;const c=new E,u=new E,d=new E,f=new ne,h=new ne,m=new ne,v=new E,g=new E;function p(S,C,I){c.fromBufferAttribute(i,S),u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,I),f.fromBufferAttribute(a,S),h.fromBufferAttribute(a,C),m.fromBufferAttribute(a,I),u.sub(c),d.sub(c),h.sub(f),m.sub(f);const P=1/(h.x*m.y-m.x*h.y);isFinite(P)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(P),g.copy(d).multiplyScalar(h.x).addScaledVector(u,-m.x).multiplyScalar(P),o[S].add(v),o[C].add(v),o[I].add(v),l[S].add(g),l[C].add(g),l[I].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let S=0,C=x.length;S<C;++S){const I=x[S],P=I.start,F=I.count;for(let q=P,Z=P+F;q<Z;q+=3)p(e.getX(q+0),e.getX(q+1),e.getX(q+2))}const b=new E,_=new E,A=new E,w=new E;function R(S){A.fromBufferAttribute(r,S),w.copy(A);const C=o[S];b.copy(C),b.sub(A.multiplyScalar(A.dot(C))).normalize(),_.crossVectors(w,C);const P=_.dot(l[S])<0?-1:1;s.setXYZW(S,b.x,b.y,b.z,P)}for(let S=0,C=x.length;S<C;++S){const I=x[S],P=I.start,F=I.count;for(let q=P,Z=P+F;q<Z;q+=3)R(e.getX(q+0)),R(e.getX(q+1)),R(e.getX(q+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new ei(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,h=i.count;f<h;f++)i.setXYZ(f,0,0,0);const r=new E,a=new E,s=new E,o=new E,l=new E,c=new E,u=new E,d=new E;if(e)for(let f=0,h=e.count;f<h;f+=3){const m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)r.fromBufferAttribute(t,f+0),a.fromBufferAttribute(t,f+1),s.fromBufferAttribute(t,f+2),u.subVectors(s,a),d.subVectors(r,a),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(l.length*u);let h=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?h=l[v]*o.data.stride+o.offset:h=l[v]*u;for(let p=0;p<u;p++)f[m++]=c[h++]}return new ei(f,u,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new ct,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let u=0,d=c.length;u<d;u++){const f=c[u],h=e(f,i);l.push(h)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){const h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,a=!0)}a&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const a=e.morphAttributes;for(const c in a){const u=[],d=a[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,u=s.length;c<u;c++){const d=s[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class H_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hd,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,a=this.stride;r<a;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=bi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const fn=new E;class sr{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyMatrix4(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.applyNormalMatrix(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)fn.fromBufferAttribute(this,t),fn.transformDirection(e),this.setXYZ(t,fn.x,fn.y,fn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=Zn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),r=_t(r,this.array),a=_t(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=a,this}clone(e){if(e===void 0){pl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return new ei(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new sr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){pl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)t.push(this.data.array[r+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}let G_=0;class Za extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G_++}),this.uuid=bi(),this.name="",this.type="Material",this.blending=Ca,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=wu,this.blendDst=Au,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new rt(0,0,0),this.blendAlpha=0,this.depthFunc=za,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Th,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ia,this.stencilZFail=ia,this.stencilZPass=ia,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ca&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==wu&&(i.blendSrc=this.blendSrc),this.blendDst!==Au&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==za&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Th&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ia&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ia&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ia&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=r(e.textures),s=r(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new rt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ne().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ni=new E,Nc=new E,vo=new E,nr=new E,Uc=new E,xo=new E,zc=new E;class kl{constructor(e=new E,t=new E(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ni)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ni.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ni.copy(this.origin).addScaledVector(this.direction,t),Ni.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Nc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),nr.copy(this.origin).sub(Nc);const a=e.distanceTo(t)*.5,s=-this.direction.dot(vo),o=nr.dot(this.direction),l=-nr.dot(vo),c=nr.lengthSq(),u=Math.abs(1-s*s);let d,f,h,m;if(u>0)if(d=s*l-o,f=s*o-l,m=a*u,d>=0)if(f>=-m)if(f<=m){const v=1/u;d*=v,f*=v,h=d*(d+s*f+2*o)+f*(s*d+f+2*l)+c}else f=a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f=-a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;else f<=-m?(d=Math.max(0,-(-s*a+o)),f=d>0?-a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c):f<=m?(d=0,f=Math.min(Math.max(-a,-l),a),h=f*(f+2*l)+c):(d=Math.max(0,-(s*a+o)),f=d>0?a:Math.min(Math.max(-a,-l),a),h=-d*d+f*(f+2*l)+c);else f=s>0?-a:a,d=Math.max(0,-(s*f+o)),h=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Nc).addScaledVector(vo,f),h}intersectSphere(e,t){Ni.subVectors(e.center,this.origin);const i=Ni.dot(this.direction),r=Ni.dot(Ni)-i*i,a=e.radius*e.radius;if(r>a)return null;const s=Math.sqrt(a-r),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,a,s,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(a=(e.min.y-f.y)*u,s=(e.max.y-f.y)*u):(a=(e.max.y-f.y)*u,s=(e.min.y-f.y)*u),i>s||a>r||((a>i||isNaN(i))&&(i=a),(s<r||isNaN(r))&&(r=s),d>=0?(o=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(o=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Ni)!==null}intersectTriangle(e,t,i,r,a){Uc.subVectors(t,e),xo.subVectors(i,e),zc.crossVectors(Uc,xo);let s=this.direction.dot(zc),o;if(s>0){if(r)return null;o=1}else if(s<0)o=-1,s=-s;else return null;nr.subVectors(this.origin,e);const l=o*this.direction.dot(xo.crossVectors(nr,xo));if(l<0)return null;const c=o*this.direction.dot(Uc.cross(nr));if(c<0||l+c>s)return null;const u=-o*nr.dot(zc);return u<0?null:this.at(u/s,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Wi extends Za{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Zm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Gh=new vt,Mr=new kl,_o=new qa,Vh=new E,yo=new E,So=new E,bo=new E,Fc=new E,Mo=new E,Wh=new E,Eo=new E;class Pt extends Qt{constructor(e=new ct,t=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(a&&o){Mo.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const u=o[l],d=a[l];u!==0&&(Fc.fromBufferAttribute(d,e),s?Mo.addScaledVector(Fc,u):Mo.addScaledVector(Fc.sub(t),u))}t.add(Mo)}return t}raycast(e,t){const i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_o.copy(i.boundingSphere),_o.applyMatrix4(a),Mr.copy(e.ray).recast(e.near),!(_o.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(_o,Vh)===null||Mr.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Gh.copy(a).invert(),Mr.copy(e.ray).applyMatrix4(Gh),!(i.boundingBox!==null&&Mr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mr)))}_computeIntersections(e,t,i){let r;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,d=a.attributes.normal,f=a.groups,h=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=s[g.materialIndex],x=Math.max(g.start,h.start),b=Math.min(o.count,Math.min(g.start+g.count,h.start+h.count));for(let _=x,A=b;_<A;_+=3){const w=o.getX(_),R=o.getX(_+1),S=o.getX(_+2);r=wo(this,p,e,i,c,u,d,w,R,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(o.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const x=o.getX(g),b=o.getX(g+1),_=o.getX(g+2);r=wo(this,s,e,i,c,u,d,x,b,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=f.length;m<v;m++){const g=f[m],p=s[g.materialIndex],x=Math.max(g.start,h.start),b=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let _=x,A=b;_<A;_+=3){const w=_,R=_+1,S=_+2;r=wo(this,p,e,i,c,u,d,w,R,S),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let g=m,p=v;g<p;g+=3){const x=g,b=g+1,_=g+2;r=wo(this,s,e,i,c,u,d,x,b,_),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function V_(n,e,t,i,r,a,s,o){let l;if(e.side===yn?l=i.intersectTriangle(s,a,r,!0,o):l=i.intersectTriangle(r,a,s,e.side===Ei,o),l===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Eo);return c<t.near||c>t.far?null:{distance:c,point:Eo.clone(),object:n}}function wo(n,e,t,i,r,a,s,o,l,c){n.getVertexPosition(o,yo),n.getVertexPosition(l,So),n.getVertexPosition(c,bo);const u=V_(n,e,t,i,yo,So,bo,Wh);if(u){const d=new E;On.getBarycoord(Wh,yo,So,bo,d),r&&(u.uv=On.getInterpolatedAttribute(r,o,l,c,d,new ne)),a&&(u.uv1=On.getInterpolatedAttribute(a,o,l,c,d,new ne)),s&&(u.normal=On.getInterpolatedAttribute(s,o,l,c,d,new E),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new E,materialIndex:0};On.getNormal(yo,So,bo,f.normal),u.face=f,u.barycoord=d}return u}class W_ extends pn{constructor(e=null,t=1,i=1,r,a,s,o,l,c=Jt,u=Jt,d,f){super(null,s,o,l,c,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Oc=new E,X_=new E,$_=new et;class rr{constructor(e=new E(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Oc.subVectors(i,t).cross(X_.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(Oc),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(r,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||$_.getNormalMatrix(e),r=this.coplanarPoint(Oc).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Er=new qa,Y_=new ne(.5,.5),Ao=new E;class pf{constructor(e=new rr,t=new rr,i=new rr,r=new rr,a=new rr,s=new rr){this.planes=[e,t,i,r,a,s]}set(e,t,i,r,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){const r=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],u=a[4],d=a[5],f=a[6],h=a[7],m=a[8],v=a[9],g=a[10],p=a[11],x=a[12],b=a[13],_=a[14],A=a[15];if(r[0].setComponents(c-s,h-u,p-m,A-x).normalize(),r[1].setComponents(c+s,h+u,p+m,A+x).normalize(),r[2].setComponents(c+o,h+d,p+v,A+b).normalize(),r[3].setComponents(c-o,h-d,p-v,A-b).normalize(),i)r[4].setComponents(l,f,g,_).normalize(),r[5].setComponents(c-l,h-f,p-g,A-_).normalize();else if(r[4].setComponents(c-l,h-f,p-g,A-_).normalize(),t===_i)r[5].setComponents(c+l,h+f,p+g,A+_).normalize();else if(t===Cs)r[5].setComponents(l,f,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Er)}intersectsSprite(e){Er.center.set(0,0,0);const t=Y_.distanceTo(e.center);return Er.radius=.7071067811865476+t,Er.applyMatrix4(e.matrixWorld),this.intersectsSphere(Er)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ao.x=r.normal.x>0?e.max.x:e.min.x,Ao.y=r.normal.y>0?e.max.y:e.min.y,Ao.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ao)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Bn extends Za{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ml=new E,gl=new E,Xh=new vt,us=new kl,To=new qa,Bc=new E,$h=new E;class Ws extends Qt{constructor(e=new ct,t=new Bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,a=t.count;r<a;r++)ml.fromBufferAttribute(t,r-1),gl.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ml.distanceTo(gl);e.setAttribute("lineDistance",new ot(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),To.radius+=a,e.ray.intersectsSphere(To)===!1)return;Xh.copy(r).invert(),us.copy(e.ray).applyMatrix4(Xh);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){const h=Math.max(0,s.start),m=Math.min(u.count,s.start+s.count);for(let v=h,g=m-1;v<g;v+=c){const p=u.getX(v),x=u.getX(v+1),b=Co(this,e,us,l,p,x,v);b&&t.push(b)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(h),p=Co(this,e,us,l,v,g,m-1);p&&t.push(p)}}else{const h=Math.max(0,s.start),m=Math.min(f.count,s.start+s.count);for(let v=h,g=m-1;v<g;v+=c){const p=Co(this,e,us,l,v,v+1,v);p&&t.push(p)}if(this.isLineLoop){const v=Co(this,e,us,l,m-1,h,m-1);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,s=r.length;a<s;a++){const o=r[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Co(n,e,t,i,r,a,s){const o=n.geometry.attributes.position;if(ml.fromBufferAttribute(o,r),gl.fromBufferAttribute(o,a),t.distanceSqToSegment(ml,gl,Bc,$h)>i)return;Bc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(Bc);if(!(c<e.near||c>e.far))return{distance:c,point:$h.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Yh=new E,qh=new E;class Wt extends Ws{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,a=t.count;r<a;r+=2)Yh.fromBufferAttribute(t,r),qh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Yh.distanceTo(qh);e.setAttribute("lineDistance",new ot(i,1))}else We("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class gg extends pn{constructor(e=[],t=Fr,i,r,a,s,o,l,c,u){super(e,t,i,r,a,s,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Oa extends pn{constructor(e,t,i=wi,r,a,s,o=Jt,l=Jt,c,u=Gi,d=1){if(u!==Gi&&u!==Rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:d};super(f,r,a,s,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ff(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class q_ extends Oa{constructor(e,t=wi,i=Fr,r,a,s=Jt,o=Jt,l,c=Gi){const u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,i,r,a,s,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vg extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Qr extends ct{constructor(e=1,t=1,i=1,r=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:a,depthSegments:s};const o=this;r=Math.floor(r),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],u=[],d=[];let f=0,h=0;m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,r,s,2),m("x","z","y",1,-1,e,i,-t,r,s,3),m("x","y","z",1,-1,e,t,i,r,a,4),m("x","y","z",-1,-1,e,t,-i,r,a,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(d,2));function m(v,g,p,x,b,_,A,w,R,S,C){const I=_/R,P=A/S,F=_/2,q=A/2,Z=w/2,O=R+1,X=S+1;let U=0,W=0;const Q=new E;for(let ce=0;ce<X;ce++){const de=ce*P-q;for(let Ae=0;Ae<O;Ae++){const at=Ae*I-F;Q[v]=at*x,Q[g]=de*b,Q[p]=Z,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[g]=0,Q[p]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),d.push(Ae/R),d.push(1-ce/S),U+=1}}for(let ce=0;ce<S;ce++)for(let de=0;de<R;de++){const Ae=f+de+O*ce,at=f+de+O*(ce+1),Et=f+(de+1)+O*(ce+1),ft=f+(de+1)+O*ce;l.push(Ae,at,ft),l.push(at,Et,ft),W+=6}o.addGroup(h,W,C),h+=W,f+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}const Ro=new E,Po=new E,kc=new E,Io=new On;class Br extends ct{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),a=Math.cos(Pa*t),s=e.getIndex(),o=e.getAttribute("position"),l=s?s.count:o.count,c=[0,0,0],u=["a","b","c"],d=new Array(3),f={},h=[];for(let m=0;m<l;m+=3){s?(c[0]=s.getX(m),c[1]=s.getX(m+1),c[2]=s.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:g,c:p}=Io;if(v.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Io.getNormal(kc),d[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[1]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let x=0;x<3;x++){const b=(x+1)%3,_=d[x],A=d[b],w=Io[u[x]],R=Io[u[b]],S=`${_}_${A}`,C=`${A}_${_}`;C in f&&f[C]?(kc.dot(f[C].normal)<=a&&(h.push(w.x,w.y,w.z),h.push(R.x,R.y,R.z)),f[C]=null):S in f||(f[S]={index0:c[x],index1:c[b],normal:kc.clone()})}}for(const m in f)if(f[m]){const{index0:v,index1:g}=f[m];Ro.fromBufferAttribute(o,v),Po.fromBufferAttribute(o,g),h.push(Ro.x,Ro.y,Ro.z),h.push(Po.x,Po.y,Po.z)}this.setAttribute("position",new ot(h,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Ci{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),a=0;t.push(0);for(let s=1;s<=e;s++)i=this.getPoint(s/e),a+=i.distanceTo(r),t.push(a),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let r=0;const a=i.length;let s;t?s=t:s=e*i[a-1];let o=0,l=a-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-s,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===s)return r/(a-1);const u=i[r],f=i[r+1]-u,h=(s-u)/f;return(r+h)/(a-1)}getTangent(e,t){let r=e-1e-4,a=e+1e-4;r<0&&(r=0),a>1&&(a=1);const s=this.getPoint(r),o=this.getPoint(a),l=t||(s.isVector2?new ne:new E);return l.copy(o).sub(s).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new E,r=[],a=[],s=[],o=new E,l=new vt;for(let h=0;h<=e;h++){const m=h/e;r[h]=this.getTangentAt(m,new E)}a[0]=new E,s[0]=new E;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),d=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),a[0].crossVectors(r[0],o),s[0].crossVectors(r[0],a[0]);for(let h=1;h<=e;h++){if(a[h]=a[h-1].clone(),s[h]=s[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Je(r[h-1].dot(r[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(o,m))}s[h].crossVectors(r[h],a[h])}if(t===!0){let h=Math.acos(Je(a[0].dot(a[e]),-1,1));h/=e,r[0].dot(o.crossVectors(a[0],a[e]))>0&&(h=-h);for(let m=1;m<=e;m++)a[m].applyMatrix4(l.makeRotationAxis(r[m],h*m)),s[m].crossVectors(r[m],a[m])}return{tangents:r,normals:a,binormals:s}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class mf extends Ci{constructor(e=0,t=0,i=1,r=1,a=0,s=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=a,this.aEndAngle=s,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ne){const i=t,r=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const s=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=r;for(;a>r;)a-=r;a<Number.EPSILON&&(s?a=0:a=r),this.aClockwise===!0&&!s&&(a===r?a=-r:a=a-r);const o=this.aStartAngle+e*a;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,h=c-this.aY;l=f*u-h*d+this.aX,c=f*d+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Z_ extends mf{constructor(e,t,i,r,a,s){super(e,t,i,i,r,a,s),this.isArcCurve=!0,this.type="ArcCurve"}}function gf(){let n=0,e=0,t=0,i=0;function r(a,s,o,l){n=a,e=o,t=-3*a+3*s-2*o-l,i=2*a-2*s+o+l}return{initCatmullRom:function(a,s,o,l,c){r(s,o,c*(o-a),c*(l-s))},initNonuniformCatmullRom:function(a,s,o,l,c,u,d){let f=(s-a)/c-(o-a)/(c+u)+(o-s)/u,h=(o-s)/u-(l-s)/(u+d)+(l-o)/d;f*=u,h*=u,r(s,o,f,h)},calc:function(a){const s=a*a,o=s*a;return n+e*a+t*s+i*o}}}const Zh=new E,Kh=new E,Hc=new gf,Gc=new gf,Vc=new gf;class K_ extends Ci{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new E){const i=t,r=this.points,a=r.length,s=(a-(this.closed?0:1))*e;let o=Math.floor(s),l=s-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/a)+1)*a:l===0&&o===a-1&&(o=a-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%a]:(Kh.subVectors(r[0],r[1]).add(r[0]),c=Kh);const d=r[o%a],f=r[(o+1)%a];if(this.closed||o+2<a?u=r[(o+2)%a]:(Zh.subVectors(r[a-1],r[a-2]).add(r[a-1]),u=Zh),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),h),v=Math.pow(d.distanceToSquared(f),h),g=Math.pow(f.distanceToSquared(u),h);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Hc.initNonuniformCatmullRom(c.x,d.x,f.x,u.x,m,v,g),Gc.initNonuniformCatmullRom(c.y,d.y,f.y,u.y,m,v,g),Vc.initNonuniformCatmullRom(c.z,d.z,f.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,d.x,f.x,u.x,this.tension),Gc.initCatmullRom(c.y,d.y,f.y,u.y,this.tension),Vc.initCatmullRom(c.z,d.z,f.z,u.z,this.tension));return i.set(Hc.calc(l),Gc.calc(l),Vc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new E().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jh(n,e,t,i,r){const a=(i-e)*.5,s=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+a+s)*l+(-3*t+3*i-2*a-s)*o+a*n+t}function j_(n,e){const t=1-n;return t*t*e}function J_(n,e){return 2*(1-n)*n*e}function Q_(n,e){return n*n*e}function _s(n,e,t,i){return j_(n,e)+J_(n,t)+Q_(n,i)}function ey(n,e){const t=1-n;return t*t*t*e}function ty(n,e){const t=1-n;return 3*t*t*n*e}function ny(n,e){return 3*(1-n)*n*n*e}function iy(n,e){return n*n*n*e}function ys(n,e,t,i,r){return ey(n,e)+ty(n,t)+ny(n,i)+iy(n,r)}class xg extends Ci{constructor(e=new ne,t=new ne,i=new ne,r=new ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ne){const i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ys(e,r.x,a.x,s.x,o.x),ys(e,r.y,a.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class ry extends Ci{constructor(e=new E,t=new E,i=new E,r=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new E){const i=t,r=this.v0,a=this.v1,s=this.v2,o=this.v3;return i.set(ys(e,r.x,a.x,s.x,o.x),ys(e,r.y,a.y,s.y,o.y),ys(e,r.z,a.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class _g extends Ci{constructor(e=new ne,t=new ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ne){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ay extends Ci{constructor(e=new E,t=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new E){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new E){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class yg extends Ci{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){const i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sy extends Ci{constructor(e=new E,t=new E,i=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new E){const i=t,r=this.v0,a=this.v1,s=this.v2;return i.set(_s(e,r.x,a.x,s.x),_s(e,r.y,a.y,s.y),_s(e,r.z,a.z,s.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Sg extends Ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ne){const i=t,r=this.points,a=(r.length-1)*e,s=Math.floor(a),o=a-s,l=r[s===0?s:s-1],c=r[s],u=r[s>r.length-2?r.length-1:s+1],d=r[s>r.length-3?r.length-1:s+2];return i.set(jh(o,l.x,c.x,u.x,d.x),jh(o,l.y,c.y,u.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ne().fromArray(r))}return this}}var pd=Object.freeze({__proto__:null,ArcCurve:Z_,CatmullRomCurve3:K_,CubicBezierCurve:xg,CubicBezierCurve3:ry,EllipseCurve:mf,LineCurve:_g,LineCurve3:ay,QuadraticBezierCurve:yg,QuadraticBezierCurve3:sy,SplineCurve:Sg});class oy extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new pd[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let a=0;for(;a<r.length;){if(r[a]>=i){const s=r[a]-i,o=this.curves[a],l=o.getLength(),c=l===0?0:1-s/l;return o.getPointAt(c,t)}a++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,a=this.curves;r<a.length;r++){const s=a[r],o=s.isEllipseCurve?e*2:s.isLineCurve||s.isLineCurve3?1:s.isSplineCurve?e*s.points.length:e,l=s.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new pd[r.type]().fromJSON(r))}return this}}class md extends oy{constructor(e){super(),this.type="Path",this.currentPoint=new ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new _g(this.currentPoint.clone(),new ne(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const a=new yg(this.currentPoint.clone(),new ne(e,t),new ne(i,r));return this.curves.push(a),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,a,s){const o=new xg(this.currentPoint.clone(),new ne(e,t),new ne(i,r),new ne(a,s));return this.curves.push(o),this.currentPoint.set(a,s),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Sg(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,a,s){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,a,s),this}absarc(e,t,i,r,a,s){return this.absellipse(e,t,i,i,r,a,s),this}ellipse(e,t,i,r,a,s,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,a,s,o,l),this}absellipse(e,t,i,r,a,s,o,l){const c=new mf(e,t,i,r,a,s,o,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Ka extends md{constructor(e){super(e),this.uuid=bi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new md().fromJSON(r))}return this}}function ly(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let a=bg(n,0,r,t,!0);const s=[];if(!a||a.next===a.prev)return s;let o,l,c;if(i&&(a=hy(n,e,a,t)),n.length>80*t){o=n[0],l=n[1];let u=o,d=l;for(let f=t;f<r;f+=t){const h=n[f],m=n[f+1];h<o&&(o=h),m<l&&(l=m),h>u&&(u=h),m>d&&(d=m)}c=Math.max(u-o,d-l),c=c!==0?32767/c:0}return Ps(a,s,t,o,l,c,0),s}function bg(n,e,t,i,r){let a;if(r===Ey(n,e,t,i)>0)for(let s=e;s<t;s+=i)a=Jh(s/i|0,n[s],n[s+1],a);else for(let s=t-i;s>=e;s-=i)a=Jh(s/i|0,n[s],n[s+1],a);return a&&Ba(a,a.next)&&(Ls(a),a=a.next),a}function kr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Ba(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ls(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ps(n,e,t,i,r,a,s){if(!n)return;!s&&a&&xy(n,i,r,a);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(a?uy(n,i,r,a):cy(n)){e.push(l.i,n.i,c.i),Ls(n),n=c.next,o=c.next;continue}if(n=c,n===o){s?s===1?(n=dy(kr(n),e),Ps(n,e,t,i,r,a,2)):s===2&&fy(n,e,t,i,r,a):Ps(kr(n),e,t,i,r,a,1);break}}}function cy(n){const e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;const r=e.x,a=t.x,s=i.x,o=e.y,l=t.y,c=i.y,u=Math.min(r,a,s),d=Math.min(o,l,c),f=Math.max(r,a,s),h=Math.max(o,l,c);let m=i.next;for(;m!==e;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=h&&ps(r,o,a,l,s,c,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uy(n,e,t,i){const r=n.prev,a=n,s=n.next;if(Ut(r,a,s)>=0)return!1;const o=r.x,l=a.x,c=s.x,u=r.y,d=a.y,f=s.y,h=Math.min(o,l,c),m=Math.min(u,d,f),v=Math.max(o,l,c),g=Math.max(u,d,f),p=gd(h,m,e,t,i),x=gd(v,g,e,t,i);let b=n.prevZ,_=n.nextZ;for(;b&&b.z>=p&&_&&_.z<=x;){if(b.x>=h&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==s&&ps(o,u,l,d,c,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0||(b=b.prevZ,_.x>=h&&_.x<=v&&_.y>=m&&_.y<=g&&_!==r&&_!==s&&ps(o,u,l,d,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;b&&b.z>=p;){if(b.x>=h&&b.x<=v&&b.y>=m&&b.y<=g&&b!==r&&b!==s&&ps(o,u,l,d,c,f,b.x,b.y)&&Ut(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;_&&_.z<=x;){if(_.x>=h&&_.x<=v&&_.y>=m&&_.y<=g&&_!==r&&_!==s&&ps(o,u,l,d,c,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function dy(n,e){let t=n;do{const i=t.prev,r=t.next.next;!Ba(i,r)&&Eg(i,t,t.next,r)&&Is(i,r)&&Is(r,i)&&(e.push(i.i,t.i,r.i),Ls(t),Ls(t.next),t=n=r),t=t.next}while(t!==n);return kr(t)}function fy(n,e,t,i,r,a){let s=n;do{let o=s.next.next;for(;o!==s.prev;){if(s.i!==o.i&&Sy(s,o)){let l=wg(s,o);s=kr(s,s.next),l=kr(l,l.next),Ps(s,e,t,i,r,a,0),Ps(l,e,t,i,r,a,0);return}o=o.next}s=s.next}while(s!==n)}function hy(n,e,t,i){const r=[];for(let a=0,s=e.length;a<s;a++){const o=e[a]*i,l=a<s-1?e[a+1]*i:n.length,c=bg(n,o,l,i,!1);c===c.next&&(c.steiner=!0),r.push(yy(c))}r.sort(py);for(let a=0;a<r.length;a++)t=my(r[a],t);return t}function py(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function my(n,e){const t=gy(n,e);if(!t)return e;const i=wg(t,n);return kr(i,i.next),kr(t,t.next)}function gy(n,e){let t=e;const i=n.x,r=n.y;let a=-1/0,s;if(Ba(n,t))return t;do{if(Ba(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){const d=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>a&&(a=d,s=t.x<t.next.x?t:t.next,d===i))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let u=1/0;t=s;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Mg(r<c?i:a,r,l,c,r<c?a:i,r,t.x,t.y)){const d=Math.abs(r-t.y)/(i-t.x);Is(t,n)&&(d<u||d===u&&(t.x>s.x||t.x===s.x&&vy(s,t)))&&(s=t,u=d)}t=t.next}while(t!==o);return s}function vy(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function xy(n,e,t,i){let r=n;do r.z===0&&(r.z=gd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,_y(r)}function _y(n){let e,t=1;do{let i=n,r;n=null;let a=null;for(e=0;i;){e++;let s=i,o=0;for(let c=0;c<t&&(o++,s=s.nextZ,!!s);c++);let l=t;for(;o>0||l>0&&s;)o!==0&&(l===0||!s||i.z<=s.z)?(r=i,i=i.nextZ,o--):(r=s,s=s.nextZ,l--),a?a.nextZ=r:n=r,r.prevZ=a,a=r;i=s}a.nextZ=null,t*=2}while(e>1);return n}function gd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function yy(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Mg(n,e,t,i,r,a,s,o){return(r-s)*(e-o)>=(n-s)*(a-o)&&(n-s)*(i-o)>=(t-s)*(e-o)&&(t-s)*(a-o)>=(r-s)*(i-o)}function ps(n,e,t,i,r,a,s,o){return!(n===s&&e===o)&&Mg(n,e,t,i,r,a,s,o)}function Sy(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!by(n,e)&&(Is(n,e)&&Is(e,n)&&My(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Ba(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Ba(n,e){return n.x===e.x&&n.y===e.y}function Eg(n,e,t,i){const r=Do(Ut(n,e,t)),a=Do(Ut(n,e,i)),s=Do(Ut(t,i,n)),o=Do(Ut(t,i,e));return!!(r!==a&&s!==o||r===0&&Lo(n,t,e)||a===0&&Lo(n,i,e)||s===0&&Lo(t,n,i)||o===0&&Lo(t,e,i))}function Lo(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Do(n){return n>0?1:n<0?-1:0}function by(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Eg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Is(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function My(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,a=(n.y+e.y)/2;do t.y>a!=t.next.y>a&&t.next.y!==t.y&&r<(t.next.x-t.x)*(a-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function wg(n,e){const t=vd(n.i,n.x,n.y),i=vd(e.i,e.x,e.y),r=n.next,a=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,a.next=i,i.prev=a,i}function Jh(n,e,t,i){const r=vd(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ls(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vd(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ey(n,e,t,i){let r=0;for(let a=e,s=t-i;a<t;a+=i)r+=(n[s]-n[a])*(n[a+1]+n[s+1]),s=a;return r}class wy{static triangulate(e,t,i=2){return ly(e,t,i)}}class zi{static area(e){const t=e.length;let i=0;for(let r=t-1,a=0;a<t;r=a++)i+=e[r].x*e[a].y-e[a].x*e[r].y;return i*.5}static isClockWise(e){return zi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],a=[];Qh(e),ep(i,e);let s=e.length;t.forEach(Qh);for(let l=0;l<t.length;l++)r.push(s),s+=t[l].length,ep(i,t[l]);const o=wy.triangulate(i,r);for(let l=0;l<o.length;l+=3)a.push(o.slice(l,l+3));return a}}function Qh(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function ep(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class Xs extends ct{constructor(e=new Ka([new ne(.5,.5),new ne(-.5,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];s(c)}this.setAttribute("position",new ot(r,3)),this.setAttribute("uv",new ot(a,2)),this.computeVertexNormals();function s(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,x=t.UVGenerator!==void 0?t.UVGenerator:Ay;let b,_=!1,A,w,R,S;if(p){b=p.getSpacedPoints(u),_=!0,f=!1;const ee=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(u,ee),w=new E,R=new E,S=new E}f||(g=0,h=0,m=0,v=0);const C=o.extractPoints(c);let I=C.shape;const P=C.holes;if(!zi.isClockWise(I)){I=I.reverse();for(let ee=0,re=P.length;ee<re;ee++){const ie=P[ee];zi.isClockWise(ie)&&(P[ee]=ie.reverse())}}function q(ee){const ie=10000000000000001e-36;let be=ee[0];for(let ye=1;ye<=ee.length;ye++){const Xe=ye%ee.length,De=ee[Xe],Ke=De.x-be.x,Qe=De.y-be.y,L=Ke*Ke+Qe*Qe,yt=Math.max(Math.abs(De.x),Math.abs(De.y),Math.abs(be.x),Math.abs(be.y)),lt=ie*yt*yt;if(L<=lt){ee.splice(Xe,1),ye--;continue}be=De}}q(I),P.forEach(q);const Z=P.length,O=I;for(let ee=0;ee<Z;ee++){const re=P[ee];I=I.concat(re)}function X(ee,re,ie){return re||ut("ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(re,ie)}const U=I.length;function W(ee,re,ie){let be,ye,Xe;const De=ee.x-re.x,Ke=ee.y-re.y,Qe=ie.x-ee.x,L=ie.y-ee.y,yt=De*De+Ke*Ke,lt=De*L-Ke*Qe;if(Math.abs(lt)>Number.EPSILON){const T=Math.sqrt(yt),y=Math.sqrt(Qe*Qe+L*L),z=re.x-Ke/T,H=re.y+De/T,$=ie.x-L/y,le=ie.y+Qe/y,ue=(($-z)*L-(le-H)*Qe)/(De*L-Ke*Qe);be=z+De*ue-ee.x,ye=H+Ke*ue-ee.y;const Y=be*be+ye*ye;if(Y<=2)return new ne(be,ye);Xe=Math.sqrt(Y/2)}else{let T=!1;De>Number.EPSILON?Qe>Number.EPSILON&&(T=!0):De<-Number.EPSILON?Qe<-Number.EPSILON&&(T=!0):Math.sign(Ke)===Math.sign(L)&&(T=!0),T?(be=-Ke,ye=De,Xe=Math.sqrt(yt)):(be=De,ye=Ke,Xe=Math.sqrt(yt/2))}return new ne(be/Xe,ye/Xe)}const Q=[];for(let ee=0,re=O.length,ie=re-1,be=ee+1;ee<re;ee++,ie++,be++)ie===re&&(ie=0),be===re&&(be=0),Q[ee]=W(O[ee],O[ie],O[be]);const ce=[];let de,Ae=Q.concat();for(let ee=0,re=Z;ee<re;ee++){const ie=P[ee];de=[];for(let be=0,ye=ie.length,Xe=ye-1,De=be+1;be<ye;be++,Xe++,De++)Xe===ye&&(Xe=0),De===ye&&(De=0),de[be]=W(ie[be],ie[Xe],ie[De]);ce.push(de),Ae=Ae.concat(de)}let at;if(g===0)at=zi.triangulateShape(O,P);else{const ee=[],re=[];for(let ie=0;ie<g;ie++){const be=ie/g,ye=h*Math.cos(be*Math.PI/2),Xe=m*Math.sin(be*Math.PI/2)+v;for(let De=0,Ke=O.length;De<Ke;De++){const Qe=X(O[De],Q[De],Xe);Fe(Qe.x,Qe.y,-ye),be===0&&ee.push(Qe)}for(let De=0,Ke=Z;De<Ke;De++){const Qe=P[De];de=ce[De];const L=[];for(let yt=0,lt=Qe.length;yt<lt;yt++){const T=X(Qe[yt],de[yt],Xe);Fe(T.x,T.y,-ye),be===0&&L.push(T)}be===0&&re.push(L)}}at=zi.triangulateShape(ee,re)}const Et=at.length,ft=m+v;for(let ee=0;ee<U;ee++){const re=f?X(I[ee],Ae[ee],ft):I[ee];_?(R.copy(A.normals[0]).multiplyScalar(re.x),w.copy(A.binormals[0]).multiplyScalar(re.y),S.copy(b[0]).add(R).add(w),Fe(S.x,S.y,S.z)):Fe(re.x,re.y,0)}for(let ee=1;ee<=u;ee++)for(let re=0;re<U;re++){const ie=f?X(I[re],Ae[re],ft):I[re];_?(R.copy(A.normals[ee]).multiplyScalar(ie.x),w.copy(A.binormals[ee]).multiplyScalar(ie.y),S.copy(b[ee]).add(R).add(w),Fe(S.x,S.y,S.z)):Fe(ie.x,ie.y,d/u*ee)}for(let ee=g-1;ee>=0;ee--){const re=ee/g,ie=h*Math.cos(re*Math.PI/2),be=m*Math.sin(re*Math.PI/2)+v;for(let ye=0,Xe=O.length;ye<Xe;ye++){const De=X(O[ye],Q[ye],be);Fe(De.x,De.y,d+ie)}for(let ye=0,Xe=P.length;ye<Xe;ye++){const De=P[ye];de=ce[ye];for(let Ke=0,Qe=De.length;Ke<Qe;Ke++){const L=X(De[Ke],de[Ke],be);_?Fe(L.x,L.y+b[u-1].y,b[u-1].x+ie):Fe(L.x,L.y,d+ie)}}}j(),fe();function j(){const ee=r.length/3;if(f){let re=0,ie=U*re;for(let be=0;be<Et;be++){const ye=at[be];Ze(ye[2]+ie,ye[1]+ie,ye[0]+ie)}re=u+g*2,ie=U*re;for(let be=0;be<Et;be++){const ye=at[be];Ze(ye[0]+ie,ye[1]+ie,ye[2]+ie)}}else{for(let re=0;re<Et;re++){const ie=at[re];Ze(ie[2],ie[1],ie[0])}for(let re=0;re<Et;re++){const ie=at[re];Ze(ie[0]+U*u,ie[1]+U*u,ie[2]+U*u)}}i.addGroup(ee,r.length/3-ee,0)}function fe(){const ee=r.length/3;let re=0;ae(O,re),re+=O.length;for(let ie=0,be=P.length;ie<be;ie++){const ye=P[ie];ae(ye,re),re+=ye.length}i.addGroup(ee,r.length/3-ee,1)}function ae(ee,re){let ie=ee.length;for(;--ie>=0;){const be=ie;let ye=ie-1;ye<0&&(ye=ee.length-1);for(let Xe=0,De=u+g*2;Xe<De;Xe++){const Ke=U*Xe,Qe=U*(Xe+1),L=re+be+Ke,yt=re+ye+Ke,lt=re+ye+Qe,T=re+be+Qe;Ve(L,yt,lt,T)}}}function Fe(ee,re,ie){l.push(ee),l.push(re),l.push(ie)}function Ze(ee,re,ie){mt(ee),mt(re),mt(ie);const be=r.length/3,ye=x.generateTopUV(i,r,be-3,be-2,be-1);je(ye[0]),je(ye[1]),je(ye[2])}function Ve(ee,re,ie,be){mt(ee),mt(re),mt(be),mt(re),mt(ie),mt(be);const ye=r.length/3,Xe=x.generateSideWallUV(i,r,ye-6,ye-3,ye-2,ye-1);je(Xe[0]),je(Xe[1]),je(Xe[3]),je(Xe[1]),je(Xe[2]),je(Xe[3])}function mt(ee){r.push(l[ee*3+0]),r.push(l[ee*3+1]),r.push(l[ee*3+2])}function je(ee){a.push(ee.x),a.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ty(t,i,e)}static fromJSON(e,t){const i=[];for(let a=0,s=e.shapes.length;a<s;a++){const o=t[e.shapes[a]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new pd[r.type]().fromJSON(r)),new Xs(i,e.options)}}const Ay={generateTopUV:function(n,e,t,i,r){const a=e[t*3],s=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ne(a,s),new ne(o,l),new ne(c,u)]},generateSideWallUV:function(n,e,t,i,r,a){const s=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],d=e[i*3+2],f=e[r*3],h=e[r*3+1],m=e[r*3+2],v=e[a*3],g=e[a*3+1],p=e[a*3+2];return Math.abs(o-u)<Math.abs(s-c)?[new ne(s,1-l),new ne(c,1-d),new ne(f,1-m),new ne(v,1-p)]:[new ne(o,1-l),new ne(u,1-d),new ne(h,1-m),new ne(g,1-p)]}};function Ty(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const a=n[i];t.shapes.push(a.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ka extends ct{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,f=t/l,h=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const x=p*f-s;for(let b=0;b<c;b++){const _=b*d-a;m.push(_,-x,0),v.push(0,0,1),g.push(b/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){const b=x+c*p,_=x+c*(p+1),A=x+1+c*(p+1),w=x+1+c*p;h.push(b,_,w),h.push(_,A,w)}this.setIndex(h),this.setAttribute("position",new ot(m,3)),this.setAttribute("normal",new ot(v,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ka(e.width,e.height,e.widthSegments,e.heightSegments)}}class vf extends ct{constructor(e=new Ka([new ne(0,.5),new ne(-.5,-.5),new ne(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],r=[],a=[],s=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(o,l,u),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new ot(r,3)),this.setAttribute("normal",new ot(a,3)),this.setAttribute("uv",new ot(s,2));function c(u){const d=r.length/3,f=u.extractPoints(t);let h=f.shape;const m=f.holes;zi.isClockWise(h)===!1&&(h=h.reverse());for(let g=0,p=m.length;g<p;g++){const x=m[g];zi.isClockWise(x)===!0&&(m[g]=x.reverse())}const v=zi.triangulateShape(h,m);for(let g=0,p=m.length;g<p;g++){const x=m[g];h=h.concat(x)}for(let g=0,p=h.length;g<p;g++){const x=h[g];r.push(x.x,x.y,0),a.push(0,0,1),s.push(x.x,x.y)}for(let g=0,p=v.length;g<p;g++){const x=v[g],b=x[0]+d,_=x[1]+d,A=x[2]+d;i.push(b,_,A),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return Cy(t,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const s=t[e.shapes[r]];i.push(s)}return new vf(i,e.curveSegments)}}function Cy(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}class Ry extends ct{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){const t=[],i=new Set,r=new E,a=new E;if(e.index!==null){const s=e.attributes.position,o=e.index;let l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,u=l.length;c<u;++c){const d=l[c],f=d.start,h=d.count;for(let m=f,v=f+h;m<v;m+=3)for(let g=0;g<3;g++){const p=o.getX(m+g),x=o.getX(m+(g+1)%3);r.fromBufferAttribute(s,p),a.fromBufferAttribute(s,x),tp(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}}else{const s=e.attributes.position;for(let o=0,l=s.count/3;o<l;o++)for(let c=0;c<3;c++){const u=3*o+c,d=3*o+(c+1)%3;r.fromBufferAttribute(s,u),a.fromBufferAttribute(s,d),tp(r,a,i)===!0&&(t.push(r.x,r.y,r.z),t.push(a.x,a.y,a.z))}}this.setAttribute("position",new ot(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}function tp(n,e,t){const i=`${n.x},${n.y},${n.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${n.x},${n.y},${n.z}`;return t.has(i)===!0||t.has(r)===!0?!1:(t.add(i),t.add(r),!0)}function Ha(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(np(r))r.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(np(r[0])){const a=[];for(let s=0,o=r.length;s<o;s++)a[s]=r[s].clone();e[t][i]=a}else e[t][i]=r.slice();else e[t][i]=r}}return e}function hn(n){const e={};for(let t=0;t<n.length;t++){const i=Ha(n[t]);for(const r in i)e[r]=i[r]}return e}function np(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Py(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ag(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}const xf={clone:Ha,merge:hn};var Iy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ly=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Za{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Iy,this.fragmentShader=Ly,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=Py(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new rt().setHex(r.value);break;case"v2":this.uniforms[i].value=new ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new E().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Mt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new et().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Dy extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class La extends Za{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fd,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Ny extends Za{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Uy extends Za{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Ai extends Bn{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}class Tg extends Qt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new rt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Wc=new vt,ip=new E,rp=new E;class zy{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new vt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pf,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;ip.setFromMatrixPosition(e.matrixWorld),t.position.copy(ip),rp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(rp),t.updateMatrixWorld(),Wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wc,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Cs||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const No=new E,Uo=new ii,fi=new E;class Cg extends Qt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(No,Uo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,fi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(No,Uo,fi),fi.x===1&&fi.y===1&&fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Uo,fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const ir=new E,ap=new ne,sp=new ne;class Fn extends Cg{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Rs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rs*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ir.x,ir.y).multiplyScalar(-e/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-e/ir.z)}getViewSize(e,t){return this.getViewBounds(e,ap,sp),t.subVectors(sp,ap)}setViewOffset(e,t,i,r,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Pa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,a=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*r/l,t-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class _f extends Cg{constructor(e=-1,t=1,i=1,r=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Fy extends zy{constructor(){super(new _f(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Rg extends Tg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Qt.DEFAULT_UP),this.updateMatrix(),this.target=new Qt,this.shadow=new Fy}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class Oy extends Tg{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class By extends ct{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){const e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}}const pa=-90,ma=1;class ky extends Qt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Fn(pa,ma,e,t);r.layers=this.layers,this.add(r);const a=new Fn(pa,ma,e,t);a.layers=this.layers,this.add(a);const s=new Fn(pa,ma,e,t);s.layers=this.layers,this.add(s);const o=new Fn(pa,ma,e,t);o.layers=this.layers,this.add(o);const l=new Fn(pa,ma,e,t);l.layers=this.layers,this.add(l);const c=new Fn(pa,ma,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Hy extends Fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class xd extends H_{constructor(e,t,i=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){const t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){const t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}}const op=new vt;class Gy{constructor(e,t,i=0,r=1/0){this.ray=new kl(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new hf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ut("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return op.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(op),this}intersectObject(e,t=!0,i=[]){return _d(e,this,i,t),i.sort(lp),i}intersectObjects(e,t=!0,i=[]){for(let r=0,a=e.length;r<a;r++)_d(e[r],this,i,t);return i.sort(lp),i}}function lp(n,e){return n.distance-e.distance}function _d(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const a=n.children;for(let s=0,o=a.length;s<o;s++)_d(a[s],e,t,!0)}}class cp{constructor(e=1,t=0,i=0){this.radius=e,this.phi=t,this.theta=i}set(e,t,i){return this.radius=e,this.phi=t,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,i){return this.radius=Math.sqrt(e*e+t*t+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Je(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const hh=class hh{constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=r,this}};hh.prototype.isMatrix2=!0;let up=hh;const dp=new E,zo=new E,ga=new E,va=new E,Xc=new E,Vy=new E,Wy=new E;class Xy{constructor(e=new E,t=new E){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){dp.subVectors(e,this.start),zo.subVectors(this.end,this.start);const i=zo.dot(zo);if(i===0)return 0;let a=zo.dot(dp)/i;return t&&(a=Je(a,0,1)),a}closestPointToPoint(e,t,i){const r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Vy,i=Wy){const r=10000000000000001e-32;let a,s;const o=this.start,l=e.start,c=this.end,u=e.end;ga.subVectors(c,o),va.subVectors(u,l),Xc.subVectors(o,l);const d=ga.dot(ga),f=va.dot(va),h=va.dot(Xc);if(d<=r&&f<=r)return t.copy(o),i.copy(l),t.sub(i),t.dot(t);if(d<=r)a=0,s=h/f,s=Je(s,0,1);else{const m=ga.dot(Xc);if(f<=r)s=0,a=Je(-m/d,0,1);else{const v=ga.dot(va),g=d*f-v*v;g!==0?a=Je((v*h-m*f)/g,0,1):a=0,s=(v*a+h)/f,s<0?(s=0,a=Je(-m/d,0,1)):s>1&&(s=1,a=Je((v-m)/d,0,1))}}return t.copy(o).addScaledVector(ga,a),i.copy(l).addScaledVector(va,s),t.distanceToSquared(i)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}class $y extends xr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){if(e===void 0){We("Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function fp(n,e,t,i){const r=Yy(i);switch(t){case lg:return n*e;case ug:return n*e/r.components*r.byteLength;case sf:return n*e/r.components*r.byteLength;case Or:return n*e*2/r.components*r.byteLength;case of:return n*e*2/r.components*r.byteLength;case cg:return n*e*3/r.components*r.byteLength;case Kn:return n*e*4/r.components*r.byteLength;case lf:return n*e*4/r.components*r.byteLength;case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fu:case Bu:return Math.max(n,16)*Math.max(e,8)/4;case zu:case Ou:return Math.max(n,8)*Math.max(e,8)/2;case ku:case Hu:case Vu:case Wu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gu:case cl:case Xu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case $u:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ku:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ju:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ju:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Qu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ed:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case td:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case nd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case id:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case rd:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ad:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case sd:case od:case ld:return Math.ceil(n/4)*Math.ceil(e/4)*16;case cd:case ud:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ul:case dd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yy(n){switch(n){case Pn:case rg:return{byteLength:1,components:1};case As:case ag:case Hi:return{byteLength:2,components:1};case rf:case af:return{byteLength:2,components:4};case wi:case nf:case xi:return{byteLength:4,components:1};case sg:case og:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:tf}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=tf);function Pg(){let n=null,e=!1,t=null,i=null;function r(a,s){t(a,s),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function qy(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<d.length;h++){const m=d[f],v=d[h];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,d[f]=v)}d.length=f+1;for(let h=0,m=d.length;h<m;h++){const v=d[h];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:a,update:s}}var Zy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ky=`#ifdef USE_ALPHAHASH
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
#endif`,jy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tS=`#ifdef USE_AOMAP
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
#endif`,nS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,iS=`#ifdef USE_BATCHING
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
#endif`,rS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,oS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lS=`#ifdef USE_IRIDESCENCE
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
#endif`,cS=`#ifdef USE_BUMPMAP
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
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xS=`#define PI 3.141592653589793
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
} // validated`,_S=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yS=`vec3 transformedNormal = objectNormal;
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
#endif`,SS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,MS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ES=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wS="gl_FragColor = linearToOutputTexel( gl_FragColor );",AS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,TS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,PS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,DS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,NS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,US=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zS=`#ifdef USE_GRADIENTMAP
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
}`,FS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,BS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,HS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,GS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$S=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,YS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,qS=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ZS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,KS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jS=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,JS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ib=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ab=`#if defined( USE_POINTS_UV )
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
#endif`,sb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ob=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ub=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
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
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xb=`#ifdef USE_NORMALMAP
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
#endif`,_b=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Eb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Cb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Nb=`float getShadowMask() {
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
}`,Ub=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zb=`#ifdef USE_SKINNING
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
#endif`,Fb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vb=`#ifdef USE_TRANSMISSION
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
#endif`,Wb=`#ifdef USE_TRANSMISSION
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
#endif`,Xb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Zb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Kb=`uniform sampler2D t2D;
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
}`,jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tM=`#include <common>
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
}`,nM=`#if DEPTH_PACKING == 3200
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
}`,iM=`#define DISTANCE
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
}`,rM=`#define DISTANCE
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
}`,aM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,sM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oM=`uniform float scale;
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
}`,lM=`uniform vec3 diffuse;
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
}`,cM=`#include <common>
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
}`,uM=`uniform vec3 diffuse;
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
}`,dM=`#define LAMBERT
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
}`,fM=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,hM=`#define MATCAP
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
}`,pM=`#define MATCAP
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
}`,mM=`#define NORMAL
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
}`,gM=`#define NORMAL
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
}`,vM=`#define PHONG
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
}`,xM=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,_M=`#define STANDARD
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
}`,yM=`#define STANDARD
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
}`,SM=`#define TOON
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
}`,bM=`#define TOON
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
}`,MM=`uniform float size;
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
}`,EM=`uniform vec3 diffuse;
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
}`,wM=`#include <common>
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
}`,AM=`uniform vec3 color;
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
}`,TM=`uniform float rotation;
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
}`,CM=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Zy,alphahash_pars_fragment:Ky,alphamap_fragment:jy,alphamap_pars_fragment:Jy,alphatest_fragment:Qy,alphatest_pars_fragment:eS,aomap_fragment:tS,aomap_pars_fragment:nS,batching_pars_vertex:iS,batching_vertex:rS,begin_vertex:aS,beginnormal_vertex:sS,bsdfs:oS,iridescence_fragment:lS,bumpmap_pars_fragment:cS,clipping_planes_fragment:uS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:fS,clipping_planes_vertex:hS,color_fragment:pS,color_pars_fragment:mS,color_pars_vertex:gS,color_vertex:vS,common:xS,cube_uv_reflection_fragment:_S,defaultnormal_vertex:yS,displacementmap_pars_vertex:SS,displacementmap_vertex:bS,emissivemap_fragment:MS,emissivemap_pars_fragment:ES,colorspace_fragment:wS,colorspace_pars_fragment:AS,envmap_fragment:TS,envmap_common_pars_fragment:CS,envmap_pars_fragment:RS,envmap_pars_vertex:PS,envmap_physical_pars_fragment:HS,envmap_vertex:IS,fog_vertex:LS,fog_pars_vertex:DS,fog_fragment:NS,fog_pars_fragment:US,gradientmap_pars_fragment:zS,lightmap_pars_fragment:FS,lights_lambert_fragment:OS,lights_lambert_pars_fragment:BS,lights_pars_begin:kS,lights_toon_fragment:GS,lights_toon_pars_fragment:VS,lights_phong_fragment:WS,lights_phong_pars_fragment:XS,lights_physical_fragment:$S,lights_physical_pars_fragment:YS,lights_fragment_begin:qS,lights_fragment_maps:ZS,lights_fragment_end:KS,lightprobes_pars_fragment:jS,logdepthbuf_fragment:JS,logdepthbuf_pars_fragment:QS,logdepthbuf_pars_vertex:eb,logdepthbuf_vertex:tb,map_fragment:nb,map_pars_fragment:ib,map_particle_fragment:rb,map_particle_pars_fragment:ab,metalnessmap_fragment:sb,metalnessmap_pars_fragment:ob,morphinstance_vertex:lb,morphcolor_vertex:cb,morphnormal_vertex:ub,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:hb,normal_fragment_maps:pb,normal_pars_fragment:mb,normal_pars_vertex:gb,normal_vertex:vb,normalmap_pars_fragment:xb,clearcoat_normal_fragment_begin:_b,clearcoat_normal_fragment_maps:yb,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:bb,opaque_fragment:Mb,packing:Eb,premultiplied_alpha_fragment:wb,project_vertex:Ab,dithering_fragment:Tb,dithering_pars_fragment:Cb,roughnessmap_fragment:Rb,roughnessmap_pars_fragment:Pb,shadowmap_pars_fragment:Ib,shadowmap_pars_vertex:Lb,shadowmap_vertex:Db,shadowmask_pars_fragment:Nb,skinbase_vertex:Ub,skinning_pars_vertex:zb,skinning_vertex:Fb,skinnormal_vertex:Ob,specularmap_fragment:Bb,specularmap_pars_fragment:kb,tonemapping_fragment:Hb,tonemapping_pars_fragment:Gb,transmission_fragment:Vb,transmission_pars_fragment:Wb,uv_pars_fragment:Xb,uv_pars_vertex:$b,uv_vertex:Yb,worldpos_vertex:qb,background_vert:Zb,background_frag:Kb,backgroundCube_vert:jb,backgroundCube_frag:Jb,cube_vert:Qb,cube_frag:eM,depth_vert:tM,depth_frag:nM,distance_vert:iM,distance_frag:rM,equirect_vert:aM,equirect_frag:sM,linedashed_vert:oM,linedashed_frag:lM,meshbasic_vert:cM,meshbasic_frag:uM,meshlambert_vert:dM,meshlambert_frag:fM,meshmatcap_vert:hM,meshmatcap_frag:pM,meshnormal_vert:mM,meshnormal_frag:gM,meshphong_vert:vM,meshphong_frag:xM,meshphysical_vert:_M,meshphysical_frag:yM,meshtoon_vert:SM,meshtoon_frag:bM,points_vert:MM,points_frag:EM,shadow_vert:wM,shadow_frag:AM,sprite_vert:TM,sprite_frag:CM},pe={common:{diffuse:{value:new rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new E},probesMax:{value:new E},probesResolution:{value:new E}},points:{diffuse:{value:new rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new rt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},_n={basic:{uniforms:hn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:hn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new rt(0)},envMapIntensity:{value:1}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:hn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new rt(0)},specular:{value:new rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:hn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:hn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new rt(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:hn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:hn([pe.points,pe.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:hn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:hn([pe.common,pe.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:hn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:hn([pe.sprite,pe.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distance:{uniforms:hn([pe.common,pe.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distance_vert,fragmentShader:it.distance_frag},shadow:{uniforms:hn([pe.lights,pe.fog,{color:{value:new rt(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};_n.physical={uniforms:hn([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new rt(0)},specularColor:{value:new rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};const Fo={r:0,b:0,g:0},RM=new vt,Ig=new et;Ig.set(-1,0,0,0,1,0,0,0,1);function PM(n,e,t,i,r,a){const s=new rt(0);let o=r===!0?0:1,l,c,u=null,d=0,f=null;function h(x){let b=x.isScene===!0?x.background:null;if(b&&b.isTexture){const _=x.backgroundBlurriness>0;b=e.get(b,_)}return b}function m(x){let b=!1;const _=h(x);_===null?g(s,o):_&&_.isColor&&(g(_,1),b=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?t.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,b){const _=h(b);_&&(_.isCubeTexture||_.mapping===Bl)?(c===void 0&&(c=new Pt(new Qr(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ha(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(RM.makeRotationFromEuler(b.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Ig),c.material.toneMapped=dt.getTransfer(_.colorSpace)!==xt,(u!==_||d!==_.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Pt(new ka(2,2),new ri({name:"BackgroundMaterial",uniforms:Ha(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=dt.getTransfer(_.colorSpace)!==xt,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,d=_.version,f=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,b){x.getRGB(Fo,Ag(n)),t.buffers.color.setClear(Fo.r,Fo.g,Fo.b,b,a)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(x,b=1){s.set(x),o=b,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(x){o=x,g(s,o)},render:m,addToRenderList:v,dispose:p}}function IM(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let a=r,s=!1;function o(P,F,q,Z,O){let X=!1;const U=d(P,Z,q,F);a!==U&&(a=U,c(a.object)),X=h(P,Z,q,O),X&&m(P,Z,q,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(X||s)&&(s=!1,_(P,F,q,Z),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function c(P){return n.bindVertexArray(P)}function u(P){return n.deleteVertexArray(P)}function d(P,F,q,Z){const O=Z.wireframe===!0;let X=i[F.id];X===void 0&&(X={},i[F.id]=X);const U=P.isInstancedMesh===!0?P.id:0;let W=X[U];W===void 0&&(W={},X[U]=W);let Q=W[q.id];Q===void 0&&(Q={},W[q.id]=Q);let ce=Q[O];return ce===void 0&&(ce=f(l()),Q[O]=ce),ce}function f(P){const F=[],q=[],Z=[];for(let O=0;O<t;O++)F[O]=0,q[O]=0,Z[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:q,attributeDivisors:Z,object:P,attributes:{},index:null}}function h(P,F,q,Z){const O=a.attributes,X=F.attributes;let U=0;const W=q.getAttributes();for(const Q in W)if(W[Q].location>=0){const de=O[Q];let Ae=X[Q];if(Ae===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(Ae=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(Ae=P.instanceColor)),de===void 0||de.attribute!==Ae||Ae&&de.data!==Ae.data)return!0;U++}return a.attributesNum!==U||a.index!==Z}function m(P,F,q,Z){const O={},X=F.attributes;let U=0;const W=q.getAttributes();for(const Q in W)if(W[Q].location>=0){let de=X[Q];de===void 0&&(Q==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),Q==="instanceColor"&&P.instanceColor&&(de=P.instanceColor));const Ae={};Ae.attribute=de,de&&de.data&&(Ae.data=de.data),O[Q]=Ae,U++}a.attributes=O,a.attributesNum=U,a.index=Z}function v(){const P=a.newAttributes;for(let F=0,q=P.length;F<q;F++)P[F]=0}function g(P){p(P,0)}function p(P,F){const q=a.newAttributes,Z=a.enabledAttributes,O=a.attributeDivisors;q[P]=1,Z[P]===0&&(n.enableVertexAttribArray(P),Z[P]=1),O[P]!==F&&(n.vertexAttribDivisor(P,F),O[P]=F)}function x(){const P=a.newAttributes,F=a.enabledAttributes;for(let q=0,Z=F.length;q<Z;q++)F[q]!==P[q]&&(n.disableVertexAttribArray(q),F[q]=0)}function b(P,F,q,Z,O,X,U){U===!0?n.vertexAttribIPointer(P,F,q,O,X):n.vertexAttribPointer(P,F,q,Z,O,X)}function _(P,F,q,Z){v();const O=Z.attributes,X=q.getAttributes(),U=F.defaultAttributeValues;for(const W in X){const Q=X[W];if(Q.location>=0){let ce=O[W];if(ce===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(ce=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(ce=P.instanceColor)),ce!==void 0){const de=ce.normalized,Ae=ce.itemSize,at=e.get(ce);if(at===void 0)continue;const Et=at.buffer,ft=at.type,j=at.bytesPerElement,fe=ft===n.INT||ft===n.UNSIGNED_INT||ce.gpuType===nf;if(ce.isInterleavedBufferAttribute){const ae=ce.data,Fe=ae.stride,Ze=ce.offset;if(ae.isInstancedInterleavedBuffer){for(let Ve=0;Ve<Q.locationSize;Ve++)p(Q.location+Ve,ae.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ve=0;Ve<Q.locationSize;Ve++)g(Q.location+Ve);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let Ve=0;Ve<Q.locationSize;Ve++)b(Q.location+Ve,Ae/Q.locationSize,ft,de,Fe*j,(Ze+Ae/Q.locationSize*Ve)*j,fe)}else{if(ce.isInstancedBufferAttribute){for(let ae=0;ae<Q.locationSize;ae++)p(Q.location+ae,ce.meshPerAttribute);P.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ae=0;ae<Q.locationSize;ae++)g(Q.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Et);for(let ae=0;ae<Q.locationSize;ae++)b(Q.location+ae,Ae/Q.locationSize,ft,de,Ae*j,Ae/Q.locationSize*ae*j,fe)}}else if(U!==void 0){const de=U[W];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(Q.location,de);break;case 3:n.vertexAttrib3fv(Q.location,de);break;case 4:n.vertexAttrib4fv(Q.location,de);break;default:n.vertexAttrib1fv(Q.location,de)}}}}x()}function A(){C();for(const P in i){const F=i[P];for(const q in F){const Z=F[q];for(const O in Z){const X=Z[O];for(const U in X)u(X[U].object),delete X[U];delete Z[O]}}delete i[P]}}function w(P){if(i[P.id]===void 0)return;const F=i[P.id];for(const q in F){const Z=F[q];for(const O in Z){const X=Z[O];for(const U in X)u(X[U].object),delete X[U];delete Z[O]}}delete i[P.id]}function R(P){for(const F in i){const q=i[F];for(const Z in q){const O=q[Z];if(O[P.id]===void 0)continue;const X=O[P.id];for(const U in X)u(X[U].object),delete X[U];delete O[P.id]}}}function S(P){for(const F in i){const q=i[F],Z=P.isInstancedMesh===!0?P.id:0,O=q[Z];if(O!==void 0){for(const X in O){const U=O[X];for(const W in U)u(U[W].object),delete U[W];delete O[X]}delete q[Z],Object.keys(q).length===0&&delete i[F]}}}function C(){I(),s=!0,a!==r&&(a=r,c(a.object))}function I(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:I,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:x}}function LM(n,e,t){let i;function r(l){i=l}function a(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,i,1)}this.setMode=r,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function DM(n,e,t,i){let r;function a(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(R){return!(R!==Kn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const S=R===Hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Pn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xi&&!S)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(We("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&f===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:_,maxSamples:A,samples:w}}function NM(n){const e=this;let t=null,i=0,r=!1,a=!1;const s=new rr,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const h=d.length!==0||f||i!==0||r;return r=f,i=d.length,h},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){const m=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||a&&!g)a?u(null):c();else{const x=a?0:i,b=x*4;let _=p.clippingState||null;l.value=_,_=u(m,f,b,h);for(let A=0;A!==b;++A)_[A]=t[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,f,h,m){const v=d!==null?d.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const p=h+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,_=h;b!==v;++b,_+=4)s.copy(d[b]).applyMatrix4(x,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const or=4,hp=[.125,.215,.35,.446,.526,.582],Tr=20,UM=256,ds=new _f,pp=new rt;let $c=null,Yc=0,qc=0,Zc=!1;const zM=new E;class mp{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,a={}){const{size:s=256,position:o=zM}=a;$c=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget($c,Yc,qc),this._renderer.xr.enabled=Zc,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Fr||e.mapping===Fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$c=this._renderer.getRenderTarget(),Yc=this._renderer.getActiveCubeFace(),qc=this._renderer.getActiveMipmapLevel(),Zc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:Hi,format:Kn,colorSpace:dl,depthBuffer:!1},r=gp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gp(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=FM(a)),this._blurMaterial=BM(a,e,t),this._ggxMaterial=OM(a,e,t)}return r}_compileMaterial(e){const t=new Pt(new ct,e);this._renderer.compile(t,ds)}_sceneToCubeUV(e,t,i,r,a){const l=new Fn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(pp),d.toneMapping=Si,d.autoClear=!1,d.state.buffers.depth.getReversed()&&(d.setRenderTarget(r),d.clearDepth(),d.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pt(new Qr,new Wi({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1})));const v=this._backgroundBox,g=v.material;let p=!1;const x=e.background;x?x.isColor&&(g.color.copy(x),e.background=null,p=!0):(g.color.copy(pp),p=!0);for(let b=0;b<6;b++){const _=b%3;_===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+u[b],a.y,a.z)):_===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+u[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+u[b]));const A=this._cubeSize;xa(r,_*A,b>2?A:0,A,A),d.setRenderTarget(r),p&&d.render(v,l),d.render(e,l)}d.toneMapping=h,d.autoClear=f,e.background=x}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Fr||e.mapping===Fa;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vp());const a=r?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;xa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,ds)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let a=1;a<r;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),d=Math.sqrt(c*c-u*u),f=0+c*1.25,h=d*f,{_lodMax:m}=this,v=this._sizeLods[i],g=3*v*(i>m-or?i-m+or:0),p=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=h,l.mipInt.value=m-t,xa(a,g,p,3*v,2*v),r.setRenderTarget(a),r.render(o,ds),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-i,xa(e,g,p,3*v,2*v),r.setRenderTarget(e),r.render(o,ds)}_blur(e,t,i,r,a){const s=this._pingPongRenderTarget;this._halfBlur(e,s,t,i,r,"latitudinal",a),this._halfBlur(s,e,i,i,r,"longitudinal",a)}_halfBlur(e,t,i,r,a,s,o){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&ut("blur direction must be either latitudinal or longitudinal!");const u=3,d=this._lodMeshes[r];d.material=c;const f=c.uniforms,h=this._sizeLods[i]-1,m=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*Tr-1),v=a/m,g=isFinite(a)?1+Math.floor(u*v):Tr;g>Tr&&We(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Tr}`);const p=[];let x=0;for(let R=0;R<Tr;++R){const S=R/v,C=Math.exp(-S*S/2);p.push(C),R===0?x+=C:R<g&&(x+=2*C)}for(let R=0;R<p.length;R++)p[R]=p[R]/x;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=s==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=m,f.mipInt.value=b-i;const _=this._sizeLods[r],A=3*_*(r>b-or?r-b+or:0),w=4*(this._cubeSize-_);xa(t,A,w,3*_,2*_),l.setRenderTarget(t),l.render(d,ds)}}function FM(n){const e=[],t=[],i=[];let r=n;const a=n-or+1+hp.length;for(let s=0;s<a;s++){const o=Math.pow(2,r);e.push(o);let l=1/o;s>n-or?l=hp[s-n+or-1]:s===0&&(l=0),t.push(l);const c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],h=6,m=6,v=3,g=2,p=1,x=new Float32Array(v*m*h),b=new Float32Array(g*m*h),_=new Float32Array(p*m*h);for(let w=0;w<h;w++){const R=w%3*2/3-1,S=w>2?0:-1,C=[R,S,0,R+2/3,S,0,R+2/3,S+1,0,R,S,0,R+2/3,S+1,0,R,S+1,0];x.set(C,v*m*w),b.set(f,g*m*w);const I=[w,w,w,w,w,w];_.set(I,p*m*w)}const A=new ct;A.setAttribute("position",new ei(x,v)),A.setAttribute("uv",new ei(b,g)),A.setAttribute("faceIndex",new ei(_,p)),i.push(new Pt(A,null)),r>or&&r--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function gp(n,e,t){const i=new Mi(n,e,t);return i.texture.mapping=Bl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function OM(n,e,t){return new ri({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:UM,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Hl(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function BM(n,e,t){const i=new Float32Array(Tr),r=new E(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:Tr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function vp(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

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
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function xp(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Oi,depthTest:!1,depthWrite:!1})}function Hl(){return`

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
	`}class Lg extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gg(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qr(5,5,5),a=new ri({name:"CubemapFromEquirect",uniforms:Ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Oi});a.uniforms.tEquirect.value=t;const s=new Pt(r,a),o=t.minFilter;return t.minFilter===Cr&&(t.minFilter=ln),new ky(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,r);e.setRenderTarget(a)}}function kM(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,h=!1){return f==null?null:h?s(f):a(f)}function a(f){if(f&&f.isTexture){const h=f.mapping;if(h===pc||h===mc)if(e.has(f)){const m=e.get(f).texture;return o(m,f.mapping)}else{const m=f.image;if(m&&m.height>0){const v=new Lg(m.height);return v.fromEquirectangularTexture(n,f),e.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function s(f){if(f&&f.isTexture){const h=f.mapping,m=h===pc||h===mc,v=h===Fr||h===Fa;if(m||v){let g=t.get(f);const p=g!==void 0?g.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return i===null&&(i=new mp(n)),g=m?i.fromEquirectangular(f,g):i.fromCubemap(f,g),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),g.texture;if(g!==void 0)return g.texture;{const x=f.image;return m&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new mp(n)),g=m?i.fromEquirectangular(f):i.fromCubemap(f),g.texture.pmremVersion=f.pmremVersion,t.set(f,g),f.addEventListener("dispose",u),g.texture):null}}}return f}function o(f,h){return h===pc?f.mapping=Fr:h===mc&&(f.mapping=Fa),f}function l(f){let h=0;const m=6;for(let v=0;v<m;v++)f[v]!==void 0&&h++;return h===m}function c(f){const h=f.target;h.removeEventListener("dispose",c);const m=e.get(h);m!==void 0&&(e.delete(h),m.dispose())}function u(f){const h=f.target;h.removeEventListener("dispose",u);const m=t.get(h);m!==void 0&&(t.delete(h),m.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function HM(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ra("WebGLRenderer: "+i+" extension not supported."),r}}}function GM(n,e,t,i){const r={},a=new WeakMap;function s(d){const f=d.target;f.index!==null&&e.remove(f.index);for(const m in f.attributes)e.remove(f.attributes[m]);f.removeEventListener("dispose",s),delete r[f.id];const h=a.get(f);h&&(e.remove(h),a.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(d,f){return r[f.id]===!0||(f.addEventListener("dispose",s),r[f.id]=!0,t.memory.geometries++),f}function l(d){const f=d.attributes;for(const h in f)e.update(f[h],n.ARRAY_BUFFER)}function c(d){const f=[],h=d.index,m=d.attributes.position;let v=0;if(m===void 0)return;if(h!==null){const x=h.array;v=h.version;for(let b=0,_=x.length;b<_;b+=3){const A=x[b+0],w=x[b+1],R=x[b+2];f.push(A,w,w,R,R,A)}}else{const x=m.array;v=m.version;for(let b=0,_=x.length/3-1;b<_;b+=3){const A=b+0,w=b+1,R=b+2;f.push(A,w,w,R,R,A)}}const g=new(m.count>=65535?mg:pg)(f,1);g.version=v;const p=a.get(d);p&&e.remove(p),a.set(d,g)}function u(d){const f=a.get(d);if(f){const h=d.index;h!==null&&f.version<h.version&&c(d)}else c(d);return a.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function VM(n,e,t){let i;function r(d){i=d}let a,s;function o(d){a=d.type,s=d.bytesPerElement}function l(d,f){n.drawElements(i,f,a,d*s),t.update(f,i,1)}function c(d,f,h){h!==0&&(n.drawElementsInstanced(i,f,a,d*s,h),t.update(f,i,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,h);let v=0;for(let g=0;g<h;g++)v+=f[g];t.update(v,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function WM(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:ut("WebGLInfo: Unknown draw mode:",s);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function XM(n,e,t){const i=new WeakMap,r=new Mt;function a(s,o,l){const c=s.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==d){let C=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();const h=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let b=0;h===!0&&(b=1),m===!0&&(b=2),v===!0&&(b=3);let _=o.attributes.position.count*b,A=1;_>e.maxTextureSize&&(A=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const w=new Float32Array(_*A*4*d),R=new fg(w,_,A,d);R.type=xi,R.needsUpdate=!0;const S=b*4;for(let I=0;I<d;I++){const P=g[I],F=p[I],q=x[I],Z=_*A*4*I;for(let O=0;O<P.count;O++){const X=O*S;h===!0&&(r.fromBufferAttribute(P,O),w[Z+X+0]=r.x,w[Z+X+1]=r.y,w[Z+X+2]=r.z,w[Z+X+3]=0),m===!0&&(r.fromBufferAttribute(F,O),w[Z+X+4]=r.x,w[Z+X+5]=r.y,w[Z+X+6]=r.z,w[Z+X+7]=0),v===!0&&(r.fromBufferAttribute(q,O),w[Z+X+8]=r.x,w[Z+X+9]=r.y,w[Z+X+10]=r.z,w[Z+X+11]=q.itemSize===4?r.w:1)}}f={count:d,texture:R,size:new ne(_,A)},i.set(o,f),o.addEventListener("dispose",C)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",s.morphTexture,t);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];const m=o.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:a}}function $M(n,e,t,i,r){let a=new WeakMap;function s(c){const u=r.render.frame,d=c.geometry,f=e.get(c,d);if(a.get(f)!==u&&(e.update(f),a.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){const h=c.skeleton;a.get(h)!==u&&(h.update(),a.set(h,u))}return f}function o(){a=new WeakMap}function l(c){const u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:o}}const YM={[Km]:"LINEAR_TONE_MAPPING",[jm]:"REINHARD_TONE_MAPPING",[Jm]:"CINEON_TONE_MAPPING",[Qm]:"ACES_FILMIC_TONE_MAPPING",[tg]:"AGX_TONE_MAPPING",[ng]:"NEUTRAL_TONE_MAPPING",[eg]:"CUSTOM_TONE_MAPPING"};function qM(n,e,t,i,r,a){const s=new Mi(e,t,{type:n,depthBuffer:r,stencilBuffer:a,samples:i?4:0,depthTexture:r?new Oa(e,t):void 0}),o=new Mi(e,t,{type:Hi,depthBuffer:!1,stencilBuffer:!1}),l=new ct;l.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ot([0,2,0,0,2,0],2));const c=new Dy({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Pt(l,c),d=new _f(-1,1,1,-1,0,1);let f=null,h=null,m=!1,v,g=null,p=[],x=!1;this.setSize=function(b,_){s.setSize(b,_),o.setSize(b,_);for(let A=0;A<p.length;A++){const w=p[A];w.setSize&&w.setSize(b,_)}},this.setEffects=function(b){p=b,x=p.length>0&&p[0].isRenderPass===!0;const _=s.width,A=s.height;for(let w=0;w<p.length;w++){const R=p[w];R.setSize&&R.setSize(_,A)}},this.begin=function(b,_){if(m||b.toneMapping===Si&&p.length===0)return!1;if(g=_,_!==null){const A=_.width,w=_.height;(s.width!==A||s.height!==w)&&this.setSize(A,w)}return x===!1&&b.setRenderTarget(s),v=b.toneMapping,b.toneMapping=Si,!0},this.hasRenderPass=function(){return x},this.end=function(b,_){b.toneMapping=v,m=!0;let A=s,w=o;for(let R=0;R<p.length;R++){const S=p[R];if(S.enabled!==!1&&(S.render(b,w,A,_),S.needsSwap!==!1)){const C=A;A=w,w=C}}if(f!==b.outputColorSpace||h!==b.toneMapping){f=b.outputColorSpace,h=b.toneMapping,c.defines={},dt.getTransfer(f)===xt&&(c.defines.SRGB_TRANSFER="");const R=YM[h];R&&(c.defines[R]=""),c.needsUpdate=!0}c.uniforms.tDiffuse.value=A.texture,b.setRenderTarget(g),b.render(u,d),g=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){s.depthTexture&&s.depthTexture.dispose(),s.dispose(),o.dispose(),l.dispose(),c.dispose()}}const Dg=new pn,yd=new Oa(1,1),Ng=new fg,Ug=new R_,zg=new gg,_p=[],yp=[],Sp=new Float32Array(16),bp=new Float32Array(9),Mp=new Float32Array(4);function ja(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let a=_p[r];if(a===void 0&&(a=new Float32Array(r),_p[r]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,n[s].toArray(a,o)}return a}function Xt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function $t(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Gl(n,e){let t=yp[e];t===void 0&&(t=new Int32Array(e),yp[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ZM(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function KM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2fv(this.addr,e),$t(t,e)}}function jM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;n.uniform3fv(this.addr,e),$t(t,e)}}function JM(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4fv(this.addr,e),$t(t,e)}}function QM(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;Mp.set(i),n.uniformMatrix2fv(this.addr,!1,Mp),$t(t,i)}}function e1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;bp.set(i),n.uniformMatrix3fv(this.addr,!1,bp),$t(t,i)}}function t1(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Xt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Xt(t,i))return;Sp.set(i),n.uniformMatrix4fv(this.addr,!1,Sp),$t(t,i)}}function n1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2iv(this.addr,e),$t(t,e)}}function r1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3iv(this.addr,e),$t(t,e)}}function a1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4iv(this.addr,e),$t(t,e)}}function s1(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function o1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;n.uniform2uiv(this.addr,e),$t(t,e)}}function l1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;n.uniform3uiv(this.addr,e),$t(t,e)}}function c1(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;n.uniform4uiv(this.addr,e),$t(t,e)}}function u1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let a;this.type===n.SAMPLER_2D_SHADOW?(yd.compareFunction=t.isReversedDepthBuffer()?uf:cf,a=yd):a=Dg,t.setTexture2D(e||a,r)}function d1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ug,r)}function f1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||zg,r)}function h1(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ng,r)}function p1(n){switch(n){case 5126:return ZM;case 35664:return KM;case 35665:return jM;case 35666:return JM;case 35674:return QM;case 35675:return e1;case 35676:return t1;case 5124:case 35670:return n1;case 35667:case 35671:return i1;case 35668:case 35672:return r1;case 35669:case 35673:return a1;case 5125:return s1;case 36294:return o1;case 36295:return l1;case 36296:return c1;case 35678:case 36198:case 36298:case 36306:case 35682:return u1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return f1;case 36289:case 36303:case 36311:case 36292:return h1}}function m1(n,e){n.uniform1fv(this.addr,e)}function g1(n,e){const t=ja(e,this.size,2);n.uniform2fv(this.addr,t)}function v1(n,e){const t=ja(e,this.size,3);n.uniform3fv(this.addr,t)}function x1(n,e){const t=ja(e,this.size,4);n.uniform4fv(this.addr,t)}function _1(n,e){const t=ja(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function y1(n,e){const t=ja(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function S1(n,e){const t=ja(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function b1(n,e){n.uniform1iv(this.addr,e)}function M1(n,e){n.uniform2iv(this.addr,e)}function E1(n,e){n.uniform3iv(this.addr,e)}function w1(n,e){n.uniform4iv(this.addr,e)}function A1(n,e){n.uniform1uiv(this.addr,e)}function T1(n,e){n.uniform2uiv(this.addr,e)}function C1(n,e){n.uniform3uiv(this.addr,e)}function R1(n,e){n.uniform4uiv(this.addr,e)}function P1(n,e,t){const i=this.cache,r=e.length,a=Gl(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));let s;this.type===n.SAMPLER_2D_SHADOW?s=yd:s=Dg;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||s,a[o])}function I1(n,e,t){const i=this.cache,r=e.length,a=Gl(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTexture3D(e[s]||Ug,a[s])}function L1(n,e,t){const i=this.cache,r=e.length,a=Gl(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTextureCube(e[s]||zg,a[s])}function D1(n,e,t){const i=this.cache,r=e.length,a=Gl(t,r);Xt(i,a)||(n.uniform1iv(this.addr,a),$t(i,a));for(let s=0;s!==r;++s)t.setTexture2DArray(e[s]||Ng,a[s])}function N1(n){switch(n){case 5126:return m1;case 35664:return g1;case 35665:return v1;case 35666:return x1;case 35674:return _1;case 35675:return y1;case 35676:return S1;case 5124:case 35670:return b1;case 35667:case 35671:return M1;case 35668:case 35672:return E1;case 35669:case 35673:return w1;case 5125:return A1;case 36294:return T1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return L1;case 36289:case 36303:case 36311:case 36292:return D1}}class U1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p1(t.type)}}class z1{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N1(t.type)}}class F1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let a=0,s=r.length;a!==s;++a){const o=r[a];o.setValue(e,t[o.id],i)}}}const Kc=/(\w+)(\])?(\[|\.)?/g;function Ep(n,e){n.seq.push(e),n.map[e.id]=e}function O1(n,e,t){const i=n.name,r=i.length;for(Kc.lastIndex=0;;){const a=Kc.exec(i),s=Kc.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===r){Ep(t,c===void 0?new U1(o,n,e):new z1(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new F1(o),Ep(t,d)),t=d}}}class il{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);O1(o,l,this)}const r=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(s):a.push(s);r.length>0&&(this.seq=r.concat(a))}setValue(e,t,i,r){const a=this.map[t];a!==void 0&&a.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,a=e.length;r!==a;++r){const s=e[r];s.id in t&&i.push(s)}return i}}function wp(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const B1=37297;let k1=0;function H1(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=r;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Ap=new et;function G1(n){dt._getMatrix(Ap,dt.workingColorSpace,n);const e=`mat3( ${Ap.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(n)){case fl:return[e,"LinearTransferOETF"];case xt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Tp(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+a+`

`+H1(n.getShaderSource(e),o)}else return a}function V1(n,e){const t=G1(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const W1={[Km]:"Linear",[jm]:"Reinhard",[Jm]:"Cineon",[Qm]:"ACESFilmic",[tg]:"AgX",[ng]:"Neutral",[eg]:"Custom"};function X1(n,e){const t=W1[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Oo=new E;function $1(){dt.getLuminanceCoefficients(Oo);const n=Oo.x.toFixed(4),e=Oo.y.toFixed(4),t=Oo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ms).join(`
`)}function q1(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Z1(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const a=n.getActiveAttrib(e,r),s=a.name;let o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:n.getAttribLocation(e,s),locationSize:o}}return t}function ms(n){return n!==""}function Cp(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rp(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const K1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Sd(n){return n.replace(K1,J1)}const j1=new Map;function J1(n,e){let t=it[e];if(t===void 0){const i=j1.get(e);if(i!==void 0)t=it[i],We('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Sd(t)}const Q1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pp(n){return n.replace(Q1,eE)}function eE(n,e,t,i){let r="";for(let a=parseInt(e);a<parseInt(t);a++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return r}function Ip(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const tE={[Jo]:"SHADOWMAP_TYPE_PCF",[hs]:"SHADOWMAP_TYPE_VSM"};function nE(n){return tE[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const iE={[Fr]:"ENVMAP_TYPE_CUBE",[Fa]:"ENVMAP_TYPE_CUBE",[Bl]:"ENVMAP_TYPE_CUBE_UV"};function rE(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":iE[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const aE={[Fa]:"ENVMAP_MODE_REFRACTION"};function sE(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":aE[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const oE={[Zm]:"ENVMAP_BLENDING_MULTIPLY",[Yx]:"ENVMAP_BLENDING_MIX",[qx]:"ENVMAP_BLENDING_ADD"};function lE(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":oE[n.combine]||"ENVMAP_BLENDING_NONE"}function cE(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function uE(n,e,t,i){const r=n.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=nE(t),c=rE(t),u=sE(t),d=lE(t),f=cE(t),h=Y1(t),m=q1(a),v=r.createProgram();let g,p,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ms).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ms).join(`
`),p.length>0&&(p+=`
`)):(g=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ms).join(`
`),p=[Ip(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?it.tonemapping_pars_fragment:"",t.toneMapping!==Si?X1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,V1("linearToOutputTexel",t.outputColorSpace),$1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ms).join(`
`)),s=Sd(s),s=Cp(s,t),s=Rp(s,t),o=Sd(o),o=Cp(o,t),o=Rp(o,t),s=Pp(s),o=Pp(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+g+s,_=x+p+o,A=wp(r,r.VERTEX_SHADER,b),w=wp(r,r.FRAGMENT_SHADER,_);r.attachShader(v,A),r.attachShader(v,w),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(P){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(v)||"",q=r.getShaderInfoLog(A)||"",Z=r.getShaderInfoLog(w)||"",O=F.trim(),X=q.trim(),U=Z.trim();let W=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,A,w);else{const ce=Tp(r,A,"vertex"),de=Tp(r,w,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+O+`
`+ce+`
`+de)}else O!==""?We("WebGLProgram: Program Info Log:",O):(X===""||U==="")&&(Q=!1);Q&&(P.diagnostics={runnable:W,programLog:O,vertexShader:{log:X,prefix:g},fragmentShader:{log:U,prefix:p}})}r.deleteShader(A),r.deleteShader(w),S=new il(r,v),C=Z1(r,v)}let S;this.getUniforms=function(){return S===void 0&&R(this),S};let C;this.getAttributes=function(){return C===void 0&&R(this),C};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(v,B1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=k1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let dE=0;class fE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new hE(e),t.set(e,i)),i}}class hE{constructor(e){this.id=dE++,this.code=e,this.usedTimes=0}}function pE(n){return n===Or||n===cl||n===ul}function mE(n,e,t,i,r,a){const s=new hf,o=new fE,l=new Set,c=[],u=new Map,d=i.logarithmicDepthBuffer;let f=i.precision;const h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return l.add(S),S===0?"uv":`uv${S}`}function v(S,C,I,P,F,q){const Z=P.fog,O=F.geometry,X=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?P.environment:null,U=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,W=e.get(S.envMap||X,U),Q=W&&W.mapping===Bl?W.image.height:null,ce=h[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&We("WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const de=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Ae=de!==void 0?de.length:0;let at=0;O.morphAttributes.position!==void 0&&(at=1),O.morphAttributes.normal!==void 0&&(at=2),O.morphAttributes.color!==void 0&&(at=3);let Et,ft,j,fe;if(ce){const Pe=_n[ce];Et=Pe.vertexShader,ft=Pe.fragmentShader}else{Et=S.vertexShader,ft=S.fragmentShader;const Pe=o.getVertexShaderStage(S),zt=o.getFragmentShaderStage(S);o.update(S,Pe,zt),j=Pe.id,fe=zt.id}const ae=n.getRenderTarget(),Fe=n.state.buffers.depth.getReversed(),Ze=F.isInstancedMesh===!0,Ve=F.isBatchedMesh===!0,mt=!!S.map,je=!!S.matcap,ee=!!W,re=!!S.aoMap,ie=!!S.lightMap,be=!!S.bumpMap&&S.wireframe===!1,ye=!!S.normalMap,Xe=!!S.displacementMap,De=!!S.emissiveMap,Ke=!!S.metalnessMap,Qe=!!S.roughnessMap,L=S.anisotropy>0,yt=S.clearcoat>0,lt=S.dispersion>0,T=S.iridescence>0,y=S.sheen>0,z=S.transmission>0,H=L&&!!S.anisotropyMap,$=yt&&!!S.clearcoatMap,le=yt&&!!S.clearcoatNormalMap,ue=yt&&!!S.clearcoatRoughnessMap,Y=T&&!!S.iridescenceMap,J=T&&!!S.iridescenceThicknessMap,ge=y&&!!S.sheenColorMap,Ne=y&&!!S.sheenRoughnessMap,Se=!!S.specularMap,ve=!!S.specularColorMap,ke=!!S.specularIntensityMap,$e=z&&!!S.transmissionMap,tt=z&&!!S.thicknessMap,D=!!S.gradientMap,he=!!S.alphaMap,K=S.alphaTest>0,xe=!!S.alphaHash,we=!!S.extensions;let te=Si;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(te=n.toneMapping);const Le={shaderID:ce,shaderType:S.type,shaderName:S.name,vertexShader:Et,fragmentShader:ft,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:fe,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:Ve,batchingColor:Ve&&F._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&F.instanceColor!==null,instancingMorph:Ze&&F.morphTexture!==null,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:mt,matcap:je,envMap:ee,envMapMode:ee&&W.mapping,envMapCubeUVHeight:Q,aoMap:re,lightMap:ie,bumpMap:be,normalMap:ye,displacementMap:Xe,emissiveMap:De,normalMapObjectSpace:ye&&S.normalMapType===jx,normalMapTangentSpace:ye&&S.normalMapType===fd,packedNormalMap:ye&&S.normalMapType===fd&&pE(S.normalMap.format),metalnessMap:Ke,roughnessMap:Qe,anisotropy:L,anisotropyMap:H,clearcoat:yt,clearcoatMap:$,clearcoatNormalMap:le,clearcoatRoughnessMap:ue,dispersion:lt,iridescence:T,iridescenceMap:Y,iridescenceThicknessMap:J,sheen:y,sheenColorMap:ge,sheenRoughnessMap:Ne,specularMap:Se,specularColorMap:ve,specularIntensityMap:ke,transmission:z,transmissionMap:$e,thicknessMap:tt,gradientMap:D,opaque:S.transparent===!1&&S.blending===Ca&&S.alphaToCoverage===!1,alphaMap:he,alphaTest:K,alphaHash:xe,combine:S.combine,mapUv:mt&&m(S.map.channel),aoMapUv:re&&m(S.aoMap.channel),lightMapUv:ie&&m(S.lightMap.channel),bumpMapUv:be&&m(S.bumpMap.channel),normalMapUv:ye&&m(S.normalMap.channel),displacementMapUv:Xe&&m(S.displacementMap.channel),emissiveMapUv:De&&m(S.emissiveMap.channel),metalnessMapUv:Ke&&m(S.metalnessMap.channel),roughnessMapUv:Qe&&m(S.roughnessMap.channel),anisotropyMapUv:H&&m(S.anisotropyMap.channel),clearcoatMapUv:$&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:le&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ue&&m(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Y&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&m(S.sheenRoughnessMap.channel),specularMapUv:Se&&m(S.specularMap.channel),specularColorMapUv:ve&&m(S.specularColorMap.channel),specularIntensityMapUv:ke&&m(S.specularIntensityMap.channel),transmissionMapUv:$e&&m(S.transmissionMap.channel),thicknessMapUv:tt&&m(S.thicknessMap.channel),alphaMapUv:he&&m(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ye||L),vertexNormals:!!O.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(mt||he),fog:!!Z,useFog:S.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||O.attributes.normal===void 0&&ye===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Fe,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:at,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:q.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:te,decodeVideoTexture:mt&&S.map.isVideoTexture===!0&&dt.getTransfer(S.map.colorSpace)===xt,decodeVideoTextureEmissive:De&&S.emissiveMap.isVideoTexture===!0&&dt.getTransfer(S.emissiveMap.colorSpace)===xt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===on,flipSided:S.side===yn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:we&&S.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&S.extensions.multiDraw===!0||Ve)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Le.vertexUv1s=l.has(1),Le.vertexUv2s=l.has(2),Le.vertexUv3s=l.has(3),l.clear(),Le}function g(S){const C=[];if(S.shaderID?C.push(S.shaderID):(C.push(S.customVertexShaderID),C.push(S.customFragmentShaderID)),S.defines!==void 0)for(const I in S.defines)C.push(I),C.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(p(C,S),x(C,S),C.push(n.outputColorSpace)),C.push(S.customProgramCacheKey),C.join()}function p(S,C){S.push(C.precision),S.push(C.outputColorSpace),S.push(C.envMapMode),S.push(C.envMapCubeUVHeight),S.push(C.mapUv),S.push(C.alphaMapUv),S.push(C.lightMapUv),S.push(C.aoMapUv),S.push(C.bumpMapUv),S.push(C.normalMapUv),S.push(C.displacementMapUv),S.push(C.emissiveMapUv),S.push(C.metalnessMapUv),S.push(C.roughnessMapUv),S.push(C.anisotropyMapUv),S.push(C.clearcoatMapUv),S.push(C.clearcoatNormalMapUv),S.push(C.clearcoatRoughnessMapUv),S.push(C.iridescenceMapUv),S.push(C.iridescenceThicknessMapUv),S.push(C.sheenColorMapUv),S.push(C.sheenRoughnessMapUv),S.push(C.specularMapUv),S.push(C.specularColorMapUv),S.push(C.specularIntensityMapUv),S.push(C.transmissionMapUv),S.push(C.thicknessMapUv),S.push(C.combine),S.push(C.fogExp2),S.push(C.sizeAttenuation),S.push(C.morphTargetsCount),S.push(C.morphAttributeCount),S.push(C.numDirLights),S.push(C.numPointLights),S.push(C.numSpotLights),S.push(C.numSpotLightMaps),S.push(C.numHemiLights),S.push(C.numRectAreaLights),S.push(C.numDirLightShadows),S.push(C.numPointLightShadows),S.push(C.numSpotLightShadows),S.push(C.numSpotLightShadowsWithMaps),S.push(C.numLightProbes),S.push(C.shadowMapType),S.push(C.toneMapping),S.push(C.numClippingPlanes),S.push(C.numClipIntersection),S.push(C.depthPacking)}function x(S,C){s.disableAll(),C.instancing&&s.enable(0),C.instancingColor&&s.enable(1),C.instancingMorph&&s.enable(2),C.matcap&&s.enable(3),C.envMap&&s.enable(4),C.normalMapObjectSpace&&s.enable(5),C.normalMapTangentSpace&&s.enable(6),C.clearcoat&&s.enable(7),C.iridescence&&s.enable(8),C.alphaTest&&s.enable(9),C.vertexColors&&s.enable(10),C.vertexAlphas&&s.enable(11),C.vertexUv1s&&s.enable(12),C.vertexUv2s&&s.enable(13),C.vertexUv3s&&s.enable(14),C.vertexTangents&&s.enable(15),C.anisotropy&&s.enable(16),C.alphaHash&&s.enable(17),C.batching&&s.enable(18),C.dispersion&&s.enable(19),C.batchingColor&&s.enable(20),C.gradientMap&&s.enable(21),C.packedNormalMap&&s.enable(22),C.vertexNormals&&s.enable(23),S.push(s.mask),s.disableAll(),C.fog&&s.enable(0),C.useFog&&s.enable(1),C.flatShading&&s.enable(2),C.logarithmicDepthBuffer&&s.enable(3),C.reversedDepthBuffer&&s.enable(4),C.skinning&&s.enable(5),C.morphTargets&&s.enable(6),C.morphNormals&&s.enable(7),C.morphColors&&s.enable(8),C.premultipliedAlpha&&s.enable(9),C.shadowMapEnabled&&s.enable(10),C.doubleSided&&s.enable(11),C.flipSided&&s.enable(12),C.useDepthPacking&&s.enable(13),C.dithering&&s.enable(14),C.transmission&&s.enable(15),C.sheen&&s.enable(16),C.opaque&&s.enable(17),C.pointsUvs&&s.enable(18),C.decodeVideoTexture&&s.enable(19),C.decodeVideoTextureEmissive&&s.enable(20),C.alphaToCoverage&&s.enable(21),C.numLightProbeGrids>0&&s.enable(22),C.hasPositionAttribute&&s.enable(23),S.push(s.mask)}function b(S){const C=h[S.type];let I;if(C){const P=_n[C];I=xf.clone(P.uniforms)}else I=S.uniforms;return I}function _(S,C){let I=u.get(C);return I!==void 0?++I.usedTimes:(I=new uE(n,C,S,r),c.push(I),u.set(C,I)),I}function A(S){if(--S.usedTimes===0){const C=c.indexOf(S);c[C]=c[c.length-1],c.pop(),u.delete(S.cacheKey),S.destroy()}}function w(S){o.remove(S)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:b,acquireProgram:_,releaseProgram:A,releaseShaderCache:w,programs:c,dispose:R}}function gE(){let n=new WeakMap;function e(s){return n.has(s)}function t(s){let o=n.get(s);return o===void 0&&(o={},n.set(s,o)),o}function i(s){n.delete(s)}function r(s,o,l){n.get(s)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:a}}function vE(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Lp(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dp(){const n=[];let e=0;const t=[],i=[],r=[];function a(){e=0,t.length=0,i.length=0,r.length=0}function s(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function o(f,h,m,v,g,p){let x=n[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:m,materialVariant:s(f),groupOrder:v,renderOrder:f.renderOrder,z:g,group:p},n[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=m,x.materialVariant=s(f),x.groupOrder=v,x.renderOrder=f.renderOrder,x.z=g,x.group=p),e++,x}function l(f,h,m,v,g,p){const x=o(f,h,m,v,g,p);m.transmission>0?i.push(x):m.transparent===!0?r.push(x):t.push(x)}function c(f,h,m,v,g,p){const x=o(f,h,m,v,g,p);m.transmission>0?i.unshift(x):m.transparent===!0?r.unshift(x):t.unshift(x)}function u(f,h,m){t.length>1&&t.sort(f||vE),i.length>1&&i.sort(h||Lp),r.length>1&&r.sort(h||Lp),m&&(t.reverse(),i.reverse(),r.reverse())}function d(){for(let f=e,h=n.length;f<h;f++){const m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:a,push:l,unshift:c,finish:d,sort:u}}function xE(){let n=new WeakMap;function e(i,r){const a=n.get(i);let s;return a===void 0?(s=new Dp,n.set(i,[s])):r>=a.length?(s=new Dp,a.push(s)):s=a[r],s}function t(){n=new WeakMap}return{get:e,dispose:t}}function _E(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new E,color:new rt};break;case"SpotLight":t={position:new E,direction:new E,color:new rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new E,color:new rt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new E,skyColor:new rt,groundColor:new rt};break;case"RectAreaLight":t={color:new rt,position:new E,halfWidth:new E,halfHeight:new E};break}return n[e.id]=t,t}}}function yE(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let SE=0;function bE(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ME(n){const e=new _E,t=yE(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new E);const r=new E,a=new vt,s=new vt;function o(c){let u=0,d=0,f=0;for(let C=0;C<9;C++)i.probe[C].set(0,0,0);let h=0,m=0,v=0,g=0,p=0,x=0,b=0,_=0,A=0,w=0,R=0;c.sort(bE);for(let C=0,I=c.length;C<I;C++){const P=c[C],F=P.color,q=P.intensity,Z=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Or?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*q,d+=F.g*q,f+=F.b*q;else if(P.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(P.sh.coefficients[X],q);R++}else if(P.isDirectionalLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const U=P.shadow,W=t.get(P);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,i.directionalShadow[h]=W,i.directionalShadowMap[h]=O,i.directionalShadowMatrix[h]=P.shadow.matrix,x++}i.directional[h]=X,h++}else if(P.isSpotLight){const X=e.get(P);X.position.setFromMatrixPosition(P.matrixWorld),X.color.copy(F).multiplyScalar(q),X.distance=Z,X.coneCos=Math.cos(P.angle),X.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),X.decay=P.decay,i.spot[v]=X;const U=P.shadow;if(P.map&&(i.spotLightMap[A]=P.map,A++,U.updateMatrices(P),P.castShadow&&w++),i.spotLightMatrix[v]=U.matrix,P.castShadow){const W=t.get(P);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=O,_++}v++}else if(P.isRectAreaLight){const X=e.get(P);X.color.copy(F).multiplyScalar(q),X.halfWidth.set(P.width*.5,0,0),X.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=X,g++}else if(P.isPointLight){const X=e.get(P);if(X.color.copy(P.color).multiplyScalar(P.intensity),X.distance=P.distance,X.decay=P.decay,P.castShadow){const U=P.shadow,W=t.get(P);W.shadowIntensity=U.intensity,W.shadowBias=U.bias,W.shadowNormalBias=U.normalBias,W.shadowRadius=U.radius,W.shadowMapSize=U.mapSize,W.shadowCameraNear=U.camera.near,W.shadowCameraFar=U.camera.far,i.pointShadow[m]=W,i.pointShadowMap[m]=O,i.pointShadowMatrix[m]=P.shadow.matrix,b++}i.point[m]=X,m++}else if(P.isHemisphereLight){const X=e.get(P);X.skyColor.copy(P.color).multiplyScalar(q),X.groundColor.copy(P.groundColor).multiplyScalar(q),i.hemi[p]=X,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;const S=i.hash;(S.directionalLength!==h||S.pointLength!==m||S.spotLength!==v||S.rectAreaLength!==g||S.hemiLength!==p||S.numDirectionalShadows!==x||S.numPointShadows!==b||S.numSpotShadows!==_||S.numSpotMaps!==A||S.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=_+A-w,i.spotLightMap.length=A,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,S.directionalLength=h,S.pointLength=m,S.spotLength=v,S.rectAreaLength=g,S.hemiLength=p,S.numDirectionalShadows=x,S.numPointShadows=b,S.numSpotShadows=_,S.numSpotMaps=A,S.numLightProbes=R,i.version=SE++)}function l(c,u){let d=0,f=0,h=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const b=c[p];if(b.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(b.isSpotLight){const _=i.spot[h];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),h++}else if(b.isRectAreaLight){const _=i.rectArea[m];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),s.identity(),a.copy(b.matrixWorld),a.premultiply(g),s.extractRotation(a),_.halfWidth.set(b.width*.5,0,0),_.halfHeight.set(0,b.height*.5,0),_.halfWidth.applyMatrix4(s),_.halfHeight.applyMatrix4(s),m++}else if(b.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(b.matrixWorld),_.position.applyMatrix4(g),f++}else if(b.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(b.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Np(n){const e=new ME(n),t=[],i=[],r=[];function a(f){d.camera=f,t.length=0,i.length=0,r.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function l(f){r.push(f)}function c(){e.setup(t)}function u(f){e.setupView(t,f)}const d={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:c,setupLightsView:u,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function EE(n){let e=new WeakMap;function t(r,a=0){const s=e.get(r);let o;return s===void 0?(o=new Np(n),e.set(r,[o])):a>=s.length?(o=new Np(n),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const wE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,AE=`uniform sampler2D shadow_pass;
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
}`,TE=[new E(1,0,0),new E(-1,0,0),new E(0,1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1)],CE=[new E(0,-1,0),new E(0,-1,0),new E(0,0,1),new E(0,0,-1),new E(0,-1,0),new E(0,-1,0)],Up=new vt,fs=new E,jc=new E;function RE(n,e,t){let i=new pf;const r=new ne,a=new ne,s=new Mt,o=new Ny,l=new Uy,c={},u=t.maxTextureSize,d={[Ei]:yn,[yn]:Ei,[on]:on},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:wE,fragmentShader:AE}),h=f.clone();h.defines.HORIZONTAL_PASS=1;const m=new ct;m.setAttribute("position",new ei(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Pt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let p=this.type;this.render=function(w,R,S){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Cx&&(We("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Jo);const C=n.getRenderTarget(),I=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),F=n.state;F.setBlending(Oi),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const q=p!==this.type;q&&R.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(O=>O.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,O=w.length;Z<O;Z++){const X=w[Z],U=X.shadow;if(U===void 0){We("WebGLShadowMap:",X,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);const W=U.getFrameExtents();r.multiply(W),a.copy(U.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(a.x=Math.floor(u/W.x),r.x=a.x*W.x,U.mapSize.x=a.x),r.y>u&&(a.y=Math.floor(u/W.y),r.y=a.y*W.y,U.mapSize.y=a.y));const Q=n.state.buffers.depth.getReversed();if(U.camera._reversedDepth=Q,U.map===null||q===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===hs){if(X.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Mi(r.x,r.y,{format:Or,type:Hi,minFilter:ln,magFilter:ln,generateMipmaps:!1}),U.map.texture.name=X.name+".shadowMap",U.map.depthTexture=new Oa(r.x,r.y,xi),U.map.depthTexture.name=X.name+".shadowMapDepth",U.map.depthTexture.format=Gi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt}else X.isPointLight?(U.map=new Lg(r.x),U.map.depthTexture=new q_(r.x,wi)):(U.map=new Mi(r.x,r.y),U.map.depthTexture=new Oa(r.x,r.y,wi)),U.map.depthTexture.name=X.name+".shadowMap",U.map.depthTexture.format=Gi,this.type===Jo?(U.map.depthTexture.compareFunction=Q?uf:cf,U.map.depthTexture.minFilter=ln,U.map.depthTexture.magFilter=ln):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Jt,U.map.depthTexture.magFilter=Jt);U.camera.updateProjectionMatrix()}const ce=U.map.isWebGLCubeRenderTarget?6:1;for(let de=0;de<ce;de++){if(U.map.isWebGLCubeRenderTarget)n.setRenderTarget(U.map,de),n.clear();else{de===0&&(n.setRenderTarget(U.map),n.clear());const Ae=U.getViewport(de);s.set(a.x*Ae.x,a.y*Ae.y,a.x*Ae.z,a.y*Ae.w),F.viewport(s)}if(X.isPointLight){const Ae=U.camera,at=U.matrix,Et=X.distance||Ae.far;Et!==Ae.far&&(Ae.far=Et,Ae.updateProjectionMatrix()),fs.setFromMatrixPosition(X.matrixWorld),Ae.position.copy(fs),jc.copy(Ae.position),jc.add(TE[de]),Ae.up.copy(CE[de]),Ae.lookAt(jc),Ae.updateMatrixWorld(),at.makeTranslation(-fs.x,-fs.y,-fs.z),Up.multiplyMatrices(Ae.projectionMatrix,Ae.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Up,Ae.coordinateSystem,Ae.reversedDepth)}else U.updateMatrices(X);i=U.getFrustum(),_(R,S,U.camera,X,this.type)}U.isPointLightShadow!==!0&&this.type===hs&&x(U,S),U.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(C,I,P)};function x(w,R){const S=e.update(v);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(r.x,r.y,{format:Or,type:Hi})),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,S,f,v,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,S,h,v,null)}function b(w,R,S,C){let I=null;const P=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)I=P;else if(I=S.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const F=I.uuid,q=R.uuid;let Z=c[F];Z===void 0&&(Z={},c[F]=Z);let O=Z[q];O===void 0&&(O=I.clone(),Z[q]=O,R.addEventListener("dispose",A)),I=O}if(I.visible=R.visible,I.wireframe=R.wireframe,C===hs?I.side=R.shadowSide!==null?R.shadowSide:R.side:I.side=R.shadowSide!==null?R.shadowSide:d[R.side],I.alphaMap=R.alphaMap,I.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,I.map=R.map,I.clipShadows=R.clipShadows,I.clippingPlanes=R.clippingPlanes,I.clipIntersection=R.clipIntersection,I.displacementMap=R.displacementMap,I.displacementScale=R.displacementScale,I.displacementBias=R.displacementBias,I.wireframeLinewidth=R.wireframeLinewidth,I.linewidth=R.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const F=n.properties.get(I);F.light=S}return I}function _(w,R,S,C,I){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&I===hs)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);const q=e.update(w),Z=w.material;if(Array.isArray(Z)){const O=q.groups;for(let X=0,U=O.length;X<U;X++){const W=O[X],Q=Z[W.materialIndex];if(Q&&Q.visible){const ce=b(w,Q,C,I);w.onBeforeShadow(n,w,R,S,q,ce,W),n.renderBufferDirect(S,null,q,ce,w,W),w.onAfterShadow(n,w,R,S,q,ce,W)}}}else if(Z.visible){const O=b(w,Z,C,I);w.onBeforeShadow(n,w,R,S,q,O,null),n.renderBufferDirect(S,null,q,O,w,null),w.onAfterShadow(n,w,R,S,q,O,null)}}const F=w.children;for(let q=0,Z=F.length;q<Z;q++)_(F[q],R,S,C,I)}function A(w){w.target.removeEventListener("dispose",A);for(const S in c){const C=c[S],I=w.target.uuid;I in C&&(C[I].dispose(),delete C[I])}}}function PE(n,e){function t(){let D=!1;const he=new Mt;let K=null;const xe=new Mt(0,0,0,0);return{setMask:function(we){K!==we&&!D&&(n.colorMask(we,we,we,we),K=we)},setLocked:function(we){D=we},setClear:function(we,te,Le,Pe,zt){zt===!0&&(we*=Pe,te*=Pe,Le*=Pe),he.set(we,te,Le,Pe),xe.equals(he)===!1&&(n.clearColor(we,te,Le,Pe),xe.copy(he))},reset:function(){D=!1,K=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,he=!1,K=null,xe=null,we=null;return{setReversed:function(te){if(he!==te){const Le=e.get("EXT_clip_control");te?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),he=te;const Pe=we;we=null,this.setClear(Pe)}},getReversed:function(){return he},setTest:function(te){te?ae(n.DEPTH_TEST):Fe(n.DEPTH_TEST)},setMask:function(te){K!==te&&!D&&(n.depthMask(te),K=te)},setFunc:function(te){if(he&&(te=o_[te]),xe!==te){switch(te){case Tu:n.depthFunc(n.NEVER);break;case Cu:n.depthFunc(n.ALWAYS);break;case Ru:n.depthFunc(n.LESS);break;case za:n.depthFunc(n.LEQUAL);break;case Pu:n.depthFunc(n.EQUAL);break;case Iu:n.depthFunc(n.GEQUAL);break;case Lu:n.depthFunc(n.GREATER);break;case Du:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=te}},setLocked:function(te){D=te},setClear:function(te){we!==te&&(we=te,he&&(te=1-te),n.clearDepth(te))},reset:function(){D=!1,K=null,xe=null,we=null,he=!1}}}function r(){let D=!1,he=null,K=null,xe=null,we=null,te=null,Le=null,Pe=null,zt=null;return{setTest:function(Tt){D||(Tt?ae(n.STENCIL_TEST):Fe(n.STENCIL_TEST))},setMask:function(Tt){he!==Tt&&!D&&(n.stencilMask(Tt),he=Tt)},setFunc:function(Tt,ci,ui){(K!==Tt||xe!==ci||we!==ui)&&(n.stencilFunc(Tt,ci,ui),K=Tt,xe=ci,we=ui)},setOp:function(Tt,ci,ui){(te!==Tt||Le!==ci||Pe!==ui)&&(n.stencilOp(Tt,ci,ui),te=Tt,Le=ci,Pe=ui)},setLocked:function(Tt){D=Tt},setClear:function(Tt){zt!==Tt&&(n.clearStencil(Tt),zt=Tt)},reset:function(){D=!1,he=null,K=null,xe=null,we=null,te=null,Le=null,Pe=null,zt=null}}}const a=new t,s=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},f={},h=new WeakMap,m=[],v=null,g=!1,p=null,x=null,b=null,_=null,A=null,w=null,R=null,S=new rt(0,0,0),C=0,I=!1,P=null,F=null,q=null,Z=null,O=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,W=0;const Q=n.getParameter(n.VERSION);Q.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(Q)[1]),U=W>=1):Q.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),U=W>=2);let ce=null,de={};const Ae=n.getParameter(n.SCISSOR_BOX),at=n.getParameter(n.VIEWPORT),Et=new Mt().fromArray(Ae),ft=new Mt().fromArray(at);function j(D,he,K,xe){const we=new Uint8Array(4),te=n.createTexture();n.bindTexture(D,te),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<K;Le++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,we):n.texImage2D(he+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,we);return te}const fe={};fe[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),fe[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),fe[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),s.setFunc(za),be(!1),ye(Mh),ae(n.CULL_FACE),re(Oi);function ae(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function Fe(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function Ze(D,he){return f[D]!==he?(n.bindFramebuffer(D,he),f[D]=he,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=he),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=he),!0):!1}function Ve(D,he){let K=m,xe=!1;if(D){K=h.get(he),K===void 0&&(K=[],h.set(he,K));const we=D.textures;if(K.length!==we.length||K[0]!==n.COLOR_ATTACHMENT0){for(let te=0,Le=we.length;te<Le;te++)K[te]=n.COLOR_ATTACHMENT0+te;K.length=we.length,xe=!0}}else K[0]!==n.BACK&&(K[0]=n.BACK,xe=!0);xe&&n.drawBuffers(K)}function mt(D){return v!==D?(n.useProgram(D),v=D,!0):!1}const je={[Ar]:n.FUNC_ADD,[Px]:n.FUNC_SUBTRACT,[Ix]:n.FUNC_REVERSE_SUBTRACT};je[Lx]=n.MIN,je[Dx]=n.MAX;const ee={[Nx]:n.ZERO,[Ux]:n.ONE,[zx]:n.SRC_COLOR,[wu]:n.SRC_ALPHA,[Gx]:n.SRC_ALPHA_SATURATE,[kx]:n.DST_COLOR,[Ox]:n.DST_ALPHA,[Fx]:n.ONE_MINUS_SRC_COLOR,[Au]:n.ONE_MINUS_SRC_ALPHA,[Hx]:n.ONE_MINUS_DST_COLOR,[Bx]:n.ONE_MINUS_DST_ALPHA,[Vx]:n.CONSTANT_COLOR,[Wx]:n.ONE_MINUS_CONSTANT_COLOR,[Xx]:n.CONSTANT_ALPHA,[$x]:n.ONE_MINUS_CONSTANT_ALPHA};function re(D,he,K,xe,we,te,Le,Pe,zt,Tt){if(D===Oi){g===!0&&(Fe(n.BLEND),g=!1);return}if(g===!1&&(ae(n.BLEND),g=!0),D!==Rx){if(D!==p||Tt!==I){if((x!==Ar||A!==Ar)&&(n.blendEquation(n.FUNC_ADD),x=Ar,A=Ar),Tt)switch(D){case Ca:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFunc(n.ONE,n.ONE);break;case wh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ah:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",D);break}else switch(D){case Ca:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",D);break}b=null,_=null,w=null,R=null,S.set(0,0,0),C=0,p=D,I=Tt}return}we=we||he,te=te||K,Le=Le||xe,(he!==x||we!==A)&&(n.blendEquationSeparate(je[he],je[we]),x=he,A=we),(K!==b||xe!==_||te!==w||Le!==R)&&(n.blendFuncSeparate(ee[K],ee[xe],ee[te],ee[Le]),b=K,_=xe,w=te,R=Le),(Pe.equals(S)===!1||zt!==C)&&(n.blendColor(Pe.r,Pe.g,Pe.b,zt),S.copy(Pe),C=zt),p=D,I=!1}function ie(D,he){D.side===on?Fe(n.CULL_FACE):ae(n.CULL_FACE);let K=D.side===yn;he&&(K=!K),be(K),D.blending===Ca&&D.transparent===!1?re(Oi):re(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),s.setFunc(D.depthFunc),s.setTest(D.depthTest),s.setMask(D.depthWrite),a.setMask(D.colorWrite);const xe=D.stencilWrite;o.setTest(xe),xe&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),De(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Fe(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(D){P!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),P=D)}function ye(D){D!==Ax?(ae(n.CULL_FACE),D!==F&&(D===Mh?n.cullFace(n.BACK):D===Tx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Fe(n.CULL_FACE),F=D}function Xe(D){D!==q&&(U&&n.lineWidth(D),q=D)}function De(D,he,K){D?(ae(n.POLYGON_OFFSET_FILL),(Z!==he||O!==K)&&(Z=he,O=K,s.getReversed()&&(he=-he),n.polygonOffset(he,K))):Fe(n.POLYGON_OFFSET_FILL)}function Ke(D){D?ae(n.SCISSOR_TEST):Fe(n.SCISSOR_TEST)}function Qe(D){D===void 0&&(D=n.TEXTURE0+X-1),ce!==D&&(n.activeTexture(D),ce=D)}function L(D,he,K){K===void 0&&(ce===null?K=n.TEXTURE0+X-1:K=ce);let xe=de[K];xe===void 0&&(xe={type:void 0,texture:void 0},de[K]=xe),(xe.type!==D||xe.texture!==he)&&(ce!==K&&(n.activeTexture(K),ce=K),n.bindTexture(D,he||fe[D]),xe.type=D,xe.texture=he)}function yt(){const D=de[ce];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function lt(){try{n.compressedTexImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function T(){try{n.compressedTexImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function y(){try{n.texSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function z(){try{n.texSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function $(){try{n.compressedTexSubImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function le(){try{n.texStorage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function ue(){try{n.texStorage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function Y(){try{n.texImage2D(...arguments)}catch(D){ut("WebGLState:",D)}}function J(){try{n.texImage3D(...arguments)}catch(D){ut("WebGLState:",D)}}function ge(D){return d[D]!==void 0?d[D]:n.getParameter(D)}function Ne(D,he){d[D]!==he&&(n.pixelStorei(D,he),d[D]=he)}function Se(D){Et.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),Et.copy(D))}function ve(D){ft.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),ft.copy(D))}function ke(D,he){let K=c.get(he);K===void 0&&(K=new WeakMap,c.set(he,K));let xe=K.get(D);xe===void 0&&(xe=n.getUniformBlockIndex(he,D.name),K.set(D,xe))}function $e(D,he){const xe=c.get(he).get(D);l.get(he)!==xe&&(n.uniformBlockBinding(he,xe,D.__bindingPointIndex),l.set(he,xe))}function tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),s.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},ce=null,de={},f={},h=new WeakMap,m=[],v=null,g=!1,p=null,x=null,b=null,_=null,A=null,w=null,R=null,S=new rt(0,0,0),C=0,I=!1,P=null,F=null,q=null,Z=null,O=null,Et.set(0,0,n.canvas.width,n.canvas.height),ft.set(0,0,n.canvas.width,n.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:ae,disable:Fe,bindFramebuffer:Ze,drawBuffers:Ve,useProgram:mt,setBlending:re,setMaterial:ie,setFlipSided:be,setCullFace:ye,setLineWidth:Xe,setPolygonOffset:De,setScissorTest:Ke,activeTexture:Qe,bindTexture:L,unbindTexture:yt,compressedTexImage2D:lt,compressedTexImage3D:T,texImage2D:Y,texImage3D:J,pixelStorei:Ne,getParameter:ge,updateUBOMapping:ke,uniformBlockBinding:$e,texStorage2D:le,texStorage3D:ue,texSubImage2D:y,texSubImage3D:z,compressedTexSubImage2D:H,compressedTexSubImage3D:$,scissor:Se,viewport:ve,reset:tt}}function IE(n,e,t,i,r,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,u=new WeakMap,d=new Set;let f;const h=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(T,y){return m?new OffscreenCanvas(T,y):hl("canvas")}function g(T,y,z){let H=1;const $=lt(T);if(($.width>z||$.height>z)&&(H=z/Math.max($.width,$.height)),H<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const le=Math.floor(H*$.width),ue=Math.floor(H*$.height);f===void 0&&(f=v(le,ue));const Y=y?v(le,ue):f;return Y.width=le,Y.height=ue,Y.getContext("2d").drawImage(T,0,0,le,ue),We("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+le+"x"+ue+")."),Y}else return"data"in T&&We("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),T;return T}function p(T){return T.generateMipmaps}function x(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(T,y,z,H,$,le=!1){if(T!==null){if(n[T]!==void 0)return n[T];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ue;H&&(ue=e.get("EXT_texture_norm16"),ue||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=y;if(y===n.RED&&(z===n.FLOAT&&(Y=n.R32F),z===n.HALF_FLOAT&&(Y=n.R16F),z===n.UNSIGNED_BYTE&&(Y=n.R8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.R16_EXT),z===n.SHORT&&ue&&(Y=ue.R16_SNORM_EXT)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.R8UI),z===n.UNSIGNED_SHORT&&(Y=n.R16UI),z===n.UNSIGNED_INT&&(Y=n.R32UI),z===n.BYTE&&(Y=n.R8I),z===n.SHORT&&(Y=n.R16I),z===n.INT&&(Y=n.R32I)),y===n.RG&&(z===n.FLOAT&&(Y=n.RG32F),z===n.HALF_FLOAT&&(Y=n.RG16F),z===n.UNSIGNED_BYTE&&(Y=n.RG8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RG16_EXT),z===n.SHORT&&ue&&(Y=ue.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RG8UI),z===n.UNSIGNED_SHORT&&(Y=n.RG16UI),z===n.UNSIGNED_INT&&(Y=n.RG32UI),z===n.BYTE&&(Y=n.RG8I),z===n.SHORT&&(Y=n.RG16I),z===n.INT&&(Y=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),z===n.UNSIGNED_INT&&(Y=n.RGB32UI),z===n.BYTE&&(Y=n.RGB8I),z===n.SHORT&&(Y=n.RGB16I),z===n.INT&&(Y=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),z===n.UNSIGNED_INT&&(Y=n.RGBA32UI),z===n.BYTE&&(Y=n.RGBA8I),z===n.SHORT&&(Y=n.RGBA16I),z===n.INT&&(Y=n.RGBA32I)),y===n.RGB&&(z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGB16_EXT),z===n.SHORT&&ue&&(Y=ue.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),y===n.RGBA){const J=le?fl:dt.getTransfer($);z===n.FLOAT&&(Y=n.RGBA32F),z===n.HALF_FLOAT&&(Y=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Y=J===xt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ue&&(Y=ue.RGBA16_EXT),z===n.SHORT&&ue&&(Y=ue.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function A(T,y){let z;return T?y===null||y===wi||y===Ts?z=n.DEPTH24_STENCIL8:y===xi?z=n.DEPTH32F_STENCIL8:y===As&&(z=n.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===wi||y===Ts?z=n.DEPTH_COMPONENT24:y===xi?z=n.DEPTH_COMPONENT32F:y===As&&(z=n.DEPTH_COMPONENT16),z}function w(T,y){return p(T)===!0||T.isFramebufferTexture&&T.minFilter!==Jt&&T.minFilter!==ln?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function R(T){const y=T.target;y.removeEventListener("dispose",R),C(y),y.isVideoTexture&&u.delete(y),y.isHTMLTexture&&d.delete(y)}function S(T){const y=T.target;y.removeEventListener("dispose",S),P(y)}function C(T){const y=i.get(T);if(y.__webglInit===void 0)return;const z=T.source,H=h.get(z);if(H){const $=H[y.__cacheKey];$.usedTimes--,$.usedTimes===0&&I(T),Object.keys(H).length===0&&h.delete(z)}i.remove(T)}function I(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const z=T.source,H=h.get(z);delete H[y.__cacheKey],s.memory.textures--}function P(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(y.__webglFramebuffer[H]))for(let $=0;$<y.__webglFramebuffer[H].length;$++)n.deleteFramebuffer(y.__webglFramebuffer[H][$]);else n.deleteFramebuffer(y.__webglFramebuffer[H]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[H])}else{if(Array.isArray(y.__webglFramebuffer))for(let H=0;H<y.__webglFramebuffer.length;H++)n.deleteFramebuffer(y.__webglFramebuffer[H]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let H=0;H<y.__webglColorRenderbuffer.length;H++)y.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[H]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=T.textures;for(let H=0,$=z.length;H<$;H++){const le=i.get(z[H]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(z[H])}i.remove(T)}let F=0;function q(){F=0}function Z(){return F}function O(T){F=T}function X(){const T=F;return T>=r.maxTextures&&We("WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),F+=1,T}function U(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function W(T,y){const z=i.get(T);if(T.isVideoTexture&&L(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&z.__version!==T.version){const H=T.image;if(H===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(z,T,y);return}}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function Q(T,y){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Fe(z,T,y);return}else T.isExternalTexture&&(z.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function ce(T,y){const z=i.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){Fe(z,T,y);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function de(T,y){const z=i.get(T);if(T.isCubeDepthTexture!==!0&&T.version>0&&z.__version!==T.version){Ze(z,T,y);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const Ae={[Nu]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[Uu]:n.MIRRORED_REPEAT},at={[Jt]:n.NEAREST,[Zx]:n.NEAREST_MIPMAP_NEAREST,[lo]:n.NEAREST_MIPMAP_LINEAR,[ln]:n.LINEAR,[gc]:n.LINEAR_MIPMAP_NEAREST,[Cr]:n.LINEAR_MIPMAP_LINEAR},Et={[Jx]:n.NEVER,[i_]:n.ALWAYS,[Qx]:n.LESS,[cf]:n.LEQUAL,[e_]:n.EQUAL,[uf]:n.GEQUAL,[t_]:n.GREATER,[n_]:n.NOTEQUAL};function ft(T,y){if(y.type===xi&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===ln||y.magFilter===gc||y.magFilter===lo||y.magFilter===Cr||y.minFilter===ln||y.minFilter===gc||y.minFilter===lo||y.minFilter===Cr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,Ae[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,Ae[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,Ae[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,at[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,at[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Et[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Jt||y.minFilter!==lo&&y.minFilter!==Cr||y.type===xi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function j(T,y){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",R));const H=y.source;let $=h.get(H);$===void 0&&($={},h.set(H,$));const le=U(y);if(le!==T.__cacheKey){$[le]===void 0&&($[le]={texture:n.createTexture(),usedTimes:0},s.memory.textures++,z=!0),$[le].usedTimes++;const ue=$[T.__cacheKey];ue!==void 0&&($[T.__cacheKey].usedTimes--,ue.usedTimes===0&&I(y)),T.__cacheKey=le,T.__webglTexture=$[le].texture}return z}function fe(T,y,z){return Math.floor(Math.floor(T/z)/y)}function ae(T,y,z,H){const le=T.updateRanges;if(le.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,z,H,y.data);else{le.sort((Ne,Se)=>Ne.start-Se.start);let ue=0;for(let Ne=1;Ne<le.length;Ne++){const Se=le[ue],ve=le[Ne],ke=Se.start+Se.count,$e=fe(ve.start,y.width,4),tt=fe(Se.start,y.width,4);ve.start<=ke+1&&$e===tt&&fe(ve.start+ve.count-1,y.width,4)===$e?Se.count=Math.max(Se.count,ve.start+ve.count-Se.start):(++ue,le[ue]=ve)}le.length=ue+1;const Y=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ge=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let Ne=0,Se=le.length;Ne<Se;Ne++){const ve=le[Ne],ke=Math.floor(ve.start/4),$e=Math.ceil(ve.count/4),tt=ke%y.width,D=Math.floor(ke/y.width),he=$e,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,tt),t.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,tt,D,he,K,z,H,y.data)}T.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Y),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ge)}}function Fe(T,y,z){let H=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(H=n.TEXTURE_3D);const $=j(T,y),le=y.source;t.bindTexture(H,T.__webglTexture,n.TEXTURE0+z);const ue=i.get(le);if(le.version!==ue.__version||$===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){const K=dt.getPrimaries(dt.workingColorSpace),xe=y.colorSpace===ar?null:dt.getPrimaries(y.colorSpace),we=y.colorSpace===ar||K===xe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let J=g(y.image,!1,r.maxTextureSize);J=yt(y,J);const ge=a.convert(y.format,y.colorSpace),Ne=a.convert(y.type);let Se=_(y.internalFormat,ge,Ne,y.normalized,y.colorSpace,y.isVideoTexture);ft(H,y);let ve;const ke=y.mipmaps,$e=y.isVideoTexture!==!0,tt=ue.__version===void 0||$===!0,D=le.dataReady,he=w(y,J);if(y.isDepthTexture)Se=A(y.format===Rr,y.type),tt&&($e?t.texStorage2D(n.TEXTURE_2D,1,Se,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Se,J.width,J.height,0,ge,Ne,null));else if(y.isDataTexture)if(ke.length>0){$e&&tt&&t.texStorage2D(n.TEXTURE_2D,he,Se,ke[0].width,ke[0].height);for(let K=0,xe=ke.length;K<xe;K++)ve=ke[K],$e?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,ge,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,K,Se,ve.width,ve.height,0,ge,Ne,ve.data);y.generateMipmaps=!1}else $e?(tt&&t.texStorage2D(n.TEXTURE_2D,he,Se,J.width,J.height),D&&ae(y,J,ge,Ne)):t.texImage2D(n.TEXTURE_2D,0,Se,J.width,J.height,0,ge,Ne,J.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){$e&&tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Se,ke[0].width,ke[0].height,J.depth);for(let K=0,xe=ke.length;K<xe;K++)if(ve=ke[K],y.format!==Kn)if(ge!==null)if($e){if(D)if(y.layerUpdates.size>0){const we=fp(ve.width,ve.height,y.format,y.type);for(const te of y.layerUpdates){const Le=ve.data.subarray(te*we/ve.data.BYTES_PER_ELEMENT,(te+1)*we/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,te,ve.width,ve.height,1,ge,Le)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,J.depth,ge,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,Se,ve.width,ve.height,J.depth,0,ve.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $e?D&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,ve.width,ve.height,J.depth,ge,Ne,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,Se,ve.width,ve.height,J.depth,0,ge,Ne,ve.data)}else{$e&&tt&&t.texStorage2D(n.TEXTURE_2D,he,Se,ke[0].width,ke[0].height);for(let K=0,xe=ke.length;K<xe;K++)ve=ke[K],y.format!==Kn?ge!==null?$e?D&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,ge,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,K,Se,ve.width,ve.height,0,ve.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$e?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ve.width,ve.height,ge,Ne,ve.data):t.texImage2D(n.TEXTURE_2D,K,Se,ve.width,ve.height,0,ge,Ne,ve.data)}else if(y.isDataArrayTexture)if($e){if(tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,he,Se,J.width,J.height,J.depth),D)if(y.layerUpdates.size>0){const K=fp(J.width,J.height,y.format,y.type);for(const xe of y.layerUpdates){const we=J.data.subarray(xe*K/J.data.BYTES_PER_ELEMENT,(xe+1)*K/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,J.width,J.height,1,ge,Ne,we)}y.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ge,Ne,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,J.width,J.height,J.depth,0,ge,Ne,J.data);else if(y.isData3DTexture)$e?(tt&&t.texStorage3D(n.TEXTURE_3D,he,Se,J.width,J.height,J.depth),D&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ge,Ne,J.data)):t.texImage3D(n.TEXTURE_3D,0,Se,J.width,J.height,J.depth,0,ge,Ne,J.data);else if(y.isFramebufferTexture){if(tt)if($e)t.texStorage2D(n.TEXTURE_2D,he,Se,J.width,J.height);else{let K=J.width,xe=J.height;for(let we=0;we<he;we++)t.texImage2D(n.TEXTURE_2D,we,Se,K,xe,0,ge,Ne,null),K>>=1,xe>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){const K=n.canvas;if(K.hasAttribute("layoutsubtree")||K.setAttribute("layoutsubtree","true"),J.parentNode!==K){K.appendChild(J),d.add(y),K.onpaint=xe=>{const we=xe.changedElements;for(const te of d)we.includes(te.image)&&(te.needsUpdate=!0)},K.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,J);else{const we=n.RGBA,te=n.RGBA,Le=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,we,te,Le,J)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ke.length>0){if($e&&tt){const K=lt(ke[0]);t.texStorage2D(n.TEXTURE_2D,he,Se,K.width,K.height)}for(let K=0,xe=ke.length;K<xe;K++)ve=ke[K],$e?D&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ge,Ne,ve):t.texImage2D(n.TEXTURE_2D,K,Se,ge,Ne,ve);y.generateMipmaps=!1}else if($e){if(tt){const K=lt(J);t.texStorage2D(n.TEXTURE_2D,he,Se,K.width,K.height)}D&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ne,J)}else t.texImage2D(n.TEXTURE_2D,0,Se,ge,Ne,J);p(y)&&x(H),ue.__version=le.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ze(T,y,z){if(y.image.length!==6)return;const H=j(T,y),$=y.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const le=i.get($);if($.version!==le.__version||H===!0){t.activeTexture(n.TEXTURE0+z);const ue=dt.getPrimaries(dt.workingColorSpace),Y=y.colorSpace===ar?null:dt.getPrimaries(y.colorSpace),J=y.colorSpace===ar||ue===Y?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);const ge=y.isCompressedTexture||y.image[0].isCompressedTexture,Ne=y.image[0]&&y.image[0].isDataTexture,Se=[];for(let te=0;te<6;te++)!ge&&!Ne?Se[te]=g(y.image[te],!0,r.maxCubemapSize):Se[te]=Ne?y.image[te].image:y.image[te],Se[te]=yt(y,Se[te]);const ve=Se[0],ke=a.convert(y.format,y.colorSpace),$e=a.convert(y.type),tt=_(y.internalFormat,ke,$e,y.normalized,y.colorSpace),D=y.isVideoTexture!==!0,he=le.__version===void 0||H===!0,K=$.dataReady;let xe=w(y,ve);ft(n.TEXTURE_CUBE_MAP,y);let we;if(ge){D&&he&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,tt,ve.width,ve.height);for(let te=0;te<6;te++){we=Se[te].mipmaps;for(let Le=0;Le<we.length;Le++){const Pe=we[Le];y.format!==Kn?ke!==null?D?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Pe.width,Pe.height,ke,Pe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,tt,Pe.width,Pe.height,0,Pe.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,0,0,Pe.width,Pe.height,ke,$e,Pe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le,tt,Pe.width,Pe.height,0,ke,$e,Pe.data)}}}else{if(we=y.mipmaps,D&&he){we.length>0&&xe++;const te=lt(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,tt,te.width,te.height)}for(let te=0;te<6;te++)if(Ne){D?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Se[te].width,Se[te].height,ke,$e,Se[te].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,Se[te].width,Se[te].height,0,ke,$e,Se[te].data);for(let Le=0;Le<we.length;Le++){const zt=we[Le].image[te].image;D?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,zt.width,zt.height,ke,$e,zt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,tt,zt.width,zt.height,0,ke,$e,zt.data)}}else{D?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,ke,$e,Se[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,tt,ke,$e,Se[te]);for(let Le=0;Le<we.length;Le++){const Pe=we[Le];D?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,0,0,ke,$e,Pe.image[te]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+te,Le+1,tt,ke,$e,Pe.image[te])}}}p(y)&&x(n.TEXTURE_CUBE_MAP),le.__version=$.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Ve(T,y,z,H,$,le){const ue=a.convert(z.format,z.colorSpace),Y=a.convert(z.type),J=_(z.internalFormat,ue,Y,z.normalized,z.colorSpace),ge=i.get(y),Ne=i.get(z);if(Ne.__renderTarget=y,!ge.__hasExternalTextures){const Se=Math.max(1,y.width>>le),ve=Math.max(1,y.height>>le);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,le,J,Se,ve,y.depth,0,ue,Y,null):t.texImage2D($,le,J,Se,ve,0,ue,Y,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,$,Ne.__webglTexture,0,Ke(y)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,$,Ne.__webglTexture,le),t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(T,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){const H=y.depthTexture,$=H&&H.isDepthTexture?H.type:null,le=A(y.stencilBuffer,$),ue=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Qe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(y),le,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(y),le,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,le,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,T)}else{const H=y.textures;for(let $=0;$<H.length;$++){const le=H[$],ue=a.convert(le.format,le.colorSpace),Y=a.convert(le.type),J=_(le.internalFormat,ue,Y,le.normalized,le.colorSpace);Qe(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(y),J,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(y),J,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,J,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(T,y,z){const H=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const $=i.get(y.depthTexture);if($.__renderTarget=y,(!$.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),H){if($.__webglInit===void 0&&($.__webglInit=!0,y.depthTexture.addEventListener("dispose",R)),$.__webglTexture===void 0){$.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,$.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y.depthTexture);const ge=a.convert(y.depthTexture.format),Ne=a.convert(y.depthTexture.type);let Se;y.depthTexture.format===Gi?Se=n.DEPTH_COMPONENT24:y.depthTexture.format===Rr&&(Se=n.DEPTH24_STENCIL8);for(let ve=0;ve<6;ve++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,Se,y.width,y.height,0,ge,Ne,null)}}else W(y.depthTexture,0);const le=$.__webglTexture,ue=Ke(y),Y=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,J=y.depthTexture.format===Rr?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Gi)Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Y,le,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,J,Y,le,0);else if(y.depthTexture.format===Rr)Qe(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,Y,le,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,J,Y,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ee(T){const y=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const H=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),H){const $=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,H.removeEventListener("dispose",$)};H.addEventListener("dispose",$),y.__depthDisposeCallback=$}y.__boundDepthTexture=H}if(T.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let H=0;H<6;H++)je(y.__webglFramebuffer[H],T,H);else{const H=T.texture.mipmaps;H&&H.length>0?je(y.__webglFramebuffer[0],T,0):je(y.__webglFramebuffer,T,0)}else if(z){y.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[H]),y.__webglDepthbuffer[H]===void 0)y.__webglDepthbuffer[H]=n.createRenderbuffer(),mt(y.__webglDepthbuffer[H],T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,le)}}else{const H=T.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),mt(y.__webglDepthbuffer,T,!1);else{const $=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,le),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,le)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function re(T,y,z){const H=i.get(T);y!==void 0&&Ve(H.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ee(T)}function ie(T){const y=T.texture,z=i.get(T),H=i.get(y);T.addEventListener("dispose",S);const $=T.textures,le=T.isWebGLCubeRenderTarget===!0,ue=$.length>1;if(ue||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=y.version,s.memory.textures++),le){z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[Y]=[];for(let J=0;J<y.mipmaps.length;J++)z.__webglFramebuffer[Y][J]=n.createFramebuffer()}else z.__webglFramebuffer[Y]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let Y=0;Y<y.mipmaps.length;Y++)z.__webglFramebuffer[Y]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ue)for(let Y=0,J=$.length;Y<J;Y++){const ge=i.get($[Y]);ge.__webglTexture===void 0&&(ge.__webglTexture=n.createTexture(),s.memory.textures++)}if(T.samples>0&&Qe(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Y=0;Y<$.length;Y++){const J=$[Y];z.__webglColorRenderbuffer[Y]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Y]);const ge=a.convert(J.format,J.colorSpace),Ne=a.convert(J.type),Se=_(J.internalFormat,ge,Ne,J.normalized,J.colorSpace,T.isXRRenderTarget===!0),ve=Ke(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,Se,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Y,n.RENDERBUFFER,z.__webglColorRenderbuffer[Y])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),mt(z.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(le){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),ft(n.TEXTURE_CUBE_MAP,y);for(let Y=0;Y<6;Y++)if(y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Ve(z.__webglFramebuffer[Y][J],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else Ve(z.__webglFramebuffer[Y],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);p(y)&&x(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let Y=0,J=$.length;Y<J;Y++){const ge=$[Y],Ne=i.get(ge);let Se=n.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Se=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Se,Ne.__webglTexture),ft(Se,ge),Ve(z.__webglFramebuffer,T,ge,n.COLOR_ATTACHMENT0+Y,Se,0),p(ge)&&x(Se)}t.unbindTexture()}else{let Y=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Y=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Y,H.__webglTexture),ft(Y,y),y.mipmaps&&y.mipmaps.length>0)for(let J=0;J<y.mipmaps.length;J++)Ve(z.__webglFramebuffer[J],T,y,n.COLOR_ATTACHMENT0,Y,J);else Ve(z.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,Y,0);p(y)&&x(Y),t.unbindTexture()}T.depthBuffer&&ee(T)}function be(T){const y=T.textures;for(let z=0,H=y.length;z<H;z++){const $=y[z];if(p($)){const le=b(T),ue=i.get($).__webglTexture;t.bindTexture(le,ue),x(le),t.unbindTexture()}}}const ye=[],Xe=[];function De(T){if(T.samples>0){if(Qe(T)===!1){const y=T.textures,z=T.width,H=T.height;let $=n.COLOR_BUFFER_BIT;const le=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(T),Y=y.length>1;if(Y)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);const J=T.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(T.resolveDepthBuffer&&(T.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),Y){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);const Ne=i.get(y[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ne,0)}n.blitFramebuffer(0,0,z,H,0,0,z,H,$,n.NEAREST),l===!0&&(ye.length=0,Xe.length=0,ye.push(n.COLOR_ATTACHMENT0+ge),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ye.push(le),Xe.push(le),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Xe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ye))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Y)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ge]);const Ne=i.get(y[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,Ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ke(T){return Math.min(r.maxSamples,T.samples)}function Qe(T){const y=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function L(T){const y=s.render.frame;u.get(T)!==y&&(u.set(T,y),T.update())}function yt(T,y){const z=T.colorSpace,H=T.format,$=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==dl&&z!==ar&&(dt.getTransfer(z)===xt?(H!==Kn||$!==Pn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",z)),y}function lt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=q,this.getTextureUnits=Z,this.setTextureUnits=O,this.setTexture2D=W,this.setTexture2DArray=Q,this.setTexture3D=ce,this.setTextureCube=de,this.rebindTextures=re,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=be,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=Qe,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function LE(n,e){function t(i,r=ar){let a;const s=dt.getTransfer(r);if(i===Pn)return n.UNSIGNED_BYTE;if(i===rf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===af)return n.UNSIGNED_SHORT_5_5_5_1;if(i===sg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===og)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===rg)return n.BYTE;if(i===ag)return n.SHORT;if(i===As)return n.UNSIGNED_SHORT;if(i===nf)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===xi)return n.FLOAT;if(i===Hi)return n.HALF_FLOAT;if(i===lg)return n.ALPHA;if(i===cg)return n.RGB;if(i===Kn)return n.RGBA;if(i===Gi)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===ug)return n.RED;if(i===sf)return n.RED_INTEGER;if(i===Or)return n.RG;if(i===of)return n.RG_INTEGER;if(i===lf)return n.RGBA_INTEGER;if(i===Qo||i===el||i===tl||i===nl)if(s===xt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Qo)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===el)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===nl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Qo)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===el)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===nl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===zu||i===Fu||i===Ou||i===Bu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===zu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ou)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Bu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ku||i===Hu||i===Gu||i===Vu||i===Wu||i===cl||i===Xu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===ku||i===Hu)return s===xt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Gu)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Vu)return a.COMPRESSED_R11_EAC;if(i===Wu)return a.COMPRESSED_SIGNED_R11_EAC;if(i===cl)return a.COMPRESSED_RG11_EAC;if(i===Xu)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===$u||i===Yu||i===qu||i===Zu||i===Ku||i===ju||i===Ju||i===Qu||i===ed||i===td||i===nd||i===id||i===rd||i===ad)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===$u)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Yu)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===qu)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Zu)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ku)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ju)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ju)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Qu)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ed)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===td)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===nd)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===id)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===rd)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ad)return s===xt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sd||i===od||i===ld)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===sd)return s===xt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===od)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ld)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===cd||i===ud||i===ul||i===dd)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===cd)return a.COMPRESSED_RED_RGTC1_EXT;if(i===ud)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ul)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===dd)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const DE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,NE=`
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

}`;class UE{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new vg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:DE,fragmentShader:NE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new ka(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class zE extends xr{constructor(e,t){super();const i=this;let r=null,a=1,s=null,o="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,m=null;const v=typeof XRWebGLBinding<"u",g=new UE,p={},x=t.getContextAttributes();let b=null,_=null;const A=[],w=[],R=new ne;let S=null;const C=new Fn;C.viewport=new Mt;const I=new Fn;I.viewport=new Mt;const P=[C,I],F=new Hy;let q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=A[j];return fe===void 0&&(fe=new bc,A[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=A[j];return fe===void 0&&(fe=new bc,A[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=A[j];return fe===void 0&&(fe=new bc,A[j]=fe),fe.getHandSpace()};function O(j){const fe=w.indexOf(j.inputSource);if(fe===-1)return;const ae=A[fe];ae!==void 0&&(ae.update(j.inputSource,j.frame,c||s),ae.dispatchEvent({type:j.type,data:j.inputSource}))}function X(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",U);for(let j=0;j<A.length;j++){const fe=w[j];fe!==null&&(w[j]=null,A[j].disconnect(fe))}q=null,Z=null,g.reset();for(const j in p)delete p[j];e.setRenderTarget(b),h=null,f=null,d=null,r=null,_=null,ft.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",X),r.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,Fe=null,Ze=null;x.depth&&(Ze=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=x.stencil?Rr:Gi,Fe=x.stencil?Ts:wi);const Ve={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(Ve),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new Mi(f.textureWidth,f.textureHeight,{format:Kn,type:Pn,depthTexture:new Oa(f.textureWidth,f.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ae={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),_=new Mi(h.framebufferWidth,h.framebufferHeight,{format:Kn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(o),ft.setContext(r),ft.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(j){for(let fe=0;fe<j.removed.length;fe++){const ae=j.removed[fe],Fe=w.indexOf(ae);Fe>=0&&(w[Fe]=null,A[Fe].disconnect(ae))}for(let fe=0;fe<j.added.length;fe++){const ae=j.added[fe];let Fe=w.indexOf(ae);if(Fe===-1){for(let Ve=0;Ve<A.length;Ve++)if(Ve>=w.length){w.push(ae),Fe=Ve;break}else if(w[Ve]===null){w[Ve]=ae,Fe=Ve;break}if(Fe===-1)break}const Ze=A[Fe];Ze&&Ze.connect(ae)}}const W=new E,Q=new E;function ce(j,fe,ae){W.setFromMatrixPosition(fe.matrixWorld),Q.setFromMatrixPosition(ae.matrixWorld);const Fe=W.distanceTo(Q),Ze=fe.projectionMatrix.elements,Ve=ae.projectionMatrix.elements,mt=Ze[14]/(Ze[10]-1),je=Ze[14]/(Ze[10]+1),ee=(Ze[9]+1)/Ze[5],re=(Ze[9]-1)/Ze[5],ie=(Ze[8]-1)/Ze[0],be=(Ve[8]+1)/Ve[0],ye=mt*ie,Xe=mt*be,De=Fe/(-ie+be),Ke=De*-ie;if(fe.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Ke),j.translateZ(De),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ze[10]===-1)j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse);else{const Qe=mt+De,L=je+De,yt=ye-Ke,lt=Xe+(Fe-Ke),T=ee*je/L*Qe,y=re*je/L*Qe;j.projectionMatrix.makePerspective(yt,lt,T,y,Qe,L),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function de(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let fe=j.near,ae=j.far;g.texture!==null&&(g.depthNear>0&&(fe=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),F.near=I.near=C.near=fe,F.far=I.far=C.far=ae,(q!==F.near||Z!==F.far)&&(r.updateRenderState({depthNear:F.near,depthFar:F.far}),q=F.near,Z=F.far),F.layers.mask=j.layers.mask|6,C.layers.mask=F.layers.mask&-5,I.layers.mask=F.layers.mask&-3;const Fe=j.parent,Ze=F.cameras;de(F,Fe);for(let Ve=0;Ve<Ze.length;Ve++)de(Ze[Ve],Fe);Ze.length===2?ce(F,C,I):F.projectionMatrix.copy(C.projectionMatrix),Ae(j,F,Fe)};function Ae(j,fe,ae){ae===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(ae.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Rs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=j)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(j){return p[j]};let at=null;function Et(j,fe){if(u=fe.getViewerPose(c||s),m=fe,u!==null){const ae=u.views;h!==null&&(e.setRenderTargetFramebuffer(_,h.framebuffer),e.setRenderTarget(_));let Fe=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,Fe=!0);for(let je=0;je<ae.length;je++){const ee=ae[je];let re=null;if(h!==null)re=h.getViewport(ee);else{const be=d.getViewSubImage(f,ee);re=be.viewport,je===0&&(e.setRenderTargetTextures(_,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(_))}let ie=P[je];ie===void 0&&(ie=new Fn,ie.layers.enable(je),ie.viewport=new Mt,P[je]=ie),ie.matrix.fromArray(ee.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(ee.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(re.x,re.y,re.width,re.height),je===0&&(F.matrix.copy(ie.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Fe===!0&&F.cameras.push(ie)}const Ze=r.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const je=d.getDepthInformation(ae[0]);je&&je.isValid&&je.texture&&g.init(je,r.renderState)}if(Ze&&Ze.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let je=0;je<ae.length;je++){const ee=ae[je].camera;if(ee){let re=p[ee];re||(re=new vg,p[ee]=re);const ie=d.getCameraImage(ee);re.sourceTexture=ie}}}}for(let ae=0;ae<A.length;ae++){const Fe=w[ae],Ze=A[ae];Fe!==null&&Ze!==void 0&&Ze.update(Fe,fe,c||s)}at&&at(j,fe),fe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:fe}),m=null}const ft=new Pg;ft.setAnimationLoop(Et),this.setAnimationLoop=function(j){at=j},this.dispose=function(){}}}const FE=new vt,Fg=new et;Fg.set(-1,0,0,0,1,0,0,0,1);function OE(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Ag(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,x,b,_){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?a(g,p):p.isMeshLambertMaterial?(a(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(a(g,p),d(g,p)):p.isMeshPhongMaterial?(a(g,p),u(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(a(g,p),f(g,p),p.isMeshPhysicalMaterial&&h(g,p,_)):p.isMeshMatcapMaterial?(a(g,p),m(g,p)):p.isMeshDepthMaterial?a(g,p):p.isMeshDistanceMaterial?(a(g,p),v(g,p)):p.isMeshNormalMaterial?a(g,p):p.isLineBasicMaterial?(s(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,x,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===yn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===yn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=e.get(p),b=x.envMap,_=x.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(FE.makeRotationFromEuler(_)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Fg),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function s(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,x,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=b*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function h(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const x=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function BE(n,e,t,i){let r={},a={},s=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,A){const w=A.program;i.uniformBlockBinding(_,w)}function c(_,A){let w=r[_.id];w===void 0&&(g(_),w=u(_),r[_.id]=w,_.addEventListener("dispose",x));const R=A.program;i.updateUBOMapping(_,R);const S=e.render.frame;a[_.id]!==S&&(f(_),a[_.id]=S)}function u(_){const A=d();_.__bindingPointIndex=A;const w=n.createBuffer(),R=_.__size,S=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,w),n.bufferData(n.UNIFORM_BUFFER,R,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,A,w),w}function d(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return ut("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){const A=r[_.id],w=_.uniforms,R=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let S=0,C=w.length;S<C;S++){const I=w[S];if(Array.isArray(I))for(let P=0,F=I.length;P<F;P++)h(I[P],S,P,R);else h(I,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,w,R){if(v(_,A,w,R)===!0){const S=_.__offset,C=_.value;if(Array.isArray(C)){let I=0;for(let P=0;P<C.length;P++){const F=C[P],q=p(F);m(F,_.__data,I),typeof F!="number"&&typeof F!="boolean"&&!F.isMatrix3&&!ArrayBuffer.isView(F)&&(I+=q.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(C,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,_.__data)}}function m(_,A,w){typeof _=="number"||typeof _=="boolean"?A[0]=_:_.isMatrix3?(A[0]=_.elements[0],A[1]=_.elements[1],A[2]=_.elements[2],A[3]=0,A[4]=_.elements[3],A[5]=_.elements[4],A[6]=_.elements[5],A[7]=0,A[8]=_.elements[6],A[9]=_.elements[7],A[10]=_.elements[8],A[11]=0):ArrayBuffer.isView(_)?A.set(new _.constructor(_.buffer,_.byteOffset,A.length)):_.toArray(A,w)}function v(_,A,w,R){const S=_.value,C=A+"_"+w;if(R[C]===void 0)return typeof S=="number"||typeof S=="boolean"?R[C]=S:ArrayBuffer.isView(S)?R[C]=S.slice():R[C]=S.clone(),!0;{const I=R[C];if(typeof S=="number"||typeof S=="boolean"){if(I!==S)return R[C]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(I.equals(S)===!1)return I.copy(S),!0}}return!1}function g(_){const A=_.uniforms;let w=0;const R=16;for(let C=0,I=A.length;C<I;C++){const P=Array.isArray(A[C])?A[C]:[A[C]];for(let F=0,q=P.length;F<q;F++){const Z=P[F],O=Array.isArray(Z.value)?Z.value:[Z.value];for(let X=0,U=O.length;X<U;X++){const W=O[X],Q=p(W),ce=w%R,de=ce%Q.boundary,Ae=ce+de;w+=de,Ae!==0&&R-Ae<Q.storage&&(w+=R-Ae),Z.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=w,w+=Q.storage}}}const S=w%R;return S>0&&(w+=R-S),_.__size=w,_.__cache={},this}function p(_){const A={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(A.boundary=4,A.storage=4):_.isVector2?(A.boundary=8,A.storage=8):_.isVector3||_.isColor?(A.boundary=16,A.storage=12):_.isVector4?(A.boundary=16,A.storage=16):_.isMatrix3?(A.boundary=48,A.storage=48):_.isMatrix4?(A.boundary=64,A.storage=64):_.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(A.boundary=16,A.storage=_.byteLength):We("WebGLRenderer: Unsupported uniform value type.",_),A}function x(_){const A=_.target;A.removeEventListener("dispose",x);const w=s.indexOf(A.__bindingPointIndex);s.splice(w,1),n.deleteBuffer(r[A.id]),delete r[A.id],delete a[A.id]}function b(){for(const _ in r)n.deleteBuffer(r[_]);s=[],r={},a={}}return{bind:l,update:c,dispose:b}}const kE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let hi=null;function HE(){return hi===null&&(hi=new W_(kE,16,16,Or,Hi),hi.name="DFG_LUT",hi.minFilter=ln,hi.magFilter=ln,hi.wrapS=Ui,hi.wrapT=Ui,hi.generateMipmaps=!1,hi.needsUpdate=!0),hi}class GE{constructor(e={}){const{canvas:t=a_(),context:i=null,depth:r=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Pn}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const v=h,g=new Set([lf,of,sf]),p=new Set([Pn,wi,As,Ts,rf,af]),x=new Uint32Array(4),b=new Int32Array(4),_=new E;let A=null,w=null;const R=[],S=[];let C=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Si,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let P=!1,F=null,q=null,Z=null,O=null;this._outputColorSpace=Rn;let X=0,U=0,W=null,Q=-1,ce=null;const de=new Mt,Ae=new Mt;let at=null;const Et=new rt(0);let ft=0,j=t.width,fe=t.height,ae=1,Fe=null,Ze=null;const Ve=new Mt(0,0,j,fe),mt=new Mt(0,0,j,fe);let je=!1;const ee=new pf;let re=!1,ie=!1;const be=new vt,ye=new E,Xe=new Mt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ke=!1;function Qe(){return W===null?ae:1}let L=i;function yt(M,N){return t.getContext(M,N)}try{const M={alpha:!0,depth:r,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${tf}`),t.addEventListener("webglcontextlost",zt,!1),t.addEventListener("webglcontextrestored",Tt,!1),t.addEventListener("webglcontextcreationerror",ci,!1),L===null){const N="webgl2";if(L=yt(N,M),L===null)throw yt(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(M){throw ut("WebGLRenderer: "+M.message),M}let lt,T,y,z,H,$,le,ue,Y,J,ge,Ne,Se,ve,ke,$e,tt,D,he,K,xe,we,te;function Le(){lt=new HM(L),lt.init(),xe=new LE(L,lt),T=new DM(L,lt,e,xe),y=new PE(L,lt),T.reversedDepthBuffer&&f&&y.buffers.depth.setReversed(!0),q=L.createFramebuffer(),Z=L.createFramebuffer(),O=L.createFramebuffer(),z=new WM(L),H=new gE,$=new IE(L,lt,y,H,T,xe,z),le=new kM(I),ue=new qy(L),we=new IM(L,ue),Y=new GM(L,ue,z,we),J=new $M(L,Y,ue,we,z),D=new XM(L,T,$),ke=new NM(H),ge=new mE(I,le,lt,T,we,ke),Ne=new OE(I,H),Se=new xE,ve=new EE(lt),tt=new PM(I,le,y,J,m,l),$e=new RE(I,J,T),te=new BE(L,z,T,y),he=new LM(L,lt,z),K=new VM(L,lt,z),z.programs=ge.programs,I.capabilities=T,I.extensions=lt,I.properties=H,I.renderLists=Se,I.shadowMap=$e,I.state=y,I.info=z}Le(),v!==Pn&&(C=new qM(v,t.width,t.height,o,r,a));const Pe=new zE(I,L);this.xr=Pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const M=lt.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=lt.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ae},this.setPixelRatio=function(M){M!==void 0&&(ae=M,this.setSize(j,fe,!1))},this.getSize=function(M){return M.set(j,fe)},this.setSize=function(M,N,G=!0){if(Pe.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}j=M,fe=N,t.width=Math.floor(M*ae),t.height=Math.floor(N*ae),G===!0&&(t.style.width=M+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,M,N)},this.getDrawingBufferSize=function(M){return M.set(j*ae,fe*ae).floor()},this.setDrawingBufferSize=function(M,N,G){j=M,fe=N,ae=G,t.width=Math.floor(M*G),t.height=Math.floor(N*G),this.setViewport(0,0,M,N)},this.setEffects=function(M){if(v===Pn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let N=0;N<M.length;N++)if(M[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(de)},this.getViewport=function(M){return M.copy(Ve)},this.setViewport=function(M,N,G,B){M.isVector4?Ve.set(M.x,M.y,M.z,M.w):Ve.set(M,N,G,B),y.viewport(de.copy(Ve).multiplyScalar(ae).round())},this.getScissor=function(M){return M.copy(mt)},this.setScissor=function(M,N,G,B){M.isVector4?mt.set(M.x,M.y,M.z,M.w):mt.set(M,N,G,B),y.scissor(Ae.copy(mt).multiplyScalar(ae).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(M){y.setScissorTest(je=M)},this.setOpaqueSort=function(M){Fe=M},this.setTransparentSort=function(M){Ze=M},this.getClearColor=function(M){return M.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(M=!0,N=!0,G=!0){let B=0;if(M){let k=!1;if(W!==null){const Ee=W.texture.format;k=g.has(Ee)}if(k){const Ee=W.texture.type,Ce=p.has(Ee),Me=tt.getClearColor(),Ie=tt.getClearAlpha(),Ue=Me.r,nt=Me.g,st=Me.b;Ce?(x[0]=Ue,x[1]=nt,x[2]=st,x[3]=Ie,L.clearBufferuiv(L.COLOR,0,x)):(b[0]=Ue,b[1]=nt,b[2]=st,b[3]=Ie,L.clearBufferiv(L.COLOR,0,b))}else B|=L.COLOR_BUFFER_BIT}N&&(B|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(B|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&L.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),F=M},this.dispose=function(){t.removeEventListener("webglcontextlost",zt,!1),t.removeEventListener("webglcontextrestored",Tt,!1),t.removeEventListener("webglcontextcreationerror",ci,!1),tt.dispose(),Se.dispose(),ve.dispose(),H.dispose(),le.dispose(),J.dispose(),we.dispose(),te.dispose(),ge.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",mh),Pe.removeEventListener("sessionend",gh),yr.stop()};function zt(M){M.preventDefault(),pl("WebGLRenderer: Context Lost."),P=!0}function Tt(){pl("WebGLRenderer: Context Restored."),P=!1;const M=z.autoReset,N=$e.enabled,G=$e.autoUpdate,B=$e.needsUpdate,k=$e.type;Le(),z.autoReset=M,$e.enabled=N,$e.autoUpdate=G,$e.needsUpdate=B,$e.type=k}function ci(M){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ui(M){const N=M.target;N.removeEventListener("dispose",ui),_x(N)}function _x(M){yx(M),H.remove(M)}function yx(M){const N=H.get(M).programs;N!==void 0&&(N.forEach(function(G){ge.releaseProgram(G)}),M.isShaderMaterial&&ge.releaseShaderCache(M))}this.renderBufferDirect=function(M,N,G,B,k,Ee){N===null&&(N=De);const Ce=k.isMesh&&k.matrixWorld.determinantAffine()<0,Me=Mx(M,N,G,B,k);y.setMaterial(B,Ce);let Ie=G.index,Ue=1;if(B.wireframe===!0){if(Ie=Y.getWireframeAttribute(G),Ie===void 0)return;Ue=2}const nt=G.drawRange,st=G.attributes.position;let Oe=nt.start*Ue,St=(nt.start+nt.count)*Ue;Ee!==null&&(Oe=Math.max(Oe,Ee.start*Ue),St=Math.min(St,(Ee.start+Ee.count)*Ue)),Ie!==null?(Oe=Math.max(Oe,0),St=Math.min(St,Ie.count)):st!=null&&(Oe=Math.max(Oe,0),St=Math.min(St,st.count));const Bt=St-Oe;if(Bt<0||Bt===1/0)return;we.setup(k,B,Me,G,Ie);let Ft,wt=he;if(Ie!==null&&(Ft=ue.get(Ie),wt=K,wt.setIndex(Ft)),k.isMesh)B.wireframe===!0?(y.setLineWidth(B.wireframeLinewidth*Qe()),wt.setMode(L.LINES)):wt.setMode(L.TRIANGLES);else if(k.isLine){let nn=B.linewidth;nn===void 0&&(nn=1),y.setLineWidth(nn*Qe()),k.isLineSegments?wt.setMode(L.LINES):k.isLineLoop?wt.setMode(L.LINE_LOOP):wt.setMode(L.LINE_STRIP)}else k.isPoints?wt.setMode(L.POINTS):k.isSprite&&wt.setMode(L.TRIANGLES);if(k.isBatchedMesh)if(lt.get("WEBGL_multi_draw"))wt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const nn=k._multiDrawStarts,Te=k._multiDrawCounts,wn=k._multiDrawCount,ht=Ie?ue.get(Ie).bytesPerElement:1,Un=H.get(B).currentProgram.getUniforms();for(let di=0;di<wn;di++)Un.setValue(L,"_gl_DrawID",di),wt.render(nn[di]/ht,Te[di])}else if(k.isInstancedMesh)wt.renderInstances(Oe,Bt,k.count);else if(G.isInstancedBufferGeometry){const nn=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Te=Math.min(G.instanceCount,nn);wt.renderInstances(Oe,Bt,Te)}else wt.render(Oe,Bt)};function ph(M,N,G){M.transparent===!0&&M.side===on&&M.forceSinglePass===!1?(M.side=yn,M.needsUpdate=!0,oo(M,N,G),M.side=Ei,M.needsUpdate=!0,oo(M,N,G),M.side=on):oo(M,N,G)}this.compile=function(M,N,G=null){G===null&&(G=M),w=ve.get(G),w.init(N),S.push(w),G.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),M!==G&&M.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(w.pushLight(k),k.castShadow&&w.pushShadow(k))}),w.setupLights();const B=new Set;return M.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const Ee=k.material;if(Ee)if(Array.isArray(Ee))for(let Ce=0;Ce<Ee.length;Ce++){const Me=Ee[Ce];ph(Me,G,k),B.add(Me)}else ph(Ee,G,k),B.add(Ee)}),w=S.pop(),B},this.compileAsync=function(M,N,G=null){const B=this.compile(M,N,G);return new Promise(k=>{function Ee(){if(B.forEach(function(Ce){H.get(Ce).currentProgram.isReady()&&B.delete(Ce)}),B.size===0){k(M);return}setTimeout(Ee,10)}lt.get("KHR_parallel_shader_compile")!==null?Ee():setTimeout(Ee,10)})};let fc=null;function Sx(M){fc&&fc(M)}function mh(){yr.stop()}function gh(){yr.start()}const yr=new Pg;yr.setAnimationLoop(Sx),typeof self<"u"&&yr.setContext(self),this.setAnimationLoop=function(M){fc=M,Pe.setAnimationLoop(M),M===null?yr.stop():yr.start()},Pe.addEventListener("sessionstart",mh),Pe.addEventListener("sessionend",gh),this.render=function(M,N){if(N!==void 0&&N.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;F!==null&&F.renderStart(M,N);const G=Pe.enabled===!0&&Pe.isPresenting===!0,B=C!==null&&(W===null||G)&&C.begin(I,W);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(N),N=Pe.getCamera()),M.isScene===!0&&M.onBeforeRender(I,M,N,W),w=ve.get(M,S.length),w.init(N),w.state.textureUnits=$.getTextureUnits(),S.push(w),be.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),ee.setFromProjectionMatrix(be,_i,N.reversedDepth),ie=this.localClippingEnabled,re=ke.init(this.clippingPlanes,ie),A=Se.get(M,R.length),A.init(),R.push(A),Pe.enabled===!0&&Pe.isPresenting===!0){const Ce=I.xr.getDepthSensingMesh();Ce!==null&&hc(Ce,N,-1/0,I.sortObjects)}hc(M,N,0,I.sortObjects),A.finish(),I.sortObjects===!0&&A.sort(Fe,Ze,N.reversedDepth),Ke=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Ke&&tt.addToRenderList(A,M),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),re===!0&&ke.beginShadows();const k=w.state.shadowsArray;if($e.render(k,M,N),re===!0&&ke.endShadows(),(B&&C.hasRenderPass())===!1){const Ce=A.opaque,Me=A.transmissive;if(w.setupLights(),N.isArrayCamera){const Ie=N.cameras;if(Me.length>0)for(let Ue=0,nt=Ie.length;Ue<nt;Ue++){const st=Ie[Ue];xh(Ce,Me,M,st)}Ke&&tt.render(M);for(let Ue=0,nt=Ie.length;Ue<nt;Ue++){const st=Ie[Ue];vh(A,M,st,st.viewport)}}else Me.length>0&&xh(Ce,Me,M,N),Ke&&tt.render(M),vh(A,M,N)}W!==null&&U===0&&($.updateMultisampleRenderTarget(W),$.updateRenderTargetMipmap(W)),B&&C.end(I),M.isScene===!0&&M.onAfterRender(I,M,N),we.resetDefaultState(),Q=-1,ce=null,S.pop(),S.length>0?(w=S[S.length-1],$.setTextureUnits(w.state.textureUnits),re===!0&&ke.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,R.pop(),R.length>0?A=R[R.length-1]:A=null,F!==null&&F.renderEnd()};function hc(M,N,G,B){if(M.visible===!1)return;if(M.layers.test(N.layers)){if(M.isGroup)G=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(N);else if(M.isLightProbeGrid)w.pushLightProbeGrid(M);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ee.intersectsSprite(M)){B&&Xe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(be);const Ce=J.update(M),Me=M.material;Me.visible&&A.push(M,Ce,Me,G,Xe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ee.intersectsObject(M))){const Ce=J.update(M),Me=M.material;if(B&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Xe.copy(M.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),Xe.copy(Ce.boundingSphere.center)),Xe.applyMatrix4(M.matrixWorld).applyMatrix4(be)),Array.isArray(Me)){const Ie=Ce.groups;for(let Ue=0,nt=Ie.length;Ue<nt;Ue++){const st=Ie[Ue],Oe=Me[st.materialIndex];Oe&&Oe.visible&&A.push(M,Ce,Oe,G,Xe.z,st)}}else Me.visible&&A.push(M,Ce,Me,G,Xe.z,null)}}const Ee=M.children;for(let Ce=0,Me=Ee.length;Ce<Me;Ce++)hc(Ee[Ce],N,G,B)}function vh(M,N,G,B){const{opaque:k,transmissive:Ee,transparent:Ce}=M;w.setupLightsView(G),re===!0&&ke.setGlobalState(I.clippingPlanes,G),B&&y.viewport(de.copy(B)),k.length>0&&so(k,N,G),Ee.length>0&&so(Ee,N,G),Ce.length>0&&so(Ce,N,G),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function xh(M,N,G,B){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[B.id]===void 0){const Oe=lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[B.id]=new Mi(1,1,{generateMipmaps:!0,type:Oe?Hi:Pn,minFilter:Cr,samples:Math.max(4,T.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace})}const Ee=w.state.transmissionRenderTarget[B.id],Ce=B.viewport||de;Ee.setSize(Ce.z*I.transmissionResolutionScale,Ce.w*I.transmissionResolutionScale);const Me=I.getRenderTarget(),Ie=I.getActiveCubeFace(),Ue=I.getActiveMipmapLevel();I.setRenderTarget(Ee),I.getClearColor(Et),ft=I.getClearAlpha(),ft<1&&I.setClearColor(16777215,.5),I.clear(),Ke&&tt.render(G);const nt=I.toneMapping;I.toneMapping=Si;const st=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),w.setupLightsView(B),re===!0&&ke.setGlobalState(I.clippingPlanes,B),so(M,G,B),$.updateMultisampleRenderTarget(Ee),$.updateRenderTargetMipmap(Ee),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let St=0,Bt=N.length;St<Bt;St++){const Ft=N[St],{object:wt,geometry:nn,material:Te,group:wn}=Ft;if(Te.side===on&&wt.layers.test(B.layers)){const ht=Te.side;Te.side=yn,Te.needsUpdate=!0,_h(wt,G,B,nn,Te,wn),Te.side=ht,Te.needsUpdate=!0,Oe=!0}}Oe===!0&&($.updateMultisampleRenderTarget(Ee),$.updateRenderTargetMipmap(Ee))}I.setRenderTarget(Me,Ie,Ue),I.setClearColor(Et,ft),st!==void 0&&(B.viewport=st),I.toneMapping=nt}function so(M,N,G){const B=N.isScene===!0?N.overrideMaterial:null;for(let k=0,Ee=M.length;k<Ee;k++){const Ce=M[k],{object:Me,geometry:Ie,group:Ue}=Ce;let nt=Ce.material;nt.allowOverride===!0&&B!==null&&(nt=B),Me.layers.test(G.layers)&&_h(Me,N,G,Ie,nt,Ue)}}function _h(M,N,G,B,k,Ee){M.onBeforeRender(I,N,G,B,k,Ee),M.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),k.onBeforeRender(I,N,G,B,M,Ee),k.transparent===!0&&k.side===on&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,I.renderBufferDirect(G,N,B,k,M,Ee),k.side=Ei,k.needsUpdate=!0,I.renderBufferDirect(G,N,B,k,M,Ee),k.side=on):I.renderBufferDirect(G,N,B,k,M,Ee),M.onAfterRender(I,N,G,B,k,Ee)}function oo(M,N,G){N.isScene!==!0&&(N=De);const B=H.get(M),k=w.state.lights,Ee=w.state.shadowsArray,Ce=k.state.version,Me=ge.getParameters(M,k.state,Ee,N,G,w.state.lightProbeGridArray),Ie=ge.getProgramCacheKey(Me);let Ue=B.programs;B.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?N.environment:null,B.fog=N.fog;const nt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;B.envMap=le.get(M.envMap||B.environment,nt),B.envMapRotation=B.environment!==null&&M.envMap===null?N.environmentRotation:M.envMapRotation,Ue===void 0&&(M.addEventListener("dispose",ui),Ue=new Map,B.programs=Ue);let st=Ue.get(Ie);if(st!==void 0){if(B.currentProgram===st&&B.lightsStateVersion===Ce)return Sh(M,Me),st}else Me.uniforms=ge.getUniforms(M),F!==null&&M.isNodeMaterial&&F.build(M,G,Me),M.onBeforeCompile(Me,I),st=ge.acquireProgram(Me,Ie),Ue.set(Ie,st),B.uniforms=Me.uniforms;const Oe=B.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Oe.clippingPlanes=ke.uniform),Sh(M,Me),B.needsLights=wx(M),B.lightsStateVersion=Ce,B.needsLights&&(Oe.ambientLightColor.value=k.state.ambient,Oe.lightProbe.value=k.state.probe,Oe.directionalLights.value=k.state.directional,Oe.directionalLightShadows.value=k.state.directionalShadow,Oe.spotLights.value=k.state.spot,Oe.spotLightShadows.value=k.state.spotShadow,Oe.rectAreaLights.value=k.state.rectArea,Oe.ltc_1.value=k.state.rectAreaLTC1,Oe.ltc_2.value=k.state.rectAreaLTC2,Oe.pointLights.value=k.state.point,Oe.pointLightShadows.value=k.state.pointShadow,Oe.hemisphereLights.value=k.state.hemi,Oe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Oe.spotLightMatrix.value=k.state.spotLightMatrix,Oe.spotLightMap.value=k.state.spotLightMap,Oe.pointShadowMatrix.value=k.state.pointShadowMatrix),B.lightProbeGrid=w.state.lightProbeGridArray.length>0,B.currentProgram=st,B.uniformsList=null,st}function yh(M){if(M.uniformsList===null){const N=M.currentProgram.getUniforms();M.uniformsList=il.seqWithValue(N.seq,M.uniforms)}return M.uniformsList}function Sh(M,N){const G=H.get(M);G.outputColorSpace=N.outputColorSpace,G.batching=N.batching,G.batchingColor=N.batchingColor,G.instancing=N.instancing,G.instancingColor=N.instancingColor,G.instancingMorph=N.instancingMorph,G.skinning=N.skinning,G.morphTargets=N.morphTargets,G.morphNormals=N.morphNormals,G.morphColors=N.morphColors,G.morphTargetsCount=N.morphTargetsCount,G.numClippingPlanes=N.numClippingPlanes,G.numIntersection=N.numClipIntersection,G.vertexAlphas=N.vertexAlphas,G.vertexTangents=N.vertexTangents,G.toneMapping=N.toneMapping}function bx(M,N){if(M.length===0)return null;if(M.length===1)return M[0].texture!==null?M[0]:null;_.setFromMatrixPosition(N.matrixWorld);for(let G=0,B=M.length;G<B;G++){const k=M[G];if(k.texture!==null&&k.boundingBox.containsPoint(_))return k}return null}function Mx(M,N,G,B,k){N.isScene!==!0&&(N=De),$.resetTextureUnits();const Ee=N.fog,Ce=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?N.environment:null,Me=W===null?I.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:dt.workingColorSpace,Ie=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Ue=le.get(B.envMap||Ce,Ie),nt=B.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,st=!!G.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Oe=!!G.morphAttributes.position,St=!!G.morphAttributes.normal,Bt=!!G.morphAttributes.color;let Ft=Si;B.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ft=I.toneMapping);const wt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,nn=wt!==void 0?wt.length:0,Te=H.get(B),wn=w.state.lights;if(re===!0&&(ie===!0||M!==ce)){const Ct=M===ce&&B.id===Q;ke.setState(B,M,Ct)}let ht=!1;B.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==wn.state.version||Te.outputColorSpace!==Me||k.isBatchedMesh&&Te.batching===!1||!k.isBatchedMesh&&Te.batching===!0||k.isBatchedMesh&&Te.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Te.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Te.instancing===!1||!k.isInstancedMesh&&Te.instancing===!0||k.isSkinnedMesh&&Te.skinning===!1||!k.isSkinnedMesh&&Te.skinning===!0||k.isInstancedMesh&&Te.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Te.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Te.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Te.instancingMorph===!1&&k.morphTexture!==null||Te.envMap!==Ue||B.fog===!0&&Te.fog!==Ee||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==ke.numPlanes||Te.numIntersection!==ke.numIntersection)||Te.vertexAlphas!==nt||Te.vertexTangents!==st||Te.morphTargets!==Oe||Te.morphNormals!==St||Te.morphColors!==Bt||Te.toneMapping!==Ft||Te.morphTargetsCount!==nn||!!Te.lightProbeGrid!=w.state.lightProbeGridArray.length>0)&&(ht=!0):(ht=!0,Te.__version=B.version);let Un=Te.currentProgram;ht===!0&&(Un=oo(B,N,k),F&&B.isNodeMaterial&&F.onUpdateProgram(B,Un,Te));let di=!1,Zi=!1,ta=!1;const At=Un.getUniforms(),kt=Te.uniforms;if(y.useProgram(Un.program)&&(di=!0,Zi=!0,ta=!0),B.id!==Q&&(Q=B.id,Zi=!0),Te.needsLights){const Ct=bx(w.state.lightProbeGridArray,k);Te.lightProbeGrid!==Ct&&(Te.lightProbeGrid=Ct,Zi=!0)}if(di||ce!==M){y.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),At.setValue(L,"projectionMatrix",M.projectionMatrix),At.setValue(L,"viewMatrix",M.matrixWorldInverse);const ji=At.map.cameraPosition;ji!==void 0&&ji.setValue(L,ye.setFromMatrixPosition(M.matrixWorld)),T.logarithmicDepthBuffer&&At.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&At.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),ce!==M&&(ce=M,Zi=!0,ta=!0)}if(Te.needsLights&&(wn.state.directionalShadowMap.length>0&&At.setValue(L,"directionalShadowMap",wn.state.directionalShadowMap,$),wn.state.spotShadowMap.length>0&&At.setValue(L,"spotShadowMap",wn.state.spotShadowMap,$),wn.state.pointShadowMap.length>0&&At.setValue(L,"pointShadowMap",wn.state.pointShadowMap,$)),k.isSkinnedMesh){At.setOptional(L,k,"bindMatrix"),At.setOptional(L,k,"bindMatrixInverse");const Ct=k.skeleton;Ct&&(Ct.boneTexture===null&&Ct.computeBoneTexture(),At.setValue(L,"boneTexture",Ct.boneTexture,$))}k.isBatchedMesh&&(At.setOptional(L,k,"batchingTexture"),At.setValue(L,"batchingTexture",k._matricesTexture,$),At.setOptional(L,k,"batchingIdTexture"),At.setValue(L,"batchingIdTexture",k._indirectTexture,$),At.setOptional(L,k,"batchingColorTexture"),k._colorsTexture!==null&&At.setValue(L,"batchingColorTexture",k._colorsTexture,$));const Ki=G.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&D.update(k,G,Un),(Zi||Te.receiveShadow!==k.receiveShadow)&&(Te.receiveShadow=k.receiveShadow,At.setValue(L,"receiveShadow",k.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&N.environment!==null&&(kt.envMapIntensity.value=N.environmentIntensity),kt.dfgLUT!==void 0&&(kt.dfgLUT.value=HE()),Zi){if(At.setValue(L,"toneMappingExposure",I.toneMappingExposure),Te.needsLights&&Ex(kt,ta),Ee&&B.fog===!0&&Ne.refreshFogUniforms(kt,Ee),Ne.refreshMaterialUniforms(kt,B,ae,fe,w.state.transmissionRenderTarget[M.id]),Te.needsLights&&Te.lightProbeGrid){const Ct=Te.lightProbeGrid;kt.probesSH.value=Ct.texture,kt.probesMin.value.copy(Ct.boundingBox.min),kt.probesMax.value.copy(Ct.boundingBox.max),kt.probesResolution.value.copy(Ct.resolution)}il.upload(L,yh(Te),kt,$)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(il.upload(L,yh(Te),kt,$),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&At.setValue(L,"center",k.center),At.setValue(L,"modelViewMatrix",k.modelViewMatrix),At.setValue(L,"normalMatrix",k.normalMatrix),At.setValue(L,"modelMatrix",k.matrixWorld),B.uniformsGroups!==void 0){const Ct=B.uniformsGroups;for(let ji=0,na=Ct.length;ji<na;ji++){const bh=Ct[ji];te.update(bh,Un),te.bind(bh,Un)}}return Un}function Ex(M,N){M.ambientLightColor.needsUpdate=N,M.lightProbe.needsUpdate=N,M.directionalLights.needsUpdate=N,M.directionalLightShadows.needsUpdate=N,M.pointLights.needsUpdate=N,M.pointLightShadows.needsUpdate=N,M.spotLights.needsUpdate=N,M.spotLightShadows.needsUpdate=N,M.rectAreaLights.needsUpdate=N,M.hemisphereLights.needsUpdate=N}function wx(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(M,N,G){const B=H.get(M);B.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),H.get(M.texture).__webglTexture=N,H.get(M.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:G,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,N){const G=H.get(M);G.__webglFramebuffer=N,G.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(M,N=0,G=0){W=M,X=N,U=G;let B=null,k=!1,Ee=!1;if(M){const Me=H.get(M);if(Me.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(L.FRAMEBUFFER,Me.__webglFramebuffer),de.copy(M.viewport),Ae.copy(M.scissor),at=M.scissorTest,y.viewport(de),y.scissor(Ae),y.setScissorTest(at),Q=-1;return}else if(Me.__webglFramebuffer===void 0)$.setupRenderTarget(M);else if(Me.__hasExternalTextures)$.rebindTextures(M,H.get(M.texture).__webglTexture,H.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const nt=M.depthTexture;if(Me.__boundDepthTexture!==nt){if(nt!==null&&H.has(nt)&&(M.width!==nt.image.width||M.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$.setupDepthRenderbuffer(M)}}const Ie=M.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ee=!0);const Ue=H.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[N])?B=Ue[N][G]:B=Ue[N],k=!0):M.samples>0&&$.useMultisampledRTT(M)===!1?B=H.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?B=Ue[G]:B=Ue,de.copy(M.viewport),Ae.copy(M.scissor),at=M.scissorTest}else de.copy(Ve).multiplyScalar(ae).floor(),Ae.copy(mt).multiplyScalar(ae).floor(),at=je;if(G!==0&&(B=q),y.bindFramebuffer(L.FRAMEBUFFER,B)&&y.drawBuffers(M,B),y.viewport(de),y.scissor(Ae),y.setScissorTest(at),k){const Me=H.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+N,Me.__webglTexture,G)}else if(Ee){const Me=N;for(let Ie=0;Ie<M.textures.length;Ie++){const Ue=H.get(M.textures[Ie]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ie,Ue.__webglTexture,G,Me)}}else if(M!==null&&G!==0){const Me=H.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Me.__webglTexture,G)}Q=-1},this.readRenderTargetPixels=function(M,N,G,B,k,Ee,Ce,Me=0){if(!(M&&M.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=H.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie){y.bindFramebuffer(L.FRAMEBUFFER,Ie);try{const Ue=M.textures[Me],nt=Ue.format,st=Ue.type;if(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),!T.textureFormatReadable(nt)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!T.textureTypeReadable(st)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=M.width-B&&G>=0&&G<=M.height-k&&L.readPixels(N,G,B,k,xe.convert(nt),xe.convert(st),Ee)}finally{const Ue=W!==null?H.get(W).__webglFramebuffer:null;y.bindFramebuffer(L.FRAMEBUFFER,Ue)}}},this.readRenderTargetPixelsAsync=async function(M,N,G,B,k,Ee,Ce,Me=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=H.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ce!==void 0&&(Ie=Ie[Ce]),Ie)if(N>=0&&N<=M.width-B&&G>=0&&G<=M.height-k){y.bindFramebuffer(L.FRAMEBUFFER,Ie);const Ue=M.textures[Me],nt=Ue.format,st=Ue.type;if(M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+Me),!T.textureFormatReadable(nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!T.textureTypeReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Oe=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.bufferData(L.PIXEL_PACK_BUFFER,Ee.byteLength,L.STREAM_READ),L.readPixels(N,G,B,k,xe.convert(nt),xe.convert(st),0);const St=W!==null?H.get(W).__webglFramebuffer:null;y.bindFramebuffer(L.FRAMEBUFFER,St);const Bt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await s_(L,Bt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Oe),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ee),L.deleteBuffer(Oe),L.deleteSync(Bt),Ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,N=null,G=0){const B=Math.pow(2,-G),k=Math.floor(M.image.width*B),Ee=Math.floor(M.image.height*B),Ce=N!==null?N.x:0,Me=N!==null?N.y:0;$.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Ce,Me,k,Ee),y.unbindTexture()},this.copyTextureToTexture=function(M,N,G=null,B=null,k=0,Ee=0){let Ce,Me,Ie,Ue,nt,st,Oe,St,Bt;const Ft=M.isCompressedTexture?M.mipmaps[Ee]:M.image;if(G!==null)Ce=G.max.x-G.min.x,Me=G.max.y-G.min.y,Ie=G.isBox3?G.max.z-G.min.z:1,Ue=G.min.x,nt=G.min.y,st=G.isBox3?G.min.z:0;else{const kt=Math.pow(2,-k);Ce=Math.floor(Ft.width*kt),Me=Math.floor(Ft.height*kt),M.isDataArrayTexture?Ie=Ft.depth:M.isData3DTexture?Ie=Math.floor(Ft.depth*kt):Ie=1,Ue=0,nt=0,st=0}B!==null?(Oe=B.x,St=B.y,Bt=B.z):(Oe=0,St=0,Bt=0);const wt=xe.convert(N.format),nn=xe.convert(N.type);let Te;N.isData3DTexture?($.setTexture3D(N,0),Te=L.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?($.setTexture2DArray(N,0),Te=L.TEXTURE_2D_ARRAY):($.setTexture2D(N,0),Te=L.TEXTURE_2D),y.activeTexture(L.TEXTURE0),y.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,N.flipY),y.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),y.pixelStorei(L.UNPACK_ALIGNMENT,N.unpackAlignment);const wn=y.getParameter(L.UNPACK_ROW_LENGTH),ht=y.getParameter(L.UNPACK_IMAGE_HEIGHT),Un=y.getParameter(L.UNPACK_SKIP_PIXELS),di=y.getParameter(L.UNPACK_SKIP_ROWS),Zi=y.getParameter(L.UNPACK_SKIP_IMAGES);y.pixelStorei(L.UNPACK_ROW_LENGTH,Ft.width),y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ft.height),y.pixelStorei(L.UNPACK_SKIP_PIXELS,Ue),y.pixelStorei(L.UNPACK_SKIP_ROWS,nt),y.pixelStorei(L.UNPACK_SKIP_IMAGES,st);const ta=M.isDataArrayTexture||M.isData3DTexture,At=N.isDataArrayTexture||N.isData3DTexture;if(M.isDepthTexture){const kt=H.get(M),Ki=H.get(N),Ct=H.get(kt.__renderTarget),ji=H.get(Ki.__renderTarget);y.bindFramebuffer(L.READ_FRAMEBUFFER,Ct.__webglFramebuffer),y.bindFramebuffer(L.DRAW_FRAMEBUFFER,ji.__webglFramebuffer);for(let na=0;na<Ie;na++)ta&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,H.get(M).__webglTexture,k,st+na),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,H.get(N).__webglTexture,Ee,Bt+na)),L.blitFramebuffer(Ue,nt,Ce,Me,Oe,St,Ce,Me,L.DEPTH_BUFFER_BIT,L.NEAREST);y.bindFramebuffer(L.READ_FRAMEBUFFER,null),y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(k!==0||M.isRenderTargetTexture||H.has(M)){const kt=H.get(M),Ki=H.get(N);y.bindFramebuffer(L.READ_FRAMEBUFFER,Z),y.bindFramebuffer(L.DRAW_FRAMEBUFFER,O);for(let Ct=0;Ct<Ie;Ct++)ta?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,k,st+Ct):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,k),At?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ki.__webglTexture,Ee,Bt+Ct):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ki.__webglTexture,Ee),k!==0?L.blitFramebuffer(Ue,nt,Ce,Me,Oe,St,Ce,Me,L.COLOR_BUFFER_BIT,L.NEAREST):At?L.copyTexSubImage3D(Te,Ee,Oe,St,Bt+Ct,Ue,nt,Ce,Me):L.copyTexSubImage2D(Te,Ee,Oe,St,Ue,nt,Ce,Me);y.bindFramebuffer(L.READ_FRAMEBUFFER,null),y.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else At?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Te,Ee,Oe,St,Bt,Ce,Me,Ie,wt,nn,Ft.data):N.isCompressedArrayTexture?L.compressedTexSubImage3D(Te,Ee,Oe,St,Bt,Ce,Me,Ie,wt,Ft.data):L.texSubImage3D(Te,Ee,Oe,St,Bt,Ce,Me,Ie,wt,nn,Ft):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Ee,Oe,St,Ce,Me,wt,nn,Ft.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Ee,Oe,St,Ft.width,Ft.height,wt,Ft.data):L.texSubImage2D(L.TEXTURE_2D,Ee,Oe,St,Ce,Me,wt,nn,Ft);y.pixelStorei(L.UNPACK_ROW_LENGTH,wn),y.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ht),y.pixelStorei(L.UNPACK_SKIP_PIXELS,Un),y.pixelStorei(L.UNPACK_SKIP_ROWS,di),y.pixelStorei(L.UNPACK_SKIP_IMAGES,Zi),Ee===0&&N.generateMipmaps&&L.generateMipmap(Te),y.unbindTexture()},this.initRenderTarget=function(M){H.get(M).__webglFramebuffer===void 0&&$.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?$.setTextureCube(M,0):M.isData3DTexture?$.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?$.setTexture2DArray(M,0):$.setTexture2D(M,0),y.unbindTexture()},this.resetState=function(){X=0,U=0,W=null,y.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}function Vl(n,e){return Math.max(0,Math.min(n/2,e/2))}function yf(n,e,t=24){const i=n/2,r=Vl(n,e),a=e/2-r;if(i<=0||r<=0)return[];const s=(i*i+r*r)/(2*r),o=a+r-s,l=Math.atan2(a-o,i),c=Math.max(4,Math.round(t));return Array.from({length:c+1},(u,d)=>{const f=Math.PI-l+(l*2-Math.PI)*(d/c);return{y:Math.cos(f)*s,z:o+Math.sin(f)*s}})}function bd(n,e,t=24){const i=yf(n,e,t);return i.length===0?[]:[{y:-n/2,z:-e/2},...i,{y:n/2,z:-e/2}]}const VE=1,WE=12;function Hr(n){return Number.isFinite(n)?Math.min(WE,Math.max(VE,Math.round(n))):1}function Sf(n){return n==="top"||n==="both"}function Wl(n){return n==="bottom"||n==="both"}function vl(n,e,t){const i=Hr(n);return(i+1)*e+i*t}function $s(n,e,t){const i=Hr(e);return Math.max(0,(n-i*t)/(i+1))}function bf(n,e,t,i=1){const r=Hr(t.archCount),a=Math.min(Math.max(i,t.pierThickness),$s(n,r,i)),s=Sf(t.supports)?Math.max(0,t.topSupportHeight):0,o=Wl(t.supports)?Math.max(0,t.bottomSupportHeight):0,l=Math.max(i*2,e-s-o),c=Math.max(i,l-a),u=Math.max(i,(n-(r+1)*a)/r),d=-e/2+o;return Array.from({length:r},(f,h)=>({index:h,centerY:-n/2+a+u/2+h*(u+a),centerZ:d+c/2,width:u,height:c,rise:Vl(u,c)}))}function Og(n,e,t,i=1){const r=bf(n,e,t,i),a=[{y:-n/2,z:-e/2},{y:n/2,z:-e/2},{y:n/2,z:e/2},{y:-n/2,z:e/2}];if(Wl(t.supports))return[{points:a,hole:!1},...r.map(o=>({hole:!0,points:bd(o.width,o.height).map(l=>({y:o.centerY+l.y,z:o.centerZ+l.z}))}))];const s=[a[0],a[3],a[2],a[1]];for(let o=r.length-1;o>=0;o-=1){const l=r[o],c=bd(l.width,l.height);for(let u=c.length-1;u>=0;u-=1){const d=c[u];s.push({y:l.centerY+d.y,z:l.centerZ+d.z})}}return[{points:s,hole:!1}]}function XE(n,e){const t=Hr(e.archCount);return Math.max(e.pierThickness,(n-e.pierThickness)/t)}function $E(n,e,t,i,r){const a=Hr(t.archCount);if(!i)return{width:Math.max(vl(a,t.pierThickness,r),e),archCount:a};const s=XE(n,t),o=Math.round((e-n)/s),l=Hr(a+o);return{width:Math.max(vl(l,t.pierThickness,r),n+(l-a)*s),archCount:l}}function zp(n,e,t,i,r){const a=t>0&&Sf(i.supports),s=t<0&&Wl(i.supports);if(!a&&!s)return{height:e,parameters:{...i}};const o=e-n,l=a?"topSupportHeight":"bottomSupportHeight",c=Math.max(r,i[l]+o);return{height:n+c-i[l],parameters:{...i,[l]:c}}}const Fp={type:"change"},Mf={type:"start"},Bg={type:"end"},Bo=new kl,Op=new rr,YE=Math.cos(70*gt.DEG2RAD),Vt=new E,xn=2*Math.PI,bt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Jc=1e-6;class qE extends $y{constructor(e,t=null){super(e,t),this.state=bt.NONE,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ta.ROTATE,MIDDLE:Ta.DOLLY,RIGHT:Ta.PAN},this.touches={ONE:Ma.ROTATE,TWO:Ma.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new ii,this._lastTargetPosition=new E,this._quat=new ii().setFromUnitVectors(e.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new cp,this._sphericalDelta=new cp,this._scale=1,this._panOffset=new E,this._rotateStart=new ne,this._rotateEnd=new ne,this._rotateDelta=new ne,this._panStart=new ne,this._panEnd=new ne,this._panDelta=new ne,this._dollyStart=new ne,this._dollyEnd=new ne,this._dollyDelta=new ne,this._dollyDirection=new E,this._mouse=new ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=KE.bind(this),this._onPointerDown=ZE.bind(this),this._onPointerUp=jE.bind(this),this._onContextMenu=rw.bind(this),this._onMouseWheel=ew.bind(this),this._onKeyDown=tw.bind(this),this._onTouchStart=nw.bind(this),this._onTouchMove=iw.bind(this),this._onMouseDown=JE.bind(this),this._onMouseMove=QE.bind(this),this._interceptControlDown=aw.bind(this),this._interceptControlUp=sw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction=""}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Fp),this.update(),this.state=bt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;Vt.copy(t).sub(this.target),Vt.applyQuaternion(this._quat),this._spherical.setFromVector3(Vt),this.autoRotate&&this.state===bt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=xn:i>Math.PI&&(i-=xn),r<-Math.PI?r+=xn:r>Math.PI&&(r-=xn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const s=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=s!=this._spherical.radius}if(Vt.setFromSpherical(this._spherical),Vt.applyQuaternion(this._quatInverse),t.copy(this.target).add(Vt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let s=null;if(this.object.isPerspectiveCamera){const o=Vt.length();s=this._clampDistance(o*this._scale);const l=o-s;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new E(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),s=Vt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;s!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(s).add(this.object.position):(Bo.origin.copy(this.object.position),Bo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Bo.direction))<YE?this.object.lookAt(this.target):(Op.setFromNormalAndCoplanarPoint(this.object.up,this.target),Bo.intersectPlane(Op,this.target))))}else if(this.object.isOrthographicCamera){const s=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),s!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>Jc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Jc||this._lastTargetPosition.distanceToSquared(this.target)>Jc?(this.dispatchEvent(Fp),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?xn/60*this.autoRotateSpeed*e:xn/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){Vt.setFromMatrixColumn(t,0),Vt.multiplyScalar(-e),this._panOffset.add(Vt)}_panUp(e,t){this.screenSpacePanning===!0?Vt.setFromMatrixColumn(t,1):(Vt.setFromMatrixColumn(t,0),Vt.crossVectors(this.object.up,Vt)),Vt.multiplyScalar(e),this._panOffset.add(Vt)}_pan(e,t){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Vt.copy(r).sub(this.target);let a=Vt.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*a/i.clientHeight,this.object.matrix),this._panUp(2*t*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,a=t-i.top,s=i.width,o=i.height;this._mouse.x=r/s*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-xn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),a=.5*(e.pageY+i.y);this._rotateEnd.set(r,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(xn*this._rotateDelta.x/t.clientHeight),this._rotateUp(xn*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),i=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),i=e.pageX-t.x,r=e.pageY-t.y,a=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const s=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(s,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ne,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function ZE(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function KE(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function jE(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Bg),this.state=bt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function JE(n){let e;switch(n.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ta.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=bt.DOLLY;break;case Ta.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}break;case Ta.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=bt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=bt.PAN}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Mf)}function QE(n){switch(this.state){case bt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case bt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case bt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ew(n){this.enabled===!1||this.enableZoom===!1||this.state!==bt.NONE||(n.preventDefault(),this.dispatchEvent(Mf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(Bg))}function tw(n){this.enabled!==!1&&this._handleKeyDown(n)}function nw(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ma.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(n),this.state=bt.TOUCH_ROTATE;break;case Ma.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(n),this.state=bt.TOUCH_PAN;break;default:this.state=bt.NONE}break;case 2:switch(this.touches.TWO){case Ma.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=bt.TOUCH_DOLLY_PAN;break;case Ma.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=bt.TOUCH_DOLLY_ROTATE;break;default:this.state=bt.NONE}break;default:this.state=bt.NONE}this.state!==bt.NONE&&this.dispatchEvent(Mf)}function iw(n){switch(this._trackPointer(n),this.state){case bt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case bt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case bt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case bt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=bt.NONE}}function rw(n){this.enabled!==!1&&n.preventDefault()}function aw(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function sw(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Md(n,e){(e==null||e>n.length)&&(e=n.length);for(var t=0,i=Array(e);t<e;t++)i[t]=n[t];return i}function ow(n){if(Array.isArray(n))return n}function lw(n){if(Array.isArray(n))return Md(n)}function cw(n,e){if(!(n instanceof e))throw new TypeError("Cannot call a class as a function")}function uw(n,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(n,kg(i.key),i)}}function dw(n,e,t){return e&&uw(n.prototype,e),Object.defineProperty(n,"prototype",{writable:!1}),n}function rl(n,e){var t=typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(!t){if(Array.isArray(n)||(t=Ef(n))||e){t&&(n=t);var i=0,r=function(){};return{s:r,n:function(){return i>=n.length?{done:!0}:{done:!1,value:n[i++]}},e:function(l){throw l},f:r}}throw new TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a,s=!0,o=!1;return{s:function(){t=t.call(n)},n:function(){var l=t.next();return s=l.done,l},e:function(l){o=!0,a=l},f:function(){try{s||t.return==null||t.return()}finally{if(o)throw a}}}}function He(n,e,t){return(e=kg(e))in n?Object.defineProperty(n,e,{value:t,enumerable:!0,configurable:!0,writable:!0}):n[e]=t,n}function fw(n){if(typeof Symbol<"u"&&n[Symbol.iterator]!=null||n["@@iterator"]!=null)return Array.from(n)}function hw(n,e){var t=n==null?null:typeof Symbol<"u"&&n[Symbol.iterator]||n["@@iterator"];if(t!=null){var i,r,a,s,o=[],l=!0,c=!1;try{if(a=(t=t.call(n)).next,e===0){if(Object(t)!==t)return;l=!1}else for(;!(l=(i=a.call(t)).done)&&(o.push(i.value),o.length!==e);l=!0);}catch(u){c=!0,r=u}finally{try{if(!l&&t.return!=null&&(s=t.return(),Object(s)!==s))return}finally{if(c)throw r}}return o}}function pw(){throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function mw(){throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}function Bp(n,e){var t=Object.keys(n);if(Object.getOwnPropertySymbols){var i=Object.getOwnPropertySymbols(n);e&&(i=i.filter(function(r){return Object.getOwnPropertyDescriptor(n,r).enumerable})),t.push.apply(t,i)}return t}function oe(n){for(var e=1;e<arguments.length;e++){var t=arguments[e]!=null?arguments[e]:{};e%2?Bp(Object(t),!0).forEach(function(i){He(n,i,t[i])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(t)):Bp(Object(t)).forEach(function(i){Object.defineProperty(n,i,Object.getOwnPropertyDescriptor(t,i))})}return n}function Xl(n,e){return ow(n)||hw(n,e)||Ef(n,e)||pw()}function ai(n){return lw(n)||fw(n)||Ef(n)||mw()}function gw(n,e){if(typeof n!="object"||!n)return n;var t=n[Symbol.toPrimitive];if(t!==void 0){var i=t.call(n,e);if(typeof i!="object")return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return(e==="string"?String:Number)(n)}function kg(n){var e=gw(n,"string");return typeof e=="symbol"?e:e+""}function xl(n){"@babel/helpers - typeof";return xl=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(e){return typeof e}:function(e){return e&&typeof Symbol=="function"&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},xl(n)}function Ef(n,e){if(n){if(typeof n=="string")return Md(n,e);var t={}.toString.call(n).slice(8,-1);return t==="Object"&&n.constructor&&(t=n.constructor.name),t==="Map"||t==="Set"?Array.from(n):t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)?Md(n,e):void 0}}var kp=function(){},wf={},Hg={},Gg=null,Vg={mark:kp,measure:kp};try{typeof window<"u"&&(wf=window),typeof document<"u"&&(Hg=document),typeof MutationObserver<"u"&&(Gg=MutationObserver),typeof performance<"u"&&(Vg=performance)}catch{}var vw=wf.navigator||{},Hp=vw.userAgent,Gp=Hp===void 0?"":Hp,cr=wf,It=Hg,Vp=Gg,ko=Vg;cr.document;var qi=!!It.documentElement&&!!It.head&&typeof It.addEventListener=="function"&&typeof It.createElement=="function",Wg=~Gp.indexOf("MSIE")||~Gp.indexOf("Trident/"),Ho,xw=/fa(k|kd|s|r|l|t|d|dr|dl|dt|b|slr|slpr|wsb|tl|ns|nds|es|gt|jr|jfr|jdr|usb|ufsb|udsb|cr|ss|sr|sl|st|sds|sdr|sdl|sdt|sldr|slpdr|pr|ms|vs)?[\-\ ]/,_w=/Font ?Awesome ?([567 ]*)(Solid|Regular|Light|Thin|Duotone|Brands|Free|Pro|Sharp Duotone|Sharp|Kit|Notdog Duo|Notdog|Chisel|Etch|Graphite|Thumbprint|Jelly Fill|Jelly Duo|Jelly|Utility|Utility Fill|Utility Duo|Slab Press|Slab|Slab Duo|Slab Press Duo|Pixel|Mosaic|Vellum|Whiteboard)?.*/i,Xg={classic:{fa:"solid",fas:"solid","fa-solid":"solid",far:"regular","fa-regular":"regular",fal:"light","fa-light":"light",fat:"thin","fa-thin":"thin",fab:"brands","fa-brands":"brands"},duotone:{fa:"solid",fad:"solid","fa-solid":"solid","fa-duotone":"solid",fadr:"regular","fa-regular":"regular",fadl:"light","fa-light":"light",fadt:"thin","fa-thin":"thin"},sharp:{fa:"solid",fass:"solid","fa-solid":"solid",fasr:"regular","fa-regular":"regular",fasl:"light","fa-light":"light",fast:"thin","fa-thin":"thin"},"sharp-duotone":{fa:"solid",fasds:"solid","fa-solid":"solid",fasdr:"regular","fa-regular":"regular",fasdl:"light","fa-light":"light",fasdt:"thin","fa-thin":"thin"},slab:{"fa-regular":"regular",faslr:"regular"},"slab-press":{"fa-regular":"regular",faslpr:"regular"},"slab-duo":{"fa-regular":"regular",fasldr:"regular"},"slab-press-duo":{"fa-regular":"regular",faslpdr:"regular"},thumbprint:{"fa-light":"light",fatl:"light"},vellum:{"fa-solid":"solid",favs:"solid"},pixel:{"fa-regular":"regular",fapr:"regular"},mosaic:{"fa-solid":"solid",fams:"solid"},whiteboard:{"fa-semibold":"semibold",fawsb:"semibold"},notdog:{"fa-solid":"solid",fans:"solid"},"notdog-duo":{"fa-solid":"solid",fands:"solid"},etch:{"fa-solid":"solid",faes:"solid"},graphite:{"fa-thin":"thin",fagt:"thin"},jelly:{"fa-regular":"regular",fajr:"regular"},"jelly-fill":{"fa-regular":"regular",fajfr:"regular"},"jelly-duo":{"fa-regular":"regular",fajdr:"regular"},chisel:{"fa-regular":"regular",facr:"regular"},utility:{"fa-semibold":"semibold",fausb:"semibold"},"utility-duo":{"fa-semibold":"semibold",faudsb:"semibold"},"utility-fill":{"fa-semibold":"semibold",faufsb:"semibold"}},yw={GROUP:"duotone-group",PRIMARY:"primary",SECONDARY:"secondary"},$g=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],en="classic",Ys="duotone",Yg="sharp",qg="sharp-duotone",Zg="chisel",Kg="etch",jg="graphite",Jg="jelly",Qg="jelly-duo",e0="jelly-fill",t0="mosaic",n0="notdog",i0="notdog-duo",r0="pixel",a0="slab",s0="slab-duo",o0="slab-press",l0="slab-press-duo",c0="thumbprint",u0="utility",d0="utility-duo",f0="utility-fill",h0="vellum",p0="whiteboard",Sw="Classic",bw="Duotone",Mw="Sharp",Ew="Sharp Duotone",ww="Chisel",Aw="Etch",Tw="Graphite",Cw="Jelly",Rw="Jelly Duo",Pw="Jelly Fill",Iw="Mosaic",Lw="Notdog",Dw="Notdog Duo",Nw="Pixel",Uw="Slab",zw="Slab Duo",Fw="Slab Press",Ow="Slab Press Duo",Bw="Thumbprint",kw="Utility",Hw="Utility Duo",Gw="Utility Fill",Vw="Vellum",Ww="Whiteboard",m0=[en,Ys,Yg,qg,Zg,Kg,jg,Jg,Qg,e0,t0,n0,i0,r0,a0,s0,o0,l0,c0,u0,d0,f0,h0,p0];Ho={},He(He(He(He(He(He(He(He(He(He(Ho,en,Sw),Ys,bw),Yg,Mw),qg,Ew),Zg,ww),Kg,Aw),jg,Tw),Jg,Cw),Qg,Rw),e0,Pw),He(He(He(He(He(He(He(He(He(He(Ho,t0,Iw),n0,Lw),i0,Dw),r0,Nw),a0,Uw),s0,zw),o0,Fw),l0,Ow),c0,Bw),u0,kw),He(He(He(He(Ho,d0,Hw),f0,Gw),h0,Vw),p0,Ww);var Xw={classic:{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},duotone:{900:"fad",400:"fadr",300:"fadl",100:"fadt"},sharp:{900:"fass",400:"fasr",300:"fasl",100:"fast"},"sharp-duotone":{900:"fasds",400:"fasdr",300:"fasdl",100:"fasdt"},slab:{400:"faslr"},"slab-press":{400:"faslpr"},"slab-duo":{400:"fasldr"},"slab-press-duo":{400:"faslpdr"},vellum:{900:"favs"},mosaic:{900:"fams"},pixel:{400:"fapr"},whiteboard:{600:"fawsb"},thumbprint:{300:"fatl"},notdog:{900:"fans"},"notdog-duo":{900:"fands"},etch:{900:"faes"},graphite:{100:"fagt"},chisel:{400:"facr"},jelly:{400:"fajr"},"jelly-fill":{400:"fajfr"},"jelly-duo":{400:"fajdr"},utility:{600:"fausb"},"utility-duo":{600:"faudsb"},"utility-fill":{600:"faufsb"}},$w={"Font Awesome 7 Free":{900:"fas",400:"far"},"Font Awesome 7 Pro":{900:"fas",400:"far",normal:"far",300:"fal",100:"fat"},"Font Awesome 7 Brands":{400:"fab",normal:"fab"},"Font Awesome 7 Duotone":{900:"fad",400:"fadr",normal:"fadr",300:"fadl",100:"fadt"},"Font Awesome 7 Sharp":{900:"fass",400:"fasr",normal:"fasr",300:"fasl",100:"fast"},"Font Awesome 7 Sharp Duotone":{900:"fasds",400:"fasdr",normal:"fasdr",300:"fasdl",100:"fasdt"},"Font Awesome 7 Jelly":{400:"fajr",normal:"fajr"},"Font Awesome 7 Jelly Fill":{400:"fajfr",normal:"fajfr"},"Font Awesome 7 Jelly Duo":{400:"fajdr",normal:"fajdr"},"Font Awesome 7 Slab":{400:"faslr",normal:"faslr"},"Font Awesome 7 Slab Press":{400:"faslpr",normal:"faslpr"},"Font Awesome 7 Slab Duo":{400:"fasldr",normal:"fasldr"},"Font Awesome 7 Slab Press Duo":{400:"faslpdr",normal:"faslpdr"},"Font Awesome 7 Pixel":{400:"fapr",normal:"fapr"},"Font Awesome 7 Mosaic":{900:"fams",normal:"fams"},"Font Awesome 7 Vellum":{900:"favs",normal:"favs"},"Font Awesome 7 Thumbprint":{300:"fatl",normal:"fatl"},"Font Awesome 7 Notdog":{900:"fans",normal:"fans"},"Font Awesome 7 Notdog Duo":{900:"fands",normal:"fands"},"Font Awesome 7 Etch":{900:"faes",normal:"faes"},"Font Awesome 7 Graphite":{100:"fagt",normal:"fagt"},"Font Awesome 7 Chisel":{400:"facr",normal:"facr"},"Font Awesome 7 Whiteboard":{600:"fawsb",normal:"fawsb"},"Font Awesome 7 Utility":{600:"fausb",normal:"fausb"},"Font Awesome 7 Utility Duo":{600:"faudsb",normal:"faudsb"},"Font Awesome 7 Utility Fill":{600:"faufsb",normal:"faufsb"}},Yw=new Map([["classic",{defaultShortPrefixId:"fas",defaultStyleId:"solid",styleIds:["solid","regular","light","thin","brands"],futureStyleIds:[],defaultFontWeight:900}],["duotone",{defaultShortPrefixId:"fad",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp",{defaultShortPrefixId:"fass",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["sharp-duotone",{defaultShortPrefixId:"fasds",defaultStyleId:"solid",styleIds:["solid","regular","light","thin"],futureStyleIds:[],defaultFontWeight:900}],["chisel",{defaultShortPrefixId:"facr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["etch",{defaultShortPrefixId:"faes",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["graphite",{defaultShortPrefixId:"fagt",defaultStyleId:"thin",styleIds:["thin"],futureStyleIds:[],defaultFontWeight:100}],["jelly",{defaultShortPrefixId:"fajr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-duo",{defaultShortPrefixId:"fajdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["jelly-fill",{defaultShortPrefixId:"fajfr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["mosaic",{defaultShortPrefixId:"fams",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog",{defaultShortPrefixId:"fans",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["notdog-duo",{defaultShortPrefixId:"fands",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["pixel",{defaultShortPrefixId:"fapr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab",{defaultShortPrefixId:"faslr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-duo",{defaultShortPrefixId:"fasldr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press",{defaultShortPrefixId:"faslpr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["slab-press-duo",{defaultShortPrefixId:"faslpdr",defaultStyleId:"regular",styleIds:["regular"],futureStyleIds:[],defaultFontWeight:400}],["thumbprint",{defaultShortPrefixId:"fatl",defaultStyleId:"light",styleIds:["light"],futureStyleIds:[],defaultFontWeight:300}],["utility",{defaultShortPrefixId:"fausb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-duo",{defaultShortPrefixId:"faudsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["utility-fill",{defaultShortPrefixId:"faufsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}],["vellum",{defaultShortPrefixId:"favs",defaultStyleId:"solid",styleIds:["solid"],futureStyleIds:[],defaultFontWeight:900}],["whiteboard",{defaultShortPrefixId:"fawsb",defaultStyleId:"semibold",styleIds:["semibold"],futureStyleIds:[],defaultFontWeight:600}]]),qw={chisel:{regular:"facr"},classic:{brands:"fab",light:"fal",regular:"far",solid:"fas",thin:"fat"},duotone:{light:"fadl",regular:"fadr",solid:"fad",thin:"fadt"},etch:{solid:"faes"},graphite:{thin:"fagt"},jelly:{regular:"fajr"},"jelly-duo":{regular:"fajdr"},"jelly-fill":{regular:"fajfr"},mosaic:{solid:"fams"},notdog:{solid:"fans"},"notdog-duo":{solid:"fands"},pixel:{regular:"fapr"},sharp:{light:"fasl",regular:"fasr",solid:"fass",thin:"fast"},"sharp-duotone":{light:"fasdl",regular:"fasdr",solid:"fasds",thin:"fasdt"},slab:{regular:"faslr"},"slab-duo":{regular:"fasldr"},"slab-press":{regular:"faslpr"},"slab-press-duo":{regular:"faslpdr"},thumbprint:{light:"fatl"},utility:{semibold:"fausb"},"utility-duo":{semibold:"faudsb"},"utility-fill":{semibold:"faufsb"},vellum:{solid:"favs"},whiteboard:{semibold:"fawsb"}},g0=["fak","fa-kit","fakd","fa-kit-duotone"],Wp={kit:{fak:"kit","fa-kit":"kit"},"kit-duotone":{fakd:"kit-duotone","fa-kit-duotone":"kit-duotone"}},Zw=["kit"],Kw="kit",jw="kit-duotone",Jw="Kit",Qw="Kit Duotone";He(He({},Kw,Jw),jw,Qw);var eA={kit:{"fa-kit":"fak"}},tA={"Font Awesome Kit":{400:"fak",normal:"fak"},"Font Awesome Kit Duotone":{400:"fakd",normal:"fakd"}},nA={kit:{fak:"fa-kit"}},Xp={kit:{kit:"fak"},"kit-duotone":{"kit-duotone":"fakd"}},Go,Vo={GROUP:"duotone-group",SWAP_OPACITY:"swap-opacity",PRIMARY:"primary",SECONDARY:"secondary"},iA=["fa-classic","fa-duotone","fa-sharp","fa-sharp-duotone","fa-thumbprint","fa-whiteboard","fa-notdog","fa-notdog-duo","fa-chisel","fa-etch","fa-graphite","fa-jelly","fa-jelly-fill","fa-jelly-duo","fa-slab","fa-slab-press","fa-slab-press-duo","fa-slab-duo","fa-mosaic","fa-pixel","fa-vellum","fa-utility","fa-utility-duo","fa-utility-fill"],rA="classic",aA="duotone",sA="sharp",oA="sharp-duotone",lA="chisel",cA="etch",uA="graphite",dA="jelly",fA="jelly-duo",hA="jelly-fill",pA="mosaic",mA="notdog",gA="notdog-duo",vA="pixel",xA="slab",_A="slab-duo",yA="slab-press",SA="slab-press-duo",bA="thumbprint",MA="utility",EA="utility-duo",wA="utility-fill",AA="vellum",TA="whiteboard",CA="Classic",RA="Duotone",PA="Sharp",IA="Sharp Duotone",LA="Chisel",DA="Etch",NA="Graphite",UA="Jelly",zA="Jelly Duo",FA="Jelly Fill",OA="Mosaic",BA="Notdog",kA="Notdog Duo",HA="Pixel",GA="Slab",VA="Slab Duo",WA="Slab Press",XA="Slab Press Duo",$A="Thumbprint",YA="Utility",qA="Utility Duo",ZA="Utility Fill",KA="Vellum",jA="Whiteboard";Go={},He(He(He(He(He(He(He(He(He(He(Go,rA,CA),aA,RA),sA,PA),oA,IA),lA,LA),cA,DA),uA,NA),dA,UA),fA,zA),hA,FA),He(He(He(He(He(He(He(He(He(He(Go,pA,OA),mA,BA),gA,kA),vA,HA),xA,GA),_A,VA),yA,WA),SA,XA),bA,$A),MA,YA),He(He(He(He(Go,EA,qA),wA,ZA),AA,KA),TA,jA);var JA="kit",QA="kit-duotone",eT="Kit",tT="Kit Duotone";He(He({},JA,eT),QA,tT);var nT={classic:{"fa-brands":"fab","fa-duotone":"fad","fa-light":"fal","fa-regular":"far","fa-solid":"fas","fa-thin":"fat"},duotone:{"fa-regular":"fadr","fa-light":"fadl","fa-thin":"fadt"},sharp:{"fa-solid":"fass","fa-regular":"fasr","fa-light":"fasl","fa-thin":"fast"},"sharp-duotone":{"fa-solid":"fasds","fa-regular":"fasdr","fa-light":"fasdl","fa-thin":"fasdt"},slab:{"fa-regular":"faslr"},"slab-press":{"fa-regular":"faslpr"},"slab-duo":{"fa-regular":"fasldr"},"slab-press-duo":{"fa-regular":"faslpdr"},pixel:{"fa-regular":"fapr"},mosaic:{"fa-solid":"fams"},vellum:{"fa-solid":"favs"},whiteboard:{"fa-semibold":"fawsb"},thumbprint:{"fa-light":"fatl"},notdog:{"fa-solid":"fans"},"notdog-duo":{"fa-solid":"fands"},etch:{"fa-solid":"faes"},graphite:{"fa-thin":"fagt"},jelly:{"fa-regular":"fajr"},"jelly-fill":{"fa-regular":"fajfr"},"jelly-duo":{"fa-regular":"fajdr"},chisel:{"fa-regular":"facr"},utility:{"fa-semibold":"fausb"},"utility-duo":{"fa-semibold":"faudsb"},"utility-fill":{"fa-semibold":"faufsb"}},iT={classic:["fas","far","fal","fat","fad"],duotone:["fadr","fadl","fadt"],sharp:["fass","fasr","fasl","fast"],"sharp-duotone":["fasds","fasdr","fasdl","fasdt"],slab:["faslr"],"slab-press":["faslpr"],"slab-duo":["fasldr"],"slab-press-duo":["faslpdr"],pixel:["fapr"],mosaic:["fams"],vellum:["favs"],whiteboard:["fawsb"],thumbprint:["fatl"],notdog:["fans"],"notdog-duo":["fands"],etch:["faes"],graphite:["fagt"],jelly:["fajr"],"jelly-fill":["fajfr"],"jelly-duo":["fajdr"],chisel:["facr"],utility:["fausb"],"utility-duo":["faudsb"],"utility-fill":["faufsb"]},Ed={classic:{fab:"fa-brands",fad:"fa-duotone",fal:"fa-light",far:"fa-regular",fas:"fa-solid",fat:"fa-thin"},duotone:{fadr:"fa-regular",fadl:"fa-light",fadt:"fa-thin"},sharp:{fass:"fa-solid",fasr:"fa-regular",fasl:"fa-light",fast:"fa-thin"},"sharp-duotone":{fasds:"fa-solid",fasdr:"fa-regular",fasdl:"fa-light",fasdt:"fa-thin"},slab:{faslr:"fa-regular"},"slab-press":{faslpr:"fa-regular"},"slab-duo":{fasldr:"fa-regular"},"slab-press-duo":{faslpdr:"fa-regular"},pixel:{fapr:"fa-regular"},mosaic:{fams:"fa-solid"},vellum:{favs:"fa-solid"},whiteboard:{fawsb:"fa-semibold"},thumbprint:{fatl:"fa-light"},notdog:{fans:"fa-solid"},"notdog-duo":{fands:"fa-solid"},etch:{faes:"fa-solid"},graphite:{fagt:"fa-thin"},jelly:{fajr:"fa-regular"},"jelly-fill":{fajfr:"fa-regular"},"jelly-duo":{fajdr:"fa-regular"},chisel:{facr:"fa-regular"},utility:{fausb:"fa-semibold"},"utility-duo":{faudsb:"fa-semibold"},"utility-fill":{faufsb:"fa-semibold"}},rT=["fa-solid","fa-regular","fa-light","fa-thin","fa-duotone","fa-brands","fa-semibold"],v0=["fa","fas","far","fal","fat","fad","fadr","fadl","fadt","fab","fass","fasr","fasl","fast","fasds","fasdr","fasdl","fasdt","faslr","faslpr","fasldr","faslpdr","fapr","fams","favs","fawsb","fatl","fans","fands","faes","fagt","fajr","fajfr","fajdr","facr","fausb","faudsb","faufsb"].concat(iA,rT),aT=["solid","regular","light","thin","duotone","brands","semibold"],x0=[1,2,3,4,5,6,7,8,9,10],sT=x0.concat([11,12,13,14,15,16,17,18,19,20]),oT=["aw","fw","pull-left","pull-right"],lT=[].concat(ai(Object.keys(iT)),aT,oT,["2xs","xs","sm","lg","xl","2xl","beat","beat-fade","border","bounce","buzz","canvas-square","canvas-roomy","fade","flip-360","flip-both","flip-horizontal","flip-vertical","flip","float","inverse","jello","layers","layers-bottom-left","layers-bottom-right","layers-counter","layers-text","layers-top-left","layers-top-right","li","pull-end","pull-start","pulse","rotate-180","rotate-270","rotate-90","rotate-by","shake","spin-pulse","spin-reverse","spin","spin-snap","spin-snap-4","spin-snap-8","stack-1x","stack-2x","stack","swing","ul","wag","width-auto","width-fixed",Vo.GROUP,Vo.SWAP_OPACITY,Vo.PRIMARY,Vo.SECONDARY]).concat(x0.map(function(n){return"".concat(n,"x")})).concat(sT.map(function(n){return"w-".concat(n)})),cT={"Font Awesome 5 Free":{900:"fas",400:"far"},"Font Awesome 5 Pro":{900:"fas",400:"far",normal:"far",300:"fal"},"Font Awesome 5 Brands":{400:"fab",normal:"fab"},"Font Awesome 5 Duotone":{900:"fad"}},Xi="___FONT_AWESOME___",wd=16,_0="fa",y0="svg-inline--fa",Gr="data-fa-i2svg",Ad="data-fa-pseudo-element",uT="data-fa-pseudo-element-pending",Af="data-prefix",Tf="data-icon",$p="fontawesome-i2svg",dT="async",fT=["HTML","HEAD","STYLE","SCRIPT"],S0=["::before","::after",":before",":after"],b0=(function(){try{return!0}catch{return!1}})();function qs(n){return new Proxy(n,{get:function(t,i){return i in t?t[i]:t[en]}})}var M0=oe({},Xg);M0[en]=oe(oe(oe(oe({},{"fa-duotone":"duotone"}),Xg[en]),Wp.kit),Wp["kit-duotone"]);var hT=qs(M0),Td=oe({},qw);Td[en]=oe(oe(oe(oe({},{duotone:"fad"}),Td[en]),Xp.kit),Xp["kit-duotone"]);var Yp=qs(Td),Cd=oe({},Ed);Cd[en]=oe(oe({},Cd[en]),nA.kit);var Cf=qs(Cd),Rd=oe({},nT);Rd[en]=oe(oe({},Rd[en]),eA.kit);qs(Rd);var pT=xw,E0="fa-layers-text",mT=_w,gT=oe({},Xw);qs(gT);var vT=["class","data-prefix","data-icon","data-fa-transform","data-fa-mask"],Qc=yw,xT=[].concat(ai(Zw),ai(lT)),Ss=cr.FontAwesomeConfig||{};function _T(n){var e=It.querySelector("script["+n+"]");if(e)return e.getAttribute(n)}function yT(n){return n===""?!0:n==="false"?!1:n==="true"?!0:n}if(It&&typeof It.querySelector=="function"){var ST=[["data-family-prefix","familyPrefix"],["data-css-prefix","cssPrefix"],["data-family-default","familyDefault"],["data-style-default","styleDefault"],["data-replacement-class","replacementClass"],["data-auto-replace-svg","autoReplaceSvg"],["data-auto-add-css","autoAddCss"],["data-search-pseudo-elements","searchPseudoElements"],["data-search-pseudo-elements-warnings","searchPseudoElementsWarnings"],["data-search-pseudo-elements-full-scan","searchPseudoElementsFullScan"],["data-observe-mutations","observeMutations"],["data-mutate-approach","mutateApproach"],["data-keep-original-source","keepOriginalSource"],["data-measure-performance","measurePerformance"],["data-show-missing-icons","showMissingIcons"]];ST.forEach(function(n){var e=Xl(n,2),t=e[0],i=e[1],r=yT(_T(t));r!=null&&(Ss[i]=r)})}var w0={styleDefault:"solid",familyDefault:en,cssPrefix:_0,replacementClass:y0,autoReplaceSvg:!0,autoAddCss:!0,searchPseudoElements:!1,searchPseudoElementsWarnings:!0,searchPseudoElementsFullScan:!1,observeMutations:!0,mutateApproach:"async",keepOriginalSource:!0,measurePerformance:!1,showMissingIcons:!0};Ss.familyPrefix&&(Ss.cssPrefix=Ss.familyPrefix);var Ga=oe(oe({},w0),Ss);Ga.autoReplaceSvg||(Ga.observeMutations=!1);var Be={};Object.keys(w0).forEach(function(n){Object.defineProperty(Be,n,{enumerable:!0,set:function(t){Ga[n]=t,bs.forEach(function(i){return i(Be)})},get:function(){return Ga[n]}})});Object.defineProperty(Be,"familyPrefix",{enumerable:!0,set:function(e){Ga.cssPrefix=e,bs.forEach(function(t){return t(Be)})},get:function(){return Ga.cssPrefix}});cr.FontAwesomeConfig=Be;var bs=[];function bT(n){return bs.push(n),function(){bs.splice(bs.indexOf(n),1)}}var _a=wd,yi={size:16,x:0,y:0,rotate:0,flipX:!1,flipY:!1};function MT(n){if(!(!n||!qi)){var e=It.createElement("style");e.setAttribute("type","text/css"),e.innerHTML=n;for(var t=It.head.childNodes,i=null,r=t.length-1;r>-1;r--){var a=t[r],s=(a.tagName||"").toUpperCase();["STYLE","LINK"].indexOf(s)>-1&&(i=a)}return It.head.insertBefore(e,i),n}}var ET="0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";function qp(){for(var n=12,e="";n-- >0;)e+=ET[Math.random()*62|0];return e}function Ja(n){for(var e=[],t=(n||[]).length>>>0;t--;)e[t]=n[t];return e}function Rf(n){return n.classList?Ja(n.classList):(n.getAttribute("class")||"").split(" ").filter(function(e){return e})}function A0(n){return"".concat(n).replace(/&/g,"&amp;").replace(/"/g,"&quot;").replace(/'/g,"&#39;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}function wT(n){return Object.keys(n||{}).reduce(function(e,t){return e+"".concat(t,'="').concat(A0(n[t]),'" ')},"").trim()}function $l(n){return Object.keys(n||{}).reduce(function(e,t){return e+"".concat(t,": ").concat(n[t].trim(),";")},"")}function Pf(n){return n.size!==yi.size||n.x!==yi.x||n.y!==yi.y||n.rotate!==yi.rotate||n.flipX||n.flipY}function AT(n){var e=n.transform,t=n.containerWidth,i=n.iconWidth,r={transform:"translate(".concat(t/2," 256)")},a="translate(".concat(e.x*32,", ").concat(e.y*32,") "),s="scale(".concat(e.size/16*(e.flipX?-1:1),", ").concat(e.size/16*(e.flipY?-1:1),") "),o="rotate(".concat(e.rotate," 0 0)"),l={transform:"".concat(a," ").concat(s," ").concat(o)},c={transform:"translate(".concat(i/2*-1," -256)")};return{outer:r,inner:l,path:c}}function TT(n){var e=n.transform,t=n.width,i=t===void 0?wd:t,r=n.height,a=r===void 0?wd:r,s="";return Wg?s+="translate(".concat(e.x/_a-i/2,"em, ").concat(e.y/_a-a/2,"em) "):s+="translate(calc(-50% + ".concat(e.x/_a,"em), calc(-50% + ").concat(e.y/_a,"em)) "),s+="scale(".concat(e.size/_a*(e.flipX?-1:1),", ").concat(e.size/_a*(e.flipY?-1:1),") "),s+="rotate(".concat(e.rotate,"deg) "),s}var CT=`:root, :host {
  --fa-font-solid: normal 900 1em/1 'Font Awesome 7 Free';
  --fa-font-regular: normal 400 1em/1 'Font Awesome 7 Free';
  --fa-font-light: normal 300 1em/1 'Font Awesome 7 Pro';
  --fa-font-thin: normal 100 1em/1 'Font Awesome 7 Pro';
  --fa-font-duotone: normal 900 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-regular: normal 400 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-light: normal 300 1em/1 'Font Awesome 7 Duotone';
  --fa-font-duotone-thin: normal 100 1em/1 'Font Awesome 7 Duotone';
  --fa-font-brands: normal 400 1em/1 'Font Awesome 7 Brands';
  --fa-font-sharp-solid: normal 900 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-regular: normal 400 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-light: normal 300 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-thin: normal 100 1em/1 'Font Awesome 7 Sharp';
  --fa-font-sharp-duotone-solid: normal 900 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-regular: normal 400 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-light: normal 300 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-sharp-duotone-thin: normal 100 1em/1 'Font Awesome 7 Sharp Duotone';
  --fa-font-slab-regular: normal 400 1em/1 'Font Awesome 7 Slab';
  --fa-font-slab-press-regular: normal 400 1em/1 'Font Awesome 7 Slab Press';
  --fa-font-slab-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Duo';
  --fa-font-slab-press-duo-regular: normal 400 1em/1 'Font Awesome 7 Slab Press Duo';
  --fa-font-pixel-regular: normal 400 1em/1 'Font Awesome 7 Pixel';
  --fa-font-mosaic-solid: normal 900 1em/1 'Font Awesome 7 Mosaic';
  --fa-font-vellum-solid: normal 900 1em/1 'Font Awesome 7 Vellum';
  --fa-font-whiteboard-semibold: normal 600 1em/1 'Font Awesome 7 Whiteboard';
  --fa-font-thumbprint-light: normal 300 1em/1 'Font Awesome 7 Thumbprint';
  --fa-font-notdog-solid: normal 900 1em/1 'Font Awesome 7 Notdog';
  --fa-font-notdog-duo-solid: normal 900 1em/1 'Font Awesome 7 Notdog Duo';
  --fa-font-etch-solid: normal 900 1em/1 'Font Awesome 7 Etch';
  --fa-font-graphite-thin: normal 100 1em/1 'Font Awesome 7 Graphite';
  --fa-font-jelly-regular: normal 400 1em/1 'Font Awesome 7 Jelly';
  --fa-font-jelly-fill-regular: normal 400 1em/1 'Font Awesome 7 Jelly Fill';
  --fa-font-jelly-duo-regular: normal 400 1em/1 'Font Awesome 7 Jelly Duo';
  --fa-font-chisel-regular: normal 400 1em/1 'Font Awesome 7 Chisel';
  --fa-font-utility-semibold: normal 600 1em/1 'Font Awesome 7 Utility';
  --fa-font-utility-duo-semibold: normal 600 1em/1 'Font Awesome 7 Utility Duo';
  --fa-font-utility-fill-semibold: normal 600 1em/1 'Font Awesome 7 Utility Fill';
}

.svg-inline--fa {
  box-sizing: content-box;
  display: var(--fa-display, inline-block);
  height: 1em;
  overflow: visible;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.svg-inline--fa.fa-2xs {
  vertical-align: 0.1em;
}
.svg-inline--fa.fa-xs {
  vertical-align: 0em;
}
.svg-inline--fa.fa-sm {
  vertical-align: -0.0714285714em;
}
.svg-inline--fa.fa-lg {
  vertical-align: -0.2em;
}
.svg-inline--fa.fa-xl {
  vertical-align: -0.25em;
}
.svg-inline--fa.fa-2xl {
  vertical-align: -0.3125em;
}
.svg-inline--fa.fa-pull-left,
.svg-inline--fa .fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-pull-right,
.svg-inline--fa .fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}
.svg-inline--fa.fa-li {
  width: var(--fa-li-width, 2em);
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  inset-block-start: 0.25em; /* syncing vertical alignment with Web Font rendering */
}

.fa-layers-counter, .fa-layers-text {
  display: inline-block;
  position: absolute;
  text-align: center;
}

.fa-layers {
  display: inline-block;
  height: 1em;
  position: relative;
  text-align: center;
  vertical-align: -0.125em;
  width: var(--fa-width, 1.25em);
}
.fa-layers .svg-inline--fa {
  inset: 0;
  margin: auto;
  position: absolute;
  transform-origin: center center;
}

.fa-layers-text {
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  transform-origin: center center;
}

.fa-layers-counter {
  background-color: var(--fa-counter-background-color, #ff253a);
  border-radius: var(--fa-counter-border-radius, 1em);
  box-sizing: border-box;
  color: var(--fa-inverse, #fff);
  line-height: var(--fa-counter-line-height, 1);
  max-width: var(--fa-counter-max-width, 5em);
  min-width: var(--fa-counter-min-width, 1.5em);
  overflow: hidden;
  padding: var(--fa-counter-padding, 0.25em 0.5em);
  right: var(--fa-right, 0);
  text-overflow: ellipsis;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-counter-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-bottom-right {
  bottom: var(--fa-bottom, 0);
  right: var(--fa-right, 0);
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom right;
}

.fa-layers-bottom-left {
  bottom: var(--fa-bottom, 0);
  left: var(--fa-left, 0);
  right: auto;
  top: auto;
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: bottom left;
}

.fa-layers-top-right {
  top: var(--fa-top, 0);
  right: var(--fa-right, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top right;
}

.fa-layers-top-left {
  left: var(--fa-left, 0);
  right: auto;
  top: var(--fa-top, 0);
  transform: scale(var(--fa-layers-scale, 0.25));
  transform-origin: top left;
}

.fa-1x {
  font-size: 1em;
}

.fa-2x {
  font-size: 2em;
}

.fa-3x {
  font-size: 3em;
}

.fa-4x {
  font-size: 4em;
}

.fa-5x {
  font-size: 5em;
}

.fa-6x {
  font-size: 6em;
}

.fa-7x {
  font-size: 7em;
}

.fa-8x {
  font-size: 8em;
}

.fa-9x {
  font-size: 9em;
}

.fa-10x {
  font-size: 10em;
}

.fa-2xs {
  font-size: calc(10 / 16 * 1em); /* converts a 10px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 10 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 10 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xs {
  font-size: calc(12 / 16 * 1em); /* converts a 12px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 12 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 12 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-sm {
  font-size: calc(14 / 16 * 1em); /* converts a 14px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 14 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 14 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-lg {
  font-size: calc(20 / 16 * 1em); /* converts a 20px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 20 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 20 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-xl {
  font-size: calc(24 / 16 * 1em); /* converts a 24px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 24 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 24 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-2xl {
  font-size: calc(32 / 16 * 1em); /* converts a 32px size into an em-based value that's relative to the scale's 16px base */
  line-height: calc(1 / 32 * 1em); /* sets the line-height of the icon back to that of it's parent */
  vertical-align: calc((6 / 32 - 0.375) * 1em); /* vertically centers the icon taking into account the surrounding text's descender */
}

.fa-width-auto {
  --fa-width: auto;
}

.fa-fw,
.fa-width-fixed {
  --fa-width: 1.25em;
}

.fa-canvas-square {
  padding-block: 0.125em;
  margin-block-end: -0.125em;
}

.fa-canvas-roomy {
  padding-block: 0.25em;
  padding-inline: 0.125em;
  margin-block-end: -0.25em;
  box-sizing: content-box;
}

.fa-ul {
  list-style-type: none;
  margin-inline-start: var(--fa-li-margin, 2.5em);
  padding-inline-start: 0;
}
.fa-ul > li {
  position: relative;
}

.fa-li {
  inset-inline-start: calc(-1 * var(--fa-li-width, 2em));
  position: absolute;
  text-align: center;
  width: var(--fa-li-width, 2em);
  line-height: inherit;
}

/* Heads Up: Bordered Icons will not be supported in the future!
  - This feature will be deprecated in the next major release of Font Awesome (v8)!
  - You may continue to use it in this version *v7), but it will not be supported in Font Awesome v8.
*/
/* Notes:
* --@{v.$css-prefix}-border-width = 1/16 by default (to render as ~1px based on a 16px default font-size)
* --@{v.$css-prefix}-border-padding =
  ** 3/16 for vertical padding (to give ~2px of vertical whitespace around an icon considering it's vertical alignment)
  ** 4/16 for horizontal padding (to give ~4px of horizontal whitespace around an icon)
*/
.fa-border {
  border-color: var(--fa-border-color, #eee);
  border-radius: var(--fa-border-radius, 0.1em);
  border-style: var(--fa-border-style, solid);
  border-width: var(--fa-border-width, 0.0625em);
  box-sizing: var(--fa-border-box-sizing, content-box);
  padding: var(--fa-border-padding, 0.1875em 0.25em);
}

.fa-pull-left,
.fa-pull-start {
  float: inline-start;
  margin-inline-end: var(--fa-pull-margin, 0.3em);
}

.fa-pull-right,
.fa-pull-end {
  float: inline-end;
  margin-inline-start: var(--fa-pull-margin, 0.3em);
}

.fa-beat {
  animation-name: fa-beat;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-bounce {
  animation-name: fa-bounce;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, cubic-bezier(0.28, 0.84, 0.42, 1));
}

.fa-fade {
  animation-name: fa-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-beat-fade {
  animation-name: fa-beat-fade;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip {
  animation-name: fa-flip;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.5s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-flip-360 {
  animation-name: fa-flip-360;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-shake {
  animation-name: fa-shake;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.75s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
}

.fa-spin {
  animation-name: fa-spin;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-reverse {
  --fa-animation-direction: reverse;
}

.fa-pulse,
.fa-spin-pulse {
  animation-name: fa-spin;
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, steps(8));
}

.fa-spin-snap {
  animation-name: fa-spin-snap;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-4 {
  animation-name: fa-spin-snap-4;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 2.4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-spin-snap-8 {
  animation-name: fa-spin-snap-8;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 4s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-buzz {
  animation-name: fa-buzz;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.6s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, linear);
}

.fa-wag {
  animation-name: fa-wag;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: bottom center;
}

.fa-float {
  animation-name: fa-float;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 3s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-in-out);
  will-change: transform;
}

.fa-swing {
  animation-name: fa-swing;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 1.2s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
  transform-origin: top center;
}

.fa-jello {
  animation-name: fa-jello;
  animation-delay: var(--fa-animation-delay, 0s);
  animation-direction: var(--fa-animation-direction, normal);
  animation-duration: var(--fa-animation-duration, 0.9s);
  animation-iteration-count: var(--fa-animation-iteration-count, infinite);
  animation-timing-function: var(--fa-animation-timing, ease-out);
}

@media (prefers-reduced-motion: reduce) {
  .fa-beat,
  .fa-bounce,
  .fa-fade,
  .fa-beat-fade,
  .fa-flip,
  .fa-flip-360,
  .fa-pulse,
  .fa-shake,
  .fa-spin,
  .fa-spin-pulse,
  .fa-buzz,
  .fa-float,
  .fa-jello,
  .fa-spin-snap,
  .fa-spin-snap-4,
  .fa-spin-snap-8,
  .fa-swing,
  .fa-wag {
    animation: none !important;
    transition: none !important;
  }
}
@keyframes fa-beat {
  0% {
    transform: scale(1);
  }
  25% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  45% {
    transform: scale(calc(1.22 * var(--fa-beat-scale, 1.22)));
  }
  65% {
    transform: scale(calc(1.25 * var(--fa-beat-scale, 1.25)));
  }
  90% {
    transform: scale(1);
  }
}
@keyframes fa-bounce {
  0% {
    transform: scale(1, 1) translateY(0);
    animation-timing-function: var(--fa-animation-timing);
  }
  14% {
    transform: scale(var(--fa-bounce-start-scale-x, 1.06), var(--fa-bounce-start-scale-y, 0.94)) translateY(var(--fa-bounce-anticipation, 3px));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  32% {
    transform: scale(var(--fa-bounce-jump-scale-x, 0.94), var(--fa-bounce-jump-scale-y, 1.12)) translateY(calc(-1 * var(--fa-bounce-height, 0.5em)));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  52% {
    transform: scale(1, 1) translateY(calc(-1 * var(--fa-bounce-height, 0.5em) * 1.1));
    animation-timing-function: cubic-bezier(0.5, 0, 1, 0.5);
  }
  70% {
    transform: scale(var(--fa-bounce-land-scale-x, 1.06), var(--fa-bounce-land-scale-y, 0.92)) translateY(0);
    animation-timing-function: cubic-bezier(0.33, 0.33, 0.66, 1);
  }
  85% {
    transform: scale(0.98, 1.04) translateY(calc(-2px * var(--fa-bounce-rebound, 1)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: scale(1, 1) translateY(0);
  }
}
@keyframes fa-fade {
  0% {
    opacity: 1;
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  40% {
    opacity: var(--fa-fade-opacity, 0.4);
    transform: scale(0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes fa-beat-fade {
  0% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  25% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  45% {
    opacity: 1;
    transform: scale(var(--fa-beat-fade-scale, 1.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  65% {
    opacity: calc(var(--fa-beat-fade-opacity, 0.4) + 0.4);
    transform: scale(var(--fa-beat-fade-scale, 1.28));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  100% {
    opacity: var(--fa-beat-fade-opacity, 0.4);
    transform: scale(1);
  }
}
@keyframes fa-flip {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  35% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: linear;
  }
  65% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.5));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  92% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-flip-360 {
  0% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.4, 1);
  }
  8% {
    transform: perspective(2em) scale(var(--fa-flip-anticipation-scale, 0.95)) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), 0deg);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  50% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * 0.6));
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  80% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), calc(var(--fa-flip-angle, -360deg) * var(--fa-flip-overshoot, 1.04)));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: perspective(2em) scale(1) rotate3d(var(--fa-flip-x, 0), var(--fa-flip-y, 1), var(--fa-flip-z, 0), var(--fa-flip-angle, -360deg));
  }
}
@keyframes fa-shake {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(35deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  20% {
    transform: rotate(-22deg) translateX(-1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  35% {
    transform: rotate(15deg) translateX(1px);
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  50% {
    transform: rotate(-9deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  65% {
    transform: rotate(5deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  78% {
    transform: rotate(-3deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  90% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  12% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  16.67% {
    transform: rotate(60deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  28.67% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  33.33% {
    transform: rotate(120deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  45.33% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  62% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  66.67% {
    transform: rotate(240deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  78.67% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  83.33% {
    transform: rotate(300deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  95.33% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-4 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  15% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  40% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  65% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  90% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-spin-snap-8 {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  9% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  12.5% {
    transform: rotate(45deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  21.5% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  25% {
    transform: rotate(90deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  34% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  37.5% {
    transform: rotate(135deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  46.5% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  50% {
    transform: rotate(180deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  59% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  62.5% {
    transform: rotate(225deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  71.5% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  75% {
    transform: rotate(270deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  84% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  87.5% {
    transform: rotate(315deg);
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  96.5% {
    transform: rotate(360deg);
    animation-timing-function: cubic-bezier(0.8, 0, 1, 1);
  }
  100% {
    transform: rotate(360deg);
  }
}
@keyframes fa-buzz {
  0% {
    transform: translateX(0) rotate(0deg);
    animation-timing-function: cubic-bezier(0.1, 0, 0.9, 1);
  }
  5% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.5deg);
  }
  10% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.5deg);
  }
  15% {
    transform: translateX(var(--fa-buzz-distance, 4px)) rotate(0.3deg);
  }
  20% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px))) rotate(-0.3deg);
  }
  25% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.7)) rotate(0.2deg);
  }
  30% {
    transform: translateX(calc(-1 * var(--fa-buzz-distance, 4px) * 0.7)) rotate(-0.2deg);
  }
  35% {
    transform: translateX(calc(var(--fa-buzz-distance, 4px) * 0.4)) rotate(0.1deg);
  }
  40% {
    transform: translateX(0) rotate(0deg);
  }
  100% {
    transform: translateX(0) rotate(0deg);
  }
}
@keyframes fa-wag {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  12% {
    transform: rotate(var(--fa-wag-angle, 12deg));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  24% {
    transform: rotate(2deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  36% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.85));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  48% {
    transform: rotate(1deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.6, 1);
  }
  58% {
    transform: rotate(calc(var(--fa-wag-angle, 12deg) * 0.6));
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-float {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  15% {
    transform: translateY(calc(-0.4 * var(--fa-float-height, 6px))) translateX(var(--fa-float-drift, 1px)) rotate(var(--fa-float-tilt, 1deg)) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  35% {
    transform: translateY(calc(-1 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-stretch-x, 0.98), var(--fa-float-stretch-y, 1.03));
    animation-timing-function: cubic-bezier(0.5, 0, 0.5, 0);
  }
  50% {
    transform: translateY(calc(-0.92 * var(--fa-float-height, 6px))) translateX(calc(-0.5 * var(--fa-float-drift, 1px))) rotate(calc(-0.5 * var(--fa-float-tilt, 1deg))) scale(0.995, 1.01);
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 0.33);
  }
  70% {
    transform: translateY(calc(-0.3 * var(--fa-float-height, 6px))) translateX(calc(-1 * var(--fa-float-drift, 1px))) rotate(calc(-1 * var(--fa-float-tilt, 1deg))) scale(1, 1);
    animation-timing-function: cubic-bezier(0.33, 0.66, 0.66, 1);
  }
  90% {
    transform: translateY(calc(0.05 * var(--fa-float-height, 6px))) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
    animation-timing-function: cubic-bezier(0.33, 0, 0.66, 1);
  }
  100% {
    transform: translateY(0) translateX(0) rotate(0deg) scale(var(--fa-float-squash-x, 1.02), var(--fa-float-squash-y, 0.98));
  }
}
@keyframes fa-swing {
  0% {
    transform: rotate(0deg);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  8% {
    transform: rotate(var(--fa-swing-angle, 22deg));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  18% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.85));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  28% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.65));
    animation-timing-function: cubic-bezier(0.35, 0, 0.65, 1);
  }
  38% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.45));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: rotate(calc(var(--fa-swing-angle, 22deg) * 0.25));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  56% {
    transform: rotate(calc(-1 * var(--fa-swing-angle, 22deg) * 0.1));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  64% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(0deg);
  }
}
@keyframes fa-jello {
  0% {
    transform: scale(1, 1);
    animation-timing-function: cubic-bezier(0.2, 0, 0.8, 1);
  }
  12% {
    transform: scale(var(--fa-jello-scale-x, 1.15), calc(2 - var(--fa-jello-scale-x, 1.15)));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  24% {
    transform: scale(calc(2 - var(--fa-jello-scale-y, 1.12)), var(--fa-jello-scale-y, 1.12));
    animation-timing-function: cubic-bezier(0.3, 0, 0.7, 1);
  }
  36% {
    transform: scale(calc(1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5), calc(2 - (1 + (var(--fa-jello-scale-x, 1.15) - 1) * 0.5)));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  48% {
    transform: scale(calc(2 - (1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3)), calc(1 + (var(--fa-jello-scale-y, 1.12) - 1) * 0.3));
    animation-timing-function: cubic-bezier(0.4, 0, 0.6, 1);
  }
  58% {
    transform: scale(1.02, 0.98);
    animation-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
  }
  68% {
    transform: scale(1, 1);
  }
  100% {
    transform: scale(1, 1);
  }
}
.fa-rotate-90 {
  transform: rotate(90deg);
}

.fa-rotate-180 {
  transform: rotate(180deg);
}

.fa-rotate-270 {
  transform: rotate(270deg);
}

.fa-flip-horizontal {
  transform: scale(-1, 1);
}

.fa-flip-vertical {
  transform: scale(1, -1);
}

.fa-flip-both,
.fa-flip-horizontal.fa-flip-vertical {
  transform: scale(-1, -1);
}

.fa-rotate-by {
  transform: rotate(var(--fa-rotate-angle, 0));
}

.svg-inline--fa .fa-primary {
  fill: var(--fa-primary-color, currentColor);
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa .fa-secondary {
  fill: var(--fa-secondary-color, currentColor);
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-primary {
  opacity: var(--fa-secondary-opacity, 0.4);
}

.svg-inline--fa.fa-swap-opacity .fa-secondary {
  opacity: var(--fa-primary-opacity, 1);
}

.svg-inline--fa mask .fa-primary,
.svg-inline--fa mask .fa-secondary {
  fill: black;
}

.svg-inline--fa.fa-inverse {
  fill: var(--fa-inverse, #fff);
}

.fa-stack {
  display: inline-block;
  height: 2em;
  line-height: 2em;
  position: relative;
  vertical-align: middle;
  width: 2.5em;
}

.fa-inverse {
  color: var(--fa-inverse, #fff);
}

.svg-inline--fa.fa-stack-1x {
  --fa-width: 1.25em;
  height: 1em;
  width: var(--fa-width);
}
.svg-inline--fa.fa-stack-2x {
  --fa-width: 2.5em;
  height: 2em;
  width: var(--fa-width);
}

.fa-stack-1x,
.fa-stack-2x {
  inset: 0;
  margin: auto;
  position: absolute;
  z-index: var(--fa-stack-z-index, auto);
}`;function T0(){var n=_0,e=y0,t=Be.cssPrefix,i=Be.replacementClass,r=CT;if(t!==n||i!==e){var a=new RegExp("\\.".concat(n,"\\-"),"g"),s=new RegExp("\\--".concat(n,"\\-"),"g"),o=new RegExp("\\.".concat(e),"g");r=r.replace(a,".".concat(t,"-")).replace(s,"--".concat(t,"-")).replace(o,".".concat(i))}return r}var Zp=!1;function eu(){Be.autoAddCss&&!Zp&&(MT(T0()),Zp=!0)}var RT={mixout:function(){return{dom:{css:T0,insertCss:eu}}},hooks:function(){return{beforeDOMElementCreation:function(){eu()},beforeI2svg:function(){eu()}}}},$i=cr||{};$i[Xi]||($i[Xi]={});$i[Xi].styles||($i[Xi].styles={});$i[Xi].hooks||($i[Xi].hooks={});$i[Xi].shims||($i[Xi].shims=[]);var Jn=$i[Xi],C0=[],R0=function(){It.removeEventListener("DOMContentLoaded",R0),_l=1,C0.map(function(e){return e()})},_l=!1;qi&&(_l=(It.documentElement.doScroll?/^loaded|^c/:/^loaded|^i|^c/).test(It.readyState),_l||It.addEventListener("DOMContentLoaded",R0));function PT(n){qi&&(_l?setTimeout(n,0):C0.push(n))}function Zs(n){var e=n.tag,t=n.attributes,i=t===void 0?{}:t,r=n.children,a=r===void 0?[]:r;return typeof n=="string"?A0(n):"<".concat(e," ").concat(wT(i),">").concat(a.map(Zs).join(""),"</").concat(e,">")}function Kp(n,e,t){if(n&&n[e]&&n[e][t])return{prefix:e,iconName:t,icon:n[e][t]}}var tu=function(e,t,i,r){var a=Object.keys(e),s=a.length,o=t,l,c,u;for(i===void 0?(l=1,u=e[a[0]]):(l=0,u=i);l<s;l++)c=a[l],u=o(u,e[c],c,e);return u};function P0(n){return ai(n).length!==1?null:n.codePointAt(0).toString(16)}function jp(n){return Object.keys(n).reduce(function(e,t){var i=n[t],r=!!i.icon;return r?e[i.iconName]=i.icon:e[t]=i,e},{})}function Pd(n,e){var t=arguments.length>2&&arguments[2]!==void 0?arguments[2]:{},i=t.skipHooks,r=i===void 0?!1:i,a=jp(e);typeof Jn.hooks.addPack=="function"&&!r?Jn.hooks.addPack(n,jp(e)):Jn.styles[n]=oe(oe({},Jn.styles[n]||{}),a),n==="fas"&&Pd("fa",e)}var Ds=Jn.styles,IT=Jn.shims,I0=Object.keys(Cf),LT=I0.reduce(function(n,e){return n[e]=Object.keys(Cf[e]),n},{}),If=null,L0={},D0={},N0={},U0={},z0={};function DT(n){return~xT.indexOf(n)}function NT(n,e){var t=e.split("-"),i=t[0],r=t.slice(1).join("-");return i===n&&r!==""&&!DT(r)?r:null}var F0=function(){var e=function(a){return tu(Ds,function(s,o,l){return s[l]=tu(o,a,{}),s},{})};L0=e(function(r,a,s){if(a[3]&&(r[a[3]]=s),a[2]){var o=a[2].filter(function(l){return typeof l=="number"});o.forEach(function(l){r[l.toString(16)]=s})}return r}),D0=e(function(r,a,s){if(r[s]=s,a[2]){var o=a[2].filter(function(l){return typeof l=="string"});o.forEach(function(l){r[l]=s})}return r}),z0=e(function(r,a,s){var o=a[2];return r[s]=s,o.forEach(function(l){r[l]=s}),r});var t="far"in Ds||Be.autoFetchSvg,i=tu(IT,function(r,a){var s=a[0],o=a[1],l=a[2];return o==="far"&&!t&&(o="fas"),typeof s=="string"&&(r.names[s]={prefix:o,iconName:l}),typeof s=="number"&&(r.unicodes[s.toString(16)]={prefix:o,iconName:l}),r},{names:{},unicodes:{}});N0=i.names,U0=i.unicodes,If=Yl(Be.styleDefault,{family:Be.familyDefault})};bT(function(n){If=Yl(n.styleDefault,{family:Be.familyDefault})});F0();function Lf(n,e){return(L0[n]||{})[e]}function UT(n,e){return(D0[n]||{})[e]}function Pr(n,e){return(z0[n]||{})[e]}function O0(n){return N0[n]||{prefix:null,iconName:null}}function zT(n){var e=U0[n],t=Lf("fas",n);return e||(t?{prefix:"fas",iconName:t}:null)||{prefix:null,iconName:null}}function ur(){return If}var B0=function(){return{prefix:null,iconName:null,rest:[]}};function FT(n){var e=en,t=I0.reduce(function(i,r){return i[r]="".concat(Be.cssPrefix,"-").concat(r),i},{});return m0.forEach(function(i){(n.includes(t[i])||n.some(function(r){return LT[i].includes(r)}))&&(e=i)}),e}function Yl(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=e.family,i=t===void 0?en:t,r=hT[i][n];if(i===Ys&&!n)return"fad";var a=Yp[i][n]||Yp[i][r],s=n in Jn.styles?n:null,o=a||s||null;return o}function OT(n){var e=[],t=null;return n.forEach(function(i){var r=NT(Be.cssPrefix,i);r?t=r:i&&e.push(i)}),{iconName:t,rest:e}}function Jp(n){return n.sort().filter(function(e,t,i){return i.indexOf(e)===t})}var Qp=v0.concat(g0);function ql(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=e.skipLookups,i=t===void 0?!1:t,r=null,a=Jp(n.filter(function(h){return Qp.includes(h)})),s=Jp(n.filter(function(h){return!Qp.includes(h)})),o=a.filter(function(h){return r=h,!$g.includes(h)}),l=Xl(o,1),c=l[0],u=c===void 0?null:c,d=FT(a),f=oe(oe({},OT(s)),{},{prefix:Yl(u,{family:d})});return oe(oe(oe({},f),GT({values:n,family:d,styles:Ds,config:Be,canonical:f,givenPrefix:r})),BT(i,r,f))}function BT(n,e,t){var i=t.prefix,r=t.iconName;if(n||!i||!r)return{prefix:i,iconName:r};var a=e==="fa"?O0(r):{},s=Pr(i,r);return r=a.iconName||s||r,i=a.prefix||i,i==="far"&&!Ds.far&&Ds.fas&&!Be.autoFetchSvg&&(i="fas"),{prefix:i,iconName:r}}var kT=m0.filter(function(n){return n!==en||n!==Ys}),HT=Object.keys(Ed).filter(function(n){return n!==en}).map(function(n){return Object.keys(Ed[n])}).flat();function GT(n){var e=n.values,t=n.family,i=n.canonical,r=n.givenPrefix,a=r===void 0?"":r,s=n.styles,o=s===void 0?{}:s,l=n.config,c=l===void 0?{}:l,u=t===Ys,d=e.includes("fa-duotone")||e.includes("fad"),f=c.familyDefault==="duotone",h=i.prefix==="fad"||i.prefix==="fa-duotone";if(!u&&(d||f||h)&&(i.prefix="fad"),(e.includes("fa-brands")||e.includes("fab"))&&(i.prefix="fab"),!i.prefix&&kT.includes(t)){var m=Object.keys(o).find(function(g){return HT.includes(g)});if(m||c.autoFetchSvg){var v=Yw.get(t).defaultShortPrefixId;i.prefix=v,i.iconName=Pr(i.prefix,i.iconName)||i.iconName}}return(i.prefix==="fa"||a==="fa")&&(i.prefix=ur()||"fas"),i}var VT=(function(){function n(){cw(this,n),this.definitions={}}return dw(n,[{key:"add",value:function(){for(var t=this,i=arguments.length,r=new Array(i),a=0;a<i;a++)r[a]=arguments[a];var s=r.reduce(this._pullDefinitions,{});Object.keys(s).forEach(function(o){t.definitions[o]=oe(oe({},t.definitions[o]||{}),s[o]),Pd(o,s[o]);var l=Cf[en][o];l&&Pd(l,s[o]),F0()})}},{key:"reset",value:function(){this.definitions={}}},{key:"_pullDefinitions",value:function(t,i){var r=i.prefix&&i.iconName&&i.icon?{0:i}:i;return Object.keys(r).map(function(a){var s=r[a],o=s.prefix,l=s.iconName,c=s.icon,u=c[2];t[o]||(t[o]={}),u.length>0&&u.forEach(function(d){typeof d=="string"&&(t[o][d]=c)}),t[o][l]=c}),t}}])})(),em=[],Ea={},Da={},WT=Object.keys(Da);function XT(n,e){var t=e.mixoutsTo;return em=n,Ea={},Object.keys(Da).forEach(function(i){WT.indexOf(i)===-1&&delete Da[i]}),em.forEach(function(i){var r=i.mixout?i.mixout():{};if(Object.keys(r).forEach(function(s){typeof r[s]=="function"&&(t[s]=r[s]),xl(r[s])==="object"&&Object.keys(r[s]).forEach(function(o){t[s]||(t[s]={}),t[s][o]=r[s][o]})}),i.hooks){var a=i.hooks();Object.keys(a).forEach(function(s){Ea[s]||(Ea[s]=[]),Ea[s].push(a[s])})}i.provides&&i.provides(Da)}),t}function Id(n,e){for(var t=arguments.length,i=new Array(t>2?t-2:0),r=2;r<t;r++)i[r-2]=arguments[r];var a=Ea[n]||[];return a.forEach(function(s){e=s.apply(null,[e].concat(i))}),e}function Vr(n){for(var e=arguments.length,t=new Array(e>1?e-1:0),i=1;i<e;i++)t[i-1]=arguments[i];var r=Ea[n]||[];r.forEach(function(a){a.apply(null,t)})}function dr(){var n=arguments[0],e=Array.prototype.slice.call(arguments,1);return Da[n]?Da[n].apply(null,e):void 0}function Ld(n){n.prefix==="fa"&&(n.prefix="fas");var e=n.iconName,t=n.prefix||ur();if(e)return e=Pr(t,e)||e,Kp(k0.definitions,t,e)||Kp(Jn.styles,t,e)}var k0=new VT,$T=function(){Be.autoReplaceSvg=!1,Be.observeMutations=!1,Vr("noAuto")},YT={i2svg:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{};return qi?(Vr("beforeI2svg",e),dr("pseudoElements2svg",e),dr("i2svg",e)):Promise.reject(new Error("Operation requires a DOM of some kind."))},watch:function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.autoReplaceSvgRoot;Be.autoReplaceSvg===!1&&(Be.autoReplaceSvg=!0),Be.observeMutations=!0,PT(function(){ZT({autoReplaceSvgRoot:t}),Vr("watch",e)})}},qT={icon:function(e){if(e===null)return null;if(xl(e)==="object"&&e.prefix&&e.iconName)return{prefix:e.prefix,iconName:Pr(e.prefix,e.iconName)||e.iconName};if(Array.isArray(e)&&e.length===2){var t=e[1].indexOf("fa-")===0?e[1].slice(3):e[1],i=Yl(e[0]);return{prefix:i,iconName:Pr(i,t)||t}}if(typeof e=="string"&&(e.indexOf("".concat(Be.cssPrefix,"-"))>-1||e.match(pT))){var r=ql(e.split(" "),{skipLookups:!0});return{prefix:r.prefix||ur(),iconName:Pr(r.prefix,r.iconName)||r.iconName}}if(typeof e=="string"){var a=ur();return{prefix:a,iconName:Pr(a,e)||e}}}},Dn={noAuto:$T,config:Be,dom:YT,parse:qT,library:k0,findIconDefinition:Ld,toHtml:Zs},ZT=function(){var e=arguments.length>0&&arguments[0]!==void 0?arguments[0]:{},t=e.autoReplaceSvgRoot,i=t===void 0?It:t;(Object.keys(Jn.styles).length>0||Be.autoFetchSvg)&&qi&&Be.autoReplaceSvg&&Dn.dom.i2svg({node:i})};function Zl(n,e){return Object.defineProperty(n,"abstract",{get:e}),Object.defineProperty(n,"html",{get:function(){return n.abstract.map(function(i){return Zs(i)})}}),Object.defineProperty(n,"node",{get:function(){if(qi){var i=It.createElement("div");return i.innerHTML=n.html,i.children}}}),n}function KT(n){var e=n.children,t=n.main,i=n.mask,r=n.attributes,a=n.styles,s=n.transform;if(Pf(s)&&t.found&&!i.found){var o=t.width,l=t.height,c={x:o/l/2,y:.5};r.style=$l(oe(oe({},a),{},{"transform-origin":"".concat(c.x+s.x/16,"em ").concat(c.y+s.y/16,"em")}))}return[{tag:"svg",attributes:r,children:e}]}function jT(n){var e=n.prefix,t=n.iconName,i=n.children,r=n.attributes,a=n.symbol,s=a===!0?"".concat(e,"-").concat(Be.cssPrefix,"-").concat(t):a;return[{tag:"svg",attributes:{style:"display: none;"},children:[{tag:"symbol",attributes:oe(oe({},r),{},{id:s}),children:i}]}]}function JT(n){var e=["aria-label","aria-labelledby","title","role"];return e.some(function(t){return t in n})}function Df(n){var e=n.icons,t=e.main,i=e.mask,r=n.prefix,a=n.iconName,s=n.transform,o=n.symbol,l=n.maskId,c=n.extra,u=n.watchable,d=u===void 0?!1:u,f=i.found?i:t,h=f.width,m=f.height,v=[Be.replacementClass,a?"".concat(Be.cssPrefix,"-").concat(a):""].filter(function(A){return c.classes.indexOf(A)===-1}).filter(function(A){return A!==""||!!A}).concat(c.classes).join(" "),g={children:[],attributes:oe(oe({},c.attributes),{},{"data-prefix":r,"data-icon":a,class:v,role:c.attributes.role||"img",viewBox:"0 0 ".concat(h," ").concat(m)})};!JT(c.attributes)&&!c.attributes["aria-hidden"]&&(g.attributes["aria-hidden"]="true"),d&&(g.attributes[Gr]="");var p=oe(oe({},g),{},{prefix:r,iconName:a,main:t,mask:i,maskId:l,transform:s,symbol:o,styles:oe({},c.styles)}),x=i.found&&t.found?dr("generateAbstractMask",p)||{children:[],attributes:{}}:dr("generateAbstractIcon",p)||{children:[],attributes:{}},b=x.children,_=x.attributes;return p.children=b,p.attributes=_,o?jT(p):KT(p)}function tm(n){var e=n.content,t=n.width,i=n.height,r=n.transform,a=n.extra,s=n.watchable,o=s===void 0?!1:s,l=oe(oe({},a.attributes),{},{class:a.classes.join(" ")});o&&(l[Gr]="");var c=oe({},a.styles);Pf(r)&&(c.transform=TT({transform:r,width:t,height:i}),c["-webkit-transform"]=c.transform);var u=$l(c);u.length>0&&(l.style=u);var d=[];return d.push({tag:"span",attributes:l,children:[e]}),d}function QT(n){var e=n.content,t=n.extra,i=oe(oe({},t.attributes),{},{class:t.classes.join(" ")}),r=$l(t.styles);r.length>0&&(i.style=r);var a=[];return a.push({tag:"span",attributes:i,children:[e]}),a}var nu=Jn.styles;function Dd(n){var e=n[0],t=n[1],i=n.slice(4),r=Xl(i,1),a=r[0],s=null;return Array.isArray(a)?s={tag:"g",attributes:{class:"".concat(Be.cssPrefix,"-").concat(Qc.GROUP)},children:[{tag:"path",attributes:{class:"".concat(Be.cssPrefix,"-").concat(Qc.SECONDARY),fill:"currentColor",d:a[0]}},{tag:"path",attributes:{class:"".concat(Be.cssPrefix,"-").concat(Qc.PRIMARY),fill:"currentColor",d:a[1]}}]}:s={tag:"path",attributes:{fill:"currentColor",d:a}},{found:!0,width:e,height:t,icon:s}}var e2={found:!1,width:512,height:512};function t2(n,e){!b0&&!Be.showMissingIcons&&n&&console.error('Icon with name "'.concat(n,'" and prefix "').concat(e,'" is missing.'))}function Nd(n,e){var t=e;return e==="fa"&&Be.styleDefault!==null&&(e=ur()),new Promise(function(i,r){if(t==="fa"){var a=O0(n)||{};n=a.iconName||n,e=a.prefix||e}if(n&&e&&nu[e]&&nu[e][n]){var s=nu[e][n];return i(Dd(s))}t2(n,e),i(oe(oe({},e2),{},{icon:Be.showMissingIcons&&n?dr("missingIconAbstract")||{}:{}}))})}var nm=function(){},Ud=Be.measurePerformance&&ko&&ko.mark&&ko.measure?ko:{mark:nm,measure:nm},gs='FA "7.3.1"',n2=function(e){return Ud.mark("".concat(gs," ").concat(e," begins")),function(){return H0(e)}},H0=function(e){Ud.mark("".concat(gs," ").concat(e," ends")),Ud.measure("".concat(gs," ").concat(e),"".concat(gs," ").concat(e," begins"),"".concat(gs," ").concat(e," ends"))},Nf={begin:n2,end:H0},al=function(){};function im(n){var e=n.getAttribute?n.getAttribute(Gr):null;return typeof e=="string"}function i2(n){var e=n.getAttribute?n.getAttribute(Af):null,t=n.getAttribute?n.getAttribute(Tf):null;return e&&t}function r2(n){return n&&n.classList&&n.classList.contains&&n.classList.contains(Be.replacementClass)}function a2(){if(Be.autoReplaceSvg===!0)return sl.replace;var n=sl[Be.autoReplaceSvg];return n||sl.replace}function s2(n){return It.createElementNS("http://www.w3.org/2000/svg",n)}function o2(n){return It.createElement(n)}function G0(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},t=e.ceFn,i=t===void 0?n.tag==="svg"?s2:o2:t;if(typeof n=="string")return It.createTextNode(n);var r=i(n.tag);Object.keys(n.attributes||[]).forEach(function(s){r.setAttribute(s,n.attributes[s])});var a=n.children||[];return a.forEach(function(s){r.appendChild(G0(s,{ceFn:i}))}),r}function l2(n){var e=" ".concat(n.outerHTML," ");return e="".concat(e,"Font Awesome fontawesome.com "),e}var sl={replace:function(e){var t=e[0];if(t.parentNode)if(e[1].forEach(function(r){t.parentNode.insertBefore(G0(r),t)}),t.getAttribute(Gr)===null&&Be.keepOriginalSource){var i=It.createComment(l2(t));t.parentNode.replaceChild(i,t)}else t.remove()},nest:function(e){var t=e[0],i=e[1];if(~Rf(t).indexOf(Be.replacementClass))return sl.replace(e);var r=new RegExp("".concat(Be.cssPrefix,"-.*"));if(delete i[0].attributes.id,i[0].attributes.class){var a=i[0].attributes.class.split(" ").reduce(function(o,l){return l===Be.replacementClass||l.match(r)?o.toSvg.push(l):o.toNode.push(l),o},{toNode:[],toSvg:[]});i[0].attributes.class=a.toSvg.join(" "),a.toNode.length===0?t.removeAttribute("class"):t.setAttribute("class",a.toNode.join(" "))}var s=i.map(function(o){return Zs(o)}).join(`
`);t.setAttribute(Gr,""),t.innerHTML=s}};function rm(n){n()}function V0(n,e){var t=typeof e=="function"?e:al;if(n.length===0)t();else{var i=rm;Be.mutateApproach===dT&&(i=cr.requestAnimationFrame||rm),i(function(){var r=a2(),a=Nf.begin("mutate");n.map(r),a(),t()})}}var Uf=!1;function W0(){Uf=!0}function zd(){Uf=!1}var yl=null;function am(n){if(Vp&&Be.observeMutations){var e=n.treeCallback,t=e===void 0?al:e,i=n.nodeCallback,r=i===void 0?al:i,a=n.pseudoElementsCallback,s=a===void 0?al:a,o=n.observeMutationsRoot,l=o===void 0?It:o;yl=new Vp(function(c){if(!Uf){var u=ur();Ja(c).forEach(function(d){if(d.type==="childList"&&d.addedNodes.length>0&&!im(d.addedNodes[0])&&(Be.searchPseudoElements&&s(d.target),t(d.target)),d.type==="attributes"&&d.target.parentNode&&Be.searchPseudoElements&&s([d.target],!0),d.type==="attributes"&&im(d.target)&&~vT.indexOf(d.attributeName))if(d.attributeName==="class"&&i2(d.target)){var f=ql(Rf(d.target)),h=f.prefix,m=f.iconName;d.target.setAttribute(Af,h||u),m&&d.target.setAttribute(Tf,m)}else r2(d.target)&&r(d.target)})}}),qi&&yl.observe(l,{childList:!0,attributes:!0,characterData:!0,subtree:!0})}}function c2(){yl&&yl.disconnect()}function u2(n){var e=n.getAttribute("style"),t=[];return e&&(t=e.split(";").reduce(function(i,r){var a=r.split(":"),s=a[0],o=a.slice(1);return s&&o.length>0&&(i[s]=o.join(":").trim()),i},{})),t}function d2(n){var e=n.getAttribute("data-prefix"),t=n.getAttribute("data-icon"),i=n.innerText!==void 0?n.innerText.trim():"",r=ql(Rf(n));return r.prefix||(r.prefix=ur()),e&&t&&(r.prefix=e,r.iconName=t),r.iconName&&r.prefix||(r.prefix&&i.length>0&&(r.iconName=UT(r.prefix,n.innerText)||Lf(r.prefix,P0(n.innerText))),!r.iconName&&Be.autoFetchSvg&&n.firstChild&&n.firstChild.nodeType===Node.TEXT_NODE&&(r.iconName=n.firstChild.data)),r}function f2(n){var e=Ja(n.attributes).reduce(function(t,i){return t.name!=="class"&&t.name!=="style"&&(t[i.name]=i.value),t},{});return e}function h2(){return{iconName:null,prefix:null,transform:yi,symbol:!1,mask:{iconName:null,prefix:null,rest:[]},maskId:null,extra:{classes:[],styles:{},attributes:{}}}}function sm(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{styleParser:!0},t=d2(n),i=t.iconName,r=t.prefix,a=t.rest,s=f2(n),o=Id("parseNodeAttributes",{},n),l=e.styleParser?u2(n):[];return oe({iconName:i,prefix:r,transform:yi,mask:{iconName:null,prefix:null,rest:[]},maskId:null,symbol:!1,extra:{classes:a,styles:l,attributes:s}},o)}var p2=Jn.styles;function X0(n){var e=Be.autoReplaceSvg==="nest"?sm(n,{styleParser:!1}):sm(n);return~e.extra.classes.indexOf(E0)?dr("generateLayersText",n,e):dr("generateSvgReplacementMutation",n,e)}function m2(){return[].concat(ai(g0),ai(v0))}function om(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;if(!qi)return Promise.resolve();var t=It.documentElement.classList,i=function(d){return t.add("".concat($p,"-").concat(d))},r=function(d){return t.remove("".concat($p,"-").concat(d))},a=Be.autoFetchSvg?m2():$g.concat(Object.keys(p2));a.includes("fa")||a.push("fa");var s=[".".concat(E0,":not([").concat(Gr,"])")].concat(a.map(function(u){return".".concat(u,":not([").concat(Gr,"])")})).join(", ");if(s.length===0)return Promise.resolve();var o=[];try{o=Ja(n.querySelectorAll(s))}catch{}if(o.length>0)i("pending"),r("complete");else return Promise.resolve();var l=Nf.begin("onTree"),c=o.reduce(function(u,d){try{var f=X0(d);f&&u.push(f)}catch(h){b0||h.name==="MissingIcon"&&console.error(h)}return u},[]);return new Promise(function(u,d){Promise.all(c).then(function(f){V0(f,function(){i("active"),i("complete"),r("pending"),typeof e=="function"&&e(),l(),u()})}).catch(function(f){l(),d(f)})})}function g2(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:null;X0(n).then(function(t){t&&V0([t],e)})}function v2(n){return function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=(e||{}).icon?e:Ld(e||{}),r=t.mask;return r&&(r=(r||{}).icon?r:Ld(r||{})),n(i,oe(oe({},t),{},{mask:r}))}}var x2=function(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},i=t.transform,r=i===void 0?yi:i,a=t.symbol,s=a===void 0?!1:a,o=t.mask,l=o===void 0?null:o,c=t.maskId,u=c===void 0?null:c,d=t.classes,f=d===void 0?[]:d,h=t.attributes,m=h===void 0?{}:h,v=t.styles,g=v===void 0?{}:v;if(e){var p=e.prefix,x=e.iconName,b=e.icon;return Zl(oe({type:"icon"},e),function(){return Vr("beforeDOMElementCreation",{iconDefinition:e,params:t}),Df({icons:{main:Dd(b),mask:l?Dd(l.icon):{found:!1,width:null,height:null,icon:{}}},prefix:p,iconName:x,transform:oe(oe({},yi),r),symbol:s,maskId:u,extra:{attributes:m,styles:g,classes:f}})})}},_2={mixout:function(){return{icon:v2(x2)}},hooks:function(){return{mutationObserverCallbacks:function(t){return t.treeCallback=om,t.nodeCallback=g2,t}}},provides:function(e){e.i2svg=function(t){var i=t.node,r=i===void 0?It:i,a=t.callback,s=a===void 0?function(){}:a;return om(r,s)},e.generateSvgReplacementMutation=function(t,i){var r=i.iconName,a=i.prefix,s=i.transform,o=i.symbol,l=i.mask,c=i.maskId,u=i.extra;return new Promise(function(d,f){Promise.all([Nd(r,a),l.iconName?Nd(l.iconName,l.prefix):Promise.resolve({found:!1,width:512,height:512,icon:{}})]).then(function(h){var m=Xl(h,2),v=m[0],g=m[1];d([t,Df({icons:{main:v,mask:g},prefix:a,iconName:r,transform:s,symbol:o,maskId:c,extra:u,watchable:!0})])}).catch(f)})},e.generateAbstractIcon=function(t){var i=t.children,r=t.attributes,a=t.main,s=t.transform,o=t.styles,l=$l(o);l.length>0&&(r.style=l);var c;return Pf(s)&&(c=dr("generateAbstractTransformGrouping",{main:a,transform:s,containerWidth:a.width,iconWidth:a.width})),i.push(c||a.icon),{children:i,attributes:r}}}},y2={mixout:function(){return{layer:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=i.classes,a=r===void 0?[]:r;return Zl({type:"layer"},function(){Vr("beforeDOMElementCreation",{assembler:t,params:i});var s=[];return t(function(o){Array.isArray(o)?o.map(function(l){s=s.concat(l.abstract)}):s=s.concat(o.abstract)}),[{tag:"span",attributes:{class:["".concat(Be.cssPrefix,"-layers")].concat(ai(a)).join(" ")},children:s}]})}}}},S2={mixout:function(){return{counter:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};i.title;var r=i.classes,a=r===void 0?[]:r,s=i.attributes,o=s===void 0?{}:s,l=i.styles,c=l===void 0?{}:l;return Zl({type:"counter",content:t},function(){return Vr("beforeDOMElementCreation",{content:t,params:i}),QT({content:t.toString(),extra:{attributes:o,styles:c,classes:["".concat(Be.cssPrefix,"-layers-counter")].concat(ai(a))}})})}}}},b2={mixout:function(){return{text:function(t){var i=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},r=i.transform,a=r===void 0?yi:r,s=i.classes,o=s===void 0?[]:s,l=i.attributes,c=l===void 0?{}:l,u=i.styles,d=u===void 0?{}:u;return Zl({type:"text",content:t},function(){return Vr("beforeDOMElementCreation",{content:t,params:i}),tm({content:t,transform:oe(oe({},yi),a),extra:{attributes:c,styles:d,classes:["".concat(Be.cssPrefix,"-layers-text")].concat(ai(o))}})})}}},provides:function(e){e.generateLayersText=function(t,i){var r=i.transform,a=i.extra,s=null,o=null;if(Wg){var l=parseInt(getComputedStyle(t).fontSize,10),c=t.getBoundingClientRect();s=c.width/l,o=c.height/l}return Promise.resolve([t,tm({content:t.innerHTML,width:s,height:o,transform:r,extra:a,watchable:!0})])}}},$0=new RegExp('"',"ug"),lm=[1105920,1112319],cm=oe(oe(oe(oe({},{FontAwesome:{normal:"fas",400:"fas"}}),$w),cT),tA),Fd=Object.keys(cm).reduce(function(n,e){return n[e.toLowerCase()]=cm[e],n},{}),M2=Object.keys(Fd).reduce(function(n,e){var t=Fd[e];return n[e]=t[900]||ai(Object.entries(t))[0][1],n},{});function E2(n){var e=n.replace($0,"");return P0(ai(e)[0]||"")}function w2(n){var e=n.getPropertyValue("font-feature-settings").includes("ss01"),t=n.getPropertyValue("content"),i=t.replace($0,""),r=i.codePointAt(0),a=r>=lm[0]&&r<=lm[1],s=i.length===2?i[0]===i[1]:!1;return a||s||e}function A2(n,e){var t=n.replace(/^['"]|['"]$/g,"").toLowerCase(),i=parseInt(e),r=isNaN(i)?"normal":i;return(Fd[t]||{})[r]||M2[t]}function um(n,e){var t="".concat(uT).concat(e.replace(":","-"));return new Promise(function(i,r){if(n.getAttribute(t)!==null)return i();var a=Ja(n.children),s=a.filter(function(w){return w.getAttribute(Ad)===e})[0],o=cr.getComputedStyle(n,e),l=o.getPropertyValue("font-family"),c=l.match(mT),u=o.getPropertyValue("font-weight"),d=o.getPropertyValue("content");if(s&&!c)return n.removeChild(s),i();if(c&&d!=="none"&&d!==""){var f=o.getPropertyValue("content"),h=A2(l,u),m=E2(f),v=c[0].startsWith("FontAwesome"),g=w2(o),p=Lf(h,m),x=p;if(v){var b=zT(m);b.iconName&&b.prefix&&(p=b.iconName,h=b.prefix)}if(p&&!g&&(!s||s.getAttribute(Af)!==h||s.getAttribute(Tf)!==x)){n.setAttribute(t,x),s&&n.removeChild(s);var _=h2(),A=_.extra;A.attributes[Ad]=e,Nd(p,h).then(function(w){var R=Df(oe(oe({},_),{},{icons:{main:w,mask:B0()},prefix:h,iconName:x,extra:A,watchable:!0})),S=It.createElementNS("http://www.w3.org/2000/svg","svg");e==="::before"?n.insertBefore(S,n.firstChild):n.appendChild(S),S.outerHTML=R.map(function(C){return Zs(C)}).join(`
`),n.removeAttribute(t),i()}).catch(r)}else i()}else i()})}function T2(n){return Promise.all([um(n,"::before"),um(n,"::after")])}function C2(n){return n.parentNode!==document.head&&!~fT.indexOf(n.tagName.toUpperCase())&&!n.getAttribute(Ad)&&(!n.parentNode||n.parentNode.tagName!=="svg")}var R2=function(e){return!!e&&S0.some(function(t){return e.includes(t)})},P2=function(e){if(!e)return[];var t=new Set,i=e.split(/,(?![^()]*\))/).map(function(l){return l.trim()});i=i.flatMap(function(l){return l.includes("(")?l:l.split(",").map(function(c){return c.trim()})});var r=rl(i),a;try{for(r.s();!(a=r.n()).done;){var s=a.value;if(R2(s)){var o=S0.reduce(function(l,c){return l.replace(c,"")},s);o!==""&&o!=="*"&&t.add(o)}}}catch(l){r.e(l)}finally{r.f()}return t};function dm(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!1;if(qi){var t;if(e)t=n;else if(Be.searchPseudoElementsFullScan)t=n.querySelectorAll("*");else{var i=new Set,r=rl(document.styleSheets),a;try{for(r.s();!(a=r.n()).done;){var s=a.value;try{var o=rl(s.cssRules),l;try{for(o.s();!(l=o.n()).done;){var c=l.value,u=P2(c.selectorText),d=rl(u),f;try{for(d.s();!(f=d.n()).done;){var h=f.value;i.add(h)}}catch(v){d.e(v)}finally{d.f()}}}catch(v){o.e(v)}finally{o.f()}}catch(v){Be.searchPseudoElementsWarnings&&console.warn("Font Awesome: cannot parse stylesheet: ".concat(s.href," (").concat(v.message,`)
If it declares any Font Awesome CSS pseudo-elements, they will not be rendered as SVG icons. Add crossorigin="anonymous" to the <link>, enable searchPseudoElementsFullScan for slower but more thorough DOM parsing, or suppress this warning by setting searchPseudoElementsWarnings to false.`))}}}catch(v){r.e(v)}finally{r.f()}if(!i.size)return;var m=Array.from(i).join(", ");try{t=n.querySelectorAll(m)}catch{}}return new Promise(function(v,g){var p=Ja(t).filter(C2).map(T2),x=Nf.begin("searchPseudoElements");W0(),Promise.all(p).then(function(){x(),zd(),v()}).catch(function(){x(),zd(),g()})})}}var I2={hooks:function(){return{mutationObserverCallbacks:function(t){return t.pseudoElementsCallback=dm,t}}},provides:function(e){e.pseudoElements2svg=function(t){var i=t.node,r=i===void 0?It:i;Be.searchPseudoElements&&dm(r)}}},fm=!1,L2={mixout:function(){return{dom:{unwatch:function(){W0(),fm=!0}}}},hooks:function(){return{bootstrap:function(){am(Id("mutationObserverCallbacks",{}))},noAuto:function(){c2()},watch:function(t){var i=t.observeMutationsRoot;fm?zd():am(Id("mutationObserverCallbacks",{observeMutationsRoot:i}))}}}},hm=function(e){var t={size:16,x:0,y:0,flipX:!1,flipY:!1,rotate:0};return e.toLowerCase().split(" ").reduce(function(i,r){var a=r.toLowerCase().split("-"),s=a[0],o=a.slice(1).join("-");if(s&&o==="h")return i.flipX=!0,i;if(s&&o==="v")return i.flipY=!0,i;if(o=parseFloat(o),isNaN(o))return i;switch(s){case"grow":i.size=i.size+o;break;case"shrink":i.size=i.size-o;break;case"left":i.x=i.x-o;break;case"right":i.x=i.x+o;break;case"up":i.y=i.y-o;break;case"down":i.y=i.y+o;break;case"rotate":i.rotate=i.rotate+o;break}return i},t)},D2={mixout:function(){return{parse:{transform:function(t){return hm(t)}}}},hooks:function(){return{parseNodeAttributes:function(t,i){var r=i.getAttribute("data-fa-transform");return r&&(t.transform=hm(r)),t}}},provides:function(e){e.generateAbstractTransformGrouping=function(t){var i=t.main,r=t.transform,a=t.containerWidth,s=t.iconWidth,o={transform:"translate(".concat(a/2," 256)")},l="translate(".concat(r.x*32,", ").concat(r.y*32,") "),c="scale(".concat(r.size/16*(r.flipX?-1:1),", ").concat(r.size/16*(r.flipY?-1:1),") "),u="rotate(".concat(r.rotate," 0 0)"),d={transform:"".concat(l," ").concat(c," ").concat(u)},f={transform:"translate(".concat(s/2*-1," -256)")},h={outer:o,inner:d,path:f};return{tag:"g",attributes:oe({},h.outer),children:[{tag:"g",attributes:oe({},h.inner),children:[{tag:i.icon.tag,children:i.icon.children,attributes:oe(oe({},i.icon.attributes),h.path)}]}]}}}},iu={x:0,y:0,width:"100%",height:"100%"};function pm(n){var e=arguments.length>1&&arguments[1]!==void 0?arguments[1]:!0;return n.attributes&&(n.attributes.fill||e)&&(n.attributes.fill="black"),n}function N2(n){return n.tag==="g"?n.children:[n]}var U2={hooks:function(){return{parseNodeAttributes:function(t,i){var r=i.getAttribute("data-fa-mask"),a=r?ql(r.split(" ").map(function(s){return s.trim()})):B0();return a.prefix||(a.prefix=ur()),t.mask=a,t.maskId=i.getAttribute("data-fa-mask-id"),t}}},provides:function(e){e.generateAbstractMask=function(t){var i=t.children,r=t.attributes,a=t.main,s=t.mask,o=t.maskId,l=t.transform,c=a.width,u=a.icon,d=s.width,f=s.icon,h=AT({transform:l,containerWidth:d,iconWidth:c}),m={tag:"rect",attributes:oe(oe({},iu),{},{fill:"white"})},v=u.children?{children:u.children.map(pm)}:{},g={tag:"g",attributes:oe({},h.inner),children:[pm(oe({tag:u.tag,attributes:oe(oe({},u.attributes),h.path)},v))]},p={tag:"g",attributes:oe({},h.outer),children:[g]},x="mask-".concat(o||qp()),b="clip-".concat(o||qp()),_={tag:"mask",attributes:oe(oe({},iu),{},{id:x,maskUnits:"userSpaceOnUse",maskContentUnits:"userSpaceOnUse"}),children:[m,p]},A={tag:"defs",children:[{tag:"clipPath",attributes:{id:b},children:N2(f)},_]};return i.push(A,{tag:"rect",attributes:oe({fill:"currentColor","clip-path":"url(#".concat(b,")"),mask:"url(#".concat(x,")")},iu)}),{children:i,attributes:r}}}},z2={provides:function(e){var t=!1;cr.matchMedia&&(t=cr.matchMedia("(prefers-reduced-motion: reduce)").matches),e.missingIconAbstract=function(){var i=[],r={fill:"currentColor"},a={attributeType:"XML",repeatCount:"indefinite",dur:"2s"};i.push({tag:"path",attributes:oe(oe({},r),{},{d:"M156.5,447.7l-12.6,29.5c-18.7-9.5-35.9-21.2-51.5-34.9l22.7-22.7C127.6,430.5,141.5,440,156.5,447.7z M40.6,272H8.5 c1.4,21.2,5.4,41.7,11.7,61.1L50,321.2C45.1,305.5,41.8,289,40.6,272z M40.6,240c1.4-18.8,5.2-37,11.1-54.1l-29.5-12.6 C14.7,194.3,10,216.7,8.5,240H40.6z M64.3,156.5c7.8-14.9,17.2-28.8,28.1-41.5L69.7,92.3c-13.7,15.6-25.5,32.8-34.9,51.5 L64.3,156.5z M397,419.6c-13.9,12-29.4,22.3-46.1,30.4l11.9,29.8c20.7-9.9,39.8-22.6,56.9-37.6L397,419.6z M115,92.4 c13.9-12,29.4-22.3,46.1-30.4l-11.9-29.8c-20.7,9.9-39.8,22.6-56.8,37.6L115,92.4z M447.7,355.5c-7.8,14.9-17.2,28.8-28.1,41.5 l22.7,22.7c13.7-15.6,25.5-32.9,34.9-51.5L447.7,355.5z M471.4,272c-1.4,18.8-5.2,37-11.1,54.1l29.5,12.6 c7.5-21.1,12.2-43.5,13.6-66.8H471.4z M321.2,462c-15.7,5-32.2,8.2-49.2,9.4v32.1c21.2-1.4,41.7-5.4,61.1-11.7L321.2,462z M240,471.4c-18.8-1.4-37-5.2-54.1-11.1l-12.6,29.5c21.1,7.5,43.5,12.2,66.8,13.6V471.4z M462,190.8c5,15.7,8.2,32.2,9.4,49.2h32.1 c-1.4-21.2-5.4-41.7-11.7-61.1L462,190.8z M92.4,397c-12-13.9-22.3-29.4-30.4-46.1l-29.8,11.9c9.9,20.7,22.6,39.8,37.6,56.9 L92.4,397z M272,40.6c18.8,1.4,36.9,5.2,54.1,11.1l12.6-29.5C317.7,14.7,295.3,10,272,8.5V40.6z M190.8,50 c15.7-5,32.2-8.2,49.2-9.4V8.5c-21.2,1.4-41.7,5.4-61.1,11.7L190.8,50z M442.3,92.3L419.6,115c12,13.9,22.3,29.4,30.5,46.1 l29.8-11.9C470,128.5,457.3,109.4,442.3,92.3z M397,92.4l22.7-22.7c-15.6-13.7-32.8-25.5-51.5-34.9l-12.6,29.5 C370.4,72.1,384.4,81.5,397,92.4z"})});var s=oe(oe({},a),{},{attributeName:"opacity"}),o={tag:"circle",attributes:oe(oe({},r),{},{cx:"256",cy:"364",r:"28"}),children:[]};return t||o.children.push({tag:"animate",attributes:oe(oe({},a),{},{attributeName:"r",values:"28;14;28;28;14;28;"})},{tag:"animate",attributes:oe(oe({},s),{},{values:"1;0;1;1;0;1;"})}),i.push(o),i.push({tag:"path",attributes:oe(oe({},r),{},{opacity:"1",d:"M263.7,312h-16c-6.6,0-12-5.4-12-12c0-71,77.4-63.9,77.4-107.8c0-20-17.8-40.2-57.4-40.2c-29.1,0-44.3,9.6-59.2,28.7 c-3.9,5-11.1,6-16.2,2.4l-13.1-9.2c-5.6-3.9-6.9-11.8-2.6-17.2c21.2-27.2,46.4-44.7,91.2-44.7c52.3,0,97.4,29.8,97.4,80.2 c0,67.6-77.4,63.5-77.4,107.8C275.7,306.6,270.3,312,263.7,312z"}),children:t?[]:[{tag:"animate",attributes:oe(oe({},s),{},{values:"1;0;0;0;0;1;"})}]}),t||i.push({tag:"path",attributes:oe(oe({},r),{},{opacity:"0",d:"M232.5,134.5l7,168c0.3,6.4,5.6,11.5,12,11.5h9c6.4,0,11.7-5.1,12-11.5l7-168c0.3-6.8-5.2-12.5-12-12.5h-23 C237.7,122,232.2,127.7,232.5,134.5z"}),children:[{tag:"animate",attributes:oe(oe({},s),{},{values:"0;0;1;1;0;0;"})}]}),{tag:"g",attributes:{class:"missing"},children:i}}}},F2={hooks:function(){return{parseNodeAttributes:function(t,i){var r=i.getAttribute("data-fa-symbol"),a=r===null?!1:r===""?!0:r;return t.symbol=a,t}}}},O2=[RT,_2,y2,S2,b2,I2,L2,D2,U2,z2,F2];XT(O2,{mixoutsTo:Dn});Dn.noAuto;Dn.config;Dn.library;Dn.dom;Dn.parse;Dn.findIconDefinition;Dn.toHtml;var gi=Dn.icon;Dn.layer;Dn.text;Dn.counter;var B2={prefix:"fas",iconName:"minus",icon:[448,512,[8211,8722,10134,"subtract"],"f068","M0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32z"]},k2={prefix:"fas",iconName:"door-open",icon:[448,512,[],"f52b","M288 64l64 0 0 416c0 17.7 14.3 32 32 32l32 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-384c0-35.3-28.7-64-64-64l-96 0 0 0-160 0C60.7 0 32 28.7 32 64l0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l224 0c17.7 0 32-14.3 32-32l0-416zM160 256a32 32 0 1 1 64 0 32 32 0 1 1 -64 0z"]},H2={prefix:"fas",iconName:"stairs",icon:[576,512,[],"e289","M384 64c0-17.7 14.3-32 32-32l128 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0 0 96c0 17.7-14.3 32-32 32l-96 0 0 96c0 17.7-14.3 32-32 32l-96 0 0 96c0 17.7-14.3 32-32 32L32 480c-17.7 0-32-14.3-32-32s14.3-32 32-32l96 0 0-96c0-17.7 14.3-32 32-32l96 0 0-96c0-17.7 14.3-32 32-32l96 0 0-96z"]},G2={prefix:"fas",iconName:"gear",icon:[512,512,[9881,"cog"],"f013","M195.1 9.5C198.1-5.3 211.2-16 226.4-16l59.8 0c15.2 0 28.3 10.7 31.3 25.5L332 79.5c14.1 6 27.3 13.7 39.3 22.8l67.8-22.5c14.4-4.8 30.2 1.2 37.8 14.4l29.9 51.8c7.6 13.2 4.9 29.8-6.5 39.9L447 233.3c.9 7.4 1.3 15 1.3 22.7s-.5 15.3-1.3 22.7l53.4 47.5c11.4 10.1 14 26.8 6.5 39.9l-29.9 51.8c-7.6 13.1-23.4 19.2-37.8 14.4l-67.8-22.5c-12.1 9.1-25.3 16.7-39.3 22.8l-14.4 69.9c-3.1 14.9-16.2 25.5-31.3 25.5l-59.8 0c-15.2 0-28.3-10.7-31.3-25.5l-14.4-69.9c-14.1-6-27.2-13.7-39.3-22.8L73.5 432.3c-14.4 4.8-30.2-1.2-37.8-14.4L5.8 366.1c-7.6-13.2-4.9-29.8 6.5-39.9l53.4-47.5c-.9-7.4-1.3-15-1.3-22.7s.5-15.3 1.3-22.7L12.3 185.8c-11.4-10.1-14-26.8-6.5-39.9L35.7 94.1c7.6-13.2 23.4-19.2 37.8-14.4l67.8 22.5c12.1-9.1 25.3-16.7 39.3-22.8L195.1 9.5zM256.3 336a80 80 0 1 0 -.6-160 80 80 0 1 0 .6 160z"]},V2={prefix:"fas",iconName:"cube",icon:[512,512,[],"f1b2","M224.3-2.5c19.8-11.4 44.2-11.4 64 0L464.2 99c19.8 11.4 32 32.6 32 55.4l0 203c0 22.9-12.2 44-32 55.4L288.3 514.5c-19.8 11.4-44.2 11.4-64 0L48.5 413c-19.8-11.4-32-32.6-32-55.4l0-203c0-22.9 12.2-44 32-55.4L224.3-2.5zm207.8 360l0-166.1-143.8 83 0 166.1 143.8-83z"]},W2={prefix:"fas",iconName:"archway",icon:[512,512,[],"f557","M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z"]},X2={prefix:"fas",iconName:"rotate-right",icon:[512,512,["redo-alt","rotate-forward"],"f2f9","M488 192l-144 0c-9.7 0-18.5-5.8-22.2-14.8s-1.7-19.3 5.2-26.2l46.7-46.7c-75.3-58.6-184.3-53.3-253.5 15.9-75 75-75 196.5 0 271.5s196.5 75 271.5 0c8.2-8.2 15.5-16.9 21.9-26.1 10.1-14.5 30.1-18 44.6-7.9s18 30.1 7.9 44.6c-8.5 12.2-18.2 23.8-29.1 34.7-100 100-262.1 100-362 0S-25 175 75 75c94.3-94.3 243.7-99.6 344.3-16.2L471 7c6.9-6.9 17.2-8.9 26.2-5.2S512 14.3 512 24l0 144c0 13.3-10.7 24-24 24z"]},$2={prefix:"fas",iconName:"lock",icon:[384,512,[128274],"f023","M128 96l0 64 128 0 0-64c0-35.3-28.7-64-64-64s-64 28.7-64 64zM64 160l0-64C64 25.3 121.3-32 192-32S320 25.3 320 96l0 64c35.3 0 64 28.7 64 64l0 224c0 35.3-28.7 64-64 64L64 512c-35.3 0-64-28.7-64-64L0 224c0-35.3 28.7-64 64-64z"]},Y2={prefix:"fas",iconName:"rotate-left",icon:[512,512,["rotate-back","rotate-backward","undo-alt"],"f2ea","M24 192l144 0c9.7 0 18.5-5.8 22.2-14.8s1.7-19.3-5.2-26.2l-46.7-46.7c75.3-58.6 184.3-53.3 253.5 15.9 75 75 75 196.5 0 271.5s-196.5 75-271.5 0c-10.2-10.2-19-21.3-26.4-33-9.5-14.9-29.3-19.3-44.2-9.8s-19.3 29.3-9.8 44.2C49.7 408.7 61.4 423.5 75 437 175 537 337 537 437 437S537 175 437 75C342.8-19.3 193.3-24.7 92.7 58.8L41 7C34.1 .2 23.8-1.9 14.8 1.8S0 14.3 0 24L0 168c0 13.3 10.7 24 24 24z"]},q2={prefix:"fas",iconName:"plus",icon:[448,512,[10133,61543,"add"],"2b","M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z"]},Z2={prefix:"fas",iconName:"circle-info",icon:[512,512,["info-circle"],"f05a","M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z"]};function Wr(n){return JSON.stringify(n)}function K2(n,e,t=.6,i=0){return Math.max(n,e*t,i)}function Y0(n,e,t,i){const r=Math.max(i,n+e*t);return{dimension:r,clampedBoundaryDelta:e*(r-n)}}function Sl(n,e,t){const i={...n},r=[];for(const a of["x","y","z"]){const s=e.max[a]-e.min[a],o=t.max[a]-t.min[a];let l=0;if(s>o){const c=(e.min[a]+e.max[a])/2;l=(t.min[a]+t.max[a])/2-c}else e.min[a]<t.min[a]?l=t.min[a]-e.min[a]:e.max[a]>t.max[a]&&(l=t.max[a]-e.max[a]);l!==0&&(i[a]+=l,r.push(a))}return{position:i,constrainedAxes:r}}function j2(n,e,t,i){if(ru(e,t,i))return{state:e,constrained:!1};if(!ru(n,t,i))return{state:n,constrained:!0};let r=0,a=1;for(let s=0;s<52;s+=1){const o=(r+a)/2,l=mm(n,e,o);ru(l,t,i)?r=o:a=o}return{state:mm(n,e,r),constrained:!0}}function zf(n,e){const{x:t,y:i,z:r,w:a}=e,s=[[1-2*(i*i+r*r),2*(t*i-r*a),2*(t*r+i*a)],[2*(t*i+r*a),1-2*(t*t+r*r),2*(i*r-t*a)],[2*(t*r-i*a),2*(i*r+t*a),1-2*(t*t+i*i)]],o=[n.size.x/2,n.size.y/2,n.size.z/2],l=s.map(c=>Math.abs(c[0])*o[0]+Math.abs(c[1])*o[1]+Math.abs(c[2])*o[2]);return{min:{x:n.position.x-l[0],y:n.position.y-l[1],z:n.position.z-l[2]},max:{x:n.position.x+l[0],y:n.position.y+l[1],z:n.position.z+l[2]}}}function mm(n,e,t){const i=(r,a)=>r+(a-r)*t;return{position:{x:i(n.position.x,e.position.x),y:i(n.position.y,e.position.y),z:i(n.position.z,e.position.z)},size:{x:i(n.size.x,e.size.x),y:i(n.size.y,e.size.y),z:i(n.size.z,e.size.z)}}}function ru(n,e,t){const i=zf(n,e),r=1e-9;return["x","y","z"].every(a=>i.min[a]>=t.min[a]-r&&i.max[a]<=t.max[a]+r)}const ti=.025;function kn(n,e=ti){const t=Math.max(e,Number.EPSILON);return{origin:{x:n.baseX,y:n.minY,z:n.baseZ},step:{x:n.height*t,y:n.width*t,z:n.height*t}}}function Ks(n,e,t=["x","y","z"]){return{x:t.includes("x")?au(n.x,e.origin.x,e.step.x):n.x,y:t.includes("y")?au(n.y,e.origin.y,e.step.y):n.y,z:t.includes("z")?au(n.z,e.origin.z,e.step.z):n.z}}function Ff(n,e,t=["x","y","z"]){return{x:t.includes("x")?su(n.x,e.step.x):n.x,y:t.includes("y")?su(n.y,e.step.y):n.y,z:t.includes("z")?su(n.z,e.step.z):n.z}}function J2(n,e=3){const r=1/(ti*2)-Math.max(0,e-1)*12/2,a={x:n.step.x*12,y:n.step.y*6,z:n.step.z*12};return Array.from({length:e},(s,o)=>({size:{...a},position:{x:n.origin.x+n.step.x*6,y:n.origin.y+n.step.y*(r+o*12),z:n.origin.z+n.step.z*6}}))}function au(n,e,t){return!Number.isFinite(t)||t<=0?n:e+Math.round((n-e)/t)*t}function su(n,e){return!Number.isFinite(e)||e<=0?n:Math.max(e,Math.round(n/e)*e)}function Q2(n){return{schema:"kirigami-module-preset",version:"0.1",name:n.name,createdAt:n.createdAt,authoring:{paper:{format:"A4",foldDimension:"long"},snap:{enabled:n.snapEnabled,percentage:n.snapPercentage,origin:{...n.snapGrid.origin},step:{...n.snapGrid.step}},editor:n.editorState},request:n.request}}function eC(n,e,t,i,r){return Of([n],e,t,i,void 0)}function Of(n,e,t,i,r){const a={x:0,y:0,z:0},s=[],o=[];for(const l of t){const c=Math.max(0,i[l]),u=new Map;for(let f=0;f<n.length;f+=1){const h=n[f],m=r?.[f];for(const v of e){const g=[{coordinate:h.min[l],response:m?.min[l]??1},{coordinate:h.max[l],response:m?.max[l]??1}];for(const p of g)if(!(Math.abs(p.response)<=1e-9))for(const x of[v.min[l],v.max[l]]){const b=(x-p.coordinate)/p.response;if(Math.abs(b)>c+1e-9)continue;const _=b.toFixed(8),A=u.get(_);A?A.support+=1:u.set(_,{delta:b,support:1,coordinate:x,movingBounds:h,targetBounds:v,translationResponse:m})}}}const d=[...u.values()].sort((f,h)=>h.support-f.support||Math.abs(f.delta)-Math.abs(h.delta))[0];d&&(a[l]=d.delta,s.push(l),o.push({axis:l,coordinate:d.coordinate,kind:"edge",movingBounds:d.movingBounds,targetBounds:d.targetBounds,translationResponse:d.translationResponse}))}return{delta:a,snappedAxes:s,alignments:o}}function tC(n,e,t,i,r){const a={x:0,y:0,z:0},s=[],o=[];for(const l of t){const c=Math.max(0,i[l]),u=(n.min[l]+n.max[l])/2,d=((r?.min[l]??1)+(r?.max[l]??1))/2;if(Math.abs(d)<=1e-9)continue;let f=null;for(const h of e){const m=(h.min[l]+h.max[l])/2,v=(m-u)/d;Math.abs(v)>c+1e-9||(!f||Math.abs(v)<Math.abs(f.delta)-1e-9)&&(f={delta:v,coordinate:m,target:h})}f&&(a[l]=f.delta,s.push(l),o.push({axis:l,coordinate:f.coordinate,kind:"center",movingBounds:n,targetBounds:f.target,translationResponse:r}))}return{delta:a,snappedAxes:s,alignments:o}}function nC(n,e,t,i,r){const a={x:0,y:0,z:0},s=[],o=[];for(const l of t){const c=Math.max(0,i[l]),u=(n.min[l]+n.max[l])/2,d=((r?.min[l]??1)+(r?.max[l]??1))/2;if(Math.abs(d)<=1e-9)continue;let f=null;for(let h=0;h<e.length;h+=1)for(let m=h+1;m<e.length;m+=1){const v=e[h],g=e[m],p=(v.min[l]+v.max[l])/2,x=(g.min[l]+g.max[l])/2,b=p<=x?v:g,_=p<=x?g:v;if(b.max[l]>_.min[l]+1e-9)continue;const A=(b.max[l]+_.min[l])/2,w=(A-u)/d;Math.abs(w)>c+1e-9||(!f||Math.abs(w)<Math.abs(f.delta)-1e-9)&&(f={delta:w,coordinate:A,lower:b,upper:_})}f&&(a[l]=f.delta,s.push(l),o.push({axis:l,coordinate:f.coordinate,kind:"midpoint",movingBounds:n,targetBounds:f.lower,secondaryTargetBounds:f.upper,translationResponse:r}))}return{delta:a,snappedAxes:s,alignments:o}}function iC(n,e,t,i,r){const a={x:0,y:0,z:0},s=[],o=[];for(const l of t){const c=Math.max(0,i[l]),u=(n.min[l]+n.max[l])/2,d=((r?.min[l]??1)+(r?.max[l]??1))/2;if(Math.abs(d)<=1e-9)continue;let f=null;for(const h of e[l]??[]){const m=(h.firstCoordinate+h.secondCoordinate)/2,v=(m-u)/d;Math.abs(v)>c+1e-9||(!f||Math.abs(v)<Math.abs(f.delta)-1e-9)&&(f={delta:v,coordinate:m,pair:h})}f&&(a[l]=f.delta,s.push(l),o.push({axis:l,coordinate:f.coordinate,kind:"midpoint",movingBounds:n,targetBounds:f.pair.firstBounds,secondaryTargetBounds:f.pair.secondBounds,translationResponse:r}))}return{delta:a,snappedAxes:s,alignments:o}}function q0(n,e,t,i,r,a,s){let o=null;for(const l of i)for(const c of[l.min[r],l.max[r]])t*(c-n)<s-1e-9||Math.abs(c-e)>a+1e-9||(o===null||Math.abs(c-e)<Math.abs(o-e)-1e-9)&&(o=c);return o===null?{boundary:e,dimension:Math.max(s,t*(e-n)),snapped:!1}:{boundary:o,dimension:t*(o-n),snapped:!0}}const rC=16722474,ya=8;function aC(n,e,t){return{min:{x:n.min.x+e.x*(t?.min.x??1),y:n.min.y+e.y*(t?.min.y??1),z:n.min.z+e.z*(t?.min.z??1)},max:{x:n.max.x+e.x*(t?.max.x??1),y:n.max.y+e.y*(t?.max.y??1),z:n.max.z+e.z*(t?.max.z??1)}}}function ou(n,e){return(n.min[e]+n.max[e])/2}function sC(n,e){const t=aC(n.movingBounds,e,n.translationResponse),i=n.targetBounds,r=n.secondaryTargetBounds,a=ou(t,"x"),s=Math.min(t.min.y,i.min.y,r?.min.y??1/0),o=Math.max(t.max.y,i.max.y,r?.max.y??-1/0),l=Math.min(t.min.z,i.min.z,r?.min.z??1/0),c=Math.max(t.max.z,i.max.z,r?.max.z??-1/0);if(n.axis==="z")return[new E(a,s-ya,n.coordinate),new E(a,o+ya,n.coordinate)];if(n.axis==="y")return[new E(a,n.coordinate,l-ya),new E(a,n.coordinate,c+ya)];const u=(ou(t,"y")+ou(i,"y"))/2;return[new E(n.coordinate,u,l-ya),new E(n.coordinate,u,c+ya)]}function oC(){const n=new jn;n.name="module-alignment-guides";function e(){for(const i of[...n.children]){n.remove(i);const r=i;r.geometry.dispose(),r.material.dispose()}}function t(i,r){e();for(const a of i){const s=new ct().setFromPoints(sC(a,r)),o=new Ai({color:rC,dashSize:7,gapSize:5,depthTest:!1,transparent:!0,opacity:.95}),l=new Ws(s,o);l.computeLineDistances(),l.renderOrder=1e3,n.add(l)}}return{group:n,clear:e,show:t}}function Od(n){const e=Qa(n.stepCount),t=n.runRise/e,i=Math.max(0,n.landingLength??0),r=Math.max(0,n.baseHeight??0),a=n.runRise+i,s=Mn(n.orientationQuarterTurns??0),o=n.min.x+n.width/2,l=n.min.y+a/2;return Array.from({length:e},(c,u)=>{const d=r+t*(u+1),f=u===e-1,h=t+(f?i:0),m=0,v=t*(u+.5)+(f?i/2:0)-a/2,g=lC(m,v,s),p=s%2===1;return{stepIndex:u,size:{x:p?h:n.width,y:p?n.width:h,z:d},position:{x:o+g.x,y:l+g.y,z:n.min.z+d/2}}})}function Gt(n){const e=Mn(n.orientationQuarterTurns??0)%2===1,i=n.profile==="stepped-roof"?n.runRise*2:n.runRise+Math.max(0,n.landingLength??0),r=n.min.x+n.width/2,a=n.min.y+i/2,s=e?i:n.width,o=e?n.width:i;return{min:{x:r-s/2,y:a-o/2,z:n.min.z},max:{x:r+s/2,y:a+o/2,z:n.min.z+Math.max(0,n.baseHeight??0)+n.runRise}}}function gm(n,e,t){const i=Gt(n),r={...n,min:{...n.min},baseHeight:Math.max(0,t-n.runRise)},a=Gt(r),s=e>0?"min":"max";return r.min.z+=i[s].z-a[s].z,r}function Bd(n,e,t,i){const r=Gt(n),a={...n,min:{...n.min}},o=Mn(n.orientationQuarterTurns??0)%2===1,l=e==="z"?"runRise":e==="x"?o?"totalRun":"width":o?"width":"totalRun";l==="width"?a.width=i:l==="runRise"?a.runRise=i:n.profile==="stepped-roof"?a.runRise=i/2:a.landingLength=Math.max(0,i-n.runRise);const c=Gt(a),u=t>0?"min":"max";a.min[e]+=r[u][e]-c[u][e];for(const d of["x","y","z"]){if(d===e||n.profile==="stepped-roof"&&e!=="z"&&d==="z")continue;const f=(r.min[d]+r.max[d])/2,h=(c.min[d]+c.max[d])/2;a.min[d]+=f-h}return a}function vm(n,e,t,i){const r=Bd(n,e,1,i),a=Gt(r);return r.min[e]+=t-a.min[e],r}function Mn(n){return(Math.round(n)%4+4)%4}function lC(n,e,t){return t===1?{x:-e,y:n}:t===2?{x:-n,y:-e}:t===3?{x:e,y:-n}:{x:n,y:e}}function Z0(n,e=0,t=0){const i=Qa(n),r=1/i,a=1+Math.max(0,e),s=Math.max(0,t),o=[{run:0,rise:0},{run:a,rise:0},{run:a,rise:s+1}];for(let l=i-1;l>=0;l-=1)o.push({run:l*r,rise:s+(l+1)*r}),l>0&&o.push({run:l*r,rise:s+l*r});return o}function cC(n,e=0,t=0){const i=Z0(n,e,t),r=1+Math.max(0,e),a=(o,l)=>({x:o,y:l.run-r/2,z:l.rise}),s=[];for(const o of[-.5,.5])i.forEach((l,c)=>{const u=i[(c+1)%i.length];s.push({start:a(o,l),end:a(o,u)})});return i.forEach(o=>{s.push({start:a(-.5,o),end:a(.5,o)})}),s}function Qa(n){return Number.isFinite(n)?Math.min(12,Math.max(2,Math.round(n))):5}function uC(n,e,t){return t===1?{x:-e,y:n}:t===2?{x:-n,y:-e}:t===3?{x:e,y:-n}:{x:n,y:e}}function kd(n){const e=Qa(n.stepCount),t=n.runRise/e,i=n.min.x+n.width/2,r=n.min.y+n.runRise,a=Mn(n.orientationQuarterTurns??0),s=a%2===1,o=Math.max(0,n.baseHeight??0),l=[];for(const c of["left","right"])for(let u=0;u<e;u+=1){const d=o+t*(u+1),f=c==="left"?-n.runRise+t*(u+.5):n.runRise-t*(u+.5),h=uC(0,f,a);l.push({stepIndex:l.length,side:c,size:{x:s?t:n.width,y:s?n.width:t,z:d},position:{x:i+h.x,y:r+h.y,z:n.min.z+d/2}})}return l}function K0(n,e=0){const t=Qa(n),i=1/t,r=Math.max(0,e),a=[{run:0,rise:0},{run:2,rise:0}];for(let s=1;s<=t;s+=1)a.push({run:2-(s-1)*i,rise:r+s*i}),a.push({run:2-s*i,rise:r+s*i});for(let s=t;s>=1;s-=1)a.push({run:(s-1)*i,rise:r+s*i}),a.push({run:(s-1)*i,rise:r+(s-1)*i});return a}function dC(n,e=0){return fC(K0(n,e))}function fC(n){const e=(i,r)=>({x:i,y:r.run-1,z:r.rise}),t=[];for(const i of[-.5,.5])n.forEach((r,a)=>{const s=n[(a+1)%n.length];t.push({start:e(i,r),end:e(i,s)})});return n.forEach(i=>{t.push({start:e(-.5,i),end:e(.5,i)})}),t}const hC=`
  <svg class="four-pane-window-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <rect x="3" y="3" width="18" height="18" rx="0.5"></rect>
    <path d="M12 3v18M3 12h18"></path>
  </svg>
`,pC=`
  <svg class="roof-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="M3 11.7c0-.6.3-1.2.8-1.6l6.9-5.8a2 2 0 0 1 2.6 0l6.9 5.8c.5.4.8 1 .8 1.6V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7.3Z"></path>
  </svg>
`;function mC(n){n.innerHTML=`
    <main class="app-shell">
      <header class="topbar">
        <div class="brand"><span class="wordmark">MODUFOLD</span></div>
        <div class="engine-controls">
          <button class="connection" id="connection" type="button" aria-pressed="false" title="Open diagnostics"><i></i><span>engine</span></button>
        </div>
        <div class="topbar-actions">
          <input id="load-preset-input" type="file" accept="application/json,.json" hidden />
          <button class="topbar-button topbar-button-secondary" id="load-preset" type="button"><span>import</span></button>
          <button class="topbar-button" id="save-preset" type="button"><span>download</span></button>
        </div>
      </header>

      <aside class="toolrail" aria-label="Scene tools">
        <button class="tool" id="add-box" title="Box" aria-label="Box">
          <span class="tool-icon">${gi(V2).html.join("")}</span>
        </button>
        <button class="tool" id="add-stair" title="Stairs" aria-label="Stairs">
          <span class="tool-icon">${gi(H2).html.join("")}</span>
        </button>
        <button class="tool" id="add-roof" title="Stepped roof" aria-label="Stepped roof">
          <span class="tool-icon">${pC}</span>
        </button>
        <button class="tool" id="add-door" title="Door" aria-label="Door opening on YZ plane">
          <span class="tool-icon">${gi(k2).html.join("")}</span>
        </button>
        <button class="tool" id="add-arch" title="Arch" aria-label="Arched opening on YZ plane">
          <span class="tool-icon">${gi(W2).html.join("")}</span>
        </button>
        <button class="tool" id="add-window" title="Four-panel window" aria-label="Four-panel window opening on YZ plane">
          <span class="tool-icon">${hC}</span>
        </button>
        <div class="tool-spacer"></div>
        <button class="tool utility-tool" id="viewport-help-toggle" type="button" aria-expanded="false" aria-controls="viewport-help" title="Show interaction help" aria-label="Show interaction help">
          <span class="tool-icon" aria-hidden="true">${gi(Z2).html.join("")}</span>
        </button>
        <button class="tool utility-tool" id="diagnostics-toggle" type="button" aria-pressed="false" title="Open diagnostics">
          <span class="tool-icon" aria-hidden="true">${gi(G2).html.join("")}</span>
        </button>
      </aside>

      <section class="viewport-wrap" aria-label="3D prism editor">
        <div class="viewport" id="viewport"></div>
        <div class="kirigami-loading" id="kirigami-loading" role="status" aria-live="polite" aria-label="Generating kirigami view" hidden>
          <span class="kirigami-loading-spinner" aria-hidden="true"></span>
          <span class="kirigami-loading-label">generating kirigami</span>
        </div>
        <button class="template-preview" id="template-preview" type="button" aria-label="Open latest two-dimensional kirigami template" title="Open template view" disabled></button>
        <section class="template-workspace" id="template-workspace" aria-label="Fabrication template view" hidden>
          <header class="template-workspace-header">
            <span>template</span>
            <div class="template-workspace-actions">
              <button id="template-cricut-export" type="button" disabled>cricut svg</button>
              <button id="template-cricut-perforated-export" type="button" title="Fold lines as perforation cuts: dashes for mountain folds, dots for valley folds" disabled hidden>perforated svg</button>
              <button id="template-print" type="button">print</button>
              <button class="template-workspace-close" id="template-workspace-close" type="button" aria-label="Close template view" title="Close template view">×</button>
            </div>
          </header>
          <div class="template-workspace-stage" id="template-workspace-stage" aria-label="Generated flat cutting and folding template"></div>
        </section>
        <div class="translation-gizmo" id="translation-gizmo" aria-label="Move selected module along a world axis" hidden></div>
        <div class="uniform-scale-control" id="uniform-scale-control">
          <div class="uniform-scale-slider-panel" id="uniform-scale-slider-panel" hidden>
            <output id="uniform-scale-output" for="uniform-scale-slider">100%</output>
            <input class="uniform-scale-slider" id="uniform-scale-slider" type="range" min="25" max="200" step="2.5" value="100" orient="vertical" aria-label="Uniform module scale percentage" />
          </div>
          <button class="uniform-scale-toggle" id="uniform-scale-toggle" type="button" aria-pressed="false" aria-label="Open uniform module scale" title="Uniform scale">
            <img src="./magnifier.svg" alt="" aria-hidden="true" />
          </button>
        </div>
        <div class="diagnostics-overlay" id="diagnostics-overlay" aria-label="Diagnostics" hidden>
          <section class="diagnostic-field">
            <header>
              <div><h2>Current JSON</h2><small id="diagnostic-json-meta">Current scene request</small></div>
              <button class="diagnostic-download" id="download-json" type="button">DOWNLOAD</button>
            </header>
            <textarea id="json-output" readonly spellcheck="false" aria-label="Current JSON"></textarea>
          </section>
          <section class="diagnostic-field">
            <header>
              <div><h2>Timestamped logs</h2><small id="diagnostic-log-meta">0 entries</small></div>
              <button class="diagnostic-download" id="download-logs" type="button">DOWNLOAD</button>
            </header>
            <textarea id="log-output" readonly spellcheck="false" aria-label="Timestamped logs"></textarea>
          </section>
        </div>
        <div class="viewport-help" id="viewport-help" role="status" hidden>Hover a face or cut edge to highlight · Drag the highlight to extend · Drag the fixed gizmo to move · Ctrl+C / Ctrl+V to copy / paste · Shift-click to add or remove · Drag background to orbit · Click background or Esc to deselect</div>
        <button class="snap-toggle" id="snap-toggle" aria-pressed="true" aria-label="Disable ${ti*100}% position and scale snapping" title="Snapping locked to ${ti*100}% of the fitted sheet">
          <span class="snap-lock-icon" aria-hidden="true">${gi($2).html.join("")}</span>
        </button>
        <button class="view-mode-toggle" id="view-mode-toggle" aria-pressed="false">kirigami</button>
      </section>

      <aside class="inspector" aria-label="Module inspector">
        <div class="panel-heading"><span>inspector</span><small id="selection-count">1 selected</small></div>
        <div class="layer-list" id="layer-list">
          <section class="layer-properties" id="layer-properties">
            <label class="name-field">
              <span>name</span>
              <input id="object-name" value="Box 01" />
            </label>
            <div class="field-group">
              <h2>size</h2>
              <div class="triplet" data-group="size">
                <label><span>W</span><input type="number" min="1" step="10" data-axis="x" /></label>
                <label><span>D</span><input type="number" min="1" step="10" data-axis="y" /></label>
                <label><span>H</span><input type="number" min="1" step="10" data-axis="z" /></label>
              </div>
            </div>
            <div class="field-group">
              <h2>position</h2>
              <div class="triplet" data-group="position">
                <label><span>X</span><input type="number" step="10" data-axis="x" /></label>
                <label><span>Y</span><input type="number" step="10" data-axis="y" /></label>
                <label><span>Z</span><input type="number" step="10" data-axis="z" /></label>
              </div>
            </div>
            <div class="field-group">
              <h2>rotation</h2>
              <div class="quarter-turns" id="quarter-turns" role="group" aria-label="Z-axis rotation">
                <button type="button" data-quarter-turn="0" aria-pressed="true">0°</button>
                <button type="button" data-quarter-turn="1" aria-pressed="false">90°</button>
                <button type="button" data-quarter-turn="2" aria-pressed="false">180°</button>
              </div>
            </div>
            <div class="field-group stair-controls" id="stair-controls" hidden>
              <h2 id="stepped-module-heading">staircase</h2>
              <label class="single-field"><span>steps</span><select id="stair-step-count">
                ${Array.from({length:11},(e,t)=>`<option${t+2===5?" selected":""}>${t+2}</option>`).join("")}
              </select></label>
              <p id="stair-unit-readout"></p>
            </div>
            <div class="field-group window-controls" id="window-controls" hidden>
              <h2>window</h2>
              <label class="single-field"><span>type</span><select id="window-type" disabled>
                <option value="four-panel">4 panel</option>
              </select></label>
              <label class="window-panel-spacing-field">
                <span class="window-panel-spacing-heading"><span>panel spacing</span><output id="window-panel-spacing-output" for="window-panel-spacing">1</output></span>
                <span class="bounded-slider-row">
                  <span id="window-panel-spacing-min">1</span>
                  <input id="window-panel-spacing" type="range" min="1" max="2" step="any" value="1" aria-label="Window panel spacing" />
                  <span id="window-panel-spacing-max">2</span>
                </span>
              </label>
            </div>
            <div class="field-group arch-controls" id="arch-controls" hidden>
              <h2>arch</h2>
              <label class="single-field"><span>mode</span><select id="arch-mode">
                <option value="arch">arch</option>
                <option value="arcade">arcade</option>
              </select></label>
              <div id="arcade-controls" hidden>
                <label class="single-field"><span>arches</span><select id="arcade-arch-count">
                  ${Array.from({length:12},(e,t)=>`<option>${t+1}</option>`).join("")}
                </select></label>
                <label class="single-field"><span>pier</span><input id="arcade-pier-thickness" type="number" min="1" step="1" /></label>
                <label class="single-field"><span>supports</span><select id="arcade-supports">
                  <option value="none">none</option>
                  <option value="top">top</option>
                  <option value="bottom">bottom</option>
                  <option value="both">both</option>
                </select></label>
              </div>
            </div>
            <div class="field-group engine-group">
              <h2>engine</h2>
              <div class="engine-fields">
                <label><span>axis</span><select id="axis-order"><option>XZ</option><option>ZX</option></select></label>
                <label><span>fold</span><input id="fold-angle" type="number" min="0" max="180" step="5" value="90" /></label>
              </div>
            </div>
            <div class="field-group misc-group">
              <h2>misc.</h2>
              <div class="inspector-actions">
                <button class="duplicate-action" id="duplicate-box" type="button">duplicate</button>
                <button class="inspector-delete" id="delete-selection" type="button">delete</button>
                <button class="copy-json-action" id="copy-module-json" type="button">copy json</button>
              </div>
            </div>
          </section>
        </div>
        <div id="layer-properties-stash" hidden></div>
        <div class="history-actions" role="group" aria-label="Edit history">
          <button id="undo-change" type="button" aria-label="Undo" title="Undo (Ctrl+Z)" disabled>${gi(Y2).html.join("")}</button>
          <button id="redo-change" type="button" aria-label="Redo" title="Redo (Ctrl+Y)" disabled>${gi(X2).html.join("")}</button>
        </div>
      </aside>
    </main>
  `}function gC(n){const{elements:e}=n,t=[];let i=null,r="Current scene",a=!1;function s(){const u=i??{request:n.buildCurrentRequest()};e.jsonOutput.value=JSON.stringify(u,null,2),e.logOutput.value=t.map(f=>`[${f.timestamp}] ${f.state.toUpperCase()}  ${f.title}
${f.detail}`).join(`

`);const d=n.getModuleCount();e.jsonMeta.textContent=`${r} · ${d} box${d===1?"":"es"}`,e.logMeta.textContent=`${t.length} ${t.length===1?"entry":"entries"}`}function o(u,d,f){const h=document.createElement("a"),m=URL.createObjectURL(new Blob([u],{type:f}));h.href=m,h.download=d,h.click(),e.viewport.dataset.lastDiagnosticDownload=d,window.setTimeout(()=>URL.revokeObjectURL(m),0)}function l(){return new Date().toISOString().replace(/[:.]/g,"-")}const c={clearCurrent(){i=null,r="Current scene",s()},downloadCurrentJson(){o(e.jsonOutput.value,`kirigami-current-${l()}.json`,"application/json")},downloadLogs(){o(e.logOutput.value,`kirigami-logs-${l()}.txt`,"text/plain")},printLatestTemplate(){if(e.templatePreview.dataset.ready!=="true")return;const u=new Date().toISOString();e.templatePreview.dataset.printInvokedAt=u,e.viewport.dataset.printInvokedAt=u,c.showResult("Print dialog opened","Latest kirigami template prepared for A4 portrait printing.","success"),window.print()},refresh:s,setCurrent(u,d){i=u,r=d,s()},showResult(u,d,f){t.push({timestamp:new Date().toISOString(),title:u,detail:d,state:f}),t.length>250&&t.shift(),e.toggle.dataset.state=f,e.toggle.dataset.unread=String(!a),e.toggle.title=`${u}: ${d}`,s()},toggle(){n.closeTransientControls(),a=!a,e.overlay.hidden=!a,e.toggle.classList.toggle("active",a),e.toggle.setAttribute("aria-pressed",String(a)),e.toggle.title=a?"Close diagnostics":"Open diagnostics",e.toggle.dataset.unread="false",e.connection.classList.toggle("active",a),e.connection.setAttribute("aria-pressed",String(a)),e.connection.title=a?"Close diagnostics":"Open diagnostics",e.root.dataset.diagnosticsOpen=String(a),a&&s()}};return c}function vC(n){let e=[],t=0,i=null;return{fold(r,a,s){t+=1;const o=t;i!==null&&window.cancelAnimationFrame(i),i=null,e.forEach(d=>d.cancel()),e=[];const l=window.matchMedia("(prefers-reduced-motion: reduce)").matches,c=Array.from(r.querySelectorAll(":scope > .field-group")).filter(d=>getComputedStyle(d).display!=="none"),u=a==="open"?c:[...c].reverse();if(n.dataset.inspectorFoldState=a==="open"?"opening":"closing",r.dataset.foldState=n.dataset.inspectorFoldState,l){r.style.pointerEvents="",c.forEach(d=>{d.dataset.foldState=a==="open"?"expanded":"collapsed"}),n.dataset.inspectorFoldState=a==="open"?"expanded":"collapsed",r.dataset.foldState=n.dataset.inspectorFoldState,s?.();return}r.style.pointerEvents="none",e=u.map((d,f)=>{const m={height:`${Math.max(1,d.getBoundingClientRect().height)}px`,opacity:1,transform:"perspective(600px) rotateX(0deg) translateY(0)",clipPath:"inset(0 0 0 0)"},v={height:"0px",opacity:.15,transform:"perspective(600px) rotateX(-76deg) translateY(-0.35rem)",clipPath:"inset(0 0 100% 0)"};d.dataset.foldState=a==="open"?"opening":"closing",d.dataset.foldOrder=String(f+1);const g=d.animate(a==="open"?[v,m]:[m,v],{duration:125,delay:f*125,easing:"cubic-bezier(0.22, 0.61, 0.36, 1)",fill:"both"});return g.pause(),g.currentTime=0,g}),i=window.requestAnimationFrame(()=>{o===t&&(i=window.requestAnimationFrame(()=>{o===t&&(i=null,e.forEach(d=>d.play()))}))}),Promise.all(e.map(d=>d.finished)).then(()=>{o===t&&(e=[],r.style.pointerEvents="",c.forEach(d=>{d.getAnimations().forEach(f=>f.cancel()),d.dataset.foldState=a==="open"?"expanded":"collapsed"}),n.dataset.inspectorFoldState=a==="open"?"expanded":"collapsed",r.dataset.foldState=n.dataset.inspectorFoldState,s?.())}).catch(()=>{})}}}const xC="The browser engine stopped unexpectedly.";function _C(n){let e=null,t=1;const i=new Map;function r(){e?.terminate(),e=null;const s=[...i.values()];i.clear();for(const o of s)o.reject(new Error(xC))}function a(){if(e)return e;const s=n();s.addEventListener("message",l=>{const c=i.get(l.data.id);c&&(i.delete(l.data.id),c.resolve(l.data.response))});const o=l=>{l.preventDefault?.(),e===s&&r()};return s.addEventListener("error",o),s.addEventListener("messageerror",o),e=s,s}return{run(s){const o=a(),l=t;return t+=1,new Promise((c,u)=>{i.set(l,{resolve:c,reject:u}),o.postMessage({id:l,request:s})})}}}function yC(){return _C(()=>new Worker(new URL(""+new URL("engine-worker-6jL3yxn4.js",import.meta.url).href,import.meta.url),{type:"module"}))}function SC(n=yC()){return{async submit(e){const t=await n.run(e);if(!t.ok)throw new Error(t.error??"The engine rejected the request.");return t}}}function j0(n,e,t,i,r=1e-7){const a=Math.min(t,i),s=Math.max(t,i),o=MC(n.flatMap(u=>bC(u,e,r)),r),l=[];let c=a;for(const[u,d]of o){const f=Math.max(a,u),h=Math.min(s,d);if(!(h<=a+r||f>=s-r)&&(f>c+r&&l.push([c,f]),c=Math.max(c,h),c>=s-r))break}return c<s-r&&l.push([c,s]),l}function bC(n,e,t){const i=[];for(let r=0;r+2<n.indices.length;r+=3){const a=[lu(n,n.indices[r]),lu(n,n.indices[r+1]),lu(n,n.indices[r+2])];if(a.some(u=>u===null))continue;const s=a,o=[];for(const[u,d]of[[s[0],s[1]],[s[1],s[2]],[s[2],s[0]]]){const f=d[0]-u[0];if(Math.abs(f)<=t){Math.abs(u[0]-e)<=t&&o.push(u[1],d[1]);continue}const h=(e-u[0])/f;h<-t||h>1+t||o.push(u[1]+(d[1]-u[1])*h)}if(o.length<2)continue;const l=Math.min(...o),c=Math.max(...o);c>l+t&&i.push([l,c])}return i}function MC(n,e){const t=n.map(([r,a])=>[Math.min(r,a),Math.max(r,a)]).sort((r,a)=>r[0]-a[0]),i=[];for(const[r,a]of t){const s=i.at(-1);if(!s||r>s[1]+e){i.push([r,a]);continue}s[1]=Math.max(s[1],a)}return i}function lu(n,e){if(e===void 0||e<0)return null;const t=e*3,i=n.positions[t],r=n.positions[t+1];return!Number.isFinite(i)||!Number.isFinite(r)?null:[i,r]}pe.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ne},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};_n.line={uniforms:xf.merge([pe.common,pe.fog,pe.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		float trimSegmentAlpha( const in vec4 start, const in vec4 end ) {

			// compute the interpolation factor needed to trim the segment so it terminates
			// between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column

			// we need different nearEstimate formula for reversed and default depth buffer
			// a is positive with a reversed depth buffer so it can be used for controlling the code flow
			float nearEstimate = ( a > 0.0 ) ? ( - b / ( a + 1.0 ) ) : ( - 0.5 * b / a );

			return ( nearEstimate - start.z ) / ( end.z - start.z );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef USE_DASH

				float lineDistanceStart = dashScale * instanceDistanceStart;
				float lineDistanceEnd = dashScale * instanceDistanceEnd;

			#endif

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( start, end );
					end.xyz = mix( start.xyz, end.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceEnd = mix( lineDistanceStart, lineDistanceEnd, alpha );

					#endif

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					float alpha = trimSegmentAlpha( end, start );
					start.xyz = mix( end.xyz, start.xyz, alpha );

					#ifdef USE_DASH

						lineDistanceStart = mix( lineDistanceEnd, lineDistanceStart, alpha );

					#endif

				}

			}

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? lineDistanceStart : lineDistanceEnd;
				vUv = uv;

			#endif

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			float alpha = opacity;
			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};class Hd extends ri{constructor(e){super({type:"LineMaterial",uniforms:xf.clone(_n.line.uniforms),vertexShader:_n.line.vertexShader,fragmentShader:_n.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return"WORLD_UNITS"in this.defines}set worldUnits(e){e===!0!==this.worldUnits&&(this.needsUpdate=!0),e===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return"USE_DASH"in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return"USE_ALPHA_TO_COVERAGE"in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?this.defines.USE_ALPHA_TO_COVERAGE="":delete this.defines.USE_ALPHA_TO_COVERAGE)}}const xm=new Nt,Wo=new E;class J0 extends By{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";const e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],i=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(i),this.setAttribute("position",new ot(e,3)),this.setAttribute("uv",new ot(t,2))}applyMatrix4(e){const t=this.attributes.instanceStart,i=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),i.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new xd(t,6,1);return this.setAttribute("instanceStart",new sr(i,3,0)),this.setAttribute("instanceEnd",new sr(i,3,3)),this.instanceCount=this.attributes.instanceStart.count,this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));const i=new xd(t,6,1);return this.setAttribute("instanceColorStart",new sr(i,3,0)),this.setAttribute("instanceColorEnd",new sr(i,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new Ry(e.geometry)),this}fromLineSegments(e){const t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),xm.setFromBufferAttribute(t),this.boundingBox.union(xm))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qa),this.boundingBox===null&&this.computeBoundingBox();const e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){const i=this.boundingSphere.center;this.boundingBox.getCenter(i);let r=0;for(let a=0,s=e.count;a<s;a++)Wo.fromBufferAttribute(e,a),r=Math.max(r,i.distanceToSquared(Wo)),Wo.fromBufferAttribute(t,a),r=Math.max(r,i.distanceToSquared(Wo));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}}const cu=new Mt,_m=new E,ym=new E,Zt=new Mt,Kt=new Mt,pi=new Mt,uu=new E,du=new vt,jt=new Xy,Sm=new E,Xo=new Nt,$o=new qa,mi=new Mt;let vi,Dr;function bm(n,e,t){return mi.set(0,0,-e,1).applyMatrix4(n.projectionMatrix),mi.multiplyScalar(1/mi.w),mi.x=Dr/t.width,mi.y=Dr/t.height,mi.applyMatrix4(n.projectionMatrixInverse),mi.multiplyScalar(1/mi.w),Math.abs(Math.max(mi.x,mi.y))}function EC(n,e){const t=n.matrixWorld,i=n.geometry,r=i.attributes.instanceStart,a=i.attributes.instanceEnd,s=Math.min(i.instanceCount,r.count);for(let o=0,l=s;o<l;o++){jt.start.fromBufferAttribute(r,o),jt.end.fromBufferAttribute(a,o),jt.applyMatrix4(t);const c=new E,u=new E;vi.distanceSqToSegment(jt.start,jt.end,u,c),u.distanceTo(c)<Dr*.5&&e.push({point:u,pointOnLine:c,distance:vi.origin.distanceTo(u),object:n,face:null,faceIndex:o,uv:null,uv1:null})}}function wC(n,e,t){const i=e.projectionMatrix,a=n.material.resolution,s=n.matrixWorld,o=n.geometry,l=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,l.count),d=-e.near;vi.at(1,pi),pi.w=1,pi.applyMatrix4(e.matrixWorldInverse),pi.applyMatrix4(i),pi.multiplyScalar(1/pi.w),pi.x*=a.x/2,pi.y*=a.y/2,pi.z=0,uu.copy(pi),du.multiplyMatrices(e.matrixWorldInverse,s);for(let f=0,h=u;f<h;f++){if(Zt.fromBufferAttribute(l,f),Kt.fromBufferAttribute(c,f),Zt.w=1,Kt.w=1,Zt.applyMatrix4(du),Kt.applyMatrix4(du),Zt.z>d&&Kt.z>d)continue;if(Zt.z>d){const b=Zt.z-Kt.z,_=(Zt.z-d)/b;Zt.lerp(Kt,_)}else if(Kt.z>d){const b=Kt.z-Zt.z,_=(Kt.z-d)/b;Kt.lerp(Zt,_)}Zt.applyMatrix4(i),Kt.applyMatrix4(i),Zt.multiplyScalar(1/Zt.w),Kt.multiplyScalar(1/Kt.w),Zt.x*=a.x/2,Zt.y*=a.y/2,Kt.x*=a.x/2,Kt.y*=a.y/2,jt.start.copy(Zt),jt.start.z=0,jt.end.copy(Kt),jt.end.z=0;const v=jt.closestPointToPointParameter(uu,!0);jt.at(v,Sm);const g=gt.lerp(Zt.z,Kt.z,v),p=g>=-1&&g<=1,x=uu.distanceTo(Sm)<Dr*.5;if(p&&x){jt.start.fromBufferAttribute(l,f),jt.end.fromBufferAttribute(c,f),jt.start.applyMatrix4(s),jt.end.applyMatrix4(s);const b=new E,_=new E;vi.distanceSqToSegment(jt.start,jt.end,_,b),t.push({point:_,pointOnLine:b,distance:vi.origin.distanceTo(_),object:n,face:null,faceIndex:f,uv:null,uv1:null})}}}class bl extends Pt{constructor(e=new J0,t=new Hd({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){const e=this.geometry,t=e.attributes.instanceStart,i=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let s=0,o=0,l=t.count;s<l;s++,o+=2)_m.fromBufferAttribute(t,s),ym.fromBufferAttribute(i,s),r[o]=o===0?0:r[o-1],r[o+1]=r[o]+_m.distanceTo(ym);const a=new xd(r,2,1);return e.setAttribute("instanceDistanceStart",new sr(a,1,0)),e.setAttribute("instanceDistanceEnd",new sr(a,1,1)),this}raycast(e,t){const i=this.material.worldUnits,r=e.camera;if(r===null&&!i&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.'),i===!1&&(this.material.resolution.x===0||this.material.resolution.y===0))return;const a=e.params.Line2!==void 0&&e.params.Line2.threshold||0;vi=e.ray;const s=this.matrixWorld,o=this.geometry,l=this.material;Dr=l.linewidth+a,o.boundingSphere===null&&o.computeBoundingSphere(),$o.copy(o.boundingSphere).applyMatrix4(s);let c;if(i)c=Dr*.5;else{const d=Math.max(r.near,$o.distanceToPoint(vi.origin));c=bm(r,d,l.resolution)}if($o.radius+=c,vi.intersectsSphere($o)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),Xo.copy(o.boundingBox).applyMatrix4(s);let u;if(i)u=Dr*.5;else{const d=Math.max(r.near,Xo.distanceToPoint(vi.origin));u=bm(r,d,l.resolution)}Xo.expandByScalar(u),vi.intersectsBox(Xo)!==!1&&(i?EC(this,t):wC(this,r,t))}onBeforeRender(e){const t=this.material.uniforms;t&&t.resolution&&(e.getViewport(cu),this.material.uniforms.resolution.value.set(cu.z,cu.w))}}const ze=1,Ms=.51,Xr=2236962,Ml=16711680,El=16763955,AC=16770954,Gd=1470719,js=1470719,Ns="selection-visible-edges",Kl="selection-occluded-edges",TC=1.35,Q0=2.5,CC=1500,Mm=4,RC=new rt(Xr),Em=new rt(js),wm=new rt;function $r(n,e=Q0){if(e<=1){const a=new Wt(n.geometry,new Bn({color:n.material.color,depthTest:!0,depthWrite:!1,transparent:!0,opacity:n.material.opacity}));a.name=Ns,a.renderOrder=n.renderOrder+1,a.raycast=()=>{},n.add(a);return}const t=new J0().fromLineSegments(n),i=new bl(t,new Hd({color:n.material.color,dashed:!0,dashSize:n.material.dashSize,gapSize:n.material.gapSize,depthTest:!1,depthWrite:!1,linewidth:e,transparent:!0,opacity:n.material.opacity}));i.computeLineDistances(),i.name=Kl,i.renderOrder=n.renderOrder,i.raycast=()=>{},n.add(i);const r=new bl(t,new Hd({color:n.material.color,depthTest:!0,depthWrite:!1,linewidth:e,transparent:!0,opacity:n.material.opacity}));r.name=Ns,r.renderOrder=n.renderOrder+1,r.raycast=()=>{},n.add(r),n.material.visible=!1}function wl(n,e){n.material.color.set(e);const t=n.getObjectByName(Kl),i=n.getObjectByName(Ns);t?.material.color.set(e),i?.material.color.set(e)}function Al(n,e){const t=n.getObjectByName(Kl),i=n.getObjectByName(Ns);t instanceof bl&&(t.material.linewidth=e),i instanceof bl&&(i.material.linewidth=e)}function PC(n,e){const t=Math.max(1,e),i=Math.max(1,n/t),r=gt.clamp((Mm-i)/(Mm-1),0,1);return gt.lerp(TC,Q0,r)}function IC(n,e){if(e)return wm.copy(Em);const t=(1-Math.cos(n/CC*Math.PI*2))/2;return wm.copy(RC).lerp(Em,t)}function Va(n){const e=n.getObjectByName(Kl),t=n.getObjectByName(Ns);e?.geometry.dispose(),e?.material.dispose(),t?.material.dispose(),n.geometry.dispose(),n.material.dispose()}function LC(n,e,t){const i=[];let r=new Set,a=new Set;function s(){i.forEach(u=>{const f=u.userData.sourceIds.some(m=>r.has(m)),h=u.material;h.color.setHex(f?10329501:14211288),h.opacity=f?.9:.7})}function o(){t.querySelectorAll(".template-panel-hit, .template-module-outline").forEach(u=>{const d=ev(u.dataset.sourceIds);u.classList.toggle("selected",d.some(f=>a.has(f)))})}function l(u){u.position.set(0,0,0),u.quaternion.identity(),u.scale.set(1,1,1),u.updateMatrix(),u.updateMatrixWorld(!0)}function c(u,d){const f=new ct().setFromPoints(u.points.map(m=>new E(...m))),h=new Ws(f,new Ai(d));h.name=u.id,h.renderOrder=4,h.computeLineDistances(),n.add(h)}return{clearScene(){fu(n),i.length=0,r.clear(),a.clear()},buildScene(u,d,f,h){fu(n),i.length=0;for(const m of u){const v=Am(m),g=new La({color:15658734,roughness:.9,metalness:0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:on}),p=new Pt(v,g);p.name=m.id;const x=new Wt(new Br(v,1),new Bn({color:3355443,transparent:!0,opacity:.9}));x.renderOrder=2,p.add(x),n.add(p)}for(const m of f){const v=Am(m),g=new La({color:14211288,roughness:.84,metalness:0,opacity:.7,transparent:!0,depthWrite:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1,side:on}),p=new Pt(v,g);p.name=m.id,p.userData.sourceIds=m.sourceIds??[];const x=new Wt(new Br(v,1),new Ai({color:1118481,dashSize:8,gapSize:5,depthTest:!1}));x.computeLineDistances(),x.renderOrder=2,$r(x,1),p.add(x),n.add(p),i.push(p)}c(d,{color:1118481,dashSize:16,gapSize:8,depthTest:!1});for(const m of h)c(m,{color:1118481,dashSize:m.foldSign==="INWARD"?14:6,gapSize:m.foldSign==="INWARD"?7:9,depthTest:!0,depthWrite:!1});s()},renderTemplate(u){const d=u.paperBounds,f=Math.max(d.maxX-d.minX,1),h=Math.max(d.maxY-d.minY,1),m=d.minX,g=- -d.maxY-h,p=m,x=h,b=f,A=[...u.paperMeshes.flatMap(Tm).filter(([U,W])=>!DC(U,W,d)).map(U=>({segment:U,panelId:"",sourceIds:[]})),...u.panelMeshes.flatMap(U=>Tm(U).map(W=>({segment:W,panelId:U.id,sourceIds:U.sourceIds??[]})))],w=u.panelMeshes.map(U=>{const W=U.sourceIds??[],Q=encodeURIComponent(JSON.stringify(W)),ce=NC(U);return`<path class="template-panel-hit" data-panel-id="${Cm(U.id)}" data-source-ids="${Q}" d="${ce}" role="button" tabindex="0" aria-label="Select source module for flattened panel" />`}).join(""),R=A.map(({segment:[U,W]})=>`<line class="template-cut" x1="${U[0]}" y1="${-U[1]}" x2="${W[0]}" y2="${-W[1]}" />`).join(""),S=A.filter(({sourceIds:U})=>U.length>0).map(({segment:[U,W],sourceIds:Q})=>`<line class="template-module-outline" x1="${U[0]}" y1="${-U[1]}" x2="${W[0]}" y2="${-W[1]}" data-source-ids="${encodeURIComponent(JSON.stringify(Q))}" />`).join(""),C=A.filter(({sourceIds:U})=>U.length>0).map(({segment:[U,W],panelId:Q,sourceIds:ce})=>`<line class="template-module-edge" x1="${U[0]}" y1="${-U[1]}" x2="${W[0]}" y2="${-W[1]}" data-panel-id="${Cm(Q)}" data-source-ids="${encodeURIComponent(JSON.stringify(ce))}" aria-hidden="true" />`).join(""),I=u.hinges.map(U=>{const[W,Q]=U.points;return`<g class="template-hinge ${U.foldSign==="INWARD"?"mountain":"valley"}">
          <line class="template-hinge-mask" x1="${W[0]}" y1="${-W[1]}" x2="${Q[0]}" y2="${-Q[1]}" />
          <line class="template-fold" x1="${W[0]}" y1="${-W[1]}" x2="${Q[0]}" y2="${-Q[1]}" />
        </g>`}).join(""),P=d.maxX-d.minX,F=d.maxY-d.minY,[q,Z]=u.spine.points,O=j0(u.panelMeshes,u.spineX,q[1],Z[1]).map(([U,W])=>`<line class="template-spine" x1="${u.spineX}" y1="${-U}" x2="${u.spineX}" y2="${-W}" />`).join(""),X=`<svg viewBox="${g} ${p} ${x} ${b}" role="img" aria-label="Generated flat cutting and folding template">
        <g transform="rotate(90)">
          <rect class="template-paper" x="${d.minX}" y="${-d.maxY}" width="${P}" height="${F}" />
          <g class="template-panel-hit-regions">${w}</g>
          ${R}
          <g class="template-module-outlines">${S}</g>
          ${I}
          ${O}
          <g class="template-module-edge-regions">${C}</g>
        </g>
      </svg>`;e.innerHTML=X,t.innerHTML=X,e.style.aspectRatio=`${x} / ${b}`,t.style.aspectRatio=`${x} / ${b}`,e.dataset.orientation="portrait",e.dataset.rotation="90",e.dataset.stale="false",e.dataset.ready="true",t.dataset.orientation="portrait",t.dataset.rotation="90",t.dataset.stale="false",t.dataset.ready="true",e.disabled=!1,o()},availableSourceIds(){return Array.from(new Set(i.flatMap(u=>u.userData.sourceIds)))},previewSourceTransform(u,d){const f=new Set(u??[]);i.forEach(h=>{const m=h.userData.sourceIds;if(!(m.length>0&&m.every(g=>f.has(g)))||!d){l(h);return}d.decompose(h.position,h.quaternion,h.scale),h.updateMatrix(),h.updateMatrixWorld(!0)})},sourceIdsAtRaycaster(u){const d=u.intersectObjects(i,!1)[0];return d?[...d.object.userData.sourceIds??[]]:[]},setTemplateSelectedSourceIds(u){a=new Set(u),o()},setSelectedSourceIds(u){r=new Set(u),s()},dispose(){fu(n),i.length=0}}}function Am(n){const e=new ct;return e.setAttribute("position",new ot(n.positions,3)),e.setIndex(n.indices),e.computeVertexNormals(),e}function DC(n,e,t){return[t.minX,t.maxX].some(r=>Math.abs(n[0]-r)<=1e-4&&Math.abs(e[0]-r)<=1e-4)||[t.minY,t.maxY].some(r=>Math.abs(n[1]-r)<=1e-4&&Math.abs(e[1]-r)<=1e-4)}function Tm(n){const e=new Map;for(let t=0;t<n.indices.length;t+=3){const i=n.indices.slice(t,t+3);for(const[r,a]of[[i[0],i[1]],[i[1],i[2]],[i[2],i[0]]]){const s=Math.min(r,a),o=Math.max(r,a),l=`${s}:${o}`,c=e.get(l);c?c.count+=1:e.set(l,{count:1,first:r,second:a})}}return Array.from(e.values()).filter(t=>t.count===1).map(t=>[Es(n,t.first),Es(n,t.second)])}function Es(n,e){const t=e*3;return[n.positions[t]??0,n.positions[t+1]??0,n.positions[t+2]??0]}function NC(n){const e=[];for(let t=0;t<n.indices.length;t+=3){const i=Es(n,n.indices[t]),r=Es(n,n.indices[t+1]),a=Es(n,n.indices[t+2]);e.push(`M ${i[0]} ${-i[1]} L ${r[0]} ${-r[1]} L ${a[0]} ${-a[1]} Z`)}return e.join(" ")}function ev(n){if(!n)return[];try{const e=JSON.parse(decodeURIComponent(n));return Array.isArray(e)&&e.every(t=>typeof t=="string")?e:[]}catch{return[]}}function Cm(n){return n.replaceAll("&","&amp;").replaceAll('"',"&quot;").replaceAll("<","&lt;").replaceAll(">","&gt;")}function fu(n){n.traverse(e=>{if(!(e instanceof Pt||e instanceof Ws||e instanceof Wt))return;e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>i.dispose())}),n.clear()}const cn=["x","y","z"];function UC(n,e){const t=Math.atan2(n.y,n.x),i=r=>1-Math.cos(t-e[r]);return cn.reduce((r,a)=>i(a)<i(r)?a:r)}function zC(n){const e=document.createElement("div");e.className="translation-gizmo-control";const t=new Map;for(const d of cn){const f=document.createElement("button");f.type="button",f.className=`translation-axis translation-axis-${d}`,f.dataset.axis=d,f.setAttribute("aria-label",`Move selected module along the ${d.toUpperCase()} axis`),f.innerHTML=`<span>${d.toUpperCase()}</span>`,e.append(f),t.set(d,f)}const i=document.createElement("i");i.className="translation-origin",e.append(i);const r=document.createElement("output");r.className="translation-label",e.append(r);let a=null;e.addEventListener("pointermove",d=>{a={x:d.clientX,y:d.clientY}}),e.addEventListener("pointerleave",()=>{a=null});const s=new ii,o=new E,l={x:0,y:2.35,z:-1.57},c={...l},u=(d,f)=>{const h=e.getBoundingClientRect();return UC({x:d-(h.left+h.width/2),y:f-(h.top+h.height/2)},c)};return{element:e,axes:t,axisAt:u,hoveredAxis:()=>a&&u(a.x,a.y),setActiveAxis(d){e.dataset.activeAxis=d??""},setLabel(d){r.textContent!==d&&(r.textContent=d)},update(d,f){s.copy(d.quaternion).invert();for(const h of cn){const m=f?.[h];o.set(h==="x"?1:0,h==="y"?1:0,h==="z"?1:0),o.applyQuaternion(s);const v=m?.x??o.x,g=m?.y??-o.y,p=Math.hypot(v,g),x=p>.08?Math.atan2(g,v):l[h];c[h]=x;const b=t.get(h);b.style.rotate=`${x}rad`,b.style.opacity=String(.58+Math.min(1,p)*.42),b.style.zIndex=m?"3":String(2+Math.round((o.z+1)*10)),b.dataset.depth=m||o.z>=0?"toward":"away"}},setVisible(d){n.hidden=!d,d||(a=null)}}}const FC=30,OC="http://www.w3.org/2000/svg";function BC(n,e,t){const i=Math.hypot(e.x-n.x,e.y-n.y);if(i<.01)return[n,e];const r=(e.x-n.x)/i*t,a=(e.y-n.y)/i*t;return[{x:n.x-r,y:n.y-a},{x:e.x+r,y:e.y+a}]}function kC(n){return n.length>1?`${n.length} modules`:tv(n[0]??"")}function tv(n){return n.toLowerCase().replace(/\b0+(\d+)\b/g,"$1")}function HC(n){const e=document.createElementNS(OC,"svg");e.classList.add("move-axis-cue"),e.setAttribute("aria-hidden","true"),e.style.display="none",e.innerHTML=`<defs><marker id="move-axis-cue-head" viewBox="0 0 10 10" refX="5" refY="5"
    markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
    <path d="M0 0 L10 5 L0 10 Z" fill="context-stroke" /></marker></defs>
    <line class="move-axis-cue-halo" />
    <line class="move-axis-cue-line" marker-start="url(#move-axis-cue-head)" marker-end="url(#move-axis-cue-head)" />`,n.append(e);const t=e.querySelectorAll("line");return{show(i,r,a){const[s,o]=BC(r,a,FC);t.forEach(l=>{l.setAttribute("x1",String(s.x)),l.setAttribute("y1",String(s.y)),l.setAttribute("x2",String(o.x)),l.setAttribute("y2",String(o.y))}),e.dataset.axis=i,e.style.display=""},hide(){e.style.display="none"}}}function GC(){return{boxes:new Map,outlines:new Map,selected:new Set,stairModules:new Map,stairVisuals:new Map}}function VC(n){const{boxes:e,outlines:t,selected:i,stairVisuals:r}=n.model;function a(p,x,b,_={}){const A=new Qr(1,1,1),w=new La({color:e.size%2===0?14211288:14935011,roughness:.82,metalness:0,opacity:.78,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),R=new Pt(A,w),S=wa(A,ni);S.forEach(P=>R.add(P));const C=new Wt(sv(),new Bn({color:16777215,vertexColors:!0,transparent:!0,opacity:.9}));C.renderOrder=2,R.add(C),_.moduleId&&(w.visible=!1,C.visible=!1),R.name=p,R.position.fromArray(b),R.scale.fromArray(x),n.sourceGroup.add(R);const I={id:p,kind:"solid",mesh:R,edges:C,faceHighlights:S,size:new E(...x),facadeSource:_.facadeSource,solidPattern:_.solidPattern,moduleId:_.moduleId,stepIndex:_.stepIndex};e.set(p,I),n.isSnapEnabled()&&n.hasAuthoringGuide()&&!_.skipSnap&&n.snapRecord(I),n.markResultStale(),n.updateMetrics()}function s(p,x,b,_,A,w){const R=Vd(x[1],x[2],_),S=new La({color:e.size%2===0?14211288:14935011,roughness:.82,metalness:0,opacity:.78,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),C=new Pt(R,S),I=wa(R,ni);I.forEach(F=>C.add(F));const P=new Wt(Wd(x[1],x[2],_),new Bn({color:16777215,vertexColors:!0,transparent:!0,opacity:.9}));P.renderOrder=2,C.add(P),C.name=p,C.position.fromArray(b),C.scale.fromArray(x),n.sourceGroup.add(C),e.set(p,{id:p,kind:"solid",solidPattern:"arcade",arcade:{..._},facadeSource:A,facadeParentId:w,mesh:C,edges:P,faceHighlights:I,size:new E(...x)}),n.constrainRecord(e.get(p)),n.markResultStale(),n.updateMetrics()}function o(p,x,b,_,A="door",w,R,S){const C=Xd(A,x,b,w),I=new Wi({color:16777215,opacity:0,transparent:!0,depthWrite:!1,side:on}),P=new Pt(C,I),F=new Wt(Tl(A,x,b,w),new Bn({color:16777215,vertexColors:!0,transparent:!0,opacity:1}));F.renderOrder=5,P.add(F),P.name=p,P.position.copy(_),P.scale.set(1,x,b),P.renderOrder=3,n.sourceGroup.add(P);const q={id:p,kind:"cut",mesh:P,edges:F,faceHighlights:new Map,size:new E(0,x,b),cutPattern:A,mullionSize:w,facadeSource:R,facadeParentId:S};e.set(p,q),n.constrainRecord(q),n.markResultStale(),n.updateMetrics()}function l(p){const x=e.get(p);if(!x)return;n.sourceGroup.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose(),x.edges.geometry.dispose(),x.edges.material.dispose(),x.faceHighlights.forEach(_=>{_.geometry.dispose(),_.material.dispose()}),e.delete(p),i.delete(p);const b=t.get(p);b&&(b.parent?.remove(b),Va(b)),t.delete(p)}function c(p){const x=r.get(p);x&&(n.sourceGroup.remove(x.mesh),x.mesh.geometry.dispose(),x.mesh.material.dispose(),x.edges.geometry.dispose(),x.edges.material.dispose(),x.selectionEdges.geometry.dispose(),x.selectionEdges.material.dispose(),x.faceHighlights.forEach(b=>{b.geometry.dispose(),b.material.dispose()}),r.delete(p))}function u(p){const x=p.boxIds.some(_=>i.has(_));for(const _ of p.boxIds)l(_);p.boxIds=[];const b=p.profile==="stepped-roof"?kd(p):Od(p);for(const _ of b){const A=`${p.id}-step-${String(_.stepIndex+1).padStart(2,"0")}`;a(A,[_.size.x,_.size.y,_.size.z],[_.position.x,_.position.y,_.position.z],{moduleId:p.id,stepIndex:_.stepIndex,skipSnap:!0}),p.boxIds.push(A)}f(p),x&&(i.clear(),p.boxIds.forEach(_=>i.add(_)),n.setPrimarySelection(p.boxIds[0]??null)),n.updateSelection()}function d(p){(p.profile==="stepped-roof"?kd(p):Od(p)).forEach((b,_)=>{const A=e.get(p.boxIds[_]);A&&(A.stepIndex=b.stepIndex,A.size.set(b.size.x,b.size.y,b.size.z),A.mesh.scale.copy(A.size),A.mesh.position.set(b.position.x,b.position.y,b.position.z))}),h(p)}function f(p){c(p.id);const x=p.runRise>0?(p.landingLength??0)/p.runRise:0,b=p.runRise>0?(p.baseHeight??0)/p.runRise:0,_=p.profile==="stepped-roof"?rv(p.stepCount,b):nv(p.stepCount,x,b),A=new La({color:14211288,roughness:.82,metalness:0,opacity:.78,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),w=new Pt(_,A);w.name=p.name,w.userData.selectionId=p.boxIds[0],w.userData.moduleId=p.id;const R=wa(_,Yr);R.forEach(Z=>w.add(Z));const S=p.profile==="stepped-roof"?av(p.stepCount,b):iv(p.stepCount,x,b),C=S.getAttribute("position");S.setAttribute("color",new ot(new Array(C.count*3).fill(0),3));const I=new Wt(S,new Bn({color:16777215,vertexColors:!0,transparent:!0,opacity:.9}));I.renderOrder=2,w.add(I);const P=new Wt(S.clone(),new Ai({color:js,dashSize:.04,gapSize:.025,depthTest:!1,linewidth:1,transparent:!0,opacity:.9}));P.computeLineDistances(),P.renderOrder=5,$r(P),P.visible=!1,w.add(P);const F={mesh:w,edges:I,selectionEdges:P,faceHighlights:R,profileKey:Rm(p)};r.set(p.id,F),n.sourceGroup.add(w),m(p),si(I.geometry,null,Ml,n.getCopiedSource()?.kind==="stair"&&n.getCopiedSource()?.id===p.id?Gd:Xr);const q=n.getActiveResize();if(q?.moduleId===p.id){const Z=R.get(q.highlightKey);Z&&(Z.visible=!0)}}function h(p){const x=r.get(p.id);!x||x.profileKey!==Rm(p)?f(p):m(p)}function m(p){const x=r.get(p.id);x&&(x.mesh.position.set(p.min.x+p.width/2,p.min.y+(p.profile==="stepped-roof"?p.runRise:(p.runRise+(p.landingLength??0))/2),p.min.z),x.mesh.scale.set(p.width,p.runRise,p.runRise),x.mesh.rotation.z=p.orientationQuarterTurns*Math.PI/2,x.mesh.userData.selectionId=p.boxIds[0],x.mesh.userData.moduleId=p.id,x.mesh.updateMatrixWorld(!0))}function v(p){if(p.kind!=="cut")return;const x=p.cutPattern??"door",b=p.mullionSize??0;p.mesh.geometry.dispose(),p.mesh.geometry=Xd(x,p.size.y,p.size.z,b),p.edges.geometry.dispose(),p.edges.geometry=Tl(x,p.size.y,p.size.z,b)}function g(p){if(p.solidPattern!=="arcade"||!p.arcade)return;p.faceHighlights.forEach(b=>{p.mesh.remove(b),b.geometry.dispose(),b.material.dispose()}),p.mesh.geometry.dispose();const x=Vd(p.size.y,p.size.z,p.arcade);p.mesh.geometry=x,p.faceHighlights=wa(x,ni),p.faceHighlights.forEach(b=>p.mesh.add(b)),p.edges.geometry.dispose(),p.edges.geometry=Wd(p.size.y,p.size.z,p.arcade)}return{addBox:a,addArcadeRecord:s,addRectangleCutRecord:o,applyStairLayout:d,ensureStairVisual:h,rebuildStairModule:u,refreshCutVisual:v,refreshArcadeVisual:g,removeBoxRecord:l,removeStairVisual:c,syncStairVisual:m}}function Vd(n,e,t){const i=Math.max(n,ze),r=Math.max(e,ze),a=Og(i,r,t,ze),s=new Ka;a.forEach((l,c)=>{const u=c===0?s:new md;l.points.forEach((d,f)=>{const h=d.y/i,m=d.z/r;f===0?u.moveTo(h,m):u.lineTo(h,m)}),u.closePath(),l.hole&&u!==s&&s.holes.push(u)});const o=new Xs(s,{depth:1,steps:1,bevelEnabled:!1,curveSegments:24});return o.applyMatrix4(new vt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),o.translate(-.5,0,0),o.computeVertexNormals(),o}function Wd(n,e,t){const i=Math.max(n,ze),r=Math.max(e,ze),a=Og(i,r,t,ze),s=[],o=(u,d,f,h,m,v)=>s.push(u,d,f,h,m,v);a.forEach(u=>{u.points.forEach((d,f)=>{const h=u.points[(f+1)%u.points.length],m=d.y/i,v=d.z/r,g=h.y/i,p=h.z/r;o(-.5,m,v,-.5,g,p),o(.5,m,v,.5,g,p);const x=u.points[(f+u.points.length-1)%u.points.length],b=new ne(d.y-x.y,d.z-x.z).normalize(),_=new ne(h.y-d.y,h.z-d.z).normalize();b.dot(_)<Math.cos(gt.degToRad(20))&&o(-.5,m,v,.5,m,v)})});const l=new ct;l.setAttribute("position",new ot(s,3));const c=l.getAttribute("position");return l.setAttribute("color",new ot(new Array(c.count*3).fill(0),3)),si(l,null),l}function nv(n,e,t){const i=Z0(n,e,t),r=new Ka;i.forEach((s,o)=>{o===0?r.moveTo(s.run,s.rise):r.lineTo(s.run,s.rise)}),r.closePath();const a=new Xs(r,{depth:1,steps:1,bevelEnabled:!1,curveSegments:1});return a.applyMatrix4(new vt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),a.translate(-.5,-(1+e)/2,0),a.computeVertexNormals(),a}function iv(n,e,t){const i=cC(n,e,t).flatMap(({start:a,end:s})=>[a.x,a.y,a.z,s.x,s.y,s.z]),r=new ct;return r.setAttribute("position",new ot(i,3)),r}function rv(n,e=0){return WC(K0(n,e))}function WC(n){const e=new Ka;n.forEach((i,r)=>{r===0?e.moveTo(i.run,i.rise):e.lineTo(i.run,i.rise)}),e.closePath();const t=new Xs(e,{depth:1,steps:1,bevelEnabled:!1,curveSegments:1});return t.applyMatrix4(new vt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),t.translate(-.5,-1,0),t.computeVertexNormals(),t}function av(n,e=0){return XC(dC(n,e))}function XC(n){const e=n.flatMap(({start:i,end:r})=>[i.x,i.y,i.z,r.x,r.y,r.z]),t=new ct;return t.setAttribute("position",new ot(e,3)),t}function Rm(n){const e=n.runRise>0?(n.landingLength??0)/n.runRise:0,t=n.runRise>0?(n.baseHeight??0)/n.runRise:0;return`${n.profile??"stair"}:${Qa(n.stepCount)}:${e.toFixed(8)}:${t.toFixed(8)}`}function sv(){const n=[];for(const t of cn){const i=cn.filter(r=>r!==t);for(const r of[-1,1])for(const a of[-1,1]){const s=new E,o=new E;s[t]=-.5,o[t]=.5,s[i[0]]=r*.5,o[i[0]]=r*.5,s[i[1]]=a*.5,o[i[1]]=a*.5,n.push(...s.toArray(),...o.toArray())}}const e=new ct;return e.setAttribute("position",new ot(n,3)),e.setAttribute("color",new ot(new Array(n.length).fill(0),3)),si(e,null),e}function jl(n,e){return n.solidPattern==="arcade"&&n.arcade&&e==="y"?vl(n.arcade.archCount,n.arcade.pierThickness,ze):n.solidPattern==="arcade"&&n.arcade&&e==="z"?n.arcade.pierThickness+ze+(Sf(n.arcade.supports)?n.arcade.topSupportHeight:0)+(Wl(n.arcade.supports)?n.arcade.bottomSupportHeight:0):n.kind==="cut"&&n.cutPattern==="window-four-pane"&&(e==="y"||e==="z")?(n.mullionSize??ze)+ze*2:ze}function Xd(n="door",e=1,t=1,i=0){if(n==="arch"){const o=bd(e,t),l=new Ka;o.forEach((u,d)=>{const f=u.y/Math.max(e,ze),h=u.z/Math.max(t,ze);d===0?l.moveTo(f,h):l.lineTo(f,h)}),l.closePath();const c=new vf(l);return c.applyMatrix4(new vt().set(0,0,1,0,1,0,0,0,0,1,0,0,0,0,0,1)),c.computeVertexNormals(),c}const r=new ct,a=[],s=(o,l,c,u)=>{a.push(0,o,c,0,l,c,0,l,u,0,o,c,0,l,u,0,o,u)};if(n==="window-four-pane"){const o=gt.clamp(i/Math.max(e,ze),0,.98),l=gt.clamp(i/Math.max(t,ze),0,.98),c=o/2,u=l/2;s(-.5,-c,-.5,-u),s(c,.5,-.5,-u),s(-.5,-c,u,.5),s(c,.5,u,.5)}else s(-.5,.5,-.5,.5);return r.setAttribute("position",new ot(a,3)),r.computeVertexNormals(),r}function Tl(n="door",e=1,t=1,i=0){const r=new ct;if(n==="arch"){const s=yf(e,t),o=Math.max(e,ze),l=Math.max(t,ze),c=s[0]?.z??t/2,u=[0,-.5,-.5,0,-.5,c/l,0,.5,-.5,0,.5,c/l,0,-.5,-.5,0,.5,-.5];for(let d=0;d<s.length-1;d+=1){const f=s[d],h=s[d+1];u.push(0,f.y/o,f.z/l,0,h.y/o,h.z/l)}return r.setAttribute("position",new ot(u,3)),r.setAttribute("color",new ot(new Array(u.length).fill(0),3)),si(r,null),r}const a=[0,-.5,-.5,0,-.5,.5,0,.5,-.5,0,.5,.5,0,-.5,-.5,0,.5,-.5,0,-.5,.5,0,.5,.5];if(n==="window-four-pane"){const s=gt.clamp(i/Math.max(e,ze),0,.98)/2,o=gt.clamp(i/Math.max(t,ze),0,.98)/2;a.push(0,-s,-.5,0,-s,.5,0,s,-.5,0,s,.5,0,-.5,-o,0,.5,-o,0,-.5,o,0,.5,o)}return r.setAttribute("position",new ot(a,3)),r.setAttribute("color",new ot(new Array(a.length).fill(0),3)),si(r,null),r}function Na(n){return cn.reduce((e,t)=>Math.abs(n[t])>Math.abs(n[e])?t:e)}function ni(n){const e=Na(n);return`${e}:${n[e]>=0?1:-1}`}function Yr(n){const e=Na(n);return e==="x"?n.x>=0?"side:1":"side:-1":e==="z"?n.z>=0?"treads":"bottom":n.y>=0?"back":"risers"}function wa(n,e){const t=n.getAttribute("position"),i=n.getIndex(),r=(i?.count??t.count)/3,a=new Map,s=new E,o=new E,l=new E,c=new E;for(let d=0;d<r;d+=1){const f=i?i.getX(d*3):d*3,h=i?i.getX(d*3+1):d*3+1,m=i?i.getX(d*3+2):d*3+2;s.fromBufferAttribute(t,f),o.fromBufferAttribute(t,h),l.fromBufferAttribute(t,m),c.subVectors(o,s).cross(l.clone().sub(s)).normalize();const v=e(c),g=a.get(v)??[];g.push(...s.toArray(),...o.toArray(),...l.toArray()),a.set(v,g)}const u=new Map;return a.forEach((d,f)=>{const h=new ct;h.setAttribute("position",new ot(d,3));const m=new Wi({color:El,transparent:!0,opacity:.38,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,side:Ei}),v=new Pt(h,m);v.name=`face-highlight:${f}`,v.visible=!1,v.renderOrder=4,u.set(f,v)}),u}function si(n,e,t=Ml,i=Xr){const r=n.getAttribute("color"),a=new rt(i),s=new rt(t);for(let o=0;o<r.count/2;o+=1){const l=e?.has(o)?s:a;r.setXYZ(o*2,l.r,l.g,l.b),r.setXYZ(o*2+1,l.r,l.g,l.b)}r.needsUpdate=!0}function $C(n,e,t=1e-6){return Math.abs(n-e)<=t?"host-wall":"auto"}const YC=5;function Bf(n,e,t=1){const i=Math.min(n,e),r=i-t*2,a=i*.25;return Math.max(t,Math.min(r,a))}function qC(n,e,t,i=t){const r=(n-t)/2,a=(e-i)/2;if(r<=0||a<=0)return[];const s=(t+r)/2,o=(i+a)/2;return[{suffix:"bottom-left",width:r,height:a,offsetY:-s,offsetZ:-o},{suffix:"bottom-right",width:r,height:a,offsetY:s,offsetZ:-o},{suffix:"top-left",width:r,height:a,offsetY:-s,offsetZ:o},{suffix:"top-right",width:r,height:a,offsetY:s,offsetZ:o}]}function ZC(n){function e(a){return a.facadeSource?{kind:"facade-import",...a.facadeSource}:void 0}function t(a){const s=a.moduleId?n.model.stairModules.get(a.moduleId):void 0;return{id:a.id,primitive:"box",size:a.size.toArray(),transform:{position:a.mesh.position.toArray(),rotationDegrees:[gt.radToDeg(a.mesh.rotation.x),gt.radToDeg(a.mesh.rotation.y),gt.radToDeg(a.mesh.rotation.z)]},source:e(a),module:a.solidPattern==="arcade"&&a.arcade?{id:a.id,kind:"arcade",archCount:a.arcade.archCount,pierThickness:a.arcade.pierThickness,supports:a.arcade.supports,topSupportHeight:a.arcade.topSupportHeight,bottomSupportHeight:a.arcade.bottomSupportHeight}:s&&a.stepIndex!==void 0?{id:s.id,kind:s.profile==="stepped-roof"?"stepped-roof":"stair",stepIndex:a.stepIndex,stepCount:s.stepCount,orientationQuarterTurns:s.orientationQuarterTurns,landingLength:s.landingLength,baseHeight:s.baseHeight}:void 0}}function i(a){return a.solidPattern!=="arcade"||!a.arcade?[]:bf(a.size.y,a.size.z,a.arcade,ze).map(s=>({id:`${a.id}:arch-${String(s.index+1).padStart(2,"0")}`,primitive:"arch-cut",plane:"YZ",target:"auto",size:[s.width,s.height],rise:s.rise,transform:{position:[a.mesh.position.x+a.size.x/2,a.mesh.position.y+s.centerY,a.mesh.position.z+s.centerZ]},source:e(a)}))}function r(a){const s=n.getAuthoringFrame(),o=$C(a.mesh.position.x,s?.baseX??a.mesh.position.x,Math.max(1e-6,n.getWallWidth()*1e-6));return a.cutPattern==="arch"?[{id:a.id,primitive:"arch-cut",plane:"YZ",target:o,size:[a.size.y,a.size.z],rise:Vl(a.size.y,a.size.z),transform:{position:a.mesh.position.toArray()},source:e(a)}]:a.cutPattern!=="window-four-pane"?[{id:a.id,primitive:"rectangle-cut",plane:"YZ",target:o,size:[a.size.y,a.size.z],transform:{position:a.mesh.position.toArray()},source:e(a)}]:qC(a.size.y,a.size.z,a.mullionSize??ze).map(l=>({id:`${a.id}:${l.suffix}`,primitive:"rectangle-cut",plane:"YZ",target:o,size:[l.width,l.height],source:e(a),transform:{position:[a.mesh.position.x,a.mesh.position.y+l.offsetY,a.mesh.position.z+l.offsetZ]}}))}return{build(){const a=Array.from(n.model.boxes.values()).filter(l=>l.kind==="solid").map(t),s=Array.from(n.model.boxes.values()).filter(l=>l.kind==="cut").flatMap(r).concat(Array.from(n.model.boxes.values()).filter(l=>l.solidPattern==="arcade").flatMap(i)),o=n.getAuthoringFrame();return{protocolVersion:"0.1",units:"millimeters",solids:a,cuts:s,engine:{axisOrder:n.getAxisOrder(),baseX:o?.baseX??0,baseZ:o?.baseZ??0,paperCenterY:o?.centerY??0,inputScale:n.getInputScale(),foldAngleDegrees:n.getFoldAngleDegrees(),angularToleranceDegrees:5,minimumArea:0}}},toSemanticCuts:r}}const ws=1e-6;function KC(n,e,t){const i=n.getAttribute("position");if(!i||i.count===0)return null;const r=c=>{const u=[];for(let d=0;d<c.count;d+=1)u.push((c.getX(d)-e.baseX)*t,(c.getY(d)-e.centerY)*t,(c.getZ(d)-e.baseZ)*t);return u},a=new Br(n,1),s=a.getAttribute("position"),o=s?r(s):[];a.dispose();const l=n.getIndex();return{selectionEdgePositions:o,surfaceIndices:l?Array.from(l.array,Number):void 0,surfacePositions:r(i)}}function jC(n){let e=null,t=!1;const i=new Map,r=new Map,a=new Map;function s(){e&&(n.remove(e.mesh),e.mesh.geometry.dispose(),e.mesh.material.dispose(),Va(e.edges),e=null)}function o(m){const v=r.get(m);v&&(n.remove(v.edges),Va(v.edges),r.delete(m))}function l(m){const v=i.get(m);v&&(n.remove(v.mesh),v.mesh.traverse(g=>{if(!(g instanceof Pt))return;g.geometry.dispose(),(Array.isArray(g.material)?g.material:[g.material]).forEach(x=>x.dispose())}),i.delete(m))}function c(){i.forEach(m=>{m.highlights.forEach(v=>{v.visible=!1})})}function u(m,v){const g=ov(m),p=new Set(g.keys());for(const x of Array.from(i.keys()))p.has(x)||l(x);for(const[x,b]of g){const _=hu(b,v);if(i.get(x)?.key===_)continue;l(x);const A=QC(b,v);if(Pm(A)===0){A.dispose();continue}const w=new Wi({colorWrite:!1,depthWrite:!1,opacity:0,side:on,transparent:!0}),R=new Pt(A,w),S=b[0].id;R.name=`completed-interaction:${x}`,R.userData.sourceId=S;const C=wa(A,ni);C.forEach(I=>{I.material.depthTest=!1,R.add(I)}),n.add(R),i.set(x,{highlights:C,key:_,mesh:R,sourceId:S})}}function d(m,v){const g=JC(m),p=new Set(g.keys());for(const x of Array.from(r.keys()))p.has(x)||o(x);for(const[x,b]of g){const _=hu(b,v);let A=r.get(x);if(A?.key!==_){o(x);const w=b.map(I=>(I.mesh.updateWorldMatrix(!0,!1),new Nt().setFromObject(I.mesh))),R=Cl(w,v.baseX,v.baseZ),S=new Br(R,1);R.dispose();const C=new Wt(S,new Ai({color:js,dashSize:8,gapSize:5,depthTest:!1,opacity:.95,transparent:!0}));C.computeLineDistances(),C.name=`completed-selection:${x}`,C.renderOrder=7,$r(C),n.add(C),A={edges:C,key:_},r.set(x,A)}A.edges.visible=!0}}function f(m){for(const v of m.boxes.values()){const g=a.get(v.id);g&&(v.mesh.material.visible=g.material,v.edges.visible=g.edges)}for(const[v,g]of m.stairVisuals){const p=a.get(`stair:${v}`);p&&(g.mesh.material.visible=p.material,g.edges.visible=p.edges)}a.clear()}function h(m,v){for(const g of m.boxes.values()){if(!v.has(g.id))continue;a.has(g.id)||a.set(g.id,{material:g.mesh.material.visible,edges:g.edges.visible}),g.mesh.material.visible=!1,g.edges.visible=!1;const p=m.outlines.get(g.id);p&&(p.visible=!1)}for(const[g,p]of m.stairVisuals){const x=m.stairModules.get(g);if(!x||!x.boxIds.some(_=>v.has(_)))continue;const b=`stair:${g}`;a.has(b)||a.set(b,{material:p.mesh.material.visible,edges:p.edges.visible}),p.mesh.material.visible=!1,p.edges.visible=!1,p.selectionEdges.visible=!1}}return{hitTest(m){const v=m.intersectObjects(Array.from(i.values(),x=>x.mesh),!1)[0];if(!v?.face)return null;const g=String(v.object.userData.sourceId??"");if(!g)return null;const p=v.face.normal.clone().transformDirection(v.object.matrixWorld);return{highlightKey:ni(v.face.normal),sourceId:g,worldNormal:p,worldPoint:v.point.clone()}},setSelectionColor(m){r.forEach(v=>wl(v.edges,m))},setSelectionWidth(m){r.forEach(v=>Al(v.edges,m))},setTransformPreviewActive(m){t=m},setHoveredFace(m,v){if(c(),!m||!v)return;const p=Array.from(i.values()).find(x=>x.sourceId===m)?.highlights.get(v);p&&(p.visible=!0)},sync(m,v){if(!v){s();for(const S of Array.from(r.keys()))o(S);for(const S of Array.from(i.keys()))l(S);f(m);return}const g=Array.from(m.boxes.values()).filter(S=>S.kind==="solid"&&S.solidPattern!=="arcade"),p=new Set(g.map(S=>S.id));h(m,p),eR(m,p,a),u(m,v),d(m,v);const x=hu(g,v);if(e?.key===x||t)return;s();const b=g.map(S=>(S.mesh.updateWorldMatrix(!0,!1),new Nt().setFromObject(S.mesh))),_=Cl(b,v.baseX,v.baseZ);if(Pm(_)===0){_.dispose();return}const A=new La({color:14211288,roughness:.82,metalness:0,flatShading:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),w=new Pt(_,A);w.name="completed-authoring-solid",w.raycast=()=>{};const R=new Wt(new Br(_,1),new Ai({color:Xr,dashSize:8,gapSize:5,depthTest:!1}));R.computeLineDistances(),R.name="completed-authoring-edges",R.renderOrder=2,R.raycast=()=>{},$r(R,1),w.add(R),n.add(w),e={edges:R,key:x,mesh:w}}}}function Pm(n){return n.getAttribute("position")?.count??0}function ov(n){const e=new Map;for(const t of n.boxes.values()){if(t.kind!=="solid"||t.solidPattern==="arcade")continue;const i=t.moduleId?`module:${t.moduleId}`:t.id;if(e.has(i))continue;if(!t.moduleId){e.set(i,[t]);continue}const a=n.stairModules.get(t.moduleId)?.boxIds.map(s=>n.boxes.get(s)).filter(s=>s?.kind==="solid"&&s.solidPattern!=="arcade")??[];a.length>0&&e.set(i,a)}return e}function JC(n){const e=ov(n),t=new Map;for(const i of n.selected){const r=n.boxes.get(i);if(!r||r.kind!=="solid"||r.solidPattern==="arcade")continue;const a=r.moduleId?`module:${r.moduleId}`:r.id;if(t.has(a))continue;const s=e.get(a);s&&t.set(a,s)}return t}function QC(n,e){const t=n.map(i=>(i.mesh.updateWorldMatrix(!0,!1),new Nt().setFromObject(i.mesh)));return Cl(t,e.baseX,e.baseZ)}function Cl(n,e,t){const i=n.filter(m=>!m.isEmpty()).map(m=>new Nt(new E(Math.min(e,m.min.x),m.min.y,Math.min(t,m.min.z)),m.max.clone())).filter(m=>m.max.x-m.min.x>ws&&m.max.y-m.min.y>ws&&m.max.z-m.min.z>ws);if(i.length===0)return new ct;const r=pu(i.flatMap(m=>[m.min.x,m.max.x])),a=pu(i.flatMap(m=>[m.min.y,m.max.y])),s=pu(i.flatMap(m=>[m.min.z,m.max.z])),o=new Set;for(const m of i){const v=Sa(r,m.min.x),g=Sa(r,m.max.x),p=Sa(a,m.min.y),x=Sa(a,m.max.y),b=Sa(s,m.min.z),_=Sa(s,m.max.z);for(let A=v;A<g;A+=1)for(let w=p;w<x;w+=1)for(let R=b;R<_;R+=1)o.add(wr(A,w,R))}const l=[],c=[],u=new Map,d=(m,v,g)=>{const p=`${m}:${v}:${g}`,x=u.get(p);if(x!==void 0)return x;const b=l.length/3;return l.push(m,v,g),u.set(p,b),b},f=m=>{const[v,g,p,x]=m.map(([b,_,A])=>d(b,_,A));c.push(v,g,p,v,p,x)};for(const m of o){const[v,g,p]=m.split(":").map(Number),x=r[v],b=r[v+1],_=a[g],A=a[g+1],w=s[p],R=s[p+1];o.has(wr(v-1,g,p))||f([[x,_,w],[x,_,R],[x,A,R],[x,A,w]]),o.has(wr(v+1,g,p))||f([[b,_,w],[b,A,w],[b,A,R],[b,_,R]]),o.has(wr(v,g-1,p))||f([[x,_,w],[b,_,w],[b,_,R],[x,_,R]]),o.has(wr(v,g+1,p))||f([[x,A,w],[x,A,R],[b,A,R],[b,A,w]]),o.has(wr(v,g,p-1))||f([[x,_,w],[x,A,w],[b,A,w],[b,_,w]]),o.has(wr(v,g,p+1))||f([[x,_,R],[b,_,R],[b,A,R],[x,A,R]])}const h=new ct;return h.setAttribute("position",new ot(l,3)),h.setIndex(c),h.computeVertexNormals(),h}function hu(n,e){return[e.baseX,e.baseZ,...n.flatMap(t=>(t.mesh.updateWorldMatrix(!0,!1),[t.id,t.mesh.geometry.uuid,...t.mesh.matrixWorld.elements]))].join(":")}function eR(n,e,t){for(const[i,r]of Array.from(t.entries())){if(i.startsWith("stair:")||e.has(i))continue;const a=n.boxes.get(i);a&&(a.mesh.material.visible=r.material,a.edges.visible=r.edges),t.delete(i)}}function pu(n){const e=[...n].sort((i,r)=>i-r),t=[];for(const i of e)(t.length===0||Math.abs(i-t[t.length-1])>ws)&&t.push(i);return t}function Sa(n,e){const t=n.findIndex(i=>Math.abs(i-e)<=ws);if(t<0)throw new Error(`Missing completed-solid coordinate ${e}.`);return t}function wr(n,e,t){return`${n}:${e}:${t}`}function tR(n){const e={};return{configureDistanceLimits(t){const i=t==="kirigami"?n.getInputScale()??1:1;n.orbit.minDistance=n.minimumDistance*i,n.orbit.maxDistance=n.maximumDistance*i},restore(t){const i=e[t];i&&(n.camera.position.copy(i.position),n.orbit.target.copy(i.target),n.camera.zoom=i.zoom,n.camera.updateProjectionMatrix(),n.orbit.update())},save(t){e[t]={position:n.camera.position.clone(),target:n.orbit.target.clone(),zoom:n.camera.zoom}},sync(t,i){const r=e[t],a=n.getInputScale(),s=n.getAuthoringFrame();if(!r||!a||!s)return;const o=l=>t==="mesh"&&i==="kirigami"?new E((l.x-s.baseX)*a,(l.y-s.centerY)*a,(l.z-s.baseZ)*a):new E(l.x/a+s.baseX,l.y/a+s.centerY,l.z/a+s.baseZ);e[i]={position:o(r.position),target:o(r.target),zoom:r.zoom}}}}const $d=297,Rl=210,Im=$d/2,Lm=Math.sqrt(1.5);function nR(n,e={baseX:n.min.x,baseZ:n.min.z}){const{baseX:t,baseZ:i}=e,r=Math.max(n.max.x-t,1),a=Math.max(n.max.z-i,1),s=Math.max(n.max.y-n.min.y,1),o=Math.min(Im/Lm/Math.max(r,a),Rl/Lm/s),l=Rl/o,c=Im/o,d=(e.centerY??(n.min.y+n.max.y)/2)-l/2;return{baseX:t,baseZ:i,minY:d,maxY:d+l,maxZ:i+c,maxX:t+c,width:l,height:c,inputScale:o}}function iR(n){const e=rR();let t=null,i=null;function r(){const s=new Nt;for(const o of n.model.boxes.values())o.kind==="solid"&&(o.mesh.updateWorldMatrix(!0,!1),s.expandByObject(o.mesh));return s}return{get frame(){return t},get group(){return e.group},get guide(){return i},configureInitialModuleLayout(){if(!i)return;const s=kn(i),o=Array.from(n.model.boxes.values()).filter(c=>c.kind==="solid"),l=J2(s,o.length);o.forEach((c,u)=>{const d=l[u];d&&(c.size.set(d.size.x,d.size.y,d.size.z),c.mesh.scale.copy(c.size),c.mesh.position.set(d.position.x,d.position.y,d.position.z),c.mesh.rotation.set(0,0,0))}),n.updateSnapGridDataset(s)},currentSnapGrid(){return!n.isSnapEnabled()||!i?null:kn(i)},lock(){if(t)return;const s=r();s.isEmpty()||(t={baseX:s.min.x,baseZ:s.min.z,centerY:(s.min.y+s.max.y)/2},i=nR(s,t))},paperBounds(){return i?{min:{x:i.baseX,y:i.minY,z:i.baseZ},max:{x:i.maxX,y:i.maxY,z:i.maxZ}}:null},update(){if(!t||!i){e.group.visible=!1,n.viewport.removeAttribute("data-wall-plane-x");return}const{baseX:s,baseZ:o,minY:l,maxY:c,maxX:u,maxZ:d,width:f,height:h,inputScale:m}=i,v=s-.5;e.plane.position.set(v,(l+c)/2,(o+d)/2),e.plane.scale.set(h,f,1),e.ground.position.set((s+u)/2,(l+c)/2,o-.5),e.ground.scale.set(h,f,1);const g=[new E(v,l,o),new E(v,c,o),new E(v,c,o),new E(v,c,d),new E(v,c,d),new E(v,l,d),new E(v,l,d),new E(v,l,o)];e.outline.geometry.dispose(),e.outline.geometry=new ct().setFromPoints(g);const p=o-.5,x=[new E(s,l,p),new E(u,l,p),new E(u,l,p),new E(u,c,p),new E(u,c,p),new E(s,c,p),new E(s,c,p),new E(s,l,p)];e.groundOutline.geometry.dispose(),e.groundOutline.geometry=new ct().setFromPoints(x),e.fold.geometry.dispose(),e.fold.geometry=new ct().setFromPoints([new E(s,l,o),new E(s,c,o)]),e.group.visible=n.getViewMode()==="mesh",n.viewport.dataset.wallPlaneX=mu(s),n.viewport.dataset.wallPlaneWidth=mu(f),n.viewport.dataset.wallPlaneHeight=mu(h),n.viewport.dataset.estimatedInputScale=String(m),n.updateSnapGridDataset(kn({baseX:s,baseZ:o,minY:l,width:f,height:h}))}}}function rR(){const n=new jn;n.name="generated-wall-plane-guide";const e=new Pt(new ka(1,1),new Wi({color:14211288,opacity:.22,transparent:!0,depthWrite:!1,side:on}));e.rotation.y=Math.PI/2,e.renderOrder=-2;const t=new Pt(new ka(1,1),new Wi({color:15066597,opacity:.18,transparent:!0,depthWrite:!1,side:on}));t.renderOrder=-2;const i=new Wt(new ct,new Bn({color:7829367}));i.renderOrder=-1;const r=new Wt(new ct,new Bn({color:7829367}));r.renderOrder=-1;const a=new Ws(new ct,new Bn({color:7829367}));return a.renderOrder=1,n.add(e,t,i,r,a),{group:n,plane:e,ground:t,outline:i,groundOutline:r,fold:a}}function mu(n){return Number.isInteger(n)?String(n):n.toFixed(2)}function aR(n=100){let e=[],t=-1;const i=r=>structuredClone(r);return{canRedo:()=>t>=0&&t<e.length-1,canUndo:()=>t>0,commit(r){const a=i(r);return t>=0&&JSON.stringify(e[t])===JSON.stringify(a)?!1:(e=e.slice(0,t+1),e.push(a),e.length>n&&e.shift(),t=e.length-1,!0)},redo(){return t>=e.length-1?null:(t+=1,i(e[t]))},reset(r){e=[i(r)],t=0},undo(){return t<=0?null:(t-=1,i(e[t]))}}}function lv(n,e){const t=Array.from(new Set(n));if(t.length===0)return null;const i=t.map(s=>e.get(s));if(i.some(s=>!s||s.kind!=="solid"))return null;const r=new Set(i.map(s=>s.moduleId).filter(Boolean)),a=r.size===1?[...r][0]:void 0;return a&&i.every(s=>s.moduleId===a)?Array.from(e.entries()).filter(([,s])=>s.moduleId===a).sort(([,s],[,o])=>(s.stepIndex??0)-(o.stepIndex??0))[0]?.[0]??t[0]:t.length!==1||i[0].moduleId?null:t[0]}const cv={x:{x:0,y:1},y:{x:1,y:0},z:{x:0,y:-1}},Fi=.01;function ol(n,e,t){return{across:t.centerY-e/t.inputScale,down:n/t.inputScale}}function Pl(n,e){return{x:n.down*e.inputScale,y:(e.centerY-n.across)*e.inputScale}}function fr(n,e){return{across:n.y,down:n.x-e.baseX-(n.z-e.baseZ)}}function kf(n){const e=/^panel_([XZ])\+_/.exec(n);return e?e[1].toLowerCase():null}function sR(n,e,t,i){let r=null;for(const a of t){if(e.across<a.min.y-Fi||e.across>a.max.y+Fi)continue;const s=n==="x"?"z":"x",o=n==="x"?i.baseZ+(a.max.x-i.baseX)-e.down:i.baseX+(a.max.z-i.baseZ)+e.down;if(o>a.max[s]+Fi)continue;const l=Math.max(0,a.min[s]-o);(!r||l<r.gap-Fi)&&(r={solid:a,gap:l})}return r?.solid??null}function uv(n,e){return e.some(({min:t,max:i})=>i.x>n.x+Fi&&i.z>n.z&&t.y<n.y&&i.y>n.y)}function oR(n,e,t){const{min:i,max:r}=n,a=Math.abs(i.x-t.baseX)<=Fi,s=[.05,.275,.5,.725,.95];return s.some(o=>s.some(l=>{const c={x:i.x,y:i.y+(r.y-i.y)*o,z:i.z+(r.z-i.z)*l};return(a||e.some(d=>Math.abs(d.max.x-c.x)<=Fi&&d.max.z>c.z&&d.min.y<c.y&&d.max.y>c.y))&&c.z>t.baseZ&&!uv(c,e)}))}function dv(n,e){return Math.abs(n-e.min.y)<=Fi?-1:Math.abs(n-e.max.y)<=Fi?1:null}function lR(n,e,t,i){const r=dv(n,e);if(r)return r;const a=(Math.round(t)%4+4)%4;return i||a%2===1||n<e.min.y||n>e.max.y?null:a===0?-1:1}function fv(n,e,t){if(n==="z")return{axis:"z",sign:e};const r=-((Math.round(t)%4+4)%4)*Math.PI/2,a=n==="x"?e:0,s=n==="y"?e:0,o=Math.round(a*Math.cos(r)-s*Math.sin(r)),l=Math.round(a*Math.sin(r)+s*Math.cos(r));return o!==0?{axis:"x",sign:o>0?1:-1}:{axis:"y",sign:l>0?1:-1}}function cR(n,e,t,i){const r=Math.min(n/t,e/i);return Number.isFinite(r)&&r>0?1/r:0}function Yd(n,e,t,i,r,a,s={kind:"box"}){return{id:n,position:[(t.x-r.baseX)*a,(t.y-r.centerY)*a,(t.z-r.baseZ)*a],profile:s,quaternion:[i.x,i.y,i.z,i.w],size:[e.x*a,e.y*a,e.z*a]}}function uR(n){return JSON.stringify(n)}function Dm(n){return[uR(n.profile),n.selectionEdgePositions?.join(",")??"default-edges",n.surfacePositions?.join(",")??"default-surface",n.surfaceIndices?.join(",")??"default-indices"].join(":")}function dR(n,e,t){if(e){const r=new ct;return r.setAttribute("position",new ot(e,3)),t&&r.setIndex(t),r.computeVertexNormals(),{edgeGeometry:new Br(r,1),geometry:r}}if(n.kind==="stair")return{edgeGeometry:iv(n.stepCount,n.landingRatio,n.baseRatio),geometry:nv(n.stepCount,n.landingRatio,n.baseRatio)};if(n.kind==="stepped-roof")return{edgeGeometry:av(n.stepCount,n.baseRatio),geometry:rv(n.stepCount,n.baseRatio)};if(n.kind==="arcade")return{edgeGeometry:Wd(n.width,n.height,n.parameters),geometry:Vd(n.width,n.height,n.parameters)};if(n.kind==="cut")return{edgeGeometry:Tl(n.cutPattern,n.width,n.height,n.mullionSize),geometry:Xd(n.cutPattern,n.width,n.height,n.mullionSize)};const i=new Qr(1,1,1);return{edgeGeometry:new Br(i,1),geometry:i}}function fR(n){const e=new Map;let t=new Set;function i(l){const{edgeGeometry:c,geometry:u}=dR(l.profile,l.surfacePositions,l.surfaceIndices),d=new Wi({color:16777215,colorWrite:!1,depthWrite:!1,opacity:0,side:l.profile.kind==="cut"?on:Ei,transparent:!0}),f=new Pt(u,d);f.name=`kirigami-interaction:${l.id}`,f.userData.sourceId=l.id;const h=!l.surfacePositions&&(l.profile.kind==="stair"||l.profile.kind==="stepped-roof")?Yr:ni,m=l.profile.kind==="cut"?new Map:wa(u,h);m.forEach(x=>{x.material.color.setHex(El),x.material.depthTest=!1,f.add(x)});const v=l.selectionEdgePositions?new ct().setAttribute("position",new ot(l.selectionEdgePositions,3)):c;l.selectionEdgePositions&&c.dispose();const g=new Wt(v,new Ai({color:js,dashSize:l.selectionEdgePositions?14:.04,depthTest:!1,gapSize:l.selectionEdgePositions?7:.025,opacity:.95,transparent:!0}));g.computeLineDistances(),g.name=`kirigami-selection:${l.id}`,g.renderOrder=7,$r(g),g.visible=!1,n.add(g);const p=new Wt(new ct,new Bn({color:El,depthTest:!1}));return p.renderOrder=8,p.visible=!1,f.add(p),n.add(f),{edgeHighlight:p,highlights:m,mesh:f,outline:g,profileKey:Dm(l),profileKind:l.profile.kind,usesCompletedSurface:!!l.surfacePositions}}function r(l){l.mesh.parent?.remove(l.mesh),l.outline.parent?.remove(l.outline),Va(l.outline),l.mesh.traverse(c=>{if(!(c instanceof Pt||c instanceof Wt))return;c.geometry.dispose(),(Array.isArray(c.material)?c.material:[c.material]).forEach(d=>d.dispose())})}function a(){e.forEach(l=>{l.highlights.forEach(c=>{c.visible=!1}),l.edgeHighlight.visible=!1})}function s(l,c){const u=l.outline.geometry.getAttribute("position"),d=[];c.forEach(f=>{const h=f*2;h+1>=u.count||d.push(u.getX(h),u.getY(h),u.getZ(h),u.getX(h+1),u.getY(h+1),u.getZ(h+1))}),l.edgeHighlight.geometry.dispose(),l.edgeHighlight.geometry=new ct,l.edgeHighlight.geometry.setAttribute("position",new ot(d,3)),l.edgeHighlight.visible=d.length>0}function o(){e.forEach((l,c)=>{const u=t.has(c);l.outline.visible=u,l.profileKind==="cut"&&(l.mesh.material.color.setHex(AC),l.mesh.material.colorWrite=u,l.mesh.material.depthTest=!1,l.mesh.material.opacity=u?.46:0,l.mesh.renderOrder=6)})}return{clear(){e.forEach(r),e.clear(),t.clear()},hitTest(l){const c=Array.from(e.values()).filter(v=>v.profileKind!=="cut").map(v=>v.mesh),u=l.intersectObjects(c,!1)[0];if(!u?.face)return null;const d=String(u.object.userData.sourceId??""),f=e.get(d);if(!d||!f)return null;const h=u.face.normal.clone();return{highlightKey:!f.usesCompletedSurface&&(f.profileKind==="stair"||f.profileKind==="stepped-roof")?Yr(h):ni(h),localNormal:h,sourceId:d,worldNormal:h.clone().transformDirection(u.object.matrixWorld),worldPoint:u.point.clone()}},setSelectionColor(l){e.forEach(c=>wl(c.outline,l))},setSelectionWidth(l){e.forEach(c=>Al(c.outline,l))},setHoveredFace(l,c,u){if(a(),!l||!c)return;const d=e.get(l);if(!d)return;if(d.profileKind==="cut"){s(d,u??[]);return}const f=d.highlights.get(c);f&&(f.visible=!0)},setSelectedSourceIds(l){t=new Set(l),o()},sourceIdAtRaycaster(l){const c=Array.from(e.values()).filter(f=>f.profileKind==="cut").map(f=>f.mesh),u=l.intersectObjects(c,!1)[0];if(u)return String(u.object.userData.sourceId??"")||null;const d=l.intersectObjects(Array.from(e.values(),f=>f.mesh),!1)[0];return d&&String(d.object.userData.sourceId??"")||null},sync(l){const c=new Set(l.map(u=>u.id));e.forEach((u,d)=>{c.has(d)||(r(u),e.delete(d))}),l.forEach(u=>{const d=e.get(u.id),f=Dm(u);d&&d.profileKey!==f&&(r(d),e.delete(u.id));const h=e.get(u.id)??i(u);e.set(u.id,h),u.surfacePositions?(h.mesh.position.set(0,0,0),h.mesh.quaternion.identity(),h.mesh.scale.set(1,1,1)):(h.mesh.position.fromArray(u.position),h.mesh.quaternion.fromArray(u.quaternion),h.mesh.scale.fromArray(u.size)),h.mesh.updateMatrixWorld(!0),u.selectionEdgePositions?(h.outline.position.set(0,0,0),h.outline.quaternion.identity(),h.outline.scale.set(1,1,1)):(h.outline.position.fromArray(u.position),h.outline.quaternion.fromArray(u.quaternion),h.outline.scale.fromArray(u.size)),h.outline.updateMatrixWorld(!0)}),o()},worldPoint(l,c){const u=e.get(l);return u?u.mesh.localToWorld(c.clone()):null}}}function hR(n,e){return{x:vu(n,e,"x"),y:vu(n,e,"y"),z:vu(n,e,"z")}}function pR(n,e,t){let i=Number.POSITIVE_INFINITY;for(const r of["x","y","z"]){const a=e[r]-n.min[r],s=n.max[r]-e[r];a>0&&(i=Math.min(i,(e[r]-t.min[r])/a)),s>0&&(i=Math.min(i,(t.max[r]-e[r])/s))}return Math.max(0,i)}function hv(n,e,t){return{x:e.x+(n.x-e.x)*t,y:e.y+(n.y-e.y)*t,z:e.z+(n.z-e.z)*t}}function mR(n,e,t,i,r,a){if(t<=0||r<=i||a<=0)return i;const s=Math.min(1,Math.max(0,(e+t-n)/t)),o=i+s*(r-i);return Math.min(r,Math.max(i,Math.round(o/a)*a))}function gR(n){if(n.pattern==="window-four-pane"||n.maximum<=1||!gu(n,n.maximum))return n.maximum;if(gu(n,1))return 1;let e=1,t=n.maximum;for(let i=0;i<48;i+=1){const r=(e+t)/2;gu(n,r)?t=r:e=r}return Math.max(1,e*.999)}function gu(n,e){const t=hv(n.center,n.pivot,e),i=n.width*e,r=n.height*e;return[{y:n.container.min.y,z:n.container.min.z},{y:n.container.min.y,z:n.container.max.z},{y:n.container.max.y,z:n.container.min.z},{y:n.container.max.y,z:n.container.max.z}].every(s=>vR(s.y-t.y,s.z-t.z,i,r,n.pattern))}function vR(n,e,t,i,r){const a=t/2,s=i/2;if(Math.abs(n)>a||e<-s)return!1;if(r==="door")return e<=s;if(r==="window-four-pane")return!1;const o=Math.max(0,Math.min(a,s));if(o<=0)return!1;const l=s-o;if(e<=l)return!0;const c=(a*a+o*o)/(2*o),u=l+o-c,d=e-u;return d>=0&&n*n+d*d<=c*c}function vu(n,e,t){return e[t]<0?n.min[t]:e[t]>0?n.max[t]:(n.min[t]+n.max[t])/2}function es(n){const e=n.cuts?.some(t=>t.target==="host-wall")??!1;return n.solids.length===0&&!e}function xR(){const n=$d/2;return{paperMeshes:[],panelMeshes:[],hinges:[],paperBounds:{minX:0,minY:0,maxX:$d,maxY:Rl},spineX:n,spine:{id:"paper-spine",kind:"paper-spine",foldSign:"INWARD",points:[[n,0,0],[n,Rl,0]]}}}const qd=210,Zd=297,qt=1e-4,Nm={cut:2,gap:1},Um={cut:.8,gap:1};function _R(n,e={}){wR(n.paperBounds);const t=n.paperMeshes.flatMap(Fm).filter(([x,b])=>!ER(x,b,n.paperBounds)),i=n.panelMeshes.flatMap(Fm),r=n.hinges.map(({points:x})=>qo(x)),[a,s]=n.spine.points,o=j0(n.panelMeshes,n.spineX,a[1],s[1]).map(([x,b])=>[[n.spineX,x],[n.spineX,b]]),l=[...r,...o],c=Yo([...t,...i].map(qo).flatMap(x=>SR(x,l))),u=Yo(n.hinges.filter(x=>x.foldSign==="INWARD").map(({points:x})=>qo(x))),d=Yo(n.hinges.filter(x=>x.foldSign!=="INWARD").map(({points:x})=>qo(x))),f=(x,b,_)=>{const A=yR(_,n.paperBounds);return A?`  <g id="${x}" fill="none" stroke="${b}" stroke-width="0.1"><path d="${A}" /></g>`:""},h='  <g id="A4_GUIDE" fill="none" stroke="#00a651" stroke-width="0.1"><path d="M 0 0 H 210 V 297 H 0 Z" /></g>',m=Yo(o),v=e.foldLines==="perforate",g=(v?[h,f("CUT","#000000",c),f("PERFORATE_MOUNTAIN","#000000",xu(u,Nm)),f("PERFORATE_VALLEY","#000000",xu(d,Um)),f("PERFORATE_SPINE","#000000",xu(m,n.spine.foldSign==="INWARD"?Nm:Um))]:[h,f("CUT","#000000",c),f("SCORE_MOUNTAIN","#d32f2f",u),f("SCORE_VALLEY","#1976d2",d),f("SCORE_SPINE","#7b1fa2",m)]).filter(Boolean).join(`
`);return`<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="${qd}mm" height="${Zd}mm" viewBox="0 0 ${qd} ${Zd}">
  <!-- ${v?"In Cricut Design Space: hide A4_GUIDE (or cut it from larger stock), keep every other layer Basic Cut, then Attach all layers. Mountain folds are dashes; valley folds are dots.":"In Cricut Design Space: A4_GUIDE = Guide, CUT = Basic Cut, SCORE_* = Score, then Attach all layers."} -->
${g}
</svg>
`}function xu(n,e){return n.flatMap(([t,i])=>{const r=Math.sqrt(pv(t,i)),a=e.cut+e.gap,s=Math.floor((r-e.gap)/a);if(s<1)return[];const o=s*e.cut+(s-1)*e.gap,l=(r-o)/2;return Array.from({length:s},(c,u)=>{const d=l+u*a;return[Wa(t,i,d/r),Wa(t,i,(d+e.cut)/r)]})})}function yR(n,e){return n.map(([t,i])=>{const[r,a]=zm(t,e),[s,o]=zm(i,e);return`M ${Zo(r)} ${Zo(a)} L ${Zo(s)} ${Zo(o)}`}).join(" ")}function zm([n,e],t){return[e-t.minY,n-t.minX]}function SR(n,e){return e.reduce((t,i)=>t.flatMap(r=>bR(r,i)),[n])}function bR(n,e){const[t,i]=n,r=[i[0]-t[0],i[1]-t[1]],a=Ua(r,r);if(a<=qt**2)return[];const s=[e[0][0]-t[0],e[0][1]-t[1]],o=[e[1][0]-t[0],e[1][1]-t[1]],l=Math.sqrt(a);if(Math.abs(Il(r,s))/l>qt||Math.abs(Il(r,o))/l>qt)return[n];const c=Ua(s,r)/a,u=Ua(o,r)/a,d=Math.max(0,Math.min(c,u)),f=Math.min(1,Math.max(c,u)),h=qt/l;if(f<=d+h)return[n];const m=[];return d>h&&m.push([t,Wa(t,i,d)]),f<1-h&&m.push([Wa(t,i,f),i]),m}function Yo(n){const e=new Set,t=n.filter(([r,a])=>{if(pv(r,a)<=qt**2)return!1;const s=Bm(r),o=Bm(a),l=s<o?`${s}:${o}`:`${o}:${s}`;return e.has(l)?!1:(e.add(l),!0)}),i=[];for(const r of t){let a=r,s=!0;for(;s;){s=!1;for(let o=0;o<i.length;o+=1){const l=MR(a,i[o]);if(l){a=l,i.splice(o,1),s=!0;break}}}i.push(a)}return i}function MR(n,e){const[t,i]=n,r=[i[0]-t[0],i[1]-t[1]],a=Ua(r,r);if(a<=qt**2)return null;const s=Math.sqrt(a),o=[e[0][0]-t[0],e[0][1]-t[1]],l=[e[1][0]-t[0],e[1][1]-t[1]];if(Math.abs(Il(r,o))/s>qt||Math.abs(Il(r,l))/s>qt)return null;const c=Ua(o,r)/a,u=Ua(l,r)/a,d=Math.min(c,u),f=Math.max(c,u),h=qt/s;if(f<-h||d>1+h)return null;const m=Math.min(0,d),v=Math.max(1,f);return[Wa(t,i,m),Wa(t,i,v)]}function Fm(n){const e=new Map;for(let t=0;t<n.indices.length;t+=3){const i=n.indices.slice(t,t+3);for(const[r,a]of[[i[0],i[1]],[i[1],i[2]],[i[2],i[0]]]){const s=Math.min(r,a),o=Math.max(r,a),l=`${s}:${o}`,c=e.get(l);c?c.count+=1:e.set(l,{count:1,first:r,second:a})}}return Array.from(e.values()).filter(t=>t.count===1).map(t=>[Om(n,t.first),Om(n,t.second)])}function ER(n,e,t){return[t.minX,t.maxX].some(i=>Math.abs(n[0]-i)<=qt&&Math.abs(e[0]-i)<=qt)||[t.minY,t.maxY].some(i=>Math.abs(n[1]-i)<=qt&&Math.abs(e[1]-i)<=qt)}function Om(n,e){const t=e*3;return[n.positions[t]??0,n.positions[t+1]??0,n.positions[t+2]??0]}function qo([n,e]){return[[n[0],n[1]],[e[0],e[1]]]}function wR(n){const e=n.maxY-n.minY,t=n.maxX-n.minX;if(Math.abs(e-qd)>qt||Math.abs(t-Zd)>qt)throw new Error(`Cricut export requires an A4 template, received ${e} × ${t} mm.`)}function Wa(n,e,t){return[n[0]+(e[0]-n[0])*t,n[1]+(e[1]-n[1])*t]}function Bm([n,e]){return`${Math.round(n/qt)},${Math.round(e/qt)}`}function Zo(n){const e=Math.abs(n)<=qt?0:Math.round(n*1e4)/1e4;return String(e)}function Ua(n,e){return n[0]*e[0]+n[1]*e[1]}function Il(n,e){return n[0]*e[1]-n[1]*e[0]}function pv(n,e){const t=e[0]-n[0],i=e[1]-n[1];return t*t+i*i}const km=/:(bottom-left|bottom-right|top-left|top-right)$/u;function AR(n){if(!n||typeof n!="object")throw new Error("The selected file is not a ModuFold preset.");const e=n;if(e.schema!=="kirigami-module-preset"||e.version!=="0.1"||!RR(e.request))throw new Error("The selected file is not a supported ModuFold 0.1 preset.");return e}function TR(n){return n.authoring?.editor?n.authoring.editor:CR(n.request,n.authoring?.snap?.enabled??!0)}function CR(n,e){const t=[],i=[],r=new Map;for(const c of n.solids){if(c.module?.kind==="stair"||c.module?.kind==="stepped-roof"){const u=r.get(c.module.id)??[];u.push(c),r.set(c.module.id,u);continue}if(c.module?.kind==="arcade"){t.push({id:c.id,kind:"solid",size:[...c.size],position:[...c.transform.position],rotation:Hm(c.transform.rotationDegrees),solidPattern:"arcade",arcade:{archCount:c.module.archCount,pierThickness:c.module.pierThickness,supports:c.module.supports,topSupportHeight:c.module.topSupportHeight,bottomSupportHeight:c.module.bottomSupportHeight},facadeSource:Ko(c)});continue}t.push({id:c.id,kind:"solid",size:[...c.size],position:[...c.transform.position],rotation:Hm(c.transform.rotationDegrees),solidPattern:/^Facade\s/iu.test(c.id)?"facade":void 0,facadeSource:Ko(c)})}for(const[c,u]of r){const f=u[0].module;if(f.kind!=="stair"&&f.kind!=="stepped-roof")continue;const h=PR(u),m=f.orientationQuarterTurns??0,v=f.baseHeight??0,g=Math.max(0,h.maxZ-h.minZ-v),p=m%2===0?h.maxX-h.minX:h.maxY-h.minY,x=f.kind==="stepped-roof"?g*2:g+(f.landingLength??0),b=(h.minX+h.maxX)/2,_=(h.minY+h.maxY)/2,A={min:{x:b-p/2,y:_-x/2,z:h.minZ},width:p,runRise:g,landingLength:f.landingLength??0,baseHeight:v,stepCount:f.stepCount,profile:f.kind==="stepped-roof"?"stepped-roof":void 0,orientationQuarterTurns:m};i.push({id:c,name:`${f.kind==="stepped-roof"?"Roof":"Stair"} ${c.match(/\d+$/u)?.[0]??c}`,state:A})}const a=new Set(t.filter(c=>c.solidPattern==="arcade").map(c=>`${c.id}:arch-`)),s=n.cuts??[],o=new Map;for(const c of s){if(Array.from(a).some(d=>c.id.startsWith(d)))continue;if(c.id.match(km)){const d=c.id.replace(km,""),f=o.get(d)??[];f.push(c),o.set(d,f);continue}t.push({id:c.id,kind:"cut",size:[1,c.size[0],c.size[1]],position:[...c.transform.position],rotation:[0,0,0],cutPattern:c.primitive==="arch-cut"?"arch":"door",facadeSource:Ko(c)})}for(const[c,u]of o){if(u.length!==4)throw new Error(`Window ${c} is missing one or more pane records.`);const d=IR(u),f=u.filter(g=>g.transform.position[1]<(d.minY+d.maxY)/2),h=u.filter(g=>g.transform.position[1]>(d.minY+d.maxY)/2),m=Math.max(...f.map(g=>g.transform.position[1]+g.size[0]/2)),v=Math.min(...h.map(g=>g.transform.position[1]-g.size[0]/2));t.push({id:c,kind:"cut",size:[1,d.maxY-d.minY,d.maxZ-d.minZ],position:[u[0].transform.position[0],(d.minY+d.maxY)/2,(d.minZ+d.maxZ)/2],rotation:[0,0,0],cutPattern:"window-four-pane",mullionSize:Math.max(0,v-m),facadeSource:Ko(u[0])})}const l=i[0]?`${i[0].id}-step-01`:t[0]?.id??null;return{boxes:t,stairs:i,selected:l?[l]:[],primarySelection:l,expandedLayerRecordId:l,snapEnabled:e,axisOrder:n.engine.axisOrder,foldAngle:String(n.engine.foldAngleDegrees),counters:LR(t,i)}}function RR(n){if(!n||typeof n!="object")return!1;const e=n;return e.protocolVersion==="0.1"&&e.units==="millimeters"&&Array.isArray(e.solids)&&!!e.engine}function Ko(n){return n.source?{elementId:n.source.elementId,confidence:n.source.confidence,evidence:n.source.evidence}:void 0}function Hm(n){return n.map(e=>e*Math.PI/180)}function PR(n){return n.reduce((e,t)=>({minX:Math.min(e.minX,t.transform.position[0]-t.size[0]/2),maxX:Math.max(e.maxX,t.transform.position[0]+t.size[0]/2),minY:Math.min(e.minY,t.transform.position[1]-t.size[1]/2),maxY:Math.max(e.maxY,t.transform.position[1]+t.size[1]/2),minZ:Math.min(e.minZ,t.transform.position[2]-t.size[2]/2),maxZ:Math.max(e.maxZ,t.transform.position[2]+t.size[2]/2)}),{minX:1/0,maxX:-1/0,minY:1/0,maxY:-1/0,minZ:1/0,maxZ:-1/0})}function IR(n){return n.reduce((e,t)=>({minY:Math.min(e.minY,t.transform.position[1]-t.size[0]/2),maxY:Math.max(e.maxY,t.transform.position[1]+t.size[0]/2),minZ:Math.min(e.minZ,t.transform.position[2]-t.size[1]/2),maxZ:Math.max(e.maxZ,t.transform.position[2]+t.size[1]/2)}),{minY:1/0,maxY:-1/0,minZ:1/0,maxZ:-1/0})}function LR(n,e){const t=(r,a)=>Math.max(0,...a.map(s=>{const o=s.match(new RegExp(`^${r}\\s*-?\\s*(\\d+)`,"iu"));return o?Number(o[1]):0}))+1,i=n.map(r=>r.id);return[t("Box",i),t("stair",e.map(r=>r.id)),t("roof",e.map(r=>r.id)),t("Door",i),t("Arch",i),t("Window",i),t("Facade",i)]}function DR(n){const e=t=>t.preventDefault();n.addEventListener("wheel",t=>{t.ctrlKey&&t.preventDefault()},{capture:!0,passive:!1});for(const t of["gesturestart","gesturechange","gestureend"])n.addEventListener(t,e,{capture:!0,passive:!1})}const NR=new Set(["INPUT","TEXTAREA","SELECT"]);function UR(n,e){if(n.key!=="Escape"||e)return!1;const t=n.target;return t?.isContentEditable?!1:!NR.has(t?.tagName??"")}const zR=4;class FR{pending=null;press(e,t){const i=this.pending&&this.pending.start.pointerId!==e.pointerId;this.pending=t&&!i?{start:{pointerId:e.pointerId,clientX:e.clientX,clientY:e.clientY},action:t}:null}move(e){const t=this.pending?.start;!t||t.pointerId!==e.pointerId||Math.hypot(e.clientX-t.clientX,e.clientY-t.clientY)>zR&&(this.pending=null)}release(e){if(this.move(e),this.pending?.start.pointerId!==e.pointerId)return;const{action:t}=this.pending;this.pending=null,t()}cancel(){this.pending=null}}const mv=14,OR=[{segment:0,axis:"y",sign:-1,start:[0,-.5,-.5],end:[0,-.5,.5]},{segment:1,axis:"y",sign:1,start:[0,.5,-.5],end:[0,.5,.5]},{segment:2,axis:"z",sign:-1,start:[0,-.5,-.5],end:[0,.5,-.5]},{segment:3,axis:"z",sign:1,start:[0,-.5,.5],end:[0,.5,.5]}],gv=260,vv=4e3,BR=.75,kR=180,ts=document.querySelector("#app");if(!ts)throw new Error("Missing #app root.");mC(ts);const me=V("viewport"),Ri=new F_;Ri.background=new rt(16777215);const Rt=new Fn(36,1,1,1e4);Rt.up.set(0,0,1);Rt.position.set(720,-850,580);const Lt=new GE({antialias:!0});Lt.setPixelRatio(Math.min(window.devicePixelRatio,2));Lt.outputColorSpace=Rn;Lt.setClearColor(16777215,1);me.append(Lt.domElement);const un=new qE(Rt,Lt.domElement);DR(window);un.target.set(0,70,150);un.enableDamping=!0;un.dampingFactor=.08;un.maxPolarAngle=Math.PI*.96;un.minDistance=gv;un.maxDistance=vv;Ri.add(new Oy(16777215,1.2));const xv=new Rg(16777215,2.5);xv.position.set(500,-700,1200);Ri.add(xv);const _v=new Rg(16777215,1.1);_v.position.set(-700,250,-400);Ri.add(_v);const Js=GC(),{boxes:se,stairModules:qe,stairVisuals:ki,selected:Ye,outlines:lr}=Js,ns=new jn;ns.name="semantic-source-boxes";Ri.add(ns);const Hf=new jn;Hf.name="projected-structural-supports";ns.add(Hf);const Nr=jC(Hf),Us=new jn;Us.name="mesh-transform-baselines";ns.add(Us);const Ge=iR({getViewMode:()=>Re,isSnapEnabled:()=>pt,model:Js,updateSnapGridDataset:Hv,viewport:me});Ri.add(Ge.group);const Ll=oC();Ri.add(Ll.group);const Qs=new jn;Qs.name="kirigami-result";Qs.visible=!1;Ri.add(Qs);const Sn=LC(Qs,V("template-preview"),V("template-workspace-stage")),eo=new jn;eo.name="kirigami-interaction-proxies";eo.visible=!1;Ri.add(eo);const bn=fR(eo),In=new Gy,mn=new ne;let _e=null,qr=4,Xa=1,$a=1,Dl=1,Nl=1,Ul=1,Gf=1,ll=null,Re="mesh",Kd=null,Nn=!0,Ur=!1,Vn=null,Jl=null,Zr=null,gn=null;const zs=new Map,zl=new Map;let jd=null,_u=!1,yu=!1,pt=!0,hr=null,Ir=null,Kr=null;const jr=aR();let Vf=!1,Fl=!1,zr=null,Qn=null,vs=null,Ti=[],sn="Box 01",Gm="Box 01";const yv=ZC({getAuthoringFrame:()=>Ge.frame,getAxisOrder:()=>V("axis-order").value,getFoldAngleDegrees:()=>Number(V("fold-angle").value),getInputScale:()=>Ge.guide?.inputScale??1,getWallWidth:()=>Ge.guide?.width??1,model:Js}),Wn=yv.build,Ql=tR({camera:Rt,getAuthoringFrame:()=>Ge.frame,getInputScale:()=>Vn?.inputScale??null,maximumDistance:vv,minimumDistance:gv,orbit:un}),HR=Ql.configureDistanceLimits,Sv=Ql.restore,bv=Ql.save,Su=Ql.sync,GR=VC({constrainRecord:ks,getActiveResize:()=>gn?.face.record.moduleId?{moduleId:gn.face.record.moduleId,highlightKey:gn.face.highlightKey}:null,getCopiedSource:()=>Ti.at(-1)??null,hasAuthoringGuide:()=>!!Ge.guide,isSnapEnabled:()=>pt,markResultStale:Dt,model:Js,setPrimarySelection:n=>{_e=n},snapRecord:Gv,sourceGroup:ns,updateMetrics:gx,updateSelection:Yi}),{addBox:to,addArcadeRecord:Fs,addRectangleCutRecord:Ya,applyStairLayout:ea,rebuildStairModule:is,refreshCutVisual:ec,refreshArcadeVisual:pr,removeBoxRecord:Os,removeStairVisual:Mv}=GR,bu=vC(me),En=gC({buildCurrentRequest:Wn,closeTransientControls:dn,getModuleCount:()=>se.size,elements:{connection:V("connection"),jsonMeta:V("diagnostic-json-meta"),jsonOutput:V("json-output"),logMeta:V("diagnostic-log-meta"),logOutput:V("log-output"),overlay:V("diagnostics-overlay"),root:ts,templatePreview:V("template-preview"),toggle:V("diagnostics-toggle"),viewport:me}}),Hn=En.showResult,Ev=SC();mx("ready");const tc=V("translation-gizmo"),mr=zC(tc);tc.append(mr.element);const wv=tc.parentElement,Vm=HC(wv);mr.axes.forEach(n=>{n.addEventListener("pointerdown",e=>iP(e,mr.axisAt(e.clientX,e.clientY)))});window.addEventListener("pointermove",rP);window.addEventListener("pointerup",Uv);window.addEventListener("pointercancel",Uv);to("Box 01",[280,200,280],[-120,50,140]);Ge.lock();Ge.configureInitialModuleLayout();Ge.update();me.dataset.snapLocked="true";Jr("Box 01");bv("mesh");jr.reset(dc());Vf=!0;_r();const no=new FR;Lt.domElement.addEventListener("pointerdown",n=>{no.press(n,jv(n,LP(n)))});V("template-workspace").addEventListener("pointerdown",n=>{const e=!n.target.closest("header")&&DP(n);no.press(n,e?jv(n,"empty"):null)});window.addEventListener("pointermove",n=>no.move(n));window.addEventListener("pointerup",n=>no.release(n));window.addEventListener("pointercancel",()=>no.cancel());Lt.domElement.addEventListener("pointerdown",n=>{XR();const e=Lt.domElement.getBoundingClientRect(),t=Re==="mesh"?Zf(n.clientX,n.clientY,e):null,i=ic(n.clientX,n.clientY);if(me.dataset.lastPointer=`${n.clientX},${n.clientY}`,me.dataset.faceAtPointer=i?.key??"",i){if(n.shiftKey){Hs(i.record.id),Re==="kirigami"&&oi(i);return}Re==="kirigami"&&(Xn(i.record.id),Jr(i.record.id)),oi(i),TP(n,i),n.preventDefault(),n.stopImmediatePropagation();return}if(t){n.shiftKey?Hs(t.id):Ye.has(t.id)||Jr(t.id),n.preventDefault(),n.stopImmediatePropagation();return}Re==="kirigami"&&zP(n.clientX,n.clientY,n.shiftKey)});Lt.domElement.addEventListener("pointermove",n=>{if(gn){qv(n);return}oi(ic(n.clientX,n.clientY))});Lt.domElement.addEventListener("pointerup",ac);Lt.domElement.addEventListener("pointercancel",ac);Lt.domElement.addEventListener("pointerleave",()=>{gn||oi(null)});V("add-box").addEventListener("click",()=>{const n=`Box ${String(qr).padStart(2,"0")}`;qr+=1;const e=se.size*24;to(n,[200,200,200],[e,-e,100]),Gn(n)});V("add-stair").addEventListener("click",KR);V("add-roof").addEventListener("click",jR);V("add-door").addEventListener("click",()=>Wf("door"));V("add-arch").addEventListener("click",()=>Wf("arch"));V("add-window").addEventListener("click",()=>Wf("window-four-pane"));V("delete-selection").addEventListener("click",ex);V("duplicate-box").addEventListener("click",HP);V("view-mode-toggle").addEventListener("click",XP);V("snap-toggle").addEventListener("click",SP);V("uniform-scale-toggle").addEventListener("click",uP);V("uniform-scale-slider").addEventListener("input",hP);V("uniform-scale-slider-panel").addEventListener("pointerdown",dP);window.addEventListener("pointermove",fP);window.addEventListener("pointerup",Fv);window.addEventListener("pointercancel",Fv);V("undo-change").addEventListener("click",fx);V("redo-change").addEventListener("click",hx);V("load-preset").addEventListener("click",()=>{V("load-preset-input").click()});V("load-preset-input").addEventListener("change",n=>{VP(n)});V("save-preset").addEventListener("click",GP);V("copy-module-json").addEventListener("click",WP);V("viewport-help-toggle").addEventListener("click",n=>{const e=n.currentTarget,t=V("viewport-help"),i=t.hidden;t.hidden=!i,e.setAttribute("aria-expanded",String(i)),e.setAttribute("aria-label",i?"Hide interaction help":"Show interaction help"),e.title=i?"Hide interaction help":"Show interaction help",e.classList.toggle("active",i)});V("diagnostics-toggle").addEventListener("click",En.toggle);V("connection").addEventListener("click",En.toggle);V("download-json").addEventListener("click",En.downloadCurrentJson);V("download-logs").addEventListener("click",En.downloadLogs);V("template-preview").addEventListener("click",$P);V("template-workspace-close").addEventListener("click",nx);V("template-print").addEventListener("click",En.printLatestTemplate);V("template-cricut-export").addEventListener("click",()=>tx("score"));V("template-cricut-perforated-export").addEventListener("click",()=>tx("perforate"));V("template-workspace-stage").addEventListener("click",ix);V("template-workspace-stage").addEventListener("pointerdown",JP);V("template-workspace-stage").addEventListener("pointermove",QP);V("template-workspace-stage").addEventListener("pointerup",ac);V("template-workspace-stage").addEventListener("pointercancel",ac);V("template-workspace-stage").addEventListener("pointerleave",()=>{gn||uc(null)});V("template-workspace-stage").addEventListener("keydown",n=>{n.key!=="Enter"&&n.key!==" "||ix(n)});window.addEventListener("keydown",n=>{const e=!V("template-workspace").hidden;if(UR(n,e)){Kv();return}n.key==="Escape"&&e&&nx()});document.querySelectorAll(".triplet input").forEach(n=>{n.addEventListener("input",Ym),n.addEventListener("change",Ym)});document.querySelectorAll("[data-quarter-turn]").forEach(n=>{n.addEventListener("click",UP)});V("axis-order").addEventListener("change",Dt);V("fold-angle").addEventListener("input",Dt);V("stair-step-count").addEventListener("change",kP);V("window-panel-spacing").addEventListener("input",Qv);V("window-panel-spacing").addEventListener("change",Qv);V("arch-mode").addEventListener("change",YR);V("arcade-arch-count").addEventListener("change",qR);V("arcade-pier-thickness").addEventListener("input",Av);V("arcade-pier-thickness").addEventListener("change",Av);V("arcade-supports").addEventListener("change",ZR);V("object-name").addEventListener("change",n=>{if(!_e)return;const e=se.get(_e),t=n.currentTarget.value.trim();if(!e||!t){Ot();return}if(e.moduleId){const r=qe.get(e.moduleId);r&&(r.name=t),Dt(),Ot();return}if(se.has(t)){Ot();return}oi(null),e.solidPattern==="facade"&&se.forEach(r=>{r.facadeParentId===_e&&(r.facadeParentId=t)}),se.delete(_e),Ye.delete(_e);const i=lr.get(_e);lr.delete(_e),e.id=t,e.mesh.name=t,se.set(t,e),Ti.forEach(r=>{r.kind!=="stair"&&r.id===_e&&(r.id=t)}),me.dataset.copiedSource=Ti.map(r=>r.id).join(","),Ye.add(t),i&&lr.set(t,i),_e=t,sn=t,Dt(),Ot()});window.addEventListener("keydown",n=>{if(n.ctrlKey||n.metaKey){const e=n.key.toLowerCase();if(e==="z"&&!n.shiftKey){fx(),n.preventDefault();return}if(e==="y"||e==="z"&&n.shiftKey){hx(),n.preventDefault();return}}if(!Wm(n.target)){if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="c"){VR()&&n.preventDefault();return}if((n.ctrlKey||n.metaKey)&&n.key.toLowerCase()==="v"){WR()&&n.preventDefault();return}(n.key==="Delete"||n.key==="Backspace")&&!Wm(n.target)&&ex()}});new ResizeObserver(vx).observe(me);vx();xx();function V(n){const e=document.getElementById(n);if(!e)throw new Error(`Missing #${n}.`);return e}function Wm(n){const e=n instanceof HTMLElement?n:document.activeElement;return!!(e instanceof HTMLElement&&(e.matches("input, textarea, select")||e.isContentEditable))}function VR(){const n=_e?se.get(_e):void 0;if(!n)return!1;const e=[],t=[],i=new Set,r=Ye.size>0?Array.from(Ye):[n.id];for(const s of r){const o=se.get(s);if(!o)continue;const l=o.moduleId?qe.get(o.moduleId):void 0;if(l){if(i.has(l.id))continue;i.add(l.id),e.push({kind:"stair",sourceId:`stair:${l.id}`,state:{min:{...l.min},width:l.width,runRise:l.runRise,landingLength:l.landingLength,baseHeight:l.baseHeight,stepCount:l.stepCount,profile:l.profile,orientationQuarterTurns:l.orientationQuarterTurns}}),t.push({kind:"stair",id:l.id});continue}if(o.solidPattern==="arcade"&&o.arcade){e.push({kind:"arcade",sourceId:o.id,size:o.size.toArray(),position:o.mesh.position.toArray(),parameters:{...o.arcade},facadeParentId:o.facadeParentId,facadeSource:o.facadeSource?{...o.facadeSource}:void 0}),t.push({kind:"arcade",id:o.id});continue}if(o.kind==="cut"){e.push({kind:"cut",sourceId:o.id,size:o.size.toArray(),position:o.mesh.position.toArray(),cutPattern:o.cutPattern??"door",mullionSize:o.mullionSize,facadeParentId:o.facadeParentId,facadeSource:o.facadeSource?{...o.facadeSource}:void 0}),t.push({kind:"cut",id:o.id});continue}e.push({kind:"box",sourceId:o.id,size:o.size.toArray(),position:o.mesh.position.toArray(),orientationQuarterTurns:Mn(gt.radToDeg(o.mesh.rotation.z)/90),solidPattern:o.solidPattern==="facade"?"facade":void 0,facadeSource:o.facadeSource?{...o.facadeSource}:void 0}),t.push({kind:"box",id:o.id})}if(e.length===0)return!1;const a=n.moduleId?qe.get(n.moduleId):void 0;return vs={items:e,primarySourceId:a?`stair:${a.id}`:n.id},Ti=t,me.dataset.clipboardKind=e.length===1?e[0].kind:"selection",me.dataset.copiedSource=t.map(s=>s.id).join(","),rc(),vn(),!0}function WR(){const n=Ge.guide;if(!vs||!n)return!1;const e=kn(n),i=vs.items.some(c=>c.kind!=="cut")?new E(e.step.x*2,e.step.y*2,0):new E(0,e.step.y*2,e.step.z*2),r=new Map,a=[],s=[...vs.items].sort((c,u)=>{const d=f=>f.kind==="box"?0:f.kind==="stair"?1:2;return d(c)-d(u)});for(const c of s){if(c.kind==="stair"){const h=c.state,m=h.profile==="stepped-roof",v=m?$a++:Xa++,g={id:`${m?"roof":"stair"}-${String(v).padStart(2,"0")}`,name:`${m?"Roof":"Stair"} ${String(v).padStart(2,"0")}`,boxIds:[],stepCount:h.stepCount,profile:h.profile,orientationQuarterTurns:Mn(h.orientationQuarterTurns??0),width:h.width,runRise:h.runRise,landingLength:h.landingLength,baseHeight:h.baseHeight,min:{x:h.min.x+i.x,y:h.min.y+i.y,z:h.min.z+i.z}};qe.set(g.id,g),is(g),r.set(c.sourceId,g.boxIds[0]),a.push(...g.boxIds);continue}if(c.kind==="arcade"){const h=Lr("arch"),m=new E(...c.position).add(i);Fs(h,c.size,m.toArray(),{...c.parameters},c.facadeSource?{...c.facadeSource}:void 0,c.facadeParentId?r.get(c.facadeParentId):void 0),r.set(c.sourceId,h),a.push(h);continue}if(c.kind==="cut"){const h=Lr(c.cutPattern),m=new E(...c.position).add(i);Ya(h,c.size[1],c.size[2],m,c.cutPattern,c.mullionSize,c.facadeSource?{...c.facadeSource}:void 0,c.facadeParentId?r.get(c.facadeParentId):void 0),r.set(c.sourceId,h),a.push(h);continue}const u=c.solidPattern==="facade"?`Facade ${String(Gf++).padStart(2,"0")}`:`Box ${String(qr++).padStart(2,"0")}`,d=new E(...c.position).add(i);to(u,c.size,d.toArray(),{skipSnap:!0,solidPattern:c.solidPattern,facadeSource:c.facadeSource?{...c.facadeSource}:void 0});const f=se.get(u);f&&(f.mesh.rotation.z=c.orientationQuarterTurns*Math.PI/2),r.set(c.sourceId,u),a.push(u)}Ye.clear(),a.forEach(c=>Ye.add(c)),_e=r.get(vs.primarySourceId)??a.at(-1)??null;const o=_e?se.get(_e):void 0;sn=o?.moduleId?qe.get(o.moduleId)?.boxIds[0]??_e:_e,Re==="kirigami"&&Xn(_e);const l=Dv();return l&&Nv(l,new E,null,[]),Dt(),vn(),Ot(),Re==="kirigami"&&tn(0),!0}function XR(){Ti.length!==0&&(Ti=[],me.dataset.copiedSource="",rc(),vn())}function Lr(n){if(n==="arch"){const t=`Arch ${String(Nl).padStart(2,"0")}`;return Nl+=1,t}if(n==="window-four-pane"){const t=`Window ${String(Ul).padStart(2,"0")}`;return Ul+=1,t}const e=`Door ${String(Dl).padStart(2,"0")}`;return Dl+=1,e}function Wf(n){const e=Ge.guide;if(!e)return;const t=kn(e),i=Lr(n),r=_e?se.get(_e):void 0,a=r?.moduleId?qe.get(r.moduleId):void 0,s=a?Gt(a):r?.kind==="solid"?zf({position:r.mesh.position,size:r.size},r.mesh.quaternion):null,o=n==="door"?4:8,l=Math.max(t.step.y*o,ze),c=n==="door"?11:n==="arch"?12:8,u=Math.max(t.step.z*c,ze),d=n==="door"?(s?.min.z??e.baseZ)+u/2:s?(s.min.z+s.max.z)/2:e.baseZ+e.height/2,f=s?new E(s.max.x,(s.min.y+s.max.y)/2,d):new E(e.baseX,(e.minY+e.maxY)/2,d),h=n==="window-four-pane"?Math.min(YC,Bf(l,u,ze)):void 0;Ya(i,l,u,f,n,h),Gn(i)}function $R(n){return{archCount:3,pierThickness:n,supports:"none",topSupportHeight:n,bottomSupportHeight:n}}function YR(){const n=_e?se.get(_e):void 0,e=V("arch-mode").value,t=Ge.guide;if(!n||!t||!Ln())return;const i=n.kind==="cut"&&n.cutPattern==="arch",r=n.solidPattern==="arcade"&&n.arcade;if(!i&&!r||e==="arch"&&i||e==="arcade"&&r)return;const a=n.id;if(e==="arcade"&&i){const s=kn(t),o=Math.max(ze,s.step.y),l=$R(o),c=[Math.max(ze,s.step.x*4),n.size.y,n.size.z],u=[n.mesh.position.x-c[0]/2,n.mesh.position.y,n.mesh.position.z];Os(a),Fs(a,c,u,l)}else if(e==="arch"&&r){const s=bf(n.size.y,n.size.z,n.arcade,ze)[0];if(!s)return;const o=new E(n.mesh.position.x+n.size.x/2,n.mesh.position.y,n.mesh.position.z+s.centerZ);Os(a),Ya(a,s.width,s.height,o,"arch")}Gn(a),Dt(),Re==="kirigami"&&tn(0),Ot()}function qR(){const n=_e?se.get(_e):void 0;if(!n?.arcade||n.solidPattern!=="arcade"||!Ln())return;n.arcade.archCount=Hr(Number(V("arcade-arch-count").value));const e=vl(n.arcade.archCount,n.arcade.pierThickness,ze);if(n.size.y<e){const t=n.size.clone();t.y=e,nc(n,n.size.clone(),n.mesh.position.clone(),t,n.mesh.position.clone(),n.mesh.quaternion.clone(),"y")}n.arcade.pierThickness=Math.min(n.arcade.pierThickness,$s(n.size.y,n.arcade.archCount,ze)),pr(n),Dt(),Re==="kirigami"&&tn(0),vn(),Ot()}function Av(n){const e=_e?se.get(_e):void 0;if(!e?.arcade||e.solidPattern!=="arcade"||!Ln())return;const t=Number(n.currentTarget.value);Number.isFinite(t)&&(e.arcade.pierThickness=gt.clamp(t,ze,Math.max(ze,$s(e.size.y,e.arcade.archCount,ze))),pr(e),Dt(),n.type==="change"&&Re==="kirigami"&&tn(0),vn(),Ot())}function ZR(){const n=_e?se.get(_e):void 0;!n?.arcade||n.solidPattern!=="arcade"||!Ln()||(n.arcade.supports=V("arcade-supports").value,n.arcade.topSupportHeight=Math.max(n.arcade.topSupportHeight,n.arcade.pierThickness),n.arcade.bottomSupportHeight=Math.max(n.arcade.bottomSupportHeight,n.arcade.pierThickness),pr(n),Dt(),Re==="kirigami"&&tn(0),vn(),Ot())}function KR(){const n=Ge.guide;if(!n)return;const e=kn(n),t=Xa;Xa+=1;const i={id:`stair-${String(t).padStart(2,"0")}`,name:`Stair ${String(t).padStart(2,"0")}`,boxIds:[],stepCount:5,orientationQuarterTurns:0,width:e.step.x*12,runRise:e.step.z*15,landingLength:0,baseHeight:0,min:{x:e.origin.x+e.step.x*14,y:e.origin.y+e.step.y*6,z:e.origin.z}};qe.set(i.id,i),is(i),Gn(i.boxIds[0]),Dt()}function jR(){const n=Ge.guide;if(!n)return;const e=kn(n),t=$a;$a+=1;const i=Math.min(e.step.y*8,e.step.z*12),r={id:`roof-${String(t).padStart(2,"0")}`,name:`Roof ${String(t).padStart(2,"0")}`,boxIds:[],profile:"stepped-roof",stepCount:8,orientationQuarterTurns:0,width:e.step.x*10,runRise:i,landingLength:0,baseHeight:0,min:{x:e.origin.x+e.step.x*14,y:e.origin.y+e.step.y*12-i,z:e.origin.z}};qe.set(r.id,r),is(r),Gn(r.boxIds[0]),Dt()}function Bs(n){return{min:{x:n.min.x,y:n.min.y,z:n.min.z},max:{x:n.max.x,y:n.max.y,z:n.max.z}}}function Xf(n){return(n.profile==="stepped-roof"?kd(n):Od(n)).map(({size:t,position:i})=>({min:{x:i.x-t.x/2,y:i.y-t.y/2,z:i.z-t.z/2},max:{x:i.x+t.x/2,y:i.y+t.y/2,z:i.z+t.z/2}}))}function Tv(n){const e=[];for(const t of qe.values())n.has(`stair:${t.id}`)||e.push(...Xf(t));for(const t of se.values())t.moduleId||n.has(`box:${t.id}`)||(t.mesh.updateWorldMatrix(!0,!1),e.push(Bs(new Nt().setFromObject(t.mesh))));return e}function $f(n){if(n.length===0)return null;const e={min:{...n[0].min},max:{...n[0].max}};for(const t of n.slice(1))for(const i of cn)e.min[i]=Math.min(e.min[i],t.min[i]),e.max[i]=Math.max(e.max[i],t.max[i]);return e}function Jd(n){const e=Ge.frame;return e?{min:{x:Math.min(e.baseX,n.min.x),y:n.min.y,z:Math.min(e.baseZ,n.min.z)},max:{...n.max}}:n}function JR(n,e){return{min:{x:n.min.x+e.x,y:n.min.y+e.y,z:n.min.z+e.z},max:{x:n.max.x+e.x,y:n.max.y+e.y,z:n.max.z+e.z}}}function Cv(n,e){return $f(n.startSnapMembers.map(t=>{const i=JR(t.bounds,e);return t.completeToSheet?Jd(i):i}))}function QR(n,e,t){const i={min:{x:1,y:1,z:1},max:{x:1,y:1,z:1}};for(const r of cn){const a=e.clone();a[r]+=1;const s=Cv(n,a);s&&(i.min[r]=s.min[r]-t.min[r],i.max[r]=s.max[r]-t.max[r])}return i}function Rv(n){const e=[];for(const t of qe.values()){if(n.has(`stair:${t.id}`))continue;const i=$f(Xf(t).map(Jd));i&&e.push(i)}for(const t of se.values()){if(t.moduleId||n.has(`box:${t.id}`))continue;t.mesh.updateWorldMatrix(!0,!1);const i=Bs(new Nt().setFromObject(t.mesh));e.push(t.kind==="solid"?Jd(i):i)}return e}function Pv(){const n=Ge.paperBounds();return n?{min:{...n.min},max:{...n.max}}:null}function Yf(n){const e=Pv();return[...e?[e]:[],...Rv(n)]}function eP(n){const e=Pv();if(!e)return{};const t={},i=Rv(n);for(const r of cn){const a=[];for(const s of i){const o=(s.min[r]+s.max[r])/2;a.push({firstCoordinate:e.min[r],secondCoordinate:o,firstBounds:e,secondBounds:s}),a.push({firstCoordinate:o,secondCoordinate:e.max[r],firstBounds:s,secondBounds:e})}t[r]=a}return t}function Aa(n){return{x:n.step.x*Ms,y:n.step.y*Ms,z:n.step.z*Ms}}function Iv(n,e,t){if(!pt||!e||t.length===0)return;n.mesh.updateWorldMatrix(!0,!1);const i=new Nt().setFromObject(n.mesh),r=eC(Bs(i),Yf(new Set([`box:${n.id}`])),t,Aa(e));n.mesh.position.add(new E(r.delta.x,r.delta.y,r.delta.z)),me.dataset.neighborSnappedAxes=r.snappedAxes.join("")}function Lv(n,e,t){if(!pt||!e||t.length===0)return;const i=$f(Xf(n));if(!i)return;const r=Of([i],Yf(new Set([`stair:${n.id}`])),t,Aa(e));n.min.x+=r.delta.x,n.min.y+=r.delta.y,n.min.z+=r.delta.z;const a=Ge.paperBounds();a&&ro(n,a),me.dataset.neighborSnappedAxes=r.snappedAxes.join("")}function tP(n,e){if(!pt||!n||!_e)return;const t=se.get(_e);if(!t)return;const i=Ks(t.mesh.position,n,e);t.mesh.position.set(i.x,i.y,i.z),Iv(t,n,e)}function nP(){if(!_e)return;const n=se.get(_e);n&&ks(n)}function ks(n){const e=Ge.paperBounds();if(!e)return;n.mesh.updateWorldMatrix(!0,!1);const t=new Nt().setFromObject(n.mesh),i=Sl(n.mesh.position,t,e);n.mesh.position.set(i.position.x,i.position.y,i.position.z),me.dataset.constrainedAxes=i.constrainedAxes.join("")}function Dv(){if(!_e)return null;const n=se.get(_e);if(!n)return null;const e=new Map,t=new Map,i=new Nt,r=[],a=new Set,s=new Set;for(const o of Ye){const l=se.get(o);if(!l)continue;if(l.moduleId){if(s.has(l.moduleId))continue;const u=qe.get(l.moduleId);if(!u)continue;s.add(u.id),a.add(`stair:${u.id}`),t.set(u.id,new E(u.min.x,u.min.y,u.min.z));for(const d of u.boxIds){const f=se.get(d);if(!f)continue;f.mesh.updateWorldMatrix(!0,!1);const h=new Nt().setFromObject(f.mesh);i.union(h),r.push({bounds:Bs(h),completeToSheet:!0})}continue}e.set(o,l.mesh.position.clone()),a.add(`box:${l.id}`),l.mesh.updateWorldMatrix(!0,!1);const c=new Nt().setFromObject(l.mesh);i.union(c),r.push({bounds:Bs(c),completeToSheet:l.kind==="solid"})}return i.isEmpty()?null:{startPrimary:n.mesh.position.clone(),startBoxPositions:e,startStairMins:t,startBounds:i,startSnapMembers:r,excludedPeerKeys:a}}function Nv(n,e,t,i){Ll.clear();const r=Ge.paperBounds();if(!r)return;const a=e.clone();if(pt&&t){const c=n.startPrimary.clone().add(a),u=Ks(c,t,i);i.forEach(d=>{a[d]=u[d]-n.startPrimary[d]})}let s=n.startBounds.clone().translate(a),o=Sl(a,s,r),l=new E(o.position.x,o.position.y,o.position.z);if(pt&&t){s=n.startBounds.clone().translate(l);const c=Cv(n,l);if(!c)return;const u=QR(n,l,c),d=Yf(n.excludedPeerKeys),f=Of([c],d,i,Aa(t),[u]),h=tC(c,d,i,Aa(t),u),m=nC(c,d,i,Aa(t),u),v=iC(c,eP(n.excludedPeerKeys),i,Aa(t),u),g={x:0,y:0,z:0},p=[];for(const b of i){const _=[{snap:h,priority:0},{snap:m,priority:1},{snap:v,priority:1},{snap:f,priority:2}].filter(({snap:R})=>R.snappedAxes.includes(b));_.sort((R,S)=>R.priority-S.priority||Math.abs(R.snap.delta[b])-Math.abs(S.snap.delta[b]));const A=_[0]?.snap;if(!A)continue;g[b]=A.delta[b];const w=A.alignments.find(R=>R.axis===b);w&&p.push(w)}l.add(new E(g.x,g.y,g.z)),s=n.startBounds.clone().translate(l),o=Sl(l,s,r),l=new E(o.position.x,o.position.y,o.position.z);const x=i.filter(b=>Math.abs(g[b])>1e-9||f.snappedAxes.includes(b)||h.snappedAxes.includes(b)||m.snappedAxes.includes(b)||v.snappedAxes.includes(b));me.dataset.neighborSnappedAxes=x.join(""),Re==="mesh"&&p.length>0&&Ll.show(p,g)}for(const[c,u]of n.startBoxPositions)se.get(c)?.mesh.position.copy(u).add(l);for(const[c,u]of n.startStairMins){const d=qe.get(c);d&&(d.min={x:u.x+l.x,y:u.y+l.y,z:u.z+l.z},ea(d))}me.dataset.constrainedAxes=o.constrainedAxes.join("")}function iP(n,e){if(!Ln()||!_e||hr)return;dn();const t=aP();if(!t)return;const i=li(),r=i?zv(e,1):Yv(t,e,1,ao());if(!r)return;const a=n.currentTarget,s=Dv();s&&(Qf(),a.setPointerCapture(n.pointerId),hr={axis:e,pointerId:n.pointerId,target:a,startClient:new ne(n.clientX,n.clientY),screenDirection:r.screenDirection,pixelsPerWorldUnit:r.pixelsPerWorldUnit,selection:s,snapGrid:pt?Ge.currentSnapGrid():null,templateMode:i},un.enabled=!1,me.dataset.gizmoAxis=e,me.dataset.gizmoDragging="true",n.preventDefault(),n.stopPropagation())}function rP(n){const e=hr;if(!e||n.pointerId!==e.pointerId)return;const i=new ne(n.clientX,n.clientY).sub(e.startClient).dot(e.screenDirection)/e.pixelsPerWorldUnit,r=new E;r[e.axis]=i,Nv(e.selection,r,e.snapGrid,[e.axis]),Dt(),e.templateMode&&ux(),Ot(),vn(),n.preventDefault()}function Uv(n){const e=hr;!e||n.pointerId!==e.pointerId||(e.target.hasPointerCapture(n.pointerId)&&e.target.releasePointerCapture(n.pointerId),hr=null,sc(),Ll.clear(),me.dataset.gizmoAxis="",me.dataset.gizmoDragging="false",un.enabled=!Zr,(Re==="kirigami"||e.templateMode)&&Nn&&tn(0),n.preventDefault())}function aP(){const n=_e?se.get(_e):void 0;if(!n)return null;const e=n.moduleId?qe.get(n.moduleId):void 0,t=e?Gt(e):null,i=t?new E((t.min.x+t.max.x)/2,(t.min.y+t.max.y)/2,(t.min.z+t.max.z)/2):n.mesh.position.clone();return ef(i)}function qf(){const n=new Map;return Ye.forEach(e=>{const t=se.get(e),i=t?.moduleId?qe.get(t.moduleId):void 0;t&&n.set(i?.id??e,i?.name??e)}),[...n.values()]}function sP(){const n=new Nt;return Ye.forEach(e=>{const t=se.get(e);if(!t)return;const{min:i,max:r}=ah(t);n.expandByPoint(new E(i.x,i.y,i.z)),n.expandByPoint(new E(r.x,r.y,r.z))}),n.isEmpty()?null:n}function oP(){const n=tc.hidden?null:hr?.axis??mr.hoveredAxis();mr.setActiveAxis(n);const e=n?sP():null,t=n&&e?li()?cP(e,n):lP(e,n):null;if(!n||!t){Vm.hide();return}const i=wv.getBoundingClientRect(),[r,a]=t.map(s=>({x:s.x-i.left,y:s.y-i.top}));Vm.show(n,r,a)}function lP(n,e){const t=Lt.domElement.getBoundingClientRect(),i=[n.min,n.max].map(o=>{const l=n.getCenter(new E);return l[e]=o[e],ef(l).project(Rt)});if(i.some(o=>Math.abs(o.z)>=1))return null;const r=i.map(o=>new ne(t.left+(o.x+1)/2*t.width,t.top+(1-o.y)/2*t.height));if(r[0].distanceTo(r[1])>=1)return r;const a=ef(n.getCenter(new E)),s=Yv(a,e,1,ao())?.screenDirection;return s?[r[0],r[0].clone().add(s)]:null}function cP(n,e){const t=as(),i=rs()?.getScreenCTM();if(!t||!i)return null;const r=[...Ye].every(f=>se.get(f)?.kind==="cut"),{min:a,max:s}=n,o=fr({x:r?a.x:t.baseX,y:a.y,z:s.z},t),l=fr({x:s.x,y:s.y,z:r?a.z:t.baseZ},t),c=(o.across+l.across)/2,u=(o.down+l.down)/2;return(e==="y"?[{across:o.across,down:u},{across:l.across,down:u}]:[{across:c,down:o.down},{across:c,down:l.down}]).map(f=>{const h=Pl(f,t);return new DOMPoint(h.x,h.y).matrixTransform(i)})}function zv(n,e){const t=rs()?.ownerSVGElement,i=t?.getBoundingClientRect(),r=t?.viewBox.baseVal,a=Vn?.inputScale;if(!i||!r||!a||i.width<=0||i.height<=0)return null;const s=cR(i.width,i.height,r.width,r.height);if(s<=0)return null;const o=cv[n];return{axis:n,sign:e,screenDirection:new ne(o.x,o.y),pixelsPerWorldUnit:Math.max(.001,a/s)}}function uP(){const n=V("uniform-scale-slider-panel");if(!n.hidden){dn();return}if(!Ln())return;const e=Ge.paperBounds();if(!e||(Ir=pP(e),!Ir.members.length))return;const t=V("uniform-scale-slider"),i=pt?2.5:1;t.step=String(i),t.value="100",t.min=String(xP(Ir,i)),t.max=String(_P(Ir,i)),V("uniform-scale-output").value="100%",n.hidden=!1;const r=V("uniform-scale-toggle");r.setAttribute("aria-pressed","true"),r.setAttribute("aria-label","Close uniform module scale"),me.dataset.uniformScaleOpen="true",me.dataset.uniformScalePercent="100"}function dn(){Kr=null,Ir=null;const n=V("uniform-scale-slider-panel");n.hidden=!0;const e=V("uniform-scale-toggle");e.setAttribute("aria-pressed","false"),e.setAttribute("aria-label","Open uniform module scale"),me.dataset.uniformScaleOpen="false"}function dP(n){Kr!==null||!Ir||(Qf(),Kr=n.pointerId,V("uniform-scale-slider-panel").setPointerCapture(n.pointerId),Ov(n.clientY),me.dataset.uniformScaleDragging="true",n.preventDefault(),n.stopPropagation())}function fP(n){Kr===n.pointerId&&(Ov(n.clientY),n.preventDefault())}function Fv(n){if(Kr!==n.pointerId)return;const e=V("uniform-scale-slider-panel");e.hasPointerCapture(n.pointerId)&&e.releasePointerCapture(n.pointerId),Kr=null,sc(),me.dataset.uniformScaleDragging="false",Re==="kirigami"&&Nn&&tn(0),n.preventDefault()}function Ov(n){const e=V("uniform-scale-slider"),t=e.getBoundingClientRect();e.value=String(mR(n,t.top,t.height,Number(e.min),Number(e.max),Number(e.step))),e.dispatchEvent(new Event("input",{bubbles:!0}))}function hP(n){const e=Ir,t=n.currentTarget,i=Number(t.value),r=Ge.paperBounds();if(!e||!r||!Number.isFinite(i))return;const a=Math.min(i/100,kv(e,r));for(const o of e.members)if(o.kind==="box"){const l=se.get(o.id);if(!l)continue;l.size.copy(o.size).multiplyScalar(a),l.mesh.scale.copy(l.size),l.mesh.position.copy(Mu(o.position,e.pivot,a)),o.arcade&&l.arcade&&(l.arcade={...o.arcade,pierThickness:o.arcade.pierThickness*a,topSupportHeight:o.arcade.topSupportHeight*a,bottomSupportHeight:o.arcade.bottomSupportHeight*a},pr(l))}else if(o.kind==="cut"){const l=se.get(o.id);if(!l)continue;l.size.set(0,o.size.y*a,o.size.z*a),l.mesh.scale.set(1,l.size.y,l.size.z),l.mesh.position.copy(Mu(o.position,e.pivot,a)),o.mullionSize!==void 0&&(l.mullionSize=o.mullionSize*a),ec(l)}else{const l=qe.get(o.moduleId);if(!l)continue;const c=Gt(o.state),u=Qd(c),d=Mu(u,e.pivot,a),f={min:{...o.state.min},width:o.state.width*a,runRise:o.state.runRise*a,landingLength:(o.state.landingLength??0)*a,baseHeight:(o.state.baseHeight??0)*a,stepCount:o.state.stepCount,profile:o.state.profile,orientationQuarterTurns:o.state.orientationQuarterTurns},h=Qd(Gt(f));for(const m of cn)f.min[m]+=d[m]-h[m];Object.assign(l,f,{min:{...f.min}}),ea(l)}const s=Number((a*100).toFixed(2));t.value=String(s),V("uniform-scale-output").value=`${Cn(s)}%`,me.dataset.uniformScalePercent=String(s),Dt(),vn(),Ot()}function pP(n){const e=[],t=[],i=new Set;Ye.forEach(o=>{const l=se.get(o);if(l)if(l.moduleId){if(i.has(l.moduleId))return;const c=qe.get(l.moduleId);if(!c)return;i.add(c.id);const u=Bv(c);e.push({kind:"stair",moduleId:c.id,state:u}),t.push(Gt(u))}else if(l.kind==="cut"){const c=mP(l,n);e.push({kind:"cut",id:o,size:l.size.clone(),position:l.mesh.position.clone(),cutPattern:l.cutPattern??"door",mullionSize:l.mullionSize,containerBounds:c?.bounds,containerScalesWithSelection:!!(c?.ids.length&&c.ids.every(u=>Ye.has(u)))}),t.push(gr(l))}else e.push({kind:"box",id:o,size:l.size.clone(),position:l.mesh.position.clone(),quaternion:l.mesh.quaternion.clone(),arcade:l.arcade?{...l.arcade}:void 0}),t.push(gr(l))});const r=gP(t),a=vP(r,n),s=new E().copy(hR(r,a));return{members:e,bounds:{min:new E(r.min.x,r.min.y,r.min.z),max:new E(r.max.x,r.max.y,r.max.z)},anchor:a,pivot:s}}function Bv(n){return{min:{...n.min},width:n.width,runRise:n.runRise,landingLength:n.landingLength,baseHeight:n.baseHeight,stepCount:n.stepCount,profile:n.profile,orientationQuarterTurns:n.orientationQuarterTurns}}function gr(n){return n.kind==="cut"?{min:new E(n.mesh.position.x,n.mesh.position.y-n.size.y/2,n.mesh.position.z-n.size.z/2),max:new E(n.mesh.position.x,n.mesh.position.y+n.size.y/2,n.mesh.position.z+n.size.z/2)}:zf({position:n.mesh.position,size:n.size},n.mesh.quaternion)}function mP(n,e){const t=Math.max(1e-6,(e.max.x-e.min.x)*1e-6);if(Math.abs(n.mesh.position.x-e.min.x)<=t)return{bounds:{min:new E(n.mesh.position.x,e.min.y,e.min.z),max:new E(n.mesh.position.x,e.max.y,e.max.z)},ids:[]};const r=Array.from(se.values()).filter(a=>a.kind==="solid").map(a=>({record:a,bounds:gr(a)})).filter(({bounds:a})=>Math.abs(a.max.x-n.mesh.position.x)<=t&&n.mesh.position.y>=a.min.y-t&&n.mesh.position.y<=a.max.y+t&&n.mesh.position.z>=a.min.z-t&&n.mesh.position.z<=a.max.z+t).sort((a,s)=>(a.bounds.max.y-a.bounds.min.y)*(a.bounds.max.z-a.bounds.min.z)-(s.bounds.max.y-s.bounds.min.y)*(s.bounds.max.z-s.bounds.min.z))[0];return r?{bounds:{min:new E(n.mesh.position.x,r.bounds.min.y,r.bounds.min.z),max:new E(n.mesh.position.x,r.bounds.max.y,r.bounds.max.z)},ids:[r.record.id]}:null}function gP(n){const e=new E(Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY,Number.POSITIVE_INFINITY),t=new E(Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY,Number.NEGATIVE_INFINITY);return n.forEach(i=>{e.min(i.min),t.max(i.max)}),{min:e,max:t}}function Qd(n){return new E((n.min.x+n.max.x)/2,(n.min.y+n.max.y)/2,(n.min.z+n.max.z)/2)}function Mu(n,e,t){return new E().copy(hv(n,e,t))}function vP(n,e){return{x:Math.abs(n.min.x-e.min.x)<=1e-6?-1:Math.abs(n.max.x-e.max.x)<=1e-6?1:0,y:Math.abs(n.min.y-e.min.y)<=1e-6?-1:Math.abs(n.max.y-e.max.y)<=1e-6?1:0,z:Math.abs(n.min.z-e.min.z)<=1e-6?-1:Math.abs(n.max.z-e.max.z)<=1e-6?1:0}}function xP(n,e){const t=Math.max(...n.members.flatMap(i=>i.kind==="box"?i.size.toArray().map(r=>ze/r):i.kind==="cut"?[ze/i.size.y,ze/i.size.z]:[ze/i.state.width,ze/i.state.runRise]));return Math.min(100,Math.max(25,Math.ceil(t*100/e)*e))}function _P(n,e){const t=Ge.paperBounds();if(!t)return 100;const i=kv(n,t);return Math.max(100,Math.floor(i*100/e)*e)}function kv(n,e){let t=Math.min(2,pR(n.bounds,n.pivot,e));for(const i of n.members)i.kind!=="cut"||!i.containerBounds||i.containerScalesWithSelection||(t=Math.min(t,gR({center:i.position,pivot:n.pivot,width:i.size.y,height:i.size.z,pattern:i.cutPattern,container:i.containerBounds,maximum:t})));return t}function nc(n,e,t,i,r,a,s,o=s){const l=Ge.paperBounds();if(!l)return;const c=j2({position:{x:t.x,y:t.y,z:t.z},size:{x:e.x,y:e.y,z:e.z}},{position:{x:r.x,y:r.y,z:r.z},size:{x:i.x,y:i.y,z:i.z}},{x:a.x,y:a.y,z:a.z,w:a.w},l);let u=c.state.size,d=c.state.position;const f=pt&&s?Ge.currentSnapGrid():null;if(c.constrained&&f&&s&&o){const h=f.step[o],m=i[s]-e[s];if(h>0&&m>0){const v=Math.max(h,Math.floor((c.state.size[s]+1e-8)/h)*h),g=Math.min(1,(v-e[s])/m);u={x:gt.lerp(e.x,i.x,g),y:gt.lerp(e.y,i.y,g),z:gt.lerp(e.z,i.z,g)},d={x:gt.lerp(t.x,r.x,g),y:gt.lerp(t.y,r.y,g),z:gt.lerp(t.z,r.z,g)}}}n.size.set(u.x,u.y,u.z),n.mesh.scale.copy(n.size),n.mesh.position.set(d.x,d.y,d.z),ec(n),pr(n),me.dataset.resizeConstrained=String(c.constrained)}function yP(n,e,t,i,r,a,s){const o=Ge.currentSnapGrid();if(!pt||!o)return s;const l=new E(i==="x"?1:0,i==="y"?1:0,i==="z"?1:0).applyQuaternion(t),c=cn.reduce((m,v)=>Math.abs(l[v])>Math.abs(l[m])?v:m),u=r*Math.sign(l[c]||1),d=e[c]-u*a/2,f=d+u*s,h=q0(d,f,u,Tv(new Set([`box:${n.id}`])),c,o.step[c]*Ms,jl(n,i));return me.dataset.neighborResizeSnapped=String(h.snapped),me.dataset.neighborResizeAxis=h.snapped?c:"",h.dimension}function Hv(n){me.dataset.snapStepX=String(n.step.x),me.dataset.snapStepY=String(n.step.y),me.dataset.snapStepZ=String(n.step.z),me.dataset.snapOriginX=String(n.origin.x),me.dataset.snapOriginY=String(n.origin.y),me.dataset.snapOriginZ=String(n.origin.z)}function SP(){dn(),pt=!pt;const n=V("snap-toggle");n.setAttribute("aria-pressed",String(pt)),n.setAttribute("aria-label",`${pt?"Disable":"Enable"} ${ti*100}% position and scale snapping`),n.title=pt?`Snapping locked to ${ti*100}% of the fitted sheet`:`Enable ${ti*100}% snapping`,me.dataset.snapLocked=String(pt),pt&&(bP(),vn(),Ot()),Dt()}function bP(){const n=Ge.currentSnapGrid();if(n){for(const e of se.values())e.moduleId||Gv(e);for(const e of qe.values()){const t=Ks(e.min,n),i=Mn(e.orientationQuarterTurns)%2===1,r=i?n.step.y:n.step.x,a=i?n.step.x:n.step.y;e.min={...t},e.width=Math.max(r,Math.round(e.width/r)*r),e.runRise=Math.max(e.stepCount*ze,Math.round(e.runRise/n.step.z)*n.step.z),e.landingLength=Math.max(0,Math.round((e.landingLength??0)/a)*a),e.baseHeight=Math.max(0,Math.round((e.baseHeight??0)/n.step.z)*n.step.z);const s=Ge.paperBounds();s&&ro(e,s),Lv(e,n,cn),ea(e)}Hv(n)}}function Gv(n){const e=Ge.currentSnapGrid();if(!e)return;const t=n.kind==="cut"?["y","z"]:cn;for(const r of t){const a=Ff(n.size,e,[r]),s=n.size.clone();s.set(a.x,a.y,a.z),s[r]=Math.max(jl(n,r),s[r]),nc(n,n.size.clone(),n.mesh.position.clone(),s,n.mesh.position.clone(),n.mesh.quaternion.clone(),r)}const i=Ks(n.mesh.position,e);n.mesh.position.set(i.x,i.y,i.z),ks(n),Iv(n,e,cn),ks(n)}function ic(n,e){return Re==="mesh"?wP(n,e):MP(n,e)}function MP(n,e){const t=Lt.domElement.getBoundingClientRect(),i=EP(n,e,t);if(i)return i;mn.x=(n-t.left)/t.width*2-1,mn.y=-((e-t.top)/t.height)*2+1,In.setFromCamera(mn,Rt);const r=bn.sourceIdAtRaycaster(In);if(r&&se.get(r)?.kind==="cut")return null;const a=bn.hitTest(In),s=a?se.get(a.sourceId):void 0;if(!a||!s||s.kind!=="solid")return null;const o=Na(a.worldNormal),l=s.moduleId?qe.get(s.moduleId):void 0,c=l?ki.get(l.id):void 0,u=l?a.worldNormal.clone().applyQuaternion(c?.mesh.quaternion.clone().invert()??new ii):a.worldNormal.clone().applyQuaternion(s.mesh.quaternion.clone().invert()),d=l?Yr(u):ni(u),f=l?d.startsWith("side:")?"side":d:"boundary",h=a.worldNormal[o]>=0?1:-1;return{axis:o,completionAnchor:Vv(s,o,h),completionHighlightKey:a.highlightKey,highlightKey:d,key:`${s.moduleId??s.id}:${d}`,record:s,role:f,sign:h,worldPoint:a.worldPoint}}function Vv(n,e,t){if(!(e!=="x"||t<0||n.solidPattern==="arcade"))return Ge.frame?.baseX}function EP(n,e,t){const i=new ne(n-t.left,e-t.top);let r=null;for(const a of se.values())if(a.kind==="cut")for(const s of jf(a)){const o=bn.worldPoint(a.id,new E(...s.start)),l=bn.worldPoint(a.id,new E(...s.end));if(!o||!l)continue;const c=o.clone().project(Rt),u=l.clone().project(Rt),d=vr(c,t),f=vr(u,t),h=Wv(i,d,f);h>mv||r&&h>=r.distance||(r={distance:h,handle:Kf(a,s,o.clone().add(l).multiplyScalar(.5))})}return r?.handle??null}function wP(n,e){const t=Lt.domElement.getBoundingClientRect(),i=AP(n,e,t);if(i)return i;if(Zf(n,e,t))return null;mn.x=(n-t.left)/t.width*2-1,mn.y=-((e-t.top)/t.height)*2+1,In.setFromCamera(mn,Rt);const r=Nr.hitTest(In),a=r?se.get(r.sourceId):void 0;if(r&&a?.kind==="solid"){const u=Na(r.worldNormal),d=r.worldNormal[u]>=0?1:-1,f=Ge.frame,h=f&&u==="x"?f.baseX:void 0;if(h!==void 0&&d<0&&Math.abs(r.worldPoint[u]-h)<1e-4)return null;if(a.moduleId){const g=ki.get(a.moduleId),p=g?r.worldNormal.clone().applyQuaternion(g.mesh.quaternion.clone().invert()):r.worldNormal.clone(),x=Yr(p);return{axis:u,completionAnchor:h,completionHighlightKey:r.highlightKey,highlightKey:x,key:`${a.moduleId}:${x}`,record:a,role:x.startsWith("side:")?"side":x,sign:d,worldPoint:r.worldPoint}}const m=r.worldNormal.clone().applyQuaternion(a.mesh.quaternion.clone().invert()),v=ni(m);return{axis:u,completionAnchor:h,completionHighlightKey:r.highlightKey,highlightKey:v,key:`${a.id}:${v}`,record:a,role:"boundary",sign:d,worldPoint:r.worldPoint}}const s=Array.from(se.values()).filter(u=>u.kind==="solid"&&!u.moduleId),o=new Map(s.map(u=>[u.mesh.uuid,u])),l=new Map(Array.from(ki.entries()).map(([u,d])=>[d.mesh.uuid,u])),c=In.intersectObjects([...s.map(u=>u.mesh),...Array.from(ki.values(),u=>u.mesh)],!1);for(const u of c){if(!u.face)continue;const d=u.face.normal.clone(),f=d.clone().transformDirection(u.object.matrixWorld),h=Na(f),m=f[h]>=0?1:-1,v=o.get(u.object.uuid);if(v){if(v.solidPattern==="arcade"){const R=v.mesh.worldToLocal(u.point.clone())[Na(d)];if(Math.abs(R)<.49)return null}const A=ni(d);return{key:`${v.id}:${A}`,record:v,role:"boundary",highlightKey:A,axis:h,sign:m,worldPoint:u.point.clone()}}const g=l.get(u.object.uuid),p=g?qe.get(g):void 0,x=p?.boxIds[0]?se.get(p.boxIds[0]):void 0;if(!p||!x)continue;const b=Yr(d),_=b.startsWith("side:")?"side":b;return{key:`${p.id}:${b}`,record:x,role:_,highlightKey:b,axis:h,sign:m,worldPoint:u.point.clone()}}return null}function Zf(n,e,t){mn.x=(n-t.left)/t.width*2-1,mn.y=-((e-t.top)/t.height)*2+1,In.setFromCamera(mn,Rt);const i=Array.from(se.values()).filter(s=>s.kind==="cut"),r=new Map(i.map(s=>[s.mesh.uuid,s])),a=In.intersectObjects(i.map(s=>s.mesh),!1)[0];return a?r.get(a.object.uuid)??null:null}function AP(n,e,t){const i=new ne(n-t.left,e-t.top);let r=null;for(const a of se.values())if(a.kind==="cut"){a.mesh.updateWorldMatrix(!0,!0);for(const s of jf(a)){const o=new E(...s.start).applyMatrix4(a.mesh.matrixWorld),l=new E(...s.end).applyMatrix4(a.mesh.matrixWorld),c=o.clone().project(Rt),u=l.clone().project(Rt);if(c.z<-1&&u.z<-1||c.z>1&&u.z>1)continue;const d=vr(c,t),f=vr(u,t),h=Wv(i,d,f);h>mv||r&&h>=r.distance||(r={distance:h,handle:Kf(a,s,o.clone().add(l).multiplyScalar(.5))})}}return r?.handle??null}function Kf(n,e,t){return{key:`${n.id}:edge:${e.segment}`,record:n,role:"boundary",highlightKey:`edge:${e.segment}`,axis:e.axis,sign:e.sign,worldPoint:t,edgeSegment:e.segment,edgeSegments:e.edgeSegments}}function jf(n){if(n.cutPattern!=="arch")return[...OR];const t=.5-Vl(n.size.y,n.size.z)/Math.max(n.size.z,ze),i=n.edges.geometry.getAttribute("position").count/2;return[{segment:0,axis:"y",sign:-1,start:[0,-.5,-.5],end:[0,-.5,t]},{segment:1,axis:"y",sign:1,start:[0,.5,-.5],end:[0,.5,t]},{segment:2,axis:"z",sign:-1,start:[0,-.5,-.5],end:[0,.5,-.5]},{segment:3,axis:"z",sign:1,start:[0,-.12,.5],end:[0,.12,.5],edgeSegments:Array.from({length:Math.max(0,i-3)},(r,a)=>a+3)}]}function Wv(n,e,t){const i=t.clone().sub(e),r=i.lengthSq();if(r===0)return n.distanceTo(e);const a=gt.clamp(n.clone().sub(e).dot(i)/r,0,1);return n.distanceTo(e.clone().addScaledVector(i,a))}function vr(n,e){return new ne((n.x*.5+.5)*e.width,(-n.y*.5+.5)*e.height)}function oi(n){if(gn||Zr?.key===n?.key||(Jf(),Zr=n,me.dataset.hoveredFace=n?.key??"",me.dataset.hoveredFaceRole=n?.role??"",Lt.domElement.style.cursor=n?"grab":"",un.enabled=!n,Nr.setHoveredFace(n?.record.id??null,n?.completionHighlightKey),!n))return;if(Re==="kirigami"){bn.setHoveredFace(n.record.id,n.completionHighlightKey??n.highlightKey,n.edgeSegments??(n.edgeSegment===void 0?void 0:[n.edgeSegment]));return}if(n.completionHighlightKey)return;if(n.record.kind==="cut"&&n.edgeSegment!==void 0){si(n.record.edges.geometry,new Set(n.edgeSegments??[n.edgeSegment]),El),n.record.edges.visible=!0;return}const e=n.record.moduleId?ki.get(n.record.moduleId)?.faceHighlights.get(n.highlightKey):n.record.faceHighlights.get(n.highlightKey);e&&(e.visible=!0)}function Jf(){Nr.setHoveredFace(null),bn.setHoveredFace(null),se.forEach(n=>n.faceHighlights.forEach(e=>{e.visible=!1})),ki.forEach(n=>n.faceHighlights.forEach(e=>{e.visible=!1})),se.forEach(n=>{n.kind==="cut"&&si(n.edges.geometry,null)})}function rc(){Jf();for(const n of se.values()){const e=Ti.some(t=>t.kind!=="stair"&&t.id===n.id);si(n.edges.geometry,null,Ml,e?Gd:Xr),n.edges.visible=!n.moduleId}for(const[n,e]of ki){const t=Ti.some(i=>i.kind==="stair"&&i.id===n);si(e.edges.geometry,null,Ml,t?Gd:Xr)}me.dataset.highlightedEdgeCount="0"}function TP(n,e){dn(),Ye.has(e.record.id)||Jr(e.record.id);const t=RP(e.worldPoint,e.axis,e.sign,ao());t&&(Qf(),Xv(n,e,t,Lt.domElement),Lt.domElement.style.cursor="grabbing",un.enabled=!1)}function Xv(n,e,t,i){const r=e.completionAnchor===void 0?e.record.size[$v(e).axis]:new Nt().setFromObject(e.record.mesh).max[e.axis]-e.completionAnchor;gn={face:e,pointerId:n.pointerId,captureTarget:i,startClient:new ne(n.clientX,n.clientY),initialBoundaryDimension:r,initialSize:e.record.size.clone(),initialPosition:e.record.mesh.position.clone(),initialQuaternion:e.record.mesh.quaternion.clone(),projectedAxis:t,stair:e.record.moduleId?CP(e.record.moduleId):void 0,arcade:e.record.arcade?{initial:{...e.record.arcade}}:void 0},me.dataset.resizingFace=e.key,i.setPointerCapture(n.pointerId)}function $v(n){return fv(n.axis,n.sign,gt.radToDeg(n.record.mesh.rotation.z)/90)}function CP(n){const e=qe.get(n);if(e)return{moduleId:n,initial:{min:{...e.min},width:e.width,runRise:e.runRise,landingLength:e.landingLength,baseHeight:e.baseHeight,stepCount:e.stepCount,profile:e.profile,orientationQuarterTurns:e.orientationQuarterTurns}}}function RP(n,e,t,i=1){const r=Lt.domElement.getBoundingClientRect(),a=new E(e==="x"?1:0,e==="y"?1:0,e==="z"?1:0),s=50,o=s*i,l=vr(n.clone().project(Rt),r),c=v=>vr(n.clone().addScaledVector(v,o).project(Rt),r).sub(l),u=c(a),d=new E(1,0,0).applyQuaternion(Rt.quaternion),f=new E(0,1,0).applyQuaternion(Rt.quaternion),h=Math.max(c(d).length(),c(f).length())/s,m=K2(u.length()/s,h,.6,BR*i);return u.lengthSq()<1e-6||m<.001?null:{axis:e,sign:t,screenDirection:u.normalize(),pixelsPerWorldUnit:m}}function Yv(n,e,t,i=1){const r=Lt.domElement.getBoundingClientRect(),a=new E(e==="x"?1:0,e==="y"?1:0,e==="z"?1:0),s=50,o=s*i,l=vr(n.clone().project(Rt),r),u=vr(n.clone().addScaledVector(a,o).project(Rt),r).sub(l),d=u.length()/s;return d<.001?null:{axis:e,sign:t,screenDirection:u.normalize(),pixelsPerWorldUnit:d}}function qv(n){const e=gn;if(!e||n.pointerId!==e.pointerId)return;const t=new ne(n.clientX,n.clientY).sub(e.startClient);if(t.lengthSq()<4)return;const i=e.projectedAxis;me.dataset.resizeAxis=i.axis;const r=t.dot(i.screenDirection)/i.pixelsPerWorldUnit;if(e.stair){PP(e.stair,e.face,r),Dt(),Ot(),vn();return}const a=e.initialBoundaryDimension,s=$v(e.face),o=jl(e.face.record,s.axis),l=Y0(a,i.sign,r,o),c=e.initialSize.clone();if(c[s.axis]=l.dimension,e.arcade&&i.axis==="y"){const f=$E(a,l.dimension,e.arcade.initial,pt,ze);c.y=f.width,e.face.record.arcade={...e.arcade.initial,archCount:f.archCount}}else if(pt){const f=Ge.currentSnapGrid();if(f){const h=l.dimension;c[s.axis]=Ff({x:h,y:h,z:h},f,[i.axis])[i.axis]}}if(e.arcade&&i.axis==="z"){const f=zp(a,c.z,i.sign,e.arcade.initial,ze);c.z=f.height,e.face.record.arcade=f.parameters}if(c[s.axis]=Math.max(o,c[s.axis]),!(e.arcade&&i.axis==="y")){const f=e.initialPosition.clone();e.face.completionAnchor!==void 0&&(f[i.axis]=e.face.completionAnchor+a/2),c[s.axis]=yP(e.face.record,f,e.initialQuaternion,s.axis,s.sign,a,c[s.axis])}const u=i.sign*(c[s.axis]-a),d=e.initialPosition.clone();e.face.completionAnchor!==void 0?d[i.axis]=e.face.completionAnchor+c[s.axis]/2:d[i.axis]+=u/2,nc(e.face.record,e.initialSize,e.initialPosition,c,d,e.initialQuaternion,s.axis,i.axis),e.arcade&&i.axis==="y"&&e.face.record.arcade&&(e.face.record.arcade.pierThickness=Math.min(e.face.record.arcade.pierThickness,$s(e.face.record.size.y,e.face.record.arcade.archCount,ze)),pr(e.face.record)),e.arcade&&i.axis==="z"&&e.face.record.arcade&&(e.face.record.arcade=zp(a,e.face.record.size.z,i.sign,e.arcade.initial,ze).parameters,pr(e.face.record)),dx(e.face.record),Dt(),Ot()}function PP(n,e,t){const i=qe.get(n.moduleId),r=Ge.paperBounds();if(!i||!r)return;const a=n.initial,s=a.profile==="stepped-roof",o=e.axis,l=e.sign,c=Gt(a),u=e.completionAnchor!==void 0?c.max[o]-e.completionAnchor:e.role==="side"?a.width:s?o==="z"?a.runRise:a.runRise*2:e.role==="treads"||e.role==="bottom"?a.runRise+(a.baseHeight??0):a.runRise+(a.landingLength??0),d=e.role==="side"?ze:s?a.stepCount*ze*(o==="z"?1:2):a.runRise;let h=Y0(u,l,t,d).dimension;const m=Ge.currentSnapGrid();if(pt&&m){const p=m.step[o];h=Math.max(p,Math.round(h/p)*p)}let v=e.completionAnchor!==void 0?vm(a,o,e.completionAnchor,h):!s&&(e.role==="treads"||e.role==="bottom")?gm(a,l,h):Bd(a,o,l,h);if(pt&&m){const p=Gt(v),x=e.completionAnchor??(l>0?c.min[o]:c.max[o]),b=l>0?p.max[o]:p.min[o],_=q0(x,b,l,Tv(new Set([`stair:${i.id}`])),o,m.step[o]*Ms,d);_.snapped&&(h=_.dimension,v=e.completionAnchor!==void 0?vm(a,o,e.completionAnchor,h):!s&&(e.role==="treads"||e.role==="bottom")?gm(a,l,h):Bd(a,o,l,h)),me.dataset.neighborResizeSnapped=String(_.snapped),me.dataset.neighborResizeAxis=_.snapped?o:""}const g=Zv(a,v,r);i.min={...g.min},i.width=g.width,i.runRise=g.runRise,i.landingLength=g.landingLength,i.baseHeight=g.baseHeight,ea(i)}function Zv(n,e,t){if($m(e,t))return e;let i=0,r=1;for(let a=0;a<48;a+=1){const s=(i+r)/2,o=Xm(n,e,s);$m(o,t)?i=s:r=s}return Xm(n,e,i)}function Xm(n,e,t){const i=(r,a)=>gt.lerp(r,a,t);return{min:{x:i(n.min.x,e.min.x),y:i(n.min.y,e.min.y),z:i(n.min.z,e.min.z)},width:i(n.width,e.width),runRise:i(n.runRise,e.runRise),landingLength:i(n.landingLength??0,e.landingLength??0),baseHeight:i(n.baseHeight??0,e.baseHeight??0),stepCount:n.stepCount,profile:n.profile,orientationQuarterTurns:n.orientationQuarterTurns}}function $m(n,e){const t=Gt(n),i=1e-8;return cn.every(r=>t.min[r]>=e.min[r]-i&&t.max[r]<=e.max[r]+i)}function ac(n){const e=gn;if(!e||n.pointerId!==e.pointerId)return;e.captureTarget.hasPointerCapture(n.pointerId)&&e.captureTarget.releasePointerCapture(n.pointerId),gn=null,sc(),me.dataset.resizingFace="",me.dataset.resizeAxis="",Lt.domElement.style.cursor="",un.enabled=!0,Jf(),Zr=null,n.type==="pointercancel"&&IP(e);const t=li();t?uc(null):oi(ic(n.clientX,n.clientY)),(Re==="kirigami"||t)&&Nn&&tn(0)}function IP(n){if(!Nn)return;const{record:e}=n.face,t=n.stair?qe.get(n.stair.moduleId):void 0;t&&n.stair?(Object.assign(t,n.stair.initial,{min:{...n.stair.initial.min}}),ea(t)):(e.size.copy(n.initialSize),e.mesh.scale.copy(n.initialSize),e.mesh.position.copy(n.initialPosition),n.arcade&&(e.arcade={...n.arcade.initial}),ec(e),pr(e)),dx(e),Dt(),Ot(),vn()}function Jr(n){dn(),Ye.clear();const e=se.get(n),t=e?.moduleId?qe.get(e.moduleId):void 0;t?t.boxIds.forEach(i=>Ye.add(i)):e?.solidPattern==="facade"?(Ye.add(n),se.forEach(i=>{i.facadeParentId===n&&Ye.add(i.id)})):Ye.add(n),_e=n,sn=t?.boxIds[0]??n,Yi()}function Kv(){dn(),oi(null),Ye.clear(),_e=null,sn=null,Xn(null),rc(),Yi()}function jv(n,e){return n.button!==0||n.shiftKey||!e||Ye.size===0?null:e==="empty"?Kv:!Ye.has(e.id)||qf().length<2?null:()=>Gn(e.id)}function LP(n){const e=Lt.domElement.getBoundingClientRect(),t=ic(n.clientX,n.clientY)?.record??(Re==="mesh"?Zf(n.clientX,n.clientY,e):null);if(t)return t;const i=Ge.paperBounds(),r=Ge.frame;if(!i||!r)return null;mn.x=(n.clientX-e.left)/e.width*2-1,mn.y=-(n.clientY-e.top)/e.height*2+1,In.setFromCamera(mn,Rt);const a=In.ray.clone();Re==="kirigami"&&a.origin.divideScalar(ao()).add(new E(r.baseX,r.centerY,r.baseZ));const{min:s,max:o}=i,l={min:s,max:{...o,x:s.x}},c={min:s,max:{...o,z:s.z}};return[l,c,...[...se.values()].map(gr)].some(d=>a.intersectsBox(new Nt(new E(d.min.x,d.min.y,d.min.z),new E(d.max.x,d.max.y,d.max.z)).expandByScalar(.01)))?null:"empty"}function DP(n){const e=rh(n.clientX,n.clientY),t=as(),i=Ge.paperBounds();if(!e||!t||!i)return!1;const r=fr({x:i.min.x,y:i.min.y,z:i.max.z},t),a=fr({x:i.max.x,y:i.max.y,z:i.min.z},t);return e.across<r.across||e.across>a.across||e.down<r.down||e.down>a.down}function Gn(n){Re==="kirigami"&&Xn(n),Jr(n)}function Xn(n){Kd=n&&se.has(n)?n:null,me.dataset.kirigamiSourceSelection=Kd??""}function Hs(n){dn();const e=se.get(n),i=(e?.moduleId?qe.get(e.moduleId):void 0)?.boxIds??(e?.solidPattern==="facade"?[n,...Array.from(se.values()).filter(s=>s.facadeParentId===n).map(s=>s.id)]:[n]),r=i.every(s=>Ye.has(s));i.forEach(s=>r?Ye.delete(s):Ye.add(s)),_e=Ye.has(n)?n:Array.from(Ye).at(-1)??null;const a=_e?se.get(_e):void 0;sn=a?.moduleId?qe.get(a.moduleId)?.boxIds[0]??_e:_e,Re==="kirigami"&&Xn(_e),Yi()}function Yi(){const n=Ln();n||dn(),vn(),mr.setVisible(Re==="mesh"?!!_e:n),V("uniform-scale-toggle").disabled=!n,V("snap-toggle").disabled=!n,V("duplicate-box").disabled=!n,Re==="kirigami"&&io(),_r(),Ot(),gx()}function vn(){lr.forEach(n=>{n.parent?.remove(n),Va(n)}),lr.clear(),se.forEach(n=>{n.moduleId||(n.edges.visible=!0),!(n.kind!=="cut"||!(n.mesh.material instanceof Wi))&&(n.mesh.material.color.setHex(16777215),n.mesh.material.opacity=0)}),bn.setSelectedSourceIds(Re==="kirigami"?Jv():[]),Sn.setSelectedSourceIds(Re==="kirigami"?Gs():[]),Sn.setTemplateSelectedSourceIds(Gs()),Re==="mesh"&&Ye.forEach(n=>{const e=se.get(n);if(!e)return;if(e.moduleId){const i=ki.get(e.moduleId);i&&si(i.edges.geometry,null);return}si(e.edges.geometry,null);const t=new Wt(e.kind==="cut"?Tl(e.cutPattern,e.size.y,e.size.z,e.mullionSize):e.solidPattern==="arcade"?e.edges.geometry.clone():sv(),new Ai({color:js,dashSize:.04,gapSize:.025,depthTest:!1,linewidth:1,transparent:!0,opacity:.9}));t.computeLineDistances(),t.renderOrder=5,$r(t),e.edges.visible=!1,e.mesh.add(t),lr.set(n,t)})}function NP(n){const e=px()&&!li(),t=IC(n,e),i=PC(Rt.position.distanceTo(un.target),un.minDistance);me.dataset.selectionLineStyle=e?"transform":"pulse",me.dataset.selectionLineWidth=i.toFixed(2),Nr.setSelectionColor(t),Nr.setSelectionWidth(i),Nr.setTransformPreviewActive(e&&Re==="mesh"),bn.setSelectionColor(t),bn.setSelectionWidth(i),lr.forEach((a,s)=>{wl(a,t),Al(a,i);const o=se.get(s),l=o?.kind==="cut"&&Zr?.record.id===s;a.visible=!l,o&&(o.edges.visible=l)});const r=new Set;Ye.forEach(a=>{const s=se.get(a)?.moduleId;s&&r.add(s)}),ki.forEach((a,s)=>{const o=r.has(s)&&Re==="mesh";wl(a.selectionEdges,t),Al(a.selectionEdges,i),a.edges.visible=!o,a.selectionEdges.visible=o})}function sc(){for(const n of[...Us.children])Us.remove(n),n instanceof Wt&&n.material instanceof Ai&&Va(n)}function Qf(){if(sc(),Re!=="mesh"||li())return;const n=new Set;Ye.forEach(e=>{const t=se.get(e);if(!t||t.moduleId||n.has(t.id)||t.kind==="solid"&&t.solidPattern!=="arcade")return;n.add(t.id);const i=new Wt(t.edges.geometry.clone(),new Ai({color:Xr,dashSize:.04,gapSize:.025,depthTest:!1,transparent:!0,opacity:.9}));i.computeLineDistances(),i.name=`mesh-transform-baseline:${t.id}`,i.position.copy(t.mesh.position),i.quaternion.copy(t.mesh.quaternion),i.scale.copy(t.mesh.scale),i.renderOrder=5,$r(i,1),Us.add(i)})}function Ot(){const n=_e?se.get(_e):void 0,e=Ln(),t=n?.moduleId?qe.get(n.moduleId):void 0;n3(),mr.setLabel(kC(qf())),document.querySelectorAll(".inspector input").forEach(p=>{p.id!=="fold-angle"&&(p.disabled=!n||!e)});const r=V("stair-controls");r.hidden=!t;const a=t?.profile==="stepped-roof";V("stepped-module-heading").textContent=a?"roof":"staircase";const s=n?.cutPattern==="window-four-pane",o=V("window-controls");o.hidden=!s,V("stair-step-count").disabled=!t||!e,V("window-type").disabled=!0;const l=V("window-panel-spacing");l.disabled=!s||!e;const c=n?.kind==="cut"&&n.cutPattern==="arch",u=n?.solidPattern==="arcade"&&!!n.arcade,d=V("arch-controls");d.hidden=!c&&!u;const f=V("arch-mode");f.disabled=!c&&!u||!e,f.value=u?"arcade":"arch";const h=V("arcade-controls");h.hidden=!u;const m=V("arcade-arch-count"),v=V("arcade-pier-thickness"),g=V("arcade-supports");if(m.disabled=!u||!e,v.disabled=!u||!e,g.disabled=!u||!e,n?.arcade&&(m.value=String(n.arcade.archCount),v.max=String(Math.max(ze,$s(n.size.y,n.arcade.archCount,ze))),v.value=Cn(n.arcade.pierThickness),g.value=n.arcade.supports),V("delete-selection").disabled=!n||!e,me.dataset.activeModuleKind=t?a?"roof":"stair":u?"arcade":n?.cutPattern??n?.kind??"",me.dataset.activeWindowType=s?"four-panel":"",me.dataset.activeStepCount=t?String(t.stepCount):"",me.dataset.activeStairUnit="",me.dataset.activeStairRunRise="",me.dataset.activeStairLanding="",me.dataset.activeRoofVariant="",me.dataset.activeRoofAngle="",V("object-name").value=t?.name??n?.id??"No selection",!n){jo(0,!1);return}if(n.kind==="cut"){const p=document.querySelector('[data-group="size"] [data-axis="x"]');if(p&&(p.disabled=!0),ba("size",n.size),ba("position",n.mesh.position),s){const x=Bf(n.size.y,n.size.z,ze),b=Math.min(n.mullionSize??ze,x);l.min=String(ze),l.max=String(x),l.value=String(b),V("window-panel-spacing-min").textContent=Cn(ze),V("window-panel-spacing-max").textContent=Cn(x),V("window-panel-spacing-output").value=Cn(b)}jo(0,!1);return}if(t){const p=Gt(t);ba("size",new E(p.max.x-p.min.x,p.max.y-p.min.y,p.max.z-p.min.z)),ba("position",new E((p.min.x+p.max.x)/2,(p.min.y+p.max.y)/2,(p.min.z+p.max.z)/2)),jo(t.orientationQuarterTurns,e);const x=V("stair-step-count");x.value=String(t.stepCount),V("stair-unit-readout").textContent=t.profile==="stepped-roof"?`${Cn(t.runRise/t.stepCount)} mm run · ${Cn(t.runRise/t.stepCount)} mm rise on each side · ${Cn(t.baseHeight??0)} mm base`:`${Cn(t.runRise/t.stepCount)} mm tread · ${Cn(t.runRise/t.stepCount)} mm riser · ${Cn(t.baseHeight??0)} mm base · ${Cn(t.landingLength??0)} mm back`,me.dataset.activeStairUnit=String(t.runRise/t.stepCount),me.dataset.activeStairRunRise=String(t.runRise),me.dataset.activeStairLanding=String(t.landingLength??0),me.dataset.activeStairBase=String(t.baseHeight??0),me.dataset.activeRoofVariant=a?t.profile:"";return}ba("size",n.size),ba("position",n.mesh.position),jo(Mn(gt.radToDeg(n.mesh.rotation.z)/90),e&&n.solidPattern!=="arcade"&&n.solidPattern!=="facade")}function Ln(){return _e?(Re==="mesh"||Kd===_e)&&se.has(_e):!1}function jo(n,e){document.querySelectorAll("[data-quarter-turn]").forEach(t=>{const i=Number(t.dataset.quarterTurn)===n;t.setAttribute("aria-pressed",String(i)),t.disabled=!e}),me.dataset.activeQuarterTurn=String(n)}function UP(n){if(!_e||!Ln())return;dn();const e=se.get(_e),t=n.currentTarget,i=Mn(Number(t.dataset.quarterTurn));if(!e||e.kind==="cut"||e.solidPattern==="arcade"||e.solidPattern==="facade")return;const r=e.moduleId?qe.get(e.moduleId):void 0;if(r){r.orientationQuarterTurns=i;const a=Ge.paperBounds();a&&ro(r,a),ea(r)}else e.mesh.rotation.set(0,0,i*Math.PI/2),ks(e);oi(null),Dt(),Re==="kirigami"&&tn(0),vn(),Ot()}function ba(n,e){const t={x:e.x,y:e.y,z:e.z};Object.keys(t).forEach(i=>{const r=document.querySelector(`[data-group="${n}"] [data-axis="${i}"]`);r&&(r.value=Cn(t[i]))})}function Ym(n){if(!_e)return;dn();const e=se.get(_e),t=n.currentTarget,i=t.closest("[data-group]")?.dataset.group,r=t.dataset.axis,a=Number(t.value);if(!e||!i||!r||!Number.isFinite(a)||e.kind==="cut"&&i==="size"&&r==="x")return;const s=e.moduleId?qe.get(e.moduleId):void 0;if(s){OP(s,i,r,a),Dt(),n.type==="change"&&Re==="kirigami"&&tn(0),vn(),Ot();return}if(i==="size"){const o=e.size.clone(),l=jl(e,r);if(o[r]=Math.max(l,a),pt){const c=Ge.currentSnapGrid();if(c){const u=Ff(o,c,[r]);o.set(u.x,u.y,u.z)}}o[r]=Math.max(l,o[r]),nc(e,e.size.clone(),e.mesh.position.clone(),o,e.mesh.position.clone(),e.mesh.quaternion.clone(),r)}else i==="position"&&(e.mesh.position[r]=a,tP(Ge.currentSnapGrid(),[r]));i==="position"&&nP(),Dt(),n.type==="change"&&Re==="kirigami"&&tn(0),vn(),Ot()}function zP(n,e,t){const i=Lt.domElement.getBoundingClientRect();mn.x=(n-i.left)/i.width*2-1,mn.y=-((e-i.top)/i.height)*2+1,In.setFromCamera(mn,Rt);const r=lv(Sn.sourceIdsAtRaycaster(In),se),a=bn.sourceIdAtRaycaster(In),o=(a?se.get(a):void 0)?.kind==="cut"?a:r??a;if(o){if(t){Hs(o);return}Xn(o),Jr(o),io(),Ot()}}function FP(n,e,t,i){const r=Math.max(0,n.landingLength??0),a=Math.max(0,n.baseHeight??0),s=new E(n.min.x+n.width/2,n.min.y+(n.profile==="stepped-roof"?n.runRise:(n.runRise+r)/2),n.min.z),o=new ii().setFromEuler(new Vi(0,0,Mn(n.orientationQuarterTurns??0)*Math.PI/2));return Yd(e,new E(n.width,n.runRise,n.runRise),s,o,t,i,n.profile==="stepped-roof"?{kind:"stepped-roof",stepCount:n.stepCount,baseRatio:n.runRise>0?a/n.runRise:0}:{kind:"stair",stepCount:n.stepCount,landingRatio:n.runRise>0?r/n.runRise:0,baseRatio:n.runRise>0?a/n.runRise:0})}function qm(n,e,t,i){const r=e.map(o=>(o.mesh.updateWorldMatrix(!0,!1),new Nt().setFromObject(o.mesh))),a=Cl(r,t.baseX,t.baseZ),s=KC(a,t,i);return a.dispose(),s?{...n,...s}:n}function Gs(){const n=new Set,e=new Set;return Ye.forEach(t=>{const i=se.get(t);if(!(!i||i.kind==="cut")){if(!i.moduleId){n.add(i.id);return}e.has(i.moduleId)||(e.add(i.moduleId),qe.get(i.moduleId)?.boxIds.forEach(r=>n.add(r)))}}),[...n]}function Jv(){const n=new Set;return Ye.forEach(e=>{const t=se.get(e);t&&(t.moduleId?n.add(qe.get(t.moduleId)?.boxIds[0]??t.id):n.add(t.id))}),[...n]}function io(){const n=Ge.frame,e=Vn?.inputScale;if(!n||!e){bn.clear(),Sn.previewSourceTransform(null);return}const t=new Set(Sn.availableSourceIds()),i=[],r=new Set;se.forEach(a=>{if(a.kind==="cut"){i.push(Yd(a.id,new E(1,a.size.y,a.size.z),a.mesh.position,a.mesh.quaternion,n,e,{kind:"cut",cutPattern:a.cutPattern??"door",width:a.size.y,height:a.size.z,mullionSize:a.mullionSize}));return}if(a.moduleId){if(r.has(a.moduleId))return;const o=qe.get(a.moduleId);if(!o||!o.boxIds.some(c=>t.has(c)))return;r.add(a.moduleId);const l=o.boxIds.map(c=>se.get(c)).filter(c=>c?.kind==="solid");i.push(qm(FP(o,o.boxIds[0],n,e),l,n,e));return}if(!t.has(a.id))return;const s=Yd(a.id,a.size,a.mesh.position,a.mesh.quaternion,n,e,a.solidPattern==="arcade"&&a.arcade?{kind:"arcade",width:a.size.y,height:a.size.z,parameters:{...a.arcade}}:{kind:"box"});i.push(a.solidPattern==="arcade"?s:qm(s,[a],n,e))}),bn.sync(i),bn.setSelectedSourceIds(Re==="kirigami"?Jv():[]),Sn.previewSourceTransform(null)}function OP(n,e,t,i){const r=Ge.paperBounds();if(!r)return;const a={min:{...n.min},width:n.width,runRise:n.runRise,landingLength:n.landingLength,baseHeight:n.baseHeight,stepCount:n.stepCount,profile:n.profile,orientationQuarterTurns:n.orientationQuarterTurns};if(e==="size"){const s=BP(n,t),o=s==="width"?ze:s==="roof-run"?n.stepCount*ze*2:s==="landing"?n.runRise:n.profile==="stepped-roof"?Math.max(0,n.baseHeight??0)+n.stepCount*ze:n.runRise;let l=Math.max(o,i);const c=Ge.currentSnapGrid();if(pt&&c){const m=c.step[t];l=Math.max(m,Math.round(l/m)*m)}const u=Gt(a),d={x:(u.min.x+u.max.x)/2,y:(u.min.y+u.max.y)/2,z:(u.min.z+u.max.z)/2},f={...a,min:{...a.min}};if(s==="width"?(f.width=l,f.min.x=d.x-l/2):s==="height"?(n.profile==="stepped-roof"?f.runRise=Math.max(ze,l-Math.max(0,f.baseHeight??0)):f.baseHeight=Math.max(0,l-f.runRise),f.min.z=d.z-l/2):s==="roof-run"?f.runRise=l/2:f.landingLength=Math.max(0,l-f.runRise),n.profile==="stepped-roof"){const m=Qd(Gt(f));for(const v of cn)f.min[v]+=d[v]-m[v]}const h=Zv(a,f,r);n.min={...h.min},n.width=h.width,n.runRise=h.runRise,n.landingLength=h.landingLength,n.baseHeight=h.baseHeight}else if(e==="position"){const s=Gt(a),o={x:(s.min.x+s.max.x)/2,y:(s.min.y+s.max.y)/2,z:(s.min.z+s.max.z)/2},l={...o,[t]:i},c=Ge.currentSnapGrid(),d=(pt&&c?Ks(l,c,[t]):l)[t]-o[t];n.min[t]+=d,ro(n,r),Lv(n,c,[t])}ea(n)}function BP(n,e){if(e==="z")return"height";const t=Mn(n.orientationQuarterTurns??0)%2===1;return n.profile==="stepped-roof"?e==="x"?t?"roof-run":"width":t?"width":"roof-run":e==="x"?t?"landing":"width":t?"width":"landing"}function kP(){if(!_e)return;const n=se.get(_e),e=n?.moduleId?qe.get(n.moduleId):void 0;e&&(e.stepCount=Qa(Number(V("stair-step-count").value)),is(e),Gn(e.boxIds[0]),Dt(),Re==="kirigami"&&tn(0))}function ro(n,e){const t=Gt(n),i=Sl(n.min,t,e),r={x:i.position.x-n.min.x,y:i.position.y-n.min.y,z:i.position.z-n.min.z};n.min={x:n.min.x+r.x,y:n.min.y+r.y,z:n.min.z+r.z}}function HP(){const n=_e?se.get(_e):void 0,e=n?.moduleId?qe.get(n.moduleId):void 0,t=Ge.guide;if(e&&t){const r=kn(t),a=e.profile==="stepped-roof",s=a?$a++:Xa++,o={id:`${a?"roof":"stair"}-${String(s).padStart(2,"0")}`,name:`${a?"Roof":"Stair"} ${String(s).padStart(2,"0")}`,boxIds:[],stepCount:e.stepCount,profile:e.profile,orientationQuarterTurns:e.orientationQuarterTurns,width:e.width,runRise:e.runRise,landingLength:e.landingLength,baseHeight:e.baseHeight,min:{x:e.min.x+r.step.x*2,y:e.min.y+r.step.y*2,z:e.min.z}};ro(o,Ge.paperBounds()),qe.set(o.id,o),is(o),Gn(o.boxIds[0]),Dt();return}if(n?.solidPattern==="arcade"&&n.arcade&&t){const r=kn(t),a=Lr("arch");Fs(a,n.size.toArray(),n.mesh.position.clone().add(new E(r.step.x*2,r.step.y*2,0)).toArray(),{...n.arcade}),Gn(a);return}if(n?.kind==="cut"&&t){const r=kn(t),a=n.cutPattern??"door",s=Lr(a);Ya(s,n.size.y,n.size.z,n.mesh.position.clone().add(new E(0,r.step.y*2,r.step.z*2)),a,n.mullionSize),Gn(s);return}const i=Array.from(Ye);i.length!==0&&(Ye.clear(),i.forEach(r=>{const a=se.get(r);if(!a)return;if(a.kind==="cut"){const c=a.cutPattern??"door",u=Lr(c);Ya(u,a.size.y,a.size.z,a.mesh.position.clone().add(new E(0,40,40)),c,a.mullionSize),Ye.add(u),_e=u;return}if(a.solidPattern==="arcade"&&a.arcade){const c=Lr("arch"),u=a.mesh.position.clone().add(new E(40,-40,0));Fs(c,a.size.toArray(),u.toArray(),{...a.arcade}),Ye.add(c),_e=c;return}const s=`Box ${String(qr).padStart(2,"0")}`;qr+=1;const o=a.mesh.position.clone().add(new E(40,-40,0));to(s,a.size.toArray(),o.toArray());const l=se.get(s);l&&l.mesh.rotation.copy(a.mesh.rotation),Ye.add(s),_e=s}),sn=_e,Re==="kirigami"&&Xn(_e),Yi())}function Qv(n){const e=_e?se.get(_e):void 0;if(!e||e.cutPattern!=="window-four-pane"||!Ln())return;const t=n.currentTarget;if(t.value.trim()==="")return;const i=Number(t.value);if(!Number.isFinite(i))return;const r=Bf(e.size.y,e.size.z,ze);e.mullionSize=gt.clamp(i,ze,r),ec(e),Dt(),n.type==="change"&&Re==="kirigami"&&tn(0),Ot()}function ex(){Zr&&Ye.has(Zr.record.id)&&oi(null);const n=new Set(Array.from(Ye).flatMap(e=>se.get(e)?.moduleId?[se.get(e).moduleId]:[]));Ti.some(e=>e.kind==="stair"?n.has(e.id):Ye.has(e.id))&&(Ti=[],me.dataset.copiedSource=""),n.forEach(e=>{qe.get(e)?.boxIds.forEach(Os),Mv(e),qe.delete(e)}),Array.from(Ye).forEach(e=>Os(e)),Ye.clear(),_e=null,sn=null,Re==="kirigami"&&Xn(null),rc(),Dt(),Yi()}function GP(){const n=Ge.guide;if(!n){Hn("Preset not saved","Add at least one module before saving.","error");return}const e=new Date().toISOString(),t=`kirigami-preset-${e.replace(/[:.]/g,"-")}.json`,i=Q2({name:`Kirigami preset ${e.slice(0,16).replace("T"," ")}`,createdAt:e,request:Wn(),snapGrid:kn(n),snapEnabled:pt,snapPercentage:ti,editorState:dc()}),r=JSON.stringify(i,null,2),a=document.createElement("a"),s=URL.createObjectURL(new Blob([r],{type:"application/json"}));a.href=s,a.download=t,a.click(),window.setTimeout(()=>URL.revokeObjectURL(s),0),En.setCurrent(i,"Preset saved"),me.dataset.lastPresetFilename=t,Hn("Preset saved",`${se.size} module${se.size===1?"":"s"} exported with the engine request and 2.5% grid metadata.`,"success")}async function VP(n){const e=n.currentTarget,t=e.files?.[0];if(e.value="",!!t)try{const i=AR(JSON.parse(await t.text())),r=TR(i);if(oh(r),jr.reset(dc()),_r(),!nh()){const a=Wn();await eh(a,Wr(a))}En.setCurrent(i,"Preset imported"),Hn("Preset imported",`${r.boxes.length+r.stairs.length} semantic module${r.boxes.length+r.stairs.length===1?"":"s"} restored from ${t.name}.`,"success")}catch(i){Hn("Preset import failed",i instanceof Error?i.message:"The selected JSON could not be imported.","error")}}function oc(n){V("template-cricut-export").disabled=!n,V("template-cricut-perforated-export").disabled=!n}function tx(n){const e=Wr(Wn());if(Nn||!Vn||Jl!==e){Hn("Cricut export unavailable","Generate the latest kirigami template before exporting.","error");return}try{const t=n==="perforate",i=_R(Vn.template,{foldLines:n}),r=new Date().toISOString().replace(/[:.]/g,"-"),a=`modufold-cricut-${t?"perforated-":""}${r}.svg`,s=document.createElement("a"),o=URL.createObjectURL(new Blob([i],{type:"image/svg+xml"}));s.href=o,s.download=a,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),0),me.dataset.lastCricutFilename=a,Hn("Cricut SVG saved",t?"In Design Space, hide A4_GUIDE, keep every other layer Basic Cut, then Attach all layers. Dashes are mountain folds; dots are valley folds.":"In Design Space, set A4_GUIDE to Guide, CUT to Basic Cut, SCORE layers to Score, then Attach all layers.","success")}catch(t){Hn("Cricut export failed",t instanceof Error?t.message:"SVG generation failed.","error")}}async function WP(){const n=_e?se.get(_e):void 0;if(!n)return;const e=n.moduleId?qe.get(n.moduleId):void 0,t=e?{kind:e.profile==="stepped-roof"?"stepped-roof":"stair",id:e.id,name:e.name,stepCount:e.stepCount,orientationQuarterTurns:e.orientationQuarterTurns,width:e.width,runRise:e.runRise,landingLength:e.landingLength??0,baseHeight:e.baseHeight??0,min:e.min}:n.solidPattern==="arcade"&&n.arcade?{kind:"arcade",id:n.id,size:n.size.toArray(),position:n.mesh.position.toArray(),...n.arcade,request:Wn()}:n.kind==="cut"?{kind:n.cutPattern??"door",id:n.id,windowType:n.cutPattern==="window-four-pane"?"four-panel":void 0,size:n.size.toArray(),position:n.mesh.position.toArray(),mullionSize:n.mullionSize,cuts:yv.toSemanticCuts(n)}:{kind:"box",id:n.id,size:n.size.toArray(),position:n.mesh.position.toArray(),rotationDegrees:gt.radToDeg(n.mesh.rotation.z)},i=V("copy-module-json");try{await navigator.clipboard.writeText(JSON.stringify(t,null,2)),i.textContent="copied",me.dataset.copiedModuleJson=e?.id??n.id,window.setTimeout(()=>{i.textContent="copy json"},1200)}catch(r){Hn("Copy failed",r instanceof Error?r.message:"Clipboard unavailable.","error")}}async function eh(n,e){const t=n.solids;if(es(n))return lc(n,e),"applied";ll=n;const i=()=>e===Wr(Wn());En.setCurrent({request:ll},"Request in progress"),Hn("Kirigamifying",`${t.length} solid${t.length===1?"":"s"} and ${n.cuts?.length??0} opening${n.cuts?.length===1?"":"s"} sent to the engine.`,"working");try{const r=await Ev.submit(n),a=r.engineResult;if(!a)throw new Error("The engine returned no summary.");return i()?(Vn=a,Sn.buildScene(a.posedPaperMeshes,a.posedSpine,a.posedPanelMeshes,a.posedHinges),Sn.setSelectedSourceIds(Re==="kirigami"?Gs():[]),io(),Sn.renderTemplate(a.template),cc(),th(),Nn=!1,Jl=e,oc(!0),me.dataset.lastEngineResponse="applied",En.setCurrent({request:ll,response:r},r.requestId??"Completed"),mx("done"),Hn("Kirigamification completed",`${a.panels} panels and ${a.hinges} hinges fitted to ${a.paper.format} at ${(a.inputScale*100).toFixed(1)}%. Pose closed: ${a.poseClosed?"yes":"no"}.`,"success"),"applied"):(me.dataset.lastEngineResponse="superseded",me.dataset.supersededEngineResponses=String(Number(me.dataset.supersededEngineResponses??0)+1),"superseded")}catch(r){return Sv("mesh"),V("template-preview").dataset.stale="true",V("template-workspace-stage").dataset.stale="true",Hn("Kirigamification failed",r instanceof Error?r.message:"Request failed.","error"),me.dataset.lastEngineResponse="failed","failed"}}function th(){const n=es(Wn());ns.visible=Re==="mesh",Qs.visible=Re==="kirigami"&&!n,eo.visible=Re==="kirigami"&&!n,Ge.group.visible=Re==="mesh"||Re==="kirigami"&&n}function lc(n,e){Qn!==null&&window.clearTimeout(Qn),Qn=null,Vs(!1),ll=n,Vn=null,oc(!1),Sn.clearScene(),Sn.renderTemplate(xR()),bn.clear(),Nn=!1,Jl=e,me.dataset.lastEngineResponse="empty",En.setCurrent({request:n},"Blank host sheet"),cc(),th(),Hn("Blank host sheet","Add an architectural module to generate panels and folds.","success")}function nh(){const n=Wn();return es(n)?(lc(n,Wr(n)),!0):!1}async function XP(){if(Ur)return;if(dn(),bv(Re),Re==="kirigami"){Su("kirigami","mesh"),Eu("mesh");return}const n=Wn(),e=Wr(n);if(es(n)){lc(n,e),Su("mesh","kirigami"),Eu("kirigami");return}if(Nn||e!==Jl||!Vn){Ur=!0;const i=V("view-mode-toggle");i.disabled=!0,i.textContent="WORKING",Vs(!0);let r="failed";try{r=await eh(n,e)}finally{Ur=!1,i.disabled=!1,Vs(!1)}if(r!=="applied"){i.textContent="kirigami";return}}Su("mesh","kirigami"),Eu("kirigami")}function Vs(n,e="generating kirigami"){const t=V("kirigami-loading");if(t.hidden=!n,n){const i=t.querySelector(".kirigami-loading-label");i&&(i.textContent=e),t.setAttribute("aria-label",e)}t.parentElement?.setAttribute("aria-busy",String(n))}function Eu(n){n!=="mesh"&&oi(null),Re=n,HR(n),ts.dataset.viewMode=n,th();const e=V("view-mode-toggle");e.textContent=n==="mesh"?"kirigami":"mesh",e.setAttribute("aria-label",n==="mesh"?"Switch to kirigami view":"Switch to mesh view"),e.setAttribute("aria-pressed",String(n==="kirigami")),V("viewport").parentElement?.setAttribute("data-view-mode",n),V("duplicate-box").disabled=!Ln(),V("snap-toggle").disabled=!Ln(),V("uniform-scale-toggle").disabled=!Ln(),V("selection-count").textContent=n==="mesh"?`${Ye.size} selected`:`${Vn?.panels??0} generated panels`,n==="mesh"?(Qn!==null&&window.clearTimeout(Qn),Qn=null,Xn(null),io(),Yi()):(Xn(_e),Yi()),Sv(n),_r()}function $P(){if(V("template-preview").dataset.ready!=="true")return;dn();const e=V("template-workspace");e.hidden=!1,ts.dataset.templateOpen="true",cc(),Sn.setTemplateSelectedSourceIds(Gs()),V("template-workspace-close").focus(),Nn&&tn(0)}function nx(){const n=V("template-workspace");n.hidden||(n.hidden=!0,ts.dataset.templateOpen="false",V("template-preview").focus())}function li(){return!V("template-workspace").hidden}function ix(n){const e=n.target;if(!(e instanceof SVGElement))return;const t=e.closest("[data-opening-id]")?.dataset.openingId,i=e.closest(".template-panel-hit");if(!i&&!t)return;const r=n instanceof MouseEvent?rh(n.clientX,n.clientY):null,a=t??(i&&r?sh(i,r)?.id:void 0)??(i?lv(ih(i),se):void 0);a&&(n.preventDefault(),n instanceof MouseEvent&&n.shiftKey?Hs(a):rx(a))}function rx(n){Re==="kirigami"&&Xn(n),Jr(n)}function ih(n){return ev(n.dataset.sourceIds)}function rs(){return V("template-workspace-stage").querySelector("svg > g")}function as(){const n=Ge.frame,e=Vn?.inputScale;return n&&e?{baseX:n.baseX,baseZ:n.baseZ,centerY:n.centerY,inputScale:e}:null}function rh(n,e){const t=rs()?.getScreenCTM(),i=as();if(!t||!i)return null;const r=new DOMPoint(n,e).matrixTransform(t.inverse());return ol(r.x,r.y,i)}function ah(n){const e=n.moduleId?qe.get(n.moduleId):void 0;return e?Gt(e):gr(n)}function ax(n){return[...n].flatMap(e=>{const t=se.get(e);if(!t||t.kind==="cut")return[];const{min:i,max:r}=gr(t);return[{id:e,min:{x:i.x,y:i.y,z:i.z},max:{x:r.x,y:r.y,z:r.z}}]})}function sh(n,e){const t=as(),i=kf(n.dataset.panelId??"");if(!t||!i)return null;const r=ax(ih(n)),a=sR(i,e,r,t),s=a?se.get(a.id):void 0,o=s?.moduleId?qe.get(s.moduleId):void 0;return(o?.boxIds[0]?se.get(o.boxIds[0]):s)??null}function sx(n,e,t){const i=n.moduleId?qe.get(n.moduleId):void 0,r=Mn(i?i.orientationQuarterTurns??0:gt.radToDeg(n.mesh.rotation.z)/90),a=fv(e,t,r),s=new E;s[a.axis]=a.sign;const o=i?Yr(s):ni(s);return{axis:e,sign:t,record:n,highlightKey:o,completionAnchor:Vv(n,e,t),key:`${n.moduleId??n.id}:${o}`,role:i?o.startsWith("side:")?"side":o:"boundary",worldPoint:n.mesh.position.clone()}}function ox(n,e){const t=kf(n.dataset.panelId??""),i=t?sh(n,e):null;return t&&i?sx(i,t,1):null}function YP(n,e,t){const i=e.find(_=>_.dataset.panelId===n.dataset.panelId);if(!i)return null;const r=Number(n.getAttribute("x1")),a=Number(n.getAttribute("x2")),s=Number(n.getAttribute("y1")),o=Number(n.getAttribute("y2")),l=Math.abs(r-a)<1e-4;if(!l&&Math.abs(s-o)>=1e-4)return null;const c=.05,u=(r+a)/2,d=(s+o)/2,f=[-c,c].map(_=>l?new DOMPoint(u+_,d):new DOMPoint(u,d+_)),h=f.find(_=>i.isPointInFill(_)),m=f.find(_=>_!==h);if(!h||!m)return null;const v=ol(h.x,h.y,t);if(l)return e.some(_=>_.isPointInFill(m))?null:qP(i,v,ol(u,d,t),t);const g=sh(i,v);if(!g)return null;const p=ol(u,d,t).across,x=g.moduleId?qe.get(g.moduleId):void 0,b=x?lR(p,Gt(x),x.orientationQuarterTurns??0,x.profile==="stepped-roof"):dv(p,gr(g));return b?sx(g,"y",b):null}function qP(n,e,t,i){const r=ox(n,e);if(!r)return null;const{max:a}=ah(r.record),s=fr(r.axis==="x"?{x:a.x,y:0,z:i.baseZ}:{x:i.baseX,y:0,z:a.z},i).down;return Math.abs(s-t.down)<.05?r:null}function ZP(n){zl.clear();const e=rs();if(!e||(e.querySelectorAll("[data-opening-id]").forEach(i=>i.remove()),!n))return;const t=ax(se.keys());for(const i of se.values()){if(i.kind!=="cut")continue;const r=gr(i);if(!oR(r,t,n))continue;const{x:a}=i.mesh.position,s=(u,d)=>Pl(fr({x:a,y:u,z:d},n),n),o=s(r.max.y,r.max.z),l=s(r.min.y,r.min.z),c=document.createElementNS("http://www.w3.org/2000/svg","rect");c.classList.add("template-opening"),c.dataset.openingId=i.id,c.setAttribute("x",String(o.x)),c.setAttribute("y",String(o.y)),c.setAttribute("width",String(l.x-o.x)),c.setAttribute("height",String(l.y-o.y)),c.setAttribute("role","button"),c.setAttribute("tabindex","0"),c.setAttribute("aria-label",`Select ${i.id}`),e.insertBefore(c,e.querySelector(".template-panel-hit-regions"));for(const u of jf(i)){let d="M";const f=KP(i,u).map(({y:m,z:v})=>{const g={x:a,y:gt.lerp(m,i.mesh.position.y,.01),z:gt.lerp(v,i.mesh.position.z,.01)};if(uv(g,t))return d="M","";const p=s(m,v),x=`${d}${p.x} ${p.y}`;return d="L",x}).join("");if(!f.includes("L"))continue;const h=document.createElementNS("http://www.w3.org/2000/svg","path");h.classList.add("template-opening-edge"),h.dataset.openingId=i.id,h.setAttribute("d",f),h.setAttribute("aria-hidden","true"),h.style.cursor=u.axis==="y"?"ew-resize":"ns-resize",zl.set(h,Kf(i,u,i.mesh.position.clone())),e.append(h)}}}function KP(n,e){const{position:t}=n.mesh;if(n.cutPattern==="arch"&&e.axis==="z"&&e.sign>0)return yf(n.size.y,n.size.z).map(r=>({y:t.y+r.y,z:t.z+r.z}));const i=24;return Array.from({length:i+1},(r,a)=>({y:t.y+n.size.y*gt.lerp(e.start[1],e.end[1],a/i),z:t.z+n.size.z*gt.lerp(e.start[2],e.end[2],a/i)}))}function cc(){const n=V("template-workspace-stage"),e=as(),t=Array.from(n.querySelectorAll(".template-panel-hit"));zs.clear(),n.querySelectorAll(".template-module-edge").forEach(i=>{const r=e?YP(i,t,e):null;r&&zs.set(i,r),i.dataset.editable=String(!!r),i.style.cursor=r?r.axis==="y"?"ew-resize":"ns-resize":""}),t.forEach(i=>{i.dataset.editableFace=String(!!e)}),ZP(e),cx()}function jP(n,e){const t=rs()?.getScreenCTM();if(!t)return e;const i=new DOMPoint(n.clientX,n.clientY).matrixTransform(t.inverse()),r=document.elementsFromPoint(n.clientX,n.clientY),a=new Set(r.filter(s=>s instanceof SVGPathElement&&s.classList.contains("template-panel-hit")&&s.isPointInFill(i)).map(s=>s.dataset.panelId));return r.find(s=>s instanceof SVGLineElement&&zs.has(s)&&a.has(s.dataset.panelId))??e}function lx(n){const e=n.target,t=e instanceof SVGPathElement?zl.get(e):void 0;if(t)return t;if(e instanceof SVGLineElement)return zs.get(jP(n,e))??null;if(!(e instanceof SVGPathElement)||!e.classList.contains("template-panel-hit"))return null;const i=rh(n.clientX,n.clientY);return i?ox(e,i):null}function uc(n){jd?.key!==n?.key&&(jd=n,cx())}function cx(){const n=V("template-workspace-stage"),e=rs(),t=as(),i=jd;n.querySelectorAll(".template-face-region, .template-face-clip").forEach(a=>a.remove()),n.querySelectorAll(".template-module-edge").forEach(a=>{a.dataset.associatedHover=String(!!(i&&zs.get(a)?.key===i.key))}),zl.forEach((a,s)=>{s.dataset.associatedHover=String(a.key===i?.key)});const r=i?new Set(qe.get(i.record.moduleId??"")?.boxIds??[i.record.id]):new Set;n.querySelectorAll(".template-panel-hit").forEach((a,s)=>{const o=ih(a),l=!!(i&&e&&t&&kf(a.dataset.panelId??"")===i.axis&&o.some(b=>r.has(b))),c=l&&o.every(b=>r.has(b));if(a.dataset.associatedHover=String(c),!l||c||!i||!e||!t)return;const{min:u,max:d}=ah(i.record),f=fr(i.axis==="x"?{x:d.x,y:d.y,z:d.z}:{x:t.baseX,y:d.y,z:d.z},t),h=fr(i.axis==="x"?{x:d.x,y:u.y,z:t.baseZ}:{x:d.x,y:u.y,z:d.z},t),m=Pl(f,t),v=Pl(h,t),g=document.createElementNS("http://www.w3.org/2000/svg","clipPath");g.id=`template-face-clip-${s}`,g.classList.add("template-face-clip");const p=document.createElementNS("http://www.w3.org/2000/svg","path");p.setAttribute("d",a.getAttribute("d")??""),g.append(p);const x=document.createElementNS("http://www.w3.org/2000/svg","rect");x.classList.add("template-face-region"),x.setAttribute("x",String(m.x)),x.setAttribute("y",String(m.y)),x.setAttribute("width",String(v.x-m.x)),x.setAttribute("height",String(v.y-m.y)),x.setAttribute("clip-path",`url(#${g.id})`),e.append(g,x)})}function JP(n){if(n.button!==0||n.shiftKey||gn)return;const e=lx(n),t=e?zv(e.axis,e.sign):null;!e||!t||(dn(),rx(e.record.id),Xv(n,e,t,V("template-workspace-stage")),uc(e),n.preventDefault())}function QP(n){if(!gn){uc(lx(n));return}qv(n),Nn&&ux(),n.preventDefault()}async function ux(){if(yu=!0,_u)return;const n=V("template-workspace-stage"),e=()=>li()&&!!(gn||hr);_u=!0,n.dataset.live="true";try{for(;yu&&e();){yu=!1;const t=Wn();if(es(t))break;const{engineResult:i}=await Ev.submit(t);if(!i||!e())break;Sn.renderTemplate(i.template),cc()}}catch{}finally{_u=!1,n.dataset.live="false"}}function dx(n){if(n.solidPattern!=="arcade")return;const e=lr.get(n.id);e&&(e.geometry.dispose(),e.geometry=n.edges.geometry.clone(),e.computeLineDistances())}function dc(){return{boxes:Array.from(se.values()).filter(e=>!e.moduleId).map(e=>({id:e.id,kind:e.kind,size:e.size.toArray(),position:e.mesh.position.toArray(),rotation:[e.mesh.rotation.x,e.mesh.rotation.y,e.mesh.rotation.z],cutPattern:e.cutPattern,mullionSize:e.mullionSize,facadeSource:e.facadeSource?{...e.facadeSource}:void 0,facadeParentId:e.facadeParentId,solidPattern:e.solidPattern,arcade:e.arcade?{...e.arcade}:void 0})),stairs:Array.from(qe.values()).map(e=>({id:e.id,name:e.name,state:Bv(e)})),selected:Array.from(Ye),primarySelection:_e,expandedLayerRecordId:sn,snapEnabled:pt,axisOrder:V("axis-order").value,foldAngle:V("fold-angle").value,counters:[qr,Xa,$a,Dl,Nl,Ul,Gf]}}function ao(){return Re==="kirigami"?Vn?.inputScale??1:1}function ef(n){if(Re!=="kirigami")return n.clone();const e=Ge.frame,t=ao();return e?new E((n.x-e.baseX)*t,(n.y-e.centerY)*t,(n.z-e.baseZ)*t):n.clone()}function oh(n){Fl=!0,dn(),oi(null),Array.from(qe.keys()).forEach(Mv),Array.from(se.keys()).forEach(Os),qe.clear(),Ye.clear(),n.boxes.forEach(t=>{if(t.kind==="cut"){Ya(t.id,t.size[1],t.size[2],new E(...t.position),t.cutPattern,t.mullionSize,t.facadeSource?{...t.facadeSource}:void 0,t.facadeParentId);return}if(t.solidPattern==="arcade"&&t.arcade){Fs(t.id,t.size,t.position,{...t.arcade},t.facadeSource?{...t.facadeSource}:void 0,t.facadeParentId);return}to(t.id,t.size,t.position,{skipSnap:!0,solidPattern:t.solidPattern==="facade"?"facade":void 0,facadeSource:t.facadeSource?{...t.facadeSource}:void 0}),se.get(t.id)?.mesh.rotation.set(...t.rotation)}),n.stairs.forEach(t=>{const i={id:t.id,name:t.name,boxIds:[],...t.state,min:{...t.state.min},orientationQuarterTurns:Mn(t.state.orientationQuarterTurns??0)};qe.set(i.id,i),is(i)}),n.selected.forEach(t=>{se.has(t)&&Ye.add(t)}),_e=n.primarySelection&&se.has(n.primarySelection)?n.primarySelection:null,sn=n.expandedLayerRecordId,Re==="kirigami"&&Xn(_e),pt=n.snapEnabled,me.dataset.snapLocked=String(pt);const e=V("snap-toggle");e.setAttribute("aria-pressed",String(pt)),e.setAttribute("aria-label",`${pt?"Disable":"Enable"} ${ti*100}% position and scale snapping`),e.title=pt?`Snapping locked to ${ti*100}% of the fitted sheet`:`Enable ${ti*100}% snapping`,V("axis-order").value=n.axisOrder,V("fold-angle").value=n.foldAngle,[qr,Xa,$a,Dl,Nl,Ul,Gf]=n.counters,Fl=!1,Nn=!0,oc(!1),V("template-preview").dataset.stale="true",V("template-workspace-stage").dataset.stale="true",En.clearCurrent(),Ge.update(),Yi(),!nh()&&(Re==="kirigami"||li())&&tn(0)}function e3(){!Vf||Fl||(zr!==null&&window.clearTimeout(zr),zr=window.setTimeout(lh,180),_r())}function lh(){zr!==null&&window.clearTimeout(zr),zr=null,Vf&&!Fl&&jr.commit(dc()),_r()}function fx(){lh();const n=jr.undo();n&&oh(n),_r()}function hx(){lh();const n=jr.redo();n&&oh(n),_r()}function _r(){const n=zr!==null;V("undo-change").disabled=!n&&!jr.canUndo(),V("redo-change").disabled=n||!jr.canRedo()}function Dt(){Nn=!0,oc(!1),V("template-preview").dataset.stale="true",V("template-workspace-stage").dataset.stale="true",En.clearCurrent(),Ge.update(),e3(),Re==="kirigami"&&io(),!nh()&&(Re==="kirigami"||li())&&!px()&&tn()}function px(){return!!(gn||hr||Kr!==null)}function tn(n=kR){Qn!==null&&window.clearTimeout(Qn),Qn=null,!Ur&&(Qn=window.setTimeout(t3,n))}async function t3(){if(Qn=null,Re!=="kirigami"&&!li()||Ur)return;const n=Wn(),e=Wr(n);if(es(n)){lc(n,e);return}const t=V("view-mode-toggle"),i=Re==="kirigami";Ur=!0,t.disabled=!0,t.textContent="WORKING",i&&Vs(!0,"updating kirigami");const r=await eh(n,e);Ur=!1;const a=Wr(Wn()),s=r==="superseded"||a!==e;if(r!=="failed"&&(Re==="kirigami"||li())&&s){Nn=!0,tn(0);return}i&&Vs(!1),t.disabled=!1,t.textContent=Re==="kirigami"?"mesh":"kirigami",!(r!=="applied"||Re!=="kirigami")&&Sn.setSelectedSourceIds(Gs())}function n3(){const n=V("layer-list"),e=V("layer-properties"),t=V("layer-properties-stash"),i=[],r=new Set;se.forEach(a=>{if(!a.moduleId){i.push({recordId:a.id,label:a.id});return}if(r.has(a.moduleId))return;const s=qe.get(a.moduleId);if(!s)return;r.add(a.moduleId);const o=s.boxIds[0];o&&i.push({recordId:o,label:s.name})}),sn&&!se.has(sn)&&(sn=_e),e.remove(),n.replaceChildren(),i.forEach(a=>{const s=se.get(a.recordId),o=_e?se.get(_e):void 0,l=!!(s&&(s.moduleId?qe.get(s.moduleId)?.boxIds.some(f=>Ye.has(f)):Ye.has(s.id))),c=!!(s&&o&&(s.id===o.id||s.moduleId&&s.moduleId===o.moduleId)),u=c&&sn===a.recordId,d=document.createElement("button");d.type="button",d.className="layer-row",d.dataset.recordId=a.recordId,d.classList.toggle("selected",l),d.classList.toggle("active",c),d.setAttribute("aria-expanded",String(u)),d.innerHTML=`<span></span><i aria-hidden="true">${gi(u?B2:q2).html.join("")}</i>`,d.querySelector("span").textContent=tv(a.label),d.addEventListener("click",f=>{if(dn(),f.shiftKey){Hs(a.recordId);return}if(c&&u&&qf().length<=1){bu.fold(e,"closed",()=>{sn=null,Ot()});return}!c&&e.parentElement===n?bu.fold(e,"closed",()=>Gn(a.recordId)):Gn(a.recordId)}),n.append(d),u&&(n.append(e),Gm!==a.recordId&&bu.fold(e,"open"))}),e.parentElement!==n&&t.append(e),e.hidden=!1,Gm=sn,me.dataset.expandedLayer=sn??""}function mx(n){const e=V("connection");e.dataset.state=n==="done"?"kirigamified":"available",e.setAttribute("aria-label",n==="done"?"Engine ready, fold up to date":"Engine ready")}function gx(){V("selection-count").textContent=Re==="mesh"?`${Ye.size} selected`:`${Vn?.panels??0} generated panels`,En.refresh()}function Cn(n){return Number.isInteger(n)?String(n):n.toFixed(2)}function vx(){const n=Math.max(1,me.clientWidth),e=Math.max(1,me.clientHeight);Lt.setSize(n,e,!1),Rt.aspect=n/e,Rt.updateProjectionMatrix()}function xx(n=0){requestAnimationFrame(xx),un.update(),mr.update(Rt,li()?cv:void 0),oP(),NP(n),Nr.sync(Js,Re==="mesh"?Ge.frame:null),me.dataset.cameraMode=Re,me.dataset.cameraDistance=String(Rt.position.distanceTo(un.target)),Lt.render(Ri,Rt)}
