(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(i){if(i.ep)return;i.ep=!0;const o=e(i);fetch(i.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const za="172",gh=0,Ka=1,_h=2,xc=1,vc=2,Gn=3,si=0,$e=1,He=2,ni=0,Qi=1,Fs=2,Qa=3,tl=4,xh=5,bi=100,vh=101,yh=102,bh=103,Mh=104,Sh=200,wh=201,Th=202,Eh=203,Vr=204,Gr=205,Ah=206,Ch=207,Ph=208,Rh=209,Ih=210,Lh=211,kh=212,Dh=213,zh=214,Hr=0,Wr=1,Xr=2,is=3,Yr=4,qr=5,Zr=6,$r=7,yc=0,Fh=1,Oh=2,ii=0,Uh=1,Nh=2,Bh=3,bc=4,Vh=5,Gh=6,Hh=7,Mc=300,ss=301,os=302,Jr=303,jr=304,Go=306,Si=1e3,Qe=1001,Kr=1002,bn=1003,Wh=1004,$s=1005,vn=1006,Ko=1007,ei=1008,qn=1009,Sc=1010,wc=1011,Os=1012,Fa=1013,wi=1014,Hn=1015,Hs=1016,Oa=1017,Ua=1018,rs=1020,Tc=35902,Ec=1021,Ac=1022,yn=1023,Cc=1024,Pc=1025,ts=1026,as=1027,Rc=1028,Na=1029,Ic=1030,Ba=1031,Va=1033,Io=33776,Lo=33777,ko=33778,Do=33779,Qr=35840,ta=35841,ea=35842,na=35843,ia=36196,sa=37492,oa=37496,ra=37808,aa=37809,la=37810,ca=37811,ha=37812,da=37813,ua=37814,fa=37815,pa=37816,ma=37817,ga=37818,_a=37819,xa=37820,va=37821,zo=36492,ya=36494,ba=36495,Lc=36283,Ma=36284,Sa=36285,wa=36286,Xh=3200,Yh=3201,kc=0,qh=1,Rn="",ze="srgb",ls="srgb-linear",Oo="linear",de="srgb",Ri=7680,el=519,Zh=512,$h=513,Jh=514,Dc=515,jh=516,Kh=517,Qh=518,td=519,Ta=35044,nl="300 es",Wn=2e3,Uo=2001;class ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const o=i.indexOf(e);o!==-1&&i.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let o=0,r=i.length;o<r;o++)i[o].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qo=Math.PI/180,No=180/Math.PI;function Xn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ne(s,t,e){return Math.max(t,Math.min(e,s))}function ed(s,t){return(s%t+t)%t}function tr(s,t,e){return(1-e)*s+e*t}function In(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*i+t.x,this.y=o*i+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,i,o,r,a,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c)}set(t,e,n,i,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=i[0],m=i[3],p=i[6],x=i[1],b=i[4],y=i[7],E=i[2],v=i[5],A=i[8];return o[0]=r*_+a*x+l*E,o[3]=r*m+a*b+l*v,o[6]=r*p+a*y+l*A,o[1]=c*_+h*x+d*E,o[4]=c*m+h*b+d*v,o[7]=c*p+h*y+d*A,o[2]=u*_+f*x+g*E,o[5]=u*m+f*b+g*v,o[8]=u*p+f*y+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+i*o*c-i*r*l}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,f=c*o-r*l,g=e*d+n*u+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=d*_,t[1]=(i*c-h*n)*_,t[2]=(a*n-i*r)*_,t[3]=u*_,t[4]=(h*e-i*l)*_,t[5]=(i*o-a*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-i*c,i*l,-i*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(er.makeScale(t,e)),this}rotate(t){return this.premultiply(er.makeRotation(-t)),this}translate(t,e){return this.premultiply(er.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const er=new te;function zc(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Bo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function nd(){const s=Bo("canvas");return s.style.display="block",s}const il={};function $i(s){s in il||(il[s]=!0,console.warn(s))}function id(s,t,e){return new Promise(function(n,i){function o(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function sd(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function od(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const sl=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rd(){const s={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(i,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===de&&(i.r=Yn(i.r),i.g=Yn(i.g),i.b=Yn(i.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(i.applyMatrix3(this.spaces[o].toXYZ),i.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===de&&(i.r=es(i.r),i.g=es(i.g),i.b=es(i.b))),i},fromWorkingColorSpace:function(i,o){return this.convert(i,this.workingColorSpace,o)},toWorkingColorSpace:function(i,o){return this.convert(i,o,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?Oo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,o=this.workingColorSpace){return i.fromArray(this.spaces[o].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,o,r){return i.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ls]:{primaries:t,whitePoint:n,transfer:Oo,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:de,toXYZ:sl,fromXYZ:ol,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),s}const oe=rd();function Yn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function es(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Ii;class ad{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ii===void 0&&(Ii=Bo("canvas")),Ii.width=t.width,Ii.height=t.height;const n=Ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Bo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),o=i.data;for(let r=0;r<o.length;r++)o[r]=Yn(o[r]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Yn(e[n]/255)*255):e[n]=Yn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ld=0;class Fc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Xn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let o;if(Array.isArray(i)){o=[];for(let r=0,a=i.length;r<a;r++)i[r].isDataTexture?o.push(nr(i[r].image)):o.push(nr(i[r]))}else o=nr(i);n.url=o}return e||(t.images[this.uuid]=n),n}}function nr(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ad.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let cd=0;class We extends ds{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Qe,i=Qe,o=vn,r=ei,a=yn,l=qn,c=We.DEFAULT_ANISOTROPY,h=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=Xn(),this.name="",this.source=new Fc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Si:t.x=t.x-Math.floor(t.x);break;case Qe:t.x=t.x<0?0:1;break;case Kr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Si:t.y=t.y-Math.floor(t.y);break;case Qe:t.y=t.y<0?0:1;break;case Kr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=Mc;We.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,i=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*i+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*i+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*i+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,o;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(f+1)/2,E=(p+1)/2,v=(h+u)/4,A=(d+_)/4,w=(g+m)/4;return b>y&&b>E?b<.01?(n=0,i=.707106781,o=.707106781):(n=Math.sqrt(b),i=v/n,o=A/n):y>E?y<.01?(n=.707106781,i=0,o=.707106781):(i=Math.sqrt(y),n=v/i,o=w/i):E<.01?(n=.707106781,i=.707106781,o=0):(o=Math.sqrt(E),n=A/o,i=w/o),this.set(n,i,o,e),this}let x=Math.sqrt((m-g)*(m-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(d-_)/x,this.z=(u-h)/x,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hd extends ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,o=this.textures.length;i<o;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Fc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends hd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Oc extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class dd extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=bn,this.minFilter=bn,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ws{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,o,r,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3];const u=o[r+0],f=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==g){let m=1-a;const p=l*u+c*f+h*g+d*_,x=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){const E=Math.sqrt(b),v=Math.atan2(E,p*x);m=Math.sin(m*v)/E,a=Math.sin(a*v)/E}const y=a*x;if(l=l*m+u*y,c=c*m+f*y,h=h*m+g*y,d=d*m+_*y,m===1-a){const E=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=E,c*=E,h*=E,d*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,o,r){const a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-a*f,t[e+2]=c*g+h*f+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(o/2),u=l(n/2),f=l(i/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(o-c)*f,this._z=(r-i)*f}else if(n>a&&n>d){const f=2*Math.sqrt(1+n-a-d);this._w=(h-l)/f,this._x=.25*f,this._y=(i+r)/f,this._z=(o+c)/f}else if(a>d){const f=2*Math.sqrt(1+a-n-d);this._w=(o-c)/f,this._x=(i+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-n-a);this._w=(r-i)/f,this._x=(o+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+i*c-o*l,this._y=i*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-i*a,this._w=r*h-n*a-i*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+i*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=i,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*i,this.y=o[1]*e+o[4]*n+o[7]*i,this.z=o[2]*e+o[5]*n+o[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*i+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*i+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*i+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*i+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*i-a*n),h=2*(a*e-o*i),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=i+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i,this.y=o[1]*e+o[5]*n+o[9]*i,this.z=o[2]*e+o[6]*n+o[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=i*l-o*a,this.y=o*r-n*l,this.z=n*a-i*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ir.copy(this).projectOnVector(t),this.sub(ir)}reflect(t){return this.sub(ir.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ir=new U,rl=new Ws;class Xs{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,pn):pn.fromBufferAttribute(o,r),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}const i=t.children;for(let o=0,r=i.length;o<r;o++)this.expandByObject(i[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xs),js.subVectors(this.max,xs),Li.subVectors(t.a,xs),ki.subVectors(t.b,xs),Di.subVectors(t.c,xs),Zn.subVectors(ki,Li),$n.subVectors(Di,ki),di.subVectors(Li,Di);let e=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-di.z,di.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,di.z,0,-di.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-di.y,di.x,0];return!sr(e,Li,ki,Di,js)||(e=[1,0,0,0,1,0,0,0,1],!sr(e,Li,ki,Di,js))?!1:(Ks.crossVectors(Zn,$n),e=[Ks.x,Ks.y,Ks.z],sr(e,Li,ki,Di,js))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new U,new U,new U,new U,new U,new U,new U,new U],pn=new U,Js=new Xs,Li=new U,ki=new U,Di=new U,Zn=new U,$n=new U,di=new U,xs=new U,js=new U,Ks=new U,ui=new U;function sr(s,t,e,n,i){for(let o=0,r=s.length-3;o<=r;o+=3){ui.fromArray(s,o);const a=i.x*Math.abs(ui.x)+i.y*Math.abs(ui.y)+i.z*Math.abs(ui.z),l=t.dot(ui),c=e.dot(ui),h=n.dot(ui);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const ud=new Xs,vs=new U,or=new U;class Ho{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):ud.setFromPoints(t).getCenter(n);let i=0;for(let o=0,r=t.length;o<r;o++)i=Math.max(i,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;vs.subVectors(t,this.center);const e=vs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(vs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(vs.copy(t.center).add(or)),this.expandByPoint(vs.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new U,rr=new U,Qs=new U,Jn=new U,ar=new U,to=new U,lr=new U;class Uc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Un.copy(this.origin).addScaledVector(this.direction,e),Un.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){rr.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Jn.copy(this.origin).sub(rr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Qs),a=Jn.dot(this.direction),l=-Jn.dot(Qs),c=Jn.lengthSq(),h=Math.abs(1-r*r);let d,u,f,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){const _=1/h;d*=_,u*=_,f=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),f=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),f=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(rr).addScaledVector(Qs,u),f}intersectSphere(t,e){Un.subVectors(t.center,this.origin);const n=Un.dot(this.direction),i=Un.dot(Un)-n*n,o=t.radius*t.radius;if(i>o)return null;const r=Math.sqrt(o-i),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,i=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,i=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>i||((o>n||isNaN(n))&&(n=o),(r<i||isNaN(i))&&(i=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Un)!==null}intersectTriangle(t,e,n,i,o){ar.subVectors(e,t),to.subVectors(n,t),lr.crossVectors(ar,to);let r=this.direction.dot(lr),a;if(r>0){if(i)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Jn.subVectors(this.origin,t);const l=a*this.direction.dot(to.crossVectors(Jn,to));if(l<0)return null;const c=a*this.direction.dot(ar.cross(Jn));if(c<0||l+c>r)return null;const h=-a*Jn.dot(lr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ge{constructor(t,e,n,i,o,r,a,l,c,h,d,u,f,g,_,m){ge.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,o,r,a,l,c,h,d,u,f,g,_,m)}set(t,e,n,i,o,r,a,l,c,h,d,u,f,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ge().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/zi.setFromMatrixColumn(t,0).length(),o=1/zi.setFromMatrixColumn(t,1).length(),r=1/zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-a*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*a,e[4]=g*a-f,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=f*a-g,e[6]=_+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*a,e[4]=-r*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*h,e[9]=_-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,f=r*d,g=a*h,_=a*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){const u=r*l,f=r*c,g=a*l,_=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=r*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fd,t,pd)}lookAt(t,e,n){const i=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),jn.crossVectors(n,je),jn.lengthSq()===0&&(Math.abs(n.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),jn.crossVectors(n,je)),jn.normalize(),eo.crossVectors(je,jn),i[0]=jn.x,i[4]=eo.x,i[8]=je.x,i[1]=jn.y,i[5]=eo.y,i[9]=je.y,i[2]=jn.z,i[6]=eo.z,i[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],x=n[3],b=n[7],y=n[11],E=n[15],v=i[0],A=i[4],w=i[8],S=i[12],M=i[1],P=i[5],D=i[9],k=i[13],z=i[2],F=i[6],N=i[10],G=i[14],H=i[3],j=i[7],B=i[11],$=i[15];return o[0]=r*v+a*M+l*z+c*H,o[4]=r*A+a*P+l*F+c*j,o[8]=r*w+a*D+l*N+c*B,o[12]=r*S+a*k+l*G+c*$,o[1]=h*v+d*M+u*z+f*H,o[5]=h*A+d*P+u*F+f*j,o[9]=h*w+d*D+u*N+f*B,o[13]=h*S+d*k+u*G+f*$,o[2]=g*v+_*M+m*z+p*H,o[6]=g*A+_*P+m*F+p*j,o[10]=g*w+_*D+m*N+p*B,o[14]=g*S+_*k+m*G+p*$,o[3]=x*v+b*M+y*z+E*H,o[7]=x*A+b*P+y*F+E*j,o[11]=x*w+b*D+y*N+E*B,o[15]=x*S+b*k+y*G+E*$,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+o*l*d-i*c*d-o*a*u+n*c*u+i*a*f-n*l*f)+_*(+e*l*f-e*c*u+o*r*u-i*r*f+i*c*h-o*l*h)+m*(+e*c*d-e*a*f-o*r*d+n*r*f+o*a*h-n*c*h)+p*(-i*a*h-e*l*d+e*a*u+i*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],x=d*m*c-_*u*c+_*l*f-a*m*f-d*l*p+a*u*p,b=g*u*c-h*m*c-g*l*f+r*m*f+h*l*p-r*u*p,y=h*_*c-g*d*c+g*a*f-r*_*f-h*a*p+r*d*p,E=g*d*l-h*_*l-g*a*u+r*_*u+h*a*m-r*d*m,v=e*x+n*b+i*y+o*E;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/v;return t[0]=x*A,t[1]=(_*u*o-d*m*o-_*i*f+n*m*f+d*i*p-n*u*p)*A,t[2]=(a*m*o-_*l*o+_*i*c-n*m*c-a*i*p+n*l*p)*A,t[3]=(d*l*o-a*u*o-d*i*c+n*u*c+a*i*f-n*l*f)*A,t[4]=b*A,t[5]=(h*m*o-g*u*o+g*i*f-e*m*f-h*i*p+e*u*p)*A,t[6]=(g*l*o-r*m*o-g*i*c+e*m*c+r*i*p-e*l*p)*A,t[7]=(r*u*o-h*l*o+h*i*c-e*u*c-r*i*f+e*l*f)*A,t[8]=y*A,t[9]=(g*d*o-h*_*o-g*n*f+e*_*f+h*n*p-e*d*p)*A,t[10]=(r*_*o-g*a*o+g*n*c-e*_*c-r*n*p+e*a*p)*A,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*f-e*a*f)*A,t[12]=E*A,t[13]=(h*_*i-g*d*i+g*n*u-e*_*u-h*n*m+e*d*m)*A,t[14]=(g*a*i-r*_*i-g*n*l+e*_*l+r*n*m-e*a*m)*A,t[15]=(r*d*i-h*a*i+h*n*l-e*d*l-r*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,i=t.y,o=t.z;return e[0]*=n,e[4]*=i,e[8]*=o,e[1]*=n,e[5]*=i,e[9]*=o,e[2]*=n,e[6]*=i,e[10]*=o,e[3]*=n,e[7]*=i,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*r,0,c*l-i*a,h*l+i*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,o,r){return this.set(1,n,o,0,t,1,r,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,f=o*h,g=o*d,_=r*h,m=r*d,p=a*d,x=l*c,b=l*h,y=l*d,E=n.x,v=n.y,A=n.z;return i[0]=(1-(_+p))*E,i[1]=(f+y)*E,i[2]=(g-b)*E,i[3]=0,i[4]=(f-y)*v,i[5]=(1-(u+p))*v,i[6]=(m+x)*v,i[7]=0,i[8]=(g+b)*A,i[9]=(m-x)*A,i[10]=(1-(u+_))*A,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let o=zi.set(i[0],i[1],i[2]).length();const r=zi.set(i[4],i[5],i[6]).length(),a=zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(o=-o),t.x=i[12],t.y=i[13],t.z=i[14],mn.copy(this);const c=1/o,h=1/r,d=1/a;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=h,mn.elements[5]*=h,mn.elements[6]*=h,mn.elements[8]*=d,mn.elements[9]*=d,mn.elements[10]*=d,e.setFromRotationMatrix(mn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,i,o,r,a=Wn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i);let f,g;if(a===Wn)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Uo)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,i,o,r,a=Wn){const l=this.elements,c=1/(e-t),h=1/(n-i),d=1/(r-o),u=(e+t)*c,f=(n+i)*h;let g,_;if(a===Wn)g=(r+o)*d,_=-2*d;else if(a===Uo)g=o*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const zi=new U,mn=new ge,fd=new U(0,0,0),pd=new U(1,1,1),jn=new U,eo=new U,je=new U,al=new ge,ll=new Ws;class Mn{constructor(t=0,e=0,n=0,i=Mn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,o=i[0],r=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],u=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-ne(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mn.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let md=0;const cl=new U,Fi=new Ws,Nn=new ge,no=new U,ys=new U,gd=new U,_d=new Ws,hl=new U(1,0,0),dl=new U(0,1,0),ul=new U(0,0,1),fl={type:"added"},xd={type:"removed"},Oi={type:"childadded",child:null},cr={type:"childremoved",child:null};class Ce extends ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Xn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ce.DEFAULT_UP.clone();const t=new U,e=new Mn,n=new Ws,i=new U(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ge},normalMatrix:{value:new te}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=Ce.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(t,e){return Fi.setFromAxisAngle(t,e),this.quaternion.premultiply(Fi),this}rotateX(t){return this.rotateOnAxis(hl,t)}rotateY(t){return this.rotateOnAxis(dl,t)}rotateZ(t){return this.rotateOnAxis(ul,t)}translateOnAxis(t,e){return cl.copy(t).applyQuaternion(this.quaternion),this.position.add(cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hl,t)}translateY(t){return this.translateOnAxis(dl,t)}translateZ(t){return this.translateOnAxis(ul,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?no.copy(t):no.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ys.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(ys,no,this.up):Nn.lookAt(no,ys,this.up),this.quaternion.setFromRotationMatrix(Nn),i&&(Nn.extractRotation(i.matrixWorld),Fi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Fi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),cr.child=t,this.dispatchEvent(cr),cr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fl),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,t,gd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ys,_d,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let o=0,r=i.length;o<r;o++)i[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));i.material=a}else i.material=o(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ce.DEFAULT_UP=new U(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new U,Bn=new U,hr=new U,Vn=new U,Ui=new U,Ni=new U,pl=new U,dr=new U,ur=new U,fr=new U,pr=new fe,mr=new fe,gr=new fe;class ln{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),gn.subVectors(t,e),i.cross(gn);const o=i.lengthSq();return o>0?i.multiplyScalar(1/Math.sqrt(o)):i.set(0,0,0)}static getBarycoord(t,e,n,i,o){gn.subVectors(i,e),Bn.subVectors(n,e),hr.subVectors(t,e);const r=gn.dot(gn),a=gn.dot(Bn),l=gn.dot(hr),c=Bn.dot(Bn),h=Bn.dot(hr),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,f=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,i,o,r,a,l){return this.getBarycoord(t,e,n,i,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Vn.x),l.addScaledVector(r,Vn.y),l.addScaledVector(a,Vn.z),l)}static getInterpolatedAttribute(t,e,n,i,o,r){return pr.setScalar(0),mr.setScalar(0),gr.setScalar(0),pr.fromBufferAttribute(t,e),mr.fromBufferAttribute(t,n),gr.fromBufferAttribute(t,i),r.setScalar(0),r.addScaledVector(pr,o.x),r.addScaledVector(mr,o.y),r.addScaledVector(gr,o.z),r}static isFrontFacing(t,e,n,i){return gn.subVectors(n,e),Bn.subVectors(t,e),gn.cross(Bn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),gn.cross(Bn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,o){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,i,o)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,o=this.c;let r,a;Ui.subVectors(i,n),Ni.subVectors(o,n),dr.subVectors(t,n);const l=Ui.dot(dr),c=Ni.dot(dr);if(l<=0&&c<=0)return e.copy(n);ur.subVectors(t,i);const h=Ui.dot(ur),d=Ni.dot(ur);if(h>=0&&d<=h)return e.copy(i);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(Ui,r);fr.subVectors(t,o);const f=Ui.dot(fr),g=Ni.dot(fr);if(g>=0&&f<=g)return e.copy(o);const _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Ni,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return pl.subVectors(o,i),a=(d-h)/(d-h+(f-g)),e.copy(i).addScaledVector(pl,a);const p=1/(m+_+u);return r=_*p,a=u*p,e.copy(n).addScaledVector(Ui,r).addScaledVector(Ni,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},io={h:0,s:0,l:0};function _r(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class $t{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=oe.workingColorSpace){if(t=ed(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=_r(r,o,t+1/3),this.g=_r(r,o,t),this.b=_r(r,o,t-1/3)}return oe.toWorkingColorSpace(this,i),this}setStyle(t,e=ze){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=i[1],a=i[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=i[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){const n=Bc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Yn(t.r),this.g=Yn(t.g),this.b=Yn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return oe.fromWorkingColorSpace(Oe.copy(this),t),Math.round(ne(Oe.r*255,0,255))*65536+Math.round(ne(Oe.g*255,0,255))*256+Math.round(ne(Oe.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,o=Oe.b,r=Math.max(n,i,o),a=Math.min(n,i,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(i-o)/d+(i<o?6:0);break;case i:l=(o-n)/d+2;break;case o:l=(n-i)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=ze){oe.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(io);const n=tr(Kn.h,io.h,e),i=tr(Kn.s,io.s,e),o=tr(Kn.l,io.l,e);return this.setHSL(n,i,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*i,this.g=o[1]*e+o[4]*n+o[7]*i,this.b=o[2]*e+o[5]*n+o[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new $t;$t.NAMES=Bc;let vd=0;class Ai extends ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Xn(),this.name="",this.type="Material",this.blending=Qi,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vr,this.blendDst=Gr,this.blendEquation=bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=el,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ri,this.stencilZFail=Ri,this.stencilZPass=Ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qi&&(n.blending=this.blending),this.side!==si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vr&&(n.blendSrc=this.blendSrc),this.blendDst!==Gr&&(n.blendDst=this.blendDst),this.blendEquation!==bi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==el&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=i(t.textures),r=i(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let o=0;o!==i;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Us extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Te=new U,so=new pt;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ta,this.updateRanges=[],this.gpuType=Hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,o=this.itemSize;i<o;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)so.fromBufferAttribute(this,e),so.applyMatrix3(t),this.setXY(e,so.x,so.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=In(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=In(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=In(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=In(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),o=ue(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ta&&(t.usage=this.usage),t}}class Vc extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gc extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class _e extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let yd=0;const rn=new ge,xr=new Ce,Bi=new U,Ke=new Xs,bs=new Xs,Le=new U;class ke extends ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=Xn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zc(t)?Gc:Vc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new te().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return xr.lookAt(t),xr.updateMatrix(),this.applyMatrix4(xr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bi).negate(),this.translate(Bi.x,Bi.y,Bi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,o=t.length;i<o;i++){const r=t[i];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new _e(n,3))}else{const n=Math.min(t.length,e.count);for(let i=0;i<n;i++){const o=t[i];e.setXYZ(i,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const o=e[n];Ke.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ho);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];bs.setFromBufferAttribute(a),this.morphTargetsRelative?(Le.addVectors(Ke.min,bs.min),Ke.expandByPoint(Le),Le.addVectors(Ke.max,bs.max),Ke.expandByPoint(Le)):(Ke.expandByPoint(bs.min),Ke.expandByPoint(bs.max))}Ke.getCenter(n);let i=0;for(let o=0,r=t.count;o<r;o++)Le.fromBufferAttribute(t,o),i=Math.max(i,n.distanceToSquared(Le));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Le.fromBufferAttribute(a,c),l&&(Bi.fromBufferAttribute(t,c),Le.add(Bi)),i=Math.max(i,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new U,l[w]=new U;const c=new U,h=new U,d=new U,u=new pt,f=new pt,g=new pt,_=new U,m=new U;function p(w,S,M){c.fromBufferAttribute(n,w),h.fromBufferAttribute(n,S),d.fromBufferAttribute(n,M),u.fromBufferAttribute(o,w),f.fromBufferAttribute(o,S),g.fromBufferAttribute(o,M),h.sub(c),d.sub(c),f.sub(u),g.sub(u);const P=1/(f.x*g.y-g.x*f.y);isFinite(P)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(P),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(P),a[w].add(_),a[S].add(_),a[M].add(_),l[w].add(m),l[S].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let w=0,S=x.length;w<S;++w){const M=x[w],P=M.start,D=M.count;for(let k=P,z=P+D;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new U,y=new U,E=new U,v=new U;function A(w){E.fromBufferAttribute(i,w),v.copy(E);const S=a[w];b.copy(S),b.sub(E.multiplyScalar(E.dot(S))).normalize(),y.crossVectors(v,S);const P=y.dot(l[w])<0?-1:1;r.setXYZW(w,b.x,b.y,b.z,P)}for(let w=0,S=x.length;w<S;++w){const M=x[w],P=M.start,D=M.count;for(let k=P,z=P+D;k<z;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const i=new U,o=new U,r=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);i.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,m),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)i.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(i,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?f=l[_]*a.data.stride+a.offset:f=l[_]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new tn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ke,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const i={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(i[l]=h,o=!0)}o&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const c in i){const h=i[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new ge,fi=new Uc,oo=new Ho,gl=new U,ro=new U,ao=new U,lo=new U,vr=new U,co=new U,_l=new U,ho=new U;class st extends Ce{constructor(t=new ke,e=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(o&&a){co.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(vr.fromBufferAttribute(d,t),r?co.addScaledVector(vr,h):co.addScaledVector(vr.sub(e),h))}e.add(co)}return e}raycast(t,e){const n=this.geometry,i=this.material,o=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(o),fi.copy(t.ray).recast(t.near),!(oo.containsPoint(fi.origin)===!1&&(fi.intersectSphere(oo,gl)===null||fi.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(ml.copy(o).invert(),fi.copy(t.ray).applyMatrix4(ml),!(n.boundingBox!==null&&fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,fi)))}_computeIntersections(t,e,n){let i;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,E=b;y<E;y+=3){const v=a.getX(y),A=a.getX(y+1),w=a.getX(y+2);i=uo(this,p,t,n,c,h,d,v,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(a.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);i=uo(this,r,t,n,c,h,d,x,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=u.length;g<_;g++){const m=u[g],p=r[m.materialIndex],x=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,E=b;y<E;y+=3){const v=y,A=y+1,w=y+2;i=uo(this,p,t,n,c,h,d,v,A,w),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,e.push(i))}}else{const g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){const x=m,b=m+1,y=m+2;i=uo(this,r,t,n,c,h,d,x,b,y),i&&(i.faceIndex=Math.floor(m/3),e.push(i))}}}}function bd(s,t,e,n,i,o,r,a){let l;if(t.side===$e?l=n.intersectTriangle(r,o,i,!0,a):l=n.intersectTriangle(i,o,r,t.side===si,a),l===null)return null;ho.copy(a),ho.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(ho);return c<e.near||c>e.far?null:{distance:c,point:ho.clone(),object:s}}function uo(s,t,e,n,i,o,r,a,l,c){s.getVertexPosition(a,ro),s.getVertexPosition(l,ao),s.getVertexPosition(c,lo);const h=bd(s,t,e,n,ro,ao,lo,_l);if(h){const d=new U;ln.getBarycoord(_l,ro,ao,lo,d),i&&(h.uv=ln.getInterpolatedAttribute(i,a,l,c,d,new pt)),o&&(h.uv1=ln.getInterpolatedAttribute(o,a,l,c,d,new pt)),r&&(h.normal=ln.getInterpolatedAttribute(r,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new U,materialIndex:0};ln.getNormal(ro,ao,lo,u.normal),h.face=u,h.barycoord=d}return h}class Ht extends ke{constructor(t=1,e=1,n=1,i=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:o,depthSegments:r};const a=this;i=Math.floor(i),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,i,r,2),g("x","z","y",1,-1,t,n,-e,i,r,3),g("x","y","z",1,-1,t,e,n,i,o,4),g("x","y","z",-1,-1,t,e,-n,i,o,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(d,2));function g(_,m,p,x,b,y,E,v,A,w,S){const M=y/A,P=E/w,D=y/2,k=E/2,z=v/2,F=A+1,N=w+1;let G=0,H=0;const j=new U;for(let B=0;B<N;B++){const $=B*P-k;for(let ot=0;ot<F;ot++){const ht=ot*M-D;j[_]=ht*x,j[m]=$*b,j[p]=z,c.push(j.x,j.y,j.z),j[_]=0,j[m]=0,j[p]=v>0?1:-1,h.push(j.x,j.y,j.z),d.push(ot/A),d.push(1-B/w),G+=1}}for(let B=0;B<w;B++)for(let $=0;$<A;$++){const ot=u+$+F*B,ht=u+$+F*(B+1),tt=u+($+1)+F*(B+1),lt=u+($+1)+F*B;l.push(ot,ht,lt),l.push(ht,tt,lt),H+=6}a.addGroup(f,H,S),f+=H,u+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ht(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function cs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(s){const t={};for(let e=0;e<s.length;e++){const n=cs(s[e]);for(const i in n)t[i]=n[i]}return t}function Md(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Hc(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}const Sd={clone:cs,merge:Ge};var wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Td=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class oi extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wd,this.fragmentShader=Td,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const r=this.uniforms[i].value;r&&r.isTexture?e.uniforms[i]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[i]={type:"m4",value:r.toArray()}:e.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wc extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qn=new U,xl=new pt,vl=new pt;class Ze extends Wc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=No*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Qo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z),Qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qn.x,Qn.y).multiplyScalar(-t/Qn.z)}getViewSize(t,e){return this.getViewBounds(t,xl,vl),e.subVectors(vl,xl)}setViewOffset(t,e,n,i,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Qo*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,o=-.5*i;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*i/l,e-=r.offsetY*n/c,i*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class Ed extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Ze(Vi,Gi,t,e);i.layers=this.layers,this.add(i);const o=new Ze(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const r=new Ze(Vi,Gi,t,e);r.layers=this.layers,this.add(r);const a=new Ze(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const l=new Ze(Vi,Gi,t,e);l.layers=this.layers,this.add(l);const c=new Ze(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Uo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,o),t.setRenderTarget(n,1,i),t.render(e,r),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,l),t.setRenderTarget(n,4,i),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xc extends We{constructor(t,e,n,i,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ss,super(t,e,n,i,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ad extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Xc(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:vn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ht(5,5,5),o=new oi({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:ni});o.uniforms.tEquirect.value=e;const r=new st(i,o),a=e.minFilter;return e.minFilter===ei&&(e.minFilter=vn),new Ed(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,i){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,i);t.setRenderTarget(o)}}class Ga{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new Ga(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Yc extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Cd{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ta,this.updateRanges=[],this.version=0,this.uuid=Xn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,o=this.stride;i<o;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Xn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Be=new U;class Vo{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyMatrix4(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.applyNormalMatrix(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Be.fromBufferAttribute(this,e),Be.transformDirection(t),this.setXYZ(e,Be.x,Be.y,Be.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=In(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=In(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=In(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=In(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=In(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),o=ue(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Vo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[i+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ha extends Ai{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Hi;const Ms=new U,Wi=new U,Xi=new U,Yi=new pt,Ss=new pt,qc=new ge,fo=new U,ws=new U,po=new U,yl=new pt,yr=new pt,bl=new pt;class Zc extends Ce{constructor(t=new Ha){if(super(),this.isSprite=!0,this.type="Sprite",Hi===void 0){Hi=new ke;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Cd(e,5);Hi.setIndex([0,1,2,0,2,3]),Hi.setAttribute("position",new Vo(n,3,0,!1)),Hi.setAttribute("uv",new Vo(n,2,3,!1))}this.geometry=Hi,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Wi.setFromMatrixScale(this.matrixWorld),qc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Xi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Wi.multiplyScalar(-Xi.z);const n=this.material.rotation;let i,o;n!==0&&(o=Math.cos(n),i=Math.sin(n));const r=this.center;mo(fo.set(-.5,-.5,0),Xi,r,Wi,i,o),mo(ws.set(.5,-.5,0),Xi,r,Wi,i,o),mo(po.set(.5,.5,0),Xi,r,Wi,i,o),yl.set(0,0),yr.set(1,0),bl.set(1,1);let a=t.ray.intersectTriangle(fo,ws,po,!1,Ms);if(a===null&&(mo(ws.set(-.5,.5,0),Xi,r,Wi,i,o),yr.set(0,1),a=t.ray.intersectTriangle(fo,po,ws,!1,Ms),a===null))return;const l=t.ray.origin.distanceTo(Ms);l<t.near||l>t.far||e.push({distance:l,point:Ms.clone(),uv:ln.getInterpolation(Ms,fo,ws,po,yl,yr,bl,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function mo(s,t,e,n,i,o){Yi.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(Ss.x=o*Yi.x-i*Yi.y,Ss.y=i*Yi.x+o*Yi.y):Ss.copy(Yi),s.copy(t),s.x+=Ss.x,s.y+=Ss.y,s.applyMatrix4(qc)}const br=new U,Pd=new U,Rd=new te;class vi{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=br.subVectors(n,e).cross(Pd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(br),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/i;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Rd.getNormalMatrix(t),i=this.coplanarPoint(br).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const pi=new Ho,go=new U;class Wa{constructor(t=new vi,e=new vi,n=new vi,i=new vi,o=new vi,r=new vi){this.planes=[t,e,n,i,o,r]}set(t,e,n,i,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){const n=this.planes,i=t.elements,o=i[0],r=i[1],a=i[2],l=i[3],c=i[4],h=i[5],d=i[6],u=i[7],f=i[8],g=i[9],_=i[10],m=i[11],p=i[12],x=i[13],b=i[14],y=i[15];if(n[0].setComponents(l-o,u-c,m-f,y-p).normalize(),n[1].setComponents(l+o,u+c,m+f,y+p).normalize(),n[2].setComponents(l+r,u+h,m+g,y+x).normalize(),n[3].setComponents(l-r,u-h,m-g,y-x).normalize(),n[4].setComponents(l-a,u-d,m-_,y-b).normalize(),e===Wn)n[5].setComponents(l+a,u+d,m+_,y+b).normalize();else if(e===Uo)n[5].setComponents(a,d,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),pi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),pi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(pi)}intersectsSprite(t){return pi.center.set(0,0,0),pi.radius=.7071067811865476,pi.applyMatrix4(t.matrixWorld),this.intersectsSphere(pi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(go.x=i.normal.x>0?t.max.x:t.min.x,go.y=i.normal.y>0?t.max.y:t.min.y,go.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class $c extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ml=new ge,Ea=new Uc,_o=new Ho,xo=new U;class Jc extends Ce{constructor(t=new ke,e=new $c){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_o.copy(n.boundingSphere),_o.applyMatrix4(i),_o.radius+=o,t.ray.intersectsSphere(_o)===!1)return;Ml.copy(i).invert(),Ea.copy(t.ray).applyMatrix4(Ml);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=u,_=f;g<_;g++){const m=c.getX(g);xo.fromBufferAttribute(d,m),Sl(xo,m,l,i,t,e,this)}}else{const u=Math.max(0,r.start),f=Math.min(d.count,r.start+r.count);for(let g=u,_=f;g<_;g++)xo.fromBufferAttribute(d,g),Sl(xo,g,l,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=i.length;o<r;o++){const a=i[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Sl(s,t,e,n,i,o,r){const a=Ea.distanceSqToPoint(s);if(a<e){const l=new U;Ea.closestPointToPoint(s,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Vt extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}}class Ys extends We{constructor(t,e,n,i,o,r,a,l,c){super(t,e,n,i,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class jc extends We{constructor(t,e,n,i,o,r,a,l,c,h=ts){if(h!==ts&&h!==as)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===ts&&(n=wi),n===void 0&&h===as&&(n=rs),super(null,i,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:bn,this.minFilter=l!==void 0?l:bn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class zn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(i),e.push(o),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-r,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===r)return i/(o-1);const h=n[i],u=n[i+1]-h,f=(r-h)/u;return(i+f)/(o-1)}getTangent(t,e){let i=t-1e-4,o=t+1e-4;i<0&&(i=0),o>1&&(o=1);const r=this.getPoint(i),a=this.getPoint(o),l=e||(r.isVector2?new pt:new U);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],o=[],r=[],a=new U,l=new ge;for(let f=0;f<=t;f++){const g=f/t;i[f]=this.getTangentAt(g,new U)}o[0]=new U,r[0]=new U;let c=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),u=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),o[0].crossVectors(i[0],a),r[0].crossVectors(i[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(ne(i[f-1].dot(i[f]),-1,1));o[f].applyMatrix4(l.makeRotationAxis(a,g))}r[f].crossVectors(i[f],o[f])}if(e===!0){let f=Math.acos(ne(o[0].dot(o[t]),-1,1));f/=t,i[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),r[g].crossVectors(i[g],o[g])}return{tangents:i,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Xa extends zn{constructor(t=0,e=0,n=1,i=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=i;for(;o>i;)o-=i;o<Number.EPSILON&&(r?o=0:o=i),this.aClockwise===!0&&!r&&(o===i?o=-i:o=o-i);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*h-f*d+this.aX,c=u*d+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Id extends Xa{constructor(t,e,n,i,o,r){super(t,e,n,n,i,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ya(){let s=0,t=0,e=0,n=0;function i(o,r,a,l){s=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){i(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,f=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,f*=h,i(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return s+t*o+e*r+n*a}}}const vo=new U,Mr=new Ya,Sr=new Ya,wr=new Ya;class Ld extends zn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,o=i.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%o]:(vo.subVectors(i[0],i[1]).add(i[0]),c=vo);const d=i[a%o],u=i[(a+1)%o];if(this.closed||a+2<o?h=i[(a+2)%o]:(vo.subVectors(i[o-1],i[o-2]).add(i[o-1]),h=vo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),f),_=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Mr.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,_,m),Sr.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,_,m),wr.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Mr.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),Sr.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),wr.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(Mr.calc(l),Sr.calc(l),wr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wl(s,t,e,n,i){const o=(n-t)*.5,r=(i-e)*.5,a=s*s,l=s*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*s+e}function kd(s,t){const e=1-s;return e*e*t}function Dd(s,t){return 2*(1-s)*s*t}function zd(s,t){return s*s*t}function Ls(s,t,e,n){return kd(s,t)+Dd(s,e)+zd(s,n)}function Fd(s,t){const e=1-s;return e*e*e*t}function Od(s,t){const e=1-s;return 3*e*e*s*t}function Ud(s,t){return 3*(1-s)*s*s*t}function Nd(s,t){return s*s*s*t}function ks(s,t,e,n,i){return Fd(s,t)+Od(s,e)+Ud(s,n)+Nd(s,i)}class Kc extends zn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Bd extends zn{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ks(t,i.x,o.x,r.x,a.x),ks(t,i.y,o.y,r.y,a.y),ks(t,i.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qc extends zn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Vd extends zn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class th extends zn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ls(t,i.x,o.x,r.x),Ls(t,i.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gd extends zn{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,o=this.v1,r=this.v2;return n.set(Ls(t,i.x,o.x,r.x),Ls(t,i.y,o.y,r.y),Ls(t,i.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eh extends zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,o=(i.length-1)*t,r=Math.floor(o),a=o-r,l=i[r===0?r:r-1],c=i[r],h=i[r>i.length-2?i.length-1:r+1],d=i[r>i.length-3?i.length-1:r+2];return n.set(wl(a,l.x,c.x,h.x,d.x),wl(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Aa=Object.freeze({__proto__:null,ArcCurve:Id,CatmullRomCurve3:Ld,CubicBezierCurve:Kc,CubicBezierCurve3:Bd,EllipseCurve:Xa,LineCurve:Qc,LineCurve3:Vd,QuadraticBezierCurve:th,QuadraticBezierCurve3:Gd,SplineCurve:eh});class Hd extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Aa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let o=0;for(;o<i.length;){if(i[o]>=n){const r=i[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,o=this.curves;i<o.length;i++){const r=o[i],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Aa[i.type]().fromJSON(i))}return this}}class Ca extends Hd{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Qc(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const o=new th(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(o),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,o,r){const a=new Kc(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new eh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,i,o,r),this}absarc(t,e,n,i,o,r){return this.absellipse(t,e,n,n,i,o,r),this}ellipse(t,e,n,i,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,i,o,r,a,l),this}absellipse(t,e,n,i,o,r,a,l){const c=new Xa(t,e,n,i,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Wo extends ke{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ne(i,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,d=new U,u=new pt,f=new U,g=new U,_=new U;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let x=0;x<=e;x++){const b=n+x*h*i,y=Math.sin(b),E=Math.cos(b);for(let v=0;v<=t.length-1;v++){d.x=t[v].x*y,d.y=t[v].y,d.z=t[v].x*E,r.push(d.x,d.y,d.z),u.x=x/e,u.y=v/(t.length-1),a.push(u.x,u.y);const A=l[3*v+0]*y,w=l[3*v+1],S=l[3*v+0]*E;c.push(A,w,S)}}for(let x=0;x<e;x++)for(let b=0;b<t.length-1;b++){const y=b+x*t.length,E=y,v=y+t.length,A=y+t.length+1,w=y+1;o.push(E,v,w),o.push(A,w,v)}this.setIndex(o),this.setAttribute("position",new _e(r,3)),this.setAttribute("uv",new _e(a,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wo(t.points,t.segments,t.phiStart,t.phiLength)}}class qa extends ke{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new U,h=new pt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=n+d/e*i;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new _e(r,3)),this.setAttribute("normal",new _e(a,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qa(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class qt extends ke{constructor(t=1,e=1,n=1,i=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),o=Math.floor(o);const h=[],d=[],u=[],f=[];let g=0;const _=[],m=n/2;let p=0;x(),r===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new _e(d,3)),this.setAttribute("normal",new _e(u,3)),this.setAttribute("uv",new _e(f,2));function x(){const y=new U,E=new U;let v=0;const A=(e-t)/n;for(let w=0;w<=o;w++){const S=[],M=w/o,P=M*(e-t)+t;for(let D=0;D<=i;D++){const k=D/i,z=k*l+a,F=Math.sin(z),N=Math.cos(z);E.x=P*F,E.y=-M*n+m,E.z=P*N,d.push(E.x,E.y,E.z),y.set(F,A,N).normalize(),u.push(y.x,y.y,y.z),f.push(k,1-M),S.push(g++)}_.push(S)}for(let w=0;w<i;w++)for(let S=0;S<o;S++){const M=_[S][w],P=_[S+1][w],D=_[S+1][w+1],k=_[S][w+1];(t>0||S!==0)&&(h.push(M,P,k),v+=3),(e>0||S!==o-1)&&(h.push(P,D,k),v+=3)}c.addGroup(p,v,0),p+=v}function b(y){const E=g,v=new pt,A=new U;let w=0;const S=y===!0?t:e,M=y===!0?1:-1;for(let D=1;D<=i;D++)d.push(0,m*M,0),u.push(0,M,0),f.push(.5,.5),g++;const P=g;for(let D=0;D<=i;D++){const z=D/i*l+a,F=Math.cos(z),N=Math.sin(z);A.x=S*N,A.y=m*M,A.z=S*F,d.push(A.x,A.y,A.z),u.push(0,M,0),v.x=F*.5+.5,v.y=N*.5*M+.5,f.push(v.x,v.y),g++}for(let D=0;D<i;D++){const k=E+D,z=P+D;y===!0?h.push(z,z+1,k):h.push(z+1,z,k),w+=3}c.addGroup(p,w,y===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hs extends qt{constructor(t=1,e=1,n=32,i=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,i,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new hs(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nh extends Ca{constructor(t){super(t),this.uuid=Xn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ca().fromJSON(i))}return this}}const Wd={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let o=ih(s,0,i,e,!0);const r=[];if(!o||o.next===o.prev)return r;let a,l,c,h,d,u,f;if(n&&(o=$d(s,t,o,e)),s.length>80*e){a=c=s[0],l=h=s[1];for(let g=e;g<i;g+=e)d=s[g],u=s[g+1],d<a&&(a=d),u<l&&(l=u),d>c&&(c=d),u>h&&(h=u);f=Math.max(c-a,h-l),f=f!==0?32767/f:0}return Ns(o,r,e,a,l,f,0),r}};function ih(s,t,e,n,i){let o,r;if(i===ru(s,t,e,n)>0)for(o=t;o<e;o+=n)r=Tl(o,s[o],s[o+1],r);else for(o=e-n;o>=t;o-=n)r=Tl(o,s[o],s[o+1],r);return r&&Xo(r,r.next)&&(Vs(r),r=r.next),r}function Ei(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Xo(e,e.next)||Se(e.prev,e,e.next)===0)){if(Vs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ns(s,t,e,n,i,o,r){if(!s)return;!r&&o&&tu(s,n,i,o);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,o?Yd(s,n,i,o):Xd(s)){t.push(l.i/e|0),t.push(s.i/e|0),t.push(c.i/e|0),Vs(s),s=c.next,a=c.next;continue}if(s=c,s===a){r?r===1?(s=qd(Ei(s),t,e),Ns(s,t,e,n,i,o,2)):r===2&&Zd(s,t,e,n,i,o):Ns(Ei(s),t,e,n,i,o,1);break}}}function Xd(s){const t=s.prev,e=s,n=s.next;if(Se(t,e,n)>=0)return!1;const i=t.x,o=e.x,r=n.x,a=t.y,l=e.y,c=n.y,h=i<o?i<r?i:r:o<r?o:r,d=a<l?a<c?a:c:l<c?l:c,u=i>o?i>r?i:r:o>r?o:r,f=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&ji(i,a,o,l,r,c,g.x,g.y)&&Se(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yd(s,t,e,n){const i=s.prev,o=s,r=s.next;if(Se(i,o,r)>=0)return!1;const a=i.x,l=o.x,c=r.x,h=i.y,d=o.y,u=r.y,f=a<l?a<c?a:c:l<c?l:c,g=h<d?h<u?h:u:d<u?d:u,_=a>l?a>c?a:c:l>c?l:c,m=h>d?h>u?h:u:d>u?d:u,p=Pa(f,g,t,e,n),x=Pa(_,m,t,e,n);let b=s.prevZ,y=s.nextZ;for(;b&&b.z>=p&&y&&y.z<=x;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&ji(a,h,l,d,c,u,b.x,b.y)&&Se(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&ji(a,h,l,d,c,u,y.x,y.y)&&Se(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=_&&b.y>=g&&b.y<=m&&b!==i&&b!==r&&ji(a,h,l,d,c,u,b.x,b.y)&&Se(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=x;){if(y.x>=f&&y.x<=_&&y.y>=g&&y.y<=m&&y!==i&&y!==r&&ji(a,h,l,d,c,u,y.x,y.y)&&Se(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function qd(s,t,e){let n=s;do{const i=n.prev,o=n.next.next;!Xo(i,o)&&sh(i,n,n.next,o)&&Bs(i,o)&&Bs(o,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(o.i/e|0),Vs(n),Vs(n.next),n=s=o),n=n.next}while(n!==s);return Ei(n)}function Zd(s,t,e,n,i,o){let r=s;do{let a=r.next.next;for(;a!==r.prev;){if(r.i!==a.i&&iu(r,a)){let l=oh(r,a);r=Ei(r,r.next),l=Ei(l,l.next),Ns(r,t,e,n,i,o,0),Ns(l,t,e,n,i,o,0);return}a=a.next}r=r.next}while(r!==s)}function $d(s,t,e,n){const i=[];let o,r,a,l,c;for(o=0,r=t.length;o<r;o++)a=t[o]*n,l=o<r-1?t[o+1]*n:s.length,c=ih(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(nu(c));for(i.sort(Jd),o=0;o<i.length;o++)e=jd(i[o],e);return e}function Jd(s,t){return s.x-t.x}function jd(s,t){const e=Kd(s,t);if(!e)return t;const n=oh(e,s);return Ei(n,n.next),Ei(e,e.next)}function Kd(s,t){let e=t,n=-1/0,i;const o=s.x,r=s.y;do{if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){const u=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=o&&u>n&&(n=u,i=e.x<e.next.x?e:e.next,u===o))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,l=i.x,c=i.y;let h=1/0,d;e=i;do o>=e.x&&e.x>=l&&o!==e.x&&ji(r<c?o:n,r,l,c,r<c?n:o,r,e.x,e.y)&&(d=Math.abs(r-e.y)/(o-e.x),Bs(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&Qd(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function Qd(s,t){return Se(s.prev,s,t.prev)<0&&Se(t.next,s,s.next)<0}function tu(s,t,e,n){let i=s;do i.z===0&&(i.z=Pa(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,eu(i)}function eu(s){let t,e,n,i,o,r,a,l,c=1;do{for(e=s,s=null,o=null,r=0;e;){for(r++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,l--),o?o.nextZ=i:s=i,i.prevZ=o,o=i;e=n}o.nextZ=null,c*=2}while(r>1);return s}function Pa(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function nu(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ji(s,t,e,n,i,o,r,a){return(i-r)*(t-a)>=(s-r)*(o-a)&&(s-r)*(n-a)>=(e-r)*(t-a)&&(e-r)*(o-a)>=(i-r)*(n-a)}function iu(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!su(s,t)&&(Bs(s,t)&&Bs(t,s)&&ou(s,t)&&(Se(s.prev,s,t.prev)||Se(s,t.prev,t))||Xo(s,t)&&Se(s.prev,s,s.next)>0&&Se(t.prev,t,t.next)>0)}function Se(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Xo(s,t){return s.x===t.x&&s.y===t.y}function sh(s,t,e,n){const i=bo(Se(s,t,e)),o=bo(Se(s,t,n)),r=bo(Se(e,n,s)),a=bo(Se(e,n,t));return!!(i!==o&&r!==a||i===0&&yo(s,e,t)||o===0&&yo(s,n,t)||r===0&&yo(e,s,n)||a===0&&yo(e,t,n))}function yo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function bo(s){return s>0?1:s<0?-1:0}function su(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&sh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Bs(s,t){return Se(s.prev,s,s.next)<0?Se(s,t,s.next)>=0&&Se(s,s.prev,t)>=0:Se(s,t,s.prev)<0||Se(s,s.next,t)<0}function ou(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,o=(s.y+t.y)/2;do e.y>o!=e.next.y>o&&e.next.y!==e.y&&i<(e.next.x-e.x)*(o-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function oh(s,t){const e=new Ra(s.i,s.x,s.y),n=new Ra(t.i,t.x,t.y),i=s.next,o=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,o.next=n,n.prev=o,n}function Tl(s,t,e,n){const i=new Ra(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vs(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ra(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ru(s,t,e,n){let i=0;for(let o=t,r=e-n;o<e;o+=n)i+=(s[r]-s[o])*(s[o+1]+s[r+1]),r=o;return i}class Ds{static area(t){const e=t.length;let n=0;for(let i=e-1,o=0;o<e;i=o++)n+=t[i].x*t[o].y-t[o].x*t[i].y;return n*.5}static isClockWise(t){return Ds.area(t)<0}static triangulateShape(t,e){const n=[],i=[],o=[];El(t),Al(n,t);let r=t.length;e.forEach(El);for(let l=0;l<e.length;l++)i.push(r),r+=e[l].length,Al(n,e[l]);const a=Wd.triangulate(n,i);for(let l=0;l<a.length;l+=3)o.push(a.slice(l,l+3));return o}}function El(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Al(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Za extends ke{constructor(t=new nh([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],o=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];r(c)}this.setAttribute("position",new _e(i,3)),this.setAttribute("uv",new _e(o,2)),this.computeVertexNormals();function r(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:au;let b,y=!1,E,v,A,w;p&&(b=p.getSpacedPoints(h),y=!0,u=!1,E=p.computeFrenetFrames(h,!1),v=new U,A=new U,w=new U),u||(m=0,f=0,g=0,_=0);const S=a.extractPoints(c);let M=S.shape;const P=S.holes;if(!Ds.isClockWise(M)){M=M.reverse();for(let rt=0,J=P.length;rt<J;rt++){const L=P[rt];Ds.isClockWise(L)&&(P[rt]=L.reverse())}}const k=Ds.triangulateShape(M,P),z=M;for(let rt=0,J=P.length;rt<J;rt++){const L=P[rt];M=M.concat(L)}function F(rt,J,L){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),rt.clone().addScaledVector(J,L)}const N=M.length,G=k.length;function H(rt,J,L){let Ft,ft,Pt;const at=rt.x-J.x,Wt=rt.y-J.y,bt=L.x-rt.x,I=L.y-rt.y,T=at*at+Wt*Wt,Z=at*I-Wt*bt;if(Math.abs(Z)>Number.EPSILON){const it=Math.sqrt(T),ct=Math.sqrt(bt*bt+I*I),R=J.x-Wt/it,O=J.y+at/it,Y=L.x-I/ct,q=L.y+bt/ct,Ut=((Y-R)*I-(q-O)*bt)/(at*I-Wt*bt);Ft=R+at*Ut-rt.x,ft=O+Wt*Ut-rt.y;const dt=Ft*Ft+ft*ft;if(dt<=2)return new pt(Ft,ft);Pt=Math.sqrt(dt/2)}else{let it=!1;at>Number.EPSILON?bt>Number.EPSILON&&(it=!0):at<-Number.EPSILON?bt<-Number.EPSILON&&(it=!0):Math.sign(Wt)===Math.sign(I)&&(it=!0),it?(Ft=-Wt,ft=at,Pt=Math.sqrt(T)):(Ft=at,ft=Wt,Pt=Math.sqrt(T/2))}return new pt(Ft/Pt,ft/Pt)}const j=[];for(let rt=0,J=z.length,L=J-1,Ft=rt+1;rt<J;rt++,L++,Ft++)L===J&&(L=0),Ft===J&&(Ft=0),j[rt]=H(z[rt],z[L],z[Ft]);const B=[];let $,ot=j.concat();for(let rt=0,J=P.length;rt<J;rt++){const L=P[rt];$=[];for(let Ft=0,ft=L.length,Pt=ft-1,at=Ft+1;Ft<ft;Ft++,Pt++,at++)Pt===ft&&(Pt=0),at===ft&&(at=0),$[Ft]=H(L[Ft],L[Pt],L[at]);B.push($),ot=ot.concat($)}for(let rt=0;rt<m;rt++){const J=rt/m,L=f*Math.cos(J*Math.PI/2),Ft=g*Math.sin(J*Math.PI/2)+_;for(let ft=0,Pt=z.length;ft<Pt;ft++){const at=F(z[ft],j[ft],Ft);ut(at.x,at.y,-L)}for(let ft=0,Pt=P.length;ft<Pt;ft++){const at=P[ft];$=B[ft];for(let Wt=0,bt=at.length;Wt<bt;Wt++){const I=F(at[Wt],$[Wt],Ft);ut(I.x,I.y,-L)}}}const ht=g+_;for(let rt=0;rt<N;rt++){const J=u?F(M[rt],ot[rt],ht):M[rt];y?(A.copy(E.normals[0]).multiplyScalar(J.x),v.copy(E.binormals[0]).multiplyScalar(J.y),w.copy(b[0]).add(A).add(v),ut(w.x,w.y,w.z)):ut(J.x,J.y,0)}for(let rt=1;rt<=h;rt++)for(let J=0;J<N;J++){const L=u?F(M[J],ot[J],ht):M[J];y?(A.copy(E.normals[rt]).multiplyScalar(L.x),v.copy(E.binormals[rt]).multiplyScalar(L.y),w.copy(b[rt]).add(A).add(v),ut(w.x,w.y,w.z)):ut(L.x,L.y,d/h*rt)}for(let rt=m-1;rt>=0;rt--){const J=rt/m,L=f*Math.cos(J*Math.PI/2),Ft=g*Math.sin(J*Math.PI/2)+_;for(let ft=0,Pt=z.length;ft<Pt;ft++){const at=F(z[ft],j[ft],Ft);ut(at.x,at.y,d+L)}for(let ft=0,Pt=P.length;ft<Pt;ft++){const at=P[ft];$=B[ft];for(let Wt=0,bt=at.length;Wt<bt;Wt++){const I=F(at[Wt],$[Wt],Ft);y?ut(I.x,I.y+b[h-1].y,b[h-1].x+L):ut(I.x,I.y,d+L)}}}tt(),lt();function tt(){const rt=i.length/3;if(u){let J=0,L=N*J;for(let Ft=0;Ft<G;Ft++){const ft=k[Ft];It(ft[2]+L,ft[1]+L,ft[0]+L)}J=h+m*2,L=N*J;for(let Ft=0;Ft<G;Ft++){const ft=k[Ft];It(ft[0]+L,ft[1]+L,ft[2]+L)}}else{for(let J=0;J<G;J++){const L=k[J];It(L[2],L[1],L[0])}for(let J=0;J<G;J++){const L=k[J];It(L[0]+N*h,L[1]+N*h,L[2]+N*h)}}n.addGroup(rt,i.length/3-rt,0)}function lt(){const rt=i.length/3;let J=0;vt(z,J),J+=z.length;for(let L=0,Ft=P.length;L<Ft;L++){const ft=P[L];vt(ft,J),J+=ft.length}n.addGroup(rt,i.length/3-rt,1)}function vt(rt,J){let L=rt.length;for(;--L>=0;){const Ft=L;let ft=L-1;ft<0&&(ft=rt.length-1);for(let Pt=0,at=h+m*2;Pt<at;Pt++){const Wt=N*Pt,bt=N*(Pt+1),I=J+Ft+Wt,T=J+ft+Wt,Z=J+ft+bt,it=J+Ft+bt;Bt(I,T,Z,it)}}}function ut(rt,J,L){l.push(rt),l.push(J),l.push(L)}function It(rt,J,L){zt(rt),zt(J),zt(L);const Ft=i.length/3,ft=x.generateTopUV(n,i,Ft-3,Ft-2,Ft-1);Et(ft[0]),Et(ft[1]),Et(ft[2])}function Bt(rt,J,L,Ft){zt(rt),zt(J),zt(Ft),zt(J),zt(L),zt(Ft);const ft=i.length/3,Pt=x.generateSideWallUV(n,i,ft-6,ft-3,ft-2,ft-1);Et(Pt[0]),Et(Pt[1]),Et(Pt[3]),Et(Pt[1]),Et(Pt[2]),Et(Pt[3])}function zt(rt){i.push(l[rt*3+0]),i.push(l[rt*3+1]),i.push(l[rt*3+2])}function Et(rt){o.push(rt.x),o.push(rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return lu(e,n,t)}static fromJSON(t,e){const n=[];for(let o=0,r=t.shapes.length;o<r;o++){const a=e[t.shapes[o]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Aa[i.type]().fromJSON(i)),new Za(n,t.options)}}const au={generateTopUV:function(s,t,e,n,i){const o=t[e*3],r=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[i*3],h=t[i*3+1];return[new pt(o,r),new pt(a,l),new pt(c,h)]},generateSideWallUV:function(s,t,e,n,i,o){const r=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[i*3],f=t[i*3+1],g=t[i*3+2],_=t[o*3],m=t[o*3+1],p=t[o*3+2];return Math.abs(a-h)<Math.abs(r-c)?[new pt(r,1-l),new pt(c,1-d),new pt(u,1-g),new pt(_,1-p)]:[new pt(a,1-l),new pt(h,1-d),new pt(f,1-g),new pt(m,1-p)]}};function lu(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const o=s[n];e.shapes.push(o.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qs extends ke{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=t/a,u=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const x=p*u-r;for(let b=0;b<c;b++){const y=b*d-o;g.push(y,-x,0),_.push(0,0,1),m.push(b/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<a;x++){const b=x+c*p,y=x+c*(p+1),E=x+1+c*(p+1),v=x+1+c*p;f.push(b,y,v),f.push(y,E,v)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qs(t.width,t.height,t.widthSegments,t.heightSegments)}}class $a extends ke{constructor(t=.5,e=1,n=32,i=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:o,thetaLength:r},n=Math.max(3,n),i=Math.max(1,i);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/i,f=new U,g=new pt;for(let _=0;_<=i;_++){for(let m=0;m<=n;m++){const p=o+m/n*r;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let _=0;_<i;_++){const m=_*(n+1);for(let p=0;p<n;p++){const x=p+m,b=x,y=x+n+1,E=x+n+2,v=x+1;a.push(b,y,v),a.push(y,E,v)}}this.setIndex(a),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $a(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class me extends ke{constructor(t=1,e=32,n=16,i=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new U,u=new U,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const x=[],b=p/n;let y=0;p===0&&r===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let E=0;E<=e;E++){const v=E/e;d.x=-t*Math.cos(i+v*o)*Math.sin(r+b*a),d.y=t*Math.cos(r+b*a),d.z=t*Math.sin(i+v*o)*Math.sin(r+b*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),_.push(u.x,u.y,u.z),m.push(v+y,1-b),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const b=h[p][x+1],y=h[p][x],E=h[p+1][x],v=h[p+1][x+1];(p!==0||r>0)&&f.push(b,y,v),(p!==n-1||l<Math.PI)&&f.push(y,E,v)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new me(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class kn extends ke{constructor(t=1,e=.4,n=12,i=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:o},n=Math.floor(n),i=Math.floor(i);const r=[],a=[],l=[],c=[],h=new U,d=new U,u=new U;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){const _=g/i*o,m=f/n*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(_),d.y=(t+e*Math.cos(m))*Math.sin(_),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){const _=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,x=(i+1)*f+g;r.push(_,m,x),r.push(m,p,x)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(l,3)),this.setAttribute("uv",new _e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Lt extends Ai{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class cu extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class hu extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class Yo extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class du extends Yo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Tr=new ge,Cl=new U,Pl=new U;class rh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wa,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cl),Pl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pl),e.updateMatrixWorld(),Tr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class uu extends rh{constructor(){super(new Ze(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=No*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||i!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=i,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class fu extends Yo{constructor(t,e,n=0,i=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.distance=n,this.angle=i,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new uu}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Rl=new ge,Ts=new U,Er=new U;class pu extends rh{constructor(){super(new Ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ts.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ts),Er.copy(n.position),Er.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Er),n.updateMatrixWorld(),i.makeTranslation(-Ts.x,-Ts.y,-Ts.z),Rl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Rl)}}class ns extends Yo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new pu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class mu extends Wc{constructor(t=-1,e=1,n=1,i=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=i+e,l=i-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class gu extends Yo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class _u extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Il(s,t,e,n){const i=xu(n);switch(e){case Ec:return s*t;case Cc:return s*t;case Pc:return s*t*2;case Rc:return s*t/i.components*i.byteLength;case Na:return s*t/i.components*i.byteLength;case Ic:return s*t*2/i.components*i.byteLength;case Ba:return s*t*2/i.components*i.byteLength;case Ac:return s*t*3/i.components*i.byteLength;case yn:return s*t*4/i.components*i.byteLength;case Va:return s*t*4/i.components*i.byteLength;case Io:case Lo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ko:case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ta:case na:return Math.max(s,16)*Math.max(t,8)/4;case Qr:case ea:return Math.max(s,8)*Math.max(t,8)/2;case ia:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case oa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ra:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case aa:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case la:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ca:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ha:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case da:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ua:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case fa:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case pa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ma:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ga:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case _a:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case xa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case va:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case zo:case ya:case ba:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Lc:case Ma:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Sa:case wa:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xu(s){switch(s){case qn:case Sc:return{byteLength:1,components:1};case Os:case wc:case Hs:return{byteLength:2,components:1};case Oa:case Ua:return{byteLength:2,components:4};case wi:case Fa:case Hn:return{byteLength:4,components:1};case Tc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:za}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=za);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ah(){let s=null,t=!1,e=null,n=null;function i(o,r){e(o,r),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){s=o}}}function vu(s){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),a.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],_=d[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,d[u]=_)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const _=d[f];s.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(s.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:o,update:r}}var yu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bu=`#ifdef USE_ALPHAHASH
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
#endif`,Mu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Su=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eu=`#ifdef USE_AOMAP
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
#endif`,Au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cu=`#ifdef USE_BATCHING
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
#endif`,Pu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ru=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ku=`#ifdef USE_IRIDESCENCE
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
#endif`,Du=`#ifdef USE_BUMPMAP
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
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hu=`#define PI 3.141592653589793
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
} // validated`,Wu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xu=`vec3 transformedNormal = objectNormal;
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
#endif`,Yu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ju="gl_FragColor = linearToOutputTexel( gl_FragColor );",ju=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ku=`#ifdef USE_ENVMAP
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
#endif`,Qu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,of=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,af=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,cf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uf=`uniform bool receiveShadow;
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
#endif`,ff=`#ifdef USE_ENVMAP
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
#endif`,pf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,vf=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ef=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Af=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rf=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Df=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ff=`#ifdef USE_MORPHTARGETS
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
#endif`,Of=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hf=`#ifdef USE_NORMALMAP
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
#endif`,Wf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$f=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ep=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,np=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,op=`float getShadowMask() {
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
}`,rp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ap=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,hp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pp=`#ifdef USE_TRANSMISSION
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
#endif`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bp=`uniform sampler2D t2D;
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ep=`#include <common>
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
}`,Ap=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Dp=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Fp=`#define LAMBERT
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
}`,Op=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Bp=`#define NORMAL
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
}`,Vp=`#define NORMAL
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
}`,Gp=`#define PHONG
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
}`,Hp=`#define PHONG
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
}`,Wp=`#define STANDARD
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
}`,Xp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,qp=`#define TOON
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
}`,Zp=`uniform float size;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Jp=`#include <common>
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
}`,jp=`uniform vec3 color;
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
}`,Kp=`uniform float rotation;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:yu,alphahash_pars_fragment:bu,alphamap_fragment:Mu,alphamap_pars_fragment:Su,alphatest_fragment:wu,alphatest_pars_fragment:Tu,aomap_fragment:Eu,aomap_pars_fragment:Au,batching_pars_vertex:Cu,batching_vertex:Pu,begin_vertex:Ru,beginnormal_vertex:Iu,bsdfs:Lu,iridescence_fragment:ku,bumpmap_pars_fragment:Du,clipping_planes_fragment:zu,clipping_planes_pars_fragment:Fu,clipping_planes_pars_vertex:Ou,clipping_planes_vertex:Uu,color_fragment:Nu,color_pars_fragment:Bu,color_pars_vertex:Vu,color_vertex:Gu,common:Hu,cube_uv_reflection_fragment:Wu,defaultnormal_vertex:Xu,displacementmap_pars_vertex:Yu,displacementmap_vertex:qu,emissivemap_fragment:Zu,emissivemap_pars_fragment:$u,colorspace_fragment:Ju,colorspace_pars_fragment:ju,envmap_fragment:Ku,envmap_common_pars_fragment:Qu,envmap_pars_fragment:tf,envmap_pars_vertex:ef,envmap_physical_pars_fragment:ff,envmap_vertex:nf,fog_vertex:sf,fog_pars_vertex:of,fog_fragment:rf,fog_pars_fragment:af,gradientmap_pars_fragment:lf,lightmap_pars_fragment:cf,lights_lambert_fragment:hf,lights_lambert_pars_fragment:df,lights_pars_begin:uf,lights_toon_fragment:pf,lights_toon_pars_fragment:mf,lights_phong_fragment:gf,lights_phong_pars_fragment:_f,lights_physical_fragment:xf,lights_physical_pars_fragment:vf,lights_fragment_begin:yf,lights_fragment_maps:bf,lights_fragment_end:Mf,logdepthbuf_fragment:Sf,logdepthbuf_pars_fragment:wf,logdepthbuf_pars_vertex:Tf,logdepthbuf_vertex:Ef,map_fragment:Af,map_pars_fragment:Cf,map_particle_fragment:Pf,map_particle_pars_fragment:Rf,metalnessmap_fragment:If,metalnessmap_pars_fragment:Lf,morphinstance_vertex:kf,morphcolor_vertex:Df,morphnormal_vertex:zf,morphtarget_pars_vertex:Ff,morphtarget_vertex:Of,normal_fragment_begin:Uf,normal_fragment_maps:Nf,normal_pars_fragment:Bf,normal_pars_vertex:Vf,normal_vertex:Gf,normalmap_pars_fragment:Hf,clearcoat_normal_fragment_begin:Wf,clearcoat_normal_fragment_maps:Xf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:qf,opaque_fragment:Zf,packing:$f,premultiplied_alpha_fragment:Jf,project_vertex:jf,dithering_fragment:Kf,dithering_pars_fragment:Qf,roughnessmap_fragment:tp,roughnessmap_pars_fragment:ep,shadowmap_pars_fragment:np,shadowmap_pars_vertex:ip,shadowmap_vertex:sp,shadowmask_pars_fragment:op,skinbase_vertex:rp,skinning_pars_vertex:ap,skinning_vertex:lp,skinnormal_vertex:cp,specularmap_fragment:hp,specularmap_pars_fragment:dp,tonemapping_fragment:up,tonemapping_pars_fragment:fp,transmission_fragment:pp,transmission_pars_fragment:mp,uv_pars_fragment:gp,uv_pars_vertex:_p,uv_vertex:xp,worldpos_vertex:vp,background_vert:yp,background_frag:bp,backgroundCube_vert:Mp,backgroundCube_frag:Sp,cube_vert:wp,cube_frag:Tp,depth_vert:Ep,depth_frag:Ap,distanceRGBA_vert:Cp,distanceRGBA_frag:Pp,equirect_vert:Rp,equirect_frag:Ip,linedashed_vert:Lp,linedashed_frag:kp,meshbasic_vert:Dp,meshbasic_frag:zp,meshlambert_vert:Fp,meshlambert_frag:Op,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Bp,meshnormal_frag:Vp,meshphong_vert:Gp,meshphong_frag:Hp,meshphysical_vert:Wp,meshphysical_frag:Xp,meshtoon_vert:Yp,meshtoon_frag:qp,points_vert:Zp,points_frag:$p,shadow_vert:Jp,shadow_frag:jp,sprite_vert:Kp,sprite_frag:Qp},St={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Cn={basic:{uniforms:Ge([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ge([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ge([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ge([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ge([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ge([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ge([St.points,St.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ge([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ge([St.common,St.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ge([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ge([St.sprite,St.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ge([St.common,St.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ge([St.lights,St.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};Cn.physical={uniforms:Ge([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};const Mo={r:0,b:0,g:0},mi=new Mn,tm=new ge;function em(s,t,e,n,i,o,r){const a=new $t(0);let l=o===!0?0:1,c,h,d=null,u=0,f=null;function g(b){let y=b.isScene===!0?b.background:null;return y&&y.isTexture&&(y=(b.backgroundBlurriness>0?e:t).get(y)),y}function _(b){let y=!1;const E=g(b);E===null?p(a,l):E&&E.isColor&&(p(E,1),y=!0);const v=s.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(b,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===Go)?(h===void 0&&(h=new st(new Ht(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:cs(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(v,A,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),mi.copy(y.backgroundRotation),mi.x*=-1,mi.y*=-1,mi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(mi.y*=-1,mi.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(mi)),h.material.toneMapped=oe.getTransfer(E.colorSpace)!==de,(d!==E||u!==E.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new st(new qs(2,2),new oi({name:"BackgroundMaterial",uniforms:cs(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=oe.getTransfer(E.colorSpace)!==de,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||u!==E.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,d=E,u=E.version,f=s.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function p(b,y){b.getRGB(Mo,Hc(s)),n.buffers.color.setClear(Mo.r,Mo.g,Mo.b,y,r)}function x(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(b,y=1){a.set(b),l=y,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,p(a,l)},render:_,addToRenderList:m,dispose:x}}function nm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=u(null);let o=i,r=!1;function a(M,P,D,k,z){let F=!1;const N=d(k,D,P);o!==N&&(o=N,c(o.object)),F=f(M,k,D,z),F&&g(M,k,D,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(F||r)&&(r=!1,y(M,P,D,k),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,P,D){const k=D.wireframe===!0;let z=n[M.id];z===void 0&&(z={},n[M.id]=z);let F=z[P.id];F===void 0&&(F={},z[P.id]=F);let N=F[k];return N===void 0&&(N=u(l()),F[k]=N),N}function u(M){const P=[],D=[],k=[];for(let z=0;z<e;z++)P[z]=0,D[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:D,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,P,D,k){const z=o.attributes,F=P.attributes;let N=0;const G=D.getAttributes();for(const H in G)if(G[H].location>=0){const B=z[H];let $=F[H];if($===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&($=M.instanceColor)),B===void 0||B.attribute!==$||$&&B.data!==$.data)return!0;N++}return o.attributesNum!==N||o.index!==k}function g(M,P,D,k){const z={},F=P.attributes;let N=0;const G=D.getAttributes();for(const H in G)if(G[H].location>=0){let B=F[H];B===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(B=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(B=M.instanceColor));const $={};$.attribute=B,B&&B.data&&($.data=B.data),z[H]=$,N++}o.attributes=z,o.attributesNum=N,o.index=k}function _(){const M=o.newAttributes;for(let P=0,D=M.length;P<D;P++)M[P]=0}function m(M){p(M,0)}function p(M,P){const D=o.newAttributes,k=o.enabledAttributes,z=o.attributeDivisors;D[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),z[M]!==P&&(s.vertexAttribDivisor(M,P),z[M]=P)}function x(){const M=o.newAttributes,P=o.enabledAttributes;for(let D=0,k=P.length;D<k;D++)P[D]!==M[D]&&(s.disableVertexAttribArray(D),P[D]=0)}function b(M,P,D,k,z,F,N){N===!0?s.vertexAttribIPointer(M,P,D,z,F):s.vertexAttribPointer(M,P,D,k,z,F)}function y(M,P,D,k){_();const z=k.attributes,F=D.getAttributes(),N=P.defaultAttributeValues;for(const G in F){const H=F[G];if(H.location>=0){let j=z[G];if(j===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(j=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(j=M.instanceColor)),j!==void 0){const B=j.normalized,$=j.itemSize,ot=t.get(j);if(ot===void 0)continue;const ht=ot.buffer,tt=ot.type,lt=ot.bytesPerElement,vt=tt===s.INT||tt===s.UNSIGNED_INT||j.gpuType===Fa;if(j.isInterleavedBufferAttribute){const ut=j.data,It=ut.stride,Bt=j.offset;if(ut.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let zt=0;zt<H.locationSize;zt++)b(H.location+zt,$/H.locationSize,tt,B,It*lt,(Bt+$/H.locationSize*zt)*lt,vt)}else{if(j.isInstancedBufferAttribute){for(let ut=0;ut<H.locationSize;ut++)p(H.location+ut,j.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let ut=0;ut<H.locationSize;ut++)m(H.location+ut);s.bindBuffer(s.ARRAY_BUFFER,ht);for(let ut=0;ut<H.locationSize;ut++)b(H.location+ut,$/H.locationSize,tt,B,$*lt,$/H.locationSize*ut*lt,vt)}}else if(N!==void 0){const B=N[G];if(B!==void 0)switch(B.length){case 2:s.vertexAttrib2fv(H.location,B);break;case 3:s.vertexAttrib3fv(H.location,B);break;case 4:s.vertexAttrib4fv(H.location,B);break;default:s.vertexAttrib1fv(H.location,B)}}}}x()}function E(){w();for(const M in n){const P=n[M];for(const D in P){const k=P[D];for(const z in k)h(k[z].object),delete k[z];delete P[D]}delete n[M]}}function v(M){if(n[M.id]===void 0)return;const P=n[M.id];for(const D in P){const k=P[D];for(const z in k)h(k[z].object),delete k[z];delete P[D]}delete n[M.id]}function A(M){for(const P in n){const D=n[P];if(D[M.id]===void 0)continue;const k=D[M.id];for(const z in k)h(k[z].object),delete k[z];delete D[M.id]}}function w(){S(),r=!0,o!==i&&(o=i,c(o.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:w,resetDefaultState:S,dispose:E,releaseStatesOfGeometry:v,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function im(s,t,e){let n;function i(c){n=c}function o(c,h){s.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(s.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,n,1)}function l(c,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=h[_]*u[_];e.update(g,n,1)}}this.setMode=i,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function sm(s,t,e,n){let i;function o(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(A){return!(A!==yn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const w=A===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==qn&&n.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Hn&&!w)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),b=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,v=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:E,maxSamples:v}}function om(s){const t=this;let e=null,n=0,i=!1,o=!1;const r=new vi,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||n!==0||i;return i=u,n=d.length,f},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=s.get(d);if(!i||g===null||g.length===0||o&&!m)o?h(null):c();else{const x=o?0:n,b=x*4;let y=p.clippingState||null;l.value=y,y=h(g,u,b,f);for(let E=0;E!==b;++E)y[E]=e[E];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){const _=d!==null?d.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=f+_*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,y=f;b!==_;++b,y+=4)r.copy(d[b]).applyMatrix4(x,a),r.normal.toArray(m,y),m[y+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function rm(s){let t=new WeakMap;function e(r,a){return a===Jr?r.mapping=ss:a===jr&&(r.mapping=os),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Jr||a===jr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Ad(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",i),e(c.texture,r.mapping)}else return null}}return r}function i(r){const a=r.target;a.removeEventListener("dispose",i);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Ki=4,Ll=[.125,.215,.35,.446,.526,.582],Mi=20,Ar=new mu,kl=new $t;let Cr=null,Pr=0,Rr=0,Ir=!1;const yi=(1+Math.sqrt(5))/2,qi=1/yi,Dl=[new U(-yi,qi,0),new U(yi,qi,0),new U(-qi,0,yi),new U(qi,0,yi),new U(0,yi,-qi),new U(0,yi,qi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class Ia{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,i,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Cr,Pr,Rr),this._renderer.xr.enabled=Ir,t.scissorTest=!1,So(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ss||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Cr=this._renderer.getRenderTarget(),Pr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Ir=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:vn,minFilter:vn,generateMipmaps:!1,type:Hs,format:yn,colorSpace:ls,depthBuffer:!1},i=zl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=am(o)),this._blurMaterial=lm(o,t,e)}return i}_compileMaterial(t){const e=new st(this._lodPlanes[0],t);this._renderer.compile(e,Ar)}_sceneToCubeUV(t,e,n,i){const a=new Ze(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(kl),h.toneMapping=ii,h.autoClear=!1;const f=new Us({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new st(new Ht,f);let _=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(kl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):x===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const b=this._cubeSize;So(i,x*b,p>2?b:0,b,b),h.setRenderTarget(i),_&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===ss||t.mapping===os;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fl());const o=i?this._cubemapMaterial:this._equirectMaterial,r=new st(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;So(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,Ar)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let o=1;o<i;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Dl[(i-o-1)%Dl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,i,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,i,"latitudinal",o),this._halfBlur(r,t,n,n,i,"longitudinal",o)}_halfBlur(t,e,n,i,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new st(this._lodPlanes[i],c),u=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Mi-1),_=o/g,m=isFinite(o)?1+Math.floor(h*_):Mi;m>Mi&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);const p=[];let x=0;for(let A=0;A<Mi;++A){const w=A/_,S=Math.exp(-w*w/2);p.push(S),A===0?x+=S:A<m&&(x+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/x;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=g,u.mipInt.value=b-n;const y=this._sizeLods[i],E=3*y*(i>b-Ki?i-b+Ki:0),v=4*(this._cubeSize-y);So(e,E,v,3*y,2*y),l.setRenderTarget(e),l.render(d,Ar)}}function am(s){const t=[],e=[],n=[];let i=s;const o=s-Ki+1+Ll.length;for(let r=0;r<o;r++){const a=Math.pow(2,i);e.push(a);let l=1/a;r>s-Ki?l=Ll[r-s+Ki-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,_=3,m=2,p=1,x=new Float32Array(_*g*f),b=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let v=0;v<f;v++){const A=v%3*2/3-1,w=v>2?0:-1,S=[A,w,0,A+2/3,w,0,A+2/3,w+1,0,A,w,0,A+2/3,w+1,0,A,w+1,0];x.set(S,_*g*v),b.set(u,m*g*v);const M=[v,v,v,v,v,v];y.set(M,p*g*v)}const E=new ke;E.setAttribute("position",new tn(x,_)),E.setAttribute("uv",new tn(b,m)),E.setAttribute("faceIndex",new tn(y,p)),t.push(E),i>Ki&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function zl(s,t,e){const n=new Ti(s,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function So(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function lm(s,t,e){const n=new Float32Array(Mi),i=new U(0,1,0);return new oi({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Fl(){return new oi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ja(),fragmentShader:`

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
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ol(){return new oi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ni,depthTest:!1,depthWrite:!1})}function Ja(){return`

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
	`}function cm(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Jr||l===jr,h=l===ss||l===os;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Ia(s)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return c&&f&&f.height>0||h&&f&&i(f)?(e===null&&(e=new Ia(s)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function i(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function hm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function dm(s,t,e,n){const i={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);u.removeEventListener("dispose",r),delete i[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return i[u.id]===!0||(u.addEventListener("dispose",r),i[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const f in u)t.update(u[f],s.ARRAY_BUFFER)}function c(d){const u=[],f=d.index,g=d.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let b=0,y=x.length;b<y;b+=3){const E=x[b+0],v=x[b+1],A=x[b+2];u.push(E,v,v,A,A,E)}}else if(g!==void 0){const x=g.array;_=g.version;for(let b=0,y=x.length/3-1;b<y;b+=3){const E=b+0,v=b+1,A=b+2;u.push(E,v,v,A,A,E)}}else return;const m=new(zc(u)?Gc:Vc)(u,1);m.version=_;const p=o.get(d);p&&t.remove(p),o.set(d,m)}function h(d){const u=o.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function um(s,t,e){let n;function i(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,f){s.drawElements(n,f,o,u*r),e.update(f,n,1)}function c(u,f,g){g!==0&&(s.drawElementsInstanced(n,f,o,u*r,g),e.update(f,n,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function d(u,f,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)c(u[p]/r,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,_,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function fm(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=a*(o/3);break;case s.LINES:e.lines+=a*(o/2);break;case s.LINE_STRIP:e.lines+=a*(o-1);break;case s.LINE_LOOP:e.lines+=a*o;break;case s.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function pm(s,t,e){const n=new WeakMap,i=new fe;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let M=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",M)};var f=M;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],x=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let E=a.attributes.position.count*y,v=1;E>t.maxTextureSize&&(v=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const A=new Float32Array(E*v*4*d),w=new Oc(A,E,v,d);w.type=Hn,w.needsUpdate=!0;const S=y*4;for(let P=0;P<d;P++){const D=p[P],k=x[P],z=b[P],F=E*v*4*P;for(let N=0;N<D.count;N++){const G=N*S;g===!0&&(i.fromBufferAttribute(D,N),A[F+G+0]=i.x,A[F+G+1]=i.y,A[F+G+2]=i.z,A[F+G+3]=0),_===!0&&(i.fromBufferAttribute(k,N),A[F+G+4]=i.x,A[F+G+5]=i.y,A[F+G+6]=i.z,A[F+G+7]=0),m===!0&&(i.fromBufferAttribute(z,N),A[F+G+8]=i.x,A[F+G+9]=i.y,A[F+G+10]=i.z,A[F+G+11]=z.itemSize===4?i.w:1)}}u={count:d,texture:w,size:new pt(E,v)},n.set(a,u),a.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",_),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:o}}function mm(s,t,e,n){let i=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(i.get(d)!==c&&(t.update(d),i.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;i.get(u)!==c&&(u.update(),i.set(u,c))}return d}function r(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const lh=new We,Ul=new jc(1,1),ch=new Oc,hh=new dd,dh=new Xc,Nl=[],Bl=[],Vl=new Float32Array(16),Gl=new Float32Array(9),Hl=new Float32Array(4);function us(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let o=Nl[i];if(o===void 0&&(o=new Float32Array(i),Nl[i]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,s[r].toArray(o,a)}return o}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Re(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function qo(s,t){let e=Bl[t];e===void 0&&(e=new Int32Array(t),Bl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function gm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function _m(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Re(e,t)}}function xm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Re(e,t)}}function vm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Re(e,t)}}function ym(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;Hl.set(n),s.uniformMatrix2fv(this.addr,!1,Hl),Re(e,n)}}function bm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;Gl.set(n),s.uniformMatrix3fv(this.addr,!1,Gl),Re(e,n)}}function Mm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Pe(e,n))return;Vl.set(n),s.uniformMatrix4fv(this.addr,!1,Vl),Re(e,n)}}function Sm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function wm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Re(e,t)}}function Tm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Re(e,t)}}function Em(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Re(e,t)}}function Am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Re(e,t)}}function Pm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Re(e,t)}}function Rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Re(e,t)}}function Im(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let o;this.type===s.SAMPLER_2D_SHADOW?(Ul.compareFunction=Dc,o=Ul):o=lh,e.setTexture2D(t||o,i)}function Lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||hh,i)}function km(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||dh,i)}function Dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ch,i)}function zm(s){switch(s){case 5126:return gm;case 35664:return _m;case 35665:return xm;case 35666:return vm;case 35674:return ym;case 35675:return bm;case 35676:return Mm;case 5124:case 35670:return Sm;case 35667:case 35671:return wm;case 35668:case 35672:return Tm;case 35669:case 35673:return Em;case 5125:return Am;case 36294:return Cm;case 36295:return Pm;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Im;case 35679:case 36299:case 36307:return Lm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return Dm}}function Fm(s,t){s.uniform1fv(this.addr,t)}function Om(s,t){const e=us(t,this.size,2);s.uniform2fv(this.addr,e)}function Um(s,t){const e=us(t,this.size,3);s.uniform3fv(this.addr,e)}function Nm(s,t){const e=us(t,this.size,4);s.uniform4fv(this.addr,e)}function Bm(s,t){const e=us(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Vm(s,t){const e=us(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Gm(s,t){const e=us(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Hm(s,t){s.uniform1iv(this.addr,t)}function Wm(s,t){s.uniform2iv(this.addr,t)}function Xm(s,t){s.uniform3iv(this.addr,t)}function Ym(s,t){s.uniform4iv(this.addr,t)}function qm(s,t){s.uniform1uiv(this.addr,t)}function Zm(s,t){s.uniform2uiv(this.addr,t)}function $m(s,t){s.uniform3uiv(this.addr,t)}function Jm(s,t){s.uniform4uiv(this.addr,t)}function jm(s,t,e){const n=this.cache,i=t.length,o=qo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let r=0;r!==i;++r)e.setTexture2D(t[r]||lh,o[r])}function Km(s,t,e){const n=this.cache,i=t.length,o=qo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let r=0;r!==i;++r)e.setTexture3D(t[r]||hh,o[r])}function Qm(s,t,e){const n=this.cache,i=t.length,o=qo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let r=0;r!==i;++r)e.setTextureCube(t[r]||dh,o[r])}function t0(s,t,e){const n=this.cache,i=t.length,o=qo(e,i);Pe(n,o)||(s.uniform1iv(this.addr,o),Re(n,o));for(let r=0;r!==i;++r)e.setTexture2DArray(t[r]||ch,o[r])}function e0(s){switch(s){case 5126:return Fm;case 35664:return Om;case 35665:return Um;case 35666:return Nm;case 35674:return Bm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return Hm;case 35667:case 35671:return Wm;case 35668:case 35672:return Xm;case 35669:case 35673:return Ym;case 5125:return qm;case 36294:return Zm;case 36295:return $m;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return jm;case 35679:case 36299:case 36307:return Km;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return t0}}class n0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}}class i0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=e0(e.type)}}class s0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let o=0,r=i.length;o!==r;++o){const a=i[o];a.setValue(t,e[a.id],n)}}}const Lr=/(\w+)(\])?(\[|\.)?/g;function Wl(s,t){s.seq.push(t),s.map[t.id]=t}function o0(s,t,e){const n=s.name,i=n.length;for(Lr.lastIndex=0;;){const o=Lr.exec(n),r=Lr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===i){Wl(e,c===void 0?new n0(a,s,t):new i0(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new s0(a),Wl(e,d)),e=d}}}class Fo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const o=t.getActiveUniform(e,i),r=t.getUniformLocation(e,o.name);o0(o,r,this)}}setValue(t,e,n,i){const o=this.map[e];o!==void 0&&o.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,o=t.length;i!==o;++i){const r=t[i];r.id in e&&n.push(r)}return n}}function Xl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const r0=37297;let a0=0;function l0(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=i;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const Yl=new te;function c0(s){oe._getMatrix(Yl,oe.workingColorSpace,s);const t=`mat3( ${Yl.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(s)){case Oo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ql(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const o=/ERROR: 0:(\d+)/.exec(i);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+i+`

`+l0(s.getShaderSource(t),r)}else return i}function h0(s,t){const e=c0(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function d0(s,t){let e;switch(t){case Uh:e="Linear";break;case Nh:e="Reinhard";break;case Bh:e="Cineon";break;case bc:e="ACESFilmic";break;case Gh:e="AgX";break;case Hh:e="Neutral";break;case Vh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const wo=new U;function u0(){oe.getLuminanceCoefficients(wo);const s=wo.x.toFixed(4),t=wo.y.toFixed(4),e=wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function f0(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function p0(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function m0(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const o=s.getActiveAttrib(t,i),r=o.name;let a=1;o.type===s.FLOAT_MAT2&&(a=2),o.type===s.FLOAT_MAT3&&(a=3),o.type===s.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:s.getAttribLocation(t,r),locationSize:a}}return e}function Rs(s){return s!==""}function Zl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function $l(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const g0=/^[ \t]*#include +<([\w\d./]+)>/gm;function La(s){return s.replace(g0,x0)}const _0=new Map;function x0(s,t){let e=ee[t];if(e===void 0){const n=_0.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return La(e)}const v0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(s){return s.replace(v0,y0)}function y0(s,t,e,n){let i="";for(let o=parseInt(t);o<parseInt(e);o++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return i}function jl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function b0(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===xc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===vc?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Gn&&(t="SHADOWMAP_TYPE_VSM"),t}function M0(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ss:case os:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S0(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function w0(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case yc:t="ENVMAP_BLENDING_MULTIPLY";break;case Fh:t="ENVMAP_BLENDING_MIX";break;case Oh:t="ENVMAP_BLENDING_ADD";break}return t}function T0(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function E0(s,t,e,n){const i=s.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=b0(e),c=M0(e),h=S0(e),d=w0(e),u=T0(e),f=f0(e),g=p0(o),_=i.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),p.length>0&&(p+=`
`)):(m=[jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),p=[jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?ee.tonemapping_pars_fragment:"",e.toneMapping!==ii?d0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,h0("linearToOutputTexel",e.outputColorSpace),u0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),r=La(r),r=Zl(r,e),r=$l(r,e),a=La(a),a=Zl(a,e),a=$l(a,e),r=Jl(r),a=Jl(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===nl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===nl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const b=x+m+r,y=x+p+a,E=Xl(i,i.VERTEX_SHADER,b),v=Xl(i,i.FRAGMENT_SHADER,y);i.attachShader(_,E),i.attachShader(_,v),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function A(P){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),k=i.getShaderInfoLog(E).trim(),z=i.getShaderInfoLog(v).trim();let F=!0,N=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,E,v);else{const G=ql(i,E,"vertex"),H=ql(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+D+`
`+G+`
`+H)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(k===""||z==="")&&(N=!1);N&&(P.diagnostics={runnable:F,programLog:D,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}i.deleteShader(E),i.deleteShader(v),w=new Fo(i,_),S=m0(i,_)}let w;this.getUniforms=function(){return w===void 0&&A(this),w};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(_,r0)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=E,this.fragmentShader=v,this}let A0=0;class C0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(i)===!1&&(r.add(i),i.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new P0(t),e.set(t,n)),n}}class P0{constructor(t){this.id=A0++,this.code=t,this.usedTimes=0}}function R0(s,t,e,n,i,o,r){const a=new Nc,l=new C0,c=new Set,h=[],d=i.logarithmicDepthBuffer,u=i.vertexTextures;let f=i.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,P,D,k){const z=D.fog,F=k.geometry,N=S.isMeshStandardMaterial?D.environment:null,G=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),H=G&&G.mapping===Go?G.image.height:null,j=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const B=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$=B!==void 0?B.length:0;let ot=0;F.morphAttributes.position!==void 0&&(ot=1),F.morphAttributes.normal!==void 0&&(ot=2),F.morphAttributes.color!==void 0&&(ot=3);let ht,tt,lt,vt;if(j){const re=Cn[j];ht=re.vertexShader,tt=re.fragmentShader}else ht=S.vertexShader,tt=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),vt=l.getFragmentShaderID(S);const ut=s.getRenderTarget(),It=s.state.buffers.depth.getReversed(),Bt=k.isInstancedMesh===!0,zt=k.isBatchedMesh===!0,Et=!!S.map,rt=!!S.matcap,J=!!G,L=!!S.aoMap,Ft=!!S.lightMap,ft=!!S.bumpMap,Pt=!!S.normalMap,at=!!S.displacementMap,Wt=!!S.emissiveMap,bt=!!S.metalnessMap,I=!!S.roughnessMap,T=S.anisotropy>0,Z=S.clearcoat>0,it=S.dispersion>0,ct=S.iridescence>0,R=S.sheen>0,O=S.transmission>0,Y=T&&!!S.anisotropyMap,q=Z&&!!S.clearcoatMap,Ut=Z&&!!S.clearcoatNormalMap,dt=Z&&!!S.clearcoatRoughnessMap,xt=ct&&!!S.iridescenceMap,Ot=ct&&!!S.iridescenceThicknessMap,Nt=R&&!!S.sheenColorMap,Tt=R&&!!S.sheenRoughnessMap,Zt=!!S.specularMap,Jt=!!S.specularColorMap,se=!!S.specularIntensityMap,V=O&&!!S.transmissionMap,yt=O&&!!S.thicknessMap,et=!!S.gradientMap,nt=!!S.alphaMap,Ct=S.alphaTest>0,At=!!S.alphaHash,jt=!!S.extensions;let be=ii;S.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(be=s.toneMapping);const Ie={shaderID:j,shaderType:S.type,shaderName:S.name,vertexShader:ht,fragmentShader:tt,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:vt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:zt,batchingColor:zt&&k._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&k.instanceColor!==null,instancingMorph:Bt&&k.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:ls,alphaToCoverage:!!S.alphaToCoverage,map:Et,matcap:rt,envMap:J,envMapMode:J&&G.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Ft,bumpMap:ft,normalMap:Pt,displacementMap:u&&at,emissiveMap:Wt,normalMapObjectSpace:Pt&&S.normalMapType===qh,normalMapTangentSpace:Pt&&S.normalMapType===kc,metalnessMap:bt,roughnessMap:I,anisotropy:T,anisotropyMap:Y,clearcoat:Z,clearcoatMap:q,clearcoatNormalMap:Ut,clearcoatRoughnessMap:dt,dispersion:it,iridescence:ct,iridescenceMap:xt,iridescenceThicknessMap:Ot,sheen:R,sheenColorMap:Nt,sheenRoughnessMap:Tt,specularMap:Zt,specularColorMap:Jt,specularIntensityMap:se,transmission:O,transmissionMap:V,thicknessMap:yt,gradientMap:et,opaque:S.transparent===!1&&S.blending===Qi&&S.alphaToCoverage===!1,alphaMap:nt,alphaTest:Ct,alphaHash:At,combine:S.combine,mapUv:Et&&_(S.map.channel),aoMapUv:L&&_(S.aoMap.channel),lightMapUv:Ft&&_(S.lightMap.channel),bumpMapUv:ft&&_(S.bumpMap.channel),normalMapUv:Pt&&_(S.normalMap.channel),displacementMapUv:at&&_(S.displacementMap.channel),emissiveMapUv:Wt&&_(S.emissiveMap.channel),metalnessMapUv:bt&&_(S.metalnessMap.channel),roughnessMapUv:I&&_(S.roughnessMap.channel),anisotropyMapUv:Y&&_(S.anisotropyMap.channel),clearcoatMapUv:q&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Ut&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&_(S.sheenRoughnessMap.channel),specularMapUv:Zt&&_(S.specularMap.channel),specularColorMapUv:Jt&&_(S.specularColorMap.channel),specularIntensityMapUv:se&&_(S.specularIntensityMap.channel),transmissionMapUv:V&&_(S.transmissionMap.channel),thicknessMapUv:yt&&_(S.thicknessMap.channel),alphaMapUv:nt&&_(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Pt||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(Et||nt),fog:!!z,useFog:S.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:It,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ot,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:be,decodeVideoTexture:Et&&S.map.isVideoTexture===!0&&oe.getTransfer(S.map.colorSpace)===de,decodeVideoTextureEmissive:Wt&&S.emissiveMap.isVideoTexture===!0&&oe.getTransfer(S.emissiveMap.colorSpace)===de,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===He,flipSided:S.side===$e,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:jt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&S.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const P in S.defines)M.push(P),M.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(x(M,S),b(M,S),M.push(s.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function x(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function b(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=g[S.type];let P;if(M){const D=Cn[M];P=Sd.clone(D.uniforms)}else P=S.uniforms;return P}function E(S,M){let P;for(let D=0,k=h.length;D<k;D++){const z=h[D];if(z.cacheKey===M){P=z,++P.usedTimes;break}}return P===void 0&&(P=new E0(s,M,S,o),h.push(P)),P}function v(S){if(--S.usedTimes===0){const M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){l.remove(S)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:E,releaseProgram:v,releaseShaderCache:A,programs:h,dispose:w}}function I0(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function n(r){s.delete(r)}function i(r,a,l){s.get(r)[a]=l}function o(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:o}}function L0(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Kl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Ql(){const s=[];let t=0;const e=[],n=[],i=[];function o(){t=0,e.length=0,n.length=0,i.length=0}function r(d,u,f,g,_,m){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:_,group:m},s[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function a(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function l(d,u,f,g,_,m){const p=r(d,u,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||L0),n.length>1&&n.sort(u||Kl),i.length>1&&i.sort(u||Kl)}function h(){for(let d=t,u=s.length;d<u;d++){const f=s[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:o,push:a,unshift:l,finish:h,sort:c}}function k0(){let s=new WeakMap;function t(n,i){const o=s.get(n);let r;return o===void 0?(r=new Ql,s.set(n,[r])):i>=o.length?(r=new Ql,o.push(r)):r=o[i],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function D0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new $t};break;case"SpotLight":e={position:new U,direction:new U,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function z0(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let F0=0;function O0(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function U0(s){const t=new D0,e=z0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);const i=new U,o=new ge,r=new ge;function a(c){let h=0,d=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,x=0,b=0,y=0,E=0,v=0,A=0;c.sort(O0);for(let S=0,M=c.length;S<M;S++){const P=c[S],D=P.color,k=P.intensity,z=P.distance,F=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=D.r*k,d+=D.g*k,u+=D.b*k;else if(P.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(P.sh.coefficients[N],k);A++}else if(P.isDirectionalLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=F,n.directionalShadowMatrix[f]=P.shadow.matrix,x++}n.directional[f]=N,f++}else if(P.isSpotLight){const N=t.get(P);N.position.setFromMatrixPosition(P.matrixWorld),N.color.copy(D).multiplyScalar(k),N.distance=z,N.coneCos=Math.cos(P.angle),N.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),N.decay=P.decay,n.spot[_]=N;const G=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,G.updateMatrices(P),P.castShadow&&v++),n.spotLightMatrix[_]=G.matrix,P.castShadow){const H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,n.spotShadow[_]=H,n.spotShadowMap[_]=F,y++}_++}else if(P.isRectAreaLight){const N=t.get(P);N.color.copy(D).multiplyScalar(k),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=N,m++}else if(P.isPointLight){const N=t.get(P);if(N.color.copy(P.color).multiplyScalar(P.intensity),N.distance=P.distance,N.decay=P.decay,P.castShadow){const G=P.shadow,H=e.get(P);H.shadowIntensity=G.intensity,H.shadowBias=G.bias,H.shadowNormalBias=G.normalBias,H.shadowRadius=G.radius,H.shadowMapSize=G.mapSize,H.shadowCameraNear=G.camera.near,H.shadowCameraFar=G.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=P.shadow.matrix,b++}n.point[g]=N,g++}else if(P.isHemisphereLight){const N=t.get(P);N.skyColor.copy(P.color).multiplyScalar(k),N.groundColor.copy(P.groundColor).multiplyScalar(k),n.hemi[p]=N,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const w=n.hash;(w.directionalLength!==f||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==x||w.numPointShadows!==b||w.numSpotShadows!==y||w.numSpotMaps!==E||w.numLightProbes!==A)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+E-v,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=A,w.directionalLength=f,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=x,w.numPointShadows=b,w.numSpotShadows=y,w.numSpotMaps=E,w.numLightProbes=A,n.version=F0++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){const b=c[p];if(b.isDirectionalLight){const y=n.directional[d];y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),d++}else if(b.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),i.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(m),f++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),r.identity(),o.copy(b.matrixWorld),o.premultiply(m),r.extractRotation(o),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(r),y.halfHeight.applyMatrix4(r),g++}else if(b.isPointLight){const y=n.point[u];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),u++}else if(b.isHemisphereLight){const y=n.hemi[_];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function tc(s){const t=new U0(s),e=[],n=[];function i(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function N0(s){let t=new WeakMap;function e(i,o=0){const r=t.get(i);let a;return r===void 0?(a=new tc(s),t.set(i,[a])):o>=r.length?(a=new tc(s),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const B0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,V0=`uniform sampler2D shadow_pass;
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
}`;function G0(s,t,e){let n=new Wa;const i=new pt,o=new pt,r=new fe,a=new cu({depthPacking:Yh}),l=new hu,c={},h=e.maxTextureSize,d={[si]:$e,[$e]:si,[He]:He},u=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:B0,fragmentShader:V0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ke;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new st(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let p=this.type;this.render=function(v,A,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;const S=s.getRenderTarget(),M=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ni),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=p!==Gn&&this.type===Gn,z=p===Gn&&this.type!==Gn;for(let F=0,N=v.length;F<N;F++){const G=v[F],H=G.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;i.copy(H.mapSize);const j=H.getFrameExtents();if(i.multiply(j),o.copy(H.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(o.x=Math.floor(h/j.x),i.x=o.x*j.x,H.mapSize.x=o.x),i.y>h&&(o.y=Math.floor(h/j.y),i.y=o.y*j.y,H.mapSize.y=o.y)),H.map===null||k===!0||z===!0){const $=this.type!==Gn?{minFilter:bn,magFilter:bn}:{};H.map!==null&&H.map.dispose(),H.map=new Ti(i.x,i.y,$),H.map.texture.name=G.name+".shadowMap",H.camera.updateProjectionMatrix()}s.setRenderTarget(H.map),s.clear();const B=H.getViewportCount();for(let $=0;$<B;$++){const ot=H.getViewport($);r.set(o.x*ot.x,o.y*ot.y,o.x*ot.z,o.y*ot.w),D.viewport(r),H.updateMatrices(G,$),n=H.getFrustum(),y(A,w,H.camera,G,this.type)}H.isPointLightShadow!==!0&&this.type===Gn&&x(H,w),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,M,P)};function x(v,A){const w=t.update(_);u.defines.VSM_SAMPLES!==v.blurSamples&&(u.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Ti(i.x,i.y)),u.uniforms.shadow_pass.value=v.map.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(A,null,w,u,_,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(A,null,w,f,_,null)}function b(v,A,w,S){let M=null;const P=w.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(P!==void 0)M=P;else if(M=w.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const D=M.uuid,k=A.uuid;let z=c[D];z===void 0&&(z={},c[D]=z);let F=z[k];F===void 0&&(F=M.clone(),z[k]=F,A.addEventListener("dispose",E)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Gn?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:d[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,w.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const D=s.properties.get(M);D.light=w}return M}function y(v,A,w,S,M){if(v.visible===!1)return;if(v.layers.test(A.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&M===Gn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,v.matrixWorld);const k=t.update(v),z=v.material;if(Array.isArray(z)){const F=k.groups;for(let N=0,G=F.length;N<G;N++){const H=F[N],j=z[H.materialIndex];if(j&&j.visible){const B=b(v,j,S,M);v.onBeforeShadow(s,v,A,w,k,B,H),s.renderBufferDirect(w,null,k,B,v,H),v.onAfterShadow(s,v,A,w,k,B,H)}}}else if(z.visible){const F=b(v,z,S,M);v.onBeforeShadow(s,v,A,w,k,F,null),s.renderBufferDirect(w,null,k,F,v,null),v.onAfterShadow(s,v,A,w,k,F,null)}}const D=v.children;for(let k=0,z=D.length;k<z;k++)y(D[k],A,w,S,M)}function E(v){v.target.removeEventListener("dispose",E);for(const w in c){const S=c[w],M=v.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const H0={[Hr]:Wr,[Xr]:Zr,[Yr]:$r,[is]:qr,[Wr]:Hr,[Zr]:Xr,[$r]:Yr,[qr]:is};function W0(s,t){function e(){let V=!1;const yt=new fe;let et=null;const nt=new fe(0,0,0,0);return{setMask:function(Ct){et!==Ct&&!V&&(s.colorMask(Ct,Ct,Ct,Ct),et=Ct)},setLocked:function(Ct){V=Ct},setClear:function(Ct,At,jt,be,Ie){Ie===!0&&(Ct*=be,At*=be,jt*=be),yt.set(Ct,At,jt,be),nt.equals(yt)===!1&&(s.clearColor(Ct,At,jt,be),nt.copy(yt))},reset:function(){V=!1,et=null,nt.set(-1,0,0,0)}}}function n(){let V=!1,yt=!1,et=null,nt=null,Ct=null;return{setReversed:function(At){if(yt!==At){const jt=t.get("EXT_clip_control");yt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const be=Ct;Ct=null,this.setClear(be)}yt=At},getReversed:function(){return yt},setTest:function(At){At?ut(s.DEPTH_TEST):It(s.DEPTH_TEST)},setMask:function(At){et!==At&&!V&&(s.depthMask(At),et=At)},setFunc:function(At){if(yt&&(At=H0[At]),nt!==At){switch(At){case Hr:s.depthFunc(s.NEVER);break;case Wr:s.depthFunc(s.ALWAYS);break;case Xr:s.depthFunc(s.LESS);break;case is:s.depthFunc(s.LEQUAL);break;case Yr:s.depthFunc(s.EQUAL);break;case qr:s.depthFunc(s.GEQUAL);break;case Zr:s.depthFunc(s.GREATER);break;case $r:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}nt=At}},setLocked:function(At){V=At},setClear:function(At){Ct!==At&&(yt&&(At=1-At),s.clearDepth(At),Ct=At)},reset:function(){V=!1,et=null,nt=null,Ct=null,yt=!1}}}function i(){let V=!1,yt=null,et=null,nt=null,Ct=null,At=null,jt=null,be=null,Ie=null;return{setTest:function(re){V||(re?ut(s.STENCIL_TEST):It(s.STENCIL_TEST))},setMask:function(re){yt!==re&&!V&&(s.stencilMask(re),yt=re)},setFunc:function(re,Xe,nn){(et!==re||nt!==Xe||Ct!==nn)&&(s.stencilFunc(re,Xe,nn),et=re,nt=Xe,Ct=nn)},setOp:function(re,Xe,nn){(At!==re||jt!==Xe||be!==nn)&&(s.stencilOp(re,Xe,nn),At=re,jt=Xe,be=nn)},setLocked:function(re){V=re},setClear:function(re){Ie!==re&&(s.clearStencil(re),Ie=re)},reset:function(){V=!1,yt=null,et=null,nt=null,Ct=null,At=null,jt=null,be=null,Ie=null}}}const o=new e,r=new n,a=new i,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,y=null,E=null,v=null,A=new $t(0,0,0),w=0,S=!1,M=null,P=null,D=null,k=null,z=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,G=0;const H=s.getParameter(s.VERSION);H.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=G>=1):H.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=G>=2);let j=null,B={};const $=s.getParameter(s.SCISSOR_BOX),ot=s.getParameter(s.VIEWPORT),ht=new fe().fromArray($),tt=new fe().fromArray(ot);function lt(V,yt,et,nt){const Ct=new Uint8Array(4),At=s.createTexture();s.bindTexture(V,At),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let jt=0;jt<et;jt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,nt,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(yt+jt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return At}const vt={};vt[s.TEXTURE_2D]=lt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=lt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=lt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=lt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),r.setFunc(is),ft(!1),Pt(Ka),ut(s.CULL_FACE),L(ni);function ut(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function It(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Bt(V,yt){return d[V]!==yt?(s.bindFramebuffer(V,yt),d[V]=yt,V===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=yt),V===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function zt(V,yt){let et=f,nt=!1;if(V){et=u.get(yt),et===void 0&&(et=[],u.set(yt,et));const Ct=V.textures;if(et.length!==Ct.length||et[0]!==s.COLOR_ATTACHMENT0){for(let At=0,jt=Ct.length;At<jt;At++)et[At]=s.COLOR_ATTACHMENT0+At;et.length=Ct.length,nt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,nt=!0);nt&&s.drawBuffers(et)}function Et(V){return g!==V?(s.useProgram(V),g=V,!0):!1}const rt={[bi]:s.FUNC_ADD,[vh]:s.FUNC_SUBTRACT,[yh]:s.FUNC_REVERSE_SUBTRACT};rt[bh]=s.MIN,rt[Mh]=s.MAX;const J={[Sh]:s.ZERO,[wh]:s.ONE,[Th]:s.SRC_COLOR,[Vr]:s.SRC_ALPHA,[Ih]:s.SRC_ALPHA_SATURATE,[Ph]:s.DST_COLOR,[Ah]:s.DST_ALPHA,[Eh]:s.ONE_MINUS_SRC_COLOR,[Gr]:s.ONE_MINUS_SRC_ALPHA,[Rh]:s.ONE_MINUS_DST_COLOR,[Ch]:s.ONE_MINUS_DST_ALPHA,[Lh]:s.CONSTANT_COLOR,[kh]:s.ONE_MINUS_CONSTANT_COLOR,[Dh]:s.CONSTANT_ALPHA,[zh]:s.ONE_MINUS_CONSTANT_ALPHA};function L(V,yt,et,nt,Ct,At,jt,be,Ie,re){if(V===ni){_===!0&&(It(s.BLEND),_=!1);return}if(_===!1&&(ut(s.BLEND),_=!0),V!==xh){if(V!==m||re!==S){if((p!==bi||y!==bi)&&(s.blendEquation(s.FUNC_ADD),p=bi,y=bi),re)switch(V){case Qi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fs:s.blendFunc(s.ONE,s.ONE);break;case Qa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Qi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Fs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Qa:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}x=null,b=null,E=null,v=null,A.set(0,0,0),w=0,m=V,S=re}return}Ct=Ct||yt,At=At||et,jt=jt||nt,(yt!==p||Ct!==y)&&(s.blendEquationSeparate(rt[yt],rt[Ct]),p=yt,y=Ct),(et!==x||nt!==b||At!==E||jt!==v)&&(s.blendFuncSeparate(J[et],J[nt],J[At],J[jt]),x=et,b=nt,E=At,v=jt),(be.equals(A)===!1||Ie!==w)&&(s.blendColor(be.r,be.g,be.b,Ie),A.copy(be),w=Ie),m=V,S=!1}function Ft(V,yt){V.side===He?It(s.CULL_FACE):ut(s.CULL_FACE);let et=V.side===$e;yt&&(et=!et),ft(et),V.blending===Qi&&V.transparent===!1?L(ni):L(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);const nt=V.stencilWrite;a.setTest(nt),nt&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),Wt(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):It(s.SAMPLE_ALPHA_TO_COVERAGE)}function ft(V){M!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),M=V)}function Pt(V){V!==gh?(ut(s.CULL_FACE),V!==P&&(V===Ka?s.cullFace(s.BACK):V===_h?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):It(s.CULL_FACE),P=V}function at(V){V!==D&&(N&&s.lineWidth(V),D=V)}function Wt(V,yt,et){V?(ut(s.POLYGON_OFFSET_FILL),(k!==yt||z!==et)&&(s.polygonOffset(yt,et),k=yt,z=et)):It(s.POLYGON_OFFSET_FILL)}function bt(V){V?ut(s.SCISSOR_TEST):It(s.SCISSOR_TEST)}function I(V){V===void 0&&(V=s.TEXTURE0+F-1),j!==V&&(s.activeTexture(V),j=V)}function T(V,yt,et){et===void 0&&(j===null?et=s.TEXTURE0+F-1:et=j);let nt=B[et];nt===void 0&&(nt={type:void 0,texture:void 0},B[et]=nt),(nt.type!==V||nt.texture!==yt)&&(j!==et&&(s.activeTexture(et),j=et),s.bindTexture(V,yt||vt[V]),nt.type=V,nt.texture=yt)}function Z(){const V=B[j];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function R(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function O(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Y(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ut(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function dt(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Ot(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Nt(V){ht.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ht.copy(V))}function Tt(V){tt.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),tt.copy(V))}function Zt(V,yt){let et=c.get(yt);et===void 0&&(et=new WeakMap,c.set(yt,et));let nt=et.get(V);nt===void 0&&(nt=s.getUniformBlockIndex(yt,V.name),et.set(V,nt))}function Jt(V,yt){const nt=c.get(yt).get(V);l.get(yt)!==nt&&(s.uniformBlockBinding(yt,nt,V.__bindingPointIndex),l.set(yt,nt))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},j=null,B={},d={},u=new WeakMap,f=[],g=null,_=!1,m=null,p=null,x=null,b=null,y=null,E=null,v=null,A=new $t(0,0,0),w=0,S=!1,M=null,P=null,D=null,k=null,z=null,ht.set(0,0,s.canvas.width,s.canvas.height),tt.set(0,0,s.canvas.width,s.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:ut,disable:It,bindFramebuffer:Bt,drawBuffers:zt,useProgram:Et,setBlending:L,setMaterial:Ft,setFlipSided:ft,setCullFace:Pt,setLineWidth:at,setPolygonOffset:Wt,setScissorTest:bt,activeTexture:I,bindTexture:T,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:ct,texImage2D:xt,texImage3D:Ot,updateUBOMapping:Zt,uniformBlockBinding:Jt,texStorage2D:Ut,texStorage3D:dt,texSubImage2D:R,texSubImage3D:O,compressedTexSubImage2D:Y,compressedTexSubImage3D:q,scissor:Nt,viewport:Tt,reset:se}}function X0(s,t,e,n,i,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,T){return f?new OffscreenCanvas(I,T):Bo("canvas")}function _(I,T,Z){let it=1;const ct=bt(I);if((ct.width>Z||ct.height>Z)&&(it=Z/Math.max(ct.width,ct.height)),it<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const R=Math.floor(it*ct.width),O=Math.floor(it*ct.height);d===void 0&&(d=g(R,O));const Y=T?g(R,O):d;return Y.width=R,Y.height=O,Y.getContext("2d").drawImage(I,0,0,R,O),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+R+"x"+O+")."),Y}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),I;return I}function m(I){return I.generateMipmaps}function p(I){s.generateMipmap(I)}function x(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(I,T,Z,it,ct=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let R=T;if(T===s.RED&&(Z===s.FLOAT&&(R=s.R32F),Z===s.HALF_FLOAT&&(R=s.R16F),Z===s.UNSIGNED_BYTE&&(R=s.R8)),T===s.RED_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.R8UI),Z===s.UNSIGNED_SHORT&&(R=s.R16UI),Z===s.UNSIGNED_INT&&(R=s.R32UI),Z===s.BYTE&&(R=s.R8I),Z===s.SHORT&&(R=s.R16I),Z===s.INT&&(R=s.R32I)),T===s.RG&&(Z===s.FLOAT&&(R=s.RG32F),Z===s.HALF_FLOAT&&(R=s.RG16F),Z===s.UNSIGNED_BYTE&&(R=s.RG8)),T===s.RG_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RG8UI),Z===s.UNSIGNED_SHORT&&(R=s.RG16UI),Z===s.UNSIGNED_INT&&(R=s.RG32UI),Z===s.BYTE&&(R=s.RG8I),Z===s.SHORT&&(R=s.RG16I),Z===s.INT&&(R=s.RG32I)),T===s.RGB_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RGB8UI),Z===s.UNSIGNED_SHORT&&(R=s.RGB16UI),Z===s.UNSIGNED_INT&&(R=s.RGB32UI),Z===s.BYTE&&(R=s.RGB8I),Z===s.SHORT&&(R=s.RGB16I),Z===s.INT&&(R=s.RGB32I)),T===s.RGBA_INTEGER&&(Z===s.UNSIGNED_BYTE&&(R=s.RGBA8UI),Z===s.UNSIGNED_SHORT&&(R=s.RGBA16UI),Z===s.UNSIGNED_INT&&(R=s.RGBA32UI),Z===s.BYTE&&(R=s.RGBA8I),Z===s.SHORT&&(R=s.RGBA16I),Z===s.INT&&(R=s.RGBA32I)),T===s.RGB&&Z===s.UNSIGNED_INT_5_9_9_9_REV&&(R=s.RGB9_E5),T===s.RGBA){const O=ct?Oo:oe.getTransfer(it);Z===s.FLOAT&&(R=s.RGBA32F),Z===s.HALF_FLOAT&&(R=s.RGBA16F),Z===s.UNSIGNED_BYTE&&(R=O===de?s.SRGB8_ALPHA8:s.RGBA8),Z===s.UNSIGNED_SHORT_4_4_4_4&&(R=s.RGBA4),Z===s.UNSIGNED_SHORT_5_5_5_1&&(R=s.RGB5_A1)}return(R===s.R16F||R===s.R32F||R===s.RG16F||R===s.RG32F||R===s.RGBA16F||R===s.RGBA32F)&&t.get("EXT_color_buffer_float"),R}function y(I,T){let Z;return I?T===null||T===wi||T===rs?Z=s.DEPTH24_STENCIL8:T===Hn?Z=s.DEPTH32F_STENCIL8:T===Os&&(Z=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===wi||T===rs?Z=s.DEPTH_COMPONENT24:T===Hn?Z=s.DEPTH_COMPONENT32F:T===Os&&(Z=s.DEPTH_COMPONENT16),Z}function E(I,T){return m(I)===!0||I.isFramebufferTexture&&I.minFilter!==bn&&I.minFilter!==vn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function v(I){const T=I.target;T.removeEventListener("dispose",v),w(T),T.isVideoTexture&&h.delete(T)}function A(I){const T=I.target;T.removeEventListener("dispose",A),M(T)}function w(I){const T=n.get(I);if(T.__webglInit===void 0)return;const Z=I.source,it=u.get(Z);if(it){const ct=it[T.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&S(I),Object.keys(it).length===0&&u.delete(Z)}n.remove(I)}function S(I){const T=n.get(I);s.deleteTexture(T.__webglTexture);const Z=I.source,it=u.get(Z);delete it[T.__cacheKey],r.memory.textures--}function M(I){const T=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ct=0;ct<T.__webglFramebuffer[it].length;ct++)s.deleteFramebuffer(T.__webglFramebuffer[it][ct]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const Z=I.textures;for(let it=0,ct=Z.length;it<ct;it++){const R=n.get(Z[it]);R.__webglTexture&&(s.deleteTexture(R.__webglTexture),r.memory.textures--),n.remove(Z[it])}n.remove(I)}let P=0;function D(){P=0}function k(){const I=P;return I>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+i.maxTextures),P+=1,I}function z(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function F(I,T){const Z=n.get(I);if(I.isVideoTexture&&at(I),I.isRenderTargetTexture===!1&&I.version>0&&Z.__version!==I.version){const it=I.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{tt(Z,I,T);return}}e.bindTexture(s.TEXTURE_2D,Z.__webglTexture,s.TEXTURE0+T)}function N(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){tt(Z,I,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,Z.__webglTexture,s.TEXTURE0+T)}function G(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){tt(Z,I,T);return}e.bindTexture(s.TEXTURE_3D,Z.__webglTexture,s.TEXTURE0+T)}function H(I,T){const Z=n.get(I);if(I.version>0&&Z.__version!==I.version){lt(Z,I,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,Z.__webglTexture,s.TEXTURE0+T)}const j={[Si]:s.REPEAT,[Qe]:s.CLAMP_TO_EDGE,[Kr]:s.MIRRORED_REPEAT},B={[bn]:s.NEAREST,[Wh]:s.NEAREST_MIPMAP_NEAREST,[$s]:s.NEAREST_MIPMAP_LINEAR,[vn]:s.LINEAR,[Ko]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},$={[Zh]:s.NEVER,[td]:s.ALWAYS,[$h]:s.LESS,[Dc]:s.LEQUAL,[Jh]:s.EQUAL,[Qh]:s.GEQUAL,[jh]:s.GREATER,[Kh]:s.NOTEQUAL};function ot(I,T){if(T.type===Hn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===vn||T.magFilter===Ko||T.magFilter===$s||T.magFilter===ei||T.minFilter===vn||T.minFilter===Ko||T.minFilter===$s||T.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,j[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,j[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,j[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,B[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,B[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,$[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===bn||T.minFilter!==$s&&T.minFilter!==ei||T.type===Hn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const Z=t.get("EXT_texture_filter_anisotropic");s.texParameterf(I,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ht(I,T){let Z=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",v));const it=T.source;let ct=u.get(it);ct===void 0&&(ct={},u.set(it,ct));const R=z(T);if(R!==I.__cacheKey){ct[R]===void 0&&(ct[R]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,Z=!0),ct[R].usedTimes++;const O=ct[I.__cacheKey];O!==void 0&&(ct[I.__cacheKey].usedTimes--,O.usedTimes===0&&S(T)),I.__cacheKey=R,I.__webglTexture=ct[R].texture}return Z}function tt(I,T,Z){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);const ct=ht(I,T),R=T.source;e.bindTexture(it,I.__webglTexture,s.TEXTURE0+Z);const O=n.get(R);if(R.version!==O.__version||ct===!0){e.activeTexture(s.TEXTURE0+Z);const Y=oe.getPrimaries(oe.workingColorSpace),q=T.colorSpace===Rn?null:oe.getPrimaries(T.colorSpace),Ut=T.colorSpace===Rn||Y===q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut);let dt=_(T.image,!1,i.maxTextureSize);dt=Wt(T,dt);const xt=o.convert(T.format,T.colorSpace),Ot=o.convert(T.type);let Nt=b(T.internalFormat,xt,Ot,T.colorSpace,T.isVideoTexture);ot(it,T);let Tt;const Zt=T.mipmaps,Jt=T.isVideoTexture!==!0,se=O.__version===void 0||ct===!0,V=R.dataReady,yt=E(T,dt);if(T.isDepthTexture)Nt=y(T.format===as,T.type),se&&(Jt?e.texStorage2D(s.TEXTURE_2D,1,Nt,dt.width,dt.height):e.texImage2D(s.TEXTURE_2D,0,Nt,dt.width,dt.height,0,xt,Ot,null));else if(T.isDataTexture)if(Zt.length>0){Jt&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,Zt[0].width,Zt[0].height);for(let et=0,nt=Zt.length;et<nt;et++)Tt=Zt[et],Jt?V&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Tt.width,Tt.height,xt,Ot,Tt.data):e.texImage2D(s.TEXTURE_2D,et,Nt,Tt.width,Tt.height,0,xt,Ot,Tt.data);T.generateMipmaps=!1}else Jt?(se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,dt.width,dt.height),V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,dt.width,dt.height,xt,Ot,dt.data)):e.texImage2D(s.TEXTURE_2D,0,Nt,dt.width,dt.height,0,xt,Ot,dt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Jt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Nt,Zt[0].width,Zt[0].height,dt.depth);for(let et=0,nt=Zt.length;et<nt;et++)if(Tt=Zt[et],T.format!==yn)if(xt!==null)if(Jt){if(V)if(T.layerUpdates.size>0){const Ct=Il(Tt.width,Tt.height,T.format,T.type);for(const At of T.layerUpdates){const jt=Tt.data.subarray(At*Ct/Tt.data.BYTES_PER_ELEMENT,(At+1)*Ct/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,At,Tt.width,Tt.height,1,xt,jt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Tt.width,Tt.height,dt.depth,xt,Tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,et,Nt,Tt.width,Tt.height,dt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Jt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,et,0,0,0,Tt.width,Tt.height,dt.depth,xt,Ot,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,et,Nt,Tt.width,Tt.height,dt.depth,0,xt,Ot,Tt.data)}else{Jt&&se&&e.texStorage2D(s.TEXTURE_2D,yt,Nt,Zt[0].width,Zt[0].height);for(let et=0,nt=Zt.length;et<nt;et++)Tt=Zt[et],T.format!==yn?xt!==null?Jt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,et,0,0,Tt.width,Tt.height,xt,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,et,Nt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Jt?V&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,Tt.width,Tt.height,xt,Ot,Tt.data):e.texImage2D(s.TEXTURE_2D,et,Nt,Tt.width,Tt.height,0,xt,Ot,Tt.data)}else if(T.isDataArrayTexture)if(Jt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Nt,dt.width,dt.height,dt.depth),V)if(T.layerUpdates.size>0){const et=Il(dt.width,dt.height,T.format,T.type);for(const nt of T.layerUpdates){const Ct=dt.data.subarray(nt*et/dt.data.BYTES_PER_ELEMENT,(nt+1)*et/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,nt,dt.width,dt.height,1,xt,Ot,Ct)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,xt,Ot,dt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Nt,dt.width,dt.height,dt.depth,0,xt,Ot,dt.data);else if(T.isData3DTexture)Jt?(se&&e.texStorage3D(s.TEXTURE_3D,yt,Nt,dt.width,dt.height,dt.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,xt,Ot,dt.data)):e.texImage3D(s.TEXTURE_3D,0,Nt,dt.width,dt.height,dt.depth,0,xt,Ot,dt.data);else if(T.isFramebufferTexture){if(se)if(Jt)e.texStorage2D(s.TEXTURE_2D,yt,Nt,dt.width,dt.height);else{let et=dt.width,nt=dt.height;for(let Ct=0;Ct<yt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,Nt,et,nt,0,xt,Ot,null),et>>=1,nt>>=1}}else if(Zt.length>0){if(Jt&&se){const et=bt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,yt,Nt,et.width,et.height)}for(let et=0,nt=Zt.length;et<nt;et++)Tt=Zt[et],Jt?V&&e.texSubImage2D(s.TEXTURE_2D,et,0,0,xt,Ot,Tt):e.texImage2D(s.TEXTURE_2D,et,Nt,xt,Ot,Tt);T.generateMipmaps=!1}else if(Jt){if(se){const et=bt(dt);e.texStorage2D(s.TEXTURE_2D,yt,Nt,et.width,et.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Ot,dt)}else e.texImage2D(s.TEXTURE_2D,0,Nt,xt,Ot,dt);m(T)&&p(it),O.__version=R.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function lt(I,T,Z){if(T.image.length!==6)return;const it=ht(I,T),ct=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+Z);const R=n.get(ct);if(ct.version!==R.__version||it===!0){e.activeTexture(s.TEXTURE0+Z);const O=oe.getPrimaries(oe.workingColorSpace),Y=T.colorSpace===Rn?null:oe.getPrimaries(T.colorSpace),q=T.colorSpace===Rn||O===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const Ut=T.isCompressedTexture||T.image[0].isCompressedTexture,dt=T.image[0]&&T.image[0].isDataTexture,xt=[];for(let nt=0;nt<6;nt++)!Ut&&!dt?xt[nt]=_(T.image[nt],!0,i.maxCubemapSize):xt[nt]=dt?T.image[nt].image:T.image[nt],xt[nt]=Wt(T,xt[nt]);const Ot=xt[0],Nt=o.convert(T.format,T.colorSpace),Tt=o.convert(T.type),Zt=b(T.internalFormat,Nt,Tt,T.colorSpace),Jt=T.isVideoTexture!==!0,se=R.__version===void 0||it===!0,V=ct.dataReady;let yt=E(T,Ot);ot(s.TEXTURE_CUBE_MAP,T);let et;if(Ut){Jt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Zt,Ot.width,Ot.height);for(let nt=0;nt<6;nt++){et=xt[nt].mipmaps;for(let Ct=0;Ct<et.length;Ct++){const At=et[Ct];T.format!==yn?Nt!==null?Jt?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,At.width,At.height,Nt,At.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Zt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,0,0,At.width,At.height,Nt,Tt,At.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct,Zt,At.width,At.height,0,Nt,Tt,At.data)}}}else{if(et=T.mipmaps,Jt&&se){et.length>0&&yt++;const nt=bt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Zt,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(dt){Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,xt[nt].width,xt[nt].height,Nt,Tt,xt[nt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,xt[nt].width,xt[nt].height,0,Nt,Tt,xt[nt].data);for(let Ct=0;Ct<et.length;Ct++){const jt=et[Ct].image[nt].image;Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,jt.width,jt.height,Nt,Tt,jt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Zt,jt.width,jt.height,0,Nt,Tt,jt.data)}}else{Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Nt,Tt,xt[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Zt,Nt,Tt,xt[nt]);for(let Ct=0;Ct<et.length;Ct++){const At=et[Ct];Jt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,0,0,Nt,Tt,At.image[nt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Ct+1,Zt,Nt,Tt,At.image[nt])}}}m(T)&&p(s.TEXTURE_CUBE_MAP),R.__version=ct.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function vt(I,T,Z,it,ct,R){const O=o.convert(Z.format,Z.colorSpace),Y=o.convert(Z.type),q=b(Z.internalFormat,O,Y,Z.colorSpace),Ut=n.get(T),dt=n.get(Z);if(dt.__renderTarget=T,!Ut.__hasExternalTextures){const xt=Math.max(1,T.width>>R),Ot=Math.max(1,T.height>>R);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,R,q,xt,Ot,T.depth,0,O,Y,null):e.texImage2D(ct,R,q,xt,Ot,0,O,Y,null)}e.bindFramebuffer(s.FRAMEBUFFER,I),Pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,ct,dt.__webglTexture,0,ft(T)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,ct,dt.__webglTexture,R),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(I,T,Z){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const it=T.depthTexture,ct=it&&it.isDepthTexture?it.type:null,R=y(T.stencilBuffer,ct),O=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=ft(T);Pt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Y,R,T.width,T.height):Z?s.renderbufferStorageMultisample(s.RENDERBUFFER,Y,R,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,R,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,I)}else{const it=T.textures;for(let ct=0;ct<it.length;ct++){const R=it[ct],O=o.convert(R.format,R.colorSpace),Y=o.convert(R.type),q=b(R.internalFormat,O,Y,R.colorSpace),Ut=ft(T);Z&&Pt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ut,q,T.width,T.height):Pt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ut,q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function It(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(T.depthTexture);it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const ct=it.__webglTexture,R=ft(T);if(T.depthTexture.format===ts)Pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,R):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(T.depthTexture.format===as)Pt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,R):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function Bt(I){const T=n.get(I),Z=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const it=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const ct=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",ct)};it.addEventListener("dispose",ct),T.__depthDisposeCallback=ct}T.__boundDepthTexture=it}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");It(T.__webglFramebuffer,I)}else if(Z){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=s.createRenderbuffer(),ut(T.__webglDepthbuffer[it],I,!1);else{const ct=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,R=T.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,R),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,R)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ut(T.__webglDepthbuffer,I,!1);else{const it=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function zt(I,T,Z){const it=n.get(I);T!==void 0&&vt(it.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),Z!==void 0&&Bt(I)}function Et(I){const T=I.texture,Z=n.get(I),it=n.get(T);I.addEventListener("dispose",A);const ct=I.textures,R=I.isWebGLCubeRenderTarget===!0,O=ct.length>1;if(O||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,r.memory.textures++),R){Z.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer[Y]=[];for(let q=0;q<T.mipmaps.length;q++)Z.__webglFramebuffer[Y][q]=s.createFramebuffer()}else Z.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Y=0;Y<T.mipmaps.length;Y++)Z.__webglFramebuffer[Y]=s.createFramebuffer()}else Z.__webglFramebuffer=s.createFramebuffer();if(O)for(let Y=0,q=ct.length;Y<q;Y++){const Ut=n.get(ct[Y]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=s.createTexture(),r.memory.textures++)}if(I.samples>0&&Pt(I)===!1){Z.__webglMultisampledFramebuffer=s.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Y=0;Y<ct.length;Y++){const q=ct[Y];Z.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,Z.__webglColorRenderbuffer[Y]);const Ut=o.convert(q.format,q.colorSpace),dt=o.convert(q.type),xt=b(q.internalFormat,Ut,dt,q.colorSpace,I.isXRRenderTarget===!0),Ot=ft(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ot,xt,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,Z.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(Z.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(Z.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(R){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),ot(s.TEXTURE_CUBE_MAP,T);for(let Y=0;Y<6;Y++)if(T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)vt(Z.__webglFramebuffer[Y][q],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,q);else vt(Z.__webglFramebuffer[Y],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(O){for(let Y=0,q=ct.length;Y<q;Y++){const Ut=ct[Y],dt=n.get(Ut);e.bindTexture(s.TEXTURE_2D,dt.__webglTexture),ot(s.TEXTURE_2D,Ut),vt(Z.__webglFramebuffer,I,Ut,s.COLOR_ATTACHMENT0+Y,s.TEXTURE_2D,0),m(Ut)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let Y=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Y=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Y,it.__webglTexture),ot(Y,T),T.mipmaps&&T.mipmaps.length>0)for(let q=0;q<T.mipmaps.length;q++)vt(Z.__webglFramebuffer[q],I,T,s.COLOR_ATTACHMENT0,Y,q);else vt(Z.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,Y,0);m(T)&&p(Y),e.unbindTexture()}I.depthBuffer&&Bt(I)}function rt(I){const T=I.textures;for(let Z=0,it=T.length;Z<it;Z++){const ct=T[Z];if(m(ct)){const R=x(I),O=n.get(ct).__webglTexture;e.bindTexture(R,O),p(R),e.unbindTexture()}}}const J=[],L=[];function Ft(I){if(I.samples>0){if(Pt(I)===!1){const T=I.textures,Z=I.width,it=I.height;let ct=s.COLOR_BUFFER_BIT;const R=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=n.get(I),Y=T.length>1;if(Y)for(let q=0;q<T.length;q++)e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let q=0;q<T.length;q++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const Ut=n.get(T[q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Ut,0)}s.blitFramebuffer(0,0,Z,it,0,0,Z,it,ct,s.NEAREST),l===!0&&(J.length=0,L.length=0,J.push(s.COLOR_ATTACHMENT0+q),I.depthBuffer&&I.resolveDepthBuffer===!1&&(J.push(R),L.push(R),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let q=0;q<T.length;q++){e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.RENDERBUFFER,O.__webglColorRenderbuffer[q]);const Ut=n.get(T[q]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+q,s.TEXTURE_2D,Ut,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function ft(I){return Math.min(i.maxSamples,I.samples)}function Pt(I){const T=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function at(I){const T=r.render.frame;h.get(I)!==T&&(h.set(I,T),I.update())}function Wt(I,T){const Z=I.colorSpace,it=I.format,ct=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Z!==ls&&Z!==Rn&&(oe.getTransfer(Z)===de?(it!==yn||ct!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),T}function bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=D,this.setTexture2D=F,this.setTexture2DArray=N,this.setTexture3D=G,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=rt,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Pt}function Y0(s,t){function e(n,i=Rn){let o;const r=oe.getTransfer(i);if(n===qn)return s.UNSIGNED_BYTE;if(n===Oa)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Ua)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Tc)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sc)return s.BYTE;if(n===wc)return s.SHORT;if(n===Os)return s.UNSIGNED_SHORT;if(n===Fa)return s.INT;if(n===wi)return s.UNSIGNED_INT;if(n===Hn)return s.FLOAT;if(n===Hs)return s.HALF_FLOAT;if(n===Ec)return s.ALPHA;if(n===Ac)return s.RGB;if(n===yn)return s.RGBA;if(n===Cc)return s.LUMINANCE;if(n===Pc)return s.LUMINANCE_ALPHA;if(n===ts)return s.DEPTH_COMPONENT;if(n===as)return s.DEPTH_STENCIL;if(n===Rc)return s.RED;if(n===Na)return s.RED_INTEGER;if(n===Ic)return s.RG;if(n===Ba)return s.RG_INTEGER;if(n===Va)return s.RGBA_INTEGER;if(n===Io||n===Lo||n===ko||n===Do)if(r===de)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Io)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Io)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ko)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Do)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qr||n===ta||n===ea||n===na)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Qr)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ta)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ea)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===na)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ia||n===sa||n===oa)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ia||n===sa)return r===de?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===oa)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ra||n===aa||n===la||n===ca||n===ha||n===da||n===ua||n===fa||n===pa||n===ma||n===ga||n===_a||n===xa||n===va)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ra)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===aa)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===la)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ca)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ha)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===da)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ua)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fa)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pa)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ma)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ga)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_a)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xa)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===va)return r===de?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ya||n===ba)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===zo)return r===de?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ya)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ba)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lc||n===Ma||n===Sa||n===wa)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===zo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ma)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Sa)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wa)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}const q0={type:"move"};class kr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&o!==null&&(i=o),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(q0)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Vt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$0=`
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

}`;class J0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,o=t.properties.get(i);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new oi({vertexShader:Z0,fragmentShader:$0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new st(new qs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class j0 extends ds{constructor(t,e){super();const n=this;let i=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const _=new J0,m=e.getContextAttributes();let p=null,x=null;const b=[],y=[],E=new pt;let v=null;const A=new Ze;A.viewport=new fe;const w=new Ze;w.viewport=new fe;const S=[A,w],M=new _u;let P=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let lt=b[tt];return lt===void 0&&(lt=new kr,b[tt]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(tt){let lt=b[tt];return lt===void 0&&(lt=new kr,b[tt]=lt),lt.getGripSpace()},this.getHand=function(tt){let lt=b[tt];return lt===void 0&&(lt=new kr,b[tt]=lt),lt.getHandSpace()};function k(tt){const lt=y.indexOf(tt.inputSource);if(lt===-1)return;const vt=b[lt];vt!==void 0&&(vt.update(tt.inputSource,tt.frame,c||r),vt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){i.removeEventListener("select",k),i.removeEventListener("selectstart",k),i.removeEventListener("selectend",k),i.removeEventListener("squeeze",k),i.removeEventListener("squeezestart",k),i.removeEventListener("squeezeend",k),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",F);for(let tt=0;tt<b.length;tt++){const lt=y[tt];lt!==null&&(y[tt]=null,b[tt].disconnect(lt))}P=null,D=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,i=null,x=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(tt){if(i=tt,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",k),i.addEventListener("selectstart",k),i.addEventListener("selectend",k),i.addEventListener("squeeze",k),i.addEventListener("squeezestart",k),i.addEventListener("squeezeend",k),i.addEventListener("end",z),i.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(E),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let vt=null,ut=null,It=null;m.depth&&(It=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=m.stencil?as:ts,ut=m.stencil?rs:wi);const Bt={colorFormat:e.RGBA8,depthFormat:It,scaleFactor:o};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(Bt),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),x=new Ti(u.textureWidth,u.textureHeight,{format:yn,type:qn,depthTexture:new jc(u.textureWidth,u.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}else{const vt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(i,e,vt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ti(f.framebufferWidth,f.framebufferHeight,{format:yn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await i.requestReferenceSpace(a),ht.setContext(i),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F(tt){for(let lt=0;lt<tt.removed.length;lt++){const vt=tt.removed[lt],ut=y.indexOf(vt);ut>=0&&(y[ut]=null,b[ut].disconnect(vt))}for(let lt=0;lt<tt.added.length;lt++){const vt=tt.added[lt];let ut=y.indexOf(vt);if(ut===-1){for(let Bt=0;Bt<b.length;Bt++)if(Bt>=y.length){y.push(vt),ut=Bt;break}else if(y[Bt]===null){y[Bt]=vt,ut=Bt;break}if(ut===-1)break}const It=b[ut];It&&It.connect(vt)}}const N=new U,G=new U;function H(tt,lt,vt){N.setFromMatrixPosition(lt.matrixWorld),G.setFromMatrixPosition(vt.matrixWorld);const ut=N.distanceTo(G),It=lt.projectionMatrix.elements,Bt=vt.projectionMatrix.elements,zt=It[14]/(It[10]-1),Et=It[14]/(It[10]+1),rt=(It[9]+1)/It[5],J=(It[9]-1)/It[5],L=(It[8]-1)/It[0],Ft=(Bt[8]+1)/Bt[0],ft=zt*L,Pt=zt*Ft,at=ut/(-L+Ft),Wt=at*-L;if(lt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(Wt),tt.translateZ(at),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),It[10]===-1)tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const bt=zt+at,I=Et+at,T=ft-Wt,Z=Pt+(ut-Wt),it=rt*Et/I*bt,ct=J*Et/I*bt;tt.projectionMatrix.makePerspective(T,Z,it,ct,bt,I),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function j(tt,lt){lt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(lt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(i===null)return;let lt=tt.near,vt=tt.far;_.texture!==null&&(_.depthNear>0&&(lt=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),M.near=w.near=A.near=lt,M.far=w.far=A.far=vt,(P!==M.near||D!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),P=M.near,D=M.far),A.layers.mask=tt.layers.mask|2,w.layers.mask=tt.layers.mask|4,M.layers.mask=A.layers.mask|w.layers.mask;const ut=tt.parent,It=M.cameras;j(M,ut);for(let Bt=0;Bt<It.length;Bt++)j(It[Bt],ut);It.length===2?H(M,A,w):M.projectionMatrix.copy(A.projectionMatrix),B(tt,M,ut)};function B(tt,lt,vt){vt===null?tt.matrix.copy(lt.matrixWorld):(tt.matrix.copy(vt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(lt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(lt.projectionMatrix),tt.projectionMatrixInverse.copy(lt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=No*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(tt){l=tt,u!==null&&(u.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let $=null;function ot(tt,lt){if(h=lt.getViewerPose(c||r),g=lt,h!==null){const vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let ut=!1;vt.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let Bt=0;Bt<vt.length;Bt++){const zt=vt[Bt];let Et=null;if(f!==null)Et=f.getViewport(zt);else{const J=d.getViewSubImage(u,zt);Et=J.viewport,Bt===0&&(t.setRenderTargetTextures(x,J.colorTexture,u.ignoreDepthValues?void 0:J.depthStencilTexture),t.setRenderTarget(x))}let rt=S[Bt];rt===void 0&&(rt=new Ze,rt.layers.enable(Bt),rt.viewport=new fe,S[Bt]=rt),rt.matrix.fromArray(zt.transform.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale),rt.projectionMatrix.fromArray(zt.projectionMatrix),rt.projectionMatrixInverse.copy(rt.projectionMatrix).invert(),rt.viewport.set(Et.x,Et.y,Et.width,Et.height),Bt===0&&(M.matrix.copy(rt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(rt)}const It=i.enabledFeatures;if(It&&It.includes("depth-sensing")){const Bt=d.getDepthInformation(vt[0]);Bt&&Bt.isValid&&Bt.texture&&_.init(t,Bt,i.renderState)}}for(let vt=0;vt<b.length;vt++){const ut=y[vt],It=b[vt];ut!==null&&It!==void 0&&It.update(ut,lt,c||r)}$&&$(tt,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const ht=new ah;ht.setAnimationLoop(ot),this.setAnimationLoop=function(tt){$=tt},this.dispose=function(){}}}const gi=new Mn,K0=new ge;function Q0(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Hc(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,x,b,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(m,p):p.isMeshToonMaterial?(o(m,p),d(m,p)):p.isMeshPhongMaterial?(o(m,p),h(m,p)):p.isMeshStandardMaterial?(o(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(o(m,p),g(m,p)):p.isMeshDepthMaterial?o(m,p):p.isMeshDistanceMaterial?(o(m,p),_(m,p)):p.isMeshNormalMaterial?o(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,x,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$e&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$e&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),b=x.envMap,y=x.envMapRotation;b&&(m.envMap.value=b,gi.copy(y),gi.x*=-1,gi.y*=-1,gi.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),m.envMapRotation.value.setFromMatrix4(K0.makeRotationFromEuler(gi)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function tg(s,t,e,n){let i={},o={},r=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,b){const y=b.program;n.uniformBlockBinding(x,y)}function c(x,b){let y=i[x.id];y===void 0&&(g(x),y=h(x),i[x.id]=y,x.addEventListener("dispose",m));const E=b.program;n.updateUBOMapping(x,E);const v=t.render.frame;o[x.id]!==v&&(u(x),o[x.id]=v)}function h(x){const b=d();x.__bindingPointIndex=b;const y=s.createBuffer(),E=x.__size,v=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,y),s.bufferData(s.UNIFORM_BUFFER,E,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,b,y),y}function d(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const b=i[x.id],y=x.uniforms,E=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,b);for(let v=0,A=y.length;v<A;v++){const w=Array.isArray(y[v])?y[v]:[y[v]];for(let S=0,M=w.length;S<M;S++){const P=w[S];if(f(P,v,S,E)===!0){const D=P.__offset,k=Array.isArray(P.value)?P.value:[P.value];let z=0;for(let F=0;F<k.length;F++){const N=k[F],G=_(N);typeof N=="number"||typeof N=="boolean"?(P.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,D+z,P.__data)):N.isMatrix3?(P.__data[0]=N.elements[0],P.__data[1]=N.elements[1],P.__data[2]=N.elements[2],P.__data[3]=0,P.__data[4]=N.elements[3],P.__data[5]=N.elements[4],P.__data[6]=N.elements[5],P.__data[7]=0,P.__data[8]=N.elements[6],P.__data[9]=N.elements[7],P.__data[10]=N.elements[8],P.__data[11]=0):(N.toArray(P.__data,z),z+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,P.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,b,y,E){const v=x.value,A=b+"_"+y;if(E[A]===void 0)return typeof v=="number"||typeof v=="boolean"?E[A]=v:E[A]=v.clone(),!0;{const w=E[A];if(typeof v=="number"||typeof v=="boolean"){if(w!==v)return E[A]=v,!0}else if(w.equals(v)===!1)return w.copy(v),!0}return!1}function g(x){const b=x.uniforms;let y=0;const E=16;for(let A=0,w=b.length;A<w;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let M=0,P=S.length;M<P;M++){const D=S[M],k=Array.isArray(D.value)?D.value:[D.value];for(let z=0,F=k.length;z<F;z++){const N=k[z],G=_(N),H=y%E,j=H%G.boundary,B=H+j;y+=j,B!==0&&E-B<G.storage&&(y+=E-B),D.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=G.storage}}}const v=y%E;return v>0&&(y+=E-v),x.__size=y,x.__cache={},this}function _(x){const b={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(b.boundary=4,b.storage=4):x.isVector2?(b.boundary=8,b.storage=8):x.isVector3||x.isColor?(b.boundary=16,b.storage=12):x.isVector4?(b.boundary=16,b.storage=16):x.isMatrix3?(b.boundary=48,b.storage=48):x.isMatrix4?(b.boundary=64,b.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),b}function m(x){const b=x.target;b.removeEventListener("dispose",m);const y=r.indexOf(b.__bindingPointIndex);r.splice(y,1),s.deleteBuffer(i[b.id]),delete i[b.id],delete o[b.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);r=[],i={},o={}}return{bind:l,update:c,dispose:p}}class eg{constructor(t={}){const{canvas:e=nd(),context:n=null,depth:i=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const x=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=ii,this.toneMappingExposure=1;const y=this;let E=!1,v=0,A=0,w=null,S=-1,M=null;const P=new fe,D=new fe;let k=null;const z=new $t(0);let F=0,N=e.width,G=e.height,H=1,j=null,B=null;const $=new fe(0,0,N,G),ot=new fe(0,0,N,G);let ht=!1;const tt=new Wa;let lt=!1,vt=!1;this.transmissionResolutionScale=1;const ut=new ge,It=new ge,Bt=new U,zt=new fe,Et={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function J(){return w===null?H:1}let L=n;function Ft(C,W){return e.getContext(C,W)}try{const C={alpha:!0,depth:i,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${za}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",At,!1),L===null){const W="webgl2";if(L=Ft(W,C),L===null)throw Ft(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let ft,Pt,at,Wt,bt,I,T,Z,it,ct,R,O,Y,q,Ut,dt,xt,Ot,Nt,Tt,Zt,Jt,se,V;function yt(){ft=new hm(L),ft.init(),Jt=new Y0(L,ft),Pt=new sm(L,ft,t,Jt),at=new W0(L,ft),Pt.reverseDepthBuffer&&u&&at.buffers.depth.setReversed(!0),Wt=new fm(L),bt=new I0,I=new X0(L,ft,at,bt,Pt,Jt,Wt),T=new rm(y),Z=new cm(y),it=new vu(L),se=new nm(L,it),ct=new dm(L,it,Wt,se),R=new mm(L,ct,it,Wt),Nt=new pm(L,Pt,I),dt=new om(bt),O=new R0(y,T,Z,ft,Pt,se,dt),Y=new Q0(y,bt),q=new k0,Ut=new N0(ft),Ot=new em(y,T,Z,at,R,f,l),xt=new G0(y,R,Pt),V=new tg(L,Wt,Pt,at),Tt=new im(L,ft,Wt),Zt=new um(L,ft,Wt),Wt.programs=O.programs,y.capabilities=Pt,y.extensions=ft,y.properties=bt,y.renderLists=q,y.shadowMap=xt,y.state=at,y.info=Wt}yt();const et=new j0(y,L);this.xr=et,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const C=ft.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ft.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(N,G,!1))},this.getSize=function(C){return C.set(N,G)},this.setSize=function(C,W,K=!0){if(et.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=C,G=W,e.width=Math.floor(C*H),e.height=Math.floor(W*H),K===!0&&(e.style.width=C+"px",e.style.height=W+"px"),this.setViewport(0,0,C,W)},this.getDrawingBufferSize=function(C){return C.set(N*H,G*H).floor()},this.setDrawingBufferSize=function(C,W,K){N=C,G=W,H=K,e.width=Math.floor(C*K),e.height=Math.floor(W*K),this.setViewport(0,0,C,W)},this.getCurrentViewport=function(C){return C.copy(P)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,W,K,Q){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,W,K,Q),at.viewport(P.copy($).multiplyScalar(H).round())},this.getScissor=function(C){return C.copy(ot)},this.setScissor=function(C,W,K,Q){C.isVector4?ot.set(C.x,C.y,C.z,C.w):ot.set(C,W,K,Q),at.scissor(D.copy(ot).multiplyScalar(H).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(C){at.setScissorTest(ht=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){B=C},this.getClearColor=function(C){return C.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(C=!0,W=!0,K=!0){let Q=0;if(C){let X=!1;if(w!==null){const gt=w.texture.format;X=gt===Va||gt===Ba||gt===Na}if(X){const gt=w.texture.type,wt=gt===qn||gt===wi||gt===Os||gt===rs||gt===Oa||gt===Ua,Rt=Ot.getClearColor(),kt=Ot.getClearAlpha(),Mt=Rt.r,Gt=Rt.g,Dt=Rt.b;wt?(g[0]=Mt,g[1]=Gt,g[2]=Dt,g[3]=kt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Mt,_[1]=Gt,_[2]=Dt,_[3]=kt,L.clearBufferiv(L.COLOR,0,_))}else Q|=L.COLOR_BUFFER_BIT}W&&(Q|=L.DEPTH_BUFFER_BIT),K&&(Q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ot.dispose(),q.dispose(),Ut.dispose(),bt.dispose(),T.dispose(),Z.dispose(),R.dispose(),se.dispose(),V.dispose(),O.dispose(),et.dispose(),et.removeEventListener("sessionstart",fs),et.removeEventListener("sessionend",ps),Sn.stop()};function nt(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const C=Wt.autoReset,W=xt.enabled,K=xt.autoUpdate,Q=xt.needsUpdate,X=xt.type;yt(),Wt.autoReset=C,xt.enabled=W,xt.autoUpdate=K,xt.needsUpdate=Q,xt.type=X}function At(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function jt(C){const W=C.target;W.removeEventListener("dispose",jt),be(W)}function be(C){Ie(C),bt.remove(C)}function Ie(C){const W=bt.get(C).programs;W!==void 0&&(W.forEach(function(K){O.releaseProgram(K)}),C.isShaderMaterial&&O.releaseShaderCache(C))}this.renderBufferDirect=function(C,W,K,Q,X,gt){W===null&&(W=Et);const wt=X.isMesh&&X.matrixWorld.determinant()<0,Rt=un(C,W,K,Q,X);at.setMaterial(Q,wt);let kt=K.index,Mt=1;if(Q.wireframe===!0){if(kt=ct.getWireframeAttribute(K),kt===void 0)return;Mt=2}const Gt=K.drawRange,Dt=K.attributes.position;let Yt=Gt.start*Mt,ie=(Gt.start+Gt.count)*Mt;gt!==null&&(Yt=Math.max(Yt,gt.start*Mt),ie=Math.min(ie,(gt.start+gt.count)*Mt)),kt!==null?(Yt=Math.max(Yt,0),ie=Math.min(ie,kt.count)):Dt!=null&&(Yt=Math.max(Yt,0),ie=Math.min(ie,Dt.count));const ye=ie-Yt;if(ye<0||ye===1/0)return;se.setup(X,Q,Rt,K,kt);let xe,Kt=Tt;if(kt!==null&&(xe=it.get(kt),Kt=Zt,Kt.setIndex(xe)),X.isMesh)Q.wireframe===!0?(at.setLineWidth(Q.wireframeLinewidth*J()),Kt.setMode(L.LINES)):Kt.setMode(L.TRIANGLES);else if(X.isLine){let Xt=Q.linewidth;Xt===void 0&&(Xt=1),at.setLineWidth(Xt*J()),X.isLineSegments?Kt.setMode(L.LINES):X.isLineLoop?Kt.setMode(L.LINE_LOOP):Kt.setMode(L.LINE_STRIP)}else X.isPoints?Kt.setMode(L.POINTS):X.isSprite&&Kt.setMode(L.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Kt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))Kt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const Xt=X._multiDrawStarts,we=X._multiDrawCounts,ce=X._multiDrawCount,fn=kt?it.get(kt).bytesPerElement:1,Pi=bt.get(Q).currentProgram.getUniforms();for(let Je=0;Je<ce;Je++)Pi.setValue(L,"_gl_DrawID",Je),Kt.render(Xt[Je]/fn,we[Je])}else if(X.isInstancedMesh)Kt.renderInstances(Yt,ye,X.count);else if(K.isInstancedBufferGeometry){const Xt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,we=Math.min(K.instanceCount,Xt);Kt.renderInstances(Yt,ye,we)}else Kt.render(Yt,ye)};function re(C,W,K){C.transparent===!0&&C.side===He&&C.forceSinglePass===!1?(C.side=$e,C.needsUpdate=!0,ci(C,W,K),C.side=si,C.needsUpdate=!0,ci(C,W,K),C.side=He):ci(C,W,K)}this.compile=function(C,W,K=null){K===null&&(K=C),p=Ut.get(K),p.init(W),b.push(p),K.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),C!==K&&C.traverseVisible(function(X){X.isLight&&X.layers.test(W.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const Q=new Set;return C.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let wt=0;wt<gt.length;wt++){const Rt=gt[wt];re(Rt,K,X),Q.add(Rt)}else re(gt,K,X),Q.add(gt)}),b.pop(),p=null,Q},this.compileAsync=function(C,W,K=null){const Q=this.compile(C,W,K);return new Promise(X=>{function gt(){if(Q.forEach(function(wt){bt.get(wt).currentProgram.isReady()&&Q.delete(wt)}),Q.size===0){X(C);return}setTimeout(gt,10)}ft.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Xe=null;function nn(C){Xe&&Xe(C)}function fs(){Sn.stop()}function ps(){Sn.start()}const Sn=new ah;Sn.setAnimationLoop(nn),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(C){Xe=C,et.setAnimationLoop(C),C===null?Sn.stop():Sn.start()},et.addEventListener("sessionstart",fs),et.addEventListener("sessionend",ps),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(et.cameraAutoUpdate===!0&&et.updateCamera(W),W=et.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,W,w),p=Ut.get(C,b.length),p.init(W),b.push(p),It.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),tt.setFromProjectionMatrix(It),vt=this.localClippingEnabled,lt=dt.init(this.clippingPlanes,vt),m=q.get(C,x.length),m.init(),x.push(m),et.enabled===!0&&et.isPresenting===!0){const gt=y.xr.getDepthSensingMesh();gt!==null&&Ci(gt,W,-1/0,y.sortObjects)}Ci(C,W,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(j,B),rt=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,rt&&Ot.addToRenderList(m,C),this.info.render.frame++,lt===!0&&dt.beginShadows();const K=p.state.shadowsArray;xt.render(K,C,W),lt===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset();const Q=m.opaque,X=m.transmissive;if(p.setupLights(),W.isArrayCamera){const gt=W.cameras;if(X.length>0)for(let wt=0,Rt=gt.length;wt<Rt;wt++){const kt=gt[wt];li(Q,X,C,kt)}rt&&Ot.render(C);for(let wt=0,Rt=gt.length;wt<Rt;wt++){const kt=gt[wt];ms(m,C,kt,kt.viewport)}}else X.length>0&&li(Q,X,C,W),rt&&Ot.render(C),ms(m,C,W);w!==null&&A===0&&(I.updateMultisampleRenderTarget(w),I.updateRenderTargetMipmap(w)),C.isScene===!0&&C.onAfterRender(y,C,W),se.resetDefaultState(),S=-1,M=null,b.pop(),b.length>0?(p=b[b.length-1],lt===!0&&dt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ci(C,W,K,Q){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||tt.intersectsSprite(C)){Q&&zt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(It);const wt=R.update(C),Rt=C.material;Rt.visible&&m.push(C,wt,Rt,K,zt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||tt.intersectsObject(C))){const wt=R.update(C),Rt=C.material;if(Q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),zt.copy(C.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),zt.copy(wt.boundingSphere.center)),zt.applyMatrix4(C.matrixWorld).applyMatrix4(It)),Array.isArray(Rt)){const kt=wt.groups;for(let Mt=0,Gt=kt.length;Mt<Gt;Mt++){const Dt=kt[Mt],Yt=Rt[Dt.materialIndex];Yt&&Yt.visible&&m.push(C,wt,Yt,K,zt.z,Dt)}}else Rt.visible&&m.push(C,wt,Rt,K,zt.z,null)}}const gt=C.children;for(let wt=0,Rt=gt.length;wt<Rt;wt++)Ci(gt[wt],W,K,Q)}function ms(C,W,K,Q){const X=C.opaque,gt=C.transmissive,wt=C.transparent;p.setupLightsView(K),lt===!0&&dt.setGlobalState(y.clippingPlanes,K),Q&&at.viewport(P.copy(Q)),X.length>0&&hn(X,W,K),gt.length>0&&hn(gt,W,K),wt.length>0&&hn(wt,W,K),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function li(C,W,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Q.id]===void 0&&(p.state.transmissionRenderTarget[Q.id]=new Ti(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Hs:qn,minFilter:ei,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));const gt=p.state.transmissionRenderTarget[Q.id],wt=Q.viewport||P;gt.setSize(wt.z*y.transmissionResolutionScale,wt.w*y.transmissionResolutionScale);const Rt=y.getRenderTarget();y.setRenderTarget(gt),y.getClearColor(z),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),rt&&Ot.render(K);const kt=y.toneMapping;y.toneMapping=ii;const Mt=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),p.setupLightsView(Q),lt===!0&&dt.setGlobalState(y.clippingPlanes,Q),hn(C,K,Q),I.updateMultisampleRenderTarget(gt),I.updateRenderTargetMipmap(gt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Dt=0,Yt=W.length;Dt<Yt;Dt++){const ie=W[Dt],ye=ie.object,xe=ie.geometry,Kt=ie.material,Xt=ie.group;if(Kt.side===He&&ye.layers.test(Q.layers)){const we=Kt.side;Kt.side=$e,Kt.needsUpdate=!0,dn(ye,K,Q,xe,Kt,Xt),Kt.side=we,Kt.needsUpdate=!0,Gt=!0}}Gt===!0&&(I.updateMultisampleRenderTarget(gt),I.updateRenderTargetMipmap(gt))}y.setRenderTarget(Rt),y.setClearColor(z,F),Mt!==void 0&&(Q.viewport=Mt),y.toneMapping=kt}function hn(C,W,K){const Q=W.isScene===!0?W.overrideMaterial:null;for(let X=0,gt=C.length;X<gt;X++){const wt=C[X],Rt=wt.object,kt=wt.geometry,Mt=Q===null?wt.material:Q,Gt=wt.group;Rt.layers.test(K.layers)&&dn(Rt,W,K,kt,Mt,Gt)}}function dn(C,W,K,Q,X,gt){C.onBeforeRender(y,W,K,Q,X,gt),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),X.onBeforeRender(y,W,K,Q,C,gt),X.transparent===!0&&X.side===He&&X.forceSinglePass===!1?(X.side=$e,X.needsUpdate=!0,y.renderBufferDirect(K,W,Q,X,C,gt),X.side=si,X.needsUpdate=!0,y.renderBufferDirect(K,W,Q,X,C,gt),X.side=He):y.renderBufferDirect(K,W,Q,X,C,gt),C.onAfterRender(y,W,K,Q,X,gt)}function ci(C,W,K){W.isScene!==!0&&(W=Et);const Q=bt.get(C),X=p.state.lights,gt=p.state.shadowsArray,wt=X.state.version,Rt=O.getParameters(C,X.state,gt,W,K),kt=O.getProgramCacheKey(Rt);let Mt=Q.programs;Q.environment=C.isMeshStandardMaterial?W.environment:null,Q.fog=W.fog,Q.envMap=(C.isMeshStandardMaterial?Z:T).get(C.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Mt===void 0&&(C.addEventListener("dispose",jt),Mt=new Map,Q.programs=Mt);let Gt=Mt.get(kt);if(Gt!==void 0){if(Q.currentProgram===Gt&&Q.lightsStateVersion===wt)return Fn(C,Rt),Gt}else Rt.uniforms=O.getUniforms(C),C.onBeforeCompile(Rt,y),Gt=O.acquireProgram(Rt,kt),Mt.set(kt,Gt),Q.uniforms=Rt.uniforms;const Dt=Q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Dt.clippingPlanes=dt.uniform),Fn(C,Rt),Q.needsLights=Ue(C),Q.lightsStateVersion=wt,Q.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.directionalShadowMap.value=X.state.directionalShadowMap,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotShadowMap.value=X.state.spotShadowMap,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMap.value=X.state.pointShadowMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),Q.currentProgram=Gt,Q.uniformsList=null,Gt}function gs(C){if(C.uniformsList===null){const W=C.currentProgram.getUniforms();C.uniformsList=Fo.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function Fn(C,W){const K=bt.get(C);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function un(C,W,K,Q,X){W.isScene!==!0&&(W=Et),I.resetTextureUnits();const gt=W.fog,wt=Q.isMeshStandardMaterial?W.environment:null,Rt=w===null?y.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ls,kt=(Q.isMeshStandardMaterial?Z:T).get(Q.envMap||wt),Mt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Gt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Dt=!!K.morphAttributes.position,Yt=!!K.morphAttributes.normal,ie=!!K.morphAttributes.color;let ye=ii;Q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ye=y.toneMapping);const xe=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Kt=xe!==void 0?xe.length:0,Xt=bt.get(Q),we=p.state.lights;if(lt===!0&&(vt===!0||C!==M)){const Ne=C===M&&Q.id===S;dt.setState(Q,C,Ne)}let ce=!1;Q.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==we.state.version||Xt.outputColorSpace!==Rt||X.isBatchedMesh&&Xt.batching===!1||!X.isBatchedMesh&&Xt.batching===!0||X.isBatchedMesh&&Xt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&Xt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&Xt.instancing===!1||!X.isInstancedMesh&&Xt.instancing===!0||X.isSkinnedMesh&&Xt.skinning===!1||!X.isSkinnedMesh&&Xt.skinning===!0||X.isInstancedMesh&&Xt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Xt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Xt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Xt.instancingMorph===!1&&X.morphTexture!==null||Xt.envMap!==kt||Q.fog===!0&&Xt.fog!==gt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==dt.numPlanes||Xt.numIntersection!==dt.numIntersection)||Xt.vertexAlphas!==Mt||Xt.vertexTangents!==Gt||Xt.morphTargets!==Dt||Xt.morphNormals!==Yt||Xt.morphColors!==ie||Xt.toneMapping!==ye||Xt.morphTargetsCount!==Kt)&&(ce=!0):(ce=!0,Xt.__version=Q.version);let fn=Xt.currentProgram;ce===!0&&(fn=ci(Q,W,X));let Pi=!1,Je=!1,_s=!1;const Me=fn.getUniforms(),sn=Xt.uniforms;if(at.useProgram(fn.program)&&(Pi=!0,Je=!0,_s=!0),Q.id!==S&&(S=Q.id,Je=!0),Pi||M!==C){at.buffers.depth.getReversed()?(ut.copy(C.projectionMatrix),sd(ut),od(ut),Me.setValue(L,"projectionMatrix",ut)):Me.setValue(L,"projectionMatrix",C.projectionMatrix),Me.setValue(L,"viewMatrix",C.matrixWorldInverse);const Ye=Me.map.cameraPosition;Ye!==void 0&&Ye.setValue(L,Bt.setFromMatrixPosition(C.matrixWorld)),Pt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Me.setValue(L,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Je=!0,_s=!0)}if(X.isSkinnedMesh){Me.setOptional(L,X,"bindMatrix"),Me.setOptional(L,X,"bindMatrixInverse");const Ne=X.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),Me.setValue(L,"boneTexture",Ne.boneTexture,I))}X.isBatchedMesh&&(Me.setOptional(L,X,"batchingTexture"),Me.setValue(L,"batchingTexture",X._matricesTexture,I),Me.setOptional(L,X,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",X._indirectTexture,I),Me.setOptional(L,X,"batchingColorTexture"),X._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",X._colorsTexture,I));const on=K.morphAttributes;if((on.position!==void 0||on.normal!==void 0||on.color!==void 0)&&Nt.update(X,K,fn),(Je||Xt.receiveShadow!==X.receiveShadow)&&(Xt.receiveShadow=X.receiveShadow,Me.setValue(L,"receiveShadow",X.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(sn.envMap.value=kt,sn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Q.isMeshStandardMaterial&&Q.envMap===null&&W.environment!==null&&(sn.envMapIntensity.value=W.environmentIntensity),Je&&(Me.setValue(L,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Zs(sn,_s),gt&&Q.fog===!0&&Y.refreshFogUniforms(sn,gt),Y.refreshMaterialUniforms(sn,Q,H,G,p.state.transmissionRenderTarget[C.id]),Fo.upload(L,gs(Xt),sn,I)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Fo.upload(L,gs(Xt),sn,I),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Me.setValue(L,"center",X.center),Me.setValue(L,"modelViewMatrix",X.modelViewMatrix),Me.setValue(L,"normalMatrix",X.normalMatrix),Me.setValue(L,"modelMatrix",X.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const Ne=Q.uniformsGroups;for(let Ye=0,jo=Ne.length;Ye<jo;Ye++){const hi=Ne[Ye];V.update(hi,fn),V.bind(hi,fn)}}return fn}function Zs(C,W){C.ambientLightColor.needsUpdate=W,C.lightProbe.needsUpdate=W,C.directionalLights.needsUpdate=W,C.directionalLightShadows.needsUpdate=W,C.pointLights.needsUpdate=W,C.pointLightShadows.needsUpdate=W,C.spotLights.needsUpdate=W,C.spotLightShadows.needsUpdate=W,C.rectAreaLights.needsUpdate=W,C.hemisphereLights.needsUpdate=W}function Ue(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(C,W,K){bt.get(C.texture).__webglTexture=W,bt.get(C.depthTexture).__webglTexture=K;const Q=bt.get(C);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,W){const K=bt.get(C);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};const Zo=L.createFramebuffer();this.setRenderTarget=function(C,W=0,K=0){w=C,v=W,A=K;let Q=!0,X=null,gt=!1,wt=!1;if(C){const kt=bt.get(C);if(kt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(L.FRAMEBUFFER,null),Q=!1;else if(kt.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(kt.__hasExternalTextures)I.rebindTextures(C,bt.get(C.texture).__webglTexture,bt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Dt=C.depthTexture;if(kt.__boundDepthTexture!==Dt){if(Dt!==null&&bt.has(Dt)&&(C.width!==Dt.image.width||C.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const Mt=C.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(wt=!0);const Gt=bt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Gt[W])?X=Gt[W][K]:X=Gt[W],gt=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?X=bt.get(C).__webglMultisampledFramebuffer:Array.isArray(Gt)?X=Gt[K]:X=Gt,P.copy(C.viewport),D.copy(C.scissor),k=C.scissorTest}else P.copy($).multiplyScalar(H).floor(),D.copy(ot).multiplyScalar(H).floor(),k=ht;if(K!==0&&(X=Zo),at.bindFramebuffer(L.FRAMEBUFFER,X)&&Q&&at.drawBuffers(C,X),at.viewport(P),at.scissor(D),at.setScissorTest(k),gt){const kt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+W,kt.__webglTexture,K)}else if(wt){const kt=bt.get(C.texture),Mt=W;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,kt.__webglTexture,K,Mt)}else if(C!==null&&K!==0){const kt=bt.get(C.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,kt.__webglTexture,K)}S=-1},this.readRenderTargetPixels=function(C,W,K,Q,X,gt,wt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){at.bindFramebuffer(L.FRAMEBUFFER,Rt);try{const kt=C.texture,Mt=kt.format,Gt=kt.type;if(!Pt.textureFormatReadable(Mt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=C.width-Q&&K>=0&&K<=C.height-X&&L.readPixels(W,K,Q,X,Jt.convert(Mt),Jt.convert(Gt),gt)}finally{const kt=w!==null?bt.get(w).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(C,W,K,Q,X,gt,wt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=bt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){const kt=C.texture,Mt=kt.format,Gt=kt.type;if(!Pt.textureFormatReadable(Mt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=C.width-Q&&K>=0&&K<=C.height-X){at.bindFramebuffer(L.FRAMEBUFFER,Rt);const Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(W,K,Q,X,Jt.convert(Mt),Jt.convert(Gt),0);const Yt=w!==null?bt.get(w).__webglFramebuffer:null;at.bindFramebuffer(L.FRAMEBUFFER,Yt);const ie=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await id(L,ie,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.deleteBuffer(Dt),L.deleteSync(ie),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,K=0){C.isTexture!==!0&&($i("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1]);const Q=Math.pow(2,-K),X=Math.floor(C.image.width*Q),gt=Math.floor(C.image.height*Q),wt=W!==null?W.x:0,Rt=W!==null?W.y:0;I.setTexture2D(C,0),L.copyTexSubImage2D(L.TEXTURE_2D,K,0,0,wt,Rt,X,gt),at.unbindTexture()};const $o=L.createFramebuffer(),Jo=L.createFramebuffer();this.copyTextureToTexture=function(C,W,K=null,Q=null,X=0,gt=null){C.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture function signature has changed."),Q=arguments[0]||null,C=arguments[1],W=arguments[2],gt=arguments[3]||0,K=null),gt===null&&(X!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),gt=X,X=0):gt=0);let wt,Rt,kt,Mt,Gt,Dt,Yt,ie,ye;const xe=C.isCompressedTexture?C.mipmaps[gt]:C.image;if(K!==null)wt=K.max.x-K.min.x,Rt=K.max.y-K.min.y,kt=K.isBox3?K.max.z-K.min.z:1,Mt=K.min.x,Gt=K.min.y,Dt=K.isBox3?K.min.z:0;else{const on=Math.pow(2,-X);wt=Math.floor(xe.width*on),Rt=Math.floor(xe.height*on),C.isDataArrayTexture?kt=xe.depth:C.isData3DTexture?kt=Math.floor(xe.depth*on):kt=1,Mt=0,Gt=0,Dt=0}Q!==null?(Yt=Q.x,ie=Q.y,ye=Q.z):(Yt=0,ie=0,ye=0);const Kt=Jt.convert(W.format),Xt=Jt.convert(W.type);let we;W.isData3DTexture?(I.setTexture3D(W,0),we=L.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(I.setTexture2DArray(W,0),we=L.TEXTURE_2D_ARRAY):(I.setTexture2D(W,0),we=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,W.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,W.unpackAlignment);const ce=L.getParameter(L.UNPACK_ROW_LENGTH),fn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Pi=L.getParameter(L.UNPACK_SKIP_PIXELS),Je=L.getParameter(L.UNPACK_SKIP_ROWS),_s=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Mt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Dt);const Me=C.isDataArrayTexture||C.isData3DTexture,sn=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){const on=bt.get(C),Ne=bt.get(W),Ye=bt.get(on.__renderTarget),jo=bt.get(Ne.__renderTarget);at.bindFramebuffer(L.READ_FRAMEBUFFER,Ye.__webglFramebuffer),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,jo.__webglFramebuffer);for(let hi=0;hi<kt;hi++)Me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(C).__webglTexture,X,Dt+hi),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(W).__webglTexture,gt,ye+hi)),L.blitFramebuffer(Mt,Gt,wt,Rt,Yt,ie,wt,Rt,L.DEPTH_BUFFER_BIT,L.NEAREST);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(X!==0||C.isRenderTargetTexture||bt.has(C)){const on=bt.get(C),Ne=bt.get(W);at.bindFramebuffer(L.READ_FRAMEBUFFER,$o),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,Jo);for(let Ye=0;Ye<kt;Ye++)Me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,on.__webglTexture,X,Dt+Ye):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,on.__webglTexture,X),sn?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ne.__webglTexture,gt,ye+Ye):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ne.__webglTexture,gt),X!==0?L.blitFramebuffer(Mt,Gt,wt,Rt,Yt,ie,wt,Rt,L.COLOR_BUFFER_BIT,L.NEAREST):sn?L.copyTexSubImage3D(we,gt,Yt,ie,ye+Ye,Mt,Gt,wt,Rt):L.copyTexSubImage2D(we,gt,Yt,ie,Mt,Gt,wt,Rt);at.bindFramebuffer(L.READ_FRAMEBUFFER,null),at.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else sn?C.isDataTexture||C.isData3DTexture?L.texSubImage3D(we,gt,Yt,ie,ye,wt,Rt,kt,Kt,Xt,xe.data):W.isCompressedArrayTexture?L.compressedTexSubImage3D(we,gt,Yt,ie,ye,wt,Rt,kt,Kt,xe.data):L.texSubImage3D(we,gt,Yt,ie,ye,wt,Rt,kt,Kt,Xt,xe):C.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,gt,Yt,ie,wt,Rt,Kt,Xt,xe.data):C.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,gt,Yt,ie,xe.width,xe.height,Kt,xe.data):L.texSubImage2D(L.TEXTURE_2D,gt,Yt,ie,wt,Rt,Kt,Xt,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,fn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pi),L.pixelStorei(L.UNPACK_SKIP_ROWS,Je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,_s),gt===0&&W.generateMipmaps&&L.generateMipmap(we),at.unbindTexture()},this.copyTextureToTexture3D=function(C,W,K=null,Q=null,X=0){return C.isTexture!==!0&&($i("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,Q=arguments[1]||null,C=arguments[2],W=arguments[3],X=arguments[4]||0),$i('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,W,K,Q,X)},this.initRenderTarget=function(C){bt.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),at.unbindTexture()},this.resetState=function(){v=0,A=0,w=null,at.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}}function _t(s,t,e){return Math.max(t,Math.min(e,s))}function mt(s,t,e){return s+(t-s)*e}function wn(s,t){const e=s.x-t.x,n=s.z-t.z;return Math.hypot(e,n)}function Ae(s,t){const e=s.x-t.x,n=s.y-t.y,i=s.z-t.z;return Math.hypot(e,n,i)}function Ln(s){return s>=6?3:s>=2?2:1}function De(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function uh(s,t,e){const n=De(t-s);return De(s+n*e)}function Dr(s,t,e){return s===1?t>=4.8&&t<=8.2&&e>=-7.2&&e<=1.2?"1F-2F 主楼梯":t<-4&&e>=-2?"1F 厨房":t<-4&&e<-2?"1F 储藏室":e<-4&&t>=-4&&t<=8.5?"1F 北回廊":t>8?"1F 东侧厅廊":e>=4?"1F 大门前厅":"1F 中央大厅":s===2?t>=-8.2&&t<=-4.8&&e>=-7.2&&e<=1.2?"2F-3F 阁楼楼梯":t<-4&&e>=1?"2F 主卧室":t>4&&e>=2?"2F 书房":t>8&&e>=-5&&e<2?"2F 浴室":e<-7?"2F 北回廊":t<-8&&e<1?"2F 西走廊":"2F 中央回廊":t>=3&&e<1?"3F 配电室":t>=3&&e>=1?"3F 阁楼工具区":t<-5&&e>=1?"3F 楼梯平台":"3F 阁楼杂物间"}function ng(){const s=globalThis;return s.AudioContext??s.webkitAudioContext??null}function ig(s,t=2048){const e=new Float32Array(new ArrayBuffer(t*4)),n=Math.max(1,s),i=Math.PI/180;for(let o=0;o<t;o++){const r=o*2/t-1;e[o]=(3+n)*r*20*i/(Math.PI+n*Math.abs(r))}return e}class sg{ctx=null;masterGain=null;compressor=null;sfxBus=null;ambientGain=null;windFilter=null;droneFilter=null;tensionOscGain=null;ambientStoppables=[];whiteNoiseBuffer=null;pinkNoiseBuffer=null;brownNoiseBuffer=null;distortionCurve=null;muted=!1;disposed=!1;audioUnavailable=!1;lastPlayerYaw=Math.PI;heartbeatTimer=.2;breathTimer=.4;wasExhausted=!1;lastSpottedStingAt=-10;stepParity=0;unlock(){if(!(this.disposed||this.audioUnavailable)&&(this.ctx||this.initContext(),!!this.ctx&&this.ctx.state==="suspended"))try{this.ctx.resume().catch(()=>{})}catch{}}setMuted(t){if(this.muted=t,!(!this.ctx||!this.masterGain))try{const e=this.ctx.currentTime;this.masterGain.gain.cancelScheduledValues(e),this.masterGain.gain.setTargetAtTime(t?0:.9,e,.03)}catch{}}isMuted(){return this.muted}getAudioContext(){return this.ctx}playReviveChime(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;[440,554.37,659.25].forEach((o,r)=>{const a=n+r*.085,l=t.createOscillator(),c=t.createGain();l.type="triangle",l.frequency.setValueAtTime(o,a),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.22,a+.02),c.gain.exponentialRampToValueAtTime(1e-4,a+.42),l.connect(c).connect(e),l.start(a),l.stop(a+.46)})}playQuickPing(t=!1){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=e.createOscillator(),r=e.createGain();o.type=t?"sawtooth":"sine",o.frequency.setValueAtTime(t?520:680,i),o.frequency.exponentialRampToValueAtTime(t?340:940,i+.14),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(t?.14:.16,i+.015),r.gain.exponentialRampToValueAtTime(1e-4,i+.22),o.connect(r).connect(n),o.start(i),o.stop(i+.25)}update(t,e,n,i){if(this.disposed)return;const o=_t(Number.isFinite(t)?t:0,0,.25);if(this.lastPlayerYaw=e.yaw,!this.isRunning())return;const a=this.ctx.currentTime;if(this.ambientGain&&this.droneFilter&&this.tensionOscGain&&this.windFilter){let h=.24;i==="playing"?h=1:i==="dying"?h=.3:i==="paused"?h=.16:i==="dead"?h=.22:i==="escaped"&&(h=.12),this.ambientGain.gain.setTargetAtTime(h,a,.22);const d=i==="playing"?_t(1-(n.distanceToPlayer-2.5)/13.5,0,1):0,u=i==="playing"&&(n.state==="chase"||n.state==="attacking")?.45:0,f=_t(d+u,0,1),g=mt(145,310,f),_=i==="playing"?mt(1e-4,.045,f*f):1e-4,m=e.floor===3?310:e.floor===2?255:210;this.droneFilter.frequency.setTargetAtTime(g,a,.25),this.tensionOscGain.gain.setTargetAtTime(_,a,.25),this.windFilter.frequency.setTargetAtTime(m,a,.5)}if(this.muted)return;const l=Math.abs(n.floor-e.floor),c=n.distanceToPlayer+l*4.5;if(i==="playing"&&c<16){const h=_t(1-(c-2.5)/13.5,0,1),d=n.state==="chase"||n.state==="attacking"?.16:0,u=_t(h+d,0,1),g=60/mt(58,152,u);if(this.heartbeatTimer-=o,this.heartbeatTimer<=0){const _=mt(.1,.78,Math.pow(u,1.3)),m=mt(.22,.13,u);this.playHeartbeatPulse(_,m),this.heartbeatTimer=g}}else this.heartbeatTimer=Math.min(this.heartbeatTimer,.15);if(i==="playing")if(e.stamina<32?this.wasExhausted=!0:e.stamina>52&&(this.wasExhausted=!1),e.stamina<32||this.wasExhausted&&e.stamina<48){const d=_t((48-e.stamina)/48,.15,1),u=mt(1.65,.98,d);if(this.breathTimer-=o,this.breathTimer<=0){const f=e.hidingSpotId?.58:1;this.playBreathCycle(mt(.06,.22,d)*f,d),this.breathTimer=u}}else this.breathTimer=Math.min(this.breathTimer,.25)}playPlayerFootstep(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime;this.stepParity=1-this.stepParity;const o=.92+Math.random()*.16+(this.stepParity===0?-.04:.04),r=t?.36:.17,a=e.createOscillator(),l=e.createGain();a.type="triangle";const c=(t?132:108)*o,h=(t?46:42)*o;if(a.frequency.setValueAtTime(c,i),a.frequency.exponentialRampToValueAtTime(h,i+.08),l.gain.setValueAtTime(1e-4,i),l.gain.linearRampToValueAtTime(r*.85,i+.007),l.gain.exponentialRampToValueAtTime(1e-4,i+.095),a.connect(l).connect(n),a.start(i),a.stop(i+.11),this.pinkNoiseBuffer){const d=e.createBufferSource();d.buffer=this.pinkNoiseBuffer;const u=e.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime((t?460:280)*o,i),u.Q.setValueAtTime(t?1.4:1.8,i);const f=e.createGain();f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(r*.72,i+.006),f.gain.exponentialRampToValueAtTime(1e-4,i+(t?.095:.075)),d.connect(u).connect(f).connect(n),d.start(i,Math.random()*2.5,.12)}if(Math.random()<(t?.55:.32)){const d=e.createOscillator(),u=e.createBiquadFilter(),f=e.createGain();d.type="sawtooth";const g=(310+Math.random()*190)*o;d.frequency.setValueAtTime(g,i+.015),d.frequency.exponentialRampToValueAtTime(g*.78,i+.14),u.type="bandpass",u.frequency.setValueAtTime(g*1.4,i+.015),u.Q.setValueAtTime(10,i+.015),f.gain.setValueAtTime(1e-4,i+.015),f.gain.linearRampToValueAtTime(r*.11,i+.04),f.gain.exponentialRampToValueAtTime(1e-4,i+.15),d.connect(u).connect(f).connect(n),d.start(i+.015),d.stop(i+.16)}}playStalkerFootstep(t,e,n,i){if(!this.canPlaySfx())return;const o=this.ctx,r=this.sfxBus,a=o.currentTime,c=1/(1+Ae(t,n)*.18);if(c<.03)return;const h=e===i,d=.9+Math.random()*.2,u=o.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(h?1800:260,a),u.Q.setValueAtTime(h?.9:1.35,a);const f=t.x-n.x,g=t.z-n.z,_=Math.hypot(f,g);let m=0;if(_>.05){const E=Math.cos(this.lastPlayerYaw),v=-Math.sin(this.lastPlayerYaw);m=_t((f*E+g*v)/_,-.85,.85)}const p=o.createGain(),x=h?1:.86;if(p.gain.setValueAtTime(c*x*.82,a),typeof o.createStereoPanner=="function"){const E=o.createStereoPanner();E.pan.setValueAtTime(m,a),u.connect(E).connect(p).connect(r)}else u.connect(p).connect(r);const b=o.createOscillator(),y=o.createGain();if(b.type="sine",b.frequency.setValueAtTime(84*d,a),b.frequency.exponentialRampToValueAtTime(28,a+.17),y.gain.setValueAtTime(1e-4,a),y.gain.linearRampToValueAtTime(.95,a+.01),y.gain.exponentialRampToValueAtTime(1e-4,a+.2),b.connect(y).connect(u),b.start(a),b.stop(a+.22),this.brownNoiseBuffer){const E=o.createBufferSource();E.buffer=this.brownNoiseBuffer;const v=o.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime((h?150:105)*d,a),v.Q.setValueAtTime(1.5,a);const A=o.createGain();A.gain.setValueAtTime(1e-4,a),A.gain.linearRampToValueAtTime(.85,a+.012),A.gain.exponentialRampToValueAtTime(1e-4,a+.18),E.connect(v).connect(A).connect(u),E.start(a,Math.random()*2.5,.22)}if(this.pinkNoiseBuffer){const E=o.createBufferSource();E.buffer=this.pinkNoiseBuffer;const v=o.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(760*d,a),v.Q.setValueAtTime(1.2,a);const A=o.createGain();A.gain.setValueAtTime(1e-4,a),A.gain.linearRampToValueAtTime(.45,a+.005),A.gain.exponentialRampToValueAtTime(1e-4,a+.09),E.connect(v).connect(A).connect(u),E.start(a,Math.random()*2.5,.12)}}playFlashlightClick(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const o=t.createBufferSource();o.buffer=this.whiteNoiseBuffer;const r=t.createBiquadFilter();r.type="highpass",r.frequency.setValueAtTime(2400,n);const a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.32,n+.002),a.gain.exponentialRampToValueAtTime(1e-4,n+.022),o.connect(r).connect(a).connect(e),o.start(n,Math.random()*1.2,.03)}const i=[{offset:0,startHz:3300,endHz:1850,gain:.16,dur:.018},{offset:.026,startHz:2700,endHz:1500,gain:.1,dur:.014}];for(const o of i){const r=n+o.offset,a=t.createOscillator(),l=t.createGain();a.type="square",a.frequency.setValueAtTime(o.startHz,r),a.frequency.exponentialRampToValueAtTime(o.endHz,r+o.dur),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(o.gain,r+.002),l.gain.exponentialRampToValueAtTime(1e-4,r+o.dur),a.connect(l).connect(e),a.start(r),a.stop(r+o.dur+.01)}}playDoorCreak(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=1/(1+Math.max(0,t)*.22);if(o<.03)return;const r=.58+Math.random()*.18,a=e.createGain();a.gain.setValueAtTime(o*.42,i),a.connect(n);const l=e.createOscillator(),c=e.createOscillator(),h=e.createGain(),d=e.createBiquadFilter(),u=e.createBiquadFilter(),f=e.createGain(),g=185+Math.random()*55;if(l.type="sawtooth",l.frequency.setValueAtTime(g,i),l.frequency.exponentialRampToValueAtTime(g*1.62,i+r*.42),l.frequency.exponentialRampToValueAtTime(g*.82,i+r),c.type="sine",c.frequency.setValueAtTime(16+Math.random()*8,i),h.gain.setValueAtTime(24,i),c.connect(h).connect(l.frequency),d.type="bandpass",d.frequency.setValueAtTime(480,i),d.frequency.linearRampToValueAtTime(760,i+r*.5),d.Q.setValueAtTime(8.5,i),u.type="bandpass",u.frequency.setValueAtTime(1280,i),u.Q.setValueAtTime(10,i),f.gain.setValueAtTime(1e-4,i),f.gain.linearRampToValueAtTime(.55,i+.08),f.gain.setValueAtTime(.42,i+r*.6),f.gain.exponentialRampToValueAtTime(1e-4,i+r),l.connect(d).connect(f),l.connect(u).connect(f),f.connect(a),l.start(i),c.start(i),l.stop(i+r+.03),c.stop(i+r+.03),this.pinkNoiseBuffer){const _=e.createBufferSource();_.buffer=this.pinkNoiseBuffer;const m=e.createBiquadFilter();m.type="bandpass",m.frequency.setValueAtTime(340,i),m.Q.setValueAtTime(2.5,i);const p=e.createGain();p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(.24,i+.07),p.gain.exponentialRampToValueAtTime(1e-4,i+r*.9),_.connect(m).connect(p).connect(a),_.start(i,Math.random()*2,r)}}playDrawerSlide(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const a=t.createBufferSource();a.buffer=this.pinkNoiseBuffer;const l=t.createBiquadFilter();l.type="bandpass",l.frequency.setValueAtTime(480,n),l.frequency.linearRampToValueAtTime(790,n+.14),l.frequency.linearRampToValueAtTime(420,n+.25),l.Q.setValueAtTime(3.2,n);const c=t.createGain();c.gain.setValueAtTime(1e-4,n),c.gain.linearRampToValueAtTime(.32,n+.03),c.gain.setValueAtTime(.26,n+.18),c.gain.exponentialRampToValueAtTime(1e-4,n+.27),a.connect(l).connect(c).connect(e),a.start(n,Math.random()*2.5,.3)}const i=n+.2,o=t.createOscillator(),r=t.createGain();o.type="triangle",o.frequency.setValueAtTime(165,i),o.frequency.exponentialRampToValueAtTime(68,i+.055),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.2,i+.006),r.gain.exponentialRampToValueAtTime(1e-4,i+.065),o.connect(r).connect(e),o.start(i),o.stop(i+.08)}playItemPickup(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(640,n),i.frequency.exponentialRampToValueAtTime(240,n+.04),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.2,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.048),i.connect(o).connect(e),i.start(n),i.stop(n+.06);const r=t.createOscillator(),a=t.createGain();r.type="sine",r.frequency.setValueAtTime(1980,n+.02),r.frequency.exponentialRampToValueAtTime(1720,n+.09),a.gain.setValueAtTime(1e-4,n+.02),a.gain.linearRampToValueAtTime(.11,n+.025),a.gain.exponentialRampToValueAtTime(1e-4,n+.095),r.connect(a).connect(e),r.start(n+.02),r.stop(n+.11)}playItemDrop(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[{delay:0,gain:.72,pitch:1},{delay:.125,gain:.42,pitch:1.16},{delay:.22,gain:.2,pitch:1.28}];for(const o of i){const r=n+o.delay,a=t.createOscillator(),l=t.createGain();a.type="triangle",a.frequency.setValueAtTime(145*o.pitch,r),a.frequency.exponentialRampToValueAtTime(44,r+.09),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(o.gain*.65,r+.005),l.gain.exponentialRampToValueAtTime(1e-4,r+.11),a.connect(l).connect(e),a.start(r),a.stop(r+.12);const c=[587,932,1480,2240];for(let h=0;h<c.length;h++){const d=t.createOscillator(),u=t.createGain();d.type=h%2===0?"triangle":"sine",d.frequency.setValueAtTime(c[h]*o.pitch,r);const f=.22/(1+h*.45);u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(o.gain*.22/(1+h*.5),r+.003),u.gain.exponentialRampToValueAtTime(1e-4,r+f),d.connect(u).connect(e),d.start(r),d.stop(r+f+.02)}if(this.whiteNoiseBuffer){const h=t.createBufferSource();h.buffer=this.whiteNoiseBuffer;const d=t.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(1600*o.pitch,r),d.Q.setValueAtTime(1.8,r);const u=t.createGain();u.gain.setValueAtTime(1e-4,r),u.gain.linearRampToValueAtTime(o.gain*.42,r+.003),u.gain.exponentialRampToValueAtTime(1e-4,r+.06),h.connect(d).connect(u).connect(e),h.start(r,Math.random()*1.2,.08)}}}playPryCrate(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createGain();i.type="triangle",i.frequency.setValueAtTime(1320,n),i.frequency.exponentialRampToValueAtTime(640,n+.09),o.gain.setValueAtTime(1e-4,n),o.gain.linearRampToValueAtTime(.28,n+.004),o.gain.exponentialRampToValueAtTime(1e-4,n+.1),i.connect(o).connect(e),i.start(n),i.stop(n+.12);const r=t.createOscillator(),a=t.createBiquadFilter(),l=t.createGain();r.type="sawtooth",r.frequency.setValueAtTime(165,n+.05),r.frequency.exponentialRampToValueAtTime(280,n+.34),a.type="bandpass",a.frequency.setValueAtTime(520,n+.05),a.Q.setValueAtTime(6,n+.05),l.gain.setValueAtTime(1e-4,n+.05),l.gain.linearRampToValueAtTime(.22,n+.14),l.gain.exponentialRampToValueAtTime(1e-4,n+.38),r.connect(a).connect(l).connect(e),r.start(n+.05),r.stop(n+.4);const c=[{delay:.25,freq:980,gain:.62},{delay:.38,freq:1380,gain:.72},{delay:.49,freq:820,gain:.56}];for(const f of c){const g=n+f.delay;if(this.whiteNoiseBuffer){const p=t.createBufferSource();p.buffer=this.whiteNoiseBuffer;const x=t.createBiquadFilter();x.type="bandpass",x.frequency.setValueAtTime(f.freq,g),x.Q.setValueAtTime(2.2,g);const b=t.createGain();b.gain.setValueAtTime(1e-4,g),b.gain.linearRampToValueAtTime(f.gain,g+.003),b.gain.exponentialRampToValueAtTime(1e-4,g+.085),p.connect(x).connect(b).connect(e),p.start(g,Math.random()*1.2,.1)}const _=t.createOscillator(),m=t.createGain();_.type="square",_.frequency.setValueAtTime(f.freq*.45,g),_.frequency.exponentialRampToValueAtTime(95,g+.065),m.gain.setValueAtTime(1e-4,g),m.gain.linearRampToValueAtTime(f.gain*.38,g+.004),m.gain.exponentialRampToValueAtTime(1e-4,g+.075),_.connect(m).connect(e),_.start(g),_.stop(g+.085)}const h=n+.64,d=t.createOscillator(),u=t.createGain();d.type="triangle",d.frequency.setValueAtTime(125,h),d.frequency.exponentialRampToValueAtTime(42,h+.14),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.45,h+.008),u.gain.exponentialRampToValueAtTime(1e-4,h+.16),d.connect(u).connect(e),d.start(h),d.stop(h+.18)}playBreakerSwitch(t){if(!this.canPlaySfx())return;const e=this.ctx,n=this.sfxBus,i=e.currentTime,o=e.createOscillator(),r=e.createGain();if(o.type="triangle",o.frequency.setValueAtTime(130,i),o.frequency.exponentialRampToValueAtTime(38,i+.12),r.gain.setValueAtTime(1e-4,i),r.gain.linearRampToValueAtTime(.65,i+.006),r.gain.exponentialRampToValueAtTime(1e-4,i+.14),o.connect(r).connect(n),o.start(i),o.stop(i+.16),this.whiteNoiseBuffer){const m=e.createBufferSource();m.buffer=this.whiteNoiseBuffer;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(1850,i),p.Q.setValueAtTime(2.6,i);const x=e.createGain();x.gain.setValueAtTime(1e-4,i),x.gain.linearRampToValueAtTime(.42,i+.004),x.gain.exponentialRampToValueAtTime(1e-4,i+.055),m.connect(p).connect(x).connect(n),m.start(i,Math.random()*1.1,.07)}if(!t)return;const a=e.createOscillator(),l=e.createOscillator(),c=e.createBiquadFilter(),h=e.createGain();a.type="sawtooth",l.type="triangle",a.frequency.setValueAtTime(52,i+.05),a.frequency.exponentialRampToValueAtTime(60,i+.45),l.frequency.setValueAtTime(104,i+.05),l.frequency.exponentialRampToValueAtTime(120,i+.45),c.type="lowpass",c.frequency.setValueAtTime(420,i+.05),h.gain.setValueAtTime(1e-4,i+.05),h.gain.linearRampToValueAtTime(.32,i+.35),h.gain.setValueAtTime(.24,i+1),h.gain.exponentialRampToValueAtTime(1e-4,i+1.55),a.connect(c),l.connect(c),c.connect(h).connect(n),a.start(i+.05),l.start(i+.05),a.stop(i+1.6),l.stop(i+1.6);const d=i+.22,u=1.25;if(this.pinkNoiseBuffer){const m=e.createBufferSource();m.buffer=this.pinkNoiseBuffer,m.loop=!0;const p=e.createBiquadFilter();p.type="bandpass",p.frequency.setValueAtTime(340,d),p.frequency.linearRampToValueAtTime(520,d+u),p.Q.setValueAtTime(3,d);const x=e.createOscillator(),b=e.createGain(),y=e.createGain();x.type="square",x.frequency.setValueAtTime(14,d),b.gain.setValueAtTime(.14,d),y.gain.setValueAtTime(1e-4,d),y.gain.linearRampToValueAtTime(.38,d+.14),y.gain.setValueAtTime(.32,d+u-.18),y.gain.exponentialRampToValueAtTime(1e-4,d+u),x.connect(b).connect(y.gain),m.connect(p).connect(y).connect(n),m.start(d),x.start(d),m.stop(d+u+.03),x.stop(d+u+.03)}const f=d+u-.04,g=e.createOscillator(),_=e.createGain();g.type="triangle",g.frequency.setValueAtTime(180,f),g.frequency.exponentialRampToValueAtTime(55,f+.16),_.gain.setValueAtTime(1e-4,f),_.gain.linearRampToValueAtTime(.45,f+.008),_.gain.exponentialRampToValueAtTime(1e-4,f+.18),g.connect(_).connect(n),g.start(f),g.stop(f+.2)}playCutChain(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=n+.04;if(this.whiteNoiseBuffer){const a=t.createBufferSource();a.buffer=this.whiteNoiseBuffer;const l=t.createBiquadFilter();l.type="highpass",l.frequency.setValueAtTime(1400,i);const c=t.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.85,i+.002),c.gain.exponentialRampToValueAtTime(1e-4,i+.09),a.connect(l).connect(c).connect(e),a.start(i,Math.random()*1.1,.11)}const o=[2480,3720,1620];for(let a=0;a<o.length;a++){const l=t.createOscillator(),c=t.createGain();l.type=a===0?"sawtooth":"sine",l.frequency.setValueAtTime(o[a],i),l.frequency.exponentialRampToValueAtTime(o[a]*.86,i+.22),c.gain.setValueAtTime(1e-4,i),c.gain.linearRampToValueAtTime(.28/(a+1),i+.003),c.gain.exponentialRampToValueAtTime(1e-4,i+.24),l.connect(c).connect(e),l.start(i),l.stop(i+.26)}const r=[.13,.19,.26,.34,.43,.54];for(let a=0;a<r.length;a++){const l=n+r[a],c=.34*Math.pow(.8,a),h=t.createOscillator(),d=t.createGain();h.type="triangle";const u=1450+a*537%1350;h.frequency.setValueAtTime(u,l),h.frequency.exponentialRampToValueAtTime(u*.72,l+.085),d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(c,l+.003),d.gain.exponentialRampToValueAtTime(1e-4,l+.09),h.connect(d).connect(e),h.start(l),h.stop(l+.11)}}playUnlockDoor(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=[.02,.1,.18];for(let c=0;c<i.length;c++){const h=n+i[c],d=t.createOscillator(),u=t.createGain();d.type="square",d.frequency.setValueAtTime(1650+c*280,h),d.frequency.exponentialRampToValueAtTime(920,h+.028),u.gain.setValueAtTime(1e-4,h),u.gain.linearRampToValueAtTime(.16,h+.003),u.gain.exponentialRampToValueAtTime(1e-4,h+.032),d.connect(u).connect(e),d.start(h),d.stop(h+.04)}const o=n+.27,r=t.createOscillator(),a=t.createGain();r.type="triangle",r.frequency.setValueAtTime(340,o),r.frequency.exponentialRampToValueAtTime(95,o+.13),a.gain.setValueAtTime(1e-4,o),a.gain.linearRampToValueAtTime(.48,o+.008),a.gain.exponentialRampToValueAtTime(1e-4,o+.16),r.connect(a).connect(e),r.start(o),r.stop(o+.18);const l=n+.4;if(this.whiteNoiseBuffer){const c=t.createBufferSource();c.buffer=this.whiteNoiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(2100,l),h.Q.setValueAtTime(3,l);const d=t.createGain();d.gain.setValueAtTime(1e-4,l),d.gain.linearRampToValueAtTime(.3,l+.003),d.gain.exponentialRampToValueAtTime(1e-4,l+.045),c.connect(h).connect(d).connect(e),c.start(l,Math.random()*1.1,.06)}}playWardrobeToggle(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime,i=t.createOscillator(),o=t.createBiquadFilter(),r=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(310,n),i.frequency.exponentialRampToValueAtTime(220,n+.28),o.type="bandpass",o.frequency.setValueAtTime(620,n),o.Q.setValueAtTime(7.5,n),r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.14,n+.045),r.gain.exponentialRampToValueAtTime(1e-4,n+.3),i.connect(o).connect(r).connect(e),i.start(n),i.stop(n+.32);const a=n+.22,l=t.createOscillator(),c=t.createGain();l.type="sine",l.frequency.setValueAtTime(140,a),l.frequency.exponentialRampToValueAtTime(58,a+.06),c.gain.setValueAtTime(1e-4,a),c.gain.linearRampToValueAtTime(.18,a+.006),c.gain.exponentialRampToValueAtTime(1e-4,a+.075),l.connect(c).connect(e),l.start(a),l.stop(a+.09)}playSpottedSting(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(n-this.lastSpottedStingAt<1.2)return;this.lastSpottedStingAt=n;const i=[164.81,174.61,233.08,329.63,349.23],o=t.createBiquadFilter();o.type="bandpass",o.frequency.setValueAtTime(520,n),o.frequency.exponentialRampToValueAtTime(2600,n+.14),o.frequency.exponentialRampToValueAtTime(760,n+1.35),o.Q.setValueAtTime(1.8,n);const r=t.createGain();r.gain.setValueAtTime(1e-4,n),r.gain.linearRampToValueAtTime(.55,n+.03),r.gain.exponentialRampToValueAtTime(.18,n+.45),r.gain.exponentialRampToValueAtTime(1e-4,n+1.45),o.connect(r).connect(e);for(let c=0;c<i.length;c++){const h=t.createOscillator();h.type=c<2?"sawtooth":"triangle",h.frequency.setValueAtTime(i[c],n),h.frequency.linearRampToValueAtTime(i[c]*(c%2===0?1.018:.985),n+1.4),h.connect(o),h.start(n),h.stop(n+1.5)}const a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.setValueAtTime(62,n),a.frequency.exponentialRampToValueAtTime(30,n+.75),l.gain.setValueAtTime(1e-4,n),l.gain.linearRampToValueAtTime(.55,n+.025),l.gain.exponentialRampToValueAtTime(1e-4,n+.85),a.connect(l).connect(e),a.start(n),a.stop(n+.9)}playJumpScareSlash(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.whiteNoiseBuffer){const f=t.createBufferSource();f.buffer=this.whiteNoiseBuffer;const g=t.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(850,n),g.frequency.exponentialRampToValueAtTime(4800,n+.075),g.frequency.exponentialRampToValueAtTime(1100,n+.19),g.Q.setValueAtTime(2.4,n);const _=t.createGain();_.gain.setValueAtTime(1e-4,n),_.gain.linearRampToValueAtTime(.85,n+.045),_.gain.exponentialRampToValueAtTime(1e-4,n+.21),f.connect(g).connect(_).connect(e),f.start(n,Math.random()*.8,.24)}const i=t.createOscillator(),o=t.createGain();i.type="sawtooth",i.frequency.setValueAtTime(3100,n+.02),i.frequency.exponentialRampToValueAtTime(1380,n+.26),o.gain.setValueAtTime(1e-4,n+.02),o.gain.linearRampToValueAtTime(.28,n+.04),o.gain.exponentialRampToValueAtTime(1e-4,n+.28),i.connect(o).connect(e),i.start(n+.02),i.stop(n+.3);const r=n+.06,a=t.createOscillator(),l=t.createGain();a.type="sine",a.frequency.setValueAtTime(115,r),a.frequency.exponentialRampToValueAtTime(24,r+.42),l.gain.setValueAtTime(1e-4,r),l.gain.linearRampToValueAtTime(.95,r+.012),l.gain.exponentialRampToValueAtTime(1e-4,r+.48),a.connect(l).connect(e),a.start(r),a.stop(r+.52);const c=t.createWaveShaper();c.curve=this.distortionCurve,c.oversample="2x";const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1600,r),h.frequency.exponentialRampToValueAtTime(620,r+.72),h.Q.setValueAtTime(1.5,r);const d=t.createGain();d.gain.setValueAtTime(1e-4,r),d.gain.linearRampToValueAtTime(.62,r+.025),d.gain.exponentialRampToValueAtTime(.18,r+.36),d.gain.exponentialRampToValueAtTime(1e-4,r+.8),c.connect(h).connect(d).connect(e);const u=[495,534,742,1085];for(let f=0;f<u.length;f++){const g=t.createOscillator();g.type="sawtooth",g.frequency.setValueAtTime(u[f],r),g.frequency.exponentialRampToValueAtTime(u[f]*(f%2===0?.72:1.15),r+.76),g.connect(c),g.start(r),g.stop(r+.82)}}playEscapeChime(){if(!this.canPlaySfx())return;const t=this.ctx,e=this.sfxBus,n=t.currentTime;if(this.pinkNoiseBuffer){const o=t.createBufferSource();o.buffer=this.pinkNoiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(320,n),r.frequency.exponentialRampToValueAtTime(740,n+.95),r.frequency.exponentialRampToValueAtTime(240,n+2.5),r.Q.setValueAtTime(1.4,n);const a=t.createGain();a.gain.setValueAtTime(1e-4,n),a.gain.linearRampToValueAtTime(.24,n+.65),a.gain.exponentialRampToValueAtTime(1e-4,n+2.6),o.connect(r).connect(a).connect(e),o.start(n,0,2.7)}const i=[{hz:146.83,delay:0,gain:.24},{hz:220,delay:.08,gain:.22},{hz:369.99,delay:.16,gain:.2},{hz:440,delay:.24,gain:.18},{hz:587.33,delay:.34,gain:.16}];for(const o of i){const r=n+o.delay,a=t.createOscillator(),l=t.createOscillator(),c=t.createBiquadFilter(),h=t.createGain();a.type="sine",l.type="triangle",a.frequency.setValueAtTime(o.hz,r),l.frequency.setValueAtTime(o.hz*2,r),c.type="lowpass",c.frequency.setValueAtTime(2200,r),c.frequency.exponentialRampToValueAtTime(680,r+2.5),h.gain.setValueAtTime(1e-4,r),h.gain.linearRampToValueAtTime(o.gain,r+.12),h.gain.exponentialRampToValueAtTime(1e-4,r+2.7);const d=t.createGain();d.gain.setValueAtTime(.18,r),a.connect(c),l.connect(d).connect(c),c.connect(h).connect(e),a.start(r),l.start(r),a.stop(r+2.8),l.stop(r+2.8)}}dispose(){if(!this.disposed){this.disposed=!0;for(const t of this.ambientStoppables)try{t.stop(),t.disconnect()}catch{}this.ambientStoppables=[];for(const t of[this.sfxBus,this.ambientGain,this.compressor,this.masterGain])if(t)try{t.disconnect()}catch{}if(this.ctx){const t=this.ctx;this.ctx=null;try{t.close().catch(()=>{})}catch{}}this.masterGain=null,this.compressor=null,this.sfxBus=null,this.ambientGain=null,this.windFilter=null,this.droneFilter=null,this.tensionOscGain=null}}isRunning(){return!this.disposed&&this.ctx!==null&&this.ctx.state==="running"}canPlaySfx(){return this.isRunning()&&!this.muted&&this.sfxBus!==null}initContext(){const t=ng();if(!t){this.audioUnavailable=!0;return}try{const e=new t;this.ctx=e;const n=e.createDynamicsCompressor();n.threshold.setValueAtTime(-12,e.currentTime),n.knee.setValueAtTime(16,e.currentTime),n.ratio.setValueAtTime(6,e.currentTime),n.attack.setValueAtTime(.005,e.currentTime),n.release.setValueAtTime(.16,e.currentTime);const i=e.createGain();i.gain.setValueAtTime(this.muted?0:.9,e.currentTime);const o=e.createGain();o.gain.setValueAtTime(.95,e.currentTime);const r=e.createGain();r.gain.setValueAtTime(.24,e.currentTime),o.connect(n),r.connect(n),n.connect(i),i.connect(e.destination),this.compressor=n,this.masterGain=i,this.sfxBus=o,this.ambientGain=r,this.buildNoiseBuffers(e),this.distortionCurve=ig(45),this.startAmbientSoundscape(e,r)}catch{this.audioUnavailable=!0,this.ctx=null}}buildNoiseBuffers(t){const e=t.sampleRate,n=Math.floor(e*2),i=t.createBuffer(1,n,e),o=i.getChannelData(0);for(let y=0;y<n;y++)o[y]=Math.random()*2-1;this.whiteNoiseBuffer=i;const r=Math.floor(e*4),a=t.createBuffer(1,r,e),l=a.getChannelData(0);let c=0,h=0,d=0,u=0,f=0,g=0,_=0;for(let y=0;y<r;y++){const E=Math.random()*2-1;c=.99886*c+E*.0555179,h=.99332*h+E*.0750759,d=.969*d+E*.153852,u=.8665*u+E*.3104856,f=.55*f+E*.5329522,g=-.7616*g-E*.016898,l[y]=(c+h+d+u+f+g+_+E*.5362)*.11,_=E*.115926}this.pinkNoiseBuffer=a;const m=Math.floor(e*4),p=t.createBuffer(1,m,e),x=p.getChannelData(0);let b=0;for(let y=0;y<m;y++){const E=Math.random()*2-1;b=(b+.02*E)/1.02,x[y]=_t(b*3.4,-1,1)}this.brownNoiseBuffer=p}startAmbientSoundscape(t,e){const n=t.currentTime;if(this.pinkNoiseBuffer){const d=t.createBufferSource();d.buffer=this.pinkNoiseBuffer,d.loop=!0;const u=t.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(220,n),u.Q.setValueAtTime(2.4,n);const f=t.createOscillator(),g=t.createGain();f.type="sine",f.frequency.setValueAtTime(.11,n),g.gain.setValueAtTime(95,n),f.connect(g).connect(u.frequency);const _=t.createGain();_.gain.setValueAtTime(.16,n),d.connect(u).connect(_).connect(e),d.start(n),f.start(n),this.windFilter=u,this.ambientStoppables.push(d,f)}if(this.brownNoiseBuffer){const d=t.createBufferSource();d.buffer=this.brownNoiseBuffer,d.loop=!0;const u=t.createBiquadFilter();u.type="lowpass",u.frequency.setValueAtTime(95,n);const f=t.createGain();f.gain.setValueAtTime(.14,n),d.connect(u).connect(f).connect(e),d.start(n),this.ambientStoppables.push(d)}const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(150,n),i.Q.setValueAtTime(1.1,n);const o=t.createGain();o.gain.setValueAtTime(.085,n),i.connect(o).connect(e);const r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(48,n);const a=t.createOscillator();a.type="triangle",a.frequency.setValueAtTime(71.6,n);const l=t.createGain();l.gain.setValueAtTime(.45,n);const c=t.createOscillator();c.type="sawtooth",c.frequency.setValueAtTime(51.2,n);const h=t.createGain();h.gain.setValueAtTime(1e-4,n),r.connect(i),a.connect(l).connect(i),c.connect(h).connect(i),r.start(n),a.start(n),c.start(n),this.droneFilter=i,this.tensionOscGain=h,this.ambientStoppables.push(r,a,c)}playHeartbeatPulse(t,e){if(!this.canPlaySfx())return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,r=n.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(145,o),r.Q.setValueAtTime(1.2,o),r.connect(i);const a=[{offset:0,startHz:78,endHz:34,gain:t,dur:.12},{offset:e,startHz:64,endHz:30,gain:t*.68,dur:.1}];for(const l of a){const c=o+l.offset,h=n.createOscillator(),d=n.createGain();if(h.type="sine",h.frequency.setValueAtTime(l.startHz,c),h.frequency.exponentialRampToValueAtTime(l.endHz,c+l.dur),d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(l.gain,c+.015),d.gain.exponentialRampToValueAtTime(1e-4,c+l.dur+.02),h.connect(d).connect(r),h.start(c),h.stop(c+l.dur+.04),this.brownNoiseBuffer){const u=n.createBufferSource();u.buffer=this.brownNoiseBuffer;const f=n.createGain();f.gain.setValueAtTime(1e-4,c),f.gain.linearRampToValueAtTime(l.gain*.45,c+.012),f.gain.exponentialRampToValueAtTime(1e-4,c+l.dur),u.connect(f).connect(r),u.start(c,Math.random()*2.5,l.dur+.02)}}}playBreathCycle(t,e){if(!this.canPlaySfx()||!this.pinkNoiseBuffer)return;const n=this.ctx,i=this.sfxBus,o=n.currentTime,r=mt(.32,.22,e),a=r+.05,l=mt(.42,.28,e),c=n.createBufferSource();c.buffer=this.pinkNoiseBuffer;const h=n.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(920,o),h.frequency.linearRampToValueAtTime(1260,o+r),h.Q.setValueAtTime(2.8,o);const d=n.createGain();d.gain.setValueAtTime(1e-4,o),d.gain.linearRampToValueAtTime(t*.72,o+r*.45),d.gain.exponentialRampToValueAtTime(1e-4,o+r),c.connect(h).connect(d).connect(i),c.start(o,Math.random()*2.4,r+.02);const u=o+a,f=n.createBufferSource();f.buffer=this.pinkNoiseBuffer;const g=n.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(760,u),g.frequency.exponentialRampToValueAtTime(430,u+l),g.Q.setValueAtTime(2.2,u);const _=n.createGain();_.gain.setValueAtTime(1e-4,u),_.gain.linearRampToValueAtTime(t,u+l*.28),_.gain.exponentialRampToValueAtTime(1e-4,u+l),f.connect(g).connect(_).connect(i),f.start(u,Math.random()*2.4,l+.02)}}function og(){return new sg}const Gs=4,Ji={1:0,2:4,3:8},To={minX:-12,maxX:12,minZ:-10,maxZ:10},Qt={radius:.36,standHeight:1.75,standEyeHeight:1.6,crouchHeight:.96,crouchEyeHeight:.84,walkSpeed:3.3,sprintSpeed:5.5,crouchSpeed:1.75,gravity:22,maxStepUp:.65,maxStamina:100,staminaDrainPerSec:28,staminaRegenPerSec:17,staminaResumeThreshold:18,interactDistance:2.65,spawnPosition:{x:0,y:0,z:6.4},spawnYaw:Math.PI,spawnPitch:-.04},pe={radius:.42,height:2.18,eyeHeight:1.88,patrolSpeed:2.2,investigateSpeed:3.15,chaseSpeed:4.05,searchSpeed:2.55,visionRange:14.5,visionRangeFlashlightBonus:3.5,visionFovDeg:104,attackRange:1.75,attackWindupSec:.42,investigatePauseSec:3,searchDurationSec:5.5,doorOpenDistance:1.65,spawnProtectionSec:5},xn={walkStep:4.5,sprintStep:13.5,doorCreak:8.5,drawerSlide:6,itemDrop:17,pryCrate:19,breakerSwitch:20,cutChain:19,unlockDoor:10},cn={fuse:{id:"fuse",name:"保险丝",shortDesc:"装入 3F 配电箱以恢复电力",color:14261030},bolt_cutters:{id:"bolt_cutters",name:"断线钳",shortDesc:"剪断 1F 大门上的铁链挂锁",color:12073517},crowbar:{id:"crowbar",name:"撬棍",shortDesc:"撬开 2F 书房封死的木箱",color:6058634},exit_key:{id:"exit_key",name:"大门钥匙",shortDesc:"解开 1F 主大门锁芯",color:15124590}},ti=.06,fh=.14,rg=.16,ec=.02,nc=.98;function ka(s,t,e,n,i,o=Qt.maxStepUp){const r=t+o;let a=-1/0;for(let l=0;l<n.length;l++){const c=n[l];s>=c.minX-ti&&s<=c.maxX+ti&&e>=c.minZ-ti&&e<=c.maxZ+ti&&c.y<=r&&c.y>a&&(a=c.y)}for(let l=0;l<i.length;l++){const c=i[l];if(s>=c.minX-ti&&s<=c.maxX+ti&&e>=c.minZ-ti&&e<=c.maxZ+ti){const h=c.axis==="x"?s:e,d=c.endCoord-c.startCoord,u=Math.abs(d)>1e-6?_t((h-c.startCoord)/d,0,1):0,f=c.startY+u*(c.endY-c.startY);f<=r&&f>a&&(a=f)}}return a===-1/0?0:a}function Da(s,t,e,n,i=4){let o=s.x;const r=s.y;let a=s.z;const l=r+fh,c=r+e,h=t*t,d=t+rg,u=To.minX+d,f=To.maxX-d,g=To.minZ+d,_=To.maxZ-d,m=Math.max(1,i);for(let p=0;p<m;p++){for(let x=0;x<n.length;x++){const b=n[x];if(!b.enabled||b.maxY<=l||b.minY>=c)continue;const y=_t(o,b.minX,b.maxX),E=_t(a,b.minZ,b.maxZ),v=o-y,A=a-E,w=v*v+A*A;if(!(w>=h))if(w>1e-12){const S=Math.sqrt(w),M=t-S;o+=v/S*M,a+=A/S*M}else{const S=o-b.minX,M=b.maxX-o,P=a-b.minZ,D=b.maxZ-a;S<=M&&S<=P&&S<=D?o=b.minX-t:M<=P&&M<=D?o=b.maxX+t:P<=D?a=b.minZ-t:a=b.maxZ+t}}o=_t(o,u,f),a=_t(a,g,_)}return{x:o,y:r,z:a}}function ag(s,t,e,n){const i=s.y+fh,o=s.y+e,r=Math.max(.02,t-.02),a=r*r;for(let l=0;l<n.length;l++){const c=n[l];if(!c.enabled||c.maxY<=i||c.minY>=o)continue;const h=_t(s.x,c.minX,c.maxX),d=_t(s.z,c.minZ,c.maxZ),u=s.x-h,f=s.z-d;if(u*u+f*f<a)return!1}return!0}function zr(s,t,e){const n=t.x-s.x,i=t.y-s.y,o=t.z-s.z;if(n*n+i*i+o*o<1e-10)return!0;for(let r=0;r<e.length;r++){const a=e[r];if(!a.enabled||!a.blocksVision)continue;let l=ec,c=nc;if(Math.abs(n)<1e-9){if(s.x<a.minX||s.x>a.maxX)continue}else{const h=1/n;let d=(a.minX-s.x)*h,u=(a.maxX-s.x)*h;if(d>u){const f=d;d=u,u=f}if(d>l&&(l=d),u<c&&(c=u),l>c)continue}if(Math.abs(i)<1e-9){if(s.y<a.minY||s.y>a.maxY)continue}else{const h=1/i;let d=(a.minY-s.y)*h,u=(a.maxY-s.y)*h;if(d>u){const f=d;d=u,u=f}if(d>l&&(l=d),u<c&&(c=u),l>c)continue}if(Math.abs(o)<1e-9){if(s.z<a.minZ||s.z>a.maxZ)continue}else{const h=1/o;let d=(a.minZ-s.z)*h,u=(a.maxZ-s.z)*h;if(d>u){const f=d;d=u,u=f}if(d>l&&(l=d),u<c&&(c=u),l>c)continue}if(c>ec&&l<nc)return!1}return!0}function lg(s,t,e){if(!t)return null;for(let n=0;n<e.length;n++){const i=e[n];if(i.type!=="under_furniture"||!i.zone||Math.abs(s.y-i.anchorPos.y)>=1.2)continue;const{minX:o,maxX:r,minZ:a,maxZ:l}=i.zone;if(s.x>=o&&s.x<=r&&s.z>=a&&s.z<=l)return i}return null}const _i=70,cg=74.5,hg=66.5,dg=.018,ic=.006,sc=.002,oc=60,Fr=256,Eo=.0022,rc=1.3,ug=2.85,fg=1.95,Tn=Math.PI*.46,ac=.62,Ao=.35,pg=.45,mg=1.55,gg=1.85,_g=.05;function xg(){if(typeof document>"u")return null;const s=document.createElement("canvas");s.width=Fr,s.height=Fr;const t=s.getContext("2d");if(!t)return null;const e=Fr,n=e*.5,i=n-2;t.fillStyle="#000000",t.fillRect(0,0,e,e);const o=t.createRadialGradient(n,n,0,n,n,i);o.addColorStop(0,"rgb(255, 250, 238)"),o.addColorStop(.17,"rgb(255, 245, 224)"),o.addColorStop(.33,"rgb(226, 212, 188)"),o.addColorStop(.5,"rgb(154, 146, 134)"),o.addColorStop(.7,"rgb(88, 84, 80)"),o.addColorStop(.86,"rgb(36, 35, 34)"),o.addColorStop(.97,"rgb(0, 0, 0)"),o.addColorStop(1,"rgb(0, 0, 0)"),t.fillStyle=o,t.beginPath(),t.arc(n,n,i,0,Math.PI*2),t.fill(),t.save(),t.globalCompositeOperation="lighter";const r=t.createRadialGradient(n,n,0,n,n,i*.28);r.addColorStop(0,"rgba(255, 252, 244, 0.22)"),r.addColorStop(.55,"rgba(255, 246, 226, 0.08)"),r.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=r,t.beginPath(),t.arc(n,n,i*.28,0,Math.PI*2),t.fill();const a=t.createRadialGradient(n,n,i*.42,n,n,i*.66);a.addColorStop(0,"rgba(0, 0, 0, 0)"),a.addColorStop(.36,"rgba(255, 236, 200, 0.13)"),a.addColorStop(.54,"rgba(244, 236, 226, 0.09)"),a.addColorStop(.76,"rgba(196, 218, 255, 0.075)"),a.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=a,t.beginPath(),t.arc(n,n,i*.66,0,Math.PI*2),t.fill();const l=t.createRadialGradient(n,n,i*.72,n,n,i*.91);l.addColorStop(0,"rgba(0, 0, 0, 0)"),l.addColorStop(.45,"rgba(232, 224, 212, 0.085)"),l.addColorStop(.74,"rgba(186, 198, 216, 0.04)"),l.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=l,t.beginPath(),t.arc(n,n,i*.91,0,Math.PI*2),t.fill();for(let d=0;d<6;d++){const u=d/6*Math.PI*2+.35,f=n+Math.cos(u)*i*.34,g=n+Math.sin(u)*i*.34,_=t.createRadialGradient(f,g,2,f,g,i*.36);_.addColorStop(0,"rgba(255, 244, 226, 0.024)"),_.addColorStop(1,"rgba(0, 0, 0, 0)"),t.fillStyle=_,t.beginPath(),t.arc(f,g,i*.36,0,Math.PI*2),t.fill()}t.restore();const c=t.createRadialGradient(n,n,i*.88,n,n,n);c.addColorStop(0,"rgba(0, 0, 0, 0)"),c.addColorStop(.85,"rgba(0, 0, 0, 0.94)"),c.addColorStop(1,"rgba(0, 0, 0, 1)"),t.fillStyle=c,t.fillRect(0,0,e,e);const h=new Ys(s);return h.colorSpace=ze,h.wrapS=Qe,h.wrapT=Qe,h.minFilter=ei,h.magFilter=vn,h.needsUpdate=!0,h}class vg{camera;flashlight;nearFillLight;scene;domElement;callbacks;flashlightCookie;position={...Qt.spawnPosition};yaw=Qt.spawnYaw;pitch=Qt.spawnPitch;floor=1;velY=0;grounded=!0;currentEyeHeight=Qt.standEyeHeight;stepSmoothOffset=0;stamina=Qt.maxStamina;staminaExhausted=!1;crouchToggled=!1;isCrouching=!1;isSprinting=!1;isMoving=!1;flashlightOn=!0;sensitivity;isActive=!1;pointerLocked=!1;virtualMoveX=0;virtualMoveY=0;virtualSprint=!1;mouseDragLooking=!1;lastDragX=0;lastDragY=0;wardrobeSpot=null;wardrobeCenterYaw=0;wardrobeEyePos=null;wardrobeBlend=1;wardrobeStartCamPos=new U;underFurnitureSpot=null;bobPhase=0;bobOffsetY=0;bobOffsetX=0;breathTime=0;currentFov=_i;cameraRoll=0;flashlightLagYaw=0;flashlightLagPitch=0;flashlightHandBobX=0;flashlightHandBobY=0;stepDistAccum=0;deathCameraActive=!1;deathTargetPos=null;deathElapsed=0;cameraTrauma=0;downed=!1;keysDown=new Set;flashlightDir=new U(0,0,1);tempForward=new U;tempRight=new U;tempUp=new U;tempCamPos=new U;tempTargetPos=new U;handleKeyDown;handleKeyUp;handleMouseDown;handleMouseUp;handleMouseMove;handlePointerLockChange;handleWindowBlur;constructor(t){this.scene=t.scene,this.domElement=t.domElement,this.callbacks=t.callbacks??{},this.sensitivity=_t(t.sensitivity??1,.2,3);const e=typeof window<"u"&&window.innerHeight>0?window.innerWidth/window.innerHeight:16/9;this.camera=t.camera??new Ze(_i,e,.08,65),this.camera.rotation.order="YXZ",this.flashlight=new fu(16774628,oc,34,Math.PI/3.5,.38,1.15),this.flashlightCookie=xg(),this.flashlightCookie&&(this.flashlight.map=this.flashlightCookie),this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.bias=-4e-4,this.flashlight.shadow.normalBias=.02,this.flashlight.shadow.camera.near=.25,this.flashlight.shadow.camera.far=34,this.scene.add(this.flashlight),this.scene.add(this.flashlight.target),this.nearFillLight=new ns(14864564,6.5,12.5,1.35),this.nearFillLight.castShadow=!1,this.scene.add(this.nearFillLight),this.handleKeyDown=n=>{this.isActive&&(n.code==="ArrowUp"||n.code==="ArrowDown"||n.code==="ArrowLeft"||n.code==="ArrowRight"||n.code==="Space")&&n.preventDefault(),this.keysDown.add(n.code),!(!this.isActive||this.deathCameraActive||n.repeat)&&(n.code==="KeyC"?this.toggleCrouch():n.code==="KeyF"&&this.toggleFlashlight())},this.handleKeyUp=n=>{this.keysDown.delete(n.code)},this.handleMouseDown=n=>{!this.isActive||this.deathCameraActive||this.pointerLocked||n.button===0&&(this.mouseDragLooking=!0,this.lastDragX=n.clientX,this.lastDragY=n.clientY)},this.handleMouseUp=n=>{n.button===0&&(this.mouseDragLooking=!1)},this.handleMouseMove=n=>{if(!this.isActive||this.deathCameraActive)return;if(typeof document<"u"&&document.pointerLockElement===this.domElement){this.mouseDragLooking=!1;const h=_t(n.movementX,-120,120),d=_t(n.movementY,-120,120);this.applyLookDelta(-h*Eo*this.sensitivity,-d*Eo*this.sensitivity);return}if(!this.mouseDragLooking)return;if(n.isTrusted&&(n.buttons&1)===0){this.mouseDragLooking=!1;return}const o=n.clientX-this.lastDragX,r=n.clientY-this.lastDragY;this.lastDragX=n.clientX,this.lastDragY=n.clientY;const a=o!==0||r!==0,l=_t(a?o:n.movementX,-120,120),c=_t(a?r:n.movementY,-120,120);this.applyLookDelta(-l*Eo*rc*this.sensitivity,-c*Eo*rc*this.sensitivity)},this.handlePointerLockChange=()=>{const n=document.pointerLockElement===this.domElement;this.mouseDragLooking=!1,n!==this.pointerLocked&&(this.pointerLocked=n,n||this.keysDown.clear(),this.callbacks.onPointerLockChange?.(n))},this.handleWindowBlur=()=>{this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1},typeof window<"u"&&(window.addEventListener("keydown",this.handleKeyDown),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("mouseup",this.handleMouseUp),window.addEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.addEventListener=="function"&&this.domElement.addEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.addEventListener("mousemove",this.handleMouseMove),document.addEventListener("pointerlockchange",this.handlePointerLockChange)),this.reset()}reset(){this.position={...Qt.spawnPosition},this.yaw=Qt.spawnYaw,this.pitch=Qt.spawnPitch,this.floor=Ln(this.position.y),this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.stepSmoothOffset=0,this.stamina=Qt.maxStamina,this.staminaExhausted=!1,this.crouchToggled=!1,this.isCrouching=!1,this.isSprinting=!1,this.isMoving=!1,this.flashlightOn=!0,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.underFurnitureSpot=null,this.bobPhase=0,this.bobOffsetY=0,this.bobOffsetX=0,this.breathTime=0,this.currentFov=_i,this.cameraRoll=0,this.flashlightLagYaw=0,this.flashlightLagPitch=0,this.flashlightHandBobX=0,this.flashlightHandBobY=0,this.stepDistAccum=0,this.deathCameraActive=!1,this.deathTargetPos=null,this.deathElapsed=0,this.cameraTrauma=0,this.downed=!1,this.keysDown.clear(),this.camera.fov=_i,this.camera.rotation.z=0,this.camera.updateProjectionMatrix(),this.syncCameraAndLights(0,!0)}update(t,e,n){const i=_t(t,0,_g);if(n||(this.isActive&&(this.keysDown.clear(),this.isMoving=!1,this.isSprinting=!1),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1),this.isActive=n,this.deathCameraActive){this.updateDeathCamera(i);return}if(!n){this.cameraRoll=0,this.bobOffsetX=0,this.bobOffsetY=0,this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1);return}const o=(this.keysDown.has("ArrowLeft")?1:0)-(this.keysDown.has("ArrowRight")?1:0),r=(this.keysDown.has("ArrowUp")?1:0)-(this.keysDown.has("ArrowDown")?1:0);if(o!==0||r!==0){const j=_t(this.sensitivity,.5,2);this.applyLookDelta(o*ug*j*i,r*fg*j*i)}if(this.wardrobeSpot){this.isMoving=!1,this.isSprinting=!1,this.cameraRoll=0,this.regenerateStamina(i),this.wardrobeBlend=Math.min(1,this.wardrobeBlend+i*6.5),this.breathTime+=i*2.35;const j=1-Math.exp(-10*i);this.wardrobeBlend>=1?(this.bobOffsetY=mt(this.bobOffsetY,Math.sin(this.breathTime)*(ic*.75),j),this.bobOffsetX=mt(this.bobOffsetX,Math.cos(this.breathTime*.5)*(sc*.75),j)):(this.bobOffsetX=mt(this.bobOffsetX,0,j),this.bobOffsetY=mt(this.bobOffsetY,0,j)),this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1);return}const a=this.keysDown.has("ControlLeft")||this.keysDown.has("ControlRight");this.downed||this.crouchToggled||a?this.isCrouching=!0:this.isCrouching&&ag(this.position,Qt.radius,Qt.standHeight,e.colliders)&&(this.isCrouching=!1);const c=(this.keysDown.has("KeyW")?1:0)-(this.keysDown.has("KeyS")?1:0),h=(this.keysDown.has("KeyD")?1:0)-(this.keysDown.has("KeyA")?1:0);let d=c+this.virtualMoveY,u=h+this.virtualMoveX,f=Math.hypot(d,u);f>1&&(d/=f,u/=f,f=1);const g=f>.01,_=this.keysDown.has("ShiftLeft")||this.keysDown.has("ShiftRight")||this.virtualSprint,m=!this.downed&&g&&_&&!this.isCrouching&&!this.staminaExhausted&&this.stamina>0;this.isSprinting=m,this.isSprinting?(this.stamina=Math.max(0,this.stamina-Qt.staminaDrainPerSec*i),this.stamina<=0&&(this.staminaExhausted=!0,this.isSprinting=!1)):this.regenerateStamina(i);const p=this.downed?.85:this.isCrouching?Qt.crouchSpeed:this.isSprinting?Qt.sprintSpeed:Qt.walkSpeed,x=this.isCrouching?Qt.crouchHeight:Qt.standHeight;let b=0,y=0;if(g){const j=-Math.sin(this.yaw),B=-Math.cos(this.yaw),$=Math.cos(this.yaw),ot=-Math.sin(this.yaw);b=(j*d+$*u)*p*i,y=(B*d+ot*u)*p*i}const E=this.position.x,v=this.position.y,A=this.position.z,w=Math.hypot(b,y),S=Qt.radius*.45,M=Math.max(1,Math.ceil(w/S)),P=i/M,D=b/M,k=y/M;for(let j=0;j<M;j++){const B={x:this.position.x+D,y:this.position.y,z:this.position.z+k};let $=Da(B,Qt.radius,x,e.colliders);const ot=ka($.x,this.position.y,$.z,e.floorSlabs,e.slopes,Qt.maxStepUp);let ht=this.position.y;if(ot>=ht)ht=ot,this.velY=0,this.grounded=!0;else{const tt=ht-ot;this.grounded&&tt<=pg?(ht=ot,this.velY=0):(this.velY-=Qt.gravity*P,ht+=this.velY*P,ht<=ot?(ht=ot,this.velY=0,this.grounded=!0):this.grounded=!1)}ht<0&&(ht=0,this.velY=0,this.grounded=!0),Math.abs(ht-$.y)>.04&&($=Da({x:$.x,y:ht,z:$.z},Qt.radius,x,e.colliders)),this.position.x=$.x,this.position.y=ht,this.position.z=$.z}const z=this.position.y-v;z>.08&&z<=Qt.maxStepUp&&(this.stepSmoothOffset=_t(this.stepSmoothOffset-z,-.4,.4)),this.stepSmoothOffset=mt(this.stepSmoothOffset,0,1-Math.exp(-16*i)),this.floor=Ln(this.position.y);const F=this.downed?.54:this.isCrouching?Qt.crouchEyeHeight:Qt.standEyeHeight;this.currentEyeHeight=mt(this.currentEyeHeight,F,1-Math.exp(-14*i));const N=Math.hypot(this.position.x-E,this.position.z-A);if(this.isMoving=g&&N>.002,this.breathTime+=i*(this.stamina<35?2.85:2.15),this.isMoving&&this.grounded){const j=Math.max(p*i,1e-4),B=_t(N/j,.25,1),$=this.isCrouching?2.7:this.isSprinting?6.1:4.1,ot=(this.isCrouching?.013:this.isSprinting?.054:.032)*B,ht=(this.isCrouching?.009:this.isSprinting?.028:.018)*B;this.bobPhase=(this.bobPhase+$*i)%(Math.PI*2);const tt=(-Math.cos(this.bobPhase*2)*.88-Math.cos(this.bobPhase*4)*.12)*ot,lt=Math.sin(this.bobPhase)*ht,vt=1-Math.exp(-16*i);if(this.bobOffsetY=mt(this.bobOffsetY,tt,vt),this.bobOffsetX=mt(this.bobOffsetX,lt,vt),!this.isCrouching){this.stepDistAccum+=N;const ut=this.isSprinting?gg:mg;if(this.stepDistAccum>=ut){this.stepDistAccum-=ut,this.callbacks.onFootstep?.(this.isSprinting);const It={type:this.isSprinting?"footstep_sprint":"footstep_walk",position:{...this.position},floor:this.floor,radius:this.isSprinting?xn.sprintStep:xn.walkStep,timestamp:typeof performance<"u"?performance.now()/1e3:Date.now()/1e3};this.callbacks.onEmitSound?.(It)}}}else{const j=this.grounded?Math.sin(this.breathTime)*ic:0,B=this.grounded?Math.cos(this.breathTime*.5)*sc:0,$=1-Math.exp(-8.5*i);this.bobOffsetY=mt(this.bobOffsetY,j,$),this.bobOffsetX=mt(this.bobOffsetX,B,$),g||(this.stepDistAccum=Math.min(this.stepDistAccum,.4))}const G=this.isCrouching?.65:1,H=this.isMoving&&this.grounded&&Math.abs(u)>.01?-u*dg*G:0;this.cameraRoll=mt(this.cameraRoll,H,1-Math.exp(-10*i)),H===0&&Math.abs(this.cameraRoll)<1e-4&&(this.cameraRoll=0),this.underFurnitureSpot=lg(this.position,this.isCrouching,e.hideSpots),this.updateDynamicFov(i,!1),this.syncCameraAndLights(i,!1)}enterWardrobe(t){const e=t.type==="bed";this.wardrobeSpot=t,this.underFurnitureSpot=null,this.isCrouching=e,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.cameraRoll=0,this.bobOffsetX=0,this.bobOffsetY=0,this.velY=0;const n=(t.floor-1)*Gs,i=t.insidePos.y-n;e?(this.position={x:t.insidePos.x,y:n,z:t.insidePos.z},this.wardrobeEyePos={x:t.insidePos.x,y:i>=.12?t.insidePos.y:n+.26,z:t.insidePos.z}):i>=.7?(this.position={x:t.insidePos.x,y:n,z:t.insidePos.z},this.wardrobeEyePos={...t.insidePos}):(this.position={...t.insidePos},this.wardrobeEyePos={x:t.insidePos.x,y:t.insidePos.y+1.52,z:t.insidePos.z}),this.floor=t.floor,this.wardrobeCenterYaw=De(t.lookYaw),this.yaw=this.wardrobeCenterYaw,this.pitch=e?.04:0,this.wardrobeStartCamPos.copy(this.camera.position),this.wardrobeBlend=0,this.syncCameraAndLights(0,!0)}exitWardrobe(){if(!this.wardrobeSpot)return;const t=this.wardrobeSpot;this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1,this.position={...t.exitPos},this.floor=Ln(this.position.y),this.isCrouching=!1,this.crouchToggled=!1,this.cameraRoll=0,this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.syncCameraAndLights(0,!0)}forcePullOutOfHide(t){this.wardrobeSpot?(this.position={...this.wardrobeSpot.exitPos},this.wardrobeSpot=null,this.wardrobeEyePos=null,this.wardrobeBlend=1):this.underFurnitureSpot&&(this.position={...this.underFurnitureSpot.exitPos},this.underFurnitureSpot=null),this.isCrouching=!1,this.crouchToggled=!1,this.isSprinting=!1,this.isMoving=!1,this.cameraRoll=0,this.velY=0,this.grounded=!0,this.currentEyeHeight=Qt.standEyeHeight,this.floor=Ln(this.position.y),this.aimCameraAt(t),this.startDeathCamera(t)}startDeathCamera(t){this.deathCameraActive=!0,this.deathTargetPos={...t},this.deathElapsed=0,this.cameraTrauma=1,this.isMoving=!1,this.isSprinting=!1,this.cameraRoll=0,this.keysDown.clear(),this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1,this.mouseDragLooking=!1,this.flashlightOn=!0,this.aimCameraAt(t),this.syncCameraAndLights(0,!0)}updateDeathTarget(t){this.deathTargetPos={...t}}setDowned(t){this.downed!==t&&(this.downed=t,t?(this.wardrobeSpot&&this.exitWardrobe(),this.underFurnitureSpot=null,this.isCrouching=!0,this.crouchToggled=!1,this.isSprinting=!1,this.cameraTrauma=.65):(this.crouchToggled=!1,this.isCrouching=!1,this.stamina=Math.max(this.stamina,Qt.maxStamina*.6),this.staminaExhausted=!1))}isDowned(){return this.downed}toggleFlashlight(){this.setFlashlight(!this.flashlightOn)}setFlashlight(t){this.flashlightOn!==t&&(this.flashlightOn=t,this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.updateNearFillPosition(),this.updateFlashlightIntensity(1),this.callbacks.onFlashlightToggle?.(this.flashlightOn))}setVirtualMove(t,e){const n=Number.isFinite(t)?_t(t,-1,1):0,i=Number.isFinite(e)?_t(e,-1,1):0,o=Math.hypot(n,i);o>1?(this.virtualMoveX=n/o,this.virtualMoveY=i/o):(this.virtualMoveX=n,this.virtualMoveY=i)}setVirtualSprint(t){this.virtualSprint=!!t}toggleCrouch(){this.deathCameraActive||this.wardrobeSpot||(this.crouchToggled=!this.crouchToggled)}applyLookDelta(t,e){if(!this.isActive||this.deathCameraActive||!Number.isFinite(t)||!Number.isFinite(e))return;const n=this.yaw,i=this.pitch;if(this.wardrobeSpot){const a=this.wardrobeSpot.type==="bed",l=a?.85:ac,c=a?-.14:-Ao,h=a?.28:Ao,d=_t(De(this.yaw+t-this.wardrobeCenterYaw),-l,l);this.yaw=De(this.wardrobeCenterYaw+d),this.pitch=_t(this.pitch+e,c,h)}else this.yaw=De(this.yaw+t),this.pitch=_t(this.pitch+e,-Tn,Tn);const o=De(this.yaw-n),r=this.pitch-i;this.flashlightLagYaw=_t(this.flashlightLagYaw+o*.16,-.045,.045),this.flashlightLagPitch=_t(this.flashlightLagPitch-r*.16,-.04,.04)}setSensitivity(t){this.sensitivity=_t(t,.2,3)}getSensitivity(){return this.sensitivity}setYawPitch(t,e){if(this.wardrobeSpot){const n=this.wardrobeSpot.type==="bed",i=n?.85:ac,o=n?-.14:-Ao,r=n?.28:Ao,a=_t(De(t-this.wardrobeCenterYaw),-i,i);this.yaw=De(this.wardrobeCenterYaw+a),this.pitch=_t(e,o,r)}else this.yaw=De(t),this.pitch=_t(e,-Tn,Tn);this.syncCameraAndLights(0,!0)}setPositionForTest(t){this.wardrobeSpot=null,this.wardrobeEyePos=null,this.underFurnitureSpot=null,this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.velY=0,this.grounded=!0,this.floor=Ln(this.position.y),this.bobOffsetX=0,this.bobOffsetY=0,this.breathTime=0,this.cameraRoll=0,this.stepSmoothOffset=0,this.updateDynamicFov(0,!0),this.syncCameraAndLights(0,!0)}resize(t,e){t<=0||e<=0||(this.camera.aspect=t/e,this.camera.updateProjectionMatrix())}requestPointerLock(){if(typeof this.domElement.requestPointerLock=="function")try{const t=this.domElement.requestPointerLock();t&&typeof t.catch=="function"&&t.catch(()=>{})}catch{}}exitPointerLock(){typeof document<"u"&&document.pointerLockElement===this.domElement&&typeof document.exitPointerLock=="function"&&document.exitPointerLock()}isPointerLocked(){return this.pointerLocked}getSnapshot(){const t=this.computeEyePosition(),e=this.wardrobeSpot?this.wardrobeSpot.id:this.underFurnitureSpot?this.underFurnitureSpot.id:null,n=this.wardrobeSpot?this.wardrobeSpot.type==="bed"?"bed":"wardrobe":this.underFurnitureSpot?"under_furniture":null;return{position:{...this.position},eyePosition:t,yaw:this.yaw,pitch:this.pitch,floor:this.floor,isCrouching:this.isCrouching,isSprinting:this.isSprinting,isMoving:this.isMoving,flashlightOn:this.flashlightOn,stamina:this.stamina,maxStamina:Qt.maxStamina,hidingSpotId:e,hidingType:n}}dispose(){typeof window<"u"&&(window.removeEventListener("keydown",this.handleKeyDown),window.removeEventListener("keyup",this.handleKeyUp),window.removeEventListener("mouseup",this.handleMouseUp),window.removeEventListener("blur",this.handleWindowBlur)),typeof this.domElement?.removeEventListener=="function"&&this.domElement.removeEventListener("mousedown",this.handleMouseDown),typeof document<"u"&&(document.removeEventListener("mousemove",this.handleMouseMove),document.removeEventListener("pointerlockchange",this.handlePointerLockChange)),this.scene.remove(this.flashlight),this.scene.remove(this.flashlight.target),this.scene.remove(this.nearFillLight),this.flashlight.dispose(),this.flashlightCookie&&this.flashlightCookie.dispose(),this.nearFillLight.dispose(),this.keysDown.clear(),this.mouseDragLooking=!1,this.virtualMoveX=0,this.virtualMoveY=0,this.virtualSprint=!1}updateDynamicFov(t,e){const n=this.isActive?this.wardrobeSpot||this.underFurnitureSpot||this.isCrouching?hg:this.isSprinting?cg:_i:_i;if(e||t<=0)this.currentFov=n;else{const i=1-Math.exp(-8.5*t);this.currentFov=mt(this.currentFov,n,i)}Math.abs(this.camera.fov-this.currentFov)>.02&&(this.camera.fov=this.currentFov,this.camera.updateProjectionMatrix())}regenerateStamina(t){this.stamina<Qt.maxStamina&&(this.stamina=Math.min(Qt.maxStamina,this.stamina+Qt.staminaRegenPerSec*t)),this.staminaExhausted&&this.stamina>=Qt.staminaResumeThreshold&&(this.staminaExhausted=!1)}computeEyePosition(){return this.wardrobeSpot&&this.wardrobeEyePos?{...this.wardrobeEyePos}:{x:this.position.x,y:this.position.y+this.currentEyeHeight+this.stepSmoothOffset,z:this.position.z}}aimCameraAt(t){const e=this.computeEyePosition(),n=t.x-e.x,i=t.y-e.y,o=t.z-e.z,r=Math.hypot(n,o);this.yaw=Math.atan2(-n,-o),this.pitch=_t(Math.atan2(i,Math.max(r,.001)),-Tn,Tn)}updateDeathCamera(t){if(this.deathElapsed+=t,this.cameraTrauma=Math.max(.25,this.cameraTrauma-t*.65),this.deathTargetPos){const h=this.computeEyePosition(),d=this.deathTargetPos.x-h.x,u=this.deathTargetPos.y-h.y,f=this.deathTargetPos.z-h.z,g=Math.hypot(d,f),_=Math.atan2(-d,-f),m=_t(Math.atan2(u,Math.max(g,.001)),-Tn,Tn),p=1-Math.exp(-20*t);this.yaw=De(this.yaw+De(_-this.yaw)*p),this.pitch=mt(this.pitch,m,p)}const e=this.deathElapsed,n=this.cameraTrauma*this.cameraTrauma,i=(Math.sin(e*63)*.045+Math.cos(e*41)*.025)*n,o=(Math.cos(e*57)*.04+Math.sin(e*37)*.02)*n,r=Math.sin(e*49)*.16*n,a=mt(_i,56,_t(e/.35,0,1));Math.abs(this.camera.fov-a)>.05&&(this.camera.fov=a,this.camera.updateProjectionMatrix());const l=this.computeEyePosition();this.camera.position.set(l.x+Math.sin(e*71)*.04*n,l.y+Math.cos(e*67)*.04*n,l.z+Math.sin(e*53)*.04*n),this.camera.rotation.set(_t(this.pitch+o,-Tn,Tn),this.yaw+i,r,"YXZ");const c=.78+.28*Math.sin(e*85);this.syncFlashlightTransform(t,!0,c)}syncCameraAndLights(t,e){const n=this.computeEyePosition();if(this.wardrobeSpot&&this.wardrobeEyePos&&this.wardrobeBlend<1){const o=1-Math.pow(1-this.wardrobeBlend,3);this.tempCamPos.set(mt(this.wardrobeStartCamPos.x,n.x,o),mt(this.wardrobeStartCamPos.y,n.y,o),mt(this.wardrobeStartCamPos.z,n.z,o)),this.camera.position.copy(this.tempCamPos)}else{const o=Math.cos(this.yaw),r=-Math.sin(this.yaw);this.camera.position.set(n.x+o*this.bobOffsetX,n.y+this.bobOffsetY,n.z+r*this.bobOffsetX)}const i=this.isActive&&!this.wardrobeSpot?this.cameraRoll:0;this.camera.rotation.set(this.pitch,this.yaw,i,"YXZ"),this.syncFlashlightTransform(t,e,1)}syncFlashlightTransform(t,e,n){if(this.camera.updateMatrixWorld(),this.tempForward.set(0,0,-1).applyQuaternion(this.camera.quaternion).normalize(),this.tempRight.set(1,0,0).applyQuaternion(this.camera.quaternion).normalize(),this.tempUp.set(0,1,0).applyQuaternion(this.camera.quaternion).normalize(),e||t<=0)this.flashlightDir.copy(this.tempForward),this.flashlightLagYaw=0,this.flashlightLagPitch=0,this.flashlightHandBobX=0,this.flashlightHandBobY=0;else{const i=Math.exp(-11*t);this.flashlightLagYaw*=i,this.flashlightLagPitch*=i;const o=1-Math.exp(-12*t),r=this.bobOffsetX*.42,a=this.bobOffsetY*.55;this.flashlightHandBobX=mt(this.flashlightHandBobX,r,o),this.flashlightHandBobY=mt(this.flashlightHandBobY,a,o);const l=1-Math.exp(-14.5*t);this.flashlightDir.lerp(this.tempForward,l).addScaledVector(this.tempRight,_t(-this.flashlightLagYaw*.14,-.08,.08)).addScaledVector(this.tempUp,_t(this.flashlightLagPitch*.12,-.06,.06)).normalize()}this.flashlight.position.copy(this.camera.position).addScaledVector(this.tempRight,.1+this.flashlightHandBobX).addScaledVector(this.tempUp,-.1+this.flashlightHandBobY).addScaledVector(this.tempForward,.03),this.tempTargetPos.copy(this.flashlight.position).addScaledVector(this.flashlightDir,8),this.flashlight.target.position.copy(this.tempTargetPos),this.flashlight.target.updateMatrixWorld(),this.updateNearFillPosition(),this.updateFlashlightIntensity(n)}updateNearFillPosition(){this.flashlightOn?this.nearFillLight.position.copy(this.camera.position).addScaledVector(this.tempForward,.45):this.nearFillLight.position.copy(this.camera.position)}updateFlashlightIntensity(t){this.flashlightOn?(this.flashlight.visible=!0,this.flashlight.intensity=oc*t,this.nearFillLight.color.setHex(14864564),this.nearFillLight.intensity=5.2*t,this.nearFillLight.distance=12.5,this.nearFillLight.decay=1.35):(this.flashlight.visible=!1,this.flashlight.intensity=0,this.nearFillLight.color.setHex(6585512),this.nearFillLight.intensity=2.6,this.nearFillLight.distance=9.5,this.nearFillLight.decay=1.45)}}function yg(){const s=document.createElement("canvas");s.width=64,s.height=128;const t=s.getContext("2d");if(t){const n=t.createLinearGradient(0,0,0,128);n.addColorStop(0,"rgba(255, 240, 206, 0.36)"),n.addColorStop(.38,"rgba(255, 224, 174, 0.14)"),n.addColorStop(1,"rgba(255, 210, 150, 0.0)"),t.fillStyle=n,t.fillRect(0,0,64,128)}const e=new Ys(s);return e.colorSpace=ze,e.needsUpdate=!0,e}class bg{mesh;bodyPivot;headGroup;leftArmPivot;rightArmPivot;leftLegPivot;rightLegPivot;flashlightBeam;flashlightLensMat;flashlightGlow;downedRing;downedRingMat;nameplateCanvas;nameplateCtx;nameplateTex;nameplateSprite;lastNameplateKey="";geometries=[];materials=[];textures=[];peerId=null;displayName="队友";active=!1;hasReceivedPose=!1;currentPos={x:.65,y:0,z:5.5};targetPos={x:.65,y:0,z:5.5};currentYaw=Math.PI;targetYaw=Math.PI;currentPitch=0;targetPitch=0;currentFloor=1;isCrouching=!1;isSprinting=!1;isMoving=!1;flashlightOn=!0;hidingSpotId=null;hidingType=null;isDowned=!1;bleedoutRemaining=45;speaking=!1;crouchBlend=0;downedBlend=0;walkPhase=0;pulseTime=0;constructor(){this.mesh=new Vt,this.mesh.name="remote_teammate",this.mesh.visible=!1;const t=this.trackMat(new Lt({color:2439236,roughness:.91,metalness:.04})),e=this.trackMat(new Lt({color:1713711,roughness:.92,metalness:.06})),n=this.trackMat(new Lt({color:11104045,emissive:new $t(2035972),emissiveIntensity:.2,roughness:.94,metalness:.02})),i=this.trackMat(new Lt({color:2040360,roughness:.92,metalness:.04})),o=this.trackMat(new Lt({color:2365200,roughness:.76,metalness:.1})),r=this.trackMat(new Lt({color:11108970,roughness:.84,metalness:.02})),a=this.trackMat(new Lt({color:1774866,roughness:.88,metalness:.05})),l=this.trackMat(new Lt({color:4073495,roughness:.72,metalness:.14})),c=this.trackMat(new Lt({color:11897146,roughness:.36,metalness:.82}));this.bodyPivot=new Vt,this.mesh.add(this.bodyPivot);const h=this.trackGeo(new qt(.088,.072,.72,10)),d=this.trackGeo(new Ht(.14,.13,.24)),u=$=>{const ot=new Vt;ot.position.set($*.13,.84,0);const ht=new st(h,i);ht.position.y=-.36,ht.receiveShadow=!0,ot.add(ht);const tt=new st(d,o);return tt.position.set(0,-.76,-.035),ot.add(tt),ot};this.leftLegPivot=u(-1),this.rightLegPivot=u(1),this.bodyPivot.add(this.leftLegPivot,this.rightLegPivot);const f=new st(this.trackGeo(new qt(.21,.24,.64,12)),t);f.position.y=1.14,f.scale.set(1.06,1,.76),f.receiveShadow=!0,this.bodyPivot.add(f);const g=new st(this.trackGeo(new qt(.23,.27,.26,12)),e);g.position.y=.76,g.scale.set(1.05,1,.78),this.bodyPivot.add(g);const _=new st(this.trackGeo(new qt(.228,.228,.065,12)),l);_.position.y=.91,_.scale.set(1.06,1,.78),this.bodyPivot.add(_);const m=new st(this.trackGeo(new Ht(.055,.68,.34)),l);m.position.set(0,1.14,0),m.rotation.z=.44,this.bodyPivot.add(m);const p=new st(this.trackGeo(new kn(.145,.048,8,16)),n);p.rotation.x=Math.PI*.5,p.position.y=1.44,this.bodyPivot.add(p);const x=new st(this.trackGeo(new Ht(.09,.28,.04)),n);x.position.set(-.08,1.29,-.17),x.rotation.z=.12,this.bodyPivot.add(x),this.headGroup=new Vt,this.headGroup.position.set(0,1.59,0),this.bodyPivot.add(this.headGroup);const b=new st(this.trackGeo(new me(.145,14,12)),r);b.scale.set(.92,1.06,.96),this.headGroup.add(b);const y=new st(this.trackGeo(new me(.152,14,10,0,Math.PI*2,0,Math.PI*.58)),a);y.position.y=.015,y.rotation.x=.2,this.headGroup.add(y);const E=this.trackGeo(new me(.016,6,6));for(const $ of[-1,1]){const ot=new st(E,a);ot.position.set($*.046,.015,-.126),this.headGroup.add(ot)}const v=this.trackGeo(new me(.072,10,8)),A=this.trackGeo(new qt(.06,.05,.54,10)),w=this.trackGeo(new me(.048,8,8));this.leftArmPivot=new Vt,this.leftArmPivot.position.set(-.26,1.38,0);const S=new st(v,t),M=new st(A,t);M.position.y=-.26;const P=new st(w,r);P.position.y=-.54,this.leftArmPivot.add(S,M,P),this.bodyPivot.add(this.leftArmPivot),this.rightArmPivot=new Vt,this.rightArmPivot.position.set(.26,1.38,0);const D=new st(v,t),k=new st(A,t);k.position.y=-.22,k.rotation.x=.72,k.position.z=-.14;const z=new st(w,r);z.position.set(0,-.36,-.36),this.rightArmPivot.add(D,k,z);const F=new st(this.trackGeo(new qt(.026,.022,.22,10)),c);F.rotation.x=Math.PI*.5,F.position.set(0,-.36,-.45),this.rightArmPivot.add(F),this.flashlightLensMat=this.trackMat(new Lt({color:16774358,emissive:new $t(16769448),emissiveIntensity:2,roughness:.2}));const N=new st(this.trackGeo(new qa(.026,10)),this.flashlightLensMat);N.rotation.y=Math.PI,N.position.set(0,-.36,-.562),this.rightArmPivot.add(N);const G=yg();this.textures.push(G);const H=this.trackMat(new Us({map:G,transparent:!0,opacity:.42,blending:Fs,depthWrite:!1,side:He})),j=this.trackGeo(new hs(.76,3.6,16,1,!0));j.translate(0,-1.8,0),j.rotateX(Math.PI*.5),this.flashlightBeam=new st(j,H),this.flashlightBeam.position.set(0,-.36,-.57),this.rightArmPivot.add(this.flashlightBeam),this.flashlightGlow=new ns(16770232,1.85,6.2,1.7),this.flashlightGlow.castShadow=!1,this.flashlightGlow.position.set(0,-.34,-1.55),this.rightArmPivot.add(this.flashlightGlow),this.bodyPivot.add(this.rightArmPivot),this.downedRingMat=this.trackMat(new Us({color:14233659,transparent:!0,opacity:.78,side:He,depthWrite:!1})),this.downedRing=new st(this.trackGeo(new $a(.46,.62,24)),this.downedRingMat),this.downedRing.rotation.x=-Math.PI*.5,this.downedRing.position.y=.04,this.downedRing.visible=!1,this.mesh.add(this.downedRing),this.nameplateCanvas=document.createElement("canvas"),this.nameplateCanvas.width=320,this.nameplateCanvas.height=84,this.nameplateCtx=this.nameplateCanvas.getContext("2d"),this.nameplateTex=new Ys(this.nameplateCanvas),this.nameplateTex.colorSpace=ze,this.textures.push(this.nameplateTex);const B=this.trackMat(new Ha({map:this.nameplateTex,transparent:!0,depthTest:!0,depthWrite:!1}));this.nameplateSprite=new Zc(B),this.nameplateSprite.scale.set(.92,.24,1),this.nameplateSprite.position.set(0,1.98,0),this.mesh.add(this.nameplateSprite),this.redrawNameplate()}setActive(t,e=null,n="队友"){this.active=t,this.peerId=e,this.displayName=n||"队友",this.mesh.visible=t,t?this.redrawNameplate():(this.hasReceivedPose=!1,this.isDowned=!1,this.speaking=!1,this.hidingSpotId=null,this.hidingType=null,this.downedRing.visible=!1,this.flashlightGlow.intensity=0)}setSpawnPosition(t,e){this.currentPos={...t},this.targetPos={...t},this.currentYaw=e,this.targetYaw=e,this.currentPitch=0,this.targetPitch=0,this.currentFloor=1,this.isDowned=!1,this.bleedoutRemaining=45,this.hidingSpotId=null,this.hidingType=null,this.mesh.position.set(t.x,t.y,t.z),this.mesh.rotation.y=e,this.hasReceivedPose=!0,this.redrawNameplate()}applyNetworkPose(t){if(!this.active)return;const e=Math.hypot(t.position.x-this.currentPos.x,t.position.y-this.currentPos.y,t.position.z-this.currentPos.z);(!this.hasReceivedPose||e>2.2)&&(this.currentPos={...t.position},this.currentYaw=t.yaw,this.currentPitch=t.pitch,this.mesh.position.set(this.currentPos.x,this.currentPos.y,this.currentPos.z),this.mesh.rotation.y=this.currentYaw,this.hasReceivedPose=!0),this.targetPos={...t.position},this.targetYaw=t.yaw,this.targetPitch=t.pitch,this.currentFloor=t.floor,this.isCrouching=t.isCrouching,this.isSprinting=t.isSprinting,this.isMoving=t.isMoving,this.flashlightOn=t.flashlightOn,this.hidingSpotId=t.hidingSpotId,this.hidingType=t.hidingType,this.isDowned=t.isDowned,this.bleedoutRemaining=t.bleedoutRemaining,this.speaking=t.speaking}setDownedState(t,e){this.isDowned=t,this.bleedoutRemaining=e,this.redrawNameplate()}setSpeaking(t){this.speaking!==t&&(this.speaking=t,this.redrawNameplate())}getPosition(){return{...this.currentPos}}getFloor(){return this.currentFloor}isActive(){return this.active}getIsDowned(){return this.isDowned}getBleedoutRemaining(){return this.bleedoutRemaining}getPlayerSnapshot(){const t=this.isDowned?.55:this.isCrouching?Qt.crouchEyeHeight:Qt.standEyeHeight;return{position:{...this.currentPos},eyePosition:{x:this.currentPos.x,y:this.currentPos.y+t,z:this.currentPos.z},yaw:this.currentYaw,pitch:this.currentPitch,floor:this.currentFloor,isCrouching:this.isCrouching||this.isDowned,isSprinting:this.isSprinting&&!this.isDowned,isMoving:this.isMoving,flashlightOn:this.flashlightOn&&!this.isDowned,stamina:100,maxStamina:100,hidingSpotId:this.hidingSpotId,hidingType:this.hidingType}}update(t){if(!this.active)return;const e=_t(t,0,.5);this.pulseTime+=e;const n=1-Math.exp(-15*e),i=this.currentPos.x,o=this.currentPos.z;this.currentPos.x=mt(this.currentPos.x,this.targetPos.x,n),this.currentPos.y=mt(this.currentPos.y,this.targetPos.y,n),this.currentPos.z=mt(this.currentPos.z,this.targetPos.z,n),this.currentYaw=uh(this.currentYaw,this.targetYaw,1-Math.exp(-16*e)),this.currentPitch=mt(this.currentPitch,this.targetPitch,1-Math.exp(-16*e));const r=Math.hypot(this.currentPos.x-i,this.currentPos.z-o)/Math.max(e,.001),a=this.isMoving||r>.18;if(this.mesh.position.set(this.currentPos.x,this.currentPos.y,this.currentPos.z),this.mesh.rotation.y=this.currentYaw,this.crouchBlend=mt(this.crouchBlend,this.isCrouching?1:0,1-Math.exp(-10*e)),this.downedBlend=mt(this.downedBlend,this.isDowned?1:0,1-Math.exp(-9*e)),a&&!this.isDowned){const _=this.isSprinting?10.5:this.isCrouching?5.8:7.4;this.walkPhase+=e*_}const l=a&&!this.isDowned?Math.sin(this.walkPhase):0,c=this.isSprinting?.56:this.isCrouching?.28:.42,h=this.hidingType==="wardrobe"||this.hidingType==="bed";this.bodyPivot.visible=!h;const d=this.crouchBlend*.32,u=this.downedBlend*.62,f=a&&!this.isDowned?Math.abs(Math.cos(this.walkPhase))*.032:Math.sin(this.pulseTime*2.1)*.01;this.bodyPivot.position.y=-Math.max(d,u)+f,this.bodyPivot.rotation.x=this.downedBlend*.68,this.leftLegPivot.rotation.x=this.isDowned?-1.1:l*c,this.rightLegPivot.rotation.x=this.isDowned?-.9:-l*c,this.leftArmPivot.rotation.x=this.isDowned?-.6:-l*c*.65,this.rightArmPivot.rotation.x=this.isDowned?-.4:_t(this.currentPitch*.85,-.75,.75)+l*.06,this.headGroup.rotation.x=_t(this.currentPitch*.65,-.5,.5);const g=this.flashlightOn&&!this.isDowned&&!h;if(this.flashlightBeam.visible=g,this.flashlightGlow.intensity=g?1.85:0,this.flashlightLensMat.emissiveIntensity=g?2.1:.05,this.downedRing.visible=this.isDowned,this.isDowned){const _=.5+.5*Math.sin(this.pulseTime*5.2),m=.92+_*.24;this.downedRing.scale.set(m,m,1),this.downedRingMat.opacity=.48+_*.44}this.nameplateSprite.position.y=this.isDowned?1.18:h?1.5:mt(2.04,1.52,this.crouchBlend),this.redrawNameplate()}dispose(){for(const t of this.geometries)t.dispose();for(const t of this.materials)t.dispose();for(const t of this.textures)t.dispose()}redrawNameplate(){const t=Math.max(0,Math.ceil(this.bleedoutRemaining)),e=`${this.displayName}|${this.isDowned?`D${t}`:"A"}|${this.speaking?"S":"Q"}|${this.hidingType??"N"}`;if(e===this.lastNameplateKey)return;this.lastNameplateKey=e;const n=this.nameplateCtx;if(!n)return;const i=this.nameplateCanvas.width,o=this.nameplateCanvas.height;n.clearRect(0,0,i,o);const r=this.isDowned?"rgba(130, 18, 28, 0.88)":this.speaking?"rgba(20, 62, 48, 0.86)":"rgba(16, 18, 24, 0.76)",a=this.isDowned?"#ff6b78":this.speaking?"#5eead4":"rgba(232, 198, 134, 0.55)",l=16;if(n.beginPath(),n.roundRect(10,10,i-20,o-20,l),n.fillStyle=r,n.fill(),n.lineWidth=2.5,n.strokeStyle=a,n.stroke(),n.textAlign="center",n.textBaseline="middle",this.isDowned)n.font="700 22px system-ui, -apple-system, sans-serif",n.fillStyle="#ffe5e7",n.fillText(`倒地呼救 ${t}s · [E] 救援`,i*.5,o*.5);else{const c=this.speaking?"🎙 ":this.hidingType?"👁 躲藏 · ":"";n.font="600 24px system-ui, -apple-system, sans-serif",n.fillStyle=this.speaking?"#ccfbf1":"#f4ead7",n.fillText(`${c}${this.displayName}`,i*.5,o*.5)}this.nameplateTex.needsUpdate=!0}trackGeo(t){return this.geometries.push(t),t}trackMat(t){return this.materials.push(t),t}}const Mg=1.8,Sg=1.4;function Or(s,t){const e=s.x-t.x,n=(s.y-t.y)*Sg,i=s.z-t.z;return Math.hypot(e,n,i)}function Es(s,t,e=!0){if(t.length===0)throw new Error("findNearestWaypoint: waypoints array must not be empty");let n=null,i=1/0,o=t[0],r=1/0;for(let a=0;a<t.length;a++){const l=t[a],c=Ae(s,l);c<r&&(r=c,o=l),e&&Math.abs(l.y-s.y)<Mg&&c<i&&(i=c,n=l)}return e&&n!==null?n:o}function Co(s,t,e){const n=new Map;for(let d=0;d<e.length;d++)n.set(e[d].id,e[d]);const i=n.get(s),o=n.get(t);if(!i||!o)return[];if(s===t)return[i];const r=new Set([s]),a=new Set,l=new Map,c=new Map([[s,0]]),h=new Map([[s,Or(i,o)]]);for(;r.size>0;){let d=null,u=1/0;for(const _ of r){const m=h.get(_)??1/0;m<u&&(u=m,d=_)}if(d===null)break;if(d===t){const _=[];let m=d;for(;m!==void 0;){const p=n.get(m);if(!p)break;_.push(p),m=l.get(m)}return _.reverse(),_}r.delete(d),a.add(d);const f=n.get(d);if(!f)continue;const g=c.get(d)??1/0;for(let _=0;_<f.neighbors.length;_++){const m=f.neighbors[_];if(a.has(m))continue;const p=n.get(m);if(!p)continue;const x=g+Or(f,p),b=c.get(m)??1/0;x<b&&(l.set(m,d),c.set(m,x),h.set(m,x+Or(p,o)),r.add(m))}}return[]}function lc(s){if(s.length<2)return 0;let t=0;for(let e=1;e<s.length;e++)t+=Ae(s[e-1],s[e]);return t}const wg=18,Tg=4,Eg=.38,Ag=.35,Cg=3.2,Pg=.85,cc=.05;function As(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function En(s){if(typeof document>"u")return null;const t=document.createElement("canvas");t.width=s,t.height=s;const e=t.getContext("2d");return e?[t,e]:null}function An(s,t,e,n){const i=new Ys(s);return i.colorSpace=t?ze:Rn,i.wrapS=e?Si:Qe,i.wrapT=e?Si:Qe,i.anisotropy=4,i.needsUpdate=!0,n.push(i),i}function Rg(){const s=[];if(typeof document>"u")return{coatMap:null,coatBumpMap:null,faceMap:null,faceBumpMap:null,bladeMap:null,bladeBumpMap:null,bladeRoughnessMap:null,leatherMap:null,leatherBumpMap:null,woodMap:null,textures:s};let t=null,e=null;const n=En(256),i=En(256);if(n&&i){const[E,v]=n,[A,w]=i,S=As(1470218407),M=v.createLinearGradient(0,0,0,256);M.addColorStop(0,"#2c3038"),M.addColorStop(.62,"#24272e"),M.addColorStop(1,"#181a1f"),v.fillStyle=M,v.fillRect(0,0,256,256),w.fillStyle="#808080",w.fillRect(0,0,256,256);for(let D=0;D<256;D+=2){const k=Math.sin(D/256*Math.PI*10)*.55+Math.sin(D/256*Math.PI*22+1.1)*.45,z=Math.round(k*10);z>0?v.fillStyle=`rgba(180, 190, 210, ${(z*.0045).toFixed(3)})`:v.fillStyle=`rgba(5, 6, 9, ${(-z*.008).toFixed(3)})`,v.fillRect(D,0,2,256);const F=_t(Math.round(128+k*18),90,170);w.fillStyle=`rgb(${F},${F},${F})`,w.fillRect(D,0,2,256)}for(let D=0;D<256;D+=2)for(let k=0;k<256;k+=2){const z=(k+D&4)===0?1:-1,F=(S()-.5)*14,N=z*6+F;N>0?(v.fillStyle=`rgba(155, 162, 178, ${(N*.0065).toFixed(3)})`,v.fillRect(k,D,2,2)):(v.fillStyle=`rgba(8, 9, 12, ${(-N*.009).toFixed(3)})`,v.fillRect(k,D,2,2));const G=_t(Math.round(128+z*14+F*.8),70,190);w.fillStyle=`rgba(${G},${G},${G},0.45)`,w.fillRect(k,D,2,2)}const P=[28,92,164,228];for(const D of P){v.fillStyle="rgba(10, 11, 14, 0.72)",v.fillRect(D-1,0,3,256),w.fillStyle="rgb(44, 44, 44)",w.fillRect(D-1,0,3,256);for(let k=4;k<252;k+=6)v.fillStyle="rgba(116, 120, 130, 0.52)",v.fillRect(D-4,k,1,3),v.fillRect(D+4,k,1,3),w.fillStyle="rgb(198, 198, 198)",w.fillRect(D-4,k,1,3),w.fillRect(D+4,k,1,3)}for(let D=0;D<42;D++){const k=S()*256,z=D<28?140+S()*116:S()*256,F=12+S()*34,N=v.createRadialGradient(k,z,F*.1,k,z,F),H=S()>.45?"24, 19, 15":"30, 34, 28";N.addColorStop(0,`rgba(${H}, ${(.22+S()*.28).toFixed(3)})`),N.addColorStop(1,`rgba(${H}, 0)`),v.fillStyle=N,v.beginPath(),v.arc(k,z,F,0,Math.PI*2),v.fill()}for(let D=0;D<36;D++){const k=S()*256,z=164+S()*90,F=3+S()*14,N=4+S()*22,G=v.createRadialGradient(k,z,F*.15,k,z,Math.max(F,N)),H=S()>.65;if(G.addColorStop(0,H?"rgba(98, 15, 14, 0.82)":"rgba(54, 9, 10, 0.85)"),G.addColorStop(.55,"rgba(42, 7, 8, 0.48)"),G.addColorStop(1,"rgba(26, 4, 5, 0)"),v.fillStyle=G,v.save(),v.translate(k,z),v.scale(1,N/F),v.beginPath(),v.arc(0,0,F,0,Math.PI*2),v.fill(),v.restore(),w.fillStyle="rgba(176, 176, 176, 0.32)",w.beginPath(),w.ellipse(k,z,F*.6,N*.55,0,0,Math.PI*2),w.fill(),S()>.4){const j=k+(S()-.5)*26,B=z-8-S()*24,$=1+S()*2.6;v.fillStyle="rgba(72, 11, 11, 0.78)",v.beginPath(),v.arc(j,B,$,0,Math.PI*2),v.fill()}}v.fillStyle="rgba(12, 10, 10, 0.68)",v.fillRect(0,246,256,10);for(let D=0;D<256;D+=3){const k=4+Math.floor(S()*14);v.fillStyle=S()>.5?"rgba(74, 72, 68, 0.35)":"rgba(15, 13, 14, 0.6)",v.fillRect(D,256-k,2,k),w.fillStyle=S()>.5?"rgb(168,168,168)":"rgb(64,64,64)",w.fillRect(D,256-k,2,k)}t=An(E,!0,!0,s),e=An(A,!1,!0,s)}let o=null,r=null;const a=En(256),l=En(256);if(a&&l){const[E,v]=a,[A,w]=l,S=As(4199455249);v.fillStyle="#7e766b",v.fillRect(0,0,256,256);const M=v.createRadialGradient(128,126,14,128,130,86);M.addColorStop(0,"#cfc7b8"),M.addColorStop(.55,"#b6ae9f"),M.addColorStop(.85,"#8c8376"),M.addColorStop(1,"#686057"),v.fillStyle=M,v.fillRect(0,0,256,256),w.fillStyle="#8a8a8a",w.fillRect(0,0,256,256);for(let j=0;j<95;j++){const B=64+S()*128,$=48+S()*165,ot=4+S()*18,ht=S()>.5?"86, 82, 74":"122, 118, 112",tt=v.createRadialGradient(B,$,0,B,$,ot);tt.addColorStop(0,`rgba(${ht}, ${(.08+S()*.14).toFixed(3)})`),tt.addColorStop(1,`rgba(${ht}, 0)`),v.fillStyle=tt,v.beginPath(),v.arc(B,$,ot,0,Math.PI*2),v.fill();const lt=S()>.5?148:118;w.fillStyle=`rgba(${lt},${lt},${lt},0.22)`,w.beginPath(),w.arc(B,$,ot*.45,0,Math.PI*2),w.fill()}const P=v.createLinearGradient(0,102,0,120);P.addColorStop(0,"rgba(232, 224, 208, 0.35)"),P.addColorStop(.55,"rgba(42, 34, 30, 0.32)"),P.addColorStop(1,"rgba(20, 15, 14, 0.62)"),v.fillStyle=P,v.fillRect(96,104,64,16),w.fillStyle="rgba(202, 202, 202, 0.48)",w.beginPath(),w.ellipse(128,108,30,6,0,0,Math.PI*2),w.fill();const D=[[113,126],[143,126]];for(const[j,B]of D){const $=v.createRadialGradient(j,B,3,j,B,16);$.addColorStop(0,"rgba(10, 7, 8, 0.96)"),$.addColorStop(.52,"rgba(34, 24, 24, 0.78)"),$.addColorStop(.8,"rgba(66, 52, 48, 0.38)"),$.addColorStop(1,"rgba(66, 52, 48, 0)"),v.fillStyle=$,v.beginPath(),v.ellipse(j,B,15,12,0,0,Math.PI*2),v.fill();const ot=w.createRadialGradient(j,B,2,j,B,14);ot.addColorStop(0,"rgba(20, 20, 20, 0.95)"),ot.addColorStop(1,"rgba(138, 138, 138, 0)"),w.fillStyle=ot,w.beginPath(),w.arc(j,B,14,0,Math.PI*2),w.fill();for(let ht=0;ht<2;ht++){const tt=j+(ht===0?-3:3),lt=18+S()*20,vt=v.createLinearGradient(tt,B+6,tt,B+6+lt);vt.addColorStop(0,"rgba(38, 22, 20, 0.56)"),vt.addColorStop(1,"rgba(38, 22, 20, 0)"),v.strokeStyle=vt,v.lineWidth=2.2,v.beginPath(),v.moveTo(tt,B+6),v.quadraticCurveTo(tt+(S()-.5)*4,B+6+lt*.5,tt+(S()-.5)*3,B+6+lt),v.stroke()}}const k=v.createLinearGradient(123,122,133,122);k.addColorStop(0,"rgba(54, 46, 40, 0.32)"),k.addColorStop(.5,"rgba(228, 220, 205, 0.42)"),k.addColorStop(1,"rgba(54, 46, 40, 0.32)"),v.fillStyle=k,v.fillRect(124,120,8,26),w.fillStyle="rgba(208, 208, 208, 0.6)",w.fillRect(126,121,4,24),v.fillStyle="rgba(20, 14, 14, 0.85)",v.beginPath(),v.ellipse(125,147,2.2,3.2,.25,0,Math.PI*2),v.ellipse(131,147,2.2,3.2,-.25,0,Math.PI*2),v.fill();const z=j=>{const B=128+j*22,$=152,ot=v.createRadialGradient(B,$,2,B,$,16);ot.addColorStop(0,"rgba(42, 35, 32, 0.62)"),ot.addColorStop(.6,"rgba(66, 56, 50, 0.26)"),ot.addColorStop(1,"rgba(66, 56, 50, 0)"),v.fillStyle=ot,v.save(),v.translate(B,$),v.rotate(j*-.45),v.scale(.65,1.25),v.beginPath(),v.arc(0,0,14,0,Math.PI*2),v.fill(),v.restore(),v.fillStyle="rgba(228, 220, 206, 0.28)",v.beginPath(),v.ellipse(128+j*20,138,10,4,j*.25,0,Math.PI*2),v.fill(),w.fillStyle="rgba(65, 65, 65, 0.55)",w.beginPath(),w.ellipse(B,$,7,13,j*-.4,0,Math.PI*2),w.fill()};z(-1),z(1),v.strokeStyle="rgba(26, 10, 11, 0.92)",v.lineWidth=3.2,v.lineCap="round",v.beginPath(),v.moveTo(110,161),v.quadraticCurveTo(120,167,128,166),v.quadraticCurveTo(136,167,146,160),v.stroke();const F=v.createRadialGradient(128,166,3,128,166,22);F.addColorStop(0,"rgba(68, 14, 14, 0.42)"),F.addColorStop(1,"rgba(68, 14, 14, 0)"),v.fillStyle=F,v.fillRect(102,152,52,28),w.strokeStyle="rgb(28, 28, 28)",w.lineWidth=3.5,w.beginPath(),w.moveTo(110,161),w.quadraticCurveTo(128,168,146,160),w.stroke();const N=[114,119,124,129,134,139,143];for(let j=0;j<N.length;j++){const B=N[j],$=(j%2===0?1:-1)*1.4,ot=165-Math.abs(B-128)*.14;v.fillStyle="rgba(32, 10, 10, 0.85)",v.beginPath(),v.arc(B-$,ot-4.5,1.2,0,Math.PI*2),v.arc(B+$,ot+4.5,1.2,0,Math.PI*2),v.fill(),v.strokeStyle="rgba(20, 16, 16, 0.92)",v.lineWidth=1.3,v.beginPath(),v.moveTo(B-$,ot-4.5),v.lineTo(B+$,ot+4.5),v.stroke(),w.strokeStyle="rgb(218, 218, 218)",w.lineWidth=1.6,w.beginPath(),w.moveTo(B-$,ot-4.5),w.lineTo(B+$,ot+4.5),w.stroke()}const G=(j,B)=>{v.strokeStyle="rgba(232, 226, 214, 0.45)",v.lineWidth=B+1,v.beginPath(),j.forEach(([$,ot],ht)=>ht===0?v.moveTo($+.8,ot+.5):v.lineTo($+.8,ot+.5)),v.stroke(),v.strokeStyle="rgba(28, 22, 20, 0.88)",v.lineWidth=B,v.beginPath(),j.forEach(([$,ot],ht)=>ht===0?v.moveTo($,ot):v.lineTo($,ot)),v.stroke(),w.strokeStyle="rgb(22, 22, 22)",w.lineWidth=B+.8,w.beginPath(),j.forEach(([$,ot],ht)=>ht===0?w.moveTo($,ot):w.lineTo($,ot)),w.stroke()};G([[119,64],[116,79],[120,91],[114,102],[112,114],[110,122]],1.35),G([[120,91],[128,97],[135,95],[141,103]],.9),G([[147,134],[152,144],[149,155],[154,167]],1.1),G([[102,86],[106,98],[103,112]],.85);const H=v.createLinearGradient(0,176,0,212);H.addColorStop(0,"rgba(30, 24, 22, 0)"),H.addColorStop(1,"rgba(20, 16, 15, 0.65)"),v.fillStyle=H,v.fillRect(0,176,256,80),o=An(E,!0,!1,s),r=An(A,!1,!1,s)}let c=null,h=null,d=null;const u=En(256),f=En(256),g=En(256);if(u&&f&&g){const[E,v]=u,[A,w]=f,[S,M]=g,P=As(1638787481),D=v.createLinearGradient(0,0,0,256);D.addColorStop(0,"#2a2e35"),D.addColorStop(.22,"#434a53"),D.addColorStop(.68,"#66707b"),D.addColorStop(.79,"#9ba5b0"),D.addColorStop(1,"#bcc6d0"),v.fillStyle=D,v.fillRect(0,0,256,256);const k=M.createLinearGradient(0,0,0,256);k.addColorStop(0,"#bababa"),k.addColorStop(.24,"#929292"),k.addColorStop(.74,"#7d7d7d"),k.addColorStop(.8,"#4a4a4a"),k.addColorStop(1,"#3d3d3d"),M.fillStyle=k,M.fillRect(0,0,256,256),w.fillStyle="#828282",w.fillRect(0,0,256,256);for(let z=0;z<120;z++){const F=P()*256,N=P()*194,G=4+P()*10,H=P()>.38;v.fillStyle=H?"rgba(20, 23, 28, 0.24)":"rgba(148, 158, 170, 0.14)",v.beginPath(),v.ellipse(F,N,G,G*.72,P()*Math.PI,0,Math.PI*2),v.fill();const j=H?94:152;w.fillStyle=`rgba(${j},${j},${j},0.38)`,w.beginPath(),w.ellipse(F,N,G*.85,G*.62,0,0,Math.PI*2),w.fill()}for(let z=0;z<48;z++){const F=P()*225,N=P()*208,G=6+P()*22,H=v.createRadialGradient(F,N,G*.12,F,N,G),j=P()>.45;H.addColorStop(0,j?"rgba(98, 44, 20, 0.85)":"rgba(132, 66, 26, 0.72)"),H.addColorStop(.6,"rgba(72, 34, 18, 0.42)"),H.addColorStop(1,"rgba(54, 26, 14, 0)"),v.fillStyle=H,v.beginPath(),v.arc(F,N,G,0,Math.PI*2),v.fill();const B=M.createRadialGradient(F,N,G*.15,F,N,G);B.addColorStop(0,"rgba(242, 242, 242, 0.92)"),B.addColorStop(1,"rgba(242, 242, 242, 0)"),M.fillStyle=B,M.beginPath(),M.arc(F,N,G,0,Math.PI*2),M.fill(),w.fillStyle="rgba(58, 58, 58, 0.35)",w.beginPath(),w.arc(F,N,G*.65,0,Math.PI*2),w.fill()}v.strokeStyle="rgba(218, 226, 236, 0.42)",v.lineWidth=2,v.beginPath(),v.moveTo(0,198),v.quadraticCurveTo(132,202,238,186),v.lineTo(256,142),v.stroke(),w.strokeStyle="rgb(188, 188, 188)",w.lineWidth=2.5,w.beginPath(),w.moveTo(0,198),w.quadraticCurveTo(132,202,238,186),w.stroke();for(let z=0;z<85;z++){const F=P()*256,N=175+P()*80,G=10+P()*34,H=P()>.35;v.strokeStyle=H?"rgba(224, 232, 240, 0.36)":"rgba(28, 32, 38, 0.38)",v.lineWidth=.8+P()*.8,v.beginPath(),v.moveTo(F,N),v.lineTo(F+G*.65,N+G*.52),v.stroke(),w.strokeStyle=H?"rgba(176,176,176,0.45)":"rgba(84,84,84,0.45)",w.lineWidth=1,w.beginPath(),w.moveTo(F,N),w.lineTo(F+G*.65,N+G*.52),w.stroke()}for(let z=0;z<28;z++){const F=42+P()*212,N=152+P()*104,G=8+P()*24,H=6+P()*20,j=v.createRadialGradient(F,N,G*.1,F,N,Math.max(G,H));j.addColorStop(0,"rgba(64, 9, 10, 0.9)"),j.addColorStop(.55,"rgba(46, 7, 8, 0.62)"),j.addColorStop(1,"rgba(34, 5, 6, 0)"),v.fillStyle=j,v.beginPath(),v.ellipse(F,N,G,H,(P()-.5)*1.2,0,Math.PI*2),v.fill()}for(let z=0;z<34;z++){const F=76+P()*180,N=186+P()*70,G=14+P()*44,H=-Math.PI*.55+(P()-.5)*.9,j=F+Math.cos(H)*G,B=N+Math.sin(H)*G,$=v.createLinearGradient(F,N,j,B);$.addColorStop(0,"rgba(136, 17, 16, 0.88)"),$.addColorStop(.65,"rgba(92, 12, 12, 0.62)"),$.addColorStop(1,"rgba(58, 7, 8, 0)"),v.strokeStyle=$,v.lineWidth=2.5+P()*7,v.lineCap="round",v.beginPath(),v.moveTo(F,N),v.lineTo(j,B),v.stroke(),M.strokeStyle="rgba(44, 44, 44, 0.78)",M.lineWidth=3+P()*6,M.lineCap="round",M.beginPath(),M.moveTo(F,N),M.lineTo(j,B),M.stroke()}for(let z=0;z<45;z++){const F=60+P()*194,N=74+P()*176,G=1+P()*3.4;v.fillStyle=P()>.4?"rgba(110, 14, 14, 0.85)":"rgba(56, 8, 9, 0.88)",v.beginPath(),v.arc(F,N,G,0,Math.PI*2),v.fill(),M.fillStyle="rgba(54, 54, 54, 0.65)",M.beginPath(),M.arc(F,N,G,0,Math.PI*2),M.fill()}c=An(E,!0,!1,s),h=An(A,!1,!1,s),d=An(S,!1,!1,s)}let _=null,m=null;const p=En(128),x=En(128);if(p&&x){const[E,v]=p,[A,w]=x,S=As(32142564);v.fillStyle="#2d2019",v.fillRect(0,0,128,128),w.fillStyle="#808080",w.fillRect(0,0,128,128);for(let M=0;M<240;M++){const P=S()*128,D=S()*128,k=1.5+S()*3.2,z=S()>.5;v.fillStyle=z?"rgba(72, 52, 40, 0.28)":"rgba(18, 12, 9, 0.34)",v.beginPath(),v.arc(P,D,k,0,Math.PI*2),v.fill();const F=z?152:102;w.fillStyle=`rgba(${F},${F},${F},0.42)`,w.beginPath(),w.arc(P,D,k,0,Math.PI*2),w.fill()}for(let M=0;M<24;M++){const P=S()*128,D=S()*128,k=P+(S()-.5)*42,z=D+(S()-.5)*42;v.strokeStyle=S()>.45?"rgba(16, 10, 8, 0.58)":"rgba(92, 68, 52, 0.36)",v.lineWidth=1,v.beginPath(),v.moveTo(P,D),v.lineTo(k,z),v.stroke(),w.strokeStyle="rgb(52,52,52)",w.lineWidth=1,w.beginPath(),w.moveTo(P,D),w.lineTo(k,z),w.stroke()}_=An(E,!0,!0,s),m=An(A,!1,!0,s)}let b=null;const y=En(128);if(y){const[E,v]=y,A=As(10767095);v.fillStyle="#3d281a",v.fillRect(0,0,128,128);for(let w=0;w<128;w+=2){const S=Math.sin(w*.25)*10+(A()-.5)*14;v.fillStyle=S>0?`rgba(98, 68, 44, ${(S*.016).toFixed(3)})`:`rgba(18, 11, 7, ${(-S*.022).toFixed(3)})`,v.fillRect(w,0,2,128)}for(let w=0;w<16;w++){const S=A()*128,M=A()*128,P=6+A()*18,D=v.createRadialGradient(S,M,1,S,M,P);D.addColorStop(0,"rgba(38, 12, 10, 0.45)"),D.addColorStop(1,"rgba(38, 12, 10, 0)"),v.fillStyle=D,v.beginPath(),v.arc(S,M,P,0,Math.PI*2),v.fill()}b=An(E,!0,!0,s)}return{coatMap:t,coatBumpMap:e,faceMap:o,faceBumpMap:r,bladeMap:c,bladeBumpMap:h,bladeRoughnessMap:d,leatherMap:_,leatherBumpMap:m,woodMap:b,textures:s}}function Ig(){const s=new me(1,24,20);s.rotateY(-Math.PI*.5);const t=s.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),i=t.getY(e),o=t.getZ(e);let r=n*.118,a=i*.172,l=o*.136;if(i<0){const c=_t(-i,0,1);if(r*=1-.38*c*c,l*=1-.14*c,o>.25&&i<-.58){const h=Math.exp(-Math.pow((i+.8)/.18,2)-Math.pow(n/.34,2));l+=.014*h*o,a-=.008*h}}if(o<-.15&&i>-.15&&(l-=.012*Math.max(0,-o)*Math.max(0,1-Math.abs(i-.15))),o>.15){const c=Is(.15,.55,o),h=Math.exp(-Math.pow((i-.21)/.095,2))*Math.exp(-Math.pow(n/.58,2));l+=.018*h*c;const d=Math.pow((n-.35)/.19,2)+Math.pow((i-.03)/.14,2),u=Math.pow((n+.35)/.19,2)+Math.pow((i-.03)/.14,2),f=Math.exp(-d)+Math.exp(-u);l-=.025*f*c;const g=Math.exp(-Math.pow((n-.52)/.22,2)-Math.pow((i+.09)/.12,2)),_=Math.exp(-Math.pow((n+.52)/.22,2)-Math.pow((i+.09)/.12,2)),m=g+_;r+=Math.sign(n)*.008*m*c,l+=.01*m*c;const p=Math.exp(-Math.pow((n-.46)/.2,2)-Math.pow((i+.31)/.18,2)),x=Math.exp(-Math.pow((n+.46)/.2,2)-Math.pow((i+.31)/.18,2)),b=p+x;if(r-=Math.sign(n)*.014*b*c,l-=.011*b*c,i>-.28&&i<.22){const E=Math.exp(-Math.pow(n/.125,2))*Math.exp(-Math.pow((i+.07)/.17,2));l+=.021*E*c}const y=Math.exp(-Math.pow((i+.44)/.07,2))*Math.exp(-Math.pow(n/.32,2));l-=.01*y*c}t.setXYZ(e,r,a,l)}return s.computeVertexNormals(),s}function Is(s,t,e){const n=_t((e-s)/(t-s),0,1);return n*n*(3-2*n)}function Lg(){const s=new me(1,16,12),t=s.attributes.position;for(let e=0;e<t.count;e++){const n=t.getX(e),i=t.getY(e),o=t.getZ(e),r=1+.06*Math.sin(n*14+o*11)+.04*Math.cos(i*12-n*9);let a=n*.132*r,l=i*.182*r,c=o*.148*r;if(o>.18&&i<.56){const h=Is(.18,.72,o)*Is(.56,.15,i);c-=h*.12,l+=h*.03}o<-.1&&i<.05&&(l-=.055*Is(-.1,-.7,o)*Is(.05,-.8,i)),t.setXYZ(e,a,l,c)}return s.computeVertexNormals(),s}function kg(){const s=[new pt(.004,0),new pt(.182,.015),new pt(.172,.09),new pt(.194,.24),new pt(.228,.44),new pt(.246,.56),new pt(.215,.63),new pt(.115,.675),new pt(.004,.685)],t=new Wo(s,14);t.scale(1.08,1,.8);const e=t.attributes.uv;for(let n=0;n<e.count;n++)e.setY(n,.36+e.getY(n)*.64);return e.needsUpdate=!0,t.computeVertexNormals(),t}function Dg(){const s=[new pt(.355,0),new pt(.34,.09),new pt(.312,.18),new pt(.248,.255),new pt(.142,.305)],t=new Wo(s,18),e=t.attributes.position;for(let n=0;n<e.count;n++){let i=e.getX(n),o=e.getY(n),r=e.getZ(n);const a=Math.atan2(i,r),l=1-_t(o/.305,0,1);i*=1.02,r*=.78;const c=Math.max(0,Math.cos(a));o+=c*c*.075*l;const h=Math.sin(a*7+.5)*.016+Math.cos(a*11-.8)*.009,d=Math.hypot(i,r);if(d>.01){const f=1+h*l/d;i*=f,r*=f}const u=(Math.sin(a*5+1.2)*.026+Math.cos(a*13)*.016)*l*l;o+=u,r-=(1-c)*.025*l,e.setXYZ(n,i,o,r)}return t.computeVertexNormals(),t}function Cs(s,t,e,n,i,o,r,a){const l=new qt(s,t,e,8,5,!0,n,i);l.translate(o,-e*.5,r);const c=l.attributes.position;for(let h=0;h<c.count;h++){let d=c.getX(h),u=c.getY(h),f=c.getZ(h);const g=_t(-u/e,0,1),_=Math.atan2(d-o,f-r),m=Math.sin(_*9+a)*.016*g,p=d-o,x=f-r,b=Math.hypot(p,x);if(b>1e-4&&(d+=p/b*m,f+=x/b*m),g>.65){const y=(g-.65)/.35,E=(Math.sin(_*17+a*2.3)*.045+Math.cos(_*29-a)*.028)*y;u+=E}c.setXYZ(h,d,u,f)}return l.computeVertexNormals(),l}function zg(){const s=new qt(.192,.145,.205,14,3,!0,Math.PI*.24,Math.PI*1.52),t=s.attributes.position;for(let e=0;e<t.count;e++){let n=t.getX(e),i=t.getY(e),o=t.getZ(e);const r=_t((i+.1025)/.205,0,1),a=Math.atan2(n,o),l=Math.max(0,-Math.cos(a));i+=l*.042*r,i+=Math.sin(a*11+.7)*.008*r,n*=.92,o*=.88,t.setXYZ(e,n,i,o)}return s.computeVertexNormals(),s}function Fg(){const s=new nh;s.moveTo(0,.046),s.lineTo(.15,.052),s.lineTo(.315,.06),s.lineTo(.338,.036),s.lineTo(.362,.058),s.lineTo(.415,.052),s.quadraticCurveTo(.455,-.015,.445,-.125),s.quadraticCurveTo(.428,-.215,.352,-.242),s.quadraticCurveTo(.255,-.262,.175,-.244),s.lineTo(.158,-.222),s.lineTo(.142,-.238),s.quadraticCurveTo(.072,-.222,.025,-.188),s.quadraticCurveTo(-.006,-.152,0,-.105),s.lineTo(0,.046);const t=new Ca;t.absarc(.355,-.016,.022,0,Math.PI*2,!0),s.holes.push(t);const e=.012,n=new Za(s,{depth:e,bevelEnabled:!0,bevelThickness:.0055,bevelSize:.0045,bevelSegments:2,curveSegments:10});n.computeBoundingBox();const i=n.boundingBox;if(i){const o=n.attributes.position,r=n.attributes.uv,a=Math.max(1e-4,i.max.x-i.min.x),l=Math.max(1e-4,i.max.y-i.min.y);for(let c=0;c<o.count;c++){const h=_t((o.getX(c)-i.min.x)/a,0,1),d=_t((o.getY(c)-i.min.y)/l,0,1);r.setXY(c,h,d)}r.needsUpdate=!0}return n.translate(0,0,-e*.5),n.rotateY(-Math.PI*.5),n}function Og(){const s=[],t=[],e=Rg(),n=e.textures,i=Mt=>(s.push(Mt),Mt),o=Mt=>(t.push(Mt),Mt),r=o(new Lt({color:e.coatMap?13817566:2763826,map:e.coatMap,bumpMap:e.coatBumpMap,bumpScale:.018,emissive:658449,emissiveIntensity:.45,roughness:.88,metalness:.06,side:He})),a=o(new Lt({color:e.coatMap?8291214:1842466,map:e.coatMap,bumpMap:e.coatBumpMap,bumpScale:.014,emissive:460812,emissiveIntensity:.35,roughness:.94,metalness:.03,side:He})),l=o(new Lt({color:1447193,emissive:328968,emissiveIntensity:.25,roughness:.92,metalness:.04,side:He})),c=o(new Lt({color:e.leatherMap?12759202:3417116,map:e.leatherMap,bumpMap:e.leatherBumpMap,bumpScale:.014,roughness:.78,metalness:.12})),h=o(new Lt({color:e.faceMap?15920354:11709086,map:e.faceMap,bumpMap:e.faceBumpMap,bumpScale:.014,emissive:1446672,emissiveIntensity:.3,roughness:.72,metalness:.03})),d=o(new Lt({color:10787727,bumpMap:e.faceBumpMap,bumpScale:.006,emissive:1249550,emissiveIntensity:.28,roughness:.82,metalness:.02})),u=o(new Lt({color:460038,roughness:.98})),f=o(new Lt({color:16726815,emissive:16721938,emissiveIntensity:2.7,roughness:.16,metalness:.06})),g=o(new Lt({color:16764808,emissive:16747563,emissiveIntensity:3.4,roughness:.1,metalness:.04})),_=o(new Lt({color:6448747,emissive:921362,emissiveIntensity:.25,roughness:.48,metalness:.78})),m=o(new Lt({color:e.woodMap?13153440:5125154,map:e.woodMap,roughness:.86,metalness:.05})),p=o(new Lt({color:e.bladeMap?15790836:10134702,map:e.bladeMap,bumpMap:e.bladeBumpMap,bumpScale:.015,roughnessMap:e.bladeRoughnessMap,roughness:e.bladeRoughnessMap?1:.36,metalness:.72,emissive:1444362,emissiveIntensity:.28})),x=(Mt,Gt,Dt,Yt=0,ie=0,ye=0,xe=!0)=>{const Kt=new st(Gt,Dt);return Kt.position.set(Yt,ie,ye),Kt.castShadow=xe,Kt.receiveShadow=!0,Mt.add(Kt),Kt},b=new Vt;b.name="stalker_root";const y=i(new me(.088,8,8)),E=i(new qt(.094,.07,.44,10)),v=i(new me(.068,8,8)),A=i(new qt(.068,.05,.35,10)),w=i(new qt(.064,.056,.16,10)),S=i(new qt(.069,.065,.032,10)),M=i(new Ht(.114,.03,.275)),P=i(new Ht(.104,.036,.086)),D=i(new qt(.05,.062,.16,8)),k=i(new me(.056,8,6)),z=i(new qt(.065,.065,.024,8)),F=i(new Ht(.018,.028,.028)),N=(Mt,Gt)=>{const Dt=new Vt;Dt.position.set(Mt,.94,0),x(Dt,y,a,0,-.02,0,!1),x(Dt,E,a,0,-.22,0);const Yt=new Vt;Yt.position.set(0,-.44,.008),Dt.add(Yt),x(Yt,v,a,0,0,.004,!1),x(Yt,A,a,0,-.185,-.008),x(Yt,w,c,0,-.37,0),x(Yt,S,c,0,-.295,0,!1),x(Yt,M,u,0,-.485,.048),x(Yt,P,u,0,-.468,-.046,!1);const ie=x(Yt,D,c,0,-.442,.055);return ie.rotation.x=Math.PI*.44,x(Yt,k,c,0,-.452,.132,!1).scale.set(.95,.62,1.25),x(Yt,z,c,0,-.34,.004,!1),x(Yt,F,_,Gt*.062,-.34,.015,!1),b.add(Dt),{hipPivot:Dt,kneePivot:Yt}},G=N(.145,1),H=N(-.145,-1),j=G.hipPivot,B=G.kneePivot,$=H.hipPivot,ot=H.kneePivot,ht=new Vt;ht.position.set(0,.94,0),b.add(ht);const tt=i(new qt(.2,.205,.072,14));x(ht,tt,c,0,.075,0,!1).scale.set(1.06,1,.84);const vt=i(new Ht(.088,.072,.028));x(ht,vt,_,0,.075,.175,!1);const ut=i(new Ht(.048,.042,.032));x(ht,ut,c,0,.075,.176,!1);const It=i(new Ht(.038,.16,.014)),Bt=x(ht,It,c,.065,-.025,.17,!1);Bt.rotation.z=.12;const zt=new Vt;zt.position.set(0,.065,-.155),ht.add(zt);const Et=i(Cs(.21,.28,.8,Math.PI*.62,Math.PI*.36,0,.155,1.1));x(zt,Et,r,0,0,0);const rt=i(Cs(.21,.28,.83,Math.PI*1.02,Math.PI*.36,0,.155,2.7));x(zt,rt,r,0,0,0);const J=i(Cs(.195,.255,.85,Math.PI*.84,Math.PI*.32,0,.155,4.3));x(zt,J,a,0,0,0,!1);const L=new Vt;L.position.set(.205,.065,.015),ht.add(L);const Ft=i(Cs(.22,.295,.75,Math.PI*.18,Math.PI*.56,-.205,-.015,5.4));x(L,Ft,r,0,0,0);const ft=new Vt;ft.position.set(-.205,.065,.015),ht.add(ft);const Pt=i(Cs(.22,.29,.72,Math.PI*1.28,Math.PI*.54,.205,-.015,7.1));x(ft,Pt,r,0,0,0);const at=new Vt;at.position.set(0,.08,0),ht.add(at);const Wt=i(kg());x(at,Wt,r,0,-.02,0);const bt=i(new me(.215,12,10)),I=x(at,bt,r,0,.54,-.072);I.scale.set(1.16,.7,.88),I.rotation.x=.22;const T=i(new me(.118,10,8));x(at,T,r,.275,.555,.008).scale.set(1.04,.9,.96),x(at,T,r,-.275,.555,.008).scale.set(1.04,.9,.96);const ct=i(Dg());x(at,ct,r,0,.355,-.008);const R=i(new Ht(.13,.24,.028));x(at,R,a,.315,.43,-.055,!1).rotation.set(.12,.45,.28),x(at,R,a,-.305,.44,-.06,!1).rotation.set(.15,-.5,-.24);const q=i(zg());x(at,q,r,0,.695,-.008);const Ut=i(new Ht(.13,.48,.032));x(at,Ut,a,0,.31,.176,!1);const dt=i(new Ht(.12,.46,.028));x(at,dt,r,.1,.33,.184,!1).rotation.set(-.08,-.18,-.14),x(at,dt,r,-.1,.33,.184,!1).rotation.set(-.08,.18,.14);const Nt=i(new qt(.013,.013,.012,8));Nt.rotateX(Math.PI*.5);const Tt=[.16,.28,.4];for(let Mt=0;Mt<Tt.length;Mt++)x(at,Nt,_,.072,Tt[Mt],.194,!1),x(at,Nt,_,-.072,Tt[Mt],.194,!1);const Zt=i(new Ht(.056,.66,.022));x(at,Zt,c,.01,.31,.196,!1).rotation.set(-.06,0,-.58);const se=i(new Ht(.056,.66,.022));x(at,se,c,.01,.31,-.186,!1).rotation.set(.08,0,.58);const yt=i(new Ht(.07,.054,.03)),et=x(at,yt,_,.085,.425,.204,!1);et.rotation.z=-.58;const nt=new Vt;nt.position.set(0,.62,.048),at.add(nt);const Ct=i(new qt(.055,.072,.15,10));x(nt,Ct,d,0,.05,-.012);const At=i(Ig());x(nt,At,h,0,.24,.012);const jt=i(new me(.026,8,8)),be=i(new me(.015,8,8)),Ie=i(new me(.0072,8,6));for(const Mt of[-1,1]){const Gt=Mt*.041;x(nt,jt,u,Gt,.244,.106,!1).scale.set(1.08,.78,.48),x(nt,be,f,Gt,.244,.119,!1).scale.set(1,.88,.75),x(nt,Ie,g,Gt,.244,.128,!1)}const re=i(Lg());x(nt,re,l,0,.292,-.018);const Xe=i(new hs(.026,.24,5));Xe.rotateX(Math.PI);const nn=[[.106,.23,.042,.12,.2,.16,.9,1.05],[.122,.19,-.008,.08,.1,.12,1.1,1.18],[.092,.31,.072,.24,.3,.26,.65,.78],[-.108,.22,.036,.1,-.2,-.18,.95,1.12],[-.124,.185,-.014,.08,-.1,-.1,1.1,1.2],[-.086,.32,.068,.22,-.28,-.24,.6,.72],[.072,.18,-.112,-.16,0,.08,1.25,1.22],[0,.165,-.13,-.18,0,.02,1.4,1.28],[-.074,.185,-.11,-.15,0,-.09,1.25,1.2],[.04,.24,-.128,-.22,0,.05,1.15,1.05]];for(let Mt=0;Mt<nn.length;Mt++){const[Gt,Dt,Yt,ie,ye,xe,Kt,Xt]=nn[Mt],we=x(nt,Xe,l,Gt,Dt,Yt,!1);we.rotation.set(ie,ye,xe),we.scale.set(Kt,Xt,Kt*.75)}const fs=i(new qt(.066,.054,.39,10)),ps=i(new me(.054,8,8)),Sn=i(new qt(.054,.042,.35,10)),Ci=i(new qt(.046,.064,.082,10,1,!0)),ms=i(new Ht(.052,.078,.032)),li=i(new qt(.0085,.006,.062,6)),hn=new Vt;hn.position.set(.315,.555,.01),at.add(hn),x(hn,fs,r,0,-.19,0),x(hn,ps,r,0,-.38,0,!1);const dn=new Vt;dn.position.set(0,-.38,0),hn.add(dn),x(dn,Sn,r,0,-.175,0),x(dn,Ci,r,0,-.335,0,!1),x(dn,ms,d,0,-.39,.01,!1);const ci=[-.014,.004,.022,.036];for(let Mt=0;Mt<ci.length;Mt++)x(dn,li,d,-.014,-.448,ci[Mt],!1).rotation.set(.18+Mt*.08,0,-.38);const gs=x(dn,li,d,-.026,-.405,.038,!1);gs.rotation.set(.55,0,-.5),gs.scale.set(1.1,.78,1.1);const Fn=new Vt;Fn.position.set(-.315,.555,.01),at.add(Fn),x(Fn,fs,r,0,-.19,0),x(Fn,ps,r,0,-.38,0,!1);const un=new Vt;un.position.set(0,-.38,0),Fn.add(un),x(un,Sn,r,0,-.175,0),x(un,Ci,r,0,-.335,0,!1),x(un,ms,d,0,-.39,.016,!1);for(let Mt=0;Mt<4;Mt++)x(un,li,d,.014,-.422,-.012+Mt*.024,!1).rotation.set(0,0,1.05);const Zs=x(un,li,d,.024,-.382,.042,!1);Zs.rotation.set(.65,0,.45),Zs.scale.set(1.15,.75,1.15);const Ue=new Vt;Ue.name="stalker_cleaver",Ue.position.set(0,-.405,.036),un.add(Ue);const Zo=i(new qt(.019,.024,.84,8)),$o=x(Ue,Zo,m,0,0,.25);$o.rotation.x=Math.PI*.5;const Jo=i(new qt(.026,.022,.045,8)),C=x(Ue,Jo,_,0,0,-.175,!1);C.rotation.x=Math.PI*.5;const W=i(new qt(.0255,.0255,.19,10)),K=x(Ue,W,c,0,0,.025,!1);K.rotation.x=Math.PI*.5;const Q=i(new qt(.027,.027,.028,10)),X=x(Ue,Q,_,0,0,.135,!1);X.rotation.x=Math.PI*.5;const gt=x(Ue,Q,_,0,0,.275,!1);gt.rotation.x=Math.PI*.5;const wt=i(new Ht(.034,.036,.36));x(Ue,wt,_,0,.046,.455,!1);const Rt=i(new qt(.008,.008,.039,6));Rt.rotateZ(Math.PI*.5),x(Ue,Rt,_,0,.046,.34,!1),x(Ue,Rt,_,0,.046,.52,!1);const kt=i(Fg());return x(Ue,kt,p,0,-.004,.275),{root:b,rig:{pelvisPivot:ht,torsoPivot:at,headPivot:nt,leftLegPivot:j,leftKneePivot:B,rightLegPivot:$,rightKneePivot:ot,leftArmPivot:hn,leftForearmPivot:dn,rightArmPivot:Fn,rightForearmPivot:un,weaponGroup:Ue,coatBackPivot:zt,coatLeftPivot:L,coatRightPivot:ft,eyeMaterial:f,eyeCoreMaterial:g,geometries:s,materials:t,textures:n}}}class Ug{mesh;rig;callbacks;position={x:0,y:4,z:0};yaw=0;floor=2;state="patrol";path=[];pathIndex=0;distanceToPlayer=20;hasDirectLOS=!1;witnessedHideSpotId=null;lastPlayerHidingSpotId=null;hadDirectSightRecentlyTimer=0;lastKnownPlayerPos=null;investigateTargetPos=null;investigatePriorityRadius=0;investigateTimestamp=-1/0;investigatePauseTimer=0;investigateArrived=!1;searchTimer=0;patrolIdleTimer=0;repathCooldown=0;attackTimer=0;attackKillFired=!1;activeTargetPeerId=void 0;postStrikeCooldown=0;lastMovedSpeed=0;stridePhase=0;lastStepHalfCycle=0;animTime=0;twitchSeed=0;stuckCheckTimer=0;lastStuckPos={x:0,y:4,z:0};lastWorld=null;lastElapsedSec=0;hasUpdated=!1;rng=Math.random;constructor(t){this.callbacks=t??{};const e=Og();this.mesh=e.root,this.rig=e.rig}reset(t,e=Math.random){this.lastWorld=t,this.rng=e,this.state="patrol",this.path=[],this.pathIndex=0,this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=null,this.hadDirectSightRecentlyTimer=0,this.lastKnownPlayerPos=null,this.investigateTargetPos=null,this.investigatePriorityRadius=0,this.investigateTimestamp=-1/0,this.investigatePauseTimer=0,this.investigateArrived=!1,this.searchTimer=0,this.patrolIdleTimer=0,this.repathCooldown=0,this.attackTimer=0,this.attackKillFired=!1,this.activeTargetPeerId=void 0,this.postStrikeCooldown=0,this.lastMovedSpeed=0,this.stridePhase=0,this.lastStepHalfCycle=0,this.animTime=0,this.twitchSeed=0,this.stuckCheckTimer=0,this.lastElapsedSec=0,this.hasUpdated=!1;const n=this.pickSpawnWaypoint(t,e);if(n){const i=t.floorSlabs.length>0||t.slopes.length>0?ka(n.x,n.y,n.z,t.floorSlabs,t.slopes,.85):n.y;this.position={x:n.x,y:i,z:n.z}}else this.position={x:0,y:Gs,z:-6};this.floor=Ln(this.position.y),this.yaw=0,this.lastStuckPos={...this.position},this.distanceToPlayer=Ae(this.position,Qt.spawnPosition),this.assignNextPatrolPath(t),this.syncMeshAndAnimate(0,0)}onSoundEvent(t){if(this.state==="attacking"||this.hasUpdated&&this.lastElapsedSec<pe.spawnProtectionSec||this.state==="chase"&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)||wn(this.position,t.position)+Math.abs(this.floor-t.floor)*Tg>t.radius)return;const n=t.timestamp;if(!(this.state==="investigate"&&t.radius<this.investigatePriorityRadius&&n-this.investigateTimestamp<1.5)){if(this.investigateTargetPos={...t.position},this.investigatePriorityRadius=t.radius,this.investigateTimestamp=n,this.investigatePauseTimer=0,this.investigateArrived=!1,this.state==="chase"){this.lastKnownPlayerPos={...t.position},this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position);return}this.state="investigate",this.lastWorld&&this.computePathToPosition(this.lastWorld,t.position)}}update(t,e,n,i,o){const r=_t(t,0,cc);this.lastWorld=e,this.lastElapsedSec=i,this.hasUpdated=!0,this.animTime+=r,this.floor=Ln(this.position.y);let a=n,l,c=!0;if(o&&o.length>0){const d=o.filter(u=>!u.isDowned&&!u.immune);if(d.length===0)c=!1,a=o[0].snapshot,l=o[0].peerId;else{let u=d[0],f=1/0;for(const g of d){const _=Ae(this.position,g.snapshot.position),p=g.snapshot.hidingSpotId===null&&this.canSeePoint(e,g.snapshot.position,g.snapshot.eyePosition,g.snapshot.flashlightOn)?_-100:_;p<f&&(f=p,u=g)}a=u.snapshot,l=u.peerId}}if(this.activeTargetPeerId=l,this.distanceToPlayer=Ae(this.position,n.position),this.tryOpenNearbyDoors(e,n),this.state==="attacking"){this.facePosition(a.position,r,16),this.attackTimer+=r,this.attackTimer>=pe.attackWindupSec&&!this.attackKillFired&&(this.attackKillFired=!0,this.callbacks.onPlayerKilled?.(this.activeTargetPeerId)),this.lastMovedSpeed=0,this.syncMeshAndAnimate(r,0);return}if(this.postStrikeCooldown>0){this.postStrikeCooldown=Math.max(0,this.postStrikeCooldown-r);const d=this.updatePatrol(r,e);this.lastMovedSpeed=d,this.syncMeshAndAnimate(r,d);return}if(i<pe.spawnProtectionSec||!c){this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.lastPlayerHidingSpotId=a.hidingSpotId,this.hadDirectSightRecentlyTimer=0;const d=this.updatePatrol(r,e);this.lastMovedSpeed=d,this.syncMeshAndAnimate(r,d);return}if(this.updatePerception(r,e,a),this.tryStartLethalAttack(e,a)){this.lastMovedSpeed=0,this.syncMeshAndAnimate(r,0);return}let h=0;switch(this.state){case"chase":h=this.updateChase(r,e,a);break;case"investigate":h=this.updateInvestigate(r,e);break;case"search":h=this.updateSearch(r,e);break;case"patrol":default:h=this.updatePatrol(r,e);break}this.distanceToPlayer=Ae(this.position,n.position),this.tryStartLethalAttack(e,a),this.lastMovedSpeed=h,this.syncMeshAndAnimate(r,h)}recoverAfterCoopHit(t,e=3.2){this.state="patrol",this.attackTimer=0,this.attackKillFired=!1,this.hasDirectLOS=!1,this.witnessedHideSpotId=null,this.hadDirectSightRecentlyTimer=0,this.postStrikeCooldown=e,this.assignNextPatrolPath(t)}getNetworkState(){return{position:{...this.position},yaw:this.yaw,floor:this.floor,state:this.state,speed:this.lastMovedSpeed,attackProgress:this.state==="attacking"?_t(this.attackTimer/pe.attackWindupSec,0,1):0}}applyNetworkState(t,e,n,i,o,r,a){const l=_t(t,0,cc);this.animTime+=l;const c=Ae(this.position,e);if(!this.hasUpdated||c>5)this.position={...e},this.yaw=De(n),this.hasUpdated=!0;else{const h=1-Math.exp(-14*l);this.position.x=mt(this.position.x,e.x,h),this.position.y=mt(this.position.y,e.y,h),this.position.z=mt(this.position.z,e.z,h),this.yaw=uh(this.yaw,n,h)}this.floor=Ln(this.position.y),this.state=i,this.attackTimer=r*pe.attackWindupSec,this.distanceToPlayer=Ae(this.position,a),this.hasDirectLOS=i==="chase"||i==="attacking",this.lastMovedSpeed=o,this.syncMeshAndAnimate(l,o)}getFaceWorldPosition(){const t=Math.sin(this.yaw),e=Math.cos(this.yaw);return{x:this.position.x+t*.14,y:this.position.y+pe.eyeHeight,z:this.position.z+e*.14}}getSnapshot(){const t=this.pathIndex<this.path.length?this.path.slice(this.pathIndex):[];let e=lc(t);return t.length>0&&(e+=Ae(this.position,t[0])),{position:{...this.position},yaw:this.yaw,floor:this.floor,state:this.state,distanceToPlayer:this.distanceToPlayer,hasLineOfSight:this.hasDirectLOS,pathLength:e,witnessedHideSpotId:this.witnessedHideSpotId}}setPositionForTest(t,e){this.position={x:t.x,y:Math.max(0,t.y),z:t.z},this.floor=Ln(this.position.y),e!==void 0&&(this.yaw=De(e)),this.lastStuckPos={...this.position},this.syncMeshAndAnimate(0,0)}dispose(){for(let t=0;t<this.rig.geometries.length;t++)this.rig.geometries[t].dispose();for(let t=0;t<this.rig.materials.length;t++)this.rig.materials[t].dispose()}pickSpawnWaypoint(t,e){if(t.waypoints.length===0)return null;const n=Es(Qt.spawnPosition,t.waypoints,!0),i=t.waypoints.filter(d=>d.stalkerSpawnCandidate&&(d.floor===2||d.floor===3)),o=t.waypoints.filter(d=>d.floor===2||d.floor===3),r=i.length>0?i:o.length>0?o:t.waypoints,a=15,l=[];let c=r[0],h=-1;for(let d=0;d<r.length;d++){const u=r[d],f=Ae(Qt.spawnPosition,u),g=Co(n.id,u.id,t.waypoints),_=g.length>0?lc(g):f;g.length>0&&_>=wg&&f>=a&&l.push(u);const m=f+_*.5;m>h&&(h=m,c=u)}if(l.length>0){const d=Math.min(l.length-1,Math.floor(e()*l.length));return l[d]}return c}updatePerception(t,e,n){const i=n.hidingSpotId!==null&&n.hidingSpotId!==this.lastPlayerHidingSpotId;if(n.hidingSpotId===null){this.witnessedHideSpotId=null;const o=this.canSeePoint(e,n.position,n.eyePosition,n.flashlightOn);this.hasDirectLOS=o,o?(this.hadDirectSightRecentlyTimer=Pg,this.lastKnownPlayerPos={...n.position},this.enterChase(e,n.position)):this.hadDirectSightRecentlyTimer=Math.max(0,this.hadDirectSightRecentlyTimer-t)}else{if(i){const o=e.hideSpots.find(a=>a.id===n.hidingSpotId),r=o!==void 0&&this.canSeePoint(e,o.exitPos,{x:o.exitPos.x,y:o.exitPos.y+1.15,z:o.exitPos.z},n.flashlightOn);if(this.hadDirectSightRecentlyTimer>0||r){this.witnessedHideSpotId=n.hidingSpotId;const a=o?o.exitPos:n.position;this.lastKnownPlayerPos={...a},this.enterChase(e,a)}else this.witnessedHideSpotId=null}if(this.witnessedHideSpotId===n.hidingSpotId){this.hasDirectLOS=!0;const o=e.hideSpots.find(r=>r.id===this.witnessedHideSpotId);o&&(this.lastKnownPlayerPos={...o.exitPos})}else this.hasDirectLOS=!1,this.hadDirectSightRecentlyTimer=0}this.lastPlayerHidingSpotId=n.hidingSpotId}canSeePoint(t,e,n,i){const o=this.getEyePosition(),r=pe.visionRange+(i?pe.visionRangeFlashlightBonus:0);if(Ae(o,n)>r||Math.abs(this.position.y-e.y)>2.8)return!1;const l=e.x-this.position.x,c=e.z-this.position.z,h=Math.hypot(l,c);if(h>1.35){const d=Math.sin(this.yaw),u=Math.cos(this.yaw),f=(d*l+u*c)/h,g=Math.cos(pe.visionFovDeg*.5*Math.PI/180);if(f<g)return!1}return zr(o,n,t.colliders)}enterChase(t,e){const n=this.state==="chase";this.state="chase",this.patrolIdleTimer=0,this.investigatePauseTimer=0,n||(this.repathCooldown=0,this.computePathToPosition(t,e),this.callbacks.onPlayerSpotted?.())}tryStartLethalAttack(t,e){if(this.state==="attacking")return!0;if(e.hidingSpotId!==null&&this.witnessedHideSpotId===e.hidingSpotId){const n=t.hideSpots.find(l=>l.id===this.witnessedHideSpotId),i=n?n.exitPos:e.position,o=wn(this.position,i),r=Math.abs(this.position.y-i.y),a=n?wn(this.position,n.anchorPos):o;if(Math.min(o,a)<=pe.attackRange&&r<1.3){this.facePosition(i,1,100);const l=this.getFaceWorldPosition();return n&&this.callbacks.onPullPlayerFromHide?.(n,l,this.activeTargetPeerId),this.beginAttack(l),!0}return!1}if(e.hidingSpotId===null){const n=wn(this.position,e.position),i=Math.abs(this.position.y-e.position.y);if(n<=pe.attackRange&&i<1.3&&(this.hasDirectLOS||zr(this.getEyePosition(),e.eyePosition,t.colliders)))return this.facePosition(e.position,1,100),this.beginAttack(this.getFaceWorldPosition()),!0}return!1}beginAttack(t){this.state="attacking",this.attackTimer=0,this.attackKillFired=!1,this.path=[],this.pathIndex=0,this.callbacks.onAttackStart?.(t,this.activeTargetPeerId)}updatePatrol(t,e){return this.patrolIdleTimer>0?(this.patrolIdleTimer-=t,0):this.pathIndex>=this.path.length?(this.patrolIdleTimer=.6+this.rng()*.7,this.assignNextPatrolPath(e),0):this.followPath(t,e,pe.patrolSpeed)}updateInvestigate(t,e){if(!this.investigateTargetPos)return this.state="patrol",this.assignNextPatrolPath(e),0;const n=wn(this.position,this.investigateTargetPos),i=Math.abs(this.position.y-this.investigateTargetPos.y)<1.5;return!this.investigateArrived&&(this.pathIndex>=this.path.length||i&&n<1)&&(this.investigateArrived=!0,this.investigatePauseTimer=pe.investigatePauseSec,this.path=[],this.pathIndex=0),this.investigateArrived?(this.investigatePauseTimer-=t,this.yaw=De(this.yaw+Math.sin(this.animTime*2.1)*.85*t),this.investigatePauseTimer<=0&&this.enterSearch(e,this.investigateTargetPos),0):this.followPath(t,e,pe.investigateSpeed)}updateChase(t,e,n){let i=null;if(this.witnessedHideSpotId!==null){const l=e.hideSpots.find(c=>c.id===this.witnessedHideSpotId);i=l?l.exitPos:this.lastKnownPlayerPos}else this.hasDirectLOS&&n.hidingSpotId===null?(i=n.position,this.lastKnownPlayerPos={...n.position}):i=this.lastKnownPlayerPos;if(!i)return this.enterSearch(e,this.position),0;const o=Math.abs(this.position.y-i.y)<.9,r=wn(this.position,i);if(o&&(r<Cg||this.pathIndex>=this.path.length)&&(this.hasDirectLOS||this.witnessedHideSpotId!==null||zr(this.getEyePosition(),{x:i.x,y:i.y+1.1,z:i.z},e.colliders))){const l=this.moveTowardPoint(i,pe.chaseSpeed,t,e,pe.radius);return!this.hasDirectLOS&&this.witnessedHideSpotId===null&&wn(this.position,i)<.85&&this.enterSearch(e,i),l}return this.repathCooldown-=t,this.repathCooldown<=0&&(this.hasDirectLOS||this.witnessedHideSpotId!==null)&&(this.repathCooldown=Ag,this.computePathToPosition(e,i)),this.pathIndex>=this.path.length?this.hasDirectLOS||this.witnessedHideSpotId!==null?(this.computePathToPosition(e,i),this.moveTowardPoint(i,pe.chaseSpeed,t,e,pe.radius)):(this.enterSearch(e,i),0):this.followPath(t,e,pe.chaseSpeed)}enterSearch(t,e){this.state="search",this.searchTimer=pe.searchDurationSec,this.investigateTargetPos=null,this.assignLocalSearchPath(t,e)}updateSearch(t,e){return this.searchTimer-=t,this.searchTimer<=0?(this.state="patrol",this.lastKnownPlayerPos=null,this.assignNextPatrolPath(e),0):(this.pathIndex>=this.path.length&&this.assignLocalSearchPath(e,this.lastKnownPlayerPos??this.position),this.followPath(t,e,pe.searchSpeed))}followPath(t,e,n){if(this.pathIndex>=this.path.length)return 0;let i=this.path[this.pathIndex];for(;this.pathIndex<this.path.length&&wn(this.position,i)<Eg&&Math.abs(this.position.y-i.y)<1.35;)this.pathIndex++,this.pathIndex<this.path.length&&(i=this.path[this.pathIndex]);if(this.pathIndex>=this.path.length)return 0;const o=this.moveTowardPoint(i,n,t,e,.32);if(this.stuckCheckTimer+=t,this.stuckCheckTimer>=.9){const r=Ae(this.position,this.lastStuckPos);this.lastStuckPos={...this.position},this.stuckCheckTimer=0,r<.1&&(this.pathIndex+1<this.path.length?this.pathIndex++:this.assignNextPatrolPath(e))}return o}moveTowardPoint(t,e,n,i,o){const r=t.x-this.position.x,a=t.z-this.position.z,l=Math.hypot(r,a);if(l<1e-4)return 0;this.facePosition(t,n,10);const c=Math.min(l,e*n),h=this.position.x+r/l*c,d=this.position.z+a/l*c,u=i.colliders.length>0?Da({x:h,y:this.position.y,z:d},o,pe.height,i.colliders,3):{x:h,y:this.position.y,z:d};let f=this.position.y;if(i.floorSlabs.length>0||i.slopes.length>0)f=ka(u.x,this.position.y,u.z,i.floorSlabs,i.slopes,.85);else if(l>1e-4){const _=_t(c/l,0,1);f=mt(this.position.y,t.y,_)}const g=Math.hypot(u.x-this.position.x,u.z-this.position.z);return this.position.x=u.x,this.position.y=Math.max(0,f),this.position.z=u.z,this.floor=Ln(this.position.y),n>0?g/n:0}facePosition(t,e,n){const i=t.x-this.position.x,o=t.z-this.position.z;if(i*i+o*o<1e-6)return;const r=Math.atan2(i,o),a=De(r-this.yaw),l=e>=1?1:1-Math.exp(-n*e);this.yaw=De(this.yaw+a*l)}tryOpenNearbyDoors(t,e){const n={x:this.position.x,y:this.position.y+pe.height*.5,z:this.position.z};for(let i=0;i<t.doors.length;i++){const o=t.doors[i];if(o.isOpen)continue;const r=(o.floor-1)*Gs;if(Math.abs(this.position.y-r)>1.8)continue;const a=Ae(this.position,o.centerPos),l=Ae(n,o.centerPos);if(Math.min(a,l)<pe.doorOpenDistance){t.setDoorOpen(o.id,!0);const c=Ae(o.centerPos,e.position);this.callbacks.onDoorOpened?.(o,c)}}}computePathToPosition(t,e){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const n=Es(this.position,t.waypoints,!0),i=Es(e,t.waypoints,!0),o=Co(n.id,i.id,t.waypoints);this.path=o,this.pathIndex=0,this.path.length>=2&&wn(this.position,this.path[0])<.85&&(this.pathIndex=1)}assignNextPatrolPath(t){if(t.waypoints.length===0){this.path=[],this.pathIndex=0;return}const e=Es(this.position,t.waypoints,!0),n=t.waypoints.filter(o=>o.id!==e.id&&Ae(this.position,o)>=7.5),i=n.length>0?n:t.waypoints;for(let o=0;o<6;o++){const r=i[Math.min(i.length-1,Math.floor(this.rng()*i.length))],a=Co(e.id,r.id,t.waypoints);if(a.length>=2){this.path=a,this.pathIndex=1;return}}this.path=[e],this.pathIndex=0}assignLocalSearchPath(t,e){if(t.waypoints.length===0)return;const n=Es(this.position,t.waypoints,!0),i=t.waypoints.filter(l=>l.id!==n.id&&Math.abs(l.y-e.y)<1.8&&wn(l,e)<=8.5),o=i.length>0?i:t.waypoints,r=o[Math.min(o.length-1,Math.floor(this.rng()*o.length))],a=Co(n.id,r.id,t.waypoints);this.path=a,this.pathIndex=a.length>=2?1:0}getEyePosition(){return{x:this.position.x,y:this.position.y+pe.eyeHeight,z:this.position.z}}syncMeshAndAnimate(t,e){this.mesh.position.set(this.position.x,this.position.y,this.position.z),this.mesh.rotation.set(0,this.yaw,0);const{rig:n}=this;if(this.state==="attacking"){const g=_t(this.attackTimer/pe.attackWindupSec,0,1);if(n.eyeMaterial.emissiveIntensity=3.8,n.leftLegPivot.rotation.x=-.22,n.rightLegPivot.rotation.x=.28,g<.52){const _=g/.52,m=1-Math.pow(1-_,2);n.pelvisPivot.position.y=.94+m*.05,n.pelvisPivot.rotation.x=mt(.18,-.2,m),n.pelvisPivot.rotation.y=mt(0,-.24,m),n.rightArmPivot.rotation.x=mt(-.9,-2.78,m),n.rightArmPivot.rotation.z=mt(0,-.22,m),n.rightForearmPivot.rotation.x=mt(-.45,-.28,m),n.leftArmPivot.rotation.x=mt(-.4,-1.15,m),n.leftForearmPivot.rotation.x=-.5,n.headPivot.rotation.set(-.18*m,.14*m,.22*m)}else{const _=(g-.52)/.48,m=_*_*(3-2*_);n.pelvisPivot.position.y=.99-m*.1,n.pelvisPivot.rotation.x=mt(-.2,.36,m),n.pelvisPivot.rotation.y=mt(-.24,.3,m),n.rightArmPivot.rotation.x=mt(-2.78,-.2,m),n.rightArmPivot.rotation.z=mt(-.22,.14,m),n.rightForearmPivot.rotation.x=mt(-.28,-.65,m),n.leftArmPivot.rotation.x=mt(-1.15,-.4,m),n.leftForearmPivot.rotation.x=-.6,n.headPivot.rotation.set(.16*m,-.1*m,-.26*m)}return}const i=e>.15;if(i){const g=2.4+e*1.45;this.stridePhase+=g*t;const _=Math.floor(this.stridePhase/Math.PI);_>this.lastStepHalfCycle&&(this.lastStepHalfCycle=_,this.callbacks.onFootstep?.({...this.position},this.floor))}const o=_t(e/pe.chaseSpeed,0,1),r=i?.26+o*.34:0,a=Math.sin(this.stridePhase),l=i?Math.abs(Math.sin(this.stridePhase))*.045:0,c=t>0?1-Math.exp(-12*t):1;n.leftLegPivot.rotation.x=mt(n.leftLegPivot.rotation.x,a*r,c),n.rightLegPivot.rotation.x=mt(n.rightLegPivot.rotation.x,-a*r,c),n.coatBackPivot.rotation.x=mt(n.coatBackPivot.rotation.x,-.06-o*.22-Math.abs(a)*.08,c),n.coatLeftPivot.rotation.z=mt(n.coatLeftPivot.rotation.z,.06+a*.07*o,c),n.coatRightPivot.rotation.z=mt(n.coatRightPivot.rotation.z,-.06-a*.07*o,c);const h=this.state==="chase"?.28:this.state==="investigate"?.2:.14;n.pelvisPivot.position.y=mt(n.pelvisPivot.position.y,.94+l,c),n.pelvisPivot.rotation.x=mt(n.pelvisPivot.rotation.x,h,c),n.pelvisPivot.rotation.y=mt(n.pelvisPivot.rotation.y,i?a*.08:0,c),n.pelvisPivot.rotation.z=mt(n.pelvisPivot.rotation.z,i?Math.cos(this.stridePhase)*.035:0,c);const d=this.state==="chase"?-.65-a*.42:-.1-a*r*.7;n.leftArmPivot.rotation.x=mt(n.leftArmPivot.rotation.x,d,c),n.leftForearmPivot.rotation.x=mt(n.leftForearmPivot.rotation.x,this.state==="chase"?-.65:-.25,c);const u=this.state==="chase"?-1.12+a*.2:this.state==="investigate"?-.58+a*.12:this.state==="search"?-.45+Math.sin(this.animTime*2.4)*.1:-.28+a*r*.45;n.rightArmPivot.rotation.x=mt(n.rightArmPivot.rotation.x,u,c),n.rightArmPivot.rotation.z=mt(n.rightArmPivot.rotation.z,0,c),n.rightForearmPivot.rotation.x=mt(n.rightForearmPivot.rotation.x,this.state==="chase"?-.45:-.35,c);const f=this.state==="chase"?3.3:this.state==="investigate"||this.state==="search"?2.9:2.6;if(n.eyeMaterial.emissiveIntensity=mt(n.eyeMaterial.emissiveIntensity,f,c),this.state==="search"){this.twitchSeed+=t;const g=Math.sin(this.twitchSeed*19)*Math.sin(this.twitchSeed*7.3),_=g>.65?(g-.65)*1.35:0,m=Math.sin(this.animTime*2.6)*.48+Math.sin(this.animTime*13.7)*.14,p=Math.cos(this.animTime*3.1)*.18+(Math.sin(this.animTime*23)>0?_:-_),x=Math.sin(this.animTime*4.2)*.1;n.headPivot.rotation.set(x,m,p)}else this.state==="chase"?(n.headPivot.rotation.x=mt(n.headPivot.rotation.x,-.14,c),n.headPivot.rotation.y=mt(n.headPivot.rotation.y,0,c),n.headPivot.rotation.z=mt(n.headPivot.rotation.z,Math.sin(this.animTime*9.5)*.08,c)):(n.headPivot.rotation.x=mt(n.headPivot.rotation.x,-.05,c),n.headPivot.rotation.y=mt(n.headPivot.rotation.y,Math.sin(this.animTime*1.4)*.18,c),n.headPivot.rotation.z=mt(n.headPivot.rotation.z,Math.sin(this.animTime*.9)*.06,c))}}const Ng=new $t(16773572),Bg=.05,Vg=.45;function Ur(s){const t=[],e=new Set;return s.traverse(n=>{if(!(n instanceof st))return;n.castShadow=!0,n.receiveShadow=!0;const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)o instanceof Lt&&!e.has(o)&&(e.add(o),t.push({material:o,baseColor:o.emissive.clone(),baseIntensity:o.emissiveIntensity}))}),t}function Gg(s){const t=new Set,e=new Set;s.traverse(n=>{if(!(n instanceof st))return;n.geometry&&t.add(n.geometry);const i=Array.isArray(n.material)?n.material:[n.material];for(const o of i)e.add(o)});for(const n of t)n.dispose();for(const n of e)n.dispose()}function Hg(){const s=new Vt;s.name="item_mesh_fuse";const t=new Vt;t.position.y=.044,t.rotation.y=.25,s.add(t);const e=new Lt({color:16773332,emissive:6045204,emissiveIntensity:.38,roughness:.18,metalness:.1,transparent:!0,opacity:.56}),n=new st(new qt(.034,.034,.135,14),e);n.rotation.z=Math.PI/2,t.add(n);const i=new Lt({color:16758840,emissive:16749602,emissiveIntensity:.95,roughness:.25,metalness:.2}),o=new st(new qt(.01,.01,.13,10),i);o.rotation.z=Math.PI/2,t.add(o);const r=new kn(.018,.0038,6,12);for(const h of[-.032,0,.032]){const d=new st(r,i);d.position.x=h,d.rotation.y=Math.PI/2,t.add(d)}const a=new Lt({color:cn.fuse.color,emissive:5913358,emissiveIntensity:.38,metalness:.86,roughness:.24}),l=new qt(.041,.041,.046,14),c=new Ht(.024,.016,.034);for(const h of[-1,1]){const d=new st(l,a);d.rotation.z=Math.PI/2,d.position.x=h*.088,t.add(d);const u=new st(c,a);u.position.x=h*.12,t.add(u)}return s}function Wg(){const s=new Vt;s.name="item_mesh_bolt_cutters";const t=new Vt;t.position.y=.024,t.rotation.y=.3,s.add(t);const e=new Lt({color:cn.bolt_cutters.color,emissive:6034446,emissiveIntensity:.38,roughness:.62,metalness:.1}),n=new Lt({color:2105894,emissive:1843238,emissiveIntensity:.38,roughness:.78,metalness:.08}),i=new Lt({color:4542301,emissive:2503232,emissiveIntensity:.38,metalness:.84,roughness:.32}),o=new Lt({color:13358561,emissive:3885144,emissiveIntensity:.38,metalness:.9,roughness:.2}),r=new qt(.01,.01,.13,8),a=new qt(.016,.018,.24,10),l=new qt(.02,.019,.024,10);for(const f of[-1,1]){const g=new Vt;g.position.set(.03,0,f*.022),g.rotation.y=f*.17,t.add(g);const _=new st(r,i);_.rotation.z=Math.PI/2,_.position.x=-.065,g.add(_);const m=new st(a,e);m.rotation.z=Math.PI/2,m.position.x=-.21,g.add(m);const p=new st(l,n);p.rotation.z=Math.PI/2,p.position.x=-.335,g.add(p)}const c=new st(new Ht(.082,.024,.062),i);c.position.x=.055,t.add(c);const h=new qt(.008,.008,.032,6);for(const[f,g]of[[.032,-.018],[.032,.018],[.082,0]]){const _=new st(h,o);_.position.set(f,0,g),t.add(_)}const d=new Ht(.115,.02,.03),u=new Ht(.068,.012,.01);for(const f of[-1,1]){const g=new Vt;g.position.set(.088,0,f*.022),g.rotation.y=-f*.24,t.add(g);const _=new st(d,i);_.position.x=.048,g.add(_);const m=new st(u,o);m.position.set(.072,0,-f*.012),g.add(m)}return s}function Xg(){const s=new Vt;s.name="item_mesh_crowbar";const t=new Vt;t.position.y=.02,t.rotation.y=-.2,s.add(t);const e=new Lt({color:cn.crowbar.color,emissive:2505038,emissiveIntensity:.38,metalness:.8,roughness:.34}),n=new Lt({color:10137796,emissive:3426912,emissiveIntensity:.38,metalness:.88,roughness:.24}),i=new Lt({color:10040362,emissive:4986384,emissiveIntensity:.38,metalness:.35,roughness:.55}),o=new st(new qt(.014,.014,.36,6),e);o.rotation.z=Math.PI/2,o.position.x=-.02,t.add(o);const r=new st(new qt(.0155,.0155,.055,6),i);r.rotation.z=Math.PI/2,r.position.x=-.04,t.add(r);const a=new st(new Ht(.078,.009,.03),n);a.position.set(-.23,.004,0),a.rotation.z=-.16,t.add(a);const l=new st(new qt(.0135,.014,.068,6),e);l.position.set(.18,0,.02),l.rotation.z=Math.PI/2,l.rotation.y=-.58,t.add(l);const c=new st(new qt(.013,.0135,.064,6),e);c.position.set(.205,0,.068),c.rotation.z=Math.PI/2,c.rotation.y=-1.32,t.add(c);const h=new st(new Ht(.036,.011,.042),n);h.position.set(.19,0,.105),h.rotation.y=.25,t.add(h);const d=new Ht(.042,.008,.012);for(const u of[-1,1]){const f=new st(d,n);f.position.set(.158,0,.114+u*.013),f.rotation.y=.25+u*.12,t.add(f)}return s}function Yg(){const s=new Vt;s.name="item_mesh_exit_key";const t=new Vt;t.position.y=.016,t.rotation.y=.35,s.add(t);const e=new Lt({color:cn.exit_key.color,emissive:8150038,emissiveIntensity:.42,metalness:.88,roughness:.22}),n=new Lt({color:16178829,emissive:9596445,emissiveIntensity:.46,metalness:.92,roughness:.18}),i=new st(new kn(.044,.009,8,20),e);i.rotation.x=Math.PI/2,i.position.x=-.088,t.add(i);const o=new st(new Ht(.072,.009,.011),n);o.position.x=-.088,t.add(o);const r=new st(new Ht(.011,.009,.072),n);r.position.x=-.088,t.add(r);const a=new st(new me(.013,10,8),n);a.position.x=-.088,t.add(a);const l=new st(new qt(.009,.008,.165,10),e);l.rotation.z=Math.PI/2,l.position.x=.036,t.add(l);const c=new kn(.013,.004,6,12);for(const d of[-.035,.008]){const u=new st(c,n);u.rotation.y=Math.PI/2,u.position.x=d,t.add(u)}const h=[[.072,.022,.013],[.092,.034,.012],[.11,.028,.014]];for(const[d,u,f]of h){const g=new st(new Ht(f,.01,u),n);g.position.set(d,0,u*.5+.004),t.add(g)}return s}function Nr(s){switch(s){case"fuse":return Hg();case"bolt_cutters":return Wg();case"crowbar":return Xg();case"exit_key":return Yg()}}class qg{parentScene;itemsGroup;slots=[null,null,null];selectedIndex=0;trackedItems=[];highlightedUid=null;elapsed=0;constructor(t){this.parentScene=t,this.itemsGroup=new Vt,this.itemsGroup.name="world_items_group",this.parentScene.add(this.itemsGroup)}spawnItems(t){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,t.forEach((e,n)=>{const i=`item_${e.itemId}_${e.spotId}`,o=Nr(e.itemId);o.position.set(e.position.x,e.position.y,e.position.z),o.userData.itemUid=i,o.userData.itemId=e.itemId,o.userData.isWorldItemMesh=!0,o.visible=!e.hiddenInCrate&&e.drawerId===void 0;const r=Ur(o);this.itemsGroup.add(o);const a={uid:i,itemId:e.itemId,position:{x:e.position.x,y:e.position.y,z:e.position.z},floor:e.floor,mesh:o,pickedUp:!1,hiddenInCrate:e.hiddenInCrate};e.drawerId!==void 0&&(a.drawerId=e.drawerId),this.trackedItems.push({instance:a,pulsePhase:n*1.45,emissiveTracks:r})})}clearInventory(){this.slots[0]=null,this.slots[1]=null,this.slots[2]=null,this.selectedIndex=0}selectSlot(t){(t===0||t===1||t===2)&&(this.selectedIndex=t)}cycleSlot(t){if(!Number.isFinite(t)||t===0)return;const e=Math.abs(t)<=2?Math.trunc(t):Math.sign(t);if(e===0)return;const n=((this.selectedIndex+e)%3+3)%3;this.selectedIndex=n}hasEmptySlot(){return this.slots[0]===null||this.slots[1]===null||this.slots[2]===null}hasItem(t){return this.slots[0]===t||this.slots[1]===t||this.slots[2]===t}getSelectedItem(){return this.slots[this.selectedIndex]}isItemPickable(t,e){if(t.pickedUp||t.hiddenInCrate)return!1;if(t.drawerId!==void 0){if(!e)return!1;const n=e.find(i=>i.id===t.drawerId);if(!n||n.openProgress<=Vg)return!1}return!0}pickupItem(t){const e=this.trackedItems.find(o=>o.instance.uid===t);if(!e)return{ok:!1,reason:"找不到该物品"};const{instance:n}=e;if(n.pickedUp||n.hiddenInCrate)return{ok:!1,reason:"该物品当前无法拾取"};let i=-1;if(this.slots[this.selectedIndex]===null)i=this.selectedIndex;else for(let o=0;o<3;o+=1)if(this.slots[o]===null){i=o;break}return i===-1?{ok:!1,reason:"背包已满（按 G 丢弃当前物品）"}:(this.slots[i]=n.itemId,n.pickedUp=!0,n.drawerId=void 0,n.hiddenInCrate=!1,n.mesh.visible=!1,this.highlightedUid===n.uid&&(this.highlightedUid=null),{ok:!0,itemId:n.itemId})}consumeItem(t){if(this.slots[this.selectedIndex]===t)return this.slots[this.selectedIndex]=null,!0;for(let e=0;e<3;e+=1)if(this.slots[e]===t)return this.slots[e]=null,!0;return!1}consumeSelectedItem(t){return this.consumeItem(t)}dropSelectedItem(t,e){const n=this.slots[this.selectedIndex];if(n===null)return null;this.slots[this.selectedIndex]=null;let i=this.trackedItems.find(r=>r.instance.itemId===n&&r.instance.pickedUp);if(!i){const r=`item_${n}_dropped_${Date.now()}`,a=Nr(n);a.userData.itemUid=r,a.userData.itemId=n,a.userData.isWorldItemMesh=!0;const l=Ur(a);this.itemsGroup.add(a),i={instance:{uid:r,itemId:n,position:{x:t.x,y:t.y,z:t.z},floor:e,mesh:a,pickedUp:!0,hiddenInCrate:!1},pulsePhase:0,emissiveTracks:l},this.trackedItems.push(i)}const{instance:o}=i;return o.pickedUp=!1,o.drawerId=void 0,o.hiddenInCrate=!1,o.floor=e,o.position={x:t.x,y:t.y,z:t.z},o.mesh.position.set(t.x,t.y,t.z),o.mesh.visible=!0,o}syncDrawerItems(t){if(t.length===0)return;const e=new Map;for(const n of t)e.set(n.id,n);for(const{instance:n}of this.trackedItems){if(n.pickedUp||n.drawerId===void 0)continue;const i=e.get(n.drawerId);if(!i)continue;const o=_t(i.openProgress,0,1),r=mt(i.itemAnchorClosed.x,i.itemAnchorOpen.x,o),a=mt(i.itemAnchorClosed.y,i.itemAnchorOpen.y,o),l=mt(i.itemAnchorClosed.z,i.itemAnchorOpen.z,o);n.position.x=r,n.position.y=a,n.position.z=l,n.mesh.position.set(r,a,l),n.mesh.visible=!n.hiddenInCrate&&o>Bg}}revealCrateItems(){for(const{instance:t}of this.trackedItems)t.hiddenInCrate&&(t.hiddenInCrate=!1,t.pickedUp||(t.mesh.visible=!0))}markPickedUpByRemote(t){const e=this.trackedItems.find(n=>n.instance.uid===t);return e?(e.instance.pickedUp=!0,e.instance.drawerId=void 0,e.instance.hiddenInCrate=!1,e.instance.mesh.visible=!1,this.highlightedUid===t&&(this.highlightedUid=null),!0):!1}placeDroppedByRemote(t,e,n,i){let o=this.trackedItems.find(a=>a.instance.uid===t);if(o||(o=this.trackedItems.find(a=>a.instance.itemId===e&&a.instance.pickedUp)),!o){const a=Nr(e);a.userData.itemUid=t,a.userData.itemId=e,a.userData.isWorldItemMesh=!0;const l=Ur(a);this.itemsGroup.add(a),o={instance:{uid:t,itemId:e,position:{x:n.x,y:n.y,z:n.z},floor:i,mesh:a,pickedUp:!1,hiddenInCrate:!1},pulsePhase:0,emissiveTracks:l},this.trackedItems.push(o)}const{instance:r}=o;return r.pickedUp=!1,r.drawerId=void 0,r.hiddenInCrate=!1,r.floor=i,r.position={x:n.x,y:n.y,z:n.z},r.mesh.position.set(n.x,n.y,n.z),r.mesh.visible=!0,r}setHighlightedItem(t){this.highlightedUid=t}update(t,e){e!==void 0&&(this.highlightedUid=e),this.elapsed+=Math.max(0,t);for(const n of this.trackedItems){const{instance:i,emissiveTracks:o,pulsePhase:r}=n;if(i.pickedUp||!i.mesh.visible)continue;const a=this.highlightedUid===i.uid,l=.5+.5*Math.sin(this.elapsed*2.6+r),c=.38+.24*l,h=.88+.18*l,d=a?.42+.08*l:.12+.12*l;for(const u of o)u.material.emissive.copy(u.baseColor).lerp(Ng,d),a?u.material.emissiveIntensity=Math.max(u.baseIntensity+.38,h):u.material.emissiveIntensity=u.baseIntensity>.62?u.baseIntensity+.18*l:Math.max(u.baseIntensity,c)}}getWorldItems(){return this.trackedItems.map(t=>t.instance)}getItemByUid(t){const e=this.trackedItems.find(n=>n.instance.uid===t);return e?e.instance:null}getSnapshot(){return{slots:[this.slots[0],this.slots[1],this.slots[2]],selectedIndex:this.selectedIndex,selectedItem:this.slots[this.selectedIndex]}}dispose(){this.clearWorldItems(),this.clearInventory(),this.highlightedUid=null,this.parentScene.remove(this.itemsGroup)}clearWorldItems(){for(const t of this.trackedItems)this.itemsGroup.remove(t.instance.mesh),Gg(t.instance.mesh);this.trackedItems=[]}}const Pn=["crowbar","fuse","bolt_cutters","exit_key"],ja={crowbar:{expectedFloor:1,requiresCrateOpen:!1,description:"crowbar must spawn on floor 1 outside any sealed crate"},fuse:{expectedFloor:2,requiresCrateOpen:!1,description:"fuse must spawn on floor 2 outside any sealed crate"},bolt_cutters:{expectedFloor:3,requiresCrateOpen:!1,description:"bolt_cutters must spawn on floor 3 outside any sealed crate"},exit_key:{expectedFloor:2,requiresCrateOpen:!0,description:"exit_key must spawn in the floor 2 sealed crate (requiresCrateOpen === true)"}};function Zg(s,t){const e=ja[t],n=!!s.requiresCrateOpen;return s.allowedItems.includes(t)&&s.floor===e.expectedFloor&&n===e.requiresCrateOpen}function $g(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Br(s,t){const e=[],n=[],i=new Map;for(const m of t)i.has(m.id)?e.push(`Duplicate ItemSpawnSpot id detected: "${m.id}".`):i.set(m.id,m);const o=new Map;for(const m of Pn)o.set(m,0);const r=new Map;for(const m of s){if(!Pn.includes(m.itemId)){e.push(`Unknown itemId "${String(m.itemId)}" in placements.`);continue}o.set(m.itemId,(o.get(m.itemId)??0)+1);const p=r.get(m.spotId);p!==void 0?e.push(`Spot "${m.spotId}" is shared by "${p}" and "${m.itemId}".`):r.set(m.spotId,m.itemId);const x=i.get(m.spotId);if(!x){e.push(`Placement for "${m.itemId}" references unknown spotId "${m.spotId}".`);continue}x.allowedItems.includes(m.itemId)||e.push(`Spot "${x.id}" does not allow item "${m.itemId}" (allowed: [${x.allowedItems.join(", ")}]).`),m.floor!==x.floor&&e.push(`Placement for "${m.itemId}" has floor ${m.floor}, expected spot "${x.id}" floor ${x.floor}.`);const b=!!x.requiresCrateOpen;m.hiddenInCrate!==b&&e.push(`Placement for "${m.itemId}" has hiddenInCrate=${String(m.hiddenInCrate)}, expected ${String(b)} for spot "${x.id}".`);const y=ja[m.itemId];m.floor!==y.expectedFloor&&e.push(`Anti-deadlock violation for "${m.itemId}": placed on floor ${m.floor}; ${y.description}.`),(b!==y.requiresCrateOpen||m.hiddenInCrate!==y.requiresCrateOpen)&&e.push(`Anti-deadlock violation for "${m.itemId}": crate gating mismatch at spot "${x.id}"; ${y.description}.`)}for(const m of Pn){const p=o.get(m)??0;p===0?e.push(`Missing required item "${m}" in placements.`):p>1&&e.push(`Required item "${m}" appears ${p} times (expected exactly 1).`)}const a=new Set,l=new Set;let c=!1,h=!1;const d={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};let u=!1;const f=32;let g=0,_=!0;for(;_&&g<f;){_=!1,g+=1;for(const m of s){if(l.has(m.spotId))continue;const p=i.get(m.spotId);(m.hiddenInCrate||p?.requiresCrateOpen)&&!c||(l.add(m.spotId),a.add(m.itemId),n.push(`collect:${m.itemId}@${m.spotId}`),_=!0)}!c&&a.has("crowbar")&&(c=!0,n.push("open_crate:crowbar"),_=!0),!h&&a.has("fuse")&&(h=!0,n.push("install_fuse:fuse"),_=!0),h&&!d.shutterOpen&&(d.shutterOpen=!0,n.push("unlock_shutter:breaker_switch"),_=!0),!d.chainCut&&a.has("bolt_cutters")&&(d.chainCut=!0,n.push("unlock_chain:bolt_cutters"),_=!0),!d.mainUnlocked&&a.has("exit_key")&&(d.mainUnlocked=!0,n.push("unlock_main:exit_key"),_=!0),!u&&d.shutterOpen&&d.chainCut&&d.mainUnlocked&&(u=!0,n.push("escape:main_exit"),_=!0)}for(const m of Pn)a.has(m)||e.push(`Reachability deadlock: required item "${m}" is unreachable from initial state.`);return d.shutterOpen||e.push("Reachability deadlock: exit shutter lock (shutterOpen) cannot be unlocked."),d.chainCut||e.push("Reachability deadlock: exit chain lock (chainCut) cannot be unlocked."),d.mainUnlocked||e.push("Reachability deadlock: exit main lock (mainUnlocked) cannot be unlocked."),{valid:e.length===0,errors:e,unlockOrder:n}}function hc(s,t){const e=t(),n=Number.isFinite(e)?Math.min(Math.max(e,0),.999999999999):0;return Math.floor(n*s)}function Jg(s,t=Math.random){if(s.length<Pn.length)throw new Error(`Cannot generate valid item placements: expected at least ${Pn.length} spawn spots, received ${s.length}.`);const e=new Map;for(const l of Pn){const c=s.filter(h=>Zg(h,l));if(c.length===0)throw new Error(`No valid spawn spots found for required item "${l}" (${ja[l].description}).`);e.set(l,c)}const n=(l,c)=>{const h={itemId:l,spotId:c.id,position:{x:c.position.x,y:c.position.y,z:c.position.z},floor:c.floor,hiddenInCrate:!!c.requiresCrateOpen};return c.drawerId!==void 0&&(h.drawerId=c.drawerId),h},i=24;for(let l=0;l<i;l+=1){const c=new Set,h=[];let d=!1;for(const u of Pn){const f=(e.get(u)??[]).filter(_=>!c.has(_.id));if(f.length===0){d=!0;break}const g=f[hc(f.length,t)];c.add(g.id),h.push(n(u,g))}if(!d&&Br(h,s).valid)return h}const o=new Set,r=[],a=l=>{if(l>=Pn.length)return Br(r,s).valid;const c=Pn[l],h=e.get(c)??[],d=hc(h.length,t);for(let u=0;u<h.length;u+=1){const f=h[(d+u)%h.length];if(!o.has(f.id)){if(o.add(f.id),r.push(n(c,f)),a(l+1))return!0;r.pop(),o.delete(f.id)}}return!1};if(a(0)){const l=Br(r,s);if(l.valid)return r;throw new Error(`Failed to validate generated item placements: ${l.errors.join("; ")}`)}throw new Error("Failed to generate valid item placements: no non-overlapping assignment satisfies anti-deadlock invariants.")}const dc=.86,uc=new $t(4865058);function fc(){return(typeof performance<"u"?performance.now():Date.now())/1e3}function Po(s,t){const e=_t(s.x,t.minX,t.maxX),n=_t(s.y,t.minY,t.maxY),i=_t(s.z,t.minZ,t.maxZ);return Math.hypot(s.x-e,s.y-n,s.z-i)}function jg(s,t,e=0){return s.x>=t.minX-e&&s.x<=t.maxX+e&&s.y>=t.minY-e&&s.y<=t.maxY+e&&s.z>=t.minZ-e&&s.z<=t.maxZ+e}function ph(s,t,e){let n=-1/0,i=1/0;const o=[[s.x,t.x,e.minX,e.maxX],[s.y,t.y,e.minY,e.maxY],[s.z,t.z,e.minZ,e.maxZ]];for(const[r,a,l,c]of o){if(Math.abs(a)<1e-8){if(r<l||r>c)return null;continue}let h=(l-r)/a,d=(c-r)/a;if(h>d){const u=h;h=d,d=u}if(n=Math.max(n,h),i=Math.min(i,d),n>i)return null}return{tMin:n,tMax:i}}function Kg(s,t,e,n,i){const o={x:t.x-s.x,y:t.y-s.y,z:t.z-s.z},r=ph(s,o,e);return r?r.tMax>=n&&r.tMin<=i:!1}function Qg(s,t,e,n){const i={x:(e.minX+e.maxX)*.5,y:(e.minY+e.maxY)*.5,z:(e.minZ+e.maxZ)*.5},o=ph(s,t,e);if(o&&o.tMax>=0){if(o.tMin>0&&o.tMin<=n)return{hitPoint:{x:s.x+t.x*o.tMin,y:s.y+t.y*o.tMin,z:s.z+t.z*o.tMin},distance:o.tMin,dot:1};if(o.tMin<=0){const b=i.x-s.x,y=i.y-s.y,E=i.z-s.z,v=Math.hypot(b,y,E);if(v>1e-4){const A=(b*t.x+y*t.y+E*t.z)/v;if(A>=dc&&v<=n)return{hitPoint:i,distance:v,dot:A}}}}const r=i.x-s.x,a=i.y-s.y,l=i.z-s.z,c=_t(r*t.x+a*t.y+l*t.z,0,n),h=s.x+t.x*c,d=s.y+t.y*c,u=s.z+t.z*c,f={x:_t(h,e.minX,e.maxX),y:_t(d,e.minY,e.maxY),z:_t(u,e.minZ,e.maxZ)},g=f.x-s.x,_=f.y-s.y,m=f.z-s.z,p=Math.hypot(g,_,m);if(p>n||p<1e-4)return null;const x=(g*t.x+_*t.y+m*t.z)/p;return x<dc?null:{hitPoint:f,distance:p,dot:x}}function t_(s){const t=Ji[s.floor],n=mt(s.closedYaw,s.openYaw,_t(s.openProgress,0,1))-s.closedYaw,i=s.centerPos.x-s.hingePos.x,o=s.centerPos.z-s.hingePos.z,r=Math.cos(n),a=Math.sin(n),l=i*r+o*a,c=-i*a+o*r,h=s.hingePos.x+l*2,d=s.hingePos.z+c*2,u=.16;return{minX:Math.min(s.hingePos.x,h)-u,maxX:Math.max(s.hingePos.x,h)+u,minY:t+.2,maxY:t+2.15,minZ:Math.min(s.hingePos.z,d)-u,maxZ:Math.max(s.hingePos.z,d)+u}}function e_(s,t,e,n,i){const o=Ae(s,t);if(o<=.12)return!1;const r=Math.min(.94,Math.max(.05,(o-.14)/o));for(const a of e)if(!(!a.enabled||!a.blocksVision)){if(n==="door"&&i){if(a.id===i.colliderId||a.doorId===i.id)continue}else if(n==="wardrobe"&&a.tag==="wardrobe"){if(Po(t,a)<=.7)continue}else if(n==="bed"&&a.tag==="furniture"){if(Po(t,a)<=1.55)continue}else{if(n==="crate"&&a.tag==="crate")continue;if(n==="exit"&&a.tag==="exit")continue;if(n==="item"){if(a.tag==="crate"||a.tag==="furniture"&&Po(t,a)<=.35)continue}else if(n==="drawer"&&a.tag==="furniture"&&Po(t,a)<=.55)continue}if(Kg(s,t,a,.02,r))return!0}return!1}class n_{locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1};fuseInstalled=!1;crateOpened=!1;exitOpened=!1;currentPlacements=[];highlightedObject=null;highlightSwaps=[];getLocks(){return{shutterOpen:this.locks.shutterOpen,chainCut:this.locks.chainCut,mainUnlocked:this.locks.mainUnlocked}}isFuseInstalled(){return this.fuseInstalled}isCrateOpened(){return this.crateOpened}isExitOpened(){return this.exitOpened}getState(){return{locks:this.getLocks(),fuseInstalled:this.fuseInstalled,crateOpened:this.crateOpened,exitOpened:this.exitOpened}}getCurrentPlacements(){return this.currentPlacements.map(t=>({...t,position:{...t.position}}))}findInteractTarget(t,e,n,i){if((t.hidingType==="wardrobe"||t.hidingType==="bed")&&t.hidingSpotId){const _=e.hideSpots.find(m=>m.id===t.hidingSpotId);if(this.clearHighlight(n),_){const m=t.hidingType==="bed";return{kind:m?"bed":"wardrobe",id:_.id,label:m?"[E] 爬出床底":"[E] 走出衣柜",sublabel:_.name,distance:0,canAct:!0,object3D:_.mesh}}return null}const o=Math.hypot(i.x,i.y,i.z);if(o<1e-6)return this.clearHighlight(n),null;const r={x:i.x/o,y:i.y/o,z:i.z/o},a=t.eyePosition,l=Qt.interactDistance,c=[],h=(_,m,p,x,b,y,E,v)=>{const A=Qg(a,r,E,l);if(!A||e_(a,A.hitPoint,e.colliders,_,v))return;const w=_==="item"?.14:0,S=b?.015:0,M=A.dot*2-A.distance/l*.25+w+S,P={kind:_,id:m,label:p,distance:A.distance,canAct:b,object3D:y};x!==void 0&&(P.sublabel=x),c.push({target:P,score:M})};for(const _ of e.hideSpots){const m=Ji[_.floor];if(!(Math.abs(m-t.position.y)>2.2)){if(_.type==="wardrobe"){const p=_.anchorPos;h("wardrobe",_.id,"[E] 躲入衣柜",_.name,!0,_.mesh,{minX:p.x-.55,maxX:p.x+.55,minY:m+.25,maxY:m+2.1,minZ:p.z-.55,maxZ:p.z+.55})}else if(_.type==="bed"){const p=_.anchorPos;h("bed",_.id,"[E] 钻入床底躲藏",`${_.name} · 低姿隐蔽`,!0,_.mesh,{minX:p.x-1.38,maxX:p.x+1.38,minY:m+.05,maxY:m+1.15,minZ:p.z-1.28,maxZ:p.z+1.28})}}}const d=n.hasEmptySlot();for(const _ of n.getWorldItems()){if(!n.isItemPickable(_,e.drawers)||Math.abs(_.position.y-a.y)>2.25)continue;const m=cn[_.itemId],p=_.position;h("item",_.uid,`[E] 拾取 ${m.name}`,d?m.shortDesc:"背包已满（按 G 丢弃当前物品）",d,_.mesh,{minX:p.x-.18,maxX:p.x+.18,minY:p.y-.04,maxY:p.y+.24,minZ:p.z-.18,maxZ:p.z+.18})}for(const _ of e.drawers){const m=_t(_.openProgress,0,1),p=_.closedPos.x+_.openOffset.x*m,x=_.closedPos.y+_.openOffset.y*m,b=_.closedPos.z+_.openOffset.z*m;Math.abs(x-a.y)>2.15||h("drawer",_.id,_.isOpen?"[E] 关上抽屉":"[E] 拉开抽屉",_.name,!0,_.mesh,{minX:p-.34,maxX:p+.34,minY:x-.2,maxY:x+.22,minZ:b-.34,maxZ:b+.34})}for(const _ of e.doors){const m=Ji[_.floor];Math.abs(m-t.position.y)>2.2||h("door",_.id,_.isOpen?"[E] 关上房门":"[E] 推开房门",_.name,!0,_.mesh,t_(_),_)}if(!this.crateOpened){const _=Ji[2];if(Math.abs(_-t.position.y)<=2.2){const m=e.crateRig.position,p=m.y-_<.25?m.y:_,x=n.hasItem("crowbar");h("crate","sealed_crate_2f",x?"[E] 用撬棍撬开木箱":"[E] 封死的木箱",x?"撬开木箱会发出巨大声响，注意巡逻者":"需要【撬棍】才能撬开（1F 厨房/储藏室）",x,e.crateRig.group,{minX:m.x-.52,maxX:m.x+.52,minY:p+.05,maxY:p+.98,minZ:m.z-.52,maxZ:m.z+.52})}}const u=Ji[3];if(Math.abs(u-t.position.y)<=2.2){const _=e.breakerRig.position,m=_.y-u>=.5?_.y:u+1.45,p=n.hasItem("fuse");let x,b,y;!this.fuseInstalled&&p?(x="[E] 安装保险丝",b="装入后拉下配电闸即可升起 1F 防盗铁闸",y=!0):this.fuseInstalled?this.locks.shutterOpen?(x="[已通电] 1F 防盗铁闸已升起",b="配电箱电力已恢复",y=!1):(x="[E] 拉下配电闸（升起 1F 铁闸）",b="通电巨响会惊动整栋老宅的巡逻者！",y=!0):(x="[E] 3F 配电箱（缺保险丝）",b="需要在 2F 寻找【保险丝】",y=!1),h("breaker","breaker_box_3f",x,b,y,e.breakerRig.group,{minX:_.x-.36,maxX:_.x+.36,minY:m-.42,maxY:m+.42,minZ:_.z-.36,maxZ:_.z+.36})}const f=Ji[1];if(Math.abs(f-t.position.y)<=2.2&&!this.exitOpened){const _=e.exitRig.position,m=this.buildRemainingLocksSublabel(),p=n.hasItem("bolt_cutters"),x=n.hasItem("exit_key"),b=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked;let y,E,v;!this.locks.chainCut&&p?(y="[E] 用断线钳剪断铁链",E=m,v=!0):!this.locks.mainUnlocked&&x?(y="[E] 用大门钥匙解开主锁",E=m,v=!0):b?(y="[E] 推开大门逃生！",E="三道门锁已全部解除，立刻逃离老宅！",v=!0):(y="[大门已上锁]",E=m,v=!1),h("exit","main_exit_1f",y,E,v,e.exitRig.group,{minX:_.x-.95,maxX:_.x+.95,minY:f+.2,maxY:f+2.4,minZ:_.z-.28,maxZ:_.z+.28})}if(c.length===0)return this.clearHighlight(n),null;c.sort((_,m)=>m.score-_.score);const g=c[0].target;return this.applyTargetHighlight(g,e,n),g}interact(t,e,n,i,o){if(!t)return{handled:!1};const r=(l,c,h,d)=>{const u={type:l,position:{x:c.x,y:c.y,z:c.z},floor:h,radius:d,timestamp:fc()};return o.emitSound(u),u},a=(l,c)=>{o.onToast?.(l,c)};switch(t.kind){case"wardrobe":case"bed":{const l=n.hideSpots.find(f=>f.id===t.id&&(f.type==="wardrobe"||f.type==="bed"));if(!l)return{handled:!1};const c=l.type==="bed",h=e.hidingType===l.type;if(o.onToggleWardrobe?.(l)===!1)return{handled:!1};o.audio?.playWardrobeToggle();const u=c?h?"已爬出床底":"已钻入床底躲藏（按 E 爬出，屏住呼吸）":h?"已走出衣柜":"已躲入衣柜（按 E 走出，切勿发出声响）";return a(u,"info"),{handled:!0,toast:u,tone:"info"}}case"item":{const l=i.getItemByUid(t.id);if(!l||!i.isItemPickable(l,n.drawers))return{handled:!1};const c=i.pickupItem(t.id);if(!c.ok||!c.itemId){const u=c.reason??"背包已满（按 G 丢弃当前物品）";return a(u,"warning"),{handled:!1,toast:u,tone:"warning"}}i.setHighlightedItem(null),o.audio?.playItemPickup();const h=cn[c.itemId],d=`已拾取【${h.name}】— ${h.shortDesc}`;return a(d,"success"),{handled:!0,toast:d,tone:"success"}}case"drawer":{const l=n.drawers.find(u=>u.id===t.id);if(!l)return{handled:!1};const c=n.toggleDrawer(l.id);o.audio?.playDrawerSlide();const h=r("drawer_slide",l.closedPos,l.floor,xn.drawerSlide),d=c?`拉开了${l.name}`:`关上了${l.name}`;return a(d,"info"),{handled:!0,toast:d,tone:"info",soundEvent:h}}case"door":{const l=n.doors.find(u=>u.id===t.id);if(!l)return{handled:!1};const c=!l.isOpen;n.setDoorOpen(l.id,c),o.audio?.playDoorCreak(t.distance);const h=r("door_creak",l.centerPos,l.floor,xn.doorCreak),d=c?`推开了${l.name}`:`关上了${l.name}`;return a(d,"info"),{handled:!0,toast:d,tone:"info",soundEvent:h}}case"crate":{if(this.crateOpened)return{handled:!1};if(!i.hasItem("crowbar")){const h="封死的木箱需要【撬棍】才能撬开（搜寻 1F 厨房/储藏室）";return a(h,"warning"),{handled:!1,toast:h,tone:"warning"}}i.consumeItem("crowbar"),this.crateOpened=!0,n.setCrateOpened(!0),i.revealCrateItems(),this.clearHighlight(i),o.audio?.playPryCrate();const l=r("pry_crate",n.crateRig.position,2,xn.pryCrate),c="撬开了木箱！里面藏着【大门钥匙】！（巨大声响可能引来巡逻者）";return a(c,"success"),{handled:!0,toast:c,tone:"success",soundEvent:l}}case"breaker":{if(!this.fuseInstalled){if(!i.hasItem("fuse")){const d="3F 配电箱缺少【保险丝】，请先在 2F 搜寻";return a(d,"warning"),{handled:!1,toast:d,tone:"warning"}}i.consumeItem("fuse"),this.fuseInstalled=!0,n.setBreakerState(!0,!1),o.audio?.playBreakerSwitch(!1);const c=r("breaker_switch",n.breakerRig.position,3,xn.unlockDoor),h="已装入【保险丝】！再次按 E 拉下配电闸以升起 1F 防盗铁闸";return a(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:c}}if(!this.locks.shutterOpen){this.locks.shutterOpen=!0,n.setBreakerState(!0,!0),n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playBreakerSwitch(!0);const c=r("breaker_switch",n.breakerRig.position,3,xn.breakerSwitch),h="配电闸已合上！1F 防盗铁闸轰鸣升起！（快躲避巡逻者！）";return a(h,"success"),{handled:!0,toast:h,tone:"success",soundEvent:c}}const l="配电箱已通电，1F 防盗铁闸已升起";return a(l,"info"),{handled:!1,toast:l,tone:"info"}}case"exit":{if(this.exitOpened)return{handled:!1};if(!this.locks.chainCut&&i.hasItem("bolt_cutters")){i.consumeItem("bolt_cutters"),this.locks.chainCut=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playCutChain();const c=r("cut_chain",n.exitRig.position,1,xn.cutChain),d=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"剪断了铁链挂锁！所有门锁已解除，再次按 E 推开大门逃生！":"用断线钳剪断了铁链挂锁！（金属断裂声响极大！）";return a(d,"success"),{handled:!0,toast:d,tone:"success",soundEvent:c}}if(!this.locks.mainUnlocked&&i.hasItem("exit_key")){i.consumeItem("exit_key"),this.locks.mainUnlocked=!0,n.setExitLockVisuals(this.getLocks(),this.exitOpened),o.audio?.playUnlockDoor();const c=r("unlock_door",n.exitRig.position,1,xn.unlockDoor),d=this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked?"解开了主大门锁芯！所有门锁已解除，再次按 E 推开大门逃生！":"用大门钥匙解开了主大门锁芯！";return a(d,"success"),{handled:!0,toast:d,tone:"success",soundEvent:c}}if(this.locks.shutterOpen&&this.locks.chainCut&&this.locks.mainUnlocked){this.exitOpened=!0,n.setExitLockVisuals(this.getLocks(),!0),this.clearHighlight(i),o.audio?.playDoorCreak(.5),o.audio?.playEscapeChime();const c=r("door_creak",n.exitRig.position,1,xn.doorCreak),h="大门敞开！你成功逃出了空谷凶宅！";return a(h,"success"),o.onEscaped?.(),{handled:!0,toast:h,tone:"success",soundEvent:c,escaped:!0}}const l=`大门仍被锁死 — ${this.buildRemainingLocksSublabel()}`;return a(l,"warning"),{handled:!1,toast:l,tone:"warning"}}case"revive":return{handled:!1}}}dropSelectedItem(t,e,n,i,o){if(t.hidingType==="wardrobe"||t.hidingType==="bed"){const d=t.hidingType==="bed"?"床底空间狭窄，无法丢弃物品，请先按 E 爬出":"衣柜内空间狭窄，无法丢弃物品";return o.onToast?.(d,"warning"),{dropped:null,toast:d}}if(n.getSelectedItem()===null)return{dropped:null};const r=this.computeSafeDropPosition(t,e,i),a=n.dropSelectedItem(r,t.floor);if(!a)return{dropped:null};o.audio?.playItemDrop();const l={type:"item_drop",position:{...a.position},floor:a.floor,radius:xn.itemDrop,timestamp:fc()};o.emitSound(l);const h=`丢弃了【${cn[a.itemId].name}】（坠落声响引来了巡逻者注意！）`;return o.onToast?.(h,"warning"),{dropped:a,toast:h,soundEvent:l}}reset(t,e,n){this.clearHighlight(e),this.locks={shutterOpen:!1,chainCut:!1,mainUnlocked:!1},this.fuseInstalled=!1,this.crateOpened=!1,this.exitOpened=!1,t.resetDynamicWorld(),t.setCrateOpened(!1),t.setBreakerState(!1,!1),t.setExitLockVisuals(this.getLocks(),!1);const i=Jg(t.itemSpawns,n);return this.currentPlacements=i,e.spawnItems(i),e.syncDrawerItems(t.drawers),i}applyRemoteCrateOpened(t,e){this.crateOpened||(this.crateOpened=!0,t.setCrateOpened(!0),e.revealCrateItems())}applyRemoteBreakerState(t,e,n){e&&(this.fuseInstalled=!0),n&&(this.locks.shutterOpen=!0),t.setBreakerState(this.fuseInstalled,this.locks.shutterOpen),t.setExitLockVisuals(this.getLocks(),this.exitOpened)}applyRemoteExitLocks(t,e,n){e.shutterOpen!==void 0&&(this.locks.shutterOpen=e.shutterOpen),e.chainCut!==void 0&&(this.locks.chainCut=e.chainCut),e.mainUnlocked!==void 0&&(this.locks.mainUnlocked=e.mainUnlocked),n!==void 0&&(this.exitOpened=n),t.setBreakerState(this.fuseInstalled,this.locks.shutterOpen),t.setExitLockVisuals(this.getLocks(),this.exitOpened)}clearHighlight(t){if(t?.setHighlightedItem(null),this.highlightSwaps.length>0){for(const e of this.highlightSwaps){e.mesh.material=e.originalMaterial;for(const n of e.clonedMaterials)n.dispose()}this.highlightSwaps=[]}this.highlightedObject=null}dispose(t){this.clearHighlight(t)}buildRemainingLocksSublabel(){const t=[];return this.locks.shutterOpen||t.push("防盗铁闸(3F配电箱)"),this.locks.chainCut||t.push("铁链挂锁(断线钳)"),this.locks.mainUnlocked||t.push("主门锁芯(大门钥匙)"),t.length>0?`剩余未解：${t.join(" · ")}`:"三道门锁已全部解除"}computeSafeDropPosition(t,e,n){const i=t.position.y+.02,o=Math.hypot(n.x,n.z),r=o>1e-4?n.x/o:-Math.sin(t.yaw),a=o>1e-4?n.z/o:-Math.cos(t.yaw),l=[.68,.44,.24,0];for(const c of l){const h={x:t.position.x+r*c,y:i,z:t.position.z+a*c},d={x:h.x,y:i+.25,z:h.z};if(!e.colliders.some(f=>f.enabled&&jg(d,f,.12)))return h}return{x:t.position.x,y:i,z:t.position.z}}applyTargetHighlight(t,e,n){if(t.kind==="item"){this.clearHighlight(),n.setHighlightedItem(t.id);return}if(n.setHighlightedItem(null),this.highlightedObject===t.object3D)return;this.clearHighlight();const i=new Set([e.breakerRig.statusLightMat,e.exitRig.shutterLightMat,e.exitRig.lockLightMat]),o=[];t.object3D.traverse(r=>{if(!(r instanceof st))return;const a=r.material;if(Array.isArray(a)){const l=[],c=[];let h=!1;for(const d of a)if(d instanceof Lt&&!i.has(d)){const u=d.clone();u.emissive.lerp(uc,.55),u.emissiveIntensity=Math.max(d.emissiveIntensity+.26,.34),l.push(u),c.push(u),h=!0}else l.push(d);h&&(r.material=l,o.push({mesh:r,originalMaterial:a,clonedMaterials:c}))}else if(a instanceof Lt&&!i.has(a)){const l=a.clone();l.emissive.lerp(uc,.55),l.emissiveIntensity=Math.max(a.emissiveIntensity+.26,.34),r.material=l,o.push({mesh:r,originalMaterial:a,clonedMaterials:[l]})}}),this.highlightedObject=t.object3D,this.highlightSwaps=o}}const i_=[{urls:"stun:stun.l.google.com:19302"},{urls:"stun:stun1.l.google.com:19302"}];class s_{callbacks;pc=null;isPolite=!0;makingOffer=!1;ignoreOffer=!1;peerPresent=!1;pendingIceCandidates=[];localStream=null;localSource=null;localAnalyser=null;localTimeDomain=null;localAudioSender=null;remoteStream=null;hiddenAudioEl=null;remoteSource=null;remoteFilter=null;remotePanner=null;remoteGain=null;remoteAnalyser=null;remoteTimeDomain=null;remoteSpatialBuilt=!1;micEnabled=!1;micMuted=!1;voiceMode="spatial";voiceAttractsStalker=!0;localLevel=0;remoteLevel=0;peerConnected=!1;remoteHasAudio=!1;lastError=null;shoutSustainTimer=0;shoutCooldown=0;disposed=!1;constructor(t){this.callbacks=t}isSupported(){return typeof window<"u"&&typeof RTCPeerConnection<"u"&&typeof navigator<"u"&&!!navigator.mediaDevices?.getUserMedia}setVoiceAttractsStalker(t){this.voiceAttractsStalker=t}setVoiceMode(t){this.voiceMode=t}toggleVoiceMode(){return this.voiceMode=this.voiceMode==="spatial"?"radio":"spatial",this.voiceMode}getSnapshot(){return{supported:this.isSupported(),micEnabled:this.micEnabled,micMuted:this.micMuted,voiceMode:this.voiceMode,voiceAttractsStalker:this.voiceAttractsStalker,localLevel:this.localLevel,remoteLevel:this.remoteLevel,peerConnected:this.peerConnected,remoteHasAudio:this.remoteHasAudio,error:this.lastError}}startPeerSession(t){if(!(this.disposed||!this.isSupported())){if(this.isPolite=t==="guest",this.peerPresent=!0,this.ensurePeerConnection(),this.pc&&!this.localAudioSender&&!this.pc.getTransceivers().some(n=>n.receiver.track?.kind==="audio"||n.sender.track?.kind==="audio"))try{this.pc.addTransceiver("audio",{direction:"sendrecv"})}catch{}this.localStream&&this.pc&&this.attachLocalTracksToPeer(),t==="host"?this.negotiateOffer():this.callbacks.sendSignal({signalType:"voice_hello"})}}endPeerSession(){if(this.peerPresent=!1,this.peerConnected=!1,this.remoteHasAudio=!1,this.remoteLevel=0,this.pendingIceCandidates=[],this.teardownRemoteAudio(),this.pc){try{this.pc.onicecandidate=null,this.pc.ontrack=null,this.pc.onconnectionstatechange=null,this.pc.onnegotiationneeded=null,this.pc.close()}catch{}this.pc=null,this.localAudioSender=null}}async enableMic(){if(this.disposed)return!1;if(!this.isSupported())return this.lastError="当前浏览器不支持麦克风语音（需 HTTPS 环境）",this.callbacks.onToast?.(this.lastError,"warn"),!1;if(this.localStream&&this.micEnabled)return this.setMicMuted(!1),!0;try{const t=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0,autoGainControl:!0},video:!1});if(this.disposed){for(const e of t.getTracks())e.stop();return!1}return this.localStream=t,this.micEnabled=!0,this.micMuted=!1,this.lastError=null,this.setupLocalAnalyser(),this.peerPresent&&(this.ensurePeerConnection(),this.attachLocalTracksToPeer(),this.negotiateOffer()),this.callbacks.onToast?.("麦克风已开启（按 V 静音，按 B 切换 3D近距/对讲）","success"),!0}catch(t){const e=t instanceof DOMException?t.name:"";return e==="NotAllowedError"||e==="PermissionDeniedError"?this.lastError="麦克风权限被拒绝，可在浏览器地址栏重新允许":e==="NotFoundError"||e==="DevicesNotFoundError"?this.lastError="未检测到可用麦克风设备":this.lastError="无法开启麦克风，请检查系统音频权限",this.callbacks.onToast?.(this.lastError,"warn"),!1}}disableMic(){if(this.localStream){for(const t of this.localStream.getTracks())try{t.stop()}catch{}this.localStream=null}if(this.localAudioSender&&this.pc)try{this.localAudioSender.replaceTrack(null)}catch{}if(this.localSource){try{this.localSource.disconnect()}catch{}this.localSource=null}this.localAnalyser=null,this.localTimeDomain=null,this.micEnabled=!1,this.micMuted=!1,this.localLevel=0}setMicMuted(t){if(this.micMuted=t,this.localStream)for(const e of this.localStream.getAudioTracks())e.enabled=!t;t&&(this.localLevel=0,this.shoutSustainTimer=0)}async toggleMic(){if(!this.micEnabled){await this.enableMic();return}this.setMicMuted(!this.micMuted),this.callbacks.onToast?.(this.micMuted?"麦克风已静音":"麦克风已取消静音","info")}async handleSignal(t){if(this.disposed||!this.isSupported())return;if(t.signalType==="voice_hello"){this.peerPresent&&!this.isPolite&&(this.ensurePeerConnection(),this.negotiateOffer());return}this.ensurePeerConnection();const e=this.pc;if(e)try{if(t.signalType==="offer"||t.signalType==="answer"){const n=t.sdp,i=n.type==="offer"&&(this.makingOffer||e.signalingState!=="stable");if(this.ignoreOffer=!this.isPolite&&i,this.ignoreOffer)return;if(await e.setRemoteDescription(n),await this.flushPendingIce(),n.type==="offer"){this.localStream&&this.attachLocalTracksToPeer();const o=await e.createAnswer();await e.setLocalDescription(o),e.localDescription&&this.callbacks.sendSignal({signalType:"answer",sdp:e.localDescription.toJSON()})}}else if(t.signalType==="ice")if(!e.remoteDescription)this.pendingIceCandidates.push(t.candidate);else try{await e.addIceCandidate(t.candidate)}catch{this.ignoreOffer}}catch{}}update(t,e,n,i,o,r,a,l,c){if(this.disposed)return;const h=_t(t,0,.2);if(this.localStream&&!this.localAnalyser&&this.setupLocalAnalyser(),this.remoteStream&&!this.remoteSpatialBuilt&&this.setupRemoteSpatialGraph(),this.shoutCooldown=Math.max(0,this.shoutCooldown-h),this.micEnabled&&!this.micMuted&&this.localAnalyser&&this.localTimeDomain){const b=this.measureRms(this.localAnalyser,this.localTimeDomain),y=_t(b*3.4,0,1);this.localLevel=mt(this.localLevel,y,Math.min(1,h*18)),e&&this.voiceAttractsStalker&&y>.26?(this.shoutSustainTimer+=h,this.shoutSustainTimer>=.16&&this.shoutCooldown<=0&&(this.shoutSustainTimer=0,this.shoutCooldown=1.45,this.callbacks.onShoutDetected?.(y))):this.shoutSustainTimer=Math.max(0,this.shoutSustainTimer-h*2)}else this.localLevel=mt(this.localLevel,0,Math.min(1,h*14)),this.shoutSustainTimer=0;if(this.remoteAnalyser&&this.remoteTimeDomain&&this.remoteHasAudio){const b=this.measureRms(this.remoteAnalyser,this.remoteTimeDomain),y=_t(b*3.6,0,1);this.remoteLevel=mt(this.remoteLevel,y,Math.min(1,h*18))}else this.remoteLevel=mt(this.remoteLevel,0,Math.min(1,h*12));const d=this.callbacks.getAudioContext();if(!d||d.state!=="running")return;const u=d.currentTime,f=d.listener,g=Math.cos(o),_=-Math.sin(i)*g,m=Math.sin(o),p=-Math.cos(i)*g;try{f.positionX?(f.positionX.setTargetAtTime(n.x,u,.03),f.positionY.setTargetAtTime(n.y,u,.03),f.positionZ.setTargetAtTime(n.z,u,.03),f.forwardX.setTargetAtTime(_,u,.03),f.forwardY.setTargetAtTime(m,u,.03),f.forwardZ.setTargetAtTime(p,u,.03),f.upX.setTargetAtTime(0,u,.03),f.upY.setTargetAtTime(1,u,.03),f.upZ.setTargetAtTime(0,u,.03)):(f.setPosition(n.x,n.y,n.z),f.setOrientation(_,m,p,0,1,0))}catch{}if(!this.remotePanner||!this.remoteFilter||!this.remoteGain)return;if(c){this.remoteGain.gain.setTargetAtTime(0,u,.04);return}if(e&&this.voiceMode==="spatial"&&a!==null&&a){const b=Math.abs(l-r),y=b===0?16500:b===1?1280:680,E=b===0?1.05:b===1?.82:.62;this.remoteFilter.type="lowpass",this.remoteFilter.frequency.setTargetAtTime(y,u,.08),this.remoteFilter.Q.setTargetAtTime(.7,u,.08),this.remoteGain.gain.setTargetAtTime(E,u,.06);try{this.remotePanner.positionX?(this.remotePanner.positionX.setTargetAtTime(a.x,u,.04),this.remotePanner.positionY.setTargetAtTime(a.y+1.55,u,.04),this.remotePanner.positionZ.setTargetAtTime(a.z,u,.04)):this.remotePanner.setPosition(a.x,a.y+1.55,a.z)}catch{}}else{this.remoteFilter.type="lowpass",this.remoteFilter.frequency.setTargetAtTime(e?4600:18e3,u,.08),this.remoteFilter.Q.setTargetAtTime(e?1.2:.7,u,.08),this.remoteGain.gain.setTargetAtTime(.95,u,.06);try{this.remotePanner.positionX?(this.remotePanner.positionX.setTargetAtTime(n.x,u,.04),this.remotePanner.positionY.setTargetAtTime(n.y,u,.04),this.remotePanner.positionZ.setTargetAtTime(n.z,u,.04)):this.remotePanner.setPosition(n.x,n.y,n.z)}catch{}}}dispose(){this.disposed=!0,this.disableMic(),this.endPeerSession()}ensurePeerConnection(){if(this.pc||!this.isSupported())return;const t=new RTCPeerConnection({iceServers:i_});this.pc=t,t.onicecandidate=e=>{e.candidate&&this.callbacks.sendSignal({signalType:"ice",candidate:e.candidate.toJSON()})},t.onconnectionstatechange=()=>{const e=t.connectionState;this.peerConnected=e==="connected",e==="failed"?this.lastError="语音 P2P 连接受限（游戏同步不受影响）":e==="connected"&&(this.lastError=null)},t.ontrack=e=>{const n=e.streams[0]??new MediaStream([e.track]);this.remoteStream=n,this.remoteHasAudio=!0,this.setupRemoteSpatialGraph()}}attachLocalTracksToPeer(){if(!this.pc||!this.localStream)return;const t=this.localStream.getAudioTracks()[0];if(!t)return;if(t.enabled=!this.micMuted,this.localAudioSender){this.localAudioSender.replaceTrack(t).catch(()=>{});return}const e=this.pc.getSenders().find(n=>n.track?.kind==="audio"||n.track===null);e?(this.localAudioSender=e,e.replaceTrack(t).catch(()=>{})):this.localAudioSender=this.pc.addTrack(t,this.localStream)}async negotiateOffer(){if(!(!this.pc||!this.peerPresent||this.makingOffer))try{this.makingOffer=!0;const t=await this.pc.createOffer();if(this.pc.signalingState!=="stable")return;await this.pc.setLocalDescription(t),this.pc.localDescription&&this.callbacks.sendSignal({signalType:"offer",sdp:this.pc.localDescription.toJSON()})}catch{}finally{this.makingOffer=!1}}async flushPendingIce(){if(!this.pc||!this.pc.remoteDescription)return;const t=this.pendingIceCandidates.splice(0);for(const e of t)try{await this.pc.addIceCandidate(e)}catch{}}setupLocalAnalyser(){if(!this.localStream)return;const t=this.callbacks.getAudioContext();if(t)try{const e=t.createMediaStreamSource(this.localStream),n=t.createAnalyser();n.fftSize=256,n.smoothingTimeConstant=.72,e.connect(n),this.localSource=e,this.localAnalyser=n,this.localTimeDomain=new Uint8Array(new ArrayBuffer(n.fftSize))}catch{}}setupRemoteSpatialGraph(){if(!this.remoteStream)return;if(!this.hiddenAudioEl&&typeof document<"u"){const e=document.createElement("audio");e.autoplay=!0,e.muted=!0,e.setAttribute("playsinline","true"),e.style.display="none",document.body.appendChild(e),this.hiddenAudioEl=e}this.hiddenAudioEl&&(this.hiddenAudioEl.srcObject=this.remoteStream,this.hiddenAudioEl.play().catch(()=>{}));const t=this.callbacks.getAudioContext();if(!(!t||this.remoteSpatialBuilt))try{const e=t.createMediaStreamSource(this.remoteStream),n=t.createBiquadFilter();n.type="lowpass",n.frequency.value=16500;const i=t.createPanner();i.panningModel="HRTF",i.distanceModel="inverse",i.refDistance=2.2,i.maxDistance=24,i.rolloffFactor=1.35;const o=t.createGain();o.gain.value=1;const r=t.createAnalyser();r.fftSize=256,r.smoothingTimeConstant=.72,e.connect(r),e.connect(n),n.connect(i),i.connect(o),o.connect(t.destination),this.remoteSource=e,this.remoteFilter=n,this.remotePanner=i,this.remoteGain=o,this.remoteAnalyser=r,this.remoteTimeDomain=new Uint8Array(new ArrayBuffer(r.fftSize)),this.remoteSpatialBuilt=!0}catch{this.hiddenAudioEl&&(this.hiddenAudioEl.muted=!1)}}teardownRemoteAudio(){for(const t of[this.remoteSource,this.remoteFilter,this.remotePanner,this.remoteGain,this.remoteAnalyser])if(t)try{t.disconnect()}catch{}this.remoteSource=null,this.remoteFilter=null,this.remotePanner=null,this.remoteGain=null,this.remoteAnalyser=null,this.remoteTimeDomain=null,this.remoteSpatialBuilt=!1,this.remoteStream=null,this.hiddenAudioEl&&(this.hiddenAudioEl.srcObject=null,this.hiddenAudioEl.remove(),this.hiddenAudioEl=null)}measureRms(t,e){t.getByteTimeDomainData(e);let n=0;for(let i=0;i<e.length;i+=1){const o=(e[i]-128)/128;n+=o*o}return Math.sqrt(n/e.length)}}const o_="wss://hollow-manor-866372976241.asia-southeast1.run.app/ws",r_=8500,a_=1e4;function l_(){if(typeof window>"u")return"ws://127.0.0.1:8080/ws";const t=new URLSearchParams(window.location.search).get("ws");if(t&&(t.startsWith("ws://")||t.startsWith("wss://")))return t;const e=window.location.hostname;if(e.endsWith(".github.io"))return o_;const n=window.location.protocol==="https:"?"wss:":"ws:";return(e==="127.0.0.1"||e==="localhost")&&(window.location.port==="5173"||window.location.port==="4173")?`ws://${e}:8080/ws`:`${n}//${window.location.host}/ws`}class c_{url;callbacks;ws=null;connectPromise=null;pingTimer=null;lastPingSentAt=0;state={status:"disconnected",peerId:null,roomCode:null,role:null,members:[],voiceAttractsStalker:!0,inMatch:!1,pingMs:null,errorMessage:null};constructor(t,e){this.callbacks=t,this.url=e??l_()}getState(){return{...this.state,members:this.state.members.map(t=>({...t}))}}async connect(){if(!(this.ws&&this.ws.readyState===WebSocket.OPEN))return this.connectPromise?this.connectPromise:(this.updateState({status:"connecting",errorMessage:null}),this.connectPromise=new Promise((t,e)=>{let n=!1;const i=new WebSocket(this.url);this.ws=i;const o=window.setTimeout(()=>{if(n)return;n=!0,this.connectPromise=null;try{i.close()}catch{}const r="连接联机房间服务器超时，请检查网络或代理设置";this.updateState({status:"error",errorMessage:r}),this.callbacks.onError(r),e(new Error(r))},r_);i.addEventListener("open",()=>{n||(n=!0,window.clearTimeout(o),this.connectPromise=null,this.updateState({status:"connected",errorMessage:null}),this.startPingLoop(),t())}),i.addEventListener("message",r=>{this.handleRawMessage(String(r.data))}),i.addEventListener("error",()=>{if(!n){n=!0,window.clearTimeout(o),this.connectPromise=null;const r="无法连接到联机服务器（若未挂代理，可能需要可访问服务器网络）";this.updateState({status:"error",errorMessage:r}),this.callbacks.onError(r),e(new Error(r))}}),i.addEventListener("close",()=>{window.clearTimeout(o),this.stopPingLoop();const r=this.state.roomCode!==null,a=this.state.members.length>1;if(this.ws=null,this.connectPromise=null,!n){n=!0;const c="与联机服务器的连接已关闭";this.updateState({status:"error",errorMessage:c}),e(new Error(c));return}const l=this.state.members.find(c=>c.peerId!==this.state.peerId);this.updateState({status:"disconnected",peerId:null,roomCode:null,role:null,members:[],inMatch:!1,pingMs:null}),r&&a&&l&&this.callbacks.onPeerLeft(l.peerId,"connection_closed",!1)})}),this.connectPromise)}disconnect(){if(this.stopPingLoop(),this.ws){const t=this.ws;this.ws=null;try{t.close(1e3,"client_disconnect")}catch{}}this.connectPromise=null,this.updateState({status:"disconnected",peerId:null,roomCode:null,role:null,members:[],inMatch:!1,pingMs:null,errorMessage:null})}async createRoom(t,e){await this.connect(),this.send({type:"create_room",name:t,voiceAttractsStalker:e})}async joinRoom(t,e){await this.connect(),this.send({type:"join_room",code:t.trim().toUpperCase(),name:e})}leaveRoom(){this.ws&&this.ws.readyState===WebSocket.OPEN&&this.send({type:"leave_room"}),this.updateState({status:this.ws&&this.ws.readyState===WebSocket.OPEN?"connected":"disconnected",roomCode:null,role:null,members:[],inMatch:!1})}setRoomOptions(t){this.send({type:"set_room_options",voiceAttractsStalker:t})}startMatch(t,e=!1){this.send({type:"start_match",seed:t,allowSolo:e})}returnToLobby(){this.send({type:"return_to_lobby"})}sendPlayerPose(t){this.send({type:"player_pose",payload:t})}sendWorldTick(t){this.send({type:"world_state",payload:t})}sendGameEvent(t){this.send({type:"game_event",payload:t})}sendRtcSignal(t){this.send({type:"rtc_signal",payload:t})}send(t){if(!(!this.ws||this.ws.readyState!==WebSocket.OPEN))try{this.ws.send(JSON.stringify(t))}catch{}}startPingLoop(){this.stopPingLoop();const t=()=>{!this.ws||this.ws.readyState!==WebSocket.OPEN||(this.lastPingSentAt=performance.now(),this.send({type:"ping",ts:Date.now()}))};t(),this.pingTimer=window.setInterval(t,a_)}stopPingLoop(){this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null)}updateState(t){this.state={...this.state,...t},this.callbacks.onStateChange(this.getState())}handleRawMessage(t){let e;try{e=JSON.parse(t)}catch{return}switch(typeof e.type=="string"?e.type:""){case"welcome":{this.updateState({peerId:String(e.peerId??"")||null});return}case"pong":{if(this.lastPingSentAt>0){const i=Math.round(performance.now()-this.lastPingSentAt);this.updateState({pingMs:Math.max(1,i)})}return}case"room_created":{const i=Array.isArray(e.members)?e.members:[];this.updateState({status:"in_room",peerId:String(e.peerId??this.state.peerId??"")||null,roomCode:String(e.code??"")||null,role:"host",members:i,voiceAttractsStalker:!!(e.voiceAttractsStalker??!0),inMatch:!1,errorMessage:null});return}case"room_joined":{const i=Array.isArray(e.members)?e.members:[];this.updateState({status:"in_room",peerId:String(e.peerId??this.state.peerId??"")||null,roomCode:String(e.code??"")||null,role:"guest",members:i,voiceAttractsStalker:!!(e.voiceAttractsStalker??!0),inMatch:e.phase==="playing",errorMessage:null});return}case"peer_joined":{const i=Array.isArray(e.members)?e.members:this.state.members,o={peerId:String(e.peerId??""),name:String(e.name??"队友"),role:"guest"};this.updateState({members:i}),this.callbacks.onPeerJoined(o,i);return}case"peer_left":{const i=Array.isArray(e.members)?e.members:[],o=!!e.promotedToHost;this.updateState({members:i,role:o?"host":this.state.role,inMatch:o?!1:this.state.inMatch}),this.callbacks.onPeerLeft(String(e.peerId??""),String(e.reason??"left"),o);return}case"room_left":{this.updateState({status:"connected",roomCode:null,role:null,members:[],inMatch:!1});return}case"room_options":{typeof e.voiceAttractsStalker=="boolean"&&this.updateState({voiceAttractsStalker:e.voiceAttractsStalker});return}case"match_start":{const i=typeof e.seed=="number"?e.seed:Date.now()%1e6,o=!!(e.voiceAttractsStalker??this.state.voiceAttractsStalker),r=Array.isArray(e.members)?e.members:this.state.members;this.updateState({inMatch:!0,voiceAttractsStalker:o,members:r,errorMessage:null}),this.callbacks.onMatchStart(i,o,r);return}case"returned_to_lobby":{const i=Array.isArray(e.members)?e.members:this.state.members;this.updateState({inMatch:!1,members:i}),this.callbacks.onReturnedToLobby();return}case"room_error":{const i=String(e.message??"房间操作失败");this.updateState({errorMessage:i}),this.callbacks.onError(i);return}case"player_pose":{e.payload&&typeof e.fromPeerId=="string"&&this.callbacks.onPlayerPose(e.fromPeerId,e.payload);return}case"world_state":{e.payload&&typeof e.fromPeerId=="string"&&this.callbacks.onWorldTick(e.fromPeerId,e.payload);return}case"game_event":{e.payload&&typeof e.fromPeerId=="string"&&this.callbacks.onGameEvent(e.fromPeerId,e.payload);return}case"rtc_signal":{e.payload&&typeof e.fromPeerId=="string"&&this.callbacks.onRtcSignal(e.fromPeerId,e.payload);return}}}}const h_={fuse:`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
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
  </svg>`},Ps={interact:`<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
  </svg>`},qe={crest:`<svg viewBox="0 0 56 56" fill="none" aria-hidden="true">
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
  </svg>`,coop:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <circle cx="7.2" cy="7.2" r="2.7" stroke="currentColor" stroke-width="1.5"/>
    <path d="M2.8 15.8C3.2 12.9 5 11.4 7.2 11.4C9.4 11.4 11.2 12.9 11.6 15.8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
    <circle cx="13.5" cy="7.8" r="2.2" stroke="currentColor" stroke-width="1.5"/>
    <path d="M11.8 11.8C12.3 11.6 12.9 11.5 13.5 11.5C15.4 11.5 16.9 12.8 17.3 15.4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,micOn:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M7.4 17.6H12.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
  </svg>`,micOff:`<svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
    <rect x="7.2" y="2.8" width="5.6" height="9.2" rx="2.8" stroke="currentColor" stroke-width="1.6"/>
    <path d="M4.8 9.8C4.8 12.8 7.1 15 10 15C12.9 15 15.2 12.8 15.2 9.8M10 15V17.6M3.5 3.5L16.5 16.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
  </svg>`};function d_(){if(typeof window>"u")return!1;const s=typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,t=typeof navigator<"u"&&typeof navigator.maxTouchPoints=="number"?navigator.maxTouchPoints:0;return s||t>0}function u_(s){if(!s)return"交互";switch(s.kind){case"item":return"拾取";case"door":return s.label.includes("关")?"关门":"开门";case"drawer":return"抽屉";case"wardrobe":return s.label.includes("走出")?"走出":"躲藏";case"bed":return s.label.includes("爬出")?"爬出":"躲藏";case"crate":return"撬箱";case"breaker":return"配电";case"revive":return"救援";case"exit":return s.label.includes("逃生")||s.label.includes("推开")?"逃生":"解锁"}}function pc(s){const t=Number.isFinite(s)?Math.max(0,Math.floor(s)):0,e=Math.floor(t/60),n=t%60;return`${String(e).padStart(2,"0")}:${String(n).padStart(2,"0")}`}function f_(s){return`#${cn[s].color.toString(16).padStart(6,"0")}`}function mc(s,t){const e=`${t}F `;return s.startsWith(e)?s.slice(e.length).trim():s}class p_{container;callbacks;abortController=new AbortController;root;dangerVignette;wardrobeOverlay;underHideOverlay;jumpScareOverlay;menuScreen;hudLayer;pauseScreen;deathScreen;winScreen;floorBadge;modeBadge;roomLabel;locksCount;lockShutterRow;lockShutterNote;lockChainRow;lockChainNote;lockMainRow;lockMainNote;pointerPill;toastEl;crosshairEl;interactPrompt;interactLabel;interactSublabel;staminaFill;staminaWrap;postureBadge;flashlightBadge;noiseIndicator;noiseBars;selectedHintWrap;selectedDesc;dropHint;slots;btnModeStandard;btnModeCoop;btnModeFree;btnStart;btnStartLabel;menuModeHint;menuTopModeChip;btnMenuGuideTop;btnMenuGuide;btnMenuMute;btnMenuTouch;btnMenuTouchLabel;menuGuideModal;btnGuideClose;lastMenuMuted=null;coopModal;btnCoopClose;coopPreView;coopLobbyView;coopNameInput;coopCodeInput;coopVoiceAttractsCreate;btnCoopCreate;btnCoopJoin;coopModalError;coopRoomCodeEl;coopPingEl;btnCoopCopyLink;coopMembersList;btnCoopLobbyMic;coopLobbyMicBar;btnCoopLobbyVoiceMode;coopVoiceAttractsRoom;btnCoopStartMatch;coopGuestWaitNote;btnCoopLeave;coopHudPanel;coopHudTeammateName;coopHudTeammateLoc;coopHudTeammateDot;coopHudRoomChip;btnHudMic;hudMicBar;btnHudVoiceMode;btnHudPing;downedBanner;downedBannerTimer;pauseSubEl;sensitivitySlider;sensitivityValue;muteButton;touchToggleButton;modeSwitchPauseButton;touchLayer;touchLookZone;touchJoystick;touchJoystickKnob;btnTouchPause;btnTouchInteract;touchInteractLabel;btnTouchSprint;btnTouchCrouch;btnTouchFlashlight;btnTouchDrop;deathTitleEl;deathCauseEl;deathTimeVal;deathLocksVal;deathSpottedVal;winTitleEl;winDescEl;winTimeVal;winSpottedVal;winLocksVal;btnRestartWin;btnTryStandardWin;currentPhase=null;selectedMenuMode="standard";currentMode="standard";toastTimer=null;jumpScareTimer=null;manualJumpScareActive=!1;sliderDragging=!1;touchMode=!1;currentSensitivity=1;joyPointerId=null;lookPointerId=null;lookLastX=0;lookLastY=0;touchSprintActive=!1;lastIsHiding=!1;lastIsWardrobeHiding=!1;lastIsCrouching=!1;lastPointerLocked=!1;lastCoopMembersKey="";lastCoopRoomCode=null;touchClickTimers=new Set;constructor(t,e){this.container=t,this.callbacks=e,this.root=document.createElement("div"),this.root.className="hm-ui-root",this.root.innerHTML=this.buildMarkup(),this.container.replaceChildren(this.root),this.dangerVignette=this.mustQuery(".hm-danger-vignette"),this.wardrobeOverlay=this.mustQuery(".hm-wardrobe-overlay"),this.underHideOverlay=this.mustQuery(".hm-underhide-overlay"),this.jumpScareOverlay=this.mustQuery(".hm-jumpscare-overlay"),this.menuScreen=this.mustQuery(".hm-screen-menu"),this.hudLayer=this.mustQuery(".hm-hud"),this.pauseScreen=this.mustQuery(".hm-screen-pause"),this.deathScreen=this.mustQuery(".hm-screen-dead"),this.winScreen=this.mustQuery(".hm-screen-escaped"),this.floorBadge=this.mustQuery('[data-hm="floor-badge"]'),this.modeBadge=this.mustQuery('[data-hm="mode-badge"]'),this.roomLabel=this.mustQuery('[data-hm="room-label"]'),this.locksCount=this.mustQuery('[data-hm="locks-count"]'),this.lockShutterRow=this.mustQuery('[data-hm="lock-shutter"]'),this.lockShutterNote=this.mustQuery('[data-hm="lock-shutter-note"]'),this.lockChainRow=this.mustQuery('[data-hm="lock-chain"]'),this.lockChainNote=this.mustQuery('[data-hm="lock-chain-note"]'),this.lockMainRow=this.mustQuery('[data-hm="lock-main"]'),this.lockMainNote=this.mustQuery('[data-hm="lock-main-note"]'),this.pointerPill=this.mustQuery(".hm-pointer-pill"),this.toastEl=this.mustQuery(".hm-toast"),this.crosshairEl=this.mustQuery(".hm-crosshair"),this.interactPrompt=this.mustQuery(".hm-interact-prompt"),this.interactLabel=this.mustQuery('[data-hm="interact-label"]'),this.interactSublabel=this.mustQuery('[data-hm="interact-sublabel"]'),this.staminaWrap=this.mustQuery(".hm-stamina-wrap"),this.staminaFill=this.mustQuery('[data-hm="stamina-fill"]'),this.postureBadge=this.mustQuery('[data-hm="posture-badge"]'),this.flashlightBadge=this.mustQuery('[data-hm="flashlight-badge"]'),this.noiseIndicator=this.mustQuery('[data-hm="noise-indicator"]'),this.noiseBars=Array.from(this.noiseIndicator.querySelectorAll(".hm-noise-bar")),this.selectedHintWrap=this.mustQuery(".hm-selected-hint"),this.selectedDesc=this.mustQuery('[data-hm="selected-desc"]'),this.dropHint=this.mustQuery('[data-hm="drop-hint"]');const n=Array.from(this.root.querySelectorAll(".hm-inv-slot")),i=o=>{const r=n[o];return{button:r,icon:r.querySelector(".hm-slot-icon"),name:r.querySelector(".hm-slot-name"),renderedItem:void 0}};this.slots=[i(0),i(1),i(2)],this.btnModeStandard=this.mustQuery("#btn-mode-standard"),this.btnModeCoop=this.mustQuery("#btn-mode-coop"),this.btnModeFree=this.mustQuery("#btn-mode-free"),this.btnStart=this.mustQuery("#btn-start"),this.btnStartLabel=this.mustQuery('[data-hm="btn-start-label"]'),this.menuModeHint=this.mustQuery('[data-hm="menu-mode-hint"]'),this.menuTopModeChip=this.mustQuery('[data-hm="menu-top-mode"]'),this.btnMenuGuideTop=this.mustQuery("#btn-menu-guide-top"),this.btnMenuGuide=this.mustQuery("#btn-menu-guide"),this.btnMenuMute=this.mustQuery("#btn-menu-mute"),this.btnMenuTouch=this.mustQuery("#btn-menu-touch"),this.btnMenuTouchLabel=this.mustQuery('[data-hm="menu-touch-label"]'),this.menuGuideModal=this.mustQuery("#menu-guide-modal"),this.btnGuideClose=this.mustQuery("#btn-guide-close"),this.coopModal=this.mustQuery("#menu-coop-modal"),this.btnCoopClose=this.mustQuery("#btn-coop-close"),this.coopPreView=this.mustQuery('[data-hm="coop-pre-view"]'),this.coopLobbyView=this.mustQuery('[data-hm="coop-lobby-view"]'),this.coopNameInput=this.mustQuery("#coop-name-input"),this.coopCodeInput=this.mustQuery("#coop-code-input"),this.coopVoiceAttractsCreate=this.mustQuery("#coop-voice-attracts-create"),this.btnCoopCreate=this.mustQuery("#btn-coop-create"),this.btnCoopJoin=this.mustQuery("#btn-coop-join"),this.coopModalError=this.mustQuery('[data-hm="coop-modal-error"]'),this.coopRoomCodeEl=this.mustQuery('[data-hm="coop-room-code"]'),this.coopPingEl=this.mustQuery('[data-hm="coop-ping"]'),this.btnCoopCopyLink=this.mustQuery("#btn-coop-copy-link"),this.coopMembersList=this.mustQuery('[data-hm="coop-members-list"]'),this.btnCoopLobbyMic=this.mustQuery("#btn-coop-lobby-mic"),this.coopLobbyMicBar=this.mustQuery('[data-hm="coop-lobby-mic-bar"]'),this.btnCoopLobbyVoiceMode=this.mustQuery("#btn-coop-lobby-voice-mode"),this.coopVoiceAttractsRoom=this.mustQuery("#coop-voice-attracts-room"),this.btnCoopStartMatch=this.mustQuery("#btn-coop-start-match"),this.coopGuestWaitNote=this.mustQuery('[data-hm="coop-guest-wait"]'),this.btnCoopLeave=this.mustQuery("#btn-coop-leave"),this.coopHudPanel=this.mustQuery(".hm-coop-panel"),this.coopHudTeammateName=this.mustQuery('[data-hm="coop-hud-name"]'),this.coopHudTeammateLoc=this.mustQuery('[data-hm="coop-hud-loc"]'),this.coopHudTeammateDot=this.mustQuery('[data-hm="coop-hud-dot"]'),this.coopHudRoomChip=this.mustQuery('[data-hm="coop-hud-room"]'),this.btnHudMic=this.mustQuery("#btn-hud-mic"),this.hudMicBar=this.mustQuery('[data-hm="hud-mic-bar"]'),this.btnHudVoiceMode=this.mustQuery("#btn-hud-voice-mode"),this.btnHudPing=this.mustQuery("#btn-hud-ping"),this.downedBanner=this.mustQuery(".hm-downed-banner"),this.downedBannerTimer=this.mustQuery('[data-hm="downed-timer"]'),this.pauseSubEl=this.mustQuery('[data-hm="pause-sub"]'),this.sensitivitySlider=this.mustQuery("#slider-sensitivity"),this.sensitivityValue=this.mustQuery('[data-hm="sensitivity-value"]'),this.muteButton=this.mustQuery("#btn-mute"),this.touchToggleButton=this.mustQuery("#btn-touch-toggle"),this.modeSwitchPauseButton=this.mustQuery("#btn-mode-switch-pause"),this.touchLayer=this.mustQuery("#touch-controls-layer"),this.touchLookZone=this.mustQuery("#touch-look-zone"),this.touchJoystick=this.mustQuery("#touch-joystick"),this.touchJoystickKnob=this.mustQuery("#touch-joystick-knob"),this.btnTouchPause=this.mustQuery("#btn-touch-pause"),this.btnTouchInteract=this.mustQuery("#btn-touch-interact"),this.touchInteractLabel=this.mustQuery('[data-hm="touch-interact-label"]'),this.btnTouchSprint=this.mustQuery("#btn-touch-sprint"),this.btnTouchCrouch=this.mustQuery("#btn-touch-crouch"),this.btnTouchFlashlight=this.mustQuery("#btn-touch-flashlight"),this.btnTouchDrop=this.mustQuery("#btn-touch-drop"),this.deathTitleEl=this.mustQuery('[data-hm="death-title"]'),this.deathCauseEl=this.mustQuery('[data-hm="death-cause"]'),this.deathTimeVal=this.mustQuery('[data-hm="death-time"]'),this.deathLocksVal=this.mustQuery('[data-hm="death-locks"]'),this.deathSpottedVal=this.mustQuery('[data-hm="death-spotted"]'),this.winTitleEl=this.mustQuery('[data-hm="win-title"]'),this.winDescEl=this.mustQuery('[data-hm="win-desc"]'),this.winTimeVal=this.mustQuery('[data-hm="win-time"]'),this.winSpottedVal=this.mustQuery('[data-hm="win-spotted"]'),this.winLocksVal=this.mustQuery('[data-hm="win-locks"]'),this.btnRestartWin=this.mustQuery("#btn-restart-win"),this.btnTryStandardWin=this.mustQuery("#btn-try-standard-win");try{const o=window.localStorage.getItem("hm_player_name");o&&(this.coopNameInput.value=o.slice(0,12))}catch{}if(this.bindEvents(),this.syncMenuModeSelection(),this.applyPhaseVisibility("menu"),this.setTouchMode(d_()),typeof window<"u"){const o=new URLSearchParams(window.location.search).get("room");o&&o.trim().length>=3&&(this.coopCodeInput.value=o.trim().toUpperCase().slice(0,6),this.selectedMenuMode="coop",this.syncMenuModeSelection(),this.setCoopModalOpen(!0))}}setTouchMode(t){const e=!!t;this.touchMode=e,this.root.classList.toggle("is-touch-mode",e),this.syncTouchToggleButton(),this.syncTouchLayerVisibility(),this.pointerPill.classList.toggle("is-visible",this.currentPhase==="playing"&&!this.lastPointerLocked&&!this.touchMode),e||this.resetTouchInputs()}isTouchMode(){return this.touchMode}update(t){this.currentSensitivity=_t(t.sensitivity,.3,2.5),this.lastPointerLocked=t.pointerLocked,this.lastIsHiding=t.isHiding,this.lastIsCrouching=t.isCrouching,this.currentPhase!==t.phase&&(this.applyPhaseVisibility(t.phase),t.phase==="dying"?this.activateJumpScareVisual(!1):(t.phase==="dead"||t.phase==="menu"||t.phase==="escaped")&&this.clearJumpScare());const n=(t.locks.shutterOpen?1:0)+(t.locks.chainCut?1:0)+(t.locks.mainUnlocked?1:0),i=t.phase==="playing",o=i&&t.isHiding&&t.hidingType==="wardrobe",r=i&&t.isHiding&&t.hidingType==="bed",a=i&&t.isHiding&&(t.hidingType==="under_furniture"||t.hidingType==="bed"),l=o||r;this.lastIsWardrobeHiding=l,this.wardrobeOverlay.classList.toggle("is-active",o),this.underHideOverlay.classList.toggle("is-active",a),l&&this.resetJoystick(),this.touchJoystick.classList.toggle("is-disabled",l),this.lastMenuMuted!==t.muted&&(this.lastMenuMuted=t.muted,this.btnMenuMute.innerHTML=t.muted?qe.soundOff:qe.soundOn,this.btnMenuMute.classList.toggle("is-muted",t.muted),this.btnMenuMute.setAttribute("aria-pressed",String(t.muted)),this.btnMenuMute.title=t.muted?"已静音（点击开启音效）":"点击静音"),(!i||t.isHiding||t.isCrouching)&&this.touchSprintActive&&this.setTouchSprint(!1),this.currentMode=t.mode;const c=t.mode==="free",h=t.mode==="coop";this.modeBadge.classList.toggle("is-visible",c||h),this.modeBadge.classList.toggle("is-coop",h);const d=h?"双人联机":"自由";if(this.modeBadge.textContent!==d&&(this.modeBadge.textContent=d),i&&!c){const u=t.stalkerFloor!==void 0?Math.abs(t.stalkerFloor-t.floor):0,f=t.stalkerDistance+u*5,g=f<12?_t((12-f)/9.2,0,1):0,_=t.stalkerState==="chase"||t.stalkerState==="attacking",m=_?Math.max(g,.58):g;this.dangerVignette.classList.add("is-active"),this.dangerVignette.classList.toggle("is-chase",_),this.dangerVignette.style.setProperty("--hm-danger",m.toFixed(3))}else this.dangerVignette.classList.remove("is-active","is-chase"),this.dangerVignette.style.setProperty("--hm-danger","0");if(i||t.phase==="paused"){const u=`${t.floor}F`;this.floorBadge.textContent!==u&&(this.floorBadge.textContent=u);const f=mc(t.roomName,t.floor);this.roomLabel.textContent!==f&&(this.roomLabel.textContent=f);const g=`${n} / 3`;this.locksCount.textContent!==g&&(this.locksCount.textContent=g),this.lockShutterRow.classList.toggle("is-done",t.locks.shutterOpen),this.lockShutterRow.classList.toggle("is-progress",!t.locks.shutterOpen&&t.fuseInstalled);const _=t.locks.shutterOpen?"已升起":t.fuseInstalled?"已装保险丝·待拉闸":"需3F通电";this.lockShutterNote.textContent!==_&&(this.lockShutterNote.textContent=_),this.lockChainRow.classList.toggle("is-done",t.locks.chainCut);const m=t.locks.chainCut?"已剪断":"需断线钳";this.lockChainNote.textContent!==m&&(this.lockChainNote.textContent=m),this.lockMainRow.classList.toggle("is-done",t.locks.mainUnlocked),this.lockMainRow.classList.toggle("is-progress",!t.locks.mainUnlocked&&t.crateOpened);const p=t.locks.mainUnlocked?"已开锁":t.crateOpened?"木箱已撬开":"需大门钥匙";this.lockMainNote.textContent!==p&&(this.lockMainNote.textContent=p),this.pointerPill.classList.toggle("is-visible",i&&!t.pointerLocked&&!this.touchMode);const x=i?t.target:null;if(this.crosshairEl.classList.toggle("has-target",x!==null),this.crosshairEl.classList.toggle("is-blocked",x!==null&&!x.canAct),x){this.interactPrompt.classList.add("is-visible"),this.interactPrompt.classList.toggle("is-blocked",!x.canAct),this.interactLabel.textContent!==x.label&&(this.interactLabel.textContent=x.label);const k=x.sublabel??"";this.interactSublabel.textContent!==k&&(this.interactSublabel.textContent=k),this.interactSublabel.classList.toggle("is-empty",k.length===0)}else this.interactPrompt.classList.remove("is-visible","is-blocked");const b=u_(x);this.touchInteractLabel.textContent!==b&&(this.touchInteractLabel.textContent=b),this.btnTouchInteract.classList.toggle("is-ready",!!x?.canAct),this.btnTouchInteract.classList.toggle("is-blocked",!!(x&&!x.canAct)),this.btnTouchCrouch.classList.toggle("is-active",t.isCrouching),this.btnTouchCrouch.setAttribute("aria-pressed",String(t.isCrouching)),this.btnTouchFlashlight.classList.toggle("is-active",t.flashlightOn),this.btnTouchFlashlight.setAttribute("aria-pressed",String(t.flashlightOn));const y=t.inventory.selectedItem!==null;this.btnTouchDrop.classList.toggle("is-ready",y),this.btnTouchDrop.classList.toggle("is-empty",!y);const E=t.maxStamina>0?_t(t.stamina/t.maxStamina*100,0,100):0;this.staminaFill.style.width=`${E.toFixed(1)}%`,this.staminaWrap.classList.toggle("is-low",E<25),this.staminaWrap.classList.toggle("is-warn",E>=25&&E<45);let v="站立",A="stand";t.isHiding?(v=t.hidingType==="wardrobe"?"躲藏中·衣柜":t.hidingType==="bed"?"躲藏中·床底":"躲藏中·隐蔽处",A="hiding"):t.isCrouching&&(v="蹲伏静音",A="crouch"),this.postureBadge.textContent!==v&&(this.postureBadge.textContent=v),this.postureBadge.dataset.mode!==A&&(this.postureBadge.dataset.mode=A);const w=t.flashlightOn?"[F] 手电: 开":"[F] 手电: 关";this.flashlightBadge.textContent!==w&&(this.flashlightBadge.textContent=w),this.flashlightBadge.classList.toggle("is-on",t.flashlightOn);const S=_t(t.noiseAlertLevel,0,1),M=S>.06;this.noiseIndicator.classList.toggle("is-active",M),this.noiseIndicator.classList.toggle("is-loud",S>.52);const P=[_t(.22+S*.78,.22,1),_t(.28+S*.92,.28,1),_t(.2+S*.72,.2,1)];for(let k=0;k<this.noiseBars.length;k++)this.noiseBars[k].style.transform=`scaleY(${P[k].toFixed(2)})`;for(let k=0;k<3;k++){const z=this.slots[k],F=t.inventory.slots[k],N=t.inventory.selectedIndex===k;if(z.button.classList.toggle("is-selected",N),z.button.classList.toggle("has-item",F!==null),z.renderedItem!==F)if(z.renderedItem=F,F){const G=cn[F];z.icon.innerHTML=h_[F],z.icon.style.color=f_(F),z.name.textContent=G.name}else z.icon.innerHTML="",z.icon.style.color="",z.name.textContent="空"}const D=t.inventory.selectedItem;if(D){const k=cn[D].shortDesc;this.selectedDesc.textContent!==k&&(this.selectedDesc.textContent=k),this.selectedHintWrap.classList.add("is-visible"),this.dropHint.classList.add("is-visible")}else this.selectedHintWrap.classList.remove("is-visible"),this.dropHint.classList.remove("is-visible")}if(t.phase==="paused"){const u=_t(t.sensitivity,.3,2.5);if(!this.sliderDragging){const p=Number.parseFloat(this.sensitivitySlider.value);Math.abs(p-u)>.005&&(this.sensitivitySlider.value=u.toFixed(2))}const f=`${u.toFixed(2)}×`;this.sensitivityValue.textContent!==f&&(this.sensitivityValue.textContent=f);const g=t.muted?"音效：已静音（点击开启）":"音效：已开启（点击静音）";this.muteButton.textContent!==g&&(this.muteButton.textContent=g),this.muteButton.classList.toggle("is-muted",t.muted),this.muteButton.setAttribute("aria-pressed",String(t.muted));const _=h?"联机对局进行中：注意暂停菜单不会冻结古宅中的追猎者！":c?"自由探索模式（无追猎者），随时可切回标准模式。":"屏住呼吸，黑暗中的脚步尚未远去。";this.pauseSubEl.textContent!==_&&(this.pauseSubEl.textContent=_);const m=h?"退出联机房间返回主界面":c?"切为标准模式（开启追猎者）":"切为自由模式（无追猎者）";this.modeSwitchPauseButton.textContent!==m&&(this.modeSwitchPauseButton.textContent=m),this.modeSwitchPauseButton.classList.toggle("is-free-target",!c&&!h),this.syncTouchToggleButton()}if(t.phase==="dead"){const u=h?"全员倒下 · 逃生失败":"你死在了空宅之中",f=h?"两名探索者都倒在了古宅的阴影之中":"追猎者的利刃终结了你的逃亡";this.deathTitleEl.textContent!==u&&(this.deathTitleEl.textContent=u),this.deathCauseEl.textContent!==f&&(this.deathCauseEl.textContent=f);const g=pc(t.elapsedSeconds),_=`${n} / 3`,m=`${t.timesSpotted} 次`;this.deathTimeVal.textContent!==g&&(this.deathTimeVal.textContent=g),this.deathLocksVal.textContent!==_&&(this.deathLocksVal.textContent=_),this.deathSpottedVal.textContent!==m&&(this.deathSpottedVal.textContent=m)}if(t.phase==="escaped"){const u=h?"双人合作逃出生天！":c?"自由探索通关！":"成功逃离空宅！",f=h?"你们默契配合破解三道封锁，推开沉重的古宅大门，一起逃入了冰冷月色之中！":c?"你已摸清三层古宅动线与三道门锁解法，准备好挑战持械追猎者了吗？":"你推开沉重的古宅大门，冰冷的夜风迎面拂来，阴影彻底被甩在身后。",g=h?"返回房间再来一局":c?"再次自由探索":"再次逃生";this.winTitleEl.textContent!==u&&(this.winTitleEl.textContent=u),this.winDescEl.textContent!==f&&(this.winDescEl.textContent=f),this.btnRestartWin.textContent!==g&&(this.btnRestartWin.textContent=g),this.btnTryStandardWin.classList.toggle("is-visible",c);const _=pc(t.elapsedSeconds),m=c?"无追猎者":`${t.timesSpotted} 次`,p=`${n} / 3`;this.winTimeVal.textContent!==_&&(this.winTimeVal.textContent=_),this.winSpottedVal.textContent!==m&&(this.winSpottedVal.textContent=m),this.winLocksVal.textContent!==p&&(this.winLocksVal.textContent=p)}this.syncCoopUI(t)}showToast(t,e="info"){this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.toastEl.textContent=t,this.toastEl.dataset.tone=e,this.toastEl.classList.remove("is-visible"),this.toastEl.offsetWidth,this.toastEl.classList.add("is-visible"),this.toastTimer=window.setTimeout(()=>{this.toastEl.classList.remove("is-visible"),this.toastTimer=null},3600)}triggerJumpScare(){this.activateJumpScareVisual(!0)}dispose(){this.resetTouchInputs(),this.abortController.abort(),this.toastTimer!==null&&(window.clearTimeout(this.toastTimer),this.toastTimer=null),this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null);for(const t of this.touchClickTimers)window.clearTimeout(t);this.touchClickTimers.clear(),this.container.replaceChildren()}activateJumpScareVisual(t){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=t,this.jumpScareOverlay.classList.remove("is-active"),this.jumpScareOverlay.offsetWidth,this.jumpScareOverlay.classList.add("is-active"),t&&(this.jumpScareTimer=window.setTimeout(()=>{this.manualJumpScareActive=!1,this.jumpScareTimer=null,this.currentPhase!=="dying"&&this.jumpScareOverlay.classList.remove("is-active")},1150))}clearJumpScare(){this.jumpScareTimer!==null&&(window.clearTimeout(this.jumpScareTimer),this.jumpScareTimer=null),this.manualJumpScareActive=!1,this.jumpScareOverlay.classList.remove("is-active")}applyPhaseVisibility(t){this.currentPhase=t,this.menuScreen.classList.toggle("is-visible",t==="menu"),t!=="menu"&&(this.setGuideModalOpen(!1),this.setCoopModalOpen(!1)),this.hudLayer.classList.toggle("is-visible",t==="playing"||t==="paused"),this.hudLayer.classList.toggle("is-dimmed",t==="paused"),this.pauseScreen.classList.toggle("is-visible",t==="paused"),this.deathScreen.classList.toggle("is-visible",t==="dead"),this.winScreen.classList.toggle("is-visible",t==="escaped"),t!=="dying"&&!this.manualJumpScareActive&&this.jumpScareOverlay.classList.remove("is-active"),this.syncTouchLayerVisibility()}setCoopModalOpen(t){this.coopModal.classList.toggle("is-open",t),this.coopModal.setAttribute("aria-hidden",String(!t))}setGuideModalOpen(t){this.menuGuideModal.classList.toggle("is-open",t),this.menuGuideModal.setAttribute("aria-hidden",String(!t))}syncCoopUI(t){const e=t.coop,n=t.mode==="coop"&&(t.phase==="playing"||t.phase==="paused");if(this.coopHudPanel.classList.toggle("is-visible",!!(n&&e)),this.downedBanner.classList.toggle("is-visible",!!(n&&e&&e.localDowned)),!e)return;if(n){if(e.localDowned){const m=String(Math.max(0,Math.ceil(e.localBleedout)));this.downedBannerTimer.textContent!==m&&(this.downedBannerTimer.textContent=m)}const a=e.teammateConnected?e.teammateName:"队友已断开";this.coopHudTeammateName.textContent!==a&&(this.coopHudTeammateName.textContent=a);const l=e.roomCode?`#${e.roomCode}`:"联机";this.coopHudRoomChip.textContent!==l&&(this.coopHudRoomChip.textContent=l);const c=e.remoteVoiceLevel>.08;this.coopHudTeammateDot.classList.toggle("is-offline",!e.teammateConnected),this.coopHudTeammateDot.classList.toggle("is-downed",e.teammateConnected&&e.teammateDowned),this.coopHudTeammateDot.classList.toggle("is-speaking",e.teammateConnected&&!e.teammateDowned&&c);let h="等待重连...";if(e.teammateConnected){const m=Math.max(0,Math.round(e.teammateDistance)),p=mc(e.teammateRoom,e.teammateFloor);h=e.teammateDowned?`倒地呼救 ${Math.max(0,Math.ceil(e.teammateBleedout))}s · ${e.teammateFloor}F ${p}`:`${e.teammateFloor}F ${p} · ${m}m${c?" · 说话中":""}`}this.coopHudTeammateLoc.textContent!==h&&(this.coopHudTeammateLoc.textContent=h),this.coopHudTeammateLoc.classList.toggle("is-downed",e.teammateDowned);const d=e.micEnabled&&!e.micMuted;this.btnHudMic.classList.toggle("is-live",d),this.btnHudMic.classList.toggle("is-muted",e.micEnabled&&e.micMuted);const u=e.micEnabled?e.micMuted?"[V] 已静音":"[V] 麦开":"[V] 开麦",g=`${d?qe.micOn:qe.micOff}<span>${u}</span>`;this.btnHudMic.dataset.key!==u&&(this.btnHudMic.dataset.key=u,this.btnHudMic.innerHTML=g),this.hudMicBar.style.width=`${Math.round(_t(e.localVoiceLevel,0,1)*100)}%`;const _=e.voiceMode==="spatial"?"[B] 3D空间":"[B] 全图对讲";this.btnHudVoiceMode.textContent!==_&&(this.btnHudVoiceMode.textContent=_),this.btnHudVoiceMode.classList.toggle("is-live",e.voiceMode==="spatial")}const i=e.status==="in_room"&&!!e.roomCode;this.coopPreView.classList.toggle("is-active",!i),this.coopLobbyView.classList.toggle("is-active",i);const o=e.roomError||e.voiceError||"";this.coopModalError.classList.toggle("is-visible",o.length>0),this.coopModalError.textContent!==o&&(this.coopModalError.textContent=o);const r=e.status==="connecting";if(this.btnCoopCreate.disabled=r,this.btnCoopJoin.disabled=r,this.btnCoopCreate.textContent=r?"连接服务器中...":"创建双人房间",this.btnCoopJoin.textContent=r?"连接中...":"加入房间",i&&e.roomCode){this.lastCoopRoomCode=e.roomCode,this.coopRoomCodeEl.textContent!==e.roomCode&&(this.coopRoomCodeEl.textContent=e.roomCode);const a=e.pingMs!==null?`服务器延迟 ${e.pingMs} ms`:"已连接房间服务器";this.coopPingEl.textContent!==a&&(this.coopPingEl.textContent=a);const l=e.members.map(f=>`${f.peerId}:${f.name}:${f.role}`).join("|");if(l!==this.lastCoopMembersKey){this.lastCoopMembersKey=l;const f=e.members.find(p=>p.role==="host"),g=e.members.find(p=>p.role==="guest"),_=f?`<div class="hm-coop-member-slot"><span>${this.escapeHtml(f.name)}</span><span class="hm-coop-role-tag">房主</span></div>`:'<div class="hm-coop-member-slot is-empty"><span>等待房主...</span></div>',m=g?`<div class="hm-coop-member-slot"><span>${this.escapeHtml(g.name)}</span><span class="hm-coop-role-tag is-guest">已就绪</span></div>`:'<div class="hm-coop-member-slot is-empty"><span>等待队友加入房间...</span></div>';this.coopMembersList.innerHTML=_+m}const c=e.micEnabled?e.micMuted?"取消静音（已静音）":"静音麦克风（已开启）":"开启麦克风试音";this.btnCoopLobbyMic.textContent!==c&&(this.btnCoopLobbyMic.textContent=c),this.btnCoopLobbyMic.classList.toggle("is-live",e.micEnabled&&!e.micMuted),this.coopLobbyMicBar.style.width=`${Math.round(_t(e.localVoiceLevel,0,1)*100)}%`;const h=e.voiceMode==="spatial"?"语音：3D 近距空间":"语音：全图对讲";this.btnCoopLobbyVoiceMode.textContent!==h&&(this.btnCoopLobbyVoiceMode.textContent=h),this.coopVoiceAttractsRoom.checked=e.voiceAttractsStalker,this.coopVoiceAttractsRoom.disabled=e.role!=="host";const d=e.role==="host",u=e.members.length>=2;this.btnCoopStartMatch.style.display=d?"":"none",this.btnCoopStartMatch.disabled=!u,this.btnCoopStartMatch.textContent=u?"开始双人逃生":"等待队友加入 (1/2)",this.coopGuestWaitNote.classList.toggle("is-visible",!d)}}escapeHtml(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}readPlayerNickname(){const e=this.coopNameInput.value.trim().slice(0,12)||"探索者";try{window.localStorage.setItem("hm_player_name",e)}catch{}return e}syncTouchToggleButton(){const t=this.touchMode?"触控按键: 开启":"触控按键: 关闭";this.touchToggleButton.textContent!==t&&(this.touchToggleButton.textContent=t),this.touchToggleButton.classList.toggle("is-active",this.touchMode),this.touchToggleButton.setAttribute("aria-pressed",String(this.touchMode));const e=this.touchMode?"触控：开":"触控：关";this.btnMenuTouchLabel.textContent!==e&&(this.btnMenuTouchLabel.textContent=e),this.btnMenuTouch.classList.toggle("is-active",this.touchMode),this.btnMenuTouch.setAttribute("aria-pressed",String(this.touchMode))}syncTouchLayerVisibility(){const t=this.touchMode&&this.currentPhase==="playing";this.touchLayer.classList.toggle("is-visible",t),t||this.resetTouchInputs()}setTouchSprint(t){const e=this.touchSprintActive!==t;this.touchSprintActive=t,this.btnTouchSprint.classList.toggle("is-active",t),this.btnTouchSprint.setAttribute("aria-pressed",String(t)),e&&this.callbacks.onTouchSprint?.(t)}resetJoystick(){const t=this.joyPointerId!==null||this.touchJoystick.classList.contains("is-active");if(this.joyPointerId!==null)try{this.touchJoystick.hasPointerCapture(this.joyPointerId)&&this.touchJoystick.releasePointerCapture(this.joyPointerId)}catch{}this.joyPointerId=null,this.touchJoystick.classList.remove("is-active"),this.touchJoystickKnob.style.transform="translate3d(0px, 0px, 0px)",t&&this.callbacks.onTouchMove?.(0,0)}resetLook(){if(this.lookPointerId!==null)try{this.touchLookZone.hasPointerCapture(this.lookPointerId)&&this.touchLookZone.releasePointerCapture(this.lookPointerId)}catch{}this.lookPointerId=null}resetTouchInputs(){this.resetJoystick(),this.resetLook(),this.setTouchSprint(!1)}updateJoystickFromClientPoint(t,e){const n=this.touchJoystick.getBoundingClientRect(),i=n.left+n.width*.5,o=n.top+n.height*.5,r=n.width>0?Math.max(24,Math.min(46,n.width*.36)):46;let a=t-i,l=e-o;const c=Math.hypot(a,l);if(c>r&&c>1e-4){const g=r/c;a*=g,l*=g}this.touchJoystickKnob.style.transform=`translate3d(${a.toFixed(1)}px, ${l.toFixed(1)}px, 0px)`;let h=a/r,d=l/r;const u=Math.hypot(h,d),f=.12;if(u<f)h=0,d=0;else{const g=_t((u-f)/(1-f),0,1);h=h/u*g,d=d/u*g}this.callbacks.onTouchMove?.(h,-d)}bindTouchAction(t,e){const{signal:n}=this.abortController;let i=!1,o=null;t.addEventListener("pointerdown",r=>{r.stopPropagation(),i=!0,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o)),o=window.setTimeout(()=>{i=!1,o!==null&&(this.touchClickTimers.delete(o),o=null)},420),this.touchClickTimers.add(o),e()},{signal:n}),t.addEventListener("click",r=>{if(r.stopPropagation(),t instanceof HTMLButtonElement&&t.blur(),i){i=!1,o!==null&&(window.clearTimeout(o),this.touchClickTimers.delete(o),o=null);return}e()},{signal:n})}syncMenuModeSelection(){const t=this.selectedMenuMode==="standard",e=this.selectedMenuMode==="coop",n=this.selectedMenuMode==="free";this.btnModeStandard.classList.toggle("is-selected",t),this.btnModeStandard.setAttribute("aria-pressed",String(t)),this.btnModeCoop.classList.toggle("is-selected",e),this.btnModeCoop.setAttribute("aria-pressed",String(e)),this.btnModeFree.classList.toggle("is-selected",n),this.btnModeFree.setAttribute("aria-pressed",String(n)),this.btnStartLabel.textContent=e?"双人联机房间":"开始游戏",this.btnStart.classList.toggle("is-free-mode",n),this.btnStart.classList.toggle("is-coop-mode",e),this.menuTopModeChip.textContent=e?"双人联机 · 3D语音":n?"自由探索模式":"标准生存模式",this.menuTopModeChip.classList.toggle("is-free",n),this.menuTopModeChip.classList.toggle("is-coop",e),this.menuModeHint.textContent=e?"双人合作分工解谜 · 倒地互救 · 3D 近距空间语音":n?"无追猎者干扰 · 安心熟悉路线与三道门锁":"持械追猎者跨层巡逻 · 可藏衣柜与床底",this.callbacks.onMenuModeChange?.(this.selectedMenuMode)}bindEvents(){const{signal:t}=this.abortController,e=this.mustQuery("#btn-resume"),n=this.mustQuery("#btn-restart-pause"),i=this.mustQuery("#btn-restart-death"),o=this.mustQuery("#btn-try-free-death");this.btnModeStandard.addEventListener("click",()=>{this.btnModeStandard.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection()},{signal:t}),this.btnModeCoop.addEventListener("click",()=>{this.btnModeCoop.blur(),this.selectedMenuMode="coop",this.syncMenuModeSelection()},{signal:t}),this.btnModeFree.addEventListener("click",()=>{this.btnModeFree.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection()},{signal:t}),this.btnStart.addEventListener("click",()=>{if(this.btnStart.blur(),this.setGuideModalOpen(!1),this.selectedMenuMode==="coop"){this.setCoopModalOpen(!0);return}this.callbacks.onStartGame(this.selectedMenuMode)},{signal:t}),this.btnCoopClose.addEventListener("click",()=>{this.btnCoopClose.blur(),this.setCoopModalOpen(!1)},{signal:t}),this.coopModal.addEventListener("click",h=>{h.target===this.coopModal&&this.setCoopModalOpen(!1)},{signal:t}),this.btnCoopCreate.addEventListener("click",()=>{this.btnCoopCreate.blur();const h=this.readPlayerNickname();this.callbacks.onCreateCoopRoom?.(h,this.coopVoiceAttractsCreate.checked)},{signal:t}),this.btnCoopJoin.addEventListener("click",()=>{this.btnCoopJoin.blur();const h=this.coopCodeInput.value.trim().toUpperCase();if(!h){this.showToast("请输入 4 位房间码","warn"),this.coopCodeInput.focus();return}const d=this.readPlayerNickname();this.callbacks.onJoinCoopRoom?.(h,d)},{signal:t}),this.coopCodeInput.addEventListener("keydown",h=>{h.key==="Enter"&&(h.preventDefault(),this.btnCoopJoin.click())},{signal:t}),this.btnCoopCopyLink.addEventListener("click",()=>{if(this.btnCoopCopyLink.blur(),!this.lastCoopRoomCode)return;const h=`${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.lastCoopRoomCode)}`;navigator.clipboard?.writeText?navigator.clipboard.writeText(h).then(()=>this.showToast(`已复制邀请链接（房间 ${this.lastCoopRoomCode}）`,"success")).catch(()=>this.showToast(`房间码：${this.lastCoopRoomCode}`,"info")):this.showToast(`房间码：${this.lastCoopRoomCode}`,"info")},{signal:t}),this.btnCoopLobbyMic.addEventListener("click",()=>{this.btnCoopLobbyMic.blur(),this.callbacks.onToggleMic?.()},{signal:t}),this.btnCoopLobbyVoiceMode.addEventListener("click",()=>{this.btnCoopLobbyVoiceMode.blur(),this.callbacks.onToggleVoiceMode?.()},{signal:t}),this.coopVoiceAttractsRoom.addEventListener("change",()=>{this.callbacks.onSetCoopVoiceAttracts?.(this.coopVoiceAttractsRoom.checked)},{signal:t}),this.btnCoopStartMatch.addEventListener("click",()=>{this.btnCoopStartMatch.blur(),this.callbacks.onStartCoopMatch?.()},{signal:t}),this.btnCoopLeave.addEventListener("click",()=>{this.btnCoopLeave.blur(),this.callbacks.onLeaveCoopRoom?.()},{signal:t}),this.bindTouchAction(this.btnHudMic,()=>{this.callbacks.onToggleMic?.()}),this.bindTouchAction(this.btnHudVoiceMode,()=>{this.callbacks.onToggleVoiceMode?.()}),this.bindTouchAction(this.btnHudPing,()=>{this.callbacks.onSendQuickPing?.("gather")});const r=h=>{h.blur(),this.setGuideModalOpen(!0)};this.btnMenuGuideTop.addEventListener("click",()=>r(this.btnMenuGuideTop),{signal:t}),this.btnMenuGuide.addEventListener("click",()=>r(this.btnMenuGuide),{signal:t}),this.btnGuideClose.addEventListener("click",()=>{this.btnGuideClose.blur(),this.setGuideModalOpen(!1)},{signal:t}),this.menuGuideModal.addEventListener("click",h=>{h.target===this.menuGuideModal&&this.setGuideModalOpen(!1)},{signal:t}),window.addEventListener("keydown",h=>{h.code==="Escape"&&(this.menuGuideModal.classList.contains("is-open")?this.setGuideModalOpen(!1):this.coopModal.classList.contains("is-open")&&this.setCoopModalOpen(!1))},{signal:t}),this.btnMenuMute.addEventListener("click",()=>{this.btnMenuMute.blur(),this.callbacks.onToggleMute()},{signal:t}),this.btnMenuTouch.addEventListener("click",()=>{this.btnMenuTouch.blur(),this.setTouchMode(!this.touchMode)},{signal:t}),this.modeSwitchPauseButton.addEventListener("click",()=>{if(this.modeSwitchPauseButton.blur(),this.currentMode==="coop"){this.callbacks.onLeaveCoopRoom?.();return}const h=this.currentMode==="free"?"standard":"free";this.selectedMenuMode=h,this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.(h)},{signal:t}),o.addEventListener("click",()=>{o.blur(),this.selectedMenuMode="free",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("free")},{signal:t}),this.btnTryStandardWin.addEventListener("click",()=>{this.btnTryStandardWin.blur(),this.selectedMenuMode="standard",this.syncMenuModeSelection(),this.callbacks.onSwitchMode?.("standard")},{signal:t}),e.addEventListener("click",()=>{e.blur(),this.callbacks.onResumeGame()},{signal:t});const a=h=>{h.addEventListener("click",()=>{h.blur(),this.callbacks.onRestartGame()},{signal:t})};a(n),a(i),a(this.btnRestartWin),this.muteButton.addEventListener("click",()=>{this.muteButton.blur(),this.callbacks.onToggleMute()},{signal:t}),this.touchToggleButton.addEventListener("click",()=>{this.touchToggleButton.blur(),this.setTouchMode(!this.touchMode)},{signal:t}),this.sensitivitySlider.addEventListener("pointerdown",()=>{this.sliderDragging=!0},{signal:t}),window.addEventListener("pointerup",()=>{this.sliderDragging=!1},{signal:t}),this.sensitivitySlider.addEventListener("input",()=>{const h=Number.parseFloat(this.sensitivitySlider.value),d=_t(Number.isFinite(h)?h:1,.3,2.5);this.currentSensitivity=d,this.sensitivityValue.textContent=`${d.toFixed(2)}×`,this.callbacks.onSensitivityChange(d)},{signal:t});for(let h=0;h<3;h++){const d=h,u=this.slots[d].button;this.bindTouchAction(u,()=>{this.callbacks.onSelectSlot(d)})}this.bindTouchAction(this.interactPrompt,()=>{this.touchMode&&this.currentPhase==="playing"&&this.interactPrompt.classList.contains("is-visible")&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchPause,()=>{this.currentPhase==="playing"&&(this.resetTouchInputs(),this.callbacks.onPauseGame?.())}),this.bindTouchAction(this.btnTouchInteract,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchInteract?.()}),this.bindTouchAction(this.btnTouchSprint,()=>{if(this.currentPhase==="playing"){if(this.lastIsHiding||this.lastIsCrouching){this.setTouchSprint(!1);return}this.setTouchSprint(!this.touchSprintActive)}}),this.bindTouchAction(this.btnTouchCrouch,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchCrouch?.()}),this.bindTouchAction(this.btnTouchFlashlight,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchFlashlight?.()}),this.bindTouchAction(this.btnTouchDrop,()=>{this.currentPhase==="playing"&&this.callbacks.onTouchDrop?.()}),this.touchJoystick.addEventListener("pointerdown",h=>{if(h.stopPropagation(),h.preventDefault(),!(this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding)&&this.joyPointerId===null){this.joyPointerId=h.pointerId,this.touchJoystick.classList.add("is-active");try{this.touchJoystick.setPointerCapture(h.pointerId)}catch{}this.updateJoystickFromClientPoint(h.clientX,h.clientY)}},{signal:t}),this.touchJoystick.addEventListener("pointermove",h=>{if(h.pointerId===this.joyPointerId){if(h.stopPropagation(),this.currentPhase!=="playing"||!this.touchMode||this.lastIsWardrobeHiding){this.resetJoystick();return}this.updateJoystickFromClientPoint(h.clientX,h.clientY)}},{signal:t});const l=h=>{h.pointerId===this.joyPointerId&&(h.stopPropagation(),this.resetJoystick())};this.touchJoystick.addEventListener("pointerup",l,{signal:t}),this.touchJoystick.addEventListener("pointercancel",l,{signal:t}),this.touchJoystick.addEventListener("lostpointercapture",l,{signal:t}),this.touchLookZone.addEventListener("pointerdown",h=>{if(!(this.currentPhase!=="playing"||!this.touchMode)&&this.lookPointerId===null){h.preventDefault(),this.lookPointerId=h.pointerId,this.lookLastX=h.clientX,this.lookLastY=h.clientY;try{this.touchLookZone.setPointerCapture(h.pointerId)}catch{}}},{signal:t}),this.touchLookZone.addEventListener("pointermove",h=>{if(h.pointerId!==this.lookPointerId)return;if(this.currentPhase!=="playing"||!this.touchMode){this.resetLook();return}const d=_t(h.clientX-this.lookLastX,-80,80),u=_t(h.clientY-this.lookLastY,-80,80);this.lookLastX=h.clientX,this.lookLastY=h.clientY,(d!==0||u!==0)&&this.callbacks.onTouchLook?.(-d*.0052*this.currentSensitivity,-u*.0046*this.currentSensitivity)},{signal:t});const c=h=>{h.pointerId===this.lookPointerId&&this.resetLook()};this.touchLookZone.addEventListener("pointerup",c,{signal:t}),this.touchLookZone.addEventListener("pointercancel",c,{signal:t}),this.touchLookZone.addEventListener("lostpointercapture",c,{signal:t}),window.addEventListener("blur",()=>{this.resetTouchInputs()},{signal:t}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.resetTouchInputs()},{signal:t})}mustQuery(t){const e=this.root.querySelector(t);if(!e)throw new Error(`Missing HUD element: ${t}`);return e}buildMarkup(){return`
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
              <span class="hm-touch-btn-icon">${Ps.interact}</span>
              <span class="hm-touch-btn-label" data-hm="touch-interact-label">交互</span>
            </button>

            <button
              id="btn-touch-sprint"
              type="button"
              class="hm-touch-btn hm-touch-sprint"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Ps.sprint}</span>
              <span class="hm-touch-btn-label">奔跑</span>
            </button>

            <button
              id="btn-touch-crouch"
              type="button"
              class="hm-touch-btn hm-touch-crouch"
              aria-pressed="false"
            >
              <span class="hm-touch-btn-icon">${Ps.crouch}</span>
              <span class="hm-touch-btn-label">蹲伏</span>
            </button>

            <button
              id="btn-touch-flashlight"
              type="button"
              class="hm-touch-btn hm-touch-flashlight is-active"
              aria-pressed="true"
            >
              <span class="hm-touch-btn-icon">${Ps.flashlight}</span>
              <span class="hm-touch-btn-label">手电</span>
            </button>

            <button
              id="btn-touch-drop"
              type="button"
              class="hm-touch-btn hm-touch-drop is-empty"
            >
              <span class="hm-touch-btn-icon">${Ps.drop}</span>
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

        <div class="hm-coop-panel" aria-label="双人联机与语音状态">
          <div class="hm-coop-hud-top">
            <div class="hm-coop-teammate-row">
              <span class="hm-coop-hud-dot" data-hm="coop-hud-dot" aria-hidden="true"></span>
              <span class="hm-coop-hud-name" data-hm="coop-hud-name">队友</span>
            </div>
            <span class="hm-coop-hud-room" data-hm="coop-hud-room">联机</span>
          </div>
          <div class="hm-coop-hud-loc" data-hm="coop-hud-loc">1F 大门前厅 · 1m</div>
          <div class="hm-coop-hud-actions">
            <button id="btn-hud-mic" type="button" class="hm-coop-mini-btn" title="切换麦克风 (V)">
              ${qe.micOff}<span>[V] 开麦</span>
            </button>
            <button id="btn-hud-voice-mode" type="button" class="hm-coop-mini-btn is-live" title="切换 3D 近距空间语音 / 全图对讲 (B)">
              [B] 3D空间
            </button>
            <button id="btn-hud-ping" type="button" class="hm-coop-mini-btn" title="发送位置集合信号 (Q)">
              [Q] 信号
            </button>
          </div>
          <div class="hm-hud-mic-track" aria-hidden="true">
            <div class="hm-hud-mic-fill" data-hm="hud-mic-bar"></div>
          </div>
        </div>

        <div class="hm-downed-banner" role="alert">
          你已被追猎者击倒！剩余 <strong data-hm="downed-timer">45</strong> 秒 · 呼唤队友靠近按 [E] 救援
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
              ${qe.guide}
            </button>
            <button
              id="btn-menu-mute"
              type="button"
              class="hm-lobby-icon-btn"
              title="点击静音"
              aria-label="切换音效开关"
              aria-pressed="false"
            >
              ${qe.soundOn}
            </button>
          </div>
        </header>

        <div class="hm-lobby-hero">
          <div class="hm-hero-title-row">
            <span class="hm-hero-crest" aria-hidden="true">${qe.crest}</span>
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
              <span class="hm-tab-icon">${qe.standard}</span>
              <span>标准模式 · 追猎者</span>
            </button>
            <button
              id="btn-mode-coop"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-coop"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${qe.coop}</span>
              <span>双人联机 · 3D语音</span>
            </button>
            <button
              id="btn-mode-free"
              type="button"
              class="hm-capsule-tab hm-capsule-tab-free"
              aria-pressed="false"
            >
              <span class="hm-tab-icon">${qe.free}</span>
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
              <span class="hm-side-icon">${qe.guide}</span>
              <span>逃生说明</span>
            </button>
            <button id="btn-start" type="button" class="hm-lobby-start-btn">
              <span data-hm="btn-start-label">开始游戏</span>
              <span class="hm-start-icon">${qe.playKey}</span>
            </button>
            <button
              id="btn-menu-touch"
              type="button"
              class="hm-lobby-side-btn"
              aria-pressed="false"
            >
              <span class="hm-side-icon">${qe.touch}</span>
              <span data-hm="menu-touch-label">触控：关</span>
            </button>
          </div>
        </div>

        <!-- 2P Co-op Room & 3D Voice Lobby Modal -->
        <div
          id="menu-coop-modal"
          class="hm-coop-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="coop-modal-title"
          aria-hidden="true"
        >
          <div class="hm-coop-card">
            <div class="hm-guide-header">
              <div>
                <div class="hm-guide-eyebrow">2P CO-OP · 3D PROXIMITY VOICE</div>
                <h2 id="coop-modal-title" class="hm-guide-title">双人合作逃生房间</h2>
              </div>
              <button
                id="btn-coop-close"
                type="button"
                class="hm-guide-close"
                aria-label="关闭联机窗口"
              >
                ✕
              </button>
            </div>

            <!-- View 1: Create or Join Room -->
            <div class="hm-coop-view is-active" data-hm="coop-pre-view">
              <div class="hm-coop-name-row">
                <label for="coop-name-input">你的昵称</label>
                <input
                  id="coop-name-input"
                  class="hm-coop-input"
                  type="text"
                  maxlength="12"
                  placeholder="探索者"
                  value="探索者"
                />
              </div>

              <div class="hm-coop-split">
                <div class="hm-coop-box">
                  <h3>创建新房间</h3>
                  <p>生成 4 位房间码与邀请链接，分享给好友一键进房，房主控制开局与语音规则。</p>
                  <label class="hm-coop-toggle-row">
                    <input id="coop-voice-attracts-create" type="checkbox" checked />
                    <span>尖叫引怪（大声说话吸引追猎者）</span>
                  </label>
                  <button id="btn-coop-create" type="button" class="hm-btn hm-btn-primary">
                    创建双人房间
                  </button>
                </div>

                <div class="hm-coop-box">
                  <h3>加入好友房间</h3>
                  <p>输入好友发来的 4 位房间码，立即加入同一栋古宅分工逃生。</p>
                  <input
                    id="coop-code-input"
                    class="hm-coop-input hm-coop-code-input"
                    type="text"
                    maxlength="6"
                    placeholder="房间码"
                    autocomplete="off"
                  />
                  <button id="btn-coop-join" type="button" class="hm-btn hm-btn-secondary">
                    加入房间
                  </button>
                </div>
              </div>
            </div>

            <!-- View 2: Inside Waiting Room -->
            <div class="hm-coop-view" data-hm="coop-lobby-view">
              <div class="hm-coop-room-banner">
                <div>
                  <div class="hm-coop-room-code-label">房间码 · 分享给好友</div>
                  <div class="hm-coop-room-code" data-hm="coop-room-code">----</div>
                  <div class="hm-coop-ping" data-hm="coop-ping">已连接房间服务器</div>
                </div>
                <button id="btn-coop-copy-link" type="button" class="hm-btn hm-btn-secondary">
                  复制邀请链接
                </button>
              </div>

              <div class="hm-coop-members" data-hm="coop-members-list"></div>

              <div class="hm-coop-voice-box">
                <div class="hm-coop-voice-controls">
                  <button id="btn-coop-lobby-mic" type="button" class="hm-coop-mini-btn">
                    开启麦克风试音
                  </button>
                  <button id="btn-coop-lobby-voice-mode" type="button" class="hm-coop-mini-btn is-live">
                    语音：3D 近距空间
                  </button>
                  <div class="hm-mic-meter" title="实时麦克风音量">
                    <div class="hm-mic-meter-fill" data-hm="coop-lobby-mic-bar"></div>
                  </div>
                </div>
                <label class="hm-coop-toggle-row">
                  <input id="coop-voice-attracts-room" type="checkbox" checked />
                  <span>尖叫引怪：麦克风音量过大时吸引追猎者跨层赶来（房主可调）</span>
                </label>
              </div>

              <div class="hm-coop-footer">
                <button id="btn-coop-leave" type="button" class="hm-btn hm-btn-ghost">
                  离开房间
                </button>
                <div class="hm-coop-guest-wait" data-hm="coop-guest-wait">
                  等待房主开始游戏...
                </div>
                <button id="btn-coop-start-match" type="button" class="hm-btn hm-btn-primary" disabled>
                  等待队友加入 (1/2)
                </button>
              </div>
            </div>

            <div class="hm-coop-error" data-hm="coop-modal-error" role="alert"></div>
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
              楼上木地板正吱呀作响——在提刀追猎者循声而来之前，破解一楼大门的三重封锁，逃出生天。支持单人潜行、双人合作（含 3D 空间语音与倒地互救）以及移动端触控。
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
                <h3 class="hm-briefing-heading">生存与联机操作</h3>
                <div class="hm-controls-list">
                  <div class="hm-ctrl-row"><kbd>W A S D</kbd><span>移动脚步</span></div>
                  <div class="hm-ctrl-row"><kbd>Shift</kbd><span>奔跑（耗体力且发声）</span></div>
                  <div class="hm-ctrl-row"><kbd>C / Ctrl</kbd><span>蹲下潜行 / 钻桌底</span></div>
                  <div class="hm-ctrl-row"><kbd>F</kbd><span>开关手电筒</span></div>
                  <div class="hm-ctrl-row"><kbd>E</kbd><span>交互 / 躲藏 / 扶起倒地队友</span></div>
                  <div class="hm-ctrl-row"><kbd>1 - 3 / G</kbd><span>切换或丢弃物品引怪</span></div>
                  <div class="hm-ctrl-row"><kbd>V / B</kbd><span>联机开麦静音 / 切 3D 近距与对讲</span></div>
                  <div class="hm-ctrl-row"><kbd>Q / Esc</kbd><span>发送定位信号 / 暂停菜单</span></div>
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
          <h2 class="hm-dead-title" data-hm="death-title">你死在了空宅之中</h2>
          <p class="hm-dead-cause" data-hm="death-cause">追猎者的利刃终结了你的逃亡</p>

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
    `}}function m_(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),o={},r={},a=s[0].morphTargetsRelative,l=new ke;let c=0;for(let h=0;h<s.length;++h){const d=s[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0;const d=[];for(let u=0;u<s.length;++u){const f=s[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=s[u].attributes.position.count}l.setIndex(d)}for(const h in o){const d=gc(o[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(const h in r){const d=r[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let _=0;_<r[h].length;++_)f.push(r[h][_][u]);const g=gc(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function gc(s){let t,e,n,i=-1,o=0;for(let c=0;c<s.length;++c){const h=s[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=h.count*e}const r=new t(o),a=new tn(r,e,n);let l=0;for(let c=0;c<s.length;++c){const h=s[c];if(h.isInterleavedBufferAttribute){const d=l/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const _=h.getComponent(u,g);a.setComponent(u+d,g,_)}}else r.set(h.array,l);l+=h.count*e}return i!==void 0&&(a.gpuType=i),a}const g_=.24,Ee=g_/2,an=1.7,_n=2.55;function __(){return[{id:"slab_1f_main",floor:1,minX:-12,maxX:12,minZ:-10,maxZ:10,y:0},{id:"slab_2f_west",floor:2,minX:-12,maxX:5,minZ:-10,maxZ:10,y:4},{id:"slab_2f_east",floor:2,minX:8,maxX:12,minZ:-10,maxZ:10,y:4},{id:"slab_2f_stair_north",floor:2,minX:5,maxX:8,minZ:-10,maxZ:-7,y:4},{id:"slab_2f_stair_south",floor:2,minX:5,maxX:8,minZ:1.5,maxZ:10,y:4},{id:"slab_3f_west",floor:3,minX:-12,maxX:-8,minZ:-10,maxZ:10,y:8},{id:"slab_3f_east",floor:3,minX:-5,maxX:12,minZ:-10,maxZ:10,y:8},{id:"slab_3f_stair_north",floor:3,minX:-8,maxX:-5,minZ:-10,maxZ:-7.5,y:8},{id:"slab_3f_stair_south",floor:3,minX:-8,maxX:-5,minZ:1,maxZ:10,y:8}]}function x_(){return[{id:"slope_1f_to_2f",fromFloor:1,toFloor:2,minX:5,maxX:8,minZ:-7,maxZ:1,axis:"z",startCoord:1,endCoord:-7,startY:0,endY:4},{id:"slope_2f_to_3f",fromFloor:2,toFloor:3,minX:-8,maxX:-5,minZ:-7,maxZ:1,axis:"z",startCoord:-7,endCoord:1,startY:4,endY:8}]}function v_(){const s=(an-.02)/2,t=an-.02,e=_n-.02,n=.08;return[{id:"door_1f_kitchen_lobby",name:"1F 厨房大门",floor:1,room:"1F 厨房",hingePos:{x:-4,y:0,z:6-s},centerPos:{x:-4,y:1.25,z:6},colliderId:"col_door_1f_kitchen_lobby",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_1f_kitchen_storage",name:"1F 储藏室门",floor:1,room:"1F 储藏室",hingePos:{x:-8-s,y:0,z:-2},centerPos:{x:-8,y:1.25,z:-2},colliderId:"col_door_1f_kitchen_storage",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_1f_storage_north",name:"1F 北回廊侧门",floor:1,room:"1F 储藏室",hingePos:{x:-4,y:0,z:-6-s},centerPos:{x:-4,y:1.25,z:-6},colliderId:"col_door_1f_storage_north",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bedroom_west",name:"2F 卧室西门",floor:2,room:"2F 主卧室",hingePos:{x:-10-s,y:4,z:1},centerPos:{x:-10,y:5.25,z:1},colliderId:"col_door_2f_bedroom_west",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bedroom_hall",name:"2F 卧室厅门",floor:2,room:"2F 主卧室",hingePos:{x:-4,y:4,z:5.5-s},centerPos:{x:-4,y:5.25,z:5.5},colliderId:"col_door_2f_bedroom_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2+1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_study_hall",name:"2F 书房大门",floor:2,room:"2F 书房",hingePos:{x:4,y:4,z:6-s},centerPos:{x:4,y:5.25,z:6},colliderId:"col_door_2f_study_hall",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_2f_bath_study",name:"2F 浴室书房连门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:2},centerPos:{x:10,y:5.25,z:2},colliderId:"col_door_2f_bath_study",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_2f_bath_north",name:"2F 浴室北门",floor:2,room:"2F 浴室",hingePos:{x:10-s,y:4,z:-5},centerPos:{x:10,y:5.25,z:-5},colliderId:"col_door_2f_bath_north",closedYaw:0,openYaw:1.55,width:t,height:e,thickness:n,axis:"x"},{id:"door_3f_elec_west",name:"3F 配电室西门",floor:3,room:"3F 配电室",hingePos:{x:3,y:8,z:-4.5-s},centerPos:{x:3,y:9.25,z:-4.5},colliderId:"col_door_3f_elec_west",closedYaw:-Math.PI/2,openYaw:-Math.PI/2-1.55,width:t,height:e,thickness:n,axis:"z"},{id:"door_3f_elec_south",name:"3F 配电室南门",floor:3,room:"3F 配电室",hingePos:{x:7.5-s,y:8,z:1},centerPos:{x:7.5,y:9.25,z:1},colliderId:"col_door_3f_elec_south",closedYaw:0,openYaw:-1.55,width:t,height:e,thickness:n,axis:"x"}]}function y_(){return[{id:"drawer_2f_bedroom_dresser",name:"卧室五斗柜抽屉",floor:2,room:"2F 主卧室",cabinetBox:{minX:-6.15,maxX:-4.65,minY:4,maxY:5.05,minZ:8.8,maxZ:9.8},drawerSize:{width:1.24,height:.24,depth:.72},closedPos:{x:-5.4,y:4.82,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:-5.4,y:4.79,z:9.2},itemAnchorOpen:{x:-5.4,y:4.79,z:8.68}},{id:"drawer_2f_study_desk",name:"书房书桌抽屉",floor:2,room:"2F 书房",cabinetBox:{minX:5.3,maxX:7.1,minY:4,maxY:4.98,minZ:8.8,maxZ:9.8},drawerSize:{width:1.12,height:.22,depth:.72},closedPos:{x:6.2,y:4.76,z:9.22},openOffset:{x:0,y:0,z:-.52},itemAnchorClosed:{x:6.2,y:4.74,z:9.2},itemAnchorOpen:{x:6.2,y:4.74,z:8.68}}]}function b_(){return[{id:"hide_1f_wardrobe_hall",name:"1F 大厅木衣柜",type:"wardrobe",floor:1,room:"1F 中央大厅",anchorPos:{x:3.85,y:1.15,z:-1.5},insidePos:{x:4.25,y:0,z:-1.5},lookYaw:Math.PI/2,exitPos:{x:3.1,y:0,z:-1.5},wardrobeCenter:{x:4.35,y:0,z:-1.5},wardrobeRotY:-Math.PI/2},{id:"hide_1f_wardrobe_storage",name:"1F 储藏室旧衣柜",type:"wardrobe",floor:1,room:"1F 储藏室",anchorPos:{x:-10.77,y:1.15,z:-6},insidePos:{x:-11.15,y:0,z:-6},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:0,z:-6},wardrobeCenter:{x:-11.27,y:0,z:-6},wardrobeRotY:Math.PI/2},{id:"hide_1f_table_kitchen",name:"1F 厨房重木餐桌下",type:"under_furniture",floor:1,room:"1F 厨房",anchorPos:{x:-8,y:.65,z:4.5},insidePos:{x:-8,y:0,z:4.5},lookYaw:0,exitPos:{x:-5.6,y:0,z:4.5},zone:{minX:-9.3,maxX:-6.7,minZ:3.7,maxZ:5.3},furnitureBox:{minX:-9.5,maxX:-6.5,minY:1.15,maxY:1.42,minZ:3.5,maxZ:5.5}},{id:"hide_2f_bed_bedroom",name:"2F 主卧室古木床",type:"bed",floor:2,room:"2F 主卧室",anchorPos:{x:-8.5,y:4.55,z:7.7},insidePos:{x:-8.5,y:4.26,z:7.05},lookYaw:0,exitPos:{x:-8.5,y:4,z:5.55},furnitureBox:{minX:-9.85,maxX:-7.15,minY:4.46,maxY:4.86,minZ:6.45,maxZ:8.95}},{id:"hide_2f_wardrobe_bedroom",name:"2F 卧室老衣柜",type:"wardrobe",floor:2,room:"2F 主卧室",anchorPos:{x:-10.77,y:5.15,z:4.2},insidePos:{x:-11.15,y:4,z:4.2},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:4,z:4.2},wardrobeCenter:{x:-11.27,y:4,z:4.2},wardrobeRotY:Math.PI/2},{id:"hide_2f_wardrobe_gallery",name:"2F 回廊立柜",type:"wardrobe",floor:2,room:"2F 中央回廊",anchorPos:{x:0,y:5.15,z:8.78},insidePos:{x:0,y:4,z:9.18},lookYaw:0,exitPos:{x:0,y:4,z:7.7},wardrobeCenter:{x:0,y:4,z:9.28},wardrobeRotY:Math.PI},{id:"hide_3f_wardrobe_junk",name:"3F 阁楼旧木柜",type:"wardrobe",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-10.77,y:9.15,z:-3},insidePos:{x:-11.15,y:8,z:-3},lookYaw:-Math.PI/2,exitPos:{x:-9.8,y:8,z:-3},wardrobeCenter:{x:-11.27,y:8,z:-3},wardrobeRotY:Math.PI/2},{id:"hide_3f_table_attic",name:"3F 阁楼长木桌下",type:"under_furniture",floor:3,room:"3F 阁楼杂物间",anchorPos:{x:-1,y:8.65,z:6.5},insidePos:{x:-1,y:8,z:6.5},lookYaw:0,exitPos:{x:-1,y:8,z:4.6},zone:{minX:-2.4,maxX:.4,minZ:5.7,maxZ:7.3},furnitureBox:{minX:-2.6,maxX:.6,minY:9.16,maxY:9.45,minZ:5.5,maxZ:7.5}}]}function M_(s){const t=s.find(n=>n.id==="drawer_2f_bedroom_dresser"),e=s.find(n=>n.id==="drawer_2f_study_desk");return[{id:"spawn_crowbar_kitchen_counter",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-10.8,y:.95,z:7.2}},{id:"spawn_crowbar_kitchen_shelf",floor:1,room:"1F 厨房",allowedItems:["crowbar"],position:{x:-5.2,y:.95,z:8.2}},{id:"spawn_crowbar_storage_crate",floor:1,room:"1F 储藏室",allowedItems:["crowbar"],position:{x:-10.5,y:.95,z:-8.5}},{id:"spawn_fuse_bedroom_dresser",floor:2,room:"2F 主卧室",allowedItems:["fuse"],position:{...t.itemAnchorClosed},drawerId:t.id},{id:"spawn_fuse_study_desk",floor:2,room:"2F 书房",allowedItems:["fuse"],position:{...e.itemAnchorClosed},drawerId:e.id},{id:"spawn_fuse_bath_vanity",floor:2,room:"2F 浴室",allowedItems:["fuse"],position:{x:11.2,y:4.95,z:-1.5}},{id:"spawn_cutters_bench_1",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:4}},{id:"spawn_cutters_bench_2",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:10.8,y:8.95,z:8.2}},{id:"spawn_cutters_shelf",floor:3,room:"3F 阁楼工具区",allowedItems:["bolt_cutters"],position:{x:5.5,y:8.95,z:8.5}},{id:"spawn_exit_key_crate",floor:2,room:"2F 书房",allowedItems:["exit_key"],position:{x:9.5,y:4.55,z:7.8},requiresCrateOpen:!0}]}function S_(){return[{id:"wp_1f_foyer",floor:1,room:"1F 大门前厅",x:0,y:0,z:6.4,neighbors:["wp_1f_south_west","wp_1f_hall_center","wp_1f_south_stair"]},{id:"wp_1f_south_west",floor:1,room:"1F 大门前厅",x:-2,y:0,z:6,neighbors:["wp_1f_foyer","wp_1f_door_kitchen_lobby","wp_1f_hall_center"]},{id:"wp_1f_south_stair",floor:1,room:"1F 大门前厅",x:5,y:0,z:5.2,neighbors:["wp_1f_foyer","wp_1f_stair_entry","wp_1f_south_east"]},{id:"wp_1f_hall_center",floor:1,room:"1F 中央大厅",x:.5,y:0,z:2.2,neighbors:["wp_1f_foyer","wp_1f_south_west","wp_1f_stair_entry","wp_1f_hall_west","wp_1f_hall_wardrobe"]},{id:"wp_1f_hall_west",floor:1,room:"1F 中央大厅",x:-1.8,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_wardrobe","wp_1f_north_west_hall"]},{id:"wp_1f_hall_wardrobe",floor:1,room:"1F 中央大厅",x:2.2,y:0,z:-1.5,neighbors:["wp_1f_hall_center","wp_1f_hall_west","wp_1f_north_mid"]},{id:"wp_1f_north_west_hall",floor:1,room:"1F 北回廊",x:-1.8,y:0,z:-6,neighbors:["wp_1f_hall_west","wp_1f_door_storage_north","wp_1f_north_mid"]},{id:"wp_1f_north_mid",floor:1,room:"1F 北回廊",x:1.8,y:0,z:-8.3,neighbors:["wp_1f_north_west_hall","wp_1f_hall_wardrobe","wp_1f_north_east"]},{id:"wp_1f_north_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-8.3,neighbors:["wp_1f_north_mid","wp_1f_east_mid"]},{id:"wp_1f_east_mid",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:-2,neighbors:["wp_1f_north_east","wp_1f_south_east"]},{id:"wp_1f_south_east",floor:1,room:"1F 东侧厅廊",x:9.5,y:0,z:4.5,neighbors:["wp_1f_east_mid","wp_1f_south_stair","wp_1f_stair_entry"]},{id:"wp_1f_door_kitchen_lobby",floor:1,room:"1F 厨房",x:-4,y:0,z:6,doorId:"door_1f_kitchen_lobby",neighbors:["wp_1f_south_west","wp_1f_kitchen_se"]},{id:"wp_1f_kitchen_se",floor:1,room:"1F 厨房",x:-5.4,y:0,z:6,neighbors:["wp_1f_door_kitchen_lobby","wp_1f_kitchen_ne"]},{id:"wp_1f_kitchen_ne",floor:1,room:"1F 厨房",x:-5.4,y:0,z:1.2,neighbors:["wp_1f_kitchen_se","wp_1f_kitchen_north","wp_1f_kitchen_nw"]},{id:"wp_1f_kitchen_nw",floor:1,room:"1F 厨房",x:-10,y:0,z:1.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_north"]},{id:"wp_1f_kitchen_north",floor:1,room:"1F 厨房",x:-8,y:0,z:.2,neighbors:["wp_1f_kitchen_ne","wp_1f_kitchen_nw","wp_1f_door_kitchen_storage"]},{id:"wp_1f_door_kitchen_storage",floor:1,room:"1F 储藏室",x:-8,y:0,z:-2,doorId:"door_1f_kitchen_storage",neighbors:["wp_1f_kitchen_north","wp_1f_storage_south"]},{id:"wp_1f_storage_south",floor:1,room:"1F 储藏室",x:-8,y:0,z:-3.6,neighbors:["wp_1f_door_kitchen_storage","wp_1f_storage_center"]},{id:"wp_1f_storage_center",floor:1,room:"1F 储藏室",x:-8,y:0,z:-6,neighbors:["wp_1f_storage_south","wp_1f_door_storage_north"]},{id:"wp_1f_door_storage_north",floor:1,room:"1F 储藏室",x:-4,y:0,z:-6,doorId:"door_1f_storage_north",neighbors:["wp_1f_storage_center","wp_1f_north_west_hall"]},{id:"wp_1f_stair_entry",floor:1,room:"1F 中央大厅",x:6.5,y:0,z:2.2,neighbors:["wp_1f_hall_center","wp_1f_south_stair","wp_1f_south_east","wp_1f_stair_bot"]},{id:"wp_1f_stair_bot",floor:1,room:"1F-2F 主楼梯",x:6.5,y:0,z:1,isStair:!0,neighbors:["wp_1f_stair_entry","wp_1f_stair_mid"]},{id:"wp_1f_stair_mid",floor:2,room:"1F-2F 主楼梯",x:6.5,y:2,z:-3,isStair:!0,neighbors:["wp_1f_stair_bot","wp_2f_stair_top"]},{id:"wp_2f_stair_top",floor:2,room:"1F-2F 主楼梯",x:6.5,y:4,z:-7,isStair:!0,neighbors:["wp_1f_stair_mid","wp_2f_ne_landing"]},{id:"wp_2f_ne_landing",floor:2,room:"2F 北回廊",x:6.5,y:4,z:-8.5,neighbors:["wp_2f_stair_top","wp_2f_ne_corner","wp_2f_north_center"]},{id:"wp_2f_ne_corner",floor:2,room:"2F 北回廊",x:10,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_ne_bath_approach"]},{id:"wp_2f_ne_bath_approach",floor:2,room:"2F 北回廊",x:10,y:4,z:-6.6,neighbors:["wp_2f_ne_corner","wp_2f_door_bath_north"]},{id:"wp_2f_north_center",floor:2,room:"2F 北回廊",x:1,y:4,z:-8.5,neighbors:["wp_2f_ne_landing","wp_2f_nw_stair_entry","wp_2f_gallery_north"]},{id:"wp_2f_nw_stair_entry",floor:2,room:"2F 北回廊",x:-6.5,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_north_center","wp_2f_nw_corner","wp_2f_stair_bot"]},{id:"wp_2f_nw_corner",floor:2,room:"2F 北回廊",x:-10,y:4,z:-8.5,stalkerSpawnCandidate:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_west_corr_mid"]},{id:"wp_2f_west_corr_mid",floor:2,room:"2F 西走廊",x:-10,y:4,z:-3,neighbors:["wp_2f_nw_corner","wp_2f_west_corr_south"]},{id:"wp_2f_west_corr_south",floor:2,room:"2F 西走廊",x:-10,y:4,z:-.5,neighbors:["wp_2f_west_corr_mid","wp_2f_door_bedroom_west"]},{id:"wp_2f_gallery_north",floor:2,room:"2F 中央回廊",x:1,y:4,z:-5,neighbors:["wp_2f_north_center","wp_2f_gallery_center"]},{id:"wp_2f_gallery_center",floor:2,room:"2F 中央回廊",x:0,y:4,z:-1.5,neighbors:["wp_2f_gallery_north","wp_2f_south_hall_north"]},{id:"wp_2f_south_hall_north",floor:2,room:"2F 中央回廊",x:0,y:4,z:2.8,neighbors:["wp_2f_gallery_center","wp_2f_south_hall_mid","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_mid",floor:2,room:"2F 中央回廊",x:0,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_west","wp_2f_south_hall_east"]},{id:"wp_2f_south_hall_west",floor:2,room:"2F 中央回廊",x:-2.2,y:4,z:5.5,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_bedroom_hall"]},{id:"wp_2f_south_hall_east",floor:2,room:"2F 中央回廊",x:2.2,y:4,z:6,neighbors:["wp_2f_south_hall_north","wp_2f_south_hall_mid","wp_2f_door_study_hall"]},{id:"wp_2f_door_bedroom_west",floor:2,room:"2F 主卧室",x:-10,y:4,z:1,doorId:"door_2f_bedroom_west",neighbors:["wp_2f_west_corr_south","wp_2f_bedroom_nw"]},{id:"wp_2f_bedroom_nw",floor:2,room:"2F 主卧室",x:-10,y:4,z:2.5,neighbors:["wp_2f_door_bedroom_west","wp_2f_bedroom_center"]},{id:"wp_2f_bedroom_center",floor:2,room:"2F 主卧室",x:-7.5,y:4,z:4.2,neighbors:["wp_2f_bedroom_nw","wp_2f_bedroom_east"]},{id:"wp_2f_bedroom_east",floor:2,room:"2F 主卧室",x:-5.6,y:4,z:5.5,neighbors:["wp_2f_bedroom_center","wp_2f_door_bedroom_hall"]},{id:"wp_2f_door_bedroom_hall",floor:2,room:"2F 主卧室",x:-4,y:4,z:5.5,doorId:"door_2f_bedroom_hall",neighbors:["wp_2f_bedroom_east","wp_2f_south_hall_west"]},{id:"wp_2f_door_bath_north",floor:2,room:"2F 浴室",x:10,y:4,z:-5,doorId:"door_2f_bath_north",neighbors:["wp_2f_ne_bath_approach","wp_2f_bath_center"]},{id:"wp_2f_bath_center",floor:2,room:"2F 浴室",x:9.95,y:4,z:-1.5,neighbors:["wp_2f_door_bath_north","wp_2f_door_bath_study"]},{id:"wp_2f_door_bath_study",floor:2,room:"2F 浴室",x:10,y:4,z:2,doorId:"door_2f_bath_study",neighbors:["wp_2f_bath_center","wp_2f_study_ne"]},{id:"wp_2f_study_ne",floor:2,room:"2F 书房",x:10,y:4,z:4,neighbors:["wp_2f_door_bath_study","wp_2f_study_center"]},{id:"wp_2f_study_center",floor:2,room:"2F 书房",x:7,y:4,z:6,neighbors:["wp_2f_study_ne","wp_2f_door_study_hall"]},{id:"wp_2f_door_study_hall",floor:2,room:"2F 书房",x:4,y:4,z:6,doorId:"door_2f_study_hall",neighbors:["wp_2f_study_center","wp_2f_south_hall_east"]},{id:"wp_2f_stair_bot",floor:2,room:"2F-3F 阁楼楼梯",x:-6.5,y:4,z:-7,isStair:!0,neighbors:["wp_2f_nw_stair_entry","wp_2f_stair_mid"]},{id:"wp_2f_stair_mid",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:6,z:-3,isStair:!0,neighbors:["wp_2f_stair_bot","wp_3f_stair_top"]},{id:"wp_3f_stair_top",floor:3,room:"2F-3F 阁楼楼梯",x:-6.5,y:8,z:1,isStair:!0,neighbors:["wp_2f_stair_mid","wp_3f_sw_landing"]},{id:"wp_3f_sw_landing",floor:3,room:"3F 楼梯平台",x:-6.5,y:8,z:2.8,neighbors:["wp_3f_stair_top","wp_3f_west_south","wp_3f_junk_center","wp_3f_junk_sw"]},{id:"wp_3f_west_south",floor:3,room:"3F 楼梯平台",x:-9.4,y:8,z:2.8,neighbors:["wp_3f_sw_landing","wp_3f_west_mid"]},{id:"wp_3f_west_mid",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-3,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_south","wp_3f_nw_corner"]},{id:"wp_3f_nw_corner",floor:3,room:"3F 阁楼杂物间",x:-9.4,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_west_mid","wp_3f_north_mid"]},{id:"wp_3f_north_mid",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-8.7,stalkerSpawnCandidate:!0,neighbors:["wp_3f_nw_corner","wp_3f_junk_north"]},{id:"wp_3f_junk_north",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:-4.5,neighbors:["wp_3f_north_mid","wp_3f_junk_center","wp_3f_door_elec_west"]},{id:"wp_3f_junk_center",floor:3,room:"3F 阁楼杂物间",x:-1,y:8,z:2.8,neighbors:["wp_3f_junk_north","wp_3f_sw_landing","wp_3f_junk_sw","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_sw",floor:3,room:"3F 楼梯平台",x:-4,y:8,z:5.5,neighbors:["wp_3f_sw_landing","wp_3f_junk_center","wp_3f_junk_south_west"]},{id:"wp_3f_junk_south_west",floor:3,room:"3F 阁楼杂物间",x:-4,y:8,z:8.7,neighbors:["wp_3f_junk_sw","wp_3f_junk_south_east"]},{id:"wp_3f_junk_south_east",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:8.7,neighbors:["wp_3f_junk_south_west","wp_3f_junk_east_arch"]},{id:"wp_3f_junk_east_arch",floor:3,room:"3F 阁楼杂物间",x:1.7,y:8,z:5.5,neighbors:["wp_3f_junk_center","wp_3f_junk_south_east","wp_3f_arch_attic"]},{id:"wp_3f_arch_attic",floor:3,room:"3F 阁楼工具区",x:3,y:8,z:5.5,neighbors:["wp_3f_junk_east_arch","wp_3f_attic_west"]},{id:"wp_3f_door_elec_west",floor:3,room:"3F 配电室",x:3,y:8,z:-4.5,doorId:"door_3f_elec_west",neighbors:["wp_3f_junk_north","wp_3f_elec_center"]},{id:"wp_3f_elec_center",floor:3,room:"3F 配电室",x:7.5,y:8,z:-4.5,stalkerSpawnCandidate:!0,neighbors:["wp_3f_door_elec_west","wp_3f_elec_breaker","wp_3f_door_elec_south"]},{id:"wp_3f_elec_breaker",floor:3,room:"3F 配电室",x:7.8,y:8,z:-8,neighbors:["wp_3f_elec_center"]},{id:"wp_3f_door_elec_south",floor:3,room:"3F 配电室",x:7.5,y:8,z:1,doorId:"door_3f_elec_south",neighbors:["wp_3f_elec_center","wp_3f_attic_north"]},{id:"wp_3f_attic_north",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:3.5,neighbors:["wp_3f_door_elec_south","wp_3f_attic_center","wp_3f_attic_west"]},{id:"wp_3f_attic_center",floor:3,room:"3F 阁楼工具区",x:7.5,y:8,z:5.8,neighbors:["wp_3f_attic_north","wp_3f_attic_west"]},{id:"wp_3f_attic_west",floor:3,room:"3F 阁楼工具区",x:4.6,y:8,z:5.5,neighbors:["wp_3f_arch_attic","wp_3f_attic_north","wp_3f_attic_center"]}]}function mh(){const s=__(),t=x_(),e=v_(),n=y_(),i=b_(),o=M_(n),r=S_(),a=[],l=[],c=[],h=[],d=(p,x,b,y,E,v,A,w,S)=>{a.push({id:p,minX:x,maxX:b,minY:y,maxY:E,minZ:v,maxZ:A,material:w}),c.push({id:`col_${p}`,minX:x,maxX:b,minY:y,maxY:S??E,minZ:v,maxZ:A,blocksVision:!0,enabled:!0,tag:"wall"})},u=(p,x,b,y,E,v,A,w,S,M)=>{const P=x-Ee,D=x+Ee,k=A-w/2,z=A+w/2;k>b+.02&&d(`${p}_left`,b,k,E,v,P,D,M),y>z+.02&&d(`${p}_right`,z,y,E,v,P,D,M),v>E+S+.02&&d(`${p}_transom`,k,z,E+S,v,P,D,M)},f=(p,x,b,y,E,v,A,w,S,M)=>{const P=x-Ee,D=x+Ee,k=A-w/2,z=A+w/2;k>b+.02&&d(`${p}_north`,P,D,E,v,b,k,M),y>z+.02&&d(`${p}_south`,P,D,E,v,z,y,M),v>E+S+.02&&d(`${p}_transom`,P,D,E+S,v,k,z,M)},g=(p,x,b,y,E,v,A)=>{l.push({id:p,minX:x,maxX:b,minY:y,maxY:E,minZ:v,maxZ:A,material:"darkOak"}),c.push({id:`col_${p}`,minX:x,maxX:b,minY:y,maxY:E,minZ:v,maxZ:A,blocksVision:!1,enabled:!0,tag:"railing"})},_=p=>{h.push(p),p.collider&&c.push({id:`col_${p.id}`,minX:p.minX,maxX:p.maxX,minY:p.minY,maxY:p.maxY,minZ:p.minZ,maxZ:p.maxZ,blocksVision:p.blocksVision,enabled:!0,tag:p.tag??"furniture"})};c.push({id:"col_outer_west",minX:-12.15,maxX:-11.85,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_east",minX:11.85,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_north",minX:-12.15,maxX:12.15,minY:-.2,maxY:11.8,minZ:-10.15,maxZ:-9.85,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_west",minX:-12.15,maxX:-1,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_east",minX:1,maxX:12.15,minY:-.2,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_outer_south_above_exit",minX:-1,maxX:1,minY:2.78,maxY:11.8,minZ:9.85,maxZ:10.15,blocksVision:!0,enabled:!0,tag:"wall"});const m=[{floor:1,minY:-.2,maxY:4,mat:"wallpaper"},{floor:2,minY:4,maxY:8,mat:"wallpaper"},{floor:3,minY:8,maxY:11.8,mat:"atticWall"}];for(const p of m)a.push({id:`outer_west_f${p.floor}`,minX:-12.15,maxX:-11.85,minY:p.minY,maxY:p.maxY,minZ:-10.15,maxZ:10.15,material:p.mat},{id:`outer_north_f${p.floor}`,minX:-11.85,maxX:11.85,minY:p.minY,maxY:p.maxY,minZ:-10.15,maxZ:-9.85,material:p.mat}),p.floor===1?a.push({id:"outer_south_f1_west",minX:-11.85,maxX:-1,minY:p.minY,maxY:p.maxY,minZ:9.85,maxZ:10.15,material:p.mat},{id:"outer_south_f1_east",minX:1,maxX:11.85,minY:p.minY,maxY:p.maxY,minZ:9.85,maxZ:10.15,material:p.mat},{id:"outer_south_f1_header",minX:-1,maxX:1,minY:2.78,maxY:p.maxY,minZ:9.85,maxZ:10.15,material:p.mat}):a.push({id:`outer_south_f${p.floor}`,minX:-11.85,maxX:11.85,minY:p.minY,maxY:p.maxY,minZ:9.85,maxZ:10.15,material:p.mat}),p.floor===2?a.push({id:"outer_east_f2_north",minX:11.85,maxX:12.15,minY:p.minY,maxY:p.maxY,minZ:-10.15,maxZ:-5,material:"wallpaper"},{id:"outer_east_f2_bath",minX:11.85,maxX:12.15,minY:p.minY,maxY:p.maxY,minZ:-5,maxZ:2,material:"bathroomWall"},{id:"outer_east_f2_south",minX:11.85,maxX:12.15,minY:p.minY,maxY:p.maxY,minZ:2,maxZ:10.15,material:"wallpaper"}):a.push({id:`outer_east_f${p.floor}`,minX:11.85,maxX:12.15,minY:p.minY,maxY:p.maxY,minZ:-10.15,maxZ:10.15,material:p.mat});c.push({id:"col_slab_2f_west",minX:-12,maxX:5,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_east",minX:8,maxX:12,minY:3.82,maxY:3.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_north",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:-10,maxZ:-7.4,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_2f_south",minX:5,maxX:8,minY:3.82,maxY:3.94,minZ:1.5,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),c.push({id:"col_slab_3f_west",minX:-12,maxX:-8,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_east",minX:-5,maxX:12,minY:7.82,maxY:7.94,minZ:-10,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_north",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:-10,maxZ:-7.5,blocksVision:!0,enabled:!0,tag:"wall"},{id:"col_slab_3f_south",minX:-8,maxX:-5,minY:7.82,maxY:7.94,minZ:1.4,maxZ:10,blocksVision:!0,enabled:!0,tag:"wall"}),f("w_1f_kitchen_east",-4,-2,9.85,0,3.8,6,an,_n,"wallpaper"),u("w_1f_kitchen_north",-2,-11.85,-4,0,3.8,-8,an,_n,"wallpaper"),f("w_1f_storage_east",-4,-9.85,-2,0,3.8,-6,an,_n,"wallpaper"),d("w_1f_stair_west",5-Ee,5+Ee,0,3.8,-7.12,1,"wallpaper",4),d("w_1f_stair_east",8-Ee,8+Ee,0,3.8,-7.12,1,"wallpaper",4),d("w_1f_stair_north",4.88,8.12,0,3.8,-7-Ee,-7+Ee,"wallpaper",3.55),u("w_2f_bedroom_north_west",1,-11.85,-8,4,7.8,-10,an,_n,"wallpaper"),d("w_2f_stair_south",-8,-5,4,7.8,1-Ee,1+Ee,"wallpaper",7.55),d("w_2f_bedroom_north_east",-5,-4,4,7.8,1-Ee,1+Ee,"wallpaper"),d("w_2f_stair_west",-8-Ee,-8+Ee,4,7.8,-7,1.12,"wallpaper",8),d("w_2f_stair_east",-5-Ee,-5+Ee,4,7.8,-7,1.12,"wallpaper",8),f("w_2f_bedroom_east",-4,1,9.85,4,7.8,5.5,an,_n,"wallpaper"),f("w_2f_study_west",4,2,9.85,4,7.8,6,an,_n,"wallpaper"),u("w_2f_study_north",2,4,11.85,4,7.8,10,an,_n,"wallpaper"),d("w_2f_bath_west",8-Ee,8+Ee,4,7.8,-5.12,2,"bathroomWall"),u("w_2f_bath_north",-5,8,11.85,4,7.8,10,an,_n,"bathroomWall"),g("rail_2f_west",4.9,5.1,4,5.2,-7,1.6),g("rail_2f_east_north",7.9,8.1,4,5.2,-7,-5),g("rail_2f_south",4.9,8.1,4,5.2,1.4,1.6),f("w_3f_elec_west",3,-9.85,1,8,11.6,-4.5,an,_n,"atticWall"),u("w_3f_elec_south",1,3,11.85,8,11.6,7.5,an,_n,"atticWall"),f("w_3f_attic_west",3,1,9.85,8,11.6,5.5,2.4,2.7,"atticWall"),g("rail_3f_west",-8.1,-7.9,8,9.2,-7.6,1),g("rail_3f_east",-5.1,-4.9,8,9.2,-7.6,1),g("rail_3f_north",-8.1,-4.9,8,9.2,-7.6,-7.4);for(const p of e){const x=p.width/2,b=.08,y=p.axis==="x"?p.centerPos.x-x:p.centerPos.x-b,E=p.axis==="x"?p.centerPos.x+x:p.centerPos.x+b,v=p.axis==="z"?p.centerPos.z-x:p.centerPos.z-b,A=p.axis==="z"?p.centerPos.z+x:p.centerPos.z+b;c.push({id:p.colliderId,minX:y,maxX:E,minY:p.hingePos.y,maxY:p.hingePos.y+p.height,minZ:v,maxZ:A,blocksVision:!0,enabled:!0,tag:"door",doorId:p.id})}for(const p of i)if(p.type==="wardrobe"&&p.wardrobeCenter){const x=p.wardrobeCenter,b=Math.abs(Math.cos(p.wardrobeRotY??0))>.5,y=b?.65:.54,E=b?.54:.65;c.push({id:`col_${p.id}`,minX:x.x-y,maxX:x.x+y,minY:x.y,maxY:x.y+2.32,minZ:x.z-E,maxZ:x.z+E,blocksVision:!0,enabled:!0,tag:"wardrobe"})}else if(p.type==="bed"&&p.furnitureBox){const x=p.furnitureBox,b=Math.floor(p.insidePos.y/4)*4;c.push({id:`col_${p.id}_body`,minX:x.minX,maxX:x.maxX,minY:b,maxY:x.maxY+.32,minZ:x.minZ,maxZ:x.maxZ,blocksVision:!0,enabled:!0,tag:"furniture"})}else if(p.type==="under_furniture"&&p.furnitureBox){const x=p.furnitureBox,b=p.insidePos.y;c.push({id:`col_${p.id}_top`,minX:x.minX,maxX:x.maxX,minY:x.minY,maxY:x.maxY,minZ:x.minZ,maxZ:x.maxZ,blocksVision:!0,enabled:!0,tag:"furniture"});const y=.11;[{lx:x.minX+y*.6,lz:x.minZ+y*.6},{lx:x.maxX-y*.6,lz:x.minZ+y*.6},{lx:x.minX+y*.6,lz:x.maxZ-y*.6},{lx:x.maxX-y*.6,lz:x.maxZ-y*.6}].forEach((v,A)=>{c.push({id:`col_${p.id}_leg_${A}`,minX:v.lx-y/2,maxX:v.lx+y/2,minY:b,maxY:x.minY,minZ:v.lz-y/2,maxZ:v.lz+y/2,blocksVision:!1,enabled:!0,tag:"furniture"})})}for(const p of n){const x=p.cabinetBox;c.push({id:`col_${p.id}_cabinet`,minX:x.minX,maxX:x.maxX,minY:x.minY,maxY:x.maxY,minZ:x.minZ,maxZ:x.maxZ,blocksVision:!1,enabled:!0,tag:"furniture"})}return c.push({id:"col_sealed_crate",minX:8.9,maxX:10.1,minY:4,maxY:4.95,minZ:7.25,maxZ:8.35,blocksVision:!1,enabled:!0,tag:"crate"},{id:"col_exit_door",minX:-1.1,maxX:1.1,minY:0,maxY:2.85,minZ:9.6,maxZ:9.95,blocksVision:!0,enabled:!0,tag:"exit"}),_({id:"prop_1f_kitchen_counter",minX:-11.82,maxX:-10.52,minY:0,maxY:.9,minZ:5.5,maxZ:9.2,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_1f_kitchen_shelf",minX:-5.85,maxX:-4.55,minY:0,maxY:.9,minZ:7.8,maxZ:9.65,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_1f_storage_crate",minX:-11.15,maxX:-9.85,minY:0,maxY:.9,minZ:-9.15,maxZ:-7.85,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_1f_storage_rack",minX:-7.8,maxX:-5.2,minY:0,maxY:2.05,minZ:-9.8,maxZ:-8.9,material:"crateWood",collider:!0,blocksVision:!0}),_({id:"prop_1f_grandfather_clock",minX:-.4,maxX:.4,minY:0,maxY:2.55,minZ:-9.82,maxZ:-9.22,material:"darkOak",collider:!0,blocksVision:!0}),_({id:"prop_1f_east_console",minX:11,maxX:11.82,minY:0,maxY:.92,minZ:-3.2,maxZ:-.8,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_2f_bath_vanity",minX:10.85,maxX:11.82,minY:4,maxY:4.9,minZ:-2.5,maxZ:-.5,material:"porcelain",collider:!0,blocksVision:!1}),_({id:"prop_2f_bath_tub",minX:8.15,maxX:8.98,minY:4,maxY:4.68,minZ:-3.2,maxZ:-1,material:"porcelain",collider:!0,blocksVision:!1}),_({id:"prop_2f_study_bookshelf",minX:11.15,maxX:11.82,minY:4,maxY:6.45,minZ:3.4,maxZ:6.4,material:"darkOak",collider:!0,blocksVision:!0}),_({id:"prop_3f_elec_transformer",minX:10.75,maxX:11.82,minY:8,maxY:10.1,minZ:-8.2,maxZ:-5.4,material:"rustedIron",collider:!0,blocksVision:!0}),_({id:"prop_3f_workbench_1",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:2.8,maxZ:5.2,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_workbench_2",minX:10.3,maxX:11.82,minY:8,maxY:8.9,minZ:7,maxZ:9.4,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_tool_shelf",minX:4.7,maxX:6.3,minY:8,maxY:8.9,minZ:8,maxZ:9.6,material:"darkOak",collider:!0,blocksVision:!1}),_({id:"prop_3f_junk_crate_sw_1",minX:-11.8,maxX:-10.2,minY:8,maxY:9.15,minZ:7.8,maxZ:9.65,material:"crateWood",collider:!0,blocksVision:!1}),_({id:"prop_3f_junk_crate_sw_2",minX:-11.6,maxX:-10.5,minY:9.15,maxY:10.05,minZ:8.2,maxZ:9.3,material:"crateWood",collider:!0,blocksVision:!0}),{floorSlabs:s,slopes:t,staticColliders:c,doors:e,drawers:n,hideSpots:i,itemSpawns:o,waypoints:r,wallMeshes:a,railingMeshes:l,propBoxes:h,exitDoorPos:{x:0,y:0,z:9.82},breakerBoxPos:{x:8,y:9.45,z:-9.62},sealedCratePos:{x:9.5,y:4,z:7.8},sealedCrateKeyAnchor:{x:9.5,y:4.55,z:7.8}}}const ri=mh();ri.floorSlabs;ri.slopes;ri.staticColliders;ri.doors;ri.drawers;ri.hideSpots;ri.itemSpawns;ri.waypoints;function en(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ae(s,t){const e=document.createElement("canvas");e.width=s,e.height=t;const n=e.getContext("2d");if(!n)throw new Error("Failed to obtain 2D canvas context for procedural texture generation");return[e,n]}function le(s,t=!0,e=!0){const n=new Ys(s);return n.wrapS=e?Si:Qe,n.wrapT=e?Si:Qe,n.colorSpace=t?ze:Rn,n.anisotropy=8,n.needsUpdate=!0,n}function he(s,t,e,n,i,o,r,a=18,l=82){for(let c=0;c<i;c++){const h=n()*t,d=n()*e,u=a+n()*(l-a),f=(.28+n()*.72)*r;for(const g of[-t,0,t]){const _=h+g;if(!(_+u<0||_-u>t))for(const m of[-e,0,e]){const p=d+m;if(p+u<0||p-u>e)continue;const x=s.createRadialGradient(_,p,u*.08,_,p,u);x.addColorStop(0,`rgba(${o}, ${f.toFixed(3)})`),x.addColorStop(.65,`rgba(${o}, ${(f*.36).toFixed(3)})`),x.addColorStop(1,`rgba(${o}, 0)`),s.fillStyle=x,s.beginPath(),s.arc(_,p,u,0,Math.PI*2),s.fill()}}}}function Dn(s,t,e,n,i,o){for(let r=0;r<n;r++){const a=e()*t,l=e()*t,c=1+(e()>.7?1:0);e()>.5?s.fillStyle=`rgba(12, 10, 9, ${(e()*i).toFixed(3)})`:s.fillStyle=`rgba(235, 224, 206, ${(e()*o).toFixed(3)})`,s.fillRect(a,l,c,c)}}function w_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),[o,r]=ae(512,512),a=en(104729);e.fillStyle="#2d1e15",e.fillRect(0,0,512,512),i.fillStyle="#808080",i.fillRect(0,0,512,512),r.fillStyle="#b4b4b4",r.fillRect(0,0,512,512);const l=8,c=512/l;for(let h=0;h<l;h++){const d=h*c,u=Math.floor((h*179+67)%512),f=[{x:0,w:u},{x:u,w:512-u}];for(const g of f){if(g.w<=0)continue;const _=Math.floor(a()*24)-12,m=Math.floor(a()*10)-5,p=82+_+m,x=56+Math.floor(_*.78),b=38+Math.floor(_*.56),y=e.createLinearGradient(0,d,0,d+c);y.addColorStop(0,`rgb(${Math.max(20,p-18)},${Math.max(14,x-13)},${Math.max(10,b-9)})`),y.addColorStop(.12,`rgb(${p},${x},${b})`),y.addColorStop(.88,`rgb(${Math.max(24,p-6)},${Math.max(16,x-5)},${Math.max(12,b-4)})`),y.addColorStop(1,`rgb(${Math.max(18,p-22)},${Math.max(12,x-16)},${Math.max(8,b-11)})`),e.fillStyle=y,e.fillRect(g.x,d+1.5,g.w,c-3);const E=i.createLinearGradient(0,d,0,d+c);E.addColorStop(0,"#444444"),E.addColorStop(.1,"#a4a4a4"),E.addColorStop(.9,"#9c9c9c"),E.addColorStop(1,"#3e3e3e"),i.fillStyle=E,i.fillRect(g.x,d+1.5,g.w,c-3);const v=112+Math.floor(a()*44);r.fillStyle=`rgb(${v},${v},${v})`,r.fillRect(g.x,d+1.5,g.w,c-3);for(let A=0;A<36;A++){const w=d+3+a()*(c-6),S=a()>.36,M=(a()-.5)*4.2,P=(a()-.5)*4.2,D=.7+a()*1.5;e.strokeStyle=S?`rgba(22, 13, 8, ${(.14+a()*.22).toFixed(2)})`:`rgba(142, 102, 66, ${(.09+a()*.16).toFixed(2)})`,e.lineWidth=D,e.beginPath(),e.moveTo(g.x,w),e.bezierCurveTo(g.x+g.w*.33,w+M,g.x+g.w*.66,w+P,g.x+g.w,w),e.stroke(),i.strokeStyle=S?"rgba(65,65,65,0.28)":"rgba(190,190,190,0.22)",i.lineWidth=D*.9,i.beginPath(),i.moveTo(g.x,w),i.bezierCurveTo(g.x+g.w*.33,w+M,g.x+g.w*.66,w+P,g.x+g.w,w),i.stroke()}if(a()>.58&&g.w>54){const A=g.x+24+a()*(g.w-48),w=d+13+a()*(c-26),S=5+a()*5.5,M=2.4+a()*2.4,P=(a()-.5)*.25;e.fillStyle="rgba(20, 12, 7, 0.72)",e.beginPath(),e.ellipse(A,w,S,M,P,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(42, 26, 15, 0.45)",e.lineWidth=1.2,e.beginPath(),e.ellipse(A,w,S+3.5,M+2.2,P,0,Math.PI*2),e.stroke(),i.fillStyle="#383838",i.beginPath(),i.ellipse(A,w,S,M,P,0,Math.PI*2),i.fill()}}e.fillStyle="#140c07",e.fillRect(0,d,512,3),i.fillStyle="#0c0c0c",i.fillRect(0,d,512,3.5),r.fillStyle="#f2f2f2",r.fillRect(0,d,512,4),e.fillStyle="#150d08",e.fillRect(u-1,d,2.5,c),i.fillStyle="#141414",i.fillRect(u-1,d,2.8,c),r.fillStyle="#ebebeb",r.fillRect(u-1.5,d,3.5,c);for(const g of[d+12,d+c-12])for(const _ of[(u+7)%512,(u-7+512)%512])e.fillStyle="#241b15",e.beginPath(),e.arc(_,g,2.1,0,Math.PI*2),e.fill(),i.fillStyle="#282828",i.beginPath(),i.arc(_,g,2.3,0,Math.PI*2),i.fill()}return he(e,512,512,a,14,"16, 12, 9",.28,22,86),he(e,512,512,a,6,"44, 48, 30",.14,24,68),he(r,512,512,a,16,"230, 230, 230",.48,26,92),Dn(e,512,a,1600,.12,.06),{albedo:le(t,!0),bump:le(n,!1),roughness:le(o,!1)}}function zs(s,t,e,n,i,o){s.save(),s.translate(t,e),s.scale(n,n),s.strokeStyle=i,s.fillStyle=o,s.lineWidth=1.6,s.beginPath(),s.moveTo(0,-24),s.bezierCurveTo(13,-18,17,-7,11,0),s.bezierCurveTo(17,7,13,18,0,24),s.bezierCurveTo(-13,18,-17,7,-11,0),s.bezierCurveTo(-17,-7,-13,-18,0,-24),s.closePath(),s.fill(),s.stroke(),s.beginPath(),s.moveTo(0,-14),s.bezierCurveTo(4,-7,5,-2,0,6),s.bezierCurveTo(-5,-2,-4,-7,0,-14),s.closePath(),s.stroke();for(const r of[-1,1])s.beginPath(),s.moveTo(0,2),s.bezierCurveTo(r*6,-4,r*10,-2,r*7,6),s.bezierCurveTo(r*5,10,r*2,12,0,14),s.stroke();s.restore()}function T_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),[o,r]=ae(512,512),a=en(223007);e.fillStyle="#474c41",e.fillRect(0,0,512,512),i.fillStyle="#787878",i.fillRect(0,0,512,512),r.fillStyle="#dedede",r.fillRect(0,0,512,512);const l=64;for(let c=0;c<512;c+=l){const d=c/l%2===0;e.fillStyle=d?"rgba(54, 62, 52, 0.84)":"rgba(78, 79, 64, 0.78)",e.fillRect(c,0,l,512),r.fillStyle=d?"#c6c6c6":"#e0e0e0",r.fillRect(c,0,l,512),e.fillStyle="rgba(34, 38, 30, 0.42)",e.fillRect(c,0,2,512),e.fillStyle="rgba(136, 134, 108, 0.16)",e.fillRect(c+3,0,1.5,512),e.fillRect(c+l-4.5,0,1.5,512),i.fillStyle="#5e5e5e",i.fillRect(c,0,2,512),i.fillStyle="#929292",i.fillRect(c+3,0,1.5,512);const u=d?0:64;for(let f=u;f<576;f+=128){const g=c+l*.5,_=f%512;for(const m of[_-512,_,_+512])m<-40||m>552||(zs(e,g,m,1.15,d?"rgba(128, 128, 102, 0.30)":"rgba(42, 46, 36, 0.34)",d?"rgba(44, 52, 42, 0.22)":"rgba(98, 96, 76, 0.16)"),zs(i,g,m,1.15,"rgba(218,218,218,0.52)","rgba(155,155,155,0.28)"),zs(r,g,m,1.15,"rgba(148,148,148,0.55)","rgba(176,176,176,0.3)"))}}e.fillStyle="rgba(24, 24, 20, 0.055)";for(let c=0;c<512;c+=4)e.fillRect(0,c,512,1);i.fillStyle="rgba(110, 110, 110, 0.16)";for(let c=0;c<512;c+=4)i.fillRect(0,c,512,1);he(e,512,512,a,18,"26, 28, 22",.28,28,96),he(e,512,512,a,12,"66, 56, 38",.2,26,84),he(e,512,512,a,8,"18, 20, 16",.24,20,62);for(let c=0;c<24;c++){const h=a()*512,d=a()*512,u=70+a()*160,f=2+a()*4.5;for(const g of[-512,0,512]){const _=d+g;if(_+u<0||_>512)continue;const m=e.createLinearGradient(h,_,h,_+u);m.addColorStop(0,"rgba(24, 22, 16, 0)"),m.addColorStop(.22,"rgba(24, 22, 16, 0.24)"),m.addColorStop(1,"rgba(24, 22, 16, 0)"),e.fillStyle=m,e.fillRect(h,_,f,u)}}for(let c=0;c<6;c++){let h=a()*512,d=a()*512;e.strokeStyle="rgba(24, 22, 18, 0.36)",e.lineWidth=1,i.strokeStyle="rgba(30, 30, 30, 0.65)",i.lineWidth=1.5,e.beginPath(),i.beginPath(),e.moveTo(h,d),i.moveTo(h,d);for(let u=0;u<5;u++)h+=(a()-.5)*32,d+=10+a()*26,e.lineTo(h,d),i.lineTo(h,d);e.stroke(),i.stroke()}return he(r,512,512,a,16,"248, 248, 248",.42,28,96),Dn(e,512,a,2200,.1,.06),Dn(i,512,a,2200,.14,.14),{albedo:le(t,!0),bump:le(n,!1),roughness:le(o,!1)}}function E_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),o=en(311909);e.fillStyle="#382418",e.fillRect(0,0,512,512),i.fillStyle="#8e8e8e",i.fillRect(0,0,512,512);for(let l=0;l<160;l++){const c=o()*512,h=o()>.35;e.strokeStyle=h?`rgba(22, 13, 8, ${(.16+o()*.22).toFixed(2)})`:`rgba(104, 68, 42, ${(.1+o()*.15).toFixed(2)})`,e.lineWidth=.8+o()*1.8,e.beginPath(),e.moveTo(c,0),e.lineTo(c+(o()-.5)*3,512),e.stroke()}const r=2,a=512/r;for(let l=0;l<r;l++){const c=l*a,h=24,d=34,u=a-h*2,f=512-d*2;e.fillStyle="rgba(32, 20, 13, 0.52)",e.fillRect(c+h,d,u,f),i.fillStyle="#525252",i.fillRect(c+h,d,u,f);const g=14;e.fillStyle="rgba(66, 42, 27, 0.58)",e.fillRect(c+h+g,d+g,u-g*2,f-g*2),i.fillStyle="#b6b6b6",i.fillRect(c+h+g,d+g,u-g*2,f-g*2),e.strokeStyle="rgba(14, 8, 5, 0.78)",e.lineWidth=4,e.strokeRect(c+h,d,u,f),e.strokeStyle="rgba(128, 86, 54, 0.34)",e.lineWidth=2,e.strokeRect(c+h+g,d+g,u-g*2,f-g*2),i.strokeStyle="#181818",i.lineWidth=5,i.strokeRect(c+h,d,u,f),i.strokeStyle="#e0e0e0",i.lineWidth=3,i.strokeRect(c+h+g,d+g,u-g*2,f-g*2)}return he(e,512,512,o,10,"18, 12, 8",.25,24,72),{albedo:le(t,!0),bump:le(n,!1)}}function A_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),o=en(339211);e.fillStyle="#4e4b44",e.fillRect(0,0,512,512),i.fillStyle="#808080",i.fillRect(0,0,512,512),he(e,512,512,o,28,"64, 58, 48",.22,34,110),he(e,512,512,o,22,"38, 34, 28",.24,30,95),he(e,512,512,o,12,"24, 24, 20",.22,22,74),he(i,512,512,o,26,"175, 175, 175",.25,28,95),he(i,512,512,o,22,"75, 75, 75",.25,24,88);for(let r=0;r<6;r++){let a=o()*512,l=o()*512;e.strokeStyle="rgba(26, 23, 19, 0.34)",e.lineWidth=.9,i.strokeStyle="rgba(32, 32, 32, 0.60)",i.lineWidth=1.4,e.beginPath(),i.beginPath(),e.moveTo(a,l),i.moveTo(a,l);for(let c=0;c<7;c++)a+=(o()-.5)*32,l+=(o()-.5)*32,e.lineTo(a,l),i.lineTo(a,l);e.stroke(),i.stroke()}return Dn(e,512,o,3400,.11,.08),Dn(i,512,o,3400,.18,.18),{albedo:le(t,!0),bump:le(n,!1)}}function C_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),[o,r]=ae(512,512),a=en(448813);e.fillStyle="#34383d",e.fillRect(0,0,512,512),i.fillStyle="#7e7e7e",i.fillRect(0,0,512,512),r.fillStyle="#6c6c6c",r.fillRect(0,0,512,512);for(let l=0;l<512;l+=32){const c=e.createLinearGradient(0,l,0,l+32);c.addColorStop(0,"rgba(14, 16, 20, 0.45)"),c.addColorStop(.22,"rgba(104, 112, 120, 0.18)"),c.addColorStop(.55,"rgba(42, 46, 52, 0.06)"),c.addColorStop(1,"rgba(12, 14, 18, 0.36)"),e.fillStyle=c,e.fillRect(0,l,512,32);const h=i.createLinearGradient(0,l,0,l+32);h.addColorStop(0,"#2a2a2a"),h.addColorStop(.28,"#bababa"),h.addColorStop(.75,"#787878"),h.addColorStop(1,"#2a2a2a"),i.fillStyle=h,i.fillRect(0,l,512,32)}he(e,512,512,a,28,"124, 56, 26",.48,16,76),he(e,512,512,a,22,"78, 36, 18",.44,14,62),he(e,512,512,a,14,"22, 24, 28",.34,18,66),he(r,512,512,a,34,"235, 235, 235",.78,16,78),he(i,512,512,a,26,"52, 52, 52",.35,14,52);for(let l=0;l<42;l++){const c=a()*512,h=a()*512,d=(a()-.5)*68,u=(a()-.5)*18;e.strokeStyle=`rgba(176, 186, 196, ${(.18+a()*.22).toFixed(2)})`,e.lineWidth=.8+a()*.9,e.beginPath(),e.moveTo(c,h),e.lineTo(c+d,h+u),e.stroke(),r.strokeStyle="rgba(42, 42, 42, 0.7)",r.lineWidth=1.2,r.beginPath(),r.moveTo(c,h),r.lineTo(c+d,h+u),r.stroke()}for(let l=24;l<512;l+=64)for(let c=16;c<512;c+=64)e.fillStyle="#1b1f23",e.beginPath(),e.arc(l,c,4.2,0,Math.PI*2),e.fill(),e.fillStyle="rgba(154, 114, 84, 0.55)",e.beginPath(),e.arc(l-1,c-1,1.8,0,Math.PI*2),e.fill(),i.fillStyle="#ececec",i.beginPath(),i.arc(l,c,4.2,0,Math.PI*2),i.fill();return Dn(e,512,a,2e3,.14,.08),Dn(i,512,a,2e3,.18,.18),{albedo:le(t,!0),bump:le(n,!1),roughness:le(o,!1)}}function P_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),[o,r]=ae(512,512),a=en(559103);e.fillStyle="#432a1c",e.fillRect(0,0,512,512),i.fillStyle="#848484",i.fillRect(0,0,512,512),r.fillStyle="#a4a4a4",r.fillRect(0,0,512,512);const l=4,c=512/l;for(let h=0;h<l;h++){const d=h*c,u=Math.floor(a()*14)-7;e.fillStyle=`rgb(${68+u}, ${43+Math.floor(u*.7)}, ${28+Math.floor(u*.5)})`,e.fillRect(d,0,c,512),e.fillStyle="rgba(18, 10, 6, 0.55)",e.fillRect(d,0,2,512),i.fillStyle="#363636",i.fillRect(d,0,2.5,512)}for(let h=0;h<240;h++){const d=a()*512,u=a()>.34,f=(a()-.5)*10,g=(a()-.5)*10,_=.8+a()*2;e.strokeStyle=u?`rgba(24, 14, 8, ${(.16+a()*.24).toFixed(2)})`:`rgba(120, 78, 48, ${(.1+a()*.16).toFixed(2)})`,e.lineWidth=_,e.beginPath(),e.moveTo(d,0),e.bezierCurveTo(d+f,512*.33,d+g,512*.66,d,512),e.stroke(),i.strokeStyle=u?"rgba(56,56,56,0.3)":"rgba(180,180,180,0.22)",i.lineWidth=_*.85,i.beginPath(),i.moveTo(d,0),i.bezierCurveTo(d+f,512*.33,d+g,512*.66,d,512),i.stroke()}return he(e,512,512,a,14,"18, 11, 7",.24,22,74),he(r,512,512,a,14,"215, 215, 215",.45,26,84),Dn(e,512,a,1500,.1,.05),{albedo:le(t,!0),bump:le(n,!1),roughness:le(o,!1)}}function R_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),[o,r]=ae(512,512),a=en(662381);e.fillStyle="#202421",e.fillRect(0,0,512,512),i.fillStyle="#181818",i.fillRect(0,0,512,512),r.fillStyle="#f2f2f2",r.fillRect(0,0,512,512);const l=8,c=512/l;for(let h=0;h<l;h++)for(let d=0;d<l;d++){const u=h*c+2.5,f=d*c+2.5,g=c-5,_=c-5,m=Math.floor(a()*18)-9,p=108+m,x=118+m,b=112+m,y=e.createLinearGradient(u,f,u+g,f+_);y.addColorStop(0,`rgb(${p+8},${x+8},${b+6})`),y.addColorStop(1,`rgb(${p-10},${x-8},${b-8})`),e.fillStyle=y,e.fillRect(u,f,g,_),i.fillStyle="#d4d4d4",i.fillRect(u+2,f+2,g-4,_-4),i.strokeStyle="#929292",i.lineWidth=2,i.strokeRect(u+1,f+1,g-2,_-2);const E=56+Math.floor(a()*28);if(r.fillStyle=`rgb(${E},${E},${E})`,r.fillRect(u,f,g,_),e.strokeStyle="rgba(204, 216, 210, 0.28)",e.lineWidth=1.5,e.strokeRect(u+1,f+1,g-2,_-2),a()>.78){const v=u+a()*g,A=u+g*(.3+a()*.4),w=f+_*(.35+a()*.35),S=u+a()*g;e.strokeStyle="rgba(22, 24, 22, 0.72)",e.lineWidth=1.3,e.beginPath(),e.moveTo(v,f),e.lineTo(A,w),e.lineTo(S,f+_),e.stroke(),i.strokeStyle="#1a1a1a",i.lineWidth=2,i.beginPath(),i.moveTo(v,f),i.lineTo(A,w),i.lineTo(S,f+_),i.stroke()}}return he(e,512,512,a,18,"34, 46, 30",.34,20,74),he(e,512,512,a,12,"88, 50, 24",.26,16,58),he(r,512,512,a,20,"230, 230, 230",.56,18,72),{albedo:le(t,!0),bump:le(n,!1),roughness:le(o,!1)}}function I_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),o=en(771527);e.fillStyle="#2c231b",e.fillRect(0,0,512,512),i.fillStyle="#707070",i.fillRect(0,0,512,512);const r=8,a=512/r;for(let l=0;l<r;l++){const c=l*a,h=Math.floor(o()*22)-11,d=88+h,u=71+Math.floor(h*.8),f=55+Math.floor(h*.7);e.fillStyle=`rgb(${d},${u},${f})`,e.fillRect(0,c+2,512,a-4),i.fillStyle="#9a9a9a",i.fillRect(0,c+2,512,a-4);for(let g=0;g<38;g++){const _=c+3+o()*(a-6),m=o()>.4,p=.9+o()*1.8;e.strokeStyle=m?`rgba(28, 21, 15, ${(.18+o()*.24).toFixed(2)})`:`rgba(150, 132, 108, ${(.12+o()*.16).toFixed(2)})`,e.lineWidth=p,e.beginPath(),e.moveTo(0,_),e.lineTo(512,_+(o()-.5)*4),e.stroke(),i.strokeStyle=m?"rgba(48,48,48,0.34)":"rgba(186,186,186,0.24)",i.lineWidth=p,i.beginPath(),i.moveTo(0,_),i.lineTo(512,_+(o()-.5)*4),i.stroke()}e.fillStyle="#18120c",e.fillRect(0,c,512,3.5),i.fillStyle="#0c0c0c",i.fillRect(0,c,512,4)}return he(e,512,512,o,18,"124, 118, 108",.2,24,86),he(e,512,512,o,14,"22, 18, 13",.28,22,78),Dn(e,512,o,2e3,.14,.08),{albedo:le(t,!0),bump:le(n,!1)}}function L_(){const[t,e]=ae(256,256),[n,i]=ae(256,256),o=en(884209);e.fillStyle="#62472d",e.fillRect(0,0,256,256),i.fillStyle="#8a8a8a",i.fillRect(0,0,256,256);const r=5,a=256/r;for(let l=0;l<r;l++){const c=l*a,h=Math.floor(o()*16)-8;e.fillStyle=`rgb(${108+h}, ${80+h}, ${52+h})`,e.fillRect(0,c+1,256,a-2),e.fillStyle="#24180e",e.fillRect(0,c,256,2.5),i.fillStyle="#181818",i.fillRect(0,c,256,3)}return e.strokeStyle="rgba(68, 48, 28, 0.78)",e.lineWidth=18,e.strokeRect(9,9,238,238),e.beginPath(),e.moveTo(14,14),e.lineTo(242,242),e.stroke(),i.strokeStyle="#cfcfcf",i.lineWidth=18,i.strokeRect(9,9,238,238),i.beginPath(),i.moveTo(14,14),i.lineTo(242,242),i.stroke(),he(e,256,256,o,12,"24, 18, 12",.28,14,48),{albedo:le(t,!0),bump:le(n,!1)}}function k_(){const[t,e]=ae(512,512),[n,i]=ae(512,512),o=en(991231);e.fillStyle="#531b20",e.fillRect(0,0,512,512),i.fillStyle="#7c7c7c",i.fillRect(0,0,512,512),e.fillStyle="#47151a",e.fillRect(42,24,428,464),e.strokeStyle="rgba(182, 144, 78, 0.62)",e.lineWidth=8,e.strokeRect(20,12,472,488),e.strokeStyle="rgba(148, 112, 56, 0.5)",e.lineWidth=2.5,e.strokeRect(36,22,440,468),i.strokeStyle="#bcbcbc",i.lineWidth=8,i.strokeRect(20,12,472,488);for(let r=64;r<512;r+=128)zs(e,512*.5,r,2.2,"rgba(176, 136, 72, 0.34)","rgba(96, 28, 34, 0.32)"),zs(i,512*.5,r,2.2,"rgba(192,192,192,0.45)","rgba(140,140,140,0.2)");for(let r=0;r<6500;r++){const a=o()*512,l=o()*512;e.fillStyle=o()>.5?"rgba(130, 42, 48, 0.24)":"rgba(34, 12, 15, 0.28)",e.fillRect(a,l,2,2),i.fillStyle=o()>.5?"rgba(190,190,190,0.2)":"rgba(70,70,70,0.2)",i.fillRect(a,l,2,2)}return he(e,512,512,o,14,"22, 10, 11",.3,24,82),{albedo:le(t,!0),bump:le(n,!1)}}function D_(){const[t,e]=ae(256,256),[n,i]=ae(256,256),o=en(112233);e.fillStyle="#8b8071",e.fillRect(0,0,256,256),i.fillStyle="#808080",i.fillRect(0,0,256,256);for(let r=0;r<256;r+=16)e.fillStyle="rgba(66, 62, 56, 0.22)",e.fillRect(r,0,3,256),e.fillStyle="rgba(176, 166, 150, 0.16)",e.fillRect(r+4,0,1.5,256);for(let r=32;r<256;r+=64)for(let a=32;a<256;a+=64){const l=e.createRadialGradient(r,a,1,r,a,12);l.addColorStop(0,"rgba(32, 28, 22, 0.5)"),l.addColorStop(1,"rgba(32, 28, 22, 0)"),e.fillStyle=l,e.beginPath(),e.arc(r,a,12,0,Math.PI*2),e.fill();const c=i.createRadialGradient(r,a,1,r,a,14);c.addColorStop(0,"#222222"),c.addColorStop(1,"#808080"),i.fillStyle=c,i.beginPath(),i.arc(r,a,14,0,Math.PI*2),i.fill()}return he(e,256,256,o,10,"56, 46, 34",.24,16,48),Dn(e,256,o,1200,.1,.08),{albedo:le(t,!0),bump:le(n,!1)}}function z_(){const[t,e]=ae(512,512),n=en(666131),i=e.createRadialGradient(512*.5,512*.34,24,512*.5,512*.5,512*.74);i.addColorStop(0,"#3d3024"),i.addColorStop(.45,"#1f1914"),i.addColorStop(1,"#090807"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let l=0;l<72;l++){const c=n()*512,h=n()*512*.75,d=20+n()*64,u=8+n()*20;e.fillStyle=n()>.45?`rgba(68, 54, 40, ${(.05+n()*.08).toFixed(3)})`:`rgba(14, 11, 9, ${(.08+n()*.1).toFixed(3)})`,e.beginPath(),e.ellipse(c,h,d,u,(n()-.5)*.5,0,Math.PI*2),e.fill()}e.fillStyle="#0e0c0d",e.beginPath(),e.moveTo(512*.12,512),e.bezierCurveTo(512*.17,512*.67,512*.31,512*.56,512*.41,512*.52),e.lineTo(512*.59,512*.52),e.bezierCurveTo(512*.69,512*.56,512*.83,512*.67,512*.88,512),e.closePath(),e.fill(),e.strokeStyle="rgba(72, 60, 50, 0.35)",e.lineWidth=4,e.beginPath(),e.moveTo(512*.24,512*.94),e.quadraticCurveTo(512*.36,512*.66,512*.43,512*.54),e.moveTo(512*.76,512*.94),e.quadraticCurveTo(512*.64,512*.66,512*.57,512*.54),e.stroke();const o=e.createLinearGradient(512*.45,512*.54,512*.55,512*.74);o.addColorStop(0,"rgba(154, 140, 118, 0.72)"),o.addColorStop(1,"rgba(54, 46, 38, 0.25)"),e.fillStyle=o,e.beginPath(),e.moveTo(512*.445,512*.54),e.lineTo(512*.555,512*.54),e.lineTo(512*.53,512*.73),e.lineTo(512*.5,512*.68),e.lineTo(512*.47,512*.73),e.closePath(),e.fill(),e.fillStyle="#3c3128",e.fillRect(512*.46,512*.48,512*.08,512*.08);const r=e.createRadialGradient(512*.46,512*.34,6,512*.51,512*.4,78);r.addColorStop(0,"#b5a288"),r.addColorStop(.55,"#7c6a56"),r.addColorStop(.86,"#3b3026"),r.addColorStop(1,"#1a1511"),e.fillStyle=r,e.beginPath(),e.moveTo(512*.5,512*.24),e.bezierCurveTo(512*.61,512*.25,512*.615,512*.41,512*.57,512*.48),e.bezierCurveTo(512*.54,512*.525,512*.46,512*.525,512*.43,512*.48),e.bezierCurveTo(512*.385,512*.41,512*.39,512*.25,512*.5,512*.24),e.closePath(),e.fill(),e.fillStyle="#13100f",e.beginPath(),e.moveTo(512*.39,512*.38),e.bezierCurveTo(512*.36,512*.26,512*.42,512*.19,512*.5,512*.195),e.bezierCurveTo(512*.59,512*.19,512*.64,512*.26,512*.61,512*.39),e.bezierCurveTo(512*.59,512*.31,512*.555,512*.265,512*.5,512*.27),e.bezierCurveTo(512*.445,512*.265,512*.41,512*.31,512*.39,512*.38),e.closePath(),e.fill(),e.fillStyle="rgba(20, 15, 12, 0.45)",e.beginPath(),e.ellipse(512*.435,512*.425,14,22,.25,0,Math.PI*2),e.ellipse(512*.565,512*.425,16,24,-.25,0,Math.PI*2),e.fill(),e.fillStyle="rgba(11, 8, 8, 0.88)",e.beginPath(),e.ellipse(512*.455,512*.365,14,8,-.05,0,Math.PI*2),e.ellipse(512*.548,512*.365,14,8,.05,0,Math.PI*2),e.fill(),e.fillStyle="rgba(206, 184, 150, 0.72)",e.beginPath(),e.arc(512*.457,512*.364,2.2,0,Math.PI*2),e.arc(512*.546,512*.364,2.2,0,Math.PI*2),e.fill(),e.strokeStyle="rgba(176, 158, 132, 0.38)",e.lineWidth=2.5,e.beginPath(),e.moveTo(512*.496,512*.355),e.lineTo(512*.492,512*.42),e.stroke(),e.strokeStyle="rgba(24, 16, 14, 0.76)",e.lineWidth=3,e.beginPath(),e.moveTo(512*.468,512*.462),e.quadraticCurveTo(512*.5,512*.452,512*.532,512*.464),e.stroke(),e.fillStyle="rgba(42, 30, 16, 0.24)",e.fillRect(0,0,512,512),e.strokeStyle="rgba(14, 11, 8, 0.44)",e.lineWidth=1;for(let l=0;l<30;l++){let c=n()*512,h=n()*512;e.beginPath(),e.moveTo(c,h);for(let d=0;d<4;d++)c+=(n()-.5)*44,h+=(n()-.5)*44,e.lineTo(c,h);e.stroke()}const a=e.createRadialGradient(512*.5,512*.48,512*.24,512*.5,512*.5,512*.66);return a.addColorStop(0,"rgba(0,0,0,0)"),a.addColorStop(1,"rgba(6,5,4,0.78)"),e.fillStyle=a,e.fillRect(0,0,512,512),le(t,!0,!1)}function F_(){const[t,e]=ae(256,256),n=en(733199),i=e.createLinearGradient(0,0,256,256);i.addColorStop(0,"#4f5d66"),i.addColorStop(.5,"#66747c"),i.addColorStop(1,"#3b454c"),e.fillStyle=i,e.fillRect(0,0,256,256);const o=e.createRadialGradient(256*.5,256*.5,256*.22,256*.5,256*.5,256*.68);return o.addColorStop(0,"rgba(18, 22, 24, 0)"),o.addColorStop(.72,"rgba(22, 24, 22, 0.35)"),o.addColorStop(1,"rgba(14, 15, 13, 0.85)"),e.fillStyle=o,e.fillRect(0,0,256,256),he(e,256,256,n,14,"24, 28, 24",.32,10,36),e.strokeStyle="rgba(14, 18, 20, 0.85)",e.lineWidth=1.6,e.beginPath(),e.moveTo(256*.88,0),e.lineTo(256*.72,256*.28),e.lineTo(256*.78,256*.44),e.lineTo(256,256*.62),e.stroke(),e.strokeStyle="rgba(216, 232, 240, 0.45)",e.lineWidth=.9,e.beginPath(),e.moveTo(256*.88+1.5,0),e.lineTo(256*.72+1.5,256*.28),e.lineTo(256*.78+1.5,256*.44),e.stroke(),le(t,!0,!1)}function O_(){const[t,e]=ae(128,128),n=128*.5,i=e.createRadialGradient(n,n,2,n,n,n);return i.addColorStop(0,"rgba(255, 244, 218, 0.92)"),i.addColorStop(.22,"rgba(255, 210, 146, 0.48)"),i.addColorStop(.55,"rgba(232, 162, 88, 0.14)"),i.addColorStop(1,"rgba(232, 162, 88, 0)"),e.fillStyle=i,e.fillRect(0,0,128,128),le(t,!0,!1)}function U_(){const[t,e]=ae(64,64),n=64*.5,i=e.createRadialGradient(n,n,1,n,n,n);return i.addColorStop(0,"rgba(245, 236, 218, 0.95)"),i.addColorStop(.35,"rgba(225, 216, 198, 0.48)"),i.addColorStop(1,"rgba(225, 216, 198, 0)"),e.fillStyle=i,e.fillRect(0,0,64,64),le(t,!0,!1)}function N_(){const s=w_(),t=T_(),e=E_(),n=A_(),i=C_(),o=P_(),r=R_(),a=I_(),l=L_(),c=k_(),h=D_(),d=z_(),u=F_(),f=O_(),g=U_(),_=[s.albedo,s.bump,s.roughness,t.albedo,t.bump,t.roughness,e.albedo,e.bump,n.albedo,n.bump,i.albedo,i.bump,i.roughness,o.albedo,o.bump,o.roughness,r.albedo,r.bump,r.roughness,a.albedo,a.bump,l.albedo,l.bump,c.albedo,c.bump,h.albedo,h.bump,d,u,f,g];return{woodFloor:s.albedo,woodFloorBump:s.bump,woodFloorRoughness:s.roughness,wallpaper:t.albedo,wallpaperBump:t.bump,wallpaperRoughness:t.roughness,wainscot:e.albedo,wainscotBump:e.bump,plasterCeiling:n.albedo,plasterCeilingBump:n.bump,rustedIron:i.albedo,rustedIronBump:i.bump,rustedIronRoughness:i.roughness,darkOak:o.albedo,darkOakBump:o.bump,darkOakRoughness:o.roughness,bathroomTile:r.albedo,bathroomTileBump:r.bump,bathroomTileRoughness:r.roughness,atticPlanks:a.albedo,atticPlanksBump:a.bump,crateWood:l.albedo,crateWoodBump:l.bump,carpet:c.albedo,carpetBump:c.bump,mattress:h.albedo,mattressBump:h.bump,portrait:d,mirrorGlass:u,softHalo:f,dustMote:g,dispose(){for(const m of _)m.dispose()}}}function B_(s){const t=new Lt({map:s.woodFloor,bumpMap:s.woodFloorBump,bumpScale:.032,roughnessMap:s.woodFloorRoughness,roughness:.88,metalness:.06}),e=new Lt({map:s.atticPlanks,bumpMap:s.atticPlanksBump,bumpScale:.036,roughness:.94,metalness:.02}),n=new Lt({map:s.bathroomTile,bumpMap:s.bathroomTileBump,bumpScale:.028,roughnessMap:s.bathroomTileRoughness,roughness:.78,metalness:.08}),i=new Lt({map:s.wallpaper,bumpMap:s.wallpaperBump,bumpScale:.024,roughnessMap:s.wallpaperRoughness,roughness:.94,metalness:.02}),o=new Lt({map:s.wainscot,bumpMap:s.wainscotBump,bumpScale:.038,roughness:.68,metalness:.08}),r=new Lt({map:s.atticPlanks,bumpMap:s.atticPlanksBump,bumpScale:.036,color:new $t(12892842),roughness:.95,metalness:.02}),a=new Lt({map:s.bathroomTile,bumpMap:s.bathroomTileBump,bumpScale:.026,roughnessMap:s.bathroomTileRoughness,color:new $t(13819096),roughness:.72,metalness:.06}),l=new Lt({map:s.plasterCeiling,bumpMap:s.plasterCeilingBump,bumpScale:.022,roughness:.96,metalness:0}),c=new Lt({map:s.darkOak,bumpMap:s.darkOakBump,bumpScale:.028,roughnessMap:s.darkOakRoughness,roughness:.82,metalness:.08}),h=new Lt({map:s.rustedIron,bumpMap:s.rustedIronBump,bumpScale:.036,roughnessMap:s.rustedIronRoughness,roughness:.82,metalness:.68}),d=new Lt({map:s.crateWood,bumpMap:s.crateWoodBump,bumpScale:.032,roughness:.9,metalness:.04}),u=new Lt({color:11962940,emissive:new $t(2234118),emissiveIntensity:.16,roughness:.34,metalness:.84}),f=new Lt({color:6046498,roughness:.58,metalness:.72}),g=new Lt({color:658190,roughness:.96,metalness:.08}),_=new Lt({map:s.carpet,bumpMap:s.carpetBump,bumpScale:.022,roughness:.96,metalness:0}),m=new Lt({map:s.mattress,bumpMap:s.mattressBump,bumpScale:.026,roughness:.92,metalness:0}),p=new Lt({color:10134686,roughness:.32,metalness:.1}),x=new Lt({map:s.portrait,roughness:.64,metalness:.06}),b=new Lt({map:s.mirrorGlass,roughness:.16,metalness:.86}),y=[t,e,n,i,o,r,a,l,c,h,d,u,f,g,_,m,p,x,b];return{woodFloor:t,atticFloor:e,bathroomFloor:n,wallpaper:i,wainscot:o,atticWall:r,bathroomWall:a,plasterCeiling:l,darkOak:c,rustedIron:h,crateWood:d,brass:u,antiqueBronze:f,matteBlack:g,carpet:_,mattress:m,porcelain:p,portrait:x,mirrorGlass:b,dispose(){for(const E of y)E.dispose()}}}function Zi(s){const t=_t(s,0,1);return t*t*(3-2*t)}function ve(s,t,e,n=2.4,i=!1){const o=new Ht(s,t,e),r=o.attributes.position,a=o.attributes.normal,l=o.attributes.uv;for(let c=0;c<r.count;c++){const h=Math.abs(a.getX(c)),d=Math.abs(a.getY(c)),u=l.getX(c),f=l.getY(c);h>.5?l.setXY(c,u*e/n,i?f:f*t/n):d>.5?l.setXY(c,u*s/n,f*e/n):l.setXY(c,u*s/n,i?f:f*t/n)}return l.needsUpdate=!0,o}class V_{buckets=new Map;pushGeo(t,e){let n=this.buckets.get(t);n||(n=[],this.buckets.set(t,n)),n.push(e)}addBox(t,e,n,i,o,r,a,l=2.4,c=!1){const h=n-e,d=o-i,u=a-r;if(h<=.001||d<=.001||u<=.001)return;const f=ve(h,d,u,l,c);f.translate((e+n)*.5,(i+o)*.5,(r+a)*.5),this.pushGeo(t,f)}addUnitUVBox(t,e,n,i,o,r,a){const l=n-e,c=o-i,h=a-r;if(l<=.001||c<=.001||h<=.001)return;const d=new Ht(l,c,h);d.translate((e+n)*.5,(i+o)*.5,(r+a)*.5),this.pushGeo(t,d)}addOrientedBox(t,e,n,i,o,r,a,l=0,c=0,h=0,d=2){const u=ve(e,n,i,d),f=new ge,g=new Mn(l,c,h,"XYZ");f.makeRotationFromEuler(g),f.setPosition(o,r,a),u.applyMatrix4(f),this.pushGeo(t,u)}buildMeshes(t){const e=new Vt;e.name="manor_static_geometry";const n=new Set(["woodFloor","atticFloor","bathroomFloor","plasterCeiling","carpet","wainscot","portrait","mirrorGlass"]);for(const[i,o]of this.buckets.entries()){if(o.length===0)continue;const r=m_(o,!1);for(const l of o)l.dispose();if(!r)continue;r.computeBoundingSphere();const a=new st(r,t[i]);a.name=`static_${i}`,a.receiveShadow=!0,a.castShadow=!n.has(i),e.add(a)}return e}}function ai(s,t){s.traverse(e=>{Object.assign(e.userData,t)})}function G_(s,t){const n=t.endCoord-t.startCoord,i=t.endY-t.startY,o=Math.abs(n)/16,r=i/16,a=Math.sign(n),l=t.minX+.14,c=t.maxX-.14,h=Math.hypot(Math.abs(n),i),d=Math.atan2(i,Math.abs(n))*-a;for(let _=0;_<16;_++){const m=t.startCoord+a*_*o,p=t.startCoord+a*(_+1)*o,x=Math.min(m,p),b=Math.max(m,p),y=t.startY+(_+.72)*r,E=Math.max(t.startY,y-.28);s.addBox("darkOak",l,c,E,y,x,b,1.6),s.addBox("carpet",l+.48,c-.48,y,y+.012,x+.02,b-.02,1.8)}const u=(t.minX+t.maxX)*.5,f=(t.startY+t.endY)*.5-.16,g=(t.startCoord+t.endCoord)*.5;s.addOrientedBox("darkOak",c-l,.22,h+.12,u,f,g,d,0,0,2);for(const _ of[t.minX+.19,t.maxX-.19]){s.addOrientedBox("darkOak",.12,.34,h+.15,_,f+.22,g,d,0,0,2),s.addOrientedBox("darkOak",.085,.08,h+.15,_,(t.startY+t.endY)*.5+.96,g,d,0,0,1.6);for(let m=0;m<=8;m++){const p=m/8,x=mt(t.startCoord,t.endCoord,p),b=mt(t.startY,t.endY,p),y=m===0||m===8,E=y?.055:.032;s.addBox("darkOak",_-E,_+E,b,b+.96,x-E,x+E,1.2),y&&s.addBox("brass",_-.042,_+.042,b+.96,b+1.03,x-.042,x+.042,.6)}}}function H_(s,t,e,n,i,o,r){const a=e-t,l=r-o,c=a>=l;s.addBox("darkOak",t,e,i-.09,i,o,r,1.8),s.addBox("darkOak",t,e,n,n+.1,o,r,1.8);const d=Math.max(2,Math.round((c?a:l)/.55)),u=(t+e)*.5,f=(o+r)*.5;for(let g=0;g<=d;g++){const _=g/d,m=g===0||g===d,p=m?.065:.03;if(c){const x=mt(t+.07,e-.07,_);s.addBox("darkOak",x-p,x+p,n+.1,i-.09,f-p,f+p,1.2),m&&s.addBox("brass",x-.045,x+.045,i,i+.055,f-.045,f+.045,.5)}else{const x=mt(o+.07,r-.07,_);s.addBox("darkOak",u-p,u+p,n+.1,i-.09,x-p,x+p,1.2),m&&s.addBox("brass",u-.045,u+.045,i,i+.055,x-.045,x+.045,.5)}}}function W_(s,t){if(t.material!=="wallpaper")return;const e=t.minY<2?0:t.minY<6?4:8;if(e>=8)return;const n=t.minY<=e+.08&&t.maxY>=e+3.55,i=t.minY>=e+2.35&&t.maxY>=e+3.55;if(!n&&!i)return;const o=t.maxX-t.minX,r=t.maxZ-t.minZ,a=o<.45&&r>=.4,l=r<.45&&o>=.4;if(!a&&!l)return;const c=e+3.68,h=e+3.8,d=e+.14,u=e+.96,f=e+1.03;if(a){let g=t.maxX<11.75,_=t.minX>-11.75;(t.id==="w_1f_stair_west"||t.id==="w_2f_stair_west")&&(g=!1),(t.id==="w_1f_stair_east"||t.id==="w_2f_stair_east")&&(_=!1);const m=(p,x)=>{const b=v=>x>0?[p,p+v]:[p-v,p],[y,E]=b(.038);if(s.addBox("darkOak",y,E,c,h,t.minZ,t.maxZ,2),n){const[v,A]=b(.032),[w,S]=b(.018),[M,P]=b(.038);s.addBox("darkOak",v,A,e,d,t.minZ,t.maxZ,2),s.addBox("wainscot",w,S,d,u,t.minZ,t.maxZ,1.5,!0),s.addBox("darkOak",M,P,u,f,t.minZ,t.maxZ,2)}};g&&m(t.maxX,1),_&&m(t.minX,-1)}else if(l){let g=t.maxZ<9.75,_=t.minZ>-9.75;t.id==="w_1f_stair_north"&&(g=!1),t.id==="w_2f_stair_south"&&(_=!1);const m=(p,x)=>{const b=v=>x>0?[p,p+v]:[p-v,p],[y,E]=b(.038);if(s.addBox("darkOak",t.minX,t.maxX,c,h,y,E,2),n){const[v,A]=b(.032),[w,S]=b(.018),[M,P]=b(.038);s.addBox("darkOak",t.minX,t.maxX,e,d,v,A,2),s.addBox("wainscot",t.minX,t.maxX,d,u,w,S,1.5,!0),s.addBox("darkOak",t.minX,t.maxX,u,f,M,P,2)}};g&&m(t.maxZ,1),_&&m(t.minZ,-1)}}function xi(s,t,e,n,i,o,r,a){const d=r*.5,u=a*.5,f=(A,w)=>e>0?[t+A,t+w]:[t-w,t-A],[g,_]=f(0,.055),[m,p]=f(.005,.055-.01),[x,b]=f(.004,.024),y=(A,w,S,M,P,D,k=!1)=>{n==="x"?k?s.addUnitUVBox(A,w[0],w[1],P,D,S,M):s.addBox(A,w[0],w[1],P,D,S,M,1.2):k?s.addUnitUVBox(A,S,M,P,D,w[0],w[1]):s.addBox(A,S,M,P,D,w[0],w[1],1.2)};y("darkOak",[g,_],i-d,i+d,o+u-.085,o+u),y("darkOak",[g,_],i-d,i+d,o-u,o-u+.085),y("darkOak",[g,_],i-d,i-d+.085,o-u+.085,o+u-.085),y("darkOak",[g,_],i+d-.085,i+d,o-u+.085,o+u-.085);const E=d-.085,v=u-.085;y("brass",[m,p],i-E,i+E,o+v-.022,o+v),y("brass",[m,p],i-E,i+E,o-v,o-v+.022),y("brass",[m,p],i-E,i-E+.022,o-v+.022,o+v-.022),y("brass",[m,p],i+E-.022,i+E,o-v+.022,o+v-.022),y("portrait",[x,b],i-E+.022,i+E-.022,o-v+.022,o+v-.022,!0)}function X_(s,t){for(const e of t.floorSlabs)e.floor===1?s.addBox("woodFloor",e.minX,e.maxX,-.2,0,e.minZ,e.maxZ,2.8):e.floor===2?(e.id==="slab_2f_east"?(s.addBox("woodFloor",8,12,3.9,4,-10,-5,2.8),s.addBox("bathroomFloor",8,12,3.9,4,-5,2,1.8),s.addBox("woodFloor",8,12,3.9,4,2,10,2.8)):s.addBox("woodFloor",e.minX,e.maxX,3.9,4,e.minZ,e.maxZ,2.8),s.addBox("plasterCeiling",e.minX,e.maxX,3.8,3.9,e.minZ,e.maxZ,3.6)):(s.addBox("atticFloor",e.minX,e.maxX,7.9,8,e.minZ,e.maxZ,2.8),s.addBox("plasterCeiling",e.minX,e.maxX,7.8,7.9,e.minZ,e.maxZ,3.6));s.addBox("plasterCeiling",-12.15,12.15,11.6,11.8,-10.15,10.15,3.6);for(const e of[-7.4,-4,-.6,2.8,6.2])s.addBox("darkOak",-3.88,4.88,3.62,3.8,e-.11,e+.11,2.2),s.addBox("darkOak",-3.88,4.88,7.62,7.8,e-.11,e+.11,2.2);s.addBox("darkOak",-3.88,-3.7,3.62,3.8,-9.85,9.85,2.4),s.addBox("darkOak",4.7,4.88,3.62,3.8,-9.85,9.85,2.4);for(const e of[-4,-.6,2.8])s.addBox("darkOak",-3.88,-3.78,0,3.8,e-.11,e+.11,1.8),e!==-.6&&s.addBox("darkOak",4.78,4.88,0,3.8,e-.11,e+.11,1.8);for(const e of[3.5,7])s.addBox("darkOak",-11.85,-4.12,7.64,7.8,e-.1,e+.1,2.2),s.addBox("darkOak",4.12,11.85,7.64,7.8,e-.1,e+.1,2.2);for(let e=-9.5;e<=9.5;e+=3.8)s.addBox("darkOak",e-.11,e+.11,11.32,11.6,-9.85,9.85,2.4);for(const e of t.wallMeshes){const n=e.material==="bathroomWall"?1.8:2.6;s.addBox(e.material,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ,n),W_(s,e)}for(const e of t.doors){const n=e.width*.5+.04,i=e.hingePos.y,o=i+e.height+.04;e.axis==="x"?(s.addBox("darkOak",e.centerPos.x-n-.07,e.centerPos.x-n,i,o,e.centerPos.z-.165,e.centerPos.z+.165,1.6),s.addBox("darkOak",e.centerPos.x+n,e.centerPos.x+n+.07,i,o,e.centerPos.z-.165,e.centerPos.z+.165,1.6),s.addBox("darkOak",e.centerPos.x-n-.1,e.centerPos.x+n+.1,o-.07,o+.06,e.centerPos.z-.18,e.centerPos.z+.18,1.6)):(s.addBox("darkOak",e.centerPos.x-.165,e.centerPos.x+.165,i,o,e.centerPos.z-n-.07,e.centerPos.z-n,1.6),s.addBox("darkOak",e.centerPos.x-.165,e.centerPos.x+.165,i,o,e.centerPos.z+n,e.centerPos.z+n+.07,1.6),s.addBox("darkOak",e.centerPos.x-.18,e.centerPos.x+.18,o-.07,o+.06,e.centerPos.z-n-.1,e.centerPos.z+n+.1,1.6))}s.addBox("darkOak",2.84,3.16,8,10.74,4.22,4.3,1.6),s.addBox("darkOak",2.84,3.16,8,10.74,6.7,6.78,1.6),s.addBox("darkOak",2.84,3.16,10.68,10.78,4.22,6.78,1.6);for(const e of t.slopes)G_(s,e);for(const e of t.railingMeshes)H_(s,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ);for(const e of t.propBoxes)s.addBox(e.material,e.minX,e.maxX,e.minY,e.maxY,e.minZ,e.maxZ,1.8);for(const e of t.drawers){const n=e.cabinetBox,i=e.closedPos.y-e.drawerSize.height*.52,o=e.closedPos.y+e.drawerSize.height*.52;s.addBox("darkOak",n.minX,n.maxX,n.minY,i,n.minZ,n.maxZ,1.6),s.addBox("darkOak",n.minX-.03,n.maxX+.03,o,n.maxY,n.minZ-.03,n.maxZ,1.6),s.addBox("darkOak",n.minX,n.maxX,i,o,n.maxZ-.08,n.maxZ,1.6);const r=e.closedPos.x-e.drawerSize.width*.52,a=e.closedPos.x+e.drawerSize.width*.52;s.addBox("darkOak",n.minX,r,i,o,n.minZ,n.maxZ-.08,1.6),s.addBox("darkOak",a,n.maxX,i,o,n.minZ,n.maxZ-.08,1.6);const l=(n.minX+n.maxX)*.5;s.addBox("brass",l-.14,l+.14,n.minY+.36,n.minY+.4,n.minZ-.03,n.minZ,.5)}s.addBox("carpet",-1.25,1.25,.002,.012,-5.8,9.2,2.2),s.addBox("carpet",-1,1,4.002,4.012,-6.2,7.2,2.2),xi(s,-3.88,1,"x",1.1,2.02,1.32,1.56),xi(s,-3.88,1,"x",-2.3,2.02,1.18,1.44),xi(s,-9.85,1,"z",-2.15,2.05,1.24,1.5),xi(s,-9.85,1,"z",2.15,2.05,1.24,1.5),xi(s,11.85,-1,"x",-5.4,2.02,1.28,1.52),xi(s,4.88,-1,"x",-2.7,6.02,1.24,1.48),xi(s,-3.88,1,"x",2.9,6.02,1.22,1.46),s.addBox("darkOak",-.46,.46,2.55,2.68,-9.82,-9.16,1.4),s.addBox("brass",-.24,.24,1.92,2.38,-9.23,-9.19,.6),s.addBox("porcelain",-.19,.19,1.97,2.33,-9.2,-9.18,.6),s.addBox("rustedIron",-.02,.02,2.14,2.28,-9.185,-9.17,.4),s.addBox("rustedIron",0,.12,2.13,2.165,-9.185,-9.17,.4),s.addBox("brass",-.06,.06,.92,1.06,-9.23,-9.19,.4),s.addBox("brass",-.015,.015,1.06,1.72,-9.23,-9.2,.4),s.addBox("darkOak",11.79,11.85,5.12,6.28,-2.18,-.82,1.2),s.addBox("brass",11.78,11.8,5.18,6.22,-2.12,-.88,.8),s.addUnitUVBox("mirrorGlass",11.77,11.79,5.22,6.18,-2.08,-.92),s.addBox("rustedIron",11.2,11.68,4.92,4.95,-1.85,-1.15,.8),s.addBox("brass",11.64,11.74,4.92,5.12,-1.54,-1.46,.6),s.addBox("brass",11.54,11.7,5.08,5.12,-1.53,-1.47,.6)}function Y_(s,t){const e=new Vt;e.name=`door_pivot_${s.id}`,e.position.set(s.hingePos.x,s.hingePos.y,s.hingePos.z),e.rotation.y=s.closedYaw;const n=new Vt;n.name=`door_mesh_${s.id}`;const i=ve(s.width,s.height,s.thickness,1.8),o=new st(i,t.darkOak);o.position.set(s.width*.5,s.height*.5,0),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const r=ve(s.width-.18,.14,s.thickness+.025,1.6);for(const d of[.35,1.25,s.height-.25]){const u=new st(r,t.darkOak);u.position.set(s.width*.5,d,0),u.castShadow=!0,u.receiveShadow=!0,n.add(u)}const a=new Ht(.06,.22,s.thickness+.03),l=new st(a,t.brass);l.position.set(s.width-.16,1.05,0),n.add(l);const c=new me(.042,10,8);for(const d of[-1,1]){const u=new st(c,t.brass);u.position.set(s.width-.16,1.05,d*(s.thickness*.5+.055)),n.add(u)}const h=new Ht(.06,.16,s.thickness+.03);for(const d of[.42,1.28,2.12]){const u=new st(h,t.rustedIron);u.position.set(.03,d,0),n.add(u)}return e.add(n),ai(e,{interactKind:"door",doorId:s.id}),{id:s.id,name:s.name,floor:s.floor,hingePos:{...s.hingePos},centerPos:{...s.centerPos},colliderId:s.colliderId,pivot:e,mesh:n,closedYaw:s.closedYaw,openYaw:s.openYaw,isOpen:!1,openProgress:0}}function q_(s,t){const{width:e,height:n,depth:i}=s.drawerSize,o=.035,r=new Vt;r.name=`drawer_${s.id}`,r.position.set(s.closedPos.x,s.closedPos.y,s.closedPos.z);const a=(l,c,h,d,u,f,g)=>{const _=new st(new Ht(l,c,h),g);_.position.set(d,u,f),_.castShadow=!0,_.receiveShadow=!0,r.add(_)};return a(e+.04,n,o*1.3,0,0,-i*.5,t.darkOak),a(e-o*2,o,i-o,0,-n*.5+o*.5,0,t.crateWood),a(o,n-.02,i,-e*.5+o*.5,0,0,t.darkOak),a(o,n-.02,i,e*.5-o*.5,0,0,t.darkOak),a(e,n-.02,o,0,0,i*.5-o*.5,t.darkOak),a(.24,.036,.05,0,.01,-i*.5-.04,t.brass),ai(r,{interactKind:"drawer",drawerId:s.id}),{id:s.id,name:s.name,floor:s.floor,room:s.room,mesh:r,closedPos:{...s.closedPos},openOffset:{...s.openOffset},isOpen:!1,openProgress:0,itemAnchorClosed:{...s.itemAnchorClosed},itemAnchorOpen:{...s.itemAnchorOpen}}}function Z_(s,t){const e=new Vt;e.name=`wardrobe_${s.id}`;const n=s.wardrobeCenter??s.insidePos;e.position.set(n.x,n.y,n.z),e.rotation.y=s.wardrobeRotY??0;const i=1.28,o=2.32,r=1.04,a=.075,l=(_,m,p,x,b,y,E,v)=>{const A=new st(ve(m,p,x,1.8),v);A.position.set(b,y,E),A.castShadow=!0,A.receiveShadow=!0,_.add(A)};l(e,i,o,a,0,o*.5,-r*.5+a*.5,t.darkOak),l(e,a,o,r-a,-i*.5+a*.5,o*.5,a*.5,t.darkOak),l(e,a,o,r-a,i*.5-a*.5,o*.5,a*.5,t.darkOak),l(e,i+.08,.1,r+.06,0,o-.05,.01,t.darkOak),l(e,i+.04,.08,r+.02,0,.04,0,t.darkOak);const c=new Vt;c.name=`wardrobe_door_${s.id}`,c.position.set(-i*.5+a,0,r*.5-.04);const h=i-a*2,d=0;l(c,h,.62,.045,h*.5,.39,d,t.darkOak),l(c,h,.24,.045,h*.5,2.1,d,t.darkOak),l(c,.09,1.3,.045,.045,1.34,d,t.darkOak),l(c,.09,1.3,.045,h-.045,1.34,d,t.darkOak);const u=h*.5,f=[-.42,-.31,-.2,-.095,.095,.2,.31,.42];for(const _ of f)l(c,.052,1.28,.032,u+_,1.34,d,t.darkOak);const g=new me(.03,8,8);for(const _ of[u-.08,u+.08]){const m=new st(g,t.brass);m.position.set(_,1.12,.045),c.add(m)}return e.add(c),ai(e,{interactKind:"wardrobe",hideSpotId:s.id}),{id:s.id,name:s.name,type:"wardrobe",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},mesh:e,doorPivot:c}}function $_(s,t,e){const n=new Vt;n.name=`hide_bed_${s.id}`;const i=s.furnitureBox,o=(s.floor-1)*Gs,r=i.maxX-i.minX,a=i.maxZ-i.minZ,l=(i.minX+i.maxX)*.5,c=(i.minZ+i.maxZ)*.5,h=i.minY,d=new Lt({color:7021098,map:t.carpet.map,roughness:.92,metalness:.02}),u=new Lt({color:12892842,roughness:.9,metalness:0}),f=new Lt({color:14011580,roughness:.88,metalness:0});e.push(d,u,f);const g=(ot,ht,tt,lt,vt,ut=0,It=0,Bt=0)=>{const zt=new st(ot,ht);return zt.position.set(tt,lt,vt),(ut||It||Bt)&&zt.rotation.set(ut,It,Bt),zt.castShadow=!0,zt.receiveShadow=!0,n.add(zt),zt},_=.13,m=1.66,p=1.02,x=ve(_,m,_,1.4),b=ve(_,p,_,1.4),y=new Ht(_+.04,.05,_+.04),E=new me(.058,10,8);for(const ot of[i.minX+.075,i.maxX-.075])g(x,t.darkOak,ot,o+m*.5,i.maxZ-.075),g(y,t.darkOak,ot,o+m-.04,i.maxZ-.075),g(E,t.brass,ot,o+m+.045,i.maxZ-.075),g(b,t.darkOak,ot,o+p*.5,i.minZ+.075),g(y,t.darkOak,ot,o+p-.04,i.minZ+.075),g(E,t.brass,ot,o+p+.045,i.minZ+.075);const v=1.04,A=h;g(ve(r-.24,v,.09,1.8),t.darkOak,l,A+v*.5,i.maxZ-.08),g(ve(r-.14,.11,.14,1.6),t.darkOak,l,A+v+.04,i.maxZ-.08);for(const ot of[-.74,0,.74])g(ve(.58,.68,.04,1.4),t.crateWood,l+ot,A+.54,i.maxZ-.135);const w=.44;g(ve(r-.24,w,.08,1.8),t.darkOak,l,h+w*.5,i.minZ+.08),g(ve(r-.16,.07,.12,1.6),t.darkOak,l,h+w+.025,i.minZ+.08);const S=.16,M=ve(.08,S,a-.24,1.6);g(M,t.darkOak,i.minX+.06,h+S*.5,c),g(M,t.darkOak,i.maxX-.06,h+S*.5,c);const P=ve(r-.22,.035,.14,1.4);for(let ot=0;ot<7;ot++){const ht=mt(i.minZ+.28,i.maxZ-.28,ot/6);g(P,t.crateWood,l,h+.045,ht)}const D=h+.07,k=.26;g(ve(r-.22,k,a-.24,1.6),t.mattress,l,D+k*.5,c);const z=D+k;g(new Ht(r-.2,.045,.42),u,l,z+.018,c+.26);const F=a*.64,N=i.minZ+.12+F*.5;g(new Ht(r-.16,.06,F),d,l,z+.03,N);const G=new Ht(.055,.34,F-.04);g(G,d,i.minX+.055,z-.13,N,0,0,.04),g(G,d,i.maxX-.055,z-.13,N,0,0,-.04),g(new Ht(r-.22,.22,.05),d,l,z-.07,i.minZ+.115);const H=new me(.42,12,8);g(H,f,l-.58,z+.13,i.maxZ-.42,.34,.08,.04).scale.set(1.12,.34,.68),g(H,f,l+.56,z+.13,i.maxZ-.44,.3,-.12,-.03).scale.set(1.08,.32,.66);const $=new st(new Ht(2.5,.016,1.05),t.carpet);return $.position.set(l,o+.008,i.minZ-.58),$.receiveShadow=!0,n.add($),ai(n,{interactKind:"bed",hideSpotId:s.id}),{id:s.id,name:s.name,type:"bed",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},mesh:n}}function J_(s,t){const e=new Vt;e.name=`hide_furniture_${s.id}`;const n=s.furnitureBox,i=s.insidePos.y,o=n.maxX-n.minX,r=n.maxY-n.minY,a=n.maxZ-n.minZ,l=(n.minX+n.maxX)*.5,c=(n.minZ+n.maxZ)*.5,h=new st(ve(o,r,a,1.8),t.darkOak);h.position.set(l,n.minY+r*.5,c),h.castShadow=!0,h.receiveShadow=!0,e.add(h);const d=.11,u=n.minY-i,f=ve(d,u,d,1.2),g=[[n.minX+d*.6,n.minZ+d*.6],[n.maxX-d*.6,n.minZ+d*.6],[n.minX+d*.6,n.maxZ-d*.6],[n.maxX-d*.6,n.maxZ-d*.6]];for(const[_,m]of g){const p=new st(f,t.darkOak);p.position.set(_,i+u*.5,m),p.castShadow=!0,p.receiveShadow=!0,e.add(p)}return ai(e,{interactKind:"under_furniture",hideSpotId:s.id}),{id:s.id,name:s.name,type:"under_furniture",floor:s.floor,room:s.room,anchorPos:{...s.anchorPos},insidePos:{...s.insidePos},lookYaw:s.lookYaw,exitPos:{...s.exitPos},zone:s.zone?{...s.zone}:void 0,mesh:e}}function j_(s,t){const e=new Vt;e.name="main_exit_door_rig",e.position.set(s.x,s.y,s.z);const n=new st(ve(.24,3.05,.32,1.6),t.darkOak);n.position.set(-1.12,1.525,-.04),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new st(ve(.24,3.05,.32,1.6),t.darkOak);i.position.set(1.12,1.525,-.04),i.castShadow=!0,i.receiveShadow=!0,e.add(i);const o=new st(ve(2.56,.44,.38,1.6),t.rustedIron);o.position.set(0,2.98,-.08),o.castShadow=!0,o.receiveShadow=!0,e.add(o);const r=new Vt;r.name="exit_door_pivot",r.position.set(-.98,0,0);const a=new Vt,l=new st(ve(1.96,2.74,.12,1.8),t.darkOak);l.position.set(.98,1.37,0),l.castShadow=!0,l.receiveShadow=!0,a.add(l);for(const F of[.45,1.37,2.28]){const N=new st(new Ht(1.92,.1,.15),t.rustedIron);N.position.set(.98,F,0),a.add(N)}const c=new Vt;c.name="exit_lock_cylinder",c.position.set(1.64,1.15,-.09);const h=new st(new Ht(.22,.34,.04),t.brass);c.add(h);const d=new st(new qt(.055,.055,.07,14),t.brass);d.rotation.x=Math.PI*.5,d.position.z=-.035,c.add(d);const u=new Lt({color:13378082,emissive:new $t(16722466),emissiveIntensity:1.6,roughness:.3}),f=new st(new me(.032,10,8),u);f.position.set(0,.11,-.03),c.add(f),a.add(c),r.add(a),e.add(r);const g=1.38,_=2.66,m=new Vt;m.name="exit_iron_shutter",m.position.set(0,g,-.14);const p=new st(ve(2.04,2.72,.06,1.4),t.rustedIron);p.castShadow=!0,p.receiveShadow=!0,m.add(p);for(let F=-1.15;F<=1.15;F+=.32){const N=new st(new Ht(2.08,.045,.09),t.rustedIron);N.position.y=F,m.add(N)}e.add(m);const x=new st(new qt(.075,.082,.06,12),t.rustedIron);x.rotation.x=Math.PI*.5,x.position.set(-1.12,2.55,-.18),e.add(x);const b=new Lt({color:13378082,emissive:new $t(16720418),emissiveIntensity:1.8,roughness:.25}),y=new st(new me(.052,12,10),b);y.position.set(-1.12,2.55,-.22),e.add(y);const E=new Vt;E.name="exit_iron_chains",E.position.set(0,1.25,-.21);const v=new kn(.068,.02,8,14),A=new kn(.075,.022,8,14);for(const F of[.42,-.42]){for(const N of[-1,1]){const G=N*1.04,H=new st(A,t.rustedIron);H.position.set(Math.cos(F)*G,Math.sin(F)*G,.03),H.rotation.y=Math.PI*.5,E.add(H)}for(let N=-9;N<=9;N++){const G=new st(v,t.rustedIron),H=N*.11;G.position.set(Math.cos(F)*H,Math.sin(F)*H,0),G.scale.set(1.28,.78,1),G.rotation.z=F,Math.abs(N)%2===1&&(G.rotation.x=Math.PI*.48),G.castShadow=!0,E.add(G)}}const w=new Vt;w.position.set(0,-.04,-.045);const S=new st(new Ht(.22,.24,.088),t.antiqueBronze);S.castShadow=!0,w.add(S);const M=new st(new Ht(.236,.06,.096),t.rustedIron);M.position.y=.055,w.add(M);const P=new st(new Ht(.234,.042,.094),t.rustedIron);P.position.y=-.09,w.add(P);const D=new st(new qt(.022,.022,.02,10),t.matteBlack);D.rotation.x=Math.PI*.5,D.position.set(0,-.005,-.042),w.add(D);const k=new st(new Ht(.018,.052,.02),t.matteBlack);k.position.set(0,-.035,-.042),w.add(k);const z=new st(new kn(.078,.023,10,18,Math.PI),t.rustedIron);return z.position.set(0,.115,0),z.castShadow=!0,w.add(z),E.add(w),e.add(E),ai(e,{interactKind:"exit",id:"main_exit"}),{group:e,position:{...s},doorPivot:r,doorMesh:a,shutterMesh:m,shutterClosedY:g,shutterOpenY:_,shutterLightMat:b,chainGroup:E,lockCylinderMesh:c,lockLightMat:u}}function K_(s,t){const e=new Vt;e.name="breaker_box_rig",e.position.set(s.x,s.y,s.z);const n=new st(ve(.78,.98,.28,1),t.rustedIron);n.position.set(0,0,-.1),n.castShadow=!0,n.receiveShadow=!0,e.add(n);const i=new st(new Ht(.64,.82,.04),new Lt({color:1711392,roughness:.7,metalness:.5}));i.position.set(0,0,.04),e.add(i);for(const g of[-.22,.22]){const _=new st(new qt(.032,.032,1.9,8),t.rustedIron);_.position.set(g,1.4,-.12),e.add(_)}const o=new st(new Ht(.16,.28,.06),t.porcelain);o.position.set(-.16,.04,.06),e.add(o);const r=new Lt({color:15116338,emissive:new $t(6699528),emissiveIntensity:.7,roughness:.35,metalness:.55}),a=new st(new qt(.042,.042,.22,12),r);a.position.set(-.16,.04,.095),a.visible=!1,e.add(a);const l=new Vt;l.position.set(.18,.02,.06),l.rotation.x=.65;const c=new st(new Ht(.04,.04,.22),t.rustedIron);c.position.set(0,0,.11),l.add(c);const h=new st(new qt(.028,.028,.18,10),new Lt({color:10888738,roughness:.5,metalness:.2}));h.rotation.z=Math.PI*.5,h.position.set(0,0,.22),l.add(h),e.add(l);const d=new Lt({color:16721446,emissive:new $t(16720418),emissiveIntensity:2.2,roughness:.2}),u=new st(new me(.055,10,8),d);u.position.set(0,.32,.075),e.add(u);const f=new ns(16721446,10,13,1.4);return f.castShadow=!1,f.position.set(0,.25,.35),e.add(f),ai(e,{interactKind:"breaker",id:"breaker_box"}),{group:e,position:{...s},leverPivot:l,fuseMesh:a,statusLightMat:d,indicatorLight:f}}function Q_(s,t,e){const n=new Vt;n.name="sealed_crate_rig",n.position.set(s.x,s.y,s.z);const i=1.18,o=.9,r=1.08,a=.08,l=(f,g,_,m,p,x)=>{const b=new st(ve(f,g,_,1.4),e.crateWood);b.position.set(m,p,x),b.castShadow=!0,b.receiveShadow=!0,n.add(b)};l(i,o,a,0,o*.5,-r*.5+a*.5),l(i,o,a,0,o*.5,r*.5-a*.5),l(a,o,r-a*2,-i*.5+a*.5,o*.5,0),l(a,o,r-a*2,i*.5-a*.5,o*.5,0),l(i-a*2,.08,r-a*2,0,.44,0);const c=new st(ve(i+.04,.07,r+.04,1.4),e.crateWood);c.position.set(0,o+.02,0),c.castShadow=!0,c.receiveShadow=!0,n.add(c);const h=new Vt;h.name="sealed_crate_planks";const d=[[i+.14,.045,.16,0,o+.075,-.18,.24],[i+.14,.045,.16,0,o+.075,.18,-.22],[i+.12,.14,.045,0,o*.68,-r*.5-.025,.12]];for(const[f,g,_,m,p,x,b]of d){const y=new st(ve(f,g,_,1.2),e.darkOak);y.position.set(m,p,x),p>o?y.rotation.y=b:y.rotation.z=b,y.castShadow=!0,h.add(y)}const u=new qt(.018,.018,.03,6);for(const[f,g]of[[-.44,-.26],[.44,-.09],[-.44,.26],[.44,.09]]){const _=new st(u,e.rustedIron);_.position.set(f,o+.1,g),h.add(_)}return n.add(h),ai(n,{interactKind:"crate",id:"sealed_crate"}),{group:n,position:{...s},planksGroup:h,lidMesh:c,keyAnchorPos:{...t}}}function t1(s){const e=new Float32Array(720),n=new Float32Array(720),i=new Float32Array(240);let o=424299;const r=()=>{o=o+1831565813>>>0;let h=Math.imul(o^o>>>15,1|o);return h=h+Math.imul(h^h>>>7,61|h)^h,((h^h>>>14)>>>0)/4294967296};for(let h=0;h<240;h++){const u=h%3*Gs,f=-11.2+r()*22.4,g=u+.45+r()*3.1,_=-9.2+r()*18.4;n[h*3]=f,n[h*3+1]=g,n[h*3+2]=_,e[h*3]=f,e[h*3+1]=g,e[h*3+2]=_,i[h]=r()*Math.PI*2}const a=new ke;a.setAttribute("position",new tn(e,3));const l=new $c({map:s,color:15129284,size:.085,sizeAttenuation:!0,transparent:!0,opacity:.3,depthWrite:!1,blending:Fs}),c=new Jc(a,l);return c.name="manor_dust_motes",c.frustumCulled=!1,{points:c,basePositions:n,phases:i,material:l}}function e1(s,t,e){const n=[],i=new du(7374512,2893088,.9);s.add(i);const o=new gu(2634569,.34);s.add(o);const r=(x,b,y)=>{const E=new Ha({map:e.softHalo,color:x,transparent:!0,opacity:y,depthWrite:!1,blending:Fs}),v=new Zc(E);return v.scale.set(b,b,1),{sprite:v,mat:E}},a=(x,b,y,E,v,A,w,S,M,P,D,k,z=!1)=>{const F=new Vt;F.name=x,F.position.set(b,y,v);const N=Math.max(.24,y-E),G=Math.max(.12,N-.12),H=new st(new qt(.14,.08,.05,12),t.rustedIron);H.position.y=-.025,F.add(H);const j=new st(new qt(.015,.015,G,8),t.rustedIron);if(j.position.y=-G*.5,F.add(j),z){const lt=new st(new kn(.36,.018,8,20),t.rustedIron);lt.rotation.x=Math.PI*.5,lt.position.y=-G+.02,F.add(lt);for(let vt=0;vt<4;vt++){const ut=vt*Math.PI/2,It=new st(new Ht(.36,.016,.016),t.rustedIron);It.position.set(Math.cos(ut)*.18,-G+.02,Math.sin(ut)*.18),It.rotation.y=-ut,F.add(It);const Bt=new st(new qt(.022,.018,.055,8),t.brass);Bt.position.set(Math.cos(ut)*.36,-G+.05,Math.sin(ut)*.36),F.add(Bt)}}if(k){const lt=new st(new hs(.24,.14,12,1,!0),t.rustedIron);lt.position.y=-G+.01,F.add(lt)}const B=new Lt({color:P,emissive:new $t(D),emissiveIntensity:2,roughness:.2}),$=new st(new me(.052,10,8),B);$.position.y=-G-.05,F.add($);const{sprite:ot,mat:ht}=r(A,.95,.36);ot.position.y=-G-.05,F.add(ot);const tt=new ns(A,w,S,M);return tt.castShadow=!1,tt.position.set(0,-(y-E),0),F.add(tt),s.add(F),{light:tt,bulbMat:B,haloMat:ht}},l=(x,b,y,E,v,A,w)=>{const S=new Vt;S.name=x,S.position.set(b,y,E);const M=new st(new Ht(.04,.3,.15),t.rustedIron);S.add(M);const P=new st(new Ht(.14,.035,.04),t.rustedIron);P.position.set(v*.07,-.02,0),S.add(P);const D=new Lt({color:A,emissive:new $t(w),emissiveIntensity:2.2,roughness:.22});n.push(D);const k=new st(new qt(.065,.048,.18,12),D);k.position.set(v*.12,.06,0),S.add(k);const z=new st(new hs(.085,.06,10),t.rustedIron);z.position.set(v*.12,.175,0),S.add(z);const{sprite:F,mat:N}=r(w,.78,.34);F.position.set(v*.14,.06,0),S.add(F),n.push(N),s.add(S)},{light:c,bulbMat:h,haloMat:d}=a("lamp_1f_foyer",0,3.8,3.12,8.15,16758896,10.5,16,1.4,16765850,16755026,!0,!0),u=a("lamp_1f_central_hall",0,3.8,3.3,-1.8,14524256,10.5,15.5,1.4,15911317,14524256,!0,!0);n.push(u.bulbMat,u.haloMat);const f=a("lamp_1f_kitchen",-8,3.8,3.3,4,14198898,9.5,14,1.4,15781024,14198898,!0);n.push(f.bulbMat,f.haloMat);const g=new ns(15244114,13,16,1.4);g.castShadow=!1,g.position.set(6.5,3.25,-1.2),s.add(g),l("sconce_1f_2f_stair",7.86,3.2,-1.2,-1,16765594,15244114);const _=new ns(14718552,13,16,1.4);_.castShadow=!1,_.position.set(-6.5,7.2,-2.2),s.add(_),l("sconce_2f_3f_stair",-7.86,7.2,-2.2,1,16764052,14718552);const m=a("lamp_2f_gallery",0,7.8,7.2,2,8230596,10.5,16,1.4,12900602,8230596,!1,!0);n.push(m.bulbMat,m.haloMat);const p=a("lamp_3f_attic_worklamp",8.2,11.6,10.8,5.5,14723170,11.5,15,1.4,16109724,14723170,!0);return n.push(p.bulbMat,p.haloMat),{foyerLight:c,foyerBulbMat:h,foyerHaloMat:d,extraMaterials:n}}class n1{root;floorSlabs;slopes;colliders;doors;drawers;hideSpots;itemSpawns;waypoints;exitRig;breakerRig;crateRig;textures;materials;colliderById;doorById;drawerById;foyerLight;foyerBulbMat;foyerHaloMat;fixtureMaterials;dustPoints;dustBasePositions;dustPhases;elapsedTime=0;crateOpened=!1;crateOpenProgress=0;breakerPowerOn=!1;breakerLeverProgress=0;exitShutterTarget=!1;exitShutterProgress=0;exitDoorOpened=!1;exitDoorProgress=0;constructor(t,e=mh()){this.root=new Vt,this.root.name="hollow_manor_world",this.textures=N_(),this.materials=B_(this.textures),this.floorSlabs=e.floorSlabs.map(h=>({...h})),this.slopes=e.slopes.map(h=>({...h})),this.colliders=e.staticColliders.map(h=>({...h})),this.itemSpawns=e.itemSpawns.map(h=>({...h,allowedItems:[...h.allowedItems],position:{...h.position}})),this.waypoints=e.waypoints.map(h=>({...h,neighbors:[...h.neighbors]})),this.colliderById=new Map(this.colliders.map(h=>[h.id,h]));const n=new V_;X_(n,e),this.root.add(n.buildMeshes(this.materials)),this.doors=e.doors.map(h=>{const d=Y_(h,this.materials);return this.root.add(d.pivot),d}),this.doorById=new Map(this.doors.map(h=>[h.id,h])),this.drawers=e.drawers.map(h=>{const d=q_(h,this.materials);return this.root.add(d.mesh),d}),this.drawerById=new Map(this.drawers.map(h=>[h.id,h]));const i=[];this.hideSpots=e.hideSpots.map(h=>{const d=h.type==="wardrobe"?Z_(h,this.materials):h.type==="bed"?$_(h,this.materials,i):J_(h,this.materials);return this.root.add(d.mesh),d}),this.exitRig=j_(e.exitDoorPos,this.materials),this.root.add(this.exitRig.group),this.breakerRig=K_(e.breakerBoxPos,this.materials),this.root.add(this.breakerRig.group),this.crateRig=Q_(e.sealedCratePos,e.sealedCrateKeyAnchor,this.materials),this.root.add(this.crateRig.group);const{foyerLight:o,foyerBulbMat:r,foyerHaloMat:a,extraMaterials:l}=e1(this.root,this.materials,this.textures);this.foyerLight=o,this.foyerBulbMat=r,this.foyerHaloMat=a;const c=t1(this.textures.dustMote);this.dustPoints=c.points,this.dustBasePositions=c.basePositions,this.dustPhases=c.phases,this.root.add(this.dustPoints),this.fixtureMaterials=[...l,...i,c.material],t&&(t.background=new $t(592916),t.fog=new Ga(592916,.038),t.add(this.root))}update(t){const e=_t(t,0,.1);this.elapsedTime+=e;const n=this.elapsedTime,i=.86+.1*Math.sin(n*7.3)+.06*Math.sin(n*23.7)+(Math.sin(n*3.1)>.96?-.38:0),o=_t(i,.45,1.08);this.foyerLight.intensity=10.5*o,this.foyerBulbMat.emissiveIntensity=1.8*o,this.foyerHaloMat.opacity=.36*o;const r=this.dustPoints.geometry.getAttribute("position"),a=r.array,l=this.dustBasePositions,c=this.dustPhases,h=c.length;for(let p=0;p<h;p++){const x=c[p],b=p*3;a[b]=l[b]+Math.sin(n*.28+x)*.18,a[b+1]=l[b+1]+Math.cos(n*.21+x*1.3)*.14,a[b+2]=l[b+2]+Math.sin(n*.24+x*.7)*.18}r.needsUpdate=!0;const d=3.6;for(const p of this.doors){const x=p.isOpen?1:0;if(p.openProgress!==x){const b=x-p.openProgress,y=d*e;p.openProgress=Math.abs(b)<=y?x:p.openProgress+Math.sign(b)*y,p.pivot.rotation.y=mt(p.closedYaw,p.openYaw,Zi(p.openProgress))}this.syncDoorCollider(p)}const u=4.2;for(const p of this.drawers){const x=p.isOpen?1:0;if(p.openProgress!==x){const b=x-p.openProgress,y=u*e;p.openProgress=Math.abs(b)<=y?x:p.openProgress+Math.sign(b)*y;const E=Zi(p.openProgress);p.mesh.position.set(p.closedPos.x+p.openOffset.x*E,p.closedPos.y+p.openOffset.y*E,p.closedPos.z+p.openOffset.z*E)}}const f=this.crateOpened?1:0;if(this.crateOpenProgress!==f){const p=f-this.crateOpenProgress,x=3*e;this.crateOpenProgress=Math.abs(p)<=x?f:this.crateOpenProgress+Math.sign(p)*x,this.applyCrateLidPose(this.crateOpenProgress)}const g=this.breakerPowerOn?1:0;if(this.breakerLeverProgress!==g){const p=g-this.breakerLeverProgress,x=5*e;this.breakerLeverProgress=Math.abs(p)<=x?g:this.breakerLeverProgress+Math.sign(p)*x,this.breakerRig.leverPivot.rotation.x=mt(.65,-.65,Zi(this.breakerLeverProgress))}const _=this.exitShutterTarget?1:0;if(this.exitShutterProgress!==_){const p=_-this.exitShutterProgress,x=1.35*e;this.exitShutterProgress=Math.abs(p)<=x?_:this.exitShutterProgress+Math.sign(p)*x,this.applyShutterPose(this.exitShutterProgress)}const m=this.exitDoorOpened?1:0;if(this.exitDoorProgress!==m){const p=m-this.exitDoorProgress,x=1.8*e;this.exitDoorProgress=Math.abs(p)<=x?m:this.exitDoorProgress+Math.sign(p)*x,this.exitRig.doorPivot.rotation.y=mt(0,-1.45,Zi(this.exitDoorProgress))}}syncDoorCollider(t){const e=this.colliderById.get(t.colliderId);if(!e)return;const n=t.openProgress<.5;e.enabled=n,e.blocksVision=n}applyCrateLidPose(t){const e=Zi(t);this.crateRig.lidMesh.position.set(mt(0,.72,e),mt(.92,.44,e),mt(0,.16,e)),this.crateRig.lidMesh.rotation.z=mt(0,-1.18,e)}applyShutterPose(t){const e=Zi(t);this.exitRig.shutterMesh.position.y=mt(this.exitRig.shutterClosedY,this.exitRig.shutterOpenY,e),this.exitRig.shutterMesh.scale.y=mt(1,.14,e)}setDoorOpen(t,e){const n=this.doorById.get(t);n&&(n.isOpen=e,this.syncDoorCollider(n))}toggleDrawer(t){const e=this.drawerById.get(t);return e?(e.isOpen=!e.isOpen,e.isOpen):!1}setCrateOpened(t){this.crateOpened=t,this.crateRig.planksGroup.visible=!t}setBreakerState(t,e){this.breakerRig.fuseMesh.visible=t,this.breakerPowerOn=e,e?(this.breakerRig.statusLightMat.color.setHex(2680936),this.breakerRig.statusLightMat.emissive.setHex(2287716),this.breakerRig.indicatorLight.color.setHex(2812010),this.breakerRig.indicatorLight.intensity=10):t?(this.breakerRig.statusLightMat.color.setHex(15775792),this.breakerRig.statusLightMat.emissive.setHex(15641122),this.breakerRig.indicatorLight.color.setHex(15771688),this.breakerRig.indicatorLight.intensity=10):(this.breakerRig.statusLightMat.color.setHex(16721446),this.breakerRig.statusLightMat.emissive.setHex(16720418),this.breakerRig.indicatorLight.color.setHex(16721446),this.breakerRig.indicatorLight.intensity=10)}setExitLockVisuals(t,e){this.exitShutterTarget=t.shutterOpen,this.exitRig.chainGroup.visible=!t.chainCut,this.exitDoorOpened=e,t.shutterOpen?(this.exitRig.shutterLightMat.color.setHex(2289254),this.exitRig.shutterLightMat.emissive.setHex(2289254)):(this.exitRig.shutterLightMat.color.setHex(13378082),this.exitRig.shutterLightMat.emissive.setHex(16720418)),t.mainUnlocked?(this.exitRig.lockLightMat.color.setHex(2289254),this.exitRig.lockLightMat.emissive.setHex(2289254)):(this.exitRig.lockLightMat.color.setHex(13378082),this.exitRig.lockLightMat.emissive.setHex(16722466));const n=this.colliderById.get("col_exit_door");n&&(n.enabled=!e,n.blocksVision=!e)}resetDynamicWorld(){for(const t of this.doors)t.isOpen=!1,t.openProgress=0,t.pivot.rotation.y=t.closedYaw,this.syncDoorCollider(t);for(const t of this.drawers)t.isOpen=!1,t.openProgress=0,t.mesh.position.set(t.closedPos.x,t.closedPos.y,t.closedPos.z);for(const t of this.hideSpots)t.doorPivot&&(t.doorPivot.rotation.y=0);this.crateOpened=!1,this.crateOpenProgress=0,this.crateRig.planksGroup.visible=!0,this.applyCrateLidPose(0),this.breakerPowerOn=!1,this.breakerLeverProgress=0,this.breakerRig.leverPivot.rotation.x=.65,this.setBreakerState(!1,!1),this.exitShutterTarget=!1,this.exitShutterProgress=0,this.applyShutterPose(0),this.exitDoorOpened=!1,this.exitDoorProgress=0,this.exitRig.doorPivot.rotation.y=0,this.setExitLockVisuals({shutterOpen:!1,chainCut:!1,mainUnlocked:!1},!1)}dispose(){this.root.traverse(t=>{(t instanceof st||t instanceof Jc)&&t.geometry.dispose()}),this.exitRig.shutterLightMat.dispose(),this.exitRig.lockLightMat.dispose(),this.breakerRig.statusLightMat.dispose(),this.foyerBulbMat.dispose(),this.foyerHaloMat.dispose();for(const t of this.fixtureMaterials)t.dispose();this.materials.dispose(),this.textures.dispose()}}function i1(s){return new n1(s)}const _c={position:{x:0,y:100,z:0},yaw:0,floor:3,state:"patrol",distanceToPlayer:999,hasLineOfSight:!1,pathLength:0,witnessedHideSpotId:null},Ve=45,Ro=3.5,s1=65;function o1(s){const t=new Ia(s);t.compileCubemapShader();const e=new Yc;e.background=new $t(592915);const n=new qs(1,1),i=[],o=(d,u=1)=>{const f=new $t(d).multiplyScalar(u),g=new Us({color:f,side:He,toneMapped:!1});return i.push(g),g},r=(d,u,f,g,_,m,p,x,b)=>{const y=new st(n,o(m,p));y.position.set(d,u,f),y.scale.set(g,_,1),x!==void 0||b!==void 0?y.rotation.set(x??0,b??0,0):y.lookAt(0,0,0),e.add(y)};r(0,-3.2,0,14,14,1643021,1,-Math.PI*.5,0),r(0,4.4,0,14,14,1053466,1,Math.PI*.5,0),r(0,.6,-6.6,14,8,1315607,1,0,0),r(0,.6,6.6,14,8,1446420,1,0,Math.PI),r(-6.6,.6,0,14,8,1119518,1,0,Math.PI*.5),r(6.6,.6,0,14,8,1577744,1,0,-Math.PI*.5),r(0,-3.05,.4,5.4,5.4,2891798,.9,-Math.PI*.5,0),r(0,4.15,-.7,2.3,2.3,16760434,4.2,Math.PI*.5,0),r(4,2.5,2.4,1.35,1.65,16754773,2.8),r(-4.1,1.9,-2.6,1.15,1.35,15900496,2.2),r(-6.25,1.5,1.8,2.4,3.6,7115480,2.6),r(5.9,1.7,-3.1,2,3,5930690,2),r(.3,2.3,-6.25,3.2,1.8,7707100,1.6);const a=t.fromScene(e,.04),l=a.texture;e.clear(),n.dispose();for(const d of i)d.dispose();t.dispose();let c=!1;const h=()=>{c||(c=!0,l.removeEventListener("dispose",h),a.dispose())};return l.addEventListener("dispose",h),l}function r1(){const s=document.getElementById("game-canvas"),t=document.getElementById("ui-layer");if(!s||!t)throw new Error("Missing #game-canvas or #ui-layer root elements.");const e=new eg({canvas:s,antialias:!0,powerPreference:"high-performance"});e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(window.innerWidth,window.innerHeight),e.shadowMap.enabled=!0,e.shadowMap.type=vc,e.toneMapping=bc,e.toneMappingExposure=1.28;const n=new Yc,i=o1(e);n.environment=i,n.environmentIntensity=.52;const o=i1(n),r=new qg(n),a=new n_,l=og(),c=new bg;n.add(c.mesh);let h="menu",d="standard",u=0,f=0,g=0,_=null,m=!1,p=0,x="探索者",b={status:"disconnected",peerId:null,roomCode:null,role:null,members:[],voiceAttractsStalker:!0,inMatch:!1,pingMs:null,errorMessage:null},y=!1,E=Ve,v=0,A=!1,w=Ve,S=0,M=-10,P=null;const D=new Map,k=new U,z=()=>d==="coop"&&b.inMatch,F=()=>z()&&b.role==="host",N=()=>z()&&b.role==="guest",G=()=>b.peerId?b.members.find(R=>R.peerId!==b.peerId)??null:null,H=R=>{d==="standard"||F()?ht.onSoundEvent(R):N()&&Et.sendGameEvent({kind:"sound_event",event:{type:R.type,position:{...R.position},floor:R.floor,radius:R.radius}});const O=_t((R.radius-3.5)/16.5,0,1);g=Math.max(g,O)},j=R=>R==="warning"?"warn":R??"info",B=new vg({scene:n,domElement:s,sensitivity:1,callbacks:{onFootstep:R=>{l.playPlayerFootstep(R)},onEmitSound:R=>{H(R)},onFlashlightToggle:()=>{l.playFlashlightClick()},onPointerLockChange:R=>{m&&!R&&h==="playing"&&(h="paused"),m=R}}}),$=new s_({sendSignal:R=>{Et.sendRtcSignal(R)},getAudioContext:()=>l.getAudioContext(),onShoutDetected:R=>{if(!z()||h!=="playing")return;const O=B.getSnapshot(),Y=11.5+R*8.5,q=performance.now()/1e3,Ut={type:"voice_shout",position:{...O.position},floor:O.floor,radius:Y,timestamp:q};H(Ut),N()&&Et.sendGameEvent({kind:"voice_shout",position:{...O.position},floor:O.floor,radius:Y}),q-M>5&&(M=q,J.showToast("麦克风声音过大！追猎者可能听到了你的动静！","warn"))},onToast:(R,O)=>{J.showToast(R,O)}}),ot=R=>{const O=ht.getFaceWorldPosition(),Y=b.peerId??"host",q=!R||R===Y,Ut=c.isActive()&&!A;q?Ut?(y=!0,E=Ve,B.setDowned(!0),l.playJumpScareSlash(),J.triggerJumpScare(),J.showToast("你被追猎者击倒了！呼唤队友靠近按 [E] 救援！","danger"),Et.sendGameEvent({kind:"player_downed",targetPeerId:Y,stalkerFacePos:O,bleedoutSeconds:Ve}),ht.recoverAfterCoopHit(o,3.4)):(h="dead",y=!0,B.exitPointerLock(),l.playJumpScareSlash(),J.triggerJumpScare(),Et.sendGameEvent({kind:"team_wiped",reason:"both_downed",stalkerFacePos:O})):y?(h="dead",A=!0,c.setDownedState(!0,0),B.exitPointerLock(),l.playJumpScareSlash(),J.triggerJumpScare(),Et.sendGameEvent({kind:"team_wiped",reason:"both_downed",stalkerFacePos:O})):(A=!0,w=Ve,c.setDownedState(!0,Ve),l.playSpottedSting(),J.showToast(`${c.displayName} 被击倒了！快去靠近按 [E] 救援！`,"danger"),Et.sendGameEvent({kind:"player_downed",targetPeerId:R??c.peerId??"guest",stalkerFacePos:O,bleedoutSeconds:Ve}),ht.recoverAfterCoopHit(o,3.4))},ht=new Ug({onFootstep:(R,O)=>{const Y=B.getSnapshot();l.playStalkerFootstep(R,O,Y.position,Y.floor)},onDoorOpened:(R,O)=>{l.playDoorCreak(O),F()&&Et.sendGameEvent({kind:"door_set",doorId:R.id,open:!0})},onPlayerSpotted:()=>{f+=1,l.playSpottedSting(),J.showToast("追猎者发现了目标！快逃！","danger")},onPullPlayerFromHide:(R,O,Y)=>{if(z()){(!Y||Y===b.peerId)&&(B.exitWardrobe(),J.showToast("藏身处暴露！追猎者将你拽了出来！","danger"));return}B.forcePullOutOfHide(O),J.showToast("被当面发现藏身处！追猎者将你强行拖出！","danger")},onAttackStart:(R,O)=>{if(!(h==="dead"||h==="escaped")){if(z()){(!O||O===b.peerId)&&l.playJumpScareSlash();return}h="dying",_=null,a.clearHighlight(r),B.exitPointerLock(),B.startDeathCamera(R),l.playJumpScareSlash(),J.triggerJumpScare()}},onPlayerKilled:R=>{if(!(h==="escaped"||h==="dead")){if(F()){ot(R);return}N()||(h="dead",B.exitPointerLock())}}});n.add(ht.mesh);const tt={emitSound:H,audio:l,onToggleWardrobe:R=>{if(y)return J.showToast("倒地状态无法躲藏，请等待队友救援","warn"),!1;const O=B.getSnapshot();return O.hidingType==="wardrobe"||O.hidingType==="bed"?B.exitWardrobe():B.enterWardrobe(R),!0},onToast:(R,O)=>{J.showToast(R,j(O))},onEscaped:()=>{h="escaped",_=null,a.clearHighlight(r),B.exitPointerLock()}},lt=R=>{const O={x:-1.12,y:0,z:6.4},Y=-.168+Math.sin(R*.3)*.048,q=.014+Math.cos(R*.24)*.012;B.setPositionForTest(O),B.setYawPitch(Y,q),B.setFlashlight(!0);const Ut=d!=="free";ht.mesh.visible=Ut,Ut&&ht.setPositionForTest({x:.3,y:0,z:-1.68},-.18+Math.sin(R*.52)*.08)},vt=(R,O)=>{O!==void 0&&(d=O);const Y=R!==void 0?$g(R):Math.random;if(u=0,f=0,g=0,_=null,m=!1,y=!1,E=Ve,v=0,A=!1,w=Ve,S=0,P=null,D.clear(),a.reset(o,r,Y),B.reset(),ht.reset(o,Y),ht.mesh.visible=d!=="free",d==="coop"){const q=b.role==="host",Ut=q?{x:-.68,y:0,z:5.5}:{x:.68,y:0,z:5.5},dt=q?{x:.68,y:0,z:5.5}:{x:-.68,y:0,z:5.5};B.setPositionForTest(Ut),B.setYawPitch(Math.PI,0);const xt=G();xt?(c.setActive(!0,xt.peerId,xt.name),c.setSpawnPosition(dt,Math.PI)):c.setActive(!1)}else c.setActive(!1)},ut=(R,O)=>{const Y=O??d;if(l.unlock(),vt(R,Y),h="playing",Y==="free")J.showToast("自由探索模式：无追猎者干扰，可放心熟悉地图与三道门锁","info");else if(Y==="coop"){const q=G(),Ut=q?q.name:"队友";J.showToast(`双人合作逃生开始！与【${Ut}】分工解锁大门（按 V 开麦，按 B 切 3D/对讲）`,"success")}if(!J.isTouchMode())try{B.requestPointerLock()}catch{}},It=()=>{if(h==="paused"&&(l.unlock(),h="playing",!J.isTouchMode()))try{B.requestPointerLock()}catch{}},Bt=()=>{h==="playing"&&(h="paused",B.setVirtualMove(0,0),B.setVirtualSprint(!1),B.exitPointerLock())},zt=(R,O)=>{if(z())switch(O.kind){case"door_set":{const Y=o.doors.find(q=>q.id===O.doorId);if(Y&&Y.isOpen!==O.open){o.setDoorOpen(Y.id,O.open);const q=Ae(B.getSnapshot().position,Y.centerPos);l.playDoorCreak(q)}return}case"drawer_set":{const Y=o.drawers.find(q=>q.id===O.drawerId);Y&&Y.isOpen!==O.open&&(o.toggleDrawer(Y.id),l.playDrawerSlide());return}case"item_pickup":{r.markPickedUpByRemote(O.uid),D.set(O.uid,O.itemId);const Y=cn[O.itemId];J.showToast(`${O.actorName} 拾取了【${Y.name}】`,"info");return}case"item_drop":{r.placeDroppedByRemote(O.uid,O.itemId,O.position,O.floor),D.delete(O.uid),l.playItemDrop(),F()&&ht.onSoundEvent({type:"item_drop",position:{...O.position},floor:O.floor,radius:13.5,timestamp:performance.now()/1e3});const Y=cn[O.itemId];J.showToast(`队友丢下了【${Y.name}】`,"info");return}case"crate_open":{a.applyRemoteCrateOpened(o,r);for(const[Y,q]of D.entries())q==="crowbar"&&D.delete(Y);l.playPryCrate(),J.showToast(`${O.actorName} 撬开了 2F 书房木箱！大门钥匙已现身！`,"success");return}case"breaker_fuse":{a.applyRemoteBreakerState(o,!0,a.getLocks().shutterOpen);for(const[Y,q]of D.entries())q==="fuse"&&D.delete(Y);l.playBreakerSwitch(!1),J.showToast(`${O.actorName} 在 3F 配电箱装入了保险丝！`,"success");return}case"breaker_power":{a.applyRemoteBreakerState(o,!0,!0),l.playBreakerSwitch(!0),J.showToast(`${O.actorName} 拉下了配电闸！1F 防盗铁闸已升起！`,"success");return}case"exit_chain":{a.applyRemoteExitLocks(o,{chainCut:!0});for(const[Y,q]of D.entries())q==="bolt_cutters"&&D.delete(Y);l.playCutChain(),J.showToast(`${O.actorName} 剪断了 1F 大门铁链挂锁！`,"success");return}case"exit_unlock":{a.applyRemoteExitLocks(o,{mainUnlocked:!0});for(const[Y,q]of D.entries())q==="exit_key"&&D.delete(Y);l.playUnlockDoor(),J.showToast(`${O.actorName} 解开了 1F 主门锁芯！`,"success");return}case"exit_escape":{a.applyRemoteExitLocks(o,{shutterOpen:!0,chainCut:!0,mainUnlocked:!0},!0),l.playDoorCreak(1),l.playEscapeChime(),J.showToast(`${O.actorName} 推开了大门！你们一起逃出了空宅！`,"success"),h="escaped",_=null,a.clearHighlight(r),B.exitPointerLock();return}case"sound_event":{F()&&ht.onSoundEvent({...O.event,timestamp:performance.now()/1e3});return}case"voice_shout":{F()&&b.voiceAttractsStalker&&ht.onSoundEvent({type:"voice_shout",position:{...O.position},floor:O.floor,radius:O.radius,timestamp:performance.now()/1e3});return}case"player_downed":{O.targetPeerId===b.peerId?(y=!0,E=O.bleedoutSeconds,B.setDowned(!0),l.playJumpScareSlash(),J.triggerJumpScare(),J.showToast("你被追猎者击倒了！等待队友靠近按 [E] 救援！","danger")):(A=!0,w=O.bleedoutSeconds,c.setDownedState(!0,O.bleedoutSeconds),l.playSpottedSting(),J.showToast(`${c.displayName} 被追猎者击倒了！快去按 [E] 救援！`,"danger"));return}case"revive_request":{if(!F())return;O.targetPeerId===b.peerId&&y&&(y=!1,E=Ve,v=Ro,B.setDowned(!1),l.playReviveChime(),J.showToast(`${O.actorName} 扶起了你！快撤离！`,"success"),Et.sendGameEvent({kind:"player_revived",targetPeerId:O.targetPeerId,actorName:O.actorName}));return}case"player_revived":{O.targetPeerId===b.peerId?(y=!1,E=Ve,v=Ro,B.setDowned(!1),l.playReviveChime(),J.showToast(`${O.actorName} 扶起了你！快撤离！`,"success")):(A=!1,w=Ve,S=Ro,c.setDownedState(!1,Ve),l.playReviveChime(),J.showToast(`成功扶起了 ${c.displayName}！`,"success"));return}case"team_wiped":{h="dead",_=null,a.clearHighlight(r),B.exitPointerLock(),l.playJumpScareSlash(),J.triggerJumpScare(),J.showToast(O.reason==="bleedout"?"未能及时救援倒地队友，逃生失败！":"全员倒下，逃生失败！","danger");return}case"quick_ping":{l.playQuickPing(O.pingKind==="danger");const Y=O.pingKind==="danger"?"警告怪物接近":"发出集合/求救信号";J.showToast(`${O.actorName} ${Y}：${O.floor}F ${O.roomName}`,"warn");return}case"stalker_footstep":return}},Et=new c_({onStateChange:R=>{const O=b.members.length;b=R,$.setVoiceAttractsStalker(R.voiceAttractsStalker),R.status==="in_room"&&R.members.length>=2&&O<2&&R.role&&$.startPeerSession(R.role),(R.status!=="in_room"||R.members.length<2)&&O>=2&&$.endPeerSession()},onPeerJoined:R=>{l.unlock(),l.playQuickPing(!1),J.showToast(`队友【${R.name}】加入了房间！可点击“开始双人逃生”`,"success"),b.role&&$.startPeerSession(b.role)},onPeerLeft:(R,O,Y)=>{if($.endPeerSession(),z()&&D.size>0){const q=c.getPosition(),Ut=c.getFloor();let dt=0;for(const[xt,Ot]of D.entries())r.placeDroppedByRemote(xt,Ot,{x:q.x+dt*.28,y:q.y+.02,z:q.z},Ut),dt+=1;D.clear(),J.showToast("队友已断开连接，其携带的关键道具已掉落在原地","warn")}else z()&&J.showToast("队友已离开房间","warn");c.setActive(!1),A=!1,Y&&(J.showToast("原房主已离开，你已成为新房主并返回等待房间","warn"),h!=="menu"&&(h="menu",B.exitPointerLock(),J.setCoopModalOpen(!0)))},onMatchStart:(R,O)=>{$.setVoiceAttractsStalker(O),J.setCoopModalOpen(!1),ut(R,"coop")},onReturnedToLobby:()=>{h="menu",B.exitPointerLock(),c.setActive(!1),J.setCoopModalOpen(!0),J.showToast("已返回双人联机等待房间","info")},onPlayerPose:(R,O)=>{if(z()){if(!c.isActive()){const Y=G();c.setActive(!0,Y?.peerId??R,Y?.name??"队友")}c.applyNetworkPose(O)}},onWorldTick:(R,O)=>{N()&&(P=O,u=O.elapsedSeconds,a.applyRemoteBreakerState(o,O.fuseInstalled,O.locks.shutterOpen),a.applyRemoteExitLocks(o,O.locks,O.exitOpened),O.crateOpened&&a.applyRemoteCrateOpened(o,r),y=O.guestDowned,E=O.guestBleedout,B.setDowned(y),A=O.hostDowned,w=O.hostBleedout,c.setDownedState(A,w))},onGameEvent:zt,onRtcSignal:(R,O)=>{$.handleSignal(O)},onError:R=>{J.showToast(R,"danger")}}),rt=R=>{if(!z()||h!=="playing")return;l.unlock(),l.playQuickPing(R==="danger");const O=B.getSnapshot(),Y=Dr(O.floor,O.position.x,O.position.z);Et.sendGameEvent({kind:"quick_ping",pingKind:R,actorName:x,floor:O.floor,roomName:Y,position:{...O.position}}),J.showToast(`已向队友发送定位信号（${Y}）`,"info")},J=new p_(t,{onStartGame:R=>ut(void 0,R??d),onMenuModeChange:R=>{h==="menu"&&(d=R,lt(p))},onResumeGame:()=>It(),onRestartGame:()=>{if(d==="coop"&&b.status==="in_room"){b.role==="host"?Et.returnToLobby():J.showToast("等待房主重新开局或返回房间","info");return}ut(void 0,d)},onSwitchMode:R=>ut(void 0,R),onPauseGame:()=>Bt(),onSensitivityChange:R=>{B.setSensitivity(R)},onToggleMute:()=>{l.setMuted(!l.isMuted())},onSelectSlot:R=>{h==="playing"&&r.selectSlot(R)},onTouchMove:(R,O)=>{h==="playing"?(l.unlock(),B.setVirtualMove(R,O)):B.setVirtualMove(0,0)},onTouchLook:(R,O)=>{h==="playing"&&(l.unlock(),B.applyLookDelta(R,O))},onTouchInteract:()=>{l.unlock(),Ft()},onTouchSprint:R=>{B.setVirtualSprint(h==="playing"&&R)},onTouchCrouch:()=>{h==="playing"&&(l.unlock(),B.toggleCrouch())},onTouchFlashlight:()=>{h==="playing"&&(l.unlock(),B.toggleFlashlight())},onTouchDrop:()=>{l.unlock(),ft()},onCreateCoopRoom:(R,O)=>{l.unlock(),x=R||"探索者",Et.createRoom(x,O).catch(()=>{})},onJoinCoopRoom:(R,O)=>{l.unlock(),x=O||"探索者",Et.joinRoom(R,x).catch(()=>{})},onLeaveCoopRoom:()=>{$.endPeerSession(),Et.leaveRoom(),c.setActive(!1),y=!1,A=!1,B.setDowned(!1),h!=="menu"&&(h="menu",d="standard",B.exitPointerLock(),lt(p)),J.setCoopModalOpen(!1),J.showToast("已退出双人联机房间","info")},onSetCoopVoiceAttracts:R=>{Et.setRoomOptions(R)},onStartCoopMatch:()=>{l.unlock(),Et.startMatch()},onToggleMic:()=>{l.unlock(),$.toggleMic()},onToggleVoiceMode:()=>{l.unlock();const R=$.toggleVoiceMode();J.showToast(R==="spatial"?"已切为 3D 近距空间语音（按距离与楼层衰减）":"已切为全图对讲模式（全宅清晰通话）","info")},onSendQuickPing:R=>{rt(R)}});vt(),lt(0);const L=(R,O)=>{if(!z()||y||!c.isActive()||!A)return null;const Y=c.getPosition(),q={x:Y.x,y:Y.y+.6,z:Y.z},Ut=q.x-R.eyePosition.x,dt=q.y-R.eyePosition.y,xt=q.z-R.eyePosition.z,Ot=Math.hypot(Ut,dt,xt);return Ot>2.6||Ot<.01||(Ut*O.x+dt*O.y+xt*O.z)/Ot<.55?null:{kind:"revive",id:c.peerId??"teammate",label:`[E] 扶起 ${c.displayName}`,sublabel:`剩余 ${Math.max(0,Math.ceil(w))} 秒 · 按 E 立即救援`,distance:Ot,canAct:!0,object3D:c.mesh}},Ft=()=>{if(h!=="playing")return{handled:!1};if(y)return J.showToast("你已倒地，等待队友靠近按 [E] 救援！","warn"),{handled:!1};const R=B.getSnapshot();B.camera.getWorldDirection(k);const O={x:k.x,y:k.y,z:k.z},Y=L(R,O);if(Y)return F()?(A=!1,w=Ve,S=Ro,c.setDownedState(!1,Ve),l.playReviveChime(),J.showToast(`成功扶起了 ${c.displayName}！快撤离！`,"success"),Et.sendGameEvent({kind:"player_revived",targetPeerId:Y.id,actorName:x})):(l.playReviveChime(),J.showToast(`正在扶起 ${c.displayName}...`,"success"),Et.sendGameEvent({kind:"revive_request",targetPeerId:Y.id,actorName:x})),{handled:!0};_=a.findInteractTarget(R,o,r,O);const q=_,Ut=a.isFuseInstalled(),dt=a.isCrateOpened(),xt=a.getLocks(),Ot=a.isExitOpened(),Nt=q?.kind==="item"?r.getItemByUid(q.id):null,Tt=a.interact(_,R,o,r,tt);if(Tt.handled&&z()&&q)switch(q.kind){case"door":{const Zt=o.doors.find(Jt=>Jt.id===q.id);Zt&&Et.sendGameEvent({kind:"door_set",doorId:Zt.id,open:Zt.isOpen});break}case"drawer":{const Zt=o.drawers.find(Jt=>Jt.id===q.id);Zt&&Et.sendGameEvent({kind:"drawer_set",drawerId:Zt.id,open:Zt.isOpen});break}case"item":{Nt&&Et.sendGameEvent({kind:"item_pickup",uid:Nt.uid,itemId:Nt.itemId,actorName:x});break}case"crate":{!dt&&a.isCrateOpened()&&Et.sendGameEvent({kind:"crate_open",actorName:x});break}case"breaker":{const Zt=a.getLocks();!xt.shutterOpen&&Zt.shutterOpen?Et.sendGameEvent({kind:"breaker_power",actorName:x}):!Ut&&a.isFuseInstalled()&&Et.sendGameEvent({kind:"breaker_fuse",actorName:x});break}case"exit":{const Zt=a.getLocks();!Ot&&a.isExitOpened()?Et.sendGameEvent({kind:"exit_escape",actorName:x}):!xt.chainCut&&Zt.chainCut?Et.sendGameEvent({kind:"exit_chain",actorName:x}):!xt.mainUnlocked&&Zt.mainUnlocked&&Et.sendGameEvent({kind:"exit_unlock",actorName:x});break}}return Tt},ft=()=>{if(h!=="playing")return{dropped:null};if(y)return J.showToast("倒地状态无法丢弃物品","warn"),{dropped:null};const R=B.getSnapshot();if(R.hidingType==="wardrobe"||R.hidingType==="bed")return J.showToast(R.hidingType==="bed"?"在床底无法丢弃物品，请先按 E 爬出":"在衣柜内无法丢弃物品，请先按 E 走出","warn"),{dropped:null};B.camera.getWorldDirection(k);const O=a.dropSelectedItem(R,o,r,{x:k.x,y:k.y,z:k.z},tt);return O.dropped&&z()&&Et.sendGameEvent({kind:"item_drop",uid:O.dropped.uid,itemId:O.dropped.itemId,position:{...O.dropped.position},floor:O.dropped.floor}),O},Pt=R=>{if(R.repeat)return;const O=document.activeElement?.tagName;if(!(O==="INPUT"||O==="TEXTAREA")){if(R.code==="Escape"){h==="playing"?Bt():h==="paused"&&It();return}if(h==="playing")if(R.code==="KeyE")l.unlock(),Ft();else if(R.code==="KeyG")l.unlock(),ft();else if(R.code==="Digit1")r.selectSlot(0);else if(R.code==="Digit2")r.selectSlot(1);else if(R.code==="Digit3")r.selectSlot(2);else if(R.code==="KeyV"&&z())l.unlock(),$.toggleMic();else if(R.code==="KeyB"&&z()){l.unlock();const Y=$.toggleVoiceMode();J.showToast(Y==="spatial"?"已切为 3D 近距空间语音（按距离与楼层衰减）":"已切为全图对讲模式（全宅清晰通话）","info")}else R.code==="KeyQ"&&z()&&rt("gather")}},at=R=>{h==="playing"&&(Math.abs(R.deltaY)<4||r.cycleSlot(R.deltaY>0?1:-1))},Wt=()=>{if(h==="playing"&&(l.unlock(),!J.isTouchMode()&&!B.isPointerLocked()))try{B.requestPointerLock()}catch{}},bt=()=>{const R=window.innerWidth,O=window.innerHeight;e.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),e.setSize(R,O),B.resize(R,O)};window.addEventListener("keydown",Pt),window.addEventListener("wheel",at,{passive:!0}),s.addEventListener("click",Wt),window.addEventListener("resize",bt);let I=performance.now(),T=0;const Z=R=>{T=window.requestAnimationFrame(Z);const O=Math.max(.001,(R-I)/1e3),Y=_t(O,.001,.05);if(I=R,h==="menu")p+=Y,lt(p),B.update(Y,o,!1),o.update(Y),r.syncDrawerItems(o.drawers),r.update(Y,null);else if(h==="playing"||h==="paused"&&z()){const se=h==="playing";N()||(u+=Y),v=Math.max(0,v-Y),S=Math.max(0,S-Y),B.update(Y,o,se),o.update(Y),r.syncDrawerItems(o.drawers),c.isActive()&&c.update(Math.min(O,.5));const V=B.getSnapshot();B.camera.getWorldDirection(k);const yt={x:k.x,y:k.y,z:k.z};se&&!y?_=L(V,yt)??a.findInteractTarget(V,o,r,yt):_=null;const et=_?.kind==="item"?_.id:null;if(r.update(Y,et),d==="standard")ht.update(Y,o,V,u);else if(F()){if(y&&(E=Math.max(0,E-Y),E<=0&&(h="dead",B.exitPointerLock(),Et.sendGameEvent({kind:"team_wiped",reason:"bleedout"}))),A&&c.isActive()&&(w=Math.max(0,w-Y),c.setDownedState(!0,w),w<=0&&(h="dead",B.exitPointerLock(),Et.sendGameEvent({kind:"team_wiped",reason:"bleedout"}))),h==="playing"||h==="paused"){const nt=[{peerId:b.peerId??"host",snapshot:V,isDowned:y,immune:v>0}];c.isActive()&&c.peerId&&nt.push({peerId:c.peerId,snapshot:c.getPlayerSnapshot(),isDowned:A,immune:S>0}),ht.update(Y,o,V,u,nt)}}else if(N()&&P){const nt=P.stalker;ht.applyNetworkState(Y,nt.position,nt.yaw,nt.state,nt.speed,nt.attackProgress,V.position)}}else if(h==="dying"){o.update(Y);const se=B.getSnapshot();ht.update(Y,o,se,u),B.updateDeathTarget(ht.getFaceWorldPosition()),B.update(Y,o,!1)}else o.update(Y),c.isActive()&&c.update(Y);g=Math.max(0,g-Y*.72);const q=B.getSnapshot(),Ut=d==="free"?_c:ht.getSnapshot();l.update(Y,q,Ut,h);const dt=c.isActive()?c.getPosition():null;$.update(Y,z()&&(h==="playing"||h==="paused"),q.eyePosition,q.yaw,q.pitch,q.floor,dt,c.getFloor(),l.isMuted());const xt=$.getSnapshot();c.isActive()&&c.setSpeaking(xt.remoteLevel>.08),e.render(n,B.camera);const Ot=G(),Nt=c.getPosition(),Tt=c.getFloor(),Zt={enabled:b.status==="in_room"||d==="coop",status:b.status,roomCode:b.roomCode,role:b.role,pingMs:b.pingMs,members:b.members,localDowned:y,localBleedout:E,teammateConnected:!!(Ot&&c.isActive()),teammateName:Ot?.name??c.displayName,teammateFloor:Tt,teammateRoom:Dr(Tt,Nt.x,Nt.z),teammateDowned:A,teammateBleedout:w,teammateDistance:c.isActive()?Ae(q.position,Nt):0,voiceSupported:xt.supported,micEnabled:xt.micEnabled,micMuted:xt.micMuted,voiceMode:xt.voiceMode,voiceAttractsStalker:b.voiceAttractsStalker,localVoiceLevel:xt.localLevel,remoteVoiceLevel:xt.remoteLevel,voiceConnected:xt.peerConnected,voiceError:xt.error,roomError:b.errorMessage},Jt={phase:h,mode:d,pointerLocked:B.isPointerLocked(),floor:q.floor,roomName:Dr(q.floor,q.position.x,q.position.z),stamina:q.stamina,maxStamina:q.maxStamina,isCrouching:q.isCrouching,isHiding:q.hidingSpotId!==null,hidingType:q.hidingType,flashlightOn:q.flashlightOn,inventory:r.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),target:h==="playing"?_:null,stalkerDistance:Ut.distanceToPlayer,stalkerFloor:Ut.floor,stalkerState:Ut.state,noiseAlertLevel:g,elapsedSeconds:u,timesSpotted:f,muted:l.isMuted(),sensitivity:B.getSensitivity(),coop:Zt};J.update(Jt)};T=window.requestAnimationFrame(Z);const it=window.setInterval(()=>{if(!z()||h!=="playing"&&h!=="paused")return;const R=B.getSnapshot(),O=$.getSnapshot();Et.sendPlayerPose({position:{...R.position},yaw:R.yaw,pitch:R.pitch,floor:R.floor,isCrouching:R.isCrouching,isSprinting:R.isSprinting,isMoving:R.isMoving,flashlightOn:R.flashlightOn,hidingSpotId:R.hidingSpotId,hidingType:R.hidingType,isDowned:y,bleedoutRemaining:E,heldItem:r.getSelectedItem(),speaking:O.micEnabled&&!O.micMuted&&O.localLevel>.08}),F()&&Et.sendWorldTick({elapsedSeconds:u,stalker:ht.getNetworkState(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),exitOpened:a.isExitOpened(),hostDowned:y,hostBleedout:E,guestDowned:A,guestBleedout:w})},s1),ct={getState:()=>{const R=B.getSnapshot(),O=d==="free"?_c:ht.getSnapshot(),Y=$.getSnapshot();return{phase:h,mode:d,stalkerVisible:ht.mesh.visible,elapsedSeconds:u,timesSpotted:f,player:R,stalker:O,inventory:r.getSnapshot(),locks:a.getLocks(),fuseInstalled:a.isFuseInstalled(),crateOpened:a.isCrateOpened(),exitOpened:a.isExitOpened(),coop:{...b,localDowned:y,localBleedout:E,remoteDowned:A,remoteBleedout:w,teammateActive:c.isActive(),teammatePosition:c.getPosition(),teammateFloor:c.getFloor(),voice:Y},target:_?{kind:_.kind,id:_.id,label:_.label,sublabel:_.sublabel,canAct:_.canAct,distance:_.distance}:null,drawCalls:e.info.render.calls,triangles:e.info.render.triangles,shadowLights:n.children.filter(q=>q.isLight&&q.castShadow).length,flashlightShadowSize:{w:B.flashlight.shadow.mapSize.x,h:B.flashlight.shadow.mapSize.y},placements:a.getCurrentPlacements(),worldItems:r.getWorldItems().map(q=>({uid:q.uid,itemId:q.itemId,position:q.position,floor:q.floor,pickedUp:q.pickedUp,drawerId:q.drawerId,hiddenInCrate:q.hiddenInCrate})),doors:o.doors.map(q=>({id:q.id,floor:q.floor,isOpen:q.isOpen,openProgress:q.openProgress,centerPos:q.centerPos})),drawers:o.drawers.map(q=>({id:q.id,floor:q.floor,isOpen:q.isOpen,openProgress:q.openProgress,closedPos:q.closedPos,itemAnchorOpen:q.itemAnchorOpen})),hideSpots:o.hideSpots.map(q=>({id:q.id,type:q.type,floor:q.floor,anchorPos:q.anchorPos,exitPos:q.exitPos,zone:q.zone})),waypointsCount:o.waypoints.length,breakerPos:o.breakerRig.position,cratePos:o.crateRig.position,exitPos:o.exitRig.position}},startGame:(R,O)=>ut(R,O),restartGame:(R,O)=>ut(R,O),interact:()=>Ft(),dropItem:()=>ft(),selectSlot:R=>r.selectSlot(R),setPlayerPose:(R,O,Y=0)=>{B.setPositionForTest(R),B.setYawPitch(O,Y)},setStalkerPose:(R,O)=>{ht.setPositionForTest(R,O)},emitSound:(R,O,Y,q)=>{H({type:R,position:O,floor:Y,radius:q,timestamp:performance.now()/1e3})},setElapsedSeconds:R=>{u=R},setTouchMode:R=>{J.setTouchMode(R)},isTouchMode:()=>J.isTouchMode(),openCoopModal:(R=!0)=>J.setCoopModalOpen(R),createCoopRoom:(R="房主",O=!0)=>(x=R,Et.createRoom(R,O)),joinCoopRoom:(R,O="队友")=>(x=O,Et.joinRoom(R,O)),startCoopMatch:(R,O=!1)=>{Et.startMatch(R,O)},toggleVoiceMode:()=>$.toggleVoiceMode(),sendQuickPing:(R="gather")=>rt(R),triggerCoopHitForTest:R=>{F()&&ot(R)},dispose:()=>{window.clearInterval(it),window.cancelAnimationFrame(T),window.removeEventListener("keydown",Pt),window.removeEventListener("wheel",at),s.removeEventListener("click",Wt),window.removeEventListener("resize",bt),$.dispose(),Et.disconnect(),c.dispose(),B.dispose(),ht.dispose(),r.dispose(),l.dispose(),J.dispose(),o.dispose(),n.environment=null,i.dispose(),e.dispose()}};window.__HOLLOW_MANOR__=ct}r1();
