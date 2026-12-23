(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jo="170",di={ROTATE:0,DOLLY:1,PAN:2},li={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},fc=0,vr=1,pc=2,Aa=1,Ca=2,cn=3,fn=0,Be=1,ln=2,An=0,ui=1,ki=2,xr=3,Mr=4,mc=5,On=100,gc=101,_c=102,vc=103,xc=104,Mc=200,yc=201,Ec=202,Sc=203,lo=204,ho=205,wc=206,bc=207,Tc=208,Ac=209,Cc=210,Rc=211,Lc=212,Pc=213,Dc=214,uo=0,fo=1,po=2,mi=3,mo=4,go=5,_o=6,vo=7,Ra=0,Ic=1,Bc=2,Cn=0,Uc=1,Fc=2,kc=3,La=4,Nc=5,Oc=6,zc=7,Pa=300,gi=301,_i=302,xo=303,Mo=304,ws=306,Ni=1e3,Gn=1001,yo=1002,Je=1003,Gc=1004,Wi=1005,Te=1006,Ps=1007,Hn=1008,pn=1009,Da=1010,Ia=1011,Oi=1012,Ko=1013,Vn=1014,hn=1015,zi=1016,Zo=1017,Qo=1018,vi=1020,Ba=35902,Ua=1021,Fa=1022,$e=1023,ka=1024,Na=1025,fi=1026,xi=1027,Oa=1028,tr=1029,za=1030,er=1031,nr=1033,ps=33776,ms=33777,gs=33778,_s=33779,Eo=35840,So=35841,wo=35842,bo=35843,To=36196,Ao=37492,Co=37496,Ro=37808,Lo=37809,Po=37810,Do=37811,Io=37812,Bo=37813,Uo=37814,Fo=37815,ko=37816,No=37817,Oo=37818,zo=37819,Go=37820,Ho=37821,vs=36492,Vo=36494,Wo=36495,Ga=36283,Xo=36284,qo=36285,jo=36286,Hc=3200,Vc=3201,Ha=0,Wc=1,bn="",Ge="srgb",Ei="srgb-linear",bs="linear",se="srgb",Yn=7680,yr=519,Xc=512,qc=513,jc=514,Va=515,Yc=516,$c=517,Jc=518,Kc=519,Er=35044,Sr="300 es",dn=2e3,Ms=2001;class qn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let wr=1234567;const Ui=Math.PI/180,Mi=180/Math.PI;function Si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]).toLowerCase()}function Ee(i,t,e){return Math.max(t,Math.min(e,i))}function ir(i,t){return(i%t+t)%t}function Zc(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Qc(i,t,e){return i!==t?(e-i)/(t-i):0}function Fi(i,t,e){return(1-e)*i+e*t}function tl(i,t,e,n){return Fi(i,t,1-Math.exp(-e*n))}function el(i,t=1){return t-Math.abs(ir(i,t*2)-t)}function nl(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function il(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function sl(i,t){return i+Math.floor(Math.random()*(t-i+1))}function ol(i,t){return i+Math.random()*(t-i)}function rl(i){return i*(.5-Math.random())}function al(i){i!==void 0&&(wr=i);let t=wr+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cl(i){return i*Ui}function ll(i){return i*Mi}function hl(i){return(i&i-1)===0&&i!==0}function dl(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ul(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fl(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),f=r((t-n)/2),p=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*h,c*d,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*h,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ci(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ae(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Wa={DEG2RAD:Ui,RAD2DEG:Mi,generateUUID:Si,clamp:Ee,euclideanModulo:ir,mapLinear:Zc,inverseLerp:Qc,lerp:Fi,damp:tl,pingpong:el,smoothstep:nl,smootherstep:il,randInt:sl,randFloat:ol,randFloatSpread:rl,seededRandom:al,degToRad:cl,radToDeg:ll,isPowerOfTwo:hl,ceilPowerOfTwo:dl,floorPowerOfTwo:ul,setQuaternionFromProperEuler:fl,normalize:Ae,denormalize:ci};class Ft{constructor(t=0,e=0){Ft.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Vt{constructor(t,e,n,s,o,r,a,c,l){Vt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=r,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],u=s[6],w=s[1],S=s[4],M=s[7],P=s[2],T=s[5],C=s[8];return o[0]=r*_+a*w+c*P,o[3]=r*m+a*S+c*T,o[6]=r*u+a*M+c*C,o[1]=l*_+h*w+d*P,o[4]=l*m+h*S+d*T,o[7]=l*u+h*M+d*C,o[2]=f*_+p*w+g*P,o[5]=f*m+p*S+g*T,o[8]=f*u+p*M+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*r*h-e*a*l-n*o*h+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*r-a*l,f=a*c-h*o,p=l*o-r*c,g=e*d+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(s*l-h*n)*_,t[2]=(a*n-s*r)*_,t[3]=f*_,t[4]=(h*e-s*c)*_,t[5]=(s*o-a*e)*_,t[6]=p*_,t[7]=(n*c-l*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ds.makeScale(t,e)),this}rotate(t){return this.premultiply(Ds.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ds.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ds=new Vt;function Xa(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ys(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pl(){const i=ys("canvas");return i.style.display="block",i}const br={};function Ii(i){i in br||(br[i]=!0,console.warn(i))}function ml(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function gl(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _l(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ei,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=un(i.r),i.g=un(i.g),i.b=un(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=pi(i.r),i.g=pi(i.g),i.b=pi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bn?bs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function un(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function pi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Tr=[.64,.33,.3,.6,.15,.06],Ar=[.2126,.7152,.0722],Cr=[.3127,.329],Rr=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lr=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ei]:{primaries:Tr,whitePoint:Cr,transfer:bs,toXYZ:Rr,fromXYZ:Lr,luminanceCoefficients:Ar,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Tr,whitePoint:Cr,transfer:se,toXYZ:Rr,fromXYZ:Lr,luminanceCoefficients:Ar,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let $n;class vl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{$n===void 0&&($n=ys("canvas")),$n.width=t.width,$n.height=t.height;const n=$n.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=$n}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ys("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=un(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(un(e[n]/255)*255):e[n]=un(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xl=0;class qa{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xl++}),this.uuid=Si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Is(s[r].image)):o.push(Is(s[r]))}else o=Is(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Is(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?vl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ml=0;class Re extends qn{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,n=Gn,s=Gn,o=Te,r=Hn,a=$e,c=pn,l=Re.DEFAULT_ANISOTROPY,h=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ml++}),this.uuid=Si(),this.name="",this.source=new qa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ni:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case yo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ni:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case yo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=Pa;Re.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],p=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(p+1)/2,P=(u+1)/2,T=(h+f)/4,C=(d+_)/4,R=(g+m)/4;return S>M&&S>P?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=T/n,o=C/n):M>P?M<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(M),n=T/s,o=R/s):P<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(P),n=C/o,s=R/o),this.set(n,s,o,e),this}let w=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(m-g)/w,this.y=(d-_)/w,this.z=(f-h)/w,this.w=Math.acos((l+p+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class yl extends qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Te,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Re(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new qa(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wn extends yl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ja extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class El extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const f=o[r+0],p=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(d!==_||c!==f||l!==p||h!==g){let m=1-a;const u=c*f+l*p+h*g+d*_,w=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const P=Math.sqrt(S),T=Math.atan2(P,u*w);m=Math.sin(m*T)/P,a=Math.sin(a*T)/P}const M=a*w;if(c=c*m+f*M,l=l*m+p*M,h=h*m+g*M,d=d*m+_*M,m===1-a){const P=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=P,l*=P,h*=P,d*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=o[r],f=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*d+c*p-l*f,t[e+1]=c*g+h*f+l*d-a*p,t[e+2]=l*g+h*p+a*f-c*d,t[e+3]=h*g-a*d-c*f-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(o/2),f=c(n/2),p=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"YXZ":this._x=f*h*d+l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"ZXY":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d-f*p*g;break;case"ZYX":this._x=f*h*d-l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d+f*p*g;break;case"YZX":this._x=f*h*d+l*p*g,this._y=l*p*d+f*h*g,this._z=l*h*g-f*p*d,this._w=l*h*d-f*p*g;break;case"XZY":this._x=f*h*d-l*p*g,this._y=l*p*d-f*h*g,this._z=l*h*g+f*p*d,this._w=l*h*d+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>d){const p=2*Math.sqrt(1+n-a-d);this._w=(h-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>d){const p=2*Math.sqrt(1+a-n-d);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+d-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ee(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+r*a+s*l-o*c,this._y=s*h+r*c+o*a-n*l,this._z=o*h+r*l+n*c-s*a,this._w=r*h-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=r*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=o*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class I{constructor(t=0,e=0,n=0){I.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+c*l+r*d-a*h,this.y=n+c*h+a*l-o*d,this.z=s+c*d+o*h-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Bs.copy(this).projectOnVector(t),this.sub(Bs)}reflect(t){return this.sub(Bs.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ee(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Bs=new I,Pr=new Xn;class Gi{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Xe):Xe.fromBufferAttribute(o,r),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xi.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Xi.copy(n.boundingBox)),Xi.applyMatrix4(t.matrixWorld),this.union(Xi)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ci),qi.subVectors(this.max,Ci),Jn.subVectors(t.a,Ci),Kn.subVectors(t.b,Ci),Zn.subVectors(t.c,Ci),_n.subVectors(Kn,Jn),vn.subVectors(Zn,Kn),Pn.subVectors(Jn,Zn);let e=[0,-_n.z,_n.y,0,-vn.z,vn.y,0,-Pn.z,Pn.y,_n.z,0,-_n.x,vn.z,0,-vn.x,Pn.z,0,-Pn.x,-_n.y,_n.x,0,-vn.y,vn.x,0,-Pn.y,Pn.x,0];return!Us(e,Jn,Kn,Zn,qi)||(e=[1,0,0,0,1,0,0,0,1],!Us(e,Jn,Kn,Zn,qi))?!1:(ji.crossVectors(_n,vn),e=[ji.x,ji.y,ji.z],Us(e,Jn,Kn,Zn,qi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const nn=[new I,new I,new I,new I,new I,new I,new I,new I],Xe=new I,Xi=new Gi,Jn=new I,Kn=new I,Zn=new I,_n=new I,vn=new I,Pn=new I,Ci=new I,qi=new I,ji=new I,Dn=new I;function Us(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Dn.fromArray(i,o);const a=s.x*Math.abs(Dn.x)+s.y*Math.abs(Dn.y)+s.z*Math.abs(Dn.z),c=t.dot(Dn),l=e.dot(Dn),h=n.dot(Dn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Sl=new Gi,Ri=new I,Fs=new I;class Ts{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Sl.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ri.subVectors(t,this.center);const e=Ri.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ri,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ri.copy(t.center).add(Fs)),this.expandByPoint(Ri.copy(t.center).sub(Fs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const sn=new I,ks=new I,Yi=new I,xn=new I,Ns=new I,$i=new I,Os=new I;class sr{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,sn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=sn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(sn.copy(this.origin).addScaledVector(this.direction,e),sn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ks.copy(t).add(e).multiplyScalar(.5),Yi.copy(e).sub(t).normalize(),xn.copy(this.origin).sub(ks);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Yi),a=xn.dot(this.direction),c=-xn.dot(Yi),l=xn.lengthSq(),h=Math.abs(1-r*r);let d,f,p,g;if(h>0)if(d=r*c-a,f=r*a-c,g=o*h,d>=0)if(f>=-g)if(f<=g){const _=1/h;d*=_,f*=_,p=d*(d+r*f+2*a)+f*(r*d+f+2*c)+l}else f=o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*c)+l;else f=-o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*c)+l;else f<=-g?(d=Math.max(0,-(-r*o+a)),f=d>0?-o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l):f<=g?(d=0,f=Math.min(Math.max(-o,-c),o),p=f*(f+2*c)+l):(d=Math.max(0,-(r*o+a)),f=d>0?o:Math.min(Math.max(-o,-c),o),p=-d*d+f*(f+2*c)+l);else f=r>0?-o:o,d=Math.max(0,-(r*f+a)),p=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(ks).addScaledVector(Yi,f),p}intersectSphere(t,e){sn.subVectors(t.center,this.origin);const n=sn.dot(this.direction),s=sn.dot(sn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(o=(t.min.y-f.y)*h,r=(t.max.y-f.y)*h):(o=(t.max.y-f.y)*h,r=(t.min.y-f.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,sn)!==null}intersectTriangle(t,e,n,s,o){Ns.subVectors(e,t),$i.subVectors(n,t),Os.crossVectors(Ns,$i);let r=this.direction.dot(Os),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;xn.subVectors(this.origin,t);const c=a*this.direction.dot($i.crossVectors(xn,$i));if(c<0)return null;const l=a*this.direction.dot(Ns.cross(xn));if(l<0||c+l>r)return null;const h=-a*xn.dot(Os);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Zt{constructor(t,e,n,s,o,r,a,c,l,h,d,f,p,g,_,m){Zt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,h,d,f,p,g,_,m)}set(t,e,n,s,o,r,a,c,l,h,d,f,p,g,_,m){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=o,u[5]=r,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=p,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Zt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Qn.setFromMatrixColumn(t,0).length(),o=1/Qn.setFromMatrixColumn(t,1).length(),r=1/Qn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const f=r*h,p=r*d,g=a*h,_=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=p+g*l,e[5]=f-_*l,e[9]=-a*c,e[2]=_-f*l,e[6]=g+p*l,e[10]=r*c}else if(t.order==="YXZ"){const f=c*h,p=c*d,g=l*h,_=l*d;e[0]=f+_*a,e[4]=g*a-p,e[8]=r*l,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=_+f*a,e[10]=r*c}else if(t.order==="ZXY"){const f=c*h,p=c*d,g=l*h,_=l*d;e[0]=f-_*a,e[4]=-r*d,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=_-f*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const f=r*h,p=r*d,g=a*h,_=a*d;e[0]=c*h,e[4]=g*l-p,e[8]=f*l+_,e[1]=c*d,e[5]=_*l+f,e[9]=p*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const f=r*c,p=r*l,g=a*c,_=a*l;e[0]=c*h,e[4]=_-f*d,e[8]=g*d+p,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-l*h,e[6]=p*d+g,e[10]=f-_*d}else if(t.order==="XZY"){const f=r*c,p=r*l,g=a*c,_=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+_,e[5]=r*h,e[9]=p*d-g,e[2]=g*d-p,e[6]=a*h,e[10]=_*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(wl,t,bl)}lookAt(t,e,n){const s=this.elements;return Fe.subVectors(t,e),Fe.lengthSq()===0&&(Fe.z=1),Fe.normalize(),Mn.crossVectors(n,Fe),Mn.lengthSq()===0&&(Math.abs(n.z)===1?Fe.x+=1e-4:Fe.z+=1e-4,Fe.normalize(),Mn.crossVectors(n,Fe)),Mn.normalize(),Ji.crossVectors(Fe,Mn),s[0]=Mn.x,s[4]=Ji.x,s[8]=Fe.x,s[1]=Mn.y,s[5]=Ji.y,s[9]=Fe.y,s[2]=Mn.z,s[6]=Ji.z,s[10]=Fe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],u=n[14],w=n[3],S=n[7],M=n[11],P=n[15],T=s[0],C=s[4],R=s[8],E=s[12],y=s[1],L=s[5],O=s[9],z=s[13],H=s[2],$=s[6],q=s[10],Q=s[14],G=s[3],et=s[7],st=s[11],dt=s[15];return o[0]=r*T+a*y+c*H+l*G,o[4]=r*C+a*L+c*$+l*et,o[8]=r*R+a*O+c*q+l*st,o[12]=r*E+a*z+c*Q+l*dt,o[1]=h*T+d*y+f*H+p*G,o[5]=h*C+d*L+f*$+p*et,o[9]=h*R+d*O+f*q+p*st,o[13]=h*E+d*z+f*Q+p*dt,o[2]=g*T+_*y+m*H+u*G,o[6]=g*C+_*L+m*$+u*et,o[10]=g*R+_*O+m*q+u*st,o[14]=g*E+_*z+m*Q+u*dt,o[3]=w*T+S*y+M*H+P*G,o[7]=w*C+S*L+M*$+P*et,o[11]=w*R+S*O+M*q+P*st,o[15]=w*E+S*z+M*Q+P*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],u=t[15];return g*(+o*c*d-s*l*d-o*a*f+n*l*f+s*a*p-n*c*p)+_*(+e*c*p-e*l*f+o*r*f-s*r*p+s*l*h-o*c*h)+m*(+e*l*d-e*a*p-o*r*d+n*r*p+o*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*r*d-n*r*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],u=t[15],w=d*m*l-_*f*l+_*c*p-a*m*p-d*c*u+a*f*u,S=g*f*l-h*m*l-g*c*p+r*m*p+h*c*u-r*f*u,M=h*_*l-g*d*l+g*a*p-r*_*p-h*a*u+r*d*u,P=g*d*c-h*_*c-g*a*f+r*_*f+h*a*m-r*d*m,T=e*w+n*S+s*M+o*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/T;return t[0]=w*C,t[1]=(_*f*o-d*m*o-_*s*p+n*m*p+d*s*u-n*f*u)*C,t[2]=(a*m*o-_*c*o+_*s*l-n*m*l-a*s*u+n*c*u)*C,t[3]=(d*c*o-a*f*o-d*s*l+n*f*l+a*s*p-n*c*p)*C,t[4]=S*C,t[5]=(h*m*o-g*f*o+g*s*p-e*m*p-h*s*u+e*f*u)*C,t[6]=(g*c*o-r*m*o-g*s*l+e*m*l+r*s*u-e*c*u)*C,t[7]=(r*f*o-h*c*o+h*s*l-e*f*l-r*s*p+e*c*p)*C,t[8]=M*C,t[9]=(g*d*o-h*_*o-g*n*p+e*_*p+h*n*u-e*d*u)*C,t[10]=(r*_*o-g*a*o+g*n*l-e*_*l-r*n*u+e*a*u)*C,t[11]=(h*a*o-r*d*o-h*n*l+e*d*l+r*n*p-e*a*p)*C,t[12]=P*C,t[13]=(h*_*s-g*d*s+g*n*f-e*_*f-h*n*m+e*d*m)*C,t[14]=(g*a*s-r*_*s-g*n*c+e*_*c+r*n*m-e*a*m)*C,t[15]=(r*d*s-h*a*s+h*n*c-e*d*c-r*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,h=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*r,0,l*c-s*a,h*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,h=r+r,d=a+a,f=o*l,p=o*h,g=o*d,_=r*h,m=r*d,u=a*d,w=c*l,S=c*h,M=c*d,P=n.x,T=n.y,C=n.z;return s[0]=(1-(_+u))*P,s[1]=(p+M)*P,s[2]=(g-S)*P,s[3]=0,s[4]=(p-M)*T,s[5]=(1-(f+u))*T,s[6]=(m+w)*T,s[7]=0,s[8]=(g+S)*C,s[9]=(m-w)*C,s[10]=(1-(f+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Qn.set(s[0],s[1],s[2]).length();const r=Qn.set(s[4],s[5],s[6]).length(),a=Qn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],qe.copy(this);const l=1/o,h=1/r,d=1/a;return qe.elements[0]*=l,qe.elements[1]*=l,qe.elements[2]*=l,qe.elements[4]*=h,qe.elements[5]*=h,qe.elements[6]*=h,qe.elements[8]*=d,qe.elements[9]*=d,qe.elements[10]*=d,e.setFromRotationMatrix(qe),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=dn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s);let p,g;if(a===dn)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Ms)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=dn){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(r-o),f=(e+t)*l,p=(n+s)*h;let g,_;if(a===dn)g=(r+o)*d,_=-2*d;else if(a===Ms)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Qn=new I,qe=new Zt,wl=new I(0,0,0),bl=new I(1,1,1),Mn=new I,Ji=new I,Fe=new I,Dr=new Zt,Ir=new Xn;class Qe{constructor(t=0,e=0,n=0,s=Qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ee(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Ee(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ee(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ir.setFromEuler(this),this.setFromQuaternion(Ir,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Qe.DEFAULT_ORDER="XYZ";class Ya{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Tl=0;const Br=new I,ti=new Xn,on=new Zt,Ki=new I,Li=new I,Al=new I,Cl=new Xn,Ur=new I(1,0,0),Fr=new I(0,1,0),kr=new I(0,0,1),Nr={type:"added"},Rl={type:"removed"},ei={type:"childadded",child:null},zs={type:"childremoved",child:null};class Me extends qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tl++}),this.uuid=Si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Me.DEFAULT_UP.clone();const t=new I,e=new Qe,n=new Xn,s=new I(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Zt},normalMatrix:{value:new Vt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=Me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.multiply(ti),this}rotateOnWorldAxis(t,e){return ti.setFromAxisAngle(t,e),this.quaternion.premultiply(ti),this}rotateX(t){return this.rotateOnAxis(Ur,t)}rotateY(t){return this.rotateOnAxis(Fr,t)}rotateZ(t){return this.rotateOnAxis(kr,t)}translateOnAxis(t,e){return Br.copy(t).applyQuaternion(this.quaternion),this.position.add(Br.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ur,t)}translateY(t){return this.translateOnAxis(Fr,t)}translateZ(t){return this.translateOnAxis(kr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ki.copy(t):Ki.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Li.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Li,Ki,this.up):on.lookAt(Ki,Li,this.up),this.quaternion.setFromRotationMatrix(on),s&&(on.extractRotation(s.matrixWorld),ti.setFromRotationMatrix(on),this.quaternion.premultiply(ti.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nr),ei.child=t,this.dispatchEvent(ei),ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Rl),zs.child=t,this.dispatchEvent(zs),zs.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nr),ei.child=t,this.dispatchEvent(ei),ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,t,Al),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Li,Cl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];o(t.shapes,d)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),h=r(t.images),d=r(t.shapes),f=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Me.DEFAULT_UP=new I(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const je=new I,rn=new I,Gs=new I,an=new I,ni=new I,ii=new I,Or=new I,Hs=new I,Vs=new I,Ws=new I,Xs=new re,qs=new re,js=new re;class Ye{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),je.subVectors(t,e),s.cross(je);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){je.subVectors(s,e),rn.subVectors(n,e),Gs.subVectors(t,e);const r=je.dot(je),a=je.dot(rn),c=je.dot(Gs),l=rn.dot(rn),h=rn.dot(Gs),d=r*l-a*a;if(d===0)return o.set(0,0,0),null;const f=1/d,p=(l*c-a*h)*f,g=(r*h-a*c)*f;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,an)===null?!1:an.x>=0&&an.y>=0&&an.x+an.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,an)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,an.x),c.addScaledVector(r,an.y),c.addScaledVector(a,an.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Xs.setScalar(0),qs.setScalar(0),js.setScalar(0),Xs.fromBufferAttribute(t,e),qs.fromBufferAttribute(t,n),js.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xs,o.x),r.addScaledVector(qs,o.y),r.addScaledVector(js,o.z),r}static isFrontFacing(t,e,n,s){return je.subVectors(n,e),rn.subVectors(t,e),je.cross(rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),rn.subVectors(this.a,this.b),je.cross(rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ye.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ye.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ye.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ye.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ye.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ni.subVectors(s,n),ii.subVectors(o,n),Hs.subVectors(t,n);const c=ni.dot(Hs),l=ii.dot(Hs);if(c<=0&&l<=0)return e.copy(n);Vs.subVectors(t,s);const h=ni.dot(Vs),d=ii.dot(Vs);if(h>=0&&d<=h)return e.copy(s);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return r=c/(c-h),e.copy(n).addScaledVector(ni,r);Ws.subVectors(t,o);const p=ni.dot(Ws),g=ii.dot(Ws);if(g>=0&&p<=g)return e.copy(o);const _=p*l-c*g;if(_<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ii,a);const m=h*g-p*d;if(m<=0&&d-h>=0&&p-g>=0)return Or.subVectors(o,s),a=(d-h)/(d-h+(p-g)),e.copy(s).addScaledVector(Or,a);const u=1/(m+_+f);return r=_*u,a=f*u,e.copy(n).addScaledVector(ni,r).addScaledVector(ii,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $a={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function Ys(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class qt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=ir(t,1),e=Ee(e,0,1),n=Ee(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Ys(r,o,t+1/3),this.g=Ys(r,o,t),this.b=Ys(r,o,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=$a[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=un(t.r),this.g=un(t.g),this.b=un(t.b),this}copyLinearToSRGB(t){return this.r=pi(t.r),this.g=pi(t.g),this.b=pi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Jt.fromWorkingColorSpace(be.copy(this),t),Math.round(Ee(be.r*255,0,255))*65536+Math.round(Ee(be.g*255,0,255))*256+Math.round(Ee(be.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(be.copy(this),e);const n=be.r,s=be.g,o=be.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const h=(a+r)/2;if(a===r)c=0,l=0;else{const d=r-a;switch(l=h<=.5?d/(r+a):d/(2-r-a),r){case n:c=(s-o)/d+(s<o?6:0);break;case s:c=(o-n)/d+2;break;case o:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(be.copy(this),e),t.r=be.r,t.g=be.g,t.b=be.b,t}getStyle(t=Ge){Jt.fromWorkingColorSpace(be.copy(this),t);const e=be.r,n=be.g,s=be.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(yn),this.setHSL(yn.h+t,yn.s+e,yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(yn),t.getHSL(Zi);const n=Fi(yn.h,Zi.h,e),s=Fi(yn.s,Zi.s,e),o=Fi(yn.l,Zi.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const be=new qt;qt.NAMES=$a;let Ll=0;class wi extends qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ll++}),this.uuid=Si(),this.name="",this.blending=ui,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=lo,this.blendDst=ho,this.blendEquation=On,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yn,this.stencilZFail=Yn,this.stencilZPass=Yn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ui&&(n.blending=this.blending),this.side!==fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==lo&&(n.blendSrc=this.blendSrc),this.blendDst!==ho&&(n.blendDst=this.blendDst),this.blendEquation!==On&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Nt extends wi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.combine=Ra,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new I,Qi=new Ft;class He{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Er,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Qi.fromBufferAttribute(this,e),Qi.applyMatrix3(t),this.setXY(e,Qi.x,Qi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ci(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ci(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ci(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ci(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ci(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ae(e,this.array),n=Ae(n,this.array),s=Ae(s,this.array),o=Ae(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Er&&(t.usage=this.usage),t}}class Ja extends He{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ka extends He{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class pe extends He{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Pl=0;const ze=new Zt,$s=new Me,si=new I,ke=new Gi,Pi=new Gi,xe=new I;class Le extends qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pl++}),this.uuid=Si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xa(t)?Ka:Ja)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Vt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return $s.lookAt(t),$s.updateMatrix(),this.applyMatrix4($s.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(si).negate(),this.translate(si.x,si.y,si.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new pe(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];ke.setFromBufferAttribute(o),this.morphTargetsRelative?(xe.addVectors(this.boundingBox.min,ke.min),this.boundingBox.expandByPoint(xe),xe.addVectors(this.boundingBox.max,ke.max),this.boundingBox.expandByPoint(xe)):(this.boundingBox.expandByPoint(ke.min),this.boundingBox.expandByPoint(ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){const n=this.boundingSphere.center;if(ke.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Pi.setFromBufferAttribute(a),this.morphTargetsRelative?(xe.addVectors(ke.min,Pi.min),ke.expandByPoint(xe),xe.addVectors(ke.max,Pi.max),ke.expandByPoint(xe)):(ke.expandByPoint(Pi.min),ke.expandByPoint(Pi.max))}ke.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)xe.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(xe));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)xe.fromBufferAttribute(a,l),c&&(si.fromBufferAttribute(t,l),xe.add(si)),s=Math.max(s,n.distanceToSquared(xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new He(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new I,c[R]=new I;const l=new I,h=new I,d=new I,f=new Ft,p=new Ft,g=new Ft,_=new I,m=new I;function u(R,E,y){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,y),f.fromBufferAttribute(o,R),p.fromBufferAttribute(o,E),g.fromBufferAttribute(o,y),h.sub(l),d.sub(l),p.sub(f),g.sub(f);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-p.y).multiplyScalar(L),m.copy(d).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(_),a[E].add(_),a[y].add(_),c[R].add(m),c[E].add(m),c[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,E=w.length;R<E;++R){const y=w[R],L=y.start,O=y.count;for(let z=L,H=L+O;z<H;z+=3)u(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new I,M=new I,P=new I,T=new I;function C(R){P.fromBufferAttribute(s,R),T.copy(P);const E=a[R];S.copy(E),S.sub(P.multiplyScalar(P.dot(E))).normalize(),M.crossVectors(T,E);const L=M.dot(c[R])<0?-1:1;r.setXYZW(R,S.x,S.y,S.z,L)}for(let R=0,E=w.length;R<E;++R){const y=w[R],L=y.start,O=y.count;for(let z=L,H=L+O;z<H;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new He(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new I,o=new I,r=new I,a=new I,c=new I,l=new I,h=new I,d=new I;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),a.add(h),c.add(h),l.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),o.fromBufferAttribute(e,f+1),r.fromBufferAttribute(e,f+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xe.fromBufferAttribute(t,e),xe.normalize(),t.setXYZ(e,xe.x,xe.y,xe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let p=0,g=0;for(let _=0,m=c.length;_<m;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*h;for(let u=0;u<h;u++)f[g++]=l[p++]}return new He(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],p=t(f,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const p=l[d];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],d=o[l];for(let f=0,p=d.length;f<p;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,h=r.length;l<h;l++){const d=r[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zr=new Zt,In=new sr,ts=new Ts,Gr=new I,es=new I,ns=new I,is=new I,Js=new I,ss=new I,Hr=new I,os=new I;class A extends Me{constructor(t=new Le,e=new Nt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ss.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=a[c],d=o[c];h!==0&&(Js.fromBufferAttribute(d,t),r?ss.addScaledVector(Js,h):ss.addScaledVector(Js.sub(e),h))}e.add(ss)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere),ts.applyMatrix4(o),In.copy(t.ray).recast(t.near),!(ts.containsPoint(In.origin)===!1&&(In.intersectSphere(ts,Gr)===null||In.origin.distanceToSquared(Gr)>(t.far-t.near)**2))&&(zr.copy(o).invert(),In.copy(t.ray).applyMatrix4(zr),!(n.boundingBox!==null&&In.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,In)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,f=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=r[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,P=S;M<P;M+=3){const T=a.getX(M),C=a.getX(M+1),R=a.getX(M+2);s=rs(this,u,t,n,l,h,d,T,C,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const w=a.getX(m),S=a.getX(m+1),M=a.getX(m+2);s=rs(this,r,t,n,l,h,d,w,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,_=f.length;g<_;g++){const m=f[g],u=r[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=w,P=S;M<P;M+=3){const T=M,C=M+1,R=M+2;s=rs(this,u,t,n,l,h,d,T,C,R),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,u=_;m<u;m+=3){const w=m,S=m+1,M=m+2;s=rs(this,r,t,n,l,h,d,w,S,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Dl(i,t,e,n,s,o,r,a){let c;if(t.side===Be?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===fn,a),c===null)return null;os.copy(a),os.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(os);return l<e.near||l>e.far?null:{distance:l,point:os.clone(),object:i}}function rs(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,es),i.getVertexPosition(c,ns),i.getVertexPosition(l,is);const h=Dl(i,t,e,n,es,ns,is,Hr);if(h){const d=new I;Ye.getBarycoord(Hr,es,ns,is,d),s&&(h.uv=Ye.getInterpolatedAttribute(s,a,c,l,d,new Ft)),o&&(h.uv1=Ye.getInterpolatedAttribute(o,a,c,l,d,new Ft)),r&&(h.normal=Ye.getInterpolatedAttribute(r,a,c,l,d,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new I,materialIndex:0};Ye.getNormal(es,ns,is,f.normal),h.face=f,h.barycoord=d}return h}class V extends Le{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],h=[],d=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new pe(l,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(d,2));function g(_,m,u,w,S,M,P,T,C,R,E){const y=M/C,L=P/R,O=M/2,z=P/2,H=T/2,$=C+1,q=R+1;let Q=0,G=0;const et=new I;for(let st=0;st<q;st++){const dt=st*L-z;for(let Lt=0;Lt<$;Lt++){const zt=Lt*y-O;et[_]=zt*w,et[m]=dt*S,et[u]=H,l.push(et.x,et.y,et.z),et[_]=0,et[m]=0,et[u]=T>0?1:-1,h.push(et.x,et.y,et.z),d.push(Lt/C),d.push(1-st/R),Q+=1}}for(let st=0;st<R;st++)for(let dt=0;dt<C;dt++){const Lt=f+dt+$*st,zt=f+dt+$*(st+1),Y=f+(dt+1)+$*(st+1),j=f+(dt+1)+$*st;c.push(Lt,zt,j),c.push(zt,Y,j),G+=6}a.addGroup(p,G,E),p+=G,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new V(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function yi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ce(i){const t={};for(let e=0;e<i.length;e++){const n=yi(i[e]);for(const s in n)t[s]=n[s]}return t}function Il(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Za(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Bl={clone:yi,merge:Ce};var Ul=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Rn extends wi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ul,this.fragmentShader=Fl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=Il(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Qa extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=dn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const En=new I,Vr=new Ft,Wr=new Ft;class Ie extends Qa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Mi*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ui*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Mi*2*Math.atan(Math.tan(Ui*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){En.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(En.x,En.y).multiplyScalar(-t/En.z),En.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(En.x,En.y).multiplyScalar(-t/En.z)}getViewSize(t,e){return this.getViewBounds(t,Vr,Wr),e.subVectors(Wr,Vr)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ui*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oi=-90,ri=1;class kl extends Me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ie(oi,ri,t,e);s.layers=this.layers,this.add(s);const o=new Ie(oi,ri,t,e);o.layers=this.layers,this.add(o);const r=new Ie(oi,ri,t,e);r.layers=this.layers,this.add(r);const a=new Ie(oi,ri,t,e);a.layers=this.layers,this.add(a);const c=new Ie(oi,ri,t,e);c.layers=this.layers,this.add(c);const l=new Ie(oi,ri,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ms)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class tc extends Re{constructor(t,e,n,s,o,r,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:gi,super(t,e,n,s,o,r,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nl extends Wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new tc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Te}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new V(5,5,5),o=new Rn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Be,blending:An});o.uniforms.tEquirect.value=e;const r=new A(s,o),a=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Te),new kl(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Ks=new I,Ol=new I,zl=new Vt;class wn{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ks.subVectors(n,e).cross(Ol.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ks),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zl.getNormalMatrix(t),s=this.coplanarPoint(Ks).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Bn=new Ts,as=new I;class or{constructor(t=new wn,e=new wn,n=new wn,s=new wn,o=new wn,r=new wn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=dn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],u=s[12],w=s[13],S=s[14],M=s[15];if(n[0].setComponents(c-o,f-l,m-p,M-u).normalize(),n[1].setComponents(c+o,f+l,m+p,M+u).normalize(),n[2].setComponents(c+r,f+h,m+g,M+w).normalize(),n[3].setComponents(c-r,f-h,m-g,M-w).normalize(),n[4].setComponents(c-a,f-d,m-_,M-S).normalize(),e===dn)n[5].setComponents(c+a,f+d,m+_,M+S).normalize();else if(e===Ms)n[5].setComponents(a,d,_,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bn)}intersectsSprite(t){return Bn.center.set(0,0,0),Bn.radius=.7071067811865476,Bn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(as.x=s.normal.x>0?t.max.x:t.min.x,as.y=s.normal.y>0?t.max.y:t.min.y,as.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(as)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function ec(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Gl(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<d.length;p++){const g=d[f],_=d[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,d[f]=_)}d.length=f+1;for(let p=0,g=d.length;p<g;p++){const _=d[p];i.bufferSubData(l,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class ue extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,p=[],g=[],_=[],m=[];for(let u=0;u<h;u++){const w=u*f-r;for(let S=0;S<l;S++){const M=S*d-o;g.push(M,-w,0),_.push(0,0,1),m.push(S/a),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let w=0;w<a;w++){const S=w+l*u,M=w+l*(u+1),P=w+1+l*(u+1),T=w+1+l*u;p.push(S,M,T),p.push(M,P,T)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ue(t.width,t.height,t.widthSegments,t.heightSegments)}}var Hl=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vl=`#ifdef USE_ALPHAHASH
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
#endif`,Wl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xl=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ql=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yl=`#ifdef USE_AOMAP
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
#endif`,$l=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jl=`#ifdef USE_BATCHING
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
#endif`,Kl=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ql=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,th=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eh=`#ifdef USE_IRIDESCENCE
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
#endif`,nh=`#ifdef USE_BUMPMAP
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
#endif`,ih=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ah=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ch=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,dh=`#define PI 3.141592653589793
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
} // validated`,uh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fh=`vec3 transformedNormal = objectNormal;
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
#endif`,ph=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_h=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vh="gl_FragColor = linearToOutputTexel( gl_FragColor );",xh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mh=`#ifdef USE_ENVMAP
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
#endif`,yh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eh=`#ifdef USE_ENVMAP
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
#endif`,Sh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wh=`#ifdef USE_ENVMAP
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
#endif`,bh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Th=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ah=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ch=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rh=`#ifdef USE_GRADIENTMAP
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
}`,Lh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ph=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ih=`uniform bool receiveShadow;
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
#endif`,Bh=`#ifdef USE_ENVMAP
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
#endif`,Uh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Fh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Oh=`PhysicalMaterial material;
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
#endif`,zh=`struct PhysicalMaterial {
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
}`,Gh=`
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
#endif`,Hh=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vh=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wh=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xh=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qh=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jh=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yh=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$h=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jh=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kh=`#if defined( USE_POINTS_UV )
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
#endif`,Zh=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qh=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,td=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ed=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,id=`#ifdef USE_MORPHTARGETS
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
#endif`,sd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,od=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ld=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,hd=`#ifdef USE_NORMALMAP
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
#endif`,dd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,md=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Md=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ed=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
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
#endif`,wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Td=`float getShadowMask() {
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
}`,Ad=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cd=`#ifdef USE_SKINNING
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
#endif`,Rd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ld=`#ifdef USE_SKINNING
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
#endif`,Pd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Dd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ud=`#ifdef USE_TRANSMISSION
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
#endif`,Fd=`#ifdef USE_TRANSMISSION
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
#endif`,kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Od=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hd=`uniform sampler2D t2D;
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jd=`#include <common>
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
}`,Yd=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,$d=`#define DISTANCE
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
}`,Jd=`#define DISTANCE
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
}`,Kd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qd=`uniform float scale;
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
}`,tu=`uniform vec3 diffuse;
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
}`,eu=`#include <common>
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
}`,nu=`uniform vec3 diffuse;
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
}`,iu=`#define LAMBERT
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
}`,su=`#define LAMBERT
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
}`,ou=`#define MATCAP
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
}`,ru=`#define MATCAP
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
}`,au=`#define NORMAL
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
}`,cu=`#define NORMAL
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
}`,lu=`#define PHONG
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
}`,hu=`#define PHONG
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
}`,du=`#define STANDARD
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
}`,uu=`#define STANDARD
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
}`,fu=`#define TOON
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
}`,pu=`#define TOON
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
}`,mu=`uniform float size;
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
}`,gu=`uniform vec3 diffuse;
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
}`,_u=`#include <common>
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
}`,vu=`uniform vec3 color;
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
}`,xu=`uniform float rotation;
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
}`,Mu=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Hl,alphahash_pars_fragment:Vl,alphamap_fragment:Wl,alphamap_pars_fragment:Xl,alphatest_fragment:ql,alphatest_pars_fragment:jl,aomap_fragment:Yl,aomap_pars_fragment:$l,batching_pars_vertex:Jl,batching_vertex:Kl,begin_vertex:Zl,beginnormal_vertex:Ql,bsdfs:th,iridescence_fragment:eh,bumpmap_pars_fragment:nh,clipping_planes_fragment:ih,clipping_planes_pars_fragment:sh,clipping_planes_pars_vertex:oh,clipping_planes_vertex:rh,color_fragment:ah,color_pars_fragment:ch,color_pars_vertex:lh,color_vertex:hh,common:dh,cube_uv_reflection_fragment:uh,defaultnormal_vertex:fh,displacementmap_pars_vertex:ph,displacementmap_vertex:mh,emissivemap_fragment:gh,emissivemap_pars_fragment:_h,colorspace_fragment:vh,colorspace_pars_fragment:xh,envmap_fragment:Mh,envmap_common_pars_fragment:yh,envmap_pars_fragment:Eh,envmap_pars_vertex:Sh,envmap_physical_pars_fragment:Bh,envmap_vertex:wh,fog_vertex:bh,fog_pars_vertex:Th,fog_fragment:Ah,fog_pars_fragment:Ch,gradientmap_pars_fragment:Rh,lightmap_pars_fragment:Lh,lights_lambert_fragment:Ph,lights_lambert_pars_fragment:Dh,lights_pars_begin:Ih,lights_toon_fragment:Uh,lights_toon_pars_fragment:Fh,lights_phong_fragment:kh,lights_phong_pars_fragment:Nh,lights_physical_fragment:Oh,lights_physical_pars_fragment:zh,lights_fragment_begin:Gh,lights_fragment_maps:Hh,lights_fragment_end:Vh,logdepthbuf_fragment:Wh,logdepthbuf_pars_fragment:Xh,logdepthbuf_pars_vertex:qh,logdepthbuf_vertex:jh,map_fragment:Yh,map_pars_fragment:$h,map_particle_fragment:Jh,map_particle_pars_fragment:Kh,metalnessmap_fragment:Zh,metalnessmap_pars_fragment:Qh,morphinstance_vertex:td,morphcolor_vertex:ed,morphnormal_vertex:nd,morphtarget_pars_vertex:id,morphtarget_vertex:sd,normal_fragment_begin:od,normal_fragment_maps:rd,normal_pars_fragment:ad,normal_pars_vertex:cd,normal_vertex:ld,normalmap_pars_fragment:hd,clearcoat_normal_fragment_begin:dd,clearcoat_normal_fragment_maps:ud,clearcoat_pars_fragment:fd,iridescence_pars_fragment:pd,opaque_fragment:md,packing:gd,premultiplied_alpha_fragment:_d,project_vertex:vd,dithering_fragment:xd,dithering_pars_fragment:Md,roughnessmap_fragment:yd,roughnessmap_pars_fragment:Ed,shadowmap_pars_fragment:Sd,shadowmap_pars_vertex:wd,shadowmap_vertex:bd,shadowmask_pars_fragment:Td,skinbase_vertex:Ad,skinning_pars_vertex:Cd,skinning_vertex:Rd,skinnormal_vertex:Ld,specularmap_fragment:Pd,specularmap_pars_fragment:Dd,tonemapping_fragment:Id,tonemapping_pars_fragment:Bd,transmission_fragment:Ud,transmission_pars_fragment:Fd,uv_pars_fragment:kd,uv_pars_vertex:Nd,uv_vertex:Od,worldpos_vertex:zd,background_vert:Gd,background_frag:Hd,backgroundCube_vert:Vd,backgroundCube_frag:Wd,cube_vert:Xd,cube_frag:qd,depth_vert:jd,depth_frag:Yd,distanceRGBA_vert:$d,distanceRGBA_frag:Jd,equirect_vert:Kd,equirect_frag:Zd,linedashed_vert:Qd,linedashed_frag:tu,meshbasic_vert:eu,meshbasic_frag:nu,meshlambert_vert:iu,meshlambert_frag:su,meshmatcap_vert:ou,meshmatcap_frag:ru,meshnormal_vert:au,meshnormal_frag:cu,meshphong_vert:lu,meshphong_frag:hu,meshphysical_vert:du,meshphysical_frag:uu,meshtoon_vert:fu,meshtoon_frag:pu,points_vert:mu,points_frag:gu,shadow_vert:_u,shadow_frag:vu,sprite_vert:xu,sprite_frag:Mu},ht={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Ze={basic:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ce([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ce([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ce([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new qt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ce([ht.points,ht.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ce([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ce([ht.common,ht.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ce([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ce([ht.sprite,ht.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ce([ht.common,ht.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ce([ht.lights,ht.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Ze.physical={uniforms:Ce([Ze.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const cs={r:0,b:0,g:0},Un=new Qe,yu=new Zt;function Eu(i,t,e,n,s,o,r){const a=new qt(0);let c=o===!0?0:1,l,h,d=null,f=0,p=null;function g(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?e:t).get(S)),S}function _(w){let S=!1;const M=g(w);M===null?u(a,c):M&&M.isColor&&(u(M,1),S=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,r):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===ws)?(h===void 0&&(h=new A(new V(1,1,1),new Rn({name:"BackgroundCubeMaterial",uniforms:yi(Ze.backgroundCube.uniforms),vertexShader:Ze.backgroundCube.vertexShader,fragmentShader:Ze.backgroundCube.fragmentShader,side:Be,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Un.copy(S.backgroundRotation),Un.x*=-1,Un.y*=-1,Un.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Un.y*=-1,Un.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yu.makeRotationFromEuler(Un)),h.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,(d!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new A(new ue(2,2),new Rn({name:"BackgroundMaterial",uniforms:yi(Ze.background.uniforms),vertexShader:Ze.background.vertexShader,fragmentShader:Ze.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(M.colorSpace)!==se,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||f!==M.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,d=M,f=M.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function u(w,S){w.getRGB(cs,Za(i)),n.buffers.color.setClear(cs.r,cs.g,cs.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),c=S,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,u(a,c)},render:_,addToRenderList:m}}function Su(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let o=s,r=!1;function a(y,L,O,z,H){let $=!1;const q=d(z,O,L);o!==q&&(o=q,l(o.object)),$=p(y,z,O,H),$&&g(y,z,O,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),($||r)&&(r=!1,M(y,L,O,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return i.createVertexArray()}function l(y){return i.bindVertexArray(y)}function h(y){return i.deleteVertexArray(y)}function d(y,L,O){const z=O.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let $=H[L.id];$===void 0&&($={},H[L.id]=$);let q=$[z];return q===void 0&&(q=f(c()),$[z]=q),q}function f(y){const L=[],O=[],z=[];for(let H=0;H<e;H++)L[H]=0,O[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:z,object:y,attributes:{},index:null}}function p(y,L,O,z){const H=o.attributes,$=L.attributes;let q=0;const Q=O.getAttributes();for(const G in Q)if(Q[G].location>=0){const st=H[G];let dt=$[G];if(dt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(dt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(dt=y.instanceColor)),st===void 0||st.attribute!==dt||dt&&st.data!==dt.data)return!0;q++}return o.attributesNum!==q||o.index!==z}function g(y,L,O,z){const H={},$=L.attributes;let q=0;const Q=O.getAttributes();for(const G in Q)if(Q[G].location>=0){let st=$[G];st===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(st=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(st=y.instanceColor));const dt={};dt.attribute=st,st&&st.data&&(dt.data=st.data),H[G]=dt,q++}o.attributes=H,o.attributesNum=q,o.index=z}function _(){const y=o.newAttributes;for(let L=0,O=y.length;L<O;L++)y[L]=0}function m(y){u(y,0)}function u(y,L){const O=o.newAttributes,z=o.enabledAttributes,H=o.attributeDivisors;O[y]=1,z[y]===0&&(i.enableVertexAttribArray(y),z[y]=1),H[y]!==L&&(i.vertexAttribDivisor(y,L),H[y]=L)}function w(){const y=o.newAttributes,L=o.enabledAttributes;for(let O=0,z=L.length;O<z;O++)L[O]!==y[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function S(y,L,O,z,H,$,q){q===!0?i.vertexAttribIPointer(y,L,O,H,$):i.vertexAttribPointer(y,L,O,z,H,$)}function M(y,L,O,z){_();const H=z.attributes,$=O.getAttributes(),q=L.defaultAttributeValues;for(const Q in $){const G=$[Q];if(G.location>=0){let et=H[Q];if(et===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(et=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(et=y.instanceColor)),et!==void 0){const st=et.normalized,dt=et.itemSize,Lt=t.get(et);if(Lt===void 0)continue;const zt=Lt.buffer,Y=Lt.type,j=Lt.bytesPerElement,ot=Y===i.INT||Y===i.UNSIGNED_INT||et.gpuType===Ko;if(et.isInterleavedBufferAttribute){const tt=et.data,ut=tt.stride,St=et.offset;if(tt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<G.locationSize;Bt++)u(G.location+Bt,tt.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Bt=0;Bt<G.locationSize;Bt++)m(G.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let Bt=0;Bt<G.locationSize;Bt++)S(G.location+Bt,dt/G.locationSize,Y,st,ut*j,(St+dt/G.locationSize*Bt)*j,ot)}else{if(et.isInstancedBufferAttribute){for(let tt=0;tt<G.locationSize;tt++)u(G.location+tt,et.meshPerAttribute);y.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let tt=0;tt<G.locationSize;tt++)m(G.location+tt);i.bindBuffer(i.ARRAY_BUFFER,zt);for(let tt=0;tt<G.locationSize;tt++)S(G.location+tt,dt/G.locationSize,Y,st,dt*j,dt/G.locationSize*tt*j,ot)}}else if(q!==void 0){const st=q[Q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}w()}function P(){R();for(const y in n){const L=n[y];for(const O in L){const z=L[O];for(const H in z)h(z[H].object),delete z[H];delete L[O]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const L=n[y.id];for(const O in L){const z=L[O];for(const H in z)h(z[H].object),delete z[H];delete L[O]}delete n[y.id]}function C(y){for(const L in n){const O=n[L];if(O[y.id]===void 0)continue;const z=O[y.id];for(const H in z)h(z[H].object),delete z[H];delete O[y.id]}}function R(){E(),r=!0,o!==s&&(o=s,l(o.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:E,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:w}}function wu(i,t,e){let n;function s(l){n=l}function o(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function r(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let p=0;for(let g=0;g<d;g++)p+=h[g];e.update(p,n,1)}function c(l,h,d,f){if(d===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)r(l[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bu(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==$e&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const R=C===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==pn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hn&&!R)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:P,maxSamples:T}}function Tu(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new wn,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const p=d.length!==0||f||n!==0||s;return s=f,n=d.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,p){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,u=i.get(d);if(!s||g===null||g.length===0||o&&!m)o?h(null):l();else{const w=o?0:n,S=w*4;let M=u.clippingState||null;c.value=M,M=h(g,f,S,p);for(let P=0;P!==S;++P)M[P]=e[P];u.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,p,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const u=p+_*4,w=f.matrixWorldInverse;a.getNormalMatrix(w),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,M=p;S!==_;++S,M+=4)r.copy(d[S]).applyMatrix4(w,a),r.normal.toArray(m,M),m[M+3]=r.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Au(i){let t=new WeakMap;function e(r,a){return a===xo?r.mapping=gi:a===Mo&&(r.mapping=_i),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===xo||a===Mo)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Nl(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Cu extends Qa{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const hi=4,Xr=[.125,.215,.35,.446,.526,.582],zn=20,Zs=new Cu,qr=new qt;let Qs=null,to=0,eo=0,no=!1;const Nn=(1+Math.sqrt(5))/2,ai=1/Nn,jr=[new I(-Nn,ai,0),new I(Nn,ai,0),new I(-ai,0,Nn),new I(ai,0,Nn),new I(0,Nn,-ai),new I(0,Nn,ai),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)];class Yr{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qs=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kr(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jr(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qs,to,eo),this._renderer.xr.enabled=no,t.scissorTest=!1,ls(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gi||t.mapping===_i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qs=this._renderer.getRenderTarget(),to=this._renderer.getActiveCubeFace(),eo=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Te,minFilter:Te,generateMipmaps:!1,type:zi,format:$e,colorSpace:Ei,depthBuffer:!1},s=$r(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$r(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ru(o)),this._blurMaterial=Lu(o,t,e)}return s}_compileMaterial(t){const e=new A(this._lodPlanes[0],t);this._renderer.compile(e,Zs)}_sceneToCubeUV(t,e,n,s){const a=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(qr),h.toneMapping=Cn,h.autoClear=!1;const p=new Nt({name:"PMREM.Background",side:Be,depthWrite:!1,depthTest:!1}),g=new A(new V,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(qr),_=!0);for(let u=0;u<6;u++){const w=u%3;w===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):w===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));const S=this._cubeSize;ls(s,w*S,u>2?S:0,S,S),h.setRenderTarget(s),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===gi||t.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kr()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jr());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new A(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ls(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Zs)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=jr[(s-o-1)%jr.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new A(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*zn-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):zn;m>zn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${zn}`);const u=[];let w=0;for(let C=0;C<zn;++C){const R=C/_,E=Math.exp(-R*R/2);u.push(E),C===0?w+=E:C<m&&(w+=2*E)}for(let C=0;C<u.length;C++)u[C]=u[C]/w;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=r==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;const M=this._sizeLods[s],P=3*M*(s>S-hi?s-S+hi:0),T=4*(this._cubeSize-M);ls(e,P,T,3*M,2*M),c.setRenderTarget(e),c.render(d,Zs)}}function Ru(i){const t=[],e=[],n=[];let s=i;const o=i-hi+1+Xr.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-hi?c=Xr[r-i+hi-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],p=6,g=6,_=3,m=2,u=1,w=new Float32Array(_*g*p),S=new Float32Array(m*g*p),M=new Float32Array(u*g*p);for(let T=0;T<p;T++){const C=T%3*2/3-1,R=T>2?0:-1,E=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];w.set(E,_*g*T),S.set(f,m*g*T);const y=[T,T,T,T,T,T];M.set(y,u*g*T)}const P=new Le;P.setAttribute("position",new He(w,_)),P.setAttribute("uv",new He(S,m)),P.setAttribute("faceIndex",new He(M,u)),t.push(P),s>hi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $r(i,t,e){const n=new Wn(i,t,e);return n.texture.mapping=ws,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ls(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Lu(i,t,e){const n=new Float32Array(zn),s=new I(0,1,0);return new Rn({name:"SphericalGaussianBlur",defines:{n:zn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rr(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Jr(){return new Rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rr(),fragmentShader:`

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
		`,blending:An,depthTest:!1,depthWrite:!1})}function Kr(){return new Rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:An,depthTest:!1,depthWrite:!1})}function rr(){return`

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
	`}function Pu(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===xo||c===Mo,h=c===gi||c===_i;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new Yr(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const p=a.image;return l&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Yr(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Du(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ii("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Iu(i,t,e,n){const s={},o=new WeakMap;function r(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,u=_.length;m<u;m++)t.remove(_[m])}f.removeEventListener("dispose",r),delete s[f.id];const p=o.get(f);p&&(t.remove(p),o.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",r),s[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=d.morphAttributes;for(const g in p){const _=p[g];for(let m=0,u=_.length;m<u;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(d){const f=[],p=d.index,g=d.attributes.position;let _=0;if(p!==null){const w=p.array;_=p.version;for(let S=0,M=w.length;S<M;S+=3){const P=w[S+0],T=w[S+1],C=w[S+2];f.push(P,T,T,C,C,P)}}else if(g!==void 0){const w=g.array;_=g.version;for(let S=0,M=w.length/3-1;S<M;S+=3){const P=S+0,T=S+1,C=S+2;f.push(P,T,T,C,C,P)}}else return;const m=new(Xa(f)?Ka:Ja)(f,1);m.version=_;const u=o.get(d);u&&t.remove(u),o.set(d,m)}function h(d){const f=o.get(d);if(f){const p=d.index;p!==null&&f.version<p.version&&l(d)}else l(d);return o.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Bu(i,t,e){let n;function s(f){n=f}let o,r;function a(f){o=f.type,r=f.bytesPerElement}function c(f,p){i.drawElements(n,p,o,f*r),e.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,o,f*r,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,f,0,g);let m=0;for(let u=0;u<g;u++)m+=p[u];e.update(m,n,1)}function d(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)l(f[u]/r,p[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,f,0,_,0,g);let u=0;for(let w=0;w<g;w++)u+=p[w]*_[w];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Uu(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fu(i,t,e){const n=new WeakMap,s=new re;function o(r,a,c){const l=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;f!==void 0&&f.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],w=a.morphAttributes.normal||[],S=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let P=a.attributes.position.count*M,T=1;P>t.maxTextureSize&&(T=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const C=new Float32Array(P*T*4*d),R=new ja(C,P,T,d);R.type=hn,R.needsUpdate=!0;const E=M*4;for(let L=0;L<d;L++){const O=u[L],z=w[L],H=S[L],$=P*T*4*L;for(let q=0;q<O.count;q++){const Q=q*E;g===!0&&(s.fromBufferAttribute(O,q),C[$+Q+0]=s.x,C[$+Q+1]=s.y,C[$+Q+2]=s.z,C[$+Q+3]=0),_===!0&&(s.fromBufferAttribute(z,q),C[$+Q+4]=s.x,C[$+Q+5]=s.y,C[$+Q+6]=s.z,C[$+Q+7]=0),m===!0&&(s.fromBufferAttribute(H,q),C[$+Q+8]=s.x,C[$+Q+9]=s.y,C[$+Q+10]=s.z,C[$+Q+11]=H.itemSize===4?s.w:1)}}f={count:d,texture:R,size:new Ft(P,T)},n.set(a,f),a.addEventListener("dispose",y)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:o}}function ku(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class nc extends Re{constructor(t,e,n,s,o,r,a,c,l,h=fi){if(h!==fi&&h!==xi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fi&&(n=Vn),n===void 0&&h===xi&&(n=vi),super(null,s,o,r,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Je,this.minFilter=c!==void 0?c:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ic=new Re,Zr=new nc(1,1),sc=new ja,oc=new El,rc=new tc,Qr=[],ta=[],ea=new Float32Array(16),na=new Float32Array(9),ia=new Float32Array(4);function bi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Qr[s];if(o===void 0&&(o=new Float32Array(s),Qr[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function As(i,t){let e=ta[t];e===void 0&&(e=new Int32Array(t),ta[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nu(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ou(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),ve(e,t)}}function zu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),ve(e,t)}}function Gu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),ve(e,t)}}function Hu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;ia.set(n),i.uniformMatrix2fv(this.addr,!1,ia),ve(e,n)}}function Vu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;na.set(n),i.uniformMatrix3fv(this.addr,!1,na),ve(e,n)}}function Wu(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(_e(e,n))return;ea.set(n),i.uniformMatrix4fv(this.addr,!1,ea),ve(e,n)}}function Xu(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),ve(e,t)}}function ju(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),ve(e,t)}}function Yu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),ve(e,t)}}function $u(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ju(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),ve(e,t)}}function Ku(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),ve(e,t)}}function Zu(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),ve(e,t)}}function Qu(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Zr.compareFunction=Va,o=Zr):o=ic,e.setTexture2D(t||o,s)}function tf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||oc,s)}function ef(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||rc,s)}function nf(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||sc,s)}function sf(i){switch(i){case 5126:return Nu;case 35664:return Ou;case 35665:return zu;case 35666:return Gu;case 35674:return Hu;case 35675:return Vu;case 35676:return Wu;case 5124:case 35670:return Xu;case 35667:case 35671:return qu;case 35668:case 35672:return ju;case 35669:case 35673:return Yu;case 5125:return $u;case 36294:return Ju;case 36295:return Ku;case 36296:return Zu;case 35678:case 36198:case 36298:case 36306:case 35682:return Qu;case 35679:case 36299:case 36307:return tf;case 35680:case 36300:case 36308:case 36293:return ef;case 36289:case 36303:case 36311:case 36292:return nf}}function of(i,t){i.uniform1fv(this.addr,t)}function rf(i,t){const e=bi(t,this.size,2);i.uniform2fv(this.addr,e)}function af(i,t){const e=bi(t,this.size,3);i.uniform3fv(this.addr,e)}function cf(i,t){const e=bi(t,this.size,4);i.uniform4fv(this.addr,e)}function lf(i,t){const e=bi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function hf(i,t){const e=bi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function df(i,t){const e=bi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function uf(i,t){i.uniform1iv(this.addr,t)}function ff(i,t){i.uniform2iv(this.addr,t)}function pf(i,t){i.uniform3iv(this.addr,t)}function mf(i,t){i.uniform4iv(this.addr,t)}function gf(i,t){i.uniform1uiv(this.addr,t)}function _f(i,t){i.uniform2uiv(this.addr,t)}function vf(i,t){i.uniform3uiv(this.addr,t)}function xf(i,t){i.uniform4uiv(this.addr,t)}function Mf(i,t,e){const n=this.cache,s=t.length,o=As(e,s);_e(n,o)||(i.uniform1iv(this.addr,o),ve(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||ic,o[r])}function yf(i,t,e){const n=this.cache,s=t.length,o=As(e,s);_e(n,o)||(i.uniform1iv(this.addr,o),ve(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||oc,o[r])}function Ef(i,t,e){const n=this.cache,s=t.length,o=As(e,s);_e(n,o)||(i.uniform1iv(this.addr,o),ve(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||rc,o[r])}function Sf(i,t,e){const n=this.cache,s=t.length,o=As(e,s);_e(n,o)||(i.uniform1iv(this.addr,o),ve(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||sc,o[r])}function wf(i){switch(i){case 5126:return of;case 35664:return rf;case 35665:return af;case 35666:return cf;case 35674:return lf;case 35675:return hf;case 35676:return df;case 5124:case 35670:return uf;case 35667:case 35671:return ff;case 35668:case 35672:return pf;case 35669:case 35673:return mf;case 5125:return gf;case 36294:return _f;case 36295:return vf;case 36296:return xf;case 35678:case 36198:case 36298:case 36306:case 35682:return Mf;case 35679:case 36299:case 36307:return yf;case 35680:case 36300:case 36308:case 36293:return Ef;case 36289:case 36303:case 36311:case 36292:return Sf}}class bf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sf(e.type)}}class Tf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=wf(e.type)}}class Af{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const io=/(\w+)(\])?(\[|\.)?/g;function sa(i,t){i.seq.push(t),i.map[t.id]=t}function Cf(i,t,e){const n=i.name,s=n.length;for(io.lastIndex=0;;){const o=io.exec(n),r=io.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){sa(e,l===void 0?new bf(a,i,t):new Tf(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Af(a),sa(e,d)),e=d}}}class xs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Cf(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function oa(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Rf=37297;let Lf=0;function Pf(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const ra=new Vt;function Df(i){Jt._getMatrix(ra,Jt.workingColorSpace,i);const t=`mat3( ${ra.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case bs:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function aa(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Pf(i.getShaderSource(t),r)}else return s}function If(i,t){const e=Df(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Bf(i,t){let e;switch(t){case Uc:e="Linear";break;case Fc:e="Reinhard";break;case kc:e="Cineon";break;case La:e="ACESFilmic";break;case Oc:e="AgX";break;case zc:e="Neutral";break;case Nc:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hs=new I;function Uf(){Jt.getLuminanceCoefficients(hs);const i=hs.x.toFixed(4),t=hs.y.toFixed(4),e=hs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ff(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function kf(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nf(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Bi(i){return i!==""}function ca(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function la(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Of=/^[ \t]*#include +<([\w\d./]+)>/gm;function Yo(i){return i.replace(Of,Gf)}const zf=new Map;function Gf(i,t){let e=Xt[t];if(e===void 0){const n=zf.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Yo(e)}const Hf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ha(i){return i.replace(Hf,Vf)}function Vf(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function da(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Wf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Aa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ca?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Xf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gi:case _i:t="ENVMAP_TYPE_CUBE";break;case ws:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _i:t="ENVMAP_MODE_REFRACTION";break}return t}function jf(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ra:t="ENVMAP_BLENDING_MULTIPLY";break;case Ic:t="ENVMAP_BLENDING_MIX";break;case Bc:t="ENVMAP_BLENDING_ADD";break}return t}function Yf(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function $f(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Wf(e),l=Xf(e),h=qf(e),d=jf(e),f=Yf(e),p=Ff(e),g=kf(o),_=s.createProgram();let m,u,w=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bi).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bi).join(`
`),u.length>0&&(u+=`
`)):(m=[da(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),u=[da(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Cn?"#define TONE_MAPPING":"",e.toneMapping!==Cn?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Cn?Bf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,If("linearToOutputTexel",e.outputColorSpace),Uf(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bi).join(`
`)),r=Yo(r),r=ca(r,e),r=la(r,e),a=Yo(a),a=ca(a,e),a=la(a,e),r=ha(r),a=ha(a),e.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",e.glslVersion===Sr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Sr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=w+m+r,M=w+u+a,P=oa(s,s.VERTEX_SHADER,S),T=oa(s,s.FRAGMENT_SHADER,M);s.attachShader(_,P),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(L){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(P).trim(),H=s.getShaderInfoLog(T).trim();let $=!0,q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,T);else{const Q=aa(s,P,"vertex"),G=aa(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+O+`
`+Q+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(z===""||H==="")&&(q=!1);q&&(L.diagnostics={runnable:$,programLog:O,vertexShader:{log:z,prefix:m},fragmentShader:{log:H,prefix:u}})}s.deleteShader(P),s.deleteShader(T),R=new xs(s,_),E=Nf(s,_)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Rf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Lf++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let Jf=0;class Kf{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zf(t),e.set(t,n)),n}}class Zf{constructor(t){this.id=Jf++,this.code=t,this.usedTimes=0}}function Qf(i,t,e,n,s,o,r){const a=new Ya,c=new Kf,l=new Set,h=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,y,L,O,z){const H=O.fog,$=z.geometry,q=E.isMeshStandardMaterial?O.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),G=Q&&Q.mapping===ws?Q.image.height:null,et=g[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));const st=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,dt=st!==void 0?st.length:0;let Lt=0;$.morphAttributes.position!==void 0&&(Lt=1),$.morphAttributes.normal!==void 0&&(Lt=2),$.morphAttributes.color!==void 0&&(Lt=3);let zt,Y,j,ot;if(et){const ie=Ze[et];zt=ie.vertexShader,Y=ie.fragmentShader}else zt=E.vertexShader,Y=E.fragmentShader,c.update(E),j=c.getVertexShaderID(E),ot=c.getFragmentShaderID(E);const tt=i.getRenderTarget(),ut=i.state.buffers.depth.getReversed(),St=z.isInstancedMesh===!0,Bt=z.isBatchedMesh===!0,Dt=!!E.map,Pt=!!E.matcap,jt=!!Q,B=!!E.aoMap,Qt=!!E.lightMap,wt=!!E.bumpMap,Ut=!!E.normalMap,Et=!!E.displacementMap,te=!!E.emissiveMap,D=!!E.metalnessMap,x=!!E.roughnessMap,v=E.anisotropy>0,F=E.clearcoat>0,K=E.dispersion>0,nt=E.iridescence>0,Z=E.sheen>0,xt=E.transmission>0,lt=v&&!!E.anisotropyMap,pt=F&&!!E.clearcoatMap,Yt=F&&!!E.clearcoatNormalMap,rt=F&&!!E.clearcoatRoughnessMap,vt=nt&&!!E.iridescenceMap,It=nt&&!!E.iridescenceThicknessMap,kt=Z&&!!E.sheenColorMap,Mt=Z&&!!E.sheenRoughnessMap,$t=!!E.specularMap,Wt=!!E.specularColorMap,ae=!!E.specularIntensityMap,U=xt&&!!E.transmissionMap,ft=xt&&!!E.thicknessMap,J=!!E.gradientMap,it=!!E.alphaMap,_t=E.alphaTest>0,mt=!!E.alphaHash,Gt=!!E.extensions;let de=Cn;E.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(de=i.toneMapping);const Se={shaderID:et,shaderType:E.type,shaderName:E.name,vertexShader:zt,fragmentShader:Y,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:Bt,batchingColor:Bt&&z._colorsTexture!==null,instancing:St,instancingColor:St&&z.instanceColor!==null,instancingMorph:St&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:tt===null?i.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Ei,alphaToCoverage:!!E.alphaToCoverage,map:Dt,matcap:Pt,envMap:jt,envMapMode:jt&&Q.mapping,envMapCubeUVHeight:G,aoMap:B,lightMap:Qt,bumpMap:wt,normalMap:Ut,displacementMap:f&&Et,emissiveMap:te,normalMapObjectSpace:Ut&&E.normalMapType===Wc,normalMapTangentSpace:Ut&&E.normalMapType===Ha,metalnessMap:D,roughnessMap:x,anisotropy:v,anisotropyMap:lt,clearcoat:F,clearcoatMap:pt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:rt,dispersion:K,iridescence:nt,iridescenceMap:vt,iridescenceThicknessMap:It,sheen:Z,sheenColorMap:kt,sheenRoughnessMap:Mt,specularMap:$t,specularColorMap:Wt,specularIntensityMap:ae,transmission:xt,transmissionMap:U,thicknessMap:ft,gradientMap:J,opaque:E.transparent===!1&&E.blending===ui&&E.alphaToCoverage===!1,alphaMap:it,alphaTest:_t,alphaHash:mt,combine:E.combine,mapUv:Dt&&_(E.map.channel),aoMapUv:B&&_(E.aoMap.channel),lightMapUv:Qt&&_(E.lightMap.channel),bumpMapUv:wt&&_(E.bumpMap.channel),normalMapUv:Ut&&_(E.normalMap.channel),displacementMapUv:Et&&_(E.displacementMap.channel),emissiveMapUv:te&&_(E.emissiveMap.channel),metalnessMapUv:D&&_(E.metalnessMap.channel),roughnessMapUv:x&&_(E.roughnessMap.channel),anisotropyMapUv:lt&&_(E.anisotropyMap.channel),clearcoatMapUv:pt&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:It&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(E.sheenRoughnessMap.channel),specularMapUv:$t&&_(E.specularMap.channel),specularColorMapUv:Wt&&_(E.specularColorMap.channel),specularIntensityMapUv:ae&&_(E.specularIntensityMap.channel),transmissionMapUv:U&&_(E.transmissionMap.channel),thicknessMapUv:ft&&_(E.thicknessMap.channel),alphaMapUv:it&&_(E.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ut||v),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!$.attributes.uv&&(Dt||it),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ut,skinning:z.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:Lt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:Dt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===se,decodeVideoTextureEmissive:te&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===se,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===ln,flipSided:E.side===Be,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Gt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&E.extensions.multiDraw===!0||Bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function u(E){const y=[];if(E.shaderID?y.push(E.shaderID):(y.push(E.customVertexShaderID),y.push(E.customFragmentShaderID)),E.defines!==void 0)for(const L in E.defines)y.push(L),y.push(E.defines[L]);return E.isRawShaderMaterial===!1&&(w(y,E),S(y,E),y.push(i.outputColorSpace)),y.push(E.customProgramCacheKey),y.join()}function w(E,y){E.push(y.precision),E.push(y.outputColorSpace),E.push(y.envMapMode),E.push(y.envMapCubeUVHeight),E.push(y.mapUv),E.push(y.alphaMapUv),E.push(y.lightMapUv),E.push(y.aoMapUv),E.push(y.bumpMapUv),E.push(y.normalMapUv),E.push(y.displacementMapUv),E.push(y.emissiveMapUv),E.push(y.metalnessMapUv),E.push(y.roughnessMapUv),E.push(y.anisotropyMapUv),E.push(y.clearcoatMapUv),E.push(y.clearcoatNormalMapUv),E.push(y.clearcoatRoughnessMapUv),E.push(y.iridescenceMapUv),E.push(y.iridescenceThicknessMapUv),E.push(y.sheenColorMapUv),E.push(y.sheenRoughnessMapUv),E.push(y.specularMapUv),E.push(y.specularColorMapUv),E.push(y.specularIntensityMapUv),E.push(y.transmissionMapUv),E.push(y.thicknessMapUv),E.push(y.combine),E.push(y.fogExp2),E.push(y.sizeAttenuation),E.push(y.morphTargetsCount),E.push(y.morphAttributeCount),E.push(y.numDirLights),E.push(y.numPointLights),E.push(y.numSpotLights),E.push(y.numSpotLightMaps),E.push(y.numHemiLights),E.push(y.numRectAreaLights),E.push(y.numDirLightShadows),E.push(y.numPointLightShadows),E.push(y.numSpotLightShadows),E.push(y.numSpotLightShadowsWithMaps),E.push(y.numLightProbes),E.push(y.shadowMapType),E.push(y.toneMapping),E.push(y.numClippingPlanes),E.push(y.numClipIntersection),E.push(y.depthPacking)}function S(E,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),E.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),E.push(a.mask)}function M(E){const y=g[E.type];let L;if(y){const O=Ze[y];L=Bl.clone(O.uniforms)}else L=E.uniforms;return L}function P(E,y){let L;for(let O=0,z=h.length;O<z;O++){const H=h[O];if(H.cacheKey===y){L=H,++L.usedTimes;break}}return L===void 0&&(L=new $f(i,y,E,o),h.push(L)),L}function T(E){if(--E.usedTimes===0){const y=h.indexOf(E);h[y]=h[h.length-1],h.pop(),E.destroy()}}function C(E){c.remove(E)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:M,acquireProgram:P,releaseProgram:T,releaseShaderCache:C,programs:h,dispose:R}}function tp(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function ep(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ua(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function fa(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,f,p,g,_,m){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:p,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=p,u.groupOrder=g,u.renderOrder=d.renderOrder,u.z=_,u.group=m),t++,u}function a(d,f,p,g,_,m){const u=r(d,f,p,g,_,m);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function c(d,f,p,g,_,m){const u=r(d,f,p,g,_,m);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||ep),n.length>1&&n.sort(f||ua),s.length>1&&s.sort(f||ua)}function h(){for(let d=t,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:h,sort:l}}function np(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new fa,i.set(n,[r])):s>=o.length?(r=new fa,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ip(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new I,color:new qt};break;case"SpotLight":e={position:new I,direction:new I,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function sp(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let op=0;function rp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ap(i){const t=new ip,e=sp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);const s=new I,o=new Zt,r=new Zt;function a(l){let h=0,d=0,f=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,g=0,_=0,m=0,u=0,w=0,S=0,M=0,P=0,T=0,C=0;l.sort(rp);for(let E=0,y=l.length;E<y;E++){const L=l[E],O=L.color,z=L.intensity,H=L.distance,$=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*z,d+=O.g*z,f+=O.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(L.sh.coefficients[q],z);C++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=L.shadow.matrix,w++}n.directional[p]=q,p++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(O).multiplyScalar(z),q.distance=H,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,n.spot[_]=q;const Q=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,Q.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=Q.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=$,M++}_++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(O).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=$,n.pointShadowMatrix[g]=L.shadow.matrix,S++}n.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),n.hemi[u]=q,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==m||R.hemiLength!==u||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==M||R.numSpotMaps!==P||R.numLightProbes!==C)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=u,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=M+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=C,R.directionalLength=p,R.pointLength=g,R.spotLength=_,R.rectAreaLength=m,R.hemiLength=u,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=M,R.numSpotMaps=P,R.numLightProbes=C,n.version=op++)}function c(l,h){let d=0,f=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let u=0,w=l.length;u<w;u++){const S=l[u];if(S.isDirectionalLight){const M=n.directional[d];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(S.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(S.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),r.identity(),o.copy(S.matrixWorld),o.premultiply(m),r.extractRotation(o),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(r),M.halfHeight.applyMatrix4(r),g++}else if(S.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:a,setupView:c,state:n}}function pa(i){const t=new ap(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function cp(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new pa(i),t.set(s,[a])):o>=r.length?(a=new pa(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class lp extends wi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hp extends wi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const dp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,up=`uniform sampler2D shadow_pass;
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
}`;function fp(i,t,e){let n=new or;const s=new Ft,o=new Ft,r=new re,a=new lp({depthPacking:Vc}),c=new hp,l={},h=e.maxTextureSize,d={[fn]:Be,[Be]:fn,[ln]:ln},f=new Rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:dp,fragmentShader:up}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new Le;g.setAttribute("position",new He(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new A(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Aa;let u=this.type;this.render=function(T,C,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const E=i.getRenderTarget(),y=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(An),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const z=u!==cn&&this.type===cn,H=u===cn&&this.type!==cn;for(let $=0,q=T.length;$<q;$++){const Q=T[$],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const et=G.getFrameExtents();if(s.multiply(et),o.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/et.x),s.x=o.x*et.x,G.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/et.y),s.y=o.y*et.y,G.mapSize.y=o.y)),G.map===null||z===!0||H===!0){const dt=this.type!==cn?{minFilter:Je,magFilter:Je}:{};G.map!==null&&G.map.dispose(),G.map=new Wn(s.x,s.y,dt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const st=G.getViewportCount();for(let dt=0;dt<st;dt++){const Lt=G.getViewport(dt);r.set(o.x*Lt.x,o.y*Lt.y,o.x*Lt.z,o.y*Lt.w),O.viewport(r),G.updateMatrices(Q,dt),n=G.getFrustum(),M(C,R,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===cn&&w(G,R),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,i.setRenderTarget(E,y,L)};function w(T,C){const R=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Wn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(C,null,R,f,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(C,null,R,p,_,null)}function S(T,C,R,E){let y=null;const L=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)y=L;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=y.uuid,z=C.uuid;let H=l[O];H===void 0&&(H={},l[O]=H);let $=H[z];$===void 0&&($=y.clone(),H[z]=$,C.addEventListener("dispose",P)),y=$}if(y.visible=C.visible,y.wireframe=C.wireframe,E===cn?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:d[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=R}return y}function M(T,C,R,E,y){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===cn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const z=t.update(T),H=T.material;if(Array.isArray(H)){const $=z.groups;for(let q=0,Q=$.length;q<Q;q++){const G=$[q],et=H[G.materialIndex];if(et&&et.visible){const st=S(T,et,E,y);T.onBeforeShadow(i,T,C,R,z,st,G),i.renderBufferDirect(R,null,z,st,T,G),T.onAfterShadow(i,T,C,R,z,st,G)}}}else if(H.visible){const $=S(T,H,E,y);T.onBeforeShadow(i,T,C,R,z,$,null),i.renderBufferDirect(R,null,z,$,T,null),T.onAfterShadow(i,T,C,R,z,$,null)}}const O=T.children;for(let z=0,H=O.length;z<H;z++)M(O[z],C,R,E,y)}function P(T){T.target.removeEventListener("dispose",P);for(const R in l){const E=l[R],y=T.target.uuid;y in E&&(E[y].dispose(),delete E[y])}}}const pp={[uo]:fo,[po]:_o,[mo]:vo,[mi]:go,[fo]:uo,[_o]:po,[vo]:mo,[go]:mi};function mp(i,t){function e(){let U=!1;const ft=new re;let J=null;const it=new re(0,0,0,0);return{setMask:function(_t){J!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),J=_t)},setLocked:function(_t){U=_t},setClear:function(_t,mt,Gt,de,Se){Se===!0&&(_t*=de,mt*=de,Gt*=de),ft.set(_t,mt,Gt,de),it.equals(ft)===!1&&(i.clearColor(_t,mt,Gt,de),it.copy(ft))},reset:function(){U=!1,J=null,it.set(-1,0,0,0)}}}function n(){let U=!1,ft=!1,J=null,it=null,_t=null;return{setReversed:function(mt){if(ft!==mt){const Gt=t.get("EXT_clip_control");ft?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const de=_t;_t=null,this.setClear(de)}ft=mt},getReversed:function(){return ft},setTest:function(mt){mt?tt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(mt){J!==mt&&!U&&(i.depthMask(mt),J=mt)},setFunc:function(mt){if(ft&&(mt=pp[mt]),it!==mt){switch(mt){case uo:i.depthFunc(i.NEVER);break;case fo:i.depthFunc(i.ALWAYS);break;case po:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case mo:i.depthFunc(i.EQUAL);break;case go:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=mt}},setLocked:function(mt){U=mt},setClear:function(mt){_t!==mt&&(ft&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){U=!1,J=null,it=null,_t=null,ft=!1}}}function s(){let U=!1,ft=null,J=null,it=null,_t=null,mt=null,Gt=null,de=null,Se=null;return{setTest:function(ie){U||(ie?tt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){ft!==ie&&!U&&(i.stencilMask(ie),ft=ie)},setFunc:function(ie,Ve,tn){(J!==ie||it!==Ve||_t!==tn)&&(i.stencilFunc(ie,Ve,tn),J=ie,it=Ve,_t=tn)},setOp:function(ie,Ve,tn){(mt!==ie||Gt!==Ve||de!==tn)&&(i.stencilOp(ie,Ve,tn),mt=ie,Gt=Ve,de=tn)},setLocked:function(ie){U=ie},setClear:function(ie){Se!==ie&&(i.clearStencil(ie),Se=ie)},reset:function(){U=!1,ft=null,J=null,it=null,_t=null,mt=null,Gt=null,de=null,Se=null}}}const o=new e,r=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,w=null,S=null,M=null,P=null,T=null,C=new qt(0,0,0),R=0,E=!1,y=null,L=null,O=null,z=null,H=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Q>=2);let et=null,st={};const dt=i.getParameter(i.SCISSOR_BOX),Lt=i.getParameter(i.VIEWPORT),zt=new re().fromArray(dt),Y=new re().fromArray(Lt);function j(U,ft,J,it){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(U,mt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<J;Gt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(ft+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),tt(i.DEPTH_TEST),r.setFunc(mi),wt(!1),Ut(vr),tt(i.CULL_FACE),B(An);function tt(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function ut(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function St(U,ft){return d[U]!==ft?(i.bindFramebuffer(U,ft),d[U]=ft,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=ft),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Bt(U,ft){let J=p,it=!1;if(U){J=f.get(ft),J===void 0&&(J=[],f.set(ft,J));const _t=U.textures;if(J.length!==_t.length||J[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Gt=_t.length;mt<Gt;mt++)J[mt]=i.COLOR_ATTACHMENT0+mt;J.length=_t.length,it=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,it=!0);it&&i.drawBuffers(J)}function Dt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Pt={[On]:i.FUNC_ADD,[gc]:i.FUNC_SUBTRACT,[_c]:i.FUNC_REVERSE_SUBTRACT};Pt[vc]=i.MIN,Pt[xc]=i.MAX;const jt={[Mc]:i.ZERO,[yc]:i.ONE,[Ec]:i.SRC_COLOR,[lo]:i.SRC_ALPHA,[Cc]:i.SRC_ALPHA_SATURATE,[Tc]:i.DST_COLOR,[wc]:i.DST_ALPHA,[Sc]:i.ONE_MINUS_SRC_COLOR,[ho]:i.ONE_MINUS_SRC_ALPHA,[Ac]:i.ONE_MINUS_DST_COLOR,[bc]:i.ONE_MINUS_DST_ALPHA,[Rc]:i.CONSTANT_COLOR,[Lc]:i.ONE_MINUS_CONSTANT_COLOR,[Pc]:i.CONSTANT_ALPHA,[Dc]:i.ONE_MINUS_CONSTANT_ALPHA};function B(U,ft,J,it,_t,mt,Gt,de,Se,ie){if(U===An){_===!0&&(ut(i.BLEND),_=!1);return}if(_===!1&&(tt(i.BLEND),_=!0),U!==mc){if(U!==m||ie!==E){if((u!==On||M!==On)&&(i.blendEquation(i.FUNC_ADD),u=On,M=On),ie)switch(U){case ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.ONE,i.ONE);break;case xr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mr:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ki:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case xr:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mr:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}w=null,S=null,P=null,T=null,C.set(0,0,0),R=0,m=U,E=ie}return}_t=_t||ft,mt=mt||J,Gt=Gt||it,(ft!==u||_t!==M)&&(i.blendEquationSeparate(Pt[ft],Pt[_t]),u=ft,M=_t),(J!==w||it!==S||mt!==P||Gt!==T)&&(i.blendFuncSeparate(jt[J],jt[it],jt[mt],jt[Gt]),w=J,S=it,P=mt,T=Gt),(de.equals(C)===!1||Se!==R)&&(i.blendColor(de.r,de.g,de.b,Se),C.copy(de),R=Se),m=U,E=!1}function Qt(U,ft){U.side===ln?ut(i.CULL_FACE):tt(i.CULL_FACE);let J=U.side===Be;ft&&(J=!J),wt(J),U.blending===ui&&U.transparent===!1?B(An):B(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const it=U.stencilWrite;a.setTest(it),it&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),te(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?tt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(U){y!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),y=U)}function Ut(U){U!==fc?(tt(i.CULL_FACE),U!==L&&(U===vr?i.cullFace(i.BACK):U===pc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=U}function Et(U){U!==O&&(q&&i.lineWidth(U),O=U)}function te(U,ft,J){U?(tt(i.POLYGON_OFFSET_FILL),(z!==ft||H!==J)&&(i.polygonOffset(ft,J),z=ft,H=J)):ut(i.POLYGON_OFFSET_FILL)}function D(U){U?tt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function x(U){U===void 0&&(U=i.TEXTURE0+$-1),et!==U&&(i.activeTexture(U),et=U)}function v(U,ft,J){J===void 0&&(et===null?J=i.TEXTURE0+$-1:J=et);let it=st[J];it===void 0&&(it={type:void 0,texture:void 0},st[J]=it),(it.type!==U||it.texture!==ft)&&(et!==J&&(i.activeTexture(J),et=J),i.bindTexture(U,ft||ot[U]),it.type=U,it.texture=ft)}function F(){const U=st[et];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Yt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(U){zt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),zt.copy(U))}function Mt(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function $t(U,ft){let J=l.get(ft);J===void 0&&(J=new WeakMap,l.set(ft,J));let it=J.get(U);it===void 0&&(it=i.getUniformBlockIndex(ft,U.name),J.set(U,it))}function Wt(U,ft){const it=l.get(ft).get(U);c.get(ft)!==it&&(i.uniformBlockBinding(ft,it,U.__bindingPointIndex),c.set(ft,it))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},et=null,st={},d={},f=new WeakMap,p=[],g=null,_=!1,m=null,u=null,w=null,S=null,M=null,P=null,T=null,C=new qt(0,0,0),R=0,E=!1,y=null,L=null,O=null,z=null,H=null,zt.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:tt,disable:ut,bindFramebuffer:St,drawBuffers:Bt,useProgram:Dt,setBlending:B,setMaterial:Qt,setFlipSided:wt,setCullFace:Ut,setLineWidth:Et,setPolygonOffset:te,setScissorTest:D,activeTexture:x,bindTexture:v,unbindTexture:F,compressedTexImage2D:K,compressedTexImage3D:nt,texImage2D:vt,texImage3D:It,updateUBOMapping:$t,uniformBlockBinding:Wt,texStorage2D:Yt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:xt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:kt,viewport:Mt,reset:ae}}function ma(i,t,e,n){const s=gp(n);switch(e){case Ua:return i*t;case ka:return i*t;case Na:return i*t*2;case Oa:return i*t/s.components*s.byteLength;case tr:return i*t/s.components*s.byteLength;case za:return i*t*2/s.components*s.byteLength;case er:return i*t*2/s.components*s.byteLength;case Fa:return i*t*3/s.components*s.byteLength;case $e:return i*t*4/s.components*s.byteLength;case nr:return i*t*4/s.components*s.byteLength;case ps:case ms:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gs:case _s:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:case bo:return Math.max(i,16)*Math.max(t,8)/4;case Eo:case wo:return Math.max(i,8)*Math.max(t,8)/2;case To:case Ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ho:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vs:case Vo:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ga:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function gp(i){switch(i){case pn:case Da:return{byteLength:1,components:1};case Oi:case Ia:case zi:return{byteLength:2,components:1};case Zo:case Qo:return{byteLength:2,components:4};case Vn:case Ko:case hn:return{byteLength:4,components:1};case Ba:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function _p(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ft,h=new WeakMap;let d;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(x,v){return p?new OffscreenCanvas(x,v):ys("canvas")}function _(x,v,F){let K=1;const nt=D(x);if((nt.width>F||nt.height>F)&&(K=F/Math.max(nt.width,nt.height)),K<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){const Z=Math.floor(K*nt.width),xt=Math.floor(K*nt.height);d===void 0&&(d=g(Z,xt));const lt=v?g(Z,xt):d;return lt.width=Z,lt.height=xt,lt.getContext("2d").drawImage(x,0,0,Z,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+Z+"x"+xt+")."),lt}else return"data"in x&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),x;return x}function m(x){return x.generateMipmaps}function u(x){i.generateMipmap(x)}function w(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(x,v,F,K,nt=!1){if(x!==null){if(i[x]!==void 0)return i[x];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let Z=v;if(v===i.RED&&(F===i.FLOAT&&(Z=i.R32F),F===i.HALF_FLOAT&&(Z=i.R16F),F===i.UNSIGNED_BYTE&&(Z=i.R8)),v===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.R8UI),F===i.UNSIGNED_SHORT&&(Z=i.R16UI),F===i.UNSIGNED_INT&&(Z=i.R32UI),F===i.BYTE&&(Z=i.R8I),F===i.SHORT&&(Z=i.R16I),F===i.INT&&(Z=i.R32I)),v===i.RG&&(F===i.FLOAT&&(Z=i.RG32F),F===i.HALF_FLOAT&&(Z=i.RG16F),F===i.UNSIGNED_BYTE&&(Z=i.RG8)),v===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RG8UI),F===i.UNSIGNED_SHORT&&(Z=i.RG16UI),F===i.UNSIGNED_INT&&(Z=i.RG32UI),F===i.BYTE&&(Z=i.RG8I),F===i.SHORT&&(Z=i.RG16I),F===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),F===i.UNSIGNED_INT&&(Z=i.RGB32UI),F===i.BYTE&&(Z=i.RGB8I),F===i.SHORT&&(Z=i.RGB16I),F===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),F===i.UNSIGNED_INT&&(Z=i.RGBA32UI),F===i.BYTE&&(Z=i.RGBA8I),F===i.SHORT&&(Z=i.RGBA16I),F===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),v===i.RGBA){const xt=nt?bs:Jt.getTransfer(K);F===i.FLOAT&&(Z=i.RGBA32F),F===i.HALF_FLOAT&&(Z=i.RGBA16F),F===i.UNSIGNED_BYTE&&(Z=xt===se?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function M(x,v){let F;return x?v===null||v===Vn||v===vi?F=i.DEPTH24_STENCIL8:v===hn?F=i.DEPTH32F_STENCIL8:v===Oi&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===vi?F=i.DEPTH_COMPONENT24:v===hn?F=i.DEPTH_COMPONENT32F:v===Oi&&(F=i.DEPTH_COMPONENT16),F}function P(x,v){return m(x)===!0||x.isFramebufferTexture&&x.minFilter!==Je&&x.minFilter!==Te?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps!==void 0&&x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function T(x){const v=x.target;v.removeEventListener("dispose",T),R(v),v.isVideoTexture&&h.delete(v)}function C(x){const v=x.target;v.removeEventListener("dispose",C),y(v)}function R(x){const v=n.get(x);if(v.__webglInit===void 0)return;const F=x.source,K=f.get(F);if(K){const nt=K[v.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&E(x),Object.keys(K).length===0&&f.delete(F)}n.remove(x)}function E(x){const v=n.get(x);i.deleteTexture(v.__webglTexture);const F=x.source,K=f.get(F);delete K[v.__cacheKey],r.memory.textures--}function y(x){const v=n.get(x);if(x.depthTexture&&(x.depthTexture.dispose(),n.remove(x.depthTexture)),x.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let nt=0;nt<v.__webglFramebuffer[K].length;nt++)i.deleteFramebuffer(v.__webglFramebuffer[K][nt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}const F=x.textures;for(let K=0,nt=F.length;K<nt;K++){const Z=n.get(F[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),r.memory.textures--),n.remove(F[K])}n.remove(x)}let L=0;function O(){L=0}function z(){const x=L;return x>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+x+" texture units while this GPU supports only "+s.maxTextures),L+=1,x}function H(x){const v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function $(x,v){const F=n.get(x);if(x.isVideoTexture&&Et(x),x.isRenderTargetTexture===!1&&x.version>0&&F.__version!==x.version){const K=x.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,x,v);return}}e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+v)}function q(x,v){const F=n.get(x);if(x.version>0&&F.__version!==x.version){Y(F,x,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+v)}function Q(x,v){const F=n.get(x);if(x.version>0&&F.__version!==x.version){Y(F,x,v);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+v)}function G(x,v){const F=n.get(x);if(x.version>0&&F.__version!==x.version){j(F,x,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+v)}const et={[Ni]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},st={[Je]:i.NEAREST,[Gc]:i.NEAREST_MIPMAP_NEAREST,[Wi]:i.NEAREST_MIPMAP_LINEAR,[Te]:i.LINEAR,[Ps]:i.LINEAR_MIPMAP_NEAREST,[Hn]:i.LINEAR_MIPMAP_LINEAR},dt={[Xc]:i.NEVER,[Kc]:i.ALWAYS,[qc]:i.LESS,[Va]:i.LEQUAL,[jc]:i.EQUAL,[Jc]:i.GEQUAL,[Yc]:i.GREATER,[$c]:i.NOTEQUAL};function Lt(x,v){if(v.type===hn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Te||v.magFilter===Ps||v.magFilter===Wi||v.magFilter===Hn||v.minFilter===Te||v.minFilter===Ps||v.minFilter===Wi||v.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(x,i.TEXTURE_WRAP_S,et[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,et[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,et[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,st[v.magFilter]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,st[v.minFilter]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,dt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Je||v.minFilter!==Wi&&v.minFilter!==Hn||v.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(x,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function zt(x,v){let F=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",T));const K=v.source;let nt=f.get(K);nt===void 0&&(nt={},f.set(K,nt));const Z=H(v);if(Z!==x.__cacheKey){nt[Z]===void 0&&(nt[Z]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,F=!0),nt[Z].usedTimes++;const xt=nt[x.__cacheKey];xt!==void 0&&(nt[x.__cacheKey].usedTimes--,xt.usedTimes===0&&E(v)),x.__cacheKey=Z,x.__webglTexture=nt[Z].texture}return F}function Y(x,v,F){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);const nt=zt(x,v),Z=v.source;e.bindTexture(K,x.__webglTexture,i.TEXTURE0+F);const xt=n.get(Z);if(Z.version!==xt.__version||nt===!0){e.activeTexture(i.TEXTURE0+F);const lt=Jt.getPrimaries(Jt.workingColorSpace),pt=v.colorSpace===bn?null:Jt.getPrimaries(v.colorSpace),Yt=v.colorSpace===bn||lt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let rt=_(v.image,!1,s.maxTextureSize);rt=te(v,rt);const vt=o.convert(v.format,v.colorSpace),It=o.convert(v.type);let kt=S(v.internalFormat,vt,It,v.colorSpace,v.isVideoTexture);Lt(K,v);let Mt;const $t=v.mipmaps,Wt=v.isVideoTexture!==!0,ae=xt.__version===void 0||nt===!0,U=Z.dataReady,ft=P(v,rt);if(v.isDepthTexture)kt=M(v.format===xi,v.type),ae&&(Wt?e.texStorage2D(i.TEXTURE_2D,1,kt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,vt,It,null));else if(v.isDataTexture)if($t.length>0){Wt&&ae&&e.texStorage2D(i.TEXTURE_2D,ft,kt,$t[0].width,$t[0].height);for(let J=0,it=$t.length;J<it;J++)Mt=$t[J],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,It,Mt.data):e.texImage2D(i.TEXTURE_2D,J,kt,Mt.width,Mt.height,0,vt,It,Mt.data);v.generateMipmaps=!1}else Wt?(ae&&e.texStorage2D(i.TEXTURE_2D,ft,kt,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,vt,It,rt.data)):e.texImage2D(i.TEXTURE_2D,0,kt,rt.width,rt.height,0,vt,It,rt.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Wt&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,$t[0].width,$t[0].height,rt.depth);for(let J=0,it=$t.length;J<it;J++)if(Mt=$t[J],v.format!==$e)if(vt!==null)if(Wt){if(U)if(v.layerUpdates.size>0){const _t=ma(Mt.width,Mt.height,v.format,v.type);for(const mt of v.layerUpdates){const Gt=Mt.data.subarray(mt*_t/Mt.data.BYTES_PER_ELEMENT,(mt+1)*_t/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,mt,Mt.width,Mt.height,1,vt,Gt)}v.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,kt,Mt.width,Mt.height,rt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,rt.depth,vt,It,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,kt,Mt.width,Mt.height,rt.depth,0,vt,It,Mt.data)}else{Wt&&ae&&e.texStorage2D(i.TEXTURE_2D,ft,kt,$t[0].width,$t[0].height);for(let J=0,it=$t.length;J<it;J++)Mt=$t[J],v.format!==$e?vt!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,J,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,Mt.width,Mt.height,vt,It,Mt.data):e.texImage2D(i.TEXTURE_2D,J,kt,Mt.width,Mt.height,0,vt,It,Mt.data)}else if(v.isDataArrayTexture)if(Wt){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,kt,rt.width,rt.height,rt.depth),U)if(v.layerUpdates.size>0){const J=ma(rt.width,rt.height,v.format,v.type);for(const it of v.layerUpdates){const _t=rt.data.subarray(it*J/rt.data.BYTES_PER_ELEMENT,(it+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,rt.width,rt.height,1,vt,It,_t)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,vt,It,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,rt.width,rt.height,rt.depth,0,vt,It,rt.data);else if(v.isData3DTexture)Wt?(ae&&e.texStorage3D(i.TEXTURE_3D,ft,kt,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,vt,It,rt.data)):e.texImage3D(i.TEXTURE_3D,0,kt,rt.width,rt.height,rt.depth,0,vt,It,rt.data);else if(v.isFramebufferTexture){if(ae)if(Wt)e.texStorage2D(i.TEXTURE_2D,ft,kt,rt.width,rt.height);else{let J=rt.width,it=rt.height;for(let _t=0;_t<ft;_t++)e.texImage2D(i.TEXTURE_2D,_t,kt,J,it,0,vt,It,null),J>>=1,it>>=1}}else if($t.length>0){if(Wt&&ae){const J=D($t[0]);e.texStorage2D(i.TEXTURE_2D,ft,kt,J.width,J.height)}for(let J=0,it=$t.length;J<it;J++)Mt=$t[J],Wt?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,vt,It,Mt):e.texImage2D(i.TEXTURE_2D,J,kt,vt,It,Mt);v.generateMipmaps=!1}else if(Wt){if(ae){const J=D(rt);e.texStorage2D(i.TEXTURE_2D,ft,kt,J.width,J.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,vt,It,rt)}else e.texImage2D(i.TEXTURE_2D,0,kt,vt,It,rt);m(v)&&u(K),xt.__version=Z.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function j(x,v,F){if(v.image.length!==6)return;const K=zt(x,v),nt=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+F);const Z=n.get(nt);if(nt.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+F);const xt=Jt.getPrimaries(Jt.workingColorSpace),lt=v.colorSpace===bn?null:Jt.getPrimaries(v.colorSpace),pt=v.colorSpace===bn||xt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const Yt=v.isCompressedTexture||v.image[0].isCompressedTexture,rt=v.image[0]&&v.image[0].isDataTexture,vt=[];for(let it=0;it<6;it++)!Yt&&!rt?vt[it]=_(v.image[it],!0,s.maxCubemapSize):vt[it]=rt?v.image[it].image:v.image[it],vt[it]=te(v,vt[it]);const It=vt[0],kt=o.convert(v.format,v.colorSpace),Mt=o.convert(v.type),$t=S(v.internalFormat,kt,Mt,v.colorSpace),Wt=v.isVideoTexture!==!0,ae=Z.__version===void 0||K===!0,U=nt.dataReady;let ft=P(v,It);Lt(i.TEXTURE_CUBE_MAP,v);let J;if(Yt){Wt&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,It.width,It.height);for(let it=0;it<6;it++){J=vt[it].mipmaps;for(let _t=0;_t<J.length;_t++){const mt=J[_t];v.format!==$e?kt!==null?Wt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,mt.width,mt.height,kt,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,$t,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,0,0,mt.width,mt.height,kt,Mt,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t,$t,mt.width,mt.height,0,kt,Mt,mt.data)}}}else{if(J=v.mipmaps,Wt&&ae){J.length>0&&ft++;const it=D(vt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,it.width,it.height)}for(let it=0;it<6;it++)if(rt){Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,vt[it].width,vt[it].height,kt,Mt,vt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,vt[it].width,vt[it].height,0,kt,Mt,vt[it].data);for(let _t=0;_t<J.length;_t++){const Gt=J[_t].image[it].image;Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,Gt.width,Gt.height,kt,Mt,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,$t,Gt.width,Gt.height,0,kt,Mt,Gt.data)}}else{Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,kt,Mt,vt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,$t,kt,Mt,vt[it]);for(let _t=0;_t<J.length;_t++){const mt=J[_t];Wt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,0,0,kt,Mt,mt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,_t+1,$t,kt,Mt,mt.image[it])}}}m(v)&&u(i.TEXTURE_CUBE_MAP),Z.__version=nt.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function ot(x,v,F,K,nt,Z){const xt=o.convert(F.format,F.colorSpace),lt=o.convert(F.type),pt=S(F.internalFormat,xt,lt,F.colorSpace),Yt=n.get(v),rt=n.get(F);if(rt.__renderTarget=v,!Yt.__hasExternalTextures){const vt=Math.max(1,v.width>>Z),It=Math.max(1,v.height>>Z);nt===i.TEXTURE_3D||nt===i.TEXTURE_2D_ARRAY?e.texImage3D(nt,Z,pt,vt,It,v.depth,0,xt,lt,null):e.texImage2D(nt,Z,pt,vt,It,0,xt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,x),Ut(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,nt,rt.__webglTexture,0,wt(v)):(nt===i.TEXTURE_2D||nt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,nt,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function tt(x,v,F){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){const K=v.depthTexture,nt=K&&K.isDepthTexture?K.type:null,Z=M(v.stencilBuffer,nt),xt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=wt(v);Ut(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Z,v.width,v.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,x)}else{const K=v.textures;for(let nt=0;nt<K.length;nt++){const Z=K[nt],xt=o.convert(Z.format,Z.colorSpace),lt=o.convert(Z.type),pt=S(Z.internalFormat,xt,lt,Z.colorSpace),Yt=wt(v);F&&Ut(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,pt,v.width,v.height):Ut(v)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,pt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,pt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(x,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=n.get(v.depthTexture);K.__renderTarget=v,(!K.__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),$(v.depthTexture,0);const nt=K.__webglTexture,Z=wt(v);if(v.depthTexture.format===fi)Ut(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,nt,0);else if(v.depthTexture.format===xi)Ut(v)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function St(x){const v=n.get(x),F=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){const K=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){const nt=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",nt)};K.addEventListener("dispose",nt),v.__depthDisposeCallback=nt}v.__boundDepthTexture=K}if(x.depthTexture&&!v.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");ut(v.__webglFramebuffer,x)}else if(F){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=i.createRenderbuffer(),tt(v.__webglDepthbuffer[K],x,!1);else{const nt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=v.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,nt,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),tt(v.__webglDepthbuffer,x,!1);else{const K=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,nt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Bt(x,v,F){const K=n.get(x);v!==void 0&&ot(K.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&St(x)}function Dt(x){const v=x.texture,F=n.get(x),K=n.get(v);x.addEventListener("dispose",C);const nt=x.textures,Z=x.isWebGLCubeRenderTarget===!0,xt=nt.length>1;if(xt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,r.memory.textures++),Z){F.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer[lt]=[];for(let pt=0;pt<v.mipmaps.length;pt++)F.__webglFramebuffer[lt][pt]=i.createFramebuffer()}else F.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(v.mipmaps&&v.mipmaps.length>0){F.__webglFramebuffer=[];for(let lt=0;lt<v.mipmaps.length;lt++)F.__webglFramebuffer[lt]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(xt)for(let lt=0,pt=nt.length;lt<pt;lt++){const Yt=n.get(nt[lt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),r.memory.textures++)}if(x.samples>0&&Ut(x)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let lt=0;lt<nt.length;lt++){const pt=nt[lt];F.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[lt]);const Yt=o.convert(pt.format,pt.colorSpace),rt=o.convert(pt.type),vt=S(pt.internalFormat,Yt,rt,pt.colorSpace,x.isXRRenderTarget===!0),It=wt(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,vt,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,F.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),tt(F.__webglDepthRenderbuffer,x,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Lt(i.TEXTURE_CUBE_MAP,v);for(let lt=0;lt<6;lt++)if(v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)ot(F.__webglFramebuffer[lt][pt],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else ot(F.__webglFramebuffer[lt],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(v)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let lt=0,pt=nt.length;lt<pt;lt++){const Yt=nt[lt],rt=n.get(Yt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Lt(i.TEXTURE_2D,Yt),ot(F.__webglFramebuffer,x,Yt,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),m(Yt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(lt=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),Lt(lt,v),v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)ot(F.__webglFramebuffer[pt],x,v,i.COLOR_ATTACHMENT0,lt,pt);else ot(F.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,lt,0);m(v)&&u(lt),e.unbindTexture()}x.depthBuffer&&St(x)}function Pt(x){const v=x.textures;for(let F=0,K=v.length;F<K;F++){const nt=v[F];if(m(nt)){const Z=w(x),xt=n.get(nt).__webglTexture;e.bindTexture(Z,xt),u(Z),e.unbindTexture()}}}const jt=[],B=[];function Qt(x){if(x.samples>0){if(Ut(x)===!1){const v=x.textures,F=x.width,K=x.height;let nt=i.COLOR_BUFFER_BIT;const Z=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(x),lt=v.length>1;if(lt)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(nt|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(nt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const Yt=n.get(v[pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Yt,0)}i.blitFramebuffer(0,0,F,K,0,0,F,K,nt,i.NEAREST),c===!0&&(jt.length=0,B.length=0,jt.push(i.COLOR_ATTACHMENT0+pt),x.depthBuffer&&x.resolveDepthBuffer===!1&&(jt.push(Z),B.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,B)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[pt]);const Yt=n.get(v[pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,Yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.resolveDepthBuffer===!1&&c){const v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function wt(x){return Math.min(s.maxSamples,x.samples)}function Ut(x){const v=n.get(x);return x.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Et(x){const v=r.render.frame;h.get(x)!==v&&(h.set(x,v),x.update())}function te(x,v){const F=x.colorSpace,K=x.format,nt=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||F!==Ei&&F!==bn&&(Jt.getTransfer(F)===se?(K!==$e||nt!==pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),v}function D(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(l.width=x.naturalWidth||x.width,l.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(l.width=x.displayWidth,l.height=x.displayHeight):(l.width=x.width,l.height=x.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Bt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=Pt,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Ut}function vp(i,t){function e(n,s=bn){let o;const r=Jt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ba)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Da)return i.BYTE;if(n===Ia)return i.SHORT;if(n===Oi)return i.UNSIGNED_SHORT;if(n===Ko)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Ua)return i.ALPHA;if(n===Fa)return i.RGB;if(n===$e)return i.RGBA;if(n===ka)return i.LUMINANCE;if(n===Na)return i.LUMINANCE_ALPHA;if(n===fi)return i.DEPTH_COMPONENT;if(n===xi)return i.DEPTH_STENCIL;if(n===Oa)return i.RED;if(n===tr)return i.RED_INTEGER;if(n===za)return i.RG;if(n===er)return i.RG_INTEGER;if(n===nr)return i.RGBA_INTEGER;if(n===ps||n===ms||n===gs||n===_s)if(r===se)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ps)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ms)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_s)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ps)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ms)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gs)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_s)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===So||n===wo||n===bo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Eo)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===So)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ao||n===Co)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===To||n===Ao)return r===se?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Co)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ro||n===Lo||n===Po||n===Do||n===Io||n===Bo||n===Uo||n===Fo||n===ko||n===No||n===Oo||n===zo||n===Go||n===Ho)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Ro)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Po)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Io)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Uo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ko)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Oo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===zo)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Go)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ho)return r===se?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vs||n===Vo||n===Wo)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===vs)return r===se?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vo)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wo)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Xo||n===qo||n===jo)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===vs)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Xo)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qo)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jo)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class xp extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class yt extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Mp={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const yp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ep=`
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

}`;class Sp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Re,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Rn({vertexShader:yp,fragmentShader:Ep,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wp extends qn{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,p=null,g=null;const _=new Sp,m=e.getContextAttributes();let u=null,w=null;const S=[],M=[],P=new Ft;let T=null;const C=new Ie;C.viewport=new re;const R=new Ie;R.viewport=new re;const E=[C,R],y=new xp;let L=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let j=S[Y];return j===void 0&&(j=new so,S[Y]=j),j.getTargetRaySpace()},this.getControllerGrip=function(Y){let j=S[Y];return j===void 0&&(j=new so,S[Y]=j),j.getGripSpace()},this.getHand=function(Y){let j=S[Y];return j===void 0&&(j=new so,S[Y]=j),j.getHandSpace()};function z(Y){const j=M.indexOf(Y.inputSource);if(j===-1)return;const ot=S[j];ot!==void 0&&(ot.update(Y.inputSource,Y.frame,l||r),ot.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let Y=0;Y<S.length;Y++){const j=M[Y];j!==null&&(M[Y]=null,S[Y].disconnect(j))}L=null,O=null,_.reset(),t.setRenderTarget(u),p=null,f=null,d=null,s=null,w=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),w=new Wn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:pn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,tt=null;m.depth&&(tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?xi:fi,ot=m.stencil?vi:Vn);const ut={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:o};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Wn(f.textureWidth,f.textureHeight,{format:$e,type:pn,depthTexture:new nc(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(Y){for(let j=0;j<Y.removed.length;j++){const ot=Y.removed[j],tt=M.indexOf(ot);tt>=0&&(M[tt]=null,S[tt].disconnect(ot))}for(let j=0;j<Y.added.length;j++){const ot=Y.added[j];let tt=M.indexOf(ot);if(tt===-1){for(let St=0;St<S.length;St++)if(St>=M.length){M.push(ot),tt=St;break}else if(M[St]===null){M[St]=ot,tt=St;break}if(tt===-1)break}const ut=S[tt];ut&&ut.connect(ot)}}const q=new I,Q=new I;function G(Y,j,ot){q.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(ot.matrixWorld);const tt=q.distanceTo(Q),ut=j.projectionMatrix.elements,St=ot.projectionMatrix.elements,Bt=ut[14]/(ut[10]-1),Dt=ut[14]/(ut[10]+1),Pt=(ut[9]+1)/ut[5],jt=(ut[9]-1)/ut[5],B=(ut[8]-1)/ut[0],Qt=(St[8]+1)/St[0],wt=Bt*B,Ut=Bt*Qt,Et=tt/(-B+Qt),te=Et*-B;if(j.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(te),Y.translateZ(Et),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ut[10]===-1)Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const D=Bt+Et,x=Dt+Et,v=wt-te,F=Ut+(tt-te),K=Pt*Dt/x*D,nt=jt*Dt/x*D;Y.projectionMatrix.makePerspective(v,F,K,nt,D,x),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function et(Y,j){j===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(j.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let j=Y.near,ot=Y.far;_.texture!==null&&(_.depthNear>0&&(j=_.depthNear),_.depthFar>0&&(ot=_.depthFar)),y.near=R.near=C.near=j,y.far=R.far=C.far=ot,(L!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),L=y.near,O=y.far),C.layers.mask=Y.layers.mask|2,R.layers.mask=Y.layers.mask|4,y.layers.mask=C.layers.mask|R.layers.mask;const tt=Y.parent,ut=y.cameras;et(y,tt);for(let St=0;St<ut.length;St++)et(ut[St],tt);ut.length===2?G(y,C,R):y.projectionMatrix.copy(C.projectionMatrix),st(Y,y,tt)};function st(Y,j,ot){ot===null?Y.matrix.copy(j.matrixWorld):(Y.matrix.copy(ot.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(j.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(j.projectionMatrix),Y.projectionMatrixInverse.copy(j.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Mi*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let dt=null;function Lt(Y,j){if(h=j.getViewerPose(l||r),g=j,h!==null){const ot=h.views;p!==null&&(t.setRenderTargetFramebuffer(w,p.framebuffer),t.setRenderTarget(w));let tt=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,tt=!0);for(let St=0;St<ot.length;St++){const Bt=ot[St];let Dt=null;if(p!==null)Dt=p.getViewport(Bt);else{const jt=d.getViewSubImage(f,Bt);Dt=jt.viewport,St===0&&(t.setRenderTargetTextures(w,jt.colorTexture,f.ignoreDepthValues?void 0:jt.depthStencilTexture),t.setRenderTarget(w))}let Pt=E[St];Pt===void 0&&(Pt=new Ie,Pt.layers.enable(St),Pt.viewport=new re,E[St]=Pt),Pt.matrix.fromArray(Bt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Bt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),St===0&&(y.matrix.copy(Pt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),tt===!0&&y.cameras.push(Pt)}const ut=s.enabledFeatures;if(ut&&ut.includes("depth-sensing")){const St=d.getDepthInformation(ot[0]);St&&St.isValid&&St.texture&&_.init(t,St,s.renderState)}}for(let ot=0;ot<S.length;ot++){const tt=M[ot],ut=S[ot];tt!==null&&ut!==void 0&&ut.update(tt,j,l||r)}dt&&dt(Y,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}const zt=new ec;zt.setAnimationLoop(Lt),this.setAnimationLoop=function(Y){dt=Y},this.dispose=function(){}}}const Fn=new Qe,bp=new Zt;function Tp(i,t){function e(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function n(m,u){u.color.getRGB(m.fogColor.value,Za(i)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function s(m,u,w,S,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(m,u):u.isMeshToonMaterial?(o(m,u),d(m,u)):u.isMeshPhongMaterial?(o(m,u),h(m,u)):u.isMeshStandardMaterial?(o(m,u),f(m,u),u.isMeshPhysicalMaterial&&p(m,u,M)):u.isMeshMatcapMaterial?(o(m,u),g(m,u)):u.isMeshDepthMaterial?o(m,u):u.isMeshDistanceMaterial?(o(m,u),_(m,u)):u.isMeshNormalMaterial?o(m,u):u.isLineBasicMaterial?(r(m,u),u.isLineDashedMaterial&&a(m,u)):u.isPointsMaterial?c(m,u,w,S):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,e(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Be&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,e(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Be&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,e(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,e(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const w=t.get(u),S=w.envMap,M=w.envMapRotation;S&&(m.envMap.value=S,Fn.copy(M),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),m.envMapRotation.value.setFromMatrix4(bp.makeRotationFromEuler(Fn)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,m.aoMapTransform))}function r(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform))}function a(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,w,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*w,m.scale.value=S*.5,u.map&&(m.map.value=u.map,e(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,e(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,e(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function h(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function d(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function p(m,u,w){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Be&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const w=t.get(u).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ap(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){const M=S.program;n.uniformBlockBinding(w,M)}function l(w,S){let M=s[w.id];M===void 0&&(g(w),M=h(w),s[w.id]=M,w.addEventListener("dispose",m));const P=S.program;n.updateUBOMapping(w,P);const T=t.render.frame;o[w.id]!==T&&(f(w),o[w.id]=T)}function h(w){const S=d();w.__bindingPointIndex=S;const M=i.createBuffer(),P=w.__size,T=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,M),M}function d(){for(let w=0;w<a;w++)if(r.indexOf(w)===-1)return r.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){const S=s[w.id],M=w.uniforms,P=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let T=0,C=M.length;T<C;T++){const R=Array.isArray(M[T])?M[T]:[M[T]];for(let E=0,y=R.length;E<y;E++){const L=R[E];if(p(L,T,E,P)===!0){const O=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let H=0;for(let $=0;$<z.length;$++){const q=z[$],Q=_(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,O+H,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(w,S,M,P){const T=w.value,C=S+"_"+M;if(P[C]===void 0)return typeof T=="number"||typeof T=="boolean"?P[C]=T:P[C]=T.clone(),!0;{const R=P[C];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[C]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function g(w){const S=w.uniforms;let M=0;const P=16;for(let C=0,R=S.length;C<R;C++){const E=Array.isArray(S[C])?S[C]:[S[C]];for(let y=0,L=E.length;y<L;y++){const O=E[y],z=Array.isArray(O.value)?O.value:[O.value];for(let H=0,$=z.length;H<$;H++){const q=z[H],Q=_(q),G=M%P,et=G%Q.boundary,st=G+et;M+=et,st!==0&&P-st<Q.storage&&(M+=P-st),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=M,M+=Q.storage}}}const T=M%P;return T>0&&(M+=P-T),w.__size=M,w.__cache={},this}function _(w){const S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function m(w){const S=w.target;S.removeEventListener("dispose",m);const M=r.indexOf(S.__bindingPointIndex);r.splice(M,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function u(){for(const w in s)i.deleteBuffer(s[w]);r=[],s={},o={}}return{bind:c,update:l,dispose:u}}class Cp{constructor(t={}){const{canvas:e=pl(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const w=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Cn,this.toneMappingExposure=1;const M=this;let P=!1,T=0,C=0,R=null,E=-1,y=null;const L=new re,O=new re;let z=null;const H=new qt(0);let $=0,q=e.width,Q=e.height,G=1,et=null,st=null;const dt=new re(0,0,q,Q),Lt=new re(0,0,q,Q);let zt=!1;const Y=new or;let j=!1,ot=!1;const tt=new Zt,ut=new Zt,St=new I,Bt=new re,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Pt=!1;function jt(){return R===null?G:1}let B=n;function Qt(b,k){return e.getContext(b,k)}try{const b={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jo}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),B===null){const k="webgl2";if(B=Qt(k,b),B===null)throw Qt(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let wt,Ut,Et,te,D,x,v,F,K,nt,Z,xt,lt,pt,Yt,rt,vt,It,kt,Mt,$t,Wt,ae,U;function ft(){wt=new Du(B),wt.init(),Wt=new vp(B,wt),Ut=new bu(B,wt,t,Wt),Et=new mp(B,wt),Ut.reverseDepthBuffer&&f&&Et.buffers.depth.setReversed(!0),te=new Uu(B),D=new tp,x=new _p(B,wt,Et,D,Ut,Wt,te),v=new Au(M),F=new Pu(M),K=new Gl(B),ae=new Su(B,K),nt=new Iu(B,K,te,ae),Z=new ku(B,nt,K,te),kt=new Fu(B,Ut,x),rt=new Tu(D),xt=new Qf(M,v,F,wt,Ut,ae,rt),lt=new Tp(M,D),pt=new np,Yt=new cp(wt),It=new Eu(M,v,F,Et,Z,p,c),vt=new fp(M,Z,Ut),U=new Ap(B,te,Ut,Et),Mt=new wu(B,wt,te),$t=new Bu(B,wt,te),te.programs=xt.programs,M.capabilities=Ut,M.extensions=wt,M.properties=D,M.renderLists=pt,M.shadowMap=vt,M.state=Et,M.info=te}ft();const J=new wp(M,B);this.xr=J,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(q,Q,!1))},this.getSize=function(b){return b.set(q,Q)},this.setSize=function(b,k,W=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Q=k,e.width=Math.floor(b*G),e.height=Math.floor(k*G),W===!0&&(e.style.width=b+"px",e.style.height=k+"px"),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(q*G,Q*G).floor()},this.setDrawingBufferSize=function(b,k,W){q=b,Q=k,G=W,e.width=Math.floor(b*W),e.height=Math.floor(k*W),this.setViewport(0,0,b,k)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(dt)},this.setViewport=function(b,k,W,X){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,k,W,X),Et.viewport(L.copy(dt).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(Lt)},this.setScissor=function(b,k,W,X){b.isVector4?Lt.set(b.x,b.y,b.z,b.w):Lt.set(b,k,W,X),Et.scissor(O.copy(Lt).multiplyScalar(G).round())},this.getScissorTest=function(){return zt},this.setScissorTest=function(b){Et.setScissorTest(zt=b)},this.setOpaqueSort=function(b){et=b},this.setTransparentSort=function(b){st=b},this.getClearColor=function(b){return b.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(b=!0,k=!0,W=!0){let X=0;if(b){let N=!1;if(R!==null){const ct=R.texture.format;N=ct===nr||ct===er||ct===tr}if(N){const ct=R.texture.type,gt=ct===pn||ct===Vn||ct===Oi||ct===vi||ct===Zo||ct===Qo,bt=It.getClearColor(),Tt=It.getClearAlpha(),Ot=bt.r,Ht=bt.g,At=bt.b;gt?(g[0]=Ot,g[1]=Ht,g[2]=At,g[3]=Tt,B.clearBufferuiv(B.COLOR,0,g)):(_[0]=Ot,_[1]=Ht,_[2]=At,_[3]=Tt,B.clearBufferiv(B.COLOR,0,_))}else X|=B.COLOR_BUFFER_BIT}k&&(X|=B.DEPTH_BUFFER_BIT),W&&(X|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),pt.dispose(),Yt.dispose(),D.dispose(),v.dispose(),F.dispose(),Z.dispose(),ae.dispose(),U.dispose(),xt.dispose(),J.dispose(),J.removeEventListener("sessionstart",hr),J.removeEventListener("sessionend",dr),Ln.stop()};function it(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const b=te.autoReset,k=vt.enabled,W=vt.autoUpdate,X=vt.needsUpdate,N=vt.type;ft(),te.autoReset=b,vt.enabled=k,vt.autoUpdate=W,vt.needsUpdate=X,vt.type=N}function mt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Gt(b){const k=b.target;k.removeEventListener("dispose",Gt),de(k)}function de(b){Se(b),D.remove(b)}function Se(b){const k=D.get(b).programs;k!==void 0&&(k.forEach(function(W){xt.releaseProgram(W)}),b.isShaderMaterial&&xt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,W,X,N,ct){k===null&&(k=Dt);const gt=N.isMesh&&N.matrixWorld.determinant()<0,bt=hc(b,k,W,X,N);Et.setMaterial(X,gt);let Tt=W.index,Ot=1;if(X.wireframe===!0){if(Tt=nt.getWireframeAttribute(W),Tt===void 0)return;Ot=2}const Ht=W.drawRange,At=W.attributes.position;let Kt=Ht.start*Ot,ce=(Ht.start+Ht.count)*Ot;ct!==null&&(Kt=Math.max(Kt,ct.start*Ot),ce=Math.min(ce,(ct.start+ct.count)*Ot)),Tt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,Tt.count)):At!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,At.count));const le=ce-Kt;if(le<0||le===1/0)return;ae.setup(N,X,bt,W,Tt);let Pe,ee=Mt;if(Tt!==null&&(Pe=K.get(Tt),ee=$t,ee.setIndex(Pe)),N.isMesh)X.wireframe===!0?(Et.setLineWidth(X.wireframeLinewidth*jt()),ee.setMode(B.LINES)):ee.setMode(B.TRIANGLES);else if(N.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Et.setLineWidth(Ct*jt()),N.isLineSegments?ee.setMode(B.LINES):N.isLineLoop?ee.setMode(B.LINE_LOOP):ee.setMode(B.LINE_STRIP)}else N.isPoints?ee.setMode(B.POINTS):N.isSprite&&ee.setMode(B.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ee.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(wt.get("WEBGL_multi_draw"))ee.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ct=N._multiDrawStarts,en=N._multiDrawCounts,ne=N._multiDrawCount,We=Tt?K.get(Tt).bytesPerElement:1,jn=D.get(X).currentProgram.getUniforms();for(let Ue=0;Ue<ne;Ue++)jn.setValue(B,"_gl_DrawID",Ue),ee.render(Ct[Ue]/We,en[Ue])}else if(N.isInstancedMesh)ee.renderInstances(Kt,le,N.count);else if(W.isInstancedBufferGeometry){const Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,en=Math.min(W.instanceCount,Ct);ee.renderInstances(Kt,le,en)}else ee.render(Kt,le)};function ie(b,k,W){b.transparent===!0&&b.side===ln&&b.forceSinglePass===!1?(b.side=Be,b.needsUpdate=!0,Vi(b,k,W),b.side=fn,b.needsUpdate=!0,Vi(b,k,W),b.side=ln):Vi(b,k,W)}this.compile=function(b,k,W=null){W===null&&(W=b),u=Yt.get(W),u.init(k),S.push(u),W.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),b!==W&&b.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const X=new Set;return b.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ct=N.material;if(ct)if(Array.isArray(ct))for(let gt=0;gt<ct.length;gt++){const bt=ct[gt];ie(bt,W,N),X.add(bt)}else ie(ct,W,N),X.add(ct)}),S.pop(),u=null,X},this.compileAsync=function(b,k,W=null){const X=this.compile(b,k,W);return new Promise(N=>{function ct(){if(X.forEach(function(gt){D.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){N(b);return}setTimeout(ct,10)}wt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let Ve=null;function tn(b){Ve&&Ve(b)}function hr(){Ln.stop()}function dr(){Ln.start()}const Ln=new ec;Ln.setAnimationLoop(tn),typeof self<"u"&&Ln.setContext(self),this.setAnimationLoop=function(b){Ve=b,J.setAnimationLoop(b),b===null?Ln.stop():Ln.start()},J.addEventListener("sessionstart",hr),J.addEventListener("sessionend",dr),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(k),k=J.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,k,R),u=Yt.get(b,S.length),u.init(k),S.push(u),ut.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Y.setFromProjectionMatrix(ut),ot=this.localClippingEnabled,j=rt.init(this.clippingPlanes,ot),m=pt.get(b,w.length),m.init(),w.push(m),J.enabled===!0&&J.isPresenting===!0){const ct=M.xr.getDepthSensingMesh();ct!==null&&Ls(ct,k,-1/0,M.sortObjects)}Ls(b,k,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(et,st),Pt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Pt&&It.addToRenderList(m,b),this.info.render.frame++,j===!0&&rt.beginShadows();const W=u.state.shadowsArray;vt.render(W,b,k),j===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,N=m.transmissive;if(u.setupLights(),k.isArrayCamera){const ct=k.cameras;if(N.length>0)for(let gt=0,bt=ct.length;gt<bt;gt++){const Tt=ct[gt];fr(X,N,b,Tt)}Pt&&It.render(b);for(let gt=0,bt=ct.length;gt<bt;gt++){const Tt=ct[gt];ur(m,b,Tt,Tt.viewport)}}else N.length>0&&fr(X,N,b,k),Pt&&It.render(b),ur(m,b,k);R!==null&&(x.updateMultisampleRenderTarget(R),x.updateRenderTargetMipmap(R)),b.isScene===!0&&b.onAfterRender(M,b,k),ae.resetDefaultState(),E=-1,y=null,S.pop(),S.length>0?(u=S[S.length-1],j===!0&&rt.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,w.pop(),w.length>0?m=w[w.length-1]:m=null};function Ls(b,k,W,X){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)W=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)u.pushLight(b),b.castShadow&&u.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){X&&Bt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ut);const gt=Z.update(b),bt=b.material;bt.visible&&m.push(b,gt,bt,W,Bt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const gt=Z.update(b),bt=b.material;if(X&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Bt.copy(b.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Bt.copy(gt.boundingSphere.center)),Bt.applyMatrix4(b.matrixWorld).applyMatrix4(ut)),Array.isArray(bt)){const Tt=gt.groups;for(let Ot=0,Ht=Tt.length;Ot<Ht;Ot++){const At=Tt[Ot],Kt=bt[At.materialIndex];Kt&&Kt.visible&&m.push(b,gt,Kt,W,Bt.z,At)}}else bt.visible&&m.push(b,gt,bt,W,Bt.z,null)}}const ct=b.children;for(let gt=0,bt=ct.length;gt<bt;gt++)Ls(ct[gt],k,W,X)}function ur(b,k,W,X){const N=b.opaque,ct=b.transmissive,gt=b.transparent;u.setupLightsView(W),j===!0&&rt.setGlobalState(M.clippingPlanes,W),X&&Et.viewport(L.copy(X)),N.length>0&&Hi(N,k,W),ct.length>0&&Hi(ct,k,W),gt.length>0&&Hi(gt,k,W),Et.buffers.depth.setTest(!0),Et.buffers.depth.setMask(!0),Et.buffers.color.setMask(!0),Et.setPolygonOffset(!1)}function fr(b,k,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[X.id]===void 0&&(u.state.transmissionRenderTarget[X.id]=new Wn(1,1,{generateMipmaps:!0,type:wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float")?zi:pn,minFilter:Hn,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const ct=u.state.transmissionRenderTarget[X.id],gt=X.viewport||L;ct.setSize(gt.z,gt.w);const bt=M.getRenderTarget();M.setRenderTarget(ct),M.getClearColor(H),$=M.getClearAlpha(),$<1&&M.setClearColor(16777215,.5),M.clear(),Pt&&It.render(W);const Tt=M.toneMapping;M.toneMapping=Cn;const Ot=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),u.setupLightsView(X),j===!0&&rt.setGlobalState(M.clippingPlanes,X),Hi(b,W,X),x.updateMultisampleRenderTarget(ct),x.updateRenderTargetMipmap(ct),wt.has("WEBGL_multisampled_render_to_texture")===!1){let Ht=!1;for(let At=0,Kt=k.length;At<Kt;At++){const ce=k[At],le=ce.object,Pe=ce.geometry,ee=ce.material,Ct=ce.group;if(ee.side===ln&&le.layers.test(X.layers)){const en=ee.side;ee.side=Be,ee.needsUpdate=!0,pr(le,W,X,Pe,ee,Ct),ee.side=en,ee.needsUpdate=!0,Ht=!0}}Ht===!0&&(x.updateMultisampleRenderTarget(ct),x.updateRenderTargetMipmap(ct))}M.setRenderTarget(bt),M.setClearColor(H,$),Ot!==void 0&&(X.viewport=Ot),M.toneMapping=Tt}function Hi(b,k,W){const X=k.isScene===!0?k.overrideMaterial:null;for(let N=0,ct=b.length;N<ct;N++){const gt=b[N],bt=gt.object,Tt=gt.geometry,Ot=X===null?gt.material:X,Ht=gt.group;bt.layers.test(W.layers)&&pr(bt,k,W,Tt,Ot,Ht)}}function pr(b,k,W,X,N,ct){b.onBeforeRender(M,k,W,X,N,ct),b.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),N.onBeforeRender(M,k,W,X,b,ct),N.transparent===!0&&N.side===ln&&N.forceSinglePass===!1?(N.side=Be,N.needsUpdate=!0,M.renderBufferDirect(W,k,X,N,b,ct),N.side=fn,N.needsUpdate=!0,M.renderBufferDirect(W,k,X,N,b,ct),N.side=ln):M.renderBufferDirect(W,k,X,N,b,ct),b.onAfterRender(M,k,W,X,N,ct)}function Vi(b,k,W){k.isScene!==!0&&(k=Dt);const X=D.get(b),N=u.state.lights,ct=u.state.shadowsArray,gt=N.state.version,bt=xt.getParameters(b,N.state,ct,k,W),Tt=xt.getProgramCacheKey(bt);let Ot=X.programs;X.environment=b.isMeshStandardMaterial?k.environment:null,X.fog=k.fog,X.envMap=(b.isMeshStandardMaterial?F:v).get(b.envMap||X.environment),X.envMapRotation=X.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Ot===void 0&&(b.addEventListener("dispose",Gt),Ot=new Map,X.programs=Ot);let Ht=Ot.get(Tt);if(Ht!==void 0){if(X.currentProgram===Ht&&X.lightsStateVersion===gt)return gr(b,bt),Ht}else bt.uniforms=xt.getUniforms(b),b.onBeforeCompile(bt,M),Ht=xt.acquireProgram(bt,Tt),Ot.set(Tt,Ht),X.uniforms=bt.uniforms;const At=X.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(At.clippingPlanes=rt.uniform),gr(b,bt),X.needsLights=uc(b),X.lightsStateVersion=gt,X.needsLights&&(At.ambientLightColor.value=N.state.ambient,At.lightProbe.value=N.state.probe,At.directionalLights.value=N.state.directional,At.directionalLightShadows.value=N.state.directionalShadow,At.spotLights.value=N.state.spot,At.spotLightShadows.value=N.state.spotShadow,At.rectAreaLights.value=N.state.rectArea,At.ltc_1.value=N.state.rectAreaLTC1,At.ltc_2.value=N.state.rectAreaLTC2,At.pointLights.value=N.state.point,At.pointLightShadows.value=N.state.pointShadow,At.hemisphereLights.value=N.state.hemi,At.directionalShadowMap.value=N.state.directionalShadowMap,At.directionalShadowMatrix.value=N.state.directionalShadowMatrix,At.spotShadowMap.value=N.state.spotShadowMap,At.spotLightMatrix.value=N.state.spotLightMatrix,At.spotLightMap.value=N.state.spotLightMap,At.pointShadowMap.value=N.state.pointShadowMap,At.pointShadowMatrix.value=N.state.pointShadowMatrix),X.currentProgram=Ht,X.uniformsList=null,Ht}function mr(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=xs.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function gr(b,k){const W=D.get(b);W.outputColorSpace=k.outputColorSpace,W.batching=k.batching,W.batchingColor=k.batchingColor,W.instancing=k.instancing,W.instancingColor=k.instancingColor,W.instancingMorph=k.instancingMorph,W.skinning=k.skinning,W.morphTargets=k.morphTargets,W.morphNormals=k.morphNormals,W.morphColors=k.morphColors,W.morphTargetsCount=k.morphTargetsCount,W.numClippingPlanes=k.numClippingPlanes,W.numIntersection=k.numClipIntersection,W.vertexAlphas=k.vertexAlphas,W.vertexTangents=k.vertexTangents,W.toneMapping=k.toneMapping}function hc(b,k,W,X,N){k.isScene!==!0&&(k=Dt),x.resetTextureUnits();const ct=k.fog,gt=X.isMeshStandardMaterial?k.environment:null,bt=R===null?M.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ei,Tt=(X.isMeshStandardMaterial?F:v).get(X.envMap||gt),Ot=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ht=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),At=!!W.morphAttributes.position,Kt=!!W.morphAttributes.normal,ce=!!W.morphAttributes.color;let le=Cn;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(le=M.toneMapping);const Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ee=Pe!==void 0?Pe.length:0,Ct=D.get(X),en=u.state.lights;if(j===!0&&(ot===!0||b!==y)){const Oe=b===y&&X.id===E;rt.setState(X,b,Oe)}let ne=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==en.state.version||Ct.outputColorSpace!==bt||N.isBatchedMesh&&Ct.batching===!1||!N.isBatchedMesh&&Ct.batching===!0||N.isBatchedMesh&&Ct.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ct.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ct.instancing===!1||!N.isInstancedMesh&&Ct.instancing===!0||N.isSkinnedMesh&&Ct.skinning===!1||!N.isSkinnedMesh&&Ct.skinning===!0||N.isInstancedMesh&&Ct.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ct.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ct.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ct.instancingMorph===!1&&N.morphTexture!==null||Ct.envMap!==Tt||X.fog===!0&&Ct.fog!==ct||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==rt.numPlanes||Ct.numIntersection!==rt.numIntersection)||Ct.vertexAlphas!==Ot||Ct.vertexTangents!==Ht||Ct.morphTargets!==At||Ct.morphNormals!==Kt||Ct.morphColors!==ce||Ct.toneMapping!==le||Ct.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ct.__version=X.version);let We=Ct.currentProgram;ne===!0&&(We=Vi(X,k,N));let jn=!1,Ue=!1,Ti=!1;const he=We.getUniforms(),Ke=Ct.uniforms;if(Et.useProgram(We.program)&&(jn=!0,Ue=!0,Ti=!0),X.id!==E&&(E=X.id,Ue=!0),jn||y!==b){Et.buffers.depth.getReversed()?(tt.copy(b.projectionMatrix),gl(tt),_l(tt),he.setValue(B,"projectionMatrix",tt)):he.setValue(B,"projectionMatrix",b.projectionMatrix),he.setValue(B,"viewMatrix",b.matrixWorldInverse);const mn=he.map.cameraPosition;mn!==void 0&&mn.setValue(B,St.setFromMatrixPosition(b.matrixWorld)),Ut.logarithmicDepthBuffer&&he.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&he.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Ue=!0,Ti=!0)}if(N.isSkinnedMesh){he.setOptional(B,N,"bindMatrix"),he.setOptional(B,N,"bindMatrixInverse");const Oe=N.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),he.setValue(B,"boneTexture",Oe.boneTexture,x))}N.isBatchedMesh&&(he.setOptional(B,N,"batchingTexture"),he.setValue(B,"batchingTexture",N._matricesTexture,x),he.setOptional(B,N,"batchingIdTexture"),he.setValue(B,"batchingIdTexture",N._indirectTexture,x),he.setOptional(B,N,"batchingColorTexture"),N._colorsTexture!==null&&he.setValue(B,"batchingColorTexture",N._colorsTexture,x));const Ai=W.morphAttributes;if((Ai.position!==void 0||Ai.normal!==void 0||Ai.color!==void 0)&&kt.update(N,W,We),(Ue||Ct.receiveShadow!==N.receiveShadow)&&(Ct.receiveShadow=N.receiveShadow,he.setValue(B,"receiveShadow",N.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ke.envMap.value=Tt,Ke.flipEnvMap.value=Tt.isCubeTexture&&Tt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&k.environment!==null&&(Ke.envMapIntensity.value=k.environmentIntensity),Ue&&(he.setValue(B,"toneMappingExposure",M.toneMappingExposure),Ct.needsLights&&dc(Ke,Ti),ct&&X.fog===!0&&lt.refreshFogUniforms(Ke,ct),lt.refreshMaterialUniforms(Ke,X,G,Q,u.state.transmissionRenderTarget[b.id]),xs.upload(B,mr(Ct),Ke,x)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(xs.upload(B,mr(Ct),Ke,x),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&he.setValue(B,"center",N.center),he.setValue(B,"modelViewMatrix",N.modelViewMatrix),he.setValue(B,"normalMatrix",N.normalMatrix),he.setValue(B,"modelMatrix",N.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const Oe=X.uniformsGroups;for(let mn=0,gn=Oe.length;mn<gn;mn++){const _r=Oe[mn];U.update(_r,We),U.bind(_r,We)}}return We}function dc(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function uc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(b,k,W){D.get(b.texture).__webglTexture=k,D.get(b.depthTexture).__webglTexture=W;const X=D.get(b);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,k){const W=D.get(b);W.__webglFramebuffer=k,W.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,W=0){R=b,T=k,C=W;let X=!0,N=null,ct=!1,gt=!1;if(b){const Tt=D.get(b);if(Tt.__useDefaultFramebuffer!==void 0)Et.bindFramebuffer(B.FRAMEBUFFER,null),X=!1;else if(Tt.__webglFramebuffer===void 0)x.setupRenderTarget(b);else if(Tt.__hasExternalTextures)x.rebindTextures(b,D.get(b.texture).__webglTexture,D.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const At=b.depthTexture;if(Tt.__boundDepthTexture!==At){if(At!==null&&D.has(At)&&(b.width!==At.image.width||b.height!==At.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");x.setupDepthRenderbuffer(b)}}const Ot=b.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(gt=!0);const Ht=D.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?N=Ht[k][W]:N=Ht[k],ct=!0):b.samples>0&&x.useMultisampledRTT(b)===!1?N=D.get(b).__webglMultisampledFramebuffer:Array.isArray(Ht)?N=Ht[W]:N=Ht,L.copy(b.viewport),O.copy(b.scissor),z=b.scissorTest}else L.copy(dt).multiplyScalar(G).floor(),O.copy(Lt).multiplyScalar(G).floor(),z=zt;if(Et.bindFramebuffer(B.FRAMEBUFFER,N)&&X&&Et.drawBuffers(b,N),Et.viewport(L),Et.scissor(O),Et.setScissorTest(z),ct){const Tt=D.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,W)}else if(gt){const Tt=D.get(b.texture),Ot=k||0;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Tt.__webglTexture,W||0,Ot)}E=-1},this.readRenderTargetPixels=function(b,k,W,X,N,ct,gt){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let bt=D.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){Et.bindFramebuffer(B.FRAMEBUFFER,bt);try{const Tt=b.texture,Ot=Tt.format,Ht=Tt.type;if(!Ut.textureFormatReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ut.textureTypeReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-X&&W>=0&&W<=b.height-N&&B.readPixels(k,W,X,N,Wt.convert(Ot),Wt.convert(Ht),ct)}finally{const Tt=R!==null?D.get(R).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(b,k,W,X,N,ct,gt){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let bt=D.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&gt!==void 0&&(bt=bt[gt]),bt){const Tt=b.texture,Ot=Tt.format,Ht=Tt.type;if(!Ut.textureFormatReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ut.textureTypeReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=b.width-X&&W>=0&&W<=b.height-N){Et.bindFramebuffer(B.FRAMEBUFFER,bt);const At=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.bufferData(B.PIXEL_PACK_BUFFER,ct.byteLength,B.STREAM_READ),B.readPixels(k,W,X,N,Wt.convert(Ot),Wt.convert(Ht),0);const Kt=R!==null?D.get(R).__webglFramebuffer:null;Et.bindFramebuffer(B.FRAMEBUFFER,Kt);const ce=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ml(B,ce,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,At),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ct),B.deleteBuffer(At),B.deleteSync(ce),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,k=null,W=0){b.isTexture!==!0&&(Ii("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,b=arguments[1]);const X=Math.pow(2,-W),N=Math.floor(b.image.width*X),ct=Math.floor(b.image.height*X),gt=k!==null?k.x:0,bt=k!==null?k.y:0;x.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,W,0,0,gt,bt,N,ct),Et.unbindTexture()},this.copyTextureToTexture=function(b,k,W=null,X=null,N=0){b.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,b=arguments[1],k=arguments[2],N=arguments[3]||0,W=null);let ct,gt,bt,Tt,Ot,Ht,At,Kt,ce;const le=b.isCompressedTexture?b.mipmaps[N]:b.image;W!==null?(ct=W.max.x-W.min.x,gt=W.max.y-W.min.y,bt=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,Ot=W.min.y,Ht=W.isBox3?W.min.z:0):(ct=le.width,gt=le.height,bt=le.depth||1,Tt=0,Ot=0,Ht=0),X!==null?(At=X.x,Kt=X.y,ce=X.z):(At=0,Kt=0,ce=0);const Pe=Wt.convert(k.format),ee=Wt.convert(k.type);let Ct;k.isData3DTexture?(x.setTexture3D(k,0),Ct=B.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(x.setTexture2DArray(k,0),Ct=B.TEXTURE_2D_ARRAY):(x.setTexture2D(k,0),Ct=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,k.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,k.unpackAlignment);const en=B.getParameter(B.UNPACK_ROW_LENGTH),ne=B.getParameter(B.UNPACK_IMAGE_HEIGHT),We=B.getParameter(B.UNPACK_SKIP_PIXELS),jn=B.getParameter(B.UNPACK_SKIP_ROWS),Ue=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,le.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,Ot),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ht);const Ti=b.isDataArrayTexture||b.isData3DTexture,he=k.isDataArrayTexture||k.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const Ke=D.get(b),Ai=D.get(k),Oe=D.get(Ke.__renderTarget),mn=D.get(Ai.__renderTarget);Et.bindFramebuffer(B.READ_FRAMEBUFFER,Oe.__webglFramebuffer),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let gn=0;gn<bt;gn++)Ti&&B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,D.get(b).__webglTexture,N,Ht+gn),b.isDepthTexture?(he&&B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,D.get(k).__webglTexture,N,ce+gn),B.blitFramebuffer(Tt,Ot,ct,gt,At,Kt,ct,gt,B.DEPTH_BUFFER_BIT,B.NEAREST)):he?B.copyTexSubImage3D(Ct,N,At,Kt,ce+gn,Tt,Ot,ct,gt):B.copyTexSubImage2D(Ct,N,At,Kt,ce+gn,Tt,Ot,ct,gt);Et.bindFramebuffer(B.READ_FRAMEBUFFER,null),Et.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else he?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(Ct,N,At,Kt,ce,ct,gt,bt,Pe,ee,le.data):k.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,N,At,Kt,ce,ct,gt,bt,Pe,le.data):B.texSubImage3D(Ct,N,At,Kt,ce,ct,gt,bt,Pe,ee,le):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,N,At,Kt,ct,gt,Pe,ee,le.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,N,At,Kt,le.width,le.height,Pe,le.data):B.texSubImage2D(B.TEXTURE_2D,N,At,Kt,ct,gt,Pe,ee,le);B.pixelStorei(B.UNPACK_ROW_LENGTH,en),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ne),B.pixelStorei(B.UNPACK_SKIP_PIXELS,We),B.pixelStorei(B.UNPACK_SKIP_ROWS,jn),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ue),N===0&&k.generateMipmaps&&B.generateMipmap(Ct),Et.unbindTexture()},this.copyTextureToTexture3D=function(b,k,W=null,X=null,N=0){return b.isTexture!==!0&&(Ii("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,b=arguments[2],k=arguments[3],N=arguments[4]||0),Ii('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,k,W,X,N)},this.initRenderTarget=function(b){D.get(b).__webglFramebuffer===void 0&&x.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?x.setTextureCube(b,0):b.isData3DTexture?x.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?x.setTexture2DArray(b,0):x.setTexture2D(b,0),Et.unbindTexture()},this.resetState=function(){T=0,C=0,R=null,Et.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class ar{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new qt(t),this.density=e}clone(){return new ar(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Rp extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qe,this.environmentIntensity=1,this.environmentRotation=new Qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ac extends wi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ga=new Zt,$o=new sr,ds=new Ts,us=new I;class Lp extends Me{constructor(t=new Le,e=new ac){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(s),ds.radius+=o,t.ray.intersectsSphere(ds)===!1)return;ga.copy(s).invert(),$o.copy(t.ray).applyMatrix4(ga);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,r.start),p=Math.min(l.count,r.start+r.count);for(let g=f,_=p;g<_;g++){const m=l.getX(g);us.fromBufferAttribute(d,m),_a(us,m,c,s,t,e,this)}}else{const f=Math.max(0,r.start),p=Math.min(d.count,r.start+r.count);for(let g=f,_=p;g<_;g++)us.fromBufferAttribute(d,g),_a(us,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _a(i,t,e,n,s,o,r){const a=$o.distanceSqToPoint(i);if(a<e){const c=new I;$o.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;o.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Ne extends Re{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Cs extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new I,h=new Ft;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){const p=n+d/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(r[f]/t+1)/2,h.y=(r[f+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(a,3)),this.setAttribute("uv",new pe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Rt extends Le{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],f=[],p=[];let g=0;const _=[],m=n/2;let u=0;w(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(p,2));function w(){const M=new I,P=new I;let T=0;const C=(e-t)/n;for(let R=0;R<=o;R++){const E=[],y=R/o,L=y*(e-t)+t;for(let O=0;O<=s;O++){const z=O/s,H=z*c+a,$=Math.sin(H),q=Math.cos(H);P.x=L*$,P.y=-y*n+m,P.z=L*q,d.push(P.x,P.y,P.z),M.set($,C,q).normalize(),f.push(M.x,M.y,M.z),p.push(z,1-y),E.push(g++)}_.push(E)}for(let R=0;R<s;R++)for(let E=0;E<o;E++){const y=_[E][R],L=_[E+1][R],O=_[E+1][R+1],z=_[E][R+1];(t>0||E!==0)&&(h.push(y,L,z),T+=3),(e>0||E!==o-1)&&(h.push(L,O,z),T+=3)}l.addGroup(u,T,0),u+=T}function S(M){const P=g,T=new Ft,C=new I;let R=0;const E=M===!0?t:e,y=M===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,m*y,0),f.push(0,y,0),p.push(.5,.5),g++;const L=g;for(let O=0;O<=s;O++){const H=O/s*c+a,$=Math.cos(H),q=Math.sin(H);C.x=E*q,C.y=m*y,C.z=E*$,d.push(C.x,C.y,C.z),f.push(0,y,0),T.x=$*.5+.5,T.y=q*.5*y+.5,p.push(T.x,T.y),g++}for(let O=0;O<s;O++){const z=P+O,H=L+O;M===!0?h.push(H,H+1,z):h.push(H+1,H,z),R+=3}l.addGroup(u,R,M===!0?1:2),u+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Es extends Rt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Es(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cr extends Le{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const f=(e-t)/s,p=new I,g=new Ft;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){const u=o+m/n*r;p.x=d*Math.cos(u),p.y=d*Math.sin(u),c.push(p.x,p.y,p.z),l.push(0,0,1),g.x=(p.x/e+1)/2,g.y=(p.y/e+1)/2,h.push(g.x,g.y)}d+=f}for(let _=0;_<s;_++){const m=_*(n+1);for(let u=0;u<n;u++){const w=u+m,S=w,M=w+n+1,P=w+n+2,T=w+1;a.push(S,M,T),a.push(M,P,T)}}this.setIndex(a),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(l,3)),this.setAttribute("uv",new pe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class fe extends Le{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const h=[],d=new I,f=new I,p=[],g=[],_=[],m=[];for(let u=0;u<=n;u++){const w=[],S=u/n;let M=0;u===0&&r===0?M=.5/e:u===n&&c===Math.PI&&(M=-.5/e);for(let P=0;P<=e;P++){const T=P/e;d.x=-t*Math.cos(s+T*o)*Math.sin(r+S*a),d.y=t*Math.cos(r+S*a),d.z=t*Math.sin(s+T*o)*Math.sin(r+S*a),g.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(T+M,1-S),w.push(l++)}h.push(w)}for(let u=0;u<n;u++)for(let w=0;w<e;w++){const S=h[u][w+1],M=h[u][w],P=h[u+1][w],T=h[u+1][w+1];(u!==0||r>0)&&p.push(S,M,T),(u!==n-1||c<Math.PI)&&p.push(M,P,T)}this.setIndex(p),this.setAttribute("position",new pe(g,3)),this.setAttribute("normal",new pe(_,3)),this.setAttribute("uv",new pe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ye extends Le{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],h=new I,d=new I,f=new I;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const _=g/s*o,m=p/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(g/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const _=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,u=(s+1)*(p-1)+g,w=(s+1)*p+g;r.push(_,m,w),r.push(m,u,w)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(c,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class at extends wi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new qt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ss extends at{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ft(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ee(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new qt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Rs extends Me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Pp extends Rs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const oo=new Zt,va=new I,xa=new I;class cc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;va.setFromMatrixPosition(t.matrixWorld),e.position.copy(va),xa.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xa),e.updateMatrixWorld(),oo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(oo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Dp extends cc{constructor(){super(new Ie(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Mi*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ma extends Rs{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Dp}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ya=new Zt,Di=new I,ro=new I;class Ip extends cc{constructor(){super(new Ie(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ft(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Di.setFromMatrixPosition(t.matrixWorld),n.position.copy(Di),ro.copy(n.position),ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ro),n.updateMatrixWorld(),s.makeTranslation(-Di.x,-Di.y,-Di.z),ya.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya)}}class Sn extends Rs{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ip}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Bp extends Rs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Ea{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ee(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Up extends qn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jo);const Sa={type:"change"},lr={type:"start"},lc={type:"end"},fs=new sr,wa=new wn,Fp=Math.cos(70*Wa.DEG2RAD),ge=new I,De=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ao=1e-6;class kp extends Up{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new I,this.cursor=new I,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:di.ROTATE,MIDDLE:di.DOLLY,RIGHT:di.PAN},this.touches={ONE:li.ROTATE,TWO:li.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new I,this._lastQuaternion=new Xn,this._lastTargetPosition=new I,this._quat=new Xn().setFromUnitVectors(t.up,new I(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ea,this._sphericalDelta=new Ea,this._scale=1,this._panOffset=new I,this._rotateStart=new Ft,this._rotateEnd=new Ft,this._rotateDelta=new Ft,this._panStart=new Ft,this._panEnd=new Ft,this._panDelta=new Ft,this._dollyStart=new Ft,this._dollyEnd=new Ft,this._dollyDelta=new Ft,this._dollyDirection=new I,this._mouse=new Ft,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Op.bind(this),this._onPointerDown=Np.bind(this),this._onPointerUp=zp.bind(this),this._onContextMenu=jp.bind(this),this._onMouseWheel=Vp.bind(this),this._onKeyDown=Wp.bind(this),this._onTouchStart=Xp.bind(this),this._onTouchMove=qp.bind(this),this._onMouseDown=Gp.bind(this),this._onMouseMove=Hp.bind(this),this._interceptControlDown=Yp.bind(this),this._interceptControlUp=$p.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Sa),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;ge.copy(e).sub(this.target),ge.applyQuaternion(this._quat),this._spherical.setFromVector3(ge),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=De:n>Math.PI&&(n-=De),s<-Math.PI?s+=De:s>Math.PI&&(s-=De),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(ge.setFromSpherical(this._spherical),ge.applyQuaternion(this._quatInverse),e.copy(this.target).add(ge),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=ge.length();r=this._clampDistance(a*this._scale);const c=a-r;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),o=!!c}else if(this.object.isOrthographicCamera){const a=new I(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=c!==this.object.zoom;const l=new I(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(a),this.object.updateMatrixWorld(),r=ge.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(fs.origin.copy(this.object.position),fs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(fs.direction))<Fp?this.object.lookAt(this.target):(wa.setFromNormalAndCoplanarPoint(this.object.up,this.target),fs.intersectPlane(wa,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>ao||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ao||this._lastTargetPosition.distanceToSquared(this.target)>ao?(this.dispatchEvent(Sa),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?De/60*this.autoRotateSpeed*t:De/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ge.setFromMatrixColumn(e,0),ge.multiplyScalar(-t),this._panOffset.add(ge)}_panUp(t,e){this.screenSpacePanning===!0?ge.setFromMatrixColumn(e,1):(ge.setFromMatrixColumn(e,0),ge.crossVectors(this.object.up,ge)),ge.multiplyScalar(t),this._panOffset.add(ge)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;ge.copy(s).sub(this.target);let o=ge.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(De*this._rotateDelta.x/e.clientHeight),this._rotateUp(De*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(De*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-De*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(De*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-De*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(De*this._rotateDelta.x/e.clientHeight),this._rotateUp(De*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Ft,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Np(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Op(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function zp(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(lc),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Gp(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case di.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case di.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case di.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(lr)}function Hp(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Vp(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(lr),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(lc))}function Wp(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function Xp(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case li.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case li.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case li.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case li.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(lr)}function qp(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function jp(i){this.enabled!==!1&&i.preventDefault()}function Yp(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function $p(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Tn(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in d.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(d.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in d.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(d.morphAttributes[p])}if(t){let p;if(e)p=d.index.count;else if(d.attributes.position!==void 0)p=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const d=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)d.push(p.getX(g)+h);h+=i[f].attributes.position.count}c.setIndex(d)}for(const h in o){const d=ba(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const p=[];for(let _=0;_<r[h].length;++_)p.push(r[h][_][f]);const g=ba(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function ba(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new He(r,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,p=h.count;f<p;f++)for(let g=0;g<e;g++){const _=h.getComponent(f,g);a.setComponent(f+d,g,_)}}else r.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}class Jp{constructor(t){this.scene=t,this.group=new yt,this.neonElements=[],this.cityBuildings=[],this.vipLights=[],this.wallWashNeonMats=[],this.columnLedMats=[],this.billboardNeonMats=[],this.skywayTrails=[],this.artLightboxMats=[],this.stageCanvas=null,this.stageTexture=null,this.stageCtx=null,this.stagePhase=0,this.leftWallCanvas=null,this.leftWallCtx=null,this.leftWallTex=null,this.rightWallCanvas=null,this.rightWallCtx=null,this.rightWallTex=null,this.wallParticles=[],this.wallGenMode=0,this.lastWallGenSwitch=0,this.ceilingTubes=[],this.ceilingTubeMats=[],this.init(),this.scene.add(this.group)}init(){this.createFloor(),this.createWalls(),this.createGenerativeWallPanels(),this.createCeilingTrusses(),this.createCeilingLightTubes(),this.createWindowAndSkyline(),this.createAcousticPanels(),this.createNeonSigns(),this.createClubArtAndPosters(),this.createVIPLounge(),this.createStageScreen()}createFloor(){const t=new ue(26,24),e=new at({color:1447980,roughness:.16,metalness:.85}),n=new A(t,e);n.rotation.x=-Math.PI/2,n.receiveShadow=!0,this.group.add(n);const s=new Nt({color:61695,transparent:!0,opacity:.65});this.wallWashNeonMats.push(s);const o=new A(new ue(16,.06),s);o.rotation.x=-Math.PI/2,o.position.set(0,.006,-1.2),this.group.add(o);const r=new cr(4.2,4.28,64),a=new A(r,s);a.rotation.x=-Math.PI/2,a.position.set(0,.006,3.5),this.group.add(a);const c=new A(new ue(.06,14),s);c.rotation.x=-Math.PI/2,c.position.set(-5.8,.006,4);const l=new A(new ue(.06,14),s);l.rotation.x=-Math.PI/2,l.position.set(5.8,.006,4),this.group.add(c,l);for(let h=-.5;h<=8.5;h+=1.8){const d=new A(new ue(11.6,.02),s);d.rotation.x=-Math.PI/2,d.position.set(0,.005,h),this.group.add(d)}}createWalls(){const t=new at({color:2106428,roughness:.65,metalness:.35}),e=new A(new V(7,9,.4),t);e.position.set(-8.5,4.5,-9.8),e.receiveShadow=!0,this.group.add(e);const n=new A(new V(7,9,.4),t);n.position.set(8.5,4.5,-9.8),n.receiveShadow=!0,this.group.add(n);const s=new Nt({color:61695,transparent:!0,opacity:.85});this.wallWashNeonMats.push(s);const o=new A(new V(.06,8.2,.06),s);o.position.set(-5,4.5,-9.6);const r=new A(new V(.06,8.2,.06),s);r.position.set(5,4.5,-9.6),this.group.add(o,r);const a=new A(new V(24,1.8,.4),t);a.position.set(0,8.1,-9.8),this.group.add(a);const c=new A(new V(24,1.2,.4),t);c.position.set(0,.6,-9.8),this.group.add(c);const l=new A(new V(.4,9,24),t);l.position.set(-12,4.5,2),l.receiveShadow=!0,this.group.add(l);const h=new A(new V(.4,9,24),t);h.position.set(12,4.5,2),h.receiveShadow=!0,this.group.add(h);const d=new at({color:1580078,roughness:.8,metalness:.25}),f=new A(new V(26,.4,24),d);f.position.set(0,9,2),this.group.add(f);const p=[{x:-11.7,z:-1.5},{x:-11.7,z:6.5},{x:11.7,z:-1.5},{x:11.7,z:6.5}],g=new at({color:2501444,roughness:.55,metalness:.45}),_=new Nt({color:61695});this.columnLedMats.push(_),p.forEach(C=>{const R=new A(new V(.8,9,1.2),g);R.position.set(C.x,4.5,C.z),R.castShadow=!0,R.receiveShadow=!0,this.group.add(R);const E=C.x<0?C.x+.38:C.x-.38,y=new A(new V(.04,8.8,.08),_);y.position.set(E,4.5,C.z),this.group.add(y)});const m=new Nt({color:16711807,transparent:!0,opacity:.85});this.wallWashNeonMats.push(m);const u=new A(new V(.06,.06,23.6),m);u.position.set(-11.75,.04,2);const w=new A(new V(.06,.06,23.6),m);w.position.set(11.75,.04,2);const S=new A(new V(23.6,.06,.06),m);S.position.set(0,.04,-9.75),this.group.add(u,w,S);const M=new A(new V(.06,.06,23.6),m);M.position.set(-11.75,8.75,2);const P=new A(new V(.06,.06,23.6),m);P.position.set(11.75,8.75,2);const T=new A(new V(23.6,.06,.06),m);T.position.set(0,8.75,-9.75),this.group.add(M,P,T)}createCeilingTrusses(){const t=new at({color:2369336,metalness:.95,roughness:.2}),e=[],n=(l,h,d,f,p)=>{const g=Math.hypot(f-l,p-d),_=Math.atan2(f-l,p-d),m=.03,u=new Rt(m,m,g,8),w=u.clone();w.rotateX(Math.PI/2),w.rotateY(_),w.translate((l+f)/2,h+.18,(d+p)/2),e.push(w);const S=u.clone();S.rotateX(Math.PI/2),S.rotateY(_),S.translate((l+f)/2-.15*Math.cos(_),h-.12,(d+p)/2+.15*Math.sin(_)),e.push(S);const M=u.clone();M.rotateX(Math.PI/2),M.rotateY(_),M.translate((l+f)/2+.15*Math.cos(_),h-.12,(d+p)/2-.15*Math.sin(_)),e.push(M),u.dispose()};n(-5.5,8.25,-9.2,-5.5,11),n(5.5,8.25,-9.2,5.5,11),n(-11.5,8.25,-2,11.5,-2),n(-11.5,8.25,4.5,11.5,4.5),n(-11.5,8.25,9.8,11.5,9.8);const s=Tn(e);e.forEach(l=>l.dispose());const o=new A(s,t);o.castShadow=!0,this.group.add(o);const r=new at({color:1118746,metalness:.9,roughness:.3}),a=new Nt({color:61695});this.wallWashNeonMats.push(a),[{x:-4,z:-2,rotX:Math.PI/4,rotY:Math.PI/6},{x:4,z:-2,rotX:Math.PI/4,rotY:-Math.PI/6},{x:-3,z:4.5,rotX:Math.PI/6,rotY:Math.PI/4},{x:3,z:4.5,rotX:Math.PI/6,rotY:-Math.PI/4},{x:0,z:4.5,rotX:0,rotY:0}].forEach(l=>{const h=new yt;h.position.set(l.x,8,l.z),h.rotation.set(l.rotX,l.rotY,0);const d=new A(new Rt(.14,.18,.45,16),r);d.rotation.x=Math.PI/2,h.add(d);const f=new A(new Cs(.13,16),a);f.position.z=.23,h.add(f),this.group.add(h)})}createWindowAndSkyline(){const t=new yt;t.position.set(0,0,-14);const e=document.createElement("canvas");e.width=1024,e.height=512;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,512);s.addColorStop(0,"#03040a"),s.addColorStop(.4,"#0e081e"),s.addColorStop(.75,"#1e0836"),s.addColorStop(.92,"#ff0055"),s.addColorStop(1,"#ffaa00"),n.fillStyle=s,n.fillRect(0,0,1024,512),n.fillStyle="rgba(0, 240, 255, 0.12)",n.beginPath(),n.arc(512,450,280,0,Math.PI*2),n.fill();const o=new Ne(e),r=new A(new ue(54,26),new Nt({map:o}));r.position.set(0,7.5,-4.5),t.add(r);const a=document.createElement("canvas");a.width=512,a.height=512;const c=a.getContext("2d");c.fillStyle="#06070d",c.fillRect(0,0,512,512);const l=["#00f0ff","#ff007f","#ffd700","#00ff88","#ffffff","#ff6600"];for(let R=12;R<500;R+=20)for(let E=12;E<500;E+=16)Math.random()<.42&&(c.fillStyle=l[Math.floor(Math.random()*l.length)],c.shadowColor=c.fillStyle,c.shadowBlur=6,c.fillRect(E,R,8,12));const h=new Ne(a);h.wrapS=Ni,h.wrapT=Ni,h.repeat.set(1.5,3);const d=new at({color:1119007,map:h,roughness:.3,metalness:.7,emissive:1119007,emissiveIntensity:.6}),f=[61695,16711807,16764928,65416,16777215],p=[];for(let R=0;R<55;R++){const E=.9+Math.random()*1.8,y=4.5+Math.random()*9.5,L=.9+Math.random()*1.8,O=-22+R*.8+(Math.random()-.5)*.4,z=(Math.random()-.5)*4,H=new V(E,y,L);H.applyMatrix4(new Zt().makeTranslation(O,y/2-1,z)),p.push(H);const $=new fe(.08,8,8),q=f[Math.floor(Math.random()*f.length)],Q=new Nt({color:q}),G=new A($,Q);G.position.set(O,y-.9,z),t.add(G),this.cityBuildings.push(G)}const g=Tn(p);p.forEach(R=>R.dispose()),t.add(new A(g,d));const _=(R,E,y,L,O)=>{const z=document.createElement("canvas");z.width=512,z.height=128;const H=z.getContext("2d");H.fillStyle="#060812",H.fillRect(0,0,512,128),H.font="900 48px Orbitron, sans-serif",H.fillStyle=O,H.shadowColor=O,H.shadowBlur=20,H.textAlign="center",H.textBaseline="middle",H.fillText(R,256,64);const $=new Ne(z),q=new A(new ue(3.6,.9),new Nt({map:$,transparent:!0,opacity:.9}));q.position.set(E,y,L),t.add(q)};_("⚡ JMF 24/7 ⚡",-6,9.5,-2,"#00f0ff"),_("● CYBER RADIO ●",5.5,10.2,-1.5,"#ff007f"),_("NEO TOKYO",0,11.5,-3,"#00ff88");const m=new Nt({color:61695,transparent:!0,opacity:.8}),u=new Nt({color:16711765,transparent:!0,opacity:.8});for(let R=0;R<6;R++){const E=new A(new Rt(.04,.04,3.2,8),R%2===0?m:u);E.rotation.z=Math.PI/2;const y=3.5+R*1.1,L=-18+R*6;E.position.set(L,y,-1+R%3*.8),t.add(E),this.skywayTrails.push({mesh:E,speed:.08+R%3*.04,dir:R%2===0?1:-1})}const w=new at({color:1710886,metalness:.9,roughness:.2}),S=[-4.5,-1.5,1.5,4.5].map(R=>{const E=new V(.14,7,.2);return E.applyMatrix4(new Zt().makeTranslation(R,4.7,-9.8)),E}),M=new V(12,.14,.2);M.applyMatrix4(new Zt().makeTranslation(0,5,-9.8)),S.push(M);const P=Tn(S);S.forEach(R=>R.dispose()),this.group.add(new A(P,w));const T=new Ss({color:1122867,transparent:!0,opacity:.25,roughness:.1,metalness:.1,transmission:.6,ior:1.5}),C=new A(new ue(12,7),T);C.position.set(0,4.7,-9.75),this.group.add(C),this.group.add(t)}createClubArtAndPosters(){const t=(e,n,s,o,r,a,c,l)=>{const h=document.createElement("canvas");h.width=512,h.height=768;const d=h.getContext("2d"),f=d.createLinearGradient(0,0,512,768);f.addColorStop(0,"#06070e"),f.addColorStop(1,"#12081f"),d.fillStyle=f,d.fillRect(0,0,512,768),d.strokeStyle=c,d.lineWidth=4,d.shadowColor=c,d.shadowBlur=15,d.beginPath(),d.arc(256,340,160,0,Math.PI*2),d.stroke(),d.strokeStyle=l,d.lineWidth=2,d.beginPath();for(let w=0;w<12;w++)d.moveTo(96,440+w*16),d.lineTo(416,440+w*16);d.stroke(),d.font="900 36px Orbitron, sans-serif",d.fillStyle="#ffffff",d.textAlign="center",d.fillText(e,256,120),d.font='700 20px "Space Grotesk", sans-serif',d.fillStyle=c,d.fillText(n,256,170),d.font="800 16px Orbitron, sans-serif",d.fillStyle=l,d.fillText("JMF 24/7 SOUND SYSTEM",256,710);const p=new Ne(h),g=new at({map:p,emissive:1118498,emissiveIntensity:.6,roughness:.2,metalness:.8});this.artLightboxMats.push(g);const _=new A(new ue(2,3),g);_.position.set(s,o,r),_.rotation.y=a,this.group.add(_);const m=new Nt({color:c});this.wallWashNeonMats.push(m);const u=new A(new V(2.08,3.08,.06),new at({color:395020}));u.position.set(s+(a>0?-.04:.04),o,r),u.rotation.y=a,this.group.add(u)};t("UNDERGROUND","LIVE ELECTRONIC SETS",-11.72,4.8,-4.5,Math.PI/2,"#00f0ff","#ff007f"),t("ACID MATRIX","ANALOG MODULAR SYNTH",-11.72,4.8,1.2,Math.PI/2,"#00ff88","#ffd700"),t("CYBER SESSIONS","TOKYO NIGHTS & BASS",11.72,4.8,-4.5,-Math.PI/2,"#ff007f","#00f0ff"),t("DEEP SUB","PRO HARDWARE BROADCAST",11.72,4.8,1.2,-Math.PI/2,"#9d4edd","#00f0ff")}createAcousticPanels(){const t=new at({color:1579044,roughness:.95,metalness:.05}),e=(n,s)=>{const o=new yt;for(let r=0;r<3;r++)for(let a=0;a<6;a++){const c=new A(new V(.9,.9,.12),t);c.position.set((a-2.5)*1.2,3+r*1.2,0),c.rotation.z=(r+a)%2===0?0:Math.PI/4,o.add(c)}o.position.set(n,0,1),o.rotation.y=s,this.group.add(o)};e(-11.75,Math.PI/2),e(11.75,-Math.PI/2)}createNeonSigns(){const t=new A(new V(5.2,1.4,.1),new at({color:328968,roughness:.5}));t.position.set(0,8,-9.5),this.group.add(t);const e=new Nt({color:16711748}),n=new A(new V(5,.05,.04),e);n.position.set(0,8.6,-9.42);const s=new A(new V(5,.05,.04),e);s.position.set(0,7.4,-9.42),this.group.add(n,s);const o=document.createElement("canvas");o.width=1024,o.height=256;const r=o.getContext("2d");r.fillStyle="#050508",r.fillRect(0,0,1024,256),r.font="900 80px Orbitron, sans-serif",r.fillStyle="#00f0ff",r.shadowColor="#00f0ff",r.shadowBlur=24,r.textAlign="center",r.textBaseline="middle",r.fillText("JMF RADIO",512,90),r.font="800 36px Orbitron, sans-serif",r.fillStyle="#ff0044",r.shadowColor="#ff0044",r.shadowBlur=18,r.fillText("● 24/7 LIVE ON AIR ●",512,180);const a=new Ne(o),c=new Nt({map:a,transparent:!0}),l=new A(new ue(4.8,1.15),c);l.position.set(0,8,-9.42),this.group.add(l);const h=new Nt({color:61695}),d=[];for(let p=0;p<9;p++){const g=.6+Math.sin(p*.7)*.9,_=new V(.08,g,.05);_.applyMatrix4(new Zt().makeTranslation(-11.7,6,-3+p*.45)),d.push(_)}const f=Tn(d);d.forEach(p=>p.dispose()),this.group.add(new A(f,h)),this.neonElements.push(h)}createVIPLounge(){const t=new yt;t.position.set(-7.5,0,3.5),t.rotation.y=Math.PI/2;const e=new at({color:1446431,roughness:.5,metalness:.2}),n=new at({color:10309341,roughness:.6}),s=new A(new V(4.2,.45,1.1),e);s.position.set(0,.225,0),s.castShadow=!0,s.receiveShadow=!0,t.add(s);const o=new A(new V(4.2,.9,.35),e);o.position.set(0,.8,-.4),t.add(o);const r=new A(new V(.35,.7,1.1),e);r.position.set(-2,.6,0),t.add(r);for(let S=0;S<4;S++){const M=new A(new V(.5,.45,.18),n);M.position.set(-1.4+S*.9,.55,-.25),M.rotation.x=-Math.PI/16,t.add(M)}const a=new A(new V(3,.45,1.1),e);a.position.set(0,.225,2.4),a.castShadow=!0,t.add(a);const c=new A(new V(3,.9,.35),e);c.position.set(0,.8,2.8),t.add(c);const l=new Ss({color:1118498,transparent:!0,opacity:.6,roughness:.1,metalness:.3,transmission:.7}),h=new A(new V(2.4,.05,1),l);h.position.set(0,.45,1.2),t.add(h);const d=new A(new V(2.2,.4,.8),new at({color:658194,roughness:.3,metalness:.8}));d.position.set(0,.2,1.2),t.add(d);const f=new Rt(.08,.1,.2,16),p=new at({color:16711807,emissive:16711807,emissiveIntensity:.8,roughness:.1}),g=new A(f,p);g.position.set(0,.58,1.2),t.add(g),this.vipLights.push(p);const _=document.createElement("canvas");_.width=512,_.height=128;const m=_.getContext("2d");m.fillStyle="#05060a",m.fillRect(0,0,512,128),m.font="900 48px Orbitron, sans-serif",m.fillStyle="#ffd000",m.shadowColor="#ffd000",m.shadowBlur=16,m.textAlign="center",m.textBaseline="middle",m.fillText("VIP LOUNGE",256,64);const u=new Ne(_),w=new A(new ue(2.4,.6),new Nt({map:u}));w.position.set(0,3.2,-.6),t.add(w),this.group.add(t)}createStageScreen(){const t=new yt;t.position.set(0,0,11.2),this.stageCanvas=document.createElement("canvas"),this.stageCanvas.width=1024,this.stageCanvas.height=512,this.stageCtx=this.stageCanvas.getContext("2d"),this.stageTexture=new Ne(this.stageCanvas),this.stageTexture.minFilter=Te,this.stageTexture.magFilter=Te;const e=new ue(10.5,5.2),n=new Nt({map:this.stageTexture,side:fn}),s=new A(e,n);s.position.set(0,4.4,-.1),s.rotation.y=Math.PI,t.add(s);const o=new at({color:460815,metalness:.9,roughness:.2}),r=new A(new V(11,.2,.3),o);r.position.set(0,7.1,0);const a=new A(new V(11,.3,.3),o);a.position.set(0,1.7,0);const c=new A(new V(.3,5.6,.3),o);c.position.set(-5.35,4.4,0);const l=new A(new V(.3,5.6,.3),o);l.position.set(5.35,4.4,0),t.add(r,a,c,l);const h=new Nt({color:61695}),d=new A(new V(10.7,.04,.04),h);d.position.set(0,7,-.15),t.add(d);const f=new A(new V(12,.5,2.5),new at({color:855576,metalness:.7,roughness:.3}));f.position.set(0,.25,-1),t.add(f);const p=(g,_,m)=>{const u=document.createElement("canvas");u.width=512,u.height=128;const w=u.getContext("2d");w.fillStyle="#05060d",w.fillRect(0,0,512,128),w.font="900 44px Orbitron, sans-serif",w.fillStyle=m,w.shadowColor=m,w.shadowBlur=18,w.textAlign="center",w.textBaseline="middle",w.fillText(g,256,64);const S=new Ne(u),M=new A(new ue(3.6,.9),new Nt({map:S}));M.position.set(_,6.2,3.5),M.rotation.y=_<0?Math.PI/2:-Math.PI/2,this.group.add(M)};p("VIP LOUNGE",-11.75,"#ff007f"),p("COCKTAIL BAR",11.75,"#00f0ff"),this.group.add(t),this.drawInitialStageScreen()}setTrackInfo(t,e,n,s){this.currentTrack=t,this.nextTrack=e,this.elapsedTime=n||0,this.duration=s||180}drawInitialStageScreen(){if(!this.stageCtx)return;const t=this.stageCtx;t.fillStyle="#05060c",t.fillRect(0,0,1024,512),t.font="900 76px Orbitron, sans-serif",t.fillStyle="#ffffff",t.shadowColor="#00f0ff",t.shadowBlur=24,t.textAlign="center",t.textBaseline="middle",t.fillText("JMF RADIO",512,180),t.font='700 22px "Space Grotesk", sans-serif',t.fillStyle="#00f0ff",t.shadowColor="#00f0ff",t.shadowBlur=12,t.fillText("● 24/7 PRO VIRTUAL DJ ● ON AIR ●",512,240),this.stageTexture&&(this.stageTexture.needsUpdate=!0)}updateStageScreen(t,e){var H,$,q,Q;if(!this.stageCtx)return;const n=this.stageCtx,s=1024,o=512,r=performance.now();this.vjMode===void 0&&(this.vjMode=0,this.lastVJSwitch=r,this.spectrumPeaks=new Float32Array(48),this.scrollTickerX=0,this.radialAngle=0),(r-this.lastVJSwitch>18e3||t.bass>.88&&Math.random()<.03&&r-this.lastVJSwitch>5e3)&&(this.vjMode=(this.vjMode+1)%5,this.lastVJSwitch=r);const a=e?"#"+e.primary.toString(16).padStart(6,"0"):"#00f0ff",c=e?"#"+e.secondary.toString(16).padStart(6,"0"):"#ff007f",l=e?"#"+e.accent.toString(16).padStart(6,"0"):"#9d4edd";n.fillStyle="rgba(5, 6, 14, 0.28)",n.fillRect(0,0,s,o);const h=t.bass||0,d=t.beat||0,f=t.treble||0,p=t.rawArray||[],g=r*.002;if(this.vjMode===0){n.lineWidth=3+h*4;for(let G=0;G<4;G++){n.beginPath(),n.strokeStyle=G%2===0?a:c,n.shadowColor=n.strokeStyle,n.shadowBlur=14+h*16;for(let et=0;et<s;et+=16){const st=p[et/s*32|0]||0,dt=o/2+Math.sin(et*.015+g*2+G)*(40+h*70)+st/255*50;et===0?n.moveTo(et,dt):n.lineTo(et,dt)}n.stroke()}}else if(this.vjMode===1){const et=(s-120)/40;for(let st=0;st<40;st++){const Lt=(p[st%p.length]||0)/255*260*(1+h*.5);this.spectrumPeaks[st]=Math.max(Lt,(this.spectrumPeaks[st]||0)*.92);const zt=60+st*et,Y=o-60-this.spectrumPeaks[st],j=n.createLinearGradient(0,Y,0,o-60);j.addColorStop(0,c),j.addColorStop(.5,a),j.addColorStop(1,"rgba(0, 240, 255, 0.1)"),n.fillStyle=j,n.shadowColor=a,n.shadowBlur=10,n.fillRect(zt+2,Y,et-4,this.spectrumPeaks[st])}}else if(this.vjMode===2){n.strokeStyle=a,n.shadowColor=a,n.shadowBlur=12,n.lineWidth=1.5;const G=o*.45;for(let et=-s;et<s*2;et+=64)n.beginPath(),n.moveTo(s/2,G),n.lineTo(et+Math.sin(g)*40,o),n.stroke();for(let et=G;et<o;et+=24+h*12)n.beginPath(),n.moveTo(0,et),n.lineTo(s,et),n.stroke()}else if(this.vjMode===3){this.radialAngle+=.02+h*.04;const G=s/2,et=o/2;for(let st=0;st<5;st++){const dt=(st*50+g*80%250)*(1+h*.3);n.beginPath(),n.arc(G,et,dt,0,Math.PI*2),n.strokeStyle=st%2===0?a:c,n.shadowColor=n.strokeStyle,n.shadowBlur=16,n.lineWidth=2+d*4,n.stroke()}}else{n.lineWidth=3,n.strokeStyle=l,n.shadowColor=l,n.shadowBlur=20,n.beginPath();for(let G=0;G<Math.PI*2;G+=.05){const et=s/2+Math.sin(G*3+g*3)*(180+h*60),st=o/2+Math.cos(G*2+g*2)*(120+f*50);G===0?n.moveTo(et,st):n.lineTo(et,st)}n.closePath(),n.stroke()}n.fillStyle="rgba(5, 6, 12, 0.75)",n.fillRect(0,0,s,52),n.fillStyle="#ff0055",n.shadowColor="#ff0055",n.shadowBlur=12,n.beginPath(),n.arc(32,26,7+d*3,0,Math.PI*2),n.fill(),n.font="800 14px Orbitron, sans-serif",n.fillStyle="#ffffff",n.shadowBlur=0,n.textAlign="left",n.textBaseline="middle",n.fillText("ON AIR  |  JMF RADIO 24/7",52,26);const _=(H=this.currentTrack)==null?void 0:H.genre,m=_?(_.name||"ALL STYLES").replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\s]+/u,"").trim():"ALL STYLES",u=(_==null?void 0:_.color)||"#00f0ff";n.font="900 13px Orbitron, sans-serif";const w=n.measureText(m).width+24,S=512-w/2;n.fillStyle="rgba(0, 0, 0, 0.6)",n.strokeStyle=u,n.lineWidth=1.5,n.shadowColor=u,n.shadowBlur=10,n.beginPath(),n.roundRect(S,12,w,28,14),n.fill(),n.stroke(),n.fillStyle="#ffffff",n.textAlign="center",n.fillText(m,512,26);const M=(($=this.currentTrack)==null?void 0:$.bpm)||128,P=Math.floor(this.elapsedTime/60),T=Math.floor(this.elapsedTime%60).toString().padStart(2,"0"),C=Math.floor(this.duration/60),R=Math.floor(this.duration%60).toString().padStart(2,"0");n.font="700 13px Orbitron, sans-serif",n.fillStyle="#00f0ff",n.shadowColor="#00f0ff",n.shadowBlur=8,n.textAlign="right",n.fillText(`BPM: ${M}  |  ${P}:${T} / ${C}:${R}`,s-24,26);const E=(q=this.currentTrack)!=null&&q.artist?this.currentTrack.artist.toUpperCase():"JMF RESIDENT DJ",y=(Q=this.currentTrack)!=null&&Q.title?this.currentTrack.title.toUpperCase():"LIVE AUDIO BROADCAST";n.save(),n.translate(512,135);const L=1+(t.bass||0)*.08;n.scale(L,L),n.font="900 42px Orbitron, sans-serif",n.fillStyle="#ffffff",n.shadowColor=(t.bass||0)>.65?c:l,n.shadowBlur=20+(t.bass||0)*20,n.textAlign="center",n.textBaseline="middle",n.fillText(E.length>28?E.substring(0,26)+"...":E,0,0),n.restore(),n.save(),n.font='700 26px "Space Grotesk", sans-serif',n.fillStyle=l,n.shadowColor=l,n.shadowBlur=14,n.textAlign="center",n.textBaseline="middle";const O=n.measureText(y).width;O>800?(this.scrollTickerX=(this.scrollTickerX-1.2)%(O+200),n.fillText(y,512+this.scrollTickerX,195),n.fillText(y,512+this.scrollTickerX+O+200,195)):n.fillText(y,512,195),n.restore();const z=["CYBER WAVES","SPECTRUM PEAKS","HYPERSPACE GRID","RADIAL ORBIT","VECTOR SCOPE"];n.font="700 11px Orbitron, sans-serif",n.fillStyle="rgba(148, 163, 184, 0.4)",n.shadowBlur=0,n.textAlign="left",n.fillText(`[ VJ: ${z[this.vjMode]} ]`,24,o-18),this.stageTexture&&(this.stageTexture.needsUpdate=!0)}update(t,e){const n=performance.now()*.002,s=t?t.bass:0,o=t?t.beat:0;for(let r=0;r<this.cityBuildings.length;r++)this.cityBuildings[r].scale.setScalar(.8+.4*Math.sin(n*2+r));for(let r of this.skywayTrails)r.mesh.position.x+=r.speed*r.dir,r.dir>0&&r.mesh.position.x>22?r.mesh.position.x=-22:r.dir<0&&r.mesh.position.x<-22&&(r.mesh.position.x=22);if(e){for(let r of this.vipLights)r.emissive.setHex(e.accent||16711807),r.emissiveIntensity=.5+s*1.5;for(let r of this.columnLedMats)r.color.setHex(e.primary||61695);for(let r of this.wallWashNeonMats)r.opacity=.45+s*.45+o*.2,r.color&&e.primary&&r.color.setHex(e.primary);for(let r of this.artLightboxMats)r.emissiveIntensity=.4+s*.6+o*.4}if(this.ceilingTubes.length>0){const r=e?e.primary:61695,a=e?e.secondary:16711807,c=e?e.accent:10309341;for(let l=0;l<this.ceilingTubes.length;l++){const h=this.ceilingTubes[l],d=Math.sin(n*3.5+h.gridX*.6+h.gridZ*.6),f=Math.cos(n*2+h.gridX*.4)*.15;h.mesh.position.y=h.baseY+f+s*.2;const p=.45+d*.35+s*.4+o*.3;h.mat.opacity=Math.min(1,p),d>.4?h.mat.color.setHex(r):d<-.4?h.mat.color.setHex(a):h.mat.color.setHex(c)}}this.updateGenerativeWallPanels(t,e),this.updateStageScreen(t,e)}createCeilingLightTubes(){const t=new Rt(.025,.025,1.8,12),e=new Rt(.004,.004,1.2,6),n=new at({color:1118746,metalness:.9,roughness:.3}),s=6,o=6,r=-5,a=5,c=-3.5,l=7.5;for(let h=0;h<s;h++)for(let d=0;d<o;d++){const f=r+d/(o-1)*(a-r),p=c+h/(s-1)*(l-c),g=6.8+(h+d)%2*.35,_=new yt;_.position.set(f,g,p);const m=new A(e,n);m.position.y=1.5,_.add(m);const u=new Nt({color:(h+d)%2===0?61695:16711807,transparent:!0,opacity:.8});this.ceilingTubeMats.push(u);const w=new A(t,u);_.add(w);const S=new at({color:3356230,metalness:.95,roughness:.2}),M=new A(new Rt(.03,.03,.04,12),S);M.position.y=.9;const P=new A(new Rt(.03,.03,.04,12),S);P.position.y=-.9,_.add(M,P),this.group.add(_),this.ceilingTubes.push({mesh:_,mat:u,baseY:g,gridX:d,gridZ:h})}}createGenerativeWallPanels(){this.leftWallCanvas=document.createElement("canvas"),this.leftWallCanvas.width=512,this.leftWallCanvas.height=256,this.leftWallCtx=this.leftWallCanvas.getContext("2d"),this.leftWallTex=new Ne(this.leftWallCanvas),this.leftWallTex.minFilter=Te,this.leftWallTex.magFilter=Te;const t=new ue(5.8,3.2),e=new Nt({map:this.leftWallTex}),n=new A(t,e);n.position.set(-11.72,5,2),n.rotation.y=Math.PI/2,this.group.add(n);const s=new at({color:658194,metalness:.9,roughness:.2}),o=new A(new V(.08,3.32,5.92),s);o.position.set(-11.76,5,2),this.group.add(o),this.rightWallCanvas=document.createElement("canvas"),this.rightWallCanvas.width=512,this.rightWallCanvas.height=256,this.rightWallCtx=this.rightWallCanvas.getContext("2d"),this.rightWallTex=new Ne(this.rightWallCanvas),this.rightWallTex.minFilter=Te,this.rightWallTex.magFilter=Te;const r=new Nt({map:this.rightWallTex}),a=new A(t,r);a.position.set(11.72,5,2),a.rotation.y=-Math.PI/2,this.group.add(a);const c=new A(new V(.08,3.32,5.92),s);c.position.set(11.76,5,2),this.group.add(c),this.wallParticles=[];for(let l=0;l<70;l++)this.wallParticles.push({x:Math.random()*1024,y:Math.random()*512,vx:(Math.random()-.5)*2,vy:(Math.random()-.5)*2,rad:1.5+Math.random()*3.5,colorIdx:l%4});this.wallGenMode=0,this.lastWallGenSwitch=performance.now(),this.lastWallGenDraw=0}updateGenerativeWallPanels(t,e){if(!this.leftWallCtx||!this.rightWallCtx)return;const n=performance.now();if(n-this.lastWallGenDraw<40)return;this.lastWallGenDraw=n;const s=n*.002,o=t?t.bass:0,r=t?t.beat:0,a=t?t.treble:0,c=t&&t.rawArray?t.rawArray:[];(n-this.lastWallGenSwitch>15e3||o>.9&&Math.random()<.02&&n-this.lastWallGenSwitch>6e3)&&(this.wallGenMode=(this.wallGenMode+1)%4,this.lastWallGenSwitch=n);const l=e?"#"+e.primary.toString(16).padStart(6,"0"):"#00f0ff",h=e?"#"+e.secondary.toString(16).padStart(6,"0"):"#ff007f",d=e?"#"+e.accent.toString(16).padStart(6,"0"):"#9d4edd",f=[l,h,d,"#ffffff"],p=this.leftWallCtx,g=this.rightWallCtx,_=this.leftWallCanvas.width,m=this.leftWallCanvas.height;if(p.shadowBlur=0,g.shadowBlur=0,p.fillStyle="rgba(6, 7, 14, 0.25)",p.fillRect(0,0,_,m),g.fillStyle="rgba(6, 7, 14, 0.25)",g.fillRect(0,0,_,m),this.wallGenMode===0){for(let u of this.wallParticles){const w=(u.x*.5+_)%_,S=(u.y*.5+m)%m,M=Math.sin(w*.012+s)*Math.cos(S*.012+s)*Math.PI*2,P=2+o*6+r*4;u.vx=Math.cos(M)*P,u.vy=Math.sin(M)*P,u.x=(u.x+u.vx+1024)%1024,u.y=(u.y+u.vy+512)%512;const T=u.x*.5,C=u.y*.5,R=f[u.colorIdx%f.length];p.fillStyle=R,p.beginPath(),p.arc(T,C,Math.max(1.2,u.rad*.65*(1+o*.8)),0,Math.PI*2),p.fill(),g.fillStyle=R,g.beginPath(),g.arc(_-T,C,Math.max(1.2,u.rad*.65*(1+a*.8)),0,Math.PI*2),g.fill()}p.strokeStyle="rgba(0, 240, 255, 0.18)",p.beginPath();for(let u=0;u<this.wallParticles.length-1;u+=2)p.moveTo(this.wallParticles[u].x*.5,this.wallParticles[u].y*.5),p.lineTo(this.wallParticles[u+1].x*.5,this.wallParticles[u+1].y*.5);p.stroke()}else if(this.wallGenMode===1){const u=_/2,w=m/2;for(let S=1;S<=8;S++){const M=(S*24+s*60%175)*(1+o*.25),P=S%2===0?l:h;p.strokeStyle=P,p.lineWidth=1.5+(S%2===0?r*2.5:.7),p.save(),p.translate(u,w),p.rotate(s*.8+S*.4),p.strokeRect(-M/2,-M/2,M,M),p.restore(),g.strokeStyle=P,g.lineWidth=1.5+(S%2===0?a*2.5:.7),g.save(),g.translate(u,w),g.rotate(-s*.8-S*.4),g.beginPath();for(let T=0;T<6;T++){const C=T/6*Math.PI*2,R=Math.cos(C)*M,E=Math.sin(C)*M;T===0?g.moveTo(R,E):g.lineTo(R,E)}g.closePath(),g.stroke(),g.restore()}}else if(this.wallGenMode===2){p.font="700 11px monospace",g.font="700 11px monospace";const u=32,w=_/u;for(let S=0;S<u;S++){const M=c[S%c.length]||0,P=(Math.sin(s*3+S*.5)*100+128+s*40%256)%256,T=String.fromCharCode(12448+(S+s*10|0)%96),C=M>.55?"#ffffff":S%2===0?l:h;p.fillStyle=C,p.fillText(T,S*w+4,P),g.fillStyle=C,g.fillText(T,_-(S*w+10),P)}p.strokeStyle=d,p.lineWidth=2,p.beginPath();for(let S=0;S<_;S+=12){const M=c[S/_*32|0]||0,P=m-30-M*90*(1+o*.5);S===0?p.moveTo(S,P):p.lineTo(S,P)}p.stroke()}else{const u=_/2,w=m*.55,S=55*(1+o*.15),M=p.createLinearGradient(0,w-S,0,w+S);M.addColorStop(0,"#ffd700"),M.addColorStop(.5,"#ff007f"),M.addColorStop(1,"#9d4edd"),p.fillStyle=M,p.beginPath(),p.arc(u,w,S,Math.PI,Math.PI*2),p.fill(),g.fillStyle=M,g.beginPath(),g.arc(u,w,S,Math.PI,Math.PI*2),g.fill(),p.strokeStyle=l,p.lineWidth=1.2;for(let P=-_;P<_*2;P+=36)p.beginPath(),p.moveTo(u,w),p.lineTo(P+Math.sin(s)*15,m),p.stroke();for(let P=w;P<m;P+=12+o*6)p.beginPath(),p.moveTo(0,P),p.lineTo(_,P),p.stroke();g.strokeStyle=l,g.lineWidth=1.2;for(let P=-_;P<_*2;P+=36)g.beginPath(),g.moveTo(u,w),g.lineTo(P-Math.sin(s)*15,m),g.stroke();for(let P=w;P<m;P+=12+o*6)g.beginPath(),g.moveTo(0,P),g.lineTo(_,P),g.stroke()}this.leftWallTex&&(this.leftWallTex.needsUpdate=!0),this.rightWallTex&&(this.rightWallTex.needsUpdate=!0)}}class Kp{constructor(t){this.scene=t,this.group=new yt,this.speakers=[],this.subCones=[],this.tweeters=[],this.eqLedBars=[],this.hornMaterials=[],this.init(),this.scene.add(this.group)}init(){this.createSpeakerTower(-3.4,0,-2.6,Math.PI/8),this.createSpeakerTower(3.4,0,-2.6,-Math.PI/8),this.createSubBassBin(-4.8,0,.2,Math.PI/6),this.createSubBassBin(4.8,0,.2,-Math.PI/6)}createSpeakerTower(t,e,n,s){const o=new yt;o.position.set(t,e,n),o.rotation.y=s;const r=new at({color:789780,roughness:.35,metalness:.5}),a=new A(new V(1.3,3.6,1.1),r);a.position.y=1.8,a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=new at({color:1447972,roughness:.2,metalness:.7}),l=new A(new V(1.16,3.48,.08),c);l.position.set(0,1.8,.55),o.add(l);const h=this.createWooferCone(0,.95,.59,.44);o.add(h.group),this.subCones.push(h);const d=this.createWooferCone(0,2.05,.59,.38);o.add(d.group),this.subCones.push(d);const f=new at({color:10309341,emissive:10309341,emissiveIntensity:.4,roughness:.15,metalness:.85});this.hornMaterials.push(f);const p=new Es(.34,.45,16,1,!0),g=new A(p,f);g.rotation.x=-Math.PI/2,g.position.set(0,3,.62),o.add(g);const _=new Rt(.12,.08,.2,16),m=new at({color:61695,emissive:61695,emissiveIntensity:.8,roughness:.1,metalness:.9}),u=new A(_,m);u.rotation.x=Math.PI/2,u.position.set(0,3,.68),o.add(u),this.tweeters.push(u);const w=new Nt({color:61695});for(let P=0;P<12;P++){const T=new A(new V(.04,.08,.02),w.clone());T.position.set(.61,.8+P*.18,.52),o.add(T),this.eqLedBars.push(T)}const S=new Nt({color:61695}),M=new A(new V(.02,.35,.7),S);M.position.set(.66,3.2,0),o.add(M),this.group.add(o),this.speakers.push(o)}createSubBassBin(t,e,n,s){const o=new yt;o.position.set(t,e,n),o.rotation.y=s;const r=new at({color:658192,roughness:.4,metalness:.4}),a=new A(new V(1.6,.9,1.2),r);a.position.y=.45,a.castShadow=!0,a.receiveShadow=!0,o.add(a);const c=this.createWooferCone(-.42,.45,.61,.34),l=this.createWooferCone(.42,.45,.61,.34);o.add(c.group,l.group),this.subCones.push(c,l);const h=new Rt(.12,.12,.15,16),d=new at({color:61695,emissive:61695,emissiveIntensity:.3}),f=new A(h,d);f.rotation.x=Math.PI/2,f.position.set(0,.45,.6),o.add(f),this.group.add(o)}createWooferCone(t,e,n,s){const o=new yt;o.position.set(t,e,n);const r=new ye(s,.035,16,32),a=new at({color:1118485,roughness:.9}),c=new A(r,a);o.add(c);const l=new Es(s,.14,32,1,!0),h=new at({color:2237488,roughness:.3,metalness:.4}),d=new A(l,h);d.rotation.x=-Math.PI/2,o.add(d);const f=new fe(s*.38,16,16),p=new at({color:658192,roughness:.2,metalness:.8}),g=new A(f,p);return g.scale.z=.5,o.add(g),{group:o,coneMesh:d,cap:g,baseRadius:s}}update(t,e){const n=t?t.bass:0,s=t?t.beat:0,o=t?t.treble:0,r=t&&t.rawArray?t.rawArray:[],a=1+n*.45+s*.6,c=n*.09+s*.14;for(let h of this.subCones)h.group.scale.set(a,a,1+n*.9),h.cap.position.z=c;const l=.4+o*3;for(let h of this.tweeters)h.material.emissiveIntensity=Math.min(3.5,l),e&&e.primary&&h.material.emissive.setHex(e.primary);for(let h of this.hornMaterials)h.emissiveIntensity=.3+n*.8+s*.5,e&&e.accent&&h.emissive.setHex(e.accent);for(let h=0;h<this.eqLedBars.length;h++){const d=this.eqLedBars[h],f=h%12,p=r[f*2]||0;f/12<=p*1.3?f>9?d.material.color.setHex(16711748):f>6?d.material.color.setHex(16755200):d.material.color.setHex(e?e.primary:61695):d.material.color.setHex(1381920)}}}class Zp{constructor(t){this.scene=t,this.group=new yt,this.turntables=[],this.mixerKnobs=[],this.vuLeds=[],this.djMesh=null,this.djHead=null,this.djLeftArm=null,this.djRightArm=null,this.djTorso=null,this.laptopCanvas=null,this.laptopTexture=null,this.laptopCtx=null,this.haloRings=[],this.haloRays=[],this.synthVUs=[],this.stageBlinders=[],this.hologramRing=null,this.init(),this.scene.add(this.group)}init(){this.createDJBooth(),this.createTurntablesAndMixer(),this.createLaptop(),this.createDJAvatar(),this.createStageBackdropBehindDJ()}createDJBooth(){const t=new at({color:1316127,roughness:.3,metalness:.7}),e=new V(3.6,.12,1.4),n=new A(e,t);n.position.set(0,1.05,0),n.receiveShadow=!0,n.castShadow=!0,this.group.add(n);const s=new Nt({color:61695}),o=new A(new V(3.62,.04,.04),s);o.position.set(0,1.05,.7),this.group.add(o);const r=new at({color:657935,metalness:.9,roughness:.2}),c=[[-1.6,-.5],[-1.6,.5],[1.6,-.5],[1.6,.5]].map(([f,p])=>{const g=new Rt(.05,.05,1.05,12);return g.applyMatrix4(new Zt().makeTranslation(f,.525,p)),g}),l=Tn(c);c.forEach(f=>f.dispose());const h=new A(l,r);h.castShadow=!0,this.group.add(h);const d=new A(new V(3.4,.9,.04),new at({color:855574,roughness:.5}));d.position.set(0,.525,.65),this.group.add(d)}createTurntablesAndMixer(){const t=new at({color:1842473,roughness:.3,metalness:.6}),e=_=>{const m=new yt;m.position.set(_,1.12,0);const u=new A(new V(.9,.06,.9),t);m.add(u);const w=new yt;w.position.set(0,.04,0);const S=new Rt(.36,.36,.02,32),M=new at({color:526348,roughness:.2,metalness:.8}),P=new A(S,M);w.add(P);const T=new Rt(.12,.12,.025,32),C=new at({color:_<0?61695:16711807,emissive:_<0?61695:16711807,emissiveIntensity:.4}),R=new A(T,C);w.add(R),m.add(w);const E=new at({color:13421772,metalness:.9,roughness:.1}),y=new A(new Rt(.04,.04,.04,16),E);y.position.set(.34,.06,-.32),m.add(y);const L=new A(new Rt(.012,.012,.42,8),E);L.rotation.z=Math.PI/2,L.rotation.y=-Math.PI/4,L.position.set(.2,.08,-.18),m.add(L);const O=new A(new Rt(.03,.03,.02,16),new Nt({color:65416}));O.position.set(-.32,.04,.32),m.add(O),this.group.add(m),this.turntables.push({group:m,vinyl:w})};e(-1),e(1);const n=new yt;n.position.set(0,1.12,0);const s=new A(new V(.8,.06,.9),new at({color:1381920,roughness:.4,metalness:.5}));n.add(s),this.xFader=new A(new V(.06,.03,.04),new at({color:16777215,roughness:.2})),this.xFader.position.set(0,.04,.28),n.add(this.xFader);const o=new Rt(.02,.022,.03,12),r=new at({color:3355978,roughness:.3,metalness:.6}),a=[];for(let _ of[-.18,.18])for(let m=0;m<4;m++){const u=o.clone();u.applyMatrix4(new Zt().makeTranslation(_,.045,-.28+m*.12)),a.push(u)}const c=Tn(a);a.forEach(_=>_.dispose()),o.dispose();const l=new A(c,r);n.add(l),this.mixerKnobsMesh=l;const h=new V(.03,.015,.015),d=new Nt({color:1122833}),f=[];for(let _ of[-.05,.05])for(let m=0;m<8;m++){const u=h.clone();u.applyMatrix4(new Zt().makeTranslation(_,.035,-.25+m*.05)),f.push(u)}const p=Tn(f);f.forEach(_=>_.dispose()),h.dispose();const g=new A(p,d);n.add(g),this.vuLedsMesh=g,this.group.add(n)}createLaptop(){const t=new yt;t.position.set(1.45,1.25,-.3),t.rotation.y=-Math.PI/6;const e=new at({color:2236979,metalness:.8}),n=new A(new Rt(.02,.02,.3,16),e);n.position.y=-.1,t.add(n);const s=new at({color:3355972,metalness:.7,roughness:.3}),o=new A(new V(.55,.02,.38),s);t.add(o),this.laptopCanvas=document.createElement("canvas"),this.laptopCanvas.width=512,this.laptopCanvas.height=256,this.laptopCtx=this.laptopCanvas.getContext("2d"),this.laptopTexture=new Ne(this.laptopCanvas);const r=new Nt({map:this.laptopTexture}),a=new A(new V(.55,.35,.02),s);a.position.set(0,.17,-.18),a.rotation.x=-Math.PI/10,t.add(a);const c=new A(new ue(.52,.32),r);c.position.set(0,.17,-.168),c.rotation.x=-Math.PI/10,t.add(c),this.group.add(t)}createDJAvatar(){const t=new yt;t.position.set(0,0,-.4);const e=new at({color:1579304,roughness:.65,metalness:.2}),n=new at({color:789782,roughness:.75,metalness:.2}),s=new at({color:14659984,roughness:.5}),o=new at({color:61695,emissive:61695,emissiveIntensity:.7,metalness:.8}),r=new at({color:1316128,roughness:.4,metalness:.6}),a=new Nt({color:61695}),c=new yt;c.position.set(0,.9,0);const l=new A(new V(.5,.22,.32),n);l.position.y=-.06,c.add(l);const h=new A(new V(.52,.05,.34),a);h.position.y=.02,c.add(h);const d=te=>{const D=te?-1:1,x=new yt;x.position.set(D*.16,-.12,0);const v=new A(new Rt(.09,.08,.38,14),n);v.position.y=-.18,x.add(v);const F=new A(new V(.04,.12,.1),n);F.position.set(D*.09,-.18,0),x.add(F);const K=new yt;K.position.set(0,-.38,0);const nt=new A(new fe(.075,12,12),n);K.add(nt);const Z=new A(new Rt(.075,.065,.34,14),n);Z.position.y=-.16,K.add(Z);const xt=new yt;xt.position.set(0,-.34,0);const lt=new A(new V(.14,.12,.25),r);lt.position.set(0,.06,.04);const pt=new A(new V(.15,.035,.27),a);return pt.position.set(0,.018,.04),xt.add(lt,pt),K.add(xt),x.add(K),c.add(x),{hip:x,knee:K}};this.djLegL=d(!0),this.djLegR=d(!1),t.add(c),this.djTorso=new yt,this.djTorso.position.set(0,.9,0);const f=new A(new V(.68,.78,.44),e);f.position.y=.4,f.castShadow=!0,this.djTorso.add(f);const p=new A(new V(.48,.22,.06),e);p.position.set(0,.26,.23),this.djTorso.add(p);const g=new A(new ye(.22,.06,12,24),e);g.position.set(0,.76,-.04),g.rotation.x=Math.PI/4,this.djTorso.add(g);const _=new A(new ue(.3,.2),new Nt({color:61695,transparent:!0,opacity:.9}));_.position.set(0,.52,.23),this.djTorso.add(_),this.djHead=new yt,this.djHead.position.set(0,.82,0);const m=new A(new Rt(.08,.09,.16,16),s);m.position.y=.06,this.djHead.add(m);const u=new A(new V(.34,.32,.32),s);u.position.y=.26;const w=new A(new V(.28,.16,.26),s);w.position.set(0,.14,.04);const S=new A(new V(.05,.07,.06),s);S.position.set(0,.24,.18),this.djHead.add(u,w,S);const M=new at({color:61695,roughness:.4}),P=new A(new fe(.21,16,16,0,Math.PI*2,0,Math.PI/2),M);P.position.y=.41;const T=new A(new V(.26,.03,.22),M);T.position.set(0,.41,-.23),T.rotation.x=-Math.PI/16,this.djHead.add(P,T);const C=new A(new ye(.25,.025,16,32,Math.PI),o);C.position.set(0,.4,0),C.rotation.z=Math.PI,this.djHead.add(C);const R=new A(new Rt(.085,.085,.05,16),o);R.rotation.z=Math.PI/2,R.position.set(-.21,.26,0);const E=new A(new Rt(.085,.085,.05,16),o);E.rotation.z=Math.PI/2,E.position.set(.21,.26,0),this.djHead.add(R,E);const y=new yt;y.position.set(0,.27,.19);const L=new at({color:61695,emissive:61695,emissiveIntensity:.9,roughness:.1,metalness:.9,transparent:!0,opacity:.92}),O=new A(new V(.34,.09,.03),L);y.add(O);const z=new at({color:526608,roughness:.2,metalness:.95}),H=new A(new V(.36,.025,.04),z);H.position.set(0,.05,0);const $=new A(new V(.02,.02,.2),z);$.position.set(-.18,.02,-.09);const q=new A(new V(.02,.02,.2),z);q.position.set(.18,.02,-.09),y.add(H,$,q),this.djHead.add(y),this.djTorso.add(this.djHead);const Q=new at({color:1118744,roughness:.3,metalness:.8});this.djLeftArm=new yt,this.djLeftArm.position.set(-.34,.65,0);const G=new A(new fe(.085,14,14),e);this.djLeftArm.add(G);const et=new Rt(.075,.065,.32,14);et.translate(0,-.16,0);const st=new A(et,e);st.rotation.set(.65,0,.45),this.djLeftArm.add(st),this.djLeftElbow=new yt,this.djLeftElbow.position.set(-.14,-.25,.18);const dt=new A(new fe(.06,12,12),s);this.djLeftElbow.add(dt);const Lt=new Rt(.06,.05,.32,14);Lt.translate(0,-.16,0);const zt=new A(Lt,s);zt.rotation.set(.75,0,.2),this.djLeftElbow.add(zt);const Y=new A(new ye(.055,.015,8,16),new Nt({color:61695}));Y.position.set(-.06,-.27,.23),Y.rotation.x=Math.PI/3,this.djLeftElbow.add(Y);const j=new yt;j.position.set(-.08,-.29,.26);const ot=new A(new V(.11,.035,.12),Q);ot.rotation.set(.1,.3,0);const tt=new A(new V(.03,.025,.05),Q);tt.position.set(.055,-.01,.02);const ut=new A(new V(.09,.025,.05),Q);ut.position.set(0,-.005,.07),j.add(ot,tt,ut),this.djLeftElbow.add(j),this.djLeftArm.add(this.djLeftElbow),this.djTorso.add(this.djLeftArm),this.djRightArm=new yt,this.djRightArm.position.set(.34,.65,0);const St=new A(new fe(.085,14,14),e);this.djRightArm.add(St);const Bt=new Rt(.075,.065,.32,14);Bt.translate(0,-.16,0);const Dt=new A(Bt,e);Dt.rotation.set(.65,0,-.4),this.djRightArm.add(Dt),this.djRightElbow=new yt,this.djRightElbow.position.set(.12,-.25,.18);const Pt=new A(new fe(.06,12,12),s);this.djRightElbow.add(Pt);const jt=new Rt(.06,.05,.32,14);jt.translate(0,-.16,0);const B=new A(jt,s);B.rotation.set(.75,0,-.25),this.djRightElbow.add(B);const Qt=new A(new ye(.055,.015,8,16),new Nt({color:16711807}));Qt.position.set(.06,-.27,.23),Qt.rotation.x=Math.PI/3,this.djRightElbow.add(Qt);const wt=new yt;wt.position.set(.07,-.29,.26);const Ut=new A(new V(.1,.04,.1),Q);Ut.rotation.set(.1,-.2,0);const Et=new A(new V(.08,.03,.06),Q);Et.position.set(0,-.015,.06),wt.add(Ut,Et),this.djRightElbow.add(wt),this.djRightArm.add(this.djRightElbow),this.djTorso.add(this.djRightArm),t.add(this.djTorso),this.djMesh=t,this.group.add(t)}update(t,e,n){const s=performance.now()*.001,o=t&&t.bass||0,r=t&&t.beat||0;t&&t.mids;const a=t&&t.treble||0,c=t&&t.rawArray?t.rawArray:[];if(e&&this.turntables.length>0&&this.turntables.forEach(l=>{l.mesh?l.mesh.rotation.y+=.04:l.vinyl&&(l.vinyl.rotation.y+=.04)}),this.xFader&&t&&t.crossfadeProgress!==void 0){const l=(t.crossfadeProgress-.5)*.3;this.xFader.position.x=Wa.lerp(this.xFader.position.x,l,.1)}if(this.djHead){const l=e?5:1.5,h=e?.08+o*.12+r*.15:.02;this.djHead.position.y=.82-Math.abs(Math.sin(s*l))*h,this.djHead.rotation.x=Math.sin(s*l)*(.08+o*.15),this.djHead.rotation.y=Math.sin(s*1.5)*.1}if(this.djTorso){const l=e?2.5:.8;this.djTorso.rotation.z=Math.sin(s*l)*(.03+o*.06),this.djTorso.position.y=.9+Math.cos(s*l*2)*(.01+o*.03)}if(this.djLeftArm&&e){const l=Math.sin(s*7.5);this.djLeftArm.rotation.z=Math.sin(s*2.5)*.06,this.djLeftArm.rotation.x=Math.sin(s*3.5)*.05,this.djLeftElbow&&(this.djLeftElbow.rotation.z=l*.12,this.djLeftElbow.position.z=.18+l*.04)}if(this.djRightArm&&e)if(t&&t.isCrossfading){const l=(t.crossfadeProgress||.5)-.5;this.djRightArm.rotation.y=-.15+l*.3,this.djRightArm.rotation.x=Math.sin(s*6)*.08}else this.djRightArm.rotation.x=Math.sin(s*3)*(.08+o*.1),this.djRightArm.rotation.y=Math.cos(s*2.2)*.1,this.djRightElbow&&(this.djRightElbow.rotation.x=Math.sin(s*4)*.1);for(let l=0;l<this.vuLeds.length;l++){const h=this.vuLeds[l],d=l%8/8,f=c[l*2]||0;e&&d<=f*1.4?d>.7?h.material.color.setHex(16711748):d>.5?h.material.color.setHex(16763904):h.material.color.setHex(65416):h.material.color.setHex(660490)}if(this.laptopCtx&&this.drawLaptopScreen(t,e),e){if(this.haloRings.length>0){const l=1+o*.12+r*.08;this.haloRings[0].scale.set(l,l,1),this.haloRings[1]&&(this.haloRings[1].rotation.z=s*.6,this.haloRings[1].scale.set(1+r*.15,1+r*.15,1))}for(let l=0;l<this.haloRays.length;l++){const h=this.haloRays[l],d=.3+Math.sin(s*3+l)*.3+(l%2===0?o*.6:a*.6);h.material.opacity=Math.min(1,d)}for(let l of this.stageBlinders)r>.78&&o>.55?l.material.emissiveIntensity=4:l.material.emissiveIntensity*=.82;for(let l=0;l<this.synthVUs.length;l++){const h=this.synthVUs[l],d=c[l*3%c.length]||0;h.scale.y=Math.max(.1,d/255*1.6*(1+o*.5))}this.hologramRing&&(this.hologramRing.rotation.z=-s*.8)}}createStageBackdropBehindDJ(){const t=new yt;t.position.set(0,0,-1.6);const e=new at({color:1316128,roughness:.3,metalness:.9}),n=new Nt({color:61695}),s=new Nt({color:16711807}),o=new yt;o.position.set(0,2.3,0);const r=new A(new ye(1.9,.04,12,48),e);o.add(r);const a=new A(new ye(1.8,.025,8,48),n);o.add(a),this.haloRings.push(a);const c=new A(new ye(1.5,.02,8,48),s);o.add(c),this.haloRings.push(c);const l=new Nt({color:61695,transparent:!0,opacity:.6,blending:ki});for(let p=0;p<8;p++){const g=p/8*Math.PI*2,_=new A(new Rt(.015,.04,.9,8),l.clone());_.position.set(Math.cos(g)*2.3,Math.sin(g)*2.3,0),_.rotation.z=g+Math.PI/2,o.add(_),this.haloRays.push(_)}t.add(o);const h=(p,g)=>{const _=new yt;_.position.set(p,0,.4),_.rotation.y=g;const m=new at({color:658194,roughness:.4,metalness:.6}),u=new A(new V(.85,1.6,.75),m);u.position.y=.8,u.castShadow=!0,_.add(u);const w=new at({color:4474970,metalness:.95,roughness:.2}),S=new A(new V(.88,.04,.78),w);S.position.y=1.6,_.add(S);for(let R=0;R<3;R++){const E=.35+R*.45,y=new A(new V(.78,.38,.04),new at({color:1579558,metalness:.7,roughness:.3}));y.position.set(0,E,.38),_.add(y);for(let L=0;L<6;L++){const O=new A(new V(.03,.22,.02),new Nt({color:L<4?65416:L===4?16755200:16711748}));O.position.set(-.28+L*.06,E,.41),_.add(O),this.synthVUs.push(O)}for(let L=0;L<4;L++){const O=new A(new Rt(.025,.025,.03,12),new at({color:61695,emissive:61695,emissiveIntensity:.4}));O.rotation.x=Math.PI/2,O.position.set(.12+L%2*.1,E-.06+Math.floor(L/2)*.12,.41),_.add(O)}}const M=document.createElement("canvas");M.width=256,M.height=128;const P=M.getContext("2d");P.fillStyle="#050c08",P.fillRect(0,0,256,128),P.strokeStyle="#00ff88",P.lineWidth=2,P.beginPath();for(let R=0;R<256;R+=8){const E=64+Math.sin(R*.08)*35;R===0?P.moveTo(R,E):P.lineTo(R,E)}P.stroke();const T=new Ne(M),C=new A(new ue(.32,.16),new Nt({map:T}));C.position.set(0,1.35,.41),_.add(C),t.add(_)};h(-2.1,Math.PI/6),h(2.1,-Math.PI/6);const d=new at({color:16769126,emissive:16769126,emissiveIntensity:.3,roughness:.1,metalness:.9});for(let p=0;p<2;p++)for(let g=0;g<3;g++){const _=new yt;_.position.set((g-1)*.65,1.8+p*.65,-.3);const m=new A(new Rt(.18,.22,.15,6),e);m.rotation.x=Math.PI/2,_.add(m);const u=new A(new Cs(.16,16),d.clone());u.position.z=.08,_.add(u),this.stageBlinders.push(u),t.add(_)}const f=p=>{const g=new yt;g.position.set(p,0,.8);const _=new A(new Rt(.08,.1,.45,16),new at({color:2237490,metalness:.9,roughness:.2}));_.position.y=.225,g.add(_);const m=new A(new ye(.075,.015,8,16),new Nt({color:61695}));m.position.y=.44,m.rotation.x=Math.PI/2,g.add(m),t.add(g)};f(-1.6),f(1.6),this.group.add(t)}drawLaptopScreen(t,e){const n=this.laptopCtx,s=this.laptopCanvas.width,o=this.laptopCanvas.height;n.fillStyle="#0e101a",n.fillRect(0,0,s,o),n.strokeStyle="rgba(255, 255, 255, 0.06)",n.lineWidth=1;for(let l=0;l<o;l+=32)n.beginPath(),n.moveTo(0,l),n.lineTo(s,l),n.stroke();const r=t.rawArray||[],a=s/32;for(let l=0;l<32;l++){const d=(e?r[l]||0:.05+.05*Math.sin(l*.5+performance.now()*.003))*(o*.7),f=n.createLinearGradient(0,o-d,0,o);f.addColorStop(0,"#00f0ff"),f.addColorStop(.6,"#9d4edd"),f.addColorStop(1,"#ff007f"),n.fillStyle=f,n.fillRect(l*a+2,o-d-20,a-4,d)}n.font="bold 18px sans-serif",n.fillStyle=t.isCrossfading?"#ff007f":"#00f0ff";const c=t.isCrossfading?`MIXING: DECK ${t.activeDeck} ➔ DECK ${t.activeDeck==="A"?"B":"A"} (${Math.round(t.crossfadeProgress*100)}%)`:`DECK ${t.activeDeck||"A"} ACTIVE // ON AIR`;n.fillText(c,16,30),n.font="14px monospace",n.fillStyle="#8a8d9b",n.fillText(`BPM: 128.0   VOL: ${Math.round(t.volume*100)}%   EQ: BASS SWAP ON`,16,52),this.laptopTexture.needsUpdate=!0}}const co={cyber:{name:"Cyberpunk Neon",primary:61695,secondary:16711807,accent:10309341,ambient:2238026,sky:54015,ground:7940298,spotlight:61695},sunset:{name:"Sunset Lo-Fi",primary:16739125,secondary:16237983,accent:15672124,ambient:3678760,sky:16752128,ground:8072383,spotlight:16753920},matrix:{name:"Emerald Matrix",primary:65416,secondary:47957,accent:8978176,ambient:1324066,sky:65416,ground:543784,spotlight:65416},acid:{name:"Electric Blue",primary:3835647,secondary:8599788,accent:16711790,ambient:2239061,sky:3835647,ground:8599788,spotlight:3835647}};class Qp{constructor(t){this.scene=t,this.group=new yt,this.currentTheme=co.cyber,this.ambientLight=null,this.hemiLight=null,this.djSpotlight=null,this.danceFloorSpot=null,this.barLight=null,this.vipLight=null,this.leftFillPoint=null,this.rightFillPoint=null,this.strobeLight=null,this.particles=null,this.intensityMultiplier=1,this.strobeEnabled=!0,this.lasersEnabled=!0,this.fogEnabled=!0,this.laserSpeed=1,this.init(),this.scene.add(this.group)}init(){this.hemiLight=new Pp(this.currentTheme.sky||54015,this.currentTheme.ground||7940298,2.4),this.group.add(this.hemiLight),this.ambientLight=new Bp(this.currentTheme.ambient,2.6),this.group.add(this.ambientLight),this.djSpotlight=new Ma(this.currentTheme.spotlight,7,18,Math.PI/3.5,.4,1.4),this.djSpotlight.position.set(0,8.5,1.2),this.djSpotlight.target.position.set(0,1,0),this.djSpotlight.castShadow=!0,this.djSpotlight.shadow.mapSize.width=1024,this.djSpotlight.shadow.mapSize.height=1024,this.djSpotlight.shadow.camera.near=1,this.djSpotlight.shadow.camera.far=18,this.group.add(this.djSpotlight),this.group.add(this.djSpotlight.target),this.danceFloorSpot=new Ma(this.currentTheme.secondary,6,18,Math.PI/3,.5,1.2),this.danceFloorSpot.position.set(0,8.5,4.5),this.danceFloorSpot.target.position.set(0,0,4.5),this.group.add(this.danceFloorSpot),this.group.add(this.danceFloorSpot.target),this.barLight=new Sn(this.currentTheme.secondary,4.5,12,2),this.barLight.position.set(6.8,4.2,3.5),this.group.add(this.barLight),this.vipLight=new Sn(this.currentTheme.accent,4,12,2),this.vipLight.position.set(-7.5,4,3.5),this.group.add(this.vipLight),this.leftFillPoint=new Sn(this.currentTheme.primary,4.5,14,2),this.leftFillPoint.position.set(-4.5,4,-1.5),this.group.add(this.leftFillPoint),this.rightFillPoint=new Sn(this.currentTheme.secondary,4.5,14,2),this.rightFillPoint.position.set(4.5,4,-1.5),this.group.add(this.rightFillPoint),this.wallWashLeft=new Sn(this.currentTheme.primary,5.5,18,2),this.wallWashLeft.position.set(-11,5.2,2),this.group.add(this.wallWashLeft),this.wallWashRight=new Sn(this.currentTheme.secondary,5.5,18,2),this.wallWashRight.position.set(11,5.2,2),this.group.add(this.wallWashRight),this.wallWashBack=new Sn(this.currentTheme.accent,6,16,2),this.wallWashBack.position.set(0,6.8,-8.5),this.group.add(this.wallWashBack),this.strobeLight=new Sn(16777215,0,20,2),this.strobeLight.position.set(0,7.5,4),this.group.add(this.strobeLight),this.laserBeams=[],this.createLaserBeams(),this.createAtmosphereParticles()}createLaserBeams(){this.laserGroup=new yt,this.laserGroup.position.set(0,7.5,-2);const t=[61695,16711807,65416,10309341,16711765,61695],e=new Nt({color:61695,transparent:!0,opacity:.65,blending:ki}),n=new Rt(.015,.06,18,8);n.translate(0,9,0),n.rotateX(Math.PI/2);for(let s=0;s<6;s++){const o=e.clone();o.color.setHex(t[s%t.length]);const r=new A(n,o);r.position.set((s-2.5)*1.4,0,0),this.laserBeams.push(r),this.laserGroup.add(r)}this.group.add(this.laserGroup)}setIntensityMultiplier(t){this.intensityMultiplier=Math.max(.1,Math.min(3,t))}setLaserSpeed(t){this.laserSpeed=Math.max(.2,Math.min(4,t))}setStrobeEnabled(t){this.strobeEnabled=t}setLasersEnabled(t){this.lasersEnabled=t,this.laserGroup&&(this.laserGroup.visible=t)}setFogEnabled(t){this.fogEnabled=t,this.particles&&(this.particles.visible=t)}createAtmosphereParticles(){const e=new Le,n=new Float32Array(450*3);for(let o=0;o<450;o++)n[o*3]=(Math.random()-.5)*20,n[o*3+1]=Math.random()*8,n[o*3+2]=(Math.random()-.5)*20;e.setAttribute("position",new He(n,3));const s=new ac({color:61695,size:.05,transparent:!0,opacity:.5,blending:ki});this.particles=new Lp(e,s),this.group.add(this.particles)}setTheme(t){co[t]&&(this.currentTheme=co[t],this.ambientLight&&this.ambientLight.color.setHex(this.currentTheme.ambient),this.hemiLight&&(this.currentTheme.sky&&this.hemiLight.color.setHex(this.currentTheme.sky),this.currentTheme.ground&&this.hemiLight.groundColor.setHex(this.currentTheme.ground)),this.djSpotlight&&this.djSpotlight.color.setHex(this.currentTheme.spotlight),this.danceFloorSpot&&this.danceFloorSpot.color.setHex(this.currentTheme.secondary),this.barLight&&this.barLight.color.setHex(this.currentTheme.secondary),this.vipLight&&this.vipLight.color.setHex(this.currentTheme.accent),this.leftFillPoint&&this.leftFillPoint.color.setHex(this.currentTheme.primary),this.rightFillPoint&&this.rightFillPoint.color.setHex(this.currentTheme.secondary),this.wallWashLeft&&this.wallWashLeft.color.setHex(this.currentTheme.primary),this.wallWashRight&&this.wallWashRight.color.setHex(this.currentTheme.secondary),this.wallWashBack&&this.wallWashBack.color.setHex(this.currentTheme.accent),this.particles&&this.particles.material.color.setHex(this.currentTheme.primary))}update(t){const e=t.bass,n=t.beat,s=t.treble,o=performance.now()*.001*this.laserSpeed,r=this.intensityMultiplier;if(this.djSpotlight&&(this.djSpotlight.intensity=(4+e*6+n*4)*r),this.danceFloorSpot&&this.lasersEnabled&&(this.danceFloorSpot.intensity=(3+e*5+n*5)*r,this.danceFloorSpot.position.x=Math.sin(o*1.5)*2.5),this.laserBeams&&this.lasersEnabled){const a=.35+e*.25;for(let c=0;c<this.laserBeams.length;c++){const l=this.laserBeams[c],h=(c-2.5)*a,d=Math.sin(o*2.2+c*.6)*.28;l.rotation.x=Math.PI/4+Math.sin(o*1.8)*.22+d,l.rotation.y=h+Math.cos(o*1.2+c*.4)*.15,l.material.opacity=(.35+e*.45+n*.3)*r}}if(this.leftFillPoint&&(this.leftFillPoint.intensity=(2+e*4)*r),this.rightFillPoint&&(this.rightFillPoint.intensity=(2+s*4)*r),this.wallWashLeft&&(this.wallWashLeft.intensity=(3+e*3.5)*r),this.wallWashRight&&(this.wallWashRight.intensity=(3+s*3.5)*r),this.wallWashBack&&(this.wallWashBack.intensity=(3.5+n*4)*r),this.barLight&&(this.barLight.intensity=(2.5+e*2)*r),this.vipLight&&(this.vipLight.intensity=(2+n*2)*r),this.strobeLight&&(this.strobeEnabled&&n>.8&&e>.55?this.strobeLight.intensity=9*r:this.strobeLight.intensity*=.7),this.particles&&this.fogEnabled){const a=this.particles.geometry.attributes.position.array;for(let c=0;c<a.length;c+=3)a[c+1]+=.003+e*.008,a[c+1]>8&&(a[c+1]=.2);this.particles.geometry.attributes.position.needsUpdate=!0}}}class tm{constructor(t){this.scene=t,this.group=new yt,this.tiles=[],this.dancers=[],this.init(),this.scene.add(this.group)}init(){this.createLEDFloor(),this.createDancers()}createLEDFloor(){const r=new V(.95,.04,.95);for(let _=0;_<6;_++)for(let m=0;m<6;m++){const u=new at({color:1118490,emissive:61695,emissiveIntensity:.2,roughness:.2,metalness:.8}),w=new A(r,u);w.position.set(-2.525+m*(.95+.05),.02,2.4+_*(.95+.05)),w.receiveShadow=!0,this.group.add(w),this.tiles.push({mesh:w,row:_,col:m})}const a=new Nt({color:16711807}),c=.06,l=6*(.95+.05)+.1,h=6*(.95+.05)+.1,d=new A(new V(l,.06,c),a);d.position.set(0,.03,2.4-.95/2-.05);const f=new A(new V(l,.06,c),a);f.position.set(0,.03,2.4+h-.95/2-.05);const p=new A(new V(c,.06,h),a);p.position.set(-2.525-.95/2,.03,2.4+h/2-.95/2);const g=new A(new V(c,.06,h),a);g.position.set(2.525+.95/2,.03,2.4+h/2-.95/2),this.group.add(d,f,p,g)}createDancers(){const t=[{x:-1.8,z:3.2,style:0,speed:1},{x:-.6,z:3,style:1,speed:1.2},{x:.7,z:3.1,style:2,speed:.9},{x:1.9,z:3.3,style:3,speed:1.1},{x:-2.2,z:4.5,style:1,speed:1.15},{x:-1,z:4.4,style:3,speed:.95},{x:.2,z:4.6,style:0,speed:1.05},{x:1.4,z:4.3,style:2,speed:1.25},{x:2.3,z:4.7,style:1,speed:1},{x:-1.5,z:5.8,style:2,speed:1.1},{x:0,z:6,style:0,speed:.9},{x:1.6,z:5.9,style:3,speed:1.15}],e=[16711765,61695,16766720,10309341,65416,16737792,16711850,3835647],n=[14659984,9262372,13010498,14724201,15843965];t.forEach((s,o)=>{const r=e[o%e.length],a=n[o%n.length],c=this.buildFullDancer(s.x,s.z,r,a,s.style,s.speed,o);this.dancers.push(c),this.group.add(c.group)})}buildFullDancer(t,e,n,s,o,r,a){const c=new yt;c.position.set(t,0,e),c.rotation.y=Math.PI+(Math.random()-.5)*1.1;const l=new at({color:n,roughness:.45,metalness:.3}),h=new at({color:789782,roughness:.7,metalness:.2}),d=new at({color:s,roughness:.5}),f=new Nt({color:n}),p=new at({color:1579300,roughness:.4,metalness:.6}),g=new at({color:329226,roughness:.15,metalness:.95,emissive:1049880,emissiveIntensity:.3}),_=new at({color:1118746,roughness:.3,metalness:.9}),m=new yt;m.position.set(0,.88,0);const u=new A(new V(.44,.2,.26),h);u.position.y=-.05,m.add(u);const w=new A(new V(.46,.05,.28),f);w.position.y=.02,m.add(w);const S=j=>{const ot=j?-1:1,tt=new yt;tt.position.set(ot*.14,-.1,0);const ut=new A(new fe(.08,12,12),h);tt.add(ut);const St=new Rt(.08,.065,.36,14);St.translate(0,-.18,0);const Bt=new A(St,h);Bt.castShadow=!0,tt.add(Bt);const Dt=new yt;Dt.position.set(0,-.36,0);const Pt=new A(new fe(.065,12,12),h);Dt.add(Pt);const jt=new Rt(.065,.055,.34,14);jt.translate(0,-.17,0);const B=new A(jt,h);B.castShadow=!0,Dt.add(B);const Qt=new yt;Qt.position.set(0,-.34,0);const wt=new A(new V(.12,.09,.22),p);wt.position.set(0,.045,.04),wt.castShadow=!0;const Ut=new A(new V(.13,.03,.24),f);Ut.position.set(0,.015,.04);const Et=new A(new fe(.06,12,8),p);return Et.scale.set(1,.7,1.2),Et.position.set(0,.04,.12),Qt.add(wt,Ut,Et),Dt.add(Qt),tt.add(Dt),m.add(tt),{hip:tt,knee:Dt,foot:Qt}},M=S(!0),P=S(!1);c.add(m);const T=new yt;T.position.set(0,.88,0);const C=new A(new V(.42,.25,.24),l);C.position.y=.12,T.add(C);const R=new A(new V(.52,.42,.3),l);R.position.y=.42,R.castShadow=!0,T.add(R);const E=new V(.54,.04,.32),y=new A(E,h);y.position.y=.42,y.rotation.z=Math.PI/6,T.add(y);const L=new A(new ye(.14,.018,8,16),f);L.position.set(0,.58,.08),L.rotation.x=Math.PI/3,T.add(L);const O=new yt;O.position.set(0,.7,0);const z=new A(new V(.28,.28,.26),d);z.position.y=.18;const H=new A(new V(.24,.14,.22),d);H.position.set(0,.07,.02);const $=new A(new V(.04,.06,.05),d);$.position.set(0,.16,.15);const q=new A(new V(.03,.07,.04),d);q.position.set(-.15,.18,0);const Q=new A(new V(.03,.07,.04),d);Q.position.set(.15,.18,0),O.add(z,H,$,q,Q);const G=new at({color:1118486,roughness:.85}),et=a%6;if(et===0){const j=new A(new fe(.16,12,12),G);j.position.set(0,.26,-.02),O.add(j);for(let ot=0;ot<6;ot++){const tt=new A(new Rt(.025,.02,.28,8),ot%2===0?f:G);tt.position.set((ot-2.5)*.05,.2-ot*.02,-.12),tt.rotation.x=-Math.PI/6,O.add(tt)}}else if(et===1){const j=new A(new V(.3,.12,.28),G);j.position.set(0,.34,0);const ot=new A(new V(.26,.04,.24),f);ot.position.set(0,.39,0),O.add(j,ot)}else if(et===2){const j=new A(new fe(.08,12,12),G);j.position.set(-.13,.38,-.04);const ot=new A(new ye(.07,.015,8,16),f);ot.position.set(-.13,.38,-.04);const tt=new A(new fe(.08,12,12),G);tt.position.set(.13,.38,-.04);const ut=new A(new ye(.07,.015,8,16),f);ut.position.set(.13,.38,-.04),O.add(j,ot,tt,ut)}else if(et===3){const j=new A(new V(.32,.22,.3),G);j.position.set(.04,.26,-.02),O.add(j)}else if(et===4){const j=new A(new V(.08,.18,.32),f);j.position.set(0,.36,0),O.add(j)}else{const j=new A(new Rt(.16,.17,.22,16),l);j.position.set(0,.32,-.02),j.rotation.x=-Math.PI/16,O.add(j)}const st=new yt;st.position.set(0,.18,.15);const dt=a%4;if(dt===0){const j=new A(new V(.09,.045,.02),g);j.position.x=-.055;const ot=new A(new V(.09,.045,.02),g);ot.position.x=.055;const tt=new A(new V(.24,.015,.03),_);tt.position.y=.025;const ut=new A(new V(.015,.015,.16),_);ut.position.set(-.13,.015,-.07);const St=new A(new V(.015,.015,.16),_);St.position.set(.13,.015,-.07),st.add(j,ot,tt,ut,St)}else if(dt===1){const j=new A(new V(.27,.075,.025),f),ot=new A(new V(.28,.018,.035),_);ot.position.y=.04;const tt=new A(new V(.015,.015,.16),_);tt.position.set(-.14,.02,-.07);const ut=new A(new V(.015,.015,.16),_);ut.position.set(.14,.02,-.07),st.add(j,ot,tt,ut)}else if(dt===2){const j=new A(new V(.085,.065,.02),g);j.position.x=-.055;const ot=new A(new V(.085,.065,.02),g);ot.position.x=.055;const tt=new A(new V(.23,.02,.03),_);tt.position.y=.035;const ut=new A(new V(.015,.015,.16),_);ut.position.set(-.125,.02,-.07);const St=new A(new V(.015,.015,.16),_);St.position.set(.125,.02,-.07),st.add(j,ot,tt,ut,St)}else{const j=new A(new Rt(.13,.13,.055,16,1,!0,0,Math.PI),f);j.rotation.x=Math.PI/2,j.rotation.z=Math.PI/2,j.scale.set(.9,1.1,.5);const ot=new A(new V(.26,.018,.03),_);ot.position.y=.03,st.add(j,ot)}O.add(st),T.add(O);const Lt=j=>{const ot=j?-1:1,tt=new yt;tt.position.set(ot*.29,.58,0);const ut=new A(new fe(.075,12,12),l);tt.add(ut);const St=new Rt(.065,.055,.28,12);St.translate(0,-.14,0);const Bt=new A(St,l);tt.add(Bt);const Dt=new yt;Dt.position.set(0,-.28,0);const Pt=new A(new fe(.055,12,12),d);Dt.add(Pt);const jt=new Rt(.052,.042,.26,12);jt.translate(0,-.13,0);const B=new A(jt,d);Dt.add(B);const Qt=new A(new ye(.05,.015,8,16),f);Qt.position.set(0,-.24,0),Qt.rotation.x=Math.PI/2,Dt.add(Qt);const wt=new yt;wt.position.set(0,-.27,0);const Ut=new A(new V(.08,.09,.035),d);Ut.position.set(0,-.04,0);const Et=new A(new V(.025,.04,.025),d);return Et.position.set(ot*-.045,-.02,.01),wt.add(Ut,Et),Dt.add(wt),tt.add(Dt),T.add(tt),{arm:tt,elbow:Dt}},zt=Lt(!0),Y=Lt(!1);return c.add(T),{group:c,pelvis:m,torso:T,head:O,legL:M,legR:P,armL:zt.arm,elbowL:zt.elbow,armR:Y.arm,elbowR:Y.elbow,style:o,speed:r,seed:a,baseY:0}}update(t,e,n){const s=performance.now()*.001,o=t?t.bass:0,r=t?t.beat:0,a=t&&t.rawArray?t.rawArray:[];for(let c=0;c<this.tiles.length;c++){const l=this.tiles[c],h=a[(l.row*5+l.col)%a.length]||0,d=Math.sin(s*3+l.row*.8+l.col*.8),f=e?Math.min(2.5,.2+o*1.8+h*1.5+d*.4):.15+.1*d;l.mesh.material.emissiveIntensity=f,n&&((l.row+l.col)%2===0?l.mesh.material.emissive.setHex(n.primary):l.mesh.material.emissive.setHex(n.secondary))}for(let c of this.dancers){const l=(e?4.5:1.2)*c.speed,h=s*l+c.seed,d=e?.08+o*.16+r*.2:.02,f=Math.abs(Math.sin(h))*d;c.group.position.y=f;const p=(1-Math.abs(Math.sin(h)))*(.2+o*.4);switch(c.legL.knee.rotation.x=Math.max(0,p+Math.sin(h)*.15),c.legR.knee.rotation.x=Math.max(0,p-Math.sin(h)*.15),c.legL.hip.rotation.x=Math.sin(h)*(.15+o*.2),c.legR.hip.rotation.x=-Math.sin(h)*(.15+o*.2),c.legL.hip.rotation.z=-.06,c.legR.hip.rotation.z=.06,c.head.rotation.x=Math.sin(h*2)*(.15+o*.2),c.head.rotation.y=Math.cos(h*.8)*.2,c.torso.rotation.z=Math.sin(h)*(.08+o*.12),c.torso.rotation.y=Math.cos(h*.5)*.15,c.pelvis.rotation.y=Math.sin(h*.5)*.12,c.style){case 0:c.armL.rotation.x=-Math.PI/1.35+Math.sin(h*2)*.35,c.armR.rotation.x=-Math.PI/1.35+Math.cos(h*2)*.35,c.armL.rotation.z=-.35+Math.sin(h)*.2,c.armR.rotation.z=.35-Math.sin(h)*.2,c.elbowL.rotation.x=.6+Math.sin(h*2)*.3,c.elbowR.rotation.x=.6+Math.cos(h*2)*.3;break;case 1:c.armL.rotation.x=.2+Math.sin(h)*.6,c.armR.rotation.x=.2-Math.sin(h)*.6,c.armL.rotation.y=.3+Math.cos(h*.2),c.armR.rotation.y=-.3-Math.cos(h*.2),c.elbowL.rotation.x=1.1+Math.cos(h*2)*.25,c.elbowR.rotation.x=1.1+Math.sin(h*2)*.25;break;case 2:c.armL.rotation.z=-.7+Math.sin(h)*.35,c.armR.rotation.x=-Math.PI/2.2+Math.sin(h*2)*.3,c.armR.rotation.y=-.3,c.elbowL.rotation.x=.4+Math.sin(h)*.3,c.elbowR.rotation.x=.5+Math.cos(h*2)*.2,c.group.rotation.y+=Math.sin(h*.5)*.004;break;case 3:c.armL.rotation.x=-.35+Math.cos(h*2)*.45,c.armR.rotation.x=-.35+Math.sin(h*2)*.45,c.armL.rotation.z=-.25,c.armR.rotation.z=.25,c.elbowL.rotation.x=.9+Math.sin(h*2)*.3,c.elbowR.rotation.x=.9+Math.cos(h*2)*.3,c.group.position.x+=Math.sin(h*.5)*.002;break}}}}class em{constructor(t){this.scene=t,this.group=new yt,this.bartender=null,this.bottles=[],this.barLights=[],this.shaker=null,this.init(),this.scene.add(this.group)}init(){this.group.position.set(6.8,0,3.5),this.group.rotation.y=-Math.PI/2,this.createBarCounter(),this.createBackShelvesAndBottles(),this.createBarStools(),this.createBartender()}createBarCounter(){const t=new at({color:1184542,roughness:.2,metalness:.8}),e=new V(5.2,.12,.8),n=new A(e,t);n.position.set(0,1.15,0),n.castShadow=!0,n.receiveShadow=!0,this.group.add(n);const s=new Nt({color:61695}),o=new A(new V(5.22,.04,.04),s);o.position.set(0,1.1,.4),this.group.add(o),this.barLights.push(s);const r=new at({color:723986,roughness:.8,metalness:.1}),a=new A(new V(5,1.05,.6),r);a.position.set(0,.55,0),a.castShadow=!0,this.group.add(a);const c=new at({color:14540253,metalness:.95,roughness:.1}),l=new A(new Rt(.025,.025,5,16),c);l.rotation.z=Math.PI/2,l.position.set(0,.2,.45),this.group.add(l);const h=new Ss({color:16777215,transparent:!0,opacity:.5,roughness:.1,metalness:.1,transmission:.8,ior:1.5});for(let d=0;d<4;d++){const f=new A(new Rt(.04,.03,.12,16),h);f.position.set(-1.8+d*1.2,1.25,.1),this.group.add(f)}}createBackShelvesAndBottles(){const t=new A(new V(5,3.2,.2),new at({color:526608,roughness:.9}));t.position.set(0,2,-1.2),this.group.add(t);const e=new Ss({color:61695,transparent:!0,opacity:.4,roughness:.1,metalness:.2,transmission:.6}),n=[16711765,61695,16766720,65416,10309341,16746496,3835647,16711850],s={};n.forEach(h=>{s[h]=[]});for(let h=0;h<3;h++){const d=1.2+h*.7,f=new A(new V(4.8,.04,.35),e);f.position.set(0,d,-1.05),this.group.add(f);const p=new A(new V(4.8,.02,.02),new Nt({color:h%2===0?61695:16711807}));p.position.set(0,d-.03,-1),this.group.add(p),this.barLights.push(p.material);for(let g=0;g<14;g++){const _=n[(h*5+g)%n.length],m=new Rt(.035,.035,.25,8);m.applyMatrix4(new Zt().makeTranslation(-2.1+g*.32,d+.14,-1.05)),s[_].push(m)}}n.forEach(h=>{const d=s[h];if(!d.length)return;const f=Tn(d);d.forEach(_=>_.dispose());const p=new at({color:h,emissive:h,emissiveIntensity:.4,roughness:.1,metalness:.6,transparent:!0,opacity:.85}),g=new A(f,p);this.group.add(g),this.bottles.push(g)});const o=document.createElement("canvas");o.width=512,o.height=128;const r=o.getContext("2d");r.fillStyle="#05060a",r.fillRect(0,0,512,128),r.font="900 48px Orbitron, sans-serif",r.fillStyle="#ff007f",r.shadowColor="#ff007f",r.shadowBlur=16,r.textAlign="center",r.textBaseline="middle",r.fillText("🍸 JMF BAR 🍸",256,64);const a=new Ne(o),c=new Nt({map:a}),l=new A(new ue(2.4,.6),c);l.position.set(0,3.4,-1.08),this.group.add(l)}createBarStools(){new at({color:1579304,roughness:.4,metalness:.5});const t=new at({color:15658734,metalness:.95,roughness:.1}),e=new at({color:16711765,roughness:.6});for(let n=0;n<4;n++){const s=new yt,o=-1.6+n*1.1;s.position.set(o,0,.85);const r=new A(new Rt(.2,.22,.03,24),t);r.position.y=.015,s.add(r);const a=new A(new Rt(.025,.025,.75,16),t);a.position.y=.4,s.add(a);const c=new A(new ye(.12,.015,8,24),t);c.rotation.x=Math.PI/2,c.position.y=.25,s.add(c);const l=new A(new Rt(.22,.22,.08,24),e);l.position.y=.78,l.castShadow=!0,s.add(l),this.group.add(s)}}createBartender(){const t=new yt;t.position.set(0,0,-.6);const e=new at({color:1118488,roughness:.6}),n=new at({color:15724527,roughness:.5}),s=new at({color:16711765}),o=new at({color:14065016,roughness:.5}),r=new at({color:657936,roughness:.8}),a=new at({color:13421772,metalness:.95,roughness:.1}),c=new at({color:460554,roughness:.2,metalness:.8}),l=new at({color:16766720,roughness:.2,metalness:.9}),h=St=>{const Bt=St?-1:1,Dt=new yt;Dt.position.set(Bt*.14,.9,0);const Pt=new A(new Rt(.08,.07,.4,14),r);Pt.position.y=-.2,Dt.add(Pt);const jt=new A(new Rt(.07,.06,.38,14),r);jt.position.y=-.56,Dt.add(jt);const B=new A(new V(.12,.08,.22),c);return B.position.set(0,-.76,.04),Dt.add(B),Dt};t.add(h(!0),h(!1));const d=new yt;d.position.set(0,.9,0);const f=new A(new V(.56,.74,.32),n);f.position.y=.37,d.add(f);const p=new A(new V(.58,.7,.33),e);p.position.y=.35,d.add(p);const g=new A(new ye(.1,.01,8,16,Math.PI),l);g.position.set(.1,.22,.18),g.rotation.z=-Math.PI/6,d.add(g);const _=new A(new V(.22,.08,.2),n);_.position.set(0,.72,.05);const m=new A(new V(.14,.06,.04),s);m.position.set(0,.7,.18),d.add(_,m);const u=new yt;u.position.set(0,.78,0);const w=new A(new V(.28,.28,.26),o);w.position.y=.18;const S=new A(new V(.24,.14,.22),o);S.position.set(0,.08,.02);const M=new A(new V(.04,.06,.05),o);M.position.set(0,.16,.14),u.add(w,S,M);const P=new A(new V(.31,.14,.3),new at({color:1576968,roughness:.7}));P.position.set(0,.33,-.01),u.add(P);const T=new yt;T.position.set(0,.2,.16);const C=new at({color:328968,roughness:.1,metalness:.95,emissive:1705253,emissiveIntensity:.4}),R=new at({color:16766720,roughness:.2,metalness:.9}),E=new A(new V(.1,.07,.02),C);E.position.x=-.065;const y=new A(new V(.1,.07,.02),C);y.position.x=.065,T.add(E,y);const L=new A(new V(.26,.02,.03),R);L.position.y=.035;const O=new A(new V(.015,.015,.18),R);O.position.set(-.14,.02,-.08);const z=new A(new V(.015,.015,.18),R);z.position.set(.14,.02,-.08),T.add(L,O,z),u.add(T),d.add(u);const H=new yt;H.position.set(-.3,.62,0);const $=new A(new fe(.075,12,12),n);H.add($);const q=new A(new Rt(.065,.055,.28,12),n);q.position.set(.08,-.12,.1),q.rotation.set(Math.PI/4,0,-Math.PI/6),H.add(q);const Q=new A(new fe(.055,12,12),o);Q.position.set(.14,-.22,.18),H.add(Q);const G=new A(new Rt(.05,.042,.25,12),o);G.position.set(.2,-.16,.26),G.rotation.set(-Math.PI/4,0,-Math.PI/4),H.add(G);const et=new A(new V(.07,.06,.08),o);et.position.set(.24,-.12,.32),H.add(et),d.add(H);const st=new yt;st.position.set(.3,.62,0);const dt=new A(new fe(.075,12,12),n);st.add(dt);const Lt=new A(new Rt(.065,.055,.28,12),n);Lt.position.set(-.08,-.12,.1),Lt.rotation.set(Math.PI/4,0,Math.PI/6),st.add(Lt);const zt=new A(new fe(.055,12,12),o);zt.position.set(-.14,-.22,.18),st.add(zt);const Y=new A(new Rt(.05,.042,.25,12),o);Y.position.set(-.2,-.16,.26),Y.rotation.set(-Math.PI/4,0,Math.PI/4),st.add(Y);const j=new A(new V(.07,.06,.08),o);j.position.set(-.24,-.1,.32),st.add(j),d.add(st);const ot=new yt;ot.position.set(0,.52,.32);const tt=new A(new Rt(.06,.045,.24,16),a),ut=new A(new Rt(.04,.06,.08,16),a);ut.position.y=.14,ot.add(tt,ut),ot.rotation.z=Math.PI/8,d.add(ot),t.add(d),this.group.add(t),this.bartender={group:t,torso:d,head:u,shaker:ot,armL:H,armR:st}}update(t,e,n){const s=performance.now()*.001,o=t.bass,r=t.beat;if(this.bartender){const c=e?8:2,l=e?.08+o*.12:.02;this.bartender.shaker.position.y=.52+Math.sin(s*c)*l,this.bartender.shaker.rotation.z=Math.PI/8+Math.cos(s*c)*.3,this.bartender.armL.position.y=.6+Math.sin(s*c)*(l*.5),this.bartender.armR.position.y=.6+Math.sin(s*c)*(l*.5),this.bartender.head.rotation.x=Math.sin(s*4)*(.08+o*.1),this.bartender.torso.rotation.y=Math.sin(s*1.5)*.15}const a=.3+(e?o*1.2+r*.8:.1);for(let c of this.bottles)c.material.emissiveIntensity=a;if(n)for(let c of this.barLights)c.color.setHex(n.secondary||16711807)}}const kn={pov:{position:new I(0,1.38,-.65),target:new I(0,1.15,6)},booth:{position:new I(0,1.8,2.6),target:new I(0,1.4,0)},dance:{position:new I(0,2.8,8.6),target:new I(0,1.1,4)},bar:{position:new I(4,2.3,5.2),target:new I(6.8,1.4,3.5)},lounge:{position:new I(-4.2,2.3,5.2),target:new I(-7.5,1.2,3.5)},decks:{position:new I(0,2.6,1),target:new I(0,1.1,-.2)},top:{position:new I(0,7.5,8.5),target:new I(0,1,2.5)},room:{position:new I(7.5,4.8,9.5),target:new I(0,1.5,2.5)},cinematic:{position:new I(-6.5,3.2,7.5),target:new I(0,1.4,2)}};class nm{constructor(t){this.container=t,this.width=t.clientWidth||window.innerWidth||1280,this.height=t.clientHeight||window.innerHeight||720,this.scene=new Rp,this.scene.background=new qt(921892),this.scene.fog=new ar(921892,.012),this.camera=new Ie(50,this.width/this.height,.1,80),this.camera.position.copy(kn.booth.position),this.renderer=new Cp({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(this.width,this.height),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.toneMapping=La,this.renderer.toneMappingExposure=1.35,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Ca,this.container.appendChild(this.renderer.domElement),this.controls=new kp(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.05,this.controls.maxPolarAngle=Math.PI/2-.02,this.controls.minDistance=1.5,this.controls.maxDistance=16,this.controls.target.copy(kn.booth.target),this.room=new Jp(this.scene),this.soundSystem=new Kp(this.scene),this.dj=new Zp(this.scene),this.danceFloor=new tm(this.scene),this.barArea=new em(this.scene),this.lighting=new Qp(this.scene),this.activePreset="booth",this.targetCamPos=new I().copy(kn.booth.position),this.targetCamLook=new I().copy(kn.booth.target),this.isTransitioningCam=!1,this.isCinematicOrbit=!1,this.cinematicAngle=0,this.isTopOrbit=!1,this.topAngle=0,this.lastFrameTime=performance.now(),this.isContextLost=!1,this.controls.addEventListener("start",()=>{this.isTransitioningCam=!1,this.isCinematicOrbit=!1,this.isTopOrbit=!1}),this.onResizeBound=()=>this.onResize(),window.addEventListener("resize",this.onResizeBound),this.onContextLostBound=e=>{e.preventDefault(),this.isContextLost=!0,console.warn("[DJScene] WebGL context lost")},this.onContextRestoredBound=()=>{this.isContextLost=!1,console.info("[DJScene] WebGL context restored")},this.renderer.domElement.addEventListener("webglcontextlost",this.onContextLostBound,!1),this.renderer.domElement.addEventListener("webglcontextrestored",this.onContextRestoredBound,!1)}dispose(){window.removeEventListener("resize",this.onResizeBound),this.renderer.domElement.removeEventListener("webglcontextlost",this.onContextLostBound),this.renderer.domElement.removeEventListener("webglcontextrestored",this.onContextRestoredBound),this.controls.dispose(),this.renderer.dispose()}setCameraPreset(t){kn[t]&&(this.activePreset=t,this.dj&&this.dj.djTorso&&(this.dj.djTorso.visible=t!=="pov"),t==="cinematic"?(this.isCinematicOrbit=!0,this.isTopOrbit=!1):t==="top"?(this.isTopOrbit=!0,this.isCinematicOrbit=!1):(this.isCinematicOrbit=!1,this.isTopOrbit=!1,this.targetCamPos.copy(kn[t].position),this.targetCamLook.copy(kn[t].target),this.isTransitioningCam=!0))}setTheme(t){this.lighting.setTheme(t)}onResize(){this.width=this.container.clientWidth||window.innerWidth,this.height=this.container.clientHeight||window.innerHeight,this.camera.aspect=this.width/this.height,this.camera.updateProjectionMatrix(),this.renderer.setSize(this.width,this.height)}setTrackInfo(t,e,n,s){this.room&&this.room.setTrackInfo&&this.room.setTrackInfo(t,e,n,s)}update(t,e){if(this.isContextLost)return;const n=performance.now(),s=Math.min(.05,Math.max(.001,(n-this.lastFrameTime)/1e3));this.lastFrameTime=n;const o=s*60,r=t||{bass:0,mids:0,treble:0,volume:0,rawArray:[],beat:0,activeDeck:"A",crossfadeProgress:0,isCrossfading:!1,deckALevel:0,deckBLevel:0,bpmA:128,bpmB:126};if(this.isTopOrbit){this.topAngle+=.15*s;const c=7.5,l=6.5;this.camera.position.x=Math.cos(this.topAngle)*c,this.camera.position.z=2.5+Math.sin(this.topAngle)*l,this.camera.position.y=7.2+Math.sin(this.topAngle*2)*.3,this.controls.target.set(0,1,2.5)}else if(this.isCinematicOrbit){this.cinematicAngle+=.15*s;const c=8.5,l=3.5+Math.sin(this.cinematicAngle*1.2)*.8;this.camera.position.x=Math.cos(this.cinematicAngle)*c,this.camera.position.z=2.5+Math.sin(this.cinematicAngle)*c,this.camera.position.y=l,this.controls.target.set(0,1.3,2.5)}else if(this.isTransitioningCam){const c=1-Math.pow(.9299999999999999,o);this.camera.position.lerp(this.targetCamPos,c),this.controls.target.lerp(this.targetCamLook,c),this.camera.position.distanceTo(this.targetCamPos)<.02&&(this.isTransitioningCam=!1)}this.controls.update();const a=this.lighting?this.lighting.currentTheme:null;try{this.room&&this.room.update(r,a)}catch(c){console.warn("[DJScene] room update error:",c)}try{this.soundSystem&&this.soundSystem.update(r,a)}catch(c){console.warn("[DJScene] soundSystem update error:",c)}try{this.dj&&this.dj.update(r,e,a)}catch(c){console.warn("[DJScene] dj update error:",c)}try{this.danceFloor&&this.danceFloor.update(r,e,a)}catch(c){console.warn("[DJScene] danceFloor update error:",c)}try{this.barArea&&this.barArea.update(r,e,a)}catch(c){console.warn("[DJScene] barArea update error:",c)}try{this.lighting&&this.lighting.update(r)}catch(c){console.warn("[DJScene] lighting update error:",c)}this.renderer.render(this.scene,this.camera)}}class im{constructor(t,e){this.onTrackChange=t,this.onTransition=e,this.audioA=new Audio,this.audioB=new Audio,this.audioA.crossOrigin="anonymous",this.audioB.crossOrigin="anonymous",this.activeDeck="A",this.mixMode="dj",this.crossfadeDuration=8,this.isCrossfading=!1,this.crossfadeProgress=0,this.crossfadeStartTime=0,this.audioContext=null,this.analyser=null,this.masterGain=null,this.chGainA=null,this.xFaderGainA=null,this.eqLowA=null,this.eqMidA=null,this.eqHighA=null,this.filterSweepA=null,this.chGainB=null,this.xFaderGainB=null,this.eqLowB=null,this.eqMidB=null,this.eqHighB=null,this.filterSweepB=null,this.deckStates={A:{isPlaying:!1,cueTime:0,pitch:1,bpm:128,detectedBpm:128,loopActive:!1,loopBeats:0,loopStart:0,loopEnd:0},B:{isPlaying:!1,cueTime:0,pitch:1,bpm:126,detectedBpm:126,loopActive:!1,loopBeats:0,loopStart:0,loopEnd:0}},this.fxStates={A:{enabled:!1,type:"filter",lpf:.5,res:.3,drywet:.4},B:{enabled:!1,type:"filter",lpf:.5,res:.3,drywet:.4}},this.isPlaying=!1,this.isMuted=!1,this.volume=.8,this.currentTrack=null,this.nextTrack=null,this.elapsedTime=0,this.duration=180,this.queue=[],this.history=[],this.totalTracks=0,this.dataArray=null,this.freqData=null,this.lastBeatTime=0,this.beatIntervals=[],this.bpmCache=new Map,this.analysis={bass:0,mids:0,treble:0,volume:0,rawArray:[],beat:0,activeDeck:"A",crossfadeProgress:0,isCrossfading:!1,deckALevel:0,deckBLevel:0,bpmA:128,bpmB:126},this.prevBass=0,this.isTransitionTriggered=!1,this.autoDjEnabled=!0,this.hotCues={A:[null,null,null,null],B:[null,null,null,null]},this.isOnline=!0,this.onConnectionChange=null,this.consecutiveFailures=0,this.heartbeatTimer=null,this.setupAudioListeners(),this.startHeartbeat()}async initAudioContext(){if(this.audioContext)return;const t=window.AudioContext||window.webkitAudioContext;this.audioContext=new t,this.masterGain=this.audioContext.createGain(),this.masterGain.gain.setValueAtTime(this.volume,this.audioContext.currentTime),this.analyser=this.audioContext.createAnalyser(),this.analyser.fftSize=512,this.analyser.smoothingTimeConstant=.82;const e=this.analyser.frequencyBinCount;this.dataArray=new Uint8Array(e),this.freqData=new Uint8Array(e),this.masterGain.connect(this.analyser),this.analyser.connect(this.audioContext.destination);const n=this.audioContext.createMediaElementSource(this.audioA);this.eqLowA=this.audioContext.createBiquadFilter(),this.eqLowA.type="lowshelf",this.eqLowA.frequency.value=120,this.eqLowA.gain.value=0,this.eqMidA=this.audioContext.createBiquadFilter(),this.eqMidA.type="peaking",this.eqMidA.frequency.value=1e3,this.eqMidA.Q.value=1,this.eqMidA.gain.value=0,this.eqHighA=this.audioContext.createBiquadFilter(),this.eqHighA.type="highshelf",this.eqHighA.frequency.value=8e3,this.eqHighA.gain.value=0,this.filterSweepA=this.audioContext.createBiquadFilter(),this.filterSweepA.type="lowpass",this.filterSweepA.frequency.value=22e3,this.fxFilterA=this.audioContext.createBiquadFilter(),this.fxFilterA.type="lowpass",this.fxFilterA.frequency.value=14e3,this.fxFilterA.Q.value=1.5,this.fxDelayA=this.audioContext.createDelay(2),this.fxDelayA.delayTime.value=.375,this.fxFeedbackA=this.audioContext.createGain(),this.fxFeedbackA.gain.value=.42,this.fxDryA=this.audioContext.createGain(),this.fxDryA.gain.value=1,this.fxWetA=this.audioContext.createGain(),this.fxWetA.gain.value=0,this.chGainA=this.audioContext.createGain(),this.chGainA.gain.value=1,this.xFaderGainA=this.audioContext.createGain(),this.xFaderGainA.gain.value=1,n.connect(this.eqLowA),this.eqLowA.connect(this.eqMidA),this.eqMidA.connect(this.eqHighA),this.eqHighA.connect(this.filterSweepA),this.filterSweepA.connect(this.fxDryA),this.fxDryA.connect(this.chGainA),this.filterSweepA.connect(this.fxFilterA),this.fxFilterA.connect(this.fxDelayA),this.fxDelayA.connect(this.fxFeedbackA),this.fxFeedbackA.connect(this.fxDelayA),this.fxDelayA.connect(this.fxWetA),this.fxWetA.connect(this.chGainA),this.chGainA.connect(this.xFaderGainA),this.xFaderGainA.connect(this.masterGain);const s=this.audioContext.createMediaElementSource(this.audioB);this.eqLowB=this.audioContext.createBiquadFilter(),this.eqLowB.type="lowshelf",this.eqLowB.frequency.value=120,this.eqLowB.gain.value=0,this.eqMidB=this.audioContext.createBiquadFilter(),this.eqMidB.type="peaking",this.eqMidB.frequency.value=1e3,this.eqMidB.Q.value=1,this.eqMidB.gain.value=0,this.eqHighB=this.audioContext.createBiquadFilter(),this.eqHighB.type="highshelf",this.eqHighB.frequency.value=8e3,this.eqHighB.gain.value=0,this.filterSweepB=this.audioContext.createBiquadFilter(),this.filterSweepB.type="lowpass",this.filterSweepB.frequency.value=22e3,this.fxFilterB=this.audioContext.createBiquadFilter(),this.fxFilterB.type="lowpass",this.fxFilterB.frequency.value=14e3,this.fxFilterB.Q.value=1.5,this.fxDelayB=this.audioContext.createDelay(2),this.fxDelayB.delayTime.value=.375,this.fxFeedbackB=this.audioContext.createGain(),this.fxFeedbackB.gain.value=.42,this.fxDryB=this.audioContext.createGain(),this.fxDryB.gain.value=1,this.fxWetB=this.audioContext.createGain(),this.fxWetB.gain.value=0,this.chGainB=this.audioContext.createGain(),this.chGainB.gain.value=1,this.xFaderGainB=this.audioContext.createGain(),this.xFaderGainB.gain.value=0,s.connect(this.eqLowB),this.eqLowB.connect(this.eqMidB),this.eqMidB.connect(this.eqHighB),this.eqHighB.connect(this.filterSweepB),this.filterSweepB.connect(this.fxDryB),this.fxDryB.connect(this.chGainB),this.filterSweepB.connect(this.fxFilterB),this.fxFilterB.connect(this.fxDelayB),this.fxDelayB.connect(this.fxFeedbackB),this.fxFeedbackB.connect(this.fxDelayB),this.fxDelayB.connect(this.fxWetB),this.fxWetB.connect(this.chGainB),this.chGainB.connect(this.xFaderGainB),this.xFaderGainB.connect(this.masterGain)}setupAudioListeners(){const t=e=>{!this.isCrossfading&&this.activeDeck===e&&this.skipNext()};this.audioA.addEventListener("ended",()=>t("A")),this.audioB.addEventListener("ended",()=>t("B")),this.audioA.addEventListener("error",e=>{console.warn("Deck A audio error:",e),this.checkConnection().catch(()=>{})}),this.audioB.addEventListener("error",e=>{console.warn("Deck B audio error:",e),this.checkConnection().catch(()=>{})})}setConnectionState(t,e=null){const n=this.isOnline;this.isOnline=t,t&&(this.consecutiveFailures=0),(n!==t||e&&this.consecutiveFailures===1)&&this.onConnectionChange&&this.onConnectionChange(t,e)}async safeFetch(t,e={},n=5e3){const s=new AbortController,o=setTimeout(()=>s.abort(),n);try{const r=await fetch(t,{...e,signal:s.signal});if(clearTimeout(o),!r.ok&&r.status>=500)throw new Error(`Server returned HTTP ${r.status}`);return this.setConnectionState(!0),r}catch(r){throw clearTimeout(o),this.consecutiveFailures++,this.setConnectionState(!1,r),r}}async checkConnection(){try{const e=await(await this.safeFetch("/api/track",{},4e3)).json();if(e&&(e.track||e.totalTracks!==void 0)){if(this.setConnectionState(!0),e.track&&(this.queue=e.queue||this.queue||[],this.totalTracks=e.totalTracks||this.totalTracks,!this.currentTrack||!this.isCrossfading&&this.mixMode==="radio"&&this.currentTrack.id!==e.track.id)){const n=!this.currentTrack||this.currentTrack.id!==e.track.id;this.currentTrack=e.track,this.nextTrack=this.queue[0]||null,n&&this.isPlaying&&this.loadDeck(this.activeDeck,this.currentTrack,e.serverProgress||0,!0),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks)}return!0}return!0}catch(t){return this.setConnectionState(!1,t),!1}}startHeartbeat(){this.heartbeatTimer&&clearTimeout(this.heartbeatTimer);const t=async()=>{await this.checkConnection().catch(()=>{});const e=this.isOnline?15e3:7e3;this.heartbeatTimer=setTimeout(t,e)};this.heartbeatTimer=setTimeout(t,3e3)}destroy(){this.heartbeatTimer&&(clearTimeout(this.heartbeatTimer),this.heartbeatTimer=null),this.audioA.pause(),this.audioB.pause(),this.audioContext&&this.audioContext.state!=="closed"&&this.audioContext.close().catch(()=>{})}cacheBpm(t,e){this.bpmCache.size>=200&&this.bpmCache.delete(this.bpmCache.keys().next().value),this.bpmCache.set(t,e)}async analyzeTrackBpm(t,e){if(!t)return;if(t.bpm&&t.bpm>=60&&t.bpm<=200)return this.deckStates[e].bpm=t.bpm,this.deckStates[e].detectedBpm=t.bpm,t.bpm;if(this.bpmCache.has(t.id)){const o=this.bpmCache.get(t.id);return this.deckStates[e].bpm=o,this.deckStates[e].detectedBpm=o,o}try{if(!this.audioContext)return;const r=await(await this.safeFetch(`/api/stream/${t.id}`,{headers:{Range:"bytes=0-350000"}},3500)).arrayBuffer(),a=await this.audioContext.decodeAudioData(r),c=a.getChannelData(0),l=a.sampleRate,h=4,d=new Float32Array(Math.floor(c.length/h));for(let _=0;_<d.length;_++)d[_]=c[_*h];const f=[],p=.35,g=Math.floor(l/h*.3);for(let _=1;_<d.length-1;_++)d[_]>p&&d[_]>d[_-1]&&d[_]>d[_+1]&&(f.length===0||_-f[f.length-1]>g)&&f.push(_);if(f.length>=6){const _=[];for(let m=1;m<f.length;m++){let w=60/((f[m]-f[m-1])/(l/h));for(;w<90;)w*=2;for(;w>180;)w/=2;w>=90&&w<=180&&_.push(Math.round(w*2)/2)}if(_.length>0){_.sort((u,w)=>u-w);const m=_[Math.floor(_.length/2)];return this.deckStates[e].bpm=m,this.deckStates[e].detectedBpm=m,this.cacheBpm(t.id,m),m}}}catch{}let n=0;for(let o=0;o<(t.title||"").length;o++)n=(n<<5)-n+t.title.charCodeAt(o),n|=0;const s=120+Math.abs(n)%18*1;return this.deckStates[e].bpm=s,this.deckStates[e].detectedBpm=s,this.cacheBpm(t.id,s),s}async start(){try{await this.initAudioContext(),this.audioContext&&this.audioContext.state==="suspended"&&await this.audioContext.resume()}catch(t){console.warn("AudioContext initialization note:",t)}await this.fetchInitialData()}async fetchInitialData(){try{const e=await(await this.safeFetch("/api/track")).json();e.track&&(this.currentTrack=e.track,this.queue=e.queue||[],this.totalTracks=e.totalTracks||0,this.nextTrack=this.queue[0]||null,this.loadDeck("A",this.currentTrack,e.serverProgress||0),this.analyzeTrackBpm(this.currentTrack,"A"),this.nextTrack&&(this.loadDeck("B",this.nextTrack,0,!1),this.analyzeTrackBpm(this.nextTrack,"B")),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks)),this.setConnectionState(!0)}catch(t){console.error("Error fetching initial track data:",t),this.setConnectionState(!1,t)}}loadDeck(t,e,n=0,s=!0){if(!e)return;const o=t==="A"?this.audioA:this.audioB;o.src=`/api/stream/${e.id}`,o.playbackRate=this.deckStates[t].pitch;const r=()=>{if(n>0&&Number.isFinite(n))try{o.currentTime=n}catch(a){console.warn(`Deck ${t} seek note:`,a.message)}};n>0&&(o.readyState>=1?r():o.addEventListener("loadedmetadata",r,{once:!0})),this.analyzeTrackBpm(e,t),s?o.play().then(()=>{this.deckStates[t].isPlaying=!0,this.isPlaying=!0}).catch(a=>{console.warn(`Deck ${t} autoplay prevented:`,a)}):this.deckStates[t].isPlaying=!1}setEQ(t,e,n){if(!this.audioContext)return;const s=this.audioContext.currentTime;let o=null;t==="A"?e==="low"?o=this.eqLowA:e==="mid"?o=this.eqMidA:e==="high"&&(o=this.eqHighA):e==="low"?o=this.eqLowB:e==="mid"?o=this.eqMidB:e==="high"&&(o=this.eqHighB),o&&o.gain.setTargetAtTime(n,s,.05)}setEQPreset(t){this.currentEQPreset=t;const e={flat:{low:0,mid:0,high:0},bass:{low:5.5,mid:0,high:2},club:{low:4.5,mid:-2,high:3.5},vocal:{low:-3,mid:4,high:2},electronic:{low:5,mid:1,high:4}},n=e[t]||e.flat;this.setEQ("A","low",n.low),this.setEQ("A","mid",n.mid),this.setEQ("A","high",n.high),this.setEQ("B","low",n.low),this.setEQ("B","mid",n.mid),this.setEQ("B","high",n.high)}setFilterSweep(t,e){if(!this.audioContext)return;const n=t==="A"?this.filterSweepA:this.filterSweepB;if(!n)return;const s=this.audioContext.currentTime;if(e<.48){n.type="lowpass";const o=200+Math.pow(e/.5,2)*21800;n.frequency.setTargetAtTime(o,s,.05)}else if(e>.52){n.type="highpass";const o=20+Math.pow((e-.5)/.5,2)*8e3;n.frequency.setTargetAtTime(o,s,.05)}else n.type="lowpass",n.frequency.setTargetAtTime(22e3,s,.05)}setChannelGain(t,e){if(!this.audioContext)return;const n=t==="A"?this.chGainA:this.chGainB;n&&n.gain.setValueAtTime(Math.max(0,Math.min(1.5,e)),this.audioContext.currentTime)}setFXType(t,e){if(!this.fxStates[t]||(this.fxStates[t].type=e,!this.audioContext))return;const n=this.audioContext.currentTime,s=t==="A"?this.fxDelayA:this.fxDelayB,o=t==="A"?this.fxFeedbackA:this.fxFeedbackB,r=t==="A"?this.fxFilterA:this.fxFilterB;!s||!o||!r||(e==="echo"?(s.delayTime.setTargetAtTime(.375,n,.05),o.gain.setTargetAtTime(.45,n,.05),r.frequency.setTargetAtTime(12e3,n,.05),r.type="lowpass"):e==="flanger"?(s.delayTime.setTargetAtTime(.006,n,.05),o.gain.setTargetAtTime(.65,n,.05),r.frequency.setTargetAtTime(18e3,n,.05),r.type="allpass"):e==="reverb"?(s.delayTime.setTargetAtTime(.09,n,.05),o.gain.setTargetAtTime(.7,n,.05),r.frequency.setTargetAtTime(8e3,n,.05),r.type="lowpass"):e==="filter"&&(s.delayTime.setTargetAtTime(.001,n,.05),o.gain.setTargetAtTime(0,n,.05),r.frequency.setTargetAtTime(1e4,n,.05),r.type="lowpass"))}setFXToggle(t,e){this.fxStates[t]&&(this.fxStates[t].enabled=e,this.updateFXDryWet(t))}setFXParam(t,e,n){if(!this.audioContext||!this.fxStates[t])return;const s=this.audioContext.currentTime,o=this.fxStates[t];o[e]=n;const r=t==="A"?this.fxDelayA:this.fxDelayB,a=t==="A"?this.fxFeedbackA:this.fxFeedbackB,c=t==="A"?this.fxFilterA:this.fxFilterB;if(e==="lpf"&&c){const l=200+Math.pow(n,2)*19800;if(c.frequency.setTargetAtTime(l,s,.05),o.type==="echo"&&r){const h=.1+n*.7;r.delayTime.setTargetAtTime(h,s,.05)}}else if(e==="res"&&c&&a){const l=.5+n*12;c.Q.setTargetAtTime(l,s,.05);const h=Math.min(.85,n*.85);a.gain.setTargetAtTime(h,s,.05)}else e==="drywet"&&this.updateFXDryWet(t)}updateFXDryWet(t){if(!this.audioContext||!this.fxStates[t])return;const e=this.audioContext.currentTime,n=this.fxStates[t],s=t==="A"?this.fxDryA:this.fxDryB,o=t==="A"?this.fxWetA:this.fxWetB;if(!(!s||!o))if(!n.enabled)s.gain.setTargetAtTime(1,e,.05),o.gain.setTargetAtTime(0,e,.05);else{const r=n.drywet!==void 0?n.drywet:.4;s.gain.setTargetAtTime(Math.max(.2,1-r*.6),e,.05),o.gain.setTargetAtTime(r,e,.05)}}setCrossfader(t){if(this.crossfadeProgress=Math.max(0,Math.min(1,t)),!this.audioContext||!this.xFaderGainA||!this.xFaderGainB)return;const e=Math.cos(this.crossfadeProgress*.5*Math.PI),n=Math.sin(this.crossfadeProgress*.5*Math.PI);this.xFaderGainA.gain.setValueAtTime(e,this.audioContext.currentTime),this.xFaderGainB.gain.setValueAtTime(n,this.audioContext.currentTime)}cueDeck(t){const e=t==="A"?this.audioA:this.audioB;e&&(e.paused?this.deckStates[t].cueTime=e.currentTime||0:(e.pause(),e.currentTime=this.deckStates[t].cueTime||0,this.deckStates[t].isPlaying=!1,this.activeDeck===t&&(this.isPlaying=!1)))}togglePlayDeck(t){const e=t==="A"?this.audioA:this.audioB;return this.audioContext&&this.audioContext.state==="suspended"&&this.audioContext.resume().catch(()=>{}),e.paused?e.play().then(()=>{this.deckStates[t].isPlaying=!0,this.isPlaying=!0}).catch(n=>{console.warn(`Deck ${t} play prevented:`,n)}):(e.pause(),this.deckStates[t].isPlaying=!1,this.activeDeck===t&&(this.isPlaying=!1)),this.deckStates[t].isPlaying}setPitch(t,e){const n=1+e/100,s=t==="A"?this.audioA:this.audioB;s.playbackRate=Math.max(.5,Math.min(2,n)),this.deckStates[t].pitch=n}toggleAutoDj(){return this.autoDjEnabled=!this.autoDjEnabled,this.autoDjEnabled}triggerHotCue(t,e,n=!1){const s=t==="A"?this.audioA:this.audioB;if(!s)return null;const o=this.hotCues[t][e];return o===null||n?(this.hotCues[t][e]=s.currentTime||0,{action:"set",time:this.hotCues[t][e]}):(s.currentTime=o,s.paused&&s.play().then(()=>{this.deckStates[t].isPlaying=!0,this.isPlaying=!0}).catch(()=>{}),{action:"jump",time:o})}toggleLoop(t,e){const n=t==="A"?this.audioA:this.audioB,s=this.deckStates[t];if(s.loopActive&&s.loopBeats===e)return s.loopActive=!1,!1;s.loopActive=!0,s.loopBeats=e,s.loopStart=n.currentTime;const o=60/(s.detectedBpm||128);return s.loopEnd=s.loopStart+e*o,!0}getAuthHeaders(){const t=localStorage.getItem("jmf_dj_key")||(typeof window<"u"?new URLSearchParams(window.location.search).get("dj_key"):null),e={"Content-Type":"application/json"};return t&&(e["x-dj-key"]=t),e}async triggerDJCrossfade(){if(this.isCrossfading)return;const t=this.activeDeck==="A"?"B":"A";if(!this.nextTrack)try{const e=await this.safeFetch("/api/next",{method:"POST",headers:this.getAuthHeaders()});if(e.status===403){this.onAuthRequired&&this.onAuthRequired();return}const n=await e.json();n.track&&(this.nextTrack=n.track,this.queue=n.queue||[],this.totalTracks=n.totalTracks||0)}catch(e){console.warn("Error fetching next track for crossfade:",e)}this.nextTrack&&(this.isCrossfading=!0,this.crossfadeStartTime=performance.now(),this.loadDeck(t,this.nextTrack,0,!0),this.analyzeTrackBpm(this.nextTrack,t),this.onTransition&&this.onTransition(!0,this.activeDeck,t,this.nextTrack))}async crossfadeToDeck(t,e=5){if(this.isCrossfading||this.activeDeck===t)return;const n=t,s=t==="A"?"B":"A",o=n==="A"?this.audioA:this.audioB;if(o.paused||o.currentTime===0){const r=n==="A"?this.currentTrack:this.nextTrack||this.queue[0];r&&(this.loadDeck(n,r,0,!0),this.analyzeTrackBpm(r,n))}if(this.isCrossfading=!0,this.crossfadeStartTime=performance.now(),this.crossfadeDuration=e,this.onTransition){const r=n==="A"?this.currentTrack:this.nextTrack;this.onTransition(!0,s,n,r)}}setMixMode(t){this.mixMode=t,this.crossfadeDuration=t==="dj"?8:3}async setGenre(t){this.activeGenre=t;try{const e=await this.safeFetch("/api/genre/select",{method:"POST",headers:this.getAuthHeaders(),body:JSON.stringify({genre:t})});if(e.status===403){this.onAuthRequired&&this.onAuthRequired();return}const n=await e.json();n.currentTrack&&(this.nextTrack=n.currentTrack,this.mixMode==="radio"?this.loadDeck(this.activeDeck,n.currentTrack,0,!0):this.triggerDJCrossfade()),await this.fetchStatus()}catch(e){console.warn("Error setting genre:",e)}}async fetchStatus(){try{const e=await(await this.safeFetch("/api/track")).json();e&&e.track&&(this.currentTrack=e.track,this.queue=e.queue||[],this.totalTracks=e.totalTracks||0,this.nextTrack=this.queue[0]||null,this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks))}catch(t){console.warn("Error fetching status:",t)}}async fetchGenres(){try{return await(await this.safeFetch("/api/genres")).json()}catch{return{genres:[],activeGenre:"all"}}}togglePlay(){const t=this.activeDeck==="A"?this.audioA:this.audioB;return this.audioContext&&this.audioContext.state==="suspended"&&this.audioContext.resume(),t.paused?(t.play().catch(e=>{console.warn("Playback prevented:",e),this.isPlaying=!1,this.deckStates[this.activeDeck].isPlaying=!1}),this.isPlaying=!0,this.deckStates[this.activeDeck].isPlaying=!0):(t.pause(),this.isPlaying=!1,this.deckStates[this.activeDeck].isPlaying=!1),this.isPlaying}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.masterGain&&this.audioContext&&this.masterGain.gain.setValueAtTime(this.isMuted?0:this.volume,this.audioContext.currentTime)}toggleMute(){return this.isMuted=!this.isMuted,this.setVolume(this.volume),this.isMuted}async skipNext(){try{const t=await this.safeFetch("/api/next",{method:"POST",headers:this.getAuthHeaders()});if(t.status===403){this.onAuthRequired&&this.onAuthRequired();return}const e=await t.json();if(e.track){this.currentTrack=e.track,this.queue=e.queue||[],this.totalTracks=e.totalTracks||0,this.nextTrack=this.queue[0]||null,this.loadDeck(this.activeDeck,this.currentTrack,0,!0),this.analyzeTrackBpm(this.currentTrack,this.activeDeck);const n=this.activeDeck==="A"?"B":"A";this.nextTrack&&(this.loadDeck(n,this.nextTrack,0,!1),this.analyzeTrackBpm(this.nextTrack,n)),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks)}}catch(t){console.error("Error skipping next track:",t)}}async skipPrev(){try{const t=await this.safeFetch("/api/prev",{method:"POST",headers:this.getAuthHeaders()});if(t.status===403){this.onAuthRequired&&this.onAuthRequired();return}const e=await t.json();e.track&&(this.currentTrack=e.track,this.queue=e.queue||[],this.totalTracks=e.totalTracks||0,this.nextTrack=this.queue[0]||null,this.loadDeck(this.activeDeck,this.currentTrack,0,!0),this.analyzeTrackBpm(this.currentTrack,this.activeDeck),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks))}catch(t){console.error("Error skipping prev track:",t)}}getActiveAudio(){return this.activeDeck==="A"?this.audioA:this.audioB}getAudioAnalysis(){if(!this.analyser||!this.isPlaying)return null;const t=this.deckStates[this.activeDeck];if(t.loopActive&&t.loopEnd>t.loopStart){const p=this.getActiveAudio();p.currentTime>=t.loopEnd&&(p.currentTime=t.loopStart)}const e=this.activeDeck==="A"?this.audioA:this.audioB;e.currentTime&&(this.elapsedTime=e.currentTime,e.duration&&!isNaN(e.duration)&&(this.duration=e.duration));const n=this.duration-this.elapsedTime;if(this.autoDjEnabled&&this.mixMode==="dj"&&n<=this.crossfadeDuration&&!this.isTransitionTriggered&&this.elapsedTime>5&&(this.isTransitionTriggered=!0,this.triggerDJCrossfade()),this.isCrossfading&&this.audioContext){const g=(performance.now()-this.crossfadeStartTime)/1e3,_=Math.min(1,g/this.crossfadeDuration);if(this.activeDeck==="A"?(this.setCrossfader(_),this.setFilterSweep("A",.5-.4*_),this.setFilterSweep("B",.1+.4*_)):(this.setCrossfader(1-_),this.setFilterSweep("B",.5-.4*_),this.setFilterSweep("A",.1+.4*_)),_>=1){this.isCrossfading=!1;const m=this.activeDeck,u=this.activeDeck==="A"?"B":"A",w=m==="A"?this.audioA:this.audioB;w.pause(),w.currentTime=0,this.deckStates[m].isPlaying=!1,this.activeDeck=u,this.currentTrack=this.nextTrack,this.isTransitionTriggered=!1,this.setFilterSweep("A",.5),this.setFilterSweep("B",.5),this.safeFetch("/api/next",{method:"POST",headers:this.getAuthHeaders()}).then(S=>S.status===403?(this.onAuthRequired&&this.onAuthRequired(),null):S.json()).then(S=>{S&&S.track&&(this.nextTrack=S.track,this.queue=S.queue||[],this.totalTracks=S.totalTracks||0,this.loadDeck(m,this.nextTrack,0,!1),this.analyzeTrackBpm(this.nextTrack,m),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks),this.onTransition&&this.onTransition(!1,null,null,null))}).catch(S=>console.warn("Error preloading upcoming track on standby deck:",S)),this.onTrackChange&&this.onTrackChange(this.currentTrack,this.queue,this.totalTracks),this.onTransition&&this.onTransition(!1,this.activeDeck,this.activeDeck,null)}}this.analyser.getByteFrequencyData(this.freqData),this.analyser.getByteTimeDomainData(this.dataArray);const s=this.freqData.length;let o=0;for(let p=1;p<=10;p++)o+=this.freqData[p];const r=o/2550;this.analysis.bass=r;let a=0;for(let p=11;p<=60;p++)a+=this.freqData[p];this.analysis.mids=a/12750;let c=0;for(let p=61;p<=180;p++)c+=this.freqData[p];this.analysis.treble=c/30600;let l=0;for(let p=0;p<s;p++)l+=this.freqData[p];this.analysis.volume=l/(s*255);const h=r-this.prevBass,d=performance.now()/1e3;if(h>.16&&r>.38){if(this.analysis.beat=1,this.lastBeatTime>0){const p=d-this.lastBeatTime;if(p>=.33&&p<=1.05){this.beatIntervals.push(p),this.beatIntervals.length>12&&this.beatIntervals.shift();const g=[...this.beatIntervals].sort((w,S)=>w-S),m=60/g[Math.floor(g.length/2)],u=this.deckStates[this.activeDeck].detectedBpm;this.deckStates[this.activeDeck].detectedBpm=u*.88+m*.12}}this.lastBeatTime=d}else this.analysis.beat*=.88;this.prevBass=r,this.analysis.rawArray=[];const f=Math.floor(s/32);for(let p=0;p<32;p++)this.analysis.rawArray.push(this.freqData[p*f]/255);return this.analysis.activeDeck=this.activeDeck,this.analysis.crossfadeProgress=this.crossfadeProgress,this.analysis.isCrossfading=this.isCrossfading,this.analysis.deckALevel=this.activeDeck==="A"?this.analysis.volume*1.4:this.isCrossfading?(1-this.crossfadeProgress)*this.analysis.volume:.02,this.analysis.deckBLevel=this.activeDeck==="B"?this.analysis.volume*1.4:this.isCrossfading?this.crossfadeProgress*this.analysis.volume:.02,this.analysis.bpmA=(this.deckStates.A.detectedBpm||128)*this.deckStates.A.pitch,this.analysis.bpmB=(this.deckStates.B.detectedBpm||126)*this.deckStates.B.pitch,this.analysis}update(){return this.getAudioAnalysis()}}class sm{constructor(t,e,n,s,o,r,a){this.audioEngine=t,this.deckAWaveWrap=e,this.deckBWaveWrap=n,this.deckACanvas=s,this.deckBCanvas=o,this.radioWaveformCanvas=r,this.radioWaveformWrap=a,this.waveformProfileA=this.generateWaveformProfile("seed-a"),this.waveformProfileB=this.generateWaveformProfile("seed-b"),this.initWaveformSeeking()}generateWaveformProfile(t){let e=0;for(let r=0;r<t.length;r++)e=(e<<5)-e+t.charCodeAt(r),e|=0;const n=r=>{const a=Math.sin(e+r*12.9898)*43758.5453;return a-Math.floor(a)},s=[],o=120;for(let r=0;r<o;r++){const a=r/o;let c=.5;a<.12?c=.3+.35*(a/.12):a<.35?c=.75+.2*Math.sin(a*40):a<.45?c=.35+.15*Math.sin(a*20):a<.75?c=.88+.12*Math.sin(a*50):a<.85?c=.45+.2*Math.sin(a*30):c=.7*(1-(a-.85)/.15);const l=n(r),d=r%4===0||r%6===0?.25*l:.12*l,f=Math.max(.18,Math.min(1,c+d));s.push(f)}return s}drawWaveform(t,e,n,s,o){if(!t)return;const r=t.getContext("2d"),a=t.width,c=t.height,l=c/2;r.clearRect(0,0,a,c);const h=e.length,d=a/h,f=n*a,p=o?o.bass*4:0;for(let g=0;g<h;g++){const _=g*d,m=_<=f,w=Math.abs(_-f)<16&&m?p:0,S=e[g]*(c*.84)+w,M=Math.max(3,Math.min(c-2,S)),P=l-M/2;if(m)if(s==="A"){const T=r.createLinearGradient(0,P,0,P+M);T.addColorStop(0,"#ffffff"),T.addColorStop(.3,"#00f0ff"),T.addColorStop(.7,"#7928ca"),T.addColorStop(1,"#00f0ff"),r.fillStyle=T}else{const T=r.createLinearGradient(0,P,0,P+M);T.addColorStop(0,"#ffffff"),T.addColorStop(.3,"#ff007f"),T.addColorStop(.7,"#ffd000"),T.addColorStop(1,"#ff007f"),r.fillStyle=T}else r.fillStyle="rgba(90, 105, 140, 0.32)";r.fillRect(_+.5,P,Math.max(1.8,d-1),M)}r.fillStyle="#ffffff",r.shadowColor=s==="A"?"#00f0ff":"#ff007f",r.shadowBlur=8,r.fillRect(f-1,0,2,c),r.shadowBlur=0}initWaveformSeeking(){const t=(e,n)=>{e&&e.addEventListener("click",s=>{const o=e.getBoundingClientRect(),r=Math.max(0,Math.min(1,(s.clientX-o.left)/o.width)),a=n==="A"?this.audioEngine.audioA:this.audioEngine.audioB;a&&a.duration&&(a.currentTime=r*a.duration)})};t(this.deckAWaveWrap,"A"),t(this.deckBWaveWrap,"B")}}class om{constructor(t,e,n,s,o,r,a,c,l,h,d,f,p,g,_,m,u){this.audioEngine=t,this.deckAJog=e,this.deckBJog=n,this.deckAJogBpm=s,this.deckBJogBpm=o,this.deckAJogPitch=r,this.deckBJogPitch=a,this.deckAPitch=c,this.deckBPitch=l,this.deckAPitchVal=h,this.deckBPitchVal=d,this.deckAPitchReset=f,this.deckBPitchReset=p,this.deckATempoPlus=g,this.deckATempoMinus=_,this.deckBTempoPlus=m,this.deckBTempoMinus=u,this.jogAngleA=0,this.jogAngleB=0,this.initJogWheelMouseControl(),this.initRotaryKnobs()}getJogAngleA(){return this.jogAngleA}getJogAngleB(){return this.jogAngleB}updateJogAngles(t,e,n){var s,o;if(e){const r=this.audioEngine.activeDeck,a=r==="A"||this.audioEngine.isCrossfading||((s=n==null?void 0:n.A)==null?void 0:s.isPlaying),c=r==="B"||this.audioEngine.isCrossfading||((o=n==null?void 0:n.B)==null?void 0:o.isPlaying);a&&(this.jogAngleA+=2.2,this.deckAJog&&(this.deckAJog.style.transform=`rotate(${this.jogAngleA}deg)`)),c&&(this.jogAngleB+=2.2,this.deckBJog&&(this.deckBJog.style.transform=`rotate(${this.jogAngleB}deg)`))}}initJogWheelMouseControl(){const t=(e,n)=>{if(!e)return;let s=!1,o=0,r=!1;const a=()=>{const f=e.getBoundingClientRect();return{x:f.left+f.width/2,y:f.top+f.height/2}},c=f=>{const p=a(),g=f.clientX!==void 0?f.clientX:f.touches&&f.touches[0]?f.touches[0].clientX:0,_=f.clientY!==void 0?f.clientY:f.touches&&f.touches[0]?f.touches[0].clientY:0;return Math.atan2(_-p.y,g-p.x)},l=f=>{f.preventDefault(),s=!0,o=c(f),e.classList.add("is-scratching");const p=n==="A"?this.audioEngine.audioA:this.audioEngine.audioB;r=p&&!p.paused,r&&p.pause(),window.addEventListener("mousemove",h),window.addEventListener("mouseup",d),window.addEventListener("touchmove",h,{passive:!1}),window.addEventListener("touchend",d)},h=f=>{if(!s)return;f.preventDefault&&f.preventDefault();const p=c(f);let g=p-o;g>Math.PI&&(g-=2*Math.PI),g<-Math.PI&&(g+=2*Math.PI),o=p;const _=g*(180/Math.PI);n==="A"?(this.jogAngleA+=_,e.style.transform=`rotate(${this.jogAngleA}deg)`):(this.jogAngleB+=_,e.style.transform=`rotate(${this.jogAngleB}deg)`);const m=n==="A"?this.audioEngine.audioA:this.audioEngine.audioB;if(m&&m.duration){const u=g/(2*Math.PI)*1.8;m.currentTime=Math.max(0,Math.min(m.duration,m.currentTime+u))}},d=()=>{if(s){s=!1,e.classList.remove("is-scratching"),window.removeEventListener("mousemove",h),window.removeEventListener("mouseup",d),window.removeEventListener("touchmove",h),window.removeEventListener("touchend",d);const f=n==="A"?this.audioEngine.audioA:this.audioEngine.audioB;r&&f&&f.play().catch(p=>console.warn("Resume error after jog scratch:",p))}};e.addEventListener("mousedown",l),e.addEventListener("touchstart",l,{passive:!1}),e.addEventListener("wheel",f=>{f.preventDefault();const p=f.deltaY<0?1:-1,g=p*.35,_=p*12;n==="A"?(this.jogAngleA+=_,e.style.transform=`rotate(${this.jogAngleA}deg)`):(this.jogAngleB+=_,e.style.transform=`rotate(${this.jogAngleB}deg)`);const m=n==="A"?this.audioEngine.audioA:this.audioEngine.audioB;m&&m.duration&&(m.currentTime=Math.max(0,Math.min(m.duration,m.currentTime+g)))})};t(this.deckAJog,"A"),t(this.deckBJog,"B")}initRotaryKnobs(){document.querySelectorAll(".rotary-knob-component").forEach(e=>{const n=e.getAttribute("data-param"),s=parseFloat(e.getAttribute("data-min")),o=parseFloat(e.getAttribute("data-max")),r=parseFloat(e.getAttribute("data-default"));let a=parseFloat(e.getAttribute("data-val"));const c=e.querySelector(".knob-cap"),l=u=>{const S=-135+(u-s)/(o-s)*270;c&&(c.style.transform=`rotate(${S}deg)`),e.setAttribute("data-val",u)},h=u=>{if(this.audioEngine)switch(n){case"trim-A":this.audioEngine.setChannelGain("A",u);break;case"eq-A-high":this.audioEngine.setEQ("A","high",u);break;case"eq-A-mid":this.audioEngine.setEQ("A","mid",u);break;case"eq-A-low":this.audioEngine.setEQ("A","low",u);break;case"filter-A":this.audioEngine.setFilterSweep("A",u);break;case"fx-a-lpf":this.audioEngine.setFXParam("A","lpf",u);break;case"fx-a-res":this.audioEngine.setFXParam("A","res",u);break;case"fx-a-drywet":this.audioEngine.setFXParam("A","drywet",u);break;case"trim-B":this.audioEngine.setChannelGain("B",u);break;case"eq-B-high":this.audioEngine.setEQ("B","high",u);break;case"eq-B-mid":this.audioEngine.setEQ("B","mid",u);break;case"eq-B-low":this.audioEngine.setEQ("B","low",u);break;case"filter-B":this.audioEngine.setFilterSweep("B",u);break;case"fx-b-lpf":this.audioEngine.setFXParam("B","lpf",u);break;case"fx-b-res":this.audioEngine.setFXParam("B","res",u);break;case"fx-b-drywet":this.audioEngine.setFXParam("B","drywet",u);break;case"master-vol":this.audioEngine.setVolume(u);break;case"hp-vol":this.audioEngine.setVolume(u);break}};l(a);let d=!1,f=0,p=a;const g=u=>{d=!0,f=u.clientY||u.touches&&u.touches[0].clientY,p=a,e.classList.add("is-dragging"),window.addEventListener("mousemove",_),window.addEventListener("mouseup",m),window.addEventListener("touchmove",_,{passive:!1}),window.addEventListener("touchend",m)},_=u=>{if(!d)return;u.preventDefault&&u.preventDefault();const w=u.clientY||u.touches&&u.touches[0].clientY,S=f-w,P=(o-s)/140;a=Math.max(s,Math.min(o,p+S*P)),l(a),h(a)},m=()=>{d&&(d=!1,e.classList.remove("is-dragging"),window.removeEventListener("mousemove",_),window.removeEventListener("mouseup",m),window.removeEventListener("touchmove",_),window.removeEventListener("touchend",m))};e.addEventListener("mousedown",g),e.addEventListener("touchstart",g,{passive:!1}),e.addEventListener("wheel",u=>{u.preventDefault();const w=u.deltaY<0?1:-1,S=(o-s)/30;a=Math.max(s,Math.min(o,a+w*S)),l(a),h(a)}),e.addEventListener("dblclick",()=>{a=r,l(a),h(a)})})}}class rm{constructor(t,e){this.audioEngine=t,this.djScene=e,this.camButtons=document.querySelectorAll(".cam-btn"),this.genreModal=document.getElementById("genre-modal"),this.lightingModal=document.getElementById("lighting-modal"),this.queueDrawer=document.getElementById("queue-drawer"),this.setMode=n=>{if(n==="dj"){const s=document.getElementById("btn-mode-dj");s&&s.click()}else{const s=document.getElementById("btn-mode-radio");s&&s.click()}},this.currentTrack=null,this.initMobileMenu()}initMobileMenu(){this.btnMobileMenu=document.getElementById("btn-mobile-menu"),this.btnMobileMenuClose=document.getElementById("btn-mobile-menu-close"),this.mobileMenuDrawer=document.getElementById("mobile-menu-drawer"),this.mobileMenuBackdrop=document.getElementById("mobile-menu-backdrop");const t=()=>{if(this.mobileMenuDrawer&&this.mobileMenuDrawer.classList.remove("hidden"),this.mobileMenuBackdrop&&this.mobileMenuBackdrop.classList.remove("hidden"),this.currentTrack){const T=document.getElementById("m-menu-track-title"),C=document.getElementById("m-menu-track-artist");if(T&&(T.textContent=this.currentTrack.title||"Unknown Track"),C){const R=this.currentTrack.genre?` • ${this.currentTrack.genre.name}`:"";C.textContent=(this.currentTrack.artist||"JMF Live Station")+R}}},e=()=>{this.mobileMenuDrawer&&this.mobileMenuDrawer.classList.add("hidden"),this.mobileMenuBackdrop&&this.mobileMenuBackdrop.classList.add("hidden")};this.btnMobileMenu&&this.btnMobileMenu.addEventListener("click",t),this.btnMobileMenuClose&&this.btnMobileMenuClose.addEventListener("click",e),this.mobileMenuBackdrop&&this.mobileMenuBackdrop.addEventListener("click",e),window.addEventListener("keydown",T=>{T.key==="Escape"&&e()});const n=document.getElementById("m-btn-mode-dj"),s=document.getElementById("m-btn-mode-radio");n&&n.addEventListener("click",()=>{this.setMode("dj")}),s&&s.addEventListener("click",()=>{this.setMode("radio")});const o=document.querySelectorAll(".m-cam-item");o.forEach(T=>{T.addEventListener("click",()=>{const C=T.getAttribute("data-cam");o.forEach(R=>R.classList.remove("active")),T.classList.add("active"),this.camButtons.forEach(R=>{R.getAttribute("data-cam")===C?R.classList.add("active"):R.classList.remove("active")}),this.djScene.setCameraPreset(C)})});const r=document.getElementById("m-btn-open-all-genres");r&&r.addEventListener("click",()=>{e(),this.genreModal&&this.genreModal.classList.remove("hidden")});const a=document.getElementById("m-btn-open-lighting-modal");a&&a.addEventListener("click",()=>{e(),this.lightingModal&&this.lightingModal.classList.remove("hidden")});const c=document.querySelectorAll(".m-theme-pill");c.forEach(T=>{T.addEventListener("click",()=>{c.forEach(E=>E.classList.remove("active")),T.classList.add("active");const C=T.getAttribute("data-theme");document.querySelectorAll(".l-theme-btn").forEach(E=>{E.getAttribute("data-theme")===C?E.classList.add("active"):E.classList.remove("active")}),this.djScene.setTheme(C)})});const l=document.getElementById("m-toggle-strobe"),h=document.getElementById("m-toggle-lasers"),d=document.getElementById("m-toggle-fog"),f=document.getElementById("toggle-strobe"),p=document.getElementById("toggle-lasers"),g=document.getElementById("toggle-fog");l&&l.addEventListener("change",T=>{f&&(f.checked=T.target.checked),this.djScene.lighting.setStrobeEnabled(T.target.checked)}),h&&h.addEventListener("change",T=>{p&&(p.checked=T.target.checked),this.djScene.lighting.setLasersEnabled(T.target.checked)}),d&&d.addEventListener("change",T=>{g&&(g.checked=T.target.checked),this.djScene.lighting.setFogEnabled(T.target.checked)});const _=document.getElementById("m-slider-light-intensity"),m=document.getElementById("m-val-light-intensity"),u=document.getElementById("slider-light-intensity"),w=document.getElementById("val-light-intensity");_&&m&&_.addEventListener("input",T=>{const C=parseFloat(T.target.value),R=`${Math.round(C*100)}%`;m.textContent=R,u&&(u.value=C),w&&(w.textContent=R),this.djScene.lighting.setIntensityMultiplier(C)});const S=document.getElementById("m-radio-eq-preset");S&&S.addEventListener("change",T=>{const C=T.target.value;this.radioEqPreset&&(this.radioEqPreset.value=C),this.audioEngine.setEQPreset(C)});const M=document.getElementById("m-btn-open-queue");M&&M.addEventListener("click",()=>{e(),this.queueDrawer&&this.queueDrawer.classList.remove("hidden")});const P=document.getElementById("m-btn-fullscreen");P&&P.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})})}}class am{constructor(t,e){this.audioEngine=t,this.djScene=e,this.overlay=document.getElementById("start-overlay"),this.btnStart=document.getElementById("btn-start-stream"),this.waveIndicator=document.getElementById("wave-indicator"),this.queueDrawer=document.getElementById("queue-drawer"),this.btnQueueToggle=document.getElementById("btn-queue-toggle"),this.queueCloseBtn=document.getElementById("queue-close-btn"),this.queueList=document.getElementById("queue-list"),this.btnModeDj=document.getElementById("btn-mode-dj"),this.btnModeRadio=document.getElementById("btn-mode-radio"),this.transitionBanner=document.getElementById("transition-banner"),this.transitionText=document.getElementById("transition-text"),this.camButtons=document.querySelectorAll(".cam-btn"),this.deckAUnit=document.getElementById("deck-a-unit"),this.deckATitle=document.getElementById("deck-a-title"),this.deckAArtist=document.getElementById("deck-a-artist"),this.deckAState=document.getElementById("deck-a-state"),this.deckABpm=document.getElementById("deck-a-bpm"),this.deckAPitchVal=document.getElementById("deck-a-pitch-val"),this.deckAPitch=document.getElementById("deck-a-pitch"),this.deckAPitchReset=document.getElementById("deck-a-pitch-reset"),this.deckATempoPlus=document.getElementById("deck-a-tempo-plus"),this.deckATempoMinus=document.getElementById("deck-a-tempo-minus"),this.deckACanvas=document.getElementById("deck-a-canvas"),this.deckAWaveWrap=document.getElementById("deck-a-waveform-wrap"),this.deckATimeCur=document.getElementById("deck-a-time-cur"),this.deckATimeRem=document.getElementById("deck-a-time-rem"),this.deckAJog=document.getElementById("deck-a-jog"),this.deckAJogBpm=document.getElementById("deck-a-jog-bpm"),this.deckAJogPitch=document.getElementById("deck-a-jog-pitch"),this.deckACue=document.getElementById("deck-a-cue"),this.deckAPlay=document.getElementById("deck-a-play"),this.deckASync=document.getElementById("deck-a-sync"),this.deckALoop4=document.getElementById("deck-a-loop-4"),this.deckALoop8=document.getElementById("deck-a-loop-8"),this.deckAFxToggle=document.getElementById("deck-a-fx-toggle"),this.deckBUnit=document.getElementById("deck-b-unit"),this.deckBTitle=document.getElementById("deck-b-title"),this.deckBArtist=document.getElementById("deck-b-artist"),this.deckBState=document.getElementById("deck-b-state"),this.deckBBpm=document.getElementById("deck-b-bpm"),this.deckBPitchVal=document.getElementById("deck-b-pitch-val"),this.deckBPitch=document.getElementById("deck-b-pitch"),this.deckBPitchReset=document.getElementById("deck-b-pitch-reset"),this.deckBTempoPlus=document.getElementById("deck-b-tempo-plus"),this.deckBTempoMinus=document.getElementById("deck-b-tempo-minus"),this.deckBCanvas=document.getElementById("deck-b-canvas"),this.deckBWaveWrap=document.getElementById("deck-b-waveform-wrap"),this.deckBTimeCur=document.getElementById("deck-b-time-cur"),this.deckBTimeRem=document.getElementById("deck-b-time-rem"),this.deckBJog=document.getElementById("deck-b-jog"),this.deckBJogBpm=document.getElementById("deck-b-jog-bpm"),this.deckBJogPitch=document.getElementById("deck-b-jog-pitch"),this.deckBCue=document.getElementById("deck-b-cue"),this.deckBPlay=document.getElementById("deck-b-play"),this.deckBSync=document.getElementById("deck-b-sync"),this.deckBLoop4=document.getElementById("deck-b-loop-4"),this.deckBLoop8=document.getElementById("deck-b-loop-8"),this.deckBFxToggle=document.getElementById("deck-b-fx-toggle"),this.faderCh1=document.getElementById("fader-ch1"),this.vuMeterCh1Leds=document.querySelectorAll("#vu-meter-ch1 .led"),this.faderCh2=document.getElementById("fader-ch2"),this.vuMeterCh2Leds=document.querySelectorAll("#vu-meter-ch2 .led"),this.masterVuL=document.querySelectorAll("#master-vu-l .led"),this.masterVuR=document.querySelectorAll("#master-vu-r .led"),this.btnMixNow=document.getElementById("btn-mix-now"),this.btnPrev=document.getElementById("btn-prev"),this.btnNext=document.getElementById("btn-next"),this.btnMixerPlay=document.getElementById("btn-mixer-play"),this.btnMute=document.getElementById("btn-mute"),this.iconVol=document.getElementById("icon-vol"),this.iconMute=document.getElementById("icon-mute"),this.btnFullscreen=document.getElementById("btn-fullscreen"),this.crossfaderTrack=document.getElementById("crossfader-track"),this.crossfaderCap=document.getElementById("crossfader-cap"),this.btnAutoDj=document.getElementById("btn-auto-dj"),this.btnRecord=document.getElementById("btn-record"),this.btnSplit=document.getElementById("btn-split"),this.horizVuBars=document.querySelectorAll(".horiz-vu-bar"),this.radioModeConsole=document.getElementById("radio-mode-console"),this.djStation=document.querySelector(".hardware-dj-station"),this.mobileDeckTabs=document.getElementById("mobile-deck-tabs"),this.bottomUtilityBar=document.querySelector(".bottom-utility-bar"),this.radioTrackTitle=document.getElementById("radio-track-title"),this.radioTrackArtist=document.getElementById("radio-track-artist"),this.btnRadioPrev=document.getElementById("btn-radio-prev"),this.btnRadioPlay=document.getElementById("btn-radio-play"),this.btnRadioNext=document.getElementById("btn-radio-next"),this.radioWaveformCanvas=document.getElementById("radio-waveform-canvas"),this.radioWaveformWrap=document.getElementById("radio-waveform-wrap"),this.radioTimeCur=document.getElementById("radio-time-cur"),this.radioTimeTotal=document.getElementById("radio-time-total"),this.radioEqPreset=document.getElementById("radio-eq-preset"),this.btnRadioEqToggle=document.getElementById("btn-radio-eq-toggle"),this.radioHpSegs=document.querySelectorAll("#radio-hp-meter .r-seg"),this.radioMasterVuLSegs=document.querySelectorAll(".r-row-l .r-seg"),this.radioMasterVuRSegs=document.querySelectorAll(".r-row-r .r-seg"),this.waveform=new sm(t,this.deckAWaveWrap,this.deckBWaveWrap,this.deckACanvas,this.deckBCanvas,this.radioWaveformCanvas,this.radioWaveformWrap),this.jogWheel=new om(t,this.deckAJog,this.deckBJog,this.deckAJogBpm,this.deckBJogBpm,this.deckAJogPitch,this.deckBJogPitch,this.deckAPitch,this.deckBPitch,this.deckAPitchVal,this.deckBPitchVal,this.deckAPitchReset,this.deckBPitchReset,this.deckATempoPlus,this.deckATempoMinus,this.deckBTempoPlus,this.deckBTempoMinus),this.mobileMenu=new rm(t,e),this.initHardwareEvents(),this.initGenreControls(),this.initOfflineController()}initHardwareEvents(){const t=async D=>{D&&(D.preventDefault(),D.stopPropagation()),this.overlay&&(this.overlay.classList.add("hidden"),this.overlay.style.display="none");try{await this.audioEngine.start()}catch(x){console.warn("Audio start error:",x)}this.updatePlayState(!0)};this.btnStart&&(this.btnStart.addEventListener("click",t),this.btnStart.addEventListener("touchend",t)),this.overlay&&this.overlay.addEventListener("click",D=>{D.target===this.overlay&&t(D)}),this.deckAPlay&&this.deckAPlay.addEventListener("click",()=>{const D=this.audioEngine.togglePlayDeck("A");this.deckAPlay.classList.toggle("active-play",D),this.updatePlayState(D)}),this.deckACue&&this.deckACue.addEventListener("click",()=>{this.audioEngine.cueDeck("A"),this.deckAPlay&&this.deckAPlay.classList.remove("active-play"),this.updatePlayState(!1)}),this.deckAPitch&&this.deckAPitch.addEventListener("input",D=>{const x=parseFloat(D.target.value);this.audioEngine.setPitch("A",x);const v=`${x>=0?"+":""}${x.toFixed(1)}%`;this.deckAPitchVal&&(this.deckAPitchVal.textContent=v),this.deckAJogPitch&&(this.deckAJogPitch.textContent=v)}),this.deckAPitchReset&&this.deckAPitchReset.addEventListener("click",()=>{this.deckAPitch&&(this.deckAPitch.value=0),this.audioEngine.setPitch("A",0),this.deckAPitchVal&&(this.deckAPitchVal.textContent="+0.0%"),this.deckAJogPitch&&(this.deckAJogPitch.textContent="0.0%")}),this.deckATempoPlus&&this.deckATempoPlus.addEventListener("click",()=>{this.deckAPitch&&(this.deckAPitch.value=Math.min(8,parseFloat(this.deckAPitch.value)+.5),this.deckAPitch.dispatchEvent(new Event("input")))}),this.deckATempoMinus&&this.deckATempoMinus.addEventListener("click",()=>{this.deckAPitch&&(this.deckAPitch.value=Math.max(-8,parseFloat(this.deckAPitch.value)-.5),this.deckAPitch.dispatchEvent(new Event("input")))}),this.deckALoop4&&this.deckALoop4.addEventListener("click",()=>{const D=this.audioEngine.toggleLoop("A",4);this.deckALoop4.classList.toggle("active",D),this.deckALoop8&&this.deckALoop8.classList.remove("active")}),this.deckALoop8&&this.deckALoop8.addEventListener("click",()=>{const D=this.audioEngine.toggleLoop("A",8);this.deckALoop8.classList.toggle("active",D),this.deckALoop4&&this.deckALoop4.classList.remove("active")});const e=document.getElementById("deck-a-fx-type");e&&e.addEventListener("change",D=>this.audioEngine.setFXType("A",D.target.value)),this.deckAFxToggle&&this.deckAFxToggle.addEventListener("click",()=>{const D=!this.deckAFxToggle.classList.contains("active");this.deckAFxToggle.classList.toggle("active",D),this.audioEngine.setFXToggle("A",D)}),this.deckBPlay&&this.deckBPlay.addEventListener("click",()=>{const D=this.audioEngine.togglePlayDeck("B");this.deckBPlay.classList.toggle("active-play",D),this.updatePlayState(D)}),this.deckBCue&&this.deckBCue.addEventListener("click",()=>{this.audioEngine.cueDeck("B"),this.deckBPlay&&this.deckBPlay.classList.remove("active-play"),this.updatePlayState(!1)}),this.deckBPitch&&this.deckBPitch.addEventListener("input",D=>{const x=parseFloat(D.target.value);this.audioEngine.setPitch("B",x);const v=`${x>=0?"+":""}${x.toFixed(1)}%`;this.deckBPitchVal&&(this.deckBPitchVal.textContent=v),this.deckBJogPitch&&(this.deckBJogPitch.textContent=v)}),this.deckBPitchReset&&this.deckBPitchReset.addEventListener("click",()=>{this.deckBPitch&&(this.deckBPitch.value=0),this.audioEngine.setPitch("B",0),this.deckBPitchVal&&(this.deckBPitchVal.textContent="+0.0%"),this.deckBJogPitch&&(this.deckBJogPitch.textContent="0.0%")}),this.deckBTempoPlus&&this.deckBTempoPlus.addEventListener("click",()=>{this.deckBPitch&&(this.deckBPitch.value=Math.min(8,parseFloat(this.deckBPitch.value)+.5),this.deckBPitch.dispatchEvent(new Event("input")))}),this.deckBTempoMinus&&this.deckBTempoMinus.addEventListener("click",()=>{this.deckBPitch&&(this.deckBPitch.value=Math.max(-8,parseFloat(this.deckBPitch.value)-.5),this.deckBPitch.dispatchEvent(new Event("input")))}),this.deckBLoop4&&this.deckBLoop4.addEventListener("click",()=>{const D=this.audioEngine.toggleLoop("B",4);this.deckBLoop4.classList.toggle("active",D),this.deckBLoop8&&this.deckBLoop8.classList.remove("active")}),this.deckBLoop8&&this.deckBLoop8.addEventListener("click",()=>{const D=this.audioEngine.toggleLoop("B",8);this.deckBLoop8.classList.toggle("active",D),this.deckBLoop4&&this.deckBLoop4.classList.remove("active")});const n=document.getElementById("deck-b-fx-type");n&&n.addEventListener("change",D=>this.audioEngine.setFXType("B",D.target.value)),this.deckBFxToggle&&this.deckBFxToggle.addEventListener("click",()=>{const D=!this.deckBFxToggle.classList.contains("active");this.deckBFxToggle.classList.toggle("active",D),this.audioEngine.setFXToggle("B",D)}),this.faderCh1&&this.faderCh1.addEventListener("input",D=>this.audioEngine.setChannelGain("A",parseFloat(D.target.value))),this.faderCh2&&this.faderCh2.addEventListener("input",D=>this.audioEngine.setChannelGain("B",parseFloat(D.target.value))),this.btnMixNow&&this.btnMixNow.addEventListener("click",()=>this.audioEngine.triggerDJCrossfade()),this.btnNext&&this.btnNext.addEventListener("click",()=>this.audioEngine.skipNext()),this.btnPrev&&this.btnPrev.addEventListener("click",()=>this.audioEngine.skipPrev()),this.btnMixerPlay&&this.btnMixerPlay.addEventListener("click",()=>{const D=this.audioEngine.togglePlay();this.updatePlayState(D)}),this.btnMute&&this.btnMute.addEventListener("click",()=>{const D=this.audioEngine.toggleMute();this.updateVolumeIcons(D)}),this.btnFullscreen&&this.btnFullscreen.addEventListener("click",()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen().catch(()=>{})});const s=document.getElementById("btn-cf-ch1"),o=document.getElementById("btn-cf-ch2");s&&s.addEventListener("click",()=>{this.audioEngine.crossfadeToDeck("A",5)}),o&&o.addEventListener("click",()=>{this.audioEngine.crossfadeToDeck("B",5)}),this.crossfaderTrack&&this.crossfaderTrack.addEventListener("click",D=>{const x=this.crossfaderTrack.getBoundingClientRect(),v=D.clientX-x.left,F=Math.max(0,Math.min(1,v/x.width));F<.35?this.audioEngine.crossfadeToDeck("A",4):F>.65?this.audioEngine.crossfadeToDeck("B",4):this.audioEngine.setCrossfader(F)}),this.setMode=D=>{const x=document.getElementById("m-btn-mode-dj"),v=document.getElementById("m-btn-mode-radio");D==="radio"?(this.audioEngine.setMixMode("radio"),this.btnModeRadio&&this.btnModeRadio.classList.add("active"),this.btnModeDj&&this.btnModeDj.classList.remove("active"),v&&v.classList.add("active"),x&&x.classList.remove("active"),document.body.classList.add("mode-radio"),document.body.classList.remove("mode-dj"),this.djStation&&this.djStation.classList.add("hidden"),this.mobileDeckTabs&&(this.mobileDeckTabs.style.display="none"),this.bottomUtilityBar&&this.bottomUtilityBar.classList.add("hidden"),this.radioModeConsole&&this.radioModeConsole.classList.remove("hidden"),this.transitionBanner&&this.transitionBanner.classList.add("hidden")):(this.audioEngine.setMixMode("dj"),this.btnModeDj&&this.btnModeDj.classList.add("active"),this.btnModeRadio&&this.btnModeRadio.classList.remove("active"),x&&x.classList.add("active"),v&&v.classList.remove("active"),document.body.classList.add("mode-dj"),document.body.classList.remove("mode-radio"),this.djStation&&this.djStation.classList.remove("hidden"),this.mobileDeckTabs&&(this.mobileDeckTabs.style.display=""),this.bottomUtilityBar&&this.bottomUtilityBar.classList.remove("hidden"),this.radioModeConsole&&this.radioModeConsole.classList.add("hidden"))},window.innerWidth<=820||/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)?this.setMode("radio"):this.setMode("dj"),this.btnModeDj&&this.btnModeRadio&&(this.btnModeDj.addEventListener("click",()=>this.setMode("dj")),this.btnModeRadio.addEventListener("click",()=>this.setMode("radio"))),this.btnRadioPlay&&this.btnRadioPlay.addEventListener("click",()=>{const D=this.audioEngine.togglePlay();this.updatePlayState(D)}),this.btnRadioPrev&&this.btnRadioPrev.addEventListener("click",()=>this.audioEngine.skipPrev()),this.btnRadioNext&&this.btnRadioNext.addEventListener("click",()=>this.audioEngine.skipNext()),this.radioEqPreset&&this.radioEqPreset.addEventListener("change",D=>{this.audioEngine.setEQPreset(D.target.value)}),this.btnRadioEqToggle&&this.radioEqPreset&&this.btnRadioEqToggle.addEventListener("click",()=>{const D=["flat","bass","club","vocal","electronic"],v=(D.indexOf(this.radioEqPreset.value)+1)%D.length;this.radioEqPreset.value=D[v],this.audioEngine.setEQPreset(D[v])}),this.radioWaveformWrap&&this.radioWaveformWrap.addEventListener("click",D=>{const x=this.radioWaveformWrap.getBoundingClientRect(),v=Math.max(0,Math.min(1,(D.clientX-x.left)/x.width)),F=this.audioEngine.getActiveAudio();F&&F.duration&&(F.currentTime=v*F.duration)}),this.camButtons.forEach(D=>{D.addEventListener("click",()=>{this.camButtons.forEach(x=>x.classList.remove("active")),D.classList.add("active"),this.djScene.setCameraPreset(D.getAttribute("data-cam"))})}),this.btnQueueToggle&&this.queueDrawer&&this.btnQueueToggle.addEventListener("click",()=>this.queueDrawer.classList.toggle("hidden")),this.queueCloseBtn&&this.queueDrawer&&this.queueCloseBtn.addEventListener("click",()=>this.queueDrawer.classList.add("hidden")),this.lightingModal=document.getElementById("lighting-modal"),this.btnLightsToggle=document.getElementById("btn-lights-toggle"),this.btnLightsClose=document.getElementById("btn-lights-close"),this.btnSettingsOpen=document.getElementById("btn-settings-open"),this.btnRadioSettings=document.getElementById("btn-radio-settings");const a=()=>{this.lightingModal&&this.lightingModal.classList.remove("hidden")},c=()=>{this.lightingModal&&this.lightingModal.classList.add("hidden")};this.btnLightsToggle&&this.btnLightsToggle.addEventListener("click",a),this.btnSettingsOpen&&this.btnSettingsOpen.addEventListener("click",a),this.btnRadioSettings&&this.btnRadioSettings.addEventListener("click",a),this.btnLightsClose&&this.btnLightsClose.addEventListener("click",c),this.lightingModal&&this.lightingModal.addEventListener("click",D=>{D.target===this.lightingModal&&c()});const l=document.querySelectorAll(".l-theme-btn");l.forEach(D=>{D.addEventListener("click",()=>{l.forEach(v=>v.classList.remove("active")),D.classList.add("active");const x=D.getAttribute("data-theme");this.djScene.setTheme(x)})});const h=document.getElementById("toggle-strobe");h&&h.addEventListener("change",D=>{this.djScene.lighting.setStrobeEnabled(D.target.checked)});const d=document.getElementById("toggle-lasers");d&&d.addEventListener("change",D=>{this.djScene.lighting.setLasersEnabled(D.target.checked)});const f=document.getElementById("toggle-fog");f&&f.addEventListener("change",D=>{this.djScene.lighting.setFogEnabled(D.target.checked)});const p=document.getElementById("slider-light-intensity"),g=document.getElementById("val-light-intensity");p&&g&&p.addEventListener("input",D=>{const x=parseFloat(D.target.value);g.textContent=`${Math.round(x*100)}%`,this.djScene.lighting.setIntensityMultiplier(x)});const _=document.getElementById("slider-laser-speed"),m=document.getElementById("val-laser-speed");_&&m&&_.addEventListener("input",D=>{const x=parseFloat(D.target.value);m.textContent=`${x.toFixed(1)}x`,this.djScene.lighting.setLaserSpeed(x)});const u=document.querySelectorAll(".m-tab-btn"),w=document.getElementById("deck-a-unit"),S=document.getElementById("djm-mixer"),M=document.getElementById("deck-b-unit");u.forEach(D=>{D.addEventListener("click",()=>{u.forEach(v=>v.className="m-tab-btn");const x=D.getAttribute("data-tab");x==="deck-a"?(D.classList.add("active-tab-a"),w&&w.classList.add("m-active-panel"),S&&S.classList.remove("m-active-panel"),M&&M.classList.remove("m-active-panel")):x==="mixer"?(D.classList.add("active-tab-mixer"),w&&w.classList.remove("m-active-panel"),S&&S.classList.add("m-active-panel"),M&&M.classList.remove("m-active-panel")):x==="deck-b"&&(D.classList.add("active-tab-b"),w&&w.classList.remove("m-active-panel"),S&&S.classList.remove("m-active-panel"),M&&M.classList.add("m-active-panel"))})});for(let D=1;D<=4;D++){const x=document.getElementById(`deck-a-pad-${D}`);x&&x.addEventListener("click",F=>{this.audioEngine.triggerHotCue("A",D-1,F.shiftKey)&&(x.classList.add("active"),x.style.transform="scale(0.92)",setTimeout(()=>{x.style.transform=""},120))});const v=document.getElementById(`deck-b-pad-${D}`);v&&v.addEventListener("click",F=>{this.audioEngine.triggerHotCue("B",D-1,F.shiftKey)&&(v.classList.add("active"),v.style.transform="scale(0.92)",setTimeout(()=>{v.style.transform=""},120))})}const P=document.getElementById("btn-auto-dj");P&&P.addEventListener("click",()=>{const D=this.audioEngine.toggleAutoDj();P.classList.toggle("active",D)}),window.addEventListener("keydown",D=>{var x;if(!["INPUT","TEXTAREA","SELECT"].includes((x=document.activeElement)==null?void 0:x.tagName)){if(D.code==="Space"){D.preventDefault();const v=this.audioEngine.togglePlay();this.updatePlayState(v)}else if(D.code==="Escape"){this.queueDrawer&&this.queueDrawer.classList.add("hidden"),this.lightingModal&&this.lightingModal.classList.add("hidden");const v=document.getElementById("genre-modal");v&&v.classList.add("hidden");const F=document.getElementById("dj-auth-modal");F&&F.classList.add("hidden");const K=document.getElementById("about-modal");K&&K.classList.add("hidden");const nt=document.getElementById("mobile-menu-drawer"),Z=document.getElementById("mobile-menu-backdrop");nt&&nt.classList.add("hidden"),Z&&Z.classList.add("hidden")}}});const T=document.getElementById("dj-auth-modal"),C=document.getElementById("btn-dj-auth-close"),R=document.getElementById("btn-dj-enjoy"),E=document.getElementById("input-dj-key"),y=document.getElementById("btn-submit-dj-key"),L=document.getElementById("dj-auth-error"),O=document.getElementById("btn-dj-lang-ru"),z=document.getElementById("btn-dj-lang-en"),H={ru:{title:"JMF RESIDENT DJ BOOTH",heading:"ДОСТУП К ПУЛЬТУ ОГРАНИЧЕН",desc:"Сейчас за пультом играют резиденты <strong>JMF Radio</strong>.<br><br>Чтобы встать за вертушки, управлять треками эфира или заказать свой сет — обратитесь к <strong>администратору клуба</strong> за персональным DJ-ключом.",label:"ЕСТЬ DJ-КЛЮЧ ДОСТУПА?",placeholder:"Введите ключ...",submit:"Встать за пульт",enjoy:"Наслаждаться музыкой и атмосферой",success:"DJ-ключ сохранён! Пробуем войти за пульт..."},en:{title:"JMF RESIDENT DJ BOOTH",heading:"DJ BOOTH ACCESS RESTRICTED",desc:"Resident DJs are currently performing live on <strong>JMF Radio</strong>.<br><br>To take over the decks, control the broadcast, or request a set — please contact the <strong>club administrator</strong> for a personal DJ access key.",label:"HAVE A DJ ACCESS KEY?",placeholder:"Enter access key...",submit:"Take the Decks",enjoy:"Enjoy the music & club vibes",success:"DJ Key saved! Taking over the decks..."}};let $=localStorage.getItem("jmf_ui_lang")||"en";const q=D=>{$=D,localStorage.setItem("jmf_ui_lang",D);const x=H[D]||H.en,v=document.getElementById("dj-auth-title"),F=document.getElementById("dj-auth-heading"),K=document.getElementById("dj-auth-desc"),nt=document.getElementById("dj-auth-label"),Z=document.getElementById("dj-auth-enjoy-text");v&&(v.textContent=x.title),F&&(F.textContent=x.heading),K&&(K.innerHTML=x.desc),nt&&(nt.textContent=x.label),E&&(E.placeholder=x.placeholder),y&&(y.textContent=x.submit),Z&&(Z.textContent=x.enjoy),O&&O.classList.toggle("active",D==="ru"),z&&z.classList.toggle("active",D==="en")};if(O&&O.addEventListener("click",()=>q("ru")),z&&z.addEventListener("click",()=>q("en")),q($),this.showDjAuthModal=()=>{T&&(q($),T.classList.remove("hidden"),L&&L.classList.add("hidden"),E&&(E.value="",E.focus()))},C&&T&&C.addEventListener("click",()=>T.classList.add("hidden")),R&&T&&R.addEventListener("click",()=>T.classList.add("hidden")),y&&E){const D=async()=>{const x=E.value.trim();if(!x)return;localStorage.setItem("jmf_dj_key",x);const v=H[$]||H.ru;L&&(L.classList.remove("hidden"),L.style.color="#00ff88",L.textContent=v.success),setTimeout(()=>{T&&T.classList.add("hidden"),this.audioEngine.skipNext()},600)};y.addEventListener("click",D),E.addEventListener("keydown",x=>{x.key==="Enter"&&D()})}this.audioEngine.onAuthRequired=()=>{this.showDjAuthModal()};const Q=document.getElementById("about-modal"),G=document.getElementById("btn-about-toggle"),et=document.getElementById("m-btn-about-open"),st=document.getElementById("btn-about-close"),dt=document.getElementById("btn-about-lang-ru"),Lt=document.getElementById("btn-about-lang-en"),zt={ru:{title:"О ПРОЕКТЕ JMF RADIO",tagline:"Интерактивная 3D киберпанк-станция нового поколения и платформа онлайн-вещания на базе Web Audio API.",storyHeading:"ИСТОРИЯ И КОНЦЕПЦИЯ",storyText:"JMF Radio зародилось как ранний аудио-эксперимент на GitHub и выросло в атмосферный 3D киберпанк-клуб. Объединяя процедурный мир на Three.js, реалистичную эмуляцию диджейских дек Pioneer CDJ-3000 / микшера DJM-900 и интеллектуальный AutoDJ-движок с DSP-фильтрами в реальном времени, JMF Radio обеспечивает непрерывный электронный эфир 24/7 прямо в браузере.",creatorHeading:"АВТОР И МУЗЫКАЛЬНЫЕ РЕСУРСЫ",scDesc:"Оригинальные треки, живые сеты и миксы",bcDesc:"Дискография, релизы и Lossless аудио",ghEarlyDesc:"Истоки проекта и ранние архивы на GitHub",ghStationDesc:"Исходный код 3D радио и дорожная карта",techHeading:"КЛЮЧЕВЫЕ ТЕХНОЛОГИИ",legalHeading:"ПРАВОВАЯ ИНФОРМАЦИЯ И DMCA",legalText:"JMF Radio — некоммерческий экспериментальный веб-арт проект, созданный в образовательных, культурных и промо-целях.<br><br>Все права на музыкальные произведения, ремиксы и фонограммы принадлежат их законным авторам, исполнителям и лейблам. JMF Radio не продает треки и не взимает плату за прослушивание.<br><br><strong>Правообладателям и авторам:</strong> Если вы являетесь автором или правообладателем и хотите удалить свой трек из ротации, либо хотите отправить свои оригинальные треки для ротации в эфире — свяжитесь с нами через GitHub или контакты администратора."},en:{title:"ABOUT JMF RADIO",tagline:"Next-generation interactive 3D cyberpunk nightclub & real-time Web Audio broadcasting platform.",storyHeading:"HISTORY & CONCEPT",storyText:"JMF Radio began as an early experimental audio project on GitHub and has evolved into an immersive cyberpunk nightclub experience. Combining a procedural 3D world built with Three.js, realistic Pioneer CDJ-3000/DJM-900 hardware emulation, and an intelligent AutoDJ engine with real-time DSP filters, JMF Radio delivers continuous 24/7 electronic music streaming directly in your web browser.",creatorHeading:"CREATOR & MUSIC CHANNELS",scDesc:"Original tracks, live sets & mixes",bcDesc:"Discography, releases & lossless audio",ghEarlyDesc:"Original roots & GitHub archives",ghStationDesc:"Full 3D station source code & roadmap",techHeading:"🛠️ CORE TECHNOLOGIES",legalHeading:"⚖️ LEGAL DISCLAIMER & DMCA NOTICE",legalText:"JMF Radio is an experimental, non-commercial web audio art & cultural project created for educational, developmental, and promotional purposes.<br><br>All musical works, remixes, and sound recordings remain the intellectual property of their respective artists, composers, and record labels. JMF Radio does not sell audio files or charge listeners for streaming.<br><br><strong>For Artists & Copyright Holders:</strong> If you are a copyright owner and wish to have your music removed from the rotation, or if you would like to submit your original tracks for 24/7 broadcast promotion, please reach out via GitHub or contact the administrator."}},Y=D=>{const x=zt[D]||zt.en,v=document.getElementById("about-modal-title"),F=document.getElementById("about-tagline"),K=document.getElementById("about-story-heading"),nt=document.getElementById("about-story-text"),Z=document.getElementById("about-creator-heading"),xt=document.getElementById("about-sc-desc"),lt=document.getElementById("about-bc-desc"),pt=document.getElementById("about-gh-early-desc"),Yt=document.getElementById("about-gh-station-desc"),rt=document.getElementById("about-tech-heading"),vt=document.getElementById("about-legal-heading"),It=document.getElementById("about-legal-text");v&&(v.textContent=x.title),F&&(F.textContent=x.tagline),K&&(K.textContent=x.storyHeading),nt&&(nt.textContent=x.storyText),Z&&(Z.textContent=x.creatorHeading),xt&&(xt.textContent=x.scDesc),lt&&(lt.textContent=x.bcDesc),pt&&(pt.textContent=x.ghEarlyDesc),Yt&&(Yt.textContent=x.ghStationDesc),rt&&(rt.textContent=x.techHeading),vt&&(vt.textContent=x.legalHeading),It&&(It.innerHTML=x.legalText),dt&&dt.classList.toggle("active",D==="ru"),Lt&&Lt.classList.toggle("active",D==="en")};dt&&dt.addEventListener("click",()=>Y("ru")),Lt&&Lt.addEventListener("click",()=>Y("en"));const j=()=>{Q&&(Y($),Q.classList.remove("hidden"))};G&&G.addEventListener("click",j),et&&et.addEventListener("click",()=>{const D=document.getElementById("mobile-menu-drawer"),x=document.getElementById("mobile-menu-backdrop");D&&D.classList.add("hidden"),x&&x.classList.add("hidden"),j()}),st&&Q&&st.addEventListener("click",()=>Q.classList.add("hidden"));const ot=document.getElementById("btn-radio-eq-toggle"),tt=document.getElementById("radio-eq-popover"),ut=document.getElementById("radio-eq-val"),St=document.querySelectorAll("#radio-eq-popover .popover-opt"),Bt=document.querySelectorAll("#m-eq-chips-group .m-genre-chip"),Dt=document.getElementById("btn-deck-a-fx-toggle"),Pt=document.getElementById("deck-a-fx-popover"),jt=document.getElementById("deck-a-fx-val"),B=document.querySelectorAll("#deck-a-fx-popover .popover-opt"),Qt=document.getElementById("btn-deck-b-fx-toggle"),wt=document.getElementById("deck-b-fx-popover"),Ut=document.getElementById("deck-b-fx-val"),Et=document.querySelectorAll("#deck-b-fx-popover .popover-opt"),te=D=>{this.audioEngine.setEQPreset(D);const x={flat:"FLAT",bass:"BASS BOOST",club:"CLUB PUNCH",vocal:"VOCAL",electronic:"ELECTRONIC"};ut&&(ut.textContent=`EQ: ${x[D]||D.toUpperCase()}`),St.forEach(v=>{v.classList.toggle("active",v.getAttribute("data-eq")===D)}),Bt.forEach(v=>{v.classList.toggle("active",v.getAttribute("data-eq")===D)})};ot&&tt&&(ot.addEventListener("click",D=>{D.stopPropagation();const x=tt.classList.contains("hidden");Pt&&Pt.classList.add("hidden"),wt&&wt.classList.add("hidden"),tt.classList.toggle("hidden",!x)}),St.forEach(D=>{D.addEventListener("click",x=>{x.stopPropagation();const v=D.getAttribute("data-eq");te(v),tt.classList.add("hidden")})})),Bt.forEach(D=>{D.addEventListener("click",()=>{const x=D.getAttribute("data-eq");te(x)})}),Dt&&Pt&&(Dt.addEventListener("click",D=>{D.stopPropagation();const x=Pt.classList.contains("hidden");tt&&tt.classList.add("hidden"),wt&&wt.classList.add("hidden"),Pt.classList.toggle("hidden",!x)}),B.forEach(D=>{D.addEventListener("click",x=>{x.stopPropagation();const v=D.getAttribute("data-fx");this.audioEngine.setFXType("A",v),jt&&(jt.textContent=v.toUpperCase()),B.forEach(F=>F.classList.toggle("active",F===D)),Pt.classList.add("hidden")})})),Qt&&wt&&(Qt.addEventListener("click",D=>{D.stopPropagation();const x=wt.classList.contains("hidden");tt&&tt.classList.add("hidden"),Pt&&Pt.classList.add("hidden"),wt.classList.toggle("hidden",!x)}),Et.forEach(D=>{D.addEventListener("click",x=>{x.stopPropagation();const v=D.getAttribute("data-fx");this.audioEngine.setFXType("B",v),Ut&&(Ut.textContent=v.toUpperCase()),Et.forEach(F=>F.classList.toggle("active",F===D)),wt.classList.add("hidden")})})),document.addEventListener("click",D=>{tt&&!tt.contains(D.target)&&!(ot!=null&&ot.contains(D.target))&&tt.classList.add("hidden"),Pt&&!Pt.contains(D.target)&&!(Dt!=null&&Dt.contains(D.target))&&Pt.classList.add("hidden"),wt&&!wt.contains(D.target)&&!(Qt!=null&&Qt.contains(D.target))&&wt.classList.add("hidden")})}updatePlayState(t){t?(this.waveIndicator&&this.waveIndicator.classList.add("wave-playing"),this.btnRadioPlay&&(this.btnRadioPlay.classList.add("active-play"),this.btnRadioPlay.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>')):(this.waveIndicator&&this.waveIndicator.classList.remove("wave-playing"),this.btnRadioPlay&&(this.btnRadioPlay.classList.remove("active-play"),this.btnRadioPlay.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>'))}updateVolumeIcons(t){t?(this.iconVol&&this.iconVol.classList.add("hidden"),this.iconMute&&this.iconMute.classList.remove("hidden")):(this.iconVol&&this.iconVol.classList.remove("hidden"),this.iconMute&&this.iconMute.classList.add("hidden"))}formatTime(t){if(isNaN(t)||t<0)return"0:00";const e=Math.floor(t/60),n=Math.floor(t%60);return`${e}:${n.toString().padStart(2,"0")}`}initOfflineController(){this.offlineBanner=document.getElementById("offline-banner"),this.offlineMiniPill=document.getElementById("offline-mini-pill"),this.offlineMiniText=document.getElementById("offline-mini-text"),this.btnOfflineRetry=document.getElementById("btn-offline-retry"),this.offlineSpinIcon=document.getElementById("offline-spin-icon"),this.offlineCountdown=document.getElementById("offline-countdown"),this.btnOfflineAmbient=document.getElementById("btn-offline-ambient"),this.onlineToast=document.getElementById("online-toast"),this.onlineToastText=document.getElementById("online-toast-text"),this.btnOfflineLangRu=document.getElementById("btn-offline-lang-ru"),this.btnOfflineLangEn=document.getElementById("btn-offline-lang-en"),this.stationOnAirBadge=document.getElementById("station-on-air-badge"),this.stationOnAirText=document.getElementById("station-on-air-text"),this.mStationOnAirBadge=document.getElementById("m-station-on-air-badge"),this.mStationOnAirText=document.getElementById("m-station-on-air-text"),this.startOfflineBadge=document.getElementById("start-offline-badge"),this.startOfflineBadgeText=document.getElementById("start-offline-badge-text"),this.startOverlayDesc=document.getElementById("start-overlay-desc"),this.startStreamBtnText=document.getElementById("start-stream-btn-text"),this.offlineDict={ru:{statusTag:"РАДИО НЕ В СЕТИ",tunnelTag:"NGROK / СЕРВЕР ВЫКЛЮЧЕН",heading:"ТРАНСЛЯЦИЯ ВРЕМЕННО НЕДОСТУПНА",desc:"Хост-сервер или ngrok-туннель сейчас выключен. Вы можете осматривать 3D-клуб в режиме ожидания. Система автоматически проверяет подключение.",retryBtn:"ПЕРЕПОДКЛЮЧИТЬСЯ",timerLabel:"Повтор через:",ambientBtn:"3D Стендбай",miniPrefix:"РАДИО НЕ В СЕТИ • ПОВТОР",toast:"СТАНЦИЯ СНОВА В СЕТИ! СВЯЗЬ ВОССТАНОВЛЕНА",offAir:"OFF AIR",onAir:"ON AIR",startOfflineBadge:"СТАНЦИЯ НЕ В СЕТИ // СТЕНДБАЙ",startOnlineDesc:'Нажмите "ENTER CLUB", чтобы запустить прямой эфир и погрузиться в атмосферу клуба',startOfflineDesc:"Трансляция временно оффлайн. Вы можете войти в 3D-клуб в режиме ожидания"},en:{statusTag:"STATION OFFLINE",tunnelTag:"NGROK / STREAM DISCONNECTED",heading:"RADIO BROADCAST UNAVAILABLE",desc:"The host server or ngrok tunnel is currently offline. You can explore the 3D nightclub in standby mode while we auto-reconnect.",retryBtn:"RETRY CONNECTION",timerLabel:"Auto-reconnect in:",ambientBtn:"3D Venue Standby",miniPrefix:"RADIO OFFLINE • RETRYING",toast:"STATION BACK ONLINE! CONNECTED",offAir:"OFF AIR",onAir:"ON AIR",startOfflineBadge:"STREAM OFFLINE // STANDBY MODE",startOnlineDesc:'Click "ENTER CLUB" to activate live audio stream and start the DJ session',startOfflineDesc:"Broadcast is currently offline. You can enter the 3D nightclub in standby mode"}},this.offlineLang=localStorage.getItem("jmf_ui_lang")||"en",this.isOfflineMinimized=!1,this.offlineCountdownSec=8,this.offlineCountdownInterval=null,this.toastTimer=null,this.updateOfflineLang(this.offlineLang),this.btnOfflineLangRu&&this.btnOfflineLangRu.addEventListener("click",()=>this.updateOfflineLang("ru")),this.btnOfflineLangEn&&this.btnOfflineLangEn.addEventListener("click",()=>this.updateOfflineLang("en")),this.btnOfflineRetry&&this.btnOfflineRetry.addEventListener("click",()=>this.triggerManualRetry()),this.btnOfflineAmbient&&this.btnOfflineAmbient.addEventListener("click",()=>{this.isOfflineMinimized=!0,this.offlineBanner&&this.offlineBanner.classList.add("hidden"),this.offlineMiniPill&&this.offlineMiniPill.classList.remove("hidden")}),this.offlineMiniPill&&this.offlineMiniPill.addEventListener("click",()=>{this.isOfflineMinimized=!1,this.offlineMiniPill&&this.offlineMiniPill.classList.add("hidden"),this.offlineBanner&&this.offlineBanner.classList.remove("hidden")}),this.audioEngine.onConnectionChange=(t,e)=>{this.handleConnectionChange(t,e)},this.audioEngine.isOnline===!1&&this.handleConnectionChange(!1)}updateOfflineLang(t){this.offlineLang=t,localStorage.setItem("jmf_ui_lang",t);const e=this.offlineDict[t]||this.offlineDict.en,n=document.getElementById("offline-status-text"),s=document.getElementById("offline-tunnel-text"),o=document.getElementById("offline-heading"),r=document.getElementById("offline-desc"),a=document.getElementById("offline-retry-text"),c=document.getElementById("offline-timer-label"),l=document.getElementById("offline-ambient-text");n&&(n.textContent=e.statusTag),s&&(s.textContent=e.tunnelTag),o&&(o.textContent=e.heading),r&&(r.textContent=e.desc),a&&(a.textContent=e.retryBtn),c&&(c.textContent=e.timerLabel),l&&(l.textContent=e.ambientBtn),this.onlineToastText&&(this.onlineToastText.textContent=e.toast),this.startOfflineBadgeText&&(this.startOfflineBadgeText.textContent=e.startOfflineBadge),this.startOverlayDesc&&(this.startOverlayDesc.textContent=this.audioEngine.isOnline?e.startOnlineDesc:e.startOfflineDesc),this.btnOfflineLangRu&&this.btnOfflineLangRu.classList.toggle("active",t==="ru"),this.btnOfflineLangEn&&this.btnOfflineLangEn.classList.toggle("active",t==="en"),this.updateOfflineCountdownText()}updateOfflineCountdownText(){const t=this.offlineDict[this.offlineLang]||this.offlineDict.en;this.offlineCountdown&&(this.offlineCountdown.textContent=`${this.offlineCountdownSec}s`),this.offlineMiniText&&(this.offlineMiniText.textContent=`${t.miniPrefix} (${this.offlineCountdownSec}s)`)}startOfflineCountdown(){this.stopOfflineCountdown(),this.offlineCountdownSec=8,this.updateOfflineCountdownText(),this.offlineCountdownInterval=setInterval(()=>{this.offlineCountdownSec--,this.updateOfflineCountdownText(),this.offlineCountdownSec<=0&&this.triggerManualRetry()},1e3)}stopOfflineCountdown(){this.offlineCountdownInterval&&(clearInterval(this.offlineCountdownInterval),this.offlineCountdownInterval=null)}async triggerManualRetry(){this.offlineSpinIcon&&this.offlineSpinIcon.classList.add("spinning"),this.offlineCountdownSec=8,this.updateOfflineCountdownText();try{await this.audioEngine.checkConnection()&&this.handleConnectionChange(!0)}catch(t){console.warn("Retry connection error:",t)}finally{setTimeout(()=>{this.offlineSpinIcon&&this.offlineSpinIcon.classList.remove("spinning")},600)}}handleConnectionChange(t,e=null){const n=this.offlineDict[this.offlineLang]||this.offlineDict.en;t?(this.stopOfflineCountdown(),this.offlineBanner&&this.offlineBanner.classList.add("hidden"),this.offlineMiniPill&&this.offlineMiniPill.classList.add("hidden"),this.stationOnAirBadge&&this.stationOnAirBadge.classList.remove("is-offline"),this.stationOnAirText&&(this.stationOnAirText.textContent=n.onAir),this.mStationOnAirBadge&&this.mStationOnAirBadge.classList.remove("is-offline"),this.mStationOnAirText&&(this.mStationOnAirText.textContent=n.onAir),this.startOfflineBadge&&this.startOfflineBadge.classList.add("hidden"),this.startOverlayDesc&&(this.startOverlayDesc.textContent=n.startOnlineDesc),this.onlineToast&&(this.onlineToast.classList.remove("hidden"),this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.onlineToast&&this.onlineToast.classList.add("hidden")},4e3))):(this.isOfflineMinimized?(this.offlineBanner&&this.offlineBanner.classList.add("hidden"),this.offlineMiniPill&&this.offlineMiniPill.classList.remove("hidden")):(this.offlineBanner&&this.offlineBanner.classList.remove("hidden"),this.offlineMiniPill&&this.offlineMiniPill.classList.add("hidden")),this.stationOnAirBadge&&this.stationOnAirBadge.classList.add("is-offline"),this.stationOnAirText&&(this.stationOnAirText.textContent=n.offAir),this.mStationOnAirBadge&&this.mStationOnAirBadge.classList.add("is-offline"),this.mStationOnAirText&&(this.mStationOnAirText.textContent=n.offAir),this.startOfflineBadge&&this.startOfflineBadge.classList.remove("hidden"),this.startOverlayDesc&&(this.startOverlayDesc.textContent=n.startOfflineDesc),this.startOfflineCountdown())}async initGenreControls(){this.btnGenresToggle=document.getElementById("btn-genres-toggle"),this.btnCenterGenres=document.getElementById("m-btn-center-genres"),this.genreModal=document.getElementById("genre-modal"),this.btnGenresClose=document.getElementById("btn-genres-close"),this.headerGenreIcon=document.getElementById("header-genre-icon"),this.headerGenreLabel=document.getElementById("header-genre-label"),this.mHeaderGenreLabel=document.getElementById("m-header-genre-label"),this.genreModalGrid=document.getElementById("genre-modal-grid"),this.queueGenreFilter=document.getElementById("queue-genre-filter");const t=c=>{switch(c){case"all":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>';case"techno":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';case"house":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>';case"bass":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 10v4"/><path d="M6 6v12"/><path d="M10 3v18"/><path d="M14 8v8"/><path d="M18 5v14"/><path d="M22 10v4"/></svg>';case"lofi":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';case"electro":return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>';default:return'<svg class="ui-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'}},e=c=>c?c.replace(/^[\p{Emoji}\p{Extended_Pictographic}\uFE0F\s]+/u,"").trim():"ALL STYLES",n=()=>{this.genreModal&&this.genreModal.classList.remove("hidden")},s=()=>{this.genreModal&&this.genreModal.classList.add("hidden")};this.btnGenresToggle&&this.btnGenresToggle.addEventListener("click",n),this.btnCenterGenres&&this.btnCenterGenres.addEventListener("click",n),this.btnGenresClose&&this.btnGenresClose.addEventListener("click",s),this.genreModal&&this.genreModal.addEventListener("click",c=>{c.target===this.genreModal&&s()});const o=c=>String(c??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),r=(c,l="#00f0ff")=>{const h=String(c??"").trim();return/^#[0-9a-fA-F]{3,8}$/.test(h)?h:l},a=c=>{if(c){const l=t(c.id),h=e(c.name);this.headerGenreIcon&&(this.headerGenreIcon.innerHTML=l),this.headerGenreLabel&&(this.headerGenreLabel.textContent=h),this.mHeaderGenreLabel&&(this.mHeaderGenreLabel.innerHTML=`${l} <span>${o(h)}</span>`)}};try{const{genres:c,activeGenre:l}=await this.audioEngine.fetchGenres();this.activeGenre=l||"all";const h=()=>{this.genreModalGrid&&c&&(this.genreModalGrid.innerHTML=c.map(f=>{const p=o(e(f.name)),g=t(f.id),_=o(f.id),m=r(f.color),u=Number(f.count)||0;return`
              <button class="genre-card-btn ${f.id===this.activeGenre?"active":""}" data-genre="${_}">
                <div class="genre-card-header">
                  <span class="genre-card-icon">${g}</span>
                  <span class="genre-card-count">${u} tracks</span>
                </div>
                <div class="genre-card-name" style="color: ${m};">${p}</div>
              </button>
            `}).join(""),this.genreModalGrid.querySelectorAll(".genre-card-btn").forEach(f=>{f.addEventListener("click",async()=>{const p=f.getAttribute("data-genre");this.activeGenre=p;const g=c.find(_=>_.id===p);a(g),h(),s(),await this.audioEngine.setGenre(p)})})),this.queueGenreFilter&&c&&(this.queueGenreFilter.innerHTML=c.map(f=>{const p=o(e(f.name).split(" ")[0]||"ALL"),g=t(f.id),_=o(f.id),m=r(f.color),u=Number(f.count)||0;return`
              <button class="q-filter-pill ${f.id===this.activeGenre?"active":""}" data-genre="${_}" style="--pill-color: ${m}">
                <span class="q-filter-inner">${g} <span>${p}</span></span>
                <span class="pill-badge">${u}</span>
              </button>
            `}).join(""),this.queueGenreFilter.querySelectorAll(".q-filter-pill").forEach(f=>{f.addEventListener("click",async()=>{const p=f.getAttribute("data-genre");this.activeGenre=p;const g=c.find(_=>_.id===p);a(g),h(),await this.audioEngine.setGenre(p)})}));const d=document.getElementById("m-genre-chips");d&&c&&(d.innerHTML=c.map(f=>{const p=o(e(f.name)),g=t(f.id),_=o(f.id),m=r(f.color);return`
              <button class="m-genre-chip ${f.id===this.activeGenre?"active":""}" data-genre="${_}">
                <span class="m-genre-chip-icon">${g}</span>
                <span class="m-genre-chip-name" style="color: ${m};">${p}</span>
              </button>
            `}).join(""),d.querySelectorAll(".m-genre-chip").forEach(f=>{f.addEventListener("click",async()=>{const p=f.getAttribute("data-genre");this.activeGenre=p;const g=c.find(_=>_.id===p);a(g),h(),await this.audioEngine.setGenre(p)})}))};h()}catch(c){console.warn("Error loading genres:",c)}}onTrackChanged(t,e,n){this.updateTrackInfo(t,this.audioEngine.nextTrack,e)}updateTrackInfo(t,e,n){if(!t)return;this.currentTrack=t,this.mobileMenu&&(this.mobileMenu.currentTrack=t);const s=this.audioEngine.activeDeck,o=document.getElementById("m-menu-track-title"),r=document.getElementById("m-menu-track-artist");if(o&&(o.textContent=t.title||"Unknown Track"),r){const a=t.genre?` • ${t.genre.name}`:"";r.textContent=(t.artist||"JMF Live Station")+a}if(this.radioTrackTitle&&(this.radioTrackTitle.textContent=t.title||"Unknown Track"),this.radioTrackArtist){const a=t.genre?` [${t.genre.name.split(" ")[0]}]`:"";this.radioTrackArtist.textContent=(t.artist||"JMF Radio 24/7")+a}if(s==="A"?(this.deckATitle&&(this.deckATitle.textContent=t.title||"Unknown Track"),this.deckAArtist&&(this.deckAArtist.textContent=t.artist||"JMF Radio"),this.deckAState&&(this.deckAState.textContent="ON AIR"),this.deckAPlay&&this.deckAPlay.classList.add("active-play"),this.waveform.waveformProfileA=this.waveform.generateWaveformProfile(t.title+(t.id||"a")),e&&(this.deckBTitle&&(this.deckBTitle.textContent=e.title||"Upcoming Track"),this.deckBArtist&&(this.deckBArtist.textContent=e.artist||"Next on Deck"),this.deckBState&&(this.deckBState.textContent="CUE / NEXT"),this.deckBPlay&&this.deckBPlay.classList.remove("active-play"),this.waveform.waveformProfileB=this.waveform.generateWaveformProfile(e.title+(e.id||"b")))):(this.deckBTitle&&(this.deckBTitle.textContent=t.title||"Unknown Track"),this.deckBArtist&&(this.deckBArtist.textContent=t.artist||"JMF Radio"),this.deckBState&&(this.deckBState.textContent="ON AIR"),this.deckBPlay&&this.deckBPlay.classList.add("active-play"),this.waveform.waveformProfileB=this.waveform.generateWaveformProfile(t.title+(t.id||"b")),e&&(this.deckATitle&&(this.deckATitle.textContent=e.title||"Upcoming Track"),this.deckAArtist&&(this.deckAArtist.textContent=e.artist||"Next on Deck"),this.deckAState&&(this.deckAState.textContent="CUE / NEXT"),this.deckAPlay&&this.deckAPlay.classList.remove("active-play"),this.waveform.waveformProfileA=this.waveform.generateWaveformProfile(e.title+(e.id||"a")))),n&&n.length>0&&this.queueList){const a=l=>String(l??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;"),c=l=>/^#[0-9a-fA-F]{3,8}$/.test(String(l??"").trim())?String(l).trim():"#00f0ff";this.queueList.innerHTML=n.map((l,h)=>{var p,g;const d=c((p=l.genre)==null?void 0:p.color),f=(g=l.genre)!=null&&g.name?a(String(l.genre.name).split(" ")[0]):"";return`
        <div class="queue-item" data-id="${a(l.id)}">
          <div class="queue-item-left">
            <div class="queue-item-title">${h+1}. ${a(l.title)}</div>
            <div class="queue-item-artist">${a(l.artist)}</div>
          </div>
          <div class="queue-item-right">
            ${l.genre?`<span class="q-genre-pill" style="color: ${d}; border-color: ${d}40;">${f}</span>`:""}
            <span class="q-bpm-pill">${a(l.bpm||128)} BPM</span>
          </div>
        </div>
      `}).join("")}this.transitionBanner&&this.transitionBanner.classList.add("hidden")}onTransition(t,e,n,s){this.transitionTimer&&clearTimeout(this.transitionTimer),t&&s?(this.transitionText&&(this.transitionText.textContent=`DJ MIXING: DECK ${e} ➔ DECK ${n} ("${s.title.substring(0,24)}...")`),this.transitionBanner&&this.transitionBanner.classList.remove("hidden"),n==="B"?(this.deckBState&&(this.deckBState.textContent="MIXING IN"),this.deckBPlay&&this.deckBPlay.classList.add("active-play")):n==="A"&&(this.deckAState&&(this.deckAState.textContent="MIXING IN"),this.deckAPlay&&this.deckAPlay.classList.add("active-play")),this.transitionTimer=setTimeout(()=>{this.transitionBanner&&this.transitionBanner.classList.add("hidden")},3500)):this.transitionBanner&&this.transitionBanner.classList.add("hidden")}updateProgress(t,e,n){const s=this.audioEngine.activeDeck,o=this.audioEngine.isPlaying,r=this.audioEngine.isCrossfading,a=Math.max(0,e-t),c=e>0?Math.min(1,t/e):0;if(this.radioTimeCur&&(this.radioTimeCur.textContent=this.formatTime(t)),this.radioTimeTotal&&(this.radioTimeTotal.textContent=this.formatTime(e)),this.radioWaveformCanvas&&this.waveform.drawWaveform(this.radioWaveformCanvas,this.waveform.waveformProfileA,c,"A",n),n&&o?(this.updateSegmentedLEDs(this.radioHpSegs,n.volume*.85),this.updateSegmentedLEDs(this.radioMasterVuLSegs,n.volume*1.1+n.bass*.3),this.updateSegmentedLEDs(this.radioMasterVuRSegs,n.volume*1.1+n.treble*.3)):(this.updateSegmentedLEDs(this.radioHpSegs,0),this.updateSegmentedLEDs(this.radioMasterVuLSegs,0),this.updateSegmentedLEDs(this.radioMasterVuRSegs,0)),s==="A")if(this.waveform.drawWaveform(this.deckACanvas,this.waveform.waveformProfileA,c,"A",n),this.deckATimeCur&&(this.deckATimeCur.textContent=this.formatTime(t)),this.deckATimeRem&&(this.deckATimeRem.textContent=`-${this.formatTime(a)}`),!r)this.waveform.drawWaveform(this.deckBCanvas,this.waveform.waveformProfileB,0,"B",null),this.deckBTimeCur&&(this.deckBTimeCur.textContent="0:00"),this.deckBTimeRem&&(this.deckBTimeRem.textContent="READY");else{const l=this.audioEngine.audioB,h=l.currentTime||0,d=l.duration||180,f=d>0?Math.min(1,h/d):0;this.waveform.drawWaveform(this.deckBCanvas,this.waveform.waveformProfileB,f,"B",n),this.deckBTimeCur&&(this.deckBTimeCur.textContent=this.formatTime(h)),this.deckBTimeRem&&(this.deckBTimeRem.textContent=`-${this.formatTime(Math.max(0,d-h))}`)}else if(this.waveform.drawWaveform(this.deckBCanvas,this.waveform.waveformProfileB,c,"B",n),this.deckBTimeCur&&(this.deckBTimeCur.textContent=this.formatTime(t)),this.deckBTimeRem&&(this.deckBTimeRem.textContent=`-${this.formatTime(a)}`),!r)this.waveform.drawWaveform(this.deckACanvas,this.waveform.waveformProfileA,0,"A",null),this.deckATimeCur&&(this.deckATimeCur.textContent="0:00"),this.deckATimeRem&&(this.deckATimeRem.textContent="READY");else{const l=this.audioEngine.audioA,h=l.currentTime||0,d=l.duration||180,f=d>0?Math.min(1,h/d):0;this.waveform.drawWaveform(this.deckACanvas,this.waveform.waveformProfileA,f,"A",n),this.deckATimeCur&&(this.deckATimeCur.textContent=this.formatTime(h)),this.deckATimeRem&&(this.deckATimeRem.textContent=`-${this.formatTime(Math.max(0,d-h))}`)}if(n){const l=`${n.bpmA.toFixed(1)}`,h=`${n.bpmB.toFixed(1)}`;this.deckABpm&&(this.deckABpm.textContent=l),this.deckBBpm&&(this.deckBBpm.textContent=h),this.deckAJogBpm&&(this.deckAJogBpm.textContent=l),this.deckBJogBpm&&(this.deckBJogBpm.textContent=h)}if(this.jogWheel.updateJogAngles(n,o,this.audioEngine.deckStates),this.crossfaderCap&&n){const l=n.crossfadeProgress*100;this.crossfaderCap.style.left=`${l}%`}n&&o?(this.updateLEDs(this.vuMeterCh1Leds,n.deckALevel),this.updateLEDs(this.vuMeterCh2Leds,n.deckBLevel),this.updateLEDs(this.masterVuL,n.volume*1.3+n.bass*.3),this.updateLEDs(this.masterVuR,n.volume*1.3+n.treble*.3),this.horizVuBars.forEach(l=>{l.style.width=`${Math.min(100,n.volume*120)}%`})):(this.updateLEDs(this.vuMeterCh1Leds,0),this.updateLEDs(this.vuMeterCh2Leds,0),this.updateLEDs(this.masterVuL,0),this.updateLEDs(this.masterVuR,0),this.horizVuBars.forEach(l=>{l.style.width="10%"}))}updateLEDs(t,e){if(!t)return;const n=t.length;for(let s=0;s<n;s++){const o=(n-1-s)/n,r=e>=o;t[s].className="led "+(r?s<=1?"lit-red":s<=2?"lit-orange":s<=3?"lit-yellow":"lit-green":"")}}updateSegmentedLEDs(t,e){if(!t||t.length===0)return;const n=t.length;for(let s=0;s<n;s++){const o=s/n;e>=o?s>=n-3?t[s].className="r-seg lit-yellow":s>=n-7?t[s].className="r-seg lit-green":t[s].className="r-seg lit-cyan":t[s].className="r-seg"}}}function Ta(){const i=document.getElementById("canvas-container");if(!i){console.error("Canvas container not found");return}const t=new nm(i);let e=null;const n=new im((o,r,a)=>{e&&e.onTrackChanged(o,r,a)},(o,r,a,c)=>{e&&e.onTransition(o,r,a,c)});e=new am(n,t);function s(){requestAnimationFrame(s);const o=n.update();t.setTrackInfo(n.currentTrack,n.nextTrack,n.elapsedTime,n.duration),(n.isPlaying||n.isCrossfading)&&e.updateProgress(n.elapsedTime,n.duration,o),t.update(o,n.isPlaying)}s()}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Ta):Ta();"serviceWorker"in navigator&&window.location.protocol.startsWith("http")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").catch(i=>{console.warn("[SW] Registration note:",i)})});
