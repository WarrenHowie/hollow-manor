(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ca="172",ah=0,Wa=1,lh=2,hc=1,uc=2,Nn=3,ii=0,Ye=1,Ke=2,ei=0,Ji=1,Lo=2,Xa=3,Ya=4,ch=5,yi=100,hh=101,uh=102,dh=103,fh=104,ph=200,mh=201,gh=202,_h=203,kr=204,zr=205,xh=206,vh=207,yh=208,bh=209,Mh=210,Sh=211,wh=212,Th=213,Eh=214,Fr=0,Ur=1,Or=2,es=3,Nr=4,Br=5,Vr=6,Gr=7,dc=0,Ah=1,Ch=2,ni=0,Ph=1,Rh=2,Ih=3,fc=4,Lh=5,Dh=6,kh=7,pc=300,ns=301,is=302,Hr=303,Wr=304,Oo=306,Mi=1e3,je=1001,Xr=1002,xn=1003,zh=1004,Xs=1005,gn=1006,Zo=1007,ti=1008,Yn=1009,mc=1010,gc=1011,ks=1012,Pa=1013,Si=1014,Vn=1015,Bs=1016,Ra=1017,Ia=1018,ss=1020,_c=35902,xc=1021,vc=1022,_n=1023,yc=1024,bc=1025,Qi=1026,os=1027,Mc=1028,La=1029,Sc=1030,Da=1031,ka=1033,Eo=33776,Ao=33777,Co=33778,Po=33779,Yr=35840,qr=35841,Zr=35842,$r=35843,Kr=36196,jr=37492,Jr=37496,Qr=37808,ta=37809,ea=37810,na=37811,ia=37812,sa=37813,oa=37814,ra=37815,aa=37816,la=37817,ca=37818,ha=37819,ua=37820,da=37821,Ro=36492,fa=36494,pa=36495,wc=36283,ma=36284,ga=36285,_a=36286,Fh=3200,Uh=3201,Tc=0,Oh=1,Cn="",Be="srgb",rs="srgb-linear",Do="linear",ue="srgb",Pi=7680,qa=519,Nh=512,Bh=513,Vh=514,Ec=515,Gh=516,Hh=517,Wh=518,Xh=519,xa=35044,Za="300 es",Gn=2e3,ko=2001;class ls{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Le=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$o=Math.PI/180,zo=180/Math.PI;function Hn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Le[s&255]+Le[s>>8&255]+Le[s>>16&255]+Le[s>>24&255]+"-"+Le[t&255]+Le[t>>8&255]+"-"+Le[t>>16&15|64]+Le[t>>24&255]+"-"+Le[e&63|128]+Le[e>>8&255]+"-"+Le[e>>16&255]+Le[e>>24&255]+Le[n&255]+Le[n>>8&255]+Le[n>>16&255]+Le[n>>24&255]).toLowerCase()}function te(s,t,e){return Math.max(t,Math.min(e,s))}function Yh(s,t){return(s%t+t)%t}function Ko(s,t,e){return(1-e)*s+e*t}function Pn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function de(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class at{constructor(t=0,e=0){at.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,o,r,a,l,c){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],_=i[0],m=i[3],f=i[6],v=i[1],b=i[4],x=i[7],E=i[2],y=i[5],P=i[8];return o[0]=r*_+a*v+l*E,o[3]=r*m+a*b+l*y,o[6]=r*f+a*x+l*P,o[1]=c*_+h*v+u*E,o[4]=c*m+h*b+u*y,o[7]=c*f+h*x+u*P,o[2]=d*_+p*v+g*E,o[5]=d*m+p*b+g*y,o[8]=d*f+p*x+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*r-a*c,d=a*l-h*o,p=c*o-r*l,g=e*u+n*d+i*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=d*_,t[4]=(h*e-i*l)*_,t[5]=(i*o-a*e)*_,t[6]=p*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(jo.makeScale(t,e)),this}rotate(t){return this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new Kt;function Ac(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qh(){const s=Fo("canvas");return s.style.display="block",s}const $a={};function Zi(s){s in $a||($a[s]=!0,console.warn(s))}function Zh(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $h(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Kh(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ka=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ja=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jh(){const s={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ue&&(i.r=Wn(i.r),i.g=Wn(i.g),i.b=Wn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ue&&(i.r=ts(i.r),i.g=ts(i.g),i.b=ts(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Cn?Do:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[rs]:{primaries:t,whitePoint:n,transfer:Do,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:n,transfer:ue,toXYZ:Ka,fromXYZ:ja,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),s}const se=jh();function Wn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ri;class Jh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ri===void 0&&(Ri=Fo("canvas")),Ri.width=t.width,Ri.height=t.height;const n=Ri.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ri}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Fo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Wn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wn(e[n]/255)*255):e[n]=Wn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Qh=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Qh++}),this.uuid=Hn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(Jo(i[r].image)):o.push(Jo(i[r]))}else o=Jo(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function Jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Jh.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let tu=0;class Ve extends ls{constructor(t=Ve.DEFAULT_IMAGE,e=Ve.DEFAULT_MAPPING,n=je,i=je,o=gn,r=ti,a=_n,l=Yn,c=Ve.DEFAULT_ANISOTROPY,h=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Hn(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mi:t.x=t.x-Math.floor(t.x);break;case je:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mi:t.y=t.y-Math.floor(t.y);break;case je:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=pc;Ve.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],_=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,x=(p+1)/2,E=(f+1)/2,y=(h+d)/4,P=(u+_)/4,w=(g+m)/4;return b>x&&b>E?b<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(b),i=y/n,o=P/n):x>E?x<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(x),n=y/i,o=w/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=P/o,i=w/o),this.set(n,i,o,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(d-h)/v,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this.w=te(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this.w=te(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class eu extends ls{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ve(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class wi extends eu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pc extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class nu extends Ve{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=je,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vs{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3];const d=o[r+0],p=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*_,v=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const E=Math.sqrt(b),y=Math.atan2(E,f*v);m=Math.sin(m*y)/E,a=Math.sin(a*y)/E}const x=a*v;if(l=l*m+d*x,c=c*m+p*x,h=h*m+g*x,u=u*m+_*x,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=o[r],d=o[r+1],p=o[r+2],g=o[r+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(o/2),d=l(n/2),p=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(r-i)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+r)/p,this._z=(o+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(o-c)/p,this._x=(i+r)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(r-i)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(te(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=o*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ja.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ja.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),u=2*(o*n-r*e);return this.x=e+l*c+r*u-a*h,this.y=n+l*h+a*c-o*u,this.z=i+l*u+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=te(this.x,t.x,e.x),this.y=te(this.y,t.y,e.y),this.z=te(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=te(this.x,t,e),this.y=te(this.y,t,e),this.z=te(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(te(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qo.copy(this).projectOnVector(t),this.sub(Qo)}reflect(t){return this.sub(Qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(te(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qo=new k,Ja=new Vs;class Gs{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,un):un.fromBufferAttribute(o,r),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ys.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ys.copy(n.boundingBox)),Ys.applyMatrix4(t.matrixWorld),this.union(Ys)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ms),qs.subVectors(this.max,ms),Ii.subVectors(t.a,ms),Li.subVectors(t.b,ms),Di.subVectors(t.c,ms),qn.subVectors(Li,Ii),Zn.subVectors(Di,Li),hi.subVectors(Ii,Di);let e=[0,-qn.z,qn.y,0,-Zn.z,Zn.y,0,-hi.z,hi.y,qn.z,0,-qn.x,Zn.z,0,-Zn.x,hi.z,0,-hi.x,-qn.y,qn.x,0,-Zn.y,Zn.x,0,-hi.y,hi.x,0];return!tr(e,Ii,Li,Di,qs)||(e=[1,0,0,0,1,0,0,0,1],!tr(e,Ii,Li,Di,qs))?!1:(Zs.crossVectors(qn,Zn),e=[Zs.x,Zs.y,Zs.z],tr(e,Ii,Li,Di,qs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const kn=[new k,new k,new k,new k,new k,new k,new k,new k],un=new k,Ys=new Gs,Ii=new k,Li=new k,Di=new k,qn=new k,Zn=new k,hi=new k,ms=new k,qs=new k,Zs=new k,ui=new k;function tr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ui.fromArray(s,o);const a=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const iu=new Gs,gs=new k,er=new k;class No{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):iu.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gs.subVectors(t,this.center);const e=gs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(gs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(er.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gs.copy(t.center).add(er)),this.expandByPoint(gs.copy(t.center).sub(er))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const zn=new k,nr=new k,$s=new k,$n=new k,ir=new k,Ks=new k,sr=new k;class Rc{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){nr.copy(t).add(e).multiplyScalar(.5),$s.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(nr);const o=t.distanceTo(e)*.5,r=-this.direction.dot($s),a=$n.dot(this.direction),l=-$n.dot($s),c=$n.lengthSq(),h=Math.abs(1-r*r);let u,d,p,g;if(h>0)if(u=r*l-a,d=r*a-l,g=o*h,u>=0)if(d>=-g)if(d<=g){const _=1/h;u*=_,d*=_,p=u*(u+r*d+2*a)+d*(r*u+d+2*l)+c}else d=o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d=-o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*o+a)),d=u>0?-o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(u=Math.max(0,-(r*o+a)),d=u>0?o:Math.min(Math.max(-o,-l),o),p=-u*u+d*(d+2*l)+c);else d=r>0?-o:o,u=Math.max(0,-(r*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(nr).addScaledVector($s,d),p}intersectSphere(t,e){zn.subVectors(t.center,this.origin);const n=zn.dot(this.direction),i=zn.dot(zn)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,i=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,i=(t.min.x-d.x)*c),h>=0?(o=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(o=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,i,o){ir.subVectors(e,t),Ks.subVectors(n,t),sr.crossVectors(ir,Ks);let r=this.direction.dot(sr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;$n.subVectors(this.origin,t);const l=a*this.direction.dot(Ks.crossVectors($n,Ks));if(l<0)return null;const c=a*this.direction.dot(ir.cross($n));if(c<0||l+c>r)return null;const h=-a*$n.dot(sr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class pe{constructor(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m){pe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m)}set(t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=_,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ki.setFromMatrixColumn(t,0).length(),o=1/ki.setFromMatrixColumn(t,1).length(),r=1/ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const d=r*h,p=r*u,g=a*h,_=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-_*c,e[9]=-a*l,e[2]=_-d*c,e[6]=g+p*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d+_*a,e[4]=g*a-p,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-a,e[2]=p*a-g,e[6]=_+d*a,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,_=c*u;e[0]=d-_*a,e[4]=-r*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=r*h,e[9]=_-d*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,p=r*u,g=a*h,_=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+p,e[1]=u,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-_*u}else if(t.order==="XZY"){const d=r*l,p=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=r*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(su,t,ou)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Kn.crossVectors(n,Ze),Kn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Kn.crossVectors(n,Ze)),Kn.normalize(),js.crossVectors(Ze,Kn),i[0]=Kn.x,i[4]=js.x,i[8]=Ze.x,i[1]=Kn.y,i[5]=js.y,i[9]=Ze.y,i[2]=Kn.z,i[6]=js.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],f=n[14],v=n[3],b=n[7],x=n[11],E=n[15],y=i[0],P=i[4],w=i[8],S=i[12],M=i[1],C=i[5],L=i[9],D=i[13],F=i[2],z=i[6],U=i[10],G=i[14],V=i[3],Z=i[7],K=i[11],j=i[15];return o[0]=r*y+a*M+l*F+c*V,o[4]=r*P+a*C+l*z+c*Z,o[8]=r*w+a*L+l*U+c*K,o[12]=r*S+a*D+l*G+c*j,o[1]=h*y+u*M+d*F+p*V,o[5]=h*P+u*C+d*z+p*Z,o[9]=h*w+u*L+d*U+p*K,o[13]=h*S+u*D+d*G+p*j,o[2]=g*y+_*M+m*F+f*V,o[6]=g*P+_*C+m*z+f*Z,o[10]=g*w+_*L+m*U+f*K,o[14]=g*S+_*D+m*G+f*j,o[3]=v*y+b*M+x*F+E*V,o[7]=v*P+b*C+x*z+E*Z,o[11]=v*w+b*L+x*U+E*K,o[15]=v*S+b*D+x*G+E*j,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],f=t[15];return g*(+o*l*u-i*c*u-o*a*d+n*c*d+i*a*p-n*l*p)+_*(+e*l*p-e*c*d+o*r*d-i*r*p+i*c*h-o*l*h)+m*(+e*c*u-e*a*p-o*r*u+n*r*p+o*a*h-n*c*h)+f*(-i*a*h-e*l*u+e*a*d+i*r*u-n*r*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],f=t[15],v=u*m*c-_*d*c+_*l*p-a*m*p-u*l*f+a*d*f,b=g*d*c-h*m*c-g*l*p+r*m*p+h*l*f-r*d*f,x=h*_*c-g*u*c+g*a*p-r*_*p-h*a*f+r*u*f,E=g*u*l-h*_*l-g*a*d+r*_*d+h*a*m-r*u*m,y=e*v+n*b+i*x+o*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/y;return t[0]=v*P,t[1]=(_*d*o-u*m*o-_*i*p+n*m*p+u*i*f-n*d*f)*P,t[2]=(a*m*o-_*l*o+_*i*c-n*m*c-a*i*f+n*l*f)*P,t[3]=(u*l*o-a*d*o-u*i*c+n*d*c+a*i*p-n*l*p)*P,t[4]=b*P,t[5]=(h*m*o-g*d*o+g*i*p-e*m*p-h*i*f+e*d*f)*P,t[6]=(g*l*o-r*m*o-g*i*c+e*m*c+r*i*f-e*l*f)*P,t[7]=(r*d*o-h*l*o+h*i*c-e*d*c-r*i*p+e*l*p)*P,t[8]=x*P,t[9]=(g*u*o-h*_*o-g*n*p+e*_*p+h*n*f-e*u*f)*P,t[10]=(r*_*o-g*a*o+g*n*c-e*_*c-r*n*f+e*a*f)*P,t[11]=(h*a*o-r*u*o-h*n*c+e*u*c+r*n*p-e*a*p)*P,t[12]=E*P,t[13]=(h*_*i-g*u*i+g*n*d-e*_*d-h*n*m+e*u*m)*P,t[14]=(g*a*i-r*_*i-g*n*l+e*_*l+r*n*m-e*a*m)*P,t[15]=(r*u*i-h*a*i+h*n*l-e*u*l-r*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,u=a+a,d=o*c,p=o*h,g=o*u,_=r*h,m=r*u,f=a*u,v=l*c,b=l*h,x=l*u,E=n.x,y=n.y,P=n.z;return i[0]=(1-(_+f))*E,i[1]=(p+x)*E,i[2]=(g-b)*E,i[3]=0,i[4]=(p-x)*y,i[5]=(1-(d+f))*y,i[6]=(m+v)*y,i[7]=0,i[8]=(g+b)*P,i[9]=(m-v)*P,i[10]=(1-(d+_))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=ki.set(i[0],i[1],i[2]).length();const r=ki.set(i[4],i[5],i[6]).length(),a=ki.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],dn.copy(this);const c=1/o,h=1/r,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Gn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i);let p,g;if(a===Gn)p=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ko)p=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Gn){const l=this.elements,c=1/(e-t),h=1/(n-i),u=1/(r-o),d=(e+t)*c,p=(n+i)*h;let g,_;if(a===Gn)g=(r+o)*u,_=-2*u;else if(a===ko)g=o*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ki=new k,dn=new pe,su=new k(0,0,0),ou=new k(1,1,1),Kn=new k,js=new k,Ze=new k,Qa=new pe,tl=new Vs;class vn{constructor(t=0,e=0,n=0,i=vn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(te(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-te(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(te(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-te(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(te(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-te(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qa.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qa,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tl.setFromEuler(this),this.setFromQuaternion(tl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}vn.DEFAULT_ORDER="XYZ";class Ic{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ru=0;const el=new k,zi=new Vs,Fn=new pe,Js=new k,_s=new k,au=new k,lu=new Vs,nl=new k(1,0,0),il=new k(0,1,0),sl=new k(0,0,1),ol={type:"added"},cu={type:"removed"},Fi={type:"childadded",child:null},or={type:"childremoved",child:null};class Ae extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Hn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new k,e=new vn,n=new Vs,i=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new pe},normalMatrix:{value:new Kt}}),this.matrix=new pe,this.matrixWorld=new pe,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(nl,t)}rotateY(t){return this.rotateOnAxis(il,t)}rotateZ(t){return this.rotateOnAxis(sl,t)}translateOnAxis(t,e){return el.copy(t).applyQuaternion(this.quaternion),this.position.add(el.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nl,t)}translateY(t){return this.translateOnAxis(il,t)}translateZ(t){return this.translateOnAxis(sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Js.copy(t):Js.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Fn.lookAt(_s,Js,this.up):Fn.lookAt(Js,_s,this.up),this.quaternion.setFromRotationMatrix(Fn),i&&(Fn.extractRotation(i.matrixWorld),zi.setFromRotationMatrix(Fn),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ol),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(cu),or.child=t,this.dispatchEvent(or),or.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ol),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,t,au),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];o(t.shapes,u)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),p=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new k(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fn=new k,Un=new k,rr=new k,On=new k,Ui=new k,Oi=new k,rl=new k,ar=new k,lr=new k,cr=new k,hr=new fe,ur=new fe,dr=new fe;class rn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),fn.subVectors(t,e),i.cross(fn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){fn.subVectors(i,e),Un.subVectors(n,e),rr.subVectors(t,e);const r=fn.dot(fn),a=fn.dot(Un),l=fn.dot(rr),c=Un.dot(Un),h=Un.dot(rr),u=r*c-a*a;if(u===0)return o.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(r*h-a*l)*d;return o.set(1-p-g,g,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,On.x),l.addScaledVector(r,On.y),l.addScaledVector(a,On.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return hr.setScalar(0),ur.setScalar(0),dr.setScalar(0),hr.fromBufferAttribute(t,e),ur.fromBufferAttribute(t,n),dr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(hr,o.x),r.addScaledVector(ur,o.y),r.addScaledVector(dr,o.z),r}static isFrontFacing(t,e,n,i){return fn.subVectors(n,e),Un.subVectors(t,e),fn.cross(Un).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return rn.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Ui.subVectors(i,n),Oi.subVectors(o,n),ar.subVectors(t,n);const l=Ui.dot(ar),c=Oi.dot(ar);if(l<=0&&c<=0)return e.copy(n);lr.subVectors(t,i);const h=Ui.dot(lr),u=Oi.dot(lr);if(h>=0&&u<=h)return e.copy(i);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ui,r);cr.subVectors(t,o);const p=Ui.dot(cr),g=Oi.dot(cr);if(g>=0&&p<=g)return e.copy(o);const _=p*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Oi,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return rl.subVectors(o,i),a=(u-h)/(u-h+(p-g)),e.copy(i).addScaledVector(rl,a);const f=1/(m+_+d);return r=_*f,a=d*f,e.copy(n).addScaledVector(Ui,r).addScaledVector(Oi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Lc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Qs={h:0,s:0,l:0};function fr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Xt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=se.workingColorSpace){if(t=Yh(t,1),e=te(e,0,1),n=te(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=fr(r,o,t+1/3),this.g=fr(r,o,t),this.b=fr(r,o,t-1/3)}return se.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=Lc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wn(t.r),this.g=Wn(t.g),this.b=Wn(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return se.fromWorkingColorSpace(De.copy(this),t),Math.round(te(De.r*255,0,255))*65536+Math.round(te(De.g*255,0,255))*256+Math.round(te(De.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(De.copy(this),e);const n=De.r,i=De.g,o=De.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const u=r-a;switch(c=h<=.5?u/(r+a):u/(2-r-a),r){case n:l=(i-o)/u+(i<o?6:0);break;case i:l=(o-n)/u+2;break;case o:l=(n-i)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(De.copy(this),e),t.r=De.r,t.g=De.g,t.b=De.b,t}getStyle(t=Be){se.fromWorkingColorSpace(De.copy(this),t);const e=De.r,n=De.g,i=De.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Qs);const n=Ko(jn.h,Qs.h,e),i=Ko(jn.s,Qs.s,e),o=Ko(jn.l,Qs.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const De=new Xt;Xt.NAMES=Lc;let hu=0;class Ei extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Hn(),this.name="",this.type="Material",this.blending=Ji,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kr,this.blendDst=zr,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qa,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pi,this.stencilZFail=Pi,this.stencilZPass=Pi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(n.blending=this.blending),this.side!==ii&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==kr&&(n.blendSrc=this.blendSrc),this.blendDst!==zr&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qa&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Pi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Pi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class za extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new k,to=new at;class Je{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xa,this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xa&&(t.usage=this.usage),t}}class Dc extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class kc extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Se extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}}let uu=0;const sn=new pe,pr=new Ae,Ni=new k,$e=new Gs,xs=new Gs,Ie=new k;class ke extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Hn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ac(t)?kc:Dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return sn.makeRotationFromQuaternion(t),this.applyMatrix4(sn),this}rotateX(t){return sn.makeRotationX(t),this.applyMatrix4(sn),this}rotateY(t){return sn.makeRotationY(t),this.applyMatrix4(sn),this}rotateZ(t){return sn.makeRotationZ(t),this.applyMatrix4(sn),this}translate(t,e,n){return sn.makeTranslation(t,e,n),this.applyMatrix4(sn),this}scale(t,e,n){return sn.makeScale(t,e,n),this.applyMatrix4(sn),this}lookAt(t){return pr.lookAt(t),pr.updateMatrix(),this.applyMatrix4(pr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ni).negate(),this.translate(Ni.x,Ni.y,Ni.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Se(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];$e.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new No);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Ie.addVectors($e.min,xs.min),$e.expandByPoint(Ie),Ie.addVectors($e.max,xs.max),$e.expandByPoint(Ie)):($e.expandByPoint(xs.min),$e.expandByPoint(xs.max))}$e.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Ie.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Ie));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Ie.fromBufferAttribute(a,c),l&&(Ni.fromBufferAttribute(t,c),Ie.add(Ni)),i=Math.max(i,n.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new k,l[w]=new k;const c=new k,h=new k,u=new k,d=new at,p=new at,g=new at,_=new k,m=new k;function f(w,S,M){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),d.fromBufferAttribute(o,w),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,M),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),a[w].add(_),a[S].add(_),a[M].add(_),l[w].add(m),l[S].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let w=0,S=v.length;w<S;++w){const M=v[w],C=M.start,L=M.count;for(let D=C,F=C+L;D<F;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const b=new k,x=new k,E=new k,y=new k;function P(w){E.fromBufferAttribute(i,w),y.copy(E);const S=a[w];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),x.crossVectors(y,S);const C=x.dot(l[w])<0?-1:1;r.setXYZW(w,b.x,b.y,b.z,C)}for(let w=0,S=v.length;w<S;++w){const M=v[w],C=M.start,L=M.count;for(let D=C,F=C+L;D<F;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const i=new k,o=new k,r=new k,a=new k,l=new k,c=new k,h=new k,u=new k;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),o.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,o),u.subVectors(i,o),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?p=l[_]*a.data.stride+a.offset:p=l[_]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new Je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],u=o[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const al=new pe,di=new Rc,eo=new No,ll=new k,no=new k,io=new k,so=new k,mr=new k,oo=new k,cl=new k,ro=new k;class ct extends Ae{constructor(t=new ke,e=new za){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){oo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],u=o[l];h!==0&&(mr.fromBufferAttribute(u,t),r?oo.addScaledVector(mr,h):oo.addScaledVector(mr.sub(e),h))}e.add(oo)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(o),di.copy(t.ray).recast(t.near),!(eo.containsPoint(di.origin)===!1&&(di.intersectSphere(eo,ll)===null||di.origin.distanceToSquared(ll)>(t.far-t.near)**2))&&(al.copy(o).invert(),di.copy(t.ray).applyMatrix4(al),!(n.boundingBox!==null&&di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,di)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,u=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,E=b;x<E;x+=3){const y=a.getX(x),P=a.getX(x+1),w=a.getX(x+2);i=ao(this,f,t,n,c,h,u,y,P,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=a.getX(m),b=a.getX(m+1),x=a.getX(m+2);i=ao(this,r,t,n,c,h,u,v,b,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=d.length;g<_;g++){const m=d[g],f=r[m.materialIndex],v=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=v,E=b;x<E;x+=3){const y=x,P=x+1,w=x+2;i=ao(this,f,t,n,c,h,u,y,P,w),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,f=_;m<f;m+=3){const v=m,b=m+1,x=m+2;i=ao(this,r,t,n,c,h,u,v,b,x),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function du(s,t,e,n,i,o,r,a){let l;if(t.side===Ye?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===ii,a),l===null)return null;ro.copy(a),ro.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ro);return c<e.near||c>e.far?null:{distance:c,point:ro.clone(),object:s}}function ao(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,no),s.getVertexPosition(l,io),s.getVertexPosition(c,so);const h=du(s,t,e,n,no,io,so,cl);if(h){const u=new k;rn.getBarycoord(cl,no,io,so,u),i&&(h.uv=rn.getInterpolatedAttribute(i,a,l,c,u,new at)),o&&(h.uv1=rn.getInterpolatedAttribute(o,a,l,c,u,new at)),r&&(h.normal=rn.getInterpolatedAttribute(r,a,l,c,u,new k),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new k,materialIndex:0};rn.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}class Nt extends ke{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new Se(c,3)),this.setAttribute("normal",new Se(h,3)),this.setAttribute("uv",new Se(u,2));function g(_,m,f,v,b,x,E,y,P,w,S){const M=x/P,C=E/w,L=x/2,D=E/2,F=y/2,z=P+1,U=w+1;let G=0,V=0;const Z=new k;for(let K=0;K<U;K++){const j=K*C-D;for(let st=0;st<z;st++){const W=st*M-L;Z[_]=W*v,Z[m]=j*b,Z[f]=F,c.push(Z.x,Z.y,Z.z),Z[_]=0,Z[m]=0,Z[f]=y>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(st/P),u.push(1-K/w),G+=1}}for(let K=0;K<w;K++)for(let j=0;j<P;j++){const st=d+j+z*K,W=d+j+z*(K+1),O=d+(j+1)+z*(K+1),X=d+(j+1)+z*K;l.push(st,W,X),l.push(W,O,X),V+=6}a.addGroup(p,V,S),p+=V,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function as(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Oe(s){const t={};for(let e=0;e<s.length;e++){const n=as(s[e]);for(const i in n)t[i]=n[i]}return t}function fu(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function zc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const pu={clone:as,merge:Oe};var mu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=mu,this.fragmentShader=gu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=as(t.uniforms),this.uniformsGroups=fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fc extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pe,this.projectionMatrix=new pe,this.projectionMatrixInverse=new pe,this.coordinateSystem=Gn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new k,hl=new at,ul=new at;class Xe extends Fc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zo*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,hl,ul),e.subVectors(ul,hl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($o*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Bi=-90,Vi=1;class _u extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(Bi,Vi,t,e);i.layers=this.layers,this.add(i);const o=new Xe(Bi,Vi,t,e);o.layers=this.layers,this.add(o);const r=new Xe(Bi,Vi,t,e);r.layers=this.layers,this.add(r);const a=new Xe(Bi,Vi,t,e);a.layers=this.layers,this.add(a);const l=new Xe(Bi,Vi,t,e);l.layers=this.layers,this.add(l);const c=new Xe(Bi,Vi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Gn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uc extends Ve{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ns,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xu extends wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Nt(5,5,5),o=new si({name:"CubemapFromEquirect",uniforms:as(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:ei});o.uniforms.tEquirect.value=e;const r=new ct(i,o),a=e.minFilter;return e.minFilter===ti&&(e.minFilter=gn),new _u(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Fa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Xt(t),this.density=e}clone(){return new Fa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Oc extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class vu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xa,this.updateRanges=[],this.version=0,this.uuid=Hn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ue=new k;class Uo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Pn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Pn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Pn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Pn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Pn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),i=de(i,this.array),o=de(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new Je(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Uo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Nc extends Ei{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Gi;const vs=new k,Hi=new k,Wi=new k,Xi=new at,ys=new at,Bc=new pe,lo=new k,bs=new k,co=new k,dl=new at,gr=new at,fl=new at;class yu extends Ae{constructor(t=new Nc){if(super(),this.isSprite=!0,this.type="Sprite",Gi===void 0){Gi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vu(e,5);Gi.setIndex([0,1,2,0,2,3]),Gi.setAttribute("position",new Uo(n,3,0,!1)),Gi.setAttribute("uv",new Uo(n,2,3,!1))}this.geometry=Gi,this.material=t,this.center=new at(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hi.setFromMatrixScale(this.matrixWorld),Bc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hi.multiplyScalar(-Wi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;ho(lo.set(-.5,-.5,0),Wi,r,Hi,i,o),ho(bs.set(.5,-.5,0),Wi,r,Hi,i,o),ho(co.set(.5,.5,0),Wi,r,Hi,i,o),dl.set(0,0),gr.set(1,0),fl.set(1,1);let a=t.ray.intersectTriangle(lo,bs,co,!1,vs);if(a===null&&(ho(bs.set(-.5,.5,0),Wi,r,Hi,i,o),gr.set(0,1),a=t.ray.intersectTriangle(lo,co,bs,!1,vs),a===null))return;const l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:rn.getInterpolation(vs,lo,bs,co,dl,gr,fl,new at),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ho(s,t,e,n,i,o){Xi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(ys.x=o*Xi.x-i*Xi.y,ys.y=i*Xi.x+o*Xi.y):ys.copy(Xi),s.copy(t),s.x+=ys.x,s.y+=ys.y,s.applyMatrix4(Bc)}const _r=new k,bu=new k,Mu=new Kt;class xi{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=_r.subVectors(n,e).cross(bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(_r),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Mu.getNormalMatrix(t),i=this.coplanarPoint(_r).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const fi=new No,uo=new k;class Ua{constructor(t=new xi,e=new xi,n=new xi,i=new xi,o=new xi,r=new xi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Gn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],u=i[6],d=i[7],p=i[8],g=i[9],_=i[10],m=i[11],f=i[12],v=i[13],b=i[14],x=i[15];if(n[0].setComponents(l-o,d-c,m-p,x-f).normalize(),n[1].setComponents(l+o,d+c,m+p,x+f).normalize(),n[2].setComponents(l+r,d+h,m+g,x+v).normalize(),n[3].setComponents(l-r,d-h,m-g,x-v).normalize(),n[4].setComponents(l-a,d-u,m-_,x-b).normalize(),e===Gn)n[5].setComponents(l+a,d+u,m+_,x+b).normalize();else if(e===ko)n[5].setComponents(a,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(t){return fi.center.set(0,0,0),fi.radius=.7071067811865476,fi.applyMatrix4(t.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(uo.x=i.normal.x>0?t.max.x:t.min.x,uo.y=i.normal.y>0?t.max.y:t.min.y,uo.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(uo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vc extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const pl=new pe,va=new Rc,fo=new No,po=new k;class Gc extends Ae{constructor(t=new ke,e=new Vc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fo.copy(n.boundingSphere),fo.applyMatrix4(i),fo.radius+=o,t.ray.intersectsSphere(fo)===!1)return;pl.copy(i).invert(),va.copy(t.ray).applyMatrix4(pl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,r.start),p=Math.min(c.count,r.start+r.count);for(let g=d,_=p;g<_;g++){const m=c.getX(g);po.fromBufferAttribute(u,m),ml(po,m,l,i,t,e,this)}}else{const d=Math.max(0,r.start),p=Math.min(u.count,r.start+r.count);for(let g=d,_=p;g<_;g++)po.fromBufferAttribute(u,g),ml(po,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function ml(s,t,e,n,i,o,r){const a=va.distanceSqToPoint(s);if(a<e){const l=new k;va.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Vt extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Oa extends Ve{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends Ve{constructor(t,e,n,i,o,r,a,l,c,h=Qi){if(h!==Qi&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Qi&&(n=Si),n===void 0&&h===os&&(n=ss),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=l!==void 0?l:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ln{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],d=n[i+1]-h,p=(r-h)/d;return(i+p)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new at:new k);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,i=[],o=[],r=[],a=new k,l=new pe;for(let p=0;p<=t;p++){const g=p/t;i[p]=this.getTangentAt(g,new k)}o[0]=new k,r[0]=new k;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),u=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(i[p-1],i[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(te(i[p-1].dot(i[p]),-1,1));o[p].applyMatrix4(l.makeRotationAxis(a,g))}r[p].crossVectors(i[p],o[p])}if(e===!0){let p=Math.acos(te(o[0].dot(o[t]),-1,1));p/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],p*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Na extends Ln{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new at){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Su extends Na{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ba(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,u){let d=(r-o)/c-(a-o)/(c+h)+(a-r)/h,p=(a-r)/h-(l-r)/(h+u)+(l-a)/u;d*=h,p*=h,i(r,a,d,p)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const mo=new k,xr=new Ba,vr=new Ba,yr=new Ba;class wu extends Ln{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(mo.subVectors(i[0],i[1]).add(i[0]),c=mo);const u=i[a%o],d=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(mo.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=mo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),xr.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),vr.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),yr.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(xr.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),vr.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),yr.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(xr.calc(l),vr.calc(l),yr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gl(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function Tu(s,t){const e=1-s;return e*e*t}function Eu(s,t){return 2*(1-s)*s*t}function Au(s,t){return s*s*t}function Ps(s,t,e,n){return Tu(s,t)+Eu(s,e)+Au(s,n)}function Cu(s,t){const e=1-s;return e*e*e*t}function Pu(s,t){const e=1-s;return 3*e*e*s*t}function Ru(s,t){return 3*(1-s)*s*s*t}function Iu(s,t){return s*s*s*t}function Rs(s,t,e,n,i){return Cu(s,t)+Pu(s,e)+Ru(s,n)+Iu(s,i)}class Wc extends Ln{constructor(t=new at,e=new at,n=new at,i=new at){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new at){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rs(t,i.x,o.x,r.x,a.x),Rs(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Lu extends Ln{constructor(t=new k,e=new k,n=new k,i=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new k){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Rs(t,i.x,o.x,r.x,a.x),Rs(t,i.y,o.y,r.y,a.y),Rs(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xc extends Ln{constructor(t=new at,e=new at){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new at){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new at){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Du extends Ln{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yc extends Ln{constructor(t=new at,e=new at,n=new at){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new at){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ps(t,i.x,o.x,r.x),Ps(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ku extends Ln{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ps(t,i.x,o.x,r.x),Ps(t,i.y,o.y,r.y),Ps(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qc extends Ln{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new at){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],u=i[r>i.length-3?i.length-1:r+2];return n.set(gl(a,l.x,c.x,h.x,u.x),gl(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new at().fromArray(i))}return this}}var ya=Object.freeze({__proto__:null,ArcCurve:Su,CatmullRomCurve3:wu,CubicBezierCurve:Wc,CubicBezierCurve3:Lu,EllipseCurve:Na,LineCurve:Xc,LineCurve3:Du,QuadraticBezierCurve:Yc,QuadraticBezierCurve3:ku,SplineCurve:qc});class zu extends Ln{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ya[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new ya[i.type]().fromJSON(i))}return this}}class ba extends zu{constructor(t){super(),this.type="Path",this.currentPoint=new at,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xc(this.currentPoint.clone(),new at(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new Yc(this.currentPoint.clone(),new at(t,e),new at(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Wc(this.currentPoint.clone(),new at(t,e),new at(n,i),new at(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new Na(t,e,n,i,o,r,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Bo extends ke{constructor(t=[new at(0,-.5),new at(.5,0),new at(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=te(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,u=new k,d=new at,p=new k,g=new k,_=new k;let m=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let v=0;v<=e;v++){const b=n+v*h*i,x=Math.sin(b),E=Math.cos(b);for(let y=0;y<=t.length-1;y++){u.x=t[y].x*x,u.y=t[y].y,u.z=t[y].x*E,r.push(u.x,u.y,u.z),d.x=v/e,d.y=y/(t.length-1),a.push(d.x,d.y);const P=l[3*y+0]*x,w=l[3*y+1],S=l[3*y+0]*E;c.push(P,w,S)}}for(let v=0;v<e;v++)for(let b=0;b<t.length-1;b++){const x=b+v*t.length,E=x,y=x+t.length,P=x+t.length+1,w=x+1;o.push(E,y,w),o.push(P,w,y)}this.setIndex(o),this.setAttribute("position",new Se(r,3)),this.setAttribute("uv",new Se(a,2)),this.setAttribute("normal",new Se(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.points,t.segments,t.phiStart,t.phiLength)}}class Yt extends ke{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],u=[],d=[],p=[];let g=0;const _=[],m=n/2;let f=0;v(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Se(u,3)),this.setAttribute("normal",new Se(d,3)),this.setAttribute("uv",new Se(p,2));function v(){const x=new k,E=new k;let y=0;const P=(e-t)/n;for(let w=0;w<=o;w++){const S=[],M=w/o,C=M*(e-t)+t;for(let L=0;L<=i;L++){const D=L/i,F=D*l+a,z=Math.sin(F),U=Math.cos(F);E.x=C*z,E.y=-M*n+m,E.z=C*U,u.push(E.x,E.y,E.z),x.set(z,P,U).normalize(),d.push(x.x,x.y,x.z),p.push(D,1-M),S.push(g++)}_.push(S)}for(let w=0;w<i;w++)for(let S=0;S<o;S++){const M=_[S][w],C=_[S+1][w],L=_[S+1][w+1],D=_[S][w+1];(t>0||S!==0)&&(h.push(M,C,D),y+=3),(e>0||S!==o-1)&&(h.push(C,L,D),y+=3)}c.addGroup(f,y,0),f+=y}function b(x){const E=g,y=new at,P=new k;let w=0;const S=x===!0?t:e,M=x===!0?1:-1;for(let L=1;L<=i;L++)u.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),g++;const C=g;for(let L=0;L<=i;L++){const F=L/i*l+a,z=Math.cos(F),U=Math.sin(F);P.x=S*U,P.y=m*M,P.z=S*z,u.push(P.x,P.y,P.z),d.push(0,M,0),y.x=z*.5+.5,y.y=U*.5*M+.5,p.push(y.x,y.y),g++}for(let L=0;L<i;L++){const D=E+L,F=C+L;x===!0?h.push(F,F+1,D):h.push(F+1,F,D),w+=3}c.addGroup(f,w,x===!0?1:2),f+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class zs extends Yt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new zs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Zc extends ba{constructor(t){super(t),this.uuid=Hn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new ba().fromJSON(i))}return this}}const Fu={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=$c(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,u,d,p;if(n&&(o=Vu(s,t,o,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)u=s[g],d=s[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return Fs(o,r,e,a,l,p,0),r}};function $c(s,t,e,n,i){let o,r;if(i===Ju(s,t,e,n)>0)for(o=t;o<e;o+=n)r=_l(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=_l(o,s[o],s[o+1],r);return r&&Vo(r,r.next)&&(Os(r),r=r.next),r}function Ti(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Vo(e,e.next)||be(e.prev,e,e.next)===0)){if(Os(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Fs(s,t,e,n,i,o,r){if(!s)return;!r&&o&&Yu(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Ou(s,n,i,o):Uu(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Os(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=Nu(Ti(s),t,e),Fs(s,t,e,n,i,o,2)):r===2&&Bu(s,t,e,n,i,o):Fs(Ti(s),t,e,n,i,o,1);break}}}function Uu(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,u=a<l?a<c?a:c:l<c?l:c,d=i>o?i>r?i:r:o>r?o:r,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ki(i,a,o,l,r,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ou(s,t,e,n){const i=s.prev,o=s,r=s.next;if(be(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,u=o.y,d=r.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,_=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=Ma(p,g,t,e,n),v=Ma(_,m,t,e,n);let b=s.prevZ,x=s.nextZ;for(;b&&b.z>=f&&x&&x.z<=v;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&Ki(a,h,l,u,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Ki(a,h,l,u,c,d,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&Ki(a,h,l,u,c,d,b.x,b.y)&&be(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=v;){if(x.x>=p&&x.x<=_&&x.y>=g&&x.y<=m&&x!==i&&x!==r&&Ki(a,h,l,u,c,d,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Nu(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!Vo(i,o)&&Kc(i,n,n.next,o)&&Us(i,o)&&Us(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Os(n),Os(n.next),n=s=o),n=n.next}while(n!==s);return Ti(n)}function Bu(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&$u(r,a)){let l=jc(r,a);r=Ti(r,r.next),l=Ti(l,l.next),Fs(r,t,e,n,i,o,0),Fs(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function Vu(s,t,e,n){const i=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=$c(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(Zu(c));for(i.sort(Gu),o=0;o<i.length;o++)e=Hu(i[o],e);return e}function Gu(s,t){return s.x-t.x}function Hu(s,t){const e=Wu(s,t);if(!e)return t;const n=jc(e,s);return Ti(n,n.next),Ti(e,e.next)}function Wu(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=o&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,u;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&Ki(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(u=Math.abs(r-e.y)/(o-e.x),Us(e,s)&&(u<h||u===h&&(e.x>i.x||e.x===i.x&&Xu(i,e)))&&(i=e,h=u)),e=e.next;while(e!==a);return i}function Xu(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Yu(s,t,e,n){let i=s;do i.z===0&&(i.z=Ma(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,qu(i)}function qu(s){let t,e,n,i,o,r,a,l,c=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,c*=2}while(r>1);return s}function Ma(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Ki(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function $u(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Ku(s,t)&&(Us(s,t)&&Us(t,s)&&ju(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Vo(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Vo(s,t){return s.x===t.x&&s.y===t.y}function Kc(s,t,e,n){const i=_o(be(s,t,e)),o=_o(be(s,t,n)),r=_o(be(e,n,s)),a=_o(be(e,n,t));return!!(i!==o&&r!==a||i===0&&go(s,e,t)||o===0&&go(s,n,t)||r===0&&go(e,s,n)||a===0&&go(e,t,n))}function go(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function _o(s){return s>0?1:s<0?-1:0}function Ku(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Kc(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Us(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function ju(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function jc(s,t){const e=new Sa(s.i,s.x,s.y),n=new Sa(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function _l(s,t,e,n){const i=new Sa(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Os(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Sa(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ju(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Is{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Is.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];xl(t),vl(n,t);let r=t.length;e.forEach(xl);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,vl(n,e[l]);const a=Fu.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function xl(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function vl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Va extends ke{constructor(t=new Zc([new at(.5,.5),new at(-.5,.5),new at(-.5,-.5),new at(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new Se(i,3)),this.setAttribute("uv",new Se(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Qu;let b,x=!1,E,y,P,w;f&&(b=f.getSpacedPoints(h),x=!0,d=!1,E=f.computeFrenetFrames(h,!1),y=new k,P=new k,w=new k),d||(m=0,p=0,g=0,_=0);const S=a.extractPoints(c);let M=S.shape;const C=S.holes;if(!Is.isClockWise(M)){M=M.reverse();for(let nt=0,dt=C.length;nt<dt;nt++){const I=C[nt];Is.isClockWise(I)&&(C[nt]=I.reverse())}}const D=Is.triangulateShape(M,C),F=M;for(let nt=0,dt=C.length;nt<dt;nt++){const I=C[nt];M=M.concat(I)}function z(nt,dt,I){return dt||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(dt,I)}const U=M.length,G=D.length;function V(nt,dt,I){let kt,lt,At;const it=nt.x-dt.x,Gt=nt.y-dt.y,bt=I.x-nt.x,R=I.y-nt.y,T=it*it+Gt*Gt,Y=it*R-Gt*bt;if(Math.abs(Y)>Number.EPSILON){const tt=Math.sqrt(T),ot=Math.sqrt(bt*bt+R*R),Q=dt.x-Gt/tt,Dt=dt.y+it/tt,xt=I.x-R/ot,Et=I.y+bt/ot,Jt=((xt-Q)*R-(Et-Dt)*bt)/(it*R-Gt*bt);kt=Q+it*Jt-nt.x,lt=Dt+Gt*Jt-nt.y;const ut=kt*kt+lt*lt;if(ut<=2)return new at(kt,lt);At=Math.sqrt(ut/2)}else{let tt=!1;it>Number.EPSILON?bt>Number.EPSILON&&(tt=!0):it<-Number.EPSILON?bt<-Number.EPSILON&&(tt=!0):Math.sign(Gt)===Math.sign(R)&&(tt=!0),tt?(kt=-Gt,lt=it,At=Math.sqrt(T)):(kt=it,lt=Gt,At=Math.sqrt(T/2))}return new at(kt/At,lt/At)}const Z=[];for(let nt=0,dt=F.length,I=dt-1,kt=nt+1;nt<dt;nt++,I++,kt++)I===dt&&(I=0),kt===dt&&(kt=0),Z[nt]=V(F[nt],F[I],F[kt]);const K=[];let j,st=Z.concat();for(let nt=0,dt=C.length;nt<dt;nt++){const I=C[nt];j=[];for(let kt=0,lt=I.length,At=lt-1,it=kt+1;kt<lt;kt++,At++,it++)At===lt&&(At=0),it===lt&&(it=0),j[kt]=V(I[kt],I[At],I[it]);K.push(j),st=st.concat(j)}for(let nt=0;nt<m;nt++){const dt=nt/m,I=p*Math.cos(dt*Math.PI/2),kt=g*Math.sin(dt*Math.PI/2)+_;for(let lt=0,At=F.length;lt<At;lt++){const it=z(F[lt],Z[lt],kt);rt(it.x,it.y,-I)}for(let lt=0,At=C.length;lt<At;lt++){const it=C[lt];j=K[lt];for(let Gt=0,bt=it.length;Gt<bt;Gt++){const R=z(it[Gt],j[Gt],kt);rt(R.x,R.y,-I)}}}const W=g+_;for(let nt=0;nt<U;nt++){const dt=d?z(M[nt],st[nt],W):M[nt];x?(P.copy(E.normals[0]).multiplyScalar(dt.x),y.copy(E.binormals[0]).multiplyScalar(dt.y),w.copy(b[0]).add(P).add(y),rt(w.x,w.y,w.z)):rt(dt.x,dt.y,0)}for(let nt=1;nt<=h;nt++)for(let dt=0;dt<U;dt++){const I=d?z(M[dt],st[dt],W):M[dt];x?(P.copy(E.normals[nt]).multiplyScalar(I.x),y.copy(E.binormals[nt]).multiplyScalar(I.y),w.copy(b[nt]).add(P).add(y),rt(w.x,w.y,w.z)):rt(I.x,I.y,u/h*nt)}for(let nt=m-1;nt>=0;nt--){const dt=nt/m,I=p*Math.cos(dt*Math.PI/2),kt=g*Math.sin(dt*Math.PI/2)+_;for(let lt=0,At=F.length;lt<At;lt++){const it=z(F[lt],Z[lt],kt);rt(it.x,it.y,u+I)}for(let lt=0,At=C.length;lt<At;lt++){const it=C[lt];j=K[lt];for(let Gt=0,bt=it.length;Gt<bt;Gt++){const R=z(it[Gt],j[Gt],kt);x?rt(R.x,R.y+b[h-1].y,b[h-1].x+I):rt(R.x,R.y,u+I)}}}O(),X();function O(){const nt=i.length/3;if(d){let dt=0,I=U*dt;for(let kt=0;kt<G;kt++){const lt=D[kt];wt(lt[2]+I,lt[1]+I,lt[0]+I)}dt=h+m*2,I=U*dt;for(let kt=0;kt<G;kt++){const lt=D[kt];wt(lt[0]+I,lt[1]+I,lt[2]+I)}}else{for(let dt=0;dt<G;dt++){const I=D[dt];wt(I[2],I[1],I[0])}for(let dt=0;dt<G;dt++){const I=D[dt];wt(I[0]+U*h,I[1]+U*h,I[2]+U*h)}}n.addGroup(nt,i.length/3-nt,0)}function X(){const nt=i.length/3;let dt=0;ft(F,dt),dt+=F.length;for(let I=0,kt=C.length;I<kt;I++){const lt=C[I];ft(lt,dt),dt+=lt.length}n.addGroup(nt,i.length/3-nt,1)}function ft(nt,dt){let I=nt.length;for(;--I>=0;){const kt=I;let lt=I-1;lt<0&&(lt=nt.length-1);for(let At=0,it=h+m*2;At<it;At++){const Gt=U*At,bt=U*(At+1),R=dt+kt+Gt,T=dt+lt+Gt,Y=dt+lt+bt,tt=dt+kt+bt;Ft(R,T,Y,tt)}}}function rt(nt,dt,I){l.push(nt),l.push(dt),l.push(I)}function wt(nt,dt,I){Lt(nt),Lt(dt),Lt(I);const kt=i.length/3,lt=v.generateTopUV(n,i,kt-3,kt-2,kt-1);ie(lt[0]),ie(lt[1]),ie(lt[2])}function Ft(nt,dt,I,kt){Lt(nt),Lt(dt),Lt(kt),Lt(dt),Lt(I),Lt(kt);const lt=i.length/3,At=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);ie(At[0]),ie(At[1]),ie(At[3]),ie(At[1]),ie(At[2]),ie(At[3])}function Lt(nt){i.push(l[nt*3+0]),i.push(l[nt*3+1]),i.push(l[nt*3+2])}function ie(nt){o.push(nt.x),o.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return td(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ya[i.type]().fromJSON(i)),new Va(n,t.options)}}const Qu={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new at(o,r),new at(a,l),new at(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[i*3],p=t[i*3+1],g=t[i*3+2],_=t[o*3],m=t[o*3+1],f=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new at(r,1-l),new at(c,1-u),new at(d,1-g),new at(_,1-f)]:[new at(a,1-l),new at(h,1-u),new at(p,1-g),new at(m,1-f)]}};function td(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Hs extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],_=[],m=[];for(let f=0;f<h;f++){const v=f*d-r;for(let b=0;b<c;b++){const x=b*u-o;g.push(x,-v,0),_.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let v=0;v<a;v++){const b=v+c*f,x=v+c*(f+1),E=v+1+c*(f+1),y=v+1+c*f;p.push(b,x,y),p.push(x,E,y)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.width,t.height,t.widthSegments,t.heightSegments)}}class Me extends ke{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],u=new k,d=new k,p=[],g=[],_=[],m=[];for(let f=0;f<=n;f++){const v=[],b=f/n;let x=0;f===0&&r===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let E=0;E<=e;E++){const y=E/e;u.x=-t*Math.cos(i+y*o)*Math.sin(r+b*a),u.y=t*Math.cos(r+b*a),u.z=t*Math.sin(i+y*o)*Math.sin(r+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(y+x,1-b),v.push(c++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){const b=h[f][v+1],x=h[f][v],E=h[f+1][v],y=h[f+1][v+1];(f!==0||r>0)&&p.push(b,x,y),(f!==n-1||l<Math.PI)&&p.push(x,E,y)}this.setIndex(p),this.setAttribute("position",new Se(g,3)),this.setAttribute("normal",new Se(_,3)),this.setAttribute("uv",new Se(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Xn extends ke{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new k,u=new k,d=new k;for(let p=0;p<=n;p++)for(let g=0;g<=i;g++){const _=g/i*o,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=i;g++){const _=(i+1)*p+g-1,m=(i+1)*(p-1)+g-1,f=(i+1)*(p-1)+g,v=(i+1)*p+g;r.push(_,m,v),r.push(m,f,v)}this.setIndex(r),this.setAttribute("position",new Se(a,3)),this.setAttribute("normal",new Se(l,3)),this.setAttribute("uv",new Se(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class zt extends Ei{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Xt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ed extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class nd extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Go extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class id extends Go{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const br=new pe,yl=new k,bl=new k;class Jc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.map=null,this.mapPass=null,this.matrix=new pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ua,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;yl.setFromMatrixPosition(t.matrixWorld),e.position.copy(yl),bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bl),e.updateMatrixWorld(),br.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(br),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(br)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class sd extends Jc{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=zo*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class od extends Go{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new sd}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ml=new pe,Ms=new k,Mr=new k;class rd extends Jc{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new at(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ms.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ms),Mr.copy(n.position),Mr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mr),n.updateMatrixWorld(),i.makeTranslation(-Ms.x,-Ms.y,-Ms.z),Ml.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ml)}}class Ls extends Go{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new rd}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ad extends Fc{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ld extends Go{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class cd extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Sl(s,t,e,n){const i=hd(n);switch(e){case xc:return s*t;case yc:return s*t;case bc:return s*t*2;case Mc:return s*t/i.components*i.byteLength;case La:return s*t/i.components*i.byteLength;case Sc:return s*t*2/i.components*i.byteLength;case Da:return s*t*2/i.components*i.byteLength;case vc:return s*t*3/i.components*i.byteLength;case _n:return s*t*4/i.components*i.byteLength;case ka:return s*t*4/i.components*i.byteLength;case Eo:case Ao:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Co:case Po:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case qr:case $r:return Math.max(s,16)*Math.max(t,8)/4;case Yr:case Zr:return Math.max(s,8)*Math.max(t,8)/2;case Kr:case jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Jr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ta:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ea:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case na:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ia:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case sa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ra:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case aa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case la:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ca:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ha:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case ua:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case da:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ro:case fa:case pa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wc:case ma:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ga:case _a:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hd(s){switch(s){case Yn:case mc:return{byteLength:1,components:1};case ks:case gc:case Bs:return{byteLength:2,components:1};case Ra:case Ia:return{byteLength:2,components:4};case Si:case Pa:case Vn:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ca}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ca);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Qc(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function ud(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,a),u.length===0)s.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fd=`#ifdef USE_ALPHAHASH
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
#endif`,pd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,md=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_d=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xd=`#ifdef USE_AOMAP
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
#endif`,vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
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
#endif`,bd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ed=`#ifdef USE_BUMPMAP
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,zd=`#define PI 3.141592653589793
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
} // validated`,Fd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wd=`#ifdef USE_ENVMAP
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
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qd=`#ifdef USE_GRADIENTMAP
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
}`,tf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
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
#endif`,of=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,af=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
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
#endif`,uf=`struct PhysicalMaterial {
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
}`,df=`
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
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
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_f=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Af=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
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
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,If=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zf=`#ifdef USE_NORMALMAP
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
#endif`,Ff=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Gf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qf=`#ifdef USE_SKINNING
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
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ep=`#ifdef USE_SKINNING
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
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ip=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#ifdef USE_TRANSMISSION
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fp=`uniform sampler2D t2D;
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
}`,pp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`#include <common>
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
}`,vp=`#if DEPTH_PACKING == 3200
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
}`,yp=`#define DISTANCE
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
}`,bp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`uniform float scale;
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
}`,Tp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#define LAMBERT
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
}`,Pp=`#define LAMBERT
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
}`,Rp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define NORMAL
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
}`,kp=`#define PHONG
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
}`,zp=`#define PHONG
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
}`,Fp=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Np=`#define TOON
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
}`,Bp=`uniform float size;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Gp=`#include <common>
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
}`,Hp=`uniform vec3 color;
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
}`,Wp=`uniform float rotation;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:dd,alphahash_pars_fragment:fd,alphamap_fragment:pd,alphamap_pars_fragment:md,alphatest_fragment:gd,alphatest_pars_fragment:_d,aomap_fragment:xd,aomap_pars_fragment:vd,batching_pars_vertex:yd,batching_vertex:bd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:wd,iridescence_fragment:Td,bumpmap_pars_fragment:Ed,clipping_planes_fragment:Ad,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Rd,color_fragment:Id,color_pars_fragment:Ld,color_pars_vertex:Dd,color_vertex:kd,common:zd,cube_uv_reflection_fragment:Fd,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Od,displacementmap_vertex:Nd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Vd,colorspace_fragment:Gd,colorspace_pars_fragment:Hd,envmap_fragment:Wd,envmap_common_pars_fragment:Xd,envmap_pars_fragment:Yd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:of,envmap_vertex:Zd,fog_vertex:$d,fog_pars_vertex:Kd,fog_fragment:jd,fog_pars_fragment:Jd,gradientmap_pars_fragment:Qd,lightmap_pars_fragment:tf,lights_lambert_fragment:ef,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:rf,lights_toon_pars_fragment:af,lights_phong_fragment:lf,lights_phong_pars_fragment:cf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,logdepthbuf_fragment:mf,logdepthbuf_pars_fragment:gf,logdepthbuf_pars_vertex:_f,logdepthbuf_vertex:xf,map_fragment:vf,map_pars_fragment:yf,map_particle_fragment:bf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:wf,morphinstance_vertex:Tf,morphcolor_vertex:Ef,morphnormal_vertex:Af,morphtarget_pars_vertex:Cf,morphtarget_vertex:Pf,normal_fragment_begin:Rf,normal_fragment_maps:If,normal_pars_fragment:Lf,normal_pars_vertex:Df,normal_vertex:kf,normalmap_pars_fragment:zf,clearcoat_normal_fragment_begin:Ff,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Nf,opaque_fragment:Bf,packing:Vf,premultiplied_alpha_fragment:Gf,project_vertex:Hf,dithering_fragment:Wf,dithering_pars_fragment:Xf,roughnessmap_fragment:Yf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Zf,shadowmap_pars_vertex:$f,shadowmap_vertex:Kf,shadowmask_pars_fragment:jf,skinbase_vertex:Jf,skinning_pars_vertex:Qf,skinning_vertex:tp,skinnormal_vertex:ep,specularmap_fragment:np,specularmap_pars_fragment:ip,tonemapping_fragment:sp,tonemapping_pars_fragment:op,transmission_fragment:rp,transmission_pars_fragment:ap,uv_pars_fragment:lp,uv_pars_vertex:cp,uv_vertex:hp,worldpos_vertex:up,background_vert:dp,background_frag:fp,backgroundCube_vert:pp,backgroundCube_frag:mp,cube_vert:gp,cube_frag:_p,depth_vert:xp,depth_frag:vp,distanceRGBA_vert:yp,distanceRGBA_frag:bp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:wp,linedashed_frag:Tp,meshbasic_vert:Ep,meshbasic_frag:Ap,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Rp,meshmatcap_frag:Ip,meshnormal_vert:Lp,meshnormal_frag:Dp,meshphong_vert:kp,meshphong_frag:zp,meshphysical_vert:Fp,meshphysical_frag:Up,meshtoon_vert:Op,meshtoon_frag:Np,points_vert:Bp,points_frag:Vp,shadow_vert:Gp,shadow_frag:Hp,sprite_vert:Wp,sprite_frag:Xp},_t={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},En={basic:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Oe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Oe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Oe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Xt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Oe([_t.points,_t.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Oe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Oe([_t.common,_t.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Oe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Oe([_t.sprite,_t.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Oe([_t.common,_t.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Oe([_t.lights,_t.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};En.physical={uniforms:Oe([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const xo={r:0,b:0,g:0},pi=new vn,Yp=new pe;function qp(s,t,e,n,i,o,r){const a=new Xt(0);let l=o===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function _(b){let x=!1;const E=g(b);E===null?f(a,l):E&&E.isColor&&(f(E,1),x=!0);const y=s.xr.getEnvironmentBlendMode();y==="additive"?n.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,x){const E=g(x);E&&(E.isCubeTexture||E.mapping===Oo)?(h===void 0&&(h=new ct(new Nt(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:as(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(y,P,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),pi.copy(x.backgroundRotation),pi.x*=-1,pi.y*=-1,pi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(pi.y*=-1,pi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yp.makeRotationFromEuler(pi)),h.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,(u!==E||d!==E.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ct(new Hs(2,2),new si({name:"BackgroundMaterial",uniforms:as(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=se.getTransfer(E.colorSpace)!==ue,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||d!==E.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,u=E,d=E.version,p=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,x){b.getRGB(xo,zc(s)),n.buffers.color.setClear(xo.r,xo.g,xo.b,x,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(a,l)},render:_,addToRenderList:m,dispose:v}}function Zp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let o=i,r=!1;function a(M,C,L,D,F){let z=!1;const U=u(D,L,C);o!==U&&(o=U,c(o.object)),z=p(M,D,L,F),z&&g(M,D,L,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(z||r)&&(r=!1,x(M,C,L,D),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,C,L){const D=L.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let z=F[C.id];z===void 0&&(z={},F[C.id]=z);let U=z[D];return U===void 0&&(U=d(l()),z[D]=U),U}function d(M){const C=[],L=[],D=[];for(let F=0;F<e;F++)C[F]=0,L[F]=0,D[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:L,attributeDivisors:D,object:M,attributes:{},index:null}}function p(M,C,L,D){const F=o.attributes,z=C.attributes;let U=0;const G=L.getAttributes();for(const V in G)if(G[V].location>=0){const K=F[V];let j=z[V];if(j===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),K===void 0||K.attribute!==j||j&&K.data!==j.data)return!0;U++}return o.attributesNum!==U||o.index!==D}function g(M,C,L,D){const F={},z=C.attributes;let U=0;const G=L.getAttributes();for(const V in G)if(G[V].location>=0){let K=z[V];K===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));const j={};j.attribute=K,K&&K.data&&(j.data=K.data),F[V]=j,U++}o.attributes=F,o.attributesNum=U,o.index=D}function _(){const M=o.newAttributes;for(let C=0,L=M.length;C<L;C++)M[C]=0}function m(M){f(M,0)}function f(M,C){const L=o.newAttributes,D=o.enabledAttributes,F=o.attributeDivisors;L[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),F[M]!==C&&(s.vertexAttribDivisor(M,C),F[M]=C)}function v(){const M=o.newAttributes,C=o.enabledAttributes;for(let L=0,D=C.length;L<D;L++)C[L]!==M[L]&&(s.disableVertexAttribArray(L),C[L]=0)}function b(M,C,L,D,F,z,U){U===!0?s.vertexAttribIPointer(M,C,L,F,z):s.vertexAttribPointer(M,C,L,D,F,z)}function x(M,C,L,D){_();const F=D.attributes,z=L.getAttributes(),U=C.defaultAttributeValues;for(const G in z){const V=z[G];if(V.location>=0){let Z=F[G];if(Z===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(Z=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(Z=M.instanceColor)),Z!==void 0){const K=Z.normalized,j=Z.itemSize,st=t.get(Z);if(st===void 0)continue;const W=st.buffer,O=st.type,X=st.bytesPerElement,ft=O===s.INT||O===s.UNSIGNED_INT||Z.gpuType===Pa;if(Z.isInterleavedBufferAttribute){const rt=Z.data,wt=rt.stride,Ft=Z.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<V.locationSize;Lt++)f(V.location+Lt,rt.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<V.locationSize;Lt++)m(V.location+Lt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let Lt=0;Lt<V.locationSize;Lt++)b(V.location+Lt,j/V.locationSize,O,K,wt*X,(Ft+j/V.locationSize*Lt)*X,ft)}else{if(Z.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)f(V.location+rt,Z.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let rt=0;rt<V.locationSize;rt++)m(V.location+rt);s.bindBuffer(s.ARRAY_BUFFER,W);for(let rt=0;rt<V.locationSize;rt++)b(V.location+rt,j/V.locationSize,O,K,j*X,j/V.locationSize*rt*X,ft)}}else if(U!==void 0){const K=U[G];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(V.location,K);break;case 3:s.vertexAttrib3fv(V.location,K);break;case 4:s.vertexAttrib4fv(V.location,K);break;default:s.vertexAttrib1fv(V.location,K)}}}}v()}function E(){w();for(const M in n){const C=n[M];for(const L in C){const D=C[L];for(const F in D)h(D[F].object),delete D[F];delete C[L]}delete n[M]}}function y(M){if(n[M.id]===void 0)return;const C=n[M.id];for(const L in C){const D=C[L];for(const F in D)h(D[F].object),delete D[F];delete C[L]}delete n[M.id]}function P(M){for(const C in n){const L=n[C];if(L[M.id]===void 0)continue;const D=L[M.id];for(const F in D)h(D[F].object),delete D[F];delete L[M.id]}}function w(){S(),r=!0,o!==i&&(o=i,c(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function $p(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Kp(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){return!(P!==_n&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const w=P===Bs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Yn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Vn&&!w)}function l(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,y=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:v,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:E,maxSamples:y}}function jp(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new xi,a=new Kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,f=s.get(u);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{const v=o?0:n,b=v*4;let x=f.clippingState||null;l.value=x,x=h(g,d,b,p);for(let E=0;E!==b;++E)x[E]=e[E];f.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const f=p+_*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,x=p;b!==_;++b,x+=4)r.copy(u[b]).applyMatrix4(v,a),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Jp(s){let t=new WeakMap;function e(r,a){return a===Hr?r.mapping=ns:a===Wr&&(r.mapping=is),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Hr||a===Wr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new xu(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const ji=4,wl=[.125,.215,.35,.446,.526,.582],bi=20,Sr=new ad,Tl=new Xt;let wr=null,Tr=0,Er=0,Ar=!1;const vi=(1+Math.sqrt(5))/2,Yi=1/vi,El=[new k(-vi,Yi,0),new k(vi,Yi,0),new k(-Yi,0,vi),new k(Yi,0,vi),new k(0,vi,-Yi),new k(0,vi,Yi),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class wa{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){wr=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Tr,Er),this._renderer.xr.enabled=Ar,t.scissorTest=!1,vo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ns||t.mapping===is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Tr=this._renderer.getActiveCubeFace(),Er=this._renderer.getActiveMipmapLevel(),Ar=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:Bs,format:_n,colorSpace:rs,depthBuffer:!1},i=Al(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Al(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(o)),this._blurMaterial=tm(o,t,e)}return i}_compileMaterial(t){const e=new ct(this._lodPlanes[0],t);this._renderer.compile(e,Sr)}_sceneToCubeUV(t,e,n,i){const a=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Tl),h.toneMapping=ni,h.autoClear=!1;const p=new za({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),g=new ct(new Nt,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(Tl),_=!0);for(let f=0;f<6;f++){const v=f%3;v===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):v===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const b=this._cubeSize;vo(i,v*b,f>2?b:0,b,b),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ns||t.mapping===is;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new ct(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;vo(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Sr)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=El[(i-o-1)%El.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ct(this._lodPlanes[i],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*bi-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):bi;m>bi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bi}`);const f=[];let v=0;for(let P=0;P<bi;++P){const w=P/_,S=Math.exp(-w*w/2);f.push(S),P===0?v+=S:P<m&&(v+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/v;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=r==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const x=this._sizeLods[i],E=3*x*(i>b-ji?i-b+ji:0),y=4*(this._cubeSize-x);vo(e,E,y,3*x,2*x),l.setRenderTarget(e),l.render(u,Sr)}}function Qp(s){const t=[],e=[],n=[];let i=s;const o=s-ji+1+wl.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-ji?l=wl[r-s+ji-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,_=3,m=2,f=1,v=new Float32Array(_*g*p),b=new Float32Array(m*g*p),x=new Float32Array(f*g*p);for(let y=0;y<p;y++){const P=y%3*2/3-1,w=y>2?0:-1,S=[P,w,0,P+2/3,w,0,P+2/3,w+1,0,P,w,0,P+2/3,w+1,0,P,w+1,0];v.set(S,_*g*y),b.set(d,m*g*y);const M=[y,y,y,y,y,y];x.set(M,f*g*y)}const E=new ke;E.setAttribute("position",new Je(v,_)),E.setAttribute("uv",new Je(b,m)),E.setAttribute("faceIndex",new Je(x,f)),t.push(E),i>ji&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Al(s,t,e){const n=new wi(s,t,e);return n.texture.mapping=Oo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function tm(s,t,e){const n=new Float32Array(bi),i=new k(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:bi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Cl(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ga(),fragmentShader:`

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
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Pl(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ga(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ei,depthTest:!1,depthWrite:!1})}function Ga(){return`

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
	`}function em(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Hr||l===Wr,h=l===ns||l===is;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new wa(s)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new wa(s)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function nm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Zi("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function im(s,t,e,n){const i={},o=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete i[d.id];const p=o.get(d);p&&(t.remove(p),o.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return i[d.id]===!0||(d.addEventListener("dispose",r),i[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const p in d)t.update(d[p],s.ARRAY_BUFFER)}function c(u){const d=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const v=p.array;_=p.version;for(let b=0,x=v.length;b<x;b+=3){const E=v[b+0],y=v[b+1],P=v[b+2];d.push(E,y,y,P,P,E)}}else if(g!==void 0){const v=g.array;_=g.version;for(let b=0,x=v.length/3-1;b<x;b+=3){const E=b+0,y=b+1,P=b+2;d.push(E,y,y,P,P,E)}}else return;const m=new(Ac(d)?kc:Dc)(d,1);m.version=_;const f=o.get(u);f&&t.remove(f),o.set(u,m)}function h(u){const d=o.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return o.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function sm(s,t,e){let n;function i(d){n=d}let o,r;function a(d){o=d.type,r=d.bytesPerElement}function l(d,p){s.drawElements(n,p,o,d*r),e.update(p,n,1)}function c(d,p,g){g!==0&&(s.drawElementsInstanced(n,p,o,d*r,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/r,p[f],_[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,o,d,0,_,0,g);let f=0;for(let v=0;v<g;v++)f+=p[v]*_[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function om(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function rm(s,t,e){const n=new WeakMap,i=new fe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var p=M;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],v=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let x=0;g===!0&&(x=1),_===!0&&(x=2),m===!0&&(x=3);let E=a.attributes.position.count*x,y=1;E>t.maxTextureSize&&(y=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const P=new Float32Array(E*y*4*u),w=new Pc(P,E,y,u);w.type=Vn,w.needsUpdate=!0;const S=x*4;for(let C=0;C<u;C++){const L=f[C],D=v[C],F=b[C],z=E*y*4*C;for(let U=0;U<L.count;U++){const G=U*S;g===!0&&(i.fromBufferAttribute(L,U),P[z+G+0]=i.x,P[z+G+1]=i.y,P[z+G+2]=i.z,P[z+G+3]=0),_===!0&&(i.fromBufferAttribute(D,U),P[z+G+4]=i.x,P[z+G+5]=i.y,P[z+G+6]=i.z,P[z+G+7]=0),m===!0&&(i.fromBufferAttribute(F,U),P[z+G+8]=i.x,P[z+G+9]=i.y,P[z+G+10]=i.z,P[z+G+11]=F.itemSize===4?i.w:1)}}d={count:u,texture:w,size:new at(E,y)},n.set(a,d),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:o}}function am(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(i.get(u)!==c&&(t.update(u),i.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return u}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const th=new Ve,Rl=new Hc(1,1),eh=new Pc,nh=new nu,ih=new Uc,Il=[],Ll=[],Dl=new Float32Array(16),kl=new Float32Array(9),zl=new Float32Array(4);function cs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Il[i];if(o===void 0&&(o=new Float32Array(i),Il[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Ce(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ho(s,t){let e=Ll[t];e===void 0&&(e=new Int32Array(t),Ll[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function lm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function um(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function dm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;zl.set(n),s.uniformMatrix2fv(this.addr,!1,zl),Pe(e,n)}}function fm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;kl.set(n),s.uniformMatrix3fv(this.addr,!1,kl),Pe(e,n)}}function pm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,n))return;Dl.set(n),s.uniformMatrix4fv(this.addr,!1,Dl),Pe(e,n)}}function mm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function gm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function vm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ym(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function bm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function Mm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function Sm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Rl.compareFunction=Ec,o=Rl):o=th,e.setTexture2D(t||o,i)}function wm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||nh,i)}function Tm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||ih,i)}function Em(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||eh,i)}function Am(s){switch(s){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return _m;case 35669:case 35673:return xm;case 5125:return vm;case 36294:return ym;case 36295:return bm;case 36296:return Mm;case 35678:case 36198:case 36298:case 36306:case 35682:return Sm;case 35679:case 36299:case 36307:return wm;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return Em}}function Cm(s,t){s.uniform1fv(this.addr,t)}function Pm(s,t){const e=cs(t,this.size,2);s.uniform2fv(this.addr,e)}function Rm(s,t){const e=cs(t,this.size,3);s.uniform3fv(this.addr,e)}function Im(s,t){const e=cs(t,this.size,4);s.uniform4fv(this.addr,e)}function Lm(s,t){const e=cs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Dm(s,t){const e=cs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function km(s,t){const e=cs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function zm(s,t){s.uniform1iv(this.addr,t)}function Fm(s,t){s.uniform2iv(this.addr,t)}function Um(s,t){s.uniform3iv(this.addr,t)}function Om(s,t){s.uniform4iv(this.addr,t)}function Nm(s,t){s.uniform1uiv(this.addr,t)}function Bm(s,t){s.uniform2uiv(this.addr,t)}function Vm(s,t){s.uniform3uiv(this.addr,t)}function Gm(s,t){s.uniform4uiv(this.addr,t)}function Hm(s,t,e){const n=this.cache,i=t.length,o=Ho(e,i);Ce(n,o)||(s.uniform1iv(this.addr,o),Pe(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||th,o[r])}function Wm(s,t,e){const n=this.cache,i=t.length,o=Ho(e,i);Ce(n,o)||(s.uniform1iv(this.addr,o),Pe(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||nh,o[r])}function Xm(s,t,e){const n=this.cache,i=t.length,o=Ho(e,i);Ce(n,o)||(s.uniform1iv(this.addr,o),Pe(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||ih,o[r])}function Ym(s,t,e){const n=this.cache,i=t.length,o=Ho(e,i);Ce(n,o)||(s.uniform1iv(this.addr,o),Pe(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||eh,o[r])}function qm(s){switch(s){case 5126:return Cm;case 35664:return Pm;case 35665:return Rm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return km;case 5124:case 35670:return zm;case 35667:case 35671:return Fm;case 35668:case 35672:return Um;case 35669:case 35673:return Om;case 5125:return Nm;case 36294:return Bm;case 36295:return Vm;case 36296:return Gm;case 35678:case 36198:case 36298:case 36306:case 35682:return Hm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return Ym}}class Zm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}}class $m{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qm(e.type)}}class Km{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Cr=/(\w+)(\])?(\[|\.)?/g;function Fl(s,t){s.seq.push(t),s.map[t.id]=t}function jm(s,t,e){const n=s.name,i=n.length;for(Cr.lastIndex=0;;){const o=Cr.exec(n),r=Cr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Fl(e,c===void 0?new Zm(a,s,t):new $m(a,s,t));break}else{let u=e.map[a];u===void 0&&(u=new Km(a),Fl(e,u)),e=u}}}class Io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);jm(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Ul(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Jm=37297;let Qm=0;function t0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Ol=new Kt;function e0(s){se._getMatrix(Ol,se.workingColorSpace,s);const t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(s)){case Do:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+t0(s.getShaderSource(t),r)}else return i}function n0(s,t){const e=e0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function i0(s,t){let e;switch(t){case Ph:e="Linear";break;case Rh:e="Reinhard";break;case Ih:e="Cineon";break;case fc:e="ACESFilmic";break;case Dh:e="AgX";break;case kh:e="Neutral";break;case Lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yo=new k;function s0(){se.getLuminanceCoefficients(yo);const s=yo.x.toFixed(4),t=yo.y.toFixed(4),e=yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function o0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(As).join(`
`)}function r0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function a0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function As(s){return s!==""}function Bl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const l0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ta(s){return s.replace(l0,h0)}const c0=new Map;function h0(s,t){let e=jt[t];if(e===void 0){const n=c0.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ta(e)}const u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(s){return s.replace(u0,d0)}function d0(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function Hl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function f0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===hc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===uc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function p0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ns:case is:t="ENVMAP_TYPE_CUBE";break;case Oo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function m0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case is:t="ENVMAP_MODE_REFRACTION";break}return t}function g0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case dc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ah:t="ENVMAP_BLENDING_MIX";break;case Ch:t="ENVMAP_BLENDING_ADD";break}return t}function _0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function x0(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=f0(e),c=p0(e),h=m0(e),u=g0(e),d=_0(e),p=o0(e),g=r0(o),_=i.createProgram();let m,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(As).join(`
`),f.length>0&&(f+=`
`)):(m=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(As).join(`
`),f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?jt.tonemapping_pars_fragment:"",e.toneMapping!==ni?i0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,n0("linearToOutputTexel",e.outputColorSpace),s0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(As).join(`
`)),r=Ta(r),r=Bl(r,e),r=Vl(r,e),a=Ta(a),a=Bl(a,e),a=Vl(a,e),r=Gl(r),a=Gl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Za?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Za?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=v+m+r,x=v+f+a,E=Ul(i,i.VERTEX_SHADER,b),y=Ul(i,i.FRAGMENT_SHADER,x);i.attachShader(_,E),i.attachShader(_,y),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(C){if(s.debug.checkShaderErrors){const L=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(E).trim(),F=i.getShaderInfoLog(y).trim();let z=!0,U=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,y);else{const G=Nl(i,E,"vertex"),V=Nl(i,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+G+`
`+V)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||F==="")&&(U=!1);U&&(C.diagnostics={runnable:z,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:F,prefix:f}})}i.deleteShader(E),i.deleteShader(y),w=new Io(i,_),S=a0(i,_)}let w;this.getUniforms=function(){return w===void 0&&P(this),w};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,Jm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=y,this}let v0=0;class y0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new b0(t),e.set(t,n)),n}}class b0{constructor(t){this.id=v0++,this.code=t,this.usedTimes=0}}function M0(s,t,e,n,i,o,r){const a=new Ic,l=new y0,c=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures;let p=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,C,L,D){const F=L.fog,z=D.geometry,U=S.isMeshStandardMaterial?L.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||U),V=G&&G.mapping===Oo?G.image.height:null,Z=g[S.type];S.precision!==null&&(p=i.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,j=K!==void 0?K.length:0;let st=0;z.morphAttributes.position!==void 0&&(st=1),z.morphAttributes.normal!==void 0&&(st=2),z.morphAttributes.color!==void 0&&(st=3);let W,O,X,ft;if(Z){const oe=En[Z];W=oe.vertexShader,O=oe.fragmentShader}else W=S.vertexShader,O=S.fragmentShader,l.update(S),X=l.getVertexShaderID(S),ft=l.getFragmentShaderID(S);const rt=s.getRenderTarget(),wt=s.state.buffers.depth.getReversed(),Ft=D.isInstancedMesh===!0,Lt=D.isBatchedMesh===!0,ie=!!S.map,nt=!!S.matcap,dt=!!G,I=!!S.aoMap,kt=!!S.lightMap,lt=!!S.bumpMap,At=!!S.normalMap,it=!!S.displacementMap,Gt=!!S.emissiveMap,bt=!!S.metalnessMap,R=!!S.roughnessMap,T=S.anisotropy>0,Y=S.clearcoat>0,tt=S.dispersion>0,ot=S.iridescence>0,Q=S.sheen>0,Dt=S.transmission>0,xt=T&&!!S.anisotropyMap,Et=Y&&!!S.clearcoatMap,Jt=Y&&!!S.clearcoatNormalMap,ut=Y&&!!S.clearcoatRoughnessMap,Rt=ot&&!!S.iridescenceMap,Ht=ot&&!!S.iridescenceThicknessMap,Wt=Q&&!!S.sheenColorMap,Ct=Q&&!!S.sheenRoughnessMap,ee=!!S.specularMap,Zt=!!S.specularColorMap,he=!!S.specularIntensityMap,N=Dt&&!!S.transmissionMap,vt=Dt&&!!S.thicknessMap,J=!!S.gradientMap,et=!!S.alphaMap,St=S.alphaTest>0,Mt=!!S.alphaHash,qt=!!S.extensions;let ve=ni;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ve=s.toneMapping);const Re={shaderID:Z,shaderType:S.type,shaderName:S.name,vertexShader:W,fragmentShader:O,defines:S.defines,customVertexShaderID:X,customFragmentShaderID:ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Lt,batchingColor:Lt&&D._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&D.instanceColor!==null,instancingMorph:Ft&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:ie,matcap:nt,envMap:dt,envMapMode:dt&&G.mapping,envMapCubeUVHeight:V,aoMap:I,lightMap:kt,bumpMap:lt,normalMap:At,displacementMap:d&&it,emissiveMap:Gt,normalMapObjectSpace:At&&S.normalMapType===Oh,normalMapTangentSpace:At&&S.normalMapType===Tc,metalnessMap:bt,roughnessMap:R,anisotropy:T,anisotropyMap:xt,clearcoat:Y,clearcoatMap:Et,clearcoatNormalMap:Jt,clearcoatRoughnessMap:ut,dispersion:tt,iridescence:ot,iridescenceMap:Rt,iridescenceThicknessMap:Ht,sheen:Q,sheenColorMap:Wt,sheenRoughnessMap:Ct,specularMap:ee,specularColorMap:Zt,specularIntensityMap:he,transmission:Dt,transmissionMap:N,thicknessMap:vt,gradientMap:J,opaque:S.transparent===!1&&S.blending===Ji&&S.alphaToCoverage===!1,alphaMap:et,alphaTest:St,alphaHash:Mt,combine:S.combine,mapUv:ie&&_(S.map.channel),aoMapUv:I&&_(S.aoMap.channel),lightMapUv:kt&&_(S.lightMap.channel),bumpMapUv:lt&&_(S.bumpMap.channel),normalMapUv:At&&_(S.normalMap.channel),displacementMapUv:it&&_(S.displacementMap.channel),emissiveMapUv:Gt&&_(S.emissiveMap.channel),metalnessMapUv:bt&&_(S.metalnessMap.channel),roughnessMapUv:R&&_(S.roughnessMap.channel),anisotropyMapUv:xt&&_(S.anisotropyMap.channel),clearcoatMapUv:Et&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Wt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&_(S.sheenRoughnessMap.channel),specularMapUv:ee&&_(S.specularMap.channel),specularColorMapUv:Zt&&_(S.specularColorMap.channel),specularIntensityMapUv:he&&_(S.specularIntensityMap.channel),transmissionMapUv:N&&_(S.transmissionMap.channel),thicknessMapUv:vt&&_(S.thicknessMap.channel),alphaMapUv:et&&_(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(At||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!z.attributes.uv&&(ie||et),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:st,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&C.length>0,shadowMapType:s.shadowMap.type,toneMapping:ve,decodeVideoTexture:ie&&S.map.isVideoTexture===!0&&se.getTransfer(S.map.colorSpace)===ue,decodeVideoTextureEmissive:Gt&&S.emissiveMap.isVideoTexture===!0&&se.getTransfer(S.emissiveMap.colorSpace)===ue,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ke,flipSided:S.side===Ye,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:qt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&S.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function f(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)M.push(C),M.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(v(M,S),b(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function v(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){const M=g[S.type];let C;if(M){const L=En[M];C=pu.clone(L.uniforms)}else C=S.uniforms;return C}function E(S,M){let C;for(let L=0,D=h.length;L<D;L++){const F=h[L];if(F.cacheKey===M){C=F,++C.usedTimes;break}}return C===void 0&&(C=new x0(s,M,S,o),h.push(C)),C}function y(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:x,acquireProgram:E,releaseProgram:y,releaseShaderCache:P,programs:h,dispose:w}}function S0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function w0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Wl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Xl(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(u,d,p,g,_,m){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=_,f.group=m),t++,f}function a(u,d,p,g,_,m){const f=r(u,d,p,g,_,m);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function l(u,d,p,g,_,m){const f=r(u,d,p,g,_,m);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||w0),n.length>1&&n.sort(d||Wl),i.length>1&&i.sort(d||Wl)}function h(){for(let u=t,d=s.length;u<d;u++){const p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function T0(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Xl,s.set(n,[r])):i>=o.length?(r=new Xl,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function E0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function A0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let C0=0;function P0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function R0(s){const t=new E0,e=A0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);const i=new k,o=new pe,r=new pe;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,_=0,m=0,f=0,v=0,b=0,x=0,E=0,y=0,P=0;c.sort(P0);for(let S=0,M=c.length;S<M;S++){const C=c[S],L=C.color,D=C.intensity,F=C.distance,z=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=L.r*D,u+=L.g*D,d+=L.b*D;else if(C.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(C.sh.coefficients[U],D);P++}else if(C.isDirectionalLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const G=C.shadow,V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.directionalShadow[p]=V,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=C.shadow.matrix,v++}n.directional[p]=U,p++}else if(C.isSpotLight){const U=t.get(C);U.position.setFromMatrixPosition(C.matrixWorld),U.color.copy(L).multiplyScalar(D),U.distance=F,U.coneCos=Math.cos(C.angle),U.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),U.decay=C.decay,n.spot[_]=U;const G=C.shadow;if(C.map&&(n.spotLightMap[E]=C.map,E++,G.updateMatrices(C),C.castShadow&&y++),n.spotLightMatrix[_]=G.matrix,C.castShadow){const V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=z,x++}_++}else if(C.isRectAreaLight){const U=t.get(C);U.color.copy(L).multiplyScalar(D),U.halfWidth.set(C.width*.5,0,0),U.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=U,m++}else if(C.isPointLight){const U=t.get(C);if(U.color.copy(C.color).multiplyScalar(C.intensity),U.distance=C.distance,U.decay=C.decay,C.castShadow){const G=C.shadow,V=e.get(C);V.shadowIntensity=G.intensity,V.shadowBias=G.bias,V.shadowNormalBias=G.normalBias,V.shadowRadius=G.radius,V.shadowMapSize=G.mapSize,V.shadowCameraNear=G.camera.near,V.shadowCameraFar=G.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=z,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=U,g++}else if(C.isHemisphereLight){const U=t.get(C);U.skyColor.copy(C.color).multiplyScalar(D),U.groundColor.copy(C.groundColor).multiplyScalar(D),n.hemi[f]=U,f++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_t.LTC_FLOAT_1,n.rectAreaLTC2=_t.LTC_FLOAT_2):(n.rectAreaLTC1=_t.LTC_HALF_1,n.rectAreaLTC2=_t.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const w=n.hash;(w.directionalLength!==p||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==f||w.numDirectionalShadows!==v||w.numPointShadows!==b||w.numSpotShadows!==x||w.numSpotMaps!==E||w.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=x+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=P,w.directionalLength=p,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=f,w.numDirectionalShadows=v,w.numPointShadows=b,w.numSpotShadows=x,w.numSpotMaps=E,w.numLightProbes=P,n.version=C0++)}function l(c,h){let u=0,d=0,p=0,g=0,_=0;const m=h.matrixWorldInverse;for(let f=0,v=c.length;f<v;f++){const b=c[f];if(b.isDirectionalLight){const x=n.directional[u];x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),u++}else if(b.isSpotLight){const x=n.spot[p];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),r.identity(),o.copy(b.matrixWorld),o.premultiply(m),r.extractRotation(o),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const x=n.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const x=n.hemi[_];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function Yl(s){const t=new R0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function I0(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new Yl(s),t.set(i,[a])):o>=r.length?(a=new Yl(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const L0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,D0=`uniform sampler2D shadow_pass;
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
}`;function k0(s,t,e){let n=new Ua;const i=new at,o=new at,r=new fe,a=new ed({depthPacking:Uh}),l=new nd,c={},h=e.maxTextureSize,u={[ii]:Ye,[Ye]:ii,[Ke]:Ke},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:L0,fragmentShader:D0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new ct(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hc;let f=this.type;this.render=function(y,P,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||y.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),C=s.getActiveMipmapLevel(),L=s.state;L.setBlending(ei),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=f!==Nn&&this.type===Nn,F=f===Nn&&this.type!==Nn;for(let z=0,U=y.length;z<U;z++){const G=y[z],V=G.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);const Z=V.getFrameExtents();if(i.multiply(Z),o.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/Z.x),i.x=o.x*Z.x,V.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/Z.y),i.y=o.y*Z.y,V.mapSize.y=o.y)),V.map===null||D===!0||F===!0){const j=this.type!==Nn?{minFilter:xn,magFilter:xn}:{};V.map!==null&&V.map.dispose(),V.map=new wi(i.x,i.y,j),V.map.texture.name=G.name+".shadowMap",V.camera.updateProjectionMatrix()}s.setRenderTarget(V.map),s.clear();const K=V.getViewportCount();for(let j=0;j<K;j++){const st=V.getViewport(j);r.set(o.x*st.x,o.y*st.y,o.x*st.z,o.y*st.w),L.viewport(r),V.updateMatrices(G,j),n=V.getFrustum(),x(P,w,V.camera,G,this.type)}V.isPointLightShadow!==!0&&this.type===Nn&&v(V,w),V.needsUpdate=!1}f=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,C)};function v(y,P){const w=t.update(_);d.defines.VSM_SAMPLES!==y.blurSamples&&(d.defines.VSM_SAMPLES=y.blurSamples,p.defines.VSM_SAMPLES=y.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new wi(i.x,i.y)),d.uniforms.shadow_pass.value=y.map.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,s.setRenderTarget(y.mapPass),s.clear(),s.renderBufferDirect(P,null,w,d,_,null),p.uniforms.shadow_pass.value=y.mapPass.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,s.setRenderTarget(y.map),s.clear(),s.renderBufferDirect(P,null,w,p,_,null)}function b(y,P,w,S){let M=null;const C=w.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(C!==void 0)M=C;else if(M=w.isPointLight===!0?l:a,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const L=M.uuid,D=P.uuid;let F=c[L];F===void 0&&(F={},c[L]=F);let z=F[D];z===void 0&&(z=M.clone(),F[D]=z,P.addEventListener("dispose",E)),M=z}if(M.visible=P.visible,M.wireframe=P.wireframe,S===Nn?M.side=P.shadowSide!==null?P.shadowSide:P.side:M.side=P.shadowSide!==null?P.shadowSide:u[P.side],M.alphaMap=P.alphaMap,M.alphaTest=P.alphaTest,M.map=P.map,M.clipShadows=P.clipShadows,M.clippingPlanes=P.clippingPlanes,M.clipIntersection=P.clipIntersection,M.displacementMap=P.displacementMap,M.displacementScale=P.displacementScale,M.displacementBias=P.displacementBias,M.wireframeLinewidth=P.wireframeLinewidth,M.linewidth=P.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const L=s.properties.get(M);L.light=w}return M}function x(y,P,w,S,M){if(y.visible===!1)return;if(y.layers.test(P.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&M===Nn)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,y.matrixWorld);const D=t.update(y),F=y.material;if(Array.isArray(F)){const z=D.groups;for(let U=0,G=z.length;U<G;U++){const V=z[U],Z=F[V.materialIndex];if(Z&&Z.visible){const K=b(y,Z,S,M);y.onBeforeShadow(s,y,P,w,D,K,V),s.renderBufferDirect(w,null,D,K,y,V),y.onAfterShadow(s,y,P,w,D,K,V)}}}else if(F.visible){const z=b(y,F,S,M);y.onBeforeShadow(s,y,P,w,D,z,null),s.renderBufferDirect(w,null,D,z,y,null),y.onAfterShadow(s,y,P,w,D,z,null)}}const L=y.children;for(let D=0,F=L.length;D<F;D++)x(L[D],P,w,S,M)}function E(y){y.target.removeEventListener("dispose",E);for(const w in c){const S=c[w],M=y.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const z0={[Fr]:Ur,[Or]:Vr,[Nr]:Gr,[es]:Br,[Ur]:Fr,[Vr]:Or,[Gr]:Nr,[Br]:es};function F0(s,t){function e(){let N=!1;const vt=new fe;let J=null;const et=new fe(0,0,0,0);return{setMask:function(St){J!==St&&!N&&(s.colorMask(St,St,St,St),J=St)},setLocked:function(St){N=St},setClear:function(St,Mt,qt,ve,Re){Re===!0&&(St*=ve,Mt*=ve,qt*=ve),vt.set(St,Mt,qt,ve),et.equals(vt)===!1&&(s.clearColor(St,Mt,qt,ve),et.copy(vt))},reset:function(){N=!1,J=null,et.set(-1,0,0,0)}}}function n(){let N=!1,vt=!1,J=null,et=null,St=null;return{setReversed:function(Mt){if(vt!==Mt){const qt=t.get("EXT_clip_control");vt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const ve=St;St=null,this.setClear(ve)}vt=Mt},getReversed:function(){return vt},setTest:function(Mt){Mt?rt(s.DEPTH_TEST):wt(s.DEPTH_TEST)},setMask:function(Mt){J!==Mt&&!N&&(s.depthMask(Mt),J=Mt)},setFunc:function(Mt){if(vt&&(Mt=z0[Mt]),et!==Mt){switch(Mt){case Fr:s.depthFunc(s.NEVER);break;case Ur:s.depthFunc(s.ALWAYS);break;case Or:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case Nr:s.depthFunc(s.EQUAL);break;case Br:s.depthFunc(s.GEQUAL);break;case Vr:s.depthFunc(s.GREATER);break;case Gr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=Mt}},setLocked:function(Mt){N=Mt},setClear:function(Mt){St!==Mt&&(vt&&(Mt=1-Mt),s.clearDepth(Mt),St=Mt)},reset:function(){N=!1,J=null,et=null,St=null,vt=!1}}}function i(){let N=!1,vt=null,J=null,et=null,St=null,Mt=null,qt=null,ve=null,Re=null;return{setTest:function(oe){N||(oe?rt(s.STENCIL_TEST):wt(s.STENCIL_TEST))},setMask:function(oe){vt!==oe&&!N&&(s.stencilMask(oe),vt=oe)},setFunc:function(oe,Ge,tn){(J!==oe||et!==Ge||St!==tn)&&(s.stencilFunc(oe,Ge,tn),J=oe,et=Ge,St=tn)},setOp:function(oe,Ge,tn){(Mt!==oe||qt!==Ge||ve!==tn)&&(s.stencilOp(oe,Ge,tn),Mt=oe,qt=Ge,ve=tn)},setLocked:function(oe){N=oe},setClear:function(oe){Re!==oe&&(s.clearStencil(oe),Re=oe)},reset:function(){N=!1,vt=null,J=null,et=null,St=null,Mt=null,qt=null,ve=null,Re=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,b=null,x=null,E=null,y=null,P=new Xt(0,0,0),w=0,S=!1,M=null,C=null,L=null,D=null,F=null;const z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,G=0;const V=s.getParameter(s.VERSION);V.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(V)[1]),U=G>=1):V.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),U=G>=2);let Z=null,K={};const j=s.getParameter(s.SCISSOR_BOX),st=s.getParameter(s.VIEWPORT),W=new fe().fromArray(j),O=new fe().fromArray(st);function X(N,vt,J,et){const St=new Uint8Array(4),Mt=s.createTexture();s.bindTexture(N,Mt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<J;qt++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(vt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(vt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return Mt}const ft={};ft[s.TEXTURE_2D]=X(s.TEXTURE_2D,s.TEXTURE_2D,1),ft[s.TEXTURE_CUBE_MAP]=X(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ft[s.TEXTURE_2D_ARRAY]=X(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ft[s.TEXTURE_3D]=X(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),rt(s.DEPTH_TEST),r.setFunc(es),lt(!1),At(Wa),rt(s.CULL_FACE),I(ei);function rt(N){h[N]!==!0&&(s.enable(N),h[N]=!0)}function wt(N){h[N]!==!1&&(s.disable(N),h[N]=!1)}function Ft(N,vt){return u[N]!==vt?(s.bindFramebuffer(N,vt),u[N]=vt,N===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=vt),N===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=vt),!0):!1}function Lt(N,vt){let J=p,et=!1;if(N){J=d.get(vt),J===void 0&&(J=[],d.set(vt,J));const St=N.textures;if(J.length!==St.length||J[0]!==s.COLOR_ATTACHMENT0){for(let Mt=0,qt=St.length;Mt<qt;Mt++)J[Mt]=s.COLOR_ATTACHMENT0+Mt;J.length=St.length,et=!0}}else J[0]!==s.BACK&&(J[0]=s.BACK,et=!0);et&&s.drawBuffers(J)}function ie(N){return g!==N?(s.useProgram(N),g=N,!0):!1}const nt={[yi]:s.FUNC_ADD,[hh]:s.FUNC_SUBTRACT,[uh]:s.FUNC_REVERSE_SUBTRACT};nt[dh]=s.MIN,nt[fh]=s.MAX;const dt={[ph]:s.ZERO,[mh]:s.ONE,[gh]:s.SRC_COLOR,[kr]:s.SRC_ALPHA,[Mh]:s.SRC_ALPHA_SATURATE,[yh]:s.DST_COLOR,[xh]:s.DST_ALPHA,[_h]:s.ONE_MINUS_SRC_COLOR,[zr]:s.ONE_MINUS_SRC_ALPHA,[bh]:s.ONE_MINUS_DST_COLOR,[vh]:s.ONE_MINUS_DST_ALPHA,[Sh]:s.CONSTANT_COLOR,[wh]:s.ONE_MINUS_CONSTANT_COLOR,[Th]:s.CONSTANT_ALPHA,[Eh]:s.ONE_MINUS_CONSTANT_ALPHA};function I(N,vt,J,et,St,Mt,qt,ve,Re,oe){if(N===ei){_===!0&&(wt(s.BLEND),_=!1);return}if(_===!1&&(rt(s.BLEND),_=!0),N!==ch){if(N!==m||oe!==S){if((f!==yi||x!==yi)&&(s.blendEquation(s.FUNC_ADD),f=yi,x=yi),oe)switch(N){case Ji:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFunc(s.ONE,s.ONE);break;case Xa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ya:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Ji:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Lo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Xa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ya:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}v=null,b=null,E=null,y=null,P.set(0,0,0),w=0,m=N,S=oe}return}St=St||vt,Mt=Mt||J,qt=qt||et,(vt!==f||St!==x)&&(s.blendEquationSeparate(nt[vt],nt[St]),f=vt,x=St),(J!==v||et!==b||Mt!==E||qt!==y)&&(s.blendFuncSeparate(dt[J],dt[et],dt[Mt],dt[qt]),v=J,b=et,E=Mt,y=qt),(ve.equals(P)===!1||Re!==w)&&(s.blendColor(ve.r,ve.g,ve.b,Re),P.copy(ve),w=Re),m=N,S=!1}function kt(N,vt){N.side===Ke?wt(s.CULL_FACE):rt(s.CULL_FACE);let J=N.side===Ye;vt&&(J=!J),lt(J),N.blending===Ji&&N.transparent===!1?I(ei):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),o.setMask(N.colorWrite);const et=N.stencilWrite;a.setTest(et),et&&(a.setMask(N.stencilWriteMask),a.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),a.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):wt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(N){M!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),M=N)}function At(N){N!==ah?(rt(s.CULL_FACE),N!==C&&(N===Wa?s.cullFace(s.BACK):N===lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):wt(s.CULL_FACE),C=N}function it(N){N!==L&&(U&&s.lineWidth(N),L=N)}function Gt(N,vt,J){N?(rt(s.POLYGON_OFFSET_FILL),(D!==vt||F!==J)&&(s.polygonOffset(vt,J),D=vt,F=J)):wt(s.POLYGON_OFFSET_FILL)}function bt(N){N?rt(s.SCISSOR_TEST):wt(s.SCISSOR_TEST)}function R(N){N===void 0&&(N=s.TEXTURE0+z-1),Z!==N&&(s.activeTexture(N),Z=N)}function T(N,vt,J){J===void 0&&(Z===null?J=s.TEXTURE0+z-1:J=Z);let et=K[J];et===void 0&&(et={type:void 0,texture:void 0},K[J]=et),(et.type!==N||et.texture!==vt)&&(Z!==J&&(s.activeTexture(J),Z=J),s.bindTexture(N,vt||ft[N]),et.type=N,et.texture=vt)}function Y(){const N=K[Z];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Et(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Jt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ut(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Rt(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Wt(N){W.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),W.copy(N))}function Ct(N){O.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),O.copy(N))}function ee(N,vt){let J=c.get(vt);J===void 0&&(J=new WeakMap,c.set(vt,J));let et=J.get(N);et===void 0&&(et=s.getUniformBlockIndex(vt,N.name),J.set(N,et))}function Zt(N,vt){const et=c.get(vt).get(N);l.get(vt)!==et&&(s.uniformBlockBinding(vt,et,N.__bindingPointIndex),l.set(vt,et))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},Z=null,K={},u={},d=new WeakMap,p=[],g=null,_=!1,m=null,f=null,v=null,b=null,x=null,E=null,y=null,P=new Xt(0,0,0),w=0,S=!1,M=null,C=null,L=null,D=null,F=null,W.set(0,0,s.canvas.width,s.canvas.height),O.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:rt,disable:wt,bindFramebuffer:Ft,drawBuffers:Lt,useProgram:ie,setBlending:I,setMaterial:kt,setFlipSided:lt,setCullFace:At,setLineWidth:it,setPolygonOffset:Gt,setScissorTest:bt,activeTexture:R,bindTexture:T,unbindTexture:Y,compressedTexImage2D:tt,compressedTexImage3D:ot,texImage2D:Rt,texImage3D:Ht,updateUBOMapping:ee,uniformBlockBinding:Zt,texStorage2D:Jt,texStorage3D:ut,texSubImage2D:Q,texSubImage3D:Dt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Et,scissor:Wt,viewport:Ct,reset:he}}function U0(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):Fo("canvas")}function _(R,T,Y){let tt=1;const ot=bt(R);if((ot.width>Y||ot.height>Y)&&(tt=Y/Math.max(ot.width,ot.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const Q=Math.floor(tt*ot.width),Dt=Math.floor(tt*ot.height);u===void 0&&(u=g(Q,Dt));const xt=T?g(Q,Dt):u;return xt.width=Q,xt.height=Dt,xt.getContext("2d").drawImage(R,0,0,Q,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Dt+")."),xt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),R;return R}function m(R){return R.generateMipmaps}function f(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(R,T,Y,tt,ot=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Q=T;if(T===s.RED&&(Y===s.FLOAT&&(Q=s.R32F),Y===s.HALF_FLOAT&&(Q=s.R16F),Y===s.UNSIGNED_BYTE&&(Q=s.R8)),T===s.RED_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.R8UI),Y===s.UNSIGNED_SHORT&&(Q=s.R16UI),Y===s.UNSIGNED_INT&&(Q=s.R32UI),Y===s.BYTE&&(Q=s.R8I),Y===s.SHORT&&(Q=s.R16I),Y===s.INT&&(Q=s.R32I)),T===s.RG&&(Y===s.FLOAT&&(Q=s.RG32F),Y===s.HALF_FLOAT&&(Q=s.RG16F),Y===s.UNSIGNED_BYTE&&(Q=s.RG8)),T===s.RG_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RG8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RG16UI),Y===s.UNSIGNED_INT&&(Q=s.RG32UI),Y===s.BYTE&&(Q=s.RG8I),Y===s.SHORT&&(Q=s.RG16I),Y===s.INT&&(Q=s.RG32I)),T===s.RGB_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGB8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGB16UI),Y===s.UNSIGNED_INT&&(Q=s.RGB32UI),Y===s.BYTE&&(Q=s.RGB8I),Y===s.SHORT&&(Q=s.RGB16I),Y===s.INT&&(Q=s.RGB32I)),T===s.RGBA_INTEGER&&(Y===s.UNSIGNED_BYTE&&(Q=s.RGBA8UI),Y===s.UNSIGNED_SHORT&&(Q=s.RGBA16UI),Y===s.UNSIGNED_INT&&(Q=s.RGBA32UI),Y===s.BYTE&&(Q=s.RGBA8I),Y===s.SHORT&&(Q=s.RGBA16I),Y===s.INT&&(Q=s.RGBA32I)),T===s.RGB&&Y===s.UNSIGNED_INT_5_9_9_9_REV&&(Q=s.RGB9_E5),T===s.RGBA){const Dt=ot?Do:se.getTransfer(tt);Y===s.FLOAT&&(Q=s.RGBA32F),Y===s.HALF_FLOAT&&(Q=s.RGBA16F),Y===s.UNSIGNED_BYTE&&(Q=Dt===ue?s.SRGB8_ALPHA8:s.RGBA8),Y===s.UNSIGNED_SHORT_4_4_4_4&&(Q=s.RGBA4),Y===s.UNSIGNED_SHORT_5_5_5_1&&(Q=s.RGB5_A1)}return(Q===s.R16F||Q===s.R32F||Q===s.RG16F||Q===s.RG32F||Q===s.RGBA16F||Q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(R,T){let Y;return R?T===null||T===Si||T===ss?Y=s.DEPTH24_STENCIL8:T===Vn?Y=s.DEPTH32F_STENCIL8:T===ks&&(Y=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===ss?Y=s.DEPTH_COMPONENT24:T===Vn?Y=s.DEPTH_COMPONENT32F:T===ks&&(Y=s.DEPTH_COMPONENT16),Y}function E(R,T){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==xn&&R.minFilter!==gn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function y(R){const T=R.target;T.removeEventListener("dispose",y),w(T),T.isVideoTexture&&h.delete(T)}function P(R){const T=R.target;T.removeEventListener("dispose",P),M(T)}function w(R){const T=n.get(R);if(T.__webglInit===void 0)return;const Y=R.source,tt=d.get(Y);if(tt){const ot=tt[T.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&S(R),Object.keys(tt).length===0&&d.delete(Y)}n.remove(R)}function S(R){const T=n.get(R);s.deleteTexture(T.__webglTexture);const Y=R.source,tt=d.get(Y);delete tt[T.__cacheKey],r.memory.textures--}function M(R){const T=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(T.__webglFramebuffer[tt]))for(let ot=0;ot<T.__webglFramebuffer[tt].length;ot++)s.deleteFramebuffer(T.__webglFramebuffer[tt][ot]);else s.deleteFramebuffer(T.__webglFramebuffer[tt]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[tt])}else{if(Array.isArray(T.__webglFramebuffer))for(let tt=0;tt<T.__webglFramebuffer.length;tt++)s.deleteFramebuffer(T.__webglFramebuffer[tt]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let tt=0;tt<T.__webglColorRenderbuffer.length;tt++)T.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[tt]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Y=R.textures;for(let tt=0,ot=Y.length;tt<ot;tt++){const Q=n.get(Y[tt]);Q.__webglTexture&&(s.deleteTexture(Q.__webglTexture),r.memory.textures--),n.remove(Y[tt])}n.remove(R)}let C=0;function L(){C=0}function D(){const R=C;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),C+=1,R}function F(R){const T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function z(R,T){const Y=n.get(R);if(R.isVideoTexture&&it(R),R.isRenderTargetTexture===!1&&R.version>0&&Y.__version!==R.version){const tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O(Y,R,T);return}}e.bindTexture(s.TEXTURE_2D,Y.__webglTexture,s.TEXTURE0+T)}function U(R,T){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){O(Y,R,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Y.__webglTexture,s.TEXTURE0+T)}function G(R,T){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){O(Y,R,T);return}e.bindTexture(s.TEXTURE_3D,Y.__webglTexture,s.TEXTURE0+T)}function V(R,T){const Y=n.get(R);if(R.version>0&&Y.__version!==R.version){X(Y,R,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture,s.TEXTURE0+T)}const Z={[Mi]:s.REPEAT,[je]:s.CLAMP_TO_EDGE,[Xr]:s.MIRRORED_REPEAT},K={[xn]:s.NEAREST,[zh]:s.NEAREST_MIPMAP_NEAREST,[Xs]:s.NEAREST_MIPMAP_LINEAR,[gn]:s.LINEAR,[Zo]:s.LINEAR_MIPMAP_NEAREST,[ti]:s.LINEAR_MIPMAP_LINEAR},j={[Nh]:s.NEVER,[Xh]:s.ALWAYS,[Bh]:s.LESS,[Ec]:s.LEQUAL,[Vh]:s.EQUAL,[Wh]:s.GEQUAL,[Gh]:s.GREATER,[Hh]:s.NOTEQUAL};function st(R,T){if(T.type===Vn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===gn||T.magFilter===Zo||T.magFilter===Xs||T.magFilter===ti||T.minFilter===gn||T.minFilter===Zo||T.minFilter===Xs||T.minFilter===ti)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,Z[T.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,Z[T.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,Z[T.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,K[T.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,K[T.minFilter]),T.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,j[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===xn||T.minFilter!==Xs&&T.minFilter!==ti||T.type===Vn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Y=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function W(R,T){let Y=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",y));const tt=T.source;let ot=d.get(tt);ot===void 0&&(ot={},d.set(tt,ot));const Q=F(T);if(Q!==R.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Y=!0),ot[Q].usedTimes++;const Dt=ot[R.__cacheKey];Dt!==void 0&&(ot[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&S(T)),R.__cacheKey=Q,R.__webglTexture=ot[Q].texture}return Y}function O(R,T,Y){let tt=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(tt=s.TEXTURE_3D);const ot=W(R,T),Q=T.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+Y);const Dt=n.get(Q);if(Q.version!==Dt.__version||ot===!0){e.activeTexture(s.TEXTURE0+Y);const xt=se.getPrimaries(se.workingColorSpace),Et=T.colorSpace===Cn?null:se.getPrimaries(T.colorSpace),Jt=T.colorSpace===Cn||xt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let ut=_(T.image,!1,i.maxTextureSize);ut=Gt(T,ut);const Rt=o.convert(T.format,T.colorSpace),Ht=o.convert(T.type);let Wt=b(T.internalFormat,Rt,Ht,T.colorSpace,T.isVideoTexture);st(tt,T);let Ct;const ee=T.mipmaps,Zt=T.isVideoTexture!==!0,he=Dt.__version===void 0||ot===!0,N=Q.dataReady,vt=E(T,ut);if(T.isDepthTexture)Wt=x(T.format===os,T.type),he&&(Zt?e.texStorage2D(s.TEXTURE_2D,1,Wt,ut.width,ut.height):e.texImage2D(s.TEXTURE_2D,0,Wt,ut.width,ut.height,0,Rt,Ht,null));else if(T.isDataTexture)if(ee.length>0){Zt&&he&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ee[0].width,ee[0].height);for(let J=0,et=ee.length;J<et;J++)Ct=ee[J],Zt?N&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Ct.width,Ct.height,Rt,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,J,Wt,Ct.width,Ct.height,0,Rt,Ht,Ct.data);T.generateMipmaps=!1}else Zt?(he&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ut.width,ut.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut.width,ut.height,Rt,Ht,ut.data)):e.texImage2D(s.TEXTURE_2D,0,Wt,ut.width,ut.height,0,Rt,Ht,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Zt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Wt,ee[0].width,ee[0].height,ut.depth);for(let J=0,et=ee.length;J<et;J++)if(Ct=ee[J],T.format!==_n)if(Rt!==null)if(Zt){if(N)if(T.layerUpdates.size>0){const St=Sl(Ct.width,Ct.height,T.format,T.type);for(const Mt of T.layerUpdates){const qt=Ct.data.subarray(Mt*St/Ct.data.BYTES_PER_ELEMENT,(Mt+1)*St/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,Mt,Ct.width,Ct.height,1,Rt,qt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ut.depth,Rt,Ct.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,J,Wt,Ct.width,Ct.height,ut.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,J,0,0,0,Ct.width,Ct.height,ut.depth,Rt,Ht,Ct.data):e.texImage3D(s.TEXTURE_2D_ARRAY,J,Wt,Ct.width,Ct.height,ut.depth,0,Rt,Ht,Ct.data)}else{Zt&&he&&e.texStorage2D(s.TEXTURE_2D,vt,Wt,ee[0].width,ee[0].height);for(let J=0,et=ee.length;J<et;J++)Ct=ee[J],T.format!==_n?Rt!==null?Zt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,J,0,0,Ct.width,Ct.height,Rt,Ct.data):e.compressedTexImage2D(s.TEXTURE_2D,J,Wt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?N&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Ct.width,Ct.height,Rt,Ht,Ct.data):e.texImage2D(s.TEXTURE_2D,J,Wt,Ct.width,Ct.height,0,Rt,Ht,Ct.data)}else if(T.isDataArrayTexture)if(Zt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,vt,Wt,ut.width,ut.height,ut.depth),N)if(T.layerUpdates.size>0){const J=Sl(ut.width,ut.height,T.format,T.type);for(const et of T.layerUpdates){const St=ut.data.subarray(et*J/ut.data.BYTES_PER_ELEMENT,(et+1)*J/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,ut.width,ut.height,1,Rt,Ht,St)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Rt,Ht,ut.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Wt,ut.width,ut.height,ut.depth,0,Rt,Ht,ut.data);else if(T.isData3DTexture)Zt?(he&&e.texStorage3D(s.TEXTURE_3D,vt,Wt,ut.width,ut.height,ut.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Rt,Ht,ut.data)):e.texImage3D(s.TEXTURE_3D,0,Wt,ut.width,ut.height,ut.depth,0,Rt,Ht,ut.data);else if(T.isFramebufferTexture){if(he)if(Zt)e.texStorage2D(s.TEXTURE_2D,vt,Wt,ut.width,ut.height);else{let J=ut.width,et=ut.height;for(let St=0;St<vt;St++)e.texImage2D(s.TEXTURE_2D,St,Wt,J,et,0,Rt,Ht,null),J>>=1,et>>=1}}else if(ee.length>0){if(Zt&&he){const J=bt(ee[0]);e.texStorage2D(s.TEXTURE_2D,vt,Wt,J.width,J.height)}for(let J=0,et=ee.length;J<et;J++)Ct=ee[J],Zt?N&&e.texSubImage2D(s.TEXTURE_2D,J,0,0,Rt,Ht,Ct):e.texImage2D(s.TEXTURE_2D,J,Wt,Rt,Ht,Ct);T.generateMipmaps=!1}else if(Zt){if(he){const J=bt(ut);e.texStorage2D(s.TEXTURE_2D,vt,Wt,J.width,J.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Rt,Ht,ut)}else e.texImage2D(s.TEXTURE_2D,0,Wt,Rt,Ht,ut);m(T)&&f(tt),Dt.__version=Q.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function X(R,T,Y){if(T.image.length!==6)return;const tt=W(R,T),ot=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+Y);const Q=n.get(ot);if(ot.version!==Q.__version||tt===!0){e.activeTexture(s.TEXTURE0+Y);const Dt=se.getPrimaries(se.workingColorSpace),xt=T.colorSpace===Cn?null:se.getPrimaries(T.colorSpace),Et=T.colorSpace===Cn||Dt===xt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);const Jt=T.isCompressedTexture||T.image[0].isCompressedTexture,ut=T.image[0]&&T.image[0].isDataTexture,Rt=[];for(let et=0;et<6;et++)!Jt&&!ut?Rt[et]=_(T.image[et],!0,i.maxCubemapSize):Rt[et]=ut?T.image[et].image:T.image[et],Rt[et]=Gt(T,Rt[et]);const Ht=Rt[0],Wt=o.convert(T.format,T.colorSpace),Ct=o.convert(T.type),ee=b(T.internalFormat,Wt,Ct,T.colorSpace),Zt=T.isVideoTexture!==!0,he=Q.__version===void 0||tt===!0,N=ot.dataReady;let vt=E(T,Ht);st(s.TEXTURE_CUBE_MAP,T);let J;if(Jt){Zt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ee,Ht.width,Ht.height);for(let et=0;et<6;et++){J=Rt[et].mipmaps;for(let St=0;St<J.length;St++){const Mt=J[St];T.format!==_n?Wt!==null?Zt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Wt,Mt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ee,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,0,0,Mt.width,Mt.height,Wt,Ct,Mt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St,ee,Mt.width,Mt.height,0,Wt,Ct,Mt.data)}}}else{if(J=T.mipmaps,Zt&&he){J.length>0&&vt++;const et=bt(Rt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,vt,ee,et.width,et.height)}for(let et=0;et<6;et++)if(ut){Zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Rt[et].width,Rt[et].height,Wt,Ct,Rt[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Rt[et].width,Rt[et].height,0,Wt,Ct,Rt[et].data);for(let St=0;St<J.length;St++){const qt=J[St].image[et].image;Zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,qt.width,qt.height,Wt,Ct,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ee,qt.width,qt.height,0,Wt,Ct,qt.data)}}else{Zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Wt,Ct,Rt[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ee,Wt,Ct,Rt[et]);for(let St=0;St<J.length;St++){const Mt=J[St];Zt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,0,0,Wt,Ct,Mt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,St+1,ee,Wt,Ct,Mt.image[et])}}}m(T)&&f(s.TEXTURE_CUBE_MAP),Q.__version=ot.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function ft(R,T,Y,tt,ot,Q){const Dt=o.convert(Y.format,Y.colorSpace),xt=o.convert(Y.type),Et=b(Y.internalFormat,Dt,xt,Y.colorSpace),Jt=n.get(T),ut=n.get(Y);if(ut.__renderTarget=T,!Jt.__hasExternalTextures){const Rt=Math.max(1,T.width>>Q),Ht=Math.max(1,T.height>>Q);ot===s.TEXTURE_3D||ot===s.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,Et,Rt,Ht,T.depth,0,Dt,xt,null):e.texImage2D(ot,Q,Et,Rt,Ht,0,Dt,xt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),At(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,ot,ut.__webglTexture,0,lt(T)):(ot===s.TEXTURE_2D||ot>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,ot,ut.__webglTexture,Q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(R,T,Y){if(s.bindRenderbuffer(s.RENDERBUFFER,R),T.depthBuffer){const tt=T.depthTexture,ot=tt&&tt.isDepthTexture?tt.type:null,Q=x(T.stencilBuffer,ot),Dt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=lt(T);At(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,xt,Q,T.width,T.height):Y?s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,R)}else{const tt=T.textures;for(let ot=0;ot<tt.length;ot++){const Q=tt[ot],Dt=o.convert(Q.format,Q.colorSpace),xt=o.convert(Q.type),Et=b(Q.internalFormat,Dt,xt,Q.colorSpace),Jt=lt(T);Y&&At(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Jt,Et,T.width,T.height):At(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Jt,Et,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Et,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function wt(R,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(T.depthTexture);tt.__renderTarget=T,(!tt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),z(T.depthTexture,0);const ot=tt.__webglTexture,Q=lt(T);if(T.depthTexture.format===Qi)At(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ot,0);else if(T.depthTexture.format===os)At(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0,Q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Ft(R){const T=n.get(R),Y=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),tt){const ot=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,tt.removeEventListener("dispose",ot)};tt.addEventListener("dispose",ot),T.__depthDisposeCallback=ot}T.__boundDepthTexture=tt}if(R.depthTexture&&!T.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");wt(T.__webglFramebuffer,R)}else if(Y){T.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[tt]),T.__webglDepthbuffer[tt]===void 0)T.__webglDepthbuffer[tt]=s.createRenderbuffer(),rt(T.__webglDepthbuffer[tt],R,!1);else{const ot=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Q=T.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,Q),s.framebufferRenderbuffer(s.FRAMEBUFFER,ot,s.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),rt(T.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,ot)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Lt(R,T,Y){const tt=n.get(R);T!==void 0&&ft(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Y!==void 0&&Ft(R)}function ie(R){const T=R.texture,Y=n.get(R),tt=n.get(T);R.addEventListener("dispose",P);const ot=R.textures,Q=R.isWebGLCubeRenderTarget===!0,Dt=ot.length>1;if(Dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=T.version,r.memory.textures++),Q){Y.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer[xt]=[];for(let Et=0;Et<T.mipmaps.length;Et++)Y.__webglFramebuffer[xt][Et]=s.createFramebuffer()}else Y.__webglFramebuffer[xt]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let xt=0;xt<T.mipmaps.length;xt++)Y.__webglFramebuffer[xt]=s.createFramebuffer()}else Y.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let xt=0,Et=ot.length;xt<Et;xt++){const Jt=n.get(ot[xt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=s.createTexture(),r.memory.textures++)}if(R.samples>0&&At(R)===!1){Y.__webglMultisampledFramebuffer=s.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let xt=0;xt<ot.length;xt++){const Et=ot[xt];Y.__webglColorRenderbuffer[xt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Y.__webglColorRenderbuffer[xt]);const Jt=o.convert(Et.format,Et.colorSpace),ut=o.convert(Et.type),Rt=b(Et.internalFormat,Jt,ut,Et.colorSpace,R.isXRRenderTarget===!0),Ht=lt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ht,Rt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+xt,s.RENDERBUFFER,Y.__webglColorRenderbuffer[xt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(Y.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(Y.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Q){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),st(s.TEXTURE_CUBE_MAP,T);for(let xt=0;xt<6;xt++)if(T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ft(Y.__webglFramebuffer[xt][Et],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Et);else ft(Y.__webglFramebuffer[xt],R,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(T)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let xt=0,Et=ot.length;xt<Et;xt++){const Jt=ot[xt],ut=n.get(Jt);e.bindTexture(s.TEXTURE_2D,ut.__webglTexture),st(s.TEXTURE_2D,Jt),ft(Y.__webglFramebuffer,R,Jt,s.COLOR_ATTACHMENT0+xt,s.TEXTURE_2D,0),m(Jt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let xt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(xt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(xt,tt.__webglTexture),st(xt,T),T.mipmaps&&T.mipmaps.length>0)for(let Et=0;Et<T.mipmaps.length;Et++)ft(Y.__webglFramebuffer[Et],R,T,s.COLOR_ATTACHMENT0,xt,Et);else ft(Y.__webglFramebuffer,R,T,s.COLOR_ATTACHMENT0,xt,0);m(T)&&f(xt),e.unbindTexture()}R.depthBuffer&&Ft(R)}function nt(R){const T=R.textures;for(let Y=0,tt=T.length;Y<tt;Y++){const ot=T[Y];if(m(ot)){const Q=v(R),Dt=n.get(ot).__webglTexture;e.bindTexture(Q,Dt),f(Q),e.unbindTexture()}}}const dt=[],I=[];function kt(R){if(R.samples>0){if(At(R)===!1){const T=R.textures,Y=R.width,tt=R.height;let ot=s.COLOR_BUFFER_BIT;const Q=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(R),xt=T.length>1;if(xt)for(let Et=0;Et<T.length;Et++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Et=0;Et<T.length;Et++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ot|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ot|=s.STENCIL_BUFFER_BIT)),xt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Jt=n.get(T[Et]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Jt,0)}s.blitFramebuffer(0,0,Y,tt,0,0,Y,tt,ot,s.NEAREST),l===!0&&(dt.length=0,I.length=0,dt.push(s.COLOR_ATTACHMENT0+Et),R.depthBuffer&&R.resolveDepthBuffer===!1&&(dt.push(Q),I.push(Q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,dt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),xt)for(let Et=0;Et<T.length;Et++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[Et]);const Jt=n.get(T[Et]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,Jt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){const T=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function lt(R){return Math.min(i.maxSamples,R.samples)}function At(R){const T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function it(R){const T=r.render.frame;h.get(R)!==T&&(h.set(R,T),R.update())}function Gt(R,T){const Y=R.colorSpace,tt=R.format,ot=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||Y!==rs&&Y!==Cn&&(se.getTransfer(Y)===ue?(tt!==_n||ot!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),T}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=L,this.setTexture2D=z,this.setTexture2DArray=U,this.setTexture3D=G,this.setTextureCube=V,this.rebindTextures=Lt,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=At}function O0(s,t){function e(n,i=Cn){let o;const r=se.getTransfer(i);if(n===Yn)return s.UNSIGNED_BYTE;if(n===Ra)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return s.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return s.BYTE;if(n===gc)return s.SHORT;if(n===ks)return s.UNSIGNED_SHORT;if(n===Pa)return s.INT;if(n===Si)return s.UNSIGNED_INT;if(n===Vn)return s.FLOAT;if(n===Bs)return s.HALF_FLOAT;if(n===xc)return s.ALPHA;if(n===vc)return s.RGB;if(n===_n)return s.RGBA;if(n===yc)return s.LUMINANCE;if(n===bc)return s.LUMINANCE_ALPHA;if(n===Qi)return s.DEPTH_COMPONENT;if(n===os)return s.DEPTH_STENCIL;if(n===Mc)return s.RED;if(n===La)return s.RED_INTEGER;if(n===Sc)return s.RG;if(n===Da)return s.RG_INTEGER;if(n===ka)return s.RGBA_INTEGER;if(n===Eo||n===Ao||n===Co||n===Po)if(r===ue)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Eo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Co)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Eo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ao)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Co)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Po)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Yr||n===qr||n===Zr||n===$r)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Yr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Zr)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===$r)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Kr||n===jr||n===Jr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Kr||n===jr)return r===ue?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Jr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qr||n===ta||n===ea||n===na||n===ia||n===sa||n===oa||n===ra||n===aa||n===la||n===ca||n===ha||n===ua||n===da)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Qr)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ta)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ea)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===na)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ia)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===sa)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ra)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===aa)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===la)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ca)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ha)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ua)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===da)return r===ue?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ro||n===fa||n===pa)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ro)return r===ue?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fa)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===pa)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===ma||n===ga||n===_a)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ro)return o.COMPRESSED_RED_RGTC1_EXT;if(n===ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===_a)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const N0={type:"move"};class Pr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),f=this._getHandJoint(c,_);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(N0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,V0=`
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

}`;class G0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ve,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new si({vertexShader:B0,fragmentShader:V0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ct(new Hs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H0 extends ls{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const _=new G0,m=e.getContextAttributes();let f=null,v=null;const b=[],x=[],E=new at;let y=null;const P=new Xe;P.viewport=new fe;const w=new Xe;w.viewport=new fe;const S=[P,w],M=new cd;let C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let X=b[O];return X===void 0&&(X=new Pr,b[O]=X),X.getTargetRaySpace()},this.getControllerGrip=function(O){let X=b[O];return X===void 0&&(X=new Pr,b[O]=X),X.getGripSpace()},this.getHand=function(O){let X=b[O];return X===void 0&&(X=new Pr,b[O]=X),X.getHandSpace()};function D(O){const X=x.indexOf(O.inputSource);if(X===-1)return;const ft=b[X];ft!==void 0&&(ft.update(O.inputSource,O.frame,c||r),ft.dispatchEvent({type:O.type,data:O.inputSource}))}function F(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",z);for(let O=0;O<b.length;O++){const X=x[O];X!==null&&(x[O]=null,b[O].disconnect(X))}C=null,L=null,_.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,v=null,W.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(O){if(i=O,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",F),i.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(E),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let ft=null,rt=null,wt=null;m.depth&&(wt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ft=m.stencil?os:Qi,rt=m.stencil?ss:Si);const Ft={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:o};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new wi(d.textureWidth,d.textureHeight,{format:_n,type:Yn,depthTexture:new Hc(d.textureWidth,d.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,ft),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const ft={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(i,e,ft),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new wi(p.framebufferWidth,p.framebufferHeight,{format:_n,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),W.setContext(i),W.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function z(O){for(let X=0;X<O.removed.length;X++){const ft=O.removed[X],rt=x.indexOf(ft);rt>=0&&(x[rt]=null,b[rt].disconnect(ft))}for(let X=0;X<O.added.length;X++){const ft=O.added[X];let rt=x.indexOf(ft);if(rt===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=x.length){x.push(ft),rt=Ft;break}else if(x[Ft]===null){x[Ft]=ft,rt=Ft;break}if(rt===-1)break}const wt=b[rt];wt&&wt.connect(ft)}}const U=new k,G=new k;function V(O,X,ft){U.setFromMatrixPosition(X.matrixWorld),G.setFromMatrixPosition(ft.matrixWorld);const rt=U.distanceTo(G),wt=X.projectionMatrix.elements,Ft=ft.projectionMatrix.elements,Lt=wt[14]/(wt[10]-1),ie=wt[14]/(wt[10]+1),nt=(wt[9]+1)/wt[5],dt=(wt[9]-1)/wt[5],I=(wt[8]-1)/wt[0],kt=(Ft[8]+1)/Ft[0],lt=Lt*I,At=Lt*kt,it=rt/(-I+kt),Gt=it*-I;if(X.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(Gt),O.translateZ(it),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),wt[10]===-1)O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse);else{const bt=Lt+it,R=ie+it,T=lt-Gt,Y=At+(rt-Gt),tt=nt*ie/R*bt,ot=dt*ie/R*bt;O.projectionMatrix.makePerspective(T,Y,tt,ot,bt,R),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function Z(O,X){X===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(X.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(i===null)return;let X=O.near,ft=O.far;_.texture!==null&&(_.depthNear>0&&(X=_.depthNear),_.depthFar>0&&(ft=_.depthFar)),M.near=w.near=P.near=X,M.far=w.far=P.far=ft,(C!==M.near||L!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,L=M.far),P.layers.mask=O.layers.mask|2,w.layers.mask=O.layers.mask|4,M.layers.mask=P.layers.mask|w.layers.mask;const rt=O.parent,wt=M.cameras;Z(M,rt);for(let Ft=0;Ft<wt.length;Ft++)Z(wt[Ft],rt);wt.length===2?V(M,P,w):M.projectionMatrix.copy(P.projectionMatrix),K(O,M,rt)};function K(O,X,ft){ft===null?O.matrix.copy(X.matrixWorld):(O.matrix.copy(ft.matrixWorld),O.matrix.invert(),O.matrix.multiply(X.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(X.projectionMatrix),O.projectionMatrixInverse.copy(X.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=zo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(O){l=O,d!==null&&(d.fixedFoveation=O),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let j=null;function st(O,X){if(h=X.getViewerPose(c||r),g=X,h!==null){const ft=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let rt=!1;ft.length!==M.cameras.length&&(M.cameras.length=0,rt=!0);for(let Ft=0;Ft<ft.length;Ft++){const Lt=ft[Ft];let ie=null;if(p!==null)ie=p.getViewport(Lt);else{const dt=u.getViewSubImage(d,Lt);ie=dt.viewport,Ft===0&&(t.setRenderTargetTextures(v,dt.colorTexture,d.ignoreDepthValues?void 0:dt.depthStencilTexture),t.setRenderTarget(v))}let nt=S[Ft];nt===void 0&&(nt=new Xe,nt.layers.enable(Ft),nt.viewport=new fe,S[Ft]=nt),nt.matrix.fromArray(Lt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Lt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(ie.x,ie.y,ie.width,ie.height),Ft===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),rt===!0&&M.cameras.push(nt)}const wt=i.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Ft=u.getDepthInformation(ft[0]);Ft&&Ft.isValid&&Ft.texture&&_.init(t,Ft,i.renderState)}}for(let ft=0;ft<b.length;ft++){const rt=x[ft],wt=b[ft];rt!==null&&wt!==void 0&&wt.update(rt,X,c||r)}j&&j(O,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),g=null}const W=new Qc;W.setAnimationLoop(st),this.setAnimationLoop=function(O){j=O},this.dispose=function(){}}}const mi=new vn,W0=new pe;function X0(s,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,zc(s)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function i(m,f,v,b,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(m,f):f.isMeshToonMaterial?(o(m,f),u(m,f)):f.isMeshPhongMaterial?(o(m,f),h(m,f)):f.isMeshStandardMaterial?(o(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,x)):f.isMeshMatcapMaterial?(o(m,f),g(m,f)):f.isMeshDepthMaterial?o(m,f):f.isMeshDistanceMaterial?(o(m,f),_(m,f)):f.isMeshNormalMaterial?o(m,f):f.isLineBasicMaterial?(r(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,v,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Ye&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Ye&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const v=t.get(f),b=v.envMap,x=v.envMapRotation;b&&(m.envMap.value=b,mi.copy(x),mi.x*=-1,mi.y*=-1,mi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),m.envMapRotation.value.setFromMatrix4(W0.makeRotationFromEuler(mi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function r(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,v,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*v,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,v){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ye&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function _(m,f){const v=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Y0(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,b){const x=b.program;n.uniformBlockBinding(v,x)}function c(v,b){let x=i[v.id];x===void 0&&(g(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",m));const E=b.program;n.updateUBOMapping(v,E);const y=t.render.frame;o[v.id]!==y&&(d(v),o[v.id]=y)}function h(v){const b=u();v.__bindingPointIndex=b;const x=s.createBuffer(),E=v.__size,y=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,E,y),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,x),x}function u(){for(let v=0;v<a;v++)if(r.indexOf(v)===-1)return r.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){const b=i[v.id],x=v.uniforms,E=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let y=0,P=x.length;y<P;y++){const w=Array.isArray(x[y])?x[y]:[x[y]];for(let S=0,M=w.length;S<M;S++){const C=w[S];if(p(C,y,S,E)===!0){const L=C.__offset,D=Array.isArray(C.value)?C.value:[C.value];let F=0;for(let z=0;z<D.length;z++){const U=D[z],G=_(U);typeof U=="number"||typeof U=="boolean"?(C.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,L+F,C.__data)):U.isMatrix3?(C.__data[0]=U.elements[0],C.__data[1]=U.elements[1],C.__data[2]=U.elements[2],C.__data[3]=0,C.__data[4]=U.elements[3],C.__data[5]=U.elements[4],C.__data[6]=U.elements[5],C.__data[7]=0,C.__data[8]=U.elements[6],C.__data[9]=U.elements[7],C.__data[10]=U.elements[8],C.__data[11]=0):(U.toArray(C.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,L,C.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,b,x,E){const y=v.value,P=b+"_"+x;if(E[P]===void 0)return typeof y=="number"||typeof y=="boolean"?E[P]=y:E[P]=y.clone(),!0;{const w=E[P];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return E[P]=y,!0}else if(w.equals(y)===!1)return w.copy(y),!0}return!1}function g(v){const b=v.uniforms;let x=0;const E=16;for(let P=0,w=b.length;P<w;P++){const S=Array.isArray(b[P])?b[P]:[b[P]];for(let M=0,C=S.length;M<C;M++){const L=S[M],D=Array.isArray(L.value)?L.value:[L.value];for(let F=0,z=D.length;F<z;F++){const U=D[F],G=_(U),V=x%E,Z=V%G.boundary,K=V+Z;x+=Z,K!==0&&E-K<G.storage&&(x+=E-K),L.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=G.storage}}}const y=x%E;return y>0&&(x+=E-y),v.__size=x,v.__cache={},this}function _(v){const b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=48,b.storage=48):v.isMatrix4?(b.boundary=64,b.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),b}function m(v){const b=v.target;b.removeEventListener("dispose",m);const x=r.indexOf(b.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete o[b.id]}function f(){for(const v in i)s.deleteBuffer(i[v]);r=[],i={},o={}}return{bind:l,update:c,dispose:f}}class q0{constructor(t={}){const{canvas:e=qh(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,f=null;const v=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=ni,this.toneMappingExposure=1;const x=this;let E=!1,y=0,P=0,w=null,S=-1,M=null;const C=new fe,L=new fe;let D=null;const F=new Xt(0);let z=0,U=e.width,G=e.height,V=1,Z=null,K=null;const j=new fe(0,0,U,G),st=new fe(0,0,U,G);let W=!1;const O=new Ua;let X=!1,ft=!1;this.transmissionResolutionScale=1;const rt=new pe,wt=new pe,Ft=new k,Lt=new fe,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function dt(){return w===null?V:1}let I=n;function kt(A,B){return e.getContext(A,B)}try{const A={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ca}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",Mt,!1),I===null){const B="webgl2";if(I=kt(B,A),I===null)throw kt(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let lt,At,it,Gt,bt,R,T,Y,tt,ot,Q,Dt,xt,Et,Jt,ut,Rt,Ht,Wt,Ct,ee,Zt,he,N;function vt(){lt=new nm(I),lt.init(),Zt=new O0(I,lt),At=new Kp(I,lt,t,Zt),it=new F0(I,lt),At.reverseDepthBuffer&&d&&it.buffers.depth.setReversed(!0),Gt=new om(I),bt=new S0,R=new U0(I,lt,it,bt,At,Zt,Gt),T=new Jp(x),Y=new em(x),tt=new ud(I),he=new Zp(I,tt),ot=new im(I,tt,Gt,he),Q=new am(I,ot,tt,Gt),Wt=new rm(I,At,R),ut=new jp(bt),Dt=new M0(x,T,Y,lt,At,he,ut),xt=new X0(x,bt),Et=new T0,Jt=new I0(lt),Ht=new qp(x,T,Y,it,Q,p,l),Rt=new k0(x,Q,At),N=new Y0(I,Gt,At,it),Ct=new $p(I,lt,Gt),ee=new sm(I,lt,Gt),Gt.programs=Dt.programs,x.capabilities=At,x.extensions=lt,x.properties=bt,x.renderLists=Et,x.shadowMap=Rt,x.state=it,x.info=Gt}vt();const J=new H0(x,I);this.xr=J,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const A=lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(A){A!==void 0&&(V=A,this.setSize(U,G,!1))},this.getSize=function(A){return A.set(U,G)},this.setSize=function(A,B,q=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=A,G=B,e.width=Math.floor(A*V),e.height=Math.floor(B*V),q===!0&&(e.style.width=A+"px",e.style.height=B+"px"),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(U*V,G*V).floor()},this.setDrawingBufferSize=function(A,B,q){U=A,G=B,V=q,e.width=Math.floor(A*q),e.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.getCurrentViewport=function(A){return A.copy(C)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,B,q,$){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,B,q,$),it.viewport(C.copy(j).multiplyScalar(V).round())},this.getScissor=function(A){return A.copy(st)},this.setScissor=function(A,B,q,$){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,B,q,$),it.scissor(L.copy(st).multiplyScalar(V).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(A){it.setScissorTest(W=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){K=A},this.getClearColor=function(A){return A.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(A=!0,B=!0,q=!0){let $=0;if(A){let H=!1;if(w!==null){const ht=w.texture.format;H=ht===ka||ht===Da||ht===La}if(H){const ht=w.texture.type,yt=ht===Yn||ht===Si||ht===ks||ht===ss||ht===Ra||ht===Ia,Tt=Ht.getClearColor(),Pt=Ht.getClearAlpha(),gt=Tt.r,Ut=Tt.g,It=Tt.b;yt?(g[0]=gt,g[1]=Ut,g[2]=It,g[3]=Pt,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=gt,_[1]=Ut,_[2]=It,_[3]=Pt,I.clearBufferiv(I.COLOR,0,_))}else $|=I.COLOR_BUFFER_BIT}B&&($|=I.DEPTH_BUFFER_BIT),q&&($|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",Mt,!1),Ht.dispose(),Et.dispose(),Jt.dispose(),bt.dispose(),T.dispose(),Y.dispose(),Q.dispose(),he.dispose(),N.dispose(),Dt.dispose(),J.dispose(),J.removeEventListener("sessionstart",hs),J.removeEventListener("sessionend",us),yn.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const A=Gt.autoReset,B=Rt.enabled,q=Rt.autoUpdate,$=Rt.needsUpdate,H=Rt.type;vt(),Gt.autoReset=A,Rt.enabled=B,Rt.autoUpdate=q,Rt.needsUpdate=$,Rt.type=H}function Mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function qt(A){const B=A.target;B.removeEventListener("dispose",qt),ve(B)}function ve(A){Re(A),bt.remove(A)}function Re(A){const B=bt.get(A).programs;B!==void 0&&(B.forEach(function(q){Dt.releaseProgram(q)}),A.isShaderMaterial&&Dt.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,$,H,ht){B===null&&(B=ie);const yt=H.isMesh&&H.matrixWorld.determinant()<0,Tt=cn(A,B,q,$,H);it.setMaterial($,yt);let Pt=q.index,gt=1;if($.wireframe===!0){if(Pt=ot.getWireframeAttribute(q),Pt===void 0)return;gt=2}const Ut=q.drawRange,It=q.attributes.position;let Bt=Ut.start*gt,ne=(Ut.start+Ut.count)*gt;ht!==null&&(Bt=Math.max(Bt,ht.start*gt),ne=Math.min(ne,(ht.start+ht.count)*gt)),Pt!==null?(Bt=Math.max(Bt,0),ne=Math.min(ne,Pt.count)):It!=null&&(Bt=Math.max(Bt,0),ne=Math.min(ne,It.count));const _e=ne-Bt;if(_e<0||_e===1/0)return;he.setup(H,$,Tt,q,Pt);let me,$t=Ct;if(Pt!==null&&(me=tt.get(Pt),$t=ee,$t.setIndex(me)),H.isMesh)$.wireframe===!0?(it.setLineWidth($.wireframeLinewidth*dt()),$t.setMode(I.LINES)):$t.setMode(I.TRIANGLES);else if(H.isLine){let Ot=$.linewidth;Ot===void 0&&(Ot=1),it.setLineWidth(Ot*dt()),H.isLineSegments?$t.setMode(I.LINES):H.isLineLoop?$t.setMode(I.LINE_LOOP):$t.setMode(I.LINE_STRIP)}else H.isPoints?$t.setMode(I.POINTS):H.isSprite&&$t.setMode(I.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)$t.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))$t.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ot=H._multiDrawStarts,we=H._multiDrawCounts,le=H._multiDrawCount,hn=Pt?tt.get(Pt).bytesPerElement:1,Ci=bt.get($).currentProgram.getUniforms();for(let qe=0;qe<le;qe++)Ci.setValue(I,"_gl_DrawID",qe),$t.render(Ot[qe]/hn,we[qe])}else if(H.isInstancedMesh)$t.renderInstances(Bt,_e,H.count);else if(q.isInstancedBufferGeometry){const Ot=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,we=Math.min(q.instanceCount,Ot);$t.renderInstances(Bt,_e,we)}else $t.render(Bt,_e)};function oe(A,B,q){A.transparent===!0&&A.side===Ke&&A.forceSinglePass===!1?(A.side=Ye,A.needsUpdate=!0,li(A,B,q),A.side=ii,A.needsUpdate=!0,li(A,B,q),A.side=Ke):li(A,B,q)}this.compile=function(A,B,q=null){q===null&&(q=A),f=Jt.get(q),f.init(B),b.push(f),q.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),A!==q&&A.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const $=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ht=H.material;if(ht)if(Array.isArray(ht))for(let yt=0;yt<ht.length;yt++){const Tt=ht[yt];oe(Tt,q,H),$.add(Tt)}else oe(ht,q,H),$.add(ht)}),b.pop(),f=null,$},this.compileAsync=function(A,B,q=null){const $=this.compile(A,B,q);return new Promise(H=>{function ht(){if($.forEach(function(yt){bt.get(yt).currentProgram.isReady()&&$.delete(yt)}),$.size===0){H(A);return}setTimeout(ht,10)}lt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Ge=null;function tn(A){Ge&&Ge(A)}function hs(){yn.stop()}function us(){yn.start()}const yn=new Qc;yn.setAnimationLoop(tn),typeof self<"u"&&yn.setContext(self),this.setAnimationLoop=function(A){Ge=A,J.setAnimationLoop(A),A===null?yn.stop():yn.start()},J.addEventListener("sessionstart",hs),J.addEventListener("sessionend",us),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(B),B=J.getCamera()),A.isScene===!0&&A.onBeforeRender(x,A,B,w),f=Jt.get(A,b.length),f.init(B),b.push(f),wt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),O.setFromProjectionMatrix(wt),ft=this.localClippingEnabled,X=ut.init(this.clippingPlanes,ft),m=Et.get(A,v.length),m.init(),v.push(m),J.enabled===!0&&J.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&Ai(ht,B,-1/0,x.sortObjects)}Ai(A,B,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(Z,K),nt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,nt&&Ht.addToRenderList(m,A),this.info.render.frame++,X===!0&&ut.beginShadows();const q=f.state.shadowsArray;Rt.render(q,A,B),X===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=m.opaque,H=m.transmissive;if(f.setupLights(),B.isArrayCamera){const ht=B.cameras;if(H.length>0)for(let yt=0,Tt=ht.length;yt<Tt;yt++){const Pt=ht[yt];ai($,H,A,Pt)}nt&&Ht.render(A);for(let yt=0,Tt=ht.length;yt<Tt;yt++){const Pt=ht[yt];ds(m,A,Pt,Pt.viewport)}}else H.length>0&&ai($,H,A,B),nt&&Ht.render(A),ds(m,A,B);w!==null&&P===0&&(R.updateMultisampleRenderTarget(w),R.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(x,A,B),he.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(f=b[b.length-1],X===!0&&ut.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Ai(A,B,q,$){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||O.intersectsSprite(A)){$&&Lt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);const yt=Q.update(A),Tt=A.material;Tt.visible&&m.push(A,yt,Tt,q,Lt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||O.intersectsObject(A))){const yt=Q.update(A),Tt=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Lt.copy(A.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),Lt.copy(yt.boundingSphere.center)),Lt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(Tt)){const Pt=yt.groups;for(let gt=0,Ut=Pt.length;gt<Ut;gt++){const It=Pt[gt],Bt=Tt[It.materialIndex];Bt&&Bt.visible&&m.push(A,yt,Bt,q,Lt.z,It)}}else Tt.visible&&m.push(A,yt,Tt,q,Lt.z,null)}}const ht=A.children;for(let yt=0,Tt=ht.length;yt<Tt;yt++)Ai(ht[yt],B,q,$)}function ds(A,B,q,$){const H=A.opaque,ht=A.transmissive,yt=A.transparent;f.setupLightsView(q),X===!0&&ut.setGlobalState(x.clippingPlanes,q),$&&it.viewport(C.copy($)),H.length>0&&an(H,B,q),ht.length>0&&an(ht,B,q),yt.length>0&&an(yt,B,q),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function ai(A,B,q,$){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[$.id]===void 0&&(f.state.transmissionRenderTarget[$.id]=new wi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Bs:Yn,minFilter:ti,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const ht=f.state.transmissionRenderTarget[$.id],yt=$.viewport||C;ht.setSize(yt.z*x.transmissionResolutionScale,yt.w*x.transmissionResolutionScale);const Tt=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(F),z=x.getClearAlpha(),z<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Ht.render(q);const Pt=x.toneMapping;x.toneMapping=ni;const gt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),f.setupLightsView($),X===!0&&ut.setGlobalState(x.clippingPlanes,$),an(A,q,$),R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let It=0,Bt=B.length;It<Bt;It++){const ne=B[It],_e=ne.object,me=ne.geometry,$t=ne.material,Ot=ne.group;if($t.side===Ke&&_e.layers.test($.layers)){const we=$t.side;$t.side=Ye,$t.needsUpdate=!0,ln(_e,q,$,me,$t,Ot),$t.side=we,$t.needsUpdate=!0,Ut=!0}}Ut===!0&&(R.updateMultisampleRenderTarget(ht),R.updateRenderTargetMipmap(ht))}x.setRenderTarget(Tt),x.setClearColor(F,z),gt!==void 0&&($.viewport=gt),x.toneMapping=Pt}function an(A,B,q){const $=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ht=A.length;H<ht;H++){const yt=A[H],Tt=yt.object,Pt=yt.geometry,gt=$===null?yt.material:$,Ut=yt.group;Tt.layers.test(q.layers)&&ln(Tt,B,q,Pt,gt,Ut)}}function ln(A,B,q,$,H,ht){A.onBeforeRender(x,B,q,$,H,ht),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(x,B,q,$,A,ht),H.transparent===!0&&H.side===Ke&&H.forceSinglePass===!1?(H.side=Ye,H.needsUpdate=!0,x.renderBufferDirect(q,B,$,H,A,ht),H.side=ii,H.needsUpdate=!0,x.renderBufferDirect(q,B,$,H,A,ht),H.side=Ke):x.renderBufferDirect(q,B,$,H,A,ht),A.onAfterRender(x,B,q,$,H,ht)}function li(A,B,q){B.isScene!==!0&&(B=ie);const $=bt.get(A),H=f.state.lights,ht=f.state.shadowsArray,yt=H.state.version,Tt=Dt.getParameters(A,H.state,ht,B,q),Pt=Dt.getProgramCacheKey(Tt);let gt=$.programs;$.environment=A.isMeshStandardMaterial?B.environment:null,$.fog=B.fog,$.envMap=(A.isMeshStandardMaterial?Y:T).get(A.envMap||$.environment),$.envMapRotation=$.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,gt===void 0&&(A.addEventListener("dispose",qt),gt=new Map,$.programs=gt);let Ut=gt.get(Pt);if(Ut!==void 0){if($.currentProgram===Ut&&$.lightsStateVersion===yt)return Dn(A,Tt),Ut}else Tt.uniforms=Dt.getUniforms(A),A.onBeforeCompile(Tt,x),Ut=Dt.acquireProgram(Tt,Pt),gt.set(Pt,Ut),$.uniforms=Tt.uniforms;const It=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(It.clippingPlanes=ut.uniform),Dn(A,Tt),$.needsLights=ze(A),$.lightsStateVersion=yt,$.needsLights&&(It.ambientLightColor.value=H.state.ambient,It.lightProbe.value=H.state.probe,It.directionalLights.value=H.state.directional,It.directionalLightShadows.value=H.state.directionalShadow,It.spotLights.value=H.state.spot,It.spotLightShadows.value=H.state.spotShadow,It.rectAreaLights.value=H.state.rectArea,It.ltc_1.value=H.state.rectAreaLTC1,It.ltc_2.value=H.state.rectAreaLTC2,It.pointLights.value=H.state.point,It.pointLightShadows.value=H.state.pointShadow,It.hemisphereLights.value=H.state.hemi,It.directionalShadowMap.value=H.state.directionalShadowMap,It.directionalShadowMatrix.value=H.state.directionalShadowMatrix,It.spotShadowMap.value=H.state.spotShadowMap,It.spotLightMatrix.value=H.state.spotLightMatrix,It.spotLightMap.value=H.state.spotLightMap,It.pointShadowMap.value=H.state.pointShadowMap,It.pointShadowMatrix.value=H.state.pointShadowMatrix),$.currentProgram=Ut,$.uniformsList=null,Ut}function fs(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Io.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Dn(A,B){const q=bt.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function cn(A,B,q,$,H){B.isScene!==!0&&(B=ie),R.resetTextureUnits();const ht=B.fog,yt=$.isMeshStandardMaterial?B.environment:null,Tt=w===null?x.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:rs,Pt=($.isMeshStandardMaterial?Y:T).get($.envMap||yt),gt=$.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ut=!!q.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),It=!!q.morphAttributes.position,Bt=!!q.morphAttributes.normal,ne=!!q.morphAttributes.color;let _e=ni;$.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(_e=x.toneMapping);const me=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,$t=me!==void 0?me.length:0,Ot=bt.get($),we=f.state.lights;if(X===!0&&(ft===!0||A!==M)){const Fe=A===M&&$.id===S;ut.setState($,A,Fe)}let le=!1;$.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==we.state.version||Ot.outputColorSpace!==Tt||H.isBatchedMesh&&Ot.batching===!1||!H.isBatchedMesh&&Ot.batching===!0||H.isBatchedMesh&&Ot.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ot.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ot.instancing===!1||!H.isInstancedMesh&&Ot.instancing===!0||H.isSkinnedMesh&&Ot.skinning===!1||!H.isSkinnedMesh&&Ot.skinning===!0||H.isInstancedMesh&&Ot.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ot.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ot.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ot.instancingMorph===!1&&H.morphTexture!==null||Ot.envMap!==Pt||$.fog===!0&&Ot.fog!==ht||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ut.numPlanes||Ot.numIntersection!==ut.numIntersection)||Ot.vertexAlphas!==gt||Ot.vertexTangents!==Ut||Ot.morphTargets!==It||Ot.morphNormals!==Bt||Ot.morphColors!==ne||Ot.toneMapping!==_e||Ot.morphTargetsCount!==$t)&&(le=!0):(le=!0,Ot.__version=$.version);let hn=Ot.currentProgram;le===!0&&(hn=li($,B,H));let Ci=!1,qe=!1,ps=!1;const ye=hn.getUniforms(),en=Ot.uniforms;if(it.useProgram(hn.program)&&(Ci=!0,qe=!0,ps=!0),$.id!==S&&(S=$.id,qe=!0),Ci||M!==A){it.buffers.depth.getReversed()?(rt.copy(A.projectionMatrix),$h(rt),Kh(rt),ye.setValue(I,"projectionMatrix",rt)):ye.setValue(I,"projectionMatrix",A.projectionMatrix),ye.setValue(I,"viewMatrix",A.matrixWorldInverse);const He=ye.map.cameraPosition;He!==void 0&&He.setValue(I,Ft.setFromMatrixPosition(A.matrixWorld)),At.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(I,"isOrthographic",A.isOrthographicCamera===!0),M!==A&&(M=A,qe=!0,ps=!0)}if(H.isSkinnedMesh){ye.setOptional(I,H,"bindMatrix"),ye.setOptional(I,H,"bindMatrixInverse");const Fe=H.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ye.setValue(I,"boneTexture",Fe.boneTexture,R))}H.isBatchedMesh&&(ye.setOptional(I,H,"batchingTexture"),ye.setValue(I,"batchingTexture",H._matricesTexture,R),ye.setOptional(I,H,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",H._indirectTexture,R),ye.setOptional(I,H,"batchingColorTexture"),H._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",H._colorsTexture,R));const nn=q.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&Wt.update(H,q,hn),(qe||Ot.receiveShadow!==H.receiveShadow)&&(Ot.receiveShadow=H.receiveShadow,ye.setValue(I,"receiveShadow",H.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(en.envMap.value=Pt,en.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&B.environment!==null&&(en.envMapIntensity.value=B.environmentIntensity),qe&&(ye.setValue(I,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&Ws(en,ps),ht&&$.fog===!0&&xt.refreshFogUniforms(en,ht),xt.refreshMaterialUniforms(en,$,V,G,f.state.transmissionRenderTarget[A.id]),Io.upload(I,fs(Ot),en,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Io.upload(I,fs(Ot),en,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(I,"center",H.center),ye.setValue(I,"modelViewMatrix",H.modelViewMatrix),ye.setValue(I,"normalMatrix",H.normalMatrix),ye.setValue(I,"modelMatrix",H.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Fe=$.uniformsGroups;for(let He=0,qo=Fe.length;He<qo;He++){const ci=Fe[He];N.update(ci,hn),N.bind(ci,hn)}}return hn}function Ws(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function ze(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,B,q){bt.get(A.texture).__webglTexture=B,bt.get(A.depthTexture).__webglTexture=q;const $=bt.get(A);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=q===void 0,$.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,B){const q=bt.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0};const Wo=I.createFramebuffer();this.setRenderTarget=function(A,B=0,q=0){w=A,y=B,P=q;let $=!0,H=null,ht=!1,yt=!1;if(A){const Pt=bt.get(A);if(Pt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(I.FRAMEBUFFER,null),$=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(A);else if(Pt.__hasExternalTextures)R.rebindTextures(A,bt.get(A.texture).__webglTexture,bt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const It=A.depthTexture;if(Pt.__boundDepthTexture!==It){if(It!==null&&bt.has(It)&&(A.width!==It.image.width||A.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(A)}}const gt=A.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(yt=!0);const Ut=bt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?H=Ut[B][q]:H=Ut[B],ht=!0):A.samples>0&&R.useMultisampledRTT(A)===!1?H=bt.get(A).__webglMultisampledFramebuffer:Array.isArray(Ut)?H=Ut[q]:H=Ut,C.copy(A.viewport),L.copy(A.scissor),D=A.scissorTest}else C.copy(j).multiplyScalar(V).floor(),L.copy(st).multiplyScalar(V).floor(),D=W;if(q!==0&&(H=Wo),it.bindFramebuffer(I.FRAMEBUFFER,H)&&$&&it.drawBuffers(A,H),it.viewport(C),it.scissor(L),it.setScissorTest(D),ht){const Pt=bt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,q)}else if(yt){const Pt=bt.get(A.texture),gt=B;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pt.__webglTexture,q,gt)}else if(A!==null&&q!==0){const Pt=bt.get(A.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pt.__webglTexture,q)}S=-1},this.readRenderTargetPixels=function(A,B,q,$,H,ht,yt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){it.bindFramebuffer(I.FRAMEBUFFER,Tt);try{const Pt=A.texture,gt=Pt.format,Ut=Pt.type;if(!At.textureFormatReadable(gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-$&&q>=0&&q<=A.height-H&&I.readPixels(B,q,$,H,Zt.convert(gt),Zt.convert(Ut),ht)}finally{const Pt=w!==null?bt.get(w).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,$,H,ht,yt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=bt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&yt!==void 0&&(Tt=Tt[yt]),Tt){const Pt=A.texture,gt=Pt.format,Ut=Pt.type;if(!At.textureFormatReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=A.width-$&&q>=0&&q<=A.height-H){it.bindFramebuffer(I.FRAMEBUFFER,Tt);const It=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.bufferData(I.PIXEL_PACK_BUFFER,ht.byteLength,I.STREAM_READ),I.readPixels(B,q,$,H,Zt.convert(gt),Zt.convert(Ut),0);const Bt=w!==null?bt.get(w).__webglFramebuffer:null;it.bindFramebuffer(I.FRAMEBUFFER,Bt);const ne=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Zh(I,ne,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,It),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ht),I.deleteBuffer(It),I.deleteSync(ne),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,B=null,q=0){A.isTexture!==!0&&(Zi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,A=arguments[1]);const $=Math.pow(2,-q),H=Math.floor(A.image.width*$),ht=Math.floor(A.image.height*$),yt=B!==null?B.x:0,Tt=B!==null?B.y:0;R.setTexture2D(A,0),I.copyTexSubImage2D(I.TEXTURE_2D,q,0,0,yt,Tt,H,ht),it.unbindTexture()};const Xo=I.createFramebuffer(),Yo=I.createFramebuffer();this.copyTextureToTexture=function(A,B,q=null,$=null,H=0,ht=null){A.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,A=arguments[1],B=arguments[2],ht=arguments[3]||0,q=null),ht===null&&(H!==0?(Zi("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ht=H,H=0):ht=0);let yt,Tt,Pt,gt,Ut,It,Bt,ne,_e;const me=A.isCompressedTexture?A.mipmaps[ht]:A.image;if(q!==null)yt=q.max.x-q.min.x,Tt=q.max.y-q.min.y,Pt=q.isBox3?q.max.z-q.min.z:1,gt=q.min.x,Ut=q.min.y,It=q.isBox3?q.min.z:0;else{const nn=Math.pow(2,-H);yt=Math.floor(me.width*nn),Tt=Math.floor(me.height*nn),A.isDataArrayTexture?Pt=me.depth:A.isData3DTexture?Pt=Math.floor(me.depth*nn):Pt=1,gt=0,Ut=0,It=0}$!==null?(Bt=$.x,ne=$.y,_e=$.z):(Bt=0,ne=0,_e=0);const $t=Zt.convert(B.format),Ot=Zt.convert(B.type);let we;B.isData3DTexture?(R.setTexture3D(B,0),we=I.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),we=I.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),we=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,B.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,B.unpackAlignment);const le=I.getParameter(I.UNPACK_ROW_LENGTH),hn=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ci=I.getParameter(I.UNPACK_SKIP_PIXELS),qe=I.getParameter(I.UNPACK_SKIP_ROWS),ps=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ut),I.pixelStorei(I.UNPACK_SKIP_IMAGES,It);const ye=A.isDataArrayTexture||A.isData3DTexture,en=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const nn=bt.get(A),Fe=bt.get(B),He=bt.get(nn.__renderTarget),qo=bt.get(Fe.__renderTarget);it.bindFramebuffer(I.READ_FRAMEBUFFER,He.__webglFramebuffer),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,qo.__webglFramebuffer);for(let ci=0;ci<Pt;ci++)ye&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(A).__webglTexture,H,It+ci),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,bt.get(B).__webglTexture,ht,_e+ci)),I.blitFramebuffer(gt,Ut,yt,Tt,Bt,ne,yt,Tt,I.DEPTH_BUFFER_BIT,I.NEAREST);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||bt.has(A)){const nn=bt.get(A),Fe=bt.get(B);it.bindFramebuffer(I.READ_FRAMEBUFFER,Xo),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,Yo);for(let He=0;He<Pt;He++)ye?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,nn.__webglTexture,H,It+He):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,nn.__webglTexture,H),en?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Fe.__webglTexture,ht,_e+He):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Fe.__webglTexture,ht),H!==0?I.blitFramebuffer(gt,Ut,yt,Tt,Bt,ne,yt,Tt,I.COLOR_BUFFER_BIT,I.NEAREST):en?I.copyTexSubImage3D(we,ht,Bt,ne,_e+He,gt,Ut,yt,Tt):I.copyTexSubImage2D(we,ht,Bt,ne,gt,Ut,yt,Tt);it.bindFramebuffer(I.READ_FRAMEBUFFER,null),it.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else en?A.isDataTexture||A.isData3DTexture?I.texSubImage3D(we,ht,Bt,ne,_e,yt,Tt,Pt,$t,Ot,me.data):B.isCompressedArrayTexture?I.compressedTexSubImage3D(we,ht,Bt,ne,_e,yt,Tt,Pt,$t,me.data):I.texSubImage3D(we,ht,Bt,ne,_e,yt,Tt,Pt,$t,Ot,me):A.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,ht,Bt,ne,yt,Tt,$t,Ot,me.data):A.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,ht,Bt,ne,me.width,me.height,$t,me.data):I.texSubImage2D(I.TEXTURE_2D,ht,Bt,ne,yt,Tt,$t,Ot,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,le),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,hn),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ci),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ps),ht===0&&B.generateMipmaps&&I.generateMipmap(we),it.unbindTexture()},this.copyTextureToTexture3D=function(A,B,q=null,$=null,H=0){return A.isTexture!==!0&&(Zi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,$=arguments[1]||null,A=arguments[2],B=arguments[3],H=arguments[4]||0),Zi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,B,q,$,H)},this.initRenderTarget=function(A){bt.get(A).__webglFramebuffer===void 0&&R.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?R.setTextureCube(A,0):A.isData3DTexture?R.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?R.setTexture2DArray(A,0):R.setTexture2D(A,0),it.unbindTexture()},this.resetState=function(){y=0,P=0,w=null,it.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}function pt(s,t,e){return Math.max(t,Math.min(e,s))}function mt(s,t,e){return s+(t-s)*e}function bn(s,t){const e=s.x-t.x,n=s.z-t.z;return Math.hypot(e,n)}function Ne(s,t){const e=s.x-t.x,n=s.y-t.y,i=s.z-t.z;return Math.hypot(e,n,i)}function Bn(s){return s>=6?3:s>=2?2:1}function We(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function Z0(s,t,e){return s===1?t>=4.8&&t<=8.2&&e>=-7.2&&e<=1.2?"1F-2F 主楼梯":t<-4&&e>=-2?"1F 厨房":t<-4&&e<-2?"1F 储藏室":e<-4&&t>=-4&&t<=8.5?"1F 北回廊":t>8?"1F 东侧厅廊":e>=4?"1F 大门前厅":"1F 中央大厅":s===2?t>=-8.2&&t<=-4.8&&e>=-7.2&&e<=1.2?"2F-3F 阁楼楼梯":t<-4&&e>=1?"2F 主卧室":t>4&&e>=2?"2F 书房":t>8&&e>=-5&&e<2?"2F 浴室":e<-7?"2F 北回廊":t<-8&&e<1?"2F 西走廊":"2F 中央回廊":t>=3&&e<1?"3F 配电室":t>=3&&e>=1?"3F 阁楼工具区":t<-5&&e>=1?"3F 楼梯平台":"3F 阁楼杂物间"}function $0(){const s=globalThis;return s.AudioContext??s.webkitAudioContext??null}function K0(s,t=2048){const e=new Float32Array(new ArrayBuffer(t*4)),n=Math.max(1,s),i=Math.PI/180;for(let o=0;o<t;o++){const r=o*2/t-1;e[o]=(3+n)*r*20*i/(Math.PI+n*Math.abs(r))}return e}class j0{ctx=null;masterGain=null;compressor=null;sfxBus=null;ambientGain=null;windFilter=null;droneFilter=null;tensionOscGain=null;ambientStoppables=[];whiteNoiseBuffer=null;pinkNoiseBuffer=null;brownNoiseBuffer=null;distortionCurve=null;muted=!1;disposed=!1;audioUnavailable=!1;lastPlayerYaw=Math.PI;heartbeatTimer=.2;breathTimer=.4;wasExhausted=!1;lastSpottedStingAt=-10;stepParity=0;unlock(){if(!(this.disposed||this.audioUnavailable)&&(this.ctx||this.initContext(),!!this.ctx&&this.ctx.state==="suspended"))try{this.ctx.resume().catch(()=>{})}catch{}}setMuted(t){if(this.muted=t,!(!this.ctx||!this.masterGain))try{const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.9,e,.03)}catch{}}isMuted(){return this.muted}update(t,e,n,i){if(this.disposed)return;const o=pt(Number.isFinite(t)?t:0,0,.25);if(this.lastPlayerYaw=e.yaw,!this.isRunning())return;const a=this.ctx.currentTime;if(this.ambientGain&&this.droneFilter&&this.tensionOscGain&&this.windFilter){let h=.24;i==="playing"?h=1:i==="dying"?h=.3:i==="paused"?h=.16:i==="dead"?h=.22:i==="escaped"&&(h=.12),this.ambientGain.gain.setTargetAtTime(h,a,.22);const u=i==="playing"?pt(1-(n.distanceToPlayer-2.5)/13.5,0,1):0,d=i==="playing"&&(n.state==="chase"||n.state==="attacking")?.45:0,p=pt(u+d,0,1),g=mt(145,310,p),_=i==="playing"?mt(1e-4,.045,p*p):1e-4,m=e.floor===3?310:e.floor===2?255:210;this.droneFilter.frequency.setTargetAtTime(g,a,.25),this.tensionOscGain.gain.setTargetAtTime(_,a,.25),this.windFilter.frequency.setTargetAtTime(m,a,.5)}if(this.muted)return;const l=Math.abs(n.floor-e.floor),c=n.distanceToPlayer+l*4.5;if(i==="playing"&&c<16){const h=pt(1-(c-2.5)/13.5,0,1),u=n.state==="chase"||n.state==="attacking"?.16:0,d=pt(h+u,0,1),g=60/mt(58,152,d);if(this.heartbeatTimer-=o,this.heartbeatTimer<=0){const _=mt(.1,.78,Math.pow(d,1.3)),m=mt(.22,.13,d);this.playHeartbeatPulse(_,m),this.heartbeatTimer=g}}else this.heartbeatTimer=Math.min(this.heartbeatTimer,.15);if(i==="playing")if(e.stamina<32?this.wasExhausted=!0:e.stamina>52&&(this.wasExhausted=!1),e.stamina<32||this.wasExhausted&&e.stamina<48){const u=pt((48-e.stamina)/48,.15,1),d=mt(1.65,.98,u);if(this.breathTimer-=o,this.breathTimer<=0){const p=e.hidingSpotId?.58:1;this.playBreathCycle(mt(.06,.22,u)*p,u),this.breathTimer=d}}else this.breathTimer=Math.min(this.breathTimer,.25)}playPlayerFootstep(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime;this.stepParity=1-this.stepParity;const o=.92+Math.random()*.16+(this.stepParity===0?-.04:.04),r=t?.36:.17,a=e.createOscillator(),l=e.createGain();a.type="triangle";const c=(t?132:108)*o,h=(t?46:42)*o;if(a.frequency.setValueAtTime(c,i),a.frequency.exponentialRampToValueAtTime(h,i+.08),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(r*.85,i+.007),l.gain.exponentialRampToValueAtTime(1e-4,i+.095),a.connect(l).connect(n),a.start(i),a.stop(i+.11),this.pinkNoiseBuffer){const u=e.createBufferSource();u.buffer=this.pinkNoiseBuffer;const d=e.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime((t?460:280)*o,i),d.Q.setValueAtTime(t?1.4:1.8,i);const p=e.createGain();p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(r*.72,i+.006),p.gain.exponentialRampToValueAtTime(1e-4,i+(t?.095:.075)),u.connect(d).connect(p).connect(n),u.start(i,Math.random()*2.5,.12)}if(Math.random()<(t?.55:.32)){const u=e.createOscillator(),d=e.createBiquadFilter(),p=e.createGain();u.type="sawtooth";const g=(310+Math.random()*190)*o;u.frequency.setValueAtTime(g,i+.015),u.frequency.exponentialRampToValueAtTime(g*.78,i+.14),d.type="bandpass",d.frequency.setValueAtTime(g*1.4,i+.015),d.Q.setValueAtTime(10,i+.015),p.gain.setValueAtTime(1e-4,i+.015),p.gain.linearRampToValueAtTime(r*.11,i+.04),p.gain.exponentialRampToValueAtTime(1e-4,i+.15),u.connect(d).connect(p).connect(n),u.start(i+.015),u.stop(i+.16)}}playStalkerFootstep(t,e,n,i){if(!this.canPlaySfx())return;const o=this.ctx,r=this.sfxBus,a=o.currentTime,c=1/(1+Ne(t,n)*.18);if(c<.03)return;const h=e===i,u=.9+Math.random()*.2,d=o.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(h?1800:260,a),d.Q.setValueAtTime(h?.9:1.35,a);const p=t.x-n.x,g=t.z-n.z,_=Math.hypot(p,g);let m=0;if(_>.05){const E=Math.cos(this.lastPlayerYaw),y=-Math.sin(this.lastPlayerYaw);m=pt((p*E+g*y)/_,-.85,.85)}const f=o.createGain(),v=h?1:.86;if(f.gain.setValueAtTime(c*v*.82,a),typeof o.createStereoPanner=="function"){const E=o.createStereoPanner();E.pan.setValueAtTime(m,a),d.connect(E).connect(f).connect(r)}else d.connect(f).connect(r);const b=o.createOscillator(),x=o.createGain();if(b.type="sine",b.frequency.setValueAtTime(84*u,a),b.frequency.exponentialRampToValueAtTime(28,a+.17),x.gain.setValueAtTime(1e-4,a),x.gain.linearRampToValueAtTime(.95,a+.01),x.gain.exponentialRampToValueAtTime(1e-4,a+.2),b.connect(x).connect(d),b.start(a),b.stop(a+.22),this.brownNoiseBuffer){const E=o.createBufferSource();E.buffer=this.brownNoiseBuffer;const y=o.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime((h?150:105)*u,a),y.Q.setValueAtTime(1.5,a);const P=o.createGain();P.gain.setValueAtTime(1e-4,a),P.gain.linearRampToValueAtTime(.85,a+.012),P.gain.exponentialRampToValueAtTime(1e-4,a+.18),E.connect(y).connect(P).connect(d),E.start(a,Math.random()*2.5,.22)}if(this.pinkNoiseBuffer){const E=o.createBufferSource();E.buffer=this.pinkNoiseBuffer;const y=o.createBiquadFilter();y.type="bandpass",y.frequency.setValueAtTime(760*u,a),y.Q.setValueAtTime(1.2,a);const P=o.createGain();P.gain.setValueAtTime(1e-4,a),P.gain.linearRampToValueAtTime(.45,a+.005),P.gain.exponentialRampToValueAtTime(1e-4,a+.09),E.connect(y).connect(P).connect(d),E.start(a,Math.random()*2.5,.12)}}playFlashlightClick(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const o=t.createBufferSource();o.buffer=this.whiteNoiseBuffer;const r=t.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,n);const a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.32,n+.002),a.gain.exponentialRampToValueAtTime(1e-4,n+.022),o.connect(r).connect(a).connect(e),o.start(n,Math.random()*1.2,.03)}const i=[{offset:0,startHz:3300,endHz:1850,gain:.16,dur:.018},{offset:.026,startHz:2700,endHz:1500,gain:.1,dur:.014}];for(const o of i){const r=n+o.offset,a=t.createOscillator(),l=t.createGain();a.type="square",a.frequency.setValueAtTime(o.startHz,r),a.frequency.exponentialRampToValueAtTime(o.endHz,r+o.dur),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(o.gain,r+.002),l.gain.exponentialRampToValueAtTime(1e-4,r+o.dur),a.connect(l).connect(e),a.start(r),a.stop(r+o.dur+.01)}}playDoorCreak(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=1/(1+Math.max(0,t)*.22);if(o<.03)return;const r=.58+Math.random()*.18,a=e.createGain();a.gain.setValueAtTime(o*.42,i),a.connect(n);const l=e.createOscillator(),c=e.createOscillator(),h=e.createGain(),u=e.createBiquadFilter(),d=e.createBiquadFilter(),p=e.createGain(),g=185+Math.random()*55;if(l.type="sawtooth",l.frequency.setValueAtTime(g,i),l.frequency.exponentialRampToValueAtTime(g*1.62,i+r*.42),l.frequency.exponentialRampToValueAtTime(g*.82,i+r),c.type="sine",c.frequency.setValueAtTime(16+Math.random()*8,i),h.gain.setValueAtTime(24,i),c.connect(h).connect(l.frequency),u.type="bandpass",u.frequency.setValueAtTime(480,i),u.frequency.linearRampToValueAtTime(760,i+r*.5),u.Q.setValueAtTime(8.5,i),d.type="bandpass",d.frequency.setValueAtTime(1280,i),d.Q.setValueAtTime(10,i),p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(.55,i+.08),p.gain.setValueAtTime(.42,i+r*.6),p.gain.exponentialRampToValueAtTime(1e-4,i+r),l.connect(u).connect(p),l.connect(d).connect(p),p.connect(a),l.start(i),c.start(i),l.stop(i+r+.03),c.stop(i+r+.03),this.pinkNoiseBuffer){const _=e.createBufferSource();_.buffer=this.pinkNoiseBuffer;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(340,i),m.Q.setValueAtTime(2.5,i);const f=e.createGain();f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(.24,i+.07),f.gain.exponentialRampToValueAtTime(1e-4,i+r*.9),_.connect(m).connect(f).connect(a),_.start(i,Math.random()*2,r)}}playDrawerSlide(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const a=t.createBufferSource();a.buffer=this.pinkNoiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(480,n),l.frequency.linearRampToValueAtTime(790,n+.14),l.frequency.linearRampToValueAtTime(420,n+.25),l.Q.setValueAtTime(3.2,n);const c=t.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(.32,n+.03),c.gain.setValueAtTime(.26,n+.18),c.gain.exponentialRampToValueAtTime(1e-4,n+.27),a.connect(l).connect(c).connect(e),a.start(n,Math.random()*2.5,.3)}const i=n+.2,o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(165,i),o.frequency.exponentialRampToValueAtTime(68,i+.055),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.2,i+.006),r.gain.exponentialRampToValueAtTime(1e-4,i+.065),o.connect(r).connect(e),o.start(i),o.stop(i+.08)}playItemPickup(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(640,n),i.frequency.exponentialRampToValueAtTime(240,n+.04),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.2,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.048),i.connect(o).connect(e),i.start(n),i.stop(n+.06);const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(1980,n+.02),r.frequency.exponentialRampToValueAtTime(1720,n+.09),a.gain.setValueAtTime(1e-4,n+.02),a.gain.linearRampToValueAtTime(.11,n+.025),a.gain.exponentialRampToValueAtTime(1e-4,n+.095),r.connect(a).connect(e),r.start(n+.02),r.stop(n+.11)}playItemDrop(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[{delay:0,gain:.72,pitch:1},{delay:.125,gain:.42,pitch:1.16},{delay:.22,gain:.2,pitch:1.28}];for(const o of i){const r=n+o.delay,a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.setValueAtTime(145*o.pitch,r),a.frequency.exponentialRampToValueAtTime(44,r+.09),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(o.gain*.65,r+.005),l.gain.exponentialRampToValueAtTime(1e-4,r+.11),a.connect(l).connect(e),a.start(r),a.stop(r+.12);const c=[587,932,1480,2240];for(let h=0;h<c.length;h++){const u=t.createOscillator(),d=t.createGain();u.type=h%2===0?"triangle":"sine",u.frequency.setValueAtTime(c[h]*o.pitch,r);const p=.22/(1+h*.45);d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(o.gain*.22/(1+h*.5),r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+p),u.connect(d).connect(e),u.start(r),u.stop(r+p+.02)}if(this.whiteNoiseBuffer){const h=t.createBufferSource();h.buffer=this.whiteNoiseBuffer;const u=t.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(1600*o.pitch,r),u.Q.setValueAtTime(1.8,r);const d=t.createGain();d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(o.gain*.42,r+.003),d.gain.exponentialRampToValueAtTime(1e-4,r+.06),h.connect(u).connect(d).connect(e),h.start(r,Math.random()*1.2,.08)}}}playPryCrate(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(1320,n),i.frequency.exponentialRampToValueAtTime(640,n+.09),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.28,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.1),i.connect(o).connect(e),i.start(n),i.stop(n+.12);const r=t.createOscillator(),a=t.createBiquadFilter(),l=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(165,n+.05),r.frequency.exponentialRampToValueAtTime(280,n+.34),a.type="bandpass",a.frequency.setValueAtTime(520,n+.05),a.Q.setValueAtTime(6,n+.05),l.gain.setValueAtTime(1e-4,n+.05),l.gain.linearRampToValueAtTime(.22,n+.14),l.gain.exponentialRampToValueAtTime(1e-4,n+.38),r.connect(a).connect(l).connect(e),r.start(n+.05),r.stop(n+.4);const c=[{delay:.25,freq:980,gain:.62},{delay:.38,freq:1380,gain:.72},{delay:.49,freq:820,gain:.56}];for(const p of c){const g=n+p.delay;if(this.whiteNoiseBuffer){const f=t.createBufferSource();f.buffer=this.whiteNoiseBuffer;const v=t.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(p.freq,g),v.Q.setValueAtTime(2.2,g);const b=t.createGain();b.gain.setValueAtTime(1e-4,g),b.gain.linearRampToValueAtTime(p.gain,g+.003),b.gain.exponentialRampToValueAtTime(1e-4,g+.085),f.connect(v).connect(b).connect(e),f.start(g,Math.random()*1.2,.1)}const _=t.createOscillator(),m=t.createGain();_.type="square",_.frequency.setValueAtTime(p.freq*.45,g),_.frequency.exponentialRampToValueAtTime(95,g+.065),m.gain.setValueAtTime(1e-4,g),m.gain.linearRampToValueAtTime(p.gain*.38,g+.004),m.gain.exponentialRampToValueAtTime(1e-4,g+.075),_.connect(m).connect(e),_.start(g),_.stop(g+.085)}const h=n+.64,u=t.createOscillator(),d=t.createGain();u.type="triangle",u.frequency.setValueAtTime(125,h),u.frequency.exponentialRampToValueAtTime(42,h+.14),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(.45,h+.008),d.gain.exponentialRampToValueAtTime(1e-4,h+.16),u.connect(d).connect(e),u.start(h),u.stop(h+.18)}playBreakerSwitch(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=e.createOscillator(),r=e.createGain();if(o.type="triangle",o.frequency.setValueAtTime(130,i),o.frequency.exponentialRampToValueAtTime(38,i+.12),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.65,i+.006),r.gain.exponentialRampToValueAtTime(1e-4,i+.14),o.connect(r).connect(n),o.start(i),o.stop(i+.16),this.whiteNoiseBuffer){const m=e.createBufferSource();m.buffer=this.whiteNoiseBuffer;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(1850,i),f.Q.setValueAtTime(2.6,i);const v=e.createGain();v.gain.setValueAtTime(1e-4,i),v.gain.linearRampToValueAtTime(.42,i+.004),v.gain.exponentialRampToValueAtTime(1e-4,i+.055),m.connect(f).connect(v).connect(n),m.start(i,Math.random()*1.1,.07)}if(!t)return;const a=e.createOscillator(),l=e.createOscillator(),c=e.createBiquadFilter(),h=e.createGain();a.type="sawtooth",l.type="triangle",a.frequency.setValueAtTime(52,i+.05),a.frequency.exponentialRampToValueAtTime(60,i+.45),l.frequency.setValueAtTime(104,i+.05),l.frequency.exponentialRampToValueAtTime(120,i+.45),c.type="lowpass",c.frequency.setValueAtTime(420,i+.05),h.gain.setValueAtTime(1e-4,i+.05),h.gain.linearRampToValueAtTime(.32,i+.35),h.gain.setValueAtTime(.24,i+1),h.gain.exponentialRampToValueAtTime(1e-4,i+1.55),a.connect(c),l.connect(c),c.connect(h).connect(n),a.start(i+.05),l.start(i+.05),a.stop(i+1.6),l.stop(i+1.6);const u=i+.22,d=1.25;if(this.pinkNoiseBuffer){const m=e.createBufferSource();m.buffer=this.pinkNoiseBuffer,m.loop=!0;const f=e.createBiquadFilter();f.type="bandpass",f.frequency.setValueAtTime(340,u),f.frequency.linearRampToValueAtTime(520,u+d),f.Q.setValueAtTime(3,u);const v=e.createOscillator(),b=e.createGain(),x=e.createGain();v.type="square",v.frequency.setValueAtTime(14,u),b.gain.setValueAtTime(.14,u),x.gain.setValueAtTime(1e-4,u),x.gain.linearRampToValueAtTime(.38,u+.14),x.gain.setValueAtTime(.32,u+d-.18),x.gain.exponentialRampToValueAtTime(1e-4,u+d),v.connect(b).connect(x.gain),m.connect(f).connect(x).connect(n),m.start(u),v.start(u),m.stop(u+d+.03),v.stop(u+d+.03)}const p=u+d-.04,g=e.createOscillator(),_=e.createGain();g.type="triangle",g.frequency.setValueAtTime(180,p),g.frequency.exponentialRampToValueAtTime(55,p+.16),_.gain.setValueAtTime(1e-4,p),_.gain.linearRampToValueAtTime(.45,p+.008),_.gain.exponentialRampToValueAtTime(1e-4,p+.18),g.connect(_).connect(n),g.start(p),g.stop(p+.2)}playCutChain(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=n+.04;if(this.whiteNoiseBuffer){const a=t.createBufferSource();a.buffer=this.whiteNoiseBuffer;const l=t.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(1400,i);const c=t.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.85,i+.002),c.gain.exponentialRampToValueAtTime(1e-4,i+.09),a.connect(l).connect(c).connect(e),a.start(i,Math.random()*1.1,.11)}const o=[2480,3720,1620];for(let a=0;a<o.length;a++){const l=t.createOscillator(),c=t.createGain();l.type=a===0?"sawtooth":"sine",l.frequency.setValueAtTime(o[a],i),l.frequency.exponentialRampToValueAtTime(o[a]*.86,i+.22),c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.28/(a+1),i+.003),c.gain.exponentialRampToValueAtTime(1e-4,i+.24),l.connect(c).connect(e),l.start(i),l.stop(i+.26)}const r=[.13,.19,.26,.34,.43,.54];for(let a=0;a<r.length;a++){const l=n+r[a],c=.34*Math.pow(.8,a),h=t.createOscillator(),u=t.createGain();h.type="triangle";const d=1450+a*537%1350;h.frequency.setValueAtTime(d,l),h.frequency.exponentialRampToValueAtTime(d*.72,l+.085),u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(c,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+.09),h.connect(u).connect(e),h.start(l),h.stop(l+.11)}}playUnlockDoor(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[.02,.1,.18];for(let c=0;c<i.length;c++){const h=n+i[c],u=t.createOscillator(),d=t.createGain();u.type="square",u.frequency.setValueAtTime(1650+c*280,h),u.frequency.exponentialRampToValueAtTime(920,h+.028),d.gain.setValueAtTime(1e-4,h),d.gain.linearRampToValueAtTime(.16,h+.003),d.gain.exponentialRampToValueAtTime(1e-4,h+.032),u.connect(d).connect(e),u.start(h),u.stop(h+.04)}const o=n+.27,r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(340,o),r.frequency.exponentialRampToValueAtTime(95,o+.13),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.48,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+.16),r.connect(a).connect(e),r.start(o),r.stop(o+.18);const l=n+.4;if(this.whiteNoiseBuffer){const c=t.createBufferSource();c.buffer=this.whiteNoiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(2100,l),h.Q.setValueAtTime(3,l);const u=t.createGain();u.gain.setValueAtTime(1e-4,l),u.gain.linearRampToValueAtTime(.3,l+.003),u.gain.exponentialRampToValueAtTime(1e-4,l+.045),c.connect(h).connect(u).connect(e),c.start(l,Math.random()*1.1,.06)}}playWardrobeToggle(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createBiquadFilter(),r=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(310,n),i.frequency.exponentialRampToValueAtTime(220,n+.28),o.type="bandpass",o.frequency.setValueAtTime(620,n),o.Q.setValueAtTime(7.5,n),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.14,n+.045),r.gain.exponentialRampToValueAtTime(1e-4,n+.3),i.connect(o).connect(r).connect(e),i.start(n),i.stop(n+.32);const a=n+.22,l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(140,a),l.frequency.exponentialRampToValueAtTime(58,a+.06),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.18,a+.006),c.gain.exponentialRampToValueAtTime(1e-4,a+.075),l.connect(c).connect(e),l.start(a),l.stop(a+.09)}playSpottedSting(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(n-this.lastSpottedStingAt<1.2)return;this.lastSpottedStingAt=n;const i=[164.81,174.61,233.08,329.63,349.23],o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(520,n),o.frequency.exponentialRampToValueAtTime(2600,n+.14),o.frequency.exponentialRampToValueAtTime(760,n+1.35),o.Q.setValueAtTime(1.8,n);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.55,n+.03),r.gain.exponentialRampToValueAtTime(.18,n+.45),r.gain.exponentialRampToValueAtTime(1e-4,n+1.45),o.connect(r).connect(e);for(let c=0;c<i.length;c++){const h=t.createOscillator();h.type=c<2?"sawtooth":"triangle",h.frequency.setValueAtTime(i[c],n),h.frequency.linearRampToValueAtTime(i[c]*(c%2===0?1.018:.985),n+1.4),h.connect(o),h.start(n),h.stop(n+1.5)}const a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.setValueAtTime(62,n),a.frequency.exponentialRampToValueAtTime(30,n+.75),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.55,n+.025),l.gain.exponentialRampToValueAtTime(1e-4,n+.85),a.connect(l).connect(e),a.start(n),a.stop(n+.9)}playJumpScareSlash(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const p=t.createBufferSource();p.buffer=this.whiteNoiseBuffer;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(850,n),g.frequency.exponentialRampToValueAtTime(4800,n+.075),g.frequency.exponentialRampToValueAtTime(1100,n+.19),g.Q.setValueAtTime(2.4,n);const _=t.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(.85,n+.045),_.gain.exponentialRampToValueAtTime(1e-4,n+.21),p.connect(g).connect(_).connect(e),p.start(n,Math.random()*.8,.24)}const i=t.createOscillator(),o=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(3100,n+.02),i.frequency.exponentialRampToValueAtTime(1380,n+.26),o.gain.setValueAtTime(1e-4,n+.02),o.gain.linearRampToValueAtTime(.28,n+.04),o.gain.exponentialRampToValueAtTime(1e-4,n+.28),i.connect(o).connect(e),i.start(n+.02),i.stop(n+.3);const r=n+.06,a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.setValueAtTime(115,r),a.frequency.exponentialRampToValueAtTime(24,r+.42),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.95,r+.012),l.gain.exponentialRampToValueAtTime(1e-4,r+.48),a.connect(l).connect(e),a.start(r),a.stop(r+.52);const c=t.createWaveShaper();c.curve=this.distortionCurve,c.oversample="2x";const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1600,r),h.frequency.exponentialRampToValueAtTime(620,r+.72),h.Q.setValueAtTime(1.5,r);const u=t.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(.62,r+.025),u.gain.exponentialRampToValueAtTime(.18,r+.36),u.gain.exponentialRampToValueAtTime(1e-4,r+.8),c.connect(h).connect(u).connect(e);const d=[495,534,742,1085];for(let p=0;p<d.length;p++){const g=t.createOscillator();g.type="sawtooth",g.frequency.setValueAtTime(d[p],r),g.frequency.exponentialRampToValueAtTime(d[p]*(p%2===0?.72:1.15),r+.76),g.connect(c),g.start(r),g.stop(r+.82)}}playEscapeChime(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const o=t.createBufferSource();o.buffer=this.pinkNoiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(320,n),r.frequency.exponentialRampToValueAtTime(740,n+.95),r.frequency.exponentialRampToValueAtTime(240,n+2.5),r.Q.setValueAtTime(1.4,n);const a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.24,n+.65),a.gain.exponentialRampToValueAtTime(1e-4,n+2.6),o.connect(r).connect(a).connect(e),o.start(n,0,2.7)}const i=[{hz:146.83,delay:0,gain:.24},{hz:220,delay:.08,gain:.22},{hz:369.99,delay:.16,gain:.2},{hz:440,delay:.24,gain:.18},{hz:587.33,delay:.34,gain:.16}];for(const o of i){const r=n+o.delay,a=t.createOscillator(),l=t.createOscillator(),c=t.createBiquadFilter(),h=t.createGain();a.type="sine",l.type="triangle",a.frequency.setValueAtTime(o.hz,r),l.frequency.setValueAtTime(o.hz*2,r),c.type="lowpass",c.frequency.setValueAtTime(2200,r),c.frequency.exponentialRampToValueAtTime(680,r+2.5),h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(o.gain,r+.12),h.gain.exponentialRampToValueAtTime(1e-4,r+2.7);const u=t.createGain();u.gain.setValueAtTime(.18,r),a.connect(c),l.connect(u).connect(c),c.connect(h).connect(e),a.start(r),l.start(r),a.stop(r+2.8),l.stop(r+2.8)}}dispose(){if(!this.disposed){this.disposed=!0;for(const t of this.ambientStoppables)try{t.stop(),t.disconnect()}catch{}this.ambientStoppables=[];for(const t of[this.sfxBus,this.ambientGain,this.compressor,this.masterGain])if(t)try{t.disconnect()}catch{}if(this.ctx){const t=this.ctx;this.ctx=null;try{t.close().catch(()=>{})}catch{}}this.masterGain=null,this.compressor=null,this.sfxBus=null,this.ambientGain=null,this.windFilter=null,this.droneFilter=null,this.tensionOscGain=null}}isRunning(){return!this.disposed&&this.ctx!==null&&this.ctx.state==="running"}canPlaySfx(){return this.isRunning()&&!this.muted&&this.sfxBus!==null}initContext(){const t=$0();if(!t){this.audioUnavailable=!0;return}try{const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.setValueAtTime(-12,e.currentTime),n.knee.setValueAtTime(16,e.currentTime),n.ratio.setValueAtTime(6,e.currentTime),n.attack.setValueAtTime(.005,e.currentTime),n.release.setValueAtTime(.16,e.currentTime);const i=e.createGain();i.gain.setValueAtTime(this.muted?0:.9,e.currentTime);const o=e.createGain();o.gain.setValueAtTime(.95,e.currentTime);const r=e.createGain();r.gain.setValueAtTime(.24,e.currentTime),o.connect(n),r.connect(n),n.connect(i),i.connect(e.destination),this.compressor=n,this.masterGain=i,this.sfxBus=o,this.ambientGain=r,this.buildNoiseBuffers(e),this.distortionCurve=K0(45),this.startAmbientSoundscape(e,r)}catch{this.audioUnavailable=!0,this.ctx=null}}buildNoiseBuffers(t){const e=t.sampleRate,n=Math.floor(e*2),i=t.createBuffer(1,n,e),o=i.getChannelData(0);for(let x=0;x<n;x++)o[x]=Math.random()*2-1;this.whiteNoiseBuffer=i;const r=Math.floor(e*4),a=t.createBuffer(1,r,e),l=a.getChannelData(0);let c=0,h=0,u=0,d=0,p=0,g=0,_=0;for(let x=0;x<r;x++){const E=Math.random()*2-1;c=.99886*c+E*.0555179,h=.99332*h+E*.0750759,u=.969*u+E*.153852,d=.8665*d+E*.3104856,p=.55*p+E*.5329522,g=-.7616*g-E*.016898,l[x]=(c+h+u+d+p+g+_+E*.5362)*.11,_=E*.115926}this.pinkNoiseBuffer=a;const m=Math.floor(e*4),f=t.createBuffer(1,m,e),v=f.getChannelData(0);let b=0;for(let x=0;x<m;x++){const E=Math.random()*2-1;b=(b+.02*E)/1.02,v[x]=pt(b*3.4,-1,1)}this.brownNoiseBuffer=f}startAmbientSoundscape(t,e){const n=t.currentTime;if(this.pinkNoiseBuffer){const u=t.createBufferSource();u.buffer=this.pinkNoiseBuffer,u.loop=!0;const d=t.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(220,n),d.Q.setValueAtTime(2.4,n);const p=t.createOscillator(),g=t.createGain();p.type="sine",p.frequency.setValueAtTime(.11,n),g.gain.setValueAtTime(95,n),p.connect(g).connect(d.frequency);const _=t.createGain();_.gain.setValueAtTime(.16,n),u.connect(d).connect(_).connect(e),u.start(n),p.start(n),this.windFilter=d,this.ambientStoppables.push(u,p)}if(this.brownNoiseBuffer){const u=t.createBufferSource();u.buffer=this.brownNoiseBuffer,u.loop=!0;const d=t.createBiquadFilter();d.type="lowpass",d.frequency.setValueAtTime(95,n);const p=t.createGain();p.gain.setValueAtTime(.14,n),u.connect(d).connect(p).connect(e),u.start(n),this.ambientStoppables.push(u)}const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(150,n),i.Q.setValueAtTime(1.1,n);const o=t.createGain();o.gain.setValueAtTime(.085,n),i.connect(o).connect(e);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(48,n);const a=t.createOscillator();a.type="triangle",a.frequency.setValueAtTime(71.6,n);const l=t.createGain();l.gain.setValueAtTime(.45,n);const c=t.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(51.2,n);const h=t.createGain();h.gain.setValueAtTime(1e-4,n),r.connect(i),a.connect(l).connect(i),c.connect(h).connect(i),r.start(n),a.start(n),c.start(n),this.droneFilter=i,this.tensionOscGain=h,this.ambientStoppables.push(r,a,c)}playHeartbeatPulse(t,e){if(!this.canPlaySfx())return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(145,o),r.Q.setValueAtTime(1.2,o),r.connect(i);const a=[{offset:0,startHz:78,endHz:34,gain:t,dur:.12},{offset:e,startHz:64,endHz:30,gain:t*.68,dur:.1}];for(const l of a){const c=o+l.offset,h=n.createOscillator(),u=n.createGain();if(h.type="sine",h.frequency.setValueAtTime(l.startHz,c),h.frequency.exponentialRampToValueAtTime(l.endHz,c+l.dur),u.gain.setValueAtTime(1e-4,c),u.gain.linearRampToValueAtTime(l.gain,c+.015),u.gain.exponentialRampToValueAtTime(1e-4,c+l.dur+.02),h.connect(u).connect(r),h.start(c),h.stop(c+l.dur+.04),this.brownNoiseBuffer){const d=n.createBufferSource();d.buffer=this.brownNoiseBuffer;const p=n.createGain();p.gain.setValueAtTime(1e-4,c),p.gain.linearRampToValueAtTime(l.gain*.45,c+.012),p.gain.exponentialRampToValueAtTime(1e-4,c+l.dur),d.connect(p).connect(r),d.start(c,Math.random()*2.5,l.dur+.02)}}}playBreathCycle(t,e){if(!this.canPlaySfx()||!this.pinkNoiseBuffer)return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,r=mt(.32,.22,e),a=r+.05,l=mt(.42,.28,e),c=n.createBufferSource();c.buffer=this.pinkNoiseBuffer;const h=n.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(920,o),h.frequency.linearRampToValueAtTime(1260,o+r),h.Q.setValueAtTime(2.8,o);const u=n.createGain();u.gain.setValueAtTime(1e-4,o),u.gain.linearRampToValueAtTime(t*.72,o+r*.45),u.gain.exponentialRampToValueAtTime(1e-4,o+r),c.connect(h).connect(u).connect(i),c.start(o,Math.random()*2.4,r+.02);const d=o+a,p=n.createBufferSource();p.buffer=this.pinkNoiseBuffer;const g=n.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(760,d),g.frequency.exponentialRampToValueAtTime(430,d+l),g.Q.setValueAtTime(2.2,d);const _=n.createGain();_.gain.setValueAtTime(1e-4,d),_.gain.linearRampToValueAtTime(t,d+l*.28),_.gain.exponentialRampToValueAtTime(1e-4,d+l),p.connect(g).connect(_).connect(i),p.start(d,Math.random()*2.4,l+.02)}}function J0(){return new j0}const Ns=4,$i={1:0,2:4,3:8},bo={minX:-12,maxX:12,minZ:-10,maxZ:10},Qt={radius:.36,standHeight:1.75,standEyeHeight:1.6,crouchHeight:.96,crouchEyeHeight:.84,walkSpeed:3.3,sprintSpeed:5.5,crouchSpeed:1.75,gravity:22,maxStepUp:.65,maxStamina:100,staminaDrainPerSec:28,staminaRegenPerSec:17,staminaResumeThreshold:18,interactDistance:2.65,spawnPosition:{x:0,y:0,z:6.4},spawnYaw:Math.PI,spawnPitch:-.04},xe={radius:.42,height:2.18,eyeHeight:1.88,patrolSpeed:2.2,investigateSpeed:3.15,chaseSpeed:4.05,searchSpeed:2.55,visionRange:14.5,visionRangeFlashlightBonus:3.5,visionFovDeg:104,attackRange:1.75,attackWindupSec:.42,investigatePauseSec:3,searchDurationSec:5.5,doorOpenDistance:1.65,spawnProtectionSec:5},mn={walkStep:4.5,sprintStep:13.5,doorCreak:8.5,drawerSlide:6,itemDrop:17,pryCrate:19,breakerSwitch:20,cutChain:19,unlockDoor:10},Rn={fuse:{id:"fuse",name:"保险丝",shortDesc:"装入 3F 配电箱以恢复电力",color:14261030},bolt_cutters:{id:"bolt_cutters",name:"断线钳",shortDesc:"剪断 1F 大门上的铁链挂锁",color:12073517},crowbar:{id:"crowbar",name:"撬棍",shortDesc:"撬开 2F 书房封死的木箱",color:6058634},exit_key:{id:"exit_key",name:"大门钥匙",shortDesc:"解开 1F 主大门锁芯",color:15124590}},Qn=.06,sh=.14,Q0=.16,ql=.02,Zl=.98;function Ea(s,t,e,n,i,o=Qt.maxStepUp){const r=t+o;let a=-1/0;for(let l=0;l<n.length;l++){const c=n[l];s>=c.minX-Qn&&s<=c.maxX+Qn&&e>=c.minZ-Qn&&e<=c.maxZ+Qn&&c.y<=r&&c.y>a&&(a=c.y)}for(let l=0;l<i.length;l++){const c=i[l];if(s>=c.minX-Qn&&s<=c.maxX+Qn&&e>=c.minZ-Qn&&e<=c.maxZ+Qn){const h=c.axis==="x"?s:e,u=c.endCoord-c.startCoord,d=Math.abs(u)>1e-6?pt((h-c.startCoord)/u,0,1):0,p=c.startY+d*(c.endY-c.startY);p<=r&&p>a&&(a=p)}}return a===-1/0?0:a}function Aa(s,t,e,n,i=4){let o=s.x;const r=s.y;let a=s.z;const l=r+sh,c=r+e,h=t*t,u=t+Q0,d=bo.minX+u,p=bo.maxX-u,g=bo.minZ+u,_=bo.maxZ-u,m=Math.max(1,i);for(let f=0;f<m;f++){for(let v=0;v<n.length;v++){const b=n[v];if(!b.enabled||b.maxY<=l||b.minY>=c)continue;const x=pt(o,b.minX,b.maxX),E=pt(a,b.minZ,b.maxZ),y=o-x,P=a-E,w=y*y+P*P;if(!(w>=h))if(w>1e-12){const S=Math.sqrt(w),M=t-S;o+=y/S*M,a+=P/S*M}else{const S=o-b.minX,M=b.maxX-o,C=a-b.minZ,L=b.maxZ-a;S<=M&&S<=C&&S<=L?o=b.minX-t:M<=C&&M<=L?o=b.maxX+t:C<=L?a=b.minZ-t:a=b.maxZ+t}}o=pt(o,d,p),a=pt(a,g,_)}return{x:o,y:r,z:a}}function tg(s,t,e,n){const i=s.y+sh,o=s.y+e,r=Math.max(.02,t-.02),a=r*r;for(let l=0;l<n.length;l++){const c=n[l];if(!c.enabled||c.maxY<=i||c.minY>=o)continue;const h=pt(s.x,c.minX,c.maxX),u=pt(s.z,c.minZ,c.maxZ),d=s.x-h,p=s.z-u;if(d*d+p*p<a)return!1}return!0}function Rr(s,t,e){const n=t.x-s.x,i=t.y-s.y,o=t.z-s.z;if(n*n+i*i+o*o<1e-10)return!0;for(let r=0;r<e.length;r++){const a=e[r];if(!a.enabled||!a.blocksVision)continue;let l=ql,c=Zl;if(Math.abs(n)<1e-9){if(s.x<a.minX||s.x>a.maxX)continue}else{const h=1/n;let u=(a.minX-s.x)*h,d=(a.maxX-s.x)*h;if(u>d){const p=u;u=d,d=p}if(u>l&&(l=u),d<c&&(c=d),l>c)continue}if(Math.abs(i)<1e-9){if(s.y<a.minY||s.y>a.maxY)continue}else{const h=1/i;let u=(a.minY-s.y)*h,d=(a.maxY-s.y)*h;if(u>d){const p=u;u=d,d=p}if(u>l&&(l=u),d<c&&(c=d),l>c)continue}if(Math.abs(o)<1e-9){if(s.z<a.minZ||s.z>a.maxZ)continue}else{const h=1/o;let u=(a.minZ-s.z)*h,d=(a.maxZ-s.z)*h;if(u>d){const p=u;u=d,d=p}if(u>l&&(l=u),d<c&&(c=d),l>c)continue}if(c>ql&&l<Zl)return!1}return!0}function eg(s,t,e){if(!t)return null;for(let n=0;n<e.length;n++){const i=e[n];if(i.type!=="under_furniture"||!i.zone||Math.abs(s.y-i.anchorPos.y)>=1.2)continue;const{minX:o,maxX:r,minZ:a,maxZ:l}=i.zone;if(s.x>=o&&s.x<=r&&s.z>=a&&s.z<=l)return i}return null}const gi=70,ng=74.5,ig=66.5,sg=.018,$l=.006,Kl=.002,jl=60,Ir=256,Mo=.0022,Jl=1.3,og=2.85,rg=1.95,Mn=Math.PI*.46,Ql=.62,So=.35,ag=.45,lg=1.55,cg=1.85,hg=.05;function ug(){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=Ir,s.height=Ir;const t=s.getContext("2d");if(!t)return null;const e=Ir,n=e*.5,i=n-2;t.fillStyle="#000000",t.fillRect(0,0,e,e);const o=t.createRadialGradient(n,n,0,n,n,i);o.addColorStop(0,"rgb(255, 250, 238)"),o.addColorStop(.17,"rgb(255, 245, 224)"),o.addColorStop(.33,"rgb(226, 212, 188)"),o.addColorStop(.5,"rgb(154, 146, 134)"),o.addColorStop(.7,"rgb(88, 84, 80)"),o.addColorStop(.86,"rgb(36, 35, 34)"),o.addColorStop(.97,"rgb(0, 0, 0)"),o.addColorStop(1,"rgb(0, 0, 0)"),t.fillStyle=o,t.beginPath(),t.arc(n,n,i,0,Math.PI*2),t.fill(),t.save(),t.globalCompositeOperation="lighter";const r=t.createRadialGradient(n,n,0,n,n,i*.28);r.addColorStop(0,"rgba(255, 252, 244, 0.22)"),r.addColorStop(.55,"rgba(255, 246, 226, 0.08)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=r,t.beginPath(),t.arc(n,n,i*.28,0,Math.PI*2),t.fill();const a=t.createRadialGradient(n,n,i*.42,n,n,i*.66);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(.36,"rgba(255, 236, 200, 0.13)"),a.addColorStop(.54,"rgba(244, 236, 226, 0.09)"),a.addColorStop(.76,"rgba(196, 218, 255, 0.075)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i*.66,0,Math.PI*2),t.fill();const l=t.createRadialGradient(n,n,i*.72,n,n,i*.91);l.addColorStop(0,"rgba(0, 0, 0, 0)"),l.addColorStop(.45,"rgba(232, 224, 212, 0.085)"),l.addColorStop(.74,"rgba(186, 198, 216, 0.04)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.beginPath(),t.arc(n,n,i*.91,0,Math.PI*2),t.fill();for(let u=0;u<6;u++){const d=u/6*Math.PI*2+.35,p=n+Math.cos(d)*i*.34,g=n+Math.sin(d)*i*.34,_=t.createRadialGradient(p,g,2,p,g,i*.36);_.addColorStop(0,"rgba(255, 244, 226, 0.024)"),_.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=_,t.beginPath(),t.arc(p,g,i*.36,0,Math.PI*2),t.fill()}t.restore();const c=t.createRadialGradient(n,n,i*.88,n,n,n);c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(.85,"rgba(0, 0, 0, 0.94)"),c.addColorStop(1,"rgba(0, 0, 0, 1)"),t.fillStyle=c,t.fillRect(0,0,e,e);const h=new Oa(s);return h.colorSpace=Be,h.wrapS=je,h.wrapT=je,h.minFilter=ti,h.magFilter=gn,h.needsUpdate=!0,h}class dg{camera;flashlight;nearFillLight;scene;domElement;callbacks;flashlightCookie;position={...Qt.spawnPosition};yaw=Qt.spawnYaw;pitch=Qt.spawnPitch;floor=1;velY=0;grounded=!0;currentEyeHeight=Qt.standEyeHeight;stepSmoothOffset=0;stamina=Qt.maxStamina;staminaExhausted=!1;crouchToggled=!1;isCrouching=!1;isSprinting=!1;isMoving=!1;flashlightOn=!0;sensitivity;isActive=!1;pointerLocked=!1;virtualMoveX=0;virtualMoveY=0;virtualSprint=!1;mouseDragLooking=!1;lastDragX=0;lastDragY=0;wardrobeSpot=null;wardrobeCenterYaw=0;wardrobeEyePos=null;wardrobeBlend=1;wardrobeStartCamPos=new k;underFurnitureSpot=null;bobPhase=0;bobOffsetY=0;bobOffsetX=0;breathTime=0;currentFov=gi;cameraRoll=0;flashlightLagYaw=0;flashlightLagPitch=0;flashlightHandBobX=0;flashlightHandBobY=0;stepDistAccum=0;deathCameraActive=!1;deathTargetPos=null;deathElapsed=0;cameraTrauma=0;keysDown=new Set;flashlightDir=new k(0,0,1);tempForward=new k;tempRight=new k;tempUp=new k;tempCamPos=new k;tempTargetPos=new k;handleKeyDown;handleKeyUp;handleMouseDown;handleMouseUp;handleMouseMove;handlePointerLockChange;handleWindowBlur;constructor(t){this.scene=t.scene,this.domElement=t.domElement,this.callbacks=t.callbacks??{},this.sensitivity=pt(t.sensitivity??1,.2,3);const e=typeof window<"u"&&window.innerHeight>0?window.innerWidth/window.innerHeight:16/9;this.camera=t.camera??new Xe(gi,e,.08,65),this.camera.rotation.order="YXZ",this.flashlight=new od(16774628,jl,34,Math.PI/3.5,.38,1.15),this.flashlightCookie=ug(),this.flashlightCookie&&(this.flashlight.map=this.flashlightCookie),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.bias=-4e-4,this.flashlight.shadow.normalBias=.02,this.flashlight.shadow.camera.near=.25,this.flashlight.shadow.camera.far=34,this.scene.add(this.flashlight),this.scene.add(this.flashlight.target),this.nearFillLight=new Ls(14864564,6.5,12.5,1.35),this.nearFillLight.castShadow=!1,this.scene.add(this.nearFillLight),this.handleKeyDown=n=>{this.isActive&&(n.code==="ArrowUp"||n.code==="ArrowDown"||n.code==="ArrowLeft"||n.code==="ArrowRight"||n.code==="Space")&&n.preventDefault(),this.keysDown.add(n.code),!(!this.isActive||this.deathCameraActive||n.repeat)&&(n.code==="KeyC"?this.toggleCrouch():n.code==="KeyF"&&this.toggleFlashlight())},this.handleKeyUp=n=>{this.keysDown.delete(n.code)},this.handleMouseDown=n=>{!this.isActive||this.deathCameraActive||this.pointerLocked||n.button===0&&(this.mouseDragLooking=!0,this.lastDragX=n.clientX,this.lastDragY=n.clientY)},this.handleMouseUp=n=>{n.button===0&&(this.mouseDragLooking=!1)},this.handleMouseMove=n=>{if(!this.isActive||this.deathCameraActive)return;if(typeof document<"u"&&document.pointerLockElement===this.domElement){this.mouseDragLooking=!1;const h=pt(n.movementX,-120,120),u=pt(n.movementY,-120,120);this.applyLookDelta(-h*Mo*this.sensitivity,-u*Mo*this.sensitivity);return}if(!this.mouseDragLooking)return;if(n.isTrusted&&(n.buttons&1)===0){this.mouseDragLooking=!1;return}const o=n.clientX-this.lastDragX,r=n.clientY-this.lastDragY;this.lastDragX=n.clientX,this.lastDragY=n.clientY;const a=o!==0||r!==0,l=pt(a?o:n.movementX,-120,120),c=pt(a?r:n.movementY,-120,120);this.applyLookDelta(-l*Mo*Jl*this.sensitivity,-c*Mo*Jl*this.sensitivity)},this.handlePointerLockChange=()=>{const n=document.pointerLockElement===this.domElement;this.mouseDragLooking=!1,n!==this.pointerLocked&&(this.pointerLocked=n,n||this.keysDown.clear(),this.callbacks.onPointerLockChange?.(n))},this.handleWindowBlur=()=>{this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1},typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.addEventListener=="function"&&this.domElement.addEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("pointerlockchange",this.handlePointerLockChange)),this.reset()}reset(){this.position={...Qt.spawnPosition},this.yaw=Qt.spawnYaw,this.pitch=Qt.spawnPitch,this.floor=Bn(this.position.y),this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.stepSmoothOffset=0,this.stamina=Qt.maxStamina,this.staminaExhausted=!1,this.crouchToggled=!1,this.isCrouching=!1,this.isSprinting=!1,this.isMoving=!1,this.flashlightOn=!0,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.underFurnitureSpot=null,this.bobPhase=0,this.bobOffsetY=0,this.bobOffsetX=0,this.breathTime=0,this.currentFov=gi,this.cameraRoll=0,this.flashlightLagYaw=0,this.flashlightLagPitch=0,this.flashlightHandBobX=0,this.flashlightHandBobY=0,this.stepDistAccum=0,this.deathCameraActive=!1,this.deathTargetPos=null,this.deathElapsed=0,this.cameraTrauma=0,this.keysDown.clear(),this.camera.fov=gi,this.camera.rotation.z=0,this.camera.updateProjectionMatrix(),this.syncCameraAndLights(0,!0)}update(t,e,n){const i=pt(t,0,hg);if(n||(this.isActive&&(this.keysDown.clear(),this.isMoving=!1,this.isSprinting=!1),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1),this.isActive=n,this.deathCameraActive){this.updateDeathCamera(i);return}if(!n){this.cameraRoll=0,this.bobOffsetX=0,this.bobOffsetY=0,this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1);return}const o=(this.keysDown.has("ArrowLeft")?1:0)-(this.keysDown.has("ArrowRight")?1:0),r=(this.keysDown.has("ArrowUp")?1:0)-(this.keysDown.has("ArrowDown")?1:0);if(o!==0||r!==0){const Z=pt(this.sensitivity,.5,2);this.applyLookDelta(o*og*Z*i,r*rg*Z*i)}if(this.wardrobeSpot){this.isMoving=!1,this.isSprinting=!1,this.cameraRoll=0,this.regenerateStamina(i),this.wardrobeBlend=Math.min(1,this.wardrobeBlend+i*6.5),this.breathTime+=i*2.35;const Z=1-Math.exp(-10*i);this.wardrobeBlend>=1?(this.bobOffsetY=mt(this.bobOffsetY,Math.sin(this.breathTime)*($l*.75),Z),this.bobOffsetX=mt(this.bobOffsetX,Math.cos(this.breathTime*.5)*(Kl*.75),Z)):(this.bobOffsetX=mt(this.bobOffsetX,0,Z),this.bobOffsetY=mt(this.bobOffsetY,0,Z)),this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1);return}const a=this.keysDown.has("ControlLeft")||this.keysDown.has("ControlRight");this.crouchToggled||a?this.isCrouching=!0:this.isCrouching&&tg(this.position,Qt.radius,Qt.standHeight,e.colliders)&&(this.isCrouching=!1);const c=(this.keysDown.has("KeyW")?1:0)-(this.keysDown.has("KeyS")?1:0),h=(this.keysDown.has("KeyD")?1:0)-(this.keysDown.has("KeyA")?1:0);let u=c+this.virtualMoveY,d=h+this.virtualMoveX,p=Math.hypot(u,d);p>1&&(u/=p,d/=p,p=1);const g=p>.01,_=this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||this.virtualSprint,m=g&&_&&!this.isCrouching&&!this.staminaExhausted&&this.stamina>0;this.isSprinting=m,this.isSprinting?(this.stamina=Math.max(0,this.stamina-Qt.staminaDrainPerSec*i),this.stamina<=0&&(this.staminaExhausted=!0,this.isSprinting=!1)):this.regenerateStamina(i);const f=this.isCrouching?Qt.crouchSpeed:this.isSprinting?Qt.sprintSpeed:Qt.walkSpeed,v=this.isCrouching?Qt.crouchHeight:Qt.standHeight;let b=0,x=0;if(g){const Z=-Math.sin(this.yaw),K=-Math.cos(this.yaw),j=Math.cos(this.yaw),st=-Math.sin(this.yaw);b=(Z*u+j*d)*f*i,x=(K*u+st*d)*f*i}const E=this.position.x,y=this.position.y,P=this.position.z,w=Math.hypot(b,x),S=Qt.radius*.45,M=Math.max(1,Math.ceil(w/S)),C=i/M,L=b/M,D=x/M;for(let Z=0;Z<M;Z++){const K={x:this.position.x+L,y:this.position.y,z:this.position.z+D};let j=Aa(K,Qt.radius,v,e.colliders);const st=Ea(j.x,this.position.y,j.z,e.floorSlabs,e.slopes,Qt.maxStepUp);let W=this.position.y;if(st>=W)W=st,this.velY=0,this.grounded=!0;else{const O=W-st;this.grounded&&O<=ag?(W=st,this.velY=0):(this.velY-=Qt.gravity*C,W+=this.velY*C,W<=st?(W=st,this.velY=0,this.grounded=!0):this.grounded=!1)}W<0&&(W=0,this.velY=0,this.grounded=!0),Math.abs(W-j.y)>.04&&(j=Aa({x:j.x,y:W,z:j.z},Qt.radius,v,e.colliders)),this.position.x=j.x,this.position.y=W,this.position.z=j.z}const F=this.position.y-y;F>.08&&F<=Qt.maxStepUp&&(this.stepSmoothOffset=pt(this.stepSmoothOffset-F,-.4,.4)),this.stepSmoothOffset=mt(this.stepSmoothOffset,0,1-Math.exp(-16*i)),this.floor=Bn(this.position.y);const z=this.isCrouching?Qt.crouchEyeHeight:Qt.standEyeHeight;this.currentEyeHeight=mt(this.currentEyeHeight,z,1-Math.exp(-14*i));const U=Math.hypot(this.position.x-E,this.position.z-P);if(this.isMoving=g&&U>.002,this.breathTime+=i*(this.stamina<35?2.85:2.15),this.isMoving&&this.grounded){const Z=Math.max(f*i,1e-4),K=pt(U/Z,.25,1),j=this.isCrouching?2.7:this.isSprinting?6.1:4.1,st=(this.isCrouching?.013:this.isSprinting?.054:.032)*K,W=(this.isCrouching?.009:this.isSprinting?.028:.018)*K;this.bobPhase=(this.bobPhase+j*i)%(Math.PI*2);const O=(-Math.cos(this.bobPhase*2)*.88-Math.cos(this.bobPhase*4)*.12)*st,X=Math.sin(this.bobPhase)*W,ft=1-Math.exp(-16*i);if(this.bobOffsetY=mt(this.bobOffsetY,O,ft),this.bobOffsetX=mt(this.bobOffsetX,X,ft),!this.isCrouching){this.stepDistAccum+=U;const rt=this.isSprinting?cg:lg;if(this.stepDistAccum>=rt){this.stepDistAccum-=rt,this.callbacks.onFootstep?.(this.isSprinting);const wt={type:this.isSprinting?"footstep_sprint":"footstep_walk",position:{...this.position},floor:this.floor,radius:this.isSprinting?mn.sprintStep:mn.walkStep,timestamp:typeof performance<"u"?performance.now()/1e3:Date.now()/1e3};this.callbacks.onEmitSound?.(wt)}}}else{const Z=this.grounded?Math.sin(this.breathTime)*$l:0,K=this.grounded?Math.cos(this.breathTime*.5)*Kl:0,j=1-Math.exp(-8.5*i);this.bobOffsetY=mt(this.bobOffsetY,Z,j),this.bobOffsetX=mt(this.bobOffsetX,K,j),g||(this.stepDistAccum=Math.min(this.stepDistAccum,.4))}const G=this.isCrouching?.65:1,V=this.isMoving&&this.grounded&&Math.abs(d)>.01?-d*sg*G:0;this.cameraRoll=mt(this.cameraRoll,V,1-Math.exp(-10*i)),V===0&&Math.abs(this.cameraRoll)<1e-4&&(this.cameraRoll=0),this.underFurnitureSpot=eg(this.position,this.isCrouching,e.hideSpots),this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1)}enterWardrobe(t){const e=t.type==="bed";this.wardrobeSpot=t,this.underFurnitureSpot=null,this.isCrouching=e,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.cameraRoll=0,this.bobOffsetX=0,this.bobOffsetY=0,this.velY=0;const n=(t.floor-1)*Ns,i=t.insidePos.y-n;e?(this.position={x:t.insidePos.x,y:n,z:t.insidePos.z},this.wardrobeEyePos={x:t.insidePos.x,y:i>=.12?t.insidePos.y:n+.26,z:t.insidePos.z}):i>=.7?(this.position={x:t.insidePos.x,y:n,z:t.insidePos.z},this.wardrobeEyePos={...t.insidePos}):(this.position={...t.insidePos},this.wardrobeEyePos={x:t.insidePos.x,y:t.insidePos.y+1.52,z:t.insidePos.z}),this.floor=t.floor,this.wardrobeCenterYaw=We(t.lookYaw),this.yaw=this.wardrobeCenterYaw,this.pitch=e?.04:0,this.wardrobeStartCamPos.copy(this.camera.position),this.wardrobeBlend=0,this.syncCameraAndLights(0,!0)}exitWardrobe(){if(!this.wardrobeSpot)return;const t=this.wardrobeSpot;this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.position={...t.exitPos},this.floor=Bn(this.position.y),this.isCrouching=!1,this.crouchToggled=!1,this.cameraRoll=0,this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.syncCameraAndLights(0,!0)}forcePullOutOfHide(t){this.wardrobeSpot?(this.position={...this.wardrobeSpot.exitPos},this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1):this.underFurnitureSpot&&(this.position={...this.underFurnitureSpot.exitPos},this.underFurnitureSpot=null),this.isCrouching=!1,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.cameraRoll=0,this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.floor=Bn(this.position.y),this.aimCameraAt(t),this.startDeathCamera(t)}startDeathCamera(t){this.deathCameraActive=!0,this.deathTargetPos={...t},this.deathElapsed=0,this.cameraTrauma=1,this.isMoving=!1,this.isSprinting=!1,this.cameraRoll=0,this.keysDown.clear(),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.flashlightOn=!0,this.aimCameraAt(t),this.syncCameraAndLights(0,!0)}updateDeathTarget(t){this.deathTargetPos={...t}}toggleFlashlight(){this.setFlashlight(!this.flashlightOn)}setFlashlight(t){this.flashlightOn!==t&&(this.flashlightOn=t,this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.updateNearFillPosition(),this.updateFlashlightIntensity(1),this.callbacks.onFlashlightToggle?.(this.flashlightOn))}setVirtualMove(t,e){const n=Number.isFinite(t)?pt(t,-1,1):0,i=Number.isFinite(e)?pt(e,-1,1):0,o=Math.hypot(n,i);o>1?(this.virtualMoveX=n/o,this.virtualMoveY=i/o):(this.virtualMoveX=n,this.virtualMoveY=i)}setVirtualSprint(t){this.virtualSprint=!!t}toggleCrouch(){this.deathCameraActive||this.wardrobeSpot||(this.crouchToggled=!this.crouchToggled)}applyLookDelta(t,e){if(!this.isActive||this.deathCameraActive||!Number.isFinite(t)||!Number.isFinite(e))return;const n=this.yaw,i=this.pitch;if(this.wardrobeSpot){const a=this.wardrobeSpot.type==="bed",l=a?.85:Ql,c=a?-.14:-So,h=a?.28:So,u=pt(We(this.yaw+t-this.wardrobeCenterYaw),-l,l);this.yaw=We(this.wardrobeCenterYaw+u),this.pitch=pt(this.pitch+e,c,h)}else this.yaw=We(this.yaw+t),this.pitch=pt(this.pitch+e,-Mn,Mn);const o=We(this.yaw-n),r=this.pitch-i;this.flashlightLagYaw=pt(this.flashlightLagYaw+o*.16,-.045,.045),this.flashlightLagPitch=pt(this.flashlightLagPitch-r*.16,-.04,.04)}setSensitivity(t){this.sensitivity=pt(t,.2,3)}getSensitivity(){return this.sensitivity}setYawPitch(t,e){if(this.wardrobeSpot){const n=this.wardrobeSpot.type==="bed",i=n?.85:Ql,o=n?-.14:-So,r=n?.28:So,a=pt(We(t-this.wardrobeCenterYaw),-i,i);this.yaw=We(this.wardrobeCenterYaw+a),this.pitch=pt(e,o,r)}else this.yaw=We(t),this.pitch=pt(e,-Mn,Mn);this.syncCameraAndLights(0,!0)}setPositionForTest(t){this.wardrobeSpot=null,this.wardrobeEyePos=null,this.underFurnitureSpot=null,this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.velY=0,this.grounded=!0,this.floor=Bn(this.position.y),this.bobOffsetX=0,this.bobOffsetY=0,this.breathTime=0,this.cameraRoll=0,this.stepSmoothOffset=0,this.updateDynamicFov(0,!0),this.syncCameraAndLights(0,!0)}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}requestPointerLock(){if(typeof this.domElement.requestPointerLock=="function")try{const t=this.domElement.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){typeof document<"u"&&document.pointerLockElement===this.domElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.pointerLocked}getSnapshot(){const t=this.computeEyePosition(),e=this.wardrobeSpot?this.wardrobeSpot.id:this.underFurnitureSpot?this.underFurnitureSpot.id:null,n=this.wardrobeSpot?this.wardrobeSpot.type==="bed"?"bed":"wardrobe":this.underFurnitureSpot?"under_furniture":null;return{position:{...this.position},eyePosition:t,yaw:this.yaw,pitch:this.pitch,floor:this.floor,isCrouching:this.isCrouching,isSprinting:this.isSprinting,isMoving:this.isMoving,flashlightOn:this.flashlightOn,stamina:this.stamina,maxStamina:Qt.maxStamina,hidingSpotId:e,hidingType:n}}dispose(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.removeEventListener=="function"&&this.domElement.removeEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("pointerlockchange",this.handlePointerLockChange)),this.scene.remove(this.flashlight),this.scene.remove(this.flashlight.target),this.scene.remove(this.nearFillLight),this.flashlight.dispose(),this.flashlightCookie&&this.flashlightCookie.dispose(),this.nearFillLight.dispose(),this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1}updateDynamicFov(t,e){const n=this.isActive?this.wardrobeSpot||this.underFurnitureSpot||this.isCrouching?ig:this.isSprinting?ng:gi:gi;if(e||t<=0)this.currentFov=n;else{const i=1-Math.exp(-8.5*t);this.currentFov=mt(this.currentFov,n,i)}Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}regenerateStamina(t){this.stamina<Qt.maxStamina&&(this.stamina=Math.min(Qt.maxStamina,this.stamina+Qt.staminaRegenPerSec*t)),this.staminaExhausted&&this.stamina>=Qt.staminaResumeThreshold&&(this.staminaExhausted=!1)}computeEyePosition(){return this.wardrobeSpot&&this.wardrobeEyePos?{...this.wardrobeEyePos}:{x:this.position.x,y:this.position.y+this.currentEyeHeight+this.stepSmoothOffset,z:this.position.z}}aimCameraAt(t){const e=this.computeEyePosition(),n=t.x-e.x,i=t.y-e.y,o=t.z-e.z,r=Math.hypot(n,o);this.yaw=Math.atan2(-n,-o),this.pitch=pt(Math.atan2(i,Math.max(r,.001)),-Mn,Mn)}updateDeathCamera(t){if(this.deathElapsed+=t,this.cameraTrauma=Math.max(.25,this.cameraTrauma-t*.65),this.deathTargetPos){const h=this.computeEyePosition(),u=this.deathTargetPos.x-h.x,d=this.deathTargetPos.y-h.y,p=this.deathTargetPos.z-h.z,g=Math.hypot(u,p),_=Math.atan2(-u,-p),m=pt(Math.atan2(d,Math.max(g,.001)),-Mn,Mn),f=1-Math.exp(-20*t);this.yaw=We(this.yaw+We(_-this.yaw)*f),this.pitch=mt(this.pitch,m,f)}const e=this.deathElapsed,n=this.cameraTrauma*this.cameraTrauma,i=(Math.sin(e*63)*.045+Math.cos(e*41)*.025)*n,o=(Math.cos(e*57)*.04+Math.sin(e*37)*.02)*n,r=Math.sin(e*49)*.16*n,a=mt(gi,56,pt(e/.35,0,1));Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const l=this.computeEyePosition();this.camera.position.set(l.x+Math.sin(e*71)*.04*n,l.y+Math.cos(e*67)*.04*n,l.z+Math.sin(e*53)*.04*n),this.camera.rotation.set(pt(this.pitch+o,-Mn,Mn),this.yaw+i,r,"YXZ");const c=.78+.28*Math.sin(e*85);this.syncFlashlightTransform(t,!0,c)}syncCameraAndLights(t,e){const n=this.computeEyePosition();if(this.wardrobeSpot&&this.wardrobeEyePos&&this.wardrobeBlend<1){const o=1-Math.pow(1-this.wardrobeBlend,3);this.tempCamPos.set(mt(this.wardrobeStartCamPos.x,n.x,o),mt(this.wardrobeStartCamPos.y,n.y,o),mt(this.wardrobeStartCamPos.z,n.z,o)),this.camera.position.copy(this.tempCamPos)}else{const o=Math.cos(this.yaw),r=-Math.sin(this.yaw);this.camera.position.set(n.x+o*this.bobOffsetX,n.y+this.bobOffsetY,n.z+r*this.bobOffsetX)}const i=this.isActive&&!this.wardrobeSpot?this.cameraRoll:0;this.camera.rotation.set(this.pitch,this.yaw,i,"YXZ"),this.syncFlashlightTransform(t,e,1)}syncFlashlightTransform(t,e,n){if(this.camera.updateMatrixWorld(),this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.tempRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this.tempUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),e||t<=0)this.flashlightDir.copy(this.tempForward),this.flashlightLagYaw=0,this.flashlightLagPitch=0,this.flashlightHandBobX=0,this.flashlightHandBobY=0;else{const i=Math.exp(-11*t);this.flashlightLagYaw*=i,this.flashlightLagPitch*=i;const o=1-Math.exp(-12*t),r=this.bobOffsetX*.42,a=this.bobOffsetY*.55;this.flashlightHandBobX=mt(this.flashlightHandBobX,r,o),this.flashlightHandBobY=mt(this.flashlightHandBobY,a,o);const l=1-Math.exp(-14.5*t);this.flashlightDir.lerp(this.tempForward,l).addScaledVector(this.tempRight,pt(-this.flashlightLagYaw*.14,-.08,.08)).addScaledVector(this.tempUp,pt(this.flashlightLagPitch*.12,-.06,.06)).normalize()}this.flashlight.position.copy(this.camera.position).addScaledVector(this.tempRight,.1+this.flashlightHandBobX).addScaledVector(this.tempUp,-.1+this.flashlightHandBobY).addScaledVector(this.tempForward,.03),this.tempTargetPos.copy(this.flashlight.position).addScaledVector(this.flashlightDir,8),this.flashlight.target.position.copy(this.tempTargetPos),this.flashlight.target.updateMatrixWorld(),this.updateNearFillPosition(),this.updateFlashlightIntensity(n)}updateNearFillPosition(){this.flashlightOn?this.nearFillLight.position.copy(this.camera.position).addScaledVector(this.tempForward,.45):this.nearFillLight.position.copy(this.camera.position)}updateFlashlightIntensity(t){this.flashlightOn?(this.flashlight.visible=!0,this.flashlight.intensity=jl*t,this.nearFillLight.color.setHex(14864564),this.nearFillLight.intensity=5.2*t,this.nearFillLight.distance=12.5,this.nearFillLight.decay=1.35):(this.flashlight.visible=!1,this.flashlight.intensity=0,this.nearFillLight.color.setHex(6585512),this.nearFillLight.intensity=2.6,this.nearFillLight.distance=9.5,this.nearFillLight.decay=1.45)}}const fg=1.8,pg=1.4;function Lr(s,t){const e=s.x-t.x,n=(s.y-t.y)*pg,i=s.z-t.z;return Math.hypot(e,n,i)}function Ss(s,t,e=!0){if(t.length===0)throw new Error("findNearestWaypoint: waypoints array must not be empty");let n=null,i=1/0,o=t[0],r=1/0;for(let a=0;a<t.length;a++){const l=t[a],c=Ne(s,l);c<r&&(r=c,o=l),e&&Math.abs(l.y-s.y)<fg&&c<i&&(i=c,n=l)}return e&&n!==null?n:o}function wo(s,t,e){const n=new Map;for(let u=0;u<e.length;u++)n.set(e[u].id,e[u]);const i=n.get(s),o=n.get(t);if(!i||!o)return[];if(s===t)return[i];const r=new Set([s]),a=new Set,l=new Map,c=new Map([[s,0]]),h=new Map([[s,Lr(i,o)]]);for(;r.size>0;){let u=null,d=1/0;for(const _ of r){const m=h.get(_)??1/0;m<d&&(d=m,u=_)}if(u===null)break;if(u===t){const _=[];let m=u;for(;m!==void 0;){const f=n.get(m);if(!f)break;_.push(f),m=l.get(m)}return _.reverse(),_}r.delete(u),a.add(u);const p=n.get(u);if(!p)continue;const g=c.get(u)??1/0;for(let _=0;_<p.neighbors.length;_++){const m=p.neighbors[_];if(a.has(m))continue;const f=n.get(m);if(!f)continue;const v=g+Lr(p,f),b=c.get(m)??1/0;v<b&&(l.set(m,u),c.set(m,v),h.set(m,v+Lr(f,o)),r.add(m))}}return[]}function tc(s){if(s.length<2)return 0;let t=0;for(let e=1;e<s.length;e++)t+=Ne(s[e-1],s[e]);return t}const mg=18,gg=4,_g=.38,xg=.35,vg=3.2,yg=.85,bg=.05;function ws(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Sn(s){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");return e?[t,e]:null}function wn(s,t,e,n){const i=new Oa(s);return i.colorSpace=t?Be:Cn,i.wrapS=e?Mi:je,i.wrapT=e?Mi:je,i.anisotropy=4,i.needsUpdate=!0,n.push(i),i}function Mg(){const s=[];if(typeof document>"u")return{coatMap:null,coatBumpMap:null,faceMap:null,faceBumpMap:null,bladeMap:null,bladeBumpMap:null,bladeRoughnessMap:null,leatherMap:null,leatherBumpMap:null,woodMap:null,textures:s};let t=null,e=null;const n=Sn(256),i=Sn(256);if(n&&i){const[E,y]=n,[P,w]=i,S=ws(1470218407),M=y.createLinearGradient(0,0,0,256);M.addColorStop(0,"#2c3038"),M.addColorStop(.62,"#24272e"),M.addColorStop(1,"#181a1f"),y.fillStyle=M,y.fillRect(0,0,256,256),w.fillStyle="#808080",w.fillRect(0,0,256,256);for(let L=0;L<256;L+=2){const D=Math.sin(L/256*Math.PI*10)*.55+Math.sin(L/256*Math.PI*22+1.1)*.45,F=Math.round(D*10);F>0?y.fillStyle=`rgba(180, 190, 210, ${(F*.0045).toFixed(3)})`:y.fillStyle=`rgba(5, 6, 9, ${(-F*.008).toFixed(3)})`,y.fillRect(L,0,2,256);const z=pt(Math.round(128+D*18),90,170);w.fillStyle=`rgb(${z},${z},${z})`,w.fillRect(L,0,2,256)}for(let L=0;L<256;L+=2)for(let D=0;D<256;D+=2){const F=(D+L&4)===0?1:-1,z=(S()-.5)*14,U=F*6+z;U>0?(y.fillStyle=`rgba(155, 162, 178, ${(U*.0065).toFixed(3)})`,y.fillRect(D,L,2,2)):(y.fillStyle=`rgba(8, 9, 12, ${(-U*.009).toFixed(3)})`,y.fillRect(D,L,2,2));const G=pt(Math.round(128+F*14+z*.8),70,190);w.fillStyle=`rgba(${G},${G},${G},0.45)`,w.fillRect(D,L,2,2)}const C=[28,92,164,228];for(const L of C){y.fillStyle="rgba(10, 11, 14, 0.72)",y.fillRect(L-1,0,3,256),w.fillStyle="rgb(44, 44, 44)",w.fillRect(L-1,0,3,256);for(let D=4;D<252;D+=6)y.fillStyle="rgba(116, 120, 130, 0.52)",y.fillRect(L-4,D,1,3),y.fillRect(L+4,D,1,3),w.fillStyle="rgb(198, 198, 198)",w.fillRect(L-4,D,1,3),w.fillRect(L+4,D,1,3)}for(let L=0;L<42;L++){const D=S()*256,F=L<28?140+S()*116:S()*256,z=12+S()*34,U=y.createRadialGradient(D,F,z*.1,D,F,z),V=S()>.45?"24, 19, 15":"30, 34, 28";U.addColorStop(0,`rgba(${V}, ${(.22+S()*.28).toFixed(3)})`),U.addColorStop(1,`rgba(${V}, 0)`),y.fillStyle=U,y.beginPath(),y.arc(D,F,z,0,Math.PI*2),y.fill()}for(let L=0;L<36;L++){const D=S()*256,F=164+S()*90,z=3+S()*14,U=4+S()*22,G=y.createRadialGradient(D,F,z*.15,D,F,Math.max(z,U)),V=S()>.65;if(G.addColorStop(0,V?"rgba(98, 15, 14, 0.82)":"rgba(54, 9, 10, 0.85)"),G.addColorStop(.55,"rgba(42, 7, 8, 0.48)"),G.addColorStop(1,"rgba(26, 4, 5, 0)"),y.fillStyle=G,y.save(),y.translate(D,F),y.scale(1,U/z),y.beginPath(),y.arc(0,0,z,0,Math.PI*2),y.fill(),y.restore(),w.fillStyle="rgba(176, 176, 176, 0.32)",w.beginPath(),w.ellipse(D,F,z*.6,U*.55,0,0,Math.PI*2),w.fill(),S()>.4){const Z=D+(S()-.5)*26,K=F-8-S()*24,j=1+S()*2.6;y.fillStyle="rgba(72, 11, 11, 0.78)",y.beginPath(),y.arc(Z,K,j,0,Math.PI*2),y.fill()}}y.fillStyle="rgba(12, 10, 10, 0.68)",y.fillRect(0,246,256,10);for(let L=0;L<256;L+=3){const D=4+Math.floor(S()*14);y.fillStyle=S()>.5?"rgba(74, 72, 68, 0.35)":"rgba(15, 13, 14, 0.6)",y.fillRect(L,256-D,2,D),w.fillStyle=S()>.5?"rgb(168,168,168)":"rgb(64,64,64)",w.fillRect(L,256-D,2,D)}t=wn(E,!0,!0,s),e=wn(P,!1,!0,s)}let o=null,r=null;const a=Sn(256),l=Sn(256);if(a&&l){const[E,y]=a,[P,w]=l,S=ws(4199455249);y.fillStyle="#7e766b",y.fillRect(0,0,256,256);const M=y.createRadialGradient(128,126,14,128,130,86);M.addColorStop(0,"#cfc7b8"),M.addColorStop(.55,"#b6ae9f"),M.addColorStop(.85,"#8c8376"),M.addColorStop(1,"#686057"),y.fillStyle=M,y.fillRect(0,0,256,256),w.fillStyle="#8a8a8a",w.fillRect(0,0,256,256);for(let Z=0;Z<95;Z++){const K=64+S()*128,j=48+S()*165,st=4+S()*18,W=S()>.5?"86, 82, 74":"122, 118, 112",O=y.createRadialGradient(K,j,0,K,j,st);O.addColorStop(0,`rgba(${W}, ${(.08+S()*.14).toFixed(3)})`),O.addColorStop(1,`rgba(${W}, 0)`),y.fillStyle=O,y.beginPath(),y.arc(K,j,st,0,Math.PI*2),y.fill();const X=S()>.5?148:118;w.fillStyle=`rgba(${X},${X},${X},0.22)`,w.beginPath(),w.arc(K,j,st*.45,0,Math.PI*2),w.fill()}const C=y.createLinearGradient(0,102,0,120);C.addColorStop(0,"rgba(232, 224, 208, 0.35)"),C.addColorStop(.55,"rgba(42, 34, 30, 0.32)"),C.addColorStop(1,"rgba(20, 15, 14, 0.62)"),y.fillStyle=C,y.fillRect(96,104,64,16),w.fillStyle="rgba(202, 202, 202, 0.48)",w.beginPath(),w.ellipse(128,108,30,6,0,0,Math.PI*2),w.fill();const L=[[113,126],[143,126]];for(const[Z,K]of L){const j=y.createRadialGradient(Z,K,3,Z,K,16);j.addColorStop(0,"rgba(10, 7, 8, 0.96)"),j.addColorStop(.52,"rgba(34, 24, 24, 0.78)"),j.addColorStop(.8,"rgba(66, 52, 48, 0.38)"),j.addColorStop(1,"rgba(66, 52, 48, 0)"),y.fillStyle=j,y.beginPath(),y.ellipse(Z,K,15,12,0,0,Math.PI*2),y.fill();const st=w.createRadialGradient(Z,K,2,Z,K,14);st.addColorStop(0,"rgba(20, 20, 20, 0.95)"),st.addColorStop(1,"rgba(138, 138, 138, 0)"),w.fillStyle=st,w.beginPath(),w.arc(Z,K,14,0,Math.PI*2),w.fill();for(let W=0;W<2;W++){const O=Z+(W===0?-3:3),X=18+S()*20,ft=y.createLinearGradient(O,K+6,O,K+6+X);ft.addColorStop(0,"rgba(38, 22, 20, 0.56)"),ft.addColorStop(1,"rgba(38, 22, 20, 0)"),y.strokeStyle=ft,y.lineWidth=2.2,y.beginPath(),y.moveTo(O,K+6),y.quadraticCurveTo(O+(S()-.5)*4,K+6+X*.5,O+(S()-.5)*3,K+6+X),y.stroke()}}const D=y.createLinearGradient(123,122,133,122);D.addColorStop(0,"rgba(54, 46, 40, 0.32)"),D.addColorStop(.5,"rgba(228, 220, 205, 0.42)"),D.addColorStop(1,"rgba(54, 46, 40, 0.32)"),y.fillStyle=D,y.fillRect(124,120,8,26),w.fillStyle="rgba(208, 208, 208, 0.6)",w.fillRect(126,121,4,24),y.fillStyle="rgba(20, 14, 14, 0.85)",y.beginPath(),y.ellipse(125,147,2.2,3.2,.25,0,Math.PI*2),y.ellipse(131,147,2.2,3.2,-.25,0,Math.PI*2),y.fill();const F=Z=>{const K=128+Z*22,j=152,st=y.createRadialGradient(K,j,2,K,j,16);st.addColorStop(0,"rgba(42, 35, 32, 0.62)"),st.addColorStop(.6,"rgba(66, 56, 50, 0.26)"),st.addColorStop(1,"rgba(66, 56, 50, 0)"),y.fillStyle=st,y.save(),y.translate(K,j),y.rotate(Z*-.45),y.scale(.65,1.25),y.beginPath(),y.arc(0,0,14,0,Math.PI*2),y.fill(),y.restore(),y.fillStyle="rgba(228, 220, 206, 0.28)",y.beginPath(),y.ellipse(128+Z*20,138,10,4,Z*.25,0,Math.PI*2),y.fill(),w.fillStyle="rgba(65, 65, 65, 0.55)",w.beginPath(),w.ellipse(K,j,7,13,Z*-.4,0,Math.PI*2),w.fill()};F(-1),F(1),y.strokeStyle="rgba(26, 10, 11, 0.92)",y.lineWidth=3.2,y.lineCap="round",y.beginPath(),y.moveTo(110,161),y.quadraticCurveTo(120,167,128,166),y.quadraticCurveTo(136,167,146,160),y.stroke();const z=y.createRadialGradient(128,166,3,128,166,22);z.addColorStop(0,"rgba(68, 14, 14, 0.42)"),z.addColorStop(1,"rgba(68, 14, 14, 0)"),y.fillStyle=z,y.fillRect(102,152,52,28),w.strokeStyle="rgb(28, 28, 28)",w.lineWidth=3.5,w.beginPath(),w.moveTo(110,161),w.quadraticCurveTo(128,168,146,160),w.stroke();const U=[114,119,124,129,134,139,143];for(let Z=0;Z<U.length;Z++){const K=U[Z],j=(Z%2===0?1:-1)*1.4,st=165-Math.abs(K-128)*.14;y.fillStyle="rgba(32, 10, 10, 0.85)",y.beginPath(),y.arc(K-j,st-4.5,1.2,0,Math.PI*2),y.arc(K+j,st+4.5,1.2,0,Math.PI*2),y.fill(),y.strokeStyle="rgba(20, 16, 16, 0.92)",y.lineWidth=1.3,y.beginPath(),y.moveTo(K-j,st-4.5),y.lineTo(K+j,st+4.5),y.stroke(),w.strokeStyle="rgb(218, 218, 218)",w.lineWidth=1.6,w.beginPath(),w.moveTo(K-j,st-4.5),w.lineTo(K+j,st+4.5),w.stroke()}const G=(Z,K)=>{y.strokeStyle="rgba(232, 226, 214, 0.45)",y.lineWidth=K+1,y.beginPath(),Z.forEach(([j,st],W)=>W===0?y.moveTo(j+.8,st+.5):y.lineTo(j+.8,st+.5)),y.stroke(),y.strokeStyle="rgba(28, 22, 20, 0.88)",y.lineWidth=K,y.beginPath(),Z.forEach(([j,st],W)=>W===0?y.moveTo(j,st):y.lineTo(j,st)),y.stroke(),w.strokeStyle="rgb(22, 22, 22)",w.lineWidth=K+.8,w.beginPath(),Z.forEach(([j,st],W)=>W===0?w.moveTo(j,st):w.lineTo(j,st)),w.stroke()};G([[119,64],[116,79],[120,91],[114,102],[112,114],[110,122]],1.35),G([[120,91],[128,97],[135,95],[141,103]],.9),G([[147,134],[152,144],[149,155],[154,167]],1.1),G([[102,86],[106,98],[103,112]],.85);const V=y.createLinearGradient(0,176,0,212);V.addColorStop(0,"rgba(30, 24, 22, 0)"),V.addColorStop(1,"rgba(20, 16, 15, 0.65)"),y.fillStyle=V,y.fillRect(0,176,256,80),o=wn(E,!0,!1,s),r=wn(P,!1,!1,s)}let c=null,h=null,u=null;const d=Sn(256),p=Sn(256),g=Sn(256);if(d&&p&&g){const[E,y]=d,[P,w]=p,[S,M]=g,C=ws(1638787481),L=y.createLinearGradient(0,0,0,256);L.addColorStop(0,"#2a2e35"),L.addColorStop(.22,"#434a53"),L.addColorStop(.68,"#66707b"),L.addColorStop(.79,"#9ba5b0"),L.addColorStop(1,"#bcc6d0"),y.fillStyle=L,y.fillRect(0,0,256,256);const D=M.createLinearGradient(0,0,0,256);D.addColorStop(0,"#bababa"),D.addColorStop(.24,"#929292"),D.addColorStop(.74,"#7d7d7d"),D.addColorStop(.8,"#4a4a4a"),D.addColorStop(1,"#3d3d3d"),M.fillStyle=D,M.fillRect(0,0,256,256),w.fillStyle="#828282",w.fillRect(0,0,256,256);for(let F=0;F<120;F++){const z=C()*256,U=C()*194,G=4+C()*10,V=C()>.38;y.fillStyle=V?"rgba(20, 23, 28, 0.24)":"rgba(148, 158, 170, 0.14)",y.beginPath(),y.ellipse(z,U,G,G*.72,C()*Math.PI,0,Math.PI*2),y.fill();const Z=V?94:152;w.fillStyle=`rgba(${Z},${Z},${Z},0.38)`,w.beginPath(),w.ellipse(z,U,G*.85,G*.62,0,0,Math.PI*2),w.fill()}for(let F=0;F<48;F++){const z=C()*225,U=C()*208,G=6+C()*22,V=y.createRadialGradient(z,U,G*.12,z,U,G),Z=C()>.45;V.addColorStop(0,Z?"rgba(98, 44, 20, 0.85)":"rgba(132, 66, 26, 0.72)"),V.addColorStop(.6,"rgba(72, 34, 18, 0.42)"),V.addColorStop(1,"rgba(54, 26, 14, 0)"),y.fillStyle=V,y.beginPath(),y.arc(z,U,G,0,Math.PI*2),y.fill();const K=M.createRadialGradient(z,U,G*.15,z,U,G);K.addColorStop(0,"rgba(242, 242, 242, 0.92)"),K.addColorStop(1,"rgba(242, 242, 242, 0)"),M.fillStyle=K,M.beginPath(),M.arc(z,U,G,0,Math.PI*2),M.fill(),w.fillStyle="rgba(58, 58, 58, 0.35)",w.beginPath(),w.arc(z,U,G*.65,0,Math.PI*2),w.fill()}y.strokeStyle="rgba(218, 226, 236, 0.42)",y.lineWidth=2,y.beginPath(),y.moveTo(0,198),y.quadraticCurveTo(132,202,238,186),y.lineTo(256,142),y.stroke(),w.strokeStyle="rgb(188, 188, 188)",w.lineWidth=2.5,w.beginPath(),w.moveTo(0,198),w.quadraticCurveTo(132,202,238,186),w.stroke();for(let F=0;F<85;F++){const z=C()*256,U=175+C()*80,G=10+C()*34,V=C()>.35;y.strokeStyle=V?"rgba(224, 232, 240, 0.36)":"rgba(28, 32, 38, 0.38)",y.lineWidth=.8+C()*.8,y.beginPath(),y.moveTo(z,U),y.lineTo(z+G*.65,U+G*.52),y.stroke(),w.strokeStyle=V?"rgba(176,176,176,0.45)":"rgba(84,84,84,0.45)",w.lineWidth=1,w.beginPath(),w.moveTo(z,U),w.lineTo(z+G*.65,U+G*.52),w.stroke()}for(let F=0;F<28;F++){const z=42+C()*212,U=152+C()*104,G=8+C()*24,V=6+C()*20,Z=y.createRadialGradient(z,U,G*.1,z,U,Math.max(G,V));Z.addColorStop(0,"rgba(64, 9, 10, 0.9)"),Z.addColorStop(.55,"rgba(46, 7, 8, 0.62)"),Z.addColorStop(1,"rgba(34, 5, 6, 0)"),y.fillStyle=Z,y.beginPath(),y.ellipse(z,U,G,V,(C()-.5)*1.2,0,Math.PI*2),y.fill()}for(let F=0;F<34;F++){const z=76+C()*180,U=186+C()*70,G=14+C()*44,V=-Math.PI*.55+(C()-.5)*.9,Z=z+Math.cos(V)*G,K=U+Math.sin(V)*G,j=y.createLinearGradient(z,U,Z,K);j.addColorStop(0,"rgba(136, 17, 16, 0.88)"),j.addColorStop(.65,"rgba(92, 12, 12, 0.62)"),j.addColorStop(1,"rgba(58, 7, 8, 0)"),y.strokeStyle=j,y.lineWidth=2.5+C()*7,y.lineCap="round",y.beginPath(),y.moveTo(z,U),y.lineTo(Z,K),y.stroke(),M.strokeStyle="rgba(44, 44, 44, 0.78)",M.lineWidth=3+C()*6,M.lineCap="round",M.beginPath(),M.moveTo(z,U),M.lineTo(Z,K),M.stroke()}for(let F=0;F<45;F++){const z=60+C()*194,U=74+C()*176,G=1+C()*3.4;y.fillStyle=C()>.4?"rgba(110, 14, 14, 0.85)":"rgba(56, 8, 9, 0.88)",y.beginPath(),y.arc(z,U,G,0,Math.PI*2),y.fill(),M.fillStyle="rgba(54, 54, 54, 0.65)",M.beginPath(),M.arc(z,U,G,0,Math.PI*2),M.fill()}c=wn(E,!0,!1,s),h=wn(P,!1,!1,s),u=wn(S,!1,!1,s)}let _=null,m=null;const f=Sn(128),v=Sn(128);if(f&&v){const[E,y]=f,[P,w]=v,S=ws(32142564);y.fillStyle="#2d2019",y.fillRect(0,0,128,128),w.fillStyle="#808080",w.fillRect(0,0,128,128);for(let M=0;M<240;M++){const C=S()*128,L=S()*128,D=1.5+S()*3.2,F=S()>.5;y.fillStyle=F?"rgba(72, 52, 40, 0.28)":"rgba(18, 12, 9, 0.34)",y.beginPath(),y.arc(C,L,D,0,Math.PI*2),y.fill();const z=F?152:102;w.fillStyle=`rgba(${z},${z},${z},0.42)`,w.beginPath(),w.arc(C,L,D,0,Math.PI*2),w.fill()}for(let M=0;M<24;M++){const C=S()*128,L=S()*128,D=C+(S()-.5)*42,F=L+(S()-.5)*42;y.strokeStyle=S()>.45?"rgba(16, 10, 8, 0.58)":"rgba(92, 68, 52, 0.36)",y.lineWidth=1,y.beginPath(),y.moveTo(C,L),y.lineTo(D,F),y.stroke(),w.strokeStyle="rgb(52,52,52)",w.lineWidth=1,w.beginPath(),w.moveTo(C,L),w.lineTo(D,F),w.stroke()}_=wn(E,!0,!0,s),m=wn(P,!1,!0,s)}let b=null;const x=Sn(128);if(x){const[E,y]=x,P=ws(10767095);y.fillStyle="#3d281a",y.fillRect(0,0,128,128);for(let w=0;w<128;w+=2){const S=Math.sin(w*.25)*10+(P()-.5)*14;y.fillStyle=S>0?`rgba(98, 68, 44, ${(S*.016).toFixed(3)})`:`rgba(18, 11, 7, ${(-S*.022).toFixed(3)})`,y.fillRect(w,0,2,128)}for(let w=0;w<16;w++){const S=P()*128,M=P()*128,C=6+P()*18,L=y.createRadialGradient(S,M,1,S,M,C);L.addColorStop(0,"rgba(38, 12, 10, 0.45)"),L.addColorStop(1,"rgba(38, 12, 10, 0)"),y.fillStyle=L,y.beginPath(),y.arc(S,M,C,0,Math.PI*2),y.fill()}b=wn(E,!0,!0,s)}return{coatMap:t,coatBumpMap:e,faceMap:o,faceBumpMap:r,bladeMap:c,bladeBumpMap:h,bladeRoughnessMap:u,leatherMap:_,leatherBumpMap:m,woodMap:b,textures:s}}function Sg(){const s=new Me(1,24,20);s.rotateY(-Math.PI*.5);const t=s.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),i=t.getY(e),o=t.getZ(e);let r=n*.118,a=i*.172,l=o*.136;if(i<0){const c=pt(-i,0,1);if(r*=1-.38*c*c,l*=1-.14*c,o>.25&&i<-.58){const h=Math.exp(-Math.pow((i+.8)/.18,2)-Math.pow(n/.34,2));l+=.014*h*o,a-=.008*h}}if(o<-.15&&i>-.15&&(l-=.012*Math.max(0,-o)*Math.max(0,1-Math.abs(i-.15))),o>.15){const c=Cs(.15,.55,o),h=Math.exp(-Math.pow((i-.21)/.095,2))*Math.exp(-Math.pow(n/.58,2));l+=.018*h*c;const u=Math.pow((n-.35)/.19,2)+Math.pow((i-.03)/.14,2),d=Math.pow((n+.35)/.19,2)+Math.pow((i-.03)/.14,2),p=Math.exp(-u)+Math.exp(-d);l-=.025*p*c;const g=Math.exp(-Math.pow((n-.52)/.22,2)-Math.pow((i+.09)/.12,2)),_=Math.exp(-Math.pow((n+.52)/.22,2)-Math.pow((i+.09)/.12,2)),m=g+_;r+=Math.sign(n)*.008*m*c,l+=.01*m*c;const f=Math.exp(-Math.pow((n-.46)/.2,2)-Math.pow((i+.31)/.18,2)),v=Math.exp(-Math.pow((n+.46)/.2,2)-Math.pow((i+.31)/.18,2)),b=f+v;if(r-=Math.sign(n)*.014*b*c,l-=.011*b*c,i>-.28&&i<.22){const E=Math.exp(-Math.pow(n/.125,2))*Math.exp(-Math.pow((i+.07)/.17,2));l+=.021*E*c}const x=Math.exp(-Math.pow((i+.44)/.07,2))*Math.exp(-Math.pow(n/.32,2));l-=.01*x*c}t.setXYZ(e,r,a,l)}return s.computeVertexNormals(),s}function Cs(s,t,e){const n=pt((e-s)/(t-s),0,1);return n*n*(3-2*n)}function wg(){const s=new Me(1,16,12),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),i=t.getY(e),o=t.getZ(e),r=1+.06*Math.sin(n*14+o*11)+.04*Math.cos(i*12-n*9);let a=n*.132*r,l=i*.182*r,c=o*.148*r;if(o>.18&&i<.56){const h=Cs(.18,.72,o)*Cs(.56,.15,i);c-=h*.12,l+=h*.03}o<-.1&&i<.05&&(l-=.055*Cs(-.1,-.7,o)*Cs(.05,-.8,i)),t.setXYZ(e,a,l,c)}return s.computeVertexNormals(),s}function Tg(){const s=[new at(.004,0),new at(.182,.015),new at(.172,.09),new at(.194,.24),new at(.228,.44),new at(.246,.56),new at(.215,.63),new at(.115,.675),new at(.004,.685)],t=new Bo(s,14);t.scale(1.08,1,.8);const e=t.attributes.uv;for(let n=0;n<e.count;n++)e.setY(n,.36+e.getY(n)*.64);return e.needsUpdate=!0,t.computeVertexNormals(),t}function Eg(){const s=[new at(.355,0),new at(.34,.09),new at(.312,.18),new at(.248,.255),new at(.142,.305)],t=new Bo(s,18),e=t.attributes.position;for(let n=0;n<e.count;n++){let i=e.getX(n),o=e.getY(n),r=e.getZ(n);const a=Math.atan2(i,r),l=1-pt(o/.305,0,1);i*=1.02,r*=.78;const c=Math.max(0,Math.cos(a));o+=c*c*.075*l;const h=Math.sin(a*7+.5)*.016+Math.cos(a*11-.8)*.009,u=Math.hypot(i,r);if(u>.01){const p=1+h*l/u;i*=p,r*=p}const d=(Math.sin(a*5+1.2)*.026+Math.cos(a*13)*.016)*l*l;o+=d,r-=(1-c)*.025*l,e.setXYZ(n,i,o,r)}return t.computeVertexNormals(),t}function Ts(s,t,e,n,i,o,r,a){const l=new Yt(s,t,e,8,5,!0,n,i);l.translate(o,-e*.5,r);const c=l.attributes.position;for(let h=0;h<c.count;h++){let u=c.getX(h),d=c.getY(h),p=c.getZ(h);const g=pt(-d/e,0,1),_=Math.atan2(u-o,p-r),m=Math.sin(_*9+a)*.016*g,f=u-o,v=p-r,b=Math.hypot(f,v);if(b>1e-4&&(u+=f/b*m,p+=v/b*m),g>.65){const x=(g-.65)/.35,E=(Math.sin(_*17+a*2.3)*.045+Math.cos(_*29-a)*.028)*x;d+=E}c.setXYZ(h,u,d,p)}return l.computeVertexNormals(),l}function Ag(){const s=new Yt(.192,.145,.205,14,3,!0,Math.PI*.24,Math.PI*1.52),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),o=t.getZ(e);const r=pt((i+.1025)/.205,0,1),a=Math.atan2(n,o),l=Math.max(0,-Math.cos(a));i+=l*.042*r,i+=Math.sin(a*11+.7)*.008*r,n*=.92,o*=.88,t.setXYZ(e,n,i,o)}return s.computeVertexNormals(),s}function Cg(){const s=new Zc;s.moveTo(0,.046),s.lineTo(.15,.052),s.lineTo(.315,.06),s.lineTo(.338,.036),s.lineTo(.362,.058),s.lineTo(.415,.052),s.quadraticCurveTo(.455,-.015,.445,-.125),s.quadraticCurveTo(.428,-.215,.352,-.242),s.quadraticCurveTo(.255,-.262,.175,-.244),s.lineTo(.158,-.222),s.lineTo(.142,-.238),s.quadraticCurveTo(.072,-.222,.025,-.188),s.quadraticCurveTo(-.006,-.152,0,-.105),s.lineTo(0,.046);const t=new ba;t.absarc(.355,-.016,.022,0,Math.PI*2,!0),s.holes.push(t);const e=.012,n=new Va(s,{depth:e,bevelEnabled:!0,bevelThickness:.0055,bevelSize:.0045,bevelSegments:2,curveSegments:10});n.computeBoundingBox();const i=n.boundingBox;if(i){const o=n.attributes.position,r=n.attributes.uv,a=Math.max(1e-4,i.max.x-i.min.x),l=Math.max(1e-4,i.max.y-i.min.y);for(let c=0;c<o.count;c++){const h=pt((o.getX(c)-i.min.x)/a,0,1),u=pt((o.getY(c)-i.min.y)/l,0,1);r.setXY(c,h,u)}r.needsUpdate=!0}return n.translate(0,0,-e*.5),n.rotateY(-Math.PI*.5),n}function Pg(){const s=[],t=[],e=Mg(),n=e.textures,i=gt=>(s.push(gt),gt),o=gt=>(t.push(gt),gt),r=o(new zt({color:e.coatMap?13817566:2763826,map:e.coatMap,bumpMap:e.coatBumpMap,bumpScale:.018,emissive:658449,emissiveIntensity:.45,roughness:.88,metalness:.06,side:Ke})),a=o(new zt({color:e.coatMap?8291214:1842466,map:e.coatMap,bumpMap:e.coatBumpMap,bumpScale:.014,emissive:460812,emissiveIntensity:.35,roughness:.94,metalness:.03,side:Ke})),l=o(new zt({color:1447193,emissive:328968,emissiveIntensity:.25,roughness:.92,metalness:.04,side:Ke})),c=o(new zt({color:e.leatherMap?12759202:3417116,map:e.leatherMap,bumpMap:e.leatherBumpMap,bumpScale:.014,roughness:.78,metalness:.12})),h=o(new zt({color:e.faceMap?15920354:11709086,map:e.faceMap,bumpMap:e.faceBumpMap,bumpScale:.014,emissive:1446672,emissiveIntensity:.3,roughness:.72,metalness:.03})),u=o(new zt({color:10787727,bumpMap:e.faceBumpMap,bumpScale:.006,emissive:1249550,emissiveIntensity:.28,roughness:.82,metalness:.02})),d=o(new zt({color:460038,roughness:.98})),p=o(new zt({color:16726815,emissive:16721938,emissiveIntensity:2.7,roughness:.16,metalness:.06})),g=o(new zt({color:16764808,emissive:16747563,emissiveIntensity:3.4,roughness:.1,metalness:.04})),_=o(new zt({color:6448747,emissive:921362,emissiveIntensity:.25,roughness:.48,metalness:.78})),m=o(new zt({color:e.woodMap?13153440:5125154,map:e.woodMap,roughness:.86,metalness:.05})),f=o(new zt({color:e.bladeMap?15790836:10134702,map:e.bladeMap,bumpMap:e.bladeBumpMap,bumpScale:.015,roughnessMap:e.bladeRoughnessMap,roughness:e.bladeRoughnessMap?1:.36,metalness:.72,emissive:1444362,emissiveIntensity:.28})),v=(gt,Ut,It,Bt=0,ne=0,_e=0,me=!0)=>{const $t=new ct(Ut,It);return $t.position.set(Bt,ne,_e),$t.castShadow=me,$t.receiveShadow=!0,gt.add($t),$t},b=new Vt;b.name="stalker_root";const x=i(new Me(.088,8,8)),E=i(new Yt(.094,.07,.44,10)),y=i(new Me(.068,8,8)),P=i(new Yt(.068,.05,.35,10)),w=i(new Yt(.064,.056,.16,10)),S=i(new Yt(.069,.065,.032,10)),M=i(new Nt(.114,.03,.275)),C=i(new Nt(.104,.036,.086)),L=i(new Yt(.05,.062,.16,8)),D=i(new Me(.056,8,6)),F=i(new Yt(.065,.065,.024,8)),z=i(new Nt(.018,.028,.028)),U=(gt,Ut)=>{const It=new Vt;It.position.set(gt,.94,0),v(It,x,a,0,-.02,0,!1),v(It,E,a,0,-.22,0);const Bt=new Vt;Bt.position.set(0,-.44,.008),It.add(Bt),v(Bt,y,a,0,0,.004,!1),v(Bt,P,a,0,-.185,-.008),v(Bt,w,c,0,-.37,0),v(Bt,S,c,0,-.295,0,!1),v(Bt,M,d,0,-.485,.048),v(Bt,C,d,0,-.468,-.046,!1);const ne=v(Bt,L,c,0,-.442,.055);return ne.rotation.x=Math.PI*.44,v(Bt,D,c,0,-.452,.132,!1).scale.set(.95,.62,1.25),v(Bt,F,c,0,-.34,.004,!1),v(Bt,z,_,Ut*.062,-.34,.015,!1),b.add(It),{hipPivot:It,kneePivot:Bt}},G=U(.145,1),V=U(-.145,-1),Z=G.hipPivot,K=G.kneePivot,j=V.hipPivot,st=V.kneePivot,W=new Vt;W.position.set(0,.94,0),b.add(W);const O=i(new Yt(.2,.205,.072,14));v(W,O,c,0,.075,0,!1).scale.set(1.06,1,.84);const ft=i(new Nt(.088,.072,.028));v(W,ft,_,0,.075,.175,!1);const rt=i(new Nt(.048,.042,.032));v(W,rt,c,0,.075,.176,!1);const wt=i(new Nt(.038,.16,.014)),Ft=v(W,wt,c,.065,-.025,.17,!1);Ft.rotation.z=.12;const Lt=new Vt;Lt.position.set(0,.065,-.155),W.add(Lt);const ie=i(Ts(.21,.28,.8,Math.PI*.62,Math.PI*.36,0,.155,1.1));v(Lt,ie,r,0,0,0);const nt=i(Ts(.21,.28,.83,Math.PI*1.02,Math.PI*.36,0,.155,2.7));v(Lt,nt,r,0,0,0);const dt=i(Ts(.195,.255,.85,Math.PI*.84,Math.PI*.32,0,.155,4.3));v(Lt,dt,a,0,0,0,!1);const I=new Vt;I.position.set(.205,.065,.015),W.add(I);const kt=i(Ts(.22,.295,.75,Math.PI*.18,Math.PI*.56,-.205,-.015,5.4));v(I,kt,r,0,0,0);const lt=new Vt;lt.position.set(-.205,.065,.015),W.add(lt);const At=i(Ts(.22,.29,.72,Math.PI*1.28,Math.PI*.54,.205,-.015,7.1));v(lt,At,r,0,0,0);const it=new Vt;it.position.set(0,.08,0),W.add(it);const Gt=i(Tg());v(it,Gt,r,0,-.02,0);const bt=i(new Me(.215,12,10)),R=v(it,bt,r,0,.54,-.072);R.scale.set(1.16,.7,.88),R.rotation.x=.22;const T=i(new Me(.118,10,8));v(it,T,r,.275,.555,.008).scale.set(1.04,.9,.96),v(it,T,r,-.275,.555,.008).scale.set(1.04,.9,.96);const ot=i(Eg());v(it,ot,r,0,.355,-.008);const Q=i(new Nt(.13,.24,.028));v(it,Q,a,.315,.43,-.055,!1).rotation.set(.12,.45,.28),v(it,Q,a,-.305,.44,-.06,!1).rotation.set(.15,-.5,-.24);const Et=i(Ag());v(it,Et,r,0,.695,-.008);const Jt=i(new Nt(.13,.48,.032));v(it,Jt,a,0,.31,.176,!1);const ut=i(new Nt(.12,.46,.028));v(it,ut,r,.1,.33,.184,!1).rotation.set(-.08,-.18,-.14),v(it,ut,r,-.1,.33,.184,!1).rotation.set(-.08,.18,.14);const Wt=i(new Yt(.013,.013,.012,8));Wt.rotateX(Math.PI*.5);const Ct=[.16,.28,.4];for(let gt=0;gt<Ct.length;gt++)v(it,Wt,_,.072,Ct[gt],.194,!1),v(it,Wt,_,-.072,Ct[gt],.194,!1);const ee=i(new Nt(.056,.66,.022));v(it,ee,c,.01,.31,.196,!1).rotation.set(-.06,0,-.58);const he=i(new Nt(.056,.66,.022));v(it,he,c,.01,.31,-.186,!1).rotation.set(.08,0,.58);const vt=i(new Nt(.07,.054,.03)),J=v(it,vt,_,.085,.425,.204,!1);J.rotation.z=-.58;const et=new Vt;et.position.set(0,.62,.048),it.add(et);const St=i(new Yt(.055,.072,.15,10));v(et,St,u,0,.05,-.012);const Mt=i(Sg());v(et,Mt,h,0,.24,.012);const qt=i(new Me(.026,8,8)),ve=i(new Me(.015,8,8)),Re=i(new Me(.0072,8,6));for(const gt of[-1,1]){const Ut=gt*.041;v(et,qt,d,Ut,.244,.106,!1).scale.set(1.08,.78,.48),v(et,ve,p,Ut,.244,.119,!1).scale.set(1,.88,.75),v(et,Re,g,Ut,.244,.128,!1)}const oe=i(wg());v(et,oe,l,0,.292,-.018);const Ge=i(new zs(.026,.24,5));Ge.rotateX(Math.PI);const tn=[[.106,.23,.042,.12,.2,.16,.9,1.05],[.122,.19,-.008,.08,.1,.12,1.1,1.18],[.092,.31,.072,.24,.3,.26,.65,.78],[-.108,.22,.036,.1,-.2,-.18,.95,1.12],[-.124,.185,-.014,.08,-.1,-.1,1.1,1.2],[-.086,.32,.068,.22,-.28,-.24,.6,.72],[.072,.18,-.112,-.16,0,.08,1.25,1.22],[0,.165,-.13,-.18,0,.02,1.4,1.28],[-.074,.185,-.11,-.15,0,-.09,1.25,1.2],[.04,.24,-.128,-.22,0,.05,1.15,1.05]];for(let gt=0;gt<tn.length;gt++){const[Ut,It,Bt,ne,_e,me,$t,Ot]=tn[gt],we=v(et,Ge,l,Ut,It,Bt,!1);we.rotation.set(ne,_e,me),we.scale.set($t,Ot,$t*.75)}const hs=i(new Yt(.066,.054,.39,10)),us=i(new Me(.054,8,8)),yn=i(new Yt(.054,.042,.35,10)),Ai=i(new Yt(.046,.064,.082,10,1,!0)),ds=i(new Nt(.052,.078,.032)),ai=i(new Yt(.0085,.006,.062,6)),an=new Vt;an.position.set(.315,.555,.01),it.add(an),v(an,hs,r,0,-.19,0),v(an,us,r,0,-.38,0,!1);const ln=new Vt;ln.position.set(0,-.38,0),an.add(ln),v(ln,yn,r,0,-.175,0),v(ln,Ai,r,0,-.335,0,!1),v(ln,ds,u,0,-.39,.01,!1);const li=[-.014,.004,.022,.036];for(let gt=0;gt<li.length;gt++)v(ln,ai,u,-.014,-.448,li[gt],!1).rotation.set(.18+gt*.08,0,-.38);const fs=v(ln,ai,u,-.026,-.405,.038,!1);fs.rotation.set(.55,0,-.5),fs.scale.set(1.1,.78,1.1);const Dn=new Vt;Dn.position.set(-.315,.555,.01),it.add(Dn),v(Dn,hs,r,0,-.19,0),v(Dn,us,r,0,-.38,0,!1);const cn=new Vt;cn.position.set(0,-.38,0),Dn.add(cn),v(cn,yn,r,0,-.175,0),v(cn,Ai,r,0,-.335,0,!1),v(cn,ds,u,0,-.39,.016,!1);for(let gt=0;gt<4;gt++)v(cn,ai,u,.014,-.422,-.012+gt*.024,!1).rotation.set(0,0,1.05);const Ws=v(cn,ai,u,.024,-.382,.042,!1);Ws.rotation.set(.65,0,.45),Ws.scale.set(1.15,.75,1.15);const ze=new Vt;ze.name="stalker_cleaver",ze.position.set(0,-.405,.036),cn.add(ze);const Wo=i(new Yt(.019,.024,.84,8)),Xo=v(ze,Wo,m,0,0,.25);Xo.rotation.x=Math.PI*.5;const Yo=i(new Yt(.026,.022,.045,8)),A=v(ze,Yo,_,0,0,-.175,!1);A.rotation.x=Math.PI*.5;const B=i(new Yt(.0255,.0255,.19,10)),q=v(ze,B,c,0,0,.025,!1);q.rotation.x=Math.PI*.5;const $=i(new Yt(.027,.027,.028,10)),H=v(ze,$,_,0,0,.135,!1);H.rotation.x=Math.PI*.5;const ht=v(ze,$,_,0,0,.275,!1);ht.rotation.x=Math.PI*.5;const yt=i(new Nt(.034,.036,.36));v(ze,yt,_,0,.046,.455,!1);const Tt=i(new Yt(.008,.008,.039,6));Tt.rotateZ(Math.PI*.5),v(ze,Tt,_,0,.046,.34,!1),v(ze,Tt,_,0,.046,.52,!1);const Pt=i(Cg());return v(ze,Pt,f,0,-.004,.275),{root:b,rig:{pelvisPivot:W,torsoPivot:it,headPivot:et,leftLegPivot:Z,leftKneePivot:K,rightLegPivot:j,rightKneePivot:st,leftArmPivot:an,leftForearmPivot:ln,rightArmPivot:Dn,rightForearmPivot:cn,weaponGroup:ze,coatBackPivot:Lt,coatLeftPivot:I,coatRightPivot:lt,eyeMaterial:p,eyeCoreMaterial:g,geometries:s,materials:t,textures:n}}}class Rg{mesh;rig;callbacks;position={x:0,y:4,z:0};yaw=0;floor=2;state="patrol";path=[];pathIndex=0;distanceToPlayer=20;hasDirectLOS=!1;witnessedHideSpotId=null;lastPlayerHidingSpotId=null;hadDirectSightRecentlyTimer=0;lastKnownPlayerPos=null;investigateTargetPos=null;investigatePriorityRadius=0;investigateTimestamp=-1/0;investigatePauseTimer=0;investigateArrived=!1;searchTimer=0;patrolIdleTimer=0;repathCooldown=0;attackTimer=0;attackKillFired=!1;stridePhase=0;lastStepHalfCycle=0;animTime=0;twitchSeed=0;stuckCheckTimer=0;lastStuckPos={x:0,y:4,z:0};lastWorld=null;lastElapsedSec=0;hasUpdated=!1;rng=Math.random;constructor(t){this.callbacks=t??{};const e=Pg();this.mesh=e.root,this.rig=e.rig}reset(t,e=Math.random){this.lastWorld=t,this.rng=e,this.state="patrol",this.path=[],this.pathIndex=0,this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=null,this.hadDirectSightRecentlyTimer=0,this.lastKnownPlayerPos=null,this.investigateTargetPos=null,this.investigatePriorityRadius=0,this.investigateTimestamp=-1/0,this.investigatePauseTimer=0,this.investigateArrived=!1,this.searchTimer=0,this.patrolIdleTimer=0,this.repathCooldown=0,this.attackTimer=0,this.attackKillFired=!1,this.stridePhase=0,this.lastStepHalfCycle=0,this.animTime=0,this.twitchSeed=0,this.stuckCheckTimer=0,this.lastElapsedSec=0,this.hasUpdated=!1;const n=this.pickSpawnWaypoint(t,e);if(n){const i=t.floorSlabs.length>0||t.slopes.length>0?Ea(n.x,n.y,n.z,t.floorSlabs,t.slopes,.85):n.y;this.position={x:n.x,y:i,z:n.z}}else this.position={x:0,y:Ns,z:-6};this.floor=Bn(this.position.y),this.yaw=0,this.lastStuckPos={...this.position},this.distanceToPlayer=Ne(this.position,Qt.spawnPosition),this.assignNextPatrolPath(t),this.syncMeshAndAnimate(0,0)}onSoundEvent(t){if(this.state==="attacking"||this.hasUpdated&&this.lastElapsedSec<xe.spawnProtectionSec||this.state==="chase"&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)||bn(this.position,t.position)+Math.abs(this.floor-t.floor)*gg>t.radius)return;const n=t.timestamp;if(!(this.state==="investigate"&&t.radius<this.investigatePriorityRadius&&n-this.investigateTimestamp<1.5)){if(this.investigateTargetPos={...t.position},this.investigatePriorityRadius=t.radius,this.investigateTimestamp=n,this.investigatePauseTimer=0,this.investigateArrived=!1,this.state==="chase"){this.lastKnownPlayerPos={...t.position},this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position);return}this.state="investigate",this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position)}}update(t,e,n,i){const o=pt(t,0,bg);if(this.lastWorld=e,this.lastElapsedSec=i,this.hasUpdated=!0,this.animTime+=o,this.floor=Bn(this.position.y),this.distanceToPlayer=Ne(this.position,n.position),this.tryOpenNearbyDoors(e,n),this.state==="attacking"){this.facePosition(n.position,o,16),this.attackTimer+=o,this.attackTimer>=xe.attackWindupSec&&!this.attackKillFired&&(this.attackKillFired=!0,this.callbacks.onPlayerKilled?.()),this.syncMeshAndAnimate(o,0);return}if(i<xe.spawnProtectionSec){this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=n.hidingSpotId,this.hadDirectSightRecentlyTimer=0;const a=this.updatePatrol(o,e);this.syncMeshAndAnimate(o,a);return}if(this.updatePerception(o,e,n),this.tryStartLethalAttack(e,n)){this.syncMeshAndAnimate(o,0);return}let r=0;switch(this.state){case"chase":r=this.updateChase(o,e,n);break;case"investigate":r=this.updateInvestigate(o,e);break;case"search":r=this.updateSearch(o,e);break;case"patrol":default:r=this.updatePatrol(o,e);break}this.distanceToPlayer=Ne(this.position,n.position),this.tryStartLethalAttack(e,n),this.syncMeshAndAnimate(o,r)}getFaceWorldPosition(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw);return{x:this.position.x+t*.14,y:this.position.y+xe.eyeHeight,z:this.position.z+e*.14}}getSnapshot(){const t=this.pathIndex<this.path.length?this.path.slice(this.pathIndex):[];let e=tc(t);return t.length>0&&(e+=Ne(this.position,t[0])),{position:{...this.position},yaw:this.yaw,floor:this.floor,state:this.state,distanceToPlayer:this.distanceToPlayer,hasLineOfSight:this.hasDirectLOS,pathLength:e,witnessedHideSpotId:this.witnessedHideSpotId}}setPositionForTest(t,e){this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.floor=Bn(this.position.y),e!==void 0&&(this.yaw=We(e)),this.lastStuckPos={...this.position},this.syncMeshAndAnimate(0,0)}dispose(){for(let t=0;t<this.rig.geometries.length;t++)this.rig.geometries[t].dispose();for(let t=0;t<this.rig.materials.length;t++)this.rig.materials[t].dispose()}pickSpawnWaypoint(t,e){if(t.waypoints.length===0)return null;const n=Ss(Qt.spawnPosition,t.waypoints,!0),i=t.waypoints.filter(u=>u.stalkerSpawnCandidate&&(u.floor===2||u.floor===3)),o=t.waypoints.filter(u=>u.floor===2||u.floor===3),r=i.length>0?i:o.length>0?o:t.waypoints,a=15,l=[];let c=r[0],h=-1;for(let u=0;u<r.length;u++){const d=r[u],p=Ne(Qt.spawnPosition,d),g=wo(n.id,d.id,t.waypoints),_=g.length>0?tc(g):p;g.length>0&&_>=mg&&p>=a&&l.push(d);const m=p+_*.5;m>h&&(h=m,c=d)}if(l.length>0){const u=Math.min(l.length-1,Math.floor(e()*l.length));return l[u]}return c}updatePerception(t,e,n){const i=n.hidingSpotId!==null&&n.hidingSpotId!==this.lastPlayerHidingSpotId;if(n.hidingSpotId===null){this.witnessedHideSpotId=null;const o=this.canSeePoint(e,n.position,n.eyePosition,n.flashlightOn);this.hasDirectLOS=o,o?(this.hadDirectSightRecentlyTimer=yg,this.lastKnownPlayerPos={...n.position},this.enterChase(e,n.position)):this.hadDirectSightRecentlyTimer=Math.max(0,this.hadDirectSightRecentlyTimer-t)}else{if(i){const o=e.hideSpots.find(a=>a.id===n.hidingSpotId),r=o!==void 0&&this.canSeePoint(e,o.exitPos,{x:o.exitPos.x,y:o.exitPos.y+1.15,z:o.exitPos.z},n.flashlightOn);if(this.hadDirectSightRecentlyTimer>0||r){this.witnessedHideSpotId=n.hidingSpotId;const a=o?o.exitPos:n.position;this.lastKnownPlayerPos={...a},this.enterChase(e,a)}else this.witnessedHideSpotId=null}if(this.witnessedHideSpotId===n.hidingSpotId){this.hasDirectLOS=!0;const o=e.hideSpots.find(r=>r.id===this.witnessedHideSpotId);o&&(this.lastKnownPlayerPos={...o.exitPos})}else this.hasDirectLOS=!1,this.hadDirectSightRecentlyTimer=0}this.lastPlayerHidingSpotId=n.hidingSpotId}canSeePoint(t,e,n,i){const o=this.getEyePosition(),r=xe.visionRange+(i?xe.visionRangeFlashlightBonus:0);if(Ne(o,n)>r||Math.abs(this.position.y-e.y)>2.8)return!1;const l=e.x-this.position.x,c=e.z-this.position.z,h=Math.hypot(l,c);if(h>1.35){const u=Math.sin(this.yaw),d=Math.cos(this.yaw),p=(u*l+d*c)/h,g=Math.cos(xe.visionFovDeg*.5*Math.PI/180);if(p<g)return!1}return Rr(o,n,t.colliders)}enterChase(t,e){const n=this.state==="chase";this.state="chase",this.patrolIdleTimer=0,this.investigatePauseTimer=0,n||(this.repathCooldown=0,this.computePathToPosition(t,e),this.callbacks.onPlayerSpotted?.())}tryStartLethalAttack(t,e){if(this.state==="attacking")return!0;if(e.hidingSpotId!==null&&this.witnessedHideSpotId===e.hidingSpotId){const n=t.hideSpots.find(l=>l.id===this.witnessedHideSpotId),i=n?n.exitPos:e.position,o=bn(this.position,i),r=Math.abs(this.position.y-i.y),a=n?bn(this.position,n.anchorPos):o;if(Math.min(o,a)<=xe.attackRange&&r<1.3){this.facePosition(i,1,100);const l=this.getFaceWorldPosition();return n&&this.callbacks.onPullPlayerFromHide?.(n,l),this.beginAttack(l),!0}return!1}if(e.hidingSpotId===null){const n=bn(this.position,e.position),i=Math.abs(this.position.y-e.position.y);if(n<=xe.attackRange&&i<1.3&&(this.hasDirectLOS||Rr(this.getEyePosition(),e.eyePosition,t.colliders)))return this.facePosition(e.position,1,100),this.beginAttack(this.getFaceWorldPosition()),!0}return!1}beginAttack(t){this.state="attacking",this.attackTimer=0,this.attackKillFired=!1,this.path=[],this.pathIndex=0,this.callbacks.onAttackStart?.(t)}updatePatrol(t,e){return this.patrolIdleTimer>0?(this.patrolIdleTimer-=t,0):this.pathIndex>=this.path.length?(this.patrolIdleTimer=.6+this.rng()*.7,this.assignNextPatrolPath(e),0):this.followPath(t,e,xe.patrolSpeed)}updateInvestigate(t,e){if(!this.investigateTargetPos)return this.state="patrol",this.assignNextPatrolPath(e),0;const n=bn(this.position,this.investigateTargetPos),i=Math.abs(this.position.y-this.investigateTargetPos.y)<1.5;return!this.investigateArrived&&(this.pathIndex>=this.path.length||i&&n<1)&&(this.investigateArrived=!0,this.investigatePauseTimer=xe.investigatePauseSec,this.path=[],this.pathIndex=0),this.investigateArrived?(this.investigatePauseTimer-=t,this.yaw=We(this.yaw+Math.sin(this.animTime*2.1)*.85*t),this.investigatePauseTimer<=0&&this.enterSearch(e,this.investigateTargetPos),0):this.followPath(t,e,xe.investigateSpeed)}updateChase(t,e,n){let i=null;if(this.witnessedHideSpotId!==null){const l=e.hideSpots.find(c=>c.id===this.witnessedHideSpotId);i=l?l.exitPos:this.lastKnownPlayerPos}else this.hasDirectLOS&&n.hidingSpotId===null?(i=n.position,this.lastKnownPlayerPos={...n.position}):i=this.lastKnownPlayerPos;if(!i)return this.enterSearch(e,this.position),0;const o=Math.abs(this.position.y-i.y)<.9,r=bn(this.position,i);if(o&&(r<vg||this.pathIndex>=this.path.length)&&(this.hasDirectLOS||this.witnessedHideSpotId!==null||Rr(this.getEyePosition(),{x:i.x,y:i.y+1.1,z:i.z},e.colliders))){const l=this.moveTowardPoint(i,xe.chaseSpeed,t,e,xe.radius);return!this.hasDirectLOS&&this.witnessedHideSpotId===null&&bn(this.position,i)<.85&&this.enterSearch(e,i),l}return this.repathCooldown-=t,this.repathCooldown<=0&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)&&(this.repathCooldown=xg,this.computePathToPosition(e,i)),this.pathIndex>=this.path.length?this.hasDirectLOS||this.witnessedHideSpotId!==null?(this.computePathToPosition(e,i),this.moveTowardPoint(i,xe.chaseSpeed,t,e,xe.radius)):(this.enterSearch(e,i),0):this.followPath(t,e,xe.chaseSpeed)}enterSearch(t,e){this.state="search",this.searchTimer=xe.searchDurationSec,this.investigateTargetPos=null,this.assignLocalSearchPath(t,e)}updateSearch(t,e){return this.searchTimer-=t,this.searchTimer<=0?(this.state="patrol",this.lastKnownPlayerPos=null,this.assignNextPatrolPath(e),0):(this.pathIndex>=this.path.length&&this.assignLocalSearchPath(e,this.lastKnownPlayerPos??this.position),this.followPath(t,e,xe.searchSpeed))}followPath(t,e,n){if(this.pathIndex>=this.path.length)return 0;let i=this.path[this.pathIndex];for(;this.pathIndex<this.path.length&&bn(this.position,i)<_g&&Math.abs(this.position.y-i.y)<1.35;)this.pathIndex++,this.pathIndex<this.path.length&&(i=this.path[this.pathIndex]);if(this.pathIndex>=this.path.length)return 0;const o=this.moveTowardPoint(i,n,t,e,.32);if(this.stuckCheckTimer+=t,this.stuckCheckTimer>=.9){const r=Ne(this.position,this.lastStuckPos);this.lastStuckPos={...this.position},this.stuckCheckTimer=0,r<.1&&(this.pathIndex+1<this.path.length?this.pathIndex++:this.assignNextPatrolPath(e))}return o}moveTowardPoint(t,e,n,i,o){const r=t.x-this.position.x,a=t.z-this.position.z,l=Math.hypot(r,a);if(l<1e-4)return 0;this.facePosition(t,n,10);const c=Math.min(l,e*n),h=this.position.x+r/l*c,u=this.position.z+a/l*c,d=i.colliders.length>0?Aa({x:h,y:this.position.y,z:u},o,xe.height,i.colliders,3):{x:h,y:this.position.y,z:u};let p=this.position.y;if(i.floorSlabs.length>0||i.slopes.length>0)p=Ea(d.x,this.position.y,d.z,i.floorSlabs,i.slopes,.85);else if(l>1e-4){const _=pt(c/l,0,1);p=mt(this.position.y,t.y,_)}const g=Math.hypot(d.x-this.position.x,d.z-this.position.z);return this.position.x=d.x,this.position.y=Math.max(0,p),this.position.z=d.z,this.floor=Bn(this.position.y),n>0?g/n:0}facePosition(t,e,n){const i=t.x-this.position.x,o=t.z-this.position.z;if(i*i+o*o<1e-6)return;const r=Math.atan2(i,o),a=We(r-this.yaw),l=e>=1?1:1-Math.exp(-n*e);this.yaw=We(this.yaw+a*l)}tryOpenNearbyDoors(t,e){const n={x:this.position.x,y:this.position.y+xe.height*.5,z:this.position.z};for(let i=0;i<t.doors.length;i++){const o=t.doors[i];if(o.isOpen)continue;const r=(o.floor-1)*Ns;if(Math.abs(this.position.y-r)>1.8)continue;const a=Ne(this.position,o.centerPos),l=Ne(n,o.centerPos);if(Math.min(a,l)<xe.doorOpenDistance){t.setDoorOpen(o.id,!0);const c=Ne(o.centerPos,e.position);this.callbacks.onDoorOpened?.(o,c)}}}computePathToPosition(t,e){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const n=Ss(this.position,t.waypoints,!0),i=Ss(e,t.waypoints,!0),o=wo(n.id,i.id,t.waypoints);this.path=o,this.pathIndex=0,this.path.length>=2&&bn(this.position,this.path[0])<.85&&(this.pathIndex=1)}assignNextPatrolPath(t){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const e=Ss(this.position,t.waypoints,!0),n=t.waypoints.filter(o=>o.id!==e.id&&Ne(this.position,o)>=7.5),i=n.length>0?n:t.waypoints;for(let o=0;o<6;o++){const r=i[Math.min(i.length-1,Math.floor(this.rng()*i.length))],a=wo(e.id,r.id,t.waypoints);if(a.length>=2){this.path=a,this.pathIndex=1;return}}this.path=[e],this.pathIndex=0}assignLocalSearchPath(t,e){if(t.waypoints.length===0)return;const n=Ss(this.position,t.waypoints,!0),i=t.waypoints.filter(l=>l.id!==n.id&&Math.abs(l.y-e.y)<1.8&&bn(l,e)<=8.5),o=i.length>0?i:t.waypoints,r=o[Math.min(o.length-1,Math.floor(this.rng()*o.length))],a=wo(n.id,r.id,t.waypoints);this.path=a,this.pathIndex=a.length>=2?1:0}getEyePosition(){return{x:this.position.x,y:this.position.y+xe.eyeHeight,z:this.position.z}}syncMeshAndAnimate(t,e){this.mesh.position.set(this.position.x,this.position.y,this.position.z),this.mesh.rotation.set(0,this.yaw,0);const{rig:n}=this;if(this.state==="attacking"){const g=pt(this.attackTimer/xe.attackWindupSec,0,1);if(n.eyeMaterial.emissiveIntensity=3.8,n.leftLegPivot.rotation.x=-.22,n.rightLegPivot.rotation.x=.28,g<.52){const _=g/.52,m=1-Math.pow(1-_,2);n.pelvisPivot.position.y=.94+m*.05,n.pelvisPivot.rotation.x=mt(.18,-.2,m),n.pelvisPivot.rotation.y=mt(0,-.24,m),n.rightArmPivot.rotation.x=mt(-.9,-2.78,m),n.rightArmPivot.rotation.z=mt(0,-.22,m),n.rightForearmPivot.rotation.x=mt(-.45,-.28,m),n.leftArmPivot.rotation.x=mt(-.4,-1.15,m),n.leftForearmPivot.rotation.x=-.5,n.headPivot.rotation.set(-.18*m,.14*m,.22*m)}else{const _=(g-.52)/.48,m=_*_*(3-2*_);n.pelvisPivot.position.y=.99-m*.1,n.pelvisPivot.rotation.x=mt(-.2,.36,m),n.pelvisPivot.rotation.y=mt(-.24,.3,m),n.rightArmPivot.rotation.x=mt(-2.78,-.2,m),n.rightArmPivot.rotation.z=mt(-.22,.14,m),n.rightForearmPivot.rotation.x=mt(-.28,-.65,m),n.leftArmPivot.rotation.x=mt(-1.15,-.4,m),n.leftForearmPivot.rotation.x=-.6,n.headPivot.rotation.set(.16*m,-.1*m,-.26*m)}return}const i=e>.15;if(i){const g=2.4+e*1.45;this.stridePhase+=g*t;const _=Math.floor(this.stridePhase/Math.PI);_>this.lastStepHalfCycle&&(this.lastStepHalfCycle=_,this.callbacks.onFootstep?.({...this.position},this.floor))}const o=pt(e/xe.chaseSpeed,0,1),r=i?.26+o*.34:0,a=Math.sin(this.stridePhase),l=i?Math.abs(Math.sin(this.stridePhase))*.045:0,c=t>0?1-Math.exp(-12*t):1;n.leftLegPivot.rotation.x=mt(n.leftLegPivot.rotation.x,a*r,c),n.rightLegPivot.rotation.x=mt(n.rightLegPivot.rotation.x,-a*r,c),n.coatBackPivot.rotation.x=mt(n.coatBackPivot.rotation.x,-.06-o*.22-Math.abs(a)*.08,c),n.coatLeftPivot.rotation.z=mt(n.coatLeftPivot.rotation.z,.06+a*.07*o,c),n.coatRightPivot.rotation.z=mt(n.coatRightPivot.rotation.z,-.06-a*.07*o,c);const h=this.state==="chase"?.28:this.state==="investigate"?.2:.14;n.pelvisPivot.position.y=mt(n.pelvisPivot.position.y,.94+l,c),n.pelvisPivot.rotation.x=mt(n.pelvisPivot.rotation.x,h,c),n.pelvisPivot.rotation.y=mt(n.pelvisPivot.rotation.y,i?a*.08:0,c),n.pelvisPivot.rotation.z=mt(n.pelvisPivot.rotation.z,i?Math.cos(this.stridePhase)*.035:0,c);const u=this.state==="chase"?-.65-a*.42:-.1-a*r*.7;n.leftArmPivot.rotation.x=mt(n.leftArmPivot.rotation.x,u,c),n.leftForearmPivot.rotation.x=mt(n.leftForearmPivot.rotation.x,this.state==="chase"?-.65:-.25,c);const d=this.state==="chase"?-1.12+a*.2:this.state==="investigate"?-.58+a*.12:this.state==="search"?-.45+Math.sin(this.animTime*2.4)*.1:-.28+a*r*.45;n.rightArmPivot.rotation.x=mt(n.rightArmPivot.rotation.x,d,c),n.rightArmPivot.rotation.z=mt(n.rightArmPivot.rotation.z,0,c),n.rightForearmPivot.rotation.x=mt(n.rightForearmPivot.rotation.x,this.state==="chase"?-.45:-.35,c);const p=this.state==="chase"?3.3:this.state==="investigate"||this.state==="search"?2.9:2.6;if(n.eyeMaterial.emissiveIntensity=mt(n.eyeMaterial.emissiveIntensity,p,c),this.state==="search"){this.twitchSeed+=t;const g=Math.sin(this.twitchSeed*19)*Math.sin(this.twitchSeed*7.3),_=g>.65?(g-.65)*1.35:0,m=Math.sin(this.animTime*2.6)*.48+Math.sin(this.animTime*13.7)*.14,f=Math.cos(this.animTime*3.1)*.18+(Math.sin(this.animTime*23)>0?_:-_),v=Math.sin(this.animTime*4.2)*.1;n.headPivot.rotation.set(v,m,f)}else this.state==="chase"?(n.headPivot.rotation.x=mt(n.headPivot.rotation.x,-.14,c),n.headPivot.rotation.y=mt(n.headPivot.rotation.y,0,c),n.headPivot.rotation.z=mt(n.headPivot.rotation.z,Math.sin(this.animTime*9.5)*.08,c)):(n.headPivot.rotation.x=mt(n.headPivot.rotation.x,-.05,c),n.headPivot.rotation.y=mt(n.headPivot.rotation.y,Math.sin(this.animTime*1.4)*.18,c),n.headPivot.rotation.z=mt(n.headPivot.rotation.z,Math.sin(this.animTime*.9)*.06,c))}}const Ig=new Xt(16773572),Lg=.05,Dg=.45;function ec(s){const t=[],e=new Set;return s.traverse(n=>{if(!(n instanceof ct))return;n.castShadow=!0,n.receiveShadow=!0;const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)o instanceof zt&&!e.has(o)&&(e.add(o),t.push({material:o,baseColor:o.emissive.clone(),baseIntensity:o.emissiveIntensity}))}),t}function kg(s){const t=new Set,e=new Set;s.traverse(n=>{if(!(n instanceof ct))return;n.geometry&&t.add(n.geometry);const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)e.add(o)});for(const n of t)n.dispose();for(const n of e)n.dispose()}function zg(){const s=new Vt;s.name="item_mesh_fuse";const t=new Vt;t.position.y=.044,t.rotation.y=.25,s.add(t);const e=new zt({color:16773332,emissive:6045204,emissiveIntensity:.38,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),n=new ct(new Yt(.034,.034,.135,14),e);n.rotation.z=Math.PI/2,t.add(n);const i=new zt({color:16758840,emissive:16749602,emissiveIntensity:.95,roughness:.25,metalness:.2}),o=new ct(new Yt(.01,.01,.13,10),i);o.rotation.z=Math.PI/2,t.add(o);const r=new Xn(.018,.0038,6,12);for(const h of[-.032,0,.032]){const u=new ct(r,i);u.position.x=h,u.rotation.y=Math.PI/2,t.add(u)}const a=new zt({color:Rn.fuse.color,emissive:5913358,emissiveIntensity:.38,metalness:.86,roughness:.24}),l=new Yt(.041,.041,.046,14),c=new Nt(.024,.016,.034);for(const h of[-1,1]){const u=new ct(l,a);u.rotation.z=Math.PI/2,u.position.x=h*.088,t.add(u);const d=new ct(c,a);d.position.x=h*.12,t.add(d)}return s}function Fg(){const s=new Vt;s.name="item_mesh_bolt_cutters";const t=new Vt;t.position.y=.024,t.rotation.y=.3,s.add(t);const e=new zt({color:Rn.bolt_cutters.color,emissive:6034446,emissiveIntensity:.38,roughness:.62,metalness:.1}),n=new zt({color:2105894,emissive:1843238,emissiveIntensity:.38,roughness:.78,metalness:.08}),i=new zt({color:4542301,emissive:2503232,emissiveIntensity:.38,metalness:.84,roughness:.32}),o=new zt({color:13358561,emissive:3885144,emissiveIntensity:.38,metalness:.9,roughness:.2}),r=new Yt(.01,.01,.13,8),a=new Yt(.016,.018,.24,10),l=new Yt(.02,.019,.024,10);for(const p of[-1,1]){const g=new Vt;g.position.set(.03,0,p*.022),g.rotation.y=p*.17,t.add(g);const _=new ct(r,i);_.rotation.z=Math.PI/2,_.position.x=-.065,g.add(_);const m=new ct(a,e);m.rotation.z=Math.PI/2,m.position.x=-.21,g.add(m);const f=new ct(l,n);f.rotation.z=Math.PI/2,f.position.x=-.335,g.add(f)}const c=new ct(new Nt(.082,.024,.062),i);c.position.x=.055,t.add(c);const h=new Yt(.008,.008,.032,6);for(const[p,g]of[[.032,-.018],[.032,.018],[.082,0]]){const _=new ct(h,o);_.position.set(p,0,g),t.add(_)}const u=new Nt(.115,.02,.03),d=new Nt(.068,.012,.01);for(const p of[-1,1]){const g=new Vt;g.position.set(.088,0,p*.022),g.rotation.y=-p*.24,t.add(g);const _=new ct(u,i);_.position.x=.048,g.add(_);const m=new ct(d,o);m.position.set(.072,0,-p*.012),g.add(m)}return s}function Ug(){const s=new Vt;s.name="item_mesh_crowbar";const t=new Vt;t.position.y=.02,t.rotation.y=-.2,s.add(t);const e=new zt({color:Rn.crowbar.color,emissive:2505038,emissiveIntensity:.38,metalness:.8,roughness:.34}),n=new zt({color:10137796,emissive:3426912,emissiveIntensity:.38,metalness:.88,roughness:.24}),i=new zt({color:10040362,emissive:4986384,emissiveIntensity:.38,metalness:.35,roughness:.55}),o=new ct(new Yt(.014,.014,.36,6),e);o.rotation.z=Math.PI/2,o.position.x=-.02,t.add(o);const r=new ct(new Yt(.0155,.0155,.055,6),i);r.rotation.z=Math.PI/2,r.position.x=-.04,t.add(r);const a=new ct(new Nt(.078,.009,.03),n);a.position.set(-.23,.004,0),a.rotation.z=-.16,t.add(a);const l=new ct(new Yt(.0135,.014,.068,6),e);l.position.set(.18,0,.02),l.rotation.z=Math.PI/2,l.rotation.y=-.58,t.add(l);const c=new ct(new Yt(.013,.0135,.064,6),e);c.position.set(.205,0,.068),c.rotation.z=Math.PI/2,c.rotation.y=-1.32,t.add(c);const h=new ct(new Nt(.036,.011,.042),n);h.position.set(.19,0,.105),h.rotation.y=.25,t.add(h);const u=new Nt(.042,.008,.012);for(const d of[-1,1]){const p=new ct(u,n);p.position.set(.158,0,.114+d*.013),p.rotation.y=.25+d*.12,t.add(p)}return s}function Og(){const s=new Vt;s.name="item_mesh_exit_key";const t=new Vt;t.position.y=.016,t.rotation.y=.35,s.add(t);const e=new zt({color:Rn.exit_key.color,emissive:8150038,emissiveIntensity:.42,metalness:.88,roughness:.22}),n=new zt({color:16178829,emissive:9596445,emissiveIntensity:.46,metalness:.92,roughness:.18}),i=new ct(new Xn(.044,.009,8,20),e);i.rotation.x=Math.PI/2,i.position.x=-.088,t.add(i);const o=new ct(new Nt(.072,.009,.011),n);o.position.x=-.088,t.add(o);const r=new ct(new Nt(.011,.009,.072),n);r.position.x=-.088,t.add(r);const a=new ct(new Me(.013,10,8),n);a.position.x=-.088,t.add(a);const l=new ct(new Yt(.009,.008,.165,10),e);l.rotation.z=Math.PI/2,l.position.x=.036,t.add(l);const c=new Xn(.013,.004,6,12);for(const u of[-.035,.008]){const d=new ct(c,n);d.rotation.y=Math.PI/2,d.position.x=u,t.add(d)}const h=[[.072,.022,.013],[.092,.034,.012],[.11,.028,.014]];for(const[u,d,p]of h){const g=new ct(new Nt(p,.01,d),n);g.position.set(u,0,d*.5+.004),t.add(g)}return s}function nc(s){switch(s){case"fuse":return zg();case"bolt_cutters":return Fg();case"crowbar":return Ug();case"exit_key":return Og()}}class Ng{parentScene;itemsGroup;slots=[null,null,null];selectedIndex=0;trackedItems=[];highlightedUid=null;elapsed=0;constructor(t){this.parentScene=t,this.itemsGroup=new Vt,this.itemsGroup.name="world_items_group",this.parentScene.add(this.itemsGroup)}spawnItems(t){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,t.forEach((e,n)=>{const i=`item_${e.itemId}_${e.spotId}`,o=nc(e.itemId);o.position.set(e.position.x,e.position.y,e.position.z),o.userData.itemUid=i,o.userData.itemId=e.itemId,o.userData.isWorldItemMesh=!0,o.visible=!e.hiddenInCrate&&e.drawerId===void 0;const r=ec(o);this.itemsGroup.add(o);const a={uid:i,itemId:e.itemId,position:{x:e.position.x,y:e.position.y,z:e.position.z},floor:e.floor,mesh:o,pickedUp:!1,hiddenInCrate:e.hiddenInCrate};e.drawerId!==void 0&&(a.drawerId=e.drawerId),this.trackedItems.push({instance:a,pulsePhase:n*1.45,emissiveTracks:r})})}clearInventory(){this.slots[0]=null,this.slots[1]=null,this.slots[2]=null,this.selectedIndex=0}selectSlot(t){(t===0||t===1||t===2)&&(this.selectedIndex=t)}cycleSlot(t){if(!Number.isFinite(t)||t===0)return;const e=Math.abs(t)<=2?Math.trunc(t):Math.sign(t);if(e===0)return;const n=((this.selectedIndex+e)%3+3)%3;this.selectedIndex=n}hasEmptySlot(){return this.slots[0]===null||this.slots[1]===null||this.slots[2]===null}hasItem(t){return this.slots[0]===t||this.slots[1]===t||this.slots[2]===t}getSelectedItem(){return this.slots[this.selectedIndex]}isItemPickable(t,e){if(t.pickedUp||t.hiddenInCrate)return!1;if(t.drawerId!==void 0){if(!e)return!1;const n=e.find(i=>i.id===t.drawerId);if(!n||n.openProgress<=Dg)return!1}return!0}pickupItem(t){const e=this.trackedItems.find(o=>o.instance.uid===t);if(!e)return{ok:!1,reason:"找不到该物品"};const{instance:n}=e;if(n.pickedUp||n.hiddenInCrate)return{ok:!1,reason:"该物品当前无法拾取"};let i=-1;if(this.slots[this.selectedIndex]===null)i=this.selectedIndex;else for(let o=0;o<3;o+=1)if(this.slots[o]===null){i=o;break}return i===-1?{ok:!1,reason:"背包已满（按 G 丢弃当前物品）"}:(this.slots[i]=n.itemId,n.pickedUp=!0,n.drawerId=void 0,n.hiddenInCrate=!1,n.mesh.visible=!1,this.highlightedUid===n.uid&&(this.highlightedUid=null),{ok:!0,itemId:n.itemId})}consumeItem(t){if(this.slots[this.selectedIndex]===t)return this.slots[this.selectedIndex]=null,!0;for(let e=0;e<3;e+=1)if(this.slots[e]===t)return this.slots[e]=null,!0;return!1}consumeSelectedItem(t){return this.consumeItem(t)}dropSelectedItem(t,e){const n=this.slots[this.selectedIndex];if(n===null)return null;this.slots[this.selectedIndex]=null;let i=this.trackedItems.find(r=>r.instance.itemId===n&&r.instance.pickedUp);if(!i){const r=`item_${n}_dropped_${Date.now()}`,a=nc(n);a.userData.itemUid=r,a.userData.itemId=n,a.userData.isWorldItemMesh=!0;const l=ec(a);this.itemsGroup.add(a),i={instance:{uid:r,itemId:n,position:{x:t.x,y:t.y,z:t.z},floor:e,mesh:a,pickedUp:!0,hiddenInCrate:!1},pulsePhase:0,emissiveTracks:l},this.trackedItems.push(i)}const{instance:o}=i;return o.pickedUp=!1,o.drawerId=void 0,o.hiddenInCrate=!1,o.floor=e,o.position={x:t.x,y:t.y,z:t.z},o.mesh.position.set(t.x,t.y,t.z),o.mesh.visible=!0,o}syncDrawerItems(t){if(t.length===0)return;const e=new Map;for(const n of t)e.set(n.id,n);for(const{instance:n}of this.trackedItems){if(n.pickedUp||n.drawerId===void 0)continue;const i=e.get(n.drawerId);if(!i)continue;const o=pt(i.openProgress,0,1),r=mt(i.itemAnchorClosed.x,i.itemAnchorOpen.x,o),a=mt(i.itemAnchorClosed.y,i.itemAnchorOpen.y,o),l=mt(i.itemAnchorClosed.z,i.itemAnchorOpen.z,o);n.position.x=r,n.position.y=a,n.position.z=l,n.mesh.position.set(r,a,l),n.mesh.visible=!n.hiddenInCrate&&o>Lg}}revealCrateItems(){for(const{instance:t}of this.trackedItems)t.hiddenInCrate&&(t.hiddenInCrate=!1,t.pickedUp||(t.mesh.visible=!0))}setHighlightedItem(t){this.highlightedUid=t}update(t,e){e!==void 0&&(this.highlightedUid=e),this.elapsed+=Math.max(0,t);for(const n of this.trackedItems){const{instance:i,emissiveTracks:o,pulsePhase:r}=n;if(i.pickedUp||!i.mesh.visible)continue;const a=this.highlightedUid===i.uid,l=.5+.5*Math.sin(this.elapsed*2.6+r),c=.38+.24*l,h=.88+.18*l,u=a?.42+.08*l:.12+.12*l;for(const d of o)d.material.emissive.copy(d.baseColor).lerp(Ig,u),a?d.material.emissiveIntensity=Math.max(d.baseIntensity+.38,h):d.material.emissiveIntensity=d.baseIntensity>.62?d.baseIntensity+.18*l:Math.max(d.baseIntensity,c)}}getWorldItems(){return this.trackedItems.map(t=>t.instance)}getItemByUid(t){const e=this.trackedItems.find(n=>n.instance.uid===t);return e?e.instance:null}getSnapshot(){return{slots:[this.slots[0],this.slots[1],this.slots[2]],selectedIndex:this.selectedIndex,selectedItem:this.slots[this.selectedIndex]}}dispose(){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,this.parentScene.remove(this.itemsGroup)}clearWorldItems(){for(const t of this.trackedItems)this.itemsGroup.remove(t.instance.mesh),kg(t.instance.mesh);this.trackedItems=[]}}const An=["crowbar","fuse","bolt_cutters","exit_key"],Ha={crowbar:{expectedFloor:1,requiresCrateOpen:!1,description:"crowbar must spawn on floor 1 outside any sealed crate"},fuse:{expectedFloor:2,requiresCrateOpen:!1,description:"fuse must spawn on floor 2 outside any sealed crate"},bolt_cutters:{expectedFloor:3,requiresCrateOpen:!1,description:"bolt_cutters must spawn on floor 3 outside any sealed crate"},exit_key:{expectedFloor:2,requiresCrateOpen:!0,description:"exit_key must spawn in the floor 2 sealed crate (requiresCrateOpen === true)"}};function Bg(s,t){const e=Ha[t],n=!!s.requiresCrateOpen;return s.allowedItems.includes(t)&&s.floor===e.expectedFloor&&n===e.requiresCrateOpen}function Vg(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Dr(s,t){const e=[],n=[],i=new Map;for(const m of t)i.has(m.id)?e.push(`Duplicate ItemSpawnSpot id detected: "${m.id}".`):i.set(m.id,m);const o=new Map;for(const m of An)o.set(m,0);const r=new Map;for(const m of s){if(!An.includes(m.itemId)){e.push(`Unknown itemId "${String(m.itemId)}" in placements.`);continue}o.set(m.itemId,(o.get(m.itemId)??0)+1);const f=r.get(m.spotId);f!==void 0?e.push(`Spot "${m.spotId}" is shared by "${f}" and "${m.itemId}".`):r.set(m.spotId,m.itemId);const v=i.get(m.spotId);if(!v){e.push(`Placement for "${m.itemId}" references unknown spotId "${m.spotId}".`);continue}v.allowedItems.includes(m.itemId)||e.push(`Spot "${v.id}" does not allow item "${m.itemId}" (allowed: [${v.allowedItems.join(", ")}]).`),m.floor!==v.floor&&e.push(`Placement for "${m.itemId}" has floor ${m.floor}, expected spot "${v.id}" floor ${v.floor}.`);const b=!!v.requiresCrateOpen;m.hiddenInCrate!==b&&e.push(`Placement for "${m.itemId}" has hiddenInCrate=${String(m.hiddenInCrate)}, expected ${String(b)} for spot "${v.id}".`);const x=Ha[m.itemId];m.floor!==x.expectedFloor&&e.push(`Anti-deadlock violation for "${m.itemId}": placed on floor ${m.floor}; ${x.description}.`),(b!==x.requiresCrateOpen||m.hiddenInCrate!==x.requiresCrateOpen)&&e.push(`Anti-deadlock violation for "${m.itemId}": crate gating mismatch at spot "${v.id}"; ${x.description}.`)}for(const m of An){const f=o.get(m)??0;f===0?e.push(`Missing required item "${m}" in placements.`):f>1&&e.push(`Required item "${m}" appears ${f} times (expected exactly 1).`)}const a=new Set,l=new Set;let c=!1,h=!1;const u={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};let d=!1;const p=32;let g=0,_=!0;for(;_&&g<p;){_=!1,g+=1;for(const m of s){if(l.has(m.spotId))continue;const f=i.get(m.spotId);(m.hiddenInCrate||f?.requiresCrateOpen)&&!c||(l.add(m.spotId),a.add(m.itemId),n.push(`collect:${m.itemId}@${m.spotId}`),_=!0)}!c&&a.has("crowbar")&&(c=!0,n.push("open_crate:crowbar"),_=!0),!h&&a.has("fuse")&&(h=!0,n.push("install_fuse:fuse"),_=!0),h&&!u.shutterOpen&&(u.shutterOpen=!0,n.push("unlock_shutter:breaker_switch"),_=!0),!u.chainCut&&a.has("bolt_cutters")&&(u.chainCut=!0,n.push("unlock_chain:bolt_cutters"),_=!0),!u.mainUnlocked&&a.has("exit_key")&&(u.mainUnlocked=!0,n.push("unlock_main:exit_key"),_=!0),!d&&u.shutterOpen&&u.chainCut&&u.mainUnlocked&&(d=!0,n.push("escape:main_exit"),_=!0)}for(const m of An)a.has(m)||e.push(`Reachability deadlock: required item "${m}" is unreachable from initial state.`);return u.shutterOpen||e.push("Reachability deadlock: exit shutter lock (shutterOpen) cannot be unlocked."),u.chainCut||e.push("Reachability deadlock: exit chain lock (chainCut) cannot be unlocked."),u.mainUnlocked||e.push("Reachability deadlock: exit main lock (mainUnlocked) cannot be unlocked."),{valid:e.length===0,errors:e,unlockOrder:n}}function ic(s,t){const e=t(),n=Number.isFinite(e)?Math.min(Math.max(e,0),.999999999999):0;return Math.floor(n*s)}function Gg(s,t=Math.random){if(s.length<An.length)throw new Error(`Cannot generate valid item placements: expected at least ${An.length} spawn spots, received ${s.length}.`);const e=new Map;for(const l of An){const c=s.filter(h=>Bg(h,l));if(c.length===0)throw new Error(`No valid spawn spots found for required item "${l}" (${Ha[l].description}).`);e.set(l,c)}const n=(l,c)=>{const h={itemId:l,spotId:c.id,position:{x:c.position.x,y:c.position.y,z:c.position.z},floor:c.floor,hiddenInCrate:!!c.requiresCrateOpen};return c.drawerId!==void 0&&(h.drawerId=c.drawerId),h},i=24;for(let l=0;l<i;l+=1){const c=new Set,h=[];let u=!1;for(const d of An){const p=(e.get(d)??[]).filter(_=>!c.has(_.id));if(p.length===0){u=!0;break}const g=p[ic(p.length,t)];c.add(g.id),h.push(n(d,g))}if(!u&&Dr(h,s).valid)return h}const o=new Set,r=[],a=l=>{if(l>=An.length)return Dr(r,s).valid;const c=An[l],h=e.get(c)??[],u=ic(h.length,t);for(let d=0;d<h.length;d+=1){const p=h[(u+d)%h.length];if(!o.has(p.id)){if(o.add(p.id),r.push(n(c,p)),a(l+1))return!0;r.pop(),o.delete(p.id)}}return!1};if(a(0)){const l=Dr(r,s);if(l.valid)return r;throw new Error(`Failed to validate generated item placements: ${l.errors.join("; ")}`)}throw new Error("Failed to generate valid item placements: no non-overlapping assignment satisfies anti-deadlock invariants.")}const sc=.86,oc=new Xt(4865058);function rc(){return(typeof performance<"u"?performance.now():Date.now())/1e3}function To(s,t){const e=pt(s.x,t.minX,t.maxX),n=pt(s.y,t.minY,t.maxY),i=pt(s.z,t.minZ,t.maxZ);return Math.hypot(s.x-e,s.y-n,s.z-i)}function Hg(s,t,e=0){return s.x>=t.minX-e&&s.x<=t.maxX+e&&s.y>=t.minY-e&&s.y<=t.maxY+e&&s.z>=t.minZ-e&&s.z<=t.maxZ+e}function oh(s,t,e){let n=-1/0,i=1/0;const o=[[s.x,t.x,e.minX,e.maxX],[s.y,t.y,e.minY,e.maxY],[s.z,t.z,e.minZ,e.maxZ]];for(const[r,a,l,c]of o){if(Math.abs(a)<1e-8){if(r<l||r>c)return null;continue}let h=(l-r)/a,u=(c-r)/a;if(h>u){const d=h;h=u,u=d}if(n=Math.max(n,h),i=Math.min(i,u),n>i)return null}return{tMin:n,tMax:i}}function Wg(s,t,e,n,i){const o={x:t.x-s.x,y:t.y-s.y,z:t.z-s.z},r=oh(s,o,e);return r?r.tMax>=n&&r.tMin<=i:!1}function Xg(s,t,e,n){const i={x:(e.minX+e.maxX)*.5,y:(e.minY+e.maxY)*.5,z:(e.minZ+e.maxZ)*.5},o=oh(s,t,e);if(o&&o.tMax>=0){if(o.tMin>0&&o.tMin<=n)return{hitPoint:{x:s.x+t.x*o.tMin,y:s.y+t.y*o.tMin,z:s.z+t.z*o.tMin},distance:o.tMin,dot:1};if(o.tMin<=0){const b=i.x-s.x,x=i.y-s.y,E=i.z-s.z,y=Math.hypot(b,x,E);if(y>1e-4){const P=(b*t.x+x*t.y+E*t.z)/y;if(P>=sc&&y<=n)return{hitPoint:i,distance:y,dot:P}}}}const r=i.x-s.x,a=i.y-s.y,l=i.z-s.z,c=pt(r*t.x+a*t.y+l*t.z,0,n),h=s.x+t.x*c,u=s.y+t.y*c,d=s.z+t.z*c,p={x:pt(h,e.minX,e.maxX),y:pt(u,e.minY,e.maxY),z:pt(d,e.minZ,e.maxZ)},g=p.x-s.x,_=p.y-s.y,m=p.z-s.z,f=Math.hypot(g,_,m);if(f>n||f<1e-4)return null;const v=(g*t.x+_*t.y+m*t.z)/f;return v<sc?null:{hitPoint:p,distance:f,dot:v}}function Yg(s){const t=$i[s.floor],n=mt(s.closedYaw,s.openYaw,pt(s.openProgress,0,1))-s.closedYaw,i=s.centerPos.x-s.hingePos.x,o=s.centerPos.z-s.hingePos.z,r=Math.cos(n),a=Math.sin(n),l=i*r+o*a,c=-i*a+o*r,h=s.hingePos.x+l*2,u=s.hingePos.z+c*2,d=.16;return{minX:Math.min(s.hingePos.x,h)-d,maxX:Math.max(s.hingePos.x,h)+d,minY:t+.2,maxY:t+2.15,minZ:Math.min(s.hingePos.z,u)-d,maxZ:Math.max(s.hingePos.z,u)+d}}function qg(s,t,e,n,i){const o=Ne(s,t);if(o<=.12)return!1;const r=Math.min(.94,Math.max(.05,(o-.14)/o));for(const a of e)if(!(!a.enabled||!a.blocksVision)){if(n==="door"&&i){if(a.id===i.colliderId||a.doorId===i.id)continue}else if(n==="wardrobe"&&a.tag==="wardrobe"){if(To(t,a)<=.7)continue}else if(n==="bed"&&a.tag==="furniture"){if(To(t,a)<=1.55)continue}else{if(n==="crate"&&a.tag==="crate")continue;if(n==="exit"&&a.tag==="exit")continue;if(n==="item"){if(a.tag==="crate"||a.tag==="furniture"&&To(t,a)<=.35)continue}else if(n==="drawer"&&a.tag==="furniture"&&To(t,a)<=.55)continue}if(Wg(s,t,a,.02,r))return!0}return!1}class Zg{locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};fuseInstalled=!1;crateOpened=!1;exitOpened=!1;currentPlacements=[];highlightedObject=null;highlightSwaps=[];getLocks(){return{shutterOpen:this.locks.shutterOpen,chainCut:this.locks.chainCut,mainUnlocked:this.locks.mainUnlocked}}isFuseInstalled(){return this.fuseInstalled}isCrateOpened(){return this.crateOpened}isExitOpened(){return this.exitOpened}getState(){return{locks:this.getLocks(),fuseInstalled:this.fuseInstalled,crateOpened:this.crateOpened,exitOpened:this.exitOpened}}getCurrentPlacements(){return this.currentPlacements.map(t=>({...t,position:{...t.position}}))}findInteractTarget(t,e,n,i){if((t.hidingType==="wardrobe"||t.hidingType==="bed")&&t.hidingSpotId){const _=e.hideSpots.find(m=>m.id===t.hidingSpotId);if(this.clearHighlight(n),_){const m=t.hidingType==="bed";return{kind:m?"bed":"wardrobe",id:_.id,label:m?"[E] 爬出床底":"[E] 走出衣柜",sublabel:_.name,distance:0,canAct:!0,object3D:_.mesh}}return null}const o=Math.hypot(i.x,i.y,i.z);if(o<1e-6)return this.clearHighlight(n),null;const r={x:i.x/o,y:i.y/o,z:i.z/o},a=t.eyePosition,l=Qt.interactDistance,c=[],h=(_,m,f,v,b,x,E,y)=>{const P=Xg(a,r,E,l);if(!P||qg(a,P.hitPoint,e.colliders,_,y))return;const w=_==="item"?.14:0,S=b?.015:0,M=P.dot*2-P.distance/l*.25+w+S,C={kind:_,id:m,label:f,distance:P.distance,canAct:b,object3D:x};v!==void 0&&(C.sublabel=v),c.push({target:C,score:M})};for(const _ of e.hideSpots){const m=$i[_.floor];if(!(Math.abs(m-t.position.y)>2.2)){if(_.type==="wardrobe"){const f=_.anchorPos;h("wardrobe",_.id,"[E] 躲入衣柜",_.name,!0,_.mesh,{minX:f.x-.55,maxX:f.x+.55,minY:m+.25,maxY:m+2.1,minZ:f.z-.55,maxZ:f.z+.55})}else if(_.type==="bed"){const f=_.anchorPos;h("bed",_.id,"[E] 钻入床底躲藏",`${_.name} · 低姿隐蔽`,!0,_.mesh,{minX:f.x-1.38,maxX:f.x+1.38,minY:m+.05,maxY:m+1.15,minZ:f.z-1.28,maxZ:f.z+1.28})}}}const u=n.hasEmptySlot();for(const _ of n.getWorldItems()){if(!n.isItemPickable(_,e.drawers)||Math.abs(_.position.y-a.y)>2.25)continue;const m=Rn[_.itemId],f=_.position;h("item",_.uid,`[E] 拾取 ${m.name}`,u?m.shortDesc:"背包已满（按 G 丢弃当前物品）",u,_.mesh,{minX:f.x-.18,maxX:f.x+.18,minY:f.y-.04,maxY:f.y+.24,minZ:f.z-.18,maxZ:f.z+.18})}for(const _ of e.drawers){const m=pt(_.openProgress,0,1),f=_.closedPos.x+_.openOffset.x*m,v=_.closedPos.y+_.openOffset.y*m,b=_.closedPos.z+_.openOffset.z*m;Math.abs(v-a.y)>2.15||h("drawer",_.id,_.isOpen?"[E] 关上抽屉":"[E] 拉开抽屉",_.name,!0,_.mesh,{minX:f-.34,maxX:f+.34,minY:v-.2,maxY:v+.22,minZ:b-.34,maxZ:b+.34})}for(const _ of e.doors){const m=$i[_.floor];Math.abs(m-t.position.y)>2.2||h("door",_.id,_.isOpen?"[E] 关上房门":"[E] 推开房门",_.name,!0,_.mesh,Yg(_),_)}if(!this.crateOpened){const _=$i[2];if(Math.abs(_-t.position.y)<=2.2){const m=e.crateRig.position,f=m.y-_<.25?m.y:_,v=n.hasItem("crowbar");h("crate","sealed_crate_2f",v?"[E] 用撬棍撬开木箱":"[E] 封死的木箱",v?"撬开木箱会发出巨大声响，注意巡逻者":"需要【撬棍】才能撬开（1F 厨房/储藏室）",v,e.crateRig.group,{minX:m.x-.52,maxX:m.x+.52,minY:f+.05,maxY:f+.98,minZ:m.z-.52,maxZ:m.z+.52})}}const d=$i[3];if(Math.abs(d-t.position.y)<=2.2){const _=e.breakerRig.position,m=_.y-d>=.5?_.y:d+1.45,f=n.hasItem("fuse");let v,b,x;!this.fuseInstalled&&f?(v="[E] 安装保险丝",b="装入后拉下配电闸即可升起 1F 防盗铁闸",x=!0):this.fuseInstalled?this.locks.shutterOpen?(v="[已通电] 1F 防盗铁闸已升起",b="配电箱电力已恢复",x=!1):(v="[E] 拉下配电闸（升起 1F 铁闸）",b="通电巨响会惊动整栋老宅的巡逻者！",x=!0):(v="[E] 3F 配电箱（缺保险丝）",b="需要在 2F 寻找【保险丝】",x=!1),h("breaker","breaker_box_3f",v,b,x,e.breakerRig.group,{minX:_.x-.36,maxX:_.x+.36,minY:m-.42,maxY:m+.42,minZ:_.z-.36,maxZ:_.z+.36})}const p=$i[1];if(Math.abs(p-t.position.y)<=2.2&&!this.exitOpened){const _=e.exitRig.position,m=this.buildRemainingLocksSublabel(),f=n.hasItem("bolt_cutters"),v=n.hasItem("exit_key"),b=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked;let x,E,y;!this.locks.chainCut&&f?(x="[E] 用断线钳剪断铁链",E=m,y=!0):!this.locks.mainUnlocked&&v?(x="[E] 用大门钥匙解开主锁",E=m,y=!0):b?(x="[E] 推开大门逃生！",E="三道门锁已全部解除，立刻逃离老宅！",y=!0):(x="[大门已上锁]",E=m,y=!1),h("exit","main_exit_1f",x,E,y,e.exitRig.group,{minX:_.x-.95,maxX:_.x+.95,minY:p+.2,maxY:p+2.4,minZ:_.z-.28,maxZ:_.z+.28})}if(c.length===0)return this.clearHighlight(n),null;c.sort((_,m)=>m.score-_.score);const g=c[0].target;return this.applyTargetHighlight(g,e,n),g}interact(t,e,n,i,o){if(!t)return{handled:!1};const r=(l,c,h,u)=>{const d={type:l,position:{x:c.x,y:c.y,z:c.z},floor:h,radius:u,timestamp:rc()};return o.emitSound(d),d},a=(l,c)=>{o.onToast?.(l,c)};switch(t.kind){case"wardrobe":case"bed":{const l=n.hideSpots.find(p=>p.id===t.id&&(p.type==="wardrobe"||p.type==="bed"));if(!l)return{handled:!1};const c=l.type==="bed",h=e.hidingType===l.type;if(o.onToggleWardrobe?.(l)===!1)return{handled:!1};o.audio?.playWardrobeToggle();const d=c?h?"已爬出床底":"已钻入床底躲藏（按 E 爬出，屏住呼吸）":h?"已走出衣柜":"已躲入衣柜（按 E 走出，切勿发出声响）";return a(d,"info"),{handled:!0,toast:d,tone:"info"}}case"item":{const l=i.getItemByUid(t.id);if(!l||!i.isItemPickable(l,n.drawers))return{handled:!1};const c=i.pickupItem(t.id);if(!c.ok||!c.itemId){const d=c.reason??"背包已满（按 G 丢弃当前物品）";return a(d,"warning"),{handled:!1,toast:d,tone:"warning"}}i.setHighlightedItem(null),o.audio?.playItemPickup();const h=Rn[c.itemId],u=`已拾取【${h.name}】— ${h.shortDesc}`;return a(u,"success"),{handled:!0,toast:u,tone:"success"}}case"drawer":{const l=n.drawers.find(d=>d.id===t.id);if(!l)return{handled:!1};const c=n.toggleDrawer(l.id);o.audio?.playDrawerSlide();const h=r("drawer_slide",l.closedPos,l.floor,mn.drawerSlide),u=c?`拉开了${l.name}`:`关上了${l.name}`;return a(u,"info"),{handled:!0,toast:u,tone:"info",soundEvent:h}}case"door":{const l=n.doors.find(d=>d.id===t.id);if(!l)return{handled:!1};const c=!l.isOpen;n.setDoorOpen(l.id,c),o.audio?.playDoorCreak(t.distance);const h=r("door_creak",l.centerPos,l.floor,mn.doorCreak),u=c?`推开了${l.name}`:`关上了${l.name}`;return a(u,"info"),{handled:!0,toast:u,tone:"info",soundEvent:h}}case"crate":{if(this.crateOpened)return{handled:!1};if(!i.hasItem("crowbar")){const h="封死的木箱需要【撬棍】才能撬开（搜寻 1F 厨房/储藏室）";return a(h,"warning"),{handled:!1,toast:h,tone:"warning"}}i.consumeItem("crowbar"),this.crateOpened=!0,n.setCrateOpened(!0),i.revealCrateItems(),this.clearHighlight(i),o.audio?.playPryCrate();const l=r("pry_crate",n.crateRig.position,2,mn.pryCrate),c="撬开了木箱！里面藏着【大门钥匙】！（巨大声响可能引来巡逻者）";return a(c,"success"),{handled:!0,toast:c,tone:"success",soundEvent:l}}case"breaker":{if(!this.fuseInstalled){if(!i.hasItem("fuse")){const u="3F 配电箱缺少【保险丝】，请先在 2F 搜寻";return a(u,"warning"),{handled:!1,toast:u,tone:"warning"}}i.consumeItem("fuse"),this.fuseInstalled=!0,n.setBreakerState(!0,!1),o.audio?.playBreakerSwitch(!1);const c=r("breaker_switch",n.breakerRig.position,3,mn.unlockDoor),h="已装入【保险丝】！再次按 E 拉下配电闸以升起 1F 防盗铁闸";return a(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:c}}if(!this.locks.shutterOpen){this.locks.shutterOpen=!0,n.setBreakerState(!0,!0),n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playBreakerSwitch(!0);const c=r("breaker_switch",n.breakerRig.position,3,mn.breakerSwitch),h="配电闸已合上！1F 防盗铁闸轰鸣升起！（快躲避巡逻者！）";return a(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:c}}const l="配电箱已通电，1F 防盗铁闸已升起";return a(l,"info"),{handled:!1,toast:l,tone:"info"}}case"exit":{if(this.exitOpened)return{handled:!1};if(!this.locks.chainCut&&i.hasItem("bolt_cutters")){i.consumeItem("bolt_cutters"),this.locks.chainCut=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playCutChain();const c=r("cut_chain",n.exitRig.position,1,mn.cutChain),u=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"剪断了铁链挂锁！所有门锁已解除，再次按 E 推开大门逃生！":"用断线钳剪断了铁链挂锁！（金属断裂声响极大！）";return a(u,"success"),{handled:!0,toast:u,tone:"success",soundEvent:c}}if(!this.locks.mainUnlocked&&i.hasItem("exit_key")){i.consumeItem("exit_key"),this.locks.mainUnlocked=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playUnlockDoor();const c=r("unlock_door",n.exitRig.position,1,mn.unlockDoor),u=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"解开了主大门锁芯！所有门锁已解除，再次按 E 推开大门逃生！":"用大门钥匙解开了主大门锁芯！";return a(u,"success"),{handled:!0,toast:u,tone:"success",soundEvent:c}}if(this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked){this.exitOpened=!0,n.setExitLockVisuals(this.getLocks(),!0),this.clearHighlight(i),o.audio?.playDoorCreak(.5),o.audio?.playEscapeChime();const c=r("door_creak",n.exitRig.position,1,mn.doorCreak),h="大门敞开！你成功逃出了空谷凶宅！";return a(h,"success"),o.onEscaped?.(),{handled:!0,toast:h,tone:"success",soundEvent:c,escaped:!0}}const l=`大门仍被锁死 — ${this.buildRemainingLocksSublabel()}`;return a(l,"warning"),{handled:!1,toast:l,tone:"warning"}}}}dropSelectedItem(t,e,n,i,o){if(t.hidingType==="wardrobe"||t.hidingType==="bed"){const u=t.hidingType==="bed"?"床底空间狭窄，无法丢弃物品，请先按 E 爬出":"衣柜内空间狭窄，无法丢弃物品";return o.onToast?.(u,"warning"),{dropped:null,toast:u}}if(n.getSelectedItem()===null)return{dropped:null};const r=this.computeSafeDropPosition(t,e,i),a=n.dropSelectedItem(r,t.floor);if(!a)return{dropped:null};o.audio?.playItemDrop();const l={type:"item_drop",position:{...a.position},floor:a.floor,radius:mn.itemDrop,timestamp:rc()};o.emitSound(l);const h=`丢弃了【${Rn[a.itemId].name}】（坠落声响引来了巡逻者注意！）`;return o.onToast?.(h,"warning"),{dropped:a,toast:h,soundEvent:l}}reset(t,e,n){this.clearHighlight(e),this.locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1},this.fuseInstalled=!1,this.crateOpened=!1,this.exitOpened=!1,t.resetDynamicWorld(),t.setCrateOpened(!1),t.setBreakerState(!1,!1),t.setExitLockVisuals(this.getLocks(),!1);const i=Gg(t.itemSpawns,n);return this.currentPlacements=i,e.spawnItems(i),e.syncDrawerItems(t.drawers),i}clearHighlight(t){if(t?.setHighlightedItem(null),this.highlightSwaps.length>0){for(const e of this.highlightSwaps){e.mesh.material=e.originalMaterial;for(const n of e.clonedMaterials)n.dispose()}this.highlightSwaps=[]}this.highlightedObject=null}dispose(t){this.clearHighlight(t)}buildRemainingLocksSublabel(){const t=[];return this.locks.shutterOpen||t.push("防盗铁闸(3F配电箱)"),this.locks.chainCut||t.push("铁链挂锁(断线钳)"),this.locks.mainUnlocked||t.push("主门锁芯(大门钥匙)"),t.length>0?`剩余未解：${t.join(" · ")}`:"三道门锁已全部解除"}computeSafeDropPosition(t,e,n){const i=t.position.y+.02,o=Math.hypot(n.x,n.z),r=o>1e-4?n.x/o:-Math.sin(t.yaw),a=o>1e-4?n.z/o:-Math.cos(t.yaw),l=[.68,.44,.24,0];for(const c of l){const h={x:t.position.x+r*c,y:i,z:t.position.z+a*c},u={x:h.x,y:i+.25,z:h.z};if(!e.colliders.some(p=>p.enabled&&Hg(u,p,.12)))return h}return{x:t.position.x,y:i,z:t.position.z}}applyTargetHighlight(t,e,n){if(t.kind==="item"){this.clearHighlight(),n.setHighlightedItem(t.id);return}if(n.setHighlightedItem(null),this.highlightedObject===t.object3D)return;this.clearHighlight();const i=new Set([e.breakerRig.statusLightMat,e.exitRig.shutterLightMat,e.exitRig.lockLightMat]),o=[];t.object3D.traverse(r=>{if(!(r instanceof ct))return;const a=r.material;if(Array.isArray(a)){const l=[],c=[];let h=!1;for(const u of a)if(u instanceof zt&&!i.has(u)){const d=u.clone();d.emissive.lerp(oc,.55),d.emissiveIntensity=Math.max(u.emissiveIntensity+.26,.34),l.push(d),c.push(d),h=!0}else l.push(u);h&&(r.material=l,o.push({mesh:r,originalMaterial:a,clonedMaterials:c}))}else if(a instanceof zt&&!i.has(a)){const l=a.clone();l.emissive.lerp(oc,.55),l.emissiveIntensity=Math.max(a.emissiveIntensity+.26,.34),r.material=l,o.push({mesh:r,originalMaterial:a,clonedMaterials:[l]})}}),this.highlightedObject=t.object3D,this.highlightSwaps=o}}const $g={fuse:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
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
  </svg>`},Es={interact:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  </svg>`},Tn={crest:`<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <path d="M28 4C18 4 11 11.8 11 21.5C11 28.4 14.3 33.4 18.8 36.2L17.6 43.2H38.4L37.2 36.2C41.7 33.4 45 28.4 45 21.5C45 11.8 38 4 28 4Z" stroke="currentColor" stroke-width="2" fill="rgba(16,8,10,0.72)"/>
    <ellipse cx="21.5" cy="22.5" rx="3.8" ry="4.4" fill="#c92a35"/>
    <ellipse cx="34.5" cy="22.5" rx="3.8" ry="4.4" fill="#c92a35"/>
    <path d="M28 27L25.6 32H30.4L28 27Z" fill="currentColor" opacity="0.88"/>
    <path d="M21 39V43M25.5 39V43M30.5 39V43M35 39V43" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
    <path d="M28 45.5C28 45.5 25.2 49.4 25.2 51.3C25.2 52.8 26.5 54 28 54C29.5 54 30.8 52.8 30.8 51.3C30.8 49.4 28 45.5 28 45.5Z" fill="#c92a35"/>
  </svg>`,standard:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M14.8 3.2L16.8 5.2L8.6 13.4L6.2 11L14.8 3.2Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M6.2 11L3.5 16.5L9 13.8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M12.2 5.8L14.2 7.8" stroke="currentColor" stroke-width="1.5"/>
  </svg>`,free:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M10 3.2C8.4 5.2 7.5 6.8 7.5 8.4C7.5 9.8 8.6 10.9 10 10.9C11.4 10.9 12.5 9.8 12.5 8.4C12.5 6.8 11.6 5.2 10 3.2Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <rect x="6.2" y="11" width="7.6" height="5.2" rx="1.4" stroke="currentColor" stroke-width="1.5"/>
    <path d="M5 16.5H15" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,guide:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.5 4.5C3.5 3.9 4 3.5 4.6 3.5H8.5C9.4 3.5 10 4.1 10 5V16C10 15.2 9.3 14.6 8.4 14.6H4.6C4 14.6 3.5 14.2 3.5 13.6V4.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M16.5 4.5C16.5 3.9 16 3.5 15.4 3.5H11.5C10.6 3.5 10 4.1 10 5V16C10 15.2 10.7 14.6 11.6 14.6H15.4C16 14.6 16.5 14.2 16.5 13.6V4.5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
  </svg>`,playKey:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="7" cy="10" r="3.4" stroke="currentColor" stroke-width="1.8"/>
    <path d="M10.4 10H17.2M14.4 10V13M16.6 10V12.2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
  </svg>`,touch:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="5.2" y="2.5" width="9.6" height="15" rx="2" stroke="currentColor" stroke-width="1.5"/>
    <circle cx="10" cy="14.6" r="1" fill="currentColor"/>
    <path d="M8 5.2H12" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
  </svg>`,soundOn:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.8 8H6.8L10.8 4.6V15.4L6.8 12H3.8V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M13.5 7.2C14.7 8.4 14.7 11.6 13.5 12.8M15.6 5.2C17.8 7.5 17.8 12.5 15.6 14.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,soundOff:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <path d="M3.8 8H6.8L10.8 4.6V15.4L6.8 12H3.8V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
    <path d="M13.5 7.5L17.2 12.5M17.2 7.5L13.5 12.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`};function Kg(){if(typeof window>"u")return!1;const s=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t=typeof navigator<"u"&&typeof navigator.maxTouchPoints=="number"?navigator.maxTouchPoints:0;return s||t>0}function jg(s){if(!s)return"交互";switch(s.kind){case"item":return"拾取";case"door":return s.label.includes("关")?"关门":"开门";case"drawer":return"抽屉";case"wardrobe":return s.label.includes("走出")?"走出":"躲藏";case"bed":return s.label.includes("爬出")?"爬出":"躲藏";case"crate":return"撬箱";case"breaker":return"配电";case"exit":return s.label.includes("逃生")||s.label.includes("推开")?"逃生":"解锁"}}function ac(s){const t=Number.isFinite(s)?Math.max(0,Math.floor(s)):0,e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function Jg(s){return`#${Rn[s].color.toString(16).padStart(6,"0")}`}function Qg(s,t){const e=`${t}F `;return s.startsWith(e)?s.slice(e.length).trim():s}class t_{container;callbacks;abortController=new AbortController;root;dangerVignette;wardrobeOverlay;underHideOverlay;jumpScareOverlay;menuScreen;hudLayer;pauseScreen;deathScreen;winScreen;floorBadge;modeBadge;roomLabel;locksCount;lockShutterRow;lockShutterNote;lockChainRow;lockChainNote;lockMainRow;lockMainNote;pointerPill;toastEl;crosshairEl;interactPrompt;interactLabel;interactSublabel;staminaFill;staminaWrap;postureBadge;flashlightBadge;noiseIndicator;noiseBars;selectedHintWrap;selectedDesc;dropHint;slots;btnModeStandard;btnModeFree;btnStart;btnStartLabel;menuModeHint;menuTopModeChip;btnMenuGuideTop;btnMenuGuide;btnMenuMute;btnMenuTouch;btnMenuTouchLabel;menuGuideModal;btnGuideClose;lastMenuMuted=null;pauseSubEl;sensitivitySlider;sensitivityValue;muteButton;touchToggleButton;modeSwitchPauseButton;touchLayer;touchLookZone;touchJoystick;touchJoystickKnob;btnTouchPause;btnTouchInteract;touchInteractLabel;btnTouchSprint;btnTouchCrouch;btnTouchFlashlight;btnTouchDrop;deathTimeVal;deathLocksVal;deathSpottedVal;winTitleEl;winDescEl;winTimeVal;winSpottedVal;winLocksVal;btnRestartWin;btnTryStandardWin;currentPhase=null;selectedMenuMode="standard";currentMode="standard";toastTimer=null;jumpScareTimer=null;manualJumpScareActive=!1;sliderDragging=!1;touchMode=!1;currentSensitivity=1;joyPointerId=null;lookPointerId=null;lookLastX=0;lookLastY=0;touchSprintActive=!1;lastIsHiding=!1;lastIsWardrobeHiding=!1;lastIsCrouching=!1;lastPointerLocked=!1;touchClickTimers=new Set;constructor(t,e){this.container=t,this.callbacks=e,this.root=document.createElement("div"),this.root.className="hm-ui-root",this.root.innerHTML=this.buildMarkup(),this.container.replaceChildren(this.root),this.dangerVignette=this.mustQuery(".hm-danger-vignette"),this.wardrobeOverlay=this.mustQuery(".hm-wardrobe-overlay"),this.underHideOverlay=this.mustQuery(".hm-underhide-overlay"),this.jumpScareOverlay=this.mustQuery(".hm-jumpscare-overlay"),this.menuScreen=this.mustQuery(".hm-screen-menu"),this.hudLayer=this.mustQuery(".hm-hud"),this.pauseScreen=this.mustQuery(".hm-screen-pause"),this.deathScreen=this.mustQuery(".hm-screen-dead"),this.winScreen=this.mustQuery(".hm-screen-escaped"),this.floorBadge=this.mustQuery('[data-hm="floor-badge"]'),this.modeBadge=this.mustQuery('[data-hm="mode-badge"]'),this.roomLabel=this.mustQuery('[data-hm="room-label"]'),this.locksCount=this.mustQuery('[data-hm="locks-count"]'),this.lockShutterRow=this.mustQuery('[data-hm="lock-shutter"]'),this.lockShutterNote=this.mustQuery('[data-hm="lock-shutter-note"]'),this.lockChainRow=this.mustQuery('[data-hm="lock-chain"]'),this.lockChainNote=this.mustQuery('[data-hm="lock-chain-note"]'),this.lockMainRow=this.mustQuery('[data-hm="lock-main"]'),this.lockMainNote=this.mustQuery('[data-hm="lock-main-note"]'),this.pointerPill=this.mustQuery(".hm-pointer-pill"),this.toastEl=this.mustQuery(".hm-toast"),this.crosshairEl=this.mustQuery(".hm-crosshair"),this.interactPrompt=this.mustQuery(".hm-interact-prompt"),this.interactLabel=this.mustQuery('[data-hm="interact-label"]'),this.interactSublabel=this.mustQuery('[data-hm="interact-sublabel"]'),this.staminaWrap=this.mustQuery(".hm-stamina-wrap"),this.staminaFill=this.mustQuery('[data-hm="stamina-fill"]'),this.postureBadge=this.mustQuery('[data-hm="posture-badge"]'),this.flashlightBadge=this.mustQuery('[data-hm="flashlight-badge"]'),this.noiseIndicator=this.mustQuery('[data-hm="noise-indicator"]'),this.noiseBars=Array.from(this.noiseIndicator.querySelectorAll(".hm-noise-bar")),this.selectedHintWrap=this.mustQuery(".hm-selected-hint"),this.selectedDesc=this.mustQuery('[data-hm="selected-desc"]'),this.dropHint=this.mustQuery('[data-hm="drop-hint"]');const n=Array.from(this.root.querySelectorAll(".hm-inv-slot")),i=o=>{const r=n[o];return{button:r,icon:r.querySelector(".hm-slot-icon"),name:r.querySelector(".hm-slot-name"),renderedItem:void 0}};this.slots=[i(0),i(1),i(2)],this.btnModeStandard=this.mustQuery("#btn-mode-standard"),this.btnModeFree=this.mustQuery("#btn-mode-free"),this.btnStart=this.mustQuery("#btn-start"),this.btnStartLabel=this.mustQuery('[data-hm="btn-start-label"]'),this.menuModeHint=this.mustQuery('[data-hm="menu-mode-hint"]'),this.menuTopModeChip=this.mustQuery('[data-hm="menu-top-mode"]'),this.btnMenuGuideTop=this.mustQuery("#btn-menu-guide-top"),this.btnMenuGuide=this.mustQuery("#btn-menu-guide"),this.btnMenuMute=this.mustQuery("#btn-menu-mute"),this.btnMenuTouch=this.mustQuery("#btn-menu-touch"),this.btnMenuTouchLabel=this.mustQuery('[data-hm="menu-touch-label"]'),this.menuGuideModal=this.mustQuery("#menu-guide-modal"),this.btnGuideClose=this.mustQuery("#btn-guide-close"),this.pauseSubEl=this.mustQuery('[data-hm="pause-sub"]'),this.sensitivitySlider=this.mustQuery("#slider-sensitivity"),this.sensitivityValue=this.mustQuery('[data-hm="sensitivity-value"]'),this.muteButton=this.mustQuery("#btn-mute"),this.touchToggleButton=this.mustQuery("#btn-touch-toggle"),this.modeSwitchPauseButton=this.mustQuery("#btn-mode-switch-pause"),this.touchLayer=this.mustQuery("#touch-controls-layer"),this.touchLookZone=this.mustQuery("#touch-look-zone"),this.touchJoystick=this.mustQuery("#touch-joystick"),this.touchJoystickKnob=this.mustQuery("#touch-joystick-knob"),this.btnTouchPause=this.mustQuery("#btn-touch-pause"),this.btnTouchInteract=this.mustQuery("#btn-touch-interact"),this.touchInteractLabel=this.mustQuery('[data-hm="touch-interact-label"]'),this.btnTouchSprint=this.mustQuery("#btn-touch-sprint"),this.btnTouchCrouch=this.mustQuery("#btn-touch-crouch"),this.btnTouchFlashlight=this.mustQuery("#btn-touch-flashlight"),this.btnTouchDrop=this.mustQuery("#btn-touch-drop"),this.deathTimeVal=this.mustQuery('[data-hm="death-time"]'),this.deathLocksVal=this.mustQuery('[data-hm="death-locks"]'),this.deathSpottedVal=this.mustQuery('[data-hm="death-spotted"]'),this.winTitleEl=this.mustQuery('[data-hm="win-title"]'),this.winDescEl=this.mustQuery('[data-hm="win-desc"]'),this.winTimeVal=this.mustQuery('[data-hm="win-time"]'),this.winSpottedVal=this.mustQuery('[data-hm="win-spotted"]'),this.winLocksVal=this.mustQuery('[data-hm="win-locks"]'),this.btnRestartWin=this.mustQuery("#btn-restart-win"),this.btnTryStandardWin=this.mustQuery("#btn-try-standard-win"),this.bindEvents(),this.syncMenuModeSelection(),this.applyPhaseVisibility("menu"),this.setTouchMode(Kg())}setTouchMode(t){const e=!!t;this.touchMode=e,this.root.classList.toggle("is-touch-mode",e),this.syncTouchToggleButton(),this.syncTouchLayerVisibility(),this.pointerPill.classList.toggle("is-visible",this.currentPhase==="playing"&&!this.lastPointerLocked&&!this.touchMode),e||this.resetTouchInputs()}isTouchMode(){return this.touchMode}update(t){this.currentSensitivity=pt(t.sensitivity,.3,2.5),this.lastPointerLocked=t.pointerLocked,this.lastIsHiding=t.isHiding,this.lastIsCrouching=t.isCrouching,this.currentPhase!==t.phase&&(this.applyPhaseVisibility(t.phase),t.phase==="dying"?this.activateJumpScareVisual(!1):(t.phase==="dead"||t.phase==="menu"||t.phase==="escaped")&&this.clearJumpScare());const n=(t.locks.shutterOpen?1:0)+(t.locks.chainCut?1:0)+(t.locks.mainUnlocked?1:0),i=t.phase==="playing",o=i&&t.isHiding&&t.hidingType==="wardrobe",r=i&&t.isHiding&&t.hidingType==="bed",a=i&&t.isHiding&&(t.hidingType==="under_furniture"||t.hidingType==="bed"),l=o||r;this.lastIsWardrobeHiding=l,this.wardrobeOverlay.classList.toggle("is-active",o),this.underHideOverlay.classList.toggle("is-active",a),l&&this.resetJoystick(),this.touchJoystick.classList.toggle("is-disabled",l),this.lastMenuMuted!==t.muted&&(this.lastMenuMuted=t.muted,this.btnMenuMute.innerHTML=t.muted?Tn.soundOff:Tn.soundOn,this.btnMenuMute.classList.toggle("is-muted",t.muted),this.btnMenuMute.setAttribute("aria-pressed",String(t.muted)),this.btnMenuMute.title=t.muted?"已静音（点击开启音效）":"点击静音"),(!i||t.isHiding||t.isCrouching)&&this.touchSprintActive&&this.setTouchSprint(!1),this.currentMode=t.mode;const c=t.mode==="free";if(this.modeBadge.classList.toggle("is-visible",c),i&&!c){const h=t.stalkerFloor!==void 0?Math.abs(t.stalkerFloor-t.floor):0,u=t.stalkerDistance+h*5,d=u<12?pt((12-u)/9.2,0,1):0,p=t.stalkerState==="chase"||t.stalkerState==="attacking",g=p?Math.max(d,.58):d;this.dangerVignette.classList.add("is-active"),this.dangerVignette.classList.toggle("is-chase",p),this.dangerVignette.style.setProperty("--hm-danger",g.toFixed(3))}else this.dangerVignette.classList.remove("is-active","is-chase"),this.dangerVignette.style.setProperty("--hm-danger","0");if(i||t.phase==="paused"){const h=`${t.floor}F`;this.floorBadge.textContent!==h&&(this.floorBadge.textContent=h);const u=Qg(t.roomName,t.floor);this.roomLabel.textContent!==u&&(this.roomLabel.textContent=u);const d=`${n} / 3`;this.locksCount.textContent!==d&&(this.locksCount.textContent=d),this.lockShutterRow.classList.toggle("is-done",t.locks.shutterOpen),this.lockShutterRow.classList.toggle("is-progress",!t.locks.shutterOpen&&t.fuseInstalled);const p=t.locks.shutterOpen?"已升起":t.fuseInstalled?"已装保险丝·待拉闸":"需3F通电";this.lockShutterNote.textContent!==p&&(this.lockShutterNote.textContent=p),this.lockChainRow.classList.toggle("is-done",t.locks.chainCut);const g=t.locks.chainCut?"已剪断":"需断线钳";this.lockChainNote.textContent!==g&&(this.lockChainNote.textContent=g),this.lockMainRow.classList.toggle("is-done",t.locks.mainUnlocked),this.lockMainRow.classList.toggle("is-progress",!t.locks.mainUnlocked&&t.crateOpened);const _=t.locks.mainUnlocked?"已开锁":t.crateOpened?"木箱已撬开":"需大门钥匙";this.lockMainNote.textContent!==_&&(this.lockMainNote.textContent=_),this.pointerPill.classList.toggle("is-visible",i&&!t.pointerLocked&&!this.touchMode);const m=i?t.target:null;if(this.crosshairEl.classList.toggle("has-target",m!==null),this.crosshairEl.classList.toggle("is-blocked",m!==null&&!m.canAct),m){this.interactPrompt.classList.add("is-visible"),this.interactPrompt.classList.toggle("is-blocked",!m.canAct),this.interactLabel.textContent!==m.label&&(this.interactLabel.textContent=m.label);const C=m.sublabel??"";this.interactSublabel.textContent!==C&&(this.interactSublabel.textContent=C),this.interactSublabel.classList.toggle("is-empty",C.length===0)}else this.interactPrompt.classList.remove("is-visible","is-blocked");const f=jg(m);this.touchInteractLabel.textContent!==f&&(this.touchInteractLabel.textContent=f),this.btnTouchInteract.classList.toggle("is-ready",!!m?.canAct),this.btnTouchInteract.classList.toggle("is-blocked",!!(m&&!m.canAct)),this.btnTouchCrouch.classList.toggle("is-active",t.isCrouching),this.btnTouchCrouch.setAttribute("aria-pressed",String(t.isCrouching)),this.btnTouchFlashlight.classList.toggle("is-active",t.flashlightOn),this.btnTouchFlashlight.setAttribute("aria-pressed",String(t.flashlightOn));const v=t.inventory.selectedItem!==null;this.btnTouchDrop.classList.toggle("is-ready",v),this.btnTouchDrop.classList.toggle("is-empty",!v);const b=t.maxStamina>0?pt(t.stamina/t.maxStamina*100,0,100):0;this.staminaFill.style.width=`${b.toFixed(1)}%`,this.staminaWrap.classList.toggle("is-low",b<25),this.staminaWrap.classList.toggle("is-warn",b>=25&&b<45);let x="站立",E="stand";t.isHiding?(x=t.hidingType==="wardrobe"?"躲藏中·衣柜":t.hidingType==="bed"?"躲藏中·床底":"躲藏中·隐蔽处",E="hiding"):t.isCrouching&&(x="蹲伏静音",E="crouch"),this.postureBadge.textContent!==x&&(this.postureBadge.textContent=x),this.postureBadge.dataset.mode!==E&&(this.postureBadge.dataset.mode=E);const y=t.flashlightOn?"[F] 手电: 开":"[F] 手电: 关";this.flashlightBadge.textContent!==y&&(this.flashlightBadge.textContent=y),this.flashlightBadge.classList.toggle("is-on",t.flashlightOn);const P=pt(t.noiseAlertLevel,0,1),w=P>.06;this.noiseIndicator.classList.toggle("is-active",w),this.noiseIndicator.classList.toggle("is-loud",P>.52);const S=[pt(.22+P*.78,.22,1),pt(.28+P*.92,.28,1),pt(.2+P*.72,.2,1)];for(let C=0;C<this.noiseBars.length;C++)this.noiseBars[C].style.transform=`scaleY(${S[C].toFixed(2)})`;for(let C=0;C<3;C++){const L=this.slots[C],D=t.inventory.slots[C],F=t.inventory.selectedIndex===C;if(L.button.classList.toggle("is-selected",F),L.button.classList.toggle("has-item",D!==null),L.renderedItem!==D)if(L.renderedItem=D,D){const z=Rn[D];L.icon.innerHTML=$g[D],L.icon.style.color=Jg(D),L.name.textContent=z.name}else L.icon.innerHTML="",L.icon.style.color="",L.name.textContent="空"}const M=t.inventory.selectedItem;if(M){const C=Rn[M].shortDesc;this.selectedDesc.textContent!==C&&(this.selectedDesc.textContent=C),this.selectedHintWrap.classList.add("is-visible"),this.dropHint.classList.add("is-visible")}else this.selectedHintWrap.classList.remove("is-visible"),this.dropHint.classList.remove("is-visible")}if(t.phase==="paused"){const h=pt(t.sensitivity,.3,2.5);if(!this.sliderDragging){const _=Number.parseFloat(this.sensitivitySlider.value);Math.abs(_-h)>.005&&(this.sensitivitySlider.value=h.toFixed(2))}const u=`${h.toFixed(2)}×`;this.sensitivityValue.textContent!==u&&(this.sensitivityValue.textContent=u);const d=t.muted?"音效：已静音（点击开启）":"音效：已开启（点击静音）";this.muteButton.textContent!==d&&(this.muteButton.textContent=d),this.muteButton.classList.toggle("is-muted",t.muted),this.muteButton.setAttribute("aria-pressed",String(t.muted));const p=c?"自由探索模式（无追猎者），随时可切回标准模式。":"屏住呼吸，黑暗中的脚步尚未远去。";this.pauseSubEl.textContent!==p&&(this.pauseSubEl.textContent=p);const g=c?"切为标准模式（开启追猎者）":"切为自由模式（无追猎者）";this.modeSwitchPauseButton.textContent!==g&&(this.modeSwitchPauseButton.textContent=g),this.modeSwitchPauseButton.classList.toggle("is-free-target",!c),this.syncTouchToggleButton()}if(t.phase==="dead"){const h=ac(t.elapsedSeconds),u=`${n} / 3`,d=`${t.timesSpotted} 次`;this.deathTimeVal.textContent!==h&&(this.deathTimeVal.textContent=h),this.deathLocksVal.textContent!==u&&(this.deathLocksVal.textContent=u),this.deathSpottedVal.textContent!==d&&(this.deathSpottedVal.textContent=d)}if(t.phase==="escaped"){const h=c?"自由探索通关！":"成功逃离空宅！",u=c?"你已摸清三层古宅动线与三道门锁解法，准备好挑战持械追猎者了吗？":"你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。",d=c?"再次自由探索":"再次逃生";this.winTitleEl.textContent!==h&&(this.winTitleEl.textContent=h),this.winDescEl.textContent!==u&&(this.winDescEl.textContent=u),this.btnRestartWin.textContent!==d&&(this.btnRestartWin.textContent=d),this.btnTryStandardWin.classList.toggle("is-visible",c);const p=ac(t.elapsedSeconds),g=c?"无追猎者":`${t.timesSpotted} 次`,_=`${n} / 3`;this.winTimeVal.textContent!==p&&(this.winTimeVal.textContent=p),this.winSpottedVal.textContent!==g&&(this.winSpottedVal.textContent=g),this.winLocksVal.textContent!==_&&(this.winLocksVal.textContent=_)}}showToast(t,e="info"){this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.remove("is-visible"),this.toastEl.offsetWidth,this.toastEl.classList.add("is-visible"),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null},3600)}triggerJumpScare(){this.activateJumpScareVisual(!0)}dispose(){this.resetTouchInputs(),this.abortController.abort(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null);for(const t of this.touchClickTimers)window.clearTimeout(t);this.touchClickTimers.clear(),this.container.replaceChildren()}activateJumpScareVisual(t){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=t,this.jumpScareOverlay.classList.remove("is-active"),this.jumpScareOverlay.offsetWidth,this.jumpScareOverlay.classList.add("is-active"),t&&(this.jumpScareTimer=window.setTimeout(()=>{this.manualJumpScareActive=!1,this.jumpScareTimer=null,this.currentPhase!=="dying"&&this.jumpScareOverlay.classList.remove("is-active")},1150))}clearJumpScare(){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=!1,this.jumpScareOverlay.classList.remove("is-active")}applyPhaseVisibility(t){this.currentPhase=t,this.menuScreen.classList.toggle("is-visible",t==="menu"),t!=="menu"&&this.setGuideModalOpen(!1),this.hudLayer.classList.toggle("is-visible",t==="playing"||t==="paused"),this.hudLayer.classList.toggle("is-dimmed",t==="paused"),this.pauseScreen.classList.toggle("is-visible",t==="paused"),this.deathScreen.classList.toggle("is-visible",t==="dead"),this.winScreen.classList.toggle("is-visible",t==="escaped"),t!=="dying"&&!this.manualJumpScareActive&&this.jumpScareOverlay.classList.remove("is-active"),this.syncTouchLayerVisibility()}setGuideModalOpen(t){this.menuGuideModal.classList.toggle("is-open",t),this.menuGuideModal.setAttribute("aria-hidden",String(!t))}syncTouchToggleButton(){const t=this.touchMode?"触控按键: 开启":"触控按键: 关闭";this.touchToggleButton.textContent!==t&&(this.touchToggleButton.textContent=t),this.touchToggleButton.classList.toggle("is-active",this.touchMode),this.touchToggleButton.setAttribute("aria-pressed",String(this.touchMode));const e=this.touchMode?"触控：开":"触控：关";this.btnMenuTouchLabel.textContent!==e&&(this.btnMenuTouchLabel.textContent=e),this.btnMenuTouch.classList.toggle("is-active",this.touchMode),this.btnMenuTouch.setAttribute("aria-pressed",String(this.touchMode))}syncTouchLayerVisibility(){const t=this.touchMode&&this.currentPhase==="playing";this.touchLayer.classList.toggle("is-visible",t),t||this.resetTouchInputs()}setTouchSprint(t){const e=this.touchSprintActive!==t;this.touchSprintActive=t,this.btnTouchSprint.classList.toggle("is-active",t),this.btnTouchSprint.setAttribute("aria-pressed",String(t)),e&&this.callbacks.onTouchSprint?.(t)}resetJoystick(){const t=this.joyPointerId!==null||this.touchJoystick.classList.contains("is-active");if(this.joyPointerId!==null)try{this.touchJoystick.hasPointerCapture(this.joyPointerId)&&this.touchJoystick.releasePointerCapture(this.joyPointerId)}catch{}this.joyPointerId=null,this.touchJoystick.classList.remove("is-active"),this.touchJoystickKnob.style.transform="translate3d(0px, 0px, 0px)",t&&this.callbacks.onTouchMove?.(0,0)}resetLook(){if(this.lookPointerId!==null)try{this.touchLookZone.hasPointerCapture(this.lookPointerId)&&this.touchLookZone.releasePointerCapture(this.lookPointerId)}catch{}this.lookPointerId=null}resetTouchInputs(){this.resetJoystick(),this.resetLook(),this.setTouchSprint(!1)}updateJoystickFromClientPoint(t,e){const n=this.touchJoystick.getBoundingClientRect(),i=n.left+n.width*.5,o=n.top+n.height*.5,r=n.width>0?Math.max(24,Math.min(46,n.width*.36)):46;let a=t-i,l=e-o;const c=Math.hypot(a,l);if(c>r&&c>1e-4){const g=r/c;a*=g,l*=g}this.touchJoystickKnob.style.transform=`translate3d(${a.toFixed(1)}px, ${l.toFixed(1)}px, 0px)`;let h=a/r,u=l/r;const d=Math.hypot(h,u),p=.12;if(d<p)h=0,u=0;else{const g=pt((d-p)/(1-p),0,1);h=h/d*g,u=u/d*g}this.callbacks.onTouchMove?.(h,-u)}bindTouchAction(t,e){const{signal:n}=this.abortController;let i=!1,o=null;t.addEventListener("pointerdown",r=>{r.stopPropagation(),i=!0,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o)),o=window.setTimeout(()=>{i=!1,o!==null&&(this.touchClickTimers.delete(o),o=null)},420),this.touchClickTimers.add(o),e()},{signal:n}),t.addEventListener("click",r=>{if(r.stopPropagation(),t instanceof HTMLButtonElement&&t.blur(),i){i=!1,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o),o=null);return}e()},{signal:n})}syncMenuModeSelection(){const t=this.selectedMenuMode==="free";this.btnModeStandard.classList.toggle("is-selected",!t),this.btnModeStandard.setAttribute("aria-pressed",String(!t)),this.btnModeFree.classList.toggle("is-selected",t),this.btnModeFree.setAttribute("aria-pressed",String(t)),this.btnStartLabel.textContent="开始游戏",this.btnStart.classList.toggle("is-free-mode",t),this.menuTopModeChip.textContent=t?"自由探索模式":"标准生存模式",this.menuTopModeChip.classList.toggle("is-free",t),this.menuModeHint.textContent=t?"无追猎者干扰 · 安心熟悉路线与三道门锁":"持械追猎者跨层巡逻 · 可藏衣柜与床底",this.callbacks.onMenuModeChange?.(this.selectedMenuMode)}bindEvents(){const{signal:t}=this.abortController,e=this.mustQuery("#btn-resume"),n=this.mustQuery("#btn-restart-pause"),i=this.mustQuery("#btn-restart-death"),o=this.mustQuery("#btn-try-free-death");this.btnModeStandard.addEventListener("click",()=>{this.btnModeStandard.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection()},{signal:t}),this.btnModeFree.addEventListener("click",()=>{this.btnModeFree.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection()},{signal:t}),this.btnStart.addEventListener("click",()=>{this.btnStart.blur(),this.setGuideModalOpen(!1),this.callbacks.onStartGame(this.selectedMenuMode)},{signal:t});const r=h=>{h.blur(),this.setGuideModalOpen(!0)};this.btnMenuGuideTop.addEventListener("click",()=>r(this.btnMenuGuideTop),{signal:t}),this.btnMenuGuide.addEventListener("click",()=>r(this.btnMenuGuide),{signal:t}),this.btnGuideClose.addEventListener("click",()=>{this.btnGuideClose.blur(),this.setGuideModalOpen(!1)},{signal:t}),this.menuGuideModal.addEventListener("click",h=>{h.target===this.menuGuideModal&&this.setGuideModalOpen(!1)},{signal:t}),window.addEventListener("keydown",h=>{h.code==="Escape"&&this.menuGuideModal.classList.contains("is-open")&&this.setGuideModalOpen(!1)},{signal:t}),this.btnMenuMute.addEventListener("click",()=>{this.btnMenuMute.blur(),this.callbacks.onToggleMute()},{signal:t}),this.btnMenuTouch.addEventListener("click",()=>{this.btnMenuTouch.blur(),this.setTouchMode(!this.touchMode)},{signal:t}),this.modeSwitchPauseButton.addEventListener("click",()=>{this.modeSwitchPauseButton.blur();const h=this.currentMode==="free"?"standard":"free";this.selectedMenuMode=h,this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.(h)},{signal:t}),o.addEventListener("click",()=>{o.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("free")},{signal:t}),this.btnTryStandardWin.addEventListener("click",()=>{this.btnTryStandardWin.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("standard")},{signal:t}),e.addEventListener("click",()=>{e.blur(),this.callbacks.onResumeGame()},{signal:t});const a=h=>{h.addEventListener("click",()=>{h.blur(),this.callbacks.onRestartGame()},{signal:t})};a(n),a(i),a(this.btnRestartWin),this.muteButton.addEventListener("click",()=>{this.muteButton.blur(),this.callbacks.onToggleMute()},{signal:t}),this.touchToggleButton.addEventListener("click",()=>{this.touchToggleButton.blur(),this.setTouchMode(!this.touchMode)},{signal:t}),this.sensitivitySlider.addEventListener("pointerdown",()=>{this.sliderDragging=!0},{signal:t}),window.addEventListener("pointerup",()=>{this.sliderDragging=!1},{signal:t}),this.sensitivitySlider.addEventListener("input",()=>{const h=Number.parseFloat(this.sensitivitySlider.value),u=pt(Number.isFinite(h)?h:1,.3,2.5);this.currentSensitivity=u,this.sensitivityValue.textContent=`${u.toFixed(2)}×`,this.callbacks.onSensitivityChange(u)},{signal:t});for(let h=0;h<3;h++){const u=h,d=this.slots[u].button;this.bindTouchAction(d,()=>{this.callbacks.onSelectSlot(u)})}this.bindTouchAction(this.interactPrompt,()=>{this.touchMode&&this.currentPhase==="playing"&&this.interactPrompt.classList.contains("is-visible")&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchPause,()=>{this.currentPhase==="playing"&&(this.resetTouchInputs(),this.callbacks.onPauseGame?.())}),this.bindTouchAction(this.btnTouchInteract,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchSprint,()=>{if(this.currentPhase==="playing"){if(this.lastIsHiding||this.lastIsCrouching){this.setTouchSprint(!1);return}this.setTouchSprint(!this.touchSprintActive)}}),this.bindTouchAction(this.btnTouchCrouch,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchCrouch?.()}),this.bindTouchAction(this.btnTouchFlashlight,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchFlashlight?.()}),this.bindTouchAction(this.btnTouchDrop,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchDrop?.()}),this.touchJoystick.addEventListener("pointerdown",h=>{if(h.stopPropagation(),h.preventDefault(),!(this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding)&&this.joyPointerId===null){this.joyPointerId=h.pointerId,this.touchJoystick.classList.add("is-active");try{this.touchJoystick.setPointerCapture(h.pointerId)}catch{}this.updateJoystickFromClientPoint(h.clientX,h.clientY)}},{signal:t}),this.touchJoystick.addEventListener("pointermove",h=>{if(h.pointerId===this.joyPointerId){if(h.stopPropagation(),this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding){this.resetJoystick();return}this.updateJoystickFromClientPoint(h.clientX,h.clientY)}},{signal:t});const l=h=>{h.pointerId===this.joyPointerId&&(h.stopPropagation(),this.resetJoystick())};this.touchJoystick.addEventListener("pointerup",l,{signal:t}),this.touchJoystick.addEventListener("pointercancel",l,{signal:t}),this.touchJoystick.addEventListener("lostpointercapture",l,{signal:t}),this.touchLookZone.addEventListener("pointerdown",h=>{if(!(this.currentPhase!=="playing"||!this.touchMode)&&this.lookPointerId===null){h.preventDefault(),this.lookPointerId=h.pointerId,this.lookLastX=h.clientX,this.lookLastY=h.clientY;try{this.touchLookZone.setPointerCapture(h.pointerId)}catch{}}},{signal:t}),this.touchLookZone.addEventListener("pointermove",h=>{if(h.pointerId!==this.lookPointerId)return;if(this.currentPhase!=="playing"||!this.touchMode){this.resetLook();return}const u=pt(h.clientX-this.lookLastX,-80,80),d=pt(h.clientY-this.lookLastY,-80,80);this.lookLastX=h.clientX,this.lookLastY=h.clientY,(u!==0||d!==0)&&this.callbacks.onTouchLook?.(-u*.0052*this.currentSensitivity,-d*.0046*this.currentSensitivity)},{signal:t});const c=h=>{h.pointerId===this.lookPointerId&&this.resetLook()};this.touchLookZone.addEventListener("pointerup",c,{signal:t}),this.touchLookZone.addEventListener("pointercancel",c,{signal:t}),this.touchLookZone.addEventListener("lostpointercapture",c,{signal:t}),window.addEventListener("blur",()=>{this.resetTouchInputs()},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetTouchInputs()},{signal:t})}mustQuery(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}buildMarkup(){return`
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
              <span class="hm-touch-btn-icon">${Es.interact}</span>
              <span class="hm-touch-btn-label" data-hm="touch-interact-label">交互</span>
            </button>

            <button
              id="btn-touch-sprint"
              type="button"
              class="hm-touch-btn hm-touch-sprint"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Es.sprint}</span>
              <span class="hm-touch-btn-label">奔跑</span>
            </button>

            <button
              id="btn-touch-crouch"
              type="button"
              class="hm-touch-btn hm-touch-crouch"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Es.crouch}</span>
              <span class="hm-touch-btn-label">蹲伏</span>
            </button>

            <button
              id="btn-touch-flashlight"
              type="button"
              class="hm-touch-btn hm-touch-flashlight is-active"
              aria-pressed="true"
            >
              <span class="hm-touch-btn-icon">${Es.flashlight}</span>
              <span class="hm-touch-btn-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${Es.drop}</span>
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

      <!-- Title / Start Screen (Frameless Live-3D Horror Lobby) -->
      <section class="hm-overlay hm-screen-menu" aria-label="开始界面">
        <header class="hm-lobby-topbar">
          <div class="hm-lobby-pill">
            <span class="hm-lobby-dot" aria-hidden="true"></span>
            <span>三层阴暗古宅 · 潜行逃生</span>
          </div>

          <div class="hm-lobby-tools">
            <span class="hm-lobby-mode-chip" data-hm="menu-top-mode">标准生存模式</span>
            <button
              id="btn-menu-guide-top"
              type="button"
              class="hm-lobby-icon-btn"
              title="逃生说明与操作"
              aria-label="打开逃生说明"
            >
              ${Tn.guide}
            </button>
            <button
              id="btn-menu-mute"
              type="button"
              class="hm-lobby-icon-btn"
              title="点击静音"
              aria-label="切换音效开关"
              aria-pressed="false"
            >
              ${Tn.soundOn}
            </button>
          </div>
        </header>

        <div class="hm-lobby-hero">
          <div class="hm-hero-title-row">
            <span class="hm-hero-crest" aria-hidden="true">${Tn.crest}</span>
            <h1 class="hm-hero-title" data-text="HOLLOW MANOR">HOLLOW MANOR</h1>
          </div>
          <div class="hm-hero-divider" aria-hidden="true">
            <span class="hm-hero-line"></span>
            <span class="hm-hero-blood-drop"></span>
            <span class="hm-hero-line"></span>
          </div>
          <div class="hm-hero-subtitle">空 宅 逃 生</div>
        </div>

        <div class="hm-lobby-dock">
          <div class="hm-lobby-mode-capsule" role="group" aria-label="选择游戏模式">
            <button
              id="btn-mode-standard"
              type="button"
              class="hm-capsule-tab is-selected"
              aria-pressed="true"
            >
              <span class="hm-tab-icon">${Tn.standard}</span>
              <span>标准模式 · 追猎者</span>
            </button>
            <button
              id="btn-mode-free"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-free"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${Tn.free}</span>
              <span>自由模式 · 无追猎者</span>
            </button>
          </div>

          <div class="hm-lobby-info-row">
            <span class="hm-lobby-info-pill">逃生三锁：防盗铁闸 · 铁链挂锁 · 主门锁芯</span>
            <span class="hm-lobby-info-pill hm-lobby-info-hint" data-hm="menu-mode-hint">
              持械追猎者跨层巡逻 · 可藏衣柜与床底
            </span>
          </div>

          <div class="hm-lobby-action-row">
            <button id="btn-menu-guide" type="button" class="hm-lobby-side-btn">
              <span class="hm-side-icon">${Tn.guide}</span>
              <span>逃生说明</span>
            </button>
            <button id="btn-start" type="button" class="hm-lobby-start-btn">
              <span data-hm="btn-start-label">开始游戏</span>
              <span class="hm-start-icon">${Tn.playKey}</span>
            </button>
            <button
              id="btn-menu-touch"
              type="button"
              class="hm-lobby-side-btn"
              aria-pressed="false"
            >
              <span class="hm-side-icon">${Tn.touch}</span>
              <span data-hm="menu-touch-label">触控：关</span>
            </button>
          </div>
        </div>

        <!-- Dismissible Survival Guide Modal -->
        <div
          id="menu-guide-modal"
          class="hm-guide-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="guide-modal-title"
          aria-hidden="true"
        >
          <div class="hm-guide-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">SURVIVAL MANUAL</div>
                <h2 id="guide-modal-title" class="hm-guide-title">空宅逃生指南</h2>
              </div>
              <button
                id="btn-guide-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭说明"
              >
                ✕
              </button>
            </div>

            <p class="hm-guide-intro">
              楼上木地板正吱呀作响——在提刀追猎者循声而来之前，破解一楼大门的三重封锁，逃出生天。支持键鼠与移动端双摇杆触控。
            </p>

            <div class="hm-briefing-grid">
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">逃生三锁</h3>
                <ol class="hm-objective-list">
                  <li><strong>3F 配电箱升铁闸</strong><span>搜寻 2F 保险丝合闸通电，升起一楼防盗铁闸</span></li>
                  <li><strong>3F 断线钳剪铁链</strong><span>在阁楼寻获断线钳，剪断大门上的铁链挂锁</span></li>
                  <li><strong>1F 撬棍开 2F 木箱取钥匙</strong><span>撬开二楼书房封死木箱，取大门钥匙开锁</span></li>
                </ol>
              </div>
              <div class="hm-briefing-box">
                <h3 class="hm-briefing-heading">生存操作</h3>
                <div class="hm-controls-list">
                  <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                  <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行 / 钻桌底</span></div>
                  <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 进出衣柜与钻床底</span></div>
                  <div class="hm-ctrl-row"><kbd>1 - 3</kbd><span>切换随身物品</span></div>
                  <div class="hm-ctrl-row"><kbd>G</kbd><span>丢弃物品制造声响引怪</span></div>
                  <div class="hm-ctrl-row"><kbd>Esc</kbd><span>暂停与模式切换</span></div>
                </div>
              </div>
            </div>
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
    `}}function e_(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ke;let c=0;for(let h=0;h<s.length;++h){const u=s[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<s.length;++d){const p=s[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=s[d].attributes.position.count}l.setIndex(u)}for(const h in o){const u=lc(o[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in r){const u=r[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let _=0;_<r[h].length;++_)p.push(r[h][_][d]);const g=lc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function lc(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new Je(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const _=h.getComponent(d,g);a.setComponent(d+u,g,_)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const n_=.24,Ee=n_/2,on=1.7,pn=2.55;function i_(){return[{id:"slab_1f_main",floor:1,minX:-12,maxX:12,minZ:-10,maxZ:10,y:0},{id:"slab_2f_west",floor:2,minX:-12,maxX:5,minZ:-10,maxZ:10,y:4},{id:"slab_2f_east",floor:2,minX:8,maxX:12,minZ:-10,maxZ:10,y:4},{id:"slab_2f_stair_north",floor:2,minX:5,maxX:8,minZ:-10,maxZ:-7,y:4},{id:"slab_2f_stair_south",floor:2,minX:5,maxX:8,minZ:1.5,maxZ:10,y:4},{id:"slab_3f_west",floor:3,minX:-12,maxX:-8,minZ:-10,maxZ:10,y:8},{id:"slab_3f_east",floor:3,minX:-5,maxX:12,minZ:-10,maxZ:10,y:8},{id:"slab_3f_stair_north",floor:3,minX:-8,maxX:-5,minZ:-10,maxZ:-7.5,y:8},{id:"slab_3f_stair_south",floor:3,minX:-8,maxX:-5,minZ:1,maxZ:10,y:8}]}function s_(){return[{id:"slope_1f_to_2f",fromFloor:1,toFloor:2,minX:5,maxX:8,minZ:-7,maxZ:1,axis:"z",startCoord:1,endCoord:-7,startY:0,endY:4},{id:"slope_2f_to_3f",fromFloor:2,toFloor:3,minX:-8,maxX:-5,minZ:-7,maxZ:1,axis:"z",startCoord:-7,endCoord:1,startY:4,endY:8}]}function o_(){const s=(on-.02)/2,t=on-.02,e=pn-.02,n=.08;return[{id:"door_1f_kitchen_lobby",name:"1F 厨房大门",floor:1,room:"1F 厨房",hingePos:{x:-4,y:0,z:6-s},centerPos:{x:-4,y:1.25,z:6},colliderId:"col_door_1f_kitchen_lobby",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_1f_kitchen_storage",name:"1F 储藏室门",floor:1,room:"1F 储藏室",hingePos:{x:-8-s,y:0,z:-2},centerPos:{x:-8,y:1.25,z:-2},colliderId:"col_door_1f_kitchen_storage",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_1f_storage_north",name:"1F 北回廊侧门",floor:1,room:"1F 储藏室",hingePos:{x:-4,y:0,z:-6-s},centerPos:{x:-4,y:1.25,z:-6},colliderId:"col_door_1f_storage_north",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bedroom_west",name:"2F 卧室西门",floor:2,room:"2F 主卧室",hingePos:{x:-10-s,y:4,z:1},centerPos:{x:-10,y:5.25,z:1},colliderId:"col_door_2f_bedroom_west",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bedroom_hall",name:"2F 卧室厅门",floor:2,room:"2F 主卧室",hingePos:{x:-4,y:4,z:5.5-s},centerPos:{x:-4,y:5.25,z:5.5},colliderId:"col_door_2f_bedroom_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_study_hall",name:"2F 书房大门",floor:2,room:"2F 书房",hingePos:{x:4,y:4,z:6-s},centerPos:{x:4,y:5.25,z:6},colliderId:"col_door_2f_study_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bath_study",name:"2F 浴室书房连门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:2},centerPos:{x:10,y:5.25,z:2},colliderId:"col_door_2f_bath_study",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bath_north",name:"2F 浴室北门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:-5},centerPos:{x:10,y:5.25,z:-5},colliderId:"col_door_2f_bath_north",closedYaw:0,openYaw:1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_3f_elec_west",name:"3F 配电室西门",floor:3,room:"3F 配电室",hingePos:{x:3,y:8,z:-4.5-s},centerPos:{x:3,y:9.25,z:-4.5},colliderId:"col_door_3f_elec_west",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_3f_elec_south",name:"3F 配电室南门",floor:3,room:"3F 配电室",hingePos:{x:7.5-s,y:8,z:1},centerPos:{x:7.5,y:9.25,z:1},colliderId:"col_door_3f_elec_south",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"}]}function r_(){return[{id:"drawer_2f_bedroom_dresser",name:"卧室五斗柜抽屉",floor:2,room:"2F 主卧室",cabinetBox:{minX:-6.15,maxX:-4.65,minY:4,maxY:5.05,minZ:8.8,maxZ:9.8},drawerSize:{width:1.24,height:.24,depth:.72},closedPos:{x:-5.4,y:4.82,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:-5.4,y:4.79,z:9.2},itemAnchorOpen:{x:-5.4,y:4.79,z:8.68}},{id:"drawer_2f_study_desk",name:"书房书桌抽屉",floor:2,room:"2F 书房",cabinetBox:{minX:5.3,maxX:7.1,minY:4,maxY:4.98,minZ:8.8,maxZ:9.8},drawerSize:{width:1.12,height:.22,depth:.72},closedPos:{x:6.2,y:4.76,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:6.2,y:4.74,z:9.2},itemAnchorOpen:{x:6.2,y:4.74,z:8.68}}]}function a_(){return[{id:"hide_1f_wardrobe_hall",name:"1F 大厅木衣柜",type:"wardrobe",floor:1,room:"1F 中央大厅",anchorPos:{x:3.85,y:1.15,z:-1.5},insidePos:{x:4.25,y:0,z:-1.5},lookYaw:Math.PI/2,exitPos:{x:3.1,y:0,z:-1.5},wardrobeCenter:{x:4.35,y:0,z:-1.5},wardrobeRotY:-Math.PI/2},{id:"hide_1f_wardrobe_storage",name:"1F 储藏室旧衣柜",type:"wardrobe",floor:1,room:"1F 储藏室",anchorPos:{x:-10.77,y:1.15,z:-6},insidePos:{x:-11.15,y:0,z:-6},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:0,z:-6},wardrobeCenter:{x:-11.27,y:0,z:-6},wardrobeRotY:Math.PI/2},{id:"hide_1f_table_kitchen",name:"1F 厨房重木餐桌下",type:"under_furniture",floor:1,room:"1F 厨房",anchorPos:{x:-8,y:.65,z:4.5},insidePos:{x:-8,y:0,z:4.5},lookYaw:0,exitPos:{x:-5.6,y:0,z:4.5},zone:{minX:-9.3,maxX:-6.7,minZ:3.7,maxZ:5.3},furnitureBox:{minX:-9.5,maxX:-6.5,minY:1.15,maxY:1.42,minZ:3.5,maxZ:5.5}},{id:"hide_2f_bed_bedroom",name:"2F 主卧室古木床",type:"bed",floor:2,room:"2F 主卧室",anchorPos:{x:-8.5,y:4.55,z:7.7},insidePos:{x:-8.5,y:4.26,z:7.05},lookYaw:0,exitPos:{x:-8.5,y:4,z:5.55},furnitureBox:{minX:-9.85,maxX:-7.15,minY:4.46,maxY:4.86,minZ:6.45,maxZ:8.95}},{id:"hide_2f_wardrobe_bedroom",name:"2F 卧室老衣柜",type:"wardrobe",floor:2,room:"2F 主卧室",anchorPos:{x:-10.77,y:5.15,z:4.2},insidePos:{x:-11.15,y:4,z:4.2},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:4,z:4.2},wardrobeCenter:{x:-11.27,y:4,z:4.2},wardrobeRotY:Math.PI/2},{id:"hide_2f_wardrobe_gallery",name:"2F 回廊立柜",type:"wardrobe",floor:2,room:"2F 中央回廊",anchorPos:{x:0,y:5.15,z:8.78},insidePos:{x:0,y:4,z:9.18},lookYaw:0,exitPos:{x:0,y:4,z:7.7},wardrobeCenter:{x:0,y:4,z:9.28},wardrobeRotY:Math.PI},{id:"hide_3f_wardrobe_junk",name:"3F 阁楼旧木柜",type:"wardrobe",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-10.77,y:9.15,z:-3},insidePos:{x:-11.15,y:8,z:-3},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:8,z:-3},wardrobeCenter:{x:-11.27,y:8,z:-3},wardrobeRotY:Math.PI/2},{id:"hide_3f_table_attic",name:"3F 阁楼长木桌下",type:"under_furniture",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-1,y:8.65,z:6.5},insidePos:{x:-1,y:8,z:6.5},lookYaw:0,exitPos:{x:-1,y:8,z:4.6},zone:{minX:-2.4,maxX:.4,minZ:5.7,maxZ:7.3},furnitureBox:{minX:-2.6,maxX:.6,minY:9.16,maxY:9.45,minZ:5.5,maxZ:7.5}}]}function l_(s){const t=s.find(n=>n.id==="drawer_2f_bedroom_dresser"),e=s.find(n=>n.id==="drawer_2f_study_desk");return[{id:"spawn_crowbar_kitchen_counter",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-10.8,y:.95,z:7.2}},{id:"spawn_crowbar_kitchen_shelf",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-5.2,y:.95,z:8.2}},{id:"spawn_crowbar_storage_crate",floor:1,room:"1F 储藏室",allowedItems:["crowbar"],position:{x:-10.5,y:.95,z:-8.5}},{id:"spawn_fuse_bedroom_dresser",floor:2,room:"2F 主卧室",allowedItems:["fuse"],position:{...t.itemAnchorClosed},drawerId:t.id},{id:"spawn_fuse_study_desk",floor:2,room:"2F 书房",allowedItems:["fuse"],position:{...e.itemAnchorClosed},drawerId:e.id},{id:"spawn_fuse_bath_vanity",floor:2,room:"2F 浴室",allowedItems:["fuse"],position:{x:11.2,y:4.95,z:-1.5}},{id:"spawn_cutters_bench_1",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:4}},{id:"spawn_cutters_bench_2",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:8.2}},{id:"spawn_cutters_shelf",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:5.5,y:8.95,z:8.5}},{id:"spawn_exit_key_crate",floor:2,room:"2F 书房",allowedItems:["exit_key"],position:{x:9.5,y:4.55,z:7.8},requiresCrateOpen:!0}]}function c_(){return[{id:"wp_1f_foyer",floor:1,room:"1F 大门前厅",x:0,y:0,z:6.4,neighbors:["wp_1f_south_west","wp_1f_hall_center","wp_1f_south_stair"]},{id:"wp_1f_south_west",floor:1,room:"1F 大门前厅",x:-2,y:0,z:6,neighbors:["wp_1f_foyer","wp_1f_door_kitchen_lobby","wp_1f_hall_center"]},{id:"wp_1f_south_stair",floor:1,room:"1F 大门前厅",x:5,y:0,z:5.2,neighbors:["wp_1f_foyer","wp_1f_stair_entry","wp_1f_south_east"]},{id:"wp_1f_hall_center",floor:1,room:"1F 中央大厅",x:.5,y:0,z:2.2,neighbors:["wp_1f_foyer","wp_1f_south_west","wp_1f_stair_entry","wp_1f_hall_west","wp_1f_hall_wardrobe"]},{id:"wp_1f_hall_west",floor:1,room:"1F 中央大厅",x:-1.8,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_wardrobe","wp_1f_north_west_hall"]},{id:"wp_1f_hall_wardrobe",floor:1,room:"1F 中央大厅",x:2.2,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_west","wp_1f_north_mid"]},{id:"wp_1f_north_west_hall",floor:1,room:"1F 北回廊",x:-1.8,y:0,z:-6,neighbors:["wp_1f_hall_west","wp_1f_door_storage_north","wp_1f_north_mid"]},{id:"wp_1f_north_mid",floor:1,room:"1F 北回廊",x:1.8,y:0,z:-8.3,neighbors:["wp_1f_north_west_hall","wp_1f_hall_wardrobe","wp_1f_north_east"]},{id:"wp_1f_north_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-8.3,neighbors:["wp_1f_north_mid","wp_1f_east_mid"]},{id:"wp_1f_east_mid",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-2,neighbors:["wp_1f_north_east","wp_1f_south_east"]},{id:"wp_1f_south_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:4.5,neighbors:["wp_1f_east_mid","wp_1f_south_stair","wp_1f_stair_entry"]},{id:"wp_1f_door_kitchen_lobby",floor:1,room:"1F 厨房",x:-4,y:0,z:6,doorId:"door_1f_kitchen_lobby",neighbors:["wp_1f_south_west","wp_1f_kitchen_se"]},{id:"wp_1f_kitchen_se",floor:1,room:"1F 厨房",x:-5.4,y:0,z:6,neighbors:["wp_1f_door_kitchen_lobby","wp_1f_kitchen_ne"]},{id:"wp_1f_kitchen_ne",floor:1,room:"1F 厨房",x:-5.4,y:0,z:1.2,neighbors:["wp_1f_kitchen_se","wp_1f_kitchen_north","wp_1f_kitchen_nw"]},{id:"wp_1f_kitchen_nw",floor:1,room:"1F 厨房",x:-10,y:0,z:1.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_north"]},{id:"wp_1f_kitchen_north",floor:1,room:"1F 厨房",x:-8,y:0,z:.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_nw","wp_1f_door_kitchen_storage"]},{id:"wp_1f_door_kitchen_storage",floor:1,room:"1F 储藏室",x:-8,y:0,z:-2,doorId:"door_1f_kitchen_storage",neighbors:["wp_1f_kitchen_north","wp_1f_storage_south"]},{id:"wp_1f_storage_south",floor:1,room:"1F 储藏室",x:-8,y:0,z:-3.6,neighbors:["wp_1f_door_kitchen_storage","wp_1f_storage_center"]},{id:"wp_1f_storage_center",floor:1,room:"1F 储藏室",x:-8,y:0,z:-6,neighbors:["wp_1f_storage_south","wp_1f_door_storage_north"]},{id:"wp_1f_door_storage_north",floor:1,room:"1F 储藏室",x:-4,y:0,z:-6,doorId:"door_1f_storage_north",neighbors:["wp_1f_storage_center","wp_1f_north_west_hall"]},{id:"wp_1f_stair_entry",floor:1,room:"1F 中央大厅",x:6.5,y:0,z:2.2,neighbors:["wp_1f_hall_center","wp_1f_south_stair","wp_1f_south_east","wp_1f_stair_bot"]},{id:"wp_1f_stair_bot",floor:1,room:"1F-2F 主楼梯",x:6.5,y:0,z:1,isStair:!0,neighbors:["wp_1f_stair_entry","wp_1f_stair_mid"]},{id:"wp_1f_stair_mid",floor:2,room:"1F-2F 主楼梯",x:6.5,y:2,z:-3,isStair:!0,neighbors:["wp_1f_stair_bot","wp_2f_stair_top"]},{id:"wp_2f_stair_top",floor:2,room:"1F-2F 主楼梯",x:6.5,y:4,z:-7,isStair:!0,neighbors:["wp_1f_stair_mid","wp_2f_ne_landing"]},{id:"wp_2f_ne_landing",floor:2,room:"2F 北回廊",x:6.5,y:4,z:-8.5,neighbors:["wp_2f_stair_top","wp_2f_ne_corner","wp_2f_north_center"]},{id:"wp_2f_ne_corner",floor:2,room:"2F 北回廊",x:10,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_ne_bath_approach"]},{id:"wp_2f_ne_bath_approach",floor:2,room:"2F 北回廊",x:10,y:4,z:-6.6,neighbors:["wp_2f_ne_corner","wp_2f_door_bath_north"]},{id:"wp_2f_north_center",floor:2,room:"2F 北回廊",x:1,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_nw_stair_entry","wp_2f_gallery_north"]},{id:"wp_2f_nw_stair_entry",floor:2,room:"2F 北回廊",x:-6.5,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_north_center","wp_2f_nw_corner","wp_2f_stair_bot"]},{id:"wp_2f_nw_corner",floor:2,room:"2F 北回廊",x:-10,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_west_corr_mid"]},{id:"wp_2f_west_corr_mid",floor:2,room:"2F 西走廊",x:-10,y:4,z:-3,neighbors:["wp_2f_nw_corner","wp_2f_west_corr_south"]},{id:"wp_2f_west_corr_south",floor:2,room:"2F 西走廊",x:-10,y:4,z:-.5,neighbors:["wp_2f_west_corr_mid","wp_2f_door_bedroom_west"]},{id:"wp_2f_gallery_north",floor:2,room:"2F 中央回廊",x:1,y:4,z:-5,neighbors:["wp_2f_north_center","wp_2f_gallery_center"]},{id:"wp_2f_gallery_center",floor:2,room:"2F 中央回廊",x:0,y:4,z:-1.5,neighbors:["wp_2f_gallery_north","wp_2f_south_hall_north"]},{id:"wp_2f_south_hall_north",floor:2,room:"2F 中央回廊",x:0,y:4,z:2.8,neighbors:["wp_2f_gallery_center","wp_2f_south_hall_mid","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_mid",floor:2,room:"2F 中央回廊",x:0,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_west",floor:2,room:"2F 中央回廊",x:-2.2,y:4,z:5.5,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_bedroom_hall"]},{id:"wp_2f_south_hall_east",floor:2,room:"2F 中央回廊",x:2.2,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_study_hall"]},{id:"wp_2f_door_bedroom_west",floor:2,room:"2F 主卧室",x:-10,y:4,z:1,doorId:"door_2f_bedroom_west",neighbors:["wp_2f_west_corr_south","wp_2f_bedroom_nw"]},{id:"wp_2f_bedroom_nw",floor:2,room:"2F 主卧室",x:-10,y:4,z:2.5,neighbors:["wp_2f_door_bedroom_west","wp_2f_bedroom_center"]},{id:"wp_2f_bedroom_center",floor:2,room:"2F 主卧室",x:-7.5,y:4,z:4.2,neighbors:["wp_2f_bedroom_nw","wp_2f_bedroom_east"]},{id:"wp_2f_bedroom_east",floor:2,room:"2F 主卧室",x:-5.6,y:4,z:5.5,neighbors:["wp_2f_bedroom_center","wp_2f_door_bedroom_hall"]},{id:"wp_2f_door_bedroom_hall",floor:2,room:"2F 主卧室",x:-4,y:4,z:5.5,doorId:"door_2f_bedroom_hall",neighbors:["wp_2f_bedroom_east","wp_2f_south_hall_west"]},{id:"wp_2f_door_bath_north",floor:2,room:"2F 浴室",x:10,y:4,z:-5,doorId:"door_2f_bath_north",neighbors:["wp_2f_ne_bath_approach","wp_2f_bath_center"]},{id:"wp_2f_bath_center",floor:2,room:"2F 浴室",x:9.95,y:4,z:-1.5,neighbors:["wp_2f_door_bath_north","wp_2f_door_bath_study"]},{id:"wp_2f_door_bath_study",floor:2,room:"2F 浴室",x:10,y:4,z:2,doorId:"door_2f_bath_study",neighbors:["wp_2f_bath_center","wp_2f_study_ne"]},{id:"wp_2f_study_ne",floor:2,room:"2F 书房",x:10,y:4,z:4,neighbors:["wp_2f_door_bath_study","wp_2f_study_center"]},{id:"wp_2f_study_center",floor:2,room:"2F 书房",x:7,y:4,z:6,neighbors:["wp_2f_study_ne","wp_2f_door_study_hall"]},{id:"wp_2f_door_study_hall",floor:2,room:"2F 书房",x:4,y:4,z:6,doorId:"door_2f_study_hall",neighbors:["wp_2f_study_center","wp_2f_south_hall_east"]},{id:"wp_2f_stair_bot",floor:2,room:"2F-3F 阁楼楼梯",x:-6.5,y:4,z:-7,isStair:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_stair_mid"]},{id:"wp_2f_stair_mid",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:6,z:-3,isStair:!0,neighbors:["wp_2f_stair_bot","wp_3f_stair_top"]},{id:"wp_3f_stair_top",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:8,z:1,isStair:!0,neighbors:["wp_2f_stair_mid","wp_3f_sw_landing"]},{id:"wp_3f_sw_landing",floor:3,room:"3F 楼梯平台",x:-6.5,y:8,z:2.8,neighbors:["wp_3f_stair_top","wp_3f_west_south","wp_3f_junk_center","wp_3f_junk_sw"]},{id:"wp_3f_west_south",floor:3,room:"3F 楼梯平台",x:-9.4,y:8,z:2.8,neighbors:["wp_3f_sw_landing","wp_3f_west_mid"]},{id:"wp_3f_west_mid",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-3,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_south","wp_3f_nw_corner"]},{id:"wp_3f_nw_corner",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_mid","wp_3f_north_mid"]},{id:"wp_3f_north_mid",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_nw_corner","wp_3f_junk_north"]},{id:"wp_3f_junk_north",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-4.5,neighbors:["wp_3f_north_mid","wp_3f_junk_center","wp_3f_door_elec_west"]},{id:"wp_3f_junk_center",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:2.8,neighbors:["wp_3f_junk_north","wp_3f_sw_landing","wp_3f_junk_sw","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_sw",floor:3,room:"3F 楼梯平台",x:-4,y:8,z:5.5,neighbors:["wp_3f_sw_landing","wp_3f_junk_center","wp_3f_junk_south_west"]},{id:"wp_3f_junk_south_west",floor:3,room:"3F 阁楼杂物间",x:-4,y:8,z:8.7,neighbors:["wp_3f_junk_sw","wp_3f_junk_south_east"]},{id:"wp_3f_junk_south_east",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:8.7,neighbors:["wp_3f_junk_south_west","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_east_arch",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:5.5,neighbors:["wp_3f_junk_center","wp_3f_junk_south_east","wp_3f_arch_attic"]},{id:"wp_3f_arch_attic",floor:3,room:"3F 阁楼工具区",x:3,y:8,z:5.5,neighbors:["wp_3f_junk_east_arch","wp_3f_attic_west"]},{id:"wp_3f_door_elec_west",floor:3,room:"3F 配电室",x:3,y:8,z:-4.5,doorId:"door_3f_elec_west",neighbors:["wp_3f_junk_north","wp_3f_elec_center"]},{id:"wp_3f_elec_center",floor:3,room:"3F 配电室",x:7.5,y:8,z:-4.5,stalkerSpawnCandidate:!0,neighbors:["wp_3f_door_elec_west","wp_3f_elec_breaker","wp_3f_door_elec_south"]},{id:"wp_3f_elec_breaker",floor:3,room:"3F 配电室",x:7.8,y:8,z:-8,neighbors:["wp_3f_elec_center"]},{id:"wp_3f_door_elec_south",floor:3,room:"3F 配电室",x:7.5,y:8,z:1,doorId:"door_3f_elec_south",neighbors:["wp_3f_elec_center","wp_3f_attic_north"]},{id:"wp_3f_attic_north",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:3.5,neighbors:["wp_3f_door_elec_south","wp_3f_attic_center","wp_3f_attic_west"]},{id:"wp_3f_attic_center",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:5.8,neighbors:["wp_3f_attic_north","wp_3f_attic_west"]},{id:"wp_3f_attic_west",floor:3,room:"3F 阁楼工具区",x:4.6,y:8,z:5.5,neighbors:["wp_3f_arch_attic","wp_3f_attic_north","wp_3f_attic_center"]}]}function rh(){const s=i_(),t=s_(),e=o_(),n=r_(),i=a_(),o=l_(n),r=c_(),a=[],l=[],c=[],h=[],u=(f,v,b,x,E,y,P,w,S)=>{a.push({id:f,minX:v,maxX:b,minY:x,maxY:E,minZ:y,maxZ:P,material:w}),c.push({id:`col_${f}`,minX:v,maxX:b,minY:x,maxY:S??E,minZ:y,maxZ:P,blocksVision:!0,enabled:!0,tag:"wall"})},d=(f,v,b,x,E,y,P,w,S,M)=>{const C=v-Ee,L=v+Ee,D=P-w/2,F=P+w/2;D>b+.02&&u(`${f}_left`,b,D,E,y,C,L,M),x>F+.02&&u(`${f}_right`,F,x,E,y,C,L,M),y>E+S+.02&&u(`${f}_transom`,D,F,E+S,y,C,L,M)},p=(f,v,b,x,E,y,P,w,S,M)=>{const C=v-Ee,L=v+Ee,D=P-w/2,F=P+w/2;D>b+.02&&u(`${f}_north`,C,L,E,y,b,D,M),x>F+.02&&u(`${f}_south`,C,L,E,y,F,x,M),y>E+S+.02&&u(`${f}_transom`,C,L,E+S,y,D,F,M)},g=(f,v,b,x,E,y,P)=>{l.push({id:f,minX:v,maxX:b,minY:x,maxY:E,minZ:y,maxZ:P,material:"darkOak"}),c.push({id:`col_${f}`,minX:v,maxX:b,minY:x,maxY:E,minZ:y,maxZ:P,blocksVision:!1,enabled:!0,tag:"railing"})},_=f=>{h.push(f),f.collider&&c.push({id:`col_${f.id}`,minX:f.minX,maxX:f.maxX,minY:f.minY,maxY:f.maxY,minZ:f.minZ,maxZ:f.maxZ,blocksVision:f.blocksVision,enabled:!0,tag:f.tag??"furniture"})};c.push({id:"col_outer_west",minX:-12.15,maxX:-11.85,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_east",minX:11.85,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_north",minX:-12.15,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:-9.85,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_west",minX:-12.15,maxX:-1,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_east",minX:1,maxX:12.15,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_above_exit",minX:-1,maxX:1,minY:2.78,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"});const m=[{floor:1,minY:-.2,maxY:4,mat:"wallpaper"},{floor:2,minY:4,maxY:8,mat:"wallpaper"},{floor:3,minY:8,maxY:11.8,mat:"atticWall"}];for(const f of m)a.push({id:`outer_west_f${f.floor}`,minX:-12.15,maxX:-11.85,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:10.15,material:f.mat},{id:`outer_north_f${f.floor}`,minX:-11.85,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:-9.85,material:f.mat}),f.floor===1?a.push({id:"outer_south_f1_west",minX:-11.85,maxX:-1,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat},{id:"outer_south_f1_east",minX:1,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat},{id:"outer_south_f1_header",minX:-1,maxX:1,minY:2.78,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat}):a.push({id:`outer_south_f${f.floor}`,minX:-11.85,maxX:11.85,minY:f.minY,maxY:f.maxY,minZ:9.85,maxZ:10.15,material:f.mat}),f.floor===2?a.push({id:"outer_east_f2_north",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:-5,material:"wallpaper"},{id:"outer_east_f2_bath",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-5,maxZ:2,material:"bathroomWall"},{id:"outer_east_f2_south",minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:2,maxZ:10.15,material:"wallpaper"}):a.push({id:`outer_east_f${f.floor}`,minX:11.85,maxX:12.15,minY:f.minY,maxY:f.maxY,minZ:-10.15,maxZ:10.15,material:f.mat});c.push({id:"col_slab_2f_west",minX:-12,maxX:5,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_east",minX:8,maxX:12,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_north",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:-10,maxZ:-7.4,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_south",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:1.5,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),c.push({id:"col_slab_3f_west",minX:-12,maxX:-8,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_east",minX:-5,maxX:12,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_north",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:-10,maxZ:-7.5,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_south",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:1.4,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),p("w_1f_kitchen_east",-4,-2,9.85,0,3.8,6,on,pn,"wallpaper"),d("w_1f_kitchen_north",-2,-11.85,-4,0,3.8,-8,on,pn,"wallpaper"),p("w_1f_storage_east",-4,-9.85,-2,0,3.8,-6,on,pn,"wallpaper"),u("w_1f_stair_west",5-Ee,5+Ee,0,3.8,-7.12,1,"wallpaper",4),u("w_1f_stair_east",8-Ee,8+Ee,0,3.8,-7.12,1,"wallpaper",4),u("w_1f_stair_north",4.88,8.12,0,3.8,-7-Ee,-7+Ee,"wallpaper",3.55),d("w_2f_bedroom_north_west",1,-11.85,-8,4,7.8,-10,on,pn,"wallpaper"),u("w_2f_stair_south",-8,-5,4,7.8,1-Ee,1+Ee,"wallpaper",7.55),u("w_2f_bedroom_north_east",-5,-4,4,7.8,1-Ee,1+Ee,"wallpaper"),u("w_2f_stair_west",-8-Ee,-8+Ee,4,7.8,-7,1.12,"wallpaper",8),u("w_2f_stair_east",-5-Ee,-5+Ee,4,7.8,-7,1.12,"wallpaper",8),p("w_2f_bedroom_east",-4,1,9.85,4,7.8,5.5,on,pn,"wallpaper"),p("w_2f_study_west",4,2,9.85,4,7.8,6,on,pn,"wallpaper"),d("w_2f_study_north",2,4,11.85,4,7.8,10,on,pn,"wallpaper"),u("w_2f_bath_west",8-Ee,8+Ee,4,7.8,-5.12,2,"bathroomWall"),d("w_2f_bath_north",-5,8,11.85,4,7.8,10,on,pn,"bathroomWall"),g("rail_2f_west",4.9,5.1,4,5.2,-7,1.6),g("rail_2f_east_north",7.9,8.1,4,5.2,-7,-5),g("rail_2f_south",4.9,8.1,4,5.2,1.4,1.6),p("w_3f_elec_west",3,-9.85,1,8,11.6,-4.5,on,pn,"atticWall"),d("w_3f_elec_south",1,3,11.85,8,11.6,7.5,on,pn,"atticWall"),p("w_3f_attic_west",3,1,9.85,8,11.6,5.5,2.4,2.7,"atticWall"),g("rail_3f_west",-8.1,-7.9,8,9.2,-7.6,1),g("rail_3f_east",-5.1,-4.9,8,9.2,-7.6,1),g("rail_3f_north",-8.1,-4.9,8,9.2,-7.6,-7.4);for(const f of e){const v=f.width/2,b=.08,x=f.axis==="x"?f.centerPos.x-v:f.centerPos.x-b,E=f.axis==="x"?f.centerPos.x+v:f.centerPos.x+b,y=f.axis==="z"?f.centerPos.z-v:f.centerPos.z-b,P=f.axis==="z"?f.centerPos.z+v:f.centerPos.z+b;c.push({id:f.colliderId,minX:x,maxX:E,minY:f.hingePos.y,maxY:f.hingePos.y+f.height,minZ:y,maxZ:P,blocksVision:!0,enabled:!0,tag:"door",doorId:f.id})}for(const f of i)if(f.type==="wardrobe"&&f.wardrobeCenter){const v=f.wardrobeCenter,b=Math.abs(Math.cos(f.wardrobeRotY??0))>.5,x=b?.65:.54,E=b?.54:.65;c.push({id:`col_${f.id}`,minX:v.x-x,maxX:v.x+x,minY:v.y,maxY:v.y+2.32,minZ:v.z-E,maxZ:v.z+E,blocksVision:!0,enabled:!0,tag:"wardrobe"})}else if(f.type==="bed"&&f.furnitureBox){const v=f.furnitureBox,b=Math.floor(f.insidePos.y/4)*4;c.push({id:`col_${f.id}_body`,minX:v.minX,maxX:v.maxX,minY:b,maxY:v.maxY+.32,minZ:v.minZ,maxZ:v.maxZ,blocksVision:!0,enabled:!0,tag:"furniture"})}else if(f.type==="under_furniture"&&f.furnitureBox){const v=f.furnitureBox,b=f.insidePos.y;c.push({id:`col_${f.id}_top`,minX:v.minX,maxX:v.maxX,minY:v.minY,maxY:v.maxY,minZ:v.minZ,maxZ:v.maxZ,blocksVision:!0,enabled:!0,tag:"furniture"});const x=.11;[{lx:v.minX+x*.6,lz:v.minZ+x*.6},{lx:v.maxX-x*.6,lz:v.minZ+x*.6},{lx:v.minX+x*.6,lz:v.maxZ-x*.6},{lx:v.maxX-x*.6,lz:v.maxZ-x*.6}].forEach((y,P)=>{c.push({id:`col_${f.id}_leg_${P}`,minX:y.lx-x/2,maxX:y.lx+x/2,minY:b,maxY:v.minY,minZ:y.lz-x/2,maxZ:y.lz+x/2,blocksVision:!1,enabled:!0,tag:"furniture"})})}for(const f of n){const v=f.cabinetBox;c.push({id:`col_${f.id}_cabinet`,minX:v.minX,maxX:v.maxX,minY:v.minY,maxY:v.maxY,minZ:v.minZ,maxZ:v.maxZ,blocksVision:!1,enabled:!0,tag:"furniture"})}return c.push({id:"col_sealed_crate",minX:8.9,maxX:10.1,minY:4,maxY:4.95,minZ:7.25,maxZ:8.35,blocksVision:!1,enabled:!0,tag:"crate"},{id:"col_exit_door",minX:-1.1,maxX:1.1,minY:0,maxY:2.85,minZ:9.6,maxZ:9.95,blocksVision:!0,enabled:!0,tag:"exit"}),_({id:"prop_1f_kitchen_counter",minX:-11.82,maxX:-10.52,minY:0,maxY:.9,minZ:5.5,maxZ:9.2,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_1f_kitchen_shelf",minX:-5.85,maxX:-4.55,minY:0,maxY:.9,minZ:7.8,maxZ:9.65,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_1f_storage_crate",minX:-11.15,maxX:-9.85,minY:0,maxY:.9,minZ:-9.15,maxZ:-7.85,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_1f_storage_rack",minX:-7.8,maxX:-5.2,minY:0,maxY:2.05,minZ:-9.8,maxZ:-8.9,material:"crateWood",collider:!0,blocksVision:!0}),_({id:"prop_1f_grandfather_clock",minX:-.4,maxX:.4,minY:0,maxY:2.55,minZ:-9.82,maxZ:-9.22,material:"darkOak",collider:!0,blocksVision:!0}),_({id:"prop_1f_east_console",minX:11,maxX:11.82,minY:0,maxY:.92,minZ:-3.2,maxZ:-.8,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_2f_bath_vanity",minX:10.85,maxX:11.82,minY:4,maxY:4.9,minZ:-2.5,maxZ:-.5,material:"porcelain",collider:!0,blocksVision:!1}),_({id:"prop_2f_bath_tub",minX:8.15,maxX:8.98,minY:4,maxY:4.68,minZ:-3.2,maxZ:-1,material:"porcelain",collider:!0,blocksVision:!1}),_({id:"prop_2f_study_bookshelf",minX:11.15,maxX:11.82,minY:4,maxY:6.45,minZ:3.4,maxZ:6.4,material:"darkOak",collider:!0,blocksVision:!0}),_({id:"prop_3f_elec_transformer",minX:10.75,maxX:11.82,minY:8,maxY:10.1,minZ:-8.2,maxZ:-5.4,material:"rustedIron",collider:!0,blocksVision:!0}),_({id:"prop_3f_workbench_1",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:2.8,maxZ:5.2,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_workbench_2",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:7,maxZ:9.4,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_tool_shelf",minX:4.7,maxX:6.3,minY:8,maxY:8.9,minZ:8,maxZ:9.6,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_3f_junk_crate_sw_1",minX:-11.8,maxX:-10.2,minY:8,maxY:9.15,minZ:7.8,maxZ:9.65,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_junk_crate_sw_2",minX:-11.6,maxX:-10.5,minY:9.15,maxY:10.05,minZ:8.2,maxZ:9.3,material:"crateWood",collider:!0,blocksVision:!0}),{floorSlabs:s,slopes:t,staticColliders:c,doors:e,drawers:n,hideSpots:i,itemSpawns:o,waypoints:r,wallMeshes:a,railingMeshes:l,propBoxes:h,exitDoorPos:{x:0,y:0,z:9.82},breakerBoxPos:{x:8,y:9.45,z:-9.62},sealedCratePos:{x:9.5,y:4,z:7.8},sealedCrateKeyAnchor:{x:9.5,y:4.55,z:7.8}}}const oi=rh();oi.floorSlabs;oi.slopes;oi.staticColliders;oi.doors;oi.drawers;oi.hideSpots;oi.itemSpawns;oi.waypoints;function Qe(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function re(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("Failed to obtain 2D canvas context for procedural texture generation");return[e,n]}function ae(s,t=!0,e=!0){const n=new Oa(s);return n.wrapS=e?Mi:je,n.wrapT=e?Mi:je,n.colorSpace=t?Be:Cn,n.anisotropy=8,n.needsUpdate=!0,n}function ce(s,t,e,n,i,o,r,a=18,l=82){for(let c=0;c<i;c++){const h=n()*t,u=n()*e,d=a+n()*(l-a),p=(.28+n()*.72)*r;for(const g of[-t,0,t]){const _=h+g;if(!(_+d<0||_-d>t))for(const m of[-e,0,e]){const f=u+m;if(f+d<0||f-d>e)continue;const v=s.createRadialGradient(_,f,d*.08,_,f,d);v.addColorStop(0,`rgba(${o}, ${p.toFixed(3)})`),v.addColorStop(.65,`rgba(${o}, ${(p*.36).toFixed(3)})`),v.addColorStop(1,`rgba(${o}, 0)`),s.fillStyle=v,s.beginPath(),s.arc(_,f,d,0,Math.PI*2),s.fill()}}}}function In(s,t,e,n,i,o){for(let r=0;r<n;r++){const a=e()*t,l=e()*t,c=1+(e()>.7?1:0);e()>.5?s.fillStyle=`rgba(12, 10, 9, ${(e()*i).toFixed(3)})`:s.fillStyle=`rgba(235, 224, 206, ${(e()*o).toFixed(3)})`,s.fillRect(a,l,c,c)}}function h_(){const[t,e]=re(512,512),[n,i]=re(512,512),[o,r]=re(512,512),a=Qe(104729);e.fillStyle="#2d1e15",e.fillRect(0,0,512,512),i.fillStyle="#808080",i.fillRect(0,0,512,512),r.fillStyle="#b4b4b4",r.fillRect(0,0,512,512);const l=8,c=512/l;for(let h=0;h<l;h++){const u=h*c,d=Math.floor((h*179+67)%512),p=[{x:0,w:d},{x:d,w:512-d}];for(const g of p){if(g.w<=0)continue;const _=Math.floor(a()*24)-12,m=Math.floor(a()*10)-5,f=82+_+m,v=56+Math.floor(_*.78),b=38+Math.floor(_*.56),x=e.createLinearGradient(0,u,0,u+c);x.addColorStop(0,`rgb(${Math.max(20,f-18)},${Math.max(14,v-13)},${Math.max(10,b-9)})`),x.addColorStop(.12,`rgb(${f},${v},${b})`),x.addColorStop(.88,`rgb(${Math.max(24,f-6)},${Math.max(16,v-5)},${Math.max(12,b-4)})`),x.addColorStop(1,`rgb(${Math.max(18,f-22)},${Math.max(12,v-16)},${Math.max(8,b-11)})`),e.fillStyle=x,e.fillRect(g.x,u+1.5,g.w,c-3);const E=i.createLinearGradient(0,u,0,u+c);E.addColorStop(0,"#444444"),E.addColorStop(.1,"#a4a4a4"),E.addColorStop(.9,"#9c9c9c"),E.addColorStop(1,"#3e3e3e"),i.fillStyle=E,i.fillRect(g.x,u+1.5,g.w,c-3);const y=112+Math.floor(a()*44);r.fillStyle=`rgb(${y},${y},${y})`,r.fillRect(g.x,u+1.5,g.w,c-3);for(let P=0;P<36;P++){const w=u+3+a()*(c-6),S=a()>.36,M=(a()-.5)*4.2,C=(a()-.5)*4.2,L=.7+a()*1.5;e.strokeStyle=S?`rgba(22, 13, 8, ${(.14+a()*.22).toFixed(2)})`:`rgba(142, 102, 66, ${(.09+a()*.16).toFixed(2)})`,e.lineWidth=L,e.beginPath(),e.moveTo(g.x,w),e.bezierCurveTo(g.x+g.w*.33,w+M,g.x+g.w*.66,w+C,g.x+g.w,w),e.stroke(),i.strokeStyle=S?"rgba(65,65,65,0.28)":"rgba(190,190,190,0.22)",i.lineWidth=L*.9,i.beginPath(),i.moveTo(g.x,w),i.bezierCurveTo(g.x+g.w*.33,w+M,g.x+g.w*.66,w+C,g.x+g.w,w),i.stroke()}if(a()>.58&&g.w>54){const P=g.x+24+a()*(g.w-48),w=u+13+a()*(c-26),S=5+a()*5.5,M=2.4+a()*2.4,C=(a()-.5)*.25;e.fillStyle="rgba(20, 12, 7, 0.72)",e.beginPath(),e.ellipse(P,w,S,M,C,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(42, 26, 15, 0.45)",e.lineWidth=1.2,e.beginPath(),e.ellipse(P,w,S+3.5,M+2.2,C,0,Math.PI*2),e.stroke(),i.fillStyle="#383838",i.beginPath(),i.ellipse(P,w,S,M,C,0,Math.PI*2),i.fill()}}e.fillStyle="#140c07",e.fillRect(0,u,512,3),i.fillStyle="#0c0c0c",i.fillRect(0,u,512,3.5),r.fillStyle="#f2f2f2",r.fillRect(0,u,512,4),e.fillStyle="#150d08",e.fillRect(d-1,u,2.5,c),i.fillStyle="#141414",i.fillRect(d-1,u,2.8,c),r.fillStyle="#ebebeb",r.fillRect(d-1.5,u,3.5,c);for(const g of[u+12,u+c-12])for(const _ of[(d+7)%512,(d-7+512)%512])e.fillStyle="#241b15",e.beginPath(),e.arc(_,g,2.1,0,Math.PI*2),e.fill(),i.fillStyle="#282828",i.beginPath(),i.arc(_,g,2.3,0,Math.PI*2),i.fill()}return ce(e,512,512,a,14,"16, 12, 9",.28,22,86),ce(e,512,512,a,6,"44, 48, 30",.14,24,68),ce(r,512,512,a,16,"230, 230, 230",.48,26,92),In(e,512,a,1600,.12,.06),{albedo:ae(t,!0),bump:ae(n,!1),roughness:ae(o,!1)}}function Ds(s,t,e,n,i,o){s.save(),s.translate(t,e),s.scale(n,n),s.strokeStyle=i,s.fillStyle=o,s.lineWidth=1.6,s.beginPath(),s.moveTo(0,-24),s.bezierCurveTo(13,-18,17,-7,11,0),s.bezierCurveTo(17,7,13,18,0,24),s.bezierCurveTo(-13,18,-17,7,-11,0),s.bezierCurveTo(-17,-7,-13,-18,0,-24),s.closePath(),s.fill(),s.stroke(),s.beginPath(),s.moveTo(0,-14),s.bezierCurveTo(4,-7,5,-2,0,6),s.bezierCurveTo(-5,-2,-4,-7,0,-14),s.closePath(),s.stroke();for(const r of[-1,1])s.beginPath(),s.moveTo(0,2),s.bezierCurveTo(r*6,-4,r*10,-2,r*7,6),s.bezierCurveTo(r*5,10,r*2,12,0,14),s.stroke();s.restore()}function u_(){const[t,e]=re(512,512),[n,i]=re(512,512),[o,r]=re(512,512),a=Qe(223007);e.fillStyle="#474c41",e.fillRect(0,0,512,512),i.fillStyle="#787878",i.fillRect(0,0,512,512),r.fillStyle="#dedede",r.fillRect(0,0,512,512);const l=64;for(let c=0;c<512;c+=l){const u=c/l%2===0;e.fillStyle=u?"rgba(54, 62, 52, 0.84)":"rgba(78, 79, 64, 0.78)",e.fillRect(c,0,l,512),r.fillStyle=u?"#c6c6c6":"#e0e0e0",r.fillRect(c,0,l,512),e.fillStyle="rgba(34, 38, 30, 0.42)",e.fillRect(c,0,2,512),e.fillStyle="rgba(136, 134, 108, 0.16)",e.fillRect(c+3,0,1.5,512),e.fillRect(c+l-4.5,0,1.5,512),i.fillStyle="#5e5e5e",i.fillRect(c,0,2,512),i.fillStyle="#929292",i.fillRect(c+3,0,1.5,512);const d=u?0:64;for(let p=d;p<576;p+=128){const g=c+l*.5,_=p%512;for(const m of[_-512,_,_+512])m<-40||m>552||(Ds(e,g,m,1.15,u?"rgba(128, 128, 102, 0.30)":"rgba(42, 46, 36, 0.34)",u?"rgba(44, 52, 42, 0.22)":"rgba(98, 96, 76, 0.16)"),Ds(i,g,m,1.15,"rgba(218,218,218,0.52)","rgba(155,155,155,0.28)"),Ds(r,g,m,1.15,"rgba(148,148,148,0.55)","rgba(176,176,176,0.3)"))}}e.fillStyle="rgba(24, 24, 20, 0.055)";for(let c=0;c<512;c+=4)e.fillRect(0,c,512,1);i.fillStyle="rgba(110, 110, 110, 0.16)";for(let c=0;c<512;c+=4)i.fillRect(0,c,512,1);ce(e,512,512,a,18,"26, 28, 22",.28,28,96),ce(e,512,512,a,12,"66, 56, 38",.2,26,84),ce(e,512,512,a,8,"18, 20, 16",.24,20,62);for(let c=0;c<24;c++){const h=a()*512,u=a()*512,d=70+a()*160,p=2+a()*4.5;for(const g of[-512,0,512]){const _=u+g;if(_+d<0||_>512)continue;const m=e.createLinearGradient(h,_,h,_+d);m.addColorStop(0,"rgba(24, 22, 16, 0)"),m.addColorStop(.22,"rgba(24, 22, 16, 0.24)"),m.addColorStop(1,"rgba(24, 22, 16, 0)"),e.fillStyle=m,e.fillRect(h,_,p,d)}}for(let c=0;c<6;c++){let h=a()*512,u=a()*512;e.strokeStyle="rgba(24, 22, 18, 0.36)",e.lineWidth=1,i.strokeStyle="rgba(30, 30, 30, 0.65)",i.lineWidth=1.5,e.beginPath(),i.beginPath(),e.moveTo(h,u),i.moveTo(h,u);for(let d=0;d<5;d++)h+=(a()-.5)*32,u+=10+a()*26,e.lineTo(h,u),i.lineTo(h,u);e.stroke(),i.stroke()}return ce(r,512,512,a,16,"248, 248, 248",.42,28,96),In(e,512,a,2200,.1,.06),In(i,512,a,2200,.14,.14),{albedo:ae(t,!0),bump:ae(n,!1),roughness:ae(o,!1)}}function d_(){const[t,e]=re(512,512),[n,i]=re(512,512),o=Qe(311909);e.fillStyle="#382418",e.fillRect(0,0,512,512),i.fillStyle="#8e8e8e",i.fillRect(0,0,512,512);for(let l=0;l<160;l++){const c=o()*512,h=o()>.35;e.strokeStyle=h?`rgba(22, 13, 8, ${(.16+o()*.22).toFixed(2)})`:`rgba(104, 68, 42, ${(.1+o()*.15).toFixed(2)})`,e.lineWidth=.8+o()*1.8,e.beginPath(),e.moveTo(c,0),e.lineTo(c+(o()-.5)*3,512),e.stroke()}const r=2,a=512/r;for(let l=0;l<r;l++){const c=l*a,h=24,u=34,d=a-h*2,p=512-u*2;e.fillStyle="rgba(32, 20, 13, 0.52)",e.fillRect(c+h,u,d,p),i.fillStyle="#525252",i.fillRect(c+h,u,d,p);const g=14;e.fillStyle="rgba(66, 42, 27, 0.58)",e.fillRect(c+h+g,u+g,d-g*2,p-g*2),i.fillStyle="#b6b6b6",i.fillRect(c+h+g,u+g,d-g*2,p-g*2),e.strokeStyle="rgba(14, 8, 5, 0.78)",e.lineWidth=4,e.strokeRect(c+h,u,d,p),e.strokeStyle="rgba(128, 86, 54, 0.34)",e.lineWidth=2,e.strokeRect(c+h+g,u+g,d-g*2,p-g*2),i.strokeStyle="#181818",i.lineWidth=5,i.strokeRect(c+h,u,d,p),i.strokeStyle="#e0e0e0",i.lineWidth=3,i.strokeRect(c+h+g,u+g,d-g*2,p-g*2)}return ce(e,512,512,o,10,"18, 12, 8",.25,24,72),{albedo:ae(t,!0),bump:ae(n,!1)}}function f_(){const[t,e]=re(512,512),[n,i]=re(512,512),o=Qe(339211);e.fillStyle="#4e4b44",e.fillRect(0,0,512,512),i.fillStyle="#808080",i.fillRect(0,0,512,512),ce(e,512,512,o,28,"64, 58, 48",.22,34,110),ce(e,512,512,o,22,"38, 34, 28",.24,30,95),ce(e,512,512,o,12,"24, 24, 20",.22,22,74),ce(i,512,512,o,26,"175, 175, 175",.25,28,95),ce(i,512,512,o,22,"75, 75, 75",.25,24,88);for(let r=0;r<6;r++){let a=o()*512,l=o()*512;e.strokeStyle="rgba(26, 23, 19, 0.34)",e.lineWidth=.9,i.strokeStyle="rgba(32, 32, 32, 0.60)",i.lineWidth=1.4,e.beginPath(),i.beginPath(),e.moveTo(a,l),i.moveTo(a,l);for(let c=0;c<7;c++)a+=(o()-.5)*32,l+=(o()-.5)*32,e.lineTo(a,l),i.lineTo(a,l);e.stroke(),i.stroke()}return In(e,512,o,3400,.11,.08),In(i,512,o,3400,.18,.18),{albedo:ae(t,!0),bump:ae(n,!1)}}function p_(){const[t,e]=re(512,512),[n,i]=re(512,512),[o,r]=re(512,512),a=Qe(448813);e.fillStyle="#34383d",e.fillRect(0,0,512,512),i.fillStyle="#7e7e7e",i.fillRect(0,0,512,512),r.fillStyle="#6c6c6c",r.fillRect(0,0,512,512);for(let l=0;l<512;l+=32){const c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"rgba(14, 16, 20, 0.45)"),c.addColorStop(.22,"rgba(104, 112, 120, 0.18)"),c.addColorStop(.55,"rgba(42, 46, 52, 0.06)"),c.addColorStop(1,"rgba(12, 14, 18, 0.36)"),e.fillStyle=c,e.fillRect(0,l,512,32);const h=i.createLinearGradient(0,l,0,l+32);h.addColorStop(0,"#2a2a2a"),h.addColorStop(.28,"#bababa"),h.addColorStop(.75,"#787878"),h.addColorStop(1,"#2a2a2a"),i.fillStyle=h,i.fillRect(0,l,512,32)}ce(e,512,512,a,28,"124, 56, 26",.48,16,76),ce(e,512,512,a,22,"78, 36, 18",.44,14,62),ce(e,512,512,a,14,"22, 24, 28",.34,18,66),ce(r,512,512,a,34,"235, 235, 235",.78,16,78),ce(i,512,512,a,26,"52, 52, 52",.35,14,52);for(let l=0;l<42;l++){const c=a()*512,h=a()*512,u=(a()-.5)*68,d=(a()-.5)*18;e.strokeStyle=`rgba(176, 186, 196, ${(.18+a()*.22).toFixed(2)})`,e.lineWidth=.8+a()*.9,e.beginPath(),e.moveTo(c,h),e.lineTo(c+u,h+d),e.stroke(),r.strokeStyle="rgba(42, 42, 42, 0.7)",r.lineWidth=1.2,r.beginPath(),r.moveTo(c,h),r.lineTo(c+u,h+d),r.stroke()}for(let l=24;l<512;l+=64)for(let c=16;c<512;c+=64)e.fillStyle="#1b1f23",e.beginPath(),e.arc(l,c,4.2,0,Math.PI*2),e.fill(),e.fillStyle="rgba(154, 114, 84, 0.55)",e.beginPath(),e.arc(l-1,c-1,1.8,0,Math.PI*2),e.fill(),i.fillStyle="#ececec",i.beginPath(),i.arc(l,c,4.2,0,Math.PI*2),i.fill();return In(e,512,a,2e3,.14,.08),In(i,512,a,2e3,.18,.18),{albedo:ae(t,!0),bump:ae(n,!1),roughness:ae(o,!1)}}function m_(){const[t,e]=re(512,512),[n,i]=re(512,512),[o,r]=re(512,512),a=Qe(559103);e.fillStyle="#432a1c",e.fillRect(0,0,512,512),i.fillStyle="#848484",i.fillRect(0,0,512,512),r.fillStyle="#a4a4a4",r.fillRect(0,0,512,512);const l=4,c=512/l;for(let h=0;h<l;h++){const u=h*c,d=Math.floor(a()*14)-7;e.fillStyle=`rgb(${68+d}, ${43+Math.floor(d*.7)}, ${28+Math.floor(d*.5)})`,e.fillRect(u,0,c,512),e.fillStyle="rgba(18, 10, 6, 0.55)",e.fillRect(u,0,2,512),i.fillStyle="#363636",i.fillRect(u,0,2.5,512)}for(let h=0;h<240;h++){const u=a()*512,d=a()>.34,p=(a()-.5)*10,g=(a()-.5)*10,_=.8+a()*2;e.strokeStyle=d?`rgba(24, 14, 8, ${(.16+a()*.24).toFixed(2)})`:`rgba(120, 78, 48, ${(.1+a()*.16).toFixed(2)})`,e.lineWidth=_,e.beginPath(),e.moveTo(u,0),e.bezierCurveTo(u+p,512*.33,u+g,512*.66,u,512),e.stroke(),i.strokeStyle=d?"rgba(56,56,56,0.3)":"rgba(180,180,180,0.22)",i.lineWidth=_*.85,i.beginPath(),i.moveTo(u,0),i.bezierCurveTo(u+p,512*.33,u+g,512*.66,u,512),i.stroke()}return ce(e,512,512,a,14,"18, 11, 7",.24,22,74),ce(r,512,512,a,14,"215, 215, 215",.45,26,84),In(e,512,a,1500,.1,.05),{albedo:ae(t,!0),bump:ae(n,!1),roughness:ae(o,!1)}}function g_(){const[t,e]=re(512,512),[n,i]=re(512,512),[o,r]=re(512,512),a=Qe(662381);e.fillStyle="#202421",e.fillRect(0,0,512,512),i.fillStyle="#181818",i.fillRect(0,0,512,512),r.fillStyle="#f2f2f2",r.fillRect(0,0,512,512);const l=8,c=512/l;for(let h=0;h<l;h++)for(let u=0;u<l;u++){const d=h*c+2.5,p=u*c+2.5,g=c-5,_=c-5,m=Math.floor(a()*18)-9,f=108+m,v=118+m,b=112+m,x=e.createLinearGradient(d,p,d+g,p+_);x.addColorStop(0,`rgb(${f+8},${v+8},${b+6})`),x.addColorStop(1,`rgb(${f-10},${v-8},${b-8})`),e.fillStyle=x,e.fillRect(d,p,g,_),i.fillStyle="#d4d4d4",i.fillRect(d+2,p+2,g-4,_-4),i.strokeStyle="#929292",i.lineWidth=2,i.strokeRect(d+1,p+1,g-2,_-2);const E=56+Math.floor(a()*28);if(r.fillStyle=`rgb(${E},${E},${E})`,r.fillRect(d,p,g,_),e.strokeStyle="rgba(204, 216, 210, 0.28)",e.lineWidth=1.5,e.strokeRect(d+1,p+1,g-2,_-2),a()>.78){const y=d+a()*g,P=d+g*(.3+a()*.4),w=p+_*(.35+a()*.35),S=d+a()*g;e.strokeStyle="rgba(22, 24, 22, 0.72)",e.lineWidth=1.3,e.beginPath(),e.moveTo(y,p),e.lineTo(P,w),e.lineTo(S,p+_),e.stroke(),i.strokeStyle="#1a1a1a",i.lineWidth=2,i.beginPath(),i.moveTo(y,p),i.lineTo(P,w),i.lineTo(S,p+_),i.stroke()}}return ce(e,512,512,a,18,"34, 46, 30",.34,20,74),ce(e,512,512,a,12,"88, 50, 24",.26,16,58),ce(r,512,512,a,20,"230, 230, 230",.56,18,72),{albedo:ae(t,!0),bump:ae(n,!1),roughness:ae(o,!1)}}function __(){const[t,e]=re(512,512),[n,i]=re(512,512),o=Qe(771527);e.fillStyle="#2c231b",e.fillRect(0,0,512,512),i.fillStyle="#707070",i.fillRect(0,0,512,512);const r=8,a=512/r;for(let l=0;l<r;l++){const c=l*a,h=Math.floor(o()*22)-11,u=88+h,d=71+Math.floor(h*.8),p=55+Math.floor(h*.7);e.fillStyle=`rgb(${u},${d},${p})`,e.fillRect(0,c+2,512,a-4),i.fillStyle="#9a9a9a",i.fillRect(0,c+2,512,a-4);for(let g=0;g<38;g++){const _=c+3+o()*(a-6),m=o()>.4,f=.9+o()*1.8;e.strokeStyle=m?`rgba(28, 21, 15, ${(.18+o()*.24).toFixed(2)})`:`rgba(150, 132, 108, ${(.12+o()*.16).toFixed(2)})`,e.lineWidth=f,e.beginPath(),e.moveTo(0,_),e.lineTo(512,_+(o()-.5)*4),e.stroke(),i.strokeStyle=m?"rgba(48,48,48,0.34)":"rgba(186,186,186,0.24)",i.lineWidth=f,i.beginPath(),i.moveTo(0,_),i.lineTo(512,_+(o()-.5)*4),i.stroke()}e.fillStyle="#18120c",e.fillRect(0,c,512,3.5),i.fillStyle="#0c0c0c",i.fillRect(0,c,512,4)}return ce(e,512,512,o,18,"124, 118, 108",.2,24,86),ce(e,512,512,o,14,"22, 18, 13",.28,22,78),In(e,512,o,2e3,.14,.08),{albedo:ae(t,!0),bump:ae(n,!1)}}function x_(){const[t,e]=re(256,256),[n,i]=re(256,256),o=Qe(884209);e.fillStyle="#62472d",e.fillRect(0,0,256,256),i.fillStyle="#8a8a8a",i.fillRect(0,0,256,256);const r=5,a=256/r;for(let l=0;l<r;l++){const c=l*a,h=Math.floor(o()*16)-8;e.fillStyle=`rgb(${108+h}, ${80+h}, ${52+h})`,e.fillRect(0,c+1,256,a-2),e.fillStyle="#24180e",e.fillRect(0,c,256,2.5),i.fillStyle="#181818",i.fillRect(0,c,256,3)}return e.strokeStyle="rgba(68, 48, 28, 0.78)",e.lineWidth=18,e.strokeRect(9,9,238,238),e.beginPath(),e.moveTo(14,14),e.lineTo(242,242),e.stroke(),i.strokeStyle="#cfcfcf",i.lineWidth=18,i.strokeRect(9,9,238,238),i.beginPath(),i.moveTo(14,14),i.lineTo(242,242),i.stroke(),ce(e,256,256,o,12,"24, 18, 12",.28,14,48),{albedo:ae(t,!0),bump:ae(n,!1)}}function v_(){const[t,e]=re(512,512),[n,i]=re(512,512),o=Qe(991231);e.fillStyle="#531b20",e.fillRect(0,0,512,512),i.fillStyle="#7c7c7c",i.fillRect(0,0,512,512),e.fillStyle="#47151a",e.fillRect(42,24,428,464),e.strokeStyle="rgba(182, 144, 78, 0.62)",e.lineWidth=8,e.strokeRect(20,12,472,488),e.strokeStyle="rgba(148, 112, 56, 0.5)",e.lineWidth=2.5,e.strokeRect(36,22,440,468),i.strokeStyle="#bcbcbc",i.lineWidth=8,i.strokeRect(20,12,472,488);for(let r=64;r<512;r+=128)Ds(e,512*.5,r,2.2,"rgba(176, 136, 72, 0.34)","rgba(96, 28, 34, 0.32)"),Ds(i,512*.5,r,2.2,"rgba(192,192,192,0.45)","rgba(140,140,140,0.2)");for(let r=0;r<6500;r++){const a=o()*512,l=o()*512;e.fillStyle=o()>.5?"rgba(130, 42, 48, 0.24)":"rgba(34, 12, 15, 0.28)",e.fillRect(a,l,2,2),i.fillStyle=o()>.5?"rgba(190,190,190,0.2)":"rgba(70,70,70,0.2)",i.fillRect(a,l,2,2)}return ce(e,512,512,o,14,"22, 10, 11",.3,24,82),{albedo:ae(t,!0),bump:ae(n,!1)}}function y_(){const[t,e]=re(256,256),[n,i]=re(256,256),o=Qe(112233);e.fillStyle="#8b8071",e.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<256;r+=16)e.fillStyle="rgba(66, 62, 56, 0.22)",e.fillRect(r,0,3,256),e.fillStyle="rgba(176, 166, 150, 0.16)",e.fillRect(r+4,0,1.5,256);for(let r=32;r<256;r+=64)for(let a=32;a<256;a+=64){const l=e.createRadialGradient(r,a,1,r,a,12);l.addColorStop(0,"rgba(32, 28, 22, 0.5)"),l.addColorStop(1,"rgba(32, 28, 22, 0)"),e.fillStyle=l,e.beginPath(),e.arc(r,a,12,0,Math.PI*2),e.fill();const c=i.createRadialGradient(r,a,1,r,a,14);c.addColorStop(0,"#222222"),c.addColorStop(1,"#808080"),i.fillStyle=c,i.beginPath(),i.arc(r,a,14,0,Math.PI*2),i.fill()}return ce(e,256,256,o,10,"56, 46, 34",.24,16,48),In(e,256,o,1200,.1,.08),{albedo:ae(t,!0),bump:ae(n,!1)}}function b_(){const[t,e]=re(512,512),n=Qe(666131),i=e.createRadialGradient(512*.5,512*.34,24,512*.5,512*.5,512*.74);i.addColorStop(0,"#3d3024"),i.addColorStop(.45,"#1f1914"),i.addColorStop(1,"#090807"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let l=0;l<72;l++){const c=n()*512,h=n()*512*.75,u=20+n()*64,d=8+n()*20;e.fillStyle=n()>.45?`rgba(68, 54, 40, ${(.05+n()*.08).toFixed(3)})`:`rgba(14, 11, 9, ${(.08+n()*.1).toFixed(3)})`,e.beginPath(),e.ellipse(c,h,u,d,(n()-.5)*.5,0,Math.PI*2),e.fill()}e.fillStyle="#0e0c0d",e.beginPath(),e.moveTo(512*.12,512),e.bezierCurveTo(512*.17,512*.67,512*.31,512*.56,512*.41,512*.52),e.lineTo(512*.59,512*.52),e.bezierCurveTo(512*.69,512*.56,512*.83,512*.67,512*.88,512),e.closePath(),e.fill(),e.strokeStyle="rgba(72, 60, 50, 0.35)",e.lineWidth=4,e.beginPath(),e.moveTo(512*.24,512*.94),e.quadraticCurveTo(512*.36,512*.66,512*.43,512*.54),e.moveTo(512*.76,512*.94),e.quadraticCurveTo(512*.64,512*.66,512*.57,512*.54),e.stroke();const o=e.createLinearGradient(512*.45,512*.54,512*.55,512*.74);o.addColorStop(0,"rgba(154, 140, 118, 0.72)"),o.addColorStop(1,"rgba(54, 46, 38, 0.25)"),e.fillStyle=o,e.beginPath(),e.moveTo(512*.445,512*.54),e.lineTo(512*.555,512*.54),e.lineTo(512*.53,512*.73),e.lineTo(512*.5,512*.68),e.lineTo(512*.47,512*.73),e.closePath(),e.fill(),e.fillStyle="#3c3128",e.fillRect(512*.46,512*.48,512*.08,512*.08);const r=e.createRadialGradient(512*.46,512*.34,6,512*.51,512*.4,78);r.addColorStop(0,"#b5a288"),r.addColorStop(.55,"#7c6a56"),r.addColorStop(.86,"#3b3026"),r.addColorStop(1,"#1a1511"),e.fillStyle=r,e.beginPath(),e.moveTo(512*.5,512*.24),e.bezierCurveTo(512*.61,512*.25,512*.615,512*.41,512*.57,512*.48),e.bezierCurveTo(512*.54,512*.525,512*.46,512*.525,512*.43,512*.48),e.bezierCurveTo(512*.385,512*.41,512*.39,512*.25,512*.5,512*.24),e.closePath(),e.fill(),e.fillStyle="#13100f",e.beginPath(),e.moveTo(512*.39,512*.38),e.bezierCurveTo(512*.36,512*.26,512*.42,512*.19,512*.5,512*.195),e.bezierCurveTo(512*.59,512*.19,512*.64,512*.26,512*.61,512*.39),e.bezierCurveTo(512*.59,512*.31,512*.555,512*.265,512*.5,512*.27),e.bezierCurveTo(512*.445,512*.265,512*.41,512*.31,512*.39,512*.38),e.closePath(),e.fill(),e.fillStyle="rgba(20, 15, 12, 0.45)",e.beginPath(),e.ellipse(512*.435,512*.425,14,22,.25,0,Math.PI*2),e.ellipse(512*.565,512*.425,16,24,-.25,0,Math.PI*2),e.fill(),e.fillStyle="rgba(11, 8, 8, 0.88)",e.beginPath(),e.ellipse(512*.455,512*.365,14,8,-.05,0,Math.PI*2),e.ellipse(512*.548,512*.365,14,8,.05,0,Math.PI*2),e.fill(),e.fillStyle="rgba(206, 184, 150, 0.72)",e.beginPath(),e.arc(512*.457,512*.364,2.2,0,Math.PI*2),e.arc(512*.546,512*.364,2.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(176, 158, 132, 0.38)",e.lineWidth=2.5,e.beginPath(),e.moveTo(512*.496,512*.355),e.lineTo(512*.492,512*.42),e.stroke(),e.strokeStyle="rgba(24, 16, 14, 0.76)",e.lineWidth=3,e.beginPath(),e.moveTo(512*.468,512*.462),e.quadraticCurveTo(512*.5,512*.452,512*.532,512*.464),e.stroke(),e.fillStyle="rgba(42, 30, 16, 0.24)",e.fillRect(0,0,512,512),e.strokeStyle="rgba(14, 11, 8, 0.44)",e.lineWidth=1;for(let l=0;l<30;l++){let c=n()*512,h=n()*512;e.beginPath(),e.moveTo(c,h);for(let u=0;u<4;u++)c+=(n()-.5)*44,h+=(n()-.5)*44,e.lineTo(c,h);e.stroke()}const a=e.createRadialGradient(512*.5,512*.48,512*.24,512*.5,512*.5,512*.66);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(6,5,4,0.78)"),e.fillStyle=a,e.fillRect(0,0,512,512),ae(t,!0,!1)}function M_(){const[t,e]=re(256,256),n=Qe(733199),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#4f5d66"),i.addColorStop(.5,"#66747c"),i.addColorStop(1,"#3b454c"),e.fillStyle=i,e.fillRect(0,0,256,256);const o=e.createRadialGradient(256*.5,256*.5,256*.22,256*.5,256*.5,256*.68);return o.addColorStop(0,"rgba(18, 22, 24, 0)"),o.addColorStop(.72,"rgba(22, 24, 22, 0.35)"),o.addColorStop(1,"rgba(14, 15, 13, 0.85)"),e.fillStyle=o,e.fillRect(0,0,256,256),ce(e,256,256,n,14,"24, 28, 24",.32,10,36),e.strokeStyle="rgba(14, 18, 20, 0.85)",e.lineWidth=1.6,e.beginPath(),e.moveTo(256*.88,0),e.lineTo(256*.72,256*.28),e.lineTo(256*.78,256*.44),e.lineTo(256,256*.62),e.stroke(),e.strokeStyle="rgba(216, 232, 240, 0.45)",e.lineWidth=.9,e.beginPath(),e.moveTo(256*.88+1.5,0),e.lineTo(256*.72+1.5,256*.28),e.lineTo(256*.78+1.5,256*.44),e.stroke(),ae(t,!0,!1)}function S_(){const[t,e]=re(128,128),n=128*.5,i=e.createRadialGradient(n,n,2,n,n,n);return i.addColorStop(0,"rgba(255, 244, 218, 0.92)"),i.addColorStop(.22,"rgba(255, 210, 146, 0.48)"),i.addColorStop(.55,"rgba(232, 162, 88, 0.14)"),i.addColorStop(1,"rgba(232, 162, 88, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128),ae(t,!0,!1)}function w_(){const[t,e]=re(64,64),n=64*.5,i=e.createRadialGradient(n,n,1,n,n,n);return i.addColorStop(0,"rgba(245, 236, 218, 0.95)"),i.addColorStop(.35,"rgba(225, 216, 198, 0.48)"),i.addColorStop(1,"rgba(225, 216, 198, 0)"),e.fillStyle=i,e.fillRect(0,0,64,64),ae(t,!0,!1)}function T_(){const s=h_(),t=u_(),e=d_(),n=f_(),i=p_(),o=m_(),r=g_(),a=__(),l=x_(),c=v_(),h=y_(),u=b_(),d=M_(),p=S_(),g=w_(),_=[s.albedo,s.bump,s.roughness,t.albedo,t.bump,t.roughness,e.albedo,e.bump,n.albedo,n.bump,i.albedo,i.bump,i.roughness,o.albedo,o.bump,o.roughness,r.albedo,r.bump,r.roughness,a.albedo,a.bump,l.albedo,l.bump,c.albedo,c.bump,h.albedo,h.bump,u,d,p,g];return{woodFloor:s.albedo,woodFloorBump:s.bump,woodFloorRoughness:s.roughness,wallpaper:t.albedo,wallpaperBump:t.bump,wallpaperRoughness:t.roughness,wainscot:e.albedo,wainscotBump:e.bump,plasterCeiling:n.albedo,plasterCeilingBump:n.bump,rustedIron:i.albedo,rustedIronBump:i.bump,rustedIronRoughness:i.roughness,darkOak:o.albedo,darkOakBump:o.bump,darkOakRoughness:o.roughness,bathroomTile:r.albedo,bathroomTileBump:r.bump,bathroomTileRoughness:r.roughness,atticPlanks:a.albedo,atticPlanksBump:a.bump,crateWood:l.albedo,crateWoodBump:l.bump,carpet:c.albedo,carpetBump:c.bump,mattress:h.albedo,mattressBump:h.bump,portrait:u,mirrorGlass:d,softHalo:p,dustMote:g,dispose(){for(const m of _)m.dispose()}}}function E_(s){const t=new zt({map:s.woodFloor,bumpMap:s.woodFloorBump,bumpScale:.032,roughnessMap:s.woodFloorRoughness,roughness:.88,metalness:.06}),e=new zt({map:s.atticPlanks,bumpMap:s.atticPlanksBump,bumpScale:.036,roughness:.94,metalness:.02}),n=new zt({map:s.bathroomTile,bumpMap:s.bathroomTileBump,bumpScale:.028,roughnessMap:s.bathroomTileRoughness,roughness:.78,metalness:.08}),i=new zt({map:s.wallpaper,bumpMap:s.wallpaperBump,bumpScale:.024,roughnessMap:s.wallpaperRoughness,roughness:.94,metalness:.02}),o=new zt({map:s.wainscot,bumpMap:s.wainscotBump,bumpScale:.038,roughness:.68,metalness:.08}),r=new zt({map:s.atticPlanks,bumpMap:s.atticPlanksBump,bumpScale:.036,color:new Xt(12892842),roughness:.95,metalness:.02}),a=new zt({map:s.bathroomTile,bumpMap:s.bathroomTileBump,bumpScale:.026,roughnessMap:s.bathroomTileRoughness,color:new Xt(13819096),roughness:.72,metalness:.06}),l=new zt({map:s.plasterCeiling,bumpMap:s.plasterCeilingBump,bumpScale:.022,roughness:.96,metalness:0}),c=new zt({map:s.darkOak,bumpMap:s.darkOakBump,bumpScale:.028,roughnessMap:s.darkOakRoughness,roughness:.82,metalness:.08}),h=new zt({map:s.rustedIron,bumpMap:s.rustedIronBump,bumpScale:.036,roughnessMap:s.rustedIronRoughness,roughness:.82,metalness:.68}),u=new zt({map:s.crateWood,bumpMap:s.crateWoodBump,bumpScale:.032,roughness:.9,metalness:.04}),d=new zt({color:11962940,emissive:new Xt(2234118),emissiveIntensity:.16,roughness:.34,metalness:.84}),p=new zt({color:6046498,roughness:.58,metalness:.72}),g=new zt({color:658190,roughness:.96,metalness:.08}),_=new zt({map:s.carpet,bumpMap:s.carpetBump,bumpScale:.022,roughness:.96,metalness:0}),m=new zt({map:s.mattress,bumpMap:s.mattressBump,bumpScale:.026,roughness:.92,metalness:0}),f=new zt({color:10134686,roughness:.32,metalness:.1}),v=new zt({map:s.portrait,roughness:.64,metalness:.06}),b=new zt({map:s.mirrorGlass,roughness:.16,metalness:.86}),x=[t,e,n,i,o,r,a,l,c,h,u,d,p,g,_,m,f,v,b];return{woodFloor:t,atticFloor:e,bathroomFloor:n,wallpaper:i,wainscot:o,atticWall:r,bathroomWall:a,plasterCeiling:l,darkOak:c,rustedIron:h,crateWood:u,brass:d,antiqueBronze:p,matteBlack:g,carpet:_,mattress:m,porcelain:f,portrait:v,mirrorGlass:b,dispose(){for(const E of x)E.dispose()}}}function qi(s){const t=pt(s,0,1);return t*t*(3-2*t)}function ge(s,t,e,n=2.4,i=!1){const o=new Nt(s,t,e),r=o.attributes.position,a=o.attributes.normal,l=o.attributes.uv;for(let c=0;c<r.count;c++){const h=Math.abs(a.getX(c)),u=Math.abs(a.getY(c)),d=l.getX(c),p=l.getY(c);h>.5?l.setXY(c,d*e/n,i?p:p*t/n):u>.5?l.setXY(c,d*s/n,p*e/n):l.setXY(c,d*s/n,i?p:p*t/n)}return l.needsUpdate=!0,o}class A_{buckets=new Map;pushGeo(t,e){let n=this.buckets.get(t);n||(n=[],this.buckets.set(t,n)),n.push(e)}addBox(t,e,n,i,o,r,a,l=2.4,c=!1){const h=n-e,u=o-i,d=a-r;if(h<=.001||u<=.001||d<=.001)return;const p=ge(h,u,d,l,c);p.translate((e+n)*.5,(i+o)*.5,(r+a)*.5),this.pushGeo(t,p)}addUnitUVBox(t,e,n,i,o,r,a){const l=n-e,c=o-i,h=a-r;if(l<=.001||c<=.001||h<=.001)return;const u=new Nt(l,c,h);u.translate((e+n)*.5,(i+o)*.5,(r+a)*.5),this.pushGeo(t,u)}addOrientedBox(t,e,n,i,o,r,a,l=0,c=0,h=0,u=2){const d=ge(e,n,i,u),p=new pe,g=new vn(l,c,h,"XYZ");p.makeRotationFromEuler(g),p.setPosition(o,r,a),d.applyMatrix4(p),this.pushGeo(t,d)}buildMeshes(t){const e=new Vt;e.name="manor_static_geometry";const n=new Set(["woodFloor","atticFloor","bathroomFloor","plasterCeiling","carpet","wainscot","portrait","mirrorGlass"]);for(const[i,o]of this.buckets.entries()){if(o.length===0)continue;const r=e_(o,!1);for(const l of o)l.dispose();if(!r)continue;r.computeBoundingSphere();const a=new ct(r,t[i]);a.name=`static_${i}`,a.receiveShadow=!0,a.castShadow=!n.has(i),e.add(a)}return e}}function ri(s,t){s.traverse(e=>{Object.assign(e.userData,t)})}function C_(s,t){const n=t.endCoord-t.startCoord,i=t.endY-t.startY,o=Math.abs(n)/16,r=i/16,a=Math.sign(n),l=t.minX+.14,c=t.maxX-.14,h=Math.hypot(Math.abs(n),i),u=Math.atan2(i,Math.abs(n))*-a;for(let _=0;_<16;_++){const m=t.startCoord+a*_*o,f=t.startCoord+a*(_+1)*o,v=Math.min(m,f),b=Math.max(m,f),x=t.startY+(_+.72)*r,E=Math.max(t.startY,x-.28);s.addBox("darkOak",l,c,E,x,v,b,1.6),s.addBox("carpet",l+.48,c-.48,x,x+.012,v+.02,b-.02,1.8)}const d=(t.minX+t.maxX)*.5,p=(t.startY+t.endY)*.5-.16,g=(t.startCoord+t.endCoord)*.5;s.addOrientedBox("darkOak",c-l,.22,h+.12,d,p,g,u,0,0,2);for(const _ of[t.minX+.19,t.maxX-.19]){s.addOrientedBox("darkOak",.12,.34,h+.15,_,p+.22,g,u,0,0,2),s.addOrientedBox("darkOak",.085,.08,h+.15,_,(t.startY+t.endY)*.5+.96,g,u,0,0,1.6);for(let m=0;m<=8;m++){const f=m/8,v=mt(t.startCoord,t.endCoord,f),b=mt(t.startY,t.endY,f),x=m===0||m===8,E=x?.055:.032;s.addBox("darkOak",_-E,_+E,b,b+.96,v-E,v+E,1.2),x&&s.addBox("brass",_-.042,_+.042,b+.96,b+1.03,v-.042,v+.042,.6)}}}function P_(s,t,e,n,i,o,r){const a=e-t,l=r-o,c=a>=l;s.addBox("darkOak",t,e,i-.09,i,o,r,1.8),s.addBox("darkOak",t,e,n,n+.1,o,r,1.8);const u=Math.max(2,Math.round((c?a:l)/.55)),d=(t+e)*.5,p=(o+r)*.5;for(let g=0;g<=u;g++){const _=g/u,m=g===0||g===u,f=m?.065:.03;if(c){const v=mt(t+.07,e-.07,_);s.addBox("darkOak",v-f,v+f,n+.1,i-.09,p-f,p+f,1.2),m&&s.addBox("brass",v-.045,v+.045,i,i+.055,p-.045,p+.045,.5)}else{const v=mt(o+.07,r-.07,_);s.addBox("darkOak",d-f,d+f,n+.1,i-.09,v-f,v+f,1.2),m&&s.addBox("brass",d-.045,d+.045,i,i+.055,v-.045,v+.045,.5)}}}function R_(s,t){if(t.material!=="wallpaper")return;const e=t.minY<2?0:t.minY<6?4:8;if(e>=8)return;const n=t.minY<=e+.08&&t.maxY>=e+3.55,i=t.minY>=e+2.35&&t.maxY>=e+3.55;if(!n&&!i)return;const o=t.maxX-t.minX,r=t.maxZ-t.minZ,a=o<.45&&r>=.4,l=r<.45&&o>=.4;if(!a&&!l)return;const c=e+3.68,h=e+3.8,u=e+.14,d=e+.96,p=e+1.03;if(a){let g=t.maxX<11.75,_=t.minX>-11.75;(t.id==="w_1f_stair_west"||t.id==="w_2f_stair_west")&&(g=!1),(t.id==="w_1f_stair_east"||t.id==="w_2f_stair_east")&&(_=!1);const m=(f,v)=>{const b=y=>v>0?[f,f+y]:[f-y,f],[x,E]=b(.038);if(s.addBox("darkOak",x,E,c,h,t.minZ,t.maxZ,2),n){const[y,P]=b(.032),[w,S]=b(.018),[M,C]=b(.038);s.addBox("darkOak",y,P,e,u,t.minZ,t.maxZ,2),s.addBox("wainscot",w,S,u,d,t.minZ,t.maxZ,1.5,!0),s.addBox("darkOak",M,C,d,p,t.minZ,t.maxZ,2)}};g&&m(t.maxX,1),_&&m(t.minX,-1)}else if(l){let g=t.maxZ<9.75,_=t.minZ>-9.75;t.id==="w_1f_stair_north"&&(g=!1),t.id==="w_2f_stair_south"&&(_=!1);const m=(f,v)=>{const b=y=>v>0?[f,f+y]:[f-y,f],[x,E]=b(.038);if(s.addBox("darkOak",t.minX,t.maxX,c,h,x,E,2),n){const[y,P]=b(.032),[w,S]=b(.018),[M,C]=b(.038);s.addBox("darkOak",t.minX,t.maxX,e,u,y,P,2),s.addBox("wainscot",t.minX,t.maxX,u,d,w,S,1.5,!0),s.addBox("darkOak",t.minX,t.maxX,d,p,M,C,2)}};g&&m(t.maxZ,1),_&&m(t.minZ,-1)}}function _i(s,t,e,n,i,o,r,a){const u=r*.5,d=a*.5,p=(P,w)=>e>0?[t+P,t+w]:[t-w,t-P],[g,_]=p(0,.055),[m,f]=p(.005,.055-.01),[v,b]=p(.004,.024),x=(P,w,S,M,C,L,D=!1)=>{n==="x"?D?s.addUnitUVBox(P,w[0],w[1],C,L,S,M):s.addBox(P,w[0],w[1],C,L,S,M,1.2):D?s.addUnitUVBox(P,S,M,C,L,w[0],w[1]):s.addBox(P,S,M,C,L,w[0],w[1],1.2)};x("darkOak",[g,_],i-u,i+u,o+d-.085,o+d),x("darkOak",[g,_],i-u,i+u,o-d,o-d+.085),x("darkOak",[g,_],i-u,i-u+.085,o-d+.085,o+d-.085),x("darkOak",[g,_],i+u-.085,i+u,o-d+.085,o+d-.085);const E=u-.085,y=d-.085;x("brass",[m,f],i-E,i+E,o+y-.022,o+y),x("brass",[m,f],i-E,i+E,o-y,o-y+.022),x("brass",[m,f],i-E,i-E+.022,o-y+.022,o+y-.022),x("brass",[m,f],i+E-.022,i+E,o-y+.022,o+y-.022),x("portrait",[v,b],i-E+.022,i+E-.022,o-y+.022,o+y-.022,!0)}function I_(s,t){for(const e of t.floorSlabs)e.floor===1?s.addBox("woodFloor",e.minX,e.maxX,-.2,0,e.minZ,e.maxZ,2.8):e.floor===2?(e.id==="slab_2f_east"?(s.addBox("woodFloor",8,12,3.9,4,-10,-5,2.8),s.addBox("bathroomFloor",8,12,3.9,4,-5,2,1.8),s.addBox("woodFloor",8,12,3.9,4,2,10,2.8)):s.addBox("woodFloor",e.minX,e.maxX,3.9,4,e.minZ,e.maxZ,2.8),s.addBox("plasterCeiling",e.minX,e.maxX,3.8,3.9,e.minZ,e.maxZ,3.6)):(s.addBox("atticFloor",e.minX,e.maxX,7.9,8,e.minZ,e.maxZ,2.8),s.addBox("plasterCeiling",e.minX,e.maxX,7.8,7.9,e.minZ,e.maxZ,3.6));s.addBox("plasterCeiling",-12.15,12.15,11.6,11.8,-10.15,10.15,3.6);for(const e of[-7.4,-4,-.6,2.8,6.2])s.addBox("darkOak",-3.88,4.88,3.62,3.8,e-.11,e+.11,2.2),s.addBox("darkOak",-3.88,4.88,7.62,7.8,e-.11,e+.11,2.2);s.addBox("darkOak",-3.88,-3.7,3.62,3.8,-9.85,9.85,2.4),s.addBox("darkOak",4.7,4.88,3.62,3.8,-9.85,9.85,2.4);for(const e of[-4,-.6,2.8])s.addBox("darkOak",-3.88,-3.78,0,3.8,e-.11,e+.11,1.8),e!==-.6&&s.addBox("darkOak",4.78,4.88,0,3.8,e-.11,e+.11,1.8);for(const e of[3.5,7])s.addBox("darkOak",-11.85,-4.12,7.64,7.8,e-.1,e+.1,2.2),s.addBox("darkOak",4.12,11.85,7.64,7.8,e-.1,e+.1,2.2);for(let e=-9.5;e<=9.5;e+=3.8)s.addBox("darkOak",e-.11,e+.11,11.32,11.6,-9.85,9.85,2.4);for(const e of t.wallMeshes){const n=e.material==="bathroomWall"?1.8:2.6;s.addBox(e.material,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ,n),R_(s,e)}for(const e of t.doors){const n=e.width*.5+.04,i=e.hingePos.y,o=i+e.height+.04;e.axis==="x"?(s.addBox("darkOak",e.centerPos.x-n-.07,e.centerPos.x-n,i,o,e.centerPos.z-.165,e.centerPos.z+.165,1.6),s.addBox("darkOak",e.centerPos.x+n,e.centerPos.x+n+.07,i,o,e.centerPos.z-.165,e.centerPos.z+.165,1.6),s.addBox("darkOak",e.centerPos.x-n-.1,e.centerPos.x+n+.1,o-.07,o+.06,e.centerPos.z-.18,e.centerPos.z+.18,1.6)):(s.addBox("darkOak",e.centerPos.x-.165,e.centerPos.x+.165,i,o,e.centerPos.z-n-.07,e.centerPos.z-n,1.6),s.addBox("darkOak",e.centerPos.x-.165,e.centerPos.x+.165,i,o,e.centerPos.z+n,e.centerPos.z+n+.07,1.6),s.addBox("darkOak",e.centerPos.x-.18,e.centerPos.x+.18,o-.07,o+.06,e.centerPos.z-n-.1,e.centerPos.z+n+.1,1.6))}s.addBox("darkOak",2.84,3.16,8,10.74,4.22,4.3,1.6),s.addBox("darkOak",2.84,3.16,8,10.74,6.7,6.78,1.6),s.addBox("darkOak",2.84,3.16,10.68,10.78,4.22,6.78,1.6);for(const e of t.slopes)C_(s,e);for(const e of t.railingMeshes)P_(s,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ);for(const e of t.propBoxes)s.addBox(e.material,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ,1.8);for(const e of t.drawers){const n=e.cabinetBox,i=e.closedPos.y-e.drawerSize.height*.52,o=e.closedPos.y+e.drawerSize.height*.52;s.addBox("darkOak",n.minX,n.maxX,n.minY,i,n.minZ,n.maxZ,1.6),s.addBox("darkOak",n.minX-.03,n.maxX+.03,o,n.maxY,n.minZ-.03,n.maxZ,1.6),s.addBox("darkOak",n.minX,n.maxX,i,o,n.maxZ-.08,n.maxZ,1.6);const r=e.closedPos.x-e.drawerSize.width*.52,a=e.closedPos.x+e.drawerSize.width*.52;s.addBox("darkOak",n.minX,r,i,o,n.minZ,n.maxZ-.08,1.6),s.addBox("darkOak",a,n.maxX,i,o,n.minZ,n.maxZ-.08,1.6);const l=(n.minX+n.maxX)*.5;s.addBox("brass",l-.14,l+.14,n.minY+.36,n.minY+.4,n.minZ-.03,n.minZ,.5)}s.addBox("carpet",-1.25,1.25,.002,.012,-5.8,9.2,2.2),s.addBox("carpet",-1,1,4.002,4.012,-6.2,7.2,2.2),_i(s,-3.88,1,"x",1.1,2.02,1.32,1.56),_i(s,-3.88,1,"x",-2.3,2.02,1.18,1.44),_i(s,-9.85,1,"z",-2.15,2.05,1.24,1.5),_i(s,-9.85,1,"z",2.15,2.05,1.24,1.5),_i(s,11.85,-1,"x",-5.4,2.02,1.28,1.52),_i(s,4.88,-1,"x",-2.7,6.02,1.24,1.48),_i(s,-3.88,1,"x",2.9,6.02,1.22,1.46),s.addBox("darkOak",-.46,.46,2.55,2.68,-9.82,-9.16,1.4),s.addBox("brass",-.24,.24,1.92,2.38,-9.23,-9.19,.6),s.addBox("porcelain",-.19,.19,1.97,2.33,-9.2,-9.18,.6),s.addBox("rustedIron",-.02,.02,2.14,2.28,-9.185,-9.17,.4),s.addBox("rustedIron",0,.12,2.13,2.165,-9.185,-9.17,.4),s.addBox("brass",-.06,.06,.92,1.06,-9.23,-9.19,.4),s.addBox("brass",-.015,.015,1.06,1.72,-9.23,-9.2,.4),s.addBox("darkOak",11.79,11.85,5.12,6.28,-2.18,-.82,1.2),s.addBox("brass",11.78,11.8,5.18,6.22,-2.12,-.88,.8),s.addUnitUVBox("mirrorGlass",11.77,11.79,5.22,6.18,-2.08,-.92),s.addBox("rustedIron",11.2,11.68,4.92,4.95,-1.85,-1.15,.8),s.addBox("brass",11.64,11.74,4.92,5.12,-1.54,-1.46,.6),s.addBox("brass",11.54,11.7,5.08,5.12,-1.53,-1.47,.6)}function L_(s,t){const e=new Vt;e.name=`door_pivot_${s.id}`,e.position.set(s.hingePos.x,s.hingePos.y,s.hingePos.z),e.rotation.y=s.closedYaw;const n=new Vt;n.name=`door_mesh_${s.id}`;const i=ge(s.width,s.height,s.thickness,1.8),o=new ct(i,t.darkOak);o.position.set(s.width*.5,s.height*.5,0),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const r=ge(s.width-.18,.14,s.thickness+.025,1.6);for(const u of[.35,1.25,s.height-.25]){const d=new ct(r,t.darkOak);d.position.set(s.width*.5,u,0),d.castShadow=!0,d.receiveShadow=!0,n.add(d)}const a=new Nt(.06,.22,s.thickness+.03),l=new ct(a,t.brass);l.position.set(s.width-.16,1.05,0),n.add(l);const c=new Me(.042,10,8);for(const u of[-1,1]){const d=new ct(c,t.brass);d.position.set(s.width-.16,1.05,u*(s.thickness*.5+.055)),n.add(d)}const h=new Nt(.06,.16,s.thickness+.03);for(const u of[.42,1.28,2.12]){const d=new ct(h,t.rustedIron);d.position.set(.03,u,0),n.add(d)}return e.add(n),ri(e,{interactKind:"door",doorId:s.id}),{id:s.id,name:s.name,floor:s.floor,hingePos:{...s.hingePos},centerPos:{...s.centerPos},colliderId:s.colliderId,pivot:e,mesh:n,closedYaw:s.closedYaw,openYaw:s.openYaw,isOpen:!1,openProgress:0}}function D_(s,t){const{width:e,height:n,depth:i}=s.drawerSize,o=.035,r=new Vt;r.name=`drawer_${s.id}`,r.position.set(s.closedPos.x,s.closedPos.y,s.closedPos.z);const a=(l,c,h,u,d,p,g)=>{const _=new ct(new Nt(l,c,h),g);_.position.set(u,d,p),_.castShadow=!0,_.receiveShadow=!0,r.add(_)};return a(e+.04,n,o*1.3,0,0,-i*.5,t.darkOak),a(e-o*2,o,i-o,0,-n*.5+o*.5,0,t.crateWood),a(o,n-.02,i,-e*.5+o*.5,0,0,t.darkOak),a(o,n-.02,i,e*.5-o*.5,0,0,t.darkOak),a(e,n-.02,o,0,0,i*.5-o*.5,t.darkOak),a(.24,.036,.05,0,.01,-i*.5-.04,t.brass),ri(r,{interactKind:"drawer",drawerId:s.id}),{id:s.id,name:s.name,floor:s.floor,room:s.room,mesh:r,closedPos:{...s.closedPos},openOffset:{...s.openOffset},isOpen:!1,openProgress:0,itemAnchorClosed:{...s.itemAnchorClosed},itemAnchorOpen:{...s.itemAnchorOpen}}}function k_(s,t){const e=new Vt;e.name=`wardrobe_${s.id}`;const n=s.wardrobeCenter??s.insidePos;e.position.set(n.x,n.y,n.z),e.rotation.y=s.wardrobeRotY??0;const i=1.28,o=2.32,r=1.04,a=.075,l=(_,m,f,v,b,x,E,y)=>{const P=new ct(ge(m,f,v,1.8),y);P.position.set(b,x,E),P.castShadow=!0,P.receiveShadow=!0,_.add(P)};l(e,i,o,a,0,o*.5,-r*.5+a*.5,t.darkOak),l(e,a,o,r-a,-i*.5+a*.5,o*.5,a*.5,t.darkOak),l(e,a,o,r-a,i*.5-a*.5,o*.5,a*.5,t.darkOak),l(e,i+.08,.1,r+.06,0,o-.05,.01,t.darkOak),l(e,i+.04,.08,r+.02,0,.04,0,t.darkOak);const c=new Vt;c.name=`wardrobe_door_${s.id}`,c.position.set(-i*.5+a,0,r*.5-.04);const h=i-a*2,u=0;l(c,h,.62,.045,h*.5,.39,u,t.darkOak),l(c,h,.24,.045,h*.5,2.1,u,t.darkOak),l(c,.09,1.3,.045,.045,1.34,u,t.darkOak),l(c,.09,1.3,.045,h-.045,1.34,u,t.darkOak);const d=h*.5,p=[-.42,-.31,-.2,-.095,.095,.2,.31,.42];for(const _ of p)l(c,.052,1.28,.032,d+_,1.34,u,t.darkOak);const g=new Me(.03,8,8);for(const _ of[d-.08,d+.08]){const m=new ct(g,t.brass);m.position.set(_,1.12,.045),c.add(m)}return e.add(c),ri(e,{interactKind:"wardrobe",hideSpotId:s.id}),{id:s.id,name:s.name,type:"wardrobe",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},mesh:e,doorPivot:c}}function z_(s,t,e){const n=new Vt;n.name=`hide_bed_${s.id}`;const i=s.furnitureBox,o=(s.floor-1)*Ns,r=i.maxX-i.minX,a=i.maxZ-i.minZ,l=(i.minX+i.maxX)*.5,c=(i.minZ+i.maxZ)*.5,h=i.minY,u=new zt({color:7021098,map:t.carpet.map,roughness:.92,metalness:.02}),d=new zt({color:12892842,roughness:.9,metalness:0}),p=new zt({color:14011580,roughness:.88,metalness:0});e.push(u,d,p);const g=(st,W,O,X,ft,rt=0,wt=0,Ft=0)=>{const Lt=new ct(st,W);return Lt.position.set(O,X,ft),(rt||wt||Ft)&&Lt.rotation.set(rt,wt,Ft),Lt.castShadow=!0,Lt.receiveShadow=!0,n.add(Lt),Lt},_=.13,m=1.66,f=1.02,v=ge(_,m,_,1.4),b=ge(_,f,_,1.4),x=new Nt(_+.04,.05,_+.04),E=new Me(.058,10,8);for(const st of[i.minX+.075,i.maxX-.075])g(v,t.darkOak,st,o+m*.5,i.maxZ-.075),g(x,t.darkOak,st,o+m-.04,i.maxZ-.075),g(E,t.brass,st,o+m+.045,i.maxZ-.075),g(b,t.darkOak,st,o+f*.5,i.minZ+.075),g(x,t.darkOak,st,o+f-.04,i.minZ+.075),g(E,t.brass,st,o+f+.045,i.minZ+.075);const y=1.04,P=h;g(ge(r-.24,y,.09,1.8),t.darkOak,l,P+y*.5,i.maxZ-.08),g(ge(r-.14,.11,.14,1.6),t.darkOak,l,P+y+.04,i.maxZ-.08);for(const st of[-.74,0,.74])g(ge(.58,.68,.04,1.4),t.crateWood,l+st,P+.54,i.maxZ-.135);const w=.44;g(ge(r-.24,w,.08,1.8),t.darkOak,l,h+w*.5,i.minZ+.08),g(ge(r-.16,.07,.12,1.6),t.darkOak,l,h+w+.025,i.minZ+.08);const S=.16,M=ge(.08,S,a-.24,1.6);g(M,t.darkOak,i.minX+.06,h+S*.5,c),g(M,t.darkOak,i.maxX-.06,h+S*.5,c);const C=ge(r-.22,.035,.14,1.4);for(let st=0;st<7;st++){const W=mt(i.minZ+.28,i.maxZ-.28,st/6);g(C,t.crateWood,l,h+.045,W)}const L=h+.07,D=.26;g(ge(r-.22,D,a-.24,1.6),t.mattress,l,L+D*.5,c);const F=L+D;g(new Nt(r-.2,.045,.42),d,l,F+.018,c+.26);const z=a*.64,U=i.minZ+.12+z*.5;g(new Nt(r-.16,.06,z),u,l,F+.03,U);const G=new Nt(.055,.34,z-.04);g(G,u,i.minX+.055,F-.13,U,0,0,.04),g(G,u,i.maxX-.055,F-.13,U,0,0,-.04),g(new Nt(r-.22,.22,.05),u,l,F-.07,i.minZ+.115);const V=new Me(.42,12,8);g(V,p,l-.58,F+.13,i.maxZ-.42,.34,.08,.04).scale.set(1.12,.34,.68),g(V,p,l+.56,F+.13,i.maxZ-.44,.3,-.12,-.03).scale.set(1.08,.32,.66);const j=new ct(new Nt(2.5,.016,1.05),t.carpet);return j.position.set(l,o+.008,i.minZ-.58),j.receiveShadow=!0,n.add(j),ri(n,{interactKind:"bed",hideSpotId:s.id}),{id:s.id,name:s.name,type:"bed",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},mesh:n}}function F_(s,t){const e=new Vt;e.name=`hide_furniture_${s.id}`;const n=s.furnitureBox,i=s.insidePos.y,o=n.maxX-n.minX,r=n.maxY-n.minY,a=n.maxZ-n.minZ,l=(n.minX+n.maxX)*.5,c=(n.minZ+n.maxZ)*.5,h=new ct(ge(o,r,a,1.8),t.darkOak);h.position.set(l,n.minY+r*.5,c),h.castShadow=!0,h.receiveShadow=!0,e.add(h);const u=.11,d=n.minY-i,p=ge(u,d,u,1.2),g=[[n.minX+u*.6,n.minZ+u*.6],[n.maxX-u*.6,n.minZ+u*.6],[n.minX+u*.6,n.maxZ-u*.6],[n.maxX-u*.6,n.maxZ-u*.6]];for(const[_,m]of g){const f=new ct(p,t.darkOak);f.position.set(_,i+d*.5,m),f.castShadow=!0,f.receiveShadow=!0,e.add(f)}return ri(e,{interactKind:"under_furniture",hideSpotId:s.id}),{id:s.id,name:s.name,type:"under_furniture",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},zone:s.zone?{...s.zone}:void 0,mesh:e}}function U_(s,t){const e=new Vt;e.name="main_exit_door_rig",e.position.set(s.x,s.y,s.z);const n=new ct(ge(.24,3.05,.32,1.6),t.darkOak);n.position.set(-1.12,1.525,-.04),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new ct(ge(.24,3.05,.32,1.6),t.darkOak);i.position.set(1.12,1.525,-.04),i.castShadow=!0,i.receiveShadow=!0,e.add(i);const o=new ct(ge(2.56,.44,.38,1.6),t.rustedIron);o.position.set(0,2.98,-.08),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const r=new Vt;r.name="exit_door_pivot",r.position.set(-.98,0,0);const a=new Vt,l=new ct(ge(1.96,2.74,.12,1.8),t.darkOak);l.position.set(.98,1.37,0),l.castShadow=!0,l.receiveShadow=!0,a.add(l);for(const z of[.45,1.37,2.28]){const U=new ct(new Nt(1.92,.1,.15),t.rustedIron);U.position.set(.98,z,0),a.add(U)}const c=new Vt;c.name="exit_lock_cylinder",c.position.set(1.64,1.15,-.09);const h=new ct(new Nt(.22,.34,.04),t.brass);c.add(h);const u=new ct(new Yt(.055,.055,.07,14),t.brass);u.rotation.x=Math.PI*.5,u.position.z=-.035,c.add(u);const d=new zt({color:13378082,emissive:new Xt(16722466),emissiveIntensity:1.6,roughness:.3}),p=new ct(new Me(.032,10,8),d);p.position.set(0,.11,-.03),c.add(p),a.add(c),r.add(a),e.add(r);const g=1.38,_=2.66,m=new Vt;m.name="exit_iron_shutter",m.position.set(0,g,-.14);const f=new ct(ge(2.04,2.72,.06,1.4),t.rustedIron);f.castShadow=!0,f.receiveShadow=!0,m.add(f);for(let z=-1.15;z<=1.15;z+=.32){const U=new ct(new Nt(2.08,.045,.09),t.rustedIron);U.position.y=z,m.add(U)}e.add(m);const v=new ct(new Yt(.075,.082,.06,12),t.rustedIron);v.rotation.x=Math.PI*.5,v.position.set(-1.12,2.55,-.18),e.add(v);const b=new zt({color:13378082,emissive:new Xt(16720418),emissiveIntensity:1.8,roughness:.25}),x=new ct(new Me(.052,12,10),b);x.position.set(-1.12,2.55,-.22),e.add(x);const E=new Vt;E.name="exit_iron_chains",E.position.set(0,1.25,-.21);const y=new Xn(.068,.02,8,14),P=new Xn(.075,.022,8,14);for(const z of[.42,-.42]){for(const U of[-1,1]){const G=U*1.04,V=new ct(P,t.rustedIron);V.position.set(Math.cos(z)*G,Math.sin(z)*G,.03),V.rotation.y=Math.PI*.5,E.add(V)}for(let U=-9;U<=9;U++){const G=new ct(y,t.rustedIron),V=U*.11;G.position.set(Math.cos(z)*V,Math.sin(z)*V,0),G.scale.set(1.28,.78,1),G.rotation.z=z,Math.abs(U)%2===1&&(G.rotation.x=Math.PI*.48),G.castShadow=!0,E.add(G)}}const w=new Vt;w.position.set(0,-.04,-.045);const S=new ct(new Nt(.22,.24,.088),t.antiqueBronze);S.castShadow=!0,w.add(S);const M=new ct(new Nt(.236,.06,.096),t.rustedIron);M.position.y=.055,w.add(M);const C=new ct(new Nt(.234,.042,.094),t.rustedIron);C.position.y=-.09,w.add(C);const L=new ct(new Yt(.022,.022,.02,10),t.matteBlack);L.rotation.x=Math.PI*.5,L.position.set(0,-.005,-.042),w.add(L);const D=new ct(new Nt(.018,.052,.02),t.matteBlack);D.position.set(0,-.035,-.042),w.add(D);const F=new ct(new Xn(.078,.023,10,18,Math.PI),t.rustedIron);return F.position.set(0,.115,0),F.castShadow=!0,w.add(F),E.add(w),e.add(E),ri(e,{interactKind:"exit",id:"main_exit"}),{group:e,position:{...s},doorPivot:r,doorMesh:a,shutterMesh:m,shutterClosedY:g,shutterOpenY:_,shutterLightMat:b,chainGroup:E,lockCylinderMesh:c,lockLightMat:d}}function O_(s,t){const e=new Vt;e.name="breaker_box_rig",e.position.set(s.x,s.y,s.z);const n=new ct(ge(.78,.98,.28,1),t.rustedIron);n.position.set(0,0,-.1),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new ct(new Nt(.64,.82,.04),new zt({color:1711392,roughness:.7,metalness:.5}));i.position.set(0,0,.04),e.add(i);for(const g of[-.22,.22]){const _=new ct(new Yt(.032,.032,1.9,8),t.rustedIron);_.position.set(g,1.4,-.12),e.add(_)}const o=new ct(new Nt(.16,.28,.06),t.porcelain);o.position.set(-.16,.04,.06),e.add(o);const r=new zt({color:15116338,emissive:new Xt(6699528),emissiveIntensity:.7,roughness:.35,metalness:.55}),a=new ct(new Yt(.042,.042,.22,12),r);a.position.set(-.16,.04,.095),a.visible=!1,e.add(a);const l=new Vt;l.position.set(.18,.02,.06),l.rotation.x=.65;const c=new ct(new Nt(.04,.04,.22),t.rustedIron);c.position.set(0,0,.11),l.add(c);const h=new ct(new Yt(.028,.028,.18,10),new zt({color:10888738,roughness:.5,metalness:.2}));h.rotation.z=Math.PI*.5,h.position.set(0,0,.22),l.add(h),e.add(l);const u=new zt({color:16721446,emissive:new Xt(16720418),emissiveIntensity:2.2,roughness:.2}),d=new ct(new Me(.055,10,8),u);d.position.set(0,.32,.075),e.add(d);const p=new Ls(16721446,10,13,1.4);return p.castShadow=!1,p.position.set(0,.25,.35),e.add(p),ri(e,{interactKind:"breaker",id:"breaker_box"}),{group:e,position:{...s},leverPivot:l,fuseMesh:a,statusLightMat:u,indicatorLight:p}}function N_(s,t,e){const n=new Vt;n.name="sealed_crate_rig",n.position.set(s.x,s.y,s.z);const i=1.18,o=.9,r=1.08,a=.08,l=(p,g,_,m,f,v)=>{const b=new ct(ge(p,g,_,1.4),e.crateWood);b.position.set(m,f,v),b.castShadow=!0,b.receiveShadow=!0,n.add(b)};l(i,o,a,0,o*.5,-r*.5+a*.5),l(i,o,a,0,o*.5,r*.5-a*.5),l(a,o,r-a*2,-i*.5+a*.5,o*.5,0),l(a,o,r-a*2,i*.5-a*.5,o*.5,0),l(i-a*2,.08,r-a*2,0,.44,0);const c=new ct(ge(i+.04,.07,r+.04,1.4),e.crateWood);c.position.set(0,o+.02,0),c.castShadow=!0,c.receiveShadow=!0,n.add(c);const h=new Vt;h.name="sealed_crate_planks";const u=[[i+.14,.045,.16,0,o+.075,-.18,.24],[i+.14,.045,.16,0,o+.075,.18,-.22],[i+.12,.14,.045,0,o*.68,-r*.5-.025,.12]];for(const[p,g,_,m,f,v,b]of u){const x=new ct(ge(p,g,_,1.2),e.darkOak);x.position.set(m,f,v),f>o?x.rotation.y=b:x.rotation.z=b,x.castShadow=!0,h.add(x)}const d=new Yt(.018,.018,.03,6);for(const[p,g]of[[-.44,-.26],[.44,-.09],[-.44,.26],[.44,.09]]){const _=new ct(d,e.rustedIron);_.position.set(p,o+.1,g),h.add(_)}return n.add(h),ri(n,{interactKind:"crate",id:"sealed_crate"}),{group:n,position:{...s},planksGroup:h,lidMesh:c,keyAnchorPos:{...t}}}function B_(s){const e=new Float32Array(720),n=new Float32Array(720),i=new Float32Array(240);let o=424299;const r=()=>{o=o+1831565813>>>0;let h=Math.imul(o^o>>>15,1|o);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296};for(let h=0;h<240;h++){const d=h%3*Ns,p=-11.2+r()*22.4,g=d+.45+r()*3.1,_=-9.2+r()*18.4;n[h*3]=p,n[h*3+1]=g,n[h*3+2]=_,e[h*3]=p,e[h*3+1]=g,e[h*3+2]=_,i[h]=r()*Math.PI*2}const a=new ke;a.setAttribute("position",new Je(e,3));const l=new Vc({map:s,color:15129284,size:.085,sizeAttenuation:!0,transparent:!0,opacity:.3,depthWrite:!1,blending:Lo}),c=new Gc(a,l);return c.name="manor_dust_motes",c.frustumCulled=!1,{points:c,basePositions:n,phases:i,material:l}}function V_(s,t,e){const n=[],i=new id(7374512,2893088,.9);s.add(i);const o=new ld(2634569,.34);s.add(o);const r=(v,b,x)=>{const E=new Nc({map:e.softHalo,color:v,transparent:!0,opacity:x,depthWrite:!1,blending:Lo}),y=new yu(E);return y.scale.set(b,b,1),{sprite:y,mat:E}},a=(v,b,x,E,y,P,w,S,M,C,L,D,F=!1)=>{const z=new Vt;z.name=v,z.position.set(b,x,y);const U=Math.max(.24,x-E),G=Math.max(.12,U-.12),V=new ct(new Yt(.14,.08,.05,12),t.rustedIron);V.position.y=-.025,z.add(V);const Z=new ct(new Yt(.015,.015,G,8),t.rustedIron);if(Z.position.y=-G*.5,z.add(Z),F){const X=new ct(new Xn(.36,.018,8,20),t.rustedIron);X.rotation.x=Math.PI*.5,X.position.y=-G+.02,z.add(X);for(let ft=0;ft<4;ft++){const rt=ft*Math.PI/2,wt=new ct(new Nt(.36,.016,.016),t.rustedIron);wt.position.set(Math.cos(rt)*.18,-G+.02,Math.sin(rt)*.18),wt.rotation.y=-rt,z.add(wt);const Ft=new ct(new Yt(.022,.018,.055,8),t.brass);Ft.position.set(Math.cos(rt)*.36,-G+.05,Math.sin(rt)*.36),z.add(Ft)}}if(D){const X=new ct(new zs(.24,.14,12,1,!0),t.rustedIron);X.position.y=-G+.01,z.add(X)}const K=new zt({color:C,emissive:new Xt(L),emissiveIntensity:2,roughness:.2}),j=new ct(new Me(.052,10,8),K);j.position.y=-G-.05,z.add(j);const{sprite:st,mat:W}=r(P,.95,.36);st.position.y=-G-.05,z.add(st);const O=new Ls(P,w,S,M);return O.castShadow=!1,O.position.set(0,-(x-E),0),z.add(O),s.add(z),{light:O,bulbMat:K,haloMat:W}},l=(v,b,x,E,y,P,w)=>{const S=new Vt;S.name=v,S.position.set(b,x,E);const M=new ct(new Nt(.04,.3,.15),t.rustedIron);S.add(M);const C=new ct(new Nt(.14,.035,.04),t.rustedIron);C.position.set(y*.07,-.02,0),S.add(C);const L=new zt({color:P,emissive:new Xt(w),emissiveIntensity:2.2,roughness:.22});n.push(L);const D=new ct(new Yt(.065,.048,.18,12),L);D.position.set(y*.12,.06,0),S.add(D);const F=new ct(new zs(.085,.06,10),t.rustedIron);F.position.set(y*.12,.175,0),S.add(F);const{sprite:z,mat:U}=r(w,.78,.34);z.position.set(y*.14,.06,0),S.add(z),n.push(U),s.add(S)},{light:c,bulbMat:h,haloMat:u}=a("lamp_1f_foyer",0,3.8,3.12,8.15,16758896,10.5,16,1.4,16765850,16755026,!0,!0),d=a("lamp_1f_central_hall",0,3.8,3.3,-1.8,14524256,10.5,15.5,1.4,15911317,14524256,!0,!0);n.push(d.bulbMat,d.haloMat);const p=a("lamp_1f_kitchen",-8,3.8,3.3,4,14198898,9.5,14,1.4,15781024,14198898,!0);n.push(p.bulbMat,p.haloMat);const g=new Ls(15244114,13,16,1.4);g.castShadow=!1,g.position.set(6.5,3.25,-1.2),s.add(g),l("sconce_1f_2f_stair",7.86,3.2,-1.2,-1,16765594,15244114);const _=new Ls(14718552,13,16,1.4);_.castShadow=!1,_.position.set(-6.5,7.2,-2.2),s.add(_),l("sconce_2f_3f_stair",-7.86,7.2,-2.2,1,16764052,14718552);const m=a("lamp_2f_gallery",0,7.8,7.2,2,8230596,10.5,16,1.4,12900602,8230596,!1,!0);n.push(m.bulbMat,m.haloMat);const f=a("lamp_3f_attic_worklamp",8.2,11.6,10.8,5.5,14723170,11.5,15,1.4,16109724,14723170,!0);return n.push(f.bulbMat,f.haloMat),{foyerLight:c,foyerBulbMat:h,foyerHaloMat:u,extraMaterials:n}}class G_{root;floorSlabs;slopes;colliders;doors;drawers;hideSpots;itemSpawns;waypoints;exitRig;breakerRig;crateRig;textures;materials;colliderById;doorById;drawerById;foyerLight;foyerBulbMat;foyerHaloMat;fixtureMaterials;dustPoints;dustBasePositions;dustPhases;elapsedTime=0;crateOpened=!1;crateOpenProgress=0;breakerPowerOn=!1;breakerLeverProgress=0;exitShutterTarget=!1;exitShutterProgress=0;exitDoorOpened=!1;exitDoorProgress=0;constructor(t,e=rh()){this.root=new Vt,this.root.name="hollow_manor_world",this.textures=T_(),this.materials=E_(this.textures),this.floorSlabs=e.floorSlabs.map(h=>({...h})),this.slopes=e.slopes.map(h=>({...h})),this.colliders=e.staticColliders.map(h=>({...h})),this.itemSpawns=e.itemSpawns.map(h=>({...h,allowedItems:[...h.allowedItems],position:{...h.position}})),this.waypoints=e.waypoints.map(h=>({...h,neighbors:[...h.neighbors]})),this.colliderById=new Map(this.colliders.map(h=>[h.id,h]));const n=new A_;I_(n,e),this.root.add(n.buildMeshes(this.materials)),this.doors=e.doors.map(h=>{const u=L_(h,this.materials);return this.root.add(u.pivot),u}),this.doorById=new Map(this.doors.map(h=>[h.id,h])),this.drawers=e.drawers.map(h=>{const u=D_(h,this.materials);return this.root.add(u.mesh),u}),this.drawerById=new Map(this.drawers.map(h=>[h.id,h]));const i=[];this.hideSpots=e.hideSpots.map(h=>{const u=h.type==="wardrobe"?k_(h,this.materials):h.type==="bed"?z_(h,this.materials,i):F_(h,this.materials);return this.root.add(u.mesh),u}),this.exitRig=U_(e.exitDoorPos,this.materials),this.root.add(this.exitRig.group),this.breakerRig=O_(e.breakerBoxPos,this.materials),this.root.add(this.breakerRig.group),this.crateRig=N_(e.sealedCratePos,e.sealedCrateKeyAnchor,this.materials),this.root.add(this.crateRig.group);const{foyerLight:o,foyerBulbMat:r,foyerHaloMat:a,extraMaterials:l}=V_(this.root,this.materials,this.textures);this.foyerLight=o,this.foyerBulbMat=r,this.foyerHaloMat=a;const c=B_(this.textures.dustMote);this.dustPoints=c.points,this.dustBasePositions=c.basePositions,this.dustPhases=c.phases,this.root.add(this.dustPoints),this.fixtureMaterials=[...l,...i,c.material],t&&(t.background=new Xt(592916),t.fog=new Fa(592916,.038),t.add(this.root))}update(t){const e=pt(t,0,.1);this.elapsedTime+=e;const n=this.elapsedTime,i=.86+.1*Math.sin(n*7.3)+.06*Math.sin(n*23.7)+(Math.sin(n*3.1)>.96?-.38:0),o=pt(i,.45,1.08);this.foyerLight.intensity=10.5*o,this.foyerBulbMat.emissiveIntensity=1.8*o,this.foyerHaloMat.opacity=.36*o;const r=this.dustPoints.geometry.getAttribute("position"),a=r.array,l=this.dustBasePositions,c=this.dustPhases,h=c.length;for(let f=0;f<h;f++){const v=c[f],b=f*3;a[b]=l[b]+Math.sin(n*.28+v)*.18,a[b+1]=l[b+1]+Math.cos(n*.21+v*1.3)*.14,a[b+2]=l[b+2]+Math.sin(n*.24+v*.7)*.18}r.needsUpdate=!0;const u=3.6;for(const f of this.doors){const v=f.isOpen?1:0;if(f.openProgress!==v){const b=v-f.openProgress,x=u*e;f.openProgress=Math.abs(b)<=x?v:f.openProgress+Math.sign(b)*x,f.pivot.rotation.y=mt(f.closedYaw,f.openYaw,qi(f.openProgress))}this.syncDoorCollider(f)}const d=4.2;for(const f of this.drawers){const v=f.isOpen?1:0;if(f.openProgress!==v){const b=v-f.openProgress,x=d*e;f.openProgress=Math.abs(b)<=x?v:f.openProgress+Math.sign(b)*x;const E=qi(f.openProgress);f.mesh.position.set(f.closedPos.x+f.openOffset.x*E,f.closedPos.y+f.openOffset.y*E,f.closedPos.z+f.openOffset.z*E)}}const p=this.crateOpened?1:0;if(this.crateOpenProgress!==p){const f=p-this.crateOpenProgress,v=3*e;this.crateOpenProgress=Math.abs(f)<=v?p:this.crateOpenProgress+Math.sign(f)*v,this.applyCrateLidPose(this.crateOpenProgress)}const g=this.breakerPowerOn?1:0;if(this.breakerLeverProgress!==g){const f=g-this.breakerLeverProgress,v=5*e;this.breakerLeverProgress=Math.abs(f)<=v?g:this.breakerLeverProgress+Math.sign(f)*v,this.breakerRig.leverPivot.rotation.x=mt(.65,-.65,qi(this.breakerLeverProgress))}const _=this.exitShutterTarget?1:0;if(this.exitShutterProgress!==_){const f=_-this.exitShutterProgress,v=1.35*e;this.exitShutterProgress=Math.abs(f)<=v?_:this.exitShutterProgress+Math.sign(f)*v,this.applyShutterPose(this.exitShutterProgress)}const m=this.exitDoorOpened?1:0;if(this.exitDoorProgress!==m){const f=m-this.exitDoorProgress,v=1.8*e;this.exitDoorProgress=Math.abs(f)<=v?m:this.exitDoorProgress+Math.sign(f)*v,this.exitRig.doorPivot.rotation.y=mt(0,-1.45,qi(this.exitDoorProgress))}}syncDoorCollider(t){const e=this.colliderById.get(t.colliderId);if(!e)return;const n=t.openProgress<.5;e.enabled=n,e.blocksVision=n}applyCrateLidPose(t){const e=qi(t);this.crateRig.lidMesh.position.set(mt(0,.72,e),mt(.92,.44,e),mt(0,.16,e)),this.crateRig.lidMesh.rotation.z=mt(0,-1.18,e)}applyShutterPose(t){const e=qi(t);this.exitRig.shutterMesh.position.y=mt(this.exitRig.shutterClosedY,this.exitRig.shutterOpenY,e),this.exitRig.shutterMesh.scale.y=mt(1,.14,e)}setDoorOpen(t,e){const n=this.doorById.get(t);n&&(n.isOpen=e,this.syncDoorCollider(n))}toggleDrawer(t){const e=this.drawerById.get(t);return e?(e.isOpen=!e.isOpen,e.isOpen):!1}setCrateOpened(t){this.crateOpened=t,this.crateRig.planksGroup.visible=!t}setBreakerState(t,e){this.breakerRig.fuseMesh.visible=t,this.breakerPowerOn=e,e?(this.breakerRig.statusLightMat.color.setHex(2680936),this.breakerRig.statusLightMat.emissive.setHex(2287716),this.breakerRig.indicatorLight.color.setHex(2812010),this.breakerRig.indicatorLight.intensity=10):t?(this.breakerRig.statusLightMat.color.setHex(15775792),this.breakerRig.statusLightMat.emissive.setHex(15641122),this.breakerRig.indicatorLight.color.setHex(15771688),this.breakerRig.indicatorLight.intensity=10):(this.breakerRig.statusLightMat.color.setHex(16721446),this.breakerRig.statusLightMat.emissive.setHex(16720418),this.breakerRig.indicatorLight.color.setHex(16721446),this.breakerRig.indicatorLight.intensity=10)}setExitLockVisuals(t,e){this.exitShutterTarget=t.shutterOpen,this.exitRig.chainGroup.visible=!t.chainCut,this.exitDoorOpened=e,t.shutterOpen?(this.exitRig.shutterLightMat.color.setHex(2289254),this.exitRig.shutterLightMat.emissive.setHex(2289254)):(this.exitRig.shutterLightMat.color.setHex(13378082),this.exitRig.shutterLightMat.emissive.setHex(16720418)),t.mainUnlocked?(this.exitRig.lockLightMat.color.setHex(2289254),this.exitRig.lockLightMat.emissive.setHex(2289254)):(this.exitRig.lockLightMat.color.setHex(13378082),this.exitRig.lockLightMat.emissive.setHex(16722466));const n=this.colliderById.get("col_exit_door");n&&(n.enabled=!e,n.blocksVision=!e)}resetDynamicWorld(){for(const t of this.doors)t.isOpen=!1,t.openProgress=0,t.pivot.rotation.y=t.closedYaw,this.syncDoorCollider(t);for(const t of this.drawers)t.isOpen=!1,t.openProgress=0,t.mesh.position.set(t.closedPos.x,t.closedPos.y,t.closedPos.z);for(const t of this.hideSpots)t.doorPivot&&(t.doorPivot.rotation.y=0);this.crateOpened=!1,this.crateOpenProgress=0,this.crateRig.planksGroup.visible=!0,this.applyCrateLidPose(0),this.breakerPowerOn=!1,this.breakerLeverProgress=0,this.breakerRig.leverPivot.rotation.x=.65,this.setBreakerState(!1,!1),this.exitShutterTarget=!1,this.exitShutterProgress=0,this.applyShutterPose(0),this.exitDoorOpened=!1,this.exitDoorProgress=0,this.exitRig.doorPivot.rotation.y=0,this.setExitLockVisuals({shutterOpen:!1,chainCut:!1,mainUnlocked:!1},!1)}dispose(){this.root.traverse(t=>{(t instanceof ct||t instanceof Gc)&&t.geometry.dispose()}),this.exitRig.shutterLightMat.dispose(),this.exitRig.lockLightMat.dispose(),this.breakerRig.statusLightMat.dispose(),this.foyerBulbMat.dispose(),this.foyerHaloMat.dispose();for(const t of this.fixtureMaterials)t.dispose();this.materials.dispose(),this.textures.dispose()}}function H_(s){return new G_(s)}const cc={position:{x:0,y:100,z:0},yaw:0,floor:3,state:"patrol",distanceToPlayer:999,hasLineOfSight:!1,pathLength:0,witnessedHideSpotId:null};function W_(s){const t=new wa(s);t.compileCubemapShader();const e=new Oc;e.background=new Xt(592915);const n=new Hs(1,1),i=[],o=(u,d=1)=>{const p=new Xt(u).multiplyScalar(d),g=new za({color:p,side:Ke,toneMapped:!1});return i.push(g),g},r=(u,d,p,g,_,m,f,v,b)=>{const x=new ct(n,o(m,f));x.position.set(u,d,p),x.scale.set(g,_,1),v!==void 0||b!==void 0?x.rotation.set(v??0,b??0,0):x.lookAt(0,0,0),e.add(x)};r(0,-3.2,0,14,14,1643021,1,-Math.PI*.5,0),r(0,4.4,0,14,14,1053466,1,Math.PI*.5,0),r(0,.6,-6.6,14,8,1315607,1,0,0),r(0,.6,6.6,14,8,1446420,1,0,Math.PI),r(-6.6,.6,0,14,8,1119518,1,0,Math.PI*.5),r(6.6,.6,0,14,8,1577744,1,0,-Math.PI*.5),r(0,-3.05,.4,5.4,5.4,2891798,.9,-Math.PI*.5,0),r(0,4.15,-.7,2.3,2.3,16760434,4.2,Math.PI*.5,0),r(4,2.5,2.4,1.35,1.65,16754773,2.8),r(-4.1,1.9,-2.6,1.15,1.35,15900496,2.2),r(-6.25,1.5,1.8,2.4,3.6,7115480,2.6),r(5.9,1.7,-3.1,2,3,5930690,2),r(.3,2.3,-6.25,3.2,1.8,7707100,1.6);const a=t.fromScene(e,.04),l=a.texture;e.clear(),n.dispose();for(const u of i)u.dispose();t.dispose();let c=!1;const h=()=>{c||(c=!0,l.removeEventListener("dispose",h),a.dispose())};return l.addEventListener("dispose",h),l}function X_(){const s=document.getElementById("game-canvas"),t=document.getElementById("ui-layer");if(!s||!t)throw new Error("Missing #game-canvas or #ui-layer root elements.");const e=new q0({canvas:s,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=uc,e.toneMapping=fc,e.toneMappingExposure=1.28;const n=new Oc,i=W_(e);n.environment=i,n.environmentIntensity=.52;const o=H_(n),r=new Ng(n),a=new Zg,l=J0();let c="menu",h="standard",u=0,d=0,p=0,g=null,_=!1,m=0;const f=new k,v=W=>{h==="standard"&&E.onSoundEvent(W);const O=pt((W.radius-3.5)/16.5,0,1);p=Math.max(p,O)},b=W=>W==="warning"?"warn":W??"info",x=new dg({scene:n,domElement:s,sensitivity:1,callbacks:{onFootstep:W=>{l.playPlayerFootstep(W)},onEmitSound:W=>{v(W)},onFlashlightToggle:()=>{l.playFlashlightClick()},onPointerLockChange:W=>{_&&!W&&c==="playing"&&(c="paused"),_=W}}}),E=new Rg({onFootstep:(W,O)=>{const X=x.getSnapshot();l.playStalkerFootstep(W,O,X.position,X.floor)},onDoorOpened:(W,O)=>{l.playDoorCreak(O)},onPlayerSpotted:()=>{d+=1,l.playSpottedSting(),L.showToast("你被追猎者发现了！快逃！","danger")},onPullPlayerFromHide:(W,O)=>{x.forcePullOutOfHide(O),L.showToast("被当面发现藏身处！追猎者将你强行拖出！","danger")},onAttackStart:W=>{c==="dead"||c==="escaped"||(c="dying",g=null,a.clearHighlight(r),x.exitPointerLock(),x.startDeathCamera(W),l.playJumpScareSlash(),L.triggerJumpScare())},onPlayerKilled:()=>{c!=="escaped"&&(c="dead",x.exitPointerLock())}});n.add(E.mesh);const y={emitSound:v,audio:l,onToggleWardrobe:W=>{const O=x.getSnapshot();return O.hidingType==="wardrobe"||O.hidingType==="bed"?x.exitWardrobe():x.enterWardrobe(W),!0},onToast:(W,O)=>{L.showToast(W,b(O))},onEscaped:()=>{c="escaped",g=null,a.clearHighlight(r),x.exitPointerLock()}},P=W=>{const O={x:-1.12,y:0,z:6.4},X=-.168+Math.sin(W*.3)*.048,ft=.014+Math.cos(W*.24)*.012;x.setPositionForTest(O),x.setYawPitch(X,ft),x.setFlashlight(!0);const rt=h==="standard";E.mesh.visible=rt,rt&&E.setPositionForTest({x:.3,y:0,z:-1.68},-.18+Math.sin(W*.52)*.08)},w=(W,O)=>{O!==void 0&&(h=O);const X=W!==void 0?Vg(W):Math.random;u=0,d=0,p=0,g=null,_=!1,a.reset(o,r,X),x.reset(),E.reset(o,X),E.mesh.visible=h==="standard"},S=(W,O)=>{if(l.unlock(),w(W,O),c="playing",L.showToast(h==="free"?"自由模式：无追猎者干扰，安心探索三层古宅并解开三道门锁！":"解除 1F 大门上的 3 道锁即可逃生。尽量保持安静！",h==="free"?"success":"info"),!L.isTouchMode())try{x.requestPointerLock()}catch{}},M=()=>{if(c==="paused"&&(l.unlock(),c="playing",!L.isTouchMode()))try{x.requestPointerLock()}catch{}},C=()=>{c==="playing"&&(c="paused",x.setVirtualMove(0,0),x.setVirtualSprint(!1),x.exitPointerLock())},L=new t_(t,{onStartGame:W=>S(void 0,W??h),onMenuModeChange:W=>{c==="menu"&&(h=W,P(m))},onResumeGame:()=>M(),onRestartGame:()=>S(void 0,h),onSwitchMode:W=>S(void 0,W),onPauseGame:()=>C(),onSensitivityChange:W=>{x.setSensitivity(W)},onToggleMute:()=>{l.setMuted(!l.isMuted())},onSelectSlot:W=>{c==="playing"&&r.selectSlot(W)},onTouchMove:(W,O)=>{c==="playing"?(l.unlock(),x.setVirtualMove(W,O)):x.setVirtualMove(0,0)},onTouchLook:(W,O)=>{c==="playing"&&(l.unlock(),x.applyLookDelta(W,O))},onTouchInteract:()=>{l.unlock(),D()},onTouchSprint:W=>{x.setVirtualSprint(c==="playing"&&W)},onTouchCrouch:()=>{c==="playing"&&(l.unlock(),x.toggleCrouch())},onTouchFlashlight:()=>{c==="playing"&&(l.unlock(),x.toggleFlashlight())},onTouchDrop:()=>{l.unlock(),F()}});w(),P(0);const D=()=>{if(c!=="playing")return{handled:!1};const W=x.getSnapshot();return x.camera.getWorldDirection(f),g=a.findInteractTarget(W,o,r,{x:f.x,y:f.y,z:f.z}),a.interact(g,W,o,r,y)},F=()=>{if(c!=="playing")return{dropped:null};const W=x.getSnapshot();return W.hidingType==="wardrobe"||W.hidingType==="bed"?(L.showToast(W.hidingType==="bed"?"在床底无法丢弃物品，请先按 E 爬出":"在衣柜内无法丢弃物品，请先按 E 走出","warn"),{dropped:null}):(x.camera.getWorldDirection(f),a.dropSelectedItem(W,o,r,{x:f.x,y:f.y,z:f.z},y))},z=W=>{if(!W.repeat){if(W.code==="Escape"){c==="playing"?C():c==="paused"&&M();return}c==="playing"&&(W.code==="KeyE"?(l.unlock(),D()):W.code==="KeyG"?(l.unlock(),F()):W.code==="Digit1"?r.selectSlot(0):W.code==="Digit2"?r.selectSlot(1):W.code==="Digit3"&&r.selectSlot(2))}},U=W=>{c==="playing"&&(Math.abs(W.deltaY)<4||r.cycleSlot(W.deltaY>0?1:-1))},G=()=>{if(c==="playing"&&(l.unlock(),!L.isTouchMode()&&!x.isPointerLocked()))try{x.requestPointerLock()}catch{}},V=()=>{const W=window.innerWidth,O=window.innerHeight;e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(W,O),x.resize(W,O)};window.addEventListener("keydown",z),window.addEventListener("wheel",U,{passive:!0}),s.addEventListener("click",G),window.addEventListener("resize",V);let Z=performance.now(),K=0;const j=W=>{K=window.requestAnimationFrame(j);const O=pt((W-Z)/1e3,.001,.05);if(Z=W,c==="menu")m+=O,P(m),x.update(O,o,!1),o.update(O),r.syncDrawerItems(o.drawers),r.update(O,null);else if(c==="playing"){u+=O,x.update(O,o,!0),o.update(O),r.syncDrawerItems(o.drawers);const wt=x.getSnapshot();x.camera.getWorldDirection(f),g=a.findInteractTarget(wt,o,r,{x:f.x,y:f.y,z:f.z});const Ft=g?.kind==="item"?g.id:null;r.update(O,Ft),h==="standard"&&E.update(O,o,wt,u)}else if(c==="dying"){o.update(O);const wt=x.getSnapshot();E.update(O,o,wt,u),x.updateDeathTarget(E.getFaceWorldPosition()),x.update(O,o,!1)}else o.update(O);p=Math.max(0,p-O*.72);const X=x.getSnapshot(),ft=h==="free"?cc:E.getSnapshot();l.update(O,X,ft,c),e.render(n,x.camera);const rt={phase:c,mode:h,pointerLocked:x.isPointerLocked(),floor:X.floor,roomName:Z0(X.floor,X.position.x,X.position.z),stamina:X.stamina,maxStamina:X.maxStamina,isCrouching:X.isCrouching,isHiding:X.hidingSpotId!==null,hidingType:X.hidingType,flashlightOn:X.flashlightOn,inventory:r.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),target:c==="playing"?g:null,stalkerDistance:ft.distanceToPlayer,stalkerFloor:ft.floor,stalkerState:ft.state,noiseAlertLevel:p,elapsedSeconds:u,timesSpotted:d,muted:l.isMuted(),sensitivity:x.getSensitivity()};L.update(rt)};K=window.requestAnimationFrame(j);const st={getState:()=>{const W=x.getSnapshot(),O=h==="free"?cc:E.getSnapshot();return{phase:c,mode:h,stalkerVisible:E.mesh.visible,elapsedSeconds:u,timesSpotted:d,player:W,stalker:O,inventory:r.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),exitOpened:a.isExitOpened(),target:g?{kind:g.kind,id:g.id,label:g.label,sublabel:g.sublabel,canAct:g.canAct,distance:g.distance}:null,drawCalls:e.info.render.calls,triangles:e.info.render.triangles,shadowLights:n.children.filter(X=>X.isLight&&X.castShadow).length,flashlightShadowSize:{w:x.flashlight.shadow.mapSize.x,h:x.flashlight.shadow.mapSize.y},placements:a.getCurrentPlacements(),worldItems:r.getWorldItems().map(X=>({uid:X.uid,itemId:X.itemId,position:X.position,floor:X.floor,pickedUp:X.pickedUp,drawerId:X.drawerId,hiddenInCrate:X.hiddenInCrate})),doors:o.doors.map(X=>({id:X.id,floor:X.floor,isOpen:X.isOpen,openProgress:X.openProgress,centerPos:X.centerPos})),drawers:o.drawers.map(X=>({id:X.id,floor:X.floor,isOpen:X.isOpen,openProgress:X.openProgress,closedPos:X.closedPos,itemAnchorOpen:X.itemAnchorOpen})),hideSpots:o.hideSpots.map(X=>({id:X.id,type:X.type,floor:X.floor,anchorPos:X.anchorPos,exitPos:X.exitPos,zone:X.zone})),waypointsCount:o.waypoints.length,breakerPos:o.breakerRig.position,cratePos:o.crateRig.position,exitPos:o.exitRig.position}},startGame:(W,O)=>S(W,O),restartGame:(W,O)=>S(W,O),interact:()=>D(),dropItem:()=>F(),selectSlot:W=>r.selectSlot(W),setPlayerPose:(W,O,X=0)=>{x.setPositionForTest(W),x.setYawPitch(O,X)},setStalkerPose:(W,O)=>{E.setPositionForTest(W,O)},emitSound:(W,O,X,ft)=>{v({type:W,position:O,floor:X,radius:ft,timestamp:performance.now()/1e3})},setElapsedSeconds:W=>{u=W},setTouchMode:W=>{L.setTouchMode(W)},isTouchMode:()=>L.isTouchMode(),dispose:()=>{window.cancelAnimationFrame(K),window.removeEventListener("keydown",z),window.removeEventListener("wheel",U),s.removeEventListener("click",G),window.removeEventListener("resize",V),x.dispose(),E.dispose(),r.dispose(),l.dispose(),L.dispose(),o.dispose(),n.environment=null,i.dispose(),e.dispose()}};window.__HOLLOW_MANOR__=st}X_();
