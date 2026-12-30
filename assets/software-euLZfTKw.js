import{t as qt,f as Xc,u as qc}from"./index-CIwluMmn.js";/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Pc="170",Lf=0,Yc=1,If=2,Ru=1,Uf=2,Kn=3,Ri=0,en=1,ln=2,bi=0,Rr=1,$c=2,Kc=3,Zc=4,Nf=5,Wi=100,Ff=101,Of=102,Bf=103,zf=104,kf=200,Hf=201,Vf=202,Gf=203,La=204,Ia=205,Wf=206,Xf=207,qf=208,Yf=209,$f=210,Kf=211,Zf=212,jf=213,Jf=214,Ua=0,Na=1,Fa=2,Ur=3,Oa=4,Ba=5,za=6,ka=7,Cu=0,Qf=1,th=2,Ti=0,eh=1,nh=2,ih=3,rh=4,sh=5,oh=6,ah=7,Pu=300,Nr=301,Fr=302,Ha=303,Va=304,yo=306,ho=1e3,Yi=1001,Ga=1002,fn=1003,ch=1004,Ds=1005,Cn=1006,wo=1007,Mi=1008,si=1009,Du=1010,Lu=1011,vs=1012,Dc=1013,Zi=1014,ei=1015,Es=1016,Lc=1017,Ic=1018,Or=1020,Iu=35902,Uu=1021,Nu=1022,Pn=1023,Fu=1024,Ou=1025,Cr=1026,Br=1027,Bu=1028,Uc=1029,zu=1030,Nc=1031,Fc=1033,io=33776,ro=33777,so=33778,oo=33779,Wa=35840,Xa=35841,qa=35842,Ya=35843,$a=36196,Ka=37492,Za=37496,ja=37808,Ja=37809,Qa=37810,tc=37811,ec=37812,nc=37813,ic=37814,rc=37815,sc=37816,oc=37817,ac=37818,cc=37819,lc=37820,uc=37821,ao=36492,fc=36494,hc=36495,ku=36283,dc=36284,pc=36285,mc=36286,lh=3200,uh=3201,Hu=0,fh=1,xi="",mn="srgb",Hr="srgb-linear",Eo="linear",he="srgb",Qi=7680,jc=519,hh=512,dh=513,ph=514,Vu=515,mh=516,gh=517,_h=518,vh=519,Jc=35044,Oc=35048,Qc="300 es",ni=2e3,po=2001;class Vr{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const r=this._listeners[t];if(r!==void 0){const s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}}const Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ro=Math.PI/180,gc=180/Math.PI;function bs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]).toLowerCase()}function tn(n,t,e){return Math.max(t,Math.min(e,n))}function xh(n,t){return(n%t+t)%t}function Co(n,t,e){return(1-e)*n+e*t}function Yr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Je(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class oe{constructor(t=0,e=0){oe.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $t{constructor(t,e,i,r,s,a,o,c,l){$t.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l)}set(t,e,i,r,s,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=r,u[2]=o,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],u=i[4],h=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],d=r[6],x=r[1],S=r[4],M=r[7],T=r[2],C=r[5],R=r[8];return s[0]=a*g+o*x+c*T,s[3]=a*p+o*S+c*C,s[6]=a*d+o*M+c*R,s[1]=l*g+u*x+h*T,s[4]=l*p+u*S+h*C,s[7]=l*d+u*M+h*R,s[2]=f*g+m*x+_*T,s[5]=f*p+m*S+_*C,s[8]=f*d+m*M+_*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-i*s*u+i*o*c+r*s*l-r*a*c}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*s,m=l*s-a*c,_=e*h+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(r*l-u*i)*g,t[2]=(o*i-r*a)*g,t[3]=f*g,t[4]=(u*e-r*c)*g,t[5]=(r*s-o*e)*g,t[6]=m*g,t[7]=(i*c-l*e)*g,t[8]=(a*e-i*s)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Po.makeScale(t,e)),this}rotate(t){return this.premultiply(Po.makeRotation(-t)),this}translate(t,e){return this.premultiply(Po.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Po=new $t;function Gu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Mh(){const n=mo("canvas");return n.style.display="block",n}const tl={};function ls(n){n in tl||(tl[n]=!0,console.warn(n))}function Sh(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function yh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Eh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:Hr,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(n.r=ri(n.r),n.g=ri(n.g),n.b=ri(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(n.r=Pr(n.r),n.g=Pr(n.g),n.b=Pr(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===xi?Eo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ri(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const el=[.64,.33,.3,.6,.15,.06],nl=[.2126,.7152,.0722],il=[.3127,.329],rl=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[Hr]:{primaries:el,whitePoint:il,transfer:Eo,toXYZ:rl,fromXYZ:sl,luminanceCoefficients:nl,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:el,whitePoint:il,transfer:he,toXYZ:rl,fromXYZ:sl,luminanceCoefficients:nl,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});let tr;class bh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{tr===void 0&&(tr=mo("canvas")),tr.width=t.width,tr.height=t.height;const i=tr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=tr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=mo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ri(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ri(e[i]/255)*255):e[i]=ri(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Th=0;class Wu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Th++}),this.uuid=bs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Do(r[a].image)):s.push(Do(r[a]))}else s=Do(r);i.url=s}return e||(t.images[this.uuid]=i),i}}function Do(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?bh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ah=0;class Ke extends Vr{constructor(t=Ke.DEFAULT_IMAGE,e=Ke.DEFAULT_MAPPING,i=Yi,r=Yi,s=Cn,a=Mi,o=Pn,c=si,l=Ke.DEFAULT_ANISOTROPY,u=xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ah++}),this.uuid=bs(),this.name="",this.source=new Wu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ho:t.x=t.x-Math.floor(t.x);break;case Yi:t.x=t.x<0?0:1;break;case Ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ho:t.y=t.y-Math.floor(t.y);break;case Yi:t.y=t.y<0?0:1;break;case Ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ke.DEFAULT_IMAGE=null;Ke.DEFAULT_MAPPING=Pu;Ke.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,i=0,r=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],m=c[5],_=c[9],g=c[2],p=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,M=(m+1)/2,T=(d+1)/2,C=(u+f)/4,R=(h+g)/4,E=(_+p)/4;return S>M&&S>T?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=C/i,s=R/i):M>T?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=C/r,s=E/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=R/s,r=E/s),this.set(i,r,s,e),this}let x=Math.sqrt((p-_)*(p-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(h-g)/x,this.z=(f-u)/x,this.w=Math.acos((l+m+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wh extends Vr{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const r={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ke(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,r=t.textures.length;i<r;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Wu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends wh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Xu extends Ke{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Rh extends Ke{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=Yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ts{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,o){let c=i[r+0],l=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=g;return}if(h!==g||c!==f||l!==m||u!==_){let p=1-o;const d=c*f+l*m+u*_+h*g,x=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){const T=Math.sqrt(S),C=Math.atan2(T,d*x);p=Math.sin(p*C)/T,o=Math.sin(o*C)/T}const M=o*x;if(c=c*p+f*M,l=l*p+m*M,u=u*p+_*M,h=h*p+g*M,p===1-o){const T=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=T,l*=T,u*=T,h*=T}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],u=i[r+3],h=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return t[e]=o*_+u*h+c*m-l*f,t[e+1]=c*_+u*f+l*h-o*m,t[e+2]=l*_+u*m+o*f-c*h,t[e+3]=u*_-o*h-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),u=o(r/2),h=o(s/2),f=c(i/2),m=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*u*h+l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h-f*m*_;break;case"YXZ":this._x=f*u*h+l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h+f*m*_;break;case"ZXY":this._x=f*u*h-l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h-f*m*_;break;case"ZYX":this._x=f*u*h-l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h+f*m*_;break;case"YZX":this._x=f*u*h+l*m*_,this._y=l*m*h+f*u*_,this._z=l*u*_-f*m*h,this._w=l*u*h-f*m*_;break;case"XZY":this._x=f*u*h-l*m*_,this._y=l*m*h-f*u*_,this._z=l*u*_+f*m*h,this._w=l*u*h+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-l)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+l)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-l)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+l)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(tn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,r=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=i*u+a*o+r*l-s*c,this._y=r*u+a*c+s*o-i*l,this._z=s*u+a*l+i*c-r*o,this._w=a*u-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*r+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ut{constructor(t=0,e=0,i=0){ut.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),u=2*(o*e-s*r),h=2*(s*i-a*e);return this.x=e+c*l+a*h-o*u,this.y=i+c*u+o*l-s*h,this.z=r+c*h+s*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,r=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Lo.copy(this).projectOnVector(t),this.sub(Lo)}reflect(t){return this.sub(Lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(tn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lo=new ut,ol=new Ts;class As{constructor(t=new ut(1/0,1/0,1/0),e=new ut(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(s,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ls.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ls.copy(i.boundingBox)),Ls.applyMatrix4(t.matrixWorld),this.union(Ls)}const r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($r),Is.subVectors(this.max,$r),er.subVectors(t.a,$r),nr.subVectors(t.b,$r),ir.subVectors(t.c,$r),ci.subVectors(nr,er),li.subVectors(ir,nr),Pi.subVectors(er,ir);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Pi.z,Pi.y,ci.z,0,-ci.x,li.z,0,-li.x,Pi.z,0,-Pi.x,-ci.y,ci.x,0,-li.y,li.x,0,-Pi.y,Pi.x,0];return!Io(e,er,nr,ir,Is)||(e=[1,0,0,0,1,0,0,0,1],!Io(e,er,nr,ir,Is))?!1:(Us.crossVectors(ci,li),e=[Us.x,Us.y,Us.z],Io(e,er,nr,ir,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gn=[new ut,new ut,new ut,new ut,new ut,new ut,new ut,new ut],Mn=new ut,Ls=new As,er=new ut,nr=new ut,ir=new ut,ci=new ut,li=new ut,Pi=new ut,$r=new ut,Is=new ut,Us=new ut,Di=new ut;function Io(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Di.fromArray(n,s);const o=r.x*Math.abs(Di.x)+r.y*Math.abs(Di.y)+r.z*Math.abs(Di.z),c=t.dot(Di),l=e.dot(Di),u=i.dot(Di);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ch=new As,Kr=new ut,Uo=new ut;class Bc{constructor(t=new ut,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Ch.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Kr.subVectors(t,this.center);const e=Kr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Kr,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Uo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Kr.copy(t.center).add(Uo)),this.expandByPoint(Kr.copy(t.center).sub(Uo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new ut,No=new ut,Ns=new ut,ui=new ut,Fo=new ut,Fs=new ut,Oo=new ut;class qu{constructor(t=new ut,e=new ut(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){No.copy(t).add(e).multiplyScalar(.5),Ns.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(No);const s=t.distanceTo(e)*.5,a=-this.direction.dot(Ns),o=ui.dot(this.direction),c=-ui.dot(Ns),l=ui.lengthSq(),u=Math.abs(1-a*a);let h,f,m,_;if(u>0)if(h=a*c-o,f=a*o-c,_=s*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,m=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;else f<=-_?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l):f<=_?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+l):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+l);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(No).addScaledVector(Ns,f),m}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const i=Wn.dot(this.direction),r=Wn.dot(Wn)-i*i,s=t.radius*t.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(i=(t.min.x-f.x)*l,r=(t.max.x-f.x)*l):(i=(t.max.x-f.x)*l,r=(t.min.x-f.x)*l),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,i,r,s){Fo.subVectors(e,t),Fs.subVectors(i,t),Oo.crossVectors(Fo,Fs);let a=this.direction.dot(Oo),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ui.subVectors(this.origin,t);const c=o*this.direction.dot(Fs.crossVectors(ui,Fs));if(c<0)return null;const l=o*this.direction.dot(Fo.cross(ui));if(l<0||c+l>a)return null;const u=-o*ui.dot(Oo);return u<0?null:this.at(u/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p)}set(t,e,i,r,s,a,o,c,l,u,h,f,m,_,g,p){const d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=r,d[1]=s,d[5]=a,d[9]=o,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=m,d[7]=_,d[11]=g,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,r=1/rr.setFromMatrixColumn(t,0).length(),s=1/rr.setFromMatrixColumn(t,1).length(),a=1/rr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const f=a*u,m=a*h,_=o*u,g=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=m+_*l,e[5]=f-g*l,e[9]=-o*c,e[2]=g-f*l,e[6]=_+m*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,m=c*h,_=l*u,g=l*h;e[0]=f+g*o,e[4]=_*o-m,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=g+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,m=c*h,_=l*u,g=l*h;e[0]=f-g*o,e[4]=-a*h,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=g-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,m=a*h,_=o*u,g=o*h;e[0]=c*u,e[4]=_*l-m,e[8]=f*l+g,e[1]=c*h,e[5]=g*l+f,e[9]=m*l-_,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,m=a*l,_=o*c,g=o*l;e[0]=c*u,e[4]=g-f*h,e[8]=_*h+m,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=m*h+_,e[10]=f-g*h}else if(t.order==="XZY"){const f=a*c,m=a*l,_=o*c,g=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+g,e[5]=a*u,e[9]=m*h-_,e[2]=_*h-m,e[6]=o*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ph,t,Dh)}lookAt(t,e,i){const r=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),fi.crossVectors(i,sn),fi.lengthSq()===0&&(Math.abs(i.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),fi.crossVectors(i,sn)),fi.normalize(),Os.crossVectors(sn,fi),r[0]=fi.x,r[4]=Os.x,r[8]=sn.x,r[1]=fi.y,r[5]=Os.y,r[9]=sn.y,r[2]=fi.z,r[6]=Os.z,r[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,r=e.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],u=i[1],h=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],d=i[14],x=i[3],S=i[7],M=i[11],T=i[15],C=r[0],R=r[4],E=r[8],y=r[12],v=r[1],b=r[5],P=r[9],A=r[13],D=r[2],L=r[6],U=r[10],F=r[14],B=r[3],X=r[7],Y=r[11],G=r[15];return s[0]=a*C+o*v+c*D+l*B,s[4]=a*R+o*b+c*L+l*X,s[8]=a*E+o*P+c*U+l*Y,s[12]=a*y+o*A+c*F+l*G,s[1]=u*C+h*v+f*D+m*B,s[5]=u*R+h*b+f*L+m*X,s[9]=u*E+h*P+f*U+m*Y,s[13]=u*y+h*A+f*F+m*G,s[2]=_*C+g*v+p*D+d*B,s[6]=_*R+g*b+p*L+d*X,s[10]=_*E+g*P+p*U+d*Y,s[14]=_*y+g*A+p*F+d*G,s[3]=x*C+S*v+M*D+T*B,s[7]=x*R+S*b+M*L+T*X,s[11]=x*E+S*P+M*U+T*Y,s[15]=x*y+S*A+M*F+T*G,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],m=t[14],_=t[3],g=t[7],p=t[11],d=t[15];return _*(+s*c*h-r*l*h-s*o*f+i*l*f+r*o*m-i*c*m)+g*(+e*c*m-e*l*f+s*a*f-r*a*m+r*l*u-s*c*u)+p*(+e*l*h-e*o*m-s*a*h+i*a*m+s*o*u-i*l*u)+d*(-r*o*u-e*c*h+e*o*f+r*a*h-i*a*f+i*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],m=t[11],_=t[12],g=t[13],p=t[14],d=t[15],x=h*p*l-g*f*l+g*c*m-o*p*m-h*c*d+o*f*d,S=_*f*l-u*p*l-_*c*m+a*p*m+u*c*d-a*f*d,M=u*g*l-_*h*l+_*o*m-a*g*m-u*o*d+a*h*d,T=_*h*c-u*g*c-_*o*f+a*g*f+u*o*p-a*h*p,C=e*x+i*S+r*M+s*T;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/C;return t[0]=x*R,t[1]=(g*f*s-h*p*s-g*r*m+i*p*m+h*r*d-i*f*d)*R,t[2]=(o*p*s-g*c*s+g*r*l-i*p*l-o*r*d+i*c*d)*R,t[3]=(h*c*s-o*f*s-h*r*l+i*f*l+o*r*m-i*c*m)*R,t[4]=S*R,t[5]=(u*p*s-_*f*s+_*r*m-e*p*m-u*r*d+e*f*d)*R,t[6]=(_*c*s-a*p*s-_*r*l+e*p*l+a*r*d-e*c*d)*R,t[7]=(a*f*s-u*c*s+u*r*l-e*f*l-a*r*m+e*c*m)*R,t[8]=M*R,t[9]=(_*h*s-u*g*s-_*i*m+e*g*m+u*i*d-e*h*d)*R,t[10]=(a*g*s-_*o*s+_*i*l-e*g*l-a*i*d+e*o*d)*R,t[11]=(u*o*s-a*h*s-u*i*l+e*h*l+a*i*m-e*o*m)*R,t[12]=T*R,t[13]=(u*g*r-_*h*r+_*i*f-e*g*f-u*i*p+e*h*p)*R,t[14]=(_*o*r-a*g*r-_*i*c+e*g*c+a*i*p-e*o*p)*R,t[15]=(a*h*r-u*o*r+u*i*c-e*h*c-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,u=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,u*o+i,u*c-r*a,0,l*c-r*o,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){const r=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,u=a+a,h=o+o,f=s*l,m=s*u,_=s*h,g=a*u,p=a*h,d=o*h,x=c*l,S=c*u,M=c*h,T=i.x,C=i.y,R=i.z;return r[0]=(1-(g+d))*T,r[1]=(m+M)*T,r[2]=(_-S)*T,r[3]=0,r[4]=(m-M)*C,r[5]=(1-(f+d))*C,r[6]=(p+x)*C,r[7]=0,r[8]=(_+S)*R,r[9]=(p-x)*R,r[10]=(1-(f+g))*R,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){const r=this.elements;let s=rr.set(r[0],r[1],r[2]).length();const a=rr.set(r[4],r[5],r[6]).length(),o=rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Sn.copy(this);const l=1/s,u=1/a,h=1/o;return Sn.elements[0]*=l,Sn.elements[1]*=l,Sn.elements[2]*=l,Sn.elements[4]*=u,Sn.elements[5]*=u,Sn.elements[6]*=u,Sn.elements[8]*=h,Sn.elements[9]*=h,Sn.elements[10]*=h,e.setFromRotationMatrix(Sn),i.x=s,i.y=a,i.z=o,this}makePerspective(t,e,i,r,s,a,o=ni){const c=this.elements,l=2*s/(e-t),u=2*s/(i-r),h=(e+t)/(e-t),f=(i+r)/(i-r);let m,_;if(o===ni)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===po)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,r,s,a,o=ni){const c=this.elements,l=1/(e-t),u=1/(i-r),h=1/(a-s),f=(e+t)*l,m=(i+r)*u;let _,g;if(o===ni)_=(a+s)*h,g=-2*h;else if(o===po)_=s*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const rr=new ut,Sn=new le,Ph=new ut(0,0,0),Dh=new ut(1,1,1),fi=new ut,Os=new ut,sn=new ut,al=new le,cl=new Ts;class Hn{constructor(t=0,e=0,i=0,r=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(e){case"XYZ":this._y=Math.asin(tn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-tn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(tn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-tn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(tn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-tn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(al,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class zc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lh=0;const ll=new ut,sr=new Ts,Xn=new le,Bs=new ut,Zr=new ut,Ih=new ut,Uh=new Ts,ul=new ut(1,0,0),fl=new ut(0,1,0),hl=new ut(0,0,1),dl={type:"added"},Nh={type:"removed"},or={type:"childadded",child:null},Bo={type:"childremoved",child:null};class He extends Vr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=He.DEFAULT_UP.clone();const t=new ut,e=new Hn,i=new Ts,r=new ut(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=He.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.multiply(sr),this}rotateOnWorldAxis(t,e){return sr.setFromAxisAngle(t,e),this.quaternion.premultiply(sr),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(fl,t)}rotateZ(t){return this.rotateOnAxis(hl,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(fl,t)}translateZ(t){return this.translateOnAxis(hl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Bs.copy(t):Bs.set(t,e,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Zr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Zr,Bs,this.up):Xn.lookAt(Bs,Zr,this.up),this.quaternion.setFromRotationMatrix(Xn),r&&(Xn.extractRotation(r.matrixWorld),sr.setFromRotationMatrix(Xn),this.quaternion.premultiply(sr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),or.child=t,this.dispatchEvent(or),or.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Nh),Bo.child=t,this.dispatchEvent(Bo),Bo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),or.child=t,this.dispatchEvent(or),or.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,t,Ih),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zr,Uh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];s(t.shapes,h)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const r=t.children[i];this.add(r.clone())}return this}}He.DEFAULT_UP=new ut(0,1,0);He.DEFAULT_MATRIX_AUTO_UPDATE=!0;He.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new ut,qn=new ut,zo=new ut,Yn=new ut,ar=new ut,cr=new ut,pl=new ut,ko=new ut,Ho=new ut,Vo=new ut,Go=new Me,Wo=new Me,Xo=new Me;class wn{constructor(t=new ut,e=new ut,i=new ut){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),yn.subVectors(t,e),r.cross(yn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){yn.subVectors(r,e),qn.subVectors(i,e),zo.subVectors(t,e);const a=yn.dot(yn),o=yn.dot(qn),c=yn.dot(zo),l=qn.dot(qn),u=qn.dot(zo),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(l*c-o*u)*f,_=(a*u-o*c)*f;return s.set(1-m-_,_,m)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,Yn)===null?!1:Yn.x>=0&&Yn.y>=0&&Yn.x+Yn.y<=1}static getInterpolation(t,e,i,r,s,a,o,c){return this.getBarycoord(t,e,i,r,Yn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Yn.x),c.addScaledVector(a,Yn.y),c.addScaledVector(o,Yn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return Go.setScalar(0),Wo.setScalar(0),Xo.setScalar(0),Go.fromBufferAttribute(t,e),Wo.fromBufferAttribute(t,i),Xo.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(Go,s.x),a.addScaledVector(Wo,s.y),a.addScaledVector(Xo,s.z),a}static isFrontFacing(t,e,i,r){return yn.subVectors(i,e),qn.subVectors(t,e),yn.cross(qn).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),yn.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return wn.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,r=this.b,s=this.c;let a,o;ar.subVectors(r,i),cr.subVectors(s,i),ko.subVectors(t,i);const c=ar.dot(ko),l=cr.dot(ko);if(c<=0&&l<=0)return e.copy(i);Ho.subVectors(t,r);const u=ar.dot(Ho),h=cr.dot(Ho);if(u>=0&&h<=u)return e.copy(r);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(ar,a);Vo.subVectors(t,s);const m=ar.dot(Vo),_=cr.dot(Vo);if(_>=0&&m<=_)return e.copy(s);const g=m*l-c*_;if(g<=0&&l>=0&&_<=0)return o=l/(l-_),e.copy(i).addScaledVector(cr,o);const p=u*_-m*h;if(p<=0&&h-u>=0&&m-_>=0)return pl.subVectors(s,r),o=(h-u)/(h-u+(m-_)),e.copy(r).addScaledVector(pl,o);const d=1/(p+g+f);return a=g*d,o=f*d,e.copy(i).addScaledVector(ar,a).addScaledVector(cr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Yu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},zs={h:0,s:0,l:0};function qo(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ie{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,i,r=ne.workingColorSpace){return this.r=t,this.g=e,this.b=i,ne.toWorkingColorSpace(this,r),this}setHSL(t,e,i,r=ne.workingColorSpace){if(t=xh(t,1),e=tn(e,0,1),i=tn(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=qo(a,s,t+1/3),this.g=qo(a,s,t),this.b=qo(a,s,t-1/3)}return ne.toWorkingColorSpace(this,r),this}setStyle(t,e=mn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){const i=Yu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ne.fromWorkingColorSpace(We.copy(this),t),Math.round(tn(We.r*255,0,255))*65536+Math.round(tn(We.g*255,0,255))*256+Math.round(tn(We.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(We.copy(this),e);const i=We.r,r=We.g,s=We.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=mn){ne.fromWorkingColorSpace(We.copy(this),t);const e=We.r,i=We.g,r=We.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(zs);const i=Co(hi.h,zs.h,e),r=Co(hi.s,zs.s,e),s=Co(hi.l,zs.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const We=new ie;ie.NAMES=Yu;let Fh=0;class ws extends Vr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fh++}),this.uuid=bs(),this.name="",this.blending=Rr,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ia,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qi,this.stencilZFail=Qi,this.stencilZPass=Qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==Ri&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Ia&&(i.blendDst=this.blendDst),this.blendEquation!==Wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Qi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Qi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(e){const s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class $u extends ws{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Cu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new ut,ks=new oe;class Te{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Jc,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ks.fromBufferAttribute(this,e),ks.applyMatrix3(t),this.setXY(e,ks.x,ks.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Je(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yr(e,this.array)),e}setX(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yr(e,this.array)),e}setY(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yr(e,this.array)),e}setW(t,e){return this.normalized&&(e=Je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),r=Je(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=Je(e,this.array),i=Je(i,this.array),r=Je(r,this.array),s=Je(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jc&&(t.usage=this.usage),t}}class Rs extends Te{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Ku extends Te{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class kn extends Te{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Oh=0;const pn=new le,Yo=new He,lr=new ut,on=new As,jr=new As,Ie=new ut;class In extends Vr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Oh++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gu(t)?Ku:Rs)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new $t().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,i){return pn.makeTranslation(t,e,i),this.applyMatrix4(pn),this}scale(t,e,i){return pn.makeScale(t,e,i),this.applyMatrix4(pn),this}lookAt(t){return Yo.lookAt(t),Yo.updateMatrix(),this.applyMatrix4(Yo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(lr).negate(),this.translate(lr.x,lr.y,lr.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let r=0,s=t.length;r<s;r++){const a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(i,3))}else{for(let i=0,r=e.count;i<r;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ut(-1/0,-1/0,-1/0),new ut(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){const s=e[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bc);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ut,1/0);return}if(t){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){const o=e[s];jr.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(on.min,jr.min),on.expandByPoint(Ie),Ie.addVectors(on.max,jr.max),on.expandByPoint(Ie)):(on.expandByPoint(jr.min),on.expandByPoint(jr.max))}on.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)Ie.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(Ie));if(e)for(let s=0,a=e.length;s<a;s++){const o=e[s],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ie.fromBufferAttribute(o,l),c&&(lr.fromBufferAttribute(t,l),Ie.add(lr)),r=Math.max(r,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let E=0;E<i.count;E++)o[E]=new ut,c[E]=new ut;const l=new ut,u=new ut,h=new ut,f=new oe,m=new oe,_=new oe,g=new ut,p=new ut;function d(E,y,v){l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),f.fromBufferAttribute(s,E),m.fromBufferAttribute(s,y),_.fromBufferAttribute(s,v),u.sub(l),h.sub(l),m.sub(f),_.sub(f);const b=1/(m.x*_.y-_.x*m.y);isFinite(b)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-m.y).multiplyScalar(b),p.copy(h).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(b),o[E].add(g),o[y].add(g),o[v].add(g),c[E].add(p),c[y].add(p),c[v].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let E=0,y=x.length;E<y;++E){const v=x[E],b=v.start,P=v.count;for(let A=b,D=b+P;A<D;A+=3)d(t.getX(A+0),t.getX(A+1),t.getX(A+2))}const S=new ut,M=new ut,T=new ut,C=new ut;function R(E){T.fromBufferAttribute(r,E),C.copy(T);const y=o[E];S.copy(y),S.sub(T.multiplyScalar(T.dot(y))).normalize(),M.crossVectors(C,y);const b=M.dot(c[E])<0?-1:1;a.setXYZW(E,S.x,S.y,S.z,b)}for(let E=0,y=x.length;E<y;++E){const v=x[E],b=v.start,P=v.count;for(let A=b,D=b+P;A<D;A+=3)R(t.getX(A+0)),R(t.getX(A+1)),R(t.getX(A+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new ut,s=new ut,a=new ut,o=new ut,c=new ut,l=new ut,u=new ut,h=new ut;if(t)for(let f=0,m=t.count;f<m;f+=3){const _=t.getX(f+0),g=t.getX(f+1),p=t.getX(f+2);r.fromBufferAttribute(e,_),s.fromBufferAttribute(e,g),a.fromBufferAttribute(e,p),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,p),o.add(u),c.add(u),l.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let m=0,_=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*u;for(let d=0;d<u;d++)f[_++]=l[m++]}return new Te(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new In,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=t(c,i);e.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],m=t(f,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const m=l[h];u.push(m.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const r=t.attributes;for(const l in r){const u=r[l];this.setAttribute(l,u.clone(e))}const s=t.morphAttributes;for(const l in s){const u=[],h=s[l];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ml=new le,Li=new qu,Hs=new Bc,gl=new ut,Vs=new ut,Gs=new ut,Ws=new ut,$o=new ut,Xs=new ut,_l=new ut,qs=new ut;class _n extends He{constructor(t=new In,e=new $u){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);const o=this.morphTargetInfluences;if(s&&o){Xs.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const u=o[c],h=s[c];u!==0&&($o.fromBufferAttribute(h,t),a?Xs.addScaledVector($o,u):Xs.addScaledVector($o.sub(e),u))}e.add(Xs)}return e}raycast(t,e){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(s),Li.copy(t.ray).recast(t.near),!(Hs.containsPoint(Li.origin)===!1&&(Li.intersectSphere(Hs,gl)===null||Li.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(ml.copy(s).invert(),Li.copy(t.ray).applyMatrix4(ml),!(i.boundingBox!==null&&Li.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,T=S;M<T;M+=3){const C=o.getX(M),R=o.getX(M+1),E=o.getX(M+2);r=Ys(this,d,t,i,l,u,h,C,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const x=o.getX(p),S=o.getX(p+1),M=o.getX(p+2);r=Ys(this,a,t,i,l,u,h,x,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],d=a[p.materialIndex],x=Math.max(p.start,m.start),S=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let M=x,T=S;M<T;M+=3){const C=M,R=M+1,E=M+2;r=Ys(this,d,t,i,l,u,h,C,R,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=p.materialIndex,e.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,d=g;p<d;p+=3){const x=p,S=p+1,M=p+2;r=Ys(this,a,t,i,l,u,h,x,S,M),r&&(r.faceIndex=Math.floor(p/3),e.push(r))}}}}function Bh(n,t,e,i,r,s,a,o){let c;if(t.side===en?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,t.side===Ri,o),c===null)return null;qs.copy(o),qs.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(qs);return l<e.near||l>e.far?null:{distance:l,point:qs.clone(),object:n}}function Ys(n,t,e,i,r,s,a,o,c,l){n.getVertexPosition(o,Vs),n.getVertexPosition(c,Gs),n.getVertexPosition(l,Ws);const u=Bh(n,t,e,i,Vs,Gs,Ws,_l);if(u){const h=new ut;wn.getBarycoord(_l,Vs,Gs,Ws,h),r&&(u.uv=wn.getInterpolatedAttribute(r,o,c,l,h,new oe)),s&&(u.uv1=wn.getInterpolatedAttribute(s,o,c,l,h,new oe)),a&&(u.normal=wn.getInterpolatedAttribute(a,o,c,l,h,new ut),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new ut,materialIndex:0};wn.getNormal(Vs,Gs,Ws,f.normal),u.face=f,u.barycoord=h}return u}class Cs extends In{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,m=0;_("z","y","x",-1,-1,i,e,t,a,s,0),_("z","y","x",1,-1,i,e,-t,a,s,1),_("x","z","y",1,1,t,i,e,r,a,2),_("x","z","y",1,-1,t,i,-e,r,a,3),_("x","y","z",1,-1,t,e,i,r,s,4),_("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new kn(l,3)),this.setAttribute("normal",new kn(u,3)),this.setAttribute("uv",new kn(h,2));function _(g,p,d,x,S,M,T,C,R,E,y){const v=M/R,b=T/E,P=M/2,A=T/2,D=C/2,L=R+1,U=E+1;let F=0,B=0;const X=new ut;for(let Y=0;Y<U;Y++){const G=Y*b-A;for(let ot=0;ot<L;ot++){const st=ot*v-P;X[g]=st*x,X[p]=G*S,X[d]=D,l.push(X.x,X.y,X.z),X[g]=0,X[p]=0,X[d]=C>0?1:-1,u.push(X.x,X.y,X.z),h.push(ot/R),h.push(1-Y/E),F+=1}}for(let Y=0;Y<E;Y++)for(let G=0;G<R;G++){const ot=f+G+L*Y,st=f+G+L*(Y+1),V=f+(G+1)+L*(Y+1),q=f+(G+1)+L*Y;c.push(ot,st,q),c.push(st,V,q),B+=6}o.addGroup(m,B,y),m+=B,f+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const r=n[e][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone():Array.isArray(r)?t[e][i]=r.slice():t[e][i]=r}}return t}function qe(n){const t={};for(let e=0;e<n.length;e++){const i=zr(n[e]);for(const r in i)t[r]=i[r]}return t}function zh(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const kh={clone:zr,merge:qe};var Hh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ci extends ws{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hh,this.fragmentShader=Vh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=zh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class ju extends He{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ni}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new ut,vl=new oe,xl=new oe;class An extends ju{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ro*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gc*2*Math.atan(Math.tan(Ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,vl,xl),e.subVectors(xl,vl)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ro*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ur=-90,fr=1;class Gh extends He{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new An(ur,fr,t,e);r.layers=this.layers,this.add(r);const s=new An(ur,fr,t,e);s.layers=this.layers,this.add(s);const a=new An(ur,fr,t,e);a.layers=this.layers,this.add(a);const o=new An(ur,fr,t,e);o.layers=this.layers,this.add(o);const c=new An(ur,fr,t,e);c.layers=this.layers,this.add(c);const l=new An(ur,fr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,o,c]=e;for(const l of e)this.remove(l);if(t===ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,s),t.setRenderTarget(i,1,r),t.render(e,a),t.setRenderTarget(i,2,r),t.render(e,o),t.setRenderTarget(i,3,r),t.render(e,c),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,r),t.render(e,u),t.setRenderTarget(h,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Ju extends Ke{constructor(t,e,i,r,s,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,i,r,s,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Wh extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ju(r,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Cs(5,5,5),s=new Ci({name:"CubemapFromEquirect",uniforms:zr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:bi});s.uniforms.tEquirect.value=e;const a=new _n(r,s),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=Cn),new Gh(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,r){const s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}}const Ko=new ut,Xh=new ut,qh=new $t;class zi{constructor(t=new ut(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const r=Ko.subVectors(i,e).cross(Xh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Ko),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||qh.getNormalMatrix(t),r=this.coplanarPoint(Ko).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Bc,$s=new ut;class kc{constructor(t=new zi,e=new zi,i=new zi,r=new zi,s=new zi,a=new zi){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ni){const i=this.planes,r=t.elements,s=r[0],a=r[1],o=r[2],c=r[3],l=r[4],u=r[5],h=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],d=r[12],x=r[13],S=r[14],M=r[15];if(i[0].setComponents(c-s,f-l,p-m,M-d).normalize(),i[1].setComponents(c+s,f+l,p+m,M+d).normalize(),i[2].setComponents(c+a,f+u,p+_,M+x).normalize(),i[3].setComponents(c-a,f-u,p-_,M-x).normalize(),i[4].setComponents(c-o,f-h,p-g,M-S).normalize(),e===ni)i[5].setComponents(c+o,f+h,p+g,M+S).normalize();else if(e===po)i[5].setComponents(o,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const r=e[i];if($s.x=r.normal.x>0?t.max.x:t.min.x,$s.y=r.normal.y>0?t.max.y:t.min.y,$s.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint($s)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Qu(){let n=null,t=!1,e=null,i=null;function r(s,a){e(s,a),i=n.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Yh(n){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,u),o.onUploadCallback();let m;if(l instanceof Float32Array)m=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=n.SHORT;else if(l instanceof Uint32Array)m=n.UNSIGNED_INT;else if(l instanceof Int32Array)m=n.INT;else if(l instanceof Int8Array)m=n.BYTE;else if(l instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const u=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,u);else{h.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<h.length;m++){const _=h[f],g=h[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,h[f]=g)}h.length=f+1;for(let m=0,_=h.length;m<_;m++){const g=h[m];n.bufferSubData(l,g.start*u.BYTES_PER_ELEMENT,u,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}class bo extends In{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};const s=t/2,a=e/2,o=Math.floor(i),c=Math.floor(r),l=o+1,u=c+1,h=t/o,f=e/c,m=[],_=[],g=[],p=[];for(let d=0;d<u;d++){const x=d*f-a;for(let S=0;S<l;S++){const M=S*h-s;_.push(M,-x,0),g.push(0,0,1),p.push(S/o),p.push(1-d/c)}}for(let d=0;d<c;d++)for(let x=0;x<o;x++){const S=x+l*d,M=x+l*(d+1),T=x+1+l*(d+1),C=x+1+l*d;m.push(S,M,C),m.push(M,T,C)}this.setIndex(m),this.setAttribute("position",new kn(_,3)),this.setAttribute("normal",new kn(g,3)),this.setAttribute("uv",new kn(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bo(t.width,t.height,t.widthSegments,t.heightSegments)}}var $h=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kh=`#ifdef USE_ALPHAHASH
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
#endif`,Zh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,td=`#ifdef USE_AOMAP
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
#endif`,ed=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nd=`#ifdef USE_BATCHING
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
#endif`,id=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ad=`#ifdef USE_IRIDESCENCE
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
#endif`,cd=`#ifdef USE_BUMPMAP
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
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_d=`#define PI 3.141592653589793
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
} // validated`,vd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,xd=`vec3 transformedNormal = objectNormal;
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
#endif`,Md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ed=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ad=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pd=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ld=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Id=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Nd=`#ifdef USE_GRADIENTMAP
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
}`,Fd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Od=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zd=`uniform bool receiveShadow;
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
#endif`,kd=`#ifdef USE_ENVMAP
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
#endif`,Hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xd=`PhysicalMaterial material;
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
#endif`,qd=`struct PhysicalMaterial {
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
}`,Yd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,Kd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ip=`#if defined( USE_POINTS_UV )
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
#endif`,rp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,op=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,up=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gp=`#ifdef USE_NORMALMAP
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
#endif`,_p=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ep=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ap=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Ip=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Up=`#ifdef USE_SKINNING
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
#endif`,Np=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fp=`#ifdef USE_SKINNING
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
#endif`,Op=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#ifdef USE_TRANSMISSION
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,jp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qp=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,em=`#define DISTANCE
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
}`,nm=`#define DISTANCE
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,hm=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,pm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,ym=`uniform vec3 diffuse;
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
}`,Em=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:$h,alphahash_pars_fragment:Kh,alphamap_fragment:Zh,alphamap_pars_fragment:jh,alphatest_fragment:Jh,alphatest_pars_fragment:Qh,aomap_fragment:td,aomap_pars_fragment:ed,batching_pars_vertex:nd,batching_vertex:id,begin_vertex:rd,beginnormal_vertex:sd,bsdfs:od,iridescence_fragment:ad,bumpmap_pars_fragment:cd,clipping_planes_fragment:ld,clipping_planes_pars_fragment:ud,clipping_planes_pars_vertex:fd,clipping_planes_vertex:hd,color_fragment:dd,color_pars_fragment:pd,color_pars_vertex:md,color_vertex:gd,common:_d,cube_uv_reflection_fragment:vd,defaultnormal_vertex:xd,displacementmap_pars_vertex:Md,displacementmap_vertex:Sd,emissivemap_fragment:yd,emissivemap_pars_fragment:Ed,colorspace_fragment:bd,colorspace_pars_fragment:Td,envmap_fragment:Ad,envmap_common_pars_fragment:wd,envmap_pars_fragment:Rd,envmap_pars_vertex:Cd,envmap_physical_pars_fragment:kd,envmap_vertex:Pd,fog_vertex:Dd,fog_pars_vertex:Ld,fog_fragment:Id,fog_pars_fragment:Ud,gradientmap_pars_fragment:Nd,lightmap_pars_fragment:Fd,lights_lambert_fragment:Od,lights_lambert_pars_fragment:Bd,lights_pars_begin:zd,lights_toon_fragment:Hd,lights_toon_pars_fragment:Vd,lights_phong_fragment:Gd,lights_phong_pars_fragment:Wd,lights_physical_fragment:Xd,lights_physical_pars_fragment:qd,lights_fragment_begin:Yd,lights_fragment_maps:$d,lights_fragment_end:Kd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:jd,logdepthbuf_pars_vertex:Jd,logdepthbuf_vertex:Qd,map_fragment:tp,map_pars_fragment:ep,map_particle_fragment:np,map_particle_pars_fragment:ip,metalnessmap_fragment:rp,metalnessmap_pars_fragment:sp,morphinstance_vertex:op,morphcolor_vertex:ap,morphnormal_vertex:cp,morphtarget_pars_vertex:lp,morphtarget_vertex:up,normal_fragment_begin:fp,normal_fragment_maps:hp,normal_pars_fragment:dp,normal_pars_vertex:pp,normal_vertex:mp,normalmap_pars_fragment:gp,clearcoat_normal_fragment_begin:_p,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:Mp,opaque_fragment:Sp,packing:yp,premultiplied_alpha_fragment:Ep,project_vertex:bp,dithering_fragment:Tp,dithering_pars_fragment:Ap,roughnessmap_fragment:wp,roughnessmap_pars_fragment:Rp,shadowmap_pars_fragment:Cp,shadowmap_pars_vertex:Pp,shadowmap_vertex:Dp,shadowmask_pars_fragment:Lp,skinbase_vertex:Ip,skinning_pars_vertex:Up,skinning_vertex:Np,skinnormal_vertex:Fp,specularmap_fragment:Op,specularmap_pars_fragment:Bp,tonemapping_fragment:zp,tonemapping_pars_fragment:kp,transmission_fragment:Hp,transmission_pars_fragment:Vp,uv_pars_fragment:Gp,uv_pars_vertex:Wp,uv_vertex:Xp,worldpos_vertex:qp,background_vert:Yp,background_frag:$p,backgroundCube_vert:Kp,backgroundCube_frag:Zp,cube_vert:jp,cube_frag:Jp,depth_vert:Qp,depth_frag:tm,distanceRGBA_vert:em,distanceRGBA_frag:nm,equirect_vert:im,equirect_frag:rm,linedashed_vert:sm,linedashed_frag:om,meshbasic_vert:am,meshbasic_frag:cm,meshlambert_vert:lm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:hm,meshnormal_vert:dm,meshnormal_frag:pm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:_m,meshphysical_frag:vm,meshtoon_vert:xm,meshtoon_frag:Mm,points_vert:Sm,points_frag:ym,shadow_vert:Em,shadow_frag:bm,sprite_vert:Tm,sprite_frag:Am},Ft={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},On={basic:{uniforms:qe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ie(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([Ft.points,Ft.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([Ft.common,Ft.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([Ft.sprite,Ft.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:qe([Ft.common,Ft.displacementmap,{referencePosition:{value:new ut},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:qe([Ft.lights,Ft.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};On.physical={uniforms:qe([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ks={r:0,b:0,g:0},Ui=new Hn,wm=new le;function Rm(n,t,e,i,r,s,a){const o=new ie(0);let c=s===!0?0:1,l,u,h=null,f=0,m=null;function _(x){let S=x.isScene===!0?x.background:null;return S&&S.isTexture&&(S=(x.backgroundBlurriness>0?e:t).get(S)),S}function g(x){let S=!1;const M=_(x);M===null?d(o,c):M&&M.isColor&&(d(M,1),S=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(x,S){const M=_(S);M&&(M.isCubeTexture||M.mapping===yo)?(u===void 0&&(u=new _n(new Cs(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:zr(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,C,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ui.copy(S.backgroundRotation),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wm.makeRotationFromEuler(Ui)),u.material.toneMapped=ne.getTransfer(M.colorSpace)!==he,(h!==M||f!==M.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=M,f=M.version,m=n.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new _n(new bo(2,2),new Ci({name:"BackgroundMaterial",uniforms:zr(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ne.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(h!==M||f!==M.version||m!==n.toneMapping)&&(l.material.needsUpdate=!0,h=M,f=M.version,m=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function d(x,S){x.getRGB(Ks,Zu(n)),i.buffers.color.setClear(Ks.r,Ks.g,Ks.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(x,S=1){o.set(x),c=S,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,d(o,c)},render:g,addToRenderList:p}}function Cm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(v,b,P,A,D){let L=!1;const U=h(A,P,b);s!==U&&(s=U,l(s.object)),L=m(v,A,P,D),L&&_(v,A,P,D),D!==null&&t.update(D,n.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,M(v,b,P,A),D!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function u(v){return n.deleteVertexArray(v)}function h(v,b,P){const A=P.wireframe===!0;let D=i[v.id];D===void 0&&(D={},i[v.id]=D);let L=D[b.id];L===void 0&&(L={},D[b.id]=L);let U=L[A];return U===void 0&&(U=f(c()),L[A]=U),U}function f(v){const b=[],P=[],A=[];for(let D=0;D<e;D++)b[D]=0,P[D]=0,A[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:P,attributeDivisors:A,object:v,attributes:{},index:null}}function m(v,b,P,A){const D=s.attributes,L=b.attributes;let U=0;const F=P.getAttributes();for(const B in F)if(F[B].location>=0){const Y=D[B];let G=L[B];if(G===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(G=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(G=v.instanceColor)),Y===void 0||Y.attribute!==G||G&&Y.data!==G.data)return!0;U++}return s.attributesNum!==U||s.index!==A}function _(v,b,P,A){const D={},L=b.attributes;let U=0;const F=P.getAttributes();for(const B in F)if(F[B].location>=0){let Y=L[B];Y===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(Y=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(Y=v.instanceColor));const G={};G.attribute=Y,Y&&Y.data&&(G.data=Y.data),D[B]=G,U++}s.attributes=D,s.attributesNum=U,s.index=A}function g(){const v=s.newAttributes;for(let b=0,P=v.length;b<P;b++)v[b]=0}function p(v){d(v,0)}function d(v,b){const P=s.newAttributes,A=s.enabledAttributes,D=s.attributeDivisors;P[v]=1,A[v]===0&&(n.enableVertexAttribArray(v),A[v]=1),D[v]!==b&&(n.vertexAttribDivisor(v,b),D[v]=b)}function x(){const v=s.newAttributes,b=s.enabledAttributes;for(let P=0,A=b.length;P<A;P++)b[P]!==v[P]&&(n.disableVertexAttribArray(P),b[P]=0)}function S(v,b,P,A,D,L,U){U===!0?n.vertexAttribIPointer(v,b,P,D,L):n.vertexAttribPointer(v,b,P,A,D,L)}function M(v,b,P,A){g();const D=A.attributes,L=P.getAttributes(),U=b.defaultAttributeValues;for(const F in L){const B=L[F];if(B.location>=0){let X=D[F];if(X===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(X=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(X=v.instanceColor)),X!==void 0){const Y=X.normalized,G=X.itemSize,ot=t.get(X);if(ot===void 0)continue;const st=ot.buffer,V=ot.type,q=ot.bytesPerElement,Q=V===n.INT||V===n.UNSIGNED_INT||X.gpuType===Dc;if(X.isInterleavedBufferAttribute){const O=X.data,H=O.stride,K=X.offset;if(O.isInstancedInterleavedBuffer){for(let et=0;et<B.locationSize;et++)d(B.location+et,O.meshPerAttribute);v.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let et=0;et<B.locationSize;et++)p(B.location+et);n.bindBuffer(n.ARRAY_BUFFER,st);for(let et=0;et<B.locationSize;et++)S(B.location+et,G/B.locationSize,V,Y,H*q,(K+G/B.locationSize*et)*q,Q)}else{if(X.isInstancedBufferAttribute){for(let O=0;O<B.locationSize;O++)d(B.location+O,X.meshPerAttribute);v.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let O=0;O<B.locationSize;O++)p(B.location+O);n.bindBuffer(n.ARRAY_BUFFER,st);for(let O=0;O<B.locationSize;O++)S(B.location+O,G/B.locationSize,V,Y,G*q,G/B.locationSize*O*q,Q)}}else if(U!==void 0){const Y=U[F];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(B.location,Y);break;case 3:n.vertexAttrib3fv(B.location,Y);break;case 4:n.vertexAttrib4fv(B.location,Y);break;default:n.vertexAttrib1fv(B.location,Y)}}}}x()}function T(){E();for(const v in i){const b=i[v];for(const P in b){const A=b[P];for(const D in A)u(A[D].object),delete A[D];delete b[P]}delete i[v]}}function C(v){if(i[v.id]===void 0)return;const b=i[v.id];for(const P in b){const A=b[P];for(const D in A)u(A[D].object),delete A[D];delete b[P]}delete i[v.id]}function R(v){for(const b in i){const P=i[b];if(P[v.id]===void 0)continue;const A=P[v.id];for(const D in A)u(A[D].object),delete A[D];delete P[v.id]}}function E(){y(),a=!0,s!==r&&(s=r,l(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:E,resetDefaultState:y,dispose:T,releaseStatesOfGeometry:C,releaseStatesOfProgram:R,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function Pm(n,t,e){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),e.update(u,i,1)}function a(l,u,h){h!==0&&(n.drawArraysInstanced(i,l,u,h),e.update(u,i,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_];e.update(m,i,1)}function c(l,u,h,f){if(h===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<l.length;_++)a(l[_],u[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,l,0,u,0,f,0,h);let _=0;for(let g=0;g<h;g++)_+=u[g]*f[g];e.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Dm(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==Pn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const E=R===Es&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==si&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!E)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:x,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:T,maxSamples:C}}function Lm(n){const t=this;let e=null,i=0,r=!1,s=!1;const a=new zi,o=new $t,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,m){const _=h.clippingPlanes,g=h.clipIntersection,p=h.clipShadows,d=n.get(h);if(!r||_===null||_.length===0||s&&!p)s?u(null):l();else{const x=s?0:i,S=x*4;let M=d.clippingState||null;c.value=M,M=u(_,f,S,m);for(let T=0;T!==S;++T)M[T]=e[T];d.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,m,_){const g=h!==null?h.length:0;let p=null;if(g!==0){if(p=c.value,_!==!0||p===null){const d=m+g*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<d)&&(p=new Float32Array(d));for(let S=0,M=m;S!==g;++S,M+=4)a.copy(h[S]).applyMatrix4(x,o),a.normal.toArray(p,M),p[M+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function Im(n){let t=new WeakMap;function e(a,o){return o===Ha?a.mapping=Nr:o===Va&&(a.mapping=Fr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ha||o===Va)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Wh(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",r),e(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class tf extends ju{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-t,a=i+t,o=r+e,c=r-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Er=4,Ml=[.125,.215,.35,.446,.526,.582],Xi=20,Zo=new tf,Sl=new ie;let jo=null,Jo=0,Qo=0,ta=!1;const ki=(1+Math.sqrt(5))/2,hr=1/ki,yl=[new ut(-ki,hr,0),new ut(ki,hr,0),new ut(-hr,0,ki),new ut(hr,0,ki),new ut(0,ki,-hr),new ut(0,ki,hr),new ut(-1,1,-1),new ut(1,1,-1),new ut(-1,1,1),new ut(1,1,1)];class El{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100){jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,r,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Al(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(jo,Jo,Qo),this._renderer.xr.enabled=ta,t.scissorTest=!1,Zs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),jo=this._renderer.getRenderTarget(),Jo=this._renderer.getActiveCubeFace(),Qo=this._renderer.getActiveMipmapLevel(),ta=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Es,format:Pn,colorSpace:Hr,depthBuffer:!1},r=bl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bl(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Um(s)),this._blurMaterial=Nm(s,t,e)}return r}_compileMaterial(t){const e=new _n(this._lodPlanes[0],t);this._renderer.compile(e,Zo)}_sceneToCubeUV(t,e,i,r){const o=new An(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Sl),u.toneMapping=Ti,u.autoClear=!1;const m=new $u({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),_=new _n(new Cs,m);let g=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,g=!0):(m.color.copy(Sl),g=!0);for(let d=0;d<6;d++){const x=d%3;x===0?(o.up.set(0,c[d],0),o.lookAt(l[d],0,0)):x===1?(o.up.set(0,0,c[d]),o.lookAt(0,l[d],0)):(o.up.set(0,c[d],0),o.lookAt(0,0,l[d]));const S=this._cubeSize;Zs(r,x*S,d>2?S:0,S,S),u.setRenderTarget(r),g&&u.render(_,o),u.render(t,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,r=t.mapping===Nr||t.mapping===Fr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Al()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new _n(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const c=this._cubeSize;Zs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Zo)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=yl[(r-s-1)%yl.length];this._blur(t,s-1,s,a,o)}e.autoClear=i}_blur(t,e,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,r,"latitudinal",s),this._halfBlur(a,t,i,i,r,"longitudinal",s)}_halfBlur(t,e,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new _n(this._lodPlanes[r],l),f=l.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Xi-1),g=s/_,p=isFinite(s)?1+Math.floor(u*g):Xi;p>Xi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Xi}`);const d=[];let x=0;for(let R=0;R<Xi;++R){const E=R/g,y=Math.exp(-E*E/2);d.push(y),R===0?x+=y:R<p&&(x+=2*y)}for(let R=0;R<d.length;R++)d[R]=d[R]/x;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-i;const M=this._sizeLods[r],T=3*M*(r>S-Er?r-S+Er:0),C=4*(this._cubeSize-M);Zs(e,T,C,3*M,2*M),c.setRenderTarget(e),c.render(h,Zo)}}function Um(n){const t=[],e=[],i=[];let r=n;const s=n-Er+1+Ml.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);e.push(o);let c=1/o;a>n-Er?c=Ml[a-n+Er-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,_=6,g=3,p=2,d=1,x=new Float32Array(g*_*m),S=new Float32Array(p*_*m),M=new Float32Array(d*_*m);for(let C=0;C<m;C++){const R=C%3*2/3-1,E=C>2?0:-1,y=[R,E,0,R+2/3,E,0,R+2/3,E+1,0,R,E,0,R+2/3,E+1,0,R,E+1,0];x.set(y,g*_*C),S.set(f,p*_*C);const v=[C,C,C,C,C,C];M.set(v,d*_*C)}const T=new In;T.setAttribute("position",new Te(x,g)),T.setAttribute("uv",new Te(S,p)),T.setAttribute("faceIndex",new Te(M,d)),t.push(T),r>Er&&r--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function bl(n,t,e){const i=new ji(n,t,e);return i.texture.mapping=yo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Zs(n,t,e,i,r){n.viewport.set(t,e,i,r),n.scissor.set(t,e,i,r)}function Nm(n,t,e){const i=new Float32Array(Xi),r=new ut(0,1,0);return new Ci({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Tl(){return new Ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hc(),fragmentShader:`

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
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Al(){return new Ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:bi,depthTest:!1,depthWrite:!1})}function Hc(){return`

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
	`}function Fm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Ha||c===Va,u=c===Nr||c===Fr;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new El(n)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return l&&m&&m.height>0||u&&m&&r(m)?(e===null&&(e=new El(n)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Om(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const r=e(i);return r===null&&ls("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Bm(n,t,e,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let p=0,d=g.length;p<d;p++)t.remove(g[p])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(t.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const _ in m){const g=m[_];for(let p=0,d=g.length;p<d;p++)t.update(g[p],n.ARRAY_BUFFER)}}function l(h){const f=[],m=h.index,_=h.attributes.position;let g=0;if(m!==null){const x=m.array;g=m.version;for(let S=0,M=x.length;S<M;S+=3){const T=x[S+0],C=x[S+1],R=x[S+2];f.push(T,C,C,R,R,T)}}else if(_!==void 0){const x=_.array;g=_.version;for(let S=0,M=x.length/3-1;S<M;S+=3){const T=S+0,C=S+1,R=S+2;f.push(T,C,C,R,R,T)}}else return;const p=new(Gu(f)?Ku:Rs)(f,1);p.version=g;const d=s.get(h);d&&t.remove(d),s.set(h,p)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function zm(n,t,e){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),e.update(m,i,1)}function l(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*a,_),e.update(m,i,_))}function u(f,m,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let p=0;for(let d=0;d<_;d++)p+=m[d];e.update(p,i,1)}function h(f,m,_,g){if(_===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)l(f[d]/a,m[d],g[d]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,g,0,_);let d=0;for(let x=0;x<_;x++)d+=m[x]*g[x];e.update(d,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function km(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function Hm(n,t,e){const i=new WeakMap,r=new Me;function s(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let y=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let S=0;m===!0&&(S=1),_===!0&&(S=2),g===!0&&(S=3);let M=o.attributes.position.count*S,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const C=new Float32Array(M*T*4*h),R=new Xu(C,M,T,h);R.type=ei,R.needsUpdate=!0;const E=S*4;for(let v=0;v<h;v++){const b=p[v],P=d[v],A=x[v],D=M*T*4*v;for(let L=0;L<b.count;L++){const U=L*E;m===!0&&(r.fromBufferAttribute(b,L),C[D+U+0]=r.x,C[D+U+1]=r.y,C[D+U+2]=r.z,C[D+U+3]=0),_===!0&&(r.fromBufferAttribute(P,L),C[D+U+4]=r.x,C[D+U+5]=r.y,C[D+U+6]=r.z,C[D+U+7]=0),g===!0&&(r.fromBufferAttribute(A,L),C[D+U+8]=r.x,C[D+U+9]=r.y,C[D+U+10]=r.z,C[D+U+11]=A.itemSize===4?r.w:1)}}f={count:h,texture:R,size:new oe(M,T)},i.set(o,f),o.addEventListener("dispose",y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let m=0;for(let g=0;g<l.length;g++)m+=l[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Vm(n,t,e,i){let r=new WeakMap;function s(c){const l=i.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}class ef extends Ke{constructor(t,e,i,r,s,a,o,c,l,u=Cr){if(u!==Cr&&u!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Cr&&(i=Zi),i===void 0&&u===Br&&(i=Or),super(null,r,s,a,o,c,u,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const nf=new Ke,wl=new ef(1,1),rf=new Xu,sf=new Rh,of=new Ju,Rl=[],Cl=[],Pl=new Float32Array(16),Dl=new Float32Array(9),Ll=new Float32Array(4);function Gr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const r=t*e;let s=Rl[r];if(s===void 0&&(s=new Float32Array(r),Rl[r]=s),t!==0){i.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(s,o)}return s}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Pe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function To(n,t){let e=Cl[t];e===void 0&&(e=new Int32Array(t),Cl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Gm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Wm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),Pe(e,t)}}function Xm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),Pe(e,t)}}function qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),Pe(e,t)}}function Ym(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;Ll.set(i),n.uniformMatrix2fv(this.addr,!1,Ll),Pe(e,i)}}function $m(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;Dl.set(i),n.uniformMatrix3fv(this.addr,!1,Dl),Pe(e,i)}}function Km(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Ce(e,i))return;Pl.set(i),n.uniformMatrix4fv(this.addr,!1,Pl),Pe(e,i)}}function Zm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),Pe(e,t)}}function Jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),Pe(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),Pe(e,t)}}function t0(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function e0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),Pe(e,t)}}function n0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),Pe(e,t)}}function i0(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),Pe(e,t)}}function r0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(wl.compareFunction=Vu,s=wl):s=nf,e.setTexture2D(t||s,r)}function s0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||sf,r)}function o0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTextureCube(t||of,r)}function a0(n,t,e){const i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||rf,r)}function c0(n){switch(n){case 5126:return Gm;case 35664:return Wm;case 35665:return Xm;case 35666:return qm;case 35674:return Ym;case 35675:return $m;case 35676:return Km;case 5124:case 35670:return Zm;case 35667:case 35671:return jm;case 35668:case 35672:return Jm;case 35669:case 35673:return Qm;case 5125:return t0;case 36294:return e0;case 36295:return n0;case 36296:return i0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return o0;case 36289:case 36303:case 36311:case 36292:return a0}}function l0(n,t){n.uniform1fv(this.addr,t)}function u0(n,t){const e=Gr(t,this.size,2);n.uniform2fv(this.addr,e)}function f0(n,t){const e=Gr(t,this.size,3);n.uniform3fv(this.addr,e)}function h0(n,t){const e=Gr(t,this.size,4);n.uniform4fv(this.addr,e)}function d0(n,t){const e=Gr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function p0(n,t){const e=Gr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function m0(n,t){const e=Gr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function g0(n,t){n.uniform1iv(this.addr,t)}function _0(n,t){n.uniform2iv(this.addr,t)}function v0(n,t){n.uniform3iv(this.addr,t)}function x0(n,t){n.uniform4iv(this.addr,t)}function M0(n,t){n.uniform1uiv(this.addr,t)}function S0(n,t){n.uniform2uiv(this.addr,t)}function y0(n,t){n.uniform3uiv(this.addr,t)}function E0(n,t){n.uniform4uiv(this.addr,t)}function b0(n,t,e){const i=this.cache,r=t.length,s=To(e,r);Ce(i,s)||(n.uniform1iv(this.addr,s),Pe(i,s));for(let a=0;a!==r;++a)e.setTexture2D(t[a]||nf,s[a])}function T0(n,t,e){const i=this.cache,r=t.length,s=To(e,r);Ce(i,s)||(n.uniform1iv(this.addr,s),Pe(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||sf,s[a])}function A0(n,t,e){const i=this.cache,r=t.length,s=To(e,r);Ce(i,s)||(n.uniform1iv(this.addr,s),Pe(i,s));for(let a=0;a!==r;++a)e.setTextureCube(t[a]||of,s[a])}function w0(n,t,e){const i=this.cache,r=t.length,s=To(e,r);Ce(i,s)||(n.uniform1iv(this.addr,s),Pe(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||rf,s[a])}function R0(n){switch(n){case 5126:return l0;case 35664:return u0;case 35665:return f0;case 35666:return h0;case 35674:return d0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return v0;case 35669:case 35673:return x0;case 5125:return M0;case 36294:return S0;case 36295:return y0;case 36296:return E0;case 35678:case 36198:case 36298:case 36306:case 35682:return b0;case 35679:case 36299:case 36307:return T0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return w0}}class C0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=c0(e.type)}}class P0{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=R0(e.type)}}class D0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(t,e[o.id],i)}}}const ea=/(\w+)(\])?(\[|\.)?/g;function Il(n,t){n.seq.push(t),n.map[t.id]=t}function L0(n,t,e){const i=n.name,r=i.length;for(ea.lastIndex=0;;){const s=ea.exec(i),a=ea.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Il(e,l===void 0?new C0(o,n,t):new P0(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new D0(o),Il(e,h)),e=h}}}class co{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=t.getActiveUniform(e,r),a=t.getUniformLocation(e,s.name);L0(s,a,this)}}setValue(t,e,i,r){const s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){const r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){const o=e[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,r)}}static seqWithValue(t,e){const i=[];for(let r=0,s=t.length;r!==s;++r){const a=t[r];a.id in e&&i.push(a)}return i}}function Ul(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const I0=37297;let U0=0;function N0(n,t){const e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const Nl=new $t;function F0(n){ne._getMatrix(Nl,ne.workingColorSpace,n);const t=`mat3( ${Nl.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(n)){case Eo:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Fl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=n.getShaderInfoLog(t).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return e.toUpperCase()+`

`+r+`

`+N0(n.getShaderSource(t),a)}else return r}function O0(n,t){const e=F0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function B0(n,t){let e;switch(t){case eh:e="Linear";break;case nh:e="Reinhard";break;case ih:e="Cineon";break;case rh:e="ACESFilmic";break;case oh:e="AgX";break;case ah:e="Neutral";break;case sh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const js=new ut;function z0(){ne.getLuminanceCoefficients(js);const n=js.x.toFixed(4),t=js.y.toFixed(4),e=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function k0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(us).join(`
`)}function H0(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function V0(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(t,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function us(n){return n!==""}function Ol(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(G0,X0)}const W0=new Map;function X0(n,t){let e=Zt[t];if(e===void 0){const i=W0.get(t);if(i!==void 0)e=Zt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}const q0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(n){return n.replace(q0,Y0)}function Y0(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kl(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function $0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ru?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(t="SHADOWMAP_TYPE_VSM"),t}function K0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Z0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function j0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Cu:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case th:t="ENVMAP_BLENDING_ADD";break}return t}function J0(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Q0(n,t,e,i){const r=n.getContext(),s=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=$0(e),l=K0(e),u=Z0(e),h=j0(e),f=J0(e),m=k0(e),_=H0(s),g=r.createProgram();let p,d,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(us).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(us).join(`
`),d.length>0&&(d+=`
`)):(p=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(us).join(`
`),d=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ti?"#define TONE_MAPPING":"",e.toneMapping!==Ti?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Ti?B0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,O0("linearToOutputTexel",e.outputColorSpace),z0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(us).join(`
`)),a=_c(a),a=Ol(a,e),a=Bl(a,e),o=_c(o),o=Ol(o,e),o=Bl(o,e),a=zl(a),o=zl(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const S=x+p+a,M=x+d+o,T=Ul(r,r.VERTEX_SHADER,S),C=Ul(r,r.FRAGMENT_SHADER,M);r.attachShader(g,T),r.attachShader(g,C),e.index0AttributeName!==void 0?r.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function R(b){if(n.debug.checkShaderErrors){const P=r.getProgramInfoLog(g).trim(),A=r.getShaderInfoLog(T).trim(),D=r.getShaderInfoLog(C).trim();let L=!0,U=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,C);else{const F=Fl(r,T,"vertex"),B=Fl(r,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+P+`
`+F+`
`+B)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(A===""||D==="")&&(U=!1);U&&(b.diagnostics={runnable:L,programLog:P,vertexShader:{log:A,prefix:p},fragmentShader:{log:D,prefix:d}})}r.deleteShader(T),r.deleteShader(C),E=new co(r,g),y=V0(r,g)}let E;this.getUniforms=function(){return E===void 0&&R(this),E};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(g,I0)),v},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=U0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=C,this}let tg=0;class eg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new ng(t),e.set(t,i)),i}}class ng{constructor(t){this.id=tg++,this.code=t,this.usedTimes=0}}function ig(n,t,e,i,r,s,a){const o=new zc,c=new eg,l=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,v,b,P,A){const D=P.fog,L=A.geometry,U=y.isMeshStandardMaterial?P.environment:null,F=(y.isMeshStandardMaterial?e:t).get(y.envMap||U),B=F&&F.mapping===yo?F.image.height:null,X=_[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,G=Y!==void 0?Y.length:0;let ot=0;L.morphAttributes.position!==void 0&&(ot=1),L.morphAttributes.normal!==void 0&&(ot=2),L.morphAttributes.color!==void 0&&(ot=3);let st,V,q,Q;if(X){const Yt=On[X];st=Yt.vertexShader,V=Yt.fragmentShader}else st=y.vertexShader,V=y.fragmentShader,c.update(y),q=c.getVertexShaderID(y),Q=c.getFragmentShaderID(y);const O=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),K=A.isInstancedMesh===!0,et=A.isBatchedMesh===!0,ft=!!y.map,vt=!!y.matcap,ht=!!F,z=!!y.aoMap,Dt=!!y.lightMap,Pt=!!y.bumpMap,It=!!y.normalMap,pt=!!y.displacementMap,bt=!!y.emissiveMap,Mt=!!y.metalnessMap,N=!!y.roughnessMap,w=y.anisotropy>0,k=y.clearcoat>0,Z=y.dispersion>0,nt=y.iridescence>0,j=y.sheen>0,gt=y.transmission>0,_t=w&&!!y.anisotropyMap,St=k&&!!y.clearcoatMap,at=k&&!!y.clearcoatNormalMap,$=k&&!!y.clearcoatRoughnessMap,Et=nt&&!!y.iridescenceMap,yt=nt&&!!y.iridescenceThicknessMap,Ct=j&&!!y.sheenColorMap,mt=j&&!!y.sheenRoughnessMap,xt=!!y.specularMap,Rt=!!y.specularColorMap,Tt=!!y.specularIntensityMap,W=gt&&!!y.transmissionMap,At=gt&&!!y.thicknessMap,rt=!!y.gradientMap,it=!!y.alphaMap,dt=y.alphaTest>0,wt=!!y.alphaHash,Ut=!!y.extensions;let Kt=Ti;y.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(Kt=n.toneMapping);const re={shaderID:X,shaderType:y.type,shaderName:y.name,vertexShader:st,fragmentShader:V,defines:y.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:et,batchingColor:et&&A._colorsTexture!==null,instancing:K,instancingColor:K&&A.instanceColor!==null,instancingMorph:K&&A.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:O===null?n.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Hr,alphaToCoverage:!!y.alphaToCoverage,map:ft,matcap:vt,envMap:ht,envMapMode:ht&&F.mapping,envMapCubeUVHeight:B,aoMap:z,lightMap:Dt,bumpMap:Pt,normalMap:It,displacementMap:f&&pt,emissiveMap:bt,normalMapObjectSpace:It&&y.normalMapType===fh,normalMapTangentSpace:It&&y.normalMapType===Hu,metalnessMap:Mt,roughnessMap:N,anisotropy:w,anisotropyMap:_t,clearcoat:k,clearcoatMap:St,clearcoatNormalMap:at,clearcoatRoughnessMap:$,dispersion:Z,iridescence:nt,iridescenceMap:Et,iridescenceThicknessMap:yt,sheen:j,sheenColorMap:Ct,sheenRoughnessMap:mt,specularMap:xt,specularColorMap:Rt,specularIntensityMap:Tt,transmission:gt,transmissionMap:W,thicknessMap:At,gradientMap:rt,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:wt,combine:y.combine,mapUv:ft&&g(y.map.channel),aoMapUv:z&&g(y.aoMap.channel),lightMapUv:Dt&&g(y.lightMap.channel),bumpMapUv:Pt&&g(y.bumpMap.channel),normalMapUv:It&&g(y.normalMap.channel),displacementMapUv:pt&&g(y.displacementMap.channel),emissiveMapUv:bt&&g(y.emissiveMap.channel),metalnessMapUv:Mt&&g(y.metalnessMap.channel),roughnessMapUv:N&&g(y.roughnessMap.channel),anisotropyMapUv:_t&&g(y.anisotropyMap.channel),clearcoatMapUv:St&&g(y.clearcoatMap.channel),clearcoatNormalMapUv:at&&g(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&g(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&g(y.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&g(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&g(y.sheenColorMap.channel),sheenRoughnessMapUv:mt&&g(y.sheenRoughnessMap.channel),specularMapUv:xt&&g(y.specularMap.channel),specularColorMapUv:Rt&&g(y.specularColorMap.channel),specularIntensityMapUv:Tt&&g(y.specularIntensityMap.channel),transmissionMapUv:W&&g(y.transmissionMap.channel),thicknessMapUv:At&&g(y.thicknessMap.channel),alphaMapUv:it&&g(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(It||w),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!L.attributes.uv&&(ft||it),fog:!!D,useFog:y.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:H,skinning:A.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:G,morphTextureStride:ot,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:Kt,decodeVideoTexture:ft&&y.map.isVideoTexture===!0&&ne.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:bt&&y.emissiveMap.isVideoTexture===!0&&ne.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ln,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ut&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&y.extensions.multiDraw===!0||et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=l.has(1),re.vertexUv2s=l.has(2),re.vertexUv3s=l.has(3),l.clear(),re}function d(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const b in y.defines)v.push(b),v.push(y.defines[b]);return y.isRawShaderMaterial===!1&&(x(v,y),S(v,y),v.push(n.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function x(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function S(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const v=_[y.type];let b;if(v){const P=On[v];b=kh.clone(P.uniforms)}else b=y.uniforms;return b}function T(y,v){let b;for(let P=0,A=u.length;P<A;P++){const D=u[P];if(D.cacheKey===v){b=D,++b.usedTimes;break}}return b===void 0&&(b=new Q0(n,v,y,s),u.push(b)),b}function C(y){if(--y.usedTimes===0){const v=u.indexOf(y);u[v]=u[u.length-1],u.pop(),y.destroy()}}function R(y){c.remove(y)}function E(){c.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:M,acquireProgram:T,releaseProgram:C,releaseShaderCache:R,programs:u,dispose:E}}function rg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function sg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Hl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vl(){const n=[];let t=0;const e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(h,f,m,_,g,p){let d=n[t];return d===void 0?(d={id:h.id,object:h,geometry:f,material:m,groupOrder:_,renderOrder:h.renderOrder,z:g,group:p},n[t]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=m,d.groupOrder=_,d.renderOrder=h.renderOrder,d.z=g,d.group=p),t++,d}function o(h,f,m,_,g,p){const d=a(h,f,m,_,g,p);m.transmission>0?i.push(d):m.transparent===!0?r.push(d):e.push(d)}function c(h,f,m,_,g,p){const d=a(h,f,m,_,g,p);m.transmission>0?i.unshift(d):m.transparent===!0?r.unshift(d):e.unshift(d)}function l(h,f){e.length>1&&e.sort(h||sg),i.length>1&&i.sort(f||Hl),r.length>1&&r.sort(f||Hl)}function u(){for(let h=t,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:u,sort:l}}function og(){let n=new WeakMap;function t(i,r){const s=n.get(i);let a;return s===void 0?(a=new Vl,n.set(i,[a])):r>=s.length?(a=new Vl,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function ag(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new ut,color:new ie};break;case"SpotLight":e={position:new ut,direction:new ut,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ut,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ut,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new ut,halfWidth:new ut,halfHeight:new ut};break}return n[t.id]=e,e}}}function cg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let lg=0;function ug(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function fg(n){const t=new ag,e=cg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new ut);const r=new ut,s=new le,a=new le;function o(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,_=0,g=0,p=0,d=0,x=0,S=0,M=0,T=0,C=0,R=0;l.sort(ug);for(let y=0,v=l.length;y<v;y++){const b=l[y],P=b.color,A=b.intensity,D=b.distance,L=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=P.r*A,h+=P.g*A,f+=P.b*A;else if(b.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(b.sh.coefficients[U],A);R++}else if(b.isDirectionalLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const F=b.shadow,B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.directionalShadow[m]=B,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=b.shadow.matrix,x++}i.directional[m]=U,m++}else if(b.isSpotLight){const U=t.get(b);U.position.setFromMatrixPosition(b.matrixWorld),U.color.copy(P).multiplyScalar(A),U.distance=D,U.coneCos=Math.cos(b.angle),U.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),U.decay=b.decay,i.spot[g]=U;const F=b.shadow;if(b.map&&(i.spotLightMap[T]=b.map,T++,F.updateMatrices(b),b.castShadow&&C++),i.spotLightMatrix[g]=F.matrix,b.castShadow){const B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,i.spotShadow[g]=B,i.spotShadowMap[g]=L,M++}g++}else if(b.isRectAreaLight){const U=t.get(b);U.color.copy(P).multiplyScalar(A),U.halfWidth.set(b.width*.5,0,0),U.halfHeight.set(0,b.height*.5,0),i.rectArea[p]=U,p++}else if(b.isPointLight){const U=t.get(b);if(U.color.copy(b.color).multiplyScalar(b.intensity),U.distance=b.distance,U.decay=b.decay,b.castShadow){const F=b.shadow,B=e.get(b);B.shadowIntensity=F.intensity,B.shadowBias=F.bias,B.shadowNormalBias=F.normalBias,B.shadowRadius=F.radius,B.shadowMapSize=F.mapSize,B.shadowCameraNear=F.camera.near,B.shadowCameraFar=F.camera.far,i.pointShadow[_]=B,i.pointShadowMap[_]=L,i.pointShadowMatrix[_]=b.shadow.matrix,S++}i.point[_]=U,_++}else if(b.isHemisphereLight){const U=t.get(b);U.skyColor.copy(b.color).multiplyScalar(A),U.groundColor.copy(b.groundColor).multiplyScalar(A),i.hemi[d]=U,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const E=i.hash;(E.directionalLength!==m||E.pointLength!==_||E.spotLength!==g||E.rectAreaLength!==p||E.hemiLength!==d||E.numDirectionalShadows!==x||E.numPointShadows!==S||E.numSpotShadows!==M||E.numSpotMaps!==T||E.numLightProbes!==R)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=d,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+T-C,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=R,E.directionalLength=m,E.pointLength=_,E.spotLength=g,E.rectAreaLength=p,E.hemiLength=d,E.numDirectionalShadows=x,E.numPointShadows=S,E.numSpotShadows=M,E.numSpotMaps=T,E.numLightProbes=R,i.version=lg++)}function c(l,u){let h=0,f=0,m=0,_=0,g=0;const p=u.matrixWorldInverse;for(let d=0,x=l.length;d<x;d++){const S=l[d];if(S.isDirectionalLight){const M=i.directional[h];M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),h++}else if(S.isSpotLight){const M=i.spot[m];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),m++}else if(S.isRectAreaLight){const M=i.rectArea[_];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(S.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),_++}else if(S.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(p),f++}else if(S.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function Gl(n){const t=new fg(n),e=[],i=[];function r(u){l.camera=u,e.length=0,i.length=0}function s(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function hg(n){let t=new WeakMap;function e(r,s=0){const a=t.get(r);let o;return a===void 0?(o=new Gl(n),t.set(r,[o])):s>=a.length?(o=new Gl(n),a.push(o)):o=a[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class dg extends ws{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class pg extends ws{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function _g(n,t,e){let i=new kc;const r=new oe,s=new oe,a=new Me,o=new dg({depthPacking:uh}),c=new pg,l={},u=e.maxTextureSize,h={[Ri]:en,[en]:Ri,[ln]:ln},f=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new In;_.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new _n(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ru;let d=this.type;this.render=function(C,R,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;const y=n.getRenderTarget(),v=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),P=n.state;P.setBlending(bi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const A=d!==Kn&&this.type===Kn,D=d===Kn&&this.type!==Kn;for(let L=0,U=C.length;L<U;L++){const F=C[L],B=F.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const X=B.getFrameExtents();if(r.multiply(X),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/X.x),r.x=s.x*X.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/X.y),r.y=s.y*X.y,B.mapSize.y=s.y)),B.map===null||A===!0||D===!0){const G=this.type!==Kn?{minFilter:fn,magFilter:fn}:{};B.map!==null&&B.map.dispose(),B.map=new ji(r.x,r.y,G),B.map.texture.name=F.name+".shadowMap",B.camera.updateProjectionMatrix()}n.setRenderTarget(B.map),n.clear();const Y=B.getViewportCount();for(let G=0;G<Y;G++){const ot=B.getViewport(G);a.set(s.x*ot.x,s.y*ot.y,s.x*ot.z,s.y*ot.w),P.viewport(a),B.updateMatrices(F,G),i=B.getFrustum(),M(R,E,B.camera,F,this.type)}B.isPointLightShadow!==!0&&this.type===Kn&&x(B,E),B.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(y,v,b)};function x(C,R){const E=t.update(g);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,m.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ji(r.x,r.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(R,null,E,f,g,null),m.uniforms.shadow_pass.value=C.mapPass.texture,m.uniforms.resolution.value=C.mapSize,m.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(R,null,E,m,g,null)}function S(C,R,E,y){let v=null;const b=E.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)v=b;else if(v=E.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const P=v.uuid,A=R.uuid;let D=l[P];D===void 0&&(D={},l[P]=D);let L=D[A];L===void 0&&(L=v.clone(),D[A]=L,R.addEventListener("dispose",T)),v=L}if(v.visible=R.visible,v.wireframe=R.wireframe,y===Kn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:h[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,E.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const P=n.properties.get(v);P.light=E}return v}function M(C,R,E,y,v){if(C.visible===!1)return;if(C.layers.test(R.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===Kn)&&(!C.frustumCulled||i.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,C.matrixWorld);const A=t.update(C),D=C.material;if(Array.isArray(D)){const L=A.groups;for(let U=0,F=L.length;U<F;U++){const B=L[U],X=D[B.materialIndex];if(X&&X.visible){const Y=S(C,X,y,v);C.onBeforeShadow(n,C,R,E,A,Y,B),n.renderBufferDirect(E,null,A,Y,C,B),C.onAfterShadow(n,C,R,E,A,Y,B)}}}else if(D.visible){const L=S(C,D,y,v);C.onBeforeShadow(n,C,R,E,A,L,null),n.renderBufferDirect(E,null,A,L,C,null),C.onAfterShadow(n,C,R,E,A,L,null)}}const P=C.children;for(let A=0,D=P.length;A<D;A++)M(P[A],R,E,y,v)}function T(C){C.target.removeEventListener("dispose",T);for(const E in l){const y=l[E],v=C.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const vg={[Ua]:Na,[Fa]:za,[Oa]:ka,[Ur]:Ba,[Na]:Ua,[za]:Fa,[ka]:Oa,[Ba]:Ur};function xg(n,t){function e(){let W=!1;const At=new Me;let rt=null;const it=new Me(0,0,0,0);return{setMask:function(dt){rt!==dt&&!W&&(n.colorMask(dt,dt,dt,dt),rt=dt)},setLocked:function(dt){W=dt},setClear:function(dt,wt,Ut,Kt,re){re===!0&&(dt*=Kt,wt*=Kt,Ut*=Kt),At.set(dt,wt,Ut,Kt),it.equals(At)===!1&&(n.clearColor(dt,wt,Ut,Kt),it.copy(At))},reset:function(){W=!1,rt=null,it.set(-1,0,0,0)}}}function i(){let W=!1,At=!1,rt=null,it=null,dt=null;return{setReversed:function(wt){if(At!==wt){const Ut=t.get("EXT_clip_control");At?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT);const Kt=dt;dt=null,this.setClear(Kt)}At=wt},getReversed:function(){return At},setTest:function(wt){wt?O(n.DEPTH_TEST):H(n.DEPTH_TEST)},setMask:function(wt){rt!==wt&&!W&&(n.depthMask(wt),rt=wt)},setFunc:function(wt){if(At&&(wt=vg[wt]),it!==wt){switch(wt){case Ua:n.depthFunc(n.NEVER);break;case Na:n.depthFunc(n.ALWAYS);break;case Fa:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Oa:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case za:n.depthFunc(n.GREATER);break;case ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}it=wt}},setLocked:function(wt){W=wt},setClear:function(wt){dt!==wt&&(At&&(wt=1-wt),n.clearDepth(wt),dt=wt)},reset:function(){W=!1,rt=null,it=null,dt=null,At=!1}}}function r(){let W=!1,At=null,rt=null,it=null,dt=null,wt=null,Ut=null,Kt=null,re=null;return{setTest:function(Yt){W||(Yt?O(n.STENCIL_TEST):H(n.STENCIL_TEST))},setMask:function(Yt){At!==Yt&&!W&&(n.stencilMask(Yt),At=Yt)},setFunc:function(Yt,de,te){(rt!==Yt||it!==de||dt!==te)&&(n.stencilFunc(Yt,de,te),rt=Yt,it=de,dt=te)},setOp:function(Yt,de,te){(wt!==Yt||Ut!==de||Kt!==te)&&(n.stencilOp(Yt,de,te),wt=Yt,Ut=de,Kt=te)},setLocked:function(Yt){W=Yt},setClear:function(Yt){re!==Yt&&(n.clearStencil(Yt),re=Yt)},reset:function(){W=!1,At=null,rt=null,it=null,dt=null,wt=null,Ut=null,Kt=null,re=null}}}const s=new e,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,x=null,S=null,M=null,T=null,C=null,R=new ie(0,0,0),E=0,y=!1,v=null,b=null,P=null,A=null,D=null;const L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,F=0;const B=n.getParameter(n.VERSION);B.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(B)[1]),U=F>=1):B.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),U=F>=2);let X=null,Y={};const G=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),st=new Me().fromArray(G),V=new Me().fromArray(ot);function q(W,At,rt,it){const dt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(W,wt),n.texParameteri(W,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(W,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<rt;Ut++)W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?n.texImage3D(At,0,n.RGBA,1,1,it,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(At+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return wt}const Q={};Q[n.TEXTURE_2D]=q(n.TEXTURE_2D,n.TEXTURE_2D,1),Q[n.TEXTURE_CUBE_MAP]=q(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[n.TEXTURE_2D_ARRAY]=q(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Q[n.TEXTURE_3D]=q(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),O(n.DEPTH_TEST),a.setFunc(Ur),Pt(!1),It(Yc),O(n.CULL_FACE),z(bi);function O(W){u[W]!==!0&&(n.enable(W),u[W]=!0)}function H(W){u[W]!==!1&&(n.disable(W),u[W]=!1)}function K(W,At){return h[W]!==At?(n.bindFramebuffer(W,At),h[W]=At,W===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=At),W===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=At),!0):!1}function et(W,At){let rt=m,it=!1;if(W){rt=f.get(At),rt===void 0&&(rt=[],f.set(At,rt));const dt=W.textures;if(rt.length!==dt.length||rt[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,Ut=dt.length;wt<Ut;wt++)rt[wt]=n.COLOR_ATTACHMENT0+wt;rt.length=dt.length,it=!0}}else rt[0]!==n.BACK&&(rt[0]=n.BACK,it=!0);it&&n.drawBuffers(rt)}function ft(W){return _!==W?(n.useProgram(W),_=W,!0):!1}const vt={[Wi]:n.FUNC_ADD,[Ff]:n.FUNC_SUBTRACT,[Of]:n.FUNC_REVERSE_SUBTRACT};vt[Bf]=n.MIN,vt[zf]=n.MAX;const ht={[kf]:n.ZERO,[Hf]:n.ONE,[Vf]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[$f]:n.SRC_ALPHA_SATURATE,[qf]:n.DST_COLOR,[Wf]:n.DST_ALPHA,[Gf]:n.ONE_MINUS_SRC_COLOR,[Ia]:n.ONE_MINUS_SRC_ALPHA,[Yf]:n.ONE_MINUS_DST_COLOR,[Xf]:n.ONE_MINUS_DST_ALPHA,[Kf]:n.CONSTANT_COLOR,[Zf]:n.ONE_MINUS_CONSTANT_COLOR,[jf]:n.CONSTANT_ALPHA,[Jf]:n.ONE_MINUS_CONSTANT_ALPHA};function z(W,At,rt,it,dt,wt,Ut,Kt,re,Yt){if(W===bi){g===!0&&(H(n.BLEND),g=!1);return}if(g===!1&&(O(n.BLEND),g=!0),W!==Nf){if(W!==p||Yt!==y){if((d!==Wi||M!==Wi)&&(n.blendEquation(n.FUNC_ADD),d=Wi,M=Wi),Yt)switch(W){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.ONE,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $c:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Kc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Zc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}x=null,S=null,T=null,C=null,R.set(0,0,0),E=0,p=W,y=Yt}return}dt=dt||At,wt=wt||rt,Ut=Ut||it,(At!==d||dt!==M)&&(n.blendEquationSeparate(vt[At],vt[dt]),d=At,M=dt),(rt!==x||it!==S||wt!==T||Ut!==C)&&(n.blendFuncSeparate(ht[rt],ht[it],ht[wt],ht[Ut]),x=rt,S=it,T=wt,C=Ut),(Kt.equals(R)===!1||re!==E)&&(n.blendColor(Kt.r,Kt.g,Kt.b,re),R.copy(Kt),E=re),p=W,y=!1}function Dt(W,At){W.side===ln?H(n.CULL_FACE):O(n.CULL_FACE);let rt=W.side===en;At&&(rt=!rt),Pt(rt),W.blending===Rr&&W.transparent===!1?z(bi):z(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),s.setMask(W.colorWrite);const it=W.stencilWrite;o.setTest(it),it&&(o.setMask(W.stencilWriteMask),o.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),o.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?O(n.SAMPLE_ALPHA_TO_COVERAGE):H(n.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(W){v!==W&&(W?n.frontFace(n.CW):n.frontFace(n.CCW),v=W)}function It(W){W!==Lf?(O(n.CULL_FACE),W!==b&&(W===Yc?n.cullFace(n.BACK):W===If?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):H(n.CULL_FACE),b=W}function pt(W){W!==P&&(U&&n.lineWidth(W),P=W)}function bt(W,At,rt){W?(O(n.POLYGON_OFFSET_FILL),(A!==At||D!==rt)&&(n.polygonOffset(At,rt),A=At,D=rt)):H(n.POLYGON_OFFSET_FILL)}function Mt(W){W?O(n.SCISSOR_TEST):H(n.SCISSOR_TEST)}function N(W){W===void 0&&(W=n.TEXTURE0+L-1),X!==W&&(n.activeTexture(W),X=W)}function w(W,At,rt){rt===void 0&&(X===null?rt=n.TEXTURE0+L-1:rt=X);let it=Y[rt];it===void 0&&(it={type:void 0,texture:void 0},Y[rt]=it),(it.type!==W||it.texture!==At)&&(X!==rt&&(n.activeTexture(rt),X=rt),n.bindTexture(W,At||Q[W]),it.type=W,it.texture=At)}function k(){const W=Y[X];W!==void 0&&W.type!==void 0&&(n.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function nt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function j(){try{n.texSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{n.texSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{n.texStorage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $(){try{n.texStorage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{n.texImage2D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function yt(){try{n.texImage3D.apply(n,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ct(W){st.equals(W)===!1&&(n.scissor(W.x,W.y,W.z,W.w),st.copy(W))}function mt(W){V.equals(W)===!1&&(n.viewport(W.x,W.y,W.z,W.w),V.copy(W))}function xt(W,At){let rt=l.get(At);rt===void 0&&(rt=new WeakMap,l.set(At,rt));let it=rt.get(W);it===void 0&&(it=n.getUniformBlockIndex(At,W.name),rt.set(W,it))}function Rt(W,At){const it=l.get(At).get(W);c.get(At)!==it&&(n.uniformBlockBinding(At,it,W.__bindingPointIndex),c.set(At,it))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},X=null,Y={},h={},f=new WeakMap,m=[],_=null,g=!1,p=null,d=null,x=null,S=null,M=null,T=null,C=null,R=new ie(0,0,0),E=0,y=!1,v=null,b=null,P=null,A=null,D=null,st.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:O,disable:H,bindFramebuffer:K,drawBuffers:et,useProgram:ft,setBlending:z,setMaterial:Dt,setFlipSided:Pt,setCullFace:It,setLineWidth:pt,setPolygonOffset:bt,setScissorTest:Mt,activeTexture:N,bindTexture:w,unbindTexture:k,compressedTexImage2D:Z,compressedTexImage3D:nt,texImage2D:Et,texImage3D:yt,updateUBOMapping:xt,uniformBlockBinding:Rt,texStorage2D:at,texStorage3D:$,texSubImage2D:j,texSubImage3D:gt,compressedTexSubImage2D:_t,compressedTexSubImage3D:St,scissor:Ct,viewport:mt,reset:Tt}}function Wl(n,t,e,i){const r=Mg(i);switch(e){case Uu:return n*t;case Fu:return n*t;case Ou:return n*t*2;case Bu:return n*t/r.components*r.byteLength;case Uc:return n*t/r.components*r.byteLength;case zu:return n*t*2/r.components*r.byteLength;case Nc:return n*t*2/r.components*r.byteLength;case Nu:return n*t*3/r.components*r.byteLength;case Pn:return n*t*4/r.components*r.byteLength;case Fc:return n*t*4/r.components*r.byteLength;case io:case ro:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case so:case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xa:case Ya:return Math.max(n,16)*Math.max(t,8)/4;case Wa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case $a:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Za:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ao:case fc:case hc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ku:case dc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case pc:case mc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mg(n){switch(n){case si:case Du:return{byteLength:1,components:1};case vs:case Lu:case Es:return{byteLength:2,components:1};case Lc:case Ic:return{byteLength:2,components:4};case Zi:case Dc:case ei:return{byteLength:4,components:1};case Iu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Sg(n,t,e,i,r,s,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new oe,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(N,w){return m?new OffscreenCanvas(N,w):mo("canvas")}function g(N,w,k){let Z=1;const nt=Mt(N);if((nt.width>k||nt.height>k)&&(Z=k/Math.max(nt.width,nt.height)),Z<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const j=Math.floor(Z*nt.width),gt=Math.floor(Z*nt.height);h===void 0&&(h=_(j,gt));const _t=w?_(j,gt):h;return _t.width=j,_t.height=gt,_t.getContext("2d").drawImage(N,0,0,j,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+j+"x"+gt+")."),_t}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),N;return N}function p(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function x(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(N,w,k,Z,nt=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let j=w;if(w===n.RED&&(k===n.FLOAT&&(j=n.R32F),k===n.HALF_FLOAT&&(j=n.R16F),k===n.UNSIGNED_BYTE&&(j=n.R8)),w===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.R8UI),k===n.UNSIGNED_SHORT&&(j=n.R16UI),k===n.UNSIGNED_INT&&(j=n.R32UI),k===n.BYTE&&(j=n.R8I),k===n.SHORT&&(j=n.R16I),k===n.INT&&(j=n.R32I)),w===n.RG&&(k===n.FLOAT&&(j=n.RG32F),k===n.HALF_FLOAT&&(j=n.RG16F),k===n.UNSIGNED_BYTE&&(j=n.RG8)),w===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RG8UI),k===n.UNSIGNED_SHORT&&(j=n.RG16UI),k===n.UNSIGNED_INT&&(j=n.RG32UI),k===n.BYTE&&(j=n.RG8I),k===n.SHORT&&(j=n.RG16I),k===n.INT&&(j=n.RG32I)),w===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGB8UI),k===n.UNSIGNED_SHORT&&(j=n.RGB16UI),k===n.UNSIGNED_INT&&(j=n.RGB32UI),k===n.BYTE&&(j=n.RGB8I),k===n.SHORT&&(j=n.RGB16I),k===n.INT&&(j=n.RGB32I)),w===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),k===n.UNSIGNED_INT&&(j=n.RGBA32UI),k===n.BYTE&&(j=n.RGBA8I),k===n.SHORT&&(j=n.RGBA16I),k===n.INT&&(j=n.RGBA32I)),w===n.RGB&&k===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),w===n.RGBA){const gt=nt?Eo:ne.getTransfer(Z);k===n.FLOAT&&(j=n.RGBA32F),k===n.HALF_FLOAT&&(j=n.RGBA16F),k===n.UNSIGNED_BYTE&&(j=gt===he?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function M(N,w){let k;return N?w===null||w===Zi||w===Or?k=n.DEPTH24_STENCIL8:w===ei?k=n.DEPTH32F_STENCIL8:w===vs&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Zi||w===Or?k=n.DEPTH_COMPONENT24:w===ei?k=n.DEPTH_COMPONENT32F:w===vs&&(k=n.DEPTH_COMPONENT16),k}function T(N,w){return p(N)===!0||N.isFramebufferTexture&&N.minFilter!==fn&&N.minFilter!==Cn?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function C(N){const w=N.target;w.removeEventListener("dispose",C),E(w),w.isVideoTexture&&u.delete(w)}function R(N){const w=N.target;w.removeEventListener("dispose",R),v(w)}function E(N){const w=i.get(N);if(w.__webglInit===void 0)return;const k=N.source,Z=f.get(k);if(Z){const nt=Z[w.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&y(N),Object.keys(Z).length===0&&f.delete(k)}i.remove(N)}function y(N){const w=i.get(N);n.deleteTexture(w.__webglTexture);const k=N.source,Z=f.get(k);delete Z[w.__cacheKey],a.memory.textures--}function v(N){const w=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(w.__webglFramebuffer[Z]))for(let nt=0;nt<w.__webglFramebuffer[Z].length;nt++)n.deleteFramebuffer(w.__webglFramebuffer[Z][nt]);else n.deleteFramebuffer(w.__webglFramebuffer[Z]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[Z])}else{if(Array.isArray(w.__webglFramebuffer))for(let Z=0;Z<w.__webglFramebuffer.length;Z++)n.deleteFramebuffer(w.__webglFramebuffer[Z]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let Z=0;Z<w.__webglColorRenderbuffer.length;Z++)w.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[Z]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const k=N.textures;for(let Z=0,nt=k.length;Z<nt;Z++){const j=i.get(k[Z]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),a.memory.textures--),i.remove(k[Z])}i.remove(N)}let b=0;function P(){b=0}function A(){const N=b;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),b+=1,N}function D(N){const w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function L(N,w){const k=i.get(N);if(N.isVideoTexture&&pt(N),N.isRenderTargetTexture===!1&&N.version>0&&k.__version!==N.version){const Z=N.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,N,w);return}}e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+w)}function U(N,w){const k=i.get(N);if(N.version>0&&k.__version!==N.version){V(k,N,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+w)}function F(N,w){const k=i.get(N);if(N.version>0&&k.__version!==N.version){V(k,N,w);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+w)}function B(N,w){const k=i.get(N);if(N.version>0&&k.__version!==N.version){q(k,N,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+w)}const X={[ho]:n.REPEAT,[Yi]:n.CLAMP_TO_EDGE,[Ga]:n.MIRRORED_REPEAT},Y={[fn]:n.NEAREST,[ch]:n.NEAREST_MIPMAP_NEAREST,[Ds]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[wo]:n.LINEAR_MIPMAP_NEAREST,[Mi]:n.LINEAR_MIPMAP_LINEAR},G={[hh]:n.NEVER,[vh]:n.ALWAYS,[dh]:n.LESS,[Vu]:n.LEQUAL,[ph]:n.EQUAL,[_h]:n.GEQUAL,[mh]:n.GREATER,[gh]:n.NOTEQUAL};function ot(N,w){if(w.type===ei&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Cn||w.magFilter===wo||w.magFilter===Ds||w.magFilter===Mi||w.minFilter===Cn||w.minFilter===wo||w.minFilter===Ds||w.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,X[w.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,X[w.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,X[w.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,Y[w.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,Y[w.minFilter]),w.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,G[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===fn||w.minFilter!==Ds&&w.minFilter!==Mi||w.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(N,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,r.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function st(N,w){let k=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",C));const Z=w.source;let nt=f.get(Z);nt===void 0&&(nt={},f.set(Z,nt));const j=D(w);if(j!==N.__cacheKey){nt[j]===void 0&&(nt[j]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),nt[j].usedTimes++;const gt=nt[N.__cacheKey];gt!==void 0&&(nt[N.__cacheKey].usedTimes--,gt.usedTimes===0&&y(w)),N.__cacheKey=j,N.__webglTexture=nt[j].texture}return k}function V(N,w,k){let Z=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(Z=n.TEXTURE_3D);const nt=st(N,w),j=w.source;e.bindTexture(Z,N.__webglTexture,n.TEXTURE0+k);const gt=i.get(j);if(j.version!==gt.__version||nt===!0){e.activeTexture(n.TEXTURE0+k);const _t=ne.getPrimaries(ne.workingColorSpace),St=w.colorSpace===xi?null:ne.getPrimaries(w.colorSpace),at=w.colorSpace===xi||_t===St?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let $=g(w.image,!1,r.maxTextureSize);$=bt(w,$);const Et=s.convert(w.format,w.colorSpace),yt=s.convert(w.type);let Ct=S(w.internalFormat,Et,yt,w.colorSpace,w.isVideoTexture);ot(Z,w);let mt;const xt=w.mipmaps,Rt=w.isVideoTexture!==!0,Tt=gt.__version===void 0||nt===!0,W=j.dataReady,At=T(w,$);if(w.isDepthTexture)Ct=M(w.format===Br,w.type),Tt&&(Rt?e.texStorage2D(n.TEXTURE_2D,1,Ct,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,Ct,$.width,$.height,0,Et,yt,null));else if(w.isDataTexture)if(xt.length>0){Rt&&Tt&&e.texStorage2D(n.TEXTURE_2D,At,Ct,xt[0].width,xt[0].height);for(let rt=0,it=xt.length;rt<it;rt++)mt=xt[rt],Rt?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,mt.width,mt.height,Et,yt,mt.data):e.texImage2D(n.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,Et,yt,mt.data);w.generateMipmaps=!1}else Rt?(Tt&&e.texStorage2D(n.TEXTURE_2D,At,Ct,$.width,$.height),W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,$.width,$.height,Et,yt,$.data)):e.texImage2D(n.TEXTURE_2D,0,Ct,$.width,$.height,0,Et,yt,$.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Rt&&Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ct,xt[0].width,xt[0].height,$.depth);for(let rt=0,it=xt.length;rt<it;rt++)if(mt=xt[rt],w.format!==Pn)if(Et!==null)if(Rt){if(W)if(w.layerUpdates.size>0){const dt=Wl(mt.width,mt.height,w.format,w.type);for(const wt of w.layerUpdates){const Ut=mt.data.subarray(wt*dt/mt.data.BYTES_PER_ELEMENT,(wt+1)*dt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,wt,mt.width,mt.height,1,Et,Ut)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,$.depth,Et,mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,Ct,mt.width,mt.height,$.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?W&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,mt.width,mt.height,$.depth,Et,yt,mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,Ct,mt.width,mt.height,$.depth,0,Et,yt,mt.data)}else{Rt&&Tt&&e.texStorage2D(n.TEXTURE_2D,At,Ct,xt[0].width,xt[0].height);for(let rt=0,it=xt.length;rt<it;rt++)mt=xt[rt],w.format!==Pn?Et!==null?Rt?W&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,mt.width,mt.height,Et,mt.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,mt.width,mt.height,Et,yt,mt.data):e.texImage2D(n.TEXTURE_2D,rt,Ct,mt.width,mt.height,0,Et,yt,mt.data)}else if(w.isDataArrayTexture)if(Rt){if(Tt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,At,Ct,$.width,$.height,$.depth),W)if(w.layerUpdates.size>0){const rt=Wl($.width,$.height,w.format,w.type);for(const it of w.layerUpdates){const dt=$.data.subarray(it*rt/$.data.BYTES_PER_ELEMENT,(it+1)*rt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,it,$.width,$.height,1,Et,yt,dt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,Et,yt,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,$.width,$.height,$.depth,0,Et,yt,$.data);else if(w.isData3DTexture)Rt?(Tt&&e.texStorage3D(n.TEXTURE_3D,At,Ct,$.width,$.height,$.depth),W&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,Et,yt,$.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,$.width,$.height,$.depth,0,Et,yt,$.data);else if(w.isFramebufferTexture){if(Tt)if(Rt)e.texStorage2D(n.TEXTURE_2D,At,Ct,$.width,$.height);else{let rt=$.width,it=$.height;for(let dt=0;dt<At;dt++)e.texImage2D(n.TEXTURE_2D,dt,Ct,rt,it,0,Et,yt,null),rt>>=1,it>>=1}}else if(xt.length>0){if(Rt&&Tt){const rt=Mt(xt[0]);e.texStorage2D(n.TEXTURE_2D,At,Ct,rt.width,rt.height)}for(let rt=0,it=xt.length;rt<it;rt++)mt=xt[rt],Rt?W&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Et,yt,mt):e.texImage2D(n.TEXTURE_2D,rt,Ct,Et,yt,mt);w.generateMipmaps=!1}else if(Rt){if(Tt){const rt=Mt($);e.texStorage2D(n.TEXTURE_2D,At,Ct,rt.width,rt.height)}W&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Et,yt,$)}else e.texImage2D(n.TEXTURE_2D,0,Ct,Et,yt,$);p(w)&&d(Z),gt.__version=j.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function q(N,w,k){if(w.image.length!==6)return;const Z=st(N,w),nt=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+k);const j=i.get(nt);if(nt.version!==j.__version||Z===!0){e.activeTexture(n.TEXTURE0+k);const gt=ne.getPrimaries(ne.workingColorSpace),_t=w.colorSpace===xi?null:ne.getPrimaries(w.colorSpace),St=w.colorSpace===xi||gt===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const at=w.isCompressedTexture||w.image[0].isCompressedTexture,$=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let it=0;it<6;it++)!at&&!$?Et[it]=g(w.image[it],!0,r.maxCubemapSize):Et[it]=$?w.image[it].image:w.image[it],Et[it]=bt(w,Et[it]);const yt=Et[0],Ct=s.convert(w.format,w.colorSpace),mt=s.convert(w.type),xt=S(w.internalFormat,Ct,mt,w.colorSpace),Rt=w.isVideoTexture!==!0,Tt=j.__version===void 0||Z===!0,W=nt.dataReady;let At=T(w,yt);ot(n.TEXTURE_CUBE_MAP,w);let rt;if(at){Rt&&Tt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,At,xt,yt.width,yt.height);for(let it=0;it<6;it++){rt=Et[it].mipmaps;for(let dt=0;dt<rt.length;dt++){const wt=rt[dt];w.format!==Pn?Ct!==null?Rt?W&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,wt.width,wt.height,Ct,wt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,xt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,0,0,wt.width,wt.height,Ct,mt,wt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt,xt,wt.width,wt.height,0,Ct,mt,wt.data)}}}else{if(rt=w.mipmaps,Rt&&Tt){rt.length>0&&At++;const it=Mt(Et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,At,xt,it.width,it.height)}for(let it=0;it<6;it++)if($){Rt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Et[it].width,Et[it].height,Ct,mt,Et[it].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,xt,Et[it].width,Et[it].height,0,Ct,mt,Et[it].data);for(let dt=0;dt<rt.length;dt++){const Ut=rt[dt].image[it].image;Rt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,Ut.width,Ut.height,Ct,mt,Ut.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,xt,Ut.width,Ut.height,0,Ct,mt,Ut.data)}}else{Rt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ct,mt,Et[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,xt,Ct,mt,Et[it]);for(let dt=0;dt<rt.length;dt++){const wt=rt[dt];Rt?W&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,0,0,Ct,mt,wt.image[it]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+it,dt+1,xt,Ct,mt,wt.image[it])}}}p(w)&&d(n.TEXTURE_CUBE_MAP),j.__version=nt.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Q(N,w,k,Z,nt,j){const gt=s.convert(k.format,k.colorSpace),_t=s.convert(k.type),St=S(k.internalFormat,gt,_t,k.colorSpace),at=i.get(w),$=i.get(k);if($.__renderTarget=w,!at.__hasExternalTextures){const Et=Math.max(1,w.width>>j),yt=Math.max(1,w.height>>j);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,j,St,Et,yt,w.depth,0,gt,_t,null):e.texImage2D(nt,j,St,Et,yt,0,gt,_t,null)}e.bindFramebuffer(n.FRAMEBUFFER,N),It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,nt,$.__webglTexture,0,Pt(w)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,nt,$.__webglTexture,j),e.bindFramebuffer(n.FRAMEBUFFER,null)}function O(N,w,k){if(n.bindRenderbuffer(n.RENDERBUFFER,N),w.depthBuffer){const Z=w.depthTexture,nt=Z&&Z.isDepthTexture?Z.type:null,j=M(w.stencilBuffer,nt),gt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,_t=Pt(w);It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,j,w.width,w.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,j,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,j,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,N)}else{const Z=w.textures;for(let nt=0;nt<Z.length;nt++){const j=Z[nt],gt=s.convert(j.format,j.colorSpace),_t=s.convert(j.type),St=S(j.internalFormat,gt,_t,j.colorSpace),at=Pt(w);k&&It(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,St,w.width,w.height):It(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,St,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,St,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function H(N,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(w.depthTexture);Z.__renderTarget=w,(!Z.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),L(w.depthTexture,0);const nt=Z.__webglTexture,j=Pt(w);if(w.depthTexture.format===Cr)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(w.depthTexture.format===Br)It(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function K(N){const w=i.get(N),k=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){const Z=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),Z){const nt=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,Z.removeEventListener("dispose",nt)};Z.addEventListener("dispose",nt),w.__depthDisposeCallback=nt}w.__boundDepthTexture=Z}if(N.depthTexture&&!w.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");H(w.__webglFramebuffer,N)}else if(k){w.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[Z]),w.__webglDepthbuffer[Z]===void 0)w.__webglDepthbuffer[Z]=n.createRenderbuffer(),O(w.__webglDepthbuffer[Z],N,!1);else{const nt=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,j)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),O(w.__webglDepthbuffer,N,!1);else{const Z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,nt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,nt),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,nt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function et(N,w,k){const Z=i.get(N);w!==void 0&&Q(Z.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&K(N)}function ft(N){const w=N.texture,k=i.get(N),Z=i.get(w);N.addEventListener("dispose",R);const nt=N.textures,j=N.isWebGLCubeRenderTarget===!0,gt=nt.length>1;if(gt||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=w.version,a.memory.textures++),j){k.__webglFramebuffer=[];for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer[_t]=[];for(let St=0;St<w.mipmaps.length;St++)k.__webglFramebuffer[_t][St]=n.createFramebuffer()}else k.__webglFramebuffer[_t]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){k.__webglFramebuffer=[];for(let _t=0;_t<w.mipmaps.length;_t++)k.__webglFramebuffer[_t]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(gt)for(let _t=0,St=nt.length;_t<St;_t++){const at=i.get(nt[_t]);at.__webglTexture===void 0&&(at.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&It(N)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let _t=0;_t<nt.length;_t++){const St=nt[_t];k.__webglColorRenderbuffer[_t]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[_t]);const at=s.convert(St.format,St.colorSpace),$=s.convert(St.type),Et=S(St.internalFormat,at,$,St.colorSpace,N.isXRRenderTarget===!0),yt=Pt(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,Et,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,k.__webglColorRenderbuffer[_t])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),O(k.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),ot(n.TEXTURE_CUBE_MAP,w);for(let _t=0;_t<6;_t++)if(w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Q(k.__webglFramebuffer[_t][St],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,St);else Q(k.__webglFramebuffer[_t],N,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0);p(w)&&d(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let _t=0,St=nt.length;_t<St;_t++){const at=nt[_t],$=i.get(at);e.bindTexture(n.TEXTURE_2D,$.__webglTexture),ot(n.TEXTURE_2D,at),Q(k.__webglFramebuffer,N,at,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,0),p(at)&&d(n.TEXTURE_2D)}e.unbindTexture()}else{let _t=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(_t=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,Z.__webglTexture),ot(_t,w),w.mipmaps&&w.mipmaps.length>0)for(let St=0;St<w.mipmaps.length;St++)Q(k.__webglFramebuffer[St],N,w,n.COLOR_ATTACHMENT0,_t,St);else Q(k.__webglFramebuffer,N,w,n.COLOR_ATTACHMENT0,_t,0);p(w)&&d(_t),e.unbindTexture()}N.depthBuffer&&K(N)}function vt(N){const w=N.textures;for(let k=0,Z=w.length;k<Z;k++){const nt=w[k];if(p(nt)){const j=x(N),gt=i.get(nt).__webglTexture;e.bindTexture(j,gt),d(j),e.unbindTexture()}}}const ht=[],z=[];function Dt(N){if(N.samples>0){if(It(N)===!1){const w=N.textures,k=N.width,Z=N.height;let nt=n.COLOR_BUFFER_BIT;const j=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(N),_t=w.length>1;if(_t)for(let St=0;St<w.length;St++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let St=0;St<w.length;St++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),_t){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[St]);const at=i.get(w[St]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,at,0)}n.blitFramebuffer(0,0,k,Z,0,0,k,Z,nt,n.NEAREST),c===!0&&(ht.length=0,z.length=0,ht.push(n.COLOR_ATTACHMENT0+St),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ht.push(j),z.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,z)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),_t)for(let St=0;St<w.length;St++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.RENDERBUFFER,gt.__webglColorRenderbuffer[St]);const at=i.get(w[St]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+St,n.TEXTURE_2D,at,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const w=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Pt(N){return Math.min(r.maxSamples,N.samples)}function It(N){const w=i.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function pt(N){const w=a.render.frame;u.get(N)!==w&&(u.set(N,w),N.update())}function bt(N,w){const k=N.colorSpace,Z=N.format,nt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||k!==Hr&&k!==xi&&(ne.getTransfer(k)===he?(Z!==Pn||nt!==si)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),w}function Mt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=A,this.resetTextureUnits=P,this.setTexture2D=L,this.setTexture2DArray=U,this.setTexture3D=F,this.setTextureCube=B,this.rebindTextures=et,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=vt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=K,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=It}function yg(n,t){function e(i,r=xi){let s;const a=ne.getTransfer(r);if(i===si)return n.UNSIGNED_BYTE;if(i===Lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ic)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Iu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Du)return n.BYTE;if(i===Lu)return n.SHORT;if(i===vs)return n.UNSIGNED_SHORT;if(i===Dc)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===Es)return n.HALF_FLOAT;if(i===Uu)return n.ALPHA;if(i===Nu)return n.RGB;if(i===Pn)return n.RGBA;if(i===Fu)return n.LUMINANCE;if(i===Ou)return n.LUMINANCE_ALPHA;if(i===Cr)return n.DEPTH_COMPONENT;if(i===Br)return n.DEPTH_STENCIL;if(i===Bu)return n.RED;if(i===Uc)return n.RED_INTEGER;if(i===zu)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===Fc)return n.RGBA_INTEGER;if(i===io||i===ro||i===so||i===oo)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ro)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===so)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wa||i===Xa||i===qa||i===Ya)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wa)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ya)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===$a||i===Ka||i===Za)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===$a||i===Ka)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Za)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===Ja||i===Qa||i===tc||i===ec||i===nc||i===ic||i===rc||i===sc||i===oc||i===ac||i===cc||i===lc||i===uc)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ja)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ja)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qa)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ec)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ic)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===sc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===oc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ac)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===cc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===lc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ao||i===fc||i===hc)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===ao)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===hc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ku||i===dc||i===pc||i===mc)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===ao)return s.COMPRESSED_RED_RGTC1_EXT;if(i===dc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===pc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===mc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Or?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class Eg extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class br extends He{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bg={type:"move"};class na{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new br,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new br,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ut,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ut),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new br,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ut,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ut),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,i),d=this._getHandJoint(l,g);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new br;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`;class wg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const r=new Ke,s=t.properties.get(r);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ci({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _n(new bo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Rg extends Vr{constructor(t,e){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,m=null,_=null;const g=new wg,p=e.getContextAttributes();let d=null,x=null;const S=[],M=[],T=new oe;let C=null;const R=new An;R.viewport=new Me;const E=new An;E.viewport=new Me;const y=[R,E],v=new Eg;let b=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let q=S[V];return q===void 0&&(q=new na,S[V]=q),q.getTargetRaySpace()},this.getControllerGrip=function(V){let q=S[V];return q===void 0&&(q=new na,S[V]=q),q.getGripSpace()},this.getHand=function(V){let q=S[V];return q===void 0&&(q=new na,S[V]=q),q.getHandSpace()};function A(V){const q=M.indexOf(V.inputSource);if(q===-1)return;const Q=S[q];Q!==void 0&&(Q.update(V.inputSource,V.frame,l||a),Q.dispatchEvent({type:V.type,data:V.inputSource}))}function D(){r.removeEventListener("select",A),r.removeEventListener("selectstart",A),r.removeEventListener("selectend",A),r.removeEventListener("squeeze",A),r.removeEventListener("squeezestart",A),r.removeEventListener("squeezeend",A),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",L);for(let V=0;V<S.length;V++){const q=M[V];q!==null&&(M[V]=null,S[V].disconnect(q))}b=null,P=null,g.reset(),t.setRenderTarget(d),m=null,f=null,h=null,r=null,x=null,st.stop(),i.isPresenting=!1,t.setPixelRatio(C),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(d=t.getRenderTarget(),r.addEventListener("select",A),r.addEventListener("selectstart",A),r.addEventListener("selectend",A),r.addEventListener("squeeze",A),r.addEventListener("squeezestart",A),r.addEventListener("squeezeend",A),r.addEventListener("end",D),r.addEventListener("inputsourceschange",L),p.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(T),r.renderState.layers===void 0){const q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,e,q),r.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ji(m.framebufferWidth,m.framebufferHeight,{format:Pn,type:si,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let q=null,Q=null,O=null;p.depth&&(O=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=p.stencil?Br:Cr,Q=p.stencil?Or:Zi);const H={colorFormat:e.RGBA8,depthFormat:O,scaleFactor:s};h=new XRWebGLBinding(r,e),f=h.createProjectionLayer(H),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new ji(f.textureWidth,f.textureHeight,{format:Pn,type:si,depthTexture:new ef(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),st.setContext(r),st.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function L(V){for(let q=0;q<V.removed.length;q++){const Q=V.removed[q],O=M.indexOf(Q);O>=0&&(M[O]=null,S[O].disconnect(Q))}for(let q=0;q<V.added.length;q++){const Q=V.added[q];let O=M.indexOf(Q);if(O===-1){for(let K=0;K<S.length;K++)if(K>=M.length){M.push(Q),O=K;break}else if(M[K]===null){M[K]=Q,O=K;break}if(O===-1)break}const H=S[O];H&&H.connect(Q)}}const U=new ut,F=new ut;function B(V,q,Q){U.setFromMatrixPosition(q.matrixWorld),F.setFromMatrixPosition(Q.matrixWorld);const O=U.distanceTo(F),H=q.projectionMatrix.elements,K=Q.projectionMatrix.elements,et=H[14]/(H[10]-1),ft=H[14]/(H[10]+1),vt=(H[9]+1)/H[5],ht=(H[9]-1)/H[5],z=(H[8]-1)/H[0],Dt=(K[8]+1)/K[0],Pt=et*z,It=et*Dt,pt=O/(-z+Dt),bt=pt*-z;if(q.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(bt),V.translateZ(pt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),H[10]===-1)V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Mt=et+pt,N=ft+pt,w=Pt-bt,k=It+(O-bt),Z=vt*ft/N*Mt,nt=ht*ft/N*Mt;V.projectionMatrix.makePerspective(w,k,Z,nt,Mt,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,q){q===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(q.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let q=V.near,Q=V.far;g.texture!==null&&(g.depthNear>0&&(q=g.depthNear),g.depthFar>0&&(Q=g.depthFar)),v.near=E.near=R.near=q,v.far=E.far=R.far=Q,(b!==v.near||P!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),b=v.near,P=v.far),R.layers.mask=V.layers.mask|2,E.layers.mask=V.layers.mask|4,v.layers.mask=R.layers.mask|E.layers.mask;const O=V.parent,H=v.cameras;X(v,O);for(let K=0;K<H.length;K++)X(H[K],O);H.length===2?B(v,R,E):v.projectionMatrix.copy(R.projectionMatrix),Y(V,v,O)};function Y(V,q,Q){Q===null?V.matrix.copy(q.matrixWorld):(V.matrix.copy(Q.matrixWorld),V.matrix.invert(),V.matrix.multiply(q.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(q.projectionMatrix),V.projectionMatrixInverse.copy(q.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=gc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(v)};let G=null;function ot(V,q){if(u=q.getViewerPose(l||a),_=q,u!==null){const Q=u.views;m!==null&&(t.setRenderTargetFramebuffer(x,m.framebuffer),t.setRenderTarget(x));let O=!1;Q.length!==v.cameras.length&&(v.cameras.length=0,O=!0);for(let K=0;K<Q.length;K++){const et=Q[K];let ft=null;if(m!==null)ft=m.getViewport(et);else{const ht=h.getViewSubImage(f,et);ft=ht.viewport,K===0&&(t.setRenderTargetTextures(x,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(x))}let vt=y[K];vt===void 0&&(vt=new An,vt.layers.enable(K),vt.viewport=new Me,y[K]=vt),vt.matrix.fromArray(et.transform.matrix),vt.matrix.decompose(vt.position,vt.quaternion,vt.scale),vt.projectionMatrix.fromArray(et.projectionMatrix),vt.projectionMatrixInverse.copy(vt.projectionMatrix).invert(),vt.viewport.set(ft.x,ft.y,ft.width,ft.height),K===0&&(v.matrix.copy(vt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),O===!0&&v.cameras.push(vt)}const H=r.enabledFeatures;if(H&&H.includes("depth-sensing")){const K=h.getDepthInformation(Q[0]);K&&K.isValid&&K.texture&&g.init(t,K,r.renderState)}}for(let Q=0;Q<S.length;Q++){const O=M[Q],H=S[Q];O!==null&&H!==void 0&&H.update(O,q,l||a)}G&&G(V,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),_=null}const st=new Qu;st.setAnimationLoop(ot),this.setAnimationLoop=function(V){G=V},this.dispose=function(){}}}const Ni=new Hn,Cg=new le;function Pg(n,t){function e(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Zu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function r(p,d,x,S,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),h(p,d)):d.isMeshPhongMaterial?(s(p,d),u(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&m(p,d,M)):d.isMeshMatcapMaterial?(s(p,d),_(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),g(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?c(p,d,x,S):d.isSpriteMaterial?l(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,e(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===en&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,e(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===en&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,e(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,e(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);const x=t.get(d),S=x.envMap,M=x.envMapRotation;S&&(p.envMap.value=S,Ni.copy(M),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),p.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(Ni)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function c(p,d,x,S){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*x,p.scale.value=S*.5,d.map&&(p.map.value=d.map,e(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,e(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,e(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function h(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,x){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===en&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,d){d.matcap&&(p.matcap.value=d.matcap)}function g(p,d){const x=t.get(d).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Dg(n,t,e,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const M=S.program;i.uniformBlockBinding(x,M)}function l(x,S){let M=r[x.id];M===void 0&&(_(x),M=u(x),r[x.id]=M,x.addEventListener("dispose",p));const T=S.program;i.updateUBOMapping(x,T);const C=t.render.frame;s[x.id]!==C&&(f(x),s[x.id]=C)}function u(x){const S=h();x.__bindingPointIndex=S;const M=n.createBuffer(),T=x.__size,C=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,T,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const S=r[x.id],M=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let C=0,R=M.length;C<R;C++){const E=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,v=E.length;y<v;y++){const b=E[y];if(m(b,C,y,T)===!0){const P=b.__offset,A=Array.isArray(b.value)?b.value:[b.value];let D=0;for(let L=0;L<A.length;L++){const U=A[L],F=g(U);typeof U=="number"||typeof U=="boolean"?(b.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,P+D,b.__data)):U.isMatrix3?(b.__data[0]=U.elements[0],b.__data[1]=U.elements[1],b.__data[2]=U.elements[2],b.__data[3]=0,b.__data[4]=U.elements[3],b.__data[5]=U.elements[4],b.__data[6]=U.elements[5],b.__data[7]=0,b.__data[8]=U.elements[6],b.__data[9]=U.elements[7],b.__data[10]=U.elements[8],b.__data[11]=0):(U.toArray(b.__data,D),D+=F.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,P,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,S,M,T){const C=x.value,R=S+"_"+M;if(T[R]===void 0)return typeof C=="number"||typeof C=="boolean"?T[R]=C:T[R]=C.clone(),!0;{const E=T[R];if(typeof C=="number"||typeof C=="boolean"){if(E!==C)return T[R]=C,!0}else if(E.equals(C)===!1)return E.copy(C),!0}return!1}function _(x){const S=x.uniforms;let M=0;const T=16;for(let R=0,E=S.length;R<E;R++){const y=Array.isArray(S[R])?S[R]:[S[R]];for(let v=0,b=y.length;v<b;v++){const P=y[v],A=Array.isArray(P.value)?P.value:[P.value];for(let D=0,L=A.length;D<L;D++){const U=A[D],F=g(U),B=M%T,X=B%F.boundary,Y=B+X;M+=X,Y!==0&&T-Y<F.storage&&(M+=T-Y),P.__data=new Float32Array(F.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=M,M+=F.storage}}}const C=M%T;return C>0&&(M+=T-C),x.__size=M,x.__cache={},this}function g(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),S}function p(x){const S=x.target;S.removeEventListener("dispose",p);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function d(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:l,dispose:d}}class M1{constructor(t={}){const{canvas:e=Mh(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,d=null;const x=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=Ti,this.toneMappingExposure=1;const M=this;let T=!1,C=0,R=0,E=null,y=-1,v=null;const b=new Me,P=new Me;let A=null;const D=new ie(0);let L=0,U=e.width,F=e.height,B=1,X=null,Y=null;const G=new Me(0,0,U,F),ot=new Me(0,0,U,F);let st=!1;const V=new kc;let q=!1,Q=!1;const O=new le,H=new le,K=new ut,et=new Me,ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vt=!1;function ht(){return E===null?B:1}let z=i;function Dt(I,J){return e.getContext(I,J)}try{const I={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){const J="webgl2";if(z=Dt(J,I),z===null)throw Dt(J)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Pt,It,pt,bt,Mt,N,w,k,Z,nt,j,gt,_t,St,at,$,Et,yt,Ct,mt,xt,Rt,Tt,W;function At(){Pt=new Om(z),Pt.init(),Rt=new yg(z,Pt),It=new Dm(z,Pt,t,Rt),pt=new xg(z,Pt),It.reverseDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),bt=new km(z),Mt=new rg,N=new Sg(z,Pt,pt,Mt,It,Rt,bt),w=new Im(M),k=new Fm(M),Z=new Yh(z),Tt=new Cm(z,Z),nt=new Bm(z,Z,bt,Tt),j=new Vm(z,nt,Z,bt),Ct=new Hm(z,It,N),$=new Lm(Mt),gt=new ig(M,w,k,Pt,It,Tt,$),_t=new Pg(M,Mt),St=new og,at=new hg(Pt),yt=new Rm(M,w,k,pt,j,m,c),Et=new _g(M,j,It),W=new Dg(z,bt,It,pt),mt=new Pm(z,Pt,bt),xt=new zm(z,Pt,bt),bt.programs=gt.programs,M.capabilities=It,M.extensions=Pt,M.properties=Mt,M.renderLists=St,M.shadowMap=Et,M.state=pt,M.info=bt}At();const rt=new Rg(M,z);this.xr=rt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const I=Pt.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){const I=Pt.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(I){I!==void 0&&(B=I,this.setSize(U,F,!1))},this.getSize=function(I){return I.set(U,F)},this.setSize=function(I,J,ct=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=I,F=J,e.width=Math.floor(I*B),e.height=Math.floor(J*B),ct===!0&&(e.style.width=I+"px",e.style.height=J+"px"),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(U*B,F*B).floor()},this.setDrawingBufferSize=function(I,J,ct){U=I,F=J,B=ct,e.width=Math.floor(I*ct),e.height=Math.floor(J*ct),this.setViewport(0,0,I,J)},this.getCurrentViewport=function(I){return I.copy(b)},this.getViewport=function(I){return I.copy(G)},this.setViewport=function(I,J,ct,lt){I.isVector4?G.set(I.x,I.y,I.z,I.w):G.set(I,J,ct,lt),pt.viewport(b.copy(G).multiplyScalar(B).round())},this.getScissor=function(I){return I.copy(ot)},this.setScissor=function(I,J,ct,lt){I.isVector4?ot.set(I.x,I.y,I.z,I.w):ot.set(I,J,ct,lt),pt.scissor(P.copy(ot).multiplyScalar(B).round())},this.getScissorTest=function(){return st},this.setScissorTest=function(I){pt.setScissorTest(st=I)},this.setOpaqueSort=function(I){X=I},this.setTransparentSort=function(I){Y=I},this.getClearColor=function(I){return I.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor.apply(yt,arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha.apply(yt,arguments)},this.clear=function(I=!0,J=!0,ct=!0){let lt=0;if(I){let tt=!1;if(E!==null){const Lt=E.texture.format;tt=Lt===Fc||Lt===Nc||Lt===Uc}if(tt){const Lt=E.texture.type,Nt=Lt===si||Lt===Zi||Lt===vs||Lt===Or||Lt===Lc||Lt===Ic,zt=yt.getClearColor(),Bt=yt.getClearAlpha(),Wt=zt.r,Xt=zt.g,Ot=zt.b;Nt?(_[0]=Wt,_[1]=Xt,_[2]=Ot,_[3]=Bt,z.clearBufferuiv(z.COLOR,0,_)):(g[0]=Wt,g[1]=Xt,g[2]=Ot,g[3]=Bt,z.clearBufferiv(z.COLOR,0,g))}else lt|=z.COLOR_BUFFER_BIT}J&&(lt|=z.DEPTH_BUFFER_BIT),ct&&(lt|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z.clear(lt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),St.dispose(),at.dispose(),Mt.dispose(),w.dispose(),k.dispose(),j.dispose(),Tt.dispose(),W.dispose(),gt.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",Se),rt.removeEventListener("sessionend",Ne),ye.stop()};function it(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const I=bt.autoReset,J=Et.enabled,ct=Et.autoUpdate,lt=Et.needsUpdate,tt=Et.type;At(),bt.autoReset=I,Et.enabled=J,Et.autoUpdate=ct,Et.needsUpdate=lt,Et.type=tt}function wt(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Ut(I){const J=I.target;J.removeEventListener("dispose",Ut),Kt(J)}function Kt(I){re(I),Mt.remove(I)}function re(I){const J=Mt.get(I).programs;J!==void 0&&(J.forEach(function(ct){gt.releaseProgram(ct)}),I.isShaderMaterial&&gt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,ct,lt,tt,Lt){J===null&&(J=ft);const Nt=tt.isMesh&&tt.matrixWorld.determinant()<0,zt=vn(I,J,ct,lt,tt);pt.setMaterial(lt,Nt);let Bt=ct.index,Wt=1;if(lt.wireframe===!0){if(Bt=nt.getWireframeAttribute(ct),Bt===void 0)return;Wt=2}const Xt=ct.drawRange,Ot=ct.attributes.position;let Qt=Xt.start*Wt,fe=(Xt.start+Xt.count)*Wt;Lt!==null&&(Qt=Math.max(Qt,Lt.start*Wt),fe=Math.min(fe,(Lt.start+Lt.count)*Wt)),Bt!==null?(Qt=Math.max(Qt,0),fe=Math.min(fe,Bt.count)):Ot!=null&&(Qt=Math.max(Qt,0),fe=Math.min(fe,Ot.count));const pe=fe-Qt;if(pe<0||pe===1/0)return;Tt.setup(tt,lt,zt,ct,Bt);let ze,ee=mt;if(Bt!==null&&(ze=Z.get(Bt),ee=xt,ee.setIndex(ze)),tt.isMesh)lt.wireframe===!0?(pt.setLineWidth(lt.wireframeLinewidth*ht()),ee.setMode(z.LINES)):ee.setMode(z.TRIANGLES);else if(tt.isLine){let Ht=lt.linewidth;Ht===void 0&&(Ht=1),pt.setLineWidth(Ht*ht()),tt.isLineSegments?ee.setMode(z.LINES):tt.isLineLoop?ee.setMode(z.LINE_LOOP):ee.setMode(z.LINE_STRIP)}else tt.isPoints?ee.setMode(z.POINTS):tt.isSprite&&ee.setMode(z.TRIANGLES);if(tt.isBatchedMesh)if(tt._multiDrawInstances!==null)ee.renderMultiDrawInstances(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount,tt._multiDrawInstances);else if(Pt.get("WEBGL_multi_draw"))ee.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{const Ht=tt._multiDrawStarts,Vn=tt._multiDrawCounts,ae=tt._multiDrawCount,xn=Bt?Z.get(Bt).bytesPerElement:1,Ji=Mt.get(lt).currentProgram.getUniforms();for(let rn=0;rn<ae;rn++)Ji.setValue(z,"_gl_DrawID",rn),ee.render(Ht[rn]/xn,Vn[rn])}else if(tt.isInstancedMesh)ee.renderInstances(Qt,pe,tt.count);else if(ct.isInstancedBufferGeometry){const Ht=ct._maxInstanceCount!==void 0?ct._maxInstanceCount:1/0,Vn=Math.min(ct.instanceCount,Ht);ee.renderInstances(Qt,pe,Vn)}else ee.render(Qt,pe)};function Yt(I,J,ct){I.transparent===!0&&I.side===ln&&I.forceSinglePass===!1?(I.side=en,I.needsUpdate=!0,Ze(I,J,ct),I.side=Ri,I.needsUpdate=!0,Ze(I,J,ct),I.side=ln):Ze(I,J,ct)}this.compile=function(I,J,ct=null){ct===null&&(ct=I),d=at.get(ct),d.init(J),S.push(d),ct.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),I!==ct&&I.traverseVisible(function(tt){tt.isLight&&tt.layers.test(J.layers)&&(d.pushLight(tt),tt.castShadow&&d.pushShadow(tt))}),d.setupLights();const lt=new Set;return I.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;const Lt=tt.material;if(Lt)if(Array.isArray(Lt))for(let Nt=0;Nt<Lt.length;Nt++){const zt=Lt[Nt];Yt(zt,ct,tt),lt.add(zt)}else Yt(Lt,ct,tt),lt.add(Lt)}),S.pop(),d=null,lt},this.compileAsync=function(I,J,ct=null){const lt=this.compile(I,J,ct);return new Promise(tt=>{function Lt(){if(lt.forEach(function(Nt){Mt.get(Nt).currentProgram.isReady()&&lt.delete(Nt)}),lt.size===0){tt(I);return}setTimeout(Lt,10)}Pt.get("KHR_parallel_shader_compile")!==null?Lt():setTimeout(Lt,10)})};let de=null;function te(I){de&&de(I)}function Se(){ye.stop()}function Ne(){ye.start()}const ye=new Qu;ye.setAnimationLoop(te),typeof self<"u"&&ye.setContext(self),this.setAnimationLoop=function(I){de=I,rt.setAnimationLoop(I),I===null?ye.stop():ye.start()},rt.addEventListener("sessionstart",Se),rt.addEventListener("sessionend",Ne),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(J),J=rt.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,J,E),d=at.get(I,S.length),d.init(J),S.push(d),H.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),V.setFromProjectionMatrix(H),Q=this.localClippingEnabled,q=$.init(this.clippingPlanes,Q),p=St.get(I,x.length),p.init(),x.push(p),rt.enabled===!0&&rt.isPresenting===!0){const Lt=M.xr.getDepthSensingMesh();Lt!==null&&Fe(Lt,J,-1/0,M.sortObjects)}Fe(I,J,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(X,Y),vt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,vt&&yt.addToRenderList(p,I),this.info.render.frame++,q===!0&&$.beginShadows();const ct=d.state.shadowsArray;Et.render(ct,I,J),q===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();const lt=p.opaque,tt=p.transmissive;if(d.setupLights(),J.isArrayCamera){const Lt=J.cameras;if(tt.length>0)for(let Nt=0,zt=Lt.length;Nt<zt;Nt++){const Bt=Lt[Nt];De(lt,tt,I,Bt)}vt&&yt.render(I);for(let Nt=0,zt=Lt.length;Nt<zt;Nt++){const Bt=Lt[Nt];nn(p,I,Bt,Bt.viewport)}}else tt.length>0&&De(lt,tt,I,J),vt&&yt.render(I),nn(p,I,J);E!==null&&(N.updateMultisampleRenderTarget(E),N.updateRenderTargetMipmap(E)),I.isScene===!0&&I.onAfterRender(M,I,J),Tt.resetDefaultState(),y=-1,v=null,S.pop(),S.length>0?(d=S[S.length-1],q===!0&&$.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Fe(I,J,ct,lt){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)ct=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)d.pushLight(I),I.castShadow&&d.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||V.intersectsSprite(I)){lt&&et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(H);const Nt=j.update(I),zt=I.material;zt.visible&&p.push(I,Nt,zt,ct,et.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||V.intersectsObject(I))){const Nt=j.update(I),zt=I.material;if(lt&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),et.copy(I.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),et.copy(Nt.boundingSphere.center)),et.applyMatrix4(I.matrixWorld).applyMatrix4(H)),Array.isArray(zt)){const Bt=Nt.groups;for(let Wt=0,Xt=Bt.length;Wt<Xt;Wt++){const Ot=Bt[Wt],Qt=zt[Ot.materialIndex];Qt&&Qt.visible&&p.push(I,Nt,Qt,ct,et.z,Ot)}}else zt.visible&&p.push(I,Nt,zt,ct,et.z,null)}}const Lt=I.children;for(let Nt=0,zt=Lt.length;Nt<zt;Nt++)Fe(Lt[Nt],J,ct,lt)}function nn(I,J,ct,lt){const tt=I.opaque,Lt=I.transmissive,Nt=I.transparent;d.setupLightsView(ct),q===!0&&$.setGlobalState(M.clippingPlanes,ct),lt&&pt.viewport(b.copy(lt)),tt.length>0&&Oe(tt,J,ct),Lt.length>0&&Oe(Lt,J,ct),Nt.length>0&&Oe(Nt,J,ct),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function De(I,J,ct,lt){if((ct.isScene===!0?ct.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[lt.id]===void 0&&(d.state.transmissionRenderTarget[lt.id]=new ji(1,1,{generateMipmaps:!0,type:Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float")?Es:si,minFilter:Mi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const Lt=d.state.transmissionRenderTarget[lt.id],Nt=lt.viewport||b;Lt.setSize(Nt.z,Nt.w);const zt=M.getRenderTarget();M.setRenderTarget(Lt),M.getClearColor(D),L=M.getClearAlpha(),L<1&&M.setClearColor(16777215,.5),M.clear(),vt&&yt.render(ct);const Bt=M.toneMapping;M.toneMapping=Ti;const Wt=lt.viewport;if(lt.viewport!==void 0&&(lt.viewport=void 0),d.setupLightsView(lt),q===!0&&$.setGlobalState(M.clippingPlanes,lt),Oe(I,ct,lt),N.updateMultisampleRenderTarget(Lt),N.updateRenderTargetMipmap(Lt),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,Qt=J.length;Ot<Qt;Ot++){const fe=J[Ot],pe=fe.object,ze=fe.geometry,ee=fe.material,Ht=fe.group;if(ee.side===ln&&pe.layers.test(lt.layers)){const Vn=ee.side;ee.side=en,ee.needsUpdate=!0,hn(pe,ct,lt,ze,ee,Ht),ee.side=Vn,ee.needsUpdate=!0,Xt=!0}}Xt===!0&&(N.updateMultisampleRenderTarget(Lt),N.updateRenderTargetMipmap(Lt))}M.setRenderTarget(zt),M.setClearColor(D,L),Wt!==void 0&&(lt.viewport=Wt),M.toneMapping=Bt}function Oe(I,J,ct){const lt=J.isScene===!0?J.overrideMaterial:null;for(let tt=0,Lt=I.length;tt<Lt;tt++){const Nt=I[tt],zt=Nt.object,Bt=Nt.geometry,Wt=lt===null?Nt.material:lt,Xt=Nt.group;zt.layers.test(ct.layers)&&hn(zt,J,ct,Bt,Wt,Xt)}}function hn(I,J,ct,lt,tt,Lt){I.onBeforeRender(M,J,ct,lt,tt,Lt),I.modelViewMatrix.multiplyMatrices(ct.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),tt.onBeforeRender(M,J,ct,lt,I,Lt),tt.transparent===!0&&tt.side===ln&&tt.forceSinglePass===!1?(tt.side=en,tt.needsUpdate=!0,M.renderBufferDirect(ct,J,lt,tt,I,Lt),tt.side=Ri,tt.needsUpdate=!0,M.renderBufferDirect(ct,J,lt,tt,I,Lt),tt.side=ln):M.renderBufferDirect(ct,J,lt,tt,I,Lt),I.onAfterRender(M,J,ct,lt,tt,Lt)}function Ze(I,J,ct){J.isScene!==!0&&(J=ft);const lt=Mt.get(I),tt=d.state.lights,Lt=d.state.shadowsArray,Nt=tt.state.version,zt=gt.getParameters(I,tt.state,Lt,J,ct),Bt=gt.getProgramCacheKey(zt);let Wt=lt.programs;lt.environment=I.isMeshStandardMaterial?J.environment:null,lt.fog=J.fog,lt.envMap=(I.isMeshStandardMaterial?k:w).get(I.envMap||lt.environment),lt.envMapRotation=lt.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,Wt===void 0&&(I.addEventListener("dispose",Ut),Wt=new Map,lt.programs=Wt);let Xt=Wt.get(Bt);if(Xt!==void 0){if(lt.currentProgram===Xt&&lt.lightsStateVersion===Nt)return Ve(I,zt),Xt}else zt.uniforms=gt.getUniforms(I),I.onBeforeCompile(zt,M),Xt=gt.acquireProgram(zt,Bt),Wt.set(Bt,Xt),lt.uniforms=zt.uniforms;const Ot=lt.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=$.uniform),Ve(I,zt),lt.needsLights=je(I),lt.lightsStateVersion=Nt,lt.needsLights&&(Ot.ambientLightColor.value=tt.state.ambient,Ot.lightProbe.value=tt.state.probe,Ot.directionalLights.value=tt.state.directional,Ot.directionalLightShadows.value=tt.state.directionalShadow,Ot.spotLights.value=tt.state.spot,Ot.spotLightShadows.value=tt.state.spotShadow,Ot.rectAreaLights.value=tt.state.rectArea,Ot.ltc_1.value=tt.state.rectAreaLTC1,Ot.ltc_2.value=tt.state.rectAreaLTC2,Ot.pointLights.value=tt.state.point,Ot.pointLightShadows.value=tt.state.pointShadow,Ot.hemisphereLights.value=tt.state.hemi,Ot.directionalShadowMap.value=tt.state.directionalShadowMap,Ot.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Ot.spotShadowMap.value=tt.state.spotShadowMap,Ot.spotLightMatrix.value=tt.state.spotLightMatrix,Ot.spotLightMap.value=tt.state.spotLightMap,Ot.pointShadowMap.value=tt.state.pointShadowMap,Ot.pointShadowMatrix.value=tt.state.pointShadowMatrix),lt.currentProgram=Xt,lt.uniformsList=null,Xt}function Le(I){if(I.uniformsList===null){const J=I.currentProgram.getUniforms();I.uniformsList=co.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function Ve(I,J){const ct=Mt.get(I);ct.outputColorSpace=J.outputColorSpace,ct.batching=J.batching,ct.batchingColor=J.batchingColor,ct.instancing=J.instancing,ct.instancingColor=J.instancingColor,ct.instancingMorph=J.instancingMorph,ct.skinning=J.skinning,ct.morphTargets=J.morphTargets,ct.morphNormals=J.morphNormals,ct.morphColors=J.morphColors,ct.morphTargetsCount=J.morphTargetsCount,ct.numClippingPlanes=J.numClippingPlanes,ct.numIntersection=J.numClipIntersection,ct.vertexAlphas=J.vertexAlphas,ct.vertexTangents=J.vertexTangents,ct.toneMapping=J.toneMapping}function vn(I,J,ct,lt,tt){J.isScene!==!0&&(J=ft),N.resetTextureUnits();const Lt=J.fog,Nt=lt.isMeshStandardMaterial?J.environment:null,zt=E===null?M.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Hr,Bt=(lt.isMeshStandardMaterial?k:w).get(lt.envMap||Nt),Wt=lt.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,Xt=!!ct.attributes.tangent&&(!!lt.normalMap||lt.anisotropy>0),Ot=!!ct.morphAttributes.position,Qt=!!ct.morphAttributes.normal,fe=!!ct.morphAttributes.color;let pe=Ti;lt.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(pe=M.toneMapping);const ze=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,ee=ze!==void 0?ze.length:0,Ht=Mt.get(lt),Vn=d.state.lights;if(q===!0&&(Q===!0||I!==v)){const dn=I===v&&lt.id===y;$.setState(lt,I,dn)}let ae=!1;lt.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==Vn.state.version||Ht.outputColorSpace!==zt||tt.isBatchedMesh&&Ht.batching===!1||!tt.isBatchedMesh&&Ht.batching===!0||tt.isBatchedMesh&&Ht.batchingColor===!0&&tt.colorTexture===null||tt.isBatchedMesh&&Ht.batchingColor===!1&&tt.colorTexture!==null||tt.isInstancedMesh&&Ht.instancing===!1||!tt.isInstancedMesh&&Ht.instancing===!0||tt.isSkinnedMesh&&Ht.skinning===!1||!tt.isSkinnedMesh&&Ht.skinning===!0||tt.isInstancedMesh&&Ht.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Ht.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Ht.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Ht.instancingMorph===!1&&tt.morphTexture!==null||Ht.envMap!==Bt||lt.fog===!0&&Ht.fog!==Lt||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==$.numPlanes||Ht.numIntersection!==$.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Xt||Ht.morphTargets!==Ot||Ht.morphNormals!==Qt||Ht.morphColors!==fe||Ht.toneMapping!==pe||Ht.morphTargetsCount!==ee)&&(ae=!0):(ae=!0,Ht.__version=lt.version);let xn=Ht.currentProgram;ae===!0&&(xn=Ze(lt,J,tt));let Ji=!1,rn=!1,Xr=!1;const ge=xn.getUniforms(),Un=Ht.uniforms;if(pt.useProgram(xn.program)&&(Ji=!0,rn=!0,Xr=!0),lt.id!==y&&(y=lt.id,rn=!0),Ji||v!==I){pt.buffers.depth.getReversed()?(O.copy(I.projectionMatrix),yh(O),Eh(O),ge.setValue(z,"projectionMatrix",O)):ge.setValue(z,"projectionMatrix",I.projectionMatrix),ge.setValue(z,"viewMatrix",I.matrixWorldInverse);const oi=ge.map.cameraPosition;oi!==void 0&&oi.setValue(z,K.setFromMatrixPosition(I.matrixWorld)),It.logarithmicDepthBuffer&&ge.setValue(z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(lt.isMeshPhongMaterial||lt.isMeshToonMaterial||lt.isMeshLambertMaterial||lt.isMeshBasicMaterial||lt.isMeshStandardMaterial||lt.isShaderMaterial)&&ge.setValue(z,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,rn=!0,Xr=!0)}if(tt.isSkinnedMesh){ge.setOptional(z,tt,"bindMatrix"),ge.setOptional(z,tt,"bindMatrixInverse");const dn=tt.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),ge.setValue(z,"boneTexture",dn.boneTexture,N))}tt.isBatchedMesh&&(ge.setOptional(z,tt,"batchingTexture"),ge.setValue(z,"batchingTexture",tt._matricesTexture,N),ge.setOptional(z,tt,"batchingIdTexture"),ge.setValue(z,"batchingIdTexture",tt._indirectTexture,N),ge.setOptional(z,tt,"batchingColorTexture"),tt._colorsTexture!==null&&ge.setValue(z,"batchingColorTexture",tt._colorsTexture,N));const qr=ct.morphAttributes;if((qr.position!==void 0||qr.normal!==void 0||qr.color!==void 0)&&Ct.update(tt,ct,xn),(rn||Ht.receiveShadow!==tt.receiveShadow)&&(Ht.receiveShadow=tt.receiveShadow,ge.setValue(z,"receiveShadow",tt.receiveShadow)),lt.isMeshGouraudMaterial&&lt.envMap!==null&&(Un.envMap.value=Bt,Un.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),lt.isMeshStandardMaterial&&lt.envMap===null&&J.environment!==null&&(Un.envMapIntensity.value=J.environmentIntensity),rn&&(ge.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ht.needsLights&&Be(Un,Xr),Lt&&lt.fog===!0&&_t.refreshFogUniforms(Un,Lt),_t.refreshMaterialUniforms(Un,lt,B,F,d.state.transmissionRenderTarget[I.id]),co.upload(z,Le(Ht),Un,N)),lt.isShaderMaterial&&lt.uniformsNeedUpdate===!0&&(co.upload(z,Le(Ht),Un,N),lt.uniformsNeedUpdate=!1),lt.isSpriteMaterial&&ge.setValue(z,"center",tt.center),ge.setValue(z,"modelViewMatrix",tt.modelViewMatrix),ge.setValue(z,"normalMatrix",tt.normalMatrix),ge.setValue(z,"modelMatrix",tt.matrixWorld),lt.isShaderMaterial||lt.isRawShaderMaterial){const dn=lt.uniformsGroups;for(let oi=0,ai=dn.length;oi<ai;oi++){const Wc=dn[oi];W.update(Wc,xn),W.bind(Wc,xn)}}return xn}function Be(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function je(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(I,J,ct){Mt.get(I.texture).__webglTexture=J,Mt.get(I.depthTexture).__webglTexture=ct;const lt=Mt.get(I);lt.__hasExternalTextures=!0,lt.__autoAllocateDepthBuffer=ct===void 0,lt.__autoAllocateDepthBuffer||Pt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),lt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,J){const ct=Mt.get(I);ct.__webglFramebuffer=J,ct.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,ct=0){E=I,C=J,R=ct;let lt=!0,tt=null,Lt=!1,Nt=!1;if(I){const Bt=Mt.get(I);if(Bt.__useDefaultFramebuffer!==void 0)pt.bindFramebuffer(z.FRAMEBUFFER,null),lt=!1;else if(Bt.__webglFramebuffer===void 0)N.setupRenderTarget(I);else if(Bt.__hasExternalTextures)N.rebindTextures(I,Mt.get(I.texture).__webglTexture,Mt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){const Ot=I.depthTexture;if(Bt.__boundDepthTexture!==Ot){if(Ot!==null&&Mt.has(Ot)&&(I.width!==Ot.image.width||I.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(I)}}const Wt=I.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(Nt=!0);const Xt=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Xt[J])?tt=Xt[J][ct]:tt=Xt[J],Lt=!0):I.samples>0&&N.useMultisampledRTT(I)===!1?tt=Mt.get(I).__webglMultisampledFramebuffer:Array.isArray(Xt)?tt=Xt[ct]:tt=Xt,b.copy(I.viewport),P.copy(I.scissor),A=I.scissorTest}else b.copy(G).multiplyScalar(B).floor(),P.copy(ot).multiplyScalar(B).floor(),A=st;if(pt.bindFramebuffer(z.FRAMEBUFFER,tt)&&lt&&pt.drawBuffers(I,tt),pt.viewport(b),pt.scissor(P),pt.setScissorTest(A),Lt){const Bt=Mt.get(I.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+J,Bt.__webglTexture,ct)}else if(Nt){const Bt=Mt.get(I.texture),Wt=J||0;z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,Bt.__webglTexture,ct||0,Wt)}y=-1},this.readRenderTargetPixels=function(I,J,ct,lt,tt,Lt,Nt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let zt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){pt.bindFramebuffer(z.FRAMEBUFFER,zt);try{const Bt=I.texture,Wt=Bt.format,Xt=Bt.type;if(!It.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-lt&&ct>=0&&ct<=I.height-tt&&z.readPixels(J,ct,lt,tt,Rt.convert(Wt),Rt.convert(Xt),Lt)}finally{const Bt=E!==null?Mt.get(E).__webglFramebuffer:null;pt.bindFramebuffer(z.FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(I,J,ct,lt,tt,Lt,Nt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let zt=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Nt!==void 0&&(zt=zt[Nt]),zt){const Bt=I.texture,Wt=Bt.format,Xt=Bt.type;if(!It.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(J>=0&&J<=I.width-lt&&ct>=0&&ct<=I.height-tt){pt.bindFramebuffer(z.FRAMEBUFFER,zt);const Ot=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.bufferData(z.PIXEL_PACK_BUFFER,Lt.byteLength,z.STREAM_READ),z.readPixels(J,ct,lt,tt,Rt.convert(Wt),Rt.convert(Xt),0);const Qt=E!==null?Mt.get(E).__webglFramebuffer:null;pt.bindFramebuffer(z.FRAMEBUFFER,Qt);const fe=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sh(z,fe,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ot),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Lt),z.deleteBuffer(Ot),z.deleteSync(fe),Lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,J=null,ct=0){I.isTexture!==!0&&(ls("WebGLRenderer: copyFramebufferToTexture function signature has changed."),J=arguments[0]||null,I=arguments[1]);const lt=Math.pow(2,-ct),tt=Math.floor(I.image.width*lt),Lt=Math.floor(I.image.height*lt),Nt=J!==null?J.x:0,zt=J!==null?J.y:0;N.setTexture2D(I,0),z.copyTexSubImage2D(z.TEXTURE_2D,ct,0,0,Nt,zt,tt,Lt),pt.unbindTexture()},this.copyTextureToTexture=function(I,J,ct=null,lt=null,tt=0){I.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture function signature has changed."),lt=arguments[0]||null,I=arguments[1],J=arguments[2],tt=arguments[3]||0,ct=null);let Lt,Nt,zt,Bt,Wt,Xt,Ot,Qt,fe;const pe=I.isCompressedTexture?I.mipmaps[tt]:I.image;ct!==null?(Lt=ct.max.x-ct.min.x,Nt=ct.max.y-ct.min.y,zt=ct.isBox3?ct.max.z-ct.min.z:1,Bt=ct.min.x,Wt=ct.min.y,Xt=ct.isBox3?ct.min.z:0):(Lt=pe.width,Nt=pe.height,zt=pe.depth||1,Bt=0,Wt=0,Xt=0),lt!==null?(Ot=lt.x,Qt=lt.y,fe=lt.z):(Ot=0,Qt=0,fe=0);const ze=Rt.convert(J.format),ee=Rt.convert(J.type);let Ht;J.isData3DTexture?(N.setTexture3D(J,0),Ht=z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(N.setTexture2DArray(J,0),Ht=z.TEXTURE_2D_ARRAY):(N.setTexture2D(J,0),Ht=z.TEXTURE_2D),z.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,J.flipY),z.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),z.pixelStorei(z.UNPACK_ALIGNMENT,J.unpackAlignment);const Vn=z.getParameter(z.UNPACK_ROW_LENGTH),ae=z.getParameter(z.UNPACK_IMAGE_HEIGHT),xn=z.getParameter(z.UNPACK_SKIP_PIXELS),Ji=z.getParameter(z.UNPACK_SKIP_ROWS),rn=z.getParameter(z.UNPACK_SKIP_IMAGES);z.pixelStorei(z.UNPACK_ROW_LENGTH,pe.width),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pe.height),z.pixelStorei(z.UNPACK_SKIP_PIXELS,Bt),z.pixelStorei(z.UNPACK_SKIP_ROWS,Wt),z.pixelStorei(z.UNPACK_SKIP_IMAGES,Xt);const Xr=I.isDataArrayTexture||I.isData3DTexture,ge=J.isDataArrayTexture||J.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){const Un=Mt.get(I),qr=Mt.get(J),dn=Mt.get(Un.__renderTarget),oi=Mt.get(qr.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,dn.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<zt;ai++)Xr&&z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,tt,Xt+ai),I.isDepthTexture?(ge&&z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Mt.get(J).__webglTexture,tt,fe+ai),z.blitFramebuffer(Bt,Wt,Lt,Nt,Ot,Qt,Lt,Nt,z.DEPTH_BUFFER_BIT,z.NEAREST)):ge?z.copyTexSubImage3D(Ht,tt,Ot,Qt,fe+ai,Bt,Wt,Lt,Nt):z.copyTexSubImage2D(Ht,tt,Ot,Qt,fe+ai,Bt,Wt,Lt,Nt);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ge?I.isDataTexture||I.isData3DTexture?z.texSubImage3D(Ht,tt,Ot,Qt,fe,Lt,Nt,zt,ze,ee,pe.data):J.isCompressedArrayTexture?z.compressedTexSubImage3D(Ht,tt,Ot,Qt,fe,Lt,Nt,zt,ze,pe.data):z.texSubImage3D(Ht,tt,Ot,Qt,fe,Lt,Nt,zt,ze,ee,pe):I.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,tt,Ot,Qt,Lt,Nt,ze,ee,pe.data):I.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,tt,Ot,Qt,pe.width,pe.height,ze,pe.data):z.texSubImage2D(z.TEXTURE_2D,tt,Ot,Qt,Lt,Nt,ze,ee,pe);z.pixelStorei(z.UNPACK_ROW_LENGTH,Vn),z.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ae),z.pixelStorei(z.UNPACK_SKIP_PIXELS,xn),z.pixelStorei(z.UNPACK_SKIP_ROWS,Ji),z.pixelStorei(z.UNPACK_SKIP_IMAGES,rn),tt===0&&J.generateMipmaps&&z.generateMipmap(Ht),pt.unbindTexture()},this.copyTextureToTexture3D=function(I,J,ct=null,lt=null,tt=0){return I.isTexture!==!0&&(ls("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ct=arguments[0]||null,lt=arguments[1]||null,I=arguments[2],J=arguments[3],tt=arguments[4]||0),ls('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,J,ct,lt,tt)},this.initRenderTarget=function(I){Mt.get(I).__webglFramebuffer===void 0&&N.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?N.setTextureCube(I,0):I.isData3DTexture?N.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?N.setTexture2DArray(I,0):N.setTexture2D(I,0),pt.unbindTexture()},this.resetState=function(){C=0,R=0,E=null,pt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class S1 extends He{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Lg extends Ke{constructor(t=null,e=1,i=1,r,s,a,o,c,l=fn,u=fn,h,f){super(null,a,o,c,l,u,r,s,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms extends ws{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hu,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class af extends He{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class y1 extends af{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ia=new le,Xl=new ut,ql=new ut;class Ig{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new kc,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Xl),ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ql),e.updateMatrixWorld(),ia.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ia),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ia)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ug extends Ig{constructor(){super(new tf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class E1 extends af{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(He.DEFAULT_UP),this.updateMatrix(),this.target=new He,this.shadow=new Ug}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yl=new le;class b1{constructor(t,e,i=0,r=1/0){this.ray=new qu(t,e),this.near=i,this.far=r,this.camera=null,this.layers=new zc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Yl.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Yl),this}intersectObject(t,e=!0,i=[]){return vc(t,this,i,e),i.sort($l),i}intersectObjects(t,e=!0,i=[]){for(let r=0,s=t.length;r<s;r++)vc(t[r],this,i,e);return i.sort($l),i}}function $l(n,t){return n.distance-t.distance}function vc(n,t,e,i){let r=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)vc(s[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);const{min:ra,max:dr,abs:Ng,sqrt:xc,acos:Fg,cos:Og,sin:Bg,PI:zg,floor:Kl}=Math,sa=n=>n<0?0:n>1?1:n*n*(3-2*n),oa=(n,t,e)=>n+(t-n)*e,xs=54,pr=xs,aa=4,Js=154,Jr=4;function go(n,t){const e=((1-t)/(1+t))**2,i=n/(zg*(1+t)*(1+3*e/(10+xc(4-3*e))));return[i,i*t]}function kg(n,t,e){const i=dr(.67,ra(1.63,n/18)),r=1+(i-1)*.52,s=9.2*r,a=11.5*r,o=[[54,0,-.9,n,t],[56,n*.07,-1.01,n*.945,t*.995],[59,n*.21,-.86,n*.815,t*.968],[62,n*.345,-.63,n*.671,t*.91],[64,n*.429,-.31,n*.562,t*.828],[66,n*.515,.02,n*.46,t*.755],[69,n*.551,.31,n*.452,t*.717],[75,n*.546,.57,n*.43,t*.677],[84,oa(s,n*.515,.55),.92,7.05*(i*.78+.22),8.14*(i*.79+.21)],[94,s+.33,1.53,5.59*r,6.27*r],[101,s,1.98,5.27*r,5.78*r],[105,s+.04,1.56,5.06*r,5.67*r],[112,s+.21,-.03,5.39*r,6.19*r],[117,s+.52,-.86,5.35*r,6.05*r],[124,s+1.2,-.96,4.41*r,5.05*r],[131,a-.41,-.88,3.37*r,3.96*r],[136,a,-.69,3.13*r,3.84*r],[139,a+.06,-.56,3.55*r,4.07*r],[142,a+.07,-.26,3.38*r,4.45*r],[144,a+.34,.66,3.63*r,5.52*r],[146,a+.71,2.08,4.14*r,7.33*r],[148,a+1.3,5.74,4.48*r,11.12*r],[149.4,a+1.51,7.09,4.69*r,12.41*r],[151.2,a+1.57,7.21,4.66*r,12.54*r],[152.5,a+1.56,7.22,4.41*r,12.03*r],[153.1,a+1.47,7.08,3.78*r,11.22*r],[154,a+1.47,7.08,3.72*r,11.19*r]],c=new Float32Array((1+(Js-pr)*aa)*Jr);e(c,o,0,Jr,pr,Js);const l=(m,_)=>oa(c[m],c[m+Jr],_);function u(m){const _=(dr(pr,ra(m,Js-.001))-pr)*aa,g=Kl(_),p=_-g,d=g*Jr;return[l(d,p),l(d+1,p),l(d+2,p),l(d+3,p)]}function h(m,_,g,p){const d=-m[_+1];if(d>=Js||d<pr)return!1;const x=(d-pr)*aa,S=Kl(x),M=x-S,T=S*Jr,C=l(T,M),R=l(T+1,M),E=Ng(m[_]),y=m[_]<0?-1:1,v=l(T+2,M)+p,b=l(T+3,M)+p;if(E>C+v)return!1;const P=(E-C)/v,A=(m[_+2]-R)/b,D=P*P+A*A;if(D>=.99999)return!1;const L=1/xc(dr(D,1e-12));if(D<1e-10)m[_+2]=R+b;else if(C+P*v*L<0){const U=b*xc(dr(0,1-((E-C)/v)**2));m[_+2]=R+(A<0?-1:1)*U}else m[_]=y*(C+P*v*L),m[_+2]=R+A*b*L;return!0}function f(m){const _=[];for(let g=0;g<o.length-1;g++){const p=o[g][0],d=o[g+1][0],x=Math.ceil((d-p)/(p<71?.75:2.1));for(let S=0;S<x;S++)_.push(oa(p,d,S/x))}_.push(153.1);for(const g of[-1,1])m.loft(_,32,(p,d)=>{const[x,S,M,T]=u(p),C=Fg(-ra(1,x/M)),R=(d*2-1)*C,E=Og(R),y=Bg(R),v=1-.08*dr(0,-E)*sa((p-143)/4),b=dr(0,x+M*E*v),P=(1-.27*(1-sa(b/7)))*(1-.11*sa((p-149)/4));return[b,-p,S-T*y,P]},g,!1)}return{leg:u,project:h,build:f}}const{abs:gs,min:cf,max:un,cos:Rn,sin:zn,PI:Ai,sqrt:Si}=Math,Qn=(n,t,e)=>cf(e,un(t,n)),jn=(n,t,e)=>n+(t-n)*e,me=n=>{const t=Qn(n,0,1);return t*t*(3-2*t)},Jn=4,Hi=-32,ca=155,_i=8,Ue=(n,t,e)=>n[t]+e*(n[t+_i]-n[t]);function la(n,t,e,i=8,r=-32,s=155){for(let a=1;a<t[0].length;a++){const o=t.slice(1).map((u,h)=>(u[a]-t[h][a])/(u[0]-t[h][0])),c=t.map((u,h)=>{if(h===0)return o[0];if(h===t.length-1)return o[h-1];const f=o[h-1],m=o[h];return f*m<=0?0:2*f*m/(f+m)});let l=0;for(let u=0;u<=(s-r)*Jn;u++){const h=u/Jn+r;for(;l<t.length-2&&t[l+1][0]<h;)l++;const f=t[l],m=t[l+1],_=m[0]-f[0],g=Qn((h-f[0])/_,0,1),p=1-g;n[u*i+e+a-1]=f[a]*(1+2*g)*p*p+m[a]*(1+2*p)*g*g+_*g*p*(p*c[l]-g*c[l+1])}}}function Hg(n){const t=.687+(n-100)*.00135,e=((1-t)/(1+t))**2,i=n/(Ai*(1+t)*(1+3*e/(10+Si(4-3*e))));return[i,i*t]}function lf(n){return(1+me((n-65)/14))*Ai*.5}function uf(n){return 1.8*me((n-79)/30)}function Dr(n,t){return .29*me((n-61)/8)*(t-6.25)}function ff(n,t,e,i){const r=Number.isFinite(n)?Qn(n,66,165):100,[s,a]=Hg(r),o=r/100,c=20.5+(r-100)*.175,l=1+.065*(o-1),u=1+.32*(o-1),h=1+.49*(o-1),f=1+.23*(o-1),m=i==="pants",_=Qn(t||r*.825,48,182),g=Qn(e||r+1,60,200),[p,d]=m?go(g,.763):[18.35+(o-1)*13.1,13.66+(o-1)*11.3],[x,S]=m?go(_,.727):[15.4+(o-1)*(o>1?18.75:11.9),10.9+(o-1)*(o>1?15.3:8.9)],M=m?kg(p,d,la):null,T=new Float32Array((1+(ca-Hi)*Jn)*_i),R=[...[[-31,.035,.04,0],[-30.75,1.94,2.36,0],[-30,3.95,4.78,.08],[-28.5,5.82,7.16,.13],[-26.4,7.02,8.78,.12],[-24.1,7.65,9.6,.12],[-21.2,7.85,9.92,.19],[-18.6,7.74,9.92,.41],[-16.4,7.44,9.77,.7],[-14.2,7.03,9.26,1.03],[-12,6.45,8.78,1.41],[-10.6,6.02,8.39,1.65],[-9.65,5.78,8.03,1.74],[-8.95,5.64,7.59,1.61],[-8.2,5.55,6.98,1.12]].map(([U,F,B,X])=>[U,F*l,B*l,X]),[-7,5.51*u,6.23*u,.26],[-5.35,5.49*u,5.77*u,-.36],[-2.5,5.7*u,5.86*u,-.48],[-.6,6.18*u,6.17*u,-.22],[0,6.7*u,6.46*u,-.2],[.75,9.56*u,6.88*u,-.25],[2.2,c*.79,7.75*u,-.51],[3.8,c*.94,7.93*u+.098*a,-.65],[6,c*.975,6.3*u+.31*a,-.68],[11,jn(c*.93,s,.42),a*.93,-.31],[19,s,a,.54],[23,s*.995,a*.99,.71],[31,jn(s,x,.47),jn(a,S,.63),.44],[38,jn(s,x,.87),jn(a,S,.94),.21],[42,x,S,.02],[44.5,x+.26,S+.35,-.1],[45,x+.58,S+.67,-.14],[48,x+.87,S+.91,-.32],[52,jn(x+.8,p,.46),jn(S+.85,d,.43),-.52],[61,p,d,-.9],[66,p+.47,d-.05,-.94],[72,p+.9,d*.945,-.7],[79,p+1.15,d*.827,-.03],[88,p+1.38,d*.76,.59],[102,p+1.07,d*.687,1.47],[113,p+.48,d*.633,1.65],[120,p+.56,d*.644,1.04],[130,p+.71,d*.642,-.03],[140,p+.59,d*.617,-.63],[148,p+.62,d*.62,-.64],[155,p+.68,d*.65,-.25]];if(m)for(const U of R)U[0]===52?U[0]=50.8:U[0]>=61&&(U[0]-=61-xs);la(T,R,0);for(let U=(65-Hi)*Jn;U<T.length/_i;U++){const F=U/Jn+Hi,B=U*_i;T[B+7]=T[B]-(T[B]-uf(F))/(1-Rn(lf(F)))}const E=c+8.5*h,y=E+6*f,v=m?un(0,p+7.2-y):0,b=y+v,P=[[1.75,.778*c,-.21,0,0],[2.5,.855*c,-.2,2.75*h,3.6*h],[3.75,.946*c,-.12,4.97*h,5.18*h],[5,c,0,5.68*h,5.96*h],[9.5,c+1.31*h,.12,5.96*h,6.12*h],[14,c+2.64*h,.23,5.72*h,5.91*h],[19,c+3.92*h,.11,5.39*h,5.63*h],[24,c+5.3*h,-.5,5.23*h,5.53*h],[30,c+6.96*h,-.87,4.76*h,4.91*h],[36,E,-1,4.34*h,4.5*h],[40,E+1.17*f,-.73,4.47*h,4.72*h],[44,E+2.28*f,.03,4.35*h,4.53*h],[50,E+3.7*f,1.67,3.81*h,3.96*h],[57,b-1*f,3.68,3.01*f,3.38*f],[62,b,5,2.66*f,3.24*f],[64,b+.19,5.47,2.48*f,3.62*f],[68,b+.25,6.14,2.24*f,4.13*f],[71,b,6.4,1.96*f,4*f],[73,b-.42,6.47,1.68*f,3.53*f],[76,b-1.71*f,6.68,1.88*f,3.92*f],[77,b-2.27*f,6.72,1.78*f,3.86*f],[79,b-2.81*f,7.19,1.17*f,3.06*f],[79.75,b-2.95*f,7.46,.97*f,2.53*f],[80.75,b-3*f,7.46,0,0]];if(v)for(const U of P)U[0]<57&&(U[1]+=v*me((U[0]-12)/45));la(T,P,3);function A(U){const F=Qn(-U,-31,ca-.01),B=(F-Hi)*Jn,X=Math.floor(B)*_i,Y=B-Math.floor(B);return[Ue(T,X,Y),Ue(T,X+1,Y),Ue(T,X+2,Y)]}function D(U,F=1){const B=5+Qn(U,0,1)*57,X=(B-Hi)*Jn,Y=Math.floor(X)*_i+3,G=X-Math.floor(X);return[F*Ue(T,Y,G),-B,Ue(T,Y+1,G),Ue(T,Y+3,G)]}function L(U,F,B=0,X=.35){const Y=-U[F+1],G=M&&Y>=xs,ot=G&&M.project(U,F,B,X);if(G&&Y>=80.75)return ot;if(Y<-31||Y>=ca||!Number.isFinite(Y))return!1;const st=(Y-Hi)*Jn,V=Math.floor(st),q=st-V,Q=V*_i;let O=U[F],H=U[F+2];const K=O<0?-1:O>0?1:B===-1?-1:1,et=Ue(T,Q+7,q),ft=m?0:me((Y-42)/1.5)*(.36+.12*me((49.5-Y)/1.5)),vt=Ue(T,Q,q)+X+ft-et,ht=Ue(T,Q+2,q),z=Ue(T,Q+1,q)+X+ft,Dt=un(0,gs(O)-et)/vt,Pt=(H-ht)/z;let It=!!ot;if(!G&&Dt*Dt+Pt*Pt<.99998){const pt=Si(Dt*Dt+Pt*Pt);pt<1e-6?H=ht+z:(Dt>0&&(O=K*(et+Dt*vt/pt)),H=ht+(H-ht)/pt),It=!0}if(Y>1.75&&Y<80.75){const pt=me((Y-63)/5)*me((75.5-Y)/2)*f,bt=K*(Ue(T,Q+3,q)-pt*1.01),Mt=Ue(T,Q+4,q)+pt*.94;if(gs(O-bt)<8.5*h+X){const N=me((Y-72)/3)*me((80.75-Y)/1.75)*f,w=Ue(T,Q+5,q)+X+pt*1.47+N*.28,k=Ue(T,Q+6,q)+X+pt*1.86+N*.54,Z=(O+K*Dr(Y,H)-bt)/w,nt=(H-Mt)/k,j=Z*Z+nt*nt;if(j<.99998){if(j<1e-12)H=Mt+k,O=bt-K*Dr(Y,H);else{const _t=1/Si(j);H=Mt+nt*k*_t,O=bt+Z*w*_t-K*Dr(Y,H)}It=!0;const gt=(un(0,gs(O)-et)/vt)**2;if(!G&&gt<1&&gt+((H-ht)/z)**2<.99998){const _t=k*Si(un(0,1-((O-bt)/w)**2)),St=z*Si(1-gt),at=un(Mt+_t,ht+St),$=cf(Mt-_t,ht-St);H=at-H<H-$?at:$}}}}return It?(U[F]=O,U[F+2]=H,!0):!1}return{profile:{chest:r,shoulder:c,arm:D,section:A,project:L,waist:_,hip:g,leg:M==null?void 0:M.leg},body:R,arms:P,data:T,wrist:b,wristSize:f,lower:M}}function Vg(n=100,t,e,i){return ff(n,t,e,i).profile}function hf(){const n=[],t=[],e=[];function i(a,o,c,l){n.push(a,o,c),t.push(l,l,l)}function r(a,o,c,l=1,u=!0){const h=n.length/3,f=u?o:o+1,m=l>0?(_,g,p)=>e.push(_,g,p):(_,g,p)=>e.push(_,p,g);for(let _=0;_<a.length;_++){const g=h+_*f;for(let p=0;p<f;p++){const[d,x,S,M=1]=c(a[_],p/o);if(i(l*d,x,S,M),!_||p>=o)continue;const T=g+p,C=g+(p+1)%f;m(T-f,T,C-f),m(C-f,T,C)}}for(const _ of[!0,!1]){const g=_?h:h+f*(a.length-1);let p=0,d=0,x=0;for(let M=0;M<f;M++){const T=(g+M)*3;p+=n[T],d+=n[T+1],x+=n[T+2]}const S=n.length/3;i(p/f,d/f,x/f,t[g*3]);for(let M=0;M<o;M++){const T=g+M,C=g+(M+1)%f;_?m(S,T,C):m(S,C,T)}}}function s(a,o,c){const l=new In;l.setAttribute("position",new kn(n,3)),l.setAttribute("color",new kn(t,3)),l.setIndex(e),l.computeVertexNormals(),l.computeBoundingSphere();const u=new ms({color:o,roughness:c,metalness:0,vertexColors:!0}),h=new _n(l,u);return h.name=a,h.castShadow=!0,h.receiveShadow=!0,h}return{loft:r,mesh:s}}function ua(n,t=2){const e=[];for(let i=0;i<n.length-1;i++){const r=n[i][0],s=n[i+1][0],a=Math.max(1,Math.ceil((s-r)/t));for(let o=0;o<a;o++)e.push(jn(r,s,o/a))}return e.push(n.at(-1)[0]),e}function Gg(n,t,e,i){const r=[[-2.59,76.92,.72,.33],[-.95,79.12,.82,.16],[.79,79.94,.85,-.02],[2.51,79.34,.81,-.28]],s=[0,.09,.18,.34,.48,.63,.8,.91,.955,.98,.995,1];for(const[a,o,c,l]of r)n.loft(s,12,(u,h)=>{const f=h*2*Ai,m=jn(70.68,o,u),_=c*i*(1.21-.36*u+.037*Rn(u*Ai*4))*Si(un(.003,1-Qn((u-.887)/.113,0,1)**2)),g=.07-.56*u-(2.49+l)*u**1.75,d=6.37+i*a*(.92+.095*u)+.63*u-.22*u*u+Rn(f)*_;return[e+g*i+zn(f)*_*1.17-Dr(m,d),-m,d,.79+.21*me(u/.53)]},t);n.loft(s,14,(a,o)=>{const c=o*2*Ai,l=i*(1.48-.64*a)*(.55+.45*me(a/.26))*Si(un(.003,1-Qn((a-.878)/.122,0,1)**2)),u=e-i*(.18+2.28*zn(a*1.39)+.25*a),f=6.25+i*(1.35+3.42*zn(a*1.79))+l*Rn(c)*1.25,m=65.07+a*8.26;return[u+l*zn(c)-Dr(m,f),-m,f,.77+.23*me(a/.68)]},t)}function Wg({profile:n,body:t,arms:e,data:i,wrist:r,wristSize:s,lower:a}){const o=hf(),c=t.filter(([h])=>h<=(a?xs:48)),l=[...ua(c.filter(([h])=>h<=0),.56).slice(0,-1),...ua(c.filter(([h])=>h>=0),1.46)];o.loft(l,48,(h,f)=>{const[m,_,g]=n.section(-h),p=f*Ai*2,d=Rn(p),x=zn(p),S=me((h+18)/9)*me((-h-6)/2),M=me((h+27)/6)*me((-h-10)/6),T=m*x*(1-.245*S*d*d*un(0,d)),C=S*un(0,d)*x*x,R=g+_*d*(1+.048*M*x*x*un(0,d))-3.25*C,y=1-me((h+8.2)/2.6)*me((2.5-h)/3)*(.12+.16*un(0,d))-.08*me((h+2)/5);return[T,-h,R,y]});const u=ua(e.filter(([h])=>h<=73),2.08);u[0]=2,u.splice(-1,0,71.75,72.4,72.8);for(const h of[-1,1])o.loft(u,24,(f,m)=>{const _=(f-Hi)*Jn,g=Math.floor(_)*_i+3,p=_-Math.floor(_),d=Ue(i,g,p),x=Ue(i,g+1,p),S=Ue(i,g+2,p),M=Ue(i,g+3,p),T=m*2*Ai,C=Rn(T),R=zn(T),E=f>71?Si(un(.04,1-((f-71)/2.08)**2)):1,y=x+M*C*E;return[d+S*R*E-Dr(f,y),-f,y,.86+.14*me((f-62)/6)]},h),Gg(o,h,r,s);return a?(a.build(o),o.mesh("Full dress form",11315620,.68)):o.mesh("Ivory dress form",14802132,.64)}function Xg(n){const t=hf(),e=[44,44.23,44.55,45,46.5,47,47.21,47.46,48,50,52,54,56,59,61,63,65,67,68.5,70,72,74,76,77.5,78.5,79,79.5,80.5,82,84,87,91,95,99,102,106,110,114,117,120,123,127,132,137,141,143,145,147,148,148.45];for(const i of[-1,1])t.loft(e,48,(r,s)=>{const[a,o,c]=n.section(-r),l=me((r-65)/14),u=lf(r),h=uf(r),f=(a-h)/(1-Rn(u)),m=(2*s-1)*u,_=Rn(m),g=zn(m),p=me((r-47)/4)*me((148-r)/3),d=r<47.46?.31-.09*Rn((r-44)*1.89):0,x=(.137*zn(7*m+i*.19*zn(s*Ai)+r*.022)+.088*Rn(12*m-r*.065)+.068*Rn(16*m+zn(r*.16)))*p,S=Math.exp(-m*m*24),M=x*me((1-gs(2*s-1))/.2),T=a+f*(_-1)+_*(d+M),C=c-(o+d+M)*g,R=1-me((gs(T)-.2)/5),E=(1-.12*S-.27*R*l-.24*(r===47.46?1:0))*(.87+.13*me((r-59)/16));return[T,-r,C,E]},i,!1);return t.mesh("Charcoal trousers",4276552,.9)}function T1(n=100,t,e,i){const r=ff(n,t,e,i),s=new br;return s.name="Formline dress form",s.add(Wg(r)),r.lower||s.add(Xg(r.profile)),{group:s,profile:r.profile}}const Zl=[[["K-44",307,1.01,52.61,6.5,24.09,8.74],["K-30",389,1.13,56.66,6.5,19.55,47.79]],[["K-39",298,.95,48.21,8.4,23.94,23.53]],[["K-23",324,1.55,83.33,2,11.09,15.71]],[["K-25",397,1.64,84.61,2,17.08,1.57]],[["K-19",146,.51,40.1,8,24.9,25.54],["K-10",211,.52,40.15,7,26.66,30.95],["K-36",276,.67,52.92,7.29,21.08,30.64]],[["K-43",277,1.12,43.28,9.67,20.28,26.72]],[["W-18",255,.69,67.68,8,11.51,37.21]]],Fi=(n,t,e)=>Math.max(t,Math.min(e,n));function qg(n,t){const e=Zl[n]||Zl[0];let i=e[0],r=i;for(const o of e){if(r=o,o[1]>=t)break;i=o}t===r[1]&&(i=r);const s=i===r?0:(t-i[1])/(r[1]-i[1]),a=o=>i[o]+(r[o]-i[o])*s;return{ids:i===r?[i[0]]:[i[0],r[0]],gsm:a(1),mm:a(2),dc:a(3),folds:a(4),height:a(5),uneven:a(6)}}function Wr(n){const t=Fi(Number(n==null?void 0:n.weight)||360,125,600),e=qg(n==null?void 0:n.mat,t),i=Fi(t/e.gsm,.6,1.65),r=Math.sqrt((100-e.dc)/50),s=e.height/22,a=Fi((.72*r+.28*s)*i**-.32,.5,1.23),o=Fi((7.5/e.folds)**.6,.81,1.42),c=(n==null?void 0:n.mat)===5?(3.08/1.44*(1.31/1.09))**.3:1;return{compliance:Fi(r**2/Math.sqrt(i),.5,1.35),softness:a,spacing:o,grain:c,depth:Fi((.65*s+.35*r)*i**-.28,.49,1.3),skew:Fi(e.uneven/100,.05,.42),skin:(e.mm*i**.5-1)/20}}function jl(n,t,e,i){const{max:r,min:s}=Math,a=[];for(let o=0;o<t.length;o+=3){const c=t[o]*3,l=t[o+1]*3,u=t[o+2]*3;if(r(n[c+1],n[l+1],n[u+1])<-45)continue;const h=e*n[c+2],f=e*n[l+2],m=e*n[u+2];if(r(h,f,m)<2)continue;const _=n[c],g=n[l],p=n[u],d=n[c+1]-i*h,x=n[l+1]-i*f,S=n[u+1]-i*m,M=g-_,T=x-d,C=p-_,R=S-d,E=M*R-T*C;Math.abs(E)<1e-6||a.push({ax:_,ay:d,az:h,dz:f-h,ez:m-h,u:M/E,v:T/E,w:C/E,h:R/E,left:s(_,g,p),right:r(_,g,p),lo:s(d,x,S),hi:r(d,x,S)})}return(o,c,l)=>{const u=c-e*l*i;let h=0;for(const f of a){if(o<f.left||o>f.right||u<f.lo||u>f.hi)continue;const m=o-f.ax,_=u-f.ay,g=m*f.h-_*f.w,p=_*f.u-m*f.v;g>=-1e-6&&p>=-1e-6&&g+p<=1.000001&&(h=r(h,f.az+g*f.dz+p*f.ez))}return h?r(0,e*l-h):0}}function Yg({d:n,m:t,profile:e,xyz:i,tri:r,xyzAt:s,paths:a,torso:o,point:c,grid:l,neckX:u,neckZ:h,chestZ:f}){const{min:m,max:_,PI:g,sin:p,cos:d}=Math,x=o[0].length,S=[],M=q=>m(1,_(0,q)),T=q=>(q=M(q),q*q*(3-2*q)),C=[.46,.55,.72,1,.98,.92,.81,.96,1,.91,.8,.67,.51,.48],R=q=>Math.exp(-q*q),E=2.95,y=.29,v=jl(i,r,1,E),b=jl(i,r,-1,y),P=Wr(n),A=m(1.11,_(.85,1+(P.softness-1)*.62)),D=[0,0,0,0,.12,1.32,2.58,3.95,4.18,3.1,3.1,3.55,3.11,0],U=1-T((t.hood-40)/10)*T((t.chest-e.chest-38)/26),F=1-T((t.chest-e.chest-38)/26),B=T((t.hood*.628-.46*t.length)/13)*T((t.hem-t.chest-28)/45),X=T((33-t.hood)/11),Y=t.chest-e.chest,G=F*T((Y-13)/10)*(1-T((e.chest-109)/18)),ot=F*(1-.42*T((4-Y)/21))*(1-.55*X)*(1-.4*T((e.chest-119)/25)),st=_(f,e.section(-19)[1]+1),V=(1-X)*(1-T((e.chest-114)/25));for(let q=0;q<x;q++){const Q=q*2*g/x-g,O=p(Q),H=d(Q),K=o[0][(x-q)%x],[et,ft,vt]=s(K),ht=T((.93-Math.abs(H))/.64),z=_(0,-H),Dt=T((H-.48)/.52),Pt=T((H-.27)/.53),It=T((.36-H)/.78),pt=z**2,bt=T((.76-Math.abs(H))/.56),Mt=_(4.3,5.65+(-.4+1.2*It)*ht+.08*(t.hood-38)-1.65*z**6+.23*p(3*Q)),N=U*A*T((H+.5)/1.09),w=1+U*(.054*O-.53*O*O),k=t.hood*.628*Dt*w*(1-.36*B),Z=5.4+.045*(t.hood-38)+X*.82+z*1.15+(st-h+2.8)*Pt,j=2.32*(Dt*Dt),gt=p(6*Q+.5)*.22,_t=[[0,0],[.34,Mt*.58],[.74,Mt*.88],[1.42,Mt],[2.36,Mt-.28],[Z*.57,Mt*.78+gt-.12*k],[Z*.79,Mt*.59+gt-.24*k],[Z*.94,Mt*.33-.43*k+gt],[Z-.38*j,Mt*.07-.74*k],[Z-.35-j,-.55-k],[Z-1.65-j,-.74-k],[Z-2.58-.61*j,-.4-k*.56],[m(Z-3.1,Z*.68),.84-.19*k],[m(Z-3.45,1.46+1.23*z),.82]];S.push(_t.map(([St,at],$)=>{if($===0)return K;const Et=(1.1+(.6+1.3*It)*ht)*T(($-3)/5)*T((14-$)/2),Ct=T(($-1)/3)*T((14-$)/3)*N*(.65+(1.23*Dt+1.18*ht)*T((8-$)/3)),mt=U*Dt*m(.97,A)*D[$],xt=T((-at-8)/11),Rt=U*Dt*A*T(($-3)/3)*T((13-$)/4)*(1-.77*xt),Tt=9*Q-.126*at-.36,W=1.01*d(Tt)+.38*d(14*Q+.071*at-.82),At=.126*Pt*T(($-3)/3)+.19*Dt*T(($-6)/3),rt=T(($-1)/7)*T((14-$)/5),it=pt*(O+.18-.32*rt),dt=pt*Math.exp(-2.8*Math.abs(it)),wt=T($/2.6)*T((14-$)/2.2),Ut=V*T((11-$)/3),Kt=z**6*Ut*T(($-2)/2),re=Kt*R(11.2*it),Yt=Kt*R(7*(it+.15)),de=Ut*pt*T($/3)*T((9-$)/3),te=R(($-3.5)/2.52)*(1.35*R((O+.38)/.36)+1.81*R((O-.52)/.41)),Se=R(($-5.8+.93*O)/1),Ne=R((Math.abs(O)-.259)/.14)*R(($-7)/1.15),ye=St+Ut*wt*(2.35*dt+1.1*z**5)*T((10-$)/6)+.37*Yt-.37*re+de*(.54*te-.31*Se-.18*Ne),Fe=et+O*ye*(1-U*At*T((13-$)/2)),nn=4*_(0,P.skin)*z*T(($-9)/3),De=T((14-$)/3)*(1-T(z/.55)+T((z-.88)/.09)),Oe=V*_(De,T((11-$)/3)),hn=.42*m(1,e.chest/90)*V*V*T((z-.46)/.21)*T((.88-z)/.13)*T(($-9)/2)*T((13-$)/2),Ze=Oe*((at+Et+.45*T(($-1)/2))*(.47*dt+.21*bt)+.1*dt*St+.66*wt*T((.2-Math.abs(H))/.21)),Le=ft+at+Et+nn+.45*T(($-1)/2)-.2*p($*.45)*Dt-Ct+.86*X*z*T(($-3)/4)*T((14-$)/2)-Ze+hn+.28*Yt-.27*re+de*(te-.23*Se),Ve=vt-H*ye+mt+Rt*W,vn=F*T((z-.84)/.12)*z**2*V*T(($-2)/5)*T((13-$)/3)*.84,Be=vn?vn*m(1.24,_(0,v(Fe,Le,Ve)-.17))*(1+.22*G*R(($-9.1)/1.74)):0,je=ot*T((H-.61)/.34)*T((6-Le)/10),I=R(($-6.7+2.1*O)/1.07)*R((O-.3)/.42)+.87*R(($-7.1-3.1*O)/1.2)*R((O+.46)/.35),J=.39-.53*G*T((H-.91)/.08)*R(($-10)/1.6)+.69*T(($-10)/2)+.48*T((19-t.chest+e.chest)/13)+.41*T((10-$)/3)+.59*I,ct=je?je*(.66+.29*T((H-.876)/.106))*U*(1-.51*T((t.hood-39)/12))*_(0,b(Fe,Le,Ve)-J):0,lt=C[$]*(1-.48*re-.22*de*Ne+.08*I);return c(Fe,Le-E*Be-y*ct,Ve-Be+ct,$===1||$>=12?.91:$<4?.54:.27,2,lt)}))}return S.push(S[0]),l(S,2,()=>"hood"),a.push({ids:S.slice(0,-1).map(q=>q[3]),type:"edge",closed:!0},{ids:S[x/2],type:"seam",closed:!0}),S}const{PI:Zn,cos:En,sin:se,abs:an,max:Jt,min:Ee,hypot:Jl,pow:Qr}=Math,ts=Zn*2,_e=(n,t,e)=>n+(t-n)*e,xr=n=>Ee(1,Jt(n,0)),Vt=n=>(n=xr(n),n*n*(3-2*n)),mr=(n,t)=>Array.from({length:n},(e,i)=>t(i)),Qs=48,es=32,Nn=n=>(1-n*n)*Math.exp(-.5*n*n),df=n=>n.kind==="hoodie"&&n.mat===0?Vt(((n.weight||360)-280)/115):0,Ql=[[2.69,-.31],[1.96,-2.02],[2.26,.76],[1.43,0],[1.1,0],[.84,0],[.65,0]];function $g(n,t){const e=n.dims,i=n.kind==="tee",r=i||n.kind==="sweater",s=i?2:e.band,a=[],o=[],c=[],l=[],u=[],h=[],f=[],m=[],_=[];function g(k,Z,nt,j,gt,_t=1,St=0){const at=o.length;return a.push(k,Z,nt),o.push(j),c.push(gt),f.push(_t),m.push(St),at}const p=k=>a.slice(k*3,k*3+3),d=(k,Z,nt)=>{var gt,_t,St;const j=k[0].length;for(let at=0;at<k.length;at++)for(let $=0;$<j;$++){const Et=k[at][$],yt=($+1)%j,Ct=($+2)%j;if(Et<0)continue;const mt=k[at][yt],xt=(gt=k[at+1])==null?void 0:gt[$],Rt=(_t=k[at+1])==null?void 0:_t[yt];if(mt>=0&&!(Z===2?at===k.length-1:at===0&&Z)&&l.push([Et,mt,"stretch"]),xt>=0&&l.push([Et,xt,"stretch"]),mt>=0&&xt>=0&&Rt>=0){l.push([Et,Rt,"shear"],[mt,xt,"shear"]),Z===-1?u.push(Et,mt,xt,mt,Rt,xt):!Z&&at===O-1&&$%24>=8&&$%24<12?u.push(Et,xt,Rt,Et,Rt,mt):u.push(Et,xt,mt,mt,xt,Rt);const Tt=nt(at,$);h.push(Tt,Tt)}mt>=0&&k[at][Ct]>=0&&l.push([Et,k[at][Ct],"bend"]),xt>=0&&((St=k[at+2])==null?void 0:St[$])>=0&&l.push([Et,k[at+2][$],"bend"])}},x=e.chest-t.chest,S=xr((x+4)/31),M=i?Ee(e.chest,e.hem)-t.chest:x,T=S*(1-Vt((M-(i?35:28))/22)),C=Wr(n),R=C.softness,E=df(n),y=Vt((M+3)/23)*Vt((e.length-s-42)/18)*(1-Vt((an(e.chest-e.hem)-15)/57)),v=E*y,b=v*Vt((e.hem-t.chest)/19),P=R*y,A=i?0:R*(.33+.67*y)*Vt((e.length-e.band-32)/27),D=Jt(13.9,e.chest*.133,t.section(-19)[1]+1.68),L=Jt(t.shoulder+2.6,Ee(e.shoulder*.5,t.shoulder+10)),U=Jt(0,e.shoulder*.5-L),F=3.9+Jt(-1.5,(e.shoulder*.5-t.shoulder-4)*.38)+.22*U,B=Jt(F+8,24.4,Ee(e.length*.43,24+(e.chest-120)*.106,i?F+e.sleeve*.82:1/0)),X=Jt(t.arm(.17,1)[3]+.7,Ee(D*.72,14.2)),Y=t.arm(xr((B-5)/57),1),G=Y[0]-Y[3]-.88,ot=k=>{const Z=t.arm(xr((-k-5)/57),1);return Z[0]-Z[3]-.95-1.6*Vt((-k-25)/12)},st=i?e.band:2.45,V=r?Jt(7.2,.5*e.neck)+st*.72:Jt(8.75,t.section(0)[0]+1.25),q=r?Jt(8,.43*e.neck)+st*.57:Jt(8.4,t.section(0)[1]+1.1);function Q(k){const[Z,nt,j]=t.section(k[1]-.38),gt=Jl(k[0]/(Z+.61),(k[2]-j)/(nt+.61));return gt<1&&(k[0]/=gt,k[2]=j+(k[2]-j)/gt),k}const O=4,H=10,K=26,et=29;function ft(k,Z){const nt=En(k),j=se(k),gt=_e(G,L,(nt+1)*.5)-j*j*2.35;return[Z*gt,_e(-B,-F,(nt+1)*.5),-X*j+.15]}const vt=i?Vt((x-7)/5):0,ht=Vt((x+7)/13)*(1-Vt((x-25)/23)),z=i?_e(.68,.16,vt):.77,Dt=i?_e(1.39,1.06,vt):2.25,Pt=9*2.54,pt=Vt((e.length-s-B-14)/21)*ht*(i?.62:r?1.68:2.05+1.36*Vt(x/Pt)),bt=mr(et+1,k=>mr(Qs,Z=>{const nt=ts*Z/Qs,j=se(nt),gt=En(nt),_t=Z<=24?Z-12:36-Z,St=an(_t),at=Z<=24?1:-1;if(k>O&&k<H&&St<5)return-1;const $=r?.37-5.95*Jt(0,gt)**1.5-1.7*Ee(0,gt)**2:1.15-Jt(0,gt)*6.1+Ee(gt,0)*.22,Et=[j*V,$,gt*q-.15];r&&Q(Et);let yt,Ct=.01,mt=1,xt=0;function Rt(Tt){const W=(Tt-O)/(H-O);if(St<=5){const Ut=St===5?Math.sign(_t)*(5+Tt-O):Tt===O?_t:_t>=0?16-_t:-16-_t;return ft(Ut*ts/es,at)}const[At,rt,it]=ft(Math.sign(_t)*(5+Tt-O)*ts/es,at),dt=(12-St)/7,wt=D*(.84+.16*Vt(W))+.4;return[At*se(dt*1.11)/se(1.11),_e(_e(-10.4,-B,W),rt,dt*dt),_e(gt>0?wt:-wt+.9,it,dt*dt)]}if(k<=O){const Tt=k/O,W=Rt(O);if(yt=Et.map((At,rt)=>_e(At,W[rt],Tt)),yt[1]+=se(Tt*Zn)*(r?.79+.23*an(j):1.25+an(j)*.6),yt[2]+=se(Tt*Zn)*gt*2,k>0){const At=rt=>{const it=an(rt[0])/t.shoulder;return .89-1.8*Jt(0,it-.48)-.087*rt[2]**2-12*Jt(0,it-1.09)};yt[1]=Jt(yt[1],At(yt)),!r&&k===O-1&&gt<0&&St>=5&&(yt[1]=Jt(yt[1],At(W)+1.56))}Ct=k===0?1:k===1?.58:k===2?.24:k===3?.14:.07,mt=.76+.24*Tt}else if(k<=H)yt=Rt(k),Ct=.035,mt=1-.21*Qr(an(j),5);else{const Tt=Ee(1,(k-H)/(K-H)),W=Jt(0,(k-K)/(et-K)),At=_e(e.chest,e.hem,Vt((Tt-.1)/.86)),rt=1-.026*se(Tt*Zn)+.007*se(Tt*Zn*3),it=_e(Vt((Tt-.77+W*.13)/.31),Vt((Tt-.792+W*.105)/.252),v),dt=i?rt:rt*(1-(.128+.025*b)*it),wt=At*.182*dt,Ut=At*.133*dt,re=(.17+.95*S)*R*(.44*se(5*nt+1.2*Tt)+.31*En(7*nt-.5+2.5*Tt)+.14*se(9*nt+3.3*Tt)),Yt=.38*se(nt*3+Tt*10+.76*se(nt*3))+.29*se(nt*2-Tt*14),de=i?.18:.76,te=(Tt+.61*an(j)-.72+.024*j)*7.4,Se=T*R*j*j*(1-te*te)*Math.exp(-.61*te*te),Ne=j+(.044+.14*C.skew)*se(4.4*Tt+gt)+.032*gt,ye=P*Vt((Tt-.03)/.56)*(.89*Nn((Ne-.58+.13*Tt)/(.203*C.spacing))+1.07*Nn((Ne+.41+.22*Tt)/(.218*C.spacing))-.38*Nn((Ne-.05)/.19)),Fe=Tt-.84+.086*j+.113*j*j+.044*gt,nn=A*(.65+.38*j*j)*Nn(Fe/(.113*Jt(1,C.spacing))),De=1-de*Vt((Tt-.82+W*.08)/.23),Oe=1-v*(.56*j**4+.32*gt**8*Vt((Tt-.57)/.26)),hn=v&&v*gt*gt*(.15*Nn((Tt-.85-.11*j-.031*gt)/.135)-.39*Nn((Ne+.37+.15*(Tt-.5))/.165)*Vt(Tt/.58)),Le=(b&&b*Vt((Tt-.54)/.32)*(1-Vt((Tt-.91)/.09))*(.43*se(9*nt-2.9*Tt+.81*En(3*nt))+.16*se(14*nt+5.1*Tt)))+(re*(1.05-.25*Tt-y*(.34-.03*Tt))+Yt*(.24+.72*Tt*Tt-y*(.07+.17*Tt*Tt))*R+(.74+.38*y)*Se+ye*(.67+.33*gt*gt)+nn+hn)*De*Oe,Ve=_e(-B,-e.length+s+pt,Tt)-W*s,Be=(b&&b*Vt((Tt-.55)/.4)*(.58*se(5*nt-.39)+.35*En(3*nt+1.8*Tt))*(1-.69*W))+(.15*En(2*nt)+.42*se(3*nt+.8)+.23*se(6*nt+Tt*4))*(1-.63*W)+(.51-1.02*gt*gt+.26*j)*Tt*(i?P:.84*A),[je,I]=t.section(Ve),J=Ee(Jt(je+.37,wt+Le),ot(Ve)+.13*Le),ct=Jt(0,wt+Le-J),lt=[J*j,Ve+Be,.32+(Jt(I+.37,Ut+Le)+ct*(.18+.2*se(nt*2)**2))*gt],tt=Rt(H);yt=lt.map((Lt,Nt)=>_e(tt[Nt],Lt,Nt===1?Ee(1,Tt*5):Vt(Tt*4.5))),Ct=.009+W*.026,mt=1-.17*Qr(an(j),4)*(1-Tt)+.02*En(4*nt),k>=K&&(mt=k===K?i?.87:.7:i?.97:.87,xt=i?0:1)}if(k>O&&k<22&&ht>0){const[Tt,W,At]=t.section(yt[1]),rt=W*Math.sqrt(Jt(0,1-(yt[0]/(Tt+.54))**2))+.56,it=Jt(0,Math.sign(gt)*(yt[2]-At)-rt),dt=Vt((k-O)/5)*Vt((St-5+Jt(0,k-H))/2),wt=(gt>0?z:Dt)*ht;yt[2]-=gt*dt*Vt((22-k)/7)*Ee(wt,it*(i?.72:.83))}return g(...yt,Ct,0,mt,xt)}));d(bt,0,(k,Z)=>k<4?"shoulder":k<13?"chest":k>=K&&!i?"band":k>=K-3?"hem":"length"),_.push({ids:bt[K],type:i?"seam":"rib",closed:!0},{ids:bt[et],type:"edge",closed:!0});const Mt=[];for(const k of[-1,1]){const Z=mr(es,mt=>{const xt=mt-5;let Rt,Tt;return xt<=5?(Rt=O,Tt=xt):xt<=11?(Rt=O+(xt-5),Tt=5):xt<=21?(Rt=H,Tt=16-xt):(Rt=H-(xt-21),Tt=-5),bt[Rt][k===1?12+Tt:36-Tt]}),nt=i?9:18,j=i?11:21,gt=[Z],_t=Jt(0,Ee(8,F+e.sleeve-64.7)),St=F+e.sleeve-(i?1.11:3.2)-.62*_t,at=Jt(i?4.45:.82,B+s+(i?6:12)-St),$=Jt(1,Ee(2.55,(St-s-F-12)/Jt(1,B-F-at))),Et=Jt(6.4,Ee(10.8,e.chest*.036+3.7)),yt=E*Vt((x-2)/21)*Vt((e.sleeve-s-27)/21),Ct=yt*Vt((F+e.sleeve-51)/13)*(1-Vt((e.cuff-11)/6));for(let mt=1;mt<=j;mt++){const xt=Ee(1,mt/nt),Rt=Jt(0,(mt-nt)/(j-nt)),Tt=yt*Vt((xt+.04)/.22)*(1-Vt((xt-.825)/.193)),W=_e(Vt((mt-nt+2.7)/4.1),Vt((mt-nt+1.87)/2.42),Ct),At=Ct*Vt((xt-.905)/.095)*(1-.45*Rt)*.22;gt.push(mr(es,rt=>{const it=(rt-5)*ts/es,dt=En(it),wt=se(it),Ut=p(Z[rt]),Kt=i?_e(Ut[1],-St+s-(1-dt)*.5*at,xt)-s*Rt:_e(-F,-St+s,xt)-s*Rt-(1-dt)*_e((B-F)/2,at*.5,1-Qr(1-xt,$)),re=xr((-Kt-5)/57),[Yt,,de,te]=t.arm(re,k),Se=_e(Et,i?e.cuff/Zn+.37:e.cuff*.54+.8,Vt(xt*.96)),Ne=Vt((xt-.76)/.24),ye=Vt((-Kt-62)/6),Fe=i?Jt(te+.71,Se):_e(Jt(te+.85,Se),Jt(te+.55+ye*1.1,e.cuff/Zn+.43)+.06*(e.cuff-10),xr(W)),nn=(.28+.18*xt)*se((i?5:12)*xt+2*it+.45*se(2*it))+.13*se((i?7:16)*xt+3*it),De=(xt-.56+.059*dt+.038*wt)*8,Oe=.5-.5*wt,hn=i?0:.66*Oe*Nn((De+.34*k)/C.spacing),Ze=Vt((F+e.sleeve-50)/14),Le=(.59+.16*k*wt+.035*_t)*Ze*Nn((xt-.824+.076*dt-.046*wt-.024*k)/.105),Ve=i?.44*y*Vt((e.sleeve-13)/9)*wt*wt*Nn((dt-.26+.24*xt+.13*k)/.43):0,vn=R*((i?.32-.05*y:.88)*(.32*se(3*it+xt*4)+.23*En(5*it-3*xt)+nn)+Ve+(hn+Le)*Vt((dt+1)/.68)),Be=Fe+(vn*(1-Ne*(i?.55:.85))+.24*se(Zn*xt))*(1-Vt(Rt)),je=Vt((xt-.41)/.4),I=Vt((.28-dt)/1.22)*(1-je),J=_e(Be,Ee(Be,te+.55),I),ct=an(Yt)+.55+.36*(1-je)-ye*1.22,lt=(xt-.904+.088*dt+.023*wt+.018*k)/.085,tt=Ct&&Ct*(1-Vt((xt-.91)/.09))*Vt((dt+.44)/.88)*(.42+.31*R)*Nn(lt)*(1-.68*dt*dt),Lt=Ct&&Ct*Vt((xt-.65)/.22)*(1-Vt((xt-.912)/.088))*(.27*se(6*it-3*xt+.4*k)+.19*se(4*it+8*xt+.6*k)),Nt=(Lt-At)*dt+Tt*(.79+1.52*se(Zn*(xt+.08)))*(.5+.5*dt)**2+tt*dt,zt=Be+.5*I-.38*Tt+tt+Lt-At,Bt=Ct&&Ct*Vt((xt-.71)/.23)*(.36*se(2*it-.5*k)+.21*En(3*it+.76))*(1-.81*Rt),Wt=[k*(ct+J*dt+Nt-.38*Tt*dt**4*(Be-Fe)),Kt+Bt+(i?.11:.34)*se(3*it+xt*9)*(1-Rt),de-zt*wt+.16+ye*.95],Xt=1-Qr(1-Ee(1,xt*2.95),1.8),Ot=Wt.map((ze,ee)=>ee===1?_e(Ut[ee],ze,Ee(1,.58+Xt)):_e(Ut[ee],ze,i?Vt(xt*1.23):Xt)),Qt=ot(Ot[1])+1.28*Ee(1,mt/2)+.75*(1+dt),fe=Vt((.22-dt)/.61)*Ee(1,mt/1.4);Ot[0]=k*_e(an(Ot[0]),Jt(Qt,an(Ot[0])),fe);const pe=1-.17*Qr(Jt(0,-dt),2)*(1-xt*.5);return g(...Ot,.012+.045*Ne,k,pe*(mt===nt?i?.9:.69:mt>nt?i?.96:.86:1),mt>=nt&&!i?1:0)}))}for(let mt=1;mt<=9;mt++){const xt=k===1?12+mt-5:36-(mt-5),Rt=[...bt.slice(2,4).map(it=>it[xt]),...gt.slice(0,5).map(it=>it[mt])],Tt=Vt((5-an(mt-5))/4),W=Rt.map(p);for(let it=0;it<3;it++){const dt=W.map(Ut=>Ut.slice()),wt=(Ut,Kt)=>Jl(dt[Ut][0]-dt[Kt][0],dt[Ut][1]-dt[Kt][1],dt[Ut][2]-dt[Kt][2]);for(let Ut=1;Ut<Rt.length-1;Ut++){const Kt=wt(Ut,Ut-1),re=wt(Ut,Ut+1),Yt=Kt/Jt(.001,Kt+re),de=Tt*(Ut===2?.77:Ut<=3?.59:.31);for(let te=0;te<3;te++)W[Ut][te]=_e(dt[Ut][te],_e(dt[Ut-1][te],dt[Ut+1][te],Yt),de)}}const At=Vt((t.shoulder+8.6-an(W[2][0]))/3.5);W[1][0]+=k*Tt*(.19+At*1.26),W[1][1]+=.38*Tt,W[2][0]+=k*Tt*At*.75,W[2][1]-=Tt*At*.5;for(let it=3;it<=5;it++)W[it][0]+=k*Tt*(it===3?1.38:it===4?1.16:.63);const rt=E*Tt*Vt((L-t.shoulder-4)/4);if(rt)for(let it=0;it<Rt.length;it++)W[it][0]+=Ql[it][0]*rt*k,W[it][1]+=Ql[it][1]*rt;for(let it=0;it<Rt.length;it++)for(let dt=0;dt<3;dt++)a[3*Rt[it]+dt]=W[it][dt]}d(gt,k,mt=>mt>=nt?"cuff":"sleeve"),Mt.push(gt);for(const[mt,xt]of[[0,"seam"],[nt,i?"seam":"rib"],[j,"edge"]])_.push({ids:gt[mt],closed:!0,type:xt})}const N=[];if(r){const k=mr(3,Z=>mr(Qs,nt=>{const j=1-Z/3,[gt,_t,St]=p(bt[0][nt]),at=En(nt*ts/Qs),$=st*(.75-.5*Jt(0,at)),Et=gt*(1-j*st*.72/V),yt=St*(1-j*$/q),Ct=_t+j*st*(.14+.69*Jt(0,at)**1.25-.15*Ee(0,at));return g(...Q([Et,Ct,yt]),.81,0,Z===0?.93:Z===1?1:.91,1)}));N.push(...k,bt[0]),d(N,2,Z=>i&&Z>0?"band":"neck"),_.push({ids:N[0],type:"edge",closed:!0},{ids:bt[0],type:"rib",closed:!0})}const w=r?[]:Yg({d:n,m:e,profile:t,xyz:a,xyzAt:p,tri:u,paths:_,torso:bt,point:g,grid:d,neckX:V,neckZ:q,chestZ:D});return{rest:new Float32Array(a),pins:new Float32Array(o),regions:new Int8Array(c),links:l,tri:new Uint16Array(u),fields:h,tone:f,rib:m,torso:bt,sleeves:Mt,hood:w,paths:_,collar:N,kind:n.kind||"hoodie"}}const{sin:pi,cos:ns,min:Mr,max:ve,abs:fs,PI:Oi}=Math,Re=(n,t,e)=>n+(t-n)*e,Mc=n=>ve(0,Mr(1,n)),ce=n=>(n=Mc(n),n*n*(3-2*n)),is=(n,t)=>ve(n,t)+.35*ve(0,1-fs(n-t)/1.4)**2,Bi=n=>(1-n*n)*Math.exp(-.5*n*n),rs=(n,t)=>Array.from({length:n},(e,i)=>t(i));function Kg(n,t){const e=t!=null&&t.leg?t:Vg(n.body,n.bodyWaist,n.bodyHip,"pants"),i=n.dims,r=[],s=[],a=[],o=[],c=[],l=[],u=[],h=[],f=[];function m(at,$,Et,yt,Ct,mt=1,xt=0){const Rt=s.length;return r.push(at,-$,Et),s.push(yt),a.push(Ct),h.push(mt),f.push(xt),Rt}function _(at,$,Et){var Ct,mt;const yt=at[0].length;for(let xt=0;xt<at.length;xt++)for(let Rt=0;Rt<yt;Rt++){const Tt=(Rt+1)%yt,W=at[xt][Rt],At=at[xt][Tt],rt=(Ct=at[xt+1])==null?void 0:Ct[Rt],it=(mt=at[xt+1])==null?void 0:mt[Tt];if((!$||xt>0)&&o.push([W,At,"stretch"],[W,at[xt][(Rt+2)%yt],"bend"]),rt!=null){o.push([W,rt,"stretch"],[W,it,"shear"],[At,rt,"shear"]),$<0?c.push(W,At,rt,At,it,rt):c.push(W,rt,At,At,rt,it);const dt=Et(xt,Rt);l.push(dt,dt)}at[xt+2]&&o.push([W,at[xt+2][Rt],"bend"])}}const g=48,p=36,d=3,x=10,S=16,M=29,T=8.35,C=1.78*Math.tanh(ve(0,e.waist-i.waist)/30),R=1.53*Math.tanh(ve(0,e.hip+5-i.hip)/30),E=ve(40,68.8+T-i.rise-.48*ve(0,28-i.rise))-C,y=68.8+.82*ve(0,i.rise-36.4)-R,v=Mr(y-5.8,ve(xs+1.5,E+i.band+5.6)),b=y+i.inseam,P=ve(0,b-144),A=b-.82*P,D=1.65*Math.tanh(P/4)*(1-.75*ce((i.opening-40)/20)),L=ce((i.waist-e.waist+4)/12),U=[.88,.96,.83,.91,1.11,1.16,1][n.mat]??1,F=Wr(n),B=ve(.64,Mr(1.36,(1-(n.weight-300)/670)*U*(.45+.55*F.softness))),X=ce((i.hip-e.hip+2)/18),Y=3.65-.62*X,G=Math.tanh(P/4.5)*(1-.45*ce((i.opening-35)/25)),[ot,st]=go(i.waist,.727),[V,q]=go(i.hip,.763),[Q,O]=e.section(-E),[H,K]=e.section(-v),et=ve(ot,Q+.43),ft=ve(st,O+.42),vt=ve(V,H+.74),ht=ve(q,K+.73),z=rs(S+1,at=>rs(g,$=>{const Et=$<=g/2?1:-1,Ct=(($<=g/2?$:g-$)-12)/12,mt=at<=d?0:ce((at-d)/(x-d)),xt=Mc((at-x)/(S-x)),Rt=ce(xt),Tt=Ct*Oi*(.5+.22*Rt),W=ns(Tt),At=-pi(Tt),rt=at<=d?E+i.band*at/d:at<=x?Re(E+i.band,v,(at-d)/(x-d)):Re(v,y,xt)-(Ct<0?Y:3.65)*Rt*Ct*Ct,it=ce((rt-E-.32*i.band)/(v-E-.32*i.band)),dt=Re(et,vt,it),wt=Re(ft,ht,it),[Ut,Kt,re]=e.section(-rt),[Yt,de,te,Se]=e.leg(rt),Ne=ve(Yt+te+.78,i.thigh*.304),ye=Oi*(.5+.22*Rt),Fe=Re(is(dt,Ut+.64),Ne,Rt)*(W-ns(ye))/(1-ns(ye)),nn=Re(is(wt,Kt+.63),ve(i.thigh*.173,Se+1),Rt),De=fs(Ct),Oe=Ct<0,hn=ce((at-d+.5)/3)*(1-ce((xt-.12)/.88)),Ze=Bi((De-.61+Et*.026+.074*mt-.025*xt)/.126),Le=L*.62*(1-mt)*ce((at-1)/3)*pi(8*Tt+.28*Et),Ve=hn*(.4+.77*X)*(Oe?1:.52)*Ze,vn=Bi((xt+.66*De-.91+.046*Et)/.24)*pi(Oi*De)*mt,Be=B*(Le+Ve+vn*(Oe?.47:.37)*(.38+.62*X)),je=Oe?Ct*Ct*(Rt*(1.5+.7*X)-.75*mt*(1-Rt)):0,I=1-(at===d?.21:0)-.06*(1-mt)-.12*Rt*Ct**4;return m(Et*ve(0,Fe+Be*W*(1-Ct*Ct)),rt+.06*mt*pi(Tt*4),Re(re,de,Rt)+(nn+Be+je)*At,at===0?1:at<=d?.54:at<6?.11:.028,3,I,at<=d?1:0)}));_(z,0,(at,$)=>at<d?"band":at<d+3?"waist":at>S-4||$===0||$===g-1?"rise":"hip");const Dt=(at,$="seam",Et=!1)=>u.push({ids:at,type:$,closed:Et});Dt(z[0],"edge",!0),Dt(z[d],"rib",!0);for(const at of[0,24])Dt(z.slice(d).map($=>$[at]));const Pt=z[S][24],It=z[S][0],pt=[Pt,...rs(p-25,at=>{const $=(at+1)/(p-24),Et=Re(r[Pt*3+2],r[It*3+2],$);return m(0,y-($>.5?Y:3.65)*(1-2*$)**2,Et,.085,3,.74)}),It];for(let at=1;at<pt.length;at++)o.push([pt[at-1],pt[at],"seam"]),at>1&&o.push([pt[at-2],pt[at],"bend"]);const[bt]=e.leg(101),[Mt]=e.leg(136),N=at=>{const[,,$,Et]=e.leg(at);return Oi*(3*($+Et)-Math.sqrt((3*$+Et)*($+3*Et)))},w=i.thigh-N(74),Z=Re(i.knee,i.opening,.25)-N(114),nt=.25*ce((w-3)/3)+.09*ce((w-6)/4),j=.57*ce((Z-3.5)/4)+1.28*ce((Z-7.5)/5),gt=at=>-nt*ce((at-69)/10)*ce((102-at)/10)+j*ce((at-102)/12)*ce((144-at)/13)*ce((A-at)/9),_t=[];for(const at of[-1,1]){const $=[...rs(25,yt=>z[S][(g+at*yt)%g]),...pt.slice(1,-1)],Et=[$];for(let yt=1;yt<=M;yt++){const Ct=yt/M,mt=ce((Ct-.05)/.37),xt=yt<=13?Re(i.thigh,i.knee,ce(yt/13)+.107*pi(Oi*yt/13)**2):Re(i.knee,i.opening,(yt-13)/(M-13));Et.push(rs(p,it=>{const dt=(it-12)*Oi*2/p,wt=ns(dt),Ut=-pi(dt),Kt=at*.34,re=Mr(104,Re(y,A,.55)),Yt=yt<=13?Re(y,re,yt/13):yt<M?Re(re,A-1.95,(yt-13)/(M-14)):A,de=$[it]*3,te=ce(yt/5),Se=Yt+(-r[de+1]-y)*(1-te)+(.11*pi(3*dt+at)+.04*ns(7*dt))*Ct-D*ce((Ct-.8)/.2)*ve(0,Ut)**2,[Ne,ye,Fe,nn]=e.leg(Se),De=Mc((xt-2*Oi*(Fe+nn)*.5+2)/18),Oe=is(Fe+.72,xt*.151),hn=is(nn+.74,xt*.166),Ze=mt*De*.72,Le=Re(Ne,Re(bt,Mt,ce((Se-92)/52)),Ze),Ve=Re(ye,.62-.86*ce((Se-93)/42),Ze*(1-ce((Se-136)/10))),vn=is(Le,Oe+.86+.32*mt),Be=wt+.11*pi(5*Ct+Kt)+at*.055,je=ce((Ct-.02)/.27)*fs(Ut)**20,I=Bi((Be-.49)/.29)-.64*Bi((Be+.48)/.32),J=(.35+.77*De)*I*(.54+.46*fs(Ut))*(1-.42*mt*(1-De)),ct=(Se-104+wt*4.6+at*1.8)/4.85,lt=(.33+.54*(1-De))*(.56+.44*ve(0,-Ut))*Bi(ct),tt=Bi((Ct-.14-.045*wt+at*.021)/.071)*(.34+.45*De)*fs(Ut),Lt=ve(0,Ut),Nt=Bi((A-Se-8.7+3.95*wt-at*1.3)/3.65),zt=G*(.73+.9*Lt)*Nt*ce((Ct-.62)/.17),Bt=B*(.33*je+J+tt+lt+zt),Wt=ve(.68,vn+(Oe+Bt)*wt),Xt=Ve+gt(Se)+(hn+Bt)*Ut,Ot=1-(1-Mr(1,yt/6))**2,Qt=(1-.2*ve(0,-wt)**3)*(1-(yt===M-1?.14:0))*(1+.047*je);return m(Re(r[de],at*Wt,Ot),Se,Re(r[de+2],Xt,Ot),.009+.046*(1-te),4*at,Qt)}));const Rt=Et[yt];let Tt=0,W=0,At=0;for(let it=0;it<p;it++){const dt=Rt[it]*3,wt=Rt[(it+1)%p]*3;W+=r[dt],At+=r[dt+2],Tt+=Math.hypot(r[dt]-r[wt],r[dt+2]-r[wt+2])}const rt=ce(yt/3)*ce((M-yt)/3)*Mr(.084,ve(0,1-xt/Tt));for(const it of Rt){const dt=3*it;r[dt]+=rt*(W/p-r[dt]),r[dt+2]+=rt*(At/p-r[dt+2])}}_(Et,at,yt=>yt<6?"thigh":yt===6||yt===7?"inseam":yt<17?"knee":yt<M-4?"inseam":"opening"),Dt(Et[M-1],"seam",!0),Dt(Et[M],"edge",!0),Dt([...z.slice(d).map(yt=>yt[at>0?12:36]),...Et.slice(1).map(yt=>yt[12])]),Dt(Et.map(yt=>yt[30])),_t.push(Et)}const St={band:z[2][0],waist:z[0][3],hip:z[10][5],rise:z[14][0],thigh:_t[1][4][3],knee:_t[1][13][3],inseam:_t[1][20][34],opening:_t[1][M][3]};return{kind:"pants",rest:new Float32Array(r),pins:new Float32Array(s),regions:new Int8Array(a),links:o,tri:new Uint16Array(c),fields:l,tone:h,rib:f,seat:z,legs:_t,paths:u,anchors:St,sleeves:[],torso:z,hood:[]}}function A1(n,t){return n.kind==="pants"?Kg(n,t):$g(n,t)}const Sc=n=>+n.toFixed(3),pf=(n,t,e)=>Math.max(t,Math.min(e,n)),Dn=(n,t)=>[n[0]+t[0],n[1]+t[1]],Ps=(n,t)=>[n[0]-t[0],n[1]-t[1]],ii=(n,t)=>[n[0]*t,n[1]*t],Ms=(n,t=[0,0])=>Math.hypot(...Ps(n,t)),mf=n=>ii(n,1/(Ms(n)||1)),gf=(n,t,e)=>Dn(n,ii(Ps(t,n),e)),fa=n=>n.map(Sc).join(","),to=(n,t)=>Array.isArray(t)&&t.length===2&&t.every(Number.isFinite)?Dn(n,t):n,yc=n=>n.slice(1).reduce((t,e,i)=>t+Ms(e,n[i]),0);function tu(n,t,e){if(!e)return[n,t];const[i,r]=e;return Array.from({length:41},(s,a)=>{const o=a/40,c=1-o;return Dn(Dn(ii(n,c*c*c),ii(i,3*c*c*o)),Dn(ii(r,3*c*o*o),ii(t,o*o*o)))})}function Zg(n,t){let e=pf(t,0,1)*yc(n);for(let i=1;i<n.length;i++){const r=n[i-1],s=n[i],a=Ms(r,s);if(e<=a||i===n.length-1){const o=mf(Ps(s,r));return{p:gf(r,s,e/(a||1)),n:[o[1],-o[0]]}}e-=a}}function _f(n,t){const e=n.map((a,o)=>{const[c,l]=mf(Ps(n[(o+1)%n.length],a));return[l,-c]}),i=n.map((a,o)=>{const c=e[(o+n.length-1)%n.length],l=e[o],u=Math.max(.35,1+c[0]*l[0]+c[1]*l[1]);return Dn(a,ii(Dn(l,c),t/u))}),r=Math.abs(t)*5;let s=0;for(let a=0;a<i.length&&s<128;a++){const o=i.length,c=i[a],l=i[(a+1)%o],u=l[0]-c[0],h=l[1]-c[1];let f=0;for(let m=2;m<=Math.min(96,o-2);m++){const _=(a+m)%o,g=i[_],p=i[(_+1)%o];if(f+=Ms(g,i[(_+o-1)%o]),f>r)break;const d=p[0]-g[0],x=p[1]-g[1],S=u*x-h*d;if(Math.abs(S)<1e-10)continue;const M=g[0]-c[0],T=g[1]-c[1],C=(M*x-T*d)/S,R=(M*h-T*u)/S;if(C<0||R<0||C>1||R>1)continue;const E=gf(c,l,C);_>a?i.splice(a+1,m,E):(i.splice(a+1),i.splice(0,_+1,E)),s++,a=-1;break}}return i.filter((a,o)=>Ms(a,i[(o+1)%i.length])>1e-5)}function eu(n){const{chest:t,length:e,sleeve:i,shoulder:r,neck:s,depth:a,armhole:o,hem:c}=n,l=s/2,u=t/4,h=r/2,f=c/4,m=n.allowance===!1?0:pf(+n.seam||0,0,10),_={};function g(Y,G,ot,st,V,q,Q){var Dt,Pt,It;const O=((Pt=(Dt=n.edits)==null?void 0:Dt.pieces)==null?void 0:Pt[Y])||{},H=to(V,O.offset),K=G.map((pt,bt)=>{var Mt;return to(pt,(Mt=O.nodes)==null?void 0:Mt[bt])}),et=K.map((pt,bt)=>{var Z;const Mt=(bt+1)%G.length,N=K[Mt],w=(Z=ot[bt])==null?void 0:Z.map((nt,j)=>{var gt,_t;return to(to(nt,(gt=O.nodes)==null?void 0:gt[j?Mt:bt]),(_t=O.handles)==null?void 0:_t[bt+"."+j])}),k=tu(pt,N,w);return{a:pt,b:N,ctrl:w,pts:k,length:yc(k),d:"M"+fa(pt)+(w?" C"+w.map(fa).join(" "):" L")+" "+fa(N)}}),ft=et.flatMap(pt=>pt.pts.slice(0,-1)),vt=m?_f(ft,m):ft,ht=et.map((pt,bt)=>bt?pt.d.slice(pt.d.indexOf(" ")):pt.d).join("")+"Z";for(const pt of((It=n.edits)==null?void 0:It.notches)||[])pt.id===Y&&et[pt.i]&&st.push([pt.i,pt.f]);const z=st.map(([pt,bt])=>{const{p:Mt,n:N}=Zg(et[pt].pts,bt);return[Dn(Mt,ii(N,m+.12)),Ps(Mt,ii(N,.65))]});return _[Y]={id:Y,xy:H,grain:q,center:Q,coords:K,edges:et,outline:ft,cut:vt,d:ht,marks:z,seam:m},_[Y]}const p=Math.max(f,u,h),d=13;function x(Y){const G=Y?a:2.5,ot=Y?3.5:2.1,st=n.style==="boxy"?0:1.2,V=[[-l,0],[0,G],[l,0],[h,3.5],[u,o],[f,e],[-f,e],[-u,o],[-h,3.5]],q={0:[[-l,G*.5523],[-l*.5523,G]],1:[[l*.5523,G],[l,G*.5523]],3:[[h-.7,3.5+(o-3.5)*.37],[Math.min(u,h)-ot,o-2.8]],4:[[u-st*.55,o+(e-o)*.44],[f-st,e-(e-o)*.29]],6:[[-f+st,e-(e-o)*.29],[-u+st*.55,o+(e-o)*.44]],7:[[-Math.min(u,h)+ot,o-2.8],[-h+.7,3.5+(o-3.5)*.37]]},Q=[[3,.65],[7,.35],[4,.56],[6,.44]];return Y||Q.push([3,.7],[7,.3]),g(Y?"front":"back",V,q,Q,[(Y?-1:1)*(p+d/2),0],[[0,G+6],[0,e-6]],[0,(G+e)/2])}const S=x(!0),M=x(!1),T=Math.min(o*.51,i*.64);function C(Y,G){const ot=q=>[[0,0],[G*q*.52,0],[G*q*.6,T*.89],[G*q,T]];let st=2,V=Y+1;for(let q=0;q<23;q++){const Q=(st+V)/2,[O,H,K,et]=ot(Q);yc(tu(O,et,[H,K]))>Y?V=Q:st=Q}return ot((st+V)/2)}const[,R,E,y]=C(S.edges[3].length,-1),[,v,b,P]=C(M.edges[3].length,1),A=n.style==="long"?.49:.88,D=(P[0]-y[0])*(1-A)*.5,L=.89*(S.edges[0].length+S.edges[1].length+M.edges[0].length+M.edges[1].length),U=e+18,F=Math.max(p+d/2,(P[0]+L/2+10)/2);g("sleeve",[[0,0],P,[P[0]-D,i],[y[0]+D,i],y],{0:[v,b],4:[E,R]},[[0,.65],[0,.7],[4,.35],[2,.5]],[-F,U],[[0,3],[0,i-2]],[0,i*.55]);const B=L/2,X=5;return g("collar",[[-B,0],[B,0],[B,X],[-B,X]],{},[[0,.25],[0,.5],[0,.75],[2,.5]],[F,U+Math.min(10,i*.4)-2.5],[[-B+2,X/2],[B-2,X/2]],[0,X+6]),_}function jg(n){const t=Object.values(n).flatMap(r=>r.cut.map(s=>Dn(s,r.xy))),e=t.map(r=>r[0]),i=t.map(r=>r[1]);return[Math.min(...e),Math.min(...i),Math.max(...e),Math.max(...i)]}function vf(n,t){var e;return(((e=n.edits)==null?void 0:e.lines)||[]).map(i=>{var s;const r=((s=t[i.id])==null?void 0:s.xy)||[0,0];return[Dn(i.a,r),Dn(i.b,r)]})}function Jg(n,t){const e=jg(n);for(const[i,r]of vf(t,n).flat())e[0]=Math.min(e[0],i),e[1]=Math.min(e[1],r),e[2]=Math.max(e[2],i),e[3]=Math.max(e[3],r);return e}function Qg(n,t){var a;const[e,,,i]=Jg(t,n),r=[999,"Formline - units: mm - scale 1:1",0,"SECTION",2,"HEADER",9,"$ACADVER",1,"AC1009",9,"$MEASUREMENT",70,1,0,"ENDSEC",0,"SECTION",2,"ENTITIES"];function s(o,c,l=[0,0],u=!1){r.push(0,"POLYLINE",8,o,66,1,10,0,20,0,30,0,70,+u);for(const[h,f]of c)r.push(0,"VERTEX",8,o,10,Sc(10*(l[0]+h-e)),20,Sc(10*(i-l[1]-f)),30,0);r.push(0,"SEQEND",8,o)}for(const o of Object.values(t)){const c=o.id.toUpperCase();s(c+"_CUT",o.cut,o.xy,!0),o.seam&&s(c+"_STITCH",o.outline,o.xy,!0),s(c+"_GRAIN",o.grain,o.xy);for(const l of o.marks)s(c+"_NOTCH",l,o.xy)}for(const o of vf(n,t))s("CONSTRUCTION",o);for(const[o,c]of(((a=n.edits)==null?void 0:a.seams)||[]).entries())for(const l of c){const u=t[l.id];s("SEAM_PAIR_"+(o+1),u.edges[l.i].pts,u.xy)}return r.push(0,"ENDSEC",0,"EOF",""),r.join(`\r
`)}const{max:nu,min:t_,hypot:e_,sqrt:n_}=Math;function gr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>n[c]*o*o*o+3*t[c]*a*o*o+3*e[c]*o*a*a+i[c]*a*a*a)})}function iu(n){let t=0;for(let e=1;e<n.length;e++)t+=e_(n[e][0]-n[e-1][0],n[e][1]-n[e-1][1]);return t}function ru(n,t,e,i){for(let r=0;r<32;r++){const s=(n+t)/2;i(s)>e?t=s:n=s}return(n+t)/2}const ha=(...n)=>n.flatMap((t,e)=>e?t.slice(1):t);function i_(n,t){const e=n.hip/4,i=n.thigh/2,r=n.knee/2,s=n.opening/2,a=Math.max(n.waist,n.hip)/4,o=18-n.band,c=n.rise-n.band,l=t_(nu(3.4,e*.15),.7*(c-o)),u=1.6,h=i-u-l,f=h-e,m=h-a-.75,_=[h,o],g=[m+a,0],p=3.1,d=[m+n_(a**2-p**2),-p],x=(Y,G,ot)=>ha(gr(Y,[Y[0],.32*o],[h,.62*o],_),gr(_,[h,o+(ot-o)*.5523],[h+G*.4477,ot],[h+G,ot])),S=ru(o+.1,c,c,Y=>iu(x(g,l,Y))),M=x(g,l,S),T=x(d,l+2*u,S),C=(i-r)/2,R=(i-s)/2;function E(Y,G,ot=0){const st=S+.48*Y,V=S+Y,q=[G?0:i+ot,S],Q=[G?C:C+r+ot,st],O=[G?R:R+s+ot,V];return ha(gr(q,[q[0]+.36*(Q[0]-q[0]),S+.13*Y],[Q[0],st-.11*Y],Q),gr(Q,[Q[0],st+.12*Y],[O[0],V-.15*Y],O))}const y=ru(n.inseam*.1,n.inseam,n.inseam,Y=>iu(E(Y,!1))),v=S+.48*y,b=S+y,P=ha(gr([m,0],[m,.39*o],[f,.71*o],[f,o]),gr([f,o],[f,o+.34*(S-o)],[0,S-.28*(S-o)],[0,S]),E(y,!0)),A={};for(const Y of[!0,!1]){const G=Y?"pantFront":"pantBack",ot=Y?-u:u,st=E(y,!1,ot),V=Y?M:T,q=[[m,0],...V,...st.slice(1),...P.slice(1).reverse()],Q=[[m,0],V[0],_,st[0],st[32],st[64],P[128],P[96],P[64],P[32]],O=[],H=(ht,z,Dt)=>O.push([[ht-Dt*(t+.12),z],[ht+Dt*.65,z]]);H(f,o,1),H(C,v,1),H(st[32][0],v,-1),Y||(H(C,v+1.1,1),H(st[32][0],v+1.1,-1));const K=i/2+ot*.5,et=S+y*.27,ft=st.findIndex(([,ht])=>ht>=et),vt=st[ft][0]-P[P.length-st.length+ft][0];A[G]={id:G,coords:Q,outline:q,marks:O,labelWidth:vt,center:[K,et],grain:[[K,S+1.8],[K,b-3]],centerSeam:V,inner:st,outer:P,guides:[[[f,o],_],[st[32],P[96]]]}}const D=2*a,L=2*n.band,U=[[0,0],[D,0],[D,L],[0,L]];A.waistband={id:"waistband",coords:U,outline:U,marks:[[[D/2,-t],[D/2,.65]],[[D/2,L+t],[D/2,L-.65]]],grain:[[D*.05,L/2],[D*.95,L/2]],center:[D/2,L/2],guides:[[[0,L/2],[D,L/2]]]};const F=n.waist,B=nu(1,n.band-.5),X=[[0,0],[F,0],[F,B],[0,B]];return A.elastic={id:"elastic",coords:X,outline:X,marks:[],cut:[[-t,0],[F+t,0],[F+t,B],[-t,B]],grain:[[F*.06,B/2],[F*.94,B/2]],center:[F/2,B/2]},A}const yi=(n,t,e)=>Math.max(t,Math.min(n,e)),da=n=>n.slice(1).reduce((t,[e,i],r)=>t+Math.hypot(e-n[r][0],i-n[r][1]),0);function Tr(n,t,e,i){return Array.from({length:33},(r,s)=>{const a=s/32,o=1-a;return[0,1].map(c=>o*o*o*n[c]+3*a*o*o*t[c]+3*a*a*o*e[c]+a*a*a*i[c])})}function r_(n){const t=n.map(o=>o[0]),e=n.map(o=>o[1]),i=Math.min(...t),r=Math.min(...e),s=Math.max(...t),a=Math.max(...e);return{l:i,t:r,r:s,b:a,w:s-i,h:a-r}}function s_(n,t,e){const i=n+t,r=p=>Tr([p,.91*e],[p*.79,e*.84],[p*.44,e*.96],[0,e]);let s=0,a=i;for(let p=0;p<25;p++){const d=(s+a)/2;da(r(d))>i?a=d:s=d}const o=(s+a)/2,c=r(o),l=[[0,e],[.5*o,0],[1.06*o,e*.11],[o,.91*e]],u=[...Tr(l[0],[-.03*o,e*.61],[-.19*o,0],l[1]).slice(0,-1),...Tr(l[1],[.72*o,0],[.9*o,.02*e],l[2]).slice(0,-1),...Tr(l[2],[o*.93,e*.46],[o*.92,e*.62],l[3]).slice(0,-1),...c.slice(0,-1)];let h=0,f=n;for(;h<c.length-2;){const p=da([c[h],c[h+1]]);if(f<=p)break;f-=p,h++}const m=c[h],_=c[h+1],g=m.map((p,d)=>p+f*(_[d]-p)/da([m,_]));return{id:"hood",coords:l,outline:u,grain:[[o*.5,e*.14],[o*.5,e*.78]],center:[o*.5,e*.46],notch:g}}function o_(n){const t=.57*n,e=[[n*.21,0],[n*.79,0],[n,t*.68],[n,t],[0,t],[0,t*.68]],i=[e[0],...Tr(e[1],[.82*n,.24*t],[.87*n,.52*t],e[2]),e[3],e[4],...Tr(e[5],[.13*n,.52*t],[.18*n,.24*t],e[0]).slice(0,-1)];return{id:"pocket",coords:e,outline:i,grain:[[n/2,.14*t],[n/2,.86*t]],center:[n/2,t*.53]}}function pa(n,t,e){const i=[[0,0],[t,0],[t,e],[0,e]];return{id:n,coords:i,outline:i,grain:[[t*.07,e*.5],[t*.93,e*.5]],center:[t/2,e/2],marks:[[[t/2,0],[t/2,1]],[[t/2,e],[t/2,e-1]]]}}function w1(n){if(n.kind==="pants")return["pantFront","pantBack","waistband"];const t=["front","back","sleeve"];return n.kind==="tee"?[...t,"neckband"]:n.kind==="sweater"?[...t,"neckband","band"]:[...t,"hood",...n.pocket?["pocket"]:[],"band"]}function a_(n){return{front:qt("Front","前片"),back:qt("Back","后片"),sleeve:qt("Sleeve × 2","袖片 × 2"),hood:qt("Hood × 4","帽片 × 4"),pocket:qt("Pocket","袋鼠兜"),hem:qt("Hem rib","下摆罗纹"),cuff:qt("Cuff × 2","袖口 × 2"),band:qt("Ribbing","罗纹"),neckband:qt("Neckband","领罗纹"),pantFront:qt("Front leg × 2","前裤片 × 2"),pantBack:qt("Back leg × 2","后裤片 × 2"),waistband:qt("Waistband × 2","腰头 × 2"),elastic:qt("Waist elastic","腰松紧带")}[n]||""}const su={front:"length",back:"shoulder",sleeve:"sleeve",hood:"hood",pocket:"pocket",hem:"band",cuff:"cuff",band:"band",neckband:"neck",pantFront:"hip",pantBack:"inseam",waistband:"band",elastic:"waist"},Ec=n=>["hem","cuff","neckband","waistband","elastic"].includes(n);function ou(n,t){for(const e of Object.values(n))e.marks??(e.marks=[]),e.seam=t,e.cut??(e.cut=t?_f(e.outline,t):e.outline),e.key=["cuff","hem"].includes(e.id)?"band":e.id==="elastic"?"waistband":e.id,e.box=r_(e.cut)}function au(n,t,e=11){const i=(o,c)=>o.reduce((l,u)=>l+c(u),e*(o.length-1)),r=t.map(o=>o.map(c=>{const l=c.map(u=>n[u]);return{items:l,w:Math.max(...l.map(u=>u.box.w)),h:i(l,u=>u.box.h)}})),s=Math.max(...r.map(o=>i(o,c=>c.w)));let a=0;for(const o of r){let c=(s-i(o,u=>u.w))/2;const l=Math.max(...o.map(u=>u.h));for(const u of o){let h=a+(l-u.h)/2;for(const f of u.items)f.xy=[c+(u.w-f.box.w)/2-f.box.l,h-f.box.t],h+=f.box.h+e;c+=u.w+e}a+=l+e}return{pieces:n,width:s,height:a-e}}function Vc(n){var H;const t=Number(n.seam??1);if(n.kind==="pants"){const K=i_(n.dims,t);return ou(K,t),au(K,[[["pantFront"],["pantBack"]],[["waistband","elastic"]]])}const{length:e,chest:i,hem:r=i,shoulder:s,sleeve:a,cuff:o,hood:c,pocket:l,band:u,neck:h}=n.dims,f=n.kind==="tee",m=f||n.kind==="sweater",_=f?e:e-u,g=f?a:a-u,p={style:"boxy",length:_,chest:i,hem:r,shoulder:s,sleeve:g,neck:m?h:yi(i*.185,18,27),depth:m?yi(h*.43,6,11):yi(i*.08,8,12),armhole:Math.min(_*.68,yi(i*(f?.211:.235),f?17:21,36))},d=eu(p).sleeve.coords,x=(2*o*(f?1:1.28)-(d[2][0]-d[3][0]))/2,S={pieces:{sleeve:{nodes:{2:[x,0],3:[-x,0]}}}},{front:M,back:T,sleeve:C,collar:R}=eu({...p,seam:t,edits:S}),E={front:M,back:T,sleeve:C};if(m){const K=f?u:2,et=R.edges[0].length;E.neckband=pa("neckband",et,2*K);for(const ft of[.25,.75])E.neckband.marks.push([[et*ft,-t],[et*ft,.65]])}else{const K=s_(M.edges[0].length,T.edges[0].length,c),[et,ft]=K.notch;K.marks=[[[et,ft+t+.12],[et,ft-.8]]],E.hood=K,n.pocket&&(E.pocket=o_(l))}if(f||(E.cuff=pa("cuff",2*o,2*u),E.hem=pa("hem",r*.86,2*u)),ou(E,t),m){const K=[[["front"],["back"]],[["sleeve"],f?["neckband"]:["neckband","cuff"]]];return f||K.push([["hem"]]),au(E,K)}const y=E.hood,v=11,b=M.box,P=T.box,A=C.box,D=y.box,L=(H=E.pocket)==null?void 0:H.box,U=E.cuff.box,F=E.hem.box,B=b.w+v+P.w,X=Math.max(U.w,(L==null?void 0:L.w)??0),Y=A.w+v+D.w+v+X,G=Math.max(B,Y,F.w),ot=Math.max(b.h,P.h)+v,st=Math.max(A.h,D.h,U.h+(L?v+L.h:0));function V(K,et,ft){K.xy=[et-K.box.l,ft-K.box.t]}V(M,(G-B)/2,0),V(T,(G-B)/2+b.w+v,0);const q=(G-Y)/4;V(C,q,ot+(st-A.h)*.5),V(y,A.w+v+q*2,ot+(st-D.h)*.5);const Q=G-q-X/2,O=ot+(st-U.h-(L?v+L.h:0))*.5;return L&&V(E.pocket,Q-L.w/2,O),V(E.cuff,Q-U.w/2,O+(L?v+L.h:0)),V(E.hem,(G-F.w)/2,ot+st+v),{pieces:E,width:G,height:ot+st+v+F.h}}function R1(n){const{pieces:t,height:e}=Vc(n),i={front:qt("FRONT X1","前片 X1"),back:qt("BACK X1","后片 X1"),sleeve:qt("SLEEVE X2 MIRROR","袖片 X2 镜像"),hood:qt("HOOD X4 (2 PAIRS)","帽片 X4 两对"),pocket:qt("KANGAROO POCKET X1","袋鼠兜 X1"),cuff:qt("CUFF X2 FOLD","袖口 X2 对折"),hem:qt("HEM RIB X1 FOLD","下摆罗纹 X1 对折"),neckband:qt("NECKBAND X1 FOLD","领罗纹 X1 对折"),pantFront:qt("FRONT LEG X2 MIRROR","前裤片 X2 镜像"),pantBack:qt("BACK LEG X2 MIRROR","后裤片 X2 镜像"),waistband:qt("WAISTBAND X2 FOLD","腰头 X2 对折"),elastic:qt("ELASTIC X1 VERIFY TENSION","腰松紧带 X1 复核回弹")},r=[],s=n.size||"M";function a(c,l,u,h){const f=c.replace(/[^\x20-\x7E]/g,m=>"\\U+"+m.charCodeAt(0).toString(16).toUpperCase().padStart(4,"0"));r.push(0,"TEXT",8,"DRAFT_NOTES",10,Number(l.toFixed(3)),20,Number(u.toFixed(3)),30,0,40,h,1,f)}a("FORMLINE     US "+s+"     "+qt("DRAFT / NOT FOR CUTTING","参考纸样 / 不可直接裁剪")+"     1:1 mm",0,-30,13);for(const c of Object.values(t)){const l=i[c.id],[u,h]=c.center,f=Math.min(10,(c.box.w-2*c.seam)*8/l.length,c.box.h*4);a(l,10*(u+c.xy[0])-f*.34*l.length,10*(e-h-c.xy[1])-f*.5,f)}const o=[];for(const c of Object.values(t))for(const[l,u]of c.guides||[])o.push({id:c.id,a:l,b:u});return Qg({edits:{lines:o}},t).replace("Formline - units:","Formline DRAFT / NOT FOR CUTTING - size "+s+" - units:").replace(`9\r
$MEASUREMENT`,`9\r
$INSUNITS\r
70\r
4\r
9\r
$MEASUREMENT`).replace(`0\r
ENDSEC\r
0\r
EOF`,r.join(`\r
`)+`\r
0\r
ENDSEC\r
0\r
EOF`)}const Lr="#ea562c",ma="#303338",_o=(n,t=500)=>t+" "+n+'px "Inter","PingFang SC","Microsoft YaHei",sans-serif';function c_(n,t,e,i,r,s,a){const o=s*(s/a<2?5:2);n.lineWidth=.68*a;const c=(l,u)=>(l%u+u)%u;for(const[l,u]of[[o,"#f0f1f2"],[o*5,"#e5e8eb"]]){n.beginPath(),n.strokeStyle=u;for(let h=c(i,l);h<t;h+=l)n.moveTo(h,0),n.lineTo(h,e);for(let h=c(r,l);h<e;h+=l)n.moveTo(0,h),n.lineTo(t,h);n.stroke()}}function l_(n,t,e){const{length:i,chest:r,hem:s=r,shoulder:a,sleeve:o,cuff:c,hood:l,pocket:u,band:h,neck:f,waist:m,rise:_,inseam:g}=t.dims,p=qt("Panel","净片"),d=t.kind==="tee";if(t.kind==="pants"){const x=(M,T,C)=>["level",e.coords[M][0],e.coords[T][0],C,[M,T],e.coords[M][1]],S=e.id==="pantFront";switch(n){case"hip":return x(9,2,qt("¼ hip","¼ 臀围"));case"thigh":return x(8,3,S?qt("Front thigh","前片横裆"):qt("Back thigh","后片横裆"));case"knee":return x(7,4,S?qt("Front knee","前片膝宽"):qt("Back knee","后片膝宽"));case"opening":return x(6,5,S?qt("Front hem","前裤脚宽"):qt("Back hem","后裤脚宽"));case"rise":return["seam",0,_-h,qt("Front rise excl. band","净前浪不含腰头"),[1,2,3],e.centerSeam];case"inseam":return["seam",0,g,qt("Inseam","内长"),[3,4,5],e.inner];case"waist":return["below",0,m,qt("Relaxed","松量"),[0,1]];case"band":return["left",0,2*h,qt("2× band","双倍腰头高"),[0,3]]}return}switch(n){case"length":return["left",0,d?i:i-h,p,[0,2,5,6]];case"neck":return["above",-f/2,f/2,qt("Neck","领宽"),[0,2]];case"shoulder":return["above",-a/2,a/2,qt("Shoulder","肩宽"),[3,8]];case"chest":return["above",-r/4,r/4,qt("½ chest","半胸围"),[4,7]];case"hem":return["below",-s/4,s/4,qt("½ hem","半下摆围"),[5,6]];case"sleeve":return["left",0,d?o:o-h,p,[0,2,3]];case"hood":return["left",0,l,qt("Height","帽高"),[0,1]];case"pocket":return["below",0,u,"",[3,4]];case"cuff":return d?["below",e.coords[3][0],e.coords[2][0],qt("2× cuff","双倍口宽"),[2,3]]:["below",0,2*c,qt("2× cuff","双倍口宽"),[0,1,2,3]];case"band":return["left",0,2*h,qt("2× rib","双倍罗纹高"),[0,3]]}}function u_(n,t,e,i,r){const[s,a,o,c]=r,l=t.box;if(s==="seam"){const M=r[5];n.save(),n.lineWidth=2.8*i,n.strokeStyle=Lr,n.beginPath(),M.forEach(([R,E],y)=>y?n.lineTo(R*e,E*e):n.moveTo(R*e,E*e)),n.stroke();const T=(M.at(-1)[1]+M[0][1])*.5;n.translate(l.r*e+11*i,Math.max(80*i,T*e)),n.rotate(-Math.PI/2),n.font=_o(11*i,600),n.textAlign="center",n.textBaseline="middle",n.fillStyle=Lr,n.strokeStyle="#fff",n.lineWidth=3*i;const C=c+" "+Xc(o-a)+" "+qc();n.strokeText(C,0,0),n.fillText(C,0,0),n.restore();return}const u=s!=="left",h=s==="below"?1:-1,f=u?(a+o)*e/2:l.l*e-12*i,m=s==="level"?r[5]*e:u?(s==="above"?l.t:l.b)*e+h*12*i:(a+o)*e/2,_=(o-a)*e/2;n.save(),n.translate(f,m),u||n.rotate(-Math.PI/2),n.strokeStyle=n.fillStyle=Lr,n.lineWidth=.95*i,n.font=_o(12*i,600),n.textAlign="center",n.textBaseline="middle";const g=(c?c+" ":"")+Xc(o-a)+" "+qc(),p=n.measureText(g).width/2+4*i,d=p<_-6*i;n.beginPath();for(const M of[-1,1])n.moveTo(M*_,-h*8*i),n.lineTo(M*_,h*3*i),_>5*i&&(n.moveTo(M*(_-4*i),-2*i),n.lineTo(M*_,0),n.lineTo(M*(_-4*i),2*i)),n.moveTo(M*_,0),n.lineTo(M*(d?p:0),0);n.stroke();let x=0,S=d?0:h*8*i;!d&&!u&&Ec(t.id)&&(n.rotate(Math.PI/2),x=(l.l+l.r)*.5*e-f,S=l.t*e-m-10*i),n.strokeStyle="#fff",n.lineWidth=3*i,n.strokeText(g,x,S),n.fillText(g,x,S),n.restore()}function f_(n,t,e,i,r,s){var S;n.save(),n.translate(t.xy[0]*e,t.xy[1]*e),n.lineJoin="round",n.lineCap="round";const a=(M,T=!1)=>{n.beginPath(),M.forEach(([C,R],E)=>E?n.lineTo(C*e,R*e):n.moveTo(C*e,R*e)),T&&n.closePath()},o=r?Lr:ma;if(n.strokeStyle=o,n.fillStyle=r?"#fff2e9":"#fff",n.lineWidth=(r?1.75:1.1)*i,a(t.cut,!0),n.fill(),n.stroke(),t.seam&&(n.lineWidth=.82*i,n.setLineDash([3*i,2.7*i]),a(t.outline,!0),n.stroke(),n.setLineDash([])),(S=t.guides)!=null&&S.length){n.save(),n.globalAlpha=.5,n.strokeStyle=o,n.setLineDash([4*i,4*i]);for(const M of t.guides)a(M),n.stroke();n.restore()}n.lineWidth=1.22*i;for(const M of t.marks)a(M),n.stroke();const[c,l]=t.center.map(M=>M*e),u=a_(t.id),h=!Ec(t.id),[f,m]=t.grain.map(M=>M.map(T=>T*e)),_=Math.min(13.5*i,Math.max(9.5*i,(t.box.h-2*t.seam)*e*.65));n.font=_o(_,550);const g=t.labelWidth??t.box.w-2*t.seam,p=_*Math.min(1,g*e*.85/n.measureText(u).width);n.font=_o(p,550),n.textAlign="center",n.textBaseline="middle",n.fillStyle=ma;const d=h?p*.5+7*i:n.measureText(u).width/2+7*i;if((h?Math.min(l-f[1],m[1]-l):Math.min(c-f[0],m[0]-c))>d+7*i){n.lineWidth=.9*i,n.strokeStyle=ma,n.beginPath();for(const[M,[T,C]]of[f,m].entries()){const R=M?-1:1;n.moveTo(h?c:c-R*d,h?l-R*d:l),n.lineTo(T,C);for(const E of[-1,1])n.moveTo(T,C),n.lineTo(T+(h?E*2:R*4)*i,C+(h?R*4:E*2)*i)}n.stroke()}if(Ec(t.id)&&(n.lineWidth=3*i,n.strokeStyle=r?"#fff2e9":"#fff",n.strokeText(u,c,l)),n.fillText(u,c,l),r){n.lineWidth=1.45*i,n.fillStyle="#fff",n.strokeStyle=Lr;for(const[M,[T,C]]of t.coords.entries())n.fillStyle=s!=null&&s[4].includes(M)?Lr:"#fff",n.beginPath(),n.arc(T*e,C*e,2.55*i,0,Math.PI*2),n.fill(),n.stroke();s&&u_(n,t,e,i,s)}n.restore()}function h_(n,t,e){let i=!1;for(let r=0,s=n.length-1;r<n.length;s=r++){const a=n[r],o=n[s];a[1]>e!=o[1]>e&&t<(o[0]-a[0])*(e-a[1])/(o[1]-a[1])+a[0]&&(i=!i)}return i}function C1(n,t,e="none",i=1,r=!0,s=!0,a={},o){const c=n.getContext("2d"),l=n.width,u=n.height;if(!l||!u||!c)return null;const{pieces:h,width:f,height:m}=Vc(t),_=Math.min(l/450,u/510),g=30*_;i=yi(Number(i)||1,.25,10);const p=Math.min((l-2*g)/f,(u-2*g)/m)*i,d=Math.max(l*.2,(p*f+2*g-l)/2),x=Math.max(u*.2,(p*m+2*g-u)/2),S={x:yi(a.x||0,-d,d),y:yi(a.y||0,-x,x)},M=(l-f*p)/2+S.x,T=(u-m*p)/2+S.y;c.save(),c.setTransform(1,0,0,1,0,0),c.fillStyle="#fff",c.fillRect(0,0,l,u),s&&c_(c,l,u,M,T,p,_),c.translate(M,T);const C=Object.values(h),R=["front","back"].includes(e)?e:"front",E=e==="pantBack"?"pantBack":"pantFront",y=t.kind==="pants"?{waist:"elastic",hip:E,thigh:E,knee:E,opening:E,rise:"pantFront",inseam:E,band:"waistband"}:{length:R,shoulder:R,chest:R,hem:R,sleeve:"sleeve",hood:"hood",neck:R,pocket:"pocket",cuff:t.kind==="tee"?"sleeve":"cuff",band:t.kind==="tee"?"neckband":"hem"},v=h[y[o]];for(const A of C){const D=e===A.key||A===v,L=v?A===v?o:null:su[A.id],U=r&&D&&L?l_(L,t,A):null;f_(c,A,p,_*yi(i,.55,1.22),D,U)}c.restore();const b=(A,D)=>C.find(L=>h_(L.cut,(A-M)/p-L.xy[0],(D-T)/p-L.xy[1]));function P(A,D){const L=b(A,D);if(!L)return;const U=(A-M)/p-L.xy[0],F=(D-T)/p-L.xy[1];if(L===h.pantFront||L===h.pantBack){const[,,,B,X,Y]=L.coords;if(F>Y[1]-7)return"opening";if(Math.abs(F-X[1])<6)return"knee";if(Math.abs(F-B[1])<3)return"thigh";if(Math.abs(F-L.coords[2][1])<3)return"hip";if(F<B[1]&&U>L.coords[2][0]-5&&L===h.pantFront)return"rise";if(F>B[1]+5&&U>L.center[0])return"inseam";if(F<5)return"waist"}if(L===h.neckband&&t.kind==="tee")return"band";if(L===h.sleeve&&t.kind==="tee"&&F>=t.dims.sleeve-4)return"cuff";if(L===h.front||L===h.back){const B=Math.abs(U);if(t.dims.neck&&B<t.dims.neck/2+1&&F<L.coords[1][1]+4)return"neck";const[X,Y,G]=L.coords.slice(3,6);if(F<=X[1]+6&&B>=X[0]*.45)return"shoulder";if(F>=G[1]-Math.min(6,(G[1]-Y[1])*.45))return"hem";if(Math.abs(F-Y[1])<=6&&B>=Y[0]*.5)return"chest"}return su[L.id]}return{shift:S,pick:(A,D)=>{var L;return(L=b(A,D))==null?void 0:L.key},field:P}}const{abs:d_,min:Gc,max:xf,sqrt:p_,sin:m_,PI:g_}=Math,Qe=(n,t,e)=>n+(t-n)*e,vo=n=>Gc(1,xf(0,n)),Mf=n=>n-.023*m_(2*g_*n);function hs(n,t){let e=1;for(;e<n.length-1&&n[e][1]<t;)e++;const i=n[e-1],r=n[e];return Qe(i[0],r[0],vo((t-i[1])/(r[1]-i[1]||1)))}function cu({pts:n,length:t},e){let i=e*t;for(let r=1;r<n.length;r++){const s=n[r-1],a=n[r],o=Math.hypot(a[0]-s[0],a[1]-s[1]);if(i<=o&&o>0)return[Qe(s[0],a[0],i/o),Qe(s[1],a[1],i/o)];i-=o}return n.at(-1)}function __(n,t,e,i){const r=t.torso.length-4;for(const[o,c]of[[e.front,36],[e.back,12]]){const l=o.coords[4][1],u=o.coords[5][1],h=i?2:0,f=n();for(let m=10;m<=(i?r+3:r);m++){const _=m<=r?Qe(l,u-h,(m-10)/(r-10)):u-h+h*(m-r)/3,g=hs(o.edges[4].pts,_);for(let p=0;p<=24;p++){const d=Mf(p/24);f(t.torso[m][(c+p)%48],p,g*(2*d-1),_,p===0||p===24,m===r,vo((m-10)/3))}}}i||ga(n,t.torso,r,36,e.hem),t.collar.length&&ga(n,t.collar.slice().reverse(),0,24,e.neckband);const{edges:s,coords:a}=e.sleeve;for(const o of t.sleeves){const c=n(),l=o.length-(i?3:4),u=i?2:0;for(let h=0;h<=32;h++){const[f,m]=h<16?cu(s[4],h/16):cu(s[0],(h-16)/16),_=Qe(a[3][0],a[2][0],h/32),g=a[2][1];for(let p=0;p<=(i?l+2:l);p++){const d=Gc(1,p/l),x=Qe(m,g-u,d)+u*xf(0,p-l)/2;c(o[p][(h+21)%32],h,Qe(f,_,d),x,h===0||h===32,p===l||p===0,.47*vo((p-1)/4))}}i||ga(n,o,l,21,e.cuff)}}function ga(n,t,e,i,r){const s=t[0].length,a=n(!0);for(let o=e;o<t.length;o++){const c=.5*r.coords[2][1]*(o-e)/(t.length-1-e);for(let l=0;l<=s;l++)a(t[o][(i+l)%s],l,c,r.coords[1][0]*l/s,l===0||l===s,o===e,.55)}}function v_(n,t,e){const i=n(!0);for(let r=0;r<=3;r++)for(let s=0;s<=48;s++)i(t.seat[r][(s+12)%48],s,e.waistband.coords[2][1]*r/6,e.elastic.coords[1][0]*s/48,s%24===0,r===3,.55);for(const[r,s]of t.legs.entries())for(const[a,o]of[[e.pantFront,-1],[e.pantBack,1]]){const c=a.coords,l=n(),u=n();for(let f=3;f<=10;f++){const m=(f-3)/7,_=Qe(c[0][1],c[9][1],m),g=Qe(c[1][1],c[2][1],m),p=hs(a.outer,_),d=hs(a.centerSeam,g);for(let x=0;x<=12;x++){const S=2*Mf(x/24),M=(12+o*x)*(r?1:-1);l(t.seat[f][(48+M)%48],x,Qe(p,d,S),Qe(_,g,S),x===0||x===12,f===3,.72)}}const h=s.length-1;for(let f=0;f<=h;f++){const m=f<=13?Qe(c[3][1],c[4][1],f/13):Qe(c[4][1],c[5][1],(f-13)/(h-13)),_=hs(a.outer,m),g=hs(a.inner,m);for(let p=0;p<=18;p++)u(s[f][(12+o*p+36)%36],p,Qe(_,g,p/18),m,p===0||p===18,f===h-1,vo(f/5))}}}function x_(n,t){if(!t.dims||!n.torso||!n.kind||n.kind!==t.kind)return null;const{pieces:e}=Vc({kind:t.kind,dims:t.dims,seam:0}),i=new Array(n.rest.length/3);function r(s=!1){function a(o,c,l,u,h,f,m){i[o]={piece:a,column:c,u:l,v:u,side:h,band:f,weight:m,folded:s,next:i[o]}}return a}return t.kind==="pants"?v_(r,n,e):__(r,n,e,t.kind==="tee"),function(a,o,c){for(let l=i[a];l;l=l.next)for(let u=i[o];u;u=u.next){if(l.piece!==u.piece||d_(l.column-u.column)>2)continue;const h=l.u-u.u,f=l.v-u.v,m=h*h+f*f;if(m>1e-10&&Number.isFinite(m))return c.length=p_(m),c.warp=f*f/m,c.weight=Gc(l.weight,u.weight),c.seam=l.side&&u.side&&l.column===u.column||l.band&&u.band&&l.column!==u.column,c.folded=l.folded,!0}return!1}}const M_=[1.43,1.57,1.38,1.48,1.73,1.82,1.32],S_=[1.14,1.18,1.12,1.18,1.26,1,1.24];function y_(n,t,e,i,r){const s=4*n.warp*(1-n.warp),o=(t==="bend"?(S_[i]||1)*r:M_[i]||1)**(.5-n.warp);n.compliance=(t==="shear"?o*(.81+.34*s):o)*(n.seam?.72:1)*(n.folded?.85:1);const c=(n.length>e?.009:.038)*(t==="bend"?.63:1);return e*(1+n.weight*c*Math.tanh(.37*(n.length/e-1)/c))}function E_(n,t){const e=Uint32Array.from({length:t},(_,g)=>g),i=Math.max(0,2*t-1),r=new Float64Array(6*i),s=new Int32Array(i),a=new Int32Array(i),o=new Int32Array(i);let c=0;const l=(_,g)=>n[_*6+g]+n[_*6+g+3];function u(_,g,p,d){let x=_,S=g-1;for(;x<S;){const M=l(e[x+S>>>1],d);let T=x,C=S;for(;T<=C;){for(;l(e[T],d)<M;)T++;for(;l(e[C],d)>M;)C--;if(T<=C){const R=e[T];e[T++]=e[C],e[C--]=R}}if(p<=C)S=C;else if(p>=T)x=T;else break}}function h(_,g){const p=c++;if(g-_===1)o[p]=a[p]=e[_];else{a[p]=-1;let d=0,x=-1;for(let M=0;M<3;M++){let T=1/0,C=-1/0;for(let R=_;R<g;R++){const E=l(e[R],M);T=Math.min(T,E),C=Math.max(C,E)}C-T>x&&(d=M,x=C-T)}const S=_+g>>>1;u(_,g,S,d),h(_,S),h(S,g),o[p]=Math.min(o[p+1],o[s[p+1]])}s[p]=c}function f(){!c&&t&&h(0,t);for(let _=c-1;_>=0;_--){const g=_*6,p=a[_];if(p>=0)for(let d=0;d<6;d++)r[g+d]=n[p*6+d];else{const d=g+6,x=s[_+1]*6;for(let S=0;S<3;S++)r[g+S]=Math.min(r[d+S],r[x+S]),r[g+3+S]=Math.max(r[d+3+S],r[x+3+S])}}}function m(_,g,p,d,x=t,S=0){const M=_[g],T=_[g+1],C=_[g+2],R=_[g+3]+S,E=_[g+4]+S,y=_[g+5]+S;for(let v=0;v<c;){const b=6*v;if(o[v]>=x||r[b]>R||r[b+1]>E||r[b+2]>y||r[b+3]+S<M||r[b+4]+S<T||r[b+5]+S<C){v=s[v];continue}const P=a[v++];if(P>=0&&d(p,P)===!1)return!1}return!0}return{refit:f,visit:m}}const{abs:Gt,min:Ar,max:$n,sqrt:b_}=Math;function gi(n,t,e,i,r,s=!1){const a=3*e,o=3*i,c=3*r,l=t[a]-t[o],u=t[a+1]-t[o+1],h=t[a+2]-t[o+2],f=t[c]-t[o],m=t[c+1]-t[o+1],_=t[c+2]-t[o+2],g=n[a]-n[o]-l,p=n[a+1]-n[o+1]-u,d=n[a+2]-n[o+2]-h,x=n[c]-n[o]-f,S=n[c+1]-n[o+1]-m,M=n[c+2]-n[o+2]-_,T=u*_-h*m,C=h*f-l*_,R=l*m-u*f,E=p*_-d*m+u*M-h*S,y=d*f-g*_+h*x-l*M,v=g*m-p*f+l*S-u*x,b=p*M-d*S,P=d*x-g*M,A=g*S-p*x,D=$n(Gt(T),Gt(E),Gt(b)),L=$n(Gt(C),Gt(y),Gt(P)),U=$n(Gt(R),Gt(v),Gt(A)),F=$n(D,L,U);function B(H){if(!(H>0&&H<=1.000000001))return 2;const K=l+g*H,et=u+p*H,ft=h+d*H,vt=f+x*H,ht=m+S*H,z=_+M*H,Dt=vt*vt+ht*ht+z*z,Pt=128*Number.EPSILON*$n(1,Gt(t[a]),Gt(t[a+1]),Gt(t[a+2]),Gt(l),Gt(u),Gt(h),Gt(f),Gt(m),Gt(_),H*Gt(g),H*Gt(p),H*Gt(d),H*Gt(x),H*Gt(S),H*Gt(M));if(Dt<=Pt*Pt)return s||K*K+et*et+ft*ft<=Pt*Pt?Ar(1,H):2;const It=(K*vt+et*ht+ft*z)/Dt;return!s&&(It<-1e-8||It>1.00000001)?2:(K-It*vt)**2+(et-It*ht)**2+(ft-It*z)**2<=(Pt*(1+Gt(It)))**2?Ar(1,H):2}const X=$n(Gt(l),Gt(u),Gt(h),Gt(f),Gt(m),Gt(_),Gt(g),Gt(p),Gt(d),Gt(x),Gt(S),Gt(M)),Y=64*Number.EPSILON*X*$n(X,Gt(t[a]),Gt(t[a+1]),Gt(t[a+2]),Gt(n[a]),Gt(n[a+1]),Gt(n[a+2]));if(F===0||!s&&F<=Y){let H=function(et,ft,vt,ht,z,Dt){const Pt=ht*ht+z*z+Dt*Dt;return Pt?B(-(et*ht+ft*z+vt*Dt)/Pt):2};if(s)return 2;const K=Ar(H(l,u,h,g,p,d),H(l-f,u-m,h-_,g-x,p-S,d-M));if(F===0||K<=1)return K}const G=F===D?b:F===L?P:A,ot=F===D?E:F===L?y:v,st=F===D?T:F===L?C:R;if(Gt(st)>Gt(G)+Gt(ot)+F*1e-10)return 2;if(Gt(G)<1e-13*F)return Gt(ot)<1e-13*F?2:B(-st/ot);const V=ot*ot-4*G*st,q=Gt(V)<=$n(1e-13*F,8*Y)*F;if(V<0&&!q)return 2;const Q=-.5*(ot+(ot<0?-1:1)*b_($n(0,V))),O=Ar(B(Q/G),B(st/Q));return q&&O>1?B(-ot/(2*G)):O}function lu(n,t,e,i,r,s,a){return a?Ar(gi(n,t,e,r,s),gi(n,t,i,r,s),gi(n,t,r,e,i),gi(n,t,s,e,i)):Ar(gi(n,t,e,i,r),gi(n,t,e,r,s),gi(n,t,e,s,i))}const{abs:kt,min:ss,max:bn,sqrt:os}=Math;function mi(n,t,e,i,r,s,a,o,c){return n*(r*c-s*o)-t*(i*c-s*a)+e*(i*o-r*a)}function uu(n,t,e,i,r,s,a,o,c,l,u,h,f,m){let _,g;if(kt(l)>=kt(u)&&kt(l)>=kt(h)){if(l===0)return!1;_=(t*c-e*o)/l,g=(r*e-s*t)/l}else kt(u)>=kt(h)?(_=(e*a-n*c)/u,g=(s*n-i*e)/u):(_=(n*o-t*a)/h,g=(i*t-r*n)/h);if(!(g>=-1e-7&&g<=1.0000001))return!1;if(f){if(!(_<=1e-7&&_>=-1.0000001))return!1;m[0]=1+_,m[1]=-_,m[2]=g-1,m[3]=-g}else{if(!(_>=-1e-7&&_+g<=1.0000001))return!1;m[0]=1,m[1]=_+g-1,m[2]=-_,m[3]=-g}return!0}function T_(n){const t=new Int32Array(4),e=new Float64Array(4),i=new Float64Array(4);function r(a,o,c,l,u,h,f,m,_,g,p){t[0]=c,t[1]=l,t[2]=u,t[3]=h;const d=p/os(m*m+_*_+g*g);m*=d,_*=d,g*=d;let x=0,S=0;for(let T=0;T<4;T++){const C=t[T],R=3*C,E=e[T];x+=E*E*o[C],S+=E*(a[R]*m+a[R+1]*_+a[R+2]*g)}if(x<1e-10||S>=f)return!1;let M=0;for(let T=0;T<4;T++)M=bn(M,kt(e[T])*o[t[T]]);M>4*x&&(x=M/4);for(let T=0;T<4;T++){const C=t[T],R=3*C,E=o[C]*e[T]*(f-S)/x;a[R]+=m*E,a[R+1]+=_*E,a[R+2]+=g*E}return!0}function s(a,o,c,l,u,h,f,m,_,g=!1){s.initial=!1;const p=3*l,d=3*u,x=3*h,S=3*f,M=m?x:d,T=m?d:x,C=m?p:d,R=o[p]-o[M],E=o[p+1]-o[M+1],y=o[p+2]-o[M+2],v=o[T]-o[C],b=o[T+1]-o[C+1],P=o[T+2]-o[C+2],A=o[S]-o[M],D=o[S+1]-o[M+1],L=o[S+2]-o[M+2],U=a[p]-a[M]-R,F=a[p+1]-a[M+1]-E,B=a[p+2]-a[M+2]-y,X=a[T]-a[C]-v,Y=a[T+1]-a[C+1]-b,G=a[T+2]-a[C+2]-P,ot=a[S]-a[M]-A,st=a[S+1]-a[M+1]-D,V=a[S+2]-a[M+2]-L,q=mi(R,E,y,v,b,P,A,D,L),Q=mi(U,F,B,v,b,P,A,D,L)+mi(R,E,y,X,Y,G,A,D,L)+mi(R,E,y,v,b,P,ot,st,V),O=mi(U,F,B,X,Y,G,A,D,L)+mi(U,F,B,v,b,P,ot,st,V)+mi(R,E,y,X,Y,G,ot,st,V),H=mi(U,F,B,X,Y,G,ot,st,V),K=bn(kt(R),kt(E),kt(y),kt(v),kt(b),kt(P),kt(A),kt(D),kt(L),kt(U),kt(F),kt(B),kt(X),kt(Y),kt(G),kt(ot),kt(st),kt(V),1e-8),et=bn(K,kt(o[p]),kt(o[p+1]),kt(o[p+2]),kt(a[p]),kt(a[p+1]),kt(a[p+2])),ft=bn(1e-17,96*Number.EPSILON*et*K*K);if(kt(q)>kt(Q)+kt(O)+kt(H)+ft)return!1;if((g||n)&&kt(q)<=ft){const pt=b*L-P*D,bt=P*A-v*L,Mt=v*D-b*A;if(kt(q)<=bn(kt(pt),kt(bt),kt(Mt))*32*Number.EPSILON*et&&(s.initial=uu(R,E,y,v,b,P,A,D,L,pt,bt,Mt,m,e)),s.initial&&n){const N=n(o,l,u,h,f,pt,bt,Mt,m),w=kt(Q)>ft?Q:kt(O)>ft?O:H;if(N*w<0){if(g)return 0;if(r(a,c,l,u,h,f,_,pt,bt,Mt,N))return!0}}}let vt=2;if(bn(kt(q),kt(Q),kt(O),kt(H))<=ft&&(vt=lu(a,o,l,u,h,f,m),!(q||Q||O||H)&&vt>1))return!1;let ht=1;i[0]=0;const z=O*O-3*H*Q;if(H===0){if(O!==0){const pt=-Q/(2*O);pt>0&&pt<1&&(i[ht++]=pt)}}else if(z>0){const pt=-O-(O<0?-1:1)*os(z),bt=pt/(3*H),Mt=Q/pt;ss(bt,Mt)>0&&ss(bt,Mt)<1&&(i[ht++]=ss(bt,Mt)),bn(bt,Mt)>0&&bn(bt,Mt)<1&&(i[ht++]=bn(bt,Mt))}i[ht++]=1;let Dt=q;for(let pt=1;pt<ht;pt++){let bt=i[pt-1],Mt=i[pt];const N=Dt;if(Dt=((H*Mt+O)*Mt+Q)*Mt+q,kt(Dt)<=16*Number.EPSILON*(((kt(H)*Mt+kt(O))*Mt+kt(Q))*Mt+kt(q))&&(Dt=0),N===0)continue;const w=N>0&&Dt>0||N<0&&Dt<0;if(w&&(pt===ht-1||kt(Dt)>ft||bn(kt(q),kt(Q),kt(O),kt(H))<=ft))continue;let k=N,Z=w?0:Dt;for(let W=0;Z!==0&&W<(g?36:25);W++){const At=(bt+Mt)*.5,rt=((H*At+O)*At+Q)*At+q;if(rt===0){bt=Mt=At;break}rt>0==N>0?(bt=At,k=rt):(Mt=At,Z=rt)}const nt=bt+(Mt-bt)*(k/(k-Z));if(!(nt>0&&nt<=1))continue;if(nt>=vt)break;const j=R+nt*U,gt=E+nt*F,_t=y+nt*B,St=v+nt*X,at=b+nt*Y,$=P+nt*G,Et=A+nt*ot,yt=D+nt*st,Ct=L+nt*V;let mt=at*Ct-$*yt,xt=$*Et-St*Ct,Rt=St*yt-at*Et;const Tt=mt*mt+xt*xt+Rt*Rt;if(!Tt){m&&(vt=ss(vt,lu(a,o,l,u,h,f,!0)));continue}if(!(w&&kt(j*mt+gt*xt+_t*Rt)>ss(1e-8,32*Number.EPSILON*et)*os(Tt))&&uu(j,gt,_t,St,at,$,Et,yt,Ct,mt,xt,Rt,m,e)&&!(m&&Tt<1e-18*(St*St+at*at+$*$)*(Et*Et+yt*yt+Ct*Ct)&&bn(kt(gt*$-_t*at),kt(_t*St-j*$),kt(j*at-gt*St))>1.000001*os(Tt)+128*Number.EPSILON*et*os(St*St+at*at+$*$))){if(g)return nt;if(r(a,c,l,u,h,f,_,mt,xt,Rt,N<0?-1:1))return!0}}if(vt>1)return!1;if(g)return vt;const Pt=vt*.975;let It=!1;for(const pt of[l,u,h,f])if(c[pt])for(let bt=3*pt;bt<3*pt+3;bt++)a[bt]!==o[bt]&&(It=!0),a[bt]=o[bt]+(a[bt]-o[bt])*Pt;return It}return s}const{min:Sf,max:fu,abs:_a}=Math;function A_(n,t){const e=new Int32Array(t).fill(-1),i=new Int32Array(n.length);for(let r=0;r<n.length;r++){const s=n[r];i[r]=e[s],e[s]=r}return function(s,a,o,c,l,u,h,f,m){let _=0,g=0;const p=1e-9*fu(_a(u),_a(h),_a(f));for(let d=0;d<=+m;d++){const x=d?c:a,S=d?l:o,M=3*x;for(let T=e[x];T!==-1;T=i[T]){const C=T%3,R=n[T+(C===2?-2:1)],E=n[T+(C===0?2:-1)];if(!(m&&R!==S&&E!==S))for(let y=0;y<(m?1:2);y++){const v=3*(y||m&&R===S?E:R),b=((s[v]-s[M])*u+(s[v+1]-s[M+1])*h+(s[v+2]-s[M+2])*f)*(d?-1:1);_=Sf(_,b),g=fu(g,b)}}}return+(g>p)-+(_<-p)}}function w_(n,t,e,i,r){const s=3*e,a=3*i,o=3*r,c=t[a]-t[s],l=t[a+1]-t[s+1],u=t[a+2]-t[s+2],h=t[o]-t[s],f=t[o+1]-t[s+1],m=t[o+2]-t[s+2],_=l*m-u*f,g=u*h-c*m,p=c*f-l*h,d=n[a]-n[s],x=n[a+1]-n[s+1],S=n[a+2]-n[s+2],M=n[o]-n[s],T=n[o+1]-n[s+1],C=n[o+2]-n[s+2],R=_*(l*C-u*T+x*m-S*f)+g*(u*M-c*C+S*h-d*m)+p*(c*T-l*M+d*f-x*h),E=_*(x*C-S*T)+g*(S*M-d*C)+p*(d*T-x*M);return R>0&&E>0?2:gi(n,t,e,i,r,!0)}function R_(n){const t=n.length,e=new Int32Array(t),i=new Float64Array(t),r=new Float64Array(4*t);function s(u){for(;e[u]!==u;)e[u]=e[e[u]],u=e[u];return u}function a(){e.fill(-1)}function o(u){return e[u]<0&&(e[u]=u,i[u]=1),s(u)}function c(u,h,f,m,_){const g=o(u),p=o(h),d=o(f),x=o(m);e[p]=e[d]=e[x]=g,i[g]=Sf(_,i[g],i[p],i[d],i[x])}function l(u,h,f){r.fill(0);for(let m=0;m<t;m++)if(e[m]>=0){const _=s(m)*4,g=3*m;if(n[m]){if(r[_+3]>=0){const p=1/n[m];for(let d=0;d<3;d++)r[_+d]+=(u[g+d]-h[g+d])*p;r[_+3]+=p}}else{for(let p=0;p<3;p++)r[_+p]=u[g+p]-h[g+p];r[_+3]=-1}}for(let m=0;m<t;m++)if(e[m]>=0&&n[m]){const _=s(m),g=4*_,p=3*m,d=f>=5?0:i[_]*.93,x=r[g+3]<0?1:f>=7?0:1/r[g+3];for(let S=0;S<3;S++){const M=u[p+S]-h[p+S];u[p+S]=h[p+S]+d*M+(1-d)*r[g+S]*x}}}return{clear:a,limit:c,apply:l}}const{min:ke,max:xe,sqrt:va,abs:eo}=Math;function bc(n,t){if(n[2]!=="seam")return!1;const e=3*n[0],i=3*n[1];return(n[3]??(t?Math.hypot(t[e]-t[i],t[e+1]-t[i+1],t[e+2]-t[i+2]):1/0))<1e-5}function C_(n,t){var e,i,r;if(((e=n.tri)==null?void 0:e.length)!==((i=t.tri)==null?void 0:i.length))return!1;if(!((r=n.tri)!=null&&r.length))return!0;if(n.tri!==t.tri){for(let s=0;s<n.tri.length;s++)if(n.tri[s]!==t.tri[s])return!1}if(n.links.length!==t.links.length)return!1;for(let s=0;s<n.links.length;s++){const a=n.links[s],o=t.links[s];if(!(a[2]!=="seam"&&o[2]!=="seam")&&(bc(a,n.rest)!==bc(o,t.rest)||a[0]!==o[0]||a[1]!==o[1]))return!1}return!0}function P_(n,t){const e=n.tri;if(e.length%3)throw new RangeError("Incomplete triangle");const i=[],r=[],s=[],a=new Set,o=Int32Array.from({length:t},(h,f)=>f);function c(h){for(;o[h]!==h;)o[h]=o[o[h]],h=o[h];return h}for(const h of n.links)bc(h,n.rest)&&(o[c(h[0])]=c(h[1]));for(let h=0;h<t;h++)o[h]=c(h);const l=new Uint8Array(t),u=[];for(let h=0;h<e.length;){const f=h;if(h+5<e.length){let g=0;for(let p=3;p<6;p++)g+=+(e[h+p]===e[h]||e[h+p]===e[h+1]||e[h+p]===e[h+2]);g===2&&(h+=3)}h+=3;const m=r.length,_=s.length;for(let g=f;g<h;g+=3)for(let p=0;p<3;p++){const d=e[g+p],x=e[g+(p+1)%3];if(!(Number.isInteger(d)&&d>=0&&d<t))throw new RangeError("Invalid triangle index");l[d]||(l[d]=1,r.push(d));const S=ke(d,x)*t+xe(d,x);a.has(S)||(a.add(S),s.push(d,x)),i.push(d)}u.push(f,h,m,r.length,_,s.length)}for(let h=0;h<t;h++)l[h]||(u.push(e.length,e.length,r.length,r.length+1,s.length,s.length),r.push(h));return{faces:Int32Array.from(i),points:Int32Array.from(r),edges:Int32Array.from(s),tiles:Int32Array.from(u),group:o}}function no(n){let t=new Int32Array(n),e=0;return{clear(){e=0},add(i,r,s,a){if(e+4>t.length){const o=new Int32Array(t.length*2);o.set(t),t=o}t[e++]=i,t[e++]=r,t[e++]=s,t[e++]=a},get size(){return e},get ids(){return t}}}function D_(n,t){const{tiles:e,points:i,edges:r,faces:s,group:a}=P_(n,t),o=new Float64Array(6*t),c=new Float64Array(3*r.length),l=new Float64Array(e.length),u=E_(l,e.length/6),h=[no(4*t),no(16*t)],f=[no(2*t),no(8*t)],m=new Uint8Array(t),_=new Uint8Array(e.length/6),g=o.slice();let p,d,x=!1,S=!1,M=0;function T(E,y){for(let v=e[E+2];v<e[E+3];v++){const b=i[v],P=6*b,A=a[b],D=o[P]-M,L=o[P+1]-M,U=o[P+2]-M,F=o[P+3]+M,B=o[P+4]+M,X=o[P+5]+M;for(let Y=e[y];Y<e[y+1];Y+=3){const G=s[Y],ot=s[Y+1],st=s[Y+2];if(A===a[G]||A===a[ot]||A===a[st])continue;const V=6*G,q=6*ot,Q=6*st;F<ke(o[V],o[q],o[Q])||D>xe(o[V+3],o[q+3],o[Q+3])||B<ke(o[V+1],o[q+1],o[Q+1])||L>xe(o[V+4],o[q+4],o[Q+4])||X<ke(o[V+2],o[q+2],o[Q+2])||U>xe(o[V+5],o[q+5],o[Q+5])||p.add(b,G,ot,st)}}}function C(E,y){if(x&&E<y&&_[y])return;const v=E*6,b=y*6;T(v,b),v!==b&&T(b,v);for(let P=e[v+4];P<e[v+5];P+=2){const A=r[P],D=r[P+1],L=3*P,U=a[A],F=a[D],B=c[L]-M,X=c[L+1]-M,Y=c[L+2]-M,G=c[L+3]+M,ot=c[L+4]+M,st=c[L+5]+M;for(let V=e[b+4];V<(v===b?P:e[b+5]);V+=2){const q=3*V;if(c[q]>G||c[q+3]<B||c[q+1]>ot||c[q+4]<X||c[q+2]>st||c[q+5]<Y)continue;const Q=r[V],O=r[V+1];U===a[Q]||U===a[O]||F===a[Q]||F===a[O]||d.add(A,D,Q,O)}}}function R(E,y,v){const b=(M-v)*.5;if(x){let A=0;for(;A<E.length;A++){const D=A+A-A%3,L=ke(E[A],y[A]),U=xe(E[A],y[A]);if(L<o[D]-b||U>o[D+3]+b||!m[A/3|0]&&(L<g[D]-b||U>g[D+3]+b))break}if(A===E.length)return!1}if(x=!1,S){let A=0;for(let D=0;D<t;D++){const L=D*3,U=L*2;let F=0;for(;F<3&&!(xe(E[L+F],y[L+F])>g[U+F+3]+b||ke(E[L+F],y[L+F])<g[U+F]-b);F++);if(m[D]=+(F<3),A+=m[D],A>.21*t)break}if(!A)return!1;x=A<=.21*t}S=!0,x||(M=v+.26);const P=x?f:h;p=P[0],d=P[1],p.clear(),d.clear();for(let A=0;A<E.length;A++){const D=A+A-A%3;o[D]=ke(E[A],y[A]),o[D+3]=xe(E[A],y[A])}x||g.set(o);for(let A=0;A<r.length;A+=2){const D=6*r[A],L=6*r[A+1],U=3*A;for(let F=0;F<3;F++)c[U+F]=ke(o[D+F],o[L+F]),c[U+F+3]=xe(o[D+3+F],o[L+3+F])}for(let A=0;A<e.length;A+=6){const D=e[A],L=e[A+1];if(x){let U=D===L?m[i[e[A+2]]]:0;for(let F=D;F<L;F++)U|=m[s[F]];_[A/6]=U}for(let U=0;U<3;U++){let F=1/0,B=-1/0;for(let X=D;X<L;X++){const Y=6*s[X]+U;F=ke(F,o[Y]),B=xe(B,o[Y+3])}if(D===L){const X=6*i[e[A+2]]+U;F=o[X],B=o[X+3]}l[A+U]=F,l[A+3+U]=B}}u.refit();for(let A=0;A<e.length;A+=6)(!x||_[A/6])&&u.visit(l,A,A/6,C,x?_.length:A/6+1,M);return!0}return{update:R,base:h,extra:f,moved:m,get partial(){return x}}}function yf(){return{candidatePairs:0,faceContacts:0,edgeContacts:0,swept:0,refits:0,limited:0,rejected:0}}function hu(n,t){const e=D_(n,t.length),i=T_(A_(n.tri,t.length)),r=yf(),s=[new Uint8Array(t.length),new Uint8Array(t.length)],a=R_(t);let o=s[0];function c(){r.candidatePairs=r.faceContacts=r.edgeContacts=r.swept=r.refits=r.limited=r.rejected=0}let l=0;function u(f,m,_,g,p,d,x,S,M,T){const C=p*3,R=d*3,E=x*3,y=S*3,v=M?C:E;let b=!0;for(let P=0;P<3;P++){const A=M?ke(f[C+P],f[R+P],m[C+P],m[R+P]):ke(f[C+P],m[C+P]),D=M?xe(f[C+P],f[R+P],m[C+P],m[R+P]):xe(f[C+P],m[C+P]),L=M?ke(f[E+P],f[y+P],m[E+P],m[y+P]):ke(f[R+P],f[E+P],f[y+P],m[R+P],m[E+P],m[y+P]),U=M?xe(f[E+P],f[y+P],m[E+P],m[y+P]):xe(f[R+P],f[E+P],f[y+P],m[R+P],m[E+P],m[y+P]);if(A>U+g||L>D+g)return;(A>U||L>D)&&(b=!1)}if(T){if(!b)return;const P=i(f,m,t,p,d,x,S,M,g,!0);if(P===!1||!(t[p]||t[d]||t[x]||t[S]))return;a.limit(p,d,x,S,P),l=xe(l,g),r.limited++}else if(b&&i(f,m,t,p,d,x,S,M,g))r.swept++,l=xe(l,g);else{const P=f[R]-f[v],A=f[R+1]-f[v+1],D=f[R+2]-f[v+2],L=f[y]-f[E],U=f[y+1]-f[E+1],F=f[y+2]-f[E+2],B=f[C]-f[E],X=f[C+1]-f[E+1],Y=f[C+2]-f[E+2],G=P*P+A*A+D*D,ot=L*L+U*U+F*F,st=P*L+A*U+D*F,V=B*P+X*A+Y*D,q=B*L+X*U+Y*F,Q=G*ot-st*st;let O,H,K,et;if(M){if(ke(G,ot)<1e-12)return;let k=Q>1e-12?ke(1,xe(0,(st*q-ot*V)/Q)):0;const Z=ke(1,xe(0,(q+k*st)/ot));k=ke(1,xe(0,(st*Z-V)/G)),O=1-k,H=k,K=Z-1,et=-Z}else if(Q<1e-12||(H=(q*st-ot*V)/Q,et=(V*st-G*q)/Q,O=1,K=-1-H-et,xe(H,K,et)>1e-6))return;let ft=f[C]*O+f[R]*H+f[E]*K+f[y]*et,vt=f[C+1]*O+f[R+1]*H+f[E+1]*K+f[y+1]*et,ht=f[C+2]*O+f[R+2]*H+f[E+2]*K+f[y+2]*et;const z=ft*ft+vt*vt+ht*ht;if(z>=g*g)return;const Dt=va(z);if(Dt<1e-8){ft=m[C]*O+m[R]*H+m[E]*K+m[y]*et,vt=m[C+1]*O+m[R+1]*H+m[E+1]*K+m[y+1]*et,ht=m[C+2]*O+m[R+2]*H+m[E+2]*K+m[y+2]*et;let k=va(ft*ft+vt*vt+ht*ht);if(k<1e-8&&(ft=A*F-D*U,vt=D*L-P*F,ht=P*U-A*L,k=va(ft*ft+vt*vt+ht*ht),k<1e-8))return;ft/=k,vt/=k,ht/=k}else ft/=Dt,vt/=Dt,ht/=Dt;const Pt=O*O*t[p]+H*H*t[d]+K*K*t[x]+et*et*t[S];if(Pt<1e-9)return;const It=xe(Pt,.25*xe(eo(O)*t[p],eo(H)*t[d],eo(K)*t[x],eo(et)*t[S])),pt=(g-Dt)/It,bt=pt*O*t[p],Mt=pt*H*t[d],N=pt*K*t[x],w=pt*et*t[S];f[C]+=ft*bt,f[C+1]+=vt*bt,f[C+2]+=ht*bt,f[R]+=ft*Mt,f[R+1]+=vt*Mt,f[R+2]+=ht*Mt,f[E]+=ft*N,f[E+1]+=vt*N,f[E+2]+=ht*N,f[y]+=ft*w,f[y+1]+=vt*w,f[y+2]+=ht*w,l=xe(l,g-Dt)}o[p]=o[d]=o[x]=o[S]=1,_[p]=_[d]=_[x]=_[S]=1,M?r.edgeContacts++:r.faceContacts++}function h(f,m,_,g,p){let d=0;for(let x=0;x<18;x++){e.update(f,m,g)&&r.refits++;const{base:S,extra:M,moved:T,partial:C}=e;r.candidatePairs=(S[0].size+S[1].size+(C?M[0].size+M[1].size:0))/4;const R=x>=2?x:0,E=s[1-x%2];o=s[x%2],o.fill(0),a.clear(),l=0;for(let b=0;b<2;b++)for(let P=0;P<=+C;P++){const A=(P?M:S)[b],D=A.ids;for(let L=0;L<A.size;L+=4){const U=D[L],F=D[L+1],B=D[L+2],X=D[L+3];x&&!(E[U]|E[F]|E[B]|E[X])||C&&P!==(T[U]|T[F]|T[B]|T[X])||u(f,m,_,g,U,F,B,X,!!b,R)}}const y=n.tri;let v=!1;for(let b=0;b<y.length;b+=3){const P=y[b],A=y[b+1],D=y[b+2];if(x&&!(E[P]|E[A]|E[D]|o[P]|o[A]|o[D])||!(t[P]||t[A]||t[D]))continue;const L=w_(f,m,P,A,D);L>1||(a.limit(P,A,D,D,L),o[P]=o[A]=o[D]=1,_[P]=_[A]=_[D]=1,r.limited++,v=!0,l=xe(l,g))}if(!l)return d;(R||v)&&a.apply(f,m,x),p&&p(o),d=xe(d,l)}return r.rejected++,f.set(m),!1}return{solve:h,stats:r,reset:c}}const{min:vi,max:qi,sqrt:gn,exp:xa,imul:Ma,floor:Vi}=Math,lo=(n,t,e)=>vi(e,qi(t,n)),L_=981,Sa={stretch:0,shear:1,bend:2,seam:3},xo=[[.036,.49,3.7,545,10,.27,.54],[.112,1.3,12.9,434,8.1,.18,.43],[.057,.69,6.1,471,12,.38,.64],[.083,1.02,8.7,402,9.2,.31,.55],[.165,1.49,15.6,368,8.5,.24,.32],[.195,1.63,12.5,337,10.6,.34,.52],[.041,.73,6.4,490,9.7,.3,.41]];function du(n,t){if(!Number.isInteger(t)||t<1||n.rest.length!==3*t||n.pins&&n.pins.length!==t||n.regions&&n.regions.length!==t)throw new RangeError("Cloth vertex layout changed. Rebuild the solver.");for(let e=0;e<3*t;e++)if(!Number.isFinite(n.rest[e]))throw new RangeError("Invalid fit coordinate")}function pu(n){return{start:new Uint32Array(n),end:new Uint32Array(n),compliance:new Float32Array(n),lambda:new Float32Array(n),current:new Float32Array(n),goal:new Float32Array(n)}}function Tc(n,t,e){const i=n[t]-n[e],r=n[t+1]-n[e+1],s=n[t+2]-n[e+2];return gn(i*i+r*r+s*s)}function ya(n,t,e,i,r){const{start:s,end:a,current:o,compliance:c,lambda:l}=e,u=r?-1:1,h=r?-1:s.length;for(let f=r?s.length-1:0;f!==h;f+=u){const m=s[f],_=a[f],g=n[_]-n[m],p=n[_+1]-n[m+1],d=n[_+2]-n[m+2],x=gn(g*g+p*p+d*d);if(x<1e-7)continue;const S=t[m/3],M=t[_/3],T=c[f]*i,C=(x-o[f]-T*l[f])/(S+M+T);l[f]+=C;const R=S*C/x,E=M*C/x;n[m]+=R*g,n[m+1]+=R*p,n[m+2]+=R*d,n[_]-=E*g,n[_+1]-=E*p,n[_+2]-=E*d}}function I_(n){const t=1<<Math.ceil(Math.log2(qi(128,4*n))),e=t-1,i=new Int32Array(t),r=new Int32Array(n),s=(a,o,c)=>(Ma(a,73856093)^Ma(o,19349663)^Ma(c,83492791))&e;return function(o,c,l,u,h){i.fill(-1);const f=.5/h,m=h*h;for(let _=0,g=0;_<n;_++,g+=3){const p=o[g],d=o[g+1],x=o[g+2],S=l[_],M=Vi(p*f-.5),T=Vi(d*f-.5),C=Vi(x*f-.5);for(let E=0;E<8;E++){const y=s(M+(E&1),T+(E>>1&1),C+(E>>2));for(let v=i[y];v!==-1;v=r[v]){if(l[v]===S)continue;const b=3*v,P=c[_]+c[v];if(P<1e-7)continue;let A=o[b]-o[g],D=o[b+1]-o[g+1],L=o[b+2]-o[g+2];const U=A*A+D*D+L*L;if(U>=m)continue;const F=u[b]-u[g],B=u[b+1]-u[g+1],X=u[b+2]-u[g+2],Y=F*F+B*B+X*X;if(Y<=m*4)continue;let G=gn(U);G<1e-5&&(A=F,D=B,L=X,G=gn(Y));const ot=.86*(h-gn(U))/(P*G),st=c[_]*ot,V=c[v]*ot;o[g]-=st*A,o[g+1]-=st*D,o[g+2]-=st*L,o[b]+=V*A,o[b+1]+=V*D,o[b+2]+=V*L}}const R=s(Vi(o[g]*f),Vi(o[g+1]*f),Vi(o[g+2]*f));r[_]=i[R],i[R]=_}}}function Ef(n,t,e,i,r,s){const a=e.length/3,[o,c,l]=xo[t.mat]||xo[0],u=[o*r,c*r,l*r*s.compliance,.0018],h=x_(n,t),f={};for(let m=0;m<n.links.length;m++){const _=n.links[m],g=_[0],p=_[1],d=Sa[_[2]];if(!(g>=0&&g<a&&p>=0&&p<a&&Number.isInteger(g)&&Number.isInteger(p)&&Number.isInteger(d)))throw new RangeError("Invalid cloth link");const x=g*3,S=p*3;let M=_[3]??Tc(e,x,S);if(!Number.isFinite(M)||M<0)throw new RangeError("Invalid rest length");let T=u[d];if(h&&_[3]==null&&d!==Sa.seam&&M>1e-5&&h(g,p,f))M=y_(f,_[2],M,t.mat,s.grain),T*=f.compliance;else if(d===Sa.bend&&s.grain!==1&&M>1e-5){const C=vi(1,((e[x+1]-e[S+1])/M)**2);T*=s.grain**(.5-C)}i.goal[m]=M,i.compliance[m]=T}}const bf=n=>JSON.stringify([n.kind,n.mat,n.weight,n.dims]);function P1(n,t){const{links:e,rest:i}=n,r={links:e,rest:i,key:bf(t),goal:new Float32Array(e.length),compliance:new Float32Array(e.length)},s=lo(Number(t.weight)||360,125,600)/360,a=i instanceof Float32Array?i:new Float32Array(i);return Ef(n,t,a,r,s,Wr(t)),r}function D1(n,t,e={}){var Q;const i=n.rest.length/3;du(n,i);const r=new Float32Array(n.rest),s=new Float32Array(3*i),a=new Float32Array(3*i),o=new Float32Array(3*i),c=r.slice(),l=r.slice(),u=new Float32Array(i),h=new Float32Array(i),f=new Int8Array(i),m=new Uint8Array(i),_=I_(i),g=r.slice(),p=yf();let d=(Q=n.tri)!=null&&Q.length?hu(n,u):null,x=pu(n.links.length),S=!1;const M=c.slice();let T=x.current.slice(),C=0,R=0,E=0,y=0,v=!1,b=-1,P=[],A=[0,0,0];function D(O,H){var bt,Mt;const K=xo[e.mat]||xo[0],et=lo(Number(e.weight)||360,125,600)/360,[,,,ft,vt,ht,z]=K,Dt=Wr(e);E=z+.14*(et-1)+Dt.skin,C=vt/gn(et),R=ht,y=ft/gn(et),l.set(O.rest),S=!1;for(let N=0;N<i;N++){const w=lo(((bt=O.pins)==null?void 0:bt[N])||0,0,1);u[N]=1-w,h[N]=3100*w/qi(1e-4,1-w),f[N]=((Mt=O.regions)==null?void 0:Mt[N])??0,f[N]!==f[0]&&(S=!0)}const Pt=x.start.length!==O.links.length;Pt&&(x=pu(O.links.length),T=x.current.slice());const It=O.fitMetric,pt=It&&It.rest===O.rest&&It.links===O.links&&It.key===bf(e);if(pt?(x.goal.set(It.goal),x.compliance.set(It.compliance)):Ef(O,e,l,x,et,Dt),H||!pt||Pt||n.links!==O.links)for(let N=0;N<O.links.length;N++){const w=O.links[N],k=3*w[0],Z=3*w[1];H?x.current[N]=x.goal[N]:(Pt||x.start[N]!==k||x.end[N]!==Z)&&(x.current[N]=Tc(c,k,Z)),x.start[N]=k,x.end[N]=Z}v=!H}function L(O,H=t,K=e){var ft;du(O,i);let et=0;for(const vt of["chest","waist","hip"]){const ht=(H==null?void 0:H[vt])-(t==null?void 0:t[vt]);Number.isFinite(ht)&&(et=qi(et,Math.abs(ht)))}if(t=H,e=K,D(O,!1),C_(n,O)||(d=(ft=O.tri)!=null&&ft.length?hu(O,u):null),n=O,et>3){const vt=vi(.65,3/et);for(let ht=0;ht<r.length;ht++)r[ht]=l[ht]+(r[ht]-c[ht])*vt,s[ht]*=vt;c.set(l),x.current.set(x.goal),v=!1,G(),d&&(d.reset(),d.solve(r,l,m,E*.3,G)===!1&&(s.fill(0),G()))}b>=0&&(P=U(b))}function U(O){const H=[];for(let K=0;K<i;K++){if(!u[K]||f[K]!==f[O])continue;const et=Tc(l,3*K,3*O)/10;et<1&&H.push(3*K,u[K]*(1-et*et)**2)}return H}function F(O,H){if(H==null){b=-1,P=[];return}if(!(Number.isInteger(O)&&O>=0&&O<i))throw new RangeError("Invalid grab point");!Number.isFinite(H[0])||!Number.isFinite(H[1])||!Number.isFinite(H[2])||(O!==b&&(P=U(O)),b=O,A[0]=H[0],A[1]=H[1],A[2]=H[2])}function B(O){const H=3*b;let K=A[0]-c[H],et=A[1]-c[H+1],ft=A[2]-c[H+2];const vt=vi(1,15/(gn(K*K+et*et+ft*ft)||1));K=c[H]+vt*K-r[H],et=c[H+1]+vt*et-r[H+1],ft=c[H+2]+vt*ft-r[H+2];const ht=vi(1-xa(-47*O),130*O/(gn(K*K+et*et+ft*ft)||1));for(let z=0;z<P.length;z+=2){const Dt=P[z],Pt=P[z+1]*ht;r[Dt]+=Pt*K,r[Dt+1]+=Pt*et,r[Dt+2]+=Pt*ft}}const X=new Float32Array(3);function Y(O,H,K,et,ft){return X[0]=O,X[1]=H,X[2]=K,t.project(X,0,et,ft)}function G(O){if(t!=null&&t.project)for(let H=0,K=0;H<i;H++,K+=3){if(O&&!O[H])continue;const et=r[K],ft=r[K+1],vt=r[K+2],ht=f[H],z=t.shoulder?lo((ft+11)*.25,0,1):0;if(!z){t.project(r,K,ht,E)&&(m[H]=1);continue}const Dt=z*(ht===2?.9:.74),Pt=E+z*(ht===2?.83:.75);r[K+1]=ft-Dt;const It=t.project(r,K,ht,Pt);if(r[K+1]=ft,!It||(m[H]=1,ft>3))continue;const pt=r[K]-et,bt=r[K+2]-vt,Mt=ft-Dt;let N=0,w=vi(3.5-Mt,gn(pt*pt+bt*bt)),k=pt*pt+bt*bt,Z=r[K],nt=ft,j=r[K+2];const gt=.61803398875;let _t=w*(1-gt),St=w*gt;Y(et,Mt+_t,vt,ht,Pt);let at=(X[0]-et)**2+_t*_t+(X[2]-vt)**2;at<k&&(k=at,Z=X[0],nt=ft+_t,j=X[2]),Y(et,Mt+St,vt,ht,Pt);let $=(X[0]-et)**2+St*St+(X[2]-vt)**2;$<k&&(k=$,Z=X[0],nt=ft+St,j=X[2]);for(let Et=0;Et<22&&w-N>14e-5;Et++){const yt=at<$;yt?(w=St,St=_t,$=at,_t=w-gt*(w-N)):(N=_t,_t=St,at=$,St=N+gt*(w-N));const Ct=yt?_t:St;Y(et,Mt+Ct,vt,ht,Pt);const mt=(X[0]-et)**2+Ct*Ct+(X[2]-vt)**2;mt<k&&(k=mt,Z=X[0],nt=ft+Ct,j=X[2]),yt?at=mt:$=mt}r[K]=Z,r[K+1]=nt,r[K+2]=j}}function ot(O){const H=1-xa(-26*O);let K=0;for(let et=0,ft=0;et<i;et++,ft+=3){const vt=l[ft]-c[ft],ht=l[ft+1]-c[ft+1],z=l[ft+2]-c[ft+2],Dt=vt*vt+ht*ht+z*z;K=qi(K,Dt);const Pt=1-.31*u[et]/(1+Dt/80),It=Dt<1e-7?1:H;r[ft]+=Pt*It*vt,r[ft+1]+=Pt*It*ht,r[ft+2]+=Pt*It*z,c[ft]+=It*vt,c[ft+1]+=It*ht,c[ft+2]+=It*z}for(let et=0;et<x.current.length;et++){const ft=x.goal[et]-x.current[et];K=qi(K,ft*ft),x.current[et]+=ft*H}K<1e-6&&(c.set(l),x.current.set(x.goal),v=!1)}function st(O,H=!1){d&&g.set(r);const K=v&&d;K&&(M.set(c),T.set(x.current)),v&&ot(O),o.set(r);const et=O*O,ft=xa(-C*O),vt=1/(3600*et);for(let ht=0,z=0;ht<i;ht++,z+=3){if(!u[ht]){r[z]=c[z],r[z+1]=c[z+1],r[z+2]=c[z+2];continue}const Dt=1/(1+et*(h[ht]+y)),Pt=1/(1+et*(h[ht]+.38*y));r[z]=c[z]+(r[z]-c[z]+s[z]*O*ft)*Pt,r[z+1]=c[z+1]+(r[z+1]-c[z+1]+s[z+1]*O*ft-L_*et)*Dt,r[z+2]=c[z+2]+(r[z+2]-c[z+2]+s[z+2]*O*ft)*Pt}if(m.fill(0),x.lambda.fill(0),b>=0&&B(O),ya(r,u,x,vt,!1),ya(r,u,x,vt,!0),G(),S&&_(r,u,f,c,2*E),ya(r,u,x,vt,!1),G(),d&&d.solve(r,g,m,E*.3,G)===!1){if(K&&(c.set(M),x.current.set(T),v=!0),!H)st(O*.5,!0),st(O*.5,!0);else for(let ht=0;ht<s.length;ht++)m[ht/3|0]&&(s[ht]*=.25);return}for(let ht=0,z=0;ht<i;ht++,z+=3){const Dt=r[z]-o[z],Pt=r[z+1]-o[z+1],It=r[z+2]-o[z+2],pt=gn(Dt*Dt+Pt*Pt+It*It),bt=u[ht]?(m[ht]?1-R:1)*vi(1/O,175/(pt||1)):0;s[z]=Dt*bt,s[z+1]=Pt*bt,s[z+2]=It*bt}}let V=.5;function q(O=1/60){if(!Number.isFinite(O)||O<=0)return 0;d==null||d.reset(),V+=vi(2,O*60);const H=Vi(V);if(V-=H,!H)return 0;a.set(r);for(let et=0;et<H;et++)st(1/60);let K=0;for(let et=0;et<r.length;et+=3){const ft=r[et]-a[et],vt=r[et+1]-a[et+1],ht=r[et+2]-a[et+2];K=qi(K,ft*ft+vt*vt+ht*ht)}return gn(K)}return D(n,!0),G(),{positions:r,step:q,retarget:L,grab:F,get contactStats(){return(d==null?void 0:d.stats)??p}}}const U_=["#303038","#e9e2d6","#26344d"];function N_(n){return n.kind==="hoodie"&&n.color===0?"#212225":U_[n.color]}const{ceil:F_,cos:mu,floor:O_,hypot:Tf,max:ti,min:Sr,PI:Ea,sin:_r}=Math,Xe=10,$i=.38,yr=65,gu=[22,20],vr=[[.55,-.08,.48],[.55,.08,.51],[.5,.145,1.32],[.39,.145,.85],[.35,.095,.47],[.34,.015,.13],[.23,.015,.045]],ba=[[0,.31,.48],[.06,.335,1.3],[.17,.33,.75],[.24,.31,.42],[.32,.336,.9],[1.37,.328,.62],[1.45,.326,1.33],[1.5,.275,.48],[1.5,.03,.28]];function B_(n,t,e,i,r){if(n.visible===!1)return;const s=n.geometry||n,a=s.attributes.position.array,o=s.index.array,c=Sr(...t),l=ti(...t);for(let u=0;u<o.length;u+=3){const h=o[u]*3,f=o[u+1]*3,m=o[u+2]*3,_=r*a[h],g=r*a[f],p=r*a[m],d=Sr(_,g,p),x=ti(_,g,p);if(d>l||x<c)continue;const S=a[h+1],M=a[f+1],T=a[m+1],C=ti(1,F_((e-ti(S,M,T))/$i)),R=Sr(yr-1,O_((e-Sr(S,M,T))/$i));if(C>R)continue;const E=g-_,y=M-S,v=p-_,b=T-S,P=E*b-y*v;if(Math.abs(P)<1e-7)continue;const A=a[f+2]-a[h+2],D=a[m+2]-a[h+2],L=Sr(.85,.39*Tf(1,(b*A-y*D)/P,(E*D-v*A)/P));for(let U=C;U<=R;U++){if(t[U]<d||t[U]>x)continue;const F=t[U]-_,B=e-U*$i-S,X=(F*b-B*v)/P,Y=(B*E-F*y)/P;if(X<-1e-4||Y<-1e-4||X+Y>1.0001)continue;const G=r*((1-X-Y)*a[h+2]+X*a[f+2]+Y*a[m+2]);i[U]=ti(i[U],G+L)}}}function z_(n,t,e=!1){const i=new In,r=[],s=44,a=vr.length+s+ba.length,o=2*a*Xe,c=new Float32Array(o*3),l=new Float32Array(o*3),u=new Te(c,3).setUsage(Oc),h=new Te(l,3);for(let D=0;D<2;D++)for(let L=0;L<a-1;L++)if(L!==vr.length-1)for(let U=0;U<Xe;U++){const F=(D*a+L)*Xe,B=F+U,X=F+(U+1)%Xe;r.push(B,X,B+Xe,B+Xe,X,X+Xe)}i.setAttribute("position",u),i.setAttribute("color",h),i.setIndex(new Rs(r,1));const f=new _n(i,new ms({side:ln,vertexColors:!0,roughness:.65}));f.name="Hood drawcords",f.castShadow=f.receiveShadow=!0,f.frustumCulled=!1;function m(D){const L=new ie(7895162),U=D.clone().multiplyScalar(D.g>.45?.82:1.7);for(let F=0;F<2;F++)for(let B=0;B<a;B++){const X=B<vr.length?vr[B]:ba[B-vr.length-s],Y=X?L:U;for(let G=0;G<Xe;G++){const ot=X?X[2]:.95+.14*_r(G*Ea*4/Xe-B*2.1);h.setXYZ((F*a+B)*Xe+G,Y.r*ot,Y.g*ot,Y.b*ot)}}h.needsUpdate=!0}const _=new ut,g=new ut,p=new ut,d=new ut,x=new ut,S=new ut,M=new ut,T=Array.from({length:Xe},(D,L)=>mu(2*Ea*L/Xe)),C=Array.from({length:Xe},(D,L)=>_r(2*Ea*L/Xe)),R=new Float32Array(yr),E=R.slice(),y=R.slice(),v=R.slice(),b=Array.from({length:s+1},()=>new ut);function P(D,L,U,F){x.set(1,0,0).addScaledVector(U,-U.x).normalize(),S.crossVectors(U,x);for(let B=0;B<Xe;B++){const X=(D*Xe+B)*3,Y=T[B]*F,G=C[B]*F;c[X]=L.x+Y*x.x+G*S.x,c[X+1]=L.y+Y*x.y+G*S.y,c[X+2]=L.z+Y*x.z+G*S.z}}function A(){const D=n[1][0].attributes.position.getX(n[1][1])>=n[0][0].attributes.position.getX(n[0][1])?1:-1;for(let L=0;L<2;L++){const[U,F]=n[L],B=L?1:-1;_.fromBufferAttribute(U.attributes.position,F),g.fromBufferAttribute(U.attributes.normal,F),g.z*D<0&&g.negate(),g.z=D*ti(.41,D*g.z),g.normalize();let X=L*a;for(const[O,H]of vr)M.copy(_).addScaledVector(g,H),P(X++,M,g,O);const Y=e?1.78:.13;d.set(0,-1,-D*Y).normalize();const G=ti(-1,Sr(1,d.dot(g))),ot=Math.acos(G),st=.71;d.addScaledVector(g,-G).normalize(),b[0].copy(_);for(let O=1;O<=5;O++){const H=ot*(O-1)/4;b[O].copy(_).addScaledVector(g,.38+st*_r(H)).addScaledVector(d,st*(1-mu(H)))}M.copy(b[5]);const V=D*M.x,q=M.y,Q=D*M.z;for(let O=0;O<yr;O++){const H=O*$i/gu[L];R[O]=V+B*H*((e?2.25:1.35)+.64*_r(H*4.8+B*.54))+.38*_r(3.1*H),y[O]=Q-Y*O*$i}for(const O of t)B_(O,R,q,y,D);E.set(y);for(let O=0;O<13;O++)for(let H=1;H<yr-1;H++)E[H]=ti(y[H],.5*(E[H-1]+E[H+1]));v[0]=.38+8*st*_r(ot/8);for(let O=1;O<yr;O++)v[O]=v[O-1]+Tf(R[O]-R[O-1],$i,E[O]-E[O-1]);for(let O=6,H=1;O<=s;O++){const K=v[0]+(gu[L]-1.5-v[0])*(O-5)/(s-5);for(;H<yr-1&&v[H]<K;)H++;const et=(K-v[H-1])/(v[H]-v[H-1]);b[O].set(D*(R[H-1]+et*(R[H]-R[H-1])),q-$i*(H-1+et),D*(E[H-1]+et*(E[H]-E[H-1])))}p.copy(b[s]);for(let O=0;O<s;O++)d.subVectors(b[O+1],b[ti(0,O-1)]).normalize(),P(X++,b[O],d,.3);d.subVectors(p,b[s-2]).normalize();for(const[O,H]of ba)M.copy(p).addScaledVector(d,O),P(X++,M,d,H)}u.needsUpdate=!0,i.computeVertexNormals()}return{mesh:f,update:A,style:m}}const{min:Tn,max:Ei,sin:k_,cos:_u,PI:vu,floor:H_,sqrt:Ta,abs:xu}=Math;function V_(){const i=new Float32Array(1395),r=new Uint8Array(1395),s=new Int32Array(3*1395).fill(-1),a=[],o=[];let c=1395;function l(E,y,v){s[v]=c++,a.push(E),o.push(y)}for(let E=0;E<31;E++)for(let y=0;y<45;y++){const v=E*45+y;y+1<45&&l(v,v+1,v*3),E+1<31&&l(v,v+45,v*3+1),y+1<45&&E+1<31&&l(v+1,v+45,v*3+2)}const u=new Float32Array(c-1395),h=new Float32Array(1395*2),f=new Float32Array(1395),m=new Float32Array(c*3),_=new Float32Array(c*3),g=new Float32Array(c),p=[],d=[];for(let E=0;E<1395;E++)h[2*E]=E%45/2-11,h[2*E+1]=10+H_(E/45)/2;function x(E,y,v,b,P,A){const D=r[E],L=r[y],U=r[v];if(D+L+U===3){d.push(E,y,v);return}!D&&!L&&!U||(p.length=0,D&&p.push(E),D!==L&&p.push(s[b]),L&&p.push(y),L!==U&&p.push(s[P]),U&&p.push(v),U!==D&&p.push(s[A]),d.push(p[0],p[1],p[2]),p.length===4&&d.push(p[0],p[2],p[3]))}let S,M,T;function C(E,y,v=35){if(E===S&&y===M&&v===T)return!1;S=E,M=y,T=v,d.length=0;for(let b=0;b<1395;b++){const P=h[2*b+1],A=h[2*b],D=Ei(0,Tn(1,1-(24.94-P)/y)),L=Tn(1,D/.69),U=E*(.58+.42*L*(.42+.58*L)),F=Tn(P-(24.94-y),24.94-P,U-xu(A));_[3*b]=A*v/(2*E),_[3*b+1]=D*v*.57,g[b]=Ei(0,Tn(Tn(D,1-D)*v*.57,(U-xu(A))*v/(2*E))),i[b]=F,r[b]=+(F>0);const B=A/U;f[b]=.33+k_(vu*D)*(.53+.096*_u(B*vu)+.1*_u(B*7));const X=.79+.21*Tn(1,Ei(0,F/.38));m.fill(X,3*b,3*b+3)}for(let b=0;b<a.length;b++){const P=a[b],A=o[b],D=i[P],L=i[A];u[b]=r[P]===r[A]?.5:Ei(.003,Tn(.997,D/(D-L)));for(let U=0;U<2;U++)_[(1395+b)*3+U]=_[3*P+U]*(1-u[b])+_[3*A+U]*u[b];m.fill(.79,(1395+b)*3,(1395+b+1)*3)}for(let b=0;b+1<31;b++)for(let P=0;P+1<45;P++){const A=b*45+P,D=A+1,L=A+45;x(A,L,D,3*A+1,3*A+2,3*A),x(D,L,L+1,3*A+2,3*L,3*D+1)}return!0}function R(E,y){for(let v=0;v<1395;v++)y(E,3*v,h[v*2+1],h[v*2],f[v]);for(let v=0;v<u.length;v++){const b=3*a[v],P=3*o[v],A=3*(1395+v),D=u[v];E[A]=E[b]+D*(E[P]-E[b]),E[A+1]=E[b+1]+D*(E[P+1]-E[b+1]),E[A+2]=E[b+2]+D*(E[P+2]-E[b+2])}}return{ids:d,count:c,colors:m,render:R,resize:C,flat:_,sewing:g}}function G_(){const n=[],t=[],e=new Map;function i(s,a){const o=[];for(let c=0;c<s.length;c++){const[l,u]=s[c],[h,f]=s[(c+1)%s.length],m=a(l,u),_=a(h,f);m>=0&&o.push([l,u]),m*_<0&&o.push([l+(h-l)*m/(m-_),u+(f-u)*m/(m-_)])}return o}for(let s=0;s<3;s++){const a=7.9+.4*s;for(let o=7;o<=8;o++)for(let c=2;c<=3;c++)for(const l of[1,-1]){let u=[[2.68,a],[2.68,a+.24],[3.75-s*.33,a+.24],[4-s*.33,a]];for(const f of[m=>m-c,m=>c+1-m,(m,_)=>_-o,(m,_)=>o+1-_,(m,_)=>l*(o+c+1-_-m)])u=i(u,f);if(u.length<3)continue;const h=u.map(([f,m])=>{const _=Math.round(f*1e6)+"/"+Math.round(m*1e6);return e.has(_)||(e.set(_,n.length/2),n.push(f,m)),e.get(_)});for(let f=2;f<u.length;f++){const m=h[0],_=h[f-1],g=h[f];m!==_&&m!==g&&_!==g&&t.push(m,_,g)}}}function r(s,a){for(let o=0;o<n.length;o+=2)a(s,3*o/2,n[o+1],n[o],.11)}return{ids:t,count:n.length/2,render:r}}function W_({torso:n,tri:t}){var f,m,_;const e=new Uint8Array(n.length*48);for(let g=7;g<=25;g++)for(let p=-11;p<=11;p++){const d=n[g][(p+48)%48];d>=0&&(e[d]=1)}const i=[],r=Array.from(e,()=>[]);for(let g=0;g<t.length;g+=3){const p=t[g],d=t[g+1],x=t[g+2];if(!e[p]&&!e[d]&&!e[x])continue;const S=i.length;i.push(3*p,3*d,3*x),(f=r[p])==null||f.push(S),(m=r[d])==null||m.push(S),(_=r[x])==null||_.push(S)}const s=r.map((g,p)=>e[p]?{id:p*3,ring:g}:null).filter(Boolean),a=new Float32Array(i.length),o=new Float32Array(i.length),c=new Float32Array(e.length*3),l=new Float32Array(e.length*3),u=l.slice();function h(g,p){for(const{id:d,ring:x}of s){let S=g[d];for(const M of x)for(let T=M;T<M+3;T++)e[i[T]/3]&&(S=Tn(S,g[i[T]]*1.6+.02));p[d]=S}}return function(p,d){for(let x=0;x<i.length;x+=3){const S=i[x],M=i[x+1],T=i[x+2],C=p[M]-p[S],R=p[M+1]-p[S+1],E=p[M+2]-p[S+2],y=p[T]-p[S],v=p[T+1]-p[S+1],b=p[T+2]-p[S+2],P=R*b-E*v,A=E*y-C*b,D=C*v-R*y,L=Ta(P*P+A*A+D*D),U=1/Ei(1e-12,L);a[x]=P*U,a[x+1]=A*U,a[x+2]=D*U,o[x]=L/Ta(Ei(1e-12,C*C+R*R+E*E,y*y+v*v+b*b,(C-y)**2+(R-v)**2+(E-b)**2))}for(const{id:x,ring:S}of s){let y=function(v,b,P){const A=1/Ei(1e-12,Ta(v*v+b*b+P*P));v*=A,b*=A,P*=A;let D=1;for(let L=0;L<S.length;L++){const U=S[L];if(D=Tn(D,a[U]*v+a[U+1]*b+a[U+2]*P),D<=R)return}M=v,T=b,C=P,R=D},M=0,T=0,C=0,R=-1/0,E=1/0;for(const v of S)E=Tn(E,o[v]);if(y(d[x],d[x+1],d[x+2]),R<.42)for(let v=0;v<S.length;v++){const b=S[v],P=a[b],A=a[b+1],D=a[b+2];for(let L=0;L<v;L++){const U=S[L],F=a[U],B=a[U+1],X=a[U+2];y(P+F,A+B,D+X);for(let Y=0;Y<L;Y++){const G=S[Y],ot=a[G]-P,st=a[G+1]-A,V=a[G+2]-D,q=(B-A)*V-(X-D)*st,Q=(X-D)*ot-(F-P)*V,O=(F-P)*st-(B-A)*ot,H=q*P+Q*A+O*D<0?-1:1;y(q*H,Q*H,O*H)}}}c[x]=M,c[x+1]=T,c[x+2]=C,l[x]=R<.015?0:Tn(1,.65*E*R*Ei(.12,R))}h(l,u),h(u,l);for(const{id:x}of s){const S=l[x];c[x]*=S,c[x+1]*=S,c[x+2]*=S}return c}}const{abs:Mo,min:So,max:wr,sqrt:Aa,cos:Ao,sin:Ki,PI:Ss,exp:X_}=Math,ue=n=>X_(-n*n),Ae=n=>(n=wr(0,So(1,n)),n*n*(3-2*n)),jt=n=>.54*ue(n+1.24)-ue(n);function q_(n,t,e,i){const r=n==="tee",s=n==="sweater",a=t*Ss/24,o=Ki(a),c=Ao(a),l=Math.asin(o)*24/Ss,u=Mo(l),h=jt((e-15.6+.93*u+.16*l*c-.05*(u-5)**2)/1.12)*ue((u-5.8)/2.42),f=jt((e-19.2+.92*u-.88*o)/1.16)*ue((u-6.7)/3),{spacing:m,skew:_}=i,g=(.32+_)*Ki(.31*e+c)+.44*c,p=jt((l-3.44-g-.103*(e-17))/(.86*m))*ue((e-20.5)/7.4)+.91*jt((l+4.65+.17*(e-19)-.74*c)/(1.04*m))*ue((e-19.6)/6.8),d=r?.65*jt((l+1.1-.24*(e-21))/.85)*ue((e-25)/5):jt((e-23.7+.3*l+.053*l*l-.67*c)/(s?1.08:1.38))*ue((l-2.6)/4.8)+.87*jt((e-23.8-.17*l-.66*c)/.96)*ue((l+5.7)/3.7),x=r?.36*jt((l-1.03+.14*(e-18)+.3*c)/.77)*ue((e-20.3)/5.7):.4*jt((e-21.6-.38*l+.09*l*l+_*c)/(.86*m))*ue((l+2)/3.35),S=.27*jt((e-10.35+.6*u-.77*o)/(m*.92))*ue((u-4.7)/2.2),M=jt((e-19.6+1.26*c+.64*o)/1.34)*ue((u-9)/3),T=i.terry&&i.terry*(.49*jt((e-18.7+1.04*u-.047*(u-5)**2+.81*o)*1.23)*ue((u-5.6)/2.58)+.59*jt((u-6.8+.164*(e-17)+.7*o+.4*c)/(.78*m))*ue((e-18.1)/5.5)+.42*jt((l+2.38+.22*(e-16)-.19*c)/(.8*m))*ue((e-16)/3.65)+.58*jt((e-23.4+.29*l+.021*l*l+.57*c)/(.91*m))*ue((l+4.65)/3.67)+.56*jt((u-6.75-.34*(e-23)+.47*o)/.64)*ue((e-23)/2.65)+.97*jt((e-23.8-.6*o+.37*l+.054*l*l-.27*c)/.78)*ue((l+6.8)/2.5)+.79*jt((e-24.7+.83*o+.03*(l-5)**2-.41*c)/.69)*ue((l-6)/2.6)+.45*jt((e-24.3-.08*l+.39*c+.24*Ki(.71*l))/.72)*ue((l-3.8)/4.2));return Ae((e-5)/3)*Ae(((r?29:26)-e)/2.6)*((S+(.38+.078*o)*h+(.39-.098*o)*f+(r?.7:.64)*p+.62*d+x+T)*Ae((12-u)/4.8)+.35*M)}function Y_(n,t,e,i,r){const s=(t-5)*Ss/16,a=Ao(s),o=-Ki(s);if(n==="tee"){const _=jt((e-4.65+2.64*a+.36*i+.4*o)/1.12),g=jt((a-.41+.079*e+.13*i)/.28)*ue((e-5.3)/3.5);return(.29*_+.21*g)*o*o*Ae(e/3)*Ae((9-e)/2.5)}const c=r.spacing,l=jt((e-9.85+1.84*a-.52*o+.48*i)/(1.01*c))+.69*jt((e-11.9-.92*a+.55*o+.27*i)/(.93*c)),u=jt((e-15.42-1.15*a+.61*o-.49*i)/(.93*c)),h=jt((e-13.6+1.49*a-.38*i)/(.87*c))*ue((a-.16)/.8),f=jt((a+.15-.074*e+.11*i)/.39)*ue((e-5.8)/3.5),m=r.terry&&r.terry*(.44*jt((e-10.4+1.35*a-.25*o+.6*i)/(.76*c))*Ae((o+.51)/1.39)+.81*jt((a+.21-.046*e+.14*i)/.26)*ue((e-5.5)/3.1)*o*o+.61*jt((e-14.2-1.44*a+.36*o+.4*i)/(.81*c))*Ae((.69-a)/1.03)+.85*jt((e-16.8+2.08*a+.67*o-.42*i)/(.67*c))*Ae((a+.7)/.97)+.61*jt((a-.34+.11*(e-16)-.11*i)/.21)*ue((e-16.6)/1.42)*o*o+.87*jt((a+.43-.09*(e-15)+.08*i)/.22)*ue((e-16.6)/1.8)*o*o);return Ae((e-1)/3)*Ae((18-e)/1.9)*((.31+.15*o)*l+.51*u+.24*h+.32*f*o*o+m)}function $_(n,t){const e=n*Ss/24,i=Ao(e),r=Ki(e),s=jt((Mo(r)-.57+.037*(t-7)+.05*r)/.134),a=jt((t-13.4+3.8*Mo(r)-.47*r)/1.12);return Ae((t-3)/2.3)*Ae((16-t)/3)*(.26*s*ue((t-6.4)/3.6)+.27*a*i*i)}function K_(n,t,e){const i=(n-12)*Ss/18,r=Ao(i),s=-Ki(i),a=jt((t-3.2+1.48*r-.36*e)/1.03)*s*s,o=jt((r-.35+.12*Ki(t*.39+e))/.26)*ue((t-15)/10)*s*s,c=jt((t-13.75-2.06*r+.41*e)/1.18)+.6*jt((t-11.7+.83*r-.43*s+.52*e)/1.08),l=jt((t-25.7+1.89*r-.31*e)/1.13)+.68*jt((t-23.4-1.54*r-.53*s)/1.34);return Ae(t/2.7)*Ae((29-t)/2.6)*(.36*a+.47*o+(.41-.18*s)*c+(.56+.15*s)*l)}function Z_(n,t){const e=n.attributes.position.count,i=n.index.array,r=new In,s=new Map,a=[],o=[],c=[],l=new Uint8Array(e),u=(g,p,d)=>{for(let x=p;x<d;x++)for(const S of g[x])S>=0&&(l[S]=1)};if(t.kind==="pants"){u(t.seat,4,16);for(const g of t.legs)u(g,1,29)}else{u(t.torso,6,t.kind==="tee"?29:26);for(const g of t.sleeves)u(g,1,t.kind==="tee"?9:18)}function h(g,p){if(!l[g]&&!l[p])return-1;const d=So(g,p)*e+wr(g,p);if(s.has(d))return s.get(d);const x=e+a.length/2;return s.set(d,x),a.push(g,p),x}for(let g=0;g<i.length;g+=3){const p=i[g],d=i[g+1],x=i[g+2],S=h(p,d),M=h(d,x),T=h(p,x);for(S<0&&M<0&&T<0?o.push(p,d,x):S<0?o.push(x,T,M,T,p,d,T,d,M):M<0?o.push(p,S,T,S,d,x,S,x,T):T<0?o.push(d,M,S,M,x,p,M,p,S):o.push(p,S,T,S,d,M,T,M,x,S,M,T);c.length<o.length/3;)c.push(g/3)}const f=e+a.length/2;r.setIndex(o),r.userData.sourceFaces=new Uint32Array(c);for(const[g,p]of Object.entries(n.attributes)){const d=new Te(new Float32Array(f*p.itemSize),p.itemSize);r.setAttribute(g,d.setUsage(Oc))}const m=new Uint32Array(a);function _(g){const p=r.attributes[g],d=p.itemSize,x=p.array,S=n.attributes[g].array;x.set(S);for(let M=0,T=S.length;M<m.length;M+=2){const C=m[M]*d,R=m[M+1]*d;for(let E=0;E<d;E++)x[T++]=.5*(S[C+E]+S[R+E])}p.needsUpdate=!0}return{g:r,edges:m,interpolate:_,size:e,count:f}}function j_(n,t){const{g:e,edges:i,interpolate:r,size:s,count:a}=Z_(t,n),{kind:o}=n,c=o==="pants",l=[],u=[],h=new Float32Array(3*a),f=new Int32Array(s*4),m=new Float32Array(6*s),_=new Float32Array(a),g=new Float32Array(a);function p(y,v,b=0){var D,L;const P=y[0].length,A=l.length;l.push({shape:v,n:P});for(let U=b;U<y.length;U++)for(let F=0;F<P;F++){const B=y[U][F];if(B<0)continue;u[B]={u:F,v:U,panel:A};const X=(Y,G)=>f[B*4+Y]=3*(G>=0?G:B);X(0,y[U][(F+P-1)%P]),X(1,y[U][(F+1)%P]),X(2,(D=y[U-1])==null?void 0:D[F]),X(3,(L=y[U+1])==null?void 0:L[F])}}let d;c?p(n.seat,$_):p(n.torso,(y,v)=>q_(o,y,v,d));for(const[y,v]of(c?n.legs:n.sleeves).entries()){const b=y*2-1;p(v,(P,A)=>c?K_(P,A,b):Y_(o,P,A,b,d),1)}function x(y){if(!((d==null?void 0:d.spacing)===y.spacing&&(d==null?void 0:d.skew)===y.skew&&(d==null?void 0:d.terry)===y.terry)){d=y;for(let v=0;v<a;v++){const b=2*(v-s),P=u[b<0?v:i[b]],A=u[b<0?v:i[b+1]];if(!P||!A||P.panel!==A.panel)continue;const{shape:D,n:L}=l[P.panel],U=(P.u+A.u+(Mo(P.u-A.u)>L/2?L:0))/2,F=(P.v+A.v)/2,B=3*v,X=.18;h[B]=(D(U+X,F)-D(U-X,F))/(2*X),h[B+1]=(D(U,F+X)-D(U,F-X))/(2*X),h[B+2]=So(0,D(U,F)),g[v]=c&&P.panel&&F>20?Ae((F-20)/3):y.terry&&P.panel?y.terry*Ae((F-11)/4):0}}}r("ribs");const S=new Float32Array(3*a);r("color"),S.set(e.attributes.color.array);const M=new Float32Array(2*s),T=new Float32Array(s);function C(y,v,b){const P=y[b]-y[v],A=y[b+1]-y[v+1],D=y[b+2]-y[v+2];return Aa(P*P+A*A+D*D)}function R(y,v){if(v){r("flatPos"),e.attributes.sewing&&r("sewing");for(let F=0;F<M.length;F++)M[F]=C(v.rest,f[F*2],f[F*2+1])}const b=y.dims,P=Wr(y);P.terry=df(y),x(P);const A=c?b.hip-y.bodyHip:b.chest-y.body,L=(.42+.68*Ae((A+4)/(c?16:25)))*P.depth,U=c?Ae((b.inseam-73)/6):P.terry?.39+.94*Ae((b.sleeve-43)/16)*(1-Ae((b.cuff-10)/7)):0;for(let F=0;F<a;F++)_[F]=L*(1-g[F]*(1-U))}function E(){r("position"),r("normal");const y=t.attributes.position.array,v=e.attributes.normal.array,b=e.attributes.color.array;for(let P=0;P<M.length;P++){const A=f[P*2],D=f[P*2+1],L=C(y,A,D),U=L/wr(.001,M[P]),F=Ae((U-.28)/.5)*wr(.08,So(1.55,1+4*(1-U)));P%2===0?T[P/2]=.5*F:T[(P-1)/2]+=.5*F;const B=2*F/wr(1,L*L);for(let X=0;X<3;X++)m[P*3+X]=(y[D+X]-y[A+X])*B}for(let P=0;P<a;P++){const A=P*3,D=2*(P-s),L=D<0?P:i[D],U=D<0?P:i[D+1],F=6*L,B=6*U,X=.5*_[P]*h[A],Y=.5*_[P]*h[A+1];let G=v[A],ot=v[A+1],st=v[A+2];const V=X*(m[F]+m[B])+Y*(m[F+3]+m[B+3]),q=X*(m[F+1]+m[B+1])+Y*(m[F+4]+m[B+4]),Q=X*(m[F+2]+m[B+2])+Y*(m[F+5]+m[B+5]),O=G*V+ot*q+st*Q,H=1/Aa(1+2.6*(V*V+q*q+Q*Q));G-=(V-G*O)*H,ot-=(q-ot*O)*H,st-=(Q-st*O)*H;const K=1/Aa(G*G+ot*ot+st*st+1e-16);v[A]=G*K,v[A+1]=ot*K,v[A+2]=st*K;const et=(.19+.04*d.terry)*(T[L]+T[U])*_[P]*h[A+2]*H;b[A]=b[A+1]=b[A+2]=S[A]*wr(.56,1+et)}e.attributes.color.needsUpdate=!0,e.boundingSphere=t.boundingSphere}return{g:e,style:R,update:E}}function J_(){const t=new Uint8Array(65536);let e=1709;for(let a=0;a<t.length;a+=4)e=Math.imul(e,1664525)+1013904223>>>0,t[a+2]=e>>>24;const i=a=>Math.round(127.5*(1+Math.max(-1,Math.min(1,a)))),r=Math.PI*2;for(let a=0;a<128;a++)for(let o=0;o<128;o++){const c=4*(a*128+o),l=(o+.5)/128,u=(a+.5)/128,h=16*l%1-.5,f=20*u,m=Math.cos(r*(f-1.22*Math.abs(h)));t[c]=i(.6*m-.24*Math.cos(2*r*h)+.16*Math.cos(r*h)),t[c+1]=i(.78*Math.cos(r*32*(l+u))+.22*Math.cos(r*32*(l-u)));let _=0;for(let g=-3;g<=3;g++)_+=t[4*(a*128+(o+g+128)%128)+2]-127.5;t[c+3]=i(_/340)}const s=new Lg(t,128,128);return s.wrapS=s.wrapT=ho,s.magFilter=Cn,s.minFilter=Mi,s.generateMipmaps=!0,s.needsUpdate=!0,s}const Mu=[[6.4,.016,.135,0,.217,.066],[5.1,.011,.08,0,.08,.012],[7.2,.021,.046,0,.132,.034],[9,.019,.035,0,.15,.134],[4.8,.01,.088,0,.085,.023],[11.6,.026,.217,0,.119,.056],[8.6,.009,0,.119,.075,.016]],Q_=`
 // Project the relaxed cloth in centimetres. Blend smoothly across the
 // side and shoulder turns rather than switching axes at triangle edges.
 vec3 fibreP = yarn / fibreParams.x;
 vec3 fibreN = inverseTransformDirection(nonPerturbedNormal, viewMatrix);
 vec3 fibreW = fibreN*fibreN;
 vec4 threads = texture2D(fibreMap,fibreP.zy)*fibreW.x
              + texture2D(fibreMap,fibreP.xz)*fibreW.y
              + texture2D(fibreMap,fibreP.xy)*fibreW.z;
 float yarnTone = dot(threads*2.0-1.0, fibreContrast);
 #ifdef HOODIE_FACE
   vec2 course = vec2(.287*fibreP.x + .014*fibreP.y,.41*fibreP.y - .002*fibreP.x);
   float slub = texture2D(fibreMap,course).a;
   yarnTone += .058*(slub*2.-1.);
 #endif

 // Estimate pixels per rib from the unit circle, never by taking a
 // derivative of atan across its branch cut. Suppress subpixel ribs.
 vec2 ribDir = ribData.yz;
 vec2 ribTangent = vec2(-ribDir.y,ribDir.x);
 vec2 ribArc = vec2(dot(dFdx(ribDir),ribTangent),dot(dFdy(ribDir),ribTangent));
 float ribSpan = length(ribArc)*ribData.w/(6.283185*max(dot(ribDir,ribDir),.01));
 float ribTone = cos(atan(ribDir.y,ribDir.x+1e-7)*ribData.w);
 float ribMask = smoothstep(.25,.88,ribData.x);
 float ribDetail = (.25*ribTone-.044*(2.*ribTone*ribTone-1.))*(1.-smoothstep(.23,.54,ribSpan));
 #ifdef HOODIE_FACE
   // Cloth-space relief, attenuated before a loop reaches the pixel limit.
   float relief = mix(yarnTone,ribDetail+.24*yarnTone,ribMask);
   vec2 slope = vec2(dFdx(relief),dFdy(relief));
   normal = normalize(normal - vec3(slope,0.)*.21);
 #endif
 diffuseColor.rgb *= 1.0 + mix(yarnTone,ribDetail+.22*yarnTone,ribMask);
 float footprint = max(.045, .62*fwidth(seamDistance));
 float ridge = abs(seamDistance-.34);
 float purl = 1.0-smoothstep(.0,footprint+.047,ridge);
 float groove = 1.0-smoothstep(.0,footprint+.11,abs(seamDistance-.42));
 float cord = 1.0-smoothstep(.0,footprint+.13,seamDistance);
 diffuseColor.rgb *= 1.0 + min(1.,.092/footprint)*(.51*purl-.36*groove-.41*cord);
`,t1=`
 // Soft grazing response from fine fibres. Scale by the local incident
 // light so a fold in shadow does not grow an artificial bright outline.
 float graze = 1.0 - clamp(abs(dot(normal,geometryViewDir)),0.0,1.0);
 vec3 incident = min(vec3(1.45),totalDiffuse/max(diffuseColor.rgb,vec3(.012)));
 vec3 lint = incident * fibreParams.y;
 #ifdef HOODIE_FACE
   // Broad reflection from the pile on faces turned towards the key.
   // Keep the grazing response subtler in unlit recesses and under the hood.
   float facing = max(0.,dot(normal,normalize(vec3(-.39,.412,.822))));
   float lobe = facing*facing*facing;
   outgoingLight += lint*(.044+1.19*graze*graze+.39*lobe*lobe)*(1.+.6*yarnTone);
 #else
   outgoingLight += lint * (graze*graze*(.9+.3*sqrt(diffuseColor.rgb))+.18);
 #endif
`;function e1(n,t){const e=new oe,i=new Me;t==="hoodie"&&(n.defines={...n.defines,HOODIE_FACE:1});const r={tee:4,sweater:5,pants:6}[t]??0;n.userData.setTextile=a=>{const o=Mu[a]||Mu[r];e.fromArray(o),i.fromArray(o,2)},n.userData.setTextile(r),n.customProgramCacheKey=()=>t;let s;return n.addEventListener("dispose",()=>{s==null||s.dispose(),s=null}),n.onBeforeCompile=a=>{s??(s=J_()),a.uniforms.fibreMap={value:s},a.uniforms.fibreParams={value:e},a.uniforms.fibreContrast={value:i};const o=`varying vec3 yarn; varying vec4 ribData; varying float seamDistance;
`;a.vertexShader="attribute vec3 flatPos; attribute vec4 ribs; attribute float sewing; "+o+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 yarn=flatPos;ribData=ribs;seamDistance=sewing;`),a.fragmentShader="uniform sampler2D fibreMap; uniform vec2 fibreParams; uniform vec4 fibreContrast; "+o+a.fragmentShader.replace("#include <lights_physical_fragment>",Q_+`
#include <lights_physical_fragment>`).replace("#include <opaque_fragment>",t1+`
#include <opaque_fragment>`)},n}const{floor:wa,sin:Af,cos:wf,PI:n1,min:ds,max:_s,hypot:Rf}=Math,Ac=n1*2,i1=(n,t)=>Array.from({length:n},(e,i)=>t(i)),as=(n,t,e)=>{const i=new _n(n,t);return i.name=e,i.frustumCulled=!1,i.castShadow=i.receiveShadow=!0,i};function uo(n,t,e){const i=new In,r=new Te(new Float32Array(n*3),3);return r.setUsage(Oc),i.setAttribute("position",r),e&&i.setAttribute("color",new kn(e,3)),i.setIndex(new Rs(t,1)),i}function fo(n){n.attributes.position.needsUpdate=!0,n.computeVertexNormals(),n.computeBoundingSphere()}function r1(n){const t=[],e=[];let r=0;const s=n.paths.map(l=>{const u=r,h=l.ids.length;r+=h*5;for(let f=0;f<h;f++)for(let m=0;m<5;m++){const _=m===0?1.18:m===1||m===4?.91:.72;if(e.push(_,_,_),!l.closed&&f===h-1)continue;const g=u+f*5,p=u+(f+1)%h*5,d=(m+1)%5;t.push(g+m,p+m,g+d,g+d,p+m,p+d)}return{...l,start:u,n:h,r:l.type==="seam"?.115:l.type==="rib"?.16:.19}}),a=uo(r,t,e),o=a.attributes.position.array;function c(l,u){for(const{start:h,ids:f,n:m,r:_,closed:g}of s)for(let p=0;p<m;p++){const d=f[g?(p+m-1)%m:_s(0,p-1)]*3,x=f[g?(p+1)%m:ds(m-1,p+1)]*3,S=f[p]*3,M=u[S],T=u[S+1],C=u[S+2],R=l[x]-l[d],E=l[x+1]-l[d+1],y=l[x+2]-l[d+2],v=T*y-C*E,b=C*R-M*y,P=M*E-T*R,A=1/_s(.001,Rf(v,b,P));for(let D=0;D<5;D++){const L=(h+p*5+D)*3,U=D*Ac/5,F=_*(wf(U)+.18),B=_*Af(U)*A;o[L]=l[S]+F*M+B*v,o[L+1]=l[S+1]+F*T+B*b,o[L+2]=l[S+2]+F*C+B*P}}fo(a)}return{g:a,update:c}}function L1(n,t){const e=new br,i=t.kind||"hoodie",r=i==="pants",s=n.tone.flatMap(G=>[G,G,G]),a=e1(new ms({side:ln,vertexColors:!0,roughness:.94}),i),o=new ms({side:ln,vertexColors:!0,roughness:.94}),c=new ms({side:ln,roughness:.65}),l=uo(n.pins.length,n.tri,s);l.setAttribute("flatPos",new Te(n.rest.slice(),3));const u=new Float32Array(n.pins.length);l.setAttribute("sewing",new Te(u,1));const h=new Float32Array(n.pins.length*4),f=(G,ot)=>{for(let st=0;st<G.length;st++){const V=G[st],q=Ac*st/G.length;h[V*4]=n.rib[V],h[V*4+1]=wf(q),h[V*4+2]=Af(q),h[V*4+3]=ot}};if(r)for(const G of n.seat.slice(0,5))f(G,168);else{for(const G of n.torso.slice(24))f(G,190);for(const G of n.sleeves)for(const ot of G.slice(16))f(ot,44);for(const G of n.collar||[])f(G,84)}l.setAttribute("ribs",new Te(h,4));const m=as(l,a,{tee:"T-shirt",hoodie:"Hoodie",sweater:"Sweater",pants:"Pants"}[i]);l.setAttribute("normal",new Te(new Float32Array(n.rest.length),3));const _=j_(n,l),g=as(_.g,a,m.name);m.visible=!1,m.name+=" hit surface";const p=r1(n),d=as(p.g,o,"Stitching"),x=i==="hoodie"?V_():null,S=G_(),M=i==="hoodie"?W_(n):null;let T;const C=as(uo((x==null?void 0:x.count)||0,[],x==null?void 0:x.colors),a,"Kangaroo pocket");if(x){const G=C.geometry;G.setAttribute("flatPos",new Te(x.flat,3)),G.setAttribute("sewing",new Te(x.sewing,1)),G.setAttribute("ribs",new Te(new Float32Array(x.count*4),4)),G.userData.flatPanel=!0}const R=as(uo(S.count,S.ids),c,"Embroidery");e.add(m,g,d,C,R);const E=i==="hoodie"?z_([2,n.hood.length-3].map(G=>[l,n.hood[G][7]]),[l,C]):null;E&&e.add(E.mesh);let y=t.dims;const v=n.fields,b=l.attributes.position.array,P=i1(n.pins.length,()=>[]);for(let[G,ot,st]of n.links)st==="stretch"&&(P[G].push(ot*3),P[ot].push(G*3));function A(G,ot){const st=N_(G);if(_.g.userData.fabricIndex=G.mat,C.geometry.userData.fabricIndex=G.mat,a.userData.setTextile(G.mat),a.color.set(st),E==null||E.style(a.color),o.color.set(st).multiplyScalar(.88),c.color.set(st).multiplyScalar(G.color===1?.75:1.85),C.visible=i==="hoodie"&&!!G.pocket,R.visible=!r&&!!G.embroidery,ot){u.fill(5);for(const{ids:V}of ot.paths)for(const q of V)u[q]=0;for(let V=0;V<P.length;V++){const q=V*3,Q=ot.rest;if(u[V])for(const O of P[V])u[O/3]||(u[V]=ds(u[V],Rf(Q[q]-Q[O],Q[q+1]-Q[O+1],Q[q+2]-Q[O+2])))}y=G.dims,l.attributes.flatPos.array.set(ot.rest),l.attributes.flatPos.needsUpdate=!0}_.style(G,ot)}A(t,n);function D(G,ot,st,V,q){const Q=n.torso,O=ds(25,_s(4,st)),H=wa(O),K=O-H,et=V+48,ft=wa(et)%48,vt=(ft+1)%48,ht=et-wa(et),z=Q[H][ft]*3,Dt=Q[H][vt]*3,Pt=Q[H+1][ft]*3,It=Q[H+1][vt]*3,pt=ht+K>1,bt=pt?It:z,Mt=pt?ht+K-1:1-ht-K,N=pt?1-K:ht,w=pt?1-ht:K,k=T||l.attributes.normal.array;for(let Z=0;Z<3;Z++){const nt=k[bt+Z]*Mt+k[Dt+Z]*N+k[Pt+Z]*w;G[ot+Z]=b[bt+Z]*Mt+b[Dt+Z]*N+b[Pt+Z]*w+nt*q}}let L=t.dims.pocket,U=t.dims.length,F=t.dims.hem;const B=new Float32Array(b.length);function X(){const G=l.attributes.normal.array;B.set(G);for(let ot=0;ot<P.length;ot++){const st=ot*3,V=P[ot],q=B[st],Q=B[st+1],O=B[st+2];let H=q,K=Q,et=O;for(let vt=0;vt<V.length;vt++){const ht=V[vt],z=B[ht],Dt=B[ht+1],Pt=B[ht+2],It=.225*_s(0,q*z+Q*Dt+O*Pt)**2;H+=It*z,K+=It*Dt,et+=It*Pt}const ft=1/Math.sqrt(H*H+K*K+et*et+1e-20);G[st]=H*ft,G[st+1]=K*ft,G[st+2]=et*ft}l.attributes.normal.needsUpdate=!0}function Y(G,ot,st=!1){b.set(G),fo(l),X(),_.update(),p.update(b,l.attributes.normal.array);const V=y;if(M&&(C.visible||R.visible)&&(T=M(b,l.attributes.normal.array)),C.visible){const q=st?1:.31;L+=(V.pocket-L)*q,U+=(V.length-U)*q,F+=(V.hem-F)*q;const Q=ds(1.35,L/(F*.326))*48/Ac,O=ds(14.8,16*.57*L/_s(13,U-V.band-24)),H=C.geometry;x.resize(Q,O,L)&&(H.attributes.flatPos.needsUpdate=H.attributes.sewing.needsUpdate=!0,H.index.count===x.ids.length?(H.index.array.set(x.ids),H.index.needsUpdate=!0):(H.dispose(),H.setIndex(new Rs(x.ids,1))),H.attributes.color.array.set(x.colors),H.attributes.color.needsUpdate=!0),x.render(H.attributes.position.array,D),fo(H)}R.visible&&(S.render(R.geometry.attributes.position.array,D),fo(R.geometry)),E==null||E.update()}return{group:e,main:m,cloth:g,pocket:C,fields:v,style:A,update:Y}}const Cf=[[6.4,.019,.135,0,.248,.066],[5.1,.012,.114,0,.13,.019],[7.2,.022,.069,0,.197,.062],[9,.019,.05,0,.227,.184],[4.8,.011,.112,0,.185,.031],[11.6,.026,.283,0,.142,.072],[8.6,.009,0,.184,.114,.021]],{abs:Bn,max:be,min:Ln,floor:kr,sqrt:ys,sin:Ra,cos:Gi,atan2:s1}=Math,Fn=2*Math.PI,Ca=[];function o1(n){const[t,e,i,r,s,a]=Cf[n],o=[];let c=n+83143;function l(){return c=Math.imul(c,1664525)+1013904223>>>0,c/2147483648-1}const u=256,h=new Float32Array(u*u);for(let g=0;g<h.length;g++)h[g]=l();const f=(g,p)=>h[(g&255)+((p&255)<<8)],m=new Float32Array(h.length);for(let g=0,p=0;g<u;g++)for(let d=0;d<u;d++,p++){const x=d/u,S=g/u,M=x*32+.046*Ra(9*Fn*S)+.019*Gi(27*Fn*S),T=S*40+.06*Ra(4*Fn*x)+.03*Ra(14*Fn*x),C=M-kr(M)-.5,E=.61*Gi(Fn*(T-1.23*Bn(C)))+.29*Gi(Fn*C)-.25*Gi(2*Fn*C),y=.81*Gi(Fn*64*(x+S))+.19*Gi(Fn*64*(x-S));let v=0;for(let P=-7;P<=7;P++)v+=f(d+P,g);const b=.67*f(d,g)+.27*f(d+1,g)+.25*f(d,g-1);m[p]=i*E+r*y+s*b+a*v*.26}let _=m;for(let g=u;g>=2;g>>=1){o.push({tile:_,mask:g-1,size:g,scale:g/(2*t)});const p=new Float32Array(g*g/4);for(let d=0,x=0;d<g;d+=2)for(let S=0;S<g;S+=2){const M=d*g+S;p[x++]=(_[M]+_[M+1]+_[M+g]+_[M+g+1])*.25}_=p}return{nap:e,sizes:o}}function cs(n,t,e){const{tile:i,size:r,mask:s,scale:a}=n,o=t*a,c=e*a,l=kr(o),u=kr(c),h=o-l,f=c-u,m=l&s,_=l+1&s,g=(u&s)*r,p=(u+1&s)*r;return(i[g+m]*(1-h)+i[g+_]*h)*(1-f)+(i[p+m]*(1-h)+i[p+_]*h)*f}function a1(n,t){var d;const{color:e,flatPos:i,position:r,normal:s,ribs:a}=n.attributes,o=n.userData.fabricIndex,c=Number.isInteger(o)&&Cf[o]?o:0,{nap:l,sizes:u}=Ca[c]??(Ca[c]=o1(c)),h=t.vertexColors&&(e==null?void 0:e.array),f=(i||r).array,m=s==null?void 0:s.array,_=(i==null?void 0:i.itemSize)||3,g=t.color,p=1+.16*be(0,1-be(g.r,g.g,g.b)*4);return{sizes:u,nap:l,terry:c===0,c:h,sewing:(d=n.attributes.sewing)==null?void 0:d.array,step:(e==null?void 0:e.itemSize)||3,p:f,stride:_,n:m,ribs:a==null?void 0:a.array,flat:_===2||n.userData.flatPanel,red:g.r*p,green:g.g*p,blue:g.b*p,grid:u[0],coarse:u[0],blend:0,ribFilter:0}}function c1(n,t,e,i,r,s,a,o){const{p:c,stride:l,ribs:u,sizes:h}=n;let f=0;for(let y=0;y<(n.flat?2:3);y++){const v=c[l*e+y]-c[l*t+y],b=c[l*i+y]-c[l*t+y],P=v*r+b*s,A=v*a+b*o;f+=P*P+A*A}const m=h[0].scale*ys(.5*f),_=Ln(h.length-1,be(0,Math.log2(m)-.18)),g=kr(_);if(n.grid=h[g],n.coarse=h[Ln(h.length-1,g+1)],n.blend=_-g,n.ribFilter=0,!u||(t*=4,e*=4,i*=4,be(u[t],u[e],u[i])<.15))return;const d=u[t+1]+u[e+1]+u[i+1],x=u[t+2]+u[e+2]+u[i+2],S=(u[e+2]-u[t+2])*d-(u[e+1]-u[t+1])*x,M=(u[i+2]-u[t+2])*d-(u[i+1]-u[t+1])*x,T=S*r+M*s,C=S*a+M*o,R=be(u[t+3],u[e+3],u[i+3]),E=ys(T*T+C*C)*R*3/(Fn*be(.01,d*d+x*x));n.ribFilter=Ln(1,be(0,(.31-E)*6))}const l1=n=>n<.69?n:1-.0961/(n-.38),wc=new Float32Array(16385);for(let n=0;n<wc.length;n++){const t=l1(n/8192);wc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Pa=n=>wc[be(0,Ln(16384,n*8192+.5|0))];function u1(n,t,e,i,r,s,a,o,c,l,u,h){const{p:f,stride:m,n:_,ribs:g,grid:p,coarse:d,blend:x}=n,S=1-a-o,M=i*m,T=r*m,C=s*m,R=f[M]*S+f[T]*a+f[C]*o,E=f[M+1]*S+f[T+1]*a+f[C+1]*o;let y=cs(p,R,E);if(x>.015&&(y+=(cs(d,R,E)-y)*x),!n.flat&&_){const Q=_[M]*S+_[T]*a+_[C]*o,O=_[M+1]*S+_[T+1]*a+_[C+1]*o,H=f[M+2]*S+f[T+2]*a+f[C+2]*o;Bn(Q)>.12&&(y+=(cs(p,H,E)-y)*Q*Q),Bn(O)>.12&&(y+=(cs(p,R,H)-y)*O*O)}if(n.terry&&(y+=.29*cs(n.sizes[1],.287*R+.014*E,.41*E-.002*R)),n.ribFilter>0){const Q=4*i,O=4*r,H=4*s,K=g[Q]*S+g[O]*a+g[H]*o;if(K>.22){const et=g[Q+1]*S+g[O+1]*a+g[H+1]*o,ft=g[Q+2]*S+g[O+2]*a+g[H+2]*o,vt=be(g[Q+3],g[O+3],g[H+3]),ht=Gi(s1(ft,et)*vt-.4);y+=n.ribFilter*Ln(1,(K-.22)*1.55)*(.305*ht-.072*(2*ht*ht-1)-.44*y)}}const v=1/ys(be(1e-4,c*c+l*l+u*u));c*=v,l*=v,u*=v;const b=-.607*c+.66*l+.443*u,P=be(0,.83*c+.12*l+.544*u),A=be(0,Bn(c)*.77+l*.42-u*.46),D=be(0,b+.12)/1.12,L=(.188+.076*l+.217*P+.396*A*A)*(1-.31*h)+1.19*D*(1-.89*h),U=1-Ln(1,Bn(u)),F=be(0,-.39*c+.412*l+.822*u),B=F*F*F,X=n.terry?.038+1.36*U*U+.47*B*B*(1+.4*y):.06+1.2*U*U+.33*B*B,Y=n.nap*X*(.25+.75*L)*(1-.57*h);if(n.sewing){const Q=n.sewing,O=S*Q[i]+a*Q[r]+o*Q[s];if(O<.65){const H=be(0,1-Bn(O-.34)/.124),K=be(0,1-Bn(O-.42)/.18);y+=.53*H-.37*K-.39*be(0,1-O/.2)}}const G=1+y;let ot=G*(n.red*L+Y),st=G*(n.green*L+Y),V=G*(n.blue*L+Y);const q=n.c;q&&(i*=n.step,r*=n.step,s*=n.step,ot*=q[i]*S+q[r]*a+q[s]*o,st*=q[i+1]*S+q[r+1]*a+q[s+1]*o,V*=q[i+2]*S+q[r+2]*a+q[s+2]*o),t[e]=Pa(ot),t[e+1]=Pa(st),t[e+2]=Pa(V)}function Su(n,t,e,i){const r=(n-t)*i;return r/ys(r*r+e*e)*be(0,1-Bn(r)*.105)}function f1(n,t,e,i,r){const s=[];function a(o,c,l){const u=Math.round(o/r),h=Math.round(c/r);if(!u&&!h)return;const f=ys(u*u+h*h)*r;s.push({dx:Bn(u),dy:Bn(h),offset:h*t+u,r:f,weight:l})}return a(.2,0,.13),a(0,.2,.13),a(.36,.36,.096),a(-.36,.36,.096),a(1.12,.25,.089),a(-.25,1.12,.089),a(1.75,2.12,.081),a(-2.12,1.75,.081),(o,c,l)=>{const u=n[o],h=Ln(c*2,t-1-c*2),f=Ln(l*2,e-1-l*2);let m=0;for(let _=0;_<s.length;_++){const{dx:g,dy:p,offset:d,r:x,weight:S}=s[_];if(h<g||f<p||!Number.isFinite(n[o+d])||!Number.isFinite(n[o-d]))continue;const M=Su(u,n[o+d],x,i)+Su(u,n[o-d],x,i);m+=S*be(0,M-.095)}return 1-Ln(.48,m)}}function yu(n,t,e,i,r){const s=1/(2*r+1);for(let a=0;a<i;a++){const o=a*e;let c=0;for(let l=0;l<Ln(e,r);l++)c+=n[o+l];for(let l=0;l<e;l++)l+r<e&&(c+=n[o+l+r]),l>r&&(c-=n[o+l-r-1]),t[l*i+a]=c*s}}function Eu(n,t,e,i,r){const s=n.slice();for(let a=0;a<3;a++)yu(s,r,t,e,i),yu(r,s,e,t,i);return s}function bu(n,t,e,i,r){const s=kr(i),a=kr(r),o=i-s,c=r-a,l=a*t+s;return s<0||a<0||s>=t-1||a>=e-1?0:(n[l]*(1-o)+n[l+1]*o)*(1-c)+(n[l+t]*(1-o)+n[l+t+1]*o)*c}function h1(n,t,e,i){const r=Math.ceil(t/2),s=Math.ceil(e/2),a=new Float32Array(r*s),o=new Float32Array(r*s);for(let h=0,f=3;h<e;h++)for(let m=0;m<t;m++,f+=4)a[(h>>1)*r+(m>>1)]+=n[f]/1020;const c=Ln(1/(2*i),r/32,s/32),l=Eu(a,r,s,be(1,Math.round(.35*c)),o),u=Eu(a,r,s,be(1,Math.round(1.31*c)),o);for(let h=0,f=0;h<e;h++)for(let m=0;m<t;m++,f+=4){const _=n[f+3]/255;if(_===1)continue;const g=m*.5-.25,p=h*.5-.25,x=(.265*bu(l,r,s,g-.21*c,p-.28*c)+.178*bu(u,r,s,g-.79*c,p-.94*c))*(1-_);if(x<.00196)continue;const S=_+x;n[f]=(n[f]*_+33*x)/S,n[f+1]=(n[f+1]*_+29*x)/S,n[f+2]=(n[f+2]*_+33*x)/S,n[f+3]=S*255}}const{abs:Pf,ceil:Tu,floor:Au,max:Ye,min:cn,round:wi,sqrt:Ir}=Math,Rc=new Float32Array(8193);for(let n=0;n<Rc.length;n++){const t=n/8192;Rc[n]=255*(t<=.0031308?12.92*t:1.055*t**(1/2.4)-.055)}const Da=n=>Rc[cn(8192,Ye(0,wi(n*8192)))],$e=448,d1=new le().set(.59,0,.807,0,.532,.752,-.389,0,.607,-.66,-.443,0,0,0,0,1),p1=new le().set(.864,0,.503,0,.252,.866,-.432,0,.435,-.5,-.748,0,0,0,0,1);function m1(n,t,e){const i=t.array,r=e.elements,s=$e/190,a=$e*.5-.5;for(let o=0,c=0;o<i.length;o+=3,c+=6){const l=i[o],u=i[o+1],h=i[o+2];n[c]=a+s*(r[0]*l+r[4]*u+r[8]*h+r[12]),n[c+1]=a+s*(r[1]*l+r[5]*u+r[9]*h+r[13]),n[c+2]=r[2]*l+r[6]*u+r[10]*h+r[14]}}function g1(n,t,e,i){if(i<.07)return 0;const r=wi(n[t]),s=wi(n[t+1]);if(r<6||s<6||r>=$e-6||s>=$e-6)return 0;const a=r+s*$e,o=n[t+2]-.2,c=o-.58/i,l=o-1.32/i,u=o-3.15/i,h=$e,f=(e[a]<c)*2+(e[a-1]<l)+(e[a+1]<l)+(e[a-h]<l)+(e[a+h]<l),m=(e[a-3-h]<u)+(e[a+3+h]<u)+(e[a+1-3*h]<u)+(e[a-1+3*h]<u),_=(e[a-4+4*h]<u)+(e[a+4-4*h]<u)+(e[a+4+4*h]<u)+(e[a-4-4*h]<u);return(f*.075+m*.075+_*.0625)*cn(1,(i-.07)*4)}const ps=[];let Df=0;for(let n=-8;n<=8;n++)for(let t=-8;t<=8;t++){const e=Ir(t*t+n*n);if(e>8||e>2&&(t+n)%2)continue;const i=1/(1+.13*e*e);ps.push(n*$e+t,(e+.55)*190/$e,i),Df+=i}function Cc(n,t,e,i){if(i<.07)return 0;const r=wi(n[t]),s=wi(n[t+1]);if(r<8||s<8||r>=$e-8||s>=$e-8)return 0;const a=r+s*$e,o=n[t+2]-.2,c=Ir(Ye(0,1-i*i))/i;let l=0;for(let u=0;u<ps.length;u+=3){const h=ps[u+1],f=o-e[a+ps[u]]-h*c;f>0&&(l+=cn(1,f/(.47+1.05*h))*ps[u+2])}return l*cn(.76,(i-.07)*4)/Df}function _1(n,t,e,i,r,s,a,o,c,l,u,h){const{position:f,normal:m,color:_}=t.attributes,g=f.array,p=m==null?void 0:m.array,d=e.vertexColors&&(_==null?void 0:_.array),x=i.elements,S=r.elements,M=e.color,T=M.r,C=M.g,R=M.b,y=.008+.034*(1-(e.roughness??.85)),v=!e.isMeshBasicMaterial,b=e.polygonOffset?e.polygonOffsetUnits*1e-6:0,P=(s-1)*.5,A=(a-1)*.5;for(let D=0,L=0,U=0;D<g.length;D+=3,L+=9,U+=(_==null?void 0:_.itemSize)||3){const F=g[D],B=g[D+1],X=g[D+2];n[L]=P+(x[0]*F+x[4]*B+x[8]*X+x[12])*s*.5,n[L+1]=A-(x[1]*F+x[5]*B+x[9]*X+x[13])*a*.5,n[L+2]=x[2]*F+x[6]*B+x[10]*X+x[14]+b;let Y=0,G=0,ot=1;if(v&&p){const st=p[D],V=p[D+1],q=p[D+2];Y=S[0]*st+S[3]*V+S[6]*q,G=S[1]*st+S[4]*V+S[7]*q,ot=S[2]*st+S[5]*V+S[8]*q;const Q=1/(Ir(Y*Y+G*G+ot*ot)||1);Y*=Q,G*=Q,ot*=Q}if(l){const st=-(u[2]*Y+u[6]*G+u[10]*ot);n[L+3]=Y,n[L+4]=G,n[L+5]=ot,n[L+6]=o?Cc(o,D*2,c,st):0,n[L+7]=o?Cc(o,D*2,c,-st):0;continue}for(let st=L+3;st<=L+6;st+=3){let V=1,q=0;if(v){const Q=Ye(0,-.607*Y+.66*G+.443*ot),O=Ye(0,.83*Y+.12*G+.544*ot),H=Ye(0,Pf(Y)*.77+G*.42-ot*.46),K=o?h(o,D*2,c,Q):0;V=(.27+.095*G+.24*O+.39*H*H)*(1-.19*K)+.84*Q*(1-.83*K);const et=Ye(0,-.357*Y+.389*G+.849*ot),ft=et*et,vt=ft*ft;q=(y*vt*vt*ft+.017*H*H*H)*(1-.65*K)}n[st]=Da((T*V+q)*(d?d[U]:1)),n[st+1]=Da((C*V+q)*(d?d[U+1]:1)),n[st+2]=Da((R*V+q)*(d?d[U+2]:1)),Y=-Y,G=-G,ot=-ot}}}function wu(n,t,e,i,r,s,a,o,c,l){const u=s?9:6;for(let h=e;h+2<i;h+=3){let f=(t?t[h]:h)*u,m=(t?t[h+1]:h+1)*u,_=(t?t[h+2]:h+2)*u,g=!1;if(n[f+1]>n[m+1]){const bt=f;f=m,m=bt,g=!g}if(n[m+1]>n[_+1]){const bt=m;m=_,_=bt,g=!g}if(n[f+1]>n[m+1]){const bt=f;f=m,m=bt,g=!g}const p=n[f],d=n[f+1],x=n[m+1],S=n[_+1],M=Ye(0,Tu(d)),T=cn(o-1,Au(S));if(M>T)continue;const C=n[m]-p,R=x-d,E=n[_]-p,y=S-d,v=C*y-E*R;if(!(Pf(v)>1e-7))continue;const b=n[f+2],P=n[m+2]-b,A=n[_+2]-b,D=s&&v>0!==g,L=D&&!l?6:3,U=n[f+L],F=n[f+L+1],B=n[f+L+2],X=n[m+L]-U,Y=n[m+L+1]-F,G=n[m+L+2]-B,ot=n[_+L]-U,st=n[_+L+1]-F,V=n[_+L+2]-B,q=E/y,Q=R?C/R:0,O=y===R?0:(E-C)/(y-R),H=y/v,K=-R/v,et=-E/v,ft=C/v,vt=P*H+A*K,ht=P*et+A*ft,z=f/9,Dt=m/9,Pt=_/9,It=D?-1:1,pt=D?7:6;l&&c1(l,z,Dt,Pt,H,K,et,ft);for(let bt=M;bt<=T;bt++){const Mt=bt-d,N=p+Mt*q,w=bt<x||x===S?p+Mt*Q:n[m]+(bt-x)*O,k=Ye(0,Tu(cn(N,w)-1e-6)),Z=cn(a-1,Au(Ye(N,w)+1e-6));if(k>Z)continue;const nt=k-p;let j=b+nt*vt+Mt*ht;if(!s){for(let St=bt*a+k,at=bt*a+Z;St<=at;St++,j+=vt)j<r[St]&&(r[St]=j);continue}let gt=nt*H+Mt*et,_t=nt*K+Mt*ft;for(let St=bt*a+k,at=bt*a+Z;St<=at;St++,j+=vt,gt+=H,_t+=K){if(j>r[St]||j<-1||j>1)continue;r[St]=j;const $=St*4;if(l){const Et=n[f+pt]*(1-gt-_t)+n[m+pt]*gt+n[_+pt]*_t;u1(l,s,$,z,Dt,Pt,gt,_t,It*(U+gt*X+_t*ot),It*(F+gt*Y+_t*st),It*(B+gt*G+_t*V),Et),s[$+3]=c;continue}s[$]=U+gt*X+_t*ot,s[$+1]=F+gt*Y+_t*st,s[$+2]=B+gt*G+_t*V,s[$+3]=c}}}}function v1(n,t,e,i,r){const s=e*8;for(let a=0,o=0;a<i;a++)for(let c=0,l=a*2*s;c<e;c++,l+=8,o+=4){const u=n[l+3],h=n[l+7],f=n[l+s+3],m=n[l+s+7],_=u+h+f+m;if(_===0)continue;const g=r&&_===1020?r(l/4,c,a):1;for(let p=0;p<3;p++){const d=l+p;t[o+p]=g*(u*n[d]+h*n[d+4]+f*n[d+s]+m*n[d+s+4])/_}t[o+3]=_/4}}function I1(n,{antialias:t=!1,backdrop:e=!1}={}){const i=n.getContext("2d",{alpha:!0});if(!i)throw new Error("Canvas 2D unavailable");let r,s,a,o,c,l,u=new Float32Array(0);const h=new le,f=new le,m=new $t,_=new le,g=new le,p=new le().makeTranslation(0,25,0),d=e&&t?p1:d1,x=new WeakMap,S=new Float32Array($e*$e);function M(E,y,v=!1){E=Ye(1,E),y=Ye(1,y);const b=t?cn(1,Ir(145e4/(E*y))):v?cn(1,Ir(27e4/(E*y))):cn(Ye(1.2,globalThis.devicePixelRatio||1),1.7,Ir(59e4/(E*y))),P=Ye(1,wi(E*b)),A=Ye(1,wi(y*b));r&&n.width===P&&n.height===A||(n.width=P,n.height=A,r=i.createImageData(P,A),o=t?2*P:P,c=t?2*A:A,s=t?new Uint8ClampedArray(o*c*4):r.data,a=new Float32Array(o*c))}function T(E,y,v,b,P){var U;if(!(y!=null&&y.visible)||!y.color||y.isShadowMaterial||y.opacity<=0||b<=v)return;const A=E.attributes.position.count*9;A>u.length&&(u=new Float32Array(A));const D=t&&!y.isMeshBasicMaterial&&(E.attributes.flatPos||Number.isInteger(E.userData.fabricIndex))?a1(E,y):null;D&&(l=!0),_1(u,E,y,f,m,o,c,P,S,D,d.elements,t?Cc:g1);const L=y.transparent?wi(255*y.opacity):255;wu(u,(U=E.index)==null?void 0:U.array,v,b,a,s,o,c,L,D)}function C(E,y){if(r){if(l=!1,s.fill(0),a.fill(1/0),E.updateMatrixWorld(),y.updateMatrixWorld(),S.fill(1/0),_.copy(y.matrixWorldInverse).setPosition(0,0,0).multiply(p).premultiply(d),E.traverseVisible(v=>{var D,L,U,F;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(y.layers)||!(v.castShadow||v.receiveShadow))return;const b=v.geometry,P=b.attributes.position;if(!P||((D=v.material)==null?void 0:D.visible)===!1||(L=v.material)!=null&&L.isShadowMaterial)return;let A=x.get(v);if((!A||A.length<P.count*6)&&(A=new Float32Array(P.count*6),x.set(v,A)),m1(A,P,g.multiplyMatrices(_,v.matrixWorld)),v.castShadow){const B=b.drawRange.start,X=cn(B+b.drawRange.count,((U=b.index)==null?void 0:U.count)??P.count);wu(A,(F=b.index)==null?void 0:F.array,B,X,S,null,$e,$e,255)}}),E.traverseVisible(v=>{var U;if(!v.isMesh||v.userData.skipSoftware||!v.layers.test(y.layers))return;const b=v.geometry,P=v.material;if(!b.attributes.position)return;h.multiplyMatrices(y.matrixWorldInverse,v.matrixWorld),f.multiplyMatrices(y.projectionMatrix,h),m.getNormalMatrix(h);const A=b.drawRange.start,D=cn(A+b.drawRange.count,((U=b.index)==null?void 0:U.count)??b.attributes.position.count),L=v.receiveShadow?x.get(v):null;if(Array.isArray(P))for(const F of b.groups)T(b,P[F.materialIndex],Ye(A,F.start),cn(D,F.start+F.count),L);else T(b,P,A,D,L)}),t){r.data.fill(0);const v=y.isOrthographicCamera?(y.top-y.bottom)/y.zoom/c:0,b=l&&v>0?f1(a,o,c,(y.far-y.near)/2,v):null;v1(s,r.data,n.width,n.height,b),e&&b&&h1(r.data,n.width,n.height,2*v)}i.putImageData(r,0,0)}}function R(){s=r=a=null,u=new Float32Array(0),n.width=n.height=1}return{setSize:M,render:C,dispose:R}}export{As as B,E1 as D,kn as F,y1 as H,ms as M,tf as O,Uf as P,b1 as R,S1 as S,ut as V,M1 as W,a_ as a,su as b,P1 as c,C1 as d,D1 as e,T1 as f,A1 as g,L1 as h,qg as i,R1 as j,Wr as k,Vc as l,ln as m,N_ as n,_n as o,w1 as p,z_ as q,In as r,I1 as s,Te as t,G_ as u};
