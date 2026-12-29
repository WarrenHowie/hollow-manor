(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const a of o.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const xr="172",Nc=0,Or=1,zc=2,Za=1,$a=2,yn=3,zn=0,ke=1,tn=2,On=0,bi=1,Nr=2,zr=3,Br=4,Bc=5,Qn=100,Vc=101,Gc=102,Hc=103,Wc=104,Xc=200,Yc=201,qc=202,Zc=203,Co=204,Io=205,$c=206,jc=207,Kc=208,Qc=209,Jc=210,tl=211,el=212,nl=213,il=214,Lo=0,Do=1,Fo=2,Ai=3,Uo=4,ko=5,Oo=6,No=7,ja=0,sl=1,ol=2,Nn=0,rl=1,al=2,cl=3,Ka=4,ll=5,hl=6,ul=7,Qa=300,Ri=301,Pi=302,zo=303,Bo=304,Bs=306,Zi=1e3,ti=1001,Vo=1002,sn=1003,dl=1004,is=1005,dn=1006,Ys=1007,ei=1008,Tn=1009,Ja=1010,tc=1011,$i=1012,vr=1013,ni=1014,Sn=1015,ji=1016,yr=1017,Mr=1018,Ci=1020,ec=35902,nc=1021,ic=1022,nn=1023,sc=1024,oc=1025,Ti=1026,Ii=1027,rc=1028,Sr=1029,ac=1030,wr=1031,br=1033,Ps=33776,Cs=33777,Is=33778,Ls=33779,Go=35840,Ho=35841,Wo=35842,Xo=35843,Yo=36196,qo=37492,Zo=37496,$o=37808,jo=37809,Ko=37810,Qo=37811,Jo=37812,tr=37813,er=37814,nr=37815,ir=37816,sr=37817,or=37818,rr=37819,ar=37820,cr=37821,Ds=36492,lr=36494,hr=36495,cc=36283,ur=36284,dr=36285,fr=36286,fl=3200,pl=3201,lc=0,ml=1,kn="",Ge="srgb",Li="srgb-linear",Us="linear",oe="srgb",ri=7680,Vr=519,gl=512,_l=513,xl=514,hc=515,vl=516,yl=517,Ml=518,Sl=519,Gr=35044,Hr="300 es",wn=2e3,ks=2001;class Ui{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,a=i.length;o<a;o++)i[o].call(this,t);t.target=null}}}const be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],qs=Math.PI/180,Os=180/Math.PI;function Ki(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[s&255]+be[s>>8&255]+be[s>>16&255]+be[s>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function wl(s,t){return(s%t+t)%t}function Zs(s,t,e){return(1-e)*s+e*t}function Ni(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,a=this.y-t.y;return this.x=o*n-a*i+t.x,this.y=o*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,i,o,a,r,c,l){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,c,l)}set(t,e,n,i,o,a,r,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=r,h[3]=e,h[4]=o,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],_=n[8],g=i[0],m=i[3],f=i[6],M=i[1],x=i[4],v=i[7],T=i[2],A=i[5],E=i[8];return o[0]=a*g+r*M+c*T,o[3]=a*m+r*x+c*A,o[6]=a*f+r*v+c*E,o[1]=l*g+h*M+u*T,o[4]=l*m+h*x+u*A,o[7]=l*f+h*v+u*E,o[2]=d*g+p*M+_*T,o[5]=d*m+p*x+_*A,o[8]=d*f+p*v+_*E,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*r*l-n*o*h+n*r*c+i*o*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],u=h*a-r*l,d=r*c-h*o,p=l*o-a*c,_=e*u+n*d+i*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=u*g,t[1]=(i*l-h*n)*g,t[2]=(r*n-i*a)*g,t[3]=d*g,t[4]=(h*e-i*c)*g,t[5]=(i*o-r*e)*g,t[6]=p*g,t[7]=(n*c-l*e)*g,t[8]=(a*e-n*o)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,a,r){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*a+l*r)+a+t,-i*l,i*c,-i*(-l*a+c*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply($s.makeScale(t,e)),this}rotate(t){return this.premultiply($s.makeRotation(-t)),this}translate(t,e){return this.premultiply($s.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const $s=new Bt;function uc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ns(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bl(){const s=Ns("canvas");return s.style.display="block",s}const Wr={};function Mi(s){s in Wr||(Wr[s]=!0,console.warn(s))}function Tl(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function El(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Al(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xr=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yr=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rl(){const s={enabled:!0,workingColorSpace:Li,spaces:{},convert:function(i,o,a){return this.enabled===!1||o===a||!o||!a||(this.spaces[o].transfer===oe&&(i.r=bn(i.r),i.g=bn(i.g),i.b=bn(i.b)),this.spaces[o].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(i.r=Ei(i.r),i.g=Ei(i.g),i.b=Ei(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===kn?Us:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,a){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Li]:{primaries:t,whitePoint:n,transfer:Us,toXYZ:Xr,fromXYZ:Yr,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Xr,fromXYZ:Yr,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}}),s}const Qt=Rl();function bn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ei(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let ai;class Pl{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ai===void 0&&(ai=Ns("canvas")),ai.width=t.width,ai.height=t.height;const n=ai.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ai}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ns("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let a=0;a<o.length;a++)o[a]=bn(o[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bn(e[n]/255)*255):e[n]=bn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Cl=0;class dc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Cl++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let a=0,r=i.length;a<r;a++)i[a].isDataTexture?o.push(js(i[a].image)):o.push(js(i[a]))}else o=js(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function js(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Pl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Il=0;class Ce extends Ui{constructor(t=Ce.DEFAULT_IMAGE,e=Ce.DEFAULT_MAPPING,n=ti,i=ti,o=dn,a=ei,r=nn,c=Tn,l=Ce.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Il++}),this.uuid=Ki(),this.name="",this.source=new dc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=a,this.anisotropy=l,this.format=r,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qa)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zi:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Vo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zi:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Vo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ce.DEFAULT_IMAGE=null;Ce.DEFAULT_MAPPING=Qa;Ce.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,i=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*o,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*o,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*o,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],_=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(_-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(_+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(p+1)/2,T=(f+1)/2,A=(h+d)/4,E=(u+g)/4,C=(_+m)/4;return x>v&&x>T?x<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(x),i=A/n,o=E/n):v>T?v<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(v),n=A/i,o=C/i):T<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(T),n=E/o,i=C/o),this.set(n,i,o,e),this}let M=Math.sqrt((m-_)*(m-_)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-_)/M,this.y=(u-g)/M,this.z=(d-h)/M,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ll extends Ui{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ce(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let r=0;r<a;r++)this.textures[r]=o.clone(),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new dc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ii extends Ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fc extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Dl extends Ce{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=sn,this.minFilter=sn,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Qi{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,a,r){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3];const d=o[a+0],p=o[a+1],_=o[a+2],g=o[a+3];if(r===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(r===1){t[e+0]=d,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(u!==g||c!==d||l!==p||h!==_){let m=1-r;const f=c*d+l*p+h*_+u*g,M=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,f*M);m=Math.sin(m*A)/T,r=Math.sin(r*A)/T}const v=r*M;if(c=c*m+d*v,l=l*m+p*v,h=h*m+_*v,u=u*m+g*v,m===1-r){const T=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=T,l*=T,h*=T,u*=T}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,a){const r=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=o[a],d=o[a+1],p=o[a+2],_=o[a+3];return t[e]=r*_+h*u+c*p-l*d,t[e+1]=c*_+h*d+l*u-r*p,t[e+2]=l*_+h*p+r*d-c*u,t[e+3]=h*_-r*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,a=t._order,r=Math.cos,c=Math.sin,l=r(n/2),h=r(i/2),u=r(o/2),d=c(n/2),p=c(i/2),_=c(o/2);switch(a){case"XYZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"YXZ":this._x=d*h*u+l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"ZXY":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u-d*p*_;break;case"ZYX":this._x=d*h*u-l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u+d*p*_;break;case"YZX":this._x=d*h*u+l*p*_,this._y=l*p*u+d*h*_,this._z=l*h*_-d*p*u,this._w=l*h*u-d*p*_;break;case"XZY":this._x=d*h*u-l*p*_,this._y=l*p*u-d*h*_,this._z=l*h*_+d*p*u,this._w=l*h*u+d*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],a=e[1],r=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+r+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(o-l)*p,this._z=(a-i)*p}else if(n>r&&n>u){const p=2*Math.sqrt(1+n-r-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(o+l)/p}else if(r>u){const p=2*Math.sqrt(1+r-n-u);this._w=(o-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{const p=2*Math.sqrt(1+u-n-r);this._w=(a-i)/p,this._x=(o+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,a=t._w,r=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*r+i*l-o*c,this._y=i*h+a*c+o*r-n*l,this._z=o*h+a*l+n*c-i*r,this._w=a*h-n*r-i*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,a=this._w;let r=a*t._w+n*t._x+i*t._y+o*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=a,this._x=n,this._y=i,this._z=o,this;const c=1-r*r;if(c<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,r),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qr.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qr.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,a=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*a,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*a,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,a=t.y,r=t.z,c=t.w,l=2*(a*i-r*n),h=2*(r*e-o*i),u=2*(o*n-a*e);return this.x=e+c*l+a*u-r*h,this.y=n+c*h+r*l-o*u,this.z=i+c*u+o*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,a=e.x,r=e.y,c=e.z;return this.x=i*c-o*r,this.y=o*a-n*c,this.z=n*r-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ks.copy(this).projectOnVector(t),this.sub(Ks)}reflect(t){return this.sub(Ks.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ks=new U,qr=new Qi;class Ji{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint($e.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint($e.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=$e.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let a=0,r=o.count;a<r;a++)t.isMesh===!0?t.getVertexPosition(a,$e):$e.fromBufferAttribute(o,a),$e.applyMatrix4(t.matrixWorld),this.expandByPoint($e);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ss.copy(n.boundingBox)),ss.applyMatrix4(t.matrixWorld),this.union(ss)}const i=t.children;for(let o=0,a=i.length;o<a;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,$e),$e.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zi),os.subVectors(this.max,zi),ci.subVectors(t.a,zi),li.subVectors(t.b,zi),hi.subVectors(t.c,zi),Pn.subVectors(li,ci),Cn.subVectors(hi,li),Wn.subVectors(ci,hi);let e=[0,-Pn.z,Pn.y,0,-Cn.z,Cn.y,0,-Wn.z,Wn.y,Pn.z,0,-Pn.x,Cn.z,0,-Cn.x,Wn.z,0,-Wn.x,-Pn.y,Pn.x,0,-Cn.y,Cn.x,0,-Wn.y,Wn.x,0];return!Qs(e,ci,li,hi,os)||(e=[1,0,0,0,1,0,0,0,1],!Qs(e,ci,li,hi,os))?!1:(rs.crossVectors(Pn,Cn),e=[rs.x,rs.y,rs.z],Qs(e,ci,li,hi,os))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,$e).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize($e).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const mn=[new U,new U,new U,new U,new U,new U,new U,new U],$e=new U,ss=new Ji,ci=new U,li=new U,hi=new U,Pn=new U,Cn=new U,Wn=new U,zi=new U,os=new U,rs=new U,Xn=new U;function Qs(s,t,e,n,i){for(let o=0,a=s.length-3;o<=a;o+=3){Xn.fromArray(s,o);const r=i.x*Math.abs(Xn.x)+i.y*Math.abs(Xn.y)+i.z*Math.abs(Xn.z),c=t.dot(Xn),l=e.dot(Xn),h=n.dot(Xn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>r)return!1}return!0}const Fl=new Ji,Bi=new U,Js=new U;class Tr{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Fl.setFromPoints(t).getCenter(n);let i=0;for(let o=0,a=t.length;o<a;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Bi.subVectors(t,this.center);const e=Bi.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Bi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Js.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Bi.copy(t.center).add(Js)),this.expandByPoint(Bi.copy(t.center).sub(Js))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const gn=new U,to=new U,as=new U,In=new U,eo=new U,cs=new U,no=new U;class Ul{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){to.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),In.copy(this.origin).sub(to);const o=t.distanceTo(e)*.5,a=-this.direction.dot(as),r=In.dot(this.direction),c=-In.dot(as),l=In.lengthSq(),h=Math.abs(1-a*a);let u,d,p,_;if(h>0)if(u=a*c-r,d=a*r-c,_=o*h,u>=0)if(d>=-_)if(d<=_){const g=1/h;u*=g,d*=g,p=u*(u+a*d+2*r)+d*(a*u+d+2*c)+l}else d=o,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*c)+l;else d=-o,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*c)+l;else d<=-_?(u=Math.max(0,-(-a*o+r)),d=u>0?-o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l):d<=_?(u=0,d=Math.min(Math.max(-o,-c),o),p=d*(d+2*c)+l):(u=Math.max(0,-(a*o+r)),d=u>0?o:Math.min(Math.max(-o,-c),o),p=-u*u+d*(d+2*c)+l);else d=a>0?-o:o,u=Math.max(0,-(a*d+r)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(to).addScaledVector(as,d),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);const n=gn.dot(this.direction),i=gn.dot(gn)-n*n,o=t.radius*t.radius;if(i>o)return null;const a=Math.sqrt(o-i),r=n-a,c=n+a;return c<0?null:r<0?this.at(c,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,a,r,c;const l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(o=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||o>i||((o>n||isNaN(n))&&(n=o),(a<i||isNaN(i))&&(i=a),u>=0?(r=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(r=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||r>i)||((r>n||n!==n)&&(n=r),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,i,o){eo.subVectors(e,t),cs.subVectors(n,t),no.crossVectors(eo,cs);let a=this.direction.dot(no),r;if(a>0){if(i)return null;r=1}else if(a<0)r=-1,a=-a;else return null;In.subVectors(this.origin,t);const c=r*this.direction.dot(cs.crossVectors(In,cs));if(c<0)return null;const l=r*this.direction.dot(eo.cross(In));if(l<0||c+l>a)return null;const h=-r*In.dot(no);return h<0?null:this.at(h/a,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,n,i,o,a,r,c,l,h,u,d,p,_,g,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,a,r,c,l,h,u,d,p,_,g,m)}set(t,e,n,i,o,a,r,c,l,h,u,d,p,_,g,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=o,f[5]=a,f[9]=r,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=_,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ui.setFromMatrixColumn(t,0).length(),o=1/ui.setFromMatrixColumn(t,1).length(),a=1/ui.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,a=Math.cos(n),r=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=a*h,p=a*u,_=r*h,g=r*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+_*l,e[5]=d-g*l,e[9]=-r*c,e[2]=g-d*l,e[6]=_+p*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*h,p=c*u,_=l*h,g=l*u;e[0]=d+g*r,e[4]=_*r-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-r,e[2]=p*r-_,e[6]=g+d*r,e[10]=a*c}else if(t.order==="ZXY"){const d=c*h,p=c*u,_=l*h,g=l*u;e[0]=d-g*r,e[4]=-a*u,e[8]=_+p*r,e[1]=p+_*r,e[5]=a*h,e[9]=g-d*r,e[2]=-a*l,e[6]=r,e[10]=a*c}else if(t.order==="ZYX"){const d=a*h,p=a*u,_=r*h,g=r*u;e[0]=c*h,e[4]=_*l-p,e[8]=d*l+g,e[1]=c*u,e[5]=g*l+d,e[9]=p*l-_,e[2]=-l,e[6]=r*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,p=a*l,_=r*c,g=r*l;e[0]=c*h,e[4]=g-d*u,e[8]=_*u+p,e[1]=u,e[5]=a*h,e[9]=-r*h,e[2]=-l*h,e[6]=p*u+_,e[10]=d-g*u}else if(t.order==="XZY"){const d=a*c,p=a*l,_=r*c,g=r*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+g,e[5]=a*h,e[9]=p*u-_,e[2]=_*u-p,e[6]=r*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kl,t,Ol)}lookAt(t,e,n){const i=this.elements;return ze.subVectors(t,e),ze.lengthSq()===0&&(ze.z=1),ze.normalize(),Ln.crossVectors(n,ze),Ln.lengthSq()===0&&(Math.abs(n.z)===1?ze.x+=1e-4:ze.z+=1e-4,ze.normalize(),Ln.crossVectors(n,ze)),Ln.normalize(),ls.crossVectors(ze,Ln),i[0]=Ln.x,i[4]=ls.x,i[8]=ze.x,i[1]=Ln.y,i[5]=ls.y,i[9]=ze.y,i[2]=Ln.z,i[6]=ls.z,i[10]=ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,a=n[0],r=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],_=n[2],g=n[6],m=n[10],f=n[14],M=n[3],x=n[7],v=n[11],T=n[15],A=i[0],E=i[4],C=i[8],w=i[12],y=i[1],P=i[5],N=i[9],k=i[13],H=i[2],Z=i[6],W=i[10],q=i[14],V=i[3],nt=i[7],ot=i[11],z=i[15];return o[0]=a*A+r*y+c*H+l*V,o[4]=a*E+r*P+c*Z+l*nt,o[8]=a*C+r*N+c*W+l*ot,o[12]=a*w+r*k+c*q+l*z,o[1]=h*A+u*y+d*H+p*V,o[5]=h*E+u*P+d*Z+p*nt,o[9]=h*C+u*N+d*W+p*ot,o[13]=h*w+u*k+d*q+p*z,o[2]=_*A+g*y+m*H+f*V,o[6]=_*E+g*P+m*Z+f*nt,o[10]=_*C+g*N+m*W+f*ot,o[14]=_*w+g*k+m*q+f*z,o[3]=M*A+x*y+v*H+T*V,o[7]=M*E+x*P+v*Z+T*nt,o[11]=M*C+x*N+v*W+T*ot,o[15]=M*w+x*k+v*q+T*z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],a=t[1],r=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],_=t[3],g=t[7],m=t[11],f=t[15];return _*(+o*c*u-i*l*u-o*r*d+n*l*d+i*r*p-n*c*p)+g*(+e*c*p-e*l*d+o*a*d-i*a*p+i*l*h-o*c*h)+m*(+e*l*u-e*r*p-o*a*u+n*a*p+o*r*h-n*l*h)+f*(-i*r*h-e*c*u+e*r*d+i*a*u-n*a*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],a=t[4],r=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],_=t[12],g=t[13],m=t[14],f=t[15],M=u*m*l-g*d*l+g*c*p-r*m*p-u*c*f+r*d*f,x=_*d*l-h*m*l-_*c*p+a*m*p+h*c*f-a*d*f,v=h*g*l-_*u*l+_*r*p-a*g*p-h*r*f+a*u*f,T=_*u*c-h*g*c-_*r*d+a*g*d+h*r*m-a*u*m,A=e*M+n*x+i*v+o*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const E=1/A;return t[0]=M*E,t[1]=(g*d*o-u*m*o-g*i*p+n*m*p+u*i*f-n*d*f)*E,t[2]=(r*m*o-g*c*o+g*i*l-n*m*l-r*i*f+n*c*f)*E,t[3]=(u*c*o-r*d*o-u*i*l+n*d*l+r*i*p-n*c*p)*E,t[4]=x*E,t[5]=(h*m*o-_*d*o+_*i*p-e*m*p-h*i*f+e*d*f)*E,t[6]=(_*c*o-a*m*o-_*i*l+e*m*l+a*i*f-e*c*f)*E,t[7]=(a*d*o-h*c*o+h*i*l-e*d*l-a*i*p+e*c*p)*E,t[8]=v*E,t[9]=(_*u*o-h*g*o-_*n*p+e*g*p+h*n*f-e*u*f)*E,t[10]=(a*g*o-_*r*o+_*n*l-e*g*l-a*n*f+e*r*f)*E,t[11]=(h*r*o-a*u*o-h*n*l+e*u*l+a*n*p-e*r*p)*E,t[12]=T*E,t[13]=(h*g*i-_*u*i+_*n*d-e*g*d-h*n*m+e*u*m)*E,t[14]=(_*r*i-a*g*i-_*n*c+e*g*c+a*n*m-e*r*m)*E,t[15]=(a*u*i-h*r*i+h*n*c-e*u*c-a*n*d+e*r*d)*E,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,a=t.x,r=t.y,c=t.z,l=o*a,h=o*r;return this.set(l*a+n,l*r-i*c,l*c+i*r,0,l*r+i*c,h*r+n,h*c-i*a,0,l*c-i*r,h*c+i*a,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,a){return this.set(1,n,o,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,a=e._y,r=e._z,c=e._w,l=o+o,h=a+a,u=r+r,d=o*l,p=o*h,_=o*u,g=a*h,m=a*u,f=r*u,M=c*l,x=c*h,v=c*u,T=n.x,A=n.y,E=n.z;return i[0]=(1-(g+f))*T,i[1]=(p+v)*T,i[2]=(_-x)*T,i[3]=0,i[4]=(p-v)*A,i[5]=(1-(d+f))*A,i[6]=(m+M)*A,i[7]=0,i[8]=(_+x)*E,i[9]=(m-M)*E,i[10]=(1-(d+g))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=ui.set(i[0],i[1],i[2]).length();const a=ui.set(i[4],i[5],i[6]).length(),r=ui.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],je.copy(this);const l=1/o,h=1/a,u=1/r;return je.elements[0]*=l,je.elements[1]*=l,je.elements[2]*=l,je.elements[4]*=h,je.elements[5]*=h,je.elements[6]*=h,je.elements[8]*=u,je.elements[9]*=u,je.elements[10]*=u,e.setFromRotationMatrix(je),n.x=o,n.y=a,n.z=r,this}makePerspective(t,e,n,i,o,a,r=wn){const c=this.elements,l=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,_;if(r===wn)p=-(a+o)/(a-o),_=-2*a*o/(a-o);else if(r===ks)p=-a/(a-o),_=-a*o/(a-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,o,a,r=wn){const c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-o),d=(e+t)*l,p=(n+i)*h;let _,g;if(r===wn)_=(a+o)*u,g=-2*u;else if(r===ks)_=o*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ui=new U,je=new ue,kl=new U(0,0,0),Ol=new U(1,1,1),Ln=new U,ls=new U,ze=new U,Zr=new ue,$r=new Qi;class rn{constructor(t=0,e=0,n=0,i=rn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],a=i[4],r=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(qt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,o)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(r,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(r,p));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(r,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zr.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zr,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return $r.setFromEuler(this),this.setFromQuaternion($r,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}rn.DEFAULT_ORDER="XYZ";class pc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nl=0;const jr=new U,di=new Qi,_n=new ue,hs=new U,Vi=new U,zl=new U,Bl=new Qi,Kr=new U(1,0,0),Qr=new U(0,1,0),Jr=new U(0,0,1),ta={type:"added"},Vl={type:"removed"},fi={type:"childadded",child:null},io={type:"childremoved",child:null};class Se extends Ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nl++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new U,e=new rn,n=new Qi,i=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ue},normalMatrix:{value:new Bt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.multiply(di),this}rotateOnWorldAxis(t,e){return di.setFromAxisAngle(t,e),this.quaternion.premultiply(di),this}rotateX(t){return this.rotateOnAxis(Kr,t)}rotateY(t){return this.rotateOnAxis(Qr,t)}rotateZ(t){return this.rotateOnAxis(Jr,t)}translateOnAxis(t,e){return jr.copy(t).applyQuaternion(this.quaternion),this.position.add(jr.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kr,t)}translateY(t){return this.translateOnAxis(Qr,t)}translateZ(t){return this.translateOnAxis(Jr,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hs.copy(t):hs.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Vi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(Vi,hs,this.up):_n.lookAt(hs,Vi,this.up),this.quaternion.setFromRotationMatrix(_n),i&&(_n.extractRotation(i.matrixWorld),di.setFromRotationMatrix(_n),this.quaternion.premultiply(di.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ta),fi.child=t,this.dispatchEvent(fi),fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vl),io.child=t,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ta),fi.child=t,this.dispatchEvent(fi),fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,t,zl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vi,Bl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,a=i.length;o<a;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(r,c){return r[c.uuid]===void 0&&(r[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const c=r.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let c=0,l=this.material.length;c<l;c++)r.push(o(t.materials,this.material[c]));i.material=r}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){const c=this.animations[r];i.animations.push(o(t.animations,c))}}if(e){const r=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),_=a(t.nodes);r.length>0&&(n.geometries=r),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=i,n;function a(r){const c=[];for(const l in r){const h=r[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Se.DEFAULT_UP=new U(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ke=new U,xn=new U,so=new U,vn=new U,pi=new U,mi=new U,ea=new U,oo=new U,ro=new U,ao=new U,co=new re,lo=new re,ho=new re;class en{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ke.subVectors(t,e),i.cross(Ke);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){Ke.subVectors(i,e),xn.subVectors(n,e),so.subVectors(t,e);const a=Ke.dot(Ke),r=Ke.dot(xn),c=Ke.dot(so),l=xn.dot(xn),h=xn.dot(so),u=a*l-r*r;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(l*c-r*h)*d,_=(a*h-r*c)*d;return o.set(1-p-_,_,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,i,o,a,r,c){return this.getBarycoord(t,e,n,i,vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,vn.x),c.addScaledVector(a,vn.y),c.addScaledVector(r,vn.z),c)}static getInterpolatedAttribute(t,e,n,i,o,a){return co.setScalar(0),lo.setScalar(0),ho.setScalar(0),co.fromBufferAttribute(t,e),lo.fromBufferAttribute(t,n),ho.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(co,o.x),a.addScaledVector(lo,o.y),a.addScaledVector(ho,o.z),a}static isFrontFacing(t,e,n,i){return Ke.subVectors(n,e),xn.subVectors(t,e),Ke.cross(xn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),Ke.cross(xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return en.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return en.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return en.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return en.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return en.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let a,r;pi.subVectors(i,n),mi.subVectors(o,n),oo.subVectors(t,n);const c=pi.dot(oo),l=mi.dot(oo);if(c<=0&&l<=0)return e.copy(n);ro.subVectors(t,i);const h=pi.dot(ro),u=mi.dot(ro);if(h>=0&&u<=h)return e.copy(i);const d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(pi,a);ao.subVectors(t,o);const p=pi.dot(ao),_=mi.dot(ao);if(_>=0&&p<=_)return e.copy(o);const g=p*l-c*_;if(g<=0&&l>=0&&_<=0)return r=l/(l-_),e.copy(n).addScaledVector(mi,r);const m=h*_-p*u;if(m<=0&&u-h>=0&&p-_>=0)return ea.subVectors(o,i),r=(u-h)/(u-h+(p-_)),e.copy(i).addScaledVector(ea,r);const f=1/(m+g+d);return a=g*f,r=d*f,e.copy(n).addScaledVector(pi,a).addScaledVector(mi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const mc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},us={h:0,s:0,l:0};function uo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Qt.workingColorSpace){if(t=wl(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,a=2*n-o;this.r=uo(a,o,t+1/3),this.g=uo(a,o,t),this.b=uo(a,o,t-1/3)}return Qt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ge){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const a=i[1],r=i[2];switch(a){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],a=o.length;if(a===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=mc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bn(t.r),this.g=bn(t.g),this.b=bn(t.b),this}copyLinearToSRGB(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Qt.fromWorkingColorSpace(Te.copy(this),t),Math.round(qt(Te.r*255,0,255))*65536+Math.round(qt(Te.g*255,0,255))*256+Math.round(qt(Te.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Te.copy(this),e);const n=Te.r,i=Te.g,o=Te.b,a=Math.max(n,i,o),r=Math.min(n,i,o);let c,l;const h=(r+a)/2;if(r===a)c=0,l=0;else{const u=a-r;switch(l=h<=.5?u/(a+r):u/(2-a-r),a){case n:c=(i-o)/u+(i<o?6:0);break;case i:c=(o-n)/u+2;break;case o:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Te.copy(this),e),t.r=Te.r,t.g=Te.g,t.b=Te.b,t}getStyle(t=Ge){Qt.fromWorkingColorSpace(Te.copy(this),t);const e=Te.r,n=Te.g,i=Te.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(us);const n=Zs(Dn.h,us.h,e),i=Zs(Dn.s,us.s,e),o=Zs(Dn.l,us.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Te=new Ut;Ut.NAMES=mc;let Gl=0;class ts extends Ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=bi,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Co,this.blendDst=Io,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Ai,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vr,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Co&&(n.blendSrc=this.blendSrc),this.blendDst!==Io&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ai&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vr&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const a=[];for(const r in o){const c=o[r];delete c.metadata,a.push(c)}return a}if(e){const o=i(t.textures),a=i(t.images);o.length>0&&(n.textures=o),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class gc extends ts{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const me=new U,ds=new Jt;class on{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gr,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ds.fromBufferAttribute(this,e),ds.applyMatrix3(t),this.setXY(e,ds.x,ds.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ni(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ni(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ni(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ni(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ni(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),o=De(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gr&&(t.usage=this.usage),t}}class _c extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xc extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ee extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Hl=0;const Xe=new ue,fo=new Se,gi=new U,Be=new Ji,Gi=new Ji,ye=new U;class an extends Ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uc(t)?xc:_c)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Bt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return fo.lookAt(t),fo.updateMatrix(),this.applyMatrix4(fo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gi).negate(),this.translate(gi.x,gi.y,gi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ee(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Be.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let o=0,a=e.length;o<a;o++){const r=e[o];Gi.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(Be.min,Gi.min),Be.expandByPoint(ye),ye.addVectors(Be.max,Gi.max),Be.expandByPoint(ye)):(Be.expandByPoint(Gi.min),Be.expandByPoint(Gi.max))}Be.getCenter(n);let i=0;for(let o=0,a=t.count;o<a;o++)ye.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(ye));if(e)for(let o=0,a=e.length;o<a;o++){const r=e[o],c=this.morphTargetsRelative;for(let l=0,h=r.count;l<h;l++)ye.fromBufferAttribute(r,l),c&&(gi.fromBufferAttribute(t,l),ye.add(gi)),i=Math.max(i,n.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),r=[],c=[];for(let C=0;C<n.count;C++)r[C]=new U,c[C]=new U;const l=new U,h=new U,u=new U,d=new Jt,p=new Jt,_=new Jt,g=new U,m=new U;function f(C,w,y){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,y),d.fromBufferAttribute(o,C),p.fromBufferAttribute(o,w),_.fromBufferAttribute(o,y),h.sub(l),u.sub(l),p.sub(d),_.sub(d);const P=1/(p.x*_.y-_.x*p.y);isFinite(P)&&(g.copy(h).multiplyScalar(_.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-_.x).multiplyScalar(P),r[C].add(g),r[w].add(g),r[y].add(g),c[C].add(m),c[w].add(m),c[y].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,w=M.length;C<w;++C){const y=M[C],P=y.start,N=y.count;for(let k=P,H=P+N;k<H;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const x=new U,v=new U,T=new U,A=new U;function E(C){T.fromBufferAttribute(i,C),A.copy(T);const w=r[C];x.copy(w),x.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(A,w);const P=v.dot(c[C])<0?-1:1;a.setXYZW(C,x.x,x.y,x.z,P)}for(let C=0,w=M.length;C<w;++C){const y=M[C],P=y.start,N=y.count;for(let k=P,H=P+N;k<H;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new U,o=new U,a=new U,r=new U,c=new U,l=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){const _=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),a.fromBufferAttribute(e,m),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),r.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,m),r.add(h),c.add(h),l.add(h),n.setXYZ(_,r.x,r.y,r.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(r,c){const l=r.array,h=r.itemSize,u=r.normalized,d=new l.constructor(c.length*h);let p=0,_=0;for(let g=0,m=c.length;g<m;g++){r.isInterleavedBufferAttribute?p=c[g]*r.data.stride+r.offset:p=c[g]*h;for(let f=0;f<h;f++)d[_++]=l[p++]}return new on(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new an,n=this.index.array,i=this.attributes;for(const r in i){const c=i[r],l=t(c,n);e.setAttribute(r,l)}const o=this.morphAttributes;for(const r in o){const c=[],l=o[r];for(let h=0,u=l.length;h<u;h++){const d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[r]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let r=0,c=a.length;r<c;r++){const l=a[r];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){const p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const o=t.morphAttributes;for(const l in o){const h=[],u=o[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,h=a.length;l<h;l++){const u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const na=new ue,Yn=new Ul,fs=new Tr,ia=new U,ps=new U,ms=new U,gs=new U,po=new U,_s=new U,sa=new U,xs=new U;class it extends Se{constructor(t=new an,e=new gc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,a=i.length;o<a;o++){const r=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const r=this.morphTargetInfluences;if(o&&r){_s.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const h=r[c],u=o[c];h!==0&&(po.fromBufferAttribute(u,t),a?_s.addScaledVector(po,h):_s.addScaledVector(po.sub(e),h))}e.add(_s)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fs.copy(n.boundingSphere),fs.applyMatrix4(o),Yn.copy(t.ray).recast(t.near),!(fs.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(fs,ia)===null||Yn.origin.distanceToSquared(ia)>(t.far-t.near)**2))&&(na.copy(o).invert(),Yn.copy(t.ray).applyMatrix4(na),!(n.boundingBox!==null&&Yn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,n){let i;const o=this.geometry,a=this.material,r=o.index,c=o.attributes.position,l=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(r!==null)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],f=a[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(r.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=x;v<T;v+=3){const A=r.getX(v),E=r.getX(v+1),C=r.getX(v+2);i=vs(this,f,t,n,l,h,u,A,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),g=Math.min(r.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const M=r.getX(m),x=r.getX(m+1),v=r.getX(m+2);i=vs(this,a,t,n,l,h,u,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=d.length;_<g;_++){const m=d[_],f=a[m.materialIndex],M=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let v=M,T=x;v<T;v+=3){const A=v,E=v+1,C=v+2;i=vs(this,f,t,n,l,h,u,A,E,C),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const _=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=_,f=g;m<f;m+=3){const M=m,x=m+1,v=m+2;i=vs(this,a,t,n,l,h,u,M,x,v),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function Wl(s,t,e,n,i,o,a,r){let c;if(t.side===ke?c=n.intersectTriangle(a,o,i,!0,r):c=n.intersectTriangle(i,o,a,t.side===zn,r),c===null)return null;xs.copy(r),xs.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(xs);return l<e.near||l>e.far?null:{distance:l,point:xs.clone(),object:s}}function vs(s,t,e,n,i,o,a,r,c,l){s.getVertexPosition(r,ps),s.getVertexPosition(c,ms),s.getVertexPosition(l,gs);const h=Wl(s,t,e,n,ps,ms,gs,sa);if(h){const u=new U;en.getBarycoord(sa,ps,ms,gs,u),i&&(h.uv=en.getInterpolatedAttribute(i,r,c,l,u,new Jt)),o&&(h.uv1=en.getInterpolatedAttribute(o,r,c,l,u,new Jt)),a&&(h.normal=en.getInterpolatedAttribute(a,r,c,l,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:r,b:c,c:l,normal:new U,materialIndex:0};en.getNormal(ps,ms,gs,d.normal),h.face=d,h.barycoord=u}return h}class Lt extends an{constructor(t=1,e=1,n=1,i=1,o=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:a};const r=this;i=Math.floor(i),o=Math.floor(o),a=Math.floor(a);const c=[],l=[],h=[],u=[];let d=0,p=0;_("z","y","x",-1,-1,n,e,t,a,o,0),_("z","y","x",1,-1,n,e,-t,a,o,1),_("x","z","y",1,1,t,n,e,i,a,2),_("x","z","y",1,-1,t,n,-e,i,a,3),_("x","y","z",1,-1,t,e,n,i,o,4),_("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(u,2));function _(g,m,f,M,x,v,T,A,E,C,w){const y=v/E,P=T/C,N=v/2,k=T/2,H=A/2,Z=E+1,W=C+1;let q=0,V=0;const nt=new U;for(let ot=0;ot<W;ot++){const z=ot*P-k;for(let J=0;J<Z;J++){const rt=J*y-N;nt[g]=rt*M,nt[m]=z*x,nt[f]=H,l.push(nt.x,nt.y,nt.z),nt[g]=0,nt[m]=0,nt[f]=A>0?1:-1,h.push(nt.x,nt.y,nt.z),u.push(J/E),u.push(1-ot/C),q+=1}}for(let ot=0;ot<C;ot++)for(let z=0;z<E;z++){const J=d+z+Z*ot,rt=d+z+Z*(ot+1),Y=d+(z+1)+Z*(ot+1),tt=d+(z+1)+Z*ot;c.push(J,rt,tt),c.push(rt,Y,tt),V+=6}r.addGroup(p,V,w),p+=V,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Lt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Di(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Re(s){const t={};for(let e=0;e<s.length;e++){const n=Di(s[e]);for(const i in n)t[i]=n[i]}return t}function Xl(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function vc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const Yl={clone:Di,merge:Re};var ql=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Bn extends ts{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ql,this.fragmentShader=Zl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Xl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class yc extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new U,oa=new Jt,ra=new Jt;class Fe extends yc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(qs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(qs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,oa,ra),e.subVectors(ra,oa)}setViewOffset(t,e,n,i,o,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(qs*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;o+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const r=this.filmOffset;r!==0&&(o+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const _i=-90,xi=1;class $l extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Fe(_i,xi,t,e);i.layers=this.layers,this.add(i);const o=new Fe(_i,xi,t,e);o.layers=this.layers,this.add(o);const a=new Fe(_i,xi,t,e);a.layers=this.layers,this.add(a);const r=new Fe(_i,xi,t,e);r.layers=this.layers,this.add(r);const c=new Fe(_i,xi,t,e);c.layers=this.layers,this.add(c);const l=new Fe(_i,xi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,a,r,c]=e;for(const l of e)this.remove(l);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,a,r,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,r),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}}class Mc extends Ce{constructor(t,e,n,i,o,a,r,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ri,super(t,e,n,i,o,a,r,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jl extends ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Mc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Lt(5,5,5),o=new Bn({name:"CubemapFromEquirect",uniforms:Di(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ke,blending:On});o.uniforms.tEquirect.value=e;const a=new it(i,o),r=e.minFilter;return e.minFilter===ei&&(e.minFilter=dn),new $l(1,10,this).update(t,a),e.minFilter=r,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(o)}}class Er{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ut(t),this.density=e}clone(){return new Er(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Kl extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}const mo=new U,Ql=new U,Jl=new Bt;class jn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=mo.subVectors(n,e).cross(Ql.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(mo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Jl.getNormalMatrix(t),i=this.coplanarPoint(mo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const qn=new Tr,ys=new U;class Ar{constructor(t=new jn,e=new jn,n=new jn,i=new jn,o=new jn,a=new jn){this.planes=[t,e,n,i,o,a]}set(t,e,n,i,o,a){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(i),r[4].copy(o),r[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,i=t.elements,o=i[0],a=i[1],r=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],_=i[9],g=i[10],m=i[11],f=i[12],M=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-o,d-l,m-p,v-f).normalize(),n[1].setComponents(c+o,d+l,m+p,v+f).normalize(),n[2].setComponents(c+a,d+h,m+_,v+M).normalize(),n[3].setComponents(c-a,d-h,m-_,v-M).normalize(),n[4].setComponents(c-r,d-u,m-g,v-x).normalize(),e===wn)n[5].setComponents(c+r,d+u,m+g,v+x).normalize();else if(e===ks)n[5].setComponents(r,u,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){return qn.center.set(0,0,0),qn.radius=.7071067811865476,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ys.x=i.normal.x>0?t.max.x:t.min.x,ys.y=i.normal.y>0?t.max.y:t.min.y,ys.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ys)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ct extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}class th extends Ce{constructor(t,e,n,i,o,a,r,c,l){super(t,e,n,i,o,a,r,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sc extends Ce{constructor(t,e,n,i,o,a,r,c,l,h=Ti){if(h!==Ti&&h!==Ii)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ti&&(n=ni),n===void 0&&h===Ii&&(n=Ci),super(null,i,o,a,r,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jt extends an{constructor(t=1,e=1,n=1,i=32,o=1,a=!1,r=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:a,thetaStart:r,thetaLength:c};const l=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],p=[];let _=0;const g=[],m=n/2;let f=0;M(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ee(u,3)),this.setAttribute("normal",new Ee(d,3)),this.setAttribute("uv",new Ee(p,2));function M(){const v=new U,T=new U;let A=0;const E=(e-t)/n;for(let C=0;C<=o;C++){const w=[],y=C/o,P=y*(e-t)+t;for(let N=0;N<=i;N++){const k=N/i,H=k*c+r,Z=Math.sin(H),W=Math.cos(H);T.x=P*Z,T.y=-y*n+m,T.z=P*W,u.push(T.x,T.y,T.z),v.set(Z,E,W).normalize(),d.push(v.x,v.y,v.z),p.push(k,1-y),w.push(_++)}g.push(w)}for(let C=0;C<i;C++)for(let w=0;w<o;w++){const y=g[w][C],P=g[w+1][C],N=g[w+1][C+1],k=g[w][C+1];(t>0||w!==0)&&(h.push(y,P,k),A+=3),(e>0||w!==o-1)&&(h.push(P,N,k),A+=3)}l.addGroup(f,A,0),f+=A}function x(v){const T=_,A=new Jt,E=new U;let C=0;const w=v===!0?t:e,y=v===!0?1:-1;for(let N=1;N<=i;N++)u.push(0,m*y,0),d.push(0,y,0),p.push(.5,.5),_++;const P=_;for(let N=0;N<=i;N++){const H=N/i*c+r,Z=Math.cos(H),W=Math.sin(H);E.x=w*W,E.y=m*y,E.z=w*Z,u.push(E.x,E.y,E.z),d.push(0,y,0),A.x=Z*.5+.5,A.y=W*.5*y+.5,p.push(A.x,A.y),_++}for(let N=0;N<i;N++){const k=T+N,H=P+N;v===!0?h.push(H,H+1,k):h.push(H+1,H,k),C+=3}l.addGroup(f,C,v===!0?1:2),f+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends jt{constructor(t=1,e=1,n=32,i=1,o=!1,a=0,r=Math.PI*2){super(0,t,e,n,i,o,a,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:a,thetaLength:r}}static fromJSON(t){return new zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vs extends an{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,a=e/2,r=Math.floor(n),c=Math.floor(i),l=r+1,h=c+1,u=t/r,d=e/c,p=[],_=[],g=[],m=[];for(let f=0;f<h;f++){const M=f*d-a;for(let x=0;x<l;x++){const v=x*u-o;_.push(v,-M,0),g.push(0,0,1),m.push(x/r),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let M=0;M<r;M++){const x=M+l*f,v=M+l*(f+1),T=M+1+l*(f+1),A=M+1+l*f;p.push(x,v,A),p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Ue extends an{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,a=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:a,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+r,Math.PI);let l=0;const h=[],u=new U,d=new U,p=[],_=[],g=[],m=[];for(let f=0;f<=n;f++){const M=[],x=f/n;let v=0;f===0&&a===0?v=.5/e:f===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){const A=T/e;u.x=-t*Math.cos(i+A*o)*Math.sin(a+x*r),u.y=t*Math.cos(a+x*r),u.z=t*Math.sin(i+A*o)*Math.sin(a+x*r),_.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+v,1-x),M.push(l++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<e;M++){const x=h[f][M+1],v=h[f][M],T=h[f+1][M],A=h[f+1][M+1];(f!==0||a>0)&&p.push(x,v,A),(f!==n-1||c<Math.PI)&&p.push(v,T,A)}this.setIndex(p),this.setAttribute("position",new Ee(_,3)),this.setAttribute("normal",new Ee(g,3)),this.setAttribute("uv",new Ee(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fi extends an{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const a=[],r=[],c=[],l=[],h=new U,u=new U,d=new U;for(let p=0;p<=n;p++)for(let _=0;_<=i;_++){const g=_/i*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(g),u.y=(t+e*Math.cos(m))*Math.sin(g),u.z=e*Math.sin(m),r.push(u.x,u.y,u.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(_/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=i;_++){const g=(i+1)*p+_-1,m=(i+1)*(p-1)+_-1,f=(i+1)*(p-1)+_,M=(i+1)*p+_;a.push(g,m,M),a.push(m,f,M)}this.setIndex(a),this.setAttribute("position",new Ee(r,3)),this.setAttribute("normal",new Ee(c,3)),this.setAttribute("uv",new Ee(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Dt extends ts{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lc,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class eh extends ts{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nh extends ts{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Gs extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class ih extends Gs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const go=new ue,aa=new U,ca=new U;class wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;aa.setFromMatrixPosition(t.matrixWorld),e.position.copy(aa),ca.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ca),e.updateMatrixWorld(),go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sh extends wc{constructor(){super(new Fe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class oh extends Gs{constructor(t,e,n=0,i=Math.PI/3,o=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.distance=n,this.angle=i,this.penumbra=o,this.decay=a,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const la=new ue,Hi=new U,_o=new U;class rh extends wc{constructor(){super(new Fe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Hi.setFromMatrixPosition(t.matrixWorld),n.position.copy(Hi),_o.copy(n.position),_o.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_o),n.updateMatrixWorld(),i.makeTranslation(-Hi.x,-Hi.y,-Hi.z),la.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(la)}}class qi extends Gs{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ah extends yc{constructor(t=-1,e=1,n=1,i=-1,o=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,a=n+t,r=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,a=o+l*this.view.width,r-=h*this.view.offsetY,c=r-h*this.view.height}this.projectionMatrix.makeOrthographic(o,a,r,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ch extends Gs{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class lh extends Fe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function ha(s,t,e,n){const i=hh(n);switch(e){case nc:return s*t;case sc:return s*t;case oc:return s*t*2;case rc:return s*t/i.components*i.byteLength;case Sr:return s*t/i.components*i.byteLength;case ac:return s*t*2/i.components*i.byteLength;case wr:return s*t*2/i.components*i.byteLength;case ic:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case br:return s*t*4/i.components*i.byteLength;case Ps:case Cs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Is:case Ls:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:case Xo:return Math.max(s,16)*Math.max(t,8)/4;case Go:case Wo:return Math.max(s,8)*Math.max(t,8)/2;case Yo:case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case jo:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Jo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case tr:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case er:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case nr:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case ir:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case sr:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case or:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case rr:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ar:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case cr:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ds:case lr:case hr:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cc:case ur:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dr:case fr:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hh(s){switch(s){case Tn:case Ja:return{byteLength:1,components:1};case $i:case tc:case ji:return{byteLength:2,components:1};case yr:case Mr:return{byteLength:2,components:4};case ni:case vr:case Sn:return{byteLength:4,components:1};case ec:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xr}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xr);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function bc(){let s=null,t=!1,e=null,n=null;function i(o,a){e(o,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function uh(s){const t=new WeakMap;function e(r,c){const l=r.array,h=r.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),r.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)r.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:r.version,size:u}}function n(r,c,l){const h=c.array,u=c.updateRanges;if(s.bindBuffer(l,r),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,_)=>p.start-_.start);let d=0;for(let p=1;p<u.length;p++){const _=u[d],g=u[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,_=u.length;p<_;p++){const g=u[p];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function o(r){r.isInterleavedBufferAttribute&&(r=r.data);const c=t.get(r);c&&(s.deleteBuffer(c.buffer),t.delete(r))}function a(r,c){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const h=t.get(r);(!h||h.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const l=t.get(r);if(l===void 0)t.set(r,e(r,c));else if(l.version<r.version){if(l.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,r,c),l.version=r.version}}return{get:i,remove:o,update:a}}var dh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fh=`#ifdef USE_ALPHAHASH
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
#endif`,ph=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_h=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xh=`#ifdef USE_AOMAP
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
#endif`,vh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yh=`#ifdef USE_BATCHING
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
#endif`,Mh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Th=`#ifdef USE_IRIDESCENCE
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
#endif`,Eh=`#ifdef USE_BUMPMAP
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
#endif`,Ah=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ch=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ih=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Lh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Uh=`#define PI 3.141592653589793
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
} // validated`,kh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Oh=`vec3 transformedNormal = objectNormal;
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
#endif`,Nh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zh=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wh=`#ifdef USE_ENVMAP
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
#endif`,Xh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yh=`#ifdef USE_ENVMAP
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
#endif`,qh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zh=`#ifdef USE_ENVMAP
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
#endif`,$h=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,jh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jh=`#ifdef USE_GRADIENTMAP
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
}`,tu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,eu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,iu=`uniform bool receiveShadow;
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
#endif`,su=`#ifdef USE_ENVMAP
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
#endif`,ou=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ru=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,au=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lu=`PhysicalMaterial material;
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
#endif`,hu=`struct PhysicalMaterial {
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
}`,uu=`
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
#endif`,du=`#if defined( RE_IndirectDiffuse )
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
#endif`,fu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_u=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mu=`#if defined( USE_POINTS_UV )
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
#endif`,Su=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Eu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Au=`#ifdef USE_MORPHTARGETS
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
#endif`,Ru=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Iu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Du=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fu=`#ifdef USE_NORMALMAP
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
#endif`,Uu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ku=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ou=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zu=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bu=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gu=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$u=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ju=`float getShadowMask() {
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
}`,Ku=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qu=`#ifdef USE_SKINNING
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
#endif`,Ju=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,td=`#ifdef USE_SKINNING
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
#endif`,ed=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,id=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,od=`#ifdef USE_TRANSMISSION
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
#endif`,rd=`#ifdef USE_TRANSMISSION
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
#endif`,ad=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ld=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const ud=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dd=`uniform sampler2D t2D;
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
}`,fd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_d=`#include <common>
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
}`,xd=`#if DEPTH_PACKING == 3200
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
}`,vd=`#define DISTANCE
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
}`,yd=`#define DISTANCE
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
}`,Md=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wd=`uniform float scale;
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
}`,bd=`uniform vec3 diffuse;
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
}`,Td=`#include <common>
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
}`,Ed=`uniform vec3 diffuse;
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
}`,Ad=`#define LAMBERT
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
}`,Rd=`#define LAMBERT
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
}`,Pd=`#define MATCAP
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
}`,Cd=`#define MATCAP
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
}`,Id=`#define NORMAL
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
}`,Ld=`#define NORMAL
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
}`,Dd=`#define PHONG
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
}`,Fd=`#define PHONG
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
}`,Ud=`#define STANDARD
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
}`,kd=`#define STANDARD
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
}`,Od=`#define TOON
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
}`,Nd=`#define TOON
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
}`,zd=`uniform float size;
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
}`,Bd=`uniform vec3 diffuse;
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
}`,Vd=`#include <common>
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
}`,Gd=`uniform vec3 color;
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
}`,Hd=`uniform float rotation;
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
}`,Wd=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:dh,alphahash_pars_fragment:fh,alphamap_fragment:ph,alphamap_pars_fragment:mh,alphatest_fragment:gh,alphatest_pars_fragment:_h,aomap_fragment:xh,aomap_pars_fragment:vh,batching_pars_vertex:yh,batching_vertex:Mh,begin_vertex:Sh,beginnormal_vertex:wh,bsdfs:bh,iridescence_fragment:Th,bumpmap_pars_fragment:Eh,clipping_planes_fragment:Ah,clipping_planes_pars_fragment:Rh,clipping_planes_pars_vertex:Ph,clipping_planes_vertex:Ch,color_fragment:Ih,color_pars_fragment:Lh,color_pars_vertex:Dh,color_vertex:Fh,common:Uh,cube_uv_reflection_fragment:kh,defaultnormal_vertex:Oh,displacementmap_pars_vertex:Nh,displacementmap_vertex:zh,emissivemap_fragment:Bh,emissivemap_pars_fragment:Vh,colorspace_fragment:Gh,colorspace_pars_fragment:Hh,envmap_fragment:Wh,envmap_common_pars_fragment:Xh,envmap_pars_fragment:Yh,envmap_pars_vertex:qh,envmap_physical_pars_fragment:su,envmap_vertex:Zh,fog_vertex:$h,fog_pars_vertex:jh,fog_fragment:Kh,fog_pars_fragment:Qh,gradientmap_pars_fragment:Jh,lightmap_pars_fragment:tu,lights_lambert_fragment:eu,lights_lambert_pars_fragment:nu,lights_pars_begin:iu,lights_toon_fragment:ou,lights_toon_pars_fragment:ru,lights_phong_fragment:au,lights_phong_pars_fragment:cu,lights_physical_fragment:lu,lights_physical_pars_fragment:hu,lights_fragment_begin:uu,lights_fragment_maps:du,lights_fragment_end:fu,logdepthbuf_fragment:pu,logdepthbuf_pars_fragment:mu,logdepthbuf_pars_vertex:gu,logdepthbuf_vertex:_u,map_fragment:xu,map_pars_fragment:vu,map_particle_fragment:yu,map_particle_pars_fragment:Mu,metalnessmap_fragment:Su,metalnessmap_pars_fragment:wu,morphinstance_vertex:bu,morphcolor_vertex:Tu,morphnormal_vertex:Eu,morphtarget_pars_vertex:Au,morphtarget_vertex:Ru,normal_fragment_begin:Pu,normal_fragment_maps:Cu,normal_pars_fragment:Iu,normal_pars_vertex:Lu,normal_vertex:Du,normalmap_pars_fragment:Fu,clearcoat_normal_fragment_begin:Uu,clearcoat_normal_fragment_maps:ku,clearcoat_pars_fragment:Ou,iridescence_pars_fragment:Nu,opaque_fragment:zu,packing:Bu,premultiplied_alpha_fragment:Vu,project_vertex:Gu,dithering_fragment:Hu,dithering_pars_fragment:Wu,roughnessmap_fragment:Xu,roughnessmap_pars_fragment:Yu,shadowmap_pars_fragment:qu,shadowmap_pars_vertex:Zu,shadowmap_vertex:$u,shadowmask_pars_fragment:ju,skinbase_vertex:Ku,skinning_pars_vertex:Qu,skinning_vertex:Ju,skinnormal_vertex:td,specularmap_fragment:ed,specularmap_pars_fragment:nd,tonemapping_fragment:id,tonemapping_pars_fragment:sd,transmission_fragment:od,transmission_pars_fragment:rd,uv_pars_fragment:ad,uv_pars_vertex:cd,uv_vertex:ld,worldpos_vertex:hd,background_vert:ud,background_frag:dd,backgroundCube_vert:fd,backgroundCube_frag:pd,cube_vert:md,cube_frag:gd,depth_vert:_d,depth_frag:xd,distanceRGBA_vert:vd,distanceRGBA_frag:yd,equirect_vert:Md,equirect_frag:Sd,linedashed_vert:wd,linedashed_frag:bd,meshbasic_vert:Td,meshbasic_frag:Ed,meshlambert_vert:Ad,meshlambert_frag:Rd,meshmatcap_vert:Pd,meshmatcap_frag:Cd,meshnormal_vert:Id,meshnormal_frag:Ld,meshphong_vert:Dd,meshphong_frag:Fd,meshphysical_vert:Ud,meshphysical_frag:kd,meshtoon_vert:Od,meshtoon_frag:Nd,points_vert:zd,points_frag:Bd,shadow_vert:Vd,shadow_frag:Gd,sprite_vert:Hd,sprite_frag:Wd},ct={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},hn={basic:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Re([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Re([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Re([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Re([ct.points,ct.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Re([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Re([ct.common,ct.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Re([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Re([ct.sprite,ct.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Re([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Re([ct.lights,ct.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};hn.physical={uniforms:Re([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const Ms={r:0,b:0,g:0},Zn=new rn,Xd=new ue;function Yd(s,t,e,n,i,o,a){const r=new Ut(0);let c=o===!0?0:1,l,h,u=null,d=0,p=null;function _(x){let v=x.isScene===!0?x.background:null;return v&&v.isTexture&&(v=(x.backgroundBlurriness>0?e:t).get(v)),v}function g(x){let v=!1;const T=_(x);T===null?f(r,c):T&&T.isColor&&(f(T,1),v=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(x,v){const T=_(v);T&&(T.isCubeTexture||T.mapping===Bs)?(h===void 0&&(h=new it(new Lt(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Di(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Zn.copy(v.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xd.makeRotationFromEuler(Zn)),h.material.toneMapped=Qt.getTransfer(T.colorSpace)!==oe,(u!==T||d!==T.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=T,d=T.version,p=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new it(new Vs(2,2),new Bn({name:"BackgroundMaterial",uniforms:Di(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Qt.getTransfer(T.colorSpace)!==oe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||d!==T.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=T,d=T.version,p=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,v){x.getRGB(Ms,vc(s)),n.buffers.color.setClear(Ms.r,Ms.g,Ms.b,v,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return r},setClearColor:function(x,v=1){r.set(x),c=v,f(r,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(r,c)},render:g,addToRenderList:m,dispose:M}}function qd(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,a=!1;function r(y,P,N,k,H){let Z=!1;const W=u(k,N,P);o!==W&&(o=W,l(o.object)),Z=p(y,k,N,H),Z&&_(y,k,N,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(y,P,N,k),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function u(y,P,N){const k=N.wireframe===!0;let H=n[y.id];H===void 0&&(H={},n[y.id]=H);let Z=H[P.id];Z===void 0&&(Z={},H[P.id]=Z);let W=Z[k];return W===void 0&&(W=d(c()),Z[k]=W),W}function d(y){const P=[],N=[],k=[];for(let H=0;H<e;H++)P[H]=0,N[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:k,object:y,attributes:{},index:null}}function p(y,P,N,k){const H=o.attributes,Z=P.attributes;let W=0;const q=N.getAttributes();for(const V in q)if(q[V].location>=0){const ot=H[V];let z=Z[V];if(z===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(z=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(z=y.instanceColor)),ot===void 0||ot.attribute!==z||z&&ot.data!==z.data)return!0;W++}return o.attributesNum!==W||o.index!==k}function _(y,P,N,k){const H={},Z=P.attributes;let W=0;const q=N.getAttributes();for(const V in q)if(q[V].location>=0){let ot=Z[V];ot===void 0&&(V==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),V==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor));const z={};z.attribute=ot,ot&&ot.data&&(z.data=ot.data),H[V]=z,W++}o.attributes=H,o.attributesNum=W,o.index=k}function g(){const y=o.newAttributes;for(let P=0,N=y.length;P<N;P++)y[P]=0}function m(y){f(y,0)}function f(y,P){const N=o.newAttributes,k=o.enabledAttributes,H=o.attributeDivisors;N[y]=1,k[y]===0&&(s.enableVertexAttribArray(y),k[y]=1),H[y]!==P&&(s.vertexAttribDivisor(y,P),H[y]=P)}function M(){const y=o.newAttributes,P=o.enabledAttributes;for(let N=0,k=P.length;N<k;N++)P[N]!==y[N]&&(s.disableVertexAttribArray(N),P[N]=0)}function x(y,P,N,k,H,Z,W){W===!0?s.vertexAttribIPointer(y,P,N,H,Z):s.vertexAttribPointer(y,P,N,k,H,Z)}function v(y,P,N,k){g();const H=k.attributes,Z=N.getAttributes(),W=P.defaultAttributeValues;for(const q in Z){const V=Z[q];if(V.location>=0){let nt=H[q];if(nt===void 0&&(q==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),q==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),nt!==void 0){const ot=nt.normalized,z=nt.itemSize,J=t.get(nt);if(J===void 0)continue;const rt=J.buffer,Y=J.type,tt=J.bytesPerElement,_t=Y===s.INT||Y===s.UNSIGNED_INT||nt.gpuType===vr;if(nt.isInterleavedBufferAttribute){const at=nt.data,Rt=at.stride,It=nt.offset;if(at.isInstancedInterleavedBuffer){for(let Gt=0;Gt<V.locationSize;Gt++)f(V.location+Gt,at.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Gt=0;Gt<V.locationSize;Gt++)m(V.location+Gt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Gt=0;Gt<V.locationSize;Gt++)x(V.location+Gt,z/V.locationSize,Y,ot,Rt*tt,(It+z/V.locationSize*Gt)*tt,_t)}else{if(nt.isInstancedBufferAttribute){for(let at=0;at<V.locationSize;at++)f(V.location+at,nt.meshPerAttribute);y.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let at=0;at<V.locationSize;at++)m(V.location+at);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let at=0;at<V.locationSize;at++)x(V.location+at,z/V.locationSize,Y,ot,z*tt,z/V.locationSize*at*tt,_t)}}else if(W!==void 0){const ot=W[q];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(V.location,ot);break;case 3:s.vertexAttrib3fv(V.location,ot);break;case 4:s.vertexAttrib4fv(V.location,ot);break;default:s.vertexAttrib1fv(V.location,ot)}}}}M()}function T(){C();for(const y in n){const P=n[y];for(const N in P){const k=P[N];for(const H in k)h(k[H].object),delete k[H];delete P[N]}delete n[y]}}function A(y){if(n[y.id]===void 0)return;const P=n[y.id];for(const N in P){const k=P[N];for(const H in k)h(k[H].object),delete k[H];delete P[N]}delete n[y.id]}function E(y){for(const P in n){const N=n[P];if(N[y.id]===void 0)continue;const k=N[y.id];for(const H in k)h(k[H].object),delete k[H];delete N[y.id]}}function C(){w(),a=!0,o!==i&&(o=i,l(o.object))}function w(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:C,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:E,initAttributes:g,enableAttribute:m,disableUnusedAttributes:M}}function Zd(s,t,e){let n;function i(l){n=l}function o(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function r(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let _=0;_<u;_++)p+=h[_];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<l.length;_++)a(l[_],h[_],d[_]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let _=0;for(let g=0;g<u;g++)_+=h[g]*d[g];e.update(_,n,1)}}this.setMode=i,this.render=o,this.renderInstances=a,this.renderMultiDraw=r,this.renderMultiDrawInstances=c}function $d(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==nn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(E){const C=E===ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Tn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Sn&&!C)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),M=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,A=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:r,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:T,maxSamples:A}}function jd(s){const t=this;let e=null,n=0,i=!1,o=!1;const a=new jn,r=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const _=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||_===null||_.length===0||o&&!m)o?h(null):l();else{const M=o?0:n,x=M*4;let v=f.clippingState||null;c.value=v,v=h(_,d,x,p);for(let T=0;T!==x;++T)v[T]=e[T];f.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,_){const g=u!==null?u.length:0;let m=null;if(g!==0){if(m=c.value,_!==!0||m===null){const f=p+g*4,M=d.matrixWorldInverse;r.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,v=p;x!==g;++x,v+=4)a.copy(u[x]).applyMatrix4(M,r),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Kd(s){let t=new WeakMap;function e(a,r){return r===zo?a.mapping=Ri:r===Bo&&(a.mapping=Pi),a}function n(a){if(a&&a.isTexture){const r=a.mapping;if(r===zo||r===Bo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new jl(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const r=a.target;r.removeEventListener("dispose",i);const c=t.get(r);c!==void 0&&(t.delete(r),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const wi=4,ua=[.125,.215,.35,.446,.526,.582],Jn=20,xo=new ah,da=new Ut;let vo=null,yo=0,Mo=0,So=!1;const Kn=(1+Math.sqrt(5))/2,vi=1/Kn,fa=[new U(-Kn,vi,0),new U(Kn,vi,0),new U(-vi,0,Kn),new U(vi,0,Kn),new U(0,Kn,-vi),new U(0,Kn,vi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class pa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_a(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ga(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(vo,yo,Mo),this._renderer.xr.enabled=So,t.scissorTest=!1,Ss(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),vo=this._renderer.getRenderTarget(),yo=this._renderer.getActiveCubeFace(),Mo=this._renderer.getActiveMipmapLevel(),So=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:ji,format:nn,colorSpace:Li,depthBuffer:!1},i=ma(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ma(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qd(o)),this._blurMaterial=Jd(o,t,e)}return i}_compileMaterial(t){const e=new it(this._lodPlanes[0],t);this._renderer.compile(e,xo)}_sceneToCubeUV(t,e,n,i){const r=new Fe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(da),h.toneMapping=Nn,h.autoClear=!1;const p=new gc({name:"PMREM.Background",side:ke,depthWrite:!1,depthTest:!1}),_=new it(new Lt,p);let g=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,g=!0):(p.color.copy(da),g=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(r.up.set(0,c[f],0),r.lookAt(l[f],0,0)):M===1?(r.up.set(0,0,c[f]),r.lookAt(0,l[f],0)):(r.up.set(0,c[f],0),r.lookAt(0,0,l[f]));const x=this._cubeSize;Ss(i,M*x,f>2?x:0,x,x),h.setRenderTarget(i),g&&h.render(_,r),h.render(t,r)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ri||t.mapping===Pi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=_a()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ga());const o=i?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],o),r=o.uniforms;r.envMap.value=t;const c=this._cubeSize;Ss(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,xo)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const a=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),r=fa[(i-o-1)%fa.length];this._blur(t,o-1,o,a,r)}e.autoClear=n}_blur(t,e,n,i,o){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",o),this._halfBlur(a,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,a,r){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new it(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,_=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Jn-1),g=o/_,m=isFinite(o)?1+Math.floor(h*g):Jn;m>Jn&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Jn}`);const f=[];let M=0;for(let E=0;E<Jn;++E){const C=E/g,w=Math.exp(-C*C/2);f.push(w),E===0?M+=w:E<m&&(M+=2*w)}for(let E=0;E<f.length;E++)f[E]=f[E]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",r&&(d.poleAxis.value=r);const{_lodMax:x}=this;d.dTheta.value=_,d.mipInt.value=x-n;const v=this._sizeLods[i],T=3*v*(i>x-wi?i-x+wi:0),A=4*(this._cubeSize-v);Ss(e,T,A,3*v,2*v),c.setRenderTarget(e),c.render(u,xo)}}function Qd(s){const t=[],e=[],n=[];let i=s;const o=s-wi+1+ua.length;for(let a=0;a<o;a++){const r=Math.pow(2,i);e.push(r);let c=1/r;a>s-wi?c=ua[a-s+wi-1]:a===0&&(c=0),n.push(c);const l=1/(r-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,_=6,g=3,m=2,f=1,M=new Float32Array(g*_*p),x=new Float32Array(m*_*p),v=new Float32Array(f*_*p);for(let A=0;A<p;A++){const E=A%3*2/3-1,C=A>2?0:-1,w=[E,C,0,E+2/3,C,0,E+2/3,C+1,0,E,C,0,E+2/3,C+1,0,E,C+1,0];M.set(w,g*_*A),x.set(d,m*_*A);const y=[A,A,A,A,A,A];v.set(y,f*_*A)}const T=new an;T.setAttribute("position",new on(M,g)),T.setAttribute("uv",new on(x,m)),T.setAttribute("faceIndex",new on(v,f)),t.push(T),i>wi&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ma(s,t,e){const n=new ii(s,t,e);return n.texture.mapping=Bs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ss(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Jd(s,t,e){const n=new Float32Array(Jn),i=new U(0,1,0);return new Bn({name:"SphericalGaussianBlur",defines:{n:Jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function ga(){return new Bn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Rr(),fragmentShader:`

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
		`,blending:On,depthTest:!1,depthWrite:!1})}function _a(){return new Bn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Rr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:On,depthTest:!1,depthWrite:!1})}function Rr(){return`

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
	`}function tf(s){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const c=r.mapping,l=c===zo||c===Bo,h=c===Ri||c===Pi;if(l||h){let u=t.get(r);const d=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==d)return e===null&&(e=new pa(s)),u=l?e.fromEquirectangular(r,u):e.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),u.texture;if(u!==void 0)return u.texture;{const p=r.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new pa(s)),u=l?e.fromEquirectangular(r):e.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,t.set(r,u),r.addEventListener("dispose",o),u.texture):null}}}return r}function i(r){let c=0;const l=6;for(let h=0;h<l;h++)r[h]!==void 0&&c++;return c===l}function o(r){const c=r.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ef(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Mi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function nf(s,t,e,n){const i={},o=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const _ in d.attributes)t.remove(d.attributes[_]);d.removeEventListener("dispose",a),delete i[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function r(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function l(u){const d=[],p=u.index,_=u.attributes.position;let g=0;if(p!==null){const M=p.array;g=p.version;for(let x=0,v=M.length;x<v;x+=3){const T=M[x+0],A=M[x+1],E=M[x+2];d.push(T,A,A,E,E,T)}}else if(_!==void 0){const M=_.array;g=_.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const T=x+0,A=x+1,E=x+2;d.push(T,A,A,E,E,T)}}else return;const m=new(uc(d)?xc:_c)(d,1);m.version=g;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return o.get(u)}return{get:r,update:c,getWireframeAttribute:h}}function sf(s,t,e){let n;function i(d){n=d}let o,a;function r(d){o=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,o,d*a),e.update(p,n,1)}function l(d,p,_){_!==0&&(s.drawElementsInstanced(n,p,o,d*a,_),e.update(p,n,_))}function h(d,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,_);let m=0;for(let f=0;f<_;f++)m+=p[f];e.update(m,n,1)}function u(d,p,_,g){if(_===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,g,0,_);let f=0;for(let M=0;M<_;M++)f+=p[M]*g[M];e.update(f,n,1)}}this.setMode=i,this.setIndex=r,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function of(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,a,r){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=r*(o/3);break;case s.LINES:e.lines+=r*(o/2);break;case s.LINE_STRIP:e.lines+=r*(o-1);break;case s.LINE_LOOP:e.lines+=r*o;break;case s.POINTS:e.points+=r*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rf(s,t,e){const n=new WeakMap,i=new re;function o(a,r,c){const l=a.morphTargetInfluences,h=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(r);if(d===void 0||d.count!==u){let y=function(){C.dispose(),n.delete(r),r.removeEventListener("dispose",y)};var p=y;d!==void 0&&d.texture.dispose();const _=r.morphAttributes.position!==void 0,g=r.morphAttributes.normal!==void 0,m=r.morphAttributes.color!==void 0,f=r.morphAttributes.position||[],M=r.morphAttributes.normal||[],x=r.morphAttributes.color||[];let v=0;_===!0&&(v=1),g===!0&&(v=2),m===!0&&(v=3);let T=r.attributes.position.count*v,A=1;T>t.maxTextureSize&&(A=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const E=new Float32Array(T*A*4*u),C=new fc(E,T,A,u);C.type=Sn,C.needsUpdate=!0;const w=v*4;for(let P=0;P<u;P++){const N=f[P],k=M[P],H=x[P],Z=T*A*4*P;for(let W=0;W<N.count;W++){const q=W*w;_===!0&&(i.fromBufferAttribute(N,W),E[Z+q+0]=i.x,E[Z+q+1]=i.y,E[Z+q+2]=i.z,E[Z+q+3]=0),g===!0&&(i.fromBufferAttribute(k,W),E[Z+q+4]=i.x,E[Z+q+5]=i.y,E[Z+q+6]=i.z,E[Z+q+7]=0),m===!0&&(i.fromBufferAttribute(H,W),E[Z+q+8]=i.x,E[Z+q+9]=i.y,E[Z+q+10]=i.z,E[Z+q+11]=H.itemSize===4?i.w:1)}}d={count:u,texture:C,size:new Jt(T,A)},n.set(r,d),r.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let _=0;for(let m=0;m<l.length;m++)_+=l[m];const g=r.morphTargetsRelative?1:1-_;c.getUniforms().setValue(s,"morphTargetBaseInfluence",g),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function af(s,t,e,n){let i=new WeakMap;function o(c){const l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",r)===!1&&c.addEventListener("dispose",r),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function r(c){const l=c.target;l.removeEventListener("dispose",r),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:a}}const Tc=new Ce,xa=new Sc(1,1),Ec=new fc,Ac=new Dl,Rc=new Mc,va=[],ya=[],Ma=new Float32Array(16),Sa=new Float32Array(9),wa=new Float32Array(4);function ki(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=va[i];if(o===void 0&&(o=new Float32Array(i),va[i]=o),t!==0){n.toArray(o,0);for(let a=1,r=0;a!==t;++a)r+=e,s[a].toArray(o,r)}return o}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hs(s,t){let e=ya[t];e===void 0&&(e=new Int32Array(t),ya[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function cf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function lf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),ve(e,t)}}function hf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),ve(e,t)}}function uf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),ve(e,t)}}function df(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;wa.set(n),s.uniformMatrix2fv(this.addr,!1,wa),ve(e,n)}}function ff(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Sa.set(n),s.uniformMatrix3fv(this.addr,!1,Sa),ve(e,n)}}function pf(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Ma.set(n),s.uniformMatrix4fv(this.addr,!1,Ma),ve(e,n)}}function mf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),ve(e,t)}}function _f(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),ve(e,t)}}function xf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),ve(e,t)}}function vf(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function yf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),ve(e,t)}}function Mf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),ve(e,t)}}function Sf(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),ve(e,t)}}function wf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(xa.compareFunction=hc,o=xa):o=Tc,e.setTexture2D(t||o,i)}function bf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ac,i)}function Tf(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Rc,i)}function Ef(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Ec,i)}function Af(s){switch(s){case 5126:return cf;case 35664:return lf;case 35665:return hf;case 35666:return uf;case 35674:return df;case 35675:return ff;case 35676:return pf;case 5124:case 35670:return mf;case 35667:case 35671:return gf;case 35668:case 35672:return _f;case 35669:case 35673:return xf;case 5125:return vf;case 36294:return yf;case 36295:return Mf;case 36296:return Sf;case 35678:case 36198:case 36298:case 36306:case 35682:return wf;case 35679:case 36299:case 36307:return bf;case 35680:case 36300:case 36308:case 36293:return Tf;case 36289:case 36303:case 36311:case 36292:return Ef}}function Rf(s,t){s.uniform1fv(this.addr,t)}function Pf(s,t){const e=ki(t,this.size,2);s.uniform2fv(this.addr,e)}function Cf(s,t){const e=ki(t,this.size,3);s.uniform3fv(this.addr,e)}function If(s,t){const e=ki(t,this.size,4);s.uniform4fv(this.addr,e)}function Lf(s,t){const e=ki(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Df(s,t){const e=ki(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ff(s,t){const e=ki(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Uf(s,t){s.uniform1iv(this.addr,t)}function kf(s,t){s.uniform2iv(this.addr,t)}function Of(s,t){s.uniform3iv(this.addr,t)}function Nf(s,t){s.uniform4iv(this.addr,t)}function zf(s,t){s.uniform1uiv(this.addr,t)}function Bf(s,t){s.uniform2uiv(this.addr,t)}function Vf(s,t){s.uniform3uiv(this.addr,t)}function Gf(s,t){s.uniform4uiv(this.addr,t)}function Hf(s,t,e){const n=this.cache,i=t.length,o=Hs(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),ve(n,o));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Tc,o[a])}function Wf(s,t,e){const n=this.cache,i=t.length,o=Hs(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),ve(n,o));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ac,o[a])}function Xf(s,t,e){const n=this.cache,i=t.length,o=Hs(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),ve(n,o));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Rc,o[a])}function Yf(s,t,e){const n=this.cache,i=t.length,o=Hs(e,i);xe(n,o)||(s.uniform1iv(this.addr,o),ve(n,o));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Ec,o[a])}function qf(s){switch(s){case 5126:return Rf;case 35664:return Pf;case 35665:return Cf;case 35666:return If;case 35674:return Lf;case 35675:return Df;case 35676:return Ff;case 5124:case 35670:return Uf;case 35667:case 35671:return kf;case 35668:case 35672:return Of;case 35669:case 35673:return Nf;case 5125:return zf;case 36294:return Bf;case 36295:return Vf;case 36296:return Gf;case 35678:case 36198:case 36298:case 36306:case 35682:return Hf;case 35679:case 36299:case 36307:return Wf;case 35680:case 36300:case 36308:case 36293:return Xf;case 36289:case 36303:case 36311:case 36292:return Yf}}class Zf{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Af(e.type)}}class $f{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qf(e.type)}}class jf{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,a=i.length;o!==a;++o){const r=i[o];r.setValue(t,e[r.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function ba(s,t){s.seq.push(t),s.map[t.id]=t}function Kf(s,t,e){const n=s.name,i=n.length;for(wo.lastIndex=0;;){const o=wo.exec(n),a=wo.lastIndex;let r=o[1];const c=o[2]==="]",l=o[3];if(c&&(r=r|0),l===void 0||l==="["&&a+2===i){ba(e,l===void 0?new Zf(r,s,t):new $f(r,s,t));break}else{let u=e.map[r];u===void 0&&(u=new jf(r),ba(e,u)),e=u}}}class Fs{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),a=t.getUniformLocation(e,o.name);Kf(o,a,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,a=e.length;o!==a;++o){const r=e[o],c=n[r.id];c.needsUpdate!==!1&&r.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ta(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Qf=37297;let Jf=0;function tp(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let a=i;a<o;a++){const r=a+1;n.push(`${r===t?">":" "} ${r}: ${e[a]}`)}return n.join(`
`)}const Ea=new Bt;function ep(s){Qt._getMatrix(Ea,Qt.workingColorSpace,s);const t=`mat3( ${Ea.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(s)){case Us:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Aa(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const a=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+tp(s.getShaderSource(t),a)}else return i}function np(s,t){const e=ep(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ip(s,t){let e;switch(t){case rl:e="Linear";break;case al:e="Reinhard";break;case cl:e="Cineon";break;case Ka:e="ACESFilmic";break;case hl:e="AgX";break;case ul:e="Neutral";break;case ll:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ws=new U;function sp(){Qt.getLuminanceCoefficients(ws);const s=ws.x.toFixed(4),t=ws.y.toFixed(4),e=ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function op(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yi).join(`
`)}function rp(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ap(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),a=o.name;let r=1;o.type===s.FLOAT_MAT2&&(r=2),o.type===s.FLOAT_MAT3&&(r=3),o.type===s.FLOAT_MAT4&&(r=4),e[a]={type:o.type,location:s.getAttribLocation(t,a),locationSize:r}}return e}function Yi(s){return s!==""}function Ra(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pa(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const cp=/^[ \t]*#include +<([\w\d./]+)>/gm;function pr(s){return s.replace(cp,hp)}const lp=new Map;function hp(s,t){let e=Vt[t];if(e===void 0){const n=lp.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return pr(e)}const up=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ca(s){return s.replace(up,dp)}function dp(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Ia(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function fp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Za?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===$a?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===yn&&(t="SHADOWMAP_TYPE_VSM"),t}function pp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ri:case Pi:t="ENVMAP_TYPE_CUBE";break;case Bs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function mp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Pi:t="ENVMAP_MODE_REFRACTION";break}return t}function gp(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ja:t="ENVMAP_BLENDING_MULTIPLY";break;case sl:t="ENVMAP_BLENDING_MIX";break;case ol:t="ENVMAP_BLENDING_ADD";break}return t}function _p(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function xp(s,t,e,n){const i=s.getContext(),o=e.defines;let a=e.vertexShader,r=e.fragmentShader;const c=fp(e),l=pp(e),h=mp(e),u=gp(e),d=_p(e),p=op(e),_=rp(o),g=i.createProgram();let m,f,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yi).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Yi).join(`
`),f.length>0&&(f+=`
`)):(m=[Ia(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yi).join(`
`),f=[Ia(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Nn?ip("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,np("linearToOutputTexel",e.outputColorSpace),sp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Yi).join(`
`)),a=pr(a),a=Ra(a,e),a=Pa(a,e),r=pr(r),r=Ra(r,e),r=Pa(r,e),a=Ca(a),r=Ca(r),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Hr?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const x=M+m+a,v=M+f+r,T=Ta(i,i.VERTEX_SHADER,x),A=Ta(i,i.FRAGMENT_SHADER,v);i.attachShader(g,T),i.attachShader(g,A),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function E(P){if(s.debug.checkShaderErrors){const N=i.getProgramInfoLog(g).trim(),k=i.getShaderInfoLog(T).trim(),H=i.getShaderInfoLog(A).trim();let Z=!0,W=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,T,A);else{const q=Aa(i,T,"vertex"),V=Aa(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+N+`
`+q+`
`+V)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||H==="")&&(W=!1);W&&(P.diagnostics={runnable:Z,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:H,prefix:f}})}i.deleteShader(T),i.deleteShader(A),C=new Fs(i,g),w=ap(i,g)}let C;this.getUniforms=function(){return C===void 0&&E(this),C};let w;this.getAttributes=function(){return w===void 0&&E(this),w};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,Qf)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jf++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=A,this}let vp=0;class yp{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(o)===!1&&(a.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Mp(t),e.set(t,n)),n}}class Mp{constructor(t){this.id=vp++,this.code=t,this.usedTimes=0}}function Sp(s,t,e,n,i,o,a){const r=new pc,c=new yp,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,y,P,N,k){const H=N.fog,Z=k.geometry,W=w.isMeshStandardMaterial?N.environment:null,q=(w.isMeshStandardMaterial?e:t).get(w.envMap||W),V=q&&q.mapping===Bs?q.image.height:null,nt=_[w.type];w.precision!==null&&(p=i.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));const ot=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,z=ot!==void 0?ot.length:0;let J=0;Z.morphAttributes.position!==void 0&&(J=1),Z.morphAttributes.normal!==void 0&&(J=2),Z.morphAttributes.color!==void 0&&(J=3);let rt,Y,tt,_t;if(nt){const ne=hn[nt];rt=ne.vertexShader,Y=ne.fragmentShader}else rt=w.vertexShader,Y=w.fragmentShader,c.update(w),tt=c.getVertexShaderID(w),_t=c.getFragmentShaderID(w);const at=s.getRenderTarget(),Rt=s.state.buffers.depth.getReversed(),It=k.isInstancedMesh===!0,Gt=k.isBatchedMesh===!0,ae=!!w.map,Zt=!!w.matcap,le=!!q,I=!!w.aoMap,Oe=!!w.lightMap,Wt=!!w.bumpMap,Xt=!!w.normalMap,bt=!!w.displacementMap,ie=!!w.emissiveMap,wt=!!w.metalnessMap,R=!!w.roughnessMap,S=w.anisotropy>0,O=w.clearcoat>0,j=w.dispersion>0,Q=w.iridescence>0,$=w.sheen>0,St=w.transmission>0,ht=S&&!!w.anisotropyMap,xt=O&&!!w.clearcoatMap,Yt=O&&!!w.clearcoatNormalMap,st=O&&!!w.clearcoatRoughnessMap,vt=Q&&!!w.iridescenceMap,Et=Q&&!!w.iridescenceThicknessMap,Pt=$&&!!w.sheenColorMap,ut=$&&!!w.sheenRoughnessMap,Ot=!!w.specularMap,Nt=!!w.specularColorMap,se=!!w.specularIntensityMap,L=St&&!!w.transmissionMap,lt=St&&!!w.thicknessMap,X=!!w.gradientMap,K=!!w.alphaMap,mt=w.alphaTest>0,pt=!!w.alphaHash,zt=!!w.extensions;let de=Nn;w.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(de=s.toneMapping);const we={shaderID:nt,shaderType:w.type,shaderName:w.name,vertexShader:rt,fragmentShader:Y,defines:w.defines,customVertexShaderID:tt,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Gt,batchingColor:Gt&&k._colorsTexture!==null,instancing:It,instancingColor:It&&k.instanceColor!==null,instancingMorph:It&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:Li,alphaToCoverage:!!w.alphaToCoverage,map:ae,matcap:Zt,envMap:le,envMapMode:le&&q.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:Oe,bumpMap:Wt,normalMap:Xt,displacementMap:d&&bt,emissiveMap:ie,normalMapObjectSpace:Xt&&w.normalMapType===ml,normalMapTangentSpace:Xt&&w.normalMapType===lc,metalnessMap:wt,roughnessMap:R,anisotropy:S,anisotropyMap:ht,clearcoat:O,clearcoatMap:xt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:st,dispersion:j,iridescence:Q,iridescenceMap:vt,iridescenceThicknessMap:Et,sheen:$,sheenColorMap:Pt,sheenRoughnessMap:ut,specularMap:Ot,specularColorMap:Nt,specularIntensityMap:se,transmission:St,transmissionMap:L,thicknessMap:lt,gradientMap:X,opaque:w.transparent===!1&&w.blending===bi&&w.alphaToCoverage===!1,alphaMap:K,alphaTest:mt,alphaHash:pt,combine:w.combine,mapUv:ae&&g(w.map.channel),aoMapUv:I&&g(w.aoMap.channel),lightMapUv:Oe&&g(w.lightMap.channel),bumpMapUv:Wt&&g(w.bumpMap.channel),normalMapUv:Xt&&g(w.normalMap.channel),displacementMapUv:bt&&g(w.displacementMap.channel),emissiveMapUv:ie&&g(w.emissiveMap.channel),metalnessMapUv:wt&&g(w.metalnessMap.channel),roughnessMapUv:R&&g(w.roughnessMap.channel),anisotropyMapUv:ht&&g(w.anisotropyMap.channel),clearcoatMapUv:xt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:vt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ut&&g(w.sheenRoughnessMap.channel),specularMapUv:Ot&&g(w.specularMap.channel),specularColorMapUv:Nt&&g(w.specularColorMap.channel),specularIntensityMapUv:se&&g(w.specularIntensityMap.channel),transmissionMapUv:L&&g(w.transmissionMap.channel),thicknessMapUv:lt&&g(w.thicknessMap.channel),alphaMapUv:K&&g(w.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Xt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!Z.attributes.uv&&(ae||K),fog:!!H,useFog:w.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:k.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:ae&&w.map.isVideoTexture===!0&&Qt.getTransfer(w.map.colorSpace)===oe,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(w.emissiveMap.colorSpace)===oe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===tn,flipSided:w.side===ke,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:zt&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(zt&&w.extensions.multiDraw===!0||Gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function f(w){const y=[];if(w.shaderID?y.push(w.shaderID):(y.push(w.customVertexShaderID),y.push(w.customFragmentShaderID)),w.defines!==void 0)for(const P in w.defines)y.push(P),y.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(M(y,w),x(y,w),y.push(s.outputColorSpace)),y.push(w.customProgramCacheKey),y.join()}function M(w,y){w.push(y.precision),w.push(y.outputColorSpace),w.push(y.envMapMode),w.push(y.envMapCubeUVHeight),w.push(y.mapUv),w.push(y.alphaMapUv),w.push(y.lightMapUv),w.push(y.aoMapUv),w.push(y.bumpMapUv),w.push(y.normalMapUv),w.push(y.displacementMapUv),w.push(y.emissiveMapUv),w.push(y.metalnessMapUv),w.push(y.roughnessMapUv),w.push(y.anisotropyMapUv),w.push(y.clearcoatMapUv),w.push(y.clearcoatNormalMapUv),w.push(y.clearcoatRoughnessMapUv),w.push(y.iridescenceMapUv),w.push(y.iridescenceThicknessMapUv),w.push(y.sheenColorMapUv),w.push(y.sheenRoughnessMapUv),w.push(y.specularMapUv),w.push(y.specularColorMapUv),w.push(y.specularIntensityMapUv),w.push(y.transmissionMapUv),w.push(y.thicknessMapUv),w.push(y.combine),w.push(y.fogExp2),w.push(y.sizeAttenuation),w.push(y.morphTargetsCount),w.push(y.morphAttributeCount),w.push(y.numDirLights),w.push(y.numPointLights),w.push(y.numSpotLights),w.push(y.numSpotLightMaps),w.push(y.numHemiLights),w.push(y.numRectAreaLights),w.push(y.numDirLightShadows),w.push(y.numPointLightShadows),w.push(y.numSpotLightShadows),w.push(y.numSpotLightShadowsWithMaps),w.push(y.numLightProbes),w.push(y.shadowMapType),w.push(y.toneMapping),w.push(y.numClippingPlanes),w.push(y.numClipIntersection),w.push(y.depthPacking)}function x(w,y){r.disableAll(),y.supportsVertexTextures&&r.enable(0),y.instancing&&r.enable(1),y.instancingColor&&r.enable(2),y.instancingMorph&&r.enable(3),y.matcap&&r.enable(4),y.envMap&&r.enable(5),y.normalMapObjectSpace&&r.enable(6),y.normalMapTangentSpace&&r.enable(7),y.clearcoat&&r.enable(8),y.iridescence&&r.enable(9),y.alphaTest&&r.enable(10),y.vertexColors&&r.enable(11),y.vertexAlphas&&r.enable(12),y.vertexUv1s&&r.enable(13),y.vertexUv2s&&r.enable(14),y.vertexUv3s&&r.enable(15),y.vertexTangents&&r.enable(16),y.anisotropy&&r.enable(17),y.alphaHash&&r.enable(18),y.batching&&r.enable(19),y.dispersion&&r.enable(20),y.batchingColor&&r.enable(21),w.push(r.mask),r.disableAll(),y.fog&&r.enable(0),y.useFog&&r.enable(1),y.flatShading&&r.enable(2),y.logarithmicDepthBuffer&&r.enable(3),y.reverseDepthBuffer&&r.enable(4),y.skinning&&r.enable(5),y.morphTargets&&r.enable(6),y.morphNormals&&r.enable(7),y.morphColors&&r.enable(8),y.premultipliedAlpha&&r.enable(9),y.shadowMapEnabled&&r.enable(10),y.doubleSided&&r.enable(11),y.flipSided&&r.enable(12),y.useDepthPacking&&r.enable(13),y.dithering&&r.enable(14),y.transmission&&r.enable(15),y.sheen&&r.enable(16),y.opaque&&r.enable(17),y.pointsUvs&&r.enable(18),y.decodeVideoTexture&&r.enable(19),y.decodeVideoTextureEmissive&&r.enable(20),y.alphaToCoverage&&r.enable(21),w.push(r.mask)}function v(w){const y=_[w.type];let P;if(y){const N=hn[y];P=Yl.clone(N.uniforms)}else P=w.uniforms;return P}function T(w,y){let P;for(let N=0,k=h.length;N<k;N++){const H=h[N];if(H.cacheKey===y){P=H,++P.usedTimes;break}}return P===void 0&&(P=new xp(s,y,w,o),h.push(P)),P}function A(w){if(--w.usedTimes===0){const y=h.indexOf(w);h[y]=h[h.length-1],h.pop(),w.destroy()}}function E(w){c.remove(w)}function C(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:v,acquireProgram:T,releaseProgram:A,releaseShaderCache:E,programs:h,dispose:C}}function wp(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let r=s.get(a);return r===void 0&&(r={},s.set(a,r)),r}function n(a){s.delete(a)}function i(a,r,c){s.get(a)[r]=c}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function bp(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function La(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Da(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,_,g,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:_,renderOrder:u.renderOrder,z:g,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=_,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function r(u,d,p,_,g,m){const f=a(u,d,p,_,g,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function c(u,d,p,_,g,m){const f=a(u,d,p,_,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||bp),n.length>1&&n.sort(d||La),i.length>1&&i.sort(d||La)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:r,unshift:c,finish:h,sort:l}}function Tp(){let s=new WeakMap;function t(n,i){const o=s.get(n);let a;return o===void 0?(a=new Da,s.set(n,[a])):i>=o.length?(a=new Da,o.push(a)):a=o[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ep(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ut};break;case"SpotLight":e={position:new U,direction:new U,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Ap(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Rp=0;function Pp(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Cp(s){const t=new Ep,e=Ap(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,o=new ue,a=new ue;function r(l){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let p=0,_=0,g=0,m=0,f=0,M=0,x=0,v=0,T=0,A=0,E=0;l.sort(Pp);for(let w=0,y=l.length;w<y;w++){const P=l[w],N=P.color,k=P.intensity,H=P.distance,Z=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(P.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(P.sh.coefficients[W],k);E++}else if(P.isDirectionalLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const q=P.shadow,V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=P.shadow.matrix,M++}n.directional[p]=W,p++}else if(P.isSpotLight){const W=t.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(N).multiplyScalar(k),W.distance=H,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,n.spot[g]=W;const q=P.shadow;if(P.map&&(n.spotLightMap[T]=P.map,T++,q.updateMatrices(P),P.castShadow&&A++),n.spotLightMatrix[g]=q.matrix,P.castShadow){const V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,n.spotShadow[g]=V,n.spotShadowMap[g]=Z,v++}g++}else if(P.isRectAreaLight){const W=t.get(P);W.color.copy(N).multiplyScalar(k),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=W,m++}else if(P.isPointLight){const W=t.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity),W.distance=P.distance,W.decay=P.decay,P.castShadow){const q=P.shadow,V=e.get(P);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,n.pointShadow[_]=V,n.pointShadowMap[_]=Z,n.pointShadowMatrix[_]=P.shadow.matrix,x++}n.point[_]=W,_++}else if(P.isHemisphereLight){const W=t.get(P);W.skyColor.copy(P.color).multiplyScalar(k),W.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[f]=W,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const C=n.hash;(C.directionalLength!==p||C.pointLength!==_||C.spotLength!==g||C.rectAreaLength!==m||C.hemiLength!==f||C.numDirectionalShadows!==M||C.numPointShadows!==x||C.numSpotShadows!==v||C.numSpotMaps!==T||C.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=_,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,C.directionalLength=p,C.pointLength=_,C.spotLength=g,C.rectAreaLength=m,C.hemiLength=f,C.numDirectionalShadows=M,C.numPointShadows=x,C.numSpotShadows=v,C.numSpotMaps=T,C.numLightProbes=E,n.version=Rp++)}function c(l,h){let u=0,d=0,p=0,_=0,g=0;const m=h.matrixWorldInverse;for(let f=0,M=l.length;f<M;f++){const x=l[f];if(x.isDirectionalLight){const v=n.directional[u];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),u++}else if(x.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(m),p++}else if(x.isRectAreaLight){const v=n.rectArea[_];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),a.identity(),o.copy(x.matrixWorld),o.premultiply(m),a.extractRotation(o),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),_++}else if(x.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(m),g++}}}return{setup:r,setupView:c,state:n}}function Fa(s){const t=new Cp(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function a(h){n.push(h)}function r(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:r,setupLightsView:c,pushLight:o,pushShadow:a}}function Ip(s){let t=new WeakMap;function e(i,o=0){const a=t.get(i);let r;return a===void 0?(r=new Fa(s),t.set(i,[r])):o>=a.length?(r=new Fa(s),a.push(r)):r=a[o],r}function n(){t=new WeakMap}return{get:e,dispose:n}}const Lp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dp=`uniform sampler2D shadow_pass;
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
}`;function Fp(s,t,e){let n=new Ar;const i=new Jt,o=new Jt,a=new re,r=new eh({depthPacking:pl}),c=new nh,l={},h=e.maxTextureSize,u={[zn]:ke,[ke]:zn,[tn]:tn},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Lp,fragmentShader:Dp}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const _=new an;_.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new it(_,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Za;let f=this.type;this.render=function(A,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const w=s.getRenderTarget(),y=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),N=s.state;N.setBlending(On),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=f!==yn&&this.type===yn,H=f===yn&&this.type!==yn;for(let Z=0,W=A.length;Z<W;Z++){const q=A[Z],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const nt=V.getFrameExtents();if(i.multiply(nt),o.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/nt.x),i.x=o.x*nt.x,V.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/nt.y),i.y=o.y*nt.y,V.mapSize.y=o.y)),V.map===null||k===!0||H===!0){const z=this.type!==yn?{minFilter:sn,magFilter:sn}:{};V.map!==null&&V.map.dispose(),V.map=new ii(i.x,i.y,z),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const ot=V.getViewportCount();for(let z=0;z<ot;z++){const J=V.getViewport(z);a.set(o.x*J.x,o.y*J.y,o.x*J.z,o.y*J.w),N.viewport(a),V.updateMatrices(q,z),n=V.getFrustum(),v(E,C,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===yn&&M(V,C),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(w,y,P)};function M(A,E){const C=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new ii(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,s.setRenderTarget(A.mapPass),s.clear(),s.renderBufferDirect(E,null,C,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,s.setRenderTarget(A.map),s.clear(),s.renderBufferDirect(E,null,C,p,g,null)}function x(A,E,C,w){let y=null;const P=C.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(P!==void 0)y=P;else if(y=C.isPointLight===!0?c:r,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){const N=y.uuid,k=E.uuid;let H=l[N];H===void 0&&(H={},l[N]=H);let Z=H[k];Z===void 0&&(Z=y.clone(),H[k]=Z,E.addEventListener("dispose",T)),y=Z}if(y.visible=E.visible,y.wireframe=E.wireframe,w===yn?y.side=E.shadowSide!==null?E.shadowSide:E.side:y.side=E.shadowSide!==null?E.shadowSide:u[E.side],y.alphaMap=E.alphaMap,y.alphaTest=E.alphaTest,y.map=E.map,y.clipShadows=E.clipShadows,y.clippingPlanes=E.clippingPlanes,y.clipIntersection=E.clipIntersection,y.displacementMap=E.displacementMap,y.displacementScale=E.displacementScale,y.displacementBias=E.displacementBias,y.wireframeLinewidth=E.wireframeLinewidth,y.linewidth=E.linewidth,C.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const N=s.properties.get(y);N.light=C}return y}function v(A,E,C,w,y){if(A.visible===!1)return;if(A.layers.test(E.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&y===yn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,A.matrixWorld);const k=t.update(A),H=A.material;if(Array.isArray(H)){const Z=k.groups;for(let W=0,q=Z.length;W<q;W++){const V=Z[W],nt=H[V.materialIndex];if(nt&&nt.visible){const ot=x(A,nt,w,y);A.onBeforeShadow(s,A,E,C,k,ot,V),s.renderBufferDirect(C,null,k,ot,A,V),A.onAfterShadow(s,A,E,C,k,ot,V)}}}else if(H.visible){const Z=x(A,H,w,y);A.onBeforeShadow(s,A,E,C,k,Z,null),s.renderBufferDirect(C,null,k,Z,A,null),A.onAfterShadow(s,A,E,C,k,Z,null)}}const N=A.children;for(let k=0,H=N.length;k<H;k++)v(N[k],E,C,w,y)}function T(A){A.target.removeEventListener("dispose",T);for(const C in l){const w=l[C],y=A.target.uuid;y in w&&(w[y].dispose(),delete w[y])}}}const Up={[Lo]:Do,[Fo]:Oo,[Uo]:No,[Ai]:ko,[Do]:Lo,[Oo]:Fo,[No]:Uo,[ko]:Ai};function kp(s,t){function e(){let L=!1;const lt=new re;let X=null;const K=new re(0,0,0,0);return{setMask:function(mt){X!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),X=mt)},setLocked:function(mt){L=mt},setClear:function(mt,pt,zt,de,we){we===!0&&(mt*=de,pt*=de,zt*=de),lt.set(mt,pt,zt,de),K.equals(lt)===!1&&(s.clearColor(mt,pt,zt,de),K.copy(lt))},reset:function(){L=!1,X=null,K.set(-1,0,0,0)}}}function n(){let L=!1,lt=!1,X=null,K=null,mt=null;return{setReversed:function(pt){if(lt!==pt){const zt=t.get("EXT_clip_control");lt?zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.ZERO_TO_ONE_EXT):zt.clipControlEXT(zt.LOWER_LEFT_EXT,zt.NEGATIVE_ONE_TO_ONE_EXT);const de=mt;mt=null,this.setClear(de)}lt=pt},getReversed:function(){return lt},setTest:function(pt){pt?at(s.DEPTH_TEST):Rt(s.DEPTH_TEST)},setMask:function(pt){X!==pt&&!L&&(s.depthMask(pt),X=pt)},setFunc:function(pt){if(lt&&(pt=Up[pt]),K!==pt){switch(pt){case Lo:s.depthFunc(s.NEVER);break;case Do:s.depthFunc(s.ALWAYS);break;case Fo:s.depthFunc(s.LESS);break;case Ai:s.depthFunc(s.LEQUAL);break;case Uo:s.depthFunc(s.EQUAL);break;case ko:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case No:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=pt}},setLocked:function(pt){L=pt},setClear:function(pt){mt!==pt&&(lt&&(pt=1-pt),s.clearDepth(pt),mt=pt)},reset:function(){L=!1,X=null,K=null,mt=null,lt=!1}}}function i(){let L=!1,lt=null,X=null,K=null,mt=null,pt=null,zt=null,de=null,we=null;return{setTest:function(ne){L||(ne?at(s.STENCIL_TEST):Rt(s.STENCIL_TEST))},setMask:function(ne){lt!==ne&&!L&&(s.stencilMask(ne),lt=ne)},setFunc:function(ne,qe,pn){(X!==ne||K!==qe||mt!==pn)&&(s.stencilFunc(ne,qe,pn),X=ne,K=qe,mt=pn)},setOp:function(ne,qe,pn){(pt!==ne||zt!==qe||de!==pn)&&(s.stencilOp(ne,qe,pn),pt=ne,zt=qe,de=pn)},setLocked:function(ne){L=ne},setClear:function(ne){we!==ne&&(s.clearStencil(ne),we=ne)},reset:function(){L=!1,lt=null,X=null,K=null,mt=null,pt=null,zt=null,de=null,we=null}}}const o=new e,a=new n,r=new i,c=new WeakMap,l=new WeakMap;let h={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,M=null,x=null,v=null,T=null,A=null,E=new Ut(0,0,0),C=0,w=!1,y=null,P=null,N=null,k=null,H=null;const Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,q=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),W=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),W=q>=2);let nt=null,ot={};const z=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),rt=new re().fromArray(z),Y=new re().fromArray(J);function tt(L,lt,X,K){const mt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(L,pt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let zt=0;zt<X;zt++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(lt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(lt+zt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return pt}const _t={};_t[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),a.setClear(1),r.setClear(0),at(s.DEPTH_TEST),a.setFunc(Ai),Wt(!1),Xt(Or),at(s.CULL_FACE),I(On);function at(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Rt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function It(L,lt){return u[L]!==lt?(s.bindFramebuffer(L,lt),u[L]=lt,L===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=lt),L===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=lt),!0):!1}function Gt(L,lt){let X=p,K=!1;if(L){X=d.get(lt),X===void 0&&(X=[],d.set(lt,X));const mt=L.textures;if(X.length!==mt.length||X[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,zt=mt.length;pt<zt;pt++)X[pt]=s.COLOR_ATTACHMENT0+pt;X.length=mt.length,K=!0}}else X[0]!==s.BACK&&(X[0]=s.BACK,K=!0);K&&s.drawBuffers(X)}function ae(L){return _!==L?(s.useProgram(L),_=L,!0):!1}const Zt={[Qn]:s.FUNC_ADD,[Vc]:s.FUNC_SUBTRACT,[Gc]:s.FUNC_REVERSE_SUBTRACT};Zt[Hc]=s.MIN,Zt[Wc]=s.MAX;const le={[Xc]:s.ZERO,[Yc]:s.ONE,[qc]:s.SRC_COLOR,[Co]:s.SRC_ALPHA,[Jc]:s.SRC_ALPHA_SATURATE,[Kc]:s.DST_COLOR,[$c]:s.DST_ALPHA,[Zc]:s.ONE_MINUS_SRC_COLOR,[Io]:s.ONE_MINUS_SRC_ALPHA,[Qc]:s.ONE_MINUS_DST_COLOR,[jc]:s.ONE_MINUS_DST_ALPHA,[tl]:s.CONSTANT_COLOR,[el]:s.ONE_MINUS_CONSTANT_COLOR,[nl]:s.CONSTANT_ALPHA,[il]:s.ONE_MINUS_CONSTANT_ALPHA};function I(L,lt,X,K,mt,pt,zt,de,we,ne){if(L===On){g===!0&&(Rt(s.BLEND),g=!1);return}if(g===!1&&(at(s.BLEND),g=!0),L!==Bc){if(L!==m||ne!==w){if((f!==Qn||v!==Qn)&&(s.blendEquation(s.FUNC_ADD),f=Qn,v=Qn),ne)switch(L){case bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nr:s.blendFunc(s.ONE,s.ONE);break;case zr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Br:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Nr:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case zr:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Br:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}M=null,x=null,T=null,A=null,E.set(0,0,0),C=0,m=L,w=ne}return}mt=mt||lt,pt=pt||X,zt=zt||K,(lt!==f||mt!==v)&&(s.blendEquationSeparate(Zt[lt],Zt[mt]),f=lt,v=mt),(X!==M||K!==x||pt!==T||zt!==A)&&(s.blendFuncSeparate(le[X],le[K],le[pt],le[zt]),M=X,x=K,T=pt,A=zt),(de.equals(E)===!1||we!==C)&&(s.blendColor(de.r,de.g,de.b,we),E.copy(de),C=we),m=L,w=!1}function Oe(L,lt){L.side===tn?Rt(s.CULL_FACE):at(s.CULL_FACE);let X=L.side===ke;lt&&(X=!X),Wt(X),L.blending===bi&&L.transparent===!1?I(On):I(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),o.setMask(L.colorWrite);const K=L.stencilWrite;r.setTest(K),K&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ie(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(L){y!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),y=L)}function Xt(L){L!==Nc?(at(s.CULL_FACE),L!==P&&(L===Or?s.cullFace(s.BACK):L===zc?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Rt(s.CULL_FACE),P=L}function bt(L){L!==N&&(W&&s.lineWidth(L),N=L)}function ie(L,lt,X){L?(at(s.POLYGON_OFFSET_FILL),(k!==lt||H!==X)&&(s.polygonOffset(lt,X),k=lt,H=X)):Rt(s.POLYGON_OFFSET_FILL)}function wt(L){L?at(s.SCISSOR_TEST):Rt(s.SCISSOR_TEST)}function R(L){L===void 0&&(L=s.TEXTURE0+Z-1),nt!==L&&(s.activeTexture(L),nt=L)}function S(L,lt,X){X===void 0&&(nt===null?X=s.TEXTURE0+Z-1:X=nt);let K=ot[X];K===void 0&&(K={type:void 0,texture:void 0},ot[X]=K),(K.type!==L||K.texture!==lt)&&(nt!==X&&(s.activeTexture(X),nt=X),s.bindTexture(L,lt||_t[L]),K.type=L,K.texture=lt)}function O(){const L=ot[nt];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function j(){try{s.compressedTexImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{s.compressedTexImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function St(){try{s.texSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function vt(){try{s.texImage2D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Et(){try{s.texImage3D.apply(s,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Pt(L){rt.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),rt.copy(L))}function ut(L){Y.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),Y.copy(L))}function Ot(L,lt){let X=l.get(lt);X===void 0&&(X=new WeakMap,l.set(lt,X));let K=X.get(L);K===void 0&&(K=s.getUniformBlockIndex(lt,L.name),X.set(L,K))}function Nt(L,lt){const K=l.get(lt).get(L);c.get(lt)!==K&&(s.uniformBlockBinding(lt,K,L.__bindingPointIndex),c.set(lt,K))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},nt=null,ot={},u={},d=new WeakMap,p=[],_=null,g=!1,m=null,f=null,M=null,x=null,v=null,T=null,A=null,E=new Ut(0,0,0),C=0,w=!1,y=null,P=null,N=null,k=null,H=null,rt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),o.reset(),a.reset(),r.reset()}return{buffers:{color:o,depth:a,stencil:r},enable:at,disable:Rt,bindFramebuffer:It,drawBuffers:Gt,useProgram:ae,setBlending:I,setMaterial:Oe,setFlipSided:Wt,setCullFace:Xt,setLineWidth:bt,setPolygonOffset:ie,setScissorTest:wt,activeTexture:R,bindTexture:S,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:Q,texImage2D:vt,texImage3D:Et,updateUBOMapping:Ot,uniformBlockBinding:Nt,texStorage2D:Yt,texStorage3D:st,texSubImage2D:$,texSubImage3D:St,compressedTexSubImage2D:ht,compressedTexSubImage3D:xt,scissor:Pt,viewport:ut,reset:se}}function Op(s,t,e,n,i,o,a){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,S){return p?new OffscreenCanvas(R,S):Ns("canvas")}function g(R,S,O){let j=1;const Q=wt(R);if((Q.width>O||Q.height>O)&&(j=O/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const $=Math.floor(j*Q.width),St=Math.floor(j*Q.height);u===void 0&&(u=_($,St));const ht=S?_($,St):u;return ht.width=$,ht.height=St,ht.getContext("2d").drawImage(R,0,0,$,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+St+")."),ht}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(R,S,O,j,Q=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let $=S;if(S===s.RED&&(O===s.FLOAT&&($=s.R32F),O===s.HALF_FLOAT&&($=s.R16F),O===s.UNSIGNED_BYTE&&($=s.R8)),S===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.R8UI),O===s.UNSIGNED_SHORT&&($=s.R16UI),O===s.UNSIGNED_INT&&($=s.R32UI),O===s.BYTE&&($=s.R8I),O===s.SHORT&&($=s.R16I),O===s.INT&&($=s.R32I)),S===s.RG&&(O===s.FLOAT&&($=s.RG32F),O===s.HALF_FLOAT&&($=s.RG16F),O===s.UNSIGNED_BYTE&&($=s.RG8)),S===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RG8UI),O===s.UNSIGNED_SHORT&&($=s.RG16UI),O===s.UNSIGNED_INT&&($=s.RG32UI),O===s.BYTE&&($=s.RG8I),O===s.SHORT&&($=s.RG16I),O===s.INT&&($=s.RG32I)),S===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGB8UI),O===s.UNSIGNED_SHORT&&($=s.RGB16UI),O===s.UNSIGNED_INT&&($=s.RGB32UI),O===s.BYTE&&($=s.RGB8I),O===s.SHORT&&($=s.RGB16I),O===s.INT&&($=s.RGB32I)),S===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&($=s.RGBA8UI),O===s.UNSIGNED_SHORT&&($=s.RGBA16UI),O===s.UNSIGNED_INT&&($=s.RGBA32UI),O===s.BYTE&&($=s.RGBA8I),O===s.SHORT&&($=s.RGBA16I),O===s.INT&&($=s.RGBA32I)),S===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),S===s.RGBA){const St=Q?Us:Qt.getTransfer(j);O===s.FLOAT&&($=s.RGBA32F),O===s.HALF_FLOAT&&($=s.RGBA16F),O===s.UNSIGNED_BYTE&&($=St===oe?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(R,S){let O;return R?S===null||S===ni||S===Ci?O=s.DEPTH24_STENCIL8:S===Sn?O=s.DEPTH32F_STENCIL8:S===$i&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ni||S===Ci?O=s.DEPTH_COMPONENT24:S===Sn?O=s.DEPTH_COMPONENT32F:S===$i&&(O=s.DEPTH_COMPONENT16),O}function T(R,S){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==sn&&R.minFilter!==dn?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function A(R){const S=R.target;S.removeEventListener("dispose",A),C(S),S.isVideoTexture&&h.delete(S)}function E(R){const S=R.target;S.removeEventListener("dispose",E),y(S)}function C(R){const S=n.get(R);if(S.__webglInit===void 0)return;const O=R.source,j=d.get(O);if(j){const Q=j[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&w(R),Object.keys(j).length===0&&d.delete(O)}n.remove(R)}function w(R){const S=n.get(R);s.deleteTexture(S.__webglTexture);const O=R.source,j=d.get(O);delete j[S.__cacheKey],a.memory.textures--}function y(R){const S=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let Q=0;Q<S.__webglFramebuffer[j].length;Q++)s.deleteFramebuffer(S.__webglFramebuffer[j][Q]);else s.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)s.deleteFramebuffer(S.__webglFramebuffer[j]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=R.textures;for(let j=0,Q=O.length;j<Q;j++){const $=n.get(O[j]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[j])}n.remove(R)}let P=0;function N(){P=0}function k(){const R=P;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),P+=1,R}function H(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function Z(R,S){const O=n.get(R);if(R.isVideoTexture&&bt(R),R.isRenderTargetTexture===!1&&R.version>0&&O.__version!==R.version){const j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,R,S);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+S)}function W(R,S){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Y(O,R,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+S)}function q(R,S){const O=n.get(R);if(R.version>0&&O.__version!==R.version){Y(O,R,S);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+S)}function V(R,S){const O=n.get(R);if(R.version>0&&O.__version!==R.version){tt(O,R,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+S)}const nt={[Zi]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[Vo]:s.MIRRORED_REPEAT},ot={[sn]:s.NEAREST,[dl]:s.NEAREST_MIPMAP_NEAREST,[is]:s.NEAREST_MIPMAP_LINEAR,[dn]:s.LINEAR,[Ys]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},z={[gl]:s.NEVER,[Sl]:s.ALWAYS,[_l]:s.LESS,[hc]:s.LEQUAL,[xl]:s.EQUAL,[Ml]:s.GEQUAL,[vl]:s.GREATER,[yl]:s.NOTEQUAL};function J(R,S){if(S.type===Sn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===dn||S.magFilter===Ys||S.magFilter===is||S.magFilter===ei||S.minFilter===dn||S.minFilter===Ys||S.minFilter===is||S.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,nt[S.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,nt[S.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,nt[S.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,ot[S.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,ot[S.minFilter]),S.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,z[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===sn||S.minFilter!==is&&S.minFilter!==ei||S.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function rt(R,S){let O=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",A));const j=S.source;let Q=d.get(j);Q===void 0&&(Q={},d.set(j,Q));const $=H(S);if($!==R.__cacheKey){Q[$]===void 0&&(Q[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,O=!0),Q[$].usedTimes++;const St=Q[R.__cacheKey];St!==void 0&&(Q[R.__cacheKey].usedTimes--,St.usedTimes===0&&w(S)),R.__cacheKey=$,R.__webglTexture=Q[$].texture}return O}function Y(R,S,O){let j=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(j=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(j=s.TEXTURE_3D);const Q=rt(R,S),$=S.source;e.bindTexture(j,R.__webglTexture,s.TEXTURE0+O);const St=n.get($);if($.version!==St.__version||Q===!0){e.activeTexture(s.TEXTURE0+O);const ht=Qt.getPrimaries(Qt.workingColorSpace),xt=S.colorSpace===kn?null:Qt.getPrimaries(S.colorSpace),Yt=S.colorSpace===kn||ht===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let st=g(S.image,!1,i.maxTextureSize);st=ie(S,st);const vt=o.convert(S.format,S.colorSpace),Et=o.convert(S.type);let Pt=x(S.internalFormat,vt,Et,S.colorSpace,S.isVideoTexture);J(j,S);let ut;const Ot=S.mipmaps,Nt=S.isVideoTexture!==!0,se=St.__version===void 0||Q===!0,L=$.dataReady,lt=T(S,st);if(S.isDepthTexture)Pt=v(S.format===Ii,S.type),se&&(Nt?e.texStorage2D(s.TEXTURE_2D,1,Pt,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Pt,st.width,st.height,0,vt,Et,null));else if(S.isDataTexture)if(Ot.length>0){Nt&&se&&e.texStorage2D(s.TEXTURE_2D,lt,Pt,Ot[0].width,Ot[0].height);for(let X=0,K=Ot.length;X<K;X++)ut=Ot[X],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ut.width,ut.height,vt,Et,ut.data):e.texImage2D(s.TEXTURE_2D,X,Pt,ut.width,ut.height,0,vt,Et,ut.data);S.generateMipmaps=!1}else Nt?(se&&e.texStorage2D(s.TEXTURE_2D,lt,Pt,st.width,st.height),L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,vt,Et,st.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,st.width,st.height,0,vt,Et,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Nt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Pt,Ot[0].width,Ot[0].height,st.depth);for(let X=0,K=Ot.length;X<K;X++)if(ut=Ot[X],S.format!==nn)if(vt!==null)if(Nt){if(L)if(S.layerUpdates.size>0){const mt=ha(ut.width,ut.height,S.format,S.type);for(const pt of S.layerUpdates){const zt=ut.data.subarray(pt*mt/ut.data.BYTES_PER_ELEMENT,(pt+1)*mt/ut.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,pt,ut.width,ut.height,1,vt,zt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ut.width,ut.height,st.depth,vt,ut.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,X,Pt,ut.width,ut.height,st.depth,0,ut.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?L&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,X,0,0,0,ut.width,ut.height,st.depth,vt,Et,ut.data):e.texImage3D(s.TEXTURE_2D_ARRAY,X,Pt,ut.width,ut.height,st.depth,0,vt,Et,ut.data)}else{Nt&&se&&e.texStorage2D(s.TEXTURE_2D,lt,Pt,Ot[0].width,Ot[0].height);for(let X=0,K=Ot.length;X<K;X++)ut=Ot[X],S.format!==nn?vt!==null?Nt?L&&e.compressedTexSubImage2D(s.TEXTURE_2D,X,0,0,ut.width,ut.height,vt,ut.data):e.compressedTexImage2D(s.TEXTURE_2D,X,Pt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,ut.width,ut.height,vt,Et,ut.data):e.texImage2D(s.TEXTURE_2D,X,Pt,ut.width,ut.height,0,vt,Et,ut.data)}else if(S.isDataArrayTexture)if(Nt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,lt,Pt,st.width,st.height,st.depth),L)if(S.layerUpdates.size>0){const X=ha(st.width,st.height,S.format,S.type);for(const K of S.layerUpdates){const mt=st.data.subarray(K*X/st.data.BYTES_PER_ELEMENT,(K+1)*X/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,vt,Et,mt)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,vt,Et,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,st.width,st.height,st.depth,0,vt,Et,st.data);else if(S.isData3DTexture)Nt?(se&&e.texStorage3D(s.TEXTURE_3D,lt,Pt,st.width,st.height,st.depth),L&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,vt,Et,st.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,st.width,st.height,st.depth,0,vt,Et,st.data);else if(S.isFramebufferTexture){if(se)if(Nt)e.texStorage2D(s.TEXTURE_2D,lt,Pt,st.width,st.height);else{let X=st.width,K=st.height;for(let mt=0;mt<lt;mt++)e.texImage2D(s.TEXTURE_2D,mt,Pt,X,K,0,vt,Et,null),X>>=1,K>>=1}}else if(Ot.length>0){if(Nt&&se){const X=wt(Ot[0]);e.texStorage2D(s.TEXTURE_2D,lt,Pt,X.width,X.height)}for(let X=0,K=Ot.length;X<K;X++)ut=Ot[X],Nt?L&&e.texSubImage2D(s.TEXTURE_2D,X,0,0,vt,Et,ut):e.texImage2D(s.TEXTURE_2D,X,Pt,vt,Et,ut);S.generateMipmaps=!1}else if(Nt){if(se){const X=wt(st);e.texStorage2D(s.TEXTURE_2D,lt,Pt,X.width,X.height)}L&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,vt,Et,st)}else e.texImage2D(s.TEXTURE_2D,0,Pt,vt,Et,st);m(S)&&f(j),St.__version=$.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function tt(R,S,O){if(S.image.length!==6)return;const j=rt(R,S),Q=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+O);const $=n.get(Q);if(Q.version!==$.__version||j===!0){e.activeTexture(s.TEXTURE0+O);const St=Qt.getPrimaries(Qt.workingColorSpace),ht=S.colorSpace===kn?null:Qt.getPrimaries(S.colorSpace),xt=S.colorSpace===kn||St===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Yt=S.isCompressedTexture||S.image[0].isCompressedTexture,st=S.image[0]&&S.image[0].isDataTexture,vt=[];for(let K=0;K<6;K++)!Yt&&!st?vt[K]=g(S.image[K],!0,i.maxCubemapSize):vt[K]=st?S.image[K].image:S.image[K],vt[K]=ie(S,vt[K]);const Et=vt[0],Pt=o.convert(S.format,S.colorSpace),ut=o.convert(S.type),Ot=x(S.internalFormat,Pt,ut,S.colorSpace),Nt=S.isVideoTexture!==!0,se=$.__version===void 0||j===!0,L=Q.dataReady;let lt=T(S,Et);J(s.TEXTURE_CUBE_MAP,S);let X;if(Yt){Nt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Ot,Et.width,Et.height);for(let K=0;K<6;K++){X=vt[K].mipmaps;for(let mt=0;mt<X.length;mt++){const pt=X[mt];S.format!==nn?Pt!==null?Nt?L&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Ot,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,0,0,pt.width,pt.height,Pt,ut,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt,Ot,pt.width,pt.height,0,Pt,ut,pt.data)}}}else{if(X=S.mipmaps,Nt&&se){X.length>0&&lt++;const K=wt(vt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,lt,Ot,K.width,K.height)}for(let K=0;K<6;K++)if(st){Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,vt[K].width,vt[K].height,Pt,ut,vt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ot,vt[K].width,vt[K].height,0,Pt,ut,vt[K].data);for(let mt=0;mt<X.length;mt++){const zt=X[mt].image[K].image;Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,zt.width,zt.height,Pt,ut,zt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Ot,zt.width,zt.height,0,Pt,ut,zt.data)}}else{Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Pt,ut,vt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ot,Pt,ut,vt[K]);for(let mt=0;mt<X.length;mt++){const pt=X[mt];Nt?L&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,0,0,Pt,ut,pt.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,mt+1,Ot,Pt,ut,pt.image[K])}}}m(S)&&f(s.TEXTURE_CUBE_MAP),$.__version=Q.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function _t(R,S,O,j,Q,$){const St=o.convert(O.format,O.colorSpace),ht=o.convert(O.type),xt=x(O.internalFormat,St,ht,O.colorSpace),Yt=n.get(S),st=n.get(O);if(st.__renderTarget=S,!Yt.__hasExternalTextures){const vt=Math.max(1,S.width>>$),Et=Math.max(1,S.height>>$);Q===s.TEXTURE_3D||Q===s.TEXTURE_2D_ARRAY?e.texImage3D(Q,$,xt,vt,Et,S.depth,0,St,ht,null):e.texImage2D(Q,$,xt,vt,Et,0,St,ht,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Xt(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,j,Q,st.__webglTexture,0,Wt(S)):(Q===s.TEXTURE_2D||Q>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,j,Q,st.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(R,S,O){if(s.bindRenderbuffer(s.RENDERBUFFER,R),S.depthBuffer){const j=S.depthTexture,Q=j&&j.isDepthTexture?j.type:null,$=v(S.stencilBuffer,Q),St=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=Wt(S);Xt(S)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ht,$,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,ht,$,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,$,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,St,s.RENDERBUFFER,R)}else{const j=S.textures;for(let Q=0;Q<j.length;Q++){const $=j[Q],St=o.convert($.format,$.colorSpace),ht=o.convert($.type),xt=x($.internalFormat,St,ht,$.colorSpace),Yt=Wt(S);O&&Xt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,xt,S.width,S.height):Xt(S)?r.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,xt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,xt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Rt(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=n.get(S.depthTexture);j.__renderTarget=S,(!j.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const Q=j.__webglTexture,$=Wt(S);if(S.depthTexture.format===Ti)Xt(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Q,0);else if(S.depthTexture.format===Ii)Xt(S)?r.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function It(R){const S=n.get(R),O=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const j=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),j){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=j}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Rt(S.__webglFramebuffer,R)}else if(O){S.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[j]),S.__webglDepthbuffer[j]===void 0)S.__webglDepthbuffer[j]=s.createRenderbuffer(),at(S.__webglDepthbuffer[j],R,!1);else{const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=S.__webglDepthbuffer[j];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,Q,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),at(S.__webglDepthbuffer,R,!1);else{const j=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,Q)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Gt(R,S,O){const j=n.get(R);S!==void 0&&_t(j.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&It(R)}function ae(R){const S=R.texture,O=n.get(R),j=n.get(S);R.addEventListener("dispose",E);const Q=R.textures,$=R.isWebGLCubeRenderTarget===!0,St=Q.length>1;if(St||(j.__webglTexture===void 0&&(j.__webglTexture=s.createTexture()),j.__version=S.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[ht]=[];for(let xt=0;xt<S.mipmaps.length;xt++)O.__webglFramebuffer[ht][xt]=s.createFramebuffer()}else O.__webglFramebuffer[ht]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)O.__webglFramebuffer[ht]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(St)for(let ht=0,xt=Q.length;ht<xt;ht++){const Yt=n.get(Q[ht]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(R.samples>0&&Xt(R)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const xt=Q[ht];O.__webglColorRenderbuffer[ht]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[ht]);const Yt=o.convert(xt.format,xt.colorSpace),st=o.convert(xt.type),vt=x(xt.internalFormat,Yt,st,xt.colorSpace,R.isXRRenderTarget===!0),Et=Wt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,vt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,O.__webglColorRenderbuffer[ht])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),at(O.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,j.__webglTexture),J(s.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)_t(O.__webglFramebuffer[ht][xt],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,xt);else _t(O.__webglFramebuffer[ht],R,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ht=0,xt=Q.length;ht<xt;ht++){const Yt=Q[ht],st=n.get(Yt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),J(s.TEXTURE_2D,Yt),_t(O.__webglFramebuffer,R,Yt,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,0),m(Yt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let ht=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ht=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ht,j.__webglTexture),J(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)_t(O.__webglFramebuffer[xt],R,S,s.COLOR_ATTACHMENT0,ht,xt);else _t(O.__webglFramebuffer,R,S,s.COLOR_ATTACHMENT0,ht,0);m(S)&&f(ht),e.unbindTexture()}R.depthBuffer&&It(R)}function Zt(R){const S=R.textures;for(let O=0,j=S.length;O<j;O++){const Q=S[O];if(m(Q)){const $=M(R),St=n.get(Q).__webglTexture;e.bindTexture($,St),f($),e.unbindTexture()}}}const le=[],I=[];function Oe(R){if(R.samples>0){if(Xt(R)===!1){const S=R.textures,O=R.width,j=R.height;let Q=s.COLOR_BUFFER_BIT;const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,St=n.get(R),ht=S.length>1;if(ht)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(Q|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(Q|=s.STENCIL_BUFFER_BIT)),ht){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Yt=n.get(S[xt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,O,j,0,0,O,j,Q,s.NEAREST),c===!0&&(le.length=0,I.length=0,le.push(s.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(le.push($),I.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,le))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ht)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(s.FRAMEBUFFER,St.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,St.__webglColorRenderbuffer[xt]);const Yt=n.get(S[xt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,St.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Wt(R){return Math.min(i.maxSamples,R.samples)}function Xt(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function bt(R){const S=a.render.frame;h.get(R)!==S&&(h.set(R,S),R.update())}function ie(R,S){const O=R.colorSpace,j=R.format,Q=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||O!==Li&&O!==kn&&(Qt.getTransfer(O)===oe?(j!==nn||Q!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function wt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=W,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Gt,this.setupRenderTarget=ae,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Xt}function Np(s,t){function e(n,i=kn){let o;const a=Qt.getTransfer(i);if(n===Tn)return s.UNSIGNED_BYTE;if(n===yr)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mr)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ec)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ja)return s.BYTE;if(n===tc)return s.SHORT;if(n===$i)return s.UNSIGNED_SHORT;if(n===vr)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===Sn)return s.FLOAT;if(n===ji)return s.HALF_FLOAT;if(n===nc)return s.ALPHA;if(n===ic)return s.RGB;if(n===nn)return s.RGBA;if(n===sc)return s.LUMINANCE;if(n===oc)return s.LUMINANCE_ALPHA;if(n===Ti)return s.DEPTH_COMPONENT;if(n===Ii)return s.DEPTH_STENCIL;if(n===rc)return s.RED;if(n===Sr)return s.RED_INTEGER;if(n===ac)return s.RG;if(n===wr)return s.RG_INTEGER;if(n===br)return s.RGBA_INTEGER;if(n===Ps||n===Cs||n===Is||n===Ls)if(a===oe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ps)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Cs)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Is)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ls)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ps)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Cs)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Is)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ls)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Go||n===Ho||n===Wo||n===Xo)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Go)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wo)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xo)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Yo||n===qo||n===Zo)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Yo||n===qo)return a===oe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Zo)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===$o||n===jo||n===Ko||n===Qo||n===Jo||n===tr||n===er||n===nr||n===ir||n===sr||n===or||n===rr||n===ar||n===cr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===$o)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ko)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Jo)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tr)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===er)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===nr)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ir)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===sr)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===or)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rr)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ar)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cr)return a===oe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ds||n===lr||n===hr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ds)return a===oe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cc||n===ur||n===dr||n===fr)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ds)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ur)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===fr)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ci?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const zp={type:"move"};class bo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ct,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ct,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ct,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,a=null;const r=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const m=e.getJointPose(g,n),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,_=.005;l.inputState.pinching&&d>p+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));r!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(zp)))}return r!==null&&(r.visible=i!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ct;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bp=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vp=`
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

}`;class Gp{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ce,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Bn({vertexShader:Bp,fragmentShader:Vp,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new it(new Vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hp extends Ui{constructor(t,e){super();const n=this;let i=null,o=1,a=null,r="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,_=null;const g=new Gp,m=e.getContextAttributes();let f=null,M=null;const x=[],v=[],T=new Jt;let A=null;const E=new Fe;E.viewport=new re;const C=new Fe;C.viewport=new re;const w=[E,C],y=new lh;let P=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let tt=x[Y];return tt===void 0&&(tt=new bo,x[Y]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(Y){let tt=x[Y];return tt===void 0&&(tt=new bo,x[Y]=tt),tt.getGripSpace()},this.getHand=function(Y){let tt=x[Y];return tt===void 0&&(tt=new bo,x[Y]=tt),tt.getHandSpace()};function k(Y){const tt=v.indexOf(Y.inputSource);if(tt===-1)return;const _t=x[tt];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,l||a),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function H(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<x.length;Y++){const tt=v[Y];tt!==null&&(v[Y]=null,x[Y].disconnect(tt))}P=null,N=null,g.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,M=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return _},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let _t=null,at=null,Rt=null;m.depth&&(Rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?Ii:Ti,at=m.stencil?Ci:ni);const It={colorFormat:e.RGBA8,depthFormat:Rt,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(It),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new ii(d.textureWidth,d.textureHeight,{format:nn,type:Tn,depthTexture:new Sc(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(i,e,_t),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new ii(p.framebufferWidth,p.framebufferHeight,{format:nn,type:Tn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(r),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(Y){for(let tt=0;tt<Y.removed.length;tt++){const _t=Y.removed[tt],at=v.indexOf(_t);at>=0&&(v[at]=null,x[at].disconnect(_t))}for(let tt=0;tt<Y.added.length;tt++){const _t=Y.added[tt];let at=v.indexOf(_t);if(at===-1){for(let It=0;It<x.length;It++)if(It>=v.length){v.push(_t),at=It;break}else if(v[It]===null){v[It]=_t,at=It;break}if(at===-1)break}const Rt=x[at];Rt&&Rt.connect(_t)}}const W=new U,q=new U;function V(Y,tt,_t){W.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(_t.matrixWorld);const at=W.distanceTo(q),Rt=tt.projectionMatrix.elements,It=_t.projectionMatrix.elements,Gt=Rt[14]/(Rt[10]-1),ae=Rt[14]/(Rt[10]+1),Zt=(Rt[9]+1)/Rt[5],le=(Rt[9]-1)/Rt[5],I=(Rt[8]-1)/Rt[0],Oe=(It[8]+1)/It[0],Wt=Gt*I,Xt=Gt*Oe,bt=at/(-I+Oe),ie=bt*-I;if(tt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ie),Y.translateZ(bt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Rt[10]===-1)Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const wt=Gt+bt,R=ae+bt,S=Wt-ie,O=Xt+(at-ie),j=Zt*ae/R*wt,Q=le*ae/R*wt;Y.projectionMatrix.makePerspective(S,O,j,Q,wt,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function nt(Y,tt){tt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(tt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let tt=Y.near,_t=Y.far;g.texture!==null&&(g.depthNear>0&&(tt=g.depthNear),g.depthFar>0&&(_t=g.depthFar)),y.near=C.near=E.near=tt,y.far=C.far=E.far=_t,(P!==y.near||N!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),P=y.near,N=y.far),E.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,y.layers.mask=E.layers.mask|C.layers.mask;const at=Y.parent,Rt=y.cameras;nt(y,at);for(let It=0;It<Rt.length;It++)nt(Rt[It],at);Rt.length===2?V(y,E,C):y.projectionMatrix.copy(E.projectionMatrix),ot(Y,y,at)};function ot(Y,tt,_t){_t===null?Y.matrix.copy(tt.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(tt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(tt.projectionMatrix),Y.projectionMatrixInverse.copy(tt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Os*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let z=null;function J(Y,tt){if(h=tt.getViewerPose(l||a),_=tt,h!==null){const _t=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let at=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,at=!0);for(let It=0;It<_t.length;It++){const Gt=_t[It];let ae=null;if(p!==null)ae=p.getViewport(Gt);else{const le=u.getViewSubImage(d,Gt);ae=le.viewport,It===0&&(t.setRenderTargetTextures(M,le.colorTexture,d.ignoreDepthValues?void 0:le.depthStencilTexture),t.setRenderTarget(M))}let Zt=w[It];Zt===void 0&&(Zt=new Fe,Zt.layers.enable(It),Zt.viewport=new re,w[It]=Zt),Zt.matrix.fromArray(Gt.transform.matrix),Zt.matrix.decompose(Zt.position,Zt.quaternion,Zt.scale),Zt.projectionMatrix.fromArray(Gt.projectionMatrix),Zt.projectionMatrixInverse.copy(Zt.projectionMatrix).invert(),Zt.viewport.set(ae.x,ae.y,ae.width,ae.height),It===0&&(y.matrix.copy(Zt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),at===!0&&y.cameras.push(Zt)}const Rt=i.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const It=u.getDepthInformation(_t[0]);It&&It.isValid&&It.texture&&g.init(t,It,i.renderState)}}for(let _t=0;_t<x.length;_t++){const at=v[_t],Rt=x[_t];at!==null&&Rt!==void 0&&Rt.update(at,tt,l||a)}z&&z(Y,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),_=null}const rt=new bc;rt.setAnimationLoop(J),this.setAnimationLoop=function(Y){z=Y},this.dispose=function(){}}}const $n=new rn,Wp=new ue;function Xp(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,vc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,M,x,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,v)):f.isMeshMatcapMaterial?(o(m,f),_(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),g(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&r(m,f)):f.isPointsMaterial?c(m,f,M,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===ke&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===ke&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=t.get(f),x=M.envMap,v=M.envMapRotation;x&&(m.envMap.value=x,$n.copy(v),$n.x*=-1,$n.y*=-1,$n.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),m.envMapRotation.value.setFromMatrix4(Wp.makeRotationFromEuler($n)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function r(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,M,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=x*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===ke&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function _(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){const M=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Yp(s,t,e,n){let i={},o={},a=[];const r=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,x){const v=x.program;n.uniformBlockBinding(M,v)}function l(M,x){let v=i[M.id];v===void 0&&(_(M),v=h(M),i[M.id]=v,M.addEventListener("dispose",m));const T=x.program;n.updateUBOMapping(M,T);const A=t.render.frame;o[M.id]!==A&&(d(M),o[M.id]=A)}function h(M){const x=u();M.__bindingPointIndex=x;const v=s.createBuffer(),T=M.__size,A=M.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,T,A),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function u(){for(let M=0;M<r;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){const x=i[M.id],v=M.uniforms,T=M.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let A=0,E=v.length;A<E;A++){const C=Array.isArray(v[A])?v[A]:[v[A]];for(let w=0,y=C.length;w<y;w++){const P=C[w];if(p(P,A,w,T)===!0){const N=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let H=0;for(let Z=0;Z<k.length;Z++){const W=k[Z],q=g(W);typeof W=="number"||typeof W=="boolean"?(P.__data[0]=W,s.bufferSubData(s.UNIFORM_BUFFER,N+H,P.__data)):W.isMatrix3?(P.__data[0]=W.elements[0],P.__data[1]=W.elements[1],P.__data[2]=W.elements[2],P.__data[3]=0,P.__data[4]=W.elements[3],P.__data[5]=W.elements[4],P.__data[6]=W.elements[5],P.__data[7]=0,P.__data[8]=W.elements[6],P.__data[9]=W.elements[7],P.__data[10]=W.elements[8],P.__data[11]=0):(W.toArray(P.__data,H),H+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,N,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(M,x,v,T){const A=M.value,E=x+"_"+v;if(T[E]===void 0)return typeof A=="number"||typeof A=="boolean"?T[E]=A:T[E]=A.clone(),!0;{const C=T[E];if(typeof A=="number"||typeof A=="boolean"){if(C!==A)return T[E]=A,!0}else if(C.equals(A)===!1)return C.copy(A),!0}return!1}function _(M){const x=M.uniforms;let v=0;const T=16;for(let E=0,C=x.length;E<C;E++){const w=Array.isArray(x[E])?x[E]:[x[E]];for(let y=0,P=w.length;y<P;y++){const N=w[y],k=Array.isArray(N.value)?N.value:[N.value];for(let H=0,Z=k.length;H<Z;H++){const W=k[H],q=g(W),V=v%T,nt=V%q.boundary,ot=V+nt;v+=nt,ot!==0&&T-ot<q.storage&&(v+=T-ot),N.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=v,v+=q.storage}}}const A=v%T;return A>0&&(v+=T-A),M.__size=v,M.__cache={},this}function g(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete o[x.id]}function f(){for(const M in i)s.deleteBuffer(i[M]);a=[],i={},o={}}return{bind:c,update:l,dispose:f}}class qp{constructor(t={}){const{canvas:e=bl(),context:n=null,depth:i=!0,stencil:o=!1,alpha:a=!1,antialias:r=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=new Uint32Array(4),g=new Int32Array(4);let m=null,f=null;const M=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=Nn,this.toneMappingExposure=1;const v=this;let T=!1,A=0,E=0,C=null,w=-1,y=null;const P=new re,N=new re;let k=null;const H=new Ut(0);let Z=0,W=e.width,q=e.height,V=1,nt=null,ot=null;const z=new re(0,0,W,q),J=new re(0,0,W,q);let rt=!1;const Y=new Ar;let tt=!1,_t=!1;this.transmissionResolutionScale=1;const at=new ue,Rt=new ue,It=new U,Gt=new re,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Zt=!1;function le(){return C===null?V:1}let I=n;function Oe(b,D){return e.getContext(b,D)}try{const b={alpha:!0,depth:i,stencil:o,antialias:r,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xr}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),I===null){const D="webgl2";if(I=Oe(D,b),I===null)throw Oe(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let Wt,Xt,bt,ie,wt,R,S,O,j,Q,$,St,ht,xt,Yt,st,vt,Et,Pt,ut,Ot,Nt,se,L;function lt(){Wt=new ef(I),Wt.init(),Nt=new Np(I,Wt),Xt=new $d(I,Wt,t,Nt),bt=new kp(I,Wt),Xt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ie=new of(I),wt=new wp,R=new Op(I,Wt,bt,wt,Xt,Nt,ie),S=new Kd(v),O=new tf(v),j=new uh(I),se=new qd(I,j),Q=new nf(I,j,ie,se),$=new af(I,Q,j,ie),Pt=new rf(I,Xt,R),st=new jd(wt),St=new Sp(v,S,O,Wt,Xt,se,st),ht=new Xp(v,wt),xt=new Tp,Yt=new Ip(Wt),Et=new Yd(v,S,O,bt,$,p,c),vt=new Fp(v,$,Xt),L=new Yp(I,ie,Xt,bt),ut=new Zd(I,Wt,ie),Ot=new sf(I,Wt,ie),ie.programs=St.programs,v.capabilities=Xt,v.extensions=Wt,v.properties=wt,v.renderLists=xt,v.shadowMap=vt,v.state=bt,v.info=ie}lt();const X=new Hp(v,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const b=Wt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Wt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(b){b!==void 0&&(V=b,this.setSize(W,q,!1))},this.getSize=function(b){return b.set(W,q)},this.setSize=function(b,D,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=b,q=D,e.width=Math.floor(b*V),e.height=Math.floor(D*V),B===!0&&(e.style.width=b+"px",e.style.height=D+"px"),this.setViewport(0,0,b,D)},this.getDrawingBufferSize=function(b){return b.set(W*V,q*V).floor()},this.setDrawingBufferSize=function(b,D,B){W=b,q=D,V=B,e.width=Math.floor(b*B),e.height=Math.floor(D*B),this.setViewport(0,0,b,D)},this.getCurrentViewport=function(b){return b.copy(P)},this.getViewport=function(b){return b.copy(z)},this.setViewport=function(b,D,B,G){b.isVector4?z.set(b.x,b.y,b.z,b.w):z.set(b,D,B,G),bt.viewport(P.copy(z).multiplyScalar(V).round())},this.getScissor=function(b){return b.copy(J)},this.setScissor=function(b,D,B,G){b.isVector4?J.set(b.x,b.y,b.z,b.w):J.set(b,D,B,G),bt.scissor(N.copy(J).multiplyScalar(V).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(b){bt.setScissorTest(rt=b)},this.setOpaqueSort=function(b){nt=b},this.setTransparentSort=function(b){ot=b},this.getClearColor=function(b){return b.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor.apply(Et,arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha.apply(Et,arguments)},this.clear=function(b=!0,D=!0,B=!0){let G=0;if(b){let F=!1;if(C!==null){const et=C.texture.format;F=et===br||et===wr||et===Sr}if(F){const et=C.texture.type,ft=et===Tn||et===ni||et===$i||et===Ci||et===yr||et===Mr,yt=Et.getClearColor(),Mt=Et.getClearAlpha(),Ft=yt.r,kt=yt.g,Tt=yt.b;ft?(_[0]=Ft,_[1]=kt,_[2]=Tt,_[3]=Mt,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Ft,g[1]=kt,g[2]=Tt,g[3]=Mt,I.clearBufferiv(I.COLOR,0,g))}else G|=I.COLOR_BUFFER_BIT}D&&(G|=I.DEPTH_BUFFER_BIT),B&&(G|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Et.dispose(),xt.dispose(),Yt.dispose(),wt.dispose(),S.dispose(),O.dispose(),$.dispose(),se.dispose(),L.dispose(),St.dispose(),X.dispose(),X.removeEventListener("sessionstart",Cr),X.removeEventListener("sessionend",Ir),Gn.stop()};function K(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const b=ie.autoReset,D=vt.enabled,B=vt.autoUpdate,G=vt.needsUpdate,F=vt.type;lt(),ie.autoReset=b,vt.enabled=D,vt.autoUpdate=B,vt.needsUpdate=G,vt.type=F}function pt(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function zt(b){const D=b.target;D.removeEventListener("dispose",zt),de(D)}function de(b){we(b),wt.remove(b)}function we(b){const D=wt.get(b).programs;D!==void 0&&(D.forEach(function(B){St.releaseProgram(B)}),b.isShaderMaterial&&St.releaseShaderCache(b))}this.renderBufferDirect=function(b,D,B,G,F,et){D===null&&(D=ae);const ft=F.isMesh&&F.matrixWorld.determinant()<0,yt=Lc(b,D,B,G,F);bt.setMaterial(G,ft);let Mt=B.index,Ft=1;if(G.wireframe===!0){if(Mt=Q.getWireframeAttribute(B),Mt===void 0)return;Ft=2}const kt=B.drawRange,Tt=B.attributes.position;let $t=kt.start*Ft,te=(kt.start+kt.count)*Ft;et!==null&&($t=Math.max($t,et.start*Ft),te=Math.min(te,(et.start+et.count)*Ft)),Mt!==null?($t=Math.max($t,0),te=Math.min(te,Mt.count)):Tt!=null&&($t=Math.max($t,0),te=Math.min(te,Tt.count));const pe=te-$t;if(pe<0||pe===1/0)return;se.setup(F,G,yt,B,Mt);let fe,Kt=ut;if(Mt!==null&&(fe=j.get(Mt),Kt=Ot,Kt.setIndex(fe)),F.isMesh)G.wireframe===!0?(bt.setLineWidth(G.wireframeLinewidth*le()),Kt.setMode(I.LINES)):Kt.setMode(I.TRIANGLES);else if(F.isLine){let At=G.linewidth;At===void 0&&(At=1),bt.setLineWidth(At*le()),F.isLineSegments?Kt.setMode(I.LINES):F.isLineLoop?Kt.setMode(I.LINE_LOOP):Kt.setMode(I.LINE_STRIP)}else F.isPoints?Kt.setMode(I.POINTS):F.isSprite&&Kt.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)Kt.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Kt.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const At=F._multiDrawStarts,Me=F._multiDrawCounts,ee=F._multiDrawCount,Ze=Mt?j.get(Mt).bytesPerElement:1,oi=wt.get(G).currentProgram.getUniforms();for(let Ne=0;Ne<ee;Ne++)oi.setValue(I,"_gl_DrawID",Ne),Kt.render(At[Ne]/Ze,Me[Ne])}else if(F.isInstancedMesh)Kt.renderInstances($t,pe,F.count);else if(B.isInstancedBufferGeometry){const At=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Me=Math.min(B.instanceCount,At);Kt.renderInstances($t,pe,Me)}else Kt.render($t,pe)};function ne(b,D,B){b.transparent===!0&&b.side===tn&&b.forceSinglePass===!1?(b.side=ke,b.needsUpdate=!0,ns(b,D,B),b.side=zn,b.needsUpdate=!0,ns(b,D,B),b.side=tn):ns(b,D,B)}this.compile=function(b,D,B=null){B===null&&(B=b),f=Yt.get(B),f.init(D),x.push(f),B.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),b!==B&&b.traverseVisible(function(F){F.isLight&&F.layers.test(D.layers)&&(f.pushLight(F),F.castShadow&&f.pushShadow(F))}),f.setupLights();const G=new Set;return b.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const et=F.material;if(et)if(Array.isArray(et))for(let ft=0;ft<et.length;ft++){const yt=et[ft];ne(yt,B,F),G.add(yt)}else ne(et,B,F),G.add(et)}),x.pop(),f=null,G},this.compileAsync=function(b,D,B=null){const G=this.compile(b,D,B);return new Promise(F=>{function et(){if(G.forEach(function(ft){wt.get(ft).currentProgram.isReady()&&G.delete(ft)}),G.size===0){F(b);return}setTimeout(et,10)}Wt.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let qe=null;function pn(b){qe&&qe(b)}function Cr(){Gn.stop()}function Ir(){Gn.start()}const Gn=new bc;Gn.setAnimationLoop(pn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(b){qe=b,X.setAnimationLoop(b),b===null?Gn.stop():Gn.start()},X.addEventListener("sessionstart",Cr),X.addEventListener("sessionend",Ir),this.render=function(b,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(D),D=X.getCamera()),b.isScene===!0&&b.onBeforeRender(v,b,D,C),f=Yt.get(b,x.length),f.init(D),x.push(f),Rt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),Y.setFromProjectionMatrix(Rt),_t=this.localClippingEnabled,tt=st.init(this.clippingPlanes,_t),m=xt.get(b,M.length),m.init(),M.push(m),X.enabled===!0&&X.isPresenting===!0){const et=v.xr.getDepthSensingMesh();et!==null&&Ws(et,D,-1/0,v.sortObjects)}Ws(b,D,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(nt,ot),Zt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,Zt&&Et.addToRenderList(m,b),this.info.render.frame++,tt===!0&&st.beginShadows();const B=f.state.shadowsArray;vt.render(B,b,D),tt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,F=m.transmissive;if(f.setupLights(),D.isArrayCamera){const et=D.cameras;if(F.length>0)for(let ft=0,yt=et.length;ft<yt;ft++){const Mt=et[ft];Dr(G,F,b,Mt)}Zt&&Et.render(b);for(let ft=0,yt=et.length;ft<yt;ft++){const Mt=et[ft];Lr(m,b,Mt,Mt.viewport)}}else F.length>0&&Dr(G,F,b,D),Zt&&Et.render(b),Lr(m,b,D);C!==null&&E===0&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),b.isScene===!0&&b.onAfterRender(v,b,D),se.resetDefaultState(),w=-1,y=null,x.pop(),x.length>0?(f=x[x.length-1],tt===!0&&st.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Ws(b,D,B,G){if(b.visible===!1)return;if(b.layers.test(D.layers)){if(b.isGroup)B=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(D);else if(b.isLight)f.pushLight(b),b.castShadow&&f.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||Y.intersectsSprite(b)){G&&Gt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Rt);const ft=$.update(b),yt=b.material;yt.visible&&m.push(b,ft,yt,B,Gt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||Y.intersectsObject(b))){const ft=$.update(b),yt=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Gt.copy(b.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Gt.copy(ft.boundingSphere.center)),Gt.applyMatrix4(b.matrixWorld).applyMatrix4(Rt)),Array.isArray(yt)){const Mt=ft.groups;for(let Ft=0,kt=Mt.length;Ft<kt;Ft++){const Tt=Mt[Ft],$t=yt[Tt.materialIndex];$t&&$t.visible&&m.push(b,ft,$t,B,Gt.z,Tt)}}else yt.visible&&m.push(b,ft,yt,B,Gt.z,null)}}const et=b.children;for(let ft=0,yt=et.length;ft<yt;ft++)Ws(et[ft],D,B,G)}function Lr(b,D,B,G){const F=b.opaque,et=b.transmissive,ft=b.transparent;f.setupLightsView(B),tt===!0&&st.setGlobalState(v.clippingPlanes,B),G&&bt.viewport(P.copy(G)),F.length>0&&es(F,D,B),et.length>0&&es(et,D,B),ft.length>0&&es(ft,D,B),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Dr(b,D,B,G){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[G.id]===void 0&&(f.state.transmissionRenderTarget[G.id]=new ii(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?ji:Tn,minFilter:ei,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const et=f.state.transmissionRenderTarget[G.id],ft=G.viewport||P;et.setSize(ft.z*v.transmissionResolutionScale,ft.w*v.transmissionResolutionScale);const yt=v.getRenderTarget();v.setRenderTarget(et),v.getClearColor(H),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),Zt&&Et.render(B);const Mt=v.toneMapping;v.toneMapping=Nn;const Ft=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),f.setupLightsView(G),tt===!0&&st.setGlobalState(v.clippingPlanes,G),es(b,B,G),R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Tt=0,$t=D.length;Tt<$t;Tt++){const te=D[Tt],pe=te.object,fe=te.geometry,Kt=te.material,At=te.group;if(Kt.side===tn&&pe.layers.test(G.layers)){const Me=Kt.side;Kt.side=ke,Kt.needsUpdate=!0,Fr(pe,B,G,fe,Kt,At),Kt.side=Me,Kt.needsUpdate=!0,kt=!0}}kt===!0&&(R.updateMultisampleRenderTarget(et),R.updateRenderTargetMipmap(et))}v.setRenderTarget(yt),v.setClearColor(H,Z),Ft!==void 0&&(G.viewport=Ft),v.toneMapping=Mt}function es(b,D,B){const G=D.isScene===!0?D.overrideMaterial:null;for(let F=0,et=b.length;F<et;F++){const ft=b[F],yt=ft.object,Mt=ft.geometry,Ft=G===null?ft.material:G,kt=ft.group;yt.layers.test(B.layers)&&Fr(yt,D,B,Mt,Ft,kt)}}function Fr(b,D,B,G,F,et){b.onBeforeRender(v,D,B,G,F,et),b.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),F.onBeforeRender(v,D,B,G,b,et),F.transparent===!0&&F.side===tn&&F.forceSinglePass===!1?(F.side=ke,F.needsUpdate=!0,v.renderBufferDirect(B,D,G,F,b,et),F.side=zn,F.needsUpdate=!0,v.renderBufferDirect(B,D,G,F,b,et),F.side=tn):v.renderBufferDirect(B,D,G,F,b,et),b.onAfterRender(v,D,B,G,F,et)}function ns(b,D,B){D.isScene!==!0&&(D=ae);const G=wt.get(b),F=f.state.lights,et=f.state.shadowsArray,ft=F.state.version,yt=St.getParameters(b,F.state,et,D,B),Mt=St.getProgramCacheKey(yt);let Ft=G.programs;G.environment=b.isMeshStandardMaterial?D.environment:null,G.fog=D.fog,G.envMap=(b.isMeshStandardMaterial?O:S).get(b.envMap||G.environment),G.envMapRotation=G.environment!==null&&b.envMap===null?D.environmentRotation:b.envMapRotation,Ft===void 0&&(b.addEventListener("dispose",zt),Ft=new Map,G.programs=Ft);let kt=Ft.get(Mt);if(kt!==void 0){if(G.currentProgram===kt&&G.lightsStateVersion===ft)return kr(b,yt),kt}else yt.uniforms=St.getUniforms(b),b.onBeforeCompile(yt,v),kt=St.acquireProgram(yt,Mt),Ft.set(Mt,kt),G.uniforms=yt.uniforms;const Tt=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Tt.clippingPlanes=st.uniform),kr(b,yt),G.needsLights=Fc(b),G.lightsStateVersion=ft,G.needsLights&&(Tt.ambientLightColor.value=F.state.ambient,Tt.lightProbe.value=F.state.probe,Tt.directionalLights.value=F.state.directional,Tt.directionalLightShadows.value=F.state.directionalShadow,Tt.spotLights.value=F.state.spot,Tt.spotLightShadows.value=F.state.spotShadow,Tt.rectAreaLights.value=F.state.rectArea,Tt.ltc_1.value=F.state.rectAreaLTC1,Tt.ltc_2.value=F.state.rectAreaLTC2,Tt.pointLights.value=F.state.point,Tt.pointLightShadows.value=F.state.pointShadow,Tt.hemisphereLights.value=F.state.hemi,Tt.directionalShadowMap.value=F.state.directionalShadowMap,Tt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Tt.spotShadowMap.value=F.state.spotShadowMap,Tt.spotLightMatrix.value=F.state.spotLightMatrix,Tt.spotLightMap.value=F.state.spotLightMap,Tt.pointShadowMap.value=F.state.pointShadowMap,Tt.pointShadowMatrix.value=F.state.pointShadowMatrix),G.currentProgram=kt,G.uniformsList=null,kt}function Ur(b){if(b.uniformsList===null){const D=b.currentProgram.getUniforms();b.uniformsList=Fs.seqWithValue(D.seq,b.uniforms)}return b.uniformsList}function kr(b,D){const B=wt.get(b);B.outputColorSpace=D.outputColorSpace,B.batching=D.batching,B.batchingColor=D.batchingColor,B.instancing=D.instancing,B.instancingColor=D.instancingColor,B.instancingMorph=D.instancingMorph,B.skinning=D.skinning,B.morphTargets=D.morphTargets,B.morphNormals=D.morphNormals,B.morphColors=D.morphColors,B.morphTargetsCount=D.morphTargetsCount,B.numClippingPlanes=D.numClippingPlanes,B.numIntersection=D.numClipIntersection,B.vertexAlphas=D.vertexAlphas,B.vertexTangents=D.vertexTangents,B.toneMapping=D.toneMapping}function Lc(b,D,B,G,F){D.isScene!==!0&&(D=ae),R.resetTextureUnits();const et=D.fog,ft=G.isMeshStandardMaterial?D.environment:null,yt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Li,Mt=(G.isMeshStandardMaterial?O:S).get(G.envMap||ft),Ft=G.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,kt=!!B.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Tt=!!B.morphAttributes.position,$t=!!B.morphAttributes.normal,te=!!B.morphAttributes.color;let pe=Nn;G.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(pe=v.toneMapping);const fe=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Kt=fe!==void 0?fe.length:0,At=wt.get(G),Me=f.state.lights;if(tt===!0&&(_t===!0||b!==y)){const Ae=b===y&&G.id===w;st.setState(G,b,Ae)}let ee=!1;G.version===At.__version?(At.needsLights&&At.lightsStateVersion!==Me.state.version||At.outputColorSpace!==yt||F.isBatchedMesh&&At.batching===!1||!F.isBatchedMesh&&At.batching===!0||F.isBatchedMesh&&At.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&At.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&At.instancing===!1||!F.isInstancedMesh&&At.instancing===!0||F.isSkinnedMesh&&At.skinning===!1||!F.isSkinnedMesh&&At.skinning===!0||F.isInstancedMesh&&At.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&At.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&At.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&At.instancingMorph===!1&&F.morphTexture!==null||At.envMap!==Mt||G.fog===!0&&At.fog!==et||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==st.numPlanes||At.numIntersection!==st.numIntersection)||At.vertexAlphas!==Ft||At.vertexTangents!==kt||At.morphTargets!==Tt||At.morphNormals!==$t||At.morphColors!==te||At.toneMapping!==pe||At.morphTargetsCount!==Kt)&&(ee=!0):(ee=!0,At.__version=G.version);let Ze=At.currentProgram;ee===!0&&(Ze=ns(G,D,F));let oi=!1,Ne=!1,Oi=!1;const he=Ze.getUniforms(),He=At.uniforms;if(bt.useProgram(Ze.program)&&(oi=!0,Ne=!0,Oi=!0),G.id!==w&&(w=G.id,Ne=!0),oi||y!==b){bt.buffers.depth.getReversed()?(at.copy(b.projectionMatrix),El(at),Al(at),he.setValue(I,"projectionMatrix",at)):he.setValue(I,"projectionMatrix",b.projectionMatrix),he.setValue(I,"viewMatrix",b.matrixWorldInverse);const Le=he.map.cameraPosition;Le!==void 0&&Le.setValue(I,It.setFromMatrixPosition(b.matrixWorld)),Xt.logarithmicDepthBuffer&&he.setValue(I,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&he.setValue(I,"isOrthographic",b.isOrthographicCamera===!0),y!==b&&(y=b,Ne=!0,Oi=!0)}if(F.isSkinnedMesh){he.setOptional(I,F,"bindMatrix"),he.setOptional(I,F,"bindMatrixInverse");const Ae=F.skeleton;Ae&&(Ae.boneTexture===null&&Ae.computeBoneTexture(),he.setValue(I,"boneTexture",Ae.boneTexture,R))}F.isBatchedMesh&&(he.setOptional(I,F,"batchingTexture"),he.setValue(I,"batchingTexture",F._matricesTexture,R),he.setOptional(I,F,"batchingIdTexture"),he.setValue(I,"batchingIdTexture",F._indirectTexture,R),he.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&he.setValue(I,"batchingColorTexture",F._colorsTexture,R));const We=B.morphAttributes;if((We.position!==void 0||We.normal!==void 0||We.color!==void 0)&&Pt.update(F,B,Ze),(Ne||At.receiveShadow!==F.receiveShadow)&&(At.receiveShadow=F.receiveShadow,he.setValue(I,"receiveShadow",F.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(He.envMap.value=Mt,He.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&D.environment!==null&&(He.envMapIntensity.value=D.environmentIntensity),Ne&&(he.setValue(I,"toneMappingExposure",v.toneMappingExposure),At.needsLights&&Dc(He,Oi),et&&G.fog===!0&&ht.refreshFogUniforms(He,et),ht.refreshMaterialUniforms(He,G,V,q,f.state.transmissionRenderTarget[b.id]),Fs.upload(I,Ur(At),He,R)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Fs.upload(I,Ur(At),He,R),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&he.setValue(I,"center",F.center),he.setValue(I,"modelViewMatrix",F.modelViewMatrix),he.setValue(I,"normalMatrix",F.normalMatrix),he.setValue(I,"modelMatrix",F.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const Ae=G.uniformsGroups;for(let Le=0,Xs=Ae.length;Le<Xs;Le++){const Hn=Ae[Le];L.update(Hn,Ze),L.bind(Hn,Ze)}}return Ze}function Dc(b,D){b.ambientLightColor.needsUpdate=D,b.lightProbe.needsUpdate=D,b.directionalLights.needsUpdate=D,b.directionalLightShadows.needsUpdate=D,b.pointLights.needsUpdate=D,b.pointLightShadows.needsUpdate=D,b.spotLights.needsUpdate=D,b.spotLightShadows.needsUpdate=D,b.rectAreaLights.needsUpdate=D,b.hemisphereLights.needsUpdate=D}function Fc(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(b,D,B){wt.get(b.texture).__webglTexture=D,wt.get(b.depthTexture).__webglTexture=B;const G=wt.get(b);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=B===void 0,G.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,D){const B=wt.get(b);B.__webglFramebuffer=D,B.__useDefaultFramebuffer=D===void 0};const Uc=I.createFramebuffer();this.setRenderTarget=function(b,D=0,B=0){C=b,A=D,E=B;let G=!0,F=null,et=!1,ft=!1;if(b){const Mt=wt.get(b);if(Mt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(I.FRAMEBUFFER,null),G=!1;else if(Mt.__webglFramebuffer===void 0)R.setupRenderTarget(b);else if(Mt.__hasExternalTextures)R.rebindTextures(b,wt.get(b.texture).__webglTexture,wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Tt=b.depthTexture;if(Mt.__boundDepthTexture!==Tt){if(Tt!==null&&wt.has(Tt)&&(b.width!==Tt.image.width||b.height!==Tt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(b)}}const Ft=b.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(ft=!0);const kt=wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(kt[D])?F=kt[D][B]:F=kt[D],et=!0):b.samples>0&&R.useMultisampledRTT(b)===!1?F=wt.get(b).__webglMultisampledFramebuffer:Array.isArray(kt)?F=kt[B]:F=kt,P.copy(b.viewport),N.copy(b.scissor),k=b.scissorTest}else P.copy(z).multiplyScalar(V).floor(),N.copy(J).multiplyScalar(V).floor(),k=rt;if(B!==0&&(F=Uc),bt.bindFramebuffer(I.FRAMEBUFFER,F)&&G&&bt.drawBuffers(b,F),bt.viewport(P),bt.scissor(N),bt.setScissorTest(k),et){const Mt=wt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+D,Mt.__webglTexture,B)}else if(ft){const Mt=wt.get(b.texture),Ft=D;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Mt.__webglTexture,B,Ft)}else if(b!==null&&B!==0){const Mt=wt.get(b.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Mt.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(b,D,B,G,F,et,ft){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){bt.bindFramebuffer(I.FRAMEBUFFER,yt);try{const Mt=b.texture,Ft=Mt.format,kt=Mt.type;if(!Xt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=b.width-G&&B>=0&&B<=b.height-F&&I.readPixels(D,B,G,F,Nt.convert(Ft),Nt.convert(kt),et)}finally{const Mt=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(b,D,B,G,F,et,ft){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ft!==void 0&&(yt=yt[ft]),yt){const Mt=b.texture,Ft=Mt.format,kt=Mt.type;if(!Xt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=b.width-G&&B>=0&&B<=b.height-F){bt.bindFramebuffer(I.FRAMEBUFFER,yt);const Tt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.bufferData(I.PIXEL_PACK_BUFFER,et.byteLength,I.STREAM_READ),I.readPixels(D,B,G,F,Nt.convert(Ft),Nt.convert(kt),0);const $t=C!==null?wt.get(C).__webglFramebuffer:null;bt.bindFramebuffer(I.FRAMEBUFFER,$t);const te=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Tl(I,te,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Tt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,et),I.deleteBuffer(Tt),I.deleteSync(te),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,D=null,B=0){b.isTexture!==!0&&(Mi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,b=arguments[1]);const G=Math.pow(2,-B),F=Math.floor(b.image.width*G),et=Math.floor(b.image.height*G),ft=D!==null?D.x:0,yt=D!==null?D.y:0;R.setTexture2D(b,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,ft,yt,F,et),bt.unbindTexture()};const kc=I.createFramebuffer(),Oc=I.createFramebuffer();this.copyTextureToTexture=function(b,D,B=null,G=null,F=0,et=null){b.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,b=arguments[1],D=arguments[2],et=arguments[3]||0,B=null),et===null&&(F!==0?(Mi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),et=F,F=0):et=0);let ft,yt,Mt,Ft,kt,Tt,$t,te,pe;const fe=b.isCompressedTexture?b.mipmaps[et]:b.image;if(B!==null)ft=B.max.x-B.min.x,yt=B.max.y-B.min.y,Mt=B.isBox3?B.max.z-B.min.z:1,Ft=B.min.x,kt=B.min.y,Tt=B.isBox3?B.min.z:0;else{const We=Math.pow(2,-F);ft=Math.floor(fe.width*We),yt=Math.floor(fe.height*We),b.isDataArrayTexture?Mt=fe.depth:b.isData3DTexture?Mt=Math.floor(fe.depth*We):Mt=1,Ft=0,kt=0,Tt=0}G!==null?($t=G.x,te=G.y,pe=G.z):($t=0,te=0,pe=0);const Kt=Nt.convert(D.format),At=Nt.convert(D.type);let Me;D.isData3DTexture?(R.setTexture3D(D,0),Me=I.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(R.setTexture2DArray(D,0),Me=I.TEXTURE_2D_ARRAY):(R.setTexture2D(D,0),Me=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,D.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,D.unpackAlignment);const ee=I.getParameter(I.UNPACK_ROW_LENGTH),Ze=I.getParameter(I.UNPACK_IMAGE_HEIGHT),oi=I.getParameter(I.UNPACK_SKIP_PIXELS),Ne=I.getParameter(I.UNPACK_SKIP_ROWS),Oi=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,fe.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,fe.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ft),I.pixelStorei(I.UNPACK_SKIP_ROWS,kt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Tt);const he=b.isDataArrayTexture||b.isData3DTexture,He=D.isDataArrayTexture||D.isData3DTexture;if(b.isDepthTexture){const We=wt.get(b),Ae=wt.get(D),Le=wt.get(We.__renderTarget),Xs=wt.get(Ae.__renderTarget);bt.bindFramebuffer(I.READ_FRAMEBUFFER,Le.__webglFramebuffer),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Xs.__webglFramebuffer);for(let Hn=0;Hn<Mt;Hn++)he&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(b).__webglTexture,F,Tt+Hn),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(D).__webglTexture,et,pe+Hn)),I.blitFramebuffer(Ft,kt,ft,yt,$t,te,ft,yt,I.DEPTH_BUFFER_BIT,I.NEAREST);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(F!==0||b.isRenderTargetTexture||wt.has(b)){const We=wt.get(b),Ae=wt.get(D);bt.bindFramebuffer(I.READ_FRAMEBUFFER,kc),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Oc);for(let Le=0;Le<Mt;Le++)he?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,We.__webglTexture,F,Tt+Le):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,We.__webglTexture,F),He?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.__webglTexture,et,pe+Le):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ae.__webglTexture,et),F!==0?I.blitFramebuffer(Ft,kt,ft,yt,$t,te,ft,yt,I.COLOR_BUFFER_BIT,I.NEAREST):He?I.copyTexSubImage3D(Me,et,$t,te,pe+Le,Ft,kt,ft,yt):I.copyTexSubImage2D(Me,et,$t,te,Ft,kt,ft,yt);bt.bindFramebuffer(I.READ_FRAMEBUFFER,null),bt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else He?b.isDataTexture||b.isData3DTexture?I.texSubImage3D(Me,et,$t,te,pe,ft,yt,Mt,Kt,At,fe.data):D.isCompressedArrayTexture?I.compressedTexSubImage3D(Me,et,$t,te,pe,ft,yt,Mt,Kt,fe.data):I.texSubImage3D(Me,et,$t,te,pe,ft,yt,Mt,Kt,At,fe):b.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,et,$t,te,ft,yt,Kt,At,fe.data):b.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,et,$t,te,fe.width,fe.height,Kt,fe.data):I.texSubImage2D(I.TEXTURE_2D,et,$t,te,ft,yt,Kt,At,fe);I.pixelStorei(I.UNPACK_ROW_LENGTH,ee),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Ze),I.pixelStorei(I.UNPACK_SKIP_PIXELS,oi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ne),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Oi),et===0&&D.generateMipmaps&&I.generateMipmap(Me),bt.unbindTexture()},this.copyTextureToTexture3D=function(b,D,B=null,G=null,F=0){return b.isTexture!==!0&&(Mi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,G=arguments[1]||null,b=arguments[2],D=arguments[3],F=arguments[4]||0),Mi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,D,B,G,F)},this.initRenderTarget=function(b){wt.get(b).__webglFramebuffer===void 0&&R.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?R.setTextureCube(b,0):b.isData3DTexture?R.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?R.setTexture2DArray(b,0):R.setTexture2D(b,0),bt.unbindTexture()},this.resetState=function(){A=0,E=0,C=null,bt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}function gt(s,t,e){return Math.max(t,Math.min(e,s))}function dt(s,t,e){return s+(t-s)*e}function cn(s,t){const e=s.x-t.x,n=s.z-t.z;return Math.hypot(e,n)}function Pe(s,t){const e=s.x-t.x,n=s.y-t.y,i=s.z-t.z;return Math.hypot(e,n,i)}function Mn(s){return s>=6?3:s>=2?2:1}function Ve(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Zp(s,t,e){return s===1?t>=4.8&&t<=8.2&&e>=-7.2&&e<=1.2?"1F-2F 主楼梯":t<-4&&e>=-2?"1F 厨房":t<-4&&e<-2?"1F 储藏室":e<-4&&t>=-4&&t<=8.5?"1F 北回廊":t>8?"1F 东侧厅廊":e>=4?"1F 大门前厅":"1F 中央大厅":s===2?t>=-8.2&&t<=-4.8&&e>=-7.2&&e<=1.2?"2F-3F 阁楼楼梯":t<-4&&e>=1?"2F 主卧室":t>4&&e>=2?"2F 书房":t>8&&e>=-5&&e<2?"2F 浴室":e<-7?"2F 北回廊":t<-8&&e<1?"2F 西走廊":"2F 中央回廊":t>=3&&e<1?"3F 配电室":t>=3&&e>=1?"3F 阁楼工具区":t<-5&&e>=1?"3F 楼梯平台":"3F 阁楼杂物间"}function $p(){const s=globalThis;return s.AudioContext??s.webkitAudioContext??null}function jp(s,t=2048){const e=new Float32Array(new ArrayBuffer(t*4)),n=Math.max(1,s),i=Math.PI/180;for(let o=0;o<t;o++){const a=o*2/t-1;e[o]=(3+n)*a*20*i/(Math.PI+n*Math.abs(a))}return e}class Kp{ctx=null;masterGain=null;compressor=null;sfxBus=null;ambientGain=null;windFilter=null;droneFilter=null;tensionOscGain=null;ambientStoppables=[];whiteNoiseBuffer=null;pinkNoiseBuffer=null;brownNoiseBuffer=null;distortionCurve=null;muted=!1;disposed=!1;audioUnavailable=!1;lastPlayerYaw=Math.PI;heartbeatTimer=.2;breathTimer=.4;wasExhausted=!1;lastSpottedStingAt=-10;stepParity=0;unlock(){if(!(this.disposed||this.audioUnavailable)&&(this.ctx||this.initContext(),!!this.ctx&&this.ctx.state==="suspended"))try{this.ctx.resume().catch(()=>{})}catch{}}setMuted(t){if(this.muted=t,!(!this.ctx||!this.masterGain))try{const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.9,e,.03)}catch{}}isMuted(){return this.muted}update(t,e,n,i){if(this.disposed)return;const o=gt(Number.isFinite(t)?t:0,0,.25);if(this.lastPlayerYaw=e.yaw,!this.isRunning())return;const r=this.ctx.currentTime;if(this.ambientGain&&this.droneFilter&&this.tensionOscGain&&this.windFilter){let h=.24;i==="playing"?h=1:i==="dying"?h=.3:i==="paused"?h=.16:i==="dead"?h=.22:i==="escaped"&&(h=.12),this.ambientGain.gain.setTargetAtTime(h,r,.22);const u=i==="playing"?gt(1-(n.distanceToPlayer-2.5)/13.5,0,1):0,d=i==="playing"&&(n.state==="chase"||n.state==="attacking")?.45:0,p=gt(u+d,0,1),_=dt(145,310,p),g=i==="playing"?dt(1e-4,.045,p*p):1e-4,m=e.floor===3?310:e.floor===2?255:210;this.droneFilter.frequency.setTargetAtTime(_,r,.25),this.tensionOscGain.gain.setTargetAtTime(g,r,.25),this.windFilter.frequency.setTargetAtTime(m,r,.5)}if(this.muted)return;const c=Math.abs(n.floor-e.floor),l=n.distanceToPlayer+c*4.5;if(i==="playing"&&l<16){const h=gt(1-(l-2.5)/13.5,0,1),u=n.state==="chase"||n.state==="attacking"?.16:0,d=gt(h+u,0,1),_=60/dt(58,152,d);if(this.heartbeatTimer-=o,this.heartbeatTimer<=0){const g=dt(.1,.78,Math.pow(d,1.3)),m=dt(.22,.13,d);this.playHeartbeatPulse(g,m),this.heartbeatTimer=_}}else this.heartbeatTimer=Math.min(this.heartbeatTimer,.15);if(i==="playing")if(e.stamina<32?this.wasExhausted=!0:e.stamina>52&&(this.wasExhausted=!1),e.stamina<32||this.wasExhausted&&e.stamina<48){const u=gt((48-e.stamina)/48,.15,1),d=dt(1.65,.98,u);if(this.breathTimer-=o,this.breathTimer<=0){const p=e.hidingSpotId?.58:1;this.playBreathCycle(dt(.06,.22,u)*p,u),this.breathTimer=d}}else this.breathTimer=Math.min(this.breathTimer,.25)}playPlayerFootstep(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime;this.stepParity=1-this.stepParity;const o=.92+Math.random()*.16+(this.stepParity===0?-.04:.04),a=t?.36:.17,r=e.createOscillator(),c=e.createGain();r.type="triangle";const l=(t?132:108)*o,h=(t?46:42)*o;if(r.frequency.setValueAtTime(l,i),r.frequency.exponentialRampToValueAtTime(h,i+.08),c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(a*.85,i+.007),c.gain.exponentialRampToValueAtTime(1e-4,i+.095),r.connect(c).connect(n),r.start(i),r.stop(i+.11),this.pinkNoiseBuffer){const u=e.createBufferSource();u.buffer=this.pinkNoiseBuffer;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime((t?460:280)*o,i),d.Q.setValueAtTime(t?1.4:1.8,i);const p=e.createGain();p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(a*.72,i+.006),p.gain.exponentialRampToValueAtTime(1e-4,i+(t?.095:.075)),u.connect(d).connect(p).connect(n),u.start(i,Math.random()*2.5,.12)}if(Math.random()<(t?.55:.32)){const u=e.createOscillator(),d=e.createBiquadFilter(),p=e.createGain();u.type="sawtooth";const _=(310+Math.random()*190)*o;u.frequency.setValueAtTime(_,i+.015),u.frequency.exponentialRampToValueAtTime(_*.78,i+.14),d.type="bandpass",d.frequency.setValueAtTime(_*1.4,i+.015),d.Q.setValueAtTime(10,i+.015),p.gain.setValueAtTime(1e-4,i+.015),p.gain.linearRampToValueAtTime(a*.11,i+.04),p.gain.exponentialRampToValueAtTime(1e-4,i+.15),u.connect(d).connect(p).connect(n),u.start(i+.015),u.stop(i+.16)}}playStalkerFootstep(t,e,n,i){if(!this.canPlaySfx())return;const o=this.ctx,a=this.sfxBus,r=o.currentTime,l=1/(1+Pe(t,n)*.18);if(l<.03)return;const h=e===i,u=.9+Math.random()*.2,d=o.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(h?1800:260,r),d.Q.setValueAtTime(h?.9:1.35,r);const p=t.x-n.x,_=t.z-n.z,g=Math.hypot(p,_);let m=0;if(g>.05){const T=Math.cos(this.lastPlayerYaw),A=-Math.sin(this.lastPlayerYaw);m=gt((p*T+_*A)/g,-.85,.85)}const f=o.createGain(),M=h?1:.86;if(f.gain.setValueAtTime(l*M*.82,r),typeof o.createStereoPanner=="function"){const T=o.createStereoPanner();T.pan.setValueAtTime(m,r),d.connect(T).connect(f).connect(a)}else d.connect(f).connect(a);const x=o.createOscillator(),v=o.createGain();if(x.type="sine",x.frequency.setValueAtTime(84*u,r),x.frequency.exponentialRampToValueAtTime(28,r+.17),v.gain.setValueAtTime(1e-4,r),v.gain.linearRampToValueAtTime(.95,r+.01),v.gain.exponentialRampToValueAtTime(1e-4,r+.2),x.connect(v).connect(d),x.start(r),x.stop(r+.22),this.brownNoiseBuffer){const T=o.createBufferSource();T.buffer=this.brownNoiseBuffer;const A=o.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime((h?150:105)*u,r),A.Q.setValueAtTime(1.5,r);const E=o.createGain();E.gain.setValueAtTime(1e-4,r),E.gain.linearRampToValueAtTime(.85,r+.012),E.gain.exponentialRampToValueAtTime(1e-4,r+.18),T.connect(A).connect(E).connect(d),T.start(r,Math.random()*2.5,.22)}if(this.pinkNoiseBuffer){const T=o.createBufferSource();T.buffer=this.pinkNoiseBuffer;const A=o.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime(760*u,r),A.Q.setValueAtTime(1.2,r);const E=o.createGain();E.gain.setValueAtTime(1e-4,r),E.gain.linearRampToValueAtTime(.45,r+.005),E.gain.exponentialRampToValueAtTime(1e-4,r+.09),T.connect(A).connect(E).connect(d),T.start(r,Math.random()*2.5,.12)}}playFlashlightClick(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const o=t.createBufferSource();o.buffer=this.whiteNoiseBuffer;const a=t.createBiquadFilter();a.type="highpass",a.frequency.setValueAtTime(2400,n);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.32,n+.002),r.gain.exponentialRampToValueAtTime(1e-4,n+.022),o.connect(a).connect(r).connect(e),o.start(n,Math.random()*1.2,.03)}const i=[{offset:0,startHz:3300,endHz:1850,gain:.16,dur:.018},{offset:.026,startHz:2700,endHz:1500,gain:.1,dur:.014}];for(const o of i){const a=n+o.offset,r=t.createOscillator(),c=t.createGain();r.type="square",r.frequency.setValueAtTime(o.startHz,a),r.frequency.exponentialRampToValueAtTime(o.endHz,a+o.dur),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(o.gain,a+.002),c.gain.exponentialRampToValueAtTime(1e-4,a+o.dur),r.connect(c).connect(e),r.start(a),r.stop(a+o.dur+.01)}}playDoorCreak(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=1/(1+Math.max(0,t)*.22);if(o<.03)return;const a=.58+Math.random()*.18,r=e.createGain();r.gain.setValueAtTime(o*.42,i),r.connect(n);const c=e.createOscillator(),l=e.createOscillator(),h=e.createGain(),u=e.createBiquadFilter(),d=e.createBiquadFilter(),p=e.createGain(),_=185+Math.random()*55;if(c.type="sawtooth",c.frequency.setValueAtTime(_,i),c.frequency.exponentialRampToValueAtTime(_*1.62,i+a*.42),c.frequency.exponentialRampToValueAtTime(_*.82,i+a),l.type="sine",l.frequency.setValueAtTime(16+Math.random()*8,i),h.gain.setValueAtTime(24,i),l.connect(h).connect(c.frequency),u.type="bandpass",u.frequency.setValueAtTime(480,i),u.frequency.linearRampToValueAtTime(760,i+a*.5),u.Q.setValueAtTime(8.5,i),d.type="bandpass",d.frequency.setValueAtTime(1280,i),d.Q.setValueAtTime(10,i),p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(.55,i+.08),p.gain.setValueAtTime(.42,i+a*.6),p.gain.exponentialRampToValueAtTime(1e-4,i+a),c.connect(u).connect(p),c.connect(d).connect(p),p.connect(r),c.start(i),l.start(i),c.stop(i+a+.03),l.stop(i+a+.03),this.pinkNoiseBuffer){const g=e.createBufferSource();g.buffer=this.pinkNoiseBuffer;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(340,i),m.Q.setValueAtTime(2.5,i);const f=e.createGain();f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(.24,i+.07),f.gain.exponentialRampToValueAtTime(1e-4,i+a*.9),g.connect(m).connect(f).connect(r),g.start(i,Math.random()*2,a)}}playDrawerSlide(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const r=t.createBufferSource();r.buffer=this.pinkNoiseBuffer;const c=t.createBiquadFilter();c.type="bandpass",c.frequency.setValueAtTime(480,n),c.frequency.linearRampToValueAtTime(790,n+.14),c.frequency.linearRampToValueAtTime(420,n+.25),c.Q.setValueAtTime(3.2,n);const l=t.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.32,n+.03),l.gain.setValueAtTime(.26,n+.18),l.gain.exponentialRampToValueAtTime(1e-4,n+.27),r.connect(c).connect(l).connect(e),r.start(n,Math.random()*2.5,.3)}const i=n+.2,o=t.createOscillator(),a=t.createGain();o.type="triangle",o.frequency.setValueAtTime(165,i),o.frequency.exponentialRampToValueAtTime(68,i+.055),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.2,i+.006),a.gain.exponentialRampToValueAtTime(1e-4,i+.065),o.connect(a).connect(e),o.start(i),o.stop(i+.08)}playItemPickup(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(640,n),i.frequency.exponentialRampToValueAtTime(240,n+.04),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.2,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.048),i.connect(o).connect(e),i.start(n),i.stop(n+.06);const a=t.createOscillator(),r=t.createGain();a.type="sine",a.frequency.setValueAtTime(1980,n+.02),a.frequency.exponentialRampToValueAtTime(1720,n+.09),r.gain.setValueAtTime(1e-4,n+.02),r.gain.linearRampToValueAtTime(.11,n+.025),r.gain.exponentialRampToValueAtTime(1e-4,n+.095),a.connect(r).connect(e),a.start(n+.02),a.stop(n+.11)}playItemDrop(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[{delay:0,gain:.72,pitch:1},{delay:.125,gain:.42,pitch:1.16},{delay:.22,gain:.2,pitch:1.28}];for(const o of i){const a=n+o.delay,r=t.createOscillator(),c=t.createGain();r.type="triangle",r.frequency.setValueAtTime(145*o.pitch,a),r.frequency.exponentialRampToValueAtTime(44,a+.09),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(o.gain*.65,a+.005),c.gain.exponentialRampToValueAtTime(1e-4,a+.11),r.connect(c).connect(e),r.start(a),r.stop(a+.12);const l=[587,932,1480,2240];for(let h=0;h<l.length;h++){const u=t.createOscillator(),d=t.createGain();u.type=h%2===0?"triangle":"sine",u.frequency.setValueAtTime(l[h]*o.pitch,a);const p=.22/(1+h*.45);d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(o.gain*.22/(1+h*.5),a+.003),d.gain.exponentialRampToValueAtTime(1e-4,a+p),u.connect(d).connect(e),u.start(a),u.stop(a+p+.02)}if(this.whiteNoiseBuffer){const h=t.createBufferSource();h.buffer=this.whiteNoiseBuffer;const u=t.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1600*o.pitch,a),u.Q.setValueAtTime(1.8,a);const d=t.createGain();d.gain.setValueAtTime(1e-4,a),d.gain.linearRampToValueAtTime(o.gain*.42,a+.003),d.gain.exponentialRampToValueAtTime(1e-4,a+.06),h.connect(u).connect(d).connect(e),h.start(a,Math.random()*1.2,.08)}}}playPryCrate(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(1320,n),i.frequency.exponentialRampToValueAtTime(640,n+.09),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.28,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.1),i.connect(o).connect(e),i.start(n),i.stop(n+.12);const a=t.createOscillator(),r=t.createBiquadFilter(),c=t.createGain();a.type="sawtooth",a.frequency.setValueAtTime(165,n+.05),a.frequency.exponentialRampToValueAtTime(280,n+.34),r.type="bandpass",r.frequency.setValueAtTime(520,n+.05),r.Q.setValueAtTime(6,n+.05),c.gain.setValueAtTime(1e-4,n+.05),c.gain.linearRampToValueAtTime(.22,n+.14),c.gain.exponentialRampToValueAtTime(1e-4,n+.38),a.connect(r).connect(c).connect(e),a.start(n+.05),a.stop(n+.4);const l=[{delay:.25,freq:980,gain:.62},{delay:.38,freq:1380,gain:.72},{delay:.49,freq:820,gain:.56}];for(const p of l){const _=n+p.delay;if(this.whiteNoiseBuffer){const f=t.createBufferSource();f.buffer=this.whiteNoiseBuffer;const M=t.createBiquadFilter();M.type="bandpass",M.frequency.setValueAtTime(p.freq,_),M.Q.setValueAtTime(2.2,_);const x=t.createGain();x.gain.setValueAtTime(1e-4,_),x.gain.linearRampToValueAtTime(p.gain,_+.003),x.gain.exponentialRampToValueAtTime(1e-4,_+.085),f.connect(M).connect(x).connect(e),f.start(_,Math.random()*1.2,.1)}const g=t.createOscillator(),m=t.createGain();g.type="square",g.frequency.setValueAtTime(p.freq*.45,_),g.frequency.exponentialRampToValueAtTime(95,_+.065),m.gain.setValueAtTime(1e-4,_),m.gain.linearRampToValueAtTime(p.gain*.38,_+.004),m.gain.exponentialRampToValueAtTime(1e-4,_+.075),g.connect(m).connect(e),g.start(_),g.stop(_+.085)}const h=n+.64,u=t.createOscillator(),d=t.createGain();u.type="triangle",u.frequency.setValueAtTime(125,h),u.frequency.exponentialRampToValueAtTime(42,h+.14),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(.45,h+.008),d.gain.exponentialRampToValueAtTime(1e-4,h+.16),u.connect(d).connect(e),u.start(h),u.stop(h+.18)}playBreakerSwitch(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=e.createOscillator(),a=e.createGain();if(o.type="triangle",o.frequency.setValueAtTime(130,i),o.frequency.exponentialRampToValueAtTime(38,i+.12),a.gain.setValueAtTime(1e-4,i),a.gain.linearRampToValueAtTime(.65,i+.006),a.gain.exponentialRampToValueAtTime(1e-4,i+.14),o.connect(a).connect(n),o.start(i),o.stop(i+.16),this.whiteNoiseBuffer){const m=e.createBufferSource();m.buffer=this.whiteNoiseBuffer;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1850,i),f.Q.setValueAtTime(2.6,i);const M=e.createGain();M.gain.setValueAtTime(1e-4,i),M.gain.linearRampToValueAtTime(.42,i+.004),M.gain.exponentialRampToValueAtTime(1e-4,i+.055),m.connect(f).connect(M).connect(n),m.start(i,Math.random()*1.1,.07)}if(!t)return;const r=e.createOscillator(),c=e.createOscillator(),l=e.createBiquadFilter(),h=e.createGain();r.type="sawtooth",c.type="triangle",r.frequency.setValueAtTime(52,i+.05),r.frequency.exponentialRampToValueAtTime(60,i+.45),c.frequency.setValueAtTime(104,i+.05),c.frequency.exponentialRampToValueAtTime(120,i+.45),l.type="lowpass",l.frequency.setValueAtTime(420,i+.05),h.gain.setValueAtTime(1e-4,i+.05),h.gain.linearRampToValueAtTime(.32,i+.35),h.gain.setValueAtTime(.24,i+1),h.gain.exponentialRampToValueAtTime(1e-4,i+1.55),r.connect(l),c.connect(l),l.connect(h).connect(n),r.start(i+.05),c.start(i+.05),r.stop(i+1.6),c.stop(i+1.6);const u=i+.22,d=1.25;if(this.pinkNoiseBuffer){const m=e.createBufferSource();m.buffer=this.pinkNoiseBuffer,m.loop=!0;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(340,u),f.frequency.linearRampToValueAtTime(520,u+d),f.Q.setValueAtTime(3,u);const M=e.createOscillator(),x=e.createGain(),v=e.createGain();M.type="square",M.frequency.setValueAtTime(14,u),x.gain.setValueAtTime(.14,u),v.gain.setValueAtTime(1e-4,u),v.gain.linearRampToValueAtTime(.38,u+.14),v.gain.setValueAtTime(.32,u+d-.18),v.gain.exponentialRampToValueAtTime(1e-4,u+d),M.connect(x).connect(v.gain),m.connect(f).connect(v).connect(n),m.start(u),M.start(u),m.stop(u+d+.03),M.stop(u+d+.03)}const p=u+d-.04,_=e.createOscillator(),g=e.createGain();_.type="triangle",_.frequency.setValueAtTime(180,p),_.frequency.exponentialRampToValueAtTime(55,p+.16),g.gain.setValueAtTime(1e-4,p),g.gain.linearRampToValueAtTime(.45,p+.008),g.gain.exponentialRampToValueAtTime(1e-4,p+.18),_.connect(g).connect(n),_.start(p),_.stop(p+.2)}playCutChain(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=n+.04;if(this.whiteNoiseBuffer){const r=t.createBufferSource();r.buffer=this.whiteNoiseBuffer;const c=t.createBiquadFilter();c.type="highpass",c.frequency.setValueAtTime(1400,i);const l=t.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(.85,i+.002),l.gain.exponentialRampToValueAtTime(1e-4,i+.09),r.connect(c).connect(l).connect(e),r.start(i,Math.random()*1.1,.11)}const o=[2480,3720,1620];for(let r=0;r<o.length;r++){const c=t.createOscillator(),l=t.createGain();c.type=r===0?"sawtooth":"sine",c.frequency.setValueAtTime(o[r],i),c.frequency.exponentialRampToValueAtTime(o[r]*.86,i+.22),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(.28/(r+1),i+.003),l.gain.exponentialRampToValueAtTime(1e-4,i+.24),c.connect(l).connect(e),c.start(i),c.stop(i+.26)}const a=[.13,.19,.26,.34,.43,.54];for(let r=0;r<a.length;r++){const c=n+a[r],l=.34*Math.pow(.8,r),h=t.createOscillator(),u=t.createGain();h.type="triangle";const d=1450+r*537%1350;h.frequency.setValueAtTime(d,c),h.frequency.exponentialRampToValueAtTime(d*.72,c+.085),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(l,c+.003),u.gain.exponentialRampToValueAtTime(1e-4,c+.09),h.connect(u).connect(e),h.start(c),h.stop(c+.11)}}playUnlockDoor(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[.02,.1,.18];for(let l=0;l<i.length;l++){const h=n+i[l],u=t.createOscillator(),d=t.createGain();u.type="square",u.frequency.setValueAtTime(1650+l*280,h),u.frequency.exponentialRampToValueAtTime(920,h+.028),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(.16,h+.003),d.gain.exponentialRampToValueAtTime(1e-4,h+.032),u.connect(d).connect(e),u.start(h),u.stop(h+.04)}const o=n+.27,a=t.createOscillator(),r=t.createGain();a.type="triangle",a.frequency.setValueAtTime(340,o),a.frequency.exponentialRampToValueAtTime(95,o+.13),r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(.48,o+.008),r.gain.exponentialRampToValueAtTime(1e-4,o+.16),a.connect(r).connect(e),a.start(o),a.stop(o+.18);const c=n+.4;if(this.whiteNoiseBuffer){const l=t.createBufferSource();l.buffer=this.whiteNoiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(2100,c),h.Q.setValueAtTime(3,c);const u=t.createGain();u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(.3,c+.003),u.gain.exponentialRampToValueAtTime(1e-4,c+.045),l.connect(h).connect(u).connect(e),l.start(c,Math.random()*1.1,.06)}}playWardrobeToggle(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createBiquadFilter(),a=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(310,n),i.frequency.exponentialRampToValueAtTime(220,n+.28),o.type="bandpass",o.frequency.setValueAtTime(620,n),o.Q.setValueAtTime(7.5,n),a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.14,n+.045),a.gain.exponentialRampToValueAtTime(1e-4,n+.3),i.connect(o).connect(a).connect(e),i.start(n),i.stop(n+.32);const r=n+.22,c=t.createOscillator(),l=t.createGain();c.type="sine",c.frequency.setValueAtTime(140,r),c.frequency.exponentialRampToValueAtTime(58,r+.06),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.18,r+.006),l.gain.exponentialRampToValueAtTime(1e-4,r+.075),c.connect(l).connect(e),c.start(r),c.stop(r+.09)}playSpottedSting(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(n-this.lastSpottedStingAt<1.2)return;this.lastSpottedStingAt=n;const i=[164.81,174.61,233.08,329.63,349.23],o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(520,n),o.frequency.exponentialRampToValueAtTime(2600,n+.14),o.frequency.exponentialRampToValueAtTime(760,n+1.35),o.Q.setValueAtTime(1.8,n);const a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.55,n+.03),a.gain.exponentialRampToValueAtTime(.18,n+.45),a.gain.exponentialRampToValueAtTime(1e-4,n+1.45),o.connect(a).connect(e);for(let l=0;l<i.length;l++){const h=t.createOscillator();h.type=l<2?"sawtooth":"triangle",h.frequency.setValueAtTime(i[l],n),h.frequency.linearRampToValueAtTime(i[l]*(l%2===0?1.018:.985),n+1.4),h.connect(o),h.start(n),h.stop(n+1.5)}const r=t.createOscillator(),c=t.createGain();r.type="sine",r.frequency.setValueAtTime(62,n),r.frequency.exponentialRampToValueAtTime(30,n+.75),c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(.55,n+.025),c.gain.exponentialRampToValueAtTime(1e-4,n+.85),r.connect(c).connect(e),r.start(n),r.stop(n+.9)}playJumpScareSlash(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const p=t.createBufferSource();p.buffer=this.whiteNoiseBuffer;const _=t.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(850,n),_.frequency.exponentialRampToValueAtTime(4800,n+.075),_.frequency.exponentialRampToValueAtTime(1100,n+.19),_.Q.setValueAtTime(2.4,n);const g=t.createGain();g.gain.setValueAtTime(1e-4,n),g.gain.linearRampToValueAtTime(.85,n+.045),g.gain.exponentialRampToValueAtTime(1e-4,n+.21),p.connect(_).connect(g).connect(e),p.start(n,Math.random()*.8,.24)}const i=t.createOscillator(),o=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(3100,n+.02),i.frequency.exponentialRampToValueAtTime(1380,n+.26),o.gain.setValueAtTime(1e-4,n+.02),o.gain.linearRampToValueAtTime(.28,n+.04),o.gain.exponentialRampToValueAtTime(1e-4,n+.28),i.connect(o).connect(e),i.start(n+.02),i.stop(n+.3);const a=n+.06,r=t.createOscillator(),c=t.createGain();r.type="sine",r.frequency.setValueAtTime(115,a),r.frequency.exponentialRampToValueAtTime(24,a+.42),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.95,a+.012),c.gain.exponentialRampToValueAtTime(1e-4,a+.48),r.connect(c).connect(e),r.start(a),r.stop(a+.52);const l=t.createWaveShaper();l.curve=this.distortionCurve,l.oversample="2x";const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1600,a),h.frequency.exponentialRampToValueAtTime(620,a+.72),h.Q.setValueAtTime(1.5,a);const u=t.createGain();u.gain.setValueAtTime(1e-4,a),u.gain.linearRampToValueAtTime(.62,a+.025),u.gain.exponentialRampToValueAtTime(.18,a+.36),u.gain.exponentialRampToValueAtTime(1e-4,a+.8),l.connect(h).connect(u).connect(e);const d=[495,534,742,1085];for(let p=0;p<d.length;p++){const _=t.createOscillator();_.type="sawtooth",_.frequency.setValueAtTime(d[p],a),_.frequency.exponentialRampToValueAtTime(d[p]*(p%2===0?.72:1.15),a+.76),_.connect(l),_.start(a),_.stop(a+.82)}}playEscapeChime(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const o=t.createBufferSource();o.buffer=this.pinkNoiseBuffer;const a=t.createBiquadFilter();a.type="bandpass",a.frequency.setValueAtTime(320,n),a.frequency.exponentialRampToValueAtTime(740,n+.95),a.frequency.exponentialRampToValueAtTime(240,n+2.5),a.Q.setValueAtTime(1.4,n);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.24,n+.65),r.gain.exponentialRampToValueAtTime(1e-4,n+2.6),o.connect(a).connect(r).connect(e),o.start(n,0,2.7)}const i=[{hz:146.83,delay:0,gain:.24},{hz:220,delay:.08,gain:.22},{hz:369.99,delay:.16,gain:.2},{hz:440,delay:.24,gain:.18},{hz:587.33,delay:.34,gain:.16}];for(const o of i){const a=n+o.delay,r=t.createOscillator(),c=t.createOscillator(),l=t.createBiquadFilter(),h=t.createGain();r.type="sine",c.type="triangle",r.frequency.setValueAtTime(o.hz,a),c.frequency.setValueAtTime(o.hz*2,a),l.type="lowpass",l.frequency.setValueAtTime(2200,a),l.frequency.exponentialRampToValueAtTime(680,a+2.5),h.gain.setValueAtTime(1e-4,a),h.gain.linearRampToValueAtTime(o.gain,a+.12),h.gain.exponentialRampToValueAtTime(1e-4,a+2.7);const u=t.createGain();u.gain.setValueAtTime(.18,a),r.connect(l),c.connect(u).connect(l),l.connect(h).connect(e),r.start(a),c.start(a),r.stop(a+2.8),c.stop(a+2.8)}}dispose(){if(!this.disposed){this.disposed=!0;for(const t of this.ambientStoppables)try{t.stop(),t.disconnect()}catch{}this.ambientStoppables=[];for(const t of[this.sfxBus,this.ambientGain,this.compressor,this.masterGain])if(t)try{t.disconnect()}catch{}if(this.ctx){const t=this.ctx;this.ctx=null;try{t.close().catch(()=>{})}catch{}}this.masterGain=null,this.compressor=null,this.sfxBus=null,this.ambientGain=null,this.windFilter=null,this.droneFilter=null,this.tensionOscGain=null}}isRunning(){return!this.disposed&&this.ctx!==null&&this.ctx.state==="running"}canPlaySfx(){return this.isRunning()&&!this.muted&&this.sfxBus!==null}initContext(){const t=$p();if(!t){this.audioUnavailable=!0;return}try{const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.setValueAtTime(-12,e.currentTime),n.knee.setValueAtTime(16,e.currentTime),n.ratio.setValueAtTime(6,e.currentTime),n.attack.setValueAtTime(.005,e.currentTime),n.release.setValueAtTime(.16,e.currentTime);const i=e.createGain();i.gain.setValueAtTime(this.muted?0:.9,e.currentTime);const o=e.createGain();o.gain.setValueAtTime(.95,e.currentTime);const a=e.createGain();a.gain.setValueAtTime(.24,e.currentTime),o.connect(n),a.connect(n),n.connect(i),i.connect(e.destination),this.compressor=n,this.masterGain=i,this.sfxBus=o,this.ambientGain=a,this.buildNoiseBuffers(e),this.distortionCurve=jp(45),this.startAmbientSoundscape(e,a)}catch{this.audioUnavailable=!0,this.ctx=null}}buildNoiseBuffers(t){const e=t.sampleRate,n=Math.floor(e*2),i=t.createBuffer(1,n,e),o=i.getChannelData(0);for(let v=0;v<n;v++)o[v]=Math.random()*2-1;this.whiteNoiseBuffer=i;const a=Math.floor(e*4),r=t.createBuffer(1,a,e),c=r.getChannelData(0);let l=0,h=0,u=0,d=0,p=0,_=0,g=0;for(let v=0;v<a;v++){const T=Math.random()*2-1;l=.99886*l+T*.0555179,h=.99332*h+T*.0750759,u=.969*u+T*.153852,d=.8665*d+T*.3104856,p=.55*p+T*.5329522,_=-.7616*_-T*.016898,c[v]=(l+h+u+d+p+_+g+T*.5362)*.11,g=T*.115926}this.pinkNoiseBuffer=r;const m=Math.floor(e*4),f=t.createBuffer(1,m,e),M=f.getChannelData(0);let x=0;for(let v=0;v<m;v++){const T=Math.random()*2-1;x=(x+.02*T)/1.02,M[v]=gt(x*3.4,-1,1)}this.brownNoiseBuffer=f}startAmbientSoundscape(t,e){const n=t.currentTime;if(this.pinkNoiseBuffer){const u=t.createBufferSource();u.buffer=this.pinkNoiseBuffer,u.loop=!0;const d=t.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(220,n),d.Q.setValueAtTime(2.4,n);const p=t.createOscillator(),_=t.createGain();p.type="sine",p.frequency.setValueAtTime(.11,n),_.gain.setValueAtTime(95,n),p.connect(_).connect(d.frequency);const g=t.createGain();g.gain.setValueAtTime(.16,n),u.connect(d).connect(g).connect(e),u.start(n),p.start(n),this.windFilter=d,this.ambientStoppables.push(u,p)}if(this.brownNoiseBuffer){const u=t.createBufferSource();u.buffer=this.brownNoiseBuffer,u.loop=!0;const d=t.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(95,n);const p=t.createGain();p.gain.setValueAtTime(.14,n),u.connect(d).connect(p).connect(e),u.start(n),this.ambientStoppables.push(u)}const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(150,n),i.Q.setValueAtTime(1.1,n);const o=t.createGain();o.gain.setValueAtTime(.085,n),i.connect(o).connect(e);const a=t.createOscillator();a.type="sine",a.frequency.setValueAtTime(48,n);const r=t.createOscillator();r.type="triangle",r.frequency.setValueAtTime(71.6,n);const c=t.createGain();c.gain.setValueAtTime(.45,n);const l=t.createOscillator();l.type="sawtooth",l.frequency.setValueAtTime(51.2,n);const h=t.createGain();h.gain.setValueAtTime(1e-4,n),a.connect(i),r.connect(c).connect(i),l.connect(h).connect(i),a.start(n),r.start(n),l.start(n),this.droneFilter=i,this.tensionOscGain=h,this.ambientStoppables.push(a,r,l)}playHeartbeatPulse(t,e){if(!this.canPlaySfx())return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,a=n.createBiquadFilter();a.type="lowpass",a.frequency.setValueAtTime(145,o),a.Q.setValueAtTime(1.2,o),a.connect(i);const r=[{offset:0,startHz:78,endHz:34,gain:t,dur:.12},{offset:e,startHz:64,endHz:30,gain:t*.68,dur:.1}];for(const c of r){const l=o+c.offset,h=n.createOscillator(),u=n.createGain();if(h.type="sine",h.frequency.setValueAtTime(c.startHz,l),h.frequency.exponentialRampToValueAtTime(c.endHz,l+c.dur),u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(c.gain,l+.015),u.gain.exponentialRampToValueAtTime(1e-4,l+c.dur+.02),h.connect(u).connect(a),h.start(l),h.stop(l+c.dur+.04),this.brownNoiseBuffer){const d=n.createBufferSource();d.buffer=this.brownNoiseBuffer;const p=n.createGain();p.gain.setValueAtTime(1e-4,l),p.gain.linearRampToValueAtTime(c.gain*.45,l+.012),p.gain.exponentialRampToValueAtTime(1e-4,l+c.dur),d.connect(p).connect(a),d.start(l,Math.random()*2.5,c.dur+.02)}}}playBreathCycle(t,e){if(!this.canPlaySfx()||!this.pinkNoiseBuffer)return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,a=dt(.32,.22,e),r=a+.05,c=dt(.42,.28,e),l=n.createBufferSource();l.buffer=this.pinkNoiseBuffer;const h=n.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(920,o),h.frequency.linearRampToValueAtTime(1260,o+a),h.Q.setValueAtTime(2.8,o);const u=n.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(t*.72,o+a*.45),u.gain.exponentialRampToValueAtTime(1e-4,o+a),l.connect(h).connect(u).connect(i),l.start(o,Math.random()*2.4,a+.02);const d=o+r,p=n.createBufferSource();p.buffer=this.pinkNoiseBuffer;const _=n.createBiquadFilter();_.type="bandpass",_.frequency.setValueAtTime(760,d),_.frequency.exponentialRampToValueAtTime(430,d+c),_.Q.setValueAtTime(2.2,d);const g=n.createGain();g.gain.setValueAtTime(1e-4,d),g.gain.linearRampToValueAtTime(t,d+c*.28),g.gain.exponentialRampToValueAtTime(1e-4,d+c),p.connect(_).connect(g).connect(i),p.start(d,Math.random()*2.4,c+.02)}}function Qp(){return new Kp}const mr=4,Si={1:0,2:4,3:8},bs={minX:-12,maxX:12,minZ:-10,maxZ:10},Ht={radius:.36,standHeight:1.75,standEyeHeight:1.6,crouchHeight:.96,crouchEyeHeight:.84,walkSpeed:3.3,sprintSpeed:5.5,crouchSpeed:1.75,gravity:22,maxStepUp:.65,maxStamina:100,staminaDrainPerSec:28,staminaRegenPerSec:17,staminaResumeThreshold:18,interactDistance:2.65,spawnPosition:{x:0,y:0,z:6.4},spawnYaw:Math.PI,spawnPitch:-.04},ce={radius:.42,height:2.18,eyeHeight:1.88,patrolSpeed:2.2,investigateSpeed:3.15,chaseSpeed:4.05,searchSpeed:2.55,visionRange:14.5,visionRangeFlashlightBonus:3.5,visionFovDeg:104,attackRange:1.75,attackWindupSec:.42,investigatePauseSec:3,searchDurationSec:5.5,doorOpenDistance:1.65,spawnProtectionSec:5},Je={walkStep:4.5,sprintStep:13.5,doorCreak:8.5,drawerSlide:6,itemDrop:17,pryCrate:19,breakerSwitch:20,cutChain:19,unlockDoor:10},fn={fuse:{id:"fuse",name:"保险丝",shortDesc:"装入 3F 配电箱以恢复电力",color:14261030},bolt_cutters:{id:"bolt_cutters",name:"断线钳",shortDesc:"剪断 1F 大门上的铁链挂锁",color:12073517},crowbar:{id:"crowbar",name:"撬棍",shortDesc:"撬开 2F 书房封死的木箱",color:6058634},exit_key:{id:"exit_key",name:"大门钥匙",shortDesc:"解开 1F 主大门锁芯",color:15124590}},Un=.06,Pc=.14,Jp=.16,Ua=.02,ka=.98;function gr(s,t,e,n,i,o=Ht.maxStepUp){const a=t+o;let r=-1/0;for(let c=0;c<n.length;c++){const l=n[c];s>=l.minX-Un&&s<=l.maxX+Un&&e>=l.minZ-Un&&e<=l.maxZ+Un&&l.y<=a&&l.y>r&&(r=l.y)}for(let c=0;c<i.length;c++){const l=i[c];if(s>=l.minX-Un&&s<=l.maxX+Un&&e>=l.minZ-Un&&e<=l.maxZ+Un){const h=l.axis==="x"?s:e,u=l.endCoord-l.startCoord,d=Math.abs(u)>1e-6?gt((h-l.startCoord)/u,0,1):0,p=l.startY+d*(l.endY-l.startY);p<=a&&p>r&&(r=p)}}return r===-1/0?0:r}function _r(s,t,e,n,i=4){let o=s.x;const a=s.y;let r=s.z;const c=a+Pc,l=a+e,h=t*t,u=t+Jp,d=bs.minX+u,p=bs.maxX-u,_=bs.minZ+u,g=bs.maxZ-u,m=Math.max(1,i);for(let f=0;f<m;f++){for(let M=0;M<n.length;M++){const x=n[M];if(!x.enabled||x.maxY<=c||x.minY>=l)continue;const v=gt(o,x.minX,x.maxX),T=gt(r,x.minZ,x.maxZ),A=o-v,E=r-T,C=A*A+E*E;if(!(C>=h))if(C>1e-12){const w=Math.sqrt(C),y=t-w;o+=A/w*y,r+=E/w*y}else{const w=o-x.minX,y=x.maxX-o,P=r-x.minZ,N=x.maxZ-r;w<=y&&w<=P&&w<=N?o=x.minX-t:y<=P&&y<=N?o=x.maxX+t:P<=N?r=x.minZ-t:r=x.maxZ+t}}o=gt(o,d,p),r=gt(r,_,g)}return{x:o,y:a,z:r}}function tm(s,t,e,n){const i=s.y+Pc,o=s.y+e,a=Math.max(.02,t-.02),r=a*a;for(let c=0;c<n.length;c++){const l=n[c];if(!l.enabled||l.maxY<=i||l.minY>=o)continue;const h=gt(s.x,l.minX,l.maxX),u=gt(s.z,l.minZ,l.maxZ),d=s.x-h,p=s.z-u;if(d*d+p*p<r)return!1}return!0}function To(s,t,e){const n=t.x-s.x,i=t.y-s.y,o=t.z-s.z;if(n*n+i*i+o*o<1e-10)return!0;for(let a=0;a<e.length;a++){const r=e[a];if(!r.enabled||!r.blocksVision)continue;let c=Ua,l=ka;if(Math.abs(n)<1e-9){if(s.x<r.minX||s.x>r.maxX)continue}else{const h=1/n;let u=(r.minX-s.x)*h,d=(r.maxX-s.x)*h;if(u>d){const p=u;u=d,d=p}if(u>c&&(c=u),d<l&&(l=d),c>l)continue}if(Math.abs(i)<1e-9){if(s.y<r.minY||s.y>r.maxY)continue}else{const h=1/i;let u=(r.minY-s.y)*h,d=(r.maxY-s.y)*h;if(u>d){const p=u;u=d,d=p}if(u>c&&(c=u),d<l&&(l=d),c>l)continue}if(Math.abs(o)<1e-9){if(s.z<r.minZ||s.z>r.maxZ)continue}else{const h=1/o;let u=(r.minZ-s.z)*h,d=(r.maxZ-s.z)*h;if(u>d){const p=u;u=d,d=p}if(u>c&&(c=u),d<l&&(l=d),c>l)continue}if(l>Ua&&c<ka)return!1}return!0}function em(s,t,e){if(!t)return null;for(let n=0;n<e.length;n++){const i=e[n];if(i.type!=="under_furniture"||!i.zone||Math.abs(s.y-i.anchorPos.y)>=1.2)continue;const{minX:o,maxX:a,minZ:r,maxZ:c}=i.zone;if(s.x>=o&&s.x<=a&&s.z>=r&&s.z<=c)return i}return null}const Eo=70,Ts=.0022,Oa=1.3,nm=2.85,im=1.95,ln=Math.PI*.46,Es=.62,As=.35,sm=.45,om=1.55,rm=1.85,am=.05;class cm{camera;flashlight;nearFillLight;scene;domElement;callbacks;position={...Ht.spawnPosition};yaw=Ht.spawnYaw;pitch=Ht.spawnPitch;floor=1;velY=0;grounded=!0;currentEyeHeight=Ht.standEyeHeight;stepSmoothOffset=0;stamina=Ht.maxStamina;staminaExhausted=!1;crouchToggled=!1;isCrouching=!1;isSprinting=!1;isMoving=!1;flashlightOn=!0;sensitivity;isActive=!1;pointerLocked=!1;virtualMoveX=0;virtualMoveY=0;virtualSprint=!1;mouseDragLooking=!1;lastDragX=0;lastDragY=0;wardrobeSpot=null;wardrobeCenterYaw=0;wardrobeEyePos=null;wardrobeBlend=1;wardrobeStartCamPos=new U;underFurnitureSpot=null;bobPhase=0;bobOffsetY=0;bobOffsetX=0;stepDistAccum=0;deathCameraActive=!1;deathTargetPos=null;deathElapsed=0;cameraTrauma=0;keysDown=new Set;flashlightDir=new U(0,0,1);tempForward=new U;tempRight=new U;tempUp=new U;tempCamPos=new U;tempTargetPos=new U;handleKeyDown;handleKeyUp;handleMouseDown;handleMouseUp;handleMouseMove;handlePointerLockChange;handleWindowBlur;constructor(t){this.scene=t.scene,this.domElement=t.domElement,this.callbacks=t.callbacks??{},this.sensitivity=gt(t.sensitivity??1,.2,3);const e=typeof window<"u"&&window.innerHeight>0?window.innerWidth/window.innerHeight:16/9;this.camera=t.camera??new Fe(Eo,e,.08,65),this.camera.rotation.order="YXZ",this.flashlight=new oh(16774628,54,34,Math.PI/3.7,.65,1.15),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.bias=-5e-4,this.flashlight.shadow.camera.near=.25,this.flashlight.shadow.camera.far=34,this.scene.add(this.flashlight),this.scene.add(this.flashlight.target),this.nearFillLight=new qi(14864564,6.5,12.5,1.35),this.nearFillLight.castShadow=!1,this.scene.add(this.nearFillLight),this.handleKeyDown=n=>{this.isActive&&(n.code==="ArrowUp"||n.code==="ArrowDown"||n.code==="ArrowLeft"||n.code==="ArrowRight"||n.code==="Space")&&n.preventDefault(),this.keysDown.add(n.code),!(!this.isActive||this.deathCameraActive||n.repeat)&&(n.code==="KeyC"?this.toggleCrouch():n.code==="KeyF"&&this.toggleFlashlight())},this.handleKeyUp=n=>{this.keysDown.delete(n.code)},this.handleMouseDown=n=>{!this.isActive||this.deathCameraActive||this.pointerLocked||n.button===0&&(this.mouseDragLooking=!0,this.lastDragX=n.clientX,this.lastDragY=n.clientY)},this.handleMouseUp=n=>{n.button===0&&(this.mouseDragLooking=!1)},this.handleMouseMove=n=>{if(!this.isActive||this.deathCameraActive)return;if(typeof document<"u"&&document.pointerLockElement===this.domElement){this.mouseDragLooking=!1;const h=gt(n.movementX,-120,120),u=gt(n.movementY,-120,120);this.applyLookDelta(-h*Ts*this.sensitivity,-u*Ts*this.sensitivity);return}if(!this.mouseDragLooking)return;if(n.isTrusted&&(n.buttons&1)===0){this.mouseDragLooking=!1;return}const o=n.clientX-this.lastDragX,a=n.clientY-this.lastDragY;this.lastDragX=n.clientX,this.lastDragY=n.clientY;const r=o!==0||a!==0,c=gt(r?o:n.movementX,-120,120),l=gt(r?a:n.movementY,-120,120);this.applyLookDelta(-c*Ts*Oa*this.sensitivity,-l*Ts*Oa*this.sensitivity)},this.handlePointerLockChange=()=>{const n=document.pointerLockElement===this.domElement;this.mouseDragLooking=!1,n!==this.pointerLocked&&(this.pointerLocked=n,n||this.keysDown.clear(),this.callbacks.onPointerLockChange?.(n))},this.handleWindowBlur=()=>{this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1},typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.addEventListener=="function"&&this.domElement.addEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("pointerlockchange",this.handlePointerLockChange)),this.reset()}reset(){this.position={...Ht.spawnPosition},this.yaw=Ht.spawnYaw,this.pitch=Ht.spawnPitch,this.floor=Mn(this.position.y),this.velY=0,this.grounded=!0,this.currentEyeHeight=Ht.standEyeHeight,this.stepSmoothOffset=0,this.stamina=Ht.maxStamina,this.staminaExhausted=!1,this.crouchToggled=!1,this.isCrouching=!1,this.isSprinting=!1,this.isMoving=!1,this.flashlightOn=!0,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.underFurnitureSpot=null,this.bobPhase=0,this.bobOffsetY=0,this.bobOffsetX=0,this.stepDistAccum=0,this.deathCameraActive=!1,this.deathTargetPos=null,this.deathElapsed=0,this.cameraTrauma=0,this.keysDown.clear(),this.camera.fov=Eo,this.camera.rotation.z=0,this.camera.updateProjectionMatrix(),this.syncCameraAndLights(0,!0)}update(t,e,n){const i=gt(t,0,am);if(n||(this.isActive&&(this.keysDown.clear(),this.isMoving=!1,this.isSprinting=!1),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1),this.isActive=n,this.deathCameraActive){this.updateDeathCamera(i);return}if(!n){this.syncCameraAndLights(i,!1);return}const o=(this.keysDown.has("ArrowLeft")?1:0)-(this.keysDown.has("ArrowRight")?1:0),a=(this.keysDown.has("ArrowUp")?1:0)-(this.keysDown.has("ArrowDown")?1:0);if(o!==0||a!==0){const q=gt(this.sensitivity,.5,2);this.applyLookDelta(o*nm*q*i,a*im*q*i)}if(this.wardrobeSpot){this.isMoving=!1,this.isSprinting=!1,this.regenerateStamina(i),this.wardrobeBlend=Math.min(1,this.wardrobeBlend+i*6.5),this.bobOffsetX=dt(this.bobOffsetX,0,1-Math.exp(-12*i)),this.bobOffsetY=dt(this.bobOffsetY,0,1-Math.exp(-12*i)),this.syncCameraAndLights(i,!1);return}const r=this.keysDown.has("ControlLeft")||this.keysDown.has("ControlRight");this.crouchToggled||r?this.isCrouching=!0:this.isCrouching&&tm(this.position,Ht.radius,Ht.standHeight,e.colliders)&&(this.isCrouching=!1);const l=(this.keysDown.has("KeyW")?1:0)-(this.keysDown.has("KeyS")?1:0),h=(this.keysDown.has("KeyD")?1:0)-(this.keysDown.has("KeyA")?1:0);let u=l+this.virtualMoveY,d=h+this.virtualMoveX,p=Math.hypot(u,d);p>1&&(u/=p,d/=p,p=1);const _=p>.01,g=this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||this.virtualSprint,m=_&&g&&!this.isCrouching&&!this.staminaExhausted&&this.stamina>0;this.isSprinting=m,this.isSprinting?(this.stamina=Math.max(0,this.stamina-Ht.staminaDrainPerSec*i),this.stamina<=0&&(this.staminaExhausted=!0,this.isSprinting=!1)):this.regenerateStamina(i);const f=this.isCrouching?Ht.crouchSpeed:this.isSprinting?Ht.sprintSpeed:Ht.walkSpeed,M=this.isCrouching?Ht.crouchHeight:Ht.standHeight;let x=0,v=0;if(_){const q=-Math.sin(this.yaw),V=-Math.cos(this.yaw),nt=Math.cos(this.yaw),ot=-Math.sin(this.yaw);x=(q*u+nt*d)*f*i,v=(V*u+ot*d)*f*i}const T=this.position.x,A=this.position.y,E=this.position.z,C=Math.hypot(x,v),w=Ht.radius*.45,y=Math.max(1,Math.ceil(C/w)),P=i/y,N=x/y,k=v/y;for(let q=0;q<y;q++){const V={x:this.position.x+N,y:this.position.y,z:this.position.z+k};let nt=_r(V,Ht.radius,M,e.colliders);const ot=gr(nt.x,this.position.y,nt.z,e.floorSlabs,e.slopes,Ht.maxStepUp);let z=this.position.y;if(ot>=z)z=ot,this.velY=0,this.grounded=!0;else{const J=z-ot;this.grounded&&J<=sm?(z=ot,this.velY=0):(this.velY-=Ht.gravity*P,z+=this.velY*P,z<=ot?(z=ot,this.velY=0,this.grounded=!0):this.grounded=!1)}z<0&&(z=0,this.velY=0,this.grounded=!0),Math.abs(z-nt.y)>.04&&(nt=_r({x:nt.x,y:z,z:nt.z},Ht.radius,M,e.colliders)),this.position.x=nt.x,this.position.y=z,this.position.z=nt.z}const H=this.position.y-A;H>.08&&H<=Ht.maxStepUp&&(this.stepSmoothOffset=gt(this.stepSmoothOffset-H,-.4,.4)),this.stepSmoothOffset=dt(this.stepSmoothOffset,0,1-Math.exp(-16*i)),this.floor=Mn(this.position.y);const Z=this.isCrouching?Ht.crouchEyeHeight:Ht.standEyeHeight;this.currentEyeHeight=dt(this.currentEyeHeight,Z,1-Math.exp(-14*i));const W=Math.hypot(this.position.x-T,this.position.z-E);if(this.isMoving=_&&W>.002,this.isMoving&&this.grounded){const q=this.isCrouching?5.4:this.isSprinting?12.6:8.2,V=this.isCrouching?.014:this.isSprinting?.062:.036,nt=this.isCrouching?.008:this.isSprinting?.03:.018;if(this.bobPhase+=q*i,this.bobOffsetY=dt(this.bobOffsetY,Math.sin(this.bobPhase)*V,1-Math.exp(-18*i)),this.bobOffsetX=dt(this.bobOffsetX,Math.cos(this.bobPhase*.5)*nt,1-Math.exp(-18*i)),!this.isCrouching){this.stepDistAccum+=W;const ot=this.isSprinting?rm:om;if(this.stepDistAccum>=ot){this.stepDistAccum-=ot,this.callbacks.onFootstep?.(this.isSprinting);const z={type:this.isSprinting?"footstep_sprint":"footstep_walk",position:{...this.position},floor:this.floor,radius:this.isSprinting?Je.sprintStep:Je.walkStep,timestamp:typeof performance<"u"?performance.now()/1e3:Date.now()/1e3};this.callbacks.onEmitSound?.(z)}}}else this.bobOffsetY=dt(this.bobOffsetY,0,1-Math.exp(-10*i)),this.bobOffsetX=dt(this.bobOffsetX,0,1-Math.exp(-10*i)),_||(this.stepDistAccum=Math.min(this.stepDistAccum,.4));this.underFurnitureSpot=em(this.position,this.isCrouching,e.hideSpots),this.syncCameraAndLights(i,!1)}enterWardrobe(t){this.wardrobeSpot=t,this.underFurnitureSpot=null,this.isCrouching=!1,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.velY=0;const e=(t.floor-1)*mr;t.insidePos.y-e>=.7?(this.position={x:t.insidePos.x,y:e,z:t.insidePos.z},this.wardrobeEyePos={...t.insidePos}):(this.position={...t.insidePos},this.wardrobeEyePos={x:t.insidePos.x,y:t.insidePos.y+1.52,z:t.insidePos.z}),this.floor=t.floor,this.wardrobeCenterYaw=Ve(t.lookYaw),this.yaw=this.wardrobeCenterYaw,this.pitch=0,this.wardrobeStartCamPos.copy(this.camera.position),this.wardrobeBlend=0,this.syncCameraAndLights(0,!0)}exitWardrobe(){if(!this.wardrobeSpot)return;const t=this.wardrobeSpot;this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.position={...t.exitPos},this.floor=Mn(this.position.y),this.velY=0,this.grounded=!0,this.currentEyeHeight=Ht.standEyeHeight,this.syncCameraAndLights(0,!0)}forcePullOutOfHide(t){this.wardrobeSpot?(this.position={...this.wardrobeSpot.exitPos},this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1):this.underFurnitureSpot&&(this.position={...this.underFurnitureSpot.exitPos},this.underFurnitureSpot=null),this.isCrouching=!1,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.velY=0,this.grounded=!0,this.currentEyeHeight=Ht.standEyeHeight,this.floor=Mn(this.position.y),this.aimCameraAt(t),this.startDeathCamera(t)}startDeathCamera(t){this.deathCameraActive=!0,this.deathTargetPos={...t},this.deathElapsed=0,this.cameraTrauma=1,this.isMoving=!1,this.isSprinting=!1,this.keysDown.clear(),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.flashlightOn=!0,this.aimCameraAt(t),this.syncCameraAndLights(0,!0)}updateDeathTarget(t){this.deathTargetPos={...t}}toggleFlashlight(){this.setFlashlight(!this.flashlightOn)}setFlashlight(t){this.flashlightOn!==t&&(this.flashlightOn=t,this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.updateNearFillPosition(),this.updateFlashlightIntensity(1),this.callbacks.onFlashlightToggle?.(this.flashlightOn))}setVirtualMove(t,e){const n=Number.isFinite(t)?gt(t,-1,1):0,i=Number.isFinite(e)?gt(e,-1,1):0,o=Math.hypot(n,i);o>1?(this.virtualMoveX=n/o,this.virtualMoveY=i/o):(this.virtualMoveX=n,this.virtualMoveY=i)}setVirtualSprint(t){this.virtualSprint=!!t}toggleCrouch(){this.deathCameraActive||this.wardrobeSpot||(this.crouchToggled=!this.crouchToggled)}applyLookDelta(t,e){if(!(!this.isActive||this.deathCameraActive)&&!(!Number.isFinite(t)||!Number.isFinite(e)))if(this.wardrobeSpot){const n=gt(Ve(this.yaw+t-this.wardrobeCenterYaw),-Es,Es);this.yaw=Ve(this.wardrobeCenterYaw+n),this.pitch=gt(this.pitch+e,-As,As)}else this.yaw=Ve(this.yaw+t),this.pitch=gt(this.pitch+e,-ln,ln)}setSensitivity(t){this.sensitivity=gt(t,.2,3)}getSensitivity(){return this.sensitivity}setYawPitch(t,e){if(this.wardrobeSpot){const n=gt(Ve(t-this.wardrobeCenterYaw),-Es,Es);this.yaw=Ve(this.wardrobeCenterYaw+n),this.pitch=gt(e,-As,As)}else this.yaw=Ve(t),this.pitch=gt(e,-ln,ln);this.syncCameraAndLights(0,!0)}setPositionForTest(t){this.wardrobeSpot=null,this.wardrobeEyePos=null,this.underFurnitureSpot=null,this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.velY=0,this.grounded=!0,this.floor=Mn(this.position.y),this.bobOffsetX=0,this.bobOffsetY=0,this.stepSmoothOffset=0,this.syncCameraAndLights(0,!0)}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}requestPointerLock(){if(typeof this.domElement.requestPointerLock=="function")try{const t=this.domElement.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){typeof document<"u"&&document.pointerLockElement===this.domElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.pointerLocked}getSnapshot(){const t=this.computeEyePosition(),e=this.wardrobeSpot?this.wardrobeSpot.id:this.underFurnitureSpot?this.underFurnitureSpot.id:null,n=this.wardrobeSpot?"wardrobe":this.underFurnitureSpot?"under_furniture":null;return{position:{...this.position},eyePosition:t,yaw:this.yaw,pitch:this.pitch,floor:this.floor,isCrouching:this.isCrouching,isSprinting:this.isSprinting,isMoving:this.isMoving,flashlightOn:this.flashlightOn,stamina:this.stamina,maxStamina:Ht.maxStamina,hidingSpotId:e,hidingType:n}}dispose(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.removeEventListener=="function"&&this.domElement.removeEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("pointerlockchange",this.handlePointerLockChange)),this.scene.remove(this.flashlight),this.scene.remove(this.flashlight.target),this.scene.remove(this.nearFillLight),this.flashlight.dispose(),this.nearFillLight.dispose(),this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1}regenerateStamina(t){this.stamina<Ht.maxStamina&&(this.stamina=Math.min(Ht.maxStamina,this.stamina+Ht.staminaRegenPerSec*t)),this.staminaExhausted&&this.stamina>=Ht.staminaResumeThreshold&&(this.staminaExhausted=!1)}computeEyePosition(){return this.wardrobeSpot&&this.wardrobeEyePos?{...this.wardrobeEyePos}:{x:this.position.x,y:this.position.y+this.currentEyeHeight+this.stepSmoothOffset,z:this.position.z}}aimCameraAt(t){const e=this.computeEyePosition(),n=t.x-e.x,i=t.y-e.y,o=t.z-e.z,a=Math.hypot(n,o);this.yaw=Math.atan2(-n,-o),this.pitch=gt(Math.atan2(i,Math.max(a,.001)),-ln,ln)}updateDeathCamera(t){if(this.deathElapsed+=t,this.cameraTrauma=Math.max(.25,this.cameraTrauma-t*.65),this.deathTargetPos){const h=this.computeEyePosition(),u=this.deathTargetPos.x-h.x,d=this.deathTargetPos.y-h.y,p=this.deathTargetPos.z-h.z,_=Math.hypot(u,p),g=Math.atan2(-u,-p),m=gt(Math.atan2(d,Math.max(_,.001)),-ln,ln),f=1-Math.exp(-20*t);this.yaw=Ve(this.yaw+Ve(g-this.yaw)*f),this.pitch=dt(this.pitch,m,f)}const e=this.deathElapsed,n=this.cameraTrauma*this.cameraTrauma,i=(Math.sin(e*63)*.045+Math.cos(e*41)*.025)*n,o=(Math.cos(e*57)*.04+Math.sin(e*37)*.02)*n,a=Math.sin(e*49)*.16*n,r=dt(Eo,56,gt(e/.35,0,1));Math.abs(this.camera.fov-r)>.05&&(this.camera.fov=r,this.camera.updateProjectionMatrix());const c=this.computeEyePosition();this.camera.position.set(c.x+Math.sin(e*71)*.04*n,c.y+Math.cos(e*67)*.04*n,c.z+Math.sin(e*53)*.04*n),this.camera.rotation.set(gt(this.pitch+o,-ln,ln),this.yaw+i,a,"YXZ");const l=.78+.28*Math.sin(e*85);this.syncFlashlightTransform(t,!0,l)}syncCameraAndLights(t,e){const n=this.computeEyePosition();if(this.wardrobeSpot&&this.wardrobeEyePos&&this.wardrobeBlend<1){const i=1-Math.pow(1-this.wardrobeBlend,3);this.tempCamPos.set(dt(this.wardrobeStartCamPos.x,n.x,i),dt(this.wardrobeStartCamPos.y,n.y,i),dt(this.wardrobeStartCamPos.z,n.z,i)),this.camera.position.copy(this.tempCamPos)}else{const i=Math.cos(this.yaw),o=-Math.sin(this.yaw);this.camera.position.set(n.x+i*this.bobOffsetX,n.y+this.bobOffsetY,n.z+o*this.bobOffsetX)}this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.syncFlashlightTransform(t,e,1)}syncFlashlightTransform(t,e,n){if(this.camera.updateMatrixWorld(),this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.tempRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this.tempUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),e||t<=0)this.flashlightDir.copy(this.tempForward);else{const i=1-Math.exp(-16*t);this.flashlightDir.lerp(this.tempForward,i).normalize()}this.flashlight.position.copy(this.camera.position).addScaledVector(this.tempRight,.1).addScaledVector(this.tempUp,-.1).addScaledVector(this.tempForward,.03),this.tempTargetPos.copy(this.flashlight.position).addScaledVector(this.flashlightDir,8),this.flashlight.target.position.copy(this.tempTargetPos),this.flashlight.target.updateMatrixWorld(),this.updateNearFillPosition(),this.updateFlashlightIntensity(n)}updateNearFillPosition(){this.flashlightOn?this.nearFillLight.position.copy(this.camera.position).addScaledVector(this.tempForward,.45):this.nearFillLight.position.copy(this.camera.position)}updateFlashlightIntensity(t){this.flashlightOn?(this.flashlight.visible=!0,this.flashlight.intensity=42*t,this.nearFillLight.color.setHex(14864564),this.nearFillLight.intensity=5.2*t,this.nearFillLight.distance=12.5,this.nearFillLight.decay=1.35):(this.flashlight.visible=!1,this.flashlight.intensity=0,this.nearFillLight.color.setHex(6585512),this.nearFillLight.intensity=2.6,this.nearFillLight.distance=9.5,this.nearFillLight.decay=1.45)}}const lm=1.8,hm=1.4;function Ao(s,t){const e=s.x-t.x,n=(s.y-t.y)*hm,i=s.z-t.z;return Math.hypot(e,n,i)}function Wi(s,t,e=!0){if(t.length===0)throw new Error("findNearestWaypoint: waypoints array must not be empty");let n=null,i=1/0,o=t[0],a=1/0;for(let r=0;r<t.length;r++){const c=t[r],l=Pe(s,c);l<a&&(a=l,o=c),e&&Math.abs(c.y-s.y)<lm&&l<i&&(i=l,n=c)}return e&&n!==null?n:o}function Rs(s,t,e){const n=new Map;for(let u=0;u<e.length;u++)n.set(e[u].id,e[u]);const i=n.get(s),o=n.get(t);if(!i||!o)return[];if(s===t)return[i];const a=new Set([s]),r=new Set,c=new Map,l=new Map([[s,0]]),h=new Map([[s,Ao(i,o)]]);for(;a.size>0;){let u=null,d=1/0;for(const g of a){const m=h.get(g)??1/0;m<d&&(d=m,u=g)}if(u===null)break;if(u===t){const g=[];let m=u;for(;m!==void 0;){const f=n.get(m);if(!f)break;g.push(f),m=c.get(m)}return g.reverse(),g}a.delete(u),r.add(u);const p=n.get(u);if(!p)continue;const _=l.get(u)??1/0;for(let g=0;g<p.neighbors.length;g++){const m=p.neighbors[g];if(r.has(m))continue;const f=n.get(m);if(!f)continue;const M=_+Ao(p,f),x=l.get(m)??1/0;M<x&&(c.set(m,u),l.set(m,M),h.set(m,M+Ao(f,o)),a.add(m))}}return[]}function Na(s){if(s.length<2)return 0;let t=0;for(let e=1;e<s.length;e++)t+=Pe(s[e-1],s[e]);return t}const um=18,dm=4,fm=.38,pm=.35,mm=3.2,gm=.85,_m=.05;function xm(){const s=[],t=[],e=ut=>(s.push(ut),ut),n=ut=>(t.push(ut),ut),i=n(new Dt({color:2763826,emissive:724242,emissiveIntensity:.55,roughness:.86,metalness:.08,side:tn})),o=n(new Dt({color:1842466,roughness:.94,metalness:.03,side:tn})),a=n(new Dt({color:3417116,roughness:.82,metalness:.12})),r=n(new Dt({color:11248536,emissive:1446929,emissiveIntensity:.35,roughness:.8,metalness:.02})),c=n(new Dt({color:591624,roughness:.98})),l=n(new Dt({color:16726820,emissive:16721428,emissiveIntensity:2.6,roughness:.2,metalness:.08})),h=n(new Dt({color:5125154,roughness:.88,metalness:.05})),u=n(new Dt({color:10134702,emissive:1580064,emissiveIntensity:.35,roughness:.32,metalness:.78})),d=n(new Dt({color:9835540,emissive:3540486,emissiveIntensity:.75,roughness:.28,metalness:.24})),p=(ut,Ot,Nt,se=0,L=0,lt=0,X=!0)=>{const K=new it(Ot,Nt);return K.position.set(se,L,lt),K.castShadow=X,K.receiveShadow=!0,ut.add(K),K},_=new Ct;_.name="stalker_root";const g=e(new jt(.088,.072,.46,8)),m=e(new jt(.068,.056,.44,8)),f=e(new Lt(.13,.11,.27)),M=ut=>{const Ot=new Ct;return Ot.position.set(ut,.94,0),p(Ot,g,o,0,-.22,0),p(Ot,m,o,0,-.65,-.01),p(Ot,f,a,0,-.885,.05),_.add(Ot),Ot},x=M(.155),v=M(-.155),T=new Ct;T.position.set(0,.94,0),_.add(T);const A=e(new jt(.24,.18,.72,10));p(T,A,o,0,.36,0);const E=e(new Lt(.68,.22,.32)),C=p(T,E,i,0,.66,.03);C.rotation.x=.16;const w=e(new Ue(.24,10,8));p(T,w,i,0,.7,-.07).scale.set(1.25,.72,.95);const P=e(new jt(.24,.42,.36,10,1,!0));p(T,P,i,0,.56,0);const N=e(new jt(.19,.16,.18,10,1,!0,Math.PI*.25,Math.PI*1.5)),k=p(T,N,i,0,.78,-.01);k.rotation.y=Math.PI*.5;const H=e(new jt(.205,.205,.075,10));p(T,H,a,0,.07,0);const Z=e(new Lt(.08,.065,.04));p(T,Z,u,0,.07,.2);const W=new Ct;W.position.set(0,.06,-.17),T.add(W);const q=e(new Lt(.46,.74,.035));p(W,q,i,0,-.37,-.02);const V=e(new Lt(.11,.18,.025));p(W,V,o,-.16,-.78,-.02),p(W,V,i,.01,-.82,-.02),p(W,V,o,.17,-.76,-.02);const nt=e(new Lt(.035,.72,.36)),ot=new Ct;ot.position.set(.22,.06,.02),T.add(ot);const z=p(ot,nt,i,.02,-.36,0);z.rotation.z=.08;const J=new Ct;J.position.set(-.22,.06,.02),T.add(J);const rt=p(J,nt,i,-.02,-.36,0);rt.rotation.z=-.08;const Y=e(new Lt(.17,.54,.04));p(T,Y,i,.12,.34,.18),p(T,Y,i,-.12,.34,.18);const tt=new Ct;tt.position.set(0,.7,.05),T.add(tt);const _t=e(new jt(.062,.075,.15,8));p(tt,_t,r,0,.06,-.01);const at=e(new Ue(.14,12,10));p(tt,at,r,0,.29,.01).scale.set(.84,1.38,.94);const It=e(new Lt(.145,.14,.15)),Gt=p(tt,It,r,0,.15,.03);Gt.rotation.x=.08;const ae=e(new Ue(.142,10,8));p(tt,ae,o,0,.35,-.03).scale.set(.88,1.12,.96);const le=e(new Ue(.032,8,8));p(tt,le,c,.046,.24,.118,!1).scale.set(1.05,.78,.5),p(tt,le,c,-.046,.24,.118,!1).scale.set(1.05,.78,.5);const Wt=e(new Ue(.015,8,8));p(tt,Wt,l,.046,.24,.132,!1),p(tt,Wt,l,-.046,.24,.132,!1);const Xt=e(new Lt(.075,.024,.03));p(tt,Xt,c,0,.135,.105,!1);const bt=e(new jt(.068,.056,.42,8)),ie=e(new jt(.054,.042,.4,8)),wt=e(new Lt(.072,.11,.055)),R=new Ct;R.position.set(.35,.65,.02),T.add(R),p(R,bt,i,0,-.2,0);const S=new Ct;S.position.set(0,-.4,0),R.add(S),p(S,ie,i,0,-.19,0),p(S,wt,r,0,-.41,.01);const O=new Ct;O.position.set(-.35,.65,.02),T.add(O),p(O,bt,i,0,-.2,0);const j=new Ct;j.position.set(0,-.4,0),O.add(j),p(j,ie,i,0,-.19,0),p(j,wt,r,0,-.41,.02);const Q=new Ct;Q.name="stalker_cleaver",Q.position.set(0,-.42,.04),j.add(Q);const $=e(new jt(.02,.024,.78,8)),St=p(Q,$,h,0,0,.24);St.rotation.x=Math.PI*.5;const ht=e(new jt(.026,.026,.18,8)),xt=p(Q,ht,a,0,0,.02);xt.rotation.x=Math.PI*.5;const Yt=e(new Lt(.024,.23,.36));p(Q,Yt,u,0,-.075,.5);const st=e(new Lt(.036,.042,.38));p(Q,st,o,0,.035,.5);const vt=e(new Lt(.016,.045,.37));p(Q,vt,d,0,-.195,.5);const Et=e(new Lt(.018,.22,.038));p(Q,Et,d,0,-.085,.685);const Pt=e(new Lt(.028,.09,.18));return p(Q,Pt,d,0,-.13,.56,!1),{root:_,rig:{pelvisPivot:T,headPivot:tt,leftLegPivot:x,rightLegPivot:v,leftArmPivot:R,leftForearmPivot:S,rightArmPivot:O,rightForearmPivot:j,coatBackPivot:W,coatLeftPivot:ot,coatRightPivot:J,eyeMaterial:l,geometries:s,materials:t}}}class vm{mesh;rig;callbacks;position={x:0,y:4,z:0};yaw=0;floor=2;state="patrol";path=[];pathIndex=0;distanceToPlayer=20;hasDirectLOS=!1;witnessedHideSpotId=null;lastPlayerHidingSpotId=null;hadDirectSightRecentlyTimer=0;lastKnownPlayerPos=null;investigateTargetPos=null;investigatePriorityRadius=0;investigateTimestamp=-1/0;investigatePauseTimer=0;investigateArrived=!1;searchTimer=0;patrolIdleTimer=0;repathCooldown=0;attackTimer=0;attackKillFired=!1;stridePhase=0;lastStepHalfCycle=0;animTime=0;twitchSeed=0;stuckCheckTimer=0;lastStuckPos={x:0,y:4,z:0};lastWorld=null;lastElapsedSec=0;hasUpdated=!1;rng=Math.random;constructor(t){this.callbacks=t??{};const e=xm();this.mesh=e.root,this.rig=e.rig}reset(t,e=Math.random){this.lastWorld=t,this.rng=e,this.state="patrol",this.path=[],this.pathIndex=0,this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=null,this.hadDirectSightRecentlyTimer=0,this.lastKnownPlayerPos=null,this.investigateTargetPos=null,this.investigatePriorityRadius=0,this.investigateTimestamp=-1/0,this.investigatePauseTimer=0,this.investigateArrived=!1,this.searchTimer=0,this.patrolIdleTimer=0,this.repathCooldown=0,this.attackTimer=0,this.attackKillFired=!1,this.stridePhase=0,this.lastStepHalfCycle=0,this.animTime=0,this.twitchSeed=0,this.stuckCheckTimer=0,this.lastElapsedSec=0,this.hasUpdated=!1;const n=this.pickSpawnWaypoint(t,e);if(n){const i=t.floorSlabs.length>0||t.slopes.length>0?gr(n.x,n.y,n.z,t.floorSlabs,t.slopes,.85):n.y;this.position={x:n.x,y:i,z:n.z}}else this.position={x:0,y:mr,z:-6};this.floor=Mn(this.position.y),this.yaw=0,this.lastStuckPos={...this.position},this.distanceToPlayer=Pe(this.position,Ht.spawnPosition),this.assignNextPatrolPath(t),this.syncMeshAndAnimate(0,0)}onSoundEvent(t){if(this.state==="attacking"||this.hasUpdated&&this.lastElapsedSec<ce.spawnProtectionSec||this.state==="chase"&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)||cn(this.position,t.position)+Math.abs(this.floor-t.floor)*dm>t.radius)return;const n=t.timestamp;if(!(this.state==="investigate"&&t.radius<this.investigatePriorityRadius&&n-this.investigateTimestamp<1.5)){if(this.investigateTargetPos={...t.position},this.investigatePriorityRadius=t.radius,this.investigateTimestamp=n,this.investigatePauseTimer=0,this.investigateArrived=!1,this.state==="chase"){this.lastKnownPlayerPos={...t.position},this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position);return}this.state="investigate",this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position)}}update(t,e,n,i){const o=gt(t,0,_m);if(this.lastWorld=e,this.lastElapsedSec=i,this.hasUpdated=!0,this.animTime+=o,this.floor=Mn(this.position.y),this.distanceToPlayer=Pe(this.position,n.position),this.tryOpenNearbyDoors(e,n),this.state==="attacking"){this.facePosition(n.position,o,16),this.attackTimer+=o,this.attackTimer>=ce.attackWindupSec&&!this.attackKillFired&&(this.attackKillFired=!0,this.callbacks.onPlayerKilled?.()),this.syncMeshAndAnimate(o,0);return}if(i<ce.spawnProtectionSec){this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=n.hidingSpotId,this.hadDirectSightRecentlyTimer=0;const r=this.updatePatrol(o,e);this.syncMeshAndAnimate(o,r);return}if(this.updatePerception(o,e,n),this.tryStartLethalAttack(e,n)){this.syncMeshAndAnimate(o,0);return}let a=0;switch(this.state){case"chase":a=this.updateChase(o,e,n);break;case"investigate":a=this.updateInvestigate(o,e);break;case"search":a=this.updateSearch(o,e);break;case"patrol":default:a=this.updatePatrol(o,e);break}this.distanceToPlayer=Pe(this.position,n.position),this.tryStartLethalAttack(e,n),this.syncMeshAndAnimate(o,a)}getFaceWorldPosition(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw);return{x:this.position.x+t*.14,y:this.position.y+ce.eyeHeight,z:this.position.z+e*.14}}getSnapshot(){const t=this.pathIndex<this.path.length?this.path.slice(this.pathIndex):[];let e=Na(t);return t.length>0&&(e+=Pe(this.position,t[0])),{position:{...this.position},yaw:this.yaw,floor:this.floor,state:this.state,distanceToPlayer:this.distanceToPlayer,hasLineOfSight:this.hasDirectLOS,pathLength:e,witnessedHideSpotId:this.witnessedHideSpotId}}setPositionForTest(t,e){this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.floor=Mn(this.position.y),e!==void 0&&(this.yaw=Ve(e)),this.lastStuckPos={...this.position},this.syncMeshAndAnimate(0,0)}dispose(){for(let t=0;t<this.rig.geometries.length;t++)this.rig.geometries[t].dispose();for(let t=0;t<this.rig.materials.length;t++)this.rig.materials[t].dispose()}pickSpawnWaypoint(t,e){if(t.waypoints.length===0)return null;const n=Wi(Ht.spawnPosition,t.waypoints,!0),i=t.waypoints.filter(u=>u.stalkerSpawnCandidate&&(u.floor===2||u.floor===3)),o=t.waypoints.filter(u=>u.floor===2||u.floor===3),a=i.length>0?i:o.length>0?o:t.waypoints,r=15,c=[];let l=a[0],h=-1;for(let u=0;u<a.length;u++){const d=a[u],p=Pe(Ht.spawnPosition,d),_=Rs(n.id,d.id,t.waypoints),g=_.length>0?Na(_):p;_.length>0&&g>=um&&p>=r&&c.push(d);const m=p+g*.5;m>h&&(h=m,l=d)}if(c.length>0){const u=Math.min(c.length-1,Math.floor(e()*c.length));return c[u]}return l}updatePerception(t,e,n){const i=n.hidingSpotId!==null&&n.hidingSpotId!==this.lastPlayerHidingSpotId;if(n.hidingSpotId===null){this.witnessedHideSpotId=null;const o=this.canSeePoint(e,n.position,n.eyePosition,n.flashlightOn);this.hasDirectLOS=o,o?(this.hadDirectSightRecentlyTimer=gm,this.lastKnownPlayerPos={...n.position},this.enterChase(e,n.position)):this.hadDirectSightRecentlyTimer=Math.max(0,this.hadDirectSightRecentlyTimer-t)}else{if(i){const o=e.hideSpots.find(r=>r.id===n.hidingSpotId),a=o!==void 0&&this.canSeePoint(e,o.exitPos,{x:o.exitPos.x,y:o.exitPos.y+1.15,z:o.exitPos.z},n.flashlightOn);if(this.hadDirectSightRecentlyTimer>0||a){this.witnessedHideSpotId=n.hidingSpotId;const r=o?o.exitPos:n.position;this.lastKnownPlayerPos={...r},this.enterChase(e,r)}else this.witnessedHideSpotId=null}if(this.witnessedHideSpotId===n.hidingSpotId){this.hasDirectLOS=!0;const o=e.hideSpots.find(a=>a.id===this.witnessedHideSpotId);o&&(this.lastKnownPlayerPos={...o.exitPos})}else this.hasDirectLOS=!1,this.hadDirectSightRecentlyTimer=0}this.lastPlayerHidingSpotId=n.hidingSpotId}canSeePoint(t,e,n,i){const o=this.getEyePosition(),a=ce.visionRange+(i?ce.visionRangeFlashlightBonus:0);if(Pe(o,n)>a||Math.abs(this.position.y-e.y)>2.8)return!1;const c=e.x-this.position.x,l=e.z-this.position.z,h=Math.hypot(c,l);if(h>1.35){const u=Math.sin(this.yaw),d=Math.cos(this.yaw),p=(u*c+d*l)/h,_=Math.cos(ce.visionFovDeg*.5*Math.PI/180);if(p<_)return!1}return To(o,n,t.colliders)}enterChase(t,e){const n=this.state==="chase";this.state="chase",this.patrolIdleTimer=0,this.investigatePauseTimer=0,n||(this.repathCooldown=0,this.computePathToPosition(t,e),this.callbacks.onPlayerSpotted?.())}tryStartLethalAttack(t,e){if(this.state==="attacking")return!0;if(e.hidingSpotId!==null&&this.witnessedHideSpotId===e.hidingSpotId){const n=t.hideSpots.find(c=>c.id===this.witnessedHideSpotId),i=n?n.exitPos:e.position,o=cn(this.position,i),a=Math.abs(this.position.y-i.y),r=n?cn(this.position,n.anchorPos):o;if(Math.min(o,r)<=ce.attackRange&&a<1.3){this.facePosition(i,1,100);const c=this.getFaceWorldPosition();return n&&this.callbacks.onPullPlayerFromHide?.(n,c),this.beginAttack(c),!0}return!1}if(e.hidingSpotId===null){const n=cn(this.position,e.position),i=Math.abs(this.position.y-e.position.y);if(n<=ce.attackRange&&i<1.3&&(this.hasDirectLOS||To(this.getEyePosition(),e.eyePosition,t.colliders)))return this.facePosition(e.position,1,100),this.beginAttack(this.getFaceWorldPosition()),!0}return!1}beginAttack(t){this.state="attacking",this.attackTimer=0,this.attackKillFired=!1,this.path=[],this.pathIndex=0,this.callbacks.onAttackStart?.(t)}updatePatrol(t,e){return this.patrolIdleTimer>0?(this.patrolIdleTimer-=t,0):this.pathIndex>=this.path.length?(this.patrolIdleTimer=.6+this.rng()*.7,this.assignNextPatrolPath(e),0):this.followPath(t,e,ce.patrolSpeed)}updateInvestigate(t,e){if(!this.investigateTargetPos)return this.state="patrol",this.assignNextPatrolPath(e),0;const n=cn(this.position,this.investigateTargetPos),i=Math.abs(this.position.y-this.investigateTargetPos.y)<1.5;return!this.investigateArrived&&(this.pathIndex>=this.path.length||i&&n<1)&&(this.investigateArrived=!0,this.investigatePauseTimer=ce.investigatePauseSec,this.path=[],this.pathIndex=0),this.investigateArrived?(this.investigatePauseTimer-=t,this.yaw=Ve(this.yaw+Math.sin(this.animTime*2.1)*.85*t),this.investigatePauseTimer<=0&&this.enterSearch(e,this.investigateTargetPos),0):this.followPath(t,e,ce.investigateSpeed)}updateChase(t,e,n){let i=null;if(this.witnessedHideSpotId!==null){const c=e.hideSpots.find(l=>l.id===this.witnessedHideSpotId);i=c?c.exitPos:this.lastKnownPlayerPos}else this.hasDirectLOS&&n.hidingSpotId===null?(i=n.position,this.lastKnownPlayerPos={...n.position}):i=this.lastKnownPlayerPos;if(!i)return this.enterSearch(e,this.position),0;const o=Math.abs(this.position.y-i.y)<.9,a=cn(this.position,i);if(o&&(a<mm||this.pathIndex>=this.path.length)&&(this.hasDirectLOS||this.witnessedHideSpotId!==null||To(this.getEyePosition(),{x:i.x,y:i.y+1.1,z:i.z},e.colliders))){const c=this.moveTowardPoint(i,ce.chaseSpeed,t,e,ce.radius);return!this.hasDirectLOS&&this.witnessedHideSpotId===null&&cn(this.position,i)<.85&&this.enterSearch(e,i),c}return this.repathCooldown-=t,this.repathCooldown<=0&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)&&(this.repathCooldown=pm,this.computePathToPosition(e,i)),this.pathIndex>=this.path.length?this.hasDirectLOS||this.witnessedHideSpotId!==null?(this.computePathToPosition(e,i),this.moveTowardPoint(i,ce.chaseSpeed,t,e,ce.radius)):(this.enterSearch(e,i),0):this.followPath(t,e,ce.chaseSpeed)}enterSearch(t,e){this.state="search",this.searchTimer=ce.searchDurationSec,this.investigateTargetPos=null,this.assignLocalSearchPath(t,e)}updateSearch(t,e){return this.searchTimer-=t,this.searchTimer<=0?(this.state="patrol",this.lastKnownPlayerPos=null,this.assignNextPatrolPath(e),0):(this.pathIndex>=this.path.length&&this.assignLocalSearchPath(e,this.lastKnownPlayerPos??this.position),this.followPath(t,e,ce.searchSpeed))}followPath(t,e,n){if(this.pathIndex>=this.path.length)return 0;let i=this.path[this.pathIndex];for(;this.pathIndex<this.path.length&&cn(this.position,i)<fm&&Math.abs(this.position.y-i.y)<1.35;)this.pathIndex++,this.pathIndex<this.path.length&&(i=this.path[this.pathIndex]);if(this.pathIndex>=this.path.length)return 0;const o=this.moveTowardPoint(i,n,t,e,.32);if(this.stuckCheckTimer+=t,this.stuckCheckTimer>=.9){const a=Pe(this.position,this.lastStuckPos);this.lastStuckPos={...this.position},this.stuckCheckTimer=0,a<.1&&(this.pathIndex+1<this.path.length?this.pathIndex++:this.assignNextPatrolPath(e))}return o}moveTowardPoint(t,e,n,i,o){const a=t.x-this.position.x,r=t.z-this.position.z,c=Math.hypot(a,r);if(c<1e-4)return 0;this.facePosition(t,n,10);const l=Math.min(c,e*n),h=this.position.x+a/c*l,u=this.position.z+r/c*l,d=i.colliders.length>0?_r({x:h,y:this.position.y,z:u},o,ce.height,i.colliders,3):{x:h,y:this.position.y,z:u};let p=this.position.y;if(i.floorSlabs.length>0||i.slopes.length>0)p=gr(d.x,this.position.y,d.z,i.floorSlabs,i.slopes,.85);else if(c>1e-4){const g=gt(l/c,0,1);p=dt(this.position.y,t.y,g)}const _=Math.hypot(d.x-this.position.x,d.z-this.position.z);return this.position.x=d.x,this.position.y=Math.max(0,p),this.position.z=d.z,this.floor=Mn(this.position.y),n>0?_/n:0}facePosition(t,e,n){const i=t.x-this.position.x,o=t.z-this.position.z;if(i*i+o*o<1e-6)return;const a=Math.atan2(i,o),r=Ve(a-this.yaw),c=e>=1?1:1-Math.exp(-n*e);this.yaw=Ve(this.yaw+r*c)}tryOpenNearbyDoors(t,e){const n={x:this.position.x,y:this.position.y+ce.height*.5,z:this.position.z};for(let i=0;i<t.doors.length;i++){const o=t.doors[i];if(o.isOpen)continue;const a=(o.floor-1)*mr;if(Math.abs(this.position.y-a)>1.8)continue;const r=Pe(this.position,o.centerPos),c=Pe(n,o.centerPos);if(Math.min(r,c)<ce.doorOpenDistance){t.setDoorOpen(o.id,!0);const l=Pe(o.centerPos,e.position);this.callbacks.onDoorOpened?.(o,l)}}}computePathToPosition(t,e){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const n=Wi(this.position,t.waypoints,!0),i=Wi(e,t.waypoints,!0),o=Rs(n.id,i.id,t.waypoints);this.path=o,this.pathIndex=0,this.path.length>=2&&cn(this.position,this.path[0])<.85&&(this.pathIndex=1)}assignNextPatrolPath(t){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const e=Wi(this.position,t.waypoints,!0),n=t.waypoints.filter(o=>o.id!==e.id&&Pe(this.position,o)>=7.5),i=n.length>0?n:t.waypoints;for(let o=0;o<6;o++){const a=i[Math.min(i.length-1,Math.floor(this.rng()*i.length))],r=Rs(e.id,a.id,t.waypoints);if(r.length>=2){this.path=r,this.pathIndex=1;return}}this.path=[e],this.pathIndex=0}assignLocalSearchPath(t,e){if(t.waypoints.length===0)return;const n=Wi(this.position,t.waypoints,!0),i=t.waypoints.filter(c=>c.id!==n.id&&Math.abs(c.y-e.y)<1.8&&cn(c,e)<=8.5),o=i.length>0?i:t.waypoints,a=o[Math.min(o.length-1,Math.floor(this.rng()*o.length))],r=Rs(n.id,a.id,t.waypoints);this.path=r,this.pathIndex=r.length>=2?1:0}getEyePosition(){return{x:this.position.x,y:this.position.y+ce.eyeHeight,z:this.position.z}}syncMeshAndAnimate(t,e){this.mesh.position.set(this.position.x,this.position.y,this.position.z),this.mesh.rotation.set(0,this.yaw,0);const{rig:n}=this;if(this.state==="attacking"){const _=gt(this.attackTimer/ce.attackWindupSec,0,1);if(n.eyeMaterial.emissiveIntensity=3.8,n.leftLegPivot.rotation.x=-.22,n.rightLegPivot.rotation.x=.28,_<.52){const g=_/.52,m=1-Math.pow(1-g,2);n.pelvisPivot.position.y=.94+m*.05,n.pelvisPivot.rotation.x=dt(.18,-.2,m),n.pelvisPivot.rotation.y=dt(0,-.24,m),n.rightArmPivot.rotation.x=dt(-.9,-2.78,m),n.rightArmPivot.rotation.z=dt(0,-.22,m),n.rightForearmPivot.rotation.x=dt(-.45,-.28,m),n.leftArmPivot.rotation.x=dt(-.4,-1.15,m),n.leftForearmPivot.rotation.x=-.5,n.headPivot.rotation.set(-.18*m,.14*m,.22*m)}else{const g=(_-.52)/.48,m=g*g*(3-2*g);n.pelvisPivot.position.y=.99-m*.1,n.pelvisPivot.rotation.x=dt(-.2,.36,m),n.pelvisPivot.rotation.y=dt(-.24,.3,m),n.rightArmPivot.rotation.x=dt(-2.78,-.2,m),n.rightArmPivot.rotation.z=dt(-.22,.14,m),n.rightForearmPivot.rotation.x=dt(-.28,-.65,m),n.leftArmPivot.rotation.x=dt(-1.15,-.4,m),n.leftForearmPivot.rotation.x=-.6,n.headPivot.rotation.set(.16*m,-.1*m,-.26*m)}return}const i=e>.15;if(i){const _=2.4+e*1.45;this.stridePhase+=_*t;const g=Math.floor(this.stridePhase/Math.PI);g>this.lastStepHalfCycle&&(this.lastStepHalfCycle=g,this.callbacks.onFootstep?.({...this.position},this.floor))}const o=gt(e/ce.chaseSpeed,0,1),a=i?.26+o*.34:0,r=Math.sin(this.stridePhase),c=i?Math.abs(Math.sin(this.stridePhase))*.045:0,l=t>0?1-Math.exp(-12*t):1;n.leftLegPivot.rotation.x=dt(n.leftLegPivot.rotation.x,r*a,l),n.rightLegPivot.rotation.x=dt(n.rightLegPivot.rotation.x,-r*a,l),n.coatBackPivot.rotation.x=dt(n.coatBackPivot.rotation.x,-.06-o*.22-Math.abs(r)*.08,l),n.coatLeftPivot.rotation.z=dt(n.coatLeftPivot.rotation.z,.06+r*.07*o,l),n.coatRightPivot.rotation.z=dt(n.coatRightPivot.rotation.z,-.06-r*.07*o,l);const h=this.state==="chase"?.28:this.state==="investigate"?.2:.14;n.pelvisPivot.position.y=dt(n.pelvisPivot.position.y,.94+c,l),n.pelvisPivot.rotation.x=dt(n.pelvisPivot.rotation.x,h,l),n.pelvisPivot.rotation.y=dt(n.pelvisPivot.rotation.y,i?r*.08:0,l),n.pelvisPivot.rotation.z=dt(n.pelvisPivot.rotation.z,i?Math.cos(this.stridePhase)*.035:0,l);const u=this.state==="chase"?-.65-r*.42:-.1-r*a*.7;n.leftArmPivot.rotation.x=dt(n.leftArmPivot.rotation.x,u,l),n.leftForearmPivot.rotation.x=dt(n.leftForearmPivot.rotation.x,this.state==="chase"?-.65:-.25,l);const d=this.state==="chase"?-1.12+r*.2:this.state==="investigate"?-.58+r*.12:this.state==="search"?-.45+Math.sin(this.animTime*2.4)*.1:-.28+r*a*.45;n.rightArmPivot.rotation.x=dt(n.rightArmPivot.rotation.x,d,l),n.rightArmPivot.rotation.z=dt(n.rightArmPivot.rotation.z,0,l),n.rightForearmPivot.rotation.x=dt(n.rightForearmPivot.rotation.x,this.state==="chase"?-.45:-.35,l);const p=this.state==="chase"?3.3:this.state==="investigate"||this.state==="search"?2.9:2.6;if(n.eyeMaterial.emissiveIntensity=dt(n.eyeMaterial.emissiveIntensity,p,l),this.state==="search"){this.twitchSeed+=t;const _=Math.sin(this.twitchSeed*19)*Math.sin(this.twitchSeed*7.3),g=_>.65?(_-.65)*1.35:0,m=Math.sin(this.animTime*2.6)*.48+Math.sin(this.animTime*13.7)*.14,f=Math.cos(this.animTime*3.1)*.18+(Math.sin(this.animTime*23)>0?g:-g),M=Math.sin(this.animTime*4.2)*.1;n.headPivot.rotation.set(M,m,f)}else this.state==="chase"?(n.headPivot.rotation.x=dt(n.headPivot.rotation.x,-.14,l),n.headPivot.rotation.y=dt(n.headPivot.rotation.y,0,l),n.headPivot.rotation.z=dt(n.headPivot.rotation.z,Math.sin(this.animTime*9.5)*.08,l)):(n.headPivot.rotation.x=dt(n.headPivot.rotation.x,-.05,l),n.headPivot.rotation.y=dt(n.headPivot.rotation.y,Math.sin(this.animTime*1.4)*.18,l),n.headPivot.rotation.z=dt(n.headPivot.rotation.z,Math.sin(this.animTime*.9)*.06,l))}}const ym=new Ut(16773572),Mm=.05,Sm=.45;function za(s){const t=[],e=new Set;return s.traverse(n=>{if(!(n instanceof it))return;n.castShadow=!0,n.receiveShadow=!0;const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)o instanceof Dt&&!e.has(o)&&(e.add(o),t.push({material:o,baseColor:o.emissive.clone(),baseIntensity:o.emissiveIntensity}))}),t}function wm(s){const t=new Set,e=new Set;s.traverse(n=>{if(!(n instanceof it))return;n.geometry&&t.add(n.geometry);const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)e.add(o)});for(const n of t)n.dispose();for(const n of e)n.dispose()}function bm(){const s=new Ct;s.name="item_mesh_fuse";const t=new Ct;t.position.y=.044,t.rotation.y=.25,s.add(t);const e=new Dt({color:16773332,emissive:6045204,emissiveIntensity:.38,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),n=new it(new jt(.034,.034,.135,14),e);n.rotation.z=Math.PI/2,t.add(n);const i=new Dt({color:16758840,emissive:16749602,emissiveIntensity:.95,roughness:.25,metalness:.2}),o=new it(new jt(.01,.01,.13,10),i);o.rotation.z=Math.PI/2,t.add(o);const a=new Fi(.018,.0038,6,12);for(const h of[-.032,0,.032]){const u=new it(a,i);u.position.x=h,u.rotation.y=Math.PI/2,t.add(u)}const r=new Dt({color:fn.fuse.color,emissive:5913358,emissiveIntensity:.38,metalness:.86,roughness:.24}),c=new jt(.041,.041,.046,14),l=new Lt(.024,.016,.034);for(const h of[-1,1]){const u=new it(c,r);u.rotation.z=Math.PI/2,u.position.x=h*.088,t.add(u);const d=new it(l,r);d.position.x=h*.12,t.add(d)}return s}function Tm(){const s=new Ct;s.name="item_mesh_bolt_cutters";const t=new Ct;t.position.y=.024,t.rotation.y=.3,s.add(t);const e=new Dt({color:fn.bolt_cutters.color,emissive:6034446,emissiveIntensity:.38,roughness:.62,metalness:.1}),n=new Dt({color:2105894,emissive:1843238,emissiveIntensity:.38,roughness:.78,metalness:.08}),i=new Dt({color:4542301,emissive:2503232,emissiveIntensity:.38,metalness:.84,roughness:.32}),o=new Dt({color:13358561,emissive:3885144,emissiveIntensity:.38,metalness:.9,roughness:.2}),a=new jt(.01,.01,.13,8),r=new jt(.016,.018,.24,10),c=new jt(.02,.019,.024,10);for(const p of[-1,1]){const _=new Ct;_.position.set(.03,0,p*.022),_.rotation.y=p*.17,t.add(_);const g=new it(a,i);g.rotation.z=Math.PI/2,g.position.x=-.065,_.add(g);const m=new it(r,e);m.rotation.z=Math.PI/2,m.position.x=-.21,_.add(m);const f=new it(c,n);f.rotation.z=Math.PI/2,f.position.x=-.335,_.add(f)}const l=new it(new Lt(.082,.024,.062),i);l.position.x=.055,t.add(l);const h=new jt(.008,.008,.032,6);for(const[p,_]of[[.032,-.018],[.032,.018],[.082,0]]){const g=new it(h,o);g.position.set(p,0,_),t.add(g)}const u=new Lt(.115,.02,.03),d=new Lt(.068,.012,.01);for(const p of[-1,1]){const _=new Ct;_.position.set(.088,0,p*.022),_.rotation.y=-p*.24,t.add(_);const g=new it(u,i);g.position.x=.048,_.add(g);const m=new it(d,o);m.position.set(.072,0,-p*.012),_.add(m)}return s}function Em(){const s=new Ct;s.name="item_mesh_crowbar";const t=new Ct;t.position.y=.02,t.rotation.y=-.2,s.add(t);const e=new Dt({color:fn.crowbar.color,emissive:2505038,emissiveIntensity:.38,metalness:.8,roughness:.34}),n=new Dt({color:10137796,emissive:3426912,emissiveIntensity:.38,metalness:.88,roughness:.24}),i=new Dt({color:10040362,emissive:4986384,emissiveIntensity:.38,metalness:.35,roughness:.55}),o=new it(new jt(.014,.014,.36,6),e);o.rotation.z=Math.PI/2,o.position.x=-.02,t.add(o);const a=new it(new jt(.0155,.0155,.055,6),i);a.rotation.z=Math.PI/2,a.position.x=-.04,t.add(a);const r=new it(new Lt(.078,.009,.03),n);r.position.set(-.23,.004,0),r.rotation.z=-.16,t.add(r);const c=new it(new jt(.0135,.014,.068,6),e);c.position.set(.18,0,.02),c.rotation.z=Math.PI/2,c.rotation.y=-.58,t.add(c);const l=new it(new jt(.013,.0135,.064,6),e);l.position.set(.205,0,.068),l.rotation.z=Math.PI/2,l.rotation.y=-1.32,t.add(l);const h=new it(new Lt(.036,.011,.042),n);h.position.set(.19,0,.105),h.rotation.y=.25,t.add(h);const u=new Lt(.042,.008,.012);for(const d of[-1,1]){const p=new it(u,n);p.position.set(.158,0,.114+d*.013),p.rotation.y=.25+d*.12,t.add(p)}return s}function Am(){const s=new Ct;s.name="item_mesh_exit_key";const t=new Ct;t.position.y=.016,t.rotation.y=.35,s.add(t);const e=new Dt({color:fn.exit_key.color,emissive:8150038,emissiveIntensity:.42,metalness:.88,roughness:.22}),n=new Dt({color:16178829,emissive:9596445,emissiveIntensity:.46,metalness:.92,roughness:.18}),i=new it(new Fi(.044,.009,8,20),e);i.rotation.x=Math.PI/2,i.position.x=-.088,t.add(i);const o=new it(new Lt(.072,.009,.011),n);o.position.x=-.088,t.add(o);const a=new it(new Lt(.011,.009,.072),n);a.position.x=-.088,t.add(a);const r=new it(new Ue(.013,10,8),n);r.position.x=-.088,t.add(r);const c=new it(new jt(.009,.008,.165,10),e);c.rotation.z=Math.PI/2,c.position.x=.036,t.add(c);const l=new Fi(.013,.004,6,12);for(const u of[-.035,.008]){const d=new it(l,n);d.rotation.y=Math.PI/2,d.position.x=u,t.add(d)}const h=[[.072,.022,.013],[.092,.034,.012],[.11,.028,.014]];for(const[u,d,p]of h){const _=new it(new Lt(p,.01,d),n);_.position.set(u,0,d*.5+.004),t.add(_)}return s}function Ba(s){switch(s){case"fuse":return bm();case"bolt_cutters":return Tm();case"crowbar":return Em();case"exit_key":return Am()}}class Rm{parentScene;itemsGroup;slots=[null,null,null];selectedIndex=0;trackedItems=[];highlightedUid=null;elapsed=0;constructor(t){this.parentScene=t,this.itemsGroup=new Ct,this.itemsGroup.name="world_items_group",this.parentScene.add(this.itemsGroup)}spawnItems(t){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,t.forEach((e,n)=>{const i=`item_${e.itemId}_${e.spotId}`,o=Ba(e.itemId);o.position.set(e.position.x,e.position.y,e.position.z),o.userData.itemUid=i,o.userData.itemId=e.itemId,o.userData.isWorldItemMesh=!0,o.visible=!e.hiddenInCrate&&e.drawerId===void 0;const a=za(o);this.itemsGroup.add(o);const r={uid:i,itemId:e.itemId,position:{x:e.position.x,y:e.position.y,z:e.position.z},floor:e.floor,mesh:o,pickedUp:!1,hiddenInCrate:e.hiddenInCrate};e.drawerId!==void 0&&(r.drawerId=e.drawerId),this.trackedItems.push({instance:r,pulsePhase:n*1.45,emissiveTracks:a})})}clearInventory(){this.slots[0]=null,this.slots[1]=null,this.slots[2]=null,this.selectedIndex=0}selectSlot(t){(t===0||t===1||t===2)&&(this.selectedIndex=t)}cycleSlot(t){if(!Number.isFinite(t)||t===0)return;const e=Math.abs(t)<=2?Math.trunc(t):Math.sign(t);if(e===0)return;const n=((this.selectedIndex+e)%3+3)%3;this.selectedIndex=n}hasEmptySlot(){return this.slots[0]===null||this.slots[1]===null||this.slots[2]===null}hasItem(t){return this.slots[0]===t||this.slots[1]===t||this.slots[2]===t}getSelectedItem(){return this.slots[this.selectedIndex]}isItemPickable(t,e){if(t.pickedUp||t.hiddenInCrate)return!1;if(t.drawerId!==void 0){if(!e)return!1;const n=e.find(i=>i.id===t.drawerId);if(!n||n.openProgress<=Sm)return!1}return!0}pickupItem(t){const e=this.trackedItems.find(o=>o.instance.uid===t);if(!e)return{ok:!1,reason:"找不到该物品"};const{instance:n}=e;if(n.pickedUp||n.hiddenInCrate)return{ok:!1,reason:"该物品当前无法拾取"};let i=-1;if(this.slots[this.selectedIndex]===null)i=this.selectedIndex;else for(let o=0;o<3;o+=1)if(this.slots[o]===null){i=o;break}return i===-1?{ok:!1,reason:"背包已满（按 G 丢弃当前物品）"}:(this.slots[i]=n.itemId,n.pickedUp=!0,n.drawerId=void 0,n.hiddenInCrate=!1,n.mesh.visible=!1,this.highlightedUid===n.uid&&(this.highlightedUid=null),{ok:!0,itemId:n.itemId})}consumeItem(t){if(this.slots[this.selectedIndex]===t)return this.slots[this.selectedIndex]=null,!0;for(let e=0;e<3;e+=1)if(this.slots[e]===t)return this.slots[e]=null,!0;return!1}consumeSelectedItem(t){return this.consumeItem(t)}dropSelectedItem(t,e){const n=this.slots[this.selectedIndex];if(n===null)return null;this.slots[this.selectedIndex]=null;let i=this.trackedItems.find(a=>a.instance.itemId===n&&a.instance.pickedUp);if(!i){const a=`item_${n}_dropped_${Date.now()}`,r=Ba(n);r.userData.itemUid=a,r.userData.itemId=n,r.userData.isWorldItemMesh=!0;const c=za(r);this.itemsGroup.add(r),i={instance:{uid:a,itemId:n,position:{x:t.x,y:t.y,z:t.z},floor:e,mesh:r,pickedUp:!0,hiddenInCrate:!1},pulsePhase:0,emissiveTracks:c},this.trackedItems.push(i)}const{instance:o}=i;return o.pickedUp=!1,o.drawerId=void 0,o.hiddenInCrate=!1,o.floor=e,o.position={x:t.x,y:t.y,z:t.z},o.mesh.position.set(t.x,t.y,t.z),o.mesh.visible=!0,o}syncDrawerItems(t){if(t.length===0)return;const e=new Map;for(const n of t)e.set(n.id,n);for(const{instance:n}of this.trackedItems){if(n.pickedUp||n.drawerId===void 0)continue;const i=e.get(n.drawerId);if(!i)continue;const o=gt(i.openProgress,0,1),a=dt(i.itemAnchorClosed.x,i.itemAnchorOpen.x,o),r=dt(i.itemAnchorClosed.y,i.itemAnchorOpen.y,o),c=dt(i.itemAnchorClosed.z,i.itemAnchorOpen.z,o);n.position.x=a,n.position.y=r,n.position.z=c,n.mesh.position.set(a,r,c),n.mesh.visible=!n.hiddenInCrate&&o>Mm}}revealCrateItems(){for(const{instance:t}of this.trackedItems)t.hiddenInCrate&&(t.hiddenInCrate=!1,t.pickedUp||(t.mesh.visible=!0))}setHighlightedItem(t){this.highlightedUid=t}update(t,e){e!==void 0&&(this.highlightedUid=e),this.elapsed+=Math.max(0,t);for(const n of this.trackedItems){const{instance:i,emissiveTracks:o,pulsePhase:a}=n;if(i.pickedUp||!i.mesh.visible)continue;const r=this.highlightedUid===i.uid,c=.5+.5*Math.sin(this.elapsed*2.6+a),l=.38+.24*c,h=.88+.18*c,u=r?.42+.08*c:.12+.12*c;for(const d of o)d.material.emissive.copy(d.baseColor).lerp(ym,u),r?d.material.emissiveIntensity=Math.max(d.baseIntensity+.38,h):d.material.emissiveIntensity=d.baseIntensity>.62?d.baseIntensity+.18*c:Math.max(d.baseIntensity,l)}}getWorldItems(){return this.trackedItems.map(t=>t.instance)}getItemByUid(t){const e=this.trackedItems.find(n=>n.instance.uid===t);return e?e.instance:null}getSnapshot(){return{slots:[this.slots[0],this.slots[1],this.slots[2]],selectedIndex:this.selectedIndex,selectedItem:this.slots[this.selectedIndex]}}dispose(){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,this.parentScene.remove(this.itemsGroup)}clearWorldItems(){for(const t of this.trackedItems)this.itemsGroup.remove(t.instance.mesh),wm(t.instance.mesh);this.trackedItems=[]}}const un=["crowbar","fuse","bolt_cutters","exit_key"],Pr={crowbar:{expectedFloor:1,requiresCrateOpen:!1,description:"crowbar must spawn on floor 1 outside any sealed crate"},fuse:{expectedFloor:2,requiresCrateOpen:!1,description:"fuse must spawn on floor 2 outside any sealed crate"},bolt_cutters:{expectedFloor:3,requiresCrateOpen:!1,description:"bolt_cutters must spawn on floor 3 outside any sealed crate"},exit_key:{expectedFloor:2,requiresCrateOpen:!0,description:"exit_key must spawn in the floor 2 sealed crate (requiresCrateOpen === true)"}};function Pm(s,t){const e=Pr[t],n=!!s.requiresCrateOpen;return s.allowedItems.includes(t)&&s.floor===e.expectedFloor&&n===e.requiresCrateOpen}function Cm(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Ro(s,t){const e=[],n=[],i=new Map;for(const m of t)i.has(m.id)?e.push(`Duplicate ItemSpawnSpot id detected: "${m.id}".`):i.set(m.id,m);const o=new Map;for(const m of un)o.set(m,0);const a=new Map;for(const m of s){if(!un.includes(m.itemId)){e.push(`Unknown itemId "${String(m.itemId)}" in placements.`);continue}o.set(m.itemId,(o.get(m.itemId)??0)+1);const f=a.get(m.spotId);f!==void 0?e.push(`Spot "${m.spotId}" is shared by "${f}" and "${m.itemId}".`):a.set(m.spotId,m.itemId);const M=i.get(m.spotId);if(!M){e.push(`Placement for "${m.itemId}" references unknown spotId "${m.spotId}".`);continue}M.allowedItems.includes(m.itemId)||e.push(`Spot "${M.id}" does not allow item "${m.itemId}" (allowed: [${M.allowedItems.join(", ")}]).`),m.floor!==M.floor&&e.push(`Placement for "${m.itemId}" has floor ${m.floor}, expected spot "${M.id}" floor ${M.floor}.`);const x=!!M.requiresCrateOpen;m.hiddenInCrate!==x&&e.push(`Placement for "${m.itemId}" has hiddenInCrate=${String(m.hiddenInCrate)}, expected ${String(x)} for spot "${M.id}".`);const v=Pr[m.itemId];m.floor!==v.expectedFloor&&e.push(`Anti-deadlock violation for "${m.itemId}": placed on floor ${m.floor}; ${v.description}.`),(x!==v.requiresCrateOpen||m.hiddenInCrate!==v.requiresCrateOpen)&&e.push(`Anti-deadlock violation for "${m.itemId}": crate gating mismatch at spot "${M.id}"; ${v.description}.`)}for(const m of un){const f=o.get(m)??0;f===0?e.push(`Missing required item "${m}" in placements.`):f>1&&e.push(`Required item "${m}" appears ${f} times (expected exactly 1).`)}const r=new Set,c=new Set;let l=!1,h=!1;const u={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};let d=!1;const p=32;let _=0,g=!0;for(;g&&_<p;){g=!1,_+=1;for(const m of s){if(c.has(m.spotId))continue;const f=i.get(m.spotId);(m.hiddenInCrate||f?.requiresCrateOpen)&&!l||(c.add(m.spotId),r.add(m.itemId),n.push(`collect:${m.itemId}@${m.spotId}`),g=!0)}!l&&r.has("crowbar")&&(l=!0,n.push("open_crate:crowbar"),g=!0),!h&&r.has("fuse")&&(h=!0,n.push("install_fuse:fuse"),g=!0),h&&!u.shutterOpen&&(u.shutterOpen=!0,n.push("unlock_shutter:breaker_switch"),g=!0),!u.chainCut&&r.has("bolt_cutters")&&(u.chainCut=!0,n.push("unlock_chain:bolt_cutters"),g=!0),!u.mainUnlocked&&r.has("exit_key")&&(u.mainUnlocked=!0,n.push("unlock_main:exit_key"),g=!0),!d&&u.shutterOpen&&u.chainCut&&u.mainUnlocked&&(d=!0,n.push("escape:main_exit"),g=!0)}for(const m of un)r.has(m)||e.push(`Reachability deadlock: required item "${m}" is unreachable from initial state.`);return u.shutterOpen||e.push("Reachability deadlock: exit shutter lock (shutterOpen) cannot be unlocked."),u.chainCut||e.push("Reachability deadlock: exit chain lock (chainCut) cannot be unlocked."),u.mainUnlocked||e.push("Reachability deadlock: exit main lock (mainUnlocked) cannot be unlocked."),{valid:e.length===0,errors:e,unlockOrder:n}}function Va(s,t){const e=t(),n=Number.isFinite(e)?Math.min(Math.max(e,0),.999999999999):0;return Math.floor(n*s)}function Im(s,t=Math.random){if(s.length<un.length)throw new Error(`Cannot generate valid item placements: expected at least ${un.length} spawn spots, received ${s.length}.`);const e=new Map;for(const c of un){const l=s.filter(h=>Pm(h,c));if(l.length===0)throw new Error(`No valid spawn spots found for required item "${c}" (${Pr[c].description}).`);e.set(c,l)}const n=(c,l)=>{const h={itemId:c,spotId:l.id,position:{x:l.position.x,y:l.position.y,z:l.position.z},floor:l.floor,hiddenInCrate:!!l.requiresCrateOpen};return l.drawerId!==void 0&&(h.drawerId=l.drawerId),h},i=24;for(let c=0;c<i;c+=1){const l=new Set,h=[];let u=!1;for(const d of un){const p=(e.get(d)??[]).filter(g=>!l.has(g.id));if(p.length===0){u=!0;break}const _=p[Va(p.length,t)];l.add(_.id),h.push(n(d,_))}if(!u&&Ro(h,s).valid)return h}const o=new Set,a=[],r=c=>{if(c>=un.length)return Ro(a,s).valid;const l=un[c],h=e.get(l)??[],u=Va(h.length,t);for(let d=0;d<h.length;d+=1){const p=h[(u+d)%h.length];if(!o.has(p.id)){if(o.add(p.id),a.push(n(l,p)),r(c+1))return!0;a.pop(),o.delete(p.id)}}return!1};if(r(0)){const c=Ro(a,s);if(c.valid)return a;throw new Error(`Failed to validate generated item placements: ${c.errors.join("; ")}`)}throw new Error("Failed to generate valid item placements: no non-overlapping assignment satisfies anti-deadlock invariants.")}const Ga=.86,Ha=new Ut(4865058);function Wa(){return(typeof performance<"u"?performance.now():Date.now())/1e3}function Po(s,t){const e=gt(s.x,t.minX,t.maxX),n=gt(s.y,t.minY,t.maxY),i=gt(s.z,t.minZ,t.maxZ);return Math.hypot(s.x-e,s.y-n,s.z-i)}function Lm(s,t,e=0){return s.x>=t.minX-e&&s.x<=t.maxX+e&&s.y>=t.minY-e&&s.y<=t.maxY+e&&s.z>=t.minZ-e&&s.z<=t.maxZ+e}function Cc(s,t,e){let n=-1/0,i=1/0;const o=[[s.x,t.x,e.minX,e.maxX],[s.y,t.y,e.minY,e.maxY],[s.z,t.z,e.minZ,e.maxZ]];for(const[a,r,c,l]of o){if(Math.abs(r)<1e-8){if(a<c||a>l)return null;continue}let h=(c-a)/r,u=(l-a)/r;if(h>u){const d=h;h=u,u=d}if(n=Math.max(n,h),i=Math.min(i,u),n>i)return null}return{tMin:n,tMax:i}}function Dm(s,t,e,n,i){const o={x:t.x-s.x,y:t.y-s.y,z:t.z-s.z},a=Cc(s,o,e);return a?a.tMax>=n&&a.tMin<=i:!1}function Fm(s,t,e,n){const i={x:(e.minX+e.maxX)*.5,y:(e.minY+e.maxY)*.5,z:(e.minZ+e.maxZ)*.5},o=Cc(s,t,e);if(o&&o.tMax>=0){if(o.tMin>0&&o.tMin<=n)return{hitPoint:{x:s.x+t.x*o.tMin,y:s.y+t.y*o.tMin,z:s.z+t.z*o.tMin},distance:o.tMin,dot:1};if(o.tMin<=0){const x=i.x-s.x,v=i.y-s.y,T=i.z-s.z,A=Math.hypot(x,v,T);if(A>1e-4){const E=(x*t.x+v*t.y+T*t.z)/A;if(E>=Ga&&A<=n)return{hitPoint:i,distance:A,dot:E}}}}const a=i.x-s.x,r=i.y-s.y,c=i.z-s.z,l=gt(a*t.x+r*t.y+c*t.z,0,n),h=s.x+t.x*l,u=s.y+t.y*l,d=s.z+t.z*l,p={x:gt(h,e.minX,e.maxX),y:gt(u,e.minY,e.maxY),z:gt(d,e.minZ,e.maxZ)},_=p.x-s.x,g=p.y-s.y,m=p.z-s.z,f=Math.hypot(_,g,m);if(f>n||f<1e-4)return null;const M=(_*t.x+g*t.y+m*t.z)/f;return M<Ga?null:{hitPoint:p,distance:f,dot:M}}function Um(s){const t=Si[s.floor],n=dt(s.closedYaw,s.openYaw,gt(s.openProgress,0,1))-s.closedYaw,i=s.centerPos.x-s.hingePos.x,o=s.centerPos.z-s.hingePos.z,a=Math.cos(n),r=Math.sin(n),c=i*a+o*r,l=-i*r+o*a,h=s.hingePos.x+c*2,u=s.hingePos.z+l*2,d=.16;return{minX:Math.min(s.hingePos.x,h)-d,maxX:Math.max(s.hingePos.x,h)+d,minY:t+.2,maxY:t+2.15,minZ:Math.min(s.hingePos.z,u)-d,maxZ:Math.max(s.hingePos.z,u)+d}}function km(s,t,e,n,i){const o=Pe(s,t);if(o<=.12)return!1;const a=Math.min(.94,Math.max(.05,(o-.14)/o));for(const r of e)if(!(!r.enabled||!r.blocksVision)){if(n==="door"&&i){if(r.id===i.colliderId||r.doorId===i.id)continue}else if(n==="wardrobe"&&r.tag==="wardrobe"){if(Po(t,r)<=.7)continue}else{if(n==="crate"&&r.tag==="crate")continue;if(n==="exit"&&r.tag==="exit")continue;if(n==="item"){if(r.tag==="crate"||r.tag==="furniture"&&Po(t,r)<=.35)continue}else if(n==="drawer"&&r.tag==="furniture"&&Po(t,r)<=.55)continue}if(Dm(s,t,r,.02,a))return!0}return!1}class Om{locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};fuseInstalled=!1;crateOpened=!1;exitOpened=!1;currentPlacements=[];highlightedObject=null;highlightSwaps=[];getLocks(){return{shutterOpen:this.locks.shutterOpen,chainCut:this.locks.chainCut,mainUnlocked:this.locks.mainUnlocked}}isFuseInstalled(){return this.fuseInstalled}isCrateOpened(){return this.crateOpened}isExitOpened(){return this.exitOpened}getState(){return{locks:this.getLocks(),fuseInstalled:this.fuseInstalled,crateOpened:this.crateOpened,exitOpened:this.exitOpened}}getCurrentPlacements(){return this.currentPlacements.map(t=>({...t,position:{...t.position}}))}findInteractTarget(t,e,n,i){if(t.hidingType==="wardrobe"&&t.hidingSpotId){const g=e.hideSpots.find(m=>m.id===t.hidingSpotId);return this.clearHighlight(n),g?{kind:"wardrobe",id:g.id,label:"[E] 走出衣柜",sublabel:g.name,distance:0,canAct:!0,object3D:g.mesh}:null}const o=Math.hypot(i.x,i.y,i.z);if(o<1e-6)return this.clearHighlight(n),null;const a={x:i.x/o,y:i.y/o,z:i.z/o},r=t.eyePosition,c=Ht.interactDistance,l=[],h=(g,m,f,M,x,v,T,A)=>{const E=Fm(r,a,T,c);if(!E||km(r,E.hitPoint,e.colliders,g,A))return;const C=g==="item"?.14:0,w=x?.015:0,y=E.dot*2-E.distance/c*.25+C+w,P={kind:g,id:m,label:f,distance:E.distance,canAct:x,object3D:v};M!==void 0&&(P.sublabel=M),l.push({target:P,score:y})};for(const g of e.hideSpots){if(g.type!=="wardrobe")continue;const m=Si[g.floor];if(Math.abs(m-t.position.y)>2.2)continue;const f=g.anchorPos;h("wardrobe",g.id,"[E] 躲入衣柜",g.name,!0,g.mesh,{minX:f.x-.55,maxX:f.x+.55,minY:m+.25,maxY:m+2.1,minZ:f.z-.55,maxZ:f.z+.55})}const u=n.hasEmptySlot();for(const g of n.getWorldItems()){if(!n.isItemPickable(g,e.drawers)||Math.abs(g.position.y-r.y)>2.25)continue;const m=fn[g.itemId],f=g.position;h("item",g.uid,`[E] 拾取 ${m.name}`,u?m.shortDesc:"背包已满（按 G 丢弃当前物品）",u,g.mesh,{minX:f.x-.18,maxX:f.x+.18,minY:f.y-.04,maxY:f.y+.24,minZ:f.z-.18,maxZ:f.z+.18})}for(const g of e.drawers){const m=gt(g.openProgress,0,1),f=g.closedPos.x+g.openOffset.x*m,M=g.closedPos.y+g.openOffset.y*m,x=g.closedPos.z+g.openOffset.z*m;Math.abs(M-r.y)>2.15||h("drawer",g.id,g.isOpen?"[E] 关上抽屉":"[E] 拉开抽屉",g.name,!0,g.mesh,{minX:f-.34,maxX:f+.34,minY:M-.2,maxY:M+.22,minZ:x-.34,maxZ:x+.34})}for(const g of e.doors){const m=Si[g.floor];Math.abs(m-t.position.y)>2.2||h("door",g.id,g.isOpen?"[E] 关上房门":"[E] 推开房门",g.name,!0,g.mesh,Um(g),g)}if(!this.crateOpened){const g=Si[2];if(Math.abs(g-t.position.y)<=2.2){const m=e.crateRig.position,f=m.y-g<.25?m.y:g,M=n.hasItem("crowbar");h("crate","sealed_crate_2f",M?"[E] 用撬棍撬开木箱":"[E] 封死的木箱",M?"撬开木箱会发出巨大声响，注意巡逻者":"需要【撬棍】才能撬开（1F 厨房/储藏室）",M,e.crateRig.group,{minX:m.x-.52,maxX:m.x+.52,minY:f+.05,maxY:f+.98,minZ:m.z-.52,maxZ:m.z+.52})}}const d=Si[3];if(Math.abs(d-t.position.y)<=2.2){const g=e.breakerRig.position,m=g.y-d>=.5?g.y:d+1.45,f=n.hasItem("fuse");let M,x,v;!this.fuseInstalled&&f?(M="[E] 安装保险丝",x="装入后拉下配电闸即可升起 1F 防盗铁闸",v=!0):this.fuseInstalled?this.locks.shutterOpen?(M="[已通电] 1F 防盗铁闸已升起",x="配电箱电力已恢复",v=!1):(M="[E] 拉下配电闸（升起 1F 铁闸）",x="通电巨响会惊动整栋老宅的巡逻者！",v=!0):(M="[E] 3F 配电箱（缺保险丝）",x="需要在 2F 寻找【保险丝】",v=!1),h("breaker","breaker_box_3f",M,x,v,e.breakerRig.group,{minX:g.x-.36,maxX:g.x+.36,minY:m-.42,maxY:m+.42,minZ:g.z-.36,maxZ:g.z+.36})}const p=Si[1];if(Math.abs(p-t.position.y)<=2.2&&!this.exitOpened){const g=e.exitRig.position,m=this.buildRemainingLocksSublabel(),f=n.hasItem("bolt_cutters"),M=n.hasItem("exit_key"),x=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked;let v,T,A;!this.locks.chainCut&&f?(v="[E] 用断线钳剪断铁链",T=m,A=!0):!this.locks.mainUnlocked&&M?(v="[E] 用大门钥匙解开主锁",T=m,A=!0):x?(v="[E] 推开大门逃生！",T="三道门锁已全部解除，立刻逃离老宅！",A=!0):(v="[大门已上锁]",T=m,A=!1),h("exit","main_exit_1f",v,T,A,e.exitRig.group,{minX:g.x-.95,maxX:g.x+.95,minY:p+.2,maxY:p+2.4,minZ:g.z-.28,maxZ:g.z+.28})}if(l.length===0)return this.clearHighlight(n),null;l.sort((g,m)=>m.score-g.score);const _=l[0].target;return this.applyTargetHighlight(_,e,n),_}interact(t,e,n,i,o){if(!t)return{handled:!1};const a=(c,l,h,u)=>{const d={type:c,position:{x:l.x,y:l.y,z:l.z},floor:h,radius:u,timestamp:Wa()};return o.emitSound(d),d},r=(c,l)=>{o.onToast?.(c,l)};switch(t.kind){case"wardrobe":{const c=n.hideSpots.find(d=>d.id===t.id&&d.type==="wardrobe");if(!c)return{handled:!1};const l=e.hidingType==="wardrobe";if(o.onToggleWardrobe?.(c)===!1)return{handled:!1};o.audio?.playWardrobeToggle();const u=l?"已走出衣柜":"已躲入衣柜（按 E 走出，切勿发出声响）";return r(u,"info"),{handled:!0,toast:u,tone:"info"}}case"item":{const c=i.getItemByUid(t.id);if(!c||!i.isItemPickable(c,n.drawers))return{handled:!1};const l=i.pickupItem(t.id);if(!l.ok||!l.itemId){const d=l.reason??"背包已满（按 G 丢弃当前物品）";return r(d,"warning"),{handled:!1,toast:d,tone:"warning"}}i.setHighlightedItem(null),o.audio?.playItemPickup();const h=fn[l.itemId],u=`已拾取【${h.name}】— ${h.shortDesc}`;return r(u,"success"),{handled:!0,toast:u,tone:"success"}}case"drawer":{const c=n.drawers.find(d=>d.id===t.id);if(!c)return{handled:!1};const l=n.toggleDrawer(c.id);o.audio?.playDrawerSlide();const h=a("drawer_slide",c.closedPos,c.floor,Je.drawerSlide),u=l?`拉开了${c.name}`:`关上了${c.name}`;return r(u,"info"),{handled:!0,toast:u,tone:"info",soundEvent:h}}case"door":{const c=n.doors.find(d=>d.id===t.id);if(!c)return{handled:!1};const l=!c.isOpen;n.setDoorOpen(c.id,l),o.audio?.playDoorCreak(t.distance);const h=a("door_creak",c.centerPos,c.floor,Je.doorCreak),u=l?`推开了${c.name}`:`关上了${c.name}`;return r(u,"info"),{handled:!0,toast:u,tone:"info",soundEvent:h}}case"crate":{if(this.crateOpened)return{handled:!1};if(!i.hasItem("crowbar")){const h="封死的木箱需要【撬棍】才能撬开（搜寻 1F 厨房/储藏室）";return r(h,"warning"),{handled:!1,toast:h,tone:"warning"}}i.consumeItem("crowbar"),this.crateOpened=!0,n.setCrateOpened(!0),i.revealCrateItems(),this.clearHighlight(i),o.audio?.playPryCrate();const c=a("pry_crate",n.crateRig.position,2,Je.pryCrate),l="撬开了木箱！里面藏着【大门钥匙】！（巨大声响可能引来巡逻者）";return r(l,"success"),{handled:!0,toast:l,tone:"success",soundEvent:c}}case"breaker":{if(!this.fuseInstalled){if(!i.hasItem("fuse")){const u="3F 配电箱缺少【保险丝】，请先在 2F 搜寻";return r(u,"warning"),{handled:!1,toast:u,tone:"warning"}}i.consumeItem("fuse"),this.fuseInstalled=!0,n.setBreakerState(!0,!1),o.audio?.playBreakerSwitch(!1);const l=a("breaker_switch",n.breakerRig.position,3,Je.unlockDoor),h="已装入【保险丝】！再次按 E 拉下配电闸以升起 1F 防盗铁闸";return r(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:l}}if(!this.locks.shutterOpen){this.locks.shutterOpen=!0,n.setBreakerState(!0,!0),n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playBreakerSwitch(!0);const l=a("breaker_switch",n.breakerRig.position,3,Je.breakerSwitch),h="配电闸已合上！1F 防盗铁闸轰鸣升起！（快躲避巡逻者！）";return r(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:l}}const c="配电箱已通电，1F 防盗铁闸已升起";return r(c,"info"),{handled:!1,toast:c,tone:"info"}}case"exit":{if(this.exitOpened)return{handled:!1};if(!this.locks.chainCut&&i.hasItem("bolt_cutters")){i.consumeItem("bolt_cutters"),this.locks.chainCut=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playCutChain();const l=a("cut_chain",n.exitRig.position,1,Je.cutChain),u=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"剪断了铁链挂锁！所有门锁已解除，再次按 E 推开大门逃生！":"用断线钳剪断了铁链挂锁！（金属断裂声响极大！）";return r(u,"success"),{handled:!0,toast:u,tone:"success",soundEvent:l}}if(!this.locks.mainUnlocked&&i.hasItem("exit_key")){i.consumeItem("exit_key"),this.locks.mainUnlocked=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playUnlockDoor();const l=a("unlock_door",n.exitRig.position,1,Je.unlockDoor),u=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"解开了主大门锁芯！所有门锁已解除，再次按 E 推开大门逃生！":"用大门钥匙解开了主大门锁芯！";return r(u,"success"),{handled:!0,toast:u,tone:"success",soundEvent:l}}if(this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked){this.exitOpened=!0,n.setExitLockVisuals(this.getLocks(),!0),this.clearHighlight(i),o.audio?.playDoorCreak(.5),o.audio?.playEscapeChime();const l=a("door_creak",n.exitRig.position,1,Je.doorCreak),h="大门敞开！你成功逃出了空谷凶宅！";return r(h,"success"),o.onEscaped?.(),{handled:!0,toast:h,tone:"success",soundEvent:l,escaped:!0}}const c=`大门仍被锁死 — ${this.buildRemainingLocksSublabel()}`;return r(c,"warning"),{handled:!1,toast:c,tone:"warning"}}}}dropSelectedItem(t,e,n,i,o){if(t.hidingType==="wardrobe"){const u="衣柜内空间狭窄，无法丢弃物品";return o.onToast?.(u,"warning"),{dropped:null,toast:u}}if(n.getSelectedItem()===null)return{dropped:null};const a=this.computeSafeDropPosition(t,e,i),r=n.dropSelectedItem(a,t.floor);if(!r)return{dropped:null};o.audio?.playItemDrop();const c={type:"item_drop",position:{...r.position},floor:r.floor,radius:Je.itemDrop,timestamp:Wa()};o.emitSound(c);const h=`丢弃了【${fn[r.itemId].name}】（坠落声响引来了巡逻者注意！）`;return o.onToast?.(h,"warning"),{dropped:r,toast:h,soundEvent:c}}reset(t,e,n){this.clearHighlight(e),this.locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1},this.fuseInstalled=!1,this.crateOpened=!1,this.exitOpened=!1,t.resetDynamicWorld(),t.setCrateOpened(!1),t.setBreakerState(!1,!1),t.setExitLockVisuals(this.getLocks(),!1);const i=Im(t.itemSpawns,n);return this.currentPlacements=i,e.spawnItems(i),e.syncDrawerItems(t.drawers),i}clearHighlight(t){if(t?.setHighlightedItem(null),this.highlightSwaps.length>0){for(const e of this.highlightSwaps){e.mesh.material=e.originalMaterial;for(const n of e.clonedMaterials)n.dispose()}this.highlightSwaps=[]}this.highlightedObject=null}dispose(t){this.clearHighlight(t)}buildRemainingLocksSublabel(){const t=[];return this.locks.shutterOpen||t.push("防盗铁闸(3F配电箱)"),this.locks.chainCut||t.push("铁链挂锁(断线钳)"),this.locks.mainUnlocked||t.push("主门锁芯(大门钥匙)"),t.length>0?`剩余未解：${t.join(" · ")}`:"三道门锁已全部解除"}computeSafeDropPosition(t,e,n){const i=t.position.y+.02,o=Math.hypot(n.x,n.z),a=o>1e-4?n.x/o:-Math.sin(t.yaw),r=o>1e-4?n.z/o:-Math.cos(t.yaw),c=[.68,.44,.24,0];for(const l of c){const h={x:t.position.x+a*l,y:i,z:t.position.z+r*l},u={x:h.x,y:i+.25,z:h.z};if(!e.colliders.some(p=>p.enabled&&Lm(u,p,.12)))return h}return{x:t.position.x,y:i,z:t.position.z}}applyTargetHighlight(t,e,n){if(t.kind==="item"){this.clearHighlight(),n.setHighlightedItem(t.id);return}if(n.setHighlightedItem(null),this.highlightedObject===t.object3D)return;this.clearHighlight();const i=new Set([e.breakerRig.statusLightMat,e.exitRig.shutterLightMat,e.exitRig.lockLightMat]),o=[];t.object3D.traverse(a=>{if(!(a instanceof it))return;const r=a.material;if(Array.isArray(r)){const c=[],l=[];let h=!1;for(const u of r)if(u instanceof Dt&&!i.has(u)){const d=u.clone();d.emissive.lerp(Ha,.55),d.emissiveIntensity=Math.max(u.emissiveIntensity+.26,.34),c.push(d),l.push(d),h=!0}else c.push(u);h&&(a.material=c,o.push({mesh:a,originalMaterial:r,clonedMaterials:l}))}else if(r instanceof Dt&&!i.has(r)){const c=r.clone();c.emissive.lerp(Ha,.55),c.emissiveIntensity=Math.max(r.emissiveIntensity+.26,.34),a.material=c,o.push({mesh:a,originalMaterial:r,clonedMaterials:[c]})}}),this.highlightedObject=t.object3D,this.highlightSwaps=o}}const Nm={fuse:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <rect x="4" y="11" width="6" height="10" rx="1.5" fill="currentColor" opacity="0.9"/>
    <rect x="22" y="11" width="6" height="10" rx="1.5" fill="currentColor" opacity="0.9"/>
    <rect x="10" y="12.5" width="12" height="7" stroke="currentColor" stroke-width="1.6" fill="currentColor" fill-opacity="0.14"/>
    <path d="M10 16 L13.5 16 L15 13.8 L17 18.2 L18.5 16 L22 16" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,bolt_cutters:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M9 26 L15 14 L12 8 C11 6.5 13.5 5.5 15 7.5 L16 10 L17 7.5 C18.5 5.5 21 6.5 20 8 L17 14 L23 26" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="14" r="2.2" fill="currentColor"/>
    <path d="M8 22 L11 26 M24 22 L21 26" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
  </svg>`,crowbar:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <path d="M8 25 L21 11 C23 9 25.5 9.5 26 12 C26.3 13.5 25.2 14.5 24 14.2" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M6.5 26.5 L10 23.2 M6 24.2 L8.2 26.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,exit_key:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
    <circle cx="11" cy="16" r="5" stroke="currentColor" stroke-width="2.1"/>
    <circle cx="11" cy="16" r="1.6" fill="currentColor"/>
    <path d="M16 16 L27 16 M22 16 L22 20.5 M25.5 16 L25.5 19.5" stroke="currentColor" stroke-width="2.1" stroke-linecap="round"/>
  </svg>`},Xi={interact:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 3.5V11M8.5 6.5V12M15.5 6.5V12.5M6 10.5V14.5C6 18 8.4 20.5 12 20.5C15.6 20.5 18 18 18 14.5V10.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,sprint:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6.5 6L12.5 12L6.5 18M12.5 6L18.5 12L12.5 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,crouch:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="13" cy="6.5" r="2.2" stroke="currentColor" stroke-width="1.8"/>
    <path d="M7 18.5H17M9.5 18.5L11 13.5L14.5 15L15.5 18.5M10 13L13 10.5L16.5 12" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,flashlight:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M6 16.5L12.5 10L15 12.5L8.5 19L6 16.5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M12.5 10L15.5 7L18 9.5L15 12.5" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
    <path d="M17.5 4.5L19 3M20 7.5H22M19.5 11.5L21 13" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
  </svg>`,drop:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 4.5V15.5M8 12L12 16L16 12M6 19.5H18" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`};function zm(){if(typeof window>"u")return!1;const s=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t=typeof navigator<"u"&&typeof navigator.maxTouchPoints=="number"?navigator.maxTouchPoints:0;return s||t>0}function Bm(s){if(!s)return"交互";switch(s.kind){case"item":return"拾取";case"door":return s.label.includes("关")?"关门":"开门";case"drawer":return"抽屉";case"wardrobe":return s.label.includes("走出")?"走出":"躲藏";case"crate":return"撬箱";case"breaker":return"配电";case"exit":return s.label.includes("逃生")||s.label.includes("推开")?"逃生":"解锁"}}function Xa(s){const t=Number.isFinite(s)?Math.max(0,Math.floor(s)):0,e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Vm(s){return`#${fn[s].color.toString(16).padStart(6,"0")}`}function Gm(s,t){const e=`${t}F `;return s.startsWith(e)?s.slice(e.length).trim():s}class Hm{container;callbacks;abortController=new AbortController;root;dangerVignette;wardrobeOverlay;underHideOverlay;jumpScareOverlay;menuScreen;hudLayer;pauseScreen;deathScreen;winScreen;floorBadge;modeBadge;roomLabel;locksCount;lockShutterRow;lockShutterNote;lockChainRow;lockChainNote;lockMainRow;lockMainNote;pointerPill;toastEl;crosshairEl;interactPrompt;interactLabel;interactSublabel;staminaFill;staminaWrap;postureBadge;flashlightBadge;noiseIndicator;noiseBars;selectedHintWrap;selectedDesc;dropHint;slots;btnModeStandard;btnModeFree;btnStart;pauseSubEl;sensitivitySlider;sensitivityValue;muteButton;touchToggleButton;modeSwitchPauseButton;touchLayer;touchLookZone;touchJoystick;touchJoystickKnob;btnTouchPause;btnTouchInteract;touchInteractLabel;btnTouchSprint;btnTouchCrouch;btnTouchFlashlight;btnTouchDrop;deathTimeVal;deathLocksVal;deathSpottedVal;winTitleEl;winDescEl;winTimeVal;winSpottedVal;winLocksVal;btnRestartWin;btnTryStandardWin;currentPhase=null;selectedMenuMode="standard";currentMode="standard";toastTimer=null;jumpScareTimer=null;manualJumpScareActive=!1;sliderDragging=!1;touchMode=!1;currentSensitivity=1;joyPointerId=null;lookPointerId=null;lookLastX=0;lookLastY=0;touchSprintActive=!1;lastIsHiding=!1;lastIsWardrobeHiding=!1;lastIsCrouching=!1;lastPointerLocked=!1;touchClickTimers=new Set;constructor(t,e){this.container=t,this.callbacks=e,this.root=document.createElement("div"),this.root.className="hm-ui-root",this.root.innerHTML=this.buildMarkup(),this.container.replaceChildren(this.root),this.dangerVignette=this.mustQuery(".hm-danger-vignette"),this.wardrobeOverlay=this.mustQuery(".hm-wardrobe-overlay"),this.underHideOverlay=this.mustQuery(".hm-underhide-overlay"),this.jumpScareOverlay=this.mustQuery(".hm-jumpscare-overlay"),this.menuScreen=this.mustQuery(".hm-screen-menu"),this.hudLayer=this.mustQuery(".hm-hud"),this.pauseScreen=this.mustQuery(".hm-screen-pause"),this.deathScreen=this.mustQuery(".hm-screen-dead"),this.winScreen=this.mustQuery(".hm-screen-escaped"),this.floorBadge=this.mustQuery('[data-hm="floor-badge"]'),this.modeBadge=this.mustQuery('[data-hm="mode-badge"]'),this.roomLabel=this.mustQuery('[data-hm="room-label"]'),this.locksCount=this.mustQuery('[data-hm="locks-count"]'),this.lockShutterRow=this.mustQuery('[data-hm="lock-shutter"]'),this.lockShutterNote=this.mustQuery('[data-hm="lock-shutter-note"]'),this.lockChainRow=this.mustQuery('[data-hm="lock-chain"]'),this.lockChainNote=this.mustQuery('[data-hm="lock-chain-note"]'),this.lockMainRow=this.mustQuery('[data-hm="lock-main"]'),this.lockMainNote=this.mustQuery('[data-hm="lock-main-note"]'),this.pointerPill=this.mustQuery(".hm-pointer-pill"),this.toastEl=this.mustQuery(".hm-toast"),this.crosshairEl=this.mustQuery(".hm-crosshair"),this.interactPrompt=this.mustQuery(".hm-interact-prompt"),this.interactLabel=this.mustQuery('[data-hm="interact-label"]'),this.interactSublabel=this.mustQuery('[data-hm="interact-sublabel"]'),this.staminaWrap=this.mustQuery(".hm-stamina-wrap"),this.staminaFill=this.mustQuery('[data-hm="stamina-fill"]'),this.postureBadge=this.mustQuery('[data-hm="posture-badge"]'),this.flashlightBadge=this.mustQuery('[data-hm="flashlight-badge"]'),this.noiseIndicator=this.mustQuery('[data-hm="noise-indicator"]'),this.noiseBars=Array.from(this.noiseIndicator.querySelectorAll(".hm-noise-bar")),this.selectedHintWrap=this.mustQuery(".hm-selected-hint"),this.selectedDesc=this.mustQuery('[data-hm="selected-desc"]'),this.dropHint=this.mustQuery('[data-hm="drop-hint"]');const n=Array.from(this.root.querySelectorAll(".hm-inv-slot")),i=o=>{const a=n[o];return{button:a,icon:a.querySelector(".hm-slot-icon"),name:a.querySelector(".hm-slot-name"),renderedItem:void 0}};this.slots=[i(0),i(1),i(2)],this.btnModeStandard=this.mustQuery("#btn-mode-standard"),this.btnModeFree=this.mustQuery("#btn-mode-free"),this.btnStart=this.mustQuery("#btn-start"),this.pauseSubEl=this.mustQuery('[data-hm="pause-sub"]'),this.sensitivitySlider=this.mustQuery("#slider-sensitivity"),this.sensitivityValue=this.mustQuery('[data-hm="sensitivity-value"]'),this.muteButton=this.mustQuery("#btn-mute"),this.touchToggleButton=this.mustQuery("#btn-touch-toggle"),this.modeSwitchPauseButton=this.mustQuery("#btn-mode-switch-pause"),this.touchLayer=this.mustQuery("#touch-controls-layer"),this.touchLookZone=this.mustQuery("#touch-look-zone"),this.touchJoystick=this.mustQuery("#touch-joystick"),this.touchJoystickKnob=this.mustQuery("#touch-joystick-knob"),this.btnTouchPause=this.mustQuery("#btn-touch-pause"),this.btnTouchInteract=this.mustQuery("#btn-touch-interact"),this.touchInteractLabel=this.mustQuery('[data-hm="touch-interact-label"]'),this.btnTouchSprint=this.mustQuery("#btn-touch-sprint"),this.btnTouchCrouch=this.mustQuery("#btn-touch-crouch"),this.btnTouchFlashlight=this.mustQuery("#btn-touch-flashlight"),this.btnTouchDrop=this.mustQuery("#btn-touch-drop"),this.deathTimeVal=this.mustQuery('[data-hm="death-time"]'),this.deathLocksVal=this.mustQuery('[data-hm="death-locks"]'),this.deathSpottedVal=this.mustQuery('[data-hm="death-spotted"]'),this.winTitleEl=this.mustQuery('[data-hm="win-title"]'),this.winDescEl=this.mustQuery('[data-hm="win-desc"]'),this.winTimeVal=this.mustQuery('[data-hm="win-time"]'),this.winSpottedVal=this.mustQuery('[data-hm="win-spotted"]'),this.winLocksVal=this.mustQuery('[data-hm="win-locks"]'),this.btnRestartWin=this.mustQuery("#btn-restart-win"),this.btnTryStandardWin=this.mustQuery("#btn-try-standard-win"),this.bindEvents(),this.syncMenuModeSelection(),this.applyPhaseVisibility("menu"),this.setTouchMode(zm())}setTouchMode(t){const e=!!t;this.touchMode=e,this.root.classList.toggle("is-touch-mode",e),this.syncTouchToggleButton(),this.syncTouchLayerVisibility(),this.pointerPill.classList.toggle("is-visible",this.currentPhase==="playing"&&!this.lastPointerLocked&&!this.touchMode),e||this.resetTouchInputs()}isTouchMode(){return this.touchMode}update(t){this.currentSensitivity=gt(t.sensitivity,.3,2.5),this.lastPointerLocked=t.pointerLocked,this.lastIsHiding=t.isHiding,this.lastIsCrouching=t.isCrouching,this.currentPhase!==t.phase&&(this.applyPhaseVisibility(t.phase),t.phase==="dying"?this.activateJumpScareVisual(!1):(t.phase==="dead"||t.phase==="menu"||t.phase==="escaped")&&this.clearJumpScare());const n=(t.locks.shutterOpen?1:0)+(t.locks.chainCut?1:0)+(t.locks.mainUnlocked?1:0),i=t.phase==="playing",o=i&&t.isHiding&&t.hidingType==="wardrobe",a=i&&t.isHiding&&t.hidingType==="under_furniture";this.lastIsWardrobeHiding=o,this.wardrobeOverlay.classList.toggle("is-active",o),this.underHideOverlay.classList.toggle("is-active",a),o&&this.resetJoystick(),this.touchJoystick.classList.toggle("is-disabled",o),(!i||t.isHiding||t.isCrouching)&&this.touchSprintActive&&this.setTouchSprint(!1),this.currentMode=t.mode;const r=t.mode==="free";if(this.modeBadge.classList.toggle("is-visible",r),i&&!r){const c=t.stalkerFloor!==void 0?Math.abs(t.stalkerFloor-t.floor):0,l=t.stalkerDistance+c*5,h=l<12?gt((12-l)/9.2,0,1):0,u=t.stalkerState==="chase"||t.stalkerState==="attacking",d=u?Math.max(h,.58):h;this.dangerVignette.classList.add("is-active"),this.dangerVignette.classList.toggle("is-chase",u),this.dangerVignette.style.setProperty("--hm-danger",d.toFixed(3))}else this.dangerVignette.classList.remove("is-active","is-chase"),this.dangerVignette.style.setProperty("--hm-danger","0");if(i||t.phase==="paused"){const c=`${t.floor}F`;this.floorBadge.textContent!==c&&(this.floorBadge.textContent=c);const l=Gm(t.roomName,t.floor);this.roomLabel.textContent!==l&&(this.roomLabel.textContent=l);const h=`${n} / 3`;this.locksCount.textContent!==h&&(this.locksCount.textContent=h),this.lockShutterRow.classList.toggle("is-done",t.locks.shutterOpen),this.lockShutterRow.classList.toggle("is-progress",!t.locks.shutterOpen&&t.fuseInstalled);const u=t.locks.shutterOpen?"已升起":t.fuseInstalled?"已装保险丝·待拉闸":"需3F通电";this.lockShutterNote.textContent!==u&&(this.lockShutterNote.textContent=u),this.lockChainRow.classList.toggle("is-done",t.locks.chainCut);const d=t.locks.chainCut?"已剪断":"需断线钳";this.lockChainNote.textContent!==d&&(this.lockChainNote.textContent=d),this.lockMainRow.classList.toggle("is-done",t.locks.mainUnlocked),this.lockMainRow.classList.toggle("is-progress",!t.locks.mainUnlocked&&t.crateOpened);const p=t.locks.mainUnlocked?"已开锁":t.crateOpened?"木箱已撬开":"需大门钥匙";this.lockMainNote.textContent!==p&&(this.lockMainNote.textContent=p),this.pointerPill.classList.toggle("is-visible",i&&!t.pointerLocked&&!this.touchMode);const _=i?t.target:null;if(this.crosshairEl.classList.toggle("has-target",_!==null),this.crosshairEl.classList.toggle("is-blocked",_!==null&&!_.canAct),_){this.interactPrompt.classList.add("is-visible"),this.interactPrompt.classList.toggle("is-blocked",!_.canAct),this.interactLabel.textContent!==_.label&&(this.interactLabel.textContent=_.label);const w=_.sublabel??"";this.interactSublabel.textContent!==w&&(this.interactSublabel.textContent=w),this.interactSublabel.classList.toggle("is-empty",w.length===0)}else this.interactPrompt.classList.remove("is-visible","is-blocked");const g=Bm(_);this.touchInteractLabel.textContent!==g&&(this.touchInteractLabel.textContent=g),this.btnTouchInteract.classList.toggle("is-ready",!!_?.canAct),this.btnTouchInteract.classList.toggle("is-blocked",!!(_&&!_.canAct)),this.btnTouchCrouch.classList.toggle("is-active",t.isCrouching),this.btnTouchCrouch.setAttribute("aria-pressed",String(t.isCrouching)),this.btnTouchFlashlight.classList.toggle("is-active",t.flashlightOn),this.btnTouchFlashlight.setAttribute("aria-pressed",String(t.flashlightOn));const m=t.inventory.selectedItem!==null;this.btnTouchDrop.classList.toggle("is-ready",m),this.btnTouchDrop.classList.toggle("is-empty",!m);const f=t.maxStamina>0?gt(t.stamina/t.maxStamina*100,0,100):0;this.staminaFill.style.width=`${f.toFixed(1)}%`,this.staminaWrap.classList.toggle("is-low",f<25),this.staminaWrap.classList.toggle("is-warn",f>=25&&f<45);let M="站立",x="stand";t.isHiding?(M=t.hidingType==="wardrobe"?"躲藏中·衣柜":"躲藏中·隐蔽处",x="hiding"):t.isCrouching&&(M="蹲伏静音",x="crouch"),this.postureBadge.textContent!==M&&(this.postureBadge.textContent=M),this.postureBadge.dataset.mode!==x&&(this.postureBadge.dataset.mode=x);const v=t.flashlightOn?"[F] 手电: 开":"[F] 手电: 关";this.flashlightBadge.textContent!==v&&(this.flashlightBadge.textContent=v),this.flashlightBadge.classList.toggle("is-on",t.flashlightOn);const T=gt(t.noiseAlertLevel,0,1),A=T>.06;this.noiseIndicator.classList.toggle("is-active",A),this.noiseIndicator.classList.toggle("is-loud",T>.52);const E=[gt(.22+T*.78,.22,1),gt(.28+T*.92,.28,1),gt(.2+T*.72,.2,1)];for(let w=0;w<this.noiseBars.length;w++)this.noiseBars[w].style.transform=`scaleY(${E[w].toFixed(2)})`;for(let w=0;w<3;w++){const y=this.slots[w],P=t.inventory.slots[w],N=t.inventory.selectedIndex===w;if(y.button.classList.toggle("is-selected",N),y.button.classList.toggle("has-item",P!==null),y.renderedItem!==P)if(y.renderedItem=P,P){const k=fn[P];y.icon.innerHTML=Nm[P],y.icon.style.color=Vm(P),y.name.textContent=k.name}else y.icon.innerHTML="",y.icon.style.color="",y.name.textContent="空"}const C=t.inventory.selectedItem;if(C){const w=fn[C].shortDesc;this.selectedDesc.textContent!==w&&(this.selectedDesc.textContent=w),this.selectedHintWrap.classList.add("is-visible"),this.dropHint.classList.add("is-visible")}else this.selectedHintWrap.classList.remove("is-visible"),this.dropHint.classList.remove("is-visible")}if(t.phase==="paused"){const c=gt(t.sensitivity,.3,2.5);if(!this.sliderDragging){const p=Number.parseFloat(this.sensitivitySlider.value);Math.abs(p-c)>.005&&(this.sensitivitySlider.value=c.toFixed(2))}const l=`${c.toFixed(2)}×`;this.sensitivityValue.textContent!==l&&(this.sensitivityValue.textContent=l);const h=t.muted?"音效：已静音（点击开启）":"音效：已开启（点击静音）";this.muteButton.textContent!==h&&(this.muteButton.textContent=h),this.muteButton.classList.toggle("is-muted",t.muted),this.muteButton.setAttribute("aria-pressed",String(t.muted));const u=r?"自由探索模式（无追猎者），随时可切回标准模式。":"屏住呼吸，黑暗中的脚步尚未远去。";this.pauseSubEl.textContent!==u&&(this.pauseSubEl.textContent=u);const d=r?"切为标准模式（开启追猎者）":"切为自由模式（无追猎者）";this.modeSwitchPauseButton.textContent!==d&&(this.modeSwitchPauseButton.textContent=d),this.modeSwitchPauseButton.classList.toggle("is-free-target",!r),this.syncTouchToggleButton()}if(t.phase==="dead"){const c=Xa(t.elapsedSeconds),l=`${n} / 3`,h=`${t.timesSpotted} 次`;this.deathTimeVal.textContent!==c&&(this.deathTimeVal.textContent=c),this.deathLocksVal.textContent!==l&&(this.deathLocksVal.textContent=l),this.deathSpottedVal.textContent!==h&&(this.deathSpottedVal.textContent=h)}if(t.phase==="escaped"){const c=r?"自由探索通关！":"成功逃离空宅！",l=r?"你已摸清三层古宅动线与三道门锁解法，准备好挑战持械追猎者了吗？":"你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。",h=r?"再次自由探索":"再次逃生";this.winTitleEl.textContent!==c&&(this.winTitleEl.textContent=c),this.winDescEl.textContent!==l&&(this.winDescEl.textContent=l),this.btnRestartWin.textContent!==h&&(this.btnRestartWin.textContent=h),this.btnTryStandardWin.classList.toggle("is-visible",r);const u=Xa(t.elapsedSeconds),d=r?"无追猎者":`${t.timesSpotted} 次`,p=`${n} / 3`;this.winTimeVal.textContent!==u&&(this.winTimeVal.textContent=u),this.winSpottedVal.textContent!==d&&(this.winSpottedVal.textContent=d),this.winLocksVal.textContent!==p&&(this.winLocksVal.textContent=p)}}showToast(t,e="info"){this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.remove("is-visible"),this.toastEl.offsetWidth,this.toastEl.classList.add("is-visible"),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null},3600)}triggerJumpScare(){this.activateJumpScareVisual(!0)}dispose(){this.resetTouchInputs(),this.abortController.abort(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null);for(const t of this.touchClickTimers)window.clearTimeout(t);this.touchClickTimers.clear(),this.container.replaceChildren()}activateJumpScareVisual(t){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=t,this.jumpScareOverlay.classList.remove("is-active"),this.jumpScareOverlay.offsetWidth,this.jumpScareOverlay.classList.add("is-active"),t&&(this.jumpScareTimer=window.setTimeout(()=>{this.manualJumpScareActive=!1,this.jumpScareTimer=null,this.currentPhase!=="dying"&&this.jumpScareOverlay.classList.remove("is-active")},1150))}clearJumpScare(){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=!1,this.jumpScareOverlay.classList.remove("is-active")}applyPhaseVisibility(t){this.currentPhase=t,this.menuScreen.classList.toggle("is-visible",t==="menu"),this.hudLayer.classList.toggle("is-visible",t==="playing"||t==="paused"),this.hudLayer.classList.toggle("is-dimmed",t==="paused"),this.pauseScreen.classList.toggle("is-visible",t==="paused"),this.deathScreen.classList.toggle("is-visible",t==="dead"),this.winScreen.classList.toggle("is-visible",t==="escaped"),t!=="dying"&&!this.manualJumpScareActive&&this.jumpScareOverlay.classList.remove("is-active"),this.syncTouchLayerVisibility()}syncTouchToggleButton(){const t=this.touchMode?"触控按键: 开启":"触控按键: 关闭";this.touchToggleButton.textContent!==t&&(this.touchToggleButton.textContent=t),this.touchToggleButton.classList.toggle("is-active",this.touchMode),this.touchToggleButton.setAttribute("aria-pressed",String(this.touchMode))}syncTouchLayerVisibility(){const t=this.touchMode&&this.currentPhase==="playing";this.touchLayer.classList.toggle("is-visible",t),t||this.resetTouchInputs()}setTouchSprint(t){const e=this.touchSprintActive!==t;this.touchSprintActive=t,this.btnTouchSprint.classList.toggle("is-active",t),this.btnTouchSprint.setAttribute("aria-pressed",String(t)),e&&this.callbacks.onTouchSprint?.(t)}resetJoystick(){const t=this.joyPointerId!==null||this.touchJoystick.classList.contains("is-active");if(this.joyPointerId!==null)try{this.touchJoystick.hasPointerCapture(this.joyPointerId)&&this.touchJoystick.releasePointerCapture(this.joyPointerId)}catch{}this.joyPointerId=null,this.touchJoystick.classList.remove("is-active"),this.touchJoystickKnob.style.transform="translate3d(0px, 0px, 0px)",t&&this.callbacks.onTouchMove?.(0,0)}resetLook(){if(this.lookPointerId!==null)try{this.touchLookZone.hasPointerCapture(this.lookPointerId)&&this.touchLookZone.releasePointerCapture(this.lookPointerId)}catch{}this.lookPointerId=null}resetTouchInputs(){this.resetJoystick(),this.resetLook(),this.setTouchSprint(!1)}updateJoystickFromClientPoint(t,e){const n=this.touchJoystick.getBoundingClientRect(),i=n.left+n.width*.5,o=n.top+n.height*.5,a=n.width>0?Math.max(24,Math.min(46,n.width*.36)):46;let r=t-i,c=e-o;const l=Math.hypot(r,c);if(l>a&&l>1e-4){const _=a/l;r*=_,c*=_}this.touchJoystickKnob.style.transform=`translate3d(${r.toFixed(1)}px, ${c.toFixed(1)}px, 0px)`;let h=r/a,u=c/a;const d=Math.hypot(h,u),p=.12;if(d<p)h=0,u=0;else{const _=gt((d-p)/(1-p),0,1);h=h/d*_,u=u/d*_}this.callbacks.onTouchMove?.(h,-u)}bindTouchAction(t,e){const{signal:n}=this.abortController;let i=!1,o=null;t.addEventListener("pointerdown",a=>{a.stopPropagation(),i=!0,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o)),o=window.setTimeout(()=>{i=!1,o!==null&&(this.touchClickTimers.delete(o),o=null)},420),this.touchClickTimers.add(o),e()},{signal:n}),t.addEventListener("click",a=>{if(a.stopPropagation(),t instanceof HTMLButtonElement&&t.blur(),i){i=!1,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o),o=null);return}e()},{signal:n})}syncMenuModeSelection(){const t=this.selectedMenuMode==="free";this.btnModeStandard.classList.toggle("is-selected",!t),this.btnModeStandard.setAttribute("aria-pressed",String(!t)),this.btnModeFree.classList.toggle("is-selected",t),this.btnModeFree.setAttribute("aria-pressed",String(t)),this.btnStart.textContent=t?"进入古宅（自由模式）":"进入古宅（标准模式）",this.btnStart.classList.toggle("is-free-mode",t)}bindEvents(){const{signal:t}=this.abortController,e=this.mustQuery("#btn-resume"),n=this.mustQuery("#btn-restart-pause"),i=this.mustQuery("#btn-restart-death"),o=this.mustQuery("#btn-try-free-death");this.btnModeStandard.addEventListener("click",()=>{this.btnModeStandard.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection()},{signal:t}),this.btnModeFree.addEventListener("click",()=>{this.btnModeFree.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection()},{signal:t}),this.btnStart.addEventListener("click",()=>{this.btnStart.blur(),this.callbacks.onStartGame(this.selectedMenuMode)},{signal:t}),this.modeSwitchPauseButton.addEventListener("click",()=>{this.modeSwitchPauseButton.blur();const l=this.currentMode==="free"?"standard":"free";this.selectedMenuMode=l,this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.(l)},{signal:t}),o.addEventListener("click",()=>{o.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("free")},{signal:t}),this.btnTryStandardWin.addEventListener("click",()=>{this.btnTryStandardWin.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("standard")},{signal:t}),e.addEventListener("click",()=>{e.blur(),this.callbacks.onResumeGame()},{signal:t});const a=l=>{l.addEventListener("click",()=>{l.blur(),this.callbacks.onRestartGame()},{signal:t})};a(n),a(i),a(this.btnRestartWin),this.muteButton.addEventListener("click",()=>{this.muteButton.blur(),this.callbacks.onToggleMute()},{signal:t}),this.touchToggleButton.addEventListener("click",()=>{this.touchToggleButton.blur(),this.setTouchMode(!this.touchMode)},{signal:t}),this.sensitivitySlider.addEventListener("pointerdown",()=>{this.sliderDragging=!0},{signal:t}),window.addEventListener("pointerup",()=>{this.sliderDragging=!1},{signal:t}),this.sensitivitySlider.addEventListener("input",()=>{const l=Number.parseFloat(this.sensitivitySlider.value),h=gt(Number.isFinite(l)?l:1,.3,2.5);this.currentSensitivity=h,this.sensitivityValue.textContent=`${h.toFixed(2)}×`,this.callbacks.onSensitivityChange(h)},{signal:t});for(let l=0;l<3;l++){const h=l,u=this.slots[h].button;this.bindTouchAction(u,()=>{this.callbacks.onSelectSlot(h)})}this.bindTouchAction(this.interactPrompt,()=>{this.touchMode&&this.currentPhase==="playing"&&this.interactPrompt.classList.contains("is-visible")&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchPause,()=>{this.currentPhase==="playing"&&(this.resetTouchInputs(),this.callbacks.onPauseGame?.())}),this.bindTouchAction(this.btnTouchInteract,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchSprint,()=>{if(this.currentPhase==="playing"){if(this.lastIsHiding||this.lastIsCrouching){this.setTouchSprint(!1);return}this.setTouchSprint(!this.touchSprintActive)}}),this.bindTouchAction(this.btnTouchCrouch,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchCrouch?.()}),this.bindTouchAction(this.btnTouchFlashlight,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchFlashlight?.()}),this.bindTouchAction(this.btnTouchDrop,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchDrop?.()}),this.touchJoystick.addEventListener("pointerdown",l=>{if(l.stopPropagation(),l.preventDefault(),!(this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding)&&this.joyPointerId===null){this.joyPointerId=l.pointerId,this.touchJoystick.classList.add("is-active");try{this.touchJoystick.setPointerCapture(l.pointerId)}catch{}this.updateJoystickFromClientPoint(l.clientX,l.clientY)}},{signal:t}),this.touchJoystick.addEventListener("pointermove",l=>{if(l.pointerId===this.joyPointerId){if(l.stopPropagation(),this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding){this.resetJoystick();return}this.updateJoystickFromClientPoint(l.clientX,l.clientY)}},{signal:t});const r=l=>{l.pointerId===this.joyPointerId&&(l.stopPropagation(),this.resetJoystick())};this.touchJoystick.addEventListener("pointerup",r,{signal:t}),this.touchJoystick.addEventListener("pointercancel",r,{signal:t}),this.touchJoystick.addEventListener("lostpointercapture",r,{signal:t}),this.touchLookZone.addEventListener("pointerdown",l=>{if(!(this.currentPhase!=="playing"||!this.touchMode)&&this.lookPointerId===null){l.preventDefault(),this.lookPointerId=l.pointerId,this.lookLastX=l.clientX,this.lookLastY=l.clientY;try{this.touchLookZone.setPointerCapture(l.pointerId)}catch{}}},{signal:t}),this.touchLookZone.addEventListener("pointermove",l=>{if(l.pointerId!==this.lookPointerId)return;if(this.currentPhase!=="playing"||!this.touchMode){this.resetLook();return}const h=gt(l.clientX-this.lookLastX,-80,80),u=gt(l.clientY-this.lookLastY,-80,80);this.lookLastX=l.clientX,this.lookLastY=l.clientY,(h!==0||u!==0)&&this.callbacks.onTouchLook?.(-h*.0052*this.currentSensitivity,-u*.0046*this.currentSensitivity)},{signal:t});const c=l=>{l.pointerId===this.lookPointerId&&this.resetLook()};this.touchLookZone.addEventListener("pointerup",c,{signal:t}),this.touchLookZone.addEventListener("pointercancel",c,{signal:t}),this.touchLookZone.addEventListener("lostpointercapture",c,{signal:t}),window.addEventListener("blur",()=>{this.resetTouchInputs()},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetTouchInputs()},{signal:t})}mustQuery(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}buildMarkup(){return`
      <!-- Atmospheric Overlays -->
      <div class="hm-danger-vignette" aria-hidden="true"></div>

      <div class="hm-wardrobe-overlay" aria-hidden="true">
        <div class="hm-wardrobe-frame-top"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-left"></div>
        <div class="hm-wardrobe-slats hm-wardrobe-slats-right"></div>
        <div class="hm-wardrobe-frame-bottom"></div>
      </div>

      <div class="hm-underhide-overlay" aria-hidden="true"></div>

      <!-- Jump Scare Overlay -->
      <div class="hm-jumpscare-overlay" aria-hidden="true">
        <div class="hm-jumpscare-strobe"></div>
        <div class="hm-jumpscare-silhouette">
          <svg viewBox="0 0 400 400" fill="none">
            <path d="M95 400 C102 310 120 265 152 246 C140 218 144 170 166 138 C178 119 190 112 200 112 C210 112 222 119 234 138 C256 170 260 218 248 246 C280 265 298 310 305 400 Z" fill="#050203"/>
            <ellipse cx="182" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <ellipse cx="218" cy="176" rx="9" ry="4.5" fill="#f7e8d4"/>
            <circle cx="182" cy="176" r="2.5" fill="#9c0c14"/>
            <circle cx="218" cy="176" r="2.5" fill="#9c0c14"/>
            <path d="M174 214 Q200 232 226 214 Q200 222 174 214 Z" fill="#4f0409"/>
          </svg>
        </div>
        <svg class="hm-jumpscare-slashes" viewBox="0 0 1000 600" preserveAspectRatio="none">
          <path class="hm-slash hm-slash-1" d="M120 40 L890 520" />
          <path class="hm-slash hm-slash-2" d="M840 55 L170 545" />
          <path class="hm-slash hm-slash-3" d="M210 15 L930 430" />
        </svg>
      </div>

      <!-- In-Game HUD -->
      <section class="hm-hud" aria-label="游戏状态栏">
        <!-- Mobile Multi-Touch Controls Layer -->
        <div id="touch-controls-layer" class="hm-touch-layer" aria-label="触控操作区">
          <div id="touch-look-zone" class="hm-touch-look-zone" aria-hidden="true"></div>

          <button id="btn-touch-pause" type="button" class="hm-touch-pause" aria-label="暂停游戏">
            <span class="hm-touch-pause-icon" aria-hidden="true">⏸</span>
            <span>暂停</span>
          </button>

          <div id="touch-joystick" class="hm-touch-joystick" role="application" aria-label="移动摇杆">
            <span class="hm-joy-tick hm-joy-tick-n" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-s" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-w" aria-hidden="true"></span>
            <span class="hm-joy-tick hm-joy-tick-e" aria-hidden="true"></span>
            <div id="touch-joystick-knob" class="hm-touch-joystick-knob" aria-hidden="true"></div>
          </div>

          <div class="hm-touch-actions" role="group" aria-label="动作按键">
            <button id="btn-touch-interact" type="button" class="hm-touch-btn hm-touch-interact">
              <span class="hm-touch-btn-icon">${Xi.interact}</span>
              <span class="hm-touch-btn-label" data-hm="touch-interact-label">交互</span>
            </button>

            <button
              id="btn-touch-sprint"
              type="button"
              class="hm-touch-btn hm-touch-sprint"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Xi.sprint}</span>
              <span class="hm-touch-btn-label">奔跑</span>
            </button>

            <button
              id="btn-touch-crouch"
              type="button"
              class="hm-touch-btn hm-touch-crouch"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Xi.crouch}</span>
              <span class="hm-touch-btn-label">蹲伏</span>
            </button>

            <button
              id="btn-touch-flashlight"
              type="button"
              class="hm-touch-btn hm-touch-flashlight is-active"
              aria-pressed="true"
            >
              <span class="hm-touch-btn-icon">${Xi.flashlight}</span>
              <span class="hm-touch-btn-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${Xi.drop}</span>
              <span class="hm-touch-btn-label">丢弃</span>
            </button>
          </div>
        </div>

        <div class="hm-status-panel">
          <div class="hm-location-row">
            <span class="hm-floor-badge" data-hm="floor-badge">1F</span>
            <span class="hm-room-label" data-hm="room-label">大门前厅</span>
            <span class="hm-mode-badge" data-hm="mode-badge">自由</span>
          </div>
          <div class="hm-checklist-header">
            <span>大门三道封锁</span>
            <span class="hm-locks-count" data-hm="locks-count">0 / 3</span>
          </div>
          <ul class="hm-lock-list">
            <li class="hm-lock-item" data-hm="lock-shutter">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">防盗铁闸</span>
              <span class="hm-lock-note" data-hm="lock-shutter-note">需3F通电</span>
            </li>
            <li class="hm-lock-item" data-hm="lock-chain">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">铁链挂锁</span>
              <span class="hm-lock-note" data-hm="lock-chain-note">需断线钳</span>
            </li>
            <li class="hm-lock-item" data-hm="lock-main">
              <span class="hm-lock-mark" aria-hidden="true"></span>
              <span class="hm-lock-name">主门锁芯</span>
              <span class="hm-lock-note" data-hm="lock-main-note">需大门钥匙</span>
            </li>
          </ul>
        </div>

        <div class="hm-top-center">
          <div class="hm-pointer-pill">点击画面锁定鼠标视角 · 方向键亦可转向 · Esc 暂停</div>
          <div class="hm-toast" role="status" aria-live="polite" data-tone="info"></div>
        </div>

        <div class="hm-reticle-wrap">
          <div class="hm-crosshair" aria-hidden="true"></div>
          <div class="hm-interact-prompt">
            <div class="hm-interact-label" data-hm="interact-label"></div>
            <div class="hm-interact-sublabel is-empty" data-hm="interact-sublabel"></div>
          </div>
        </div>

        <div class="hm-vitals-panel">
          <div class="hm-stamina-wrap">
            <div class="hm-stamina-head">
              <span>体力</span>
              <div class="hm-noise-indicator" data-hm="noise-indicator" title="当前声响">
                <span class="hm-noise-label">声响</span>
                <span class="hm-noise-bars" aria-hidden="true">
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                  <span class="hm-noise-bar"></span>
                </span>
              </div>
            </div>
            <div class="hm-stamina-track">
              <div class="hm-stamina-fill" data-hm="stamina-fill" style="width: 100%"></div>
            </div>
          </div>
          <div class="hm-badges-row">
            <span class="hm-badge hm-posture-badge" data-hm="posture-badge" data-mode="stand">站立</span>
            <span class="hm-badge hm-flashlight-badge is-on" data-hm="flashlight-badge">[F] 手电: 开</span>
          </div>
        </div>

        <div class="hm-inventory-wrap">
          <div class="hm-selected-hint">
            <span class="hm-selected-desc" data-hm="selected-desc"></span>
            <span class="hm-drop-hint" data-hm="drop-hint">[G] 丢弃引怪</span>
          </div>
          <div class="hm-inventory-bar" role="group" aria-label="物品栏">
            <button type="button" class="hm-inv-slot is-selected" data-slot="0">
              <span class="hm-slot-key">1</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot" data-slot="1">
              <span class="hm-slot-key">2</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
            <button type="button" class="hm-inv-slot" data-slot="2">
              <span class="hm-slot-key">3</span>
              <span class="hm-slot-icon"></span>
              <span class="hm-slot-name">空</span>
            </button>
          </div>
        </div>
      </section>

      <!-- Title / Start Screen -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <div class="hm-menu-card">
          <div class="hm-menu-eyebrow">三层废弃古宅 · 潜行生存逃脱</div>
          <h1 class="hm-title">空宅逃生</h1>
          <div class="hm-subtitle">HOLLOW MANOR</div>
          <p class="hm-intro">
            楼上木地板正吱呀作响——在提刀追猎者循声而来之前，破解一楼大门的三重封锁，逃出生天。
          </p>
          <p class="hm-device-note">
            支持键鼠与移动端触控：左手摇杆移动，右手划屏转向，轻点按键潜行与交互。
          </p>

          <div class="hm-briefing-grid">
            <div class="hm-briefing-box">
              <h2 class="hm-briefing-heading">逃生三锁</h2>
              <ol class="hm-objective-list">
                <li><strong>3F 配电箱升铁闸</strong><span>搜寻保险丝合闸通电，升起一楼防盗铁闸</span></li>
                <li><strong>3F 断线钳剪铁链</strong><span>在阁楼寻获断线钳，剪断大门上的铁链挂锁</span></li>
                <li><strong>1F 撬棍开 2F 木箱取钥匙</strong><span>撬开二楼书房封死木箱，取大门钥匙开锁</span></li>
              </ol>
            </div>
            <div class="hm-briefing-box">
              <h2 class="hm-briefing-heading">生存操作</h2>
              <div class="hm-controls-list">
                <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行（静音）</span></div>
                <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 进出衣柜躲藏</span></div>
                <div class="hm-ctrl-row"><kbd>1 - 3</kbd><span>切换随身物品</span></div>
                <div class="hm-ctrl-row"><kbd>G</kbd><span>丢弃物品制造声响引怪</span></div>
                <div class="hm-ctrl-row"><kbd>Esc</kbd><span>暂停与设置</span></div>
              </div>
            </div>
          </div>

          <div class="hm-mode-picker" role="group" aria-label="选择游戏模式">
            <button id="btn-mode-standard" type="button" class="hm-mode-btn is-selected" aria-pressed="true">
              <strong>标准模式</strong>
              <span>持械追猎者巡逻追击</span>
            </button>
            <button id="btn-mode-free" type="button" class="hm-mode-btn hm-mode-btn-free" aria-pressed="false">
              <strong>自由模式</strong>
              <span>无追猎者 · 熟悉地图与解谜</span>
            </button>
          </div>

          <div class="hm-menu-actions">
            <button id="btn-start" type="button" class="hm-btn hm-btn-primary">进入古宅（标准模式）</button>
          </div>
        </div>
      </section>

      <!-- Pause Overlay -->
      <section class="hm-overlay hm-screen-pause" aria-label="暂停菜单">
        <div class="hm-modal-card hm-pause-card">
          <h2 class="hm-modal-title">已暂停</h2>
          <p class="hm-modal-sub" data-hm="pause-sub">屏住呼吸，黑暗中的脚步尚未远去。</p>

          <div class="hm-setting-group">
            <div class="hm-setting-row">
              <label for="slider-sensitivity">视角灵敏度</label>
              <span class="hm-setting-val" data-hm="sensitivity-value">1.00×</span>
            </div>
            <input
              id="slider-sensitivity"
              class="hm-slider"
              type="range"
              min="0.3"
              max="2.5"
              step="0.05"
              value="1.00"
            />
          </div>

          <div class="hm-setting-group hm-setting-toggles">
            <button id="btn-mute" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
              音效：已开启（点击静音）
            </button>
            <button id="btn-touch-toggle" type="button" class="hm-btn hm-btn-ghost" aria-pressed="false">
              触控按键: 关闭
            </button>
            <button id="btn-mode-switch-pause" type="button" class="hm-btn hm-btn-ghost hm-btn-mode-switch">
              切为自由模式（无追猎者）
            </button>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-resume" type="button" class="hm-btn hm-btn-primary">继续潜行</button>
            <button id="btn-restart-pause" type="button" class="hm-btn hm-btn-secondary">重新开始</button>
          </div>
        </div>
      </section>

      <!-- Death Screen -->
      <section class="hm-overlay hm-screen-dead" aria-label="死亡结算">
        <div class="hm-modal-card hm-dead-card">
          <div class="hm-dead-eyebrow">狩猎终结</div>
          <h2 class="hm-dead-title">你死在了空宅之中</h2>
          <p class="hm-dead-cause">追猎者的利刃终结了你的逃亡</p>

          <div class="hm-stats-grid">
            <div class="hm-stat-item">
              <span class="hm-stat-label">存活时间</span>
              <strong class="hm-stat-value" data-hm="death-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解门锁</span>
              <strong class="hm-stat-value" data-hm="death-locks">0 / 3</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="death-spotted">0 次</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-death" type="button" class="hm-btn hm-btn-danger">重新挑战</button>
            <button id="btn-try-free-death" type="button" class="hm-btn hm-btn-free-alt">自由模式熟悉地图</button>
          </div>
        </div>
      </section>

      <!-- Escape Victory Screen -->
      <section class="hm-overlay hm-screen-escaped" aria-label="逃脱成功">
        <div class="hm-modal-card hm-win-card">
          <div class="hm-win-eyebrow">月色破雾 · 生还归来</div>
          <h2 class="hm-win-title" data-hm="win-title">成功逃离空宅！</h2>
          <p class="hm-win-desc" data-hm="win-desc">你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。</p>

          <div class="hm-stats-grid hm-stats-moonlight">
            <div class="hm-stat-item">
              <span class="hm-stat-label">通关耗时</span>
              <strong class="hm-stat-value" data-hm="win-time">00:00</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">被发现次数</span>
              <strong class="hm-stat-value" data-hm="win-spotted">0 次</strong>
            </div>
            <div class="hm-stat-item">
              <span class="hm-stat-label">已解除门锁</span>
              <strong class="hm-stat-value" data-hm="win-locks">3 / 3</strong>
            </div>
          </div>

          <div class="hm-modal-actions">
            <button id="btn-restart-win" type="button" class="hm-btn hm-btn-moonlight">再次逃生</button>
            <button id="btn-try-standard-win" type="button" class="hm-btn hm-btn-primary hm-btn-conditional">
              挑战标准模式（开启追猎者）
            </button>
          </div>
        </div>
      </section>
    `}}function Wm(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},a={},r=s[0].morphTargetsRelative,c=new an;let l=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(r!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let _=0;_<p.count;++_)u.push(p.getX(_)+h);h+=s[d].attributes.position.count}c.setIndex(u)}for(const h in o){const u=Ya(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let g=0;g<a[h].length;++g)p.push(a[h][g][d]);const _=Ya(p);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(_)}}return c}function Ya(s){let t,e,n,i=-1,o=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const a=new t(o),r=new on(a,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const u=c/e;for(let d=0,p=h.count;d<p;d++)for(let _=0;_<e;_++){const g=h.getComponent(d,_);r.setComponent(d+u,_,g)}}else a.set(h.array,c);c+=h.count*e}return i!==void 0&&(r.gpuType=i),r}const Xm=.24,ge=Xm/2,Ye=1.7,Qe=2.55;function Ym(){return[{id:"slab_1f_main",floor:1,minX:-12,maxX:12,minZ:-10,maxZ:10,y:0},{id:"slab_2f_west",floor:2,minX:-12,maxX:5,minZ:-10,maxZ:10,y:4},{id:"slab_2f_east",floor:2,minX:8,maxX:12,minZ:-10,maxZ:10,y:4},{id:"slab_2f_stair_north",floor:2,minX:5,maxX:8,minZ:-10,maxZ:-7,y:4},{id:"slab_2f_stair_south",floor:2,minX:5,maxX:8,minZ:1.5,maxZ:10,y:4},{id:"slab_3f_west",floor:3,minX:-12,maxX:-8,minZ:-10,maxZ:10,y:8},{id:"slab_3f_east",floor:3,minX:-5,maxX:12,minZ:-10,maxZ:10,y:8},{id:"slab_3f_stair_north",floor:3,minX:-8,maxX:-5,minZ:-10,maxZ:-7.5,y:8},{id:"slab_3f_stair_south",floor:3,minX:-8,maxX:-5,minZ:1,maxZ:10,y:8}]}function qm(){return[{id:"slope_1f_to_2f",fromFloor:1,toFloor:2,minX:5,maxX:8,minZ:-7,maxZ:1,axis:"z",startCoord:1,endCoord:-7,startY:0,endY:4},{id:"slope_2f_to_3f",fromFloor:2,toFloor:3,minX:-8,maxX:-5,minZ:-7,maxZ:1,axis:"z",startCoord:-7,endCoord:1,startY:4,endY:8}]}function Zm(){const s=(Ye-.02)/2,t=Ye-.02,e=Qe-.02,n=.08;return[{id:"door_1f_kitchen_lobby",name:"1F 厨房大门",floor:1,room:"1F 厨房",hingePos:{x:-4,y:0,z:6-s},centerPos:{x:-4,y:1.25,z:6},colliderId:"col_door_1f_kitchen_lobby",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_1f_kitchen_storage",name:"1F 储藏室门",floor:1,room:"1F 储藏室",hingePos:{x:-8-s,y:0,z:-2},centerPos:{x:-8,y:1.25,z:-2},colliderId:"col_door_1f_kitchen_storage",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_1f_storage_north",name:"1F 北回廊侧门",floor:1,room:"1F 储藏室",hingePos:{x:-4,y:0,z:-6-s},centerPos:{x:-4,y:1.25,z:-6},colliderId:"col_door_1f_storage_north",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bedroom_west",name:"2F 卧室西门",floor:2,room:"2F 主卧室",hingePos:{x:-10-s,y:4,z:1},centerPos:{x:-10,y:5.25,z:1},colliderId:"col_door_2f_bedroom_west",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bedroom_hall",name:"2F 卧室厅门",floor:2,room:"2F 主卧室",hingePos:{x:-4,y:4,z:5.5-s},centerPos:{x:-4,y:5.25,z:5.5},colliderId:"col_door_2f_bedroom_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_study_hall",name:"2F 书房大门",floor:2,room:"2F 书房",hingePos:{x:4,y:4,z:6-s},centerPos:{x:4,y:5.25,z:6},colliderId:"col_door_2f_study_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bath_study",name:"2F 浴室书房连门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:2},centerPos:{x:10,y:5.25,z:2},colliderId:"col_door_2f_bath_study",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bath_north",name:"2F 浴室北门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:-5},centerPos:{x:10,y:5.25,z:-5},colliderId:"col_door_2f_bath_north",closedYaw:0,openYaw:1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_3f_elec_west",name:"3F 配电室西门",floor:3,room:"3F 配电室",hingePos:{x:3,y:8,z:-4.5-s},centerPos:{x:3,y:9.25,z:-4.5},colliderId:"col_door_3f_elec_west",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_3f_elec_south",name:"3F 配电室南门",floor:3,room:"3F 配电室",hingePos:{x:7.5-s,y:8,z:1},centerPos:{x:7.5,y:9.25,z:1},colliderId:"col_door_3f_elec_south",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"}]}function $m(){return[{id:"drawer_2f_bedroom_dresser",name:"卧室五斗柜抽屉",floor:2,room:"2F 主卧室",cabinetBox:{minX:-6.15,maxX:-4.65,minY:4,maxY:5.05,minZ:8.8,maxZ:9.8},drawerSize:{width:1.24,height:.24,depth:.72},closedPos:{x:-5.4,y:4.82,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:-5.4,y:4.79,z:9.2},itemAnchorOpen:{x:-5.4,y:4.79,z:8.68}},{id:"drawer_2f_study_desk",name:"书房书桌抽屉",floor:2,room:"2F 书房",cabinetBox:{minX:5.3,maxX:7.1,minY:4,maxY:4.98,minZ:8.8,maxZ:9.8},drawerSize:{width:1.12,height:.22,depth:.72},closedPos:{x:6.2,y:4.76,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:6.2,y:4.74,z:9.2},itemAnchorOpen:{x:6.2,y:4.74,z:8.68}}]}function jm(){return[{id:"hide_1f_wardrobe_hall",name:"1F 大厅木衣柜",type:"wardrobe",floor:1,room:"1F 中央大厅",anchorPos:{x:3.85,y:1.15,z:-1.5},insidePos:{x:4.25,y:0,z:-1.5},lookYaw:Math.PI/2,exitPos:{x:3.1,y:0,z:-1.5},wardrobeCenter:{x:4.35,y:0,z:-1.5},wardrobeRotY:-Math.PI/2},{id:"hide_1f_wardrobe_storage",name:"1F 储藏室旧衣柜",type:"wardrobe",floor:1,room:"1F 储藏室",anchorPos:{x:-10.77,y:1.15,z:-6},insidePos:{x:-11.15,y:0,z:-6},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:0,z:-6},wardrobeCenter:{x:-11.27,y:0,z:-6},wardrobeRotY:Math.PI/2},{id:"hide_1f_table_kitchen",name:"1F 厨房重木餐桌下",type:"under_furniture",floor:1,room:"1F 厨房",anchorPos:{x:-8,y:.65,z:4.5},insidePos:{x:-8,y:0,z:4.5},lookYaw:0,exitPos:{x:-5.6,y:0,z:4.5},zone:{minX:-9.3,maxX:-6.7,minZ:3.7,maxZ:5.3},furnitureBox:{minX:-9.5,maxX:-6.5,minY:1.15,maxY:1.42,minZ:3.5,maxZ:5.5}},{id:"hide_2f_bed_bedroom",name:"2F 主卧室木床下",type:"under_furniture",floor:2,room:"2F 主卧室",anchorPos:{x:-8.5,y:4.65,z:7.5},insidePos:{x:-8.5,y:4,z:7.5},lookYaw:0,exitPos:{x:-8.5,y:4,z:5.4},zone:{minX:-9.8,maxX:-7.2,minZ:6.5,maxZ:8.5},furnitureBox:{minX:-10.1,maxX:-6.9,minY:5.16,maxY:5.65,minZ:6.3,maxZ:8.7}},{id:"hide_2f_wardrobe_bedroom",name:"2F 卧室老衣柜",type:"wardrobe",floor:2,room:"2F 主卧室",anchorPos:{x:-10.77,y:5.15,z:4.2},insidePos:{x:-11.15,y:4,z:4.2},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:4,z:4.2},wardrobeCenter:{x:-11.27,y:4,z:4.2},wardrobeRotY:Math.PI/2},{id:"hide_2f_wardrobe_gallery",name:"2F 回廊立柜",type:"wardrobe",floor:2,room:"2F 中央回廊",anchorPos:{x:0,y:5.15,z:8.78},insidePos:{x:0,y:4,z:9.18},lookYaw:0,exitPos:{x:0,y:4,z:7.7},wardrobeCenter:{x:0,y:4,z:9.28},wardrobeRotY:Math.PI},{id:"hide_3f_wardrobe_junk",name:"3F 阁楼旧木柜",type:"wardrobe",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-10.77,y:9.15,z:-3},insidePos:{x:-11.15,y:8,z:-3},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:8,z:-3},wardrobeCenter:{x:-11.27,y:8,z:-3},wardrobeRotY:Math.PI/2},{id:"hide_3f_table_attic",name:"3F 阁楼长木桌下",type:"under_furniture",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-1,y:8.65,z:6.5},insidePos:{x:-1,y:8,z:6.5},lookYaw:0,exitPos:{x:-1,y:8,z:4.6},zone:{minX:-2.4,maxX:.4,minZ:5.7,maxZ:7.3},furnitureBox:{minX:-2.6,maxX:.6,minY:9.16,maxY:9.45,minZ:5.5,maxZ:7.5}}]}function Km(s){const t=s.find(n=>n.id==="drawer_2f_bedroom_dresser"),e=s.find(n=>n.id==="drawer_2f_study_desk");return[{id:"spawn_crowbar_kitchen_counter",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-10.8,y:.95,z:7.2}},{id:"spawn_crowbar_kitchen_shelf",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-5.2,y:.95,z:8.2}},{id:"spawn_crowbar_storage_crate",floor:1,room:"1F 储藏室",allowedItems:["crowbar"],position:{x:-10.5,y:.95,z:-8.5}},{id:"spawn_fuse_bedroom_dresser",floor:2,room:"2F 主卧室",allowedItems:["fuse"],position:{...t.itemAnchorClosed},drawerId:t.id},{id:"spawn_fuse_study_desk",floor:2,room:"2F 书房",allowedItems:["fuse"],position:{...e.itemAnchorClosed},drawerId:e.id},{id:"spawn_fuse_bath_vanity",floor:2,room:"2F 浴室",allowedItems:["fuse"],position:{x:11.2,y:4.95,z:-1.5}},{id:"spawn_cutters_bench_1",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:4}},{id:"spawn_cutters_bench_2",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:8.2}},{id:"spawn_cutters_shelf",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:5.5,y:8.95,z:8.5}},{id:"spawn_exit_key_crate",floor:2,room:"2F 书房",allowedItems:["exit_key"],position:{x:9.5,y:4.55,z:7.8},requiresCrateOpen:!0}]}function Qm(){return[{id:"wp_1f_foyer",floor:1,room:"1F 大门前厅",x:0,y:0,z:6.4,neighbors:["wp_1f_south_west","wp_1f_hall_center","wp_1f_south_stair"]},{id:"wp_1f_south_west",floor:1,room:"1F 大门前厅",x:-2,y:0,z:6,neighbors:["wp_1f_foyer","wp_1f_door_kitchen_lobby","wp_1f_hall_center"]},{id:"wp_1f_south_stair",floor:1,room:"1F 大门前厅",x:5,y:0,z:5.2,neighbors:["wp_1f_foyer","wp_1f_stair_entry","wp_1f_south_east"]},{id:"wp_1f_hall_center",floor:1,room:"1F 中央大厅",x:.5,y:0,z:2.2,neighbors:["wp_1f_foyer","wp_1f_south_west","wp_1f_stair_entry","wp_1f_hall_west","wp_1f_hall_wardrobe"]},{id:"wp_1f_hall_west",floor:1,room:"1F 中央大厅",x:-1.8,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_wardrobe","wp_1f_north_west_hall"]},{id:"wp_1f_hall_wardrobe",floor:1,room:"1F 中央大厅",x:2.2,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_west","wp_1f_north_mid"]},{id:"wp_1f_north_west_hall",floor:1,room:"1F 北回廊",x:-1.8,y:0,z:-6,neighbors:["wp_1f_hall_west","wp_1f_door_storage_north","wp_1f_north_mid"]},{id:"wp_1f_north_mid",floor:1,room:"1F 北回廊",x:1.8,y:0,z:-8.3,neighbors:["wp_1f_north_west_hall","wp_1f_hall_wardrobe","wp_1f_north_east"]},{id:"wp_1f_north_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-8.3,neighbors:["wp_1f_north_mid","wp_1f_east_mid"]},{id:"wp_1f_east_mid",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-2,neighbors:["wp_1f_north_east","wp_1f_south_east"]},{id:"wp_1f_south_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:4.5,neighbors:["wp_1f_east_mid","wp_1f_south_stair","wp_1f_stair_entry"]},{id:"wp_1f_door_kitchen_lobby",floor:1,room:"1F 厨房",x:-4,y:0,z:6,doorId:"door_1f_kitchen_lobby",neighbors:["wp_1f_south_west","wp_1f_kitchen_se"]},{id:"wp_1f_kitchen_se",floor:1,room:"1F 厨房",x:-5.4,y:0,z:6,neighbors:["wp_1f_door_kitchen_lobby","wp_1f_kitchen_ne"]},{id:"wp_1f_kitchen_ne",floor:1,room:"1F 厨房",x:-5.4,y:0,z:1.2,neighbors:["wp_1f_kitchen_se","wp_1f_kitchen_north","wp_1f_kitchen_nw"]},{id:"wp_1f_kitchen_nw",floor:1,room:"1F 厨房",x:-10,y:0,z:1.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_north"]},{id:"wp_1f_kitchen_north",floor:1,room:"1F 厨房",x:-8,y:0,z:.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_nw","wp_1f_door_kitchen_storage"]},{id:"wp_1f_door_kitchen_storage",floor:1,room:"1F 储藏室",x:-8,y:0,z:-2,doorId:"door_1f_kitchen_storage",neighbors:["wp_1f_kitchen_north","wp_1f_storage_south"]},{id:"wp_1f_storage_south",floor:1,room:"1F 储藏室",x:-8,y:0,z:-3.6,neighbors:["wp_1f_door_kitchen_storage","wp_1f_storage_center"]},{id:"wp_1f_storage_center",floor:1,room:"1F 储藏室",x:-8,y:0,z:-6,neighbors:["wp_1f_storage_south","wp_1f_door_storage_north"]},{id:"wp_1f_door_storage_north",floor:1,room:"1F 储藏室",x:-4,y:0,z:-6,doorId:"door_1f_storage_north",neighbors:["wp_1f_storage_center","wp_1f_north_west_hall"]},{id:"wp_1f_stair_entry",floor:1,room:"1F 中央大厅",x:6.5,y:0,z:2.2,neighbors:["wp_1f_hall_center","wp_1f_south_stair","wp_1f_south_east","wp_1f_stair_bot"]},{id:"wp_1f_stair_bot",floor:1,room:"1F-2F 主楼梯",x:6.5,y:0,z:1,isStair:!0,neighbors:["wp_1f_stair_entry","wp_1f_stair_mid"]},{id:"wp_1f_stair_mid",floor:2,room:"1F-2F 主楼梯",x:6.5,y:2,z:-3,isStair:!0,neighbors:["wp_1f_stair_bot","wp_2f_stair_top"]},{id:"wp_2f_stair_top",floor:2,room:"1F-2F 主楼梯",x:6.5,y:4,z:-7,isStair:!0,neighbors:["wp_1f_stair_mid","wp_2f_ne_landing"]},{id:"wp_2f_ne_landing",floor:2,room:"2F 北回廊",x:6.5,y:4,z:-8.5,neighbors:["wp_2f_stair_top","wp_2f_ne_corner","wp_2f_north_center"]},{id:"wp_2f_ne_corner",floor:2,room:"2F 北回廊",x:10,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_ne_bath_approach"]},{id:"wp_2f_ne_bath_approach",floor:2,room:"2F 北回廊",x:10,y:4,z:-6.6,neighbors:["wp_2f_ne_corner","wp_2f_door_bath_north"]},{id:"wp_2f_north_center",floor:2,room:"2F 北回廊",x:1,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_nw_stair_entry","wp_2f_gallery_north"]},{id:"wp_2f_nw_stair_entry",floor:2,room:"2F 北回廊",x:-6.5,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_north_center","wp_2f_nw_corner","wp_2f_stair_bot"]},{id:"wp_2f_nw_corner",floor:2,room:"2F 北回廊",x:-10,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_west_corr_mid"]},{id:"wp_2f_west_corr_mid",floor:2,room:"2F 西走廊",x:-10,y:4,z:-3,neighbors:["wp_2f_nw_corner","wp_2f_west_corr_south"]},{id:"wp_2f_west_corr_south",floor:2,room:"2F 西走廊",x:-10,y:4,z:-.5,neighbors:["wp_2f_west_corr_mid","wp_2f_door_bedroom_west"]},{id:"wp_2f_gallery_north",floor:2,room:"2F 中央回廊",x:1,y:4,z:-5,neighbors:["wp_2f_north_center","wp_2f_gallery_center"]},{id:"wp_2f_gallery_center",floor:2,room:"2F 中央回廊",x:0,y:4,z:-1.5,neighbors:["wp_2f_gallery_north","wp_2f_south_hall_north"]},{id:"wp_2f_south_hall_north",floor:2,room:"2F 中央回廊",x:0,y:4,z:2.8,neighbors:["wp_2f_gallery_center","wp_2f_south_hall_mid","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_mid",floor:2,room:"2F 中央回廊",x:0,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_west",floor:2,room:"2F 中央回廊",x:-2.2,y:4,z:5.5,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_bedroom_hall"]},{id:"wp_2f_south_hall_east",floor:2,room:"2F 中央回廊",x:2.2,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_study_hall"]},{id:"wp_2f_door_bedroom_west",floor:2,room:"2F 主卧室",x:-10,y:4,z:1,doorId:"door_2f_bedroom_west",neighbors:["wp_2f_west_corr_south","wp_2f_bedroom_nw"]},{id:"wp_2f_bedroom_nw",floor:2,room:"2F 主卧室",x:-10,y:4,z:2.5,neighbors:["wp_2f_door_bedroom_west","wp_2f_bedroom_center"]},{id:"wp_2f_bedroom_center",floor:2,room:"2F 主卧室",x:-7.5,y:4,z:4.2,neighbors:["wp_2f_bedroom_nw","wp_2f_bedroom_east"]},{id:"wp_2f_bedroom_east",floor:2,room:"2F 主卧室",x:-5.6,y:4,z:5.5,neighbors:["wp_2f_bedroom_center","wp_2f_door_bedroom_hall"]},{id:"wp_2f_door_bedroom_hall",floor:2,room:"2F 主卧室",x:-4,y:4,z:5.5,doorId:"door_2f_bedroom_hall",neighbors:["wp_2f_bedroom_east","wp_2f_south_hall_west"]},{id:"wp_2f_door_bath_north",floor:2,room:"2F 浴室",x:10,y:4,z:-5,doorId:"door_2f_bath_north",neighbors:["wp_2f_ne_bath_approach","wp_2f_bath_center"]},{id:"wp_2f_bath_center",floor:2,room:"2F 浴室",x:9.95,y:4,z:-1.5,neighbors:["wp_2f_door_bath_north","wp_2f_door_bath_study"]},{id:"wp_2f_door_bath_study",floor:2,room:"2F 浴室",x:10,y:4,z:2,doorId:"door_2f_bath_study",neighbors:["wp_2f_bath_center","wp_2f_study_ne"]},{id:"wp_2f_study_ne",floor:2,room:"2F 书房",x:10,y:4,z:4,neighbors:["wp_2f_door_bath_study","wp_2f_study_center"]},{id:"wp_2f_study_center",floor:2,room:"2F 书房",x:7,y:4,z:6,neighbors:["wp_2f_study_ne","wp_2f_door_study_hall"]},{id:"wp_2f_door_study_hall",floor:2,room:"2F 书房",x:4,y:4,z:6,doorId:"door_2f_study_hall",neighbors:["wp_2f_study_center","wp_2f_south_hall_east"]},{id:"wp_2f_stair_bot",floor:2,room:"2F-3F 阁楼楼梯",x:-6.5,y:4,z:-7,isStair:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_stair_mid"]},{id:"wp_2f_stair_mid",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:6,z:-3,isStair:!0,neighbors:["wp_2f_stair_bot","wp_3f_stair_top"]},{id:"wp_3f_stair_top",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:8,z:1,isStair:!0,neighbors:["wp_2f_stair_mid","wp_3f_sw_landing"]},{id:"wp_3f_sw_landing",floor:3,room:"3F 楼梯平台",x:-6.5,y:8,z:2.8,neighbors:["wp_3f_stair_top","wp_3f_west_south","wp_3f_junk_center","wp_3f_junk_sw"]},{id:"wp_3f_west_south",floor:3,room:"3F 楼梯平台",x:-9.4,y:8,z:2.8,neighbors:["wp_3f_sw_landing","wp_3f_west_mid"]},{id:"wp_3f_west_mid",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-3,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_south","wp_3f_nw_corner"]},{id:"wp_3f_nw_corner",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_mid","wp_3f_north_mid"]},{id:"wp_3f_north_mid",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_nw_corner","wp_3f_junk_north"]},{id:"wp_3f_junk_north",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-4.5,neighbors:["wp_3f_north_mid","wp_3f_junk_center","wp_3f_door_elec_west"]},{id:"wp_3f_junk_center",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:2.8,neighbors:["wp_3f_junk_north","wp_3f_sw_landing","wp_3f_junk_sw","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_sw",floor:3,room:"3F 楼梯平台",x:-4,y:8,z:5.5,neighbors:["wp_3f_sw_landing","wp_3f_junk_center","wp_3f_junk_south_west"]},{id:"wp_3f_junk_south_west",floor:3,room:"3F 阁楼杂物间",x:-4,y:8,z:8.7,neighbors:["wp_3f_junk_sw","wp_3f_junk_south_east"]},{id:"wp_3f_junk_south_east",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:8.7,neighbors:["wp_3f_junk_south_west","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_east_arch",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:5.5,neighbors:["wp_3f_junk_center","wp_3f_junk_south_east","wp_3f_arch_attic"]},{id:"wp_3f_arch_attic",floor:3,room:"3F 阁楼工具区",x:3,y:8,z:5.5,neighbors:["wp_3f_junk_east_arch","wp_3f_attic_west"]},{id:"wp_3f_door_elec_west",floor:3,room:"3F 配电室",x:3,y:8,z:-4.5,doorId:"door_3f_elec_west",neighbors:["wp_3f_junk_north","wp_3f_elec_center"]},{id:"wp_3f_elec_center",floor:3,room:"3F 配电室",x:7.5,y:8,z:-4.5,stalkerSpawnCandidate:!0,neighbors:["wp_3f_door_elec_west","wp_3f_elec_breaker","wp_3f_door_elec_south"]},{id:"wp_3f_elec_breaker",floor:3,room:"3F 配电室",x:7.8,y:8,z:-8,neighbors:["wp_3f_elec_center"]},{id:"wp_3f_door_elec_south",floor:3,room:"3F 配电室",x:7.5,y:8,z:1,doorId:"door_3f_elec_south",neighbors:["wp_3f_elec_center","wp_3f_attic_north"]},{id:"wp_3f_attic_north",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:3.5,neighbors:["wp_3f_door_elec_south","wp_3f_attic_center","wp_3f_attic_west"]},{id:"wp_3f_attic_center",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:5.8,neighbors:["wp_3f_attic_north","wp_3f_attic_west"]},{id:"wp_3f_attic_west",floor:3,room:"3F 阁楼工具区",x:4.6,y:8,z:5.5,neighbors:["wp_3f_arch_attic","wp_3f_attic_north","wp_3f_attic_center"]}]}function Ic(){const s=Ym(),t=qm(),e=Zm(),n=$m(),i=jm(),o=Km(n),a=Qm(),r=[],c=[],l=[],h=[],u=(f,M,x,v,T,A,E,C,w)=>{r.push({id:f,minX:M,maxX:x,minY:v,maxY:T,minZ:A,maxZ:E,material:C}),l.push({id:`col_${f}`,minX:M,maxX:x,minY:v,maxY:w??T,minZ:A,maxZ:E,blocksVision:!0,enabled:!0,tag:"wall"})},d=(f,M,x,v,T,A,E,C,w,y)=>{const P=M-ge,N=M+ge,k=E-C/2,H=E+C/2;k>x+.02&&u(`${f}_left`,x,k,T,A,P,N,y),v>H+.02&&u(`${f}_right`,H,v,T,A,P,N,y),A>T+w+.02&&u(`${f}_transom`,k,H,T+w,A,P,N,y)},p=(f,M,x,v,T,A,E,C,w,y)=>{const P=M-ge,N=M+ge,k=E-C/2,H=E+C/2;k>x+.02&&u(`${f}_north`,P,N,T,A,x,k,y),v>H+.02&&u(`${f}_south`,P,N,T,A,H,v,y),A>T+w+.02&&u(`${f}_transom`,P,N,T+w,A,k,H,y)},_=(f,M,x,v,T,A,E)=>{c.push({id:f,minX:M,maxX:x,minY:v,maxY:T,minZ:A,maxZ:E,material:"darkOak"}),l.push({id:`col_${f}`,minX:M,maxX:x,minY:v,maxY:T,minZ:A,maxZ:E,blocksVision:!1,enabled:!0,tag:"railing"})},g=f=>{h.push(f),f.collider&&l.push({id:`col_${f.id}`,minX:f.minX,maxX:f.maxX,minY:f.minY,maxY:f.maxY,minZ:f.minZ,maxZ:f.maxZ,blocksVision:f.blocksVision,enabled:!0,tag:f.tag??"furniture"})};l.push({id:"col_outer_west",minX:-12.15,maxX:-11.85,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_east",minX:11.85,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_north",minX:-12.15,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:-9.85,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_west",minX:-12.15,maxX:-1,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_east",minX:1,maxX:12.15,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_above_exit",minX:-1,maxX:1,minY:2.78,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"});const m=[{floor:1,minY:-.2,maxY:4,mat:"wallpaper"},{floor:2,minY:4,maxY:8,mat:"wallpaper"},{floor:3,minY:8,maxY:11.8,mat:"atticWall"}];for(const f of m)r.push({id:`outer_west_f${f.floor}`,minX:-12.15,maxX:-11.85,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:10.15,material:f.mat},{id:`outer_north_f${f.floor}`,minX:-11.85,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:-9.85,material:f.mat}),f.floor===1?r.push({id:"outer_south_f1_west",minX:-11.85,maxX:-1,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat},{id:"outer_south_f1_east",minX:1,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat},{id:"outer_south_f1_header",minX:-1,maxX:1,minY:2.78,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat}):r.push({id:`outer_south_f${f.floor}`,minX:-11.85,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat}),f.floor===2?r.push({id:"outer_east_f2_north",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:-5,material:"wallpaper"},{id:"outer_east_f2_bath",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-5,maxZ:2,material:"bathroomWall"},{id:"outer_east_f2_south",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:2,maxZ:10.15,material:"wallpaper"}):r.push({id:`outer_east_f${f.floor}`,minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:10.15,material:f.mat});l.push({id:"col_slab_2f_west",minX:-12,maxX:5,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_east",minX:8,maxX:12,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_north",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:-10,maxZ:-7.4,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_south",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:1.5,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),l.push({id:"col_slab_3f_west",minX:-12,maxX:-8,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_east",minX:-5,maxX:12,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_north",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:-10,maxZ:-7.5,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_south",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:1.4,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),p("w_1f_kitchen_east",-4,-2,9.85,0,3.8,6,Ye,Qe,"wallpaper"),d("w_1f_kitchen_north",-2,-11.85,-4,0,3.8,-8,Ye,Qe,"wallpaper"),p("w_1f_storage_east",-4,-9.85,-2,0,3.8,-6,Ye,Qe,"wallpaper"),u("w_1f_stair_west",5-ge,5+ge,0,3.8,-7.12,1,"wallpaper",4),u("w_1f_stair_east",8-ge,8+ge,0,3.8,-7.12,1,"wallpaper",4),u("w_1f_stair_north",4.88,8.12,0,3.8,-7-ge,-7+ge,"wallpaper",3.55),d("w_2f_bedroom_north_west",1,-11.85,-8,4,7.8,-10,Ye,Qe,"wallpaper"),u("w_2f_stair_south",-8,-5,4,7.8,1-ge,1+ge,"wallpaper",7.55),u("w_2f_bedroom_north_east",-5,-4,4,7.8,1-ge,1+ge,"wallpaper"),u("w_2f_stair_west",-8-ge,-8+ge,4,7.8,-7,1.12,"wallpaper",8),u("w_2f_stair_east",-5-ge,-5+ge,4,7.8,-7,1.12,"wallpaper",8),p("w_2f_bedroom_east",-4,1,9.85,4,7.8,5.5,Ye,Qe,"wallpaper"),p("w_2f_study_west",4,2,9.85,4,7.8,6,Ye,Qe,"wallpaper"),d("w_2f_study_north",2,4,11.85,4,7.8,10,Ye,Qe,"wallpaper"),u("w_2f_bath_west",8-ge,8+ge,4,7.8,-5.12,2,"bathroomWall"),d("w_2f_bath_north",-5,8,11.85,4,7.8,10,Ye,Qe,"bathroomWall"),_("rail_2f_west",4.9,5.1,4,5.2,-7,1.6),_("rail_2f_east_north",7.9,8.1,4,5.2,-7,-5),_("rail_2f_south",4.9,8.1,4,5.2,1.4,1.6),p("w_3f_elec_west",3,-9.85,1,8,11.6,-4.5,Ye,Qe,"atticWall"),d("w_3f_elec_south",1,3,11.85,8,11.6,7.5,Ye,Qe,"atticWall"),p("w_3f_attic_west",3,1,9.85,8,11.6,5.5,2.4,2.7,"atticWall"),_("rail_3f_west",-8.1,-7.9,8,9.2,-7.6,1),_("rail_3f_east",-5.1,-4.9,8,9.2,-7.6,1),_("rail_3f_north",-8.1,-4.9,8,9.2,-7.6,-7.4);for(const f of e){const M=f.width/2,x=.08,v=f.axis==="x"?f.centerPos.x-M:f.centerPos.x-x,T=f.axis==="x"?f.centerPos.x+M:f.centerPos.x+x,A=f.axis==="z"?f.centerPos.z-M:f.centerPos.z-x,E=f.axis==="z"?f.centerPos.z+M:f.centerPos.z+x;l.push({id:f.colliderId,minX:v,maxX:T,minY:f.hingePos.y,maxY:f.hingePos.y+f.height,minZ:A,maxZ:E,blocksVision:!0,enabled:!0,tag:"door",doorId:f.id})}for(const f of i)if(f.type==="wardrobe"&&f.wardrobeCenter){const M=f.wardrobeCenter,x=Math.abs(Math.cos(f.wardrobeRotY??0))>.5,v=x?.65:.54,T=x?.54:.65;l.push({id:`col_${f.id}`,minX:M.x-v,maxX:M.x+v,minY:M.y,maxY:M.y+2.32,minZ:M.z-T,maxZ:M.z+T,blocksVision:!0,enabled:!0,tag:"wardrobe"})}else if(f.type==="under_furniture"&&f.furnitureBox){const M=f.furnitureBox,x=f.insidePos.y;l.push({id:`col_${f.id}_top`,minX:M.minX,maxX:M.maxX,minY:M.minY,maxY:M.maxY,minZ:M.minZ,maxZ:M.maxZ,blocksVision:!0,enabled:!0,tag:"furniture"});const v=.11;[{lx:M.minX+v*.6,lz:M.minZ+v*.6},{lx:M.maxX-v*.6,lz:M.minZ+v*.6},{lx:M.minX+v*.6,lz:M.maxZ-v*.6},{lx:M.maxX-v*.6,lz:M.maxZ-v*.6}].forEach((A,E)=>{l.push({id:`col_${f.id}_leg_${E}`,minX:A.lx-v/2,maxX:A.lx+v/2,minY:x,maxY:M.minY,minZ:A.lz-v/2,maxZ:A.lz+v/2,blocksVision:!1,enabled:!0,tag:"furniture"})})}for(const f of n){const M=f.cabinetBox;l.push({id:`col_${f.id}_cabinet`,minX:M.minX,maxX:M.maxX,minY:M.minY,maxY:M.maxY,minZ:M.minZ,maxZ:M.maxZ,blocksVision:!1,enabled:!0,tag:"furniture"})}return l.push({id:"col_sealed_crate",minX:8.9,maxX:10.1,minY:4,maxY:4.95,minZ:7.25,maxZ:8.35,blocksVision:!1,enabled:!0,tag:"crate"},{id:"col_exit_door",minX:-1.1,maxX:1.1,minY:0,maxY:2.85,minZ:9.6,maxZ:9.95,blocksVision:!0,enabled:!0,tag:"exit"}),g({id:"prop_1f_kitchen_counter",minX:-11.82,maxX:-10.52,minY:0,maxY:.9,minZ:5.5,maxZ:9.2,material:"darkOak",collider:!0,blocksVision:!1}),g({id:"prop_1f_kitchen_shelf",minX:-5.85,maxX:-4.55,minY:0,maxY:.9,minZ:7.8,maxZ:9.65,material:"darkOak",collider:!0,blocksVision:!1}),g({id:"prop_1f_storage_crate",minX:-11.15,maxX:-9.85,minY:0,maxY:.9,minZ:-9.15,maxZ:-7.85,material:"crateWood",collider:!0,blocksVision:!1}),g({id:"prop_1f_storage_rack",minX:-7.8,maxX:-5.2,minY:0,maxY:2.05,minZ:-9.8,maxZ:-8.9,material:"crateWood",collider:!0,blocksVision:!0}),g({id:"prop_1f_grandfather_clock",minX:-.4,maxX:.4,minY:0,maxY:2.55,minZ:-9.82,maxZ:-9.22,material:"darkOak",collider:!0,blocksVision:!0}),g({id:"prop_1f_east_console",minX:11,maxX:11.82,minY:0,maxY:.92,minZ:-3.2,maxZ:-.8,material:"darkOak",collider:!0,blocksVision:!1}),g({id:"prop_2f_bath_vanity",minX:10.85,maxX:11.82,minY:4,maxY:4.9,minZ:-2.5,maxZ:-.5,material:"porcelain",collider:!0,blocksVision:!1}),g({id:"prop_2f_bath_tub",minX:8.15,maxX:8.98,minY:4,maxY:4.68,minZ:-3.2,maxZ:-1,material:"porcelain",collider:!0,blocksVision:!1}),g({id:"prop_2f_study_bookshelf",minX:11.15,maxX:11.82,minY:4,maxY:6.45,minZ:3.4,maxZ:6.4,material:"darkOak",collider:!0,blocksVision:!0}),g({id:"prop_3f_elec_transformer",minX:10.75,maxX:11.82,minY:8,maxY:10.1,minZ:-8.2,maxZ:-5.4,material:"rustedIron",collider:!0,blocksVision:!0}),g({id:"prop_3f_workbench_1",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:2.8,maxZ:5.2,material:"crateWood",collider:!0,blocksVision:!1}),g({id:"prop_3f_workbench_2",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:7,maxZ:9.4,material:"crateWood",collider:!0,blocksVision:!1}),g({id:"prop_3f_tool_shelf",minX:4.7,maxX:6.3,minY:8,maxY:8.9,minZ:8,maxZ:9.6,material:"darkOak",collider:!0,blocksVision:!1}),g({id:"prop_3f_junk_crate_sw_1",minX:-11.8,maxX:-10.2,minY:8,maxY:9.15,minZ:7.8,maxZ:9.65,material:"crateWood",collider:!0,blocksVision:!1}),g({id:"prop_3f_junk_crate_sw_2",minX:-11.6,maxX:-10.5,minY:9.15,maxY:10.05,minZ:8.2,maxZ:9.3,material:"crateWood",collider:!0,blocksVision:!0}),{floorSlabs:s,slopes:t,staticColliders:l,doors:e,drawers:n,hideSpots:i,itemSpawns:o,waypoints:a,wallMeshes:r,railingMeshes:c,propBoxes:h,exitDoorPos:{x:0,y:0,z:9.82},breakerBoxPos:{x:8,y:9.45,z:-9.62},sealedCratePos:{x:9.5,y:4,z:7.8},sealedCrateKeyAnchor:{x:9.5,y:4.55,z:7.8}}}const Vn=Ic();Vn.floorSlabs;Vn.slopes;Vn.staticColliders;Vn.doors;Vn.drawers;Vn.hideSpots;Vn.itemSpawns;Vn.waypoints;function En(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function An(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("Failed to obtain 2D canvas context for procedural texture generation");return[e,n]}function Rn(s){const t=new th(s);return t.wrapS=Zi,t.wrapT=Zi,t.colorSpace=Ge,t.anisotropy=4,t.needsUpdate=!0,t}function Ie(s,t,e,n,i,o,a){for(let r=0;r<i;r++){const c=n()*t,l=n()*e,h=16+n()*68,u=(.25+n()*.75)*a,d=s.createRadialGradient(c,l,h*.1,c,l,h);d.addColorStop(0,`rgba(${o}, ${u.toFixed(3)})`),d.addColorStop(1,`rgba(${o}, 0)`),s.fillStyle=d,s.beginPath(),s.arc(c,l,h,0,Math.PI*2),s.fill()}}function Jm(){const[t,e]=An(512,512),n=En(104729);e.fillStyle="#3e2c20",e.fillRect(0,0,512,512);const i=8,o=512/i;for(let a=0;a<i;a++){const r=a*o,c=Math.floor((a*163+71)%512),l=[{x:0,w:c},{x:c,w:512-c}];for(const h of l){if(h.w<=0)continue;const u=Math.floor(n()*20)-10,d=78+u,p=55+Math.floor(u*.75),_=39+Math.floor(u*.55);e.fillStyle=`rgb(${d},${p},${_})`,e.fillRect(h.x,r+1,h.w,o-2);for(let g=0;g<26;g++){const m=r+2+n()*(o-4),f=n()>.35;e.strokeStyle=f?`rgba(26, 16, 10, ${(.14+n()*.22).toFixed(2)})`:`rgba(134, 100, 68, ${(.1+n()*.16).toFixed(2)})`,e.lineWidth=.8+n()*1.6,e.beginPath(),e.moveTo(h.x,m),e.bezierCurveTo(h.x+h.w*.33,m+(n()-.5)*4,h.x+h.w*.66,m+(n()-.5)*4,h.x+h.w,m),e.stroke()}if(n()>.62&&h.w>48){const g=h.x+20+n()*(h.w-40),m=r+12+n()*(o-24);e.fillStyle="rgba(22, 14, 9, 0.68)",e.beginPath(),e.ellipse(g,m,5+n()*5,2.5+n()*2.5,(n()-.5)*.3,0,Math.PI*2),e.fill()}}e.fillStyle="#1c120b",e.fillRect(0,r,512,2.5),e.fillStyle="#1a110a",e.fillRect(c-1,r,2.5,o);for(const h of[r+11,r+o-11])e.fillStyle="#291f18",e.beginPath(),e.arc((c+7)%512,h,2.2,0,Math.PI*2),e.arc((c-7+512)%512,h,2.2,0,Math.PI*2),e.fill()}return Ie(e,512,512,n,18,"18, 14, 10",.3),Ie(e,512,512,n,8,"48, 52, 32",.16),Rn(t)}function t0(){const[t,e]=An(512,512),n=En(223007);e.fillStyle="#535346",e.fillRect(0,0,512,512);const i=32;for(let a=0;a<512;a+=i){e.fillStyle=a/i%2===0?"rgba(64, 72, 58, 0.78)":"rgba(88, 84, 67, 0.72)",e.fillRect(a,0,i,512),e.strokeStyle="rgba(42, 45, 34, 0.42)",e.lineWidth=1.4;for(let r=16;r<512;r+=64){const c=a+i*.5;e.beginPath(),e.moveTo(c,r-14),e.lineTo(c+8,r),e.lineTo(c,r+14),e.lineTo(c-8,r),e.closePath(),e.stroke()}}for(let a=0;a<11;a++){const r=n()*472,c=n()*422,l=14+n()*34,h=42+n()*115;e.fillStyle="#363029",e.beginPath(),e.moveTo(r,c),e.lineTo(r+l,c+8),e.lineTo(r+l*.78,c+h),e.lineTo(r+3,c+h-12),e.closePath(),e.fill(),e.strokeStyle="rgba(154, 144, 124, 0.50)",e.lineWidth=2,e.beginPath(),e.moveTo(r+l,c+8),e.lineTo(r+l*.78,c+h),e.stroke()}for(let a=0;a<28;a++){const r=n()*512,c=n()*512*.5,l=60+n()*190,h=e.createLinearGradient(r,c,r,c+l);h.addColorStop(0,"rgba(26, 23, 18, 0.30)"),h.addColorStop(1,"rgba(26, 23, 18, 0)"),e.fillStyle=h,e.fillRect(r,c,2+n()*5,l)}const o=e.createLinearGradient(0,512*.72,0,512);return o.addColorStop(0,"rgba(24, 20, 15, 0)"),o.addColorStop(1,"rgba(24, 20, 15, 0.44)"),e.fillStyle=o,e.fillRect(0,512*.72,512,512*.28),Ie(e,512,512,n,20,"28, 30, 22",.26),Rn(t)}function e0(){const[t,e]=An(256,256),n=En(339211);e.fillStyle="#535049",e.fillRect(0,0,256,256);for(let i=0;i<1600;i++){const o=n()*256,a=n()*256,r=64+Math.floor(n()*38);e.fillStyle=`rgba(${r}, ${r-2}, ${r-5}, 0.25)`,e.fillRect(o,a,2,2)}Ie(e,256,256,n,14,"46, 38, 28",.32),Ie(e,256,256,n,8,"24, 25, 22",.26),e.strokeStyle="rgba(24, 21, 18, 0.60)",e.lineWidth=1.2;for(let i=0;i<8;i++){let o=n()*256,a=n()*256;e.beginPath(),e.moveTo(o,a);for(let r=0;r<6;r++)o+=(n()-.5)*38,a+=(n()-.5)*38,e.lineTo(o,a);e.stroke()}return Rn(t)}function n0(){const[t,e]=An(256,256),n=En(448813);e.fillStyle="#3f4347",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=16)e.fillStyle="rgba(18, 21, 24, 0.36)",e.fillRect(0,i,256,3),e.fillStyle="rgba(128, 136, 144, 0.22)",e.fillRect(0,i+3,256,2);Ie(e,256,256,n,22,"138, 66, 32",.46),Ie(e,256,256,n,16,"92, 44, 24",.4),Ie(e,256,256,n,12,"28, 31, 34",.3),e.strokeStyle="rgba(180, 186, 192, 0.28)",e.lineWidth=1;for(let i=0;i<24;i++){const o=n()*256,a=n()*256;e.beginPath(),e.moveTo(o,a),e.lineTo(o+(n()-.5)*44,a+(n()-.5)*14),e.stroke()}for(let i=16;i<256;i+=48)for(let o=16;o<256;o+=64)e.fillStyle="#24282c",e.beginPath(),e.arc(i,o,3.2,0,Math.PI*2),e.fill(),e.fillStyle="rgba(168, 118, 82, 0.52)",e.beginPath(),e.arc(i-.8,o-.8,1.4,0,Math.PI*2),e.fill();return Rn(t)}function i0(){const[t,e]=An(256,256),n=En(559103);e.fillStyle="#472d1f",e.fillRect(0,0,256,256);for(let i=0;i<120;i++){const o=n()*256;e.strokeStyle=n()>.3?`rgba(30, 18, 11, ${(.18+n()*.24).toFixed(2)})`:`rgba(116, 78, 50, ${(.12+n()*.18).toFixed(2)})`,e.lineWidth=1+n()*2.2,e.beginPath(),e.moveTo(o,0),e.bezierCurveTo(o+(n()-.5)*8,256*.33,o+(n()-.5)*8,256*.66,o,256),e.stroke()}return e.strokeStyle="rgba(26, 15, 9, 0.50)",e.lineWidth=4,e.strokeRect(10,10,236,236),e.strokeStyle="rgba(130, 90, 60, 0.28)",e.lineWidth=1.5,e.strokeRect(14,14,228,228),Ie(e,256,256,n,10,"22, 14, 9",.24),Rn(t)}function s0(){const[t,e]=An(256,256),n=En(662381);e.fillStyle="#242724",e.fillRect(0,0,256,256);const i=8,o=256/i;for(let a=0;a<i;a++)for(let r=0;r<i;r++){const c=a*o+1.5,l=r*o+1.5,h=o-3,u=o-3,d=Math.floor(n()*18)-9,p=104+d,_=112+d,g=108+d;e.fillStyle=`rgb(${p},${_},${g})`,e.fillRect(c,l,h,u),e.strokeStyle="rgba(165, 175, 170, 0.18)",e.lineWidth=1,e.strokeRect(c+.5,l+.5,h-1,u-1),n()>.78&&(e.strokeStyle="rgba(24, 24, 22, 0.72)",e.lineWidth=1.2,e.beginPath(),e.moveTo(c+n()*h,l),e.lineTo(c+h*.5,l+u*.55),e.lineTo(c+n()*h,l+u),e.stroke())}return Ie(e,256,256,n,16,"36, 46, 32",.34),Ie(e,256,256,n,10,"88, 52, 26",.24),Rn(t)}function o0(){const[t,e]=An(512,512),n=En(771527);e.fillStyle="#332921",e.fillRect(0,0,512,512);const i=7,o=512/i;for(let a=0;a<i;a++){const r=a*o,c=Math.floor(n()*20)-10,l=92+c,h=75+Math.floor(c*.8),u=58+Math.floor(c*.7);e.fillStyle=`rgb(${l},${h},${u})`,e.fillRect(0,r+2,512,o-4);for(let d=0;d<32;d++){const p=r+3+n()*(o-6);e.strokeStyle=n()>.4?`rgba(32, 25, 18, ${(.18+n()*.24).toFixed(2)})`:`rgba(154, 136, 112, ${(.14+n()*.16).toFixed(2)})`,e.lineWidth=1+n()*1.8,e.beginPath(),e.moveTo(0,p),e.lineTo(512,p+(n()-.5)*4),e.stroke()}e.fillStyle="#1d1711",e.fillRect(0,r,512,3.5)}return Ie(e,512,512,n,18,"124, 118, 108",.2),Ie(e,512,512,n,14,"24, 20, 15",.28),Rn(t)}function r0(){const[t,e]=An(256,256),n=En(884209);e.fillStyle="#694d31",e.fillRect(0,0,256,256);const i=5,o=256/i;for(let a=0;a<i;a++){const r=a*o,c=Math.floor(n()*16)-8;e.fillStyle=`rgb(${113+c}, ${85+c}, ${55+c})`,e.fillRect(0,r+1,256,o-2),e.fillStyle="#2c1f13",e.fillRect(0,r,256,2.5)}return e.strokeStyle="rgba(74, 53, 32, 0.70)",e.lineWidth=18,e.strokeRect(9,9,238,238),e.beginPath(),e.moveTo(14,14),e.lineTo(242,242),e.stroke(),Ie(e,256,256,n,12,"28, 21, 14",.26),Rn(t)}function a0(){const[t,e]=An(256,256),n=En(991231);e.fillStyle="#5b2025",e.fillRect(0,0,256,256),e.strokeStyle="rgba(178, 142, 76, 0.62)",e.lineWidth=6,e.strokeRect(14,6,228,244),e.strokeStyle="rgba(148, 114, 58, 0.48)",e.lineWidth=2,e.strokeRect(24,12,208,232);for(let i=0;i<1800;i++){const o=n()*256,a=n()*256;e.fillStyle=n()>.5?"rgba(126, 40, 46, 0.30)":"rgba(42, 15, 18, 0.32)",e.fillRect(o,a,2,2)}return Ie(e,256,256,n,14,"24, 12, 12",.32),Rn(t)}function c0(){const s=Jm(),t=t0(),e=e0(),n=n0(),i=i0(),o=s0(),a=o0(),r=r0(),c=a0(),l=[s,t,e,n,i,o,a,r,c];return{woodFloor:s,wallpaper:t,plasterCeiling:e,rustedIron:n,darkOak:i,bathroomTile:o,atticPlanks:a,crateWood:r,carpet:c,dispose(){for(const h of l)h.dispose()}}}function l0(s){const t=new Dt({map:s.woodFloor,roughness:.88,metalness:.05}),e=new Dt({map:s.atticPlanks,roughness:.94,metalness:.02}),n=new Dt({map:s.bathroomTile,roughness:.58,metalness:.08}),i=new Dt({map:s.wallpaper,roughness:.92,metalness:.02}),o=new Dt({map:s.atticPlanks,color:new Ut(12761256),roughness:.95,metalness:.02}),a=new Dt({map:s.bathroomTile,color:new Ut(13818582),roughness:.52,metalness:.06}),r=new Dt({map:s.plasterCeiling,roughness:.96,metalness:0}),c=new Dt({map:s.darkOak,roughness:.78,metalness:.08}),l=new Dt({map:s.rustedIron,roughness:.56,metalness:.55}),h=new Dt({map:s.crateWood,roughness:.9,metalness:.04}),u=new Dt({color:13146690,emissive:new Ut(3811856),emissiveIntensity:.35,roughness:.38,metalness:.72}),d=new Dt({map:s.carpet,roughness:.96,metalness:0}),p=new Dt({color:7892319,roughness:.94,metalness:0}),_=new Dt({color:10134172,roughness:.38,metalness:.1}),g=[t,e,n,i,o,a,r,c,l,h,u,d,p,_];return{woodFloor:t,atticFloor:e,bathroomFloor:n,wallpaper:i,atticWall:o,bathroomWall:a,plasterCeiling:r,darkOak:c,rustedIron:l,crateWood:h,brass:u,carpet:d,mattress:p,porcelain:_,dispose(){for(const m of g)m.dispose()}}}function yi(s){const t=gt(s,0,1);return t*t*(3-2*t)}function _e(s,t,e,n=2.4){const i=new Lt(s,t,e),o=i.attributes.position,a=i.attributes.normal,r=i.attributes.uv;for(let c=0;c<o.count;c++){const l=Math.abs(a.getX(c)),h=Math.abs(a.getY(c)),u=r.getX(c),d=r.getY(c);l>.5?r.setXY(c,u*e/n,d*t/n):h>.5?r.setXY(c,u*s/n,d*e/n):r.setXY(c,u*s/n,d*t/n)}return r.needsUpdate=!0,i}class h0{buckets=new Map;pushGeo(t,e){let n=this.buckets.get(t);n||(n=[],this.buckets.set(t,n)),n.push(e)}addBox(t,e,n,i,o,a,r,c=2.4){const l=n-e,h=o-i,u=r-a;if(l<=.001||h<=.001||u<=.001)return;const d=_e(l,h,u,c);d.translate((e+n)*.5,(i+o)*.5,(a+r)*.5),this.pushGeo(t,d)}addOrientedBox(t,e,n,i,o,a,r,c=0,l=0,h=0,u=2){const d=_e(e,n,i,u),p=new ue,_=new rn(c,l,h,"XYZ");p.makeRotationFromEuler(_),p.setPosition(o,a,r),d.applyMatrix4(p),this.pushGeo(t,d)}buildMeshes(t){const e=new Ct;e.name="manor_static_geometry";const n=new Set(["woodFloor","atticFloor","bathroomFloor","plasterCeiling","carpet"]);for(const[i,o]of this.buckets.entries()){if(o.length===0)continue;const a=Wm(o,!1);for(const c of o)c.dispose();if(!a)continue;a.computeBoundingSphere();const r=new it(a,t[i]);r.name=`static_${i}`,r.receiveShadow=!0,r.castShadow=!n.has(i),e.add(r)}return e}}function si(s,t){s.traverse(e=>{Object.assign(e.userData,t)})}function u0(s,t){const n=t.endCoord-t.startCoord,i=t.endY-t.startY,o=Math.abs(n)/16,a=i/16,r=Math.sign(n),c=t.minX+.14,l=t.maxX-.14,h=Math.hypot(Math.abs(n),i),u=Math.atan2(i,Math.abs(n))*-r;for(let g=0;g<16;g++){const m=t.startCoord+r*g*o,f=t.startCoord+r*(g+1)*o,M=Math.min(m,f),x=Math.max(m,f),v=t.startY+(g+.72)*a,T=Math.max(t.startY,v-.28);s.addBox("darkOak",c,l,T,v,M,x,1.6)}const d=(t.minX+t.maxX)*.5,p=(t.startY+t.endY)*.5-.16,_=(t.startCoord+t.endCoord)*.5;s.addOrientedBox("darkOak",l-c,.22,h+.12,d,p,_,u,0,0,2);for(const g of[t.minX+.19,t.maxX-.19]){s.addOrientedBox("darkOak",.12,.34,h+.15,g,p+.22,_,u,0,0,2),s.addOrientedBox("darkOak",.08,.08,h+.15,g,(t.startY+t.endY)*.5+.96,_,u,0,0,1.6);for(let m=0;m<=8;m++){const f=m/8,M=dt(t.startCoord,t.endCoord,f),x=dt(t.startY,t.endY,f);s.addBox("darkOak",g-.035,g+.035,x,x+.96,M-.035,M+.035,1.2)}}}function d0(s,t,e,n,i,o,a){const r=e-t,c=a-o,l=r>=c;s.addBox("darkOak",t,e,i-.09,i,o,a,1.8),s.addBox("darkOak",t,e,n,n+.1,o,a,1.8);const u=Math.max(2,Math.round((l?r:c)/.55)),d=(t+e)*.5,p=(o+a)*.5;for(let _=0;_<=u;_++){const g=_/u,f=_===0||_===u?.065:.03;if(l){const M=dt(t+.07,e-.07,g);s.addBox("darkOak",M-f,M+f,n+.1,i-.09,p-f,p+f,1.2)}else{const M=dt(o+.07,a-.07,g);s.addBox("darkOak",d-f,d+f,n+.1,i-.09,M-f,M+f,1.2)}}}function f0(s,t){for(const n of t.floorSlabs)n.floor===1?s.addBox("woodFloor",n.minX,n.maxX,-.2,0,n.minZ,n.maxZ,2.8):n.floor===2?(n.id==="slab_2f_east"?(s.addBox("woodFloor",8,12,3.9,4,-10,-5,2.8),s.addBox("bathroomFloor",8,12,3.9,4,-5,2,1.8),s.addBox("woodFloor",8,12,3.9,4,2,10,2.8)):s.addBox("woodFloor",n.minX,n.maxX,3.9,4,n.minZ,n.maxZ,2.8),s.addBox("plasterCeiling",n.minX,n.maxX,3.8,3.9,n.minZ,n.maxZ,3.2)):(s.addBox("atticFloor",n.minX,n.maxX,7.9,8,n.minZ,n.maxZ,2.8),s.addBox("plasterCeiling",n.minX,n.maxX,7.8,7.9,n.minZ,n.maxZ,3.2));s.addBox("plasterCeiling",-12.15,12.15,11.6,11.8,-10.15,10.15,3.2);for(let n=-9.5;n<=9.5;n+=3.8)s.addBox("darkOak",n-.1,n+.1,11.34,11.6,-9.85,9.85,2.4);for(const n of t.wallMeshes){const i=n.material==="bathroomWall"?1.8:2.6;s.addBox(n.material,n.minX,n.maxX,n.minY,n.maxY,n.minZ,n.maxZ,i)}for(const n of t.doors){const i=n.width*.5+.04,o=n.hingePos.y,a=o+n.height+.04;n.axis==="x"?(s.addBox("darkOak",n.centerPos.x-i-.06,n.centerPos.x-i,o,a,n.centerPos.z-.16,n.centerPos.z+.16,1.6),s.addBox("darkOak",n.centerPos.x+i,n.centerPos.x+i+.06,o,a,n.centerPos.z-.16,n.centerPos.z+.16,1.6),s.addBox("darkOak",n.centerPos.x-i-.06,n.centerPos.x+i+.06,a-.07,a+.03,n.centerPos.z-.16,n.centerPos.z+.16,1.6)):(s.addBox("darkOak",n.centerPos.x-.16,n.centerPos.x+.16,o,a,n.centerPos.z-i-.06,n.centerPos.z-i,1.6),s.addBox("darkOak",n.centerPos.x-.16,n.centerPos.x+.16,o,a,n.centerPos.z+i,n.centerPos.z+i+.06,1.6),s.addBox("darkOak",n.centerPos.x-.16,n.centerPos.x+.16,a-.07,a+.03,n.centerPos.z-i-.06,n.centerPos.z+i+.06,1.6))}s.addBox("darkOak",2.84,3.16,8,10.74,4.22,4.3,1.6),s.addBox("darkOak",2.84,3.16,8,10.74,6.7,6.78,1.6),s.addBox("darkOak",2.84,3.16,10.68,10.78,4.22,6.78,1.6);for(const n of t.slopes)u0(s,n);for(const n of t.railingMeshes)d0(s,n.minX,n.maxX,n.minY,n.maxY,n.minZ,n.maxZ);for(const n of t.propBoxes)s.addBox(n.material,n.minX,n.maxX,n.minY,n.maxY,n.minZ,n.maxZ,1.8);for(const n of t.drawers){const i=n.cabinetBox,o=n.closedPos.y-n.drawerSize.height*.52,a=n.closedPos.y+n.drawerSize.height*.52;s.addBox("darkOak",i.minX,i.maxX,i.minY,o,i.minZ,i.maxZ,1.6),s.addBox("darkOak",i.minX-.03,i.maxX+.03,a,i.maxY,i.minZ-.03,i.maxZ,1.6),s.addBox("darkOak",i.minX,i.maxX,o,a,i.maxZ-.08,i.maxZ,1.6);const r=n.closedPos.x-n.drawerSize.width*.52,c=n.closedPos.x+n.drawerSize.width*.52;s.addBox("darkOak",i.minX,r,o,a,i.minZ,i.maxZ-.08,1.6),s.addBox("darkOak",c,i.maxX,o,a,i.minZ,i.maxZ-.08,1.6);const l=(i.minX+i.maxX)*.5;s.addBox("brass",l-.14,l+.14,i.minY+.36,i.minY+.4,i.minZ-.03,i.minZ,.5)}s.addBox("carpet",-1.25,1.25,.002,.012,2,9.2,2.2),s.addBox("carpet",-1,1,4.002,4.012,-6.2,7.2,2.2);const e=[[-3.87,-3.82,1.45,2.55,.2,1.8],[11.8,11.85,1.5,2.6,-6.2,-4.6],[4.83,4.88,5.45,6.55,-3.5,-1.9],[-3.87,-3.82,5.45,6.55,2.2,3.6]];for(const[n,i,o,a,r,c]of e)s.addBox("darkOak",n,i,o,a,r,c,1.2);s.addBox("darkOak",11.79,11.84,5.15,6.25,-2.15,-.85,1.2),s.addBox("porcelain",11.78,11.8,5.22,6.18,-2.08,-.92,1.2)}function p0(s,t){const e=new Ct;e.name=`door_pivot_${s.id}`,e.position.set(s.hingePos.x,s.hingePos.y,s.hingePos.z),e.rotation.y=s.closedYaw;const n=new Ct;n.name=`door_mesh_${s.id}`;const i=_e(s.width,s.height,s.thickness,1.8),o=new it(i,t.darkOak);o.position.set(s.width*.5,s.height*.5,0),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const a=_e(s.width-.18,.14,s.thickness+.025,1.6);for(const u of[.35,1.25,s.height-.25]){const d=new it(a,t.darkOak);d.position.set(s.width*.5,u,0),d.castShadow=!0,d.receiveShadow=!0,n.add(d)}const r=new Lt(.06,.22,s.thickness+.03),c=new it(r,t.brass);c.position.set(s.width-.16,1.05,0),n.add(c);const l=new Ue(.042,10,8);for(const u of[-1,1]){const d=new it(l,t.brass);d.position.set(s.width-.16,1.05,u*(s.thickness*.5+.055)),n.add(d)}const h=new Lt(.06,.16,s.thickness+.03);for(const u of[.42,1.28,2.12]){const d=new it(h,t.rustedIron);d.position.set(.03,u,0),n.add(d)}return e.add(n),si(e,{interactKind:"door",doorId:s.id}),{id:s.id,name:s.name,floor:s.floor,hingePos:{...s.hingePos},centerPos:{...s.centerPos},colliderId:s.colliderId,pivot:e,mesh:n,closedYaw:s.closedYaw,openYaw:s.openYaw,isOpen:!1,openProgress:0}}function m0(s,t){const{width:e,height:n,depth:i}=s.drawerSize,o=.035,a=new Ct;a.name=`drawer_${s.id}`,a.position.set(s.closedPos.x,s.closedPos.y,s.closedPos.z);const r=(c,l,h,u,d,p,_)=>{const g=new it(new Lt(c,l,h),_);g.position.set(u,d,p),g.castShadow=!0,g.receiveShadow=!0,a.add(g)};return r(e+.04,n,o*1.3,0,0,-i*.5,t.darkOak),r(e-o*2,o,i-o,0,-n*.5+o*.5,0,t.crateWood),r(o,n-.02,i,-e*.5+o*.5,0,0,t.darkOak),r(o,n-.02,i,e*.5-o*.5,0,0,t.darkOak),r(e,n-.02,o,0,0,i*.5-o*.5,t.darkOak),r(.24,.036,.05,0,.01,-i*.5-.04,t.brass),si(a,{interactKind:"drawer",drawerId:s.id}),{id:s.id,name:s.name,floor:s.floor,room:s.room,mesh:a,closedPos:{...s.closedPos},openOffset:{...s.openOffset},isOpen:!1,openProgress:0,itemAnchorClosed:{...s.itemAnchorClosed},itemAnchorOpen:{...s.itemAnchorOpen}}}function g0(s,t){const e=new Ct;e.name=`wardrobe_${s.id}`;const n=s.wardrobeCenter??s.insidePos;e.position.set(n.x,n.y,n.z),e.rotation.y=s.wardrobeRotY??0;const i=1.28,o=2.32,a=1.04,r=.075,c=(g,m,f,M,x,v,T,A)=>{const E=new it(_e(m,f,M,1.8),A);E.position.set(x,v,T),E.castShadow=!0,E.receiveShadow=!0,g.add(E)};c(e,i,o,r,0,o*.5,-a*.5+r*.5,t.darkOak),c(e,r,o,a-r,-i*.5+r*.5,o*.5,r*.5,t.darkOak),c(e,r,o,a-r,i*.5-r*.5,o*.5,r*.5,t.darkOak),c(e,i+.08,.1,a+.06,0,o-.05,.01,t.darkOak),c(e,i+.04,.08,a+.02,0,.04,0,t.darkOak);const l=new Ct;l.name=`wardrobe_door_${s.id}`,l.position.set(-i*.5+r,0,a*.5-.04);const h=i-r*2,u=0;c(l,h,.62,.045,h*.5,.39,u,t.darkOak),c(l,h,.24,.045,h*.5,2.1,u,t.darkOak),c(l,.09,1.3,.045,.045,1.34,u,t.darkOak),c(l,.09,1.3,.045,h-.045,1.34,u,t.darkOak);const d=h*.5,p=[-.42,-.31,-.2,-.095,.095,.2,.31,.42];for(const g of p)c(l,.052,1.28,.032,d+g,1.34,u,t.darkOak);const _=new Ue(.03,8,8);for(const g of[d-.08,d+.08]){const m=new it(_,t.brass);m.position.set(g,1.12,.045),l.add(m)}return e.add(l),si(e,{interactKind:"wardrobe",hideSpotId:s.id}),{id:s.id,name:s.name,type:"wardrobe",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},mesh:e,doorPivot:l}}function _0(s,t){const e=new Ct;e.name=`hide_furniture_${s.id}`;const n=s.furnitureBox,i=s.insidePos.y,o=n.maxX-n.minX,a=n.maxY-n.minY,r=n.maxZ-n.minZ,c=(n.minX+n.maxX)*.5,l=(n.minZ+n.maxZ)*.5;if(s.id.includes("bed")){const m=new it(_e(o,.16,r,1.8),t.darkOak);m.position.set(c,n.minY+.16*.5,l),m.castShadow=!0,m.receiveShadow=!0,e.add(m);const f=Math.max(.18,a-.16),M=new it(_e(o-.12,f,r-.12,1.8),t.mattress);M.position.set(c,n.minY+.16+f*.5,l),M.castShadow=!0,M.receiveShadow=!0,e.add(M);const x=new it(_e(o,1.15,.12,1.8),t.darkOak);x.position.set(c,n.minY+.575,n.maxZ-.06),x.castShadow=!0,x.receiveShadow=!0,e.add(x);for(const v of[c-.65,c+.65]){const T=new it(new Lt(.85,.16,.45),t.porcelain);T.position.set(v,n.maxY+.08,n.maxZ-.45),T.castShadow=!0,T.receiveShadow=!0,e.add(T)}}else{const g=new it(_e(o,a,r,1.8),t.darkOak);g.position.set(c,n.minY+a*.5,l),g.castShadow=!0,g.receiveShadow=!0,e.add(g)}const u=.11,d=n.minY-i,p=_e(u,d,u,1.2),_=[[n.minX+u*.6,n.minZ+u*.6],[n.maxX-u*.6,n.minZ+u*.6],[n.minX+u*.6,n.maxZ-u*.6],[n.maxX-u*.6,n.maxZ-u*.6]];for(const[g,m]of _){const f=new it(p,t.darkOak);f.position.set(g,i+d*.5,m),f.castShadow=!0,f.receiveShadow=!0,e.add(f)}return si(e,{interactKind:"under_furniture",hideSpotId:s.id}),{id:s.id,name:s.name,type:"under_furniture",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},zone:s.zone?{...s.zone}:void 0,mesh:e}}function x0(s,t){const e=new Ct;e.name="main_exit_door_rig",e.position.set(s.x,s.y,s.z);const n=new it(_e(.24,3.05,.32,1.6),t.darkOak);n.position.set(-1.12,1.525,-.04),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new it(_e(.24,3.05,.32,1.6),t.darkOak);i.position.set(1.12,1.525,-.04),i.castShadow=!0,i.receiveShadow=!0,e.add(i);const o=new it(_e(2.56,.44,.38,1.6),t.rustedIron);o.position.set(0,2.98,-.08),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const a=new Ct;a.name="exit_door_pivot",a.position.set(-.98,0,0);const r=new Ct,c=new it(_e(1.96,2.74,.12,1.8),t.darkOak);c.position.set(.98,1.37,0),c.castShadow=!0,c.receiveShadow=!0,r.add(c);for(const E of[.45,1.37,2.28]){const C=new it(new Lt(1.92,.1,.15),t.rustedIron);C.position.set(.98,E,0),r.add(C)}const l=new Ct;l.name="exit_lock_cylinder",l.position.set(1.64,1.15,-.09);const h=new it(new Lt(.22,.34,.04),t.brass);l.add(h);const u=new it(new jt(.055,.055,.07,14),t.brass);u.rotation.x=Math.PI*.5,u.position.z=-.035,l.add(u);const d=new Dt({color:13378082,emissive:new Ut(16722466),emissiveIntensity:1.6,roughness:.3}),p=new it(new Ue(.032,10,8),d);p.position.set(0,.11,-.03),l.add(p),r.add(l),a.add(r),e.add(a);const _=1.38,g=2.66,m=new Ct;m.name="exit_iron_shutter",m.position.set(0,_,-.14);const f=new it(_e(2.04,2.72,.06,1.4),t.rustedIron);f.castShadow=!0,f.receiveShadow=!0,m.add(f);for(let E=-1.15;E<=1.15;E+=.32){const C=new it(new Lt(2.08,.045,.09),t.rustedIron);C.position.y=E,m.add(C)}e.add(m);const M=new Dt({color:13378082,emissive:new Ut(16720418),emissiveIntensity:1.8,roughness:.25}),x=new it(new Ue(.06,10,8),M);x.position.set(-1.12,2.55,-.22),e.add(x);const v=new Ct;v.name="exit_iron_chains",v.position.set(0,1.25,-.21);for(const E of[.42,-.42]){const C=new it(new Lt(2.2,.075,.06),t.rustedIron);C.rotation.z=E,C.castShadow=!0,v.add(C);for(let w=-4;w<=4;w++){const y=new it(new Lt(.11,.11,.09),t.rustedIron),P=w*.22;y.position.set(Math.cos(E)*P,Math.sin(E)*P,0),y.rotation.z=E,v.add(y)}}const T=new it(new Lt(.22,.24,.1),t.brass);T.position.set(0,-.05,-.03),v.add(T);const A=new it(new Fi(.08,.024,8,14,Math.PI),t.rustedIron);return A.position.set(0,.08,-.03),v.add(A),e.add(v),si(e,{interactKind:"exit",id:"main_exit"}),{group:e,position:{...s},doorPivot:a,doorMesh:r,shutterMesh:m,shutterClosedY:_,shutterOpenY:g,shutterLightMat:M,chainGroup:v,lockCylinderMesh:l,lockLightMat:d}}function v0(s,t){const e=new Ct;e.name="breaker_box_rig",e.position.set(s.x,s.y,s.z);const n=new it(_e(.78,.98,.28,1),t.rustedIron);n.position.set(0,0,-.1),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new it(new Lt(.64,.82,.04),new Dt({color:1711392,roughness:.7,metalness:.5}));i.position.set(0,0,.04),e.add(i);for(const _ of[-.22,.22]){const g=new it(new jt(.032,.032,1.9,8),t.rustedIron);g.position.set(_,1.4,-.12),e.add(g)}const o=new it(new Lt(.16,.28,.06),t.porcelain);o.position.set(-.16,.04,.06),e.add(o);const a=new Dt({color:15116338,emissive:new Ut(6699528),emissiveIntensity:.7,roughness:.35,metalness:.55}),r=new it(new jt(.042,.042,.22,12),a);r.position.set(-.16,.04,.095),r.visible=!1,e.add(r);const c=new Ct;c.position.set(.18,.02,.06),c.rotation.x=.65;const l=new it(new Lt(.04,.04,.22),t.rustedIron);l.position.set(0,0,.11),c.add(l);const h=new it(new jt(.028,.028,.18,10),new Dt({color:10888738,roughness:.5,metalness:.2}));h.rotation.z=Math.PI*.5,h.position.set(0,0,.22),c.add(h),e.add(c);const u=new Dt({color:16721446,emissive:new Ut(16720418),emissiveIntensity:2.2,roughness:.2}),d=new it(new Ue(.055,10,8),u);d.position.set(0,.32,.075),e.add(d);const p=new qi(16721446,10,13,1.4);return p.castShadow=!1,p.position.set(0,.25,.35),e.add(p),si(e,{interactKind:"breaker",id:"breaker_box"}),{group:e,position:{...s},leverPivot:c,fuseMesh:r,statusLightMat:u,indicatorLight:p}}function y0(s,t,e){const n=new Ct;n.name="sealed_crate_rig",n.position.set(s.x,s.y,s.z);const i=1.18,o=.9,a=1.08,r=.08,c=(p,_,g,m,f,M)=>{const x=new it(_e(p,_,g,1.4),e.crateWood);x.position.set(m,f,M),x.castShadow=!0,x.receiveShadow=!0,n.add(x)};c(i,o,r,0,o*.5,-a*.5+r*.5),c(i,o,r,0,o*.5,a*.5-r*.5),c(r,o,a-r*2,-i*.5+r*.5,o*.5,0),c(r,o,a-r*2,i*.5-r*.5,o*.5,0),c(i-r*2,.08,a-r*2,0,.44,0);const l=new it(_e(i+.04,.07,a+.04,1.4),e.crateWood);l.position.set(0,o+.02,0),l.castShadow=!0,l.receiveShadow=!0,n.add(l);const h=new Ct;h.name="sealed_crate_planks";const u=[[i+.14,.045,.16,0,o+.075,-.18,.24],[i+.14,.045,.16,0,o+.075,.18,-.22],[i+.12,.14,.045,0,o*.68,-a*.5-.025,.12]];for(const[p,_,g,m,f,M,x]of u){const v=new it(_e(p,_,g,1.2),e.darkOak);v.position.set(m,f,M),f>o?v.rotation.y=x:v.rotation.z=x,v.castShadow=!0,h.add(v)}const d=new jt(.018,.018,.03,6);for(const[p,_]of[[-.44,-.26],[.44,-.09],[-.44,.26],[.44,.09]]){const g=new it(d,e.rustedIron);g.position.set(p,o+.1,_),h.add(g)}return n.add(h),si(n,{interactKind:"crate",id:"sealed_crate"}),{group:n,position:{...s},planksGroup:h,lidMesh:l,keyAnchorPos:{...t}}}function M0(s,t){const e=[],n=new ih(7374512,2893088,.92);s.add(n);const i=new ch(2897484,.38);s.add(i);const o=(g,m,f,M,x,v,T,A,E,C,w,y)=>{const P=new Ct;P.name=g,P.position.set(m,f,x);const N=Math.max(.24,f-M),k=Math.max(.12,N-.12),H=new it(new jt(.014,.014,k,6),t.rustedIron);if(H.position.y=-k*.5,P.add(H),y){const V=new it(new zs(.24,.14,10,1,!0),t.rustedIron);V.position.y=-k+.01,P.add(V)}const Z=new Dt({color:C,emissive:new Ut(w),emissiveIntensity:2,roughness:.2}),W=new it(new Ue(.055,8,8),Z);W.position.y=-k-.05,P.add(W);const q=new qi(v,T,A,E);return q.castShadow=!1,q.position.set(0,-(f-M),0),P.add(q),s.add(P),{light:q,bulbMat:Z}},a=(g,m,f,M,x,v,T)=>{const A=new Ct;A.name=g,A.position.set(m,f,M);const E=new it(new Lt(.04,.28,.14),t.rustedIron);A.add(E);const C=new it(new Lt(.14,.035,.04),t.rustedIron);C.position.set(x*.07,-.02,0),A.add(C);const w=new Dt({color:v,emissive:new Ut(T),emissiveIntensity:2.2,roughness:.22});e.push(w);const y=new it(new jt(.065,.048,.18,10),w);y.position.set(x*.12,.06,0),A.add(y);const P=new it(new zs(.08,.055,8),t.rustedIron);P.position.set(x*.12,.175,0),A.add(P),s.add(A)},{light:r,bulbMat:c}=o("lamp_1f_foyer",0,3.8,3.12,8.15,16758896,10.5,16,1.4,16765850,16755026,!0),l=o("lamp_1f_central_hall",0,3.8,3.3,-1.8,14524256,10,15,1.4,15911317,14524256,!0);e.push(l.bulbMat);const h=o("lamp_1f_kitchen",-8,3.8,3.3,4,14198898,9.5,14,1.4,15781024,14198898,!0);e.push(h.bulbMat);const u=new qi(15244114,13,16,1.4);u.castShadow=!1,u.position.set(6.5,3.25,-1.2),s.add(u),a("sconce_1f_2f_stair",7.86,3.2,-1.2,-1,16765594,15244114);const d=new qi(14718552,13,16,1.4);d.castShadow=!1,d.position.set(-6.5,7.2,-2.2),s.add(d),a("sconce_2f_3f_stair",-7.86,7.2,-2.2,1,16764052,14718552);const p=o("lamp_2f_gallery",0,7.8,7.2,2,8230596,10.5,16,1.4,12900602,8230596,!1);e.push(p.bulbMat);const _=o("lamp_3f_attic_worklamp",8.2,11.6,10.8,5.5,14723170,11.5,15,1.4,16109724,14723170,!0);return e.push(_.bulbMat),{foyerLight:r,foyerBulbMat:c,extraMaterials:e}}class S0{root;floorSlabs;slopes;colliders;doors;drawers;hideSpots;itemSpawns;waypoints;exitRig;breakerRig;crateRig;textures;materials;colliderById;doorById;drawerById;foyerLight;foyerBulbMat;fixtureMaterials;elapsedTime=0;crateOpened=!1;crateOpenProgress=0;breakerPowerOn=!1;breakerLeverProgress=0;exitShutterTarget=!1;exitShutterProgress=0;exitDoorOpened=!1;exitDoorProgress=0;constructor(t,e=Ic()){this.root=new Ct,this.root.name="hollow_manor_world",this.textures=c0(),this.materials=l0(this.textures),this.floorSlabs=e.floorSlabs.map(r=>({...r})),this.slopes=e.slopes.map(r=>({...r})),this.colliders=e.staticColliders.map(r=>({...r})),this.itemSpawns=e.itemSpawns.map(r=>({...r,allowedItems:[...r.allowedItems],position:{...r.position}})),this.waypoints=e.waypoints.map(r=>({...r,neighbors:[...r.neighbors]})),this.colliderById=new Map(this.colliders.map(r=>[r.id,r]));const n=new h0;f0(n,e),this.root.add(n.buildMeshes(this.materials)),this.doors=e.doors.map(r=>{const c=p0(r,this.materials);return this.root.add(c.pivot),c}),this.doorById=new Map(this.doors.map(r=>[r.id,r])),this.drawers=e.drawers.map(r=>{const c=m0(r,this.materials);return this.root.add(c.mesh),c}),this.drawerById=new Map(this.drawers.map(r=>[r.id,r])),this.hideSpots=e.hideSpots.map(r=>{const c=r.type==="wardrobe"?g0(r,this.materials):_0(r,this.materials);return this.root.add(c.mesh),c}),this.exitRig=x0(e.exitDoorPos,this.materials),this.root.add(this.exitRig.group),this.breakerRig=v0(e.breakerBoxPos,this.materials),this.root.add(this.breakerRig.group),this.crateRig=y0(e.sealedCratePos,e.sealedCrateKeyAnchor,this.materials),this.root.add(this.crateRig.group);const{foyerLight:i,foyerBulbMat:o,extraMaterials:a}=M0(this.root,this.materials);this.foyerLight=i,this.foyerBulbMat=o,this.fixtureMaterials=a,t&&(t.background=new Ut(658966),t.fog=new Er(658966,.04),t.add(this.root))}update(t){const e=gt(t,0,.1);this.elapsedTime+=e;const n=this.elapsedTime,i=.86+.1*Math.sin(n*7.3)+.06*Math.sin(n*23.7)+(Math.sin(n*3.1)>.96?-.38:0),o=gt(i,.45,1.08);this.foyerLight.intensity=10.5*o,this.foyerBulbMat.emissiveIntensity=1.8*o;const a=3.6;for(const d of this.doors){const p=d.isOpen?1:0;if(d.openProgress!==p){const _=p-d.openProgress,g=a*e;d.openProgress=Math.abs(_)<=g?p:d.openProgress+Math.sign(_)*g,d.pivot.rotation.y=dt(d.closedYaw,d.openYaw,yi(d.openProgress))}this.syncDoorCollider(d)}const r=4.2;for(const d of this.drawers){const p=d.isOpen?1:0;if(d.openProgress!==p){const _=p-d.openProgress,g=r*e;d.openProgress=Math.abs(_)<=g?p:d.openProgress+Math.sign(_)*g;const m=yi(d.openProgress);d.mesh.position.set(d.closedPos.x+d.openOffset.x*m,d.closedPos.y+d.openOffset.y*m,d.closedPos.z+d.openOffset.z*m)}}const c=this.crateOpened?1:0;if(this.crateOpenProgress!==c){const d=c-this.crateOpenProgress,p=3*e;this.crateOpenProgress=Math.abs(d)<=p?c:this.crateOpenProgress+Math.sign(d)*p,this.applyCrateLidPose(this.crateOpenProgress)}const l=this.breakerPowerOn?1:0;if(this.breakerLeverProgress!==l){const d=l-this.breakerLeverProgress,p=5*e;this.breakerLeverProgress=Math.abs(d)<=p?l:this.breakerLeverProgress+Math.sign(d)*p,this.breakerRig.leverPivot.rotation.x=dt(.65,-.65,yi(this.breakerLeverProgress))}const h=this.exitShutterTarget?1:0;if(this.exitShutterProgress!==h){const d=h-this.exitShutterProgress,p=1.35*e;this.exitShutterProgress=Math.abs(d)<=p?h:this.exitShutterProgress+Math.sign(d)*p,this.applyShutterPose(this.exitShutterProgress)}const u=this.exitDoorOpened?1:0;if(this.exitDoorProgress!==u){const d=u-this.exitDoorProgress,p=1.8*e;this.exitDoorProgress=Math.abs(d)<=p?u:this.exitDoorProgress+Math.sign(d)*p,this.exitRig.doorPivot.rotation.y=dt(0,-1.45,yi(this.exitDoorProgress))}}syncDoorCollider(t){const e=this.colliderById.get(t.colliderId);if(!e)return;const n=t.openProgress<.5;e.enabled=n,e.blocksVision=n}applyCrateLidPose(t){const e=yi(t);this.crateRig.lidMesh.position.set(dt(0,.72,e),dt(.92,.44,e),dt(0,.16,e)),this.crateRig.lidMesh.rotation.z=dt(0,-1.18,e)}applyShutterPose(t){const e=yi(t);this.exitRig.shutterMesh.position.y=dt(this.exitRig.shutterClosedY,this.exitRig.shutterOpenY,e),this.exitRig.shutterMesh.scale.y=dt(1,.14,e)}setDoorOpen(t,e){const n=this.doorById.get(t);n&&(n.isOpen=e,this.syncDoorCollider(n))}toggleDrawer(t){const e=this.drawerById.get(t);return e?(e.isOpen=!e.isOpen,e.isOpen):!1}setCrateOpened(t){this.crateOpened=t,this.crateRig.planksGroup.visible=!t}setBreakerState(t,e){this.breakerRig.fuseMesh.visible=t,this.breakerPowerOn=e,e?(this.breakerRig.statusLightMat.color.setHex(2680936),this.breakerRig.statusLightMat.emissive.setHex(2287716),this.breakerRig.indicatorLight.color.setHex(2812010),this.breakerRig.indicatorLight.intensity=10):t?(this.breakerRig.statusLightMat.color.setHex(15775792),this.breakerRig.statusLightMat.emissive.setHex(15641122),this.breakerRig.indicatorLight.color.setHex(15771688),this.breakerRig.indicatorLight.intensity=10):(this.breakerRig.statusLightMat.color.setHex(16721446),this.breakerRig.statusLightMat.emissive.setHex(16720418),this.breakerRig.indicatorLight.color.setHex(16721446),this.breakerRig.indicatorLight.intensity=10)}setExitLockVisuals(t,e){this.exitShutterTarget=t.shutterOpen,this.exitRig.chainGroup.visible=!t.chainCut,this.exitDoorOpened=e,t.shutterOpen?(this.exitRig.shutterLightMat.color.setHex(2289254),this.exitRig.shutterLightMat.emissive.setHex(2289254)):(this.exitRig.shutterLightMat.color.setHex(13378082),this.exitRig.shutterLightMat.emissive.setHex(16720418)),t.mainUnlocked?(this.exitRig.lockLightMat.color.setHex(2289254),this.exitRig.lockLightMat.emissive.setHex(2289254)):(this.exitRig.lockLightMat.color.setHex(13378082),this.exitRig.lockLightMat.emissive.setHex(16722466));const n=this.colliderById.get("col_exit_door");n&&(n.enabled=!e,n.blocksVision=!e)}resetDynamicWorld(){for(const t of this.doors)t.isOpen=!1,t.openProgress=0,t.pivot.rotation.y=t.closedYaw,this.syncDoorCollider(t);for(const t of this.drawers)t.isOpen=!1,t.openProgress=0,t.mesh.position.set(t.closedPos.x,t.closedPos.y,t.closedPos.z);for(const t of this.hideSpots)t.doorPivot&&(t.doorPivot.rotation.y=0);this.crateOpened=!1,this.crateOpenProgress=0,this.crateRig.planksGroup.visible=!0,this.applyCrateLidPose(0),this.breakerPowerOn=!1,this.breakerLeverProgress=0,this.breakerRig.leverPivot.rotation.x=.65,this.setBreakerState(!1,!1),this.exitShutterTarget=!1,this.exitShutterProgress=0,this.applyShutterPose(0),this.exitDoorOpened=!1,this.exitDoorProgress=0,this.exitRig.doorPivot.rotation.y=0,this.setExitLockVisuals({shutterOpen:!1,chainCut:!1,mainUnlocked:!1},!1)}dispose(){this.root.traverse(t=>{t instanceof it&&t.geometry.dispose()}),this.exitRig.shutterLightMat.dispose(),this.exitRig.lockLightMat.dispose(),this.breakerRig.statusLightMat.dispose(),this.foyerBulbMat.dispose();for(const t of this.fixtureMaterials)t.dispose();this.materials.dispose(),this.textures.dispose()}}function w0(s){return new S0(s)}const qa={position:{x:0,y:100,z:0},yaw:0,floor:3,state:"patrol",distanceToPlayer:999,hasLineOfSight:!1,pathLength:0,witnessedHideSpotId:null};function b0(){const s=document.getElementById("game-canvas"),t=document.getElementById("ui-layer");if(!s||!t)throw new Error("Missing #game-canvas or #ui-layer root elements.");const e=new qp({canvas:s,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=$a,e.toneMapping=Ka,e.toneMappingExposure=1.24;const n=new Kl,i=w0(n),o=new Rm(n),a=new Om,r=Qp();let c="menu",l="standard",h=0,u=0,d=0,p=null,_=!1,g=0;const m=new U,f=z=>{l==="standard"&&v.onSoundEvent(z);const J=gt((z.radius-3.5)/16.5,0,1);d=Math.max(d,J)},M=z=>z==="warning"?"warn":z??"info",x=new cm({scene:n,domElement:s,sensitivity:1,callbacks:{onFootstep:z=>{r.playPlayerFootstep(z)},onEmitSound:z=>{f(z)},onFlashlightToggle:()=>{r.playFlashlightClick()},onPointerLockChange:z=>{_&&!z&&c==="playing"&&(c="paused"),_=z}}}),v=new vm({onFootstep:(z,J)=>{const rt=x.getSnapshot();r.playStalkerFootstep(z,J,rt.position,rt.floor)},onDoorOpened:(z,J)=>{r.playDoorCreak(J)},onPlayerSpotted:()=>{u+=1,r.playSpottedSting(),y.showToast("你被追猎者发现了！快逃！","danger")},onPullPlayerFromHide:(z,J)=>{x.forcePullOutOfHide(J),y.showToast("被当面发现藏身处！追猎者将你强行拖出！","danger")},onAttackStart:z=>{c==="dead"||c==="escaped"||(c="dying",p=null,a.clearHighlight(o),x.exitPointerLock(),x.startDeathCamera(z),r.playJumpScareSlash(),y.triggerJumpScare())},onPlayerKilled:()=>{c!=="escaped"&&(c="dead",x.exitPointerLock())}});n.add(v.mesh);const T={emitSound:f,audio:r,onToggleWardrobe:z=>(x.getSnapshot().hidingType==="wardrobe"?x.exitWardrobe():x.enterWardrobe(z),!0),onToast:(z,J)=>{y.showToast(z,M(J))},onEscaped:()=>{c="escaped",p=null,a.clearHighlight(o),x.exitPointerLock()}},A=(z,J)=>{J!==void 0&&(l=J);const rt=z!==void 0?Cm(z):Math.random;h=0,u=0,d=0,p=null,_=!1,a.reset(i,o,rt),x.reset(),v.reset(i,rt),v.mesh.visible=l==="standard"},E=(z,J)=>{if(r.unlock(),A(z,J),c="playing",y.showToast(l==="free"?"自由模式：无追猎者干扰，安心探索三层古宅并解开三道门锁！":"解除 1F 大门上的 3 道锁即可逃生。尽量保持安静！",l==="free"?"success":"info"),!y.isTouchMode())try{x.requestPointerLock()}catch{}},C=()=>{if(c==="paused"&&(r.unlock(),c="playing",!y.isTouchMode()))try{x.requestPointerLock()}catch{}},w=()=>{c==="playing"&&(c="paused",x.setVirtualMove(0,0),x.setVirtualSprint(!1),x.exitPointerLock())},y=new Hm(t,{onStartGame:z=>E(void 0,z??l),onResumeGame:()=>C(),onRestartGame:()=>E(void 0,l),onSwitchMode:z=>E(void 0,z),onPauseGame:()=>w(),onSensitivityChange:z=>{x.setSensitivity(z)},onToggleMute:()=>{r.setMuted(!r.isMuted())},onSelectSlot:z=>{c==="playing"&&o.selectSlot(z)},onTouchMove:(z,J)=>{c==="playing"?(r.unlock(),x.setVirtualMove(z,J)):x.setVirtualMove(0,0)},onTouchLook:(z,J)=>{c==="playing"&&(r.unlock(),x.applyLookDelta(z,J))},onTouchInteract:()=>{r.unlock(),P()},onTouchSprint:z=>{x.setVirtualSprint(c==="playing"&&z)},onTouchCrouch:()=>{c==="playing"&&(r.unlock(),x.toggleCrouch())},onTouchFlashlight:()=>{c==="playing"&&(r.unlock(),x.toggleFlashlight())},onTouchDrop:()=>{r.unlock(),N()}});A();const P=()=>{if(c!=="playing")return{handled:!1};const z=x.getSnapshot();return x.camera.getWorldDirection(m),p=a.findInteractTarget(z,i,o,{x:m.x,y:m.y,z:m.z}),a.interact(p,z,i,o,T)},N=()=>{if(c!=="playing")return{dropped:null};const z=x.getSnapshot();return z.hidingType==="wardrobe"?(y.showToast("在衣柜内无法丢弃物品，请先按 E 走出","warn"),{dropped:null}):(x.camera.getWorldDirection(m),a.dropSelectedItem(z,i,o,{x:m.x,y:m.y,z:m.z},T))},k=z=>{if(!z.repeat){if(z.code==="Escape"){c==="playing"?w():c==="paused"&&C();return}c==="playing"&&(z.code==="KeyE"?(r.unlock(),P()):z.code==="KeyG"?(r.unlock(),N()):z.code==="Digit1"?o.selectSlot(0):z.code==="Digit2"?o.selectSlot(1):z.code==="Digit3"&&o.selectSlot(2))}},H=z=>{c==="playing"&&(Math.abs(z.deltaY)<4||o.cycleSlot(z.deltaY>0?1:-1))},Z=()=>{if(c==="playing"&&(r.unlock(),!y.isTouchMode()&&!x.isPointerLocked()))try{x.requestPointerLock()}catch{}},W=()=>{const z=window.innerWidth,J=window.innerHeight;e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(z,J),x.resize(z,J)};window.addEventListener("keydown",k),window.addEventListener("wheel",H,{passive:!0}),s.addEventListener("click",Z),window.addEventListener("resize",W);let q=performance.now(),V=0;const nt=z=>{V=window.requestAnimationFrame(nt);const J=gt((z-q)/1e3,.001,.05);if(q=z,c==="menu")g+=J,x.setYawPitch(Math.PI+Math.sin(g*.35)*.08,-.04+Math.cos(g*.25)*.02),x.update(J,i,!1),i.update(J),o.syncDrawerItems(i.drawers),o.update(J,null);else if(c==="playing"){h+=J,x.update(J,i,!0),i.update(J),o.syncDrawerItems(i.drawers);const _t=x.getSnapshot();x.camera.getWorldDirection(m),p=a.findInteractTarget(_t,i,o,{x:m.x,y:m.y,z:m.z});const at=p?.kind==="item"?p.id:null;o.update(J,at),l==="standard"&&v.update(J,i,_t,h)}else if(c==="dying"){i.update(J);const _t=x.getSnapshot();v.update(J,i,_t,h),x.updateDeathTarget(v.getFaceWorldPosition()),x.update(J,i,!1)}else i.update(J);d=Math.max(0,d-J*.72);const rt=x.getSnapshot(),Y=l==="free"?qa:v.getSnapshot();r.update(J,rt,Y,c),e.render(n,x.camera);const tt={phase:c,mode:l,pointerLocked:x.isPointerLocked(),floor:rt.floor,roomName:Zp(rt.floor,rt.position.x,rt.position.z),stamina:rt.stamina,maxStamina:rt.maxStamina,isCrouching:rt.isCrouching,isHiding:rt.hidingSpotId!==null,hidingType:rt.hidingType,flashlightOn:rt.flashlightOn,inventory:o.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),target:c==="playing"?p:null,stalkerDistance:Y.distanceToPlayer,stalkerFloor:Y.floor,stalkerState:Y.state,noiseAlertLevel:d,elapsedSeconds:h,timesSpotted:u,muted:r.isMuted(),sensitivity:x.getSensitivity()};y.update(tt)};V=window.requestAnimationFrame(nt);const ot={getState:()=>{const z=x.getSnapshot(),J=l==="free"?qa:v.getSnapshot();return{phase:c,mode:l,stalkerVisible:v.mesh.visible,elapsedSeconds:h,timesSpotted:u,player:z,stalker:J,inventory:o.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),exitOpened:a.isExitOpened(),target:p?{kind:p.kind,id:p.id,label:p.label,sublabel:p.sublabel,canAct:p.canAct,distance:p.distance}:null,drawCalls:e.info.render.calls,triangles:e.info.render.triangles,shadowLights:n.children.filter(rt=>rt.isLight&&rt.castShadow).length,flashlightShadowSize:{w:x.flashlight.shadow.mapSize.x,h:x.flashlight.shadow.mapSize.y},placements:a.getCurrentPlacements(),worldItems:o.getWorldItems().map(rt=>({uid:rt.uid,itemId:rt.itemId,position:rt.position,floor:rt.floor,pickedUp:rt.pickedUp,drawerId:rt.drawerId,hiddenInCrate:rt.hiddenInCrate})),doors:i.doors.map(rt=>({id:rt.id,floor:rt.floor,isOpen:rt.isOpen,openProgress:rt.openProgress,centerPos:rt.centerPos})),drawers:i.drawers.map(rt=>({id:rt.id,floor:rt.floor,isOpen:rt.isOpen,openProgress:rt.openProgress,closedPos:rt.closedPos,itemAnchorOpen:rt.itemAnchorOpen})),hideSpots:i.hideSpots.map(rt=>({id:rt.id,type:rt.type,floor:rt.floor,anchorPos:rt.anchorPos,exitPos:rt.exitPos,zone:rt.zone})),waypointsCount:i.waypoints.length,breakerPos:i.breakerRig.position,cratePos:i.crateRig.position,exitPos:i.exitRig.position}},startGame:(z,J)=>E(z,J),restartGame:(z,J)=>E(z,J),interact:()=>P(),dropItem:()=>N(),selectSlot:z=>o.selectSlot(z),setPlayerPose:(z,J,rt=0)=>{x.setPositionForTest(z),x.setYawPitch(J,rt)},setStalkerPose:(z,J)=>{v.setPositionForTest(z,J)},emitSound:(z,J,rt,Y)=>{f({type:z,position:J,floor:rt,radius:Y,timestamp:performance.now()/1e3})},setElapsedSeconds:z=>{h=z},setTouchMode:z=>{y.setTouchMode(z)},isTouchMode:()=>y.isTouchMode(),dispose:()=>{window.cancelAnimationFrame(V),window.removeEventListener("keydown",k),window.removeEventListener("wheel",H),s.removeEventListener("click",Z),window.removeEventListener("resize",W),x.dispose(),v.dispose(),o.dispose(),r.dispose(),y.dispose(),i.dispose(),e.dispose()}};window.__HOLLOW_MANOR__=ot}b0();
